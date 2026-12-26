import { rename, rmdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

// Every px in the site's CSS becomes rem (16px = 1rem), and on screens 1100px and wider the root size follows the
// screen width (src/styles/site.css). So a 14-inch laptop, a 16-inch laptop and a 27-inch monitor show the same
// layout at the same proportions, only larger or smaller. Hairlines under 2px stay in px. Media queries stay in px.
// Write PX in capitals to keep a value fixed (the root size itself is written that way).
const pxToRem = {
  postcssPlugin: 'gecko-px-to-rem',
  Declaration(decl) {
    if (!decl.value.includes('px')) return;
    const next = decl.value.replace(/(-?\d*\.?\d+)px\b/g, (m, n) => (Math.abs(+n) < 2 ? m : `${+(n / 16).toFixed(4)}rem`));
    if (next !== decl.value) decl.value = next;
  },
};

// Cloudflare answers a wrong /fr/ address with /fr/404.html; Astro builds that page as /fr/404/index.html.
const french404 = { name: 'french-404', hooks: { 'astro:build:done': async ({ dir }) => { await rename(new URL('fr/404/index.html', dir), new URL('fr/404.html', dir)); await rmdir(new URL('fr/404/', dir)); } } };

export default defineConfig({
  integrations: [french404],
  // The live address, used for canonical links, the sitemap and share previews. SITE_URL can override it.
  site: process.env.SITE_URL || 'https://gecko-creative.com',
  trailingSlash: 'always',
  server: { host: '127.0.0.1' },
  // Styles go inside each page, so a page never shows up unstyled if a separate stylesheet fails to load.
  build: { inlineStylesheets: 'always' },
  // The next page loads in the background when a link is hovered, so it is ready on click.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Where the site sends enquiries and counts (src/scripts/intake.ts): the live database only for builds of main.
  vite: { css: { postcss: { plugins: [pxToRem] } }, define: { 'import.meta.env.PUBLIC_INTAKE': JSON.stringify(process.env.WORKERS_CI_BRANCH === 'main' || process.env.PUBLIC_INTAKE === 'live' ? 'live' : 'testing') } },
});
