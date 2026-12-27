// Which way the power cables run. A cable can hang loose in front, or come out of a hole in the back of the case.
import { PARTS } from './parts.js';

// The holes in the back of a case: layout.js says where they are. The cheapest cases have none in the corner.
export const HOLES = { corner: { name: 'the hole in the corner' }, upper: { name: 'the upper hole' }, lower: { name: 'the lower hole' } };
// For each cable, the holes from nearest to farthest.
const NEAR = { main: ['upper', 'lower', 'corner'], cpu: ['corner', 'upper', 'lower'], gpu: ['lower', 'upper', 'corner'] };
export const ROUTED = Object.keys(NEAR);
export const holesOf = (pc) => Object.keys(HOLES).filter((h) => h !== 'corner' || !PARTS[pc.parts.case?.id]?.plainBack);
export const bestRoute = (pc, c) => NEAR[c].find((h) => holesOf(pc).includes(h));
// A tied PC without routes of its own was done properly by somebody else.
export const routeOf = (pc, c) => pc.routes?.[c] ?? (pc.tidy ? bestRoute(pc, c) : 'loose');
const plugged = (pc) => ROUTED.filter((c) => pc.cables[c]);
export const hidden = (pc) => plugged(pc).filter((c) => routeOf(pc, c) === bestRoute(pc, c)).length;
// From 0, everything hanging loose, to 1: every cable out of sight and tied. A cable that takes the long way round counts for half.
export function neatness(pc) {
  if (PARTS[pc.parts.case?.id]?.kit || PARTS[pc.parts.board?.id]?.behind) return 1; // the only lead is outside, or behind the board
  const list = plugged(pc);
  if (!list.length) return 0;
  const run = list.reduce((sum, c) => sum + (routeOf(pc, c) === bestRoute(pc, c) ? 1 : routeOf(pc, c) === 'loose' ? 0 : 0.5), 0) / list.length;
  return run === 1 && pc.tidy ? 1 : run * 0.8 + (pc.tidy ? 0.2 : 0);
}
// Undoes the tie. Every cable stays where it was.
export function untie(pc) { pc.routes = Object.fromEntries(plugged(pc).map((c) => [c, routeOf(pc, c)])); pc.tidy = false; }
export const runNeatly = (pc) => { pc.routes = Object.fromEntries(plugged(pc).map((c) => [c, bestRoute(pc, c)])); pc.tidy = true; };
