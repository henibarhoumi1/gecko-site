// What Gecko does: the goals content works towards, how a month runs, and the work around it (home, Offer, Studio).
export type Goal = { name: string; line: string; watch?: string };
export const goals: Goal[] = [
  { name: 'Be *recognised*', line: 'One look, a few ideas that come back, and a tone people can place before they’ve read your name.', watch: 'Reach, time watched' },
  { name: 'Get people *talking*', line: 'Stories your regulars see themselves in, so they share them, answer them and wait for the next one.', watch: 'Shares, saves, replies' },
  { name: 'Fill the *calendar*', line: 'Reels that settle the last doubt before a booking, and end with one simple thing to do.', watch: 'Messages, bookings' },
  { name: '*Sell* the product', line: 'The product in real hands, in two versions, ready to run as ads.', watch: 'Clicks, orders' },
];

export const month = [
  { name: 'Plan', line: 'One goal for the month. Ideas and scripts arrive in your portal, and nothing moves without your yes.' },
  { name: 'Shoot', line: 'One calm, prepared day. We know every shot before we walk in.' },
  { name: 'Edit', line: 'Two openings on every reel, so we learn which one makes people stay.' },
  { name: 'Deliver', line: 'Ready to post or run as ads, captions included. Then we read the results, and the next month starts from them.' },
];

export const around = [
  { name: 'Campaigns and films', line: 'A launch, a season, one big idea told in film, photographs and ads.' },
  { name: 'Brand identity', line: 'Name, logo, type and colour, so everything you post looks like you.' },
  { name: 'Websites', line: 'A site that keeps the promise of the reel that brought people there.' },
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
