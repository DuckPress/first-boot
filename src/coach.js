// The guide for the first time: what would somebody with experience do next? It looks at what is on the bench and names one step at a time.
// Plain data in and out, without a screen, so a test can let a player who only does what it says finish the jobs. `page` is where to read on.
import { PARTS } from './parts.js';
import * as R from './rules.js';
import { ROUTED, HOLES, routeOf, bestRoute } from './cables.js';
import { ledKey } from './style.js';
import { pageOf, seek, GUIDES } from './guides.js';
import { byHand, opens, slackOf } from './dust.js';

const DO = {
  walk: 'Look around with the mouse, and walk with W, A, S and D. Your computer is on the desk by the wall: walk up to it and press E.',
  mail: 'Open Mail. People write when something is broken.', letter: 'Choose a letter from somebody who needs a hand.', accept: 'Read what is wrong, and tell them to bring it in.',
  leavedesk: 'That is all here. Stand up.', shelf: 'Their PC is waiting. Walk up to the shelf or the workbench and press E.', counter: 'Somebody is waiting at the counter. Walk over and press E.',
  panel: 'The parts are behind the side panel. Hold the mouse button on each of its two screws, then click the panel to lift it off.',
  dust: 'Choose Clean, and click everything that does not belong in there. Hair and cobwebs come out by hand, and what sticks needs a second blast.', front: 'The front of this case comes off. Click it: then one blast of air goes right through.', frontback: 'All clean. Put the front of the case back on.', slack: 'One plug is only halfway in, and a blast of air would blow it out. Choose Cables, and push it all the way in.', drain: 'The old water has to come out first. Choose Clean, and drain the loop.',
  out: 'This has to come out. Undo what glows: hold the mouse button on a screw, click a part to lift it.', order: 'You need a part for this. Order it from Parts & Parcel on the shop computer.',
  box: 'Your order is here. Walk to the box by the window, and hold E to cut the tape.', tomorrow: 'The part is on its way. Do something else until then, or go home by the street door.',
  hold: 'Pick up the new part from the list on the right.', place: 'Click the place that glows to put it there.', paste: 'The processor needs thermal paste before the cooler goes on. Take the grey tube, and click the processor.',
  screw: 'Hold the mouse button on every screw that glows, until it is tight.', cable: 'Choose Cables, and click every plug that glows.', join: 'Every end of the tube has to go somewhere. Click an end that glows, then the place it goes to.', fill: 'Take a bottle of coolant from the list, and squeeze until the loop is full.',
  knob: 'Something is not set right. Click the switch or knob that glows.', wires: 'Turn the PC round. Click a wire that lies on the bench, then the socket it belongs in. Power comes first.', dock: 'Click “Plug in the dock”. It does the wires at the back for you.',
  power: 'Press Power, and watch what happens.', virus: 'Click “Use this PC”, open Sieve, and let it scan. Throw out the nasty files, and keep the ones that belong to somebody.', score: 'Click “Use this PC”, and run FrameMark to see how fast it is.',
  firm: 'The plug is in, but not all the way, and that is how they melt. Push it once more, until it clicks.', turn: 'This is on the other side. Turn the PC round.', close: 'Take the side panel from the list and put it back. Then tighten its two screws.', finish: 'Everything that has to be done is done. Send it back.', refuse: 'You cannot do this, and nobody else can either. Tell them so: “It cannot be done”.',
  tidy: 'Loose cables stand in the wind. Choose Cables, pick one up, and push it through the hole right behind its plug. Tie them when they all sit well.',
  solder: 'This can be mended. Lay it on the soldering mat, and replace every part that has burst.', waker: 'It has only forgotten what it was told. Lay it out, get the clip, and find the right chip.', rig: 'Their files are still on the old drive. Put it in the rescue rig, and give it time.', restore: 'The files are saved. Start the PC, click “Use this PC”, and copy them back.', copier: 'Copy the old drive to the new one first. Open the copier.', filling: 'A drive is being read or filled. That takes its time, so do something else in the shop.',
  keys: 'They want a keyboard of their own. Open the keyboard mat, and build one that suits the ticket.', tryout: 'Try everything out, and look at what does not work yet.', night: 'The loop has to stand for a night, to see whether it leaks. Do something else, or go home by the street door.', read: 'What is left needs something special.',
  line: 'Move the mouse until the part stands right over its slot.', notch: 'Compare the two yellow marks. They have to be at the same end. If not, turn it round with R.', press: 'Hold the mouse button to press, and let go while the bar is in the green.',
};
export const KINDS = Object.keys(DO);
const PAGE = { firm: 'melted', front: 'dust', frontback: 'dust', slack: 'dust', walk: 'firstday', mail: 'firstday', letter: 'firstday', accept: 'firstday', leavedesk: 'firstday', shelf: 'firstday', counter: 'firstday', panel: 'opening', out: 'opening', hold: 'opening', place: 'opening', screw: 'opening', close: 'sendback', finish: 'sendback', order: 'ordering', box: 'ordering', tomorrow: 'ordering', wires: 'plugging', dock: 'plugging', power: 'plugging', line: 'pressing', notch: 'pressing', press: 'pressing' };

// The page about what is wrong with this PC: what it said when it was switched on, or else the page about this kind of job.
const PAGES = GUIDES.flatMap((g) => g.pages);
export const pageAbout = (job, said = '') => (said && (job?.vague || job?.type === 'flip') ? seek(said)[0] : null) || PAGES.filter((p) => p.jobs.includes(job?.type)).sort((a, b) => a.jobs.indexOf(job.type) - b.jobs.indexOf(job.type))[0] || null; // the page that is mostly about it
export const pageFor = (step, job, said) => pageOf(PAGE[step.kind]) || pageAbout(job, said);

// What has to be done to this PC now. `looked` says whether anybody has switched it on yet: before that, nobody can know what is broken.
export const nextMove = (state, job, looked = true) => move(state, job, looked) || say('read'); // there is always something to say, or the page would have nothing to show
function move(state, job, looked) {
  const { pc, goals, before } = job; const step = (kind, more = {}) => ({ kind, text: DO[kind], ...more });
  if (job.cannot) return step('refuse', { act: ['refuse', ''] });
  const plan = goals.kit || job.plan || {}; const table = R.goalsWithoutPc(job);
  if (goals.keys) return R.checklist(job).every((c) => c.ok) ? step('finish', { act: ['finish', ''] }) : step('keys', { act: ['keymat', ''] });
  // Something to click in the PC. When it cannot be reached yet, the panel or the other side comes first.
  const touch = (kind, mode, held, want, more = {}) => {
    const target = R.targets(pc, mode, held).find(want); if (target) return step(kind, { mode, held, target, ...more });
    if (pc.panel.on) { const bare = { ...pc, panel: { on: false, screws: [false, false] } }; if (![false, true].some((turned) => R.targets({ ...bare, turned }, mode, held).some(want))) return null; const p = R.targets(pc, 'remove').find((t) => t.slot === 'panel'); return p && step('panel', { mode: 'remove', target: p }); }
    if (R.twoSided(pc)) { const there = R.targets({ ...pc, turned: !pc.turned }, mode, held).some(want); if (there) return step('turn', { act: ['turn', ''], flip: true }); }
    return null;
  };
  const wires = () => { if (!pc.parts.case || !R.toPlug(pc, true).length) return null; if (R.hasFitting(state, 'dock') && R.toPlug(pc).length) return step('dock', { act: ['dock', ''] }); const w = R.toPlug(pc, true)[0];
    if (R.wiredTo(pc, w)) return step('wires', { mode: 'back', target: R.targets(pc, 'back').find((t) => t.kind === 'pull' && t.slot === w) }); return step('wires', { mode: 'back', held: { wire: w }, first: R.targets(pc, 'back').find((t) => t.kind === 'wire' && t.slot === w), target: R.targets(pc, 'back', { wire: w }).find((t) => t.kind === 'plug' && t.slot === R.rightSocket(pc, w)) }); };
  const inStock = (want) => { const i = state.items.findIndex(want); return i < 0 ? null : [state.items[i], i]; };
  if (!looked && !table && !goals.kit) { const w = wires(); if (w) return w; if (!pc.on) return step('power', { act: ['power', ''] }); }

  // Which part goes where in the end, and which of them have to come in new.
  const bad = (p) => p.broken || p.other || p.spent; const asleep = goals.mend || (goals.woken && 'board');
  const ids = Object.fromEntries(R.SLOT_IDS.filter((s) => s in plan ? plan[s] : before[s]).map((s) => [s, plan[s] || before[s]]));
  if (goals.towed || pc.parts.beside) ids.beside ??= pc.parts.beside?.id;
  const kit = pc.parts.case?.id !== ids.case && PARTS[ids.case]?.kit; const comes = (s) => !!kit && kit[s] === ids[s]; // it comes with the case, and leaves with it
  // Whoever chose other parts than the plan did, or another slot, may be right as well. So this asks whether the PC would pass once it is put together.
  const passes = (more) => {
    const t = structuredClone(job); const p = t.pc; for (const s of more) { delete p.parts[s]; if (R.whyNotFit(p, ids[s], s)) return false; p.parts[s] = { id: ids[s], broken: false, used: true, screws: [] }; }
    for (const x of Object.values(p.parts)) x.screws.fill(true); for (const s of R.GEAR_SLOTS) if (p.parts[s]) p.parts[s].turn = R.rightTurn(p, s);
    Object.assign(p, { paste: p.paste || true, virus: false, dust: p.dust.map(() => false), panel: { on: true, screws: [true, true] }, tidy: true, slack: undefined, routes: undefined, face: goals.face || p.face, steady: R.backedUp(p), joins: R.joinAll(p) });
    for (const c of [...R.neededCables(p), ...R.looseLights(p).map(ledKey)]) p.cables[c] = true; if (R.hasLoop(p)) Object.assign(p.coolant, { level: R.FULL, murky: false, tested: true, air: 0 });
    if (table) R.tryDesk(p); else { R.plugAll(p, true); if (!R.pressPower(p).ok) return false; if (goals.score) R.measure(p); } return R.checklist(t).every((c) => !c.must || c.ok);
  };
  const asPlanned = R.SLOT_IDS.filter((s) => ids[s] && s !== asleep && !comes(s) && (!pc.parts[s] || pc.parts[s].id !== ids[s] || bad(pc.parts[s]) || pc.parts[s].until > 1e8 && plan[s]));
  const gaps = asPlanned.filter((s) => !pc.parts[s] || bad(pc.parts[s])); const fine = passes([]); const wrong = fine ? [] : gaps.length < asPlanned.length && passes(gaps) ? gaps : asPlanned;
  const mine = state.items.filter((i) => !i.broken && !i.other && !i.spent && !R.isElses(i, job) && !R.reading(state, i)); const got = {}; const missing = [];
  for (const s of wrong) { const i = mine.findIndex((x) => x.id === ids[s] && (!x.used || R.ownerOf(x) === job.id || !before[s] || before[s] !== ids[s])); if (i >= 0) [got[s]] = mine.splice(i, 1); else missing.push(ids[s]); }
  if (plan.paste && R.pasteOf(pc) !== PARTS[plan.paste].kind && !state.items.some((i) => i.id === plan.paste)) missing.push(plan.paste);
  const own = asleep && !pc.parts[asleep] && inStock((i) => i.keep === job.id && PARTS[i.id].type === R.SLOTS[asleep].type); if (own && !own[0].broken && !own[0].asleep) got[asleep] = own[0];
  if (missing.length) {
    const box = state.boxes.find((b) => b.parts.some((id) => missing.includes(id))); if (box) return step('box', { box: box.id });
    const coming = state.orders.flat(); const buy = missing.filter((id) => { const i = coming.indexOf(id); if (i < 0) return true; coming.splice(i, 1); return false; });
    return buy.length ? step('order', { buy }) : step('tomorrow');
  }
  // Takes a part out, and first whatever is fixed to it.
  const out = (s) => { const own = s === 'case' && PARTS[pc.parts.case.id].kit; const over = R.SLOT_IDS.find((x) => x !== s && pc.parts[x] && !R.HALVES.includes(x) && (own ? !R.DESK_SLOTS.includes(x) && own[x] !== pc.parts[x].id : R.SLOTS[x].needs === s)); return over ? out(over) : touch('out', 'remove', null, (t) => t.slot === s); };
  if (!table && pc.coolant.murky && pc.coolant.level) { const d = touch('drain', 'clean', null, (t) => t.kind === 'drain'); if (d) return d; }
  const front = () => touch(pc.frontOff ? 'frontback' : 'front', 'clean', null, (t) => t.kind === 'front');
  if (goals.clean && pc.dust.includes(true)) return (slackOf(pc) && touch('slack', 'cable', null, (t) => t.kind === 'cable')) || (!pc.frontOff && !pc.panel.on && opens(pc) && pc.dust.filter((d, i) => d && !byHand(pc, i)).length > 2 && front()) || touch('dust', 'clean', null, (t) => t.kind === 'dust');
  if (pc.frontOff && !pc.panel.on) return front();
  if (!fine) for (const s of R.SLOT_IDS) if (pc.parts[s] && plan[s] === null) return out(s);
  for (const s of wrong) if (pc.parts[s]) return out(s);
  if (pc.parts[asleep] && (pc.parts[asleep].broken || pc.parts[asleep].asleep)) return out(asleep);
  if (own && !got[asleep]) return own[0].asleep ? step('waker', { act: ['waker', own[1]], item: own[0] }) : step('solder', { act: ['solder', own[1]], item: own[0] });
  const files = goals.files && inStock((i) => i.keep === job.id && PARTS[i.id].type === 'ssd');
  if (files && files[0].broken && files[0].until === undefined) return state.items.some((i) => R.reading(state, i)) ? step('filling') : step('rig', { act: ['rig', files[1]], item: files[0] });
  if (files && !files[0].broken && job.type === 'copy' && got.ssd && got.ssd.files !== job.id) return step('copier', { act: ['copier', files[1]], item: files[0], to: got.ssd });
  for (const s of R.HENS) if (pc.parts[s]?.crooked) return out(s);
  if (pc.parts.cooler && !table && (pc.parts.cooler.at === 'low' || !pc.paste || (plan.paste && R.pasteOf(pc) !== PARTS[plan.paste].kind))) return out('cooler');
  const place = (s) => {
    if (s === 'cooler' && !pc.paste) return touch('paste', 'install', plan.paste ? state.items.find((i) => i.id === plan.paste) : 'paste', (t) => t.kind === 'paste');
    const front = PARTS[ids[s]].rad && (ids.fan3 || [ids.ram1, ids.ram2].some((id) => PARTS[id]?.tall > 50) || (s !== 'rad2' && R.RAD_SLOTS.some((o) => o !== s && PARTS[ids[o]]?.rad && pc.parts[o]?.at === 'top'))); const fits = R.targets(pc, 'install', got[s]).filter((t) => t.kind === 'slot' && t.slot === s);
    return touch('place', 'install', got[s], (t) => t.kind === 'slot' && t.slot === s && (!front || fits.length < 2 || t.i === 1));
  };
  for (const s of R.SLOT_IDS) if (got[s] && !pc.parts[s]) { const p = place(s); if (p) return p; }
  // Something that was never in there, and stands in the way or stops it from starting.
  const extra = Object.keys(ids).length && !fine && R.SLOT_IDS.find((s) => pc.parts[s] && !ids[s] && !(PARTS[ids.case]?.kit?.[s] === pc.parts[s].id)); if (extra && (Object.keys(got).some((s) => !pc.parts[s]) || pc.parts[extra].broken || (table && extra === 'case'))) return out(extra);
  const cable = !table || pc.parts.monitor || Object.keys(pc.parts).length ? touch('cable', 'cable', null, (t) => t.kind === 'cable') : null; if (cable && cable.kind === 'cable') return cable;
  const knob = R.GEAR_SLOTS.find((s) => pc.parts[s] && !R.setRight(pc, s)); if (knob && (table || knob === 'beside')) { const k = R.targets(pc, 'cable').find((t) => t.kind === 'knob' && t.slot === knob); if (k) return step('knob', { mode: 'cable', target: k }); }
  if (table) return goals.tried && !R.checklist(job).every((c) => c.ok) ? step('tryout', { act: ['trydesk', ''] }) : step('finish', { act: ['finish', ''] });

  // What is loose, unplugged or empty inside. With the panel on nobody sees it, so only what is known to be undone counts.
  const loose = R.SLOT_IDS.some((s) => pc.parts[s]?.screws?.includes(false)); if (loose) { const t = touch('screw', 'install', null, (x) => x.kind === 'screw' && x.slot !== 'panel'); if (t) return t; }
  if (R.neededCables(pc).some((c) => !pc.cables[c])) { const t = touch('cable', 'cable', null, (x) => x.kind === 'cable'); if (t) return t; }
  if (goals.melted && slackOf(pc)) { const t = touch('firm', 'cable', null, (x) => x.kind === 'cable'); if (t) return t; }
  if (R.looseEnds(pc).length) { const end = touch('join', 'cable', null, (t) => t.kind === 'end'); if (end?.kind !== 'join') return end; const held = { tube: end.target.slot }; const to = R.joinAll(pc)[held.tube]; const list = R.targets(pc, 'cable', held).filter((t) => t.kind === 'join'); return { ...end, held, first: end.target, target: list.find((t) => t.slot === to) || list[0] }; }
  if (R.canFill(pc)) return touch('fill', 'install', { coolant: 'cyan' }, (t) => t.kind === 'fill');
  const tidy = () => {
    if (pc.tidy) return R.neatness(pc) < 1 && R.targets(pc, 'cable').some((t) => t.kind === 'untie') ? touch('tidy', 'cable', null, (t) => t.kind === 'untie') : null; const c = ROUTED.find((x) => pc.cables[x] && routeOf(pc, x) !== bestRoute(pc, x)); if (!c) return touch('tidy', 'cable', null, (t) => t.kind === 'tie');
    const up = touch('tidy', 'cable', null, (t) => t.kind === 'pick' && t.slot === c); if (up?.kind !== 'tidy') return up; const held = { cable: c }; return { ...up, held, first: up.target, target: R.targets(pc, 'cable', held).find((t) => t.kind === 'route' && Object.keys(HOLES)[t.i] === bestRoute(pc, c)) };
  };
  if (goals.kit && R.neatness(pc) < 1) { const t = tidy(); if (t) return t; }
  const open = () => R.checklist(job).filter((c) => c.must && !c.ok && c.text !== 'Side panel on' && c.text !== 'Every screw tight');
  if (!pc.verified || pc.virus || (goals.score && open().length)) { const w = wires(); if (w) return w; if (!pc.on && R.boot(pc).light === 'heat' && pc.dust.includes(true)) return touch('dust', 'clean', null, (x) => x.kind === 'dust'); if (!pc.on && looked && R.boot(pc).light === 'heat' && R.neatness(pc) < 1) { const t = tidy(); if (t) return t; } if (!pc.on) return looked && !R.boot(pc).ok ? step('read', { left: [] }) : step('power', { act: ['power', ''] }); }
  if (pc.verified && (goals.temp && R.temperature(pc) > goals.temp || goals.noise && R.noise(pc) > goals.noise)) { const t = pc.dust.includes(true) ? touch('dust', 'clean', null, (x) => x.kind === 'dust') : R.neatness(pc) < 1 && tidy(); if (t) return t; }
  if (goals.files && job.type !== 'copy' && pc.parts.ssd?.files !== job.id) { const old = files && files[0]; if (old?.until && R.reading(state, old)) return step('filling'); return step('restore', { act: ['sit', ''] }); }
  if (goals.team && !pc.lost && R.BAYS.some((b) => pc.parts[b]?.until && pc.parts[b].until < 1e8)) return step('filling');
  if (goals.virus && pc.virus) return step('virus', { act: ['sit', ''] });
  if (goals.score && pc.score < goals.score && !pc.score) return step('score', { act: ['sit', ''] });
  const left = open(); if (left.length) return left.some((c) => /night on the shelf/.test(c.text)) ? step('night') : step('read', { left: left.map((c) => c.text) });
  if (!pc.panel.on && pc.dust.includes(true)) return touch('dust', 'clean', null, (t) => t.kind === 'dust'); // that is worth a star, now that it is open
  if (!pc.panel.on || pc.panel.screws.includes(false)) return pc.panel.on ? step('close', { mode: 'install', target: R.targets(pc, 'install').find((t) => t.kind === 'screw' && t.slot === 'panel') }) : touch('close', 'install', 'panel', (t) => t.slot === 'panel');
  return step('finish', { act: ['finish', ''] });
}
export const say = (kind) => ({ kind, text: DO[kind] });
