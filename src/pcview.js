// One PC in the 3D world: its parts, screws, cables and lights, and a click spot for everything the rules allow.
// It needs no screen, so test.js can check that nothing the player must click is ever missing.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PARTS } from './parts.js';
import { CABLES, FULL, neededCables, burntPlug, screenLit, hasLoop, wiresFor, wiredTo } from './rules.js';
import { portsOf } from './ports.js';
import { drawBackOf, drawPlug, drawWire, plugLong } from './back.js';
import { ENDS } from './benchtop.js';
import { joinsOf, closed, port, gradeOf, flowOf, airIn } from './loop.js';
import { COLOURS, faceOf, lighting, ledKey } from './style.js';
import { texture } from './textures.js';
import { ROUTED } from './cables.js';
import { kindAt, filmOf, isThin, slackOf } from './dust.js';
import { layoutOf } from './layout.js';
import { GEAR_SLOTS, turnOf, rightTurn } from './desk.js';
import { BAYS, HENS, HALVES, lampOf } from './special.js';
import { pieces } from './crafted.js';
import { lampLight, lampMaterial, markLamp, addHalo, halos } from './glow.js';
import { BOARD_Z, bake, cast, finish, box, disc, mat, model, cablePath, tubePath, joinPath, riser, screwSpots, radiatorBox, drawLead, TANK_AT, LIQUID } from './models.js';

const HIGHLIGHT = 0xffc83d;
// How each kind of dust is drawn: how large, how many sheets of it, and their colour. The sheets stand at all angles, so a clump looks round.
const DUST = { lint: [0.74, 5, 0xffffff], fur: [0.86, 4, 0xffffff], web: [1.15, 1, 0xffffff], film: [1.3, 1] }; const SHEET = new THREE.PlaneGeometry(1, 1); SHEET.userData.shared = true;
const RANK = { front: 3, knob: 0, wire: 0, plug: 0, pull: 0, screw: 0, cable: 0, dust: 0, route: 0, pick: 0, end: 0, join: 0, paste: 1, fill: 1, drain: 1, tie: 1, untie: 1, slot: 2, part: 3 };
// Copies of moulded parts share their shapes, so only what belongs to this PC may go. Materials are left to the browser: they hold nothing
// on the graphics card but a claim on their shader, and when the last claim goes, the next click has to wait for that shader to be built again.
export const free = (group) => group.traverse((o) => { if (!o.geometry?.userData.shared) o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); });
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
// Twelve wires side by side, bunched where they leave the power supply and spread to the width of the plug, with the combs that keep them flat.
// Worked back from the plug, where the ribbon stands upright. Kept with the path it follows, because a PC is drawn again after every screw.
const ribbons = new WeakMap();
function ribbon(points) {
  if (!ribbons.has(points)) {
    const path = new THREE.CatmullRomCurve3(points); const n = 44; const at = path.getSpacedPoints(n); const way = at.map((_, i) => path.getTangentAt(i / n)); const side = []; let w = new THREE.Vector3(0, 1, 0);
    for (let i = n; i >= 0; i--) { w = w.clone().addScaledVector(way[i], -w.dot(way[i])).normalize(); side[i] = w; }
    const spread = (i) => 0.4 + 0.6 * THREE.MathUtils.smoothstep(i / n, 0, 0.45);
    const geometry = mergeGeometries(Array.from({ length: 12 }, (_, s) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(at.map((p, i) => p.clone().addScaledVector(side[i], (s - 5.5) * 0.045 * spread(i)))), n, 0.024, 5)));
    geometry.userData.shared = true; geometry.parameters = {};
    ribbons.set(points, { geometry, combs: [0.5, 0.7, 0.88].map((k) => { const i = Math.round(k * n); return new THREE.Matrix4().makeBasis(side[i], way[i], side[i].clone().cross(way[i])).setPosition(at[i]); }) });
  }
  return ribbons.get(points);
}
const same = (a, b) => a && b && a.kind === b.kind && a.slot === b.slot && a.i === b.i;

// `lit` lets glowing parts light up the case. It costs a real light, so only the PC on the bench has one.
// `whole` melts it down to as few shapes as it can, for a PC that nobody will work on: a hundred screws and wires cost more than a hundred thousand corners.
// `wires` draws the wires of the bench, plugged in or lying next to the PC. `wireEnds` says where the keyboard and the mouse are.
// `desk` also draws what lies in front of the PC, which would hang in the air on a stand in the window.
export function createPcView(parent, { still = false, lit = false, desk = true, whole = false, wireEnds = null } = {}) {
  const pcGroup = new THREE.Group();
  parent.add(pcGroup);
  let hits = [];
  let pulsing = [];
  let fans = [];
  let partGroups = {};
  let lamps = [];
  let stream = null; // what drifts along with the water: see flow()
  let home = null; let base = 0; // where a full-size PC stands, and which way it looks
  let plan = null; let side = 0;
  // Turns the PC on its spot. Smaller cases stand on the same spot, in the middle of it. With its back to you it needs room behind it for its length.
  function face(angle) { pcGroup.rotation.y = base + angle; pcGroup.position.copy(home).add(new THREE.Vector3(0, 0, wireEnds ? -0.9 * Math.sin(angle) : 0)).add(new THREE.Vector3(-plan.midX, -2.65 - plan.bottom, -plan.midZ).multiplyScalar(pcGroup.scale.x).applyEuler(pcGroup.rotation)); pcGroup.updateMatrixWorld(true); }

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
  function set(pc, targets = [], light = '', focus = null, melt = whole, back = false) {
    free(pcGroup);
    pcGroup.clear();
    hits = []; pulsing = []; fans = []; partGroups = {}; lamps = []; stream = null; const runs = [];
    inside.intensity = 0;
    if (!pc) return;
    const L = layoutOf(pc); const places = L.slots;
    if (!home) { home = pcGroup.position.clone(); base = pcGroup.rotation.y; }
    plan = L; side = back ? Math.PI / 2 : (L.sandwich || PARTS[pc.parts.board?.id]?.behind) && pc.turned ? Math.PI : 0; face(0); // everything is measured while it looks this way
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
      const tight = have[i]; const fitting = slot === 'fits' || (slot === 'cooler' && i >= 4);
      const away = L.sandwich && (slot === 'gpu' || (slot === 'panel' && side)) ? -1 : 1; // on the far side of the wall, everything faces the other way
      if (away < 0 && slot === 'panel') z = -1.12 - L.back - 0.07; const turned = away < 0 && slot === 'panel';
      const g = new THREE.Group(); if (away < 0) g.rotation.y = Math.PI;
      g.position.set(x, y, z + away * (tight ? 0 : fitting ? 0.07 : 0.13));
      if (fitting) { disc(g, 0.13, 0.17, 0xc9d1d6, 0, 0, 0, 12, { metal: 0.9, rough: 0.25 }); for (let k = 0; k < 6; k++) { const n = box(g, 0.02, 0.28, 0.1, 0x59636b, 0, 0, 0, { round: 0 }); n.rotation.z = (k * Math.PI) / 6; } } else {
        // One that is out lies in the tray. It only comes back to its hole while somebody turns it.
        if (!tight) disc(g, 0.05, 0.02, 0x0b0d0e, 0, 0, turned ? -0.13 : -0.12, 12, { rough: 1 });
        const body = new THREE.Group(); body.visible = tight; g.userData.body = body; g.add(body);
        body.add(cast(`screw ${tight}`, (s) => { disc(s, 0.09, 0.06, 0xdfe5e8, 0, 0, 0, 14, { metal: 0.9, rough: 0.25 }); box(s, 0.12, 0.026, 0.02, 0x20262b, 0, 0, 0.03).rotation.z = tight ? 0.7 : 0; disc(s, 0.035, 0.16, 0xaeb8bf, 0, 0, -0.08, 8, { metal: 0.9, rough: 0.25 }); }));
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

    // The joined tubes, with a collar at every port. With `t`, a click anywhere on them takes the whole lot out.
    const joints = (t) => {
      const p = PARTS[pc.parts.tube.id]; const metal = PARTS[pc.parts.fits.id].color; const r = p.thick ? 0.105 : 0.09;
      const joins = joinsOf(pc); const order = []; for (let at = joins.tank ? 'tank' : Object.keys(joins)[0]; at && joins[at] && !order.includes(at); at = joins[at]) order.push(at); for (const at of Object.keys(joins)) if (!order.includes(at)) order.push(at);
      const wetTo = Math.ceil((order.length * pc.coolant.level) / FULL); // the coolant creeps on from the tank, tube by tube, with every squeeze
      for (const [n, from] of order.entries()) {
        const to = joins[from]; const wet = n < wetTo; const path = joinPath(pc, from, to, gradeOf(pc, from), !p.hard); if (wet) runs.push(path);
        const strand = (radius, color, look) => { const m = finish(new THREE.Mesh(new THREE.TubeGeometry(path, 90, radius, 10), mat(color, look)), color, look); m.castShadow = m.receiveShadow = !look.transparent; pcGroup.add(m); return m; };
        if (wet && !p.dark) strand(r - 0.024, liquid(), { rough: 0.15, emissive: liquid(), emissiveIntensity: 0.08 });
        const skin = p.dark ? strand(r, 0x15181b, { rough: 0.75 }) : strand(r, 0xeaf6fa, { transparent: true, opacity: wet ? 0.24 : 0.36, rough: 0.04, depthWrite: false });
        for (const [x, y, z] of [port(pc, from, true), port(pc, to, false)]) disc(pcGroup, r + 0.03, 0.13, metal, x, y, z, 16, { metal: 0.9, rough: 0.28 });
        if (t) { glow(skin, t); for (const k of [0.5, 0.35, 0.65, 0.2, 0.8]) { const at = path.getPointAt(k); addHit(t, at.x, at.y, at.z, 0.34, 0.34, 0.34); } }
      }
    };
    const extra = (to, name, coat, x = 0, y = 0, z = 0) => { const e = new THREE.Group(); e.position.set(x, y, z); pieces(e, name, coat); bake(e, true); to.add(e); return e; };
    // What can be seen of how a thing is set: a button, a cover, a lamp.
    const state = (slot, g, part, p) => {
      const at = GEAR_SLOTS.includes(slot) || slot === 'beside' ? turnOf(pc, slot) : 0; const { id } = part;
      if (slot === 'monitor' && pc.parts.arm) { g.traverse((o) => { if (o.userData.foot) o.visible = false; }); const by = turnOf(pc, 'arm') - rightTurn(pc, 'arm'); g.position.y += by < 0 ? -0.1 : by > 0 ? 0.75 : 0.35; g.rotation.x = by < 0 ? 0.14 : by > 0 ? -0.28 : 0; }
      if (id === 'parlour') extra(g, 'gear parlour button', 0, 0, 0, at ? -0.03 : 0);
      if (id === 'keyhole') extra(g, 'gear keyhole cover', 0, at ? 0.33 : 0);
      if (id === 'heron') extra(g, 'gear heron spring').position.x = at * 0.05;
      if (id === 'sandbag' && !part.spent) extra(g, 'beside sandbag light');
      if (id === 'hotwater') extra(g, 'beside hotwater plug', 0, at ? -0.19 : 0.19);
      if (id === 'caravan') extra(g, 'beside caravan switch', 0, 0, at ? 0 : -0.02);
      if (id === 'ribbon' && part.until) extra(g, 'beside ribbon c');
      if (HALVES.includes(slot) && !part.broken) extra(g, 'half light'); if (HENS.includes(slot) && !part.broken && !part.crooked && pc.on) extra(g, 'hen light');
      if (BAYS.includes(slot)) { const x = L.front + 0.02 - g.position.x; extra(g, 'drawer', 0, x); const lamp = { red: 0xff4b3e, amber: 0xffb84d, green: 0x43d17c }[lampOf(pc, slot)]; extra(g, 'drawer light', lamp || 0x39434a, x); }
    };
    for (const slot of ['case', ...Object.keys(places)]) {
      if ((!desk || back) && (['keyboard', 'mouse', 'headset'].includes(slot) || GEAR_SLOTS.includes(slot))) continue; if (!desk && slot === 'beside') continue; if (!desk && slot === 'psu' && L.mini) continue; // its brick lies on the table too
      const part = pc.parts[slot]; const p = PARTS[part?.id];
      const place = places[slot] || { at: [L.midX, L.midY, 0], size: [L.wide, L.high, 2.26] };
      const { at, size, mid = [0, 0, 0] } = place;
      if (slot === 'panel' ? pc.panel.on : part) {
        const g = group(slot, slot === 'panel' ? model('panel', pc.parts.case.id) : model(slot, part.id, slot === 'case' && pc.frontOff ? 'open' : part.at, L, part.kb));
        if (GEAR_SLOTS.includes(slot) || ['beside', ...BAYS, ...HENS, ...HALVES].includes(slot)) state(slot, g, part, p);
        if (part?.crooked) { g.rotation.set(0, -0.16, -0.1); g.position.z += 0.06; } // one end is out of its slot, and sags
        if (slot === 'panel') screws('panel', pc.panel.screws); else if (slot !== 'case') screws(slot, part.screws, part);
        const t = find('part', slot);
        if (slot === 'tube') { g.visible = !closed(pc); joints(t); if (t && !g.visible) continue; }
        if (t) {
          glowAll(g, t);
          // A liquid cooler sprawls over the whole case, so it is picked up by its pump.
          if (HALVES.includes(slot)) addHit(t, at[0], at[1], at[2] + 0.28, 1.4, 0.34, 1.4); // a hand's breadth in front of the frame they sit in
          else if (p?.brick) addHit(t, ...at, ...size);
          else if (p?.rad && p.type === 'cooler') addHit(t, at[0], at[1], at[2] + 0.35, 1, 1, 0.8);
          else if (p?.rad && p.type === 'gpu') addHit(t, at[0] + p.length / 180, at[1] - p.thick / 180, at[2] + p.high / 180, p.length / 90, Math.max(0.3, p.thick / 90), p.high / 90 + 0.1);
          else {
            const b = new THREE.Box3().setFromObject(g);
            const c = b.getCenter(new THREE.Vector3()).sub(pcGroup.position); const s = b.getSize(new THREE.Vector3());
            addHit(t, c.x, c.y, c.z, Math.max(s.x, 0.3), Math.max(s.y, 0.3), s.z);
          }
        }
      }
      if (BAYS.includes(slot) && !part && BAYS.indexOf(slot) < (PARTS[pc.parts.case?.id]?.bays || 0)) extra(pcGroup, 'drawer hole', 0, L.front + 0.02, at[1], 0);
      for (const t of targets) {
        if (t.kind !== 'slot' || t.slot !== slot) continue;
        if (t.rad) { const b = radiatorBox(t.rad, t.at || ['top', 'front'][t.i], L); ghost(t, ...b.size, b.x, b.y, b.z); } else ghost(t, ...size, at[0] + mid[0], at[1] + mid[1], at[2] + mid[2]);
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
        const [x, y, z] = places[id].at; const lead = new THREE.Group(); lead.position.set(x, y, z); pcGroup.add(lead); drawLead(lead, PARTS[pc.parts[id].id].gives); continue;
      }
      if (GEAR_SLOTS.includes(id)) { // over the back edge of the mat
        const { at: [x, y, z], size: [w, , d] } = places[id]; const from = [x + (id === 'monitor' ? 0.35 : w * 0.3), y + 0.06, z - d / 2 - 0.05];
        if (t) { glow(box(pcGroup, 0.16, 0.12, 0.34, HIGHLIGHT, x, y + 0.08, z + d / 2 + 0.28), t); addHit(t, x, y + 0.12, z + d / 2 + 0.28, 0.5, 0.4, 0.5); } else pcGroup.add(finish(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([from, [from[0] + 0.1, y + 0.03, -2.2], [from[0] * 0.6, y + 0.03, -2.6]].map((v) => new THREE.Vector3(...v))), 20, 0.025, 6), mat(0x15181b, { rough: 0.8 })), 0x15181b, { rough: 0.8 }));
        continue;
      }
      if (CABLES[id].wants) { // on the far end of the card
        const slot = CABLES[id].from; const [x, y, z] = places[slot].at; const thin = CABLES[id].wants === 'pins'; const spot = [x + (thin ? 0.75 : 1.2), y - 0.09, z + 0.62]; if (t) { glow(box(pcGroup, 0.2, 0.16, 0.14, HIGHLIGHT, ...spot), t); addHit(t, ...spot, 0.42, 0.36, 0.42); } else extra(pcGroup, thin ? 'pins' : 'feed', 0, ...spot); continue;
      }
      if (PARTS[pc.parts.board?.id]?.behind && ['main', 'cpu', 'fan'].includes(id)) { // through the wall, where nobody sees them
        const k = ['main', 'cpu', 'fan'].indexOf(id); const { at: [bx, by], size: [bw, bh] } = places.board; const spot = [bx + bw / 2 - 0.35 - k * 0.75, by + bh / 2 - 0.35 - (k ? 0 : 0.6), -1.2]; box(pcGroup, k ? 0.5 : 0.42, k ? 0.32 : 0.85, 0.02, 0x0b0d0e, spot[0], spot[1], -1.16, { rough: 1, round: 0 });
        if (t) { glow(box(pcGroup, k ? 0.3 : 0.24, k ? 0.16 : 0.6, 0.12, HIGHLIGHT, ...spot), t); addHit(t, spot[0], spot[1], spot[2] - 0.08, 0.6, 0.7, 0.4); } else pcGroup.add(finish(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([spot, [spot[0], spot[1] - 0.2, -1.32], [spot[0] * 0.6, by - bh / 2 - 0.4, -1.3], [places.psu.at[0], places.psu.at[1] + 0.3, -1.22]].map((v) => new THREE.Vector3(...v))), 24, k === 2 ? 0.02 : 0.05, 7), mat(0x15181b, { rough: 0.8 })), 0x15181b, { rough: 0.8 }));
        continue;
      }
      if (id === 'pump') { // from the back of the pump up to the edge of the board
        const [x, y, z] = places.pump.at; const { at: [bx, by], size: [bw, bh] } = places.board; const line = [[x, y + 0.1, z - 0.4], [x + 0.1, y + 0.35, -0.7], [bx + bw / 2 + 0.12, by - bh / 2 + 0.05, -0.9], [bx + bw / 2 - 0.08, by - bh / 2 + 0.3, BOARD_Z + 0.08]].map((p) => new THREE.Vector3(...p));
        if (t) { glow(box(pcGroup, 0.2, 0.14, 0.14, HIGHLIGHT, ...line[0].toArray()), t); const end = box(pcGroup, 0.2, 0.2, 0.14, HIGHLIGHT, ...line[3].toArray()); glow(end, t); addHit(t, ...line[3].toArray(), 0.5, 0.5, 0.5); addHit(t, x, y + 0.25, z - 0.3, 0.5, 0.4, 0.5); } else pcGroup.add(finish(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(line), 30, 0.025, 8), mat(0x15181b, { rough: 0.8 })), 0x15181b, { rough: 0.8 }));
        continue;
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
        runs.push(path); if (pc.coolant.level) strand(['white', 'pink'].includes(pc.coolant.color) ? 0.085 : 0.066, liquid(), { rough: 0.15, emissive: liquid(), emissiveIntensity: 0.08 });
        strand(0.09, 0xeaf6fa, { transparent: true, opacity: 0.22, rough: 0.04, depthWrite: false });
      } else if (id === 'fan') strand(0.025, 0x1b2024, { rough: 0.8 });
      else if (set && id === 'main') {
        const { geometry, combs } = ribbon(cablePath(pc, id)); const look = { rough: 0.9 }; const m = finish(new THREE.Mesh(geometry, mat(set.color, look)), set.color, look); pcGroup.add(m); if (move) glow(m, move);
        if (set.lit) { m.material = lampMaterial(); m.name = 'lamp'; m.userData.slot = 'sleeves'; delete m.userData.finish; } for (const c of combs) { const b = box(pcGroup, 0.58, 0.05, 0.075, 0x15181b, 0, 0, 0, { rough: 0.5, round: 0 }); b.applyMatrix4(c); }
      } else if (set) for (let k = 0; k < 8; k++) { const m = strand(0.024, set.color, { rough: 0.9 }, (k % 4) * 0.045 - 0.068, Math.floor(k / 4) * 0.05 - 0.025); if (set.lit) { m.material.dispose(); m.material = lampMaterial(); m.name = 'lamp'; m.userData.slot = 'sleeves'; delete m.userData.finish; } }
      else if (cheap) [0xd8b12c, 0xb3261e, 0x1b1f23, 0xd9702b].forEach((c, k) => strand(0.026, c, { rough: 0.7 }, (k % 2) * 0.05 - 0.025, Math.floor(k / 2) * 0.05 - 0.025));
      else strand(0.065, 0x15181b, { rough: 0.8 });
      const end = path.getPointAt(1);
      if (tube && !t) continue;
      if (move) { // A cable can be taken anywhere along its length. The first spot is the one the keyboard uses, so it is the one furthest from the other cables.
        const many = Math.ceil(path.getLength() / 0.25); const spots = Array.from({ length: many + 1 }, (_, k) => path.getPointAt(k / many)); const others = ROUTED.filter((o) => o !== id && pc.cables[o]).flatMap((o) => cablePath(pc, o));
        const clear = (v, k) => Math.min(1, ...others.map((o) => Math.hypot(o.x - v.x, o.y - v.y))) - Math.abs(k / many - 0.5) * 0.3; const best = spots.reduce((b, v, k) => (clear(v, k) > clear(spots[b], b) ? k : b), 0);
        for (const at of [spots[best], ...spots.filter((_, k) => k !== best)]) addHit(move, at.x, at.y, at.z, 0.32, 0.32, 0.32);
      }
      const card = id === 'gpu' && PARTS[pc.parts.gpu.id]; const wide = card?.watts > 225 ? 0.4 : 0.2; // two plugs side by side on a hungry card
      const plug = box(pcGroup, id === 'main' ? 0.14 : card?.shape === 'blower' ? 0.18 : wide, id === 'main' ? 0.55 : 0.14, card?.shape === 'blower' ? wide : 0.18, set ? set.color : cheap ? 0xe9e4d8 : 0x15181b, end.x, end.y, end.z); if (card && places.gpu.rot) plug.rotation.set(...places.gpu.rot);
      if (id === 'gpu' && (burntPlug(pc) || pc.parts.gpu.scorched)) { // brown and run, on the cable, the card, or both
        if (burntPlug(pc) && !t) { plug.material = mat(0x24150c, { rough: 0.45 }); delete plug.userData.finish; for (const [dx, dy, r] of [[-wide * 0.42, -0.08, 0.05], [wide * 0.3, -0.1, 0.065], [0, -0.06, 0.045]]) { const drop = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mat(0x1c100a, { rough: 0.35 })); drop.scale.y = 1.5; drop.position.set(end.x + dx, end.y + dy, end.z + 0.05); drop.castShadow = true; pcGroup.add(drop); } }
        const stain = new THREE.Mesh(SHEET, new THREE.MeshStandardMaterial({ map: texture('crust'), color: 0x2a1709, roughness: 1, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide })); stain.scale.set(wide + 0.55, 0.62, 1); stain.position.set(end.x, end.y - 0.05, end.z + 0.13); pcGroup.add(stain);
      }
      if (t) { glow(plug, t); addHit(t, end.x, end.y, end.z + 0.1, 0.6, 0.6, 0.6); } else if (slackOf(pc) === id) { plug.position.z += 0.07; plug.rotation.z += 0.32; } // it hangs crooked, for whoever looks
    }
    for (const t of targets) {
      const mark = (x, y, z, w, h, d, big = 0.6) => { const m = box(pcGroup, w, h, d, HIGHLIGHT, x, y, z); glow(m, t); addHit(t, x, y, z, Math.max(w, big), Math.max(h, big), Math.max(d, big)); return m; };
      if (t.kind === 'cable' && t.slot.startsWith('led-')) { const s = t.slot.slice(4); const { at: [x, y, z], size: [w, h] } = places[s]; if (s === 'strip2') mark(x - 0.14, y - h / 2 + 0.05, z, 0.2, 0.2, 0.2); else if (s.startsWith('strip')) mark(x - w / 2 + 0.1, y + (s === 'strip3' ? 0.14 : -0.14), z, 0.2, 0.2, 0.2); else mark(x - 0.2, y + (s === 'fan3' ? -0.2 : 0), z + 0.6, 0.18, 0.18, 0.18); }
      if (t.kind === 'route') { // drawn over everything, because a cooler or a fan can hide the hole
        const [x, y] = Object.values(L.holes)[t.i] || L.loose || [L.psuRight + 0.4, L.psuTop + 0.1]; const z = t.i < 0 ? L.loose?.[2] ?? 0.6 : -1; const wide = t.i === 0;
        const m = mark(x, y, z, wide ? 0.6 : 0.3, wide ? 0.3 : t.i < 0 ? 0.3 : 0.75, 0.06, 0.5); Object.assign(m.material, { depthTest: false, transparent: true, opacity: 0.8 }); m.renderOrder = 5;
      }
      if (t.kind === 'end' || t.kind === 'join') { const m = mark(...port(pc, t.slot, t.kind === 'end'), 0.24, 0.24, 0.24, 0.34); Object.assign(m.material, { depthTest: false, transparent: true, opacity: 0.85 }); m.renderOrder = 5; } // a radiator can hide its own port
      if (t.kind === 'knob') { const { at: [x, y, z] } = places[t.slot]; const [dx, dy, dz] = { parlour: [0.17, 0.22, 0.52], keyhole: [0, 0.86, 0.24], heron: [0.4, 0.62, -0.5], placemat: [0.86, 0.45, 0.05], hotwater: [0, 1.5, 0.2], caravan: [0.35, 0.18, 1.2] }[pc.parts[t.slot].id] || [0, 0.4, 0.4]; mark(x + dx, y + dy, z + dz, 0.16, 0.14, 0.1, 0.42); }
      if (t.kind === 'tie' || t.kind === 'untie') mark(...(L.tie || [L.tiny ? L.psuRight + 0.55 : 1.2, L.bottom + 0.3, hasLoop(pc) ? 0.75 : 0.4]), 0.34, 0.1, 0.34, 0.7); // on the floor of the case, clear of every cable
      if (t.kind === 'fill') mark(TANK_AT.x, TANK_AT.y + 0.72, TANK_AT.z, 0.3, 0.1, 0.3, 0.9);
      if (t.kind === 'drain') mark(TANK_AT.x, TANK_AT.y - 0.75, TANK_AT.z + 0.5, 0.2, 0.2, 0.12, 0.9);
    }
    if (pc.tidy) for (const id of ROUTED) if (pc.cables[id]) { const p = new THREE.CatmullRomCurve3(cablePath(pc, id)).getPointAt(0.3); box(pcGroup, 0.2, 0.06, 0.2, 0x0b0d0e, p.x, p.y, p.z, { round: 0.02 }); }
    if (hasLoop(pc) && pc.coolant.level) { const h = (1.06 * pc.coolant.level) / FULL; const m = disc(pcGroup, 0.29, h, liquid(), TANK_AT.x, TANK_AT.y - 0.5 + h / 2, TANK_AT.z, 24, { rough: 0.1, emissive: liquid(), emissiveIntensity: 0.07, transparent: pc.coolant.color === 'clear', opacity: 0.6 }); m.rotation.x = 0; }

    if (pc.parts.screen && pc.on && screenLit(pc)) {
      const { wide, high } = PARTS[pc.parts.screen.id]; const [x, y, z] = places.screen.at; const what = faceOf(pc) === 'temp' ? `temp ${Math.round(pc.heat || 40)}` : faceOf(pc);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(wide / 90 - 0.1, high / 90 - 0.1), new THREE.MeshBasicMaterial({ map: texture('face', what) })); m.position.set(x, y - (PARTS[pc.parts.screen.id].drop || 0), z + 0.045); pcGroup.add(m);
    }
    pc.dust.forEach((d, i) => {
      if (!d || !pc.parts.case) return;
      const [x, y, z] = L.dust[i];
      const g = new THREE.Group();
      g.position.set(x, y, z); if (L.mini) g.scale.setScalar(0.6);
      const t = find('dust', null, i);
      const kind = kindAt(pc, i); const [size, sheets, color = filmOf(pc)] = DUST[kind];
      for (let k = 0; k < sheets; k++) {
        const m = new THREE.Mesh(SHEET, new THREE.MeshStandardMaterial({ map: texture(kind === 'film' ? 'crust' : kind), color, roughness: 1, transparent: true, opacity: isThin(pc, i) ? 0.45 : 1, depthWrite: false, side: THREE.DoubleSide }));
        m.scale.setScalar(size * (1 - k * 0.09)); if (kind === 'web') g.position.x -= 0.3; else m.rotation.set(sheets > 1 ? Math.sin(i * 2.3 + k * 1.9) * 0.6 : 0, sheets > 1 ? Math.cos(i * 1.1 + k * 2.4) * 0.6 : 0, i * 1.7 + k * 2.1);
        m.position.set(sheets > 1 ? Math.sin(k * 2.2 + i) * 0.07 : 0, sheets > 1 ? Math.cos(k * 1.7 + i) * 0.05 : 0, k * 0.03); m.receiveShadow = true;
        g.add(m);
        if (t) { glow(m, t); m.userData.dim = 0.2; }
      }
      pcGroup.add(g);
      if (t) addHit(t, x, y, z, 0.75, 0.6, 0.6);
    });
    if (pc.frontOff && pc.parts.case) { const lies = new THREE.Group(); const f = model('front', pc.parts.case.id); f.position.set(-L.front, 0, -(L.depth - 1.12) / 2); lies.add(f); lies.position.set(L.front + 0.95, 0, (L.depth - 1.12) / 2 + 0.3); lies.rotation.y = -1; pcGroup.add(lies); }
    { const t = find('front', 'case'); if (t) ghost(t, 0.42, L.high + 0.06, L.depth + 1.22, L.front + 0.16, L.midY, (L.depth - 1.12) / 2); }
    if (pc.parts.board) {
      ['cpu', 'dram', 'vga', 'boot'].forEach((name, i) => {
        const on = light === name || light === 'all';
        const ok = ['ok', 'heat', 'trip', 'leak'].includes(light) || ['cpu', 'dram', 'vga', 'boot'].indexOf(light) > i;
        const c = on ? 0xff4b3e : ok ? 0x43d17c : 0x39434a;
        const m = box(pcGroup, 0.09, 0.09, 0.06, c, L.plugs.lights[0], L.plugs.lights[1] - i * (L.plugs.step || 0.14 * (L.itx ? 0.75 : 1)), BOARD_Z + 0.1);
        if (on || ok) { m.material = lampMaterial(); lampLight(m.material.color, new THREE.Color(c), 0); markLamp(m.material, on ? 1 : 0.4); } // red has to look red, and not white
      });
    }
    if (pc.parts.case) { pcGroup.add(drawBackOf(pc)); if (wireEnds) wiring(pc, L, back, targets, { glow, same: (t) => same(t, focus) }); }
    for (const t of targets) console.assert(hits.some((h) => same(h.userData.target, t)), `Nothing to click for: ${t.label}`);
    if (pc.on && !whole && !still && runs.length && flowOf(pc)) stream = drift(runs, pc);
    if (pc.on) pcGroup.traverse((o) => { if (o.name === 'rotor') fans.push(o); });
    lightUp(pc); if (melt) bake(pcGroup, true); else keepShapes(pcGroup); face(side);
  }

  // ---------- The wires on the back ----------
  // A wire is drawn where it lies in the room, whichever way the PC looks: `out` turns places in the room into places on the PC.
  function wiring(pc, L, back, targets, { glow, same: chosen }) {
    face(side); const out = pcGroup.matrixWorld.clone().invert(); const inn = pcGroup.matrixWorld.clone(); face(0);
    const yard = new THREE.Group(); yard.name = 'wires'; yard.applyMatrix4(out); pcGroup.add(yard); const V = (...v) => new THREE.Vector3(...v); const local = (v) => v.clone().applyMatrix4(out);
    const sockets = portsOf(pc); const ends = { ...ENDS, ...wireEnds(back) }; const away = V(-1, 0, 0).transformDirection(inn); const find = (kind, slot) => targets.find((t) => t.kind === kind && t.slot === slot);
    const hit = (t, v, w, h, d) => { const c = local(v); addHit(t, c.x, c.y, c.z, w, h, d); };
    wiresFor(pc).forEach((wire, i) => {
      const at = wiredTo(pc, wire); const socket = sockets.find((s) => s.id === at); const fits = wire.startsWith('card') ? (PARTS[pc.parts[wire].id].gives === 'wifi' ? 'antenna' : 'sound') : { power: 'power', screen: 'screen', net: 'net' }[wire] || 'usb';
      const t = find(socket ? 'pull' : 'wire', wire); const end = ends[wire] || ends[fits] || ends.mouse; const long = plugLong(fits);
      if (socket && at === wire) { if (t) { const s = V(...socket.at).applyMatrix4(inn).addScaledVector(away, 0.2); hit(t, s, 0.34, 0.22, fits === 'antenna' ? 0.44 : 0.2); } return; } // a card's own wire, in its own socket, is drawn with the card
      const plug = drawPlug(fits, socket?.up); const tip = socket ? V(...socket.at).applyMatrix4(inn).addScaledVector(away, fits === 'power' ? 0 : 0.05) : back ? V(1.62 + (i % 2) * 0.86, -2.24, 1.15 - Math.floor(i / 2) * 0.68) : V(-3.3 - (i % 2) * 0.62, -2.24, 1.05 - Math.floor(i / 2) * 0.62);
      // The tail points away from the PC when it is in, and to the nearest side of the table when it lies there.
      const half = tip.x < 0 ? -1 : 1; const tail = socket ? away : back ? V(0.85, 0, -0.5).normalize() : V(-0.75, 0, -0.65).normalize();
      plug.position.copy(tip); plug.rotation.y = Math.atan2(tail.z, -tail.x); yard.add(plug);
      const from = tip.clone().addScaledVector(tail, long); const floor = -2.28 + i * 0.012; const goal = V(...end);
      const way = socket && back ? [from, from.clone().add(V(half * 0.1, -0.12, 0.28)), V(half * 0.5 + from.x * 0.6, Math.max(floor + 0.25, from.y - 1.1), 2.15 + i * 0.05), V(half * (1.45 + i * 0.06), floor, 1.75), V(half * (1.6 + i * 0.08), floor, -0.4)]
        : socket ? [from, from.clone().add(V(-0.28, -0.12, 0)), V(from.x - 0.4 - i * 0.03, Math.max(floor + 0.3, from.y - 1.2), from.z - 0.1), V(-3.45 - i * 0.05, floor, from.z - 0.5)]
          : back ? [from, from.clone().add(V(0.16, 0, -0.16)), V(3.1 + i * 0.05, floor, -1.1 - i * 0.05), V(1.5, floor, -3.55)] : [from, from.clone().add(V(-0.2, 0, -0.18)), V(-4.05 + i * 0.06, floor, -0.9)];
      if (wire === 'keys' || wire === 'mouse') way.splice(socket ? (back ? 4 : 3) : 2, 9, ...(back ? (socket ? [V(-1.9 - i * 0.1, floor, 1.45)] : [V(3.1, floor, 1.5 + i * 0.05), V(1.2, floor, 2.2 + i * 0.04), V(-1.6, floor, 1.9)]) : [V(-3.1, floor, 1.35 + i * 0.04)]));
      if (fits !== 'antenna' && wire !== 'radio') { const m = drawWire(fits, [...way, goal.clone().setY(Math.max(goal.y, floor))]); if (m) yard.add(m); }
      if (t) { if (!socket || chosen(t)) plug.traverse((o) => { if (o.material?.emissive) glow(o, t); }); const mid = tip.clone().addScaledVector(tail, long / 2 + (socket ? 0.08 : 0)); if (socket) hit(t, mid, long, 0.17, 0.2); else hit(t, mid, 0.62, 0.4, 0.62); }
    });
    // A fast drive of the customer's, plugged in for good. It drowns out the receiver of a mouse beside it.
    const loud = pc.radio && sockets.find((s) => s.id === pc.radio.loud); if (loud) { const plug = drawPlug('usb'); const tip = V(...loud.at).applyMatrix4(inn).addScaledVector(away, 0.05); plug.position.copy(tip); plug.rotation.y = Math.atan2(away.z, -away.x); yard.add(plug); const m = drawWire('usb', [tip.clone().addScaledVector(away, plugLong('usb')), tip.clone().addScaledVector(away, 0.7).add(V(0, -0.25, 0)), V(tip.x, -2.26, tip.z).addScaledVector(away, 0.8)]); if (m) yard.add(m); }
    // Every socket that the wire in your hand would go into.
    for (const s of sockets) { const t = find('plug', s.id); if (!t) continue; const [x, y, z] = s.at; const tall = s.fits === 'power' ? 0.34 : s.fits === 'sound' ? 0.15 : 0.17; const wide = { power: 0.44, sound: 0.15, antenna: 0.5 }[s.fits] || 0.22; const [h, w] = s.up ? [wide, tall] : [tall, wide];
      const rim = 0.022; for (const k of [-1, 1]) { glow(box(pcGroup, 0.03, rim, w, HIGHLIGHT, x - 0.02, y + (k * h) / 2, z, { round: 0 }), t); glow(box(pcGroup, 0.03, h, rim, HIGHLIGHT, x - 0.02, y, z + (k * w) / 2, { round: 0 }), t); } addHit(t, x - 0.06, y, z, 0.16, h, w); }
  }

  // ---------- Moving water ----------
  // Clear coolant that moves looks like coolant that stands still, so bubbles have to show it: a few fine ones always, and a crowd of fat ones while there is air in the loop.
  const BUBBLE = new THREE.SphereGeometry(1, 8, 6); BUBBLE.userData.shared = true;
  function drift(runs, pc) {
    const air = airIn(pc); const each = 2 + Math.round(air * 7); const m = new THREE.InstancedMesh(BUBBLE, new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 + air * 0.3, roughness: 0.1, depthTest: true }), runs.length * each); m.frustumCulled = false; m.raycast = () => {}; m.renderOrder = 3; m.name = 'bubbles'; pcGroup.add(m);
    // Each path is measured once, so that moving a bubble costs next to nothing.
    const lines = runs.map((path) => { const long = path.getLength(); return { long, spots: path.getSpacedPoints(48) }; });
    return { m, lines, each, air, speed: flowOf(pc) / 150 };
  }
  const at = new THREE.Vector3(); const pose = new THREE.Matrix4();
  function flow(now) {
    if (!stream) return; const { m, lines, each, air, speed } = stream; const t = now / 1000; let n = 0;
    for (const [i, { long, spots }] of lines.entries()) for (let k = 0; k < each; k++) {
      const own = ((k * 0.618 + i * 0.37) % 1); const f = ((own + (t * speed * (0.9 + own * 0.2)) / long) % 1) * 48; const a = Math.floor(f); at.lerpVectors(spots[a], spots[a + 1], f - a);
      const size = 0.013 + (0.01 + air * 0.026) * own; at.y += 0.02; at.z += 0.07; pose.makeScale(size, size, size).setPosition(at); m.setMatrixAt(n++, pose); // bubbles ride along the upper side
    }
    m.instanceMatrix.needsUpdate = true;
  }

  // ---------- Coloured light ----------
  // Works out once how each lamp behaves. shine() then moves them, frame by frame.
  const NEEDS_5V = ['rainbow', 'comet', 'starry'];
  function lightUp(pc) {
    const { lit, over } = lighting(pc); const { color, effect, fault } = pc.glow;
    const working = pc.on && color !== 'Off';
    const slotOf = (o) => { while (o && o.userData.slot === undefined) o = o.parent; return o?.userData.slot; };
    let dot = 0; const found = [];
    pcGroup.traverse((o) => {
      if (o.name !== 'lamp') return;
      const slot = slotOf(o);
      o.material = o.material.userData.shared ? o.material.clone() : o.material;
      o.material.userData = {};
      markLamp(o.material, 0); if (!working || !lit.includes(slot)) { o.material.color.set(0x101315); return; }
      const p = PARTS[pc.parts[slot].id];
      let mode = fault === 'odd' && slot === 'strip2' ? 'odd' : fault === 'half' && slot.startsWith('strip') ? 'half' : effect;
      if (p.plug === 12 && NEEDS_5V.includes(mode)) mode = mode === 'rainbow' ? 'cycle' : 'static';
      if (o.userData.dots && mode === 'rainbow') mode = 'dots';
      const picture = { rainbow: 'rainbow', comet: 'comet', starry: 'stars', half: 'half' }[mode];
      if (picture) o.material.map = texture(picture);
      found.push(o); lamps.push({ m: o.material, mode, nth: dot++, weak: over && slot === lit.filter((s) => pc.cables[ledKey(s)]).at(-1) });
    });
    if (!whole && !still) found.forEach((o, i) => { lamps[i].halo = addHalo(o); }); // once the search is over, because a halo hangs on its lamp
    lampColor.set(COLOURS[color]);
    lampHeat = pc.on ? heatOf(pc) : 0;
    if (lamps.length) { inside.color.copy(lampColor); inside.intensity = 2.8; }
  }
  const lampColor = new THREE.Color(); let lampHeat = 0; const hue = new THREE.Color();
  const heatOf = (pc) => Math.min(1, Math.max(0, (pc.heat - 40) / 45));
  const light = new THREE.Color();
  function shine(now) {
    if (!lamps.length) return;
    const t = still ? 0 : now / 1000;
    texture('rainbow').offset.x = -t / 5; texture('half').offset.x = 0; texture('comet').offset.x = -t / 1.5; texture('stars').offset.x = Math.floor(t * 1.2) * 0.13;
    for (const { m, mode, nth, weak, halo } of lamps) {
      let level = 1;
      if (mode === 'rainbow' || mode === 'half') hue.set(0xffffff);
      else if (mode === 'cycle') hue.setHSL((t / 12) % 1, 1, 0.55);
      else if (mode === 'odd') hue.setHSL((t / 2.3 + 0.4) % 1, 1, 0.55);
      else if (mode === 'dots') hue.setHSL((t / 5 + nth / 10) % 1, 1, 0.55);
      else if (mode === 'heat') hue.setHSL(0.36 * (1 - lampHeat), 1, 0.5);
      else { hue.copy(lampColor); if (mode === 'breathing') level = still ? 1 : 0.2 + 0.8 * (0.5 - 0.5 * Math.cos((t * Math.PI) / 2)); }
      if (weak) level *= still ? 0.3 : 0.15 + 0.25 * Math.abs(Math.sin(t * 9) * Math.sin(t * 2.3));
      if (m.map && mode !== 'comet' && mode !== 'starry') m.color.setScalar(0.75 * level); else m.color.copy(lampLight(light, hue)).multiplyScalar(0.15 + 0.85 * level); // a picture has its own colours
      markLamp(m, level); if (halo) { halo.visible = halos.on; halo.material.color.copy(m.map && mode === 'rainbow' ? light.setHSL((t / 5) % 1, 0.8, 0.5) : hue); halo.material.opacity = 0.8 * level; }
      if (nth === 0) { inside.color.copy(mode === 'rainbow' ? hue.setHSL((t / 5) % 1, 0.8, 0.6) : hue); inside.intensity = 2.8 * level; }
    }
  }

  return {
    group: pcGroup, set, shine, flow, face, get side() { return side; },
    part: (slot) => partGroups[slot],
    screw: (t) => pcGroup.children.find((c) => c.userData.screw === `${t.slot}${t.i}`),
    wires: () => pcGroup.children.find((c) => c.name === 'wires'),
    spot: (target) => hits.find((h) => same(h.userData.target, target)),
    // What a ray from the player's mouse lands on. Small things win over the big part behind them.
    pick: (ray) => ray.intersectObjects(hits, false).sort((a, b) => RANK[a.object.userData.target.kind] - RANK[b.object.userData.target.kind] || a.distance - b.distance)[0]?.object.userData.target,
    pulse(beat) { for (const m of pulsing) m.material.emissiveIntensity = m.userData.strong ? 0.6 : beat * (m.userData.dim ?? m.userData.bright ?? 1); },
    spin(by) { for (const f of fans) f.rotation.z += by; },
  };
}
