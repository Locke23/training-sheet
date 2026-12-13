// Build de arquivo único (HTML com tudo embutido) para o artefato no Claude.
import { defineConfig } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';

const head = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=Barlow:wght@400;500;600&display=swap" rel="stylesheet">`;
export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [{ name: 'head', transformIndexHtml: h => h.replace('<!--HEAD-->', head) }, viteSingleFile()],
  build: { outDir: 'dist-artifact', chunkSizeWarningLimit: 2000 }
});
