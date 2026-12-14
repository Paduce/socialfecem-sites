import { welcome, addTurn, recentTurns, startsOver } from './intro.js'

const $ = (selector) => document.querySelector(selector)
const all = (selector) => [...document.querySelectorAll(selector)]
const control = $('#navToggle')
const submenus = all('.dropdown button')
function closeMenus() {
  for (const menu of [control, ...submenus]) menu.setAttribute('aria-expanded', 'false')
}
for (const menu of [control, ...submenus]) {
  menu.onclick = () => {
    const open = menu.getAttribute('aria-expanded') !== 'true'
    for (const other of submenus) other.setAttribute('aria-expanded', 'false')
    menu.setAttribute('aria-expanded', String(open))
  }
}
document.addEventListener('click', (event) => {
  if (!event.target.closest('header') || event.target.closest('a')) closeMenus()
})
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('header')) closeMenus()
})
const base = new URL('./', import.meta.url).pathname
const path = location.pathname.slice(base.length).split('/')[0]
const group = ['asignaturas', 'tfg-2', 'practicas-2', 'podcast', 'premios'].includes(path)
  ? 'experiencias-y-recursos'
  : path === '2026'
    ? 'actualidad'
    : path
for (const a of all('#nav a')) {
  if (new URL(a.href).pathname.slice(base.length).split('/')[0] === group) {
    a.classList.add('active')
    a.closest('.dropdown')?.classList.add('active')
    if (path === group) a.setAttribute('aria-current', 'page')
  }
}

const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
const search = $('#search')
if (search) {
  search.oninput = () => {
    const terms = normalize(search.value).trim().split(/\s+/)
    let count = 0
    for (const card of all('.sf-card')) {
      card.hidden = !terms.every((term) => normalize(card.innerText || card.textContent).includes(term))
      if (!card.hidden) count++
    }
    $('#count').textContent = count
      ? count + (count === 1 ? ' perfil' : ' perfiles')
      : 'No hay coincidencias. Prueba con otro nombre o área.'
  }
  search.oninput()
}

const dialog = $('#video')
const videoOrigin = 'https://www.youtube-nocookie.com'
const player = $('#player')
let currentLine
let follow = true
function highlight(time) {
  const lines = player.querySelectorAll('[data-time]')
  if (!lines.length) return
  let left = 0,
    right = lines.length
  while (left + 1 < right) {
    const mid = Math.floor((left + right) / 2)
    if (Number(lines[mid].dataset.time) <= time) left = mid
    else right = mid
  }
  const line = lines[left]
  if (line === currentLine) return
  currentLine?.removeAttribute('aria-current')
  line.setAttribute('aria-current', 'true')
  currentLine = line
  if (follow) {
    const box = line.parentElement
    box.scrollTop = line.offsetTop - (box.clientHeight - line.offsetHeight) / 2
  }
}
window.addEventListener('message', (event) => {
  if (event.origin !== videoOrigin || event.source !== player.querySelector('iframe')?.contentWindow) return
  try {
    const info = JSON.parse(event.data).info
    if (Number.isFinite(info?.currentTime)) highlight(info.currentTime)
  } catch {
    /* Los mensajes sin información de reproducción se ignoran. */
  }
})
all('[data-video]').forEach(
  (button) =>
    (button.onclick = () => {
      const id = button.dataset.video
      const start = Math.floor(Number(button.dataset.time || 0))
      const frame = document.createElement('iframe')
      frame.title = 'Reproductor de SocialFECEM'
      frame.allowFullscreen = true
      frame.allow = 'autoplay; encrypted-media; picture-in-picture'
      const source =
        videoOrigin +
        '/embed/' +
        id +
        '?autoplay=1&enablejsapi=1&origin=' +
        encodeURIComponent(location.origin)
      frame.src = source + '&start=' + start
      const watch = (time) => {
        $('#watch').href = 'https://www.youtube.com/watch?v=' + id + '&t=' + time + 's'
      }
      watch(start)
      dialog.classList.toggle('short', id === 'BtxGZCZks0s')
      player.replaceChildren(frame)
      dialog.showModal()
      const episode = button.closest('.episode')
      if (episode) {
        const transcript = episode.querySelector('.transcript').cloneNode(true)
        player.append(transcript)
        follow = true
        highlight(Number(button.dataset.time || 0))
        frame.onload = () =>
          frame.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 1 }), videoOrigin)
        transcript.onwheel = transcript.ontouchmove = () => {
          follow = false
        }
        transcript.onclick = (event) => {
          const line = event.target.closest('[data-time]')
          if (!line) return
          const time = Number(line.dataset.time)
          follow = true
          highlight(time)
          watch(Math.floor(time))
          frame.contentWindow.postMessage(
            JSON.stringify({ event: 'command', func: 'seekTo', args: [time, true] }),
            videoOrigin,
          )
        }
      }
    }),
)
$('#video button').onclick = () => dialog.close()
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close()
}
dialog.onclose = () => {
  player.replaceChildren()
  currentLine = null
}

const assistant = $('#assistant')
const launch = $('#launch')
const form = $('#ask')
const input = $('textarea')
const messages = $('#messages')
let history = []
let memory = null
let pending
let opener
let guidePanel
let localGuide
const explore = $('#explore')
function toggleChat(show, focusInput = true) {
  if (show) {
    closeMenus()
    opener = document.activeElement
  }
  assistant.hidden = !show
  launch.hidden = show
  launch.setAttribute('aria-expanded', String(show))
  if (show) (focusInput ? input : $('#hide')).focus({ preventScroll: true })
  else {
    guidePanel?.reset()
    const backTo = opener && opener !== document.body ? opener : launch
    backTo.focus({ preventScroll: true })
  }
}
launch.onclick = () => toggleChat(true)
if ($('#askLink')) $('#askLink').onclick = () => toggleChat(true)
$('#hide').onclick = () => toggleChat(false)
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || dialog.open) return
  closeMenus()
  if (!assistant.hidden && !guidePanel?.back()) toggleChat(false)
})
function bubble(text, user = false) {
  const div = document.createElement('div')
  div.className = user ? 'msg user' : 'msg'
  div.textContent = text
  messages.append(div)
  return div
}
const grados = {
  MIM: 'Marketing e Investigación de Mercados',
  FICO: 'Finanzas y Contabilidad',
  ADE: 'Administración y Dirección de Empresas',
  DADE: 'Derecho y ADE',
}
function suggestions(items) {
  const div = document.createElement('div')
  div.className = 'suggestions'
  for (const label of items) {
    const button = document.createElement('button')
    button.textContent =
      !document.body.dataset.static && Object.hasOwn(grados, label) ? label + ' · ' + grados[label] : label
    button.onclick = () => send(label)
    div.append(button)
  }
  messages.append(div)
}
function reset() {
  guidePanel?.reset()
  pending?.abort()
  if (guidePanel) explore.disabled = false
  pending = null
  form.querySelector('button').disabled = false
  history = []
  memory = null
  messages.replaceChildren()
  input.value = ''
  input.style.height = ''
  bubble(welcome)
  suggestions(['Soy estudiante', 'Soy una persona titulada', 'Soy entidad', 'Soy docente'])
}
$('#clear').onclick = () => {
  reset()
  input.focus()
}
reset()
if (document.body.dataset.static) {
  // La primera consulta también funciona si se pierde la conexión tras cargar la guía.
  localGuide = import('./faq.js').catch(() => null)
  if (explore) {
    explore.disabled = true
    import('./guia/panel.js')
      .then(({ prepararPanel }) => {
        guidePanel = prepararPanel((text) => send(text, true))
        explore.disabled = Boolean(pending)
      })
      .catch(() => {
        explore.hidden = true
      })
  }
}
const openGuide = () => {
  if (location.hash === '#guia' && assistant.hidden) toggleChat(true, false)
}
window.addEventListener('hashchange', openGuide)
openGuide()
input.oninput = () => {
  input.style.height = 'auto'
  input.style.height = input.scrollHeight + 'px'
}
input.onkeydown = (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault()
    form.requestSubmit()
  }
}
form.onsubmit = (e) => {
  e.preventDefault()
  send(input.value.trim())
}
async function send(question, newTopic = false) {
  if (!question || pending) return
  if (startsOver(question)) {
    reset()
    if (startsOver(question, true)) {
      input.focus()
      return
    }
  }
  $('.suggestions')?.remove()
  const controller = new AbortController()
  pending = controller
  if (explore) explore.disabled = true
  form.querySelector('button').disabled = true
  if (!newTopic) {
    input.value = ''
    input.style.height = ''
  }
  const user = bubble(question, true)
  const answer = bubble('Consultando…')
  messages.scrollTop = messages.scrollHeight
  try {
    const response = document.body.dataset.static
      ? null
      : await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ question, history, memory }),
          signal: controller.signal,
        })
    const data = response
      ? await response.json()
      : ((await localGuide) ?? (await import('./faq.js'))).localChat({
          question,
          history: newTopic ? [] : history,
        })
    if (controller.signal.aborted) return
    const body = document.createTextNode(data.answer)
    answer.replaceChildren(body)
    if (data.private)
      user.textContent = data.partial ? 'Consulta con una parte privada' : 'Mensaje omitido por privacidad'
    if (response && (!data.private || data.partial) && typeof data.local === 'boolean') {
      const note = document.createElement('small')
      note.textContent = data.local ? 'Respuesta de la guía local' : 'Luna · Guía de SocialFECEM'
      answer.prepend(note)
    }
    if (data.notice) {
      const note = document.createElement('small')
      note.textContent = data.notice
      answer.append(note)
    }
    const rendered = new Set()
    const linkNode = (link) => {
      const a = document.createElement('a')
      a.href = link.url.startsWith('/') ? base + link.url.slice(1) : link.url
      if (link.url.startsWith('https:')) {
        a.target = '_blank'
        a.rel = 'noopener'
      }
      return a
    }
    // Los contactos y títulos exactos se enlazan en el texto una sola vez.
    // Las URL provienen exclusivamente de las fuentes de la respuesta.
    const contacts = new Map((data.links || []).map((l) => [l.url.replace(/^mailto:/, ''), l]))
    for (const link of data.links || []) {
      if (/^https:\/\/zaguan\.unizar\.es\/record\/\d+$/.test(link.url))
        contacts.set(link.label.replace(/ · Zaguán$/, ''), link)
    }
    const literales = [...contacts.keys()]
      .filter((text) => text && data.answer.includes(text))
      .map((text) => text.replace(/[.*+?^$(){}|[\]\\]/g, '\\$&'))
    const parts = literales.length
      ? data.answer.split(new RegExp('(' + literales.join('|') + ')', 'g'))
      : [data.answer]
    body.replaceWith(
      ...parts.map((part) => {
        const link = contacts.get(part)
        if (!link || rendered.has(link.url)) return part
        rendered.add(link.url)
        const a = linkNode(link)
        a.textContent = part
        if (link.url.startsWith('https://zaguan.unizar.es/record/')) {
          a.title = 'Ver ficha pública en Zaguán'
          a.setAttribute('aria-label', link.label)
        }
        a.className = 'contact-inline'
        return a
      }),
    )
    for (const link of data.links || []) {
      if (rendered.has(link.url)) continue
      const a = linkNode(link)
      a.textContent = link.label + '\u00a0↗'
      answer.append(a)
    }
    if ((!response || response.ok) && !data.private) {
      memory = data.memory ?? null
      history = memory
        ? recentTurns(history, memory.keep, question, data.answer)
        : addTurn(newTopic ? [] : history, { question, answer: data.answer })
    }
    if (data.suggestions?.length) suggestions(data.suggestions)
  } catch {
    if (!controller.signal.aborted)
      answer.textContent = document.body.dataset.static
        ? 'No se pudo cargar la guía local. Revisa la conexión y vuelve a cargar la página.'
        : 'No se ha podido conectar con el asistente. Vuelve a intentarlo en unos instantes.'
  } finally {
    if (!controller.signal.aborted) {
      pending = null
      if (guidePanel) explore.disabled = false
      form.querySelector('button').disabled = false
      const target = answer.getBoundingClientRect().top - messages.getBoundingClientRect().top
      messages.scrollTop = messages.scrollTop + target - 10
    }
  }
}
