import { readFileSync, existsSync, appendFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { recuperar } from '../../luna/evidencia.js'
import { revisar } from '../../luna/revisar.js'
const f = (n) => new URL(n, import.meta.url)
const raw = readFileSync(f('../estres-citas-2026-12-12/luna.ndjson'), 'utf8')
const hash = createHash('sha256').update(raw).digest('hex')
assert.equal(hash, readFileSync(f('../estres-citas-2026-12-12/mediciones.sha256'), 'utf8').split(' ')[0])
const base = raw
  .trim()
  .split('\n')
  .map(JSON.parse)
  .sort((a, b) => a.id.localeCompare(b.id))
assert.equal(base.length, 120)
const salida = f('revisiones.ndjson')
const hechos = new Set(
  existsSync(salida)
    ? readFileSync(salida, 'utf8')
        .trim()
        .split('\n')
        .map((x) => JSON.parse(x).id)
    : [],
)
const cola = []
for (const c of base) {
  const preguntas = []
  for (const [i, t] of c.turnos.entries()) {
    const id = c.id + '-' + i
    const documentos = t.recuperados ? recuperar(t.plan, t.consulta) : []
    if (t.recuperados)
      assert.deepEqual(
        documentos.map((d) => d.id),
        t.recuperados,
      )
    if (!hechos.has(id))
      cola.push({
        id,
        entrada:
          t.privada || !t.citados?.length || t.ruta !== 'modelo'
            ? null
            : {
                preguntas: [...preguntas, t.consulta],
                documentos,
                calculo: t.calculo,
                respuesta: t.respuesta,
                citados: t.citados,
              },
      })
    if (!t.privada) preguntas.push(t.consulta)
  }
}
console.log('Pendientes', cola.length, 'revisables', cola.filter((c) => c.entrada).length)
if (!process.argv.includes('--en-vivo')) process.exit()
const key = process.env.OPENAI_API_KEY
assert.ok(key)
let parar = false
async function tarea() {
  const { id, entrada } = cola.shift()
  const inicio = Date.now()
  let uso,
    resultado = { estado: 'excluida' }
  if (entrada)
    for (let i = 0; i < 3; i++) {
      try {
        resultado = await revisar(entrada, key, (v) => (uso = v))
        break
      } catch (e) {
        if (/^HTTP 4(?!29)/.test(e.message) || i === 2) {
          parar = true
          throw Error(id + ' ' + (/^HTTP/.test(e.message) ? e.message : e.name))
        }
        await new Promise((r) => setTimeout(r, 2000 * (i + 1)))
      }
    }
  appendFileSync(salida, JSON.stringify({ id, ms: Date.now() - inicio, uso, ...resultado }) + '\n')
  hechos.add(id)
  if (hechos.size === 1 || hechos.size % 20 === 0 || hechos.size === 136)
    console.log(hechos.size, '/136', id, resultado.estado)
}
if (cola.length) await tarea()
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (cola.length && !parar) await tarea()
  }),
)
