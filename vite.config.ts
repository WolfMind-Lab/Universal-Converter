import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project URL: https://wolfmind-lab.github.io/Universal-Converter/
// During local development and Windows desktop builds, use the root path.
const base = process.env.GITHUB_ACTIONS === 'true' ? '/Universal-Converter/' : '/';

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: { '/api': { target: 'http://localhost:8787', changeOrigin: true } },
  },
  clearScreen: false,
});
