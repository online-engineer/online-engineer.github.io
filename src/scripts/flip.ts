// Motion's mini build (~2.5 kB): hardware-accelerated WAAPI animations.
import { animate } from 'motion/mini';

const ease = [0.2, 0.7, 0.2, 1] as const;

/**
 * Show/hide items with a FLIP layout animation so remaining cards glide into place.
 * Returns how many items are visible afterwards.
 */
export function flipFilter(container: HTMLElement, selector: string, keep: (el: HTMLElement) => boolean): number {
  const items = [...container.querySelectorAll<HTMLElement>(selector)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const first = new Map(items.map((el) => [el, el.getBoundingClientRect()]));
  let shown = 0;

  for (const el of items) {
    const on = keep(el);
    el.hidden = !on;
    if (on) shown++;
  }
  if (reduce) return shown;

  for (const el of items) {
    if (el.hidden) continue;
    el.classList.add('is-in'); // never leave a re-shown card mid-reveal
    const a = first.get(el)!;
    const b = el.getBoundingClientRect();
    if (a.width === 0) {
      animate(el, { opacity: [0, 1], transform: ['scale(0.96)', 'none'] }, { duration: 0.4, ease: [...ease] });
    } else {
      const dx = a.left - b.left;
      const dy = a.top - b.top;
      if (dx || dy) animate(el, { transform: [`translate(${dx}px, ${dy}px)`, 'none'] }, { duration: 0.5, ease: [...ease] });
    }
  }
  return shown;
}
