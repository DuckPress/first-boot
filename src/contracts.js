// Big projects. A system integrator equips a whole building, and hands part of the work to a shop people speak well of.
// Plain data; rules.js decides when an offer comes. `popular` is how popular the shop has to be, and `wish` says what goes into
// every PC, by the kind of part. All PCs of one project are the same, and the parts come with them.
export const CONTRACTS = {
  desks: {
    client: 'Halfpenny Systems', name: 'The town hall', level: 5, popular: 50, pcs: 4, days: 10, each: 110, bonus: 450,
    title: 'Forty desks for the town hall', text: 'We are putting a PC on every desk in the town hall. It is forty desks, and we have thirty-six pairs of hands. Would you build the last four? They only need to open letters.',
    wish: { case: (p) => p.price <= 175 && p.size, cpu: (p) => p.graphics && p.price <= 260, gpu: false, cooler: (p) => !p.rad && p.price <= 65, ssd: (p) => p.gb >= 500 && p.gb <= 1000 },
  },
  library: {
    client: 'Long Ladder', name: 'The new library', level: 6, popular: 60, pcs: 6, days: 14, each: 130, bonus: 900,
    title: 'A library full of PCs', text: 'The new library opens soon, with more PCs than books by the look of it. People keep telling us about your shop. Six of them could be yours, if you can keep up.',
    wish: { case: (p) => p.price <= 175, cpu: (p) => p.cores >= 6 && p.price <= 300, gpu: (p) => !p.vram && p.price >= 150 && p.price <= 520, cooler: (p) => !p.rad, ssd: (p) => p.gb >= 1000 && p.gb <= 2000 },
  },
  arena: {
    client: 'Long Ladder', name: 'The games hall', level: 7, popular: 75, pcs: 6, days: 14, each: 190, bonus: 1500,
    title: 'Sixty players, one hall', text: 'Sixty people will play against each other in one hall, and every PC has to be exactly as fast as the next. We have fifty-four. We would like the other six to come from you.',
    wish: { case: (p) => p.look >= 2, cpu: (p) => p.speed >= 200 && p.cores <= 16, gpu: (p) => !p.vram && p.speed >= 170, ram: (p) => p.gb >= 16, ssd: (p) => p.gb >= 1000 && p.gb <= 4000, two: true },
  },
  studio: {
    client: 'Bulkhead & Daughters', name: 'The film studio', level: 8, popular: 85, pcs: 8, days: 20, each: 300, bonus: 3200,
    title: 'Workstations for a film studio', text: 'My daughters say you are the only shop worth asking. A film studio wants a room of workstations that never sleep. Eight are for you. The cards alone cost more than my first van, so please do not drop one.',
    wish: { case: (p) => !p.size && p.look >= 2, cpu: (p) => p.cores >= 12, gpu: (p) => p.vram, ram: (p) => p.gb >= 32, ssd: (p) => p.gb >= 2000 && p.gb <= 8000, two: true },
  },
};
export const OFFER_DAYS = 3; // how long an offer stands
// What people say about the shop, from the least popular to the most.
export const POPULAR = [[0, 'Hardly anybody has heard of you.'], [20, 'Your name comes up now and then.'], [50, 'People send their friends to you.'], [75, 'The whole town talks about your work.'], [90, 'They come from three towns away.']];
// What a client writes at the end of a project: when it was all done in time, and when it was not.
export const CLIENT_WORDS = {
  done: ['Every one of them started the first time. We will call again.', 'On time, tidy, and no surprises. That is all we ever ask for.', 'The building is open, and your PCs are the quiet part of it.'],
  late: 'The day came, and the PCs did not. We had to finish the work ourselves.',
};
