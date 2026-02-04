import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    proxy: {
      '/api': {
        // For local development with a backend server
        // If you have a local Node server running on port 3001:
        target: 'http://localhost:3001',
        changeOrigin: true,
        // If no backend server, comment out above and uncomment rewrite below
        // rewrite: (path) => path,
      },
    },
  },
});
