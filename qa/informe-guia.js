// Genera un informe autocontenido, exclusivamente para revisión local.
// No importa documentos privados, no utiliza el servidor ni envía consultas a terceros.
import { readFileSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import { run, sets } from './banco.js'
import { sources } from '../knowledge.js'
import { localChat } from '../faq.js'
import { addTurn } from '../intro.js'
import { urls } from './verificar-fuentes.js'
import referencia from './referencia-guia.json' with { type: 'json' }

const path = (name) => new URL(name, import.meta.url)
const hash = (value) => createHash('sha256').update(value).digest('hex')
if (hash(readFileSync(path('reserva.js'))) !== referencia.hReserva)
  throw new Error(
    'La reserva histórica ha cambiado. Conserva su versión y añade las preguntas nuevas a un grupo independiente.',
  )
const catalogo = Object.fromEntries(
  Object.entries(sources).map(([k, [label, url]]) => [
    k,
    [label, k === 'premios' ? 'https://paduce.github.io/socialfecem-demo/premios/' : urls[k] || url],
  ]),
)
const criterios = new Map(
  Object.values(sets)
    .flat()
    .map((c) => [c.id, c]),
)
const pool = []
function clave(answer) {
  const idx = pool.indexOf(answer)
  return idx !== -1 ? idx : pool.push(answer) - 1
}
function recuperar(item) {
  if (!item) return null
  const [id, refs, missing] = item
  return { text: clave(referencia.respuestas[id]), refs, missing }
}
const rows = []
for (const r of await run('.')) {
  const { id, group, source, questions, answer, refs, missing } = r
  const old = referencia.casos[id]
  if (old && hash(JSON.stringify(questions)) !== old.huella)
    throw Error(
      'La consulta de ' + id + ' no coincide con la instantánea histórica. Necesita otro identificador.',
    )
  const before = recuperar(old?.inicio)
  const first = recuperar(old?.primera)
  const { patterns, refs: destinos, forbidden, private: privado } = criterios.get(id)
  const actual = { text: clave(answer), refs, missing }
  let history = []
  const anteriores = []
  for (const question of questions.slice(0, -1)) {
    const out = localChat({ question, history })
    anteriores.push(clave(out.answer))
    if (!out.private) history = addTurn(history, { question, answer: out.answer })
  }
  rows.push({
    id,
    group,
    source,
    questions,
    anteriores,
    before,
    first,
    actual,
    conceptos: patterns.map(String),
    destinos,
    excluir: forbidden?.source,
    privado,
  })
}
const json = JSON.stringify({ rows, pool, catalogo }).replaceAll('<', '\\u003c')
const template = readFileSync(path('plantilla-guia.html'), 'utf8')
const html = template.replace('<!--DATOS-->', () => json)
if (
  /sk-proj-[\w-]{16,}|OPENAI_API_KEY|CONTENIDOS SOCIAL FECEM|\.docx\b/i.test(html) ||
  html.includes('/Users/')
)
  throw Error('Revisar el informe antes de guardarlo.')
writeFileSync(path('informe-guia.html'), html)
console.log(
  'qa/informe-guia.html ·',
  rows.length,
  'casos ·',
  rows.filter((r) => r.actual.missing.length).length,
  'pendientes',
)
