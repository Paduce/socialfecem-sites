// Cuatro repeticiones dirigidas de los fallos de partida. Se excluyen del resultado principal.
import { readFileSync, appendFileSync, existsSync } from 'node:fs'
import { revisar } from '../../luna/revisar.js'
import { recuperar } from '../../luna/evidencia.js'
import assert from 'node:assert/strict'
const f = (n) => new URL(n, import.meta.url)
const leer = (n) => readFileSync(f(n), 'utf8').trim().split('\n').map(JSON.parse)
const base = leer('../estres-citas-2026-12-12/luna.ndjson')
const casos = JSON.parse(readFileSync(f('../estres-citas-2026-12-12/resultados.json'))).casos.filter(
  (c) => c.actual === 'P',
)
assert.equal(casos.length, 3)
const salida = 'estabilidad.ndjson'
const hechos = existsSync(f(salida)) ? leer(salida) : []
assert.ok(process.env.OPENAI_API_KEY && process.argv.includes('--en-vivo'))
for (let rep = 2; rep <= 5; rep++)
  await Promise.all(
    casos.map(async ({ id }) => {
      if (hechos.some((r) => r.id === id && r.rep === rep)) return
      const c = base.find((c) => c.id === id)
      assert.equal(c.turnos.length, 1)
      const t = c.turnos[0]
      const documentos = recuperar(t.plan, t.consulta)
      assert.deepEqual(
        documentos.map((d) => d.id),
        t.recuperados,
      )
      let uso
      const s = Date.now()
      const r = await revisar(
        {
          preguntas: [t.consulta],
          documentos,
          calculo: t.calculo,
          respuesta: t.respuesta,
          citados: t.citados,
        },
        process.env.OPENAI_API_KEY,
        (u) => (uso = u),
      )
      appendFileSync(f(salida), JSON.stringify({ id, rep, ms: Date.now() - s, uso, ...r }) + '\n')
      console.log(id, rep, r.estado)
    }),
  )
