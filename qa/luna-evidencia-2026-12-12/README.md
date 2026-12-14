# Comparación de Luna en SocialFECEM

[Informe interactivo](informe.html) · [Métricas](resultados.json) · [Criterios del ensayo de estrés](../estres-luna-2026-12-12/metodo.txt) · [Mapa documental](../fuentes.md)

El 12 de diciembre de 2026 se comparó el selector de fichas con el nuevo servidor que recupera evidencia y redacta. La API confirmó `gpt-6-luna` con razonamiento `medium`. Todas las variantes usan `store: false`, sin herramientas de búsqueda web y con un máximo de 4096 tokens de salida por llamada. Se revisa la última respuesta visible de cada conversación, manteniendo los turnos anteriores. Las repeticiones se estudian por separado.

## Qué se puede concluir

| Muestra | Selector | Redacción inicial | Tras revisar los fallos |
| --- | ---: | ---: | ---: |
| 30 reformulaciones reservadas | 28/30 | 30/30 | 30/30 |
| 24 preguntas de reserva antiguas | 21/24 | 21/24 | 22/24 |
| 120 conversaciones de estrés | 98/120 | 110/120 | 117/120 |
| Casos completos las tres veces en la prueba de estabilidad | 7/12 | 11/12 | 12/12 |

La primera versión ganó 17 casos de estrés y perdió 5. Mejoró en consultas de varias partes, reconocimiento de experiencias documentadas y plazos por código de asignatura. El coste en tiempo es apreciable. La mediana del turno final en las 120 conversaciones pasó de 1,58 a 3,94 segundos. Tras los ajustes fue de 3,61 segundos y el percentil 95 fue de 5,43 segundos. Son tiempos del motor en pruebas concurrentes, sin el navegador, la red del visitante ni la comprobación en directo de los portales.

En la reserva de 30 reformulaciones, las dos mejoras fueron concretar la falta de un plazo de respuesta garantizado y calcular las horas presenciales y autónomas de una práctica de cinco créditos. Es una diferencia pequeña. La reserva mide principalmente comprensión de otras maneras de preguntar. Por construcción, el contenido de las preguntas se conocía. La cifra de 117/120 se obtuvo después de analizar errores de esa misma muestra y sirve como prueba de regresión.

## Separación de las muestras

- El ensayo de 120 casos conserva las [preguntas](../estres-luna-2026-12-12/casos.json), los criterios y la [ejecución previa de Luna Medium](../luna-busqueda-2026-12-12/medio.ndjson). Las [24 preguntas H](../reserva-luna.js) ya habían servido para ajustar el selector. En este análisis usan prefijo `H-` para distinguirlas del bloque H de titulados del ensayo de estrés.
- [reservar.mjs](reservar.mjs) seleccionó 30 conversaciones de [la reserva anterior](../reserva.js) por orden de una huella con semilla fija. Se excluyeron las marcadas como privadas. Para las paráfrasis, Luna recibió únicamente las intervenciones de usuario simuladas, sin fichas ni soluciones. [reserva.json](reserva.json) se cerró antes de modificar el motor. Se comprobó la conservación de números y turnos. Se mantuvo BR31 pese a una ligera diferencia de matiz. El mismo modelo generó las reformulaciones y contestó las preguntas.
- En las dos reservas se ejecutaron el selector y el nuevo sistema. Los criterios y respuestas esperadas quedaron fuera de las peticiones del chat. El historial solo se reconstruye dentro de cada conversación. No se envían documentos originales ni respuestas aportadas por el navegador.
- La medición de contenido es una revisión del asistente, sin validación humana independiente. La categoría completa exige resolver los puntos esenciales y admite una aclaración necesaria. Una omisión sustancial se cuenta como parcial. Un error material o la denegación injustificada de una consulta pública cuentan como incorrectos. La presentación de información no verificada como cierta penaliza aunque haya palabras coincidentes. La métrica principal da cero puntos a las parciales. La guía local cuenta en la experiencia servida y se indica aparte.
- Los controles por términos y destinos de las reservas se conservan como métrica secundaria. Por ejemplo, «asociación» no pasa un control que exige «entidad». Al contrario, una respuesta sobre el indicador CC3 puede mencionar el 90 % sin explicar cómo se calcula. Al revisar el contenido se comprueba el cociente que pide la pregunta en el [apartado 7 del Reglamento](https://socialfecem.unizar.es/reglamento/). Las notas históricas del selector basadas solo en coincidencias no son comparables directamente con la revisión de contenido.
- La comprobación de las fuentes se desactiva en los tiempos de ambas versiones como en el ensayo original. Se ejecutó por separado la [revisión de las 75 referencias](fuentes.log). Se probaron en el navegador real [dos turnos con la verificación activa](navegador.json).

## Diagnóstico y correcciones

La primera medición ya incorpora la excepción de [UNIVERSA sobre las correcciones de anexos](https://universa.unizar.es/entidades-colaboradoras/como-solicitar-una-estudiante-en-practicas) y una corrección del filtro de privacidad para «en nombre de». La diferencia observada incluye mejoras de cobertura y cambios de arquitectura.

En C07 y J04, Luna entendió la suma y devolvió el total. El servidor esperaba los operandos originales y descartó el resultado. Ahora cada número de entrada tiene un identificador y el servidor opera sobre los elegidos. En G05 y H-15 se confundió un compromiso del alumnado con una obligación docente. El índice identifica al destinatario del apartado 5 del [Reglamento](https://socialfecem.unizar.es/reglamento/). En J08 se rechazó la explicación pública del procedimiento de consulta de un informe. El nuevo criterio separa orientación y acceso a datos. Los cambios entre mediciones constan en [ajustes.patch](ajustes.patch).

En el control de 120 quedaron tres respuestas parciales. J09 explica la diferencia entre ADE y MIM tras un «sí» contradictorio. K05 interpreta correctamente los créditos aportados sin explicar el umbral. L05 deniega una solicitud sin precisar que carece de acceso al expediente. En H-20 se atribuyó al INAEM la formación de Enlazar. [UNIVERSA especifica que el curso ha de ser del plan del INAEM](https://universa.unizar.es/titulados/practicas-del-plan-de-formacion-para-el-empleo-del-inaem).

Tras ese control se hizo [un último ajuste](protecciones.patch) para separar los requisitos formativos y explicar los límites de acceso. La [comprobación dirigida](comprobacion.ndjson) cubrió las 54 consultas de ambas reservas y otras 15 conversaciones afectadas, incluidas dos repeticiones. En esa pasada se consideraron completas 30/30 y 24/24 por contenido. Los controles de términos y enlaces dieron 25/30 y 17/24. En H06 se utilizó el respaldo local y H08 fue parcial. Estos resultados no sustituyen los ensayos anteriores. No se volvió a medir el conjunto completo de 120 tras el último ajuste.

## Reproducción y revisión

Desde la raíz del proyecto, `node qa/luna-evidencia-2026-12-12/informe.mjs` verifica las huellas de las entradas y reconstruye el HTML y las métricas sin usar la API. [revision.json](revision.json) y [control.json](control.json) registran las excepciones a la nota completa en las mediciones revisadas. Las notas de estrés del selector se importan de la revisión anterior. El informe solo acepta los archivos registrados en [mediciones.sha256](mediciones.sha256).

[probar.mjs](probar.mjs) usa el mismo punto de entrada que la web para la versión nueva. En el selector histórico ajusta únicamente el transporte para usar el mismo modelo, esfuerzo y límite de tokens. Los ensayos con la API requieren `--en-vivo`, consumen crédito y se guardan por conversación. El programa omite las filas ya presentes. Para realizar otra medición, conserva estos archivos de referencia y usa una copia del directorio de pruebas con salidas independientes. Revisa las nuevas respuestas antes de asignarles notas.

[version.sha256](version.sha256), [control.sha256](control.sha256) y [actual.sha256](actual.sha256) identifican respectivamente el primer motor, el ajuste y la versión local final. Para la versión vigente, `shasum -a 256 -c qa/luna-evidencia-2026-12-12/actual.sha256` comprueba los módulos desde la raíz. Los archivos de este directorio se reservan para desarrollo. El servidor público no los sirve.
