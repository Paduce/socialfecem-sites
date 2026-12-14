// Única lista de módulos que pueden salir del proyecto. La misma guía
// funciona con "npm run guia" y en las 17 páginas exportadas.
export const publicModules = [
  'faq.js',
  'knowledge.js',
  'intro.js',
  'guia/panel.js',
  'guia/fechas.js',
  'guia/calendario.js',
  'guia/index.js',
  'guia/planes.js',
  'guia/continuaciones.js',
  'guia/conversacion.js',
  'guia/contexto.js',
  'guia/ejemplos.js',
  'guia/zaguan.js',
  'guia/privacidad.js',
  'guia/folleto.js',
  'guia/registro.js',
  'guia/documentacion.js',
  'guia/consulta-documental.js',
  'guia/propuestas.js',
  'guia/rutas-proyecto.js',
  'guia/guias-docentes.js',
  'guia/rutas-academicas.js',
  'guia/rutas-practicas.js',
  'guia/contenido.js',
]
export function guidePage(html) {
  return html
    .replace('<body>', '<body data-static="true">')
    .replace('<small>Asistente virtual</small>', '<small>Guía local · 13 dic 2026</small>')
    .replace(
      '<button title="Nueva conversación"',
      `<button id="explore" type="button" aria-controls="guideTopics" aria-expanded="false">Preguntas</button>
<button title="Nueva conversación"`,
    )
    .replace(
      '<form id="ask">',
      `<section id="guideTopics" aria-label="Preguntas por tema" hidden>
<div class="guideSearch">
<label for="questionFilter">Preguntas por tema</label>
<input id="questionFilter" type="search" placeholder="Buscar por tema o palabra…" autocomplete="off" maxlength="100">
</div>
<p class="guideHint" role="status" aria-live="polite">Elige una pregunta para empezar un tema nuevo.</p>\n<div id="guideGroups"></div>
</section>
<form id="ask">`,
    )
    .replace(
      'IA de OpenAI · No incluyas datos personales.',
      'Guía local · Las consultas se quedan en tu navegador.',
    )
}
