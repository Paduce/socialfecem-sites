// Estas preguntas sintéticas circulan por el mismo chat que el navegador.
// Los criterios y respuestas de referencia nunca se envían al modelo.
import { appendFileSync, readFileSync, existsSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { chat } from '../../chat.js'
import { medir } from './medir.js'
import { recentTurns } from '../../intro.js'
import { validarPeticion } from '../../peticion.js'
import { contraste } from './casos.js'
import { contrasteNuevo, privacidad } from './ampliacion.js'
import { comprobacion } from './comprobacion.js'
import { ids, recuperar } from '../../luna/evidencia.js'

const argv = process.argv.slice(2)
const valor = (k) =>
  argv
    .find((a) => a.startsWith('--' + k + '='))
    ?.split('=')
    .slice(1)
    .join('=')
const api = argv.includes('--luna')
const fichero = valor('salida')
const seleccion = valor('solo')?.split(',')
const grupo = valor('grupo') || 'contraste'
const suite = {
  contraste,
  contrasteNuevo,
  privacidad,
  comprobacion,
  todo: [...contraste, ...contrasteNuevo, ...privacidad],
}[grupo]
if (!suite?.length) throw Error('Grupo no disponible')
if (api && !argv.includes('--leer') && (!process.env.OPENAI_API_KEY || !fichero))
  throw Error('Faltan clave o --salida')
const lector = argv.includes('--leer')
const docIDs = recuperar({ tipo: 'consulta', documentos: ids, consultas: [], horas: [] }, '')
const version = createHash('sha256').update(JSON.stringify(docIDs)).digest('hex').slice(0, 16)
const hash = createHash('sha256')
for (const mod of [
  'chat.js',
  'faq.js',
  'luna/evidencia.js',
  'luna/generar.js',
  'luna/relaciones.js',
  'luna/verificar.js',
  'prompt-v3.md',
  'guia/registro.js',
  'guia/folleto.js',
  'guia/ejemplos.js',
  'guia/documentacion.js',
  'guia/consulta-documental.js',
])
  hash.update(readFileSync(new URL('../../' + mod, import.meta.url)))
const codigo = hash.digest('hex').slice(0, 16)
const existentes = new Map()
if (fichero && existsSync(fichero)) {
  if (!lector && !argv.includes('--continuar')) throw Error('Elige un archivo nuevo o usa --continuar')
  for (const linea of readFileSync(fichero, 'utf8').trim().split('\n').filter(Boolean)) {
    const fila = JSON.parse(linea)
    if (!lector && (fila.version !== version || fila.api !== api || fila.codigo !== codigo))
      throw Error('El índice o el modo difieren del ensayo original')
    existentes.set(fila.id, fila)
  }
} else if (lector) throw Error('Falta el archivo de resultados')
else if (fichero) writeFileSync(fichero, '', { flag: 'wx', mode: 0o600 })
const rango = suite.filter((c) => !seleccion || seleccion.includes(c.id))
if (!rango.length) throw Error('No se han seleccionado casos')
const cola = [...rango]
async function ejecutar(c) {
  let history = [],
    memory = null
  const turnos = []
  for (const question of [...(c.previas || []), c.pregunta]) {
    const datos = validarPeticion(JSON.stringify({ question, history, memory }))
    const traza = {}
    const r = await chat(datos, api ? process.env.OPENAI_API_KEY : undefined, undefined, (t) =>
      Object.assign(traza, t),
    )
    const ruta = r.private ? 'privado' : r.local === true ? 'local' : r.local === false ? 'luna' : 'directa'
    const { recuperados, citados, fallo, revision } = traza
    turnos.push({
      question,
      answer: r.answer,
      ruta,
      recuperados,
      citados,
      fallo,
      revision,
      origenes: r.origenes,
      links: r.links?.map((l) => l.url),
      notice: r.notice,
    })
    if (!r.private) {
      memory = r.memory ?? null
      history = recentTurns(history, memory?.keep ?? Math.min(history.length, 3), question, r.answer)
    }
  }
  return { id: c.id, version, codigo, api, turnos }
}
const resultados = []
async function worker() {
  while (cola.length) {
    const c = cola.shift()
    let fila = existentes.get(c.id)
    if (!fila) {
      if (lector) throw Error('Falta ' + c.id)
      fila = await ejecutar(c)
      if (fichero) appendFileSync(fichero, JSON.stringify(fila) + '\n')
    }
    const { ultimo, faltan, motor, pasa } = medir(c, fila)
    resultados.push({ id: c.id, pasa, motor })
    if (!argv.includes('--resumen') || !pasa)
      console.log(
        c.id,
        ultimo.ruta,
        pasa ? 'OK' : 'revisar',
        faltan.join(' '),
        ultimo.fallo || '',
        argv.includes('--texto') ? '\n' + ultimo.answer : '',
      )
  }
}
await Promise.all(Array.from({ length: api ? 3 : 1 }, worker))
console.log(
  grupo,
  'Controles mínimos',
  resultados.filter((x) => x.pasa).length,
  '/',
  resultados.length,
  'Rutas esperadas',
  resultados.filter((x) => x.motor).length,
)

if (argv.includes('--exigir') && resultados.some((x) => !x.pasa)) process.exitCode = 1
