import { originales } from '../luna-evidencia-2026-12-12/muestras.mjs'
import { addTurn } from '../../intro.js'
import { writeFileSync } from 'node:fs'
const origin = 'https://socialfecem-demo.pducec.chatgpt.site'
const ids = ['J09', 'K05', 'L05', 'K09', 'B03']
const datos = await Promise.all(
  ids.map(async (id) => {
    const history = [],
      turnos = []
    for (const question of originales.find((c) => c.id === id).q) {
      const res = await fetch(origin + '/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Origin: origin },
        body: JSON.stringify({ question, history }),
        signal: AbortSignal.timeout(100000),
      })
      if (!res.ok) throw Error(id + ' HTTP ' + res.status)
      const r = await res.json()
      turnos.push({ question, ...r })
      if (!r.private) history.push({ question, answer: r.answer })
    }
    return { id, turnos }
  }),
)
writeFileSync(new URL('publica.json', import.meta.url), JSON.stringify(datos, null, 2) + '\n', { flag: 'wx' })
for (const { id, turnos } of datos) console.log(id, turnos.at(-1).answer, turnos.at(-1).notice || '')
