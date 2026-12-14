import { normalize } from '../intro.js'
import { curso as nombreCurso, meses } from '../guia/fechas.js'

const mes = meses.join('|')
const fecha = new RegExp(
  '\\b(?:(\\d{1,2}) (?:al?|y|-) (?:el )?)?(\\d{1,2}) (?:de )?(' + mes + ')(?: (?:del? )?(20\\d\\d))?\\b',
  'g',
)
const periodo = new RegExp('\\b(' + mes + '|verano)(?: del?)? (20\\d\\d)\\b', 'g')
const curso = /\b(20\d\d)\s*[-/]\s*((?:20)?\d\d)\b/g
const validar = (valido) => {
  if (!valido) throw Error('fecha')
}
const canonico = (texto) =>
  normalize(texto).replace(/[–—]/g, '-').replace(/\s+/g, ' ').replaceAll('setiembre', 'septiembre')

// Aceptar una fecha no convierte el día de entrega en un número de créditos válido.
// Se contrasta el par día-mes (también los dos extremos de un intervalo) y su año.
function separar(texto, usar) {
  return canonico(texto)
    .replace(curso, (_, a, b) => usar('curso', a + '-' + b.slice(-2)))
    .replace(fecha, (_, a, b, m, y) => {
      if (a) usar('dia', Number(a) + ' ' + m, y)
      return usar('dia', Number(b) + ' ' + m, y)
    })
    .replace(periodo, (_, m, y) => usar('mes', m, y))
    .replace(
      /\b(?:ano |en |de |para |del )?(20\d\d)\b(?!\s*(?:horas?|h\b|ects|creditos?|%|€|euros?))/g,
      (_, a) => usar('ano', a),
    )
}

// Evita que «el 19 de julio de 2027» ofrezca 19 o 2027 como horas a sumar.
export function sinCantidadesDeCalendario(texto) {
  const civil = texto.replace(/\b\d{1,2}\/\d{1,2}\/20\d\d\b/g, ' ')
  return separar(civil, () => ' ')
}

export function sinFechasValidadas(texto, apoyos, agenda) {
  if (!agenda) return texto
  const fuentes = new Set([agenda.documentos[0], ...apoyos.filter((d) => d.temporal)])
  const claves = new Set()
  for (const d of fuentes) {
    // En «del 28 de enero al 15 de febrero de 2027» el año se aplica a los dos meses.
    const fuente = d.texto.replace(
      new RegExp('(\\d+ de (?:' + mes + ')) al (\\d+ de (?:' + mes + ') de (20\\d\\d))', 'g'),
      '$1 de $3 al $2',
    )
    separar(fuente, (tipo, valor, ano) => {
      claves.add(tipo + valor)
      if (ano) {
        claves.add(tipo + valor + ano)
        claves.add('ano' + ano)
        if (tipo === 'dia') claves.add('mes' + valor.split(' ')[1] + ano)
      }
      return ' '
    })
  }
  const plano = canonico(texto)
  return separar(plano, (tipo, valor, ano) => {
    const clave = tipo + valor + (ano || '')
    if (claves.has(clave)) return ' '
    // Una pregunta puede plantear expresamente el imposible «30 de febrero».
    if (tipo === 'dia' && valor === '30 febrero' && /(?:no existe|no tiene|no hay|inexistente)/.test(plano))
      return ' '
    if (tipo === 'ano') return valor
    // Una referencia a otro curso sí es admisible en un bloque documental que lo acredita.
    if (
      tipo === 'curso' &&
      !agenda.documentos.some((d) => d.id.startsWith('septiembreSinConfirmar')) &&
      apoyos.some((d) => !d.temporal && canonico(d.texto).includes(valor))
    )
      return valor
    throw Error('fecha')
  })
}

// La Universidad publica un patrón de inscripción. El asistente no ve el estado del portal.
function validarSigma(plano) {
  const certeza =
    /\b(?:consta confirmad[ao]|qued[ao] confirmad[ao]|se ha confirmado|te confirmo|he comprobado|no puedes inscribirte|no puedes apuntarte|puedes inscribirte (?:hoy|manana|el \d+)|la inscripcion (?:esta|estara) (?:abierta|cerrada))\b/
  const afirmaciones = plano.replace(/\b(?:no|sin) (?:esta |se ha |consta )?confirmad[ao]\b/g, '')
  if (
    certeza.test(afirmaciones) ||
    !/orientativ|previst|habitual|patron|no (?:tengo|hay|puedo|se puede) (?:una |la |apertura |fecha |ventana |un )?(?:verific|confirm|deduc|constancia|acceso)/.test(
      plano,
    )
  )
    throw Error('sigma')
}

export function validarReferencia(texto, usados, agenda) {
  if (!agenda) return
  const plano = canonico(texto).replace(curso, (_, a, b) => a + '-' + b.slice(-2))
  const calendarios = agenda.documentos.slice(1)
  for (const dia of agenda.diasRelativos ?? []) {
    const [cuando, ano] = dia.split(/ de (?=20\d\d$)/)
    validar(new RegExp('\\b' + cuando + '\\b').test(plano) && plano.includes(ano))
  }
  if (calendarios.some((d) => /^(?:septiembreSinConfirmar|sinCalendario)/.test(d.id) && usados.has(d.id))) {
    validar(
      /\b(?:no (?:se |te |lo |esta |estan |puedo |tengo |dispongo |hay |consta |puede |tenemos |me consta |he )|sin (?:confirmar|verificar)|falta (?:confirmar|verificar)|pendiente de (?:confirmacion|verificacion))/.test(
        plano,
      ),
    )
    validar(
      !/\b(?:te confirmo|consta confirmad[oa]|ya esta publicad[oa]|(?:si,? |que )es oficial)\b/.test(plano),
    )
  }
  const ofertas = calendarios.filter((d) => d.id.startsWith('ofertas') && usados.has(d.id))
  if (ofertas.length) {
    validarSigma(plano)
    // Una ventana de inscripción puede acabar en otro año. «Mañana» o el año
    // del primer día no identifican por sí solos los dos extremos de la ventana.
    for (const d of ofertas) {
      const cruce = d.texto.match(/diciembre de (20\d\d) al \d+ de enero de (20\d\d)/)
      if (cruce && /diciembre/.test(plano) && /enero/.test(plano))
        validar(plano.includes(cruce[1]) && plano.includes(cruce[2]))
    }
  }
  if (agenda.etiquetas.some((e) => e.startsWith('verano'))) {
    // El art. 13 describe la evaluación extraordinaria, no una autorización general de la estancia.
    validar(
      !/para (?:realizar|hacer|cursar)(?:las| las practicas| practicas)? [^.]{0,85}(?:necesitas|hace falta|se requiere|requieren) (?:la )?autorizacion de la universidad/.test(
        plano,
      ),
    )
  }
  if (agenda.septiembreFinal) {
    const ano = agenda.memoria.periodo.ano
    validar(plano.includes(String(ano)) && plano.includes(String(ano - 1)))
    const anterior = calendarios.find((d) => d.id.startsWith('septiembreInicio'))
    if (anterior) validar(usados.has(anterior.id) && plano.includes(nombreCurso(ano - 2)))
    validar(usados.has('septiembreSinConfirmar' + ano))
  }
  if (agenda.inicioTardio)
    validar(
      /posterior|despues|antes de empezar|mas tarde|ya habr|no (?:encaja|es posible|es compatible|seria posible|podrias|llegarias|daria tiempo|te daria tiempo)|incompatible/.test(
        plano,
      ),
    )
  if (calendarios.some((d) => d.id === 'fechaInvalida'))
    validar(/no (?:existe|tiene|hay|es (?:una )?fecha valida)|invalida|inexistente|imposible/.test(plano))
  validar(agenda.documentos.some((d) => usados.has(d.id)))
  if (calendarios.length && !agenda.temas.includes('otro')) validar(calendarios.some((d) => usados.has(d.id)))
  const anclas = agenda.etiquetas.filter((e) => !/^(\d+) de /.test(e))
  // Un periodo con varios meses puede compartir un solo año explícito.
  validar(
    (anclas.length ? anclas : agenda.etiquetas).some((e) => {
      const valor = e.replace(/^curso /, '').replace(/^año /, '')
      const ano = valor.slice(-4)
      return e.startsWith('curso ')
        ? plano.includes(valor) ||
            (plano.includes(valor.slice(0, 4)) && plano.includes(String(Number(valor.slice(0, 4)) + 1)))
        : plano.includes(ano)
    }),
  )
}
