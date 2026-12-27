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
import { keyboardModel } from './deskware.js';
import { texture, scaleUv, badgeShape } from './textures.js';
import { lampMaterial, ADD_ONLY } from './glow.js';
import { Surface, relief, EVEN } from './surfaces.js';
import { pieces, isCrafted } from './crafted.js';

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
    const shares = meshes.every((m) => m.geometry.index); // corners that faces share are worked out only once
    const shapes = meshes.map((m) => {
      const g = m.geometry.index && !shares ? m.geometry.toNonIndexed() : m.geometry.clone();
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

// Something from Blender, in the colour `coat`: see models/parts.blend.
const made = (parent, name, coat, x = 0, y = 0, z = 0, more) => { const g = new THREE.Group(); g.position.set(x, y, z); pieces(g, name, coat, more); parent.add(g); return g; };

const METAL = { metal: 0.85, rough: 0.36, tex: 'metal', tile: 1.6, bump: 0.15 };
const DARK = { metal: 0.6, rough: 0.42 };
const SHINE = { metal: 0.9, rough: 0.28 };

// ---------- Fans ----------

// A flat sheet, `deep` thick around z = 0, with round holes in it: [x, y, radius]. `soft` rounds its edges, `corner` its corners.
function pierced(w, h, deep, holes, soft = 0, corner = soft) {
  const ring = (x, y, r, from, to, n) => Array.from({ length: n + 1 }, (_, i) => { const a = from + ((to - from) * i) / n; return new THREE.Vector2(x + Math.cos(a) * r, y + Math.sin(a) * r); });
  const [a, b] = [w / 2 - soft, h / 2 - soft]; const c = Math.max(0.001, corner); const q = Math.PI / 2;
  const sheet = new THREE.Shape([[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([sx, sy], i) => ring(sx * (a - c), sy * (b - c), c, i * q, (i + 1) * q, 2)));
  for (const [x, y, r] of holes) sheet.holes.push(new THREE.Path(ring(x, y, r + soft, Math.PI * 2 + 0.07, 0.07, r > 0.2 ? 32 : 6).slice(1))); // turned a little: with corners in one line, three.js can leave a hole out
  return new THREE.ExtrudeGeometry(sheet, { depth: deep - soft * 2, bevelEnabled: soft > 0, bevelThickness: soft, bevelSize: soft, bevelSegments: 1, curveSegments: 1 }).translate(0, 0, soft - deep / 2);
}
// A square 120 mm fan facing +z. `r` is the radius of the opening. It moves air from its open side to its struts, or the other way when it is `turned`.
// Without a `hoop` it is only what turns, for a cover that has a hole of its own. `own` names a fan with blades of its own.
export function fan(parent, r, x, y, z, { color = 0x59636b, frame = 0x23272b, blades = 7, leds = 0, square = true, hoop = true, turned = false, wheel = false, deep = 0.26, own } = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); const size = [r / 0.62, r / 0.62, deep / 0.26]; // as it was modelled
  const add = (to, name, coat, more) => made(to, name, coat, 0, 0, 0, more).scale.set(...size);
  if (hoop) add(g, square ? 'fan frame' : 'fan hoop', frame);
  if (leds) { lamp(g, new THREE.TorusGeometry(r * 0.93, r * 0.045, 6, 48), 0, 0, deep * 0.42); if (leds > 30) lamp(g, new THREE.TorusGeometry(r * 0.36, r * 0.03, 6, 32), 0, 0, deep * 0.4); }
  const rotor = new THREE.Group(); rotor.name = 'rotor';
  if (wheel || !hoop) add(rotor, wheel ? 'wheel' : 'rotor card', color); else { add(rotor, `blades ${own || blades}`, color, { mirror: turned }); add(rotor, own ? `hub ${own}` : 'hub 7', color); }
  g.add(rotor); parent.add(g); return g;
}
// The wire guard over a fan, flat and facing +z.
const guard = (parent, r, color) => { const g = made(parent, 'guard', color); g.scale.set(r * 0.97, r * 0.97, 0.8); return g; };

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
// Everything on a board comes from Blender, measured from its top left corner. A kit has what they all share, such as slots and plugs, and each
// design has its own `metal`. Where things go is decided here, in millimetres.
const PLASTICS = { // how each design dresses itself
  moss: { slot: 0x2b62c4, slot2: 0x1c1f22, choke: 0xc8a033, clip: 0xe9e4d8, plug: 0xe9e4d8 }, slate: { slot: 0x15191d, choke: 0x6b7278 }, slatepro: { slot: 0x3a3a37, choke: 0x6b7278, steel: true },
  flint: { slot: 0x15191d, choke: 0x6b7278 }, basalt: { slot: 0xe9ecee, choke: 0xb8bfc4 }, basaltpro: { slot: 0x15191d, choke: 0x3a4046, steel: true }, veil: { slot: 0xe9ecee, choke: 0xb8bfc4 }, wallflower: { slot: 0xe9ecee, choke: 0xc9b98a }, anvil: { slot: 0x15191d, choke: 0x8a5a30, steel: true }, flagstone: { slot: 0x2f6fb0, slot2: 0x15191d, choke: 0x6b7278, steel: true }, pergola: { slot: 0x4c7d43, slot2: 0xe9e4d8, choke: 0x8a5a30 },
};
function drawKitBoard(g, p) {
  const L = layout(p); const [x, y] = L.slots.board.at; const b = made(g, `kit board ${p.mini}`, p.color, -L.slots.board.size[0] / 2, L.slots.board.size[1] / 2, 0.03);
  if (p.socket !== 'soldered') { const cpu = L.slots.cpu.at; const from = layout(null, 'ITX').slots.cpu.at; made(g, `socket ${p.socket} ITX`, 0x1b1f22, LEFT - x + cpu[0] - from[0], TOP - y + cpu[1] - from[1], 0.03); }
}
function drawBoard(g, p, name) {
  if (p.mini) return drawKitBoard(g, p);
  const id = p.art || name; const size = sizeOf(p); const { at } = layout(null, size).slots.board; const S = PLASTICS[id]; const pale = ['basalt', 'veil', 'wallflower'].includes(id); const tall = { ATX: 304.8, mATX: 244, ITX: 170 }[size]; const small = size === 'ITX'; const Z = BOARD_Z + 0.03;
  const b = new THREE.Group(); b.position.set(LEFT - at[0], TOP - at[1], Z - at[2]); g.add(b); const add = (what, color, x = 0, y = 0) => made(b, what, color, mm(x), -mm(y));
  made(b, `pcb ${size}`, 0, 0, 0, 0, { skin: { tex: 'board', tone: id, bump: 0.7 } });
  add(small ? 'io 4' : 'io 5'); add(`socket ${p.socket}${small ? ' ITX' : ''}`, pale ? 0xf0f1ef : 0x1b1f22); add(`metal ${id} ${size}`);
  // Memory: the player uses the second and the fourth
  for (const [i, x] of (small ? [134, 145.8] : [184, 194, 204, 214]).entries()) { add('dimm', i % 2 ? S.slot : S.slot2 || S.slot, x); add('dimm latches', S.clip || 0xc5ccd0, x); if (S.steel) add('dimm steel', 0, x); }
  const plug = S.plug || S.slot; if (!p.behind) add('plug 24', plug, small ? 157 : 232); for (const x of p.behind ? [] : small ? [52] : id === 'moss' ? [56] : [42, 62]) add('plug 8', plug, x);
  // Card slots, the first one with a metal frame on better boards
  for (const [i, [y, kind]] of (small ? [[165.5, 16]] : tall > 250 ? [[182, 16], [243, 16], [284, 1]] : [[182, 16], [222, 1]]).entries()) { add(`slot ${kind}`, S.slot, 0, y); if (!i && (small || !['moss', 'slate'].includes(id))) add('slot steel', 0, 0, y); }
  add('drive socket', 0, small ? 39 : 47, small ? 133 : 153); add('battery', 0, small ? 118 : 53, small ? 128 : 208);
  for (let i = 0; i < p.argb + p.rgb; i++) add('light plug', i < p.argb ? 0xf0f1ef : 0x15191d, (small ? 128 : 168) + i * 9, 3);
  if (small) return;
  add('stages', S.choke); if (!['veil', 'basaltpro', 'wallflower'].includes(id)) add('chips'); if (tall > 250) add('sound caps', id === 'moss' ? 0x1b1f22 : 0xc99a2e);
  if (!p.behind) for (let i = 0; i < 9; i++) add(i % 4 === 3 ? 'cage' : 'pins', i % 4 === 3 ? 0x2b62c4 : 0x15191d, 40 + i * 21, tall - 9);
  for (let i = 0; i < 3; i++) add('sata', i ? 0x15191d : S.slot, 228, 185 + i * 16);
  // What glows
  const glow = (geometry, x, y, z, turn = 0) => { const m = lamp(b, geometry, mm(x), -mm(y), mm(z)); m.rotation.z = turn; return m; };
  if (id === 'basalt') glow(bar(mm(2), mm(40), 0.02), 30, 48, 31);
  if (id === 'basaltpro') { for (const a of [-0.5, 0, 0.5]) glow(bar(0.02, 0.42, 0.012), 199 + Math.sin(a) * 21.6, 210 - Math.cos(a) * 21.6, 10.6, -a); glow(new THREE.CylinderGeometry(0.05, 0.05, 0.012, 20).rotateX(Math.PI / 2), 199, 210, 10.6); glow(bar(0.025, 1.1, 0.012), 20, 80, 34.6); } // a lighthouse
  if (id === 'anvil') glow(new THREE.TorusGeometry(0.17, 0.015, 6, 32), 204, 202, 10.6);
}

// ---------- Coolers ----------

function radiator(g, rad, { white = false, leds = 0, color, at, plan, o = plan.slots.cooler.at }) {
  const p = radiatorPlace(rad, at, plan); const L = radLength(rad); const W = rad === 280 ? 1.55 : 1.33; const c = white ? 0xeceeed : 0x1d2125;
  const r = new THREE.Group(); r.position.set(p.x - o[0], p.y - o[1], p.z - o[2]); r.rotation.z = p.turn; g.add(r);
  made(r, `radiator ${rad}`, c, 0, 0, 0, { skin: { tex: 'fins', tone: 0 } });
  const n = rad === 280 ? 2 : rad / 120;
  for (let i = 0; i < n; i++) { const f = fan(r, W * 0.465, (i - (n - 1) / 2) * W * 1.005, -0.29, 0, { color: color ?? (white ? 0xdfe4e6 : 0x3a4249), frame: white ? 0xf2f4f4 : 0x1d2125, leds, blades: 9, turned: at !== 'top' }); f.rotation.x = Math.PI / 2; } // at the front they draw air in
}
const collar = (g, v, color, plan) => { const o = plan.slots.cooler.at; return made(g, 'collar', color, v.x - o[0], v.y - o[1], v.z - o[2]); };
const sideFan = (g, x, z, r, look) => { const f = fan(g, r, x, 0, z, look); f.rotation.y = Math.PI / 2; return f; };

// The metal of every cooler comes from Blender. Its fans, lights and hoses are added here.
const COOLERS = {
  round(g, h) { fan(g, 0.44, 0, 0, h * 0.86, { square: false, color: 0x23272b, deep: 0.18 }); },
  flat(g, h) { fan(g, 0.48, 0, 0, h - 0.1, { color: 0x3a4249, deep: 0.18 }); },
  flower(g, h) { fan(g, 0.36, 0, 0, h * 0.72, { square: false, color: 0xeceeed, frame: 0xd9dfe3, deep: 0.16 }); },
  tower(g, h, p) {
    const look = p.pair ? { color: 0x9db0a4, frame: 0xf2f4f4, own: 'moth' } : { color: 0x59636b };
    const r = Math.min(0.61, (h - 0.16) / 2.15); const z = Math.min((h + 0.5) / 2, h - r * 1.075 + 0.03); sideFan(g, 0.34, z, r, look); if (p.pair) sideFan(g, -0.55, z, r, look); // never higher than the fins
    if (p.leds) { const m = lamp(g, bar(0.42, 0.3, 0.012), -0.1, 0, h + 0.006); m.material.alphaMap = texture('badge', '°C|#ffffff|#000000'); m.material.alphaTest = 0.4; }
  },
  dual(g, h, p) {
    const color = p.leds ? 0x3a4249 : p.level > 4 ? 0x3f7fc4 : 0x4a5157; const z = Math.min((h + 0.5) / 2, h - 0.64); for (const x of [-0.36, 0.42]) sideFan(g, x, z, 0.62, { color });
    if (p.leds) for (const x of [-0.75, 0.03]) lamp(g, bar(0.03, 1.1, 0.014), x, 0, h - 0.02);
  },
  low(g, h) { fan(g, 0.46, 0, 0, h - 0.075, { color: 0x7a5236, frame: 0xc9a77c, deep: 0.14, own: 'owl' }); },
  server(g, h) { fan(g, 0.24, 0.24, 0, h * 0.6, { square: false, hoop: false, wheel: true, color: 0x15181b, deep: 0.14 }); },
  geyser(g, h) { const z = Math.min((h + 0.5) / 2, h - 0.64); for (const x of [-0.8, 0.0, 0.42]) sideFan(g, x, z, 0.6, { color: 0x59636b, frame: 0x1d2125 }); },
  mini(g, h, p) { if (['Pit Pony', 'Footstool'].includes(p.only)) fan(g, 0.34, 0.1, 0, h * 0.6, { square: false, hoop: false, color: 0x59636b, deep: 0.16 }); else if (p.noise > 20) fan(g, 0.205, 0.16, 0, h * 0.55, { square: false, hoop: false, color: p.only === 'Pip' ? 0x3a4249 : 0xc3cbd0, deep: 0.12 }); },
  arch(g, h) { fan(g, 0.62, -0.03, 0, h - 0.13, { color: 0x4a5157 }); },
  aio(g, h, p, at, plan) {
    const c = p.white ? 0xf0f2f1 : 0x1d2125; const o = plan.slots.cooler.at;
    const body = made(g, 'pump head', c); body.name = 'body'; if (p.panel) { box(body, 0.92, 0.66, 0.05, 0x15181b, 0, 0, h + 0.05, { rough: 0.3, round: 0.03 }); panel(body, p.panel, 0, 0, h + 0.078, 0.84, 0.58, [0, 0, 0]); } lamp(body, new THREE.TorusGeometry(0.375, 0.022, 6, 6), 0, 0, h + 0.012); // six-sided, with a lit rim
    radiator(g, p.rad, { white: p.white, at, plan });
    const ends = radiatorPorts(p.rad, at, plan);
    ends.forEach((e, i) => {
      collar(g, e, c, plan); const s = V(0.42, 0.13 - i * 0.26, 0.3); const f = V(e.x - o[0], e.y - o[1], e.z - o[2]);
      const mid = at === 'top' ? [V(0.95, 0.12 - i * 0.3, 0.75), V(f.x - 0.1 + i * 0.12, 0.55, 1.0)] : [V(0.95, -0.1 - i * 0.28, 0.85), V((f.x + 0.9) / 2, (f.y - 0.6) / 2 - i * 0.12, 1.25)];
      const m = finish(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([s, ...mid, f]), 40, 0.062, 10), mat(p.white ? 0xe3e6e5 : 0x15181b, { rough: 0.9 })), p.white ? 0xe3e6e5 : 0x15181b, { rough: 0.9 }); g.add(m);
    });
  },
  block(g, h, p) { const body = made(g, `waterblock ${p.metal === 'aluminium' ? 'aluminium' : 'copper'}`, p.white ? 0xeceeed : 0x23272b); body.name = 'body'; if (p.leds) lamp(body, bar(0.7, 0.02, 0.02), 0, -0.36, 0.2); },
  loop(g, h, p, at, plan) {
    const o = plan.slots.cooler.at; COOLERS.block(g, h, p);
    radiator(g, p.rad, { at, plan });
    // Pump with a glass tank on top
    const tank = new THREE.Group(); tank.position.set(TANK.x - o[0], TANK.y - o[1], TANK.z - o[2]); g.add(tank); glassTank(tank, 0x23272b, true);
    for (const e of [...radiatorPorts(p.rad, at, plan), PORTS.pump]) collar(g, e, 0xc9d1d6, plan);
  },
};
function glassTank(tank, color, lit) {
  pieces(tank, 'tank', color);
  if (lit) lamp(tank, new THREE.TorusGeometry(0.34, 0.018, 6, 32), 0, -0.53, 0).rotation.x = Math.PI / 2;
}
const TANK = { x: 1.05, y: -1.72, z: 0.15 };
const PORTS = { blockIn: V(-1.2, 1.0, -0.35), blockOut: V(-0.86, 1.0, -0.35), pump: V(0.75, -2.55, 0.62), tank: V(1.05, -1.0, 0.15) };

// ---------- Graphics cards ----------

// The name of a card on the edge that faces the glass, starting at `x`. It glows on a card with lights, and is printed on the others. Returns where it ends.
function nameOn(g, p, x, y, z, h, { paper = 0x24282c, ink = 0xe9ecee, deep = 0.012 } = {}) {
  const w = h * badgeShape(p.name); const css = (c) => `#${c.toString(16).padStart(6, '0')}`; const at = x + w / 2;
  if (!p.leds) { box(g, w, h, deep, 0xffffff, at, y, z, { tex: 'badge', tone: [p.name, css(ink), css(paper)].join('|'), fit: true, round: 0, rough: 0.42, metal: 0.25 }); return x + w; }
  box(g, w, h, deep, p.shell ? 0x7a858c : 0x434b51, at, y, z, { rough: 0.42, metal: 0.25, round: 0 }); // a plate behind the letters, so that they can be read while they are off
  const m = lamp(g, bar(w, h, 0.006), at, y, z + deep / 2 + 0.004); m.material.alphaMap = texture('badge', `${p.name}|#ffffff|#000000`); m.material.alphaTest = 0.4; return x + w;
}
// The two hoses of a sealed cooler, and the radiator they go off to.
function hoses(g, p, L, H, T, plan, at) {
  const o = plan.slots.gpu.at; radiator(g, p.rad, { white: p.white, at, plan, o }); const black = p.white ? 0xe3e6e5 : 0x15181b;
  radiatorPorts(p.rad, at, plan).forEach((e, i) => {
    const f = V(e.x - o[0], e.y - o[1], e.z - o[2]); const s = V(L * 0.44 + i * 0.17, -T * 0.42, H - 0.02); const end = made(g, 'collar', 0xc9d1d6, f.x, f.y, f.z); if (at === 'top') end.rotation.x = Math.PI / 2; else end.rotation.y = Math.PI / 2;
    const lane = H + 0.27 - i * 0.05; const mid = at === 'top' ? [V(s.x, s.y + 0.02, lane), V(s.x + (f.x - s.x) * 0.55, s.y + 0.5, lane + 0.02), V(f.x - 0.12 + i * 0.1, f.y - 0.8, lane - 0.08), V(f.x, f.y - 0.25, f.z + 0.05)] : [V(s.x, s.y, lane), V(s.x + (f.x - s.x) * 0.5, (s.y + f.y) / 2 - i * 0.12, lane + 0.02), V(f.x - 0.55, f.y + 0.05, lane - 0.12), V(f.x - 0.22, f.y, f.z + 0.03)];
    g.add(finish(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([s, ...mid, f]), 44, 0.062, 10), mat(black, { rough: 0.95 })), black, { rough: 0.95 }));
  });
}
// A small screen that belongs to a part and always shows the same picture.
function panel(g, what, x, y, z, w, h, turn, up) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: texture('face', what) })); m.position.set(...(up === 'y' ? [x, z, y] : [x, y, z])); m.rotation.set(...turn); g.add(m); return m;
}
// The body of every card comes from Blender, with a round hole for each fan. What turns, glows or is printed is added here.
function drawCard(g, p, id, slot, plan = ANY, at = 'top') {
  const L = mm(p.length); const H = mm(p.high); const T = mm(p.thick); const pale = !!p.shell; const shell = p.shell ?? 0x24282c; const low = -T + 0.01; // where the cover ends
  pieces(g, `card ${id}`);
  const fans = (list, y, color = pale ? 0x8fa396 : 0x3a4249, wheel = false) => { for (const [x, r] of list) fan(g, r, x, y + 0.085, H / 2, { square: false, hoop: false, wheel, deep: 0.15, color }).rotation.x = Math.PI / 2; };
  const lit = (w, x, y, z = H + 0.012) => lamp(g, bar(w, 0.05, 0.016), x, y, z);
  const name = (y, z, h, more) => nameOn(g, p, 0.14, y, z, h, { paper: shell, ink: pale ? 0x3a4046 : 0xe9ecee, ...more });
  const stripe = (from, to, y, z) => { made(g, 'stripe', p.color, (from + to) / 2, y, z).scale.x = to - from; };
  if (p.shape === 'single') { fans([[L * 0.48, Math.min(0.5, H * 0.38)]], low); const z = H * 0.93; stripe(name(-T * 0.7, z + 0.002, 0.2) + 0.03, L * 0.88, -T * 0.7, z); }
  if (p.shape === 'dual' || p.shape === 'triple') {
    const n = p.shape === 'dual' ? 2 : 3; fans(Array.from({ length: n }, (_, i) => [(L * (i + 0.5)) / n, Math.min(0.55, L / n / 2 - 0.075, H * 0.42)]), low);
    stripe(name(-T * 0.71, H + 0.002, 0.22) + 0.08, L - 0.2, -T * 0.71, H + 0.005); if (p.leds) lit(L * 0.3, L * 0.3, -T * 0.3);
  }
  if (p.shape === 'still') { const z = H + 0.004; stripe(name(-T * 0.5, z, Math.min(0.2, T * 0.7)) + 0.05, L * 0.95, -T * 0.5, z); }
  if (p.shape === 'blower') { fans([[L - 0.55, 0.42]], -T + 0.03, 0x15181b, true); nameOn(g, p, 0.2, -T * 0.5, H + 0.004, Math.min(0.2, T * 0.72), { paper: 0xc3cbd0, ink: 0x1d2125 }); }
  if (p.shape === 'slim') { fans([0.27, 0.74].map((s) => [L * s, 0.62]), -T + 0.045, 0x3a4249); lit(L - 0.3 - name(-T * 0.62, H + 0.006, 0.22), L / 2 + 0.7, -T * 0.62); }
  if (p.panel) panel(g, p.panel, L * 0.5, H * 0.5, 0.082, 0.62, 0.42, [-Math.PI / 2, 0, 0], 'y');
  if (p.shape === 'flagship') { fans([0.5, 1.5, 2.5].map((i) => [(L * i) / 3, 0.55]), low, 0x3a4249); const from = name(-T * 0.77, H + 0.024, 0.26) + 0.12; lit(L * 0.82, L * 0.5, 0.02, H + 0.02); lit(L - 0.2 - from, (from + L - 0.2) / 2, -T * 0.77, H + 0.03); }
  if (p.shape === 'water') nameOn(g, p, 0.14, -0.13, H + 0.006, 0.15, { paper: pale ? 0xeceeed : 0x1b1f23, ink: pale ? 0x3a4046 : 0xe9ecee });
  if (p.shape === 'hybrid') { fans([[L * 0.79, Math.min(0.5, H * 0.36)]], -T * 0.89, 0x3a4249); name(-T * 0.71, H + 0.004, 0.16, { paper: 0x24282c, ink: 0xe9ecee }); if (p.leds) lit(L * 0.34, L * 0.3, -T * 0.5); hoses(g, p, L, H, T, plan, at); }
}

// A small card for a spare slot. Its parts hang down, as on every card in a tower, so the edge has to say what it is.
function drawSmallCard(g, p) { pieces(g, `card ${p.id}`); }
// What is plugged into the back of a card, outside the case: two rods for wireless, or the lead of the speakers. Returns the shapes, so they can be lit up.
export function drawLead(g, gives) { return pieces(g, gives === 'wifi' ? 'antennas' : 'speaker lead'); }

// ---------- The rest ----------

// The brick of a mini PC. On the table its lead goes to the back of the case, and in the hand it hangs down.
function drawBrick(g, id, plan) {
  pieces(g, `psu ${id}`); if (!plan?.mini) { pieces(g, 'brick lead'); return; }
  const [x, y, z] = plan.slots.psu.at; const jack = [-2.6 - x, plan.slots.board.at[1] + plan.slots.board.size[1] / 2 - mm(13) - y, plan.midZ - z]; const look = { rough: 0.75 };
  const line = new THREE.CatmullRomCurve3([[0.78, 0, 0], [0.95, -0.1, -0.12], [jack[0] - 0.42, 0.25, jack[2] + 0.2], [jack[0] - 0.34, jack[1] - 0.1, jack[2]], [jack[0] - 0.14, ...jack.slice(1)]].map((v) => V(...v)), false, 'centripetal');
  g.add(finish(new THREE.Mesh(new THREE.TubeGeometry(line, 40, 0.03, 8), mat(0x1c2125, look)), 0x1c2125, look)); disc(g, 0.05, 0.16, 0x1c2125, jack[0] - 0.09, jack[1], jack[2], 12, look).rotation.set(0, 0, Math.PI / 2);
}
export const DRAW = {
  psu(whole, p, id, slot, plan) {
    const own = !p.flat && !p.brick && isCrafted(`psu ${id}`);
    if (p.brick) return drawBrick(whole, id, plan);
    if (p.flat) { const all = new THREE.Group(); whole.add(all); if (plan?.slim) all.rotation.x = Math.PI; pieces(all, `psu ${id}`); fan(all, 0.185, 0.835, 0, 0.17, { square: false, hoop: false, deep: 0.08, color: 0x2c3136 }).rotation.y = Math.PI / 2; nameOn(all, p, -0.5, 0, 0.462, 0.13, { paper: 0x3a4046, ink: 0xf4f6f7 }); return; }
    const c = { bare: 0x9aa4ab, black: 0x23272b, white: 0xe9ecec, best: 0x1b1f23, copper: 0xa8653c, pink: 0xf0b3c8 }[p.grade]; const small = p.small ? ' small' : ''; const [h, d, r] = p.small ? [0.71, 1.39, 0.46] : [0.96, 1.67, 0.7];
    const all = new THREE.Group(); whole.add(all); if (plan?.slim) all.rotation.x = Math.PI; // lying on its side in a slim case, it turns its fan to you
    if (own) { pieces(all, `psu ${id}`); fan(all, id === 'sliver500' ? 0.2 : r, id === 'sliver500' ? 0.2 : 0, h / 2 - 0.115, 0, { square: false, hoop: false, deep: 0.15, color: 0x2c3136 }).rotation.x = -Math.PI / 2; nameOn(all, p, -0.46, id === 'sliver500' ? -0.02 : 0, (id === 'sliver500' ? 0.31 : d / 2) + 0.008, 0.12, { paper: 0x3a4046, ink: 0xf4f6f7 }); pieces(all, 'psu bundle black').forEach((m) => { m.scale.x = 0.616; }); return; }
    pieces(all, `psu ${{ white: 'hush', copper: 'hearth', pink: 'sorbet' }[p.grade] || 'brick'}${small}`, c); pieces(all, `psu mains${small}`);
    if (['bare', 'black'].includes(p.grade)) made(all, `psu bundle${p.grade === 'black' ? ' black' : ''}`, 0, p.small ? 0.007 : 0).scale.x = p.small ? 0.616 : 1; else pieces(all, `psu sockets${small}`); // one wide socket for the board and six narrow ones, or a bundle that cannot be unplugged
    if (!p.noise) pieces(all, 'psu fins', c); else {
    fan(all, r, 0, h / 2 - 0.115, 0, { square: false, hoop: false, deep: 0.15, color: 0x2c3136 }).rotation.x = -Math.PI / 2; const wires = guard(all, r + 0.03, p.grade === 'white' ? 0xc9d1d6 : 0x8b979f); wires.position.y = h / 2; wires.rotation.x = -Math.PI / 2; }
    const tall = p.small ? 0.13 : 0.19; const paper = { bare: 0xf4f1e8, white: 0x8fa396, copper: 0x2a2320, pink: 0xfff4f7 }[p.grade] ?? 0x3a4046; nameOn(all, p, -Math.min(1.5, tall * badgeShape(p.name)) / 2, p.small ? 0 : -0.05, d / 2 + 0.006, tall, { paper, ink: paper > 0x999999 ? 0x23272b : 0xf4f6f7 });
  },
  board: drawBoard,
  cpu(g, p, id, slot) { pieces(g, `cpu ${p.socket}`); if (slot && ['V2', 'K1'].includes(p.socket)) pieces(g, `cpu frame ${p.socket}`); }, // in its socket, a frame closes over the edge of the lid
  cooler(g, p, id, at, plan) { const c = new THREE.Group(); g.add(c); if (isCrafted(`cooler ${id}`)) pieces(c, `cooler ${id}`); COOLERS[p.shape]?.(c, mm(p.height) - (p.rad ? 0 : 0.06), p, at || 'top', plan); },
  ram(g, p) { pieces(g, `ram ${p.id}`); if (p.leds) lamp(g, bar(1.4, 0.07, 0.1), 0, 0, mm(p.tall) - 0.05).rotation.z = Math.PI / 2; },
  ssd(g, p) { pieces(g, isCrafted(`ssd ${p.id}`) ? `ssd ${p.id}` : p.sink ? 'ssd sink' : 'ssd', p.color ?? (p.sink ? 0x3a4046 : p.gb >= 1000 ? 0x2f6fb0 : 0xe9e4d8)); },
  hdd(g, p) { pieces(g, isCrafted(`hdd ${p.id}`) ? `hdd ${p.id}` : 'hdd', p.color); },
  screen(g, p) { pieces(g, `screen ${p.id}`).forEach((m) => { m.position.y -= p.drop || 0; }); },
  // A water loop from separate parts
  rad(g, p, id, slot, plan) { const s = slot || 'rad1'; radiator(g, p.rad, { white: p.white, at: RAD_AT[s], plan, o: plan.slots[s].at }); },
  pump(g, p) { pieces(g, `pump ${p.id}`); },
  tank(g, p) { glassTank(g, p.color, p.leds); },
  // In a case the fittings sit on the ports of the tank. By themselves they are a handful.
  fits(g, p, id, slot) { const at = slot ? [[0, 0.49, 0.36], [0.2, -0.75, 0.45]] : [[-0.3, 0, 0], [0, 0, 0], [0.3, 0, 0], [-0.15, 0.3, 0], [0.15, 0.3, 0], [0, 0.6, 0]]; for (const v of at) made(g, `fitting ${p.hard ? 'hard' : p.bore.includes('16') ? '16' : '13'}`, p.color, ...v); },
  tube(g, p) { pieces(g, `tube ${p.id}`); }, // until they are joined up
  gpu: drawCard, card: drawSmallCard, mouse(g, p) { pieces(g, `mouse ${p.id}`); }, headset(g, p) { pieces(g, 'headset stand'); pieces(g, `headset ${p.id}`); },
  fan(g, p, id, slot) { const f = fan(g, 0.62, 0, 0, 0, { color: p.color, frame: p.frame, own: p.id, leds: p.leds, deep: p.deep, turned: (slot === 'fan1' || slot === 'fan2') !== !!p.back }); if (slot === 'fan3') f.rotation.x = Math.PI / 2; else if (slot) f.rotation.y = -Math.PI / 2; },
  strip(g, p, id, slot, plan) {
    const s = new THREE.Group(); g.add(s); if (slot === 'strip2') s.rotation.z = Math.PI / 2; const L = Math.min(mm(p.length), Math.max(...plan.slots[slot || 'strip1'].size) - (slot === 'strip3' ? 0.1 : 0));
    made(s, 'strip', p.id === 'dots' ? 0xe9e4d8 : 0x15181b).scale.x = L; made(s, 'strip end', 0, -L / 2);
    if (p.leds > 12) lamp(s, bar(L - 0.05, 0.075, 0.05), 0, 0, 0.05); else for (let i = 0; i < p.leds; i++) lamp(s, bar(0.07, 0.07, 0.03), -L / 2 + (L * (i + 0.5)) / p.leds, 0, 0.045, true);
  },
  hub(g) { pieces(g, 'hub'); },
  monitor(g, p) { pieces(g, `gear ${p.id}`); if (p.kg > 2) { const f = new THREE.Group(); pieces(f, 'gear foot'); bake(f, true); f.name = 'keep'; f.userData.foot = true; g.add(f); } },
  ...Object.fromEntries(['arm', 'mic', 'amp', 'speakers', 'camera', 'gadget'].map((t) => [t, (g, p) => pieces(g, `gear ${p.id}`)])),
  beside(g, p) { pieces(g, `beside ${p.id}`); }, paste(g, p) { pieces(g, `paste ${p.id}`); }, half(g, p) { pieces(g, `half ${p.id}`); }, hen(g, p) { pieces(g, `hen ${p.id}`); },
  sleeve(g, p) { pieces(g, 'sleeve', p.color); },
};

// Where the wall socket goes in: the back of a power supply, looking to -x. Drawn at full size and squeezed to fit.
function inlet(g, x, y, z) { box(g, 0.02, 0.27, 0.36, 0x15181b, x, y, z, plain); box(g, 0.02, 0.2, 0.28, 0x050607, x - 0.004, y, z, plain); for (const [a, b] of [[0, 0.04], [-0.08, -0.03], [0.08, -0.03]]) box(g, 0.02, 0.06, 0.022, 0xc9d1d6, x - 0.007, y + b, z + a, plain); }
const mainsFace = (parent, x, y, z, h, d) => made(parent, 'mains', 0, x, y, z).scale.set(1, h / 0.96, d / 1.67);
// The outside of a case comes from Blender: a shell for its size, a front of its own, and a side for when it is closed. See models/cases.blend.
function drawOutside(g, p, closed) {
  const { top, bottom, front, depth, back = 0, midY, high } = layout(p); const size = isCrafted(`shell ${p.id}`) ? p.id : [top, bottom, front, depth, back].join(' ');
  pieces(g, `shell ${size}`, p.color); if (!p.bare) pieces(g, `front ${p.id}`, p.color);
  if (closed) { pieces(g, `side ${size}`, p.color); if (isCrafted(`${p.id} side`)) pieces(g, `${p.id} side`, p.color); }
  if (p.front === 'glass') box(g, 0.03, high - 0.14, depth + 1.12 - 0.2, 0xbfe3ea, front + 0.115, midY, (depth - 1.12) / 2, { transparent: true, opacity: 0.13, rough: 0.04, depthWrite: false }).castShadow = false;
  if (p.front === 'smoked') box(g, 0.03, high - 0.14, depth + 1.12 - 0.2, 0x2a3138, front + 0.115, midY, (depth - 1.12) / 2, { transparent: true, opacity: 0.72, rough: 0.06, metal: 0.4 });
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
  const L = layout(p); const { top, bottom, front, depth, back, wide, high, midX, midY, midZ, holes } = L; const deep = depth + 1.12 + back; const c = p.color;
  const steel = { rough: 0.6, metal: 0.4 }; const inner = new THREE.Color(c).multiplyScalar(0.62).getHex(); const gap = back ? 0.24 : 0;
  box(g, wide - gap, high, 0.05, inner, midX - gap / 2, midY, -1.12, steel);
  for (const [id, [x, y]] of Object.entries(holes)) for (const z of back ? [-1.09, -1.15] : [-1.09]) box(g, id === 'corner' ? 0.6 : 0.3, id === 'corner' ? 0.28 : 0.7, 0.015, 0x0b0d0e, x, y, z, { rough: 1, round: 0 });
  box(g, 0.07, high, deep, inner, -2.56, midY, midZ, steel);
  // Its card stands on edge, so its slots do too. The supply is at the front, and its inlet at the back.
  const at = L.slots.gpu.at; drawBack(g, p, [-2.595, -2.525], Array.from({ length: L.tray ? 0 : back ? 2 : 3 }, (_, i) => (back ? [at[1] - 0.58, at[2] + 0.02 - i * PITCH, mm(120), 0.2] : [at[1] + 0.58, at[2] - 0.02 + i * PITCH, mm(120), 0.2])), null, closed);
  if (!L.tray) for (const x of [-2.595, -2.525]) for (let i = 0; i < 9; i++) box(g, 0.02, 0.05, 0.28, 0x0b0d0e, x, 1.55 - i * 0.14, -0.16, plain); inlet(g, -2.6, ...(L.tray ? [2.15, -0.74] : [1.9, -0.17]));
  drawOutside(g, p, closed); ports(g, front - 0.3, top + 0.06, (L.tray ? [0.1, -0.03, -0.15, 0.22] : [0.2, -0.2, -0.36, 0.36]).map((z) => midZ + z));
}
const COAT = { rough: 0.5, metal: 0.2 }; // the paint of a case, as on the shells from Blender
export function drawCase(g, p, closed) {
  if (p.kit) { const { midX, midY, depth } = layout(p); pieces(g, `kit ${p.id}`, p.color); if (closed) { made(g, `lid ${p.id}`, p.color, midX, midY, depth); const { at, size } = layout(p).slots.board; box(g, 0.02, size[1] - 0.06, 0.494, 0xb6bfc5, -2.598, at[1], (depth - 1.12) / 2, METAL); } return; }
  if (p.shape) return drawSlim(g, p, closed);
  const { top, bottom, front, depth, wide, high, midX, midY, holes } = layout(p); const deep = depth + 1.12; const midZ = (depth - 1.12) / 2 - 0.02;
  const c = p.color; const steel = p.look === 1 ? METAL : { rough: 0.6, metal: 0.4 }; const inner = p.look === 1 ? 0x9aa4ab : new THREE.Color(c).multiplyScalar(0.62).getHex();
  box(g, wide, high, 0.06, inner, midX, midY, -1.12, steel);
  for (const [id, [x, y]] of Object.entries(holes)) if (id !== 'corner' || !p.plainBack) box(g, id === 'corner' ? 0.6 : 0.3, id === 'corner' ? 0.3 : 0.75, 0.02, 0x0b0d0e, x, y, -1.085, { rough: 1, round: 0.01 }); // cable holes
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
  drawOutside(g, p, closed); ports(g, front - 0.35, top + 0.07, [0.38, 0.2, 0.02, -0.16]);
}
// A sandwich opens on both sides at once.
export function drawPanel(whole, p) { if (p.kit) { pieces(whole, `lid ${p.id}`, p.color); return; } drawSheet(whole, p); const { back, depth } = layout(p); if (back) { const g = new THREE.Group(); g.position.z = -(depth + 1.12 + back); g.rotation.y = Math.PI; whole.add(g); drawSheet(g, p); } }
function drawSheet(g, p) {
  const { wide, high } = layout(p);
  box(g, wide - 0.38, high - 0.35, 0.04, 0xbfe3ea, 0, 0, 0, { transparent: true, opacity: 0.1, rough: 0.05, depthWrite: false }).castShadow = false;
  // A black sheet that only adds light gives the glass its reflections back.
  const gloss = new THREE.Mesh(new THREE.PlaneGeometry(wide - 0.38, high - 0.35), new THREE.MeshStandardMaterial({ color: 0, roughness: 0.04, metalness: 0, envMapIntensity: 1.1, ...ADD_ONLY })); gloss.position.z = 0.025; g.add(gloss);
  const look = COAT;
  for (const y of [high / 2 - 0.09, 0.09 - high / 2]) box(g, wide, 0.18, 0.08, p.color, 0, y, 0, look);
  for (const x of [wide / 2 - 0.1, 0.1 - wide / 2]) box(g, 0.2, high, 0.08, p.color, x, 0, 0, look);
}

// A finished part, ready to place. Radiators and light strips depend on the case they go in.
export function model(slot, id, at, plan = ANY, kb = null) {
  const p = PARTS[id];
  if (p?.type === 'keyboard') return keyboardModel(kb || p.kb);
  if (slot === 'case') return cast(`case ${id} ${at || ''}`, (g) => drawCase(g, { ...p, id, bare: at === 'open' })); // open: its front lies beside it
  if (slot === 'front') return cast(`front ${id}`, (g) => pieces(g, `front ${id}`, p.color));
  if (slot === 'shelf') return cast(`shelf ${id}`, (g) => { const L = layout(p); const c = new THREE.Group(); c.position.set(-L.midX, -2.65 - L.bottom, -L.midZ); g.add(c); drawCase(c, { ...p, id }, true); }); // small ones stand on their feet too
  if (slot === 'panel') return cast(`panel ${id}`, (g) => drawPanel(g, { ...p, id }));
  return cast(`${id} ${at || ''} ${['fan', 'strip', 'rad', 'fits', 'cpu'].includes(p.type) ? slot : ''} ${p.rad || p.type === 'strip' ? plan.key : p.type === 'psu' && plan.slim ? 'slim' : p.brick && plan.mini ? plan.key : ''}`, (g) => (p.type === 'cooler' ? DRAW.cooler(g, p, id, at, plan) : DRAW[p.type](g, { ...p, id }, id, slot, plan, at)));
}
// One loose part, for the hands.
export function drawItem(g, id) { g.add(id.startsWith('panel') ? model('panel', id.split(' ')[1] || 'crate') : PARTS[id].type === 'case' ? model('shelf', id) : model(null, id, PARTS[id].rad ? 'top' : undefined)); }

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
  const L = layoutOf(pc); const [cx, cy] = L.slots.cooler.at; const low = (list) => (L.tray ? list.map((v) => v.setZ(Math.min(v.z, L.depth - 0.16))) : list); // nothing may stand higher than the lid of a flat case
  if (id !== 'fan' && L.slim) return low(slimPath(L, id, routeOf(pc, id), cardEnd(pc)));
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
  if (L.mini) { const [x, y, z] = L.header; return [V(cx + (x - cx) * 0.55, cy + (y - cy) * 0.55, z + 0.24), V(cx + (x - cx) * 0.8, cy + (y - cy) * 0.75, z + 0.2), V(x, y, z)]; }
  const at = pc.parts.cooler?.at;
  return low([at ? V(cx + 0.33, cy + 0.35, -0.45) : V(cx + 0.43, cy + 0.5, 0), V(cx + 0.48, cy + 0.75, -0.4), V(cx + 0.37, cy + 0.86, -0.72)]);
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
