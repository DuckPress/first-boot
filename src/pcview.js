// One PC in the 3D world: its parts, screws, cables and lights, and a click spot for everything the rules allow.
// It needs no screen, so test.js can check that nothing the player must click is ever missing.
import * as THREE from 'three';
import { PARTS } from './parts.js';
import { CABLES, FULL, neededCables } from './rules.js';
import { COLOURS, lighting, ledKey } from './style.js';
import { texture } from './textures.js';
import { BOARD_Z, PLACE, DUST, box, disc, mat, model, cablePath, tubePath, screwSpots, radiatorBox, TANK_AT, LIQUID } from './models.js';

const HIGHLIGHT = 0xffc83d;
const RANK = { screw: 0, cable: 0, dust: 0, paste: 1, fill: 1, drain: 1, tie: 1, slot: 2, part: 3 };
// Copies of moulded parts share their shapes and materials, so only what belongs to this PC may go.
export const free = (group) => group.traverse((o) => { if (!o.geometry?.userData.shared) o.geometry?.dispose(); if (!o.material?.userData.shared) o.material?.dispose(); });
const same = (a, b) => a && b && a.kind === b.kind && a.slot === b.slot && a.i === b.i;

// `lit` lets glowing parts light up the case. It costs a real light, so only the PC on the bench has one.
export function createPcView(parent, { still = false, lit = false } = {}) {
  const pcGroup = new THREE.Group();
  parent.add(pcGroup);
  let hits = [];
  let pulsing = [];
  let fans = [];
  let partGroups = {};
  let lamps = [];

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
  function set(pc, targets = [], light = '', focus = null) {
    free(pcGroup);
    pcGroup.clear();
    hits = []; pulsing = []; fans = []; partGroups = {}; lamps = [];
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

  return {
    group: pcGroup, set, shine,
    part: (slot) => partGroups[slot],
    screw: (t) => pcGroup.children.find((c) => c.userData.screw === `${t.slot}${t.i}`),
    spot: (target) => hits.find((h) => same(h.userData.target, target)),
    // What a ray from the player's mouse lands on. Small things win over the big part behind them.
    pick: (ray) => ray.intersectObjects(hits, false).sort((a, b) => RANK[a.object.userData.target.kind] - RANK[b.object.userData.target.kind] || a.distance - b.distance)[0]?.object.userData.target,
    pulse(beat) { for (const m of pulsing) m.material.emissiveIntensity = m.userData.strong ? 0.6 : beat * (m.userData.dim ?? m.userData.bright ?? 1); },
    spin(by) { for (const f of fans) f.rotation.z += by; },
  };
}
