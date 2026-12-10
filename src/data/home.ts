// Every heading and line on the home page. Change the words here; the layout follows.
// In titles, *word* sets that word in italic. `tape` is the word on the blue tape (two per page: the hero
// and the Creative Test price).
export const home = {
  meta: {
    title: 'GECKO Creative Studio | Advertising & Film Production in Tunis',
    description: 'GECKO is a creative studio in Tunis producing advertising films, short-form ad creatives, product visuals and brand experiences for businesses in Tunisia and worldwide.',
  },
  hero: {
    label: 'Creative studio — Tunis',
    coords: '36.80° N · 10.18° E',
    line1: 'Ads made to be',
    line2: 'watched',
    tape: 'twice.',
    lead: 'We find the idea, write the hook and produce the film around it.',
    sub: 'Creative direction, scripts, art direction and production. From the first hook to the final cut.',
    primary: 'Selected work',
    secondary: 'Start a project',
    figure: 'Fig. 01 — On set, Tunis',
    alt: 'On set in Tunis: a camera on a tripod films two people talking at a table.',
    ring: 'WATCH TWICE *** WATCH TWICE *** ',
  },
  bands: {
    big: ['Ads', 'Films', 'Identity'],
    small: ['Made in Tunis', 'Made for the feed', 'Three hooks. One winner.', 'The good one stays.'],
    formats: ['Reels', 'TikTok', 'Stories', 'Campaign films', 'Product photography', 'Brand identity'],
  },
  statement: {
    before: 'We don’t make',
    struck: 'content.',
    after: 'We make ads.',
    notes: [
      ['01', 'Scripts, hooks, direction, production and editing.'],
      ['02', 'Stopping the scroll is the minimum.'],
      ['03', 'The second watch is the goal.'],
    ],
    feed: 'your feed',
    us: 'us',
    caption: 'This is us, stopping your thumb for two seconds.',
  },
  work: {
    label: '01 · Selected work',
    title: 'Watch them *twice.*',
    line: 'Four films, four ideas. Each one built on a single reason to keep watching.',
    hint: 'Hover to preview · open to watch with sound',
  },
  services: {
    label: '02 · What we make',
    title: 'From the first idea to the *final frame.*',
    line: 'The thinking and the making belong together. So we do both.',
    ring: 'REELS *** TIKTOK *** STORIES *** FILMS *** PHOTO *** IDENTITY *** ',
    pillars: ['Ads', 'Films', 'Identity'],
  },
  packages: {
    label: '03 · Packages',
    title: 'Start with *three.*',
    line: 'Test us on one product first. If it works, we keep the rhythm going, month after month.',
  },
  strip: ['Three hooks. One winner.', 'The good one stays.', 'Day two. Take 27.', 'Made for the feed.'],
  process: {
    label: '04 · How we work',
    title: 'A good frame has a *process* behind it.',
    line: 'Four stages, one team, no hand-offs between the idea and the cut.',
    figure: 'Fig. 03 — The monitor, on set',
    alt: 'The camera monitor on set, showing the shot being filmed.',
    steps: [
      ['Direction', 'We understand the brand, product, audience and objective. Then we find the creative angle.'],
      ['Preparation', 'Scripts, shot lists, art direction, locations, props, talent and production planning.'],
      ['Production', 'Direction, cinematography, lighting, photography and filming.'],
      ['Delivery', 'Editing, sound design, creative review and final delivery.'],
    ],
  },
  about: {
    label: '05 · The studio',
    title: 'A creative studio in *Tunis.*',
    statement: 'The first idea comes before the camera.',
    columns: [
      'GECKO develops advertising ideas and produces the films around them.',
      'We work across ads, films and identity, with creative direction and production under one roof.',
      'From the first angle to the final cut, every piece is built around a clear reason to exist.',
    ],
    sign: 'Made in Tunis. Made for the feed.',
    person: 'Heni Barhoumi',
    role: 'Creative Lead',
    figure: 'Fig. 04 — Heni Barhoumi, Creative Lead',
    alt: 'Black and white portrait of Heni Barhoumi, creative lead of GECKO.',
  },
  contact: {
    label: '06 · Start a project',
    title: 'Let’s make your *next ad.*',
    line: 'Have a product, a launch or an idea worth developing? Tell us what you’re working on. We reply by email or WhatsApp.',
    stack: ['(gecko)', '(your brand)'],
    stackTag: 'NEXT*AD',
  },
  footer: {
    line: 'Let’s make your *next ad.*',
    rights: '© 2026 GECKO Creative Studio. All rights reserved.',
    reuse: 'Unless noted otherwise, the films, photographs and text on this site belong to GECKO Creative Studio or to their respective owners. Please ask before reusing them.',
  },
};

// *word* → <em>word</em> (titles only; the text is ours, not visitors').
export const em = (s: string) => s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
export const plain = (s: string) => s.replace(/\*/g, '');
