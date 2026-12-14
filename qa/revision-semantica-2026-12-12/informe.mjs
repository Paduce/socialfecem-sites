import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { originales } from '../luna-evidencia-2026-12-12/muestras.mjs'
const f = (n) => new URL(n, import.meta.url)
const leer = (n) => readFileSync(f(n), 'utf8')
const filas = (n) => leer(n).trim().split('\n').map(JSON.parse)
const control = JSON.parse(leer('../estres-citas-2026-12-12/resultados.json')).casos
const base = filas('../estres-citas-2026-12-12/luna.ndjson')
const revisiones = filas('revisiones.ndjson')
const rep = filas('estabilidad.ndjson')
assert.equal(revisiones.length, 136)
assert.equal(new Set(revisiones.map((x) => x.id)).size, 136)
assert.equal(rep.length, 12)
const juicio = {
  B03: 'La respuesta explica que la bolsa es opcional. Falta distinguir los gastos de gestión de la entidad. El revisor la dio por completa aunque tenía esa información.',
  K02: 'La revisión distingue el pago a la entidad, la posible ayuda y los gastos de gestión. Cubre los tres sentidos de la consulta, aunque sigue hablando al lector como estudiante. La ficha pagoAEntidad contenía la distinción.',
  K05: 'Explica que 92 créditos bastan en el caso planteado, pero omite el umbral de 90 créditos. El dato figuraba en dos fichas y el revisor lo dejó pasar.',
  I09: 'El revisor pierde seguridad sobre la defensa del trabajo. Mantiene el caso real de FICO, el tema, el año y el enlace individual exigibles en la rúbrica. La ficha que recibió no explicita el estado de defensa.',
  F03: 'Añade una advertencia útil acerca de la implantación del plan. La respuesta anterior ya satisfacía el criterio.',
  H06: 'Se mantuvo el respaldo local de la primera ejecución porque el texto generado no superó la validación de cifras.',
}
// Valoración por lectura de las respuestas con la rúbrica original, sin usar el veredicto del revisor como nota.
const cambioNota = { K02: 'C' }
const estable = { B03: [], K02: [1, 2, 4, 5], K05: [3] }
const casos = originales.map((c) => {
  const t = base.find((x) => x.id === c.id).turnos
  assert.deepEqual(
    t.map((x) => x.consulta),
    c.q,
  )
  const antes = control.find((x) => x.id === c.id).actual
  const turnos = t.map((v, i) => {
    const r = revisiones.find((x) => x.id === c.id + '-' + i)
    assert.ok(r)
    const enlaces = r.enlaces || v.enlaces
    assert.ok(
      enlaces.every((l) => /^(mailto:|https:\/\/)/.test(l.url) && !l.url.includes('socialfecem.unizar.es')),
    )
    return {
      pregunta: v.consulta,
      original: v.respuesta,
      final: r.respuesta || v.respuesta,
      enlaces,
      originales: v.enlaces,
      estado: r.estado,
      motivo: r.motivo,
      ms: v.ms,
      extra: r.ms,
      procedencia: v.ruta,
      documentos: v.recuperados || [],
      apoyos: r.citados || v.citados || [],
    }
  })
  const repeticiones = estable[c.id]
    ? [1, 2, 3, 4, 5].map((i) => {
        const r =
          i === 1
            ? revisiones.find((x) => x.id === c.id + '-0')
            : rep.find((x) => x.id === c.id && x.rep === i)
        return { n: i, completa: estable[c.id].includes(i), texto: r.respuesta || t[0].respuesta }
      })
    : []
  return { ...c, antes, despues: cambioNota[c.id] || antes, comentario: juicio[c.id], turnos, repeticiones }
})
const uso = (llamadas) => {
  const total = (k) => llamadas.reduce((s, c) => s + c[k], 0)
  const entrada = total('entrada'),
    cache = total('cache'),
    salida = total('tokens')
  return {
    llamadas: llamadas.length,
    entrada,
    cache,
    salida,
    usd: ((entrada - cache) * 0.1 + cache * 0.01 + salida * 0.5) / 1e6,
  }
}
const metricas = (t) => {
  const tiempos = (x) => {
    const a = t.map(x).sort((a, b) => a - b)
    return { mediana: (a[a.length / 2 - 1] + a[a.length / 2]) / 2, p95: a[Math.ceil(a.length * 0.95) - 1] }
  }
  return {
    antes: tiempos((x) => x.ms),
    despues: tiempos((x) => x.ms + x.extra),
    cambios: t.filter((v) => v.estado === 'revisada').length,
  }
}
const resumen = {
  total: casos.length,
  completasAntes: casos.filter((x) => x.antes === 'C').length,
  completasDespues: casos.filter((x) => x.despues === 'C').length,
  antes: uso(base.flatMap((c) => c.turnos.flatMap((t) => t.llamadas))),
  extra: uso(revisiones.filter((r) => r.uso).map((r) => r.uso)),
  repeticionesExtra: uso(rep.map((r) => r.uso)),
  turnos: metricas(casos.flatMap((c) => c.turnos)),
  finales: metricas(casos.map((c) => c.turnos.at(-1))),
  circulares: 0,
}
const datos = { resumen, casos }
console.log(resumen)
writeFileSync(f('resultados.json'), JSON.stringify(datos, null, 2) + '\n')
const html = leer('plantilla.html').replace('<!--DATOS-->', () =>
  JSON.stringify(datos).replaceAll('<', '\\u003c'),
)
assert.ok(!/sk-proj-|OPENAI_API_KEY|\/Users\//.test(html))
writeFileSync(f('informe.html'), html)
