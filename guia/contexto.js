import { fichas } from './contenido.js'
import { declaredProfile, normalize } from '../intro.js'

// Se normaliza sólo para entender la consulta. El navegador nunca interpola palabras del
// visitante en instrucciones ni en enlaces. Los años académicos y los decimales se conservan.
const errores = new Map(
  Object.entries({
    kiero: 'quiero',
    tngo: 'tengo',
    dnd: 'donde',
    q: 'que',
    k: 'que',
    pq: 'por que',
    xq: 'por que',
    tb: 'tambien',
    tbn: 'tambien',
    prcticas: 'practicas',
    practcas: 'practicas',
    praticas: 'practicas',
    pracitcas: 'practicas',
    practcias: 'practicas',
    practiacas: 'practicas',
    pracicas: 'practicas',
    practias: 'practicas',
    practiacs: 'practicas',
    pratcicas: 'practicas',
    practs: 'practicas',
    practis: 'practicas',
    curiculares: 'curriculares',
    curricualres: 'curriculares',
    extracuriculares: 'extracurriculares',
    extracurricualres: 'extracurriculares',
    credtios: 'creditos',
    creditios: 'creditos',
    univera: 'universa',
    univerza: 'universa',
    unviersa: 'universa',
    sigam: 'sigma',
    tgf: 'tfg',
    fecemm: 'fecem',
    sociafecem: 'socialfecem',
    socialfecm: 'socialfecem',
    hs: 'horas',
    hrs: 'horas',
    profe: 'profesor',
    profes: 'profesores',
    curro: 'trabajo',
  }),
)
const numeros = [
  'cero',
  'uno',
  'dos',
  'tres',
  'cuatro',
  'cinco',
  'seis',
  'siete',
  'ocho',
  'nueve',
  'diez',
  'once',
  'doce',
  'trece',
  'catorce',
  'quince',
  'dieciseis',
  'diecisiete',
  'dieciocho',
  'diecinueve',
  'veinte',
]

export function limpiar(texto) {
  return normalize(texto)
    .replace(/[¿?¡!«»"'“”()[\]:;]/g, ' ')
    .replace(/\b(?:t[. ]*f[. ]*g|(?:trabajos? (?:de )?)?fin(?:al)? (?:de )?grado)s?\b/g, 'tfg')
    .replace(/\b(?:t[. ]*f[. ]*m|trabajos? (?:de )?fin(?:al)? (?:de )?master)s?\b/g, 'tfm')
    .replace(/\bsocial[\s-]+fecem\b/g, 'socialfecem')
    .replace(/\bpr[áa]cticas? no curriculares?\b/g, 'practicas extracurriculares')
    .replace(/\b(?:no curricular|no curriculares)\b/g, 'extracurriculares')
    .replace(/\b(?:fin de los estudios|trabajo (?:de )?fin (?:de )?estudios)\b/g, 'tfe')
    .replace(/\b(?:pre[ -]seleccion|auto[ -]candidat)/g, (s) => s.replace(/[ -]/g, ''))
    .replace(/\bextra[\s-]+curricular/g, 'extracurricular')
    .replace(
      /\b(?:extracurr?iculares?|practicas? (?:extra|voluntarias?|fuera del plan de estudios))\b/g,
      'extracurriculares',
    )
    .replace(/\b(?:anexo 1|anexo uno)\b/g, 'anexo i')
    .replace(/\b(\d+) *(?:ects?|creditos?)\b/g, '$1 ects')
    .replace(/\b[a-z]+\b/g, (x) => errores.get(x) || x)
    .replace(/\b([a-z]+) (?:creditos?|ects?)\b/g, (s, n) =>
      numeros.includes(n) ? numeros.indexOf(n) + ' ects' : s,
    )
    .replace(/(?<!\d)[.,]|[.,](?!\d)/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/^(?:hola|buen[oa]s(?: dias| tardes| noches)?|oye|perdona)\s+/, '')
    .trim()
}

function perfil(text) {
  return (
    declaredProfile(text) ||
    (/\b(?:tutor[a]? (?:extern[oa]|(?:de|en) (?:mi |la |una )?(?:empresa|entidad|ong|asociacion))|nuestra (?:ong|fundacion|empresa|asociacion|entidad))\b/.test(
      text,
    ) && /\b(?:soy|somos|como|nuestra|represento)\b/.test(text)
      ? 'Soy entidad'
      : '') ||
    (/\b(?:soy|como) (?:el |la )?tutora? academic[oa]\b/.test(text) ? 'Soy docente' : '')
  )
}
const reinicio =
  /\b(?:cambio de tema|otra cosa|olvida (?:lo anterior|mi perfil)|empezar de cero|cambiando de tema)\b/
export const practica =
  /\b(?:practic\w*|extracurr\w*|curricular\w*|anexo(?: i)?|sigma|autocandidat\w*|ofertas?|preseleccion\w*|tfepe|convenios?|universa|solicit@|empleabilidad|estancia|nuss|seguridad social)\b/
export const fin = /\btf[egm]\b/
const programas = /\b(?:enlazar|arraigo|inaem|desafio|plan de formacion|garantia juvenil)\b/
const estudianteGrado =
  /\b(?:estudiante|alumn[ao]|grado|tfg|tfm|curricular\w*|extracurr\w*|asignatura|aula)\b/
export const aula = /\b(?:asignaturas?|materia|aula|clases?|aps|aprendizaje[ -]?servicio)\b/
const titulo =
  /\b(?:despues de (?:terminar|acabar) (?:la carrera|el grado)|titulad[oa]s?|egresad[oa]s?|graduad[oa]s?|(?:acabado|terminado|termine|acabe|finalice|finalizado|acabo|termino) (?:ya |hace poco |recientemente |este (?:verano|curso|ano) )?(?:mi |la |el |los )?(?:grado|carrera|estudios)|(?:he )?graduado|me gradue|me acabo de graduar|acabo de graduarme|recien graduad[oa]|acabo de (?:acabar|terminar|finalizar) (?:el grado|la carrera)|ya tengo (?:mi |el )?titulo universitario)\b/
const detalle =
  /^(?:y\b|cuentan|cuenta |entonces|ahora|eso|lo |en ese caso|tambien|con |tengo |seria |se puede|donde|cuant|como|cuando|quien|que |puedo |dime |necesito |hay |es |hace falta|me |cual|vale|son |solo |ya )/
export function contexto(question, history) {
  const q = limpiar(question)
  const recientes = history.slice(-4)
  const previous = recientes.map((h) => limpiar(h.question))
  const messages = [...previous, q]
  let role = '',
    start = 0
  for (const [i, msg] of messages.entries()) {
    const next = perfil(msg)
    if (reinicio.test(msg)) {
      start = i
      role = ''
    }
    if (next && next !== role) {
      // Si el mensaje contesta a una aclaración, conserva solo la pregunta que la motivó.
      const aclara = i > 0 && recientes[i - 1]?.answer === fichas.aclararEncuesta.respuesta
      start = aclara ? i - 1 : i
      role = next
    }
  }
  const prev = previous.slice(start)
  const last = prev.at(-1) || ''
  const prior = [...prev].reverse()
  let area =
    prior.find(
      (s) =>
        /latido verde|universitarios con la infancia|fundacion dfa/.test(s) ||
        fin.test(s) ||
        practica.test(s) ||
        programas.test(s) ||
        aula.test(s),
    ) || ''
  if (/^(?:y )?(?:el |un )?(?:convenio|estancia)(?: tambien)?$/.test(area)) {
    // «¿Y el convenio?» no sustituye por sí solo el tema TFG por prácticas.
    const tema = prior.find((p) => fin.test(p) || /practica|curricul|oferta|sigma|anexo|tfepe/.test(p))
    if (tema) area = tema
  }
  const explicitTF = fin.test(q)
  const explicitP = practica.test(q)
  const especial = /(?:convenio|estancia|ects|meses|credito|entidad|horas|duracion|cuanto)/.test(q)
  const follow = prev.length > 0 && (detalle.test(q) || q.length < 60)
  // Un seguimiento como «¿y con 12?» conserva el área. Una pregunta completa
  // con otro asunto no hereda la modalidad ni el plazo de la anterior.
  const otro =
    /(?:del proyecto|sobre socialfecem|en socialfecem|entidades colaboradoras|\baps\b|asignaturas de|en clase|miembros|equipo de socialfecem|como (?:me )?inscribo (?:a|en) socialfecem)/.test(
      q,
    )
  const tfg =
    explicitTF ||
    (follow &&
      !otro &&
      fin.test(area) &&
      !programas.test(q) &&
      (!explicitP ||
        /ademas|tambien|combin/.test(q) ||
        (especial && !/practic|curricul|sigma|oferta/.test(q))))
  const tfm = /\btfm\b/.test(q) || (!explicitTF && tfg && /\btfm\b/.test(area))
  const prac = explicitP || (follow && !otro && !explicitTF && practica.test(area))
  const mode = /\bextracurr|\bcurricul|\bextra\b|\bvoluntarias\b/
  const modality = mode.test(q)
    ? q
    : follow && !otro && !explicitTF && !programas.test(q) && !fin.test(area)
      ? prior.find((s) => mode.test(s)) || ''
      : ''
  const otras = follow && /\b(?:la otra|las otras|la otra modalidad)\b/.test(q) && !mode.test(q)
  const esExtra = /\bextracurr|\bextra\b|\bvoluntarias\b/.test(modality)
  const esCurr = /\bcurricul/.test(modality)
  const extra = otras ? esCurr : esExtra
  const curr = otras ? esExtra : esCurr
  const program = programas.test(q)
    ? q
    : follow &&
        (!estudianteGrado.test(q) || /experiencia|cuentan.*(?:carrera|practicas)/.test(q)) &&
        programas.test(area)
      ? area
      : ''
  const grad = role === 'Soy una persona titulada' || titulo.test(q) || Boolean(program)
  return {
    q,
    role,
    prev,
    prior,
    last,
    area,
    tfg,
    tfm,
    prac,
    curr,
    extra,
    program,
    grad,
    follow,
    explicitTF,
    explicitP,
    docente: role === 'Soy docente',
    entidad: role === 'Soy entidad',
    alumno: role === 'Soy estudiante',
  }
}
