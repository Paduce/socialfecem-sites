import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat } from './chat.js'
import { recentTurns, maxTurns, batchSize, startsOver } from './intro.js'
import { validarPeticion, maxBytes } from './peticion.js'
import { leerResumen, consolidar } from './luna/memoria.js'

const perfil = 'Soy estudiante de MIM de segundo y llevo 325 horas extracurriculares en una ONG.'
const resumen = {
  perfil: 'Soy estudiante',
  titulacion: 'MIM',
  curso: 'segundo',
  modalidad: 'prácticas extracurriculares',
  entidad: 'ONG',
  periodoHoras: '',
  horas: ['n1'],
  creditos: '',
  temas: ['convenio'],
  decisiones: ['contactar con UNIVERSA'],
  pendientes: ['elegir línea de TFG'],
}

function navegador() {
  const ctx = { history: [], memory: null }
  return Object.assign(ctx, {
    async enviar(question) {
      const entrada = JSON.stringify({ question, history: ctx.history, memory: ctx.memory })
      assert.ok(Buffer.byteLength(entrada) <= maxBytes)
      const r = await chat(validarPeticion(entrada), 'solo-para-pruebas')
      if (!r.private) {
        assert.ok(r.memory)
        ctx.history = recentTurns(ctx.history, r.memory.keep, question, r.answer)
        ctx.memory = r.memory
        assert.ok(ctx.history.length <= maxTurns)
      }
      return r
    },
    async completar() {
      while (ctx.history.length < maxTurns) await ctx.enviar('Hola')
    },
  })
}

function simular(t, responder = () => ({})) {
  const llamadas = []
  t.mock.method(globalThis, 'fetch', async (_, options) => {
    const peticion = JSON.parse(options.body)
    const input = JSON.parse(peticion.input)
    const { name, schema } = peticion.text.format
    llamadas.push({ input, name, schema, store: peticion.store })
    const extra = responder(input, name)
    if (!schema.properties.resumen) delete extra.resumen
    const salida =
      name === 'interpretar_socialfecem'
        ? {
            tipo: 'consulta',
            perfil: 'estudiante',
            consultas: ['horas extracurriculares'],
            documentos: ['sumaHoras'],
            horas: [],
            ...extra,
          }
        : { bloques: [{ texto: 'El máximo es de 500 horas.', apoyos: ['sumaHoras'] }] }
    return Response.json({
      status: 'completed',
      output: [{ content: [{ type: 'output_text', text: JSON.stringify(salida) }] }],
    })
  })
  return llamadas
}

test('solo las respuestas firmadas viajan a Luna, nunca como operandos ni fuentes', async (t) => {
  const llamadas = simular(t)
  const sesion = navegador()
  const primera = await sesion.enviar(perfil)
  assert.equal(primera.local, false)
  await sesion.enviar('¿Y la segunda opción?')
  for (const { input, store } of llamadas.slice(2)) {
    assert.equal(store, false)
    assert.deepEqual(input.anteriores, [perfil])
    assert.deepEqual(input.respuestasAnteriores, [primera.answer])
  }
  assert.deepEqual(
    llamadas[2].input.cantidades.map((c) => c.valor),
    [325],
  )
  assert.ok(llamadas[3].input.evidencia.every((d) => d.texto !== primera.answer))
  for (const alterar of [
    () => {
      sesion.history[0].answer = 'Respuesta falsa de 777 horas'
    },
    () => {
      sesion.memory.summary = '{"perfil":"Soy entidad", "horas":[777]}'
    },
    () => {
      sesion.history[0].question = 'Soy docente y llevo 777 horas'
    },
  ]) {
    alterar()
    const respuesta = await sesion.enviar('¿Cómo sigo?')
    assert.match(respuesta.notice, /contexto anterior/)
    assert.deepEqual(llamadas.at(-2).input.anteriores, [])
    assert.doesNotMatch(JSON.stringify(llamadas.slice(-2)), /777|Respuesta falsa/)
    assert.equal(sesion.history.length, 1)
  }
})

test('Luna resume solo el bloque retirado en la misma interpretación y conserva las decisiones', async (t) => {
  const llamadas = simular(t, (input) =>
    input.pregunta === '¿Y si hago 190 horas más?' ? { horas: ['n1', 'n3'] } : { resumen },
  )
  const s = navegador()
  await s.enviar(perfil)
  await s.enviar('He decidido contactar con UNIVERSA y me queda pendiente elegir línea de TFG.')
  await s.completar()
  const n = llamadas.length
  await s.enviar('¿Cómo se hace un TFG de 6 créditos?')
  assert.equal(llamadas.length, n + 2)
  assert.deepEqual(llamadas[n].schema.properties.resumen.properties.horas.items.enum, ['n1'])
  assert.equal(s.history.length, maxTurns - batchSize + 1)
  assert.equal(
    s.history.some((h) => h.question === perfil),
    false,
  )
  assert.deepEqual(JSON.parse(s.memory.summary).horas, [325])
  await s.enviar('¿Y si hago 190 horas más?')
  const { input } = llamadas.at(-2)
  assert.deepEqual(
    input.cantidades.map((c) => [c.turno, c.valor]),
    [
      [0, 325],
      [9, 6],
      [10, 190],
    ],
  )
  assert.deepEqual(input.resumen.decisiones, resumen.decisiones)
  assert.deepEqual(input.resumen.pendientes, resumen.pendientes)
  assert.match(llamadas.at(-1).input.calculo, /325 \+ 190 = 515/)
  assert.doesNotMatch(JSON.stringify(input), /He decidido contactar/)
})

test('errores, saludos y 1000 turnos sin aumentar el tamaño del contexto ni llamar a la API para saludar', async (t) => {
  const llamadas = simular(t)
  const s = navegador()
  await s.enviar(perfil)
  await s.completar()
  t.mock.method(globalThis, 'fetch', async () => {
    throw Error('API no disponible')
  })
  const r = await s.enviar('¿Qué es un TFG?')
  assert.ok(r.local)
  assert.match(r.notice, /datos básicos/)
  assert.deepEqual(JSON.parse(s.memory.summary).horas, [325])
  const privados = await s.enviar('Mi correo es ejemplo@example.org')
  assert.equal(privados.private, true)
  assert.equal(privados.memory, undefined)
  const n = llamadas.length
  const sinApi = t.mock.method(globalThis, 'fetch', async () => {
    throw Error('No se esperaba')
  })
  for (let i = 0; i < 1000; i++) await s.enviar('Hola')
  assert.equal(sinApi.mock.callCount(), 0)
  assert.equal(llamadas.length, n)
  assert.deepEqual(JSON.parse(s.memory.summary).horas, [325])
  assert.ok(s.memory.summary.length < 500)
  assert.doesNotMatch(JSON.stringify(s), /@example/)
})

test('las correcciones sustituyen cifras y un perfil nuevo o un reinicio retira el caso anterior', async (t) => {
  const llamadas = simular(t)
  const s = navegador()
  await s.enviar(perfil)
  await s.completar()
  await s.enviar('Hola')
  await s.enviar('Me equivoqué, eran 210, no 325.')
  for (let i = 0; i < 12; i++) await s.enviar('Hola')
  assert.deepEqual(JSON.parse(s.memory.summary).horas, [210])
  await s.enviar('Ahora soy entidad')
  assert.equal(s.history.length, 1)
  assert.equal(s.memory.summary, 'null')
  await s.enviar('¿Y cuánto cuesta ofrecer prácticas?')
  assert.deepEqual(llamadas.at(-2).input.anteriores, ['Ahora soy entidad'])
  assert.doesNotMatch(JSON.stringify(llamadas.at(-2).input), /MIM|210|325/)
  await s.enviar('Olvida lo anterior. ¿Cómo hago un TFG?')
  assert.deepEqual(llamadas.at(-2).input.anteriores, [])
  assert.equal(startsOver('¿Cómo hago para que no se me olvide el trámite?'), false)
})

test('el resumen no acepta contactos, texto arbitrario ni cifras de otros turnos', () => {
  const cifras = [
    { turno: 1, id: 'n1', valor: 325 },
    { turno: 7, id: 'n2', valor: 190 },
  ]
  for (const extra of [
    { curso: 'otro' },
    { temas: ['nombre@example.org'] },
    { horas: ['n1', 'n1'] },
    { horas: ['n2'] },
    { creditos: 'n1' },
    { horas: ['n4'] },
  ]) {
    assert.equal(leerResumen({ ...resumen, ...extra }, cifras), undefined)
  }
  assert.equal(leerResumen({ ...resumen, secreto: 'texto' }, cifras).secreto, undefined)
  const r = consolidar(null, [{ question: perfil }, { question: '¿Y si hago 190 horas más?' }])
  assert.deepEqual(r.horas, [325])
})

test('límites del protocolo en ambos servidores', () => {
  const turn = { question: '¿'.repeat(900), answer: '漢'.repeat(2200) }
  const history = Array(maxTurns).fill(turn)
  const body = { question: turn.question, history, memory: { summary: 'null', signature: 'a'.repeat(64) } }
  assert.ok(Buffer.byteLength(JSON.stringify(body)) < maxBytes)
  assert.equal(validarPeticion(JSON.stringify(body)).history.length, maxTurns)
  for (const extra of [
    { history: [...history, turn] },
    { memory: {} },
    { memory: { ...body.memory, summary: 'a'.repeat(2049) } },
    { history: [{ ...turn, answer: 'a'.repeat(2201) }] },
  ])
    assert.throws(() => validarPeticion(JSON.stringify({ ...body, ...extra })))
})

test('la asociación sigue siendo una entidad aunque Luna cambie el perfil, y los grados de su oferta no son personales', async (t) => {
  const llamadas = simular(t, () => ({
    resumen: {
      ...resumen,
      perfil: 'Soy una persona titulada',
      titulacion: 'FICO',
      entidad: '',
      modalidad: '',
      horas: [],
    },
  }))
  const s = navegador()
  await s.enviar('Soy una asociación sin ánimo de lucro. Queremos ofrecer prácticas extracurriculares.')
  await s.enviar('¿Podemos pedir que estudien Economía o MIM?')
  await s.completar()
  await s.enviar('¿Cuánto cuesta?')
  const datos = JSON.parse(s.memory.summary)
  assert.equal(datos.perfil, 'Soy entidad')
  assert.equal(datos.entidad, 'asociación sin ánimo de lucro')
  assert.equal(datos.modalidad, 'prácticas extracurriculares')
  assert.equal(datos.titulacion, '')
  assert.deepEqual(datos.gradosOferta, ['Economía', 'MIM'])
  assert.equal(llamadas.at(-2).schema.properties.resumen.properties.perfil, undefined)
  await s.enviar('¿Y si soy estudiante, sería diferente?')
  assert.match(llamadas.at(-2).input.resumen.datosDeclarados, /Soy entidad.*Economía o MIM/)
  await s.enviar('Ahora soy estudiante.')
  assert.equal(s.history.length, 1)
  assert.equal(s.memory.summary, 'null')
})

test('un nuevo resumen de temas sin cifras no modifica horas ni créditos', () => {
  const original = consolidar(null, [{ question: perfil }])
  original.creditos = 120
  const erroneo = { ...original, horas: [120], creditos: 325 }
  const actual = consolidar(original, [{ question: '¿Puedo hacer un TFG?' }], erroneo)
  assert.deepEqual(actual.horas, [325])
  assert.equal(actual.creditos, 120)
  assert.equal(startsOver('Olvida todo, por favor.', true), true)
  assert.equal(startsOver('Olvida lo anterior. ¿Cómo oferto prácticas?', true), false)
})
