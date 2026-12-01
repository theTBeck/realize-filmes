import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Pages usa /realize-filmes/. Local fica em /.
const pagesBase = process.env.PAGES_BASE || '/';

export default defineConfig({
  base: pagesBase,
  plugins: [react()],
  build: { target: 'es2022' },
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true }
});
