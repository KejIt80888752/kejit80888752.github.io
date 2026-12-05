import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Three pages, one React build. Served at the site root so URLs stay the same.
export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        sri: resolve(import.meta.dirname, 'sri-nandana-paradise/index.html'),
        platinum: resolve(import.meta.dirname, 'platinum-landmark/index.html'),
      },
    },
  },
});
