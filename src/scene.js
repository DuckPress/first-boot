// Drawing, walking and working: everything the player does with the mouse in the 3D world.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { box, disc, model, drawItem } from './models.js';
import { createPcView, free } from './pcview.js';
import { createRoom, FLOOR } from './room.js';
import { createHands } from './hands.js';
import { CornerPass, softenShadows } from './effects.js';
import { createVisitors } from './visitor.js';
import { createStudio } from './studio.js';
import { saving, createSharpness } from './saving.js';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createScene(canvas, { onAct, onMiss, onHover, onGo, onLook, onPause, onFrame, onSound }) {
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
  const waiting = new THREE.Group();
  room.shelf.add(waiting);
  const honour = new THREE.Group(); room.annex.add(honour);
  const parcels = new THREE.Group();
  scene.add(parcels);
  const second = new THREE.Group(); // the PC on the second bench
  room.bench2.add(second);
  // The player's own PCs, running in the window.
  const windows = [...[-2.4, 2.4].map((z) => [room.plinth, 0, z, Math.PI / 2 - Math.sign(z) * 0.3]), ...room.stands.map((x) => [room.annex, x, 23, Math.PI - (x + 6) * 0.045])].map(([home, x, z, turn], i) => {
    const v = createPcView(home, { still, desk: false, whole: true });
    v.group.position.set(x, FLOOR + 5.36, z); v.group.rotation.y = turn; v.group.scale.setScalar(0.78); v.group.userData.go = `show:${i}`;
    return { v, pc: null };
  });

  // ---------- The PC on the bench ----------
  const pcView = createPcView(scene, { still, lit: true });
  const pcGroup = pcView.group;
  pcGroup.userData.go = 'bench';
  pcGroup.position.y = 0.52; // feet on the mat
  const moving = [];
  let onBench = null; let seenFrom = 0; let spin = 0; // how much of a turn is still to come
  let drawnPc = '';
  function setPc(shown, targets, light, focus) {
    const pc = [shown, targets, light, focus, view !== 'bench']; const same = JSON.stringify(pc); // from across the room it can be a few large shapes
    if (same === drawnPc && shown === onBench) return; // typing a search must not rebuild the PC on the bench
    drawnPc = same;
    pcView.set(...pc); stale = 2; if (!pc[0]) return;
    if (pcView.side !== seenFrom) { spin = !still && onBench === pc[0] ? 1 : 0; seenFrom = pcView.side; }
    onBench = pc[0]; if (spin) swing();
  }
  const swing = () => pcView.face(seenFrom - Math.PI * spin * spin * (3 - 2 * spin));

  // A part that was just fitted slides in, and one that was just removed floats out.
  function slide(slot, out) {
    const g = pcView.part(slot);
    if (!g || still) return;
    const away = seenFrom && !out ? -1 : 1; // seen from behind, forwards is the other way
    if (out) { scene.attach(g); g.traverse((o) => { if (!o.material?.userData.shared) o.material?.emissive?.set(0); }); }
    moving.push({ g, out, away, from: g.position.clone(), t: 0 });
  }

  // A closed PC, or the box of parts for one that is still to be built.
  function waitingPc(caseId) {
    const g = new THREE.Group();
    if (caseId) g.add(model('shelf', caseId)); else box(g, 4.4, 4.6, 2.6, 0xffffff, 0, -0.45, 0, { tex: 'card', tile: 2, rough: 0.95, round: 0.05 });
    return g;
  }
  let doorOpen = false; let wasReady = false; let gaze = null;
  const visitors = createVisitors(scene, { still, onDoor(open) { doorOpen = open; }, onMove() { stale = Math.max(stale, 1); } });
  let drawnRoom = '';
  function setRoom({ pcs, boxes, spare = null, shown = [], keepsake = null, dark = false }) {
    windows.forEach((w, i) => { const pc = shown[i] || null; if (w.pc !== pc || w.dark !== dark) { stale = 2; w.pc = pc; w.dark = dark; w.v.set(pc && { ...pc, on: !dark }); } });
    const same = JSON.stringify([pcs, boxes, spare, keepsake, room.annex.visible]); if (same === drawnRoom) return;
    drawnRoom = same; stale = 2;
    free(second); second.clear();
    second.userData.go = spare ? `job:${spare.id}` : undefined;
    if (spare) { second.add(waitingPc(spare.box)); second.scale.setScalar(0.72); second.position.y = -0.66; }
    free(waiting); waiting.clear();
    parcelsOut = boxes > 0;
    pcs.forEach(({ id, box: caseId }, i) => {
      const g = waitingPc(caseId);
      g.userData.go = `job:${id}`;
      g.scale.setScalar(0.5);
      g.position.set(i % 2 ? 1.6 : -1.6, [-0.64, -4.04, 2.76][Math.floor(i / 2)], 0);
      waiting.add(g);
    });
    free(honour); honour.clear();
    if (keepsake) {
      // It has the top of the shelf to itself, until there is a showroom to put it in.
      const next = room.annex.visible; const g = waitingPc(keepsake); g.scale.setScalar(0.5); (next ? honour : waiting).add(g);
      if (next) { g.position.set(1.4, FLOOR + 4.42, 17.3); g.rotation.y = -2.2; box(honour, 1.9, 3, 1.9, 0xffffff, 1.4, FLOOR + 1.5, 17.3, { tex: 'wood', tone: 0xb98652, tile: 5, rough: 0.6 }); } else g.position.set(0, 2.76, 0);
    }
    free(parcels); parcels.clear();
    for (let i = 0; i < Math.min(boxes, 6); i++) {
      const x = 5.9 + (i % 2) * 1.5; const y = FLOOR + 0.6 + Math.floor(i / 2) * 1.15;
      box(parcels, 1.4, 1.1, 1.3, 0xffffff, x, y, 4, { tex: 'card', tile: 1.6, rough: 0.95, round: 0.03 });
      box(parcels, 0.25, 1.12, 1.32, 0xd8b98a, x, y, 4, { round: 0.03 });
    }
  }

  // ---------- Walking ----------
  const EYE = FLOOR + 8.3;
  const SPEED = 9;
  const player = { x: 0, z: 11, yaw: 0, pitch: -0.16 };
  // Where you end up standing when you step away from the bench or the desk.
  const STAND = { bench: { x: 0, z: 7.4, yaw: 0, pitch: -0.26 }, desk: { x: -8.4, z: 4.9, yaw: 0.45, pitch: -0.22 } };
  const SOLID = [[-4.8, 4.8, -2.2, 2.6], [-14.6, -7.6, -3.6, 2.4], [7.6, 14.6, -5, 0.2], [8, 10, 9.1, 14.1]]; // bench, desk, shelf, counter
  const PARCELS = [5.2, 8.2, 3.3, 4.7]; const BENCH2 = [-4.4, 2, 11.2, 14.6]; const PLINTH = [-17, -13.6, 1.1, 10.9];
  const BODY = 1.1;
  const REACH = 11;
  let parcelsOut = false;
  const keys = new Set();
  let stick = { x: 0, y: 0 };
  let stride = 0;
  let walking = 0;
  // The workshop, and through the archway to the shop next door.
  const inside = (x, z) => (x > -15.8 && x < 15.6 && z > -3.6 && z < 13.6) || (room.annex.visible && ((x > -10.1 && x < -6.9 && z > 13 && z < 17.5) || (x > -13.9 && x < 1.9 && z > 16.5 && z < 20.4 && !(x > -0.7 && z < 19.4))));
  const blocked = (x, z) => !inside(x, z)
    || [...SOLID, ...(parcelsOut ? [PARCELS] : []), ...(room.bench2.visible ? [BENCH2] : []), ...(room.plinth.visible ? [PLINTH] : [])].some(([x0, x1, z0, z1]) => x > x0 - BODY && x < x1 + BODY && z > z0 - BODY && z < z1 + BODY);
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
    const dx = (-Math.sin(player.yaw) * ahead + Math.cos(player.yaw) * side) * SPEED * dt;
    const dz = (-Math.cos(player.yaw) * ahead - Math.sin(player.yaw) * side) * SPEED * dt;
    const { x, z } = player;
    // A parcel can land where you stand, so someone already inside a solid may always walk out.
    const stuck = blocked(x, z);
    if (stuck || !blocked(x + dx, z)) player.x += dx;
    if (stuck || !blocked(player.x, z + dz)) player.z += dz;
    const moved = Math.hypot(player.x - x, player.z - z) / (SPEED * dt || 1);
    walking += (Math.min(moved, 1) - walking) * Math.min(dt * 10, 1);
    const foot = Math.floor(stride / Math.PI);
    stride += dt * 9 * walking;
    if (Math.floor(stride / Math.PI) !== foot) onSound('step');
  }

  // ---------- Camera ----------
  const VIEWS = { bench: [[1.9, 1.9, 11.2], [0, 0.42, 0]], mat: [[0.7, 3.4, 8.4], [-0.3, -1.75, 1.3]], desk: [[-8.6, 0.2, 5], [-11, -0.9, -0.8]], door: [[13.4, 2.1, 9.6], [-5, -0.6, 0.6]], title: [[7.8, 2, 11.2], [-2.2, 0.7, 0]] };
  const GLASS = { w: 3.5, h: 2.05 }; const HALF_DESK = Math.tan((42 * Math.PI) / 360);
  const deskDistance = () => Math.max(GLASS.h / 0.8, GLASS.w / 0.94 / camera.aspect) / (2 * HALF_DESK);
  let view = 'room'; let onMat = false; // whether the job at the bench is something lying on it, and not a PC
  let glide = null;
  function setView(name, now) {
    if (view === name && !now) return;
    if (hold) stopHold(); // nobody finishes a screw from across the room
    view = name;
    let p; let t;
    if (name === 'room') { stride = 0; walking = 0; p = eye(); t = p.clone().add(facing().multiplyScalar(8)); } else {
      Object.assign(player, STAND[name] || { x: 10.4, z: 6.4, yaw: 1.05, pitch: -0.12 }); // the title and the door both start the day just inside, clear of the way in
      [p, t] = VIEWS[name === 'bench' && onMat ? 'mat' : name].map((v) => new THREE.Vector3(...v));
      // Pull back on narrow screens so the whole PC stays in frame.
      p.sub(t).multiplyScalar(Math.min(Math.max(1, 1.05 / camera.aspect), 1.8)).add(t);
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
    composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h);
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
  function targetAt(e) {
    aim(e);
    return pcView.pick(ray);
  }
  function slotAt(e) { aim(e); return up(ray.intersectObject(pcGroup, true).find((h) => h.object.visible)?.object, 'slot'); }
  // What the player is looking at in the room, if it is close enough to use.
  function placeAt(at, reach = REACH) {
    ray.setFromCamera(new THREE.Vector2(at.x, at.y), camera);
    const hit = ray.intersectObjects([...room.targets, room.looks, visitors.group, pcGroup], true).find((h) => h.object.visible);
    return hit && hit.distance < reach ? up(hit.object, 'go') : null;
  }
  let looking = null;
  function use() { if (view === 'room' && !glide && looking) { hands.reach({ x: 0, y: -0.1 }, 'press'); onGo(looking); } }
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
    if (busy() || e.ctrlKey || e.metaKey || e.altKey || !/^(Key[WASD]|Arrow\w+)$/.test(e.code)) return;
    e.preventDefault();
    keys.add(e.code);
  });
  addEventListener('keyup', (e) => keys.delete(e.code));
  addEventListener('blur', () => keys.clear());

  const HELD = ['screw', 'fill']; // done by holding on, not by clicking
  let hold = null;
  let down = null;
  function startHold(target, x, y) { hold = { target, x, y, k: 0 }; }
  function stopHold() { hold = null; onHover(null); }
  canvas.addEventListener('pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY, lastX: e.clientX, lastY: e.clientY };
    if (view === 'room' && !locked()) canvas.setPointerCapture(e.pointerId); // a drag may leave the canvas
    if (view !== 'bench') return;
    const t = targetAt(e);
    if (HELD.includes(t?.kind)) { controls.enabled = false; down = null; startHold(t, e.clientX, e.clientY); } // letting go is not a click
  });
  addEventListener('pointerup', (e) => {
    if (hold) stopHold();
    if (!glide) controls.enabled = view === 'bench';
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
    else if (!t) { const slot = slotAt(e); if (slot) onMiss(slot); }
  });
  addEventListener('pointercancel', () => { down = null; if (hold) stopHold(); if (!glide) controls.enabled = view === 'bench'; });
  canvas.addEventListener('pointermove', (e) => {
    if (view === 'room') {
      if (locked()) turn(e.movementX * 0.0024 * mouseSpeed, e.movementY * 0.0024 * mouseSpeed);
      else if (down) { turn((down.lastX - e.clientX) * 0.005, (down.lastY - e.clientY) * 0.005); down.lastX = e.clientX; down.lastY = e.clientY; }
      canvas.style.cursor = '';
      return;
    }
    if (view !== 'bench') return;
    hands.follow(toScreen(e.clientX, e.clientY));
    if (hold || e.buttons || e.pointerType === 'touch') return;
    pointed = e;
  });
  // Looking for what is under the mouse goes through the whole PC, so it happens once for every picture and not for every movement.
  let pointed = null;
  function hover() {
    const e = pointed; pointed = null; if (!e || view !== 'bench' || hold) return;
    const t = targetAt(e); const slot = t ? null : slotAt(e);
    canvas.style.cursor = t ? 'pointer' : 'grab';
    onHover(t || slot ? { target: t, slot, x: e.clientX, y: e.clientY } : null);
  }
  canvas.addEventListener('pointerleave', () => { pointed = null; if (!hold) onHover(null); });

  const hands = createHands({ box, disc, still, drawItem, reflections });
  // High quality adds a glow round anything brighter than white.
  let fancy = false;
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(1, 1) }));
  const handsPass = new RenderPass(hands.scene, hands.camera);
  handsPass.clear = false; handsPass.clearDepth = true;
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.4, 0.5, 1.05);
  const corners = new CornerPass(camera, room.sun, room.windowAt);
  for (const pass of [new RenderPass(scene, camera), corners, handsPass, bloom, new OutputPass()]) composer.addPass(pass);
  let lookTimer = 0;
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
    onFrame(dt); hover();
    if (hold) {
      hold.k += dt / holdTime;
      hold.click = (hold.click || 0) + dt;
      if (hold.click > 0.055 && hold.target.kind === 'screw') { hold.click = 0; onSound('ratchet'); }
      onHover({ target: hold.target, x: hold.x, y: hold.y, progress: Math.min(hold.k, 1) });
      const s = pcView.screw(hold.target);
      if (s && !still) s.rotation.z += dt * 14;
      hands.reach(toScreen(hold.x, hold.y), hold.target.kind === 'fill' ? 'push' : 'turn');
      if (hold.k >= 1) { const t = hold.target; hold = null; onHover(null); onAct(t); }
    }
    const beat = still ? 0.2 : 0.15 + 0.1 * Math.sin(now / 220);
    pcView.pulse(beat);
    if (!still) { pcView.spin(dt * 16); room.fall(dt * 2.4); for (const w of windows) if (w.pc && !saving.on) { w.v.spin(dt * 12); w.v.shine(now); } }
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
      if (glide.k === 1) { glide = null; controls.enabled = view === 'bench'; }
    } else if (view === 'bench') controls.update();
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
        lookTimer = 0.08;
        // Looking over the top of something still counts, so nobody has to stare at the floor.
        const seen = [0, -0.3, -0.6, -0.9].reduce((found, y) => found || placeAt({ x: 0, y }), null);
        if (seen !== looking) { looking = seen; onLook(looking); }
      }
    }
    visitors.update(dt, camera.position);
    if (room.swing(doorOpen, dt)) stale = Math.max(stale, 1);
    if (visitors.ready() !== wasReady) { wasReady = visitors.ready(); if (view === 'room') onLook(looking); }
    pcView.shine(now);
    second.visible = view !== 'bench'; // the bench camera can swing back this far
    // At the desk the page covers the monitor, and only the wall behind it shows. A few pictures a second are plenty.
    if (view === 'desk' && !glide && drawn && now - drawn < 150) return;
    drawn = now;
    if (stale > 0) { renderer.shadowMap.needsUpdate = true; stale--; }
    const showHands = view === 'room' || view === 'bench';
    if (showHands) hands.update(dt, { walking: view === 'room' ? walking : 0, stride, turning: !!hold, low: view === 'bench' });
    // At the bench the corners stay lighter, because you need to see into the case to work.
    if (fancy) { corners.strength = view === 'bench' ? 0.55 : 1; handsPass.enabled = showHands; composer.render(); return; }
    renderer.clear();
    renderer.render(scene, camera);
    if (showHands) { renderer.clearDepth(); renderer.render(hands.scene, hands.camera); }
  });
  // Photos are taken on the game's own canvas, so the next picture has to follow at once.
  const shot = (take) => (...what) => { drawn = 0; return take(...what); };
  const studio = createStudio(renderer, reflections); let lastFit = null;
  resize();

  return {
    setPc, setRoom, setView, slide, startHold, stopHold, use, lock, unlock,
    setClock(light, shown) { room.setClock(light, shown); stale = 1; },
    setLamps(level, screen) { room.setLamps(level, screen); },
    setRain(on) { room.setRain(on); },
    setGuest: visitors.set, guestReady: visitors.ready, guestTakes: visitors.takesPc, guestTalk: visitors.talk, guestReact: visitors.react,
    faceGuest() { gaze = visitors.face(); },
    setRank(n) { room.setRank(n); },
    lookAtMat(yes) { if (yes === onMat) return; onMat = yes; if (view === 'bench') { view = ''; setView('bench'); } },
    setDeskKeys(kb) { room.setDeskKeys(kb); },
    dress(fit) { lastFit = fit; if (room.dress(fit)) stale = 2; },
    // How loud the PC on the bench is from here, from 0 to 1.
    // The size of the monitor's glass on screen, once you are sitting down. It is always in the middle.
    glass() { const high = canvas.clientHeight / (2 * deskDistance() * HALF_DESK); return { w: GLASS.w * high, h: GLASS.h * high }; },
    photo: shot(studio.photo), photoPc: shot(studio.photoPc),
    // The PC on the bench as you see it now, without your hands in the way, and sharp enough to keep.
    picture() {
      const ratio = renderer.getPixelRatio(); const sharp = Math.min(3, Math.max(ratio, 1920 / canvas.clientWidth)); const size = (k) => { renderer.setPixelRatio(k); composer.setPixelRatio(k); };
      size(sharp); renderer.shadowMap.needsUpdate = true; pcView.shine(performance.now());
      if (fancy) { handsPass.enabled = false; corners.strength = 0.8; composer.render(); } else { renderer.clear(); renderer.render(scene, camera); }
      const picture = canvas.toDataURL('image/jpeg', 0.93);
      size(ratio);
      return picture;
    },
    // The room as it would look with these fittings.
    photoRoom(fit, w, h, nextDoor) {
      drawn = 0; const now = lastFit; room.dress(fit);
      const cam = new THREE.PerspectiveCamera(58, w / h, 0.1, 160); if (nextDoor) { cam.position.set(-8.9, 2.6, 11.4); cam.lookAt(-6.2, -0.9, 23); } else { cam.position.set(12.6, 3.4, 10.6); cam.lookAt(-5, -1.4, 1.5); }
      const hidden = visitors.group.visible; visitors.group.visible = false;
      const picture = studio.snap(scene, cam, w, h);
      visitors.group.visible = hidden; if (now) room.dress(now);
      return picture;
    },
    nearness: () => (view === 'bench' ? 1 : Math.min(1, 4 / Math.max(4, camera.position.length() - 4))),
    setMouseSpeed(n) { mouseSpeed = n; },
    setQuality(wanted) { const high = wanted && !saving.on; fancy = high; room.setOutside(high ? 0.42 : 1); renderer.setPixelRatio(high ? Math.min(devicePixelRatio, 2) : saving.on ? sharp : 0.8); room.setShadows(high ? 2048 : 1024, high); stale = 2; resize(); },
    setTool: hands.setTool,
    setStick(x, y) { stick = { x, y }; },
    reach(at, kind) { hands.reach(toScreen(at.x, at.y), kind); },
    setHands: hands.setLook,
    setHoldTime(s) { holdTime = s; },
    // Screen position of a target, used for keyboard play.
    where(target) {
      const m = pcView.spot(target);
      if (!m) return null;
      const v = m.getWorldPosition(new THREE.Vector3()).project(camera); const r = canvas.getBoundingClientRect();
      return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
    },
  };
}
