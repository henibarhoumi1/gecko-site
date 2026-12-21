// The words, in three languages. t(lang) gives a function that takes the English line and returns the line of that
// language, from copy.txt. A line that is missing stops the build, so no page ever ships half translated.
import raw from './copy.txt?raw';
import type { Locale } from './locales';
const NB = '\u00a0';
const book = new Map<string, [string, string]>();
raw.split('\n').forEach((l) => {
  if (!l.trim() || l.startsWith('#')) return;
  const p = l.split('¦'); if (p.length !== 3) throw new Error(`copy.txt: a line needs English¦French¦Arabic: ${l}`);
  if (book.has(p[0])) throw new Error(`copy.txt: twice: ${p[0]}`);
  book.set(p[0], [p[1].replace(/ ([:;?!%])/g, `${NB}$1`).replace(/(\d) (\d{3})/g, `$1${NB}$2`), p[2]]);
});
export type T = (en: string, vars?: Record<string, string | number>) => string;
export const useT = (lang: Locale): T => (en, vars) => {
  let s = en.replace(/ \((tab|10)\)$/, '');
  if (lang !== 'en') { const e = book.get(en); if (!e) throw new Error(`No ${lang} for: "${en}" (src/i18n/copy.txt)`); s = e[lang === 'fr' ? 0 : 1]; }
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
};
// 2,999 in English and Arabic, 2 999 in French.
export const money = (lang: Locale, s: string) => (lang === 'fr' ? s.replace(',', NB) : s);
