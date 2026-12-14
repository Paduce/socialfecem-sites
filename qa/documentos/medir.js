// Misma comprobación de mínimos para los ensayos en directo y el informe sin API.
import { normalize } from '../../intro.js'

function turnosCirculares(turnos) {
  return turnos.some((t) =>
    t.links?.some(
      (u) =>
        u.startsWith('/') ||
        /^(?:https?:\/\/)?(?:socialfecem\.unizar\.es|fecem\.unizar\.es\/socialfecem)/.test(u),
    ),
  )
}

export function medir(c, fila) {
  const preguntas = [...(c.previas ?? []), c.pregunta]
  if (
    fila.id !== c.id ||
    preguntas.length !== fila.turnos.length ||
    preguntas.some((q, i) => q !== fila.turnos[i].question)
  )
    throw Error('Conversación cambiada ' + c.id)
  const ultimo = fila.turnos.at(-1)
  const faltan = c.minimos.filter((x) => !x.test(normalize(ultimo.answer))).map((x) => x.source.slice(0, 46))
  const motor = c.privado
    ? ultimo.ruta === 'privado'
    : fila.api
      ? ultimo.ruta === 'luna'
      : !['privado'].includes(ultimo.ruta)
  const pasa = motor && !faltan.length && !ultimo.fallo && !turnosCirculares(fila.turnos)

  return { ultimo, faltan, motor, pasa }
}
