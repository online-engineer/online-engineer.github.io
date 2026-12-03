/** Count numbers up from 0 when they scroll into view. Elements: [data-count="1234"]
 *  Plain requestAnimationFrame: no library needed for this one. */
export function initCountUp(root: ParentNode = document) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ease = (t: number) => 1 - Math.pow(1 - t, 4);
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        io.unobserve(el);
        const to = Number(el.dataset.count);
        const dur = Math.min(2000, 900 + Math.log10(to + 1) * 300);
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / dur);
          el.textContent = Math.round(to * ease(k)).toLocaleString('en-US');
          if (k < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    },
    { threshold: 0.6 },
  );
  root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => io.observe(el));
}
