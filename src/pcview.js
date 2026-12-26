// One PC in the 3D world: its parts, screws, cables and lights, and a click spot for everything the rules allow.
// It needs no screen, so test.js can check that nothing the player must click is ever missing.
import * as THREE from 'three';
import { PARTS } from './parts.js';
import { CABLES, FULL, neededCables, screenLit } from './rules.js';
import { COLOURS, faceOf, lighting, ledKey } from './style.js';
import { texture } from './textures.js';
import { ROUTED, routeOf } from './cables.js';
import { layoutOf } from './layout.js';
import { BOARD_Z, bake, cast, finish, box, disc, mat, model, cablePath, tubePath, riser, screwSpots, radiatorBox, drawLead, TANK_AT, LIQUID } from './models.js';

const HIGHLIGHT = 0xffc83d;
const RANK = { screw: 0, cable: 0, dust: 0, route: 0, pick: 0, paste: 1, fill: 1, drain: 1, tie: 1, untie: 1, slot: 2, part: 3 };
// Copies of moulded parts share their shapes, so only what belongs to this PC may go. Materials are left to the browser: they hold nothing
// on the graphics card but a claim on their shader, and when the last claim goes, the next click has to wait for that shader to be built again.
export const free = (group) => group.traverse((o) => { if (!o.geometry?.userData.shared) o.geometry?.dispose(); });
// A PC is drawn again after every screw. Most of its small shapes come out just as they were, so those are kept: sending a hundred of them
// to the graphics card once more took longer than drawing the whole shop.
const kept = new Map();
function keepShapes(group) {
  group.traverse((o) => {
    const g = o.geometry; const p = g?.parameters; if (!p || !o.visible || g.userData.shared || o.material.map) return;
    const way = p.path && p.path.points; if (p.path && !way) return;
    const key = `${g.type} ${JSON.stringify({ ...p, path: way && way.map((v) => v.toArray().map((n) => n.toFixed(4))) })}`; const old = kept.get(key);
    if (old) { g.dispose(); o.geometry = old; } else if (kept.size < 700) { g.userData.shared = true; kept.set(key, g); }
  });
}
const same = (a, b) => a && b && a.kind === b.kind && a.slot === b.slot && a.i === b.i;

// `lit` lets glowing parts light up the case. It costs a real light, so only the PC on the bench has one.
// `whole` melts it down to as few shapes as it can, for a PC that nobody will work on: a hundred screws and wires cost more than a hundred thousand corners.
// `desk` also draws what lies in front of the PC, which would hang in the air on a stand in the window.
export function createPcView(parent, { still = false, lit = false, desk = true, whole = false } = {}) {
  const pcGroup = new THREE.Group();
  parent.add(pcGroup);
  let hits = [];
  let pulsing = [];
  let fans = [];
  let partGroups = {};
  let lamps = [];
  let home = null; let base = 0; // where a full-size PC stands, and which way it looks
  let plan = null; let side = 0;
  // Turns the PC on its spot. Smaller cases stand on the same spot, in the middle of it.
  function face(angle) { pcGroup.rotation.y = base + angle; pcGroup.position.copy(home).add(new THREE.Vector3(-plan.midX, -2.65 - plan.bottom, -plan.midZ).multiplyScalar(pcGroup.scale.x).applyEuler(pcGroup.rotation)); pcGroup.updateMatrixWorld(true); }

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
  if (lit) parent.add(inside);
  function set(pc, targets = [], light = '', focus = null, melt = whole) {
    free(pcGroup);
    pcGroup.clear();
    hits = []; pulsing = []; fans = []; partGroups = {}; lamps = [];
    inside.intensity = 0;
    if (!pc) return;
    const L = layoutOf(pc); const places = L.slots;
    if (!home) { home = pcGroup.position.clone(); base = pcGroup.rotation.y; }
    plan = L; side = L.sandwich && pc.turned ? Math.PI : 0; face(0); // everything is measured while it looks this way
    const find = (kind, slot, i) => targets.find((t) => t.kind === kind && t.slot === slot && (i === undefined || t.i === i));
    const glow = (mesh, target) => {
      if (mesh.material.userData.shared) { mesh.material = mesh.material.clone(); mesh.material.userData = {}; }
      mesh.material.emissive.set(HIGHLIGHT);
      mesh.userData.strong = same(target, focus);
      pulsing.push(mesh);
    };
    const glowAll = (g, t) => g.traverse((o) => { if (o.material?.emissive) glow(o, t); });
    const group = (slot, g) => {
      if (places[slot]) { g.position.set(...places[slot].at); if (places[slot].rot) g.rotation.set(...places[slot].rot); }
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
    const screws = (slot, have, part) => screwSpots(slot, part, L).forEach(([x, y, z], i) => {
      const tight = have[i]; const fitting = slot === 'cooler' && i >= 4;
      const away = L.sandwich && (slot === 'gpu' || (slot === 'panel' && side)) ? -1 : 1; // on the far side of the wall, everything faces the other way
      if (away < 0 && slot === 'panel') z = -1.12 - L.back - 0.07;
      const g = new THREE.Group(); if (away < 0) g.rotation.y = Math.PI;
      g.position.set(x, y, z + away * (tight ? 0 : fitting ? 0.07 : 0.13));
      if (fitting) { disc(g, 0.13, 0.17, 0xc9d1d6, 0, 0, 0, 12, { metal: 0.9, rough: 0.25 }); for (let k = 0; k < 6; k++) { const n = box(g, 0.02, 0.28, 0.1, 0x59636b, 0, 0, 0, { round: 0 }); n.rotation.z = (k * Math.PI) / 6; } } else {
        g.add(cast(`screw ${tight}`, (s) => { disc(s, 0.09, 0.06, 0xdfe5e8, 0, 0, 0, 14, { metal: 0.9, rough: 0.25 }); box(s, 0.12, 0.026, 0.02, 0x20262b, 0, 0, 0.03).rotation.z = tight ? 0.7 : 0; disc(s, 0.035, 0.16, 0xaeb8bf, 0, 0, -0.08, 8, { metal: 0.9, rough: 0.25 }); }));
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
        addHit(t, x, y, z + away * 0.1, 0.42, 0.42, 0.42);
      }
      if (fitting && !tight && pc.coolant.level) drip(x, y - 0.1, z);
    });
    const drip = (x, y, z) => { for (let k = 0; k < 4; k++) { const d = disc(pcGroup, 0.035 + k * 0.006, 0.05, liquid(), x + (k % 2) * 0.02, y - k * 0.2 - k * k * 0.03, z, 10, { rough: 0.1 }); d.rotation.x = 0; } const p = disc(pcGroup, 0.34, 0.015, liquid(), x, -2.6, 0.5, 20, { rough: 0.08 }); p.rotation.x = 0; p.scale.x = 1.5; };
    const liquid = () => LIQUID[pc.coolant.murky ? 'murky' : pc.coolant.color];

    for (const slot of ['case', ...Object.keys(places)]) {
      if (!desk && ['keyboard', 'mouse', 'headset'].includes(slot)) continue;
      const part = pc.parts[slot]; const p = PARTS[part?.id];
      const place = places[slot] || { at: [L.midX, L.midY, 0], size: [L.wide, L.high, 2.26] };
      const { at, size, mid = [0, 0, 0] } = place;
      if (slot === 'panel' ? pc.panel.on : part) {
        const g = group(slot, slot === 'panel' ? model('panel', pc.parts.case.id) : model(slot, part.id, part.at, L, part.kb));
        if (part?.crooked) { g.rotation.set(0, -0.16, -0.1); g.position.z += 0.06; } // one end is out of its slot, and sags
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
        if (t.rad) { const b = radiatorBox(t.rad, ['top', 'front'][t.i], L); ghost(t, ...b.size, b.x, b.y, b.z); } else ghost(t, ...size, at[0] + mid[0], at[1] + mid[1], at[2] + mid[2]);
      }
    }
    const [cx, cy, cz] = places.cpu.at;
    if (pc.paste && !pc.parts.cooler) disc(pcGroup, 0.13, 0.03, 0xd5d8d6, cx, cy, cz + 0.08, 12, { rough: 0.4 });
    const paste = find('paste', 'cpu');
    if (paste) { glow(box(pcGroup, 0.42, 0.42, 0.04, HIGHLIGHT, cx, cy, cz + 0.09), paste); addHit(paste, cx, cy, cz + 0.15, 0.8, 0.8, 0.4); }

    // Cables, dressed in the colours of the cable set when there is one
    const set = PARTS[pc.parts.sleeves?.id]; const cheap = PARTS[pc.parts.psu?.id]?.grade === 'bare';
    for (const id of neededCables(pc)) {
      const t = find('cable', id); const move = find('pick', id);
      if (!pc.cables[id] && !t && id !== 'riser') continue;
      if (id === 'riser') { const end = riser(pcGroup, L, !!pc.cables.riser); if (t) { end.material.color.set(HIGHLIGHT); glow(end, t); addHit(t, ...L.riser, 1, 0.5, 0.5); } continue; }
      if (CABLES[id].lead) {
        const [x, y, z] = places[id].at; const lead = new THREE.Group(); lead.position.set(x, y, z); pcGroup.add(lead); const shapes = drawLead(lead, PARTS[pc.parts[id].id].gives);
        if (t) { glow(box(pcGroup, 0.42, 0.13, 0.13, HIGHLIGHT, x + 0.36, y + 0.02, z + 0.98), t); addHit(t, x + 0.36, y, z + 0.95, 0.55, 0.36, 0.4); // from inside, because the case hides the plug itself from most sides
          for (const m of shapes) { m.material.color.set(HIGHLIGHT); glow(m, t); } addHit(t, x - 0.24, y + 0.1, z + 0.4, 0.45, 0.6, 0.7); } continue;
      }
      if (id === 'hdd' || id === 'screen') {
        const [x, y, z] = places[id].at; const board = places.board; const edge = board.at[0] + board.size[0] / 2; const low = board.at[1] - board.size[1] / 2;
        const wire = (r, color, points) => { const m = finish(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((v) => new THREE.Vector3(...v))), 30, r, 8), mat(color, { rough: 0.8 })), color, { rough: 0.8 }); pcGroup.add(m); };
        const w = id === 'screen' && PARTS[pc.parts.screen.id].wide / 180; const plug = id === 'hdd' ? [x - 0.88, y + 0.03, z + 0.25, 0.14, 0.17, 0.5] : [x - w - 0.03, y - 0.12, z + 0.05, 0.1, 0.24, 0.12];
        if (t) { glow(box(pcGroup, ...plug.slice(3), HIGHLIGHT, ...plug.slice(0, 3)), t); addHit(t, plug[0], plug[1], plug[2] + 0.1, 0.45, 0.45, 0.6); continue; }
        if (id === 'screen') { wire(0.022, 0x15181b, [[x - w, y - 0.12, z], [(x - w + edge) / 2, y - 0.2, z - 0.03], [edge - 0.05, Math.max(low + 0.15, y - 0.3), BOARD_Z + 0.06]]); continue; }
        wire(0.05, 0x15181b, [[L.psuRight, places.psu.at[1] - 0.1, z + 0.25], [L.psuRight + 0.25, places.psu.at[1] - 0.25, z + 0.25], [x - 0.95, y + 0.03, z + 0.25], [x - 0.8, y, z + 0.25]]);
        wire(0.03, 0xb3261e, [[x - 0.8, y, z - 0.15], [x - 0.95, y + 0.1, z - 0.4], [edge + 0.16, low - 0.15, -1.04], [edge + 0.12, Math.max(low + 0.2, -0.4), -1.02], [edge - 0.06, Math.max(low + 0.3, -0.18), BOARD_Z + 0.08]]);
        continue;
      }
      const tube = CABLES[id].tube;
      const path = tube ? tubePath(pc, id) : new THREE.CatmullRomCurve3(cablePath(pc, id));
      const strand = (r, color, look = {}, dx = 0, dy = 0) => { const m = finish(new THREE.Mesh(new THREE.TubeGeometry(path, tube ? 90 : 40, r, 10), mat(color, look)), color, look); m.position.set(dx, dy, -dx); m.castShadow = m.receiveShadow = !look.transparent; pcGroup.add(m); if (move && m.material.emissive) glow(m, move); return m; };
      if (t) strand(0.06, HIGHLIGHT, { transparent: true, opacity: 0.25 });
      else if (tube) {
        if (pc.coolant.level) strand(['white', 'pink'].includes(pc.coolant.color) ? 0.085 : 0.066, liquid(), { rough: 0.15, emissive: liquid(), emissiveIntensity: 0.08 });
        strand(0.09, 0xeaf6fa, { transparent: true, opacity: 0.22, rough: 0.04, depthWrite: false });
      } else if (id === 'fan') strand(0.025, 0x1b2024, { rough: 0.8 });
      else if (set) for (let k = 0; k < 6; k++) { const m = strand(0.024, set.color, { rough: 0.9 }, (k % 3) * 0.05 - 0.05, Math.floor(k / 3) * 0.052 - 0.026); if (set.lit) { m.material.dispose(); m.material = new THREE.MeshBasicMaterial(); m.name = 'lamp'; m.userData.slot = 'sleeves'; delete m.userData.finish; } }
      else if (cheap) [0xd8b12c, 0xb3261e, 0x1b1f23, 0xd9702b].forEach((c, k) => strand(0.026, c, { rough: 0.7 }, (k % 2) * 0.05 - 0.025, Math.floor(k / 2) * 0.05 - 0.025));
      else strand(0.065, 0x15181b, { rough: 0.8 });
      const end = path.getPointAt(1);
      if (tube && !t) continue;
      if (move) { // A cable can be taken anywhere along its length. The first spot is the one the keyboard uses, so it is the one furthest from the other cables.
        const many = Math.ceil(path.getLength() / 0.25); const spots = Array.from({ length: many + 1 }, (_, k) => path.getPointAt(k / many)); const others = ROUTED.filter((o) => o !== id && pc.cables[o]).flatMap((o) => cablePath(pc, o));
        const clear = (v, k) => Math.min(1, ...others.map((o) => Math.hypot(o.x - v.x, o.y - v.y))) - Math.abs(k / many - 0.5) * 0.3; const best = spots.reduce((b, v, k) => (clear(v, k) > clear(spots[b], b) ? k : b), 0);
        for (const at of [spots[best], ...spots.filter((_, k) => k !== best)]) addHit(move, at.x, at.y, at.z, 0.32, 0.32, 0.32);
      }
      const plug = box(pcGroup, id === 'main' ? 0.14 : 0.2, id === 'main' ? 0.55 : 0.14, 0.18, set ? set.color : cheap ? 0xe9e4d8 : 0x15181b, end.x, end.y, end.z);
      if (t) { glow(plug, t); addHit(t, end.x, end.y, end.z + 0.1, 0.6, 0.6, 0.6); }
    }
    for (const t of targets) {
      const mark = (x, y, z, w, h, d, big = 0.6) => { const m = box(pcGroup, w, h, d, HIGHLIGHT, x, y, z); glow(m, t); addHit(t, x, y, z, Math.max(w, big), Math.max(h, big), Math.max(d, big)); return m; };
      if (t.kind === 'cable' && t.slot.startsWith('led-')) { const s = t.slot.slice(4); const { at: [x, y, z], size: [w, h] } = places[s]; if (s === 'strip2') mark(x - 0.14, y - h / 2 + 0.05, z, 0.2, 0.2, 0.2); else if (s.startsWith('strip')) mark(x - w / 2 + 0.1, y + (s === 'strip3' ? 0.14 : -0.14), z, 0.2, 0.2, 0.2); else mark(x - 0.2, y + (s === 'fan3' ? -0.2 : 0), z + 0.6, 0.18, 0.18, 0.18); }
      if (t.kind === 'route') { // drawn over everything, because a cooler or a fan can hide the hole
        const [x, y] = Object.values(L.holes)[t.i] || L.loose || [L.psuRight + 0.4, L.psuTop + 0.1]; const z = t.i < 0 ? L.loose?.[2] ?? 0.6 : -1; const wide = t.i === 0;
        const m = mark(x, y, z, wide ? 0.6 : 0.3, wide ? 0.3 : t.i < 0 ? 0.3 : 0.75, 0.06, 0.5); Object.assign(m.material, { depthTest: false, transparent: true, opacity: 0.8 }); m.renderOrder = 5;
      }
      if (t.kind === 'tie' || t.kind === 'untie') mark(...(L.tie || [L.tiny ? L.psuRight + 0.55 : 1.2, L.bottom + 0.3, 0.4]), 0.34, 0.1, 0.34, 0.7); // on the floor of the case, clear of every cable
      if (t.kind === 'fill') mark(TANK_AT.x, TANK_AT.y + 0.72, TANK_AT.z, 0.3, 0.1, 0.3, 0.9);
      if (t.kind === 'drain') mark(TANK_AT.x, TANK_AT.y - 0.75, TANK_AT.z + 0.5, 0.2, 0.2, 0.12, 0.9);
    }
    if (pc.tidy) for (const id of ROUTED) if (pc.cables[id]) { const p = new THREE.CatmullRomCurve3(cablePath(pc, id)).getPointAt(0.3); box(pcGroup, 0.2, 0.06, 0.2, 0x0b0d0e, p.x, p.y, p.z, { round: 0.02 }); }
    if (PARTS[pc.parts.cooler?.id]?.loop && pc.coolant.level) { const h = (1.06 * pc.coolant.level) / FULL; const m = disc(pcGroup, 0.29, h, liquid(), TANK_AT.x, TANK_AT.y - 0.5 + h / 2, TANK_AT.z, 24, { rough: 0.1, emissive: liquid(), emissiveIntensity: 0.07, transparent: pc.coolant.color === 'clear', opacity: 0.6 }); m.rotation.x = 0; }

    if (pc.parts.screen && pc.on && screenLit(pc)) {
      const { wide, high } = PARTS[pc.parts.screen.id]; const [x, y, z] = places.screen.at; const what = faceOf(pc) === 'temp' ? `temp ${Math.round(pc.heat || 40)}` : faceOf(pc);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(wide / 90 - 0.1, high / 90 - 0.1), new THREE.MeshBasicMaterial({ map: texture('face', what) })); m.position.set(x, y, z + 0.045); pcGroup.add(m);
    }
    pc.dust.forEach((d, i) => {
      if (!d || !pc.parts.case) return;
      const [x, y, z] = L.dust[i];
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
        box(pcGroup, 0.09, 0.09, 0.06, c, L.plugs.lights[0], L.plugs.lights[1] - i * 0.14 * (L.itx ? 0.75 : 1), BOARD_Z + 0.1, on || ok ? { emissive: c, emissiveIntensity: 1.6 } : {});
      });
    }
    for (const t of targets) console.assert(hits.some((h) => same(h.userData.target, t)), `Nothing to click for: ${t.label}`);
    if (pc.on) pcGroup.traverse((o) => { if (o.name === 'rotor') fans.push(o); });
    lightUp(pc); if (melt) bake(pcGroup, true); else keepShapes(pcGroup); face(side);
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

  return {
    group: pcGroup, set, shine, face, get side() { return side; },
    part: (slot) => partGroups[slot],
    screw: (t) => pcGroup.children.find((c) => c.userData.screw === `${t.slot}${t.i}`),
    spot: (target) => hits.find((h) => same(h.userData.target, target)),
    // What a ray from the player's mouse lands on. Small things win over the big part behind them.
    pick: (ray) => ray.intersectObjects(hits, false).sort((a, b) => RANK[a.object.userData.target.kind] - RANK[b.object.userData.target.kind] || a.distance - b.distance)[0]?.object.userData.target,
    pulse(beat) { for (const m of pulsing) m.material.emissiveIntensity = m.userData.strong ? 0.6 : beat * (m.userData.dim ?? m.userData.bright ?? 1); },
    spin(by) { for (const f of fans) f.rotation.z += by; },
  };
}
