// The questions on the home page. Every answer comes from the plans and terms (data/plans.ts) and how a month runs.
import { plans } from './plans';
const test = plans.find((p) => p.id === 'test')!;

export const faq: [string, string][] = [
  ['What’s in a monthly plan?', 'Reels with two hooks each, carousels and photographs. We plan them, shoot them at your place and edit them, and everything lands in your workspace.'],
  ['Can we start smaller?', `Yes. The Test is ${test.key}, with one hook a reel, for ${test.price} DT once. You see how we work before you choose a monthly plan.`],
  ['Why two hooks a reel on monthly plans?', 'The first two seconds decide whether people keep watching. Two openings let us see which one holds them, and the next month starts from the winner.'],
  ['Can we run the reels as ads?', 'Yes. Every finished file can be posted or run as an ad, at no extra fee. Raw footage stays with us.'],
  ['Do you buy the ads too?', 'We make the ads and their variations. Your team or agency buys the media, and we work with them on what to cut next.'],
  ['How long do we commit for?', 'One month at a time. We recommend three, because the second and third months build on what the first one teaches us.'],
  ['Do we approve before you film?', 'Always. Ideas and scripts go to your workspace first, and nothing is shot until you’ve said yes.'],
];
