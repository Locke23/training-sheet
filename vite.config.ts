// Build do app (PWA) publicado no GitHub Pages.
import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

const FONTS = [['Barlow', 400], ['Barlow', 500], ['Barlow', 600], ['Barlow Condensed', 600], ['Barlow Condensed', 700]]
  .map(([f, w]) => `@font-face{font-family:"${f}";font-weight:${w};font-display:swap;src:url(./fonts/${String(f).toLowerCase().replace(' ', '-')}-latin-${w}-normal.woff2) format("woff2")}`).join('');
const head = `<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Treino"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<style>${FONTS}html{-webkit-text-size-adjust:100%}body{padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);-webkit-tap-highlight-color:transparent}</style>`;

export default defineConfig({
  base: './',
  plugins: [
    { name: 'head', transformIndexHtml: h => h.replace('<!--HEAD-->', head) },
    VitePWA({
      registerType: 'autoUpdate', injectRegister: 'script',
      includeAssets: ['apple-touch-icon.png', 'fonts/*.woff2'],
      manifest: {
        name: 'Treino e Alimentação', short_name: 'Treino', lang: 'pt-BR', start_url: './', scope: './', display: 'standalone', orientation: 'portrait',
        background_color: '#121315', theme_color: '#121315', description: 'Treino em ciclos com animações 3D e cardápio com modo preparo.',
        icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }]
      },
      workbox: { globPatterns: ['**/*.{js,css,html,png,woff2}'], maximumFileSizeToCacheInBytes: 4e6 }
    })
  ],
  build: { chunkSizeWarningLimit: 1200 }
});
