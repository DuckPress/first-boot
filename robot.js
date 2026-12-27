// A robot that finishes any job, using only the moves the 3D view offers a player. The tests and pacing.js both use it.
import assert from 'node:assert';
import { PARTS } from './src/parts.js';
import * as R from './src/rules.js';
import { HOLES, ROUTED, routeOf, bestRoute } from './src/cables.js';

// `did` hears about every move, so a caller can count the work. `overnight` stands in for the night a water loop has to wait.
// Sends a finished job home: asks a little where nothing was broken, and says no where nothing can be done.
export const sendHome = (state, job) => (job.cannot ? R.refuse(state, job) : R.finish(state, job, 'little'));
export function robot(state, job, { did = () => {}, overnight = () => R.endDay(state) } = {}) {
  const { pc } = job;
  const out = {}; // parts that are waiting to go back in
  const { kit } = job.goals; const plan = kit || job.plan;
  // A sandwich has work on both sides, so look on the other one before giving up.
  const look = (mode, held, want) => { const here = () => R.targets(pc, mode, held).find(want); const t = here(); if (t || !R.twoSided(pc)) return t; pc.turned = !pc.turned; return here(); };
  const go = (mode, held, want) => {
    const t = look(mode, held, want);
    assert(t, `robot is stuck: ${job.type}, ${mode}`);
    did(t.kind, t.slot);
    return R.act(state, pc, t, held);
  };
  const unpack = () => { for (const { id } of [...state.boxes]) { did('box'); R.openBox(state, id); } };
  const setUp = () => { while (look('cable', null, (t) => t.kind === 'cable')) go('cable', null, (t) => t.kind === 'cable'); for (const s of R.GEAR_SLOTS) for (let n = 0; n < 3 && pc.parts[s] && !R.setRight(pc, s); n++) go('cable', null, (t) => t.kind === 'knob' && t.slot === s); did('try'); R.tryDesk(pc); };
  if (job.goals.tried && !job.goals.desk) { // everything is there, and something is not set right
    if (Object.keys(plan).length) { did('order', 1); assert.equal(R.buy(state, Object.values(plan), 'fast'), ''); unpack(); for (const [slot, id] of Object.entries(plan)) go('install', state.items.find((i) => i.id === id && !i.used && !i.keep), (t) => t.slot === slot); }
    setUp(); const undone = R.checklist(job).filter((c) => !c.ok); assert(!undone.length, `${job.type}: ${undone.map((c) => c.text)}`); return;
  }
  if (job.cannot) { did('refuse'); return; }
  if (job.goals.desk || job.goals.keys) { // nothing to open, only things to put on the mat
    if (job.goals.keys) { assert.equal(R.buildKeyboard(state, job.best), ''); did('keys'); go('install', state.items.at(-1), (t) => t.slot === 'keyboard'); }
    else { did('order', 1); assert.equal(R.buy(state, Object.values(plan), 'fast'), ''); unpack(); for (const [slot, id] of Object.entries(plan)) go('install', state.items.find((i) => i.id === id && !i.used && !i.keep), (t) => t.slot === slot); if (job.goals.tried) setUp(); }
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
    if (slot === 'cooler' && !pc.paste) go('install', plan.paste ? state.items.find((i) => i.id === plan.paste) : 'paste', (t) => t.kind === 'paste');
    if (slot === 'ssd' && job.type === 'copy' && !item.keep) { did('copy'); const old = state.items.find((i) => i.keep === job.id); assert(R.copyDrive(old, item).ok); }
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
  const rouse = job.goals.woken && 'board';
  if (job.goals.mend || rouse) {
    const taken = take(rouse || job.goals.mend); const [{ item }] = taken; if (rouse) { did('clip'); assert(R.clipOn(item, 2, false).ok); }
    for (const i of (item.caps || []).keys()) if (R.BAD_CAPS.includes(item.caps[i])) { did('solder'); assert(R.solder(state, item, i)); }
    for (const t of taken) out[t.slot] = t.item;
    for (const s of R.SLOT_IDS) if (out[s]) { fit(s, out[s]); delete out[s]; }
  }
  if (kit) for (const s of R.SLOT_IDS) if (kit[s]) fit(s, state.items.find((i) => i.keep === job.id && i.id === kit[s])); // the parts came with it
  // Follow the plan stored with the job, in one order with one delivery fee.
  const wanted = R.SLOT_IDS.filter((s) => plan[s] && (PARTS[plan.case]?.kit?.[s] !== plan[s] || (s === 'cooler' && !PARTS[plan.case].kit.cpu)) && (pc.parts[s]?.id !== plan[s] || pc.parts[s].broken || pc.parts[s].other || pc.parts[s].spent));
  for (const s of R.SLOT_IDS) if (pc.parts[s]?.broken && !wanted.includes(s)) wanted.push(s);
  if (plan.paste) { did('order', 1); assert.equal(R.buy(state, [plan.paste], 'fast'), ''); unpack(); }
  if (wanted.length) {
    const ids = Object.fromEntries(wanted.map((s) => [s, plan[s] || pc.parts[s].id]));
    did('order', wanted.length);
    assert.equal(R.buy(state, Object.values(ids), 'fast'), ''); unpack();
    for (const s of wanted) if (pc.parts[s]) for (const u of take(s)) out[u.slot] = u.item;
    for (const s of R.SLOT_IDS) {
      if (R.HALVES.includes(s) && pc.parts[s] && !pc.parts[s].broken) continue; // a new power supply came with both of its halves
      if (ids[s]) fit(s, state.items.find((i) => i.id === ids[s] && !i.used && !i.broken && !i.keep));
      else if (out[s]) fit(s, out[s]);
    }
  }
  if (job.goals.files && job.type !== 'copy') { assert.equal(R.startRescue(state, state.items.find((i) => i.keep === job.id)), ''); did('rescue'); state.time += R.RESCUE_TIME; }
  for (const s of ['hdd', ...R.BAYS]) if (PARTS[pc.parts[s]?.id]?.asleep && !pc.parts[s].taped) { const [{ item }] = take(s); did('tape'); R.tape(item); fit(s, item); }
  for (const s of [...R.CARD_SLOTS, ...R.HENS]) if (pc.parts[s]?.crooked) fit(s, take(s)[0].item);
  if (!pc.paste || pc.parts.cooler.at === 'low' || (plan.paste && R.pasteOf(pc) !== PARTS[plan.paste].kind)) { const [c] = take('cooler'); fit('cooler', c.item); }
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
  for (const c of ROUTED) if (R.neatness(pc) < 1 && !pc.tidy && pc.cables[c] && routeOf(pc, c) !== bestRoute(pc, c)) {
    go('cable', null, (t) => t.kind === 'pick' && t.slot === c);
    go('cable', { cable: c }, (t) => t.kind === 'route' && Object.keys(HOLES)[t.i] === bestRoute(pc, c));
  }
  while (look('cable', null, (t) => t.kind === 'tie')) go('cable', null, (t) => t.kind === 'tie');
  all('install', 'screw');
  while (R.canFill(pc)) go('install', { coolant: 'cyan' }, (t) => t.kind === 'fill');
  Object.assign(pc.glow, job.glow, { fault: '' }); if (job.goals.face) pc.face = job.goals.face;
  pc.virus = false; // the scan on the test screen
  if (pc.parts.beside && !R.setRight(pc, 'beside')) go('cable', null, (t) => t.kind === 'knob');
  const split = Math.max(1, ...['gpu', ...R.CARD_SLOTS].map((s) => PARTS[pc.parts[s]?.id]?.split || 1)); if (split > 1) { did('look'); R.setBoard(pc, 'split', split); }
  if (pc.sings) pc.cap = true; if (pc.hot) { did('warm'); assert(R.padAt(pc, pc.hot.x, pc.hot.y)); }
  const result = R.pressPower(pc);
  assert(result.ok && R.usable(pc), `${job.type}: ${result.text}`);
  while (R.airIn(pc)) { did('look'); R.rock(pc); }
  for (const kind of Object.keys(job.goals.cards || {})) if (R.linkOf(pc, kind).state === 'off') { did('look'); R.flipLink(pc, kind); }
  if (job.goals.steady) { did('look'); R.pullMains(pc); }
  if (job.goals.team || job.goals.tape) { state.time += R.REBUILD + 1; R.passTime(state); }
  if (job.goals.files && job.type !== 'copy') assert.equal(R.restore(state, job), '');
  if (job.goals.same) { did('tune'); assert(R.setTune(pc, R.limitOf(pc) - 2), 'it will not run any faster'); }
  assert(R.measure(pc), 'the benchmark crashed');
  go('install', 'panel', (t) => t.slot === 'panel');
  all('install', 'screw');
  if (job.goals.loop) { R.setBench(state, null); overnight(); } // on the shelf no lightning gets at it
  const undone = R.checklist(job).filter((c) => !c.ok);
  assert(!undone.length, `${job.type}: ${undone.map((c) => c.text)} ${JSON.stringify([job.goals, plan, job.before])} ${R.temperature(pc)}`);
}
