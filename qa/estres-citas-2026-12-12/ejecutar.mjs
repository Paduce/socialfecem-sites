import { existsSync, appendFileSync } from 'node:fs'
import { AsyncLocalStorage } from 'node:async_hooks'
import assert from 'node:assert/strict'
import { orientar, chat } from '../../chat.js'
import { localChat } from '../../faq.js'
import { addTurn } from '../../intro.js'
import { originales as lista, key } from '../luna-evidencia-2026-12-12/muestras.mjs'
import { readFileSync } from 'node:fs'
const file = (n) => new URL(n, import.meta.url)
const leerFilas = (n) => readFileSync(file(n), 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse)
const anterior = false
const token = process.env.OPENAI_API_KEY
if (!token || !process.argv.includes('--en-vivo')) throw Error('Falta configuración')
const destino = 'luna.ndjson'
const hechas = new Set(existsSync(file(destino)) ? leerFilas(destino).map(key) : [])
const cola = lista.filter((c) => !hechas.has(key(c)))
const ctx = new AsyncLocalStorage()
const nativo = globalThis.fetch
const limite = 4096
const modelo = 'gpt-6-luna'
let detener = false
globalThis.fetch = async (url, op) => {
  assert.equal(url, 'https://api.openai.com/v1/responses')
  const p = JSON.parse(op.body)
  assert.ok(p.model === modelo && !p.store && !p.tools)
  // En el selector anterior se reproducen los ajustes de la medición Medium del 12/12.
  if (anterior) Object.assign(p, { reasoning: { effort: 'medium' }, max_output_tokens: limite })
  assert.equal(p.reasoning.effort, 'medium')
  assert.equal(p.max_output_tokens, limite)
  const inicio = Date.now()
  const res = await nativo(
    url,
    anterior ? { ...op, body: JSON.stringify(p), signal: AbortSignal.timeout(60000) } : op,
  )
  const data = await res
    .clone()
    .json()
    .catch(() => ({}))
  const l = {
    tipo: p.text.format.name,
    ms: Date.now() - inicio,
    http: res.status,
    modelo: data.model,
    esfuerzo: data.reasoning?.effort,
    estado: data.status,
    error: data.error?.code || data.incomplete_details?.reason,
    param: data.error?.param,
    entrada: data.usage?.input_tokens,
    cache: data.usage?.input_tokens_details?.cached_tokens,
    tokens: data.usage?.output_tokens,
  }
  ctx.getStore().push(l)
  if (
    (!res.ok && res.status < 500 && (res.status !== 429 || l.error === 'insufficient_quota')) ||
    (res.ok && (!l.modelo?.startsWith(modelo) || l.esfuerzo !== 'medium'))
  ) {
    detener = true
    console.log(l)
    throw Error('Petición rechazada o configuración inesperada')
  }
  return res
}
async function ejecutar(c) {
  let history = []
  const turnos = []
  for (const question of c.q) {
    if (detener) throw Error('Cancelado')
    const llamadas = [],
      datos = { question, history },
      traza = {}
    const inicio = Date.now()
    const output = await ctx.run(llamadas, async () => {
      if (!anterior)
        return chat(
          datos,
          token,
          async () => [],
          (info) => Object.assign(traza, info),
        )
      try {
        return (await orientar(datos, token)).output
      } catch (e) {
        traza.fallo = e.name
        return localChat(datos)
      }
    })
    if (detener) throw Error('Revisar transporte')
    const ruta = !llamadas.length ? 'directa' : traza.fallo || output.local ? 'respaldo' : 'modelo'
    const t = {
      consulta: question,
      ms: Date.now() - inicio,
      ruta,
      llamadas,
      ...traza,
      respuesta: output.answer,
      enlaces: output.links || [],
      privada: !!output.private,
    }
    turnos.push(t)
    if (!t.privada) history = addTurn(history, { question, answer: t.respuesta })
  }
  return { id: c.id, rep: c.rep || 0, turnos }
}
async function tarea() {
  const c = cola.shift()
  const r = await ejecutar(c)
  appendFileSync(file(destino), JSON.stringify(r) + '\n')
  hechas.add(key(c))
  if (hechas.size === 1 || hechas.size % 20 === 0 || hechas.size === lista.length)
    console.log(destino, hechas.size, '/', lista.length, r.turnos.at(-1).ruta)
}
if (cola.length) await tarea()
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (!detener && cola.length) await tarea()
  }),
)
