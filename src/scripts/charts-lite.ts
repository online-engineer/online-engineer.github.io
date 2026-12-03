/** Tiny colour helpers shared by canvas widgets that don't need Chart.js. */
export const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
export const series = () => ['--s1', '--s2', '--s3', '--s4', '--s5'].map(css);
export const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Wire a segmented control: buttons with data-value; calls onChange(value). */
export function segmented(root: HTMLElement | null, onChange: (v: string) => void) {
  if (!root) return;
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('button[data-value]')];
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      buttons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      onChange(b.dataset.value!);
    }),
  );
}

/** translucent version of a hex colour */
export function alpha(hex: string, a: number) {
  const h = hex.replace('#', '');
  const n = parseInt(h.length === 3 ? h.split('').map((c) => c + c).join('') : h, 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}
