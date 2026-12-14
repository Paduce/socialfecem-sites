// Fechas civiles de Zaragoza. Solo el reloj de la petición da "hoy".
// UTC se usa para sumar días civiles sin que un cambio de hora desplace la fecha.
import { normalize } from '../intro.js'

export const meses =
  'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ')
const formato = new Intl.DateTimeFormat('es-ES', {
  timeZone: 'Europe/Madrid',
  year: 'numeric',
  month: 'numeric',
  day: 'numeric',
})
export function fechaMadrid(instante = new Date()) {
  const partes = Object.fromEntries(formato.formatToParts(instante).map((p) => [p.type, Number(p.value)]))
  return { ano: partes.year, mes: partes.month, dia: partes.day }
}
export const inicioCurso = ({ ano, mes }) => ano - Number(mes < 9)
export const curso = (ano) => ano + '-' + String(ano + 1).slice(-2)
export const clave = ({ ano, mes, dia }) => ano * 10000 + mes * 100 + dia
export function desplazar({ ano, mes, dia }, dias = 0, meses = 0) {
  const fecha = new Date(Date.UTC(ano, mes - 1 + meses, dia + dias))
  return { ano: fecha.getUTCFullYear(), mes: fecha.getUTCMonth() + 1, dia: fecha.getUTCDate() }
}
export function textoFecha({ tipo, ano, mes, dia }) {
  if (tipo === 'curso') return 'curso ' + curso(ano)
  if (tipo === 'verano') return 'verano de ' + ano
  if (!mes) return 'año ' + ano
  return (dia ? dia + ' de ' : '') + meses[mes - 1] + ' de ' + ano
}
export function reloj(hoy) {
  const actual = inicioCurso(hoy)
  return `Fecha de consulta en Zaragoza (Europe/Madrid): ${textoFecha(hoy)}. Referencia académica de septiembre a agosto: curso actual ${curso(actual)}, anterior ${curso(actual - 1)}, próximo ${curso(actual + 1)}. Cada convocatoria puede pertenecer a un curso distinto del que está en marcha. El reloj no acredita plazos.`
}
const mesOEstacion = new RegExp(
  '\\b(?:(\\d{1,2})(?: de)? )?(' + meses.join('|') + '|verano)(?: (?:del? )?(20\\d{2})(?!\\s*[-/]\\d))?\\b',
  'g',
)
const periodo =
  /\b(?:(este|ese|presente|actual|proximo|siguiente|pasado|anterior|ultimo) (curso|ano)(?: academico| escolar| natural)?|(curso|ano)(?: academico| escolar| natural)? (siguiente|pasado|anterior|que viene|que entra|que viene ahora|proximo|actual|en curso))\b/g
const esPasado =
  /\b(?:hice|hizo|hicimos|fui|era|fue|fueron|fuiste|defendi|defendimos|defendio|entregue|deposite|presente|acab[eoa]|termine|empece|realice|realizamos|tuve|estuve|estaba|me matricule|se cerro|me inscribi|se hizo|me apunte|me quede|ya (?:he|ha|han)|he (?:terminado|hecho|realizado|defendido|acabado))\b/
const relativo = /\b(?:proxim[oa]|siguiente|que viene|que entra)\b/
const esPlan =
  /\b(?:quiero|me gustaria|planeo|voy a|tengo previsto|podre|podria|puedo (?:hacer|empezar|seguir|continuar|defender|depositar|matricularme)|se (?:cierran|entregan|abren|celebran))\b/
const atras = /\b(?:pasado|anterior|ultimo|que paso)\b/
const estilo = (q) =>
  normalize(q).replaceAll('setiembre', 'septiembre').replace(/[–—]/g, '-').replace(/\s+/g, ' ')
const siguientes = (q, i, n = 28) => q.slice(i, i + n).split(/[.,;?!]/)[0]
const previas = (q, i, n = 48) =>
  q
    .slice(Math.max(0, i - n), i)
    .split(/[.,;?!]/)
    .at(-1)

function cursoAnteriormenteMencionado(previo, cierreTFG) {
  if (previo.tipo === 'verano' || (cierreTFG && previo.mes === 9)) return previo.ano - 1
  return previo.mes ? inicioCurso(previo) : previo.ano
}

function periodosEscolares(q, hoy, previo, cierreTFG) {
  const resultado = []
  for (const [, inicio, fin] of q.matchAll(/\b(20\d\d)\s*[-/]\s*((?:20)?\d\d)\b/g)) {
    if (Number(fin) === Number(inicio) + 1 || fin === String(Number(inicio) + 1).slice(2))
      resultado.push({ tipo: 'curso', ano: Number(inicio) })
  }
  for (const [, a, b] of q.matchAll(/\bcurso(?: academico)? (\d\d)\s*[-/]\s*(\d\d)\b/g)) {
    if (Number(b) === Number(a) + 1) resultado.push({ tipo: 'curso', ano: 2000 + Number(a) })
  }
  for (const m of q.matchAll(periodo)) {
    const palabra = m[1] || m[4]
    const tipo = (m[2] || m[3]) === 'curso' || /academico|escolar/.test(m[0]) ? 'curso' : 'ano'
    if (
      tipo === 'curso' &&
      /^(?: de (?:formacion|universa|idiomas|empleo|ingles)| previo| obligatorio)/.test(
        siguientes(q, m.index + m[0].length),
      )
    )
      continue
    if (palabra === 'ese' && !previo) continue
    const base = tipo === 'curso' ? inicioCurso(hoy) : hoy.ano
    const ano =
      palabra === 'ese'
        ? tipo === 'curso'
          ? cursoAnteriormenteMencionado(previo, cierreTFG)
          : previo.ano
        : base + (relativo.test(palabra) ? 1 : atras.test(palabra) ? -1 : 0)
    resultado.push({ tipo, ano })
  }
  return resultado
}

function mesDeReferencia(q, coincidencia, hoy, marco, sentido) {
  const [literal, dia, nombre, anio] = coincidencia
  const verano = nombre === 'verano'
  const mes = verano ? 8 : meses.indexOf(nombre) + 1
  const antes = previas(q, coincidencia.index)
  const despues = siguientes(q, coincidencia.index + literal.length)
  let ano = Number(anio)
  if (!ano && marco) ano = marco.ano + Number(marco.tipo === 'curso' && mes < 9)
  if (!ano) {
    const modificador =
      (antes.match(/(?:pasado|ultimo|anterior|proximo|siguiente) $/)?.[0] || '') +
      (despues.match(/^ (?:pasado|que paso|que viene|siguiente|anterior|proximo)/)?.[0] || '')
    const anterior = atras.test(modificador)
    const futuro = relativo.test(modificador)
    // La intención del intérprete solo desempata si la propia frase no deja
    // claro el sentido. Una pregunta por actas futuras puede contener «este
    // verano» en diciembre, igual que una consulta por prácticas ya realizadas.
    const contexto = antes + ' ' + despues
    const pasado =
      anterior || (!futuro && (esPasado.test(contexto) || (!esPlan.test(contexto) && sentido === 'pasado')))
    // «En septiembre» durante septiembre alude al mes en curso, aunque un plazo haya cerrado.
    const primero = verano ? 6 : mes
    ano =
      hoy.ano +
      (pasado
        ? -Number(primero > hoy.mes || (anterior && hoy.mes <= mes))
        : Number(mes < hoy.mes || (futuro && primero <= hoy.mes)))
  }
  if (verano) return { tipo: 'verano', ano }
  if (dia == null) return { tipo: 'mes', ano, mes }
  const fecha = { tipo: 'dia', ano, mes, dia: Number(dia) }
  return desplazar(fecha).mes === mes ? fecha : { ...fecha, tipo: 'invalida' }
}

export function diasRelativos(q, hoy) {
  const fechas = []
  const sinHoras = q.replace(
    /\b(?:por la|de la|a la|en la|turno de|horario de) manana\b|\bmanana y tarde\b/g,
    '',
  )
  const saltos = { anteayer: -2, ayer: -1, hoy: 0, manana: 1, 'pasado manana': 2 }
  for (const [dia] of sinHoras.matchAll(/\b(?:pasado manana|manana|hoy|ayer|anteayer)\b/g))
    fechas.push({ tipo: 'dia', ...desplazar(hoy, saltos[dia]) })
  for (const [, direccion, n, unidad] of q.matchAll(
    /\b(hace|dentro de|de aqui a) (un|una|\d{1,3}) (dias?|semanas?|mes(?:es)?)\b/g,
  )) {
    const salto = (n.startsWith('un') ? 1 : Number(n)) * (direccion === 'hace' ? -1 : 1)
    if (unidad.startsWith('mes')) {
      const inicio = desplazar({ ...hoy, dia: 1 }, 0, salto)
      const ultimo = desplazar(inicio, -1, 1).dia
      fechas.push({ tipo: 'dia', ...inicio, dia: Math.min(hoy.dia, ultimo) })
    } else fechas.push({ tipo: 'dia', ...desplazar(hoy, salto * (unidad.startsWith('semana') ? 7 : 1)) })
  }
  for (const [r] of q.matchAll(
    /\b(?:este mes|(?:el )?(?:mes (?:que viene|proximo|pasado|anterior)|(?:proximo|pasado) mes))\b/g,
  )) {
    const { ano, mes } = desplazar({ ...hoy, dia: 1 }, 0, atras.test(r) ? -1 : relativo.test(r) ? 1 : 0)
    fechas.push({ tipo: 'mes', ano, mes })
  }
  return fechas
}

// El modelo solo ayuda a distinguir intención retrospectiva, planificación y continuidad.
// Ni sus reformulaciones ni las respuestas antiguas fijan números, años o plazos.
export function resolverFechas(pregunta, hoy, { previo, sentido, continuar = false, cierreTFG = false } = {}) {
  const q = estilo(pregunta).replace(
    new RegExp('\\b(\\d{1,2}) al (\\d{1,2}) de (' + meses.join('|') + ')(?: de (20\\d\\d))?\\b', 'g'),
    (_, a, b, m, y) => [a, b].map((d) => d + ' de ' + m + (y ? ' de ' + y : '')).join(' a '),
  )
  const marcos = periodosEscolares(q, hoy, previo, cierreTFG)
  const marcas = [...q.matchAll(mesOEstacion)]
  const fechas = marcas.map((m, i) => {
    // Un cambio de frase puede introducir un trámite con un periodo distinto.
    const antes = previas(q, m.index, 900)
    const despues = siguientes(q, m.index + m[0].length, 900)
    // Separa preguntas coordinadas, manteniendo juntas las listas «julio y agosto».
    const conjuncion = new RegExp(' (?:y|o|pero) (?!(' + meses.join('|') + ')\\b)')
    const frase = antes.split(conjuncion).at(-1) + m[0] + despues.split(conjuncion)[0]
    const locales = periodosEscolares(frase, hoy, previo, cierreTFG)
    const marco = locales.length === 1 ? locales[0] : undefined
    const acotado = marco && !/(?:este|proximo|pasado|anterior) $/.test(antes)
    const comparte =
      i < marcas.length - 1 &&
      /^(?: (?:y|o|a|hasta) |, )$/.test(q.slice(m.index + m[0].length, marcas[i + 1].index))
    const explicitos = [...frase.matchAll(mesOEstacion)].map((m) => m[3]).filter(Boolean)
    const anioComun =
      (comparte && marcas[i + 1][3]) ||
      (explicitos.length === 1 && m[1] && /convocatoria|deposit|defen/.test(frase) && explicitos[0])
    const relativoPrevio = continuar && previo && /\bese $/.test(previas(q, m.index)) && previo
    // La referencia de una convocatoria de cierre pertenece al curso del TFG,
    // mientras que «empiezo en septiembre» nombra el inicio del nuevo curso.
    if (
      acotado &&
      marco.tipo === 'curso' &&
      m[2] === 'septiembre' &&
      !m[3] &&
      /\b(?:defen\w+|defiendo|convocatoria)\b/.test(frase) &&
      (/\b(?:tfg|trabajo (?:de )?fin de grado)\b/.test(frase) ||
        (continuar && /defen|defiendo/.test(frase))) &&
      !/\b(?:inicio|empieza|empiezo|principio)\b/.test(frase)
    )
      return { tipo: 'mes', ano: marco.ano + 1, mes: 9 }
    return mesDeReferencia(
      q,
      m,
      hoy,
      acotado ? marco : anioComun ? { tipo: 'ano', ano: Number(anioComun) } : relativoPrevio,
      sentido,
    )
  })
  for (const [, dia, mes, ano] of q.matchAll(/\b(\d\d?)\/(\d\d?)\/(20\d\d)\b/g)) {
    const f = { tipo: 'dia', ano: Number(ano), mes: Number(mes), dia: Number(dia) }
    if (f.mes > 0 && f.mes <= 12) fechas.push(desplazar(f).mes === f.mes ? f : { ...f, tipo: 'invalida' })
  }
  const dias = diasRelativos(q, hoy)
  // «¿Todavía puedo depositarlo hoy?» conserva la convocatoria, además del día de consulta.
  if (
    continuar &&
    previo &&
    previo.tipo !== 'dia' &&
    !fechas.length &&
    !marcos.length &&
    dias.length &&
    /\b(?:hoy|manana|ayer)\b/.test(q)
  )
    fechas.push(previo)
  fechas.push(...dias, ...marcos)
  if (!fechas.length) {
    const ano =
      q.match(
        /\b(?:en|de|para|era|del|queria decir|ano|me refiero a|quise decir|perdon,?|perdona,?) (20\d\d)\b(?! *(?:horas?|h|ects|euros?))/,
      )?.[1] ||
      (continuar && q.match(/^¿?(20\d\d)[?!.]*$/)?.[1])
    if (ano && previo && continuar && previo.tipo !== 'curso') fechas.push({ ...previo, ano: Number(ano) })
    else if (ano) fechas.push({ tipo: 'ano', ano: Number(ano) })
    else if (previo && continuar) fechas.push(previo)
  }
  return [...new Map(fechas.map((f) => [textoFecha(f), f])).values()].slice(0, 6)
}

// Solo ordenamos periodos que no se solapan. Los límites amplios del verano
// sirven para comparar meses, nunca para fijar plazos lectivos ni de prácticas.
function extremos({ tipo, ano, mes, dia }) {
  const inicio = ano * 10000
  if (tipo === 'curso') return [inicio + 901, inicio + 10831]
  if (tipo === 'verano') return [inicio + 601, inicio + 831]
  if (tipo === 'ano') return [inicio + 101, inicio + 1231]
  if (tipo === 'mes') return [inicio + mes * 100 + 1, inicio + mes * 100 + 31]
  const fecha = clave({ ano, mes, dia })
  return [fecha, fecha]
}
export function compararPeriodos(actual, anterior) {
  const [desde, hasta] = extremos(actual)
  const [antes, despues] = extremos(anterior)
  if (hasta < antes) return 'anterior'
  if (desde > despues) return 'posterior'
}
