// Contenido público del chat, organizado como el menú. Busca la pregunta o su id.
// • pregunta → botón visible. Las fichas sin pregunta se usan en la conversación.
// • id → regla que reconoce la consulta. Si se repite, reutiliza la primera respuesta.
// • fuentes → claves de knowledge.js. sugerencias → botones de continuación.
// • Solo pregunta → cálculo, ejemplo o plantilla que se resuelve al consultar.
// prettier-ignore
export const temas = [
  // #region Primeros pasos
  {
    titulo: 'Primeros pasos',
    claves: 'proyecto contacto inscripcion participar universidad asociaciones ong',
    entradas: [
      {
        pregunta: '¿Qué es SocialFECEM?',
        id: 'proyecto', fuentes: 'reglamento equipo',
        respuesta: 'SocialFECEM es un proyecto de Aprendizaje-Servicio (ApS) de la Facultad de Economía y Empresa de la Universidad de Zaragoza. Puedes aplicar lo que estudias a una necesidad real de una entidad social a través de prácticas, TFG, la combinación de ambos o actividades de asignatura.',
        sugerencias: ['¿Cómo puedo participar como estudiante?', 'Prácticas curriculares', 'TFG + prácticas'],
      },
      {
        pregunta: '¿Cómo puedo participar como estudiante?',
        id: 'inscripcion', fuentes: 'participar estudiantes equipo',
        respuesta: 'Como estudiante, puedes participar en un TFG, prácticas, la combinación de ambos o una actividad de aula. Para manifestar tu interés, indica al equipo tu titulación y modalidad de interés. Si el formulario oficial no está habilitado, escribe a socialfecem@unizar.es. Esta demo no registra solicitudes. Para trámites de prácticas, consulta primero a UNIVERSA y busca las ofertas de estudiantes en SIGMA.',
        sugerencias: [
          'Inscripción en SocialFECEM',
          'Prácticas curriculares',
          'TFG + prácticas',
          'Actividades de aula',
        ],
      },
      {
        pregunta: 'Estoy en primero de ADE, ¿puedo participar?',
        id: 'primerCurso', fuentes: 'aula participar docentes',
        respuesta: 'También puedes participar antes del TFG o las prácticas. Pregunta al profesorado si alguna asignatura de tu curso trabaja con una entidad social. Un proyecto de aula puede consistir, por ejemplo, en estudiar hábitos de consumo o evaluar una campaña. Las actividades cambian cada curso.',
      },
      {
        pregunta: '¿Qué entidades han colaborado con SocialFECEM?',
        id: 'colaboradores', fuentes: 'aula tfg equipo',
        respuesta: 'SocialFECEM prioriza entidades del tercer sector, sin ánimo de lucro o con una finalidad social clara. Entre los casos documentados están ECODES, con un TFG sobre el retorno social de una iniciativa de empleo verde, y A Vecinal, con estudios de compra y distribución en el aula. Son ejemplos anteriores. Para confirmar colaboradores actuales, consulta al equipo. Las plazas de prácticas se consultan en UNIVERSA.',
        sugerencias: ['TFG defendidos en 2026', 'Actividades con A Vecinal', '¿Cómo busco prácticas?'],
      },
      {
        pregunta: 'Ya he rellenado el formulario de SocialFECEM, ¿y ahora?',
        id: 'trasFormulario', fuentes: 'participar equipo estudiantes',
        respuesta: 'Si ya has enviado el formulario oficial, conserva la confirmación, si la recibiste. No puedo consultar el estado de tu solicitud ni confirmar una plaza. Para un TFG sigue la elección de línea y acuerda el trabajo con tu tutor. Para prácticas inicia el trámite con UNIVERSA sin dar por hecha la inscripción en una oferta. Si no recibes respuesta, escribe al equipo de SocialFECEM.',
      },
      {
        pregunta: '¿Cómo contacto con SocialFECEM?',
        id: 'contactoGeneral', fuentes: 'reglamento equipo',
        respuesta: 'El correo del equipo de SocialFECEM es socialfecem@unizar.es. Para el encaje de una propuesta puedes indicar la modalidad y la necesidad social que quieres abordar.',
      },
      {
        pregunta: '¿En qué se diferencia el ApS del voluntariado?',
        id: 'apSVsVoluntariado', fuentes: 'aula reglamento',
        respuesta: 'El Aprendizaje-Servicio (ApS) vincula un servicio que responde a una necesidad real de la comunidad con objetivos explícitos de aprendizaje, participación del alumnado y reflexión sobre lo conseguido. Una actividad de voluntariado puede ser el punto de partida. Para integrarla en una asignatura hay que planificar y evaluar también el aprendizaje.',
      },
      {
        pregunta: '¿Puedo participar desde otra facultad?',
        id: 'fueraFacultad', fuentes: 'equipo aula',
        respuesta: 'SocialFECEM tiene su base en la Facultad de Economía y Empresa. Hay colaboraciones de aula con otras titulaciones, pero no puedo confirmar que tu TFG o práctica de otro centro pueda integrarse. Consulta con la coordinación de tu titulación y con el equipo de SocialFECEM indicando modalidad y necesidad de la entidad.',
      },
      {
        pregunta: '¿En qué se diferencian UNIVERSA y SocialFECEM?',
        id: 'ambito', fuentes: 'estudiantes practicas equipo',
        respuesta: 'La gestión de prácticas, autocandidaturas y convenios corresponde a UNIVERSA. SocialFECEM orienta sobre el encaje social, ayuda a concretar la necesidad con la entidad y hace el seguimiento del proyecto. No sustituye el trámite de UNIVERSA. Si ya hay acuerdo, avisa a universa@unizar.es.',
      },
      {
        id: 'compromisoEstudiante', fuentes: 'reglamento equipo',
        respuesta: 'Según el apartado 5 del Reglamento SocialFECEM de la Universidad de Zaragoza, el compromiso del estudiante con el proyecto es de al menos un semestre académico. Debe asistir a la formación ofrecida, cumplir lo acordado y las normas de la entidad, guardar confidencialidad, cuidar el material y completar el cuestionario de evaluación. Si no puede cumplir algo, debe avisar al tutor con la máxima antelación posible.',
      },
      {
        id: 'guia', fuentes: 'equipo participar',
        respuesta: 'La guía del estudiante utilizada para orientar estas respuestas es interna. No dispongo de un enlace público a esa guía. Puedes consultar las opciones de participación o plantear una duda concreta al equipo de SocialFECEM.',
      },
      {
        id: 'estructura', fuentes: 'reglamento docentes',
        respuesta: 'Según el apartado 5 del Reglamento SocialFECEM de la Universidad de Zaragoza, la coordinación dirige el proyecto con un adjunto y dos comités de profesorado. El académico valora y sigue las propuestas. El organizador gestiona la relación con estudiantes, entidades y colaboradores y apoya la difusión. El cargo de coordinación dura un año, renovable por otro.',
      },
      {
        id: 'reglamento', fuentes: 'reglamento',
        respuesta: 'El Reglamento SocialFECEM de la Universidad de Zaragoza (versión 1.0, 26/09/2022) recoge objetivos, servicios, organización, compromisos e indicadores de calidad. Destaca los ODS 4, 5, 8, 16 y 17. Entre los compromisos figuran ofrecer prácticas y líneas de TFG, difundir actividades, crear una red de apoyo e informar y atender al alumnado.',
      },
      {
        id: 'contacto', fuentes: 'reglamento universa equipo',
        respuesta: 'Para información general o consultas sobre el encaje de tu propuesta, escribe a socialfecem@unizar.es. Para prácticas, autocandidaturas y convenios, contacta primero con UNIVERSA en universa@unizar.es.',
      },
      {
        id: 'listaPasos', fuentes: 'participar estudiantes equipo',
        respuesta: 'Antes de empezar, concreta la modalidad, la necesidad real y el resultado esperado con la entidad y el tutor. Confirma plazos y requisitos. Si haces prácticas, tramita primero la documentación con UNIVERSA. Comunica al equipo la vinculación con SocialFECEM.\n\nDurante la actividad mantén el contacto con el tutor y la entidad, respeta los plazos y avisa de incidencias.\n\nAl terminar, comprueba la entrega y la evaluación de tu modalidad. Pregunta al equipo si procede solicitar un certificado de participación.',
      },
      {
        id: 'grados', fuentes: 'participar equipo',
        respuesta: 'El formulario del proyecto incluye ADE, DADE, Economía, Finanzas y Contabilidad (FICO), Marketing e Investigación de Mercados (MIM) e International Business. Hay formas de participar durante el grado, también antes del TFG. Esa lista de titulaciones no garantiza plaza ni sustituye los requisitos académicos de cada modalidad.',
        sugerencias: ['Asignaturas de ejemplo', 'Requisitos para hacer prácticas', 'Cómo hacer un TFG'],
      },
      {
        id: 'formulario', fuentes: 'participar equipo estudiantes',
        respuesta: 'La inscripción en SocialFECEM comunica tu interés por TFG, prácticas, ambos u otra propuesta. No sustituye la matrícula de la asignatura ni la solicitud de prácticas en UNIVERSA. La demo no registra inscripciones. Si el formulario oficial no está activo o falla, indica tu modalidad y titulación al equipo en socialfecem@unizar.es.',
        sugerencias: ['¿Cómo elijo la línea de TFG?', '¿Cómo busco prácticas?', 'Checklist de participación'],
      },
      {
        id: 'respuestas', fuentes: 'equipo reglamento',
        respuesta: 'No tengo un plazo de respuesta garantizado. El 95 % del indicador CC6 es un objetivo semestral de solicitudes atendidas, no un tiempo de espera ni un resultado medido. Si hay una fecha límite para tu trámite, contacta directamente con el organismo responsable.',
      },
      {
        id: 'consultarDatos', fuentes: 'estudiantes practicas',
        respuesta: 'No puedo consultar tu expediente, el estado personal de una candidatura ni confirmar una admisión. Revisa tu solicitud en SIGMA y consulta con UNIVERSA si se trata de prácticas. Para matrícula o expediente académico acude a Secretaría. No compartas identificadores ni documentos personales en el chat.',
      },
      {
        id: 'sinTramite', fuentes: 'estudiantes practicas',
        respuesta: 'No puedo enviar correos, inscribirte, matricularte ni tramitar solicitudes. Para prácticas contacta con UNIVERSA en universa@unizar.es. Si son curriculares, la matrícula se gestiona con la Facultad. Puedo indicarte los pasos para hacerlo tú.',
      },
      {
        id: 'limites', fuentes: 'reglamento equipo',
        respuesta: 'Soy el asistente de la guía local de SocialFECEM. Selecciono respuestas preparadas a partir de material revisado el 12 de diciembre de 2026. Puedo equivocarme al interpretar una pregunta. En la web estática funciono en tu navegador. No consulto tu expediente, plazas ni cambios de última hora. Revisa los enlaces oficiales antes de realizar un trámite. No incluyas datos personales en el chat.',
      },
      {
        id: 'aclararCreditos', fuentes: 'estudiantes proceso tfgCentro',
        respuesta: '¿Preguntas por el mínimo para matricularte en prácticas curriculares, los créditos superados para las extracurriculares o los que pueden quedar pendientes al defender el TFG? Son requisitos distintos.',
        sugerencias: [
          'Requisitos de curriculares',
          'Requisitos de extracurriculares',
          'Créditos pendientes para defender el TFG',
        ],
      },
      {
        id: 'aclararTiempo', fuentes: '',
        respuesta: '¿Te refieres a las horas de prácticas curriculares, a las extracurriculares o a los meses de una estancia de TFG? Cada modalidad tiene su propio límite.',
        sugerencias: [
          'Horas de prácticas curriculares',
          'Horas de extracurriculares',
          'Duración de estancia de TFG',
        ],
      },
      {
        id: 'aclararCalendario', fuentes: '',
        respuesta: '¿Quieres inscribirte en una oferta de prácticas, matricular la asignatura, elegir tema de TFG o participar en SocialFECEM?',
        sugerencias: [
          'Plazos de ofertas en SIGMA',
          'Matrícula de prácticas',
          'Elegir línea de TFG',
          'Inscripción en SocialFECEM',
        ],
      },
      {
        id: 'aclararTema', fuentes: 'equipo',
        respuesta: 'Puedo orientarte sobre SocialFECEM. No tengo una respuesta verificada para esa consulta. Puedes elegir una opción o reformular la duda indicando qué trámite quieres hacer.',
        sugerencias: ['Soy estudiante', 'Soy una persona titulada', 'Soy entidad', 'Soy docente'],
      },
      {
        id: 'telefonoProyecto', fuentes: 'reglamento equipo',
        respuesta: 'No tengo verificado un teléfono de contacto del proyecto. Puedes escribir a socialfecem@unizar.es.',
      },
      {
        id: 'contactoDoble', fuentes: 'estudiantes universa reglamento equipo',
        respuesta: 'Para gestiones de prácticas escribe a universa@unizar.es. Para el encaje de la actividad en SocialFECEM, contacta con socialfecem@unizar.es.',
      },
      {
        id: 'plazaFormulario', fuentes: 'participar estudiantes equipo',
        respuesta: 'No hay una plaza garantizada por enviar un formulario. El equipo debe comprobar el encaje de la propuesta. Para prácticas consulta la oferta y el procedimiento de selección de UNIVERSA.',
      },
    ],
  },
  // #endregion

  // #region Prácticas y requisitos
  {
    titulo: 'Prácticas y requisitos',
    claves: 'grado plan asignatura sueldo ade mim fico economia dade ects',
    entradas: [
      {
        pregunta: '¿Cuántos créditos necesito para hacer prácticas?',
        id: 'modalidades', fuentes: 'estudiantes proceso facultad',
        respuesta: 'En grado, UNIVERSA pide para las extracurriculares 90 créditos superados, matrícula vigente y no haber solicitado el título. Son voluntarias. Para las curriculares necesitas matricularte en la asignatura. El resumen de la Facultad cita 120 ECTS superados y plazas limitadas. Revisa el plan de cada grado y las condiciones del curso con la Facultad. El número de créditos por sí solo no asegura plaza.',
        sugerencias: ['Prácticas curriculares', 'Extracurriculares', '¿Dónde se ven las ofertas?'],
      },
      {
        pregunta: 'Estoy en segundo, ¿puedo hacer prácticas curriculares?',
        id: 'matriculaCurriculares', fuentes: 'proceso normativa estudiantes',
        respuesta: 'Para la matrícula de prácticas curriculares de grado, el resumen de la Facultad de Economía y Empresa indica 120 ECTS superados. Comprueba los requisitos de tu titulación y curso con la Facultad y UNIVERSA antes de matricularte. El artículo 7 de la normativa de prácticas de la Facultad remite al mínimo que apruebe la Junta de Facultad. El requisito de 90 créditos de UNIVERSA se refiere a las extracurriculares de grado.',
        sugerencias: [
          'Plazo de matrícula de prácticas',
          'Horas de prácticas curriculares',
          '¿Dónde busco prácticas?',
        ],
      },
      {
        pregunta: '¿Qué diferencia hay entre curriculares y extracurriculares?',
        id: 'modalidades',
      },
      {
        pregunta: '¿Cómo calculo las horas presenciales de prácticas curriculares?',
        id: 'equivalencia', fuentes: 'normativa proceso',
        respuesta: 'En las prácticas curriculares de grado de la Facultad cada ECTS representa 20 horas presenciales en la entidad y 5 de trabajo autónomo. El artículo 5 contempla asignaturas de 5 a 12 ECTS. Comprueba los créditos de tu asignatura en el plan de estudios. Para una combinación de asignaturas o un número de créditos fuera de ese intervalo, consulta con la Facultad antes de calcularlo.',
      },
      {
        pregunta: '¿Puedo hacer prácticas en verano?',
        id: 'verano', fuentes: 'proceso normativa estudiantes',
        respuesta: 'Puedes hacer prácticas en verano. Para las curriculares, la Facultad contempla de septiembre a agosto dentro del curso de matrícula. Coordina el final con tu tutor y revisa el plazo de evaluación. Según el artículo 13, la Universidad puede autorizar un plazo extraordinario de evaluación para las prácticas de verano terminadas antes del cierre del curso. Para otras modalidades, confirma las fechas con UNIVERSA.',
      },
      {
        pregunta: '¿Son remuneradas las prácticas?',
        id: 'pago', fuentes: 'estudiantes entidades',
        respuesta: 'Según la guía de estudiantes del proyecto, muchas prácticas con entidades sin ánimo de lucro no son remuneradas. En las prácticas de estudiante, tanto curriculares como extracurriculares, la entidad puede ofrecer una bolsa o ayuda. Revisa la oferta en UNIVERSA y confirma la cantidad y las condiciones con la entidad antes de aceptar. Las ayudas de programas para titulados se consultan por separado.',
        sugerencias: [
          '¿Quién cotiza en prácticas?',
          'Condiciones de la oferta de prácticas',
          '¿Qué es el NUSS?',
        ],
      },
      {
        pregunta: '¿Las prácticas son obligatorias en mi grado?',
        id: 'optativas', fuentes: 'normativa facultad estudiantes',
        respuesta: 'Las prácticas extracurriculares son voluntarias y en la Facultad no dan créditos. El artículo 5 de la normativa de prácticas de grado de FECEM describe asignaturas optativas de prácticas curriculares. Si te matriculas, debes cumplir los requisitos y la evaluación. Comprueba tu plan concreto, especialmente en DADE, máster u otro centro.',
        sugerencias: ['¿Cómo se evalúan las prácticas?', '¿Cuándo me matriculo en prácticas?'],
      },
      {
        pregunta: '¿Me pueden reconocer las extracurriculares como asignatura?',
        id: 'reconocer', fuentes: 'facultad reconocimientos estudiantes',
        respuesta: 'En FECEM las prácticas extracurriculares no dan lugar a reconocimiento de créditos, aunque duren lo mismo que una asignatura de prácticas. Para que una práctica sea curricular, comprueba antes la matrícula, la formalización y la evaluación correspondientes. Para reconocer estudios previos o experiencia profesional, consulta el procedimiento aplicable con Secretaría. No puedo confirmar una convalidación individual.',
      },
      {
        pregunta: '¿Qué requisitos hay para las prácticas de máster?',
        id: 'master', fuentes: 'estudiantes practicas',
        respuesta: 'Para un máster universitario, UNIVERSA indica que debes estar matriculado en el curso vigente y no haber solicitado el título. El umbral de 90 créditos para prácticas extracurriculares se refiere a grado. Comprueba los requisitos propios del máster con su coordinación y con UNIVERSA antes de aceptar una oferta.',
      },
      {
        id: 'compararModalidades', fuentes: 'estudiantes facultad',
        respuesta: 'Las prácticas curriculares forman parte del plan de estudios y requieren la matrícula de la asignatura. Su duración y créditos dependen del grado. Las extracurriculares son voluntarias, duran entre 100 y 500 horas por curso y no dan créditos en esta Facultad. En grado, UNIVERSA exige 90 créditos superados, matrícula vigente y no haber solicitado el título para las extracurriculares. Ambas se tramitan con UNIVERSA. Si buscas ofertas, entra en SIGMA. Si se combinan con un TFG, deben cumplirse también los requisitos del TFG.',
      },
      {
        id: 'aprendizajePracticas', fuentes: 'reglamento estudiantes',
        respuesta: 'Las prácticas SocialFECEM aplican el Aprendizaje-Servicio a una necesidad real de una entidad con fines sociales. Además de los conocimientos del grado se trabajan la responsabilidad social, la comunicación profesional, el trabajo en equipo y la autonomía. Se tramitan a través de UNIVERSA y se identifican ante el equipo de SocialFECEM para su seguimiento.',
      },
      {
        id: 'suplemento', fuentes: 'set facultad',
        respuesta: 'Puedes solicitar que las prácticas extracurriculares realizadas a través de UNIVERSA se incorporen al Suplemento Europeo al Título (SET). La Facultad de Economía y Empresa indica que estas prácticas no dan créditos. Confirma el procedimiento con la secretaría del centro.',
      },
      {
        id: 'extra', fuentes: 'estudiantes facultad',
        respuesta: 'Las prácticas extracurriculares son voluntarias y no dan créditos. En grado, UNIVERSA pide 90 créditos superados, matrícula vigente y no haber solicitado el título. Duran entre 100 y 500 horas por curso académico. UNIVERSA indica también un máximo de 500 en la misma entidad. Consulta las ofertas e inscríbete en SIGMA desde UNIVERSA. Confirma la tutoría y tramita el Anexo I antes de empezar.',
        sugerencias: ['¿Cuentan para créditos?', '¿Puedo elegir tutor de prácticas extracurriculares?'],
      },
      {
        id: 'acceso', fuentes: 'estudiantes facultad',
        respuesta: 'SocialFECEM no se limita a cuarto. Hay opciones en ADE, DADE, Economía, FICO, MIM e International Business. Las prácticas curriculares dependen del plan de cada grado. Confirma el curso y los requisitos con la Facultad y UNIVERSA. Para extracurriculares de grado, UNIVERSA indica 90 créditos superados, matrícula vigente y no haber solicitado el título. También puedes participar en actividades de aula.',
        sugerencias: ['Requisitos de curriculares', 'Requisitos de extracurriculares'],
      },
      {
        id: 'comprobarMatricula', fuentes: 'estudiantes normativa proceso',
        respuesta: 'Para prácticas de estudiante, UNIVERSA exige matrícula vigente en la Universidad y no haber solicitado el título. En grado, las extracurriculares requieren 90 créditos superados. Si son curriculares, comprueba cuándo las prevé tu plan y la matrícula de la asignatura con la Facultad. Su resumen indica 120 ECTS superados y plazas limitadas. Para máster confirma las condiciones de tu programa.',
        sugerencias: ['Requisitos de curriculares', 'Requisitos de extracurriculares', 'Prácticas de máster'],
      },
      {
        id: 'orientacionEdad', fuentes: 'estudiantes titulados',
        respuesta: 'La edad por sí sola no me permite saber qué requisitos te corresponden. Si sigues estudiando, revisa la matrícula y las condiciones de tu modalidad. Las prácticas para personas tituladas se organizan por programas con criterios propios de edad, formación y experiencia. ¿Qué vía te interesa?',
        sugerencias: ['Prácticas de estudiante', 'Plan de Formación del INAEM', 'Plan Enlazar', 'Arraigo'],
      },
      {
        id: 'diferenciar', fuentes: 'estudiantes facultad proceso',
        respuesta: 'Inscribirte en una oferta de SIGMA sirve para optar a una plaza en la entidad. Matricularte en la asignatura de prácticas curriculares es un trámite académico distinto con la Facultad. Ninguno sustituye al otro. Para consultar ofertas entra en «Prácticas de estudiante» de UNIVERSA. Para la asignatura comprueba los requisitos y el calendario de matrícula de tu grado.',
      },
      {
        id: 'matricula', fuentes: 'proceso normativa facultad',
        respuesta: 'Para la asignatura de prácticas curriculares, la Facultad indica automatrícula en los plazos oficiales de julio y enero, con plazas limitadas por orden de matrícula. Comprueba el calendario de tu curso y la asignatura concreta. Su resumen cita 120 ECTS superados. Los artículos 7 y 8 remiten al mínimo fijado por la Junta de Facultad y al periodo oficial. La matrícula no reserva una práctica en una entidad.',
      },
      {
        id: 'masterEstudiante', fuentes: 'estudiantes titulados practicas',
        respuesta: 'Si haces las prácticas en el marco de tu máster universitario, consulta la vía de estudiante. UNIVERSA exige matrícula vigente y no haber solicitado el título correspondiente. Tener un grado previo no te convierte automáticamente en candidata o candidato de un programa para titulados. Para prácticas vinculadas a ese grado ya finalizado, confirma con UNIVERSA si cumples las condiciones del programa y si es compatible con el máster.',
      },
    ],
  },
  // #endregion

  // #region Buscar prácticas y solicitar una oferta
  {
    titulo: 'Buscar prácticas y solicitar una oferta',
    claves: 'autocandidatura fechas empleo universa curriculum solicitud plazos',
    entradas: [
      {
        pregunta: 'Busco prácticas y no tengo empresa. ¿Por dónde empiezo?',
        id: 'practicas', fuentes: 'estudiantes facultad',
        respuesta: 'Para hacer prácticas en una entidad social, empieza por UNIVERSA. Si aún no tienes entidad, abre «Prácticas de estudiante» y pulsa «Entrar en SIGMA» para consultar ofertas e inscribirte. En las curriculares, revisa los requisitos y la matrícula de tu grado. Tras la selección, confirma la tutoría, formaliza el Anexo I antes de empezar e indica la vinculación con SocialFECEM.',
        sugerencias: ['Plazos de ofertas en SIGMA', 'Ya tengo entidad para prácticas', '¿Cómo subo el CV?'],
      },
      {
        pregunta: 'Ya tengo una entidad para las prácticas. ¿Qué hago?',
        id: 'autocandidatura', fuentes: 'estudiantes entidades',
        respuesta: 'Si ya has acordado unas prácticas, notifica la autocandidatura a UNIVERSA. Normalmente es la entidad quien solicita la práctica en su portal y UNIVERSA comprueba el convenio y gestiona la formalización. Hay procedimientos especiales, por ejemplo en algunas administraciones. Para un TFG sin prácticas, habla con tu tutor y con el equipo SocialFECEM.',
        sugerencias: [
          'Registro del Anexo I',
          '¿Cómo elijo tutor de prácticas?',
          '¿Puedo empezar sin firmar?',
        ],
      },
      {
        pregunta: '¿Qué días me inscribo en ofertas de SIGMA?',
        id: 'plazos', fuentes: 'estudiantes estudianteCV',
        respuesta: 'En SIGMA puedes ver las ofertas de prácticas en cualquier momento. UNIVERSA indica como periodos de inscripción del 15 al 20 y del 30 al 5 de cada mes. El manual los presenta como orientativos. Fuera de plazo desaparece el signo «+». Consulta la convocatoria en SIGMA, especialmente en febrero o si cambian las fechas. No deduzcas una fecha alternativa por tu cuenta.',
        sugerencias: [
          'No me aparecen ofertas en SIGMA',
          'Cómo adjuntar el CV',
          '¿Qué significa preseleccionado?',
        ],
      },
      {
        pregunta: 'No me aparecen las ofertas en SIGMA, ¿qué filtros pongo?',
        id: 'filtros', fuentes: 'estudiantes estudianteCV',
        respuesta: 'En «Entrar en SIGMA» de UNIVERSA, elige «Inscripción alumno». El manual del curso 2026-27 indica tipo de asignatura 17 (Prácticas externas), año académico 26/27 y convocatoria 295 de ofertas publicadas. Deja el resto de filtros sin marcar y pulsa «Aceptar». Para otro curso comprueba su manual. Puedes ver ofertas aunque aún no puedas inscribirte.',
      },
      {
        pregunta: '¿Tengo que subir el CV y una carta de presentación?',
        id: 'curriculo', fuentes: 'estudiantes estudianteCV',
        respuesta: 'En SIGMA, añade las ofertas con «+» dentro del plazo y confirma la selección. El manual de UNIVERSA para 2026-27 indica que en la pantalla de CV y carta de presentación subas solo el CV. Sigue las instrucciones de esa convocatoria. No compartas el currículum ni datos personales en este chat.',
      },
      {
        pregunta: '¿Qué significa «preseleccionado» en una oferta?',
        id: 'preseleccion', fuentes: 'estudianteCV estudiantes',
        respuesta: '«Preseleccionado» significa que la entidad ha recibido tu CV para valorarlo. No garantiza entrevista ni incorporación. Si llegáis a un acuerdo, confirma fechas, horario y horas totales, avisa a UNIVERSA y completa el Anexo I antes de empezar.',
      },
      {
        pregunta: '¿Me puedo inscribir en varias ofertas de prácticas?',
        id: 'variasOfertas', fuentes: 'estudiantes estudianteCV',
        respuesta: 'El manual de inscripción de UNIVERSA contempla solicitar varias ofertas en SIGMA. Durante el plazo selecciona con «+» las que te interesen, revisa el listado y pulsa «Aceptar». Sigue los pasos de la convocatoria y adjunta el CV. No tengo verificado un número máximo de solicitudes. Consulta las limitaciones que aparezcan en tu convocatoria. La inscripción no garantiza selección.',
      },
      {
        pregunta: '¿Qué quiere decir «no asignado» en SIGMA?',
        id: 'noAsignado', fuentes: 'estudianteCV estudiantes',
        respuesta: 'En la leyenda de SIGMA del manual 2026-27, «No asignado» indica que tu candidatura no se ha enviado a la empresa. Es distinto de «Preseleccionado», cuando ya han recibido el CV. Si el estado no concuerda con lo que has hecho, compruébalo con UNIVERSA.',
      },
      {
        pregunta: '¿Qué hago si me han descartado en una oferta?',
        id: 'descartado', fuentes: 'estudianteCV estudiantes',
        respuesta: 'El manual del estudiante distingue «Descartado» de «No asignado». Si no te seleccionan, podrás inscribirte en otras ofertas cuando se abra el siguiente plazo. Si SIGMA no te lo permite, contacta con UNIVERSA.',
      },
      {
        id: 'calendarioOfertas', fuentes: 'estudiantes',
        respuesta: 'Puedes consultar las ofertas de prácticas de estudiantes en SIGMA en cualquier momento. Según el apartado Inscripción de UNIVERSA, puedes apuntarte del 15 al 20 y del 30 al 5 de cada mes. Comprueba los plazos vigentes en «Prácticas de estudiante». Estos periodos son para inscribirte en ofertas, no para matricularte en la asignatura ni para solicitar un TFG.',
      },
      {
        id: 'plazas', fuentes: 'estudiantes equipo',
        respuesta: 'No hay un cupo fijo anual. Las plazas dependen del curso y de las entidades colaboradoras. No dispongo de vacantes ni plazos en tiempo real. Para prácticas consulta SIGMA desde la página de estudiantes de UNIVERSA. Para líneas de TFG pregunta al equipo SocialFECEM.',
      },
      {
        id: 'dosPlazos', fuentes: 'estudiantes facultad proceso',
        respuesta: 'Para una oferta de prácticas en SIGMA, UNIVERSA permite consultar en cualquier momento e inscribirse del 15 al 20 y del 30 al 5 de cada mes. Para matricular la asignatura de prácticas curriculares, el resumen de la Facultad indica automatrícula en los plazos oficiales de julio y enero. Comprueba el calendario vigente y la disponibilidad. La matrícula no asegura una oferta.',
        sugerencias: [
          'Plazo de matrícula de prácticas',
          '¿Cómo subo el CV?',
          'Ya tengo entidad para prácticas',
        ],
      },
      {
        id: 'apuntarCurriculares', fuentes: 'proceso estudiantes estudianteCV',
        respuesta: 'Para las curriculares, primero comprueba los requisitos y la matrícula de la asignatura con la Facultad. Después, para optar a una oferta, entra en SIGMA desde UNIVERSA. En «Inscripción alumno» añade la oferta con «+» y confirma con tu CV dentro de plazo. Si ya tienes una entidad, consulta la autocandidatura. Avisa al equipo del proyecto para identificar la participación en SocialFECEM.',
        sugerencias: [
          'Plazos de ofertas en SIGMA',
          'Plazo de matrícula de prácticas',
          'Ya tengo entidad para prácticas',
        ],
      },
      {
        id: 'otroCursoPracticas', fuentes: 'estudiantes facultad',
        respuesta: 'No tengo verificados los requisitos, el calendario o los códigos de prácticas de ese curso. Para la matrícula consulta el plan de estudios y la información de la Facultad del año correspondiente. Para ofertas o autocandidaturas utiliza la página de prácticas de estudiante de UNIVERSA. No apliques automáticamente las fechas ni los filtros de otro curso.',
      },
      {
        id: 'preguntaAlumno', fuentes: 'estudiantes estudianteCV participar',
        respuesta: 'Si buscas una oferta de prácticas como estudiante, entra en SIGMA desde UNIVERSA y elige «Inscripción alumno». Si buscas el formulario de participación en SocialFECEM, utiliza la página oficial del proyecto. Se tramitan por separado.',
        sugerencias: ['Plazos de inscripción en SIGMA', 'Inscripción en SocialFECEM'],
      },
      {
        id: 'dosVias', fuentes: 'estudiantes entidades',
        respuesta: 'Si buscas una oferta, entra en SIGMA desde UNIVERSA e inscríbete dentro del plazo. Si ya tienes una entidad que te ha aceptado, comunica la autocandidatura a UNIVERSA. Normalmente la entidad solicita la práctica por su portal. En ambos casos hay que comprobar el convenio, la tutoría y las condiciones, y formalizar el Anexo I antes de empezar.',
        sugerencias: ['Plazos de ofertas en SIGMA', 'Ya tengo entidad para prácticas'],
      },
    ],
  },
  // #endregion

  // #region Antes y durante las prácticas
  {
    titulo: 'Antes y durante las prácticas',
    claves: 'seguridad social documento formalizacion incidencias seguro renuncia solicit@',
    entradas: [
      {
        pregunta: '¿Quién firma el convenio de prácticas?',
        id: 'firmaConvenio', fuentes: 'entidades modelos estudiantes',
        respuesta: 'El convenio de cooperación educativa se firma entre la entidad y la Universidad de Zaragoza a través de sus representantes. Si ya existe, pedid a UNIVERSA que confirme la vigencia. El Anexo I concreta la práctica individual, el lugar, la duración y el proyecto formativo. El estudiante recibe el anexo de UNIVERSA y debe tramitar las firmas indicadas y registrarlo antes de incorporarse.',
        sugerencias: ['Registro del Anexo I', '¿Cuándo caduca el convenio?'],
      },
      {
        pregunta: '¿Dónde registro el Anexo I?',
        id: 'registro', fuentes: 'estudiantes anexo',
        respuesta: 'UNIVERSA te envía el Anexo I. El manual de registro menciona la firma del estudiante y la del tutor de la entidad si este no tiene firma electrónica. Sigue las instrucciones que acompañan a tu anexo. En SOLICIT@ inicia una solicitud de aportación de documentación para prácticas de UNIVERSA, adjunta el PDF firmado, pulsa «Presentar», revisa y selecciona «Firmar y enviar». Adjuntar el PDF no completa el registro. Guarda el justificante y comprueba todo antes de incorporarte.',
        sugerencias: [
          'Cambio de condiciones de prácticas',
          'Cuestionario de estudiante',
          '¿Qué hago si no puedo empezar las prácticas?',
        ],
      },
      {
        pregunta: '¿Dónde compruebo si la Universidad tiene mi NUSS?',
        id: 'nuss', fuentes: 'nuss estudiantes',
        respuesta: 'Para prácticas académicas externas, incluso sin remuneración, la Universidad necesita tu NUSS. Comprueba si consta en IDENTIDAD → Datos personales → Otros datos. Puedes autorizar su consulta en la matrícula o en «Autorizaciones» de IDENTIDAD. Si no autorizas la consulta, presenta por Registro Electrónico un escrito a UNIVERSA con el informe de acreditación del NUSS. No escribas tu número en el chat.',
      },
      {
        pregunta: '¿Puedo elegir tutor de prácticas?',
        id: 'asignacionTutor', fuentes: 'normativa facultad',
        respuesta: 'En las prácticas curriculares, la guía docente remite a UNIVERSA. Según el artículo 10 de la normativa de grado de la Facultad de Economía y Empresa, la Facultad y UNIVERSA asignan conjuntamente el tutor académico tras la matrícula. En las extracurriculares, consulta el listado de tutores del curso. Si un docente acepta, puedes comunicar tu preferencia a UNIVERSA, que debe confirmarla. Pedir orientación no garantiza la asignación.',
      },
      {
        pregunta: 'Me han cambiado el horario de prácticas. ¿A quién aviso?',
        id: 'cambio', fuentes: 'estudiantes practicas entidades',
        respuesta: 'Si cambian las fechas, el horario, el tutor de la entidad u otras condiciones pactadas en el Anexo I, comunícalo a universa@unizar.es. Avisa al tutor académico y a la entidad. Espera las instrucciones de UNIVERSA antes de aplicar el cambio.',
      },
      {
        pregunta: '¿Cómo comunico una baja anticipada de mis prácticas?',
        id: 'baja', fuentes: 'estudiantes practicas',
        respuesta: 'Si dejas las prácticas antes de la fecha prevista, cumplimenta la baja anticipada disponible en «Durante la práctica» en la web de UNIVERSA y envíala a universa@unizar.es. Si no vas a comenzar o cambian las condiciones del Anexo I, avisa por correo a esa misma dirección.',
      },
      {
        pregunta: '¿Puedo empezar mientras se tramita el Anexo I?',
        id: 'pendiente', fuentes: 'estudiantes entidades',
        respuesta: 'No empieces ni cuentes horas mientras la práctica esté pendiente de formalización. Antes de incorporarte, confirma con UNIVERSA el convenio, el Anexo I firmado y registrado y la fecha de inicio autorizada. Si el inicio está próximo, avisa hoy a la entidad y a UNIVERSA.',
      },
      {
        pregunta: '¿Quién cotiza si las prácticas no son remuneradas?',
        id: 'cotizar', fuentes: 'modelos entidades cce1 cce2',
        respuesta: 'En prácticas remuneradas, la entidad pagadora se ocupa del alta según UNIVERSA. Si son no remuneradas, consulta la cláusula séptima del convenio firmado. En el modelo 1 asume las obligaciones de Seguridad Social la entidad y en el modelo 2 las asume la Universidad de Zaragoza. Confirma el modelo con UNIVERSA. La cotización y el seguro de accidentes son cuestiones distintas.',
      },
      {
        pregunta: '¿Qué hago si las tareas son distintas a las de mis prácticas?',
        id: 'incidencia', fuentes: 'normativa estudiantes practicas',
        respuesta: 'Si no puedes cumplir lo acordado o las tareas no coinciden con el proyecto formativo, avisa al tutor académico cuanto antes. Explica la incidencia a la entidad y a UNIVERSA. Si afecta al Anexo I, escríbele a universa@unizar.es antes de cambiar las condiciones. Evita incluir datos de terceros en el chat.',
      },
      {
        id: 'formalizar', fuentes: 'estudiantes facultad',
        respuesta: 'Antes de empezar las prácticas, comprueba con UNIVERSA el convenio y las tutorías. UNIVERSA te enviará el Anexo I por correo. Debes firmarlo y registrarlo siguiendo sus instrucciones. Identifica la actividad como SocialFECEM e informa al equipo para el seguimiento.',
      },
      {
        id: 'sinRegistro', fuentes: 'estudiantes anexo entidades',
        respuesta: 'Aunque la entidad te haya elegido, espera la formalización de UNIVERSA y la fecha autorizada. Si el convenio todavía no está firmado o falta el Anexo I, no empieces. Pide a UNIVERSA que confirme el estado del trámite y acuerda una nueva fecha con la entidad si es necesario.',
      },
      {
        id: 'condicionesHorario', fuentes: 'estudianteCV normativa estudiantes',
        respuesta: 'No hay un horario único para todas las prácticas. Las fechas y el horario que aparecen en las ofertas de SIGMA son orientativos. Concreta con la entidad los días, el horario y las horas totales antes de tramitar el Anexo I con UNIVERSA. En curriculares debes compatibilizar las prácticas con las clases.',
      },
      {
        id: 'condiciones', fuentes: 'estudianteCV estudiantes',
        respuesta: 'Las fechas, el horario y la beca que veas en la oferta son orientativos. Si te seleccionan, confirma con la entidad las condiciones finales, incluidas las horas totales y la ayuda, si la hay. Comunica el acuerdo a UNIVERSA para preparar el Anexo I antes de empezar.',
      },
      {
        id: 'trasEntrevista', fuentes: 'estudiantes estudianteCV entidades',
        respuesta: 'Si la entidad te selecciona y aceptas, confirmad las fechas, el horario, las horas totales y la ayuda, si procede. Avisa a tu contacto de UNIVERSA para preparar los anexos. La entidad debe comunicar los datos con al menos una semana de antelación. Antes de empezar, comprueba el convenio y la tutoría y firma y registra el Anexo I.',
      },
      {
        id: 'renuncia', fuentes: 'normativa estudiantes',
        respuesta: 'El artículo 13.4 de la normativa de grado de la Facultad prevé «No presentado» en ambas convocatorias si estás matriculado en la asignatura y renuncias sin justificación a la propuesta de prácticas de UNIVERSA. No se aplica automáticamente a cualquier incidencia. Comunica la situación a la Facultad, a tu tutor y a UNIVERSA antes de decidir.',
      },
      {
        id: 'relacionLaboral', fuentes: 'entidades modelos',
        respuesta: 'Las prácticas académicas son formativas y no implican por sí mismas una relación laboral ni un compromiso de contratación. La entidad puede prever una beca o ayuda al estudio. Revisa las condiciones concretas con UNIVERSA en el Anexo I antes de incorporarte.',
      },
    ],
  },
  // #endregion

  // #region Evaluación y certificados
  {
    titulo: 'Evaluación y certificados',
    claves: 'informe nota seguimiento hace constar sigma acta',
    entradas: [
      {
        pregunta: '¿Cuántas reuniones hay en prácticas curriculares?',
        id: 'reunionesPractica', fuentes: 'tutores normativa',
        respuesta: 'En las prácticas curriculares hay un mínimo de tres reuniones. El resumen para tutores orienta sobre el calendario. La inicial se sitúa en la primera o segunda semana. En la intermedia, a mitad de la práctica, se entrega el informe de seguimiento. En la final, en el mes posterior a la finalización, se presenta y defiende la memoria. Acordad las fechas respetando los plazos de evaluación de la Facultad.',
      },
      {
        pregunta: '¿Qué incluyo en la memoria de prácticas?',
        id: 'guionMemoria', fuentes: 'guion normativa',
        respuesta: 'El guion de la Facultad propone portada, introducción (1 a 3 páginas), desarrollo (5 a 8) y conclusiones (2 a 3). En la portada identifica entidad, estudiante, tutores, fechas y horas. Explica las tareas, la formación recibida y los aprendizajes. Acuerda el formato con tu tutor y protege la información confidencial. El artículo 12 exige entre 10 y 15 folios en total y una exposición de hasta 15 minutos.',
      },
      {
        pregunta: 'Como estudiante, ¿dónde hago el cuestionario final de prácticas?',
        id: 'encuestaAlumno', fuentes: 'estudiantes cuestionario',
        respuesta: 'Al terminar, abre en SIGMA el espacio del alumno y tu práctica asignada. Completa el informe. Pulsa «Finalizar» y acepta para pasar al cuestionario. Avanza con «Siguiente» y comprueba las preguntas obligatorias marcadas con asterisco. Al pulsar «Finalizar» por última vez vas a enviar las respuestas y ya no podrás modificarlas. Si hubo un error, consulta a UNIVERSA. Tienes el manual en «Documentos».',
      },
      {
        pregunta: '¿Cuánto pesa la memoria en la nota de prácticas?',
        id: 'ponderacion', fuentes: 'evaluarTutor normativa facultad',
        respuesta: 'El impreso de evaluación de prácticas curriculares de la Facultad suma hasta 10 puntos. Asigna hasta 5 a competencias (teniendo en cuenta el informe de la entidad), 1 al informe intermedio, 3 a la memoria y 1 a la defensa. El artículo 12 incluye también las reuniones de seguimiento. No extrapoles porcentajes de otras escuelas. Confirma los criterios en la guía docente de tu asignatura y con tu tutor.',
      },
      {
        pregunta: '¿Cómo justifico que terminé unas prácticas extracurriculares?',
        id: 'justificante', fuentes: 'documento estudiantes',
        respuesta: 'Para acreditar una práctica extracurricular gestionada por UNIVERSA, solicita el «Hace constar» en el formulario de documento acreditativo. Debes haber entregado el anexo firmado y estar completados los cuestionarios del estudiante y del tutor de la entidad. Para una curricular no se expide ese «Hace constar» de estudiante porque figura en el expediente.',
      },
      {
        pregunta: '¿Cómo pido el certificado de participación en SocialFECEM?',
        id: 'certificado', fuentes: 'equipo estudiantes',
        respuesta: 'Indica al equipo desde el inicio que la actividad es SocialFECEM para identificarla y facilitar su seguimiento. Mantén el contacto con la entidad y el tutor, comunica incidencias y completa la evaluación. Puedes consultar al equipo si corresponde solicitar un certificado adicional de participación. El reconocimiento no es automático.',
      },
      {
        pregunta: '¿Cómo subo la memoria de prácticas?',
        id: 'subirMemoria', fuentes: 'estudiantes cuestionario tfepe',
        respuesta: 'Según el manual de evaluación del estudiante de UNIVERSA, en SIGMA puedes adjuntar la memoria en el espacio del alumno, dentro de la práctica asignada, y avisar al tutor académico. El manual también contempla enviársela por correo. Sigue las instrucciones de tu tutor y Facultad. Entregar la memoria y completar el cuestionario son pasos distintos.',
      },
      {
        pregunta: '¿Puedo incluir datos de usuarios en la memoria de prácticas?',
        id: 'confidencialidad', fuentes: 'reglamento guion equipo',
        respuesta: 'Respeta la confidencialidad de la entidad y el secreto profesional. No copies en la memoria listados identificativos, documentos internos ni información reservada sin autorización. Acuerda con la entidad y el tutor qué se puede utilizar. Trabaja con datos agregados o debidamente anonimizados y revisa los anexos antes de entregar o publicar el trabajo.',
      },
      {
        pregunta: '¿El certificado de SocialFECEM es lo mismo que el Hace Constar?',
        id: 'justificantes', fuentes: 'documento equipo',
        respuesta: 'Son documentos distintos. Para el certificado de participación en SocialFECEM, consulta al equipo del proyecto y explica la actividad realizada. No se concede automáticamente. Para el documento acreditativo de una práctica extracurricular, UNIVERSA ofrece el «Hace constar» tras entregar el anexo firmado y completar ambos cuestionarios. Las curriculares constan en el expediente.',
      },
      {
        id: 'notas', fuentes: 'tutores facultad',
        respuesta: 'El resumen para tutores de la Facultad de Economía y Empresa indica que el profesorado introduce las notas de prácticas curriculares en SIGMA durante los periodos oficiales de evaluación y remite el informe final a Secretaría. La web de la Facultad incluye un vídeo explicativo. TFEPE permite consultar la documentación de la práctica.',
      },
      {
        id: 'cuestionarioEstudiante', fuentes: 'estudiantes cuestionario',
        respuesta: 'Para el cuestionario final de estudiante de prácticas, consulta en «Prácticas de estudiante» de UNIVERSA la sección Documentos y abre el manual de evaluación final del estudiante. En SIGMA, entra en el espacio del alumno, busca tu práctica asignada y completa el informe. Revísalo antes de finalizar el envío. Si eres tutor de la entidad, utiliza el acceso de empresa de UNIVERSA.',
      },
      {
        id: 'evaluacion', fuentes: 'normativa facultad',
        respuesta: 'El artículo 12 de la normativa de prácticas de grado de la Facultad de Economía y Empresa prevé al menos tres reuniones con el tutor en las prácticas curriculares. Hay una inicial, una intermedia para entregar el informe a mitad de las prácticas y una final para entregar y exponer la memoria. La memoria debe tener entre 10 y 15 folios y su exposición dura como máximo 15 minutos. También se tiene en cuenta el informe de la entidad. Consulta el guion en la web de la Facultad.',
        sugerencias: ['Guion de la memoria de prácticas', 'Cuestionario de estudiante'],
      },
      {
        id: 'honorPracticas', fuentes: 'normativa facultad',
        respuesta: 'Un 9 no concede la matrícula de honor automáticamente. Para optar a ella en prácticas curriculares necesitas al menos 9 en la evaluación del tutor académico y su aval con firma. Presenta la solicitud y la memoria en Secretaría de la Facultad antes de que finalice el periodo oficial de evaluación. Debes defender públicamente la memoria ante el tribunal (art. 13.3).',
      },
      {
        id: 'aclararEncuesta', fuentes: '',
        respuesta: '¿Rellenas el cuestionario como estudiante, evalúas a alguien desde una entidad o consultas el informe como tutor académico?',
        sugerencias: [
          'Cuestionario de estudiante',
          'Cuestionario de la entidad',
          'Consultar informe en TFEPE',
        ],
      },
      {
        id: 'idiomaPracticas', fuentes: 'guion normativa',
        respuesta: 'No tengo verificado un permiso general para redactar en inglés la memoria de prácticas. Acuerda el idioma con el tutor académico y comprueba la guía de la asignatura antes de empezar. No apliques las reglas de defensa del TFG a la memoria de prácticas.',
      },
    ],
  },
  // #endregion

  // #region TFG solo o con prácticas
  {
    titulo: 'TFG solo o con prácticas',
    claves: 'trabajo fin de grado director tutor convenio estancia entidad',
    entradas: [
      {
        pregunta: '¿Qué convierte un TFG en un TFG SocialFECEM?',
        id: 'tfg', fuentes: 'tfgCurso reglamento docentes equipo',
        respuesta: 'Elige una línea de TFG SocialFECEM o pregunta a tu tutor si puedes adaptar una línea aplicada de tu grado. Acordad con una entidad social una necesidad real y colaborad con ella. Se requiere validación académica, comunicar la propuesta al equipo de SocialFECEM y tramitar la vinculación formal dentro del proyecto. Un tema social por sí solo no basta. El trabajo tiene el mismo valor académico que cualquier otro TFG. La disponibilidad de líneas y tutores debe confirmarse.',
        sugerencias: ['Elegir línea de TFG', 'Ideas de TFG', 'Convenio de TFG', 'Depósito del TFG'],
      },
      {
        pregunta: '¿Cómo elijo una línea de TFG?',
        id: 'lineas', fuentes: 'tfgCurso tfgCentro docentes equipo',
        respuesta: 'La Facultad publica las líneas de TFG por titulación y área. En 2026-27, a partir del día siguiente a formalizar la matrícula, se elige tema entre las plazas disponibles en Moodle. El plazo publicado termina el 22 de febrero de 2027. Comprueba el calendario y la oferta de tu curso. Para SocialFECEM acuerda una necesidad real con la entidad y tu tutor y comunica la vinculación al equipo. No puedo ver las plazas libres.',
        sugerencias: ['No tengo director de TFG', 'Cómo adaptar una línea de TFG'],
      },
      {
        pregunta: 'Ya elegí una línea de TFG. ¿Puedo adaptarla?',
        id: 'adaptar', fuentes: 'docentes equipo',
        respuesta: 'Puedes proponer a tu tutor adaptar una línea de TFG ya elegida si permite un trabajo aplicado. Acordad con una entidad social una necesidad real, qué información se puede usar y qué resultado le será útil. Si la dirección lo valida, comunícalo al equipo para gestionar la vinculación formal a SocialFECEM. El tema social por sí solo no basta.',
      },
      {
        pregunta: '¿Puedo combinar el TFG y las prácticas?',
        id: 'combinacion', fuentes: 'estudiantes equipo',
        respuesta: 'Puedes combinar un TFG con prácticas curriculares o extracurriculares. Debes cumplir los requisitos de ambas modalidades, los del TFG y los del tipo de prácticas elegido. SocialFECEM puede orientarte y sugerirte entidades sin garantizar plazas. Consulta primero con UNIVERSA el convenio de prácticas. Un posible convenio específico de TFG no lo sustituye. Acuerda con el tutor y la entidad la necesidad real y la relación entre las tareas y el TFG. Comunícalo al equipo de SocialFECEM para formalizar la vinculación.',
        sugerencias: [
          'Convenio de TFG',
          '¿Puedo usar mi memoria de prácticas como TFG?',
          '¿Las prácticas curriculares consumen el límite de 500 horas de extra?',
        ],
      },
      {
        pregunta: '¿Necesito un convenio de TFG si voy a la entidad?',
        id: 'convenioTfg', fuentes: 'estudiantes practicas',
        respuesta: 'Para un TFG sin prácticas, por norma general no se necesita un convenio específico de TFG. Si vas a acudir a la entidad para reuniones o trabajo presencial, se recomienda valorar ese convenio con UNIVERSA. La duración orientativa de hasta 4 meses, hasta la defensa y sin horas prefijadas, debe confirmarse para cada caso. En «Tipos de práctica», UNIVERSA publica límites según los ECTS y una excepción para el CSIC. Confirma tu caso con UNIVERSA. Si haces prácticas además del TFG, se necesita el convenio de prácticas y debes cumplir los requisitos de ambas modalidades.',
      },
      {
        pregunta: '¿Cuánto dura una estancia de TFG de 6 ECTS?',
      },
      {
        pregunta: '¿Cómo busco una entidad para mi TFG?',
        id: 'buscarEntidad', fuentes: 'equipo docentes tfgCurso',
        respuesta: 'El equipo puede orientarte y sugerir entidades sociales para el TFG. La línea puede traer una entidad elegida por el docente o permitir que la proponga el estudiante. Comprueba si ya hay contacto con el equipo antes de escribir. Acordad con tu tutor y la entidad una necesidad real y comunicad la vinculación. Si necesitas prácticas además del TFG, el trámite empieza en UNIVERSA.',
      },
      {
        pregunta: '¿Puedo usar mi memoria de prácticas como TFG?',
        id: 'innovacion', fuentes: 'tfgNorma estudiantes equipo',
        respuesta: 'No basta con entregar la memoria de prácticas como TFG. Para la modalidad de trabajo que resulta de unas prácticas, el artículo 4.1.c exige una innovación aplicable a la organización. Define con tu director una aportación propia que responda a la necesidad de la entidad. Si también haces prácticas, tramítalas con UNIVERSA y cumple los requisitos de ambas actividades.',
      },
      {
        pregunta: '¿Qué pasa si estoy sin director de TFG al cerrar el plazo?',
        id: 'sinDirector', fuentes: 'tfgCurso tfgNorma',
        respuesta: 'Si se ha cerrado la elección de tema y no tienes director de TFG, presenta la solicitud de dirección a la Comisión de Garantía de Calidad de Grado mediante el Registro Electrónico. La página del curso 2026-27 dice siete días lectivos y el artículo 8 de la normativa dice siete días hábiles. No los des por equivalentes. Contacta enseguida con Secretaría para confirmar el cómputo y evita esperar al último día.',
      },
      {
        id: 'asignarTema', fuentes: 'ideas docentes',
        respuesta: 'No puedo asignarte un tema de TFG. Puedo ayudarte a explorar ideas. El tema se acuerda con tu tutor y la entidad según una necesidad real, y se comunica al equipo de SocialFECEM.',
      },
      {
        id: 'estancia', fuentes: 'estudiantes',
        respuesta: 'Para una estancia específica de TFG, TFM o TFE, UNIVERSA indica estos máximos según los créditos del trabajo. Hasta 6 ECTS son 4 meses, de 7 a 15 ECTS son 6 meses y por encima de 15 ECTS son 8 meses. En el CSIC el máximo es de 4 meses. Termina en la convocatoria de presentación. Consulta tu modalidad con UNIVERSA, porque las prácticas ordinarias tienen otros límites.',
      },
      {
        id: 'nussTFG', fuentes: 'nuss estudiantes practicas',
        respuesta: 'La Universidad exige el NUSS para prácticas académicas externas. No puedo extender ese requisito a todos los TFG por tener temática social. Si hay estancia en una entidad, consulta a UNIVERSA cómo debe formalizarse y si necesita tu NUSS. Si combinas el TFG con prácticas, comprueba la comunicación del número para la parte de prácticas. No lo escribas aquí.',
      },
      {
        id: 'combinacionConEntidad', fuentes: 'estudiantes entidades equipo',
        respuesta: 'Si ya tienes entidad para combinar prácticas y TFG, avisa a UNIVERSA de la autocandidatura. La entidad debe solicitar las prácticas por el procedimiento correspondiente y comprobar el convenio. En paralelo, acuerda la necesidad real con la entidad y la dirección académica del TFG y comunica la vinculación al equipo de SocialFECEM. Debes cumplir y formalizar ambas modalidades por separado.',
      },
      {
        id: 'tutoriaCombinada', fuentes: 'normativa tfgNorma estudiantes',
        respuesta: 'No tengo confirmación de que deba ser la misma persona. La dirección académica del TFG y la asignación de tutor de prácticas siguen trámites distintos. Si quieres proponer a la misma persona, consulta su disponibilidad, la coordinación del TFG y la asignación de prácticas con la Facultad y UNIVERSA. Además, en la entidad hay un tutor de prácticas.',
      },
      {
        id: 'antesTFG', fuentes: 'tfgNorma tfgCentro equipo',
        respuesta: 'No empieces a desarrollar el TFG o TFM antes de matricularte. El artículo 9.2 de la Facultad exige matrícula previa para cualquier actividad de elaboración, dentro o fuera de la Universidad. Puedes pedir orientación al equipo para planificar tu propuesta. Antes de recoger datos, acuerda con la dirección y la entidad el alcance y los permisos.',
      },
      {
        id: 'correoTFG', fuentes: 'docentes equipo',
        respuesta: 'Borrador para adaptar antes de enviarlo.\n\nAsunto · Propuesta de TFG con SocialFECEM\n\nBuenos días,\nMe gustaría estudiar si mi línea de TFG puede responder a una necesidad real de [entidad o ámbito social]. Propongo analizar [problema] y preparar [resultado útil]. ¿Podríamos revisar el encaje académico y decidir cómo contactar con la entidad y comunicarlo al equipo de SocialFECEM?\n\nMuchas gracias.',
      },
      {
        id: 'cuandoTFG', fuentes: 'tfgCurso tfgCentro',
        respuesta: '¿Te refieres a elegir tema en Moodle, depositar el trabajo o defenderlo? Son plazos diferentes. Tengo el calendario de TFG de la Facultad de Economía y Empresa para el curso 2026-27.',
        sugerencias: ['Elegir línea de TFG', 'Fechas de depósito y defensa del TFG'],
      },
      {
        id: 'disponibleTFG', fuentes: 'tfgCurso equipo estudiantes',
        respuesta: 'Los proyectos anteriores no confirman que esa entidad tenga una línea de TFG o una plaza disponible. Consulta la oferta de tu grado en Moodle y plantea a tu dirección y al equipo de SocialFECEM una necesidad concreta que la entidad quiera trabajar. Si también buscas prácticas, comprueba la oferta o la autocandidatura con UNIVERSA.',
      },
      {
        id: 'plazasTFG', fuentes: 'estudiantes tfgCurso equipo',
        respuesta: 'No hay un cupo fijo anual de SocialFECEM. Las plazas dependen del curso y de las entidades. No puedo reservar ni confirmar vacantes. Para TFG revisa la oferta por titulación de la Facultad y elige en Moodle. Para prácticas consulta SIGMA desde UNIVERSA. Si combinas ambos debes cumplir los requisitos de las dos actividades.',
      },
    ],
  },
  // #endregion

  // #region Memoria, depósito y defensa
  {
    titulo: 'Memoria, depósito y defensa',
    claves: 'entrega tribunal calificacion folios paginas plazos fecha solicit@',
    entradas: [
      {
        pregunta: '¿Qué formato debe tener el TFG?',
        id: 'formato', fuentes: 'tfgFormato tfgNorma',
        respuesta: 'En «Directrices sobre la estructura y el formato del TFG», la Facultad indica entre 20 y 40 páginas, con anexos aparte de hasta 30 páginas. Usa Times New Roman 12, interlineado 1,5 y márgenes laterales de 3 cm y superior e inferior de 2,5 cm. Incluye índice paginado, introducción, desarrollo, conclusiones y bibliografía. Los 10 a 15 folios de prácticas son para otra memoria. Comprueba la guía de tu titulación.',
      },
      {
        pregunta: '¿Debo declarar las herramientas de IA en el TFG?',
        id: 'autoria', fuentes: 'tfgNorma tfgCentro',
        respuesta: 'La memoria debe tener aportación propia. El artículo 3 de la Facultad exige citar las fuentes y declarar las herramientas y recursos tecnológicos empleados, incluida la IA si se usa. Declarar una herramienta no significa que esté autorizada para cualquier tarea. Revisa la guía docente y consulta a tu director. No compartas datos privados de la entidad con esas herramientas.',
      },
      {
        pregunta: '¿Cómo deposito el TFG?',
        id: 'deposito', fuentes: 'tfgCurso tfgNorma',
        respuesta: 'Para depositar el TFG en la Facultad sigue los tres pasos de la convocatoria.\n1. Entrega la memoria a tu director y consigue su firma en la solicitud de depósito.\n2. Sube el trabajo a Deposita y conserva el correo de confirmación.\n3. En SOLICIT@ adjunta la solicitud firmada y el resguardo o copia del correo, sin volver a adjuntar el TFG.\nUna vez depositado no se puede modificar. La firma de la dirección no garantiza el aprobado.',
        sugerencias: ['Fechas de depósito y defensa del TFG', 'Créditos pendientes para defender el TFG'],
      },
      {
        pregunta: '¿Qué fechas hay para entregar y defender el TFG en 2026-27?',
        id: 'plazosTFG', fuentes: 'tfgCurso tfgCentro',
        respuesta: 'En la Facultad, el depósito y la defensa deben corresponder a la misma convocatoria. Calendario publicado para 2026-27, con fechas de 2027.\n• Febrero. Depósito del 15 al 23 de febrero y defensa hasta el 2 de marzo.\n• Junio. Depósito del 9 al 15 y defensa hasta el 22 de junio.\n• Julio-septiembre. Depósito del 19 al 23 de julio y defensa del 1 al 7 de septiembre.\nConfirma las fechas del curso antes de presentar el TFG.',
        sugerencias: ['Depósito del TFG', 'Requisitos para defender el TFG'],
      },
      {
        pregunta: '¿Cuántos créditos pendientes puedo tener para defender el TFG?',
        id: 'pendientes', fuentes: 'tfgCurso tfgNorma',
        respuesta: 'La regla general para defender el TFG en la Facultad es tener pendientes como máximo 12 ECTS además del propio TFG. Cuenta el B1 si tu plan lo exige. En 2026-27 la calificación queda condicionada a cumplir los requisitos en la fecha límite de entrega de actas de la convocatoria. Puede haber condiciones específicas de la titulación o una norma superior. Confírmalo con Secretaría, que debe comprobar los requisitos académicos. No tengo acceso a tu expediente.',
        sugerencias: ['Defensa de TFG con movilidad', 'Matrícula de honor en TFG'],
      },
      {
        pregunta: '¿Quién evalúa el TFM?',
        id: 'defensaTFM', fuentes: 'tfgNorma tfgCentro',
        respuesta: 'La defensa del TFM se realiza públicamente ante tribunal. Puede haber debate sobre la exposición y la memoria. El artículo 11 de la Facultad permite presentarse como máximo en dos convocatorias por curso académico. Confirma la duración, las condiciones y el calendario de tu máster. No traslades al máster los límites de créditos pendientes o las fechas concretas del TFG.',
      },
      {
        pregunta: '¿Quién evalúa el TFG y cuántas veces puedo defenderlo?',
        id: 'defensa', fuentes: 'tfgCurso tfgNorma',
        respuesta: 'La defensa del TFG es una prueba oral. En la Facultad, la defensa ordinaria es ante el director o directores. Puedes presentarte como máximo en dos convocatorias por curso. Acordad lugar, día y hora dentro del periodo oficial. Para optar a matrícula de honor hay una defensa pública adicional ante tribunal. Si termina el curso sin superarlo, debes volver a matricularte.',
      },
      {
        pregunta: '¿Qué debe llevar el resumen del TFG?',
        id: 'resumen', fuentes: 'tfgFormato tfgNorma',
        respuesta: 'En la página posterior a la portada del TFG, incluye autoría, dirección, titulación y título en español e inglés. Las directrices piden un resumen en español y en otro idioma de los ofertados en el grado. El artículo 3 de la normativa de la Facultad marca un máximo de 200 palabras. Aclara con tu dirección cómo aplicar ese límite.',
      },
      {
        pregunta: '¿El TFG queda en acceso abierto al depositarlo?',
        id: 'abierto', fuentes: 'tfgNorma tfgCentro',
        respuesta: 'El depósito académico es obligatorio. El acceso abierto en el repositorio es una cuestión distinta. Según el artículo 10.7 de la Facultad, se necesita la conformidad del estudiante y del director para que el trabajo pase al repositorio abierto. Antes de depositar revisad la confidencialidad acordada con la entidad y los anexos.',
      },
      {
        id: 'evaluacionTfg', fuentes: 'tfgNorma docentes',
        respuesta: 'Un TFG SocialFECEM tiene el mismo valor académico que los demás. Se evalúa con la normativa y los criterios académicos de tu titulación. SocialFECEM no garantiza notas, aprobados ni reconocimientos. Consulta los criterios de la asignatura y coméntalos con tu tutor académico.',
      },
      {
        id: 'aclararHonor', fuentes: '',
        respuesta: '¿Te refieres a la matrícula de honor de un TFG, de un TFM o de otra asignatura? Los requisitos y plazos pueden ser distintos.',
        sugerencias: ['Matrícula de honor en TFG', 'Evaluación del TFM'],
      },
      {
        id: 'sinMargen', fuentes: 'tfgCentro tfgCurso',
        respuesta: 'No tengo verificado un periodo de gracia una vez cerrado el plazo. Consulta de inmediato a tu dirección y a Secretaría antes de dar por válida una entrega tardía. Si te indican otra convocatoria, comprueba el calendario del centro. El depósito y la defensa del TFG corresponden a la misma convocatoria.',
      },
      {
        id: 'otroCurso', fuentes: 'tfgCentro',
        respuesta: 'No tengo verificado el calendario de TFG para ese curso. Consulta la sección de tu año y titulación en la Facultad. Distingue la elección de línea, el depósito y la defensa. Los plazos de otro curso no se pueden extrapolar.',
      },
      {
        id: 'notaTFG', fuentes: 'tfgNorma tfgCurso',
        respuesta: 'El artículo 13 de la normativa de TFG y TFM de la Facultad indica comunicar la nota como máximo al día siguiente de la defensa. La dirección o el tribunal, según corresponda, remite el informe a Secretaría. La evaluación sigue los criterios académicos de cada titulación. SocialFECEM no garantiza una calificación.',
      },
      {
        id: 'noAprobado', fuentes: 'tfgNorma tfgCentro',
        respuesta: 'Si la nota es inferior a 5, la dirección del TFG o el tribunal del TFM indicará los defectos y las modificaciones necesarias. Corresponde una nueva defensa en otra convocatoria (art. 13.4). Si termina el curso sin superarlo, consulta la nueva matrícula con Secretaría.',
      },
      {
        id: 'aclararMemoria', fuentes: '',
        respuesta: '¿Te refieres a la memoria de prácticas, a la de un TFG o a la de un TFM? El formato y la entrega dependen del tipo de trabajo.',
        sugerencias: ['La de prácticas', 'Del TFG', 'Del TFM'],
      },
    ],
  },
  // #endregion

  // #region Proyectos e ideas
  {
    titulo: 'Proyectos e ideas',
    claves: 'casos anteriores ejemplos asociaciones sostenibilidad marketing ambiental',
    entradas: [
      {
        pregunta: '¿Qué TFG se defendieron en 2026?',
      },
      {
        pregunta: '¿Hay algún caso real de TFG con una protectora?',
      },
      {
        pregunta: '¿Qué se investigó con Latido Verde?',
        id: 'latido', fuentes: 'extractosAps equipo aula',
        respuesta: 'En Marketing Público y No Lucrativo (MIM) se estudió la clientela de Latido Verde, tienda de ropa de segunda mano de la Fundación por la Inclusión Social (Cáritas Zaragoza) vinculada a la inserción sociolaboral. Se buscaba orientar la planificación estratégica y sentar las bases de un plan de fidelización. De las 23 preguntas, 17 eran específicas y 6 de clasificación. Hubo 91 encuestas válidas, no ventas. La tienda valoró positivamente la información. Los códigos postales llevaron a plantear un buzoneo, sin constancia de ejecución ni de su efecto. El título sitúa el trabajo en 2017, con inicio en octubre de 2017, sin fecha final y trabajo de campo en noviembre de 2017. La descripción también menciona el curso 2018/19. Hay que confirmar la discrepancia con el equipo.',
      },
      {
        pregunta: '¿Qué actividades de asignatura se hicieron con A Vecinal?',
      },
      {
        pregunta: 'Busco una idea de TFG sobre financiación de una ONG',
      },
      {
        pregunta: '¿Qué idea de TFG puedo plantear sobre reciclaje?',
      },
      {
        pregunta: '¿Qué TFG se hicieron con inteligencia artificial?',
      },
      {
        pregunta: '¿Qué se hizo con Universitarios con la Infancia?',
        id: 'infancia', fuentes: 'extractosAps equipo tfg',
        respuesta: 'Entre septiembre de 2018 y junio de 2019, en MIM, se trabajó con Universitarios con la Infancia para dar a conocer la asociación y fomentar el voluntariado universitario. La ficha indica TFM en un campo y TFG en la descripción. Ante la discrepancia conviene confirmar la modalidad. Se diseñaron carteles, folletos, un roll-up, códigos QR y contenidos para redes sociales. Hubo valoración cualitativa de la campaña, sin cifras de nuevas altas. Los vídeos breves propuestos para TFG posteriores no se realizaron entonces por la pandemia de COVID-19. No consta si se retomaron.',
      },
      {
        pregunta: '¿Qué se estudió con Fundación DFA entre 2019 y 2021?',
        id: 'dfa', fuentes: 'extractosAps equipo aula',
        respuesta: 'Entre enero de 2019 y octubre de 2021, 4 estudiantes de ADE y Economía estudiaron con Fundación DFA el coste para las familias aragonesas con hijos con discapacidad. Una encuesta común a usuarios de los servicios permitió analizar pagos directos y coste de oportunidad de quienes cuidan. Los 4 TFG trataron barreras económicas presentes y futuras, necesidades no cubiertas, necesidades de información y la relación entre mercado laboral y cuidados. El primer TFG se presentó el primer año. La fundación utilizó los trabajos para tomar decisiones. La base permitiría comparar con datos futuros. La ficha no da importes ni una serie de evolución. Es una experiencia distinta de los TFG de marketing.',
      },
      {
        id: 'experiencias', fuentes: 'aula tfg',
        respuesta: 'Tres experiencias realizadas con entidades de finalidad social son el estudio de clientes de Latido Verde para diseñar un plan de fidelización, una campaña para fomentar el voluntariado con Universitarios con la Infancia y una encuesta para Fundación DFA sobre el coste familiar de los cuidados. Son antecedentes, no ofertas vigentes. Consulta también la selección de actividades y TFG.',
      },
      {
        id: 'trabajos', fuentes: 'premios tfg',
        respuesta: 'La selección pública de TFG realizados con finalidad social incluye el análisis del retorno social de la inversión (SROI) de TándEM EmpléaTe Verde con ECODES en 2026, un cuadro de mando financiero para el Centro de Solidaridad de Zaragoza en 2025 y un análisis PESTEL de la comarca de Sobrarbe como entorno del Centro Scout Griébal en 2024. Son años naturales de la selección, no cursos académicos ni plazas abiertas. No dispongo del listado completo actualizado. Para conocer las líneas ofertadas consulta la oferta académica y al equipo.',
      },
      {
        id: 'disciplinas', fuentes: 'ideas docentes',
        respuesta: 'No se limita al marketing. También hay posibilidades en contabilidad, economía aplicada, análisis de datos, organización de empresas y fiscalidad. Para un TFG, concreta una necesidad real con la entidad y tu tutor.',
      },
      {
        id: 'animal', fuentes: 'ideas tfg',
        respuesta: 'Una idea orientativa de TFG sería estudiar los recursos y necesidades de una protectora y plantear una estrategia de adopciones. Otra opción es evaluar el impacto de una campaña de bienestar animal. Acuerda una necesidad real con la entidad y tu tutor y comunica la propuesta al equipo. No son plazas ofertadas.',
      },
      {
        id: 'fondos', fuentes: 'ideas tfg',
        respuesta: 'Como idea de TFG, analiza las fuentes de financiación de una entidad social y propón una estrategia de captación de fondos. También puedes estudiar la relación con los donantes. Son propuestas orientativas para concretar con tu tutor, la entidad y el equipo de SocialFECEM.',
      },
      {
        id: 'ideas', fuentes: 'ideas tfg',
        respuesta: 'Algunas ideas orientativas son diseñar una campaña de sensibilización, estudiar la viabilidad de una iniciativa social, analizar fuentes de financiación o evaluar hábitos de reciclaje. También hay posibilidades en contabilidad, análisis de datos, fiscalidad y economía aplicada. Concreta el tema con tu tutor y la entidad. No son ofertas abiertas.',
      },
      {
        id: 'testimonios', fuentes: 'podcast premios',
        respuesta: 'Puedes escuchar dos episodios del pódcast con transcripción o consultar los TFG premiados, sobre el entorno del Centro Scout Griébal en Sobrarbe, las características socioeconómicas de personas con discapacidades no físicas y la relación entre consumo responsable y voluntariado.',
      },
      {
        id: 'actualidad', fuentes: 'equipo',
        respuesta: 'Entre los antecedentes del proyecto están la campaña de hábitos saludables con la Asociación Española Contra el Cáncer, el canal de YouTube de SocialFECEM y la visita de la Asociación Utrillo. Son experiencias publicadas en 2026, no ofertas de plazas. No tengo una referencia externa verificada para esas noticias concretas.',
      },
      {
        id: 'fechaSinVerificar', fuentes: 'aula equipo',
        respuesta: 'El antecedente está documentado, pero no tengo una fecha verificada para esa actividad concreta. El año en que una asignatura se incorporó al proyecto puede ser distinto. Consulta al equipo si necesitas citar el curso de realización.',
      },
      {
        id: 'contactarCaso', fuentes: 'tfg equipo estudiantes',
        respuesta: 'Para retomar la colaboración de un TFG anterior, indica al equipo de SocialFECEM qué proyecto te interesa y qué necesidad te gustaría abordar. Pide que te orienten sobre el contacto institucional. La colaboración puede haber terminado. Si quieres hacer prácticas, tramítalas con UNIVERSA.',
      },
      {
        id: 'aplicado', fuentes: 'tfgA tfgCurso equipo',
        respuesta: 'La convocatoria anticipada de TFG aplicados 2026-27 de la Facultad se publicó en mayo de 2026, con inscripción hasta el 18 de mayo. Ese anuncio no acredita plazas actuales ni convierte automáticamente un TFG aplicado en SocialFECEM. Verifica la oferta de tu titulación y la vinculación formal con el equipo.',
      },
    ],
  },
  // #endregion

  // #region Personas tituladas
  {
    titulo: 'Personas tituladas',
    claves: 'graduado egresado rural pueblos becas desempleo garantia juvenil',
    entradas: [
      {
        pregunta: 'He terminado el grado. ¿Qué opciones de prácticas tengo?',
        id: 'titulados', fuentes: 'titulados universa',
        respuesta: 'UNIVERSA distingue tres programas para titulados. Las prácticas del Plan de Formación para el Empleo del INAEM se vinculan a formación previa. El Plan Enlazar se dirige a jóvenes con poca experiencia. Arraigo se desarrolla en el entorno rural. Los requisitos de estudiantes no se trasladan a titulados. La existencia de un programa no confirma que haya convocatoria abierta ni que cumplas los requisitos. Consulta las condiciones vigentes con UNIVERSA.',
        sugerencias: ['Plan de Formación del INAEM', 'Plan Enlazar', 'Arraigo'],
      },
      {
        pregunta: '¿Qué requisitos tiene el Plan Enlazar?',
        id: 'enlazar', fuentes: 'enlazar jovenes',
        respuesta: 'La ficha del Plan Enlazar de UNIVERSA (25/09/2024) indica grado o máster universitario oficial, edad máxima de 25 años, ampliable a 30 con Garantía Juvenil, desempleo e inscripción en INAEM y UNIVERSA. Pide un curso de UNIVERSA y no haber hecho en esa entidad las prácticas de 350 horas para titulados. Exige menos de tres meses de experiencia en la misma actividad, excluidas prácticas de estudiante. Si tienes exactamente tres meses, confirma el criterio con UNIVERSA porque la ficha general del INAEM excluye la experiencia superior a tres meses. Duración de 3 a 9 meses, hasta 40 horas semanales y beca mínima del 80 % del IPREM mensual. Consulta las condiciones vigentes con UNIVERSA. No puedo confirmar una convocatoria abierta ni la admisión.',
      },
      {
        pregunta: '¿Puedo buscar yo la empresa en el Plan Enlazar?',
        id: 'enlazarSolicitar', fuentes: 'enlazar titulados',
        respuesta: 'Para el Plan Enlazar, la ficha de UNIVERSA contempla dos vías. Puedes optar a una oferta publicada o buscar tú la empresa mediante autocandidatura. UNIVERSA facilita la documentación y debe comprobar los requisitos antes del inicio. No puedo confirmar que haya una convocatoria abierta.',
      },
      {
        pregunta: '¿Cuánto duran las prácticas del Plan de Formación del INAEM?',
        id: 'inaem', fuentes: 'inaem titulados',
        respuesta: 'La ficha de UNIVERSA del Plan de Formación para el Empleo del INAEM (03/02/2025) pide titulación universitaria oficial reciente, inscripción como demandante de empleo en el INAEM e inscripción en UNIVERSA. Por regla general hay que haber terminado un curso del plan en los 12 meses previos. UNIVERSA valora excepciones. El máximo es de 350 horas, 7 diarias y 35 semanales. La ayuda de la entidad es voluntaria. Esta ficha no concreta una edad o experiencia máximas. No apliques los límites de Enlazar. Confirma los requisitos y si hay convocatoria abierta con UNIVERSA.',
      },
      {
        pregunta: '¿En qué consiste Arraigo?',
        id: 'arraigo', fuentes: 'titulados arraigo',
        respuesta: 'Arraigo es el programa de prácticas en el entorno rural para titulados. Es distinto del Plan Enlazar. Los requisitos de vinculación al territorio, titulación, inscripción, edad, experiencia, duración y ayudas deben comprobarse para cada provincia y convocatoria. Como antecedente, una oferta de comunicación de Desafío y Arraigo en Zaragoza cerró el 6 de julio de 2026. Sus condiciones no se pueden generalizar. No tengo confirmación de una convocatoria abierta. Indica a UNIVERSA qué provincia te interesa para consultar las bases vigentes.',
      },
      {
        pregunta: '¿Dónde contacto con UNIVERSA?',
        id: 'contactoUniversa', fuentes: 'universa practicas',
        respuesta: 'El correo general de UNIVERSA es universa@unizar.es. Es el servicio que gestiona prácticas, convenios y autocandidaturas. Si buscas ofertas como estudiante, utiliza SIGMA desde el apartado «Prácticas de estudiante» de UNIVERSA.',
      },
      {
        pregunta: '¿Se aplican los 35 años del reglamento a todos los programas?',
        id: 'modalidadesEdad', fuentes: 'titulados reglamento',
        respuesta: 'El Reglamento del proyecto de 2022 menciona a egresados de hasta 35 años entre los públicos destinatarios. No es un requisito universal de los programas actuales. Comprueba la edad y las condiciones del programa concreto con UNIVERSA, especialmente para el Plan Enlazar.',
      },
      {
        pregunta: '¿Qué certificado se obtiene con el Plan Enlazar?',
        id: 'diploma', fuentes: 'inaem enlazar titulados',
        respuesta: 'La ficha de UNIVERSA del Plan de Formación del INAEM prevé un diploma acreditativo al finalizar. La del Plan Enlazar menciona un certificado de prácticas. Confirma la emisión y el procedimiento con UNIVERSA para tu programa. Son distintos del certificado de participación en SocialFECEM.',
      },
      {
        pregunta: 'Ya he solicitado el título, ¿puedo hacer prácticas de estudiante?',
        id: 'tituloSolicitado', fuentes: 'estudiantes titulados',
        respuesta: 'Para iniciar prácticas de estudiante, UNIVERSA exige matrícula vigente y no haber solicitado el título. Si ya lo has solicitado, no des por válida esa vía. Consulta con UNIVERSA las opciones para titulados y, si ya estabas haciendo una práctica, cómo afecta a tu caso.',
      },
      {
        id: 'finGrado', fuentes: 'estudiantes titulados',
        respuesta: 'Para las prácticas de estudiante, UNIVERSA exige matrícula vigente y no haber solicitado el título. Aprobar la última asignatura y solicitar el título son momentos distintos. Antes de contar con una prórroga o seguir en la entidad, pide a UNIVERSA que compruebe las fechas del Anexo I, tu matrícula y tu situación. Si buscas prácticas como persona titulada, los programas y requisitos son otros.',
      },
      {
        id: 'voluntarioTitulado', fuentes: 'reglamento equipo aula',
        respuesta: 'No tengo verificada una bolsa de voluntariado para personas tituladas en SocialFECEM. El Aprendizaje-Servicio vincula una necesidad social con objetivos de aprendizaje y reflexión. Para proponer una colaboración concreta, escribe a socialfecem@unizar.es indicando qué podrías aportar y si ya conoces a una entidad interesada. También puedes consultar directamente a la entidad sus opciones de voluntariado.',
      },
      {
        id: 'inaemSolicitar', fuentes: 'inaem titulados',
        respuesta: 'El Plan de Formación para el Empleo del INAEM admite ofertas publicadas y autocandidatura con selección previa de la entidad. La ficha de UNIVERSA pide, como regla general, terminar el curso del plan en los 12 meses anteriores al inicio de la práctica. Para ampliar ese plazo o simultanear curso y prácticas hace falta valoración previa de UNIVERSA.',
      },
      {
        id: 'rural', fuentes: 'titulados arraigo',
        respuesta: 'UNIVERSA distingue Arraigo para personas tituladas de las opciones rurales para estudiantes. En una oferta de comunicación vinculada a Desafío y Arraigo en Zaragoza se indicaban 850 € al mes durante dos meses. Esa oferta cerró el 6 de julio de 2026. No es una cuantía general ni tengo confirmación de convocatoria abierta. Consulta las bases de tu provincia y perfil.',
      },
      {
        id: 'telefonoUniversa', fuentes: 'universa estudiantes',
        respuesta: 'No tengo verificado un teléfono para tu trámite. Utiliza la página oficial de UNIVERSA o su correo general universa@unizar.es.',
      },
    ],
  },
  // #endregion

  // #region Entidades sociales
  {
    titulo: 'Entidades sociales',
    claves: 'empresa organizacion fundacion convenio alta anexo propuesta colaboracion tutor externo',
    entradas: [
      {
        pregunta: 'Somos una asociación. ¿Qué modalidades de colaboración hay?',
        id: 'modalidadesEntidad', fuentes: 'reglamento contacto equipo',
        respuesta: 'SocialFECEM prioriza entidades del tercer sector, sin ánimo de lucro o con finalidad social clara. Un TFG permite estudiar una necesidad en profundidad. Un trabajo de aula la aborda dentro de una asignatura. Las prácticas requieren tareas formativas y tutoría en la entidad. También se puede combinar TFG y prácticas. El equipo valora el encaje de la propuesta. Las prácticas se tramitan con UNIVERSA.',
      },
      {
        pregunta: '¿Cómo publicamos una oferta de prácticas en el portal?',
        id: 'convenio', fuentes: 'entidades universa',
        respuesta: 'Para ofrecer prácticas, comprobad primero con UNIVERSA si hay un convenio vigente. UNIVERSA tramita el convenio con la Universidad de Zaragoza. En su página para entidades tenéis el registro y «Acceso empresa» del Portal de Prácticas y Empleo. Indicad SocialFECEM en el título, las titulaciones, objetivos, tareas, lugar, tutor, fechas, horas, horario y remuneración. Enviad la oferta a UNIVERSA para su validación. La entidad selecciona a los candidatos. Si ya hay un estudiante acordado, la entidad solicita la autocandidatura. Formalizad la práctica antes de la incorporación.',
        sugerencias: [
          'Título de la oferta',
          'Borrador de oferta de prácticas',
          'Ya tenemos candidato para prácticas',
        ],
      },
      {
        pregunta: 'Somos una ONG y ya tenemos candidato para prácticas. ¿Qué hacemos?',
        id: 'entidadElegida', fuentes: 'entidades estudiantes',
        respuesta: 'Si ya habéis acordado las prácticas con una persona, corresponde a la entidad solicitarlas como autocandidatura en el portal de UNIVERSA. Comprobad el convenio y la validación de la entidad, indicad que ya hay candidato y aportad las condiciones de la práctica. El estudiante también debe avisar a UNIVERSA. Formalizad el Anexo I antes de la incorporación.',
      },
      {
        pregunta: 'Prepara un borrador de oferta de prácticas para captar socios',
      },
      {
        pregunta: '¿Cuándo podemos ver los CV de los candidatos?',
        id: 'cvEntidad', fuentes: 'entidades ofertaCV',
        respuesta: 'Las entidades pueden consultar los CV desde los días 21 y 6 de cada mes en «Oferta de prácticas» → «Acciones». El manual avisa de que los candidatos desaparecen del portal antes del siguiente plazo. Revisadlos a tiempo y tratad la información solo para la selección. No marquéis «Descartado» sin consultar a UNIVERSA. Su manual advierte que puede bloquear otras candidaturas.',
      },
      {
        pregunta: 'Como tutor de la entidad, ¿dónde relleno el cuestionario de prácticas?',
        id: 'encuestaEntidad', fuentes: 'entidades empresaEval',
        respuesta: 'En «Acceso empresa» de UNIVERSA, entra como tutor de la práctica, no como gestor. En «Alumnos tutorizados» revisa el curso académico. Al finalizar la práctica aparecerá el icono del cuestionario en «Acciones». Responde a todas las preguntas obligatorias y revisa el contenido antes de enviar. Después no se puede modificar desde el portal. Para una incidencia, contacta con UNIVERSA.',
      },
      {
        pregunta: '¿Cómo damos de alta una entidad en el portal de UNIVERSA?',
        id: 'altaPortal', fuentes: 'entidades altaEntidad practicas',
        respuesta: 'Para publicar una oferta, utilizad «Acceso empresa» de UNIVERSA. En «Crear nueva cuenta» se registra primero la persona usuaria y luego la entidad. Esperad la validación de la Universidad. Si la entidad ya está registrada o hay que vincular varias organizaciones a un usuario, contactad con UNIVERSA. Al entrar, comprobad la empresa y el perfil seleccionados. El gestor tramita la oferta y el tutor completa la evaluación.',
        sugerencias: ['Cómo publicar una oferta de prácticas', 'Cuestionario del tutor de la entidad'],
      },
      {
        pregunta: '¿Qué debe figurar en el título de la oferta de prácticas?',
        id: 'redaccionOferta', fuentes: 'entidades contacto',
        respuesta: 'Para redactar la oferta, SocialFECEM recomienda un título claro de hasta 70 caracteres que incluya SocialFECEM y de 3 a 6 tareas concretas y formativas. Explicad la actividad de la entidad y qué aprenderá el estudiante. La oferta la ve el alumnado matriculado en las titulaciones seleccionadas. Revisad esos campos al publicarla mediante UNIVERSA. Son pautas de redacción, no límites normativos.',
      },
      {
        pregunta: '¿Cuánto dura el convenio de prácticas?',
        id: 'vigencia', fuentes: 'modelos cce1 cce2 entidades',
        respuesta: 'No se puede dar por hecho que el convenio dure cinco años. La cláusula duodécima de los dos modelos publicados por UNIVERSA prevé vigencia anual prorrogable por periodos iguales hasta el máximo legal. Revisad el convenio firmado y confirmad con UNIVERSA si sigue vigente antes de acoger estudiantes.',
      },
      {
        id: 'borrador', fuentes: 'entidades contacto',
        respuesta: 'Borrador orientativo de prácticas pendiente de aprobación.\nTítulo propuesto: SocialFECEM · Análisis de necesidades de una entidad social\nContexto y necesidad social: pendientes de concretar con la entidad.\nAprendizaje propuesto: analizar datos y comunicar recomendaciones.\nTareas propuestas:\n1. Identificar indicadores con la entidad.\n2. Analizar datos agregados de su actividad.\n3. Preparar un informe de mejoras y presentarlo al equipo.\nTitulaciones posibles: ADE, DADE, Economía, FICO o MIM, según el encaje.\nModalidad, fechas, horas diarias, semanales y totales, horario, lugar, remuneración y tutor de la entidad: pendientes.\nAntes de publicar, comprobad el convenio con UNIVERSA y enviad la oferta a validación. Tras la selección, formalizad las prácticas antes de empezar.',
      },
      {
        id: 'calendarioEntidad', fuentes: 'entidades',
        respuesta: 'Según la sección Solicitud de UNIVERSA para entidades, se pueden consultar los CV a partir de los días 21 y 6 de cada mes. Tras acordar la práctica con el estudiante, la entidad debe comunicar a UNIVERSA los datos de la práctica al menos una semana antes de la incorporación para tramitar el Anexo I. Confirmad el calendario vigente en UNIVERSA.',
      },
      {
        id: 'cuestionarioEntidad', fuentes: 'entidades empresaEval altaEntidad',
        respuesta: 'Al finalizar la práctica, la persona tutora de la entidad debe entrar por «Acceso empresa» al portal de empleabilidad de UNIVERSA. Si hace falta, debe crear o recuperar el acceso y comprobar que ha entrado como tutor y no como gestor. En «Alumnos tutorizados» seleccione el curso académico correcto. Al terminar la práctica use el icono de la columna «Acciones» para abrir el cuestionario. Todos los campos son obligatorios. Revíselo antes de enviarlo porque después no se puede modificar. Si hay un error o sigue sin aparecer el estudiante, consulte a UNIVERSA.',
      },
      {
        id: 'seleccion', fuentes: 'entidades',
        respuesta: 'Una vez validada la oferta por UNIVERSA, la entidad decide a qué candidaturas entrevista y selecciona al estudiante. Después hay que completar la documentación de la práctica antes de la incorporación.',
      },
      {
        id: 'entidades', fuentes: 'reglamento contacto equipo',
        respuesta: 'SocialFECEM colabora prioritariamente con entidades del tercer sector, sin ánimo de lucro o con una finalidad social clara. Pueden plantear una necesidad para un TFG, una actividad de aula o prácticas. Para TFG y aula, envía al equipo el objetivo y el resultado esperado. Para prácticas, contacta primero con UNIVERSA. El equipo valora la necesidad social y el aprendizaje previsto. No dispongo de un catálogo actualizado de entidades con plazas.',
      },
      {
        id: 'ausenciaEntidad', fuentes: 'entidades estudiantes practicas',
        respuesta: 'Si la persona seleccionada no acude el primer día de prácticas, comprobad con ella qué ha ocurrido y comunicad la incidencia a UNIVERSA por el canal oficial. Avisad también al tutor académico. UNIVERSA indica que el estudiante debe escribir a universa@unizar.es si no empieza. Antes de aplazar el inicio o sustituir a la persona, consultad cómo afecta al Anexo I. No incluyáis datos personales en el chat.',
      },
      {
        id: 'bolsa', fuentes: 'ofertaCV entidades',
        respuesta: 'La entidad puede ofrecer una bolsa o ayuda al estudio. En la oferta de prácticas se indica como importe bruto mensual. Confirmad si hay remuneración y acordad las condiciones finales con la persona seleccionada antes de trasladarlas a UNIVERSA.',
      },
    ],
  },
  // #endregion

  // #region Profesorado y proyectos de aula
  {
    titulo: 'Profesorado y proyectos de aula',
    claves: 'profesores tutorias docente aps aprendizaje servicio alumnado tfepe',
    entradas: [
      {
        pregunta: 'Soy docente, ¿cómo me incorporo al equipo de SocialFECEM?',
        id: 'adhesion', fuentes: 'reglamento contacto',
        respuesta: 'Según el apartado 5 del Reglamento SocialFECEM de la Universidad de Zaragoza, el profesorado de la Facultad o vinculado a ella debe participar en un proyecto de Aprendizaje-Servicio de la Facultad y expresar su interés por correo o solicitud formal a coordinación para ser miembro. Según la guía docente interna, la implicación es voluntaria y progresiva, según disponibilidad y sin carga docente adicional obligatoria. Se colabora en la coordinación y en la relación con entidades. Es posible colaborar puntualmente sin incorporarse al grupo.',
      },
      {
        pregunta: '¿Puedo tutelar un TFG sin pertenecer al grupo?',
        id: 'colaboracionDocente', fuentes: 'reglamento contacto equipo',
        respuesta: 'No es necesario pertenecer al grupo estable para tutelar un TFG, supervisar prácticas o colaborar puntualmente en una asignatura. Acuerde con la entidad una necesidad real y comunique la vinculación al equipo de SocialFECEM. En prácticas, la formalización corresponde a UNIVERSA.',
      },
      {
        pregunta: 'Soy docente. ¿Cómo oferto una línea de TFG?',
        id: 'ofertarLinea', fuentes: 'tfgCurso reglamento contacto equipo',
        respuesta: 'Como docente, contacte con la entidad social para concretar la necesidad real, los objetivos formativos y el resultado esperado. En una línea de TFG se recomienda incluir SocialFECEM en el título y en la descripción. Indique el tipo de trabajo y si la entidad la elige el docente o el estudiante. Si la propone el estudiante, compruebe con la entidad que el trabajo responde a una necesidad real. Identifique la propuesta y comuníquela al equipo de coordinación. La tutoría y la evaluación corresponden al profesorado.',
      },
      {
        pregunta: '¿Cómo planteo una actividad en mi asignatura?',
        id: 'aulaDocente', fuentes: 'contacto aula equipo',
        respuesta: 'Para vincular una actividad de aula a SocialFECEM debe haber contacto con la entidad y una necesidad real. Un supuesto ficticio por sí solo no cumple ese criterio. Acuerde qué servicio se prestará, qué aprendizaje se evaluará, el calendario y cómo se devolverán los resultados. Comunique la propuesta al equipo. Puede colaborar de forma puntual sin incorporarse al grupo estable.',
      },
      {
        pregunta: '¿Cuáles son las fases del Aprendizaje-Servicio?',
        id: 'fases', fuentes: 'aula reglamento',
        respuesta: 'El material propone tres etapas de Aprendizaje-Servicio con 7 pasos.\nPreparación. 1. Esbozar la idea, el servicio y el aprendizaje. 2. Establecer alianzas y acordar con la entidad sus necesidades. 3. Planificar el trabajo.\nRealización. 4. Preparar al grupo. 5. Ejecutar y documentar el servicio. 6. Cerrar y evaluar con la entidad.\nEvaluación. 7. Hacer una evaluación multifocal del aprendizaje, los socios, el proyecto y la coordinación.\nEl acuerdo escrito sencillo con los socios no sustituye al convenio de prácticas con UNIVERSA cuando corresponde.',
      },
      {
        pregunta: 'Como tutor académico, ¿dónde consulto la memoria de prácticas?',
        id: 'documentacionTutor', fuentes: 'tfepe calificar tutores facultad',
        respuesta: 'El tutor académico entra en SIGMA, aplicación TFEPE («Trab. Fin estudios y Pr. Empresa»). Seleccione el curso y la práctica. Puede descargar la memoria con la valoración del estudiante cuando este la suba y consultar el cuestionario del tutor externo cuando lo cumplimente. La nota numérica global de la última pantalla corresponde a la valoración externa. La calificación académica definitiva de prácticas curriculares se registra en el Campus Docente SIGMA (CDS), en «Calificaciones» y «Calificar finales».',
      },
      {
        pregunta: '¿Quién elige la entidad cuando un docente propone una línea de TFG?',
        id: 'tutorPropuesta', fuentes: 'reglamento contacto equipo',
        respuesta: 'Si el docente elige la entidad para el TFG, contacte con ella y concrete la necesidad y los objetivos. Si la propone el estudiante, compruebe que la necesidad es real y preséntese a la entidad. Consulte con coordinación si ya hay un contacto previo y comunique la colaboración para vincular el trabajo formalmente a SocialFECEM.',
      },
      {
        pregunta: '¿Cómo se evalúa el Aprendizaje-Servicio?',
        id: 'multifocal', fuentes: 'aula reglamento',
        respuesta: 'La evaluación multifocal de ApS combina la valoración del grupo y de los aprendizajes individuales, la colaboración con la entidad y otros socios, la calidad del proyecto y la autoevaluación de quien lo ha coordinado. Una forma de aplicarla es contrastar el trabajo del alumnado con la utilidad percibida por la entidad. No define por sí sola la nota académica.',
      },
      {
        pregunta: 'Soy docente, ¿dónde registro la nota de prácticas?',
        id: 'calificaciones', fuentes: 'tutores calificar tfepe facultad',
        respuesta: 'Para prácticas curriculares, TFEPE permite consultar documentos. La calificación se introduce en el Campus Docente SIGMA (CDS). La guía técnica enlazada por la Facultad indica «Tutor» → asignatura → «Calificaciones» → «Calificar finales». Guarde la nota y revise el traspaso al acta individual en «Actas de examen». Respete los periodos oficiales de evaluación y remita el informe final a Secretaría. Confirme con ella el cierre del acta.',
      },
      {
        id: 'indicadores', fuentes: 'reglamento',
        respuesta: 'El apartado 7 del Reglamento SocialFECEM (2022) fija estándares de calidad. No acredita resultados alcanzados. CC1 y CC2 buscan una satisfacción superior a 3 en una escala de 1 a 5, sin datos previos. Los mide cada curso el comité académico. CC1 incluye estudiantes, egresados y entidades en prácticas con convenio UNIVERSA. CC2 consulta al alumnado de TFG y asignaturas. El comité organizador mide semestralmente CC3 (90 % de difusión previa, actividades difundidas en web o redes divididas entre el total de actividades y multiplicadas por 100) y CC6 (95 % de solicitudes de información del alumnado atendidas por correo, sin plazo de respuesta especificado). CC4 marca al menos 1 reunión de miembros por semestre a cargo de coordinación y adjunto. En CC5 el comité organizador cuenta por curso académico las visitas al enlace de ofertas de prácticas. No consta una cifra previa ni un umbral para CC5.',
      },
      {
        id: 'reuniones', fuentes: 'reglamento',
        respuesta: 'Según el apartado 5 del Reglamento SocialFECEM de la Universidad de Zaragoza, coordinación convoca a los miembros al menos una vez al semestre. Además, hay dos reuniones por curso con el decano o su representante.',
      },
      {
        id: 'comiteAcademico', fuentes: 'reglamento',
        respuesta: 'El apartado 5 del Reglamento SocialFECEM de la Universidad de Zaragoza prevé un comité académico de 6 a 8 profesores, elegido por coordinación. Los nombramientos duran dos años y se renuevan parcialmente. Valora las propuestas, elige la metodología y asigna tutores académicos.',
      },
      {
        id: 'miembros', fuentes: 'docentes reglamento',
        respuesta: 'SocialFECEM reúne a profesorado de la Facultad de Economía y Empresa o vinculado a ella que participa en Aprendizaje-Servicio. El directorio permite localizar profesorado por nombre o área. El apartado 5 del Reglamento SocialFECEM de la Universidad de Zaragoza describe la coordinación y los comités académico y organizador.',
      },
      {
        id: 'tutoria', fuentes: 'reglamento contacto',
        respuesta: 'Para tutorizar prácticas, formalícelas con UNIVERSA e indique la vinculación a SocialFECEM. Para dirigir un TFG, acuerde con el estudiante y la entidad el objetivo y comuníquelo al equipo. Según el apartado 5 del Reglamento SocialFECEM de la Universidad de Zaragoza, el tutor debe orientar, supervisar y evaluar al estudiante, informar a la entidad y entregarle una memoria o informe final.',
      },
      {
        id: 'interlocutor', fuentes: 'equipo estudiantes',
        respuesta: 'En prácticas, UNIVERSA canaliza los trámites y el contacto formal con la entidad. Para un TFG o una actividad de aula, el tutor y el equipo SocialFECEM pueden coordinar la relación con la entidad. Acuerda con ellos quién hará el primer contacto.',
      },
      {
        id: 'profesorado', fuentes: 'docentes equipo',
        respuesta: 'Puedes consultar el directorio del profesorado por nombre o área y abrir su perfil institucional. Pedir orientación no te compromete ni implica una asignación de tutor. Si necesitas ayuda para elegir área, escribe a socialfecem@unizar.es.',
      },
      {
        id: 'clases', fuentes: 'aula docentes',
        respuesta: 'En el aula se pueden analizar datos agregados, elaborar estudios de mercado o diseñar campañas de sensibilización para una entidad social. La web recoge experiencias en Investigación de Mercados II, Macroeconomía III y Marketing Público y no Lucrativo. Confirma las asignaturas que participan este curso con el profesorado.',
        sugerencias: ['Asignaturas de ejemplo', 'Fases del ApS', 'Actividades con A Vecinal'],
      },
      {
        id: 'aps', fuentes: 'aula reglamento',
        respuesta: 'El Aprendizaje-Servicio (ApS) combina objetivos de aprendizaje con un servicio útil para la comunidad. Se puede aplicar en asignaturas, TFG y prácticas. El profesorado y una entidad concretan una necesidad real y un trabajo vinculado a los contenidos académicos. Para prácticas hay que acudir a UNIVERSA.',
        sugerencias: ['Fases del ApS', 'Asignaturas de ejemplo'],
      },
      {
        id: 'docencia', fuentes: 'contacto docentes',
        respuesta: 'Puede tutelar TFG o prácticas e incorporar proyectos de aula sin pertenecer al grupo estable. Contacte con la entidad para identificar una necesidad real y acordar los objetivos. Indique la vinculación a SocialFECEM y comuníquela al equipo. La tutoría y evaluación académicas corresponden al profesorado. Para incorporarse al grupo, escriba a coordinación.',
        sugerencias: [
          'Colaboración puntual como docente',
          'Unirme al grupo como docente',
          'Proponer una actividad en mi asignatura',
        ],
      },
      {
        id: 'colaboradorPuntual', fuentes: 'reglamento contacto equipo',
        respuesta: 'Dirigir un TFG o colaborar en una actividad puntual no acredita por sí solo la pertenencia al equipo estable de SocialFECEM. Para incorporarse, contacte con la coordinación. La participación es voluntaria y progresiva. Al proponer una actividad puntual, comunique la necesidad de la entidad y cómo se vincula al proyecto.',
      },
      {
        id: 'ejemplosClase', fuentes: 'aula docentes',
        respuesta: 'Hay ejemplos de aula en Marketing Público y No Lucrativo (MIM), Microeconomía I (ADE), Macroeconomía III (Economía) y Fundamentos de Economía (Periodismo). El listado de SocialFECEM indica cuándo se incorporaron al proyecto. Confirma las actividades de este curso con tu profesorado.',
        sugerencias: ['Asignaturas de MIM', 'Asignaturas de ADE', '¿Cómo plantear un proyecto de aula?'],
      },
      {
        id: 'contactoPrevio', fuentes: 'reglamento contacto equipo',
        respuesta: 'Antes del primer contacto, consulte con el equipo de coordinación de SocialFECEM si ya hay una relación con la entidad. Si no existe, preséntese, explique la propuesta, contraste la necesidad real y acuerde una persona de referencia. Para una práctica, el trámite formal corresponde a UNIVERSA.',
      },
      {
        id: 'reflexion', fuentes: 'aula reglamento',
        respuesta: 'Oriente la reflexión antes, durante y después del servicio. Pregunte al alumnado qué necesidad ha identificado con la entidad, qué ha aprendido y aplicado, qué dificultades ha encontrado y cómo sabe qué impacto ha tenido la actividad. Contraste el resultado con la entidad y recoja qué cambiarían en otra edición.',
      },
      {
        id: 'organizador', fuentes: 'reglamento equipo',
        respuesta: 'El comité organizador, elegido por coordinación, gestiona las relaciones con estudiantes, entidades y colaboradores. Apoya la difusión con la Delegación de Estudiantes, el POUZ de la Facultad, la web y las redes sociales. El comité académico valora y sigue las propuestas (Reglamento SocialFECEM, apartado 5).',
      },
      {
        id: 'eleccion', fuentes: 'reglamento',
        respuesta: 'Según el apartado 5 del Reglamento SocialFECEM, el decano nombra a la coordinación y a su adjunto a propuesta de una votación mayoritaria de los miembros. Se exige experiencia liderando un proyecto de innovación social de la Facultad basado en ApS. El mandato es de un año, renovable por otro.',
      },
      {
        id: 'bajaMiembro', fuentes: 'reglamento equipo',
        respuesta: 'El apartado 5 del Reglamento contempla la posible baja tras dos cursos sin dirigir proyectos ni tutorizar prácticas o trabajos de ApS, o sin participar activamente en las reuniones y actividades de coordinación. No establece una baja automática por faltar a una reunión. Consulte el caso con el equipo.',
      },
      {
        id: 'profesional', fuentes: 'reglamento equipo',
        respuesta: 'El Reglamento SocialFECEM contempla la participación como tutor de profesionales en activo de economía y empresa que se comprometan a orientar, acompañar y supervisar al alumnado. Consulte la propuesta con el equipo. La tutoría del proyecto no equivale a una designación automática como tutor académico de prácticas o director de TFG.',
      },
      {
        id: 'semestres', fuentes: 'reglamento estudiantes',
        respuesta: 'El Reglamento SocialFECEM recoge un compromiso de participación de al menos un semestre académico. Eso no fija la duración de cada práctica. Las curriculares se rigen por la asignatura y las extracurriculares tienen entre 100 y 500 horas por curso. Confirma el encaje de tu calendario con el equipo y los trámites con UNIVERSA.',
      },
    ],
  },
  // #endregion

  // #region Horas, créditos y planes de estudio
  {
    titulo: 'Horas, créditos y planes de estudio',
    claves: 'codigo carga asignatura semestral anual cursar facultad presencial autonomo universidad ects',
    entradas: [
      {
        pregunta: '¿Cuántas horas de prácticas son en ADE, planes 448 y 696?',
      },
      {
        pregunta: '¿Cómo cambian las prácticas de MIM entre los planes 450 y 679?',
      },
      {
        pregunta: '¿Cuántas horas de prácticas son en FICO?',
      },
      {
        pregunta: '¿Cuántas horas duran las prácticas de Economía?',
      },
      {
        pregunta: '¿Cómo es el Prácticum de DADE en los planes 432 y 710?',
      },
      {
        pregunta: '¿Cuántas horas de prácticas figuran en International Business?',
      },
      {
        pregunta: '¿Cuentan las prácticas curriculares para el límite de 500 horas de extra?',
        id: 'sumaHoras', fuentes: 'entidades estudiantes proceso',
        respuesta: 'UNIVERSA fija entre 100 y 500 horas de prácticas extracurriculares por curso académico y un máximo de 500 en la misma entidad. Las curriculares matriculadas y las estancias específicas de TFG o TFM no entran en ese cómputo. Se pueden combinar modalidades cumpliendo los requisitos de cada una. Antes de encadenarlas o ampliar horas, confirma con UNIVERSA el cómputo y la documentación.',
      },
      {
        pregunta: '¿Cuántos créditos tiene el TFG de MIM?',
      },
      {
        pregunta: '¿Cuántos TFG hay en DADE y de cuántos créditos son?',
      },
      {
        id: 'horas', fuentes: 'normativa estudiantes',
        respuesta: 'Puedes hacer prácticas en verano si lo permite tu modalidad, dentro del curso de matrícula. Como orientación para las curriculares, 10 ECTS en MIM equivalen a 200 horas presenciales y 12 ECTS en ADE a 240. La Facultad establece 20 horas presenciales y 5 de trabajo autónomo por crédito. Hay asignaturas más cortas. Confirma los créditos y el calendario con tu plan y UNIVERSA. Las extracurriculares duran de 100 a 500 horas por curso.',
      },
      {
        id: 'estanciaHoras', fuentes: 'estudiantes entidades practicas',
        respuesta: 'La orientación para el profesorado de SocialFECEM no fija un número de horas para la estancia específica de TFG. Esta indicación viene del proyecto. Por su parte, UNIVERSA publica límites en meses según los ECTS y el destino. No conviertas esos créditos en horas de prácticas curriculares. Consulta con UNIVERSA la dedicación y las condiciones de tu estancia antes de acudir a la entidad.',
      },
      {
        id: 'dade', fuentes: 'tfgNorma tfgCurso',
        respuesta: 'Según el artículo 7 de la Facultad, la oferta del programa conjunto Derecho-ADE se calcula por separado, pero su alumnado selecciona el TFG conjuntamente con ADE. Consulta las líneas del curso y confirma con tu coordinación el procedimiento aplicable a tu trabajo.',
      },
    ],
  },
  // #endregion

  // #region Situaciones especiales de prácticas
  {
    titulo: 'Situaciones especiales de prácticas',
    claves: 'incidencia anexo cambio condiciones empleo seguro reconocimiento',
    entradas: [
      {
        pregunta: '¿Puedo hacer prácticas donde ya tengo contrato laboral?',
        id: 'contrato', fuentes: 'normativa estudiantes',
        respuesta: 'Para una asignatura de prácticas curriculares de grado en esta Facultad no puedes mantener una relación contractual con esa entidad durante las prácticas (art. 7.d). Si ya tienes contrato allí, consulta tu caso con la Facultad y UNIVERSA antes de matricularte o aceptar la propuesta.',
      },
      {
        pregunta: '¿Qué hago si las prácticas coinciden con una clase?',
        id: 'horario', fuentes: 'normativa estudiantes',
        respuesta: 'La matrícula de prácticas curriculares no da derecho a un cambio de turno. Debes compatibilizar el horario con el resto de asignaturas (Facultad, art. 8). Revisa los horarios antes de aceptar la oferta. Si la práctica ya está formalizada, consulta con la entidad y UNIVERSA antes de cambiar el Anexo I.',
      },
      {
        pregunta: '¿Y si no puedo empezar las prácticas?',
        id: 'noInicio', fuentes: 'estudiantes practicas',
        respuesta: 'Si no vas a comenzar la práctica, avisa a UNIVERSA por correo en universa@unizar.es e informa a la entidad y a tu tutor cuanto antes. Si estás matriculado en prácticas curriculares, consulta también con la Facultad las consecuencias de la renuncia.',
      },
      {
        pregunta: '¿Cómo hago prácticas en un departamento de la Universidad?',
        id: 'solicitudUZ', fuentes: 'estudiantes unidad',
        respuesta: 'Cuando la práctica se realiza en una unidad o instalación de la Universidad de Zaragoza, el responsable de la unidad cumplimenta el formulario específico de UNIVERSA. Si eres estudiante, coordínate con esa unidad y avisa a UNIVERSA. Espera a que se formalice la documentación antes de empezar.',
      },
      {
        pregunta: '¿Cómo se tramitan las prácticas en el extranjero?',
        id: 'solicitudEspecial', fuentes: 'estudiantes entidades',
        respuesta: 'En una autocandidatura, UNIVERSA remite al formulario «Datos Práctica» para el Gobierno de Aragón, el Servicio Aragonés de Salud y entidades en el extranjero. La entidad cumplimenta el formulario indicado en «Prácticas de estudiante». Para el Ayuntamiento de Zaragoza, la página de entidades indica también un formulario específico. Confirma el procedimiento con UNIVERSA.',
      },
      {
        pregunta: '¿Qué seguro tengo durante las prácticas?',
        id: 'seguro', fuentes: 'estudiantes reglamento',
        respuesta: 'El apartado 5 del Reglamento SocialFECEM de la Universidad de Zaragoza contempla los riesgos de accidente y responsabilidad derivados de la actividad. Confirma con UNIVERSA la cobertura de tu modalidad y comprueba que la actividad esté formalizada antes de incorporarte a la entidad. El asistente no puede confirmar una cobertura individual. La entidad puede pedirte que acredites el seguro aplicable.',
      },
      {
        pregunta: '¿Hay un máximo de horas por semana en las prácticas de estudiante?',
        id: 'jornada', fuentes: 'estudiantes entidades practicas',
        respuesta: 'No tengo verificado un máximo diario o semanal único para todas las prácticas de estudiante. El intervalo de 100 a 500 horas de las extracurriculares es por curso académico. Antes de aceptar, acuerda los días, las horas diarias y el total con la entidad y pide a UNIVERSA que confirme la compatibilidad y lo recoja en el Anexo I.',
      },
      {
        pregunta: '¿Puedo hacer prácticas extracurriculares en la propia Universidad?',
        id: 'extraUZ', fuentes: 'unidad estudiantes',
        respuesta: 'Para una práctica extracurricular en la propia Universidad de Zaragoza, el formulario de UNIVERSA indica al menos 100 horas por práctica, un máximo de 500 por curso y 500 en la misma entidad, y hasta 6 meses. Para las no remuneradas en estas unidades indica al menos 20 horas por semana. El responsable de la unidad cumplimenta la solicitud. Confirma con UNIVERSA la matrícula y los requisitos de tu titulación.',
      },
      {
        id: 'estanciaUZ', fuentes: 'unidad estudiantes',
        respuesta: 'Para estancias de TFG o TFM en una unidad de la propia Universidad de Zaragoza, el formulario de UNIVERSA indica entre 20 y 35 horas semanales en las no remuneradas. Los máximos de esa ficha son 4 meses hasta 6 ECTS, 6 meses por encima de 6 y hasta 15 ECTS y 8 meses por encima de 15. El responsable de la unidad tramita la solicitud. Si es en una entidad externa, consulta a UNIVERSA las condiciones específicas.',
      },
      {
        id: 'conveniosDistintos', fuentes: 'estudiantes modelos equipo',
        respuesta: '¿Te refieres al convenio para hacer prácticas o a una estancia específica para TFG? UNIVERSA gestiona el de prácticas. Si vas a acudir a la entidad solo para el TFG, consulta con la dirección y UNIVERSA si procede formalizar esa estancia. El formulario de SocialFECEM no sustituye ninguno de esos trámites.',
        sugerencias: ['Convenio para prácticas', 'Convenio de TFG', 'TFG + prácticas'],
      },
    ],
  },
  // #endregion

  // #region Otras dudas de TFG y TFM
  {
    titulo: 'Otras dudas de TFG y TFM',
    claves: 'tribunal evaluacion defensa tema normas revision expediente convocatoria',
    entradas: [
      {
        pregunta: '¿Cómo mantengo el mismo director de TFG del curso anterior?',
        id: 'continuidad', fuentes: 'tfgCurso tfgNorma',
        respuesta: 'La asignación de tema y director de TFG vale para el curso de la elección. Si no lo has terminado debes matricularte de nuevo. Si el mismo tema y dirección no aparecen en la oferta o se han agotado las plazas, puedes solicitar excepcionalmente la continuidad con el visto bueno de la dirección. La Comisión de Garantía de Calidad de Grado decide sobre la solicitud.',
      },
      {
        pregunta: '¿Puedo hacer el TFG con una compañera?',
        id: 'grupo', fuentes: 'tfgNorma tfgCentro',
        respuesta: 'La regla general es un trabajo individual. Excepcionalmente se puede realizar por dos estudiantes si el departamento lo prevé y justifica en la propuesta. Para más de dos hace falta autorización de la Comisión de Garantía de Calidad correspondiente. La memoria debe justificar el trabajo conjunto y añadir un plan que permita evaluar la contribución individual (art. 3).',
      },
      {
        pregunta: '¿Puede codirigir mi TFG una persona de la entidad?',
        id: 'externo', fuentes: 'tfgNorma tfgCentro',
        respuesta: 'El tutor de una entidad no se convierte automáticamente en director del TFG. La dirección debe cumplir las condiciones académicas del artículo 6. Para profesionales de reconocido prestigio, la Comisión puede permitir la dirección con informe razonado favorable. Si no se cumplen las condiciones, debe designarse personal docente o investigador de la Universidad que sí las cumpla. El límite es de tres codirectores, incluido el ponente si procede.',
      },
      {
        pregunta: '¿Puedo defender el TFG en inglés?',
        id: 'ingles', fuentes: 'tfgCurso tfgCentro',
        respuesta: 'Para 2026-27, la página de la Facultad reserva la defensa del TFG en inglés al alumnado matriculado en el grupo de Administración y Dirección de Empresas (ADE) en inglés. Confirma tu caso con Secretaría si tu titulación tiene un régimen específico. La lengua de la memoria escrita y la del resumen son cuestiones distintas. Revisa la guía de tu asignatura antes de redactar.',
      },
      {
        pregunta: '¿Cómo pido matrícula de honor en el TFG?',
        id: 'honorTFG', fuentes: 'tfgCurso tfgNorma',
        respuesta: 'Para optar a matrícula de honor en el TFG de la Facultad necesitas al menos 9 en la evaluación previa, el aval firmado del director y una defensa pública ante tribunal. En 2026-27 se indica presentar la solicitud firmada por estudiante y director en el Registro Electrónico el día siguiente a conocer la nota. En el calendario figuran como topes el 8 de marzo, 25 de junio y 13 de septiembre de 2027 según convocatoria. El tribunal se reúne el 17 y 18 de marzo, 5 y 6 de julio o 23 y 24 de septiembre, respectivamente. Confirma las fechas con la Facultad. No se concede automáticamente.',
      },
      {
        pregunta: '¿Cómo reclamo la nota del TFG?',
        id: 'revisionTFG', fuentes: 'tfgNorma tfgCentro',
        respuesta: 'Según el artículo 14 de la Facultad, la revisión de la nota del TFG o TFM tiene lugar en los siete días lectivos siguientes a su comunicación. Si asistes a la revisión y no has solicitado la expedición del título, puedes presentar un escrito razonado al decanato en los tres días lectivos siguientes a la revisión para pedir un nuevo tribunal. Confirma enseguida los plazos con Secretaría.',
      },
      {
        pregunta: '¿Puedo defender el TFG si me faltan las notas de movilidad?',
        id: 'movilidad', fuentes: 'tfgCurso tfgCentro',
        respuesta: 'Si has realizado una estancia de movilidad y faltan calificaciones, la Facultad ofrece un impreso para solicitar la defensa condicionada del TFG. La validez queda sujeta a la comprobación posterior de los requisitos. Si no se cumplen, la defensa carece de validez académica y hay que repetirla en otra convocatoria. Consulta el trámite con Secretaría.',
      },
      {
        pregunta: 'No consigo director para mi TFM. ¿A quién acudo?',
        id: 'dirigeTFM', fuentes: 'tfgNorma tfgCentro',
        respuesta: 'Para un TFM, contacta con la dirección de la línea. Si no consigues director, puedes presentar una solicitud a la coordinación del máster. La Facultad establece un máximo de 30 días naturales para resolver y asignar dirección y tema si hace falta (art. 8.2). No es el procedimiento de elección de TFG.',
      },
      {
        id: 'tfm', fuentes: 'tfgCentro equipo',
        respuesta: 'Si te interesa un TFM relacionado con una entidad social, consulta primero con la coordinación de tu máster y el equipo de SocialFECEM. No puedo confirmar el encaje de tu programa ni aplicar sin más las condiciones del TFG. Presenta la necesidad de la entidad, el resultado previsto y las condiciones académicas de tu máster.',
      },
      {
        id: 'idiomaTFM', fuentes: 'tfgCentro',
        respuesta: 'No tengo verificado el idioma de la memoria de tu TFM. Confirma la guía de la asignatura con la dirección y la coordinación de tu máster antes de redactarla.',
      },
    ],
  },
  // #endregion

  // #region Guías docentes y preparación del TFG
  {
    titulo: 'Guías docentes y preparación del TFG',
    claves:
      'evaluacion guia memoria presentacion encuestas etica entrevista biblioteca tribunal deposito universidad',
    entradas: [
      {
        pregunta: '¿Cuándo debo entregar el TFG de ADE a mi director?',
      },
      {
        pregunta: '¿Cuándo mando la memoria del TFG de MIM a mi tutor?',
      },
      {
        pregunta: '¿Cómo se calcula la nota del TFG de Economía?',
      },
      {
        pregunta: '¿Qué peso tiene la defensa del TFG de FICO?',
      },
      {
        pregunta: '¿Cómo se evalúa el TFG de Derecho en DADE?',
      },
      {
        pregunta: '¿Dónde encuentro el modelo de portada del TFG?',
      },
      {
        pregunta: '¿Puedo hacer una encuesta para el TFG?',
      },
      {
        pregunta: '¿Se puede solicitar la defensa telemática de un TFG?',
      },
      {
        pregunta: '¿Cómo deposito el TFM?',
        id: 'depositoTFM', fuentes: 'tfgNorma tfgCentro biblioteca',
        respuesta: 'Para el TFM, el artículo 10 de la Facultad exige entregar la memoria a la dirección y obtener su firma en la solicitud. Haz el depósito electrónico en Deposita y presenta en SOLICIT@ la solicitud y el resguardo. Una vez depositado no podrás modificarlo. La dirección remite a Secretaría un informe orientativo para el tribunal. Confirma las fechas y condiciones con la coordinación de tu máster, sin aplicar el calendario de TFG.',
      },
      {
        id: 'podTFG', fuentes: 'tfgNorma',
        respuesta: 'El artículo 8.3 prevé el reconocimiento de la dirección de TFG o TFM en el Plan de Ordenación Docente (POD) conforme a la normativa de la Universidad. Cuando se comparte la dirección, se distribuye de forma proporcional al número de codirectores. Confirme con su departamento el cómputo.',
      },
    ],
  },
  // #endregion

  // #region Más dudas sobre las prácticas
  {
    titulo: 'Más dudas sobre las prácticas',
    claves: 'convenios teletrabajo compatibles contrato informes evaluacion cierre actas terminar solicitud',
    entradas: [
      {
        pregunta: '¿Cómo encuentro ofertas de SocialFECEM en SIGMA?',
        id: 'ofertaSocial', fuentes: 'estudianteCV estudiantes entidades',
        respuesta: 'En SIGMA consulta «Inscripción alumno». Para 2026-27 el manual indica tipo 17, año 26/27 y convocatoria 295. Deja los demás filtros sin marcar y pulsa «Aceptar». Revisa los títulos y tareas. El proyecto recomienda incluir SocialFECEM en el título de la oferta, pero no tengo verificado un filtro específico. Si no aparece, consulta a UNIVERSA y al equipo. No puedo confirmar si hay plazas abiertas.',
        sugerencias: ['¿Qué días me inscribo en las ofertas?', 'Ya tengo entidad para prácticas'],
      },
      {
        pregunta: '¿Dónde veo las entidades que tienen convenio?',
        id: 'entidadesActuales', fuentes: 'estudiantes entidades equipo',
        respuesta: 'No tengo un listado actualizado de convenios o plazas por entidad. Para ver ofertas de prácticas entra en SIGMA desde UNIVERSA. Si tienes una entidad concreta, pide a UNIVERSA que confirme su convenio y la vía de autocandidatura. El equipo de SocialFECEM puede orientarte sobre el encaje social. Una colaboración pasada no garantiza que haya plazas.',
      },
      {
        pregunta: '¿Puedo elegir una ONG aunque no aparezca en el listado?',
        id: 'proponerEntidad', fuentes: 'estudiantes docentes equipo',
        respuesta: 'Puedes plantear una entidad con una necesidad social concreta aunque no figure entre los ejemplos. El equipo valorará el encaje. Para prácticas, empieza con UNIVERSA y consulta la autocandidatura. Para un TFG acuerda el proyecto con tu tutor y la entidad, y comunica la propuesta al equipo para tramitar la vinculación.',
        sugerencias: ['Ya tengo entidad para prácticas', 'Cómo busco una entidad para mi TFG'],
      },
      {
        pregunta: '¿Puedo hacer las prácticas en remoto?',
        id: 'lugarPracticas', fuentes: 'estudiantes entidades',
        respuesta: 'No puedo confirmar que esa ubicación o modalidad esté autorizada para tu práctica. Antes de aceptar, plantea el lugar de realización, la modalidad, el horario y la supervisión a la entidad y a UNIVERSA. Si es curricular, consulta también a la Facultad. Que las condiciones queden acordadas y formalizadas antes de empezar. Si cambian después, comunícalo a UNIVERSA.',
      },
      {
        pregunta: '¿Puedo trabajar en otra empresa a la vez que hago las prácticas?',
        id: 'compatibilidadTrabajo', fuentes: 'estudiantes normativa',
        respuesta: 'Si trabajas en otra empresa, comprueba con la Facultad y UNIVERSA la compatibilidad de los horarios, el seguimiento y los requisitos antes de aceptar. No tengo verificada una autorización general. Para las prácticas curriculares en la misma empresa donde existe relación contractual, consulta específicamente la normativa de la Facultad.',
      },
      {
        pregunta: '¿Puedo seguir en prácticas después de aprobar todo el grado?',
        id: 'practicas',
      },
      {
        pregunta: '¿Cuántos días tengo para enviar la memoria de prácticas?',
        id: 'plazoMemoria', fuentes: 'normativa tutores cuestionario',
        respuesta: 'Para las curriculares, el artículo 12 prevé entregar la memoria de prácticas al tutor académico y exponerla en la reunión final. No tengo verificado un número de días común contado desde la última jornada. Acuerda la fecha con tu tutor antes de terminar y comprueba el cierre de actas. El manual de SIGMA permite subir la memoria y avisar al tutor o enviársela por correo.',
      },
      {
        pregunta: '¿Dónde consulto mi nota de prácticas?',
        id: 'notaPracticas', fuentes: 'normativa tutores facultad',
        respuesta: 'En curriculares, el PDI tutor evalúa y comunica la calificación final al estudiante por el correo universitario. Debe cumplimentar el acta y enviar el informe de evaluación a Secretaría dentro del plazo. La valoración de la entidad es uno de los elementos de la nota, junto con las reuniones, el informe intermedio, la memoria y la exposición (arts. 12 y 13).',
      },
      {
        pregunta: '¿Busco prácticas en UNIVERSA o en el portal de empleabilidad?',
        id: 'portal', fuentes: 'estudiantes entidades',
        respuesta: 'Para consultar y solicitar ofertas como estudiante, ve a «Prácticas de estudiante» de UNIVERSA y pulsa «Entrar en SIGMA». La otra ruta aparece en el apartado de UNIVERSA para entidades colaboradoras, donde se enlaza «Acceso empresa» al portal de empleabilidad para las entidades. Si ya has acordado la práctica, la entidad la solicita y tú lo comunicas a UNIVERSA. Abajo tienes las dos páginas oficiales.',
      },
      {
        id: 'aclararTutor', fuentes: 'docentes estudiantes',
        respuesta: 'Para un TFG necesitas dirección académica y colaboración con la entidad. En prácticas hay tutoría académica y de la entidad. En una actividad de aula te orienta el profesorado de la asignatura. ¿Qué modalidad te interesa?',
        sugerencias: [
          'Cómo elegir una línea de TFG',
          '¿Puedo elegir tutor de prácticas?',
          'Actividades de aula',
        ],
      },
      {
        id: 'tutorPrivado', fuentes: 'docentes estudiantes equipo',
        respuesta: 'No puedo identificar a tu tutor ni consultar tu expediente. Para prácticas curriculares consulta la asignación con la Facultad y UNIVERSA. Para un TFG revisa la elección de tema y dirección de tu titulación en Moodle. El directorio del profesorado sirve para pedir orientación, pero no acredita una asignación.',
      },
      {
        id: 'tutoresPractica', fuentes: 'normativa entidades',
        respuesta: 'El tutor de la entidad acompaña al estudiante en el puesto, facilita información y valora la actividad. En las prácticas curriculares, el tutor académico supervisa las condiciones y las tareas, convoca las reuniones, hace el seguimiento y evalúa. Contacta con ambos al inicio y si surge alguna incidencia.',
      },
      {
        id: 'pdiParcial', fuentes: 'normativa',
        respuesta: 'El artículo 10 de la normativa de prácticas curriculares de grado de la Facultad permite al PDI a tiempo parcial actuar como tutor si cuenta con un informe razonado y favorable de la Comisión de Garantía de Calidad de la titulación. Consulte el procedimiento con la Facultad antes de confirmar la tutoría.',
      },
      {
        id: 'podPracticas', fuentes: 'normativa',
        respuesta: 'El artículo 10.4 de la normativa de la Facultad prevé el reconocimiento de la tutela de prácticas curriculares en la ficha del Plan de Ordenación Docente (POD), en los términos que establezca la Universidad. Confirme el cómputo con su departamento. La pertenencia a SocialFECEM por sí sola no determina horas de POD.',
      },
      {
        id: 'resultadoEntidad', fuentes: 'tfepe normativa',
        respuesta: 'En SIGMA → TFEPE seleccione el curso y la práctica. La última pantalla del cuestionario muestra la calificación numérica global del tutor externo cuando ya ha respondido. No es la nota definitiva. El tutor académico tiene en cuenta el informe de la entidad, las reuniones, el informe intermedio, la memoria y su exposición.',
      },
      {
        id: 'justificanteTutor', fuentes: 'documento entidades',
        respuesta: 'En el formulario de documento acreditativo de UNIVERSA, seleccione su perfil de tutor académico o tutor de entidad. Para el «Hace constar» del tutor de entidad se pide el cuestionario de evaluación. Si utilizó el de una Facultad o Escuela, el formulario contempla adjuntarlo. Utilice el canal oficial para la documentación.',
      },
    ],
  },
  // #endregion

  // #region Colaboración con entidades
  {
    titulo: 'Colaboración con entidades',
    claves: 'organizacion ong asociacion tutor empresa colaboracion propuestas social',
    entradas: [
      {
        pregunta: '¿Qué pasa si mi empresa solo quiere vender más?',
        id: 'finalidad', fuentes: 'contacto equipo',
        respuesta: 'Una necesidad exclusivamente comercial no basta. SocialFECEM prioriza entidades del tercer sector, sin ánimo de lucro o cuya actividad contribuya claramente al bienestar social. Para que el equipo valore el encaje, indicad a quién beneficia la actividad, la necesidad social real y el aprendizaje previsto. El equipo debe confirmar la propuesta antes de seguir con los trámites. Si se plantean prácticas, consultad a UNIVERSA para formalizarlas.',
      },
      {
        pregunta: 'Somos una fundación. ¿Qué debe incluir nuestro primer correo?',
        id: 'propuesta', fuentes: 'contacto equipo',
        respuesta: 'Para una propuesta de colaboración, explicad qué hace la entidad, qué necesidad social real queréis resolver, a quién beneficia, qué podría aprender el alumnado y qué resultado sería útil. Indicad si pensáis en TFG, prácticas o una asignatura y quién acompañará la actividad. Usad el formulario oficial si está disponible o escribid a socialfecem@unizar.es. Para formalizar prácticas, contactad primero con UNIVERSA.',
        sugerencias: [
          'Proponer una actividad de aula',
          'Ofrecer prácticas',
          'Título de la oferta de prácticas',
        ],
      },
      {
        pregunta: '¿Qué compromisos asume la entidad?',
        id: 'compromisoEntidad', fuentes: 'reglamento entidades',
        respuesta: 'El apartado 5 del Reglamento SocialFECEM de la Universidad de Zaragoza recoge los compromisos de la entidad. Contempla un convenio de colaboración, asignar un tutor, facilitar la información necesaria y evaluar la actividad cuando proceda. Confirmad el instrumento aplicable con el equipo. El convenio de prácticas se tramita con UNIVERSA y es distinto del específico de TFG.',
      },
      {
        pregunta: '¿Qué pasa si no se cubre la oferta de prácticas?',
        id: 'publicar', fuentes: 'entidades ofertaCV',
        respuesta: 'La entidad puede introducir la oferta de prácticas en cualquier momento. Los plazos de inscripción son para el alumnado. Tras la validación, la oferta la verá el alumnado matriculado en las titulaciones indicadas. Según el manual de UNIVERSA, si no se cubre seguirá publicada en el siguiente periodo salvo indicación en contrario.',
      },
      {
        id: 'definirOferta', fuentes: 'entidades',
        respuesta: 'Definid qué necesidad social queréis resolver, a quién beneficia y qué aprenderá el estudiante. Por ejemplo, en un banco de alimentos podría revisar el inventario, identificar mermas y proponer mejoras para reducir el desperdicio.\n\nSe recomienda un título con «SocialFECEM» de hasta 70 caracteres y de 3 a 6 tareas. Indicad el resultado esperado, titulaciones, modalidad, fechas, horas diarias, semanales y totales, horario, lugar, tutor y posible ayuda económica. Comprobad el convenio y enviad la oferta a UNIVERSA desde «Acceso empresa» para su validación.',
        sugerencias: ['Borrador de oferta de prácticas', '¿Hay gastos de gestión para la entidad en prácticas?', 'Ya tenemos candidato para prácticas'],
      },
      {
        pregunta: '¿Hay gastos de gestión para la entidad en prácticas?',
        id: 'gastos', fuentes: 'entidades gestionPracticas preciosUniversa exencionesUniversa',
        respuesta: 'Los gastos de gestión dependen de la modalidad y las exenciones.\n• Las curriculares están exentas si el estudiante está matriculado en la asignatura.\n• Para las extracurriculares, UNIVERSA indica 50 € más IVA por Anexo I. Ampliarlo o modificarlo a petición de la entidad puede generar otro cargo.\n\nLa tarifa de UNIVERSA para 2026-27 figura pendiente de actualización. La tabla anterior contemplaba exenciones para ciertas entidades sin ánimo de lucro, limitadas al primer anexo por estudiante en las no públicas. Confirmad vuestro caso en universa@unizar.es. La ayuda al estudiante y la cotización se valoran aparte.',
        sugerencias: ['¿Cómo definir una oferta de prácticas?', '¿Quién cotiza en prácticas?', '¿Cómo publicamos una oferta de prácticas en el portal?'],
      },
      {
        pregunta: '¿Con cuánta antelación comunicamos los datos de selección a UNIVERSA?',
        id: 'cerrarSeleccion', fuentes: 'entidades ofertaCV practicas',
        respuesta: 'Una vez aceptada la práctica, comunicad a UNIVERSA la referencia de la oferta, la persona seleccionada, las fechas de inicio y fin, el horario, las horas totales y, si existe, la ayuda bruta mensual. Hacedlo por canal oficial, nunca en el chat. La página de entidades pide al menos una semana antes del inicio para preparar el Anexo I. Confirmad con UNIVERSA el convenio y el Anexo I firmado y registrado antes de la incorporación.',
      },
      {
        pregunta: 'Redacta una oferta de prácticas para un banco de alimentos',
      },
      {
        pregunta: 'Prepara un borrador de oferta de prácticas para evaluar campañas',
      },
      {
        id: 'areasEntidad', fuentes: 'contacto equipo aula',
        respuesta: 'Según la necesidad social, el alumnado puede analizar datos agregados o encuestas, estudiar las finanzas y la contabilidad de la entidad, revisar procesos internos, planificar una campaña o evaluar el impacto de un proyecto. Son posibilidades orientativas. Acordad con el equipo un resultado útil, un aprendizaje concreto y una persona de apoyo en la entidad.',
      },
      {
        id: 'territorioEntidad', fuentes: 'participar docentes equipo',
        respuesta: 'No tengo verificada una restricción general a entidades de Zaragoza ni una autorización automática para colaborar desde otra localidad. Explicad al equipo de SocialFECEM la ubicación, la necesidad social y cómo se haría el seguimiento. Para un TFG acordad el proyecto con la entidad y la dirección académica y tramitad su vinculación con SocialFECEM. Si hay estancia en la entidad, consultad con UNIVERSA qué formalización corresponde.',
      },
    ],
  },
  // #endregion
]

// Los botones, el índice de preguntas y las respuestas se derivan de las mismas entradas.
export const fichas = Object.create(null)
export const porPregunta = new Map()
export const preguntas = temas.map(({ titulo, entradas, claves }) => {
  const botones = []
  for (const entrada of entradas) {
    const { id, pregunta, respuesta } = entrada
    if (respuesta) {
      if (!id || fichas[id]) throw Error('Identificador ausente o duplicado en la guía: ' + id)
      fichas[id] = entrada
    }
    if (pregunta) {
      botones.push(pregunta)
      if (id) porPregunta.set(pregunta, id)
    }
  }
  return [titulo, botones, claves]
})
