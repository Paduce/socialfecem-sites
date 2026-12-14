// Página 2 del folleto del alumnado. Cada fila reúne una asignatura, un curso y
// una titulación. El año de incorporación al proyecto está en otro catálogo.
import { normalize } from '../intro.js'

export const asignaturasHistoricas = [
  ['Introducción a la Investigación de Mercados', 2, 'ADE'],
  ['Dirección de Entidades de Economía Social', 4, 'ADEi'],
  ['Innovación y Cambio Tecnológico de la Empresa', 4, 'ADE'],
  ['Marketing Público y No Lucrativo', 4, 'MIM'],
  ['Investigación de Mercados II', 3, 'MIM'],
  ['Marketing y RSC', 4, 'MIM'],
  ['Gobierno Corporativo y RSC', 4, 'FICO'],
].map(([nombre, curso, grado]) => ({ nombre, curso, grado }))

export function textoFolleto(filas = asignaturasHistoricas) {
  const detalle = filas
    .map(
      ({ nombre, curso, grado }) =>
        '• ' +
        nombre +
        ' · ' +
        curso +
        '.º de ' +
        grado +
        (grado === 'ADEi' ? ' (sigla del folleto, pendiente de confirmar)' : ''),
    )
    .join('\n')
  return (
    'El folleto de estudiantes recoge estos ejemplos históricos.\n' +
    detalle +
    '\nNo garantizan oferta ni actividad ApS en el curso actual. El curso de una asignatura es distinto del año en que se incorporó al proyecto.'
  )
}
export function asignaturasCitadas(texto) {
  const q = normalize(texto)
    .replace(/\b(mercados) 2\b/g, '$1 ii')
    .replace(/responsabilidad social corporativa/g, 'rsc')
  return asignaturasHistoricas.filter(({ nombre }) => q.includes(normalize(nombre)))
}
