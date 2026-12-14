// Recorre el mismo servicio que el navegador, sin datos ni mensajes de visitantes.
// Para aislar la respuesta de Luna se ensaya el catálogo por separado.
import { writeFileSync } from 'node:fs'
import { chat } from '../../chat.js'
import { validarPeticion } from '../../peticion.js'
import { preguntas } from './casos.js'

const destino = process.argv[2]
if (!destino?.endsWith('.ndjson')) throw Error('Indica un archivo nuevo .ndjson')
const api = process.argv.includes('--luna')
const key = api ? process.env.OPENAI_API_KEY : ''
if (api && !key) throw Error('Falta la clave para la prueba con Luna')
const filas = []
for (let i = 0; i < preguntas.length; i += 3) {
  const lote = await Promise.all(
    preguntas.slice(i, i + 3).map(async (question) => {
      const entrada = validarPeticion(JSON.stringify({ question, history: [], memory: null }))
      const respuesta = await chat(entrada, key)
      if (respuesta.private && respuesta.memory) throw Error('Turno privado memorizado')
      const { answer, links, partial, local, private: privada, notice } = respuesta
      return {
        question,
        answer,
        links,
        local,
        private: privada,
        partial,
        notice,
        ...('origenes' in respuesta && { localizador: true }),
      }
    }),
  )
  filas.push(...lote)
}
writeFileSync(destino, filas.map((r) => JSON.stringify(r)).join('\n') + '\n', { flag: 'wx' })
console.log(
  destino,
  filas.length,
  'casos',
  filas.filter((r) => r.partial).length,
  'parciales',
  filas.filter((r) => r.local === false).length,
  'con Luna',
)
