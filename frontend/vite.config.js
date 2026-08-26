import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The proxy forwards /api requests to the Express backend (port 5000)
// so the frontend can call fetch('/api/v1/...') without CORS issues.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});
