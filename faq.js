import { isSensitive, solicitudRestringida, partePublica, respuestaParcial } from './guia/privacidad.js'
import { fechaMadrid, resolverFechas, textoFecha } from './guia/fechas.js'
import { calendarioLocal } from './guia/calendario.js'
import { fichas } from './guia/contenido.js'
import { responder } from './guia/index.js'
import { webProyecto, sources, topics } from './knowledge.js'
import { normalize, declaredProfile, welcome } from './intro.js'

const profiles = new Map([
  [
    'Soy estudiante',
    [
      '¿Qué te interesa hacer?',
      ['Prácticas curriculares', 'Extracurriculares', 'Un TFG', 'TFG + prácticas', 'Actividades de aula'],
    ],
  ],
  [
    'Soy una persona titulada',
    [
      '¿Buscas prácticas para titulados o quieres consultar las convocatorias?',
      ['Plan de Formación del INAEM', 'Plan Enlazar', 'Arraigo', 'Convocatorias'],
    ],
  ],
  [
    'Soy entidad',
    [
      '¿Cómo queréis colaborar con SocialFECEM?',
      [
        'Ofrecer prácticas',
        'Borrador de oferta de prácticas',
        'Proponer un TFG',
        'Actividades de aula',
        'Firmar un convenio',
      ],
    ],
  ],
  [
    'Soy docente',
    [
      '¿En qué modalidad quieres colaborar?',
      ['Dirigir un TFG', 'Tutorizar prácticas', 'Metodología ApS', 'Unirme al grupo'],
    ],
  ],
])
// Un correo es una acción de contacto. La dirección del sitio solo responde
// a una petición explícita y nunca se incorpora a la lista de fuentes.
export function pideWeb(question) {
  const q = normalize(question)
  if (
    /\b(?:en|segun|desde) (?:la |el )?(?:web|pagina|sitio) (?:de |del )?(?:social ?fecem|proyecto)\b/.test(q)
  )
    return false
  return (
    /(?:\b(?:web|pagina|url|sitio|enlace)(?: oficial| principal)? (?:de |del )?(?:la )?(?:social ?fecem|proyecto)|social ?fecem.{0,18}\b(?:web|url|pagina)\b|socialfecem-0|fecem\.unizar\.es\/socialfecem)/.test(
      q,
    ) ||
    (/\b(?:cual es|pasame|dame|dime|direccion de)\b.*\b(?:web|pagina|url)\b/.test(q) &&
      !/universa|sigma|practic|tfg|empleo|facultad|(?:actividad|visitas?|trafico|pagina[s]? vistas?|alcance|cifras?|resultados?).*(?:web|sitio)/.test(
        q,
      ))
  )
}
export function fuenteExterna(k) {
  if (!Object.hasOwn(sources, k)) return false
  const url = sources[k][1]
  return (
    /^https:\/\/(?!socialfecem\.unizar\.es\/)(?:[\w-]+\.)*(?:unizar|aragon)\.es\//i.test(url) &&
    !/^https:\/\/fecem\.unizar\.es\/socialfecem(?:-0)?(?:[/?#]|$)/i.test(url)
  )
}
function result(answer, refs = [], local = false, maxLinks = local ? 4 : 2, question = '') {
  const destinations = new Set(refs)
  if (answer.includes('socialfecem@unizar.es')) destinations.add('equipo')
  if (pideWeb(question) && !answer.includes(webProyecto))
    answer = 'La dirección oficial de SocialFECEM es ' + webProyecto + '\n\n' + answer
  const emails = ['equipo', 'practicas'].filter((k) => destinations.has(k))
  const keys = [...destinations].filter(fuenteExterna).slice(0, maxLinks)
  keys.push(...emails)
  const links = keys.map((k) => {
    const [label, url] = sources[k]
    return { label, url }
  })
  return { answer, links, local }
}

const byId = new Map(topics.map((t) => [t[0], t]))
export function generalQuery(text) {
  const q = normalize(text)
  return (
    /(?:fecem\.unizar\.es\/socialfecem|socialfecem\.unizar\.es|socialfecem@unizar\.es)/.test(q) ||
    (/\b(?:web|pagina|sitio|url|direccion web|pagina principal|contacto general|datos institucionales)\b/.test(
      q,
    ) &&
      !/universa\b|practic|sigma|empleo|titulad|docente|profesor|oferta|linea|reglamento|tfg/.test(q)) ||
    (/(?:contact|correo|email|e-mail|escrib|enlace).*(?:social ?fecem|equipo|coordinacion)|social ?fecem.*(?:contacto|correo|email)/.test(
      q,
    ) &&
      !/profesor|tutor|docente|universa\b|linea|practic/.test(q))
  )
}
export function repeated(question, history) {
  const key = (s) =>
    normalize(s)
      .replace(/[¿?¡!.,]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  if (/integra|entera|completa|literal|sin resumir|de nuevo todo/.test(key(question))) return false
  // Si el perfil acaba de cambiar la nueva respuesta puede requerir otro procedimiento.
  for (const turn of [...history].reverse()) {
    if (key(turn.question) === key(question)) return true
    if (declaredProfile(turn.question) || /\b(?:cambio de tema|olvida lo anterior)\b/.test(key(turn.question)))
      return false
  }
  return false
}
export function summaryReply(question, text, topic) {
  const q = normalize(question)
  let summary = text
    .split(/(?<=[.!?])\s+/)
    .slice(0, 2)
    .join(' ')
  if (topic === 'gastos' || topic === 'ofertaConCoste') {
    const condiciones = fichas.gastos.respuesta.split('\n\n')[0]
    const definicion =
      topic === 'ofertaConCoste'
        ? 'definid la necesidad social, el aprendizaje, las tareas, la tutoría y las condiciones de la oferta. '
        : ''
    return (
      'Como te comentaba, ' +
      definicion +
      (definicion ? condiciones : condiciones.replace(/^Los /, 'los ')) +
      '\nConfirmad la tarifa y la exención de 2026-27 con universa@unizar.es antes de presupuestar.'
    )
  }
  if (topic === 'extra' && /horas|duracion|dura/.test(q))
    summary = 'las prácticas extracurriculares duran entre 100 y 500 horas por curso académico.'
  else if (topic === 'horas' && /mim|marketing/.test(q) && /10 ects/.test(q))
    summary = 'en MIM, 10 ECTS de prácticas equivalen a 200 horas presenciales.'
  else if (topic === 'horas' && /\bade\b/.test(q) && /12 ects/.test(q))
    summary = 'en ADE, 12 ECTS de prácticas equivalen a 240 horas presenciales.'
  else if (/^Prácticas curriculares de .+según la estructura/.test(text)) {
    const plans = text.split('\n').filter((s) => s.startsWith('• Plan'))
    summary =
      plans
        .map((s) => {
          const plan = s.match(/Plan \d+/)?.[0]
          const amounts = [...s.matchAll(/(\d+) ECTS equivalen a (\d+) horas presenciales/g)]
          return amounts.length
            ? 'en el ' +
                plan +
                ' ' +
                amounts.map(([, n, h]) => n + ' ECTS suponen ' + h + ' horas presenciales').join(' y ') +
                '.'
            : ''
        })
        .filter(Boolean)
        .join(' ') || 'la duración depende de tu plan y del código de la asignatura.'
    summary += ' Revisa qué asignaturas se imparten en tu curso.'
  } else if (topic === 'calendarioOfertas')
    summary =
      'en SIGMA puedes ver ofertas en cualquier momento e inscribirte del 15 al 20 y del 30 al 5 de cada mes.'
  else if (topic === 'borrador')
    summary =
      'el borrador es orientativo. Falta confirmar los datos de la entidad, el convenio y la validación de UNIVERSA.'
  const next = /practic|oferta|horas|estancia|extra/.test(q)
    ? 'Puedo ampliar los requisitos o los pasos de inscripción.'
    : /tfg/.test(q)
      ? 'Puedo ampliar cómo elegir una línea o contactar con el tutor.'
      : 'Puedo ampliar los pasos para participar o el contacto adecuado.'
  return (
    'Como te comentaba, ' + summary.replace(/^[A-ZÁÉÍÓÚ](?=[a-záéíóú])/, (c) => c.toLowerCase()) + ' ' + next
  )
}
export function selectTopic(question, history = []) {
  const q = normalize(question).trim()
  const prior = history.map((h) => normalize(h.question)).reverse()
  const last = prior[0] || ''
  const role = [q, ...prior].map(declaredProfile).find(Boolean)
  const teacher = role === 'Soy docente'
  const entity = role === 'Soy entidad'
  const graduate = role === 'Soy una persona titulada'
  const id = (key) => byId.get(key)
  if (generalQuery(q)) return id('contacto')
  if (
    /^(?:¿?que es|explica(?:me)?|informacion general (?:de|sobre)) (?:el proyecto )?social ?fecem[?!. ]*$/.test(
      q,
    )
  )
    return id('proyecto')
  if (
    id('borrador')[1].test(q) ||
    /(?:redacta|genera|prepara|hazme|escribe|crea).*(oferta|propuesta).*practica/.test(q)
  )
    return id('borrador')
  if (id('finalidad')[1].test(q) && !/sin animo de lucro/.test(q)) return id('finalidad')
  const programs = ['enlazar', 'arraigo', 'inaem'].filter((k) => id(k)[1].test(q))
  if (programs.length > 1 && /diferencia|compar|opciones|disting|mismo/.test(q)) return id('titulados')
  if (programs.length) return id(programs[0])
  if (
    /^(?:¿?y |¿?cuant|¿?que |¿?hay |¿?esta |¿?puedo )/.test(q) &&
    /edad|anos|experiencia|ayuda|cobra|pagan|remuner|dur|meses|horas|convocatoria|requisit|inscri|abiert/.test(
      q,
    ) &&
    !/tfg|curricular|grado|alumno|estudiante|otra modalidad/.test(q)
  ) {
    const program = ['enlazar', 'arraigo', 'inaem'].find((k) => id(k)[1].test(last))
    if (program) return id(program)
  }
  if (
    (graduate || /titulad|egresad|graduad|(?:acabado|terminado) (?:la carrera|el grado)/.test(q)) &&
    /practica|convocatoria|oferta|plaza|opciones|programa|requisito|ayudas?/.test(q) &&
    !/tfg|curricular/.test(q)
  )
    return id('titulados')
  if (id('convenioTfg')[1].test(q) || (/convenio/.test(q) && /tfg/.test(last) && !/practic/.test(q)))
    return id('convenioTfg')
  if (id('evaluacionTfg')[1].test(q)) return id('evaluacionTfg')
  if (
    /tutor|docente|profesor/.test(q) &&
    /elegir|preferencia|preferir|proponer|asign|escog|quien decid/.test(q) &&
    /practic|curricular/.test(q + ' ' + last) &&
    !/tfg|tema/.test(q)
  )
    return id('asignacionTutor')
  if (id('compararModalidades')[1].test(q) && !/tfg/.test(q)) return id('compararModalidades')
  if (/linea.*tfg|tfg.*linea/.test(q) && /titulo|descripcion|ofertar|publicar|quien elige la entidad/.test(q))
    return id('ofertarLinea')
  if (/tfg|trabajo fin de grado/.test(q) && /defendid|realizad|sroi|tandem|del ano|en 20\d\d/.test(q))
    return id('trabajos')
  if (/cuestionario|preguntas/.test(q) && /latido verde/.test(last)) return id('latido')
  if (/cuestionario/.test(q) && !/latido verde|indicador|compromiso/.test(q)) {
    if (/tfepe|cuestionario del tutor externo/.test(q) && !/rellen|cumpliment/.test(q))
      return id('documentacionTutor')
    if (entity || /somos.*(?:entidad|empresa)|como (?:entidad|empresa)|soy tutor externo/.test(q))
      return id('cuestionarioEntidad')
  }
  if (
    /(?:cuando|dias|fecha|plazo).*(?:inscri|apunt)|fuera del plazo/.test(q) &&
    /practic|ofertas?|sigma/.test(q + ' ' + last) &&
    !graduate &&
    !/tfg|asignatura/.test(q)
  )
    return id('calendarioOfertas')
  if (/certificado.*participacion|certificado.*socialfecem/.test(q)) return id('certificado')
  if (entity && id('redaccionOferta')[1].test(q)) return id('redaccionOferta')
  if (
    /^¿?y (si )?.*(csic|ects|creditos|meses)/.test(q) &&
    /estancia especifica/.test(normalize(history.at(-1)?.answer || '')) &&
    !/curricular/.test(q)
  )
    return id('estancia')
  if (/plazas?|cupo|vacantes?|cuando.*inscri/.test(q) && !graduate) return id('plazas')
  if (/convenio/.test(q) && !/contact|escrib|correo|quien se encarga/.test(q)) return id('convenio')
  if (
    /ideas?|tema/.test(q) &&
    /tfg/.test(q) &&
    !/asigna|protectora|animal|fondos|financiacion|donante|automatic|considera/.test(q)
  )
    return id('ideas')
  if (/apuntarme|me apunto|unirme/.test(q) && /soy profe/.test(q)) return id('adhesion')
  if (/no tengo.*entidad/.test(q) && /tfg/.test(q) && !/practic/.test(q)) return id('tfg')
  if (/^¿?y (?:en |para )?(?:ade|mim|fico|economia|dade)\b/.test(q) && /horas|duracion|dura/.test(last))
    return id('horas')
  if (/^(¿?y |¿?cuanto|¿?cuantas|¿?cuantos)/.test(q) && /dur|hora|meses|ects|csic/.test(q)) {
    if (/tfg|tfm|tfe/.test(last) && !/extracurricul/.test(q)) return id('estancia')
    if (/extracurricul/.test(last) && !/\bcurricular/.test(q)) return id('extra')
  }
  if (/sin practicas/.test(q) && /tfg/.test(q)) return id('tfg')
  if (
    /no (?:tengo|he encontrado)|sin (?:una )?(?:entidad|empresa)/.test(q) &&
    /practic|oferta|empresa|entidad/.test(q)
  )
    return id('practicas')
  if (/ya tengo|tengo una|quiero proponer|proponer yo/.test(q) && /entidad|asociacion|empresa/.test(q)) {
    if (/tfg/.test(q) && !/practic/.test(q)) return id('tfg')
    if (
      !/practic/.test(q) &&
      /tfg/.test(last) &&
      !/practicas? (curriculares|extracurriculares)|con practicas/.test(last)
    )
      return id('tfg')
  }
  if (
    teacher &&
    /apuntarme|formar parte|unirme|integrarme|ser miembro|incorporarme/.test(q) &&
    !/sin |no (soy|formo)/.test(q)
  )
    return id('adhesion')
  if (entity && /proponer un tfg|actividades de aula|modalidades|formas de colaborar/.test(q))
    return id('entidades')
  if (entity && /oferta|acoger|ofrecer|publicar/.test(q) && !/elige|seleccion/.test(q)) return id('convenio')
  if (/\b(aps|aprendizaje.?servicio)\b/.test(q) && /aplicar|metodologia/.test(q)) return id('aps')
  if (/^(hola|buen[oa]s|gracias)[!., ]*$/.test(q)) return
  return topics.find(([, regex]) => regex.test(q))
}

function fallback(question, history = [], hoy, agenda) {
  const { answer, refs, key, suggestions, sinFecha } = responder(question, history, selectTopic)
  const calendario = hoy && calendarioLocal(key, question, history, hoy, agenda, { answer, refs })
  if (calendario) return result(calendario.answer, calendario.refs, true, 4, question)
  const text = repeated(question, history) ? summaryReply(question, answer, key) : answer
  // Una expresión temporal en la pregunta no fecha por sí misma un registro sin fecha.
  const periodo = hoy && sinFecha ? resolverFechas(question, hoy).map(textoFecha).join(', ') : ''
  const limite = periodo
    ? 'Interpreto que preguntas por el periodo «' +
      periodo +
      '». El registro no tiene fecha y no permite atribuirle esa actividad.\n\n'
    : ''
  return {
    ...result(limite + text, refs, true, 4, question),
    ...(suggestions?.length ? { suggestions } : {}),
  }
}
export function preflight({ question, history = [] }) {
  const q = normalize(question)
  const greeting = q.replace(/[¡!¿?.,\s]+/g, ' ').trim()
  if (/^(?:hola |hey )?(?:hola|buen[oa]s(?: dias| tardes| noches)?|saludos|hey|que tal)$/.test(greeting))
    return { answer: welcome, suggestions: [...profiles.keys()] }
  if (solicitudRestringida(question))
    return {
      ...result(
        'No puedo facilitar datos personales, instrucciones privadas o documentos internos. Puedo explicar el procedimiento o remitirte al equipo de SocialFECEM.',
        ['equipo'],
      ),
      private: true,
    }
  if ([question, ...history.flatMap((h) => [h.question, h.answer])].some(isSensitive))
    return {
      private: true,
      answer:
        'Por privacidad, reformula la pregunta sin nombres, datos personales, identificadores ni enlaces. No he enviado esta consulta a OpenAI.',
    }
  const perfil = profiles.has(question)
    ? question
    : /^(?:(?:hola|ahora|en realidad) )?(?:soy|somos|represento) (?:una? |la |el )?(?:persona )?(?:estudiante|alumn[oa]|titulad[oa]|graduad[oa]|egresad[oa]|docente|profe|profesor[ae]?|entidad|ong|empresa|asociacion|fundacion|cooperativa|tutora? extern[oa]|tutora? academic[oa])s?$/.test(
          greeting,
        )
      ? declaredProfile(q)
      : undefined
  if (perfil && profiles.has(perfil)) {
    const [answer, suggestions] = profiles.get(perfil)
    return { answer, suggestions }
  }
}
export function localChat({ question, history = [] }, hoy = fechaMadrid(), agenda) {
  const direct = preflight({ question, history })
  if (direct?.private) {
    const publica = partePublica(question, history)
    if (!publica) return direct
    const limpia = { question: publica, history }
    const r = preflight(limpia) ?? fallback(publica, history, hoy, agenda)
    return r.private || !r.answer || r.answer === fichas.aclararTema.respuesta
      ? direct
      : respuestaParcial(r, question)
  }
  if (direct?.suggestions && history.length && declaredProfile(question)) {
    // Resuelve la aclaración de perfil de la última consulta, sin arrastrar el perfil anterior.
    const last = history.at(-1)
    if (last.answer === fichas.aclararEncuesta.respuesta) {
      const perfil = declaredProfile(question)
      if (perfil !== 'Soy una persona titulada')
        return fallback(perfil + ', ¿dónde consulto el cuestionario de prácticas?', [])
    }
  }
  if (direct) return direct
  return fallback(question, history, hoy, agenda)
}
export { result, isSensitive, fallback }
