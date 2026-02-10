import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Für GitHub Pages: Name des Repos (URL: https://username.github.io/rezeptfinder-app/)
  base: '/rezeptfinder-app/',
})
