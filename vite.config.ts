import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is published at https://wolfmind-lab.github.io/ (root path).
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: { '/api': { target: 'http://localhost:8787', changeOrigin: true } },
  },
  clearScreen: false,
});
