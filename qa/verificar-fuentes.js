// Revisión manual de una publicación, nunca durante una conversación.
// Solo prueba URLs institucionales fijas. No accede a documentos o consultas del usuario.
import { pathToFileURL } from 'node:url'
import { sources } from '../knowledge.js'
export { indicadores } from '../fuentes.js'
import { indicadores, compareSource } from '../fuentes.js'
import rutas from '../routes.json' with { type: 'json' }

// Estructuras del curso 2026-27 consultadas desde las páginas de cada titulación.
export const tablas = {
  telematica:
    'https://fecem.unizar.es/sites/fecem/files/users/academico/tfg/modif_instruc_2023_defens-telematica_tfg_tfm_report.pdf',
  curso696:
    'https://fecem.unizar.es/sites/fecem/files/users/titulaciones/Codigos_asignaturas/696_codigos_asignaturas_ade_26_27-1_0.pdf',
  curso448:
    'https://fecem.unizar.es/sites/fecem/files/users/titulaciones/Codigos_asignaturas/codigos_asignaturas_ade_26_27.pdf',
  curso692:
    'https://fecem.unizar.es/sites/fecem/files/users/titulaciones/Codigos_asignaturas/692_codigos_asignaturas_eco_26_27_0.pdf',
  curso417:
    'https://fecem.unizar.es/sites/fecem/files/users/titulaciones/Codigos_asignaturas/codigos_asignaturas_eco_26-27.pdf',
  curso678:
    'https://fecem.unizar.es/sites/fecem/files/users/titulaciones/Codigos_asignaturas/cod_asig_678_fico_2026-27.pdf',
  curso449:
    'https://fecem.unizar.es/sites/fecem/files/users/titulaciones/Codigos_asignaturas/cod_asig_449_fico_2026-27.pdf',
  curso697:
    'https://fecem.unizar.es/sites/fecem/files/users/titulaciones/International%20Business/_697_codigos_asignaturas_international_business_26_27.pdf',
  curso679:
    'https://fecem.unizar.es/sites/fecem/files/users/titulaciones/Codigos_asignaturas/cod_asig_679_mim_2026-27.pdf',
  curso450:
    'https://fecem.unizar.es/sites/fecem/files/users/titulaciones/Codigos_asignaturas/cod_asig_450_mim_2026-27.pdf',
}

// El domicilio web y los correos son datos de contacto, no fuentes.
export const urls = {
  ...Object.fromEntries(
    Object.entries(sources)
      .filter(([, [, url]]) => !url.startsWith('mailto:'))
      .map(([key, [, url]]) => [key, new URL(url).href]),
  ),
  ...tablas,
}

export async function verificar(request = fetch, solo) {
  const resultados = []
  const pages = Object.entries(urls).filter(([key]) => !solo || solo.includes(key))
  if (!pages.length) throw Error('No hay fuentes para revisar')
  // Consultar el catálogo de guías de una en una. No confundir una pantalla
  // transitoria de error de SIA con una modificación de la guía docente.
  const sia = pages.filter(([, href]) => new URL(href).hostname === 'sia.unizar.es')
  const rest = pages.filter(([, href]) => new URL(href).hostname !== 'sia.unizar.es')
  async function worker(queue) {
    while (queue.length) {
      const [id, href] = queue.shift()
      const regla = indicadores[id]
      if (!regla) throw Error('Falta un criterio para ' + id)
      let estado = await compareSource(new URL(href), regla, request, 16000)
      if (estado === 'inaccesible') estado = await compareSource(new URL(href), regla, request, 25000)
      const ok = ['misma versión', 'referencias coincidentes'].includes(estado)
      resultados.push({ id, href, estado, ok })
    }
  }
  await Promise.all([worker(sia), worker(rest), worker(rest)])
  return resultados.sort((a, b) => a.id.localeCompare(b.id))
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  for (const [, url] of Object.values(sources)) {
    if (url.startsWith('/') && !Object.hasOwn(rutas, url.replace(/\/$/, '')))
      throw Error('Ruta local desconocida ' + url)
  }
  const resultados = await verificar(
    fetch,
    process.argv
      .find((s) => s.startsWith('--solo='))
      ?.slice(7)
      .split(','),
  )
  for (const { id, href, estado, ok } of resultados) {
    if (!ok || process.argv.includes('--detalle')) console.log(id, estado, href)
    if (!ok) process.exitCode = 1
  }
  const pdfs = resultados.filter(({ id }) => typeof indicadores[id] === 'string').length
  console.log(
    resultados.filter((r) => r.ok).length,
    'de',
    resultados.length,
    'comprobaciones favorables.',
    pdfs,
    'PDF y',
    resultados.length - pdfs,
    'páginas.',
  )
}
