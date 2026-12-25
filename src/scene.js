// Drawing, walking and working: everything the player does with the mouse in the 3D world.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PARTS } from './parts.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { CABLES, FULL, neededCables } from './rules.js';
import { COLOURS, lighting, ledKey } from './style.js';
import { texture } from './textures.js';
import { BOARD_Z, PLACE, DUST, box, disc, mat, model, drawItem, cablePath, tubePath, screwSpots, radiatorBox, TANK_AT, LIQUID } from './models.js';
import { createRoom, FLOOR } from './room.js';
import { createHands } from './hands.js';

const HIGHLIGHT = 0xffc83d;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function createScene(canvas, { onAct, onMiss, onHover, onGo, onLook, onPause, onFrame }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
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
  const parcels = new THREE.Group();
  scene.add(parcels);

  // ---------- The PC on the bench ----------
  const pcGroup = new THREE.Group();
  pcGroup.userData.go = 'bench';
  pcGroup.position.y = 0.52; // feet on the mat
  scene.add(pcGroup);
  let hits = [];
  let pulsing = [];
  let fans = [];
  let partGroups = {};
  let lamps = [];
  const moving = [];

  function addHit(target, x, y, z, w, h, d) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d));
    m.position.set(x, y, z);
    m.visible = false; // still found by the raycaster
    m.userData.target = target;
    pcGroup.add(m);
    hits.push(m);
  }
  const inside = new THREE.PointLight(0xffffff, 0, 5, 1.6); // light from glowing fans
  inside.position.set(0.9, 0.7, 0.5);
  scene.add(inside);
  // Copies of moulded parts share their shapes and materials, so only what belongs to this PC may go.
  const free = (group) => group.traverse((o) => { if (!o.geometry?.userData.shared) o.geometry?.dispose(); if (!o.material?.userData.shared) o.material?.dispose(); });
  const same = (a, b) => a && b && a.kind === b.kind && a.slot === b.slot && a.i === b.i;

  function setPc(pc, targets, light, focus) {
    free(pcGroup);
    pcGroup.clear();
    hits = []; pulsing = []; fans = []; partGroups = {}; lamps = [];
    stale = 2;
    inside.intensity = 0;
    if (!pc) return;
    const find = (kind, slot, i) => targets.find((t) => t.kind === kind && t.slot === slot && (i === undefined || t.i === i));
    const glow = (mesh, target) => {
      if (mesh.material.userData.shared) { mesh.material = mesh.material.clone(); mesh.material.userData = {}; }
      mesh.material.emissive.set(HIGHLIGHT);
      mesh.userData.strong = same(target, focus);
      pulsing.push(mesh);
    };
    const glowAll = (g, t) => g.traverse((o) => { if (o.material?.emissive) glow(o, t); });
    const group = (slot, g) => {
      if (PLACE[slot]) g.position.set(...PLACE[slot].at);
      g.userData.slot = slot;
      partGroups[slot] = g;
      pcGroup.add(g);
      return g;
    };
    const ghost = (t, w, h, d, x, y, z) => {
      const m = box(pcGroup, w, h, d, HIGHLIGHT, x, y, z, { transparent: true, opacity: 0.35, depthWrite: false });
      m.castShadow = false;
      glow(m, t);
      addHit(t, x, y, z, Math.max(w, 0.4), Math.max(h, 0.4), d + 0.1);
    };
    const screws = (slot, have, part) => screwSpots(slot, part).forEach(([x, y, z], i) => {
      const tight = have[i]; const fitting = slot === 'cooler' && i >= 4;
      const g = new THREE.Group();
      g.position.set(x, y, z + (tight ? 0 : fitting ? 0.07 : 0.13));
      if (fitting) { disc(g, 0.13, 0.17, 0xc9d1d6, 0, 0, 0, 12, { metal: 0.9, rough: 0.25 }); for (let k = 0; k < 6; k++) { const n = box(g, 0.02, 0.28, 0.1, 0x59636b, 0, 0, 0, { round: 0 }); n.rotation.z = (k * Math.PI) / 6; } } else {
        disc(g, 0.09, 0.06, 0xdfe5e8, 0, 0, 0, 14, { metal: 0.9, rough: 0.25 });
        const cross = box(g, 0.12, 0.026, 0.02, 0x20262b, 0, 0, 0.03);
        cross.rotation.z = tight ? 0.7 : 0;
        disc(g, 0.035, 0.16, 0xaeb8bf, 0, 0, -0.08, 8, { metal: 0.9, rough: 0.3 });
      }
      g.userData.screw = `${slot}${i}`;
      pcGroup.add(g);
      const t = find('screw', slot, i);
      if (t) {
        const halo = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.03, 8, 28), new THREE.MeshStandardMaterial({ color: 0x2a1c00, toneMapped: false }));
        halo.userData.bright = 3.2;
        halo.position.z = 0.06;
        g.add(halo);
        glow(halo, t);
        addHit(t, x, y, z + 0.1, 0.42, 0.42, 0.42);
      }
      if (fitting && !tight && pc.coolant.level) drip(x, y - 0.1, z);
    });
    const drip = (x, y, z) => { for (let k = 0; k < 4; k++) { const d = disc(pcGroup, 0.035 + k * 0.006, 0.05, liquid(), x + (k % 2) * 0.02, y - k * 0.2 - k * k * 0.03, z, 10, { rough: 0.1 }); d.rotation.x = 0; } const p = disc(pcGroup, 0.34, 0.015, liquid(), x, -2.6, 0.5, 20, { rough: 0.08 }); p.rotation.x = 0; p.scale.x = 1.5; };
    const liquid = () => LIQUID[pc.coolant.murky ? 'murky' : pc.coolant.color];

    for (const slot of ['case', ...Object.keys(PLACE)]) {
      const part = pc.parts[slot]; const p = PARTS[part?.id];
      const place = PLACE[slot] || { at: [0, 0, 0], size: [5.1, 5.3, 2.26] };
      const { at, size, mid = [0, 0, 0] } = place;
      if (slot === 'panel' ? pc.panel.on : part) {
        const g = group(slot, slot === 'panel' ? model('panel', pc.parts.case.id) : model(slot, part.id, part.at));
        if (slot === 'panel') screws('panel', pc.panel.screws); else if (slot !== 'case') screws(slot, part.screws, part);
        const t = find('part', slot);
        if (t) {
          glowAll(g, t);
          // A liquid cooler sprawls over the whole case, so it is picked up by its pump.
          if (p?.rad && p.type === 'cooler') addHit(t, at[0], at[1], at[2] + 0.35, 1, 1, 0.8);
          else {
            const b = new THREE.Box3().setFromObject(g);
            const c = b.getCenter(new THREE.Vector3()).sub(pcGroup.position); const s = b.getSize(new THREE.Vector3());
            addHit(t, c.x, c.y, c.z, Math.max(s.x, 0.3), Math.max(s.y, 0.3), s.z);
          }
        }
      }
      for (const t of targets) {
        if (t.kind !== 'slot' || t.slot !== slot) continue;
        const rad = slot === 'cooler' && /radiator (at the top|at the front)$/.exec(t.label);
        if (rad) { const b = radiatorBox(t.rad, ['top', 'front'][t.i]); ghost(t, ...b.size, b.x, b.y, b.z); } else ghost(t, ...size, at[0] + mid[0], at[1] + mid[1], at[2] + mid[2]);
      }
    }
    const [cx, cy, cz] = PLACE.cpu.at;
    if (pc.paste && !pc.parts.cooler) disc(pcGroup, 0.13, 0.03, 0xd5d8d6, cx, cy, cz + 0.08, 12, { rough: 0.4 });
    const paste = find('paste', 'cpu');
    if (paste) { glow(box(pcGroup, 0.42, 0.42, 0.04, HIGHLIGHT, cx, cy, cz + 0.09), paste); addHit(paste, cx, cy, cz + 0.15, 0.8, 0.8, 0.4); }

    // Cables, dressed in the colours of the cable set when there is one
    const set = PARTS[pc.parts.sleeves?.id]; const cheap = PARTS[pc.parts.psu?.id]?.grade === 'bare';
    for (const id of neededCables(pc)) {
      const t = find('cable', id);
      if (!pc.cables[id] && !t) continue;
      const tube = CABLES[id].tube;
      const path = tube ? tubePath(pc, id) : new THREE.CatmullRomCurve3(cablePath(pc, id));
      const strand = (r, color, look = {}, dx = 0, dy = 0) => { const m = new THREE.Mesh(new THREE.TubeGeometry(path, tube ? 90 : 40, r, 10), mat(color, look)); m.position.set(dx, dy, -dx); m.castShadow = m.receiveShadow = !look.transparent; pcGroup.add(m); return m; };
      if (t) strand(0.06, HIGHLIGHT, { transparent: true, opacity: 0.25 });
      else if (tube) {
        if (pc.coolant.level) strand(['white', 'pink'].includes(pc.coolant.color) ? 0.085 : 0.066, liquid(), { rough: 0.15, emissive: liquid(), emissiveIntensity: 0.08 });
        strand(0.09, 0xeaf6fa, { transparent: true, opacity: 0.22, rough: 0.04, depthWrite: false });
      } else if (id === 'fan') strand(0.025, 0x1b2024, { rough: 0.8 });
      else if (set) for (let k = 0; k < 6; k++) { const m = strand(0.024, set.color, { rough: 0.9 }, (k % 3) * 0.05 - 0.05, Math.floor(k / 3) * 0.052 - 0.026); if (set.lit) { m.material.dispose(); m.material = new THREE.MeshBasicMaterial(); m.name = 'lamp'; m.userData.slot = 'sleeves'; } }
      else if (cheap) [0xd8b12c, 0xb3261e, 0x1b1f23, 0xd9702b].forEach((c, k) => strand(0.026, c, { rough: 0.7 }, (k % 2) * 0.05 - 0.025, Math.floor(k / 2) * 0.05 - 0.025));
      else strand(0.065, 0x15181b, { rough: 0.8 });
      const end = path.getPointAt(1);
      if (tube && !t) continue;
      const plug = box(pcGroup, id === 'main' ? 0.14 : 0.2, id === 'main' ? 0.55 : 0.14, 0.18, set ? set.color : cheap ? 0xe9e4d8 : 0x15181b, end.x, end.y, end.z);
      if (t) { glow(plug, t); addHit(t, end.x, end.y, end.z + 0.1, 0.6, 0.6, 0.6); }
    }
    for (const t of targets) {
      const mark = (x, y, z, w, h, d, big = 0.6) => { glow(box(pcGroup, w, h, d, HIGHLIGHT, x, y, z), t); addHit(t, x, y, z, Math.max(w, big), Math.max(h, big), Math.max(d, big)); };
      if (t.kind === 'cable' && t.slot.startsWith('led-')) { const s = t.slot.slice(4); const [x, y, z] = PLACE[s].at; if (s === 'strip2') mark(x - 0.14, y - 2.2, z, 0.2, 0.2, 0.2); else if (s.startsWith('strip')) mark(x - (s === 'strip3' ? 1.6 : 2.15), y + (s === 'strip3' ? 0.14 : -0.14), z, 0.2, 0.2, 0.2); else mark(x - 0.2, y + (s === 'fan3' ? -0.2 : 0), z + 0.6, 0.18, 0.18, 0.18); }
      if (t.kind === 'tie') mark(0.95, -0.55, 0.25, 0.3, 0.1, 0.3, 0.8);
      if (t.kind === 'fill') mark(TANK_AT.x, TANK_AT.y + 0.72, TANK_AT.z, 0.3, 0.1, 0.3, 0.9);
      if (t.kind === 'drain') mark(TANK_AT.x, TANK_AT.y - 0.75, TANK_AT.z + 0.5, 0.2, 0.2, 0.12, 0.9);
    }
    if (pc.tidy) for (const y of [0.6]) box(pcGroup, 0.2, 0.06, 0.2, 0x0b0d0e, 0.54, y + 0.6, -0.8, { round: 0.02 });
    if (PARTS[pc.parts.cooler?.id]?.loop && pc.coolant.level) { const h = (1.06 * pc.coolant.level) / FULL; const m = disc(pcGroup, 0.29, h, liquid(), TANK_AT.x, TANK_AT.y - 0.5 + h / 2, TANK_AT.z, 24, { rough: 0.1, emissive: liquid(), emissiveIntensity: 0.07, transparent: pc.coolant.color === 'clear', opacity: 0.6 }); m.rotation.x = 0; }

    pc.dust.forEach((d, i) => {
      if (!d || !pc.parts.case) return;
      const [x, y, z] = DUST[i];
      const g = new THREE.Group();
      g.position.set(x, y, z);
      const t = find('dust', null, i);
      for (const [dx, dy, r] of [[0, 0, 0.17], [0.18, 0.05, 0.12], [-0.16, 0.04, 0.13], [0.04, 0.14, 0.1]]) {
        const m = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat(0x9a9184, { rough: 1, flatShading: true }));
        m.scale.y = 0.75;
        m.castShadow = true;
        m.position.set(dx, dy, 0);
        g.add(m);
        if (t) { glow(m, t); m.userData.dim = 0.35; }
      }
      pcGroup.add(g);
      if (t) addHit(t, x, y, z, 0.75, 0.6, 0.6);
    });
    if (pc.parts.board) {
      ['cpu', 'dram', 'vga', 'boot'].forEach((name, i) => {
        const on = light === name || light === 'all';
        const ok = ['ok', 'heat', 'trip', 'leak'].includes(light) || ['cpu', 'dram', 'vga', 'boot'].indexOf(light) > i;
        const c = on ? 0xff4b3e : ok ? 0x43d17c : 0x39434a;
        box(pcGroup, 0.09, 0.09, 0.06, c, 0.19, 0.42 - i * 0.14, BOARD_Z + 0.1, on || ok ? { emissive: c, emissiveIntensity: 1.6 } : {});
      });
    }
    for (const t of targets) console.assert(hits.some((h) => same(h.userData.target, t)), `Nothing to click for: ${t.label}`);
    if (pc.on) pcGroup.traverse((o) => { if (o.name === 'rotor') fans.push(o); });
    lightUp(pc);
  }

  // ---------- Coloured light ----------
  // Works out once how each lamp behaves. shine() then moves them, frame by frame.
  const NEEDS_5V = ['rainbow', 'comet', 'starry'];
  function lightUp(pc) {
    const { lit, over } = lighting(pc); const { color, effect, fault } = pc.glow;
    const working = pc.on && color !== 'Off';
    const slotOf = (o) => { while (o && o.userData.slot === undefined) o = o.parent; return o?.userData.slot; };
    let dot = 0;
    pcGroup.traverse((o) => {
      if (o.name !== 'lamp') return;
      const slot = slotOf(o);
      o.material = o.material.userData.shared ? o.material.clone() : o.material;
      o.material.userData = {};
      if (!working || !lit.includes(slot)) { o.material.color.set(0x101315); return; }
      const p = PARTS[pc.parts[slot].id];
      let mode = fault === 'odd' && slot === 'strip2' ? 'odd' : fault === 'half' && slot.startsWith('strip') ? 'half' : effect;
      if (p.plug === 12 && NEEDS_5V.includes(mode)) mode = mode === 'rainbow' ? 'cycle' : 'static';
      if (o.userData.dots && mode === 'rainbow') mode = 'dots';
      const picture = { rainbow: 'rainbow', comet: 'comet', starry: 'stars', half: 'half' }[mode];
      if (picture) o.material.map = texture(picture);
      lamps.push({ m: o.material, mode, nth: dot++, weak: over && slot === lit.filter((s) => pc.cables[ledKey(s)]).at(-1) });
    });
    lampColor.set(COLOURS[color]);
    lampHeat = pc.on ? heatOf(pc) : 0;
    if (lamps.length) { inside.color.copy(lampColor); inside.intensity = 2.8; }
  }
  const lampColor = new THREE.Color(); let lampHeat = 0; const hue = new THREE.Color();
  const heatOf = (pc) => Math.min(1, Math.max(0, (pc.heat - 40) / 45));
  // Blue and red look dim to the eye, so they burn brighter to glow as much as white does.
  const strength = (c) => Math.min(4, Math.max(1.5, 1.2 / (0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b + 0.001)));
  function shine(now) {
    if (!lamps.length) return;
    const t = still ? 0 : now / 1000;
    texture('rainbow').offset.x = -t / 5; texture('half').offset.x = 0; texture('comet').offset.x = -t / 1.5; texture('stars').offset.x = Math.floor(t * 1.2) * 0.13;
    for (const { m, mode, nth, weak } of lamps) {
      let level = 1;
      if (mode === 'rainbow' || mode === 'half') hue.set(0xffffff);
      else if (mode === 'cycle') hue.setHSL((t / 12) % 1, 1, 0.55);
      else if (mode === 'odd') hue.setHSL((t / 2.3 + 0.4) % 1, 1, 0.55);
      else if (mode === 'dots') hue.setHSL((t / 5 + nth / 10) % 1, 1, 0.55);
      else if (mode === 'heat') hue.setHSL(0.36 * (1 - lampHeat), 1, 0.5);
      else { hue.copy(lampColor); if (mode === 'breathing') level = still ? 1 : 0.2 + 0.8 * (0.5 - 0.5 * Math.cos((t * Math.PI) / 2)); }
      if (weak) level *= still ? 0.3 : 0.15 + 0.25 * Math.abs(Math.sin(t * 9) * Math.sin(t * 2.3));
      m.color.copy(hue).multiplyScalar(strength(hue) * level);
      if (nth === 0) { inside.color.copy(mode === 'rainbow' ? hue.setHSL((t / 5) % 1, 0.8, 0.6) : hue); inside.intensity = 2.8 * level; }
    }
  }

  // A part that was just fitted slides in, and one that was just removed floats out.
  function slide(slot, out) {
    const g = partGroups[slot];
    if (!g || still) return;
    if (out) { pcGroup.remove(g); g.position.add(pcGroup.position); scene.add(g); g.traverse((o) => { if (!o.material?.userData.shared) o.material?.emissive?.set(0); }); }
    moving.push({ g, out, from: g.position.clone(), t: 0 });
  }

  function setRoom({ pcs, boxes }) {
    stale = 2;
    free(waiting); waiting.clear();
    parcelsOut = boxes > 0;
    pcs.forEach(({ id, box: caseId }, i) => {
      const g = new THREE.Group();
      g.userData.go = `job:${id}`;
      if (caseId) g.add(model('shelf', caseId)); else box(g, 4.4, 4.6, 2.6, 0xffffff, 0, -0.45, 0, { tex: 'card', tile: 2, rough: 0.95, round: 0.05 });
      g.scale.setScalar(0.5);
      g.position.set(i % 2 ? 1.6 : -1.6, [-0.64, -4.04, 2.76][Math.floor(i / 2)], 0);
      waiting.add(g);
    });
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
  const SOLID = [[-4.8, 4.8, -2.2, 2.6], [-14.6, -7.6, -3.6, 2.4], [7.6, 14.6, -5, 0.2]]; // bench, desk, shelf
  const PARCELS = [5.2, 8.2, 3.3, 4.7];
  const BODY = 1.1;
  const REACH = 11;
  let parcelsOut = false;
  const keys = new Set();
  let stick = { x: 0, y: 0 };
  let stride = 0;
  let walking = 0;
  const blocked = (x, z) => x < -15.8 || x > 15.6 || z < -3.6 || z > 13.6
    || [...SOLID, ...(parcelsOut ? [PARCELS] : [])].some(([x0, x1, z0, z1]) => x > x0 - BODY && x < x1 + BODY && z > z0 - BODY && z < z1 + BODY);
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
    stride += dt * 9 * walking;
  }

  // ---------- Camera ----------
  const VIEWS = { bench: [[1.9, 1.9, 11.2], [0, 0.42, 0]], desk: [[-8.6, 0.2, 5], [-11, -0.9, -0.8]], door: [[13.4, 2.1, 9.6], [-5, -0.6, 0.6]], title: [[7.8, 2, 11.2], [-2.2, 0.7, 0]] };
  let view = 'room';
  let glide = null;
  function setView(name, now) {
    if (view === name && !now) return;
    view = name;
    let p; let t;
    if (name === 'room') { stride = 0; walking = 0; p = eye(); t = p.clone().add(facing().multiplyScalar(8)); } else {
      Object.assign(player, STAND[name] || { x: 12.6, z: 7.5, yaw: 1.15, pitch: -0.1 }); // the title and the door both start the day by the door
      [p, t] = VIEWS[name].map((v) => new THREE.Vector3(...v));
      // Pull back on narrow screens so the whole PC stays in frame.
      p.sub(t).multiplyScalar(Math.min(Math.max(1, 1.05 / camera.aspect), 1.8)).add(t);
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
  const RANK = { screw: 0, cable: 0, dust: 0, paste: 1, fill: 1, drain: 1, tie: 1, slot: 2, part: 3 };
  function toScreen(x, y) {
    const r = canvas.getBoundingClientRect();
    return { x: ((x - r.left) / r.width) * 2 - 1, y: 1 - ((y - r.top) / r.height) * 2 };
  }
  const aim = (e) => ray.setFromCamera(new THREE.Vector2(...Object.values(toScreen(e.clientX, e.clientY))), camera);
  const up = (o, key) => { while (o && o.userData[key] === undefined) o = o.parent; return o?.userData[key]; };
  function targetAt(e) {
    aim(e);
    // Small things win over the big part behind them.
    return ray.intersectObjects(hits, false).sort((a, b) => RANK[a.object.userData.target.kind] - RANK[b.object.userData.target.kind] || a.distance - b.distance)[0]?.object.userData.target;
  }
  function slotAt(e) { aim(e); return up(ray.intersectObject(pcGroup, true).find((h) => h.object.visible)?.object, 'slot'); }
  // What the player is looking at in the room, if it is close enough to use.
  function placeAt(at, reach = REACH) {
    ray.setFromCamera(new THREE.Vector2(at.x, at.y), camera);
    const hit = ray.intersectObjects([...room.targets, pcGroup], true).find((h) => h.object.visible);
    return hit && hit.distance < reach ? up(hit.object, 'go') : null;
  }
  let looking = null;
  function use() { if (view === 'room' && !glide && looking) onGo(looking); }
  // Some browsers refuse to capture the mouse. Dragging to look still works there, and the click counts as a use.
  const locked = () => document.pointerLockElement === canvas;
  function lock(refused) { Promise.resolve(canvas.requestPointerLock?.()).catch(refused || (() => {})); }
  let letGo = false;
  function unlock() { if (locked()) { letGo = true; document.exitPointerLock(); } }
  // Losing the mouse without asking means the player pressed Esc or switched windows.
  document.addEventListener('pointerlockchange', () => { if (locked()) return; if (!letGo && !busy()) onPause(); letGo = false; });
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
    const t = targetAt(e);
    const slot = t ? null : slotAt(e);
    canvas.style.cursor = t ? 'pointer' : 'grab';
    onHover(t || slot ? { target: t, slot, x: e.clientX, y: e.clientY } : null);
  });
  canvas.addEventListener('pointerleave', () => { if (!hold) onHover(null); });

  const hands = createHands({ box, disc, still, drawItem, reflections });
  // High quality adds a glow round anything brighter than white.
  let fancy = false;
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }));
  const handsPass = new RenderPass(hands.scene, hands.camera);
  handsPass.clear = false; handsPass.clearDepth = true;
  const bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.4, 0.5, 1.05);
  for (const pass of [new RenderPass(scene, camera), handsPass, bloom, new OutputPass()]) composer.addPass(pass);
  let lookTimer = 0;
  let holdTime = 0.6;
  let last = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    onFrame(dt);
    if (hold) {
      hold.k += dt / holdTime;
      onHover({ target: hold.target, x: hold.x, y: hold.y, progress: Math.min(hold.k, 1) });
      const s = pcGroup.children.find((c) => c.userData.screw === `${hold.target.slot}${hold.target.i}`);
      if (s && !still) s.rotation.z += dt * 14;
      hands.reach(toScreen(hold.x, hold.y), 0.12);
      if (hold.k >= 1) { const t = hold.target; hold = null; onHover(null); onAct(t); }
    }
    const beat = still ? 0.2 : 0.15 + 0.1 * Math.sin(now / 220);
    for (const m of pulsing) m.material.emissiveIntensity = m.userData.strong ? 0.6 : beat * (m.userData.dim ?? m.userData.bright ?? 1);
    if (!still) for (const f of fans) f.rotation.z += dt * 16;
    if (moving.length) stale = 2;
    for (const m of [...moving]) {
      m.t = Math.min(m.t + dt / 0.28, 1);
      const k = m.out ? m.t ** 2 : (1 - m.t) ** 2;
      m.g.position.set(m.from.x, m.from.y + k * 0.6, m.from.z + k * 4);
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
    shine(now);
    if (stale > 0) { renderer.shadowMap.needsUpdate = true; stale--; }
    const showHands = view === 'room' || view === 'bench';
    if (showHands) hands.update(dt, { walking: view === 'room' ? walking : 0, stride, turning: !!hold, low: view === 'bench' });
    if (fancy) { handsPass.enabled = showHands; composer.render(); return; }
    renderer.clear();
    renderer.render(scene, camera);
    if (showHands) { renderer.clearDepth(); renderer.render(hands.scene, hands.camera); }
  });
  resize();

  return {
    setPc, setRoom, setView, slide, startHold, stopHold, use, lock, unlock,
    setClock(light, shown) { room.setClock(light, shown); stale = 1; },
    setLamps(level) { room.setLamps(level); },
    setMouseSpeed(n) { mouseSpeed = n; },
    setQuality(high) { fancy = high; room.setOutside(high ? 0.42 : 1); renderer.setPixelRatio(high ? Math.min(devicePixelRatio, 2) : 0.8); room.setShadows(high ? 4096 : 1024); stale = 2; resize(); },
    setTool: hands.setTool,
    setStick(x, y) { stick = { x, y }; },
    reach(at) { hands.reach(toScreen(at.x, at.y), 0.22); },
    setHoldTime(s) { holdTime = s; },
    cost: () => ({ calls: renderer.info.render.calls, triangles: renderer.info.render.triangles }),
    // Screen position of a target, used for keyboard play.
    where(target) {
      const m = hits.find((h) => same(h.userData.target, target));
      if (!m) return null;
      const v = m.getWorldPosition(new THREE.Vector3()).project(camera); const r = canvas.getBoundingClientRect();
      return { x: r.left + ((v.x + 1) / 2) * r.width, y: r.top + ((1 - v.y) / 2) * r.height };
    },
  };
}
