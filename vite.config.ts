import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Node tipleri bu projede kurulu degil; yalnizca ortam degiskeni icin gereken tanim.
declare const process: { env: Record<string, string | undefined> }

// GitHub Pages alt dizinde yayinlanir: https://<kullanici>.github.io/Finnish-Academy/
// Yerel gelistirme ve node sunucusu kok dizinde kalir.
const base = process.env.GITHUB_PAGES ? '/Finnish-Academy/' : '/'

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8787',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
