// The front of the shop, from both sides: glass from floor to ceiling, the shelf behind it, the stands, and the sign over it all.
// room.js leaves a hole in the wall between Z0 and Z1. Until somebody cleans up, the glass is papered over and boarded.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { box, disc, mat, finish, bake, drawItem } from './models.js';
import { pieces } from './crafted.js';
import { PARTS } from './parts.js';
import { texture } from './textures.js';
import { BOARDS, SPOTS } from './frontage.js';
import { free } from './pcview.js';

export const GLASS = { z0: -4.6, z1: 4.55, high: 13.2 }; // the hole in the wall, from the floor up
const OUT = 17.3; // the outside of the wall
const WOOD = { tex: 'wood', tone: 0xb98652, tile: 5, rough: 0.6 }; const STEEL = { metal: 0.8, rough: 0.32 };
const SHELF = 6.35; const spotZ = (i) => -3.75 + i * 1.5;

// ---------- Small things ----------
const DECOR = {
  spicerack(g) { pieces(g, 'spice rack'); [0.3, 0.62, 0.94].forEach((y, k) => { for (let i = 0; i < 5; i++) { const m = disc(g, 0.022, 0.02, 0xffffff, -0.32 + i * 0.16, y + 0.1, 0.29, 10, { emissive: [0x43d17c, 0xffb84d, 0x59cfff][(i + k) % 3], emissiveIntensity: 1.2 }); m.name = 'glow'; } }); },
  lido(g) { pieces(g, 'lido fan').forEach((m) => { m.position.y = 0; }); const r = new THREE.Group(); r.position.set(0, 0.86, 0.06); pieces(r, 'blades 9', 0xc9a77c); pieces(r, 'hub 7', 0x7a5236); r.scale.setScalar(0.86); g.add(r); },
  fern(g) { disc(g, 0.3, 0.46, 0xb5583c, 0, 0.23, 0, 18, { rough: 0.9 }).rotation.x = 0; for (let i = 0; i < 22; i++) { const a = i * 2.4; const l = box(g, 0.09, 0.75 + (i % 4) * 0.13, 0.02, i % 3 ? 0x4c7d43 : 0x6b9a4f, Math.cos(a) * 0.24, 0.78, Math.sin(a) * 0.24, { rough: 0.8 }); l.rotation.set(Math.sin(a) * 0.75, a, -Math.cos(a) * 0.75); } },
  robot(g) {
    const tin = { metal: 0.6, rough: 0.35 }; box(g, 0.56, 0.6, 0.38, 0xb8433a, 0, 0.72, 0, tin); box(g, 0.4, 0.34, 0.34, 0xc9d1d6, 0, 1.22, 0.03, tin); box(g, 0.3, 0.16, 0.03, 0xe9c14a, 0, 0.78, 0.2, tin); disc(g, 0.03, 0.2, 0xc9d1d6, 0, 1.48, 0.03, 8, tin).rotation.x = 0;
    for (const s of [-1, 1]) { const eye = disc(g, 0.055, 0.04, 0xffd36b, s * 0.095, 1.25, 0.21, 12, { emissive: 0xffb84d, emissiveIntensity: 0.9 }); eye.name = 'glow'; box(g, 0.13, 0.5, 0.15, 0x8b979f, s * 0.36, 0.72, 0.02, tin); box(g, 0.2, 0.42, 0.28, 0x5d757b, s * 0.15, 0.21, 0, tin); box(g, 0.24, 0.1, 0.4, 0xb8433a, s * 0.15, 0.05, 0.04, tin); } g.rotation.x = 0.06;
  },
  kettle(g) {
    box(g, 0.9, 0.08, 0.3, 0x23272b, 0, 0.04, 0, { rough: 0.5 }); for (const x of [-0.25, 0.25]) box(g, 0.02, 0.2, 0.02, 0x59636b, x, 0.16, 0, STEEL);
    const tube = (color, points, closed) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(([x, y]) => new THREE.Vector3(x, y, 0)), closed), 60, 0.026, 8, closed), new THREE.MeshStandardMaterial({ color: 0x111111, emissive: color, emissiveIntensity: 1.7 })); m.name = 'glow'; g.add(m); };
    tube(0xff6a3a, [[-0.4, 0.28], [0.4, 0.28], [0.36, 0.7], [0.2, 0.95], [-0.2, 0.95], [-0.36, 0.7]], true); tube(0xff6a3a, [[0.38, 0.55], [0.55, 0.66], [0.62, 0.85]]); tube(0x5fd0ff, [[-0.2, 1], [-0.16, 1.22], [0.16, 1.22], [0.2, 1]]); for (const x of [0.62, 0.74]) tube(0xfff0d0, [[x, 1], [x + 0.05, 1.1], [x - 0.03, 1.2], [x + 0.04, 1.32]]);
  },
  beige(g) {
    const old = { rough: 0.7 }; box(g, 1.15, 0.2, 0.62, 0xd2c4a0, 0, 0.1, 0.22, old).rotation.x = 0.08; for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) box(g, 0.085, 0.04, 0.08, r === 3 ? 0x8a6d4a : 0x5a4a38, -0.42 + i * 0.105, 0.225 - r * 0.008, 0.08 + r * 0.105, { round: 0.008 }); ['#d8432f', '#e6b84a', '#4f9e5a', '#3f7fc0'].forEach((c, i) => box(g, 0.03, 0.012, 0.2, new THREE.Color(c).getHex(), 0.44 + i * 0.032, 0.205, 0.24, { round: 0 }));
    box(g, 0.86, 0.72, 0.5, 0xd2c4a0, 0, 0.68, -0.3, old); const s = box(g, 0.6, 0.46, 0.03, 0x16301f, -0.06, 0.7, -0.04, { emissive: 0x2f8f4f, emissiveIntensity: 0.7, round: 0 }); s.name = 'glow'; for (const y of [0.6, 0.8]) disc(g, 0.035, 0.04, 0x5a4a38, 0.35, y, -0.04, 10, old);
  },
  film(g) { box(g, 0.98, 1.4, 0.06, 0x1d2023, 0, 0.72, 0, { rough: 0.5 }); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 1.28), new THREE.MeshStandardMaterial({ map: texture('film'), roughness: 0.8 })); m.position.set(0, 0.72, 0.034); g.add(m); box(g, 0.3, 0.7, 0.05, 0x1d2023, 0, 0.34, -0.2, { rough: 0.5 }).rotation.x = 0.42; g.rotation.x = -0.05; },
  lantern(g) { disc(g, 0.3, 0.05, 0x3a2a20, 0, 0.03, 0, 20, { rough: 0.6 }).rotation.x = 0; const b = new THREE.Mesh(new THREE.SphereGeometry(0.46, 24, 16), new THREE.MeshStandardMaterial({ color: 0xf6e3bd, emissive: 0xffa65a, emissiveIntensity: 0.75, roughness: 1 })); b.scale.y = 1.12; b.position.y = 0.6; b.name = 'glow'; g.add(b); for (let i = -3; i < 4; i++) { const r = Math.cos(i * 0.4) * 0.47; const ring = finish(new THREE.Mesh(new THREE.TorusGeometry(r, 0.008, 4, 32), mat(0x9a6a3a, {})), 0x9a6a3a, {}); ring.rotation.x = Math.PI / 2; ring.position.y = 0.6 + Math.sin(i * 0.4) * 0.52; g.add(ring); } },
};
// A part, large enough to know what it is and small enough for its place, facing the street.
function shown(what) {
  const g = new THREE.Group(); if (what.decor) { DECOR[what.decor](g); bake(g, true); } else {
    const { id } = what.item; const inner = new THREE.Group(); drawItem(inner, id); const { type } = PARTS[id];
    if (type === 'keyboard') inner.rotation.x = 1.05; if (type === 'mouse') inner.rotation.set(0.5, 0.5, 0); if (type === 'case') inner.rotation.y = -0.6; if (type === 'gpu') inner.rotation.x = -0.12;
    g.add(inner); const b = new THREE.Box3().setFromObject(inner); const s = b.getSize(new THREE.Vector3()); const k = Math.min(1.32 / s.x, 1.5 / s.y, 1.2 / s.z, 0.62); const mid = b.getCenter(new THREE.Vector3()); inner.scale.setScalar(k); inner.position.set(-mid.x * k, -b.min.y * k + 0.02, -mid.z * k);
    g.traverse((o) => { if (o.name === 'lamp') { o.material = new THREE.MeshStandardMaterial({ color: 0x101315, emissive: 0x59cfff, emissiveIntensity: 0.9, alphaMap: o.material.alphaMap, alphaTest: o.material.alphaTest }); o.name = 'glow'; } });
  }
  return g;
}

export function createShopfront(room, floor) {
  const at = (y) => floor + y; const group = (go) => { const g = new THREE.Group(); g.name = 'keep'; if (go) g.userData.go = go; room.add(g); return g; };
  const { z0, z1, high } = GLASS; const wide = z1 - z0; const midZ = (z0 + z1) / 2;
  // Everything that is painted has one colour, that of the sign, so it is one shape with one material.
  const paint = mat(0x6f7f78, { rough: 0.6 }); const pieces = []; const piece = (w, h, d, x, y, z) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, at(y), z); pieces.push(g); };
  piece(0.62, 0.4, wide, 17.12, 0.2, midZ); piece(0.5, 0.3, wide, 17.14, high - 0.15, midZ); piece(0.42, 0.18, wide, 17.14, 10.5, midZ); for (const z of [z0 + 0.1, z0 + wide / 3, z0 + (wide * 2) / 3, z1 - 0.1]) piece(0.42, high, 0.2, 17.14, high / 2, z);
  // Outside: the ends, the pillar next to the door, over the door, the blind side by the counter, and the long board the sign is on.
  for (const [a, b, y0, y1] of [[-5.9, z0, 0, high], [z1, 4.96, 0, high], [4.9, 5.17, 0, high], [9.83, 10.1, 0, high], [5.1, 9.9, 10.5, high], [10.04, 15.8, 0, high], [-5.9, 15.8, high, 15.9]]) piece(0.24, y1 - y0, b - a, OUT + 0.12, (y0 + y1) / 2, (a + b) / 2);
  for (const z of [-5.6, 4.75, 10.35, 15.5]) piece(0.2, 13, 0.5, OUT + 0.3, 6.5, z); for (const y of [3.4, 9.6]) piece(0.12, y > 5 ? 5 : 4.6, 3.9, OUT + 0.28, y > 5 ? 8.2 : 2.7, 12.9); piece(0.9, 0.3, 21.9, OUT + 0.4, 16, 4.95); piece(0.6, 0.22, 21.9, OUT + 0.3, 13.2, 4.95);
  const front = new THREE.Mesh(mergeGeometries(pieces), paint); front.name = 'keep'; front.castShadow = front.receiveShadow = true; room.add(front);

  const panes = group(); const pane = new THREE.Mesh(new THREE.PlaneGeometry(wide, high - 0.4), new THREE.MeshStandardMaterial({ color: 0xdfeef0, transparent: true, opacity: 0.07, roughness: 0.04, side: THREE.DoubleSide, depthWrite: false })); pane.rotation.y = Math.PI / 2; pane.position.set(17.18, at((high + 0.4) / 2), midZ); pane.raycast = () => {}; panes.add(pane);

  // As R. left it: last year's news on the glass, planks across it, and the dirt of all the years since.
  const old = group(); const news = new THREE.Mesh(new THREE.PlaneGeometry(wide, 7.6), new THREE.MeshStandardMaterial({ map: texture('newsprint'), roughness: 1, side: THREE.DoubleSide, transparent: true, alphaTest: 0.4 })); news.rotation.y = Math.PI / 2; news.position.set(17.1, at(4.2), midZ); old.add(news);
  const grime = new THREE.Mesh(new THREE.PlaneGeometry(wide, high - 0.4), new THREE.MeshStandardMaterial({ map: texture('grime'), transparent: true, opacity: 0.75, roughness: 1, side: THREE.DoubleSide, depthWrite: false })); grime.rotation.y = Math.PI / 2; grime.position.set(17.15, at((high + 0.4) / 2), midZ); grime.raycast = () => {}; old.add(grime);
  for (const [y, z, long, turn] of [[4.6, midZ, wide + 0.6, 0.05], [8.6, midZ + 0.2, wide + 0.5, -0.07], [6.6, midZ - 2.6, 5.4, 0.55]]) { const p = box(old, 0.12, 0.8, long, 0xffffff, OUT + 0.16, at(y), z, { ...WOOD, tone: 0x9a8262, rough: 0.95 }); p.rotation.x = turn; for (const s of [-1, 1]) disc(p, 0.05, 0.04, 0x59636b, 0.07, 0, s * (long / 2 - 0.35), 8, STEEL).rotation.set(0, 0, Math.PI / 2); }

  // Clean: a long shelf at the height of the eye, on three steel posts.
  const shelf = group(); box(shelf, 1.5, 0.1, wide - 0.3, 0xffffff, 15.85, at(SHELF), midZ, WOOD); for (const z of [z0 + 0.35, midZ, z1 - 0.35]) { disc(shelf, 0.05, 15.6, 0x59636b, 15.2, at(7.8), z, 10, STEEL).rotation.x = 0; box(shelf, 1.3, 0.06, 0.08, 0x59636b, 15.85, at(SHELF - 0.09), z, STEEL); }
  const spots = Array.from({ length: SPOTS }, (_, i) => { const g = group(`spot:${i}`); g.position.set(15.85, at(SHELF + 0.05), spotZ(i)); g.rotation.y = Math.PI / 2; const touch = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.7, 1.4), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); touch.position.y = 0.85; g.add(touch); const thing = new THREE.Group(); g.add(thing); return { g, thing, key: '' }; });

  // Two stands on a low platform, and lamps over the window. PCs are put on them in scene.js.
  const stands = new THREE.Group(); stands.name = 'keep'; stands.userData.go = 'window'; stands.position.set(15.25, 0, midZ); room.add(stands);
  box(stands, 2.9, 1.3, wide - 0.4, 0xffffff, 0, at(0.65), 0, { tex: 'wood', tone: 0x2f3437, tile: 5, rough: 0.6 }); box(stands, 3.05, 0.12, wide - 0.3, 0xffffff, 0, at(1.36), 0, WOOD); for (const z of [-2.25, 2.25]) disc(stands, 1.45, 0.12, 0x1c2125, 0, at(1.48), z, 40, { rough: 0.35, metal: 0.4 }).rotation.x = 0;
  const lamps = group(); const bulbs = []; const lit = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: 0xfff4dc, emissive: 0xffdca0, emissiveIntensity: 1 })); m.position.set(x, at(y), z); lamps.add(m); bulbs.push(m.material); };
  box(lamps, 0.5, 0.14, wide - 0.5, 0x2a2f33, 16.3, at(high - 0.4), midZ, STEEL); lit(0.3, 0.05, wide - 0.8, 16.3, high - 0.49, midZ);
  for (const z of [-3, 0.5, 4, 7.5]) { const arm = disc(lamps, 0.05, 1.3, 0x2a2f33, OUT + 0.85, at(16.35), z, 10, STEEL); arm.rotation.set(0, 0, Math.PI / 2 - 0.25); box(lamps, 0.42, 0.2, 1.1, 0x2a2f33, OUT + 1.45, at(16.2), z, STEEL); lit(0.3, 0.04, 0.95, OUT + 1.42, 16.08, z); }

  // The sign. Before anybody has a name for the shop, it is the one R. hung there.
  const board = group('shopsign'); const face = new THREE.Mesh(new THREE.PlaneGeometry(14.6, 2.1), new THREE.MeshStandardMaterial({ roughness: 0.6, emissive: 0xffffff, emissiveIntensity: 0 })); face.rotation.y = Math.PI / 2; face.position.set(OUT + 0.27, at(14.6), 2.4); board.add(face);
  for (const g of [old, shelf, stands, lamps]) bake(g);

  let was = ''; let owned = []; let sign = null; let dark = 0; let power = true;
  function light() {
    const on = owned.includes('window') && sign?.lit !== false && power; const k = on ? 1 : 0; for (const b of bulbs) b.emissiveIntensity = k * (0.5 + dark * 1.5); face.material.emissiveIntensity = k * (0.05 + dark * 0.62);
    for (const s of spots) s.thing.traverse((o) => { if (o.name === 'glow') { o.material.userData.full ??= o.material.emissiveIntensity; o.material.emissiveIntensity = power ? o.material.userData.full : 0.03; } });
  }
  return {
    stands, get solid() { return owned.includes('front'); },
    get targets() { return [board, ...(owned.includes('front') ? [shelf, ...spots.map((s) => s.g)] : [old]), ...(owned.includes('window') ? [stands] : [])]; },
    dress(fittings) { owned = fittings; const clean = owned.includes('front'); old.visible = !clean; shelf.visible = clean; for (const s of spots) s.g.visible = clean; stands.visible = lamps.visible = owned.includes('window'); was = ''; if (sign) this.set({ sign, spots: null }); light(); },
    // What stands on the shelf, and what the sign says. Says whether anything changed.
    set({ spots: list, sign: next }) {
      sign = next; const clean = owned.includes('front'); const now = JSON.stringify([list, next, clean]); if (now === was) return false; was = now;
      const map = texture('shopsign', clean ? JSON.stringify([next.name, next.board, next.ink, next.letters]) : ''); Object.assign(face.material, { map, emissiveMap: map, needsUpdate: true }); paint.color.set(clean ? BOARDS[next.board][1] : 0x74827a);
      if (list) spots.forEach((s, i) => { const what = list[i]; const key = what ? JSON.stringify([what.decor, what.item?.id, what.item?.kb]) : ''; if (key === s.key) return; s.key = key; free(s.thing); s.thing.clear(); if (what) s.thing.add(shown(what)); });
      light(); return true;
    },
    light(daylight, on) { dark = Math.min(1, Math.max(0, 1.15 - daylight * 1.2)); power = on; light(); },
  };
}
