// Run with: npm test. To save time, run node test-view.js parts and node test-view.js sizes side by side: together they check everything.
// Checks the 3D bench without a screen: everything the rules let a player click has a spot, and the mouse can reach it.
import assert from 'node:assert';
import * as THREE from 'three';
// Textures are painted on a canvas. Here the brush does nothing.
const brush = new Proxy(() => brush, { get: (_, key) => (key === Symbol.toPrimitive ? () => 0 : brush), set: () => true });
globalThis.document = { createElement: () => ({ getContext: () => brush }) };
const { PARTS } = await import('./src/parts.js');
const R = await import('./src/rules.js');
const { createPcView } = await import('./src/pcview.js');
const { cablePath } = await import('./src/models.js');
const { handGeometry } = await import('./src/handshape.js');

const seeded = (n) => () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 2 ** 32; };
const rng = seeded(11);
const world = new THREE.Scene();
const view = createPcView(world);
view.group.position.y = 0.52; // as on the bench

// The ways a player can turn the bench camera, from straight on to the far left, right, top and bottom.
const cameras = [[1.9, 1.9, 11.2], [0, 0.4, 11], [-8, 2, 7.5], [8, 2, 7.5], [0, 7.6, 8.2], [0, -3, 10.4]].map((at) => {
  const c = new THREE.PerspectiveCamera(42, 1.6, 0.1, 160); c.position.set(...at); c.lookAt(0, 0.42, 0); c.updateMatrixWorld(true); return c;
});
const ray = new THREE.Raycaster();
const same = (a, b) => a.kind === b.kind && a.slot === b.slot && a.i === b.i;
function reachable(t) {
  const spot = view.spot(t);
  const { width: w, height: h } = spot.geometry.parameters;
  for (const camera of cameras) for (const dx of [0, -0.4, 0.4, -0.2, 0.2]) for (const dy of [0, -0.4, 0.4, -0.2, 0.2]) {
    const p = spot.localToWorld(new THREE.Vector3(dx * w, dy * h, spot.geometry.parameters.depth / 2)).project(camera);
    ray.setFromCamera(new THREE.Vector2(p.x, p.y), camera);
    const got = view.pick(ray);
    if (got && same(got, t)) return true;
  }
  return false;
}

{ // The hand is one closed skin: every edge is shared by two faces, and every point follows its bones completely.
  const g = handGeometry(0.03); const index = g.index.array; const edges = new Map();
  for (let i = 0; i < index.length; i += 3) for (let k = 0; k < 3; k++) { const [a, b] = [index[i + k], index[i + ((k + 1) % 3)]]; assert(a >= 0 && b >= 0); const key = `${Math.min(a, b)} ${Math.max(a, b)}`; edges.set(key, (edges.get(key) || 0) + 1); }
  const { position, skinWeight } = g.attributes; const open = [...edges].filter(([key, n]) => n % 2 && position.getZ(Number(key.split(' ')[0])) < 1.35);
  assert.equal(open.length, 0, 'there is a hole in the hand');
  for (let i = 0; i < position.count; i++) { assert(Number.isFinite(position.getX(i) + g.attributes.normal.getX(i))); assert(Math.abs(skinWeight.getX(i) + skinWeight.getY(i) + skinWeight.getZ(i) + skinWeight.getW(i) - 1) < 1e-4); }
}

{ // A PC on display is melted down to a few shapes. It has to look the same, so not one corner may go missing.
  const count = (whole) => { const v = createPcView(new THREE.Scene(), { desk: false, whole }); v.set({ ...R.withParts(R.randomPc(10, seeded(5), false), {}), on: true, heat: 50 }); const n = { shapes: 0, corners: 0 }; v.group.updateMatrixWorld(true); v.group.traverse((o) => { if (o.isMesh) { n.shapes++; n.corners += o.geometry.index?.count ?? o.geometry.attributes.position.count; } }); return { ...n, size: new THREE.Box3().setFromObject(v.group).getSize(new THREE.Vector3()).toArray().map((x) => x.toFixed(2)) }; };
  const [parts, whole] = [false, true].map(count); assert.deepEqual([whole.corners, whole.size], [parts.corners, parts.size]); assert(whole.shapes < parts.shapes / 2, `${whole.shapes} of ${parts.shapes} shapes are left`);
}
{ // Every tool can be held and every movement finishes, for both hands.
  const { createHands } = await import('./src/hands.js'); const { box, disc, drawItem } = await import('./src/models.js');
  const hands = createHands({ box, disc, drawItem, still: false, reflections: null }); hands.camera.aspect = 1.6;
  const step = (n, more = {}) => { for (let i = 0; i < n; i++) hands.update(1 / 60, { walking: 1, stride: i / 9, turning: false, low: true, ...more }); hands.scene.updateMatrixWorld(true); hands.scene.traverse((o) => { for (const n2 of o.matrixWorld.elements) assert(Number.isFinite(n2), 'a hand went missing'); }); };
  for (const [kind, id] of [['none'], ['driver'], ['can'], ['plug'], ['paste'], ['bottle'], ['item', 'panel'], ...Object.keys(PARTS).map((p) => ['item', p])]) { hands.setTool(kind, id); step(2); }
  for (const move of ['turn', 'push', 'twist', 'spray', 'grab', 'press']) { hands.setTool('driver'); hands.reach({ x: 0.2, y: 0.1 }, move); step(60, { turning: move === 'turn' }); }
  hands.setLook({ skin: 0x55331f, sleeve: 0xffffff, short: false }); step(1);
}
{ // People come in, wait, react and leave, and take their PC only when they should.
  const { createVisitors } = await import('./src/visitor.js'); const { NAMES, REGULARS } = await import('./src/people.js');
  let door = false; const people = createVisitors(new THREE.Scene(), { still: false, onDoor(o) { door = o; }, onMove() {} });
  const wait = (s) => { let opened = false; for (let i = 0; i < s * 30; i++) { people.update(1 / 30, new THREE.Vector3(0, 2, 5)); opened ||= door; } return opened; };
  for (const name of ['R.', ...Object.keys(REGULARS), ...NAMES.slice(0, 12)]) {
    people.set({ key: `in${name}`, name, box: 'gust', bringing: true }); assert(!people.ready()); assert(wait(6), 'nobody opened the door'); assert(people.ready(), `${name} never reached the counter`); assert(!door, 'the door was left open');
    people.talk(1); people.takesPc(false); people.set(null); assert(wait(7)); assert.equal(people.group.children.length, 0, `${name} left something behind`);
    people.set({ key: `out${name}`, name, box: 'gust', bringing: false }); assert.equal(people.group.children.length, 2); wait(6); people.react('happy'); wait(1); people.set(null); wait(8); assert.equal(people.group.children.length, 0);
  }
  people.set({ key: 'a', name: 'Kofi', box: 'gust', bringing: true }); wait(1); people.set({ key: 'b', name: 'Mei', box: 'crate', bringing: false }, true); wait(6); assert(people.ready()); people.set(null, true); assert.equal(people.group.children.length, 0);
}

{ // The softer shadows are spliced into three.js, so an update of three.js must not quietly drop them.
  const { softenShadows } = await import('./src/effects.js'); const { Surface } = await import('./src/surfaces.js');
  softenShadows(); const { shadowmap_pars_fragment: shadows, lights_fragment_begin: lights } = THREE.ShaderChunk;
  assert(shadows.includes('shadow = softShadow('), 'shadows are back to one softness'); assert.equal(lights.split('lightFacing = ').length - 1, 2, 'the sun and the lamp should both check which way a surface faces');
  // Parts that are lit up to be clicked are copies, and must keep the same worn surface.
  const copy = new Surface({ roughness: 0.3 }).clone(); assert(copy instanceof Surface); const shader = { vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader }; copy.onBeforeCompile(shader);
  assert(shader.vertexShader.includes('vSpot = position') && shader.fragmentShader.includes('float smear'), 'surfaces are evenly shiny again');
}

const seen = new Set(); const kinds = new Set();
// Draws the PC once for every new thing there is to do, and looks for each click spot.
// A sandwich is looked at from both sides.
function check(pc, mode, held, about) {
  if (!R.twoSided(pc)) return checkSide(pc, mode, held, about);
  return [false, true].flatMap((turned) => { pc.turned = turned; return checkSide(pc, mode, held, about); });
}
function checkSide(pc, mode, held, about) {
  const targets = R.targets(pc, mode, held);
  const key = (t) => [t.kind, t.slot, t.i, held?.id ?? held?.coolant ?? held?.cable ?? held, JSON.stringify(pc.routes), pc.parts[t.slot]?.id, pc.parts.case?.id, pc.parts.cooler?.at, pc.turned].join();
  if (targets.every((t) => seen.has(key(t)))) return targets;
  view.set(pc, targets);
  world.updateMatrixWorld(true);
  for (const t of targets) {
    seen.add(key(t)); kinds.add(t.kind);
    assert(view.spot(t), `${about}: nothing to click for "${t.label}"`);
    assert(reachable(t), `${about}: the mouse cannot reach "${t.label}"`);
  }
  return targets;
}

// Take whole PCs to pieces, then put every piece back, checking each step on the way.
const state = { ...R.newGame(rng), tools: [] };
const fitted = new Set();
function strip(pc, about) {
  const out = [];
  while (pc.panel.on) { const item = R.act(state, pc, check(pc, 'remove', null, about)[0]); if (item) out.unshift(item); }
  check(pc, 'cable', null, about);
  for (let t; (t = check(pc, 'clean', null, about)[0]);) R.act(state, pc, t);
  for (let t; (t = check(pc, 'remove', null, about)[0]);) { const item = R.act(state, pc, t); if (item) out.unshift(item); }
  return out;
}
function rebuild(pc, items, about) {
  const later = [];
  for (const item of items) {
    const { type } = PARTS[item.id];
    if (type === 'cooler' && !pc.paste) R.act(state, pc, check(pc, 'install', 'paste', about).find((t) => t.kind === 'paste'), 'paste');
    const t = check(pc, 'install', item, about).find((x) => x.kind === 'slot');
    // A water card waits for its loop. A radiator may have taken another place this time, and pushed something out.
    if (!t) { if (!later.includes(item)) { later.push(item); items.push(item); } else assert(type === 'fan' || type === 'gpu' || type === 'ram' || PARTS[item.id].rad, `${about}: ${item.id} will not go back`); continue; }
    R.act(state, pc, t, item); fitted.add(item.id);
  }
  for (const [mode, kind] of [['install', 'screw'], ['cable', 'cable']]) for (let t; (t = check(pc, mode, null, about).find((x) => x.kind === kind));) R.act(state, pc, t);
  // Every cable, run every way it can go.
  for (const c of ['main', 'cpu', 'gpu']) if (pc.cables[c]) for (const i of [0, 1, 2, -1]) { const held = { cable: c }; assert(check(pc, 'cable', null, about).some((x) => x.kind === 'pick' && x.slot === c)); const t = check(pc, 'cable', held, about).find((x) => x.i === i); if (t) R.act(state, pc, t, held); }
  // Wherever a cable can be seen, a click takes that cable and not whatever is near it.
  for (const c of ['main', 'cpu', 'gpu']) if (pc.cables[c]) { pc.turned = false; const targets = R.targets(pc, 'cable'); view.set(pc, targets); world.updateMatrixWorld(true); const path = new THREE.CatmullRomCurve3(cablePath(pc, c)); let hit = 0;
    for (let k = 0.05; k < 1; k += 0.05) { const p = view.group.localToWorld(path.getPointAt(k)).project(cameras[0]); ray.setFromCamera(new THREE.Vector2(p.x, p.y), cameras[0]); if (view.pick(ray)?.kind === 'pick') hit++; } assert(hit >= 18, `${about}: the ${c} cable can only be taken in ${hit} of 19 places`); }
  for (const kind of ['tie', 'untie', 'tie']) { const t = check(pc, 'cable', null, about).find((x) => x.kind === kind); if (t) R.act(state, pc, t); }
  while (R.canFill(pc)) { const held = { coolant: 'cyan' }; R.act(state, pc, check(pc, 'install', held, about).find((t) => t.kind === 'fill'), held); }
  const t = check(pc, 'install', 'panel', about).find((x) => x.slot === 'panel');
  assert(t, `${about}: the side panel will not go back`);
}
const round = (pc, about) => pc.parts.case && rebuild(pc, strip(pc, about), about);

const only = process.argv[2];
if (only !== 'sizes') {
for (let i = 0; i < 30; i++) round(R.randomPc(1 + (i % 10), rng), `random PC ${i}`);
for (const type of R.JOB_TYPES) for (let i = 0; i < 3; i++) round(R.makeJob({ ...state, xp: R.LEVELS.at(-1) }, type, rng).pc, type);
for (let i = 0, n = 0; n < 1 && i < 200; i++) { const { pc } = R.makeJob({ ...state, xp: R.LEVELS.at(-1) }, 'loopfix', rng); if (pc.coolant.murky) { round(pc, 'murky loop'); n++; } }
// Anything still untested gets a PC built round it.
const base = { case: 'gust', board: 'basalt', cpu: 'volt5', ram1: 'flux16', ram2: null, gpu: 'lynx70', psu: 'brick1000', cooler: 'tower', fan1: null, fan2: null, fan3: null, hub: 'hub', strip1: null, strip2: null, strip3: null };
const SLOT_OF = { ram: 'ram1', fan: 'fan1', sleeve: 'sleeves', strip: 'strip1' };
for (const [id, p] of Object.entries(PARTS)) {
  if (fitted.has(id)) continue;
  let pc = null;
  for (let i = 0; i < 400 && !pc; i++) pc = R.withParts(i ? R.randomPc(1 + (i % 10), rng) : R.randomPc(9, rng), { ...(i % 2 ? {} : base), ...(p.water ? { cooler: 'tidepool' } : {}), ...(p.type === 'cpu' ? { board: { E1: 'slatepro', V2: 'basalt', K1: 'perch', F3: 'bastion' }[p.socket], ram1: p.socket === 'E1' ? 'swift16' : 'flux16', ram2: null } : {}), ...(p.socket === 'F3' ? { cpu: 'forge16', cooler: 'frostmax', psu: 'brick1000', fan1: 'gale', fan2: 'gale' } : {}), ...(p.type === 'board' && p.socket === 'K1' ? { cpu: 'kestrel5' } : {}), [SLOT_OF[p.type] || p.type]: id });
  assert(pc, `no PC can hold ${id}`);
  round(pc, id);
}
}
// Smaller cases: PCs of every kind are taken apart and rebuilt in each, and nothing sticks out through a wall or into the power supply.
if (only !== 'parts') {
  const { layoutOf } = await import('./src/layout.js'); const sticks = {}; let looked = 0;
  for (const box of Object.keys(PARTS).filter((id) => PARTS[id].type === 'case')) for (let i = 0, made = 0; i < 4000 && made < 14; i++) {
    const pc = R.randomPc(1 + (i % 10), rng); const small = PARTS[box].small || i % 2; const next = pc.parts.case.id === box ? pc : R.withParts(pc, { case: box, ...(small && PARTS[box].size === 'ITX' ? { psu: ['brick450s', 'hush650s', 'brick850s'][i % 3] } : {}), ...(PARTS[box].size === 'ITX' ? { board: PARTS[pc.parts.cpu.id].socket === 'E1' ? 'slatei' : ['flinti', 'veili'][i % 2], fan1: i % 3 ? 'whiff' : null, fan2: null, fan3: i % 3 || !PARTS[box].places.includes('fan3') ? null : 'whiff', strip1: 'glowline', strip2: 'glowline', strip3: 'glowline', hub: 'hub' } : {}) });
    if (!next) continue; made++; if (made < 5) round(JSON.parse(JSON.stringify(next)), `${box} ${i}`);
    next.panel = { on: true, screws: [true, true] }; view.set(next); world.updateMatrixWorld(true); const L = layoutOf(next); const lift = view.group.position;
    const psu = new THREE.Box3().setFromObject(view.part('psu')).translate(lift.clone().negate());
    for (const slot of R.SLOT_IDS) { const g = view.part(slot); if (!g || slot === 'case' || R.DESK_SLOTS.includes(slot)) continue; looked++; const b = new THREE.Box3().setFromObject(g).translate(lift.clone().negate()); const p = PARTS[next.parts[slot].id];
      const out = Math.max(-2.62 - b.min.x, b.max.x - L.front - 0.02, L.bottom - 0.02 - b.min.y, b.max.y - L.top - 0.02, b.max.z - L.depth - 0.02); if (out > 0) sticks[`${p.name} out of ${PARTS[box].name}`] = out.toFixed(2);
      if (L.slim) { for (const s of ['gpu', 'cooler', 'ram1', 'hub']) { const o = s !== slot && view.part(s); if (!o || ['strip1', 'strip2', 'strip3', 'cooler', 'cpu', 'board', 'ssd', 'panel'].includes(slot) || (s === 'cooler' && slot.startsWith('ram'))) continue; const c = new THREE.Box3().setFromObject(o).translate(lift.clone().negate()).expandByScalar(-0.03); if (c.intersectsBox(b)) sticks[`${p.name} in the ${PARTS[next.parts[s].id].name}, ${PARTS[box].name}`] = 'meets'; } const behind = -1.12 - L.back - b.min.z; if (behind > 0.02) sticks[`${p.name} out of the back of ${PARTS[box].name}`] = behind.toFixed(2); }
      else if (slot === 'gpu' && !p.shape.startsWith('flag')) { const meet = psu.max.y - b.min.y; if (meet > 0.02 && b.min.x < psu.max.x) sticks[`${p.name} in the ${PARTS[next.parts.psu.id].name}, ${PARTS[box].name}`] = meet.toFixed(2); } }
  }
  assert.deepEqual(sticks, {}, 'parts stick out'); assert(looked > 1500, `only ${looked} parts looked at`);
}
// What lies in front of the PC can be put down and taken away, with a case of any size behind it or none at all.
if (only !== 'sizes') for (const pc of [R.emptyPc(), R.withParts(R.randomPc(1, rng), { case: 'crate' }), ...Array.from({ length: 200 }, (_, i) => R.randomPc(1 + (i % 10), rng)).filter((x) => PARTS[x.parts.case.id].size === 'ITX').slice(0, 2)].filter(Boolean)) {
  pc.panel = { on: false, screws: [false, false] };
  for (const id of Object.keys(PARTS).filter((x) => R.DESK_SLOTS.includes(PARTS[x].type))) { const item = { id, broken: false, used: false, ...(PARTS[id].made ? { kb: { ...PARTS[id].kb, size: 'split' } } : {}) }; state.items.push(item); const t = check(pc, 'install', item, id).find((x) => x.slot === PARTS[id].type); assert(t, id); R.act(state, pc, t, item); fitted.add(id); const out = R.act(state, pc, check(pc, 'remove', null, id).find((x) => x.slot === PARTS[id].type)); assert.deepEqual(out, item, 'something was lost on the way'); }
}
if (only !== 'sizes') {
const missed = Object.keys(PARTS).filter((id) => !fitted.has(id));
assert.deepEqual(missed, [], 'parts never fitted in the 3D view');
assert.deepEqual([...kinds].sort(), ['cable', 'dust', 'drain', 'fill', 'part', 'paste', 'pick', 'route', 'screw', 'slot', 'tie', 'untie'].sort());
}
console.log(`${seen.size} click spots checked in the 3D view, over ${fitted.size} parts. All can be reached`);
