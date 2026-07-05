import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Göreli yollar — GitHub Pages'te (kullanici.github.io/repo-adi/) düzgün çalışır
  base: './',
  plugins: [react(), tailwindcss()],
})
