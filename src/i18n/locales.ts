// Languages the site is built in. English only for V1 (Dec 2026). /fr/ addresses redirect to English
// (public/_redirects) until the French phase: add 'fr' here and French copy to the data files then.
export const locales = ['en'] as const;
export type Locale = (typeof locales)[number];
export const langPaths = () => locales.map((lang) => ({ params: { lang } }));
export const href = (lang: Locale, path = '') => `/${lang}/${path ? path.replace(/^\/|\/$/g, '') + '/' : ''}`;
