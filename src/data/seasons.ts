// Two offers beside the monthly plans, on the Offer page: a series for one brand, and videos for brands that sell in
// France. Each has its own price and unit; the words are in copy.txt.
export type Season = { id: string; name: string; price: string; unit: string; line: string; short: string[]; pick: string; cta: string };
export const seasons: Season[] = [
  {
    id: 'series', name: 'The series', price: '4,990', unit: 'DT, one time', line: '15 episodes for one brand',
    short: ['The same characters from the first episode to the last', 'Two shoot days, written and edited', 'One brand a season'],
    pick: 'The series (4,990 DT)', cta: 'Ask about the series',
  },
  {
    id: 'france', name: 'Videos for France', price: '990', unit: '€, one time', line: '10 vertical videos in French',
    short: ['Written, played and filmed in Tunis', 'Ready in ten days, once we have your product', 'Or start with three, for 330 €'],
    pick: 'Videos for France (990 €)', cta: 'Ask about videos',
  },
];
