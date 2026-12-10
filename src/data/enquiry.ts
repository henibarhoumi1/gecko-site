import { packages } from './packages';
// The choices in the project enquiry form (contact section).
export const projectTypes = [
  ...packages.map((p) => p.pick),
  'Short-form ads',
  'Commercial or brand film',
  'Product and lifestyle photography',
  'Brand identity',
  'Website and digital creative',
  'Something else',
];
export const budgets = ['Under 1,000 TND', '1,000–3,000 TND', '3,000–8,000 TND', '8,000–15,000 TND', '15,000+ TND', 'Not sure yet'];
