import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => ({
  plugins: [react()],

  base: mode === 'production'
    ? '/fitness-sofia-medina-PFY2202/'
    : '/',

  server: {
    host: '127.0.0.1',
    port: 5173,
    strictPort: true,
  },
}));