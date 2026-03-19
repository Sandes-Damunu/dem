// ============================================================
// client/vite.config.ts
// Vite configuration for React + TypeScript
// Proxy /api requests to Node.js server on port 5000
// (replaces the "proxy" field that was in CRA's package.json)
// ============================================================
import { defineConfig } from 'vite';
import react            from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Proxy all /api calls to the Express server
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
