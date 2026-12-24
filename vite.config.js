
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/namoz-api': {
        target: 'https://namoz-vaqti.uz',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/namoz-api/, '/index.php'),
      },
    },
  },
})
