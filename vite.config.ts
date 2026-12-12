import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative base: the same build works at a user site (name.github.io), a project site
  // (name.github.io/repo/) or any static host, because every asset URL is relative to index.html.
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 1000, // the lazily loaded WebGL chunk (three + R3F) is intentionally separate
  },
});
