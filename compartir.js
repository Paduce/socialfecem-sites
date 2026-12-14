// Comparte solo la instancia que acaba de abrirse en un puerto privado libre.
import { spawn } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { once } from 'node:events'
import { createInterface } from 'node:readline'
import { fileURLToPath } from 'node:url'
import { createApp } from './server.js'

const binary = fileURLToPath(new URL('./.local-tools/cloudflared', import.meta.url))
const linkFile = new URL('./.demo-url', import.meta.url)
const server = createApp(process.env.OPENAI_API_KEY)
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const local = 'http://127.0.0.1:' + server.address().port
console.log('SocialFECEM en ' + local)
console.log('Se abrirá un enlace temporal de acceso público.')
if (process.env.OPENAI_API_KEY) console.log('Las consultas a Luna pueden consumir saldo de la API.')
else console.log('Sin clave. Solo estará disponible la guía local.')
console.log('Mantén esta ventana abierta. Pulsa Control + C para dejar de compartir.\n')

const tunnel = spawn(existsSync(binary) ? binary : 'cloudflared', [
  'tunnel', '--no-autoupdate', '--protocol', 'http2', '--url', local, '--loglevel', 'info',
], { env: { PATH: process.env.PATH, HOME: process.env.HOME }, stdio: ['ignore', 'pipe', 'pipe'] })
let url
let stopping = false
const timeout = setTimeout(() => {
  console.error('Cloudflare no ha asignado una URL. Comprueba la conexión e inténtalo de nuevo.')
  process.exitCode = 1
  stop()
}, 60000)
function stop() {
  if (stopping) return
  stopping = true
  clearTimeout(timeout)
  tunnel.kill('SIGTERM')
  server.close()
  server.closeAllConnections()
  if (url && existsSync(linkFile) && readFileSync(linkFile, 'utf8').trim() === url) unlinkSync(linkFile)
}
for (const signal of ['SIGINT', 'SIGTERM', 'SIGHUP']) process.on(signal, stop)
tunnel.on('error', (error) => {
  console.error(error.code === 'ENOENT' ? 'Necesitas cloudflared para compartir la demo.' : error.message)
  process.exitCode = 1
  stop()
})
tunnel.on('exit', (code) => {
  if (!stopping) {
    console.error('El túnel se ha detenido. Vuelve a abrir Compartir.command para generar otro enlace.')
    process.exitCode = code || 1
    stop()
  }
})
for (const input of [tunnel.stdout, tunnel.stderr]) {
  createInterface({ input }).on('line', (line) => {
    const assigned = line.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com\b/i)?.[0]
    if (!assigned || assigned === url || stopping) return
    clearTimeout(timeout)
    url = assigned
    writeFileSync(linkFile, url + '\n', { mode: 0o600 })
    console.log('Enlace para compartir (puede tardar unos segundos en responder)\n' + url + '\n')
  })
}
