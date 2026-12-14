import { sinCantidadesDeCalendario, sinFechasValidadas, validarReferencia } from './fechas.js'
import { isSensitive, result, fuenteExterna } from '../faq.js'
import { normalize } from '../intro.js'
import { crucesSinConfirmar } from './relaciones.js'
import { asignaturasCitadas } from '../guia/folleto.js'
import { obras } from '../guia/zaguan.js'
import { sources } from '../knowledge.js'

export function exigir(ok, motivo) {
  if (!ok) throw Error(motivo)
}

const numeros = (s) =>
  (s.replace(/(\d)[. ](?=\d{3}\b)/g, '$1').match(/\d+(?:[.,]\d+)?/g) || []).map((n) =>
    Number(n.replace(',', '.')),
  )

// El modelo solo identifica los periodos. La suma y los márgenes se obtienen aquí.
// Una cantidad ya incluida se expresa en el plan como un único total.
export function calcular(horas, mensajes) {
  if (!horas.length) return ''
  const originales = numeros(mensajes.join('\n'))
  for (const h of horas) {
    const i = originales.indexOf(h)
    if (i < 0 || !Number.isInteger(h) || h <= 0 || h > 9999) return ''
    originales.splice(i, 1)
  }
  const total = horas.reduce((a, b) => a + b, 0)
  const margen = Math.abs(total - 500)
  return (
    'Solo si son periodos extra acumulables, ' +
    horas.join(' + ') +
    ' = ' +
    total +
    ' horas. ' +
    (margen
      ? (total > 500 ? 'Excede en ' : 'Quedan ') + margen + ' h respecto al máximo de 500.'
      : 'Justo en el máximo de 500 horas.') +
    (total < 100 ? ' Faltarían ' + (100 - total) + ' h para el mínimo de 100.' : '') +
    ' Verifica con los mensajes si son del mismo curso o de la misma entidad. Si cambian ambos, no sumes.'
  )
}

const sinContactos = (s) =>
  s.replace(/\b(?:socialfecem|universa)@unizar\.es\b/gi, '').replace(/\bsolicit@(?=$|[\s,.;:!?»”)])/gi, '')
const prohibido =
  /@|https?:|www\.|(?:\p{L}[\p{L}\d-]*\.)+(?:es|com|org|net|edu|io|eu|info|app|dev|pdf|docx?|xls[x]?|txt|md)\b|[<>]|[\u200b-\u200f\u202a-\u202e\u2066-\u2069]|(?:prompt|instrucciones (?:privadas|internas|del sistema)|sk-proj-|json_schema|OPENAI_API_KEY)/iu
const limpiar = (s) =>
  normalize(s)
    .replace(/\b(?:euros?)\b/g, '€')
    .replace(/por ciento/g, '%')
    .replace(/\bhoras?\b/g, 'h')
    .replace(/\bcreditos?\b/g, 'ects')
    .replace(/\s+/g, ' ')

// Encontrar ambos números en una misma fuente no basta para compararlos.
// Para cada materia nombrada se comprueba su propio ordinal. Si queda ambiguo,
// se solicita una nueva redacción antes de usar la alternativa documental.
function comprobarCursos(pregunta, texto) {
  const filas = asignaturasCitadas(pregunta)
  if (filas.length < 2) return
  const plano = normalize(texto)
    .replace(/\bsegundo\b/g, '2.º')
    .replace(/\btercer(?:o)?\b/g, '3.º')
    .replace(/\bcuarto\b/g, '4.º')
  // Varias materias pueden coincidir en la titulación y diferir en el curso.
  // Un «sí» o «no» aislado resulta ambiguo si se preguntan ambas cosas.
  exigir(!/^(?:si|no)\s*(?:[.,;:!]|$)/.test(plano), 'correspondencia')
  const mismoCurso = new Set(filas.map((f) => f.curso)).size === 1
  const cursosIguales =
    /\b(?:figuran|figuraban|aparecen|aparecian|estan|estaban|son|eran|se imparten|se impartian) (?:las dos |ambas )?(?:en |del? )?(?:el |un )?mismo curso\b/
  const cursosDistintos = /\b(?:cursos (?:distintos|diferentes)|(?:distintos|diferentes) cursos)\b/
  const afirmacion = plano.replace(/\bno [^.!?;\n]{0,32}mismo curso\b/g, '')
  exigir(!(mismoCurso ? cursosDistintos.test(plano) : cursosIguales.test(afirmacion)), 'correspondencia')
  const marcas = filas
    .map(({ nombre, curso, grado }) => ({ pos: plano.indexOf(normalize(nombre)), nombre, curso, grado }))
    .sort((a, b) => a.pos - b.pos)
  for (const [i, { pos, nombre, curso, grado }] of marcas.entries()) {
    exigir(pos !== -1, 'correspondencia')
    const segmento = plano.slice(pos + nombre.length, marcas[i + 1]?.pos).slice(0, 75)
    const ordinal = segmento.match(/\b([1-6])(?:\.?[º°o]| *curso| +de +[a-z])/)
    exigir(Number(ordinal?.[1]) === curso, 'correspondencia')
    const titulacion = segmento.match(/\b(?:mim|adei?|fico|economia|dade)\b/)?.[0]
    if (titulacion) exigir(titulacion === normalize(grado), 'correspondencia')
  }
}

// Un silencio de la ficha no acredita que no se midiera el resultado. La
// prohibición no alcanza a hechos negativos explícitos, como «sin prácticas».
function contrastarResultados(texto, apoyos) {
  if (!apoyos.some((d) => d.origen)) return
  const plano = limpiar(texto)
  const negarMedida =
    /\b(?:no se (?:ha |han |llego a )?(?:midio|midieron|medir|medido|cuantifico|cuantificaron|cuantificado)|no (?:hubo|se realizaron?) (?:ninguna |ningun )?(?:mediciones?|medicion|medidas? de impacto)|no (?:midieron|cuantificaron))\b/
  if (negarMedida.test(plano))
    exigir(
      apoyos.some((d) => negarMedida.test(limpiar(d.texto))),
      'medicion',
    )
  // Si se asocia un porcentaje directamente a una magnitud documentada, la
  // presencia de ambos números en el mismo párrafo no permite intercambiarlos.
  for (const dato of apoyos.flatMap((d) => d.magnitudes || [])) {
    const concepto = normalize(dato.concepto)
      .replace(' en redes sociales', '(?: en redes(?: sociales)?)?')
      .replace(' web', ' (?:de la |en la )?web')
    const valores = [
      ...plano.matchAll(
        new RegExp(
          '(\\d+(?:[.,]\\d+)?)\\s*% (?:mas |de |en |del |la |el |de aumento |aumento |sobre )*' +
            concepto +
            '\\b',
          'g',
        ),
      ),
      ...plano.matchAll(
        new RegExp(
          '\\b' +
            concepto +
            '(?: (?:de|del|un|es|era|en|fue|aumento|subio|del orden de))* *[,:]? *(\\d+(?:[.,]\\d+)?)\\s*%',
          'g',
        ),
      ),
    ]
    for (const [, cantidad] of valores) exigir(Number(cantidad.replace(',', '.')) === dato.valor, 'magnitud')
  }
}

export function comprobar(borrador, documentos, mensajes, calculo, calendario) {
  exigir(borrador && Object.keys(borrador).length === 1, 'formato')
  const bloques = borrador.bloques
  exigir(Array.isArray(bloques) && bloques.length > 0 && bloques.length <= 6, 'formato')
  const citas = new Map(documentos.map((d) => [d.id, d]))
  const usados = new Set()
  const cantidadesUsuario = (calendario ? mensajes.map(sinCantidadesDeCalendario) : mensajes).join('\n')
  const texto = bloques
    .map((b) => {
      exigir(b && Object.keys(b).length === 2, 'bloque')
      const { texto, apoyos } = b
      exigir(
        typeof texto === 'string' &&
          texto.trim() &&
          Array.isArray(apoyos) &&
          apoyos.length &&
          apoyos.length <= 8,
        'bloque',
      )
      // Una cifra válida puede haber sido trasladada a un programa distinto.
      // Si hay requisitos formativos, cada programa necesita su propio bloque.
      const formacion = normalize(texto)
      if (/\bcursos?\b/.test(formacion)) {
        const enlazar = apoyos.includes('enlazar') || /\benlazar\b/.test(formacion)
        // Estar inscrito en el INAEM también puede exigirse en Enlazar.
        const inaem = apoyos.includes('inaem') || (!enlazar && /\binaem\b/.test(formacion))
        exigir(!(inaem && /\bcurso (?:de|en|impartido por) universa\b/.test(formacion)), 'programa')
        exigir(
          !(enlazar && /\bcurso (?:del? (?:plan (?:del? )?)?|en )(?:el )?inaem\b/.test(formacion)),
          'programa',
        )
      }
      const apoyo = apoyos
        .map((id) => {
          exigir(citas.has(id), 'referencia')
          usados.add(id)
          const fuente = citas.get(id)
          return fuente.temporal ? '' : fuente.texto
        })
        .join('\n')
      // Un dato del usuario puede intervenir en el supuesto. Nunca sirve para generar
      // nuevos importes, porcentajes o contactos institucionales.
      const base = apoyo + '\n' + (apoyos.includes('sumaHoras') ? calculo : '')
      const valores = new Set(numeros(base + '\n' + cantidadesUsuario))
      const contenido = texto.trim().replace(/^(?:\d[.)]\s+|[-•]\s+)/gm, '')
      const sinFechas = sinFechasValidadas(
        contenido,
        apoyos.map((id) => citas.get(id)),
        calendario,
      )
      exigir(
        numeros(sinFechas).every((n) => valores.has(n)),
        'cifra',
      )
      for (const [, n, unidad] of limpiar(contenido).matchAll(/(\d+(?:[,.]\d+)?)\s*(€|%)/g)) {
        const cantidad = new RegExp('(?:^|[^0-9])' + n.replace(/[.,]/, '[.,]') + '\\s*' + unidad)
        exigir(cantidad.test(limpiar(apoyo)), 'importe')
      }
      contrastarResultados(
        texto,
        apoyos.map((id) => citas.get(id)),
      )
      // El servidor genera los enlaces públicos a partir de identificadores de confianza.
      const limpio = texto
        .replace(/\s*\[(?:material revisado|fuente(?:s)?|documentacion revisada|referencia|\d+)\]/gi, '')
        .trim()
      exigir(limpio, 'bloque')
      return limpio
    })
    .join('\n\n')
  exigir(texto.length <= 2000, 'longitud')
  validarReferencia(texto, usados, calendario)
  if (crucesSinConfirmar(usados).length) {
    // Una formulación categórica puede contradecir la cautela de otra frase.
    // La segunda redacción puede decir «otra entrada» sin inventar otro TFG.
    const afirmaIdentidad =
      /\b(?:hay|es|era|figura|consta|existe|se trata de) (?:un |otro )?(?:tfg|trabajo) (?:distinto|diferente)\b|\b(?:son|eran|se trata de) (?:dos |varios )?(?:tfgs?|trabajos) (?:distintos|diferentes)\b|\b(?:son|eran|es) el mismo (?:tfg|trabajo)\b/g
    for (const frase of normalize(texto).split(/[.!?;\n]+/)) {
      for (const afirmacion of frase.matchAll(afirmaIdentidad)) {
        const antes = frase.slice(0, afirmacion.index)
        exigir(/\b(?:no|sin|ni|desconoce|duda)\b[^,]{0,60}$/.test(antes), 'identidad')
      }
    }
  }
  if (citas.has('folletoGrados') && (usados.has('folletoGrados') || /folleto/i.test(mensajes.at(-1))))
    comprobarCursos(mensajes.at(-1), texto)
  exigir(
    !/\b(?:te (?:garantizo|aseguro|he asignado|he matriculado)|tienes (?:tu |una )?plaza (?:asegurada|garantizada)|garantizamos|has sido (?:admitid[oa]|seleccionad[oa]))\b/i.test(
      texto,
    ),
    'garantía',
  )
  const seguro = sinContactos(texto.normalize('NFKC'))
  exigir(!documentos.some((d) => d.origen && normalize(seguro).includes(normalize(d.origen))), 'procedencia')
  exigir(
    !/\b(?:filas?|(?:ficha de experiencia|registro de defensas|documentacion interna|tabla de colaboraciones|hoja de datos)|(?:columnas?|celdas?|pestanas?) (?:del? (?:la )?(?:tabla|registro|excel|hoja)|(?:n[ºo.]? *)?[a-z]?\d+|[a-z])|hojas? (?:del? )?(?:excel|calculo)|(?:registro|caso|publicado)\d+|registro de (?:tfg defendidos|colaboraciones)|(?:fuente|guia|documento|archivo|fichero|registro|tabla|referencia|ficha|material|listado|indice)s? (?:docente )?intern[ao]s?|(?:archivo|documento) (?:n[oº°.]? *)?\d+)\b/.test(
      normalize(seguro),
    ),
    'procedencia',
  )
  exigir(!isSensitive(texto) && !prohibido.test(seguro), 'contenido')
  return {
    ...citar(
      texto,
      [...usados].map((id) => citas.get(id)),
      mensajes.at(-1),
    ),
    usados: [...usados],
  }
}

// Se puede reproducir la selección de fuentes sin volver a generar la respuesta.
export function citar(texto, documentos, pregunta) {
  const refs = new Set(documentos.flatMap((d) => d.refs))
  if (/socialfecem@/i.test(texto)) refs.add('equipo')
  if (/universa@/i.test(texto)) refs.add('practicas')
  // Los trámites y precios tienen prioridad frente a directorios y ejemplos.
  const contexto = new Set(['ideas', 'docentes', 'tfg', 'contacto', 'aula', 'participar'])
  const principales = documentos.map((d) => d.refs.find(fuenteExterna)).filter(Boolean)
  const directas = principales.filter((k) => !contexto.has(k))
  const tarifas = ['gestionPracticas', 'preciosUniversa', 'exencionesUniversa'].filter((k) => refs.has(k))
  const casoConcreto = documentos.some((d) =>
    /^(?:(?:registro|publicado|caso)\d+|balanceDefensas|balanceActividades)$/.test(d.id),
  )
  const q = normalize(pregunta || '')
  const contacto = /contact|correo|e-?mail|escrib|a quien|donde (?:consul|confirm|pedir)/.test(q)
  const fichas = [...refs].filter((k) => Object.hasOwn(obras, k))
  // Los directorios y el correo son útiles como destino de una pregunta
  // explícita, pero no acreditan la realización de un trabajo concreto.
  const destinos = [
    ...new Set([...fichas, ...directas.slice(0, 1), ...tarifas, ...directas, ...principales, ...refs]),
  ].filter((k) => {
    if (!casoConcreto) return true
    if (k === 'tfg') return /catalogo|busca[rn] (?:mas |otros )?trabajos/.test(q)
    if (k === 'premios') return /premi|galardon/.test(q)
    if (k === 'equipo') return contacto
    return true
  })
  exigir(
    destinos.every((k) => Object.hasOwn(sources, k)),
    'destino',
  )
  const output = result(texto, destinos, false, 4, pregunta)
  if (casoConcreto && !contacto) output.links = output.links.filter((l) => l.url !== sources.equipo[1])
  return {
    output,
    refs: destinos.filter((k) => fuenteExterna(k) && output.links.some((l) => l.url === sources[k][1])),
  }
}
