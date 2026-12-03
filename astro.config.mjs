// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Site origin (canonical, Open Graph and sitemap URLs), in order of preference:
//   SITE if set (GitHub Pages workflow, or set by hand for a custom domain),
//   then Vercel's production address, which Vercel provides to every build,
//   then the GitHub Pages address.
// BASE_PATH: "/" for a root site; "/portfolio" for a GitHub project site.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = process.env.SITE ?? (vercel ? `https://${vercel}` : 'https://online-engineer.github.io');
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
