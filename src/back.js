// The back of a PC as it looks from outside, and the wires that go in there. Where each socket is comes from ports.js.
import * as THREE from 'three';
import { PARTS } from './parts.js';
import { layoutOf } from './layout.js';
import { portsOf } from './ports.js';
import { box, disc, cast, finish, mat } from './models.js';

const plain = { round: 0 }; const STEEL = { metal: 0.85, rough: 0.36 }; const GOLD = { metal: 0.9, rough: 0.3 }; const BLACK = 0x0b0d0e; const RUBBER = { rough: 0.75 };
const JACKS = { g: 0x43d17c, b: 0x3f9bd8, p: 0xf08fb4 };
// One socket, seen from outside: everything faces the way of -x. `up` stands it on end, for a card that hangs the other way.
function drawSocket(g, { kind, at: [x, y, z], up }) {
  const plate = (wide, high, color, look = plain, lift = 1, dz = 0, dy = 0) => box(g, 0.02, up ? wide : high, up ? high : wide, color, x - lift * 0.004, y + (up ? dz : dy), z + (up ? dy : dz), { round: 0, ...look });
  const ring = (r, color, look = plain, lift = 1, deep = 0.02) => disc(g, r, deep, color, x - lift * 0.004 - deep / 2 + 0.01, y, z, 14, look).rotation.set(0, 0, Math.PI / 2);
  if (kind === 'u') { plate(0.17, 0.09, 0xc9d1d6, STEEL); plate(0.145, 0.065, BLACK, plain, 2); plate(0.12, 0.022, 0x2f6fb0, plain, 3, 0, 0.012); }
  if (kind === 'c') { plate(0.11, 0.05, 0xc9d1d6, STEEL); plate(0.09, 0.03, BLACK, plain, 2); }
  if (kind === 'h') { plate(0.18, 0.075, 0xc9d1d6, STEEL); plate(0.155, 0.05, BLACK, plain, 2); plate(0.11, 0.012, 0x59636b, plain, 3); }
  if (kind === 'd') { plate(0.2, 0.075, 0x59636b, STEEL); plate(0.175, 0.05, BLACK, plain, 2); plate(0.13, 0.012, 0xc9a54a, plain, 3); }
  if (kind === 'v') { plate(0.21, 0.1, 0xc9d1d6, STEEL); plate(0.17, 0.075, 0x2f5fb0, plain, 2); for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) plate(0.012, 0.012, BLACK, plain, 3, (i - 2) * 0.03, r * 0.03 - 0.015); }
  if (kind === 'l') { plate(0.18, 0.15, 0xc9d1d6, STEEL); plate(0.135, 0.1, BLACK, plain, 2, 0, -0.01); plate(0.03, 0.02, 0x43d17c, plain, 2, -0.055, 0.058); plate(0.03, 0.02, 0xe0a52e, plain, 2, 0.055, 0.058); }
  if (kind === 'k') { ring(0.065, 0xc9d1d6, STEEL); ring(0.052, 0x7a4fb0, plain, 2); ring(0.016, BLACK, plain, 3); }
  if (kind === 'j') { ring(0.062, 0x15181b); ring(0.036, 0xc9d1d6, STEEL, 2); ring(0.028, BLACK, plain, 3); }
  if (kind === 'a') ring(0.035, 0xc9a54a, GOLD, 1, 0.07);
  if (JACKS[kind]) { ring(0.055, JACKS[kind], { rough: 0.5 }); ring(0.026, BLACK, plain, 2); }
}
// The plate of the motherboard and the brackets of the cards, with every socket in its place. Kept per part, so that a hundred PCs share a few dozen of them.
export function drawBackOf(pc) {
  const L = layoutOf(pc); const ports = portsOf(pc); const whole = new THREE.Group();
  for (const s of ['board', 'gpu', 'card1', 'card2']) if (pc.parts[s] && L.slots[s]) whole.add(cast(`back ${s} ${pc.parts[s].id} ${L.key}`, (g) => {
    const sheet = (y, z, h, w) => box(g, 0.02, h, w, 0xb6bfc5, -2.598, y, z, { ...STEEL, round: 0 }); const [, y, z] = L.slots[s].at;
    if (L.mini) sheet(y, L.midZ, L.slots.board.size[1] - 0.06, 0.494);
    else if (s === 'board') sheet(y + L.slots.board.size[1] / 2 - 0.867, z + 0.24, 1.766, 0.494);
    else if (s === 'gpu' && L.slim) sheet(y + (L.sandwich ? -0.58 : 0.58), z + (L.sandwich ? 0.02 : -0.02), 1.33, 0.2);
    else { sheet(y + 0.02, -0.24, 0.2, 1.33); if (s === 'gpu' && PARTS[pc.parts.gpu.id].thick > 42) { sheet(y - 0.206, -0.24, 0.2, 1.33); for (let i = 0; i < 9; i++) box(g, 0.02, 0.13, 0.07, BLACK, -2.602, y - 0.206, -0.78 + i * 0.135, plain); } }
    for (const p of ports) if (p.id.startsWith(s === 'board' ? 'io-' : s) && p.kind !== 'inlet') drawSocket(g, p);
  }));
  return whole;
}

// What is at the end of each wire: how wide, high and long, the colour of the plug and of the wire, and how thick that is.
const PLUGS = { power: [0.33, 0.26, 0.34, 0x15181b, 0x15181b, 0.05], screen: [0.2, 0.1, 0.28, 0x23282c, 0x15181b, 0.042], usb: [0.16, 0.085, 0.24, 0x2f3437, 0x23282c, 0.024], net: [0.14, 0.13, 0.22, 0xcfe2ea, 0x2f6fb0, 0.032], sound: [0.09, 0.09, 0.22, 0x43d17c, 0x15181b, 0.024], antenna: [0.12, 0.12, 0.7, 0x15181b, 0, 0] };
export const plugLong = (fits) => PLUGS[fits][2];
// A plug with its tip at the middle of the group, pointing along +x, and the wire leaving at the other end.
export function drawPlug(fits, up) {
  const [wide, high, long, color] = PLUGS[fits]; const g = new THREE.Group(); const [h, w] = up ? [wide, high] : [high, wide];
  if (fits === 'antenna') { for (const z of [-0.09, 0.09]) { const rod = disc(g, 0.045, long, color, -long / 2, 0, z, 12, RUBBER); rod.rotation.set(0, 0, Math.PI / 2); disc(g, 0.05, 0.08, 0xc9a54a, 0, 0, z, 12, GOLD).rotation.set(0, 0, Math.PI / 2); } return g; }
  if (fits === 'sound') { disc(g, 0.018, 0.12, 0xc9a54a, 0.04, 0, 0, 10, GOLD).rotation.set(0, 0, Math.PI / 2); disc(g, 0.045, long, color, -long / 2, 0, 0, 12, RUBBER).rotation.set(0, 0, Math.PI / 2); return g; }
  box(g, 0.1, h * 0.72, w * 0.82, fits === 'power' ? 0x23282c : 0xc9d1d6, 0.03, 0, 0, fits === 'power' ? RUBBER : { ...STEEL, round: 0.01 });
  box(g, long, h, w, color, -long / 2, 0, 0, { ...RUBBER, round: 0.03 }); return g;
}
// A wire through these points, in the colour and thickness of its kind.
export function drawWire(fits, points) {
  const [, , , , color, thick] = PLUGS[fits]; if (!thick) return null;
  return finish(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, false, 'centripetal'), 44, thick, 8), mat(color, RUBBER)), color, RUBBER);
}
