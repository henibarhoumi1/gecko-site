// The monthly plans, shown on the home page and the Offer page, and offered to search engines (layouts/Base).
// Prices in DT per month. What each plan holds comes from the approved proposal template (16 Dec 2026).
export type Plan = { id: string; name: string; price: string; amount?: number; per?: string; tag?: string; for: string; stats: [string, string][]; size: string; items: string[]; pick: string; featured?: boolean; key: string; short: string[]; pace: string };

export const plans: Plan[] = [
  {
    id: 'test', name: 'Test', price: '1,290', amount: 1290, per: 'DT, one time', for: 'A first look at how we work, before a monthly plan.', size: '3 reels, once',
    stats: [['3', 'reels'], ['1', 'carousel'], ['1', 'hook a reel']],
    items: ['Planning, one shoot and editing', 'Ready to post or run as ads', 'Organic and paid use, no extra fee'],
    key: '3 reels and 1 carousel', short: ['One shoot day, planned and edited', 'One hook a reel', 'Post it or run it as an ad'],
    pick: 'Test (1,290 DT)', pace: 'A first look at how we work',
  },
  {
    id: 'presence', name: 'Presence', price: '2,999', amount: 2999, per: 'DT / month', for: 'A steady month of reels for one brand.', size: '10 reels a month',
    stats: [['10', 'reels a month'], ['2', 'hooks a reel'], ['300', 'DT a reel']],
    items: ['One shoot day, planning and editing', 'Carousels and photographs', 'Your own workspace', 'Organic and paid use, no extra fee'],
    key: '10 reels a month', short: ['One shoot day a month', 'Two hooks on every reel', 'Carousels and photographs', 'Your own workspace'],
    pick: 'Presence plan', pace: 'A reel every three days',
  },
  {
    id: 'growth', name: 'Growth', price: '3,799', amount: 3799, per: 'DT / month', tag: 'Recommended', for: 'More reels, so more hooks to test each month.', size: '15 reels a month', featured: true,
    stats: [['15', 'reels a month'], ['2', 'hooks a reel'], ['253', 'DT a reel']],
    items: ['Shoot days, planning and editing', 'Carousels and photographs', 'Your own workspace', 'Organic and paid use, no extra fee'],
    key: '15 reels a month', short: ['Shoot days for all 15 reels', 'Two hooks on every reel', 'Carousels and photographs', 'Your own workspace'],
    pick: 'Growth plan', pace: 'A reel every other day',
  },
  {
    id: 'custom', name: 'Custom', price: 'Quoted', for: 'For brands with several locations, launches or campaigns.', size: 'More reels, more shoot days',
    stats: [['20+', 'reels a month'], ['2', 'hooks a reel'], ['2+', 'locations']],
    items: ['Everything in Growth', 'Built around your month', 'Shoot days where you need them'],
    key: '20+ reels a month, several locations or a launch', short: ['Shoot days where you need them', 'Two hooks on every reel', 'Carousels and photographs', 'Built around your launches'],
    pick: 'Custom plan', pace: 'A reel most days',
  },
];

// Between Growth (15) and Custom (20+).
export const between = 'Need something in between?';

// The lines under the plans.
export const planTerms = [
  ['Start small', 'The Test is three reels, once. Monthly plans then run one month at a time. We recommend three months: each one builds on what the last one taught us.'],
  ['Yours to use', 'Every finished file can be posted or run as an ad, at no extra fee. Raw footage stays with us.'],
  ['Ads', 'We make the ads and their variations. Buying the media isn’t included: your team or agency runs it, and we work with them.'],
] as const;
