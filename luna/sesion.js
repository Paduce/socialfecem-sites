import { addTurn, batchSize, maxTurns, recentTurns, startsOver } from '../intro.js'
import { consolidar, datosDeclarados, perfilExpreso } from './memoria.js'

// Cada petición es independiente. Se autentica la ventana completa junto al resumen
// para impedir que el cliente atribuya respuestas inventadas al asistente.
const utf8 = new TextEncoder()
const contenido = (summary, history) =>
  utf8.encode(
    JSON.stringify(['socialfecem/conversacion/v1', summary, history.map((h) => [h.question, h.answer])]),
  )

async function abrir(memory, history, key) {
  if (!memory) return !history.length
  const firma = Uint8Array.from(memory.signature.match(/../g), (n) => parseInt(n, 16))
  return crypto.subtle.verify('HMAC', key, firma, contenido(memory.summary, history))
}

export async function conversacion({ question, history = [], memory }, apiKey) {
  const key = await crypto.subtle.importKey(
    'raw',
    utf8.encode(apiKey),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  )
  const valida = await abrir(memory, history, key)
  let resumen = valida && memory ? JSON.parse(memory.summary) : null
  const perfil = perfilExpreso(question)
  const anterior =
    history
      .map((h) => perfilExpreso(h.question))
      .filter(Boolean)
      .at(-1) || resumen?.perfil
  const cambia = perfil && anterior && perfil !== anterior
  if (!valida || startsOver(question) || cambia) {
    history = []
    resumen = null
  }
  // Únicamente periodo civil y tipo de trámite, firmados con la ventana.
  // El tema de una fecha no se convierte en un dato personal del resumen.
  const agenda = resumen?.agenda
  if (agenda) {
    delete resumen.agenda
    if (!Object.keys(resumen).length) resumen = null
  }
  const retirar = history.length >= maxTurns ? batchSize : 0
  const keep = history.length - retirar
  const datos = datosDeclarados(resumen)
  // Si la generación falla, conservar al menos el perfil en la ventana de la guía local.
  const local = history.reduce(
    addTurn,
    datos ? [{ question: datos, answer: 'Datos indicados en esta conversación.' }] : [],
  )
  return {
    agenda,
    datos: { question, history, resumen },
    local: { question, history: local },
    async cerrar(output, actualizado, nuevaAgenda) {
      if (output.private) return output
      const siguiente = retirar ? consolidar(resumen, history.slice(0, retirar), actualizado) : resumen
      const summary = JSON.stringify(nuevaAgenda ? { ...siguiente, agenda: nuevaAgenda } : siguiente)
      const turnos = recentTurns(history, keep, question, output.answer)
      const firma = await crypto.subtle.sign('HMAC', key, contenido(summary, turnos))
      const signature = Array.from(new Uint8Array(firma), (b) => b.toString(16).padStart(2, '0')).join('')
      const avisos = [output.notice]
      if (!valida)
        avisos.push('No he podido recuperar el contexto anterior. Vuelve a indicar los datos de tu caso.')
      else if (retirar && !actualizado)
        avisos.push('He conservado solo los datos básicos de los turnos más antiguos.')
      return {
        ...output,
        ...(avisos.some(Boolean) && { notice: avisos.filter(Boolean).join(' ') }),
        memory: { keep, summary, signature },
      }
    },
  }
}
