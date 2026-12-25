// The workshop: walls, furniture, the view outside, the wall clock and all the lights.
import * as THREE from 'three';
import { box, disc, mat, bake } from './models.js';
import { texture } from './textures.js';
import { FITTINGS } from './fittings.js';
import { REACH, SOFT } from './effects.js';
import { free } from './pcview.js';
import { keyboardModel } from './deskware.js';
import { saving } from './saving.js';

export const FLOOR = -6.2;
const WOOD = { tex: 'wood', tone: 0xb98652, tile: 5, rough: 0.6 };
const DARK = { tex: 'wood', tone: 0x6b4a33, tile: 5, rough: 0.7 };
const WALL = { tex: 'plaster', tile: 7, rough: 0.95, bump: 0.8, round: 0 };
const TRIM = { rough: 0.55 };

// The sky and the sun through the day: hour, sky colour, sun colour, sun strength, general light.
const DAY = [
  [5, 0x0c1424, 0x334466, 0, 0.12], [6.5, 0x6a5a78, 0xff9a66, 0.5, 0.35], [8, 0xf3c9a0, 0xffd0a0, 3, 0.75], [10, 0xa9d6ee, 0xfff0d8, 5, 1],
  [14.5, 0x93cbec, 0xfff4e2, 5, 1], [16.5, 0xd9cfae, 0xffd79a, 4.2, 0.92], [18, 0xf08a4c, 0xff8f4a, 2.4, 0.7], [19, 0x8a4a62, 0xff6a3a, 0.5, 0.35], [20.5, 0x101a30, 0x334466, 0, 0.12], [24, 0x0a1020, 0x334466, 0, 0.1],
];

export function createRoom(scene) {
  const room = new THREE.Group();
  scene.add(room);
  const WIN = { y0: -1.6, y1: 6.2, z0: 1.8, z1: 10.2 };
  box(room, 36, 0.2, 21, 0xffffff, 0, 9.5, 5, { tex: 'plaster', tone: 0xe4ded0, tile: 8, rough: 1, round: 0 }); // ceiling
  // Walls, floor and lampshades are drawn again whenever the player changes them.
  const looks = new THREE.Group(); scene.add(looks);
  function drawLooks({ paint, floor, lamps, owned }) {
    free(looks); looks.clear();
    const wall = (w, h, d, x, y, z) => box(looks, w, h, d, 0xffffff, x, y, z, { ...WALL, tone: FITTINGS[paint].tone });
    const { tex, tile, rough } = FITTINGS[floor];
    box(looks, 36, 0.2, 21, 0xffffff, 0, FLOOR - 0.1, 5, { tex, tile, rough, bump: floor === 'boards' ? 1.4 : 0.5, round: 0 });
    wall(36, 16, 0.3, 0, 1.6, -5.15);
    wall(0.3, 16, 21, 17.15, 1.6, 5);
    if (!owned.includes('annex')) wall(36, 16, 0.3, 0, 1.6, 15.15); else {
      // An archway through the back wall, and the empty shop behind it.
      wall(7, 16, 0.3, -14.5, 1.6, 15.15); wall(24, 16, 0.3, 6, 1.6, 15.15); wall(5, 5.4, 0.3, -8.5, 6.9, 15.15);
      box(looks, 18.7, 0.2, 9.9, 0xffffff, -6, FLOOR - 0.1, 20.2, { tex, tile, rough, bump: floor === 'boards' ? 1.4 : 0.5, round: 0 });
      wall(0.3, 16, 9.8, -15.2, 1.6, 20.1); wall(0.3, 16, 9.8, 3.2, 1.6, 20.1); wall(18.7, 16, 0.3, -6, 1.6, 24.95);
      box(looks, 18.7, 0.2, 9.8, 0xffffff, -6, 9.5, 20.1, { tex: 'plaster', tone: 0xe4ded0, tile: 8, rough: 1, round: 0 });
    }
    // The window wall is built round a real hole, so sunlight falls through it on to the floor.
    wall(0.3, WIN.y0 - FLOOR + 0.2, 21, -17.15, (WIN.y0 + FLOOR) / 2, 5);
    wall(0.3, 9.6 - WIN.y1, 21, -17.15, (9.6 + WIN.y1) / 2, 5);
    wall(0.3, WIN.y1 - WIN.y0, WIN.z0 + 5.5, -17.15, (WIN.y0 + WIN.y1) / 2, (WIN.z0 - 5.5) / 2);
    wall(0.3, WIN.y1 - WIN.y0, 15.5 - WIN.z1, -17.15, (WIN.y0 + WIN.y1) / 2, (WIN.z1 + 15.5) / 2);
    bulbs = [];
    const lit = (geometry, x, y) => { const m = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: FITTINGS[lamps].tone })); m.position.set(x, y, 5); looks.add(m); bulbs.push(m); };
    for (const x of [-9.5, 9.5]) {
      if (lamps === 'panels') {
        box(looks, 7, 0.22, 2.2, 0x2a3034, x, 8.5, 5, { metal: 0.6, rough: 0.4 }); lit(new THREE.BoxGeometry(6.7, 0.06, 1.9), x, 8.37);
        for (const dx of [-3, 3]) disc(looks, 0.02, 1, 0x20262b, x + dx, 9, 5, 6).rotation.x = 0;
      } else {
        disc(looks, 0.03, 1.4, 0x20262b, x, 8.8, 5, 8).rotation.x = 0;
        if (lamps === 'globes') { disc(looks, 0.3, 0.3, 0xb98a3a, x, 8.15, 5, 20, { metal: 0.9, rough: 0.3 }).rotation.x = 0; lit(new THREE.SphereGeometry(0.75, 28, 18), x, 7.4); } else {
          const shade = new THREE.Mesh(new THREE.ConeGeometry(1.3, 0.9, 32, 1, true), mat(0x2f5a55, { rough: 0.4, metal: 0.3, side: THREE.DoubleSide })); shade.position.set(x, 7.9, 5); looks.add(shade);
          lit(new THREE.SphereGeometry(0.3, 18, 12), x, 7.6);
        }
      }
    }
    bake(looks);
    bright = FITTINGS[lamps].bright;
    for (const l of ceiling) l.color.set(FITTINGS[lamps].tone);
  }
  let bulbs = []; let bright = 1; const ceiling = [];
  const midY = (WIN.y0 + WIN.y1) / 2; const midZ = (WIN.z0 + WIN.z1) / 2;
  for (const y of [WIN.y0, WIN.y1]) box(room, 0.55, 0.32, WIN.z1 - WIN.z0 + 0.6, 0xf1ece0, -17, y, midZ, TRIM);
  for (const z of [WIN.z0, midZ, WIN.z1]) box(room, z === midZ ? 0.2 : 0.5, WIN.y1 - WIN.y0, z === midZ ? 0.18 : 0.32, 0xf1ece0, -17, midY, z, TRIM);
  box(room, 0.18, 0.16, WIN.z1 - WIN.z0, 0xf1ece0, -17, midY + 1, midZ, TRIM);
  box(room, 1.1, 0.14, WIN.z1 - WIN.z0 + 1, 0xf1ece0, -16.5, WIN.y0 - 0.1, midZ, TRIM); // sill
  // Plant on the sill
  disc(room, 0.42, 0.7, 0xb5583c, -16.4, WIN.y0 + 0.32, 3.1, 20, { rough: 0.9 }).rotation.x = 0;
  for (let i = 0; i < 16; i++) { const a = i * 2.4; const l = box(room, 0.12, 1 + (i % 4) * 0.22, 0.03, i % 3 ? 0x4c7d43 : 0x6b9a4f, -16.4 + Math.cos(a) * 0.32, WIN.y0 + 1.1, 3.1 + Math.sin(a) * 0.32, { rough: 0.8 }); l.rotation.set(Math.sin(a) * 0.55, a, -Math.cos(a) * 0.55); }

  const flat = (w, h, material, x, y, z, turn) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material); m.position.set(x, y, z); m.rotation.y = turn; room.add(m); return m; };
  const sky = flat(260, 90, new THREE.MeshBasicMaterial({ toneMapped: false }), -40, 6, midZ, Math.PI / 2);
  const town = flat(70, 22, new THREE.MeshBasicMaterial({ map: texture('town'), transparent: true, toneMapped: false }), -36, 4, midZ, Math.PI / 2);
  const townlights = flat(70, 22, new THREE.MeshBasicMaterial({ map: texture('townlights'), transparent: true, opacity: 0, toneMapped: false }), -35.8, 4, midZ, Math.PI / 2);

  const rain = flat(30, 26, new THREE.MeshBasicMaterial({ map: texture('rain').clone(), transparent: true, toneMapped: false, depthWrite: false }), -21, 3, midZ, Math.PI / 2);
  rain.material.map.repeat.set(3, 1.4); rain.visible = false;

  for (const [w, d, x, z] of [[36, 0.12, 0, -4.94], [36, 0.12, 0, 14.94], [0.12, 21, 16.94, 5], [0.12, 21, -16.94, 5]]) box(room, w, 0.6, d, 0xefe9db, x, FLOOR + 0.3, z, TRIM);

  // Soft dark patches where furniture meets the floor.
  const patches = [];
  const contact = (w, d, x, z, turn = 0, parent = room) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: texture('shadow'), transparent: true, depthWrite: false, opacity: 0.75 }));
    m.rotation.set(-Math.PI / 2, 0, turn); m.position.set(x, FLOOR + 0.02, z); parent.add(m); patches.push(m.material);
  };
  contact(13, 8, 0, 0.2); contact(9, 6, -11, -0.5, 0.45); contact(9, 5, 11, -2.4, -0.35);

  const group = (go, x, y, z, turn = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = turn; g.userData.go = go; room.add(g); return g; };
  const bench = group('bench', 0, 0, 0);
  box(bench, 9.6, 0.35, 4.8, 0xffffff, 0, -2.53, 0.2, WOOD);
  box(bench, 7, 0.06, 3.6, 0xffffff, 0, -2.33, 0.3, { tex: 'rubber', tone: 0x2b5a72, tile: 2, rough: 0.9, round: 0.02 });
  for (const x of [-4.3, 4.3]) for (const z of [-1.7, 2.1]) box(bench, 0.45, 3.5, 0.45, 0xffffff, x, -4.45, z, DARK);
  box(bench, 8.4, 0.25, 0.2, 0xffffff, 0, -5.2, -1.7, DARK);
  for (const x of [-4.3, 4.3]) box(bench, 0.2, 0.25, 3.6, 0xffffff, x, -5.2, 0.2, DARK);
  // Mug, screw tray and roll of tape
  disc(bench, 0.28, 0.6, 0xe2683c, -4.1, -2.05, -1.1, 22, { rough: 0.3 }).rotation.x = 0;
  box(bench, 1.3, 0.12, 0.8, 0x8b979f, 4, -2.28, 1.7, { metal: 0.7, rough: 0.4 });
  for (let i = 0; i < 9; i++) disc(bench, 0.05, 0.06, 0xe8edf0, 3.6 + (i % 4) * 0.25, -2.19, 1.5 + (i % 3) * 0.2, 8, { metal: 0.9, rough: 0.3 }).rotation.x = 0.3 * i;

  box(room, 7, 3.4, 0.14, 0xffffff, 0, 5.2, -4.9, { tex: 'wood', tone: 0xa8794c, tile: 5 });
  for (let x = -3.2; x <= 3.2; x += 0.4) for (let y = 3.8; y <= 6.7; y += 0.4) { const d = disc(room, 0.035, 0.02, 0x3a2818, x, y, -4.825, 6); d.castShadow = false; }
  [[-2.6, 0xe2683c], [-1.9, 0xffc83d], [-1.2, 0x3f9bd8], [-0.5, 0x4c7d43]].forEach(([x, c]) => { box(room, 0.26, 0.95, 0.26, c, x, 5.7, -4.65, { rough: 0.4 }); disc(room, 0.05, 1.2, 0xcfd6da, x, 4.7, -4.65, 10, { metal: 0.9, rough: 0.3 }).rotation.x = 0; });
  for (const s of [-1, 1]) { const p = box(room, 0.16, 1.7, 0.14, s < 0 ? 0xc2282d : 0xa82228, 0.55 + s * 0.17, 5.1, -4.68, { rough: 0.5 }); p.rotation.z = s * 0.16; }
  const coil = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.09, 10, 30), mat(0x20262b, { rough: 0.6 })); coil.position.set(1.9, 5, -4.65); coil.castShadow = true; room.add(coil);

  const desk = group('computer', -11, 0, -0.5, 0.45);
  box(desk, 6.4, 0.3, 3.4, 0xffffff, 0, -2.9, 0, WOOD);
  for (const x of [-2.9, 2.9]) box(desk, 0.35, 3.2, 3, 0xffffff, x, -4.6, 0, DARK);
  box(desk, 3.8, 2.35, 0.2, 0x1c2125, 0, -0.9, -0.6, { rough: 0.35 });
  const monitor = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 2.05), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: texture('screen'), emissiveIntensity: 0.9, roughness: 0.25 }));
  monitor.position.set(0, -0.9, -0.485); desk.add(monitor);
  box(desk, 0.4, 0.9, 0.3, 0x1c2125, 0, -2.3, -0.7, { rough: 0.4 }); box(desk, 1.5, 0.08, 0.9, 0x1c2125, 0, -2.71, -0.7, { rough: 0.4 });
  const deskKeys = new THREE.Group(); deskKeys.name = 'keep'; deskKeys.position.set(-0.25, -2.75, 0.85); deskKeys.scale.setScalar(0.62); desk.add(deskKeys); // the shop's own keyboard: see setDeskKeys
  box(desk, 0.36, 0.14, 0.55, 0xf4f1ea, 1.8, -2.68, 0.8, { rough: 0.4, round: 0.06 });
  // Chair
  const chair = new THREE.Group(); chair.position.set(-6.9, FLOOR, -2.6); chair.rotation.y = -0.6; room.add(chair);
  box(chair, 2, 0.35, 2, 0x35505c, 0, 2.6, 0, { rough: 0.95, round: 0.15 }); box(chair, 1.8, 2, 0.3, 0x35505c, 0, 4, -0.95, { rough: 0.95, round: 0.13 });
  disc(chair, 0.12, 2, 0x8b979f, 0, 1.5, 0, 14, { metal: 0.8, rough: 0.3 }).rotation.x = 0;
  for (let i = 0; i < 5; i++) { const l = box(chair, 1.2, 0.14, 0.2, 0x20262b, Math.cos(i * 1.257) * 0.6, 0.45, Math.sin(i * 1.257) * 0.6); l.rotation.y = -i * 1.257; }

  const shelf = group('shelf', 11, 0, -2.4, -0.35);
  for (const y of [-5.6, -2.2, 1.2]) box(shelf, 6.4, 0.25, 2.6, 0xffffff, 0, y, 0, WOOD);
  for (const x of [-3.2, 3.2]) for (const z of [-1.15, 1.15]) box(shelf, 0.28, 8.4, 0.28, 0xffffff, x, -2, z, DARK);
  box(shelf, 6.4, 0.2, 0.1, 0xffffff, 0, 2, -1.2, DARK);

  const door = group('door', 16.95, FLOOR, 7.5);
  const outdoors = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 10.4), new THREE.MeshBasicMaterial({ toneMapped: false })); outdoors.rotation.y = -Math.PI / 2; outdoors.position.set(-0.01, 5.2, 0); door.add(outdoors);
  for (const z of [-2.55, 2.55]) box(door, 0.3, 10.9, 0.5, 0xefe9db, -0.02, 5.45, z, TRIM);
  box(door, 0.3, 0.5, 5.6, 0xefe9db, -0.02, 10.75, 0, TRIM);
  // The door itself hangs on hinges, so people can come in.
  const leaf = new THREE.Group(); leaf.name = 'keep'; leaf.position.set(-0.1, 0, -2.3); door.add(leaf);
  box(leaf, 0.16, 10.4, 4.6, 0xffffff, 0, 5.2, 2.3, { tex: 'wood', tone: 0x8a3f2c, tile: 6, rough: 0.5 });
  for (const y of [2.1, 4.1]) box(leaf, 0.22, 1.5, 3.4, 0xffffff, 0, y, 2.3, { tex: 'wood', tone: 0x793524, tile: 6, rough: 0.5 });
  const pane = box(leaf, 0.22, 3, 3, 0x9fc4cc, 0, 7.8, 2.3, { rough: 0.25, emissive: 0x9fc4cc, emissiveIntensity: 0.4 });
  disc(leaf, 0.18, 0.3, 0xd9a530, -0.2, 4.9, 4.1, 18, { metal: 0.9, rough: 0.25 }).rotation.set(0, 0, Math.PI / 2);

  // The counter, with a till, a bell and somewhere to put a PC down.
  const counter = group('counter', 9, 0, 11.6);
  box(counter, 1.7, 3.6, 4.6, 0xffffff, 0, FLOOR + 1.8, 0, { tex: 'wood', tone: 0x7a5236, tile: 5, rough: 0.65 });
  for (const z of [-1.5, 0, 1.5]) box(counter, 0.08, 2.6, 1.2, 0xffffff, 0.86, FLOOR + 1.9, z, { tex: 'wood', tone: 0x8d6243, tile: 4, rough: 0.6 });
  box(counter, 2, 0.18, 5, 0xffffff, 0, FLOOR + 3.7, 0, WOOD);
  box(counter, 1.3, 0.05, 2.4, 0xffffff, 0, FLOOR + 3.81, 1.15, { tex: 'rubber', tone: 0x2f3b40, tile: 2, rough: 0.9, round: 0.02 });
  box(counter, 0.7, 0.3, 0.9, 0x2a2f33, -0.35, FLOOR + 3.92, -1.7, { rough: 0.4 }); { const s = box(counter, 0.08, 0.75, 1, 0x1c2125, -0.15, FLOOR + 4.4, -1.7, { rough: 0.3 }); s.rotation.z = -0.35; }
  disc(counter, 0.2, 0.06, 0x23272b, 0.4, FLOOR + 3.82, -0.65, 24).rotation.x = 0;
  { const b = new THREE.Mesh(new THREE.SphereGeometry(0.19, 24, 12, 0, 7, 0, 1.6), mat(0xd9b04a, { metal: 0.9, rough: 0.25 })); b.position.set(0.4, FLOOR + 3.87, -0.65); b.castShadow = true; counter.add(b); }
  disc(counter, 0.035, 0.06, 0xd9b04a, 0.4, FLOOR + 4.09, -0.65, 10, { metal: 0.9, rough: 0.25 }).rotation.x = 0;
  contact(4.4, 7.4, 9, 11.6);

  box(room, 3.4, 0.08, 4.6, 0x46423a, 14.6, FLOOR + 0.04, 7.5, { rough: 1 }); // doormat

  const picture = (name, x, w = 3.4, h = 4.65) => { const g = new THREE.Group(); g.name = 'keep'; g.position.set(x, 3, 14.94); room.add(g); box(g, w + 0.24, h + 0.24, 0.1, 0x20262b, 0, 0, 0); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: texture(name), roughness: 0.9 })); m.position.z = -0.07; m.rotation.y = Math.PI; m.receiveShadow = true; g.add(m); return g; };
  const poster = picture('poster1', -6.5); picture('poster2', -1.4);
  // Old radiator, boxes in the corner
  for (let i = 0; i < 12; i++) box(room, 0.28, 2.6, 0.5, 0xeee8da, 4 + i * 0.36, FLOOR + 1.7, 14.6, { rough: 0.4, round: 0.1 });
  for (const [x, y, z, s] of [[-14.6, 0.9, 13.2, 1.8], [-14.4, 2.45, 13.3, 1.3], [-12.4, 0.7, 13.5, 1.4]]) { box(room, s * 1.1, s, s, 0xffffff, x, FLOOR + y, z, { tex: 'card', tile: 2, rough: 0.95, round: 0.03 }); box(room, 0.3, s + 0.01, s + 0.01, 0xd8b98a, x, FLOOR + y, z, { round: 0.03 }); }

  // Wall clock
  const clock = new THREE.Group(); clock.position.set(6.2, 5.9, -4.9); room.add(clock);
  disc(clock, 1.25, 0.24, 0x20262b, 0, 0, 0, 48, { rough: 0.35 });
  const face = new THREE.Mesh(new THREE.CircleGeometry(1.1, 48), new THREE.MeshStandardMaterial({ map: texture('clock'), roughness: 0.6 })); face.position.z = 0.125; clock.add(face);
  const hand = (l, w, c, z) => { const p = new THREE.Group(); p.name = 'keep'; p.position.z = z; box(p, w, l, 0.02, c, 0, l / 2 - 0.1, 0); clock.add(p); return p; };
  const hour = hand(0.68, 0.09, 0x20262b, 0.15); const minute = hand(0.98, 0.06, 0x20262b, 0.18); disc(clock, 0.07, 0.05, 0xe2683c, 0, 0, 0.2, 14);

  // Sticky notes left by the old owner
  const note = (id, parent, x, y, z, rx = 0, ry = 0, rz = 0.06) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.8), new THREE.MeshStandardMaterial({ map: texture('note'), roughness: 0.9, side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.userData.go = `note:${id}`; m.receiveShadow = true; parent.add(m); return m; };
  const loose = [
    note('toolwall', room, 2.85, 6.2, -4.8), note('window', room, -16.9, 0.5, 11.2, 0, Math.PI / 2), note('poster', poster, -2.05, -1.7, -0.09, 0, Math.PI, -0.1), note('door', room, 16.96, FLOOR + 6.5, 4.1, 0, -Math.PI / 2),
  ];
  note('monitor', desk, 1.62, 0.1, -0.47); note('desk', desk, 3.1, -4.3, 0.6, 0, Math.PI / 2, -0.08);
  note('bench', bench, -4.2, -2.33, 1.4, -Math.PI / 2, 0, 0.3); note('shelf', shelf, -2.3, 0.72, 1.32);

  // Bought later: a second bench by the back wall, and a plinth in the window.
  const bench2 = group('bench2', -1.2, 0, 12.8, Math.PI);
  box(bench2, 6.4, 0.3, 3.2, 0xffffff, 0, -2.6, 0, WOOD);
  for (const x of [-2.9, 2.9]) for (const z of [-1.3, 1.3]) box(bench2, 0.35, 3.45, 0.35, 0xffffff, x, -4.47, z, DARK);
  box(bench2, 5.6, 0.2, 2.6, 0xffffff, 0, -5.1, 0, DARK);
  box(bench2, 4.6, 0.05, 2.5, 0xffffff, 0, -2.43, 0, { tex: 'rubber', tone: 0x5a4a3a, tile: 2, rough: 0.9, round: 0.02 });
  contact(8.6, 5, 0, 0, 0, bench2);
  const plinth = group('window', -15.3, 0, 6);
  box(plinth, 3, 2.9, 9.4, 0xffffff, 0, FLOOR + 1.45, 0, { tex: 'wood', tone: 0x2f3437, tile: 5, rough: 0.6 });
  box(plinth, 3.3, 0.16, 9.7, 0xffffff, 0, FLOOR + 2.98, 0, WOOD);
  for (const z of [-2.4, 2.4]) disc(plinth, 1.45, 0.12, 0x1c2125, 0, FLOOR + 3.1, z, 40, { rough: 0.35, metal: 0.4 }).rotation.x = 0;
  contact(5.4, 11, 0.3, 0, 0, plinth);
  // Gear for harder jobs stands on a shelf over the bench.
  const gearShelf = new THREE.Group(); const gear = Object.fromEntries(['solder', 'rig', 'tuner', 'keymat'].map((id, i) => { const g = new THREE.Group(); g.position.set(-2.65 + i * 1.72, 2.62, -4.25); return [id, g]; }));
  for (const g of [gearShelf, ...Object.values(gear)]) { g.name = 'keep'; g.visible = false; room.add(g); }
  box(gearShelf, 7, 0.16, 1.3, 0xffffff, 0, 2.54, -4.25, WOOD); for (const x of [-3, 3]) box(gearShelf, 0.14, 0.7, 1, 0x2a2f33, x, 2.12, -4.4, { rough: 0.5, metal: 0.5 });
  { // An iron resting in its coil, next to the box that heats it
    const g = gear.solder; box(g, 0.9, 0.62, 0.8, 0x2f6fb0, -0.4, 0.31, 0, { rough: 0.45 }); box(g, 0.5, 0.2, 0.02, 0x1b2a1f, -0.48, 0.42, 0.41, { emissive: 0xff5a2a, emissiveIntensity: 0.5 }); disc(g, 0.09, 0.08, 0xe9e4d8, -0.1, 0.2, 0.42, 18);
    box(g, 0.6, 0.1, 0.6, 0x20262b, 0.55, 0.05, 0.1, { rough: 0.6 }); for (let i = 0; i < 6; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.02, 6, 18), mat(0xc9d1d6, { metal: 0.9, rough: 0.3 })); r.position.set(0.55, 0.3 + i * 0.045, 0.22 - i * 0.075); r.rotation.x = 0.5; g.add(r); }
    const iron = disc(g, 0.06, 0.62, 0xe2683c, 0.55, 0.6, -0.28, 14, { rough: 0.5 }); iron.rotation.x = 2.1;
  }
  { // Two docks for drives, and a row of small lights
    const g = gear.rig; box(g, 1.5, 0.5, 0.95, 0x23282c, 0, 0.25, 0, { rough: 0.4, metal: 0.4 }); for (const x of [-0.35, 0.3]) { box(g, 0.46, 0.04, 0.2, 0x0b0d0e, x, 0.51, 0); box(g, 0.4, 0.55, 0.1, 0x8fa3ae, x, 0.72, 0, { metal: 0.7, rough: 0.35 }); }
    for (let i = 0; i < 6; i++) box(g, 0.06, 0.06, 0.02, 0x43d17c, -0.55 + i * 0.14, 0.16, 0.48, { emissive: 0x43d17c, emissiveIntensity: 0.6 });
  }
  { // A drawer unit full of switches, with a keyboard leaning on it
    const g = gear.keymat; g.userData.go = 'keys'; box(g, 1.15, 0.8, 0.6, 0x2f6b5c, 0, 0.4, -0.15, { rough: 0.5 }); for (let i = 0; i < 12; i++) { const x = -0.4 + (i % 4) * 0.265; const y = 0.16 + Math.floor(i / 4) * 0.24; box(g, 0.24, 0.2, 0.03, 0xe9e4d8, x, y, 0.16, { rough: 0.6, round: 0.01 }); disc(g, 0.025, 0.03, [0xe2683c, 0x3f9bd8, 0xffc83d, 0x8a5a38][i % 4], x, y, 0.19, 10); }
    const k = new THREE.Group(); k.position.set(0.02, 0.86, -0.12); k.rotation.x = 0.35; k.scale.setScalar(0.36); g.add(k); k.add(keyboardModel({ size: 'k65', case: 'wood', mount: 'tray', plate: 'fr4', switch: 'custard', caps: 'thick', colour: 'lagoon', mods: [] }));
  }
  { // A round dial in a box, with two test leads
    const g = gear.tuner; box(g, 1.25, 0.95, 0.6, 0xd9a530, 0, 0.48, 0, { rough: 0.5 }); disc(g, 0.36, 0.05, 0xf4f1ea, -0.2, 0.54, 0.31, 32, { rough: 0.4 }); const needle = box(g, 0.03, 0.3, 0.02, 0xc2282d, -0.13, 0.62, 0.35); needle.rotation.z = -0.55;
    for (const [y, c] of [[0.7, 0xc2282d], [0.42, 0x1b1f23]]) { disc(g, 0.07, 0.08, c, 0.42, y, 0.32, 14); const lead = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.022, 6, 20, 3.1), mat(c, { rough: 0.7 })); lead.position.set(0.68, y - 0.04, 0.33); lead.rotation.z = 3.1; g.add(lead); }
  }
  bench2.visible = plinth.visible = false;
  // Next door: a long stand under a sign, for four more PCs.
  const annex = group('annex', 0, 0, 0);
  for (const x of [-11.1, -5.9]) box(annex, 0.3, 10.6, 0.5, 0xf1ece0, x, FLOOR + 5.2, 15.15, TRIM);
  box(annex, 5.5, 0.35, 0.5, 0xf1ece0, -8.5, 4.3, 15.15, TRIM);
  box(annex, 17.4, 2.9, 3, 0xffffff, -6, FLOOR + 1.45, 23, { tex: 'wood', tone: 0x2f3437, tile: 5, rough: 0.6 });
  box(annex, 17.7, 0.16, 3.3, 0xffffff, -6, FLOOR + 2.98, 23, WOOD);
  const stands = [-12.6, -8.2, -3.8, 0.6];
  for (const x of stands) disc(annex, 1.45, 0.12, 0x1c2125, x, FLOOR + 3.1, 23, 40, { rough: 0.35, metal: 0.4 }).rotation.x = 0;
  for (const [w, d, x, z] of [[18.1, 0.12, -6, 24.75], [0.12, 9.6, -15, 20], [0.12, 9.6, 3, 20]]) box(annex, w, 0.6, d, 0xefe9db, x, FLOOR + 0.3, z, TRIM);
  box(annex, 9, 0.05, 3.6, 0xffffff, -6, FLOOR + 0.03, 18.8, { tex: 'rubber', tone: 0x7a2f35, tile: 3, rough: 1, round: 0.02 });
  contact(19, 6, -6, 22.6, 0, annex);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 1.9), new THREE.MeshBasicMaterial({ map: texture('sign'), transparent: true, toneMapped: false })); sign.position.set(-6, 3.9, 24.76); sign.rotation.y = Math.PI; annex.add(sign);
  const strips = new THREE.MeshBasicMaterial({ color: 0xffffff }); for (const x of [-11, -6, -1]) { const s = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 0.5), strips); s.position.set(x, 9.34, 20.6); annex.add(s); }
  annex.visible = false;

  // One framed certificate for each step up in the shop's name.
  const frames = [1, 2, 3, 4].map((n) => {
    const g = new THREE.Group(); g.position.set(7.4 + n * 1.85, 5.7, -4.95); room.add(g); g.name = 'keep';
    box(g, 1.55, 1.95, 0.09, n === 4 ? 0xc99a2e : 0x2a2521, 0, 0, 0, { rough: 0.4, metal: n === 4 ? 0.7 : 0 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 1.75), new THREE.MeshStandardMaterial({ map: texture('award', n), roughness: 0.8 })); m.position.z = 0.055; g.add(m);
    g.visible = false; return g;
  });

  for (const g of [bench, desk, shelf, door, leaf, counter, bench2, plinth, annex, gearShelf, ...Object.values(gear), ...frames, room]) bake(g); // hundreds of little boxes become a handful of meshes

  // ---------- Light ----------
  const hemi = new THREE.HemisphereLight(0xfff6e6, 0x7a6248, 0.9); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 4); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -REACH.sun.wide / 2, right: REACH.sun.wide / 2, top: REACH.sun.high / 2, bottom: -REACH.sun.high / 2, near: REACH.sun.near, far: REACH.sun.far }); sun.shadow.normalBias = 0.05; sun.shadow.bias = -0.0004;
  scene.add(sun, sun.target); sun.target.position.set(-3, -1, 9); // the middle of both shops, so no wall is out of its reach
  const lamp = new THREE.SpotLight(0xffe2b4, 1, 40, REACH.lamp.angle, 0.55, 1.6); lamp.position.set(2.2, 8, 8.5); lamp.target.position.set(0, -0.8, 0); lamp.castShadow = true;
  lamp.shadow.normalBias = 0.03; lamp.shadow.bias = -0.0005; Object.assign(lamp.shadow.camera, { near: REACH.lamp.near, far: REACH.lamp.far }); scene.add(lamp, lamp.target);
  for (const x of [-9.5, 9.5]) { const l = new THREE.PointLight(0xffe0b0, 1, 34, 1.7); l.position.set(x, 6.4, 5); if (!saving.on) scene.add(l); ceiling.push(l); }
  const glow = new THREE.PointLight(0x6fb6e6, 5, 11, 1.6); glow.position.set(-10, -0.6, 1.6); if (!saving.on) scene.add(glow); // the monitor's light on the desk

  // Everything lit stays below 1, so only lamps are bright enough to glow. The camera exposure makes up for it.
  const DIM = 0.4;
  let hourNow = 9; let lampLevel = 1; let screenOn = true; let outside = 1; let wet = false;
  const a = new THREE.Color(); const b = new THREE.Color();
  function relight() {
    const i = Math.max(1, DAY.findIndex(([h]) => h >= hourNow));
    const [h0, sky0, sun0, s0, g0] = DAY[i - 1]; const [h1, sky1, sun1, s1, g1] = DAY[i];
    const k = Math.min(1, Math.max(0, (hourNow - h0) / (h1 - h0))); const mix = (x, y) => x + (y - x) * k;
    const light = mix(g0, g1) * (wet ? 0.72 : 1);
    sky.material.color.copy(a.set(sky0)).lerp(b.set(sky1), k);
    if (wet) sky.material.color.lerp(b.set(0x78848c).multiplyScalar(light), 0.85);
    sky.material.color.multiplyScalar(outside);
    outdoors.material.color.copy(sky.material.color);
    rain.material.color.setScalar((0.25 + light * 0.75) * outside);
    town.material.color.setScalar((0.25 + light * 0.75) * outside);
    townlights.material.opacity = Math.max(0, 1 - light * 2.2);
    sun.color.copy(a.set(sun0)).lerp(b.set(sun1), k); sun.intensity = mix(s0, s1) * DIM * (wet ? 0.06 : 1);
    // The sun crosses the window from one side to the other and sinks towards evening.
    const across = (hourNow - 13.5) / 6;
    sun.position.copy(sun.target.position).add(new THREE.Vector3(-34, Math.max(6, 25 - Math.abs(across) * 17), -across * 16));
    hemi.intensity = (0.12 + light * 0.75 + lampLevel * (saving.on ? 0.75 : 0.3) * bright) * DIM; // without the ceiling lamps, this has to do their work
    scene.environmentIntensity = (0.05 + light * 0.2 + lampLevel * 0.12) * DIM;
    lamp.intensity = 175 * lampLevel * DIM;
    pane.material.emissiveIntensity = 0.45 * light * DIM;
    monitor.material.emissiveIntensity = screenOn ? 0.36 : 0;
    strips.color.setHex(0xfff4e0).multiplyScalar(0.12 + 1.15 * lampLevel); sign.material.color.setHex(0xffc46b).multiplyScalar(screenOn ? 1.7 : 0.12);
    for (const l of ceiling) l.intensity = 48 * lampLevel * bright * DIM;
    for (const bulb of bulbs) bulb.material.emissiveIntensity = 0.05 + 1.5 * lampLevel;
    glow.intensity = screenOn ? (7 + 9 * (1 - lampLevel)) * DIM : 0;
  }
  let shown = '';
  function dress(fit) {
    const key = [fit.paint, fit.floor, fit.lamps, ...fit.owned].join();
    if (key === shown) return false;
    shown = key;
    drawLooks(fit);
    bench2.visible = fit.owned.includes('bench2'); plinth.visible = fit.owned.includes('window');
    for (const [id, g] of Object.entries(gear)) g.visible = fit.owned.includes(id);
    gearShelf.visible = Object.values(gear).some((g) => g.visible);
    annex.visible = fit.owned.includes('annex'); poster.position.x = annex.visible ? 2.6 : -6.5; // the archway goes where the poster was
    relight();
    return true;
  }
  dress({ paint: 'teal', floor: 'boards', lamps: 'shades', owned: [] });

  return {
    bench, desk, shelf, door, bench2, plinth, annex, stands, dress, looks,
    get targets() { return [desk, bench, shelf, door, counter, ...loose, ...[bench2, plinth, annex, gear.keymat].filter((g) => g.visible)]; },
    setDeskKeys(kb) { const key = JSON.stringify(kb); if (deskKeys.userData.key === key) return; deskKeys.userData.key = key; deskKeys.clear(); deskKeys.add(keyboardModel(kb)); },
    counter, monitor, sun, windowAt: -17,
    setRank(n) { frames.forEach((f, i) => { f.visible = i < n; }); },
    // Swings the door towards open or shut. Says whether it moved.
    swing(open, dt) { const goal = open ? 1.75 : 0; const d = goal - leaf.rotation.y; if (Math.abs(d) < 0.002) return false; leaf.rotation.y += d * (1 - Math.exp(-dt * 6)); return true; },
    setRain(on) { wet = rain.visible = on; relight(); },
    fall(by) { if (wet) rain.material.map.offset.y += by; },
    // `light` is the hour that sets the daylight, `shown` is what the wall clock says.
    setClock(light, shown = light) { hourNow = light; hour.rotation.z = -(shown / 12) * Math.PI * 2; minute.rotation.z = -shown * Math.PI * 2; relight(); },
    setOutside(level) { outside = level; relight(); }, // the glow pass brightens the view, so the sky has to come down
    setLamps(level, screen = true) { lampLevel = level; screenOn = screen; relight(); },
    // In high quality the corners darken by themselves, so the painted patches step back.
    setShadows(size, soft) { sun.shadow.radius = soft ? SOFT.sun : 1; lamp.shadow.radius = soft ? SOFT.lamp : 1; for (const p of patches) p.opacity = soft ? 0.5 : 0.75; for (const l of [sun, lamp]) { l.shadow.mapSize.set(size, size); l.shadow.map?.dispose(); l.shadow.map = null; } },
  };
}
