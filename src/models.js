// Shapes for the PC and its parts, built from rounded boxes and cylinders at 1 unit to 90 mm.
// Each part is drawn once, melted down to a few meshes, and then copied.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PARTS, sizeOf } from './parts.js';
import { routeOf } from './cables.js';
import { layout, layoutOf, radLength, radiatorPlace, radiatorPorts as portsOf } from './layout.js';
import { RAD_AT, tubeLine } from './loop.js';
import { detour } from './detour.js';
import { keyboardModel, drawMouse, drawHeadset } from './deskware.js';
import { texture, scaleUv, badgeShape } from './textures.js';
import { lampMaterial, ADD_ONLY } from './glow.js';
import { Surface, relief, EVEN } from './surfaces.js';

const mm = (n) => n / 90;
export const BOARD_Z = -0.95;
const LEFT = -2.44; const TOP = 1.96; // the motherboard's top left corner
const on = (x, y) => [LEFT + mm(x), TOP - mm(y)]; // millimetres on the motherboard to a place in the case

// ---------- Drawing ----------

// `look` can hold: tex (a texture name), tone (its base), tile (its size in the world) or fit (once across the face),
// rough, metal, round, and anything else a three.js material understands.
export function mat(color, { tex, tone, rough = 0.62, metal = 0, bump = 0.6, tile, fit, round, ...rest } = {}) {
  const map = tex ? texture(tex, tone) : null;
  const marks = tex ? relief(tex, tone) : {};
  return new Surface({ color: tone === undefined ? color : 0xffffff, map, ...marks, normalScale: new THREE.Vector2(bump, bump), roughness: marks.roughnessMap ? Math.min(1, rough / EVEN) : rough, metalness: metal, ...rest });
}
export function finish(m, color, look) {
  const { tex, tone, rough = 0.62, metal = 0, bump = 0.6, tile, fit, round, ...rest } = look;
  if (!Object.keys(rest).length) Object.assign(m.userData, { finish: JSON.stringify([tex, tone, rough, metal, bump]), color: tone === undefined ? color : 0xffffff });
  m.castShadow = m.receiveShadow = true;
  return m;
}
export function box(parent, w, h, d, color, x = 0, y = 0, z = 0, look = {}) {
  const least = Math.min(w, h, d);
  const radius = look.round ?? (least > 0.09 ? Math.min(least * 0.16, 0.06) : 0);
  const geometry = radius > 0.006 ? new RoundedBoxGeometry(w, h, d, 1, radius) : new THREE.BoxGeometry(w, h, d);
  if (look.tex && !look.fit) scaleUv(geometry, w, h, d, look.tile || 4);
  const m = finish(new THREE.Mesh(geometry, mat(color, look)), color, look);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}
export function disc(parent, r, d, color, x, y, z, sides = 24, look = {}) {
  const m = finish(new THREE.Mesh(new THREE.CylinderGeometry(r, r, d, sides), mat(color, look)), color, look);
  m.rotation.x = Math.PI / 2;
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}
function ring(parent, r, tube, color, x, y, z, look = {}) {
  const m = finish(new THREE.Mesh(new THREE.TorusGeometry(r, tube, 6, 28), mat(color, look)), color, look);
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}
// Something that glows. The scene gives every lamp its colour, frame by frame.
function lamp(parent, geometry, x, y, z, dots = false) {
  const m = new THREE.Mesh(geometry, lampMaterial());
  m.position.set(x, y, z);
  m.name = 'lamp';
  m.userData.dots = dots;
  parent.add(m);
  return m;
}
const bar = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const plain = { round: 0 };

// Melts a group down to one mesh per finish, with the colours kept in the corners of the shapes.
// Lamps, glass, spinning rotors and anything the player can point at separately stay as they are.
const finishes = {};
function shared(key) {
  if (finishes[key]) return finishes[key];
  const [tex, tone, rough, metal, bump] = JSON.parse(key);
  const m = mat(0xffffff, { tex: tex ?? undefined, tone: tone ?? undefined, rough, metal, bump });
  m.color.set(0xffffff); m.vertexColors = true; m.userData.shared = true;
  return (finishes[key] = m);
}
// `again` also melts down what was baked before, for a group that will never be taken apart.
export function bake(group, again = false) {
  group.updateMatrixWorld(true);
  const back = group.matrixWorld.clone().invert();
  const piles = new Map(); const spent = [];
  const walk = (o) => {
    for (const c of o.children) {
      if (c.name === 'rotor') bake(c, again);
      else if (c.userData.go === undefined && c.name !== 'keep') {
        const kind = c.userData.finish || (again && c.userData.baked); if (c.isMesh && kind) { if (!piles.has(kind)) piles.set(kind, []); piles.get(kind).push(c); spent.push(c); }
        walk(c);
      }
    }
  };
  walk(group);
  const color = new THREE.Color();
  for (const [key, meshes] of piles) {
    const shapes = meshes.map((m) => {
      const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      g.applyMatrix4(back.clone().multiply(m.matrixWorld));
      if (m.userData.baked) return g; // it has its colours already
      color.set(m.userData.color);
      const n = g.attributes.position.count; const c = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) color.toArray(c, i * 3);
      g.setAttribute('color', new THREE.BufferAttribute(c, 3));
      return g;
    });
    const whole = new THREE.Mesh(mergeGeometries(shapes), shared(key));
    whole.userData.baked = key; whole.castShadow = meshes.some((m) => m.castShadow); whole.receiveShadow = true;
    group.add(whole);
    for (const s of shapes) s.dispose();
  }
  for (const m of spent) { m.removeFromParent(); if (!m.geometry.userData.shared) m.geometry.dispose(); if (!m.material.userData.shared) m.material.dispose(); }
  if (group.name === 'rotor') group.traverse((o) => { o.castShadow = false; }); // the frame throws the shadow, so spinning costs nothing
  return group;
}
// Copies come from here. Their shapes and materials belong to everyone, so nobody may dispose of them.
const moulds = new Map();
export function cast(key, draw) {
  if (!moulds.has(key)) {
    const g = new THREE.Group();
    draw(g);
    bake(g);
    g.traverse((o) => { if (o.isMesh) { o.geometry.userData.shared = true; o.material.userData.shared = true; } });
    moulds.set(key, g);
  }
  return moulds.get(key).clone();
}

const METAL = { metal: 0.85, rough: 0.36, tex: 'metal', tile: 1.6, bump: 0.15 };
const DARK = { metal: 0.6, rough: 0.42 };
const SHINE = { metal: 0.9, rough: 0.28 };
const PLASTIC = { rough: 0.45 };
const COPPER = { metal: 0.9, rough: 0.34 };

// ---------- Fans ----------

// A flat sheet, `deep` thick around z = 0, with round holes in it: [x, y, radius]. `soft` rounds its edges, `corner` its corners.
function pierced(w, h, deep, holes, soft = 0, corner = soft) {
  const ring = (x, y, r, from, to, n) => Array.from({ length: n + 1 }, (_, i) => { const a = from + ((to - from) * i) / n; return new THREE.Vector2(x + Math.cos(a) * r, y + Math.sin(a) * r); });
  const [a, b] = [w / 2 - soft, h / 2 - soft]; const c = Math.max(0.001, corner); const q = Math.PI / 2;
  const sheet = new THREE.Shape([[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([sx, sy], i) => ring(sx * (a - c), sy * (b - c), c, i * q, (i + 1) * q, 2)));
  for (const [x, y, r] of holes) sheet.holes.push(new THREE.Path(ring(x, y, r + soft, Math.PI * 2 + 0.07, 0.07, r > 0.2 ? 32 : 6).slice(1))); // turned a little: with corners in one line, three.js can leave a hole out
  return new THREE.ExtrudeGeometry(sheet, { depth: deep - soft * 2, bevelEnabled: soft > 0, bevelThickness: soft, bevelSize: soft, bevelSegments: 1, curveSegments: 1 }).translate(0, 0, soft - deep / 2);
}
// One blade of a fan: wide at the root, steepest there, hollow, and swept forward towards the tip.
function fanBlade(r, hub, count, deep, way = 1) {
  const g = new THREE.BoxGeometry(1, 1, 0.016, 5, 3, 1); const p = g.attributes.position;
  for (let k = 0; k < p.count; k++) {
    const out = p.getX(k) + 0.5; const side = p.getY(k) * 2; const far = hub * 0.95 + (r * 0.955 - hub * 0.95) * out;
    const a = 0.5 * out ** 1.5 + (side * (0.92 - 0.2 * out) * Math.PI) / count;
    p.setXYZ(k, Math.cos(a) * far, Math.sin(a) * far, p.getZ(k) + way * deep * (0.33 - 0.11 * out) * (side + 0.35 * (1 - side * side)));
  }
  g.computeVertexNormals(); return g;
}
// A square 120 mm fan facing +z. `r` is the radius of the opening. It moves air from its open side to its struts, or the other way when it is `turned`.
// Without a `hoop` it is only what turns, for a cover that has a hole of its own.
export function fan(parent, r, x, y, z, { color = 0x59636b, frame = 0x23272b, blades = 7, joined = false, leds = 0, square = true, hoop = true, turned = false, wheel = false, deep = 0.26 } = {}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const e = r * 1.075; const hub = r * 0.44; const add = (to, geometry, c, look) => { const m = finish(new THREE.Mesh(geometry, mat(c, look)), c, look); to.add(m); return m; };
  if (square) {
    const at = e * 0.875; const screws = [[at, at], [-at, at], [-at, -at], [at, -at]].map(([a, b]) => [a, b, e * 0.04]); // 105 mm apart on a fan of 120
    for (const s of [-1, 1]) add(g, pierced(e * 2, e * 2, deep * 0.17, [[0, 0, r], ...screws], 0, e * 0.09), frame, PLASTIC).position.z = s * deep * 0.415;
    const wall = [[r, -1], [r * 1.05, -1], [r * 1.05, 1], [r, 1], [r, -1]].map(([a, s]) => new THREE.Vector2(a, s * deep * 0.34)); add(g, new THREE.LatheGeometry(wall, 32), frame, PLASTIC).rotation.x = Math.PI / 2;
  } else if (hoop) for (const s of [-1, 1]) ring(g, r * 0.985, r * 0.05, frame, 0, 0, s * deep * 0.36, PLASTIC);
  if (hoop) { for (const a of [0.5, 2.6, 4.7]) { const s = box(g, r, 0.05, 0.03, frame, Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, -deep * 0.4, plain); s.rotation.z = a; } disc(g, hub, 0.03, frame, 0, 0, -deep * 0.4, 20, PLASTIC); }
  if (leds) { lamp(g, new THREE.TorusGeometry(r * 0.93, r * 0.045, 6, 48), 0, 0, deep * 0.42); if (leds > 30) lamp(g, new THREE.TorusGeometry(r * 0.36, r * 0.03, 6, 32), 0, 0, deep * 0.4); }
  const rotor = new THREE.Group();
  rotor.name = 'rotor';
  if (wheel) for (let i = 0; i < 32; i++) { const a = (i * Math.PI) / 16; const b = box(rotor, r * 0.36, 0.014, deep * 0.6, color, Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78, 0, { rough: 0.5, round: 0 }); b.rotation.z = a + 0.5; } // many short upright blades round a large hub
  else for (let i = 0; i < blades; i++) add(rotor, fanBlade(r, hub, blades, deep, turned ? -1 : 1), color, { rough: 0.5 }).rotation.z = (i * Math.PI * 2) / blades;
  if (joined) ring(rotor, r * 0.94, r * 0.03, color, 0, 0, 0, { rough: 0.5 });
  disc(rotor, wheel ? r * 0.56 : hub, deep * 0.55, wheel ? 0xaeb8bf : color, 0, 0, 0.02, 24, wheel ? SHINE : { rough: 0.5 });
  if (!wheel) disc(rotor, r * 0.29, 0.01, 0xd9dfe3, 0, 0, deep * 0.3 + 0.022, 20, { rough: 0.8 });
  g.add(rotor);
  parent.add(g);
  return g;
}

// The wire guard over a fan, flat and facing +z.
function guard(parent, r, color) {
  const g = new THREE.Group(); parent.add(g); const flat = (from, to) => g.add(finish(new THREE.Mesh(new THREE.RingGeometry(from, to, 28), mat(color, DARK)), color, DARK));
  for (const k of [0.97, 0.73, 0.49]) flat(r * k - 0.022, r * k); flat(0, r * 0.24); for (const a of [0.785, 2.356]) box(g, r * 1.9, 0.026, 0.006, color, 0, 0, -0.002, { ...DARK, round: 0 }).rotation.z = a;
  return g;
}

// ---------- Where things go ----------

// `at` is the origin of each part, `size` and `mid` its empty outline, `screws` are relative to `at`: see layout.js.
const ANY = layout(); // for parts drawn by themselves

export function radiatorBox(rad, at, plan = ANY) {
  const p = radiatorPlace(rad, at, plan); const L = radLength(rad); const W = rad === 280 ? 1.55 : 1.33;
  return { x: p.x - (p.turn ? 0.15 : 0), y: p.y - (p.turn ? 0 : 0.15), z: p.z, size: p.turn ? [0.6, L, W] : [L, 0.6, W] };
}
const radiatorPorts = (rad, at, L = ANY) => portsOf(rad, at, L).map((v) => new THREE.Vector3(...v));
// Screw positions in case coordinates. Liquid coolers add some on the radiator, loops add rings on the tubes.
export function screwSpots(slot, part, L) {
  const { at, screws } = L.slots[slot]; const p = PARTS[part?.id];
  const spots = screws.map((s) => s.map((v, a) => v + at[a]));
  if (p?.rad) {
    const r = radiatorPlace(p.rad, RAD_AT[slot] || part.at, L); const e = radLength(p.rad) / 2 - 0.32;
    for (const s of [-1, 1]) spots.push(r.turn ? [r.x, r.y + s * e, 0.8] : [r.x + s * e, r.y, 0.8]);
    if (p.loop) for (const v of [PORTS.blockIn, PORTS.blockOut, PORTS.tank]) spots.push([v.x, v.y, v.z + 0.16]);
  }
  return spots;
}

// ---------- Motherboards ----------

const V = (x, y, z) => new THREE.Vector3(x, y, z);
// 170 mm each way, with everything pushed together: one card slot, two for memory, and a drive under the processor.
function drawTinyBoard(b, p, id, block, spot) {
  const pale = id === 'veil'; const slot = pale ? 0xe9ecee : 0x15191d; const sink = { slate: 0x4a5157, flint: 0x5b636a, veil: 0xe6e8e7 }[id]; const sheet = pale ? { rough: 0.5, metal: 0.35 } : DARK;
  { const [x, y] = on(85, 85); box(b, mm(170), mm(170), 0.05, 0xffffff, x, y, BOARD_Z, { tex: 'board', tone: id, fit: true, rough: 0.5, metal: 0.08, bump: 0.7, round: 0 }); }
  for (const [y0, y1] of [[8, 34], [40, 66], [72, 96], [104, 126]]) block(-4, y0, 24, y1, 26, 0xb6bfc5, METAL);
  block(47, 52, 109, 116, 4, 0xaeb8bf, SHINE); block(54, 58, 102, 110, 5, pale ? 0xf0f1ef : 0x1b1f22, PLASTIC); block(59, 64, 97, 104, 5.6, 0xa98f4e, { metal: 0.8, rough: 0.45 });
  for (const x of [134, 145.8]) { block(x - 3.4, 13, x + 3.4, 158, 7, slot, PLASTIC); block(x - 0.8, 20, x + 0.8, 151, 7.4, 0x0b0d0e, plain); for (const y of [12, 154]) block(x - 3.2, y, x + 3.2, y + 6, 12, 0xc5ccd0, PLASTIC); }
  block(157, 45, 168, 96, 13, slot, PLASTIC); for (let i = 0; i < 12; i++) for (const x of [159.6, 164]) block(x, 47 + i * 4.1, x + 2.6, 49.6 + i * 4.1, 13.2, 0x050607, plain);
  block(52, 3, 70, 13, 13, slot, PLASTIC);
  block(-3, 2, 27, 46, 24, sink, sheet); block(27, 13, 44, 46, 24, sink, sheet); /* a notch for the corner screw */ block(74, 3, 126, 34, 22, sink, sheet); for (let i = 1; i < 6; i++) block(74 + i * 8.6, 2.6, 75.4 + i * 8.6, 34.4, 22.4, 0x0b0d0e, plain);
  if (id === 'flint') block(76, 35, 124, 37, 20, 0x27b7ac, plain);
  block(39, 133, 44.5, 155, 6, 0x15181b, PLASTIC); // where the drive plugs in
  block(41, 160.5, 133, 170, 9, 0xc9d1d6, SHINE); block(42, 162, 131, 169, 11, slot, PLASTIC); block(44, 165, 129, 166.6, 11.3, 0x050607, plain); // the card slot
  spot(118, 128, 8, 5, 0xd9dfe3, SHINE); for (let i = 0; i < p.argb; i++) block(128 + i * 9, 3, 134 + i * 9, 8, 7, 0xf0f1ef, plain);
}
function drawBoard(g, p, name) {
  const id = p.art || name; const { at } = layout(null, sizeOf(p)).slots.board;
  const b = new THREE.Group(); b.position.set(-at[0], -at[1], -at[2]); g.add(b); // from here on, places are in the case
  const short = sizeOf(p) !== 'ATX'; const tall = short ? 244 : 304.8; const Z = BOARD_Z + 0.03; const gone = new THREE.Object3D();
  // Draws a block over a rectangle given in millimetres, standing `h` millimetres off the board.
  const block = (x0, y0, x1, y1, h, color, look, lift = 0) => { if (y0 >= tall) return gone; y1 = Math.min(y1, tall); // nothing hangs over the edge of a short board
    const [x, y] = on((x0 + x1) / 2, (y0 + y1) / 2); return box(b, mm(x1 - x0), mm(y1 - y0), mm(h), color, x, y, Z + mm(lift + h / 2), look); };
  const spot = (x, y, r, h, color, look) => { const [a, c] = on(x, y); return disc(b, mm(r), mm(h), color, a, c, Z + mm(h / 2), 14, look); };
  if (sizeOf(p) === 'ITX') return drawTinyBoard(b, p, id, block, spot);
  { const [x, y] = on(122, tall / 2); box(b, mm(244), mm(tall), 0.05, 0xffffff, x, y, BOARD_Z, { tex: 'board', tone: id, fit: true, rough: 0.5, metal: 0.08, bump: 0.7, round: 0 }); }
  const S = { // how each design dresses itself
    moss: { slot: 0x2b62c4, slot2: 0x1c1f22, choke: 0xc8a033 }, slate: { slot: 0x15191d, choke: 0x6b7278 }, slatepro: { slot: 0x3a3a37, choke: 0x6b7278, sink: 0x4d4e4a },
    flint: { slot: 0x15191d, choke: 0x6b7278, sink: 0x5b636a }, basalt: { slot: 0xe9ecee, choke: 0xb8bfc4, sink: 0xc9cfd3 }, basaltpro: { slot: 0x15191d, choke: 0x3a4046, sink: 0x1b1d22 },
    veil: { slot: 0xe9ecee, choke: 0xb8bfc4, sink: 0xe6e8e7 }, anvil: { slot: 0x15191d, choke: 0x8a5a30, sink: 0x24201d },
  }[id];
  const sheet = ['basalt', 'veil'].includes(id) ? { rough: 0.5, metal: 0.35 } : DARK;

  // Rear ports, bare or under a cover
  for (const [y0, y1, w] of [[8, 34, 0xb6bfc5], [40, 66, 0xb6bfc5], [72, 96, 0xb6bfc5], [104, 126, 0xb6bfc5], [132, 152, 0xb6bfc5]]) block(-4, y0, 24, y1, 26, w, METAL);
  for (const [y, c] of [[44, 0xb3261e], [52, 0x1f55c8], [60, 0x15191d]]) block(-5, y, 25, y + 5, 20, c, plain, 6);
  // Socket, with its frame and lever
  block(96, 50, 157, 123, 4, 0xaeb8bf, SHINE); block(103, 60, 150, 113, 5, id === 'basalt' || id === 'veil' ? 0xf0f1ef : 0x1b1f22, PLASTIC); block(108, 66, 145, 107, 5.6, 0xa98f4e, { metal: 0.8, rough: 0.45 });
  if (p.socket !== 'F3') for (const [x0, y0, x1, y1] of [[159, 54, 161, 112], [150, 54, 161, 56], [159, 110, 165, 112], [163, 110, 165, 121]]) block(x0, y0, x1, y1, 1.8, 0xd5dde2, SHINE, 5); // the lever, hooked over the frame, with its handle standing out
  if (p.socket === 'F3') { block(82, 36, 171, 137, 5, 0x5b636a, DARK); block(90, 44, 163, 129, 5.8, 0x1b1f22, PLASTIC); } // the frame round a huge socket
  // Power stages: chokes and cans, which show wherever there is no metal over them
  for (let i = 0; i < 9; i++) { block(80, 46 + i * 8.6, 87, 53 + i * 8.6, 7, S.choke, { rough: 0.55, metal: id === 'moss' ? 0.6 : 0.2 }); spot(92, 49.5 + i * 8.6, 3, 8, 0xcfd6da, SHINE); }
  for (let i = 0; i < 7; i++) block(92 + i * 9.4, 37, 100 + i * 9.4, 44, 7, S.choke, { rough: 0.55, metal: id === 'moss' ? 0.6 : 0.2 });
  // Memory slots: the player uses the second and the fourth
  for (let i = 0; i < 4; i++) {
    const x = 184 + i * 10; const c = i % 2 ? S.slot : S.slot2 || S.slot;
    block(x - 3.4, 13, x + 3.4, 158, 7, c, PLASTIC); block(x - 0.8, 20, x + 0.8, 151, 7.4, 0x0b0d0e, plain);
    for (const y of [12, 154]) block(x - 3.2, y, x + 3.2, y + 6, 12, id === 'moss' ? 0xe9e4d8 : 0xc5ccd0, PLASTIC);
    if (['basaltpro', 'anvil', 'slatepro'].includes(id)) for (const s of [-3.6, 3.3]) block(x + s, 16, x + s + 0.4, 155, 7.6, 0xc9d1d6, SHINE);
  }
  // Power plugs
  block(232, 45, 243, 96, 13, id === 'moss' ? 0xe9e4d8 : S.slot, PLASTIC); for (let i = 0; i < 12; i++) for (const x of [234.6, 239]) block(x, 47 + i * 4.1, x + 2.6, 49.6 + i * 4.1, 13.2, 0x050607, plain);
  for (const x of id === 'moss' ? [56] : [42, 62]) block(x, 3, x + 18, 13, 13, id === 'moss' ? 0xe9e4d8 : S.slot, PLASTIC);
  // Card slots, the first one with a metal frame on better boards
  const slots = [[182, 89]]; if (!short) slots.push([243, 89], [284, 25]); else slots.push([222, 25]);
  slots.forEach(([y, l], i) => { if (!i && !['moss', 'slate'].includes(id)) block(41, y - 5, 43 + l, y + 5, 9, 0xc9d1d6, SHINE); block(42, y - 3.7, 42 + l, y + 3.7, 11, S.slot, PLASTIC); block(44, y - 0.8, 40 + l, y + 0.8, 11.3, 0x050607, plain); block(42 + l, y - 3, 48 + l, y + 3, 9, S.slot, PLASTIC); });
  block(47, 153, 52.5, 175, 6, 0x15181b, PLASTIC); // where the drive plugs in
  spot(53, 208, 10, 5, 0xd9dfe3, SHINE); // battery
  if (!short) for (let i = 0; i < 4; i++) spot(20 + i * 5.4, 285 - (i % 2) * 5, 2.6, 9, id === 'moss' ? 0x1b1f22 : 0xc99a2e, PLASTIC);
  for (let i = 0; i < 9; i++) { const x = 40 + i * 21; block(x, tall - 9, x + 14, tall - 4, 8, i % 4 === 3 ? 0x2b62c4 : 0x15191d, plain); for (let k = 0; k < 5; k++) block(x + 1.2 + k * 2.6, tall - 7.4, x + 2 + k * 2.6, tall - 6.6, 11, 0xd9b85a, plain); }
  for (let i = 0; i < 3; i++) block(228, 185 + i * 16, 243, 197 + i * 16, 9, i ? 0x15191d : S.slot, PLASTIC);
  for (let i = 0; i < p.argb + p.rgb; i++) block(168 + i * 9, 3, 174 + i * 9, 8, 7, i < p.argb ? 0xf0f1ef : 0x15191d, plain); // lighting plugs

  // The metal, which is what tells the designs apart
  const sink = (x0, y0, x1, y1, h, color, grooves, look = sheet) => {
    block(x0, y0, x1, y1, h, color, look);
    const long = y1 - y0 > x1 - x0;
    for (let i = 1; i < grooves; i++) { const t = i / grooves; if (long) block(x0 - 0.2, y0 + (y1 - y0) * t - 0.9, x1 + 0.2, y0 + (y1 - y0) * t + 0.9, h + 0.4, 0x0b0d0e, plain); else block(x0 + (x1 - x0) * t - 0.9, y0 - 0.2, x0 + (x1 - x0) * t + 0.9, y1 + 0.2, h + 0.4, 0x0b0d0e, plain); }
  };
  const chip = (x0, y0, x1, y1, h, color, look = sheet) => block(x0, y0, x1, y1, h, color, look);
  // The metal round the drive, which lies at x 52 to 133 and y 152 to 175. It is open there, so that the drive can be seen.
  const surround = (x0, y0, x1, y1, h, color, look) => { block(x0, y0, 49, y1, h, color, look); block(138, y0, x1, y1, h, color, look); block(49, y0, 138, 151, h, color, look); };
  if (id === 'moss') sink(188, 196, 216, 224, 14, 0x9aa4ab, 6, METAL);
  if (id === 'slate') { sink(50, 46, 74, 130, 22, 0x4a5157, 9); sink(186, 192, 220, 226, 10, 0x2c3136, 5); }
  if (id === 'slatepro') {
    sink(46, 40, 77, 136, 28, S.sink, 7); sink(76, 3, 156, 33, 28, S.sink, 7); block(47, 14, 78, 42, 27, 0xa58d63, { rough: 0.7 });
    chip(180, 170, 226, 244, 9, S.sink); block(184, 176, 222, 190, 10, 0xa58d63, { rough: 0.7 }); surround(28, 147, 150, 172, 8, 0x3a3a37, DARK);
    for (const [x, y] of [[50, 20], [150, 8], [184, 238], [222, 238], [32, 154], [146, 154]]) { const m = spot(x, y, 2.6, y > 100 ? 11 : 30, 0xc9b88f, SHINE); m.geometry.dispose(); m.geometry = new THREE.CylinderGeometry(mm(2.8), mm(2.8), mm(y > 100 ? 11 : 30), 6); }
  }
  if (id === 'flint') { block(-3, 2, 46, 154, 30, 0x24282c, DARK); sink(48, 18, 76, 142, 26, S.sink, 5); sink(78, 3, 156, 32, 26, S.sink, 4); chip(182, 170, 226, 244, 8, S.sink); block(186, 230, 210, 233, 8.6, 0x27b7ac, plain); surround(26, 147, 152, 172, 8, S.sink, DARK); { const m = block(8, 60, 34, 63, 31, 0x27b7ac, plain); m.rotation.z = 0.8; } }
  if (id === 'basalt') {
    block(-3, 2, 46, 154, 30, 0xdfe3e5, sheet); sink(48, 16, 77, 144, 26, S.sink, 3); sink(78, 2, 158, 33, 26, S.sink, 3); chip(180, 168, 226, 250, 8, S.sink); surround(24, 147, 162, 173, 8, S.sink, sheet); block(24, 194, 172, 216, 7, S.sink, sheet);
    block(4, 20, 14, 138, 31, 0xffffff, { tex: 'wood', tone: 0xc9a77c, tile: 1.5, rough: 0.7 }); block(180, 232, 226, 244, 9, 0xffffff, { tex: 'wood', tone: 0xc9a77c, tile: 1.5, rough: 0.7 });
    { const [x, y] = on(30, 30); lamp(b, bar(mm(2), mm(40), 0.02), x, y - 0.2, Z + mm(31)); }
  }
  if (id === 'basaltpro') {
    const glossy = { metal: 0.75, rough: 0.16 };
    block(-3, 1, 46, 156, 34, 0x14161a, glossy); sink(47, 12, 78, 146, 32, 0x2a2e35, 9); sink(77, 1, 159, 35, 32, 0x2a2e35, 7); surround(20, 147, 168, 174, 10, 0x14161a, glossy); block(20, 193, 172, 234, 9, 0x14161a, glossy); block(20, 252, 172, 276, 8, 0x14161a, glossy); block(172, 166, 226, 292, 10, 0x14161a, glossy);
    for (const [y, h] of [[70, 0.12], [90, 0.12]]) { const [x] = on(62, 0); const [, yy] = on(0, y); const m = disc(b, mm(3), mm(60), 0xb87a48, x, yy, Z + mm(33), 12, COPPER); m.rotation.set(0, 0, 0); m.scale.y = h * 8; }
    // A lighthouse beam in lights
    const [x, y] = on(199, 210); for (const a of [-0.5, 0, 0.5]) { const m = lamp(b, bar(0.02, 0.42, 0.012), x + Math.sin(a) * 0.24, y + Math.cos(a) * 0.24, Z + mm(10.6)); m.rotation.z = -a; } lamp(b, new THREE.CylinderGeometry(0.05, 0.05, 0.012, 20).rotateX(Math.PI / 2), x, y, Z + mm(10.6)); { const [a, c] = on(20, 80); lamp(b, bar(0.025, 1.1, 0.012), a, c, Z + mm(34.6)); }
    block(226, 104, 240, 114, 7, 0x050607, PLASTIC); for (const s of [229, 234]) block(s, 105.6, s + 3, 112.4, 7.4, 0xd8322a, plain);
  }
  if (id === 'veil') { block(-3, 0, 95, 48, 26, S.sink, sheet); block(-3, 48, 77, 146, 26, S.sink, sheet); block(95, 0, 160, 35, 26, S.sink, sheet); surround(14, 126, 178, 176, 9, S.sink, sheet); block(14, 189, 226, 236, 9, S.sink, sheet); block(14, 250, 226, 291, 9, S.sink, sheet); block(178, 163, 226, 190, 9, S.sink, sheet); for (const x of [40, 110]) block(x, 212, x + 46, 213, 9.4, 0xb9c0c3, plain); }
  if (id === 'anvil') {
    sink(46, 14, 78, 146, 36, S.sink, 14); sink(78, 1, 158, 35, 36, S.sink, 10); chip(182, 176, 226, 236, 10, S.sink); surround(24, 147, 152, 173, 9, S.sink, DARK);
    for (const y of [40, 52]) { const [x, yy] = on(120, y - 30); const m = disc(b, mm(3.2), mm(84), 0xb87a48, x, yy, Z + mm(37), 12, COPPER); m.rotation.set(0, 0, Math.PI / 2); }
    block(206, 2, 230, 11, 8, 0x050607, PLASTIC); for (let i = 0; i < 4; i++) block(208 + i * 5.4, 3.6, 211 + i * 5.4, 9.4, 8.4, 0xe2683c, plain);
    for (let i = 0; i < 4; i++) spot(226, 112 + i * 11, 3.6, 7, [0xb3261e, 0x9aa4ab, 0x9aa4ab, 0xc99a2e][i], PLASTIC); { const [x, y] = on(204, 206); lamp(b, new THREE.TorusGeometry(0.17, 0.015, 6, 32), x, y, Z + mm(10.6)); }
  }
}

// ---------- Coolers ----------

function radiator(g, rad, { white = false, leds = 0, color, at, plan, o = plan.slots.cooler.at }) {
  const p = radiatorPlace(rad, at, plan); const L = radLength(rad); const W = rad === 280 ? 1.55 : 1.33; const c = white ? 0xeceeed : 0x1d2125;
  const r = new THREE.Group(); r.position.set(p.x - o[0], p.y - o[1], p.z - o[2]); r.rotation.z = p.turn; g.add(r);
  box(r, L - 0.42, 0.26, W - 0.1, 0xffffff, 0, 0, 0, { tex: 'fins', tone: 0, tile: 0.7, rough: 0.6, metal: 0.4, round: 0 });
  for (const s of [-1, 1]) { box(r, 0.21, 0.3, W, c, s * (L / 2 - 0.105), 0, 0, DARK); box(r, L, 0.3, 0.05, c, 0, 0, s * (W / 2 - 0.025), { ...DARK, round: 0 }); }
  const n = rad === 280 ? 2 : rad / 120;
  for (let i = 0; i < n; i++) { const f = fan(r, W * 0.465, (i - (n - 1) / 2) * W * 1.005, -0.29, 0, { color: color ?? (white ? 0xdfe4e6 : 0x3a4249), frame: white ? 0xf2f4f4 : 0x1d2125, leds, blades: 9, turned: at !== 'top' }); f.rotation.x = Math.PI / 2; } // at the front they draw air in
}
const collar = (g, v, color, plan) => { const o = plan.slots.cooler.at; const m = disc(g, 0.1, 0.14, color, v.x - o[0], v.y - o[1], v.z - o[2], 16, SHINE); return m; };
const fins = (g, w, h, z0, z1, x, color, gap = 0.028, look = { metal: 0.85, rough: 0.4 }) => { for (let z = z0; z <= z1; z += gap) box(g, w, h, 0.008, color, x, 0, z, { ...look, round: 0 }); };
// A heat pipe: up out of the base at both ends, through the points given, into the fins.
const pipe = (g, points, color = 0xb87a48, look = COPPER) => { for (const [x, y, z] of [points[0], points.at(-1)]) disc(g, 0.036, 0.03, color, x, y, z, 10, look); g.add(finish(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((v) => V(...v)), false, 'catmullrom', 0.3), 22, 0.036, 6), mat(color, look)), color, look)); };
const loops = (g, xs, ys, z1, color, look) => { for (const x of xs) for (const y of ys) pipe(g, [[x, -y, z1], [x, -y, 0.5], [x * 0.9, -y * 0.92, 0.26], [x * 0.7, -y * 0.45, 0.08], [x * 0.7, y * 0.45, 0.08], [x * 0.9, y * 0.92, 0.26], [x, y, 0.5], [x, y, z1]], color, look); };
// The bar that holds a cooler down, from the one screw to the other.
const hold = (g) => { const b = box(g, 1.46, 0.13, 0.03, 0xaeb8bf, 0, 0, 0.02, { ...SHINE, round: 0 }); b.rotation.z = Math.atan2(0.5, 0.52); };
const sideFan = (g, x, z, r, look) => { const f = fan(g, r, x, 0, z, look); f.rotation.y = Math.PI / 2; return f; };

const COOLERS = {
  round(g, h) { disc(g, 0.2, h * 0.7, 0xb87a48, 0, 0, h * 0.35, 24, COPPER); for (let i = 0; i < 40; i++) { const a = i * 0.157; const f = box(g, 0.34, 0.012, h * 0.62, 0xd2d9dd, Math.cos(a) * 0.36, Math.sin(a) * 0.36, h * 0.36, { ...DARK, round: 0 }); f.rotation.z = a + 0.35; } fan(g, 0.44, 0, 0, h * 0.86, { square: false, color: 0x23272b, deep: 0.18 }); for (const a of [0.785, 2.356, 3.927, 5.498]) { const l = box(g, 0.32, 0.09, 0.06, 0x1b1f23, Math.cos(a) * 0.6, Math.sin(a) * 0.6, 0.16, PLASTIC); l.rotation.z = a; disc(g, 0.06, 0.22, 0xe9ecee, Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0.12, 12, PLASTIC); } },
  flat(g, h) { box(g, 0.48, 0.48, 0.1, 0xb87a48, 0, 0, 0.05, COPPER); for (const y of [-0.2, 0, 0.2]) { box(g, 1.1, 0.07, 0.07, 0xb87a48, 0, y, 0.15, COPPER); } for (let x = -0.55; x <= 0.55; x += 0.05) box(g, 0.012, 1.02, h * 0.42, 0xd2d9dd, x, 0, 0.2 + h * 0.21, { ...DARK, round: 0 }); fan(g, 0.48, 0, 0, h - 0.1, { color: 0x3a4249, deep: 0.18 }); },
  flower(g, h) { disc(g, 0.24, 0.12, 0xb87a48, 0, 0, 0.06, 24, COPPER); for (let i = 0; i < 44; i++) { const a = (i * Math.PI * 2) / 44; const f = box(g, 0.42, 0.012, h * 0.78, i % 2 ? 0xe58aa8 : 0xf2b6c8, Math.cos(a) * 0.4, Math.sin(a) * 0.4, h * 0.5, { metal: 0.6, rough: 0.35, round: 0 }); f.rotation.set(0, 0, a); } ring(g, 0.44, 0.025, 0xd9dfe3, 0, 0, h * 0.92, SHINE); fan(g, 0.36, 0, 0, h * 0.72, { square: false, color: 0xeceeed, frame: 0xd9dfe3, deep: 0.16 }); },
  tower(g, h, p) {
    const pale = p.pair; const c = pale ? 0xe9ecec : 0xd2d9dd;
    box(g, 0.5, 0.5, 0.11, 0xc9d1d6, 0, 0, 0.055, SHINE); hold(g); loops(g, [-0.2, 0.02], [0.42, 0.15], h - 0.02, pale ? 0xe9ecec : 0xb87a48, pale ? DARK : COPPER);
    fins(g, 0.6, 1.36, 0.5, h - 0.07, -0.1, c); box(g, 0.62, 1.38, 0.03, pale ? 0xf4f5f4 : 0x23272b, -0.1, 0, h - 0.045, DARK);
    const look = { color: pale ? 0x9db0a4 : 0x59636b, frame: pale ? 0xf2f4f4 : 0x23272b, joined: pale };
    const r = Math.min(0.61, (h - 0.16) / 2.15); const z = Math.min((h + 0.5) / 2, h - r * 1.075 + 0.03); sideFan(g, 0.34, z, r, look); if (pale) sideFan(g, -0.55, z, r, look); // never higher than the fins
  },
  dual(g, h, p) {
    const [c, cap, blade] = p.leds ? [0x30363b, 0x14171a, 0x3a4249] : p.level > 4 ? [0xd2d9dd, 0x2f5f9e, 0x3f7fc4] : [0x2c3136, 0x1b1f23, 0x4a5157];
    box(g, 0.52, 0.52, 0.11, 0xc9d1d6, 0, 0, 0.055, SHINE); hold(g); for (const y of [-0.5, -0.18, 0.18, 0.5]) for (const [a, b] of [[-0.88, 0.12], [-0.62, -0.06]]) pipe(g, [[a, y, h - 0.02], [a, y, 0.5], [a * 0.94, y * 0.8, 0.24], [-0.3, y * 0.42, 0.1], [0, y * 0.42, 0.08], [b === 0.12 ? 0.18 : 0.02, y * 0.7, 0.2], [b, y, 0.5], [b, y, h - 0.02]], 0xc9d1d6, SHINE);
    for (const x of [-0.75, 0.03]) { fins(g, 0.48, 1.44, 0.5, h - 0.07, x, c, 0.028, { metal: 0.8, rough: 0.42 }); box(g, 0.5, 1.46, 0.035, cap, x, 0, h - 0.045, DARK); }
    const z = Math.min((h + 0.5) / 2, h - 0.64); sideFan(g, -0.36, z, 0.62, { color: blade }); sideFan(g, 0.42, z, 0.62, { color: blade });
    if (p.leds) for (const x of [-0.75, 0.03]) lamp(g, bar(0.03, 1.1, 0.014), x, 0, h - 0.02);
  },
  arch(g, h) {
    box(g, 0.5, 0.5, 0.11, 0xc9d1d6, 0, 0, 0.055, SHINE); hold(g);
    for (let i = 0; i < 6; i++) { const y = -0.45 + i * 0.18; const c = new THREE.CatmullRomCurve3([V(0.2, y * 0.5, 0.12), V(-0.45, y * 0.8, 0.14), V(-0.8, y, 0.4), V(-0.78, y, h - 0.55), V(-0.4, y, h - 0.33), V(0.5, y, h - 0.33)]); const m = finish(new THREE.Mesh(new THREE.TubeGeometry(c, 24, 0.036, 8), mat(0x2c3136, DARK)), 0x2c3136, DARK); g.add(m); }
    for (let x = -0.62; x <= 0.55; x += 0.05) box(g, 0.012, 1.5, 0.3, 0x3a4046, x, 0, h - 0.4, { ...DARK, round: 0 });
    fan(g, 0.62, -0.03, 0, h - 0.13, { color: 0x4a5157 });
  },
  // A small solid block of fins, for a small chip.
  lump(g, h) { box(g, 1.04, 1.04, 0.16, 0x23272b, 0, 0, 0.08, DARK); for (let i = 0; i < 11; i++) box(g, 0.045, 1.04, h - 0.16, 0x23272b, -0.5 + i * 0.1, 0, 0.16 + (h - 0.16) / 2, { metal: 0.55, rough: 0.5, round: 0 }); for (const x of [-0.58, 0.58]) box(g, 0.14, 0.24, 0.06, 0xc9d1d6, x, x > 0 ? 0.4 : -0.4, 0.05, SHINE); },
  // Copper wire bent into a crown: nothing but surface.
  wreath(g, h) {
    const whole = g; g = new THREE.Group(); g.scale.set(0.75, 0.75, 1); whole.add(g); // as wide as the memory next to it allows
    box(g, 0.68, 0.68, 0.12, 0xb87a48, 0, 0, 0.06, COPPER); for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; const c = new THREE.CatmullRomCurve3([V(0, 0, 0.12), V(Math.cos(a) * 0.3, Math.sin(a) * 0.3, 0.16), V(Math.cos(a) * 0.58, Math.sin(a) * 0.58, h * 0.4), V(Math.cos(a) * 0.62, Math.sin(a) * 0.62, h - 0.1)]); g.add(finish(new THREE.Mesh(new THREE.TubeGeometry(c, 16, 0.035, 8), mat(0xb87a48, COPPER)), 0xb87a48, COPPER)); }
    for (let i = 0; i < 72; i++) { const a = (i * Math.PI) / 36; const f = box(g, 0.34, 0.012, h * 0.68, i % 2 ? 0xb87a48 : 0xa8693a, Math.cos(a) * 0.62, Math.sin(a) * 0.62, h * 0.6, { ...COPPER, round: 0 }); f.rotation.z = a; }
    for (const z of [h * 0.27, h * 0.94]) { ring(g, 0.8, 0.02, 0xb87a48, 0, 0, z, COPPER); ring(g, 0.45, 0.02, 0xb87a48, 0, 0, z, COPPER); }
  },
  // Thirteen thick plates with wide gaps between them, on six pipes. You can see daylight through it.
  menhir(g, h) {
    box(g, 0.54, 0.54, 0.12, 0xc9d1d6, 0, 0, 0.06, SHINE); hold(g); const steel = { metal: 0.6, rough: 0.42 }; const x0 = -0.88; const step = 0.118; // clear of the memory on one side and the case on the other
    for (let i = 0; i < 13; i++) { const x = x0 + i * step; for (const [y, w] of [[-0.6, 0.42], [0, 0.5], [0.6, 0.42]]) box(g, 0.02, w, h - 0.62, 0xd2d9dd, x, y, 0.62 + (h - 0.62) / 2, { ...steel, round: 0 }); for (const z of [0.68, h * 0.62, h - 0.06]) box(g, 0.02, 1.64, 0.12, 0xd2d9dd, x, 0, z, { ...steel, round: 0 }); }
    for (let i = 0; i < 6; i++) { const y = -0.35 + i * 0.14; const z = 0.8 + (i % 3) * 0.3; const c = new THREE.CatmullRomCurve3([V(0.2, y * 0.6, 0.1), V(0.32, y * 1.2, 0.2), V(0.54, y * 1.7, z * 0.75), V(0.45, y * 1.8, z), V(-0.92, y * 1.8, z)]); g.add(finish(new THREE.Mesh(new THREE.TubeGeometry(c, 26, 0.034, 8), mat(0xc9d1d6, SHINE)), 0xc9d1d6, SHINE)); }
  },
  fanless(g, h) { box(g, 0.56, 0.56, 0.12, 0x2c3136, 0, 0, 0.06, DARK); hold(g); loops(g, [-0.4, -0.1, 0.2], [0.4], h, 0x1d2125, DARK); for (let i = 0; i < 9; i++) box(g, 1.36, 1.62, 0.035, 0x23272b, -0.12, 0, 0.42 + i * ((h - 0.46) / 8), { metal: 0.5, rough: 0.55, round: 0.012 }); },
  aio(g, h, p, at, plan) {
    const c = p.white ? 0xf0f2f1 : 0x1d2125; const o = plan.slots.cooler.at;
    // A six-sided pump with a lit rim
    const body = new THREE.Group(); body.name = 'body'; g.add(body);
    disc(body, 0.46, 0.2, 0x2c3136, 0, 0, 0.1, 24, DARK); disc(body, 0.44, h - 0.2, c, 0, 0, 0.2 + (h - 0.2) / 2, 6, { rough: 0.35, metal: 0.3 }); disc(body, 0.33, 0.03, p.white ? 0xd9dfe3 : 0x0c0e10, 0, 0, h + 0.01, 6, { rough: 0.1, metal: 0.7 });
    lamp(body, new THREE.TorusGeometry(0.375, 0.022, 6, 6), 0, 0, h + 0.012);
    radiator(g, p.rad, { white: p.white, at, plan });
    const ends = radiatorPorts(p.rad, at, plan);
    ends.forEach((e, i) => {
      collar(g, e, c, plan); const s = V(0.42, 0.13 - i * 0.26, 0.3); const f = V(e.x - o[0], e.y - o[1], e.z - o[2]);
      const mid = at === 'top' ? [V(0.95, 0.12 - i * 0.3, 0.75), V(f.x - 0.1 + i * 0.12, 0.55, 1.0)] : [V(0.95, -0.1 - i * 0.28, 0.85), V((f.x + 0.9) / 2, (f.y - 0.6) / 2 - i * 0.12, 1.25)];
      const m = finish(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([s, ...mid, f]), 40, 0.062, 10), mat(p.white ? 0xe3e6e5 : 0x15181b, { rough: 0.9 })), p.white ? 0xe3e6e5 : 0x15181b, { rough: 0.9 }); g.add(m);
    });
  },
  block(g, h, p) {
    const body = new THREE.Group(); body.name = 'body'; g.add(body); hold(g);
    for (const x of [-0.17, 0.17]) { disc(body, 0.115, 0.08, 0x23272b, x, 0, 0.42, 18, DARK); disc(body, 0.08, 0.02, 0x0b0d0e, x, 0, 0.455, 14, plain); } // in and out
    box(body, 0.78, 0.78, 0.12, p.white ? 0xeceeed : 0x23272b, 0, 0, 0.06, DARK); box(body, 0.72, 0.72, 0.06, 0xd9dfe3, 0, 0, 0.15, SHINE); box(body, 0.3, 0.42, 0.03, p.metal === 'aluminium' ? 0xb6bfc5 : 0xb87a48, 0, 0, 0.19, p.metal === 'aluminium' ? DARK : COPPER);
    box(body, 0.74, 0.74, 0.2, 0xeaf6fa, 0, 0, 0.29, { transparent: true, opacity: 0.22, rough: 0.05 }).castShadow = false; if (p.leds) lamp(body, bar(0.7, 0.02, 0.02), 0, -0.36, 0.2);
  },
  loop(g, h, p, at, plan) {
    const o = plan.slots.cooler.at; COOLERS.block(g, h, p);
    radiator(g, p.rad, { at, plan });
    // Pump with a glass tank on top
    const tank = new THREE.Group(); tank.position.set(TANK.x - o[0], TANK.y - o[1], TANK.z - o[2]); g.add(tank); glassTank(tank, 0x23272b, true);
    for (const e of [...radiatorPorts(p.rad, at, plan), PORTS.pump]) collar(g, e, 0xc9d1d6, plan);
  },
};
function glassTank(tank, color, lit) {
  const look = color === 0x23272b ? DARK : { rough: 0.4, metal: 0.2 };
  box(tank, 0.86, 0.32, 0.86, color, 0, -0.75, 0, look); disc(tank, 0.38, 0.06, 0xd9dfe3, 0, -0.57, 0, 28, SHINE).rotation.x = 0; disc(tank, 0.36, 0.12, color, 0, 0.62, 0, 28, look).rotation.x = 0;
  const glass = disc(tank, 0.32, 1.12, 0xeaf6fa, 0, 0.02, 0, 28, { transparent: true, opacity: 0.2, rough: 0.05 }); glass.rotation.x = 0; glass.castShadow = false;
  if (lit) lamp(tank, new THREE.TorusGeometry(0.34, 0.018, 6, 32), 0, -0.53, 0).rotation.x = Math.PI / 2;
}
const TANK = { x: 1.05, y: -1.72, z: 0.15 };
const PORTS = { blockIn: V(-1.2, 1.0, -0.35), blockOut: V(-0.86, 1.0, -0.35), pump: V(0.75, -2.55, 0.62), tank: V(1.05, -1.0, 0.15) };

// ---------- Graphics cards ----------

// The cover of a card, with a round well for every fan: [x, radius]. A well needs 0.075 more than its fan on every side: wells that touch are not cut at all. The fans sit just inside, and what is under them shows behind the blades.
function shroud(g, w, h, t, x, z, low, fans, color, look, blade = 0x3a4249, floor = 0, wheel = false) {
  const m = finish(new THREE.Mesh(pierced(w, h, t, fans.map(([at, r]) => [at - x, 0, r + 0.03]), 0.02), mat(color, look)), color, look); m.rotation.x = Math.PI / 2; m.position.set(x, low + t / 2, z); g.add(m);
  for (const [at, r] of fans) { fan(g, r, at, low + 0.085, z, { square: false, hoop: false, joined: true, wheel, deep: 0.15, color: blade }).rotation.x = Math.PI / 2; if (floor) disc(g, r + 0.03, 0.01, 0x0b0d0e, at, low + floor, z, 24, plain).rotation.x = 0; }
}
// The name of a card on the edge that faces the glass, starting at `x`. It glows on a card with lights, and is printed on the others. Returns where it ends.
function nameOn(g, p, x, y, z, h, { paper = 0x24282c, ink = 0xe9ecee, deep = 0.012 } = {}) {
  const w = h * badgeShape(p.name); const css = (c) => `#${c.toString(16).padStart(6, '0')}`; const at = x + w / 2;
  if (!p.leds) { box(g, w, h, deep, 0xffffff, at, y, z, { tex: 'badge', tone: [p.name, css(ink), css(paper)].join('|'), fit: true, round: 0, rough: 0.42, metal: 0.25 }); return x + w; }
  box(g, w, h, deep, p.shell ? 0x7a858c : 0x434b51, at, y, z, { rough: 0.42, metal: 0.25, round: 0 }); // a plate behind the letters, so that they can be read while they are off
  const m = lamp(g, bar(w, h, 0.006), at, y, z + deep / 2 + 0.004); m.material.alphaMap = texture('badge', `${p.name}|#ffffff|#000000`); m.material.alphaTest = 0.4; return x + w;
}
// Three layers seen from the edge: a thin plate, the board, and a slab of metal under a clear window with channels cut in it. The ports stand on the edge that faces the glass.
function drawWaterCard(g, p, L, H) {
  const pale = !!p.shell; const cover = pale ? 0xeceeed : 0x1b1f23; const plate = pale ? 0xdfe3e4 : 0x23272b; const nickel = { metal: 0.95, rough: 0.2 };
  box(g, L, 0.035, H, plate, L / 2, 0.05, H / 2, DARK); box(g, L * 0.34, 0.012, 0.09, p.color, L * 0.28, 0.072, H - 0.16, plain);
  box(g, L - 0.12, 0.13, H - 0.08, 0xc9d1d6, L / 2, -0.09, H / 2, nickel); // the metal
  for (const z of [0.05, H - 0.05]) box(g, L - 0.08, 0.1, 0.1, cover, L / 2, -0.2, z, DARK); for (const x of [0.14, L - 0.1]) box(g, 0.2, 0.1, H, cover, x, -0.2, H / 2, DARK);
  box(g, L - 0.3, 0.1, H - 0.14, 0xeaf6fa, L / 2, -0.205, H / 2, { transparent: true, opacity: 0.22, rough: 0.05 }).castShadow = false; // the window
  box(g, L - 0.34, 0.012, H - 0.24, 0x8fa3ae, L / 2, -0.158, H / 2, { metal: 0.9, rough: 0.35, round: 0 }); box(g, 0.44, 0.016, 0.42, 0x59636b, L * 0.36, -0.168, H * 0.48, { metal: 0.8, rough: 0.5, round: 0 });
  for (let i = 0; i < 16; i++) box(g, 0.012, 0.02, 0.4, 0xb9c4ca, L * 0.36 - 0.2 + i * 0.027, -0.176, H * 0.48, { ...nickel, round: 0 }); // fine fins over the chip
  for (const [x, w, z, d] of [[L * 0.36, L * 0.52, H * 0.18, 0.07], [L * 0.36, L * 0.52, H * 0.78, 0.07], [L * 0.6, 0.07, H * 0.5, H * 0.6], [L * 0.8, 0.1, H * 0.5, H * 0.6]]) box(g, w, 0.02, d, 0x4a555c, x, -0.17, z, { metal: 0.7, rough: 0.5, round: 0 }); // channels
  for (let i = 0; i < 9; i++) for (const z of [0.07, H - 0.07]) disc(g, 0.028, 0.02, 0x9aa4ab, 0.24 + (i * (L - 0.48)) / 8, -0.255, z, 8, SHINE).rotation.x = 0;
  const at = L * 0.62 - 0.15; box(g, 0.74, 0.3, 0.34, cover, at, -0.1, H + 0.02, DARK); for (const x of [-0.2, 0.2]) { disc(g, 0.13, 0.03, 0x0b0d0e, at + x, -0.09, H + 0.195, 20, plain); ring(g, 0.115, 0.016, 0xc9d1d6, at + x, -0.09, H + 0.21, SHINE); }
  nameOn(g, p, 0.14, -0.13, H - 0.01, 0.15, { deep: 0.05, paper: cover, ink: pale ? 0x3a4046 : 0xe9ecee });
}
// A sealed cooler: a smooth shroud with one small fan, and two hoses that leave by the edge and go off to their own radiator.
function drawHybridCard(g, p, L, H, T, plan, at) {
  const pale = !!p.shell; const cover = pale ? 0xe6e9e8 : 0x1d2125; const o = plan.slots.gpu.at; const body = { rough: 0.38, metal: 0.25 };
  box(g, L, 0.035, H, pale ? 0xdfe3e4 : 0x2c3136, L / 2, 0.05, H / 2, METAL); shroud(g, L - 0.04, H, T * 0.86, L / 2, H / 2, -T * 0.89, [[L * 0.79, Math.min(0.5, H * 0.36)]], cover, body, 0x3a4249, 0.2);
  box(g, L * 0.52, 0.02, H * 0.7, pale ? 0xd3d8d9 : 0x2a2f33, L * 0.34, -T * 0.9, H / 2, body); box(g, L * 0.4, 0.024, 0.05, p.color, L * 0.34, -T * 0.905, H * 0.2, plain); for (let i = 0; i < 5; i++) box(g, 0.05, T * 0.28, 0.012, 0x0b0d0e, 0.2 + i * 0.1, -T * 0.3, H + 0.002, plain);
  nameOn(g, p, 0.14, -T * 0.71, H + 0.004, 0.16);
  if (p.leds) lamp(g, bar(L * 0.34, 0.05, 0.016), L * 0.3, -T * 0.5, H + 0.012);
  radiator(g, p.rad, { white: p.white, at, plan, o }); const black = p.white ? 0xe3e6e5 : 0x15181b;
  radiatorPorts(p.rad, at, plan).forEach((e, i) => {
    const f = V(e.x - o[0], e.y - o[1], e.z - o[2]); const s = V(L * 0.44 + i * 0.17, -T * 0.42, H - 0.02); const c = disc(g, 0.085, 0.16, 0x3a4046, s.x, s.y, H + 0.05, 14, DARK); c.rotation.x = Math.PI / 2; disc(g, 0.1, 0.14, 0xc9d1d6, f.x, f.y, f.z, 14, SHINE).rotation.set(at === 'top' ? 0 : 0, 0, at === 'top' ? 0 : Math.PI / 2);
    const lane = H + 0.27 - i * 0.05; const mid = at === 'top' ? [V(s.x, s.y + 0.02, lane), V(s.x + (f.x - s.x) * 0.55, s.y + 0.5, lane + 0.02), V(f.x - 0.12 + i * 0.1, f.y - 0.8, lane - 0.08), V(f.x, f.y - 0.25, f.z + 0.05)] : [V(s.x, s.y, lane), V(s.x + (f.x - s.x) * 0.5, (s.y + f.y) / 2 - i * 0.12, lane + 0.02), V(f.x - 0.55, f.y + 0.05, lane - 0.12), V(f.x - 0.22, f.y, f.z + 0.03)];
    g.add(finish(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([s, ...mid, f]), 44, 0.062, 10), mat(black, { rough: 0.95 })), black, { rough: 0.95 }));
  });
}
function drawCard(g, p, id, slot, plan = ANY, at = 'top') {
  const L = mm(p.length); const H = mm(p.high); const T = mm(p.thick); const shell = p.shell ?? 0x24282c; const c = p.color; const pale = !!p.shell;
  const body = { rough: 0.42, metal: 0.25 };
  // The bracket is 120 mm long whatever the card, and one, two or three slots wide. Its sockets look out of the back of the case.
  const n = T < 0.25 ? 1 : T > 0.75 ? 3 : 2; const wide = n * PITCH - 0.026; box(g, 0.04, wide, mm(120), 0xc3cbd0, 0, 0.12 - wide / 2, mm(120) / 2 - 0.08, METAL); box(g, 0.13, wide, 0.03, 0xc3cbd0, 0.045, 0.12 - wide / 2, mm(120) - 0.08, METAL);
  for (let i = 0; i < 4; i++) box(g, 0.02, 0.075, 0.19, 0x0b0d0e, -0.014, -0.02, 0.17 + i * 0.27, plain); if (n > 1) for (let i = 0; i < 12; i++) box(g, 0.02, 0.13, 0.035, 0x0b0d0e, -0.014, -0.2, 0.1 + i * 0.085, plain);
  const through = p.shape === 'slim'; const open = ['dual', 'triple', 'flagship'].includes(p.shape) ? Math.min(1.1, L * 0.34) : 0; // the far end, where the air can go on through the card
  if (through) box(g, L * 0.2, 0.02, H - 0.14, 0x14181b, L / 2, 0, H / 2 - 0.02, plain); else box(g, L - 0.05 - open, 0.02, H - 0.14, 0x14181b, (L - open) / 2, 0, H / 2 - 0.02, plain);
  if (!['blower', 'water', 'hybrid'].includes(p.shape)) box(g, 0.17, 0.13, 1.06, 0xaeb8bf, 0.105, -0.075, 0.58, METAL); // the shells of the sockets
  const back = (thick, y, color, look) => { box(g, L - open, thick, H, color, (L - open) / 2, y, H / 2, look); box(g, 0.09, thick, H, color, L - 0.045, y, H / 2, look); for (const z of [0.05, H - 0.05]) box(g, open, thick, 0.1, color, L - open / 2, y, z, look); }; box(g, 0.95, 0.02, 0.12, 0xc9a54a, 1.0, 0, -0.04, { ...SHINE, round: 0 });
  const lit = (w, x, y, z = H + 0.012) => lamp(g, bar(w, 0.05, 0.016), x, y, z); const low = -T + 0.01; // where the cover ends
  const cover = (w, h, t, x, fans, look = body) => shroud(g, w, h, t, x, H / 2, low, fans, shell, look, pale ? 0x8fa396 : 0x3a4249);
  const name = (y, z, h, more) => nameOn(g, p, 0.14, y, z, h, { paper: shell, ink: pale ? 0x3a4046 : 0xe9ecee, ...more });
  const stripe = (from, to, y, z) => box(g, to - from, 0.05, 0.02, c, (from + to) / 2, y, z, plain);
  if (p.shape === 'single') { cover(L * 0.86, H * 0.86, T * 0.7, L * 0.48, [[L * 0.48, Math.min(0.5, H * 0.38)]]); const z = H * 0.93; stripe(name(-T * 0.7, z + 0.002, 0.2) + 0.03, L * 0.88, -T * 0.7, z); for (let i = 0; i < 12; i++) box(g, 0.02, T * 0.3, H * 0.84, 0xaeb8bf, 0.25 + i * (L * 0.062), -T * 0.16, H * 0.5, { ...DARK, round: 0 }); }
  if (p.shape === 'dual' || p.shape === 'triple') {
    const fans = p.shape === 'dual' ? 2 : 3;
    back(0.03, 0.045, pale ? 0xdfe3e4 : 0x3a4046, METAL);
    for (let x = 0.2; x < L - 0.06; x += 0.05) box(g, 0.012, T * 0.45, H * 0.95, 0xb6bfc5, x, -T * 0.28, H / 2, { ...DARK, round: 0 });
    cover(L, H, T * 0.56, L / 2, Array.from({ length: fans }, (_, i) => [(L * (i + 0.5)) / fans, Math.min(0.55, L / fans / 2 - 0.075)])); box(g, L * 0.62, T * 0.2, 0.05, shell, L * 0.42, -T * 0.32, H - 0.02, body);
    stripe(name(-T * 0.71, H + 0.002, 0.22) + 0.08, L - 0.2, -T * 0.71, H + 0.005);
    if (p.leds) lit(L * 0.3, L * 0.3, -T * 0.3);
  }
  if (p.shape === 'blower') { shroud(g, L, H, T, L / 2, H / 2, -T + 0.03, [[L - 0.55, 0.42]], 0x1d2125, body, 0x15181b, Math.min(0.2, T - 0.02), true); box(g, L, 0.03, H, 0x3a4046, L / 2, 0.045, H / 2, METAL); for (let i = 0; i < 6; i++) box(g, 0.02, T * 0.7, 0.02, c, L - 0.95 + i * 0.12, -T * 0.45, H + 0.004, plain); nameOn(g, p, 0.2, -T * 0.5, H + 0.004, Math.min(0.2, T * 0.72), { paper: 0xc3cbd0, ink: 0x1d2125 }); }
  if (p.shape === 'slim') {
    { const m = finish(new THREE.Mesh(pierced(L, H, 0.05, [0.27, 0.74].map((s) => [L * s - L / 2, 0, 0.62])), mat(0x5b636a, METAL)), 0x5b636a, METAL); m.rotation.x = Math.PI / 2; m.position.set(L / 2, 0.03, H / 2); g.add(m); } // open behind both fans
    for (const s of [0.06, H - 0.06]) box(g, L, T, 0.1, 0xaeb8bf, L / 2, -T / 2 + 0.03, s, METAL); for (const s of [0.1, L / 2, L - 0.06]) box(g, 0.1, T, H, 0xaeb8bf, s, -T / 2 + 0.03, H / 2, METAL);
    for (let x = 0.2; x < L - 0.1; x += 0.045) box(g, 0.01, T * 0.46, H * 0.84, 0x2c3136, x, -T * 0.3, H / 2, { ...DARK, round: 0 });
    shroud(g, L - 0.12, H - 0.1, 0.1, L / 2, H / 2, -T + 0.045, [0.27, 0.74].map((s) => [L * s, 0.62]), 0x2c3136, DARK); lit(L - 0.3 - name(-T * 0.62, H + 0.006, 0.22), L / 2 + 0.7, -T * 0.62);
  }
  if (p.shape === 'flagship') {
    back(0.05, 0.055, 0x2c3136, DARK); box(g, L * 0.3, 0.054, H * 0.5, c, L * 0.42, 0.058, H * 0.5, { rough: 0.5 });
    for (let x = 0.2; x < L - 0.05; x += 0.05) box(g, 0.012, T * 0.55, H * 0.97, 0x9aa4ab, x, -T * 0.32, H / 2, { ...DARK, round: 0 });
    shroud(g, L, H + 0.04, T * 0.44, L / 2, H / 2, low, [0.5, 1.5, 2.5].map((i) => [(L * i) / 3, 0.55]), 0x1d2125, body); const from = name(-T * 0.77, H + 0.024, 0.26) + 0.12; lit(L * 0.82, L * 0.5, 0.02, H + 0.02); lit(L - 0.2 - from, (from + L - 0.2) / 2, -T * 0.77, H + 0.03);
  }
  if (p.shape === 'water') drawWaterCard(g, p, L, H);
  if (p.shape === 'hybrid') drawHybridCard(g, p, L, H, T, plan, at);
  if (p.watts > 75) { const w = p.watts > 225 ? 0.44 : 0.24; if (p.shape === 'blower') box(g, 0.1, 0.17, w, 0x0f1214, L - 0.03, -T / 2 + 0.03, H * 0.72, PLASTIC); else box(g, w, 0.14, 0.14, 0x0f1214, L * 0.62 + (p.water ? 0.5 : 0), -0.09, H - 0.02, PLASTIC); } // one plug carries 150 watts, and the slot 75
}

// A small card for a spare slot. Its parts hang down, as on every card in a tower, so the edge has to say what it is.
function drawSmallCard(g, p) {
  const L = mm({ wifi: 92, sound: 118, capture: 112 }[p.gives]); const H = mm({ wifi: 70, sound: 90, capture: 56 }[p.gives]); const c = p.color; const body = { rough: 0.42, metal: 0.25 };
  box(g, 0.04, 0.2, mm(120), 0xc3cbd0, 0, 0, mm(120) / 2 - 0.08, METAL); for (let i = 0; i < 5; i++) box(g, L * (0.7 - (i % 3) * 0.16), 0.004, 0.014, p.shell ? 0x4a5157 : 0xd9b85a, L * (0.42 + (i % 2) * 0.12), 0.011, H * (0.2 + i * 0.15), plain); box(g, 0.16, 0.012, 0.16, 0x0f1214, L * 0.78, 0.014, H * 0.3, plain); // what is printed on the side you look down on
  box(g, L, 0.02, H, p.shell ? 0x14181b : c, L / 2 + 0.02, 0, H / 2, plain); box(g, 0.3, 0.02, 0.12, 0xc9a54a, 0.62, 0, -0.04, { ...SHINE, round: 0 });
  if (p.shell) { box(g, L - 0.12, 0.12, H - 0.06, p.shell, L / 2 + 0.04, -0.08, H / 2 + 0.02, body); box(g, L * 0.55, 0.03, 0.012, c, L * 0.55, -0.08, H - 0.004, plain); for (let i = 0; i < 4; i++) box(g, 0.05, 0.012, H * 0.5, c, L * 0.4 + i * 0.1, -0.143, H / 2, plain); } else {
    box(g, 0.32, 0.05, 0.32, 0x0f1214, L * 0.6, -0.035, H * 0.45, plain); for (let i = 0; i < 4; i++) box(g, 0.07, 0.06, 0.1, i % 2 ? 0xc9a54a : 0x23272b, L * 0.25 + i * 0.1, -0.04, H * 0.82, plain); disc(g, 0.05, 0.12, 0xcfd6da, L * 0.85, -0.07, H * 0.7, 12, SHINE).rotation.x = 0;
  }
  if (p.gives === 'sound') for (let i = 0; i < 3; i++) disc(g, 0.045, 0.1, [0x43d17c, 0x3f9bd8, 0xf08fb4][i], -0.05, -0.02, 0.25 + i * 0.2, 12, plain).rotation.set(0, 0, Math.PI / 2); // the sockets for the speakers
  if (p.gives === 'capture') for (const z of [0.3, 0.62]) box(g, 0.08, 0.07, 0.2, 0x0b0d0e, -0.03, -0.02, z, METAL);
  if (p.gives === 'wifi') for (const z of [0.3, 0.55]) disc(g, 0.04, 0.12, 0xc99a2e, -0.06, -0.02, z, 10, SHINE).rotation.set(0, 0, Math.PI / 2); // where the antenna goes
}
// What is plugged into the back of a card, outside the case: two rods for wireless, or the lead of the speakers. Returns the shapes, so they can be lit up.
export function drawLead(g, gives) {
  if (gives === 'wifi') return [0.3, 0.55].flatMap((z, i) => { const foot = disc(g, 0.055, 0.12, 0x15181b, -0.16, -0.02, z, 12, PLASTIC); foot.rotation.set(0, 0, Math.PI / 2); const rod = disc(g, 0.045, 0.95, 0x15181b, -0.24 - i * 0.03, 0.42, z, 12, PLASTIC); rod.rotation.set(0, 0, 0.06 + i * 0.07); return [foot, rod]; });
  const plug = disc(g, 0.06, 0.2, 0x43d17c, -0.17, -0.02, 0.25, 12, PLASTIC); plug.rotation.set(0, 0, Math.PI / 2);
  const path = new THREE.CatmullRomCurve3([V(-0.26, -0.02, 0.25), V(-0.42, -0.1, 0.24), V(-0.46, -0.5, 0.2), V(-0.4, -0.95, 0.1)]); const wire = finish(new THREE.Mesh(new THREE.TubeGeometry(path, 24, 0.028, 8), mat(0x15181b, PLASTIC)), 0x15181b, PLASTIC); g.add(wire);
  return [plug, wire];
}

// ---------- The rest ----------

const WIRES = [0xd8b12c, 0xb3261e, 0x1b1f23, 0xd9702b, 0x1b1f23, 0xd8b12c];
export const DRAW = {
  psu(whole, p, id, slot, plan) {
    const c = { bare: 0x9aa4ab, black: 0x23272b, white: 0xe9ecec, best: 0x1b1f23, copper: 0xa8653c, pink: 0xf0b3c8 }[p.grade]; const steel = p.grade === 'bare' ? METAL : { rough: 0.55, metal: 0.4 };
    const [w, h, d, r] = p.small ? [1.11, 0.71, 1.39, 0.46] : [1.78, 0.96, 1.67, 0.7]; const all = new THREE.Group(); whole.add(all); if (plan?.slim) all.rotation.x = Math.PI; // lying on its side in a slim case, it turns its fan to you
    box(all, w, h - 0.2, d, c, 0, -0.1, 0, { ...steel, round: 0.03 });
    { const top = new THREE.Group(); top.rotation.x = Math.PI; all.add(top); shroud(top, w, d, 0.2, 0, 0, -h / 2, [[0, r]], c, steel, 0x2c3136, 0.19); const wires = guard(top, r + 0.03, p.grade === 'white' ? 0xc9d1d6 : 0x8b979f); wires.position.y = -h / 2 - 0.004; wires.rotation.x = Math.PI / 2; }
    mainsFace(all, -w / 2, 0, 0, h, d);
    const g = new THREE.Group(); all.add(g); if (p.small) g.scale.set(0.624, 0.74, 0.832); // the same faces, three sizes down
    box(g, 1.1, 0.52, 0.01, p.grade === 'bare' ? 0xf4f1e8 : p.grade === 'white' ? 0x8fa396 : 0x3a4046, -0.05, 0, 0.838, plain); box(g, 0.62, 0.1, 0.01, p.grade === 'best' ? 0xc99a2e : 0xf4f6f7, -0.24, 0.12, 0.845, plain); for (let i = 0; i < 3; i++) box(g, 0.5 - i * 0.1, 0.035, 0.01, p.grade === 'bare' ? 0x57646b : 0xb6bfc5, -0.3, -0.02 - i * 0.08, 0.845, plain);
    for (const [a, b] of [[-0.8, -0.4], [0.8, 0.4]]) disc(g, 0.05, 0.02, 0xc9d1d6, a, b, 0.84, 6, SHINE);
    // One wide socket for the board and six narrow ones, or a bundle that cannot be unplugged
    if (!['bare', 'black'].includes(p.grade)) for (const [y, z, wide] of [[0.12, 0.33, 0.58], [0.12, -0.2, 0.22], [0.12, -0.52, 0.22], [-0.2, 0.51, 0.22], [-0.2, 0.17, 0.22], [-0.2, -0.17, 0.22], [-0.2, -0.51, 0.22]]) { box(g, 0.02, 0.22, wide + 0.05, 0x59636b, 0.888, y, z, plain); box(g, 0.02, 0.17, wide, 0x0b0d0e, 0.893, y, z, plain); }
    else (p.grade === 'bare' ? WIRES : WIRES.map(() => 0x15181b)).forEach((w, i) => { const m = disc(g, 0.028, 0.34, w, 1.04, -0.05 + (i % 3) * 0.06, 0.2 + Math.floor(i / 3) * 0.07, 8); m.rotation.set(0, 0, Math.PI / 2); });
  },
  board: drawBoard,
  cpu(g, p, id, slot) {
    if (slot && ['V2', 'K1'].includes(p.socket)) { const [a, b] = p.socket === 'V2' ? [0.27, 0.39] : [0.35, 0.35]; for (const s of [-1, 1]) { box(g, (0.6 - a) / 2, 0.72, 0.012, 0xb6bfc5, s * (0.3 + a / 2) / 2, 0, 0.071, METAL); box(g, a, (0.72 - b) / 2, 0.012, 0xb6bfc5, 0, s * (0.36 + b / 2) / 2, 0.071, METAL); } } // in its socket, a frame closes over the edge of the lid
    if (p.socket === 'F3') { const whole = g; g = new THREE.Group(); g.scale.set(1.35, 1.7, 1); whole.add(g); } // a workstation chip is the size of a biscuit
    // Each family has its own outline: a plain square, a tall one held by its ears, a square with bites out of its lid.
    const [w, h] = { E1: [0.444, 0.444], K1: [0.444, 0.444], V2: [0.417, 0.5], F3: [0.5, 0.5] }[p.socket]; const lid = (a, b, x = 0, y = 0) => box(g, a, b, 0.06, 0xd9dfe2, x, y, 0.035, { ...METAL, round: a > 0.29 ? 0.02 : 0 });
    box(g, w, h, 0.012, 0x2f6a49, 0, 0, 0.002, plain);
    if (p.socket === 'E1') lid(0.372, 0.372);
    if (p.socket === 'V2') { lid(0.3, 0.42); for (const s of [-1, 1]) box(g, 0.05, 0.26, 0.03, 0xd9dfe2, s * 0.17, 0, 0.02, METAL); }
    if (p.socket === 'K1') { lid(0.29, 0.29); for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) if (a || b) lid(a ? 0.07 : 0.1, b ? 0.07 : 0.1, a * 0.16, b * 0.16); for (const s of [-1, 1]) for (const t of [-1, 1]) { box(g, 0.036, 0.018, 0.016, 0xb59b6c, s * 0.087, t * 0.18, 0.014, plain); box(g, 0.018, 0.036, 0.016, 0xb59b6c, t * 0.18, s * 0.087, 0.014, plain); } }
    if (p.socket === 'F3') { lid(0.42, 0.42); for (const s of [-1, 1]) box(g, 0.12, 0.05, 0.06, 0xd9dfe2, s * 0.17, 0, 0.034, METAL); }
    disc(g, 0.022, 0.004, 0xc9a54a, 0.026 - w / 2, 0.026 - h / 2, 0.009, 3, plain); // the corner that says which way round it goes
    box(g, 0.2, 0.05, 0.003, { V2: 0x2f5f9e, E1: 0xb8532f, K1: 0x2f8f6a, F3: 0x5b4bd6 }[p.socket], 0, 0.09, 0.067, plain); for (let i = 0; i < 3; i++) box(g, 0.24 - i * 0.05, 0.016, 0.003, 0x7a858c, -0.02, 0.02 - i * 0.045, 0.067, plain);
  },
  cooler(g, p, id, at, plan) { const c = new THREE.Group(); g.add(c); COOLERS[p.shape](c, mm(p.height) - (p.rad ? 0 : 0.06), p, at || 'top', plan); },
  ram(g, p) {
    const h = mm(p.tall); box(g, 0.02, 1.48, Math.min(h, 0.34), p.bare ? p.color : 0x15181b, 0, 0, Math.min(h, 0.34) / 2, plain); for (const [a, b] of [[-0.7, p.ram === 'DDR4' ? 0.054 : 0.006], [p.ram === 'DDR4' ? 0.07 : 0.022, 0.7]]) box(g, 0.024, b - a, 0.03, 0xc9a54a, 0, (a + b) / 2, 0.015, { ...SHINE, round: 0 }); box(g, 0.026, 0.02, 0.05, 0x050607, 0, p.ram === 'DDR4' ? 0.062 : 0.014, 0.025, plain); // the notch, which keeps the wrong kind out
    if (p.bare) { for (let i = 0; i < 8; i++) for (const s of [-1, 1]) box(g, 0.02, 0.13, 0.17, 0x0f1214, s * 0.018, -0.62 + i * 0.177, 0.19, plain); return; }
    const top = p.leds ? h - 0.1 : h; box(g, 0.08, 1.46, top - 0.06, p.color, 0, 0, 0.06 + (top - 0.06) / 2, { metal: 0.5, rough: 0.38, round: 0.012 });
    for (const s of [-1, 1]) box(g, 0.086, 0.3, 0.1, p.tones[0] === 'white' ? 0xc9d1d6 : 0x5b636a, 0, s * 0.45, top * 0.55, { ...DARK, round: 0 });
    if (p.leds) { const m = lamp(g, bar(1.4, 0.07, 0.1), 0, 0, h - 0.05); m.rotation.z = Math.PI / 2; } else if (p.tall < 40) for (let i = 0; i < 5; i++) box(g, 0.082, 0.18, 0.03, p.color, 0, -0.56 + i * 0.28, h + 0.01, { metal: 0.5, rough: 0.38, round: 0 });
  },
  ssd(g, p) {
    box(g, 0.89, 0.245, 0.02, 0x14181b, 0, 0, 0, plain); disc(g, 0.026, 0.022, 0xaeb8bf, 0.445, 0, 0, 12, SHINE); disc(g, 0.02, 0.026, 0x050607, 0.445, 0, 0, 10, plain); box(g, 0.04, 0.22, 0.024, 0xc9a54a, -0.43, 0, 0, { ...SHINE, round: 0 });
    if (p.sink) { box(g, 0.85, 0.27, 0.05, p.color ?? 0x3a4046, 0, 0, 0.035, DARK); for (let i = 0; i < 5; i++) box(g, 0.83, 0.022, 0.05, 0x59636b, 0, -0.1 + i * 0.05, 0.075, { ...DARK, round: 0 }); return; }
    for (const x of [-0.25, 0.04]) box(g, 0.22, 0.19, 0.02, 0x0f1315, x, 0, 0.02, plain); box(g, 0.5, 0.16, 0.004, p.color ?? (p.gb >= 1000 ? 0x2f6fb0 : 0xe9e4d8), -0.1, 0, 0.032, plain);
  },
  // A big drive on its side, in the cage that holds it.
  hdd(g, p) {
    box(g, 1.6, 0.2, 1.08, 0x23272b, 0, -0.02, 0, DARK); box(g, 1.56, 0.05, 1.04, 0xc3cbd0, 0, 0.1, 0, METAL); disc(g, 0.4, 0.02, 0xaeb8bf, -0.24, 0.13, 0, 32, METAL).rotation.x = 0; box(g, 0.62, 0.012, 0.8, 0xf4f1e8, 0.42, 0.13, 0, plain); box(g, 0.62, 0.014, 0.2, p.color, 0.42, 0.131, -0.2, plain);
    box(g, 0.9, 0.1, 0.01, p.color, 0.1, -0.01, 0.545, plain); for (const x of [-0.78, 0.78]) box(g, 0.04, 0.32, 1.1, 0x59636b, x, 0, 0, METAL);
  },
  screen(g, p) { const w = mm(p.wide); const h = mm(p.high); box(g, w, h, 0.07, p.color, 0, 0, 0, PLASTIC); box(g, w - 0.08, h - 0.08, 0.01, 0x0b0d0e, 0, 0, 0.036, { rough: 0.15, round: 0 }); },
  // A water loop from separate parts
  rad(g, p, id, slot, plan) { const s = slot || 'rad1'; radiator(g, p.rad, { white: p.white, at: RAD_AT[s], plan, o: plan.slots[s].at }); },
  pump(g, p) {
    const quiet = p.slip < 2;
    if (quiet) { disc(g, 0.367, 0.42, p.color, 0, -0.06, -0.02, 32, DARK).rotation.x = 0; disc(g, 0.375, 0.05, 0x2f6fb0, 0, -0.16, -0.02, 32, plain).rotation.x = 0; box(g, 0.8, 0.2, 0.76, 0x23272b, 0, 0.17, 0, DARK); box(g, 0.2, 0.3, 0.12, 0x23272b, 0.19, -0.02, 0.32, DARK); box(g, 0.72, 0.03, 0.7, 0x23272b, 0, -0.255, 0, DARK); } // a round can under a block with the ports in it, on a foot
    else { box(g, 0.8, 0.44, 0.76, p.color, 0, -0.03, 0, DARK); disc(g, 0.3, 0.08, 0xd9dfe3, 0, 0.22, 0, 24, SHINE).rotation.x = 0; box(g, 0.5, 0.1, 0.02, 0xf0b429, 0, 0.02, 0.385, plain); }
    for (const x of [-0.36, 0.36]) for (const z of [-0.3, 0.3]) box(g, 0.12, 0.05, 0.12, 0x15181b, x, -0.26, z, { rough: 0.95 }); // rubber feet, because it hums
  },
  tank(g, p) { glassTank(g, p.color, p.leds); },
  // In a case the fittings sit on the ports of the tank. By themselves they are a handful.
  fits(g, p, id, slot) { const at = slot ? [[0, 0.49, 0.36], [0.2, -0.75, 0.45]] : [[-0.3, 0, 0], [0, 0, 0], [0.3, 0, 0], [-0.15, 0.3, 0], [0.15, 0.3, 0], [0, 0.6, 0]]; for (const [x, y, z] of at) { disc(g, p.bore.includes('16') ? 0.125 : 0.11, 0.14, p.color, x, y, z, 16, SHINE); disc(g, 0.07, 0.24, 0xc9d1d6, x, y, z, 12, SHINE); } },
  // A roll of soft tube, or straight sticks of the hard kind, until they are joined up.
  tube(g, p) {
    const look = { transparent: true, opacity: 0.42, rough: 0.08 }; const r = p.thick ? 0.105 : 0.09; // as thick as when it is fitted
    if (p.hard) for (let i = 0; i < 4; i++) { const m = disc(g, r, 0.95, 0xeaf6fa, -0.33 + i * 0.22, 0, 0, 14, look); m.rotation.x = 0; m.rotation.z = 0.12; } else for (let i = 0; i < 4; i++) ring(g, 0.36 - (i % 2) * 0.1, r, 0xeaf6fa, 0, 0, -0.18 + i * 0.12, look);
  },
  gpu: drawCard, card: drawSmallCard, mouse: drawMouse, headset: drawHeadset,
  fan(g, p, id, slot) { const f = fan(g, 0.62, 0, 0, 0, { color: p.color, frame: p.frame, blades: p.blades, joined: p.ring, leds: p.leds, turned: slot === 'fan1' || slot === 'fan2' }); if (slot === 'fan3') f.rotation.x = Math.PI / 2; else if (slot) f.rotation.y = -Math.PI / 2; },
  strip(g, p, id, slot, plan) {
    const s = new THREE.Group(); g.add(s); if (slot === 'strip2') s.rotation.z = Math.PI / 2; const L = Math.min(mm(p.length), Math.max(...plan.slots[slot || 'strip1'].size) - (slot === 'strip3' ? 0.1 : 0));
    box(s, L, 0.05, 0.12, p.id === 'dots' ? 0xe9e4d8 : 0x15181b, 0, 0, -0.03, plain);
    if (p.leds > 12) lamp(s, bar(L - 0.05, 0.075, 0.05), 0, 0, 0.05); else for (let i = 0; i < p.leds; i++) lamp(s, bar(0.07, 0.07, 0.03), -L / 2 + (L * (i + 0.5)) / p.leds, 0, 0.045, true);
    box(s, 0.14, 0.09, 0.1, 0x15181b, -L / 2 - 0.05, 0, 0, plain);
  },
  hub(g) { box(g, 0.75, 0.42, 0.14, 0x1d2125, 0, 0, 0, DARK); for (let i = 0; i < 6; i++) { box(g, 0.08, 0.09, 0.03, 0xf0f1ef, -0.27 + i * 0.108, 0.1, 0.075, plain); } box(g, 0.4, 0.04, 0.01, 0x7ff0d0, -0.1, -0.09, 0.072, plain); },
  sleeve(g, p) { box(g, 0.04, 0.12, 0.44, 0xd9dfe3, 0, 0, 0, plain); for (let i = 0; i < 7; i++) for (const y of [-0.03, 0.03]) { const m = disc(g, 0.026, 0.16, p.color, 0, y, -0.18 + i * 0.06, 8, { rough: 0.9 }); m.rotation.set(0, 0, Math.PI / 2); } },
};

// Where the wall socket goes in: the back of a power supply, looking to -x. Drawn at full size and squeezed to fit.
function inlet(g, x, y, z) { box(g, 0.02, 0.27, 0.36, 0x15181b, x, y, z, plain); box(g, 0.02, 0.2, 0.28, 0x050607, x - 0.004, y, z, plain); for (const [a, b] of [[0, 0.04], [-0.08, -0.03], [0.08, -0.03]]) box(g, 0.02, 0.06, 0.022, 0xc9d1d6, x - 0.007, y + b, z + a, plain); }
function mainsFace(parent, x, y, z, h, d) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.set(1, h / 0.96, d / 1.67); parent.add(g);
  for (let i = 0; i < 5; i++) for (let k = 0; k < 8; k++) box(g, 0.012, 0.1, 0.07, 0x0b0d0e, 0, 0.29 - i * 0.145, 0.62 - k * 0.1, plain); // it blows out here
  inlet(g, 0, 0.17, -0.5); box(g, 0.02, 0.2, 0.26, 0x15181b, 0, -0.2, -0.5, plain); box(g, 0.03, 0.14, 0.2, 0xb3261e, -0.006, -0.2, -0.5, plain).rotation.z = 0.12; // the switch, on its side
}
// The face of a case, drawn at full size and squeezed to fit.
function drawFront(g, p, { front, midY, high }, deep, midZ) {
  const c = p.color; const look = caseLook(p);
  const f = new THREE.Group(); f.position.set(front - 2.55, midY, midZ); f.scale.set(1, high / 5.3, deep / 2.28); g.add(f);
  const face = (w, h, d, color, y, z, l, x = 2.6) => box(f, w, h, d, color, x, y, z, l);
  face(0.1, 5.3, 2.3, p.front === 'wood' ? 0x24211f : c, 0, 0, look);
  if (p.front === 'office') { face(0.06, 0.62, 1.9, 0xc9bfa6, 2.1, 0, look, 2.66); face(0.02, 0.05, 1.5, 0x57503f, 2.1, 0, plain, 2.7); face(0.06, 0.62, 1.9, 0xc9bfa6, 1.4, 0, look, 2.66); for (let i = 0; i < 7; i++) face(0.03, 0.08, 1.3, 0x57503f, -0.7 - i * 0.18, 0, plain, 2.66); }
  if (p.front === 'panel') { face(0.08, 5, 1.5, c, 0, 0.1, look, 2.69); for (const z of [-0.85, 1.0]) for (let i = 0; i < 16; i++) face(0.03, 0.16, 0.16, 0x0b0d0e, -2.2 + i * 0.29, z, plain, 2.655); }
  if (p.front === 'mesh') { face(0.05, 5, 2, new THREE.Color(c).multiplyScalar(0.55).getHex(), 0, 0, { rough: 0.7 }, 2.66); for (let y = -2.35; y <= 2.4; y += 0.19) for (let z = -0.85; z <= 0.9; z += 0.19) face(0.02, 0.11, 0.11, 0x0b0d0e, y, z, plain, 2.685); }
  if (p.front === 'padded') { for (const y of [-1.7, 0, 1.7]) face(0.14, 1.62, 2.1, new THREE.Color(c).multiplyScalar(0.8).getHex(), y, 0, { rough: 1, round: 0.07 }, 2.68); }
  if (p.front === 'wood') { face(0.1, 3.7, 2.2, 0xffffff, 0.7, 0, { tex: 'wood', tone: 0x8a5a38, tile: 3, rough: 0.5 }, 2.68); face(0.04, 0.05, 2.2, 0xc99a2e, -1.2, 0, SHINE, 2.68); for (let i = 0; i < 6; i++) face(0.03, 0.06, 1.8, 0x0b0d0e, -1.45 - i * 0.18, 0, plain, 2.66); }
  if (p.front === 'slats') { for (let i = 0; i < 17; i++) face(0.12, 0.17, 2.1, i % 2 ? new THREE.Color(c).multiplyScalar(0.7).getHex() : c, -2.4 + i * 0.3, 0, look, 2.68); face(0.03, 5, 0.05, 0xc99a2e, 0, -0.95, SHINE, 2.75); }
  if (p.front === 'dots') for (let i = 0; i < 3; i++) for (const [y, z] of [[[0, 0]], [[-0.45, -0.45], [0.45, 0.45]], [[-0.45, -0.45], [0, 0], [0.45, 0.45]]][i]) { const m = disc(f, 0.2, 0.05, 0xf4f6f7, 2.66, 1.75 - i * 1.75 + y, z, 24, plain); m.rotation.set(0, 0, Math.PI / 2); }
  if (p.front === 'dots') for (const y of [-0.88, 0.88]) face(0.03, 0.05, 2, 0xf4f6f7, y, 0, plain, 2.66);
  if (p.front === 'radio') { face(0.08, 5.1, 2.16, 0xffffff, 0, 0, { tex: 'wood', tone: 0x6b4226, tile: 3, rough: 0.45 }, 2.67); face(0.05, 2.6, 1.7, 0xcbb48a, -0.95, 0, { rough: 1 }, 2.71); for (let i = 0; i < 12; i++) face(0.03, 0.03, 1.66, 0x8a7349, -2.15 + i * 0.22, 0, plain, 2.735); face(0.04, 0.75, 1.7, 0xf2d79a, 1.1, 0, { rough: 0.4 }, 2.71); face(0.03, 0.62, 0.03, 0xb3261e, 1.1, 0.3, plain, 2.735); for (const z of [-0.55, 0.55]) disc(f, 0.24, 0.14, 0xc99a2e, 2.74, 1.95, z, 24, SHINE).rotation.set(0, 0, Math.PI / 2); }
  if (p.front === 'moon') { const pale = p.color === 0x1a1c22; disc(f, 0.78, 0.05, pale ? 0xd9c27a : 0xc3cbd0, 2.665, 1.2, 0, 48, pale ? SHINE : { rough: 0.5, metal: 0.3 }).rotation.set(0, 0, Math.PI / 2); disc(f, 0.7, 0.06, c, 2.67, 1.38, 0.26, 48, look).rotation.set(0, 0, Math.PI / 2); for (let i = 0; i < 9; i++) face(0.02, 0.05, 1.7 - i * 0.12, pale ? 0xd9c27a : 0x9aa4ab, -0.6 - i * 0.2, 0, plain, 2.655); }
  if (p.front === 'smoked') { box(f, 0.05, 5, 2.1, 0x2a3138, 2.69, 0, 0, { transparent: true, opacity: 0.82, rough: 0.06, metal: 0.4 }); for (const z of [-1.1, 1.1]) face(0.12, 5.2, 0.08, c, 0, z, look, 2.68); }
}
// What you plug in at the front: one small USB, two large ones, and sound. They stand just proud of the lid, one behind the other at `x`.
function ports(g, x, y, [small, first, second, sound]) {
  const slot = (z, w, d, tongue) => { box(g, w + 0.03, 0.02, d + 0.03, 0xaeb8bf, x, y, z, { ...SHINE, round: 0 }); box(g, w, 0.02, d, 0x0b0d0e, x, y + 0.004, z, plain); if (tongue) box(g, w - 0.03, 0.02, 0.02, tongue, x, y + 0.008, z + 0.01, plain); };
  slot(small, 0.1, 0.036); for (const z of [first, second]) slot(z, 0.145, 0.063, 0x2f6fb0);
  disc(g, 0.05, 0.02, 0xaeb8bf, x, y, sound, 16, SHINE).rotation.x = 0; disc(g, 0.032, 0.02, 0x0b0d0e, x, y + 0.004, sound, 12, plain).rotation.x = 0;
}
// The back wall, seen from outside and from inside: the ports of the board, a cover for every card slot, and a grille where the air goes out.
// All of it is flat, because cards and cables come right up to the inside. `faces` are the x of the two sides of the wall.
const COVER = 0.034; // the sheet over a power supply
const PORT_ROWS = [[8, 34], [40, 66], [72, 96], [104, 126], [132, 152]]; const PITCH = mm(20.32);
// An open case has a hole where the sockets of the board will be: those come with the board, see back.js. On a closed one they are painted on.
function drawBack(g, p, faces, slots, air, closed) {
  const small = sizeOf(p) === 'ITX'; const dark = { rough: 1, round: 0 };
  faces.forEach((x, inside) => {
    const out = inside ? 1 : -1; const plate = (h, w, y, z, color, look, lift = 0) => box(g, 0.02, h, w, color, x + out * lift * 0.004, y, z, look);
    plate(mm(159), mm(44.5), on(0, 78)[1], BOARD_Z + 0.24, inside || !closed ? 0x0b0d0e : 0xb6bfc5, inside || !closed ? dark : METAL);
    if (!inside && closed) for (const [i, [a, b]] of PORT_ROWS.slice(0, small ? 4 : 5).entries()) { const y = on(0, (a + b) / 2)[1]; const z = BOARD_Z + 0.2; if (i === 4 || (small && i === 3)) for (const [k, c] of [0x43d17c, 0x3f9bd8, 0xf08fb4].entries()) disc(g, 0.04, 0.02, c, x - 0.004, y + 0.08 - k * 0.09, z, 12, plain).rotation.set(0, 0, Math.PI / 2); else if (i === 1) plate(0.17, 0.15, y, z, 0x0b0d0e, plain, 1); else for (const s of [-1, 1]) { plate(0.08, 0.2, y + s * 0.07, z, 0x0b0d0e, plain, 1); plate(0.02, 0.15, y + s * 0.07, z, i ? 0xb3261e : 0x2f6fb0, plain, 2); } }
    for (const [y, z, h, w] of slots) { plate(h + 0.026, w + 0.026, y, z, 0x0b0d0e, dark); plate(h, w, y, z, 0x9aa4ab, METAL, 1); }
    if (air) { const [y, z, r] = air; const hole = disc(g, r, 0.02, 0x0b0d0e, x, y, z, 28, dark); hole.rotation.set(0, 0, Math.PI / 2); const wires = guard(g, r, 0x59636b); wires.position.set(x + out * 0.016, y, z); wires.rotation.y = (out * Math.PI) / 2; for (const a of [-1, 1]) for (const b of [-1, 1]) disc(g, 0.035, 0.02, 0xaeb8bf, x + out * 0.002, y + a * r * 0.94, z + b * r * 0.94, 8, SHINE).rotation.set(0, 0, Math.PI / 2); }
  });
}
// The slim ones: a wall with the board on it, and a sandwich goes on behind that wall.
function drawSlim(g, p, closed) {
  const L = layout(p); const { top, bottom, front, depth, back, wide, high, midX, midY, midZ, holes } = L; const deep = depth + 1.12 + back; const look = caseLook(p); const c = p.color;
  const steel = { rough: 0.6, metal: 0.4 }; const inner = new THREE.Color(c).multiplyScalar(0.62).getHex(); const gap = back ? 0.24 : 0;
  box(g, wide - gap, high, 0.05, inner, midX - gap / 2, midY, -1.12, steel);
  for (const [id, [x, y]] of Object.entries(holes)) for (const z of back ? [-1.09, -1.15] : [-1.09]) box(g, id === 'corner' ? 0.6 : 0.3, id === 'corner' ? 0.28 : 0.7, 0.015, 0x0b0d0e, x, y, z, { rough: 1, round: 0 });
  for (const y of [top + 0.02, bottom - 0.02]) box(g, wide + 0.06, 0.08, deep, c, midX, y, midZ, look);
  box(g, 0.07, high, deep, inner, -2.56, midY, midZ, steel);
  // Its card stands on edge, so its slots do too. The supply is at the front, and its inlet at the back.
  const at = L.slots.gpu.at; drawBack(g, p, [-2.595, -2.525], Array.from({ length: back ? 2 : 3 }, (_, i) => (back ? [at[1] - 0.58, at[2] + 0.02 - i * PITCH, mm(120), 0.2] : [at[1] + 0.58, at[2] - 0.02 + i * PITCH, mm(120), 0.2])), null, closed);
  for (const x of [-2.595, -2.525]) for (let i = 0; i < 9; i++) box(g, 0.02, 0.05, 0.28, 0x0b0d0e, x, 1.55 - i * 0.14, -0.16, plain); inlet(g, -2.6, 1.9, -0.17);
  for (let i = 0; -2 + i * 0.3 < front - 0.6; i++) box(g, 0.1, 0.02, deep * 0.55, 0x0b0d0e, -2 + i * 0.3, top + 0.06, midZ, plain);
  drawFront(g, p, L, deep, midZ);
  for (const x of [-2, front - 0.55]) box(g, 0.6, 0.16, deep * 0.85, 0x1c2125, x, bottom - 0.14, midZ, { rough: 0.9 });
  disc(g, 0.08, 0.05, 0xf4f6f7, front - 0.3, top + 0.08, midZ, 18).rotation.x = 0; ports(g, front - 0.3, top + 0.06, [0.2, -0.2, -0.36, 0.36].map((z) => midZ + z)); // power button
  if (closed) for (const z of back ? [depth - 0.03, -1.12 - back + 0.03] : [depth - 0.03]) box(g, wide, high, 0.05, c, midX, midY, z, look);
}
const caseLook = (p) => ({ rough: 0.45, metal: p.look > 1 ? 0.3 : 0.05 });
export function drawCase(g, p, closed) {
  if (p.shape) return drawSlim(g, p, closed);
  const { top, bottom, front, depth, wide, high, midX, midY, holes } = layout(p); const deep = depth + 1.12; const midZ = (depth - 1.12) / 2 - 0.02;
  const c = p.color; const look = caseLook(p); const steel = p.look === 1 ? METAL : { rough: 0.6, metal: 0.4 }; const inner = p.look === 1 ? 0x9aa4ab : new THREE.Color(c).multiplyScalar(0.62).getHex();
  box(g, wide, high, 0.06, inner, midX, midY, -1.12, steel);
  for (const [id, [x, y]] of Object.entries(holes)) if (id !== 'corner' || !p.plainBack) box(g, id === 'corner' ? 0.6 : 0.3, id === 'corner' ? 0.3 : 0.75, 0.02, 0x0b0d0e, x, y, -1.085, { rough: 1, round: 0.01 }); // cable holes
  for (const y of [top + 0.02, bottom - 0.02]) box(g, wide + 0.06, 0.1, deep + 0.02, c, midX, y, midZ, look);
  box(g, 0.08, high, deep - 0.02, inner, -2.55, midY, midZ, steel); 
  { // Seven card slots on a large case, four on a middle one, three on a small one, in line with the cards
    const size = sizeOf(p); const { gpu, psu } = layout(p, size, !!p.small).slots; const [n, above] = { ATX: [7, 1], mATX: [4, 0], ITX: [3, 0] }[size]; const first = gpu.at[1] + 0.02 + above * PITCH;
    drawBack(g, p, [-2.59, -2.51], Array.from({ length: n }, (_, i) => [first - i * PITCH, -0.24, 0.2, mm(120)]), size === 'ITX' ? [1.32, 0.16, 0.5] : [1.32, 0.24, 0.62], closed);
    box(g, 0.02, psu.size[1] - 0.06, psu.size[2] - 0.06, 0x3a4046, -2.59, psu.at[1], psu.at[2], { ...DARK, round: 0 }); mainsFace(g, -2.598, psu.at[1], psu.at[2], psu.size[1], psu.size[2]);
    if (size !== 'ITX' && p.look > 1) { // It is short, so that the big drive and a water loop still have the floor, and open where the player has to reach
      const y = psu.at[1] + psu.size[1] / 2 + COVER / 2 + 0.018; const m = finish(new THREE.Mesh(pierced(1.86, 2.02, COVER, [[-0.02, 0.08, 0.78]]), mat(inner, steel)), inner, steel); m.rotation.x = Math.PI / 2; m.position.set(-1.58, y, -0.08); g.add(m);
      for (const z of [-1.04, 0.9]) box(g, 0.045, y - bottom, 0.06, inner, -0.675, (y + bottom) / 2, z, { ...steel, round: 0 });
    }
  }
  for (let i = 0; -2 + i * 0.32 < front - 0.9; i++) box(g, 0.1, 0.02, 1.1, 0x0b0d0e, -2 + i * 0.32, top + 0.07, 0, plain); // vents on top, standing just proud of the lid
  drawFront(g, p, { front, midY, high }, deep, midZ);
  for (const x of [-2, front - 0.55]) box(g, 0.6, 0.16, 1.9, 0x1c2125, x, bottom - 0.14, 0, { rough: 0.9 });
  disc(g, 0.09, 0.05, 0xf4f6f7, front - 0.35, top + 0.08, 0.6, 18).rotation.x = 0; ports(g, front - 0.35, top + 0.07, [0.38, 0.2, 0.02, -0.16]); // power button
  if (p.handle) { for (const x of [-1.7, front - 0.95]) box(g, 0.12, 0.42, 0.3, c, x, top + 0.26, 0, look); box(g, front + 0.87, 0.12, 0.34, 0xe2683c, (front - 2.65) / 2, top + 0.5, 0, { rough: 0.8, round: 0.05 }); }
  if (closed) box(g, wide, high, 0.06, c, midX, midY, depth - 0.03, look);
}
// A sandwich opens on both sides at once.
export function drawPanel(whole, p) { drawSheet(whole, p); const { back, depth } = layout(p); if (back) { const g = new THREE.Group(); g.position.z = -(depth + 1.12 + back); g.rotation.y = Math.PI; whole.add(g); drawSheet(g, p); } }
function drawSheet(g, p) {
  const { wide, high } = layout(p);
  box(g, wide - 0.38, high - 0.35, 0.04, 0xbfe3ea, 0, 0, 0, { transparent: true, opacity: 0.1, rough: 0.05, depthWrite: false }).castShadow = false;
  // A black sheet that only adds light gives the glass its reflections back.
  const gloss = new THREE.Mesh(new THREE.PlaneGeometry(wide - 0.38, high - 0.35), new THREE.MeshStandardMaterial({ color: 0, roughness: 0.04, metalness: 0, envMapIntensity: 1.1, ...ADD_ONLY })); gloss.position.z = 0.025; g.add(gloss);
  const look = caseLook(p);
  for (const y of [high / 2 - 0.09, 0.09 - high / 2]) box(g, wide, 0.18, 0.08, p.color, 0, y, 0, look);
  for (const x of [wide / 2 - 0.1, 0.1 - wide / 2]) box(g, 0.2, high, 0.08, p.color, x, 0, 0, look);
}

// A finished part, ready to place. Radiators and light strips depend on the case they go in.
export function model(slot, id, at, plan = ANY, kb = null) {
  const p = PARTS[id];
  if (p?.type === 'keyboard') return keyboardModel(kb || p.kb);
  if (slot === 'case') return cast(`case ${id}`, (g) => drawCase(g, p));
  if (slot === 'shelf') return cast(`shelf ${id}`, (g) => { const L = layout(p); const c = new THREE.Group(); c.position.set(-L.midX, -2.65 - L.bottom, -L.midZ); g.add(c); drawCase(c, p, true); }); // small ones stand on their feet too
  if (slot === 'panel') return cast(`panel ${id}`, (g) => drawPanel(g, p));
  return cast(`${id} ${at || ''} ${['fan', 'strip', 'rad', 'fits', 'cpu'].includes(p.type) ? slot : ''} ${p.rad || p.type === 'strip' ? plan.key : p.type === 'psu' && plan.slim ? 'slim' : ''}`, (g) => (p.type === 'cooler' ? DRAW.cooler(g, p, id, at, plan) : DRAW[p.type](g, { ...p, id }, id, slot, plan, at)));
}
// One loose part, for the hands.
export function drawItem(g, id) { g.add(id === 'panel' ? model('panel', 'crate') : PARTS[id].type === 'case' ? model('shelf', id) : model(null, id, PARTS[id].rad ? 'top' : undefined)); }

// ---------- Cables and tubes ----------

const cardEnd = (pc) => { const p = PARTS[pc.parts.gpu?.id]; const { at, rot = [0, 0, 0] } = layoutOf(pc).slots.gpu; return p ? (p.shape === 'blower' ? V(mm(p.length) + 0.06, 0.03 - mm(p.thick) / 2, mm(p.high) * 0.72) : V(mm(p.length) * 0.62 + (p.water ? 0.5 : 0), -0.09, mm(p.high))).applyEuler(new THREE.Euler(...rot)).add(V(...at)) : V(0, 0, 0); };
const cooler = (pc) => PARTS[pc.parts.cooler?.id];
// What a power cable has to go round. A liquid cooler sprawls over the whole case, so only its pump, radiator and tank count.
const IN_THE_WAY = ['board', 'psu', 'gpu', 'card1', 'card2', 'hdd', 'pump', 'tank', 'rad1', 'rad2', 'screen', 'cooler', 'ram1', 'ram2', 'ssd', 'hub', 'fan1', 'fan2', 'fan3', 'strip1', 'strip2', 'strip3'];
function obstacles(pc, L) {
  return IN_THE_WAY.filter((s) => pc.parts[s]).flatMap((s) => {
    const { id, at } = pc.parts[s]; const p = PARTS[id]; const place = L.slots[s]; const [x, y, z] = place.at;
    const around = (cx, cy, cz, w, h, d) => ({ min: [cx - w / 2, cy - h / 2, cz - d / 2], max: [cx + w / 2, cy + h / 2, cz + d / 2] });
    if (p.rad && s === 'gpu') { const r = radiatorBox(p.rad, at, L); return [around(x + mm(p.length) / 2, y + 0.05 - mm(p.thick) / 2, z + mm(p.high) / 2, mm(p.length), mm(p.thick), mm(p.high)), around(r.x, r.y, r.z, ...r.size)]; } // its hoses pass in front of everything
    if (p.rad && s === 'cooler') { const r = radiatorBox(p.rad, at, L); return [around(x, y, z + mm(p.height) / 2, 0.94, 0.94, mm(p.height)), around(r.x, r.y, r.z, ...r.size), ...(p.loop ? [around(TANK.x, TANK.y - 0.2, TANK.z, 0.88, 1.8, 0.88)] : [])]; }
    const g = model(s, id, at, L); g.position.set(x, y, z); if (place.rot) g.rotation.set(...place.rot); g.updateMatrixWorld(true);
    const b = new THREE.Box3().setFromObject(g); if (s === 'psu' && !L.slim) b.max.y += 0.06; return [{ min: b.min.toArray(), max: b.max.toArray() }]; // with the cover over it
  });
}
// The way a power cable runs: the way it would like to go, led round the parts. Kept, because each is asked for several times.
const runs = new Map();
export function cablePath(pc, id) {
  if (id === 'fan') return wishedPath(pc, id);
  const key = [id, routeOf(pc, id), layoutOf(pc).key, ...['case', ...IN_THE_WAY].map((s) => `${pc.parts[s]?.id} ${pc.parts[s]?.at}`)].join();
  if (!runs.has(key)) {
    if (runs.size > 90) runs.clear();
    const L = layoutOf(pc); const room = { min: [-2.42, L.bottom + 0.12, -1.12 - L.back], max: [L.front - 0.08, L.top - 0.1, L.depth - 0.1] };
    runs.set(key, detour(wishedPath(pc, id).map((v) => v.toArray()), obstacles(pc, L), room).map((v) => V(...v)));
  }
  return runs.get(key);
}
function wishedPath(pc, id) {
  const L = layoutOf(pc); const [cx, cy] = L.slots.cooler.at;
  if (id !== 'fan' && L.slim) return slimPath(L, id, routeOf(pc, id), cardEnd(pc));
  if (id !== 'fan') {
    const card = cardEnd(pc); const from = routeOf(pc, id); const end = { main: V(...L.plugs.main, -0.72), cpu: V(-1.78, 1.9, -0.72), gpu: card }[id];
    const out = L.psuRight + 0.16; const floor = L.slots.psu.at[1]; const right = L.holes.upper[0] + 0.33; // just past the power supply, and past the holes
    const start = { main: V(out, floor + 0.1, 0.3), cpu: V(out, floor + 0.2, 0.42), gpu: V(out, floor, 0.55) }[id];
    const side = L.tiny ? [V(-2.1, L.psuTop + 0.12, 0.98), V(-2.3, 0.7, 0.85)] : [V(-2.2, L.psuTop + 0.42, -0.3), V(-2.38, 1.4, -0.35)]; // up the left, in front of the card when there is no room behind it
    const clear = Math.max(card.x, L.tiny ? L.holes.lower[0] : -9); const beam = L.top - 0.53; // under the top of the case, over the board
    // What a cable passes on its way to the plug, by where it comes from.
    const way = {
      main: { loose: [V(right, floor + 0.6, 0.45), V(right, 0.5, -0.1)], upper: [V((L.holes.upper[0] + end.x) / 2 + 0.11, 1.2, -0.75)], lower: [V(right, L.tiny ? -0.3 : -0.7, -0.5), V(right, 0.6, -0.35)], corner: [V(-1.2, beam, -0.5), V(end.x - 0.3, beam - 0.07, -0.35)] },
      cpu: { loose: side, corner: [V(-1.77, 2.12, -0.8)], upper: [V(L.holes.upper[0] - 0.12, 1.6, -0.55), V(Math.min(-0.6, L.holes.upper[0] - 0.5), beam - 0.04, -0.45)], lower: [V(L.holes.lower[0], L.psuTop - 0.1, 0.9), ...side].slice(L.tiny ? 0 : 1) },
      gpu: { loose: [V(clear + 0.6, floor + 0.4, 1.0), V(card.x + 0.35, card.y - 0.45, card.z + 0.4)], lower: L.tiny ? [V(clear + 0.4, -0.72, 0.4), V(card.x + 0.2, card.y - 0.4, card.z + 0.25)] : [V(card.x + 0.35, Math.max(-1.05, L.psuTop + 0.12), 0.2), V(card.x + 0.05, -0.65, card.z + 0.35)], upper: [V(Math.max(right, card.x + 0.3) + 0.05, 0.9, -0.2), V(Math.max(right - 0.2, card.x + 0.5), 0.2, card.z + 0.3)], corner: [V(-0.6, beam - 0.02, -0.2), V(Math.max(right - 0.05, card.x + 0.3), 1.4, 0.2), V(Math.max(right - 0.2, card.x + 0.5), 0.2, card.z + 0.3)] },
    }[id][from];
    return [from === 'loose' ? start : V(...L.holes[from], -1.05), ...way, end];
  }
  const at = pc.parts.cooler?.at;
  return [at ? V(cx + 0.33, cy + 0.35, -0.45) : V(cx + 0.43, cy + 0.5, 0), V(cx + 0.48, cy + 0.75, -0.4), V(cx + 0.37, cy + 0.86, -0.72)];
}
// In the slim cases the power supply stands next to the board. In a sandwich, the card's cable goes on through the wall, or round the end of it.
function slimPath(L, id, from, card) {
  const start = { main: V(0.18, 1.35, -0.5), cpu: V(0.18, 1.75, -0.45), gpu: V(0.5, 0.48, -0.55) }[id]; const end = { main: V(...L.plugs.main, -0.72), cpu: V(-1.78, 1.9, -0.72), gpu: card }[id];
  const hole = L.holes[from]; const far = L.back && id === 'gpu';
  if (far) return from === 'loose' ? [start, V(1.2, 0.34, -0.5), V(L.front - 0.1, 0.3, -0.8), V(L.front - 0.1, 0.3, -1.4), V(Math.min(1.2, card.x + 0.6), card.y - 0.16, card.z - 0.3), end] : [start, V(hole[0] + 0.25, hole[1], -0.75), V(...hole, -1.1), V(hole[0], hole[1] - 0.05, -1.4), V(card.x + 0.3, Math.min(card.y - 0.1, hole[1]), card.z - 0.25), end];
  const way = {
    main: { loose: [V(0, 1.4, -0.2), V(-0.35, 1.25, -0.35)], upper: [V(-0.4, 1.3, -0.75)], lower: [V(-0.28, 0.8, -0.6), V(-0.45, 1.05, -0.5)], corner: [V(-1.2, 2.1, -0.55), V(-0.72, 1.7, -0.42)] },
    cpu: { loose: [V(-0.2, 2.1, -0.2), V(-1.2, 2.15, -0.3)], upper: [V(-0.35, 1.85, -0.7), V(-0.95, 2.12, -0.5)], lower: [V(-0.28, 0.95, -0.45), V(-0.38, 1.95, -0.35), V(-1.1, 2.13, -0.4)], corner: [V(-1.77, 2.08, -0.85)] },
    gpu: { loose: [V(0.35, 0.25, -0.15), V(card.x + 0.35, card.y + 0.3, -0.25)], upper: [V(0, 1.05, -0.45), V(0.05, 0.4, -0.35), V(card.x + 0.3, card.y + 0.28, -0.45)], lower: [V(-0.12, 0.3, -0.7), V(card.x + 0.2, card.y + 0.22, -0.7)], corner: [V(-0.6, 2.1, -0.4), V(0.06, 1.75, -0.25), V(0.1, 1.2, -0.2), V(card.x + 0.35, card.y + 0.3, -0.35)] },
  }[id][from];
  return [hole ? V(...hole, -1.05) : start, ...way, end];
}
// The flat cable between a board and a card that hangs somewhere else. Where it has come loose, its end sticks out.
export function riser(parent, L, tight, color = 0x15181b) {
  const [x, y, z] = L.riser; const base = L.slots.gpu.at[1];
  const line = L.sandwich ? [[0.14, -1.0], [0.1, -1.16], [base - 0.05, -1.16], ...(tight ? [[base + 0.05, -1.2]] : [[y, -1.3], [y, z]])] : [...(tight ? [[0.12, -0.86], [0.04, -0.98]] : [[y, z], [y, -0.7], [-0.02, -1.03]]), [base - 0.05, -1.05], [base - 0.06, -0.99]];
  const g = new THREE.Group(); parent.add(g); const ends = [];
  for (let i = 1; i < line.length; i++) { const [a, b] = [line[i - 1], line[i]]; const dy = b[0] - a[0]; const dz = b[1] - a[1]; const m = box(g, 0.92, 0.025, Math.hypot(dy, dz) + 0.02, color, x, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, { rough: 0.75, round: 0 }); m.rotation.x = -Math.atan2(dy, dz); }
  if (!tight) ends.push(box(g, 1, 0.09, 0.16, 0x2f6fb0, x, y, z, { rough: 0.5 }));
  return ends[0];
}
const near = (v, dx, dy, dz) => V(v.x + dx, v.y + dy, v.z + dz);
// Hard tubes run straight and turn in short curves, as real bent ones do.
function bend(points, r = 0.44) { // a corner of 28 mm, as tight as 14 mm tube goes
  const path = new THREE.CurvePath(); let from = points[0];
  for (let i = 1; i < points.length; i++) {
    if (i === points.length - 1) { path.add(new THREE.LineCurve3(from, points[i])); break; }
    const a = points[i].clone().sub(points[i - 1]).normalize(); const b = points[i + 1].clone().sub(points[i]).normalize();
    const cut = Math.min(r, points[i].distanceTo(points[i - 1]) * 0.45, points[i].distanceTo(points[i + 1]) * 0.45);
    const p = points[i].clone().addScaledVector(a, -cut); const q = points[i].clone().addScaledVector(b, cut);
    path.add(new THREE.LineCurve3(from, p)); path.add(new THREE.QuadraticBezierCurve3(p, points[i], q)); from = q;
  }
  return path;
}
export function tubePath(pc, id) {
  const { blockIn, blockOut, pump, tank } = PORTS; const [radIn, radOut] = radiatorPorts(cooler(pc).rad, pc.parts.cooler.at);
  const g = PARTS[pc.parts.gpu?.id]; const wet = g?.water && [near(cardEnd(pc), -0.85, 0, 0.14), near(cardEnd(pc), -0.45, 0, 0.14)];
  const out = 0.92; const down = pc.parts.cooler.at !== 'top';
  const toRad = (from) => (down ? [from, V(from.x, from.y, out), V(1.75, from.y, out), V(1.75, radIn.y, out), V(1.75, radIn.y, radIn.z), radIn] : [from, V(from.x, from.y, out), V(radIn.x, from.y, out), V(radIn.x, radIn.y - 0.4, radIn.z), radIn]);
  if (id === 'tube1') return bend([pump, V(pump.x, pump.y, out), V(-1.95, pump.y, out), V(-1.95, 1, out), V(blockIn.x, 1, out), blockIn]);
  if (id === 'tube2') return bend(wet ? [blockOut, V(blockOut.x, 1, out + 0.1), V(wet[0].x, 1, out + 0.1), V(wet[0].x, wet[0].y, out + 0.1), wet[0]] : toRad(blockOut));
  if (id === 'tube4') return bend(toRad(wet[1]));
  return bend(down ? [radOut, V(1.5, radOut.y, radOut.z), V(1.5, tank.y + 0.35, tank.z), V(tank.x, tank.y + 0.35, tank.z), tank] : [radOut, V(radOut.x, tank.y + 0.35, radOut.z), V(tank.x, tank.y + 0.35, tank.z), tank]);
}
// A tube between two stops of a loop from separate parts. Soft tube takes its corners wide. A bad bend in hard tube is there for everybody to see.
export function joinPath(pc, from, to, grade, soft) {
  const off = soft ? 0 : Math.max(0, 70 - grade) / 70; const line = tubeLine(pc, from, to).map((v) => V(...v));
  line.forEach((v, i) => { if (i && i < line.length - 1) { v.x += off * 0.1 * (i % 2 ? 1 : -1); v.y += off * 0.09 * (i % 3 ? -1 : 1); } });
  return bend(line, soft ? 0.5 : 0.44);
}
export const TANK_AT = TANK;
export const LIQUID = { clear: 0xc4dfe8, cyan: 0x0688b4, red: 0xb01414, violet: 0x4f17b0, white: 0xe9ecea, pink: 0xdf6a98, murky: 0x55561f };
