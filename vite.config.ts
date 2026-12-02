import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg'],
      manifest: {
        name: 'Solar Experience — EXPOCEFMA',
        short_name: 'Solar Experience',
        description: 'Uma jornada interativa pelo universo da energia solar — Escola Flores de Maria, 8º ano vespertino.',
        lang: 'pt-BR',
        theme_color: '#050b1f',
        background_color: '#050b1f',
        display: 'standalone',
        icons: [{ src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,woff2,png,webp}'],
        navigateFallback: '/index.html',
      },
    }),
  ],
})
