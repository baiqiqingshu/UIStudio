import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  base: './',
  plugins: [vue()],
  resolve: { dedupe: ['vue'] },
  server: {
    port: 5173,
    strictPort: true,
    fs: { allow: ['.', '../dist/vue-diagrams'] }
  }
})
