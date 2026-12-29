// One page per trade: Pilates and wellness, food, fashion (pages/[lang]/[niche].astro). The words are here in English, their
// French is in i18n/copy.txt. Prices are never typed: {test}, {presence} and {growth} come from data/plans.ts. The three ideas are examples made for this site; their drawings are in components/Scene.astro, in the same order.
import type { Goal } from './offer';
export type Niche = {
  id: string; name: string; title: string; line: string; button: string; month: string; steps: string[]; goals: Goal[];
  ideas: { title: string; line: string; list: { name: string; job: string; story: string }[] };
  plan: string; other: string; questions: [string, string][]; close: [string, string]; search: [string, string];
};

export const pages: Niche[] = [
  {
    id: 'pilates', name: 'Pilates and wellness',
    title: 'The hardest part is the *door*',
    line: 'Content for the people who’ve wanted to come for months. We plan it, film it at your studio and learn from it, every month.',
    button: 'Film at my studio',
    month: 'A month at your *studio*',
    steps: [
      'We start from what people ask you before a first class. You approve every script.',
      'Between classes, or while you’re closed. Only with people who said yes.',
      'Two hooks on every reel. The better one wins.',
      'Ready to post, or to run as an ad for a first class.',
    ],
    goals: [
      { name: 'Get a first class *booked*', line: 'We film the answer to what holds them back: the clothes, the mirrors, the fear of being the only beginner.' },
      { name: 'Introduce your *coaches*', line: 'People don’t book a machine. They book the voice that says “breathe” at the right moment.' },
      { name: 'Give members something to *share*', line: 'The small things only your regulars know. They send them to each other, and someone new asks where it is.' },
      { name: 'Fill a quiet *hour*', line: 'Tuesday at eleven has its own charm. We show it to the people who are free then.' },
    ],
    ideas: {
      title: 'Three ideas, at your *place*', line: 'Examples. Yours will start from your studio.',
      list: [
        { name: 'The excuse', job: 'A first booking', story: 'In her car, outside the studio, she rehearses. “I’m ill.” “I have a meeting.” Someone knocks on the window. It’s the coach: “We start in five minutes.”' },
        { name: 'The hair tie', job: 'A new follower', story: 'Six women from behind, six ponytails, one breath. A hair tie snaps. Without turning round, five hands hold out a spare. We never see a face.' },
        { name: 'Where’s the milk?', job: 'A full Saturday class', story: 'Saturday, 10:00. At home, a father opens every cupboard, two children behind him. At the studio, she closes her eyes and smiles. She knows where the milk is.' },
      ],
    },
    plan: 'One shoot day a month, set around your timetable.',
    other: 'Still hesitating? Start with the Test: one goal, one shoot day, once, for {test} DT.',
    questions: [
      ['Some members don’t want to be filmed.', 'They won’t be. We film outside classes, only with people who said yes. And plenty of good ideas need no face at all: hands, a back, a voice.'],
      ['Our studio is for women only.', 'We come when the studio is closed, and you know beforehand the name of everyone who walks in. If you’d like an all-women crew, ask us at the start. We’ll tell you honestly if we can.'],
      ['Do we have to cancel classes?', 'That’s what we plan to avoid. You show us your timetable, we find the quiet hours, and the day is written around them.'],
      ['Our coach is shy on camera.', 'Most people are. She can talk while she works, or lend us only her hands or her voice. Putting her at ease is our job.'],
      ['Will it bring us clients?', 'We don’t promise a number. Each reel has one job, and a word people send you on WhatsApp. After 30 days we count the messages together, and we know which one worked.'],
    ],
    close: ['Who’s still outside your *door?*', 'Tell us about your studio. We read every message ourselves.'],
    search: ['Content for Pilates studios | GECKO Creative Studio', 'Gecko runs the content of Pilates and wellness studios in Tunis, from the first idea to the results. From {presence} DT a month, or a first test at {test} DT.'],
  },
  {
    id: 'food', name: 'Food',
    title: 'They choose before they *sit down*',
    line: 'Content that makes people hungry at the right time. We plan it, film it at your place and learn from it, every month.',
    button: 'Film at my place',
    month: 'A month at your *table*',
    steps: [
      'We start from the dish you’d serve a friend. You approve every script.',
      'Before you open, or in the quiet hours. With your own food.',
      'Two hooks on every reel. The better one wins.',
      'Ready to post, or to run as an ad before the weekend.',
    ],
    goals: [
      { name: 'Bring people *in*', line: 'The light on the corner table, the first spoon, the sound of a good evening. Enough to change someone’s plans.' },
      { name: 'Get orders and *bookings*', line: 'One dish, one craving, one simple thing to do next.' },
      { name: 'Show the hands *behind it*', line: 'Someone was there at five in the morning. It tastes different once you know.' },
      { name: 'Launch something *new*', line: 'We build the wait first, so people arrive already knowing what to ask for.' },
    ],
    ideas: {
      title: 'Three ideas, at your *place*', line: 'Examples. Yours will start from your menu.',
      list: [
        { name: 'Room 2', job: 'Fuller quiet hours', story: 'Every day at three, the whole office is “in Room 2”. The boss goes looking. Room 2 is your corner table, in the good light, with six coffees on it. He pulls up a chair.' },
        { name: 'For eight', job: 'An order', story: '“A cake for eight, please.” “How many will you be?” A silence. “Two.” That evening: two spoons, one cake, and nobody says a word.' },
        { name: 'No name yet', job: 'A launch', story: 'The new dish goes round the kitchen. Everyone has to find it a name. Nobody answers: they’re all on their second helping. On the menu, it says: “No name yet. Come and taste.”' },
      ],
    },
    plan: 'One shoot day a month, outside your busy hours.',
    other: 'A menu that changes every month? Growth gives it more shoot days, for {growth} DT.',
    questions: [
      ['Do we have to close for the shoot?', 'No. We film before you open or in the quiet hours, one corner at a time. No customer is filmed without saying yes.'],
      ['Who prepares the dishes?', 'Your kitchen, because they have to be yours. The list comes with the scripts, so nobody has to improvise on the day.'],
      ['Our menu changes often. Does it still work?', 'Yes. Each month starts from what you want to sell that month, and the scripts follow.'],
      ['And during Ramadan?', 'We film ahead and write for the evening. In a reel that runs that month, nobody eats in daylight. Talk to us a few weeks before.'],
      ['Can we use the photographs on our menu?', 'Yes: on the menu, your website and the delivery apps, at no extra fee. Photographs come with the monthly plans.'],
    ],
    close: ['What are you serving next *month?*', 'Tell us about your place. We read every message ourselves.'],
    search: ['Content for restaurants and cafés | GECKO Creative Studio', 'Gecko runs the content of restaurants, cafés and dessert shops in Tunis, from the first idea to the results. From {presence} DT a month, or a first test at {test} DT.'],
  },
  {
    id: 'fashion', name: 'Fashion',
    title: 'On a hanger, a dress says *nothing*',
    line: 'Content that shows how it moves, before anyone tries it on. We plan it, film it and learn from it, every month.',
    button: 'Film my collection',
    month: 'A month with your *pieces*',
    steps: [
      'You choose the pieces. You approve every script.',
      'In your shop, your workshop, or a place we choose together.',
      'Two hooks on every reel. The better one wins.',
      'Ready to post, or to run as an ad on launch day.',
    ],
    goals: [
      { name: 'Show one piece, *worn*', line: 'Walking, sitting, running late. A piece makes sense once there’s a life around it.' },
      { name: 'Get orders and *visits*', line: 'How it falls, how it feels, where to find it. The answers people look for before they write to you.' },
      { name: 'Show who *makes it*', line: 'A hand, a thread, an hour of work. That’s what a price is made of.' },
      { name: 'Launch the *collection*', line: 'A look before, a look on the day, a look after. A launch deserves more than one post.' },
    ],
    ideas: {
      title: 'Three ideas, with your *pieces*', line: 'Examples. Yours will start from your pieces.',
      list: [
        { name: 'The bad photo', job: 'A sale', story: 'He takes forty photos of her. Forty times, she holds still. In the next one she laughs, the dress moves, it’s all a blur. That’s the one she keeps.' },
        { name: 'The button', job: 'A new follower', story: 'In the workshop, a hand sews on a button. We follow it for a day: done up in a hurry, undone in a meeting, twisted by nervous fingers. That night, it’s still holding.' },
        { name: 'The hole in the paper', job: 'A launch', story: 'The night before the launch, paper covers your shop window, with one small hole in it. People stop and look in. Inside, someone is looking back. “Tomorrow, ten o’clock.”' },
      ],
    },
    plan: 'One shoot day a month, with the pieces you pick.',
    other: 'Just one launch? The Test is one goal and one shoot day, once, for {test} DT.',
    questions: [
      ['Who wears the clothes?', 'You, someone from your team, or a model we choose together. A model is paid separately, and you see the price before you decide.'],
      ['Where do you film?', 'In your shop or your workshop, whenever we can. If a reel needs another place and it has to be rented, you see the price first.'],
      ['How many pieces can we show?', 'One reel, one leading piece: that’s the one people remember. Others can be in the frame. We set the list with you, along with the scripts.'],
      ['When should we talk, before a launch?', 'As soon as you have a date. We plan backwards from it: scripts, your yes, the shoot, the edit. If it’s too tight, we’ll tell you.'],
      ['Can we use the photographs on our online shop?', 'Yes, at no extra fee. Photographs come with the monthly plans.'],
    ],
    close: ['Which piece goes *first?*', 'Tell us about the brand. We read every message ourselves.'],
    search: ['Content for fashion brands | GECKO Creative Studio', 'Gecko runs the content of fashion brands and concept stores in Tunis, from the first idea to the results. From {presence} DT a month, or a first test at {test} DT.'],
  },
];
