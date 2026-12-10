// The packages on the home page. Prices in TND, excluding VAT. Change a price or a line here.
// `pick` is the matching choice in the enquiry form (src/data/enquiry.ts).
export type Package = { key: string; name: string; price: string; per: string; for: string; items: string[]; cta: string; pick: string; first?: boolean };

export const packages: Package[] = [
  {
    key: 'test', name: 'Creative Test', price: '999', per: 'TND · one time', first: true,
    for: 'Three reels. One brand. One production session. The way in.',
    items: ['Creative briefing', 'Three advertising angles', 'Hooks and scripts', 'One production session', 'Three edited short-form videos', 'One consolidated revision round'],
    cta: 'Start with the Test', pick: 'Creative Test (999 TND)',
  },
  {
    key: 'regular', name: 'Regular', price: '2,900', per: 'TND · per month',
    for: 'For brands starting to test new ads every month.',
    items: ['10 reels', '4 statics', '1 carousel', '1 production day a month', 'Monthly results review'],
    cta: 'Ask about Regular', pick: 'Regular plan (2,900 TND / month)',
  },
  {
    key: 'pro', name: 'Pro', price: '3,800', per: 'TND · per month',
    for: 'For brands already running ads, ready for a fuller rhythm.',
    items: ['15 reels', '6 statics', '2 carousels', '2 recut ads from your footage', '1 production day a month', 'Monthly results review'],
    cta: 'Ask about Pro', pick: 'Pro plan (3,800 TND / month)',
  },
  {
    key: 'partner', name: 'Creative Partner', price: 'Quoted', per: 'for your volume',
    for: 'Ads at volume, planned with us month after month.',
    items: ['3 hooks per reel', 'Statics, carousels and recut ads', 'Market analysis for your category', 'Targets set and tracked together', 'Priority shoot dates'],
    cta: 'Talk about a partnership', pick: 'Creative Partner',
  },
];

export const packageNotes = {
  vat: 'Prices in TND, excluding VAT.',
  schedule: 'The exact schedule and deliverables are agreed at the proposal stage.',
  external: 'Camera and studio rental, talent, locations, props, travel and special crew are quoted separately, and approved and funded before anything is reserved.',
  media: 'We make the ads. Running them and buying media stays with you.',
  note: 'For brands with a product worth showing.',
};

// The Creative Test, for search engines (structured data).
export const test = packages[0];
