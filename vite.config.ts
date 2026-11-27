import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  // GitHub Pages serves this repo from /betterquezoncity/; the deploy
  // workflow sets VITE_BASE. Local dev and other hosts stay at '/'.
  base: process.env.VITE_BASE || '/',
  plugins: [react(), tailwindcss()],
  assetsInclude: ['**/*.md'],
});
