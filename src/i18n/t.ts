// The words, in English and French. t(lang) gives a function that takes the English line and returns the line of that
// language, from copy.txt. A line that is missing stops the build, so no page ever ships half translated.
import raw from './copy.txt?raw';
import type { Locale } from './locales';
const NB = '\u00a0';
const book = new Map<string, string>();
raw.split('\n').forEach((l) => {
  if (!l.trim() || l.startsWith('#')) return;
  const p = l.split('¦'); if (p.length !== 2) throw new Error(`copy.txt: a line needs English¦French: ${l}`);
  if (book.has(p[0])) throw new Error(`copy.txt: twice: ${p[0]}`);
  book.set(p[0], p[1].replace(/ ([:;?!%])/g, `${NB}$1`).replace(/(\d) (\d{3})/g, `$1${NB}$2`));
});
export type T = (en: string, vars?: Record<string, string | number>) => string;
// A figure stays with its unit (1,290 DT, 15 h) and French quotes with their words, prices filled in included.
const hold = (lang: Locale, s: string) => { s = s.replace(/(\d) DT\b/g, `$1${NB}DT`); return lang === 'fr' ? s.replace(/« /g, `«${NB}`).replace(/ »/g, `${NB}»`).replace(/(\d) (h|reels|jours)\b/g, `$1${NB}$2`) : s; };
export const useT = (lang: Locale): T => (en, vars) => {
  let s = en.replace(/ \((tab|10|field)\)$/, '');
  if (lang !== 'en') { const e = book.get(en); if (!e) throw new Error(`No ${lang} for: "${en}" (src/i18n/copy.txt)`); s = e; }
  if (vars) for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return hold(lang, s);
};
// 2,999 in English, 2 999 in French.
// Figures and hours as each language writes them: 9.6k and 18%, 9:45 in English; 9,6 k and 18 %, 9 h 45 in French.
export const figure = (lang: Locale, s: string) => (lang === 'fr' ? s.replace(/(\d)\.(\d)/g, '$1,$2').replace(/(\d)([k%])/g, `$1${NB}$2`) : s);
export const hour = (lang: Locale, s: string) => (lang === 'fr' ? s.replace(/(\d+):(\d\d)/g, (_, h, m) => `${h}${NB}h${m === '00' ? '' : NB + m}`) : s);
export const money = (lang: Locale, s: string) => (lang === 'fr' ? s.replace(',', NB) : s);
