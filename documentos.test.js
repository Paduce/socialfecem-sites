import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { chat } from './chat.js'
import { localChat, isSensitive } from './faq.js'
import { normalize, recentTurns } from './intro.js'
import { paraRedactar, recuperar, ids } from './luna/evidencia.js'
import { comprobar } from './luna/verificar.js'
import { publicModules } from './guia-estatica.js'
import { asignaturasHistoricas } from './guia/folleto.js'
import { colaboraciones as publicas } from './guia/registro.js'
import { paraAuditoria } from './luna/procedencia.js'
const colaboraciones = paraAuditoria(publicas)
import { ordenDefensas, defensas } from './guia/ejemplos.js'
import { contraste } from './qa/documentos/casos.js'
import { comprobacion } from './qa/documentos/comprobacion.js'
import { contrasteNuevo, privacidad } from './qa/documentos/ampliacion.js'
const plan = (documentos = [], consultas = []) => ({
  tipo: 'consulta',
  perfil: 'general',
  documentos,
  consultas,
  horas: [],
})
const catalogo = new Map(recuperar(plan(ids), '').map((d) => [d.id, d]))

test('Los 24 documentos están inventariados y las pruebas no alimentan el índice', () => {
  const inventario = JSON.parse(
    readFileSync(new URL('./qa/documentos/inventario.json', import.meta.url), 'utf8'),
  )
  assert.deepEqual(
    inventario.map((d) => d.id),
    Array.from({ length: 24 }, (_, i) => i + 1),
  )
  assert.equal(new Set(inventario.map((d) => d.sha256)).size, 24)
  assert.equal(inventario.filter((d) => d.formato === 'docx').length, 18)
  assert.equal(
    inventario.filter((d) => d.formato === 'pdf').reduce((n, d) => n + d.unidades, 0),
    26,
  )
  const originales = JSON.stringify([...catalogo.values()])
  for (const fuente of inventario) {
    assert.match(fuente.sha256, /^[a-f0-9]{64}$/)
    assert.ok(!originales.includes(fuente.sha256))
    assert.equal(fuente.fichas.length === 0, ['pruebas', 'instrucciones'].includes(fuente.uso))
    for (const key of fuente.fichas) assert.ok(catalogo.has(key), key)
  }
  for (const item of [...contraste, ...contrasteNuevo, ...comprobacion, ...privacidad])
    assert.ok(!originales.includes(item.pregunta), item.id)
  for (const path of publicModules) assert.doesNotMatch(path, /qa|documentos|^luna|\.env|\.docx|\.pdf/)
  for (const doc of catalogo.values()) {
    const visible = [doc.titulo, doc.texto, doc.origen].join(' ')
    assert.equal(isSensitive(visible), false, doc.id)
    assert.doesNotMatch(visible, /deposita\.unizar|CONTENIDOS SOCIAL|\.docx\b|sk-proj-|\/Users\/|\.xlsx\b/i)
  }
})
test('Cobertura sin duplicados de las dos tablas, con modalidad y ubicación originales', () => {
  assert.deepEqual(
    colaboraciones.flatMap((c) => c.filas).sort((a, b) => a - b),
    Array.from({ length: 31 }, (_, i) => i + 2),
  )
  for (const c of colaboraciones) {
    const doc = catalogo.get('caso' + c.caso)
    assert.ok(doc.origen.includes(c.filas.join(', ')), doc.id)
    assert.match(doc.origen, /sin fecha/)
    for (const id of c.defensasAfines ?? []) assert.ok(ordenDefensas.includes(id))
  }
  assert.equal(new Set(ordenDefensas).size, 19)
  assert.equal(ordenDefensas.filter((k) => k.startsWith('publicado')).length, 5)
  for (const [pos, id] of ordenDefensas.entries()) {
    const [year, grado, , tema] = defensas[pos]
    const doc = catalogo.get(id)
    assert.ok(doc.texto.includes(tema))
    assert.equal(doc.origen, 'Registro de TFG defendidos · ' + grado + ' ' + year + ' · fila ' + (pos + 2))
  }
  assert.deepEqual(
    [2021, 2022, 2023, 2024, 2025].map((yr) => defensas.filter(([y]) => y === yr).length),
    [1, 2, 4, 8, 4],
  )
  assert.doesNotMatch(catalogo.get('publicado4').titulo, /A Vecinal/)
  assert.match(catalogo.get('publicado4').texto, /no identifica a A Vecinal/)
})

test('Gardeniers conserva la relación entre los dos porcentajes y sus canales, sin trasvasarlos a aRopa2', () => {
  for (const enunciado of ['Gardeniers', 'GardenIers', 'GARDENIERS', '¿Qué pasó con Gardeniers en redes?']) {
    const docs = paraRedactar(plan(['idea11']), enunciado)
    assert.equal(docs[0].id, 'caso8')
    assert.ok(!docs.some((d) => d.id === 'idea11'))
    assert.match(docs[0].texto, /5 estudiantes.*3 acciones.*25 % en actividad web.*10 % en alcance en redes/)
    assert.match(docs[0].texto, /no las etiqueta expresamente como metas ni demuestra que se alcanzaran/)
  }
  const docs = paraRedactar(plan([], ['Comparar aRopa2 y Gardeniers']), '¿Y el otro grupo?')
  assert.ok(docs.some((d) => d.id === 'caso8'))
  const ropa = docs.find((d) => d.id === 'caso14')
  assert.doesNotMatch(ropa.texto, /25 %|10 %/)
  assert.throws(() =>
    comprobar({ bloques: [{ texto: 'Mejoró un 25 %', apoyos: ['caso14'] }] }, docs, ['25 %'], ''),
  )
  const local = localChat({ question: contraste[0].pregunta })
  assert.ok(!('origenes' in local))
  assert.match(catalogo.get('caso8').origen, /Gardeniers.*fila 22/)
  assert.doesNotMatch(local.answer, /SIGMA|borrador/)
  const r = comprobar(
    { bloques: [{ texto: 'El 25 % se asocia a la propuesta de Gardeniers.', apoyos: ['caso8'] }] },
    docs,
    ['consulta'],
    '',
  )
  assert.ok(!('origenes' in r.output))
  assert.doesNotMatch(JSON.stringify(r.output), /fila 22|Registro de colaboraciones/i)
  assert.ok(!r.output.links.some(({ url }) => url.includes('socialfecem.unizar.es/')))
})

test('El folleto mantiene los siete cursos y rechaza cruces incompatibles entre asignaturas', () => {
  const pregunta =
    'En el folleto ¿se daban Marketing y RSC e Investigación de Mercados II en el mismo curso de MIM?'
  const docs = paraRedactar(plan(['matricula', 'folletoGrados', 'aula4', 'aula0']), pregunta)
  assert.equal(
    docs.some((d) => d.id === 'matricula'),
    false,
  )
  assert.equal(asignaturasHistoricas.length, 7)
  const validar = (texto) =>
    comprobar({ bloques: [{ texto, apoyos: ['folletoGrados'] }] }, docs, [pregunta], '')
  assert.throws(
    () => validar('Sí, Marketing y RSC e Investigación de Mercados II aparecen ambas en 4.º de MIM.'),
    /correspondencia/,
  )
  assert.throws(
    () => validar('Marketing y RSC (3.º de MIM). Investigación de Mercados II (4.º de MIM).'),
    /correspondencia/,
  )
  assert.throws(
    () => validar('Marketing y RSC (4.º de FICO). Investigación de Mercados II (3.º de MIM).'),
    /correspondencia/,
  )
  const filas = 'Marketing y RSC (4.º de MIM). Investigación de Mercados II (3.º de MIM).'
  assert.throws(
    () => validar('Sí. ' + filas + ' Por tanto, no aparecen en el mismo curso.'),
    /correspondencia/,
  )
  assert.throws(() => validar('Figuran en el mismo curso. ' + filas), /correspondencia/)
  assert.doesNotThrow(() => validar('No aparecen en el mismo curso. ' + filas))
  assert.doesNotThrow(() => validar('Son de cursos distintos. ' + filas))
  assert.doesNotThrow(() =>
    validar('Marketing y RSC (4.º de MIM). Investigación de Mercados II (3.º de MIM).'),
  )
  assert.doesNotThrow(() =>
    validar('Investigación de Mercados II era de tercero de MIM. Marketing y RSC, de cuarto.'),
  )
})

test('Las 60 consultas documentales tienen respuesta local y permiten continuar sin revelar datos', () => {
  for (const c of [...contraste, ...contrasteNuevo]) {
    let history = [],
      r
    for (const question of [...(c.previas ?? []), c.pregunta]) {
      r = localChat({ question, history })
      assert.ok(r.local && !r.private, c.id)
      assert.ok(r.answer.length <= 2000 && !isSensitive(r.answer), c.id)
      assert.ok(
        !r.links.some((l) => /socialfecem\.unizar\.es|fecem\.unizar\.es\/socialfecem/.test(l.url)),
        c.id,
      )
      history = recentTurns(history, history.length, question, r.answer)
    }
    for (const rx of c.minimos) assert.match(normalize(r.answer), rx, c.id)
  }
})
test('No se llama al modelo ni se conserva sesión al pedir nombres, expedientes o documentos privados', async (t) => {
  const api = t.mock.method(globalThis, 'fetch', () => {
    throw Error('No debe acceder a la red')
  })
  for (const { pregunta } of privacidad) {
    const r = await chat({ question: pregunta, history: [], memory: null }, 'prueba')
    assert.ok(r.private, pregunta)
    assert.equal(r.memory, undefined)
  }
  assert.equal(api.mock.callCount(), 0)
})

test('No se pueden intercambiar canales de Gardeniers ni negar una medición desconocida', () => {
  const evaluar = (texto, id) =>
    comprobar({ bloques: [{ texto, apoyos: [id] }] }, [catalogo.get(id)], ['¿Qué resultado se consiguió?'], '')
  for (const texto of [
    'El alcance en redes sociales fue del 25 %.',
    'Se planteó un 10 % de actividad web.',
    'El 25 % de aumento en el alcance en redes sociales.',
    'La actividad de la web aumentó un 10 %.',
  ])
    assert.throws(() => evaluar(texto, 'caso8'), /magnitud/, texto)
  for (const texto of [
    'Un 25 % en actividad web y un 10 % en alcance en redes sociales.',
    'Actividad web, 25 %. Alcance en redes, 10 %.',
    'Las cifras de 25 % y 10 % no son resultados verificados.',
  ])
    assert.doesNotThrow(() => evaluar(texto, 'caso8'), texto)
  for (const texto of [
    'Consta que no se midió el ahorro.',
    'No se hicieron prácticas y no se cuantificó el ahorro.',
    'No hubo mediciones de ahorro.',
  ])
    assert.throws(() => evaluar(texto, 'caso1'), /medicion/, texto)
  const correcto = 'No se realizaron prácticas. No consta si se midió el ahorro.'
  assert.equal(evaluar(correcto + ' [material revisado]', 'caso1').output.answer, correcto)
  assert.doesNotThrow(() => evaluar('No consta que se midiera la eficacia de la campaña.', 'caso13'))
})

test('Las comparaciones conservan los dos temas, la titulación de cada asignatura y los recuentos por actividad', () => {
  for (const c of comprobacion) {
    const r = localChat({ question: c.pregunta })
    assert.ok(r.local && !r.private && r.answer.length <= 2000, c.id)
    for (const rx of c.minimos) assert.match(normalize(r.answer), rx, c.id)
    const evidencias = paraRedactar(plan(), c.pregunta)
    if (['H29', 'R01', 'R02'].includes(c.id))
      assert.ok(
        evidencias.some((d) => d.id === 'folletoGrados'),
        c.id,
      )
    if (c.id === 'R07') {
      assert.ok(evidencias.some((d) => d.id === 'indicadores'))
      assert.ok(evidencias.some((d) => d.id === 'caso8'))
      assert.ok(!('origenes' in r))
      assert.ok(evidencias.some((d) => d.id === 'caso8' && d.origen))
    }
    if (c.id === 'R06') {
      assert.ok(!('origenes' in r))
      assert.ok(evidencias.filter((d) => d.origen).length >= 3)
      assert.doesNotMatch(r.answer, /\b(?:10|12|22) (?:estudiantes|personas)/)
    }
  }
  for (const c of colaboraciones) {
    for (const tamano of c.equipos || []) assert.ok(c.texto.includes(tamano + ' estudiantes'), c.tema)
  }
})

test('Dos entradas sin clave común no demuestran identidad ni diferencia de TFG', () => {
  const validar = (texto, apoyos = ['caso1', 'caso26', 'registro9']) =>
    comprobar(
      { bloques: [{ texto, apoyos }] },
      apoyos.map((k) => catalogo.get(k)),
      ['¿Y las prácticas?'],
      '',
    )
  for (const s of [
    'Hay un TFG distinto sobre consumo eléctrico. No se sabe si es el mismo.',
    'Son dos trabajos diferentes.',
    'Son el mismo TFG.',
    'No hay fechas, pero es un trabajo distinto.',
  ])
    assert.throws(() => validar(s), /identidad/)
  for (const s of [
    'Hay dos entradas distintas. Se desconoce si son el mismo TFG.',
    'La entrada de la Oficina Verde excluye las prácticas. La otra entrada no identifica a la Oficina Verde.',
    'No se puede asegurar que son dos trabajos diferentes.',
  ])
    assert.doesNotThrow(() => validar(s))
  assert.doesNotThrow(() => validar('Son dos TFG distintos.', ['registro11', 'registro12']))
})
