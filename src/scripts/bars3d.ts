/**
 * Rotatable 3D bar chart ("skyline") on a 2D canvas: rows × columns of bars
 * on a floor grid, drawn with a hand-rolled perspective projection (no 3D
 * library). Bars grow in when first seen, the view sways gently, drag to turn
 * it, hover for values, click to pick. An optional translucent reference plane
 * (e.g. "0.5 = chance") cuts through the bars. Pauses off-screen; static (but
 * still draggable) under prefers-reduced-motion.
 */
import { css, alpha, reduceMotion } from './charts-lite';

export type Bars3DOptions = {
  rows: string[];
  cols: string[];
  /** values[row][col]; null = no bar */
  values: (number | null)[][];
  min?: number;
  max?: number;
  plane?: { value: number; label: string };
  format?: (v: number) => string;
  /** optional second tooltip line (e.g. what the number is made of) */
  describe?: (r: number, c: number, v: number) => string;
  /** CSS colour (hex) for a bar */
  color?: (r: number, c: number, v: number) => string;
  /** called with the hovered bar (or nulls) */
  onHover?: (r: number | null, c: number | null) => void;
  onPick?: (r: number, c: number) => void;
  /** world height of the tallest bar relative to the grid */
  height?: number;
  yaw?: number;
  pitch?: number;
};

type P = [number, number, number];
type Face = { pts: P[]; fill: string; depth: number };

function shade(hex: string, f: number) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  const k = (x: number) => Math.max(0, Math.min(255, Math.round(f >= 1 ? x + (255 - x) * (f - 1) : x * f)));
  return `rgb(${k((n >> 16) & 255)}, ${k((n >> 8) & 255)}, ${k(n & 255)})`;
}

export function mountBars3D(canvas: HTMLCanvasElement, opts: Bars3DOptions) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const reduce = reduceMotion();
  let o = opts;
  const nR = () => o.rows.length, nC = () => o.cols.length;
  const flat = () => o.values.flat().filter((v): v is number => v != null);
  const vMin = () => o.min ?? 0;
  const vMax = () => o.max ?? Math.max(1e-9, ...flat(), o.plane?.value ?? 0);
  const fmt = (v: number) => (o.format ? o.format(v) : v.toFixed(2));

  const baseYaw = o.yaw ?? -0.62, basePitch = o.pitch ?? 0.62;
  let yaw = baseYaw, pitch = basePitch;
  let grow = reduce ? 1 : 0; // 0 → 1 when first visible
  let swayOn = !reduce;
  let hover: [number, number] | null = null;
  let selRow: number | null = null;
  let dragging = false, dragMoved = 0, lastX = 0, lastY = 0;
  let visible = false, raf = 0, t0 = 0;
  let hits: { path: Path2D; r: number; c: number }[] = [];

  // world: x across columns, z across rows (front = last row), y up
  const H = () => o.height ?? Math.max(1.6, Math.min(nC(), nR()) * 0.55);
  const yOf = (v: number) => (H() * (v - vMin())) / (vMax() - vMin() || 1);

  const draw = (now = performance.now()) => {
    const dpr = Math.min(2, devicePixelRatio || 1);
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const curYaw = yaw + (swayOn ? Math.sin(now / 2600) * 0.16 : 0);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const X0 = -nC() / 2, Z0 = -nR() / 2;
    const D = Math.hypot(nC(), nR()) * 2.4;
    // rotate + perspective, unscaled
    const rawAt = (yw: number) => {
      const cy = Math.cos(yw), sy = Math.sin(yw);
      return ([x, y, z]: P): P => {
        const x1 = x * cy - z * sy, z1 = x * sy + z * cy;
        const y2 = y * cp + z1 * sp, z2 = z1 * cp - y * sp;
        const f = D / (D + z2);
        return [x1 * f, -y2 * f, z2];
      };
    };
    const raw = rawAt(curYaw);

    // narrow canvases (phones): smaller labels, and long names are shortened
    const compact = w < 560;
    const fs = compact ? 9.5 : 11;
    const monoFont = (wt = 500) => `${wt} ${fs}px 'IBM Plex Mono', ui-monospace, monospace`;
    ctx.font = monoFont();
    const clip = (t: string, max: number) => {
      if (ctx.measureText(t).width <= max) return t;
      let s2 = t;
      while (s2.length > 2 && ctx.measureText(s2 + '…').width > max) s2 = s2.slice(0, -1);
      return s2.trimEnd() + '…';
    };
    const rowW = Math.max(...o.rows.map((r) => ctx.measureText(r).width));
    const planeW = o.plane ? ctx.measureText(o.plane.label).width + 10 : 0;

    // Fit the chart's real outline (floor + tallest bar) over the sway range,
    // not a worst-case circle: deep or wide grids then fill the canvas instead
    // of shrinking to a corner. The sway range is fixed, so swaying doesn't
    // make the chart "breathe"; only dragging changes the fit.
    // Empty data (e.g. everything filtered out) still fits a full-height frame.
    const Hmax = flat().length ? yOf(Math.max(...flat(), o.plane?.value ?? 0)) : H();
    const corners: P[] = [];
    for (const yv of [0, Hmax]) for (const x of [X0, -X0]) for (const z of [Z0, -Z0]) corners.push([x, yv, z]);
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    const yaws = swayOn || yaw === baseYaw ? [baseYaw - 0.17, baseYaw - 0.08, baseYaw, baseYaw + 0.08, baseYaw + 0.17] : [yaw];
    for (const yw of yaws) {
      const rf = rawAt(yw);
      for (const c of corners) { const [x, y] = rf(c); minX = Math.min(minX, x); maxX = Math.max(maxX, x); minY = Math.min(minY, y); maxY = Math.max(maxY, y); }
    }
    // one colour per column? then column names can become a legend on phones
    const sample = (c: number) => { const r = o.values.findIndex((row) => row[c] != null); return r < 0 ? null : o.color ? o.color(r, c, o.values[r][c]!) : null; };
    const colourPerCol = !!o.color && o.cols.every((_, c) => o.values.every((row, r) => row[c] == null || o.color!(r, c, row[c]!) === sample(c)));
    const padR = Math.min(rowW + 14, w * (compact ? 0.34 : 0.32));
    const padL = Math.max(8, Math.min(planeW, w * 0.2)), padT = 12;
    const padB = compact ? (colourPerCol ? 2 * (fs + 7) + 10 : 24) : 30;
    const s = Math.min((w - padL - padR) / ((maxX - minX) * 1.04 || 1), (h - padT - padB) / ((maxY - minY) * 1.04 || 1));
    const ox = padL + (w - padL - padR) / 2 - ((minX + maxX) / 2) * s;
    const oy = padT + (h - padT - padB) / 2 - ((minY + maxY) / 2) * s;
    const pj = (p: P): P => { const [x, y, z] = raw(p); return [ox + x * s, oy + y * s, z]; };

    const line = (a: P, b: P, col: string, lw = 1) => {
      const A = pj(a), B = pj(b);
      ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]);
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.stroke();
    };
    const poly = (pts: P[], fill: string, stroke?: string, lw = 1) => {
      const path = new Path2D();
      pts.map(pj).forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
      path.closePath();
      ctx.fillStyle = fill; ctx.fill(path);
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(path); }
      return path;
    };

    const text = css('--text'), muted = css('--muted'), faint = css('--faint'), acc = css('--accent');
    const grid = alpha(muted.startsWith('#') ? muted : '#94a3b4', 0.18);

    // floor + grid
    poly([[X0, 0, Z0], [-X0, 0, Z0], [-X0, 0, -Z0], [X0, 0, -Z0]], alpha(acc, 0.035), grid);
    for (let c = 1; c < nC(); c++) line([X0 + c, 0, Z0], [X0 + c, 0, -Z0], grid);
    for (let r = 1; r < nR(); r++) line([X0, 0, Z0 + r], [-X0, 0, Z0 + r], grid);
    // back-wall ticks for scale
    for (let k = 0; k <= 4; k++) {
      const v = vMin() + ((vMax() - vMin()) * k) / 4, y = yOf(v);
      line([X0, y, -Z0], [-X0, y, -Z0], alpha(muted.startsWith('#') ? muted : '#94a3b4', k === 0 ? 0 : 0.1));
    }

    // bars as boxes, split at the plane so the plane slices through them
    const e = (1 - 0.62) / 2;
    const ease = 1 - Math.pow(1 - grow, 3);
    const planeY = o.plane ? yOf(o.plane.value) : null;
    type Seg = { r: number; c: number; y0: number; y1: number; top: boolean; col: string; depth: number };
    const below: Seg[] = [], above: Seg[] = [];
    o.values.forEach((row, r) =>
      row.forEach((v, c) => {
        if (v == null) return;
        // stagger the grow-in from the back-left corner
        const lag = ((r + c) / (nR() + nC())) * 0.45;
        const g = Math.max(0, Math.min(1, (ease - lag) / (1 - lag)));
        const top = Math.max(0.002, yOf(v) * g);
        const col = o.color ? o.color(r, c, v) : acc;
        const depth = raw([X0 + c + 0.5, top / 2, Z0 + r + 0.5])[2];
        if (planeY != null && top > planeY) {
          below.push({ r, c, y0: 0, y1: planeY, top: false, col, depth });
          above.push({ r, c, y0: planeY, y1: top, top: true, col, depth });
        } else below.push({ r, c, y0: 0, y1: top, top: true, col, depth });
      }),
    );

    hits = [];
    const drawSegs = (segs: Seg[]) => {
      segs.sort((a, b) => b.depth - a.depth);
      for (const g of segs) {
        const x0 = X0 + g.c + e, x1 = X0 + g.c + 1 - e, z0 = Z0 + g.r + e, z1 = Z0 + g.r + 1 - e;
        const isHover = hover && hover[0] === g.r && hover[1] === g.c;
        const dim = selRow != null && selRow !== g.r && !isHover;
        const base = g.col;
        const faces: Face[] = [
          { pts: [[x0, g.y0, z1], [x1, g.y0, z1], [x1, g.y1, z1], [x0, g.y1, z1]], fill: shade(base, 0.62), depth: 0 },
          { pts: [[x0, g.y0, z0], [x1, g.y0, z0], [x1, g.y1, z0], [x0, g.y1, z0]], fill: shade(base, 0.62), depth: 0 },
          { pts: [[x0, g.y0, z0], [x0, g.y0, z1], [x0, g.y1, z1], [x0, g.y1, z0]], fill: shade(base, 0.45), depth: 0 },
          { pts: [[x1, g.y0, z0], [x1, g.y0, z1], [x1, g.y1, z1], [x1, g.y1, z0]], fill: shade(base, 0.45), depth: 0 },
        ];
        if (g.top) faces.push({ pts: [[x0, g.y1, z0], [x1, g.y1, z0], [x1, g.y1, z1], [x0, g.y1, z1]], fill: shade(base, isHover ? 1.35 : 1.08), depth: 0 });
        for (const f of faces) f.depth = f.pts.map(raw).reduce((a, p) => a + p[2], 0) / f.pts.length;
        faces.sort((a, b) => b.depth - a.depth);
        ctx.globalAlpha = dim ? 0.55 : 1;
        for (const f of faces) {
          const path = poly(f.pts, f.fill, isHover ? text : 'rgba(0,0,0,0.25)', isHover ? 1.4 : 0.6);
          hits.push({ path, r: g.r, c: g.c });
        }
        ctx.globalAlpha = 1;
      }
    };

    drawSegs(below);
    if (o.plane && planeY != null) {
      const s4 = css('--s4');
      poly([[X0, planeY, Z0], [-X0, planeY, Z0], [-X0, planeY, -Z0], [X0, planeY, -Z0]], alpha(s4, 0.13), alpha(s4, 0.7), 1.2);
      const lp = pj([X0, planeY, Z0]);
      ctx.font = monoFont(600);
      ctx.fillStyle = s4; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      const lx = Math.max(ctx.measureText(o.plane.label).width + 4, lp[0] - 6);
      ctx.fillText(o.plane.label, lx, lp[1]);
    }
    drawSegs(above);

    // axis labels: column names along the front edge (row 0 is nearest the
    // viewer), row names along the right edge
    // Labels never overlap: each is shortened to the room it has, and when rows
    // sit closer than one text line apart only every k-th row is named (the
    // hovered or selected row is always named).
    ctx.font = monoFont();
    ctx.textBaseline = 'top'; ctx.textAlign = 'center';
    const colPts = o.cols.map((_, i) => pj([X0 + i + 0.5, 0, Z0 - 0.3]));
    const colGap = (i: number) => Math.min(...colPts.filter((_, j) => j !== i).map((q) => Math.abs(q[0] - colPts[i][0])), Infinity);
    // if the column names don't fit under the bars (narrow screens) and each
    // column has one colour, show them as a colour legend along the bottom
    const legend = colourPerCol && o.cols.some((c, i) => ctx.measureText(c).width > colGap(i) - 6);
    if (legend) {
      const items = o.cols.map((c, i) => ({ c, i, wd: ctx.measureText(c).width + 18 }));
      const lines: (typeof items)[] = [[]];
      let lw = 0;
      for (const it of items) { if (lw + it.wd > w - 8 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push(it); lw += it.wd; }
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      lines.forEach((ln, k) => {
        let x = (w - ln.reduce((a, it) => a + it.wd, 0)) / 2;
        const y = h - (lines.length - k) * (fs + 7) + 2;
        for (const it of ln) {
          ctx.fillStyle = sample(it.i) ?? acc; ctx.fillRect(x, y - 4, 8, 8);
          ctx.fillStyle = hover && hover[1] === it.i ? text : muted; ctx.fillText(it.c, x + 12, y);
          x += it.wd;
        }
      });
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    }
    if (!legend) o.cols.forEach((c, i) => {
      const p = colPts[i];
      const gap = colGap(i);
      const hot = hover && hover[1] === i;
      const label = hot ? c : clip(c, Math.max(24, gap - 6));
      const half = ctx.measureText(label).width / 2;
      ctx.fillStyle = hot ? text : muted;
      ctx.fillText(label, Math.min(w - 4 - half, Math.max(4 + half, p[0])), p[1]);
    });
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    const rowPts = o.rows.map((_, i) => pj([-X0 + 0.2, 0, Z0 + i + 0.5]));
    const rowGap = rowPts.length > 1 ? Math.min(...rowPts.slice(1).map((p, i) => Math.abs(p[1] - rowPts[i][1]))) : Infinity;
    const every = Math.max(1, Math.ceil((fs + 2) / Math.max(0.1, rowGap)));
    o.rows.forEach((r, i) => {
      const p = rowPts[i];
      const hot = (hover && hover[0] === i) || selRow === i;
      if (!hot && i % every !== 0) return;
      ctx.fillStyle = hot ? text : faint;
      ctx.fillText(clip(r, Math.max(30, w - p[0] - 4)), p[0], p[1]);
    });

    // tooltip
    if (hover) {
      const [r, c] = hover, v = o.values[r][c];
      if (v != null) {
        const p = pj([X0 + c + 0.5, yOf(v) * ease, Z0 + r + 0.5]);
        const label = `${o.rows[r]} · ${o.cols[c]}`, val = fmt(v);
        const extra = o.describe?.(r, c, v) ?? '';
        ctx.font = `600 13px 'IBM Plex Sans Variable', system-ui, sans-serif`;
        const tw = Math.min(w - 8, Math.max(ctx.measureText(label).width, ctx.measureText(val).width, extra ? ctx.measureText(extra).width : 0) + 22);
        const th = extra ? 62 : 44;
        const bx = Math.min(w - tw - 4, Math.max(4, p[0] - tw / 2)), by = Math.max(4, p[1] - th - 12);
        ctx.fillStyle = css('--bg-elev'); ctx.strokeStyle = css('--line-strong'); ctx.lineWidth = 1;
        ctx.beginPath(); ctx.roundRect(bx, by, tw, th, 8); ctx.fill(); ctx.stroke();
        ctx.textAlign = 'left'; ctx.textBaseline = 'top';
        ctx.fillStyle = muted; ctx.font = `500 11px 'IBM Plex Sans Variable', system-ui, sans-serif`; ctx.fillText(label, bx + 10, by + 7);
        ctx.fillStyle = text; ctx.font = `700 13px 'IBM Plex Mono', ui-monospace, monospace`; ctx.fillText(val, bx + 10, by + 23);
        if (extra) { ctx.fillStyle = muted; ctx.font = `500 11px 'IBM Plex Sans Variable', system-ui, sans-serif`; ctx.fillText(extra, bx + 10, by + 42, tw - 20); }
      }
    }
  };

  // animation loop: runs only while something moves
  const loop = (now: number) => {
    raf = 0;
    if (!visible) return;
    if (grow < 1) { if (!t0) t0 = now; grow = Math.min(1, (now - t0) / 1100); }
    draw(now);
    if (grow < 1 || swayOn || dragging) raf = requestAnimationFrame(loop);
  };
  const kick = () => { if (!raf && visible) raf = requestAnimationFrame(loop); };
  const redraw = () => { if (!raf) draw(); };

  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible) kick(); else { cancelAnimationFrame(raf); raf = 0; }
  }, { rootMargin: '80px' }).observe(canvas);
  document.addEventListener('visibilitychange', () => (document.hidden ? (cancelAnimationFrame(raf), (raf = 0)) : kick()));
  window.addEventListener('themechange', () => redraw());
  window.addEventListener('resize', () => redraw());

  // interaction
  const at = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const dpr = Math.min(2, devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (let i = hits.length - 1; i >= 0; i--) if (ctx.isPointInPath(hits[i].path, x * dpr, y * dpr)) return [hits[i].r, hits[i].c] as [number, number];
    return null;
  };
  canvas.style.touchAction = 'pan-y';
  canvas.style.cursor = 'grab';
  canvas.addEventListener('pointerdown', (e) => {
    dragging = true; dragMoved = 0; lastX = e.clientX; lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId); canvas.style.cursor = 'grabbing';
  });
  canvas.addEventListener('pointermove', (e) => {
    if (dragging) {
      const dx = e.clientX - lastX, dy = e.clientY - lastY;
      dragMoved += Math.abs(dx) + Math.abs(dy);
      if (dragMoved > 4) {
        swayOn = false; // user is steering now
        yaw += dx * 0.008;
        pitch = Math.max(0.2, Math.min(1.25, pitch + dy * 0.006));
      }
      lastX = e.clientX; lastY = e.clientY;
      redraw();
      return;
    }
    const hHit = at(e);
    if (String(hHit) !== String(hover)) {
      hover = hHit;
      canvas.style.cursor = hover ? 'pointer' : 'grab';
      o.onHover?.(hover?.[0] ?? null, hover?.[1] ?? null);
      redraw();
    }
  });
  const end = (e: PointerEvent) => {
    if (!dragging) return;
    dragging = false; canvas.style.cursor = hover ? 'pointer' : 'grab';
    if (dragMoved <= 4) { const p = at(e); if (p) o.onPick?.(p[0], p[1]); }
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', () => (dragging = false));
  canvas.addEventListener('pointerleave', () => { if (!dragging && hover) { hover = null; o.onHover?.(null, null); redraw(); } });
  canvas.addEventListener('dblclick', () => { yaw = baseYaw; pitch = basePitch; redraw(); });

  draw();
  return {
    /** replace the data (same shape or new) and redraw */
    update(next: Partial<Bars3DOptions>) { o = { ...o, ...next }; redraw(); },
    /** emphasise one row (others dim); null clears */
    selectRow(r: number | null) { selRow = r; redraw(); },
    /** grow the bars again */
    replay() { if (reduce) return; grow = 0; t0 = 0; kick(); },
  };
}
