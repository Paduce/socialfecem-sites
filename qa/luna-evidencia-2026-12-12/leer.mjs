import { leerFilas, key, muestras } from './muestras.mjs'
import { sources } from '../../knowledge.js'
import { normalize } from '../../intro.js'
import { evaluarCaso } from '../banco.js'
const filtra = new RegExp(process.argv[2] || '.')
const prev = new Map(leerFilas('anterior.ndjson').map((r) => [key(r), r]))
const next = new Map(leerFilas('nuevo.ndjson').map((r) => [key(r), r]))
const indice = Object.fromEntries(Object.entries(sources).map(([k, [, v]]) => [v, k]))
const conjunto = process.argv[3] || 'estres'
for (const c of muestras[conjunto]) {
  const k = key(c)
  if (!filtra.test(c.id) || !next.has(k)) continue
  const actual = next.get(k).turnos.at(-1)
  const anterior = prev.get(k)?.turnos.at(-1)
  const simple = (t) =>
    t.respuesta.replace(/\s+/g, ' ') + ' [' + t.enlaces.map((l) => indice[l.url]).join(' ') + ']'
  const falta = (t) =>
    evaluarCaso(
      c.item,
      { answer: t.respuesta, links: t.enlaces, private: t.privada },
      [],
      '',
      normalize,
      sources,
    ).missing
  const info = (t) => (c.item && falta(t).length ? '!' : '')
  console.log(
    c.id,
    c.rep || '',
    c.q.join(' > '),
    c.criterio || c.item.patterns.map((p) => p.source).join(';') + ' ' + c.item.refs,
  )
  if (c.item && process.argv[4] !== 'nuevo') console.log('A' + info(anterior), simple(anterior))
  console.log('N' + info(actual), actual.fallo || '', simple(actual))
}
