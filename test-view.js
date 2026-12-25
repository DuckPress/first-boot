// Run with: npm test. Checks the 3D bench without a screen: everything the rules let a player click has a spot, and the mouse can reach it.
import assert from 'node:assert';
import * as THREE from 'three';
// Textures are painted on a canvas. Here the brush does nothing.
const brush = new Proxy(() => brush, { get: (_, key) => (key === Symbol.toPrimitive ? () => 0 : brush), set: () => true });
globalThis.document = { createElement: () => ({ getContext: () => brush }) };
const { PARTS } = await import('./src/parts.js');
const R = await import('./src/rules.js');
const { createPcView } = await import('./src/pcview.js');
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
function check(pc, mode, held, about) {
  const targets = R.targets(pc, mode, held);
  const key = (t) => [t.kind, t.slot, t.i, held?.id ?? held?.coolant ?? held, pc.parts[t.slot]?.id, pc.parts.case?.id, pc.parts.cooler?.at].join();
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
  for (const [mode, kind] of [['install', 'screw'], ['cable', 'cable'], ['cable', 'tie']]) for (let t; (t = check(pc, mode, null, about).find((x) => x.kind === kind));) R.act(state, pc, t);
  while (R.canFill(pc)) { const held = { coolant: 'cyan' }; R.act(state, pc, check(pc, 'install', held, about).find((t) => t.kind === 'fill'), held); }
  const t = check(pc, 'install', 'panel', about).find((x) => x.slot === 'panel');
  assert(t, `${about}: the side panel will not go back`);
}
const round = (pc, about) => pc.parts.case && rebuild(pc, strip(pc, about), about);

for (let i = 0; i < 30; i++) round(R.randomPc(1 + (i % 10), rng), `random PC ${i}`);
for (const type of R.JOB_TYPES) for (let i = 0; i < 3; i++) round(R.makeJob({ ...state, xp: R.LEVELS.at(-1) }, type, rng).pc, type);
for (let i = 0, n = 0; n < 1 && i < 200; i++) { const { pc } = R.makeJob({ ...state, xp: R.LEVELS.at(-1) }, 'loopfix', rng); if (pc.coolant.murky) { round(pc, 'murky loop'); n++; } }
// Anything still untested gets a PC built round it.
const base = { case: 'gust', board: 'basalt', cpu: 'volt5', ram1: 'flux16', ram2: null, gpu: 'lynx70', psu: 'brick1000', cooler: 'tower', fan1: null, fan2: null, fan3: null, hub: 'hub', strip1: null, strip2: null, strip3: null };
const SLOT_OF = { ram: 'ram1', fan: 'fan1', sleeve: 'sleeves', strip: 'strip1' };
for (const [id, p] of Object.entries(PARTS)) {
  if (fitted.has(id)) continue;
  let pc = null;
  for (let i = 0; i < 400 && !pc; i++) pc = R.withParts(i ? R.randomPc(1 + (i % 10), rng) : R.randomPc(9, rng), { ...(i % 2 ? {} : base), ...(p.water ? { cooler: 'tidepool' } : {}), [SLOT_OF[p.type] || p.type]: id });
  assert(pc, `no PC can hold ${id}`);
  round(pc, id);
}
const missed = Object.keys(PARTS).filter((id) => !fitted.has(id));
assert.deepEqual(missed, [], 'parts never fitted in the 3D view');
assert.deepEqual([...kinds].sort(), ['cable', 'dust', 'drain', 'fill', 'part', 'paste', 'screw', 'slot', 'tie'].sort());
console.log(`${seen.size} click spots checked in the 3D view, over ${fitted.size} parts. All can be reached`);
