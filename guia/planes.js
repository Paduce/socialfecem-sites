// Estructuras de FECEM 2026-27. Los códigos del plan evitan identificar una
// titulación con un único número de horas. Un plan publicado puede estar en implantación.
// Fila: plan, titulación, curso, ECTS por semestre, códigos semestrales y, si existe, anual.
export const planes = [
  [448, 'ADE', '4.º', 6, [27347, 27359], 27360],
  [417, 'Economía', '3.º y 4.º', 6, [27457, 27458], 27459],
  [449, 'FICO', '4.º', 6, [27543, 27556], 27557],
  [450, 'MIM', '4.º', 5, [27649, 27657], 27667],
  [696, 'ADE', '4.º', 6, [31643, 31657]],
  [692, 'Economía', '4.º', 6, [31557]],
  [678, 'FICO', '4.º', 6, [30939, 30950]],
  [679, 'MIM', '4.º', 6, [32641, 32649]],
  [697, 'International Business', '4.º', 6, [32738, 32747]],
]
const grados = [
  [/\bdade\b|derecho(?: y|[- /])+(?:ade|administracion)/, 'DADE', 'planDADE'],
  [/\bade\b|administracion y direccion de empresas/, 'ADE', 'planADE'],
  [
    /\bmim\b|marketing e investigacion|(?:grado en|grado de|estudio|soy de|practicas de) marketing\b/,
    'MIM',
    'planMIM',
  ],
  [/\bfico\b|finanzas y contabilidad/, 'FICO', 'planFICO'],
  [/\beco\b|\beconomia\b(?! y empresa| social)/, 'Economía', 'planECO'],
  [/international business|empresa internacional|\bib\b/, 'International Business', 'planIB'],
]
export const consultaPlan =
  /\b(?:plan(?: de estudios)?(?: es| de)? \d{3}|(?:27[3456]|30[569]|31[56]|32[67])\d{2})\b/
export function gradoDe(q) {
  return grados.find(([rx]) => rx.test(q))?.[1]
}

function carga(creditos) {
  return (
    creditos +
    ' ECTS equivalen a ' +
    creditos * 20 +
    ' horas presenciales en la entidad y ' +
    creditos * 5 +
    ' de trabajo autónomo, ' +
    creditos * 25 +
    ' horas en total'
  )
}
export const trabajosGrado = new Map([
  [448, 27331],
  [696, 31631],
  [417, 27431],
  [692, 31532],
  [449, 27531],
  [678, 30953],
  [450, 27632],
  [679, 32652],
  [697, 32733],
])
const trabajosDade = new Map([
  [432, [30650, 30526]],
  [710, [30558, 30686]],
])
const practicum = new Map([
  [432, 30525],
  [710, 30687],
])
const codigos = new Map()
for (const [id, grado, , , semestral, anual] of planes) {
  for (const codigo of [...semestral, anual].filter(Boolean)) codigos.set(codigo, { id, grado, tfg: false })
  codigos.set(trabajosGrado.get(id), { id, grado, tfg: true })
}
for (const [id, codigo] of practicum) {
  codigos.set(codigo, { id, grado: 'DADE', tfg: false })
  for (const trabajo of trabajosDade.get(id)) codigos.set(trabajo, { id, grado: 'DADE', tfg: true })
}
export function identifica(q) {
  const pedido = Number(
    (q.match(/\bplan(?: de estudios)?(?: es| de)? (\d{3})\b/) ||
      q.match(
        /\b(448|449|450|417|678|679|696|697|692|432|710)\b(?! *(?:horas?|h\b|ects|creditos|euros?))/,
      ))?.[1],
  )
  const codigo = Number(q.match(/\b(\d{5})\b/)?.[1])
  const asignatura = codigos.get(codigo)
  const plan = pedido || asignatura?.id
  const row = planes.find(([id]) => id === plan)
  const degree = practicum.has(plan) ? 'DADE' : row?.[1]
  const otros = /\bplanes?\b/.test(q)
    ? [...q.matchAll(/\b(\d{3})\b(?! *(?:horas?|h\b|ects|euros?))/g)]
        .map(([, n]) => Number(n))
        .filter((n) => n !== plan)
    : []
  const comparar =
    otros.length > 0 &&
    !codigo &&
    otros.every((n) =>
      degree === 'DADE' ? practicum.has(n) : degree && planes.some(([id, g]) => n === id && degree === g),
    )
  const conflicto =
    (otros.length && !comparar) ||
    (codigo && (!asignatura || asignatura.id !== plan)) ||
    (pedido && !degree) ||
    (gradoDe(q) && degree && gradoDe(q) !== degree) ||
    (q.match(/\b\d{5}\b/g) || []).length > 1
  return { plan, codigo, row: comparar ? undefined : row, degree, conflicto, tfg: asignatura?.tfg }
}

export function cursoNoVerificado(q) {
  const curso = q.match(/\b(20\d\d|\d\d)\s*[-–/]\s*(?:20)?(\d\d)\b/)
  return curso
    ? !curso[1].endsWith('26') || curso[2] !== '27'
    : /\b(?:en|curso|para|ano) (?:el )?(?:ano )?20(?!26|27)\d\d\b/.test(q)
}
const condicionesPlan = (id) =>
  [678, 679].includes(id)
    ? 'Solo se imparten 1.º y 2.º de este plan en 2026-27.'
    : [697, 692, 696].includes(id)
      ? 'Plan en implantación desde 2026-27. Confirma cuándo se impartirá.'
      : ''

// Los ECTS de un TFG y el máximo de una estancia en una entidad son dos datos distintos.
export function datosTfg(c) {
  const { q, tfg, tfm, follow, prior } = c
  const actual = identifica(q)
  const consulta =
    /(?:cuantos|numero de|cantidad de|cuanto vale|valor en) (?:ects|creditos)|cuanto[s]? (?:son|pesa) en (?:ects|creditos)|en que curso|en que semestre|que codigo|cual es el codigo|codigo de|cuantos tfg|(?:iguales|mismos|distintos).*creditos|creditos de los dos tfg/.test(
      q,
    )
  const continua =
    follow &&
    /^(?:y )?(?:estudio |hago |soy de |estoy en |en |el |en el |para )?(?:ade|mim|dade|fico|economia|international business|(?:plan )?\d{3})$/.test(
      q,
    ) &&
    prior.some(
      (p) => /tfg/.test(p) && /creditos|ects|codigo|en que curso/.test(p) && !/estancia|meses|defen/.test(p),
    )
  if (
    /pondera|nota|califica|memoria|entreg|presentaci|exposici|dura la defensa|porcentaje|tutoria|evaluacion|herramientas|portada|telematica|regla|tiempo|antelacion/.test(
      q,
    )
  )
    return
  if (
    tfm ||
    (!actual.tfg && !((tfg && (consulta || actual.plan)) || continua)) ||
    /defen|pendiente|me quedan|empezar|estancia|meses|matricul|necesito para|codirect|convenio|antes de|deposit|tutor|elegir|linea|historico|ejemplos?|defendid|hizo/.test(
      q,
    )
  )
    return
  const previo =
    follow && !actual.degree && !gradoDe(q) ? prior.find((s) => gradoDe(s) || identifica(s).degree) || '' : ''
  const info = previo && !actual.plan && !actual.codigo ? identifica(previo) : actual
  const grado = gradoDe(q) || info.degree || gradoDe(previo)
  const destino = grados.find(([, g]) => g === grado)?.[2] || 'tfgCentro'
  if (cursoNoVerificado(q) || info.conflicto || info.tfg === false || (actual.tfg && /practica/.test(q)))
    return [
      destino + ' tfgCentro',
      'No tengo verificada esa combinación de plan, curso y código de TFG. Comprueba en el plan la diferencia entre el TFG, las prácticas y, en su caso, el Prácticum.',
    ]
  if (!grado)
    return [
      'tfgCentro oficial',
      'Los créditos, el código y el curso del TFG dependen del plan. ¿Qué grado y plan cursas? Puedo comprobar las estructuras de 2026-27 de ADE, Economía, MIM, FICO, DADE e International Business.',
    ]
  if (grado === 'DADE')
    return [
      'curso432 curso710 planDADE',
      'En DADE figuran dos TFG de 6 ECTS cada uno en 6.º. En el plan 432 son el 30650 de ADE y el 30526 de Derecho. En el 710 son el 30558 y el 30686, respectivamente, aún sin implantar en 2026-27. El Prácticum tiene otro código. Confirma la vía de SocialFECEM para el de ADE con la Facultad.',
    ]
  const filas = info.row ? [info.row] : planes.filter(([, g]) => g === grado)
  return [
    destino + ' tfgCentro',
    'En la estructura de ' +
      grado +
      ' para 2026-27 figura un TFG de 6 ECTS en 4.º, segundo semestre.\n' +
      filas
        .map(([id]) =>
          ('• Plan ' + id + '. Código ' + trabajosGrado.get(id) + '. ' + condicionesPlan(id)).trim(),
        )
        .join('\n') +
      '\nComprueba que estás en ese plan. Los créditos del TFG no equivalen a horas de prácticas.',
  ]
}

export function horasCurriculares(c) {
  const { q, curr, prior, follow } = c
  const especificado = gradoDe(q)
  const detalle = identifica(q)
  const previo =
    follow && !especificado && !detalle.degree
      ? prior.find((s) => gradoDe(s) || identifica(s).degree) || ''
      : ''
  const info = previo && !detalle.plan && !detalle.codigo ? identifica(previo) : detalle
  const grado = especificado || info.degree || gradoDe(previo)
  const destino = grados.find(([, g]) => g === grado)?.[2] || 'facultad'
  if (
    cursoNoVerificado(q) ||
    info.conflicto ||
    info.tfg ||
    (especificado && detalle.degree && especificado !== detalle.degree)
  )
    return [
      destino + ' facultad',
      'No tengo verificada esa combinación de plan, curso y asignatura. Comprueba el código de tu matrícula en la estructura del grado y consulta la guía docente del curso. No es seguro asignar un número de horas solo por la titulación.',
    ]
  if (grado === 'DADE')
    return [
      'curso432 curso710 planDADE estudiantes',
      'En DADE hay que distinguir el Prácticum de las prácticas optativas de ADE. El plan 432 recoge el Prácticum 30525 en 5.º, de 7 ECTS. El plan 710 prevé el 30687 en 6.º, de 6 ECTS, aún sin implantar en 2026-27. Confirma con la coordinación de DADE sus horas y si encaja en el proyecto. Para prácticas extracurriculares consulta a UNIVERSA.',
    ]
  const valor =
    q.match(/(\d+(?:[,.]\d+)?) ects\b/) ||
    (follow && /hora|ects/.test(c.last) && q.match(/^(?:y )?(?:con |si son |de )?(\d{1,2})$/))
  if (
    valor &&
    !/en que curso|que curso|se imparte|superad|aprob|pendient|requisit|matriculad[oa] en el grado/.test(q)
  ) {
    const ects = Number(valor[1].replace(',', '.'))
    if (!Number.isInteger(ects) || ects < 5 || ects > 12 || /\d+ (?:o|y|a) \d+ ects/.test(q))
      return 'equivalencia'
    const posibles = planes.filter((row) => (info.row ? row === info.row : row[1] === grado))
    if (
      posibles.length &&
      !posibles.some(
        ([, , , n, codes, annual]) =>
          (ects === n && (!detalle.codigo || codes.includes(detalle.codigo))) ||
          (annual && ects === n * 2 && (!detalle.codigo || annual === detalle.codigo)),
      )
    )
      return [
        destino + ' normativa facultad',
        'Esos créditos no coinciden con las asignaturas de prácticas curriculares que he podido comprobar para ese plan o grado en 2026-27. Revisa el código y la guía docente antes de calcular las horas. La regla de la Facultad es de 20 horas presenciales y 5 autónomas por ECTS.',
      ]
    return [
      'normativa proceso ' + destino,
      'En prácticas curriculares de grado de esta Facultad, ' +
        carga(ects) +
        '. El artículo 5 fija 20 horas presenciales y 5 autónomas por crédito. ' +
        (info.plan && condicionesPlan(info.plan) ? condicionesPlan(info.plan) + ' ' : '') +
        'Comprueba que son los créditos de tu asignatura y que se imparte en tu curso.',
    ]
  }
  if (!grado) return curr || /asignatura/.test(q) ? 'equivalencia' : 'horas'
  const rows = info.row ? [info.row] : planes.filter((row) => row[1] === grado)
  const anual = /\banual\b/.test(q)
  const sem = /\b(?:seme[s]?tral|semestre|practicas (?:en empresa )?(?:i|ii|1|2))\b/.test(q)
  const lineas = rows.map(([plan, , curso, ects, codes, annual]) => {
    const intro = '• Plan ' + plan + ' (' + curso + '). '
    const opciones = []
    if (
      detalle.codigo &&
      ((codes.includes(detalle.codigo) && anual && !sem) || (annual === detalle.codigo && sem && !anual))
    )
      return (
        intro +
        'Ese código no corresponde a la duración que indicas. Revisa los códigos semestrales y el anual en el plan.'
      )
    if (((!anual || sem) && !detalle.codigo) || codes.includes(detalle.codigo))
      opciones.push(
        'Por asignatura semestral (' + (detalle.codigo || codes.join(' o ')) + '), ' + carga(ects) + '.',
      )
    if (annual && (((!sem || anual) && !detalle.codigo) || annual === detalle.codigo))
      opciones.push('En la anual (' + annual + '), ' + carga(2 * ects) + '.')
    if (!opciones.length) opciones.push('No tengo verificada una opción anual en este plan.')
    if (condicionesPlan(plan)) opciones.push(condicionesPlan(plan))
    return intro + opciones.join(' ')
  })
  return [
    destino + ' normativa facultad estudiantes',
    'Prácticas curriculares de ' +
      grado +
      ' según la estructura publicada para 2026-27.\n' +
      lineas.join('\n\n') +
      '\n\nComprueba tu plan, el código y la matrícula con la Facultad. La carga de la asignatura no garantiza una plaza.',
    [
      'Requisitos de prácticas curriculares',
      'Plazos de matrícula de prácticas',
      '¿Y si son extracurriculares?',
    ],
  ]
}
