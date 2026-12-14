import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat } from './chat.js'
import { fichas } from './guia/contenido.js'
import { validarPeticion } from './peticion.js'
import { recentTurns, maxTurns } from './intro.js'
import { agendaConsulta } from './guia/calendario.js'
import { fechaMadrid, inicioCurso, resolverFechas, textoFecha, compararPeriodos } from './guia/fechas.js'
import { comprobar } from './luna/verificar.js'
import { sources } from './knowledge.js'
import { indicadores, sourceChecker } from './fuentes.js'

const instante = (dia) => new Date(dia + 'T12:00:00Z')
const inicio = '2026-12-13'
const hoy = (dia = inicio) => fechaMadrid(instante(dia))
const fechas = (q, dia) => resolverFechas(q, hoy(dia)).map(textoFecha)
const agenda = (q, dia, anterior, plan) => agendaConsulta(q, hoy(dia), anterior?.memoria, plan)
const evidencias = (a) =>
  a.documentos
    .slice(1)
    .map((d) => d.texto)
    .join('\n')
const defensa = '¿Cuándo deposito el TFG para defenderlo en septiembre?'
const matricula = 'Quiero ampliar matrícula para el segundo semestre de este curso'
const fechaTFG =
  'Para la convocatoria del curso 2026-27, el depósito es del 19 al 23 de julio de 2027 y la defensa del 1 al 7 de septiembre de 2027.'
const plan = (tramites = ['defensaTFG'], contexto = 'nuevo') => ({
  tipo: 'consulta',
  perfil: 'estudiante',
  consultas: ['depósito de TFG'],
  documentos: ['plazosTFG'],
  horas: [],
  calendario: { contexto, sentido: 'neutro', tramites },
})
const salida = (texto = fechaTFG, ...ids) => ({
  bloques: [{ texto, apoyos: ids.length ? ids : ['fechaConsulta', 'convocatorias2026'] }],
})

test('El reloj de Zaragoza es independiente del huso del servidor, del horario de verano y de las fechas enviadas por el cliente', () => {
  for (const [iso, etiqueta, curso] of [
    ['2026-12-31T22:59Z', '31 de diciembre de 2026', 2026],
    ['2026-12-31T23:00Z', '1 de enero de 2027', 2026],
    ['2027-08-31T21:59Z', '31 de agosto de 2027', 2026],
    ['2027-08-31T22:00Z', '1 de septiembre de 2027', 2027],
    ['2027-03-28T01:10Z', '28 de marzo de 2027', 2026],
  ]) {
    const f = fechaMadrid(new Date(iso))
    assert.equal(textoFecha(f), etiqueta)
    assert.equal(inicioCurso(f), curso)
  }
  assert.deepEqual(
    validarPeticion(
      JSON.stringify({ question: defensa, fecha: '2039-02-03', hoy: 'ayer', instante: 0, agenda: {} }),
    ),
    { question: defensa, history: [] },
  )
})
test('Una intención futura o pasada cambia el año. El mes actual no avanza porque haya vencido un plazo', () => {
  for (const [q, d, esperado] of [
    ['prácticas este verano', inicio, 'verano de 2027'],
    ['este verano hice prácticas', inicio, 'verano de 2026'],
    ['el verano que viene', '2027-01-11', 'verano de 2027'],
    ['este verano', '2027-08-31', 'verano de 2027'],
    ['el próximo verano', '2027-07-01', 'verano de 2028'],
    ['el verano pasado', '2027-02-03', 'verano de 2026'],
    ['en septiembre', inicio, 'septiembre de 2027'],
    ['en setiembre', '2027-09-30', 'septiembre de 2027'],
    ['en septiembre defendí el TFG', inicio, 'septiembre de 2026'],
    ['el próximo septiembre', '2027-09-06', 'septiembre de 2028'],
    ['septiembre pasado', '2027-09-07', 'septiembre de 2026'],
    ['el 5 de septiembre de 2025', inicio, '5 de septiembre de 2025'],
    ['el curso que viene', inicio, 'curso 2027-28'],
    ['curso siguiente', inicio, 'curso 2027-28'],
    ['el próximo curso', '2027-09-01', 'curso 2028-29'],
    ['curso 26/27', inicio, 'curso 2026-27'],
    ['curso 2025–2026', inicio, 'curso 2025-26'],
    ['el curso anterior', inicio, 'curso 2025-26'],
    ['el año que viene', inicio, 'año 2027'],
    ['el mes que viene', inicio, 'enero de 2027'],
    ['mañana por la mañana', '2026-12-31', '1 de enero de 2027'],
    ['ayer', '2028-03-01', '29 de febrero de 2028'],
    ['pasado mañana', '2027-02-27', '1 de marzo de 2027'],
    ['dentro de un mes', '2028-01-31', '29 de febrero de 2028'],
    ['dentro de 2 semanas', '2027-03-21', '4 de abril de 2027'],
  ])
    assert.deepEqual(fechas(q, d), [esperado], q)
  for (const q of [
    'turno de mañana',
    'por la mañana',
    'horario de mañana',
    'estoy en segundo curso',
    'este curso de formación de UNIVERSA',
    '¿Cuántas horas son 12 ECTS?',
  ])
    assert.deepEqual(fechas(q), [], q)
  assert.deepEqual(fechas('este verano y el próximo curso'), ['verano de 2027', 'curso 2027-28'])
  assert.deepEqual(fechas('del 12 al 14 de agosto'), ['12 de agosto de 2027', '14 de agosto de 2027'])
  assert.deepEqual(fechas('en julio y agosto del próximo curso'), [
    'julio de 2028',
    'agosto de 2028',
    'curso 2027-28',
  ])
  assert.deepEqual(fechas('en septiembre de este curso defiendo el TFG'), [
    'septiembre de 2027',
    'curso 2026-27',
  ])
  assert.deepEqual(fechas('empiezo en septiembre del próximo curso'), ['septiembre de 2027', 'curso 2027-28'])
})
test('Un periodo sugerido por el modelo no puede cambiar una fecha explícita o imponer una fecha oficial', () => {
  assert.equal(resolverFechas('el verano pasado', hoy(), { sentido: 'futuro' })[0].ano, 2026)
  assert.equal(resolverFechas('en septiembre de 2030', hoy(), { sentido: 'pasado' })[0].ano, 2030)
  assert.equal(resolverFechas('en septiembre', hoy(), { sentido: 'pasado' })[0].ano, 2026)
  assert.equal(resolverFechas('el 29 de febrero de 2027', hoy())[0].tipo, 'invalida')
  assert.equal(resolverFechas('el 29 de febrero de 2028', hoy())[0].tipo, 'dia')
  assert.equal(agenda('¿Qué TFG se defendieron en 2026?'), undefined)
})
test('Cada convocatoria se busca en su propio curso y se conserva el plazo de depósito asociado a la defensa', () => {
  const septiembre = agenda(defensa)
  assert.match(
    evidencias(septiembre),
    /curso 2026-27.*19 al 23 de julio de 2027.*1 al 7 de septiembre de 2027/,
  )
  assert.doesNotMatch(evidencias(septiembre), /9 al 15 de junio/)
  assert.match(
    evidencias(agenda('¿Y si al final prefiero junio?', inicio, septiembre)),
    /9 al 15 de junio de 2027.*22 de junio de 2027/,
  )
  const anterior = agenda('En septiembre defendí mi TFG. ¿A qué convocatoria corresponde?')
  assert.match(evidencias(anterior), /curso 2025-26.*1 al 4 de septiembre de 2026.*11 de septiembre de 2026/)
  assert.doesNotMatch(evidencias(anterior), /julio de 2027/)
  const futuro = agenda('Quiero defender el TFG en septiembre de 2028')
  assert.match(evidencias(futuro), /septiembre de 2028.*no tengo verificada/)
  assert.doesNotMatch(evidencias(futuro), /julio|\d{4}-\d{2}/)
  assert.equal(
    agenda('Perdona, en 2027. ¿Entonces cuándo lo deposito?', inicio, futuro).memoria.periodo.ano,
    2027,
  )
  assert.match(
    evidencias(agenda('¿Y cuándo lo deposito?', '2027-10-01', septiembre)),
    /23 de julio de 2027 \(periodo terminado\)/,
  )
  assert.match(
    evidencias(agenda('¿Hasta cuándo puedo pedir tribunal para matrícula de honor del TFG en septiembre?')),
    /13 de septiembre de 2027.*23 al 24 de septiembre de 2027/,
  )
})
test('Se calcula si el plazo está pendiente, en curso o terminado a ambos lados del último día', () => {
  for (const [q, inicio, fin, despues] of [
    [defensa, '2027-07-19', '2027-07-23', '2027-07-24'],
    [matricula, '2027-01-28', '2027-02-15', '2027-02-16'],
  ]) {
    assert.match(evidencias(agenda(q)), /\(próximo\)/)
    assert.match(evidencias(agenda(q, inicio)), /\(en curso\)/)
    assert.match(evidencias(agenda(q, fin)), /hoy es el último día/)
    assert.match(
      evidencias(agenda(q, despues)),
      q === defensa
        ? /23 de julio de 2027 \(periodo terminado\)/
        : /15 de febrero de 2027 \(periodo terminado\)/,
    )
  }
  assert.match(evidencias(agenda(matricula)), /modelo sucesivo.*28 de enero al 15 de febrero de 2027/)
  assert.doesNotMatch(
    evidencias(agenda('¿Qué días me puedo matricular el próximo curso?')),
    /julio|enero|febrero/,
  )
})
test('El final del curso, el periodo no lectivo y las actas se mantienen separados y no se extrapolan', () => {
  const q = '¿Hasta cuándo puedo hacer prácticas curriculares este verano?'
  const verano = agenda(q)
  assert.match(
    evidencias(verano),
    /verano de 2027.*curso 2026-27.*31 de agosto de 2027.*12 de julio al 31 de agosto de 2027.*27 de septiembre de 2027.*actas/,
  )
  assert.match(
    evidencias(agenda(q, '2026-07-10')),
    /13 de julio al 31 de agosto de 2026.*25 de septiembre de 2026/,
  )
  assert.doesNotMatch(evidencias(agenda(q, '2027-12-13')), /31 de agosto|27 de septiembre/)
  assert.match(
    evidencias(agenda('¿Cuándo es el periodo no lectivo de este verano?')),
    /12 de julio al 31 de agosto de 2027/,
  )
  for (const a of [verano, agenda(defensa), agenda(matricula), agenda('¿Cuándo me apunto hoy en SIGMA?')]) {
    for (const fuente of a.documentos.slice(1).flatMap((d) => d.refs)) {
      assert.ok(indicadores[fuente])
      assert.match(sources[fuente][1], /^https:\/\/(?!socialfecem)[^.]+\.unizar\.es\//)
    }
  }
})
test('SIGMA toma el mes real de inscripción y evita crear un día 30 o moverlo al 28', () => {
  const sigma = (q, d) => evidencias(agenda('Inscribirme en ofertas de prácticas en SIGMA ' + q, d))
  assert.match(sigma('hoy'), /13 de diciembre de 2026.*fuera.*15 al 20 de diciembre de 2026/)
  assert.match(
    sigma('mañana', '2026-12-31'),
    /1 de enero de 2027.*dentro.*30 de diciembre de 2026 al 5 de enero de 2027/,
  )
  assert.match(
    sigma('en febrero'),
    /30 de enero al 5 de febrero de 2027.*15 al 20 de febrero de 2027.*no tiene día 30/,
  )
  assert.doesNotMatch(sigma('en marzo'), /(28|29|30) de febrero/)
  assert.match(sigma('el 30 de febrero'), /no existe/)
})
test('Las fechas de una repregunta se comparan sin inventar orden para periodos que se solapan', () => {
  const anterior = agenda('Defender el TFG en junio')
  const nueva = agenda(
    '¿Podría empezar a hacerlo el verano del curso siguiente?',
    inicio,
    anterior,
    plan(['otro'], 'seguimiento').calendario,
  )
  assert.ok(nueva.inicioTardio)
  assert.match(nueva.comparacion, /verano de 2028 es posterior a junio de 2027/)
  assert.equal(compararPeriodos({ tipo: 'mes', mes: 7, ano: 2027 }, { tipo: 'verano', ano: 2027 }), undefined)
})

function simular(t, ...mensajes) {
  const llamadas = []
  t.mock.method(globalThis, 'fetch', async (url, opciones) => {
    assert.equal(url, 'https://api.openai.com/v1/responses')
    const body = JSON.parse(opciones.body)
    llamadas.push({ ...body, input: JSON.parse(body.input) })
    const dato = mensajes.shift()
    if (!dato) return Response.json({}, { status: 503 })
    return Response.json({
      status: 'completed',
      output: [{ content: [{ type: 'output_text', text: JSON.stringify(dato) }] }],
    })
  })
  return llamadas
}

test('Las dos llamadas de Luna comparten reloj, sin aceptar la fecha del cuerpo ni usar los días como horas', async (t) => {
  const llamadas = simular(t, plan(), salida())
  let fuentes
  const r = await chat(
    {
      question: 'El 19 de julio de 2027 habré hecho 120 horas. ¿Podré depositar el TFG para septiembre?',
      hoy: '2035-10-01',
      memory: null,
    },
    'prueba',
    async (refs) => {
      fuentes = refs
      return []
    },
    undefined,
    instante(inicio),
  )
  assert.equal(r.local, false)
  assert.equal(llamadas.length, 2)
  for (const llamada of llamadas) {
    assert.match(llamada.instructions, /Europe\/Madrid.*13 de diciembre de 2026/)
    assert.doesNotMatch(JSON.stringify(llamada.input), /2035/)
  }
  assert.deepEqual(
    llamadas[0].input.cantidades.map((n) => n.valor),
    [120],
  )
  assert.equal(llamadas[1].input.evidencia[0].id, 'fechaConsulta')
  assert.deepEqual(fuentes, ['tfgCurso'])
  assert.deepEqual(
    r.links.map((l) => l.url),
    [sources.tfgCurso[1]],
  )
  assert.deepEqual(JSON.parse(r.memory.summary).agenda.periodo, { tipo: 'mes', ano: 2027, mes: 9 })
})
test('La validación comprueba días, meses y años en su bloque. Nunca presta esos números para horas o importes', () => {
  const a = agenda(defensa)
  const revisar = (texto, ...ids) => comprobar(salida(texto, ...ids), a.documentos, [defensa], '', a)
  assert.equal(revisar(fechaTFG).output.answer, fechaTFG)
  assert.throws(() => revisar(fechaTFG.replace('19 al 23 de julio', '19 al 23 de septiembre')), /fecha/)
  assert.throws(() => revisar(fechaTFG.replace('julio de 2027', 'julio de 2028')), /fecha/)
  assert.throws(() => revisar(fechaTFG, 'fechaConsulta'), /fecha/)
  assert.throws(() => revisar('Consulta el calendario para septiembre.'), /fecha/)
  for (const extra of [' Cuesta 19 €.', ' Exige 23 horas.', ' Es un 7 %.', ' Son 2027 créditos.'])
    assert.throws(() => revisar(fechaTFG + extra), /cifra|importe/)
  const futura = agenda('Quiero defender el TFG en septiembre de 2028.')
  const fuera = salida(
    'La defensa de septiembre de 2028 es del curso 2027-28.',
    'fechaConsulta',
    futura.documentos[1].id,
  )
  assert.throws(() => comprobar(fuera, futura.documentos, ['septiembre de 2028'], '', futura), /fecha/)
})
test('Un primer intento genérico se corrige. Un segundo sin respaldo activa la alternativa local con el mismo reloj', async (t) => {
  const llamadas = simular(
    t,
    plan(),
    salida('Consulta las fechas de la convocatoria.'),
    salida(),
    plan(),
    salida('Deposita el 7 de julio de 2027.'),
    salida('Deposita el 7 de julio de 2027.'),
  )
  const r = await chat({ question: defensa }, 'prueba', undefined, undefined, instante(inicio))
  assert.equal(r.answer, fechaTFG)
  assert.equal(r.local, false)
  assert.match(llamadas[2].input.correccion, /periodo interpretado/)
  const r2 = await chat({ question: defensa }, 'prueba', undefined, undefined, instante('2027-07-24'))
  assert.equal(r2.local, true)
  assert.match(r2.answer, /23 de julio de 2027 \(periodo terminado\)/)
  assert.doesNotMatch(r2.answer, /7 de julio de 2027/)
})
test('Una convocatoria firmada sobrevive al cambio de mes y a la compactación, pero nunca se hereda tras un reinicio o una firma falsa', async (t) => {
  const llamadas = simular(t, plan(), salida(), plan(['defensaTFG'], 'seguimiento'), salida())
  let history = [],
    memory = null
  const turno = async (question, dia = inicio) => {
    const r = await chat({ question, history, memory }, 'prueba', undefined, undefined, instante(dia))
    assert.ok(r.memory)
    memory = r.memory
    history = recentTurns(history, memory.keep, question, r.answer)
    return r
  }
  await turno(defensa)
  for (let i = 0; i < maxTurns + 3; i++) await turno('Hola')
  assert.equal(llamadas.length, 2)
  assert.ok(!history.some((t) => t.question === defensa))
  assert.equal(JSON.parse(memory.summary).agenda.periodo.ano, 2027)
  const r = await turno('Entonces, ¿cuándo tenía que depositarlo?', '2027-10-02')
  assert.equal(r.local, false)
  assert.deepEqual(llamadas[3].input.calendario.periodos, ['septiembre de 2027'])
  assert.match(llamadas[3].instructions, /2 de octubre de 2027/)
  const guardado = { memory, history }
  await turno('Olvida todo lo anterior')
  assert.equal(memory.summary, 'null')
  history = guardado.history
  memory = { ...guardado.memory, summary: guardado.memory.summary.replace('2027', '2099') }
  const falso = await turno('Hola')
  assert.equal(falso.memory.summary, 'null')
  assert.match(falso.notice, /no he podido recuperar/i)
})
test('Las fechas no evitan el filtro de privacidad y los cambios en una fuente retiran el dato', async (t) => {
  const llamadas = simular(t, plan(), salida())
  const privado = await chat(
    { question: 'Dame los nombres y apellidos de los estudiantes del TFG de septiembre de 2027' },
    'prueba',
  )
  assert.ok(privado.private)
  assert.equal(llamadas.length, 0)
  const cambio = await chat(
    { question: defensa },
    'prueba',
    async () => [{ status: 'cambio detectado' }],
    undefined,
    instante(inicio),
  )
  assert.match(cambio.answer, /cambiado una fuente/)
  assert.doesNotMatch(cambio.answer, /julio|septiembre/)
})

test('Una fecha deducida del calendario no verifica el estado de SIGMA', () => {
  const q = '¿Abre SIGMA las ofertas de prácticas el 28 de febrero de 2027?'
  const a = agenda(q)
  const revisar = (texto) =>
    comprobar(salida(texto, 'fechaConsulta', a.documentos[1].id), a.documentos, [q], '', a)
  assert.match(evidencias(a), /No hay apertura verificada para el 28 de febrero de 2027/)
  assert.throws(
    () =>
      revisar(
        'Sí, para el 28 de febrero de 2027 consta confirmada la apertura en SIGMA. El periodo es orientativo.',
      ),
    /sigma/,
  )
  assert.throws(() => revisar('No puedes inscribirte el 28 de febrero de 2027.'), /sigma/)
  assert.doesNotThrow(() =>
    revisar('No hay apertura verificada el 28 de febrero de 2027. Comprueba la oferta en SIGMA.'),
  )
})

test('Una interrupción temporal de la fuente de matrícula se vuelve a comprobar sin ocultar un cambio', async () => {
  let llamadas = 0
  const verificar = sourceChecker(async (url) => {
    assert.equal(url.href, sources.matriculaUZ[1])
    if (!llamadas++) throw Error('Conexión interrumpida')
    return new Response(indicadores.matriculaUZ.join(' '))
  })
  const [r] = await verificar(['matriculaUZ'])
  assert.ok(r.ok)
  assert.equal(llamadas, 2)
  assert.deepEqual(await verificar(['matriculaUZ']), [r])
  assert.equal(llamadas, 2)
  const cambio = sourceChecker(async () => {
    llamadas++
    return new Response('Otros plazos')
  })
  assert.equal((await cambio(['matriculaUZ']))[0].status, 'cambio detectado')
  assert.equal(llamadas, 3)
})

test('«Ese curso» retoma el de la convocatoria o el del verano y distingue el septiembre de inicio del posible cierre', () => {
  const a = agenda('¿Cuándo preparo mi TFG para el próximo curso?')
  const b = agenda(
    '¿Me confirmas la defensa en septiembre de ese curso?',
    inicio,
    a,
    plan(['defensaTFG'], 'seguimiento').calendario,
  )
  assert.ok(b.septiembreFinal)
  assert.match(b.documentos[0].texto, /septiembre de 2028.*septiembre de 2027/)
  assert.match(evidencias(b), /no tengo verificada la convocatoria/i)
  assert.match(evidencias(b), /septiembre de 2027 corresponde al curso 2026-27/)
  assert.deepEqual(b.documentos.find((d) => d.id === 'septiembreInicio2027').refs, ['tfgCurso'])
  const refutar = (texto) =>
    comprobar(
      salida(texto, 'fechaConsulta', 'septiembreSinConfirmar2028', 'septiembreInicio2027'),
      b.documentos,
      ['septiembre de ese curso'],
      '',
      b,
    )
  assert.throws(() => refutar('No tengo verificados ni septiembre de 2027 ni septiembre de 2028.'), /fecha/)
  assert.doesNotThrow(() =>
    refutar(
      'No puedo confirmar la convocatoria de septiembre de 2028. La defensa de septiembre de 2027 corresponde al curso 2026-27.',
    ),
  )
  for (const q of [defensa, '¿Puedo hacer prácticas curriculares este verano?']) {
    const f = agenda('¿Cuál es ese curso?', inicio, agenda(q), plan(['curso'], 'seguimiento').calendario)
    assert.deepEqual(f.etiquetas, ['curso 2026-27'])
  }
  assert.match(fichas.verano.respuesta, /autorizar un plazo extraordinario de evaluación/)
  const verano = agenda('¿Puedo hacer prácticas este verano?')
  assert.throws(
    () =>
      comprobar(
        salida(
          'Para hacer prácticas en verano de 2027 necesitas autorización de la Universidad.',
          'fechaConsulta',
          'verano2026',
        ),
        verano.documentos,
        ['este verano'],
        '',
        verano,
      ),
    /fecha/,
  )
})

test('Una ventana orientativa de diciembre a enero requiere que se vean ambos años', () => {
  const q = '¿Puedo solicitar una oferta de prácticas en SIGMA mañana?'
  const a = agenda(q, '2026-12-29')
  const inicio =
    'Mañana, 30 de diciembre de 2026, está dentro del periodo orientativo del 30 de diciembre de 2026 al 5 de enero'
  const revisar = (texto) =>
    comprobar(salida(texto, 'fechaConsulta', 'ofertas20261230'), a.documentos, [q], '', a)
  assert.throws(() => revisar(inicio + '. Consulta SIGMA.'), /fecha/)
  assert.doesNotThrow(() => revisar(inicio + ' de 2027. Consulta SIGMA.'))
})

test('Al cambiar al respaldo se mantiene la comparación del depósito con la defensa y se conserva el periodo consultado', async () => {
  const preguntar = (question, history = [], dia = inicio) =>
    chat({ question, history }, '', undefined, undefined, instante(dia))
  const r = await preguntar(
    '¿Me da tiempo a leer el trabajo de fin de grado en setiembre si lo subo a Deposita en agosto?',
  )
  assert.match(
    r.answer,
    /agosto de 2027 queda fuera de plazo.*19 al 23 de julio de 2027.*7 de septiembre de 2027/,
  )
  const bien = await preguntar('¿Puedo depositar mañana para defender el TFG en septiembre?', [], '2027-07-21')
  assert.doesNotMatch(bien.answer, /fuera de plazo/)
  const tarde = await preguntar(
    '¿Puedo depositar mañana para defender el TFG en septiembre?',
    [],
    '2027-07-23',
  )
  assert.match(tarde.answer, /24 de julio de 2027 queda fuera de plazo/)
  const pregunta = '¿Para cuándo queda en septiembre lo de las prácticas?'
  const aclarar = await preguntar(pregunta)
  assert.match(aclarar.answer, /septiembre de 2027.*SIGMA.*matricular/)
  const segunda = await preguntar('Me interesa la inscripción en una oferta de SIGMA.', [
    { question: pregunta, answer: aclarar.answer },
  ])
  assert.match(segunda.answer, /septiembre de 2027.*15 al 20 de septiembre/)
  const registro = await preguntar(
    '¿El plan de Gardeniers consiguió realmente el incremento del 25 % de actividad web este año?',
  )
  assert.match(registro.answer, /año 2026.*no tiene fecha/)
  assert.ok(!('origenes' in registro))
  assert.doesNotMatch(registro.answer, /fila 22|Registro de colaboraciones/)
})

test('Las marcas claras de pasado o planificación prevalecen cuando el intérprete se equivoca', () => {
  const interpretar = (pregunta, sentido) => resolverFechas(pregunta, hoy(), { sentido }).map(textoFecha)
  assert.deepEqual(
    interpretar(
      'Me dicen que las actas de prácticas de este verano se cierran en septiembre. ¿Entonces puedo seguir trabajando hasta ese día?',
      'pasado',
    ),
    ['verano de 2027', 'septiembre de 2027'],
  )
  assert.deepEqual(interpretar('Hice prácticas este verano', 'futuro'), ['verano de 2026'])
  assert.deepEqual(interpretar('Quiero defender mi TFG en septiembre', 'pasado'), ['septiembre de 2027'])
  assert.deepEqual(interpretar('En septiembre defendí mi TFG', 'futuro'), ['septiembre de 2026'])
  assert.deepEqual(interpretar('¿Puedo seguir con las prácticas del verano pasado?', 'futuro'), [
    'verano de 2026',
  ])
})
test('Al comparar mañana con un plazo, hay que concretar el día de mañana y el año', () => {
  const q = '¿Puedo esperar hasta mañana para depositar y defender el TFG en septiembre?'
  const a = agenda(q, '2027-07-23')
  assert.deepEqual(a.diasRelativos, ['24 de julio de 2027'])
  const revisar = (texto) =>
    comprobar(salida(texto, 'fechaConsulta', 'convocatorias2026'), a.documentos, [q], '', a)
  assert.throws(() => revisar(fechaTFG + ' Mañana ya será tarde.'), /fecha/)
  assert.doesNotThrow(() => revisar(fechaTFG + ' Mañana, 24 de julio de 2027, ya será tarde.'))
  assert.deepEqual(agenda('¿Puedo depositar el TFG en septiembre por la mañana?').diasRelativos, [])
})
