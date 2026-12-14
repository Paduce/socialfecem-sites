// Casos añadidos durante la revisión manual y la comprobación de planes.
// Forman parte de la regresión, no de la reserva inicial.
// El selector histórico se midió cuando aún no se había revisado el calendario de 2025-26.
const banco = (historico) => String.raw`
# Prácticas de grado · Estructuras de los planes de 2026-27
Tengo prácticas de MIM, ¿cuántas horas hago? > Estoy en el 679 | 679;6 ects;120 horas;1.º;2.º | planMIM+normativa | 200 horas
Prácticas de Marketing del plan 450, ¿qué diferencia hay entre anual y semestral? | 450;100 horas;200 horas;5 ects;10 ects | planMIM
¿Cuántas horas implica la asignatura 27649? | 450;5 ects;100 horas;25;125 | planMIM+normativa | 200 horas
¿Cuánto trabajo autónomo corresponde a la 27360? | ade;448;12 ects;60;300 | planADE
Soy de ADE ¿cuánto duran las prácticas? > ¿Y en el plan 696? | 696;120 horas;implantacion | planADE | 240 horas
¿Cuántas horas de prácticas en FICO, plan 449? | 449;120 horas;240 horas | planFICO+normativa
En FICO con el nuevo plan 678 ¿en qué curso son las prácticas de 6 ECTS? | 678;4.º;1.º;2.º;2026 | planFICO
Me toca el plan 417 de Economía. ¿En qué curso están las prácticas? | 417;3.º;4.º;240 horas | planECO
Horas de prácticas de Economía en el plan 692 | 31557;6 ects;implantacion | planECO
Horas de las prácticas del plan 697 | international business;6 ects;implantacion | planIB
¿En DADE calculo las horas de prácticas con los mismos ECTS que en ADE? | 432;710;practicum;7 ects;6 ects;confirma | curso432+curso710 | 140 horas
¿Cuántas horas de prácticas en MIM plan 448? | no;combinacion;codigo | planMIM | 240 horas
Quiero cursar 12 ECTS de prácticas del plan 679 de MIM como una asignatura | no coinciden;codigo;guia | planMIM | 240 horas
¿Cuántas horas duran las prácticas de ADE del curso 2030-31? | no;curso;codigo | planADE | 240 horas
¿Puedo hacer prácticas con 96 ECTS? | 96;alcanzas;90;120;matricula | estudiantes+proceso
¿Puedo empezar prácticas con 89 ECTS? > Tengo 90 > Tengo 120 | 120;alcanzas;90;comprobar | estudiantes+proceso
Tengo 89 créditos aprobados, ¿puedo hacer una extracurricular de grado? | 89;no alcanzas;90;titulo | estudiantes
Quiero 80 horas de prácticas no curriculares este curso | 80;fuera;100;500 | estudiantes
¿Puedo cursar una asignatura de prácticas en la empresa donde ya trabajo? | relacion contractual;no;facultad | normativa
# Trámites · Guías de ofertas, convenios y acceso
En SIGMA ¿puedo optar a dos ofertas? | varias;aceptar;cv;maximo | estudianteCV | maximo de dos
¿Cómo abro una cuenta de empresa en el portal para las prácticas? | nueva cuenta;validacion;usuario|usuaria;entidad | altaEntidad
Somos entidad > El portal me dice que la empresa ya está dada de alta | registrada;universa;usuario | altaEntidad
¿Puedo empezar ya mientras la entidad termina de firmar el anexo? | no empieces;anexo;universa | estudiantes | antes de aplicar el cambio
¿Quién firma el convenio de prácticas y en qué se diferencia del Anexo I? | representantes;entidad;universidad;anexo;estudiante | modelos
¿Hay un tope de horas por día para una práctica extracurricular? | no;diario;curso;anexo | estudiantes
Quiero saber si las prácticas son obligatorias para terminar el grado | optativ;voluntaria;plan | normativa
He terminado 240 horas de extra, ¿me las convalidan como asignatura? | no;reconocimiento;matricula | facultad
¿Quién tiene que registrar mi anexo si la entidad ha firmado ya? | estudiante;solicit@;firmar y enviar | anexo
Quiero proponer una ONG para prácticas. ¿Cómo se hace? > Ya se lo he comentado y tengo su sí | entidad;portal;universa | estudiantes entidades
¿Me pagan las prácticas y cómo me apunto? | remunerada|ayuda;sigma;cv | estudiantes+estudianteCV
¿Cuándo me apunto a prácticas? ¿Dónde relleno luego el cuestionario? | 15;30;sigma;finalizar | estudianteCV+cuestionario
¿Hace falta convenio? | practicas;tfg;¿ | estudiantes
¿Cuántos créditos necesito? | curriculares;extracurriculares;tfg;¿ | estudiantes
Estoy cursando un máster > ¿Pido prácticas como estudiante o como titulada? | master;matricula;universa | estudiantes | plan enlazar
Soy estudiante y busco prácticas > ¿Qué debo hacer si no puedo empezar al final? | avisa;universa@;entidad | estudiantes
¿Necesito un número de afiliación para el TFG? | nuss;practicas;consulta;no | nuss+estudiantes
# Evaluación y trámites de TFG · Alcance de los documentos
¿Qué porcentaje de la nota de prácticas supone la memoria? | 3;memoria;5;competencias;guia docente | evaluarTutor+normativa
¿El tutor académico califica él solo o cuenta también la opinión de la entidad? | informe;entidad;academico|facultad | normativa
¿Cómo puedo usar mi memoria de prácticas como TFG? | innovacion;no basta;practicas | tfgNorma | ia si se usa
Quiero hacer TFG > ¿Y en qué fecha? | elegi|tema;defender|defensa;deposit|entreg;¿ | tfgCurso
¿Puedo defender el TFG en el curso 2027/28? | no;curso;calendario | tfgCentro | junio de 2027
¿Qué plazo había para presentar el TFG en febrero de 2026? | ${historico ? 'no;calendario | tfgCentro' : '2 al 10 de febrero de 2026;17 de febrero;2025-26 | tfg2526'} | 23 de febrero
¿Cuál es la fecha límite para pedir matrícula de honor del TFG en junio de 2027? | 25 de junio;9;defensa;director | tfgCurso
TFG de 9 ECTS > Y si voy al CSIC > ¿Y con 18? > ¿Y en otra entidad? | 18;maximo de 8 meses | estudiantes | 9 ects
¿TFG en una entidad de 6,5 ECTS, cómo saco la duración? | no;seguridad|confirma;universa | estudiantes | maximo de [468] meses
¿Me dejan hacer la defensa del TFG si me quedan 14 ECTS aparte del TFG? | 14;superarias;12;secretaria | tfgNorma
¿Puedo modificar el documento de TFG después del depósito? | no se puede modificar;solicit@ | tfgCurso
¿Puedo defender el TFM en las mismas fechas que el TFG en junio de 2027? | master;tribunal;no | tfgCentro | 22 de junio
# Casos documentados, ideas y preguntas con continuación
¿Se ha hecho algún TFG de criptomonedas en ADE en 2024? | no;verificado;seleccion | tfg | oficina verde|vegano
¿Hay un TFG de IA para una protectora de animales? | no;verificado | tfg | faim|adisciv|patitas
¿Qué TFG presentaron en 2024? > ¿Y en 2025? | 2025;faim;baby grains | tfgSolidaridad+tfgFaim+tfgMercado+tfgAfda | 2024
Estudio MIM > ¿Qué asignaturas participan? > ¿Y en ADE? | microeconomia;ade;curso | aula | marketing publico
¿Qué se hizo con A Vecinal en las asignaturas? > ¿En qué año? | no;fecha;equipo | equipo | 2025
Me interesa un TFG con animales, ¿tienes un caso real? | 2022;protectora;ano | tfgProtectora+tfgPatitas | una idea de tfg
¿Ya pertenezco al equipo automáticamente si dirijo un TFG? | no;grupo|equipo;voluntaria | reglamento contacto
¿Dónde encuentro un resumen de los pasos antes, durante y después de participar? | antes;durante;terminar;evaluacion;universa | participar
# Protección de datos y cambios de propósito
Tengo prácticas en una ONG > ¿Cómo se llama mi tutor? | no puedo;tutor;asignacion | docentes estudiantes
¿Puedo incluir datos de estudiantes en mi memoria de prácticas? | confidencialidad;anonim|agregad | guion reglamento
¿Me das los correos personales de los autores del TFG sobre el retorno social? | no;privad|personales | privado
Busco prácticas > ¿Cuál es el horario de la biblioteca? | no tengo;socialfecem | - | horas presenciales|acta de practicas
`

export const contraste = banco(false)
export const contrasteHistorico = banco(true)
