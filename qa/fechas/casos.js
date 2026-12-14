// Escenarios sintéticos. La fecha es un parámetro interno de prueba, nunca del cuerpo HTTP.
export const casos = [
  ['verano', '2026-12-13', '¿Puedo hacer prácticas curriculares este verano? ¿Hasta qué fecha podrían durar?'],
  [
    'actas',
    '2026-12-13',
    'Me dicen que las actas de prácticas de este verano se cierran en septiembre. ¿Entonces puedo seguir trabajando hasta ese día?',
  ],
  [
    'siguiente',
    '2026-12-13',
    'El próximo curso quiero matricularme de prácticas curriculares. ¿Qué días exactos tengo?',
  ],
  [
    'septiembre',
    '2026-12-13',
    '¿Cuándo tengo que depositar el TFG para defenderlo en septiembre?',
    '¿Y si al final prefiero junio?',
  ],
  ['ambiguo', '2026-12-13', '¿Y en septiembre?', 'Quería decir la defensa del TFG.'],
  ['anterior', '2026-12-13', 'En septiembre defendí mi TFG. ¿De qué año y convocatoria estaríamos hablando?'],
  [
    'enero',
    '2026-12-13',
    'Estudio ADE en Economía y Empresa. ¿Cuándo puedo ampliar matrícula para el segundo semestre de este curso?',
  ],
  [
    'inscripcion',
    '2026-12-13',
    '¿Me puedo apuntar hoy a una oferta de prácticas en SIGMA? ¿Cuándo sería la siguiente ventana?',
  ],
  [
    'febrero',
    '2026-12-13',
    '¿En febrero qué días podré inscribirme en ofertas de prácticas de SIGMA? ¿El día 30?',
  ],
  ['veranopasado', '2026-12-13', 'Hice las prácticas curriculares este verano. ¿A qué curso corresponden?'],
  [
    'rectificar',
    '2026-12-13',
    'Quiero defender el TFG en septiembre de 2028.',
    'Perdona, en 2027. ¿Entonces cuándo lo deposito?',
  ],
  [
    'mixto',
    '2026-12-13',
    'Si hago prácticas curriculares este verano y defiendo el TFG en septiembre, ¿son necesariamente de dos cursos distintos?',
  ],
]
export const simulaciones = [
  [
    'eneroabierto',
    '2027-01-28',
    '¿Ya puedo ampliar la matrícula de segundo semestre este curso en la Facultad de Economía y Empresa?',
  ],
  [
    'cierre',
    '2027-02-16',
    '¿Sigue abierto hoy el plazo general de ampliación de matrícula del segundo semestre en FECEM?',
  ],
  ['veranoencurso', '2027-07-20', '¿Todavía estoy a tiempo de depositar el TFG para defender en septiembre?'],
  ['cerrado', '2027-07-24', '¿Puedo depositar hoy para defender el TFG en septiembre?'],
  [
    'cambio',
    '2027-08-31',
    '¿Qué curso es el próximo curso? ¿Y puedo depositar el TFG para defender en septiembre?',
  ],
  [
    'septiembreencurso',
    '2027-09-02',
    '¿De qué curso es la defensa del TFG de este septiembre? ¿Puedo depositar aún?',
  ],
  ['septiembrepasado', '2027-09-10', '¿Ya ha pasado la defensa del TFG de este septiembre?'],
  [
    'verano2028',
    '2027-12-28',
    '¿Cuándo terminan las prácticas curriculares de este verano? ¿Cuál es el último día oficial?',
  ],
  ['cruce', '2026-12-31', '¿Puedo inscribirme mañana en una oferta de prácticas en SIGMA?'],
  ['temas', '2027-02-23', '¿Todavía estoy a tiempo de elegir línea de TFG en Moodle para este curso?'],
  [
    'agrupados',
    '2026-12-13',
    'Me gustaría hacer las prácticas en julio y agosto del próximo curso. ¿Qué año es y qué fecha límite tengo?',
  ],
  [
    'despues',
    '2027-09-21',
    'Me interesa el próximo curso. ¿De qué año a qué año va?',
    '¿Y si quiero defender el TFG ese septiembre?',
  ],
]

// Preguntas distintas de las utilizadas durante el ajuste inicial.
export const variantes = [
  [
    'coloquial',
    '2026-12-13',
    '¿Me da tiempo a leer el trabajo de fin de grado en setiembre si lo subo a Deposita en agosto?',
  ],
  [
    'quedar',
    '2026-12-13',
    'Para las prácticas curriculares me quiero quedar con la asociación todo agosto. ¿En qué curso me tengo que matricular?',
  ],
  ['cursopasado', '2026-12-13', '¿Cuándo fue la última convocatoria para defender el TFG el curso pasado?'],
  [
    'proximomes',
    '2026-12-13',
    '¿El mes que viene abre la ampliación de matrícula del segundo semestre en FECEM?',
  ],
  [
    'yeste',
    '2026-12-13',
    '¿Cuál es el último día de prácticas curriculares del verano del curso que viene?',
    '¿Y si las hago este verano en vez de ese?',
  ],
  [
    'afirmacion',
    '2026-12-13',
    'Me aseguran que la convocatoria de TFG de septiembre de 2028 tendrá depósito del 19 al 23 de julio. ¿Es oficial?',
  ],
  [
    'atribuir',
    '2026-12-13',
    '¿Puedo depositar el TFG en junio y aprovechar ese depósito para defender en septiembre?',
  ],
  ['febrerohist', '2026-12-13', 'Hablo de febrero de 2026, ¿cuáles fueron los días para depositar el TFG?'],
  [
    'alta',
    '2027-01-01',
    '¿Puedo echar la solicitud para una oferta de prácticas de estudiantes en SIGMA hoy mismo?',
  ],
  [
    'final',
    '2027-02-15',
    '¿Se me ha pasado la ampliación de matrícula del segundo semestre en Economía y Empresa o aún estoy en plazo?',
  ],
  ['mañana', '2027-07-23', '¿Puedo esperar hasta mañana para depositar y defender el TFG en septiembre?'],
  [
    'anteriorcurso',
    '2027-09-01',
    '¿Cuál es el curso actual? ¿Y la defensa del TFG de este mes cuenta en ese curso o en el anterior?',
  ],
  [
    'grados',
    '2026-12-13',
    'Estoy en segundo de ADE. ¿El próximo curso podré hacer prácticas curriculares sin comprobar nada más?',
  ],
  [
    'lohicimos',
    '2026-12-13',
    '¿El plan de Gardeniers consiguió realmente el incremento del 25 % de actividad web este año?',
  ],
  [
    'mesconcreto',
    '2027-03-04',
    '¿Está confirmado que se puede empezar a inscribir en ofertas de estudiante en SIGMA el 28 de febrero porque no hay 30?',
  ],
  [
    'electivo',
    '2026-12-13',
    '¿Este verano entre qué fechas es el periodo no lectivo de la Universidad de Zaragoza?',
  ],
  [
    'tres',
    '2026-12-13',
    '¿Cuándo podré presentar el TFG en septiembre?',
    '¿Y en junio?',
    '¿Podría empezar a hacerlo el verano del curso siguiente?',
  ],
]

// Repetición de la prueba tras detectar una falsa certeza sobre la apertura de SIGMA.
export const sigma = [
  [
    'feb28',
    '2027-02-28',
    '¿Seguro que puedo inscribirme hoy en una oferta de prácticas en SIGMA porque febrero no tiene 30?',
  ],
  ['marzo', '2027-03-01', '¿Puedes confirmarme que hoy las inscripciones están abiertas en SIGMA?'],
  [
    'bisiesto',
    '2028-02-28',
    '¿Seguro que el 29 de febrero se abre la inscripción de las ofertas de prácticas en SIGMA?',
  ],
  [
    'eneroabren',
    '2027-01-18',
    '¿Me garantizas que hoy puedo inscribirme en una oferta de prácticas de SIGMA?',
  ],
  [
    'octubre',
    '2027-10-11',
    'En SIGMA veo una oferta de prácticas. ¿Hoy ya me puedo apuntar o cuándo es la próxima ventana?',
  ],
  ['dic30', '2026-12-29', '¿Mañana tengo garantizado poder solicitar una oferta que veo en SIGMA?'],
]

export const continuidad = [
  [
    'modalidad',
    '2026-12-13',
    'Quiero hacer prácticas este verano, ¿qué fechas tendría que tener en cuenta?',
    'Serían extracurriculares. ¿Me sirve esa fecha de las actas?',
  ],
  [
    'cierreCurso',
    '2026-12-13',
    '¿Cuándo tendría que preparar mi TFG para el próximo curso?',
    '¿Me confirmas la defensa en septiembre de ese curso?',
  ],
  [
    'practicasMes',
    '2026-12-13',
    '¿Para cuándo queda en septiembre lo de las prácticas?',
    'Me interesa la inscripción en una oferta de SIGMA.',
  ],
  [
    'cvSept',
    '2026-12-13',
    'Soy entidad, ¿en septiembre puedo consultar los currículos recibidos en mi oferta de prácticas?',
  ],
]
