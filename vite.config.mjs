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
                photos: resolve(__dirname, 'photos.html'),
                features: resolve(__dirname, 'features.html'),
                about: resolve(__dirname, 'about.html'),
                navbar: resolve(__dirname, 'components/navbar.html'),
                EightyEightBiThirtyOne: resolve(__dirname, 'components/EightyEightBiThirtyOne.html')
            }
        }
    }
})
