// A water loop made from separate parts: what the water runs through, how the tubes join it up, and how much heat it carries off.
// The Tidepool kit is one part with its own four tubes (`loop` in parts.js), and nothing in here is about that.
import { PARTS } from './parts.js';
import { layoutOf, radiatorPorts } from './layout.js';

export const LOOP_SLOTS = ['rad1', 'rad2', 'pump', 'tank', 'fits', 'tube'];
// Where each radiator of a loop hangs. Coolers and graphics cards that bring one of their own can use either place: see `at`.
export const RAD_AT = { rad1: 'top', rad2: 'front' };
const part = (pc, slot) => PARTS[pc.parts[slot]?.id];

// Everything the water runs through, in the order most people would join it.
export const stops = (pc) => ['pump', 'cooler', 'rad1', 'gpu', 'rad2', 'tank'].filter((s) => part(pc, s) && (s !== 'cooler' || part(pc, s).waterblock) && (s !== 'gpu' || (part(pc, s).water && !part(pc, 'cooler')?.loop)));
// `pc.joins` says where the tube from each stop goes. Whatever makes no sense in it is left out, because shop files get passed around.
// The one strict rule about the order: the tank feeds the pump, or it would run dry.
export function joinsOf(pc) {
  const all = stops(pc); const out = {};
  if (pc.parts.tube) for (const from of all) { const to = pc.joins?.[from]; if (all.includes(to) && to !== from && (from === 'tank') === (to === 'pump') && !Object.values(out).includes(to)) out[from] = to; }
  return out;
}
const canJoinUp = (pc) => !!(pc.parts.tube && pc.parts.pump && pc.parts.tank);
export const looseEnds = (pc) => { const joins = joinsOf(pc); return canJoinUp(pc) ? stops(pc).filter((s) => !joins[s]) : []; };
// One tube out and one tube in at every stop, all in a single ring.
export function closed(pc) {
  if (!canJoinUp(pc)) return false;
  const joins = joinsOf(pc); let at = 'pump'; let n = 0;
  do { at = joins[at]; n++; } while (at && at !== 'pump' && n < 9);
  return at === 'pump' && n === stops(pc).length;
}
// Whether a tube may go from one stop to another. It may not close the ring while something is still left out, so whatever a player does first, it can always be finished.
export function canJoin(pc, from, to) {
  const all = stops(pc); const joins = joinsOf(pc);
  if (!all.includes(from) || !all.includes(to) || from === to || joins[from] || Object.values(joins).includes(to) || (from === 'tank') !== (to === 'pump')) return false;
  const next = { ...joins, tank: 'pump' }; let at = to; let n = 1;
  while (at !== from && next[at] && n < 9) { at = next[at]; n++; }
  return at !== from || n === all.length;
}
// Every tube at once, processor first.
export const joinAll = (pc) => { const all = stops(pc); return Object.fromEntries(all.map((s, i) => [s, all[(i + 1) % all.length]])); };

// Copper and aluminium in the same water eat each other. Says which part does not belong with `p`.
export const clash = (pc, p, slot) => ['cooler', 'gpu', 'rad1', 'rad2'].filter((s) => s !== slot).map((s) => part(pc, s)).find((o) => o?.metal && p.metal && o.metal !== p.metal);
export const crusty = (pc) => ['cooler', 'gpu'].some((s) => part(pc, s)?.metal && clash(pc, part(pc, s), s)) || !!(part(pc, 'rad1') && clash(pc, part(pc, 'rad1'), 'rad1'));

// ---------- Flow ----------

// How fast the pump runs, as a player can set it. Quiet pumps push less.
export const SPEEDS = { low: { name: 'Quiet', s: 0.45 }, mid: { name: 'Normal', s: 0.75 }, high: { name: 'Full', s: 1 } };
export const speedOf = (pc) => SPEEDS[Object.hasOwn(SPEEDS, pc.pump) ? pc.pump : 'mid'].s;
const lengthOf = (line) => line.slice(1).reduce((n, p, i) => n + Math.hypot(...p.map((v, k) => v - line[i][k])), 0) * 0.09; // in metres
// What one tube adds. The bore counts most, then its length. A good corner costs next to nothing, but one that has folded nearly shuts the tube,
// and thin soft tube gets squeezed where it has to turn within a few centimetres.
function tubeDrag(pc, from, to) {
  const p = part(pc, 'tube'); const line = tubeLine(pc, from, to); const corners = line.length - 2; const bad = Math.max(0, 40 - gradeOf(pc, from)) / 30;
  const tight = line.slice(1).filter((v, i) => Math.hypot(...v.map((n, k) => n - line[i][k])) < 0.45).length;
  return lengthOf(line) * (p.thick ? 0.034 : 0.08) + 0.02 + (p.hard ? corners * (0.012 + bad ** 3 * 0.9) : p.thick ? 0 : tight * 0.05);
}
// Litres an hour. A pump pushes less the faster the water goes, and the loop holds back with the square of the speed, so there is one point where the two agree.
export function flowOf(pc) {
  const kit = part(pc, 'cooler')?.loop; if (!kit && !closed(pc)) return 0;
  if (!(pc.coolant.level > 0) || part(pc, 'pump')?.broken) return 0;
  const { head: a, slip: b } = kit ? { head: 38.8, slip: 1.52 } : part(pc, 'pump'); const s = speedOf(pc) * (1 - 0.3 * airIn(pc)); // a pump that chews on air has less to push
  const drag = (kit ? 1.35 : stops(pc).reduce((n, x) => n + (part(pc, x).drag || (x === 'tank' ? 0.04 : 0)), 0) + Object.entries(joinsOf(pc)).reduce((n, [from, to]) => n + tubeDrag(pc, from, to), 0)) + (pc.coolant.murky ? 9 : 0);
  return (60 * s * (Math.sqrt(b * b + 4 * drag * a) - b)) / (2 * drag);
}
// Air is left in a loop that has just been filled. It is carried off to the tank while the water runs, but a slow stream leaves it sitting in a radiator at the top.
export const airIn = (pc) => (Number.isFinite(pc.coolant?.air) ? Math.min(1, Math.max(0, pc.coolant.air)) : 0);
export const CARRIES = 50; export const CARRIES_UP = 115; // litres an hour that move a bubble along a tube, and out of a radiator at the top
export function bleed(pc, seconds) {
  const air = airIn(pc); if (!air || !pc.on) return; const flow = flowOf(pc); const least = pc.parts.rad1 && flow < CARRIES_UP ? 0.45 : 0; // what stays behind until somebody rocks the case
  if (flow > CARRIES) pc.coolant.air = Math.max(Math.min(air, least), air - (seconds * flow) / 4000);
  if (pc.coolant.air < 0.02) pc.coolant.air = 0;
}
export const rock = (pc) => { pc.coolant.air = Math.max(0, airIn(pc) - 0.35); };

// ---------- Heat ----------

// How many degrees warmer than the room the water gets. `pull` is how many watts each fan's worth of radiator carries off for every degree.
export function rise(pc, watts) {
  const carried = ['rad1', 'rad2'].reduce((n, s) => n + ((part(pc, s)?.rad || 0) / 120) * (part(pc, s)?.pull || 0), 0);
  const flow = flowOf(pc) || 1; return carried ? watts / (carried * (flow / (flow + 13)) * 1.057) : 99; // a slow stream has cooled down before it is halfway through
}
// Water that comes straight from the graphics card is no longer cool. The order matters no more than this.
export function afterCard(pc) {
  const from = Object.fromEntries(Object.entries(joinsOf(pc)).map(([a, b]) => [b, a])); let at = from.cooler;
  for (let n = 0; ['pump', 'tank'].includes(at) && n < 3; n++) at = from[at];
  return at === 'gpu';
}

// ---------- Bends ----------

export const PLAIN = 65; // what a bend from the shop is worth: fine, and nobody will say a word about it
export const FINE = 75; // from here on, people notice
// How well the hard tubes in a PC are bent, from 0 to 100. Soft tube has no bends to look at.
export function craft(pc) {
  const list = part(pc, 'tube')?.hard ? Object.keys(joinsOf(pc)) : [];
  return list.length ? Math.round(list.reduce((sum, s) => sum + gradeOf(pc, s), 0) / list.length) : 0;
}
export const gradeOf = (pc, from) => (Number.isFinite(pc.bends?.[from]) ? Math.min(100, Math.max(0, pc.bends[from])) : PLAIN);

// ---------- Where the tubes run ----------

// The hole where water leaves a stop, or goes in, as [x, y, z] in the case.
export function port(pc, stop, out) {
  const L = layoutOf(pc);
  if (stop === 'rad1' || stop === 'rad2') return radiatorPorts(part(pc, stop).rad, RAD_AT[stop], L)[out ? 1 : 0];
  if (stop === 'gpu') { const p = part(pc, 'gpu'); const [x, y, z] = L.slots.gpu.at; return [x + (p.length / 90) * 0.62 + (out ? 0.05 : -0.35), y - 0.09, z + p.high / 90 + 0.14]; }
  return { pump: out ? [-0.17, L.bottom + 0.42, 0.58] : [0.24, L.bottom + 0.18, 0.58], tank: out ? [1.25, L.bottom + 0.18, 0.6] : [1.05, L.bottom + 1.42, 0.5], cooler: [L.slots.cooler.at[0] + (out ? 0.17 : -0.17), L.slots.cooler.at[1], -0.35] }[stop];
}
// The corners a tube goes round, from port to port. Each tube has a layer of its own in front of the parts, so that they pass each other.
export function tubeLine(pc, from, to) {
  const z = 0.92 + 0.028 * stops(pc).indexOf(from);
  const leave = (stop, at) => (stop === 'rad1' ? [at, [at[0], at[1] - 0.3, at[2]]] : stop === 'rad2' ? [at, [at[0] - 0.3, at[1], at[2]]] : [at]);
  const a = leave(from, port(pc, from, true)); const b = leave(to, port(pc, to, false)); const p = a.at(-1); const q = b.at(-1);
  const line = [...a, [p[0], p[1], z], [p[0], q[1], z], [q[0], q[1], z], ...b.reverse()];
  return line.filter((v, i) => !i || Math.hypot(...v.map((n, k) => n - line[i - 1][k])) > 0.03);
}
