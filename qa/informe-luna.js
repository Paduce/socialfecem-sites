import { readFileSync, writeFileSync } from 'node:fs'
import { sources } from '../knowledge.js'
import { urls } from './verificar-fuentes.js'

// Informe local. Reutiliza los textos repetidos, sin incluir registros de red.
export function informe(resultados, grupos, modos) {
  const ruta = (f) => new URL(f, import.meta.url)
  const textos = []
  const indice = new Map()
  const criterios = new Map(
    Object.values(grupos)
      .flat()
      .map((c) => [c.id, c]),
  )
  const filas = resultados.map((r) => {
    const caso = criterios.get(r.id)
    const fila = {
      id: r.id,
      grupo: r.group,
      origen: caso.source,
      preguntas: caso.questions,
      turno: r.turnos.at(-1),
    }
    for (const modo of modos) {
      const { answer, missing, refs } = r[modo]
      if (!indice.has(answer)) indice.set(answer, textos.push(answer) - 1)
      fila[modo] = { texto: indice.get(answer), faltan: missing, refs }
    }
    return fila
  })
  const enlaces = Object.fromEntries(
    Object.entries(sources).map(([id, [label, url]]) => [
      id,
      [label, urls[id] || new URL(url).href],
    ]),
  )
  const json = JSON.stringify({ filas, textos, enlaces }).replaceAll('<', '\\u003c')
  const html = readFileSync(ruta('plantilla-luna.html'), 'utf8').replace('<!--DATOS-->', () => json)
  if (/sk-proj-[\w-]{16,}|OPENAI_API_KEY|CONTENIDOS SOCIAL FECEM|\.docx\b/i.test(html) || html.includes('/Users/'))
    throw Error('Revisa el contenido del informe')
  writeFileSync(ruta('informe-luna.html'), html)
}
