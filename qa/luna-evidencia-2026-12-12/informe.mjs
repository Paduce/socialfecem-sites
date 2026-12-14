import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { muestras, key, file, leerFilas, sha } from './muestras.mjs'
import { nota, turno, hash, textos } from '../luna-busqueda-2026-12-12/revision.mjs'
import { evaluarCaso } from '../banco.js'
import { normalize } from '../../intro.js'
import { sources } from '../../knowledge.js'

const read = (n) => readFileSync(file(n), 'utf8')
// Las notas manuales solo son válidas para estas respuestas exactas.
const huellas = Object.fromEntries(
  read('mediciones.sha256')
    .trim()
    .split('\n')
    .map((linea) => {
      const [firma, nombre] = linea.split('  ')
      assert.equal(sha(read(nombre)), firma, 'Cambio de respuestas o revisión en ' + nombre)
      return [nombre, firma]
    }),
)
const nombres = { anterior: 'Selector', nuevo: 'Redacción inicial', control: 'Redacción ajustada' }
const grupos = {
  nuevas: '30 reformulaciones reservadas',
  H: '24 preguntas históricas de reserva',
  estres: '120 conversaciones de estrés',
  repeticiones: '24 repeticiones de estabilidad',
}
const rev = { ...JSON.parse(read('revision.json')), control: JSON.parse(read('control.json')) }
const versiones = Object.keys(nombres)
const datos = Object.fromEntries(
  versiones.map((v) => {
    const rows = [
      ...(v === 'anterior' ? leerFilas('../luna-busqueda-2026-12-12/medio.ndjson') : []),
      ...leerFilas(v + '.ndjson'),
    ]
    const map = new Map(rows.map((r) => [key(r), r]))
    assert.equal(map.size, 198)
    assert.equal(rows.length, map.size)
    for (const id of Object.keys(rev[v])) assert.ok(map.has(id), id)
    return [v, map]
  }),
)
datos.comprobacion = new Map(leerFilas('comprobacion.ndjson').map((r) => [key(r), r]))
assert.equal(datos.comprobacion.size, 69)
rev.comprobacion = {
  'H08-0': [
    'P',
    'Menciona la autocandidatura y el control de requisitos, pero no indica expresamente que UNIVERSA facilita la documentación.',
  ],
}
const resumir = (v, c) => {
  const row = datos[v].get(key(c))
  assert.deepEqual(
    row.turnos.map((t) => t.consulta),
    c.q,
  )
  for (const t of row.turnos)
    for (const l of t.llamadas) {
      assert.equal(l.modelo, 'gpt-6-luna')
      assert.equal(l.esfuerzo, 'medium')
      assert.equal(l.http, 200)
      assert.ok(!l.web)
    }
  const t = row.turnos.at(-1)
  let [grado, observacion] = rev[v][key(c)] || ['C', '']
  if (!c.item && v === 'anterior') {
    assert.equal(t.respuesta, turno('medio', c, c.rep).respuesta)
    grado = nota(c, t)
    observacion = textos.get(hash(c, t)) || ''
  }
  assert.ok(['C', 'P', 'I', 'T'].includes(grado), key(c))
  const falta = c.item
    ? evaluarCaso(
        c.item,
        { answer: t.respuesta, private: t.privada, links: t.enlaces },
        [],
        '',
        normalize,
        sources,
      ).missing
    : undefined
  return {
    grado,
    observacion,
    falta,
    ruta: t.ruta,
    ms: t.ms,
    revision: t.revision,
    fallo: t.fallo,
    docs: t.citados || [],
    recuperados: t.recuperados || [],
    respuestas: row.turnos.map((a) => a.respuesta),
    enlaces: t.enlaces,
  }
}
const filas = Object.keys(grupos).flatMap((g) =>
  muestras[g].map((c) => ({
    grupo: g,
    comprobacion: datos.comprobacion.has(key(c)) ? resumir('comprobacion', c) : undefined,
    conceptos: c.item?.patterns.map((p) => p.source),
    id: c.id,
    rep: c.rep || 0,
    q: c.q,
    criterio: c.criterio || c.item.source,
    fuentes: c.refs || [c.item.refs],
    original: g === 'nuevas' ? c.item.questions : undefined,
    ...Object.fromEntries(versiones.map((v) => [v, resumir(v, c)])),
  })),
)
const cal = (rows, v, g) => rows.filter((r) => r[v].grado === g).length
function estadisticas(g, v) {
  const grupo = filas.filter((r) => r.grupo === g)
  const n = grupo.length
  const turnos = muestras[g].map((c) => datos[v].get(key(c)).turnos)
  const finales = turnos.map((t) => t.at(-1))
  const modelo = grupo.filter((r) => r[v].ruta === 'modelo')
  const llamadas = finales.flatMap((t) => t.llamadas)
  const tiempos = finales.map((t) => t.ms).sort((a, b) => a - b)
  const porCaso = (k) => Math.round(llamadas.reduce((s, l) => s + (l[k] || 0), 0) / n)
  const cambio = (a, b) =>
    grupo
      .filter((r) => (r.anterior.grado === 'C') === a && (r[v].grado === 'C') === b)
      .map((r) => r.id + (r.rep ? '/' + r.rep : ''))
  const lit = grupo.filter((r) => r[v].falta?.length === 0)
  return {
    n,
    completas: cal(grupo, v, 'C'),
    parciales: cal(grupo, v, 'P'),
    incorrectas: cal(grupo, v, 'I'),
    tecnicas: cal(grupo, v, 'T'),
    pct: Math.round((1000 * cal(grupo, v, 'C')) / n) / 10,
    suben: cambio(false, true),
    bajan: cambio(true, false),
    controlLiteral: grupo[0][v].falta ? lit.length : undefined,
    respuestasModelo: modelo.length,
    completasModelo: cal(modelo, v, 'C'),
    directas: finales.filter((t) => t.ruta === 'directa').length,
    respaldo: finales.filter((t) => t.ruta === 'respaldo').length,
    revisiones: finales.filter((t) => t.revision).length,
    medianaMs: (tiempos[Math.floor((n - 1) / 2)] + tiempos[Math.floor(n / 2)]) / 2,
    p95Ms: tiempos[Math.ceil(0.95 * n) - 1],
    entrada: porCaso('entrada'),
    salida: porCaso('tokens'),
    cache: porCaso('cache'),
    llamadasFinales: llamadas.length,
    totalTurnos: turnos.flat().length,
    totalLlamadas: turnos.flat().reduce((s, t) => s + t.llamadas.length, 0),
  }
}
const resultados = Object.fromEntries(
  Object.keys(grupos).map((g) => [g, Object.fromEntries(versiones.map((v) => [v, estadisticas(g, v)]))]),
)
const estabilidad = {}
for (const v of versiones) {
  const ids = [...new Set(muestras.repeticiones.map((c) => c.id))]
  const trios = ids.map((id) =>
    filas
      .filter((r) => r.id === id)
      .map((r) => r[v].grado)
      .join(''),
  )
  assert.equal(trios.length, 12)
  estabilidad[v] = {
    siempreCompletas: trios.filter((t) => t === 'CCC').length,
    mismaNota: trios.filter((t) => new Set(t).size === 1).length,
    casos: Object.fromEntries(ids.map((id, i) => [id, trios[i]])),
  }
}
const comprobacion = {}
for (const grupo of Object.keys(grupos)) {
  const filasGrupo = filas.filter((r) => r.grupo === grupo && r.comprobacion)
  if (['H', 'nuevas'].includes(grupo)) assert.equal(filasGrupo.length, muestras[grupo].length)
  comprobacion[grupo] = {
    n: filasGrupo.length,
    completas: cal(filasGrupo, 'comprobacion', 'C'),
    parciales: cal(filasGrupo, 'comprobacion', 'P'),
    incorrectas: cal(filasGrupo, 'comprobacion', 'I'),
    respaldo: filasGrupo.filter((r) => r.comprobacion.ruta === 'respaldo').length,
    controlLiteral: filasGrupo[0]?.comprobacion.falta
      ? filasGrupo.filter((r) => !r.comprobacion.falta.length).length
      : undefined,
  }
}
writeFileSync(
  file('resultados.json'),
  JSON.stringify({ resultados, estabilidad, comprobacion, huellas }, null, 2) + '\n',
)
const payload = JSON.stringify({ grupos, nombres, filas, resultados, estabilidad, comprobacion }).replaceAll(
  '<',
  '\\u003c',
)
writeFileSync(
  file('informe.html'),
  read('plantilla.html').replace('/*DATOS*/', () => payload),
)
console.table(
  Object.entries(resultados).flatMap(([g, stats]) =>
    versiones.map((v) => {
      const a = stats[v]
      return {
        g,
        v,
        C: a.completas,
        P: a.parciales,
        I: a.incorrectas,
        literal: a.controlLiteral,
        mediana: a.medianaMs,
        ganadas: a.suben.length,
        perdidas: a.bajan.length,
      }
    }),
  ),
)
