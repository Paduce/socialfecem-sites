import { identifica, gradoDe, cursoNoVerificado } from './planes.js'

// Solo las asignaturas de 2026-27 cuya guía se ha comprobado. El plan y el
// código importan, en especial para la entrega al director y para DADE.
export const guias = [
  ['ADE', 448, 27331, 'guiaADE'],
  ['MIM', 450, 27632, 'guiaMIM'],
  ['FICO', 449, 27531, 'guiaFICO'],
  ['Economía', 417, 27431, 'guiaECO'],
  ['DADE', 432, 30650, 'guiaDADE'],
]
const criterio =
  /(?:cuanto|que parte|como|porcentaje|peso|pondera|criterios|puntos).*(?:pesa|vale|puntua|calcula|distribuye|puntuan|evalua|nota|califica|pondera|cuenta|puntos|memoria escrita|evaluacion|defensa)|peso de|(?:evaluacion|nota).*(?:partes|porcentaje|criterios|pesa|calcula|pondera)|(?:40|30|70) ?%/
const antelacion =
  /antelacion|antes del? (?:la )?(?:fecha|inicio|plazo|deposit[ao])|(?:entreg|pasar|paso |pase |envi|dar|mand|tiene que tener|recibir).*(?:al tutor|mi tutor|director|directora|direccion|quince dias|15 dias)|(?:tutor|director).*(?:entreg|antelacion|fecha|recibir|plazo)|(?:15|quince) dias (?:antes|lectivos|naturales)/
const duracion =
  /(?:cuanto dura|cuanto tiempo|tiempo tengo|minutos|duracion|tiempo para).*(?:defen|presenta|exponer|exposicion)|(?:exposicion|presentacion|defensa).*(?:dura|tiempo|minutos)/
const seguimiento =
  /^(?:y |ahora |en realidad )?(?:en |el |para |soy de |estudio |curso |en el |solo |grado de )?(?:ade|mim|fico|economia|dade(?: (?:de )?(?:ade|derecho))?|(?:el de )?derecho|(?:plan )?\d{3}|\d{5})$/
const seleccionar = ['ADE', 'MIM', 'FICO', 'Economía', 'DADE']

export function guiaDocente(c) {
  const { q, prior, tfg, tfm, follow } = c
  const anterior = follow && seguimiento.test(q) ? prior.find((s) => !seguimiento.test(s)) || '' : ''
  const texto = anterior ? anterior + ' ' + q : q
  const info = identifica(q)
  if (!tfg && !info.tfg && !/\btfg\b/.test(anterior)) return
  if (
    /hacer (?:una )?encuesta|encuestar|voy a entrevistar|entrevistar a|pasar (?:un |una )?(?:encuesta|cuestionario)|declaracion responsable|comite de etica|recoger datos|recojo datos|\bcein\b|test de privacidad/.test(
      q,
    )
  )
    return [
      'cein tfgNorma tfgCentro',
      'Para comenzar el TFG o TFM necesitas matrícula previa (artículo 9.2 de la Facultad). Antes de recoger datos o entrevistar a personas para un TFG o TFM, revisa el diseño con tu dirección. Para la interacción con personas o la recogida de sus datos con fines no biomédicos, la CEIN publica un procedimiento de declaración responsable. Consulta el modelo de trabajos académicos, firmado por tutoría y estudiante. La solicitud se remite a la CEIN por REGTEL con la declaración y el test de privacidad. Confirma los requisitos aplicables antes de empezar. No incluyas datos de participantes en el chat.',
    ]
  if (
    /defen|exposicion|presentaci|presentar/.test(q) &&
    /online|remot|telematic|videollamada|videoconferencia|distancia|desde (?:alli|otra ciudad|fuera|el extranjero)/.test(
      q,
    )
  )
    return [
      'tfgCentro tfgNorma',
      'La defensa telemática se debe solicitar. La resolución enlazada en «Defensa telemática de los TFG/TFM» indica que se solicite dentro del plazo fijado por el centro o, si no lo fija, al depositar el trabajo. Consulta las condiciones y el formulario con Secretaría antes del depósito. Estar de movilidad no implica autorización automática.',
    ]
  if (/portada|plantilla (?:de |del )?(?:tfg|tfm)|latex/.test(q)) {
    if (tfm)
      return [
        'biblioteca tfgCentro',
        'La Biblioteca ofrece un modelo de portada de TFM en Word y modelos LaTeX. Utiliza el del máster y comprueba las instrucciones de tu programa y su coordinación.',
      ]
    return [
      'biblioteca tfgFormato tfgCentro',
      'La Biblioteca ofrece el «Modelo portada Trabajo Fin de Grado» en Word y modelos LaTeX. En la Facultad, el apartado 4.1 de las directrices de formato pide el título del trabajo, la titulación y la dirección del TFG en la portada. En la página siguiente se incluyen también la autoría, los títulos en español e inglés y los resúmenes.',
    ]
  }
  if (
    tfm ||
    /sin director|no (?:consigo|encuentro|tengo).*director|se me (?:ha )?pasado|elegir linea|practicas? (?:curriculares|extra)|memoria de practicas|(?:avala|apruebo|aprobado|suspendo|suspend|firma|me quedan|reclam|revision|impugna|honor|publica.*nota|se comunica|se sabe|cuando.*nota|cuantas veces|convocatorias|convenio|meses|estancia|cuenta igual)/.test(
      texto,
    )
  )
    return
  const tiempo = duracion.test(texto)
  const entrega =
    antelacion.test(texto) &&
    !/empezar el tfg|sin matricul|presentar la solicitud|solicitud de director/.test(texto)
  const puntos =
    criterio.test(texto) &&
    !/defender|cuant[oa]s? (?:creditos?|ects|horas|paginas|dias)|vale la pena|cuesta|dinero|como se defiende|normativa|quien|cuantas veces|cuant[ao].*convocatoria/.test(
      texto,
    )
  const previo =
    follow && !info.degree && !gradoDe(q) ? prior.find((s) => gradoDe(s) || identifica(s).degree) || '' : ''
  const dato = previo && !info.plan && !info.codigo ? identifica(previo) : info
  const grado = gradoDe(q) || dato.degree || gradoDe(previo)
  if (
    /\bingles\b|en castellano|idioma de (?:la memoria|mi tfg|redaccion)/.test(texto) &&
    !/resumen|abstract|titulo (?:del tfg |en )|portada|grupo de trabajo|ponderaci|porcentaje/.test(texto) &&
    /(?:escribir|escrit|puedo|hacer|redact|presentar|memoria|idioma|defen|tfg en)/.test(texto)
  ) {
    if (cursoNoVerificado(texto) || dato.conflicto || dato.tfg === false) return 'otroCurso'
    if (grado === 'Economía' && (!dato.plan || dato.plan === 417) && !/\b692\b/.test(texto))
      return [
        'guiaECO tfgCurso tfgCentro',
        'En Economía, la guía docente 2026-27 de la asignatura 27431 (plan 417, apartado 5) exige la memoria escrita en castellano. Para la defensa del TFG en inglés, la Facultad solo contempla al alumnado matriculado en el grupo de ADE en inglés. El idioma del resumen se regula aparte. Si tu plan es otro, confirma la guía correspondiente con Secretaría.',
      ]
    return 'ingles'
  }
  const derecho =
    dato.codigo === 30526 ||
    ((!grado || grado === 'DADE') && /(?:de|en|el de) derecho\b(?! y ade)|^derecho$/.test(q))
  if (!tiempo && !entrega && !puntos && !(derecho && /memoria|extension|formato|defensa/.test(texto))) return
  const explicito = (dato.plan && !dato.codigo) || dato.tfg
  if (
    cursoNoVerificado(texto) ||
    dato.conflicto ||
    dato.tfg === false ||
    /\b20(?:2[89]|[3-9]\d)\b/.test(texto)
  )
    return [
      'tfgCentro',
      'No tengo verificados estos criterios para esa combinación de curso, plan y asignatura. Revisa la guía docente de tu matrícula y consulta a tu dirección.',
    ]
  if (grado === 'DADE' && derecho && (!dato.plan || dato.plan === 432))
    return [
      'guiaDer curso432',
      'Para la asignatura 30526 de Derecho en DADE, plan 432, la guía de 2026-27 indica una memoria de al menos 8.000 palabras, con un máximo sugerido de 13.000. La exposición oral en defensa pública no debe superar diez minutos. La memoria pesa el 70 % y la defensa el 30 %. Se exige como mínimo la mitad de la puntuación de cada parte. Para el TFG de ADE en DADE se aplica otra guía.',
    ]
  if (tiempo)
    return [
      'tfgNorma tfgCentro',
      'No he podido verificar un número de minutos común para la presentación oral de todos los TFG de la Facultad. La defensa ordinaria se acuerda con la dirección dentro del periodo oficial. Comprueba el tiempo de exposición y las preguntas con tu dirección y en la guía docente de tu asignatura. El máximo de la exposición de prácticas no se traslada al TFG.',
    ]
  if (derecho && !grado)
    return [
      'guiaDer tfgCentro',
      '¿Te refieres al TFG de Derecho de DADE, plan 432, asignatura 30526? Solo puedo comprobar esa guía de Derecho, sin extrapolarla a otras titulaciones o planes.',
    ]
  if (!grado)
    return [
      'tfgCentro tfgCurso',
      (entrega
        ? 'La entrega de la memoria al director va antes del depósito oficial. La antelación y la forma de contar los días cambian según la asignatura.'
        : 'El peso de cada parte se consulta en la guía docente del TFG. SocialFECEM no cambia el baremo ni garantiza una nota.') +
        ' ¿De qué titulación y plan es tu TFG? Si estás en DADE, distingue el trabajo de ADE del de Derecho.',
      seleccionar,
    ]
  const guia = guias.find(([g, p]) => grado === g && (!explicito || dato.plan === p))
  if (!guia)
    return [
      'tfgCentro',
      'No tengo una guía docente del TFG verificada para ese plan en 2026-27. Consulta las condiciones de la asignatura de tu matrícula con la Facultad. No extrapoles plazos o porcentajes de otro plan.',
    ]
  const [, plan, codigo, key] = guia
  const nombre = grado === 'DADE' ? 'ADE en DADE' : grado
  const inicio =
    'Para el TFG de ' + nombre + ' del plan ' + plan + ' (' + codigo + '), según la guía docente 2026-27, '
  const preciso =
    grado === 'ADE'
      ? 'la memoria escrita debe llegar a la dirección con al menos 15 días de antelación a la fecha prevista de depósito. Este apartado no especifica si son lectivos. Confirma el cómputo y la fecha con tu dirección.'
      : 'hay que entregar la memoria a la dirección al menos 15 días lectivos antes de que empiece el plazo de depósito. No cuentes desde el último día del plazo. Acordad la fecha teniendo en cuenta el calendario lectivo.'
  const otro = grado === 'DADE' ? ' Para el trabajo de Derecho hay una guía distinta.' : ''
  if (entrega) return [key + ' tfgCurso tfgNorma', inicio + preciso + otro]
  return [
    key + ' tfgNorma',
    inicio +
      'la planificación y el desarrollo pesan un 40 %, la memoria escrita un 30 % y la presentación y defensa un 30 %. La vinculación a SocialFECEM no garantiza nota. Comprueba que tu código y curso coinciden.' +
      otro,
  ]
}
