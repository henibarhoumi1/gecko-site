import { defineConfig } from 'astro/config';

export default defineConfig({
  // The live address, used for canonical links, the sitemap and share previews. SITE_URL can override it.
  site: process.env.SITE_URL || 'https://gecko-creative.com',
  trailingSlash: 'always',
  server: { host: '127.0.0.1' },
  // Styles go inside each page, so a page never shows up unstyled if a separate stylesheet fails to load.
  build: { inlineStylesheets: 'always' },
  // The next page loads in the background when a link is hovered, so it is ready on click.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  // Where the site sends enquiries and counts (src/scripts/intake.ts): the live database only for builds of main.
  vite: { define: { 'import.meta.env.PUBLIC_INTAKE': JSON.stringify(process.env.WORKERS_CI_BRANCH === 'main' || process.env.PUBLIC_INTAKE === 'live' ? 'live' : 'testing') } },
});
