// A robot that finishes any job, using only the moves the 3D view offers a player. The tests and pacing.js both use it.
import assert from 'node:assert';
import { PARTS } from './src/parts.js';
import * as R from './src/rules.js';
import { HOLES, ROUTED, routeOf, bestRoute } from './src/cables.js';

// `did` hears about every move, so a caller can count the work. `overnight` stands in for the night a water loop has to wait.
export function robot(state, job, { did = () => {}, overnight = () => R.endDay(state) } = {}) {
  const { pc } = job;
  const out = {}; // parts that are waiting to go back in
  const { kit } = job.goals; const plan = kit || job.plan;
  // A sandwich has work on both sides, so look on the other one before giving up.
  const look = (mode, held, want) => { const here = () => R.targets(pc, mode, held).find(want); const t = here(); if (t || !R.twoSided(pc)) return t; pc.turned = !pc.turned; return here(); };
  const go = (mode, held, want) => {
    const t = look(mode, held, want);
    assert(t, `robot is stuck: ${job.type}, ${mode}`);
    did(t.kind);
    return R.act(state, pc, t, held);
  };
  const unpack = () => { for (const { id } of [...state.boxes]) { did('box'); R.openBox(state, id); } };
  if (job.goals.desk || job.goals.keys) { // nothing to open, only things to put on the mat
    if (job.goals.keys) { assert.equal(R.buildKeyboard(state, job.best), ''); did('keys'); go('install', state.items.at(-1), (t) => t.slot === 'keyboard'); }
    else { did('order', 1); assert.equal(R.buy(state, Object.values(plan), 'fast'), ''); unpack(); for (const [slot, id] of Object.entries(plan)) go('install', state.items.find((i) => i.id === id && !i.used && !i.keep), (t) => t.slot === slot); }
    const undone = R.checklist(job).filter((c) => !c.ok); assert(!undone.length, `${job.type}: ${undone.map((c) => c.text)}`); return;
  }
  if (kit) unpack();
  const all = (mode, kind) => { while (look(mode, null, (t) => t.kind === kind)) go(mode, null, (t) => t.kind === kind); };
  const was = {}; // where each radiator hung
  const take = (slot) => {
    was[slot] = pc.parts[slot]?.at;
    const above = R.SLOT_IDS.filter((s) => R.SLOTS[s].needs === slot && pc.parts[s]).flatMap(take);
    let item = null;
    while (!item) item = go('remove', null, (t) => t.slot === slot);
    return [{ slot, item }, ...above];
  };
  const fit = (slot, item) => {
    if (slot === 'cooler' && !pc.paste) go('install', 'paste', (t) => t.kind === 'paste');
    // Like a person would, hang a radiator where nothing else still has to go.
    const later = (s) => pc.parts[s]?.id || out[s]?.id || (s in plan ? plan[s] : job.before[s]);
    const own = R.RAD_SLOTS.includes(slot) && PARTS[item.id].rad; const other = own && R.RAD_SLOTS.find((s) => s !== slot); const same = own && item.id === job.before[slot] && was[slot] !== 'low' && was[slot];
    const front = own && (same ? same === 'front' : (PARTS[later(other)]?.rad && later(other) === job.before[other] && (pc.parts[other]?.at || was[other]) === 'top') || (later('fan3') || PARTS[later('ram1')]?.tall > 50 || PARTS[later('ram2')]?.tall > 50));
    go('install', item, (t) => t.kind === 'slot' && t.slot === slot && (!front || t.i === 1));
  };
  while (pc.panel.on) go('remove', null, (t) => t.slot === 'panel');
  all('clean', 'drain');
  all('clean', 'dust');
  for (const s of R.SLOT_IDS) if (plan[s] === null && pc.parts[s]) take(s);
  if (job.goals.mend) {
    const taken = take(job.goals.mend); const [{ item }] = taken;
    for (const i of item.caps.keys()) if (R.BAD_CAPS.includes(item.caps[i])) { did('solder'); assert(R.solder(state, item, i)); }
    for (const t of taken) out[t.slot] = t.item;
    for (const s of R.SLOT_IDS) if (out[s]) { fit(s, out[s]); delete out[s]; }
  }
  if (kit) for (const s of R.SLOT_IDS) if (kit[s]) fit(s, state.items.find((i) => i.keep === job.id && i.id === kit[s])); // the parts came with it
  // Follow the plan stored with the job, in one order with one delivery fee.
  const wanted = R.SLOT_IDS.filter((s) => plan[s] && (PARTS[plan.case]?.kit?.[s] !== plan[s] || (s === 'cooler' && !PARTS[plan.case].kit.cpu)) && (pc.parts[s]?.id !== plan[s] || pc.parts[s].broken));
  for (const s of R.SLOT_IDS) if (pc.parts[s]?.broken && !wanted.includes(s)) wanted.push(s);
  if (wanted.length) {
    const ids = Object.fromEntries(wanted.map((s) => [s, plan[s] || pc.parts[s].id]));
    did('order', wanted.length);
    assert.equal(R.buy(state, Object.values(ids), 'fast'), ''); unpack();
    for (const s of wanted) if (pc.parts[s]) for (const u of take(s)) out[u.slot] = u.item;
    for (const s of R.SLOT_IDS) {
      if (ids[s]) fit(s, state.items.find((i) => i.id === ids[s] && !i.used && !i.broken && !i.keep));
      else if (out[s]) fit(s, out[s]);
    }
  }
  if (job.goals.files) { assert.equal(R.startRescue(state, state.items.find((i) => i.keep === job.id)), ''); did('rescue'); state.time += R.RESCUE_TIME; }
  for (const s of R.CARD_SLOTS) if (pc.parts[s]?.crooked) fit(s, take(s)[0].item);
  if (!pc.paste || pc.parts.cooler.at === 'low') { const [c] = take('cooler'); fit('cooler', c.item); }
  all('cable', 'cable');
  // The wires on the back. A dock does most of them in one go.
  if (R.hasFitting(state, 'dock') && R.toPlug(pc).length) { did('dock'); R.plugAll(pc); }
  for (const w of R.toPlug(pc, true)) {
    if (R.wiredTo(pc, w)) go('back', null, (t) => t.kind === 'pull' && t.slot === w);
    go('back', null, (t) => t.kind === 'wire' && t.slot === w); const right = R.rightSocket(pc, w); go('back', { wire: w }, (t) => t.kind === 'plug' && t.slot === right);
  }
  // Any end will do to start with. The other end goes where most people would put it, if that is still free.
  while (look('cable', null, (t) => t.kind === 'end')) {
    const { slot } = R.targets(pc, 'cable').find((t) => t.kind === 'end'); const held = { tube: slot }; const next = R.joinAll(pc)[slot];
    go('cable', held, R.targets(pc, 'cable', held).some((t) => t.kind === 'join' && t.slot === next) ? (t) => t.kind === 'join' && t.slot === next : (t) => t.kind === 'join');
  }
  all('cable', 'untie');
  for (const c of ROUTED) if (!pc.tidy && pc.cables[c] && routeOf(pc, c) !== bestRoute(pc, c)) {
    go('cable', null, (t) => t.kind === 'pick' && t.slot === c);
    go('cable', { cable: c }, (t) => t.kind === 'route' && Object.keys(HOLES)[t.i] === bestRoute(pc, c));
  }
  while (look('cable', null, (t) => t.kind === 'tie')) go('cable', null, (t) => t.kind === 'tie');
  all('install', 'screw');
  while (R.canFill(pc)) go('install', { coolant: 'cyan' }, (t) => t.kind === 'fill');
  Object.assign(pc.glow, job.glow, { fault: '' }); if (job.goals.face) pc.face = job.goals.face;
  pc.virus = false; // the scan on the test screen
  const result = R.pressPower(pc);
  assert(result.ok && R.usable(pc), `${job.type}: ${result.text}`);
  while (R.airIn(pc)) { did('look'); R.rock(pc); }
  for (const kind of Object.keys(job.goals.cards || {})) if (R.linkOf(pc, kind).state === 'off') { did('look'); R.flipLink(pc, kind); }
  if (job.goals.files) assert.equal(R.restore(state, job), '');
  if (job.goals.same) { did('tune'); assert(R.setTune(pc, R.limitOf(pc) - 2), 'it will not run any faster'); }
  assert(R.measure(pc), 'the benchmark crashed');
  go('install', 'panel', (t) => t.slot === 'panel');
  all('install', 'screw');
  if (job.goals.loop) overnight();
  const undone = R.checklist(job).filter((c) => !c.ok);
  assert(!undone.length, `${job.type}: ${undone.map((c) => c.text)} ${JSON.stringify([job.goals, plan, job.before])} ${R.temperature(pc)}`);
}
