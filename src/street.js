// The street outside, seen through the window and through the door. It never changes shape, so each side is melted down to three meshes:
// what the daylight falls on, what shines after dark, and the names of the shops. Its light and shade are worked out here, once, and painted
// into the corners, so it costs next to nothing to draw. room.js only tells it what colour the daylight is.
import * as THREE from 'three';
import { ADD_ONLY } from './glow.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { texture, SIGNS } from './textures.js';
import { dice } from './people.js';
import { saving } from './saving.js';

const LONG = 122; // how far the street runs each way
const KERB = 13; const ROAD = 38; const FRONT = 49; // from the wall of the shop to the road, across it, and to the houses over the way
const LOW = 0.5; // the road lies this much below the pavement
const STOREY = 12.5;
const WALLS = [0xb9694c, 0xd8c09a, 0x8fa3a0, 0xe3ddcf, 0xa9785a, 0x7f95a8, 0xc98f74, 0xb7bfa0];
const PAINT = [0x2f6b5c, 0x8a3f3a, 0x2f4a6b, 0xc08a2c, 0x5a4a6b, 0x3f4a4f];
const CARS = [0xb23a35, 0x3f6f8f, 0xd9d6cc, 0x4a5a4f, 0x2f3439, 0xd0a23c];
const LEAVES = [0x5d8a45, 0x6d9a4c, 0x4c7a45];

// Collects shapes, and paints each corner with its colour and how much light its side gets. `over` is the colour of the light: a lamp has no shady side.
function collect() {
  const parts = []; const c = new THREE.Color(); const n = new THREE.Vector3();
  function add(shape, color, { x = 0, y = 0, z = 0, turn = 0, lit = false, dim = 0, jitter = null } = {}) {
    const g = shape.index ? shape.toNonIndexed() : shape; if (turn) g.rotateY(turn); g.translate(x, y, z); g.computeVertexNormals(); const { position: p, normal } = g.attributes; const paint = new Float32Array(p.count * 3); c.set(color);
    let own = 1;
    for (let i = 0; i < p.count; i++) {
      n.fromBufferAttribute(normal, i); if (jitter && i % 3 === 0) own = 0.88 + jitter() * 0.24;
      const light = lit ? 1 : (0.74 + n.y * 0.24 + n.z * 0.07 + Math.abs(n.x) * 0.06) * (dim ? 1 - dim * Math.max(0, 1 - p.getY(i) / 7) : 1) * own;
      paint.set([c.r * light, c.g * light, c.b * light], i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(paint, 3)); g.deleteAttribute('normal'); g.deleteAttribute('uv'); parts.push(g);
  }
  const block = (w, h, d, color, x, y, z, more) => add(new THREE.BoxGeometry(w, h, d), color, { x, y, z, ...more });
  // A patch of light on the ground: bright in the middle and nothing at its edge.
  function pool(r, color, x, y, z) { const g = new THREE.CircleGeometry(r, 20).toNonIndexed(); g.rotateX(-Math.PI / 2); g.translate(x, y, z); c.set(color); const p = g.attributes.position; const paint = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const k = Math.max(0, 1 - Math.hypot(p.getX(i) - x, p.getZ(i) - z) / r); paint.set([c.r * k, c.g * k, c.b * k], i * 3); } g.setAttribute('color', new THREE.BufferAttribute(paint, 3)); g.deleteAttribute('normal'); g.deleteAttribute('uv'); parts.push(g); }
  return { add, block, pool, melt: () => mergeGeometries(parts) };
}

function house(solid, glow, signs, rnd, z, wide, sign) {
  const pick = (list) => list[Math.floor(rnd() * list.length)]; const storeys = 2 + Math.floor(rnd() * 3); const high = storeys * STOREY + 2; const wall = pick(WALLS); const paint = pick(PAINT); const plain = saving.on;
  solid.block(24, high, wide, wall, FRONT + 12, high / 2, z, { dim: 0.18 }); solid.block(25, 1.2, wide + 0.8, 0xe6e0d2, FRONT + 11.8, high + 0.4, z); solid.block(24.6, 0.7, wide + 0.3, 0xe6e0d2, FRONT + 11.8, STOREY - 0.2, z);
  if (rnd() < 0.6) solid.block(4, 6, 3, 0x8d6a58, FRONT + 9, high + 3.5, z + wide * 0.3);
  // The shop below: a painted front, a wide window, a door, and a blind over them.
  solid.block(0.8, STOREY - 1.2, wide - 2, paint, FRONT - 0.2, (STOREY - 1.2) / 2, z); const side = rnd() < 0.5 ? 1 : -1; const doorZ = z + side * (wide / 2 - 4.4); const glassW = wide - 11; const glassZ = z - side * 2.9;
  solid.block(0.3, 6.2, glassW, 0x50666c, FRONT - 0.7, 4.9, glassZ); solid.block(0.5, 0.35, glassW + 0.8, 0xe6e0d2, FRONT - 0.8, 1.7, glassZ); solid.block(0.3, 8.2, 4.2, 0x3a2f2a, FRONT - 0.7, 4.1, doorZ); solid.block(0.3, 4.4, 2.8, 0x5d757b, FRONT - 0.85, 5.4, doorZ);
  if (!plain) { for (let k = 1; k < 3; k++) solid.block(0.35, 6.2, 0.22, 0xe6e0d2, FRONT - 0.85, 4.9, glassZ + glassW * (k / 3 - 0.5)); const stripes = Math.round(glassW / 1.5); const second = pick([0xf0eadb, 0xe9d9b0]); for (let k = 0; k < stripes; k++) { const b = new THREE.BoxGeometry(3.2, 0.16, glassW / stripes); b.rotateZ(0.42); solid.add(b, k % 2 ? second : paint, { x: FRONT - 2, y: 8.7, z: glassZ + glassW * ((k + 0.5) / stripes - 0.5) }); } }
  glow.block(0.1, 5.8, glassW - 0.5, 0xc98a4a, FRONT - 0.95, 4.9, glassZ, { lit: true }); if (!plain) glow.pool(7, 0x6a4a26, FRONT - 4, 0.05, glassZ);
  const name = new THREE.PlaneGeometry(Math.min(glassW, 13), 1.7); name.rotateY(-Math.PI / 2); name.translate(FRONT - 0.66, 10.4, z); const { uv } = name.attributes; for (let i = 0; i < 4; i++) uv.setY(i, 1 - (sign + 1 - uv.getY(i)) / SIGNS.length); signs.push(name);
  // Windows above, and somebody home behind about half of them.
  const across = Math.max(2, Math.floor(wide / 8.5));
  for (let s = 1; s < storeys; s++) for (let k = 0; k < across; k++) {
    const wz = z + wide * ((k + 0.5) / across - 0.5); const y = s * STOREY + 6; solid.block(0.4, 7.2, 4.4, 0xe9e4d8, FRONT - 0.05, y, wz); solid.block(0.4, 6.4, 3.7, 0x566c74, FRONT - 0.2, y, wz); solid.block(1, 0.4, 5, 0xe6e0d2, FRONT - 0.4, y - 3.8, wz);
    if (!plain) { solid.block(0.3, 6.4, 0.2, 0xe9e4d8, FRONT - 0.35, y, wz); solid.block(0.3, 0.2, 3.7, 0xe9e4d8, FRONT - 0.35, y + 0.8, wz); if (rnd() < 0.3) { solid.block(1.1, 1, 4.2, 0x7a4a34, FRONT - 0.9, y - 3.1, wz); for (let f = 0; f < 4; f++) solid.add(new THREE.IcosahedronGeometry(0.75, 0), pick([0xc9566a, 0xe0a83a, 0x5d8a45, 0xd8d0e0]), { x: FRONT - 1, y: y - 2.4, z: wz - 1.5 + f }); } }
    if (rnd() < 0.5) glow.block(0.1, 6, 3.3, pick([0xc4823c, 0xd8a868, 0xa8703a, 0x8fa6b8]), FRONT - 0.42, y, wz, { lit: true });
  }
}

function tree(solid, rnd, x, z) {
  solid.block(4, 0.12, 4, 0x5b4a3a, x, 0.02, z); solid.add(new THREE.CylinderGeometry(0.35, 0.6, 12, 8), 0x6b5140, { x, y: 6, z });
  for (let k = 0; k < (saving.on ? 3 : 7); k++) { const a = k * 2.4 + rnd(); const far = k ? 2.6 : 0; solid.add(new THREE.IcosahedronGeometry(3 + rnd() * 1.6, saving.on ? 0 : 1), LEAVES[k % 3], { x: x + Math.cos(a) * far, y: 14.5 + (k ? (rnd() - 0.4) * 5 : 1.5), z: z + Math.sin(a) * far, jitter: rnd }); }
}
function lamp(solid, glow, x, z, over) {
  solid.add(new THREE.CylinderGeometry(0.2, 0.34, 20, 8), 0x2d3538, { x, y: 10, z }); solid.add(new THREE.CylinderGeometry(0.6, 0.7, 1.6, 8), 0x2d3538, { x, y: 0.8, z });
  solid.block(5, 0.3, 0.3, 0x2d3538, x + over * 2.3, 19.8, z); solid.block(2.6, 0.5, 1.1, 0x2d3538, x + over * 4.4, 19.6, z); glow.block(2.3, 0.2, 0.9, 0xfff0c8, x + over * 4.4, 19.25, z, { lit: true }); glow.pool(13, 0xa07a42, x + over * 4.4, x + over * 4.4 > KERB && x + over * 4.4 < ROAD ? 0.06 - LOW : 0.06, z);
}
// Seen from the side: how high the body is at each place along it. Its nose is at the front of the list.
const CAR = [[-10, 1.5], [-9.9, 3.6], [-5.6, 4.1], [-3.2, 6.7], [4, 6.8], [7.4, 4.4], [9.8, 4.1], [10, 1.5]];
function car(solid, glow, rnd, x, z, way) {
  const color = CARS[Math.floor(rnd() * CARS.length)]; const cut = (list, d, bevel) => { const s = new THREE.Shape(); list.forEach(([a, b], i) => (i ? s.lineTo(a, b) : s.moveTo(a, b))); const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: !!bevel, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 1, steps: 1 }); g.translate(0, 0, -d / 2); g.rotateY(-Math.PI / 2); return g; };
  const turn = way > 0 ? 0 : Math.PI; const at = { x, y: -LOW, z, turn };
  const put = (g, c, more) => solid.add(g, c, { ...at, ...more }); put(cut(CAR, 7, 0.35), color);
  put(cut([[-4.9, 4.3], [-3, 6.35], [0.2, 6.4], [0.2, 4.3]], 7.9), 0x33444b); put(cut([[0.7, 4.3], [0.7, 6.4], [3.8, 6.4], [6.3, 4.5]], 7.9), 0x33444b);
  for (const a of [-6.2, 6.2]) for (const s of [-1, 1]) { const w = new THREE.CylinderGeometry(1.45, 1.45, 0.9, 14); w.rotateZ(Math.PI / 2); w.translate(s * 3.6, 1.45, a); put(w, 0x202325); const hub = new THREE.CylinderGeometry(0.8, 0.8, 0.95, 10); hub.rotateZ(Math.PI / 2); hub.translate(s * 3.62, 1.45, a); put(hub, 0xaab2b6); }
  for (const s of [-1, 1]) { const f = new THREE.BoxGeometry(1.3, 0.7, 0.3); f.translate(s * 2.6, 3, -10.3); put(f, 0xf2eed8); const b = new THREE.BoxGeometry(1.3, 0.7, 0.3); b.translate(s * 2.6, 3.3, 10.3); put(b, 0xa3231f); }
  solid.block(8.6, 0.04, 21, 0x3c4043, x, 0.04 - LOW, z);
}

// The houses on our own side, which only somebody on the pavement sees. They are thin, because the rooms of the shop are right behind them, and
// there is none where the shop has its own front: only the storeys above it.
const OURS = [-5.9, 15.8]; const SHOP_HIGH = 15.95;
function row(solid, glow, signs, rnd) {
  const pick = (list) => list[Math.floor(rnd() * list.length)]; const plain = saving.on; const cream = 0xe6e0d2;
  const upstairs = (z, wide, from, to) => { const across = Math.max(2, Math.round(wide / 7.5)); for (let y = from; y < to - 6; y += STOREY) for (let k = 0; k < across; k++) { const wz = z + wide * ((k + 0.5) / across - 0.5); solid.block(0.3, 7.2, 4.4, 0xe9e4d8, 0.7, y, wz); solid.block(0.3, 6.4, 3.7, 0x566c74, 0.8, y, wz); solid.block(0.9, 0.4, 5, cream, 0.95, y - 3.8, wz); if (!plain) { solid.block(0.2, 6.4, 0.2, 0xe9e4d8, 0.95, y, wz); solid.block(0.2, 0.2, 3.7, 0xe9e4d8, 0.95, y + 0.8, wz); } if (rnd() < 0.55) glow.block(0.1, 6, 3.3, pick([0xc4823c, 0xd8a868, 0xa8703a]), 0.98, y, wz, { lit: true }); } };
  { const [z0, z1] = OURS; const z = (z0 + z1) / 2; const wide = z1 - z0; solid.block(0.6, 27, wide, 0xb9694c, 0.3, SHOP_HIGH + 13.5, z); solid.block(1.4, 1.1, wide + 0.6, cream, 0.7, SHOP_HIGH + 27, z); solid.block(1, 0.5, wide, cream, 0.5, SHOP_HIGH + 0.25, z); upstairs(z, wide, SHOP_HIGH + 6.6, SHOP_HIGH + 27); }
  for (const way of [-1, 1]) for (let z = way < 0 ? OURS[0] : OURS[1], n = 0; Math.abs(z) < 70; n++) {
    const wide = 18 + Math.floor(rnd() * 4) * 3; const mid = z + (way * wide) / 2; const high = (2 + Math.floor(rnd() * 3)) * STOREY + 2; const wall = pick(WALLS); const paint = pick(PAINT); const door = mid - way * (wide / 2 - 4); const glassW = wide - 10; const glass = mid + way * 2.6;
    solid.block(0.6, high, wide - 0.2, wall, 0.3, high / 2, mid); solid.block(1.4, 1.1, wide, cream, 0.7, high, mid); solid.block(0.3, STOREY - 1.2, wide - 1.6, paint, 0.7, (STOREY - 1.2) / 2, mid); solid.block(0.3, 6.6, glassW, 0x50666c, 0.85, 5, glass); solid.block(0.6, 0.35, glassW + 0.6, cream, 0.95, 1.6, glass); solid.block(0.3, 8.4, 4, 0x3a2f2a, 0.85, 4.2, door); solid.block(0.2, 4.2, 2.7, 0x5d757b, 1, 5.6, door);
    glow.block(0.1, 6.2, glassW - 0.4, 0xc98a4a, 1.02, 5, glass, { lit: true }); const sign = (n * 3 + (way > 0 ? 1 : 5)) % SIGNS.length; const name = new THREE.PlaneGeometry(Math.min(glassW, 12), 1.6); name.rotateY(Math.PI / 2); name.translate(0.9, 10.2, mid); const { uv } = name.attributes; for (let i = 0; i < 4; i++) uv.setY(i, 1 - (sign + 1 - uv.getY(i)) / SIGNS.length); signs.push(name);
    if (!plain) { const second = 0xf0eadb; const stripes = Math.round(glassW / 1.5); for (let k = 0; k < stripes; k++) { const b = new THREE.BoxGeometry(2.6, 0.14, glassW / stripes); b.rotateZ(-0.42); solid.add(b, k % 2 ? second : paint, { x: 2, y: 8.8, z: glass + glassW * ((k + 0.5) / stripes - 0.5) }); } }
    upstairs(mid, wide, STOREY + 6, high); z += way * wide;
  }
}

// One side: x runs from the wall of the shop to the far houses. `ours` is the side with the door.
function side(seed, gap, ours) {
  const rnd = dice(seed); const solid = collect(); const glow = collect(); const signs = []; const plain = saving.on;
  solid.block(KERB, 1, LONG * 2, 0xa9a59b, KERB / 2, -0.5, 0); solid.block(ROAD - KERB, 1, LONG * 2, 0x565b5e, (KERB + ROAD) / 2, -0.5 - LOW, 0); solid.block(FRONT - ROAD + 1, 1, LONG * 2, 0xa9a59b, (ROAD + FRONT + 1) / 2, -0.5, 0);
  for (const x of [KERB - 0.35, ROAD + 0.35]) solid.block(0.7, 0.62, LONG * 2, 0xc9c5ba, x, -0.27, 0);
  if (!plain) for (let z = -LONG; z < LONG; z += 6) for (const [x, w] of [[KERB / 2 - 0.3, KERB - 1.2], [(ROAD + FRONT) / 2 + 0.3, FRONT - ROAD - 1.6]]) solid.block(w, 0.03, 0.12, 0x8d897f, x, 0.01, z);
  for (let z = -LONG + 4; z < LONG; z += 11) if (Math.abs(z - gap) > 9) solid.block(0.5, 0.03, 5.5, 0xd9d6ca, (KERB + ROAD) / 2, 0.02 - LOW, z);
  for (let x = KERB + 2; x < ROAD - 1; x += 3.4) solid.block(1.7, 0.03, 8, 0xe4e1d6, x, 0.02 - LOW, gap); // a crossing, right in front of the shop
  let sign = Math.floor(rnd() * SIGNS.length); for (let z = -LONG; z < LONG;) { const wide = 24 + Math.floor(rnd() * 5) * 3; house(solid, glow, signs, rnd, z + wide / 2, wide - 0.3, sign++ % SIGNS.length); z += wide; }
  for (const z of [-LONG - 6, LONG + 14]) solid.block(FRONT + 24, 34, 12, 0x9aa3a0, FRONT / 2 + 6, 17, z); // a house closes each end
  for (let z = -LONG + 12, k = 0; z < LONG; z += 23, k++) { if (Math.abs(z - gap) > 9) lamp(solid, glow, k % 2 ? KERB - 1.6 : ROAD + 1.6, z, k % 2 ? 1 : -1); tree(solid, rnd, ROAD + 4.2, z + 11); }
  for (let z = -LONG + 16; z < LONG - 12; z += 25) { if (rnd() < 0.72 && Math.abs(z - gap) > 17) car(solid, glow, rnd, ROAD - 4.6, z, 1); if (rnd() < 0.55 && Math.abs(z - gap) > 24) car(solid, glow, rnd, KERB + 4.6, z + 9, -1); }
  if (ours) row(solid, glow, signs, rnd);
  // A bench, a bin and a letterbox over the way, where they can be seen from the counter.
  const bx = FRONT - 3.4; const bz = gap + 9; for (const [y, d] of [[2.1, 0], [3.3, 0.9], [4, 1]]) solid.block(d ? 0.25 : 2, d ? 0.6 : 0.25, 8, 0x8a5f3d, bx + d, y, bz); for (const s of [-3.2, 3.2]) solid.block(1.8, 2.1, 0.3, 0x2d3538, bx, 1.05, bz + s);
  solid.add(new THREE.CylinderGeometry(0.95, 0.8, 3.6, 12), 0x3f5a4c, { x: bx, y: 1.8, z: bz + 7 }); solid.add(new THREE.CylinderGeometry(1.15, 1.15, 5.6, 14), 0xb8322c, { x: ROAD + 2.2, y: 2.8, z: gap - 12 }); solid.add(new THREE.SphereGeometry(1.25, 14, 6, 0, 7, 0, 1.6), 0xb8322c, { x: ROAD + 2.2, y: 5.5, z: gap - 12 });
  return { solid: solid.melt(), glow: glow.melt(), signs: mergeGeometries(signs) };
}

export function createStreet(scene, { floor, wall, window: atWindow, door: atDoor }) {
  const haze = { value: new THREE.Color() };
  // Whatever is far away takes on the colour of the sky.
  const hazy = (m) => { m.onBeforeCompile = (s) => { s.uniforms.haze = haze; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vFar;').replace('#include <project_vertex>', '#include <project_vertex>\nvFar = - mvPosition.z;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFar; uniform vec3 haze;').replace('#include <opaque_fragment>', 'outgoingLight = mix( outgoingLight, haze, smoothstep( 60.0, 150.0, vFar ) * 0.8 );\n#include <opaque_fragment>'); }; m.customProgramCacheKey = () => 'street'; return m; };
  const day = hazy(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false })); const names = hazy(new THREE.MeshBasicMaterial({ map: texture('shopnames'), transparent: true, toneMapped: false }));
  const night = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, ...ADD_ONLY }); const group = new THREE.Group(); group.name = 'keep'; scene.add(group);
  for (const [seed, way, gap] of [['the window', -1, atWindow], ['the door', 1, atDoor]]) {
    const { solid, glow, signs } = side(seed, gap, way > 0); const g = new THREE.Group(); g.position.set(way * (wall + 0.3), floor - 0.03, 0); if (way < 0) { g.rotation.y = Math.PI; g.position.z = 2 * gap; } group.add(g);
    for (const [shape, material] of [[solid, day], [glow, night], [signs, names]]) { const m = new THREE.Mesh(shape, material); m.raycast = () => {}; g.add(m); }
  }
  // The sky is a dome, paler towards the ground, with a few clouds.
  const dome = new THREE.SphereGeometry(138, 32, 16); const paint = new Float32Array(dome.attributes.position.count * 3); for (let i = 0; i < paint.length / 3; i++) { const k = Math.min(1, Math.max(0, dome.attributes.position.getY(i) / 95)); paint.set([1.06 - k * 0.34, 1.04 - k * 0.2, 1.02 - k * 0.04], i * 3); } dome.setAttribute('color', new THREE.BufferAttribute(paint, 3));
  const sky = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: THREE.BackSide, depthWrite: false }); const air = new THREE.Mesh(dome, sky); air.renderOrder = -2;
  const cloud = new THREE.MeshBasicMaterial({ map: texture('clouds'), transparent: true, toneMapped: false, side: THREE.BackSide, depthWrite: false }); const clouds = new THREE.Mesh(new THREE.SphereGeometry(136, 32, 12, 0, Math.PI * 2, 0.55, 0.95), cloud); clouds.renderOrder = -1; clouds.visible = !saving.on;
  for (const m of [air, clouds]) { m.raycast = () => {}; m.frustumCulled = false; group.add(m); }
  const white = new THREE.Color(1, 1, 1);
  return {
    // `light` is how bright the day is, `sun` the colour of the sun, `over` the colour of the sky, and `level` what the glow pass leaves of it all.
    set({ light, sun, over, wet, level }) {
      sky.color.copy(over); haze.value.copy(over); day.color.copy(white).lerp(sun, wet ? 0.05 : 0.3).lerp(over.clone().multiplyScalar(1 / level), 0.15).multiplyScalar((0.09 + light * 0.95) * level); names.color.copy(day.color);
      night.color.setScalar(Math.min(1, Math.max(0, 1.15 - light * 1.9)) * level); cloud.color.copy(white).lerp(sun, 0.4).multiplyScalar((0.06 + light) * level); cloud.opacity = wet ? 0 : 0.85;
    },
  };
}
