import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // The intended arijitcodes05.github.io site is hosted at the domain root.
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
});
