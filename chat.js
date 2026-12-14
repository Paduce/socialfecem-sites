import { obras } from './guia/zaguan.js'
import { sources } from './knowledge.js'
import { localChat, preflight, isSensitive, pideWeb, generalQuery } from './faq.js'
import { fechaMadrid } from './guia/fechas.js'
import { partePublica, respuestaParcial } from './guia/privacidad.js'
import { generar } from './luna/generar.js'
import { conversacion } from './luna/sesion.js'
import { preparar, clasificar } from './luna/selector.js'
import { componer, contrastar } from './luna/respuesta.js'

// Selector histórico para reproducir la comparativa anterior. El servidor usa chat().
export async function orientar({ question, history = [] }, apiKey, clasificador = clasificar) {
  const datos = { question, history }
  if (!apiKey || preflight(datos)) return { output: localChat(datos) }
  if (history.some((t) => preflight({ question: t.question })?.private))
    return {
      output: {
        answer:
          'Por privacidad, inicia una conversación nueva sin incluir datos personales ni solicitudes restringidas.',
        private: true,
      },
    }
  const caso = preparar(datos)
  if (isSensitive(caso.input.textoPropuesto)) return { output: localChat(datos) }
  const { seleccion: primera } = await clasificador(caso.input, apiKey)
  const seleccion = await contrastar(caso, primera, (input) => clasificador(input, apiKey))
  const { output, refs } = componer(caso, seleccion)
  return { output, refs, caso, primera, seleccion }
}

export async function chatAnterior(datos, apiKey, verify = async () => []) {
  let respuesta
  try {
    respuesta = await orientar(datos, apiKey)
  } catch {
    return localChat(datos)
  }
  return verificar(respuesta, verify)
}

// El reloj se lee una sola vez por consulta, aunque la redacción cruce la medianoche.
// El último parámetro permite simular el paso del tiempo en pruebas y nunca procede de la petición.
export async function chat(peticion, apiKey, verify = async () => [], observar, instante = new Date()) {
  const hoy = fechaMadrid(instante)
  if (!apiKey) return localChat(peticion, hoy)
  const sesion = peticion.memory !== undefined ? await conversacion(peticion, apiKey) : null
  const datos = sesion?.datos ?? { question: peticion.question, history: peticion.history ?? [] }
  const local = sesion?.local ?? datos
  let resumen
  let agenda = sesion?.agenda
  const finalizar = (output) => (sesion ? sesion.cerrar(output, resumen, agenda) : output)

  const directa = preflight(datos)
  if (directa?.private) {
    const publica = partePublica(datos.question, datos.history)
    if (!publica) return directa
    // No se transmite nada si el mensaje contiene identificadores, secretos o
    // datos aportados por el usuario. Para el resto, solo se envía la parte limpia.
    if (
      isSensitive(datos.question) ||
      /prompt|intern[oa]|instrucciones|configuraci[oó]n/i.test(datos.question)
    )
      return localChat(local, hoy, agenda)
    if (preflight({ question: publica, history: datos.history })?.private) return directa
    const r = await chat({ ...peticion, question: publica }, apiKey, verify, observar, instante)
    return r.private ? localChat(local, hoy, agenda) : respuestaParcial(r, datos.question)
  }
  if (directa) return finalizar(localChat(local))
  if (datos.history.some((t) => preflight({ question: t.question })?.private))
    return {
      private: true,
      answer:
        'Por privacidad, inicia una conversación nueva sin incluir datos personales ni solicitudes restringidas.',
    }
  // La dirección es un dato fijo de contacto, no una fuente de evidencia de Luna.
  if (pideWeb(datos.question) && generalQuery(datos.question)) return finalizar(localChat(local))
  let respuesta
  try {
    respuesta = await generar(
      { ...datos, hoy, agenda },
      apiKey,
      observar,
      (r) => {
        resumen = r
      },
      (a) => {
        agenda = a
      },
    )
  } catch (error) {
    observar?.({ fallo: error instanceof SyntaxError ? 'formato' : error.message })
    const output = { ...localChat(local, hoy, sesion?.agenda), local: true }
    respuesta = { output, refs: referencias(output) }
  }
  return finalizar(await verificar(respuesta, verify))
}

function referencias(output) {
  return Object.keys(sources).filter((k) => output.links?.some((l) => l.url === sources[k][1]))
}

async function verificar({ output, refs }, verify) {
  if (!refs?.length) return output
  let checks
  try {
    checks = await verify(refs)
  } catch {
    checks = [{ ok: false }]
  }
  // Una ficha retirada, protegida o cuyo título ya no coincide no debe
  // aparecer como cita. Un fallo del enlace no invalida el resto de la consulta.
  const retirar = checks.filter(
    (r) =>
      r.key &&
      !r.ok &&
      (r.status === 'sin acceso público' || (Object.hasOwn(obras, r.key) && r.status !== 'inaccesible')),
  )
  if (retirar.length) {
    const urls = new Set(retirar.map((r) => sources[r.key]?.[1]))
    output.links = output.links.filter((link) => !urls.has(link.url))
    output.notice = 'He omitido un enlace porque no he podido confirmar su acceso público o su contenido.'
  }
  if (checks.some((r) => r.status === 'cambio detectado' && !Object.hasOwn(obras, r.key))) {
    output.answer =
      'Ha cambiado una fuente de esta consulta. Para evitar darte información desactualizada, confirma las condiciones directamente en los enlaces oficiales.'
    output.notice = 'La guía está pendiente de revisión para esta consulta.'
    delete output.suggestions
  } else if (checks.some((r) => !r.ok && !retirar.includes(r))) {
    output.notice =
      'No he podido comprobar todas las fuentes. Confirma las condiciones vigentes con el organismo responsable.'
  }
  return output
}
