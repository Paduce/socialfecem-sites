# Cotejo documental y pruebas del asistente

Revisión del 13 de diciembre de 2026. [Abrir el informe interactivo](informe.html) en un navegador. Se genera localmente, sin consultar la API. Incluye las respuestas literales, incluso los errores de las primeras rondas, y las observaciones de la lectura posterior. La carpeta de evaluación queda fuera de las dos publicaciones.

## Qué se cotejó

El [inventario](inventario.json) registra 18 documentos de Word y 6 PDF. Identifica cada archivo mediante una huella SHA-256, una descripción funcional, las secciones leídas y las fichas relacionadas. En Word la unidad de comprobación es el párrafo de cuerpo no vacío o la fila de tabla. En PDF es la página. La huella permite detectar cambios. Los apartados, las imágenes y las contradicciones se revisaron manualmente. Los archivos originales permanecen intactos.

Las 31 colaboraciones del documento 20 se resumen en [registro.js](../../guia/registro.js). Los localizadores quedan en [el índice de auditoría](../../luna/procedencia.js). Algunas se muestran agrupadas por entidad. En el documento 21 se mantienen por separado las filas 2 a 20 de [defensas](../../guia/ejemplos.js). Se retiraron firmas, autorías, contactos individuales, enlaces de depósito y datos personales. Los fragmentos de experiencia se redactaron con información agregada. Las instrucciones antiguas y las conversaciones de prueba no son fuentes factuales.

Una síntesis corta había reducido Gardeniers y aRopa2 a una única mención sobre comunicación. Faltaban las personas por actividad, el tipo de trabajo, las acciones y el significado de las cifras. Las fichas separadas permiten localizar el registro aunque el primer paso del modelo no lo elija. La guía muestra el origen documental incluso cuando no hay una página externa que demuestre ese dato.

## Cómo se evaluó

- [G01–G30](casos.js) se redactaron antes de ampliar la información. La primera ejecución volvió a enviar la pregunta sobre Gardeniers al chat disponible entonces. Hubo dos respuestas locales de respaldo tras los controles de cifras. Se conservaron ambas.
- [H01–H30 y P01–P10](ampliacion.js) añaden 30 casos diferentes de contenido y 10 de privacidad. Tres casos tienen turno previo. La segunda serie se usó en mejoras posteriores y ya no sirve como muestra independiente.
- [Comprobaciones adicionales](comprobacion.js) repiten H29 y añaden R01–R07. En total hay 77 casos únicos. Las preguntas parten del contenido documental y de dudas sintéticas. No se usaron conversaciones de visitantes.
- [El ejecutor](ejecutar.js) pasa por la validación de la petición y la misma función de chat que el servidor. Se prueba GPT-6 Luna medio, sin búsqueda web. El modelo recibe la conversación, las reglas y las fichas que recupera el sistema. No recibe criterios ni respuestas esperadas. La comprobación en directo de las referencias queda fuera del ensayo por lotes. Se comprobaron las direcciones institucionales aparte y se hicieron recorridos reales en las dos webs.
- [Los mínimos](medir.js) se calculan para la última respuesta. Comprueban patrones, ruta, incidencias e hipervínculos circulares. Una omisión literal puede ocultar una respuesta válida. Una coincidencia de todos los patrones puede dejar pasar una relación falsa. Se revisaron a mano las respuestas. Hay comentarios en [la revisión inicial](revision.js) y [la del último lote](cierre.js).
- Los [resultados](resultados/) contienen 653 turnos de prueba repartidos en 16 rondas. [Los 33 turnos del navegador](navegador.json) se conservan por separado. Las capturas son texto y metadatos de presentación. No incluyen claves ni firmas de sesión.

| Ronda | Muestra | Resultado de los controles |
| --- | --- | --- |
| 01 | Primeras 30 preguntas antes de la ampliación | 9/30 |
| 06 | Luna, dos series de 30 | 57/60 y 10/10 de privacidad |
| 13 | Última ejecución completa de Luna | 27/30 y 28/30, total 55/60 y 10/10 de privacidad |
| 14 | Comprobación de cambios en el material de campaña y el acceso al cuestionario | 9/9, sin reemplazar respuestas de la ronda 13 |
| 15 y 16 | Guía local publicada | 60/60 de contenido, 10/10 de privacidad y 8/8 en la comparación que incluye H29 |

La ronda 13 dejó pendientes G04, G28, G30, H24 y H25. G28 omitía la columna «Acciones». La comprobación posterior ya la muestra. En los otros cuatro se respondía la duda principal, pero faltaban detalles de la referencia. Las notas cualitativas incluyen también cuestiones que pasaron los controles. Ningún porcentaje establece la probabilidad de acierto en consultas nuevas.

## Reproducir sin consumir crédito

Desde la raíz del proyecto, con Node y Python 3 disponibles, ejecuta según lo que quieras comprobar.

```sh
npm run test:documentos
npm run informe:documentos
npm run auditar:documentos -- qa/documentos/resultados/*.ndjson
node qa/documentos/ejecutar.js --grupo=todo --leer --resumen --salida=qa/documentos/resultados/13-luna-registros.ndjson
npm test
```

El cotejo de privados analiza los campos de autoría y firma revisados, los nombres completos y pares de palabras de esas identidades, identificadores habituales, enlaces de depósito y correos. El informe y las pruebas de navegador se comprueban también. Si cambia un original, se interrumpe el cotejo antes de extraer sus campos. El control no sustituye la revisión de una nueva fuente. Las pruebas de `npm test` funcionan sin los archivos privados.

## Repetir con Luna

Una ejecución nueva consume crédito. Guarda los nuevos ensayos fuera de `resultados/` para mantener las mediciones del informe. El ejecutor exige un destino nuevo y solo vuelve a abrir uno existente si se indica `--continuar` con la misma configuración compatible.

```sh
node --env-file=.env.local qa/documentos/ejecutar.js --grupo=todo --luna --salida=qa/nueva-evaluacion.ndjson
node --env-file=.env.local qa/documentos/ejecutar.js --grupo=comprobacion --luna --salida=qa/nuevas-comparaciones.ndjson
```

Con `--solo=G01,G09,H16` se limita el ensayo a los casos indicados. El asistente puede variar entre ejecuciones. La versión de los datos y la huella parcial del código, disponible desde la cuarta ronda, permiten separar cambios de configuración de repeticiones. Las comprobaciones del navegador se hicieron en la [demo de Luna](https://socialfecem-demo.pducec.chatgpt.site/#guia) y [GitHub Pages](https://paduce.github.io/socialfecem-demo/#guia).
