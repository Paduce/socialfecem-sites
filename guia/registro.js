// Síntesis públicas de antecedentes. No implican una plaza ni una defensa.
// Se mantienen los identificadores de los casos usados por la guía y las evaluaciones.
export const colaboraciones = [
  {
    caso: 0,
    tema: 'REAS Aragón · prácticas de apoyo y TFG con prácticas en TikTok',
    patron: /\breas\b|tik ?tok/,
    texto:
      'Con REAS Aragón hay dos registros. En prácticas se prestó apoyo en comunicación, bases de datos y eventos. Por separado, un TFG con prácticas se orientó a desarrollar la comunicación en TikTok. Abrir un perfil oficial y crear contenido audiovisual figuran como ejemplos. No consta que se creara la cuenta, se publicaran vídeos o se midiera su alcance.',
  },
  {
    caso: 1,
    defensasAfines: ['registro2', 'registro5'],
    tema: 'Oficina Verde · reciclaje, comunicación y consumo eléctrico',
    patron: /oficina verde/,
    texto:
      'La Oficina Verde de la Universidad de Zaragoza figura en 4 entradas de TFG. Dos tratan el reciclaje, una sobre el comportamiento y el conocimiento del papel de la oficina y otra sobre su función facilitadora entre el alumnado. Podrían solaparse. Otra trata la estrategia de comunicación. En la de energía se analizó el consumo de electricidad en la Universidad para promover un uso responsable. El campo de prácticas indica expresamente que en ese TFG no se realizaron prácticas. Sobre el ahorro no hay información. Se desconoce si se midió y si se consiguió alguno. El estudio del gasto en edificios universitarios tiene otra entrada y no se puede dar por idéntico.',
  },
  {
    caso: 2,
    tema: 'A Todo Trapo (Cáritas) · contenedores de ropa y Moda Re',
    patron: /(?:a )?todo trapo|moda ?re\b|contenedores? de (?:ropa|textil)/,
    texto:
      'Con A Todo Trapo (Cáritas) se documenta un TFG con prácticas. Fue un estudio de mercado sobre el uso de los contenedores de ropa en Zaragoza y el conocimiento de la tienda Moda Re. No se indican año, grado ni resultados del estudio. No se identifica como el trabajo de buen gobierno del reciclaje textil ni como la actividad de aula de aRopa2.',
  },
  {
    caso: 3,
    defensasAfines: ['publicado7'],
    tema: 'Fundación Isabel Martín · fuentes secundarias y comercio justo',
    patron: /isabel martin/,
    texto:
      'Con la Fundación Isabel Martín constan dos entradas. El TFG con prácticas consistió en buscar fuentes secundarias y obtener información sobre los públicos de la Fundación. Por otro lado, hubo un TFG de marketing sobre la actividad de comercio justo, desde la importación y distribución hasta la venta mayorista y minorista. No consta que sean el mismo trabajo ni que este segundo incluyera prácticas.',
  },
  {
    caso: 4,
    equipos: [6, 6],
    tema: 'A Vecinal · tienda, merchandising, encuestas y TFG sin tema',
    patron: /\ba vecinal\b|supermercado (?:de )?vecinal/,
    texto:
      'Con A Vecinal hay dos trabajos de asignatura. En uno, 6 estudiantes analizaron el modelo de negocio de la cooperativa de consumo, la distribución y la eficiencia logística. A petición de gerencia estudiaron la presentación de los productos en tienda física (merchandising) y propusieron aprovechar mejor el espacio y la disposición de las mercancías. En otro, 6 estudiantes investigaron el comportamiento de compra de productos frecuentes en el supermercado. Diseñaron y difundieron un cuestionario y analizaron las respuestas. No consta si eran los mismos estudiantes, por lo que no cabe sumar 12 personas distintas. No se acredita un aumento de ventas. También consta un TFG sin tema especificado, por lo que no se puede identificar su título.',
  },
  {
    caso: 5,
    equipos: [14],
    tema: 'CULM · estudio de idiomas, necesidades y preferencias',
    patron: /centro de idiomas|lenguas modernas|\bculm\b|estudio de idiomas/,
    texto:
      'En una asignatura, un equipo de 14 estudiantes investigó para el Centro Universitario de Lenguas Modernas (CULM) de UNIZAR las necesidades, dificultades y preferencias del alumnado de grado de la Universidad de Zaragoza al estudiar idiomas. Diseñaron y difundieron el cuestionario y analizaron la información. Los 14 eran el equipo investigador. No se indica cuántas respuestas se obtuvieron ni cuáles fueron las preferencias.',
  },
  {
    caso: 6,
    tema: 'Unizar Saludable · alimentación y máquinas de vending',
    patron: /uni(?:zar|versidad) saludable|vending|maquinas? expendedoras?/,
    texto:
      'Con Unizar Saludable se realizó en una asignatura una encuesta al alumnado de grado de UNIZAR sobre hábitos de alimentación y uso de las máquinas de vending de sus centros. No se aportan cifras de consumo ni se demuestra un cambio de dieta.',
  },
  {
    caso: 7,
    equipos: [3],
    tema: 'Cruz Roja · reputación y voluntariado joven',
    patron: /cruz roja/,
    texto:
      'En una asignatura, 3 estudiantes hicieron una encuesta sobre la percepción de Cruz Roja como entidad pública o privada, su imagen y posibles problemas reputacionales. Analizaron el voluntariado y sus principales vías de comunicación para plantear un plan que reforzara su imagen como entidad privada y atrajera voluntariado joven. De 18 a 30 años es la franja de edad que se quería atraer. No constan el número de encuestados, las incorporaciones ni un cambio de percepción medido.',
  },
  {
    caso: 8,
    equipos: [5],
    tema: 'Gardeniers · propuesta de comunicación digital, actividad web y alcance en redes',
    magnitudes: [
      { valor: 25, concepto: 'actividad web' },
      { valor: 10, concepto: 'alcance en redes sociales' },
    ],
    patron: /\bgarden(?:ie|ei|i|y|e)rs?\b/,
    texto:
      'En el trabajo de asignatura de Gardeniers, el objetivo explícito fue conocer la situación de la entidad y orientar su plan de comunicación. Un equipo de 5 estudiantes presentó 3 acciones distintas para reforzar su presencia digital. La descripción vincula a esas acciones un aumento del 25 % en actividad web y del 10 % en alcance en redes sociales. Son cifras asociadas a la propuesta. El texto no las etiqueta expresamente como metas ni demuestra que se alcanzaran. No detalla las tres acciones, su ejecución, el periodo, los valores de partida y finales ni el método de medición. Para justificar resultados haría falta un informe de ejecución con analíticas comparables de cada canal.',
  },
  {
    caso: 10,
    tema: 'Vicerrectorado de Estudiantes y Empleo · órganos de participación',
    patron: /vicerrectorado de estudiantes|organos de participacion/,
    texto:
      'Para el Vicerrectorado de Estudiantes y Empleo se encuestó en una asignatura al alumnado de grado de la Universidad de Zaragoza sobre su grado de conocimiento de los órganos de participación universitaria. La pregunta se refería al conocimiento de esos órganos. No mide la participación efectiva ni aporta un porcentaje de conocimiento.',
  },
  {
    caso: 13,
    equipos: [4],
    tema: 'Cáritas · campaña de inserción social y laboral',
    patron: /\bcaritas\b(?! (?:de )?huesca)/,
    texto:
      'En una asignatura, 4 estudiantes diseñaron un plan estratégico de comunicación con una campaña y acciones concretas para reposicionar a Cáritas y asociar su imagen a la inserción social y laboral. No consta la ejecución de la campaña ni una medición del cambio de percepción. Es un trabajo distinto del estudio de clientela de Latido Verde.',
  },
  {
    caso: 14,
    equipos: [5],
    tema: 'aRopa2 · coherencia entre misión, valores y comunicación digital',
    patron: /\ba ?ropa ?(?:2|dos)\b/,
    texto:
      'En una asignatura con aRopa2, 5 estudiantes examinaron la coherencia entre misión, mensajes, acciones y valores sociales y ambientales. Detectaron debilidades y propusieron un plan de mejora de la eficacia de la comunicación digital. No se dan porcentajes de mejora ni se acredita su ejecución. No se pueden trasladar cifras de otra entidad a aRopa2. Que otro grupo tenga el mismo tamaño no permite identificarlo como el mismo equipo.',
  },
  {
    caso: 15,
    defensasAfines: ['registro1'],
    tema: 'AFDA · socios y fidelización',
    patron: /\bafda\b|apoyo al tratamiento de ansiedad/,
    texto:
      'En el TFG con AFDA (Asociación de apoyo al tratamiento de ansiedad y depresión en Aragón) se analizó la evolución del número de socios y su relación con la entidad para desarrollar un plan de fidelización. No se dan cifras ni se demuestra una mejora de las renovaciones.',
  },
  {
    caso: 16,
    defensasAfines: ['registro8'],
    tema: 'AECC · visibilidad en Calamocha',
    patron: /calamocha|\baecc\b|contra el cancer/,
    texto:
      'El TFG con la Asociación Española Contra el Cáncer (AECC) en Calamocha trata acciones para aumentar su visibilidad en el municipio. No se aporta una medición de la visibilidad alcanzada. Es distinto de las actividades de hábitos saludables en el aula.',
  },
  {
    caso: 17,
    defensasAfines: ['registro12'],
    tema: 'Asociación Adopciones Patitas · adopción animal',
    patron: /\bpatitas\b/,
    texto:
      'El TFG de la Asociación Adopciones Patitas estudió la adopción animal en España. No se indica un incremento de adopciones. El análisis de recursos y capacidades de una protectora es otro título que no identifica a esa asociación.',
  },
  {
    caso: 18,
    defensasAfines: ['registro3'],
    tema: 'Cada Gota Cuenta · economía social',
    patron: /cada gota cuenta/,
    texto:
      'El TFG de Cada Gota Cuenta consistió en un plan de comunicación para la economía social. No consta el efecto de su implantación.',
  },
  {
    caso: 19,
    defensasAfines: ['registro13'],
    tema: 'Cáritas Huesca · fundraising',
    patron: /caritas (?:de )?huesca/,
    texto:
      'El TFG con Cáritas Huesca abordó la captación de fondos (fundraising) en el tercer sector. No consta una recaudación alcanzada.',
  },
  {
    caso: 20,
    tema: 'Centro de Solidaridad de Zaragoza · TFG',
    patron: /centro de solidaridad/,
    texto:
      'Consta un TFG con el Centro de Solidaridad de Zaragoza. La entrada no especifica el tema. Por sí sola no permite identificarlo con el cuadro de mando financiero que figura en otra selección.',
  },
  {
    caso: 21,
    defensasAfines: ['publicado6'],
    tema: 'Centro Scout Griébal · entorno del Sobrarbe',
    patron: /griebal|sobrarbe/,
    texto:
      'El TFG hizo un análisis PESTEL de la comarca de Sobrarbe como entorno del Centro Scout Griébal. No se detallan en el registro sus conclusiones ni el efecto de posibles decisiones.',
  },
  {
    caso: 22,
    defensasAfines: ['publicado5', 'registro10'],
    tema: 'Fundación DFA · marketing y comunicación social',
    patron: /\bdfa\b/,
    texto:
      'La entrada de Fundación DFA se refiere a un TFG sobre aplicación de estrategias de marketing y comunicación en el ámbito social. No indica resultados cuantificados. El proyecto sobre el coste de los cuidados procede de otra ficha.',
  },
  {
    caso: 23,
    defensasAfines: ['registro4'],
    tema: 'El Remos · viabilidad del modelo AICP',
    patron: /\bel remos\b|\baicp\b/,
    texto:
      'El TFG de El Remos analizó la viabilidad del modelo AICP para su posible implementación. No se documenta que llegara a implantarse ni que se evaluaran sus efectos.',
  },
  {
    caso: 24,
    defensasAfines: ['registro6'],
    tema: 'Fadema · liderazgo e innovación social',
    patron: /\bfadema\b/,
    texto:
      'El TFG con Fadema trata el liderazgo y la innovación social. No constan aquí cambios en la organización ni indicadores de impacto.',
  },
  {
    caso: 25,
    defensasAfines: ['publicado3'],
    tema: 'FAIM · visibilidad de la infancia tutelada',
    patron: /\bfaim\b|infancia tutelada/,
    texto:
      'El TFG con FAIM aborda la visibilización de la infancia tutelada mediante comunicación creada con inteligencia artificial. El tema no acredita ni una campaña implantada ni mayor alcance.',
  },
  {
    caso: 26,
    defensasAfines: ['registro9'],
    tema: 'Universidad de Zaragoza · edificios y gasto eléctrico',
    patron: /edificios universitarios|gasto electrico/,
    texto:
      'Una entrada de TFG de la Universidad de Zaragoza trata el consumo y gasto eléctrico en edificios universitarios de Zaragoza. No identifica a la Oficina Verde, no indica si hubo prácticas y no cuantifica un ahorro.',
  },
]

export const marcoColaboraciones =
  'La tabla de colaboraciones recoge 31 entradas sin fecha. Son 18 de TFG con entidad social, 9 de trabajo de asignatura, 3 de TFG con prácticas y 1 de prácticas. El encabezado aclara que las menciones a convenio y prácticas aluden a documentos firmados con UNIVERSA para esas experiencias. Las entradas pueden solaparse. No equivalen a estudiantes distintos, convenios vigentes, defensas o plazas disponibles.'
