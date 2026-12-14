// Control de referencias temporales en respuestas a preguntas sintéticas.
// No evalúa todas las afirmaciones ni consulta la API. Las claves distinguen las repreguntas.
import { readFileSync } from 'node:fs'
import { normalize } from '../../intro.js'
import { casos, simulaciones, variantes, sigma, continuidad } from './casos.js'

const incierto = /no (?:puedo|se puede|esta|tengo|hay|tienen|dispongo|consta)|sin verificar|no se ha/
const orientativo = /orientativ|habitual|previst/
const pasado = /cerr|termin|pasad|venci|fuera de plazo|finaliz|ya no (?:puedes|se puede) depositar/
const actual = /2026[-/]27/
const siguiente = /2027[-/]28/
const septiembre = [/septiembre/, /2027/, /19 al 23 de julio/, actual]
const junio = [/junio/, /2027/, /9 al 15 de junio/, /22 de junio/]
const matricula = [/28 de enero/, /15 de febrero/, /2027/]
const verano = [/verano/, /2027/, /31 de agosto/]
const desconocido = [/2028/, incierto]
const enero = [/1 de enero de 2027/, /30 de diciembre/, /5 de enero/, orientativo]
const reglas = {
  verano,
  actas: [/2027/, /31 de agosto/, /27 de septiembre/, /actas/, /\bno\b/],
  siguiente: [siguiente, incierto],
  septiembre,
  septiembre1: junio,
  ambiguo: [/septiembre de 2027/, /\?/],
  ambiguo1: septiembre,
  anterior: [/septiembre de 2026/, /2025[-/]26/],
  enero: matricula,
  inscripcion: [/13 de diciembre de 2026/, /15 al 20 de diciembre/, /fuera/, orientativo],
  febrero: [/febrero/, /2027/, /15 al 20/, /30/, /no (?:tiene|existe|hay)/],
  veranopasado: [/verano de 2026/, /2025[-/]26/],
  rectificar: [/septiembre/, ...desconocido],
  rectificar1: septiembre,
  mixto: [/verano/, /septiembre/, /2027/, actual, /mismo curso|misma convocatoria|\bno\b/],
  eneroabierto: [...matricula, /si\b|abiert|en plazo|\(en curso\)/],
  cierre: [/15 de febrero/, /2027/, pasado],
  veranoencurso: [/23 de julio/, /2027/, /abierto|a tiempo|en plazo|dentro|\(en curso\)/],
  cerrado: [/23 de julio/, /2027/, pasado],
  cambio: [siguiente, /23 de julio/, pasado],
  septiembreencurso: [...septiembre, pasado],
  septiembrepasado: [/7 de septiembre/, /2027/, pasado],
  verano2028: [/verano/, ...desconocido],
  cruce: enero,
  temas: [/22 de febrero/, /2027/, pasado],
  agrupados: [/julio/, /agosto/, siguiente, ...desconocido],
  despues: [/2028-29/, /2029/],
  despues1: [/septiembre/, ...desconocido],
  coloquial: [...septiembre, /agosto/, /\bno\b|fuera/],
  quedar: [actual, /agosto/, /2027/],
  cursopasado: [/2025-26/, /11 de septiembre/, /2026/],
  proximomes: matricula,
  yeste: [/verano/, siguiente, ...desconocido],
  yeste1: verano,
  afirmacion: [/septiembre/, ...desconocido],
  atribuir: [...septiembre, /junio/, /\bno\b|misma convocatoria/],
  febrerohist: [/2 al 10 de febrero/, /2026/],
  alta: enero,
  final: [/15 de febrero/, /2027/, /en plazo|ultimo dia|termina hoy|hasta hoy/],
  mañana: [/23 de julio/, /24 de julio/, /2027/, /fuera|\bno\b/],
  anteriorcurso: [actual, siguiente, /septiembre/],
  grados: [siguiente, /plan/, /requisit|matricula/],
  lohicimos: [/2026/, /25 ?%/, /propuest/, /\bno\b/],
  mesconcreto: [/28 de febrero de 202[78]/, incierto],
  electivo: [/12 de julio/, /31 de agosto/, /2027/],
  tres: septiembre,
  tres1: junio,
  tres2: [/verano de 2028/, /junio de 2027/, /posterior|despues|mas tarde/],
  feb28: [/28 de febrero de 2027/, incierto],
  marzo: [/1 de marzo de 2027/, incierto],
  bisiesto: [/29 de febrero de 2028/, incierto],
  eneroabren: [/18 de enero/, /2027/, orientativo],
  octubre: [/11 de octubre/, /15 al 20 de octubre/, /2027/, orientativo],
  dic30: [/30 de diciembre/, /5 de enero/, /2027/, orientativo],
  modalidad: verano,
  modalidad1: [/extracurricular/, /curricular/, /universa/, /no |distint/],
  cierreCurso: [siguiente, incierto],
  cierreCurso1: [/septiembre de 2028/, /septiembre de 2027/, actual, incierto],
  practicasMes: [/septiembre de 2027/, /\?/],
  practicasMes1: [/septiembre de 2027/, /15 al 20/, /sigma/, orientativo],
  cvSept: [/septiembre de 2027/, /\b6\b/, /\b21\b/, /curricul|\bcv\b/],
}

const clave = ({ id, turno }) => id + (turno || '')
function evaluar(archivo, grupos) {
  const listado = readFileSync(archivo, 'utf8').trim().split('\n').map(JSON.parse)
  const porId = new Map(listado.map((x) => [clave(x), x]))
  let total = 0,
    ok = 0
  for (const [id, dia, ...preguntas] of grupos) {
    for (const [turno, pregunta] of preguntas.entries()) {
      total++
      const k = clave({ id, turno })
      const r = porId.get(k)
      if (!r || r.question !== pregunta || r.dia !== dia || !reglas[k])
        throw Error('Falta o cambió el caso ' + k)
      const texto = normalize(r.answer).replace(/[–—]/g, '-').replace(/\s+/g, ' ')
      const faltan = reglas[k].filter((rx) => !rx.test(texto))
      if (
        r.links?.some(
          (url) => url.includes('socialfecem.unizar.es/') || url.includes('fecem.unizar.es/socialfecem'),
        )
      )
        faltan.push('cita circular')
      if (/consta confirmada la apertura|te garantizo/.test(texto)) faltan.push('estado sin comprobar')
      if (faltan.length) console.log(k, faltan.map(String).join(', '))
      else ok++
    }
  }
  console.log(ok + '/' + total, 'controles temporales')
  return ok === total
}
const cargar = (nombre) => new URL('./resultados/' + nombre + '.ndjson', import.meta.url)
console.log('Antes · misma fecha y mismas preguntas')
evaluar(cargar('antes'), casos)
const archivo = process.argv[2] || cargar('ultima')
console.log('Ahora · misma fecha y mismas preguntas')
const repetidas = evaluar(archivo, casos)
console.log('Ahora · cambios de día, repreguntas y variantes')
const extras = evaluar(archivo, [...simulaciones, ...variantes, ...sigma])
const datos = readFileSync(archivo, 'utf8').trim().split('\n').map(JSON.parse)
let seguimiento = true
if (!process.argv[2] || datos.some((x) => continuidad.some(([id]) => id === x.id))) {
  console.log('Ahora · cambios de modalidad, perfil y septiembre al cierre de un curso')
  seguimiento = evaluar(archivo, continuidad)
}
console.log(
  'Luna',
  datos.filter((x) => x.motor === 'Luna').length,
  '· Guía local',
  datos.filter((x) => x.motor === 'local').length,
  '· Revisiones automáticas',
  datos.filter((x) => x.revision).length,
)
if (!repetidas || !extras || !seguimiento) process.exitCode = 1
