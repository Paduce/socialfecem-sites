import { limpiar } from './contexto.js'
import { preguntas } from './contenido.js'

// Sinónimos frecuentes del trámite. Añadirlos a una pregunta evita ofrecer
// todo un grupo al buscar, por ejemplo, «cobrar» o «SOLICIT@».
const sinonimos = [
  [/^son remuneradas/, 'pago sueldo dinero pagan pagadas cobrar cobra cobro remuneracion beca salario ayuda'],
  [/practicas de mim entre/, 'horas creditos semestrales anuales duracion marketing'],
  [/practicas son en ade/, 'duracion creditos anuales semestrales'],
  [/practicum de dade/, 'horas duracion creditos derecho'],
  [/titulo de la oferta/, '70 caracteres anuncio'],
  [
    /ofertas de sigma/,
    'plazos fechas periodos inscripcion solicitudes solicitar apuntarse apuntarme 15 20 30',
  ],
  [/registro el anexo/, 'solicit@ registro firma pdf documentacion'],
  [/deposito el tfg/, 'solicit@ deposita subir registro'],
  [/nuss/, 'numero afiliacion seguridad social nss'],
  [/cuantos creditos necesito/, 'ects 90 120 requisitos minimo superados'],
  [/plazo|fechas hay para/, 'calendario'],
  [/entidad para las practicas/, 'autocandidatura propuesta propia apalabradas'],
  [/como publicamos/, 'ofrecer ofertar vacante portal empleo'],
  [/cotiza/, 'seguridad social alta cotizacion'],
  [/como busco una entidad/, 'empresa ong organizacion colaboradora'],
  [/tfg con inteligencia artificial/, 'ia adisciv faim'],
  [/plan enlazar/, 'garantia juvenil jovenes edad empleo titulados'],
  [/arraigo/, 'pueblos rural provincia desafio'],
  [/guia local|como contacto con/, 'contacto email correo direccion pagina web equipo'],
  [/tutor academico|profesorado/, 'profes profesor docente'],
  [/nota|cuanto pesa/, 'evaluacion puntos calificacion'],
  [/datos de usuarios/, 'privacidad personales anonimizar confidencialidad'],
  [/presentacion|subir el cv/, 'curriculum vitae curriculo subo subir adjunto adjuntar'],
  [/planteo una actividad/, 'proyecto clase aula docente metodologia'],
  [/si las tareas son/, 'problema incidencia incumplimiento'],
]
const palabras = (consulta) =>
  limpiar(consulta)
    .split(/[^a-z0-9@]+/)
    .filter(Boolean)
const ignorar =
  /^(?:a|es|el|la|lo|las|los|una?|para|en|de|del|al|a|por|que|se|como|donde|cual|mi|mis|y|puedo|me|son|si|hay|tengo|he|cuanto|cuanta|cuantos|cuantas|con|hacer|puede|pueden|dan|voy|quiero|ellos)$/
const tokens = (s) => palabras(s).filter((w) => !ignorar.test(w))
const indice = preguntas.flatMap(([name, entries, aliases]) => {
  const tags = palabras(name + ' ' + aliases)
  return entries.map((text) => {
    const pregunta = limpiar(text)
    const extras = sinonimos.filter(([rx]) => rx.test(pregunta)).map(([, tags]) => tags)
    return { text, tags, words: palabras([pregunta, ...extras].join(' ')) }
  })
})

// Las preguntas con coincidencias en el propio texto tienen prioridad.
// Si falta una palabra, se aceptan denominaciones equivalentes del tema.
export function buscarPreguntas(consulta) {
  const terms = tokens(consulta)
  const coincide = (t, words) =>
    words.some((w) => w.startsWith(t) || (t.endsWith('s') && t.length > 4 && w === t.slice(0, -1)))
  const all = []
  for (const { words, tags, text } of indice) {
    const missing = terms.filter((t) => !coincide(t, words))
    if (missing.every((t) => coincide(t, tags))) all.push({ text, score: missing.length })
  }
  const best = Math.min(...all.map((r) => r.score))
  const visible = new Set(all.filter((r) => r.score === best).map((r) => r.text))
  return { visible, filtering: terms.length > 0 }
}
export function prepararPanel(elegir) {
  const control = document.querySelector('#explore')
  const panel = document.querySelector('#guideTopics')
  const hint = panel.querySelector('.guideHint')
  const groups = document.querySelector('#guideGroups')
  const field = document.querySelector('#questionFilter')
  const messages = document.querySelector('#messages')
  const form = document.querySelector('#ask')
  const list = preguntas.map(([name, entries]) => {
    const section = document.createElement('details')
    section.name = 'questionGroup'
    const title = document.createElement('summary')
    title.textContent = name
    section.append(title)
    const items = entries.map((text) => {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = text
      button.onclick = () => {
        open(false)
        elegir(text)
      }
      section.append(button)
      return { button, text }
    })
    groups.append(section)
    return { section, items }
  })
  const empty = document.createElement('p')
  empty.textContent =
    'No encuentro una pregunta con esas palabras. Prueba otro término o vuelve al chat para escribir tu consulta.'
  empty.hidden = true
  groups.append(empty)
  let single
  function filter() {
    const { visible, filtering } = buscarPreguntas(field.value)
    const total = visible.size
    hint.textContent =
      (filtering ? total + (total === 1 ? ' resultado. ' : ' resultados. ') : '') +
      'Elige una pregunta para empezar un tema nuevo.'
    single = undefined
    for (const { section, items } of list) {
      if (filtering) section.removeAttribute('name')
      else section.name = 'questionGroup'
      let count = 0
      for (const { button, text } of items) {
        button.hidden = !visible.has(text)
        if (!button.hidden) {
          count++
          if (total === 1) single = button
        }
      }
      section.hidden = count === 0
      section.open = filtering && count > 0
    }
    empty.hidden = total > 0
    groups.scrollTop = 0
  }
  field.onkeydown = (e) => {
    if (e.key === 'Enter' && !e.isComposing && single) {
      e.preventDefault()
      single.click()
    }
  }
  function open(show, focus = true) {
    panel.hidden = !show
    form.hidden = show
    messages.hidden = show
    control.textContent = show ? 'Volver' : 'Preguntas'
    control.setAttribute('aria-expanded', String(show))
    field.value = ''
    filter()
    if (focus) {
      const target = show && !matchMedia('(pointer: coarse)').matches ? field : control
      target.focus({ preventScroll: true })
    }
  }
  field.oninput = filter
  control.onclick = () => open(panel.hidden)
  return {
    reset: () => open(false, false),
    back: () => {
      if (panel.hidden) return false
      open(false)
      return true
    },
  }
}
