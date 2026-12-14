// Solo consulta el banco ficticio del repositorio. Nunca recibe conversaciones de visitantes.
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { parseCases, sets, evaluarCaso } from './banco.js'
import { contrasteHistorico } from './contraste.js'
import { reservaLuna } from './reserva-luna.js'
import { ineditas } from './ineditas.js'
import { localChat } from '../faq.js'
import { normalize, addTurn } from '../intro.js'
import { sources } from '../knowledge.js'
import { orientar } from '../chat.js'
import { clasificar } from '../luna/selector.js'
import { componer } from '../luna/respuesta.js'

const args = process.argv.slice(2)
const opcion = (clave) => args.find((a) => a.startsWith('--' + clave + '='))?.slice(clave.length + 3)
const live = args.includes('--luna')
const key = live ? process.env.OPENAI_API_KEY : 'reproduccion'
if (!key) throw Error('Se necesita OPENAI_API_KEY para la prueba en vivo')
const registro = opcion('registro') || 'qa/selecciones.json'
if (live && registro === 'qa/selecciones.json')
  throw Error(
    'Elige un archivo de resultados de prueba con --registro=... para preservar la primera medición.',
  )
const cache = existsSync(registro) ? JSON.parse(readFileSync(registro, 'utf8')) : {}
// Las entradas modificadas se vuelven a medir por separado. Las huellas de las
// comparaciones originales y sus resultados permanecen intactas.
if (!live && registro === 'qa/selecciones.json')
  for (const path of [
    'qa/selecciones-citas.json',
    'qa/selecciones-documentos.json',
    'qa/selecciones-fechas.json',
    'qa/selecciones-privacidad.json',
  ])
    Object.assign(cache, JSON.parse(readFileSync(path, 'utf8')))
const grupos = {
  ...sets,
  contraste: parseCases(contrasteHistorico, 'C'),
  ineditas: parseCases(ineditas, 'N'),
  reservaLuna: parseCases(reservaLuna, 'H'),
}
const elegidos = opcion('grupos')?.split(',') || Object.keys(grupos)
const queue = elegidos.flatMap((group) => grupos[group].map((item) => ({ group, item })))
const total = queue.length
const resultado = []
const hash = (input) => createHash('sha256').update(JSON.stringify(input)).digest('hex')
let peticiones = 0,
  reintentos = 0,
  entradas = 0,
  cacheados = 0,
  salidas = 0
const pendientes = new Map()
const usados = new Set()
async function clasificarCaso(input) {
  const id = hash(input)
  usados.add(id)
  if (Object.hasOwn(cache, id)) return { seleccion: cache[id] }
  if (!live) throw Error('Falta clasificación de prueba. Revisa si cambió la entrada ' + id)
  if (!pendientes.has(id)) pendientes.set(id, solicitar(id, input))
  return pendientes.get(id)
}
async function solicitar(id, input) {
  for (let intento = 0; ; intento++) {
    try {
      const { seleccion, uso } = await clasificar(input, key)
      peticiones++
      entradas += uso?.input_tokens || 0
      cacheados += uso?.input_tokens_details?.cached_tokens || 0
      salidas += uso?.output_tokens || 0
      cache[id] = seleccion
      writeFileSync(registro, JSON.stringify(cache, null, 1) + '\n')
      return { seleccion }
    } catch (e) {
      if (intento >= 3 || /HTTP 4(?!29)/.test(e.message))
        throw Error(
          'Prueba interrumpida. ' +
            (/^HTTP \d+$/.test(e.message) ? e.message : 'No se ha obtenido una selección válida.'),
        )
      reintentos++
      await new Promise((r) => setTimeout(r, 2000 * 2 ** intento))
    }
  }
}
const modo = ['local', 'seleccion', 'personalizada', 'final']
async function caso(item, group) {
  const medir = (output, history) => evaluarCaso(item, output, history, group, normalize, sources)
  const registro = { id: item.id, group, turnos: [] }
  const historiales = modo.map(() => [])
  let salidas
  for (const question of item.questions) {
    // Reproducir ambos brazos sin el calendario nuevo, que sí comprueban banco.js y fechas.test.js.
    const local = localChat({ question, history: historiales[0] }, null)
    const paso = await orientar({ question, history: historiales[3] }, key, clasificarCaso)
    const simple = paso.primera ? componer(paso.caso, paso.primera, false).output : paso.output
    const adaptada = paso.primera ? componer(paso.caso, paso.primera, true).output : paso.output
    salidas = [local, simple, adaptada, paso.output]
    salidas.forEach((r, i) => {
      if (!r.private) historiales[i] = addTurn(historiales[i], { question, answer: r.answer })
    })
    registro.turnos.push({
      question,
      propuesta: paso.caso?.input.propuesta,
      primera: paso.primera,
      seleccion: paso.seleccion,
    })
  }
  modo.forEach((m, i) => (registro[m] = medir(salidas[i], historiales[i])))
  return registro
}
async function worker() {
  while (queue.length) {
    const { item, group } = queue.shift()
    const fila = await caso(item, group)
    resultado.push(fila)
    if (live && resultado.length % 50 === 0)
      console.log(resultado.length, '/', total, peticiones, 'clasificaciones nuevas', reintentos, 'reintentos')
  }
}
await Promise.all(Array.from({ length: live ? 5 : 1 }, worker))
resultado.sort(
  (a, b) =>
    elegidos.indexOf(a.group) - elegidos.indexOf(b.group) || Number(a.id.slice(1)) - Number(b.id.slice(1)),
)
const aciertos = (filas) => modo.map((m) => filas.filter((r) => !r[m].missing.length).length)
console.log('Grupo · casos · guía · selección · personalizada · final · último turno clasificado')
for (const g of elegidos) {
  const filas = resultado.filter((r) => r.group === g)
  console.log(g, filas.length, ...aciertos(filas), filas.filter((r) => r.turnos.at(-1).seleccion).length)
}
console.log({ peticiones, reintentos, entradas, cacheados, salidas })
if (opcion('instantanea')) {
  const entradas = [...usados].sort().map((id) => [id, cache[id]])
  writeFileSync(opcion('instantanea'), JSON.stringify(Object.fromEntries(entradas), null, 1) + '\n', {
    flag: 'wx',
  })
}
if (args.includes('--regresion')) {
  const perdidos = resultado.filter((r) => !r.local.missing.length && r.final.missing.length)
  if (perdidos.length)
    throw Error('Consultas que la guía ya resolvía y ahora fallan: ' + perdidos.map((r) => r.id).join(', '))
}
if (args.includes('--informe')) {
  if (live || opcion('grupos') || opcion('registro'))
    throw Error(
      'El informe documenta el banco completo y su medición guardada. Usa --salida para otros ensayos.',
    )
  const { informe } = await import('./informe-luna.js')
  informe(resultado, grupos, modo)
}
if (opcion('salida')) writeFileSync(opcion('salida'), JSON.stringify(resultado, null, 2))
if (args.includes('--fallos'))
  for (const f of resultado.filter((r) => r.final.missing.length)) {
    console.log(
      f.id,
      f.turnos.at(-1).question,
      f.turnos.at(-1).propuesta,
      '→',
      f.turnos.at(-1).seleccion?.fichas,
      f.final.missing,
    )
  }
