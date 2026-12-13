

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],

  server: {
    host: '0.0.0.0',
    allowedHosts: ['alok-portfolio-b1az.onrender.com'],
  },

  preview: {
    host: '0.0.0.0',
    allowedHosts: ['alok-portfolio-b1az.onrender.com'],
  },

  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          motion: ['framer-motion', 'gsap'],
        },
      },
    },
  },
});
