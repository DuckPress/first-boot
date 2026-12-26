// Customers coming in, waiting and leaving. Each is made from their name, in person.js, so the same customer always looks the same.
import * as THREE from 'three';
import { model } from './models.js';
import { createPerson } from './person.js';
import { FLOOR } from './room.js';
import { free } from './pcview.js';

// The walk in: along the pavement, through the door, round the end of the counter, and up to it.
const PATH = [[23.6, 20.5], [22.4, 9.4], [20.4, 7.5], [16.9, 7.5], [14, 7.6], [12.3, 9], [11.75, 11]].map(([x, z]) => new THREE.Vector3(x, FLOOR, z));
const lengths = PATH.slice(1).map((p, i) => p.distanceTo(PATH[i])); const total = lengths.reduce((a, b) => a + b, 0);
const DOORSTEP = lengths.slice(0, 3).reduce((a, b) => a + b, 0); // how far along that is the door
const COUNTER_PC = new THREE.Vector3(9, -0.44, 12.75);
const PC_SIZE = 0.5;
const HOLD = { y: 5.8, z: 1.3 }; // where a PC is carried: over the top of the counter
const SPEED = 4.6;

export function createVisitors(scene, { still, onDoor, onMove, onEnter = () => {} }) {
  const group = new THREE.Group(); group.userData.go = 'counter'; scene.add(group);
  let guest = null; const leaving = []; let desk = null; // the PC on the counter
  const drop = (o) => { o.removeFromParent(); free(o); };
  const gone = (a) => { drop(a.g); a.dispose(); };
  // The graphics card needs a moment before it can draw its first person. One stands far below the floor while the title is up, so nobody waits for it later.
  let early = createPerson('Mrs Okafor'); early.g.position.y = -90; scene.add(early.g); let drawn = 0;
  const pcModel = (id) => { const p = model('shelf', id); p.scale.setScalar(PC_SIZE); return p; };
  const onCounter = (id) => { desk = pcModel(id); desk.position.copy(COUNTER_PC); desk.rotation.y = -Math.PI / 2; group.add(desk); onMove(); };
  const clearCounter = () => { if (desk) { drop(desk); desk = null; onMove(); } };
  const carry = (a, id) => { a.load = pcModel(id); a.load.position.set(0, HOLD.y, HOLD.z); a.g.add(a.load); };

  // `want` is who should be standing here: { key, name, box, bringing }. `box` is the case of the PC they bring or collect. Somebody who wants a PC built brings none.
  function set(want, now = false) {
    if (now) { for (const a of [guest, ...leaving]) if (a) gone(a); leaving.length = 0; guest = null; clearCounter(); }
    if (guest?.key === want?.key) return;
    if (guest) {
      // Someone going home with a PC takes it off the counter, or never put it down.
      if (guest.takes && desk) { clearCounter(); if (!guest.load) carry(guest, guest.box); }
      guest.wait = guest.takes || guest.mood ? 0.9 : 0.2; leaving.push(guest); guest = null; clearCounter();
    }
    if (!want) return;
    guest = Object.assign(createPerson(want.name), { key: want.key, box: want.box, far: 0, wait: leaving.length ? 2.4 : 0.35, bringing: want.bringing, takes: !want.bringing, mood: '', t: 0, talk: 0, stride: 0, going: 0, yaw: 0, hands: [new THREE.Vector3(), new THREE.Vector3()].map((at) => ({ at, k: 0 })), in: true });
    guest.g.visible = false; group.add(guest.g);
    if (want.box) { if (want.bringing) carry(guest, want.box); else onCounter(want.box); }
  }
  function place(a, back, only = false) {
    let d = Math.max(0, Math.min(a.far, total)); let i = 0;
    while (i < lengths.length - 1 && d > lengths[i]) { d -= lengths[i]; i++; }
    if (only) return PATH[i].clone().lerp(PATH[i + 1], d / lengths[i]);
    a.g.position.lerpVectors(PATH[i], PATH[i + 1], d / lengths[i]);
    const way = PATH[i + 1].clone().sub(PATH[i]).multiplyScalar(back ? -1 : 1);
    return Math.atan2(way.x, way.z);
  }
  const swing = (from, to, k) => { let d = (to - from) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return from + d * k; };
  const OUT = [[1, -0.7, -0.3], [1, 0.1, -0.7], [1, 0, 0], [1, -1, -0.4]].map((v) => [1, -1].map((s) => new THREE.Vector3(v[0] * s, v[1], v[2])));
  const [HOLDING, HIPS, RAISED, SPEAKING] = OUT; // which way the elbows go
  // Where the hands want to be, for the left and the right: a place, and the way of the elbow. Nothing means they swing along.
  function wants(a, i) {
    const s = i ? -1 : 1; const { t } = a;
    if (a.load) return [[s * 1.36, HOLD.y - 0.6, HOLD.z - 0.1], HOLDING];
    if (a.mood === 'happy' && t < 2.4) return [[s * 1.5, 8.7 + Math.sin(t * 14 + i) * 0.25, 0.7], RAISED];
    if (a.mood === 'cross') return [[s * 0.92, 4.95, 0.3], HIPS];
    if (a.talk > 0 && i) return [[-0.75 + Math.sin(t * 3.1) * 0.25, 5.5 + Math.sin(t * 4.3) * 0.35, 1.55], SPEAKING];
    return null;
  }
  const to = new THREE.Vector3();
  function pose(a, dt, moving, player) {
    a.t += dt; const ease = 1 - Math.exp(-dt * 8); a.going += (moving - a.going) * ease; if (a.going < 0.002) a.going = 0; a.stride += (dt * SPEED) / a.pace; // the feet keep up with the floor
    a.stand(still ? 0 : a.t, a.stride, a.going); const cheer = a.mood === 'happy' && a.t < 2.4;
    a.g.position.y = FLOOR + (cheer && !still ? Math.abs(Math.sin(a.t * 7)) * 0.28 : 0); a.g.updateMatrixWorld(true);
    a.hands.forEach((h, i) => { const want = wants(a, i); if (want) { to.fromArray(want[0]); if (h.k < 0.02) h.at.copy(to); else h.at.lerp(to, ease); h.out = want[1][i]; } h.k += ((want ? 1 : 0) - h.k) * ease; if (h.k > 0.01) a.reach(i ? 'R' : 'L', h.at, h.out, h.k); });
    const at = player && !moving ? Math.max(-1, Math.min(1, swing(0, Math.atan2(player.x - a.g.position.x, player.z - a.g.position.z) - a.g.rotation.y, 1))) : 0;
    a.yaw += (at + (a.mood === 'cross' && a.t < 1.6 ? Math.sin(a.t * 9) * 0.3 : 0) - a.yaw) * ease; a.look(a.yaw, a.talk > 0 && !still ? Math.sin(a.t * 5) * 0.05 : 0);
    a.speak(a.mood === 'cross' ? -0.7 : a.mood ? 1 : 0.35, a.talk > 0 && !still ? Math.abs(Math.sin(a.t * 11)) * 0.75 : 0);
    a.brows.forEach((b, i) => { b.rotation.z = (i ? -1 : 1) * (a.mood === 'cross' ? 0.35 : a.mood === 'happy' ? -0.2 : -0.08); b.position.y = b.userData.y + (a.mood === 'happy' ? 0.008 : 0); });
    a.talk = Math.max(0, a.talk - dt);
  }
  function update(dt, player) {
    if (early && ++drawn > 3) { gone(early); early = null; }
    let door = false; let inside = false;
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
        pose(a, dt, near ? 0 : 1, null); if (a.far > DOORSTEP - 6) inside = true; // out in the street they throw no shadow that anybody sees
        if (Math.abs(a.far - DOORSTEP) < 3.4) door = true;
        if (!out && !a.greeted && a.far > DOORSTEP - 2.5) { a.greeted = true; onEnter(); }
        if (out && a.far === 0) { leaving.splice(leaving.indexOf(a), 1); gone(a); }
      } else {
        a.g.rotation.y = swing(a.g.rotation.y, -Math.PI / 2, Math.min(1, dt * 7));
        if (a.in) { a.in = false; if (a.load) { drop(a.load); a.load = null; onCounter(a.box); } }
        pose(a, dt, 0, player); if (a.mood || a.talk) onMove();
      }
    }
    onDoor(door); if (inside) onMove();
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
