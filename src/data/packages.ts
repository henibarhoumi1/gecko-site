// The packages on the home page. Prices in TND, excluding VAT. Change a price or a line here.
// `pick` is the matching choice in the enquiry form (src/data/enquiry.ts).
export type Package = { key: string; name: string; price: string; per: string; for: string; items: string[]; cta: string; pick: string; first?: boolean };

export const packages: Package[] = [
  {
    key: 'test', name: 'Creative Test', price: '999', per: 'TND · one time', first: true,
    for: 'A defined first project: three reels for one brand, produced in one session.',
    items: ['Creative briefing', 'Three advertising angles', 'Hooks and scripts', 'One production session', 'Three edited short-form videos', 'One consolidated revision round'],
    cta: 'Start with the Test', pick: 'Creative Test (999 TND)',
  },
  {
    key: 'regular', name: 'Regular', price: '2,900', per: 'TND · per month',
    for: 'A consistent monthly mix of video, static and carousel advertising creative.',
    items: ['10 reels', '4 statics', '1 carousel', '1 production day a month', 'Monthly results review'],
    cta: 'Ask about Regular', pick: 'Regular plan (2,900 TND / month)',
  },
  {
    key: 'pro', name: 'Pro', price: '3,800', per: 'TND · per month',
    for: 'More monthly creative volume and format variety for brands already running ads.',
    items: ['15 reels', '6 statics', '2 carousels', '2 recut ads from your footage', '1 production day a month', 'Monthly results review'],
    cta: 'Ask about Pro', pick: 'Pro plan (3,800 TND / month)',
  },
  {
    key: 'partner', name: 'Creative Partnership', price: 'Custom', per: 'quotation',
    for: 'An ongoing, higher-volume creative partnership, planned around agreed deliverables.',
    items: ['Creative support', 'Hooks and creative development', 'Static, carousel and recut assets as agreed', 'Category or market analysis where agreed', 'Jointly defined targets where appropriate', 'Priority shoot dates where agreed'],
    cta: 'Discuss a partnership', pick: 'Creative Partnership',
  },
];

export const packageNotes = {
  vat: 'Prices in TND, excluding VAT.',
  schedule: 'The proposal confirms the schedule, exact asset definitions and what the monthly results review covers.',
  external: 'Camera and studio rental, talent, locations, props, travel and special crew are quoted separately and approved and funded before anything is reserved.',
  media: 'GECKO produces the creative. Media buying and campaign management are not included.',
  note: 'Defined creative output, not a guaranteed advertising result.',
};

// The Creative Test, for search engines (structured data).
export const test = packages[0];
