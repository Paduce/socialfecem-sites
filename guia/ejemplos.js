// Selección manual sin personas, datos de contacto ni enlaces a trabajos privados.
// El año es natural. La primera lista está publicada en la web del proyecto.
// La segunda resume el registro de TFG defendidos y se identifica como tal.
import { colaboraciones } from './registro.js'
import { obras } from './zaguan.js'
import { normalize } from '../intro.js'

export const publicados = [
  [
    2026,
    'DADE',
    /ecodes|sroi|tandem|empleate verde|retorno social/,
    'retorno social de la inversión (SROI) de TándEM EmpléaTe Verde con ECODES',
  ],
  [
    2026,
    'ADE',
    /adisciv|cinco villas|inteligencia artificial|\bia\b/,
    'inteligencia artificial aplicada al marketing social en ADISCIV',
  ],
  [
    2025,
    'ADE',
    /centro de solidaridad|cuadro de mando|control financiero/,
    'cuadro de mando financiero del Centro de Solidaridad de Zaragoza',
    'tfgSolidaridad',
  ],
  [
    2025,
    'MIM',
    /faim|infancia tutelada|inteligencia artificial|\bia\b/,
    'comunicación con inteligencia artificial para dar visibilidad a la infancia tutelada con FAIM',
    'tfgFaim',
  ],
  [
    2025,
    'MIM',
    /baby grains|a vecinal|supermercado/,
    'estudio de consumo responsable y comercialización de Baby Grains en supermercados cooperativos con A Vecinal',
  ],
  [2024, 'MIM', /\bdfa\b/, 'estrategias de marketing y comunicación social con Fundación DFA', 'tfgDfa'],
  [
    2024,
    'Economía',
    /griebal|sobrarbe|scout|pestel/,
    'análisis PESTEL de Sobrarbe como entorno del Centro Scout Griébal',
    'tfgGriebal',
  ],
  [
    2023,
    'Economía',
    /isabel martin|comercio justo/,
    'plan de marketing para comercio justo de la Fundación Isabel Martín, sobre importación, distribución y venta mayorista y minorista',
    'tfgComercio',
  ],
  [2021, 'Economía', /cadis|discapacidad/, 'rasgos socioeconómicos y discapacidad con CADIS', 'tfgCadis'],
  [
    2020,
    'FICO',
    /aropa2|todo trapo|\bropa\b|textil/,
    'reciclaje textil y buen gobierno con aRopa2 y A Todo Trapo',
    'tfgTextil',
  ],
  [
    2020,
    'ADE',
    /consumo responsable|voluntariado/,
    'relación entre consumo socialmente responsable y voluntariado',
    'tfgVoluntariado',
  ],
]
export const registrados = [
  [
    2025,
    'MIM',
    /mercado agroalimentario|campus san francisco/,
    'demanda de jóvenes universitarios en el Mercado Agroalimentario del Campus San Francisco',
    'tfgMercado',
  ],
  [2025, 'MIM', /afda|fidelizacion de socios/, 'plan de fidelización de socios de AFDA', 'tfgAfda'],
  [
    2024,
    'ADE',
    /oficina verde|reciclaje/,
    'reciclaje entre el alumnado y papel facilitador de la Oficina Verde de la Universidad de Zaragoza',
  ],
  [
    2024,
    'MIM',
    /cada gota cuenta/,
    'plan de comunicación para la economía social con Cada Gota Cuenta',
    'tfgCadaGota',
  ],
  [2024, 'MIM', /el remos|aicp/, 'viabilidad del modelo AICP en El Remos'],
  [
    2024,
    'Periodismo',
    /oficina verde/,
    'estrategia de comunicación de la Oficina Verde de la Universidad',
    'tfgOficinaVerde',
  ],
  [2024, 'MIM', /fadema|liderazgo/, 'liderazgo e innovación social en Fadema', 'tfgFadema'],
  [2024, 'ADE', /vegano/, 'marketing para productos veganos', 'tfgVegano'],
  [
    2023,
    'MIM',
    /calamocha|aecc|contra el cancer/,
    'acciones para aumentar la visibilidad de la Asociación Española Contra el Cáncer en Calamocha',
    'tfgCalamocha',
  ],
  [
    2023,
    'Economía',
    /edificios universitarios|electrico|energia/,
    'consumo y gasto eléctrico en edificios universitarios de Zaragoza',
  ],
  [2023, 'Economía', /\bdfa\b/, 'plan de marketing de Fundación DFA'],
  [2022, 'FICO', /protectora|animal/, 'recursos y capacidades de una protectora de animales', 'tfgProtectora'],
  [
    2022,
    'MIM',
    /patitas|adopcion|animal/,
    'adopción animal en España con Asociación Adopciones Patitas',
    'tfgPatitas',
  ],
  [
    2021,
    'MIM',
    /caritas huesca|captacion de fondos|fundraising/,
    'captación de fondos en el tercer sector para Cáritas Huesca',
  ],
]
const todos = [...publicados, ...registrados]
// En el registro de defensas también figuran cinco de los ejemplos de la selección pública.
// Conservar las dos procedencias permite contar una sola vez y no mezclar calendarios.
export const ordenDefensas = [
  'registro0',
  'publicado4',
  'registro1',
  'publicado3',
  'publicado5',
  'registro2',
  'registro3',
  'registro4',
  'publicado6',
  'registro5',
  'registro6',
  'registro7',
  'registro8',
  'registro9',
  'publicado7',
  'registro10',
  'registro11',
  'registro12',
  'registro13',
]
const porId = new Map()
for (const [grupo, filas] of [
  ['publicado', publicados],
  ['registro', registrados],
])
  filas.forEach((row, i) => porId.set(grupo + i, row))
export const defensas = ordenDefensas.map((id) => {
  const datos = porId.get(id)
  // En la selección divulgativa se nombra A Vecinal, en la fila de defensa no.
  if (id !== 'publicado4') return datos
  const [year, grado] = datos
  return [
    year,
    grado,
    /baby grains|supermercados cooperativos/,
    'consumo responsable y oportunidades de comercialización de Baby Grains en supermercados cooperativos',
  ]
})
export const defensaPorId = new Map(ordenDefensas.map((id, i) => [id, defensas[i]]))
function recuento(columna) {
  const contador = new Map()
  for (const fila of defensas) contador.set(fila[columna], (contador.get(fila[columna]) || 0) + 1)
  return [...contador.entries()].map(([nombre, n]) => nombre + ' (' + n + ')').join(', ')
}
export const resumenDefensas =
  'En la selección de TFG defendidos hay ' +
  defensas.length +
  ' trabajos por año natural, de 2021 a 2025. El desglose es ' +
  recuento(0) +
  '. Por titulación figuran ' +
  recuento(1) +
  '. Son defensas de esta selección, sin equivalencia automática a curso académico, plazas, líneas o total histórico de la Universidad. No se suman los ejemplos de otras selecciones porque hay coincidencias.'

// Los antecedentes de la web se mantienen separados de las filas con respaldo documental.
const otrosEjemplos = [
  [
    9,
    /banco de sangre|donacion de sangre/,
    'Las actividades de aula incluyen campañas de sensibilización sobre donación de sangre para el Banco de Sangre y Tejidos de Aragón.',
  ],
  [
    11,
    /utrillo/,
    'Se han hecho actividades en el aula y jornadas de integración con la Asociación Utrillo. Actualidad recoge una visita de la asociación en abril de 2026.',
  ],
  [
    12,
    /aecc|contra el cancer/,
    'Se han trabajado hábitos y estilos de vida con la Asociación Española Contra el Cáncer en actividades de asignatura. Hay una noticia sobre promoción de hábitos saludables de diciembre de 2026.',
  ],
  [
    27,
    /unizar saludable/,
    'Las actividades de aula de Unizar Saludable también incluyen campañas de alimentación saludable y movilidad sostenible.',
  ],
  [
    28,
    /caritas/,
    'Además de las actividades sobre imagen pública, hay actividades de inserción social relacionadas con la reutilización de ropa en Cáritas.',
  ],
]
export const sinFechas = []
for (const { caso, patron, texto } of colaboraciones) sinFechas[caso] = [patron, texto]
for (const [caso, patron, texto] of otrosEjemplos) sinFechas[caso] = [patron, texto]
const grados = [
  [/\bdade\b|derecho.ade/, 'DADE'],
  [/\bade\b/, 'ADE'],
  [/\bmim\b/, 'MIM'],
  [/\bfico\b|finanzas y contabilidad|(?:estudio|curso|grado (?:en|de)|soy de|en|tfg de) finanzas\b/, 'FICO'],
  [/\beco\b|(?:^|grado en |de |en |solo |para )economia\b(?! social| y empresa)/, 'Economía'],
  [/periodismo/, 'Periodismo'],
]
export const asignaturas = [
  [/investigacion de mercados (?:ii|2)\b/, 'MIM', 'Investigación de Mercados II', 2021],
  [/fundamentos de economia/, 'Periodismo', 'Fundamentos de Economía', 2022],
  [/macroeconomia/, 'Economía', 'Macroeconomía III', 2022],
  [
    /marketing medioambiental/,
    'Máster en Dirección, Estrategia y Marketing',
    'Marketing Medioambiental',
    2022,
  ],
  [/marketing y (?:responsabilidad|rsc)/, 'MIM', 'Marketing y RSC', 2022],
  [/marketing publico/, 'MIM', 'Marketing Público y No Lucrativo', 2023],
  [/principios de marketing/, 'MIM', 'Principios de Marketing', 2025],
  [/microeconomia/, 'ADE', 'Microeconomía I', 2025],
  [
    /economia politica/,
    'Máster en Sociología de las Políticas Públicas y Sociales',
    'Economía Política',
    2025,
  ],
  [/finanzas basicas/, 'ADE en Deusto Business School', 'Finanzas Básicas', 2026],
]
export function byDegree(q) {
  return grados.find(([test]) => test.test(q))?.[1]
}

export function ejemplosAula(q) {
  const degree = byDegree(q)
  let subset = asignaturas.filter(([rx]) => rx.test(q))
  if (!subset.length && degree) subset = asignaturas.filter(([, name]) => name === degree)
  if (!subset.length) return
  const items = subset.map(([, d, title, year]) => '• ' + title + ' · ' + d + ' · ' + year)
  return [
    'aula docentes',
    'La página de asignaturas recoge estos ejemplos y su año de incorporación al proyecto.\n' +
      items.join('\n') +
      '\nEsa fecha no confirma que se ofrezca la actividad este curso. Consúltalo con el profesorado.',
  ]
}

const hechos =
  /(?:existe|hubo|conoces) (?:un |algun )?tfg|se hicieron|caso(?:s)? real|defendid|realizad|anteriores|ejemplos? (?:real|de)|documentad|hay (?:algun |un )?(?:ejemplo|tfg)|se (?:hizo|han hecho|ha hecho|hacia|trabajo|presentaron|defendieron)|que (?:trabajos|tfg)|(?:que|cual) (?:era|fue)|historico|de que ano|experiencia|antecedente|ya hubo|(?:20\d\d)\b/
const noCoincide = [
  'tfg equipo',
  'No dispongo de un TFG verificado con esos criterios en la selección revisada. Eso no demuestra que no exista. Consulta la selección pública o pide al equipo que confirme el año, la titulación o la temática.',
  ['TFG defendidos en 2026', 'Ejemplos de TFG de Economía', 'Ideas de TFG'],
]

// Cuando la petición añade un tema o una entidad, año y grado por sí solos
// no bastan. Tampoco se transforman trabajos defendidos en líneas disponibles.
const especifica =
  /\b(?:acerca de|sobre|relacionad\w* con|trat\w* de|en torno a|con (?:la |el )?(?:fundacion|ong|asociacion|empresa)|para (?:la |el )?(?:fundacion|ong|asociacion|empresa)|(?:tfg|trabajos?) (?:de|con|para)) (?!20\d\d\b|la titulacion|este(?: curso| ano)|ade\b|dade\b|fico\b|economia\b|mim\b|grado\b|socialfecem|la facultad|ejemplo|anos|cursos|unizar\b|algun|los ultimos|otros anos)/
// Una búsqueda factual cruza los filtros. Nunca devuelve la unión de
// organizaciones, años o áreas incompatibles como si fuera un solo caso.
const organizaciones = [
  /\becodes\b/,
  /\badisciv\b|cinco villas/,
  /centro de solidaridad/,
  /\bfaim\b/,
  /a vecinal/,
  /\bdfa\b/,
  /griebal/,
  /isabel martin/,
  /\bcadis\b/,
  /aropa2/,
  /todo trapo/,
  /mercado agroalimentario/,
  /\bafda\b/,
  /oficina verde/,
  /cada gota cuenta/,
  /el remos/,
  /fadema/,
  /\bae?cc\b|contra el cancer/,
  /patitas/,
  /caritas(?: huesca)?/,
  /cruz roja/,
  /reas aragon/,
  /unizar saludable/,
  /utrillo/,
  /latido verde/,
  /gardeniers/,
  /banco de sangre/,
]
const etiquetas = [
  [/\b(?:ia|inteligencia artificial)\b/, /inteligencia artificial/],
  [/financier|finanz(?!as y contabilidad)|cuadro de mando/, /financier|cuadro de mando/],
  [/comunicacion|marketing(?! e investigacion)/, /marketing|comunicaci/],
  [/adopci|protector|animal/, /animal|protectora/],
  [/energia|electric/, /electrico|energia/],
  [/recicla|textil|medioambient|sostenib/, /recicla|textil|electrico|consumo responsable/],
  [/fideliza/, /fideliza/],
  [/comercio justo/, /comercio justo/],
  [/voluntariado/, /voluntariado/],
  [/retorno social|sroi/, /sroi/],
  [/consumo responsable/, /consumo (?:socialmente )?responsable/],
  [/liderazgo/, /liderazgo/],
  [/pestel/, /pestel/],
  [/vegano/, /vegano/],
  [/captacion de (?:fondos|donaciones)|fundraising/, /captacion de fondos/],
  [/fidelizaci|captacion de socios/, /socios/],
  [/discapacidad/, /discapacidad/],
]
const distingueEntidad =
  /\b(?:fundacion|asociacion|empresa|ong|entidad|cooperativa) (?!social\b|colaboradora\b|sin animo|del tercer|en |de |que |para |y |con |ha |han |tiene |se |su )\w+/
const filtroBreve =
  /^(?:y )?(?:solo |unicamente )?(?:los |las |uno |una |otros |otro )?(?:de |en |del |para |en el ano |para el ano |del ano |de la carrera de )?(?:20\d\d|mim|dade|ade|fico|economia|periodismo)(?: (?:en |de |del )?(?:20\d\d|mim|dade|ade|fico|economia|periodismo))?$/
export function refinarEjemplos(c) {
  const { q, follow, prior } = c
  if (!follow || !filtroBreve.test(q)) return
  const idx = prior.findIndex((p) => !filtroBreve.test(p))
  if (idx < 0) return
  const inicial = prior[idx]
  if (
    !/tfg|trabajos/.test(inicial) ||
    (!hechos.test(inicial) && !/\b20\d\d\b/.test(inicial)) ||
    /plazo|moodle|defensa|deposit|linea|matricula|estancia|ects|convenio/.test(inicial)
  )
    return
  const criterios = [q, ...prior.slice(0, idx)]
  const periodo = criterios.find((p) => /\b20\d\d\b/.test(p))?.match(/\b20\d\d\b/)?.[0]
  const titulacion = criterios.find((p) => byDegree(p))
  let base = inicial
  if (periodo)
    base = base.replace(/\b(?:del? |en )?(?:curso (?:academico )?)?20\d\d(?:[/-](?:20)?\d\d)?\b/g, '')
  if (titulacion) base = base.replace(/\b(?:(?:en |de )?(?:mim|ade|dade|fico|economia|periodismo))\b/g, '')
  return (
    ejemplos(
      [base, periodo, titulacion && 'de ' + normalize(byDegree(titulacion)), 'ejemplos de tfg']
        .filter(Boolean)
        .join(' '),
    ) || 'trabajos'
  )
}
export function ejemplos(q) {
  if (
    /\btfm\b|moodle|deposita|defender|defensa|presentar\b|inscrib|elegir|elijo|plazo|convocatoria|disponibles|requisitos|matricul|tutor|director|puede ser|es posible|puedo hacer|puedo realizar/.test(
      q,
    )
  )
    return
  const y = q.match(/\b(20\d{2})\b/)
  const year = Number(y?.[1])
  const curso = /curso (?:academico )?\d|20\d\d\s*[-/]\s*(?:20)?\d\d/.test(q)
  const tfg = /\btfgs?\b/.test(q)
  const grado = byDegree(q)
  const example =
    hechos.test(q) ||
    /(?:algun|hay|hubo) (?:un )?tfg|presentaron|defendieron|casos? (?:de |reales)|hubo/.test(q)
  const aula = /asignatura|clase|aula|incorporo/.test(q)
  const combined = /practic/.test(q) && tfg
  const entidades = organizaciones.filter((rx) => rx.test(q))
  const concreta =
    entidades.length ||
    distingueEntidad.test(q) ||
    /(?:con|en|de|para) (?:la |el )?(?:fundacion|asociacion|entidad|ong) \w/.test(q)
  if (tfg && example && grados.filter(([rx]) => rx.test(q)).length > 1)
    return [
      'tfg equipo',
      'Para no mezclar titulaciones, indícame un solo grado. Puedo comprobar ejemplos por año natural, entidad y titulación.',
    ]
  if (tfg && example && !entidades.length && distingueEntidad.test(q)) return noCoincide
  if (tfg && example && (q.match(/\b20\d{2}\b/g) || []).length > 1 && !curso)
    return [
      'tfg equipo',
      'Para evitar mezclar años y cursos, indícame un solo año natural. Puedo filtrar por entidad o por titulación dentro de ese año.',
    ]
  const matched = sinFechas.find(([rx], i) => (i <= 14 || /asignatura|clase|aula/.test(q)) && rx.test(q))
  if (aula && !/practicas?|curricular|ects|matricul|horas|anexo|evaluacion/.test(q) && !(example && tfg)) {
    const activity = ejemplosAula(q)
    if (activity) return activity
  }
  if (
    matched &&
    !/caritas huesca/.test(q) &&
    !year &&
    (!tfg || aula || (combined && /reas aragon|todo trapo|isabel martin/.test(q))) &&
    !/buscar|propon|borrador|quiero|puedo|vacante|oferta|plaza|convenio|hay sitio/.test(q)
  ) {
    return [
      colaboraciones.some((c) => c.texto === matched[1]) ? '' : 'aula equipo',
      matched[1] + ' Es un antecedente con finalidad social. No acredita un convenio vigente ni una plaza.',
    ]
  }
  if (combined && example) {
    if (concreta || year || grado || /sobre|acerca de/.test(q)) return noCoincide
    return [
      'equipo tfg',
      'Dos antecedentes de TFG con prácticas son el estudio de contenedores de ropa con A Todo Trapo y la comunicación en TikTok con REAS Aragón. Son ejemplos de colaboración con finalidad social. No consta aquí su curso ni su disponibilidad actual.',
    ]
  }
  const tema = grado === 'FICO' ? q.replace(/\bfinanzas\b/g, '') : q
  const categories = etiquetas.filter(([intent]) => intent.test(tema))
  // Si se ha especificado un tema que no reconocemos no basta con que coincida la entidad.
  const asunto =
    q.match(
      /\b(?:sobre|acerca de|relacionad\w* con|traten? de) (.+?)(?= (?:con |para |de (?:la )?fundacion |en (?:20\d\d|la |el |[a-z]+$))|$)/,
    )?.[1] || ''
  if (
    asunto &&
    !etiquetas.some(([intent]) => intent.test(asunto)) &&
    !todos.some(([, , rx]) => rx.test(asunto)) &&
    !/tfg|trabajos/.test(asunto) &&
    (tfg || example)
  )
    return noCoincide
  const entidadesOK = ([, , , text]) => entidades.every((rx) => rx.test(normalize(text)))
  const temasOK = ([, , , text]) => categories.every(([, tag]) => tag.test(normalize(text)))
  let found = todos.filter(([, , rx]) => rx.test(q))
  if (entidades.length && (example || tfg)) {
    found = todos.filter((row) => entidadesOK(row) && temasOK(row))
    if (!found.length) return noCoincide
  } else if (categories.length && (example || tfg)) {
    const previo = found.length
    found = (previo ? found : todos).filter(temasOK)
    if (!found.length && (previo || tfg)) return noCoincide
  }
  if (!tfg && !found.length && !/trabajos|antecedentes|ejemplos/.test(q)) return
  if (
    !example &&
    !/sroi|tandem|ecodes|gri[eé]bal|baby grains|cuadro de mando|\bafda\b|faim|adisciv|patitas|caritas huesca/.test(
      q,
    )
  )
    return
  if (!found.length && !tfg && !/trabajos|curso academico/.test(q)) return
  if (!found.length && especifica.test(q)) return noCoincide
  if (
    !found.length &&
    /(?:tfg|trabajos?) de (?:ade|mim|fico|economia|dade)\b.*\b(?:sobre|para|con|en la)\b/.test(q)
  )
    return noCoincide
  if (curso && !found.length)
    return [
      'tfg equipo',
      'La selección de TFG identifica el año natural, no acredita el curso académico de cada trabajo. No puedo construir un listado fiable de ese curso. El equipo puede confirmarlo. Puedes pedirme ejemplos de un año natural o de una titulación.',
    ]
  if (!found.length && !year && !grado) return tfg ? 'trabajos' : undefined
  const filterYear = year && !curso
  const subset = (found.length ? found : todos).filter(
    ([a, g]) => (!filterYear || a === year) && (!grado || grado === g),
  )
  if (!subset.length) return noCoincide
  const labels = subset.slice(0, 5).map(([y, g, , text, ref]) => {
    const titulo = obras[ref]?.titulo
    const nota = ref === 'tfgTextil' ? ' (aRopa2 y A Todo Trapo)' : ''
    return '• ' + y + ' · ' + g + ' · ' + (titulo ? '«' + titulo + '»' : text) + nota + '.'
  })
  const contar = /\bcuantos? (?:de (?:los |estos )?)?(?:tfgs?|trabajos)\b/.test(q) && !curso
  const source = contar
    ? 'En la selección consultada ' +
      (subset.length === 1 ? 'consta 1 TFG.' : 'constan ' + subset.length + ' TFG.')
    : subset.length === 1
      ? 'Hay un antecedente de TFG con finalidad social.'
      : 'Estos son algunos TFG con finalidad social.'
  const recorte =
    subset.length > labels.length
      ? ' Se muestran solo cinco ejemplos. Puedes acotar por año o titulación.'
      : ''
  const fichasPublicas = subset
    .slice(0, labels.length)
    .map((row) => row[4])
    .filter(Boolean)
  return [
    fichasPublicas.join(' '),
    source +
      '\n' +
      labels.join('\n') +
      '\nLas fechas indican el año natural. No permiten deducir el curso académico ni acreditan plazas actuales.' +
      recorte +
      (fichasPublicas.length < labels.length && /enlace|zaguan|titulo|donde.*(?:consult|le|ver)/.test(q)
        ? ' Solo puedo dar el título exacto y el enlace cuando hay una ficha pública verificada.'
        : ''),
  ]
}

// Una mención de carrera puede llegar con erratas. Confirmar la hipótesis evita
// adjudicar el trabajo de otra carrera al estudiante o pedirle que lo repita todo.
export function posibleGradoFico(texto) {
  return !byDegree(texto) && /\b(?:estudio|curso|grado en|soy de) f[a-z]{1,6}nzas(?:y)?\b/.test(texto)
}

export function consultaDeObras(q, previa = '') {
  const pideFicha =
    /\b(?:titulos?|enlaces?|zaguan|link|consultarlo|leerlo|publicados?|como se (?:titula|llama)(?:ba)?)\b/.test(
      q,
    )
  const pideEjemplo =
    /proteccion animal|bienestar animal|se haya hecho|se haya realizado|se ha defendido|se han defendido|hay algun trabajo/.test(
      q,
    )
  const temaPrevio = pideFicha && !/tfg|trabajo|fin de grado/.test(q) && !todos.some(([, , rx]) => rx.test(q))
  const texto = temaPrevio && /tfg|trabajo|fin de grado/.test(previa) ? previa + ' ' + q : q
  if (!pideFicha && !pideEjemplo) return
  if (!/tfg|trabajo|fin de grado/.test(texto) && !(pideFicha && todos.some(([, , rx]) => rx.test(texto))))
    return
  if (
    /plazo|calendario|tribunal|matricula|convenio|normativa|requisit|defender|solicit@|resultado|acredita|mism[oa] (?:tfg|trabajo)|proponer|borrador|ideas? de|propuesta|sug[ie]|recomiend|fuentes secundarias|practicas|asignatura|(?:direct|tut)or/.test(
      texto,
    )
  )
    return
  if (!todos.some(([, , rx]) => rx.test(texto))) return
  const posibleFico = posibleGradoFico(texto)
  const consulta = texto
    .replace(/\bdefensa de (?:un |este |ese )?tfg\b/g, 'tfg')
    .replace(/\b(?:enlaces?|links?|publicos?|titulos?|zaguan|deposita)\b/g, ' ')
  const dato = ejemplos('ejemplos de tfg ' + (posibleFico ? 'de fico ' : '') + consulta)
  if (!Array.isArray(dato) || dato === noCoincide) return
  if (pideFicha && !dato[0] && !dato[1].includes('ficha pública verificada'))
    dato[1] +=
      ' Solo puedo describir el tema. No dispongo de un título exacto ni de un enlace público verificados.'
  if (posibleFico)
    dato[1] = 'Si te refieres a Finanzas y Contabilidad (FICO), ' + dato[1][0].toLowerCase() + dato[1].slice(1)
  return dato
}
