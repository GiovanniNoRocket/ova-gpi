/**
 * Añade una clave estable (`key`) a todos los bloques del seed que no la tengan.
 * Es idempotente: las claves existentes no se modifican.
 *
 * Uso: npx tsx scripts/assign-block-keys.ts
 */
import { readFile, writeFile } from 'node:fs/promises'

import {
  SEED_FILE_PATH,
  assignBlockKeys,
  validateBlockKeys,
  type CourseSeed,
} from './lib/seed-builder.ts'

async function main() {
  const seed: CourseSeed = JSON.parse(await readFile(SEED_FILE_PATH, 'utf-8'))
  const before = seed.modules.flatMap((m) => m.blocks).filter((b) => b.key).length
  const modules = seed.modules.map((m) => assignBlockKeys(m))
  validateBlockKeys(modules)
  const total = modules.reduce((acc, m) => acc + m.blocks.length, 0)
  await writeFile(SEED_FILE_PATH, JSON.stringify({ ...seed, modules }, null, 2), 'utf-8')
  console.log(`✓ ${total - before} claves nuevas asignadas (${total} bloques en total).`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
