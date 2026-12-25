// People. Each one is built from their name, so the same customer always looks the same.
import * as THREE from 'three';
import { box, disc, mat, model } from './models.js';
import { FLOOR } from './room.js';

const pick = (list, n) => list[Math.floor(n * list.length) % list.length];
function dice(name) { let h = 2166136261; for (const c of name) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return () => { h = (Math.imul(h ^ (h >>> 15), 2246822519) + 3266489917) >>> 0; return ((h ^ (h >>> 13)) >>> 0) / 2 ** 32; }; }
export const SKINS = [0xf0c8a6, 0xe0ac82, 0xc98d63, 0xa56c45, 0x7d4c30, 0x55331f];
const HAIR = [0x1c1714, 0x2e2018, 0x5a3a22, 0x8c5a2e, 0xc79a55, 0x8f8f8d, 0x9c3b22];
const TOPS = [0x3f6f8f, 0xb5563c, 0x4f7a52, 0xd0a23c, 0x7a5a8c, 0xc9c4b6, 0x2f3b45, 0xa83f56, 0x5d8f8a];
const LEGS = [0x2b3440, 0x3c4a5c, 0x4a4238, 0x24272a, 0x6a6458];

// Regulars are characters, so each has a look of their own: skin, hair, top, hair style, and what they wear over it.
const KNOWN = {
  'Mrs Okafor': [4, 0x2e2018, 0x7a3f7a, 'scarf', 'plain', true], 'Big Dave': [0, 0x9c3b22, 0xa82f2f, 'short', 'hood', false, 1.2], 'Professor Lindqvist': [0, 0x8f8f8d, 0x4a5a3c, 'bun', 'jacket', true],
  Pixelpanda: [1, 0xd86fa8, 0x2c2f36, 'long', 'hood', false], 'Mr Tan': [1, 0x1c1714, 0xc9c4b6, 'thin', 'plain', true], 'Aunt Marisol': [2, 0x2e2018, 0xd0603c, 'curly', 'plain', false],
  Vesper: [0, 0x111013, 0x1d1a22, 'long', 'jacket', false, 0.88], 'Coach Bruno': [3, 0x1c1714, 0x2f7a4a, 'beanie', 'short', false, 1.15],
  'R.': [0, 0xd9d7d0, 0x5b4a3a, 'thin', 'jacket', true, 1],
};

// The walk in: through the door, round the end of the counter, and up to it.
const PATH = [[16.9, 7.5], [14, 7.6], [12.3, 9], [11.75, 11]].map(([x, z]) => new THREE.Vector3(x, FLOOR, z));
const COUNTER_PC = new THREE.Vector3(9, -0.94, 12.75);
const PC_SIZE = 0.5;

function build(name) {
  const old = name === 'R.'; const roll = dice(name); const known = KNOWN[name];
  const [skin, hair, top, legs] = [known ? SKINS[known[0]] : pick(SKINS, roll()), known?.[1] ?? pick(HAIR, roll()), known?.[2] ?? pick(TOPS, roll()), pick(LEGS, roll())];
  const over = known?.[4] ?? pick(['jacket', 'hood', 'short', 'plain'], roll()); const coat = old ? 0x3f3329 : pick([0x2f343a, 0x4b3a2c, 0x3b4a3f, 0x57504a], roll());
  const sleeve = over === 'jacket' ? coat : top;
  const g = new THREE.Group();
  const blob = (parent, r, h, color, x, y, z, look = {}) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, h, 8, 20), mat(color, { rough: 0.85, ...look })); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; parent.add(m); return m; };
  const ball = (parent, r, color, x, y, z, sx = 1, sy = 1, sz = 1, look = {}) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 18), mat(color, { rough: 0.75, ...look })); m.position.set(x, y, z); m.scale.set(sx, sy, sz); m.castShadow = true; parent.add(m); return m; };
  const joint = (parent, x, y, z) => { const j = new THREE.Group(); j.position.set(x, y, z); parent.add(j); return j; };
  const size = old ? 0.95 : 0.93 + roll() * 0.12; const wide = known?.[6] ?? 0.9 + roll() * 0.25;
  g.scale.setScalar(size);

  const legsAt = [-1, 1].map((s) => {
    const hip = joint(g, s * 0.42 * wide, 4.1, 0); blob(hip, 0.4, 1.3, legs, 0, -0.95, 0);
    const knee = joint(hip, 0, -1.95, 0); blob(knee, 0.33, 1.3, legs, 0, -0.85, 0);
    box(knee, 0.62, 0.42, 1.15, roll() < 0.5 ? 0x2a2522 : 0xe4e0d6, 0, -1.93, 0.2, { rough: 0.7, round: 0.18 });
    return { hip, knee };
  });
  const body = joint(g, 0, 4.1, 0);
  blob(body, 0.86, 1.35, top, 0, 1.4, 0).scale.set(wide, 1, 0.68);
  blob(body, 0.8, 0.2, legs, 0, 0.2, 0).scale.set(wide * 0.98, 0.7, 0.7);
  // An open jacket is a second, wider body with a gap down the front.
  if (over === 'jacket') { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.96, 2.35, 30, 1, true, 0.34, Math.PI * 2 - 0.68), mat(coat, { rough: 0.95, side: THREE.DoubleSide })); m.scale.set(wide * 1.03, 1, 0.75); m.position.y = 1.3; m.castShadow = true; body.add(m); blob(body, 0.5, 0.9, coat, 0, 2.42, -0.12).rotation.z = Math.PI / 2; } else if (over === 'hood') blob(body, 0.45, 0.35, top, 0, 2.45, -0.38).rotation.z = Math.PI / 2;
  const arms = [-1, 1].map((s) => {
    const shoulder = joint(body, s * 0.98 * wide, 2.35, 0); blob(shoulder, 0.27, 0.95, sleeve, 0, -0.55, 0);
    const elbow = joint(shoulder, 0, -1.25, 0); const short = over === 'short';
    blob(elbow, 0.21, 0.85, short ? skin : sleeve, 0, -0.5, 0); ball(elbow, 0.25, skin, 0, -1.2, 0.03, 0.85, 1.15, 0.7);
    return { shoulder, elbow };
  });
  const neck = joint(body, 0, 2.95, 0); disc(neck, 0.27, 0.6, skin, 0, 0, 0.02, 18, { rough: 0.75 }).rotation.x = 0;
  const head = joint(neck, 0, 0.95, 0.06);
  ball(head, 0.72, skin, 0, 0, 0, 0.94, 1.12, 0.98); ball(head, 0.42, skin, 0, -0.45, 0.2, 1.05, 0.8, 1);
  for (const s of [-1, 1]) {
    ball(head, 0.16, skin, s * 0.68, -0.05, 0, 0.5, 1.1, 0.9);
    ball(head, 0.115, 0xf6f3ec, s * 0.25, 0.06, 0.63, 1, 0.9, 0.5, { rough: 0.3 }); ball(head, 0.07, 0x20170f, s * 0.245, 0.055, 0.69, 1, 1, 0.5, { rough: 0.15 });
  }
  ball(head, 0.13, skin, 0, -0.14, 0.74, 0.85, 1.1, 1);
  const brows = [-1, 1].map((s) => box(head, 0.26, 0.055, 0.07, hair, s * 0.26, 0.27, 0.665, { round: 0.02 }));
  // The mouth is a short arc. Turned over, a smile becomes a frown.
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 16, Math.PI * 0.8), mat(0x7c342c, { rough: 0.6 })); mouth.position.set(0, -0.36, 0.67); mouth.rotation.z = Math.PI * 1.1; head.add(mouth);

  const cap = (tilt, len = 1.75, r = 0.78) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 26, 16, 0, Math.PI * 2, 0, len), mat(hair, { rough: 0.95, side: THREE.DoubleSide })); m.scale.set(0.97, 1.12, 1.02); m.rotation.x = tilt; m.castShadow = true; head.add(m); };
  const style = known?.[3] ?? pick(['short', 'bun', 'long', 'curly', 'beanie', 'short', 'scarf'], roll());
  if (style === 'short') { cap(-0.82); ball(head, 0.4, hair, 0.12, 0.74, 0.2, 1.3, 0.5, 0.95); }
  if (style === 'bun') { cap(-0.8); ball(head, 0.34, hair, 0, 0.82, -0.42); }
  if (style === 'long') { cap(-0.82); blob(head, 0.6, 0.95, hair, 0, -0.45, -0.32, { rough: 0.95 }).scale.set(1.18, 1, 0.62); }
  if (style === 'curly') for (let i = 0; i < 26; i++) { const a = i * 2.4; const y = 0.95 - (i / 26) * 1.15; const r = Math.sqrt(Math.max(0.05, 1 - (y / 1.02) ** 2)) * 0.74; const z = Math.sin(a) * r - 0.12; if (z < 0.42 || y > 0.5) ball(head, 0.27, hair, Math.cos(a) * r, y, z); }
  if (style === 'beanie') { const c = pick(TOPS, roll()); const m = new THREE.Mesh(new THREE.SphereGeometry(0.82, 26, 14, 0, 7, 0, 1.5), mat(c, { rough: 1, side: THREE.DoubleSide })); m.scale.y = 1.15; m.rotation.x = -0.5; m.position.y = 0.05; head.add(m); }
  if (style === 'scarf') { const c = pick(TOPS, roll()); const m = new THREE.Mesh(new THREE.SphereGeometry(0.83, 28, 20, 0, Math.PI * 2, 0, 2.2), mat(c, { rough: 0.95, side: THREE.DoubleSide })); m.scale.set(1, 1.12, 1.02); m.rotation.x = -1.12; head.add(m); blob(head, 0.52, 0.2, c, 0, -0.95, -0.08, { rough: 0.95 }).scale.set(1.15, 1, 0.9); }
  if (style === 'thin') { cap(-1.12, 1.6); for (const s of [-1, 1]) ball(head, 0.2, hair, s * 0.62, -0.1, -0.12, 0.5, 1.4, 1.2); ball(head, 0.3, hair, 0, -0.27, 0.62, 1.05, 0.3, 0.5); }
  if (known ? known[5] : roll() < 0.3) { for (const s of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.022, 8, 24), mat(0x23272a, { rough: 0.3, metal: 0.4 })); r.position.set(s * 0.25, 0.05, 0.75); head.add(r); box(head, 0.02, 0.03, 0.7, 0x23272a, s * 0.52, 0.09, 0.42).rotation.y = s * 0.28; } box(head, 0.14, 0.025, 0.02, 0x23272a, 0, 0.07, 0.77); }
  return { g, legs: legsAt, arms, body, head, mouth, brows };
}

export function createVisitors(scene, { still, onDoor, onMove }) {
  const group = new THREE.Group(); group.userData.go = 'counter'; scene.add(group);
  let guest = null; const leaving = []; let desk = null; // the PC on the counter
  const drop = (o) => { o.removeFromParent(); o.traverse((m) => { if (!m.geometry?.userData.shared) m.geometry?.dispose(); if (!m.material?.userData.shared) m.material?.dispose(); }); };
  const pcModel = (id) => { const p = model('shelf', id); p.scale.setScalar(PC_SIZE); return p; };
  const onCounter = (id) => { desk = pcModel(id); desk.position.copy(COUNTER_PC); desk.rotation.y = -Math.PI / 2; group.add(desk); onMove(); };
  const clearCounter = () => { if (desk) { drop(desk); desk = null; onMove(); } };
  const carry = (a, id) => { a.load = pcModel(id); a.load.position.set(0, 1.35, 1.35); a.body.add(a.load); };

  // `want` is who should be standing here: { key, name, box, bringing }. `box` is the case of the PC they bring or collect.
  function set(want, now = false) {
    if (now) { for (const a of [guest, ...leaving]) if (a) drop(a.g); leaving.length = 0; guest = null; clearCounter(); }
    if (guest?.key === want?.key) return;
    if (guest) {
      // Someone going home with a PC takes it off the counter, or never put it down.
      if (guest.takes && desk) { clearCounter(); if (!guest.load) carry(guest, guest.box); }
      guest.wait = guest.takes || guest.mood ? 0.9 : 0.2; leaving.push(guest); guest = null; clearCounter();
    }
    if (!want) return;
    guest = Object.assign(build(want.name), { key: want.key, box: want.box, far: 0, wait: leaving.length ? 2.4 : 0.35, bringing: want.bringing, takes: !want.bringing, mood: '', t: 0, talk: 0, phase: 0, in: true });
    guest.g.visible = false; group.add(guest.g);
    if (want.bringing) carry(guest, want.box); else onCounter(want.box);
  }
  const lengths = PATH.slice(1).map((p, i) => p.distanceTo(PATH[i])); const total = lengths.reduce((a, b) => a + b, 0);
  function place(a, back, only = false) {
    let d = Math.max(0, Math.min(a.far, total)); let i = 0;
    while (i < lengths.length - 1 && d > lengths[i]) { d -= lengths[i]; i++; }
    if (only) return PATH[i].clone().lerp(PATH[i + 1], d / lengths[i]);
    a.g.position.lerpVectors(PATH[i], PATH[i + 1], d / lengths[i]);
    const way = PATH[i + 1].clone().sub(PATH[i]).multiplyScalar(back ? -1 : 1);
    return Math.atan2(way.x, way.z);
  }
  const swing = (from, to, k) => { let d = (to - from) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return from + d * k; };
  function pose(a, dt, moving, player) {
    a.t += dt; a.phase += dt * 6.2 * moving;
    const s = Math.sin(a.phase) * 0.55 * moving; const ease = 1 - Math.exp(-dt * 8);
    a.legs.forEach(({ hip, knee }, i) => { const k = i ? -s : s; hip.rotation.x = -k; knee.rotation.x = Math.max(0, Math.sin(a.phase + (i ? 0 : Math.PI) + 0.9)) * 0.75 * moving; });
    a.g.position.y = FLOOR + Math.abs(Math.cos(a.phase)) * 0.09 * moving;
    const cheer = a.mood === 'happy' && a.t < 2.4;
    a.arms.forEach(({ shoulder, elbow }, i) => {
      const side = i ? 1 : -1; const lift = a.load ? [-0.85, -0.75, side * -0.1] : cheer ? [-2.5 + Math.sin(a.t * 14) * 0.2, -0.5, side * 0.35] : a.talk > 0 && i ? [-0.6 - Math.sin(a.t * 3.1) * 0.25, -0.9 - Math.sin(a.t * 4.3) * 0.25, 0.1] : a.mood === 'cross' ? [-0.75, -1.75, side * -0.75] : [(i ? s : -s) * 0.8, -0.12 - 0.2 * moving, side * 0.07];
      shoulder.rotation.x += (lift[0] - shoulder.rotation.x) * ease; elbow.rotation.x += (lift[1] - elbow.rotation.x) * ease; shoulder.rotation.z += (lift[2] - shoulder.rotation.z) * ease;
    });
    a.body.scale.y = 1 + (still ? 0 : Math.sin(a.t * 1.7) * 0.006);
    if (cheer && !still) a.g.position.y += Math.abs(Math.sin(a.t * 7)) * 0.28;
    const at = player && !moving ? Math.max(-1, Math.min(1, swing(0, Math.atan2(player.x - a.g.position.x, player.z - a.g.position.z) - a.g.rotation.y, 1))) : 0;
    a.head.rotation.y += (at + (a.mood === 'cross' && a.t < 1.6 ? Math.sin(a.t * 9) * 0.3 : 0) - a.head.rotation.y) * ease;
    a.head.rotation.x = a.talk > 0 && !still ? Math.sin(a.t * 5) * 0.05 : 0;
    a.mouth.scale.y = a.talk > 0 && !still ? 0.6 + Math.abs(Math.sin(a.t * 11)) * 1.3 : a.mood ? 1.25 : 0.55;
    a.mouth.rotation.z = a.mood === 'cross' ? Math.PI * 0.1 : Math.PI * 1.1; a.mouth.position.y = a.mood === 'cross' ? -0.5 : -0.36;
    a.brows.forEach((b, i) => { b.rotation.z = (i ? 1 : -1) * (a.mood === 'cross' ? 0.4 : a.mood === 'happy' ? -0.15 : 0); });
    a.talk = Math.max(0, a.talk - dt);
  }
  const SPEED = 3.6;
  function update(dt, player) {
    let door = false;
    for (const a of [...leaving, ...(guest ? [guest] : [])]) {
      const out = a !== guest;
      if (a.wait > 0) { a.wait -= dt; if (!out) continue; pose(a, dt, 0, player); continue; }
      const goal = out ? 0 : total; const moving = Math.abs(goal - a.far) > 0.01;
      a.g.visible = true;
      if (moving) {
        // They stop rather than walk through you.
        const ahead = place({ ...a, far: a.far + (out ? -1.2 : 1.2) }, out, true); const close = Math.hypot(player.x - ahead.x, player.z - ahead.z) < 2.4;
        a.held = close ? (a.held || 0) + dt : 0;
        const near = close && a.held < 5; // nobody waits for ever
        if (!near) a.far = out ? Math.max(0, a.far - SPEED * dt) : Math.min(total, a.far + SPEED * dt);
        a.g.rotation.y = swing(a.g.rotation.y, place(a, out), Math.min(1, dt * 9));
        pose(a, dt, near ? 0 : 1, null); onMove();
        if (a.far < 3.4) door = true;
        if (out && a.far === 0) { leaving.splice(leaving.indexOf(a), 1); drop(a.g); }
      } else {
        a.g.rotation.y = swing(a.g.rotation.y, -Math.PI / 2, Math.min(1, dt * 7));
        if (a.in) { a.in = false; if (a.load) { drop(a.load); a.load = null; onCounter(a.box); } }
        pose(a, dt, 0, player); if (a.mood || a.talk) onMove();
      }
    }
    onDoor(door);
  }
  return {
    group, set, update,
    ready: () => !!guest && !guest.in,
    face: () => (guest ? new THREE.Vector3(guest.g.position.x, FLOOR + 8.05, guest.g.position.z) : null),
    talk(seconds) { if (guest) guest.talk = seconds; },
    // 'happy' or 'cross'
    react(mood) { if (guest) { guest.mood = mood; guest.t = 0; } },
    takesPc(yes) { if (guest) guest.takes = yes; },
  };
}
