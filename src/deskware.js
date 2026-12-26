// The things in front of a PC, in 3D: keyboards, key by key, with mice and headphones. One unit is 90 mm.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { box, disc, mat, cast, finish } from './models.js';
import * as KB from './keyboards.js';
export { drawMouse } from './mice.js';

const U = 0.2; // one key, a little under its real 19 mm so that the largest board fits the bench
const BODY = { plastic: [0x3a4249, { rough: 0.6 }], acrylic: [0xcfeaf0, { rough: 0.08, transparent: true, opacity: 0.45 }], wood: [0xffffff, { tex: 'wood', tone: 0x8a5a38, tile: 2, rough: 0.5 }], aluminium: [0xb9c0c3, { metal: 0.75, rough: 0.35 }] };
// How tall the caps of each row are, from the space bar up, and how far their tops lean: together the rows make a shallow bowl. Flat caps do neither.
const ROWS = [[1, -0.08], [0.94, -0.03], [0.9, 0.04], [1, 0.1], [1.2, 0.15], [1.2, 0.15]];
const GAP = 0.011; // 1 mm between two caps at the foot. Their sides slope, so it is wider at the top
function keycap(k, tall, flat) {
  const [high, lean] = flat ? [1, 0] : ROWS[Math.min(k.row, 5)]; const [w, h, d] = [k.w * U - GAP, tall * high, k.h * U - GAP]; const g = new RoundedBoxGeometry(w, h, d, 1, 0.014); const { position: p, normal: n } = g.attributes; const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const up = p.getY(i) / h + 0.5; const z = p.getZ(i); p.setXYZ(i, p.getX(i) * (1 - (up * 0.058) / w), p.getY(i) + h / 2 - up * z * lean, z * (1 - (up * 0.046) / d));
    v.fromBufferAttribute(n, i); v.y += 0.3 * (1 - Math.abs(v.y)); v.normalize(); n.setXYZ(i, v.x, v.y, v.z);
  }
  return g;
}
// Lies flat, facing up, with its middle at the origin.
export function drawKeyboard(g, kb) {
  const { keys, w, h } = KB.keysOf(kb.size); const [color, look] = BODY[kb.case]; const tones = KB.COLOURWAYS[kb.colour].tones.map((c) => parseInt(c.slice(1), 16)); const tall = { thin: 0.075, flat: 0.075, thick: 0.08, tall: 0.12 }[kb.caps];
  const t = new THREE.Group(); t.rotation.x = 0.07; g.add(t); // tilted towards the hands
  box(t, w * U + 0.14, 0.13, h * U + 0.14, color, 0, 0.09, 0, look); box(t, w * U + 0.04, 0.02, h * U + 0.04, 0x0d1012, 0, 0.158, 0, { rough: 0.8, round: 0 });
  for (const k of keys) { const tone = tones[KB.toneOf(k)]; const m = finish(new THREE.Mesh(keycap(k, tall, kb.caps === 'flat'), mat(tone, { rough: 0.55 })), tone, { rough: 0.55 }); m.position.set((k.x - w / 2) * U, 0.165, (k.y - h / 2) * U); if (k.turn) m.rotation.y = -k.turn; t.add(m); }
}
export const keyboardModel = (kb) => cast(`keyboard ${JSON.stringify(kb)}`, (g) => drawKeyboard(g, kb));

// On a stand, so they can be seen. They face you, so the wearer's left is on your right. 155 x 87 x 190 mm without the stand.
export function drawHeadset(g, p) {
  const c = p.color; const dark = { rough: 0.85 }; const shell = { rough: 0.4, metal: 0.25 }; const steel = { metal: 0.8, rough: 0.3 }; const LOW = 0.3; const MID = LOW + 0.56; const TOP = LOW + 1.31; // the foot and the middle of the cups, and where the band begins
  const put = (geometry, color, look, x = 0, y = 0, z = 0) => { const m = finish(new THREE.Mesh(geometry, mat(color, look)), color, look); m.position.set(x, y, z); g.add(m); return m; };
  const arch = (outer, inner, deep, open) => { const s = new THREE.Shape(); s.absarc(0, 0, outer, open, Math.PI - open, false); s.absarc(0, 0, inner, Math.PI - open, open, true); return new THREE.ExtrudeGeometry(s, { depth: deep - 0.024, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 1, curveSegments: 24 }).translate(0, 0, 0.012 - deep / 2); };
  disc(g, 0.42, 0.05, 0x23272b, 0, 0.03, 0, 28, { rough: 0.5 }).rotation.x = 0; disc(g, 0.035, TOP + 0.57, 0x8b979f, 0, (TOP + 0.57) / 2, 0, 12, steel).rotation.x = 0; box(g, 0.3, 0.07, 0.3, 0x23272b, 0, TOP + 0.6, 0, { rough: 0.7, round: 0.03 });
  put(arch(0.79, 0.74, 0.3, 0), c, { rough: 0.45, metal: 0.2 }, 0, TOP); put(arch(0.72, 0.65, 0.26, 0.5), 0x23272b, dark, 0, TOP);
  for (const s of [-1, 1]) {
    // A slice of a cup, thick along x: how wide it is against the whole cup, at its inner and its outer face.
    const slice = (inner, outer, thick, x, color, look) => { const m = put(new THREE.CylinderGeometry(outer, inner, thick, 32), color, look, s * x, MID); m.rotation.z = (-s * Math.PI) / 2; m.scale.set(0.555, 1, 0.44); return m; };
    slice(1, 1, 0.15, 0.695, c, shell); slice(1, 0.84, 0.08, 0.81, c, shell); slice(0.7, 0.7, 0.02, 0.6, 0x0d1012, dark);
    const pad = put(new THREE.TorusGeometry(0.75, 0.24, 8, 32), 0x1b1f23, dark, s * 0.52, MID); pad.rotation.y = Math.PI / 2; pad.scale.set(0.425, 0.54, 0.42);
    if (p.open) { slice(0.76, 0.76, 0.012, 0.852, 0x0d1012, dark); for (let i = -4; i <= 4; i++) box(g, 0.014, 0.84 * Math.sqrt(1 - (i / 4.9) ** 2), 0.03, c, s * 0.86, MID, i * 0.068, { ...shell, round: 0 }); } else slice(0.6, 0.56, 0.014, 0.854, 0x15181b, { rough: 0.3 });
    // The slider comes out of the band and holds a fork, which holds the cup at its middle.
    box(g, 0.035, 0.34, 0.13, 0x8b979f, s * 0.765, TOP - 0.08, 0, { ...steel, round: 0.01 }); const fork = Array.from({ length: 9 }, (_, i) => new THREE.Vector3(0, Math.sin((i * Math.PI) / 8) * 0.6, Math.cos((i * Math.PI) / 8) * 0.465));
    put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fork), 24, 0.026, 8), 0x3a4046, { rough: 0.4, metal: 0.5 }, s * 0.74, MID);
  }
  if (p.mic) { const arm = [[0.78, MID - 0.25, 0.32], [0.74, MID - 0.42, 0.56], [0.42, MID - 0.48, 0.74]].map((v) => new THREE.Vector3(...v)); put(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(arm), 16, 0.022, 6), 0x15181b, dark); put(new THREE.SphereGeometry(0.065, 16, 12), 0x0d1012, dark, 0.38, MID - 0.48, 0.75).scale.x = 1.4; }
}
