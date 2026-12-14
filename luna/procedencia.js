// Índice privado para auditorías de cobertura. No se copia en la guía
// estática, en el texto enviado al modelo ni en las respuestas públicas.
const ubicaciones = {
  0: [27, 28],
  1: [23, 24, 25, 26],
  2: [2],
  3: [20, 21],
  4: [3, 4, 29],
  5: [14],
  6: [31],
  7: [15],
  8: [22],
  10: [32],
  13: [10],
  14: [7],
  15: [6],
  16: [5],
  17: [8],
  18: [9],
  19: [11],
  20: [12],
  21: [13],
  22: [16],
  23: [17],
  24: [18],
  25: [19],
  26: [30],
}

export const procedencia = {
  balanceDefensas: 'Registro de TFG defendidos · 2021–2025',
  balanceActividades: 'Registro de colaboraciones · encabezado y recuento de filas',
  metodoLatido: 'Ficha de experiencia · Latido Verde · objetivos y metodología',
  aprendizajeLatido: 'Ficha de experiencia · Latido Verde · aprendizajes y resultados',
  campanaInfancia: 'Ficha de experiencia · Universitarios con la Infancia · metodología',
  folletoInfancia: 'Ficha de experiencia · Universitarios con la Infancia · anexo de campaña',
  metodoDfa: 'Ficha de experiencia · Fundación DFA · objetivos y resultados',
  objetivosReglamento: 'Reglamento de SocialFECEM · apartados 1–4, 2022',
  redSocial: 'Reglamento de SocialFECEM · apartado 4, 2022',
  gobierno: 'Reglamento de SocialFECEM · apartado 5, 2022',
  comites: 'Reglamento de SocialFECEM · apartado 5, 2022',
  responsabilidades: 'Reglamento de SocialFECEM · apartado 5, 2022',
  participante: 'Reglamento de SocialFECEM · apartado 5, 2022',
  principiosAps: 'Material de ApS · principios y aprendizajes, pp. 1–4',
  prepararAps: 'Material de ApS · preparación, pp. 4–7',
  planificarAps: 'Material de ApS · planificación, pp. 6–7',
  realizarAps: 'Material de ApS · desarrollo y evaluación, pp. 7–9',
  productosAps: 'Material de ApS · productos sugeridos, pp. 4–9',
  escuelaEconomia: 'Presentación a nuevas entidades · propuestas de colaboración',
  actividadesDerecho: 'Información para entidades · actividades posibles, Derecho',
  actividadesAnalisis: 'Información para entidades · actividades posibles por área',
  actividadesOrganizacion: 'Información para entidades · actividades posibles por área',
  tiemposEntidad: 'Información para entidades · tiempos de realización',
  ejemplosEntidad: 'Información y folleto para entidades · formas de colaborar',
  folletoGrados: 'Folleto para estudiantes · ejemplos de asignaturas, p. 2',
  folletoParticipar: 'Folleto para estudiantes · modalidades y ejemplos',
  ideasLineas: 'Orientación sobre ideas de TFG · apartados A–G',
  profesorRed: 'Orientación al profesorado · participación y entidades',
  profesorLinea: 'Orientación al profesorado · líneas y actividades, apartados 6 y 8',
  profesorPracticas: 'Orientación al profesorado · prácticas, apartado 7',
  estanciaComparada: 'Orientación del proyecto · TFG de estudiantes y profesorado',
  duracionOrientativa: 'Orientación a estudiantes y entidades · modalidades y verano',
  trayectoria: 'Orientación al alumnado · procedimientos y preguntas frecuentes',
  titulacionesGuia: 'Orientación al alumnado · apartados 2 y 5',
  controlEstudiante: 'Orientación al alumnado · participación y lista de comprobación, apartados 3–5',
  ejemplosOferta: 'Orientación a entidades · definición y revisión de la oferta',
  revisionOferta: 'Orientación a entidades · lista de comprobación',

  latido: 'Ficha de experiencia · Latido Verde · servicio y resultados',
  infancia: 'Ficha de experiencia · Universitarios con la Infancia · servicio y resultados',
  dfa: 'Ficha de experiencia · Fundación DFA · metodología y resultados',
  fases: 'Material de ApS · etapas y pasos, pp. 4–9',
  multifocal: 'Material de ApS · evaluación multifocal, p. 9',
  indicadores: 'Reglamento de SocialFECEM · apartado 7, p. 7',
  documentacionTutor: 'Guía TFEPE · consulta de documentos, pp. 2–3',
  encuestaEntidad: 'Manual de UNIVERSA para entidades · pp. 2, 6–7',
  estanciaHoras: 'Orientación al profesorado · duración de la estancia de TFG',
  cuestionarioEntidad: 'Manual de UNIVERSA para entidades · pp. 2, 6–7',
}

export function fuenteFila({ tema, caso }) {
  const filas = ubicaciones[caso]
  return (
    'Registro de colaboraciones · ' +
    tema.split(' · ')[0] +
    ' · ' +
    (filas.length === 1 ? 'fila ' : 'filas ') +
    filas.join(', ') +
    ' · sin fecha'
  )
}

export function paraAuditoria(colaboraciones) {
  return colaboraciones.map((c) => ({ ...c, filas: ubicaciones[c.caso] }))
}
