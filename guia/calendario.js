import { normalize } from '../intro.js'
import {
  clave,
  compararPeriodos,
  curso,
  desplazar,
  diasRelativos,
  inicioCurso,
  meses,
  resolverFechas,
  textoFecha,
} from './fechas.js'

// Clave = año de comienzo del curso, no año natural de la defensa.
// Acuerdos del Consejo de Gobierno, calendario por centro y tablas de TFG de FECEM.
// Todas las fechas se verifican por versión o indicadores en fuentes.js.
const calendarios = {
  2025: {
    acuerdo: 'acuerdo2526',
    tfg: 'tfg2526',
    verano: '2026-07-13',
    actas: '2026-09-25',
    tema: '2026-02-13',
    matricula: ['2025-07-17', '2025-07-24'],
    ampliacion: ['2026-01-19', '2026-01-28'],
    // Depósito, defensa ante dirección, solicitud de tribunal de honor, tribunal de honor.
    convocatorias: [
      [['2026-02-02', '2026-02-10'], ['2026-02-17'], '2026-02-20', ['2026-03-02', '2026-03-03']],
      [['2026-05-28', '2026-06-02'], ['2026-06-09'], '2026-06-15', ['2026-06-23', '2026-06-24']],
      [['2026-09-01', '2026-09-04'], ['2026-09-11'], '2026-09-15', ['2026-09-22', '2026-09-23']],
    ],
  },
  2026: {
    acuerdo: 'acuerdo2627',
    tfg: 'tfgCurso',
    verano: '2027-07-12',
    actas: '2027-09-27',
    tema: '2027-02-22',
    matricula: ['2026-07-16', '2026-07-24'],
    ampliacion: ['2027-01-28', '2027-02-15'],
    convocatorias: [
      [['2027-02-15', '2027-02-23'], ['2027-03-02'], '2027-03-08', ['2027-03-17', '2027-03-18']],
      [['2027-06-09', '2027-06-15'], ['2027-06-22'], '2027-06-25', ['2027-07-05', '2027-07-06']],
      [['2027-07-19', '2027-07-23'], ['2027-09-01', '2027-09-07'], '2027-09-13', ['2027-09-23', '2027-09-24']],
    ],
  },
}
export const tramites = [
  'curso',
  'practicas',
  'matricula',
  'ofertas',
  'defensaTFG',
  'temaTFG',
  'honorTFG',
  'otro',
]
const dia = (iso) => {
  const [ano, mes, dia] = iso.split('-').map(Number)
  return { ano, mes, dia }
}
const fecha = (iso) => textoFecha(dia(iso))
function intervalo(inicio, fin) {
  const desde =
    inicio.ano !== fin.ano
      ? textoFecha(inicio)
      : inicio.mes === fin.mes
        ? inicio.dia
        : inicio.dia + ' de ' + meses[inicio.mes - 1]
  return 'del ' + desde + ' al ' + textoFecha(fin)
}
function plazo(hoy, fechas) {
  const limite = dia(fechas.at(-1))
  const pasado = clave(hoy) > clave(limite)
  if (fechas.length === 1)
    return (
      'hasta el ' +
      textoFecha(limite) +
      (pasado ? ' (fecha superada)' : clave(hoy) === clave(limite) ? ' (hoy)' : '')
    )
  const inicio = dia(fechas[0])
  const estado = pasado
    ? 'periodo terminado'
    : clave(hoy) < clave(inicio)
      ? 'próximo'
      : clave(hoy) === clave(limite)
        ? 'hoy es el último día'
        : 'en curso'
  return intervalo(inicio, limite) + ' (' + estado + ')'
}
const documento = (id, titulo, texto, ...refs) => ({ id, titulo, texto, refs, temporal: true })
const cursoDe = (f) => (f.tipo === 'curso' ? f.ano : f.mes ? inicioCurso(f) : f.ano - 1)
const encabezado = (ano) => 'Para el curso ' + curso(ano) + ', '
const sinFechas = (ano, tema, ref) =>
  documento(
    'sinCalendario' + normalize(tema) + ano,
    'Límite de la información revisada',
    'Para el curso ' +
      curso(ano) +
      ' no tengo verificados los plazos de ' +
      tema +
      '. Consulta el calendario específico de ese curso antes de planificar. Las fechas de otros cursos no sirven para confirmarlos.',
    ref,
  )
function cursoAcademico(ano, verano = false) {
  const c = calendarios[ano]
  const limite = c
    ? 'va del 1 de septiembre de ' + ano + ' al 31 de agosto de ' + (ano + 1) + '.'
    : 'corresponde, como orientación, a septiembre de ' +
      ano +
      ' – agosto de ' +
      (ano + 1) +
      '. Falta verificar las fechas oficiales de ese curso.'
  return documento(
    'curso' + ano,
    'Curso académico',
    'El curso ' +
      curso(ano) +
      ' ' +
      limite +
      (verano && c
        ? ' El periodo no lectivo de verano va ' +
          intervalo(dia(c.verano), { ano: ano + 1, mes: 8, dia: 31 }) +
          '.'
        : ''),
    c?.acuerdo || 'calendarioUZ',
  )
}
function practicas(ano) {
  const c = calendarios[ano]
  if (!c) return sinFechas(ano, 'prácticas', 'calendarioUZ')
  return documento(
    'verano' + ano,
    'Prácticas curriculares de la Facultad · artículo 13 y acuerdo de calendario',
    'El verano de ' +
      (ano + 1) +
      ' corresponde al curso ' +
      curso(ano) +
      '. Para hacer prácticas curriculares se requiere matrícula en la asignatura. Las prácticas deben terminar antes del cierre del curso, el 31 de agosto de ' +
      (ano + 1) +
      ', respetando la fecha acordada en el Anexo I. Según el calendario de UNIZAR, el periodo no lectivo de verano va ' +
      intervalo(dia(c.verano), { ano: ano + 1, mes: 8, dia: 31 }) +
      '. La evaluación extraordinaria requiere autorización de la Universidad. Para prácticas externas matriculadas ese curso y realizadas en el periodo no lectivo de julio y agosto, el ' +
      fecha(c.actas) +
      ' es el límite de entrega de actas. Esa fecha no prolonga las prácticas. Confirma tu plan de trabajo con tu tutor y UNIVERSA.',
    c.acuerdo,
    'normativa',
    'proceso',
    'estudiantes',
  )
}
function matricula(ano, hoy) {
  const c = calendarios[ano]
  if (!c) return sinFechas(ano, 'matrícula', 'matriculaUZ')
  return documento(
    'matricula' + ano,
    'UNIZAR · matrícula de continuación y ampliación de grado y máster',
    encabezado(ano) +
      'la matrícula general de continuación es ' +
      plazo(hoy, c.matricula) +
      '. En la Facultad de Economía y Empresa' +
      (ano === 2026 ? ' (modelo sucesivo)' : '') +
      ', la ampliación para asignaturas del segundo semestre es ' +
      plazo(hoy, c.ampliacion) +
      '. Confirma el plazo, que tu asignatura admite la ampliación y que tiene plazas. Son trámites distintos de la inscripción en ofertas de UNIVERSA.',
    ...(ano === 2026 ? ['matriculaUZ', 'centro2627', c.acuerdo, 'proceso'] : [c.acuerdo]),
  )
}
function tfg(ano, hoy, temas, mesesConsulta) {
  const c = calendarios[ano]
  if (!c && mesesConsulta.has(9))
    return [
      documento(
        'septiembreSinConfirmar' + (ano + 1),
        'FECEM · convocatoria sin verificar',
        'Para septiembre de ' +
          (ano + 1) +
          ' no tengo verificada la convocatoria de TFG. No puedo confirmar a qué curso pertenece ni las fechas de depósito y defensa. Consulta el calendario específico de la Facultad.',
        'tfgCentro',
      ),
    ]
  if (!c) return [sinFechas(ano, 'TFG', 'tfgCentro')]
  const docs = []
  if (temas.includes('temaTFG'))
    docs.push(
      documento(
        'tema' + ano,
        'FECEM · elección de tema en la plataforma docente',
        encabezado(ano) +
          'el límite para elegir tema de TFG en la plataforma docente es el ' +
          fecha(c.tema) +
          '. ' +
          (clave(hoy) > clave(dia(c.tema))
            ? 'Ese plazo ya terminó.'
            : 'Comprueba el acceso tras matricularte.'),
        c.tfg,
      ),
    )
  if (!temas.includes('defensaTFG') && !temas.includes('honorTFG')) return docs
  const honor = temas.includes('honorTFG')
  const relevantes = c.convocatorias.filter(([deposito, defensa, solicitud, tribunal]) =>
    [...deposito, ...defensa, ...(honor ? [solicitud, ...tribunal] : [])].some((iso) =>
      mesesConsulta.has(dia(iso).mes),
    ),
  )
  const filas = (relevantes.length ? relevantes : c.convocatorias).map(
    ([deposito, defensa, solicitud, tribunal]) => {
      const fases =
        'Depósito ' +
        plazo(hoy, deposito) +
        '. Defensa ante el director o directora ' +
        plazo(hoy, defensa) +
        '.'
      return (
        fases +
        (honor
          ? ' Solicitud del tribunal de matrícula de honor hasta el ' +
            fecha(solicitud) +
            '. Defensa ante ese tribunal ' +
            plazo(hoy, tribunal) +
            '.'
          : '')
      )
    },
  )
  docs.push(
    documento(
      'convocatorias' + ano,
      'FECEM · calendario de TFG, curso ' + curso(ano),
      'En el curso ' +
        curso(ano) +
        ', el depósito y la defensa del TFG corresponden a la misma convocatoria. ' +
        filas.join(' '),
      c.tfg,
    ),
  )
  return docs
}

// Aplicación orientativa del patrón de UNIVERSA a meses reales. No se consulta una sesión de SIGMA.
function ofertas(f) {
  const referencia = { ano: f.ano, mes: f.mes, dia: 1 }
  const ventanas = []
  for (let k = -1; k <= 1; k++) {
    const inicio = desplazar(referencia, 0, k)
    const siguiente = desplazar(inicio, 0, 1)
    ventanas.push([
      { ...inicio, dia: 15 },
      { ...inicio, dia: 20 },
    ])
    if (inicio.mes !== 2)
      ventanas.push([
        { ...inicio, dia: 30 },
        { ...siguiente, dia: 5 },
      ])
  }
  const mes = f.mes
  const febrero = mes === 2 || (mes === 3 && (!f.dia || f.dia <= 5))
  let texto = ''
  if (f.dia) {
    const ventana = ventanas.find(([, b]) => clave(b) >= clave(f))
    const dentro = clave(ventana[0]) <= clave(f)
    if (febrero && ((mes === 3 && f.dia <= 5) || (mes === 2 && f.dia > 20)))
      texto =
        'No hay apertura verificada para el ' + textoFecha(f) + '. No se puede deducir del patrón mensual.'
    else
      texto =
        'El ' +
        textoFecha(f) +
        (dentro
          ? ' cae dentro del periodo orientativo '
          : ' queda fuera del periodo orientativo. La siguiente ventana prevista va ') +
        intervalo(...ventana) +
        '.'
  } else {
    const delMes = ventanas.filter(([a, b]) => a.mes === mes || b.mes === mes)
    texto =
      'En ' +
      textoFecha(f) +
      ', los periodos orientativos que coinciden con el mes son ' +
      delMes.map((v) => intervalo(...v)).join(' y ') +
      '.'
  }
  return documento(
    'ofertas' + clave(f.dia ? f : referencia),
    'UNIVERSA · inscripción en ofertas de prácticas de estudiante',
    texto +
      (febrero
        ? ' Febrero no tiene día 30. No hay una sustitución verificada para ese inicio de plazo.'
        : '') +
      ' UNIVERSA permite consultar ofertas en cualquier momento. Son referencias orientativas. No tengo acceso al estado real de las inscripciones. Comprueba la convocatoria en SIGMA.',
    'estudiantes',
    'estudianteCV',
  )
}

// Temas evidentes también en modo sin conexión. Con Luna se añaden las intenciones
// semánticas resueltas por el intérprete, nunca fechas escritas por el modelo.
function temasExpresos(q, anteriores) {
  const temas = new Set()
  const tfg =
    /\btfg\b|trabajo (?:de )?fin de grado|depositar(?:lo)?|defenderlo/.test(q) &&
    !/\btfm\b|de derecho\b/.test(q)
  const esPlazo =
    /\b(?:calendario|plazos?|cuando|fecha|dias?|a tiempo|convocatoria|termina|hasta|matricular|toca|periodo|abiert[oa]|cierra|empieza|ampliar|ampliacion|segundo semestre|todavia|limite|llego|verano|septiembre)\b/.test(
      q,
    )
  if (tfg && /honor|\bmh\b/.test(q)) temas.add('honorTFG')
  if (tfg && /tema|linea|moodle/.test(q) && esPlazo) temas.add('temaTFG')
  if (tfg && (/deposit|defen|defi(endo|ende)|presenta/.test(q) || (esPlazo && !temas.size)))
    temas.add('defensaTFG')
  if (
    /\b(?:matricula(?:r\w*)?|automatricula|ampliacion)\b/.test(q) &&
    !/honor|matricula (?:vigente|previa)/.test(q) &&
    esPlazo
  )
    temas.add('matricula')
  if (
    /practic|curricular|actas/.test(q) &&
    !/extracurricular|titulad|inaem|enlazar|arraigo/.test(q) &&
    /verano|agosto|actas|pued\w* (?:seguir|terminar)|hasta (?:cuando|que)|finaliz|alargar/.test(q)
  )
    temas.add('practicas')
  if (
    /sigma|oferta|inscri|apuntarme/.test(q) &&
    /sigma|ofertas? de practicas|inscri\w* en (?:una? |las? )?ofertas?/.test(q) &&
    !/publicar|entidad|titulado|empresa|inaem/.test(q)
  )
    temas.add('ofertas')
  if (/periodo no lectivo|vacaciones de verano|curso actual|(?:^|¿)que curso (?:es|estamos)/.test(q))
    temas.add('curso')
  if (!temas.size && anteriores?.length) return anteriores
  if (
    !temas.size &&
    /\b(?:curso|ano academico)\b/.test(q) &&
    /(?:cuando|que (?:curso|ano)|que fechas|empieza|termina|abarca|comprende|a que|que es|de que ano|desde|hasta cuando)/.test(
      q,
    )
  )
    temas.add('curso')
  return [...temas]
}

export function agendaConsulta(pregunta, hoy, previa, interpretacion) {
  const q = normalize(pregunta)
  if (
    /\b(?:defendieron|defendid[oa]s?|presentaron|ejemplos?|tfgs|casos reales|antecedentes)\b/.test(q) &&
    !/plazo|fecha|cuando|convocatoria/.test(q)
  )
    return
  const continuar =
    !!previa &&
    (interpretacion
      ? interpretacion.contexto === 'seguimiento' || /\bese (?:curso|ano|septiembre|verano)\b/.test(q)
      : /^(?:¿?y |¿?entonces|¿?cuando |¿?hasta |¿?sigo |¿?todavia|perdon|rectifico|queria decir|¿?para (?:esa|ese)|¿?en |¿?me referia)|\b(?:ese|esa|entonces|depositarlo|defenderlo|empezar a hacerlo)\b/.test(
          q,
        ) ||
        (!previa.tramites.length && /inscri\w*|matricul\w*|defensa|deposito|sigma/.test(q)))
  const fechas = resolverFechas(pregunta, hoy, {
    previo: previa?.periodo,
    cierreTFG: continuar && previa.tramites.some((t) => t === 'defensaTFG' || t === 'honorTFG'),
    continuar,
    sentido: interpretacion?.sentido,
  })
  if (
    interpretacion?.contexto === 'ninguno' &&
    !fechas.some((f) => f.tipo === 'verano' || (f.tipo === 'curso' && /proximo|que viene/.test(q)))
  )
    return
  const temas = interpretacion?.tramites?.length
    ? [...interpretacion.tramites]
    : [...temasExpresos(q, continuar && previa.tramites)]
  if (/periodo no lectivo|vacaciones de verano/.test(q) && !temas.includes('curso')) temas.push('curso')
  const preguntaPlazo =
    /\b(?:a tiempo|ya puedo|todavia|sigue abiert\w*|cuando puedo|proxim[oa] (?:plazo|convocatoria|ventana)|ahora|aun puedo|segundo semestre|me da tiempo)\b/.test(
      q,
    )
  if (!fechas.length && temas.length && preguntaPlazo) fechas.push({ tipo: 'dia', ...hoy })
  if (!fechas.length && temas.includes('ofertas') && /cuando|proxim|siguiente/.test(q))
    fechas.push({ tipo: 'dia', ...hoy })
  if (!fechas.length && temas.length && /cuando|fecha|plazo/.test(q))
    fechas.push({ tipo: 'curso', ano: inicioCurso(hoy) })
  if (!fechas.length) return
  const etiquetas = fechas.map(textoFecha)
  const mostrar = etiquetas.join(', ')
  const docs = []
  const agregar = (d) => {
    if (docs.length < 8 && !docs.some((v) => v.id === d.id)) docs.push(d)
  }
  const invalida = fechas.find((f) => f.tipo === 'invalida')
  if (invalida) {
    agregar(
      documento(
        'fechaInvalida',
        'Comprobación de la fecha',
        'El ' + textoFecha(invalida) + ' no existe. Comprueba el día y el mes.',
      ),
    )
  }
  const validas = fechas.filter((f) => f.tipo !== 'invalida')
  const mesesConsulta = new Set(validas.map((f) => f.mes).filter(Boolean))
  const marcos = validas.filter((f) => f.tipo === 'curso')
  const especificas = validas.filter((f) => f.tipo !== 'curso')
  const calendario = especificas.length ? especificas : marcos
  const concretas = calendario.filter((f) => f.tipo !== 'dia')
  const foco = concretas.length ? concretas : calendario
  const anios = new Set(foco.map(cursoDe))
  if (temas.includes('curso'))
    for (const ano of marcos.length ? marcos.map((f) => f.ano) : anios)
      agregar(
        cursoAcademico(
          ano,
          foco.some((f) => f.tipo === 'verano'),
        ),
      )
  if (temas.includes('practicas')) {
    const verano = foco.filter((f) => f.tipo === 'verano' || f.mes === 7 || f.mes === 8)
    const periodos = verano.length ? verano : foco
    for (const f of periodos) {
      const ano = f.mes === 9 && /actas|verano|agosto/.test(q) ? f.ano - 1 : cursoDe(f)
      if (
        f.tipo === 'verano' ||
        f.tipo === 'curso' ||
        [7, 8].includes(f.mes) ||
        /actas|verano|agosto|curricular/.test(q)
      )
        agregar(practicas(ano))
      else agregar(cursoAcademico(ano))
    }
  }
  if (temas.includes('matricula')) {
    const cursos = marcos.length
      ? marcos.map((f) => f.ano)
      : foco.map((f) => (f.mes === 7 ? f.ano : cursoDe(f)))
    for (const ano of cursos) agregar(matricula(ano, hoy))
  }
  if (temas.some((t) => t.endsWith('TFG'))) {
    // En septiembre empieza otro curso, pero la convocatoria de defensa cierra el anterior.
    const cursos = new Set(
      foco.map((f) =>
        f.mes === 9 && (temas.includes('defensaTFG') || temas.includes('honorTFG')) ? f.ano - 1 : cursoDe(f),
      ),
    )
    for (const ano of cursos) for (const d of tfg(ano, hoy, temas, mesesConsulta)) agregar(d)
  }
  if (temas.includes('ofertas')) for (const f of calendario) if (f.mes) agregar(ofertas(f))
  const principal = foco.find((f) => f.mes === 9 && temas.includes('defensaTFG')) ?? foco.at(-1)
  const memoria = principal && { periodo: principal, tramites: temas }
  const septiembreFinal =
    principal?.mes === 9 &&
    marcos.some((m) => m.ano === principal.ano - 1) &&
    temas.includes('defensaTFG') &&
    !calendarios[principal.ano - 1]
  // La convocatoria de septiembre al inicio del curso consultado puede estar
  // publicada bajo el curso anterior, aunque falte el calendario del nuevo.
  if (septiembreFinal) {
    const anterior = principal.ano - 2
    const c = calendarios[anterior]
    if (c?.convocatorias.some(([, defensa]) => defensa.some((d) => dia(d).mes === 9)))
      agregar(
        documento(
          'septiembreInicio' + (anterior + 1),
          'FECEM · convocatoria del curso anterior',
          'La defensa de TFG publicada para septiembre de ' +
            (anterior + 1) +
            ' corresponde al curso ' +
            curso(anterior) +
            '. Esa convocatoria no acredita las fechas del curso siguiente.',
          c.tfg,
        ),
      )
  }
  const orden = !septiembreFinal && continuar && principal && compararPeriodos(principal, previa.periodo)
  const comparacion =
    orden &&
    textoFecha(principal) +
      ' es ' +
      orden +
      ' a ' +
      textoFecha(previa.periodo) +
      ' (periodo de la consulta anterior).'
  const inicioTardio =
    orden === 'posterior' &&
    previa.tramites.includes('defensaTFG') &&
    /\b(?:empez\w*|empiez\w*|inici\w*|comenz\w*|comienz\w*)\b/.test(q) &&
    !/\b(?:practicas|otro (?:trabajo|tfg|tema))\b/.test(q)
  const contexto = documento(
    'fechaConsulta',
    'Interpretación temporal de la consulta en Zaragoza',
    'Hoy es ' +
      textoFecha(hoy) +
      '. Referencias interpretadas para esta pregunta: ' +
      mostrar +
      '. Son referencias de tiempo, no plazos oficiales.' +
      (septiembreFinal
        ? ' Si se refiere a septiembre al cierre del curso ' +
          curso(principal.ano - 1) +
          ', el mes sería septiembre de ' +
          principal.ano +
          '. Al comienzo de ese curso sería septiembre de ' +
          (principal.ano - 1) +
          '. Son dos interpretaciones. No hay convocatoria de cierre verificada.'
        : '') +
      (comparacion ? ' ' + comparacion : '') +
      (inicioTardio
        ? ' Si se mantiene el depósito o la defensa anterior, ese inicio llegaría tarde. Verifica si se pretende cambiar de convocatoria.'
        : ''),
  )
  return {
    fechas: validas,
    diasRelativos: diasRelativos(q, hoy)
      .filter((f) => f.tipo === 'dia' && clave(f) !== clave(hoy))
      .map(textoFecha),
    etiquetas,
    documentos: [contexto, ...docs],
    memoria,
    temas,
    comparacion,
    inicioTardio,
    septiembreFinal,
  }
}

// Para la guía sin conexión y los clientes anteriores a la ventana firmada.
// Solo se reconstruye con preguntas del usuario, nunca con respuestas del cliente.
export function agendaDeHistorial(history, hoy) {
  let anterior
  for (const { question } of history.slice(-4)) {
    if (/cambio de tema|olvida lo anterior|empezamos de cero/.test(normalize(question))) anterior = undefined
    anterior = agendaConsulta(question, hoy, anterior)?.memoria
  }
  return anterior
}

// Las consultas documentales, los ejemplos y los requisitos conservan su respuesta propia.
const fichasCalendario = new Set([
  'verano',
  'plazos',
  'calendarioOfertas',
  'matricula',
  'matriculaCurriculares',
  'dosPlazos',
  'otroCursoPracticas',
  'cuandoTFG',
  'plazosTFG',
  'honorTFG',
  'otroCurso',
  'defensa',
  'deposito',
  'lineas',
  'aclararTema',
  'aclararCalendario',
  'acceso',
  'plazas',
  'tfg',
  'practicas',
  'calificaciones',
  'combinacion',
])

// Contrasta el día o mes que propone el estudiante con el depósito de una
// convocatoria concreta. No se extrapola el periodo a otra convocatoria.
function estadoDeposito(agenda, q) {
  if (!agenda.temas.includes('defensaTFG') || !/deposit|subir|subo|entregar/.test(q)) return ''
  const periodo = agenda.memoria.periodo
  if (!periodo?.mes || agenda.documentos.filter((d) => d.id.startsWith('convocatorias')).length !== 1)
    return ''
  const tabla = calendarios[periodo.mes === 9 ? periodo.ano - 1 : cursoDe(periodo)]
  if (!tabla) return ''
  const filas = tabla.convocatorias.filter(([, defensa]) =>
    defensa.some((iso) => {
      const f = dia(iso)
      return f.mes === periodo.mes && f.ano === periodo.ano
    }),
  )
  if (filas.length !== 1) return ''
  const [desde, hasta] = filas[0][0].map(dia)
  const propuesta = agenda.fechas.find(
    (f) =>
      f !== periodo &&
      (f.tipo === 'dia' ||
        (f.tipo === 'mes' && /(?:deposit\w*|subo|subir|entregar)(?:\s+\w+){0,4} en /.test(q))),
  )
  if (!propuesta) return ''
  const orden = compararPeriodos(propuesta, { tipo: 'mes', ano: hasta.ano, mes: hasta.mes })
  const fuera =
    propuesta.tipo === 'dia'
      ? clave(propuesta) < clave(desde) || clave(propuesta) > clave(hasta)
      : orden === 'posterior' ||
        compararPeriodos(propuesta, { tipo: 'mes', ano: desde.ano, mes: desde.mes }) === 'anterior'
  const cuando = (propuesta.tipo === 'dia' ? 'el ' : 'en ') + textoFecha(propuesta)
  return fuera ? 'Depositar ' + cuando + ' queda fuera de plazo para esa defensa. ' : ''
}

export function calendarioLocal(key, question, history, hoy, anterior, ficha) {
  const q = normalize(question)
  const pertinente =
    fichasCalendario.has(key) ||
    (key === 'horas' && /periodo no lectivo/.test(q)) ||
    (key === 'pendiente' && /sigma|inscri\w* en ofertas/.test(q)) ||
    (key === 'extra' && /actas|evaluacion/.test(q)) ||
    key === 'cvEntidad'
  if (!pertinente) return
  const previo = anterior ?? agendaDeHistorial(history, hoy)
  const agenda = agendaConsulta(question, hoy, previo)
  if (!agenda) return
  const { etiquetas, documentos, temas } = agenda
  const texto = etiquetas.join(', ')
  if (key === 'extra' && /actas/.test(q))
    return {
      answer:
        'El plazo de actas de las prácticas curriculares no determina el final de las extracurriculares. Para ' +
        texto +
        ', confirma con UNIVERSA las fechas de tu estancia y consulta el Anexo I.',
      refs: ['normativa', 'estudiantes'],
    }
  if (key === 'cvEntidad' && ficha && agenda.memoria?.periodo.mes)
    return {
      answer: 'Para ' + texto + ', confirma con UNIVERSA el calendario vigente. ' + ficha.answer,
      refs: ficha.refs,
    }
  if (agenda.inicioTardio)
    return {
      answer:
        'El ' +
        agenda.comparacion +
        ' Si mantienes esa convocatoria, empezar entonces sería demasiado tarde. Si cambias de convocatoria, comprueba su calendario de depósito y defensa.',
      refs: ['tfgCentro'],
    }
  if (!temas.length && key === 'matriculaCurriculares' && ficha && agenda.memoria?.periodo.tipo === 'curso')
    return {
      answer:
        'Para el ' + texto + ', revisa el plan de estudios y los requisitos de tu grado. ' + ficha.answer,
      refs: ficha.refs,
    }
  if (
    !temas.length &&
    !previo &&
    etiquetas.length === 1 &&
    !texto.startsWith('año') &&
    (/^(?:¿?y )?(?:¿?(?:en |para |el |este |el proximo )?)[a-z]+(?: (?:de )?20\d\d)?\??$/.test(q) ||
      (key === 'practicas' && /cuando|plazos?|fechas?/.test(q)))
  )
    return {
      answer:
        'Si te refieres a ' +
        texto +
        (key === 'practicas'
          ? ', ¿quieres inscribirte en una oferta de SIGMA o matricular la asignatura de prácticas?'
          : ', ¿quieres consultar las prácticas, la matrícula o la convocatoria de TFG?'),
      refs: [],
    }
  const docs = documentos.slice(1)
  if (!docs.length) return
  if (
    !previo &&
    !/\b(?:verano|este (?:curso|ano|mes)|proximo|siguiente|que viene|pasado|ahora|todavia|hoy|ayer|manana|del? 20\d\d|en 20\d\d|a tiempo|segundo semestre|cuando|fecha|defend\w+|deposit\w+)\b/.test(
      q,
    ) &&
    !meses.some((m) => q.includes(m))
  )
    return
  const respuesta = docs.map((d) => d.texto).join('\n\n')
  if (respuesta.length > 1800)
    return {
      answer: 'Hay varios plazos para esos periodos. ¿Qué trámite y curso quieres comprobar primero?',
      refs: ['calendarioUZ'],
    }
  if (agenda.septiembreFinal) {
    const ano = agenda.memoria.periodo.ano
    const anterior = docs.find((d) => d.id.startsWith('septiembreInicio'))
    return {
      answer:
        'El curso ' +
        curso(ano - 1) +
        ' empieza, como orientación, en septiembre de ' +
        (ano - 1) +
        '. Si preguntas por una posible defensa al cierre de ese curso, te referirías a septiembre de ' +
        ano +
        '. No tengo verificada la convocatoria de cierre ni sus fechas de depósito y defensa.' +
        (anterior ? ' ' + anterior.texto : ''),
      refs: ['tfgCentro', ...(anterior?.refs || []), 'calendarioUZ'],
    }
  }
  const prefijo = etiquetas.every((e) => respuesta.toLowerCase().includes(e))
    ? ''
    : 'Interpreto que preguntas por ' + texto + '.\n\n'
  const aviso = estadoDeposito(agenda, q)
  return { answer: aviso + (aviso ? '' : prefijo) + respuesta, refs: docs.flatMap((d) => d.refs) }
}
