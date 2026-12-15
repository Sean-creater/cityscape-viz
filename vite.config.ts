import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  // GitHub Pages serves this project at
  // https://sean-creater.github.io/cityscape-viz/ (a subpath, not the
  // domain root), so built asset URLs need this prefix or they 404.
  base: '/cityscape-viz/',
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  server: {
    host: '0.0.0.0'
  }
})
