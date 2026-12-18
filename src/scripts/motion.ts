// GECKO motion. Native scrolling, always: the browser owns the wheel, so the page moves exactly as far as you
// scroll, even on a slow PC. Nothing runs in a frame loop. Titles rise word by word once, sections reveal once,
// films play only while on screen, and the running strips are pure CSS (site.css). Endless CSS animations pause
// while their section is off screen. Everything is off with reduced motion, and every page reads fine without it.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
const conn = (navigator as any).connection;
const saveData = !!conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType ?? '');
// A light device: few cores or little memory. It gets stills in place of the extra loops.
const light = (navigator.hardwareConcurrency || 8) <= 4 || ((navigator as any).deviceMemory ?? 8) <= 4;
if (light) root.classList.add('light');

// ---- Section links ---------------------------------------------------------------------------------------
// Links to a section of this page move there natively (CSS scroll-behavior and scroll-margin in site.css), and
// the section's heading takes focus for keyboard and screen-reader users.
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest?.('a[href*="#"]') as HTMLAnchorElement | null;
  if (!a || a.origin !== location.origin || a.pathname !== location.pathname || a.hash.length < 2) return;
  const el = document.getElementById(decodeURIComponent(a.hash.slice(1)));
  const h = el?.querySelector<HTMLElement>('[tabindex="-1"]');
  if (h) setTimeout(() => h.focus({ preventScroll: true }), still ? 0 : 700);
});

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
if (!still) document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => { wi = 0; [...el.childNodes].forEach(splitNode); });

// ---- Reveal on first sight -----------------------------------------------------------------------------
// A picture that opens like a curtain is fully clipped at first, and a clipped element never counts as on screen,
// so its parent is watched in its place.
const items = [...document.querySelectorAll<HTMLElement>('.rv, .wipe, [data-split], [data-in]')];
if (still || !('IntersectionObserver' in window)) items.forEach((el) => el.classList.add('in'));
else {
  const watch = new Map<Element, HTMLElement[]>();
  items.forEach((el) => {
    const t = el.classList.contains('wipe') ? el.parentElement ?? el : el;
    watch.set(t, [...(watch.get(t) ?? []), el]);
  });
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    (watch.get(e.target) ?? []).forEach((el) => el.classList.add('in')); io.unobserve(e.target);
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  watch.forEach((_, t) => io.observe(t));
}

// ---- Pause what's off screen -----------------------------------------------------------------------------
// Sections, strips and the hero get .off while they're out of view; site.css pauses every animation inside them.
if ('IntersectionObserver' in window) {
  const zones = document.querySelectorAll<HTMLElement>('main > section, .seam, .cross, .strip, .hero, footer');
  const zio = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('off', !e.isIntersecting)), { rootMargin: '100px 0px' });
  zones.forEach((z) => zio.observe(z));
}

// ---- Films play while they are on screen ---------------------------------------------------------------
// Muted loops only. With reduced motion or data saving, the still stays. On a light device only the hero film
// plays (data-auto="lead"); the rest keep their stills.
const canPlay = !still && !saveData;
const load = (v: HTMLVideoElement) => { if (!v.src && v.dataset.src) v.src = v.dataset.src; };
if (canPlay) {
  const vio = new IntersectionObserver((es) => es.forEach((e) => {
    const v = e.target as HTMLVideoElement;
    if (e.isIntersecting) { load(v); v.play().then(() => v.closest('[data-film]')?.classList.add('live')).catch(() => {}); }
    else v.pause();
  }), { rootMargin: '80px 0px', threshold: 0.25 });
  document.querySelectorAll<HTMLVideoElement>('video[data-auto]').forEach((v) => {
    if (light && v.dataset.auto !== 'lead') return;
    vio.observe(v);
  });
}

// ---- The hero reel: moves to the next film every few seconds, with a soft cut -----------------------------
document.querySelectorAll<HTMLElement>('[data-cycle]').forEach((box) => {
  const slides = [...box.querySelectorAll<HTMLElement>('[data-slide]')];
  const label = document.querySelector<HTMLElement>(box.dataset.cycle || '');
  if (slides.length < 2) return;
  let i = 0; let on = true;
  const vids = slides.map((s) => s.querySelector('video'));
  const show = (n: number) => {
    const prev = slides.find((s) => s.classList.contains('on'));
    slides[n].classList.add('on', 'in');
    vids.forEach((v, k) => { if (!v || !canPlay) return; if (k === n) { load(v); v.currentTime = 0; v.play().catch(() => {}); } });
    if (label) {
      label.style.opacity = '0';
      setTimeout(() => { label.textContent = slides[n].dataset.slide || ''; label.style.opacity = ''; }, 220);
    }
    setTimeout(() => {
      if (prev && prev !== slides[n]) { prev.classList.remove('on'); prev.querySelector('video')?.pause(); }
      slides[n].classList.remove('in');
    }, 480);
  };
  new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    const v = vids[i]; if (!v || !canPlay) return;
    if (on) { load(v); v.play().catch(() => {}); } else v.pause();
  }).observe(box);
  if (still) return;
  setInterval(() => { if (!on || document.hidden) return; i = (i + 1) % slides.length; show(i); }, 5200);
});
