/**
 * A small 3D wireframe gear train drawn on a 2D canvas with a hand-rolled
 * perspective projection (no 3D library, ~3 kB). Two spur gears mesh at the
 * correct speed ratio; the whole assembly turns towards the pointer and can be
 * dragged to spin. Pauses when off-screen; one still frame for reduced motion.
 */
import { css, alpha } from './charts-lite';

type V3 = [number, number, number];
type Gear = { teeth: number; r: number; depth: number; width: number; x: number; y: number; phase: number; ratio: number };

function profile(g: Gear): [number, number][] {
  const pts: [number, number][] = [];
  const step = (Math.PI * 2) / g.teeth;
  const rr = g.r - g.depth; // root radius
  for (let i = 0; i < g.teeth; i++) {
    const a = i * step;
    // trapezoid tooth: root → flank → tip → flank → root
    pts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
    pts.push([Math.cos(a + step * 0.18) * g.r, Math.sin(a + step * 0.18) * g.r]);
    pts.push([Math.cos(a + step * 0.42) * g.r, Math.sin(a + step * 0.42) * g.r]);
    pts.push([Math.cos(a + step * 0.6) * rr, Math.sin(a + step * 0.6) * rr]);
  }
  return pts;
}

export function mountGears(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const g1: Gear = { teeth: 18, r: 1, depth: 0.16, width: 0.28, x: -0.62, y: 0.1, phase: 0, ratio: 1 };
  const g2: Gear = { teeth: 12, r: 0.69, depth: 0.16, width: 0.28, x: 0.93, y: 0.1, phase: Math.PI / 12, ratio: -18 / 12 };
  const g3: Gear = { teeth: 10, r: 0.58, depth: 0.15, width: 0.22, x: -0.62, y: -1.33, phase: 0.2, ratio: -18 / 10 };
  const gears = [g1, g2, g3].map((g) => ({ g, prof: profile(g) }));

  let spin = 0; // gear angle
  let yaw = -0.5, pitch = 0.45; // assembly orientation
  let tYaw = yaw, tPitch = pitch;
  let vel = 0.012; // spin speed (rad / frame)
  let dragging = false, lastX = 0;

  const project = (p: V3, w: number, h: number, scale: number): [number, number, number] => {
    // rotate around Y (yaw) then X (pitch)
    const [x, y, z] = p;
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
    const f = 4.2 / (4.2 + z2); // perspective
    return [w / 2 + x1 * scale * f, h / 2 - y2 * scale * f, z2];
  };

  const draw = () => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const scale = Math.min(w, h) * 0.3;
    const acc = css('--accent'), mut = css('--muted');
    ctx.lineJoin = 'round';

    for (const { g, prof } of gears) {
      const a = spin * g.ratio + g.phase;
      const ca = Math.cos(a), sa = Math.sin(a);
      const rot = (px: number, py: number): [number, number] => [g.x + px * ca - py * sa, g.y + px * sa + py * ca];
      const face = (z: number) => prof.map(([px, py]) => { const [x, y] = rot(px, py); return project([x, y, z], w, h, scale); });
      const front = face(g.width / 2), back = face(-g.width / 2);
      const loop = (pts: [number, number, number][], col: string, lw: number) => {
        ctx.beginPath();
        pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath();
        ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
      };
      // faint fill on the front face for solidity
      ctx.beginPath();
      front.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.closePath();
      ctx.fillStyle = alpha(acc, 0.05); ctx.fill();
      loop(back, alpha(mut, 0.35), 1);
      // tooth-tip edges joining the faces (depth cue: nearer = brighter)
      for (let i = 1; i < prof.length; i += 4) {
        for (const k of [i, i + 1]) {
          const [x1, y1, z1] = front[k], [x2, y2] = back[k];
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
          ctx.strokeStyle = alpha(acc, Math.max(0.15, 0.6 - z1 * 0.25)); ctx.lineWidth = 1; ctx.stroke();
        }
      }
      loop(front, alpha(acc, 0.85), 1.4);
      // hub, bore and spokes
      const ring = (r: number, z: number) => Array.from({ length: 28 }, (_, i) => { const t = (i / 28) * Math.PI * 2; const [x, y] = rot(Math.cos(t) * r, Math.sin(t) * r); return project([x, y, z], w, h, scale); });
      loop(ring(g.r * 0.28, g.width / 2), alpha(acc, 0.6), 1.2);
      loop(ring(g.r * 0.12, g.width / 2), alpha(mut, 0.7), 1);
      for (let s = 0; s < 5; s++) {
        const t = (s / 5) * Math.PI * 2;
        const [ax, ay] = rot(Math.cos(t) * g.r * 0.28, Math.sin(t) * g.r * 0.28);
        const [bx, by] = rot(Math.cos(t) * (g.r - g.depth) * 0.86, Math.sin(t) * (g.r - g.depth) * 0.86);
        const p1 = project([ax, ay, g.width / 2], w, h, scale), p2 = project([bx, by, g.width / 2], w, h, scale);
        ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.strokeStyle = alpha(acc, 0.4); ctx.stroke();
      }
      // shaft
      const s1 = project([g.x, g.y, g.width / 2 + 0.35], w, h, scale), s2 = project([g.x, g.y, -g.width / 2 - 0.35], w, h, scale);
      ctx.beginPath(); ctx.moveTo(s1[0], s1[1]); ctx.lineTo(s2[0], s2[1]); ctx.strokeStyle = alpha(mut, 0.6); ctx.lineWidth = 2; ctx.stroke();
    }
  };

  let raf = 0, visible = false, last = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    if (now - last < 1000 / 40) return;
    last = now;
    if (!dragging) vel += (0.012 - vel) * 0.03; // ease back to cruise speed
    spin += vel;
    yaw += (tYaw - yaw) * 0.06;
    pitch += (tPitch - pitch) * 0.06;
    draw();
  };
  const play = () => { if (!raf && visible && !reduce) raf = requestAnimationFrame(loop); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? play() : stop(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  window.addEventListener('themechange', draw);
  window.addEventListener('resize', draw);

  if (!reduce) {
    // assembly turns gently towards the pointer anywhere in the hero
    const host = canvas.closest('section') ?? document.body;
    host.addEventListener('pointermove', (e) => {
      const r = host.getBoundingClientRect();
      tYaw = -0.5 + ((e.clientX - r.left) / r.width - 0.5) * 0.9;
      tPitch = 0.45 + ((e.clientY - r.top) / r.height - 0.5) * 0.6;
      if (dragging) { vel = (e.clientX - lastX) * 0.004; lastX = e.clientX; }
    });
    canvas.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointerup', () => (dragging = false));
    canvas.addEventListener('pointercancel', () => (dragging = false));
  }
  draw();
}
