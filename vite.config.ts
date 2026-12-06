import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.svg',
        'apple-touch-icon.png',
        'pwa-192x192.png',
        'pwa-512x512.png',
      ],
      manifest: {
        id: '/enkakuji2/',
        name: '円覚寺 心庭 - 禅問答と覚悟の石',
        short_name: '心庭',
        description: '臨済宗円覚寺・全脳知識ネットワークとフロー理論に基づく自己省察・箱庭瞑想PWAアプリ',
        theme_color: '#070b14',
        background_color: '#070b14',
        display: 'standalone',
        orientation: 'portrait',
        scope: './',
        start_url: './',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        navigateFallbackDenylist: [/\.html$/, /\/haco(\/|$)/, /\/ai-boyfriend(\/|$)/, /\/giji-ai(\/|$)/],
        globPatterns: ['**/*.{js,css,html,svg,png,json,mp3}'],
      },
    }),
  ],
})
