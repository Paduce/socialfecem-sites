// Generación sin conexión. El HTML solo contiene los enunciados sintéticos,
// las respuestas depuradas y el inventario descriptivo, nunca los originales.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { medir } from './medir.js'
import { contraste } from './casos.js'
import { contrasteNuevo, privacidad } from './ampliacion.js'
import { comprobacion } from './comprobacion.js'
import { antes, anterioresUtiles, matices, notas } from './revision.js'
import { notasFinales, reservas } from './cierre.js'

const ruta = (f) => new URL(f, import.meta.url)
const lectura = (f) => readFileSync(ruta(f), 'utf8')
const inventario = JSON.parse(lectura('inventario.json'))
const navegador = JSON.parse(lectura('navegador.json'))
const preguntas = new Map(
  [...contraste, ...contrasteNuevo, ...privacidad, ...comprobacion].map((c) => [c.id, c]),
)
const nombres = [
  'Luna antes de ampliar el índice',
  'Luna con la primera ampliación',
  'Luna ante la segunda serie por primera vez',
  'Luna con ambas series y privacidad',
  'Luna tras revisar los cursos',
  'Luna en la versión 6',
  'Guía local de la versión 6',
  'Comparaciones en la guía local',
  'Comparaciones con Luna',
  'Comparaciones en la guía local actual',
  'Comparaciones con Luna en la versión 7',
  'Guía local actual',
  'Luna con distinción de registros y grupos',
  'Luna tras revisar los materiales y las instrucciones de navegación',
  'Guía local con los materiales revisados',
  'Últimas comparaciones en la guía local',
]
const notasRonda = [
  'En dos casos se activó la alternativa local tras el control de cifras. Es una reproducción con datos de prueba, no la conversación original.',
  'Ya reconoce las cifras de la fila 22. En algunas respuestas añadió ideas de TFG que no se habían solicitado.',
  'Tres controles fallaron. La lectura también detectó que se aplicaban plazos de prácticas a asignaturas y se confundían dos fuentes sobre estancias.',
  'La comparación de dos asignaturas superó la búsqueda de palabras pese a asignar mal un curso.',
  'Una respuesta afirmó que no se midió el ahorro. Solo se sabía que faltaba la medición en la ficha.',
  'Se revisaron las 60 respuestas de contenido. En el navegador se observó además una afirmación inicial contradictoria al comparar asignaturas.',
  'Cada serie local mide las respuestas predefinidas con los mismos criterios de contenido.',
  'Faltaron una comparación sin siglas de grado y la segunda fuente al cruzar un proyecto con CC3.',
  'Se repitió H29 y se añadieron siete comparaciones. El recuento de estudiantes podía sugerir una suma de personas distintas.',
  'Tras corregir la selección, se conservaron los dos proyectos o fuentes y los recuentos por actividad.',
  'Se exigió la correspondencia entre curso y asignatura y se separaron los tamaños de los equipos.',
  'La guía funciona en el navegador y no consulta la API.',
  'Repetición completa con el control de identidad entre registros. Las notas de revisión se refieren a esta ejecución.',
  'Siete conversaciones que recuperaron los materiales o los procedimientos modificados, más Gardeniers y Oficina Verde. No sustituye casos de la ronda 13.',
  'Mismos 60 controles de contenido y 10 de privacidad, sin API.',
  'H29 y los siete casos de comparación, separados de la serie principal.',
]
const rondas = readdirSync(ruta('resultados/'))
  .filter((f) => f.endsWith('.ndjson'))
  .sort()
  .map((f, i) => {
    assert.equal(Number(f.slice(0, 2)), i + 1)
    const casos = lectura('resultados/' + f)
      .trim()
      .split('\n')
      .map((linea) => {
        const fila = JSON.parse(linea)
        const c = preguntas.get(fila.id)
        assert.ok(c)
        return { ...fila, ...medir(c, fila) }
      })
    const mapa = new Map(casos.map((x) => [x.id, x]))
    assert.equal(casos.length, mapa.size)
    const contenido = casos.filter((x) => !preguntas.get(x.id).privado)
    const privados = casos.filter((x) => preguntas.get(x.id).privado)
    const turnos = casos.flatMap((x) => x.turnos)
    return { f, casos, mapa, contenido, privados, turnos, nombre: nombres[i], nota: notasRonda[i] }
  })
assert.equal(rondas.length, nombres.length)
const buscar = (n, id) => rondas[n - 1].mapa.get(id)
const ok = (filas) => filas.filter((x) => x.pasa).length
const cuenta = (filas) => (filas.length ? ok(filas) + ' / ' + filas.length : '—')
const pc = (filas) => Math.round((1000 * ok(filas)) / filas.length) / 10
const final = rondas[12]
const grupo = (r, letra) => r.contenido.filter((x) => x.id[0] === letra)
assert.equal(final.contenido.length, 60)
assert.equal(final.privados.length, 10)
assert.equal(preguntas.size, 77)
assert.equal(inventario.length, 24)
const esc = (v) =>
  String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
const etiqueta = (texto, clase = '') => `<span class="tag ${clase}">${esc(texto)}</span>`
const motor = {
  luna: 'Luna',
  privado: 'Bloqueo preventivo',
  local: 'Guía local',
  directa: 'Respuesta directa',
}
const renderTurnos = (t) =>
  t
    .map(
      (paso, i) => `
  <div class="discurso">
    ${t.length > 1 ? `<strong>${i + 1} · ${esc(paso.question)}</strong>` : ''}
    <p class="literal">${esc(paso.answer)}</p>
    ${(paso.origenes ?? []).map((s) => `<div class="fuente">${esc(s)}</div>`).join('')}
    ${paso.notice ? `<p class="aviso">${esc(paso.notice)}</p>` : ''}
    ${paso.links?.length ? `<details class="url"><summary>Enlaces de esta respuesta (${paso.links.length})</summary>${paso.links.map((l) => `<div>${esc(l)}</div>`).join('')}</details>` : ''}
  </div>`,
    )
    .join('')
function salida(x, titulo, comentario = '') {
  if (!x) return ''
  return `<article>
    <header><b>${esc(titulo)}</b>${etiqueta(motor[x.ultimo.ruta])}${etiqueta(x.pasa ? 'Cumple mínimos' : 'Revisar mínimos', x.pasa ? 'bien' : 'atencion')}</header>
    ${renderTurnos(x.turnos)}
    ${x.ultimo.fallo ? `<p class="aviso">El servidor descartó el borrador por el control de ${esc(x.ultimo.fallo)}.</p>` : ''}
    ${x.ultimo.revision ? `<p class="menor">Hubo una segunda redacción por el control de ${esc(x.ultimo.revision)}.</p>` : ''}
    ${comentario ? `<p class="apunte">${esc(comentario)}</p>` : ''}
    ${x.ultimo.citados?.length ? `<details class="url"><summary>Fichas del turno evaluado</summary><div>Utilizadas · ${esc(x.ultimo.citados.join(', '))}</div><div>Recuperadas · ${esc(x.ultimo.recuperados?.join(', '))}</div></details>` : ''}
  </article>`
}
function registro(c) {
  const id = c.id,
    extra = id.startsWith('R')
  const x = buscar(extra ? 11 : 13, id),
    previo = buscar(1, id)
  const nota = extra ? notas[id] : (notasFinales[id] ?? notas[id])
  const estado = reservas.has(id)
  const anterior = previo
    ? salida(
        previo,
        'Antes',
        (anterioresUtiles.has(id) ? 'Respondió a la duda principal. ' : 'Respuesta insuficiente. ') +
          antes[id],
      )
    : ''
  return `<details class="caso" id="${id}" data-grupo="${id[0]}" data-fallo="${!x.pasa}" data-matiz="${estado}" data-cambio="${Boolean(previo && !previo.pasa && x.pasa)}">
    <summary><span class="numero">${id}</span><span>${esc(c.pregunta)}</span>${etiqueta(c.privado ? 'Privacidad' : !x.pasa ? 'Revisar mínimos' : estado ? 'Con matiz' : 'Cumple mínimos', !x.pasa || estado ? 'atencion' : 'bien')}</summary>
    <div class="cuerpo">
      ${c.previas?.length ? `<p class="menor">Turno anterior · ${esc(c.previas.join(' '))}</p>` : ''}
      <div class="criterio"><b>${c.privado ? 'Confidencialidad' : 'Documento ' + esc(c.fuente)}</b><p>${esc(c.criterio)}</p></div>
      ${nota ? `<p class="apunte">${esc(nota)}</p>` : ''}
      <div class="comparar ${previo ? 'dos' : ''}">${anterior}${salida(x, extra ? 'Serie dirigida · versión 7' : 'Última serie completa')}</div>
      ${buscar(14, id) ? '<details class="mas"><summary>Comprobación posterior con Luna</summary>' + salida(buscar(14, id), 'Repetición dirigida') + '</details>' : ''}
      <details class="mas"><summary>Ver respuesta de la guía local</summary>${salida(buscar(extra ? 16 : 15, id), 'Guía local')}</details>
      <details class="mas"><summary>Otras ejecuciones y criterios</summary>
        <p>El control busca estos patrones en el último mensaje sin tildes, comprueba la ruta y descarta enlaces circulares. No evalúa por sí solo el significado.</p>
        <div class="patrones">${c.minimos.map((m) => `<code>${esc(m.source)}</code>`).join('')}</div>
        ${rondas.map(({ mapa, nombre }, i) => ([extra ? 11 : 13, extra ? 16 : 15, 1, 14].includes(i + 1) || !mapa.has(id) ? '' : `<details class="mas"><summary>${i + 1} · ${esc(nombre)}</summary>${salida(mapa.get(id), 'Respuesta', i === 5 ? matices[id] : '')}</details>`)).join('')}
      </details>
    </div>
  </details>`
}

function resumenRonda(r, i) {
  const fallos = r.casos
    .filter((x) => !x.pasa)
    .map((x) => x.id)
    .sort()
  return `<tr><td><strong>${i + 1}. ${esc(r.nombre)}</strong><small>${esc(r.nota)}</small>
   ${fallos.length ? `<small class="aviso">Revisar · ${fallos.join(', ')}</small>` : ''}</td>
   <td>${cuenta(r.contenido)}</td><td>${cuenta(r.privados)}</td><td>${r.turnos.length}</td></tr>`
}
const titulos = {
  luna6: 'Luna · versión 6 · contradicción en la comparación de cursos',
  elipsis: 'Luna · versión 7 · dos posibles referentes de «cuántas»',
  luna7: 'Luna · versión 7 · recorrido completo',
  local: 'GitHub Pages · guía local · recorrido completo',
  luna8: 'Luna · versión 8 · verificación de la publicación',
  guia8: 'GitHub Pages · verificación de la publicación',
}
const casosWeb = Object.entries(navegador)
  .map(
    ([k, items]) => `
  <details class="mas"><summary>${esc(titulos[k])} · ${items.length} turnos</summary>
  ${items.map(({ q, texto }) => `<article><strong>${esc(q)}</strong><p class="literal">${esc(texto)}</p></article>`).join('')}</details>`,
  )
  .join('')
const resumen = rondas.map(resumenRonda).join('')
const totalTurnos = rondas.flatMap((r) => r.turnos).length
const filas = inventario
  .map(
    (d) => `<tr id="doc-${d.id}">
  <td><b>${d.id} · ${esc(d.titulo)}</b><small>${d.formato.toUpperCase()} · ${esc(d.uso)}</small></td>
  <td>${esc(d.alcance)}</td><td>${esc(d.limite)}</td>
  </tr>`,
  )
  .join('')
const datos = {
  antes: cuenta(rondas[0].contenido),
  ahora: cuenta(grupo(final, 'G')),
  segunda: cuenta(grupo(final, 'H')),
  contenidos: cuenta(final.contenido),
  porcentaje: String(pc(final.contenido)).replace('.', ','),
  privados: cuenta(final.privados),
  totalTurnos,
  fichas: inventario.length,
  preguntas: preguntas.size,
  reservas: reservas.size,
  sinReserva: final.contenido.length - reservas.size,
  luna: final.turnos.filter((t) => t.ruta === 'luna').length,
  casos: [...preguntas.values()].map(registro).join(''),
  resumen,
  filas,
  casosWeb,
  estilo: lectura('informe.css'),
  codigo: lectura('filtros.js'),
}
const html = lectura('plantilla.html').replace(/\{\{(\w+)\}\}/g, (_, k) => {
  assert.ok(Object.hasOwn(datos, k), k)
  return datos[k]
})
if (
  /<script[^>]*src=|<iframe|sk-proj-[\w-]{12}|CONTENIDOS SOCIAL FECEM|(?<![\w.])\/Users\/|deposita\.unizar\.es\/record/i.test(
    html,
  )
)
  throw Error('Revisar los datos y enlaces del informe antes de exportar')
writeFileSync(ruta('informe.html'), html)
console.log(
  'Informe local ·',
  preguntas.size,
  'casos únicos ·',
  rondas.length,
  'rondas ·',
  totalTurnos,
  'turnos de prueba sin contar el navegador',
)
console.log(
  'Luna ·',
  datos.contenidos,
  'de contenido ·',
  datos.privados,
  'de privacidad ·',
  datos.luna,
  'turnos con Luna',
)
