// Every heading and line on the home page. Change the words here; the layout follows.
// In titles, *word* sets that word in italic. `tape` is the word on the blue tape (two per page: the hero
// and the Creative Test price).
export const home = {
  meta: {
    title: 'GECKO Creative Studio | Advertising, Campaigns & Production',
    description: 'GECKO is an independent creative studio in Tunis working across advertising, performance creative, brand campaigns, commercial films and visual production.',
  },
  hero: {
    line1: 'Ads & films',
    line2: 'for',
    tape: 'brands.',
    lead: 'GECKO is an independent creative studio in Tunis.',
    sub: 'We develop advertising, campaigns and visual productions around the brief, the audience and what the brand needs to achieve.',
    alt: 'A camera on a tripod films two people talking at a table.',
    ring: 'GECKO CREATIVE STUDIO *** TUNIS *** ',
  },
  bands: {
    big: ['Advertising', 'Campaigns', 'Production'],
    small: ['Creative direction', 'Product launches', 'Campaign films', 'Product photography'],
    formats: ['Paid social', 'Campaign films', 'Product photography', 'Brand identity', 'Product demonstrations', 'Creative concepts'],
  },
  statement: {
    before: 'Don’t start with',
    struck: 'the format.',
    after: 'Start with the brief.',
    notes: [
      ['01', 'Performance ads may need a clear hook, product proof and next step.'],
      ['02', 'Brand campaigns may need a central idea, a story and a visual language.'],
      ['03', 'The objective shapes the execution.'],
    ],
    feed: 'the brief',
    us: 'the work',
    caption: 'The brief shapes the work.',
  },
  work: {
    label: '02 · Selected work',
    title: 'Selected *work.*',
    line: 'Four projects, each developed around its format, audience and central idea.',
    hint: 'Hover to preview · open to watch with sound',
  },
  services: {
    label: '03 · What we make',
    title: 'Creative direction through *production.*',
    line: 'Concept development and production, shaped around the brief.',
    ring: 'REELS *** TIKTOK *** STORIES *** FILMS *** PHOTO *** IDENTITY *** ',
    pillars: ['Advertising', 'Campaigns & film', 'Identity & digital'],
  },
  packages: {
    label: '03 · Packages',
    title: 'Creative production with a clear *scope.*',
    line: 'Choose a defined creative output, from a first test to ongoing monthly production.',
  },
  strip: ['Advertising', 'Campaign concepts', 'Film production', 'Product photography'],
  process: {
    label: '04 · How we work',
    title: 'A clear process from brief to *delivery.*',
    line: 'We align on the brief, develop the work, produce it and prepare the final delivery.',
    steps: [
      ['Direction', 'Understand the brand, brief, product and objective before choosing an approach.'],
      ['Preparation', 'Develop the creative direction, concepts, scripts and production plan.'],
      ['Production', 'Produce the agreed work with the right locations, talent, crew and resources.'],
      ['Delivery', 'Complete post-production, quality checks and delivery in the agreed formats.'],
    ],
  },
  about: {
    label: '05 · The studio',
    title: 'An independent studio in *Tunis.*',
    statement: 'Founded by Heni Barhoumi, GECKO brings creative direction and production together.',
    columns: [
      'Advertising and creative production for e-commerce and product-based brands.',
      'A flexible team of creatives and production specialists comes together around each brief.',
      'Selected campaigns, films, photography and visual identity projects.',
    ],
    person: 'Heni Barhoumi',
    role: 'Founder & Creative Lead',
    alt: 'Black and white portrait of Heni Barhoumi, founder and creative lead of GECKO.',
  },
  contact: {
    label: '06 · Start a project',
    title: 'Let’s talk about your *next project.*',
    line: 'Tell us about your brand, what you’re working on and what you need the creative to achieve.',
    stack: ['(gecko)', '(your brand)'],
    stackTag: 'PROJECT',
  },
  footer: {
    line: 'Let’s discuss your *next project.*',
    rights: '© 2026 GECKO Creative Studio. All rights reserved.',
  },
};

// *word* → <em>word</em> (titles only; the text is ours, not visitors').
export const em = (s: string) => s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
export const plain = (s: string) => s.replace(/\*/g, '');
