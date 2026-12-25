// A robot that finishes any job, using only the moves the 3D view offers a player. The tests and pacing.js both use it.
import assert from 'node:assert';
import { PARTS } from './src/parts.js';
import * as R from './src/rules.js';

// `did` hears about every move, so a caller can count the work. `overnight` stands in for the night a water loop has to wait.
export function robot(state, job, { did = () => {}, overnight = () => R.endDay(state) } = {}) {
  const { pc } = job;
  const out = {}; // parts that are waiting to go back in
  const go = (mode, held, want) => {
    const t = R.targets(pc, mode, held).find(want);
    assert(t, `robot is stuck: ${job.type}, ${mode}`);
    did(t.kind);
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
    did('order', wanted.length);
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
  if (job.goals.loop) overnight();
  const undone = R.checklist(job).filter((c) => !c.ok);
  assert(!undone.length, `${job.type}: ${undone.map((c) => c.text)} ${JSON.stringify([job.goals, job.plan, job.before])} ${R.temperature(pc)}`);
}
