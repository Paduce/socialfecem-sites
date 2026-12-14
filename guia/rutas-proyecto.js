import { gradoDe } from './planes.js'
import { ejemplosAula } from './ejemplos.js'

export function proyectoYDocencia(c) {
  const { q, docente, entidad, grad } = c
  if (
    docente &&
    /(?:colabor|participar)/.test(q) &&
    !/pertenecer|grupo|equipo|unirme|puntual|permanente|sin ser|convenio|tfg|materia|aula|asignatura|practica|ya hay|miembro|sin formar/.test(
      q,
    )
  )
    return 'docencia'
  if (
    /ya (?:soy miembro|pertenezco al equipo)|pertenezco.*automaticamente|me (?:convierte|hace).*miembro|automaticamente.*(?:equipo|miembro)|basta (?:dirigir|tutorizar)/.test(
      q,
    )
  )
    return 'colaboradorPuntual'
  if (
    /^(?:soy (?:de|del grado de|del grado en)|estudio|hago) [a-z ]+$/.test(q) &&
    gradoDe(q) &&
    !c.prac &&
    !c.tfg &&
    q.split(' ').length < 6
  )
    return 'grados'
  if (
    /asignaturas?|clase|aula/.test(q) &&
    !c.prac &&
    !c.tfg &&
    /ejempl|particip|cuales|cual |que asignatura|hay|impart|^asignatura/.test(q) &&
    !/necesidad|propone|puedo participar|actividad|actividades de aula|plantear|inscri|profesor/.test(q)
  ) {
    const estudio = gradoDe(q) ? q : c.prior.find((p) => gradoDe(p)) || ''
    return ejemplosAula(q + ' ' + estudio) || 'ejemplosClase'
  }
  if (
    c.follow &&
    !c.explicitP &&
    /asignatura|aula/.test(c.area) &&
    gradoDe(q) &&
    !c.tfg &&
    !/hora|requisito|matricul/.test(q)
  )
    return ejemplosAula(q) || 'clases'
  if (
    /(?:que|con que|cuales|listado|dime|ejemplos).*?(?:entidades|organizaciones|asociaciones|ongs|empresas)/.test(
      q,
    ) &&
    !/profesor|docente|dirigir|tutor|pueden|admit|requisit|caracteristicas|tareas|incluye|elegir|propongo|que tipo/.test(
      q,
    ) &&
    !c.tfg
  )
    return 'colaboradores'
  if (/tfg/.test(q) && /practic/.test(q) && /asignatura|aula|clase/.test(q)) return 'modalidadesEntidad'
  if (
    /profesor|docentes?/.test(q) &&
    /donde busco|directorio|escribir primero|compromet|contactar con|por area/.test(q) &&
    !c.tfg &&
    !c.prac
  )
    return 'profesorado'
  if (
    /se espera del tutor|deberes? del tutor|obligaciones del tutor|tutor.*(?:acabar|final.*proyecto|entregar.*entidad)/.test(
      q,
    )
  )
    return 'tutoria'
  if (
    /sin animo de lucro|tercer sector|empresa (?:privada|mercantil)|cooperativa|centro civico|museo|biblioteca municipal|fundacion|ong|asociacion/.test(
      q,
    ) &&
    /(?:podemos|puede|admit|cabe|encaja|es apta).*(?:participar|colabor|socialfecem)|(?:se aceptan|sirven|solo aceptais)/.test(
      q,
    )
  )
    return 'modalidadesEntidad'
  if (
    entidad &&
    /(?:queremos|necesitamos|nos gustaria|buscamos) (?:que )?(?:un[ao]? |el |la )?(?:estudiante|alumn[oa])\b/.test(
      q,
    ) &&
    !c.prac &&
    !c.tfg &&
    !/conveni|oferta|candidat|acoger|incorporar|contratar/.test(q)
  )
    return 'propuesta'
  if (
    entidad &&
    /(?:primer|primeros) (?:pasos|mensaje|correo)|contacto|proponer.*colabor|formulario|queremos colaborar|proponer un caso|proponer un tfg/.test(
      q,
    ) &&
    !c.prac
  )
    return 'propuesta'
  if (entidad && /areas|ayudarnos|pueden hacer|necesita.*apoyo|tareas.*alumn|que puede hacer/.test(q))
    return 'areasEntidad'
  if (entidad && /modalidad|opciones.*colabor|como colaborar|formas de colaborar/.test(q))
    return 'modalidadesEntidad'
  if (/quien.*(?:difusion|colaboradores)|comite organizador/.test(q)) return 'organizador'
  if (/nombr|votaci|(?:como|quien).*elig/.test(q) && /coordinacion|adjunto/.test(q)) return 'eleccion'
  if (
    /(?:baja|perder|expuls|inactiv|sin dirigir|no participar)/.test(q) &&
    /miembro|profesor|reunion|equipo/.test(q)
  )
    return 'bajaMiembro'
  if (/profesional/.test(q) && /tutor|colaborar/.test(q) && !c.tfg) return 'profesional'
  if (
    /compromis|obligacion|responsabilid/.test(q) &&
    /entidad|organizacion/.test(q) &&
    !c.tfg &&
    !/estudiante.*comprometo/.test(q)
  )
    return 'compromisoEntidad'
  if (/semestre/.test(q) && /practic/.test(q) && /minimo|compromiso|tambien|durar/.test(q)) return 'semestres'
  if (
    docente &&
    /(?:tengo que|debo|es necesario|hace falta).*(?:ser miembro|formar parte|pertenecer|unirme)/.test(q)
  )
    return 'colaboracionDocente'
  if (
    docente &&
    /solo.*(?:un semestre|este semestre|una colaboracion|actividad concreta)|(?:colaboracion|actividad) (?:temporal|aislada|puntual)/.test(
      q,
    )
  )
    return 'colaboracionDocente'
  if (
    /grupo estable|pertenecer|ser miembro|puntual|equipo.*(?:permanente|estable)|sin (?:unirme|incorporarme|adherirme)|no formo parte/.test(
      q,
    ) &&
    /sin |no |puntual|obligatori|necesario|debo pertenecer/.test(q) &&
    !/carga/.test(q)
  )
    return 'colaboracionDocente'
  if (
    (docente || /entidad|asociacion|empresa|fundacion/.test(q)) &&
    /(?:contacto|relacion).*previ|ya (?:se ha trabajado|hay relacion)|ya conoce|contactar.*antes|entidad.*conocida/.test(
      q,
    )
  )
    return 'contactoPrevio'
  if (/evaluacion multifocal|evalua\w* (?:el )?(?:aps|aprendizaje.servicio)/.test(q)) return 'multifocal'
  if (/reflexion/.test(q) && /aula|aprendizaje|aps|servicio|alumn|proyecto/.test(q)) return 'reflexion'
  if (/fases|etapas|pasos.*(?:aps|aprendizaje.servicio)/.test(q) && /aprendizaje|aps|proyecto|aula/.test(q))
    return 'fases'
  if (/voluntariado/.test(q) && /aps|aprendizaje|mismo|diferencia/.test(q)) return 'apSVsVoluntariado'
  if (
    /proyecto de aula|(?:proponer|proponemos|organizar).*actividad (?:de |en el )?aula|plantear.*actividad|(?:idea|actividad|incorpora|proyecto|trabajo).*asignatura|fictici|caso simulado|propuesta de aula/.test(
      q,
    ) &&
    !/ejempl|antecedent|se han hecho|se ha hecho|se hicieron|se hizo|realizad|que asignatura|participar|hay|inscrib|modali|opcion|donde puedo aplicar/.test(
      q,
    ) &&
    !c.prac
  )
    return 'aulaDocente'
  if (
    (docente || /ser (?:profesor|miembro)|formar parte (?:del grupo|de socialfecem)|carga docente/.test(q)) &&
    /apuntarme|(?:unir|sumar|incorporar)me|me (?:uno|incorporo|sumo)|entrar|formar parte|ser miembro|carga docente|adhesio/.test(
      q,
    )
  )
    return 'adhesion'
  if (/formulario/.test(q) && /enviado|rellenado|completado|cumplimentado/.test(q)) return 'trasFormulario'
  if (
    /^(?:quiero |como |donde )?(?:inscribirme|apuntarme|me inscribo|me apunto) en la (?:web|pagina)/.test(q)
  )
    return 'formulario'
  if (
    /apunt|formulario|inscrip|inscrib/.test(q) &&
    /socialfecem|proyecto/.test(q) &&
    !/inscri.*(?:oferta|sigma)/.test(q)
  )
    return 'formulario'
  if (
    /otra facultad|otro centro|no (?:soy|estudio) (?:de |en )(?:esta |la )?facultad|otra universidad/.test(q)
  )
    return 'fueraFacultad'
  if (
    /international business|que titulaciones|que grados|\bdade\b.*(?:particip|entro|apunt|socialfecem)|puedo (?:apuntar|participar).*si (?:estudio|soy de)/.test(
      q,
    ) &&
    !c.tfg &&
    !c.prac &&
    !grad
  )
    return 'grados'
  if (
    /(?:primer[o]? (?:de|curso|ano|semestre|grado)|1[º°o]|aun me falta|antes de cuarto)/.test(q) &&
    !c.prac &&
    !/plazo|convocatoria|mensaje|contacto/.test(q)
  )
    return 'primerCurso'
  if (
    /asignaturas? de ejemplo|periodismo|proyecto (?:socialfecem )?en clase|actividades de aula|(?:que|hay|alguna).*asignatura|clases? de (?:ade|eco|mim|fico)|ejemplo.*(?:aula|curso)|incorporo.*asignatura/.test(
      q,
    ) &&
    !c.prac &&
    !c.tfg &&
    !/particip|plantea/.test(q)
  )
    return ejemplosAula(q) || (/ejemplo/.test(q) ? 'ejemplosClase' : 'clases')
}
