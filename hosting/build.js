// Solo importa la lista de recursos públicos y los módulos del servidor.
import { build } from 'esbuild'
import { routes, render } from '../server.js'
import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const dir = join(mkdtempSync(join(tmpdir(), 'sf-public-')), 'web')
execFileSync(process.execPath, ['build-static.js', dir])
const pages = Object.fromEntries(Array.from(routes, ([url, args]) => [url, render(...args)]))
const types = {
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.txt': 'text/plain',
  '.woff2': 'font/woff2',
  '.webp': 'image/webp',
}
const files = {}
for (const name of readdirSync(dir, { recursive: true })) {
  const type = types[extname(name)]
  if (!type) continue
  const binary = type.startsWith('font/') || type.startsWith('image/')
  files['/' + name] = [type, binary, readFileSync(join(dir, name), binary ? 'base64' : 'utf8')]
}
const result = await build({
  entryPoints: ['hosting/worker.js'],
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: 'es2022',
  write: false,
  minify: true,
  legalComments: 'none',
  plugins: [
    {
      name: 'socialfecem',
      setup(b) {
        b.onResolve({ filter: /^publicacion$/ }, () => ({ path: 'publicacion', namespace: 'local' }))
        b.onLoad({ filter: /.*/, namespace: 'local' }, () => ({
          loader: 'json',
          contents: JSON.stringify({ pages, files }),
        }))
        b.onLoad({ filter: /\/luna\/(generar|selector)\.js$/ }, ({ path }) => {
          const source = readFileSync(path, 'utf8')
          return {
            contents: source
              .replace("import { readFileSync } from 'node:fs'", '')
              .replace("readFileSync(new URL('../prompt-v3.md', import.meta.url), 'utf8')", () =>
                JSON.stringify(readFileSync('prompt-v3.md', 'utf8')),
              ),
          }
        })
      },
    },
  ],
})
const code = result.outputFiles[0].text
if (/sk-proj-[\w-]{15,}|CONTENIDOS SOCIAL FECEM|\.docx\b|readFileSync|\/Users\/pduce\//i.test(code))
  throw Error('Revisar paquete')
writeFileSync('sites/socialfecem-demo/worker/index.js', code)
console.log(Object.keys(pages).length, 'páginas,', Object.keys(files).length, 'recursos públicos')
