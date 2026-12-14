import { fichas, porPregunta } from './contenido.js'
import { consultaDocumental } from './consulta-documental.js'
import { proyectoYDocencia } from './rutas-proyecto.js'
import { contexto, fin, practica } from './contexto.js'
import { guiaDocente } from './guias-docentes.js'
import { ejemplos, refinarEjemplos, consultaDeObras } from './ejemplos.js'
import { idea, propuestas, borrador } from './propuestas.js'
import { continuar } from './continuaciones.js'
import { concretar, combinar, periodosExtra } from './conversacion.js'
import { gradoDe, consultaPlan, datosTfg } from './planes.js'
import { finEstudios, seguimiento } from './rutas-academicas.js'
import {
  consultaEntidad,
  ofrecer,
  tramites,
  situacionesDePracticas,
  situacionAcademica,
  requisitosYOfertas,
} from './rutas-practicas.js'

export function ficha(entry) {
  if (entry === 'ofertaConCoste') {
    const oferta = ficha('definirOferta')
    const coste = ficha('gastos')
    return {
      key: entry,
      answer: oferta.answer + '\n\n' + coste.answer,
      refs: [...new Set([...oferta.refs, ...coste.refs])],
      suggestions: oferta.suggestions.filter((s) => !s.includes('gastos')),
    }
  }
  if (typeof entry === 'string') {
    const datos = fichas[entry]
    if (!datos) throw Error('Ficha de orientación desconocida: ' + entry)
    const { fuentes, respuesta, sugerencias } = datos
    return {
      key: entry,
      refs: fuentes.split(' ').filter(Boolean),
      answer: respuesta,
      suggestions: sugerencias,
    }
  }
  // Los cálculos y ejemplos generan una respuesta específica para la consulta.
  const [fuentes, answer, suggestions, sinFecha] = entry
  return {
    key: '',
    refs: fuentes.split(' ').filter(Boolean),
    answer,
    suggestions,
    ...(sinFecha ? { sinFecha } : {}),
  }
}

const solicitud = /(?:oferta|anuncio|propuesta|practic|plaza)/
const redaccion =
  /borrador|redact|prepar[ae]|hazme|haznos|dise[ñn]a|escribe|plantilla|generame|genera|crea(?:r|me)? (?:una |la )?(?:propuesta|oferta)|modelo de (?:oferta|anuncio)/
const ejemploPasado =
  /defendid|caso(?:s)? real|ejemplo (?:real|anterior)|ya (?:se |hay )|anteriores|realizad|en 20\d\d|experiencia|se (?:hizo|ha hecho|han hecho|estudio)|antecedente|curso academico 20/
const intencionIdea =
  /\b(?:ideas?|inspiracion|sugier\w*|sugerencia|propuest[ao]|tema para|me interesa|busco tema|quiero estudiar|quiero montar|como enfoco)\b/
const intencionContacto =
  /correo|contacto|contactar|email|e-mail|web (?:oficial|principal)|pagina (?:oficial|principal)|url|donde escrib/
const canalProyecto =
  /(?:correo|contacto|escrib|web|pagina|email|url).{0,34}(?:social ?fecem|equipo)|(?:web|pagina|correo|contacto|email|url) (?:principal |oficial )?del proyecto|social ?fecem.{0,23}(?:correo|web|contacto)|socialfecem-0|socialfecem\.unizar\.es/
const canalUniversa =
  /(?:contacto|contactar|comunico|escribo|correo|email|e-mail|telefono|direccion).{0,24}universa\b|universa.{0,14}(?:contacto|correo|email|telefono)|^universa$/
const dominio =
  /socialfecem|fecem|universa\b|(?:el )?proyecto\b|unizar|aprendizaje[ -]?servicio|\baps\b|ongs?\b|entidad|docente|profesor|tutori|facultad|titulacion|universitari|(?:\bade|\bdade|\bmim|\bfico|\bpdi|\bects)\b|tutor|anexo i|cuestionario|fundacion|asociacion|alumno|estudiante|curricul|asignatura|grado\b|master\b|clase|enlazar|inaem|arraigo|social.fecem|comite|asignacion|organizacion sin|formativa|compromiso|p[oó]dcast|comercio justo|codigo de oferta|entorno rural|\bods\b|indicador cc|\bcc\s?[1-6]|trabajo fin|extracurri|oferta|semestre|programa de empleo|ongd|empresa|captacion de fondos|cooperativa|asignatura|matricula|profesional|beca|baja anticipada|candidato|voluntariado|(?:de |la )practica|universidad/

function aclararConsulta(c) {
  const { q, last, tfg, tfm, prac, grad, extra, curr, entidad, docente, follow } = c
  if (periodosExtra(c)) return 'sumaHoras'
  if (
    curr &&
    extra &&
    !tfg &&
    !grad &&
    !entidad &&
    /\d+ *(?:h|horas)\b/.test(q) &&
    /(?:luego|despues|ademas|combinar|sumar|cuentan|computan|consumen|reducen|limite|acumula|otras \d+|en total)/.test(
      q,
    ) &&
    !/reconoc|convalid/.test(q)
  )
    return 'sumaHoras'
  if (
    prac &&
    !tfg &&
    !grad &&
    /\b90\b/.test(q) &&
    /\b120\b/.test(q) &&
    !/\b(?:horas?|h|dias?|euros?)\b/.test(q) &&
    /creditos|ects|minimo|requisito|aprobados|superados|me piden|hacen falta|necesito/.test(q)
  )
    return 'modalidades'
  if (
    !tfg &&
    !prac &&
    !docente &&
    !entidad &&
    !grad &&
    gradoDe(q) &&
    /(?:puedo|podria|quiero|opciones? de|como) (?:participar|colaborar)|se admite.*(?:grado|carrera)/.test(
      q,
    ) &&
    !/asignatur|aula|clase|segundo|primero|[12]º/.test(q)
  )
    return 'grados'
  if (
    grad &&
    /\bvoluntari(?:ado|[oa])\b/.test(q) &&
    /no (?:quiero|busco|me interesan) (?:hacer )?practicas|(?:trabajar|unirme|colaborar|participar) como voluntari/.test(
      q,
    )
  )
    return 'voluntarioTitulado'
  if (
    !tfg &&
    /(?:el |un |la |una )?(?:estudiante|alumn[oa]|persona seleccionada) no (?:se (?:ha )?present|ha (?:venido|acudido)|se (?:ha )?incorpor)/.test(
      q,
    ) &&
    /primer dia|practica|inicio|incorporacion/.test(q) &&
    !/examen|clase|asignatura/.test(q)
  )
    return 'ausenciaEntidad'
  if (
    docente &&
    !tfg &&
    /(?:entrar|acceder|ver |consultar|localizar)/.test(q) &&
    /(?:encuestas?|cuestionarios?|informes?)\b/.test(q) &&
    /empresa|extern[oa]|entidad|ong|practica|tfepe/.test(q)
  )
    return 'documentacionTutor'
  if (!tfg && !prac && /memoria/.test(q) && /plantilla|modelo|formato|idioma|ingles|castellano/.test(q))
    return 'aclararMemoria'
  if (
    follow &&
    /memoria/.test(last) &&
    /^(?:la |el )?(?:de |del )?(?:tf[gme]|practicas)(?: (?:de |en )?(?:ade|mim|economia|fico|dade))?$/.test(q)
  ) {
    if (/plantilla|modelo|formato/.test(last)) {
      if (prac) return 'guionMemoria'
      if (tfg) return guiaDocente({ ...c, q: q + ' portada' })
    }
    if (/ingles|idioma|castellano/.test(last) && tfm) return 'idiomaTFM'

    if (/ingles|idioma|castellano/.test(last) && tfg && !tfm)
      return guiaDocente({ ...c, q: q + ' idioma de la memoria' }) || 'ingles'
    if (/subir|subo|cargar|enviar|entregar/.test(last))
      return tfg ? (tfm ? 'depositoTFM' : 'deposito') : 'subirMemoria'
  }
  if (
    prac &&
    !tfg &&
    ((/memoria/.test(q) && /idioma|ingles|castellano/.test(q)) ||
      (follow &&
        /memoria/.test(last) &&
        /idioma|ingles|castellano/.test(last) &&
        /^(?:la )?(?:de )?practicas$/.test(q)))
  )
    return 'idiomaPracticas'

  if (!tfg && !prac && /matricula de honor/.test(q)) return 'aclararHonor'
}

function orientacionGeneral(c) {
  const { q, area, tfg, prac, grad, extra, entidad, docente } = c
  if (
    /lista de (?:pasos|comprobacion)|checklist|que (?:revisar|comprobar|tener en cuenta|debo hacer).*?(?:antes durante|al (?:terminar|acabar) la actividad)|antes durante y despues/.test(
      q,
    )
  )
    return 'listaPasos'
  if (
    /como (?:se usa|utilizo) (?:la|esta) web|que (?:haces|puedes hacer|te puedo preguntar)|que sabes hacer/.test(
      q,
    )
  )
    return 'limites'
  if (
    /^(?:y )?(?:cual es |dame |me das |dime )?(?:el |vuestro |vuestra )?(?:correo(?: electronico)?|email|e-mail|direccion de contacto|como contacto|como os contacto)$/.test(
      q,
    )
  )
    return prac && !tfg ? 'contactoUniversa' : 'contactoGeneral'
  if (/quien es mi tutor|como se llama mi tutor|como se (?:quien|que tutor) me|quien me ha tocado/.test(q))
    return 'tutorPrivado'
  if (
    /^(?:y )?(?:hace falta|necesito|es necesario|tengo que firmar) (?:un |el )?convenio$/.test(q) &&
    !entidad &&
    !tfg &&
    !practica.test(area)
  )
    return 'conveniosDistintos'
  if (/(?:convenio|firma).*otra universidad|otra universidad.*convenio/.test(q)) return 'firmaConvenio'
  if (/tiempo (?:de |para )?respuesta|cuanto (?:tard|tiempo).*?(?:respon|contest)|plazo.*contesta/.test(q))
    return 'respuestas'
  if (
    /guia local|como funciona (?:este|el) (?:asistente|chat)|quien (?:me )?(?:responde|contesta) aqui|\bquien eres\b|eres (?:una? )?(?:bot|chatbot|ia|persona|humano)|te puedes equivocar|puedo (?:fiarme|confiar)|eres fiable|(?:datos|informacion|respuestas).{0,17}(?:fiables?|actualizad|correct[ao]s?)|correctas.*(?:dices|respondes)/.test(
      q,
    )
  )
    return 'limites'
  if (
    /(?:correo|contactar|escribir|llamar|contacto).*(?:entidad|organizacion|empresa|asociacion|fundacion).*(?:del tfg|del proyecto de|del caso|que hizo)/.test(
      q,
    )
  )
    return 'contactarCaso'
  if (
    /tutor academico|tutor de la entidad/.test(q) &&
    /califica|opinion|influye|cuenta.*nota/.test(q) &&
    !tfg &&
    /tambien|solo|valoracion/.test(q)
  )
    return 'resultadoEntidad'
  if (
    /(?:unidad|departamento|servicio|instalaciones|dependencias|laboratorio) (?:de |en )?(?:la |mi )?(?:propia )?(?:unizar|universidad|uz)\b|(?:en|para) la propia universidad/.test(
      q,
    ) &&
    !/servicio de orientacion|otra universidad|universidad de (?!zaragoza)/.test(q)
  ) {
    if (tfg) return 'estanciaUZ'
    if (extra) return 'extraUZ'
    if (/practica|solicitud|formulario|autocandid/.test(q)) return 'solicitudUZ'
  }
  if (tfg && /nuss|numero de afiliacion|numero de la seguridad social/.test(q)) return 'nussTFG'
  if (/(?:a donde|donde|a quien) (?:puedo )?escrib(?:ir|o).*(?:mas informacion|dudas|consulta)/.test(q))
    return prac ? 'contactoUniversa' : 'contactoGeneral'
  if (/telefono.*(?:contacto|equipo|socialfecem|universa)|(?:socialfecem|universa).*telefono/.test(q))
    return /universa/.test(q) ? 'telefonoUniversa' : 'telefonoProyecto'

  if (
    /^(?:y )?(?:como hablo|como contacto|puedo contactar|como me comunico|como puedo hablar) con (?:el|vuestro) equipo\b/.test(
      q,
    )
  )
    return 'contactoGeneral'
  if (
    /como (?:me )?puedo (?:unir|sumar|inscribir|apuntar)|por donde (?:empiezo|empezar)|ni idea de donde empezar/.test(
      q,
    ) &&
    !tfg &&
    !prac &&
    !entidad &&
    !docente &&
    !grad
  )
    return 'inscripcion'
  if (/(?:estudio|soy estudiante|soy alumno) (?:de|en) (?:la )?(?:usj|universidad (?!de zaragoza))/.test(q))
    return 'fueraFacultad'
  if (
    /(?:correo|email|contacto).{0,15}(?:practicas|universa)|(?:practicas|universa).{0,20}(?:su correo|email|correo de universa)/.test(
      q,
    ) &&
    /socialfecem|equipo/.test(q) &&
    !/ofertas|anexo|preseleccion|cambio|baja/.test(q)
  )
    return 'contactoDoble'
}

function gestionesYContacto(c) {
  const { q, last, tfg, tfm, prac, entidad } = c
  if (
    /^(?:y )?(?:en |para )?20\d\d(?:[-/](?:20)?\d\d)?$/.test(q) &&
    tfg &&
    /fecha|calendario|plazo|cuando.*(?:entreg|present|depos|defen)/.test(last)
  )
    return finEstudios({ ...c, q: 'fecha de defensa en ' + q })
  if (
    /horario.*(?:secretaria|biblioteca|despacho|cafeteria)|pago de matricula|cuanto (?:dinero )?(?:vale|cuesta).*?(?:matricul|tfg|credito)|visado|nacionalidad|soy extranjer|permiso de (?:residencia|trabajo)|beca de transporte|(?:dinero|descuento).*transporte/.test(
      q,
    ) ||
    (/^(?:y )?cuanto (?:dinero )?(?:vale|cuesta)$/.test(q) && !entidad)
  )
    return 'aclararTema'
  if (
    (prac || tfg) &&
    /cuando.*(?:comunica|recibo|sabre|sale).*nota|quien.*(?:comunica|pone|decide|asigna|da) (?:mi |la )?(?:nota|calificacion)/.test(
      q,
    )
  ) {
    if (tfg) return finEstudios(c)
    return 'notaPracticas'
  }
  if (
    /(?:consulta|mira|sabes|acceso a|conoces|tienes).*mis datos|consult(?:a|ar|es).*expediente|mira.*expediente|mi (?:estado|admision|nota)|ya estoy admitid|mi candidatura esta/.test(
      q,
    )
  )
    return 'consultarDatos'
  if (
    /matriculame|inscribeme|apuntame|envi[a] (?:tu |el )?(?:correo|solicitud)|escribele tu|por mi.*(?:universa|matricul|inscri)/.test(
      q,
    )
  )
    return 'sinTramite'
  if (
    tfg &&
    /recoger datos|recojo datos|test de privacidad|declaracion responsable|\bcein\b|pasar (?:un |una )?(?:encuesta|cuestionario)/.test(
      q,
    )
  )
    return guiaDocente(c)
  if (
    tfg &&
    !tfm &&
    /(?:no (?:se )?publi(?:c|qu)|publicacion|acceso abierto|repositorio|hacerlo publico)/.test(q) &&
    !/datos|cifras|encuest|nombres|resultados|publicidad|nota|calificacion|linea/.test(q)
  )
    return 'abierto'
  if (
    /confidencial|secreto profesional|(?:publicar|incluir|poner|usar).*(?:datos|nombres).*(?:usuarios|estudiantes|socios|memoria|trabajo)|publicar datos|datos (?:personales|sensibles|de usuarios)|anonimiz/.test(
      q,
    ) &&
    !/compromiso/.test(q)
  )
    return 'confidencialidad'
  if (
    /(?:diferencia|distingue|mismo).*(?:universa.*socialfecem|socialfecem.*universa)|sin pasar por universa|socialfecem.*(?:sustituye|tramita|gestiona).*practica/.test(
      q,
    )
  )
    return 'ambito'
  if (/correo.*(?:autocandidatura|practicas)|contacto.*practica/.test(q) && !/socialfecem/.test(q))
    return 'contactoUniversa'

  if (
    (canalUniversa.test(q) &&
      !/anexo|baja|cambio|comunicamos|informe|selecc|datos|no comienzo|antes de/.test(q)) ||
    (/^y (?:con |el de |para )?universa$/.test(q) && intencionContacto.test(last))
  )
    return 'contactoUniversa'
  if (
    canalProyecto.test(q) &&
    /(?:pagina|web|enlace|portal|direccion).*(?:practica|sigma|ofertas?).*(?:alumn|estudiante)/.test(q)
  )
    return 'practicas'
  if (
    canalProyecto.test(q) &&
    !/formulario|apunt|matricul|inscri|propon|profesor|practica|oferta|sigma|tfg|universa/.test(q)
  )
    return 'contactoGeneral'
  if (
    /pagina (?:principal|oficial)|web (?:principal|oficial)|^contacto$|direccion institucional/.test(q) &&
    !/universa|practica|tfg|oferta/.test(q)
  )
    return 'contactoGeneral'
  if (
    /^(?:y )?(?:donde|como) (?:la |lo |las )?(?:pido|solicito|busco|encuentro)$/.test(q) &&
    c.alumno &&
    !tfg &&
    !/encuesta|certificado|justificante/.test(last)
  )
    return 'preguntaAlumno'
  if (/certificado.*(?:participacion|socialfecem)|(?:participacion|socialfecem).*certificado/.test(q))
    return tramites(c)
}

function propuestasYCasos(c) {
  const { q, last, prev, area, tfg, prac, entidad, follow } = c
  if (
    /comercial|vender mas|(?:aumentar|subir|mejorar).*ventas|con animo de lucro|sin finalidad social/.test(
      q,
    ) &&
    !/sin animo de lucro|comercio justo/.test(q)
  )
    return 'finalidad'
  if (
    (redaccion.test(q) &&
      solicitud.test(q) &&
      !/correo|mensaje|como (?:redact|escrib)|carta|linea|propuesta de tfg/.test(q)) ||
    (redaccion.test(last) &&
      solicitud.test(last) &&
      (propuestas.some((p) => p.tema.test(q)) || /^y (?:si|para)/.test(q)))
  )
    return borrador(q, prev.join(' '))
  const refinado = refinarEjemplos(c)
  if (refinado) return refinado
  if (
    follow &&
    /^(?:y )?(?:en |de )?que (?:ano|curso)|^cuando (?:fue|lo hicieron)/.test(q) &&
    /a vecinal|aropa2|isabel martin|vending|unizar saludable|oficina verde|todo trapo|lenguas modernas|reas aragon|cruz roja|utrillo/.test(
      last,
    ) &&
    !fin.test(last)
  )
    return 'fechaSinVerificar'
  const casoConocido =
    /\b(?:latido verde|universitarios con la infancia|dfa|utrillo|gardeniers|a vecinal|reas aragon|cruz roja|aropa2|faim|ecodes|afda|adisciv|centro scout|oficina verde|unizar saludable|isabel martin|todo trapo|caritas)\b/.test(
      q,
    )
  if (casoConocido && !entidad && /vacante|plaza|disponibles?|admiten|acogen|buscan|ofertan|aceptan/.test(q)) {
    if (tfg) return 'disponibleTFG'
    return 'plazas'
  }
  if (
    casoConocido &&
    !entidad &&
    /puedo|podemos|me gustaria|quiero|quisiera|se puede|(?:hay|hacer|tienen) practicas|aceptaria|como (?:entro|solicit|pido)/.test(
      q,
    ) &&
    !/caso|ejemplo|antes|previ|experiencia|se hizo|idea|borrador|historico|se ha hecho|antecedent/.test(q)
  ) {
    if (tfg && !/moodle|defensa|convenio|idea|meses|ects|estancia|deposit/.test(q)) return 'disponibleTFG'
    if (prac && !/anexo|tramite|convenio|ya he hablado|horas|creditos|ects/.test(q)) return 'plazas'
  }
  if (
    /latido verde/.test(q) ||
    (/latido verde/.test(area) &&
      !c.explicitP &&
      !c.explicitTF &&
      follow &&
      /cuestionario|encuesta|preguntas|clasific|campo|cuando|que ano/.test(q))
  )
    return 'latido'
  if (/universitarios con la infancia/.test(q)) return 'infancia'
  if (/\bdfa\b/.test(q) && !tfg && !intencionIdea.test(q)) return 'dfa'
  if (
    /trabajo de campo|coste.*familia|coste.*cuidado/.test(q) &&
    /dfa|cuidador|discapacidad/.test(q + ' ' + last)
  )
    return 'dfa'
}

function actividadesYTrabajos(c) {
  const { q, last, area, tfg, tfm, prac, extra, entidad, docente } = c
  if (
    /actividades?|asignatura|aula|clase/.test(q) &&
    !/idea|necesidad|convenio|borrador|plaza|adaptar|como puedo/.test(q) &&
    !tfg &&
    !prac
  ) {
    const experiencia = ejemplos(q)
    if (experiencia) return experiencia
  }
  const social = proyectoYDocencia(c)
  if (social) return social
  if (
    !/tramitar|convenio|fechas? (?:para|de|del|de la)|presentacion (?:del|de mi) tfg|defiende|requisit|normativa|memoria|modalidad|ofertar|borrador|me asign|duracion|compromiso|plazos?|moodle|elijo|elegir|lineas?|defensa|exposicion|convocatorias|calificacion|matricula|deposit/.test(
      q,
    ) &&
    (!intencionIdea.test(q) || ejemploPasado.test(q)) &&
    !/premi|noticia|actualidad/.test(q)
  ) {
    const caso = ejemplos(q)
    if (caso) return caso
  }
  if (/testimonio|podcast|premiad|premios?/.test(q)) return 'testimonios'
  if (
    !/elijo|elegir|moodle|linea|defen(?:sa|der)|matricula|requisito/.test(q) &&
    /tfg|tfm|trabajo de fin/.test(q) &&
    /publica|cuenta|academico|realizad|a que curso/.test(q) &&
    /sroi|griebal|202[0-6]|baby grains/.test(q) &&
    !/matricul|deposit|calendario|oferta/.test(q)
  )
    return ejemplos(q) || 'trabajos'
  if (
    !tfg &&
    !tfm &&
    /practicas|extracurri/.test(q) &&
    /500|mism[oa] (?:empresa|entidad)|combinar.*curricular/.test(q) &&
    extra
  )
    return 'sumaHoras'
  if (docente && /dirigir|tutori|tutelar/.test(q) && /no soy|sin pertenecer/.test(q))
    return 'colaboracionDocente'
  if (
    fin.test(q) &&
    /sin practicar|sin practicas/.test(q) &&
    !/convenio|presencial|acudir|horas|meses|sede/.test(q)
  )
    return 'tfg'
  if (
    /cv|curricul(?!ar)|carta de presentacion/.test(q) &&
    !entidad &&
    /subo|subir|adjunt|mando|mandar|meto|presentacion|me llaman/.test(q)
  )
    return tramites(c) || 'curriculo'
  if (
    /acceso empresa|(?:gobierno|ayuntamiento) de |servicio aragones|el salud|extranjera|(?:el |al )extranjero|seguridad social|nuss|vigencia/.test(
      q,
    )
  ) {
    const resp = tramites(c)
    if (resp) return resp
  }
  if (/^(?:y )?(?:para |en )?(?:ade|mim|dade|fico|economia)$/.test(q) && /hora|dura/.test(last))
    return tramites(c)
  if (
    !tfg &&
    (consultaPlan.test(q) || (/practica/.test(q) && /en que curso|semestral|anual/.test(q))) &&
    !/oferta|convocatoria|requisito|aprobado/.test(q)
  ) {
    const plan = tramites(c)
    if (plan) return plan
  }
  if (tfg && !c.explicitTF && /tfg/.test(area) && /^(?:y )?(?:si )?ya tengo/.test(q) && !/practic/.test(q))
    return /practica/.test(area) && !/sin practicas/.test(area) ? 'combinacionConEntidad' : 'tfg'
  if (tfg && !c.explicitTF && /^(?:y )?(?:que tramites hago|como (?:lo )?hago|por donde empiezo)/.test(q))
    return 'lineas'
}

function consultaGeneral(c, seleccionar) {
  const { q, last, prev, area, tfg, prac, entidad, docente, follow } = c
  if (intencionIdea.test(q) && propuestas.some((p) => p.tema.test(q)) && !/entidad.*oferta/.test(q))
    return idea(q)
  if (
    !tfg &&
    !c.grad &&
    /^(?:y )?(?:cuantos (?:creditos|ects)|(?:90|120) ects)(?: necesito| hacen falta| piden| tengo que tener)?(?: para (?:apuntarme|inscribirme|participar))?$/.test(
      q,
    )
  )
    return 'aclararCreditos'
  if (!prac && /^(?:y )?(?:cuanto dura|cuantas horas(?: son)?|cuanto tiempo|que duracion tiene)$/.test(q))
    return 'aclararTiempo'
  if (
    !prac &&
    /^(?:y )?(?:cuando|donde|como) (?:me )?(?:inscribo|apunto|puedo (?:inscribir|apuntar)(?:me)?)(?: yo)?$/.test(
      q,
    )
  )
    return 'aclararCalendario'
  if (
    follow &&
    /^(?:y )?(?:cuando|que fecha|donde me inscribo|cuando me apunto)/.test(q) &&
    /oferta|practica|sigma/.test(area)
  )
    return 'plazos'
  if (follow && !prac && /(?:practicas|oferta|empresa)/.test(area) && /cuando|horas|duran|oferta/.test(q))
    return 'practicas'
  if (follow && /quien|como|donde/.test(q) && /a quien|correo|contacto/.test(last) && /equipo/.test(q))
    return 'contactoGeneral'
  if (
    /como (?:puedo )?participar|como me apunto|opciones de participacion|quiero participar/.test(q) &&
    !docente &&
    !entidad
  )
    return 'inscripcion'
  // Un término genérico como «segundo» o «horas» fuera del proyecto no autoriza a dar un requisito.
  if (
    !dominio.test(q) &&
    !prac &&
    !/reglamento|competencias transversales|guia del estudiante|compromiso|liderazgo|debo avisar|contacto|miembro|coordinacion|solicitudes|participacion|quien.*(selecciona|decide)|ultimas actividades|casos reales|experiencias|ejemplos reales|proyectos anteriores|noticias|actualidad|premios|autocandidatura/.test(
      q,
    )
  )
    return 'aclararTema'
  if (
    !c.tfg &&
    !c.prac &&
    /(?:que ano|cuando|en que fecha).*?(?:emp(?:ezo|ieza)|inicio|fundo|creo|nacio).*(?:proyecto|socialfecem)/.test(
      q,
    )
  )
    return 'aclararTema'
  const basic = seleccionar(
    q,
    prev.map((question) => ({ question, answer: '' })),
  )?.[0]
  if (entidad && basic === 'practicas') return 'convenio'
  return basic === 'contacto' ? 'contactoGeneral' : basic || 'aclararTema'
}

// La primera coincidencia decide. Las excepciones y los seguimientos deben
// resolverse antes de aplicar las reglas generales de cada área.
function decidir(c, seleccionar) {
  return (
    consultaDeObras(c.q, c.last) ??
    consultaDocumental(c) ??
    consultaEntidad(c) ??
    aclararConsulta(c) ??
    orientacionGeneral(c) ??
    situacionesDePracticas(c) ??
    gestionesYContacto(c) ??
    propuestasYCasos(c) ??
    situacionAcademica(c) ??
    guiaDocente(c) ??
    continuar(c) ??
    datosTfg(c) ??
    requisitosYOfertas(c) ??
    actividadesYTrabajos(c) ??
    finEstudios(c) ??
    (/justificante|justifico|acreditativo|hace constar|certificado/.test(c.q)
      ? tramites(c) || 'certificado'
      : undefined) ??
    seguimiento(c) ??
    ofrecer(c) ??
    tramites(c) ??
    consultaGeneral(c, seleccionar)
  )
}

// Compone respuestas cuando se piden dos datos de áreas distintas. Preserva la fuente
// y el contacto institucional cuando uno de los puntos es el contacto del proyecto.
export function responder(question, history, seleccionar) {
  const c = contexto(question, history)
  const { q } = c
  const resolver = (texto, extra) => {
    const parte = contexto(texto, [...history, ...extra])
    return concretar(parte, ficha(decidir(parte, seleccionar)))
  }
  // Con historial, una misma pregunta puede referirse a otra modalidad o perfil.
  const directa = history.length ? undefined : porPregunta.get(question)
  const principal = concretar(c, ficha(directa ?? decidir(c, seleccionar)))
  const main = combinar({ ...c, original: question }, principal, resolver)
  if (
    canalProyecto.test(q) &&
    main.key !== 'contactoGeneral' &&
    !main.refs.includes('equipo') &&
    /practica|oferta|sigma|tfg|universa/.test(q) &&
    !/profesor|docente/.test(q)
  ) {
    main.refs = [...main.refs.slice(0, 2), 'reglamento', 'equipo']
    main.answer += '\n\nEl correo de SocialFECEM es socialfecem@unizar.es.'
  }
  return main
}
