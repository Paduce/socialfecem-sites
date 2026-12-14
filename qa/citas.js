// Solo reproduce la selección de enlaces. No evalúa de nuevo el texto de Luna.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { localChat } from '../faq.js'
import { addTurn } from '../intro.js'
import { recuperar, ids } from '../luna/evidencia.js'
import { citar } from '../luna/verificar.js'
import { webProyecto } from '../knowledge.js'

const muestra = new URL('./luna-evidencia-2026-12-12/nuevo.ndjson', import.meta.url)
const casos = readFileSync(muestra, 'utf8')
  .trim()
  .split('\n')
  .map((line) => JSON.parse(line))
const documentos = new Map(recuperar({ documentos: ids, consultas: [], horas: [] }, '').map((d) => [d.id, d]))
const contar = (links = []) => ({
  portada: +links.some((l) => l.url === webProyecto),
  circulares: +links.some((l) => l.url.startsWith('/') || l.url.startsWith(webProyecto)),
  conFuenteExterna: +links.some((l) => l.url.startsWith('https://') && !l.url.startsWith(webProyecto)),
})
const filas = []
for (const caso of casos) {
  let history = []
  for (const t of caso.turnos) {
    const data = t.citados?.length
      ? citar(
          t.respuesta,
          t.citados.map((id) => documentos.get(id)),
          t.consulta,
        ).output
      : localChat({ question: t.consulta, history })
    if (!t.privada) history = addTurn(history, { question: t.consulta, answer: t.respuesta })
    filas.push({ antes: contar(t.enlaces), despues: contar(data.links) })
  }
}
for (const modo of ['antes', 'despues']) {
  const suma = (k) => filas.filter((f) => f[modo][k]).length
  console.log(modo, {
    turnos: filas.length,
    portada: suma('portada'),
    circulares: suma('circulares'),
    conFuenteExterna: suma('conFuenteExterna'),
  })
}
assert.ok(filas.every((f) => !f.despues.circulares))
