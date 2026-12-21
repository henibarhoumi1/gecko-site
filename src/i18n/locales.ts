// Languages the site is built in, English first. The words are in copy.txt (see t.ts).
export const locales = ['en', 'fr', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const dir = (lang: Locale) => (lang === 'ar' ? 'rtl' : 'ltr');
export const langNames: Record<Locale, { short: string; name: string }> = { en: { short: 'EN', name: 'English' }, fr: { short: 'FR', name: 'Français' }, ar: { short: 'ع', name: 'العربية' } };
export const langPaths = () => locales.map((lang) => ({ params: { lang } }));
export const href = (lang: Locale, path = '') => `/${lang}/${path ? path.replace(/^\/|\/$/g, '') + '/' : ''}`;
