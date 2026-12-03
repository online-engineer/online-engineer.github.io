// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Site origin (canonical, Open Graph and sitemap URLs).
// The live site is on Vercel at victorchimaobichukwu.vercel.app (the project also
// answers on victorchukwu-sigma.vercel.app; canonical links point every copy here).
// SITE overrides it, e.g. for a custom domain later.
// BASE_PATH: "/" for a root site; "/portfolio" for a GitHub project site.
const site = process.env.SITE ?? 'https://victorchimaobichukwu.vercel.app';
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
