import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Set base to your repo name for GitHub Pages, e.g. '/b1-grammatik-trainer/'
export default defineConfig({
  plugins: [react()],
  base: '/b1-app/',
  server: {
    proxy: {
      '/api': 'http://localhost:8000',
    },
  },
})

