// Drawing, walking and working: everything the player does with the mouse in the 3D world.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { FXAAPass } from 'three/examples/jsm/postprocessing/FXAAPass.js';
import { box, model, drawItem } from './models.js';
import { createPcView, free } from './pcview.js';
import { createRoom, FLOOR } from './room.js';
import { createHands } from './hands.js';
import { createPressView } from './pressview.js';
import { CornerPass, softenShadows } from './effects.js';
import { improveGlow, halos } from './glow.js';
import { drawWorld } from './depth.js';
import { createVisitors } from './visitor.js';
import { createStudio } from './studio.js';
import { texture } from './textures.js';
import { saving, createSharpness, createPace } from './saving.js';
import { layoutOf } from './layout.js';
import { wireEnds } from './benchtop.js';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createScene(canvas, { onAct, onMiss, onHover, onGo, onLook, onPause, onFrame, onSound, onEnter, onSlow, onReady, onPress }) {
  softenShadows(); // before any material is made
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !saving.on, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = !saving.on;
  renderer.shadowMap.autoUpdate = false; // redrawn only when something has moved
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.95;
  renderer.autoClear = false;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 1, 0.1, 160);
  const controls = new OrbitControls(camera, canvas);
  Object.assign(controls, { enablePan: false, minDistance: 4.5, maxDistance: 13.5, minAzimuthAngle: -1.1, maxAzimuthAngle: 1.1, minPolarAngle: 0.7, maxPolarAngle: 1.9, enableDamping: true });
  // Something for metal and glass to reflect.
  const reflections = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment()).texture;
  scene.environment = reflections;

  const room = createRoom(scene);
  let stale = 2; // frames of shadow drawing still owed
  let shadowsAt = 0;
  const waiting = new THREE.Group();
  room.shelf.add(waiting);
  const more = new THREE.Group(); room.shelf2.add(more); // the shelf in the back room takes what the first one has no place for
  const honour = new THREE.Group(); room.annex.add(honour);
  const parcels = new THREE.Group();
  scene.add(parcels);
  const second = new THREE.Group(); // the PC on the second bench
  room.bench2.add(second);
  const TURNED = -0.35; // on a shelf they show some of their front
  const SMALL = 0.5; const FEET = 2.87 * SMALL; // PCs around the room are half the size of the one on the bench, and this is how far their feet are below the middle
  // The player's own PCs, running in the window.
  const windows = [...[-2.25, 2.25].map((z) => [room.plinth, 0, z, Math.PI / 2 - Math.sign(z) * 0.2, 1.56]), ...room.stands.map((x) => [room.annex, x, 23, Math.PI - (x + 6) * 0.045, 3.16])].map(([home, x, z, turn, high], i) => {
    const v = createPcView(home, { still, desk: false, whole: true });
    v.group.position.set(x, FLOOR + high + FEET, z); v.group.rotation.y = turn; v.group.scale.setScalar(SMALL); v.group.userData.go = `show:${i}`;
    return { v, pc: null };
  });

  // ---------- The PC on the bench ----------
  const pcView = createPcView(scene, { still, lit: true, wireEnds });
  const pcGroup = pcView.group; const pressing = createPressView(pcView, { box }); // memory or a card on its way into its slot
  pcGroup.userData.go = 'bench';
  pcGroup.position.y = 0.52; // feet on the mat
  const moving = [];
  let onBench = null; let seenFrom = 0; let cameFrom = 0; let spin = 0; // how much of a turn is still to come
  let drawnPc = '';
  function setPc(shown, targets, light, focus, back = false) {
    const pc = [shown, targets, light, focus, view !== 'bench', back]; const same = JSON.stringify(pc); // from across the room it can be a few large shapes
    if (same === drawnPc && shown === onBench) return; // typing a search must not rebuild the PC on the bench
    drawnPc = same;
    pcView.set(...pc); stale = 2; if (!pc[0]) return;
    if (pcView.side !== seenFrom) { spin = !still && onBench === pc[0] ? 1 : 0; cameFrom = seenFrom; seenFrom = pcView.side; }
    onBench = pc[0]; if (spin) swing();
  }
  const swing = () => { pcView.face(seenFrom + (cameFrom - seenFrom) * spin * spin * (3 - 2 * spin)); const wires = pcView.wires(); if (wires) wires.visible = !spin; }; // the wires stay where they are while the PC turns, so they are not drawn meanwhile

  // A part that was just fitted slides in, and one that was just removed floats out.
  function slide(slot, out) {
    const g = pcView.part(slot);
    if (!g || still) return;
    const away = seenFrom && !out ? -1 : 1; // seen from behind, forwards is the other way
    if (out) { scene.attach(g); g.traverse((o) => { if (!o.material?.userData.shared) o.material?.emissive?.set(0); }); }
    moving.push({ g, out, away, from: g.position.clone(), t: 0 });
  }

  const tag = (parent, name, w, x, y, z) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.4375), new THREE.MeshStandardMaterial({ map: texture('tag', name), roughness: 0.9 })); m.position.set(x, y, z); m.receiveShadow = true; parent.add(m); };
  // A box from the post. Holding E runs a knife along the tape, and then the flaps come up: `k` goes from 0 to 1.
  const lids = new Map();
  function parcel({ shop }, y, z) {
    const g = new THREE.Group(); g.position.set(-12.2, y, z); g.scale.setScalar(1.5); parcels.add(g); const card = { tex: 'card', tile: 1.6, rough: 0.95, round: 0 };
    box(g, 1.4, 1.06, 1.3, 0xffffff, 0, -0.02, 0, { ...card, round: 0.03 }); box(g, 1.3, 0.01, 1.2, 0x2a1f15, 0, 0.515, 0, { rough: 1, round: 0 }); tag(g, shop, 0.95, 0.1, -0.12, 0.665);
    const flaps = [-1, 1].map((s) => { const f = new THREE.Group(); f.position.set(s * 0.7, 0.535, 0); g.add(f); box(f, 0.695, 0.025, 1.3, 0xffffff, -s * 0.348, 0, 0, card); return f; });
    const tape = box(g, 0.25, 0.012, 1.31, 0xd8b98a, 0, 0.555, 0, { rough: 0.4, round: 0 });
    return { g, open(k) { const cut = Math.min(1, k / 0.65); tape.scale.z = Math.max(0.001, 1 - cut); tape.position.z = -0.655 * cut; const up = Math.max(0, (k - 0.65) / 0.35); flaps.forEach((f, i) => { f.rotation.z = (i ? -1 : 1) * up * 2.1; }); stale = 2; } };
  }
  // A closed PC, or the box of parts for one that is still to be built.
  function waitingPc(caseId, name) {
    const g = new THREE.Group(); if (name) { const b = caseId ? new THREE.Box3().setFromObject(model('shelf', caseId)) : null; const wide = b ? Math.min(2.3, (b.max.x - b.min.x) * 0.9, (b.max.y - b.min.y) * 1.8) : 2.3; tag(g, name, wide, b && wide < 2.3 ? (b.min.x + b.max.x) / 2 : 0, b ? Math.min(0.2, b.max.y - wide * 0.24) : 0.2, (b ? b.max.z : 1.3) + 0.03); } // small cases have small tags
    if (caseId) g.add(model('shelf', caseId)); else box(g, 4.4, 4.6, 2.6, 0xffffff, 0, -0.57, 0, { tex: 'card', tile: 2, rough: 0.95, round: 0.05 });
    return g;
  }
  let doorOpen = false; let wasReady = false; let gaze = null;
  const visitors = createVisitors(scene, { still, onDoor(open) { doorOpen = open; }, onMove() { stale = Math.max(stale, 1); }, onEnter });
  // ---------- Getting ready ----------
  // The first time the graphics card meets a shape or a kind of surface it needs a moment. So everything stands far below the floor for two pictures
  // before anybody looks at it: samples of every surface while the title is up, and the parts of every PC that may come in today, one by one, overnight or at the desk.
  const early = new THREE.Group(); early.position.y = -90; scene.add(early); const chores = []; const met = new Set(); let turnOf = 0;
  const below = (thing) => { early.add(thing); thing.userData.left = 2; thing.traverse((o) => { o.frustumCulled = false; }); };
  function chore() {
    for (const t of [...early.children]) if (t.userData.left-- <= 0) { t.removeFromParent(); free(t); }
    if (chores.length && (['title', 'desk', 'door'].includes(view) || ++turnOf % 4 === 0)) { const from = performance.now(); do chores.shift()(); while (onReady && chores.length && performance.now() - from < 40); } // behind the shutter nobody sees a late picture
    if (!chores.length && !early.children.length) { onReady?.(); onReady = null; } // once, when the start screen has nothing left to wait for
  }
  function prepare(pc) {
    const L = layoutOf(pc);
    for (const [slot, p] of Object.entries(pc.parts)) for (const as of slot === 'case' && p ? ['case', 'shelf', 'panel'] : [slot]) {
      const key = p && `${as} ${p.id} ${p.at} ${L.key}`; if (!p || p.kb || met.has(key)) continue;
      met.add(key); chores.push(() => below(model(as, p.id, p.at, L)));
    }
  }
  // `looks` are PCs with everything a player may see on one: dust, tubes, and spots that light up.
  function warm(looks) {
    chores.push(() => { if (hopeless()) onSlow(); }); // first, because a change of quality in the middle of play would freeze the game for seconds
    for (const [pc, targets] of looks) chores.push(() => { const g = new THREE.Group(); createPcView(g, { still }).set(pc, targets, 'ok'); below(g); stale = 2; });
    chores.push(() => {
      const g = new THREE.Group(); for (const id of ['brick750', 'pika60', 'swift16', 'tower', 'gale']) drawItem(g, id); box(g, 1, 1, 1, 0x888888); box(g, 1, 1, 1, 0xffffff, 0, 0, 0, { tex: 'card' });
      renderer.setRenderTarget(saving.on ? null : composer.renderTarget1); renderer.compile?.(g, hands.camera, hands.scene); renderer.setRenderTarget(null); studio.warm(g); free(g);
    });
    chores.push(() => { arrived = true; }); // and what lies behind the camera
  }
  let drawnRoom = '';
  function setRoom({ pcs, boxes, spare = null, shown = [], keepsake = null, dark = false }) {
    windows.forEach((w, i) => { const pc = shown[i] || null; if (w.pc !== pc || w.dark !== dark) { stale = 2; w.pc = pc; w.dark = dark; w.v.set(pc && { ...pc, on: !dark }); w.v.shine(0); } });
    const same = JSON.stringify([pcs, boxes, spare, keepsake, room.annex.visible, room.store.visible]); if (same === drawnRoom) return;
    drawnRoom = same; stale = 2;
    free(second); second.clear();
    second.userData.go = spare ? `job:${spare.id}` : undefined;
    if (spare) { second.add(waitingPc(spare.box, spare.name)); second.scale.setScalar(SMALL); second.position.y = FEET - 2.405; }
    free(waiting); waiting.clear(); free(more); more.clear();
    parcelsOut = boxes.length > 0;
    pcs.forEach(({ id, box: caseId, name }, i) => {
      const g = waitingPc(caseId, name);
      g.userData.go = `job:${id}`;
      g.scale.setScalar(SMALL); g.rotation.y = TURNED;
      const n = i % 6; g.position.set(n % 2 ? 1.6 : -1.6, [-0.64, -4.04, 2.76][Math.floor(n / 2)], 0);
      (i < 6 ? waiting : more).add(g);
    });
    free(honour); honour.clear();
    if (keepsake) {
      // It has the top of the shelf to itself, until there is a showroom to put it in.
      const next = room.annex.visible; const g = waitingPc(keepsake); g.scale.setScalar(SMALL); (next ? honour : room.store.visible ? more : waiting).add(g);
      if (next) { g.position.set(1.4, FLOOR + 4.42, 17.3); g.rotation.y = -2.2; box(honour, 1.9, 3, 1.9, 0xffffff, 1.4, FLOOR + 1.5, 17.3, { tex: 'wood', tone: 0xb98652, tile: 5, rough: 0.6 }); } else { g.position.set(0, 2.76, 0); g.rotation.y = TURNED; }
    }
    if (hold?.target.kind === 'box') stopHold();
    free(parcels); parcels.clear(); lids.clear();
    // Two piles by the window, the one stretch of floor that is in full view from the door. Whichever box you look at, the one on top of its pile is opened first.
    const out = boxes.slice(0, 6);
    out.forEach((b, i) => {
      const p = parcel(b, FLOOR + 0.83 + Math.floor(i / 2) * 1.67, 8.2 + (i % 2) * 2.2); lids.set(`box:${b.id}`, p);
      p.g.userData.go = `box:${out.filter((_, n) => n % 2 === i % 2).at(-1).id}`;
    });
  }

  // ---------- The hammer ----------
  // Every swing knocks pieces out of the wall. They fall, bounce once and are swept up.
  const rubble = [];
  function smash(id, k) {
    const wall = room.marks[id]; if (!wall) return; hands.swing(); stale = 2; const mid = new THREE.Vector3(); wall.getWorldPosition(mid); wall.rotation.z = (k % 0.5 ? 1 : -1) * 0.012;
    { const x = (k - 0.6) * 2.4; const h = box(wall, 0.9 + k * 0.7, 0.7 + k * 0.9, 0.03, 0x2a2521, x, 0.5 - k, -0.06, { rough: 1, round: 0 }); h.rotation.z = k * 2; } // a hole, with the dark behind it
    for (let i = 0; i < (still ? 0 : 8 + k * 14); i++) { const s = 0.18 + Math.random() * 0.34; const m = box(scene, s, s * 0.8, s * 0.6, i % 3 ? 0xd9d2c4 : 0xa9604a, mid.x + (Math.random() - 0.5) * 3, mid.y + (Math.random() - 0.5) * 3, mid.z - 0.3, { rough: 1, round: 0 }); m.castShadow = false; rubble.push({ m, v: new THREE.Vector3((Math.random() - 0.5) * 5, 2 + Math.random() * 4, -2 - Math.random() * 5), t: 0 }); }
  }
  function fall(dt) {
    for (const r of [...rubble]) { r.t += dt; r.v.y -= 22 * dt; r.m.position.addScaledVector(r.v, dt); r.m.rotation.x += dt * 5; r.m.rotation.z += dt * 3; if (r.m.position.y < FLOOR + 0.15) { r.m.position.y = FLOOR + 0.15; r.v.set(r.v.x * 0.4, Math.abs(r.v.y) * 0.25, r.v.z * 0.4); } if (r.t > 2.2) { rubble.splice(rubble.indexOf(r), 1); r.m.removeFromParent(); r.m.geometry.dispose(); } }
  }

  // ---------- Walking ----------
  const EYE = FLOOR + 8.3;
  const SPEED = 9;
  const player = { x: 0, z: 11, yaw: 0, pitch: -0.16 };
  // Where you end up standing when you step away from the bench or the desk.
  const STAND = { bench: { x: 0, z: 7.4, yaw: 0, pitch: -0.26 }, desk: { x: -8.4, z: 4.9, yaw: 0.45, pitch: -0.22 } };
  const SOLID = [[-4.8, 4.8, -3.7, 2.6], [-14.6, -7.6, -3.6, 2.4], [6.4, 12.8, -5, -2.1], [8, 10, 9.1, 14.1], [13.3, 17, 11.7, 15], [-16.6, -14.2, -5, -2.4], [-7.6, -4.8, -3.7, -1.4]]; // bench, desk, shelf, counter, armchair, coat stand, desk chair
  const PARCELS = [-13.3, -11.1, 7.2, 11.4]; const BENCH2 = [-4.4, 2, 11.2, 14.6]; const DISPLAY = [14.9, 17, -5, 4.8]; const STANDS = [13.7, 17, -5, 4.8];
  const BACK = [[8.3, 14.9, 21.9, 25]]; const WET = [13.8, 17, 16.4, 22.4]; const KEPT = [0.5, 2.3, 16.4, 18.2]; const PILLARS = [[-3.9, -2.9, 14.6, 15.7], [4.9, 5.9, 14.6, 15.7]];
  const BODY = 1.1;
  const REACH = 11;
  let parcelsOut = false;
  const keys = new Set();
  let stick = { x: 0, y: 0 };
  let stride = 0;
  let walking = 0;
  // The workshop, and through the archway to the shop next door.
  const within = (x, z, x0, x1, z0, z1) => x > x0 && x < x1 && z > z0 && z < z1;
  const outdoors = () => player.x > 17.2; // the doorway, and the pavement in front of the shop and its neighbours
  const inside = (x, z) => within(x, z, -15.8, 15.6, -3.6, 13.6) || within(x, z, 15, 19.4, 6.3, 8.7) || within(x, z, 18.7, 27.4, -8, 18)
    || (room.annex.visible && (within(x, z, -10.1, -6.9, 13, 17.5) || within(x, z, -13.9, 1.9, 16.5, 20.4)))
    || (room.store.visible && (within(x, z, 4.1, 6.3, 13, 17.5) || within(x, z, 4.4, 15.9, 16.5, 23.8)))
    || (room.whole && (within(x, z, -10.1, 12.1, 13, 17.5) || within(x, z, 1.5, 5, 16.5, 20.4)));
  const blocked = (x, z) => !inside(x, z)
    || [...SOLID, ...(parcelsOut ? [PARCELS] : []), ...(room.bench2.visible ? [BENCH2] : []), ...(room.front.solid ? [room.plinth.visible ? STANDS : DISPLAY] : []), ...(room.store.visible ? BACK : []), ...(room.wet && room.store.visible ? [WET] : []), ...(room.whole ? PILLARS : []), ...(honour.children.length ? [KEPT] : [])].some(([x0, x1, z0, z1]) => x > x0 - BODY && x < x1 + BODY && z > z0 - BODY && z < z1 + BODY);
  const facing = () => new THREE.Vector3(-Math.sin(player.yaw) * Math.cos(player.pitch), Math.sin(player.pitch), -Math.cos(player.yaw) * Math.cos(player.pitch));
  const eye = () => new THREE.Vector3(player.x, EYE + (still ? 0 : Math.abs(Math.sin(stride)) * 0.14 * walking), player.z);
  function turn(dx, dy) {
    player.yaw -= dx;
    player.pitch = Math.max(-1.2, Math.min(1.1, player.pitch - dy));
  }
  function walk(dt) {
    const on = (...codes) => (codes.some((c) => keys.has(c)) ? 1 : 0);
    turn((on('ArrowRight') - on('ArrowLeft')) * dt * 2, 0);
    let ahead = on('KeyW', 'ArrowUp') - on('KeyS', 'ArrowDown') - stick.y;
    let side = on('KeyD') - on('KeyA') + stick.x;
    const size = Math.hypot(ahead, side);
    if (size > 1) { ahead /= size; side /= size; }
    const pace = SPEED * (on('ShiftLeft', 'ShiftRight') ? 1.6 : 1); // the shop can grow to three times its size
    const dx = (-Math.sin(player.yaw) * ahead + Math.cos(player.yaw) * side) * pace * dt;
    const dz = (-Math.cos(player.yaw) * ahead - Math.sin(player.yaw) * side) * pace * dt;
    const { x, z } = player;
    // A parcel can land where you stand, so someone already inside a solid may always walk out.
    const stuck = blocked(x, z);
    if (stuck ? inside(x + dx, z) : !blocked(x + dx, z)) player.x += dx;
    if (stuck ? inside(player.x, z + dz) : !blocked(player.x, z + dz)) player.z += dz;
    const moved = Math.hypot(player.x - x, player.z - z) / (pace * dt || 1);
    walking += (Math.min(moved, 1) - walking) * Math.min(dt * 10, 1);
    const foot = Math.floor(stride / Math.PI);
    stride += dt * pace * walking;
    if (Math.floor(stride / Math.PI) !== foot) onSound(outdoors() ? 'pavement' : 'step');
  }

  // ---------- Camera ----------
  const VIEWS = { small: [[0.8, -0.05, 5.9], [-0.3, -1.2, 0]], smallback: [[0.8, 0.3, 6.1], [0.35, -1.25, 0]], bench: [[1.9, 1.9, 11.2], [0, 0.42, 0]], mat: [[0.7, 3.4, 8.4], [-0.3, -1.75, 1.3]], back: [[1.5, 2.6, 10.6], [0.35, 0, 0]], screen: [[1.1, 2.7, 14.6], [0, 1.35, -0.5]], desk: [[-8.6, 0.2, 5], [-11, -0.9, -0.8]], door: [[13.4, 2.1, 9.6], [-5, -0.6, 0.6]], title: [[7.8, 2, 11.2], [-2.2, 0.7, 0]] };
  const GLASS = { w: 3.5, h: 2.05 }; const HALF_DESK = Math.tan((42 * Math.PI) / 360);
  const deskDistance = () => Math.max(GLASS.h / 0.8, GLASS.w / 0.94 / camera.aspect) / (2 * HALF_DESK);
  let view = 'room'; let stance = 'bench'; // where you stand at the bench: it can be a PC, its back, the screen above it, or something lying on the mat
  let glide = null; let arrived = false; // whether the next picture is the first one in the shop today
  function setView(name, now) {
    if (view === name && !now) return;
    if (hold) stopHold(); // nobody finishes a screw from across the room
    if (name === 'room' && ['title', 'door'].includes(view)) arrived = true;
    view = name;
    let p; let t;
    if (name === 'room') { stride = 0; walking = 0; p = eye(); t = p.clone().add(facing().multiplyScalar(8)); } else {
      Object.assign(player, STAND[name] || { x: 10.4, z: 6.4, yaw: 1.05, pitch: -0.12 }); // the title and the door both start the day just inside, clear of the way in
      if (stance === 'press' && pressing.on) VIEWS.press = pressing.from();
      [p, t] = VIEWS[name === 'bench' ? stance : name].map((v) => new THREE.Vector3(...v));
      // Pull back on narrow screens so the whole PC stays in frame.
      p.sub(t).multiplyScalar(Math.min(Math.max(1, 1.05 / camera.aspect), 1.8)).add(t);
      if (name === 'bench') p.sub(t).clampLength(0, controls.maxDistance).add(t); // no further than the mouse wheel goes, or the picture jumps once it is there
      // At the desk, look at the monitor square on, so the page can lie exactly over its glass.
      if (name === 'desk') { room.monitor.getWorldPosition(t); p.copy(room.monitor.getWorldDirection(new THREE.Vector3())).multiplyScalar(deskDistance()).add(t); }
    }
    keys.clear();
    controls.enabled = false;
    onLook(null);
    looking = null;
    glide = { p0: camera.position.clone(), t0: controls.target.clone(), f0: camera.fov, p, t, f: name === 'room' ? (camera.aspect < 0.8 ? 76 : 62) : name === 'door' || name === 'title' ? 55 : 42, k: now || still ? 1 : 0 };
  }
  function resize() {
    const { clientWidth: w, clientHeight: h } = canvas.parentElement;
    renderer.setSize(w, h, false);
    composer.setPixelRatio(renderer.getPixelRatio() * share); composer.setSize(w, h);
    camera.aspect = w / h;
    hands.camera.aspect = w / h;
    hands.camera.updateProjectionMatrix();
    setView(view, true);
  }
  new ResizeObserver(resize).observe(canvas.parentElement);

  // ---------- Pointer ----------
  const ray = new THREE.Raycaster();
  function toScreen(x, y) {
    const r = canvas.getBoundingClientRect();
    return { x: ((x - r.left) / r.width) * 2 - 1, y: 1 - ((y - r.top) / r.height) * 2 };
  }
  const aim = (e) => ray.setFromCamera(new THREE.Vector2(...Object.values(toScreen(e.clientX, e.clientY))), camera);
  const up = (o, key) => { while (o && o.userData[key] === undefined) o = o.parent; return o?.userData[key]; };
  const shows = (o) => { while (o?.visible) o = o.parent; return !o; }; // a thing in a hidden group is hidden too, but the ray does not know
  function targetAt(e) {
    aim(e);
    return pcView.pick(ray);
  }
  // The screen, the lamp and the radio on the bench. The PC in front of them comes first.
  function thingAt(e) { aim(e); const hit = ray.intersectObjects([room.bench, pcGroup], true).find((h) => shows(h.object)); const go = hit && up(hit.object, 'go'); return ['screen', 'lamp', 'radio'].includes(go) ? { kind: 'thing', slot: go, i: 0, label: '' } : null; }
  function slotAt(e) { aim(e); return up(ray.intersectObject(pcGroup, true).find((h) => shows(h.object))?.object, 'slot'); }
  // What the player is looking at in the room, if it is close enough to use.
  function placeAt(at, reach = REACH) {
    ray.setFromCamera(new THREE.Vector2(at.x, at.y), camera); ray.far = reach; // what is too far away need not be looked through
    const hit = ray.intersectObjects([...room.targets, room.looks, visitors.group, pcGroup, parcels], true).find((h) => shows(h.object)); ray.far = Infinity;
    return hit ? up(hit.object, 'go') : null;
  }
  let looking = null;
  function use() {
    if (view !== 'room' || glide || !looking) return;
    if (looking.startsWith('box:')) { const r = canvas.getBoundingClientRect(); startHold({ kind: 'box', go: looking, label: 'Cutting the tape' }, r.left + r.width / 2, r.top + r.height / 2); return; }
    hands.reach({ x: 0, y: -0.1 }, 'press'); onGo(looking);
  }
  // Some browsers refuse to capture the mouse. Dragging to look still works there, and the click counts as a use.
  const locked = () => document.pointerLockElement === canvas;
  function lock(refused) { Promise.resolve(canvas.requestPointerLock?.()).catch(refused || (() => {})); }
  let letGo = false;
  function unlock() { if (locked()) { letGo = true; document.exitPointerLock(); } }
  // Losing the mouse without asking means the player pressed Esc or switched windows.
  // Capturing takes a moment, so it can arrive after a pop-up has opened. Then it is let go again at once.
  document.addEventListener('pointerlockchange', () => { if (locked()) { if (busy()) unlock(); return; } if (!letGo && !busy()) onPause(); letGo = false; });
  let mouseSpeed = 1;
  const busy = () => view !== 'room' || document.querySelector('dialog[open]');
  addEventListener('keydown', (e) => {
    if (busy() || e.ctrlKey || e.metaKey || e.altKey || !/^(Key[WASD]|Arrow\w+|Shift\w+)$/.test(e.code)) return;
    e.preventDefault();
    keys.add(e.code);
  });
  addEventListener('keyup', (e) => { keys.delete(e.code); if (e.code === 'KeyE' && hold?.target.kind === 'box') stopHold(); });
  addEventListener('blur', () => keys.clear());

  const HELD = ['screw', 'fill']; // done by holding on, not by clicking
  let hold = null;
  let down = null;
  function startHold(target, x, y) { hold = { target, x, y, k: 0 }; }
  function stopHold() { if (hold?.target.kind === 'box') { lids.get(hold.target.go)?.open(0); hands.setTool('none'); } else if (hold && onBench) { const s = pcView.screw(hold.target); const p = hold.target.slot === 'panel' ? onBench.panel : onBench.parts[hold.target.slot]; if (s?.userData.body && !p?.screws[hold.target.i]) s.userData.body.visible = false; } hold = null; onHover(null); }
  canvas.addEventListener('pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY };
    if (view === 'room' && !locked()) canvas.setPointerCapture(e.pointerId); // a drag may leave the canvas
    if (view === 'room' && locked() && looking?.startsWith('box:')) { down = null; use(); return; } // held down, like a screw
    if (view !== 'bench') return;
    if (pressing.on) { if (e.pointerType !== 'touch') onPress('down'); return; }
    const t = targetAt(e);
    if (HELD.includes(t?.kind)) { controls.enabled = false; down = null; startHold(t, e.clientX, e.clientY); } // letting go is not a click
  });
  addEventListener('pointerup', (e) => {
    if (hold) stopHold();
    if (!glide) controls.enabled = view === 'bench' && !pressing.on;
    if (pressing.on) { down = null; onPress('up'); return; }
    if (!down || e.target !== canvas) { down = null; return; }
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    down = null;
    if (moved > 7) return;
    if (view === 'room') {
      if (e.pointerType === 'touch') { const at = toScreen(e.clientX, e.clientY); const go = placeAt(at) || (placeAt(at, Infinity) && 'far'); if (go) onGo(go); } else if (locked()) use(); else lock(use);
      return;
    }
    if (view !== 'bench') return;
    const t = targetAt(e);
    if (t && !HELD.includes(t.kind)) onAct(t);
    else if (!t) { const thing = thingAt(e); const slot = !thing && slotAt(e); if (thing) onGo(thing.slot); else if (slot) onMiss(slot); }
  });
  addEventListener('pointercancel', () => { down = null; if (hold) stopHold(); if (pressing.on) onPress('up'); if (!glide) controls.enabled = view === 'bench' && !pressing.on; });
  canvas.addEventListener('pointermove', (e) => {
    if (view === 'room') {
      if (locked()) turn(e.movementX * 0.0024 * mouseSpeed, e.movementY * 0.0024 * mouseSpeed);
      else if (down) { turn((down.lastX - e.clientX) * 0.005, (down.lastY - e.clientY) * 0.005); down.lastX = e.clientX; down.lastY = e.clientY; }
      canvas.style.cursor = '';
      return;
    }
    if (view !== 'bench') return;
    hands.follow(toScreen(e.clientX, e.clientY));
    // The part follows the mouse along its slot, and a finger that drags it.
    if (pressing.on) { if (e.pointerType !== 'touch' || down) { const [x, y] = pressing.way(camera, canvas.clientWidth, canvas.clientHeight); onPress('move', (e.movementX * x + e.movementY * y) / (x * x + y * y)); } return; }
    if (hold || e.buttons || e.pointerType === 'touch') return;
    pointed = e;
  });
  // Looking for what is under the mouse goes through the whole PC, so it happens once for every picture and not for every movement.
  let pointed = null;
  function hover() {
    const e = pointed; pointed = null; if (!e || view !== 'bench' || hold) return;
    const t = targetAt(e) || thingAt(e); const slot = t ? null : slotAt(e);
    canvas.style.cursor = t ? 'pointer' : 'grab';
    onHover(t || slot ? { target: t, slot, x: e.clientX, y: e.clientY } : null);
  }
  canvas.addEventListener('pointerleave', () => { pointed = null; if (!hold) onHover(null); });

  const hands = createHands({ still, drawItem, reflections });
  // Everything goes through the composer, except in compatibility mode: that smooths the edges once, on the finished picture. High quality adds shade in the
  // corners, sunbeams, and a glow round anything brighter than white.
  let fancy = false;
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, depthTexture: new THREE.DepthTexture(1, 1) }));
  const world = new RenderPass(scene, camera); world.render = (_, __, target) => { renderer.setRenderTarget(target); renderer.clear(); drawWorld(renderer, scene, camera); };
  const handsPass = new RenderPass(hands.scene, hands.camera);
  handsPass.clear = false; handsPass.clearDepth = true;
  const bloom = improveGlow(new UnrealBloomPass(new THREE.Vector2(256, 256), 0.55, 0.6, 1.05));
  const corners = new CornerPass(camera, room.sun, room.windowAt);
  for (const pass of [world, corners, handsPass, bloom, new OutputPass(), new FXAAPass()]) composer.addPass(pass);
  // Asks the graphics card how long it was busy, and draws a little smaller for as long as it cannot keep up. Not every browser can tell.
  let pace = createPace(); let share = 1; let asked = null; const timer = renderer.getContext?.()?.getExtension?.('EXT_disjoint_timer_query_webgl2');
  function timed(render, each) {
    const gl = timer && renderer.getContext();
    if (asked && gl.getQueryParameter(asked, gl.QUERY_RESULT_AVAILABLE)) {
      const next = gl.getParameter(timer.GPU_DISJOINT_EXT) || view === 'title' || view === 'desk' ? share : pace(each, gl.getQueryParameter(asked, gl.QUERY_RESULT) / 1e6);
      gl.deleteQuery(asked); asked = null; if (next !== share) { share = next; composer.setPixelRatio(renderer.getPixelRatio() * share); }
    }
    if (!gl || asked) return render();
    asked = gl.createQuery(); gl.beginQuery(timer.TIME_ELAPSED_EXT, asked); render(); gl.endQuery(timer.TIME_ELAPSED_EXT);
  }
  // Whether high quality is hopeless here: under 28 pictures a second, even at the 70% that `timed` may go down to. Firefox has no timer, so it always
  // draws at full size. Reading one dot back makes the browser wait until the card is done. A card that was idle needs a moment to wake up, so it gets
  // a second, and one quick picture is enough. The bench takes about twice as long to draw as the title screen, so the limits are half of what they mean.
  function hopeless() {
    const gl = renderer.getContext?.(); if (!fancy || view !== 'title' || !gl?.readPixels) return false;
    const dot = new Uint8Array(4); const draw = () => { composer.render(); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, dot); return performance.now(); };
    handsPass.enabled = false; const start = draw(); // the first one gets everything ready
    for (let from = start; from - start < 1000;) { const now = draw(); if (now - from <= (timer ? 34 : 20)) return false; from = now; }
    return true;
  }
  let lookTimer = 0; let low = 0;
  let holdTime = 0.6;
  let last = performance.now();
  let drawn = 0; // when the last picture was made, or 0 when a new one is needed at once
  let sharp = 0.75; const sharpness = createSharpness(sharp);
  function keepUp(ms) { const next = sharpness(ms); if (next !== sharp) { sharp = next; renderer.setPixelRatio(sharp); } }
  renderer.setAnimationLoop((now) => {
    if (saving.on && drawn && now - last < 28) return;
    if (saving.on) keepUp(Math.min(now - last, 200));
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    onFrame(dt); hover(); if (rubble.length) fall(dt);
    if (hold?.target.kind === 'box') {
      const { go } = hold.target; const from = hold.k; hold.k += dt / 0.9; lids.get(go)?.open(Math.min(1, hold.k)); if (!from || (from < 0.65 && hold.k >= 0.65)) onSound(from ? 'part' : 'tape');
      onHover({ target: hold.target, x: hold.x, y: hold.y, progress: Math.min(hold.k, 1) }); hands.setTool('knife'); hands.reach({ x: 0.02, y: 0.12 - 0.5 * Math.min(1, hold.k / 0.65) }, 'slice');
      if (hold.k >= 1) { hold = null; hands.setTool('none'); onHover(null); onGo(go); } else if (looking !== go) stopHold();
    } else if (hold) {
      hold.k += dt / holdTime;
      hold.click = (hold.click || 0) + dt;
      if (hold.click > 0.055 && hold.target.kind === 'screw') { hold.click = 0; onSound('ratchet'); }
      onHover({ target: hold.target, x: hold.x, y: hold.y, progress: Math.min(hold.k, 1) });
      const s = pcView.screw(hold.target); if (s?.userData.body) s.userData.body.visible = true;
      if (s && !still) s.rotation.z += dt * 14;
      hands.reach(toScreen(hold.x, hold.y), hold.target.kind === 'fill' ? 'push' : 'turn');
      if (hold.k >= 1) { const t = hold.target; hold = null; onHover(null); onAct(t); }
    }
    const beat = still ? 0.2 : 0.15 + 0.1 * Math.sin(now / 220);
    pcView.pulse(beat);
    if (!still) { pcView.spin(dt * 16); room.fall(dt * 2.4); room.breathe(now); for (const w of windows) if (w.pc && !saving.on) { w.v.spin(dt * 12); w.v.shine(now); } }
    if (spin) { spin = Math.max(0, spin - dt / 0.5); swing(); stale = 2; }
    if (moving.length) stale = 2;
    for (const m of [...moving]) {
      m.t = Math.min(m.t + dt / 0.28, 1);
      const k = m.out ? m.t ** 2 : (1 - m.t) ** 2;
      m.g.position.set(m.from.x, m.from.y + k * 0.6, m.from.z + k * 4 * m.away);
      if (m.t === 1) { moving.splice(moving.indexOf(m), 1); if (m.out) { scene.remove(m.g); free(m.g); } }
    }
    if (glide) {
      glide.k = Math.min(glide.k + dt / 0.7, 1);
      const k = glide.k * glide.k * (3 - 2 * glide.k);
      camera.position.lerpVectors(glide.p0, glide.p, k);
      controls.target.lerpVectors(glide.t0, glide.t, k);
      camera.fov = glide.f0 + (glide.f - glide.f0) * k;
      camera.updateProjectionMatrix();
      camera.lookAt(controls.target);
      if (glide.k === 1) { glide = null; controls.enabled = view === 'bench' && !pressing.on; }
    } else if (view === 'bench') { if (!pressing.on) controls.update(); }
    else if (view === 'title' && !still) { const [p] = VIEWS.title; camera.position.set(p[0] + Math.sin(now / 9000) * 3.2, p[1] + Math.sin(now / 13000) * 0.5, p[2]); camera.lookAt(controls.target); }
    else if (view === 'room') {
      if (busy()) keys.clear();
      if (gaze) {
        const d = gaze.clone().sub(camera.position); const k = 1 - Math.exp(-dt * 7);
        const yaw = Math.atan2(-d.x, -d.z) - player.yaw; const pitch = Math.atan2(d.y - 0.9, Math.hypot(d.x, d.z)) - player.pitch;
        const near = Math.atan2(Math.sin(yaw), Math.cos(yaw));
        turn(-near * k, -pitch * k);
        if (Math.abs(near) + Math.abs(pitch) < 0.01) gaze = null;
      }
      walk(dt);
      camera.position.copy(eye());
      controls.target.copy(camera.position).add(facing().multiplyScalar(8));
      camera.lookAt(controls.target);
      lookTimer -= dt;
      if (lookTimer <= 0) {
        // Looking over the top of something still counts, so nobody has to stare at the floor. One look for each picture: four at once made it late.
        const seen = placeAt({ x: 0, y: -0.3 * low }); low = seen || low === 3 ? 0 : low + 1;
        if (!low) { lookTimer = 0.08; if (seen !== looking) { looking = seen; onLook(looking); } }
      }
    }
    visitors.update(dt, camera.position);
    if (room.swing(doorOpen || (view === 'room' && Math.hypot(player.x - 17, player.z - 7.5) < 3.4), dt)) stale = Math.max(stale, 1);
    if (visitors.ready() !== wasReady) { wasReady = visitors.ready(); if (view === 'room') onLook(looking); }
    pcView.shine(now); if (view !== 'desk') pcView.flow(still ? 0 : now);
    second.visible = view !== 'bench'; // the bench camera can swing back this far
    // At the desk the page covers the monitor, and only the wall behind it shows. A few pictures a second are plenty.
    if (view === 'desk' && !glide && drawn && now - drawn < 150) return;
    drawn = now;
    if (stale > 0) { renderer.shadowMap.needsUpdate = true; stale--; } // before the chores: until there are shadows once, the graphics card refuses to draw the room, and `hopeless` would time an empty picture
    chore();
    // Whoever walks in has a quick look round before the first picture. Otherwise the game stops for a moment, several times, when they first turn round.
    if (arrived) { arrived = false; for (let i = 0; i < 4; i++) { camera.rotateOnWorldAxis(camera.up, Math.PI / 2); if (i < 3) { if (saving.on) { renderer.clear(); renderer.render(scene, camera); } else composer.render(); } } }
    const showHands = view === 'room' || view === 'bench';
    if (showHands) hands.update(dt, { walking: view === 'room' ? walking : 0, stride, turning: !!hold && hold.target.kind !== 'box', low: view === 'bench' });
    // At the bench the corners stay lighter, because you need to see into the case to work.
    if (!saving.on) { corners.strength = view === 'bench' ? 0.55 : 1; handsPass.enabled = showHands; timed(() => composer.render(), dt * 1000); return; }
    renderer.clear();
    renderer.render(scene, camera);
    if (showHands) { renderer.clearDepth(); renderer.render(hands.scene, hands.camera); }
  });
  // Photos are taken on the game's own canvas, so the next picture has to follow at once.
  const shot = (take) => (...what) => { drawn = 0; return take(...what); };
  const studio = createStudio(renderer, reflections); let lastFit = null;
  resize();

  return {
    smash, prepare, warm, setPc, setRoom, setView, slide, startHold, stopHold, use, lock, unlock,
    // The sun creeps. Its shadows are drawn again every few minutes on the clock, and not for each of them.
    setClock(light, shown) { room.setClock(light, shown); if (Math.abs(light - shadowsAt) > 0.08) { shadowsAt = light; stale = Math.max(stale, 1); } },
    setLamps(level, screen) { room.setLamps(level, screen); },
    setRain(on) { room.setRain(on); },
    setGuest: visitors.set, guestReady: visitors.ready, guestTakes: visitors.takesPc, guestTalk: visitors.talk, guestReact: visitors.react,
    faceGuest() { gaze = visitors.face(); },
    setRank(n) { room.setRank(n); },
    // A part over its slot: `at` says which and how it hangs there, and nothing means that it is over.
    press(at, dt = 0) { if (!at) { if (pressing.on) { pressing.end(); hands.push(null); stale = 2; } return; } pressing.show(at.slot, at.kind); if (pressing.on) { pressing.pose(at, dt); stale = 1; const p = pressing.grab(camera); hands.push(p && at.force > 0 ? { ...p, force: at.force } : null); } },
    // Moves to another side of the work at the bench. Whoever turned the camera by hand keeps it until then.
    stand(where) { if (where === stance) return; stance = where; if (view === 'bench') { view = ''; setView('bench'); } },
    setFront(what) { if (room.front.set(what)) stale = 2; }, get outdoors() { return view === 'room' && outdoors(); },
    setBenchtop(what) { if (room.benchtop.set(what)) stale = 2; },
    setDeskKeys(kb) { room.setDeskKeys(kb); },
    dress(fit) { lastFit = fit; if (room.dress(fit)) stale = 2; },
    // How loud the PC on the bench is from here, from 0 to 1.
    // The size of the monitor's glass on screen, once you are sitting down. It is always in the middle.
    glass() { const high = canvas.clientHeight / (2 * deskDistance() * HALF_DESK); return { w: GLASS.w * high, h: GLASS.h * high }; },
    hasPhoto: studio.has, photo: shot(studio.photo), closeup: shot(studio.closeup), photoPc: shot(studio.photoPc), plate: shot(studio.plate),
    // The PC on the bench as you see it now, without your hands in the way, and sharp enough to keep.
    picture() {
      const ratio = renderer.getPixelRatio(); const sharp = Math.min(3, Math.max(ratio, 1920 / canvas.clientWidth)); const size = (k) => { renderer.setPixelRatio(k); composer.setPixelRatio(k); };
      size(sharp); renderer.shadowMap.needsUpdate = true; pcView.shine(performance.now());
      if (!saving.on) { handsPass.enabled = false; corners.strength = 0.8; composer.render(); } else { renderer.clear(); renderer.render(scene, camera); }
      const picture = canvas.toDataURL('image/jpeg', 0.93);
      size(ratio); composer.setPixelRatio(ratio * share);
      return picture;
    },
    // The room as it would look with these fittings.
    photoRoom(fit, w, h, nextDoor) {
      drawn = 0; const now = lastFit; room.dress(fit);
      const cam = new THREE.PerspectiveCamera(58, w / h, 0.1, 160); const from = { annex: [[-8.9, 2.6, 11.4], [-6.2, -0.9, 23]], backroom: [[5, 2.8, 12.6], [11.5, -2.2, 23.5]], wetbench: [[7.2, 2.4, 17.2], [15.2, -2.6, 19.8]], bigfloor: [[14.6, 5.4, -1.5], [-4.5, -2.6, 21]], front: [[36, 0.4, -4], [16.5, 1.7, 2.6]] }[nextDoor]; if (from) { cam.position.set(...from[0]); cam.lookAt(...from[1]); } else { cam.position.set(12.6, 3.4, 10.6); cam.lookAt(-5, -1.4, 1.5); }
      const hidden = visitors.group.visible; visitors.group.visible = false;
      const picture = studio.snap(scene, cam, w, h);
      visitors.group.visible = hidden; if (now) room.dress(now);
      return picture;
    },
    nearness: () => (view === 'bench' ? 1 : Math.min(1, 4 / Math.max(4, camera.position.length() - 4))),
    setMouseSpeed(n) { mouseSpeed = n; },
    setQuality(wanted) { const high = wanted && !saving.on; fancy = corners.enabled = bloom.enabled = high; halos.on = !high && !saving.on; room.setOutside(high ? 0.42 : 1); renderer.setPixelRatio(high ? Math.min(devicePixelRatio, 2) : saving.on ? sharp : Math.min(devicePixelRatio, 1.5)); room.setShadows(high ? 2048 : 1024, high); stale = 2; resize(); },
    setTool: hands.setTool,
    setStick(x, y) { stick = { x, y }; },
    reach(at, kind) { hands.reach(toScreen(at.x, at.y), kind); },
    setHands: hands.setLook,
    setHoldTime(s) { holdTime = s; },
    // Where something in the room is on the screen, as shares of it, for the arrow of the guide. Nothing when it is behind you.
    find(go) {
      let at = null; scene.traverseVisible((o) => { if (!at && o.userData.go === go) at = new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()); }); if (!at || view !== 'room') return null;
      const ahead = at.clone().sub(camera.position).dot(facing()) > 0; at.project(camera); return ahead ? { x: Math.max(0.05, Math.min(0.95, (at.x + 1) / 2)), y: Math.max(0.2, Math.min(0.85, (1 - at.y) / 2)) } : { x: at.x < 0 ? 0.97 : 0.03, y: 0.5, away: true };
    },
    // The part of the view that the PC on the bench covers, or the screen above it, for whatever wants to stay clear of them.
    frame(what = 'pc') {
      const g = what === 'pc' && (pcView.part('case') || pcView.part('board')); if (what === 'pc' && !g) return null; const b = new THREE.Box3().setFromObject(g || room.benchtop.glass); const r = canvas.getBoundingClientRect(); const xs = []; const ys = [];
      for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { const v = new THREE.Vector3(x, y, z).project(camera); xs.push(r.left + ((v.x + 1) / 2) * r.width); ys.push(r.top + ((1 - v.y) / 2) * r.height); }
      return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
    },
    // Screen position of a target, used for keyboard play.
    where(target) {
      const m = pcView.spot(target);
      if (!m) return null;
      const v = m.getWorldPosition(new THREE.Vector3()).project(camera); const r = canvas.getBoundingClientRect();
      return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
    },
  };
}
