import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { originales, leerFilas } from '../luna-evidencia-2026-12-12/muestras.mjs'
const path = (n) => new URL(n, import.meta.url)
const read = (n) => readFileSync(path(n), 'utf8')
const json = (n) => JSON.parse(read(n))
const nueva = read('luna.ndjson').trim().split('\n').map(JSON.parse)
const previa = leerFilas('control.ndjson').filter((t) => !t.rep)
const notas = json('../luna-evidencia-2026-12-12/control.json')
const web = json('publica.json')
const parciales = {
  B03: 'Explica que la ayuda a la estudiante es opcional, pero omite la diferencia con los gastos de gestión que asume la entidad. La ficha de gastos estaba disponible. La repetición pública también omitió la distinción.',
  K02: 'Asume que pregunta un estudiante. Explica la bolsa y un posible cobro al alumno, pero no pide aclaración ni aborda los gastos de la entidad. La búsqueda no recuperó la ficha de gastos.',
  K05: 'Interpreta las erratas y los 92 créditos. No explicita el requisito de 90 créditos, aunque figuraba en la ficha recuperada. La repetición pública sí lo indicó.',
}
assert.equal(nueva.length, 120)
const esCircular = (l) =>
  l.url.startsWith('/') ||
  /^https?:\/\/(?:socialfecem\.unizar\.es|socialfecem-demo\.pducec\.chatgpt\.site|paduce\.github\.io)(?:\/|$)/i.test(
    l.url,
  )
const casos = originales.map((c) => {
  const a = previa.find((x) => x.id === c.id).turnos.at(-1)
  const b = nueva.find((x) => x.id === c.id).turnos
  assert.deepEqual(
    b.map((t) => t.consulta),
    c.q,
  )
  const t = b.at(-1)
  const [antes = 'C', razon = ''] = notas[c.id + '-0'] || []
  const actual = Object.hasOwn(parciales, c.id) ? 'P' : 'C'
  const w = web.find((x) => x.id === c.id)?.turnos.at(-1)
  return {
    ...c,
    antes,
    actual,
    razon,
    nota: parciales[c.id] || '',
    previa: a.respuesta,
    ruta: t.ruta,
    vueltas: b.map((t) => ({ q: t.consulta, a: t.respuesta, ms: t.ms, links: t.enlaces, ruta: t.ruta })),
    publica: w?.answer,
    aviso: w?.notice,
    circularAntes: a.enlaces.some(esCircular),
    circular: t.enlaces.some(esCircular),
    externa: t.enlaces.some((l) => l.url.startsWith('https://') && !esCircular(l)),
    portadaAntes: a.enlaces.some((l) => l.url === 'https://socialfecem.unizar.es/'),
  }
})
const turnos = nueva.flatMap((x) => x.turnos)
const api = turnos.flatMap((t) => t.llamadas)
const tiempos = turnos.map((t) => t.ms).sort((a, b) => a - b)
const suma = (f) => casos.filter(f).length
const resumen = {
  conversaciones: casos.length,
  mensajes: turnos.length,
  completas: suma((x) => x.actual === 'C'),
  parciales: suma((x) => x.actual === 'P'),
  anteriores: suma((x) => x.antes === 'C'),
  luna: suma((x) => x.ruta === 'modelo'),
  lunaCompletas: suma((x) => x.ruta === 'modelo' && x.actual === 'C'),
  directas: suma((x) => x.ruta === 'directa'),
  respaldo: suma((x) => x.ruta === 'respaldo'),
  externas: suma((x) => x.externa),
  circulares: suma((x) => x.circular),
  circularesAntes: suma((x) => x.circularAntes),
  portadaAntes: suma((x) => x.portadaAntes),
  turnosCirculares: turnos.filter((t) => t.enlaces.some(esCircular)).length,
  llamadas: api.length,
  modelos: [...new Set(api.map((l) => l.modelo))],
  esfuerzo: [...new Set(api.map((l) => l.esfuerzo))],
  erroresHTTP: api.filter((l) => l.http !== 200).length,
  medianaMs: (tiempos[67] + tiempos[68]) / 2,
  p95Ms: tiempos[Math.ceil(0.95 * tiempos.length) - 1],
}
console.log(resumen)
const datos = JSON.stringify({ resumen, casos })
writeFileSync(path('resultados.json'), JSON.stringify({ resumen, casos }, null, 2) + '\n')
writeFileSync(
  path('informe.html'),
  read('plantilla.html').replace('<!--DATOS-->', () => datos.replaceAll('<', '\\u003c')),
)
