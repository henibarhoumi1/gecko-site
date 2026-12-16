// GECKO motion. Smooth scrolling; titles that rise word by word; a short, sharp glitch (a signal cutting in, in
// cobalt and sky channels) on titles and between films; labels that decode from noise; running strips that speed
// up with the scroll; parallax; films that play when they are on screen. All of it is off with reduced motion,
// and every page reads fine without it.
import Lenis from 'lenis';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const headerH = () => document.querySelector<HTMLElement>('.hd')?.offsetHeight || 72;
const saveData = !!(navigator as any).connection?.saveData;

// ---- Smooth scroll -------------------------------------------------------------------------------------
let lenis: Lenis | null = null;
let velocity = 0;
let dir = 1;
if (!still) {
  lenis = new Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 0.9, autoRaf: false });
  lenis.on('scroll', (l: Lenis) => { velocity = l.velocity; if (l.direction) dir = l.direction; });
  new MutationObserver(() => (root.classList.contains('locked') ? lenis!.stop() : lenis!.start()))
    .observe(root, { attributes: true, attributeFilter: ['class'] });
}

// Links to a section of this page glide there, clear of the header.
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
  if (!a || a.origin !== location.origin || a.pathname !== location.pathname || a.hash.length < 2) return;
  const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
  if (!el) return;
  e.preventDefault();
  if (lenis) lenis.scrollTo(el, { offset: -headerH() + 1, duration: 1.3 });
  else el.scrollIntoView({ block: 'start' });
  history.pushState(null, '', a.hash);
  const h = el.querySelector<HTMLElement>('[tabindex="-1"]');
  if (h) setTimeout(() => h.focus({ preventScroll: true }), still ? 0 : 900);
});
if (location.hash.length > 1) {
  const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (el) addEventListener('load', () => (lenis ? lenis.scrollTo(el, { offset: -headerH() + 1, immediate: true }) : el.scrollIntoView()), { once: true });
}

// ---- Titles rise word by word --------------------------------------------------------------------------
// Each word is wrapped twice (.w > span) so it can rise from under its own line. Italic words and the stars
// keep their own markup. Screen readers read the heading's aria-label, which the components already set.
let wi = 0;
const splitNode = (node: Node) => {
  if (node.nodeType === Node.TEXT_NODE) {
    const parts = (node.textContent ?? '').split(/(\s+)/);
    const frag = document.createDocumentFragment();
    for (const p of parts) {
      if (!p) continue;
      if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); continue; }
      const w = document.createElement('span'); w.className = 'w';
      const i = document.createElement('span'); i.textContent = p; i.style.setProperty('--wi', String(wi++));
      w.appendChild(i); frag.appendChild(w);
    }
    node.parentNode!.replaceChild(frag, node);
  } else if (node.nodeType === Node.ELEMENT_NODE) {
    const el = node as HTMLElement;
    if (el.classList.contains('stars') || el.tagName === 'BR') return;
    [...el.childNodes].forEach(splitNode);
  }
};
document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => { wi = 0; [...el.childNodes].forEach(splitNode); });

// ---- Glitch: the Gecko cut ------------------------------------------------------------------------------
// Our own signal cut, run at film speed (24 frames a second). A cobalt scan line sweeps down the title; the band it
// has just passed tears sideways in two palette channels, in whole 6px steps like a pixel grid; a few sky and lilac
// blocks flicker where the signal drops; then the title locks back, clean. Short on purpose.
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const FRAME = 1000 / 24;
const px = (n: number) => `${Math.round(n) * 6}px`;
const glitch = (el: HTMLElement, frames = 9) => {
  if (still || el.dataset.glitching) return;
  el.dataset.glitching = '1';
  const add = (cls: string, html = '') => {
    const d = document.createElement('span');
    d.className = cls; d.setAttribute('aria-hidden', 'true'); d.innerHTML = html;
    d.querySelectorAll('.gl, .gscan, .gblk, [id]').forEach((x) => (x.id ? x.removeAttribute('id') : x.remove()));
    el.appendChild(d); return d;
  };
  const layers = ['ga', 'gb'].map((c) => add(`gl ${c}`, el.innerHTML));
  const scan = add('gscan');
  const blocks = [0, 1, 2].map((k) => add(`gblk b${k}`));
  let f = 0;
  const step = () => {
    if (f >= frames) {
      [...layers, scan, ...blocks].forEach((l) => l.remove());
      el.style.transform = '';
      delete el.dataset.glitching; return;
    }
    const p = f / (frames - 1);
    const y = -6 + p * 112;                                        // where the scan line is, in % of the title
    scan.style.top = `${y.toFixed(1)}%`;
    const band = rnd(10, 26);
    layers[0].style.clipPath = `inset(${Math.max(0, y - band).toFixed(1)}% 0 ${Math.max(0, 100 - y).toFixed(1)}% 0)`;
    layers[0].style.transform = `translate3d(${px(rnd(-3, 3))},0,0)`;
    const top = rnd(0, 80); const h = rnd(5, 16);
    layers[1].style.clipPath = f % 3 === 2 ? 'inset(0 0 100% 0)' : `inset(${top.toFixed(1)}% 0 ${(100 - top - h).toFixed(1)}% 0)`;
    layers[1].style.transform = `translate3d(${px(rnd(-2, 2))},0,0)`;
    blocks.forEach((b, k) => {
      const show = Math.random() < (k ? .45 : .7) && f < frames - 1;
      b.style.opacity = show ? '1' : '0';
      if (!show) return;
      b.style.left = `${rnd(0, 88).toFixed(1)}%`; b.style.top = `${Math.min(92, Math.max(0, y + rnd(-18, 6))).toFixed(1)}%`;
      b.style.width = `${rnd(.4, 2.2).toFixed(2)}em`; b.style.height = `${rnd(.05, .16).toFixed(2)}em`;
    });
    el.style.transform = f === 1 || f === frames - 3 ? `translate3d(${px(rnd(-1, 1) || 1)},0,0)` : '';
    f++;
    setTimeout(step, FRAME);
  };
  step();
};
document.querySelectorAll<HTMLElement>('[data-glitch]').forEach((el) => {
  const host = (el.closest('[data-glitch-host]') as HTMLElement) ?? el;
  host.addEventListener('pointerenter', () => glitch(el, 7));
});
document.querySelectorAll<HTMLElement>('[data-glitch-loop]').forEach((el) => {
  if (still) return;
  let on = false;
  new IntersectionObserver(([e]) => (on = e.isIntersecting)).observe(el);
  const tick = () => { if (on && !document.hidden) glitch(el, 10); setTimeout(tick, rnd(5200, 8400)); };
  setTimeout(tick, 2600);
});

// ---- Scramble: labels decode from noise ----------------------------------------------------------------
const noise = '▓▒░█<>/\\_#%01';
const scramble = (el: HTMLElement, text?: string) => {
  const final = (text ?? el.dataset.final ?? el.textContent ?? '').replace(/\s+/g, ' ').trim();
  el.dataset.final = final;
  if (still || !final.trim()) { el.textContent = final; return; }
  if (!el.hasAttribute('aria-label') && !el.closest('[aria-hidden="true"]')) el.setAttribute('aria-label', final);
  const len = final.length; const start = performance.now(); const dur = 380 + len * 18;
  const tick = (t: number) => {
    const p = Math.min(1, (t - start) / dur);
    const n = Math.floor(p * len);
    let out = final.slice(0, n);
    for (let i = n; i < len; i++) out += /\s/.test(final[i]) ? final[i] : noise[(Math.random() * noise.length) | 0];
    el.textContent = out;
    if (p < 1) requestAnimationFrame(tick); else el.textContent = final;
  };
  requestAnimationFrame(tick);
};
(window as any).__scramble = scramble;
document.querySelectorAll<HTMLElement>('[data-scramble-hover]').forEach((el) => {
  const t = el.querySelector<HTMLElement>('[data-scramble-text]') ?? el;
  t.dataset.final = t.textContent ?? '';
  el.addEventListener('pointerenter', () => scramble(t));
});

// ---- Reveal on first sight -----------------------------------------------------------------------------
const seen = (el: HTMLElement) => {
  el.classList.add('in');
  if (el.dataset.scramble !== undefined) scramble(el);
  if (el.dataset.glitchIn !== undefined) setTimeout(() => glitch(el, 9), 650);
};
// A picture that opens like a curtain is fully clipped at first, and a clipped element never counts as on screen,
// so its parent is watched in its place.
const items = [...document.querySelectorAll<HTMLElement>('.rv, .wipe, [data-split], [data-in], [data-scramble], [data-glitch-in]')];
if (still || !('IntersectionObserver' in window)) items.forEach((el) => el.classList.add('in'));
else {
  const watch = new Map<Element, HTMLElement[]>();
  items.forEach((el) => {
    const t = el.classList.contains('wipe') ? el.parentElement ?? el : el;
    watch.set(t, [...(watch.get(t) ?? []), el]);
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    (watch.get(e.target) ?? []).forEach(seen); io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  watch.forEach((_, t) => io.observe(t));
}

// ---- Films play while they are on screen ---------------------------------------------------------------
// Muted loops only. With reduced motion or data saving, the still stays.
const canPlay = !still && !saveData;
const load = (v: HTMLVideoElement) => { if (!v.src && v.dataset.src) v.src = v.dataset.src; };
if (canPlay) {
  const vio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) { load(v); v.play().then(() => v.closest('[data-film]')?.classList.add('live')).catch(() => {}); }
    else v.pause();
  }), { rootMargin: '120px 0px', threshold: 0.2 });
  document.querySelectorAll<HTMLVideoElement>('video[data-auto]').forEach((v) => vio.observe(v));
}

// ---- The hero reel: cuts to the next film every few seconds, with a glitch -----------------------------
document.querySelectorAll<HTMLElement>('[data-cycle]').forEach((box) => {
  const slides = [...box.querySelectorAll<HTMLElement>('[data-slide]')];
  const label = document.querySelector<HTMLElement>(box.dataset.cycle || '');
  if (slides.length < 2) return;
  let i = 0; let on = true;
  const vids = slides.map((s) => s.querySelector('video'));
  // The cut: the next film is revealed behind the same scan line that runs through the titles (CSS in index.astro).
  const show = (n: number) => {
    const prev = slides.find((s) => s.classList.contains('on'));
    slides[n].classList.add('on', 'in');
    box.classList.remove('cut'); void box.offsetWidth; box.classList.add('cut');
    vids.forEach((v, k) => { if (!v || !canPlay) return; if (k === n) { load(v); v.currentTime = 0; v.play().catch(() => {}); } });
    if (label) scramble(label, slides[n].dataset.slide || '');
    setTimeout(() => {
      if (prev && prev !== slides[n]) { prev.classList.remove('on'); prev.querySelector('video')?.pause(); }
      slides[n].classList.remove('in'); box.classList.remove('cut');
    }, 480);
  };
  new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    const v = vids[i]; if (!v || !canPlay) return;
    if (on) { load(v); v.play().catch(() => {}); } else v.pause();
  }).observe(box);
  if (still) return;
  setInterval(() => { if (!on || document.hidden) return; i = (i + 1) % slides.length; show(i); }, 4200);
});

// ---- Running strips, parallax, progress ----------------------------------------------------------------
type Row = { el: HTMLElement; x: number; w: number; speed: number; sign: number; on: boolean };
const rows: Row[] = [...document.querySelectorAll<HTMLElement>('[data-run]')].map((el) => ({
  el, x: 0, w: 0, speed: Number(el.dataset.run) || 40, sign: el.dataset.rev !== undefined ? 1 : -1, on: true,
}));
const measure = () => rows.forEach((r) => { r.w = (r.el.firstElementChild as HTMLElement)?.offsetWidth || 0; });
measure(); addEventListener('resize', measure); document.fonts?.ready.then(measure);
const rio = new IntersectionObserver((es) => es.forEach((e) => { const r = rows.find((x) => x.el === e.target); if (r) r.on = e.isIntersecting; }), { rootMargin: '200px 0px' });
rows.forEach((r) => rio.observe(r.el));
const par = [...document.querySelectorAll<HTMLElement>('[data-parallax]')];
const bar = document.querySelector<HTMLElement>('[data-progress]');
// The page height is read when it changes, never inside the frame loop.
let maxScroll = 0;
const sizePage = () => { maxScroll = root.scrollHeight - innerHeight; };
sizePage(); addEventListener('resize', sizePage); addEventListener('load', sizePage);
if ('ResizeObserver' in window) new ResizeObserver(sizePage).observe(document.body);

let last = performance.now();
let boost = 0;
const frame = (t: number) => {
  const dt = Math.min(64, t - last) / 1000; last = t;
  lenis?.raf(t);
  const y = lenis ? lenis.scroll : scrollY;
  if (!still) {
    boost += (Math.min(6, Math.abs(velocity) * 0.22) - boost) * 0.08;
    for (const r of rows) {
      if (!r.on || !r.w) continue;
      r.x += r.sign * dir * r.speed * dt * (1 + boost);
      if (r.x <= -r.w) r.x += r.w; else if (r.x > 0) r.x -= r.w;
      r.el.style.transform = `translate3d(${r.x.toFixed(2)}px,0,0)`;
    }
    // Read every box first, then write, so the page is measured once per frame, not once per element.
    if (par.length) {
      const vh = innerHeight;
      const boxes = par.map((p) => p.getBoundingClientRect());
      for (let k = 0; k < par.length; k++) {
        const b = boxes[k]; if (b.bottom < -300 || b.top > vh + 300) continue;
        const f = Number(par[k].dataset.parallax) || 0.08;
        par[k].style.translate = `0 ${((b.top + b.height / 2 - vh / 2) * -f).toFixed(1)}px`;
      }
    }
  }
  if (bar) { const max = maxScroll; bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`; }
  if (!lenis) velocity *= 0.9;
  requestAnimationFrame(frame);
};
requestAnimationFrame(frame);
if (!lenis) { let py = scrollY; addEventListener('scroll', () => { velocity = scrollY - py; dir = velocity >= 0 ? 1 : -1; py = scrollY; }, { passive: true }); }
