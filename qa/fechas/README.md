# Fechas del chat de SocialFECEM

Comprobación del 13 de diciembre de 2026 con GPT-6 Luna en nivel medio. [Abrir la demo](https://socialfecem-demo.pducec.chatgpt.site/#guia) · [Abrir la guía local](https://paduce.github.io/socialfecem-demo/#guia)

La batería final incluye 51 conversaciones sintéticas y 61 turnos. En las 15 preguntas repetidas con la misma fecha de referencia se pasó de **5 a 15 aciertos**. En los otros 46 turnos se probaron fechas simuladas, formas coloquiales, correcciones y cambios de intención. No hay una medición inicial comparable para esos 46 turnos.

| Ejecución y respuestas | Mismas 15 | Otras 39 | Seguimiento y perfil | Luna | Guía local |
| --- | ---: | ---: | ---: | ---: | ---: |
| [Antes de utilizar el reloj](resultados/antes.ndjson) | 5/15 | — | — | 15 | 0 |
| [Primera ronda con calendario](resultados/luna.ndjson) | 15/15 | 39/39 | — | 54 | 0 |
| [Ampliación a 61 turnos](resultados/intermedia.ndjson) | 15/15 | 39/39 | 6/7 | 59 | 2 |
| [Separación de los dos septiembres](resultados/respaldo.ndjson) | 15/15 | 37/39 | 7/7 | 60 | 1 |
| [Prueba tras ajustar el cambio de año](resultados/tiempos.ndjson) | 14/15 | 38/39 | 7/7 | 61 | 0 |
| [Versión publicada](resultados/ultima.ndjson) | **15/15** | **39/39** | **7/7** | **60** | **1** |
| [Solo guía, antes del ajuste del respaldo](resultados/guia-antes.ndjson) | 15/15 | 32/39 | 4/7 | 0 | 61 |
| [Solo guía, versión publicada](resultados/guia.ndjson) | 15/15 | 39/39 | 7/7 | 0 | 61 |

En la última ronda de la API, tres turnos necesitaron una segunda redacción. Dos trataban de la apertura de SIGMA. En el tercero, Luna volvió a fallar el control temporal y se utilizó la guía local para aclarar que las actas de prácticas curriculares no fijan el fin de unas extracurriculares. La columna de cada motor indica cuántas respuestas se entregaron por esa vía.

### Cómo se puntuó

[El evaluador](evaluar.js) busca referencias de tiempo y condiciones esperadas en cada turno. **La primera lectura automática de la ronda final dio 60/61**. En la simulación del 31 de agosto de 2027, el chat dijo «ya no puedes depositar para esa convocatoria» e identificó el depósito del 19 al 23 de julio. Era correcto. Se incorporó esa expresión al criterio de plazo vencido y se volvieron a evaluar las mismas respuestas, sin regenerarlas. La tabla usa el mismo criterio actualizado en todas las filas.

También se aceptaron «hasta hoy», «en curso» para un plazo y «CV» para currículos. En cambio, la referencia al verano equivocado y la omisión de la fecha de mañana se contaron como errores. Se corrigió el tratamiento de esos dos casos en el código y se repitió la batería. El resultado describe estas preguntas, utilizadas durante el desarrollo. La prueba no verifica todas las afirmaciones ni estima el acierto en consultas nuevas.

El ensayo usa el controlador de la web con el día de consulta simulado. La revisión de las fuentes se hizo por separado. En la [prueba de navegador](resultados/navegador.ndjson) pasaron diez turnos en la demo de Luna y diez en GitHub Pages. En la demo, los diez los respondió Luna sin avisos de fuente. En una comprobación adicional, adelantar el reloj del navegador a abril de 2037 no cambió la fecha del servidor.

## Ejemplos contrastados

| Consulta o situación | Interpretación y comprobación |
| --- | --- |
| «Este verano» el 13 de diciembre de 2026 | Al planificar se toma el verano de 2027. Si ya se hicieron las prácticas, se plantea el de 2026. El [acuerdo de 2026-27](https://academico.unizar.es/sites/academico/files/archivos/ficheros/vgacad/acuerdo_calendario_26-27.pdf) fija el periodo no lectivo del 12 de julio al 31 de agosto de 2027. |
| «¿Puedo seguir trabajando hasta el cierre de actas?» | La práctica curricular tiene que terminar dentro del curso y respetar la fecha del anexo. El límite especial del 27 de septiembre de 2027 es para entregar actas de las prácticas del periodo no lectivo de julio y agosto. Véanse el apartado quinto, punto 6 del acuerdo y el [artículo 13 de la Facultad](https://fecem.unizar.es/sites/fecem/files/users/academico/practicas/nueva_normativa_practicas%20-%20dic-2024%20definitiva.pdf). |
| «Defendí en septiembre» | Para [2025-26](https://fecem.unizar.es/informacion-academica/trabajo-fin-de-grado-2025-2026), el depósito fue del 1 al 4 de septiembre de 2026 y la defensa hasta el 11. |
| «Quiero defender en septiembre» | Para [2026-27](https://fecem.unizar.es/informacion-academica/trabajo-fin-de-grado-2026-2027), el depósito es del 19 al 23 de julio de 2027 y la defensa del 1 al 7 de septiembre. La respuesta cambia al consultar antes, durante o después del plazo. |
| «El próximo curso» | En diciembre de 2026 se refiere a 2027-28. Se identifica el curso, pero se evitan los días de matrícula o convocatorias que aún no se han verificado. |
| «¿Me confirmas la defensa en septiembre de ese curso?» tras preguntar por 2027-28 | Septiembre de 2027 coincide con el comienzo de 2027-28, pero la defensa publicada corresponde a 2026-27. Si se pregunta por una defensa al cierre de 2027-28 se estaría pensando en septiembre de 2028, sin convocatoria verificada. |
| «¿Cuándo amplío matrícula este curso?» | Para asignaturas del segundo semestre de [centros con calendario sucesivo](https://academico.unizar.es/calendario-academico/calendario), como Economía y Empresa, el [plazo general de ampliación](https://academico.unizar.es/grado-y-master/matricula/fechas-de-matricula) es del 28 de enero al 15 de febrero de 2027. |
| «¿Abre SIGMA el 28 porque febrero no tiene 30?» | El [patrón mensual de UNIVERSA](https://universa.unizar.es/estudiantes/practicas-de-estudiante) sirve como orientación. La API carece de acceso a la apertura real. Se corrigió una falsa confirmación del 28 de febrero y se repitieron 11 consultas de SIGMA. |

## Mantenimiento y reproducción

[El reloj](../../guia/fechas.js) calcula el día civil de Zaragoza una vez por petición. [Los calendarios](../../guia/calendario.js) agrupan por año de comienzo del curso. Los datos de 2025-26 y 2026-27 se han revisado contra los acuerdos, el calendario del centro y las tablas de TFG. La etiqueta de cursos posteriores es orientativa. Para incorporar otra edición, añade las fuentes al [catálogo](../../knowledge.js) y los indicadores o huellas al [verificador](../../fuentes.js), después incorpora fechas y pruebas nuevas. No basta con cambiar el año.

En la demo, el periodo de una conversación activa se guarda dentro de la memoria firmada. El nuevo mensaje puede corregirlo. Los datos enviados por el navegador no fijan el reloj. La versión de GitHub Pages utiliza el reloj del dispositivo convertido a la hora de Zaragoza y solo el historial breve de la guía.

Para comprobar los cálculos y volver a puntuar las respuestas guardadas sin consumir API, ejecuta estos comandos.

```sh
npm run test:fechas
node qa/fechas/evaluar.js qa/fechas/resultados/guia.ndjson
npm run auditar:documentos -- qa/fechas/resultados/*.ndjson
```

Para una nueva ejecución con Luna, usa una ruta de salida nueva. Para probar solo la guía, añade `--local` y omite `--env-file=.env.local`. El coste de la ejecución con Luna depende del uso de la API. El banco no lee conversaciones reales ni envía documentos originales.

```sh
node --env-file=.env.local qa/fechas/probar.js qa/fechas/resultados/repeticion.ndjson --simular --variantes --continuidad
node qa/fechas/evaluar.js qa/fechas/resultados/repeticion.ndjson
npm run verificar:fuentes -- --solo=calendarioUZ,acuerdo2627,centro2627,acuerdo2526,matriculaUZ,tfg2526,tfgCurso,estudiantes,facultad,normativa,proceso,estudianteCV --detalle
```
