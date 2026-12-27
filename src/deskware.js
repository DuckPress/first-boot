// Keyboards in 3D, key by key. One unit is 90 mm. The caps and the cases come from Blender, and are pulled out to the size they need here.
import * as THREE from 'three';
import { mat, cast, finish } from './models.js';
import { shapes, pieces } from './crafted.js';
import * as KB from './keyboards.js';

const U = 0.2; // one key, a little under its real 19 mm so that the largest board fits the bench
const BODY = { plastic: [0x3a4249, { rough: 0.6 }], acrylic: [0xcfeaf0, { rough: 0.08, transparent: true, opacity: 0.45 }], wood: [0xffffff, { tex: 'wood', tone: 0x8a5a38, rough: 0.5 }], aluminium: [0xb9c0c3, { metal: 0.75, rough: 0.35 }], concrete: [0xffffff, { tex: 'plaster', tone: 0xa3a39c, rough: 0.95 }], cloth: [0x3a3f45, { rough: 1 }], bowls: [0x23272b, { rough: 0.6 }], sealed: [0xe9ebea, { rough: 0.45 }], pancake: [0xd5dadd, { metal: 0.7, rough: 0.35 }], lodestone: [0x1b1f23, { metal: 0.3, rough: 0.6 }] };
// How tall the caps of each row are, from the space bar up, and how far their tops lean: together the rows make a shallow bowl. Flat caps do neither.
const ROWS = [[1, -0.08], [0.94, -0.03], [0.9, 0.04], [1, 0.1], [1.2, 0.15], [1.2, 0.15]];
const paint = new THREE.Color();
// A copy of a shape from Blender, pulled apart in the middle: its corners keep their form. `more` moves a corner once it is there.
function pulled(shape, dx, dz, color, more) {
  const g = shape.clone(); const { position: p, color: c } = g.attributes; paint.set(color);
  for (let i = 0; i < p.count; i++) { p.setX(i, p.getX(i) + (Math.sign(p.getX(i)) * dx) / 2); p.setZ(i, p.getZ(i) + (Math.sign(p.getZ(i)) * dz) / 2); more?.(p, i); c.setXYZ(i, c.getX(i) * paint.r, c.getY(i) * paint.g, c.getZ(i) * paint.b); }
  return g;
}
const piece = (g, shape, look) => { const m = finish(new THREE.Mesh(shape, mat(0xffffff, look)), 0xffffff, look); if (look.transparent) { m.material.vertexColors = true; m.castShadow = false; } else m.userData.baked = m.userData.finish; g.add(m); return m; };
// Lies flat, facing up, with its middle at the origin.
export function drawKeyboard(g, kb) {
  const { keys, w, h } = KB.keysOf(kb.size); const [color, look] = BODY[kb.case]; const tones = KB.COLOURWAYS[kb.colour].tones.map((c) => parseInt(c.slice(1), 16)); const flat = kb.caps === 'flat'; const acorn = kb.mods.includes('acorn'); const tall = { thin: 0.075, flat: 0.075, thick: 0.08, tall: 0.12, china: 0.09, large: 0.075 }[kb.caps];
  const t = new THREE.Group(); t.rotation.x = 0.07; g.add(t); // tilted towards the hands
  const bodies = kb.size === 'halves' ? [0, 1].map((side) => { const own = keys.filter((k) => k.side === side); const x0 = Math.min(...own.map((k) => k.x - k.w / 2)) - 0.2; const x1 = Math.max(...own.map((k) => k.x + k.w / 2)) + 0.2; return [(x0 + x1) / 2 - w / 2, x1 - x0]; }) : [[0, w]];
  if (kb.case === 'bowls') pieces(t, 'keys cradle'); // moulded in one piece, and only for this size
  if (kb.mods.includes('cord')) pieces(t, 'coiled cable', tones[1]).forEach((m) => { m.position.set(-w * U * 0.3, 0.05, -(h * U) / 2 - 0.05); });
  if (bodies.length > 1) { const [a, b] = bodies; const line = new THREE.CatmullRomCurve3([[a[0] * U + a[1] * U / 2, 0.08, -0.3], [(a[0] + a[1] / 2) * U + 0.14, 0.04, -0.46], [(b[0] - b[1] / 2) * U - 0.14, 0.04, -0.46], [(b[0] - b[1] / 2) * U, 0.08, -0.3]].map((v) => new THREE.Vector3(...v))); t.add(finish(new THREE.Mesh(new THREE.TubeGeometry(line, 24, 0.02, 8), mat(tones[1], { rough: 0.8 })), tones[1], { rough: 0.8 })); }
  if (kb.case === 'cloth') for (const s of [-1, 1]) { const m = finish(new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.02, h * U + 0.06), mat(0x15181b, { rough: 1 })), 0x15181b, { rough: 1 }); m.position.set(s * w * U * 0.17, 0.165, 0); t.add(m); }
  for (const [mid, wide] of kb.case === 'bowls' ? [] : bodies) for (const [shape, its] of shapes(`keys ${kb.case}`, 0xffffff, { skin: look })) {
    const own = its.tex || its.opacity || its.rough === look.rough; const s = pulled(shape, wide * U - 0.8, h * U - 0.8, own ? color : 0xffffff);
    if (own && look.tex) { const { position: p, uv } = s.attributes; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / 2, (p.getZ(i) + p.getY(i)) / 2); }
    piece(t, s, its).position.x = mid * U;
  }
  const [[cap, soft]] = shapes(`cap ${kb.caps}`, 0xffffff); const [[bar]] = shapes(`cap ${kb.caps} bar`, 0xffffff); const [[bump]] = shapes('cap bump', 0xffffff);
  if (kb.size === 'k3') pieces(t, 'keyboard knob', tones[2]).forEach((m) => m.position.set((w / 2 - 0.55) * U, 0.165, 0));
  for (const k of keys) {
    if (acorn && k.code === 'Escape') { pieces(t, 'cap acorn').forEach((m) => { m.position.set((k.x - w / 2) * U, 0.165, (k.y - h / 2) * U); if (k.turn) m.rotation.y = -k.turn; }); continue; }
    const tone = tones[KB.toneOf(k)]; const [high, lean] = flat ? [1, 0] : ROWS[Math.min(k.row, 5)];
    const m = piece(t, pulled(k.code === 'Space' ? bar : cap, (k.w - 1) * U, (k.h - 1) * U, tone, (p, i) => { const up = p.getY(i) / tall; p.setY(i, p.getY(i) * high - up * p.getZ(i) * lean); }), soft); m.position.set((k.x - w / 2) * U, 0.165 - (k.dip === undefined ? 0 : Math.max(0, 0.085 - k.dip * 0.024)), (k.y - h / 2) * U); if (k.turn) m.rotation.y = -k.turn;
    if (['KeyF', 'KeyJ'].includes(k.code)) { const b = piece(m, pulled(bump, 0, 0, tone), soft); b.position.set(0, tall * high - 0.045 * lean - 0.002, 0.045); } // where the fingers find their way home
  }
}
export const keyboardModel = (kb) => cast(`keyboard ${JSON.stringify(kb)}`, (g) => drawKeyboard(g, kb));
