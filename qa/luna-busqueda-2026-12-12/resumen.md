# SocialFECEM · Luna y búsqueda web · 12 de diciembre de 2026

La búsqueda elevó el número de respuestas completas de 98 a 99 en la primera pasada. La diferencia no se sostuvo al repetir las dos consultas que pasaron a estar completas. Seguiría recomendando Sol 6.2 Medium para este asistente. Si se usa Luna, elegiría Medium sin búsqueda.

## Resultados de la prueba

| Configuración | Completas | Parciales | Incorrectas | Acierto | Mediana | Percentil 95 |
|---|---:|---:|---:|---:|---:|---:|
| Luna Max | 97 | 13 | 10 | 80,8 % | 2,96 s | 22,05 s |
| Luna Medium | 98 | 13 | 9 | 81,7 % | 1,58 s | 4,75 s |
| Luna Medium con búsqueda | 99 | 13 | 8 | 82,5 % | 4,05 s | 7,23 s |

Como referencia, la guía local resolvió 68 de 120, Luna sin razonamiento 96, Sol 6.2 Medium 102 y Astra 6.3 Low 104. Se reutilizaron las mediciones anteriores. Se comparó la respuesta recuperada de Luna tras el corte del túnel en J07, que tampoco fue correcta.

La mediana y el percentil 95 incluyen todos los turnos que llamaron a la API, incluidas las repeticiones y el contraste. La prueba se hizo en paralelo y mide la duración de cada turno del motor, sin las demoras de la web pública. Cada variante gestionó 144 conversaciones con 164 turnos, de los cuales 157 requirieron API. Se generaron 208 peticiones para Max, 217 para Medium y 220 para Medium con búsqueda.

## Qué cambió al activar la búsqueda

| Caso | Sin búsqueda | Con búsqueda | Diferencia observada |
|---|---|---|---|
| A04 | Parcial | Incorrecta | Se confundió la publicación de la oferta con el alta de la entidad. |
| C10 | Incorrecta | Parcial | Se recuperó el intervalo de horas, sin aclarar que las 185 están incluidas en las 420. |
| D09 | Incorrecta | Completa | Identificó el cuestionario de la entidad. En los dos intentos adicionales contestó como si preguntara el alumno. |
| K02 | Parcial | Completa | Distinguió los sentidos del pago. Las dos repeticiones fueron parciales. |
| K06 | Completa | Parcial | El contraste descartó el bloque con la antelación mínima del aviso. |

En 115 de las 120 preguntas la nota fue idéntica entre las dos variantes Medium. En la variante web se pidió una búsqueda al seleccionar las fichas. De 157 búsquedas completadas con las repeticiones, 153 devolvieron fuentes. Se limitaron a unizar.es y aragon.es y sus subdominios. El modelo pudo consultar fuentes para elegir las fichas. El texto y los enlaces visibles siguieron saliendo del servidor. No se ha medido la calidad de un asistente que redacte respuestas libres con los resultados de Internet.

## Qué limita al asistente

Las tres variantes fallaron en B06, F09, I06, I07, J02, J07 y J09. En J02 la consulta activó el filtro local de privacidad antes de acceder al modelo. En B06 la ficha de gastos omite la excepción sobre erratas. Los casos de plazos y antecedentes requieren recuperar el dato concreto del registro o de la guía docente.

En J07, Luna con búsqueda propuso correctamente el acceso al cuestionario de la entidad y el segundo paso del modelo lo sustituyó por información general sobre entidades. En la misma variante, el contraste corrigió dos respuestas y empeoró tres. Los aciertos completos bajaron de 100 a 99. La nota inicial se obtiene sobre el mismo historial observado y no equivale a una ejecución independiente sin contraste.

En el subconjunto de 106 casos en los que el turno final utilizó efectivamente el modelo en las seis configuraciones de modelo comparadas, los aciertos de Max, Medium y Medium con búsqueda fueron 91, 91, 91, respectivamente. Es una comprobación secundaria que excluye bloqueos y respuestas de respaldo, por lo que no sustituye a la muestra completa.

## Límite de salida y estabilidad

Con el mismo máximo de 4.096 tokens de salida de la comparativa de Sol y Astra, Max agotó el presupuesto en siete conversaciones originales y una repetición. Se conservó la respuesta del sistema de respaldo. Al repetir solo esas conversaciones con un máximo de 16.384 tokens, el recuento combinado habría sido de 97 completas, 15 parciales y 8 incorrectas sobre 120. Se trata de una comprobación de sensibilidad con nuevas ejecuciones. El resto de las preguntas no se repitió con ese límite.

Medium recurrió al respaldo por una selección inválida en C10 y la variante web en C07. En ambos casos el modelo eligió detalle sin que se ofreciera esa opción. En ningún caso se contabilizó un respaldo como una selección del modelo.

En los 12 tríos de estabilidad coincidieron el texto y los destinos de la respuesta final en 11 de 12 para Max, 11 de 12 para Medium y 9 de 12 con búsqueda. En C07 con búsqueda cambió el texto pero se mantuvo la calificación parcial.

## Datos y método

Se mantuvieron las 120 consultas y las 24 repeticiones del [protocolo inicial](../estres-luna-2026-12-12/metodo.txt). Se conservó la nota de las respuestas ya revisadas para la misma pregunta y se contrastaron las variantes nuevas con los criterios originales. Se puntúa la última pregunta en contexto. La muestra es intencional, de casos difíciles, y las repeticiones no se suman al porcentaje. El motor de producción se dejó intacto. El modo web habilitó la búsqueda solo en el selector inicial y eliminó de esa etapa las instrucciones incompatibles con navegar.

El [CSV comparativo](resultados.csv) contiene las notas, la pregunta, las respuestas finales, los dominios devueltos, las fichas elegidas, los controles y las fuentes de evaluación. Para regenerarlo sin más llamadas a la API, usa desde la raíz del proyecto el comando `node qa/luna-busqueda-2026-12-12/comparar.mjs`.

