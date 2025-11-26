import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,   // Makes Vite listen on all network interfaces
    port: 5173,   // Your dev server port
    strictPort: true,
  },
});
