// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// SITE and BASE_PATH are set by the GitHub Pages workflow.
// For a repo named "online-engineer.github.io" the base is "/".
// For a repo named "portfolio" it is "/portfolio".
const site = process.env.SITE ?? 'https://online-engineer.github.io';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // cast: @tailwindcss/vite and Astro can ship different Vite type versions
  vite: {
    plugins: [/** @type {any} */ (tailwindcss())],
    // Pre-bundle the browser libraries up front so the dev server doesn't
    // re-optimise them mid-session (that leaves old pages with "504 Outdated
    // Optimize Dep" and blank charts).
    optimizeDeps: { include: ['chart.js', 'motion/mini'] },
  },
});
