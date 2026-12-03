// Auto-generated Open Graph image (1200×630), rendered at build time with sharp.
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { readFile } from 'node:fs/promises';
import { stats } from '../data/content';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export const GET: APIRoute = async () => {
  const W = 1200, H = 630;
  // portrait, cropped square and rounded
  const photo = await sharp(await readFile('src/assets/photos/hero.jpg'))
    .resize(380, 380, { fit: 'cover', position: 'north' })
    .composite([{ input: Buffer.from('<svg width="380" height="380"><rect width="380" height="380" rx="48" fill="#fff"/></svg>'), blend: 'dest-in' }])
    .png()
    .toBuffer();

  // sensor-style line
  let d = 'M0,560';
  for (let x = 0; x <= W; x += 10) d += ` L${x},${560 - Math.max(0, Math.sin(x / 38)) * 18 - (x % 140 < 10 ? 14 : 0)}`;

  const statLine = stats.slice(0, 3).map((s) => `${s.value.toLocaleString('en-US')} ${s.label}`).join('  ·  ');
  const svg = `
  <svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" fill="none" stroke="#94a3b8" stroke-opacity="0.08"/></pattern>
      <radialGradient id="glow" cx="0.85" cy="0.1" r="0.7"><stop offset="0" stop-color="#2ee6d6" stop-opacity="0.25"/><stop offset="1" stop-color="#2ee6d6" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="100%" height="100%" fill="#07090c"/>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <rect width="100%" height="100%" fill="url(#glow)"/>
    <path d="${d}" fill="none" stroke="#2ee6d6" stroke-opacity="0.6" stroke-width="2"/>
    <rect x="752" y="118" width="388" height="388" rx="52" fill="none" stroke="#2ee6d6" stroke-opacity="0.7" stroke-width="2"/>
    <text x="72" y="150" font-family="DejaVu Sans Mono, Consolas, monospace" font-size="22" fill="#2ee6d6" letter-spacing="2">PORTFOLIO</text>
    <text x="72" y="235" font-family="Inter, DejaVu Sans, Segoe UI, Arial, sans-serif" font-size="68" font-weight="700" fill="#e6edf3">Victor Chimaobi</text>
    <text x="72" y="315" font-family="Inter, DejaVu Sans, Segoe UI, Arial, sans-serif" font-size="68" font-weight="700" fill="#2ee6d6">Chukwu</text>
    <text x="72" y="385" font-family="Inter, DejaVu Sans, Segoe UI, Arial, sans-serif" font-size="27" fill="#c9d4df">Mechanical Engineer</text>
    <text x="72" y="425" font-family="Inter, DejaVu Sans, Segoe UI, Arial, sans-serif" font-size="27" fill="#c9d4df">Predictive Maintenance &amp; Machine Learning</text>
    <text x="72" y="500" font-family="DejaVu Sans Mono, Consolas, monospace" font-size="18" fill="#94a3b4">${esc(statLine)}</text>
  </svg>`;

  const png = await sharp(Buffer.from(svg))
    .composite([{ input: photo, left: 756, top: 122 }])
    .png()
    .toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
