import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  publicDir: 'site',
  build: {
    rollupOptions: {
      input: ['index.html', 'soluciones/armaduras-de-acero/index.html'],
    },
  },
  server: {
    port: 3000,
    open: false,
    host: '127.0.0.1',
  },
});
