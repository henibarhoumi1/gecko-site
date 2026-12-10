// The Creative Test, GECKO's way in. Prices in TND, excluding VAT (as invoiced). Change the price here.
export const offer = {
  name: 'Creative Test',
  price: 999,
  currency: 'TND',
  vat: 'excl. VAT',
  includes: [
    'Initial creative briefing',
    'Three different advertising angles',
    'Hooks and scripts',
    'One planned production session',
    'Three edited short-form videos',
    'One consolidated revision round',
  ],
  terms: 'The exact schedule and deliverable specifications are agreed at the proposal stage.',
  excludes: 'Camera rental, studio rental, talent, locations, props, travel, special crew and other external production expenses are quoted separately. They are approved and funded before anything is reserved.',
  note: 'For brands with a product worth showing.',
};
export const price = (n: number) => n.toLocaleString('en-US');
