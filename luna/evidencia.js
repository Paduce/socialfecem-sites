// Índice de contenido revisado. No lee directorios, documentos originales ni archivos de pruebas.
import { normalize } from '../intro.js'
import { obras } from '../guia/zaguan.js'
import { fichas } from '../guia/contenido.js'
import { limpiar } from '../guia/contexto.js'
import {
  consultaDeObras,
  posibleGradoFico,
  publicados,
  registrados,
  sinFechas,
  asignaturas,
  ordenDefensas,
  defensas,
} from '../guia/ejemplos.js'
import { procedencia, fuenteFila } from './procedencia.js'
import { materiales, coincidencias } from '../guia/documentacion.js'
import { colaboraciones } from '../guia/registro.js'
import { planes, trabajosGrado, datosTfg, horasCurriculares } from '../guia/planes.js'
import { guias, guiaDocente } from '../guia/guias-docentes.js'
import { propuestas } from '../guia/propuestas.js'
import { sources } from '../knowledge.js'
import { usos, pagoAEntidad } from './temas.js'

const documentos = new Map()
function agregar(id, titulo, texto, fuentes, origen = procedencia[id]) {
  const refs = fuentes.split(' ').filter(Boolean)
  if (!texto || documentos.has(id) || refs.some((r) => !Object.hasOwn(sources, r)))
    throw Error('Documento de guía inválido ' + id)
  documentos.set(id, { id, titulo, texto, refs, ...(origen ? { origen } : {}) })
}

// Aclaraciones de alcance del Reglamento, apartados 5 y 7. El índice no convierte
// una regla del alumnado en una obligación general al combinar varios fragmentos.
const precisiones = {
  limites:
    'Luna interpreta la consulta y redacta con fragmentos revisados de la guía. Puede equivocarse. Sin acceso a expedientes, originales privados o disponibilidad de plazas en tiempo real.',
  semestres: 'Solo para el estudiantado participante (Reglamento apartado 5). ' + fichas.semestres.respuesta,
}
for (const { id, pregunta, respuesta, fuentes } of Object.values(fichas)) {
  const texto = precisiones[id] || respuesta
  const titulo = usos[id] || pregunta || texto.split(/[.?!\n]/)[0].slice(0, 90)
  agregar(id, titulo, texto, fuentes)
}
for (const { id, titulo, texto, fuentes } of materiales) agregar(id, titulo, texto, fuentes)
agregar(pagoAEntidad.key, 'Cobro al alumno por la entidad', pagoAEntidad.answer, pagoAEntidad.refs.join(' '))
// UNIVERSA, Cómo solicitar un/a estudiante en prácticas, modificación del 28/10/2026.
agregar(
  'rectificacion',
  'Cambios y correcciones del Anexo I extracurricular',
  'UNIVERSA distingue cambios pedidos por la entidad tras elaborar el anexo (otro cargo de 50 € más IVA, p. ej. al ampliar o cambiar horarios) de rectificaciones por necesidades del servicio o errores no imputables a la entidad, que no generan nuevo cobro. Comprobar tarifa y exenciones según el curso.',
  'entidades gestionPracticas preciosUniversa',
)

// Artículo 5 de la normativa de prácticas de grado. Las horas no se aplican al TFG.
for (let ects = 5; ects <= 12; ects++) {
  const titulo = 'Equivalencia de ' + ects + ' ECTS de prácticas curriculares de grado'
  agregar(
    'carga' + ects,
    titulo,
    titulo +
      '. A 20 horas en la entidad y 5 de trabajo autónomo por crédito son ' +
      ects * 20 +
      ' horas presenciales, ' +
      ects * 5 +
      ' autónomas y ' +
      ects * 25 +
      ' totales. Comprobar que la asignatura existe en el plan y curso.',
    'normativa proceso',
  )
}

// El índice conserva cada registro separado. Una coincidencia temática no cambia el grado ni el año.
for (const [tipo, filas] of [
  ['publicado', publicados],
  ['registro', registrados],
]) {
  filas.forEach(([year, grado, , tema, fuente], i) => {
    const fila = ordenDefensas.indexOf(tipo + i)
    const titulo = 'TFG ' + grado + ' ' + year + ' · ' + (fila >= 0 ? defensas[fila][3] : tema)
    agregar(
      tipo + i,
      titulo,
      (fuente
        ? 'Título público de Zaguán: «' + obras[fuente].titulo + '». El servidor añade el enlace individual'
        : fila >= 0
          ? 'TFG defendido. Tema resumido, sin título público ni enlace individual verificados'
          : 'Ejemplo de TFG. Tema resumido, sin título público ni enlace individual verificados') +
        '. ' +
        titulo +
        (tipo + i === 'publicado4'
          ? '. El título de la defensa no identifica a A Vecinal. Un TFG sin tema especificado de esa entidad no se puede vincular a esta defensa'
          : '') +
        '. Es año natural, no acredita curso académico ni plaza.',
      fuente || '',
      fila >= 0 ? 'Registro de TFG defendidos · ' + grado + ' ' + year + ' · fila ' + (fila + 2) : undefined,
    )
  })
}
sinFechas.forEach(([, texto], i) => {
  const fila = colaboraciones.find((c) => c.caso === i)
  agregar(
    'caso' + i,
    fila?.tema || texto.slice(0, 77),
    texto + ' Sin año confirmado en esta entrada.',
    '',
    fila && fuenteFila(fila),
  )
  if (fila?.magnitudes) documentos.get('caso' + i).magnitudes = fila.magnitudes
})
asignaturas.forEach(([, grado, nombre, year], i) =>
  agregar(
    'aula' + i,
    'Asignatura ' + nombre + ' ' + grado,
    nombre + ' (' + grado + '), incorporación a SocialFECEM en ' + year + '. No acredita oferta actual.',
    'aula docentes',
  ),
)
propuestas.forEach(({ titulo, enfoque, tareas, grados }, i) =>
  agregar(
    'idea' + i,
    'Propuesta orientativa de ' + titulo,
    'Idea, sin constancia de realización. ' +
      enfoque +
      '. ' +
      tareas.join('. ') +
      '. Posibles grados ' +
      grados +
      '.',
    'ideas entidades equipo',
  ),
)

// Se materializan una vez al iniciar el servidor, independientemente del mensaje del usuario.
function academico(id, titulo, datos) {
  if (!Array.isArray(datos)) throw Error('Sin ficha académica para ' + id)
  agregar(id, titulo, datos[1], datos[0])
}
for (const [plan, grado, , , codigos, anual] of [...planes, [432, 'DADE', 0, 0, [30525, 30687]]]) {
  const c = { q: 'plan ' + plan, prior: [], tfg: true }
  academico(
    'tfg' + plan,
    'TFG ECTS ' +
      grado +
      ' ' +
      (trabajosGrado.get(plan) || '30650, 30526, 30558, 30686, 710') +
      ' plan ' +
      plan,
    datosTfg(c),
  )
  academico(
    'practicas' + plan,
    'Prácticas curriculares horas y ECTS ' +
      grado +
      ' plan ' +
      plan +
      ' · ' +
      [...codigos, anual].filter(Boolean).join(', '),
    horasCurriculares({ ...c, tfg: false, curr: true }),
  )
}
const guia = (q) => guiaDocente({ q, tfg: true, prior: [] })
for (const [grado, plan, codigo] of guias) {
  const titulo = 'TFG ' + grado + ' plan ' + plan + ' asignatura ' + codigo
  academico('entrega' + codigo, 'Antelación entrega al director ' + titulo, guia('antelacion ' + codigo))
  academico('nota' + codigo, 'Baremo evaluación ' + titulo, guia('peso de la memoria ' + codigo))
}
academico('derecho30526', 'DADE Derecho 30526 extensión, defensa y nota', guia('peso de la memoria 30526'))
academico('idioma27431', 'Idioma memoria Economía 27431', guia('escribir tfg en ingles 27431'))
academico(
  'interaccion',
  'CEIN encuestas o entrevistas TFG TFM y protección de datos',
  guia('entrevistar a participantes'),
)
academico('telematica', 'Defensa telemática TFG TFM', guia('defensa telematica'))
academico('portada', 'Portada TFG y plantillas', guia('portada'))
academico('portadaTFM', 'Portada TFM', guiaDocente({ q: 'portada', tfm: true, tfg: true, prior: [] }))

export const indice = [...documentos.values()].map((d) => d.id + ' ' + d.titulo).join('\n')
export const ids = [...documentos.keys()]
const tokens = (text) => new Set(normalize(text).match(/[a-z]{3,}|\d+/g) || [])
const palabras = new Map(),
  frecuencia = new Map()
for (const { id, titulo, texto } of documentos.values()) {
  const cuerpo = tokens(texto + ' ' + titulo)
  palabras.set(id, { titulo: tokens(titulo), cuerpo })
  for (const p of cuerpo) frecuencia.set(p, (frecuencia.get(p) || 0) + 1)
}

// Búsqueda complementaria por términos infrecuentes, códigos y nombres de entidades.
// Se conserva espacio para cada petición independiente y se deduplican los resultados.
function buscar(consulta) {
  const terms = tokens(consulta)
  const pesos = [...terms].map((t) => [t, Math.log((documentos.size + 1) / ((frecuencia.get(t) || 0) + 1))])
  return [...palabras]
    .map(([id, { titulo, cuerpo }]) => {
      const puntos = pesos.reduce((n, [t, p]) => n + (titulo.has(t) ? 2 : cuerpo.has(t) ? 1 : 0) * p, 0)
      return { id, puntos }
    })
    .filter((r) => r.puntos > 0)
    .sort((a, b) => b.puntos - a.puntos)
    .map((r) => r.id)
}

const relaciones = [
  guias.map(([, , codigo]) => 'entrega' + codigo),
  ['consultarDatos', 'sinTramite', 'limites'],
  ['cuestionarioEstudiante', 'documentacionTutor', 'cuestionarioEntidad'],
  ['gastos', 'rectificacion', 'bolsa'],
  ['definirOferta', 'redaccionOferta', 'convenio', 'publicar', 'cerrarSeleccion'],
  ['portal', 'practicas', 'altaPortal'],
  ['extra', 'sumaHoras', 'equivalencia'],
  ['estancia', 'estanciaHoras', 'convenioTfg', 'combinacion', 'estanciaComparada'],
  ['latido', 'metodoLatido', 'aprendizajeLatido'],
  ['infancia', 'campanaInfancia', 'folletoInfancia'],
  ['dfa', 'metodoDfa'],
  ['documentacionTutor', 'calificaciones'],
  ['revisionOferta', 'ejemplosOferta'],
  ['productosAps', 'fases', 'prepararAps', 'planificarAps', 'realizarAps', 'multifocal'],
  ['comiteAcademico', 'comites', 'gobierno', 'indicadores'],
  ['trabajos', 'disponibleTFG', 'plazasTFG'],
  ['titulados', 'enlazar', 'inaem', 'arraigo'],
]
// Los títulos y URLs se toman de la misma selección contrastada en los dos modos.
// La consulta puede tener errores de escritura. Una carrera inferida sigue siendo una hipótesis.
const porObra = new Map(
  [...documentos.values()].flatMap((d) => d.refs.filter((k) => Object.hasOwn(obras, k)).map((k) => [k, d])),
)
export function buscarObras(pregunta, anterior = '') {
  const q = limpiar(pregunta)
  const seleccion = consultaDeObras(q, limpiar(anterior))
  if (!seleccion) return
  const fichas = seleccion[0]
    .split(' ')
    .map((k) => porObra.get(k))
    .filter(Boolean)
  if (!fichas.length) return
  return { fichas, inferido: posibleGradoFico(q) }
}

export function recuperar(plan, pregunta) {
  // Un nombre o tema inequívoco aporta sus propias fuentes aunque la interpretación
  // del modelo omita alguna. La pregunta actual precede a las reformulaciones.
  const temas = coincidencias(pregunta)
  const buscados = new Set([...temas, ...plan.documentos])
  for (const consulta of plan.consultas) for (const id of coincidencias(consulta)) buscados.add(id)
  for (const grupo of relaciones)
    if (grupo.some((k) => plan.documentos.includes(k))) for (const k of grupo) buscados.add(k)
  for (const consulta of plan.consultas) for (const id of buscar(consulta).slice(0, 3)) buscados.add(id)
  for (const id of buscar(pregunta).slice(0, 5)) buscados.add(id)
  for (const [, n] of normalize(pregunta).matchAll(/\b(\d{1,2})\s*(?:ects|creditos)\b/g))
    if (
      documentos.has('carga' + n) &&
      plan.documentos.some((id) => id === 'equivalencia' || id.startsWith('practicas'))
    )
      buscados.add('carga' + n)
  if (plan.tipo === 'aclarar') buscados.add('aclararTema')
  if (plan.horas.length) buscados.add('sumaHoras')
  // Cuando hay una entidad conocida, recuperar también las defensas afines.
  // La coincidencia de tema no acredita que las entradas sean idénticas.
  for (const { caso, defensasAfines } of colaboraciones)
    if (
      defensasAfines &&
      buscados.has('caso' + caso) &&
      (temas.includes('caso' + caso) || plan.documentos.includes('caso' + caso))
    )
      for (const defensa of defensasAfines) buscados.add(defensa)
  if (!buscados.size) buscados.add('aclararTema')
  return [...buscados].map((id) => documentos.get(id))
}

// Una plantilla de oferta no prueba que se haya llevado a cabo un proyecto.
// Tampoco se pueden aplicar los plazos de prácticas a la matrícula de asignaturas ordinarias.
export function paraRedactar(plan, pregunta) {
  const docs = recuperar(plan, pregunta)
  const q = normalize(pregunta)
  const antecedentes = docs.some(
    (d) => d.origen && /^(?:caso\d+|latido|infancia|dfa|indicadores|folletoGrados)$/.test(d.id),
  )
  if (!antecedentes) return docs
  const propuesta =
    /sugier|idea|inspira|disena|planteame|proponme|borrador|quiero (?:crear|hacer|proponer)|redacta.*oferta|como (?:podr|pued|prepar|replic|evalu)/.test(
      q,
    )
  const soloAula =
    docs.some((d) => d.id === 'folletoGrados') && !/practic|universa\b|curricular|anexo i/.test(q)
  return docs.filter(
    ({ id }) =>
      (propuesta || !/^idea\d+$/.test(id)) &&
      !(soloAula && ['matricula', 'matriculaCurriculares', 'apuntarCurriculares'].includes(id)),
  )
}
