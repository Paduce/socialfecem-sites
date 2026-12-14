import { pagoAEntidad } from './temas.js'
import { ficha } from '../guia/index.js'
import { fichas, porPregunta } from '../guia/contenido.js'
import { concretar } from '../guia/conversacion.js'
import { propuestas, borrador, idea } from '../guia/propuestas.js'
import { result, repeated, summaryReply } from '../faq.js'
import { validar } from './selector.js'

// Las cifras y condiciones se mantienen juntas. Ningún campo de la respuesta
// del modelo se interpola en el texto ni se interpreta como una dirección.
function bloque(id, caso, seleccion, personalizar) {
  const { local, c } = caso
  if (id === 'pagoAEntidad') return pagoAEntidad
  if (id === 'colaboradorPuntual' && personalizar) {
    const b = ficha(id)
    return { ...b, answer: 'Se puede colaborar sin ser miembro del grupo. ' + b.answer }
  }
  if (id === 'detalle') return local
  if (id === 'limites')
    return {
      ...ficha(id),
      answer:
        'Luna interpreta tu consulta y elige fichas de la guía local de SocialFECEM. El servidor combina respuestas preparadas y cálculos revisados. Puedo equivocarme al interpretar una pregunta. No tengo acceso a tu expediente ni a vacantes en tiempo real. Evita incluir datos personales.',
    }
  const base = ficha(id)
  if (!personalizar) return base
  if (id === local.key && caso.input.propuesta.includes('detalle') && seleccion.fichas.length === 1)
    return local
  // Un ejemplo escrito en la ficha genérica no demuestra el sector de la entidad.
  const sector = (texto) =>
    propuestas.find(
      (p) => p.tema.test(texto) && !(seleccion.fichas.includes('gastos') && p.tema.test('costes')),
    )
  const ejemplo =
    sector(c.q) ||
    (c.follow && sector(c.last)) ||
    (id !== 'definirOferta' || !caso.input.propuesta.includes('definirOferta')
      ? propuestas.find((p) => p.titulo === seleccion.ejemplo)
      : undefined)
  if (id === 'borrador') return ficha(borrador(c.q, c.prev.join(' '), ejemplo))
  if (id === 'ideas' && ejemplo) return ficha(idea(c.q, ejemplo))
  if (id === 'definirOferta' && ejemplo) {
    // Reemplazamos solo el ejemplo, nunca los campos ni los requisitos de la oferta.
    const [intro, ...resto] = base.answer.split('\n\n')
    if (!resto.length || !intro.includes(' Por ejemplo,')) return base
    const condiciones = resto.join('\n\n')
    const ejemploTexto =
      'Como ejemplo, podríais ' +
      ejemplo.enfoque +
      '.\n' +
      ejemplo.tareas.map((t) => '• ' + t + '.').join('\n')
    return { ...base, answer: intro.split(' Por ejemplo,')[0] + '\n\n' + ejemploTexto + '\n\n' + condiciones }
  }
  return concretar(c, base)
}

const tramitesAlumno = new Set([
  'practicas',
  'curriculo',
  'plazos',
  'calendarioOfertas',
  'preguntaAlumno',
  'apuntarCurriculares',
  'filtros',
  'ofertaSocial',
])
const titulos = {
  definirOferta: 'Cómo definir la práctica',
  gastos: 'Coste para la entidad',
  bolsa: 'Ayuda al estudiante',
  pago: 'Remuneración',
  cotizar: 'Seguridad Social',
  convenio: 'Tramitación de la oferta',
  convenioTfg: 'Convenio de TFG',
  contactoGeneral: 'Contacto de SocialFECEM',
  contactoUniversa: 'Contacto de UNIVERSA',
  plazos: 'Cuándo inscribirse',
  curriculo: 'Qué adjuntar',
  plazas: 'Disponibilidad',
  formalizar: 'Antes de empezar',
  asignacionTutor: 'Asignación de tutoría',
  colaboracionDocente: 'Colaboración puntual',
  ofertarLinea: 'Propuesta de línea',
}
function ajustar(caso, s) {
  let ids = s.fichas
  // La organización no debe recibir instrucciones para inscribirse como estudiante.
  if (s.destino === 'entidad' || (caso.c.entidad && s.destino === 'general')) {
    ids = ids.map((id) => (id === 'autocandidatura' ? 'entidadElegida' : id))
    ids = ids.filter(
      (id) => !tramitesAlumno.has(id) && !(id === 'detalle' && tramitesAlumno.has(caso.local.key)),
    )
    if (!ids.length) ids = ['modalidadesEntidad']
    ids = ids.map((id) => (id === 'pago' ? 'bolsa' : id))
  }
  if (['arraigo', 'enlazar', 'inaem'].every((k) => ids.includes(k))) ids = ['titulados']
  if (ids.includes('pagoAEntidad')) ids = ids.filter((id) => !['pago', 'bolsa'].includes(id))
  if (ids.includes('definirOferta')) ids = ids.filter((id) => !['redaccionOferta', 'entidades'].includes(id))
  if (caso.c.docente && ids.includes('clases') && caso.local.key === 'aulaDocente')
    ids = ids.map((id) => (id === 'clases' ? 'aulaDocente' : id))
  if (caso.c.extra && ids.includes('horas')) ids = ids.map((id) => (id === 'horas' ? 'extra' : id))
  if (ids.includes('detalle') && caso.local.answer.startsWith('Borrador orientativo'))
    ids = ids.filter((id) => !['definirOferta', 'borrador', 'redaccionOferta'].includes(id))
  return [...new Set(ids)]
}

function enlaces(partes) {
  // Un destino por asunto antes de añadir los secundarios. Para gastos,
  // preservar el enlace directo al importe aunque haya otras fichas.
  const refs = partes.map((p) => (p.key === 'gastos' ? ['gestionPracticas', ...p.refs] : p.refs))
  return [...new Set([...refs.map((r) => r[0]), ...refs.flat()].filter(Boolean))]
}

// Contraste independiente de los pagos. Evita que el propio texto propuesto
// por la guía condicione quién paga. No se envían importes ni se solicitan cifras.
const conceptos = {
  pagoAEntidad: 'El estudiante entrega dinero a la entidad por acogerlo, o la entidad se lo cobra.',
  pago: 'La entidad entrega dinero al estudiante como remuneración, beca o ayuda.',
  gastos: 'La entidad paga a la Universidad por gestionar las prácticas o el anexo.',
  cotizar: 'Alta y cotización a la Seguridad Social.',
}

async function elegirBloques(consultar, entrada, candidatas, textos) {
  const letras = 'ABCDEF'
  const opciones = Object.fromEntries(textos.map((texto, i) => [letras[i], texto]))
  const { seleccion } = await consultar({ ...entrada, opciones })
  const bloques = seleccion?.bloques
  if (
    !Array.isArray(bloques) ||
    Object.keys(seleccion).length !== 1 ||
    bloques.length > 4 ||
    !bloques.every((k) => typeof k === 'string' && Object.hasOwn(opciones, k))
  )
    throw Error('Contraste inválido')
  return bloques.map((k) => candidatas[letras.indexOf(k)])
}

export async function contrastar(caso, propuesta, consultar) {
  const s = validar(propuesta, caso.input)
  const { anteriores, pregunta, propuesta: local } = caso.input
  if (s.fichas[0] === 'privado') {
    // La guía contempla denegaciones específicas de acceso al propio expediente.
    // El filtro de datos personales se ha aplicado antes de cualquier petición.
    return ['tutorPrivado', 'consultarDatos'].includes(caso.local.key) ? { ...s, fichas: local } : s
  }
  if (s.fichas[0] === 'otro') return s
  const transferencia = (id) => ['pago', 'pagoAEntidad', 'bolsa'].includes(id)
  if (
    s.fichas.every(transferencia) &&
    (s.fichas.includes('pago') || s.fichas.includes('pagoAEntidad') || local.includes('pago'))
  ) {
    const elegidas = await elegirBloques(
      consultar,
      { anteriores, pregunta, pagos: true },
      Object.keys(conceptos),
      Object.values(conceptos),
    )
    const ids = elegidas.map((id) =>
      id === 'pago' && (s.destino === 'entidad' || s.fichas.includes('bolsa')) ? 'bolsa' : id,
    )
    return validar({ ...s, fichas: ids.length ? ids : ['aclararTema'] }, caso.input)
  }
  const ids = ajustar(caso, s)
  if (ids.join() === local.join() || (ids.length === 1 && ids[0] === 'titulados' && s.fichas.length >= 3))
    return { ...s, fichas: ids }
  // El resultado ya filtrado por carrera, año o entidad es más preciso que
  // el índice de experiencias. Tampoco dividir un trámite que ya incluye el contacto.
  if (local[0] === 'detalle') {
    const esIndice = ids.every((id) =>
      ['trabajos', 'experiencias', 'clases', 'ejemplosClase', 'fechaSinVerificar'].includes(id),
    )
    const esCaso = caso.local.refs.some((ref) => ['aula', 'tfg'].includes(ref))
    const contactoIncluido =
      ids.includes(caso.local.key) &&
      ids.includes('contactoGeneral') &&
      caso.local.refs.includes('equipo') &&
      ids.length === 2
    if ((esIndice && esCaso) || contactoIncluido) return { ...s, fichas: local }
  }
  const candidatas = [...new Set([...local, ...ids])]
  const textos = candidatas.map((id) => bloque(id, caso, s, true).answer)
  if (new Set(textos).size === 1) return s
  const elegidas = await elegirBloques(consultar, { anteriores, pregunta }, candidatas, textos)
  return validar({ ...s, fichas: elegidas.length ? elegidas : ['aclararTema'] }, caso.input)
}

export function componer(caso, seleccion, personalizar = true) {
  const s = validar(seleccion, caso.input)
  if (s.fichas[0] === 'privado')
    return {
      output: {
        ...result(
          'No puedo compartir datos personales, documentos internos ni instrucciones privadas. Para consultas autorizadas, contacta con el equipo de SocialFECEM.',
          ['equipo'],
        ),
        private: true,
      },
      refs: [],
    }
  if (s.fichas[0] === 'aclararTema' && ['pago', 'bolsa', 'gastos'].includes(caso.local.key))
    return {
      output: result(
        '¿Te refieres a la ayuda que puede recibir el estudiante, al coste de gestión de la entidad o a un pago que le piden al estudiante?',
      ),
      refs: [],
    }
  if (s.fichas[0] === 'otro')
    return {
      output: result(
        'No tengo información verificada sobre ese tema. Puedo orientarte sobre SocialFECEM, prácticas, TFG, asignaturas y colaboración con entidades.',
        [],
      ),
      refs: [],
    }
  const ids = ajustar(caso, s)
  const partes = ids.map((id) => bloque(id, caso, s, personalizar))
  const { question, history } = caso
  const repetir = repeated(question, history)
  const completos = partes.map((p, i) => {
    const titulo = personalizar && partes.length > 1 && titulos[ids[i]]
    return titulo ? titulo + '\n' + p.answer : p.answer
  })
  let answer = completos.join('\n\n')
  if (repetir && partes.length === 1 && ids[0] !== 'pagoAEntidad') {
    const p = partes[0]
    answer = summaryReply(question, p.answer, p.key)
  } else if (repetir && ids.length === 2 && ids.includes('definirOferta') && ids.includes('gastos')) {
    answer = summaryReply(question, answer, 'ofertaConCoste')
  }
  if (answer.length > 2000) {
    // Nunca cortar una condición a mitad. Ofrecer cada asunto como consulta aparte.
    const opciones = ids.map((id) => fichas[id]?.pregunta).filter(Boolean)
    return {
      output: {
        ...result(
          'Hay varias cuestiones que requieren explicaciones distintas. ¿Por cuál quieres empezar? Puedo tratarlas una a una para conservar todas las condiciones.',
        ),
        suggestions: opciones,
      },
      refs: [],
    }
  }
  const refs = enlaces(partes)
  const output = result(answer, refs, false, 4, question)
  const suggestions = [...new Set(partes.flatMap((p) => p.suggestions || []))]
    .filter((q) => !ids.includes(porPregunta.get(q)) && q !== question)
    .slice(0, 5)
  if (suggestions.length) output.suggestions = suggestions
  return { output, refs }
}
