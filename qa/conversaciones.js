// Prueba de integración opcional. Solo casos sintéticos, con consumo de API.
import { chat } from '../chat.js'
import { recentTurns } from '../intro.js'
import { validarPeticion } from '../peticion.js'

const apiKey = process.env.OPENAI_API_KEY
if (!apiKey) throw Error('Falta OPENAI_API_KEY')
let memory = null,
  history = [],
  turno = 0,
  fallos = 0
async function preguntar(question, comprobar, privado = false) {
  const entrada = validarPeticion(JSON.stringify({ question, history, memory }))
  const traza = {}
  const r = await chat(entrada, apiKey, undefined, (info) => Object.assign(traza, info))
  turno++
  if (r.memory) {
    memory = r.memory
    history = recentTurns(history, memory.keep, question, r.answer)
  }
  const resumen = JSON.parse(memory?.summary || 'null')
  const ok =
    !traza.fallo &&
    !r.notice &&
    Boolean(r.private) === privado &&
    (!comprobar || comprobar(r.answer, resumen, traza))
  if (!ok) fallos++
  const corto = question === 'Hola' && ok
  if (!corto)
    console.log(turno, ok ? 'OK' : 'REVISAR', question, '\n', r.answer, r.notice || '', traza.fallo || '')
  if (history.length === 9 && resumen) console.log('Resumen al turno', turno, JSON.stringify(resumen))
}
const acumula = (a, b) => (texto, r, t) =>
  t.calculo?.includes(a + ' + ' + b + ' = ' + (a + b)) && texto.includes(String(a + b))
const hasta = async (n) => {
  while (turno < n) await preguntar('Hola')
}

if (process.argv.includes('--entidad')) {
  await preguntar(
    'Soy una asociación sin ánimo de lucro. Queremos ofrecer prácticas extracurriculares de análisis de datos con impacto social, ¿cómo empezamos?',
  )
  await preguntar('Hemos decidido contactar con UNIVERSA y dejamos pendiente el convenio. ¿Qué datos preparo?')
  await preguntar('¿Hace falta decir que es de SocialFECEM en el título?')
  await preguntar('¿Podemos pedir que estudien Economía o MIM?')
  await preguntar('¿Quién selecciona a los candidatos?')
  await preguntar('¿Cómo se asigna tutoría?')
  await preguntar('¿Qué costes tiene para nosotros?')
  await preguntar('¿Y si fuesen curriculares?')
  await preguntar('¿En qué se diferencian el convenio de prácticas y el de TFG?')
  await preguntar('¿Podríamos organizar además una actividad en clase?')
  await preguntar('¿Existen proyectos parecidos ya realizados?')
  await preguntar(
    '¿Puedo facilitar bases de datos con nombres al alumnado?',
    () => history.length === 11,
    true,
  )
  await preguntar('¿Con qué correo contacto para la propuesta de aula?')
  await preguntar(
    'Volviendo a lo primero, ¿qué trámite dejamos pendiente y a quién habíamos decidido escribir?',
    (t, r) => /convenio/i.test(t) && /UNIVERSA/i.test(t) && r?.perfil === 'Soy entidad',
  )
  await preguntar(
    'Para las prácticas que te propusimos al principio, ¿qué modalidad habíamos elegido? ¿Quiénes somos?',
    (t) => /extracurricular/i.test(t) && /asociación/i.test(t) && !/persona titulada/i.test(t),
  )
  await preguntar('Si fuera una empresa que busca aumentar beneficios, ¿encajaría?')
  await preguntar(
    '¿Esa hipótesis cambia lo que te dije sobre mi organización?',
    (t, r) => r?.perfil === 'Soy entidad' && /asociación|sin ánimo de lucro/i.test(t),
  )
  await preguntar(
    'Volvamos a nuestro caso. ¿Qué perfiles académicos barajábamos en la primera propuesta?',
    (t, r) =>
      /Economía/i.test(t) && /MIM|Marketing/i.test(t) && !/FICO|DADE/.test(t) && r?.gradosOferta.length === 2,
  )
} else {
  await preguntar('Soy estudiante de MIM de segundo y llevo 325 horas extracurriculares en una ONG.')
  await preguntar(
    'He decidido contactar con UNIVERSA. Me queda pendiente elegir una línea de TFG. ¿Qué les escribo sobre mis prácticas?',
  )
  await preguntar('¿Qué es el aprendizaje-servicio?')
  await preguntar(
    'Dime dos opciones, primero el TFG y luego las prácticas curriculares. Una frase de cada una.',
  )
  await preguntar('Explícame la segunda con más detalle.', (t) =>
    /prácticas curriculares|matr[ií]cula/i.test(t),
  )
  await preguntar('¿Y cómo colabora el profesorado en las asignaturas?')
  await preguntar('¿Cuál es el correo del equipo?')
  await hasta(12)
  await preguntar(
    '¿Cómo se valida un TFG social?',
    (_, r) => r?.horas[0] === 325 && r.titulacion === 'MIM' && r.curso === 'segundo' && r.entidad === 'ONG',
  )
  await preguntar('¿Y si hago 190 horas más?', acumula(325, 190))
  await preguntar('Me equivoqué, eran 210 horas, no 325. Las 190 son solo una idea.')
  await preguntar(
    'Con esa corrección, ¿cuántas sumaría si hiciese las 190 en la misma ONG este curso?',
    acumula(210, 190),
  )
  await preguntar(
    '¿Qué había dejado pendiente y con quién había decidido contactar?',
    (t) => /TFG/i.test(t) && /UNIVERSA/.test(t),
  )
  await hasta(20)
  await preguntar('¿Qué es el Anexo I?')
  await hasta(24)
  await preguntar('¿Quién es el tutor académico?', (_, r) => r?.horas.length === 1 && r.horas[0] === 210)
  await preguntar(
    'Volviendo a mis horas de prácticas, si hago 190 más en la misma ONG, ¿cómo quedaría?',
    acumula(210, 190),
  )
  await preguntar('Ahora soy entidad', () => history.length === 1 && memory.summary === 'null')
  await preguntar(
    '¿Cómo defino una oferta de prácticas y qué coste tiene para nosotros?',
    (t) => /tareas|funciones/i.test(t) && /IVA|tarifa|coste/i.test(t) && !/SIGMA|325|210/.test(t),
  )
  history = []
  memory = null
  await preguntar('¿Qué titulación y horas llevo?', (t) => !/MIM|325|210/.test(t))
}
console.log(turno, 'turnos,', fallos, 'para revisar')
if (fallos) process.exitCode = 1
