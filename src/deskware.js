// The things in front of a PC, in 3D: keyboards, key by key, with mice and headphones. One unit is 90 mm.
import * as THREE from 'three';
import { box, disc, mat, cast } from './models.js';
import * as KB from './keyboards.js';

const U = 0.2; // one key, a little under its real 19 mm so that the largest board fits the bench
const BODY = { plastic: [0x3a4249, { rough: 0.6 }], acrylic: [0xcfeaf0, { rough: 0.08, transparent: true, opacity: 0.45 }], wood: [0xffffff, { tex: 'wood', tone: 0x8a5a38, tile: 2, rough: 0.5 }], aluminium: [0xb9c0c3, { metal: 0.75, rough: 0.35 }] };
// Lies flat, facing up, with its middle at the origin.
export function drawKeyboard(g, kb) {
  const { keys, w, h } = KB.keysOf(kb.size); const [color, look] = BODY[kb.case]; const tones = KB.COLOURWAYS[kb.colour].tones.map((c) => parseInt(c.slice(1), 16)); const tall = { thin: 0.075, flat: 0.075, thick: 0.08, tall: 0.12 }[kb.caps];
  const t = new THREE.Group(); t.rotation.x = 0.07; g.add(t); // tilted towards the hands
  box(t, w * U + 0.14, 0.13, h * U + 0.14, color, 0, 0.09, 0, look); box(t, w * U + 0.04, 0.02, h * U + 0.04, 0x0d1012, 0, 0.158, 0, { rough: 0.8, round: 0 });
  for (const k of keys) { const m = box(t, k.w * U - 0.022, tall, U - 0.022, tones[KB.toneOf(k)], (k.x - w / 2) * U, 0.165 + tall / 2, (k.y - h / 2) * U, { rough: 0.55, round: 0.018 }); if (k.turn) m.rotation.y = -k.turn; }
}
export const keyboardModel = (kb) => cast(`keyboard ${JSON.stringify(kb)}`, (g) => drawKeyboard(g, kb));

const lump = (g, r, color, x, y, z, sx, sy, sz, look = {}) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 26, 16), mat(color, { rough: 0.45, ...look })); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
export function drawMouse(g, p) {
  const c = p.color; const long = p.ball ? 0.62 : 0.55;
  if (p.upright && !p.ball) { const m = lump(g, 0.4, c, 0, 0.32, 0, 0.72, 0.95, 1.25); m.rotation.z = 0.5; box(g, 0.05, 0.03, 0.5, 0x15181b, 0.2, 0.5, -0.2, { rough: 0.5 }).rotation.z = -0.9; } else lump(g, 0.4, c, 0, 0.05, 0, p.ball ? 1.05 : 0.8, p.ball ? 0.7 : 0.72, long / 0.4 * 0.98);
  if (!p.upright || p.ball) { box(g, 0.012, 0.02, 0.4, 0x0d1012, 0, 0.315, -0.26, { round: 0 }).rotation.x = -0.32; const wheel = disc(g, 0.07, 0.05, 0x15181b, 0, 0.29, -0.25, 16, { rough: 0.7 }); wheel.rotation.set(0, 0, Math.PI / 2); }
  if (p.ball) lump(g, 0.17, 0xc2282d, -0.3, 0.2, -0.02, 1, 1, 1, { rough: 0.12, metal: 0.1 });
  if (p.grams < 60) for (let i = 0; i < 12; i++) disc(g, 0.026, 0.02, 0x0d1012, -0.13 + (i % 4) * 0.087, 0.33 - Math.floor(i / 4) * 0.028, 0.04 + Math.floor(i / 4) * 0.1, 6, { rough: 0.9 }).rotation.x = 0.15; // holes, to save weight
  if (!p.wireless) { const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.08, -0.5], [0.05, 0.04, -0.75], [0.3, 0.03, -0.95], [0.75, 0.03, -1]].map((v) => new THREE.Vector3(...v))), 20, 0.018, 6), mat(0x15181b, { rough: 0.8 })); wire.castShadow = true; g.add(wire); }
}
// On a stand, so they can be seen.
export function drawHeadset(g, p) {
  const c = p.color; const dark = { rough: 0.85 };
  disc(g, 0.36, 0.05, 0x23272b, 0, 0.03, 0, 28, { rough: 0.5 }).rotation.x = 0; disc(g, 0.035, 1.5, 0x8b979f, 0, 0.78, 0, 12, { metal: 0.8, rough: 0.3 }).rotation.x = 0; box(g, 0.3, 0.09, 0.22, 0x23272b, 0, 1.5, 0, { rough: 0.7, round: 0.04 });
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.05, 10, 36, Math.PI), mat(c, { rough: 0.45, metal: 0.2 })); band.position.y = 1.02; band.castShadow = true; g.add(band); const soft = new THREE.Mesh(new THREE.TorusGeometry(0.505, 0.045, 8, 24, Math.PI * 0.6), mat(0x23272b, dark)); soft.position.y = 1.02; soft.rotation.z = Math.PI * 0.2; g.add(soft);
  for (const s of [-1, 1]) {
    const cup = (r, d, color, x, look) => { const m = disc(g, r, d, color, s * x, 0.82, 0, 28, look); m.rotation.set(0, 0, Math.PI / 2); return m; };
    cup(0.3, 0.16, c, 0.6, { rough: 0.4, metal: 0.25 }); cup(0.27, 0.12, 0x1b1f23, 0.47, dark);
    if (p.open) for (let i = 0; i < 3; i++) cup(0.24 - i * 0.07, 0.012, i % 2 ? c : 0x0d1012, 0.685 + i * 0.004, { rough: 0.7 }); else cup(0.17, 0.012, 0x15181b, 0.686, { rough: 0.3 });
  }
  if (p.mic) { const arm = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.62, 0.68, 0.12], [-0.6, 0.45, 0.4], [-0.36, 0.34, 0.6]].map((v) => new THREE.Vector3(...v))), 16, 0.02, 6), mat(0x15181b, dark)); g.add(arm); lump(g, 0.06, 0x0d1012, -0.34, 0.335, 0.61, 1.3, 1, 1, dark); }
}
