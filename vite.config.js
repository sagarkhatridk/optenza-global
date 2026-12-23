// Vite config for GitHub Pages (from actoelevate-playbook/templates/vite.config.js).
// BASE_PATH is set by the deploy workflow: '/' with a custom domain, '/<repo>/' on <user>.github.io.
// Never hard-code the base elsewhere: use import.meta.env.BASE_URL in code and %BASE_URL% in index.html.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss()],
  // Fixed at build time so the pre-rendered footer and the hydrated one always agree.
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  build: {
    target: 'es2020',
    // The pre-renderer reads dist/.vite/manifest.json to add a modulepreload link for each page's chunk,
    // then deletes it (it is not needed on the live site).
    manifest: true,
  },
})
