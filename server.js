import { validarPeticion, maxBytes } from './peticion.js'
import { publicModules, guidePage } from './guia-estatica.js'
import { checkSources } from './fuentes.js'
import { createServer } from 'node:http'
import { readFileSync, readdirSync } from 'node:fs'
import { extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { chat } from './chat.js'

import pages from './routes.json' with { type: 'json' }
export const routes = new Map(Object.entries(pages))
const file = (path) => readFileSync(new URL(path, import.meta.url))
const page = (name) => file('pages/' + name + '.html').toString()
const types = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
}
const assets = new Map([['/intro.js', { type: types['.js'], body: file('intro.js') }]])
for (const dir of ['', 'media/', 'fonts/']) {
  for (const name of readdirSync(new URL('public/' + dir, import.meta.url))) {
    const type = types[extname(name)]
    if (type) assets.set('/' + dir + name, { type, body: file('public/' + dir + name) })
  }
}
export function render(name, title) {
  const back = name === 'home' ? '' : '<a class="back" href="/">← Volver a SocialFECEM</a>'
  return page('layout')
    .replace('{{title}}', title + ' · SocialFECEM | Universidad de Zaragoza')
    .replace('{{page}}', name)
    .replace('{{content}}', () => back + page(name))
}

const rates = new Map()
function limited(ip) {
  const now = Date.now()
  for (const [key, value] of rates) if (value.until < now) rates.delete(key)
  if (!rates.has(ip)) rates.set(ip, { until: now + 60000, count: 0 })
  return ++rates.get(ip).count > 24
}
async function readChat(req) {
  let bytes = 0
  const chunks = []
  for await (const chunk of req) {
    bytes += chunk.length
    if (bytes > maxBytes) throw new Error()
    chunks.push(chunk)
  }
  return validarPeticion(Buffer.concat(chunks).toString('utf8'))
}

export function createApp(apiKey, { guide = false } = {}) {
  const files = new Map(assets)
  if (guide) {
    for (const name of publicModules) files.set('/' + name, { type: types['.js'], body: file(name) })
  }
  return createServer(async (req, res) => {
    res.setHeader('X-Content-Type-Options', 'nosniff')
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; base-uri 'none'; frame-ancestors 'none'; object-src 'none'; frame-src https://www.youtube-nocookie.com; form-action 'self'",
    )
    const send = (code, type, body) => {
      res.writeHead(code, { 'Content-Type': type })
      res.end(body)
    }
    const json = (code, data) => send(code, 'application/json; charset=utf-8', JSON.stringify(data))
    const path = req.url.split('?')[0].replace(/\/$/, '') || '/'
    if (path === '/api/chat' && !guide) {
      res.setHeader('Cache-Control', 'no-store')
      if (req.method !== 'POST') return json(405, { answer: 'Usa POST.' })
      if (
        req.headers.origin &&
        !['http://', 'https://'].some((p) => req.headers.origin === p + req.headers.host)
      )
        return json(403, { answer: 'Origen no permitido.' })
      if (req.headers['content-type']?.split(';')[0].trim().toLowerCase() !== 'application/json')
        return json(415, { answer: 'Se necesita JSON.' })
      if (limited(req.socket.remoteAddress))
        return json(429, { answer: 'Espera un minuto antes de volver a preguntar.' })
      let data
      try {
        data = await readChat(req)
      } catch {
        return json(400, { answer: 'Revisa la pregunta y su longitud.' })
      }
      try {
        return json(200, await chat(data, apiKey, checkSources))
      } catch {
        return json(503, { answer: 'El asistente no está disponible. Inténtalo de nuevo.' })
      }
    }
    if (!['GET', 'HEAD'].includes(req.method)) return send(405, 'text/plain', 'Método no válido')
    if (routes.has(path)) {
      const html = render(...routes.get(path))
      return send(200, 'text/html; charset=utf-8', guide ? guidePage(html) : html)
    }
    if (files.has(path)) {
      const { type, body } = files.get(path)
      return send(200, type, body)
    }
    send(404, 'text/html; charset=utf-8', '<h1>Página no encontrada</h1><a href="/">Volver a SocialFECEM</a>')
  })
}
if (fileURLToPath(import.meta.url) === process.argv[1]) {
  const guide = process.argv.includes('--guia')
  const port = Number(process.env.PORT || (guide ? 3001 : 3000))
  createApp(guide ? undefined : process.env.OPENAI_API_KEY, { guide }).listen(port, '127.0.0.1', () =>
    console.log('SocialFECEM en http://127.0.0.1:' + port + (guide ? '/#guia' : '/')),
  )
}
