// Offline build: a folder that opens by double-clicking index.html (file://), no server needed.
// Browsers refuse ES modules on file:// pages, so everything goes into one classic script.
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

const classicScript: Plugin = {
  name: 'classic-script',
  enforce: 'post',
  // file:// pages can't make CORS requests, so drop `crossorigin` too.
  transformIndexHtml: (html) =>
    html
      .replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, '<script defer src="$1"></script>')
      .replace(/ crossorigin(?=[ >])/g, ''),
}

export default defineConfig({
  base: './',
  plugins: [react(), classicScript],
  build: {
    outDir: 'dist-offline',
    modulePreload: false, // (its helper's import.meta warning is harmless: nothing is preloaded)
    cssCodeSplit: false,
    rollupOptions: {
      output: { format: 'iife', inlineDynamicImports: true },
    },
  },
})
