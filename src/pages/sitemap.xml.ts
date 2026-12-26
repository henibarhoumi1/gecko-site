import type { APIRoute } from 'astro';
import { locales } from '../i18n/locales';
import { getWork } from '../data/work';
import { pages as trades } from '../data/niches';

// Every public page, each with its twin in the other language. Draft projects are never listed.
export const GET: APIRoute = async ({ site }) => {
  const work = (await getWork()).map((p) => `work/${p.id}`);
  const pages = ['', 'offer', ...trades.map((p) => p.id), 'work', ...work, 'studio', 'contact', 'join', 'privacy'];
  const url = (lang: string, p: string) => new URL(`/${lang}/${p ? `${p}/` : ''}`, site).href;
  const alt = (p: string) => [...locales.map((l) => [l, url(l, p)]), ['x-default', url('en', p)]].map(([l, u]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>`).join('');
  const entries = locales.flatMap((lang) => pages.map((p) => `  <url><loc>${url(lang, p)}</loc>${alt(p)}</url>`));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
