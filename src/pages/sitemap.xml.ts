import type { APIRoute } from 'astro';
import { locales } from '../i18n/locales';
import { getWork } from '../data/work';

// Every public page. Draft projects are never listed.
export const GET: APIRoute = async ({ site }) => {
  const work = (await getWork()).map((p) => `work/${p.id}`);
  const pages = ['', 'work', ...work, 'services', 'packages', 'studio', 'contact', 'join', 'privacy'];
  const url = (lang: string, p: string) => new URL(`/${lang}/${p ? `${p}/` : ''}`, site).href;
  const entries = locales.flatMap((lang) => pages.map((p) => `  <url><loc>${url(lang, p)}</loc></url>`));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
