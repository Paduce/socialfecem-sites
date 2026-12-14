import { horasCurriculares, gradoDe } from './planes.js'
import { fin } from './contexto.js'

// Elipsis frecuentes. Nunca se reconstruye texto libre del estudiante.
// Se busca el trámite activo dentro del perfil y el tema vigentes.
const pedir =
  /^(?:y )?(?:(?:ahora |entonces )?(?:como|donde|cuando|por donde) (?:me |puedo |debo |puedo hacerlo para )?(?:inscribirme|apuntarme|inscribo|apunto|echar la solicitud|solicitarlo|las solicito|lo solicito|las pido|lo pido)|quiero (?:apuntarme|inscribirme))$/
const fecha =
  /^(?:y )?(?:hasta cuando|cuando|que dias(?: tengo(?: para hacerlo)?)?|que fecha(?:s)?(?: hay)?|en que fecha|cual es el plazo|hay (?:alguna |una? )?(?:fecha limite|plazo)(?: para hacerlo)?|cuando puedo|que plazo (?:tengo|tenemos|hay)|hasta que dia|en que plazo|que plazos hay)$/
const busca = /(?:oferta|sigma|busc|inscri|apunt|echar la solicitud|no tengo (?:entidad|empresa))/
const empresa = /entidad|asociacion|fundacion|ong|empresa|cooperativa/

export function continuar(c) {
  if (!c.follow) return
  const { q, area, last, prior, entidad, docente, grad, tfg, tfm, prac, curr } = c
  const anterior = prior.join(' ')
  const titulo = fin.test(area)
  const momento = fecha.test(q)
  const solicitud = pedir.test(q)
  if (
    /^(?:y )?(?:hay que|tengo que|debo) (?:rellenar|enviar|hacer|completar) (?:algo|algun formulario|un formulario)$/.test(
      q,
    ) &&
    /particip|apunt|entrar|socialfecem/.test(last) &&
    !/practicas|ofertas|tfg/.test(last)
  )
    return 'formulario'
  if (
    /^(?:y )?(?:estoy en |soy de )?(?:segundo|tercero|cuarto|[234][º°o]?)$/.test(q) &&
    /particip|socialfecem/.test(last)
  )
    return 'acceso'
  if (
    !grad &&
    /(?:elegir|buscar|escoger|proponer) (?:yo )?(?:una? |la )?(?:entidad|empresa|ong)/.test(q) &&
    !prac &&
    !tfg &&
    !docente &&
    !entidad
  )
    return 'proponerEntidad'
  if (
    !grad &&
    !tfg &&
    /\b(?:tengo que tener|necesito|hace falta) (?:un )?tutor\b/.test(q) &&
    /particip|socialfecem|entidad|asociacion|ong/.test(last) &&
    !prac
  )
    return 'aclararTutor'
  if (
    /(?:certificado|justificant|hace constar|acreditativ)/.test(last) &&
    /^(?:y )?(?:a quien|donde|como) (?:se )?(?:lo |la )?(?:pido|solicito|consigo|contacto)$/.test(q)
  ) {
    if (/socialfecem|participacion/.test(last)) return 'certificado'
    if (/practicas|universa/.test(last)) return docente || entidad ? 'justificanteTutor' : 'justificante'
  }
  if (
    /seguridad social|cotiza/.test(last) &&
    /^(?:y )?(?:quien|cuanto).*(?:paga|cotiza|encarga|asume|alta)/.test(q)
  )
    return 'cotizar'
  if (
    docente &&
    /^(?:y )?como (?:lo |la )?(?:veo|consulto|descargo)$/.test(q) &&
    /cuestionario|memoria|evaluacion|informe|tfepe/.test(anterior)
  )
    return 'documentacionTutor'
  if (grad && !tfg && !c.explicitP) return
  if (
    /mism[oa].*(?:tutor|profesor|docente|director)|(?:tutor|director).*(?:mismo|ambos)/.test(q) &&
    /tfg/.test(anterior) &&
    /practica/.test(anterior)
  )
    return 'tutoriaCombinada'
  if (tfg && titulo && !c.explicitTF) {
    if (
      /^(?:y )?(?:tiene|tenemos|tengo|debo|hay|necesito) (?:que )?(?:firmar|tramitar|formalizar) (?:algo|algun documento)$|(?:voy|vamos|acudo|visito|tengo que ir) (?:a )?(?:la )?(?:sede|entidad|empresa|oficina)/.test(
        q,
      )
    )
      return 'convenioTfg'
    if (solicitud) return tfm ? 'dirigeTFM' : 'lineas'
    if (momento) {
      if (tfm) return 'defensaTFM'
      if (/tema|linea|elegir|elijo|moodle|inscri|apunt/.test(last)) return 'lineas'
      if (/deposit|defen|entreg|presentar/.test(last)) return 'plazosTFG'
      return 'cuandoTFG'
    }
    if (
      /^(?:y )?(?:donde|como) (?:la |lo )?(?:subo|presento|entrego|envio|deposito)(?: la memoria| el trabajo| el documento)?$/.test(
        q,
      )
    )
      return tfm ? 'depositoTFM' : 'deposito'
    if (/cuanto (?:ocupa|debe ocupar)|cuantas paginas|que formato|de que extension/.test(q))
      return tfm ? 'tfm' : 'formato'
    if (/margen|prorroga|fuera de plazo/.test(q) && /plazo|calendario|deposit|entreg/.test(last))
      return 'sinMargen'
  }
  if (!prac || tfg) return
  if (
    /^(?:y )?si (?:las (?:otras|primeras|segundas) )?(?:son|eran|fueran) curriculares$/.test(q) &&
    /extracurr|\bextra\b/.test(area) &&
    /\d+ *(?:h\b|horas\b)/.test(area) &&
    /otras \d+|\d+ (?:horas )?mas/.test(last)
  )
    return 'sumaHoras'
  if (entidad) {
    if (momento) {
      if (/elegido|acordado|aceptado|tenemos (?:a |una? )|seleccionamos|ya tenemos|elegimos/.test(last))
        return 'cerrarSeleccion'
      if (/ofert|public|subir|vacante|ofrec/.test(area)) return 'publicar'
    }
    if (
      /^(?:y )?(?:como (?:se hace|lo hago|lo hacemos|empezamos|empiezo)|que hago|por donde empezamos|cual es el proceso)$/.test(
        q,
      ) &&
      /ofert|public|ofrec|acoger|practicas/.test(area)
    )
      return 'convenio'
  }
  if (/memoria/.test(area) || /memoria/.test(last)) {
    if (
      /^(?:y )?(?:como|donde|a quien|por donde) (?:la |lo )?(?:envio|entrego|mando|adjunto|presento|subo)$/.test(
        q,
      )
    )
      return 'subirMemoria'
    if (
      /^(?:y )?(?:cuanto (?:ocupa|debe ocupar)|cuantas (?:paginas|hojas)|que extension|que formato)/.test(q)
    )
      return 'evaluacion'
    if (momento) return 'plazoMemoria'
  }
  if (!entidad && !docente && (solicitud || momento)) {
    const oferta = busca.test(area) || busca.test(last)
    if (momento || /^(?:y )?cuando/.test(q)) {
      if (/matricul/.test(area) && !oferta) return 'matricula'
      if (curr && !busca.test(area)) return 'dosPlazos'
      if (oferta || c.extra) return 'plazos'
      return 'dosPlazos'
    }
    if (curr && !busca.test(area)) return 'apuntarCurriculares'
    return 'practicas'
  }
  if (
    !entidad &&
    !docente &&
    /^(?:y )?(?:si son |para )?(?:las )?curriculares(?: tambien)?$/.test(q) &&
    /horas|cuanto duran|duracion/.test(last)
  )
    return 'equivalencia'
  if (
    gradoDe(q) &&
    /^(?:y )?(?:las |los )?(?:de |en |para )?(?:ade|dade|mim|fico|economia)$/.test(q) &&
    !c.extra &&
    /horas|cuanto duran|duracion/.test(anterior)
  )
    return horasCurriculares(c)
  if (
    /^(?:y )?(?:sobre que (?:pueden ser|son)|en que consisten|que tareas (?:hare|hago|hay)|que puedo hacer)$/.test(
      q,
    )
  )
    return 'areasEntidad'
  if (
    empresa.test(q) &&
    /ya (?:he hablado|estoy de acuerdo|tengo)|hemos llegado a un acuerdo/.test(q) &&
    !entidad &&
    !/firma|cambio|contrat|trabajo|empezar/.test(q)
  )
    return 'autocandidatura'
}
