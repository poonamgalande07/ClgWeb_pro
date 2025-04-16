// import { defineConfig } from 'vite'
// import react from '@vitejs/plugin-react'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })



import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,        // Ensure the server runs on the correct port
    hmr: {
      protocol: 'ws',   // Use WebSocket for Hot Module Replacement
      host: 'localhost', // Set the host for WebSocket connection
    },
  },
});
