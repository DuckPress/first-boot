// Closes the fingers round every tool until they touch it, and writes the poses down: node tools/grips.mjs. Run it after changing src/held.js, src/handbones.js or the hand.
import fs from 'node:fs'; import path from 'node:path'; import * as THREE from 'three';
import { DIGITS, skeleton, bend, flat, pieces } from '../src/handbones.js'; import { HELD, turned } from '../src/held.js';
const V = (a) => new THREE.Vector3(...a); const TOUCH = -1.2; // skin gives a little
export const distance = (solids, p) => Math.min(...solids.map(([a, b, r]) => { if (r !== undefined) { // a rod with flat ends
  const [A, B] = [V(a), V(b)]; const d = B.clone().sub(A); const l = d.length(); d.divideScalar(l); const q = p.clone().sub(A); const along = q.dot(d); const out = q.addScaledVector(d, -along).length() - r; const end = Math.max(-along, along - l); return Math.min(Math.max(out, end), 0) + Math.hypot(Math.max(out, 0), Math.max(end, 0)); }
  const q = [p.x - a[0], p.y - a[1], p.z - a[2]].map((v, k) => Math.abs(v) - b[k]); return Math.min(Math.max(...q), 0) + Math.hypot(...q.map((v) => Math.max(v, 0))); }));
const bones = skeleton(1); const LIMITS = [[-0.4, 1.4], [-10, 90], [0, 108], [0, 70]]; const THUMB = [[5, 75], [-10, 70], [35, 115], [-10, 60], [-10, 75]];
// Points along the palm side of every piece, each with how thick the finger is there.
function touches(p) {
  bend(bones, p); return pieces(bones, 1).map((list, i) => list.flatMap(([a, b], n) => [0.2, 0.5, 0.8, 1].map((t) => ({ n, t, at: a.clone().lerp(b, t), r: (DIGITS[i].deep[[1, 3, 5][n]] + DIGITS[i].wide[[1, 3, 5][n]]) / 4 }))));
}
export const gapsOf = (tool, pose) => fit(tool, pose).gaps;
export function fit(tool, given) {
  const want = flat(tool.start); const p = given ? [...given] : [...want]; const back = turned(tool).invert(); const at = V(tool.at); const skip = tool.skip || [];
  const local = (v) => { const palm = bones[1]; return v.clone().applyMatrix4(palm.matrixWorld.clone().invert()).sub(at).applyQuaternion(back); };
  const gaps = () => touches(p).map((l) => l.map((x) => ({ ...x, gap: distance(tool.solids, local(x.at)) - x.r })));
  const cost = () => {
    const all = gaps(); let c = 0;
    all.forEach((l, i) => { if (skip.includes(i)) return; for (const x of l) if (x.gap < TOUCH) c += ((x.gap - TOUCH) * 1.6) ** 2; for (const n of (i === 4 ? [2] : tool.pads?.[i] || [1, 2])) c += (Math.min(...l.filter((x) => x.n === n).map((x) => x.gap)) - TOUCH) ** 2 * (n === 2 ? 2 : 0.7); });
    // The thumb does not go through the fingers, and they not through each other.
    for (const a of all[4]) for (let i = 0; i < 4; i++) for (const b of all[i]) { const d = a.at.distanceTo(b.at) - a.r - b.r; if (d < 0) c += d * d; }
    for (let i = 0; i < 3; i++) for (const a of all[i]) for (const b of all[i + 1]) { const d = a.at.distanceTo(b.at) - a.r - b.r + 1.5; if (d < 0) c += d * d * 0.7; }
    for (let i = 0; i < 21; i++) c += ((p[i] - want[i]) / (i < 16 && i % 4 === 0 ? 0.5 : i % 4 === 3 && i < 16 ? 18 : 22)) ** 2 * 3; return c;
  };
  let best = cost(); for (let step = given ? 0 : 8; step > 0.2; step *= 0.72) for (let round = 0; round < 6; round++) for (let i = 0; i < 21; i++) { const small = i < 16 && i % 4 === 0; const [lo, hi] = i < 16 ? LIMITS[i % 4] : THUMB[i - 16]; for (const way of [1, -1]) { const was = p[i]; p[i] = Math.max(lo, Math.min(hi, was + way * step * (small ? 0.04 : 1))); const c = cost(); if (c < best) best = c; else p[i] = was; } }
  return { pose: p.map((v) => Math.round(v * 100) / 100), cost: best, gaps: gaps().map((l) => [0, 1, 2].map((n) => +Math.min(...l.filter((x) => x.n === n).map((x) => x.gap)).toFixed(1))) };
}
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(import.meta.filename)) {
  const out = {}; for (const [name, tool] of Object.entries(HELD)) { const { pose, cost, gaps } = fit(tool); out[name] = pose; console.log(name.padEnd(8), 'cost', cost.toFixed(0).padStart(5), '| gaps of each finger, piece by piece:', gaps.map((g) => g.join('/')).join('  ')); console.log('        ', [0, 1, 2, 3].map((i) => pose.slice(i * 4 + 1, i * 4 + 4).map(Math.round).join('/')).join('  '), ' thumb', pose.slice(16, 21).map(Math.round).join('/')); }
  fs.writeFileSync(path.join(import.meta.dirname, '..', 'src', 'grips.js'), `// How the hand closes round what it holds: made by tools/grips.mjs, and never edited by hand. Each is a pose as in handbones.js, as a plain list.\nexport const GRIPS = {\n${Object.entries(out).map(([k, v]) => `  ${k}: [${v.join(', ')}],`).join('\n')}\n};\n`);
}
