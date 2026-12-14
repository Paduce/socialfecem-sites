// Controles locales del informe. Sin navegación de red ni persistencia de consultas.
const elemento = (id) => document.getElementById(id)
const normal = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim()
const selector = elemento('serie')
const resultado = elemento('resultado')
const texto = elemento('consulta')
const filas = [...document.querySelectorAll('.caso')].map((el) => [el, normal(el.textContent)])
function filtrar() {
  const termino = normal(texto.value)
  let total = 0
  for (const [el, contenido] of filas) {
    el.hidden = Boolean(
      (selector.value && selector.value !== el.dataset.grupo) ||
      (resultado.value && el.dataset[resultado.value] !== 'true') ||
      !contenido.includes(termino),
    )
    if (!el.hidden) total++
  }
  elemento('cuenta').textContent = total
    ? total + ' de ' + filas.length + ' preguntas'
    : 'No hay coincidencias. Prueba con otra palabra o limpia los filtros.'
}
function limpiar() {
  selector.value = resultado.value = texto.value = ''
  filtrar()
}
function irAlCaso() {
  const id = location.hash.substring(1)
  if (!/^[GHPR]\d\d$/.test(id)) return
  const d = elemento(id)
  if (!d) return
  if (d.hidden) limpiar()
  d.open = true
  d.scrollIntoView({ block: 'start' })
}
texto.addEventListener('input', filtrar)
for (const s of [selector, resultado]) s.addEventListener('change', filtrar)
elemento('limpiar').addEventListener('click', () => {
  limpiar()
  texto.focus()
})
window.addEventListener('hashchange', irAlCaso)
document.querySelector('.salto').addEventListener('click', () => {
  if (location.hash === '#G01') irAlCaso()
})
filtrar()
irAlCaso()
