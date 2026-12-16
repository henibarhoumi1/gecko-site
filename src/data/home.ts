// Editorial copy used by the homepage and shared section components.
export const home = {
  meta: {
    title: 'GECKO — Independent Creative Studio in Tunis',
    description: 'GECKO is an independent creative studio in Tunis. We develop advertising ideas, write the hook and make the ad.',
  },
  hero: {
    eyebrow: 'Independent creative studio · Tunis',
    line1: 'Ads made to be',
    line2: 'watched',
    tape: 'twice.',
    lead: 'A creative studio in Tunis. We develop the idea, write the hook and make the ad — from the first thought to the final cut.',
    alt: 'A camera and crew filming a scene on set in Tunis.',
    caption: 'Fig. 01 — On set, Tunis',
  },
  work: {
    label: 'Selected work',
    title: 'The work speaks first.',
    line: 'A few ideas, written, directed and made for the screen.',
    credit: 'Independent work · Directed by Heni Barhoumi · Before GECKO',
  },
  services: {
    label: 'Services',
    title: 'Ads first. Then the work around them.',
    line: 'The idea, the production and the pieces that help a brand show up consistently. One clear creative direction, shaped around the brief.',
    pillars: ['Advertising', 'Film & production', 'Brand & digital'],
  },
  statement: {
    title: 'We don’t make content. We make ads.',
    line: 'The second watch is the ambition.',
  },
  packages: {
    label: 'The offer',
    title: 'A clear place to start.',
    line: 'Start with a focused creative test, or build a monthly rhythm around the work your brand needs.',
  },
  process: {
    label: 'The process',
    title: 'From first thought to final cut.',
    line: 'The direction is agreed before production starts. The deliverables and schedule are set out in the proposal.',
    steps: [
      ['Idea', 'We start with the brief, the audience and what the ad needs to say.'],
      ['Script', 'We shape the hook and the idea into something you can review before production.'],
      ['Shoot', 'Production is planned around the approved direction. Nothing should be a surprise on the day.'],
      ['Cut', 'The edit is refined for its intended formats and delivered as agreed.'],
    ],
  },
  about: {
    label: 'The studio',
    title: 'Independent by design.',
    statement: 'GECKO is an independent creative studio in Tunis, founded by Heni Barhoumi. The work brings creative direction and production closer together — so the thinking behind an ad stays connected to what actually gets made.',
    columns: [
      'Advertising begins with what a brand needs to communicate.',
      'Creative direction and production are shaped around the brief.',
      'The work shown here was directed by Heni before GECKO.',
    ],
    person: 'Heni Barhoumi',
    role: 'Founder & Creative Lead',
    alt: 'Black and white portrait of Heni Barhoumi.',
  },
  contact: {
    label: 'Start a project',
    title: 'Have an ad in mind?',
    line: 'Tell us what you’re working on. A few useful details are enough to start a conversation.',
  },
  footer: {
    rights: '© 2026 GECKO Creative Studio. All rights reserved.',
  },
};

// Titles in this file are trusted editorial copy; asterisks mark italic emphasis.
export const em = (s: string) => s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
export const plain = (s: string) => s.replace(/\*/g, '');
