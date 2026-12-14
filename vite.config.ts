import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
// @ts-expect-error Pure ESM serverless helper shared between Vercel & Vite dev server
import youtubeSearchHandler from './api/youtube-search.js';

function localApiMiddleware(): Plugin {
  return {
    name: 'toeic-quest-local-api',
    configureServer(server) {
      server.middlewares.use('/api/youtube-search', (req, res) => {
        void youtubeSearchHandler(req, res);
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), localApiMiddleware()],
  server: {
    port: 5173,
    strictPort: false,
  },
});
