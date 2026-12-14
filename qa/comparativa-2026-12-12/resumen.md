# SocialFECEM · Comparación del 12 de diciembre de 2026

En las mismas 120 conversaciones, Astra resolvió dos más que Sol. Dieron la misma calificación en 118 casos y el mismo texto final en 115. Los dos mejoran el resultado anterior de Luna, pero ninguno corrige los seis errores de contenido que comparten. La muestra está diseñada para buscar fallos y no estima la tasa de acierto entre los visitantes.

| Configuración | Completas | Parciales | Incorrectas | Acierto completo |
|---|---:|---:|---:|---:|
| Guía local | 68 | 17 | 35 | 56,7 % |
| Luna anterior | 96 | 11 | 13 | 80,0 % |
| Sol 6.2 medium | 102 | 12 | 6 | 85,0 % |
| Astra 6.3 low | 104 | 10 | 6 | 86,7 % |

Para comparar contenido se usa la respuesta recuperada de Luna en J07. La nota original de la web fue de 12 incorrectas y un fallo técnico. Al recuperar el servicio, Luna dio una respuesta incorrecta en J07. El número de aciertos se mantiene.

## Qué cambia con el modelo

- **D06, empezar prácticas sin firmar.** Ambos eligieron al principio la advertencia adecuada. El segundo paso de Sol la sustituyó por indicaciones generales. Astra conservó la indicación de esperar a la formalización.
- **K02, quién paga a quién.** Astra distinguió los sentidos del pago y Sol pidió una aclaración genérica. Las dos repeticiones de Astra fueron parciales. La ventaja no fue estable.
- En 11 de los 12 casos repetidos por modelo coincidieron las tres respuestas y sus destinos. La excepción de Sol fue D09, donde una vez contestó a la asociación como si fuera estudiante. La de Astra fue K02.
- Antes de la segunda selección, ambos tenían 103 aciertos en el último turno, manteniendo el historial realmente generado. El contraste hizo perder D06 a Sol y mejoró G03 a Astra. No demuestra qué pasaría si se quitase esa etapa en todas las conversaciones.

## Qué revisar en el sistema

| Caso | Evidencia observada | Siguiente revisión |
|---|---|---|
| J02 | El filtro de privacidad rechazó una pregunta pública. Ni Sol ni Astra recibieron el turno final. | Revisar el falso positivo al hablar de la entrada de estudiantes. |
| F09 | El validador rechazó la selección de ambos. La guía de respaldo devolvió el calendario sin el plazo de Economía. | Hacer accesible el plazo específico del código 27431 y registrar el motivo exacto del rechazo. |
| B06 | La ficha de gastos omite la excepción por correcciones de errores ajenos a la entidad. | Incorporar la excepción de [UNIVERSA](https://universa.unizar.es/entidades-colaboradoras/como-solicitar-una-estudiante-en-practicas). |
| I06 e I07 | Baby Grains y FAIM constan en los registros y se habían recuperado al reformular las preguntas. En estas consultas las opciones no contenían el caso solicitado. | Recuperar candidatos por título, entidad y tema antes de pedir la selección. |
| J09 | Se envió el contexto sobre el plazo. Al pasar de ADE a MIM el detalle disponible hablaba de créditos. | Conservar el trámite al cambiar de titulación y consultar la guía correspondiente. |

También hubo errores de elección evitables. En A04, A06 y G01 hay fichas más precisas disponibles. En C07 y J04 ambos identificaron inicialmente la suma de horas, pero la función local no calculó 501 y 515 con esas formulaciones.

## Alcance y reproducción

Se comparó la selección de fichas del asistente, no el conocimiento libre de los modelos. Las consultas se ejecutaron en el motor del chat sin pasar por Cloudflare ni repetir la verificación de enlaces en línea. No se modificó la web. Cada modelo tuvo su propio historial, sin compartir respuestas. Se ejecutaron 120 conversaciones y 24 repeticiones por modelo, 164 turnos y 221 llamadas a la API por modelo. Cinco turnos finales de la muestra principal se resolvieron directamente y uno activó el respaldo por selección inválida en ambos modelos.

Se conservó el criterio del último turno del [banco original](../estres-luna-2026-12-12/casos.json). Para el mismo caso y la misma respuesta se reutilizó la nota anterior, incluida la guía local. Se revisaron las variantes frente al criterio de cada caso. Las parciales no suman puntos. Las pruebas de fichas individuales en comparar.mjs buscan términos específicos en el texto disponible. No demuestran que el dato falte en el documento original.

Para permitir el razonamiento se elevó el máximo de salida de 180 a 4096 tokens y el tiempo de espera a 60 segundos. Dos llamadas de Sol excedieron 180 tokens, una en J08 y otra en una repetición de A01. Ninguna de Astra superó 180. Todas las llamadas tardaron menos de cinco segundos individualmente. La mediana por turno con petición de API, contando las repeticiones y el contraste, fue de 1,33 s para Sol y 2,59 s para Astra en esta ejecución concurrente.

- [Comparación completa en CSV](resultados.csv)
- [Respuestas de Sol](sol.ndjson) y [respuestas de Astra](astra.ndjson)
- Para regenerar el CSV sin llamadas de pago, ejecutar `node qa/comparativa-2026-12-12/comparar.mjs` desde la carpeta del proyecto.

