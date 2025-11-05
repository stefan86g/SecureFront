import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';

export default defineConfig({
  plugins: [react()],
  server: {
    open: true,
    https: {
      key: fs.readFileSync('../secure-api/cert/server.key'),
      cert: fs.readFileSync('../secure-api/cert/server.crt'),
    },
    port: 5173,
    proxy: {
      '/api': {
        target: 'https://localhost:4000',
        changeOrigin: true,
        secure: false, // allows you to work with a self-signed certificate
      },
    },
  },
});
