// Las cifras son las reglas de las fuentes. Se aplican solo si la pregunta identifica
// expresamente la magnitud. Un curso, una edad o un código nunca se tratan como créditos.
// Sumar solo cantidades adicionales y explícitas. «Hasta 500», «150 de las
// 400» o una jornada semanal describen magnitudes distintas.
export function periodosExtra(c) {
  if (!c.extra || c.curr || c.tfg || c.grad || c.entidad) return
  let { q, last } = c
  const nuevoCurso =
    c.follow &&
    /^(?:y )?(?:que (?:pasa|ocurre) )?si (?:cambio de curso|es (?:en )?otro curso|son (?:en |de )?cursos distintos|es el curso que viene)$/.test(
      q,
    )
  if (nuevoCurso) {
    q = last
    last = c.prior[1] || ''
  }
  const dosTurnos =
    c.follow &&
    !/\b(?:he hecho|llevo|hice|realice|complete|he realizado|he completado)\b/.test(q) &&
    /^(?:y )?(?:ahora )?(?:(?:podria|puedo) )?(?:(?:hacer|sumar|ampliar|anadir|seguir) )?(?:otras? \d{1,3}\b|\d{1,3} *(?:h\b|horas\b|mas\b))/.test(
      q,
    ) &&
    /extracurr|\bextra\b/.test(last) &&
    !/\bcurricul|tf[gm]/.test(last)
  const texto = dosTurnos ? last + ' ' + q : q
  if (/\b(?:curricular(?:es)?|tf[gm]|inaem|arraigo|enlazar)\b/.test(texto)) return
  if (
    /\d+[.,]\d+|al dia|diarias?|al mes|mensual|por mes|por dia|semana|restantes|faltan|quedan|de las que|incluid|hasta |en total|(?:menos|mas) de|aproximad|como (?:maximo|minimo)|(?:entre|de) \d+ (?:y|a) \d+/.test(
      texto,
    )
  )
    return
  const hechas = texto.match(
    /\b(?:he hecho|llevo|hice|realice|complete|he realizado|he completado|termine) (?:ya )?(\d{1,3}) *(?:h|horas)\b/,
  )
  if (!hechas || (texto.match(/\b\d+\s*(?:h|horas)\b/g) || []).length > 2) return
  const despues = texto.slice(hechas.index + hechas[0].length)
  const otras = despues.match(
    /\b(?:otras |(?:hacer|sumar|anadir|ampliar|seguir|realizar) (?:otras )?)(\d{1,3}) *(?:horas\b|h\b|mas\b)|\b(\d{1,3}) *(?:horas |h )?mas\b|\botras (\d{1,3})(?= en (?:la misma|otra|el mismo)| este curso|$)/,
  )
  if (!otras || /\b(?:ects|euros?|dias|meses|creditos|alumnos?)\b/.test(despues.slice(otras.index))) return
  const a = Number(hechas[1]),
    b = Number(otras[1] || otras[2] || otras[3])
  if (
    !a ||
    !b ||
    /\b(?:minutos|semanas|cursos|veces|practicas|clases|asignaturas|personas|anos) mas\b/.test(despues)
  )
    return
  return {
    a,
    b,
    cambioCurso:
      nuevoCurso ||
      /(?:curso|ano) (?:pasado|anterior|siguiente|proximo|que viene)|otro curso|cursos? (?:diferentes|distintos)|(?:siguiente|proximo) curso/.test(
        texto,
      ),
  }
}
function saldoHoras({ a, b, cambioCurso }) {
  const total = a + b
  const cuenta = a + ' + ' + b + ' suman ' + total + ' horas. '
  if (cambioCurso) {
    return (
      cuenta +
      'Si corresponden a cursos académicos distintos, el límite por curso se calcula por separado. ' +
      (total > 500
        ? 'En una misma entidad superarías el tope de 500 horas. '
        : 'Comprueba también el acumulado en la misma entidad. ')
    )
  }
  if (total > 500)
    return (
      cuenta +
      'Si ambas son extracurriculares del mismo curso, superarías el máximo en ' +
      (total - 500) +
      ' horas aunque cambies de entidad. '
    )
  const cautela =
    b < 100
      ? ' Si las horas adicionales son una práctica independiente, consulta el mínimo de 100 horas con UNIVERSA.'
      : ''
  return (
    cuenta +
    'Si ambas son extracurriculares del mismo curso, ' +
    (total === 500 ? 'alcanzarías el máximo' : 'quedarías por debajo del máximo') +
    '. Eso no garantiza que se autorice la segunda práctica.' +
    cautela +
    ' '
  )
}
export function concretar(c, main) {
  const { q } = c
  if (
    ['extra', 'modalidades', 'matriculaCurriculares', 'comprobarMatricula'].includes(main.key) &&
    !/master|tfm|(?:me )?(?:faltan|quedan)|pendient|(?:mas|menos) de|entre |(?:\d+)(?: ects)? (?:o|y|a) \d+|asignatura de \d+|reconoc|\d+[.,]\d+/.test(
      q,
    )
  ) {
    const input =
      q.match(/\b(?:tengo|llevo|he aprobado|he superado|con) (?:ya )?(\d{1,3}) ects\b/) ||
      ((q.match(/\b\d{1,3} ects\b/g) || []).length === 1 && q.match(/\b(\d{1,3}) ects\b/)) ||
      (c.prac &&
        !/\b(?:horas|dias|anos|examenes|alumnos|personas|ects|asignaturas aprobadas)\b/.test(q) &&
        q.match(/\b(?:llevo|tengo|con) (\d{2,3}) (?:aprobados|superados)\b/)) ||
      (c.follow &&
        c.prior.some((s) => /creditos|ects/.test(s)) &&
        q.match(/^(?:ahora |y )?(?:si tengo |tengo |con )(\d{2,3})$/))
    if (input && /tengo|superad|aprob|llevo|ya he|inscri|con \d|puedo (?:hacer|empezar)/.test(q)) {
      const n = Number(input[1])
      const min = main.key === 'extra' ? 90 : main.key === 'matriculaCurriculares' ? 120 : null
      let conclusion = ''
      if (n <= 360 && min) {
        const origen =
          min === 90
            ? 'el requisito de créditos de UNIVERSA para extracurriculares de grado'
            : 'la cifra de referencia del resumen de la Facultad para curriculares'
        conclusion =
          'Si son ' +
          n +
          ' créditos ya superados, ' +
          (n < min ? 'no alcanzas ' : 'alcanzas ') +
          origen +
          '. '
        if (n >= min) conclusion += 'Esto por sí solo no garantiza admisión. '
      } else if (n <= 360) {
        conclusion =
          n < 90
            ? 'Si tienes ' + n + ' créditos superados, estás por debajo de las dos referencias de grado. '
            : n < 120
              ? 'Con ' +
                n +
                ' créditos superados alcanzas la referencia de extracurriculares, pero no la de curriculares del resumen de la Facultad. '
              : 'Si tienes ' +
                n +
                ' créditos superados, alcanzas ambas referencias numéricas de grado. Aún tienes que comprobar los demás requisitos. '
      }
      if (conclusion) main.answer = conclusion + main.answer
    }
  }
  if (['extra', 'sumaHoras'].includes(main.key) && !c.curr && !c.tfg) {
    const periodos = periodosExtra(c)
    if (periodos) {
      main.answer = saldoHoras(periodos) + main.answer
      return main
    }
    const horas = q.match(/\b(\d{1,4}) *(?:h|horas)\b/)
    if (
      horas &&
      (q.match(/\b\d+ *(?:h|horas)\b/g) || []).length === 1 &&
      !/(\d+)(?: horas)? (?:a|y|o|mas) \d+|dos (?:cursos|anos|sitios)|suma|ya (?:he|llevo)|\d+[.,]\d+|menos de|mas de|al dia|diarias?|al mes|mensual|por mes|por dia|semana|restantes|faltan|quedan|acumul|de las que|ya he hecho/.test(
        q,
      )
    ) {
      const n = Number(horas[1])
      if (n > 500 || n < 100)
        main.answer =
          'Si propones una sola práctica extracurricular de ' +
          n +
          ' horas en un curso, queda fuera del intervalo publicado por UNIVERSA. ' +
          main.answer
    }
  }
  if (
    main.key === 'pendientes' &&
    /(?:me (?:quedan|faltan)|tengo pendientes?|pendientes? de superar) \d+ ects/.test(q) &&
    /aparte|ademas|sin (?:el |contar)|sin incluir/.test(q) &&
    !/incluido el tfg|\d+[.,]\d+/.test(q)
  ) {
    const n = Number(
      q.match(/(?:me (?:quedan|faltan)|tengo pendientes?|pendientes? de superar) (\d+) ects/)[1],
    )
    if (n > 12)
      main.answer =
        'Si esos ' + n + ' ECTS son adicionales al TFG, superarías el máximo general. ' + main.answer
  }
  if (
    main.key === 'enlazar' &&
    !/menor|mayor|menos de|mas de|experiencia de|titulacion de|\d+ (?:o|y|a) \d+/.test(q)
  ) {
    const edad = Number(q.match(/\b(?:tengo|con|he cumplido|tendre|si tengo) (\d{2}) anos\b/)?.[1])
    if (edad > 30)
      main.answer =
        'Con esa edad superarías el máximo publicado para Enlazar, incluso con la ampliación. ' + main.answer
    else if (edad > 25)
      main.answer = 'Con esa edad la ampliación exige ser beneficiario de Garantía Juvenil. ' + main.answer
  }
  return main
}

// Solo se combinan dos peticiones diferenciadas. Se conserva la respuesta especializada
// si la separación cambiaría un requisito o duplicaría la información.
const aisladas =
  /(?:plaza|cupo|vacante|borrador|ejemplo|defendid|caso real|preparame|convenio.*tfg|tfg.*convenio|(?:se )?diferenc|calendario|califica|convocatoria|(?:elige|elijo).*linea)/
const accion = /(?:solicito|inscrib|apunto|busc|donde (?:se )?(?:mira|veo|consulto)|tramito|sigma)/
const pago = /remuner|paga(?:n|d[oa])|cobr|sueldo|beca/
const duracion = /horas|duracion|cuanto duran/
const compatibles = new Set([
  'extra',
  'equivalencia',
  'horas',
  'sumaHoras',
  'pago',
  'practicas',
  'plazos',
  'registro',
  'filtros',
  'matricula',
  'matriculaCurriculares',
  'comprobarMatricula',
  'modalidades',
  'convenio',
  'firmaConvenio',
  'cuestionarioEstudiante',
  'encuestaAlumno',
  'guionMemoria',
  'subirMemoria',
  'evaluacion',
  'reunionesPractica',
  'lineas',
  'plazosTFG',
  'deposito',
  'tfg',
  'formato',
  'defensa',
  'pendientes',
  'formalizar',
  'seguro',
  'nuss',
  'asignacionTutor',
  'autocandidatura',
  'contactoGeneral',
  'contactoUniversa',
  'curriculo',
])
export function combinar(c, main, resolver) {
  const { q } = c
  if (
    c.grad ||
    (main.key === 'sumaHoras' && periodosExtra(c)) ||
    aisladas.test(q) ||
    !/[?¿]|\by\b/.test(c.original)
  )
    return main
  if (main.key === 'pago' && accion.test(q) && !c.entidad) {
    main.refs.push('estudiantes', 'estudianteCV')
    main.answer +=
      '\n\nPara solicitar una oferta, entra en SIGMA desde UNIVERSA, selecciona con «+» y confirma la solicitud con tu CV. Comprueba los plazos de inscripción en la convocatoria.'
    return main
  }
  if (
    pago.test(q) &&
    duracion.test(q) &&
    (['extra', 'horas', 'equivalencia', 'sumaHoras'].includes(main.key) ||
      /horas presenciales/.test(main.answer))
  ) {
    main.answer +=
      '\n\nLa remuneración depende de la oferta. Puede haber una ayuda al estudio. Confirma las condiciones con la entidad antes de aceptar.'
    main.refs.push('entidades')
    return main
  }
  const partes = c.original.split(
    /\?\s*(?:[yY]\s+)?¿?\s*(?=\p{L})|\s+y\s+¿?(?=(?:c[uú]ando|d[oó]nde|c[oó]mo|qu[eé] (?:d[ií]as|necesito)|qui[eé]n|cu[aá]ntas? horas)\b)/iu,
  )
  if (partes.length !== 2 || partes.some((p) => p.trim().length < 8)) return main
  const a = resolver(partes[0], [])
  const b = resolver(partes[1], [{ question: partes[0], answer: a.answer }])
  if (
    !compatibles.has(a.key) ||
    !compatibles.has(b.key) ||
    a.key === b.key ||
    [a, b].some((m) => m.key === 'contactoGeneral' || /Por privacidad/.test(m.answer))
  )
    return main
  if (a.answer.length + b.answer.length > 1450 || ![a.key, b.key].includes(main.key)) return main
  const refs = [a.refs[0], b.refs[0], ...a.refs.slice(1), ...b.refs.slice(1)]
  return {
    key: main.key,
    answer: a.answer + '\n\n' + b.answer,
    refs: [...new Set(refs.filter(Boolean))],
    suggestions: b.suggestions || a.suggestions,
  }
}
