// Run with: npm test. To save time, run node test.js 1/4, 2/4, 3/4 and 4/4 side by side: together they check everything.
// A robot player finishes hundreds of random jobs using only the moves the 3D view offers.
import assert from 'node:assert';
import { PARTS } from './src/parts.js';
import { TREE, BRANCHES } from './src/tree.js';
import { FITTINGS, LOOKS, PLACES } from './src/fittings.js';
import * as R from './src/rules.js';
import { THEMES, styleScore, lighting } from './src/style.js';
import { RANKS, GOALS, FINALE } from './src/goals.js';

const seeded = (n) => () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 2 ** 32; };
const rng = seeded(7);

function robot(state, job) {
  const { pc } = job;
  const out = {}; // parts that are waiting to go back in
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
    const later = (s) => pc.parts[s]?.id || out[s]?.id || (s in job.plan ? job.plan[s] : job.before[s]);
    const front = PARTS[item.id].rad && (later('fan3') || PARTS[later('ram1')]?.tall > 50 || PARTS[later('ram2')]?.tall > 50);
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
      const state = stateAt(xp, { cash: 12000, tools: i % 2 ? Object.keys(TREE) : [] });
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

// Used PCs pay off on average, even when every fault is fixed with a new part. Skills help, but it stays a gamble.
for (const tools of [[], Object.keys(TREE)]) {
  let profit = 0; let losses = 0;
  for (let i = 0; i < 400; i++) {
    const state = stateAt(700, { tools });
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

// Taking only the broken part and giving up does not pay either, and costs the same as a good one, so it gives nothing away.
{
  const state = stateAt(3900, { tools: ['salvage'] }); let job; do job = R.makeJob(state, 'replace', rng); while (!job.pc.parts.gpu.broken);
  state.inbox.push(job); R.accept(state, job.id); const { cash } = state;
  job.pc.panel = { on: false, screws: [false, false] }; job.pc.parts.gpu.screws = [false];
  R.act(state, job.pc, R.targets(job.pc, 'remove').find((t) => t.slot === 'gpu' && t.kind === 'part'));
  assert.equal(R.missingParts(job), PARTS[job.before.gpu].price);
  R.giveUp(state, job); R.sell(state, state.items[0]);
  assert(state.cash < cash - job.deposit, 'broken parts can be stolen');
}

// The upgrade tree: it hangs together, points add up, and the order is enforced.
{
  for (const [id, u] of Object.entries(TREE)) {
    assert(BRANCHES[u.branch] && u.name && u.text, id);
    let up = u; for (let n = 0; up.needs; n++) { assert(n < 10, `${id} needs itself`); assert.equal(TREE[up.needs]?.branch, u.branch, `${id} hangs from nothing`); up = TREE[up.needs]; }
    assert(!u.price || (u.level >= 2 && u.level <= 10), id);
  }
  const skills = Object.keys(TREE).filter((id) => !TREE[id].price);
  assert.equal(R.skillPoints(stateAt(0)), 0); assert.equal(R.skillPoints(stateAt(80)), 1); assert.equal(R.skillPoints(stateAt(3900)), 9);
  assert(skills.length > 9, 'the last level pays for every skill, so there is nothing to choose');
  const state = stateAt(80, { cash: 1000 });
  assert.equal(R.upgrade(state, 'tester'), 'Needs Good ear'); assert.equal(R.upgrade(state, 'ear'), ''); assert.equal(R.skillPoints(state), 0);
  assert.notEqual(R.upgrade(state, 'ear'), ''); assert.equal(R.upgrade(state, 'charm'), 'Needs a skill point'); assert.equal(R.upgrade(state, 'tester'), 'Needs level 3');
  assert.equal(R.upgrade(state, 'quick'), ''); assert.deepEqual([state.cash, state.tools], [800, ['ear', 'quick']]);
  state.cash = 10; state.xp = 3900; assert.equal(R.upgrade(state, 'tester'), 'You cannot afford that yet');
  // Everything can be had in the end, in some order.
  const rich = stateAt(9000, { cash: 1e5 }); for (let n = 0; n < 10; n++) for (const id of Object.keys(TREE)) R.upgrade(rich, id);
  assert.equal(rich.tools.length, Object.keys(TREE).length);
}

// Every skill changes something.
{
  const [plain, full] = [[], Object.keys(TREE)].map((tools) => stateAt(3900, { tools }));
  const used = { id: 'tiger90', used: true };
  assert(R.sellPrice(full, used) > R.sellPrice(plain, used)); assert(R.partPrice(full, 'tiger90') < R.partPrice(plain, 'tiger90'));
  assert.deepEqual([R.deliveryPrice(full, 'slow'), R.deliveryPrice(full, 'fast'), R.deliveryPrice(plain, 'slow'), R.deliveryPrice(plain, 'fast')], [0, 20, 10, 40]);
  assert(R.sellPrice(full, { id: 'tiger90' }) < R.partPrice(full, 'tiger90'), 'buying and selling back makes money');
  const pc = R.randomPc(9, rng); assert(R.resale(full, pc) > R.resale(plain, pc)); assert.equal(R.faultCount(pc), 0);
  delete pc.cables.main; pc.parts.gpu.broken = true; pc.paste = false; assert.equal(R.faultCount(pc), 3); assert.equal(R.faultCount(R.emptyPc()), 7);
  const pay = {}; for (const [k, state] of Object.entries({ plain, full })) {
    const job = R.makeJob(state, 'virus', seeded(5)); state.inbox.push(job); R.accept(state, job.id); assert.equal(job.due - state.day, k === 'full' ? 3 : 2);
    robot(state, job); pay[k] = R.finish(state, job).tip;
  }
  assert(pay.full > pay.plain);
  const mail = (state) => { let n = 0; for (let d = 0; d < 60; d++) { state.inbox = []; n += R.endDay(state, rng).mail; } return n / 60; };
  assert(mail(full) > mail(plain) + 0.6, 'word does not get round');
  const wired = R.randomPc(1, rng); wired.panel.on = false; wired.cables = {}; wired.tidy = false; R.act(full, wired, R.targets(wired, 'cable')[0]);
  assert(wired.tidy && R.allPlugged(wired), 'neat by nature is not neat');
}

// Nobody waits for ever: five days late, the PC is collected, and the deposit goes back with the price of anything missing.
{
  const state = stateAt(3900, { cash: 1000 }); const job = R.makeJob(state, 'ram', rng); state.inbox.push(job); R.accept(state, job.id);
  assert(job.deposit > 0); delete job.pc.parts.ram1; const owed = R.missingParts(job); assert(owed > 0);
  while (state.day < job.due + R.COLLECT_AFTER - 1) assert.deepEqual(R.endDay(state, rng).collected, [], 'collected too soon');
  assert.equal(state.jobs.length, 1); const { cash } = state; const news = R.endDay(state, rng);
  assert.deepEqual(news.collected, [{ name: job.name, cost: job.deposit + owed }]); assert.equal(news.earned, -job.deposit - owed);
  assert.deepEqual([state.jobs.length, state.bench, state.ratings.at(-1), state.cash], [0, null, 1, cash - job.deposit - owed - news.bill]);
  state.cash = 1e5; state.market = [R.makeListing(state, rng)]; R.buyUsed(state, state.market[0].id); for (let d = 0; d < 20; d++) R.endDay(state, rng);
  assert.equal(state.jobs.length, 1, 'somebody collected a PC that is yours');
}

// A radiator hangs too low only where that can be seen.
for (let i = 0, low = 0; i < 6000; i++) {
  const { pc } = R.makeListing(stateAt(3900), rng); if (pc.parts.cooler.at !== 'low') continue;
  low++; assert.notEqual(PARTS[pc.parts.cooler.id].rad, 360); if (low > 5) break;
}

// Doing up the shop.
{
  for (const [id, f] of Object.entries(FITTINGS)) { assert(f.name && f.appeal >= 0 && (LOOKS[f.kind] || f.text), id); assert(f.price ? f.level >= 1 && f.level <= 10 : f.appeal === 0, id); }
  const state = stateAt(0, { cash: 1000 }); assert.equal(R.appeal(state), 0);
  assert.equal(R.fitOut(state, 'oak'), 'Needs level 5'); assert.equal(R.fitOut(state, 'cream'), ''); assert.deepEqual([state.cash, state.fit.paint, R.appeal(state)], [850, 'cream', 1]);
  assert.equal(R.fitOut(state, 'teal'), ''); assert.equal(R.fitOut(state, 'cream'), ''); assert.deepEqual([state.cash, R.appeal(state)], [850, 1], 'changing back costs money or appeal');
  state.xp = 3900; assert.equal(R.fitOut(state, 'oak'), 'You cannot afford that yet'); state.cash = 1e5;
  const places = R.maxJobs(state); for (const id of Object.keys(FITTINGS)) assert.equal(R.fitOut(state, id), ''); assert.equal(R.maxJobs(state), places + 1);
  const pay = (s) => { const j = R.makeJob(s, 'virus', seeded(3)); return j.pay - j.deposit; }; assert(pay(state) > pay(stateAt(3900)), 'appeal does not pay');
  // The window takes only finished PCs of your own, up to its limit, and each can be sold later for the usual price.
  for (let n = 0; n < PLACES + 1; n++) {
    state.market = [R.makeListing(state, rng)]; R.buyUsed(state, state.market[0].id); const own = state.jobs.at(-1);
    assert.equal(R.putInWindow(state, own), false, 'a broken PC went on show'); robot(state, own); assert.equal(R.putInWindow(state, own), n < PLACES);
  }
  assert.deepEqual([state.display.length, state.jobs.length], [PLACES, 1]);
  const again = R.upgradeSave(JSON.parse(JSON.stringify(state)), rng); assert.deepEqual([again.display.length, R.appeal(again)], [PLACES, R.appeal(state)]);
  const { cash, xp } = state; const worth = R.resale(state, state.display[0].pc); const sold = R.sellFromWindow(state, 0);
  assert.deepEqual([sold.pay, state.cash, state.xp, state.display.length], [worth, cash + worth, xp + 60, PLACES - 1]);
  const virus = R.makeJob(state, 'virus', rng); state.inbox.push(virus); state.jobs = []; R.accept(state, virus.id); robot(state, virus); assert.equal(R.putInWindow(state, virus), false, "a customer's PC went on show");
  // Shops from before this could be bought, and shops with something that has since gone, still open.
  const old = JSON.parse(JSON.stringify(stateAt(100))); delete old.fit; delete old.display; assert.equal(R.upgradeSave(old).fit.paint, 'teal');
  const gone = JSON.parse(JSON.stringify(stateAt(100))); gone.fit = { owned: ['gone', 'cream'], paint: 'gone', floor: 'boards', lamps: 'shades' }; assert.deepEqual(R.upgradeSave(gone).fit, { owned: ['cream'], paint: 'teal', floor: 'boards', lamps: 'shades', sleeves: 'rolled' });
}
{ const wet = Array.from({ length: 400 }, (_, d) => R.raining(d + 1)).filter(Boolean).length; assert(wet > 60 && wet < 140 && !R.raining(1)); }

// The counter: people come in through the day, wait a while, and come back for what they brought.
{
  const state = R.newGame(rng); assert(state.callers.length >= 1);
  const [first] = state.callers; assert(first.job.inPerson && first.at > R.OPEN && first.at < R.CLOSE - R.PATIENCE);
  assert.deepEqual(R.atCounter(state), {}); state.time = first.at;
  assert.equal(R.atCounter(state).came, true); assert.equal(R.atCounter(state).came, undefined, 'came in twice'); assert.equal(R.atCounter(state).caller, first);
  assert.equal(R.takeCaller(state), ''); assert(state.jobs.includes(first.job) && !state.callers.includes(first));
  robot(state, first.job); const { cash, xp } = state; const total = state.cash; const sent = R.finish(state, first.job);
  assert.deepEqual([sent.waiting, state.jobs.length, state.cash, state.xp, state.pickups.length], [true, 0, cash, xp, 1], 'paid before the customer came back');
  assert.equal(R.upgradeSave(JSON.parse(JSON.stringify(state))).pickups.length, 1);
  state.callers = []; assert.deepEqual(R.atCounter(state), {}); state.time += 5; const { pickup } = R.atCounter(state); const d = R.handOver(state, pickup);
  assert.deepEqual([d.stars, state.cash - total, state.xp - xp, state.tally.counter, state.pickups.length, state.rep], [5, d.due, d.xp, 1, 0, 2]);
  // Nobody loses money by going home before the customer is back.
  const job = R.makeJob(state, 'virus', rng, false, true); state.inbox.push(job); R.accept(state, job.id); robot(state, job); R.finish(state, job);
  const before = state.cash; const news = R.endDay(state, rng); assert.equal(news.handed.length, 1); assert.equal(news.earned, state.cash + news.bill - 300); assert(state.cash > before);
  // Kept waiting, a caller leaves and says so. In relaxed mode, or when the shelf is full, nobody storms off or gets lost.
  state.rep = 5; const [c] = state.callers; state.time = c.at; R.atCounter(state); state.time = c.at + R.PATIENCE; assert.equal(R.atCounter(state).left, c.job.name); assert.equal(state.rep, 4);
  const calm = R.newGame(rng, true); calm.time = calm.callers[0].at; R.atCounter(calm); calm.time += 5000; assert(R.atCounter(calm).caller);
  while (calm.jobs.length < R.maxJobs(calm)) { const j = R.makeJob(calm, 'dust', rng); calm.inbox.push(j); R.accept(calm, j.id); }
  const n = calm.inbox.length; assert.notEqual(R.takeCaller(calm), ''); assert.deepEqual([calm.inbox.length, !!R.atCounter(calm).caller], [n, true]);
  for (let d2 = 0; d2 < 200; d2++) { const s = stateAt(3900, { rep: 100, finale: 3 }); R.endDay(s, rng); assert(s.callers.length <= 3); for (const x of s.callers) assert(x.job.type !== 'build' && (!x.job.rush || x.job.rush.by > x.at) && !/regards|Kisses/.test(x.job.text)); }
}

// Reputation, goals, and a shop from before they existed.
{
  for (const [id, g] of Object.entries(GOALS)) { assert(g.name && g.text && g.cash > 0 && g.of > 0, id); assert.equal(typeof g.now(stateAt(0)), 'number', id); assert(g.now(stateAt(0)) < g.of, `${id} is won before the start`); }
  const state = stateAt(3900, { cash: 0 }); const dull = R.appeal(state);
  state.tally.served = 1; assert.deepEqual(R.award(state), ['first']); assert.deepEqual([state.cash, state.rep], [50, 3]); assert.deepEqual(R.award(state), [], 'paid twice');
  state.rep = RANKS.at(-1).at; assert.equal(R.rankOf(state), RANKS.length - 1); assert.equal(R.appeal(state), dull + RANKS.length - 1);
  const old = JSON.parse(JSON.stringify(stateAt(700, { ratings: [5, 5, 4, 1, 5] }))); for (const k of ['callers', 'pickups', 'goals', 'finale', 'rep', 'tally']) delete old[k];
  const open = R.upgradeSave(old); assert.deepEqual([open.rep, open.tally.served, open.callers, open.finale], [3, 5, [], 0]);
  const job = R.makeJob(open, 'virus', rng); open.inbox.push(job); R.accept(open, job.id); R.giveUp(open, job); assert.equal(open.rep, 0);
}

// The last order: only for the best shop in the city, one part after another, always possible, and only once.
for (let run = 0; run < 25; run++) {
  const state = stateAt(3900, { cash: 20000, rep: RANKS.at(-1).at - 1 }); const his = () => state.callers.find((c) => c.job.finale);
  R.endDay(state, rng); assert(!his(), 'R. came too soon'); state.rep = RANKS.at(-1).at;
  for (let n = 1; n <= FINALE.length; n++) {
    R.endDay(state, rng); assert.equal(his()?.job.finale, n); R.endDay(state, rng); assert.equal(his().job.finale, n, 'R. gave up');
    state.time = his().at; const { caller } = R.atCounter(state); assert.equal(caller.job.name, 'R.'); state.time += 400; assert.equal(R.atCounter(state).caller, caller, 'R. left');
    assert.equal(R.takeCaller(state), ''); if (n > 1) state.rep = 0; R.endDay(state, rng); assert(!his(), 'R. came twice at once');
    robot(state, caller.job); R.finish(state, caller.job); state.callers = []; state.time += 5; const d = R.handOver(state, R.atCounter(state).pickup); assert.deepEqual([d.finale, state.finale], [n, n]);
  }
  assert(PARTS[state.keepsake].type === 'case'); R.endDay(state, rng); assert(!his(), 'R. came back after the end');
}

// The bank: whatever happens in a shop, the entries add up to the change in cash.
{
  const state = R.newGame(rng); let start = state.cash; const sum = () => state.ledger.reduce((n, l) => n + l.amount, 0); state.xp = 3900;
  for (let d = 0; d < 25; d++) {
    for (const j of [...state.inbox]) if (state.jobs.length < R.maxJobs(state) && j.type !== 'loop' && !R.accept(state, j.id)) { const was = state.cash; if (d % 5 === 4) R.giveUp(state, j); else { state.cash += 5000; start += 5000; robot(state, j); R.finish(state, j); } assert(Number.isFinite(was)); }
    if (state.market[0] && state.cash > state.market[0].price) { R.buyUsed(state, state.market[0].id); const own = state.jobs.find((j) => j.type === 'flip'); if (own) { state.cash += 5000; start += 5000; robot(state, own); R.finish(state, own); } }
    R.award(state); R.upgrade(state, 'quick'); R.fitOut(state, 'cream'); if (state.items.length) R.sell(state, state.items[0]);
    assert.equal(state.ledger.length < 200 ? start + sum() : state.cash, state.cash, 'money moved without the bank knowing'); if (state.ledger.length >= 200) break;
    R.endDay(state, rng);
  }
  assert(state.ledger.every((l) => l.amount && l.text && !/undefined|NaN/.test(l.text))); assert(new Set(state.ledger.map((l) => l.kind)).size >= 5);
  assert(state.mails.length <= 30 && ['receipt', 'bank', 'person', 'junk'].every((k) => state.mails.some((m) => m.kind === k)), 'a kind of mail never comes');
  assert(state.reviews.length && state.reviews.every((r) => r.name && r.text && r.stars >= 1 && r.stars <= 5)); assert.equal(new Set([...state.mails, ...state.jobs, ...state.inbox].map((m) => m.id)).size, state.mails.length + state.jobs.length + state.inbox.length, 'two things share an id');
  const older = JSON.parse(JSON.stringify(state)); for (const k of ['ledger', 'mails', 'reviews']) delete older[k]; assert.deepEqual([R.upgradeSave(older).ledger, older.mails, older.reviews], [[], [], []]);
}

// The scanner: everything nasty has to go, and losing something of the customer's costs one star.
{
  const run = (choose, type = 'virus') => {
    const state = stateAt(100); const job = R.makeJob(state, type, rng); state.inbox.push(job); R.accept(state, job.id); job.pc.dust.fill(false);
    const files = R.scanFiles(job.pc, rng); assert.deepEqual([files.length, files.filter((f) => f.own).length], [8, 3]); assert.equal(R.scanFiles(job.pc, rng), files, 'the files changed between scans');
    const out = R.cleanUp(job, files.map((f, i) => (choose(f) ? i : -1)).filter((i) => i >= 0)); return { state, job, out };
  };
  const good = run((f) => !f.own); assert.deepEqual([good.out.left, good.out.lost, good.job.pc.virus], [0, [], false]); robot(good.state, good.job); assert.equal(R.finish(good.state, good.job).stars, 5);
  const bad = run(() => true); assert.equal(bad.out.lost.length, 3); robot(bad.state, bad.job); const d = R.finish(bad.state, bad.job); assert.deepEqual([d.stars, d.lost], [4, 3]);
  const half = run((f) => f.own); assert.equal(half.job.pc.virus, true); assert.equal(half.out.left, 5); assert.equal(R.cleanUp(half.job, half.job.pc.found.map((_, i) => i)).left, 0); assert.equal(half.job.pc.virus, false);
  assert.deepEqual(R.scanFiles(half.job.pc), []);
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
  const state = stateAt(700, { callers: [] });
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
  assert(best >= 75 && made > 5 && plain < 70, `${theme} is too hard or too easy`);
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
