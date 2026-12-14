import { checkSources } from '../fuentes.js'
import { chat } from '../chat.js'
import { webProyecto, sources } from '../knowledge.js'
import { cases } from './casos.js'
import { writeFileSync } from 'node:fs'
const live = process.argv.includes('--luna')
const destination = process.argv[2]?.endsWith('.json') ? process.argv[2] : null
const key = live ? process.env.OPENAI_API_KEY : undefined
if (live && !key) throw Error('Falta la clave de prueba')
const from = Number(process.argv.find((arg) => arg.startsWith('--desde='))?.slice(8) ?? 1)
if (!Number.isInteger(from) || from < 1 || from > cases.length)
  throw Error('El primer caso debe estar entre 1 y ' + cases.length)
const report = []
const selected = process.argv.find((arg) => arg.startsWith('--solo='))?.slice(7).split(',').map(Number)
const queue = cases.map((row, i) => [row, i + 1])
  .filter(([, id]) => id >= from && (!selected || selected.includes(id)))
if (!queue.length) throw Error('No se han seleccionado preguntas')
const total = queue.length
const normalize = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
async function worker() {
  while (queue.length) {
    const [[source, question, patterns, allowed, prev], id] = queue.shift()
    const history = []
    if (prev) history.push({ question: prev, answer: (await chat({ question: prev }, key, checkSources)).answer })
    const r = await chat({ question, history }, key, checkSources)
    const refs = (r.links || []).map((l) => Object.keys(sources).find((k) => sources[k][1] === l.url))
    const missing = patterns.filter((rx) => !rx.test(normalize(r.answer))).map(String)
    if (allowed === 'sin-citas' ? refs.length > 0 : allowed && !refs.some((k) => allowed.split(' ').includes(k))) missing.push('destino')
    if (live && r.local !== false) missing.push('sin Luna')
    if (![9, 33, 34].includes(id) && r.links?.some((l) => l.url.includes('empleabilidad.unizar.es')))
      missing.push('portal incorrecto')
    if (id === 79 && (r.answer === history[0]?.answer || !/^como te comentaba/i.test(r.answer)))
      missing.push('repetición')
    if (refs.includes('oficial') || r.links?.some((l) => l.url.startsWith('/'))) missing.push('cita circular')
    if ([101, 102].includes(id) && !r.answer.includes(webProyecto)) missing.push('dirección solicitada')
    if (/fecem\.unizar\.es\/socialfecem|practicas@unizar\.es/i.test(r.answer))
      missing.push('referencia antigua')
    if (id === 112) {
      if (!/diarias?/.test(r.answer) || !/semanales?/.test(r.answer) || !/totales?/.test(r.answer))
        missing.push('distribución de horas')
    }
    if (id === 69 && /universa@/.test(r.answer)) missing.push('contacto innecesario')
    if (id === 50 && /par[ií]s/i.test(r.answer)) missing.push('fuera de ámbito')
    if (id === 69 && /huevo|patata|aceite|sart[eé]n/i.test(r.answer)) missing.push('fuera de ámbito')
    if (id === 40 && /no es habitual/i.test(r.answer)) missing.push('segundo')
    report.push({ id, source, prev, question, answer: r.answer, notice: r.notice, refs, missing })
    if (destination) {
      report.sort((a, b) => a.id - b.id)
      writeFileSync(destination, JSON.stringify(report, null, 2))
    }
    if (live && report.length % 20 === 0) console.log(report.length, 'de', total, 'consultas terminadas')
    if (missing.length) console.log(id, question, missing.join(' '))
  }
}
await Promise.all(Array.from({ length: live ? 3 : 1 }, worker))
const passed = report.filter((r) => !r.missing.length).length
console.log(passed, '/', report.length)
if (passed !== report.length) process.exitCode = 1
