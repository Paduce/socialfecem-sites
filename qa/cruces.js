// Regresión posterior a la primera comparación. Combinaciones probadas al
// revisar las respuestas completas, los botones y las guías de asignatura.
export const cruces=String.raw`
# Guías docentes de 2026-27 · Entrega y depósito son trámites distintos
¿Cuánto antes he de enviar a mi director el TFG en el plan 448? | 27331;15 dias;fecha prevista;no especifica | guiaADE+tfgCurso | 15 dias lectivos
¿Con qué antelación se entrega la memoria al tutor del TFG? > MIM | 27632;15 dias lectivos;empiece el plazo | guiaMIM+tfgCurso | fecha prevista de deposito
¿Son quince días naturales para el TFG de FICO? | 27531;15 dias lectivos;empiece | guiaFICO
¿Cuándo le tengo que mandar a mi tutor el TFG de Economía? | 27431;15 dias lectivos | guiaECO
¿Cuándo paso mi TFG de DADE a la dirección? | 30650;15 dias lectivos;derecho | guiaDADE
¿Cuándo hay que entregar al director el TFG? > MIM > ¿Y en ADE? | 27331;15 dias;no especifica | guiaADE | 15 dias lectivos
¿Con qué antelación entrego el TFG a la dirección en el plan 450? > ¿Y en el 679? | no tengo;plan | tfgCentro | 15 dias
¿Con qué antelación tengo que entregarle el TFG a mi tutora? | titulacion;plan;antes | tfgCentro | 15 dias
¿Cómo se calcula la nota del TFG? > Economía | 27431;40 %;30 %;defensa | guiaECO | 70 %
¿Cuánto pesa la defensa en la nota de ADE? > El TFG de ADE, ¿qué porcentaje tiene la defensa? | 27331;40 %;30 % | guiaADE
¿Cómo se evalúa el TFG de ADE dentro de DADE? | 30650;40 %;30 %;derecho | guiaDADE | 70 %
¿Cómo se evalúa el TFG en DADE? > ¿Y el de Derecho? | 30526;70 %;30 %;mitad | guiaDer | 40 %
¿Cuánto pesa la memoria escrita del TFG en el plan 678? | no tengo;plan | tfgCentro | 40 %
¿Son iguales los créditos de los dos TFG de DADE? | 6 ects;30526;30650;30686 | curso432+curso710
¿De cuántos ECTS es el TFG? > Estudio ADE > ¿Y MIM? | 6 ects;27632;32652 | planMIM | 27331
¿En qué semestre se hace el TFG en Economía? | segundo semestre;27431;31532 | planECO | meses
# Defensa, recursos y privacidad · Artículos 9, 10 y 11, Biblioteca, CEIN
¿Necesita presentación oral el TFG? | oral;director | tfgNorma
¿Cuánto dura la presentación del TFG? | no;minutos;direccion | tfgNorma | 6 meses|15 minutos
¿Cuántos minutos tengo para exponer el TFG de Derecho en DADE? | 30526;diez minutos | guiaDer | quince minutos
¿Puedo presentar el TFG a distancia mientras estoy de Erasmus? | telematica;plazo;depositar;no implica | tfgCentro
¿Se puede defender el TFM por videoconferencia? | telematica;solicitar;centro | tfgCentro
¿Dónde está la plantilla del TFG en LaTeX? | biblioteca;latex;word | biblioteca
¿Me das el modelo de portada de un TFM? | master;portada;word | biblioteca | directrices de formato pide
¿Cómo entrego el TFM en la Facultad? | solicit@;resguardo;deposit;tribunal | tfgNorma+biblioteca | julio
¿Cuántas convocatorias de defensa hay para el TFM? | dos;tribunal;curso | tfgNorma | 12 ects
¿Necesito declaración responsable para entrevistar a personas en mi TFG? | cein;regtel;test de privacidad;direccion | cein
Voy a pasar una encuesta para mi TFM, ¿tengo que avisar? | matricula;cein;declaracion | cein+tfgNorma
¿Cómo recojo datos personales para mi TFG en una asociación? | privacidad;cein;no incluyas | cein
# FILTROS · No afirmar coincidencias parciales ni confundir ejemplos con plazas
¿Qué TFG se hicieron en 2025 de MIM? > ¿Y los de ADE? | 2025;cuadro de mando | tfgSolidaridad | faim|baby grains
Ejemplos de TFG de 2026 > ¿Y en MIM? | no dispongo;seleccion;equipo | tfg | adisciv|ecodes
¿Algún caso de TFG sobre inteligencia artificial en 2025? > ¿Y en 2026? | 2026;adisciv | sin-citas | faim
¿Existe un TFG sobre inteligencia artificial con ECODES? | no dispongo;verificado | tfg | adisciv|sroi
¿Qué TFG se hizo con FAIM sobre reciclaje? | no dispongo;verificado | tfg | oficina verde|infancia tutelada
¿Hay algún TFG con prácticas en A Vecinal? | no dispongo;verificado | tfg | baby grains
¿Se hizo un TFG de FICO con la Fundación DFA en 2024? | no dispongo;verificado | tfg | estrategias de marketing
¿Algún TFM de marketing con FAIM? | master;equipo | equipo | 2025
¿En Fundación DFA quedan plazas para hacer las prácticas? | vacantes;sigma | estudiantes | encuesta
¿Puedo realizar un TFG con Latido Verde? | equipo;disponible;oferta | tfgCurso | encuesta
¿Con qué entidades hay convenio ahora y cómo las veo? | listado;vigente|confirme;universa | estudiantes | colaborado con
¿En el aula qué actividades se hicieron con A Vecinal? | logistica;compra | sin-citas | baby grains
# Planes, orientación y límites numéricos
¿En el plan 448 cuántas horas son las prácticas 27667? | no;combinacion;codigo | planMIM planADE facultad | 200 horas
¿Cuántas horas de prácticas tiene el plan 450? > ¿Y en el 679? | 679;120 horas;2.º | planMIM | 200 horas
¿Cuántas horas son las prácticas curriculares? > MIM > ¿Y la anual? | 27667;200 horas | planMIM | 27649
Compara las horas de prácticas de los planes 450 y 679 de MIM | 450;679;100 horas;120 horas | planMIM
¿Puedo hacer 350 horas de prácticas extracurriculares como estudiante? | 100 y 500;90 creditos | estudiantes | inaem
¿Unas prácticas extracurriculares de 80 horas al mes cumplen la norma? | 100 y 500;curso | estudiantes | fuera del intervalo
¿Puedo empezar prácticas si he superado 100 ECTS pero no he pedido el título? | 90;120 | estudiantes | ya lo has solicitado
Acabo el grado en junio. ¿Puedo seguir en prácticas en julio? | titulo;matricula;universa | estudiantes+titulados
Terminé hace poco la carrera y quiero hacer prácticas. ¿Qué opciones hay? | inaem;enlazar;arraigo | titulados | 90 creditos
Con 35 años ¿cuáles son los requisitos de Enlazar? | superarias;30;garantia juvenil | enlazar
Tengo 27 años y quiero hacer Enlazar, ¿tengo que estar inscrita en Garantía Juvenil? | beneficiario;25;30 | enlazar
¿Puedo apuntarme a Arraigo si tengo 35 años? | rural;provincia;convocatoria | titulados | reglamento del proyecto
# Trámites y dudas que requieren cautela
¿Dónde encuentro las ofertas de SocialFECEM en SIGMA? | 295;titulo;no tengo verificado | estudianteCV+estudiantes
¿Puedo hacer las prácticas desde casa? | modalidad;universa;confirmar | estudiantes
¿Puedo hacer prácticas y trabajar en otra empresa al mismo tiempo? | compatibilidad;horario | normativa
¿Cuál es el plazo para enviar la memoria de prácticas? | reunion final;tutor;no tengo verificado | normativa+cuestionario
¿Dónde miro mi nota de prácticas? | correo universitario;secretaria | normativa
La empresa dice que vaya mañana pero no tengo papeles todavía | no empieces;universa;anexo | estudiantes
¿Y qué requisitos piden en 2027-2028 para prácticas extra? | no tengo;curso;universa | estudiantes | 90 creditos
¿Cuándo entrego el TFG? > ¿Y en 2028? | no tengo;calendario | tfgCentro | febrero de 2027
`
