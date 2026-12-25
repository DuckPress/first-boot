// Run with: npm test. To save time, run node test.js 1/4, 2/4, 3/4 and 4/4 side by side: together they check everything.
// A robot player finishes hundreds of random jobs using only the moves the 3D view offers.
import assert from 'node:assert';
import { PARTS, TOOLS } from './src/parts.js';
import * as R from './src/rules.js';
import { THEMES, styleScore, lighting } from './src/style.js';

const seeded = (n) => () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 2 ** 32; };
const rng = seeded(7);

function robot(state, job) {
  const { pc } = job;
  const go = (mode, held, want) => {
    const t = R.targets(pc, mode, held).find(want);
    assert(t, `robot is stuck: ${job.type}, ${mode}`);
    return R.act(state, pc, t, held);
  };
  const all = (mode, kind) => { while (R.targets(pc, mode).some((t) => t.kind === kind)) go(mode, null, (t) => t.kind === kind); };
  const take = (slot) => {
    const above = R.SLOT_IDS.filter((s) => R.SLOTS[s].needs === slot && pc.parts[s]).flatMap(take);
    let item = null;
    while (!item) item = go('remove', null, (t) => t.slot === slot);
    return [{ slot, item }, ...above];
  };
  const fit = (slot, item) => {
    if (slot === 'cooler' && !pc.paste) go('install', 'paste', (t) => t.kind === 'paste');
    // Like a person would, hang a radiator where nothing else still has to go.
    const later = (s) => pc.parts[s]?.id || (s in job.plan ? job.plan[s] : job.before[s]);
    const front = PARTS[item.id].rad && (later('fan3') || PARTS[later('ram1')]?.tall > 50);
    go('install', item, (t) => t.kind === 'slot' && t.slot === slot && (!front || t.i === 1));
  };
  while (pc.panel.on) go('remove', null, (t) => t.slot === 'panel');
  all('clean', 'drain');
  all('clean', 'dust');
  for (const s of R.SLOT_IDS) if (job.plan[s] === null && pc.parts[s]) take(s);
  // Follow the plan stored with the job, in one order with one delivery fee.
  const wanted = R.SLOT_IDS.filter((s) => job.plan[s] && (pc.parts[s]?.id !== job.plan[s] || pc.parts[s].broken));
  for (const s of R.SLOT_IDS) if (pc.parts[s]?.broken && !wanted.includes(s)) wanted.push(s);
  if (wanted.length) {
    const ids = Object.fromEntries(wanted.map((s) => [s, job.plan[s] || pc.parts[s].id]));
    assert.equal(R.buy(state, Object.values(ids), 'fast'), '');
    const out = {};
    for (const s of wanted) if (pc.parts[s]) for (const u of take(s)) out[u.slot] = u.item;
    for (const s of R.SLOT_IDS) {
      if (ids[s]) fit(s, state.items.find((i) => i.id === ids[s] && !i.used && !i.broken));
      else if (out[s]) fit(s, out[s]);
    }
  }
  if (!pc.paste || pc.parts.cooler.at === 'low') { const [c] = take('cooler'); fit('cooler', c.item); }
  all('cable', 'cable');
  while (R.targets(pc, 'cable').some((t) => t.kind === 'tie')) go('cable', null, (t) => t.kind === 'tie');
  all('install', 'screw');
  while (R.canFill(pc)) go('install', { coolant: 'cyan' }, (t) => t.kind === 'fill');
  Object.assign(pc.glow, job.glow, { fault: '' });
  pc.virus = false; // the scan on the test screen
  const result = R.pressPower(pc);
  assert(result.ok, `${job.type}: ${result.text}`);
  pc.score = R.benchmark(pc);
  go('install', 'panel', (t) => t.slot === 'panel');
  all('install', 'screw');
  if (job.goals.loop) R.endDay(state, rng); // the overnight leak test
  const undone = R.checklist(job).filter((c) => !c.ok);
  assert(!undone.length, `${job.type}: ${undone.map((c) => c.text)} ${JSON.stringify([job.goals, job.plan, job.before])} ${R.temperature(pc)}`);
}

const lights = new Set();
const stateAt = (xp, more) => ({ ...R.newGame(rng), xp, cash: 9000, inbox: [], ...more });
const [share, shares] = (process.argv[2] || '1/1').split('/').map(Number);
for (const xp of [0, 80, 220, 420, 700, 1050, 1500, 2100, 2900, 3900].filter((_, i) => i % shares === share - 1)) {
  for (const type of R.JOB_TYPES) {
    let profit = 0; let same = 0;
    const runs = 50;
    for (let i = 0; i < runs; i++) {
      const state = stateAt(xp, { cash: 12000, tools: i % 2 ? Object.keys(TOOLS) : [] });
      const job = R.makeJob(state, type, rng);
      if (job.type === type) same++;
      const start = R.boot(job.pc);
      if (job.type === 'diagnose') lights.add(start.light);
      if (job.type !== 'build') assert.equal(start.ok, !['diagnose', 'replace', 'double', 'loopfix'].includes(job.type), job.type);
      assert(!/[{}]|undefined|null/.test(job.subject + job.text), `unfinished email: ${job.text}`);
      if (start.ok) R.pressPower(job.pc);
      assert(R.checklist(job).some((c) => c.must && !c.ok), `${job.type} arrives already finished`);
      job.pc.verified = false;
      state.inbox.push(job);
      const before = state.cash;
      assert.equal(R.accept(state, job.id), '');
      robot(state, job);
      const done = R.finish(state, job);
      assert.equal(done.stars, 5);
      profit += (state.cash - before) / runs;
    }
    assert(profit > 0, `${type} loses money at ${xp} xp`);
    if (xp === 2900) { console.log(`${type}: average profit $${Math.round(profit)}`); assert(same > runs * 0.6, `${type} hardly ever appears`); }
  }
}
assert.deepEqual([...lights].sort(), ['all', 'boot', 'cpu', 'dram', 'heat', 'none', 'vga'], 'a diagnose symptom never appears');

if (share !== shares) { console.log(`Jobs ${share}/${shares} passed`); process.exit(); }

// Used PCs pay off on average, even when every fault is fixed with a new part.
{
  let profit = 0; let losses = 0;
  for (let i = 0; i < 400; i++) {
    const state = stateAt(700);
    state.market = [R.makeListing(state, rng)];
    const before = state.cash;
    assert.equal(R.buyUsed(state, state.market[0].id), '');
    robot(state, state.jobs[0]);
    R.finish(state, state.jobs[0]);
    const gain = state.cash - before;
    profit += gain / 400; if (gain < 0) losses++;
  }
  console.log(`used PC: average profit $${Math.round(profit)}, ${losses / 4}% lose money`);
  assert(profit > 20 && losses > 20, 'the used market is not a gamble worth taking');
}

// Shortcuts and dead ends.
{
  const state = R.newGame(rng);
  const job = state.inbox[0];
  R.accept(state, job.id);
  assert.equal(R.finish(state, job), null, 'an unfinished job was accepted');
  assert.deepEqual(R.targets(job.pc, 'install', { id: 'pika60' }), [], 'can work through a closed panel');
  job.pc.panel.on = false;
  assert(!R.targets(job.pc, 'remove').some((t) => ['cpu', 'board', 'case'].includes(t.slot)), 'can pull a part from under another');
  job.before.gpu = 'tiger90';
  assert(R.checklist(job).some((c) => c.must && !c.ok && c.text.includes('weaker')), 'a downgrade was not noticed');
  assert.deepEqual(JSON.parse(JSON.stringify(state)), state, 'a save file would lose something');
  const cash = state.cash; const owed = R.missingParts(job);
  assert(owed > 0);
  R.giveUp(state, job);
  assert.deepEqual([state.jobs.length, state.cash, state.bench], [0, cash - job.deposit - owed, null]);
}

// Giving up: an untouched PC costs nothing extra, a stripped one costs more than its parts will sell for.
for (const type of ['virus', 'replace', 'diagnose', 'double']) {
  for (let i = 0; i < 40; i++) {
    const state = stateAt(3900); const job = R.makeJob(state, type, rng);
    state.inbox.push(job); R.accept(state, job.id);
    assert.equal(R.missingParts(job), 0, `${job.type}: charged for a PC nobody touched`);
    job.pc.panel = { on: false, screws: [false, false] };
    const cash = state.cash;
    for (let t; (t = R.targets(job.pc, 'remove')[0]);) R.act(state, job.pc, t);
    R.giveUp(state, job);
    while (state.items.length) R.sell(state, state.items[0]);
    assert(state.cash < cash, `stripping a ${job.type} PC pays`);
  }
}
{ // Upgrades are never held against the player, and swapping sticks between slots is not theft.
  const job = R.makeJob(stateAt(0), 'virus', rng); const { parts } = job.pc;
  parts.gpu = { ...parts.gpu, id: 'tiger95' }; parts.ram2 = parts.ram1; delete parts.ram1; job.before = { ...job.before, ram2: undefined };
  assert.equal(R.missingParts(job), 0);
  parts.gpu.broken = true; assert.equal(R.missingParts(job), PARTS[job.before.gpu].price, 'a dead card passed for a good one');
}

// The shop filter only offers strips the board has a plug for.
{
  const pc = (board, hub) => R.withParts(R.randomPc(1, rng), { board, cpu: 'ember3', ram1: 'swift16', ram2: null, fan2: null, fan3: null, hub });
  assert.deepEqual(['dots', 'glowline'].map((id) => R.suits(pc('moss', null), id)), [false, false]);
  assert.deepEqual(['dots', 'glowline'].map((id) => R.suits(pc('moss', 'hub'), id)), [false, true]);
  assert.deepEqual(['dots', 'glowline'].map((id) => R.suits(pc('slate', null), id)), [true, false]);
  assert.equal(R.suits(R.emptyPc(), 'glowline'), true, 'an empty PC rules nothing out');
}

// Rush jobs: in time pays extra, late loses the extra and a star, too late to accept is refused.
{
  const rushed = (time) => {
    const state = stateAt(100, { time: 600 });
    let job; do job = R.makeJob(state, 'virus', rng, true); while (!job.rush);
    state.inbox.push(job); R.accept(state, job.id); robot(state, job);
    state.time = time;
    return [R.finish(state, job), job];
  };
  const [good, a] = rushed(660); assert.deepEqual([good.stars, good.extra], [5, a.rush.extra]);
  const [bad] = rushed(17 * 60); assert.deepEqual([bad.stars, bad.extra, bad.missed], [4, 0, true]);
  const state = stateAt(100, { time: 17 * 60 }); let job; do job = R.makeJob(state, 'virus', rng, true); while (!job.rush);
  state.inbox.push(job); assert.notEqual(R.accept(state, job.id), '');
}

// Regulars remember, and leave after two bad visits.
{
  const state = stateAt(700);
  const from = (name) => { for (let i = 0; i < 3000; i++) { const j = R.makeJob(state, 'virus', rng); if (j.name === name) return j; } return null; };
  state.regulars['Mrs Okafor'] = { last: 5, bad: 0 }; assert(from('Mrs Okafor').text.includes('choir'));
  state.regulars['Mrs Okafor'] = { last: 2, bad: 1 }; assert(from('Mrs Okafor').text.includes('nephew'));
  state.regulars['Mrs Okafor'] = { last: 1, bad: 2 }; assert.equal(from('Mrs Okafor'), null);
}

// Old saves carry over.
{
  const old = { v: 1, day: 9, cash: 812, xp: 430, ratings: [5, 4], inbox: [], jobs: [{}], items: [{ id: 'ember', broken: false, used: true }], orders: ['pika60'], tools: ['quick'], bench: 3, nextId: 20 };
  const state = R.upgradeSave(old, rng);
  assert.deepEqual([state.v, state.day, state.cash, state.xp, state.jobs.length, state.inbox.length, state.tools[0]], [2, 9, 812, 430, 0, 3, 'quick']);
  const older = JSON.parse(JSON.stringify(state)); for (const j of older.inbox) for (const k of ['glow', 'coolant', 'tidy']) delete j.pc[k];
  assert.equal(R.upgradeSave(older).inbox[0].pc.coolant.level, 0, 'a shop from before water loops cannot be opened');
  assert.equal(R.upgradeSave(state), state); assert.equal(R.upgradeSave(null), null); assert.equal(R.upgradeSave({ v: 99 }), null);
}

// Space rules: tall memory, radiators and fans argue over the same places.
{
  const base = R.randomPc(1, rng); const build = (plan) => R.withParts(base, { case: 'gust', board: 'basalt', cpu: 'volt5', ram1: 'flux16', ram2: null, gpu: 'lynx70', psu: 'brick750', fan1: null, fan2: null, fan3: null, strip1: null, ...plan });
  assert.equal(build({ cooler: 'drift360' }).parts.cooler.at, 'top');
  assert.equal(build({ cooler: 'drift360', fan3: 'whiff' }).parts.cooler.at, 'front');
  assert.equal(build({ cooler: 'drift360', fan3: 'whiff', fan1: 'whiff' }), null, 'a radiator went through a fan');
  assert.equal(build({ cooler: 'drift360', ram1: 'flux64' }).parts.cooler.at, 'front', 'tall memory under a top radiator');
  assert.equal(build({ cooler: 'drift360', ram2: 'flux64' }).parts.cooler.at, 'front', 'tall memory in the right slot was missed');
  assert.equal(build({ cooler: 'frost', ram2: 'flux64' }), null, 'tall memory in the right slot was missed');
  assert.equal(build({ cooler: 'drift360', ram1: 'flux64', gpu: 'tiger95' }), null, 'a long card behind a front radiator');
  assert.equal(build({ cooler: 'drift360', case: 'crate' }), null);
  assert(build({ cooler: 'frost' }), 'the tallest cooler fits nothing');
  assert.equal(build({ cooler: 'frost', ram1: 'flux64' }), null, 'a fan pushed up by tall memory');
  assert.equal(build({ gpu: 'lynx80w', cooler: 'tower' }), null, 'a water card without water');
  assert(build({ gpu: 'lynx80w', cooler: 'tidepool' }));
}

// Lights: the two kinds of plug never mix, and too many lights are noticed.
{
  const base = R.randomPc(1, rng); const build = (plan) => R.withParts(base, { case: 'gust', board: 'slate', cpu: 'ember3', ram1: 'swift16', ram2: null, gpu: 'pika60', psu: 'brick750', cooler: 'tower', fan1: null, fan2: null, fan3: null, ...plan });
  assert.equal(lighting(build({ strip1: 'dots' })).lit.length, 1);
  assert.equal(lighting(build({ strip1: 'glowline' })).lit.length, 0, 'a 5 V strip ran from a 12 V plug');
  assert.equal(lighting(build({ strip1: 'glowline', hub: 'hub' })).lit.length, 1);
  const prisms = { case: 'gust', board: 'slatepro', fan1: 'prism', fan2: 'prism', fan3: 'prism' };
  assert.equal(lighting(build(prisms)).over, true);
  assert.equal(lighting(build({ ...prisms, hub: 'hub' })).over, false);
}

// Style: every theme can be met by late game, a good build beats a random one, and the score stays within its limits.
for (const theme of Object.keys(THEMES)) {
  let best = 0; let made = 0; let plain = 0;
  for (let i = 0; i < 60; i++) {
    const pc = R.randomPc(9, rng);
    plain += styleScore(pc, { theme }, true).total / 60;
    const look = R.restyle(pc, theme, 9, rng);
    if (!look) continue;
    assert(look.score >= 0 && look.score <= 100);
    best = Math.max(best, look.score); if (look.score >= 65) made++;
  }
  console.log(`${THEMES[theme].name}: ordinary PCs average ${Math.round(plain)}, best makeover ${best}, ${made} of 60 good enough to sell`);
  assert(best >= 75 && made > 5 && plain < 65, `${theme} is too hard or too easy`);
}

// A loop with a loose ring does not survive the night.
{
  const state = stateAt(2900); const job = R.makeJob(state, 'loop', rng);
  assert.equal(job.type, 'loop');
  state.inbox.push(job); R.accept(state, job.id); robot(state, job);
  assert.equal(job.pc.coolant.tested, true);
  job.pc.parts.cooler.screws[5] = false; job.pc.coolant.tested = false;
  assert.equal(R.boot(job.pc).light, 'leak');
  assert.equal(R.endDay(state, rng).puddles, 1);
  assert.deepEqual([job.pc.coolant.level, job.pc.coolant.tested], [0, false]);
}

// A part that has left the game takes its PC with it, and nothing else.
{
  const state = stateAt(700); R.endDay(state, rng); R.endDay(state, rng);
  const [first] = state.inbox; R.accept(state, state.inbox[1].id); const safe = state.inbox.length - 1;
  first.pc.parts.gpu = { id: 'gone', screws: [] }; state.jobs[0].pc.parts.cpu.id = 'gone';
  state.items.push({ id: 'gone' }, { id: 'pika60', used: true }); state.orders.push('gone', 'puck');
  const open = R.upgradeSave(JSON.parse(JSON.stringify(state)), rng);
  assert.deepEqual([open.inbox.length, open.jobs.length, open.bench, open.items.length, open.orders], [safe, 0, null, 1, ['puck']]);
}

// Work can always be found without spending money.
for (const xp of [0, 700, 3900]) {
  const state = stateAt(xp);
  for (let d = 0; d < 150; d++) {
    R.endDay(state, rng);
    assert(state.inbox.some((j) => !j.rush && (j.type === 'virus' || j.type === 'dust')), 'a day with no free job');
    assert(state.inbox.length <= 8 && state.market.length <= 2 && state.time === R.OPEN);
  }
}
console.log(`${Object.keys(PARTS).length} parts, ${R.JOB_TYPES.length + 1} kinds of job. All checks passed`);
