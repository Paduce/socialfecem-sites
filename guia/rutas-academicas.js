import { idea, propuestas } from './propuestas.js'
import { fin } from './contexto.js'

function estancia(c) {
  const { q, area, prior, explicitTF } = c
  const elipsis = /^(?:y )?(?:que pasa )?(?:(?:con|si son|de) )?(\d+(?:[,.]\d+)?)$/
  const previous = explicitTF
    ? ''
    : prior.find((s) => /\d+(?:[,.]\d+)? ects/.test(s) || fin.test(s) || elipsis.test(s)) || ''
  const csic =
    (/\bcsic\b/.test(q) && !/fuera del csic|no .*csic/.test(q)) ||
    (!explicitTF &&
      /\bcsic\b/.test(prior.find((s) => /\bcsic\b|otra entidad|otra empresa/.test(s) || fin.test(s)) || '') &&
      !/otra (?:empresa|entidad)|fuera del csic/.test(q))
  const number = (s) => s.match(/\b(\d+(?:[,.]\d+)?) ects\b/)?.[1]
  if (/\d+ ects.*\d+ ects/.test(q)) return 'estancia'
  const raw =
    number(q) || (!explicitTF && q.match(elipsis)?.[1]) || number(previous) || previous.match(elipsis)?.[1]
  if (!raw && !csic && c.tfm && /hora/.test(q))
    return [
      'estudiantes tfgCentro',
      'No tengo verificado un número fijo de horas en la entidad para un TFM. UNIVERSA publica máximos en meses según los ECTS y la entidad. Confirma con la coordinación del máster y con UNIVERSA la dedicación, las fechas y el trámite antes de empezar.',
    ]
  if (!raw && !csic) return /hora/.test(q) ? 'estanciaHoras' : 'estancia'
  const credits = Number(raw?.replace(',', '.'))
  if (
    !csic &&
    (!Number.isInteger(credits) ||
      credits <= 0 ||
      credits > 60 ||
      /(?:menos|mas) de \d+ ects|\d+ (?:o|y|a) \d+ ects/.test(q))
  )
    return [
      'estudiantes practicas',
      'No puedo aplicar un tramo con seguridad a ese dato. UNIVERSA publica máximos para estancias de hasta 6 ECTS, de 7 a 15 y de más de 15. Confirma con UNIVERSA los créditos del trabajo y la entidad.',
    ]
  const months = csic || credits <= 6 ? 4 : credits <= 15 ? 6 : 8
  const subject = csic ? 'en el CSIC' : 'de ' + credits + ' ECTS'
  const detail = csic || months === 4 ? '' : ' En el CSIC el máximo es de 4 meses.'
  return [
    'estudiantes entidades',
    'Para una estancia específica de trabajo fin de estudios ' +
      subject +
      ', UNIVERSA indica un máximo de ' +
      months +
      ' meses. La estancia termina en la convocatoria de presentación.' +
      detail +
      (/hora|guia|profesor/.test(q)
        ? ' La orientación interna del proyecto menciona hasta 4 meses sin horas prefijadas, pero para el límite aplicable hay que seguir el tramo de UNIVERSA.'
        : '') +
      ' No es el límite de las prácticas ordinarias. Confirma la formalización antes de empezar.',
  ]
}

export function finEstudios(c) {
  const { q, tfg, tfm, docente, entidad, area, last } = c
  if (
    !tfg &&
    !/director.*moodle|moodle.*director|continuidad.*director|deposit[aor].*(?:trabajo|solicit@)|linea.*proyecto.*social/.test(
      q,
    )
  )
    return
  const tramites =
    /fecha|plazo|presentacion|deposit|defen(?:sa|der)|presentar\b|entreg|convocatoria|elijo|elegir|lineas?|moodle|plazo/
  const course = q.match(/\b(20\d\d|\d\d)\s*[\/–-]\s*(?:20)?(\d\d)\b/)
  const year = q.match(/\b20\d\d\b/)?.[0]
  if (tramites.test(q)) {
    if (course && (!course[1].endsWith('26') || course[2] !== '27')) return 'otroCurso'
    if (!course && year && (year !== '2027' || /\bcurso (?:academico )?2027\b/.test(q))) return 'otroCurso'
  }
  if (
    /(?:ano|curso) que viene|siguiente curso|proximo curso/.test(q) &&
    /fecha|plazo|vuelvo a presentar|cuando.*(?:presentar|entregar|defender)/.test(q)
  )
    return 'otroCurso'
  if (
    !tfm &&
    /deposit|entreg/.test(q) &&
    /(?:han |ha )?(?:terminad[oa]|cerrad[oa]|pasado|acabado|expirado)|(?:termino|cerro|paso|acabo|expiro) (?:ya )?el (?:plazo|periodo)|(?:plazo|periodo).*(?:ya termino|ya paso|ya cerro|ya acabo|expiro)|fuera de plazo|(?:entreg\w*|deposit\w*) (?:muy )?tarde\b|tardia|se me paso|ya no (?:esta|puedo)|periodo de gracia/.test(
      q,
    ) &&
    !/he terminado|tengo terminado|curso pasado|ano pasado|he acabado|he entregado|tarde o/.test(q)
  )
    return 'sinMargen'
  if (/\bpod\b|ordenacion docente/.test(q)) return 'podTFG'
  if (/revision|reclam|recurr|impugn/.test(q) && /nota|califica|evalu|defen|suspens/.test(q))
    return 'revisionTFG'
  if (/suspend|suspens|menos de (?:cinco|5)|no (?:he )?aprobad/.test(q)) return 'noAprobado'
  if (
    !tfm &&
    /quien.*\b(?:pone|decide|asigna|da) (?:mi |la )?nota|quien (?:me )?(?:evalua|califica|corrige|puntua)\b/.test(
      q,
    )
  )
    return 'defensa'
  if (/nota|califica/.test(q) && /comunic|cuando|cuanto tard|tardan|salen|public/.test(q)) return 'notaTFG'
  if (
    /codirect|codirig|director.*(?:extern|empresa|ong|entidad)|(?:responsable|tutor|profesional).*(?:dirig|director)|(?:dirigir|direccion).*(?:responsable|profesional|tutor de la (?:entidad|empresa))/.test(
      q,
    )
  )
    return 'externo'
  if (
    /pareja|grupo|entre (?:dos|tres)|somos (?:dos|tres|cuatro|[2-9])|coautor|equipo de (?:dos|tres)|con (?:mi|un|una) companer/.test(
      q,
    ) &&
    !/pertenec|ser miembro|formar parte|soy (?:un )?profesor|grupo.*ingles/.test(q)
  )
    return 'grupo'
  if (
    /antes de (?:la )?matricul|sin matricul|matricula previa|no (?:estoy|me he) matriculad|matricul.*antes|ya puedo (?:empezar|recoger)/.test(
      q,
    )
  )
    return 'antesTFG'
  if (
    /acceso abierto|repositorio|hacerlo publico|publicar|disponible para todo|colgarlo|leerlo|cualquiera.*(?:ver|leer)|(?:ver|leer).*cualquiera/.test(
      q,
    ) &&
    !/linea/.test(q)
  )
    return 'abierto'
  if (
    /declarar|herramientas?|uso de ia|inteligencia artificial generativa|chatgpt|puedo (?:usar|utilizar).*\bia\b|plagi|cit(?:ar|as|o) (?:las )?fuentes/.test(
      q,
    ) &&
    !/ejemplos|antecedentes/.test(q)
  )
    return 'autoria'
  if (
    /defen|presentar/.test(q) &&
    /sin (?:haber )?(?:terminad|aprobad|acabad)|falta (?:una|un)|no (?:he )?(?:terminado|aprobado) (?:el grado|todas)/.test(
      q,
    )
  )
    return 'pendientes'
  if (!tfm && /matricula de honor|\bmh\b|optar.*honor/.test(q)) return 'honorTFG'
  if (tfm && /deposit|entreg.*(?:tfm|memoria)|solicit@|deposita/.test(q) && !/defen.*tfg|misma.*fecha/.test(q))
    return 'depositoTFM'
  if (tfm && /defen|tribunal|convocatoria|quien (?:evalua|califica)|exposicion/.test(q)) return 'defensaTFM'
  if (!tfm && /exposicion oral|presentacion oral|defiende|es oral|tengo que exponer/.test(q)) return 'defensa'
  if (
    /plazos?|fecha|cuando|convocatoria|hasta (?:que|cuando)|en que mes|que dia|septiembre|julio|junio|febrero|marzo/.test(
      q,
    ) &&
    /deposit|defen|presentar|entreg|fecha.*(?:septiembre|junio|julio|febrero)/.test(q) &&
    !/cuantas|cuantas veces|honor/.test(q)
  )
    return tfm ? 'defensaTFM' : 'plazosTFG'
  if (c.follow && /deposit|entreg.*memoria/.test(last) && /cambi|correg|modifi|errata|error|sustituir/.test(q))
    return tfm ? 'tfm' : 'deposito'
  if (
    /deposit|solicit@|cambiar el archivo|entreg.*(?:memoria|tfg)/.test(q) &&
    !/memoria.*practica|practica.*memoria/.test(q)
  )
    return tfm ? 'tfm' : 'deposito'
  if (/tfm/.test(q) && /tutor|director|direccion|tutoriz|tema|linea/.test(q)) return 'dirigeTFM'
  if (docente && /(?:puedo|quiero|como).*?(?:proponer|ofertar|ofrecer) (?:un |mi |una? linea de )?tfg/.test(q))
    return 'ofertarLinea'
  if (
    /continuidad|(?:tiempo|anos).*(?:tardar|acabar|terminar|mantener)|curso (?:anterior|pasado)|ano pasado|mism[oa] (?:tema|director)|repetir.*(?:tema|director)|curso a otro|otro curso.*(?:mism|direccion)/.test(
      q,
    )
  )
    return 'continuidad'
  if (
    /sin director|sin tema|no (?:tengo|me han (?:dado|asignado)|consegui|encuentro).*(?:director|direccion|tutor|tema)|se me (?:ha )?pas|plazo.*(?:cerr|acab|pas)|(?:cerro|pasado).*plazo|solicitud de direccion|lectivos|habiles/.test(
      q + ' ' + (c.follow ? last : ''),
    )
  )
    return 'sinDirector'
  if (/tfg aplicado/.test(q) && /convocatoria|oferta|anticipada|26.27|inscri/.test(q)) return 'aplicado'
  if (/derecho.?ade|dade/.test(q) && /elijo|elige|seleccion|con que grado/.test(q)) return 'dade'
  if (
    /lineas? (?:ofertadas|disponibles)|(?:elegir|elijo|escojo|selecciono|escoger) (?:una |el |la )?(?:linea|tema)|(?:donde|cuando).*(?:oferta|lineas?|elijo|elegir|apuntarme|escoger)|moodle|plazo.*(?:linea|tema)|asignacion de (?:tema|director)|tema.*disponible/.test(
      q,
    ) &&
    !/docente|profesor|adapt|orientar|sin elegir|en lugar/.test(q)
  )
    return 'lineas'
  if (/defen.*ingles|ingles.*defen/.test(q)) return 'ingles'
  if (/movilidad|erasmus|intercambio|notas (?:de|del) (?:fuera|extranjero)/.test(q)) return 'movilidad'
  if (
    /veces|limite de convocatorias|convocatorias por curso|cuantas convocatorias/.test(q) &&
    /presentar|intentar|defen|tfg|convocatoria/.test(q)
  )
    return 'defensa'
  if (
    /pendiente|me (?:quedan|faltan)|debo \d|b1\b|requisit.*defen|defen.*(?:credito|ects|asignatura)|(?:creditos|ects).*para (?:poder )?defen/.test(
      q,
    )
  )
    return 'pendientes'
  if (
    /tribunal|defen(?:der|sa)|convocatorias|quien (?:evalua|califica)/.test(q) &&
    !/estancia|convenio|meses|finaliz/.test(q)
  )
    return 'defensa'
  if (/^(?:y )?(?:en |para )?(?:cuando|que dia|que fecha|en que plazo|hasta cuando)$/.test(q))
    return 'cuandoTFG'
  if (/resumen|abstract|titulo.*ingles/.test(q)) return 'resumen'
  if (
    /interline|paginas?|folios?|extension|formato|apartados?|margen|tipografia|tipo de letra|estructura|anexos|bibliografia/.test(
      q,
    ) &&
    !/anexo i|convenio/.test(q)
  )
    return tfm ? 'tfm' : 'formato'
  if (
    /practica/.test(q) &&
    /memoria|(?:surge|resulta|nace|basad|derivad) de|reutiliz|mismo (?:trabajo|documento)|innovacion aplicable/.test(
      q,
    )
  )
    return 'innovacion'
  if (/correo|mensaje|email|carta/.test(q) && /redact|plantilla|modelo|borrador|escribeme|prepar/.test(q))
    return 'correoTFG'
  if (
    c.follow &&
    /convenio|quien firma/.test(last) &&
    /^(?:y )?(?:(?:el|la) )?(?:del? |para el )?tfg$/.test(q)
  )
    return 'convenioTfg'
  if (/convenio|acudir|presencial|\bir (?:a |al )|en la sede|visitas?|oficinas/.test(q)) return 'convenioTfg'
  if (
    /estancia|duracion|cuanto (?:pued|tiempo|dura)|meses|ects|credito|horas|\bcsic\b/.test(q) ||
    (c.follow &&
      /estancia|meses|ects|\bcsic\b/.test(area + ' ' + last) &&
      /^(?:y )?(?:que pasa )?(?:(?:(?:con|si son|de) )?\d+(?:[,.]\d+)?|en otra entidad|en otra empresa)$/.test(
        q,
      ))
  )
    return estancia(c)
  if (tfm) return 'tfm'
  if (/quien.*(?:dirigir|director|direccion|tutor)|busco (?:un )?director/.test(q)) return 'profesorado'
  if (/linea/.test(q) && /adapt|ya (?:la )?tengo|orient|transform|reconvert|convertir|aplicad/.test(q))
    return 'adaptar'
  if (
    /linea/.test(q) &&
    (docente || /ofert|titulo|descripcion|propongo|proponer/.test(q)) &&
    !/contactar|contacto/.test(q)
  )
    return 'ofertarLinea'
  if (
    /no (?:soy|pertenezco|formo)|sin (?:pertenecer|formar parte|ser miembro)|puntual/.test(q) &&
    /grupo|equip|miembro|docente|profesor|tutel|tutoriza/.test(q)
  )
    return 'colaboracionDocente'
  if (
    (docente || /docente|profesor/.test(q)) &&
    /entidad/.test(q) &&
    /elig|buscar|decid|propon|prefier/.test(q)
  )
    return 'tutorPropuesta'
  if (docente && /dirigir|tutelar|tutoriz|tutoria/.test(q)) return 'tutoria'
  if (entidad && /proponer|ofrec|plantea/.test(q)) return 'propuesta'
  if (
    /\bpractic|extracurri/.test(q) &&
    !/sin (?:hacer )?practic|no (?:quiero|hare|voy a hacer) practicas/.test(q)
  )
    return 'combinacion'
  if (
    /cuenta igual|nota|calificaci|mismo valor|evalua|aprobad|(?:facil|dificil|posibilidad|garant).*(?:aprobar|superar)/.test(
      q,
    )
  )
    return 'evaluacionTfg'
  if (
    /suger|buscar.*entidad|(?:propon|busc|elige|elegir|escoger).*entidad|quien.*entidad|no tengo (?:una )?(?:ong|entidad)|sin entidad/.test(
      q,
    )
  )
    return 'buscarEntidad'
  if (/asigna.*(?:tema|tfg)|decide.*tema|elig.*por mi/.test(q)) return 'asignarTema'
  if (
    /idea|tema para|propuest|sugier|inspir|me interesa (?!hacer|un tfg|el tfg)|como enfoco|que puedo (?:hacer|estudiar)|sobre que/.test(
      q,
    ) ||
    (propuestas.some((p) => p.tema.test(q)) && !/cuenta|reconoc|automatic|considera|sin colab/.test(q))
  )
    return idea(q)
  if (/contact|escrib|directorio/.test(q) && /profesor|docente/.test(q)) return 'profesorado'
  return 'tfg'
}

export function seguimiento(c) {
  const { q, last, docente, entidad, area, prac, follow } = c
  const prev = follow && /cuestionario|encuesta|memoria|calificaci|evaluacion/.test(last) ? last : ''
  const encuesta =
    /cuestionario|encuesta(?: de evaluacion| final)|evaluacion de(?:l| la) (?:alumno|estudiante)/.test(q) ||
    (prev &&
      /cuestionario|encuesta/.test(prev) &&
      /editar|corregir|modificar|cambiar|envio|obligatori|asterisco|icono/.test(q))
  if (docente && /donde.*(?:mete|anota|introdu|pone|registr|volcar|sube).*(?:nota|calificaci)/.test(q))
    return 'calificaciones'
  if (
    /tfepe|calificaci|\bnotas?\b|\bactas?\b/.test(q) &&
    /(?:calificar|meto|introdu|poner|pongo|grab|pas[ao]r?|subir|volcar|registro|registrar).*(?:nota|calificaci|acta)|(?:notas?|calificaciones).*acta|acta.*(?:nota|practica)|calificar (?:en|las)/.test(
      q,
    )
  )
    return 'calificaciones'
  if (
    /tfepe|puntuacion numerica|valoracion|nota|calificacion/.test(q) &&
    /definitiva|ultima pantalla|puntuacion numerica|nota (?:de la|del) (?:empresa|entidad|tutor externo)|cuanto (?:pesa|cuenta).*entidad/.test(
      q,
    )
  )
    return 'resultadoEntidad'
  if (
    /tfepe|ver (?:la )?memoria|consult.*(?:memoria|cuestionario del tutor|informe del tutor)|no (?:veo|aparece).*(?:memoria|informe del tutor)|(?:informe|cuestionario) del tutor externo/.test(
      q,
    ) &&
    !/rellen|cumpliment|respondo/.test(q)
  )
    return 'documentacionTutor'
  if (encuesta || /alumnos tutorizados|tutor externo.*encuesta|gestor.*encuesta/.test(q)) {
    if (
      entidad ||
      /como (?:una )?entidad|tutor[a]? (?:extern|de la (?:empresa|entidad))|cuestionario (?:de la (?:entidad|empresa)|empresarial)|valoracion como entidad/.test(
        q,
      )
    )
      return 'encuestaEntidad'
    if (docente && !/como estudiante/.test(q)) return 'documentacionTutor'
    if (
      /quien (?:hace|rellena|cumplimenta)|para quien es/.test(q) &&
      !c.alumno &&
      !/alumno|estudiante|empresa|de la entidad/.test(q)
    )
      return 'aclararEncuesta'
    if (c.alumno || prac || /estudiante|alumno|final|sigma|evaluacion/.test(q + prev)) return 'encuestaAlumno'
    return 'aclararEncuesta'
  }
  if (
    entidad &&
    /valoracion|evaluacion|encuesta/.test(q) &&
    /envi|rectifi|alumno|estudiante|despues|final/.test(q)
  )
    return 'encuestaEntidad'
  if (/memoria/.test(q) && /subir|subo|mandar|correo|adjunt|envio|enviar|cargar/.test(q)) {
    if (!prac && !/tutor|estudiante|practica|sigma/.test(area + ' ' + q)) return 'aclararMemoria'
    return 'subirMemoria'
  }
  if (
    /memoria/.test(q) &&
    /plantilla|modelo|contenido|que (?:debo )?(?:inclu|pongo|debe)|partes|apartados?|desarrollo|guion|portada|redac|estructura/.test(
      q,
    )
  )
    return 'guionMemoria'
  if (/honor|\bmh\b/.test(q) && (prac || /memoria/.test(q))) return 'honorPracticas'
  if (
    /pondera|porcentaje|cuanto pesa|peso de|cuanto cuenta/.test(q) &&
    /nota|evaluacion|practica|memoria|informe intermedio/.test(q)
  )
    return 'ponderacion'
  if (
    /nota.*final|secretaria|quien (?:califica|comunica|pone).*nota/.test(q) &&
    (prac || /evaluacion/.test(q))
  )
    return 'notaPracticas'
  if (
    /parcial/.test(q) &&
    (docente || /profesor|docente|pdi/.test(q)) &&
    /curricul|tutor|llevar|practica/.test(q)
  )
    return 'pdiParcial'
  if (/\bpod\b|ordenacion docente/.test(q) && (prac || /tutoria|tutoriza/.test(q))) return 'podPracticas'
  if (/reuni|intermedi[oa]|ecuador|mitad/.test(q) && (prac || /memoria|tutor academico/.test(q)))
    return 'reunionesPractica'
  if (
    /memoria final|memoria (?:de|en) practicas|exposicion.*memoria|defensa.*practic|evaluacion de (?:las |mis )?practicas|evaluan.*practicas|practicas.*evalua/.test(
      q,
    )
  )
    return 'evaluacion'
  if (
    /tutor/.test(q) &&
    /(?:cada|amb[oa]s|dos) tutor|diferenc|tutor.*academico.*empresa|tutor.*empresa.*academico/.test(q)
  )
    return 'tutoresPractica'
}
