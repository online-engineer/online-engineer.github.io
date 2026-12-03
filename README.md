# Victor Chukwu: portfolio

Personal portfolio of Victor Chimaobi Chukwu (Mechanical Engineer, Predictive Maintenance & Machine Learning).
Built with **Astro + TypeScript + Tailwind CSS**. Animations use **Motion** (Framer Motion's library) and CSS.
Charts use **Chart.js**.

- Dark-first design with a light-mode toggle. The visitor's choice is saved.
- Home: Hero → About → Skills → Projects (filterable) → Dashboard teaser → Research → Experience → Certificates & Awards → Contact
- `/dashboard`: KPIs, filters (area, tool, status), projects-by-area and tools charts, research timeline, and GitHub stats fetched at build time
- `/projects/<slug>`: a case study for each project with an interactive results dashboard and the paper figures
- Generated at build time: sitemap, robots.txt, Open Graph image (`/og.png`), and the "Download all" ZIP
- Respects `prefers-reduced-motion`. Keyboard accessible, with visible focus.

---

## Run it locally

Requires Node.js 20+.

```powershell
npm install
npm run dev        # http://localhost:4321
npm run build      # production build into dist/
npm run preview    # serve the production build
```

---

## Edit content

**Most text lives in [`src/data/content.ts`](src/data/content.ts).** Components never need editing for content changes. Two exceptions:

- **CV page:** edit [`src/data/cv.ts`](src/data/cv.ts), then run `npm run cv`. That rebuilds the site and regenerates the downloadable CV PDF and the documents ZIP, so the web CV and the PDF stay in step.
- **Dashboard numbers and data-source notes:** these live in `src/data/dashboards/<slug>.json`.

| What | Where in `content.ts` |
|---|---|
| Name, title, tagline, rotating subtitle, links | `site` |
| About text | `bio` |
| Which photo goes where | `photos` |
| Count-up numbers | `stats` |
| Skills | `skillAreas` |
| Projects and case studies | `projects` |
| Publications | `publications` |
| Experience timeline | `experience` |
| Degree, thesis, transcript note | `education` |
| Certificates and text-only honours | `certificates`, `honours` |

### Add a project
1. Put its figures in `src/assets/projects/<slug>/`.
2. Import them at the top of `content.ts`, then add an entry to `projects` (copy an existing one).
   Set `cover` (the card image) and `figures`.
3. Add its results to `src/data/dashboards/<slug>.json`.
4. Create a dashboard component in `src/components/dashboards/` (copy the closest one) and register it in
   `src/pages/projects/[slug].astro` (the `dashboards` map).
5. Set `repo` to the GitHub repository name to show live stars, language and last-updated date on the card.

### Photos
Photos live in **`src/assets/photos/`**, not `public/`, so Astro can optimise them automatically:
responsive sizes, AVIF and WebP, and lazy loading. Current placement:

| File | Used in | Original |
|---|---|---|
| `hero.jpg` | Hero portrait | studio, black kaftan, standing |
| `convocation.jpg` | About → Education card | graduation gown |
| `about-1.jpg` | Photo strip | studio, seated |
| `about-2.jpg` | Photo strip | studio, white lace, green backdrop |
| `about-3.jpg` | Photo strip | studio, grey jacket, full length |
| `work-cold-room.jpg` | Photo strip (wide) | hands-on work, Solem Agro (SIWES) |
| `work-split-unit.jpg` | Photo strip (wide) | hands-on work, Solem Agro (SIWES) |
| `work-control-panels.jpg` | Photo strip (wide) | hands-on work, Solem Agro (SIWES) |

To swap a photo, replace the file with the same name, or change the import in `content.ts`.
Adjust the crop with `position` (CSS `object-position`, e.g. `'50% 20%'`), and update the `alt` text.

### Certificates
- Files: `public/docs/certificates/<Name>.pdf` and `.jpg`. Thumbnail: `src/assets/certificates/<Name>.jpg`.
- Add a card by adding an entry to `certificates` in `content.ts`.
- The "Download all" ZIP (CV + every certificate PDF) is rebuilt by `scripts/build-zip.mjs` before each build.
- `npm run redact` re-creates the NUESA and NiMechE web copies with the remaining signature strokes blurred.
  It reads from `_private/certificates-web/`.

### Dashboard data
Chart data comes only from `src/data/dashboards/*.json`, one file per project, copied unchanged from the
results files. **Do not invent values.** Open items are listed in
[`src/data/dashboards/TODO.md`](src/data/dashboards/TODO.md).
Only aggregate results go on the site. Never add survey microdata (GESIS licence).

---

## Privacy

- The GitHub repository and the site are **public**. `_private/` holds the original certificate scans,
  raw photos and the brief. It is **git-ignored**. Keep it that way.
- No phone number appears anywhere on the site. The CV in `public/docs/` is the web version.
- Transcripts are not published. Education says "available on request" and links to email.

---

## Deploy

**Live site: https://victorchimaobichukwu.vercel.app** (Vercel project `victorchukwu`).
Vercel builds and deploys every push to `main`. The GitHub Actions workflow runs the Lighthouse
audit and keeps `online-engineer.github.io` as a redirect to the Vercel site.
The site address is set in `astro.config.mjs` (override with `SITE`, e.g. for a custom domain).

The sections below describe the other supported hosts.

### GitHub Pages
1. Create a repository on GitHub:
   - name it **`online-engineer.github.io`** → site at `https://online-engineer.github.io/`, or
   - any other name, e.g. `portfolio` → site at `https://online-engineer.github.io/portfolio/`.
     The workflow sets the base path for you.
2. Push this folder to the `main` branch:
   ```powershell
   git init -b main
   git add .
   git commit -m "Portfolio"
   git remote add origin https://github.com/online-engineer/<repo>.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Every push to `main` now runs `.github/workflows/deploy.yml`. It builds the site (fetching GitHub stats),
   deploys it to Pages, and runs **Lighthouse CI** (targets 95+; reports are saved as a workflow artifact).

### Netlify
New site → import the repository. `netlify.toml` already sets the build command and the `dist` folder.
Optionally set `SITE=https://<your-site>.netlify.app` under Environment variables.

### Vercel
New project → import the repository. `vercel.json` sets everything. Optionally set `SITE` to your domain.

### Environment variables (optional)
| Name | Purpose |
|---|---|
| `SITE` | Full origin, used for canonical, Open Graph and sitemap URLs |
| `BASE_PATH` | Sub-path such as `/portfolio` (set automatically on GitHub Pages) |
| `GITHUB_TOKEN` | Higher GitHub API rate limit for build-time stats (set automatically in Actions) |

If the GitHub API fails, the build still succeeds and the site shows a fallback message.
