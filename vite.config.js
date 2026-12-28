import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/')) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/framer-motion')) {
            return 'vendor-motion';
          }
          if (
            id.includes('node_modules/@vladmandic/human') ||
            id.includes('node_modules/@vladmandic/face-api') ||
            id.includes('node_modules/tesseract.js')
          ) {
            return 'vendor-biometrics';
          }
          return undefined;
        }
      }
    }
  }
})
