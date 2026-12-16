import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Root domain GitHub Pages repository (https://madik1139.github.io/) uses base '/'.
export default defineConfig({
  base: '/',
  plugins: [react()],
});
