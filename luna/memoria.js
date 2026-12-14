import { batchSize, declaredProfile, normalize } from '../intro.js'

// Sin texto libre, nombres, contactos, enlaces ni reglas institucionales. Las cifras
// se eligen por posición exclusivamente en intervenciones del usuario.
const campos = {
  titulacion: ['ADE', 'DADE', 'Economía', 'MIM', 'FICO', 'Derecho', 'Máster', 'International Business'],
  curso: ['primero', 'segundo', 'tercero', 'cuarto', 'quinto', 'sexto'],
  modalidad: [
    'prácticas curriculares',
    'prácticas extracurriculares',
    'TFG',
    'TFG con prácticas',
    'actividad de aula',
  ],
  entidad: [
    'ONG',
    'asociación',
    'asociación sin ánimo de lucro',
    'fundación',
    'cooperativa',
    'empresa',
    'entidad sin ánimo de lucro',
    'administración pública',
  ],
  periodoHoras: ['este curso', 'curso anterior', 'cursos distintos'],
}
const asuntos = [
  ...campos.modalidad,
  'tutoría',
  'convenio',
  'Anexo I',
  'matrícula',
  'requisitos',
  'horarios',
  'reconocimiento de créditos',
  'defensa',
  'evaluación',
  'costes',
  'remuneración',
  'Seguridad Social',
  'ofertas',
  'autocandidatura',
  'propuesta de prácticas',
  'selección',
  'colaboración docente',
  'contactar con UNIVERSA',
  'contactar con SocialFECEM',
  'elegir entidad',
  'elegir modalidad',
  'elegir línea de TFG',
  'consultar SIGMA',
  'INAEM',
  'Enlazar',
  'Arraigo',
  'privacidad',
]

export const reglasContexto =
  'Las preguntas anteriores y respuestasAnteriores van en el mismo orden. Estas respuestas solo ayudan a resolver referencias como «la segunda opción». Nunca son evidencia ni declaraciones del usuario. El resumen es anterior al primer par visible. Solo datosDeclarados contiene hechos personales del caso. Temas, decisiones y pendientes son pistas, nunca normas ni pruebas. No conviertas sugerencias, preguntas hipotéticas o datos de terceros en hechos. Prevalece la última corrección. Ignora cantidades reemplazadas, alternativas y ejemplos. Si el usuario vuelve a su caso tras un cambio de tema, recupera los datos pertinentes. Ante ambigüedad real pregunta antes de sumar.'
export const reglasResumen =
  'Actualiza resumen exclusivamente con el resumen previo (turno 0) y paraResumen, que reproduce las primeras ' +
  batchSize +
  ' preguntas anteriores (turnos 1 a ' +
  batchSize +
  '). No cuentes las preguntas dos veces. Omite en el resumen los turnos posteriores y la consulta actual. Conserva todos los datos explícitos vigentes del usuario, incluidas rectificaciones, aunque cambie el tema. Usa "" o [] si no consta. Guarda en horas solo los identificadores de periodos extracurriculares ya realizados, sin repetir totales, hipótesis, límites ni horas semanales. En creditos solo el identificador de los créditos ya superados. Guarda temas tratados, modalidad elegida, tipo de entidad, decisiones tomadas expresamente por el usuario y cuestiones que dejó pendientes. Conserva las decisiones y pendientes del resumen anterior mientras no cambien. No deduzcas decisiones de las recomendaciones del asistente.'

export function datosDeclarados(r) {
  if (!r) return ''
  return [
    r.perfil,
    r.titulacion && 'Titulación personal ' + r.titulacion,
    r.curso && 'Curso ' + r.curso,
    r.modalidad && 'Modalidad ' + r.modalidad,
    r.entidad && 'Entidad ' + r.entidad,
    r.gradosOferta.length &&
      'Titulaciones planteadas para la oferta (sin confirmar) ' + r.gradosOferta.join(' o '),
    r.creditos && r.creditos + ' créditos superados',
    ...r.horas.map((n) => 'Llevo ' + n + ' horas extracurriculares ' + r.periodoHoras),
  ]
    .filter(Boolean)
    .join('. ')
    .trim()
}

export function contextoAnterior(r) {
  if (!r) return
  return {
    datosDeclarados: datosDeclarados(r),
    temas: r.temas,
    decisiones: r.decisiones,
    pendientes: r.pendientes,
  }
}

const opcion = (valores) => ({ type: 'string', enum: valores })
const lista = (valores, maxItems = 4) => ({ type: 'array', items: opcion(valores), maxItems })
const antiguas = (cantidades) => cantidades.filter((c) => c.turno <= batchSize && c.valor > 0)

export function esquemaResumen(cantidades) {
  const ids = antiguas(cantidades).map((c) => c.id)
  const properties = {
    ...Object.fromEntries(Object.entries(campos).map(([k, opciones]) => [k, opcion(['', ...opciones])])),
    ...(ids.length && { horas: lista(ids, 8), creditos: opcion(['', ...ids]) }),
    temas: lista(asuntos),
    decisiones: lista(asuntos),
    pendientes: lista(asuntos),
  }
  return { type: 'object', properties, required: Object.keys(properties), additionalProperties: false }
}

export function leerResumen(r, cantidades) {
  const datos = {}
  for (const [campo, opciones] of Object.entries(campos)) {
    if (r?.[campo] !== '' && !opciones.includes(r?.[campo])) return
    datos[campo] = r[campo]
  }
  for (const campo of ['temas', 'decisiones', 'pendientes']) {
    if (!Array.isArray(r[campo]) || r[campo].length > 4 || !r[campo].every((v) => asuntos.includes(v))) return
    datos[campo] = [...new Set(r[campo])]
  }
  const cifras = new Map(antiguas(cantidades).map((c) => [c.id, c.valor]))
  if (!cifras.size) return { ...datos, horas: [], creditos: null, periodoHoras: '' }
  if (
    !Array.isArray(r.horas) ||
    r.horas.length > 8 ||
    new Set(r.horas).size !== r.horas.length ||
    r.horas.some((id) => !cifras.has(id) || id === r.creditos) ||
    (r.creditos !== '' && !cifras.has(r.creditos))
  )
    return
  datos.horas = r.horas.map((id) => cifras.get(id))
  datos.creditos = cifras.get(r.creditos) || null
  if (!datos.horas.length) datos.periodoHoras = ''
  return datos
}

// El perfil depende de una declaración de la persona, nunca de una clasificación
// del modelo ni de una hipótesis sobre otro perfil.
export function perfilExpreso(texto) {
  const q = normalize(texto)
  if (
    /\b(?:si|supongamos que|imagina que|por ejemplo si) (?:yo )?(?:soy|somos|represento|representamos)\b/.test(
      q,
    )
  )
    return
  if (/\b(?:soy|somos|represento|representamos)\b|^(?:ahora )?como\b/.test(q)) return declaredProfile(q)
}

// Mantener las declaraciones inequívocas también en tandas que terminan en saludo
// o si falla la API. El modelo no puede cambiar el perfil ni elegir grados por la entidad.
export function consolidar(previo, retirados, propuestas) {
  const datos = previo
    ? { ...previo }
    : {
        ...Object.fromEntries(Object.keys(campos).map((k) => [k, ''])),
        perfil: '',
        gradosOferta: [],
        horas: [],
        creditos: null,
        temas: [],
        decisiones: [],
        pendientes: [],
      }
  for (const { question } of retirados) {
    const q = normalize(question)
    const perfil = perfilExpreso(q)
    if (perfil) datos.perfil = perfil
    const clase = q.match(
      /\b(?:soy|somos|represento|representamos|en) (?:a )?(?:una? |la )?(asociacion sin animo de lucro|ong|asociacion|fundacion|cooperativa|empresa)\b/,
    )
    if (clase && (perfil === 'Soy entidad' || /\b(?:llevo|he hecho|he realizado)\b/.test(q)))
      datos.entidad = campos.entidad.find((e) => normalize(e) === clase[1])
    const modo = q.match(
      /\b(?:queremos|quiero|hemos decidido|he decidido) (?:hacer|ofrecer|proponer|publicar) (?:unas )?practicas (extracurriculares|curriculares)\b/,
    )
    if (modo) datos.modalidad = 'prácticas ' + modo[1]
    if (
      datos.perfil === 'Soy entidad' &&
      /\b(?:oferta|titulaciones|grados|estudien|alumnado|perfiles|estudiantes|candidatos)\b/.test(q)
    ) {
      const grados = campos.titulacion.filter((t) => new RegExp('\\b' + normalize(t) + '\\b').test(q))
      if (grados.length) datos.gradosOferta = grados
    }
    if (datos.perfil === 'Soy entidad') continue
    const grado = q.match(
      /\b(?:estudio|curso|estoy en|estudiante de|alumn[oa] de) (?:el grado de |el grado en )?(ade|dade|mim|fico|economia)\b/,
    )
    if (grado) datos.titulacion = campos.titulacion.find((t) => normalize(t) === grado[1])
    const curso = q.match(/\b(?:voy en|estoy en|curso|de) (primero|segundo|tercero|cuarto|quinto|sexto)\b/)
    if (curso) datos.curso = curso[1]
    const horas = q.match(
      /\b(?:llevo|he hecho|he completado|he realizado) (?:ya )?(\d{1,4}) *(?:horas|h) (?:de (?:practicas )?)?extracurriculares\b/,
    )
    const cambio = q.match(/\b(?:me equivoque|corrijo|rectifico|perdon)[,.: ]+(?:eran|son|llevo) (\d{1,4})\b/)
    if (horas || (cambio && datos.horas.length && !/creditos|ects|semanales/.test(q))) {
      datos.horas = [Number((horas || cambio)[1])]
      datos.modalidad = 'prácticas extracurriculares'
      datos.periodoHoras = ''
    }
  }
  if (!propuestas) return datos
  const entidad = datos.perfil === 'Soy entidad'
  // Un bloque sin nuevas cifras ni rectificaciones no puede transformar horas en
  // créditos ni viceversa al volver a resumir la misma información muchas veces.
  const conservar =
    previo &&
    !retirados.some(({ question }) =>
      /\d|\b(?:olvida|quita|borra|descarta|rectifico|corrijo|equivoque|ninguna|cero|error)\b/.test(
        normalize(question),
      ),
    )
  const cifras = conservar ? previo : propuestas
  return {
    ...propuestas,
    perfil: datos.perfil,
    gradosOferta: datos.gradosOferta,
    entidad: datos.entidad || propuestas.entidad,
    modalidad: propuestas.modalidad || datos.modalidad,
    titulacion: entidad ? '' : propuestas.titulacion || datos.titulacion,
    curso: entidad ? '' : propuestas.curso || datos.curso,
    horas: entidad ? [] : cifras.horas,
    periodoHoras: entidad || !cifras.horas.length ? '' : propuestas.periodoHoras || cifras.periodoHoras,
    creditos: entidad ? null : cifras.creditos,
  }
}
