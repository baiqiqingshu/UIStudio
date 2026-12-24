import { cp, readFile, writeFile } from 'node:fs/promises'
const root = new URL('./', import.meta.url)
const out = new URL('../../../dist/vue-diagrams/', root)
const { version, type, description, license, peerDependencies } = JSON.parse(
  await readFile(new URL('package.json', root), 'utf8')
)
const manifest = {
  name: '@ui-studio/vue-diagrams',
  version,
  type,
  description,
  license,
  main: './vue-diagrams.cjs',
  module: './vue-diagrams.js',
  types: './index.d.ts',
  unpkg: './vue-diagrams.global.js',
  jsdelivr: './vue-diagrams.global.js',
  exports: {
    '.': { types: './index.d.ts', import: './vue-diagrams.js', require: './vue-diagrams.cjs' },
    './schema': './schema/flowchart.schema.json'
  },
  sideEffects: false,
  peerDependencies
}
for (const file of ['README.md', 'LICENSE', 'schema'])
  await cp(new URL(file, root), new URL(file, out), { recursive: true })
await writeFile(new URL('package.json', out), JSON.stringify(manifest, null, 2) + '\n')
