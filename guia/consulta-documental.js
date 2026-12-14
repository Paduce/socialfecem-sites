import { fichas } from './contenido.js'
import { coincidencias, casos, porId } from './documentacion.js'
import { asignaturasCitadas, textoFolleto } from './folleto.js'
import { obras } from './zaguan.js'
import { defensaPorId } from './ejemplos.js'

// La alternativa estática conserva el contenido publicable. Las consultas de
// admisión, trámites y filtros precisos de TFG siguen en sus rutas especializadas.
const gestion =
  /vacante|disponib|abiert[ao]|busc(?:an|o) (?:plaza|una? |practic|oferta|alumn|estudiant|voluntar)|convocatoria|plazas?|solicitar|admiten|acogen|quiero (?:hacer|colaborar|proponer)|me gustaria|inscrib|puedo (?:hacer|realizar|participar|pedir)|oferta|matricul|firmar|borrador|autocandidatura|ideas? (?:para|de)/
const analisis =
  /realizaron|asegurar|demuestra|recaud|exactamente|relacion|fuentes secundarias|analiz|estudiaron|metodo|midio|mide|midieron|logr|consigu|alcanz|aument|resultado|efecto|material|propuesta|impacto|prueba|confirm|demostr|evidencia|realmente|eran|mism[oa]|que hicieron|quienes|cuant[oa]s|probar|encuest|respondieron|porcentaje|objetiv|informe|cifras|datos|video|actividad web|redes|presentaron|ejecut|ahorr|mejor|equipo|como se hizo|hubo|incluyo|acredita|distinguir|justifica|diferenc|corresponde|modalidad|indicador|campana|%/
function fichaPublica(id) {
  if (defensaPorId.has(id)) {
    const [year, grado, , tema, ref] = defensaPorId.get(id)
    return {
      texto:
        'TFG defendido en ' +
        year +
        ' (' +
        grado +
        '). ' +
        (ref ? '«' + obras[ref].titulo + '».' : 'El tema fue ' + tema + '.'),
      fuentes: ref || '',
    }
  }
  const original = fichas[id]
  if (original) return { texto: original.respuesta, fuentes: original.fuentes }
  const c = casos.get(id)
  if (c)
    return {
      texto: c.texto,
      sinFecha: true,
      fuentes: '',
    }
  return porId.get(id)
}
function combinar(ids, adicional = '') {
  if (ids.length === 1 && fichas[ids[0]] && !adicional) return ids[0]
  const docs = [...new Set(ids)].map(fichaPublica)
  const refs = [...new Set(docs.flatMap((d) => d.fuentes.split(' ')))]
  return [
    refs.join(' '),
    docs.map((d) => d.texto).join('\n\n') + adicional,
    undefined,
    docs.every((d) => d.sinFecha),
  ]
}
export function consultaDocumental({ q, last, follow, tfg, entidad, docente }) {
  if (
    /(?:tfepe|tutor[a]? academic[oa]|cuestionario (?:de la entidad|del tutor externo))/.test(q) &&
    /nota|valoracion|numerica/.test(q) &&
    !/cuanto (?:vale|pesa)|pondera|porcentaje/.test(q)
  )
    return combinar(['documentacionTutor'])
  if (
    entidad &&
    /cuestionario|alumnos tutorizados/.test(q) &&
    /enviado|editar|no (?:veo|aparece)|modificar/.test(q) &&
    !docente &&
    !/peso|nota|pondera|estudio de mercado/.test(q)
  )
    return combinar(['encuestaEntidad'])
  let claves = coincidencias(q)
  if (
    !claves.length &&
    ((follow && analisis.test(q)) || /^(?:y )?de que (?:ano|curso) (?:era|fue)/.test(q)) &&
    !/cambio de tema|otra cosa/.test(q)
  )
    claves = coincidencias(last)
  if (!claves.length) return
  const contiene = (id) => claves.includes(id)
  if (contiene('balanceDefensas') && /registro|por ano|por titulacion|recuento|total/.test(q))
    return combinar(['balanceDefensas'])
  if (contiene('folletoGrados')) {
    const filas = asignaturasCitadas(q)
    const fuente = porId.get('folletoGrados')
    if (filas.length >= 2) return [fuente.fuentes, textoFolleto(filas)]
  }
  if (contiene('ejemplosOferta')) return combinar(['ejemplosOferta', 'revisionOferta'])
  if (gestion.test(q) && !/folleto|indicador|tabla de colaboraciones/.test(q)) return
  const proyectos = claves.filter((id) => casos.has(id))
  if (contiene('indicadores') && proyectos.length === 1)
    return combinar(
      ['indicadores', proyectos[0]],
      '\n\nLos estándares del reglamento y las cifras de cada proyecto tienen distinto alcance.',
    )
  if (
    proyectos.length > 1 &&
    proyectos.every((id) => casos.get(id).equipos) &&
    /sumar|personas (?:distintas|diferentes|unicas)|participantes (?:distintos|diferentes|unicos)/.test(q)
  ) {
    const registros = proyectos.map((id) => casos.get(id))
    const detalle = registros.map(
      ({ tema, equipos }) =>
        '• ' +
        tema.split(' · ')[0] +
        ' · ' +
        equipos.join(' y ') +
        ' estudiantes' +
        (equipos.length > 1 ? ' en dos actividades' : ''),
    )
    return [
      'equipo',
      'Cada registro cuenta participantes en una actividad. No se puede saber cuántas personas distintas intervinieron ni si se repitieron entre grupos.\n' +
        detalle.join('\n'),
      undefined,
      true,
    ]
  }
  if (contiene('indicadores') && /\bcc ?4\b|decan/.test(q)) return combinar(['indicadores', 'reuniones'])
  if (contiene('productosAps')) return combinar(['productosAps'])
  if (contiene('fases')) return combinar(['fases'])
  if (contiene('latido') && claves.some((id) => casos.has(id)))
    return combinar(['latido', claves.find((id) => casos.has(id))])
  if (contiene('dfa') && /cuidad|familia|discapacidad|2019|2021/.test(q) && /marketing|2023|2024/.test(q))
    return combinar(
      ['dfa', 'registro10', 'publicado5'],
      ' No se indica si existe continuidad entre los dos trabajos de marketing.',
    )
  if (contiene('latido')) {
    if (/disen|spss|organizaron|replicar|repart|trabajo de campo|parejas|codific|metodologia/.test(q))
      return combinar(/buzon|efecto|curso|fecha/.test(q) ? ['latido', 'metodoLatido'] : ['metodoLatido'])
    if (/competencia|aprendieron|aprendizaje/.test(q)) return combinar(['aprendizajeLatido'])
    return combinar(['latido'])
  }
  if (contiene('infancia')) {
    if (/folleto.*(?:credito|inscri|centros)|creditos|ects|sumate al cambio|inscri|centros escolares/.test(q))
      return combinar(['folletoInfancia'])
    return combinar(
      /imprenta|presupuesto|distribu|reunio|evaluacion|repart/.test(q)
        ? ['infancia', 'campanaInfancia']
        : ['infancia'],
    )
  }
  if (
    contiene('dfa') &&
    (/cuidad|familia|discapacidad|barrera|2019|2021|necesidad|encuesta/.test(q) ||
      (!tfg && !/marketing|2023|2024/.test(q)))
  )
    return combinar(['dfa'])
  const temasConcretos = claves.filter((id) => !casos.has(id) && !['dfa', 'metodoDfa'].includes(id))
  if (temasConcretos.length && !contiene('balanceDefensas')) return combinar(temasConcretos.slice(0, 2))
  if (
    tfg &&
    /\b20\d{2}\b|\b(?:mim|ade|dade|fico|economia|periodismo)\b|defendid|que tfg|algun tfg|ejemplo|caso real|(?:tfg (?:con|y) practicas)/.test(
      q,
    ) &&
    !/mism[oa]|corresponde|ahorro|resultado|se logro|se midio|asegurar/.test(q)
  )
    return
  if (/(?:que|en que|de que) ano|ano natural|(?:en|del|de) 20\d{2}/.test(q) && !analisis.test(q)) return
  const filas = proyectos.slice(0, 3)
  if (
    !filas.length ||
    (!analisis.test(q) &&
      !/gardeniers?|aropa2|a ropa 2|cruz roja|culm|unizar saludable|vicerrectorado de estudiantes/.test(q))
  )
    return
  const registros = []
  if (/baby grains/.test(q)) registros.push('publicado4')
  if (/protectora/.test(q) && contiene('caso17')) registros.push('registro11')
  if (/(?:grado|ano|fecha|cuando|defend|20\d\d|tfg|mismo trabajo|comercio justo)/.test(q)) {
    for (const id of filas) {
      const afines = casos.get(id).defensasAfines ?? []
      for (const defensa of afines) {
        if (
          afines.length === 1 ||
          (defensa === 'registro2' && /recicla/.test(q)) ||
          (defensa === 'registro5' && /comunicacion/.test(q)) ||
          (casos.get(id).caso === 22 && /marketing|comunicacion/.test(q))
        )
          registros.push(defensa)
      }
    }
  }
  if (!registros.length) return combinar(filas)
  return combinar(
    [...filas, ...registros],
    ' El año es natural. Una coincidencia de temas o entidades no basta para identificar una entrada sin fecha con un TFG concreto.',
  )
}
