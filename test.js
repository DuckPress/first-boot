// Run with: npm test. To save time, run node test.js 1/4, 2/4, 3/4 and 4/4 side by side: together they check everything.
// A robot player finishes hundreds of random jobs using only the moves the 3D view offers.
import assert from 'node:assert';
import { PARTS } from './src/parts.js';
import { TREE, BRANCHES } from './src/tree.js';
import { FITTINGS, LOOKS } from './src/fittings.js';
import { DAYS, SCHOOL } from './src/days.js';
import * as R from './src/rules.js';
import { sendHome, robot as play } from './robot.js';
import { ROUTED, HOLES, holesOf, routeOf, bestRoute, neatness } from './src/cables.js';
import * as B from './src/bending.js';
import * as KB from './src/keyboards.js';
import * as P from './src/pressing.js';
import { nextMove, pageAbout, pageFor, KINDS, say } from './src/coach.js';
import { THEMES, styleScore, lighting } from './src/style.js';
import { RANKS, GOALS, FINALE } from './src/goals.js';
import { REGULARS, LETTERS, EMAILS } from './src/people.js';
import { TALES } from './src/tales.js';
import { newSong, VOICES } from './src/songs.js';
import * as D from './src/dust.js';
import { bestSpot, costOf, hold } from './src/card.js';

const seeded = (n) => () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 2 ** 32; };
const rng = seeded(7);

const robot = (state, job) => play(state, job, { overnight: () => R.endDay(state, rng) });

const TOP = R.LEVELS.at(-1);
const lights = new Set();
const stateAt = (xp, more) => ({ ...R.newGame(rng), xp, cash: 9000, inbox: [], later: [], spare: [], ...more });
const [share, shares] = (process.argv[2] || '1/1').split('/').map(Number); assert(share >= 1 && share <= shares, 'no such share');
for (const [l, xp] of R.LEVELS.entries()) {
  for (const [t, type] of R.JOB_TYPES.entries()) {
    if ((l * 7 + t) % shares !== share - 1) continue;
    let profit = 0; let same = 0;
    const runs = 50;
    for (let i = 0; i < runs; i++) {
      const state = stateAt(xp, { cash: 12000, tools: i % 2 ? Object.keys(TREE) : [] });
      const job = R.makeJob(state, type, rng);
      if (job.type === type) same++;
      const start = R.boot(job.pc);
      if (job.type === 'diagnose') lights.add(start.light);
      if (!['build', 'blindcard'].includes(job.type)) assert.equal(start.ok, !['diagnose', 'replace', 'double', 'loopfix', 'mend', 'rescue', 'desk', 'keys', 'letters', 'lounge', 'broadcast', 'deskfix', 'blindcard', 'sleeper', 'usedchip', 'melted'].includes(job.type), job.type);
      assert(!/[{}<>"`]|undefined|null/.test(job.subject + job.text), `unfinished email: ${job.text}`);
      if (start.ok) { R.plugAll(job.pc); R.pressPower(job.pc); }
      assert(R.checklist(job).some((c) => c.must && !c.ok), `${job.type} arrives already finished`);
      job.pc.verified = false;
      state.inbox.push(job);
      const before = state.cash;
      assert.equal(R.accept(state, job.id), '');
      robot(state, job);
      const done = sendHome(state, job);
      assert.equal(done.stars, 5);
      profit += (state.cash - before) / runs;
    }
    assert(profit > 0, `${type} loses money at ${xp} xp`);
    if (xp === R.LEVELS[8]) { console.log(`${type}: average profit $${Math.round(profit)}`); assert(same > runs * 0.6 || R.JOBS[type].able?.(9) === false, `${type} hardly ever appears`); }
  }
}
for (let i = 0; i < 600 && lights.size < 7; i++) lights.add(R.boot(R.makeJob(stateAt(R.LEVELS[i % R.LEVELS.length]), 'diagnose', rng).pc).light); // a small share of the levels has not met them all
assert.deepEqual([...lights].sort(), ['all', 'boot', 'cpu', 'dram', 'heat', 'none', 'vga'], 'a diagnose symptom never appears');

if (share !== shares) { console.log(`Jobs ${share}/${shares} passed`); process.exit(); }

// Used PCs pay off on average, even when every fault is fixed with a new part. Skills help, but it stays a gamble.
for (const tools of [[], Object.keys(TREE)]) {
  let profit = 0; let losses = 0;
  for (let i = 0; i < 400; i++) {
    const state = stateAt(R.LEVELS[4], { tools });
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
    const state = stateAt(TOP); const job = R.makeJob(state, type, rng);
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

// Giving up a build hands back every part you bought. In a customer's PC, new parts are lost, and the game can say which.
for (const type of ['build', 'replace']) {
  const state = stateAt(TOP); const job = R.makeJob(state, type, rng); state.inbox.push(job); assert.deepEqual(R.leftInside(job), [], 'an untouched PC holds something of yours'); R.accept(state, job.id); robot(state, job);
  const parts = Object.values(job.pc.parts).map((p) => p.id).sort(); state.items = []; assert.equal(R.leftInside(job).length, type === 'build' ? 0 : 1);
  R.giveUp(state, job); assert.deepEqual(state.items.map((i) => i.id).sort(), type === 'build' ? parts : []); assert(state.items.every((i) => !i.screws && !i.used));
}

// Lights and cable sets belong to the customer too, and taking a dark strip out does not mend it.
{
  const state = stateAt(TOP); let job; do job = R.makeJob(state, 'lights', rng); while (job.type !== 'lights' || job.pc.cables['led-strip2']);
  robot(state, job); assert(R.checklist(job).every((c) => c.ok)); const strip = job.pc.parts.strip2; delete job.pc.parts.strip2;
  assert(R.checklist(job).some((c) => c.must && !c.ok), 'a light strip was stolen'); job.pc.parts.strip3 = strip; job.pc.cables['led-strip3'] = true; assert(R.checklist(job).every((c) => c.ok), 'a strip may be moved');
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
  const state = stateAt(TOP, { tools: ['salvage'] }); let job; do job = R.makeJob(state, 'replace', rng); while (!job.pc.parts.gpu?.broken); // some PCs have no card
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
  assert.equal(R.skillPoints(stateAt(0)), 0); assert.equal(R.skillPoints(stateAt(80)), 1); assert.equal(R.skillPoints(stateAt(TOP)), 9);
  assert(skills.length > 9, 'the last level pays for every skill, so there is nothing to choose');
  const state = stateAt(80, { cash: 1000 });
  assert.equal(R.upgrade(state, 'tester'), 'Needs Good ear'); assert.equal(R.upgrade(state, 'ear'), ''); assert.equal(R.skillPoints(state), 0);
  assert.notEqual(R.upgrade(state, 'ear'), ''); assert.equal(R.upgrade(state, 'charm'), 'Needs a skill point'); assert.equal(R.upgrade(state, 'tester'), 'Needs level 3');
  assert.equal(R.upgrade(state, 'quick'), ''); assert.deepEqual([state.cash, state.tools], [800, ['ear', 'quick']]);
  state.cash = 10; state.xp = TOP; assert.equal(R.upgrade(state, 'tester'), 'You cannot afford that yet');
  // Everything can be had in the end, in some order.
  const rich = stateAt(TOP + 4000, { cash: 1e5 }); for (let n = 0; n < 10; n++) for (const id of Object.keys(TREE)) R.upgrade(rich, id);
  assert.equal(rich.tools.length, Object.keys(TREE).length);
}

// Every skill changes something.
{
  const [plain, full] = [[], Object.keys(TREE)].map((tools) => stateAt(TOP, { tools }));
  const used = { id: 'tiger90', used: true };
  assert(R.sellPrice(full, used) > R.sellPrice(plain, used)); assert(R.partPrice(full, 'tiger90') < R.partPrice(plain, 'tiger90'));
  assert.deepEqual([R.deliveryPrice(full, 'slow'), R.deliveryPrice(full, 'fast'), R.deliveryPrice(plain, 'slow'), R.deliveryPrice(plain, 'fast')], [0, 20, 10, 40]);
  assert(R.sellPrice(full, { id: 'tiger90' }) < R.partPrice(full, 'tiger90'), 'buying and selling back makes money');
  let pc; do pc = R.randomPc(9, rng); while (!pc.parts.gpu); assert(R.resale(full, pc) > R.resale(plain, pc)); assert.equal(R.faultCount(pc), 0);
  pc.paste = false; const dry = R.boot(pc); pc.paste = true; delete pc.cables.fan; const still = R.boot(pc); assert.deepEqual([dry.light, still.light], ['heat', 'heat']); assert.notEqual(dry.text, still.text, 'paste seems to do nothing while the cooler is unplugged'); pc.cables.fan = true; assert(R.boot(pc).ok);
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
  const state = stateAt(TOP, { cash: 1000 }); const job = R.makeJob(state, 'ram', rng); state.inbox.push(job); R.accept(state, job.id);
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
  const { pc } = R.makeListing(stateAt(TOP), rng); if (pc.parts.cooler.at !== 'low') continue;
  low++; assert.notEqual(PARTS[pc.parts.cooler.id].rad, 360); if (low > 5) break;
}

// Doing up the shop.
{
  for (const [id, f] of Object.entries(FITTINGS)) { assert(f.name && f.appeal >= 0 && (LOOKS[f.kind] || f.text), id); assert(f.price ? f.level >= 1 && f.level <= 10 : f.appeal === 0, id); }
  const state = stateAt(0, { cash: 1000 }); assert.equal(R.appeal(state), 0);
  assert.equal(R.fitOut(state, 'oak'), 'Needs level 6'); assert.equal(R.fitOut(state, 'cream'), ''); assert.deepEqual([state.cash, state.fit.paint, R.appeal(state)], [850, 'cream', 1]);
  assert.equal(R.fitOut(state, 'teal'), ''); assert.equal(R.fitOut(state, 'cream'), ''); assert.deepEqual([state.cash, R.appeal(state)], [850, 1], 'changing back costs money or appeal');
  state.xp = TOP; assert.equal(R.fitOut(state, 'oak'), 'You cannot afford that yet'); state.cash = 1e5;
  const places = R.maxJobs(state); for (const id of Object.keys(FITTINGS).sort((a, b) => [FITTINGS[a].needs || []].flat().length - [FITTINGS[b].needs || []].flat().length || (FITTINGS[a].level - FITTINGS[b].level))) { assert.equal(R.fitOut(state, id), '', id); if (R.ROOMS.includes(id)) { assert(!R.isOpen(state, id)); R.knock(state, id); assert(R.isOpen(state, id)); } } assert.equal(state.fit.standing, undefined); assert.equal(R.maxJobs(state), places + 7); assert.equal(R.maxJobs({ ...state, tools: ['shelf'] }), 13); assert.equal(R.maxJobs(stateAt(0)), 5);
  for (let k = 0; k < 32; k++) { const [shelf, ...has] = ['shelf', 'bench2', 'backroom', 'annex', 'bigfloor'].map((_, i) => !!(k & (1 << i))); const owned = ['bench2', 'backroom', 'annex', 'bigfloor'].filter((_, i) => has[i]); if (has[3] && !(has[1] && has[2])) continue; const s = stateAt(TOP, { tools: shelf ? ['shelf'] : [] }); s.fit.owned = owned; assert(R.maxJobs(s) - 1 - (has[0] ? 1 : 0) <= (has[1] ? 12 : 6), `more PCs than there are places to put them: ${owned}`); }
  const pay = (s) => { const j = R.makeJob(s, 'virus', seeded(3)); return j.pay - j.deposit; }; assert(pay(state) > pay(stateAt(TOP)), 'appeal does not pay');
  // The window takes only finished PCs of your own, up to its limit, and each can be sold later for the usual price.
  const PLACES = R.showPlaces(state); assert.equal(PLACES, 6);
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
  const noted = JSON.parse(JSON.stringify(stateAt(100))); noted.notes = ['monitor', 'fault:cpu', 'odd:desk']; noted.goals = ['first', 'notes']; const clean = R.upgradeSave(noted); assert.deepEqual([clean.notes, clean.goals], [['fault:cpu'], ['first']]); // from when there were notes on the walls
  const old = JSON.parse(JSON.stringify(stateAt(100))); delete old.fit; delete old.display; assert.equal(R.upgradeSave(old).fit.paint, 'teal');
  const gone = JSON.parse(JSON.stringify(stateAt(100))); gone.fit = { owned: ['gone', 'cream'], paint: 'gone', floor: 'boards', lamps: 'shades' }; assert.deepEqual(R.upgradeSave(gone).fit, { owned: ['cream'], paint: 'teal', floor: 'boards', lamps: 'shades', sleeves: 'rolled' });
}
{ const wet = Array.from({ length: 400 }, (_, d) => R.raining({ day: d + 1, event: null })).filter(Boolean).length; assert(wet > 60 && wet < 140 && !R.raining({ day: 1, event: null })); }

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
  state.rep = 5; const [c] = state.callers; state.time = c.at; R.atCounter(state); state.time = c.until; assert.equal(R.atCounter(state).left, c.job.name); assert.equal(state.rep, 4);
  { // With the shelf full they go home and write, without a grudge.
    const s = stateAt(0); while (s.jobs.length < R.maxJobs(s)) { const j = R.makeJob(s, 'dust', rng); s.inbox.push(j); R.accept(s, j.id); }
    s.rep = 5; const [x] = s.callers; x.job.rush = undefined; s.time = x.at; R.atCounter(s); s.time = x.until; const mail = s.inbox.length; const seen = R.atCounter(s);
    assert.deepEqual([seen.wrote, seen.left, s.rep, s.inbox.length, s.inbox.at(-1)], [x.job.name, undefined, 5, mail + 1, x.job]);
  }
  { // Somebody in a hurry does not promise an email that never comes.
    const s = stateAt(100); while (s.jobs.length < R.maxJobs(s)) { const j = R.makeJob(s, 'dust', rng); s.inbox.push(j); R.accept(s, j.id); }
    let j; do j = R.makeJob(s, 'virus', rng, true, true); while (!j.rush); s.callers = [{ at: 560, came: false, job: j }]; s.time = 560; R.atCounter(s); s.time = s.callers[0].until;
    const seen = R.atCounter(s); assert.deepEqual([seen.gone, seen.wrote, s.inbox.length], [j.name, undefined, 0]);
  }
  const calm = R.newGame(rng, true); calm.time = calm.callers[0].at; R.atCounter(calm); calm.time += 5000; assert(R.atCounter(calm).caller);
  while (calm.jobs.length < R.maxJobs(calm)) { const j = R.makeJob(calm, 'dust', rng); calm.inbox.push(j); R.accept(calm, j.id); }
  const n = calm.inbox.length; assert.notEqual(R.takeCaller(calm), ''); assert.deepEqual([calm.inbox.length, !!R.atCounter(calm).caller], [n, true]);
  for (let d2 = 0; d2 < 200; d2++) { const s = stateAt(TOP, { rep: 100, finale: 3 }); R.endDay(s, rng); assert(s.callers.length <= 3); for (const x of s.callers) assert(x.job.type !== 'build' && (!x.job.rush || x.job.rush.by > x.at) && !/regards|Kisses/.test(x.job.text)); }
}

// Reputation, goals, and a shop from before they existed.
{
  for (const [id, g] of Object.entries(GOALS)) { assert(g.name && g.text && g.cash > 0 && g.of > 0, id); assert.equal(typeof g.now(stateAt(0)), 'number', id); assert(g.now(stateAt(0)) < g.of, `${id} is won before the start`); }
  const state = stateAt(TOP, { cash: 0 }); const dull = R.appeal(state);
  state.tally.served = 1; assert.deepEqual(R.award(state), ['first']); assert.deepEqual([state.cash, state.rep], [50, 3]); assert.deepEqual(R.award(state), [], 'paid twice');
  state.rep = RANKS.at(-1).at; assert.equal(R.rankOf(state), RANKS.length - 1); assert.equal(R.appeal(state), dull + RANKS.length - 1);
  const old = JSON.parse(JSON.stringify(stateAt(R.LEVELS[4], { ratings: [5, 5, 4, 1, 5] }))); for (const k of ['callers', 'pickups', 'goals', 'finale', 'rep', 'tally']) delete old[k];
  { // Shops and shop files from before there was gear have fewer things counted.
    const s = JSON.parse(R.toFile(stateAt(100))); for (const k of ['mend', 'rescue', 'tune']) delete s.shop.tally[k]; s.shop.tally.served = 7; const { tally } = R.fromFile(JSON.stringify(s)); assert.deepEqual([tally.served, tally.mend, tally.rescue, tally.tune], [7, 0, 0, 0]);
  }
  const open = R.upgradeSave(old); assert.deepEqual([open.rep, open.tally.served, open.callers, open.finale], [3, 5, [], 0]);
  const job = R.makeJob(open, 'virus', rng); open.inbox.push(job); R.accept(open, job.id); R.giveUp(open, job); assert.equal(open.rep, 0);
}

// The last order: only for the best shop in the city, one part after another, always possible, and only once.
for (let run = 0; run < 25; run++) {
  const state = stateAt(TOP, { cash: 20000, rep: RANKS.at(-1).at - 1 }); const his = () => state.callers.find((c) => c.job.finale);
  R.endDay(state, rng); assert(!his(), 'R. came too soon'); state.rep = RANKS.at(-1).at;
  for (let n = 1; n <= FINALE.length; n++) {
    R.endDay(state, rng); assert.equal(his()?.job.finale, n); R.endDay(state, rng); assert.equal(his().job.finale, n, 'R. gave up');
    state.time = his().at; const { caller } = R.atCounter(state); assert.equal(caller.job.name, 'R.'); state.time += 400; assert.equal(R.atCounter(state).caller, caller, 'R. left');
    assert.equal(R.takeCaller(state), ''); if (n > 1) state.rep = 0; R.endDay(state, rng); assert(!his(), 'R. came twice at once');
    robot(state, caller.job); R.finish(state, caller.job);
    // Going home before he is back must not skip what he has to say.
    R.endDay(state, rng); assert.equal(state.finale, n - 1, 'the ending happened behind a locked door'); assert(!his(), 'R. is here twice');
    state.callers = []; state.time += 5; const d = R.handOver(state, R.atCounter(state).pickup); assert.deepEqual([d.finale, state.finale], [n, n]);
  }
  assert(PARTS[state.keepsake].type === 'case'); R.endDay(state, rng); assert(!his(), 'R. came back after the end');
}

{ // A shop file that is further in the story than its level allows does not freeze the game, and nobody writes to a free build.
  const s = stateAt(R.LEVELS[3], { finale: 1, rep: 200 }); R.endDay(s, rng); assert(!s.callers.some((c) => c.job.finale)); assert.deepEqual(R.newFree(rng).later, []);
}
// The bank: whatever happens in a shop, the entries add up to the change in cash.
{
  const came = new Set(); const night = () => { for (const m of state.mails) came.add(m.kind); R.endDay(state, rng); for (const m of state.mails) came.add(m.kind); }; const state = R.newGame(rng); let start = state.cash; const sum = () => state.ledger.reduce((n, l) => n + l.amount, 0); state.xp = TOP;
  for (let d = 0; d < 25; d++) {
    for (const j of [...state.inbox]) if (state.inbox.includes(j) && state.jobs.length < R.maxJobs(state) && j.type !== 'loop' && !R.accept(state, j.id)) { const was = state.cash; if (d % 5 === 4) R.giveUp(state, j); else { state.cash += 5000; start += 5000; robot(state, j); sendHome(state, j); } assert(Number.isFinite(was)); }
    if (state.market[0] && state.cash > state.market[0].price) { R.buyUsed(state, state.market[0].id); const own = state.jobs.find((j) => j.type === 'flip'); if (own) { state.cash += 5000; start += 5000; robot(state, own); R.finish(state, own); } }
    R.award(state); R.upgrade(state, 'quick'); R.fitOut(state, 'cream'); if (state.items.length) R.sell(state, state.items[0]);
    assert.equal(state.ledger.length < 200 ? start + sum() : state.cash, state.cash, 'money moved without the bank knowing'); if (state.ledger.length >= 200) break;
    night();
  }
  assert(state.ledger.every((l) => l.amount && l.text && !/undefined|NaN/.test(l.text))); assert(new Set(state.ledger.map((l) => l.kind)).size >= 5);
  for (let d = 0; d < 60 && !came.has('junk'); d++) night(); // it only comes some nights
  assert(state.mails.length <= 30 && ['receipt', 'bank', 'person', 'junk'].every((k) => came.has(k)), 'a kind of mail never comes');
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

// Shop files: a shop comes back exactly as it was, and nothing odd gets in.
{
  for (let i = 0; i < 12; i++) {
    const s = R.newGame(rng, i % 2 === 0); s.xp = R.LEVELS[i % 10]; s.cash = 50000; s.rep = i * 14;
    for (let d = 0; d < i * 2; d++) { if (s.inbox[0] && !R.accept(s, s.inbox[0].id) && d % 3 === 0) R.giveUp(s, s.jobs.at(-1)); R.award(s); R.fitOut(s, 'front'); R.fitOut(s, 'window'); R.endDay(s, rng); }
    if (s.fit.owned.includes('window')) s.display.push({ pc: R.randomPc(5, rng, false), subject: 'PC from Jin', paid: 100, xp: 60 });
    const plain = JSON.parse(JSON.stringify(s)); assert.deepEqual(R.fromFile(R.toFile(s)), plain, 'a shop changed on its way through a file');
  }
  const broken = (change) => { const s = JSON.parse(R.toFile(R.newGame(seeded(9)))); change(s.shop, s); return R.fromFile(JSON.stringify(s)); };
  assert(broken(() => {})); assert(broken((s) => { for (const key of ['brews', 'front', 'boxes', 'later', 'recent']) delete s[key]; }), 'a file from an older version does not open'); assert.equal(R.fromFile(''), null); assert.equal(R.fromFile('[]'), null); assert.equal(R.fromFile('null'), null); assert.equal(R.fromFile('{"v":2}'), null); assert.equal(R.fromFile(`${' '.repeat(3e6)}{}`), null);
  const listing = () => R.makeListing(stateAt(TOP), seeded(9)); assert(broken((s) => { s.market = [listing()]; }), 'a whole used PC was refused');
  for (const found of [3, [null], [{ name: 'x' }]]) { const s = broken((x) => { x.inbox[0].pc.virus = true; x.inbox[0].pc.found = found; }); assert.equal(s.inbox[0].pc.found, null); assert(R.scanFiles(s.inbox[0].pc, seeded(9)).length, 'a scan cannot be run again'); }
  for (const [why, change] of Object.entries({
    'code in a name': (s) => { s.inbox[0].name = '<img src=x onerror=alert(1)>'; }, 'a quote in an id': (s) => { s.inbox[0].id = '1" onclick="alert(1)'; }, 'code in a key': (s) => { s.regulars['<b>'] = { last: 5, bad: 0 }; }, 'code in a colour': (s) => { s.inbox[0].pc.glow.color = '"><script>'; },
    'no jobs list': (s) => { s.jobs = null; }, 'cash as text': (s) => { s.cash = '100'; }, 'a PC with nothing in it': (s) => { s.inbox[0].pc = {}; }, 'another version': (s) => { s.v = 3; }, 'not a shop': (s, file) => { file.firstBoot = 0; }, 'a tally that is not a number': (s) => { s.tally.served = 'many'; },
    'a letter from nobody': (s) => { s.mails = [{ id: 1, day: 1, kind: 'person' }]; }, 'nothing in the bank book': (s) => { s.ledger = [null]; }, 'six stars': (s) => { s.reviews = [{ day: 1, stars: 6, name: 'Jin', text: 'Good.' }]; }, 'a rating that is no number': (s) => { s.ratings = ['x']; }, 'a customer without a name': (s) => { delete s.inbox[0].name; }, 'a letter without a subject': (s) => { delete s.inbox[0].subject; },
    'a used PC from nobody': (s) => { s.market = [listing()]; delete s.market[0].seller; }, 'a used PC without a price': (s) => { s.market = [listing()]; delete s.market[0].price; }, 'a job without experience': (s) => { delete s.inbox[0].xp; }, 'a job without a deposit': (s) => { delete s.inbox[0].deposit; }, 'a PC in the window without experience': (s) => { s.display = [{ pc: listing().pc, subject: 'x', paid: 1 }]; },
    'a job on the bench without a deadline': (s) => { s.jobs = [s.inbox.pop()]; }, 'a customer who collects for nothing': (s) => { s.pickups = [{ name: 'Jin', stars: 5, due: 5, at: 600 }]; }, 'a used PC without a processor': (s) => { s.market = [listing()]; delete s.market[0].pc.parts.cpu; },
  })) assert.equal(broken(change), null, `opened a file with ${why}`);
  assert.equal(broken((s) => { s.coach = { on: true }; }).coach, undefined, 'a guide that has forgotten everything stops the shop'); // that much can be mended
}

// Free build: everything is there, nothing costs anything, and PCs move between the bench, the shelf and the window.
{
  const s = R.newFree(rng); assert.deepEqual([s.jobs.length, s.inbox.length, s.callers.length, s.free, R.whyNotFitting(s, 'oak')], [1, 0, 0, true, '']);
  assert.deepEqual(R.atCounter({ ...s, time: 5000 }), {}, 'somebody walked in');
  for (let i = 1; i < R.FREE_PCS; i++) assert.equal(R.addFree(s, R.surprisePc(rng)), ''); assert.notEqual(R.addFree(s), ''); assert.equal(new Set(s.jobs.map((j) => j.name)).size, R.FREE_PCS, 'two builds share a name');
  for (const j of s.jobs.slice(1)) { R.plugAll(j.pc); assert(R.pressPower(j.pc).ok); assert(R.checklist(j).every((c) => c.ok || !c.must)); }
  const [, a, b, c] = s.jobs; a.name = 'Snowball'; assert(R.putInWindow(s, a)); assert(R.putInWindow(s, b)); assert.equal(R.putInWindow(s, s.jobs[0]), false, 'an empty PC went on show'); assert(c); assert.deepEqual([s.display.length, s.jobs.length, s.cash], [2, R.FREE_PCS - 2, 0]);
  assert.equal(R.takeFromWindow(s, 0), ''); assert.deepEqual([s.display.length, s.jobs.at(-1).name, s.bench], [1, 'Snowball', s.jobs.at(-1).id]);
  const plain = JSON.parse(JSON.stringify(s)); assert.deepEqual(R.fromFile(R.toFile(s)), plain, 'a free build changed on its way through a file');
  while (s.jobs.length > 1) R.scrapFree(s, s.jobs[0]); R.scrapFree(s, s.jobs[0]); assert.deepEqual([s.jobs.length, Object.keys(s.jobs[0].pc.parts).length], [1, 0], 'the bench should never be left without a PC');
}

// Special days: they come now and then, never twice running, and each one changes what it says it will.
{
  const seen = {}; let special = 0; const days = 900; const s = stateAt(TOP); let last = null;
  for (let d = 0; d < days; d++) {
    R.endDay(s, rng); s.jobs = []; const id = s.event?.id;
    if (id) { special++; seen[id] = (seen[id] || 0) + 1; assert(!last, 'two special days in a row'); assert(s.day >= DAYS[id].from); }
    if (id === 'cut') { assert(s.event.from > R.OPEN + 60 && s.event.to < R.CLOSE - 60 && s.event.to - s.event.from >= 75); s.time = s.event.from; assert(R.powerOut(s)); s.time = s.event.to; assert(!R.powerOut(s)); } else assert(!R.powerOut(s));
    if (id === 'market') assert(s.callers.length >= 4); if (id === 'storm') assert(R.raining(s)); if (id === 'heat') assert(!R.raining(s));
    if (id === 'school') assert.equal(s.inbox.filter((j) => j.school).length, SCHOOL.pcs);
    last = id;
  }
  assert.deepEqual(Object.keys(seen).sort(), Object.keys(DAYS).sort(), 'a kind of day never comes'); assert(special / days > 0.25 && special / days < 0.42, `${special} of ${days} days are special`);
  const calm = R.newGame(rng); for (let d = 0; d < 2; d++) { assert.equal(calm.callers.length, 1); assert(calm.callers[0].at >= R.OPEN + 60 && !calm.event); R.endDay(calm, rng); }
  const easy = stateAt(TOP, { relaxed: true }); for (let d = 0; d < 200; d++) { R.endDay(easy, rng); easy.jobs = []; assert.notEqual(easy.event?.id, 'cut', 'a power cut without a clock to end it'); }
  const sale = stateAt(TOP, { event: { id: 'sale' }, tools: Object.keys(TREE) }); for (const id of Object.keys(PARTS)) assert(R.sellPrice(sale, { id, used: false }) <= R.partPrice(sale, id), `buying ${id} in the sale and selling it back makes money`);
  const hot = (event) => R.makeJob(stateAt(TOP, { event }), 'dust', seeded(4)).pay; assert(hot({ id: 'heat' }) > hot(null));
  assert.equal(R.upgradeSave(JSON.parse(JSON.stringify({ ...stateAt(0), event: { id: 'gone' } }))).event, null);
}

// The school pays its bonus once, when all five PCs are back in time, and forgets about it otherwise.
for (const late of [false, true]) {
  const s = stateAt(TOP, { cash: 20000, tools: ['shelf'] }); do { s.school = null; s.inbox = []; R.endDay(s, rng); } while (s.event?.id !== 'school');
  const { bonus } = s.school; const jobs = s.inbox.filter((j) => j.school); assert(jobs.every((j) => j.name.startsWith(SCHOOL.name) && !/regards|Kisses/.test(j.text))); let paid = 0;
  assert.equal(R.fromFile(R.toFile(s)).school.bonus, bonus); if (late) while (s.school) R.endDay(s, rng); if (late) { assert(!s.inbox.some((j) => j.school)); continue; }
  for (const j of jobs) { assert.equal(R.accept(s, j.id), ''); robot(s, j); paid += R.finish(s, j).bonus || 0; } assert.deepEqual([paid, s.school], [bonus, null]);
}

// The water bench tests a full, tight loop at once, and nothing else.
{
  const s = stateAt(TOP); const pc = R.withParts(R.randomPc(1, rng), { case: 'gust', board: 'basalt', cpu: 'volt5', ram1: 'flux16', ram2: null, gpu: 'pika60', psu: 'brick1000', cooler: 'tidepool', hdd: null, fan1: null, fan2: null, fan3: null }); pc.coolant.tested = false; assert(R.airTest(s, pc)); s.fit.owned.push('backroom', 'wetbench'); pc.parts.cooler.screws[5] = false; assert.match(R.airTest(s, pc), /needle sinks/); pc.parts.cooler.screws[5] = true; pc.coolant.level = 2; assert.match(R.airTest(s, pc), /no full loop/); pc.coolant.level = 3; assert.equal(R.airTest(s, pc), ''); assert(pc.coolant.tested);
}
// The front of the shop: six small places, a sign, and shops from before there was one.
{
  const s = stateAt(TOP, { cash: 50000, items: [{ id: 'pika60', used: false, broken: false }, { id: 'pika60', used: false, broken: false }, { id: 'pika40', used: true, broken: false, keep: 5 }, { id: 'swift16', used: false, broken: false }] }); const item = s.items[0];
  assert.equal(R.setSpot(s, 0, { item }), false, 'a shelf behind boarded glass'); assert.equal(R.shopName(s), ''); assert.equal(R.fitOut(s, 'fern'), 'Needs Clean shop front'); assert.equal(R.fitOut(s, 'front'), ''); const plain = R.appeal(s);
  assert.deepEqual(R.forSpot(s).map((x) => x.item?.id), ['pika60'], 'only your own, one of a kind, and large enough to see'); assert(R.setSpot(s, 0, { item })); assert.equal(s.items.length, 3); assert(!R.setSpot(s, 1, { item }), 'one card in two places'); assert(!R.setSpot(s, 1, { item: s.items.find((i) => i.keep) }), "a customer's part went on show"); assert(!R.setSpot(s, 6, { item: s.items[0] }));
  assert(!R.setSpot(s, 1, { decor: 'fern' }), 'a fern nobody bought'); for (const [i, id] of ['fern', 'robot', 'kettle', 'beige', 'film'].entries()) { assert.equal(R.fitOut(s, id), ''); assert(R.setSpot(s, i + 1, { decor: id })); } assert(!R.setSpot(s, 0, { decor: 'fern' }), 'the same fern twice'); assert.equal(s.items.length, 3); assert.equal(R.appeal(s), plain + 2);
  assert(R.setSpot(s, 0)); assert.equal(s.items.at(-1), item); assert.equal(R.appeal(s), plain + 1); assert(R.setSpot(s, 0, { item }));
  R.setSign(s, { name: '  Bits <b>& "Bobs" of a very long name', board: 'plum', ink: 'nonsense' }); const { sign } = s.front; assert.deepEqual([sign.board, sign.ink], ['plum', 'cream']); assert(sign.name.length <= 20 && !/[<>"&]/.test(sign.name) && sign.name.startsWith('Bits')); assert.equal(R.shopName(s), sign.name);
  const back = R.fromFile(R.toFile(s)); assert.deepEqual(back.front, s.front);
  // From before: whoever had the window has the front as well. Nonsense in a file is dropped, and never the shop with it.
  const old = JSON.parse(JSON.stringify(s)); delete old.front; old.fit.owned = ['window']; const next = R.upgradeSave(JSON.parse(JSON.stringify(old))); assert(R.hasFitting(next, 'front') && next.front.spots.length === 6 && next.front.spots.every((x) => x === null)); assert(R.fromFile(JSON.stringify({ firstBoot: 1, shop: old })), 'an older file does not open');
  for (const front of [7, [], { spots: 'x', sign: null }, { spots: [{ item: { id: 'gone' } }, { decor: 'cream' }, { decor: 'fern' }, { decor: 'fern' }, 4], sign: { name: 5, board: '__proto__', letters: [] } }]) { const t = R.upgradeSave({ ...JSON.parse(JSON.stringify(s)), front }); assert.deepEqual([t.front.spots.length, t.front.spots.filter(Boolean).length <= 1, t.front.sign.board, t.front.sign.name], [6, true, 'green', '']); }
  const free = R.newFree(rng); assert(R.forSpot(free).length > 60); assert(R.setSpot(free, 2, R.forSpot(free).at(-1)) && free.items.length === 0 && R.setSpot(free, 2) && free.items.length === 0);
}
// The shop next door comes after the window, costs rent, and makes room.
{
  const s = stateAt(TOP, { cash: 50000 }); assert.equal(R.fitOut(s, 'annex'), 'Needs Display window'); assert.equal(R.fitOut(s, 'window'), 'Needs Clean shop front'); assert.equal(R.fitOut(s, 'front'), ''); assert.equal(R.fitOut(s, 'window'), '');
  s.jobs = [{ id: 1, type: 'build', deposit: 39000, pc: R.emptyPc() }]; assert.match(R.fitOut(s, 'annex'), /for customers' parts/); s.jobs[0].deposit = 47000; assert.match(R.fitOut(s, 'backroom'), /for customers' parts/, 'a room was paid for with deposits'); s.jobs = []; const [jobs, rent] = [R.maxJobs(s), R.rentOf(s)];
  assert.equal(R.showPlaces(s), 2); assert.equal(R.fitOut(s, 'annex'), ''); assert.deepEqual([R.maxJobs(s), R.showPlaces(s)], [jobs, 2], 'a room is of use before its wall is down'); assert.match(R.whyNotFitting(s, 'bigfloor'), /wall is still standing/); assert.deepEqual(R.fromFile(R.toFile(s))?.fit.standing, ['annex']); { const night = structuredClone(s); assert.deepEqual(R.endDay(night, rng).walls, ['annex']); assert(R.isOpen(night, 'annex'), 'the builders never came'); } R.knock(s, 'annex'); assert.deepEqual([R.maxJobs(s) - jobs, R.rentOf(s) - rent, R.showPlaces(s)], [2, 400, 6]);
}

// Cables: each can run through any hole the case has, the nearest hides it, and neat work is cooler, prettier and paid for.
{
  const state = stateAt(TOP); const base = (box) => { const pc = R.withParts(R.randomPc(1, rng), { case: box, board: 'slate', cpu: 'ember3', ram1: 'swift16', ram2: null, gpu: 'pika60', psu: 'brick750', cooler: 'tower' }); return Object.assign(pc, { tidy: false, routes: undefined, panel: { on: false, screws: [false, false] } }); };
  const find = (pc, held, want) => R.targets(pc, 'cable', held).find(want); const run = (pc, c, hole) => R.act(state, pc, find(pc, { cable: c }, (t) => t.kind === 'route' && (Object.keys(HOLES)[t.i] || 'loose') === hole));
  const tie = (pc) => R.act(state, pc, find(pc, null, (t) => t.kind === 'tie'));
  for (const box of ['crate', 'gust']) {
    const pc = base(box); const loose = { heat: R.temperature(pc), style: styleScore(pc, { theme: 'snow' }, true).tidy }; assert.equal(neatness(pc), 0); assert.equal(holesOf(pc).length, box === 'crate' ? 2 : 3);
    tie(pc); const tied = neatness(pc); assert(tied > 0 && tied < 0.5, 'tying a mess makes it neat'); assert.deepEqual(R.targets(pc, 'cable').map((t) => t.kind), ['untie']); R.act(state, pc, R.targets(pc, 'cable')[0]); assert.equal(neatness(pc), 0);
    let last = 0; for (const c of ROUTED) { run(pc, c, bestRoute(pc, c)); assert(neatness(pc) > last && neatness(pc) < 1); last = neatness(pc); }
    const { gpu } = pc.routes; run(pc, 'gpu', 'upper'); assert(neatness(pc) < last, 'the long way round is as good'); run(pc, 'gpu', 'loose'); assert.equal(routeOf(pc, 'gpu'), 'loose'); run(pc, 'gpu', gpu);
    tie(pc); assert.equal(neatness(pc), 1); assert.deepEqual(R.targets(pc, 'cable'), []); assert(R.temperature(pc) < loose.heat); assert.equal(styleScore(pc, { theme: 'snow' }, true).tidy, loose.style + 5);
    // Taking the graphics card out disturbs its own cable, and no other.
    for (let t; pc.parts.gpu && (t = R.targets(pc, 'remove').find((x) => x.slot === 'gpu'));) R.act(state, pc, t); assert.deepEqual([pc.tidy, pc.cables.gpu, routeOf(pc, 'main'), routeOf(pc, 'cpu')], [false, undefined, bestRoute(pc, 'main'), bestRoute(pc, 'cpu')]);
  }
  const old = base('gust'); old.tidy = true; assert.equal(neatness(old), 1, 'a PC from before cables could be moved is a mess');
  const extra = (messy) => { let j; do j = R.makeJob(state, 'virus', rng); while (j.messy !== messy); state.inbox.push(j); R.accept(state, j.id); robot(state, j); const { neat, due, pay, tip } = R.finish(state, j); assert.equal(due, pay + tip + neat); return neat; };
  const before = state.tally.neat; assert(extra(true) > 0); assert.equal(extra(false), 0, 'paid for cables that were neat already'); assert.equal(state.tally.neat, before + 1);
}

// Sockets and kinds of processor: chips only go where they belong, the largest need a cooler that covers them, and some need no graphics card.
{
  const make = (plan) => { for (let i = 0; i < 60; i++) { const pc = R.withParts(R.randomPc(1, rng), { case: 'gust', psu: 'brick1200', ram1: 'flux16', ram2: null, gpu: 'lynx70', fan1: 'gale', fan2: 'gale', fan3: null, strip1: null, ...plan }); if (pc) return pc; } return null; };
  const sockets = [...new Set(Object.values(PARTS).filter((p) => p.type === 'cpu' && !p.made).map((p) => p.socket))]; assert.deepEqual(sockets.sort(), ['A1', 'E1', 'F3', 'K1', 'V2']); for (const s of sockets) assert(Object.values(PARTS).some((p) => p.type === 'board' && p.socket === s), `no board for ${s}`);
  assert(Object.values(PARTS).every((p) => p.type !== 'cpu' || p.cores > 0));
  assert(make({ board: 'perch', cpu: 'kestrel7c', cooler: 'tower' })); assert.equal(make({ board: 'perch', cpu: 'volt5', cooler: 'tower' }), null, 'a chip in the wrong socket');
  assert(make({ board: 'bastion', cpu: 'forge16', cooler: 'glacier' })); assert.equal(make({ board: 'bastion', cpu: 'forge16', cooler: 'tower' }), null, 'a small cooler on a huge chip');
  const office = make({ board: 'perchm', cpu: 'kestrel5g', cooler: 'tower', gpu: null }); R.plugAll(office); assert(office && R.pressPower(office).ok && R.faultCount(office) === 0); assert(R.benchmark(office) > 0 && Number.isFinite(R.noise(office)) && R.temperature(office) > 24 && R.benchmark(office) < R.benchmark(make({ board: 'perchm', cpu: 'kestrel5g', cooler: 'tower' })));
  assert.equal(make({ board: 'perchm', cpu: 'kestrel5', cooler: 'tower', gpu: null }), null, 'a picture from nowhere');
}

// The strange parts, and the ways to lose something with them. Each loss had something to see beforehand.
{
  const s = stateAt(TOP, { cash: 50000 }); const get = (type, ok = () => true, more) => { let j; do j = R.makeJob(s, type, rng); while (j.type !== type || !ok(j)); s.inbox.push(j); R.accept(s, j.id); R.setBench(s, j.id); return Object.assign(j, more); };
  const step = (pc, mode, held, want) => { const t = R.targets(pc, mode, held).find(want); assert(t, `nothing to do: ${mode}`); return R.act(s, pc, t, held); };
  // Four drives: one may go, and two may not. The box runs on while they are changed.
  for (const wrong of [false, true]) {
    const job = get('redlight'); const { pc } = job; R.plugAll(pc, true); assert(R.pressPower(pc).ok); const red = R.BAYS.find((b) => R.lampOf(pc, b) === 'red'); const other = R.BAYS.find((b) => b !== red);
    step(pc, 'remove', null, (t) => t.slot === (wrong ? other : red)); assert(pc.on, 'pulling a drawer switched it off'); assert.equal(R.teamOf(pc).lost, wrong); if (wrong) { assert(!R.checklist(job).find((c) => c.text === 'Nothing lost').ok); continue; }
    s.items.push({ id: job.plan[red], broken: false, used: false }); step(pc, 'install', s.items.at(-1), (t) => t.slot === red); assert.equal(R.lampOf(pc, red), 'amber'); step(pc, 'remove', null, (t) => t.slot === other); assert(R.teamOf(pc).lost, 'a second drive came out while the first was being filled');
  }
  { const { pc } = get('slowteam'); const bay = R.BAYS.find((b) => R.lampOf(pc, b) === 'amber'); s.time += R.REBUILD * 2; R.passTime(s); assert.equal(R.lampOf(pc, bay), 'amber', 'overlapping tracks were quick'); s.time = R.OPEN; }
  // Liquid metal: harmless on a plated cooler, and the end of one of bare aluminium.
  for (const cooler of ['tower', 'puck']) { const pc = R.withParts(R.randomPc(5, rng, false), { cooler: 'puck', gpu: 'pika40', cpu: 'ember3', board: 'slate', case: 'gust', psu: 'brick450', ram1: 'swift16', ram2: null, fan1: 'gale', fan2: null, fan3: null, card1: null, card2: null, hdd: null, screen: null }) || R.randomPc(1, rng, false); if (cooler === 'tower') pc.parts.cooler = { id: 'geyser', broken: false, used: false, screws: [true, true] }; pc.paste = 'metal'; R.plugAll(pc, true); R.pressPower(pc); assert.equal(!!pc.parts.cooler.broken, R.isAluminium(PARTS[pc.parts.cooler.id])); }
  assert(R.isAluminium(PARTS.puck) && !R.isAluminium(PARTS.geyser) && R.printOf({ id: 'puck' }).includes('Al'), 'nothing on it warns about the metal');
  // The copier writes from left to right, whatever that does. The clip burns a chip the second time it is on the wrong way round.
  const old = { id: 'dash500', keep: 7, used: true, broken: false }; const fresh = { id: 'dash1000', used: false, broken: false }; assert(R.copyDrive({ ...old }, { ...fresh }).ok); const dog = { ...old }; assert(!R.copyDrive({ id: 'dash250', used: false, broken: false }, dog).ok); assert(dog.wiped && !R.copyDrive(dog, { ...fresh }).ok, 'the files came back from nowhere');
  const board = { id: 'slate', asleep: true }; assert(!R.clipOn(board, 0, false).ok && !board.singed); R.clipOn(board, 2, true); assert(!board.broken); R.clipOn(board, 2, true); assert(board.broken && !R.clipOn(board, 2, false).ok); const lucky = { id: 'slate', asleep: true }; assert(R.clipOn(lucky, 2, false).ok && !lucky.asleep);
  // What is asked for a flick of a switch, and an honest no.
  const paid = {}; for (const charge of ['nothing', 'little', 'all']) for (let i = 0; i < 20; i++) { const job = get('whine'); robot(s, job); const rep = s.rep; const d = R.finish(s, job, charge); const p = s.pickups.pop(); const done = p ? R.handOver(s, (s.pickups.push(p), p)) : d; (paid[charge] ??= []).push([done.pay, done.stars, s.rep - rep]); }
  assert(paid.nothing.every(([pay, stars]) => pay === 0 && stars === 5) && paid.little.every(([pay, stars]) => pay > 0 && stars === 5) && paid.all.some(([, stars]) => stars === 3) && paid.all.some(([, stars]) => stars === 5) && paid.nothing[0][2] > paid.little[0][2]);
  { const job = get('soldered'); const { ratings: [...was] } = s; const d = R.refuse(s, job); assert.equal(d.stars, 5); assert.equal(s.ratings.length, was.length + 1); const sure = get('ram'); assert.equal(R.refuse(s, sure), null); assert.equal(s.ratings.at(-1), 1, 'a wrong no went unnoticed'); }
  // Lightning takes what is plugged in on the bench, unless a strip does.
  for (const how of ['plugged', 'pulled', 'strip', 'shop']) { const day = stateAt(R.LEVELS[4], { brews: true }); const job = R.makeJob(day, 'dust', rng); day.inbox.push(job); R.accept(day, job.id); R.setBench(day, job.id); job.pc.parts.psu.broken = false; R.plugAll(job.pc); if (how === 'pulled') job.pc.wires = {}; if (how === 'strip') job.pc.parts.beside = { id: 'sandbag', broken: false, used: true, screws: [] }; if (how === 'shop') day.fit.owned.push('surge'); const news = R.endDay(day, rng);
    assert.equal(day.event.id, 'storm'); assert.equal(job.pc.parts.psu.broken, how === 'plugged', how); assert.equal(news.struck === 'strip', ['strip', 'shop'].includes(how)); if (how === 'strip') assert(job.pc.parts.beside.spent); if (how === 'shop') assert(!R.hasFitting(day, 'surge')); }
  { const dice = seeded(5); const day = stateAt(TOP, { brews: true }); let job; do job = R.makeJob(day, 'loopfix', dice); while (job.type !== 'loopfix'); day.inbox.push(job); R.accept(day, job.id); R.setBench(day, job.id); play(day, job, { overnight: () => R.endDay(day, dice) }); assert.equal(day.event.id, 'storm'); } // the robot does not leave a PC plugged in on such a night
  { const day = stateAt(R.LEVELS[6]); day.event = { id: 'cut', from: 700, to: 800 }; day.time = 750; assert(R.powerOut(day)); day.fit.owned.push('battery'); assert(!R.powerOut(day) && R.streetDark(day)); for (let i = 0; i < 2; i++) { day.event = { id: 'cut', from: 700, to: 800 }; assert(R.hasFitting(day, 'battery')); R.endDay(day, rng); } assert(!R.hasFitting(day, 'battery'), 'a battery that never wears out'); }
  // A shop full of all this can be saved and opened again.
  const again = R.fromFile(R.toFile(s)); assert(again && again.jobs.length === s.jobs.length);
}

// Keyboards: every choice changes something you can hear, every order can be built, and what you build is worth what it cost.
{
  const base = { size: 'k65', case: 'aluminium', mount: 'tray', plate: 'steel', switch: 'custard', caps: 'thin', colour: 'milk', mods: [] }; const v = KB.voice(base);
  for (const [key, list] of Object.entries(KB.PARTS_OF)) for (const id of Object.keys(list)) { const kb = { ...base, [key]: id }; const x = KB.voice(kb); for (const n of [x.pitch, x.loud, x.clean]) assert(n >= 0 && n <= 100); assert(KB.costOf(kb) > 20 && KB.heard(kb)); if (!['size', 'colour', 'deep'].includes(key) && id !== base[key]) assert.notDeepEqual(x, v, `${key} ${id} cannot be heard`); }
  for (const m of Object.keys(KB.MODS)) assert.notDeepEqual(KB.voice({ ...base, mods: [m] }), v, `${m} does nothing`);
  assert.deepEqual(Object.fromEntries(['full', 'tkl', 'k75', 'k65', 'k60'].map((s) => [s, KB.keysOf(s).keys.length])), { full: 104, tkl: 87, k75: 84, k65: 68, k60: 61 });
  { const { keys } = KB.keysOf('full'); const right = keys.filter((x) => x.x > 18.5); const fill = right.reduce((n, x) => n + x.w * x.h, 0); assert.equal(fill, 20, 'there is a hole in the number pad'); assert.deepEqual(right.filter((x) => x.h === 2).map((x) => x.code), ['NumpadAdd', 'NumpadEnter']); }
  for (const s of Object.keys(KB.SIZES)) { const { keys } = KB.keysOf(s); const codes = keys.map((k) => k.code).filter((c) => c !== 'Space'); assert.equal(new Set(codes).size, codes.length, `${s} has a key twice`); if (!KB.SIZES[s].few) for (const l of 'QWERTYUIOPASDFGHJKLZXCVBNM') assert(codes.includes(`Key${l}`), `${s} has no ${l}`); }
  const state = stateAt(TOP, { cash: 1000 }); state.fit.owned.push('keymat'); const job = R.makeJob(state, 'keys', rng); state.inbox.push(job); R.accept(state, job.id); const { cash } = state;
  assert(R.checklist(job).every((c) => !c.ok)); assert.equal(R.buildKeyboard(state, KB.plainBoard()), ''); assert.equal(state.cash, cash - KB.costOf(KB.plainBoard())); assert(R.sellPrice(state, state.items[0]) < KB.costOf(KB.plainBoard()), 'building and selling makes money');
  robot(state, job); assert.equal(R.finish(state, job).stars, 5); assert.equal(state.tally.keys, 1); state.cash = -480; assert.notEqual(R.buildKeyboard(state, KB.plainBoard()), '');
  const again = R.fromFile(R.toFile({ ...state, cash: 0 })); assert.deepEqual(again.items, JSON.parse(JSON.stringify(state.items)));
  for (let i = 0; i < 60; i++) { const j = R.makeJob(stateAt(R.LEVELS[1 + (i % 9)]), i % 2 ? 'desk' : 'keys', rng); if (['desk', 'keys'].includes(j.type)) assert(!j.inPerson && !j.messy); }
}

// Gear: nobody brings a job the shop has no gear for, and buying it brings the first one at once.
{
  const kinds = { solder: 'mend', rig: 'rescue', tuner: 'tune', keymat: 'keys' }; const s = stateAt(TOP, { cash: 50000 }); const met = () => { const seen = new Set(); for (let d = 0; d < 80; d++) { R.endDay(s, rng); s.jobs = []; for (const j of [...s.inbox, ...s.callers.map((c) => c.job)]) seen.add(j.type); } return seen; };
  const before = met(); for (const type of Object.values(kinds)) assert(!before.has(type), `${type} came to a shop without the gear`);
  for (const [id, type] of Object.entries(kinds)) { s.cash = 50000; const appeal = R.appeal(s); assert.equal(R.fitOut(s, id, rng), ''); assert.equal(s.inbox.at(-1).type, type); assert.equal(R.appeal(s), appeal); }
  const after = met(); for (const type of Object.values(kinds)) assert(after.has(type), `${type} never comes`);
  const free = R.newFree(rng); assert.equal(free.inbox.length, 0); assert(R.canTune(free, free.jobs[0]));
}

// Mending: the customer's own part has to come back, a healthy capacitor costs money, and none of it can be sold or bought round.
{
  const start = () => { const s = stateAt(TOP); let j; do j = R.makeJob(s, 'mend', rng); while (j.goals.mend !== 'gpu' || R.twoSided(j.pc)); s.inbox.push(j); R.accept(s, j.id); j.pc.panel = { on: false, screws: [false, false] }; for (let t; !s.items.length && (t = R.targets(j.pc, 'remove').find((x) => x.slot === 'gpu'));) R.act(s, j.pc, t); return [s, j, s.items[0]]; };
  const [s, job, card] = start(); assert(card.broken && card.keep === job.id && R.isBurnt(card) && card.caps.length === 12);
  const { cash } = s; const fine = card.caps.findIndex((c) => !R.BAD_CAPS.includes(c)); assert.equal(R.solder(s, card, fine), false); assert.equal(s.cash, cash - R.CAP_PRICE); assert(card.broken);
  R.sell(s, card); assert.deepEqual([s.items.length, s.cash], [1, cash - R.CAP_PRICE], "a customer's part was sold");
  const mended = () => R.checklist(job).find((c) => c.text.startsWith('Their own')).ok; const place = (item) => R.act(s, job.pc, R.targets(job.pc, 'install', item).find((t) => t.slot === 'gpu'), item);
  assert.equal(R.buy(s, [card.id], 'fast'), ''); R.openBox(s, s.boxes[0].id); place(s.items[1]); assert.equal(mended(), false, 'a new card passed for their own'); R.act(s, job.pc, R.targets(job.pc, 'remove').find((t) => t.slot === 'gpu'));
  card.caps.forEach((c, i) => { if (R.BAD_CAPS.includes(c)) assert.equal(R.solder(s, card, i), true); }); assert.equal(card.broken, false); assert.equal(s.cash < cash, true);
  place(card); assert.equal(mended(), true); assert.equal(R.missingParts(job), 0);
  const [s2, job2, card2] = start(); R.giveUp(s2, job2); assert.equal(card2.keep, undefined, 'a part still belongs to somebody who has been paid for it');
}

// Rescuing: one drive at a time, and the files only count on the drive that is in the PC.
{
  const s = stateAt(TOP); const [a, b] = [0, 1].map(() => { const j = R.makeJob(s, 'rescue', rng); s.inbox.push(j); R.accept(s, j.id); const old = { ...j.pc.parts.ssd }; delete old.screws; s.items.push(old); j.pc.parts.ssd = { id: old.id, broken: false, used: false, screws: [true] }; return { j, old }; });
  assert(R.isDeadDrive(a.old)); assert.notEqual(R.restore(s, a.j), ''); assert.equal(R.startRescue(s, a.old), ''); assert.notEqual(R.startRescue(s, b.old), '', 'the rig read two drives at once'); assert.match(R.whyNotRestore(s, a.j), /still reading/);
  s.time += R.RESCUE_TIME; assert.equal(R.restore(s, a.j), ''); assert(a.j.pc.parts.ssd.files); assert.equal(R.startRescue(s, b.old), ''); R.endDay(s, rng); assert.equal(R.restore(s, b.j), '', 'the rig stopped at closing time');
  const ok = () => R.checklist(a.j).find((c) => c.text.startsWith('All their files')).ok; assert(ok()); a.j.pc.parts.ssd = { id: a.old.id, broken: false, used: false, screws: [true] }; assert(!ok(), 'the files followed the wrong drive');
  a.j.pc.parts.ssd = { ...b.j.pc.parts.ssd }; assert(!ok(), "one customer's files passed for another's"); b.j.pc.parts.ssd.files = true; assert.equal(R.upgradeSave(JSON.parse(JSON.stringify(s))).jobs[1].pc.parts.ssd.files, b.j.id, 'files copied before the update were forgotten');
  const wait = (relaxed) => R.rigDone({ relaxed }, { until: 25 * 60 + 40 }); assert.match(wait(false), /25:40/); assert(!/\d/.test(wait(true)), 'a time in a shop without a clock');
}

// Tuning: faster is hotter, too far crashes the benchmark, and a PC that will not start forgets it, so nobody can get stuck.
{
  const s = stateAt(TOP); let job; do job = R.makeJob(s, 'tune', rng); while (job.type !== 'tune'); const { pc } = job; s.inbox.push(job); R.accept(s, job.id); robot(s, job); const limit = R.limitOf(pc); assert.equal(pc.tune, limit - 2);
  const [score, heat, eats] = [R.benchmark(pc), R.temperature(pc), R.load(pc)]; assert(R.setTune(pc, limit)); assert.equal(pc.score, 0, 'an old score counts for a new speed'); assert(R.benchmark(pc) > score && R.temperature(pc) >= heat && R.load(pc) > eats); assert(R.measure(pc)); assert(pc.score > score);
  R.setTune(pc, limit + 1); assert.equal(R.measure(pc), false); assert.deepEqual([pc.on, pc.verified, pc.score], [false, false, 0]); assert(R.pressPower(pc).ok, 'a crash broke the PC');
  R.setTune(pc, 99); assert(pc.tune <= R.TUNE_MOST); R.setTune(pc, -5); assert.equal(pc.tune, 0);
  pc.tune = 5; pc.cables = {}; assert.equal(R.pressPower(pc).ok, false); assert.equal(pc.tune, 0);
  assert.equal(R.canTune(stateAt(TOP, { fit: { ...s.fit, owned: ['tuner'] } }), { goals: { score: 5000 } }), false, 'tuning would replace a card the customer has paid for');
}

// The wires on the back. Nothing says what is wrong, but what you see fits what is plugged in.
{
  const s = stateAt(TOP); const with_ = (more) => { let pc = null; while (!pc) pc = R.withParts(R.randomPc(5, rng, false), { case: 'gust', board: 'basalt', cpu: 'volt5', cooler: 'tower', ram1: 'flux16', ram2: null, gpu: 'lynx70', psu: 'brick1000', card1: null, card2: null, ...more }); pc.wires = {}; return pc; };
  const pc = with_({}); const put = (wire, at) => { R.act(s, pc, { kind: 'wire', slot: wire }); const t = R.targets(pc, 'back', { wire }).find((x) => x.slot.startsWith(at)); assert(t, `${wire} does not fit in ${at}`); R.act(s, pc, t, { wire }); }; const pull = (wire) => R.act(s, pc, R.targets(pc, 'back').find((t) => t.kind === 'pull' && t.slot === wire));
  assert(R.boot(pc).ok); assert.deepEqual([R.pressPower(pc).light, pc.on], ['none', false], 'it runs without electricity');
  put('power', 'inlet'); const dark = R.pressPower(pc); assert(dark.ok && pc.on && !pc.verified && /stays black/.test(dark.text)); assert.equal(R.picture(pc), 'nosignal');
  put('screen', 'io-'); assert.equal(R.picture(pc), 'nosignal', 'the board draws while there is a card'); assert(!pc.verified); pull('screen'); put('screen', 'gpu-'); assert(pc.verified && pc.on, 'somebody looks at it now'); assert.equal(R.picture(pc), 'nokeys');
  put('keys', 'io-'); assert.equal(R.picture(pc), 'desk'); assert(!R.usable(pc)); put('mouse', 'io-'); assert(R.usable(pc)); assert.notEqual(pc.wires.keys, pc.wires.mouse, 'two plugs in one socket');
  assert(!R.targets(pc, 'back', { wire: 'power' }).some((t) => t.slot !== 'inlet') && !R.targets(pc, 'back').some((t) => t.kind === 'wire')); assert.equal(R.toPlug(pc).length, 0);
  // The card goes, and takes the screen with it. A processor that can draw then uses the board.
  while (pc.panel.on) R.act(s, pc, R.targets(pc, 'remove').find((t) => t.slot === 'panel')); while (pc.parts.gpu) R.act(s, pc, R.targets(pc, 'remove').find((t) => t.slot === 'gpu')); assert(!pc.wires.screen && pc.wires.keys, 'a wire hangs in a card that is gone');
  R.act(s, pc, { kind: 'pull', slot: 'power' }); assert.equal(pc.on, false);
  // The dock puts right what is wrong, and leaves the card of the customer alone.
  const music = with_({ card1: 'nightjar', card2: 'pigeon' }); music.cables.card1 = music.cables.card2 = false; delete music.cables.card1; delete music.cables.card2; assert.deepEqual(R.wiresFor(music), ['power', 'screen', 'keys', 'mouse', 'net', 'card1', 'card2']); music.wires = { screen: R.freeSockets(music, 'screen').find((x) => x.id.startsWith('io-')).id };
  R.plugAll(music); assert(R.pressPower(music).ok && R.usable(music)); assert.equal(R.linkOf(music, 'sound').state, 'bare'); const wrong = R.freeSockets(music, 'card1').find((x) => x.id.startsWith('io-')); R.act(s, music, { kind: 'plug', slot: wrong.id }, { wire: 'card1' }); assert.equal(R.linkOf(music, 'sound').state, 'bare', 'speakers in the board play the card');
  R.act(s, music, { kind: 'pull', slot: 'card1' }); R.act(s, music, { kind: 'plug', slot: 'card1' }, { wire: 'card1' }); assert.equal(R.linkOf(music, 'sound').state, 'ok'); assert.equal(R.linkOf(music, 'wifi').state, 'bare'); R.plugAll(music, true); assert.equal(R.linkOf(music, 'wifi').state, 'ok');
  // Another PC on the bench: the wires stay behind, but not what belongs to the customer.
  const two = stateAt(TOP); for (const t of ['virus', 'dust']) { const j = R.makeJob(two, t, rng); two.inbox.push(j); R.accept(two, j.id); } const [a, b] = two.jobs; R.setBench(two, a.id); R.plugAll(a.pc); R.pressPower(a.pc); R.setBench(two, a.id); assert(a.pc.wires.power && a.pc.on); R.setBench(two, b.id); assert.deepEqual([a.pc.wires, a.pc.on, two.bench], [{}, false, b.id]);
  // Every PC can be wired by hand, whatever is in it, and an old save opens with everything unplugged.
  for (let i = 0; i < 300; i++) { const x = R.randomPc(1 + (i % 10), rng, false); x.wires = {}; for (const w of R.SHOP_WIRES) assert(R.rightSocket(x, w), `${w} fits nowhere on ${JSON.stringify(x.parts)}`); R.plugAll(x); assert(R.pressPower(x).ok && R.usable(x)); }
  const old = JSON.parse(JSON.stringify(two)); delete old.jobs[0].pc.wires; old.jobs[0].pc.on = true; old.jobs[1].pc.wires = { screen: 7, power: 'inlet', keys: 'nowhere' }; old.jobs[1].pc.out = { gpu: 1e9, nose: 2, cooler: 2 }; const next = R.upgradeSave(old); assert.deepEqual([next.jobs[0].pc.wires, next.jobs[0].pc.on, next.jobs[1].pc.wires, next.jobs[1].pc.out], [{}, false, { power: 'inlet' }, { cooler: 2 }]);
}

// The tray holds every screw that is out of its hole, and nothing else.
{
  const s = stateAt(TOP); let pc; do pc = R.randomPc(3, rng, false); while (R.twoSided(pc)); pc.panel = { on: true, screws: [true, true] }; assert.equal(R.inTray(pc), 0); const go = (mode, want, held) => R.act(s, pc, R.targets(pc, mode, held).find(want), held); let n = 0;
  go('remove', (t) => t.kind === 'screw'); assert.equal(R.inTray(pc), 1); go('remove', (t) => t.kind === 'screw'); go('remove', (t) => t.slot === 'panel'); assert.equal(R.inTray(pc), 2);
  while (pc.parts.gpu) { const t = R.targets(pc, 'remove').find((x) => x.slot === 'gpu'); if (t.kind === 'screw') n++; R.act(s, pc, t); } assert.equal(R.inTray(pc), 2 + n, 'the screws went with the card');
  const card = s.items.at(-1); go('install', (t) => t.slot === 'gpu' && t.kind === 'slot', card); assert.equal(R.inTray(pc), 2 + n); while (R.targets(pc, 'install').some((t) => t.kind === 'screw')) go('install', (t) => t.kind === 'screw'); assert.equal(R.inTray(pc), 2, 'only those of the side panel are left');
  R.leaveBench(pc); assert.equal(pc.out, undefined);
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
  const state = stateAt(R.LEVELS[4], { callers: [] });
  const from = (name) => { for (let i = 0; i < 3000; i++) { const j = R.makeJob(state, 'virus', rng); if (j.name === name) return j; } return null; };
  const says = (text, how) => REGULARS['Mrs Okafor'][how].some((line) => text.includes(line));
  state.regulars['Mrs Okafor'] = { last: 5, bad: 0 }; assert(says(from('Mrs Okafor').text, 'warm'));
  state.regulars['Mrs Okafor'] = { last: 2, bad: 1 }; assert(says(from('Mrs Okafor').text, 'cold'));
  state.regulars['Mrs Okafor'] = { last: 1, bad: 2 }; assert.equal(from('Mrs Okafor'), null);
}

// Regulars write their own letters about everything they come in for, and none of those letters lies unused.
{
  const state = stateAt(TOP, {}); const has = (job, [, text]) => text.split(/\{\w+\}/).every((bit) => job.text.includes(bit));
  for (const [name, { likes }] of Object.entries(REGULARS)) {
    const unused = new Set(Object.values(LETTERS[name]).flat());
    for (const type of likes) for (let i = 0; i < 40 || (i < 1500 && type === likes.at(-1) && unused.size); i++) {
      const job = R.makeJob(state, i < 40 ? type : likes[i % likes.length], rng, true, false, name); if (!likes.includes(job.type)) continue;
      const own = Object.values(LETTERS[name]).flat().filter((l) => has(job, l)); assert.equal(own.length, 1, `${name} has no letter of their own about ${job.type}: ${job.text}`);
      assert((!job.rush || job.text.includes(REGULARS[name].rush.split('{by}')[0])) && !/[{}<>&"`]|undefined/.test(job.text), job.text); unused.delete(own[0]);
    }
    assert.equal(unused.size, 0, `${name} never sends ${[...unused].map(([s]) => s)}`);
    for (const key of Object.keys(LETTERS[name])) assert(EMAILS[key], `no such letter: ${key}`);
  }
  for (const type of SCHOOL.types) assert(LETTERS[SCHOOL.name][type], `the school has no letter about ${type}`);
}

// The stories of the regulars: every part comes in order, days apart and one a day at most, can be finished, and leads to the right last mail.
{
  assert.deepEqual(Object.keys(TALES), Object.keys(REGULARS)); const names = Object.keys(TALES);
  const words = names.flatMap((n) => [...TALES[n].visits.map((v) => v.letter), TALES[n].good, TALES[n].cool]).flat(); for (const w of words) assert(!/[<>"&`]/.test(w), w);
  for (const v of names.flatMap((n) => TALES[n].visits)) assert(R.JOBS[v.type], v.type);
  for (const slip of [false, true]) {
    const s = stateAt(TOP, { cash: 1e5 }); s.fit.owned.push('rig'); const heard = Object.fromEntries(names.map((n) => [n, []])); const ends = {}; const read = new Set();
    for (let d = 0; d < 150 && Object.keys(ends).length < names.length; d++) {
      const day = s.day; const mine = s.later.map((c) => c.job).filter((j) => j.tale); assert(mine.length <= 1, 'two stories on one day'); R.bringMail(s, true); s.callers = []; s.inbox = s.inbox.filter((j) => j.tale); s.cash = 1e5;
      for (const job of [...s.inbox]) {
        assert(!/[{}<>"`]|undefined/.test(job.text), job.text); assert.equal(R.accept(s, job.id), ''); const old = heard[job.name].at(-1); assert.equal(job.tale, heard[job.name].length + 1, 'a part of a story was skipped'); assert(!old || day - old >= 3, 'the next part came too soon');
        const v = TALES[job.name].visits[job.tale - 1]; assert.equal(job.type, v.type); assert(!v.ok || v.ok(job.goals)); assert(v.letter[1].split(/\{\w+\}/).every((bit) => job.text.includes(bit)), job.text);
        robot(s, job); if (slip) job.due = s.day - 2; assert(R.finish(s, job), `${job.name}, part ${job.tale} cannot go back`); heard[job.name].push(s.day); s.regulars[job.name].bad = 0; // or nobody would stay to the end
      }
      assert(R.fromFile(R.toFile(s)), 'a shop with a story in it does not open'); R.endDay(s, rng);
      for (const m of s.mails) if (!read.has(m.id)) { read.add(m.id); const how = ['good', 'cool'].find((k) => TALES[m.from]?.[k][1] === m.text); if (how) { assert(!ends[m.from], 'a story ended twice'); assert.equal(heard[m.from].length, 3); ends[m.from] = how; } }
    }
    assert.deepEqual(Object.keys(ends).sort(), [...names].sort(), 'a story never ended'); assert(Object.values(ends).every((how) => how === (slip ? 'cool' : 'good')), JSON.stringify(ends));
  }
  // A story finds a place in a full mailbox, and waits there for as long as it takes.
  { const f = stateAt(TOP); const tan = { ...R.makeJob(f, 'dust', rng, false, false, 'Mr Tan'), tale: 1 }; const full = Array.from({ length: 8 }, () => R.makeJob(f, 'dust', rng)); f.inbox = [...full]; f.later = [{ at: R.OPEN, job: tan }, { at: R.OPEN, job: R.makeJob(f, 'virus', rng) }]; assert.deepEqual(R.bringMail(f), [tan]); for (let i = 0; i < 9; i++) R.endDay(f, rng); assert(f.inbox.includes(tan) && !full.some((j) => f.inbox.includes(j)), 'a story did not wait'); }
  // What never got read comes again, and whoever has been let down twice says no more.
  const s = stateAt(TOP); s.tales = { 'Mr Tan': { n: 1, day: -9, bad: 0 } }; const next = () => { for (let i = 0; i < 40; i++) { R.endDay(s, rng); s.inbox = []; const c = s.later.find((x) => x.job.name === 'Mr Tan' && x.job.tale); if (c) return c.job.tale; } return 0; };
  assert.equal(next(), 2); assert.equal(next(), 2); s.regulars['Mr Tan'] = { last: 1, bad: 2 }; s.later = []; assert.equal(next(), 0);
  const odd = JSON.parse(JSON.stringify(s)); odd.tales = { 'Mr Tan': { n: 'x' }, Nobody: { n: 1, day: 1, bad: 0 } }; assert.deepEqual(R.upgradeSave(odd).tales, {}); const older = JSON.parse(R.toFile(s)); delete older.shop.tales; assert(R.fromFile(JSON.stringify(older)), 'a file from before the stories');
}

// Old saves carry over.
{
  const old = { v: 1, day: 9, cash: 812, xp: 430, ratings: [5, 4], inbox: [], jobs: [{}], items: [{ id: 'ember', broken: false, used: true }], orders: ['pika60'], tools: ['quick'], bench: 3, nextId: 20 };
  const state = R.upgradeSave(old, rng);
  assert.deepEqual([state.v, state.day, state.cash, state.xp, state.jobs.length, state.inbox.length, state.tools[0]], [2, 9, 812, 430, 0, 2, 'quick']);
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
  { const pc = { parts: { case: { id: 'crate' }, board: { id: 'basalt' }, cpu: { id: 'volt5' }, ram1: { id: 'flux64' } } }; for (const id of ['tower', 'whisper', 'arch']) assert.equal(R.whyNotFit(pc, id, 'cooler'), '', `${id} stands clear of the memory`); assert(R.whyNotFit(pc, 'twin', 'cooler').includes('over that memory')); }
  assert.equal(build({ gpu: 'lynx80w', cooler: 'tower' }), null, 'a water card without water');
  assert(build({ gpu: 'lynx80w', cooler: 'tidepool' }));
}

// A lamp ends up on the screen in the colour that was asked for, whatever the film does to it, and never so bright that it bleaches.
{
  const { lampLight } = await import('./src/glow.js'); const { Color } = await import('three'); const { COLOURS } = await import('./src/style.js');
  const film = (c) => { const mul = (m, x) => m.map((r) => r[0] * x[0] + r[1] * x[1] + r[2] * x[2]); const f = (n) => (n * (n + 0.0245786) - 0.000090537) / (n * (0.983729 * n + 0.432951) + 0.238081); return mul([[1.60475, -0.53108, -0.07367], [-0.10208, 1.10813, -0.00605], [-0.00327, -0.07276, 1.07602]], mul([[0.59719, 0.35458, 0.04823], [0.076, 0.90834, 0.01566], [0.0284, 0.13383, 0.83777]], c.toArray().map((n) => (n * 1.95) / 0.6)).map(f)); };
  for (const [name, hex] of Object.entries(COLOURS)) { if (name === 'Off') continue; const want = new Color(hex).lerp(new Color(1, 1, 1), 0.1).toArray().map((n) => n * 0.92); film(lampLight(new Color(), new Color(hex))).forEach((n, i) => assert(Math.abs(n - want[i]) < 0.03, `${name} comes out wrong: ${n.toFixed(2)}, not ${want[i].toFixed(2)}`)); }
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
  const state = stateAt(R.LEVELS[8]); let job; do job = R.makeJob(state, 'loop', rng); while (job.type !== 'loop');
  assert.equal(job.type, 'loop');
  state.inbox.push(job); R.accept(state, job.id); robot(state, job);
  assert.equal(job.pc.coolant.tested, true);
  job.pc.parts.cooler.screws[5] = false; job.pc.coolant.tested = false;
  assert.equal(R.boot(job.pc).light, 'leak');
  assert.equal(R.endDay(state, rng).puddles, 1);
  assert.deepEqual([job.pc.coolant.level, job.pc.coolant.tested], [0, false]);
}

// A loop from separate parts: only the strict rules stop a player, any other order works, and whatever is joined first, the ring can always be closed.
{
  const base = { case: 'gust', psu: 'brick1000', board: 'basalt', cpu: 'volt7', ram1: 'flux16', ram2: null, ssd: 'dash500', gpu: 'lynx80w', card1: null, card2: null, hdd: null, screen: null, fan1: null, fan2: null, fan3: null, sleeves: null, hub: null, strip1: null, strip2: null, strip3: null, cooler: 'limpet', rad1: 'weir360', rad2: 'weir240', pump: 'otter', tank: 'pickle', fits: 'grip13', tube: 'noodle13' };
  const made = (more) => R.withParts(R.randomPc(1, rng), { ...base, ...more }); const pc = made({}); assert(pc && R.closed(pc)); pc.panel = { on: false, screws: [false, false] };
  assert(!made({ rad1: 'weir360a' }), 'copper met aluminium'); assert(!made({ tube: 'noodle16' }), 'the wrong tube fits'); assert(!made({ tube: 'icicle14' })); assert(made({ fits: 'collar14', tube: 'icicle14' })); assert(!made({ hdd: 'cellar2' })); assert(!made({ cooler: 'tidepool' })); assert(!made({ cooler: 'tower' })); assert(!made({ case: 'bramble', board: 'flintm' }));
  assert(!made({ rad1: null, rad2: null }), 'a loop without a radiator runs'); assert(!made({ pump: null, tank: null, fits: null, tube: null, gpu: 'lynx70' }), 'a block without a pump runs'); assert(!made({ fan1: 'whiff' }), 'a fan went through a radiator'); assert(made({ rad2: null, fan1: 'whiff' }));
  // More radiator is cooler, and the order costs three degrees at most.
  assert(R.temperature(made({ rad2: null, rad1: 'weir240' })) > R.temperature(pc) + 8); const slack = R.temperature(pc); const first = slack; pc.joins = { pump: 'gpu', gpu: 'cooler', cooler: 'rad1', rad1: 'rad2', rad2: 'tank', tank: 'pump' }; assert(Math.abs(R.temperature(pc) - first - 3) <= 1); assert(R.boot(pc).ok);
  // Joined at random, thousands of times, it never gets stuck and never runs the pump dry. Taking any part out and putting it back leaves a way to finish.
  const s = stateAt(TOP); const joinUp = () => { if (!pc.parts.pump) return; for (let n = 0; R.looseEnds(pc).length; n++) { assert(n < 9); const ends = R.targets(pc, 'cable').filter((t) => t.kind === 'end'); assert(ends.length, 'open ports, and nothing to do about them'); const held = { tube: R.pick(ends, rng).slot }; const to = R.targets(pc, 'cable', held).filter((t) => t.kind === 'join'); assert(to.length, `stuck: ${held.tube} ${JSON.stringify(pc.joins)}`); R.act(s, pc, R.pick(to, rng), held); if (R.looseEnds(pc).length && rng() < 0.05) return; } assert(R.closed(pc)); assert.equal(R.joinsOf(pc).tank, 'pump'); };
  for (let i = 0; i < 1500; i++) {
    joinUp(); const slot = R.pick(['pump', 'tube', 'rad1', 'rad2', 'gpu', 'cooler'], rng); if (!pc.parts[slot]) continue; const part = pc.parts[slot]; part.screws.fill(false); if (slot === 'cooler') pc.paste = false;
    const item = R.act(s, pc, R.targets(pc, 'remove').find((t) => t.kind === 'part' && t.slot === slot)); assert.equal(pc.coolant.level, 0); if (rng() < 0.4 && slot !== 'tube') joinUp();
    if (slot === 'cooler') pc.paste = true; const back = R.targets(pc, 'install', item).find((t) => t.kind === 'slot' && t.slot === slot); assert(back, `${slot} will not go back: ${R.whyNotFit(pc, item.id, slot)}`); R.act(s, pc, back, item);
  }
  while (!R.closed(pc)) joinUp(); for (const p of Object.values(pc.parts)) p.screws.fill(true); for (const c of R.neededCables(pc)) pc.cables[c] = true; const go = (want, held) => R.act(s, pc, R.targets(pc, 'install', held).find(want), held);
  // Every way it can go wrong shows itself, and no two that one repair can swap read the same.
  const says = (change) => { const x = structuredClone(pc); change(x); const { light, text } = R.boot(x); assert(R.faultCount(x) > 0 || R.temperature(x) > 100, `nobody notices: ${text}`); assert.notEqual(light, 'ok'); return text; };
  assert(R.canFill(pc)); while (R.canFill(pc)) go((t) => t.kind === 'fill', { coolant: 'red' }); assert(R.boot(pc).ok, R.boot(pc).text); assert.equal(R.faultCount(pc), 0);
  const texts = [says((x) => { x.parts.pump.broken = true; }), says((x) => { delete x.cables.pump; }), says((x) => { x.coolant.murky = true; }), says((x) => { x.coolant.level = 1; }), says((x) => { x.parts.rad1.id = 'weir360a'; }), says((x) => { x.parts.fits.screws[1] = false; }), says((x) => { delete x.parts.rad1; delete x.parts.rad2; x.joins = { pump: 'cooler', cooler: 'gpu', gpu: 'tank', tank: 'pump' }; }), says((x) => { x.paste = false; })]; assert.equal(new Set(texts).size, texts.length);
  // It stands overnight like a kit does, and runs dry when a ring is loose. Nonsense in a shop file is left out.
  s.jobs = [{ ...R.makeJob(s, 'dust', rng), pc, due: 99 }]; assert.equal(R.endDay(s, rng).puddles, undefined); assert(pc.coolant.tested); pc.parts.fits.screws[0] = false; assert.equal(R.endDay(s, rng).puddles, 1); assert.equal(pc.coolant.level, 0);
  assert.deepEqual(R.joinsOf({ ...pc, joins: { pump: 'moon', cooler: 'cooler', rad1: 'pump', gpu: 'rad2', cpu: 'gpu' } }), { gpu: 'rad2' }); assert.deepEqual(R.joinsOf({ ...pc, joins: 7 }), {}); assert(!R.closed({ ...pc, joins: { cooler: 'rad1', rad1: 'cooler', pump: 'tank', tank: 'pump', gpu: 'rad2', rad2: 'gpu' } }));
}
// The water: a faster pump, wider tube and good bends help it along, air and folded bends hold it back, and past a good stream more of it hardly cools any better.
{
  const base = { case: 'gust', psu: 'brick1000', board: 'basalt', cpu: 'volt7', ram1: 'flux16', ram2: null, ssd: 'dash500', gpu: 'lynx80w', card1: null, card2: null, hdd: null, screen: null, fan1: null, fan2: null, fan3: null, sleeves: null, hub: null, strip1: null, strip2: null, strip3: null, cooler: 'limpet', rad1: 'weir360', rad2: 'weir240', pump: 'otter', tank: 'pickle', fits: 'grip13', tube: 'noodle13' };
  const from = R.randomPc(1, rng); const made = (more, change = () => {}) => { const pc = R.withParts(from, { ...base, ...more }); assert(pc); pc.dust = []; pc.on = true; change(pc); return pc; }; const hard = { fits: 'collar14', tube: 'icicle14' }; const bent = (n) => (pc) => { pc.bends = Object.fromEntries(R.stops(pc).map((s) => [s, n])); };
  const [low, mid, high] = ['low', 'mid', 'high'].map((pump) => made({}, (pc) => { pc.pump = pump; })); const [q0, q1, q2] = [low, mid, high].map(R.flowOf); assert(q0 > 60 && q0 < q1 * 0.75 && q1 < q2 && q2 < 350, `${q0} ${q1} ${q2}`); assert(R.temperature(mid) - R.temperature(high) <= 2 && R.temperature(low) > R.temperature(high)); assert(R.noise(low) < R.noise(high));
  assert(R.flowOf(made({ fits: 'grip16', tube: 'noodle16' })) > q1); const [good, plain, folded] = [95, 65, 10].map((n) => R.flowOf(made(hard, bent(n)))); assert(good === plain && folded < plain * 0.5, 'only a folded bend holds the water back'); assert(R.temperature(made(hard, bent(10))) > R.temperature(made(hard, bent(95))) + 3);
  const airy = made({}, (pc) => { pc.coolant.air = 1; }); assert(R.flowOf(airy) < q1 * 0.85 && R.noise(airy) > R.noise(mid)); for (let i = 0; i < 90; i++) R.bleed(airy, 1); assert.equal(R.airIn(airy), 0, 'a good stream clears itself');
  const slow = made({}, (pc) => { pc.coolant.air = 1; pc.pump = 'low'; pc.parts.pump.id = 'manatee'; }); for (let i = 0; i < 300; i++) R.bleed(slow, 1); assert(R.airIn(slow) > 0.4, 'a slow stream cannot empty a radiator at the top'); R.rock(slow); R.rock(slow); assert.equal(R.airIn(slow), 0);
  assert.equal(R.flowOf(made({}, (pc) => { delete pc.joins.pump; })), 0); assert.equal(R.flowOf(made({}, (pc) => { pc.coolant.level = 0; })), 0); for (const odd of [NaN, 'x', -5, 1e9, null]) assert(Number.isFinite(R.temperature(made({}, (pc) => { pc.coolant.air = odd; pc.pump = odd; }))), 'nonsense in a shop file');
  // Cards: on air they run warm, with a radiator of their own cooler, and on the loop cooler still. Two radiators never share a place.
  const dry = { cooler: 'tower', rad1: null, rad2: null, pump: null, tank: null, fits: null, tube: null, fan1: null, fan2: null }; const heat = (more) => R.cardHeat(made({ ...dry, ...more })); assert(heat({ gpu: 'tiger90' }) > heat({ gpu: 'tiger90h' }) + 6); assert(R.cardHeat(mid) < heat({ gpu: 'lynx80h' }));
  const two = made({ ...dry, cooler: 'drift360', gpu: 'tiger90h' }); assert.deepEqual([two.parts.cooler.at, two.parts.gpu.at], ['top', 'front']); assert.equal(R.withParts(from, { ...base, ...dry, cooler: 'drift360', gpu: 'tiger90h', fan3: 'whiff' }), null); assert.equal(R.withParts(from, { ...base, ...dry, gpu: 'tiger90h', case: 'crate' }), null);
  // A cooler without a fan needs a breeze, and says so in its own words.
  const calm = made({ ...dry, cooler: 'menhir', gpu: 'pika60', cpu: 'volt5' }); assert(R.temperature(calm) > R.temperature(made({ ...dry, cooler: 'menhir', gpu: 'pika60', cpu: 'volt5', fan1: 'moth', fan2: 'moth' })) + 10); assert(!R.neededCables(calm).includes('fan')); calm.parts.cpu.id = 'volt9'; assert.match(R.boot(calm).text, /does not move/); calm.paste = false; assert.doesNotMatch(R.boot(calm).text, /does not move/);
}
// Bending: every fault comes from something the player did. Good bends pay, bad ones still hold water, and nobody has to do it twice.
{
  let phase = 0; const heat = (b, seconds) => { b.gun = true; for (let t = 0; t < seconds; t += 0.05) { phase += 0.05; b.at = 0.5 - 0.5 * Math.cos(phase * 2.4); B.warm(b, 0.05); } b.gun = false; }; const cool = (b) => { for (let i = 0; !B.isSet(b); i++) { assert(i < 200); B.warm(b, 0.05); } };
  const b = B.newTube(3); assert.equal(B.bendTo(b, 90), false, 'a cold tube moved'); assert.equal(b.angle, 0); assert.equal(B.letGo(b), null);
  let secs = 0; while (Math.min(...b.heat) < 80) { assert(secs < 12, 'it takes for ever to get warm'); heat(b, 0.5); secs += 0.5; } b.gun = true; assert(b.burnt < 118, `an even sweep burnt it: ${b.burnt}`); assert(B.bendTo(b, 91)); b.gun = false; assert.equal(B.letGo(b), null); assert(b.angle < 91, 'it did not open up');
  while (Math.min(...b.heat) < 80) heat(b, 0.5); B.bendTo(b, 90); cool(b); assert.equal(B.bendTo(b, 80), false, 'it moved after it had set'); const score = B.letGo(b); assert(score >= 90, `a careful bend got ${score}`); assert(B.canRepeat(b)); B.repeat(b); assert(B.isDone(b)); assert.equal(B.scoreOf(b), score);
  const grade = (more) => B.grade({ kink: 0, burnt: 100, angle: 90, ...more }); assert.equal(grade({}), 100); assert(grade({ kink: 30 }) < 60 && grade({ burnt: 160 }) < 60 && grade({ angle: 70 }) < 60 && grade({ kink: 33, burnt: 400, angle: 20 }) === 10); assert.match(B.verdict({ kink: 0, burnt: 160, angle: 90 }), /bubbles/); assert.match(B.verdict({ kink: 30, burnt: 100, angle: 90 }), /cold/);
  const lazy = B.newTube(4); assert(!B.canRepeat(lazy)); B.readyMade(lazy); assert.equal(B.scoreOf(lazy), 65); for (const x of [b, lazy, B.newTube(2), B.newTube(2, 80)]) assert(!/undefined|NaN/.test(B.bendHtml(x))); assert(!/undefined|NaN/.test(B.tubePicture({ ...B.newTube(1), angle: 120, heat: [0, 50, 90, 130, 200], burnt: 200, kink: 20 })));
  const pay = (grade) => { const s = stateAt(TOP, { cash: 20000 }); let job; const dice = seeded(77); do job = R.makeJob(s, 'plumb', dice); while (!job.goals.hard); s.inbox.push(job); R.accept(s, job.id); robot(s, job); job.pc.bends = Object.fromEntries(Object.keys(job.pc.joins).map((k) => [k, grade])); assert.equal(R.craft(job.pc), grade); return R.finish(s, job).glass; };
  assert.equal(pay(65), 0); assert(pay(80) > 0 && pay(95) > pay(80));
}

// Parts come in boxes. Nothing is in the stock before its box has been cut open, and what a client sends stays theirs.
{
  const s = stateAt(TOP); s.cash = 1e4; s.items = []; assert.equal(R.buy(s, ['puck', 'pika60'], 'fast'), ''); assert.deepEqual([s.items.length, s.boxes.length, s.orders.length], [0, 1, 0]);
  R.buy(s, ['gale'], 'slow'); R.buy(s, ['puck'], 'slow'); assert.equal(s.boxes.length, 1, 'a box came before the night'); s.jobs = []; R.endDay(s, rng); assert.deepEqual([s.boxes.length, s.orders.length, s.items.length], [3, 0, 0], 'one box for each order');
  assert.deepEqual(R.openBox(s, s.boxes[0].id).parts, ['puck', 'pika60']); assert.deepEqual(s.items.map((i) => i.id), ['puck', 'pika60']); assert.equal(R.openBox(s, -1), null); assert.equal(s.boxes.length, 2);
  const kit = { cpu: 'volt5', gpu: 'pika60' }; const job = { ...R.makeJob(s, 'dust', rng), name: 'Mei', goals: { kit } }; s.inbox.push(job); R.accept(s, job.id); const box = s.boxes.at(-1); assert.deepEqual([box.shop, box.keep], ['Mei', job.id]); R.openBox(s, box.id); assert.equal(s.items.filter((i) => i.keep === job.id).length, 2);
  // Shops from before the boxes: one plain list on order, and no boxes at all.
  const old = JSON.parse(JSON.stringify(s)); delete old.boxes; old.orders = ['gale', 'puck']; const file = R.fromFile(JSON.stringify({ firstBoot: 1, shop: old }), rng); assert.deepEqual([file?.orders, file?.boxes], [[['gale', 'puck']], []]);
}
// What comes out of a customer's PC is theirs until the PC has gone home. Your own parts stay yours, also after a visit to it.
{
  const s = stateAt(TOP); s.cash = 1e4; s.jobs = []; s.items = []; let job; do job = R.makeJob(s, 'dust', rng); while (!job.pc.parts.gpu || R.twoSided(job.pc)); s.inbox.push(job); R.accept(s, job.id); job.pc.panel = { on: false, screws: [false, false] };
  const out = () => { for (let t; job.pc.parts.gpu && (t = R.targets(job.pc, 'remove').find((x) => x.slot === 'gpu'));) R.act(s, job.pc, t); return s.items.at(-1); };
  const theirs = out(); assert.equal(R.ownerOf(theirs), job.id); const { cash } = s; R.sell(s, theirs); assert.deepEqual([s.cash, s.items.includes(theirs)], [cash, true], 'a part was sold before its PC went home'); assert(R.isElses(theirs, { id: -1 }) && !R.isElses(theirs, job));
  const mine = { id: theirs.id, used: false, broken: false }; s.items.push(mine); R.act(s, job.pc, R.targets(job.pc, 'install', mine).find((t) => t.slot === 'gpu'), mine); assert.equal(R.ownerOf(out()), undefined, 'a new part became the customer\'s');
  const old = JSON.parse(JSON.stringify(s)); for (const p of Object.values(old.jobs[0].pc.parts)) delete p.from; assert.equal(R.upgradeSave(old, rng).jobs[0].pc.parts.cpu.from, job.id, 'an older shop forgets whose parts they are');
  R.giveUp(s, job); assert.equal(R.ownerOf(theirs), undefined); R.sell(s, theirs); assert(!s.items.includes(theirs), 'it should be yours by now');
}

// A part that has left the game takes its PC with it, and nothing else.
{
  const state = stateAt(R.LEVELS[4]); for (const t of ['dust', 'virus', 'ram']) state.inbox.push(R.makeJob(state, t, rng)); R.endDay(state, rng); state.inbox = state.inbox.filter((j) => j.pc.parts.cpu);
  const [first] = state.inbox; R.accept(state, state.inbox[1].id); const safe = state.inbox.length - 1;
  first.pc.parts.gpu = { id: 'gone', screws: [] }; state.jobs[0].pc.parts.cpu.id = 'gone';
  state.items.push({ id: 'gone' }, { id: 'pika60', used: true }); state.orders.push('gone', 'puck');
  const open = R.upgradeSave(JSON.parse(JSON.stringify(state)), rng);
  assert.deepEqual([open.inbox.length, open.jobs.length, open.bench, open.items.length, open.orders], [safe, 0, null, 1, [['puck']]]);
}

// "Fits" means the whole PC still goes together around a new case or board, and nothing that works is hidden.
{
  const rng = seeded(41); let yes = 0; let no = 0; const around = Object.keys(PARTS).filter((id) => ['case', 'board'].includes(PARTS[id].type));
  for (let i = 0; i < 40; i++) {
    const pc = R.randomPc(10, rng);
    for (const id of around) {
      const next = R.withParts(pc, { [PARTS[id].type]: id }); if (next) assert(R.suits(pc, id), `${id} works, and is hidden`);
      if (!R.suits(pc, id)) { no++; continue; } yes++;
      const built = { ...pc, parts: { ...pc.parts, [PARTS[id].type]: { id } } };
      for (const s of R.SLOT_IDS) if (built.parts[s]) { const { [s]: _, ...parts } = built.parts; assert.equal(R.whyNotFit({ ...built, parts }, built.parts[s].id, s), '', `${id} was said to fit`); }
    }
  }
  assert(yes > 100 && no > 100); assert(R.suits(R.emptyPc(), 'crate') && R.suits(R.emptyPc(), 'moss'), 'an empty PC rules nothing out');
}

// Half-empty PCs: every part can be looked up in the shop and in the drawer, whatever has been taken out.
{
  const rng = seeded(83); const all = Object.keys(PARTS).filter((id) => !PARTS[id].made); const tight = Object.keys(PARTS).filter((id) => PARTS[id].thickBig); assert(tight.length);
  for (const box of tight) {
    let pc; do pc = R.randomPc(10, rng); while (pc.parts.case.id !== box); pc.panel.on = false; delete pc.parts.gpu;
    const { psu } = pc.parts; const why = () => all.map((id) => { R.suits(pc, id); return R.whyNowhere(pc, id); }); why(); delete pc.parts.psu; assert(why().some((w) => /mm too thick for/.test(w) && !/power supply/.test(w)), 'no card is too thick'); pc.parts.psu = psu;
    for (let t; (t = R.targets(pc, 'remove').filter((x) => x.slot !== 'case')).length;) { R.act({ tools: ['auto'], items: [] }, pc, t[Math.floor(rng() * t.length)]); why(); }
  }
}

// A mini PC comes as a kit. Its board stays in it, its brick lies on the table, and taking it apart never makes a new brick.
{
  const s = stateAt(TOP); s.tools = ['auto']; const rng = seeded(47);
  for (const box of Object.keys(PARTS).filter((id) => PARTS[id].kit)) {
    const { kit } = PARTS[box]; const pc = R.emptyPc(); const put = (id, slot) => { const item = { id, broken: false, used: false }; s.items.push(item); assert.equal(R.whyNotFit(pc, id, slot), '', `${id} in ${box}`); R.act(s, pc, R.targets(pc, 'install', item).find((t) => t.kind === 'slot' && t.slot === slot), item); for (let t; (t = R.targets(pc, 'install').find((x) => x.kind === 'screw'));) R.act(s, pc, t); };
    const out = (slot) => { for (let t; (t = R.targets(pc, 'remove').find((x) => x.slot === slot));) { const item = R.act(s, pc, t); if (item) return item; } assert.fail(`${slot} of ${box} is stuck`); };
    put(box, 'case'); const inside = { case: box, ...kit }; if (!kit.cpu) delete inside.cooler; assert.deepEqual(R.partIds(pc), inside); assert.equal(s.items.some((i) => i.id === kit.cooler), !!kit.cooler && !kit.cpu); const { socket, ram } = PARTS[kit.board];
    if (!kit.cpu) { put({ E1: 'ember5g', K1: 'kestrel5g' }[socket], 'cpu'); R.act(s, pc, R.targets(pc, 'install', 'paste')[0], 'paste'); const loose = s.items.findIndex((i) => i.id === kit.cooler); if (loose >= 0) s.items.splice(loose, 1); put(kit.cooler || 'puck', 'cooler'); }
    if (!kit.ram1) put(ram.startsWith('DDR4') ? 'swift16s' : 'flux16s', 'ram1'); put('dash500', 'ssd'); for (let t; (t = R.targets(pc, 'cable')[0]);) R.act(s, pc, t);
    assert(R.boot(pc).ok, `${box} does not start: ${R.boot(pc).text}`); assert.equal(R.neatness(pc), 1); R.plugAll(pc); assert(R.pressPower(pc).ok && R.usable(pc), `${box} cannot be used`);
    for (const id of ['pika40', 'whiff', 'glowline', 'hub', 'sleeveb', 'slatei', 'brick450s', 'swift16', 'tower']) assert(R.whyNowhere(pc, id) && !R.suits(pc, id), `${id} goes in ${box}`);
    assert(R.whyNotTouch({ ...pc, panel: { on: false } }, 'remove', 'board').includes('kit')); assert(!R.targets(pc, 'remove').some((t) => ['case', 'board'].includes(t.slot)));
    if (!kit.ram1) out('ram1'); out('ssd'); if (!kit.cpu) { out('cooler'); out('cpu'); } const brick = out('psu'); assert.equal(brick.id, kit.psu); const empty = out('case'); assert.deepEqual(R.partIds(pc), {}); assert.deepEqual(pc.cables, {});
    R.act(s, pc, R.targets(pc, 'install', empty).find((t) => t.slot === 'case'), empty); assert(!pc.parts.psu && pc.parts.board && !pc.parts.case.holds, `${box} grew a new brick`); assert.equal(R.whyNotFit(pc, brick.id, 'psu'), '');
    // What stays in the case is still its owner's when it comes back. A list of places is how older shops kept it.
    const back = (item) => R.act(s, pc, R.targets(pc, 'install', item).find((t) => t.slot === 'case'), item); put(brick.id, 'psu'); pc.parts.psu.from = 77; const shut = out('case'); shut.from = 77; back(shut); assert.equal(pc.parts.psu.from, 77, `the brick of ${box} is nobody's`);
    const sold = out('case'); delete sold.from; back(sold); assert.equal(pc.parts.psu.from, undefined, 'a part belongs to somebody who has left'); const old = out('case'); old.holds = Object.keys(old.holds); back(old); assert(pc.parts.board && pc.parts.psu); { const odd = out('case'); odd.holds.board.id = 'nonsense'; const read = R.fromFile(R.toFile(s), seeded(1)); assert(read && !read.items.some((i) => JSON.stringify(i.holds || {}).includes('nonsense'))); odd.holds.board.id = kit.board; back(odd); }
    const file = R.fromFile(R.toFile(s), rng); assert(file && file.items.length === s.items.length);
  }
  for (const id of ['brick90p', 'pipfan', 'swift8s', 'bentoeb', 'pipc5']) { let pc; do pc = R.randomPc(10, rng); while (PARTS[pc.parts.case.id].kit); const { type } = PARTS[id]; const slot = type === 'ram' ? 'ram1' : type; delete pc.parts[slot]; assert(R.whyNotFit(pc, id, slot), `${id} goes in a tower`); }
  const j = R.makeJob(s, 'lounge', rng); assert(j); let kits = 0; for (let i = 0; i < 60; i++) { const x = R.makeJob(s, 'lounge', rng); if (!PARTS[x.plan.case].kit) continue; kits++; s.jobs.push(Object.assign(x, { due: s.day })); s.cash = 9e4; robot(s, x); s.jobs.pop(); } assert(kits > 2, 'no kit ever fits the job');
}

// A customer's part goes back to that customer only, and its mark does not outlive the job.
{
  const s = stateAt(TOP); const [a, b] = ['mend', 'dust'].map((type) => { const j = R.makeJob(s, type, seeded(43)); s.inbox.push(j); assert.equal(R.accept(s, j.id), ''); return j; }); const theirs = { id: 'pika60', used: true, keep: a.id };
  assert.deepEqual([R.isElses(theirs, a), R.isElses(theirs, b), R.isElses({ id: 'pika60' }, b)], [false, true, false]);
  s.items.push(theirs, { id: 'pika60', used: true, keep: 999 }); assert.deepEqual(R.upgradeSave(JSON.parse(JSON.stringify(s))).items.map((i) => i.keep), [a.id, undefined], 'a part belongs to nobody');
}

// A school PC that is late counts for the order it came with, and never for the next one.
{
  const rng = seeded(47); const s = stateAt(TOP, { cash: 20000 }); do { s.school = null; s.inbox = []; R.endDay(s, rng); } while (s.event?.id !== 'school');
  const job = s.inbox.find((j) => j.school); assert.equal(job.school, s.school.by); assert.equal(R.accept(s, job.id), '');
  const older = JSON.parse(JSON.stringify(s)); older.jobs[0].school = true; assert.equal(R.upgradeSave(older).jobs[0].school, s.school.by, 'an order from an older save lost its PCs');
  s.school = { done: 0, by: s.school.by + 9, bonus: 500 }; robot(s, job); assert(R.finish(s, job)); assert.equal(s.school.done, 0, 'an old PC counted for a new order');
}

// A capacitor that was fine cannot be paid for past the overdraft. Mending a bad one is always possible.
{
  const s = stateAt(TOP, { cash: R.OVERDRAFT + R.CAP_PRICE }); const item = { id: 'pika60', broken: true, caps: ['plain', 'dusty', 'burst'] };
  assert.equal(R.solder(s, item, 0), false); assert.equal(s.cash, R.OVERDRAFT); assert.equal(R.solder(s, item, 1), null); assert.deepEqual([s.cash, item.caps[1]], [R.OVERDRAFT, 'dusty']);
  assert.equal(R.solder(s, item, 2), true); assert.equal(item.broken, false);
}

// In a sandwich the card hangs behind the board: each side shows its own work, and a thick card leaves less room for the cooler.
{
  const rng = seeded(61); const s = stateAt(TOP); const build = (plan) => { for (let i = 0; i < 4000; i++) { const pc = R.withParts(R.randomPc(10, rng), { fan1: null, fan2: null, fan3: null, ...plan }); if (pc) return Object.assign(pc, { panel: { on: false, screws: [false, false] } }); } return assert.fail('nothing fits'); };
  const pc = build({ case: 'toastie', gpu: 'pika60', cooler: 'flapjack' }); const slots = (turned, mode = 'remove') => { pc.turned = turned; return R.targets(pc, mode).map((t) => t.slot); };
  assert(R.twoSided(pc) && !slots(false).includes('gpu') && slots(false).includes('psu')); assert(slots(true).every((x) => x === 'gpu') && slots(true).length);
  assert.match(R.whyNotFit({ ...pc, parts: { ...pc.parts, gpu: undefined } }, 'lynx70q', 'gpu'), /pushes the wall \d+ mm/); const { cooler, ...open } = pc.parts; assert.match(R.whyNotFit({ ...pc, parts: open }, 'disc', 'cooler'), /beside that card/); assert.equal(R.whyNotFit({ ...pc, parts: { ...open, gpu: undefined } }, 'disc', 'cooler'), '');
  // The riser comes with the case. Loose, it looks just like a dead card, and it is found on the side of the card.
  assert(R.boot(pc).ok); delete pc.cables.riser; assert.equal(R.boot(pc).light, 'vga'); assert.equal(R.faultCount(pc), 1); assert.deepEqual([slots(false, 'cable').includes('riser'), slots(true, 'cable')], [false, ['riser']]);
  R.act(s, pc, R.targets(pc, 'cable')[0]); assert(R.boot(pc).ok); assert(R.neededCables(build({ case: 'mantel' })).includes('riser') && !R.neededCables(build({ case: 'crate' })).includes('riser'));
  for (const id of ['paperback', 'panino']) { assert.equal(R.suits(build({ case: id }), 'whiff'), false); assert.match(R.whyNotFit(build({ case: id }), 'whiff', 'fan1'), /too slim/); }
  let loose = 0; for (let i = 0; i < 1500 && !loose; i++) { const j = R.makeJob(s, 'diagnose', rng); if (PARTS[j.pc.parts.case.id].shape && !j.pc.cables.riser && j.pc.parts.gpu) { loose++; robot(s, j); assert(R.finish(s, Object.assign(j, { due: s.day }))); } } assert(loose, 'no riser ever comes loose');
}

// Some people have no graphics card. A dead one can simply be left out when the processor draws well enough, and the living room wants none at all.
{
  const rng = seeded(67); const s = stateAt(TOP, { cash: 90000 }); const kinds = { free: 0, bought: 0 }; let without = 0;
  for (let i = 0; i < 400; i++) { const pc = R.randomPc(10, rng); if (!pc.parts.gpu) { without++; assert(R.canDraw(pc) && R.boot({ ...pc, dust: [] }).ok); } } assert(without > 5 && without < 100);
  for (let i = 0; i < 60; i++) { const j = R.makeJob(s, 'letters', rng); if (j.type !== 'letters') continue; assert.equal(R.boot(j.pc).light, 'vga'); kinds[j.deposit ? 'bought' : 'free']++; assert.equal(!j.deposit, !!PARTS[j.pc.parts.cpu.id].graphics); } assert(kinds.free && kinds.bought);
  const j = R.makeJob(s, 'lounge', rng); assert(PARTS[j.plan.case].size === 'ITX' && !j.plan.gpu && PARTS[j.plan.cpu].graphics >= 20); s.jobs.push(Object.assign(j, { due: s.day })); robot(s, j); j.pc.parts.gpu = { id: 'pika40', screws: [true] }; assert(R.checklist(j).some((c) => c.text.startsWith('No graphics card') && !c.ok));
  const w = R.makeJob(s, 'render', rng); assert(PARTS[w.plan.gpu].vram >= w.goals.vram); for (let i = 0; i < 300; i++) assert(!PARTS[R.randomPc(10, rng).parts.gpu?.id]?.vram, 'an everyday customer has a card for work');
}

// 40% boards: two shapes, on the mat and in the shop, and people who ask for one.
{
  const grid = KB.keysOf('g40').keys; assert.equal(grid.length, 47); assert.equal(new Set(grid.map((k) => k.code)).size, 47); assert.deepEqual([KB.keysOf('g40').w, KB.keysOf('g40').h], [12, 4]); assert(new Set(grid.filter((k) => k.w === 1).map((k) => k.x % 1)).size === 1, 'the grid is crooked');
  const tiny = R.DESK_WISHES.tiny.ok; assert.deepEqual(['crumb', 'muffin', 'biscuit'].map((id) => tiny(PARTS[id])), [true, true, false]);
}

// Popularity follows the latest reviews, both ways.
{
  const of = (...ratings) => R.popularity({ ratings }); const many = (n, stars) => Array(n).fill(stars);
  assert.deepEqual([of(), of(...many(30, 5)), of(...many(200, 5)), of(...many(30, 1))], [0, 100, 100, 0]); assert(of(...many(10, 5)) < 40, 'a few reviews made a name'); assert(of(...many(30, 5), 1, 1, 1) < 92); assert.equal(of(1, 1, 1, ...many(30, 5)), 100, 'old mistakes are never forgotten');
}

// Projects: an offer comes to a popular shop, the parts come with every PC and stay theirs, and the end is a bonus or a bad review.
{
  const rng = seeded(71); const offered = (ratings, xp = TOP) => { const s = stateAt(xp, { cash: 5000, ratings }); for (let d = 0; d < 60; d++) { R.endDay(s, rng); s.ratings = [...ratings]; const m = s.mails.find((x) => R.standing(s, x)); if (m) return [s, m]; } return [s, null]; };
  assert.equal(offered(Array(10).fill(5))[1], null, 'an unknown shop got a project'); assert.equal(offered(Array(30).fill(5), 100)[1], null, 'a beginner got a project');
  const [s, m] = offered(Array(30).fill(5)); assert(m); assert.equal(R.sign(s, m.id), ''); assert.notEqual(R.sign(s, m.id), '', 'signed twice'); const { total, by, bonus } = s.contract; const mine = () => s.inbox.filter((j) => j.contract); assert.equal(mine().length, total);
  assert.deepEqual(R.fromFile(R.toFile(s)), JSON.parse(JSON.stringify(s)), 'a project changed on its way through a file'); s.jobs = []; s.items = []; s.tools.push('shelf');
  const [first] = mine(); assert.equal(R.accept(s, first.id), ''); R.openBox(s, s.boxes.at(-1).id); const box = s.items.filter((i) => i.keep === first.id); assert.equal(box.length, Object.keys(first.goals.kit).length); const { cash } = s; R.sell(s, box[0]); assert.equal(s.cash, cash, 'their parts were sold');
  R.giveUp(s, first); R.accept(s, first.id); assert.equal(s.boxes.length, 1); R.giveUp(s, first); assert.equal(s.boxes.length, 0, 'their box stayed behind'); assert.deepEqual([s.items.length, s.jobs.length, mine().length, s.cash, s.ratings.length], [0, 0, total, cash, 30], 'putting one aside should cost nothing'); s.school = null;
  let paid = 0; for (const j of mine()) { assert.equal(R.accept(s, j.id), ''); robot(s, j); const d = R.finish(s, j); paid += d.bonus; assert.equal(s.items.length, 0, 'something stayed behind'); } assert.deepEqual([paid, s.contract, s.tally.contracts, s.ratings.at(-1)], [bonus, null, 1, 5]); assert(by > s.day);
  const [late, n] = offered(Array(30).fill(5)); R.sign(late, n.id); late.jobs = []; const [one] = late.inbox.filter((j) => j.contract); R.accept(late, one.id); let news; do news = R.endDay(late, rng); while (late.contract); assert(news.contract); assert.deepEqual([late.jobs.some((j) => j.contract), late.inbox.some((j) => j.contract), [...late.items, ...late.boxes].some((i) => i.keep), late.reviews.some((r) => r.stars === 1)], [false, false, false, true]);
  // Parts you added yourself come back, when a PC is put aside and when the time is up. What is shipped goes with the client.
  for (const end of ['aside', 'late']) { const [q, o] = offered(Array(30).fill(5)); R.sign(q, o.id); q.jobs = []; q.items = []; const j = q.inbox.find((x) => x.contract); R.accept(q, j.id); R.openBox(q, q.boxes.at(-1).id); const box = q.items.pop(); j.pc.parts[Object.keys(j.goals.kit).find((x) => j.goals.kit[x] === box.id)] = { ...box, screws: [] }; j.pc.parts.hub = { id: 'hub', used: false, broken: false, screws: [] };
    if (end === 'aside') R.giveUp(q, j); else while (q.contract) R.endDay(q, rng); assert.deepEqual(q.items.filter((i) => i.id === 'hub'), [{ id: 'hub', used: false, broken: false }], `your own part was lost: ${end}`); assert(!q.items.some((i) => i.keep), 'their parts were left behind'); }
  { const [q, o] = offered(Array(30).fill(5)); R.sign(q, o.id); q.jobs = []; R.accept(q, q.inbox.find((x) => x.contract).id); const f = JSON.parse(R.toFile(q)); f.shop.contract = null; const open = R.fromFile(JSON.stringify(f)); assert(!open.jobs.some((x) => x.contract) && !open.inbox.some((x) => x.contract), 'PCs of a project that does not exist'); }
  const [gone, g] = offered(Array(30).fill(5)); R.sign(gone, g.id); for (const j of gone.inbox) if (j.contract) j.goals.kit.cpu = 'gone'; assert.equal(R.upgradeSave(JSON.parse(JSON.stringify(gone))).contract, null, 'a project with parts that no longer exist goes on');
}

// Mail comes all day long: a few jobs in the morning, the rest spread out, never into a full box, and nothing is lost when you go home early.
for (const xp of [0, R.LEVELS[4], TOP]) {
  const s = stateAt(xp); let jobs = 0; let morning = 0; const days = 60;
  for (let d = 0; d < days; d++) {
    s.inbox = []; s.jobs = []; s.callers = []; R.endDay(s, rng); if (d % 2) morning += s.inbox.filter((j) => !j.contract && !j.school).length; const times = s.later.map((x) => x.at); assert.deepEqual(times, [...times].sort((a, b) => a - b)); assert(times.length >= 3 && times[0] > R.OPEN && times.at(-1) < R.CLOSE - 60);
    assert.deepEqual(R.bringMail(s), [], 'mail came before its time'); if (d % 2) { jobs += times.length; continue; } // this day they go home early
    for (s.time = R.OPEN; s.time < R.CLOSE; s.time += 30) { const come = R.bringMail(s); jobs += come.length; for (const j of come) assert(!R.rushMissed(s, j) && s.inbox.includes(j)); s.inbox = []; }
  }
  assert(jobs / days >= 3.3 && morning / (days / 2) < 4, `${jobs / days} jobs came during the day, and ${morning / (days / 2)} in the morning`); assert.equal(R.fromFile(R.toFile(s))?.later.length, s.later.length);
}
{ const s = stateAt(TOP); while (R.bringMail(s, true).length || s.inbox.length < 8) R.endDay(s, rng); assert(s.inbox.filter((j) => !j.contract && !j.school && !j.tale).length <= 8); { const told = s.inbox.filter((j) => j.tale).map((j) => j.name); assert.equal(new Set(told).size, told.length, 'one regular tells two parts at once'); }; }
// Expansion cards: a thick graphics card covers a slot, the smallest boards have none, and every cause of trouble looks different.
{
  const base = { case: 'gust', psu: 'brick1000', board: 'basalt', cpu: 'volt5', cooler: 'tower', ram1: 'flux16', ram2: null, ssd: 'dash500', gpu: 'lynx70', card1: null, card2: null, fan1: null, fan2: null, fan3: null, sleeves: null, hub: null, strip1: null, strip2: null, strip3: null };
  const made = (more) => { const pc = R.withParts(R.randomPc(1, rng), { ...base, ...more }); if (pc) pc.panel = { on: false, screws: [false, false] }; return pc; };
  assert(made({ card1: 'pigeon', card2: 'nightjar' })); assert(!made({ gpu: 'tiger90', card1: 'pigeon' })); assert(made({ gpu: 'tiger90', card2: 'pigeon' }), 'the lower slot is always free');
  assert(made({ board: 'flintm', gpu: 'tiger85', card1: 'pigeon' })); assert(!made({ board: 'flintm', card1: 'pigeon' }), 'a thick card covers the only slot'); assert(!made({ board: 'flintm', gpu: 'tiger85', card2: 'pigeon' })); assert(!made({ board: 'flinti', card1: 'pigeon' }));
  const full = made({ card1: 'pigeon' }); delete full.parts.gpu; assert(/slot of Pigeon/.test(R.whyNowhere(full, 'tiger90'))); assert.equal(R.whyNowhere(full, 'lynx70'), ''); assert(R.suits(made({ gpu: 'tiger90', card2: 'nightjar' }), 'pigeon')); assert(!R.suits(made({ board: 'flinti' }), 'pigeon'));
  const plain = made({}); assert.equal(R.linkOf(plain, 'wifi').state, 'none'); assert.equal(R.linkOf(plain, 'sound').rate, 90); assert.equal(R.linkOf(made({ board: 'veil' }), 'wifi').rate, 1200); assert.equal(R.linkOf(made({ board: 'veil', card1: 'pigeonx' }), 'wifi').rate, 2400);
  const pc = made({ card1: 'nightjar', card2: 'pigeon' }); const at = (kind) => R.linkOf(pc, kind).state; assert.equal(at('sound'), 'ok'); pc.cables.card1 = false; assert.equal(at('sound'), 'bare'); assert(R.targets(pc, 'back').some((t) => t.kind === 'wire' && t.slot === 'card1' && /speakers/.test(t.label))); pc.parts.card1.broken = true; assert.equal(at('sound'), 'dead'); pc.parts.card1.crooked = true; assert.equal(at('sound'), 'lost'); R.flipLink(pc, 'sound'); assert.equal(at('sound'), 'off'); assert.equal(at('wifi'), 'ok'); assert(R.boot(pc).ok, 'a card never stops a PC from starting');
  // Taking a crooked card out and putting it back sets it straight, and it still has to work when an ordinary job goes back.
  const s = stateAt(TOP); pc.parts.card1.screws = [false]; const card = R.act(s, pc, R.targets(pc, 'remove').find((t) => t.slot === 'card1' && t.kind === 'part')); assert(!card.crooked && card.broken);
  const job = { pc: made({ card1: 'nightjar' }), goals: { clean: true }, before: { card1: 'nightjar' }, type: 'dust' }; job.pc.verified = true; const still = () => R.checklist(job).find((c) => /^Sound still/.test(c.text)).ok; assert(still()); delete job.pc.parts.card1; assert(!still());
  const causes = new Set(); for (let i = 0; i < 1000 && causes.size < 10; i++) { const j = R.makeJob(stateAt(TOP), 'complaint', rng); /* the rarest is one in 27 */ if (j.type === 'complaint') causes.add(Object.keys(j.goals.cards)[0] + R.linkOf(j.pc, Object.keys(j.goals.cards)[0]).state); } assert.equal(causes.size, 10, [...causes].join());
}
// Big drives need a bay, leave no room for a water loop, and can be heard. Small screens need a wall to hang on.
{
  const base = { case: 'gust', psu: 'brick1000', board: 'basalt', cpu: 'volt5', cooler: 'tower', ram1: 'flux16', ram2: null, ssd: 'dash500', gpu: 'lynx70', card1: null, card2: null, hdd: null, screen: null, fan1: null, fan2: null, fan3: null, sleeves: null, hub: null, strip1: null, strip2: null, strip3: null };
  const made = (more) => { for (let i = 0; i < 9; i++) { const pc = R.withParts(R.randomPc(1, rng), { ...base, ...more }); if (pc) return pc; } return null; }; const itx = { case: 'satchel', board: 'flinti', gpu: 'lynx70m' };
  assert(made({ hdd: 'cellar16' })); assert(made(itx)); assert(!made({ ...itx, hdd: 'cellar2' })); assert(made({ cooler: 'tidepool' })); assert(!made({ cooler: 'tidepool', hdd: 'cellar2' }));
  assert(R.noise(made({ cooler: 'monolith', gpu: 'lynx70q', psu: 'hush1200', hdd: 'cellar16' })) > R.noise(made({ cooler: 'monolith', gpu: 'lynx70q', psu: 'hush1200', hdd: 'cellar8q' })));
  const pc = made({ hdd: 'cellar4' }); assert.equal(R.linkOf(pc, 'space').rate, 4000); assert.equal(R.linkOf(pc, 'sound').rate, 90); pc.cables.hdd = false; assert.equal(R.linkOf(pc, 'space').state, 'bare'); assert(R.boot(pc).ok);
  assert(made({ screen: 'billboard' })); assert(made({ ...itx, screen: 'postcard' })); assert(!made({ ...itx, screen: 'billboard' })); assert(R.whyNowhere({ ...R.emptyPc(), parts: { case: { id: 'toastie' } } }, 'postcard'));
  const lit = made({ screen: 'postcard' }); assert(R.screenLit(lit)); lit.cables.screen = false; assert(!R.screenLit(lit));
  const slow = { pc: made({ ssd: 'stroll1000' }), goals: { clean: true }, before: { ssd: 'dash500' }, type: 'dust' }; assert(!R.checklist(slow).find((c) => /weaker/.test(c.text)).ok, 'a slower drive is a weaker one');
  for (const [id, p] of Object.entries(PARTS)) if (p.type === 'ssd') assert(p.mbs > 0, id);
}
// A type of job stays away until three others have come in. With only three types, it never comes twice in a row. Special days have their own mix.
for (const [xp, apart] of [[0, 1], [R.LEVELS[1], 3], [TOP, 3]]) {
  const s = { ...R.newGame(rng), xp }; let came = []; let looked = 0;
  for (let d = 0; d < 60; d++) {
    R.endDay(s, rng); if (s.event) { came = []; s.recent = []; }
    const day = [...s.callers, ...s.later].sort((a, b) => a.at - b.at).map((c) => c.job.type); const list = [...came, ...s.recent.slice(-3), ...day];
    if (!s.event) day.forEach((type, i) => { looked++; const k = list.length - day.length + i; assert(!list.slice(Math.max(0, k - apart), k).includes(type), `${type} came back too soon at ${xp} xp: ${list}`); });
    for (s.time = R.OPEN; s.time < R.CLOSE; s.time += 5) { R.bringMail(s); while (R.atCounter(s).caller) R.refuseCaller(s); s.inbox = s.inbox.filter((j) => j.contract); }
  }
  assert(looked > 100);
}
{ const s = stateAt(TOP); const old = JSON.parse(JSON.stringify(s)); delete old.recent; assert.deepEqual(R.upgradeSave(old).recent, []); const file = JSON.parse(R.toFile(s)); delete file.shop.recent; assert(R.fromFile(JSON.stringify(file)), 'a file from before jobs took turns'); }
// The side panel comes off and goes back on while the PC runs. Anything else switches it off.
{
  const s = stateAt(TOP); let pc; do pc = R.randomPc(3, rng, false); while (R.twoSided(pc)); R.plugAll(pc); assert(R.pressPower(pc).ok); const go = (mode, want, held) => R.act(s, pc, R.targets(pc, mode, held).find(want), held);
  while (pc.panel.on) go('remove', (t) => t.slot === 'panel'); assert(pc.on, 'taking the panel off cut the power'); go('install', (t) => t.slot === 'panel', 'panel'); for (let i = 0; i < 2; i++) go('install', (t) => t.kind === 'screw' && t.slot === 'panel'); assert(pc.on && pc.verified && pc.panel.on, 'fitting the panel cut the power');
  while (pc.panel.on) go('remove', (t) => t.slot === 'panel'); go('remove', (t) => t.slot !== 'panel'); assert.equal(pc.on, false, 'somebody worked inside a running PC');
}

// Work can always be found without spending money.
for (const xp of [0, R.LEVELS[4], TOP]) {
  const state = stateAt(xp);
  for (let d = 0; d < 150; d++) {
    R.endDay(state, rng);
    assert(state.inbox.some((j) => !j.rush && (j.type === 'virus' || j.type === 'dust')), 'a day with no free job');
    assert(state.inbox.filter((j) => !j.school && !j.tale).length <= 8 && state.market.length <= 2 && state.time === R.OPEN);
  }
}
// Nothing is worth more in pieces than whole, nobody keeps what belongs to a customer, and nothing breaks that nobody sells.
{
  const rng = seeded(83); const s = stateAt(TOP, { cash: 9000 }); const worth = (id, more = {}) => R.sellPrice(s, { id, used: false, ...more });
  assert(worth('twins900', { halves: {} }) + 2 * worth('halfbrick') <= worth('twins900') + 2, 'a power supply in two halves is worth more in pieces');
  for (const id of Object.keys(PARTS).filter((x) => PARTS[x].kit)) assert(worth(id, { holds: {} }) + Object.values(PARTS[id].kit).filter((x) => !PARTS[x].made).reduce((sum, x) => sum + worth(x), 0) <= worth(id) + 6, `${id} is worth more in pieces`);
  const take = (type) => { let job; do job = R.makeJob(s, type, rng); while (job.type !== type); s.inbox.push(job); R.accept(s, job.id); return job; };
  { const job = take('soldered'); delete job.pc.parts.ssd; const owed = R.missingParts(job); assert(owed > 0); const { cash } = s; const d = R.refuse(s, job); assert.equal(s.cash - cash, d.due - owed, 'a no costs nothing, and the drive stays here'); }
  { let job; do job = take('deskfix'); while (!job.pc.parts.monitor); while (R.targets(job.pc, 'cable').some((t) => t.kind === 'knob' && !R.setRight(job.pc, t.slot))) R.act(s, job.pc, R.targets(job.pc, 'cable').find((t) => t.kind === 'knob' && !R.setRight(job.pc, t.slot)), null); delete job.pc.parts.monitor; job.pc.tried = true; assert.equal(R.finish(s, job), null, 'a screen stayed behind, and nobody noticed'); }
  for (let i = 0; i < 900; i++) { const job = R.makeJob(s, i % 2 ? 'replace' : 'double', rng); for (const p of Object.values(job.pc.parts)) assert(!p.broken || !PARTS[p.id].made, `${PARTS[p.id].name} is broken, and nobody sells one`); }
}
// The guide for the first time. A player who does what it says, and nothing else, finishes nearly every kind of job. Where something special is left, a page says how.
{
  const rng = seeded(11); const special = new Set(); const NEEDS_A_PAGE = 'style lights keys gauge complaint tune steady wrongrow cuckoo whine sharing letterc caravan hotspot archive build render'.split(' '); for (const k of KINDS) assert(say(k).text);
  for (const [t, type] of R.JOB_TYPES.entries()) for (let k = 0; k < 6; k++) {
    const s = { ...stateAt(R.LEVELS[Math.max(R.JOBS[type].level - 1, (k * 3) % 10)], { cash: 50000, tools: k % 2 ? ['auto'] : [] }) }; const job = R.makeJob(s, type, rng); if (job.type !== type) continue;
    s.inbox.push(job); R.accept(s, job.id); const { pc } = job; let looked = !job.vague; const log = []; let over = false;
    for (let n = 0; n < 400 && !over; n++) {
      const kept = JSON.stringify(job); const m = nextMove(s, job, looked); assert(m, `${type}: no idea what comes after ${log.slice(-3)}`); assert.equal(JSON.stringify(job), kept, 'the guide changed the PC'); assert(m.text && (pageFor(m, job, '') || m.kind === 'read')); log.push(`${m.kind} ${m.target?.slot || ''}`);
      if (m.kind === 'read' || m.kind === 'keys') { special.add(type); assert(pageAbout(job, ''), type); over = true; } else if (['finish', 'refuse'].includes(m.kind)) { assert(sendHome(s, job), `${type} was not accepted`); over = true; } else if (m.kind === 'order') assert.equal(R.buy(s, m.buy, 'fast'), '', type); else if (m.kind === 'box') R.openBox(s, m.box); else if (m.kind === 'power') { R.pressPower(pc); looked = true; } else if (m.kind === 'dock') R.plugAll(pc); else if (m.kind === 'turn') pc.turned = !pc.turned;
      else if (m.kind === 'virus') pc.virus = false; else if (m.kind === 'score') R.measure(pc); else if (m.kind === 'tryout') R.tryDesk(pc); else if (m.kind === 'night') Object.assign(pc.coolant, { tested: true, air: 0 }); else if (m.kind === 'solder') { for (const i of m.item.caps.keys()) if (R.BAD_CAPS.includes(m.item.caps[i])) R.solder(s, m.item, i); } else if (m.kind === 'waker') R.clipOn(m.item, 2, false);
      else if (m.kind === 'rig') assert.equal(R.startRescue(s, m.item), ''); else if (m.kind === 'restore') assert.equal(R.restore(s, job), ''); else if (m.kind === 'copier') R.copyDrive(m.item, m.to); else if (m.kind === 'filling') { s.time += 200; R.passTime(s); }
      else { if (m.first) R.act(s, pc, m.first, null); assert(m.target, `${type}: nothing to click for ${m.kind}`); R.act(s, pc, m.target, m.held); }
    }
    assert(over, `${type} never ends: ${[...new Set(log.slice(-8))]}`);
  }
  assert.deepEqual([...special].filter((x) => !NEEDS_A_PAGE.includes(x)), [], 'the guide used to know how to finish these');
}
// Pressing memory and cards in: over the slot, the right way round, and neither too soft nor too hard. A miss costs nothing but time, and makes the next try easier.
{
  assert.deepEqual(['ram1', 'ram2', 'gpu', 'ssd', 'cooler'].map(P.wantsPress), [true, true, true, false, false]);
  const hold = (p, force) => { P.pressDown(p); for (let t = 0; t < force * 1.35 && p.down; t += 0.01) { const how = P.squeeze(p, 0.01); if (how) return how; } return P.letGo(p); }; const dice = seeded(9); let turned = 0;
  for (let i = 0; i < 200; i++) {
    const p = P.newPress(i % 3 ? 'ram1' : 'gpu', false, dice); assert(!P.isLined(p), 'it starts over its slot already'); if (p.turned) turned++; assert(!(p.kind === 'gpu' && p.turned)); const middle = () => (p.green[0] + p.green[1]) / 2;
    assert.equal(hold(p, 0.8), 'no'); let lined = false; for (let n = 0; n < 40 && !lined; n++) lined = P.moveBy(p, -Math.sign(p.slide) * 0.03); assert(lined && P.isLined(p));
    if (p.turned) { assert.equal(hold(p, 0.8), 'no'); assert.match(p.note, /notch/); assert(P.turnRound(p)); } const wide = p.green[1] - p.green[0];
    assert.equal(hold(p, p.green[0] - 0.1), 'soft'); assert.equal(hold(p, 2), 'hard'); assert(p.green[1] - p.green[0] > wide, 'it never gets easier'); assert(P.isLined(p), 'a miss knocks it off its slot'); assert.equal(hold(p, middle()), 'in');
  }
  assert(turned > 40 && turned < 95, `${turned} started the wrong way round`); assert(!Array.from({ length: 50 }, () => P.newPress('ram2', true, dice).turned).includes(true), 'the second of a pair starts the wrong way round');
}
// In the Hen House a full row of small computers stands in front of the drive.
{ const s = stateAt(TOP); let job; do job = R.makeJob(s, 'henhouse', rng); while (job.type !== 'henhouse'); const { pc } = job; pc.panel = { on: false, screws: [false, false] }; const drive = () => R.targets(pc, 'remove').some((t) => t.slot === 'ssd'); assert(!drive()); assert.match(R.whyNotTouch(pc, 'remove', 'ssd'), /four small computers/); delete pc.parts.hen2; assert(drive()); }
// A melted plug: it shows as a smell, the old cable cannot be used again, the socket of the card tells how far it went, and the new plug takes a second push.
{
  const seenBoth = new Set();
  for (let i = 0; i < 40; i++) {
    const s = stateAt(R.LEVELS[6], { callers: [] }); let job; do job = R.makeJob(s, 'melted', rng); while (job.type !== 'melted' || R.twoSided(job.pc)); const { pc } = job; const card = pc.parts.gpu; seenBoth.add(!!card.scorched); assert.equal(!!card.broken, !!card.scorched); assert(R.burntPlug(pc) && /hot plastic/.test(R.boot(pc).text)); assert.equal(pageAbout(job, R.boot(pc).text).id, 'melted');
    s.inbox.push(job); assert.equal(R.accept(s, job.id), ''); R.plugAll(pc, true); pc.panel = { on: false, screws: [false, false] }; const must = (what) => R.checklist(job).find((c) => what.test(c.text)).ok; const click = (mode, want, held) => { const t = R.targets(pc, mode, held).find(want); assert(t, `nothing to click in ${mode}`); return R.act(s, pc, t, held); };
    const out = click('remove', (t) => t.kind === 'screw' && t.slot === 'gpu') ?? null; assert.equal(out, null); while (pc.parts.gpu.screws.includes(true)) click('remove', (t) => t.kind === 'screw' && t.slot === 'gpu'); const item = click('remove', (t) => t.kind === 'part' && t.slot === 'gpu'); assert.equal(/melted shut/.test(R.printOf(item)), !!item.scorched, 'the socket does not tell'); click('install', (t) => t.slot === 'gpu', item); click('cable', (t) => t.slot === 'gpu'); if (R.neededCables(pc).includes('riser')) click('cable', (t) => t.slot === 'riser'); assert(R.burntPlug(pc) && /hot plastic/.test(R.boot(pc).text), 'the melted cable works again'); assert(!must(/smells/));
    const set = { id: 'sleeveb', broken: false, used: false }; s.items.push(set); click('install', (t) => t.slot === 'sleeves', set); assert(!R.burntPlug(pc) && !pc.cables.gpu, 'the new cable plugged itself in'); click('cable', (t) => t.slot === 'gpu'); assert(pc.cables.gpu && !must(/overnight/), 'one push was enough'); assert(R.targets(pc, 'cable').some((t) => t.slot === 'gpu')); click('cable', (t) => t.slot === 'gpu'); assert.equal(must(/overnight/), !item.scorched); assert.equal(must(/smells/), !item.scorched); assert.equal(R.boot(pc).ok, !item.scorched);
  }
  assert.equal(seenBoth.size, 2, 'it is always the same one that melted');
}
// Dust: it goes while the PC runs, every kind in its own way, and only a plug that was loose already comes out.
{
  const dirty = (grime, box, more = {}) => { const s = { ...stateAt(TOP) }; let pc = null; while (!pc) pc = R.withParts(R.randomPc(3, rng, false), { case: box }); Object.assign(pc, { dust: Array(R.DUST_SPOTS).fill(true), grime, panel: { on: false, screws: [false, false] } }, more); R.plugAll(pc, true); assert(R.pressPower(pc).ok); return { s, pc, blow: (i) => { const t = R.targets(pc, 'clean').find((x) => x.kind === 'dust' && (i === undefined || x.i === i)); assert(t, `nothing to clean at ${i}`); R.act(s, pc, t); } }; };
  for (const home of Object.keys(D.HOMES)) {
    const { pc, blow } = dirty(home, 'crate'); let n = 0; while (pc.dust.includes(true)) { blow(); assert(pc.on && pc.verified, `cleaning switched a PC off (${home})`); assert((n += 1) < 13, 'the dust never goes'); }
    assert.equal(n, 6 + D.HOMES[home].mix.filter((k) => k === 'film').length, `${home} takes ${n} clicks`); assert(!pc.thin); assert(!R.targets(pc, 'clean').length, 'something is left to click');
  }
  { const { pc, blow } = dirty('pets', 'crate', { slack: 'cpu' }); blow(0); assert(pc.on && pc.cables.cpu, 'pulling out hair blew a plug out'); blow(1); assert.deepEqual([pc.on, pc.verified, !!pc.cables.cpu, D.slackOf(pc)], [false, false, false, '']); assert(R.targets(pc, 'cable').some((t) => t.kind === 'cable' && t.slot === 'cpu'), 'the plug cannot go back'); }
  { const { s, pc, blow } = dirty('plain', 'crate', { slack: 'cpu' }); const t = R.targets(pc, 'cable').find((x) => x.slot === 'cpu'); assert.match(t.label, /all the way in/); R.act(s, pc, t); assert(!pc.slack && pc.cables.cpu); while (pc.dust.includes(true)) blow(); assert(pc.cables.cpu, 'a plug that was pushed in came out all the same'); }
  for (const box of Object.keys(PARTS).filter((id) => PARTS[id].opens)) {
    const { s, pc, blow } = dirty('pets', box); const front = () => R.act(s, pc, R.targets(pc, 'clean').find((t) => t.kind === 'front')); front(); assert(pc.frontOff && pc.on); blow(1); assert.deepEqual(pc.dust.map((d, i) => d && D.kindAt(pc, i)).filter(Boolean), ['fur', 'fur', 'fur'], `one blast through ${box}`);
    const job = { type: 'dust', goals: { clean: true }, before: {}, plan: {}, pc }; const open = () => R.checklist(job).some((c) => c.must && !c.ok && /^Front/.test(c.text)); assert(open(), 'a PC may go home without its front'); while (pc.dust.includes(true)) blow(); front(); assert(!pc.frontOff && !open()); assert(!R.targets(pc, 'clean').length);
  }
  for (const odd of [{ grime: 'constructor' }, { grime: 7, thin: 3 }, { slack: 'toString', thin: 'x' }]) { const { pc, blow } = dirty('plain', 'gust'); Object.assign(pc, odd); while (pc.dust.includes(true)) blow(); assert(pc.on, 'a strange file breaks the cleaning'); }
  assert.equal(D.homeFrom('We have three cats and they all sleep behind it.', 5), 'pets'); assert.equal(D.homeFrom("it's sawdust mostly", 5), 'sawdust'); assert.equal(D.homeFrom('mostly flour', 5), 'flour');
}
// Whoever has nothing left to do in the first days gets the next letter at once, and then a small job that stood by. Nobody else notices.
{
  const dice = seeded(83); const s = R.newGame(dice); assert.equal(s.spare.length, 2); s.time = R.OPEN + 5; const [next] = s.later; const was = next.at; R.hurryMail(s); assert.equal(next.at, was, 'mail hurries while there are letters to answer');
  const clear = () => { s.inbox = []; s.callers = []; s.pickups = []; }; clear(); let got = 0; for (let i = 0; i < 40; i++) { R.hurryMail(s); s.time += 3; got += R.bringMail(s).length; clear(); } assert(got >= 5 && !s.later.length && !s.spare.length, `only ${got} letters came to somebody with nothing to do`); assert(s.time < R.CLOSE - 60, 'they came late');
  R.endDay(s, dice); assert.equal(s.spare.length, 2); const night = s.spare.map((c) => c.job.id); R.endDay(s, dice); assert(!s.inbox.some((j) => night.includes(j.id)), 'a job that stood by came all the same'); while (s.day <= 5) { clear(); R.endDay(s, dice); } assert.equal(s.spare.length, 0, 'the quiet days never end');
  const w = { ...R.newGame(dice), later: [], inbox: [], callers: [] }; const j = R.makeJob(w, 'dust', dice); w.inbox.push(j); assert.equal(R.accept(w, j.id), ''); assert(!R.nothingToDo(w), 'a PC on the bench is something to do'); j.plan = { ram1: 'swift16' }; w.orders = [['swift16']]; assert(R.nothingToDo(w), 'a PC that waits for its parts is nothing to do today'); w.time = R.CLOSE - 30; assert(!R.nothingToDo(w), 'mail hurries at closing time');
  const old = R.newGame(dice); delete old.spare; const opened = R.fromFile(R.toFile(old)); assert.deepEqual(opened.spare, [], 'a file from before does not open');
}
// What a PC that came to be cleaned looked like, next to what it looks like now.
{
  const s = { ...stateAt(TOP) }; const job = R.makeJob(s, 'dust', rng); s.inbox.push(job); assert.equal(R.accept(s, job.id), ''); assert.equal(R.beforeAndAfter(job), null, 'pictures of a PC that is still dirty'); robot(s, job); const [was, now] = R.beforeAndAfter(job); assert(was.dust.every(Boolean) && !now.dust.includes(true) && !now.panel.on && job.pc.panel.on, 'the pictures changed the PC'); assert.deepEqual(was.parts, now.parts);
  const other = R.makeJob(s, 'virus', rng); s.inbox.push(other); R.accept(s, other.id); assert.equal(R.beforeAndAfter(other), null); job.came = { dust: 'x' }; assert.equal(R.beforeAndAfter(job), null);
}
// The card of the guide lies where it hides the least, stays there, and cannot be lost off the edge.
{
  const area = { w: 1000, h: 600 }; const sizes = [{ w: 430, h: 150 }, { w: 280, h: 220 }]; const free = bestSpot(area, sizes, []); assert.deepEqual([free.w, free.x, free.y], [430, 285, 12], 'with nothing in the way it hangs at the top');
  const things = [{ x: 200, y: 0, w: 600, h: 180, weight: 40 }, { x: 0, y: 0, w: 1000, h: 300, weight: 1 }]; const spot = bestSpot(area, sizes, things); assert.equal(costOf(spot, things), 0, 'it hides what it points at'); assert(spot.x >= 0 && spot.y + spot.h <= 600);
  const again = bestSpot(area, sizes, [...things, { x: spot.x, y: spot.y, w: 30, h: 30, weight: 1 }], spot); assert.deepEqual([again.x, again.y, again.w], [spot.x, spot.y, spot.w], 'it hops about for a trifle'); const moved = bestSpot(area, sizes, [{ x: spot.x, y: spot.y, w: spot.w, h: spot.h, weight: 40 }], spot); assert(moved.x !== spot.x || moved.y !== spot.y, 'it stays in the way');
  assert.deepEqual(hold(area, { x: 5000, y: -9 }, sizes[0]), { x: 570, y: 0 }); assert(bestSpot({ w: 300, h: 200 }, [{ w: 276, h: 190 }], things).x >= 0);
}
// The songs on the radio: always another one, never too long, always an end, and no sour note where the tune leans on the chord.
{
  const dice = seeded(31); const songs = Array.from({ length: 400 }, () => newSong(dice)); let sour = 0;
  for (const { bar, bars } of songs) {
    const secs = bar * bars.length; assert(secs > 75 && secs < 210, `a song of ${secs} seconds`); assert.equal(bars.at(-1).length, 0, 'a song runs into the next one');
    const end = Math.max(...bars.flatMap((notes, b) => notes.map((n) => b * bar + n.at + n.long))); assert(end + 0.9 < secs, 'the last chord still rings when the next song starts');
    for (const n of bars.flat()) assert(VOICES.includes(n.voice) && n.note >= 36 && n.note <= 94 && n.at >= 0 && n.at < bar && n.long > 0 && n.loud > 0 && n.loud <= 1, JSON.stringify(n));
    for (const notes of bars) { const first = notes.filter((n) => n.at === 0); for (const a of first) for (const b of first) if ((a.note - b.note + 120) % 12 === 1) sour++; }
  }
  assert.equal(sour, 0, `${sour} sour notes`); assert.equal(new Set(songs.map((s) => JSON.stringify(s.bars))).size, 400, 'the same song twice');
}
console.log(`${Object.keys(PARTS).length} parts, ${R.JOB_TYPES.length + 1} kinds of job. All checks passed`);
