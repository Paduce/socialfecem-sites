import { appendFileSync, writeFileSync } from 'node:fs'
import { chat } from '../../chat.js'
import { recentTurns } from '../../intro.js'
import { casos, simulaciones, variantes, sigma, continuidad } from './casos.js'

const [destino, ...solo] = process.argv.slice(2)
const local = solo.includes('--local')
if (!destino || (!process.env.OPENAI_API_KEY && !local))
  throw new Error('Indica un archivo nuevo y configura la clave o usa --local')
const pendientes = [
  ...casos,
  ...(solo.includes('--continuidad') ? continuidad : []),
  ...(solo.includes('--simular') ? simulaciones : []),
  ...(solo.includes('--variantes') ? [...variantes, ...sigma] : []),
].filter(([id]) => !solo.some((s) => !s.startsWith('--')) || solo.includes(id))
if (!pendientes.length) throw new Error('Sin escenarios')
writeFileSync(destino, '', { flag: 'wx' })
async function probar() {
  while (pendientes.length) {
    const [id, dia, ...preguntas] = pendientes.shift()
    let history = [],
      memory = null
    for (const [turno, question] of preguntas.entries()) {
      const inicio = Date.now()
      const traza = {}
      const r = await chat(
        { question, history, memory },
        local ? '' : process.env.OPENAI_API_KEY,
        undefined,
        (datos) => Object.assign(traza, datos),
        new Date(dia + 'T12:00Z'),
      )
      const caso = {
        id,
        turno,
        dia,
        question,
        answer: r.answer,
        links: r.links?.map((l) => l.url),
        motor: r.private ? 'privado' : r.local ? 'local' : 'Luna',
        revision: traza.revision,
        fallo: traza.fallo,
        citados: traza.citados,
        ms: Date.now() - inicio,
      }
      console.log(id, turno, caso.motor, caso.revision || '', caso.fallo || '')
      appendFileSync(destino, JSON.stringify(caso) + '\n')
      if (r.private) break
      memory = r.memory
      history = recentTurns(history, memory?.keep ?? history.length, question, r.answer)
    }
  }
}
await Promise.all(Array.from({ length: local ? 1 : 3 }, probar))
