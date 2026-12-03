// `npm run cv`: prints the built /cv page to public/docs/Victor_Chukwu_CV.pdf
// with a headless browser (Playwright), always in the light print theme on A4.
// Run after `astro build` (the npm script does both). Then rebuilds the
// "Download all" zip and copies both files into dist/ so a deploy picks them up.
//
// Browser: uses installed Google Chrome by default. Set CHROME_PATH to use
// another Chromium, or run `npx playwright install chromium` and set
// CV_BROWSER=bundled.
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFile, stat, copyFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { join, extname, normalize } from 'node:path';

const DIST = 'dist';
const OUT = 'public/docs/Victor_Chukwu_CV.pdf';
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf', '.xml': 'application/xml',
};

// the site may be built under a base path (GitHub Pages project site)
const base = (process.env.BASE_PATH ?? '/').replace(/\/?$/, '/');

// tiny static server for dist/
const server = createServer(async (req, res) => {
  try {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p.startsWith(base)) p = '/' + p.slice(base.length);
    let file = normalize(join(DIST, p));
    if (!file.startsWith(normalize(DIST))) throw new Error('outside dist');
    if ((await stat(file).catch(() => null))?.isDirectory()) file = join(file, 'index.html');
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end('not found');
  }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const launch = process.env.CV_BROWSER === 'bundled'
  ? {}
  : process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' };

let browser;
try {
  browser = await chromium.launch(launch);
  const page = await browser.newPage({ colorScheme: 'light' });
  // light theme for the screen styles too, in case anything isn't print-scoped
  await page.addInitScript(() => { try { localStorage.setItem('theme', 'light'); } catch {} });
  await page.goto(`http://127.0.0.1:${port}${base}cv/`, { waitUntil: 'networkidle' });
  await page.emulateMedia({ media: 'print', colorScheme: 'light' });
  await page.evaluate(() => document.fonts.ready);
  const theme = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  if (theme !== 'rgb(255, 255, 255)') throw new Error(`print background is ${theme}, expected white (light theme)`);
  await page.pdf({ path: OUT, format: 'A4', preferCSSPageSize: true, printBackground: true, displayHeaderFooter: false });
  console.log(`[cv] wrote ${OUT}`);
} finally {
  await browser?.close();
  server.close();
}

// keep the "Download all" zip and dist/ in step with the new PDF
execFileSync(process.execPath, ['scripts/build-zip.mjs'], { stdio: 'inherit' });
await mkdir(join(DIST, 'docs'), { recursive: true });
await copyFile(OUT, join(DIST, 'docs/Victor_Chukwu_CV.pdf'));
await copyFile('public/docs/Victor_Chukwu_Documents.zip', join(DIST, 'docs/Victor_Chukwu_Documents.zip'));
console.log('[cv] copied PDF and zip into dist/docs');
