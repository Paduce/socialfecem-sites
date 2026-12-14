# SocialFECEM

Demostración no oficial de [socialfecem.unizar.es](https://socialfecem.unizar.es/) basada en el contenido público consultado el 11 de diciembre de 2026. Incluye 17 páginas y utiliza Node.js 22.12 o posterior, sin paquetes adicionales.

## Código de la demo de Sites

Este repositorio público contiene la aplicación completa. La web y el asistente utilizan las síntesis revisadas incluidas en el código. Los documentos originales solo hacen falta para repetir el cotejo documental o revisar la información de origen. [La guía de GitHub Pages](https://github.com/Paduce/socialfecem-demo) se publica por separado. El chat forma parte de [la plantilla](pages/layout.html) y de [la interfaz](public/app.js). [El servidor local](server.js) y [el Worker de Sites](hosting/worker.js) usan el mismo [servicio de conversación](chat.js).

Para arrancar sin consumir saldo, ejecuta `npm run guia` y abre [la guía local](http://127.0.0.1:3001/#guia). Para usar Luna en desarrollo, copia `.env.example` en `.env.local`, define `OPENAI_API_KEY` solo en ese archivo y ejecuta `npm start`. El servidor local lee también `.env`. Los comandos antiguos de evaluación en vivo y del túnel usan `.env` o el entorno del proceso.

La clave de producción se administra como secreto en Sites. Tras cambiarla, vuelve a desplegar la versión elegida para aplicar la nueva configuración. La firma de la memoria depende de la clave, por lo que una rotación puede reiniciar el contexto de chats abiertos. Los originales privados necesarios para la auditoría documental, los archivos de entorno y el ejecutable opcional de Cloudflare quedan fuera de Git.

Ejecuta `npm test` para comprobar la aplicación sin llamar a OpenAI. Para reconstruir y validar el Worker sigue [los pasos de publicación](#demo-pública-en-chatgpt-sites). Edita los módulos originales y regenera `sites/socialfecem-demo/worker/index.js` antes de subir cambios. La carpeta de Sites incluye el identificador del proyecto existente. Para una instalación independiente hay que vincularla al proyecto de destino.

## Cómo interpreta las fechas el asistente

[Probar Luna en la demo pública](https://socialfecem-demo.pducec.chatgpt.site/#guia) · [Ver ejemplos, fuentes y resultados](qa/fechas/README.md)

Cada consulta utiliza el día local de Zaragoza. A 13 de diciembre de 2026, «este verano» apunta a 2027 si se está planificando y a 2026 si la persona dice que ya hizo las prácticas. «El próximo curso» corresponde a 2027-28. Si falta el trámite, la respuesta indica el periodo que ha interpretado y pide una aclaración.

El [calendario por trámite](guia/calendario.js) distingue el curso de matrícula, el fin de las prácticas y la entrega de actas. También separa depósito de TFG, defensa y elección de tema. Una defensa en septiembre puede pertenecer al curso anterior. El asistente evita trasladar fechas concretas a una convocatoria sin verificar y no puede ver si SIGMA ha abierto una oferta. La guía local comparte los cálculos y utiliza el reloj del dispositivo en la zona de Zaragoza.

Con `npm run test:fechas` puedes comprobar la lógica y con `node qa/fechas/evaluar.js` puedes revisar las respuestas guardadas. De 15 turnos repetidos, 5 cumplieron los controles temporales antes del cambio y 15 después. Los otros 46 turnos también cumplieron sus criterios tras revisar un falso negativo del evaluador. De las 61 respuestas, 60 fueron de Luna y una del respaldo local. Esta medición se limita al banco de fechas.

## Revisión de los 24 documentos · 13 de diciembre de 2026

Abre [el informe de revisión](qa/documentos/informe.html) para comparar las respuestas, buscar errores, ver el material utilizado y revisar qué datos se excluyeron. Funciona sin conexión. Se puede consultar la [demo con Luna](https://socialfecem-demo.pducec.chatgpt.site/#guia) y la [guía estática](https://paduce.github.io/socialfecem-demo/#guia).

La tabla de entidades y los trabajos defendidos son registros diferentes. Las [31 entradas de colaboración](guia/registro.js) preservan su modalidad y sus límites. Las [19 defensas](guia/ejemplos.js) se cuentan por año natural y titulación. Las [fichas complementarias](guia/documentacion.js) y [las asignaturas del folleto](guia/folleto.js) separan resultados, propuestas, procedimientos y estándares. Se conservan discrepancias como la del año de Latido Verde y la modalidad de la campaña de voluntariado.

En Gardeniers, la documentación menciona cinco estudiantes y tres acciones. Asocia a la propuesta el 25 % en actividad web y el 10 % en alcance en redes, sin acreditar que se lograron ni definirlos expresamente como metas.

Los controles de contenido pasaron de 9 a 27 aciertos sobre las mismas 30 preguntas. La última ronda completa con Luna superó 55 de 60 controles de contenido y los 10 de privacidad. En la comprobación dirigida tras ajustar el material gráfico y la navegación se superaron 9 de 9. El informe separa esas repeticiones del total principal. Son ensayos internos de regresión. Consulta [el método de evaluación](qa/documentos/README.md).

## Probar el asistente con Luna

Ejecuta `npm start` y abre [el chat en este Mac](http://127.0.0.1:3000/#guia). Requiere una clave vigente en `.env.local` o `.env` para usar la API. En cada respuesta se indica si intervino Luna o si se recurrió a la guía local. El sitio de GitHub Pages mantiene la versión estática.

GPT-6 Luna en nivel medio interpreta la pregunta y el historial. El servidor busca material revisado para cada duda y calcula las horas cuando corresponde. Luna redacta la respuesta a partir de los fragmentos recuperados. El servidor valida las referencias, comprueba cifras y selecciona los enlaces institucionales. Si la respuesta no pasa los controles o falla la API se ofrece la guía local.

Para probarlo, pregunta «Somos una protectora. ¿Qué tareas de prácticas podemos plantear para mejorar las adopciones y cuánto cuesta la gestión?». Después pregunta «¿Y quién cotiza?». Inicia otra conversación para cambiar de caso.

El [informe comparativo](qa/luna-evidencia-2026-12-12/informe.html) se puede abrir sin conexión. Permite comparar el selector histórico y las versiones con redacción, incluidos los fallos, las fuentes, los tiempos y las comprobaciones posteriores.

## Guía local para estudiantes, personas tituladas, entidades y docentes

[Abre el chat de la guía en GitHub Pages](https://paduce.github.io/socialfecem-demo/#guia). Para probar la misma versión en tu ordenador, ejecuta `npm run guia` y entra en [127.0.0.1:3001/#guia](http://127.0.0.1:3001/#guia). Con este comando el servidor solo sirve páginas y recursos públicos, no lee `.env` ni habilita la API de chat. Tras la carga puedes seguir preguntando en esa pestaña sin conexión. Para navegar a otras páginas o consultar las fuentes externas hace falta conexión con el servidor correspondiente.

En **Preguntas** hay 150 consultas distribuidas en 17 temas. El buscador admite sinónimos, abreviaturas, términos sin tildes y códigos. Si queda una sola coincidencia, Intro la abre. Elige una pregunta para empezar un tema sin heredar el perfil anterior. El texto que estuvieras preparando se conserva. Las sugerencias que aparecen tras una respuesta sí continúan la conversación.

También puedes escribir libremente. La guía local normaliza la consulta, detecta tema y perfil, toma en cuenta los últimos turnos y elige fichas, ejemplos o plantillas revisadas. Distingue entre normas, orientaciones del proyecto y propuestas. No consulta plazas, expedientes o cambios de última hora. Si la respuesta no encaja, indica la titulación, el plan o código, el curso y el trámite que quieras hacer, sin datos personales.

Ejemplos para probar el seguimiento en una misma conversación

- «¿Cuántas horas tienen las prácticas en MIM?» → «¿Y el plan 679?» → «¿Y si son extracurriculares?»
- «¿Con qué antelación entrego el TFG al director?» → «MIM» → «¿Y en ADE?»
- «¿Qué TFG se hicieron en 2025 de MIM?» → «¿Y los de ADE?»
- «Somos una ONG y queremos ofrecer prácticas» → «Ya tenemos a la persona» → «¿Hay un plazo para hacerlo?»

## Cómo editar preguntas y respuestas

Abre [guia/contenido.js](guia/contenido.js) y busca la pregunta o el tema. Puedes plegar cada tema en el editor. Para corregir un texto basta con editar su campo `respuesta` y comprobar las `fuentes`.

| Campo | Para qué sirve |
| --- | --- |
| `pregunta` | Texto del botón. Si se omite, la ficha queda disponible para conversación libre. |
| `id` | Une una consulta con su respuesta. Si dos preguntas usan el mismo identificador, escribe la respuesta una sola vez. |
| `fuentes` | Claves separadas por espacios. Las direcciones están en [knowledge.js](knowledge.js). |
| `respuesta` | Texto revisado que sirve de base al chat. |
| `sugerencias` | Preguntas de continuación que conservan el contexto. |

Las entradas con solo `pregunta` calculan o componen la respuesta al consultar. Para modificar esas respuestas revisa [planes y horas](guia/planes.js), [guías docentes](guia/guias-docentes.js), [ejemplos](guia/ejemplos.js) o [propuestas](guia/propuestas.js). El [motor](guia/index.js) reúne las reglas de [proyecto](guia/rutas-proyecto.js), [prácticas](guia/rutas-practicas.js) y [trabajos académicos](guia/rutas-academicas.js).

Tras editar, ejecuta `npm test` y `npm run informe:guia`. El [informe](qa/informe-guia.html) sirve para consultar los resultados. Las modificaciones manuales del informe se pierden al generarlo de nuevo.

## Versiones

- [GitHub Pages](https://paduce.github.io/socialfecem-demo/) funciona aunque el ordenador esté apagado. El asistente utiliza respuestas revisadas en el propio navegador. Las preguntas no se envían a OpenAI en esta versión.
- La versión local con GPT-6 Luna se inicia con `npm start` en [localhost:3000](http://localhost:3000). La variable `OPENAI_API_KEY` se lee por orden de prioridad del entorno, de `.env.local` o de `.env`. Solo `npm start` y `npm run dev` cargan `.env.local` automáticamente. El túnel y las pruebas de pago mantienen su configuración independiente. Si la clave falta, caduca o falla, el chat indica que responde la guía local.
- Para compartir la versión con Luna en este Mac, haz doble clic en [Compartir.command](Compartir.command) o ejecuta `npm run compartir`. El lanzador inicia su propio servidor y muestra una dirección de Cloudflare en Terminal. No hace falta arrancar antes `npm start`. El enlace también se guarda en `.demo-url` mientras se comparte la web.

## Cómo mantener activa la demo

Mantén el Mac despierto y conectado, con la ventana de Terminal abierta. Pulsa Control + C en esa ventana para dejar de compartir. Quien conozca el enlace puede hacer consultas que consuman crédito de la API. Una [dirección temporal de Cloudflare](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/) deja de servir al cerrarse el proceso. Al abrir de nuevo el lanzador se obtiene una URL diferente. Si caduca la clave de OpenAI, la demo sigue funcionando con la guía local. Para cambiar la clave actualiza `.env` y vuelve a iniciar el servidor.

Esta carpeta incluye una copia local de cloudflared para el Mac, excluida del ZIP y de GitHub. En otro equipo se necesita [cloudflared instalado](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/) para crear un enlace temporal. Para utilizar la web localmente basta con Node.js. Si al descomprimir el ZIP se pierden los permisos de ejecución del archivo de doble clic, `npm run compartir` realiza la misma operación.

## Organización y publicación

- Las rutas se definen en `routes.json`. La estructura común y las páginas están en `pages/`. Las imágenes de la web original y las fuentes locales Nunito y Manrope con sus licencias están en `public/`.
- Se ha completado el contenido de Proyectos y Prácticas, vacío en la referencia, y se ha mantenido la página adicional de TFG premiados. La portada y las tres noticias enlazan a sus versiones locales. Los formularios remiten a la Universidad. La demo no recoge inscripciones, mensajes de contacto ni comentarios.
- Para ejecutar las pruebas sin gastar crédito usa `npm test`. Para generar la web estática usa `npm run build`. El destino predeterminado es `dist/`. Para evitar incorporar ficheros ajenos, el destino debe ser nuevo. Puedes elegir otro con `npm run build -- nueva-carpeta`.
- El [repositorio público](https://github.com/Paduce/socialfecem-demo) contiene exclusivamente la salida estática. Para actualizarlo, publica el contenido generado, incluido `.nojekyll`, en la raíz de su rama main. Nunca publiques la carpeta completa del proyecto ni sirvas sus ficheros con un servidor genérico.
- `npm run dev` reinicia el servidor al cambiar los módulos de Node. Reinícialo también tras modificar recursos de `public/`.

## Prompt V3 y fuentes

El servidor carga [prompt-v3.md](prompt-v3.md) al arrancar. Contiene la adaptación de las nueve secciones del prompt facilitado al modelo y el formato de respuesta de la web. El asistente cita fuentes externas. El correo del equipo se muestra como contacto y la dirección de SocialFECEM se devuelve en texto solo cuando se solicita. El catálogo general de Zaguán permite buscar trabajos y no acredita por sí solo un TFG concreto. La guía de GitHub Pages comparte el saludo, las fichas públicas y el tratamiento de perfiles. Usa reglas y plantillas, sin acceso a Luna, ni lectura de ficheros privados ni verificación de fuentes en directo.

El servidor compara las fuentes relacionadas con las fichas elegidas, incluidas las de gestión, precios públicos y exenciones. [fuentes.js](fuentes.js) contiene indicadores de páginas públicas y huellas SHA-256 de PDF. Se comprueban rutas institucionales fijas sin preguntas ni identificadores del visitante. Si falla la conexión, hay un reintento breve. La comprobación se reutiliza durante una hora si coincide y durante un minuto si falla. Si se detecta un cambio se retira la explicación afectada y se conservan los enlaces oficiales. Si falta acceso se muestra un aviso. La comprobación de las referencias completas, incluidas las tablas de los planes, se realiza por separado.

Estos controles no validan cada frase, no leen expedientes y no comprueban vacantes en tiempo real. Si hay cambios, revisa las fuentes y la síntesis antes de actualizar los indicadores o las huellas. Para las estancias de TFG se distinguen las orientaciones de las guías internas y los máximos publicados por UNIVERSA. El Plan de Formación del INAEM, Enlazar y Arraigo tienen fichas independientes.

## Chat y datos

[El catálogo](guia/contenido.js) contiene las respuestas públicas. [knowledge.js](knowledge.js) reúne los enlaces y los patrones de la guía local. Las guías de estudiantes, entidades y profesorado, el reglamento, los folletos, las ideas de TFG y las preguntas frecuentes se han revisado manualmente. Se han priorizado las correcciones de febrero de 2026 y se ha incluido información de la nueva web. No se indexan los originales ni se incorporan automáticamente documentos nuevos.

`faq.js` gestiona las restricciones de privacidad, los saludos, los perfiles y las consultas repetidas. La guía del navegador está en `guia/`. El [mapa de fuentes y criterios](qa/fuentes.md) explica cómo mantener el contenido, las rutas de respuesta y el catálogo de preguntas.

[chat.js](chat.js) filtra consultas restringidas antes de la llamada. [El módulo de Luna](luna/generar.js) utiliza Responses con `store: false`, razonamiento `medium` y sin búsqueda web. Los saludos, perfiles simples y bloqueos preventivos pueden resolverse sin llamar a la API.

### Memoria de la conversación con Luna

La pestaña mantiene la conversación mientras la página está abierta. El botón **Nueva conversación**, «olvida todo» y la recarga de la página borran el contexto. Cerrar y abrir el panel lo conserva. Si se declara otro perfil, la siguiente respuesta prescinde del caso anterior. Los mensajes bloqueados por privacidad se excluyen del historial.

Cuando se pregunta por fechas, la sesión también conserva el último periodo interpretado y las categorías de los trámites para entender las repreguntas. La fecha actual se vuelve a calcular en cada petición. El navegador envía hasta 12 pares de pregunta y respuesta. Cuando se completa esa ventana, Luna resume los cuatro pares más antiguos durante la interpretación de la siguiente consulta. Quedan ocho pares completos y se incorpora el nuevo. [El resumen](luna/memoria.js) utiliza categorías cerradas para datos del caso, temas, decisiones y pendientes. Se distingue la titulación personal de los grados considerados para una oferta. Si se omite o falla la interpretación se conservan los datos básicos reconocidos y se avisa. Las categorías son limitadas y pueden perderse matices de los primeros mensajes.

[La firma de sesión](luna/sesion.js) vincula el resumen y el historial que emitió el servidor. Si falla la comprobación, se descarta ese contexto y se avisa al usuario. El modelo puede resolver referencias a respuestas previas, pero solo los mensajes de usuario y los datos declarados alimentan el cálculo. Para hechos institucionales se vuelve a consultar la evidencia. La guía estática de GitHub Pages sigue usando su historial local reducido.

Las pruebas automáticas de [memoria](memoria.test.js) simulan la API. Para repetir las dos conversaciones sintéticas con Luna, ejecuta `node --env-file=.env.local qa/conversaciones.js` y `node --env-file=.env.local qa/conversaciones.js --entidad`. Consumen crédito. La primera intercala saludos para forzar varias rondas de resumen. La segunda encadena consultas de una asociación. Los controles comprueban aspectos concretos de continuidad y requieren revisar la calidad de las respuestas por separado.

En las pruebas del 13 de diciembre de 2026 se comprobó lo siguiente.

| Escenario | Resultado observado |
| --- | --- |
| Estudiante, 29 turnos con Luna y respuestas directas | En el turno 14 sumó 325 + 190. Tras corregir 325 por 210, los turnos 16 y 26 dieron 400. Recordó la línea de TFG pendiente. |
| Asociación, 18 turnos con Luna y un bloqueo preventivo | La primera ejecución cambió indebidamente el perfil. Tras fijar el perfil declarado y separar los grados de la oferta, recordó la asociación, la modalidad extracurricular y las opciones de Economía y MIM. |
| Prueba automática con 1.000 saludos | Se mantuvo el límite de 12 pares y la cifra inicial. Esta prueba mide el tamaño del contexto, sin evaluar la comprensión de Luna. |

### Evidencia y privacidad

Los títulos y enlaces de [17 trabajos de Zaguán](guia/zaguan.js) se han comprobado sin iniciar sesión. En [la prueba de 24 consultas](qa/privacidad/README.md) se distinguen la cita de una publicación, el tema de un trabajo sin ficha contrastada y las preguntas mixtas. Para un trabajo concreto el título enlaza a su ficha cuando está disponible.

[El filtro de privacidad](guia/privacidad.js) separa las peticiones restringidas de la consulta pública. Si detecta identificadores, datos personales aportados o instrucciones de configuración, responde localmente. Si solo se piden datos privados junto a una pregunta válida, puede enviar a Luna la parte pública. Los turnos marcados como privados o mixtos quedan fuera de la memoria del chat.

[El índice de evidencia](luna/evidencia.js) reúne 407 entradas públicas o saneadas. Incluye guías por código de asignatura y ejemplos documentados por separado. Combina las fuentes que identifica Luna con una búsqueda de palabras relevantes. En las sumas de horas, el modelo identifica las cantidades del mensaje y el servidor realiza la operación. La respuesta se redacta con los documentos recuperados y cada bloque debe indicar su procedencia. Los enlaces visibles proceden de [knowledge.js](knowledge.js). Si falta un enlace público verificado, se explican los hechos que se pueden divulgar y se omite la cita. Los localizadores de los originales se reservan para la auditoría del servidor. Se filtran los enlaces circulares.

[El validador](luna/verificar.js) rechaza referencias ajenas al material recuperado, determinados datos sensibles, cifras sin apoyo y textos de más de 2000 caracteres. Se admite una segunda redacción cuando fallan los controles de cifras, importes, programas, longitud, privacidad de las referencias, asociación de porcentajes, medición, asignaturas o [identidad entre registros](luna/relaciones.js). El control de cifras comprueba que el número figura en las fuentes citadas, el supuesto de la persona o el cálculo. Los porcentajes e importes requieren apoyo documental. Una cifra puede aplicarse a un perfil equivocado aunque supere este control.

La aplicación no guarda conversaciones en disco. La configuración de almacenamiento de Responses no garantiza la ausencia de registros técnicos del proveedor. Los ficheros de evaluación solo contienen ejemplos de prueba y resultados de esos ejemplos.

La detección de identificadores en las preguntas es preventiva y no reconoce todos los datos personales. La web conserva los nombres académicos y créditos que aparecen en el sitio original, separados de la base del asistente. El servidor limita el uso a 24 consultas por minuto por dirección de conexión. A través de un túnel local los visitantes comparten ese límite. La clave y los documentos de trabajo quedan fuera de la publicación y del ZIP.

## Validación del asistente

### Comparación con la redacción de Luna

El [informe de diciembre](qa/luna-evidencia-2026-12-12/informe.html) separa las 30 preguntas reformuladas en reserva, las 24 históricas, las 120 conversaciones de estrés y las 24 repeticiones. Se conservan las tres mediciones completas y la comprobación dirigida de los últimos cambios. Consulta el [método y los resultados](qa/luna-evidencia-2026-12-12/README.md). Para generar el informe de nuevo sin usar la API, ejecuta `node qa/luna-evidencia-2026-12-12/informe.mjs`.

### Evaluación histórica del selector

El [selector anterior](luna/selector.js) y la [composición por fichas](luna/respuesta.js) se conservan para reproducir las mediciones siguientes. Los comandos `comparar:luna` e `informe:luna` corresponden a ese sistema.

Las 560 preguntas anteriores se mantienen. Se añadieron una [muestra de 36](qa/ineditas.js) y [otra de 24](qa/reserva-luna.js). En el primer ensayo de cada muestra se superaron 33 y 23 controles. Estas preguntas se revisaron después, por lo que los resultados finales sirven como regresión.

| Grupo | Guía local | Selección de fichas | Adaptación | Final con contraste |
| --- | ---: | ---: | ---: | ---: |
| 560 históricos | 560 | 530 | 534 | 560 |
| 36 nuevos | 21 | 35 | 35 | 35 |
| 24 adicionales | 16 | 23 | 24 | 24 |

El [informe de Luna](qa/informe-luna.html) reproduce decisiones reales del selector histórico. Se comprueban conceptos, enlaces, texto excluido y privacidad en el último turno. La clasificación interviene en 607 de los 620 turnos finales. Los demás se resuelven directamente. En N27 se solicita el grado antes de dar un plazo de TFG. La prueba exige el dato sin esa aclaración. Al seleccionar MIM en la web se obtiene la guía de la asignatura 27632.

- `npm run informe:luna` reproduce sin conexión las decisiones de [qa/selecciones.json](qa/selecciones.json) y regenera el informe. Las claves del fichero son huellas de entradas sintéticas. Un cambio en la entrada puede requerir una medición nueva.
- `npm run comparar:luna -- --registro=ensayo.json --salida=detalle.json --fallos` realiza una medición con la API y consume crédito. Usa un nombre nuevo para una medición independiente. Si se reutiliza un archivo se recuperan las decisiones ya guardadas. Para probar solo las dos muestras nuevas añade `--grupos=ineditas,reservaLuna`.
- La evaluación en vivo se detiene si falla la API tras los reintentos. La generación del informe y las comprobaciones de fuentes son tareas independientes. Los resultados de pruebas con el modelo pueden variar entre ejecuciones.

### Historial de la guía local

Abre [el informe de la guía local](qa/informe-guia.html) directamente en el navegador. Es un archivo autónomo con buscador, filtros y enlaces. Permite comparar las respuestas finales, consultar los turnos anteriores y revisar los fallos y la primera medición de reserva. La carpeta `qa/` está fuera de la web.

| Grupo de pruebas | Guía anterior | Primera reserva | Guía del 12 de diciembre |
| --- | ---: | ---: | ---: |
| Original | 116/116 | — | 116/116 |
| Desarrollo | 56/243 | — | 243/243 |
| Reserva | 18/81 | 74/81 | 81/81 |
| Contraste | 1/60 | — | 60/60 |
| Cruces | 4/60 | — | 60/60 |
| Total | 195/560 | — | 560/560 |

Son 560 casos diferentes con 670 mensajes de usuario simulados. 87 tienen más de un turno. Se contrasta la respuesta al último mensaje. Los 81 de reserva se separaron antes de editar el motor. Se probaron al acabar la primera ronda y después se corrigieron los fallos. El resto sirvió para el desarrollo o la regresión. Las cifras miden estas comprobaciones internas y no predicen la exactitud ante consultas nuevas. En R6 falló la interpretación aunque el primer control automático la aceptó. En R32 el control no reconoció una paráfrasis.

| Comando | Uso |
| --- | --- |
| `npm test` | Pruebas del servidor y de los módulos de la guía, banco completo de la guía local y comprobación de que la versión híbrida conserva los aciertos al reproducir las selecciones guardadas. No usa saldo. |
| `npm run test:documentos` | Probar la guía local con las dos series de contenido, privacidad y el contraste adicional. |
| `npm run informe:documentos` | Regenerar el informe a partir de los ensayos guardados, sin consultar la API. |
| `npm run auditar:documentos -- qa/documentos/resultados/*.ndjson` | Cotejar los originales, las tablas, el índice y los ensayos sin exponer identidades. Requiere Python 3 y los 24 documentos locales. |
| `npm run test:guia` | Motor, perfiles, enlaces, menú, límites, exportación y los 560 casos. No necesita credenciales. |
| `node qa/banco.js --grupos=reserva,cruces` | Ejecutar grupos concretos. Añade `--salida=resultado.json` para revisar las respuestas completas. |
| `npm run informe:guia` | Regenerar el informe local a partir de las respuestas actuales y las mediciones guardadas en `qa/referencia-guia.json`. |
| `npm run verificar:fuentes -- --detalle` | Contrastar las referencias públicas del catálogo actual con sus indicadores o huellas. Necesita conexión y no envía preguntas ni datos de visitantes. |

Estas pruebas de Node verifican también que la exportación produce las mismas respuestas. Las comprobaciones visuales de navegador se realizan aparte de `npm test`.

### Evaluaciones históricas y versión opcional con modelo

Abre [el informe del prompt V3](qa/informe-v3.html) en un navegador para buscar preguntas y comparar respuestas de Luna y de la guía. Se conserva [el informe anterior](qa/informe.html) del 11 de diciembre de 2026. Las ejecuciones posteriores de las pruebas no modifican los informes.

`npm run test:luna` repite únicamente los 116 casos originales con la API y consume crédito. Cada caso empieza sin historial salvo cuando incluye un turno previo de contexto. Para guardar los resultados de Luna ejecuta `node --env-file=.env qa/evaluar.js resultados.json --luna`. Añade `--desde=101` para repetir las 16 preguntas específicas de V3 o `--solo=6,101` para ejecutar casos individuales. Si se proporciona un destino JSON, las respuestas se guardan de forma incremental. Usa un archivo nuevo para cada ejecución. Los casos, referencias documentales y criterios se encuentran en `qa/casos.js`. El servidor web y el exportador excluyen la carpeta de pruebas.

El control automático comprueba conceptos mínimos y enlaces. No detecta por sí solo todas las afirmaciones incorrectas ni todas las paráfrasis correctas. Si cambia la guía, revisa las respuestas completas y los enlaces de las dos versiones. Una pregunta que devuelve la guía de respaldo al fallar la API no cuenta como respuesta de Luna.

Para las gestiones de prácticas se da prioridad a las páginas de [estudiantes](https://universa.unizar.es/estudiantes/practicas-de-estudiante), [entidades](https://universa.unizar.es/entidades-colaboradoras/como-solicitar-una-estudiante-en-practicas) y [titulados](https://universa.unizar.es/titulados/practicas-nacionales-para-titulados) de UNIVERSA y a [la Facultad](https://fecem.unizar.es/informacion-academica/practicas-0). Los ejemplos de colaboración se presentan como antecedentes y no acreditan plazas vigentes.

La búsqueda de ofertas y la inscripción del estudiante se hacen en SIGMA desde UNIVERSA. Los enlaces de los cuestionarios de evaluación varían según el perfil. La Facultad publica el [procedimiento para estudiantes](https://fecem.unizar.es/sites/fecem/files/users/academico/practicas/infografia_estudiantes_proceso_practicas_curriculares.pdf) y [el resumen para los tutores](https://fecem.unizar.es/sites/fecem/files/users/academico/practicas/Proceso%20PR%C3%81CTICAS%20CURRICULARES%20-%20Tutores.pdf). Revisa las fechas y los criterios de matrícula antes de cada curso.

## Demo pública en ChatGPT Sites

[Abre la guía de SocialFECEM](https://socialfecem-demo.pducec.chatgpt.site/#guia). Las 17 páginas funcionan aunque el Mac esté apagado. La versión pública tiene Luna activada. Sin la configuración de servidor, el chat responde en el navegador. La réplica no incluye los documentos originales ni la clave local.

Para regenerar el paquete desde la raíz con Node 22.12 o posterior:

```sh
npm ci --prefix hosting
node hosting/build.js
npm run build --prefix sites/socialfecem-demo
npm run validate --prefix sites/socialfecem-demo
node hosting/verify.js
```

Solo se publica el subproyecto `sites/socialfecem-demo` mediante Sites. La compilación local no actualiza la URL por sí sola. Para habilitar el consumo de API en el servidor se requieren tanto el secreto `OPENAI_API_KEY` de Sites como `LUNA_ENABLED=1`. Retirar el indicador desactiva la API. El límite de solicitudes por instancia no constituye un tope de gasto.
