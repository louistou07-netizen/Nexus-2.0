import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Remplace /Nexus-ia-1.0/ par / si tu utilises un domaine personnalisé
  base: '/Nexus-ia-1.0/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'recharts', 'lucide-react']
        }
      }
    }
  },
  server: {
    port: 3000,
    host: true
  }
});