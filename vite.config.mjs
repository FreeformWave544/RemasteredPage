import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: './',
  server: { proxy: { '/calendarEvents': 'http://localhost:3000' } },
  build: {
        rollupOptions: {
            input: {
                index: resolve(__dirname, 'index.html'),
                links: resolve(__dirname, 'links.html'),
            }
        }
    }
})
