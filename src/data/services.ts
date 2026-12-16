export type Service = {
  name: string;
  line: string;
  when: string;
  contribution: string;
  outputs: string[];
  family: 'Advertising' | 'Film & production' | 'Brand & digital';
};

// Every capability here is present in the existing site service list.
export const services: Service[] = [
  {
    family: 'Advertising',
    name: 'Creative strategy & concepts',
    line: 'Research the product, audience and category to develop useful angles, messages and campaign concepts.',
    when: 'When the business need is clear but the creative response is not.',
    contribution: 'GECKO develops angles and concepts around the agreed brief.',
    outputs: ['Creative angles', 'Campaign concepts'],
  },
  {
    family: 'Advertising',
    name: 'Hooks & scripts',
    line: 'Write visual and verbal openings, scripts and stories for ads, brand films and campaigns.',
    when: 'When an idea needs to become a clear, reviewable execution.',
    contribution: 'GECKO writes the hook and shapes the script for the agreed format.',
    outputs: ['Hooks', 'Scripts'],
  },
  {
    family: 'Advertising',
    name: 'Short-form advertising',
    line: 'Paid-social and digital ad assets, including video, statics, carousels and creative variations.',
    when: 'When a brand needs a defined set of advertising creative for digital channels.',
    contribution: 'GECKO develops and produces the agreed creative assets. Media buying remains with your team or partner.',
    outputs: ['Short-form video', 'Static and carousel assets', 'Creative variations'],
  },
  {
    family: 'Film & production',
    name: 'Art direction & set design',
    line: 'Shape references, sets, props, styling, casting, lighting and product presentation around the concept.',
    when: 'When the idea needs a considered visual world and a production plan.',
    contribution: 'GECKO shapes the visual direction and production elements agreed for the project.',
    outputs: ['Art direction', 'Set and styling direction'],
  },
  {
    family: 'Film & production',
    name: 'Commercial & brand films',
    line: 'Develop and produce commercial, brand and product films around a clear concept.',
    when: 'When a brand needs a film for an agreed campaign or communication need.',
    contribution: 'GECKO develops the concept and produces the film within the agreed scope.',
    outputs: ['Film deliverables as listed in the project proposal'],
  },
  {
    family: 'Film & production',
    name: 'Product & lifestyle photography',
    line: 'Product imagery, campaign stills and lifestyle photography for advertising, websites and social.',
    when: 'When a brand needs product imagery for an agreed campaign or channel.',
    contribution: 'GECKO plans and produces the images within the agreed brief.',
    outputs: ['Final images and formats listed in the project proposal'],
  },
  {
    family: 'Brand & digital',
    name: 'Brand identity',
    line: 'Selected identity projects across brand direction, typography, colour, graphic systems and applications.',
    when: 'When a brand needs selected identity work that fits GECKO’s project scope.',
    contribution: 'GECKO develops identity elements agreed for the project.',
    outputs: ['Identity deliverables listed in the project proposal'],
  },
  {
    family: 'Brand & digital',
    name: 'Websites & digital creative',
    line: 'Selected digital experiences shaped around the brand, communication and customer journey.',
    when: 'When a brand needs a selected digital experience or creative execution.',
    contribution: 'GECKO develops the agreed digital creative and scope.',
    outputs: ['Digital deliverables listed in the project proposal'],
  },
];

export const serviceFamilies = ['Advertising', 'Film & production', 'Brand & digital'] as const;
