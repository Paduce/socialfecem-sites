// Los datos numéricos sólo se usan en el contexto que se ha identificado.
// No se convierten créditos ya superados, cursos o antigüedad en horas de una asignatura.
import { horasCurriculares, consultaPlan, gradoDe, cursoNoVerificado } from './planes.js'

export function titulados(c) {
  const { q, program, grad } = c
  if (!grad && !/35 anos.*reglamento|entorno rural|practicas rurales/.test(q)) return
  if (/35 anos|edad/.test(q) && /reglamento/.test(q)) return 'modalidadesEdad'
  if (grad && /\b350 *(?:horas|h)\b/.test(q) && !/enlazar|arraigo|desafio/.test(program)) return 'inaem'
  const enlazar = /\benlazar\b|garantia juvenil/.test(program)
  const inaem = /\binaem\b|plan de formacion/.test(program)
  const arraigo = /arraigo|desafio/.test(program)
  if (
    Number(enlazar) + Number(inaem) + Number(arraigo) > 1 &&
    /mismo|diferencia|distint|compar|opciones| o |frente a/.test(q)
  )
    return 'titulados'
  if (arraigo || /rural|pueblo|territorio/.test(q))
    return /850|ayuda|beca|desafio|importe/.test(q) ? 'rural' : 'arraigo'
  if (enlazar || inaem) {
    if (/edad|\d+ anos|requisito|experiencia|duracion/.test(q)) return enlazar ? 'enlazar' : 'inaem'
    if (/certificado de (?:notas|estudios)|expediente|justificante del titulo/.test(q))
      return [
        'titulados ' + (enlazar ? 'enlazar' : 'inaem'),
        'Hace falta una titulación universitaria oficial. No tengo verificado si bastaría ese documento para acreditar la titulación en tu programa. Consulta la documentación admitida con UNIVERSA antes de la solicitud. El certificado o diploma que se obtiene al finalizar las prácticas es un documento distinto.',
      ]
    if (/diploma|certificad|que documento.*(?:final|terminar)/.test(q)) return 'diploma'
    if (
      /autocandid|busc.*empresa|encuentro.*empresa|encontr.*empresa|ya tengo|donde.*oferta|como (?:lo |me )?(?:solicito|inscribo|apunto|participo)/.test(
        q,
      )
    )
      return enlazar ? 'enlazarSolicitar' : 'inaemSolicitar'
    if (inaem && /simultan|a la vez|amplia.*plazo|compatib.*curso/.test(q)) return 'inaemSolicitar'
    return enlazar ? 'enlazar' : 'inaem'
  }
  if (grad && !/tfg|asignatura|equipo|telefono|correo|datos personales|reglamento/.test(q)) return 'titulados'
}

// Una entidad puede preguntar por la oferta y por el coste en el mismo turno.
// Detectar ambas intenciones antes de que «prácticas» active la ruta de estudiantes.
export function consultaEntidad(c) {
  const { q, entidad, prac, tfg, grad } = c
  if (
    tfg ||
    grad ||
    /coste de oportunidad|analisis de costes|coste (?:de|para) (?:las? )?(?:familias|cuidados|cuidadores)/.test(
      q,
    )
  )
    return
  const anterior = c.follow && /coste|cuesta|tarifa|gastos de gestion|exencion|nos cobran/.test(c.last)
  if (
    anterior &&
    (entidad || /entidad|empresa|practica|ong/.test(c.last)) &&
    /^(?:y )?(?:se paga siempre|es obligatorio pagar|hay excepciones|es por alumno|por estudiante|nos lo cobran|hay que pagarlo)$/.test(
      q,
    )
  )
    return 'gastos'
  if (
    anterior &&
    /^(?:y )?(?:si |en |para )?(?:(?:son|somos|es) )?(?:las |una? |la )?(?:practicas? )?(?:(?:extra)?curricular(?:es)?|(?:ong|asociacion|fundacion|entidad)(?: sin animo de lucro)?|sin animo de lucro)$/.test(
      q,
    )
  )
    return 'gastos'
  if (
    entidad &&
    /(?:pagar|remunerar|dar (?:una )?(?:beca|bolsa|ayuda)) (?:al|a la) (?:estudiante|alumn)/.test(q)
  )
    return 'bolsa'
  const destinatario =
    /\b(?:para|a cargo de|a|asume|paga) (?:la |una |nuestra )?(?:entidad|empresa|asociacion|fundacion|ong)\b/.test(
      q,
    )
  const definir =
    /(?:definir|defino|definimos|se define|plantear|planteamos|disenar|estructurar|concretar|organizar|que (?:debemos|hay que|tenemos que) (?:definir|incluir|detallar|especificar))/.test(
      q,
    )
  const oferta =
    /(?:ofrecer|ofertar|ofrecemos|ofertamos|publicamos|publicar|acoger|proponer) (?:una?s? |las |la )?(?:plazas?|practicas?|oferta)/.test(
      q,
    )
  const ambito =
    entidad ||
    destinatario ||
    oferta ||
    /(?:definir|defino|definimos|se definen?|disenar|plantear) (?:una?s? |las? )?(?:oferta de )?practicas?/.test(
      q,
    ) ||
    (c.follow && /(?:definir|ofrecer|publicar|ofertar).*(?:oferta|practica)/.test(c.last))
  if (!ambito) return
  const coste =
    /\b(?:coste|costo|costes|cuesta|costaria|costara|tarifa|tasas?|gratis|gratuit[oa]s?|exenci\w*|exent\w*|gastos? de gestion|nos cobran|hay que pagar|tenemos que pagar|nos toca pagar|debemos pagar|pagar algo|cuanto pagamos)\b/.test(
      q,
    ) &&
    !/costes? (?:de personal|de transporte|de desplazamiento|laborales)|pagar (?:al|a la) (?:estudiante|alumn)|seguridad social|cotiza|sueldo|salario|coste de (?:la )?matricula/.test(
      q,
    )
  if (!prac && !/practica|oferta|anexo/.test(q) && !(coste && (destinatario || entidad))) return
  if (definir || (oferta && coste && /como|que (?:pasos|hay que|necesitamos|debemos)/.test(q)))
    return coste ? 'ofertaConCoste' : 'definirOferta'
  if (coste) return 'gastos'
  if (
    entidad &&
    /^(?:soy (?:una )?entidad )?(?:como (?:puedo |podemos )?)?(?:ofrecer|ofertar|proponer|organizar|hacer) (?:unas |las )?practicas$/.test(
      q,
    )
  )
    return 'definirOferta'
}

export function ofrecer(c) {
  const { q, entidad } = c
  if (
    !c.tfg &&
    (c.prac || entidad) &&
    /(?:pagar|paga|abon|cuesta|cobra).*(?:a la universidad|a unizar|a universa|universa a la|la universidad a la)|(?:universa|universidad).*(?:nos cobra|cobra a la|gastos de gestion)/.test(
      q,
    ) &&
    !/seguridad social|beca|bolsa|sueldo/.test(q)
  )
    return 'gastos'
  if (
    !c.tfg &&
    /hemos (?:elegido|seleccionado)|(?:alumn[oa]|estudiante|candidat[ao]|persona) seleccionad[oa]/.test(q) &&
    /cuando|antes|antelacion|manana/.test(q) &&
    /empezar|incorporar|comenzar|empezaria|empieza|inicia|comienza/.test(q)
  )
    return 'cerrarSeleccion'
  if (
    /(?:abrir|abro|creo|creamos|abrimos).*cuenta.*(?:empresa|entidad|portal)|registrar (?:a )?(?:la |mi |una |nuestra )?(?:empresa|entidad)|(?:darnos|darme|dar|damos|doy) de alta.*(?:portal|empresa|entidad|universa)|(?:cif|empresa|entidad).*(?:ya|aparece).*(?:alta|registrad)|crear nueva cuenta|(?:registramos|registrarnos).*portal|perfil.*(?:usuario|empresa).*portal/.test(
      q,
    ) &&
    !/seguridad social/.test(q)
  )
    return 'altaPortal'
  if (
    /(?:ya tenemos|tenemos ya|hemos elegido|nuestra .*ya tiene).*(?:persona|candidat|estudiante|alumn)/.test(
      q,
    ) &&
    !/convenio/.test(q)
  )
    return 'entidadElegida'
  if (
    /anexo/.test(q) &&
    /registr|subo|entreg|documento|solicit@/.test(q) &&
    !/convenio|cambi|modif|gasto/.test(q)
  )
    return 'registro'
  if (
    /convenio|anexo/.test(q + ' ' + c.last) &&
    /quien.*firm|firm.*(?:quien|entre)|que diferencia.*anexo|(?:es lo mismo|distinguir).*anexo/.test(q)
  )
    return 'firmaConvenio'
  if (/convenio/.test(c.last) && /compruebo|comprobamos|saber si|sigue (?:vigente|valido)|miro si/.test(q))
    return 'vigencia'
  if (
    /firma con universa.*(?:dura|caduc|anos|prorrog)|vigencia|en vigor|caduc|sigue vigente|prorroga.*convenio|(?:anos|dura|renov).*(?:convenio|firma con universa)|convenio.*(?:duraci|cuanto|anos|renov|vigente)/.test(
      q,
    )
  )
    return 'vigencia'
  if (
    /gastos? de gestion|tasa|exencion|exent|coste de (?:tramit|gestion)|(?:paga|cobr|cargo|cuesta).*(?:modific|amplia|anexo|gestion)|(?:cambio|amplia|modifi).*(?:coste|cuesta|cargo|paga)/.test(
      q,
    )
  )
    return 'gastos'
  if (
    /preseleccion|descartad|candidatos|curriculum|\bcvs?\b|curriculos?/.test(q) &&
    (entidad ||
      /candidatos|(?:podemos|ver|vemos|desaparec|descarg).*?(?:curricul(?!ar)|\bcvs?\b)|pulso descartado/.test(
        q,
      ))
  )
    return 'cvEntidad'
  if (
    /(?:tras|despues|ya|cuando).*seleccion.*(?:comunic|avis|datos)|(?:datos|comunic|inform).*(?:seleccion|contrata)|antelacion.*(?:comunic|envi|universa)|(?:comunic|envi).*datos.*(?:antes|incorpor)|(?:plazo|tiempo|cuanto).*antes.*(?:incorpor|inicio|comenzar)/.test(
      q,
    )
  )
    return 'cerrarSeleccion'
  if (
    /quien.*(?:eleg|elig|seleccion|entrevist).*(?:candidat|estudiante|alumn)|quien decide.*(?:persona|plaza)|entrevistamos/.test(
      q,
    )
  )
    return 'seleccion'
  if (
    /(?:importe|beca|bolsa|ayuda).*(?:publicar|indicar|ofertar|mensual)|(?:que formato|indico|indicamos|que pongo).*(?:beca|bolsa|importe)/.test(
      q,
    )
  )
    return 'bolsa'
  if (
    /(?:subir|publicar|introducir).*(?:cuando|\bdia\b|momento)|(?:cuando|\bdia\b|esperar|plazo).*(?:subir|publicar|introducir).*(?:vacante|oferta|practica)|(?:no|sin) (?:se )?(?:cubr|cubiert|candidat)|sigue publicada/.test(
      q,
    )
  )
    return 'publicar'
  if (
    /titulo.*oferta|caracteres|cuantas tareas|tareas administrativas|apoyo general|(?:quien|que estudiantes).*ve.*oferta|filtrar.*titulacion|titulaci.*(?:oferta|publicar)|(?:describ|redactar bien).*oferta/.test(
      q,
    )
  )
    return 'redaccionOferta'
  if (
    entidad &&
    /ya (?:tenemos|hay|hemos)|candidat[oa]|acuerdo|hemos (?:elegido|acordado)|estudiante (?:elegido|decidido)/.test(
      q,
    ) &&
    !/sin candidato|no tenemos|no hay/.test(q) &&
    !/convenio|contacto previo/.test(q)
  )
    return 'entidadElegida'
  if (
    entidad &&
    /(?:plazo|cuando|cuanto tiempo|antelacion).*(?:comunicar|atado|datos|empezar|estudiante|comienza)/.test(
      q,
    ) &&
    /acordado|tenemos|candidato|estudiante|aceptad/.test(c.last)
  )
    return 'cerrarSeleccion'
  if (
    /acoger|ofrecer practicas|(?:publico|publicamos|ofertamos|ofertar|subimos|damos de alta).*(?:practicas|oferta)|quiero (?:publicar|ofertar)|publicar (?:una |las |nuestra )?(?:practica|oferta)|enviar (?:una |la )?oferta|datos.*oferta|subir una oferta|universa.*validar/.test(
      q,
    ) ||
    (entidad &&
      /portal|tramitar|oferta|queremos.*(?:estudiante|alumno)|como (?:firmar|registrarnos)|convenio/.test(q))
  )
    return 'convenio'
}

export function tramites(c) {
  const { q, last, curr, extra, prac, area, docente, entidad } = c
  const p = prac || curr || extra
  if (
    p &&
    !curr &&
    !extra &&
    /^(?:y )?(?:si )?(?:ahora )?(?:tengo|con|llevo) \d{1,3}$/.test(q) &&
    c.prior.some((s) => /ects|creditos/.test(s))
  )
    return 'modalidades'
  if (
    !c.tfg &&
    !extra &&
    c.follow &&
    /\banual\b|semestral|al semestre/.test(q) &&
    c.prior.some((s) => /horas|curricul|cuanto dura|practica/.test(s)) &&
    !/convenio|titulo|validez|vigencia/.test(q)
  )
    return horasCurriculares(c)
  if (
    !c.tfg &&
    !extra &&
    (consultaPlan.test(q) ||
      (c.follow &&
        /hora|ects|plan |cuanto dura/.test(last) &&
        (gradoDe(q) ||
          /^(?:y )?(?:estoy en |soy d(?:e|el) |mi plan es |en )?(?:con |el |de )?\d{1,3}(?: ects)?$/.test(
            q,
          ))) ||
      (p && /(?:en que curso|que curso|semestral|anual|cuantas asignaturas)/.test(q) && gradoDe(q))) &&
    !/matricul|oferta|superad|puedo hacer|autocandidatura|empleo/.test(q)
  )
    return horasCurriculares(c)
  if (/certificad.*(?:participacion|socialfecem)|(?:participacion|socialfecem).*certificad/.test(q))
    return /mismo|diferenc|justificante|constar/.test(q) ? 'justificantes' : 'certificado'
  if (
    /justificant|acreditativ|hace constar|justifico|justificar.*practica|certificad/.test(q) &&
    (p || /tutori|entidad/.test(q))
  )
    return docente || entidad || /tutori[zc]|tutor de la/.test(q) ? 'justificanteTutor' : 'justificante'
  if (
    /(?:unidad|instalaciones|dependencias|servicio|departamento) (?:de |en )?(?:la )?(?:propia )?(?:universidad|unizar|uz)/.test(
      q,
    ) &&
    !/servicio de orientacion/.test(q)
  )
    return 'solicitudUZ'
  if (
    /gobierno de aragon|\bdga\b|(?:el |aragones de )salud\b|ayuntamiento de zaragoza|extranjera|(?:en el |al )extranjero|fuera de espana|(?:en |a )(?:inglaterra|francia|italia|portugal|alemania|reino unido)/.test(
      q,
    ) &&
    (p || /candidat/.test(q))
  )
    return 'solicitudEspecial'
  if (p && /sin (?:que .*|tener |un )?convenio|aun no .*firmad|no (?:han|hemos) firmado/.test(q))
    return 'sinRegistro'
  if (
    /nuss|\bnss\b|numero de (?:afiliacion|(?:la )?seguridad social)|(?:autorizar|autorizo|identidad|comunicar).*seguridad social/.test(
      q,
    )
  )
    return 'nuss'
  if (
    /cotiza|seguridad social|dar(?:me)? de alta|(?:quien|entidad).*el alta/.test(q) &&
    !/alta (?:en|de) (?:el )?(?:portal|universa|oferta)/.test(q)
  )
    return 'cotizar'
  if (
    p &&
    /(?:ya trabajo|estoy (?:trabajando|contratad[ao])|tengo (?:un )?contrato|soy emplead[oa]|tengo empleo)/.test(
      q,
    ) &&
    /ahi|alli|misma|mismo|donde|en ella|con ellos|en la que/.test(q)
  )
    return 'contrato'
  if (
    /(?:trabaj|contrat|relacion laboral).*(?:misma|mism[oa]s? |curricular|donde)|(?:practicas|curricular).*(?:donde|empresa en la que|mism|relacion contractual|tengo contrato)/.test(
      q,
    ) &&
    /contrat|relacion laboral|trabajo (?:ya |en )|ya trabajo/.test(q)
  )
    return 'contrato'
  if (
    /contratar|contrato laboral|relacion laboral|antiguedad|periodo de prueba/.test(q) &&
    !/dejar|finalizar|baja|renunci/.test(q)
  )
    return 'relacionLaboral'
  if (
    /asegurad|seguro (?:de |en |si )|tengo seguro|cobertura|accidente|responsabilidad civil/.test(q) &&
    (p || c.tfg || /proyecto|socialfecem/.test(q))
  )
    return 'seguro'
  if (/renunci/.test(q) && /convocatoria|justific|no presentado|matricul/.test(q)) return 'renuncia'
  if (
    /no (?:voy a |puedo |me |voy a poder )?(?:empez|inici|incorpor|comenz)|no (?:se )?(?:inicia|empieza) la practica/.test(
      q,
    ) &&
    p
  )
    return 'noInicio'
  if (/baja anticipada|dejar.*practic|interrump|renunci|abandona|terminar antes|finalizar antes/.test(q) && p)
    return 'baja'
  if (
    p &&
    /adelant\w* (?:ya |unas |algunas )?horas|(?:empezar|incorporar|ir a trabajar).*(?:mientras|sin firmar|sin anexo)|mientras.*(?:firma|papele|tramita)/.test(
      q,
    )
  )
    return 'pendiente'
  if (
    /(?:(?<!\ben )cambi|modific|movido|retras|adelant).*(?:horario|turno|anexo|fecha|tutor|condicion|practica)|(?:horario|anexo|tutor|fecha).*(?:cambi|modific)/.test(
      q,
    ) &&
    p &&
    !/clase|asignatura|derecho.*turno|cambio de turno/.test(q)
  )
    return 'cambio'
  if (
    /coincid.*(?:clase|horario)|(?:cambiar|cambio).*turno|compatib.*(?:horario|asignatura|clase)|solap/.test(
      q,
    ) &&
    p
  )
    return 'horario'
  if (
    /incidencia|no puedo cumplir|tareas (?:(?:son|sean) )?(?:diferentes|distintas|no coinciden|que no)|otras tareas|no respet|problema con (?:el |mi |la )?(?:tutor|entidad)|incumpl/.test(
      q,
    ) &&
    p
  )
    return 'incidencia'
  if (
    p &&
    /(?:puedo|podemos|se puede|voy a|me dicen de|me piden|podria|me dejan|empiezo).*(?:empezar|empezamos|empezar ya|arrancar|incorporar|comenzar)|empezar (?:ya|manana)|empiezo (?:ya|manana)/.test(
      q,
    ) &&
    !/segundo|tercero|cuarto|curso|ects|superad|requisito|verano|edad|aprobado|tfg|ya tengo titulo/.test(q)
  )
    return 'pendiente'
  if (
    /antes de (?:firm|formaliz)|mientras.*(?:firma|papele|tramita)|sin (?:anexo|haber firmado|firma|papeles|convenio)|adelant.*horas|empezar.*(?:sin |pendiente)/.test(
      q,
    ) &&
    p
  )
    return 'pendiente'
  if (
    /anexo i|solicit@|registro.*anexo|firm.*anexo|subo.*anexo|anexo.*(?:subir|registr)|adjuntar el pdf/.test(
      q,
    ) ||
    (/anexo/.test(area) && /documento|registro|adjunt|envi/.test(q))
  )
    return 'registro'
  if (
    p &&
    /(?:varias|distintas|mas de una|cuantas|limite de|tope de|dos|tres) (?:las )?(?:ofertas|practicas a la vez|solicitudes)|cuantas.*(?:inscrib|solicitar|apuntar)/.test(
      q,
    ) &&
    !/duracion|horas|ects/.test(q)
  )
    return 'variasOfertas'
  if (/preseleccion|cv.*(?:llama|contact)|(?:llama|entrevista).*curricul/.test(q)) return 'preseleccion'
  if (/no asignad/.test(q)) return 'noAsignado'
  if (/descartad|no (?:me )?han seleccionado|no me (?:cogen|eligen|eligieron)/.test(q)) return 'descartado'
  if (
    /entrevista|(?:he sido|estoy|salgo) (?:seleccionad|asignad)|(?:han seleccionado|aceptad[oa] la oferta).*(?:empez|siguiente|ahora|falta)/.test(
      q,
    )
  )
    return 'trasEntrevista'
  if (p && /^(?:y )?(?:la |una )?carta$/.test(q) && /cv|oferta|inscri|curricul/.test(last)) return 'curriculo'
  if (
    /adjunt|necesito|subo|subir|mando|mandar|meto|poner|entrego|carta/.test(q) &&
    /\bcv\b|carta de presentacion|curricul(?!ar)/.test(q)
  )
    return 'curriculo'
  if (
    /filtro|no (?:me )?(?:sale|aparecen|veo).*(?:ofertas|practicas)|ofertas vacias|tipo de asignatura|convocatoria 295/.test(
      q,
    )
  )
    return 'filtros'
  if (/condiciones (?:de la |de una )?oferta/.test(q)) return 'condiciones'
  if (
    /(?:horario|fechas|beca|condiciones).*(?:orientativ|definitiv|oferta|fiable|fij[oa]s)/.test(q) &&
    /definitiv|orientativ|fiable|fij[oa]s/.test(q)
  )
    return 'condiciones'
  if (/empleabilidad|empleo\.unizar|portal de empleo.*sigma|sigma.*portal de empleo/.test(q)) return 'portal'
  if (
    /ya (?:he )?(?:pedid|solicitad|tramitad).*titulo|(?:pedido|solicitado) (?:mi |el )?titulo/.test(q) &&
    !/no (?:he|tengo)/.test(q)
  )
    return 'tituloSolicitado'
  if (/master\b/.test(q) && p) return 'master'
  if (
    /anexo|antes de (?:empezar|comenzar|iniciar|incorporarme)|documentacion (?:de |para )?(?:las |mis )?practic/.test(
      q,
    )
  )
    return 'formalizar'
  if (
    !entidad &&
    p &&
    /convenio/.test(q) &&
    !/publicar|firmar con|como (?:se )?tramita/.test(q) &&
    /debo tener|sin |aunque no|sin que|no (?:tiene|tenga|hay)|necesit|obligatori|ya hay|hace falta/.test(q)
  )
    return 'firmaConvenio'
  if (p && /convalid|reconoc.*(?:credit|ects|asignatura)|cuenta.*(?:para|como)(?: la)? asignatura/.test(q))
    return 'reconocer'
  if (
    p &&
    /son (?:las )?.*obligatoria|obligatori[ao].*(?:practica|hacerlas)|es optativa|son optativas|obligatoria.*asignatura/.test(
      q,
    ) &&
    !/remuner|tutor|bolsa|seguro|cuestionario|pag/.test(q)
  )
    return 'optativas'
  if (
    p &&
    !curr &&
    !extra &&
    /(?:hay que|necesit|tengo que|debo).*matricul|ya estoy matriculad|requisito|que necesito|que (?:me )?piden|estar matriculad|aun no estoy matriculad/.test(
      q,
    ) &&
    !/fecha|cuando|plazo|inscrib|ofertas?|solicitud/.test(q)
  )
    return 'comprobarMatricula'
  if (p && /(?:matricul.*(?:inscri|apunt|oferta)|(?:oferta|inscri|apunt).*matricul)/.test(q))
    return 'diferenciar'
  if (
    /matricul|automatricula/.test(q) &&
    /cuando|plazo|fecha|mes|tope|plazas|limite|orden|enero|julio/.test(q) &&
    p
  )
    return 'matricula'
  if (
    p &&
    /(?:cuando|fecha|plazo|que dias|entre que dias).*(?:inscri|solicitud|apunt|echar|oferta|sigma|(?:pedir|solicitar) (?:una |las |unas )?practica)|(?:oferta|inscri|apunt|sigma).*(?:fecha|cuando|plazo|que dias)|fuera de plazo|antes de que se abra|no (?:esta|veo|aparece|sale|encuentro).*(?:cruz|\+)|signo \+/.test(
      q,
    )
  )
    return 'plazos'
  if (
    p &&
    /sin (?:una )?(?:ong|empresa|asociacion|entidad)|no (?:he |tengo|conozco|encuentro|he hablado)|ninguna (?:empresa|entidad|ong)/.test(
      q,
    ) &&
    /busc|solicit|tengo (?:una |ninguna )?(?:empresa|ong|entidad)|sin |oferta|ninguna|encontrado|conozco/.test(
      q,
    )
  )
    return 'practicas'
  if (
    p &&
    /(?:empresa|asociacion|entidad|ong).*(?:me ha aceptado|me (?:ha )?elegido|me (?:ha )?aceptad|me (?:ha )?seleccionad|me quiere coger)/.test(
      q,
    )
  )
    return /ofertas|buscar|es lo mismo|diferencia/.test(q) ? 'dosVias' : 'autocandidatura'
  if (
    p &&
    /apalabr|acuerdo|ya (?:he )?(?:hablado|contactado|pactado|conseguido).*(?:empresa|entidad|asociacion|ong|practica)|ya .*?(?:me (?:ha|han) (?:elegido|seleccionado|cogido)|teng[oa]|acordad|conozco)|me ha dicho que si|auto.?candidat|encontre|he encontrado|proponer (?:yo )?(?:una )?(?:entidad|empresa)/.test(
      q,
    )
  )
    return 'autocandidatura'
  if (
    p &&
    /(?:elegir|elijo|preferencia|preferir|proponer|asign|escog|quien decid|escojo|elige).*?(?:tutor|docente|profesor|alumno|estudiante)|tutor.*(?:elij|elig|prefer|asigna|escoj)|puedo escoger que estudiante/.test(
      q,
    ) &&
    !/seleccion|entrevista/.test(q)
  )
    return 'asignacionTutor'
  if (/tutori[zc]|tutelar/.test(q) && docente && p) return 'tutoria'
  if (/verano|agosto|periodo estival/.test(q) && p) return 'verano'
  if (/\bset\b|suplemento europeo/.test(q)) return 'suplemento'
  if (
    p &&
    /(?:limite|maximo|minimo|cuantas horas|tope).*(?:al dia|diari[ao]|por dia|semana)|horas (?:por|a la) semana/.test(
      q,
    )
  )
    return 'jornada'
  if (
    (extra || /500 horas/.test(q)) &&
    /(?:suma|tope|limite|reduc|comput|misma|dos cursos|mismo|combina|seguir|compatib|ampli|distint|600|entran|cuentan para el)/.test(
      q,
    ) &&
    !/reconoc/.test(q)
  )
    return 'sumaHoras'
  if (
    p &&
    /horarios?|cuantas horas (?:al dia|diarias|a la semana|semanales)|por semana/.test(q) &&
    !/tutor|total|paga|plazo|cambio/.test(q)
  )
    return 'condicionesHorario'
  if (
    p &&
    /pagan|pagad|paguen|remuner|sueldo|cobr|ayuda al estudio|salario|dinero|beca/.test(q) &&
    !/horas?|duracion|cuanto duran|titulados/.test(q)
  )
    return 'pago'
  if (
    p &&
    !extra &&
    /\b(?:[5-9]|1[0-2]) ects/.test(q) &&
    /asignatura|practicas|plan/.test(q) &&
    !/aprob|pendient|superad|matricul|minimo/.test(q)
  )
    return horasCurriculares(c)
  if (
    curr &&
    extra &&
    /combinar|ademas|simultan|a la vez|se puede hacer|puedo hacer ambas|despues de/.test(q)
  )
    return 'sumaHoras'
  if (
    (curr && extra) ||
    (/(?:\d+ ects|creditos? (?:superados?|aprobados?)).*practic/.test(q) &&
      !extra &&
      !curr &&
      /puedo|optar|basta|sirve|suficiente/.test(q))
  )
    return 'modalidades'
  if (extra) return 'extra'
  if (
    p &&
    /\bhoras?\b|asignatura.*\d+ ects|trabajo autonom|duracion|cuanto dura|tiempo.*estar|presencia/.test(q) &&
    !/extracurr/.test(q) &&
    !/pagan|cobr|antes de|plazo/.test(q)
  )
    return horasCurriculares(c)
  if (/^(?:y )?(?:en |para )?(?:mim|ade|dade|economia|fico)\b/.test(q) && /hora|durac|dura/.test(last))
    return horasCurriculares(c)
  if (
    curr &&
    /matricul|que (?:piden|necesito)|puedo|admit|exigen|bastan|requisit|superad|cred|ects|segundo|curso/.test(
      q,
    )
  )
    return 'matriculaCurriculares'
  if (
    p &&
    !curr &&
    !extra &&
    /(?:90|120) (?:ects|creditos)|cuantos (?:creditos|ects)|minimo (?:de )?(?:creditos|ects)/.test(q)
  )
    return 'modalidades'
  if (curr && !/como|donde|ofertas?|quiero|buscar/.test(q)) return 'matriculaCurriculares'
  if (
    /segundo|tercero|2[º°o]|3[º°o]|4[º°o]|cuarto/.test(q) &&
    /practica|mim|dade|ade|grado|empiezo|titulaci|socialfecem/.test(q)
  )
    return 'acceso'
  if (p && /(?:pagan|pagad|paguen|remuner|sueldo|cobr|ayuda al estudio|salario|dinero|beca)/.test(q))
    return 'pago'
  if (p && /cuanto dura|cuantas horas/.test(last) && /practic/.test(q)) return horasCurriculares(c)
  if (
    p &&
    /busc|ofertas?|(?:como|donde).*solicit|como.*inscri|quiero.*practica|(?:tengo|hay) que hacer|por donde empiezo/.test(
      q,
    ) &&
    !/diferenc|compromiso|aprend|experiencia|quien|cuantas plazas/.test(q)
  )
    return 'practicas'
}

export function situacionesDePracticas(c) {
  const { q, tfg, tfm, prac, grad, entidad, docente } = c
  if (
    /empleabilidad|empleo[. ]unizar/.test(q) &&
    /universa|sigma|me (?:pasan|han dado)|buscar|pido|solicit|inscri|donde|ent(r|rar)|web|link|enlace/.test(
      q,
    ) &&
    !/docente|cuestionario|oferta de empleo|titulad|cv de|tutores/.test(q) &&
    !entidad
  )
    return 'portal'
  if (
    /^(?:y )?(?:donde |en que sitio )?(?:tengo que )?(?:miro|busco|entro|pido|consulto|veo)\b/.test(q) &&
    /practic/.test(q) &&
    /empleo\.unizar|empleabilidad|sigma/.test(q) &&
    !entidad &&
    !/nota|cuestionar|certific|filtro/.test(q)
  )
    return 'portal'
  if (
    !grad &&
    !tfm &&
    !/defen|erasmus|movilidad|exposicion|desafio|arraigo/.test(q) &&
    (tfg || !prac) &&
    /empresa|entidad|asociacion|fundacion|ong/.test(q) &&
    /fuera de (?:zaragoza|aragon)|otra (?:provincia|ciudad|comunidad autonoma)|otro municipio|solo (?:es )?para .*de (?:zaragoza|aragon)/.test(
      q,
    )
  )
    return 'territorioEntidad'
  if (
    prac &&
    !tfg &&
    !grad &&
    /remoto|desde casa|teletrabaj|modalidad (?:a distancia|online)|fuera de (?:zaragoza|aragon)|otra (?:provincia|ciudad|comunidad autonoma)|otro municipio/.test(
      q,
    )
  )
    return 'lugarPracticas'
  if (
    prac &&
    !tfg &&
    !grad &&
    /(?:puedo|compatib|simultane).*trabaj.*(?:a la vez|otro sitio|otra empresa|mismo tiempo)|(?:trabaj|contrato).*(?:otra empresa|otro sitio).*practica/.test(
      q,
    )
  )
    return 'compatibilidadTrabajo'
  if (
    !tfg &&
    /(?:adelantar|anticipar) (?:el |mi |un )?(?:trabajo|tareas)|(?:antes|ya|ahora).*(?:luego|despues).*(?:contar|poner|registrar|reconocer).*practic/.test(
      q,
    ) &&
    prac
  )
    return 'pendiente'
  if (
    !tfg &&
    /(?:vaya|empiece|incorpor|comien|empie|ir desde).*(?:sin papeles|no (?:hay|tengo) (?:papeles|el anexo)|sin firmar)|(?:esperar.*firma|firma.*esperar).*(?:practica|empresa)|(?:practica|empresa).*(?:esperar.*firma|firma.*esperar)|empresa.*(?:vaya|empiece).*(?:no tengo|sin firmar)/.test(
      q,
    )
  )
    return 'pendiente'
  if (
    /como (?:puedo )?(?:saber|ver|consultar|recibir).*nota|donde (?:puedo )?(?:ver|consultar|veo|consulto|miro|mirar).*nota/.test(
      q,
    ) &&
    prac &&
    !tfg
  )
    return 'notaPracticas'
  if (
    /(?:\bplazo|cuantos dias|cuando|cuanto tiempo).*(?:memoria|informe final)|(?:memoria|informe final).*plazo/.test(
      q,
    ) &&
    prac &&
    !tfg
  )
    return 'plazoMemoria'
  if (
    /(?:donde|como) (?:puedo )?(?:ver|encontrar|consultar|conocer|saber).*(?:mi tutor|tutor asignado)/.test(q)
  )
    return 'tutorPrivado'
  if (
    /entidades|empresas|asociaciones/.test(q) &&
    /listado|buscador|donde (?:veo|consulto)|(?:tienen|hay) (?:un )?convenio/.test(q) &&
    /convenio|ofertas|plazas|practica/.test(q)
  )
    return 'entidadesActuales'
  if (
    /(?:puedo|podria|es posible).*?(?:elegir|proponer).*(?:ong|entidad|asociacion|empresa).*(?:listado|lista|aparezca)/.test(
      q,
    ) &&
    !tfg &&
    !prac
  )
    return 'proponerEntidad'
  if (
    !/correo|email|contacto|equipo|pagina|profesorado/.test(q) &&
    /(?:socialfecem|social fecem)/.test(q) &&
    /(?:buscador|que pongo|filtr|no (?:veo|encuentro|sale|aparece)|encontrar|encuentro|como busco)/.test(q) &&
    /sigma|ofertas|practica/.test(q)
  )
    return 'ofertaSocial'
  if (
    prac &&
    !tfg &&
    /(?:requisito|inscri|plazo|oferta|condiciones|horario|codigo|filtro|estoy en|puedo|cuanto|cuand)/.test(
      q,
    ) &&
    cursoNoVerificado(q)
  )
    return 'otroCursoPracticas'
  if (
    /convocatoria|inscripcion/.test(q) &&
    /activa|en vigor|abierta|ahora mismo|a dia de hoy/.test(q) &&
    !grad &&
    !prac &&
    !tfg
  )
    return 'plazas'
}

export function situacionAcademica(c) {
  const { q, last, area, tfg, prac, grad } = c
  if (/beca|ayuda|pago|pagan|cobr|remuner/.test(q) && /enlazar|inaem|arraigo/.test(c.program))
    return titulados(c)
  if (
    prac &&
    /aprobado todo|ya (?:lo )?he terminado todo|he aprobado (?:la ultima|todo)|tras la graduacion|ya he defendido el tfg/.test(
      q,
    ) &&
    /terminar|seguir|continuar|prorrogar|finalizar/.test(q)
  )
    return 'finGrado'
  if (
    prac &&
    /(?:acab[oae]|termin[oae]|me grad[uú]o|fin del grado|fin de carrera)|todo aprobado/.test(q) &&
    /seguir|continuar|acaban|todavia|antes de (?:graduar|pedir)|sin (?:haber )?pedid/.test(q) &&
    !/enlazar|inaem|arraigo/.test(q)
  )
    return 'finGrado'
  if (
    /\btitulo\b/.test(q) &&
    /ya (?:he )?(?:pedi|solicite|tramit|encarg)|(?:pedido|solicitado|tramitado).*(?:grado|carrera|master|titulo)|derechos del titulo|titulo.*(?:pedido|solicitado|tramitado)/.test(
      q,
    ) &&
    !/no (?:he|tengo|lo he|lo tengo) |sin (?:haber )?(?:pedido|solicitado)|oferta|anuncio/.test(q) &&
    (prac || /estudiante|grado|master|graduad/.test(q))
  )
    return 'tituloSolicitado'
  if (
    /\b\d{2} anos|edad\b/.test(q) &&
    prac &&
    !grad &&
    !/reglamento|seguro|duracion|meses|trabaj|convenio/.test(q)
  )
    return 'orientacionEdad'
  if (
    /master/.test(q + ' ' + area + ' ' + last) &&
    /como estudiante.*(?:titulad|graduad)|titulad.*como estudiante/.test(q) &&
    /practica/.test(q)
  )
    return 'masterEstudiante'
}

export function requisitosYOfertas(c) {
  const { q, tfg, prac, grad, extra, curr, entidad } = c
  if (grad || /35 anos.*reglamento|practicas rurales/.test(q)) {
    const resp = titulados(c)
    if (resp) return resp
  }
  if (
    prac &&
    !tfg &&
    !entidad &&
    !curr &&
    !extra &&
    /\b(?:[2-9]\d|[123]\d\d) ects/.test(q) &&
    !/asignatura.*(?:vale|de \d+|tiene)|tutor|nota|anexo|condiciones|horas/.test(q)
  )
    return 'modalidades'
  if (
    !tfg &&
    !entidad &&
    /(?:90|120) ects/.test(q) &&
    !curr &&
    !extra &&
    /de donde|cuantos|basta|aprobados?|superados?|hace falta|me piden|necesito/.test(q)
  )
    return 'modalidades'
  if (/vacante|plaza/.test(q) && /subir|publicar|introducir|dar de alta/.test(q) && !tfg)
    return ofrecer(c) || 'convenio'
  if (
    /(?:\bplaza|cupo|vacante|sitio (?:libre|para)|reservame|apartame un|me reservas)/.test(q) &&
    !/matricul|plazo.*oferta|linea.*tfg.*titulo|seleccionado|convocatoria de/.test(q)
  ) {
    if (/formulario/.test(q)) return 'plazaFormulario'

    if (tfg) return 'plazasTFG'

    return 'plazas'
  }
  if (/extra|500 horas/.test(q) && (tfg || curr) && /(?:limite|tope|cuentan|computan|reducen)/.test(q))
    return 'sumaHoras'
  if (
    /(?:me llaman|contactan|entrevista).*(?:curricul(?!ar)|\bcv\b)|(?:curricul(?!ar)|\bcv\b).*(?:me llaman|contactan|entrevista)/.test(
      q,
    ) &&
    !entidad
  )
    return 'preseleccion'
  if (
    /\b(?:seguro(?: escolar| de accidentes)?|asegurad[oa]|cobertura|accidente)\b/.test(q) &&
    !/seguro que|seguro si|es seguro|seguro de que/.test(q) &&
    (tfg || prac)
  )
    return 'seguro'
  if (
    !tfg &&
    !extra &&
    /practicum|planes? (?:de estudios )?\d{3}/.test(q) &&
    (/practicum/.test(q) ||
      /horas|cuanto dura|que curso|semestr|anual|diferencia|entre (?:los )?planes/.test(q)) &&
    !/plazo|requisito/.test(q)
  )
    return horasCurriculares(c)
  if (
    prac &&
    /(?:verano|estival|agosto).*(?:evaluaci|calendario)|(?:calendario|evaluaci).*(?:verano|estival|agosto)|(?:cambi|modific|otras tareas|incidencia|no respet|tareas (?:son )?(?:diferentes|distintas|que no|no coinciden))/.test(
      q,
    ) &&
    !tfg &&
    !/cuestionario|borrador|gasto|coste|cuesta/.test(q)
  ) {
    const urgente = tramites(c)
    if (['cambio', 'incidencia', 'verano', 'horario'].includes(urgente)) return urgente
  }
}
