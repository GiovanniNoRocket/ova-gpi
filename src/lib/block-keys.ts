import { randomBytes } from 'node:crypto'

const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyz'

/**
 * Identificador estable de un bloque de contenido. A diferencia del id que asigna
 * Payload, no cambia al reimportar o editar el contenido, por lo que el progreso
 * de los estudiantes (UserProgress.blockId) se enlaza siempre con esta clave.
 */
export function generateBlockKey(): string {
  const bytes = randomBytes(10)
  let suffix = ''
  for (const byte of bytes) suffix += ALPHABET[byte % ALPHABET.length]
  return `b-${suffix}`
}

export const BLOCK_KEY_PATTERN = /^b-[0-9a-z]{10}$/
