import { plans } from './plans';
// The choices in the project enquiry form (Contact page). A plan's button preselects it with ?type=.
export const projectTypes = [
  ...plans.map((p) => p.pick),
  'Campaign or brand film',
  'Brand identity',
  'Website',
  'Something else',
];
export const budgets = ['Around 1,000 DT', '1,000 to 3,000 DT', '3,000 to 4,000 DT', '4,000 to 8,000 DT', '8,000 DT or more', 'Not sure yet'];
