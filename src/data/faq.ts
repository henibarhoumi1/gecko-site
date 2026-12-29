// Every question, in groups (Offer page); `home` marks the few shown on the home page. The answers come from the plans
// (data/plans.ts), the quote, brief and proposal templates (payment, changes, use, raw footage) and the client portal
// (previews, final files, roles, invoices). Prices are never typed: {test}, {presence}, {growth} and {key} are filled in.
export type Ask = { q: string; a: string; home?: boolean };
export const groups: { name: string; list: Ask[] }[] = [
  { name: 'Working together', list: [
    { q: 'What does Gecko take care of?', a: 'Your content, from the first idea to the results: the plan for the month, the scripts, the shoot, the edit, the captions, and what we learn for the next one. You have one team to talk to and one portal to follow it in.' },
    { q: 'Which plan is right for us?', home: true, a: 'To see how we work first, the Test: {key}, once, for {test} DT. To be seen regularly, Presence. To try more ideas and learn faster, Growth. For several places or a big launch, Custom. Tell us the goal, and we’ll say honestly which one fits.' },
    { q: 'How long do we commit for?', a: 'One month at a time. We recommend three, because the second and third months build on what the first one teaches us.' },
    { q: 'What do you need from us?', a: 'Your logo and brand files, a few answers about your customers, and one person who can say yes. Your portal shows what’s needed and when, so nobody digs through old messages.' },
    { q: 'We’re not in Tunis. Can we work together?', a: 'Yes. Planning, approvals and delivery all happen in the portal, wherever you are. If the shoot means travelling, you see the cost before anything is booked.' },
  ] },
  { name: 'The shoot', list: [
    { q: 'Do we approve before you film?', home: true, a: 'Always. Ideas and scripts go to your portal first, and nothing is shot until you’ve said yes.' },
    { q: 'Do we have to close for the day?', a: 'That’s what we plan to avoid. We look for your quiet hours and work one corner at a time. You get the run of the day beforehand, so everyone knows when they’re needed.' },
    { q: 'What if nobody here likes being on camera?', a: 'Then nobody has to be. Hands, a voice, a place or a product can carry a whole idea. When it needs a face, we suggest someone, with the price, while we’re still planning.' },
    { q: 'What if we have to move the shoot?', a: 'Tell us as early as you can and we’ll find another day. If a model or a place is already booked, you’ll know what moving it costs before you decide.' },
  ] },
  { name: 'Changes and delivery', list: [
    { q: 'What if we don’t like an edit?', a: 'You watch it in your portal before anything goes out, and leave your notes there. One round of changes is included. Approving the script first is what keeps big surprises away.' },
    { q: 'When do we get the final files?', a: 'Once the edits are approved and the balance is paid. Until then you watch previews with a watermark. After that, the finished files are in your portal, ready to download.' },
    { q: 'Do you post for us?', a: 'Everything arrives ready to post, captions included. Publishing from your accounts isn’t part of the plans. If you’d like us to take it on, ask us and we’ll quote it.' },
    { q: 'Can our whole team use the portal?', a: 'Yes, and each person gets a role. Some approve, some only watch and comment, and only the people you choose see the invoices. Sign-in is by invitation.' },
  ] },
  { name: 'Rights and permissions', list: [
    { q: 'What can we do with the content?', home: true, a: 'Post it, put it on your website, run it as an ad: every finished reel, carousel and photograph, at no extra fee.' },
    { q: 'Can we have the raw footage?', a: 'No. Raw footage stays with us and is never sold. You receive the finished work, in the formats we agreed.' },
    { q: 'What about the people who appear?', a: 'Nobody is filmed without saying yes: not your team, not your customers, not someone passing by. If a model or a creator takes part, we agree how their image can be used before the shoot.' },
    { q: 'Do we need a permit to film?', a: 'It depends on the place. We check while we’re planning, tell you who has to agree and what it costs, and only fix the date once it’s settled.' },
    { q: 'Can we use a trending song?', a: 'On an ordinary post, it depends on your account. In an ad, usually not: most songs in Instagram’s library aren’t cleared for advertising. For anything you plan to promote, we choose music that is.' },
    { q: 'Will you show our content as your work?', a: 'We’d like to, once it’s out. If you’d rather we didn’t, or want us to wait, tell us and it stays between us.' },
  ] },
  { name: 'Payment', list: [
    { q: 'What does it cost?', a: 'The Test is {test} DT, once. Presence is {presence} DT a month, Growth {growth} DT. Campaigns, brand identities and websites are quoted, and you see the full price before anything starts.' },
    { q: 'How do we pay?', home: true, a: 'Half to book the shoot, half on delivery, by bank transfer. Your invoices are in your portal, each with its due date.' },
    { q: 'What isn’t included?', a: 'Models, props and sets, a rented place, and the budget for your ads. If an idea needs one of them, you see the price while it’s still an idea.' },
  ] },
  { name: 'Results and ads', list: [
    { q: 'Will it bring us customers?', home: true, a: 'We don’t promise a number. We agree on one goal before we start, then look together at what happened: who stayed, who shared, who wrote to you. The next month starts from there.' },
    { q: 'Why two hooks a reel on monthly plans?', a: 'The first two seconds decide whether people keep watching. Two openings let us see which one holds them, and the next month starts from the winner.' },
    { q: 'Do you buy the ads too?', a: 'We make the ads and their variations. Your team or agency buys the media, and we work with them on what to cut next.' },
  ] },
];
export const all = groups.flatMap((g) => g.list);
