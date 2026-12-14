import { pages, files } from 'publicacion'
import { guidePage } from '../guia-estatica.js'
import { chat } from '../chat.js'
import { sourceChecker } from '../fuentes.js'
import { validarPeticion, maxBytes } from '../peticion.js'

const headers = {
  'X-Content-Type-Options': 'nosniff',
  'X-Robots-Tag': 'noindex, nofollow',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Content-Security-Policy':
    "default-src 'self'; base-uri 'none'; object-src 'none'; frame-src https://www.youtube-nocookie.com; form-action 'self'",
  'Cache-Control': 'no-store',
}
const comprobarFuentes = sourceChecker((url, opts) => fetch(url.href, opts))
const rates = new Map()
let minute = 0
async function consulta(req, key) {
  const error = (status, answer) => Response.json({ answer }, { status, headers })
  if (!key) return error(503, 'Recarga la página para usar la guía local.')
  if (req.method !== 'POST') return error(405, 'Usa POST.')
  if (req.headers.get('Origin') !== new URL(req.url).origin) return error(403, 'Origen no válido.')
  if (!/^application\/json(?:;|$)/i.test(req.headers.get('Content-Type') || ''))
    return error(415, 'Se necesita JSON.')
  const now = Math.floor(Date.now() / 60000)
  if (now !== minute) {
    rates.clear()
    minute = now
  }
  const ip = req.headers.get('CF-Connecting-IP') || 'anon'
  const count = rates.get(ip) || 0
  if (count >= 12 || rates.size >= 1000) return error(429, 'Espera un minuto antes de volver a preguntar.')
  rates.set(ip, count + 1)
  let data
  try {
    let bytes = 0
    const chunks = []
    for await (const chunk of req.body) {
      bytes += chunk.byteLength
      if (bytes > maxBytes) throw Error()
      chunks.push(chunk)
    }
    data = validarPeticion(await new Blob(chunks).text())
  } catch {
    return error(400, 'Revisa la pregunta y su longitud.')
  }
  try {
    return Response.json(await chat(data, key, comprobarFuentes), { headers })
  } catch {
    return error(503, 'El asistente no está disponible.')
  }
}
export default {
  async fetch(req, env) {
    const path = new URL(req.url).pathname.replace(/\/$/, '') || '/'
    const key = env.LUNA_ENABLED === '1' && env.OPENAI_API_KEY
    if (path === '/api/chat') return consulta(req, key)
    const send = (status, type, body, cache = 'no-store') =>
      new Response(req.method === 'HEAD' ? null : body, {
        status,
        headers: { ...headers, 'Content-Type': type, 'Cache-Control': cache },
      })
    if (!['GET', 'HEAD'].includes(req.method)) return send(405, 'text/plain', 'Método no permitido')
    if (Object.hasOwn(pages, path))
      return send(200, 'text/html; charset=utf-8', key ? pages[path] : guidePage(pages[path]))
    if (Object.hasOwn(files, path)) {
      const [type, binary, data] = files[path]
      return send(
        200,
        type,
        binary ? Uint8Array.from(atob(data), (c) => c.charCodeAt(0)) : data,
        'public, max-age=0, must-revalidate',
      )
    }
    return send(404, 'text/plain; charset=utf-8', 'Página no encontrada')
  },
}
