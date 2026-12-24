import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import dts from 'vite-plugin-dts'
import { fileURLToPath } from 'node:url'
const outDir = fileURLToPath(new URL('../../../dist/vue-diagrams', import.meta.url))
export default defineConfig({
  plugins: [vue(), dts({ tsconfigPath: './tsconfig.json', entryRoot: 'src', include: ['src'] })],
  build: {
    outDir,
    emptyOutDir: true,
    lib: {
      entry: fileURLToPath(new URL('./src/index.ts', import.meta.url)),
      name: 'UIStudioVueDiagrams',
      formats: ['es', 'cjs', 'iife'],
      fileName: (format) =>
        format === 'es'
          ? 'vue-diagrams.js'
          : format === 'cjs'
            ? 'vue-diagrams.cjs'
            : 'vue-diagrams.global.js'
    },
    rollupOptions: { external: ['vue'], output: { globals: { vue: 'Vue' }, exports: 'named' } }
  }
})
