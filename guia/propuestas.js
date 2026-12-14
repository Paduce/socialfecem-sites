// Ideas y borradores orientativos. Los verbos describen trabajo propuesto, nunca resultados.
// Solo se insertan fragmentos de este catálogo, sin copiar texto libre de quien consulta.
export const propuestas = [
  {
    tema: /inventario|existencias|almacen|stock|logistica|banco de alimentos|reparto|distribucion de alimentos/,
    titulo: 'Control de inventario y distribución',
    enfoque: 'estudiar las entradas y salidas de material para detectar roturas de stock o mermas',
    tareas: [
      'Identificar las categorías de existencias y acordar las unidades de medida',
      'Revisar movimientos agregados de inventario y localizar incidencias',
      'Proponer un cuadro de seguimiento de existencias y contrastarlo con la entidad',
    ],
    grados: 'ADE, FICO o Economía',
  },
  {
    tema: /adopci|protectora|animales?|refugio|acogida animal/,
    titulo: 'Bienestar animal y adopciones',
    enfoque: 'analizar los recursos de una protectora y detectar barreras a la adopción responsable',
    tareas: [
      'Definir con la protectora las fases de adopción que se van a estudiar',
      'Comparar indicadores agregados de acogida y adopciones',
      'Diseñar una propuesta de sensibilización y un método para valorar su impacto',
    ],
    grados: 'ADE, MIM o FICO',
  },
  {
    tema: /donant|donaci|fundraising|captacion de fondos|(?:captar|conseguir|buscar|recaudar|obtener|reunir) (?:mas )?fondos|financia|recaud|mecenazgo/,
    titulo: 'Captación de fondos para fines sociales',
    enfoque:
      'comparar fuentes de financiación y plantear una estrategia de captación de fondos para una necesidad concreta',
    tareas: [
      'Clasificar las fuentes de financiación y sus restricciones',
      'Examinar tendencias de donaciones con datos agregados',
      'Proponer acciones de relación con donantes e indicadores de seguimiento',
    ],
    grados: 'FICO, ADE, DADE o MIM',
  },
  {
    tema: /soci[oa]s\b|voluntariad|fideliza|asociad[oa]s|captar voluntari/,
    titulo: 'Captación de socios y voluntariado',
    enfoque:
      'identificar barreras para la participación y valorar cómo atraer y fidelizar socios o voluntariado',
    tareas: [
      'Acordar los públicos y objetivos de captación',
      'Analizar la evolución agregada de altas y continuidad de socios',
      'Proponer mensajes, canales e indicadores para evaluar una acción piloto',
    ],
    grados: 'MIM o ADE',
  },
  {
    tema: /sensibiliz|concienci|visibiliz|divulgacion/,
    titulo: 'Campaña de sensibilización social',
    enfoque:
      'explorar qué mensajes de sensibilización entiende mejor el público y cómo evaluar el impacto de una campaña',
    tareas: [
      'Delimitar la necesidad social y el público de la campaña',
      'Proponer materiales accesibles y validarlos con la entidad',
      'Definir indicadores de alcance, comprensión y cambio observado',
    ],
    grados: 'MIM, ADE o Economía',
  },
  {
    tema: /recicla|envases|residu|sostenib|circular|medioambient|consumo responsable|energ[ií]a|ahorro de agua/,
    titulo: 'Consumo responsable y economía circular',
    enfoque: 'estudiar hábitos de consumo, reciclaje o uso de recursos y evaluar una mejora ambiental',
    tareas: [
      'Elegir con la entidad un recurso o flujo de residuos para estudiar',
      'Analizar hábitos y barreras de reciclaje con información agregada',
      'Proponer una intervención y cómo medir el cambio',
    ],
    grados: 'Economía, MIM o ADE',
  },
  {
    tema: /costes?|gastos?|contab|presupuest|financier|balance|cuentas anuales|\bfico\b/,
    titulo: 'Análisis financiero para una entidad social',
    enfoque: 'evaluar costes, fuentes de ingresos y sostenibilidad financiera de una actividad social',
    tareas: [
      'Acordar qué partidas del presupuesto se pueden analizar',
      'Comparar costes e ingresos con cuentas agregadas y autorizadas',
      'Definir un cuadro financiero con indicadores y elaborar recomendaciones',
    ],
    grados: 'FICO, ADE o Economía',
  },
  {
    tema: /pestel|territori|entorno|zona rural|despobla|comarca|analisis estrategico/,
    titulo: 'Análisis del entorno y del territorio',
    enfoque: 'estudiar el entorno territorial de una entidad social mediante un análisis PESTEL',
    tareas: [
      'Acotar el territorio y la necesidad que se quiere atender',
      'Reunir indicadores económicos y sociales de fuentes públicas',
      'Identificar riesgos y oportunidades y priorizar actuaciones con la entidad',
    ],
    grados: 'Economía, DADE o ADE',
  },
  {
    tema: /innovacion|viabilidad|liderazgo|emprend|plan de negocio|nueva iniciativa/,
    titulo: 'Viabilidad de una iniciativa social',
    enfoque:
      'valorar la viabilidad de una nueva iniciativa social y las capacidades necesarias para realizarla',
    tareas: [
      'Acordar el alcance del servicio con la entidad',
      'Estimar recursos y necesidades con escenarios explícitos',
      'Preparar una propuesta piloto y criterios para revisar su viabilidad',
    ],
    grados: 'ADE, FICO o Economía',
  },
  {
    tema: /impuesto|fiscalidad|fiscal\b|tributari|juridic|derecho\b/,
    titulo: 'Información económica para el tercer sector',
    enfoque:
      'detectar necesidades de información económica o fiscal y preparar materiales divulgativos bajo supervisión',
    tareas: [
      'Identificar dudas frecuentes sin usar expedientes personales',
      'Comparar las fuentes oficiales y anotar su fecha',
      'Preparar una ficha divulgativa y someterla a revisión académica',
    ],
    grados: 'DADE, Economía o FICO',
  },
  {
    tema: /encuestas?|datos|estadistic|investigacion de mercado|medir el impacto|evaluacion de impacto|impacto economico|impacto social|sroi/,
    titulo: 'Análisis de datos e impacto social',
    enfoque: 'analizar datos agregados para evaluar el alcance de un servicio y proponer indicadores útiles',
    tareas: [
      'Acordar una pregunta de investigación y los indicadores pertinentes',
      'Revisar la calidad y los límites de los datos agregados disponibles',
      'Interpretar los resultados y elaborar un informe para la entidad',
    ],
    grados: 'Economía, MIM, ADE o FICO',
  },
  {
    tema: /campana|marketing|comunicacion|redes|difusion|publicidad|instagram|tiktok|web\b|visibilidad/,
    titulo: 'Evaluación de campañas de comunicación',
    enfoque:
      'evaluar una campaña de comunicación social en redes y comparar el alcance de mensajes y canales',
    tareas: [
      'Definir con la entidad los objetivos y el público de la campaña',
      'Revisar los materiales y comparar indicadores agregados de participación',
      'Preparar un informe de mejora de mensajes y canales',
      'Proponer indicadores para la siguiente campaña',
    ],
    grados: 'MIM o ADE',
  },
]

export function borrador(q, contexto, ejemplo) {
  const perfil = ejemplo || propuestas.find((p) => p.tema.test(q)) || propuestas.find((p) => p.tema.test(contexto))
  if (!perfil)
    return [
      'entidades contacto',
      'Para preparar un borrador de oferta SocialFECEM, ¿qué necesidad social queréis atender y a quién beneficiará? Puedo sugerir tareas, aprendizaje y titulaciones. Dejaré pendientes las condiciones que falten. Hay que comprobar el convenio y solicitar la validación de UNIVERSA.',
      ['Evaluar campañas', 'Gestionar inventario', 'Captar socios', 'Analizar costes'],
    ]
  const titulo = 'SocialFECEM · ' + perfil.titulo
  const pasos = perfil.tareas.map((t, i) => i + 1 + '. ' + t + '.').join('\n')
  const tipo = /\bextracurricul/.test(q)
    ? 'extracurricular propuesta'
    : /\bcurricul/.test(q)
      ? 'curricular propuesta'
      : 'pendiente'
  return [
    'entidades contacto',
    'Borrador orientativo. Pendiente de aprobación.\n\n' +
      titulo +
      '\nNecesidad de partida · ' +
      perfil.enfoque +
      '. Falta confirmar con la entidad su actividad y a quién beneficia.' +
      '\nAprendizaje · aplicar técnicas de análisis, justificar propuestas y comunicar resultados.' +
      '\n\nTareas propuestas\n' +
      pasos +
      '\n\nTitulaciones sugeridas · ' +
      perfil.grados +
      ', según encaje.' +
      '\nModalidad · ' +
      tipo +
      '.' +
      '\nPendientes de confirmar · fechas, horario, días, horas diarias, semanales y totales, lugar, remuneración y tutor de la entidad.' +
      '\n\nAntes de empezar, comprobación del convenio, validación de la oferta por UNIVERSA, selección y formalización de la práctica.',
  ]
}

export function idea(q, ejemplo) {
  const p = ejemplo || propuestas.find((t) => t.tema.test(q))
  if (!p)
    return [
      'ideas tfg equipo',
      'Como ideas de TFG podrías analizar la sostenibilidad financiera de una asociación, las barreras al reciclaje, la captación de fondos o la eficacia de una campaña. Elige una necesidad real con la entidad y tu tutor y comunícala al equipo. Son propuestas orientativas, no plazas ofertadas. ¿Qué área te interesa?',
      ['TFG de financiación', 'TFG de sostenibilidad', 'TFG de datos', 'TFG de comunicación'],
    ]
  return [
    'ideas tfg equipo',
    'Una idea de TFG sería ' +
      p.enfoque +
      '.\n\n' +
      p.tareas.map((t) => '• ' + t + '.').join('\n') +
      '\n\nEs una propuesta orientativa, no una oferta. Confirma con la entidad la necesidad real y los datos disponibles. Acuerda el enfoque con tu tutor y comunica la vinculación al equipo de SocialFECEM.',
  ]
}
