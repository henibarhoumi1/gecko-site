// The monthly plans, shown on the home page and the Offer page, and offered to search engines (layouts/Base).
// Prices in DT per month. What each plan holds comes from the approved proposal template (16 Dec 2026).
export type Plan = { id: string; name: string; price: string; amount?: number; per?: string; tag?: string; size: string; items: string[]; pick: string; featured?: boolean };

export const plans: Plan[] = [
  {
    id: 'presence', name: 'Presence', price: '2,999', amount: 2999, per: 'DT a month', size: '10 reels a month',
    items: ['2 hooks for every reel', 'Carousels and photographs', 'One shoot day, planning and editing', 'Your own workspace', 'Organic and paid use, no extra fee'],
    pick: 'Presence plan',
  },
  {
    id: 'growth', name: 'Growth', price: '3,699', amount: 3699, per: 'DT a month', tag: 'Recommended', size: '16 reels a month', featured: true,
    items: ['2 hooks for every reel', 'Carousels and photographs', 'Shoot days, planning and editing', 'Your own workspace', 'Organic and paid use, no extra fee'],
    pick: 'Growth plan',
  },
  {
    id: 'custom', name: 'Custom', price: 'Quoted', tag: 'On request', size: 'More reels, more shoot days',
    items: ['For brands with several locations, launches or campaigns', 'Built around your month', 'Everything in Growth'],
    pick: 'Custom plan',
  },
];

// The lines under the plans.
export const planTerms = [
  ['Start with one month', 'We recommend three. The second and third months build on what the first one teaches us.'],
  ['Yours to use', 'Every finished file can be posted or run as an ad, at no extra fee. Raw footage stays with us.'],
  ['Ads', 'We make the ads and their variations. Buying the media isn’t included: your team or agency runs it, and we work with them.'],
] as const;
