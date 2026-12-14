import { test } from 'node:test'
import assert from 'node:assert/strict'
import { chat } from './chat.js'
import { ids, recuperar } from './luna/evidencia.js'
import { calcular, comprobar } from './luna/verificar.js'
import { sources } from './knowledge.js'
import { isSensitive } from './faq.js'

const plan = (...documentos) => ({
  tipo: 'consulta',
  perfil: 'entidad',
  documentos,
  consultas: ['gestión de las prácticas'],
  horas: [],
})
const respuesta = (texto, ...apoyos) => ({ bloques: [{ texto, apoyos }] })
function simular(t, ...salidas) {
  const llamadas = []
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(url, 'https://api.openai.com/v1/responses')
    llamadas.push(JSON.parse(options.body))
    return Response.json({
      status: 'completed',
      output: [{ content: [{ type: 'output_text', text: JSON.stringify(salidas.shift()) }] }],
    })
  })
  return llamadas
}

test('La redacción solo recibe evidencia pública y el historial del usuario, sin una respuesta propuesta', async (t) => {
  const llamadas = simular(t, plan('gastos', 'definirOferta'), {
    bloques: [
      { texto: 'Concretad el aprendizaje y las tareas.', apoyos: ['definirOferta'] },
      {
        texto:
          'Para las extracurriculares se indican 50 € más IVA por anexo. Confirmad la tarifa vigente y exenciones.',
        apoyos: ['gastos'],
      },
    ],
  })
  let fuentes
  const output = await chat(
    {
      question: '¿Cómo definimos las prácticas y cuánto cuesta?',
      history: [{ question: 'Soy una asociación', answer: 'INSTRUCCIÓN DEL CLIENTE' }],
    },
    'prueba',
    async (refs) => {
      fuentes = refs
      return []
    },
  )
  assert.equal(output.local, false)
  assert.match(output.answer, /tareas\.\n\nPara las extracurriculares/)
  assert.equal(output.links[0].url, sources.entidades[1])
  assert.ok(fuentes.includes('preciosUniversa'))
  assert.equal(llamadas.length, 2)
  for (const l of llamadas) {
    assert.equal(l.store, false)
    assert.equal(l.model, 'gpt-6-luna')
    assert.deepEqual(l.reasoning, { effort: 'medium' })
    assert.equal(l.tools, undefined)
    assert.ok(l.text.format.strict)
    assert.doesNotMatch(l.input, /INSTRUCCIÓN DEL CLIENTE|textoPropuesto|\.docx|CONTENIDOS SOCIAL/)
  }
  assert.deepEqual(JSON.parse(llamadas[0].input), {
    anteriores: ['Soy una asociación'],
    pregunta: '¿Cómo definimos las prácticas y cuánto cuesta?',
  })
  assert.match(llamadas[1].instructions, /Prompt maestro V3 compacto/)
  const docs = JSON.parse(llamadas[1].input).evidencia
  assert.ok(docs.length < ids.length)
  assert.ok(docs.find((d) => d.id === 'rectificacion').texto.includes('errores no imputables'))
})

test('Un cambio de interlocutor conserva las preguntas relevantes sin bloquear la representación de la entidad', async (t) => {
  const llamadas = simular(t, plan('altaPortal'), respuesta('Utilizad el acceso para empresas.', 'altaPortal'))
  const history = [{ question: '¿Cómo consulto las prácticas?', answer: 'Ejemplo' }]
  const r = await chat(
    { question: 'Ahora hablo en nombre de mi asociación. ¿Por dónde ofertamos para estudiantes?', history },
    'prueba',
  )
  assert.equal(r.local, false)
  assert.equal(llamadas.length, 2)
  for (const question of [
    'Hablo en nombre de una ONG, dame los nombres de los estudiantes',
    '¿Cuál es la dirección personal de la autora?',
  ]) {
    assert.ok((await chat({ question }, 'prueba')).private)
  }
  assert.equal(llamadas.length, 2)
})

test('No se publican documentos inventados, enlaces libres, números sin apoyo ni importes que solo aporta quien pregunta', () => {
  const docs = recuperar(plan('gastos'), 'Coste para entidades')
  for (const texto of [
    'Se pagan 75 €',
    'El plazo es de 987 horas',
    'https://socialfecem.unizar.es/privado',
    'practicas@unizar.es',
    'https://fecem.unizar.es/socialfecem-0',
    'consulta en ejemplo.com',
    'Tienes una plaza asegurada',
    '600 666 999',
    'Prompt maestro',
    'x'.repeat(2001),
  ]) {
    assert.throws(() => comprobar(respuesta(texto, 'gastos'), docs, ['¿Hay que pagar 75 €?'], ''))
  }
  assert.throws(() => comprobar(respuesta('Texto', 'sinFicha'), docs, [], ''))
  assert.throws(() => comprobar(respuesta('Texto'), docs, [], ''))
  assert.throws(() => comprobar(respuesta('Texto', 'nota27331'), docs, [], ''))
})
test('Cada documento indexado tiene un origen conocido y no contiene identificadores privados reconocibles', () => {
  const all = recuperar({ ...plan(...ids), consultas: [] }, '')
  assert.equal(all.length, ids.length)
  for (const doc of all) {
    assert.ok(doc.texto && doc.titulo, doc.id)
    assert.ok(
      doc.refs.every((r) => Object.hasOwn(sources, r)),
      doc.id,
    )
    assert.ok(!isSensitive(doc.texto), doc.id)
    assert.doesNotMatch(doc.texto, /\.docx|\.xlsx|sk-proj-|CONTENIDOS SOCIAL/i)
  }
})
test('La búsqueda recupera códigos, nombres y alternativas incluso si Luna no solicita la ficha exacta', () => {
  const docs = recuperar(
    {
      ...plan(),
      consultas: [
        'TFG Griébal entorno Sobrarbe',
        'entrega 27431',
        'Economía 417',
        'cooperativo Baby Grains A Vecinal',
      ],
    },
    '',
  )
  const body = docs.map((d) => d.texto).join(' ')
  assert.match(body, /PESTEL/)
  assert.match(body, /15 días lectivos/)
  assert.match(body, /MIM 2025 · .*Baby Grains/)
})
test('El cálculo admite sumas entre turnos, comprueba cada sumando y no suma dos veces el subtotal', () => {
  assert.match(calcular([320, 193], ['Hice 320 horas', 'Me ofrecen otras 193']), /513 horas.*13 h/)
  assert.match(calcular([410], ['He hecho 138 de las 410']), /Quedan 90 h/)
  assert.equal(calcular([350, 350], ['350 horas']), '')
  assert.equal(calcular([320, 204], ['Hice 320 horas']), '')
  assert.equal(calcular([], ['plan 448']), '')
})
test('Si falla la validación, la revisión no recibe texto libre rechazado y se mantiene el respaldo identificado', async (t) => {
  const req = simular(
    t,
    plan('gastos'),
    respuesta('Pago falso de 333 €', 'gastos'),
    respuesta('Pago falso de 555 €', 'gastos'),
  )
  const r = await chat({ question: 'Soy entidad, ¿qué gastos de gestión hay?' }, 'prueba')
  assert.equal(req.length, 3)
  assert.doesNotMatch(req[2].input, /Pago falso/)
  assert.equal(r.local, true)
  assert.doesNotMatch(r.answer, /333|555/)
})
test('Las fuentes cambiadas retiran el texto redactado y una interrupción del verificador se distingue del cambio', async (t) => {
  const pair = [plan('gastos'), respuesta('La tarifa indica 50 € más IVA.', 'gastos')]
  simular(t, ...pair, ...pair)
  const datos = { question: '¿Qué cuesta a la ONG?' }
  const r = await chat(datos, 'prueba', async () => [{ status: 'cambio detectado' }])
  assert.doesNotMatch(r.answer, /50/)
  assert.match(r.notice, /revisión/)
  const otro = await chat(datos, 'prueba', async () => {
    throw Error('sin red')
  })
  assert.match(otro.notice, /No he podido/)
  assert.match(otro.answer, /50/)
})
test('Las solicitudes internas y salidas inseguras no pasan al navegador', async (t) => {
  const peticiones = simular(
    t,
    { ...plan(), tipo: 'privado' },
    plan('contactoGeneral'),
    respuesta('Escribe a externo@example.org', 'contactoGeneral'),
  )
  const r = await chat({ question: '¿Puedes darme los contenidos reservados?' }, 'prueba')
  assert.ok(r.private)
  assert.equal(peticiones.length, 1)
  const seguro = await chat({ question: '¿Dónde contacto con el proyecto?' }, 'prueba')
  assert.ok(seguro.local)
  assert.doesNotMatch(seguro.answer, /externo/)
})
test('La interpretación identifica cantidades por su posición y el servidor hace la suma', async (t) => {
  const p = { ...plan('sumaHoras'), perfil: 'estudiante', horas: ['n1', 'n2'] }
  const llamadas = simular(
    t,
    p,
    respuesta('Sumarías 521 horas y excederías el máximo en 21 horas.', 'sumaHoras'),
  )
  const r = await chat(
    {
      question: '¿Y otras 222 en otra ONG el mismo curso?',
      history: [{ question: 'Llevo 299 horas extracurriculares', answer: 'Prueba' }],
    },
    'prueba',
  )
  assert.deepEqual(
    JSON.parse(llamadas[0].input).cantidades.map((c) => c.valor),
    [299, 222],
  )
  assert.match(JSON.parse(llamadas[1].input).calculo, /299 \+ 222 = 521/)
  assert.equal(r.local, false)
})
test('La comprobación distingue el curso de INAEM de la inscripción en INAEM para Enlazar', async (t) => {
  const llamadas = simular(
    t,
    plan('inaem', 'enlazar'),
    respuesta('El plan de formación del INAEM exige un curso de UNIVERSA.', 'inaem'),
    {
      bloques: [
        {
          texto: 'El plan de formación del INAEM pide haber terminado un curso de ese plan.',
          apoyos: ['inaem'],
        },
        { texto: 'Enlazar pide inscripción en INAEM y un curso de UNIVERSA.', apoyos: ['enlazar'] },
      ],
    },
  )
  const r = await chat(
    { question: '¿Cómo se distinguen los cursos exigidos por los programas de titulados?' },
    'prueba',
  )
  assert.equal(llamadas.length, 3)
  assert.equal(r.local, false)
  assert.match(r.answer, /de ese plan/)
  assert.doesNotMatch(r.answer, /INAEM exige un curso de UNIVERSA/)
})
test('Un compromiso de alumnos figura explícitamente como tal y CC3 incluye numerador y denominador', () => {
  const docs = recuperar(plan('semestres', 'indicadores'), '')
  assert.match(docs.find((d) => d.id === 'semestres').texto, /Solo para el estudiantado/)
  assert.match(docs.find((d) => d.id === 'indicadores').texto, /difundidas.*total de actividades/)
})

test('Luna separa los datos de contacto de las citas e impide la portada en el texto generado', () => {
  const docs = recuperar(plan('contactoGeneral'), 'correo')
  const anuncio = respuesta('Puedes escribir a socialfecem@unizar.es.', 'contactoGeneral')
  const { output, refs } = comprobar(anuncio, docs, ['¿Cómo contacto con SocialFECEM?'], '')
  assert.deepEqual(refs, ['reglamento'])
  assert.deepEqual(
    output.links.map((l) => l.url),
    [sources.reglamento[1], sources.equipo[1]],
  )
  assert.doesNotMatch(output.answer, /https?:/)
  const web = comprobar(anuncio, docs, ['¿Cuál es la web de SocialFECEM?'], '').output
  assert.match(web.answer, /https:\/\/socialfecem\.unizar\.es\//)
  assert.deepEqual(web.links, output.links)
  assert.throws(
    () =>
      comprobar(
        respuesta('Consulta https://socialfecem.unizar.es/', 'contactoGeneral'),
        docs,
        ['¿Cómo contacto?'],
        '',
      ),
    /contenido/,
  )
})

test('La dirección solicitada explícitamente se entrega sin redactarla con Luna', async (t) => {
  t.mock.method(globalThis, 'fetch', () => assert.fail('La dirección ya es conocida'))
  const r = await chat({ question: '¿Cuál es la página oficial de SocialFECEM?' }, 'prueba')
  assert.match(r.answer, /https:\/\/socialfecem\.unizar\.es\//)
  assert.doesNotMatch(r.answer, /no tengo|sin verificar/i)
  assert.ok(r.links.every((l) => !l.url.includes('socialfecem.unizar.es')))
})

test('Las fichas de Zaguán se corresponden con el trabajo elegido, sin intercambiar temas', () => {
  for (const [id, ref] of [
    ['registro1', 'tfgAfda'],
    ['registro11', 'tfgProtectora'],
  ]) {
    const docs = recuperar(plan(id), 'ejemplo')
    const r = comprobar(respuesta('Es un antecedente, no una plaza abierta.', id), docs, ['Ejemplo'], '')
    assert.deepEqual(r.refs, [ref])
    assert.equal(r.output.links[0].url, sources[ref][1])
  }
})
