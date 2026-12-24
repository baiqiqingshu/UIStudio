import { cp, mkdtemp, rm } from 'node:fs/promises'
import { createRequire } from 'node:module'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

// A real copy under library resolves the Vue peer from library/node_modules.
export async function loadPackage() {
  const dir = await mkdtemp(new URL('../.fishbone-', import.meta.url))
  try {
    await cp(new URL('../../dist/fishbone/', import.meta.url), dir, { recursive: true })
    const esm = await import(pathToFileURL(join(dir, 'fishbone.js')))
    const cjs = createRequire(import.meta.url)(dir)
    return { esm, cjs }
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}
