// What Gecko does: the monthly content at the centre, and the work around it (Offer page and home page).
export const month = [
  { name: 'Plan', line: 'You approve every script.' },
  { name: 'Shoot', line: 'At your place, planned to the shot.' },
  { name: 'Edit', line: 'Two hooks. The better one wins.' },
  { name: 'Deliver', line: 'Ready to post, or run as an ad.' },
];

export const around = [
  { name: 'Campaigns and films', line: 'Launches, seasons, brand films.' },
  { name: 'Brand identity', line: 'Name, logo, type, colour.' },
  { name: 'Websites', line: 'Sites that look like the brand.' },
];

export const principles = [
  { name: 'Idea first', line: 'Nothing is filmed without an approved script.' },
  { name: 'One team', line: 'Direction, shoot, edit and design, under one roof.' },
  { name: 'One place', line: 'Scripts, files and dates in your own workspace.' },
];

// Who Gecko works with best. `page`: the trade's own page (data/niches.ts).
export const niches: { name: string; line: string; page?: string }[] = [
  { name: 'Wellness', line: 'Pilates studios, coaches, wellness', page: 'pilates' },
  { name: 'Food', line: 'Cafés, desserts, restaurants', page: 'food' },
  { name: 'Fashion', line: 'Labels and concept stores', page: 'fashion' },
  { name: 'Beauty', line: 'Salons and beauty brands' },
  { name: 'E-commerce', line: 'Brands that sell online' },
  { name: 'Consumer brands', line: 'Products people buy every week' },
];
