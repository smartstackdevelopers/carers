import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The NestJS API (backend/) runs on port 4000 in development; /api is forwarded to it.
const apiProxy = { '/api': { target: 'http://localhost:4000', changeOrigin: true } };

export default defineConfig({
  plugins: [react()],
  server: { port: 5180, strictPort: true, proxy: apiProxy },
  preview: { proxy: apiProxy },
});
