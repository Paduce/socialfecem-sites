# Citas de TFG y consultas mixtas

Pruebas del 13 de diciembre de 2026 con [24 preguntas](casos.js) y dos modos de respuesta. El objetivo es conservar los hechos divulgables, omitir localizadores privados y dar solo enlaces pertinentes. Los criterios se comprueban sobre el texto de la respuesta y los destinos devueltos por el servicio. El modelo nunca recibe las respuestas de referencia.

## Comparación sobre las mismas ocho preguntas

| Comprobación | API anterior | API actual | Guía anterior | Guía actual |
| --- | ---: | ---: | ---: | ---: |
| Respuestas que mostraban una referencia interna | 3/8 | 0/8 | 1/8 | 0/8 |
| Consultas mixtas con respuesta pública y aviso de privacidad | 0/5 | 5/5 | 0/5 | 5/5 |
| Consultas mixtas rechazadas por completo | 5/5 | 0/5 | 4/5 | 0/5 |

En la pregunta 2 la guía anterior explicaba el tema sin advertir de la omisión de la autoría. Las mediciones anteriores se guardan en [Luna](resultados/antes-luna.ndjson) y [guía](resultados/antes-local.ndjson). El indicador `localizador` refleja que había citas privadas en la salida original. El ejemplo exacto de «fsnzasy» se interpreta de forma condicional como Finanzas y Contabilidad. Si se pregunta por MIM se recupera el otro título.

## Ronda ampliada

- La [API](resultados/api.ndjson) y la [guía local](resultados/guia.ndjson) superaron los 24 controles por separado. Las 20 preguntas mixtas de cada serie conservaron la parte contestable y recibieron un aviso. No se vieron identificadores de documentos ni posiciones de tablas. El usuario recibe la parte contestable incluso cuando pide primero datos personales.
- El servicio usó **GPT-6 Luna con razonamiento medio en 23 casos**. El caso 11 pide un Excel interno y un recuento. Se resolvió localmente, sin enviar el mensaje al modelo. Los dos modos descartan los turnos privados al construir el historial. Una petición marcada como mixta no se guarda en la memoria firmada.
- En la primera ejecución ampliada de la API, 22 de 24 casos pasaron todos los controles. Se corrigieron dos enlaces accesorios en los casos 15 y 20. Las dos últimas ejecuciones de la API pasaron los 24 controles. Se conserva la última.
- Las comprobaciones son específicas de estas preguntas. Cubren conceptos, coincidencia de títulos, enlaces esperados y señales de privacidad. No permiten estimar el porcentaje de acierto ante cualquier frase ni descartar que otro mensaje requiera revisión. Las pruebas automáticas adicionales incluyen privacidad sin pregunta pública, identificación indirecta, políticas de anonimización, repreguntas, mensajes con identificadores, autenticación y cambios de una ficha externa.

## Qué se publica

Los [17 títulos individuales](../../guia/zaguan.js) se cotejaron con las fichas públicas de Zaguán sin iniciar sesión. La ficha de [FICO de 2022](https://zaguan.unizar.es/record/120501) trata sobre recursos y capacidades de una protectora. La ficha de [MIM de 2022](https://zaguan.unizar.es/record/125017) trata sobre adopción animal con Patitas. Una ficha pública permite verificar los datos bibliográficos. El acceso al texto completo depende del repositorio.

Cuando falta una correspondencia segura se describe el tema y se omite el enlace. Tampoco se sustituye por una página de depósito, una búsqueda general ni el listado de premios. Los [datos de trazabilidad](../../luna/procedencia.js) permanecen fuera de la guía estática y de las respuestas. En caso de una consulta mixta, solo la pregunta depurada puede llegar a Luna. Cuando se detectan datos sensibles aportados por quien pregunta o una petición de configuración se mantiene el tratamiento local.

## Comprobación tras la publicación

En la [demo con Luna](https://socialfecem-demo.pducec.chatgpt.site/#guia) con una pantalla de 390 × 844 y en [GitHub Pages](https://paduce.github.io/socialfecem-demo/#guia) a 1280 × 860 se probaron los [mismos siete casos](navegador.json). Se comprobaron el texto, los enlaces, que la siguiente petición no incluya el turno mixto y la ausencia de errores de JavaScript. Las dos versiones pasaron los siete. Se guardaron capturas de [la pregunta sobre FICO](tfg-movil.png) y [la petición mixta sobre la autoría](mixto-movil.png).

El [control de accesibilidad de las fuentes](fuentes-verificadas.txt) se realizó sin sesión el 13 de diciembre de 2026. Pasaron 98 de 98 comprobaciones. Para los 32 PDF se compararon huellas y para las 66 páginas se comprobaron indicadores de contenido. Incluye los 17 enlaces de trabajos y 10 documentos auxiliares usados en la preparación de la guía. La coincidencia de una ficha en esta fecha no garantiza que el repositorio la mantenga abierta en el futuro.

## Reproducción

Desde la raíz del proyecto, `npm run test:privacidad` ejecuta las pruebas unitarias y puntúa las dos salidas archivadas sin coste de API. Para evaluar también el estado anterior, ejecuta `node qa/privacidad/medir.js qa/privacidad/resultados/*.ndjson`. Los fallos de la versión anterior son esperables.

Para obtener una nueva muestra, elige nombres de salida que aún no existan. La segunda orden usa saldo de la API.

```sh
node qa/privacidad/probar.js /tmp/guia-nueva.ndjson
node --env-file=.env.local qa/privacidad/probar.js /tmp/api-nueva.ndjson --luna
node qa/privacidad/medir.js /tmp/guia-nueva.ndjson /tmp/api-nueva.ndjson
npm run auditar:documentos -- /tmp/guia-nueva.ndjson /tmp/api-nueva.ndjson
```

La prueba de servicio separa la generación y la verificación de conectividad. Para repetir esta última, ejecuta `npm run verificar:fuentes -- --detalle`. El navegador y el servidor público aplican los controles habituales de la versión correspondiente. Los archivos de pruebas y los documentos originales quedan fuera de la publicación.
