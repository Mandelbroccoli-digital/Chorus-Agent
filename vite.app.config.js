import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// React-surface build: mounts src/main.jsx (the real app), leaving index.html
// (the standalone live placeholder) untouched until the main-branch swap.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: resolve(import.meta.dirname ?? process.cwd(), 'app.html'),
    },
    sourcemap: true,
  },
});
