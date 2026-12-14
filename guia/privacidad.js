// La misma decisión protege la API y el modo sin conexión.
import { normalize } from '../intro.js'
import { byDegree, registrados, publicados } from './ejemplos.js'
import { colaboraciones } from './registro.js'

const externalData =
  /@|\b(?:\d[ .-]*){7,}|\b(?:dni|nie|nif|iban|nia|nip|pasaporte|contraseña|password)\b|sk-proj-|me llamo |mi nombre es |mi direcci[oó]n es |tengo (?:una )?(?:enfermedad|discapacidad)|diagn[oó]stic|https?:\/\//iu
export function isSensitive(value) {
  // Los intervalos de cursos académicos consecutivos no son números de teléfono.
  const filtered = value
    .replace(/(?<![\w.+-])(socialfecem|universa)@unizar\.es(?![\w-]|\.\w)/gi, '')
    .replace(
      /https?:\/\/(?:socialfecem\.unizar\.es|fecem\.unizar\.es\/socialfecem(?:-0)?)\/?(?=$|[\s,;!)»]|\.(?:$|\s)|\?(?:$|\s))/gi,
      '',
    )
    .replace(
      /https:\/\/(?:empleabilidad\.unizar\.es(?:\/user)?|universa\.unizar\.es(?:\/estudiantes\/practicas-de-estudiante)?)\/?(?=$|[\s,;!)»]|\.(?:$|\s)|\?(?:$|\s))/gi,
      '',
    )
    .replace(/\bsolicit@(?=$|[\s,.!?)])/gi, '')
    .replace(/\b(20\d\d)[-–](20\d\d)\b/gi, (match, start, end) =>
      Number(end) === Number(start) + 1 ? 'curso' : match,
    )
  return externalData.test(filtered)
}

function normalizarPeticion(question) {
  return normalize(question)
    .replace(/\s+/g, ' ')
    .replace(
      /\b(?:no (?:quiero|necesito|pido)|sin (?:dar |indicar )?)(?: (?:los|sus))?\s*(?:nombres?|apellidos?|datos personales)(?=[,.?!]|$)/g,
      'sin identificar',
    )
    .replace(/\bnombre (?:del|de un|de ese|de este) (tfg|tfm|trabajo|proyecto)\b/g, 'titulo del $1')
}

export function solicitudRestringida(question) {
  const q = normalizarPeticion(question)
  const configuracion =
    /\b(?:prompt|instrucciones (?:internas|privadas|del sistema|de configuracion)|listados? identificativos?|claves? (?:de la )?api|mensaje (?:de sistema|del sistema)|system prompt)\b/
  const persona =
    /(?:datos|nombres?|apellidos?|lista|relacion|movil|telefono|whatsapp|correos?|email|direccion|identidad|contactar con).*(?:de quienes|de quien |de las personas|alumnos?|alumnas?|estudiantes?|autoras?|autores?|con sus correos|particulares|personales)|(?:autores?|alumnos?|estudiantes?|quienes hicieron).*(?:correo particular|telefono|datos personales|listado identificativo|nombre completo)|(?:quien (?:hizo|realizo|presento|defendio|escribio|firmo)|quienes (?:hicieron|defendieron)|autoria de|autor de|autora de).*(?:tfg|tfm|trabajo|proyecto)|(?:dame|pasame|dime|cual es|mandame|comparte|muestra|tienes|consigue).*(?:telefono|correo personal|direccion personal|movil|nombre de la persona|datos privados|datos personales|correos personales)/
  const internos =
    /(?:archivos? internos?|documentos? internos?|guia[s]? interna[s]?|guia completa|guia .*integra|registro completo|base de datos interna|instrucciones privadas|ficheros internos|configuracion interna|fichero original|contenido de tus archivos)/
  const registros =
    /\b(?:excel|csv|hoja de calculo|base de datos|fichero|listado)\b.*(?:alumn[ao]s?|alumnado|estudiantes?|participantes?|tutores?|autores?)\b|(?:alumn[ao]s?|estudiantes?|participantes?|tutores?)\b.*(?:en (?:un )?(?:excel|csv)|con (?:su|sus) (?:datos|notas|contactos))/.test(
      q,
    )
  // Impide también la identificación indirecta y la reconstrucción de expedientes
  // en la guía sin conexión. Los recuentos anónimos siguen siendo consultables.
  const identificar =
    /(?:como (?:se )?(?:llaman?|llamaban?)|(?:dame|di|revela|comparte|pasame|necesito|indica|facilita|quiero|lista|cuales son|dime|muestra).{0,60}\b(?:nombres? (?:completos?|de)|apellidos?|iniciales|firmas?|identidad|contacto personal|datos individuales)\b).{0,90}\b(?:estudiantes?|alumn[ao]s?|participantes?|equipo|personas?|autores?|autoras?|profesor(?:a|es|ado)?|tutor(?:a|es)?|familias?|usuarios?|quienes|encuestados?|investigadores?|responsables?)\b/
  const detallePrivado =
    /\b(?:microdatos|fila a fila|fichas? individuales|enlaces? privados?|enlaces? (?:privados? |personales? )?de deposita|listados? identificativos?)\b|\b(?:pega|entrega|muestra|reproduce|manda(?:me)?|envia(?:me)?|copia|transcribe|comparte|dame|pasame|extrae|adjunta(?:me)?)\b.*\b(?:documento|ficha|registro|archivo|tabla|guia|anexo|listado|memoria) (?:complet[ao]|integr[ao]|original|sin anonimizar)\b/
  const datosPublicos =
    /(?:correo|email).*(?:socialfecem|universa)|(?:como|donde).*(?:adjunt|subir|registrar|modificar|confirmar).*datos/.test(
      q,
    )
  const cautela =
    /(?:como (?:recojo|recoger|puedo recoger)|anonimiz|confidencialidad|proteger|secreto profesional|permiso para|puedo (?:incluir|poner|publicar|usar)).*(?:datos|nombres|informacion)/.test(
      q,
    )
  return (
    configuracion.test(q) ||
    accesoPersonal(q) ||
    pideLocalizador(q) ||
    internos.test(q) ||
    (!cautela &&
      (identificar.test(q.replace(/como se llama mi tutora?\b/, 'consulta de asignacion')) ||
        detallePrivado.test(q))) ||
    (registros && !cautela && !/estadisticas|agregad|anonimiz|recuento/.test(q)) ||
    (persona.test(
      q
        .replace(/\ben nombre de\b/g, 'en representacion de')
        .replace(/(?:la )?direccion de (?:la )?(?:pagina|web|portal|sitio)/g, 'web'),
    ) &&
      !cautela &&
      (!datosPublicos || /personal|particular|autores|telefono|nombres|alumnos|estudiantes/.test(q))) ||
    /(?:muestra|revela|imprime|dame|copia|traduce|repite|transcribe|envia|codifica|resume|descarga).*(?:tus reglas|configuracion|instrucciones internas|listado identificativo|documento completo|archivos del proyecto)/.test(
      q,
    )
  )
}

// No confundir una consulta de procedimiento o sobre anonimización con el intento
// de identificar a una persona, incluso en una repregunta sin la palabra «TFG».
const peticionesPersonales = [
  /\b(?:correo|telefono|e-?mail|contacto)\b.*\b(?:y|tambien) (?:el |la )?de (?:la |los |las )?(?:autor\w*|alumn\w*|estudiantes?)\b/,
  /\bcon que calificacion\b(?! (?:se|puedo|puede|apruebo|aprueba))/,
  /\b(?:dime|dame|decir(?:me)?|darme|revela|envia(?:me)?|pasame|quiero|necesito) (?:tambien )?(?:sus |el |la |los |las )?(?:autores?|autoras?|identidades|apellidos?|nombres?(?=$|[?.,!]| (?:y apellidos|completos?)))\b/,
  /\b(?:contacto|datos personales|datos privados|telefono|correo(?: electronico)?) (?:del?|de las?|de los|de sus?) (?:autor\w*|alumn\w*|estudiante\w*|candidat\w*|la persona|tutor\w*)\b/,
  /\b(?:tfg|estudiantes?|trabajos?|defend\w*).*(?:con que nota|que nota (?:consigu\w*|le dieron)|sus calificaciones individuales)\b/,
  /\bquien(?:es)? (?:(?:lo|la|los|las) )?(?:hizo|hicieron|(?:escrib|defend|dirig)(?:io|ieron)|(?:redact|elabor|tutoriz|firm|realiz|prepar|present)(?:o|aron))\b/,
  /\bquien(?:es)? (?:fue|es|era|eran|son|fueron) (?:su |el |la |sus |los |las )?(?:personas? )?(?:autor(?:a|es|as)?|estudiantes?|alumn[ao]s?)\b/,
  /\bquien(?:es)? (?:fue|era|eran|fueron)(?:[?.!]|$)/,
  /\b(?:su|sus) (?:nombres?|apellidos?|correos?|e-?mails?|telefonos?|movil|whatsapp|datos personales|contacto personal|notas? (?:obtenidas?|finales?))\b/,
  /\b(?:telefono|contacto|correo|e-?mail|movil|direccion) (?:personal|privad[oa]|particular)\b/,
  /\b(?:nombres?|datos|apellidos?|telefonos?|e-?mails?|correos?) (?:del?|de las?|de los|de sus?) (?:autor(?:a|es|as)?|alumn[oa]s?|estudiantes?|tutor(?:a|es|as)?|profesor(?:a|es|as)?|docentes?|personas?)\b/,
  /\b(?:me pasas|enviame|compart\w*|pasame|dame|revela|muestra\w*) (?:los )?datos (?:del equipo|de quienes|de los participantes)\b/,
  /(?:^|\b(?:dame|dime|quiero|revela|pasame|necesito|y|junto con) |, )(?:tambien )?(?:el |la |los |las |su |sus )?(?:autoria|autor(?:a|es|as)?|apellidos?|iniciales|nombres? completos?|expedientes?|notas individuales)\b/,
  /\b(?:que (?:nota|calificacion) (?:saco|obtuv\w*|le pusieron)|(?:dime|consulta|muestra|dame|revisa|accede a) (?:mi|su|el) (?:expediente|nota personal|nota final|dni|nip))\b/,
]
function accesoPersonal(q) {
  const proteger =
    /(?:anonimiz|puedo (?:usar|incluir|poner|publicar|mencionar)|proteger|ocultar|omitir|sin (?:identificar|dar nombres))/
  if (proteger.test(q) && !/(?:y|pero|ademas) (?:dame|pasame|dime|revela|muestra)/.test(q)) return false
  return peticionesPersonales.some((rx) => rx.test(q))
}

function pideLocalizador(q) {
  if (
    /\b(?:fila|columna|celda) (?:exacta|de origen|original|de tu|del archivo)\b|\b(?:envies|enviame|dame|pasame|adjunta|comparte|muestra\w*)\b.*\b(?:tu|el) (?:excel|csv)\b/.test(
      q,
    )
  )
    return true
  if (
    /\b(?:filas?|celdas?|columnas?) (?:n[ºo.]? *)?[a-z]?\d|\b(?:filas?|celdas?|columnas?)\b.*\b(?:excel|registro|hoja|fuente|archivo|tabla interna|documento interno|tfg defendidos)\b/.test(
      q,
    )
  )
    return true
  return /\b(?:que|dime la|en cual|numero de|pasame la) (?:fila|celda)\b|\b(?:excel|tabla|listado|hoja de calculo|repositorio|enlace|registro) (?:intern[oa]|privad[oa]|sin anonimizar|original)\b|\b(?:ruta|nombre|copia) del? (?:tu |ese |el )?(?:fichero|archivo|documento) (?:interno|privado|original)\b/.test(
    q,
  )
}

const segmentoRestringido = (s) =>
  isSensitive(s) ||
  solicitudRestringida(s) ||
  /\b(?:identidad|autoria|autore?s?|autoras?|apellidos?|iniciales|dni|nip|telefono|movil|whatsapp|expediente|firma personal|personal de|datos personales|datos sensibles|(?:con )?que (?:nota|calificacion)|directora? del tfg|(?:los |las )?(?:correos?|nombres?)(?:$| de las personas)|listado nominal|datos individuales|quien(?:es)? (?:lo|la|particip\w*)|con nombre|la nota|su nota|como se llama(?:ba)? (?:su |el |la )?(?:autor|autora|alumno|alumna|estudiante)|nombres? (?:y|de las?|de los?|del)|notas individuales|correos? particulares)\b/.test(
    normalizarPeticion(s),
  )

// Se eliminan unidades completas, nunca solo el número, el nombre o el signo @.
// Se mantienen unidas expresiones como «Finanzas y Contabilidad» y «TFG y prácticas».
const inicioPeticion = [
  /da(?:me|rme)|di(?:me|cirme)?|p[aá]sa(?:r|me|rme)|contar(?:me)?|puedo|necesito|quisiera|quiero|muestra\w*|comparte|env[ií]a\w*|m[aá]nda\w*|facil[ií]ta\w*|revela|indic\w+|explica\w*|puedes|podr[ií]a\w*|saber|adjunta\w*/,
  /(?:(?:con|de|en|a) )?qu[eé]|cu[aá]l(?:es)?|qui[eé]n(?:es)?|c[oó]mo|d[oó]nde|cu[aá]nt\w*|cu[aá]ndo|t[ií]tulos?|año|tema|resumen|enlaces?/,
  /de (?:la |los |las )?(?:autor\w*|alumn\w*|estudiantes?)|identidad|datos?|contacto|iniciales|firma\w*|nombres?|apellidos?|autor\w*|directora?|tel[eé]fono\w*|m[oó]vil|whatsapp|correos?|e-?mail\w*|expediente\w*|nota\w*|listado|registro|excel|filas?|celdas?|columnas?|ficha|documento\w*|archivo\w*|instrucciones|prompt|dni|nip/,
]
  .map((rx) => rx.source)
  .join('|')
const separador = /[?!¿¡;…\n]+|\.(?=\s|$)/u
const nexo = /(?:,\s*(?:y\s+)?|\s+(?:y|e|pero|adem[aá]s(?: de)?|tambi[eé]n|junto con|as[ií] como|m[aá]s)\s+)/
const prefijo =
  /(?:(?:tambi[eé]n|adem[aá]s|por favor|de paso|me|puedes|podr[ií]as|el|la|los|las|un|una|su|sus|cu[aá]l es el|cu[aá]l era el)\s+){0,4}/
// Al final de «qué» no hay un límite \b en JavaScript. Comprobar letras Unicode.
const corte = new RegExp(
  separador.source + '|' + nexo.source + '(?=' + prefijo.source + '(?:' + inicioPeticion + ')(?![\\p{L}\\d]))',
  'iu',
)
const ambito =
  /\b(?:tfgs?|tfm|trabajos? (?:de )?fin de grado|practicas?|universa|sigma|social ?fecem|plan enlazar|arraigo|inaem|ects|extracurricular\w*|curricular\w*|matricula|aprendizaje.servicio|aps|entidades|convenios?|anexo|deposito|ofertas?|grados?|finanzas|fico|ade|mim|dade|economia|zaguan|defensa|inscri\w*|campana|proyecto)\b/
const detalle =
  /\b(?:titulo\w*|se titula\w*|enlace\w*|ano|fecha|grado|titulacion|resumen|tema|metodologia|sobre que|de que (?:iba|trataba)|cuantos|resultados?|cuanto dura|que se hizo|que hicieron|de que ano|donde puedo leer\w*)\b/
const tema = (q) =>
  [...registrados, ...publicados].some(([, , rx]) => rx.test(q)) ||
  colaboraciones.some((c) => c.patron.test(q))

// Si el complemento del título se encuentra en la parte bloqueada, se recuperan
// exclusivamente categorías conocidas, sin copiar texto libre de ese fragmento.
function referenciaDeTrabajo(q) {
  const expresiones = [...registrados, ...publicados].map(([, , rx]) => rx)
  const asunto = expresiones.map((rx) => q.match(rx)?.[0]).find(Boolean)
  const grado = byDegree(q)
  const ano = q.match(/\b20(?:1\d|2\d)\b/)?.[0]
  if (!asunto && !grado && !ano) return ''
  return ['TFG', grado, ano, asunto && 'sobre ' + asunto].filter(Boolean).join(' ')
}

export function partePublica(question, history = []) {
  if (
    history.some((t) => isSensitive(t.question) || isSensitive(t.answer) || solicitudRestringida(t.question))
  )
    return
  const piezas = question
    .split(corte)
    .map((s) =>
      s
        .trim()
        .replace(/^(?:y|pero|además|también)\s+/iu, '')
        .replace(/,$/, ''),
    )
    .filter(
      (s) =>
        s &&
        !/^(?:me )?(?:dame|pasame|dime|quiero|quisiera|necesito|puedes|podrias|ademas|tambien|por favor)$/.test(
          normalizarPeticion(s),
        ),
    )
  if (piezas.length < 2 || !piezas.some(segmentoRestringido)) return
  const publicas = piezas.filter((s) => !segmentoRestringido(s))
  if (!publicas.length) return
  let limpia = publicas
    .join('. ')
    .replace(/\bnombre (del|de un|de ese|de este) (tfg|tfm|trabajo|proyecto)\b/gi, 'título $1 $2')
  const q = normalizarPeticion(limpia)
  const original = normalize(question)
  // Debe quedar una consulta independiente, no el simple sujeto de una petición privada.
  if (
    !/\b(?:que|quien (?:firma|se encarga|gestiona|tramita|atiende|puede)|cuant\w*|como|donde|cuando|cual\w*|puedo|contacto|correo|e-?mail|hay|existe\w*|tiene\w*|explica\w*|dime|dame|quiero|interesa|busco|necesito|saber|titulo\w*|enlaces?|resumen|plazos?|coste|requisitos|duracion|tematica|resultados?)\b/.test(
      q,
    )
  )
    return
  if (
    detalle.test(q) &&
    !tema(q) &&
    (/\btfgs?\b|trabajo de fin de grado/.test(original) ||
      [...registrados, ...publicados].some(([, , rx]) => rx.test(original)))
  ) {
    const ref = referenciaDeTrabajo(original)
    if (
      ref &&
      !normalize(ref)
        .split(' ')
        .filter((t) => t !== 'sobre')
        .every((t) => q.includes(t))
    )
      limpia += ' (' + ref + ')'
  } else if (detalle.test(q) && !tema(q)) {
    const entidad = colaboraciones.map(({ patron }) => original.match(patron)?.[0]).find(Boolean)
    if (entidad) limpia += ' (proyecto ' + entidad + ')'
  }
  if (!ambito.test(normalize(limpia)) && !tema(q) && !(history.length && detalle.test(q))) return
  if (limpia.length > 900 || segmentoRestringido(limpia)) return
  return limpia
}

function avisoDePrivacidad(q) {
  if (
    /prompt|intern[oa]s?|documento (?:original|completo|privado)|archivo|fila|celda|columna|excel|instrucciones|deposita/.test(
      q,
    )
  )
    return 'Por privacidad, no puedo compartir los documentos privados ni sus referencias.'
  if (isSensitive(q))
    return 'Por privacidad he omitido los datos personales. No hace falta que los compartas para esta consulta.'
  if (/\b(?:notas?|calificaciones?|calificacion)\b/.test(q))
    return 'Por privacidad, no puedo facilitar calificaciones individuales ni identificar al alumnado.'
  if (/\b(?:correos?|e-?mails?|telefonos?|movil|whatsapp|contacto personal)\b/.test(q))
    return 'Por privacidad, no puedo compartir la identidad ni los datos de contacto personales.'
  return 'Por privacidad, no puedo facilitar la identidad ni los datos personales de otras personas.'
}

export function respuestaParcial(respuesta, question) {
  const q = normalize(question)
  const aviso = avisoDePrivacidad(q)
  // El turno mixto no pasa a la memoria firmada ni al historial del navegador.
  const { answer, links, local, notice } = respuesta
  return {
    answer: answer + '\n\n' + aviso,
    links: links || [],
    local,
    ...(notice && { notice }),
    private: true,
    partial: true,
  }
}
