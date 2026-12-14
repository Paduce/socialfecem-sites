// Síntesis que puede circular en la guía pública sin localizadores privados.
import { colaboraciones, marcoColaboraciones } from './registro.js'
import { resumenDefensas } from './ejemplos.js'
import { asignaturasCitadas, textoFolleto } from './folleto.js'
import { normalize } from '../intro.js'

export const materiales = [
  {
    id: 'balanceDefensas',
    titulo: 'Recuento de TFG defendidos por año natural y titulación',
    fuentes: '',
    texto: resumenDefensas,
  },
  {
    id: 'balanceActividades',
    titulo: 'Recuento de colaboraciones, modalidades, convenio y prácticas',
    fuentes: '',
    texto: marcoColaboraciones,
  },
  {
    id: 'metodoLatido',
    titulo: 'Latido Verde · metodología, cuestionario, campo y SPSS',
    fuentes: 'extractosAps equipo',
    texto:
      'En Latido Verde se consultaron fuentes secundarias de entidades sociales y otras organizaciones sobre fases e incentivos de fidelización. En el diseño, 4 grupos de 4 personas prepararon un cuestionario cada uno y consensuaron una versión final de 23 preguntas (17 específicas y 6 de clasificación). En el trabajo de campo, 8 parejas encuestaron durante las horas de mayor afluencia en la tienda en noviembre de 2017 y obtuvieron 91 encuestas válidas. Todo el grupo codificó con SPSS v13. El análisis se repartió por objetivos entre parejas. Tras la puesta en común se elaboró el informe final.',
  },
  {
    id: 'aprendizajeLatido',
    titulo: 'Latido Verde · aprendizajes de investigación y competencias',
    fuentes: 'extractosAps equipo',
    texto:
      'El alumnado matriculado en Marketing Público y No Lucrativo de MIM trabajó de forma autónoma durante el semestre en las fases de una investigación de mercados. La diversidad de públicos y los recursos limitados de una entidad social exigían segmentar y adaptar el marketing. Se trabajaron análisis, planificación, organización del tiempo, trabajo en equipo, innovación, comunicación, calidad, compromiso ético, respeto y no discriminación. La tienda tuvo en cuenta la información para diseñar acciones de marketing. Eso no mide una mejora de ventas o fidelización.',
  },
  {
    id: 'campanaInfancia',
    titulo: 'Universitarios con la Infancia · campaña, impresión y evaluación',
    fuentes: 'extractosAps equipo',
    texto:
      'La campaña de Universitarios con la Infancia partió de reuniones para concretar necesidades, lenguaje y mensajes atractivos para el voluntariado. Hubo autonomía para diseñar cartelería, flyers, roll-up y códigos QR, consultar imprentas y distribuir el presupuesto por material. La ficha incluye un folleto de la campaña como ejemplo de material elaborado. Se colaboró en el reparto de carteles en centros de la Universidad de Zaragoza y se usaron redes sociales. Ambas partes evaluaron el trabajo e hicieron sugerencias para futuras colaboraciones. La ficha valora que contribuyó a fomentar el voluntariado. No aporta una tasa de conversión ni un número de altas.',
  },
  {
    id: 'folletoInfancia',
    titulo: 'Universitarios con la Infancia · voluntariado escolar y créditos del folleto histórico',
    fuentes: 'equipo',
    texto:
      'El material histórico «Súmate al cambio» de Universitarios con la Infancia describe voluntariado en centros escolares de Zaragoza con apoyo académico, ocio, deporte y tiempo libre. Busca integración, compañerismo, arraigo y derechos de la infancia. Anunciaba inscripción en septiembre y enero por correo o formulario. Se indicaban dos límites simultáneos del voluntariado, hasta 2 créditos por curso y hasta 6 créditos en toda la titulación. No se obtenían automáticamente. Son referencias del folleto de aquella campaña. No son créditos de prácticas ni una convocatoria o reconocimiento vigente. Hay que confirmar las condiciones actuales con la Universidad.',
  },
  {
    id: 'metodoDfa',
    titulo: 'DFA · encuesta de cuidados, informes, utilidad y límites',
    fuentes: 'extractosAps equipo',
    texto:
      'En la colaboración de ADE y Economía con Fundación DFA (2019 a 2021) se aplicó el análisis de datos a una realidad social. Una encuesta común sobre las familias aragonesas con hijos con discapacidad permitió estudiar gastos directos y el coste de oportunidad de cuidar. Los 4 TFG se centraron en barreras económicas actuales y futuras, necesidades no cubiertas, necesidades de información y mercado laboral y cuidados. La Fundación conoció los trabajos y los utilizó para tomar decisiones. La base permitiría comparaciones si se recogieran nuevos datos. No se documentan importes, una evolución posterior ni un efecto causal de esas decisiones. Solo procede comunicar información agregada.',
  },
  {
    id: 'objetivosReglamento',
    titulo: 'Objetivos, ODS, formación integral y servicios del proyecto',
    fuentes: 'reglamento',
    texto:
      'El Reglamento de 26/09/2022 vincula el proyecto a los ODS 4, 5, 8, 16 y 17. Son el 4 (educación de calidad), 5 (igualdad de género), 8 (trabajo decente y crecimiento económico), 16 (paz, justicia e instituciones sólidas) y 17 (alianzas). Persigue formación integral de grado, competencias instrumentales, interpersonales y sistémicas y compromiso ético. Busca anticipar necesidades de la sociedad y el mercado laboral, transferir conocimiento y mantener redes estables. La carta de servicios apoya la mejora continua. La sede institucional de la Facultad indicada es Gran Vía, 2, 50005 Zaragoza.',
  },
  {
    id: 'redSocial',
    titulo: 'Red de ApS, transferencia, educación financiera y alcance histórico de los servicios',
    fuentes: 'reglamento equipo',
    texto:
      'Los servicios incluyen prácticas, TFG y actividades con entidades, red de apoyo docente, innovación y difusión. Se contempla colaborar con el Colegio de Economistas de Aragón y el Plan de Educación Financiera del Banco de España y la CNMV. La mención de egresados de hasta 35 años en el Reglamento de 2022 describe el alcance previsto entonces. No es una condición universal de acceso hoy. Para titulados hay que comprobar cada programa y convocatoria con UNIVERSA.',
  },
  {
    id: 'gobierno',
    titulo: 'Coordinación, adjunto, elección, mandato, rendición de cuentas y miembros',
    fuentes: 'reglamento equipo',
    texto:
      'El decano nombra a coordinación y adjunto tras votación por mayoría entre miembros que lideren o hayan liderado un proyecto de innovación social ApS en la Facultad. El mandato es de un año, renovable por otro. Informan al equipo decanal, impulsan acuerdos, objetivos y plazos y pueden delegar en comités. Hay 2 reuniones por curso con el decano o su representante para planificar y justificar, memoria cada curso y al menos 1 reunión de miembros por semestre. El profesorado vinculado con ApS solicita expresamente la adhesión. Tras 2 cursos sin actividad o participación puede causar baja.',
  },
  {
    id: 'comites',
    titulo: 'Comité académico y comité organizador · selección, seguimiento y relaciones',
    fuentes: 'reglamento',
    texto:
      'Coordinación elige un comité académico de 6 a 8 docentes, atendiendo al liderazgo previo, la relevancia de responsabilidades académicas o de gestión y la representación de otras áreas. El mandato dura 2 años con renovación parcial progresiva. Valora y acepta casos, hace seguimiento, define metodología, designa tutorías y atiende evaluación, certificación y red de apoyo. El comité organizador se elige entre profesorado vinculado con experiencia ApS. Mantiene relaciones con POUZ, Delegación de Estudiantes, entidades y Colegio de Economistas, y se ocupa de difusión, redes y análisis. Los indicadores de calidad reparten responsabilidades específicas.',
  },
  {
    id: 'responsabilidades',
    titulo: 'Responsabilidades de tutores, profesionales y entidades en el ApS',
    fuentes: 'reglamento equipo',
    texto:
      'Pueden colaborar en la tutela docentes y profesionales en activo de economía y empresa que asuman el compromiso. Las propuestas pueden proceder del comité o de los tutores. Al aceptar, les corresponde formar, orientar, supervisar continuamente, cuidar los plazos, evaluar, informar a la entidad y entregar el informe. La entidad facilita apoyo, tutoría e información necesaria y valora el trabajo cuando procede. El marco general de colaboración con la Universidad no implica que todo TFG requiera un convenio específico. Hay que distinguir las prácticas y las estancias.',
  },
  {
    id: 'participante',
    titulo: 'Compromisos del estudiante, custodia, cuestionario y cobertura',
    fuentes: 'reglamento equipo',
    texto:
      'El compromiso del alumnado participante es de al menos un semestre. Debe formarse, cumplir acuerdos y normas, guardar confidencialidad, actuar con diligencia y solidaridad y avisar con antelación a quien tutela si surge un problema. También le corresponde responder al cuestionario, cuidar instalaciones y materiales y custodiar y archivar la documentación. El Reglamento contempla cobertura de accidentes y responsabilidad legal. Antes de una actividad concreta debe confirmarse qué cobertura corresponde. El semestre no fija por sí solo horas de prácticas o de TFG.',
  },
  {
    id: 'principiosAps',
    titulo: 'ApS · reciprocidad, reflexión y aprendizajes cognitivos, de procedimientos y de convivencia',
    fuentes: 'equipo',
    texto:
      'En Aprendizaje-Servicio se conectan una necesidad real y un servicio recíproco con aprendizaje planificado, intencional y evaluable. El alumnado es protagonista desde el inicio y considera el impacto local y global. Antes, durante y después reflexiona sobre qué hace, cómo, por qué y para qué, incluidos imprevistos y aprendizajes emergentes. Se distinguen aprendizajes cognitivos (realidad, agentes y retos), procedimientos (habilidades del servicio y gestión de proyectos), actitudes y valores (autonomía, compromiso y pensamiento crítico) y convivencia (equipo, comunicación y conducta prosocial).',
  },
  {
    id: 'prepararAps',
    titulo: 'ApS · esbozo, alianzas, búsqueda de socios y acuerdo escrito',
    fuentes: 'equipo',
    texto:
      'La metodología propone 3 etapas y 7 pasos. Para el esbozo se pueden resumir necesidad, servicio y aprendizajes en una diapositiva, transformar una experiencia solidaria o de campo, replicar un piloto, sumarse a otra iniciativa, ofrecer colaboración o mapear el entorno. Se sugieren tercer sector, centros educativos, servicios públicos, salud, juventud, colectivos vulnerables, obra social y residencias. Identificar lugares idóneos, contactar, ajustar la demanda y acordar por escrito compromisos sencillos ayuda a construir la alianza. Son orientaciones metodológicas. No garantizan aceptación en SocialFECEM ni sustituyen convenios obligatorios.',
  },
  {
    id: 'planificarAps',
    titulo: 'ApS · planificación del servicio, pedagogía, permisos y presupuesto',
    fuentes: 'equipo',
    texto:
      'La planificación del ApS incluye servicio (responsables, tareas, requisitos, papeles y evaluación), pedagogía (fortalezas de la asignatura, objetivos claros, competencias, valores, formación previa y durante el servicio, protagonismo dentro y fuera del aula y herramientas para identificar aprendizajes) y gestión (calendario, permisos, seguros, relación con familias y universidad, recursos, registro, difusión y presupuesto). Hay que prever incertidumbres. Pueden prepararse un documento breve de difusión y un dosier interno más detallado.',
  },
  {
    id: 'realizarAps',
    titulo: 'ApS · realización, reflexión, cierre, celebración y evaluación multifocal',
    fuentes: 'equipo',
    texto:
      'En la realización de un ApS se motiva al grupo, se concreta el nombre, se organizan las tareas y se planifican el registro y la reflexión con el alumnado. Durante el servicio se colabora con los socios, se documenta, se difunde con autorización y se reflexiona. Al cerrar, se revisan resultados, aprendizajes y continuidad y se celebra lo conseguido. La evaluación multifocal contempla al grupo y a cada estudiante, la red de socios, el proyecto y la autoevaluación de quien dinamiza. La memoria permite rendir cuentas y orientar futuras iniciativas.',
  },
  {
    id: 'productosAps',
    titulo: 'ApS · productos o entregables orientativos de los siete pasos',
    fuentes: 'equipo',
    texto:
      'El material distingue los productos de cada paso. En el esbozo se sugiere una diapositiva. En la alianza, un acuerdo escrito entre socios. Al terminar la planificación se sugieren una descripción breve de difusión y un dosier interno. Al preparar al alumnado, la planificación del propio grupo. En ejecución se sugiere material gráfico o audiovisual autorizado. En el cierre, el alumnado puede preparar un vídeo, póster, dosier, entrevistas o reportaje. Tras la evaluación multifocal, una memoria práctica. Estos formatos son sugerencias, sin obligación general de entregarlos todos. Las exigencias de evaluación dependen de la actividad y su guía.',
  },

  {
    id: 'escuelaEconomia',
    titulo: 'Escuela ambulante de economía básica · colectivos y propuestas a entidades',
    fuentes: 'equipo',
    texto:
      'La carta a nuevas entidades propone una escuela ambulante de economía básica para personas en riesgo de exclusión, personas mayores, colegios e institutos. Es una idea de colaboración. No consta que se pusiera en marcha ni se dan resultados. También se sugiere colaborar en un plan de marketing o de negocio, analizar datos o preparar campañas. Las prácticas se canalizan por UNIVERSA.',
  },
  {
    id: 'actividadesDerecho',
    titulo: 'Derecho · fichas, guías y seminarios propuestos a entidades',
    fuentes: 'equipo',
    texto:
      'Se proponen fichas, guías o seminarios sobre defensa de consumidores y usuarios (productos financieros, seguros, transporte y alquiler de vivienda), derechos y obligaciones en contratos electrónicos, apoyo a proyectos de emprendimiento social mediante cooperativas o sociedades laborales y elección de la forma jurídica. La relación enumera posibilidades. No demuestra que los seminarios se impartieran ni sustituye asesoramiento jurídico.',
  },
  {
    id: 'actividadesAnalisis',
    titulo: 'Análisis económico, datos, contabilidad, financiación y balance social',
    fuentes: 'equipo',
    texto:
      'En análisis económico se proponen encuestas, creación de bases de datos, explotación de información de la entidad y uso de estadísticas oficiales, por ejemplo sobre empleo o pobreza. Para contabilidad y finanzas se citan gobierno corporativo y responsabilidad social corporativa (RSC), balance social, financiación de recursos y análisis financiero de cuentas anuales. Economía Aplicada aparece como apartado sin ejemplos desarrollados en esa relación. Son propuestas de colaboración, no servicios garantizados.',
  },
  {
    id: 'actividadesOrganizacion',
    titulo: 'Marketing, investigación de mercados, organización, recursos humanos y evaluación del impacto',
    fuentes: 'equipo',
    texto:
      'En marketing se plantea delimitar el problema, diseñar una investigación de mercados, seleccionar la muestra, hacer el trabajo de campo, analizar y redactar el informe, o preparar campañas de sensibilización o captación. En organización se proponen diseño, ejecución y evaluación de proyectos, innovación, análisis del impacto económico y social, estrategia, liderazgo, recursos humanos, formación y planes de negocio. Son ámbitos sugeridos, sin constancia de ejecución en cada entidad.',
  },
  {
    id: 'tiemposEntidad',
    titulo: 'Calendario orientativo para entidades · semestres y TFG',
    fuentes: 'equipo facultad',
    texto:
      'Para planificar con entidades, la orientación histórica de ADE, Economía y MIM sitúa el primer semestre de septiembre a diciembre y el segundo de enero a mayo. Para TFG menciona matrícula en septiembre o febrero y cierre en febrero, junio o septiembre. No es un calendario oficial vigente de matrícula, depósito o defensa. Se deben confirmar los plazos de la titulación, centro y curso concretos antes de comprometer fechas.',
  },
  {
    id: 'ejemplosEntidad',
    titulo: 'Propuestas de colaboración · actividades, TFM, charlas y campañas',
    fuentes: 'equipo',
    texto:
      'Una entidad puede plantear una necesidad real de su día a día para orientar decisiones y optimizar recursos con apoyo de alumnado supervisado por docentes. Se mencionan TFG, TFM, prácticas y aula. Como posibilidades figuran formación económico-empresarial en centros sociolaborales, investigación para implicar a los socios de un supermercado cooperativo, organización de una semana solidaria con la AECC, análisis de la financiación colectiva (crowdfunding) y sus aspectos jurídicos, campañas y diseño de materiales. La mención de una actividad no acredita que se ejecutara. Las prácticas ApS deben integrar al estudiante en un proyecto útil y formativo que resultaría difícil llevar a cabo sin su aportación.',
  },
  {
    id: 'folletoGrados',
    titulo: 'Folleto estudiantil · siete ejemplos de asignaturas, grados y cursos',
    fuentes: 'equipo',
    texto: textoFolleto(),
  },
  {
    id: 'folletoParticipar',
    titulo: 'Folleto estudiantil · líneas ApS, proyectos de innovación y actividades',
    fuentes: 'equipo',
    texto:
      'El folleto describe la planificación, ejecución y evaluación de proyectos de innovación social, el análisis estadístico de bases de datos, estudios de mercado, diseño y ejecución de campañas de sensibilización y planes de comunicación. Orienta a buscar líneas con la indicación «Proyecto Aprendizaje-Servicio», participar en proyectos de innovación, realizar prácticas curriculares o extracurriculares y desarrollar actividades con entidades, por ejemplo encuestas, entrevistas, grupos de discusión y vídeos o charlas sobre economía y empresa. Conviene comprobar la oferta académica y el procedimiento del curso. Una línea genérica de ApS no queda vinculada automáticamente a SocialFECEM.',
  },
  {
    id: 'ideasLineas',
    titulo: 'Líneas orientativas de TFG · siete familias temáticas A–G',
    fuentes: 'equipo',
    texto:
      'Las 7 líneas sugeridas son marketing y comunicación de entidades sociales (planes, públicos, mensajes y redes), sensibilización educativa, ambiental o comunitaria y visibilidad de colectivos vulnerables, análisis estratégico del entorno socioeconómico, institucional y territorial (por ejemplo PESTEL), innovación social, liderazgo, gestión del cambio y viabilidad de nuevas iniciativas, consumo sostenible, economía circular, reciclaje y uso de agua o energía, fundraising, financiación y relación con donantes y colaboradores, y bienestar animal y protección social (recursos y necesidades de protectoras, adopción, sensibilización y evaluación de impacto). Admiten perspectivas de contabilidad, economía aplicada, datos y estadística, organización, sostenibilidad y evaluación del impacto. Son ideas, sin garantía de plazas ni resultados. Se concretan con una entidad a partir de su necesidad real, con colaboración, validación académica y gestión formal en SocialFECEM.',
  },
  {
    id: 'profesorRed',
    titulo: 'Profesorado · pertenencia al equipo, colaboración puntual y alianzas',
    fuentes: 'equipo reglamento',
    texto:
      'La participación docente es voluntaria, progresiva y sin carga docente adicional obligatoria según la orientación del proyecto. El equipo mantiene la relación con entidades, coordina, mejora procesos y figura en la relación pública de profesorado. Se puede participar en reuniones, proyectos ApS, líneas de TFG, actividades de aula y tutorías de prácticas. La coordinación apoya la definición y el seguimiento. La tutoría académica y la evaluación corresponden al profesorado responsable. Una colaboración puntual en una asignatura, TFG o prácticas puede recibir orientación sin incorporarse al grupo. Se consideran asociaciones, ONGD, cooperativas sociales, empresas de inserción, entidades juveniles o ambientales, administraciones y ayuntamientos con compromiso social, centros educativos, culturales, museos y asociaciones de pacientes. Lo decisivo es una necesidad real con finalidad social, su utilidad y el aprendizaje. El equipo confirma el encaje.',
  },
  {
    id: 'profesorLinea',
    titulo: 'Profesorado · línea de TFG, quién propone entidad y contacto previo',
    fuentes: 'equipo',
    texto:
      'Se recomienda que SocialFECEM aparezca en el título y la descripción de la línea. Un ejemplo orientativo es «Investigación de mercados y marketing social (SocialFECEM)». Hay que precisar el tipo de trabajo (análisis de datos, plan financiero o plan de comunicación) y si la dirección ya ha acordado una entidad, ofrece varias opciones o deja que la elija el alumnado. Conviene consultar primero con coordinación por si hay contacto previo. El equipo actualiza cada año los antecedentes de colaboración, sin que ello asegure plazas ni autorice listados de personas. Quien dirija la línea debe presentarse a la entidad, explicar el proyecto, acordar la necesidad y los objetivos y comunicar la colaboración al equipo. Para una asignatura también debe existir contacto efectivo y una necesidad real.',
  },
  {
    id: 'profesorPracticas',
    titulo: 'Docentes disponibles para prácticas · orientación y asignación formal',
    fuentes: 'normativa equipo tutores entidades',
    texto:
      'La guía docente del proyecto recomienda comunicar la disponibilidad para tutorizar prácticas y figurar en la relación de profesorado colaborador. Para curriculares menciona a UNIVERSA. El artículo 10 de la normativa de grado de la Facultad concreta que la asignación es conjunta entre Facultad y UNIVERSA tras la matrícula. Para extracurriculares el estudiante puede trasladar a UNIVERSA la preferencia por un docente que haya aceptado. Una consulta inicial, la inclusión en un directorio o una preferencia no garantizan la asignación.',
  },
  {
    id: 'estanciaComparada',
    titulo: 'Convenio específico de TFG · alcance de los cuatro meses y diferencia con prácticas',
    fuentes: 'estudiantes equipo',
    texto:
      'La orientación al profesorado no exige por regla general un convenio específico para todo TFG. Recomienda valorarlo con UNIVERSA si hay reuniones o trabajo presencial en la entidad y menciona hasta 4 meses, hasta la defensa, sin horas prefijadas. La orientación estudiantil es más amplia. Esta referencia histórica no sustituye los máximos oficiales de UNIVERSA según los ECTS y el centro de destino. Si además hay prácticas, hacen falta sus propios trámites, convenio y formalización antes de empezar. No se debe aplicar la duración del TFG a las prácticas ni al revés.',
  },
  {
    id: 'duracionOrientativa',
    titulo: 'Cifras orientativas de las guías del proyecto y plan de prácticas vigente',
    fuentes: 'normativa facultad estudiantes',
    texto:
      'Las orientaciones del proyecto citan como casos frecuentes las prácticas curriculares de 4.º, en el primer o segundo semestre o en verano, con una referencia al 31 de agosto. Se dan ejemplos de 200 horas presenciales en MIM y 240 en otros grados. No son una obligación ni una fecha límite universal. La equivalencia depende de los créditos de cada asignatura y hay otras cargas. Hay que comprobar plan, matrícula, plazo de evaluación, calendario aplicable y autorización del plazo extraordinario de evaluación en verano. La edad o estar en segundo curso no decide por sí solo la elegibilidad.',
  },
  {
    id: 'trayectoria',
    titulo: 'Estudiantes · línea existente o adaptada de TFG y comunicación de la vinculación',
    fuentes: 'equipo tfgCurso',
    texto:
      'Para el TFG puedes elegir una línea de SocialFECEM o proponer adaptar una línea aplicada de tu titulación. Comenta el enfoque con la dirección académica, confirma la viabilidad, comunica la propuesta al equipo y concreta con la entidad la necesidad y el trabajo conjunto. El tema se define con la tutoría y la entidad. La participación se identifica para hacer seguimiento y no altera las reglas académicas del TFG. Un primer contacto con profesorado no obliga a elegir esa tutoría ni implica asignación. Una autocandidatura a prácticas se comunica primero a UNIVERSA y también a SocialFECEM.',
  },
  {
    id: 'titulacionesGuia',
    titulo: 'Grados citados en la documentación del proyecto, titulaciones y expediente',
    fuentes: 'equipo estudiantes facultad',
    texto:
      'La orientación estudiantil menciona ADE, DADE, Economía, FICO y MIM. Es una relación orientativa. No excluye automáticamente otras titulaciones que aparezcan en el formulario vigente ni asegura admisión. Las extracurriculares son voluntarias, pueden realizarse durante el curso o en verano y se gestionan igualmente con UNIVERSA. El texto menciona constancia en el expediente y posible inclusión en el Suplemento Europeo al Título (SET). Hay que consultar a Secretaría el trámite de incorporación. La Facultad indica que no otorgan créditos.',
  },
  {
    id: 'controlEstudiante',
    titulo: 'Estudiantes · lista de comprobación antes, durante y después',
    fuentes: 'estudiantes equipo',
    texto:
      'Antes de empezar, identifica modalidad, plan, requisitos, duración y plazos. Consulta ofertas, prepara el CV si procede y comunica las propuestas de entidad. Para prácticas y autocandidaturas, el primer interlocutor es UNIVERSA. Avisa también a SocialFECEM para valorar la vinculación y completa las firmas y trámites previos. Durante la actividad, mantén comunicación con entidad y tutoría, cumple compromisos y avisa de incidencias. Al terminar, revisa entregas y evaluación de la entidad si procede. Consulta cómo solicitar el certificado de participación. No se garantiza su emisión ni un reconocimiento académico por participar.',
  },
  {
    id: 'ejemplosOferta',
    titulo: 'Entidades · ejemplos para redactar tareas, condiciones y títulos de prácticas',
    fuentes: 'entidades ofertaCV equipo',
    texto:
      'Son ejemplos orientativos de títulos de hasta 70 caracteres «SocialFECEM · Comunicación digital», «SocialFECEM · Materiales de educación financiera» y «SocialFECEM · Estudio de hábitos sostenibles». Explicad contexto, necesidad, aprendizaje y de 3 a 6 tareas concretas, como hacer encuestas sobre el perfil del público, apoyar redes, diseñar gráficos de sensibilización, localizar ayudas, redactar contenidos web o blog y evaluar campañas previas. Evitad «apoyo general» sin contenido. Una actividad ambiental presencial en Zaragoza con horario flexible es un ejemplo, no una condición de todas las ofertas.',
  },
  {
    id: 'revisionOferta',
    titulo: 'Portal de entidades · perfil, datos, titulaciones visibles y validación de ofertas',
    fuentes: 'entidades ofertaCV altaEntidad',
    texto:
      'Comprobad el convenio con UNIVERSA y entrad desde «Acceso empresa» en el portal de empleabilidad. Incluid SocialFECEM en el título y revisad modalidad, remuneración o bolsa, fecha inicial y final, horas diarias, semanales y totales, días, horario, observaciones, lugar y dirección del centro, tutor y si hay estudiante preseleccionado. Elegid las titulaciones que encajan, por ejemplo ADE, DADE, Economía, FICO y MIM. Según la guía, la oferta solo es visible para el alumnado matriculado en las titulaciones elegidas. Tras la validación por UNIVERSA se abre la inscripción según el calendario. La entidad elige a quién entrevistar y seleccionar. Comunicad la selección a UNIVERSA y formalizad antes de comenzar.',
  },
]

export const porId = new Map(materiales.map((m) => [m.id, m]))
export const casos = new Map(colaboraciones.map((c) => ['caso' + c.caso, c]))
const experiencias = [
  [/latido verde|buzoneo|\bspss\b/, ['latido', 'metodoLatido', 'aprendizajeLatido']],
  [
    /universitarios (?:con|por) la infancia|sumate al cambio/,
    ['infancia', 'campanaInfancia', 'folletoInfancia'],
  ],
  [/\bdfa\b|coste (?:de l[oa]s? )?cuidados/, ['dfa', 'metodoDfa']],
]
const temas = [
  [/\bcc\s*[1-6]\b|indicadores de calidad/, ['indicadores']],
  [/escuela (?:de economia |de formacion )?(?:ambulante|itinerante)|economia basica/, ['escuelaEconomia']],
  [
    /contratos? electronic|sociedades laborales|forma(?:s)? juridica|seminarios?.*(?:derecho|consumidor)|derecho.*(?:actividad|seminario|consumidor)|actividades?.*derecho\b/,
    ['actividadesDerecho'],
  ],
  [/balance social|cuentas anuales|actividad.*contabilidad|datos oficiales.*pobreza/, ['actividadesAnalisis']],
  [
    /(?:estudiante|alumn|asignatura|ade|fico|mim).*folleto|folleto.*(?:estudiante|alumn|asignatura|ade|fico|mim)|gobierno corporativo y rsc|innovacion y cambio tecnologico|direccion de entidades de economia social|introduccion a la investigacion de mercados/,
    ['folletoGrados'],
  ],
  [
    /(?:entregables?|productos?|dosier|dossier|audiovisual).*(?:aps|multifocal|aprendizaje.servicio)|(?:aps|multifocal|aprendizaje.servicio).*(?:entregables?|productos?|dosier|dossier|audiovisual)/,
    ['productosAps'],
  ],
  [
    /(?:registro|recuento|cuantos|desglose|total|por ano|por titulacion).*(?:defens|defendid)|(?:defendid|defensas).*(?:registro|recuento|cuantos|desglose|total|por ano|por titulacion)/,
    ['balanceDefensas'],
  ],
  [
    /(?:registro|tabla|recuento).*(?:colaboracion|actividad|entidad).*(?:cuant|modalidad|entradas|fila|convenio)|cuantas (?:filas|entradas|colaboraciones).*(?:actividad|entidad|tabla|registro)/,
    ['balanceActividades'],
  ],
  [
    /(?:coordinaci[oó]n|coordinador|adjunt[oa]).*(?:elige|nombra|mandato|renov|mayoria)|(?:elige|nombra|mandato).*(?:coordinaci[oó]n|coordinador|adjunt[oa])/,
    ['gobierno'],
  ],
  [/comite organizador.*(?:academico|funciones|hace)|comite academico.*organizador/, ['comites']],
  [
    /\bods\b.*(?:signific|nombre|cuales|numeros?|relacion)|(?:cuales|enumera|signific).*\bods\b/,
    ['objetivosReglamento'],
  ],
  [
    /aprendizajes? (?:cognitivo|emergente|de convivencia)|reciprocidad|convivencia.*(?:aps|aprendizaje)|(?:aps|aprendizaje).*convivencia/,
    ['principiosAps'],
  ],
  [
    /(?:7|siete) pasos.*(?:aps|aprendizaje.servicio)|(?:aps|aprendizaje.servicio).*(?:pasos|acuerdo escrito)/,
    ['fases'],
  ],
  [
    /(?:esbozo|alianza|socios|primer paso).*(?:aps|aprendizaje.servicio)|(?:aps|aprendizaje.servicio).*(?:alianza|socios|primer paso)/,
    ['prepararAps'],
  ],
  [/(?:aps|aprendizaje.servicio).*(?:gestion|planificar|presupuesto|permiso)/, ['planificarAps']],
  [/(?:aps|aprendizaje.servicio).*(?:cierre|celebracion|ejecucion)/, ['realizarAps']],
  [
    /(?:tiempos|nota|orientacion|folleto|calendario|informacion).*(?:entidades|semestre).*(?:tfg|febrero|mayo|defensa)|(?:semestre|septiembre).*(?:segun|para) (?:las )?entidades/,
    ['tiemposEntidad'],
  ],
  [
    /(?:apoyo general|tareas (?:vagas|genericas)|ejemplos de tareas).*(?:practica|guia|titulacion|oferta|grado)|(?:grados|titulaciones).*(?:visib|marcar|marquemos)/,
    ['ejemplosOferta', 'revisionOferta'],
  ],
  [
    /actividades?.*(?:recursos humanos|organizacion de empresas|investigacion de mercados|impacto social)/,
    ['actividadesOrganizacion'],
  ],
  [
    /(?:familias|tipos|lineas|temas) (?:de |tematicas de )?tfg.*(?:orientativ|guia|propuest|sugiere)|(?:7|siete) lineas.*tfg/,
    ['ideasLineas'],
  ],
  [
    /(?:museo|colegio|centro cultural|pacientes|ayuntamiento).*(?:colaborar|miembro|aula)|colaborar.*(?:museo|colegio|centro cultural|pacientes)/,
    ['profesorRed', 'aulaDocente'],
  ],
  [/(?:custodi|archivo|respetar|cuidar).*(?:instalaciones|materiales|documentacion)/, ['participante']],
  [
    /(?:guia|documentacion|folleto).*(?:31 de agosto|200 horas|240 horas|4\.?o curso)|31 de agosto.*(?:verano|practica|guia)/,
    ['duracionOrientativa'],
  ],
  [
    /(?:grados|titulaciones).*(?:guia estudiantil|guia de estudiantes)|(?:guia estudiantil|guia de estudiantes).*(?:grados|titulaciones)/,
    ['titulacionesGuia'],
  ],
  [/adaptar.*linea.*(?:socialfecem|entidad)|dos vias.*tfg/, ['trayectoria']],
  [/plan de educacion financiera|colegio de economistas|cnmv/, ['redSocial']],
  [
    /(?:docente|profesor).*(?:titulo de la linea|ejemplo de linea|quien propone la entidad)/,
    ['profesorLinea'],
  ],
  [/(?:docente|profesor).*(?:comunicar mi disponibilidad|figurar en el listado)/, ['profesorPracticas']],
  [
    /(?:lista de comprobacion|checklist|antes durante y despues).*(?:estudiante|participacion|practicas)|estudiante.*(?:lista de comprobacion|checklist)/,
    ['controlEstudiante'],
  ],
]

// Se emplean tanto en el buscador de Luna como en la alternativa sin conexión.
// Los patrones indican documentos relacionados, no contienen preguntas ni respuestas de pruebas.
export function coincidencias(texto) {
  const q = normalize(texto)
  const ids = new Set()
  for (const [id, c] of casos) if (c.patron.test(q)) ids.add(id)
  const materias = asignaturasCitadas(q)
  if (materias.length >= 2 || (materias.length && /folleto/.test(q))) ids.add('folletoGrados')
  for (const [rx, grupo] of [...experiencias, ...temas]) if (rx.test(q)) for (const id of grupo) ids.add(id)
  return [...ids]
}
