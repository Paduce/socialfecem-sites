import { maxAnswer, maxTurns } from './intro.js'

// Doce pares completos en UTF-8, más la pregunta y el resumen acotado.
export const maxBytes = 128 * 1024
const validText = (v, n) => typeof v === 'string' && v.trim() && v.length <= n
export function validarPeticion(body) {
  const { question, history = [], memory } = JSON.parse(body)
  if (!validText(question, 900) || !Array.isArray(history) || history.length > maxTurns) throw new Error()
  if (
    memory != null &&
    (!validText(memory.summary, 2048) ||
      typeof memory.signature !== 'string' ||
      !/^[a-f0-9]{64}$/.test(memory.signature))
  )
    throw new Error()
  return {
    question: question.trim(),
    ...(memory !== undefined && {
      memory: memory && { summary: memory.summary, signature: memory.signature },
    }),
    history: history.map(({ question, answer }) => {
      if (!validText(question, 900) || !validText(answer, maxAnswer)) throw new Error()
      return { question, answer }
    }),
  }
}
