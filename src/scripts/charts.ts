/**
 * Chart.js setup shared by every dashboard: tree-shaken registration,
 * colours read from the site's CSS variables, automatic re-theme on toggle,
 * and animations off for prefers-reduced-motion.
 */
import {
  Chart,
  BarController,
  BarElement,
  LineController,
  LineElement,
  PointElement,
  ScatterController,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  Filler,
  type ChartConfiguration,
  type ChartType,
} from 'chart.js';

Chart.register(BarController, BarElement, LineController, LineElement, PointElement, ScatterController, CategoryScale, LinearScale, Tooltip, Legend, Filler);

import { css, series, reduceMotion, alpha } from './charts-lite';
export { css, series, reduceMotion, alpha };

function applyTheme() {
  Chart.defaults.color = css('--muted');
  Chart.defaults.borderColor = css('--grid');
  Chart.defaults.font.family = "'IBM Plex Sans Variable', system-ui, sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.legend.labels.boxWidth = 8;
  Chart.defaults.plugins.legend.labels.boxHeight = 8;
  const tt = Chart.defaults.plugins.tooltip;
  tt.backgroundColor = css('--bg-elev');
  tt.titleColor = css('--text');
  tt.bodyColor = css('--muted');
  tt.borderColor = css('--line-strong');
  tt.borderWidth = 1;
  tt.padding = 10;
  tt.cornerRadius = 8;
  tt.titleFont = { weight: 600 };
  // mutate (don't replace) the defaults: Chart.js reads its own keys (e.g. `type`) from this object
  if (reduceMotion()) Chart.defaults.animation = false;
  else if (Chart.defaults.animation) Object.assign(Chart.defaults.animation, { duration: 700, easing: 'easeOutQuart' });
}

type Builder<T extends ChartType> = () => ChartConfiguration<T>;

/**
 * Create a chart from a builder function. The builder is re-run when the
 * theme changes so colours always come from the current CSS variables.
 * Charts are created lazily, when the canvas first scrolls into view.
 */
export function makeChart<T extends ChartType>(canvas: HTMLCanvasElement, build: Builder<T>) {
  let chart: Chart<T> | null = null;
  let current = build;
  const render = () => {
    applyTheme();
    chart?.destroy();
    chart = new Chart(canvas, current());
  };
  const io = new IntersectionObserver((e) => {
    if (e[0].isIntersecting) { io.disconnect(); render(); }
  }, { rootMargin: '200px' });
  io.observe(canvas);
  window.addEventListener('themechange', () => chart && render());
  return {
    /** swap in a new builder (e.g. after a toggle) and animate to it */
    update(next: Builder<T>) {
      current = next;
      if (!chart) return;
      applyTheme();
      const cfg = next();
      chart.data = cfg.data as any;
      if (cfg.options) chart.options = cfg.options as any;
      chart.update();
    },
    get chart() { return chart; },
  };
}

export { segmented } from './charts-lite';

/** Read JSON embedded by the page in <script type="application/json" id=…> */
export function readData<T>(id: string): T {
  return JSON.parse(document.getElementById(id)!.textContent!) as T;
}
