import { cp, readFile, writeFile } from 'node:fs/promises'
const root = new URL('./', import.meta.url)
const out = new URL('../../../dist/fishbone/', root)
const { version, type, description, license, peerDependencies } = JSON.parse(
  await readFile(new URL('package.json', root), 'utf8')
)
const manifest = {
  name: '@ui-studio/fishbone',
  version,
  type,
  description,
  license,
  main: './fishbone.cjs',
  module: './fishbone.js',
  types: './index.d.ts',
  unpkg: './fishbone.global.js',
  jsdelivr: './fishbone.global.js',
  exports: {
    '.': { types: './index.d.ts', import: './fishbone.js', require: './fishbone.cjs' },
    './schema': './schema/flowchart.schema.json'
  },
  sideEffects: false,
  peerDependencies
}
for (const file of ['README.md', 'LICENSE', 'schema'])
  await cp(new URL(file, root), new URL(file, out), { recursive: true })
await writeFile(new URL('package.json', out), JSON.stringify(manifest, null, 2) + '\n')
