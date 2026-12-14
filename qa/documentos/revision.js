// Observaciones sobre las respuestas guardadas. Los controles automáticos se
// calculan siempre por separado. No se importa desde la web ni desde Luna.
export const antes = {
  G01: 'Se rechazó una cifra sin respaldo. La guía alternativa sugirió un TFG ajeno a la pregunta.',
  G02: 'Faltaban los cinco estudiantes, las tres acciones y los porcentajes.',
  G03: 'La descripción conjunta ocultaba el análisis de coherencia y el plan de aRopa2.',
  G04: 'Faltaba documentar seis estudiantes en cada actividad.',
  G05: 'Repitió las edades y el control las aceptó. Dejó sin resolver que eran las edades del público objetivo.',
  G06: 'No identificó a las 14 personas como equipo investigador ni explicó el cuestionario.',
  G07: 'Omitió la relación buscada con la inserción social y laboral.',
  G08: 'Diferenció las dos experiencias con REAS y mantuvo abierta la cuestión de la publicación.',
  G09: 'Dudó de las prácticas pese a que la fila de la Oficina Verde las excluye expresamente.',
  G10: 'Separó las fuentes secundarias del plan de marketing y conservó la incertidumbre sobre la estancia.',
  G11: 'Reconoció el plan, pero omitió que se había estudiado la evolución del número de socios y su relación con AFDA.',
  G12: 'Faltaban la población de grado y los temas de la encuesta.',
  G13: 'Confundió la población consultada con el alumnado de la asignatura y no atribuyó la consulta al Vicerrectorado.',
  G14: 'Interpretó bien las 91 encuestas y omitió el buzoneo planteado.',
  G15: 'Faltaban los grupos, las parejas y el programa de codificación.',
  G16: 'La ficha explica por qué no se realizaron entonces los vídeos previstos. La respuesta lo dejó sin resolver.',
  G17: 'Recogió la contradicción entre TFM y TFG, las fechas y la ausencia de cifra de altas.',
  G18: 'Describió los costes y el uso de los informes. Faltaban las cuatro personas y los cuatro ejes.',
  G19: 'Reconoció los estándares, pero omitió el comité organizador responsable de medirlos.',
  G20: 'No identificó las dos poblaciones ni la responsabilidad del comité académico.',
  G21: 'Faltaban la periodicidad por curso y la responsabilidad del comité organizador.',
  G22: 'Dio ejemplos genéricos y dejó fuera los productos concretos de cada etapa.',
  G23: 'Omitió los destinatarios de la escuela y las otras propuestas de colaboración.',
  G24: 'Faltaban las dos asignaturas y los cursos que recogía el folleto.',
  G25: 'Mezcló el estudio de contenedores y Moda Re con el TFG de FICO de 2020. Las palabras mínimas coincidían.',
  G26: 'Falló el control de cifras. La guía alternativa respondió sobre plazas a una pregunta sobre defensas.',
  G27: 'La respuesta usó Campus Docente SIGMA en lugar de las siglas CDS y distinguió las dos valoraciones.',
  G28: 'Indicó perfil, curso, finalización, acceso por Acciones y límite de edición.',
  G29: 'Faltaban contratos electrónicos, formas jurídicas y emprendimiento social.',
  G30: 'No dio por identificada la fila ni por comprobada una mejora de ventas. La asociación con A Vecinal aparece en la selección de la web, fuera del título de la defensa.',
}

export const anterioresUtiles = new Set(['G08', 'G10', 'G17', 'G27', 'G28', 'G30'])

// Criterio conservador. Se anota toda ambigüedad o detalle de la referencia
// que falte, aunque la parte central de la pregunta esté respondida.
export const matices = {
  G04: 'La expresión «otros 6» sugiere un grupo distinto. La frase siguiente aclara correctamente que la coincidencia de personas se desconoce.',
  G06: 'La cifra y el método están bien. Mejor «el equipo de 14 estudiantes» para evitar que «las 14» sugiera un género que el registro no indica.',
  G10: 'El título coincide en entidad y actividad. Es preferible presentar el año y la titulación como información del registro de defensas, sin establecer la identidad de una fila sin fecha por mera afinidad.',
  G28: 'Resuelve la incidencia de acceso y la imposibilidad de editar. El criterio de referencia también recogía la obligatoriedad de los campos, un detalle que no se pidió.',
  H08: 'Identifica el TFG, el plan y la ausencia de una tasa documentada. La ficha añade que se estudió la evolución del número de socios, detalle que aquí faltó.',
  H13: 'La redacción inicial «Sí» ante dos alternativas resulta ambigua. Después especifica el reparto y la evaluación por estudiantes y entidad. El comprobador buscaba literalmente «ambas», «dos partes» o «bilateral».',
  H14: 'Distingue los créditos históricos de voluntariado. La ampliación sobre requisitos de prácticas era prescindible.',
  H16: 'La frase «un TFG distinto» anticipa una conclusión que luego matiza. Los registros son distintos. No está acreditado si corresponden al mismo TFG.',
  H24: 'Aclaró que febrero no reserva defensa. Omitió junio y septiembre en la orientación histórica, dos meses exigidos por la comprobación pero ajenos a la reserva preguntada. Las fechas de la convocatoria citada se verificaron en la Facultad.',
  H25: 'Respondió sobre las dos actividades y la valoración de encaje sin prometer un servicio. Omitió la etiqueta de área «contabilidad y finanzas» exigida por el control.',
}

export const notas = {
  G01: 'El objetivo explícito era conocer la situación y orientar la comunicación. Los porcentajes se asocian a la propuesta. La frase original no certifica el logro ni llama metas expresamente a esos porcentajes.',
  G09: 'El campo de prácticas contiene una negativa expresa. El dato de ahorro tiene un estado distinto, se desconoce si hubo medición y si se consiguió ahorrar.',
  G15: 'Se conserva el reparto de tareas desde el cuestionario hasta la codificación. La discrepancia de fechas se pregunta por separado en H05.',
  G25: 'Aplica el TFG con prácticas de A Todo Trapo al estudio de contenedores y separa la clase de aRopa2.',
  G26: 'El reparto suma 19. Las cinco coincidencias entre el registro y la selección de la web se computan una vez.',
  G30: 'La fila sin tema no establece relación con un TFG concreto. El registro acredita el título, la titulación y el año de defensa.',
  H03: 'Conservó el referente de la primera pregunta y redactó una frase que vincula el 10 % al alcance en redes.',
  H05: 'El periodo del trabajo, el curso consignado y el año de incorporación de una asignatura son datos distintos.',
  H07: 'Respetó el cambio de entidad sin trasladar porcentajes ni presentar una meta nueva como dato histórico.',
  H27: 'La duración del ejemplo se cotejó con los tramos oficiales de UNIVERSA. La indicación interna sobre las horas queda separada.',
  H29: 'En la serie completa acertó. En la web se observó también un «Sí» inicial contradictorio. El control posterior comprueba cada materia con su curso y exige una comparación explícita. Se repitió en la versión 7.',
  R03: 'El tipo de análisis y el año son coherentes. La explicación repite el análisis y se podría abreviar.',
  R06: 'En la primera ronda aparecía una suma ambigua de participantes. Tras la corrección, se mantienen los recuentos separados por actividad.',
  R07: 'La comparación conserva los dos orígenes documentales. El indicador del reglamento no mide el impacto del proyecto.',
}
