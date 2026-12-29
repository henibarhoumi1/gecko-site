// The monthly plans, shown on the home page and the Offer page, and offered to search engines (layouts/Base).
// Prices in DT per month. What each plan holds comes from the approved proposal template (16 Dec 2026).
// We sell the running of a brand's content, not a number of reels: `promise` and `for` lead, the volume is one line of `short`.
export type Plan = { id: string; name: string; price: string; amount?: number; per?: string; tag?: string; promise: string; for: string; short: string[]; key: string; pick: string; featured?: boolean };

export const plans: Plan[] = [
  {
    id: 'test', name: 'Test', price: '1,290', amount: 1290, per: 'DT, one time', key: '3 reels and 1 carousel', pick: 'Test (1,290 DT)',
    promise: 'See how we *work*', for: 'One goal, one shoot day, from the first idea to the last cut. Then you decide.',
    short: ['Ideas and scripts you approve', 'One shoot day, planned and edited', '3 reels and 1 carousel', 'Post it or run it as an ad'],
  },
  {
    id: 'presence', name: 'Presence', price: '2,999', amount: 2999, per: 'DT / month', key: '10 reels a month', pick: 'Presence plan',
    promise: 'Show up every *week*', for: 'For a brand that wants to be seen regularly, and remembered.',
    short: ['A content plan built on one goal', 'One shoot day a month', '10 reels with two hooks each, carousels and photographs', 'Your client portal, and results we read together'],
  },
  {
    id: 'growth', name: 'Growth', price: '3,799', amount: 3799, per: 'DT / month', tag: 'Recommended', key: '15 reels a month', pick: 'Growth plan', featured: true,
    promise: 'Learn faster, grow *faster*', for: 'More ideas out in the world, so we find sooner what makes people stay, answer and buy.',
    short: ['Everything in Presence', 'More shoot days, for more ideas', '15 reels with two hooks each, carousels and photographs', 'More to compare, so each month starts smarter'],
  },
  {
    id: 'custom', name: 'Custom', price: 'Quoted', key: '20+ reels a month, several locations or a launch', pick: 'Custom plan',
    promise: 'Several places, one *voice*', for: 'For brands with more than one address, a launch coming, or a season to win.',
    short: ['A plan for each place or launch', 'Shoot days where you need them', '20 reels a month or more', 'Built around your launches'],
  },
];

// Under the plans: what is always in, and what is always apart.
export const always = 'With every plan: one round of changes, and the right to post or advertise everything we deliver. Models, props and ad budget are separate, and you see the price before you say yes.';
export const between = 'Need something in between?';
