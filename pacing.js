// Plays whole games, from the first morning to the ending, to see how the pace feels. Run with: npm run pacing
// It measures three imagined players. How long each move takes them is an estimate, so read the results as a guide, not a fact.
import * as R from './src/rules.js';
import { PARTS } from './src/parts.js';
import { TREE } from './src/tree.js';
import { FITTINGS } from './src/fittings.js';
import { RANKS, FINALE } from './src/goals.js';
import { sendHome, robot } from './robot.js';

// `slow` stretches every move. `think` is seconds spent working out one fault. `slip` is how often a job goes back with a star missing,
// and `wrong` how often a good part is bought first. `extras` is money kept back before buying things for the shop.
const PLAYERS = {
  quick: { slow: 1, think: 12, slip: 0.08, wrong: 0.03, spare: 150 },
  average: { slow: 1.6, think: 35, slip: 0.22, wrong: 0.12, spare: 250 },
  new: { slow: 2.6, think: 85, slip: 0.4, wrong: 0.28, spare: 350 },
};
const SECONDS = { screw: 1.7, part: 2.4, slot: 2.6, cable: 1.9, tie: 2, dust: 1.1, wire: 1.2, plug: 1.8, pull: 1, dock: 2.5, paste: 2.4, fill: 2, drain: 2, solder: 4, tune: 45, keys: 60, box: 5, pick: 1.8, route: 1.8, untie: 1.8, look: 6 }; // the rescue rig moves the clock by itself
const SKILLS = ['ear', 'charm', 'word', 'trade', 'sure', 'eye', 'neat', 'patience', 'salvage', 'bulk', 'prep', 'restorer', 'stylist'];

function game(kind, seed) {
  let n = seed; const rng = () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 2 ** 32; };
  const who = PLAYERS[kind]; const s = R.newGame(rng);
  const log = { level: {}, rank: {}, cash: [], jobs: [], idle: [], lost: 0, broke: 0, real: 0, low: 1e9, late: 0, fullUp: 0, dark: 0, annex: 0, short: 0, gaveUp: 0, tools: 0, room: 0, signed: 0, projects: 0, fame: [], types: {}, end: 0, met: 0 };
  const ready = new Map(); // the day each job can be finished
  const spend = (seconds) => { s.time += seconds * who.slow * R.MINUTES_PER_SECOND; };
  const wait = () => { if (R.powerOut(s)) { log.dark += s.event.to - s.time; s.time = s.event.to; } }; // no electricity, no testing
  const places = () => s.jobs.length < R.maxJobs(s);
  const buying = (job) => Object.values(job.plan).filter(Boolean).length || job.vague || job.refund;

  function counter() {
    for (let i = 0; i < 6; i++) {
      const { caller, pickup, left, wrote } = R.atCounter(s); if (left) log.lost++; if (wrote) log.fullUp++;
      if (pickup) { spend(9); R.handOver(s, pickup); } else if (caller) {
        if (!places()) return; // they wait for as long as they can stand it
        spend(14); if (caller.job.finale && !log.met) log.met = s.day; R.takeCaller(s); ready.set(caller.job.id, s.day);
      } else return;
    }
  }
  function takeMail() {
    R.hurryMail(s, !s.inbox.length && !s.pickups.length && places() && s.time < R.CLOSE - 60 && s.jobs.every((j) => (ready.get(j.id) ?? 0) > s.day)); R.bringMail(s); // parts are only ordered in name here, so the rules cannot see who waits
    for (const m of s.mails) if (m.offer && !R.whyNotSign(s, m)) { spend(12); R.sign(s, m.id); log.signed++; }
    while (places() && s.inbox.length) {
      const worth = (j) => (j.pay - j.deposit + (j.contract ? s.contract.bonus / s.contract.total : 0) + (j.rush ? j.rush.extra : 0)) / (j.type === 'build' ? 3 : j.contract ? 1.5 : j.type === 'loop' ? 5 : 1.4);
      const best = s.inbox.filter((j) => !j.rush || j.rush.by - s.time > 90 * who.slow).sort((a, b) => worth(b) - worth(a))[0];
      if (!best) return;
      spend(9); if (R.accept(s, best.id)) return; ready.set(best.id, s.day);
    }
  }
  function work(job) {
    const buys = buying(job); const hurry = job.rush || job.due === s.day;
    // Parts are ordered for the next morning unless there is no time for that.
    if (buys && !hurry && !job.ordered) { spend(job.vague ? 20 + who.think * (job.type === 'double' ? 2 : 1) : 18); job.ordered = true; ready.set(job.id, s.day + 1); return; }
    // Too little money for the parts: leave it for tomorrow, and hand it back if that goes on for days.
    const short = [...new Set([...Object.keys(job.plan).filter((x) => job.plan[x]), ...Object.keys(job.pc.parts).filter((x) => job.pc.parts[x].broken)])].reduce((sum, x) => sum + PARTS[job.plan[x] || job.pc.parts[x].id].price, 40) > s.cash - R.OVERDRAFT;
    if (short) { log.short++; job.waited = (job.waited || 0) + 1; if (job.waited > 3) { R.giveUp(s, job); log.gaveUp++; ready.delete(job.id); } else ready.set(job.id, s.day + 1); return; }
    spend(7); // to the bench, and a look at the ticket
    if (job.vague && !job.ordered) spend(20 + who.think);
    if (rng() < who.wrong && job.vague) s.cash -= 25; // sold back for a little less than it cost
    if (job.pc.virus) spend(16);
    const before = s.time;
    let night = false; let since = 0;
    robot(s, job, { overnight() { night = true; job.pc.coolant.tested = true; }, did(move, slot) {
      const by = R.owns(s, 'auto') && move === 'screw' ? 0.4 : R.owns(s, 'quick') && move === 'screw' ? 1.2 : R.owns(s, 'cables') && move === 'cable' ? 0.6 : R.owns(s, 'blower') && move === 'dust' ? 0.3 : (SECONDS[move] ?? 0) + (move === 'slot' && /^(ram|gpu)/.test(slot) && !R.owns(s, 'sure') ? 4 : 0); // lining it up and pressing it in
      spend(by); since += by; if (since > 25) { since = 0; counter(); } // someone at the counter is seen to between moves
    } });
    if (job.ordered) s.cash += R.deliveryPrice(s, 'fast') - R.deliveryPrice(s, 'slow'); // the robot always pays for speed, but these came overnight
    wait(); spend(9 + (job.goals.score ? 6 : 0)); if (s.time < before) throw new Error('time ran backwards');
    if (night) { ready.set(job.id, s.day + 1); job.night = true; return; }
    send(job);
  }
  function send(job) {
    if (rng() < who.slip && job.type !== 'flip' && !job.goals.clean) job.pc.dust[0] = true;
    if (job.type !== 'flip' && job.due < s.day) log.late++;
    log.types[job.type] = (log.types[job.type] || 0) + 1;
    if (sendHome(s, job) === null) throw new Error(`${job.type} would not go back`);
    ready.delete(job.id); spend(5);
  }
  function improve() {
    for (const id of SKILLS) if (R.skillPoints(s) > 0) R.upgrade(s, id);
    for (const id of Object.keys(TREE)) if (TREE[id].price && s.cash > TREE[id].price + who.spare) R.upgrade(s, id);
    for (const id of ['front', 'dock', 'keymat', 'bench2', 'solder', 'window', 'backroom', 'rig', 'tuner', 'wetbench', 'cream', 'lino', 'globes', 'concrete', 'panels', 'oak', 'slate', 'annex', 'bigfloor']) if (!R.hasFitting(s, id) && s.cash > FITTINGS[id].price + who.spare * 2) { R.fitOut(s, id); R.knock(s, id); break; }
  }
  const mark = () => { R.award(s); for (let l = 1; l <= R.levelOf(s); l++) log.level[l] ??= s.day; for (let r = 0; r <= R.rankOf(s); r++) log.rank[r] ??= s.day; };

  while (s.day <= 150 && s.finale < FINALE.length) {
    improve(); const served = s.tally.served + s.tally.flips; let gone = 0;
    if (s.day % 2 && s.notes.length < 9) s.notes.push(...['fault:cpu', 'fault:dram', 'fault:vga', 'fault:boot', 'fault:none', 'fault:heat', 'fault:all', 'fault:trip', 'fault:leak'].filter((x) => !s.notes.includes(x)).slice(0, 2));
    while (s.time < R.CLOSE) {
      counter(); takeMail(); mark();
      const now = s.jobs.filter((j) => (ready.get(j.id) ?? 0) <= s.day).sort((a, b) => !!b.rush - !!a.rush || (a.due ?? 999) - (b.due ?? 999));
      if (now.length) { const j = now[0]; if (j.night) send(j); else work(j); continue; }
      const old = s.market.find((l) => places() && s.cash > l.price + who.spare + 200);
      if (old && s.jobs.length < R.maxJobs(s) - 1) { spend(15); R.buyUsed(s, old.id); ready.set(old.id, s.day); const own = s.jobs.find((j) => j.id === old.id); own.vague = true; own.due = null; continue; }
      const next = Math.min(...[s.callers[0]?.at ?? s.pickups[0]?.at, places() ? s.later[0]?.at : undefined].filter((x) => x !== undefined), Infinity); // nothing to do but wait for the door, or go home
      if (next < R.CLOSE - 30) { gone += Math.max(1, next - s.time); s.time = Math.max(s.time + 1, next); continue; }
      gone += R.CLOSE - s.time; break;
    }
    log.real += (Math.min(s.time, R.CLOSE + 60) - R.OPEN - gone * 0.75) / R.MINUTES_PER_SECOND + 25; // most people skip some of the waiting
    log.idle.push(gone / (R.CLOSE - R.OPEN)); log.low = Math.min(log.low, s.cash); if (s.cash < 0) log.broke++;
    log.jobs.push(s.tally.served + s.tally.flips - served); log.cash.push(Math.round(s.cash));
    log.fame.push(R.popularity(s)); (s.brews && s.jobs.forEach((j) => R.leaveBench(j.pc)), R.endDay)(s, rng); mark(); log.projects = s.tally.contracts;
    if (!log.tools && Object.keys(TREE).every((id) => !TREE[id].price || R.owns(s, id))) log.tools = s.day;
    if (!log.room && s.fit.owned.length >= 9) log.room = s.day;
    if (!log.annex && R.hasFitting(s, 'annex')) log.annex = s.day;
    for (const id of ready.keys()) if (!s.jobs.some((j) => j.id === id)) ready.delete(id);
  }
  log.end = s.finale === FINALE.length ? s.day : 0; log.xp = s.xp;
  return log;
}

const kinds = process.argv[2] ? [process.argv[2]] : Object.keys(PLAYERS);
const RUNS = 24;
const mid = (list) => { const l = list.filter((x) => x !== undefined && x !== 0).sort((a, b) => a - b); return l.length ? l[Math.floor(l.length / 2)] : '-'; };
for (const kind of kinds) {
  const games = Array.from({ length: RUNS }, (_, i) => game(kind, 1000 + i * 77)); const at = (f) => mid(games.map(f)); const mean = (list) => list.reduce((a, b) => a + b, 0) / (list.length || 1);
  const slice = (key, a, b) => mean(games.map((g) => mean(g[key].slice(a, b))));
  console.log(`\n=== ${kind} player, ${RUNS} games ===`);
  console.log(`level reached on day:  ${[2, 3, 4, 5, 6, 7, 8, 9, 10].map((l) => `${l}: ${at((g) => g.level[l])}`).join('  ')}`);
  console.log(`rank reached on day:   ${RANKS.slice(1).map((r, i) => `${r.name}: ${at((g) => g.rank[i + 1])}`).join('  ')}`);
  console.log(`R. comes on day ${at((g) => g.met)}, ending on day ${at((g) => g.end)}, after about ${(at((g) => g.real) / 3600).toFixed(1)} hours. Finished: ${games.filter((g) => g.end).length} of ${RUNS}`);
  console.log(`cash at the end of day: ${[1, 2, 3, 5, 8, 12, 20, 30, 40].map((d) => `${d}: $${at((g) => g.cash[d - 1])}`).join('  ')}`);
  console.log(`lowest cash $${at((g) => g.low)}, worst game $${Math.min(...games.map((g) => g.low))}, days in the red ${mean(games.map((g) => g.broke)).toFixed(1)}, waited for money ${mean(games.map((g) => g.short)).toFixed(1)} times, jobs handed back for lack of it ${mean(games.map((g) => g.gaveUp)).toFixed(1)}`);
  console.log(`jobs a day: days 1-5 ${slice('jobs', 0, 5).toFixed(1)}, 6-15 ${slice('jobs', 5, 15).toFixed(1)}, 16-30 ${slice('jobs', 15, 30).toFixed(1)}   with nothing to do: ${[[0, 5], [5, 15], [15, 30]].map(([a, b]) => `${Math.round(slice('idle', a, b) * 100)}%`).join(', ')} of the day`);
  console.log(`every tool owned by day ${at((g) => g.tools)}, shop done up by day ${at((g) => g.room)}, next door bought on day ${at((g) => g.annex)} in ${games.filter((g) => g.annex).length} games, visitors who gave up ${mean(games.map((g) => g.lost)).toFixed(1)} (${mean(games.map((g) => g.fullUp)).toFixed(1)} more wrote instead), late jobs ${mean(games.map((g) => g.late)).toFixed(1)}`);
  console.log(`popularity on day: ${[3, 5, 8, 12, 20].map((d) => `${d}: ${at((g) => g.fame[d - 1])}`).join('  ')}, projects signed ${mean(games.map((g) => g.signed)).toFixed(1)}, finished ${mean(games.map((g) => g.projects)).toFixed(1)}`);
  const types = {}; for (const g of games) for (const [t, c] of Object.entries(g.types)) types[t] = (types[t] || 0) + c; const sum = Object.values(types).reduce((a, b) => a + b, 0);
  console.log(`work done: ${Object.entries(types).sort((a, b) => b[1] - a[1]).map(([t, c]) => `${t} ${Math.round((c / sum) * 100)}%`).join(', ')}`);
}
