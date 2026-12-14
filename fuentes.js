// Solo se consulta una lista fija de páginas institucionales. No se reenvía ninguna
// consulta, identificador ni cabecera del visitante. El HTML nunca llega al modelo.
import { obras } from './guia/zaguan.js'
import { sources } from './knowledge.js'
import { normalize } from './intro.js'

// Indicadores de cambio, no una garantía de vigencia de cada frase de la página.
export const checks = {
  reglamento: ['socialfecem@unizar.es', 'indicadores', 'cc3', 'comite academico'],
  estudiantes: [
    'universa@unizar.es',
    'entrar en sigma',
    '15 al 20 y del 30 al 5',
    '100 h y 500 h',
    '90 creditos',
    '7 a 15 ects',
    '6 meses',
    '8 meses',
    'csic',
    '4 meses',
  ],
  entidades: ['acceso empresa', 'una semana antes', '21 y 6', 'universa@unizar.es'],
  titulados: ['plan enlazar', 'inaem', 'arraigo'],
  inaem: ['350 horas', '12 meses anteriores', '35 horas semanales', 'voluntario'],
  enlazar: ['25 anos', '30 anos', 'menos de tres meses', '3 a 9 meses', '80% del iprem'],
  jovenes: ['garantia juvenil', 'superior a tres meses'],
  arraigo: ['arraigo', '6 de julio de 2026'],
  facultad: ['no dara lugar a ningun reconocimiento de creditos', 'practicas externas curriculares'],
  set: ['suplemento europeo al titulo', 'extracurriculares'],
  ...Object.fromEntries(
    Object.entries(obras).map(([k, { codigo, titulo }]) => [
      k,
      [normalize(codigo), normalize(titulo).split(/[:"]/)[0].trim()],
    ]),
  ),
  tfg: ['trabajos fin de grado'],
  // Versiones públicas revisadas el 12 de diciembre de 2026.
  proceso: '06f7cc6e2a7bbc47f89d5f7e9aa9b2dacb2ce0337b8a45dd3bfffbfa36e0aecd',
  normativa: 'cc374c0d0ee1469cc554ef276500a492b11c949a584b5c1fa3ffc493e9375b02',
  tutores: '419c9c4d1794b5909ebc5bd1d8b9f4565651d9346fd8f8aca780f3110cece6ad',
  extractosAps: 'd88d747110d2822828307bb5bebd8298855247fa2839011bd4ad3e65763fd30f',
  tfepe: '566c7b9413d3f100a6b5fad0c82addc9d91032079147f82ce4e2a73b0eed9816',
  cuestionario: 'f49eb46950791e2a63c79b1c39aa78a9f78355f7299227a8231c0336bc21addc',
}
export const indicadores = {
  ...checks,
  // Revisión de calendarios del 13 de diciembre de 2026.
  calendarioUZ: ['curso academico 2026-2027', 'modelo sucesivo', 'facultad de economia y empresa (zaragoza)'],
  matriculaUZ: [
    '16 al 24 de julio de 2026',
    '28 de enero al 15 de febrero de 2027 (centros con calendario sucesivo',
  ],
  acuerdo2627: '120f0e4c0d641bacbb5eeec54e7346d63522462d7bc024de4ddc5d38b75781e3',
  centro2627: 'ef27c65037ed0a0c47766f82ed90fc0f1a6828d296ce4c5be72c5b920783f568',
  acuerdo2526: '537925bc2cb9d82386097abc6dfe5fc3d3477b3e6c53acb72c766dbe2bf7bb35',
  tfg2526: [
    '13 de febrero de 2026',
    '2 al 10 de febrero',
    '28 de mayo al 2 de junio',
    '1 al 4 de septiembre',
    '17 de febrero',
    '9 de junio',
    '11 de septiembre',
    '20 de febrero',
    '15 de junio',
    '15 de septiembre',
    '2 al 3 de marzo',
    '23 al 24 de junio',
    '22 al 23 de septiembre',
  ],
  gestionPracticas: ['50€ mas iva', 'exceptuando las curriculares', 'matriculado en la asignatura'],
  preciosUniversa: ['660 universa', 'precios publicos pendientes actualizar curso 25-26'],
  exencionesUniversa: '859f5a4b6d264357f89d9da07ea2d094786a449c4991fafe76469ff3519b75dc',
  entidades: [
    ...checks.entidades,
    'no mas de 500 horas en la misma empresa',
    'no entran en este computo ni las practicas curriculares',
    'no se cobraran los anexos',
    'errores no atribuibles a la entidad',
  ],
  telematica: 'a31d5582037fe515a25fc4e1b99330ab2df9bbe7b8a35369f87b8628f32aeab0',
  biblioteca: [
    'modelo portada trabajo fin de grado',
    'modelo portada trabajo fin de master',
    'modelos latex',
    'deposita.unizar.es',
  ],
  cein: [
    'declaracion responsable',
    'trabajos academicos',
    'test de privacidad',
    'regtel',
    'firmado por el/la tutor/a',
  ],
  guiaADE: [
    '2026/27',
    '27331',
    '40% de la calificacion',
    '30% de la calificacion',
    '15 dias antes de la fecha prevista de deposito',
  ],
  guiaECO: [
    '2026/27',
    '27431',
    'memoria o proyecto en forma escrita en castellano',
    '40% de la calificacion',
    '30% de la calificacion',
    '15 dias lectivos antes del comienzo del plazo',
  ],
  guiaFICO: [
    '2026/27',
    '27531',
    '40% de la calificacion',
    '30% de la calificacion',
    '15 dias lectivos antes del comienzo del plazo',
  ],
  guiaMIM: [
    '2026/27',
    '27632',
    '40% de la calificacion',
    '30% de la calificacion',
    '15 dias lectivos antes del comienzo del plazo',
  ],
  guiaDADE: [
    '2026/27',
    '30650',
    '40% de la calificacion',
    '30% de la calificacion',
    '15 dias lectivos antes del comienzo del plazo',
  ],
  guiaDer: ['2026/27', '30526', 'diez minutos', '3,5/7', '1,5/3', '70%', '30%'],
  universa: ['universa', 'nuss'],
  planADE: ['plan 696', 'plan 448', '2026-2027'],
  planECO: ['plan 692', 'plan 417', '2026-2027'],
  planFICO: ['plan 678', 'plan 449', '2026-2027'],
  planMIM: ['plan 679', 'plan 450', '2026-2027'],
  planIB: ['international business', 'plan 697', '2026/2027'],
  planDADE: ['derecho', 'plan 432'],
  curso432: ['plan 432', '30525', 'practicum', '7,0', '30526', '30650', 'trabajo fin de grado', '6,0'],
  curso710: [
    'plan 710',
    '30687',
    'practicum',
    'no implantada',
    '6,0',
    '30558',
    '30686',
    'trabajo fin de grado',
  ],
  reconocimientos: ['reconocimiento de creditos', 'curso 2026-2027'],
  nuss: ['identidad', 'otros datos', 'registro electronico', 'informe de acreditacion'],
  modelos: ['modelo1', 'modelo 2', 'seguridad social', 'no remuneradas'],
  documento: ['hace constar', 'practica extracurricular', 'anexo firmado', 'cuestionario del tutor'],
  unidad: [
    'responsable de la solicitud',
    'practicas',
    'circuitofirmas',
    'minimo 100 horas por practica',
    '20 horas a la semana',
    '35 h. semana',
  ],
  tfgCentro: ['trabajo fin de grado', 'normativa para la elaboracion', '2026-2027'],
  tfgCurso: [
    '22 de febrero de 2027',
    '7 dias lectivos',
    '15 al 23 de febrero',
    '2 de marzo',
    '9 al 15 de junio',
    '22 de junio',
    '19 al 23 de julio',
    '1 al 7 de septiembre',
    '8 de marzo',
    '25 de junio',
    '13 de septiembre',
    '17 y 18 de marzo',
    '5 y 6 de julio',
    '23 y 24 de septiembre',
    '12 creditos ects',
    'grupo de administracion y direccion de empresas en ingles',
    'b1',
    'deposita',
  ],
  tfgFormato: ['directrices sobre la estructura y el formato del tfg', 'trabajo fin de grado'],
  tfgA: ['convocatoria anticipada', '18 de mayo', '26-27'],
  docentes: ['directorio', 'universidad de zaragoza'],
  ideas: ['los proyectos incluyen', 'planes de comunicacion'],
  podcast: ['podcast', 'colaboraciones transversales'],
  premios: ['premio al tfg', 'sobrarbe'],
  participar: ['socialfecem', 'trabajos fin de grado', 'asignaturas'],
  contacto: ['socialfecem', 'entidades sociales', 'universa'],
  aula: ['social fecem', 'servicio de aps'],
  altaEntidad: '08b2189d19bbd6275ebe69becae1d4a0332c20a9c74d759d1987f9428c72900f',
  anexo: '68877ccba3bf4eb4e0d156befd29d901ec42a1a3ed2127fa4ac11479e81793b0',
  calificar: 'b284a537fc621e2de8aa8751c8a63c0924d9e6ee2558016791d97b32e2158f84',
  cce1: '26a4705a265ada0daf81a3dac588ee6c3fc3bdd0699b302c1669f87625ba701f',
  cce2: 'e7ae98c5b7931349def574b25a798bd6b9d44041e3a8194b9a41a0be700b9331',
  curso417: '513622ac48e272ffbe200d098def2a4cdf65d995d6ac23e9e80be614abb22303',
  curso448: 'f027750b2e7d3cea688d95502a2a146be4f672643285b9e13828d8b57f783c60',
  curso449: '0b82ff51d67498c3f8a52f89bc4a1eb9b2f34383276acfbe023357a3e3e76274',
  curso450: '190081248f4fdc064f5a225050095b17768195e077349825249d82ae03adee3b',
  curso678: '1a388b2643a4b2c1ac8a7b2714c6bafa434ca7908e36b81f9186576a6be828f5',
  curso679: 'f2b77ad3133682b8e315287466c4f230a73d8e730ab0e8e531efb11659407cf9',
  curso692: 'cb71ba715adc8a4cecfa3905af73dfc6e7e4bbc8e9da2c97506d0baa0048d10f',
  curso696: '48ad0f34ad3fb878d3414af5528d10e0015c5709aa1de24f83e5c53ac626baea',
  curso697: '12de9c9222b37c2c5234dddc1f09a1f37034fef483222ef8daee72fce26da41b',
  empresaEval: '1560d01b78e0fc18741ed0b094b294733dc9f5cc630a20d8f03ced08eb7600e3',
  estudianteCV: '7b08981ec892d6c8741a6dfc5a68694fdf167d5dd55bcd75151b30e173c41c86',
  evaluarTutor: '468c1aa789cd609ae01fe558ab591e20264f2be00c716325bd6a30cb0a542ef0',
  guion: 'f2a96891e2e44761fdef2513afa447733a65dc998c155916d814cc83c286a983',
  ofertaCV: '492a92c5a2b90feab14fd3fa4067629cecddc6146f437581858ffa3a45c6898f',
  renuncia: '08a758adf9cc8e9ce49b35244849a11d1800329fb3d2ca634d4a3b27ca3a1a9b',
  tfgNorma: '976d8e4f5b1aac9ea84cc02f7b76204a7da9a0690ffce0e13bdf412889da2a43',
}

const alias = new Map([
  ['equipo', 'reglamento'],
  ['practicas', 'estudiantes'],
])
export async function compareSource(url, rule, request, timeout = 4500) {
  try {
    if (url.protocol !== 'https:' || !/(?:^|\.)(?:unizar\.es|aragon\.es)$/.test(url.hostname))
      return 'no comprobada'
    const response = await request(url, {
      redirect: 'manual',
      headers: { 'Accept-Language': 'es-ES,es;q=0.9' },
      signal: AbortSignal.timeout(timeout),
    })
    if (
      [401, 403, 404, 410].includes(response.status) ||
      (response.status >= 300 &&
        response.status < 400 &&
        /login|sso|identifica|saml|cas\/|autentic/i.test(response.headers?.get('location') || ''))
    )
      return 'sin acceso público'
    if (!response.ok || !response.body) return 'inaccesible'
    let size = 0
    const parts = []
    for await (const chunk of response.body) {
      size += chunk.length
      if (size > 3_000_000) return 'no comprobada'
      parts.push(chunk)
    }
    const body = new Blob(parts)
    if (typeof rule === 'string') {
      const hash = await crypto.subtle.digest('SHA-256', await body.arrayBuffer())
      const hex = Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('')
      return hex === rule ? 'misma versión' : 'cambio detectado'
    }
    const plain = normalize(
      (await body.text())
        .replace(/<(?:script|style)\b[^>]*>[\s\S]*?<\/(?:script|style)>/gi, ' ')
        .replace(/<[^>]*>|&nbsp;|&#160;/g, ' ')
        .replace(/&([aeiou])acute;|&([nu])(?:tilde|uml);/gi, (_, vocal, consonante) => vocal || consonante)
        .replace(/\s+/g, ' '),
    )
    if (/^(?:iniciar sesion|acceso restringido|identifiquese|login|authentication required)\b/.test(plain))
      return 'sin acceso público'
    // En ocasiones SIA devuelve la página de error de la aplicación con estado
    // HTTP 200. No se ha podido leer la guía. Un cambio de criterios es otra cosa.
    if (
      url.hostname === 'sia.unizar.es' &&
      /^error no controlado\b.*\berror en la aplicaci[oó�]n\b/.test(plain)
    )
      return 'inaccesible'
    return rule.every((text) => plain.includes(text)) ? 'referencias coincidentes' : 'cambio detectado'
  } catch {
    return 'inaccesible'
  }
}

export function sourceChecker(request) {
  const cache = new Map()
  return async (refs) => {
    const keys = new Set(
      refs
        .map((id) => alias.get(id) || id)
        .filter((id) => Object.hasOwn(indicadores, id) && Object.hasOwn(sources, id)),
    )
    return Promise.all(
      [...keys].map(async (key) => {
        const saved = cache.get(key)
        if (saved && saved.until > Date.now()) return saved.value
        const url = new URL(sources[key][1])
        const regla = indicadores[key]
        let status = await compareSource(url, regla, request)
        // Un fallo de conexión admite un reintento breve. Una versión distinta se bloquea a la primera.
        if (status === 'inaccesible') status = await compareSource(url, regla, request, 2500)
        const ok = status === 'misma versión' || status === 'referencias coincidentes'
        const value = { key, status, ok }
        // El Worker solo conserva el resultado público. Nunca comparte peticiones en curso entre visitas.
        cache.set(key, { until: Date.now() + (ok ? 3600000 : 60000), value })
        return value
      }),
    )
  }
}
export const checkSources = sourceChecker(fetch)
