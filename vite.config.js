import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes all asset paths relative, so the site works on GitHub Pages
// both for project sites (USERNAME.github.io/REPO-NAME/) and user sites
// (USERNAME.github.io) without any changes.
export default defineConfig({
  plugins: [react()],
  base: './',
});
