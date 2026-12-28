import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'Piyush_Choudhari_Resume.pdf'],
      manifest: {
        name: 'Piyush Choudhari - Portfolio',
        short_name: 'Piyush.dev',
        description: 'Full-stack developer portfolio of Piyush Choudhari',
        theme_color: '#07070c',
        background_color: '#07070c',
        display: 'standalone',
        start_url: '/',
        icons: [
          {
            src: '/pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable',
          },
        ],
        shortcuts: [
          {
            name: 'Admin Dashboard',
            short_name: 'Admin',
            description: 'Manage contact messages and projects.',
            url: '/admin',
            icons: [{src: '/pwa-192x192.png', sizes: '192x192'}],
          },
        ],
      },
    }),
  ],
});