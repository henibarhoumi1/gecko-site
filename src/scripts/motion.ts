// GECKO motion: smooth scrolling, reveals, the glitch, the block reveal on photos, running bands that react to the
// scroll, rings that turn with it, the scroll progress line. Everything is skipped with reduced motion.
import Lenis from 'lenis';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const headerH = () => parseFloat(getComputedStyle(root).getPropertyValue('--header')) || 68;

// ---- Smooth scroll -------------------------------------------------------------------------------------
let lenis: Lenis | null = null;
let velocity = 0; // px per frame, signed
let dir = 1;      // 1 = scrolling down, -1 = up
if (!still) {
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true, wheelMultiplier: 0.95, touchMultiplier: 1.4 });
  lenis.on('scroll', (l: Lenis) => { velocity = l.velocity; if (l.direction) dir = l.direction; });
  (window as any).__lenis = lenis;
}

// Links to a section of this page glide there, clear of the header.
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
  if (!a || a.origin !== location.origin || a.pathname !== location.pathname || a.hash.length < 2) return;
  const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
  if (!el) return;
  e.preventDefault();
  if (lenis) lenis.scrollTo(el, { offset: -headerH() + 1, duration: 1.4 });
  else el.scrollIntoView({ block: 'start' });
  history.pushState(null, '', a.hash);
  const h = el.querySelector<HTMLElement>('h2[tabindex]');
  if (h) setTimeout(() => h.focus({ preventScroll: true }), still ? 0 : 900);
});
// Arriving with #section in the address: land there once fonts and layout are ready.
if (location.hash.length > 1) {
  const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (el) addEventListener('load', () => (lenis ? lenis.scrollTo(el, { offset: -headerH() + 1, immediate: true }) : el.scrollIntoView()), { once: true });
}

// ---- Glitch --------------------------------------------------------------------------------------------
const glitch = (el: HTMLElement) => {
  if (still || el.classList.contains('glitching')) return;
  if (!el.dataset.text) el.dataset.text = el.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  el.classList.add('glitching');
  setTimeout(() => el.classList.remove('glitching'), 480);
};
document.querySelectorAll<HTMLElement>('[data-glitch]').forEach((el) => {
  el.dataset.text = el.textContent?.replace(/\s+/g, ' ').trim() ?? '';
  const host = (el.closest('[data-glitch-host]') as HTMLElement) ?? el;
  host.addEventListener('pointerenter', () => glitch(el));
});
// Loops: the hero headline glitches every few seconds while it is on screen.
document.querySelectorAll<HTMLElement>('[data-glitch-loop]').forEach((el) => {
  if (still) return;
  let on = false;
  new IntersectionObserver(([e]) => (on = e.isIntersecting)).observe(el);
  const tick = () => { if (on && !document.hidden) glitch(el); setTimeout(tick, 5200 + Math.random() * 3800); };
  setTimeout(tick, 3200);
});

// ---- Scramble: labels decode from noise to text --------------------------------------------------------
const noise = '▓▒░<>/\\_—*#01';
const scramble = (el: HTMLElement) => {
  const final = el.textContent ?? '';
  if (still || !final.trim()) return;
  el.setAttribute('aria-label', final);
  const len = final.length; const start = performance.now(); const dur = 520 + len * 14;
  const step = (t: number) => {
    const p = Math.min(1, (t - start) / dur);
    const n = Math.floor(p * len);
    let out = final.slice(0, n);
    for (let i = n; i < len; i++) out += final[i] === ' ' ? ' ' : noise[(Math.random() * noise.length) | 0];
    el.textContent = out;
    if (p < 1) requestAnimationFrame(step); else { el.textContent = final; el.removeAttribute('aria-label'); }
  };
  requestAnimationFrame(step);
};

// ---- Block reveal on photos ----------------------------------------------------------------------------
const pixels = (frame: HTMLElement) => {
  if (still) return;
  const cols = Number(frame.dataset.px) || 8;
  const ratio = frame.offsetHeight / Math.max(1, frame.offsetWidth);
  const rows = Math.max(4, Math.round(cols * ratio));
  const grid = document.createElement('div');
  grid.className = 'px';
  grid.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
  grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
  const cells: HTMLElement[] = [];
  for (let i = 0; i < cols * rows; i++) { const c = document.createElement('i'); grid.appendChild(c); cells.push(c); }
  frame.appendChild(grid);
  frame.dataset.pxReady = '';
  return () => {
    const order = cells.map((c) => ({ c, r: Math.random() })).sort((a, b) => a.r - b.r).map((x) => x.c);
    const total = 720; const each = total / order.length;
    order.forEach((c, i) => {
      const t = i * each;
      if (Math.random() < 0.18) setTimeout(() => c.classList.add(Math.random() < 0.5 ? 'flash' : 'flash2'), Math.max(0, t - 90));
      setTimeout(() => c.classList.add('off'), t);
    });
    setTimeout(() => grid.remove(), total + 200);
  };
};
const pxRun = new Map<Element, () => void>();
document.querySelectorAll<HTMLElement>('[data-px]').forEach((f) => { const run = pixels(f); if (run) pxRun.set(f, run); });

// ---- Reveal on first sight -----------------------------------------------------------------------------
const seen = (el: Element) => {
  el.classList.add('in');
  const r = pxRun.get(el); if (r) { r(); pxRun.delete(el); }
  if ((el as HTMLElement).dataset.scramble !== undefined) scramble(el as HTMLElement);
  if ((el as HTMLElement).dataset.glitchIn !== undefined) setTimeout(() => glitch(el as HTMLElement), 380);
};
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { seen(e.target); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('.rv, .lines-in, [data-in], .s-row, [data-px], [data-scramble], [data-glitch-in]').forEach((el) => io.observe(el));

// ---- Running bands -------------------------------------------------------------------------------------
type Row = { el: HTMLElement; x: number; w: number; speed: number; sign: number; on: boolean };
const rows: Row[] = [...document.querySelectorAll<HTMLElement>('[data-run]')].map((el) => ({
  el, x: 0, w: 0, speed: Number(el.dataset.run) || 40, sign: el.dataset.rev !== undefined ? 1 : -1, on: true,
}));
const measure = () => rows.forEach((r) => { r.w = (r.el.firstElementChild as HTMLElement)?.offsetWidth || 0; });
measure();
addEventListener('resize', measure);
document.fonts?.ready.then(measure);
const rio = new IntersectionObserver((es) => es.forEach((e) => { const r = rows.find((x) => x.el === e.target); if (r) r.on = e.isIntersecting; }), { rootMargin: '200px 0px' });
rows.forEach((r) => rio.observe(r.el));

// ---- Rings, parallax, progress --------------------------------------------------------------------------
const rings = [...document.querySelectorAll<SVGElement>('[data-ring] .spin')];
const par = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
const bar = document.querySelector<HTMLElement>('[data-progress]');

let last = performance.now();
let boost = 0;
const frame = (t: number) => {
  const dt = Math.min(64, t - last) / 1000; last = t;
  lenis?.raf(t);
  const y = lenis ? lenis.scroll : scrollY;
  // The bands speed up with the scroll and follow its direction, then ease back to their own pace.
  const target = Math.min(6, Math.abs(velocity) * 0.22);
  boost += (target - boost) * 0.08;
  if (!still) for (const r of rows) {
    if (!r.on || !r.w) continue;
    r.x += r.sign * dir * r.speed * dt * (1 + boost);
    if (r.x <= -r.w) r.x += r.w; else if (r.x > 0) r.x -= r.w;
    r.el.style.transform = `translate3d(${r.x.toFixed(2)}px,0,0)`;
  }
  if (!still) rings.forEach((s, i) => s.style.transform = `rotate(${(t * 0.006 + y * 0.12) * (i % 2 ? -1 : 1)}deg)`);
  if (!still) for (const p of par) {
    const b = p.getBoundingClientRect();
    if (b.bottom < -200 || b.top > innerHeight + 200) continue;
    const k = Number(p.dataset.parallax) || 0.08;
    p.style.transform = `translate3d(0,${((b.top + b.height / 2 - innerHeight / 2) * -k).toFixed(1)}px,0)`;
  }
  if (bar) { const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`; }
  if (!lenis) velocity *= 0.9;
  requestAnimationFrame(frame);
};
requestAnimationFrame(frame);
if (!lenis) { let py = scrollY; addEventListener('scroll', () => { velocity = scrollY - py; dir = velocity >= 0 ? 1 : -1; py = scrollY; }, { passive: true }); }

// Stop smooth scrolling while the menu sheet is open.
new MutationObserver(() => { if (!lenis) return; root.classList.contains('locked') ? lenis.stop() : lenis.start(); }).observe(root, { attributes: true, attributeFilter: ['class'] });
