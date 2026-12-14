import { readFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import assert from 'node:assert/strict'
import { parseCases, sets } from '../banco.js'
import { reservaLuna } from '../reserva-luna.js'
export const file = (name) => new URL(name, import.meta.url)
export const sha = (x) => createHash('sha256').update(x).digest('hex')
const leer = (name, hash) => {
  const txt = readFileSync(file(name), 'utf8')
  assert.equal(sha(txt), hash)
  return txt
}
const metodo = leer(
  '../estres-luna-2026-12-12/metodo.txt',
  '3113bd510cc7035e084ba4a6ee09dee26fe914c8391701f63cf83f185413733b',
)
export const originales = JSON.parse(
  leer(
    '../estres-luna-2026-12-12/casos.json',
    '2a7c7271295d6f43dc105910fe4b65df67cb30810f8c6f0e4aeded031802f1e2',
  ),
)
const rep = metodo
  .match(/A01 B02 [A-Z0-9 ]+/)[0]
  .trim()
  .split(' ')
export const repeticiones = [1, 2].flatMap((n) =>
  rep.map((id) => ({ ...originales.find((c) => c.id === id), rep: n })),
)
export const H = parseCases(reservaLuna, 'H-').map((item) => ({ id: item.id, q: item.questions, item }))
export const nuevas = JSON.parse(
  leer('reserva.json', '3ca89a0686d79f64cc0432804f8b521934aee5ffe353c013e4596170bdf95110'),
).map((c) => ({ ...c, item: sets.reserva.find((item) => item.id === c.id.slice(1)) }))
assert.deepEqual([originales.length, repeticiones.length, H.length, nuevas.length], [120, 24, 24, 30])
export const muestras = { estres: originales, repeticiones, H, nuevas }
export const key = (c) => c.id + '-' + (c.rep || 0)
export const leerFilas = (name) =>
  readFileSync(file(name), 'utf8').trim().split('\n').filter(Boolean).map(JSON.parse)
