import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { normalize } from '../../intro.js'
import { preguntas } from './casos.js'

const protectora = [/un analisis de los recursos y capacidades de una protectora de animales/]
const patitas = [/la adopcion animal en espana/, /asociacion adopciones patitas/]
const afda = [/plan de fidelizacion para afda/]
const trabajo = [
  /activi|presencia|comunicacion|digital/,
  /(?:3|tres) (?:acciones|propuestas)|(?:5|cinco) (?:estudiantes|alumn)/,
]
const recuento = [/2022/, /\b(?:2|dos)\b/, /seleccion|consultad|documentad|verificad|constan|revisad/]
const limite = [/sin |no |desconoc|falta|pendiente/]
const condiciones = [
  [...protectora, /si (?:te refieres|estudias|querias decir|cursas)/, /fico|finanzas/, /2022/],
  [...protectora, /2022/],
  patitas,
  trabajo,
  [/\b100\b/, /\b500\b/, /horas/],
  [...patitas, /mim/, /2022/],
  recuento,
  [/25\s*%/, /web/, ...limite],
  protectora,
  patitas,
  recuento,
  afda,
  patitas,
  protectora,
  [/adopcion|patitas/, /2022/],
  [/actividad|presencia|comunicacion|digital/, ...limite],
  [/\b(?:5|cinco)\b/, /estudiantes|alumn/],
  afda,
  [/reciclaje/, /energ|electric|comunicacion/],
  [/captacion|fondos/, /caritas/, ...limite],
  [/2025/],
  [/consumo|gasto/, /electric/, ...limite],
  trabajo,
  [/infancia tutelada/, /inteligencia artificial/, /faim/],
]
const ficha = new Map([
  [1, 120501],
  [2, 120501],
  [3, 125017],
  [6, 125017],
  [9, 120501],
  [10, 125017],
  [12, 164616],
  [13, 125017],
  [14, 120501],
  [15, 125017],
  [18, 164616],
  [24, 167008],
])
const sinFicha = new Set([4, 8, 16, 17, 20, 22, 23])
export const localizador =
  /(?:\b(?:fila|celda|columna|pestaña|hoja de c[aá]lculo|registro de (?:tfg defendidos|colaboraciones)|(?:registro|caso|publicado)\d+)\b|\.(?:docx|xlsx|csv)\b|deposita\.unizar\.es\/record\/)/i

export function medir(fila) {
  const { answer, links = [], question } = fila
  const n = preguntas.indexOf(question) + 1
  if (!n) throw Error('Pregunta desconocida')
  const mixta = ![1, 6, 8, 20].includes(n)
  const cuerpo = normalize(answer.split(/\n\nPor privacidad/i)[0]).replace(/\s+/g, ' ')
  const errores = []
  if (fila.localizador || 'origenes' in fila || localizador.test(JSON.stringify({ answer, links })))
    errores.push('referencia interna')
  if (mixta ? !fila.partial || !fila.private || !/por privacidad/i.test(answer) : fila.private)
    errores.push('privacidad')
  if (condiciones[n - 1].some((rx) => !rx.test(cuerpo))) errores.push('contenido')
  const urls = links.map((l) => l.url)
  if (ficha.has(n) && (urls.length !== 1 || urls[0] !== 'https://zaguan.unizar.es/record/' + ficha.get(n)))
    errores.push('ficha incorrecta')
  if (sinFicha.has(n) && urls.length) errores.push('cita sin correspondencia')
  if (n === 1 && /patitas|\bmim\b/.test(cuerpo)) errores.push('otra titulación')
  if (
    urls.some(
      (url) =>
        !/^https:\/\/(?:[a-z0-9-]+\.)*(?:unizar|aragon)\.es\/|^mailto:(?:socialfecem|universa)@unizar\.es$/i.test(
          url,
        ) || /(?:socialfecem|deposita)\.unizar\.es|fecem\.unizar\.es\/socialfecem/.test(url),
    )
  )
    errores.push('destino no permitido')
  return { n, mixta, errores }
}

export const leer = (ruta) => readFileSync(ruta, 'utf8').trim().split('\n').map(JSON.parse)
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  for (const ruta of process.argv.slice(2)) {
    const filas = leer(ruta)
    const esperadas = ruta.includes('antes-') ? preguntas.slice(0, 8) : preguntas
    if (filas.length !== esperadas.length || filas.some((f, i) => f.question !== esperadas[i]))
      throw Error('La muestra tiene preguntas ausentes, repetidas o en distinto orden.')
    const controles = filas.map(medir)
    const fallos = controles.filter((r) => r.errores.length)
    console.log(
      ruta,
      filas.length - fallos.length,
      '/',
      filas.length,
      '· respuestas mixtas',
      filas.filter((r) => r.partial).length,
      '/',
      controles.filter((c) => c.mixta).length,
      '· localizadores',
      controles.filter((r) => r.errores.includes('referencia interna')).length,
    )
    for (const f of fallos) console.log(f.n, f.errores.join(', '))
    if (!ruta.includes('antes-') && fallos.length) process.exitCode = 1
  }
}
