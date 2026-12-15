import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  // Served at the domain root (cityscapeviz.com, a custom domain -- see
  // public/CNAME), not a GitHub-Pages-default subpath, so base is '/'.
  // If the custom domain is ever removed, this needs to go back to
  // '/cityscape-viz/' (the project's default github.io subpath) or
  // every asset URL will 404.
  base: '/',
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
