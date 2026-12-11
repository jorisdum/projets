import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base: the app works from any path (e.g. https://<user>.github.io/video/).
export default defineConfig({
  base: './',
  plugins: [react()],
})
