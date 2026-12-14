// Produce un árbol nuevo solo con recursos públicos. Nunca se copia la raíz del proyecto.
import { readFileSync, mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname, relative } from 'node:path'
import { routes, render } from './server.js'
import { publicModules, guidePage } from './guia-estatica.js'

const destination = process.argv[2] || 'dist'
if (existsSync(destination)) throw new Error('Elige una carpeta nueva para evitar publicar ficheros ajenos.')
const media = new Set([
  'fonts/nunito.woff2',
  'fonts/manrope.woff2',
  'fonts/nunito.txt',
  'fonts/manrope.txt',
  'app.js',
  'style.css',
])
function save(name, data) {
  if (
    typeof data === 'string' &&
    /sk-proj-[\w-]{15,}|OPENAI_API_KEY|CONTENIDOS SOCIAL FECEM|wp-comments-post|\.docx\b/i.test(data)
  )
    throw new Error('Revisar ' + name)
  const path = join(destination, name)
  mkdirSync(dirname(path), { recursive: true })
  writeFileSync(path, data)
}
for (const [route, config] of routes) {
  const dir = route.slice(1)
  const prefix = relative(dir || '.', '.') || '.'
  const html = guidePage(render(...config)).replace(/(href|src)="\/([^"]*)"/g, (_, attr, file) => {
    if (file.startsWith('media/')) media.add(file)
    return attr + '="' + prefix + '/' + file + '"'
  })
  save(join(dir, 'index.html'), html)
}
for (const name of media) {
  if (!/^(media\/[0-9a-f]+\.webp|fonts\/(nunito|manrope)\.(woff2|txt)|app\.js|style\.css)$/.test(name))
    throw new Error(name)
  save(name, readFileSync('public/' + name, /\.(woff2|webp)$/.test(name) ? null : 'utf8'))
}
for (const name of publicModules) save(name, readFileSync(name, 'utf8'))
save('.nojekyll', '')
console.log(routes.size, 'páginas exportadas en', destination)
