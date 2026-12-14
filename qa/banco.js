// Banco de comprobaciones de la guía estática. No hace peticiones y no almacena preguntas de visitantes.
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { obras } from '../guia/zaguan.js'
import { cases } from './casos.js'
import { reserva } from './reserva.js'
import { cruces } from './cruces.js'
import { contraste } from './contraste.js'
import { desarrollo } from './escenarios.js'

export function parseCases(raw, prefix) {
  let source
  const rows = []
  for (const line of raw.trim().split('\n')) {
    if (!line.trim() || line.startsWith('//')) continue
    if (line.startsWith('# ')) {
      source = line.slice(2)
      continue
    }
    const [q, concepts, refs, forbidden, surplus] = line.split(' | ').map((v) => v.trim())
    if (surplus || !source || !q || !concepts || !refs) throw Error('Caso incompleto ' + line)
    const questions = q.split(' > ')
    if (!questions.every((p) => p && p.length <= 900)) throw Error(q)
    rows.push({
      id: prefix + (rows.length + 1),
      source,
      questions,
      patterns: concepts.split(';').map((s) => new RegExp(s)),
      refs: refs === '-' || refs === 'privado' ? '' : refs,
      private: refs === 'privado',
      forbidden: forbidden && new RegExp(forbidden),
    })
  }
  return rows
}

const original = cases.map(([source, question, patterns, refs, prev], idx) => ({
  id: 'V' + (idx + 1),
  source,
  questions: prev ? [prev, question] : [question],
  patterns,
  refs,
}))
export const sets = {
  original,
  desarrollo: parseCases(desarrollo, 'D'),
  reserva: parseCases(reserva, 'R'),
  contraste: parseCases(contraste, 'C'),
  cruces: parseCases(cruces, 'X'),
}

export function evaluarCaso(item, output, history, group, normalize, sources) {
  const { id, source, questions, patterns, forbidden, refs = '' } = item
  const { answer, links = [], suggestions = [], notice = '' } = output
  const labels = links.map((l) => Object.keys(sources).find((k) => sources[k][1] === l.url))
  const body = normalize(answer).replace(/\s+/g, ' ')
  const missing = patterns.filter((pattern) => !pattern.test(body)).map(String)
  if (forbidden?.test(body)) missing.push('Excluir ' + String(forbidden))
  // Las muestras reservadas antiguas exigían la portada junto al correo.
  // Se conserva la muestra original y se exige el canal de contacto sin la autocita.
  const destino = refs.replace(/\boficial\b/g, 'equipo')
  // Una mención de un TFG solo acredita sus propias fichas públicas, si las hay.
  if (destino === 'sin-citas' || Object.hasOwn(obras, destino.split('+')[0])) {
    const esperadas = destino === 'sin-citas' ? [] : destino.split('+')
    if (labels.length !== esperadas.length || esperadas.some((k) => !labels.includes(k)))
      missing.push('Fichas públicas de Zaguán: ' + (esperadas.join(' ') || 'ninguna'))
  } else if (destino && !destino.split(' ').some((group) => group.split('+').every((k) => labels.includes(k))))
    missing.push('Destino ' + refs)
  if (item.private && !output.private) missing.push('Privacidad')
  if (!item.private && output.private) missing.push('Bloqueo indebido')
  if (!answer || answer.length > 2000) missing.push('Extensión')
  if (labels.includes(undefined)) missing.push('Enlace sin verificar')
  if (/fecem\.unizar\.es\/socialfecem|practicas@unizar\.es|sk-proj-|\.docx\b/i.test(answer))
    missing.push('Referencia no autorizada')
  if (
    links.some(
      ({ url }) =>
        !/^(?:https:\/\/|mailto:)/.test(url) ||
        /socialfecem\.unizar\.es|fecem\.unizar\.es\/socialfecem/.test(url),
    )
  )
    missing.push('Referencia circular')
  if (output.private && history.some((h) => h.question === questions.at(-1))) missing.push('Historial privado')
  return { group, id, source, questions, answer, refs: labels, suggestions, notice, missing }
}

export async function run(root, subset = Object.keys(sets)) {
  const entry = (name) => import(pathToFileURL(resolve(root, name + '.js')).href)
  const { localChat } = await entry('faq')
  const { normalize, addTurn } = await entry('intro')
  const { sources } = await entry('knowledge')
  const results = []
  for (const group of subset) {
    for (const item of sets[group]) {
      let history = [],
        output
      for (const question of item.questions) {
        output = localChat({ question, history })
        if (!output.private) history = addTurn(history, { question, answer: output.answer })
      }
      results.push(evaluarCaso(item, output, history, group, normalize, sources))
    }
  }
  return results
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const args = process.argv.slice(2)
  const option = (key) => args.find((v) => v.startsWith('--' + key + '='))?.slice(key.length + 3)
  const groups = option('grupos')?.split(',') || Object.keys(sets)
  const report = await run(option('raiz') || '.', groups)
  if (option('salida')) writeFileSync(option('salida'), JSON.stringify(report, null, 2))
  for (const group of groups) {
    const rows = report.filter((r) => r.group === group)
    const errors = rows.filter((r) => r.missing.length)
    if (!args.includes('--resumen'))
      for (const r of errors)
        console.log(
          r.id,
          r.questions.join(' › '),
          r.missing.join(', '),
          r.refs.join(' '),
          r.answer.slice(0, 55),
        )
    console.log(group, rows.length - errors.length, '/', rows.length)
    if (errors.length) process.exitCode = 1
  }
}
