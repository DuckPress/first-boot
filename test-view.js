// Run with: npm test. To save time, run node test-view.js shapes, parts and sizes side by side: together they check everything.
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
const { handGeometry } = await import('./src/handshape.js'); const { wireEnds } = await import('./src/benchtop.js');

const seeded = (n) => () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 2 ** 32; };
const rng = seeded(11);
const world = new THREE.Scene();
const view = createPcView(world, { wireEnds });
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

const only = process.argv[2]; assert(!only || ['shapes', 'parts', 'sizes'].includes(only), 'no such part'); // shapes, parts or sizes. Together they check everything
const FLAT = { case: 'bakingtray', psu: 'pencil500', board: 'slatei', cpu: 'ember3s', ram1: 'swift16', ram2: null, gpu: null, cooler: 'coaster', fan1: null, hub: null, card1: null, card2: null, hdd: null, screen: null, sleeves: null }; // server parts that only go with each other
if (!only || only === 'shapes') {
{ // The hand is one closed skin, except where the sleeve hides it: every edge is shared by two faces, and every point follows its bones completely.
  const [g, nails] = handGeometry(); const index = g.index.array; const edges = new Map(); assert(index.length / 3 < 7000, 'the hand has grown heavy');
  for (let i = 0; i < index.length; i += 3) for (let k = 0; k < 3; k++) { const [a, b] = [index[i + k], index[i + ((k + 1) % 3)]]; const key = `${Math.min(a, b)} ${Math.max(a, b)}`; edges.set(key, (edges.get(key) || 0) + 1); }
  assert.equal([...edges.values()].filter((n) => n !== 2).length, 0, 'there is a hole in the hand');
  { const at = (list, i) => new THREE.Vector3().fromBufferAttribute(list, i); const { position, normal } = g.attributes; let over = 0; for (let i = 0; i < index.length; i += 3) { const [a, b, c] = [0, 1, 2].map((k) => at(position, index[i + k])); const out = [0, 1, 2].map((k) => at(normal, index[i + k])).reduce((x, y) => x.add(y)); if (b.sub(a).cross(c.sub(a)).dot(out) < 0) over++; } assert.equal(over, 0, 'a face of the hand is inside out, and shows as a dark crack: try another number of faces in tools/hand.mjs'); }
  for (const { attributes: { position, normal, skinWeight, skinIndex } } of [g, nails]) for (let i = 0; i < position.count; i++) { assert(Number.isFinite(position.getX(i) + normal.getX(i))); assert(Math.abs(skinWeight.getX(i) + skinWeight.getY(i) + skinWeight.getZ(i) + skinWeight.getW(i) - 1) < 1e-4); assert(skinIndex.getX(i) < 17); }
}
{ // Every finger that belongs on a tool touches it, and none goes through. The poses have to be made again after a change of the hand or a tool: node tools/grips.mjs
  const { HELD, POSES } = await import('./src/held.js'); const { GRIPS } = await import('./src/grips.js'); const { gapsOf, fit } = await import('./tools/grips.mjs'); assert.deepEqual(Object.keys(GRIPS), Object.keys(HELD)); assert(Object.values(POSES).every((p) => p.fingers.length === 4 && p.thumb.length === 5 && p.wrist.length === 2));
  for (const [name, tool] of Object.entries(HELD)) { assert.deepEqual(GRIPS[name], fit(tool).pose, `${name} was changed, and its grip was not`); gapsOf(tool, GRIPS[name]).forEach((l, i) => { if (tool.skip?.includes(i)) return; assert(Math.abs(l[2]) < 4 || Math.min(...l.map(Math.abs)) < 2.5, `finger ${i + 1} does not touch the ${name}: ${l}`); assert(Math.min(...l) > -7, `finger ${i + 1} goes through the ${name}: ${l}`); }); }
}

{ // First everything large and solid without colour, then all of it. Glass and lamps must not hide what is behind them, and nothing may stay switched.
  const { drawWorld, hides } = await import('./src/depth.js'); const place = new THREE.Scene(); const cam = new THREE.PerspectiveCamera(); const thing = (size, look) => { const m = new THREE.Mesh(new THREE.BoxGeometry(size, size, size), new THREE.MeshStandardMaterial(look)); place.add(m); return m; };
  const wall = thing(3); const others = [thing(3, { transparent: true }), thing(3, { alphaTest: 0.4 }), thing(3, { side: THREE.BackSide }), thing(3, { depthWrite: false }), thing(0.1)]; const sun = new THREE.DirectionalLight(); place.add(sun); place.updateMatrixWorld(true);
  assert(hides(wall)); for (const o of others) assert(!hides(o)); const rounds = []; const card = { shadowMap: { needsUpdate: true }, render(s, c) { rounds.push({ plain: !!s.overrideMaterial, shadows: this.shadowMap.needsUpdate, seen: [wall, ...others].map((o) => o.layers.test(c.layers)), lit: sun.layers.test(c.layers) }); } };
  const before = cam.layers.mask; drawWorld(card, place, cam); assert.deepEqual(rounds, [{ plain: true, shadows: false, seen: [true, false, false, false, false, false], lit: true }, { plain: false, shadows: true, seen: Array(6).fill(true), lit: true }]); assert.equal(cam.layers.mask, before); assert.equal(place.overrideMaterial, null);
  wall.material.transparent = true; rounds.length = 0; drawWorld(card, place, cam); assert.equal(rounds[0].seen[0], false, 'a wall that turned to glass still hides things');
}
{ // The pictures in the guides: only PCs that somebody could build, and a place for every ring.
  const { PLATES, targetOf, placeOf } = await import('./src/plates.js'); let rings = 0;
  for (const [id, make] of Object.entries(PLATES)) {
    const { pc, at, light, back } = make(); if (!pc) continue; const targets = at.map(([spot]) => targetOf(spot)).filter(Boolean); view.set(pc, targets, light, null, false, back);
    for (const [spot] of at) { rings++; const t = targetOf(spot); if (t) assert(view.spot(t), `${id}: nothing at ${spot}`); else assert(placeOf(pc, spot)?.every(Number.isFinite), `${id}: no place for ${spot}`); }
    if (id !== 'crust') for (const [slot, part] of Object.entries(pc.parts)) if (slot !== 'case') { const rest = { ...pc, parts: { ...pc.parts } }; delete rest.parts[slot]; assert.equal(R.whyNotFit(rest, part.id, slot), '', `${id}: ${slot}`); } // that one is about metals that do not go together
  }
  view.set(null); console.log(`${rings} rings in the pictures of the guides`);
}
{ // A PC on display is melted down to a few shapes. It has to look the same, so not one corner may go missing.
  const count = (whole) => { const v = createPcView(new THREE.Scene(), { desk: false, whole }); v.set({ ...R.withParts(R.randomPc(10, seeded(5), false), {}), on: true, heat: 50 }); const n = { shapes: 0, corners: 0 }; const extra = []; v.group.traverse((o) => { if (o.name === 'halo') extra.push(o); }); assert.equal(extra.length > 0, !whole, 'halos belong to the PC on the bench'); for (const o of extra) o.removeFromParent(); v.group.updateMatrixWorld(true); v.group.traverse((o) => { if (o.isMesh) { n.shapes++; n.corners += o.geometry.index?.count ?? o.geometry.attributes.position.count; } }); return { ...n, size: new THREE.Box3().setFromObject(v.group).getSize(new THREE.Vector3()).toArray().map((x) => x.toFixed(2)) }; };
  const [parts, whole] = [false, true].map(count); assert.deepEqual([whole.corners, whole.size], [parts.corners, parts.size]); assert(whole.shapes < parts.shapes / 2, `${whole.shapes} of ${parts.shapes} shapes are left`);
}
{ // Every tool can be held and every movement finishes, for both hands.
  const { createHands } = await import('./src/hands.js'); const { box, disc, drawItem } = await import('./src/models.js');
  const hands = createHands({ box, disc, drawItem, still: false, reflections: null }); hands.camera.aspect = 1.6;
  const step = (n, more = {}) => { for (let i = 0; i < n; i++) hands.update(1 / 60, { walking: 1, stride: i / 9, turning: false, low: true, ...more }); hands.scene.updateMatrixWorld(true); hands.scene.traverse((o) => { for (const n2 of o.matrixWorld.elements) assert(Number.isFinite(n2), 'a hand went missing'); }); };
  for (const [kind, id] of [['none'], ['driver'], ['can'], ['plug'], ['paste'], ['bottle'], ['knife'], ['hammer'], ['item', 'panel'], ...Object.keys(PARTS).map((p) => ['item', p])]) { hands.setTool(kind, id); step(2); }
  hands.push({ ends: [{ x: -0.2, y: 0.3 }, { x: 0.1, y: -0.2 }], way: { x: 1, y: 0 }, force: 0.5 }); step(20); hands.push(null); step(5); hands.swing(); step(120);
  for (const move of ['turn', 'push', 'twist', 'spray', 'grab', 'press', 'slice']) { hands.setTool('driver'); hands.reach({ x: 0.2, y: 0.1 }, move); step(60, { turning: move === 'turn' }); }
  hands.setLook({ skin: 0x55331f, sleeve: 0xffffff, short: false }); step(1);
}
{ // People come in, wait, react and leave, and take their PC only when they should.
  const { createVisitors } = await import('./src/visitor.js'); const { NAMES, REGULARS } = await import('./src/people.js');
  let door = false; let hellos = 0; const people = createVisitors(new THREE.Scene(), { still: false, onDoor(o) { door = o; }, onMove() {}, onEnter() { hellos++; } });
  const wait = (s) => { let opened = false; for (let i = 0; i < s * 30; i++) { people.update(1 / 30, new THREE.Vector3(0, 2, 5)); opened ||= door; } return opened; };
  for (const name of ['R.', ...Object.keys(REGULARS), ...NAMES.slice(0, 12)]) {
    people.set({ key: `in${name}`, name, box: 'gust', bringing: true }); assert(!people.ready()); hellos = 0; assert(!wait(1.5), 'the door opens before they have come up the street'); assert(wait(6), 'nobody opened the door'); assert.equal(hellos, 1, `${name} was greeted ${hellos} times`); assert(people.ready(), `${name} never reached the counter`); assert(!door, 'the door was left open');
    people.talk(1); people.takesPc(false); people.set(null); assert(wait(9)); assert.equal(people.group.children.length, 0, `${name} left something behind`);
    people.set({ key: `out${name}`, name, box: 'gust', bringing: false }); assert.equal(people.group.children.length, 2); wait(6); people.react('happy'); wait(1); people.set(null); wait(10); assert.equal(people.group.children.length, 0);
  }
  people.set({ key: 'order', name: 'R.', box: undefined, bringing: true }); wait(8); assert(people.ready(), 'somebody without a PC never gets to the counter'); people.takesPc(true); people.set(null); wait(9); assert.equal(people.group.children.length, 0);
  people.set({ key: 'a', name: 'Kofi', box: 'gust', bringing: true }); wait(1); people.set({ key: 'b', name: 'Mei', box: 'crate', bringing: false }, true); wait(8); assert(people.ready()); people.set(null, true); assert.equal(people.group.children.length, 0);
}

{ // The street: a few large shapes, lit windows only after dark, and nothing out there that the mouse can hit. The way out is a real hole in the wall.
  const { createRoom, FLOOR } = await import('./src/room.js'); const { createStreet } = await import('./src/street.js'); const out = new THREE.Scene(); const street = createStreet(out, { floor: FLOOR, wall: 17, window: 6, door: 7.5 }); const shapes = []; out.traverse((o) => { if (o.isMesh) shapes.push(o); });
  assert(shapes.length <= 8, `${shapes.length} shapes in the street`); for (const { geometry: { attributes: { color, position } } } of shapes) { assert(position.array.every(Number.isFinite)); if (color) assert(color.array.every((c) => c >= 0 && c < 1.4), 'a colour out of range'); }
  const lights = shapes.find((m) => m.material.blending === THREE.CustomBlending).material.color; const sky = { sun: new THREE.Color(1, 1, 1), over: new THREE.Color(0.4, 0.6, 0.8), wet: false, level: 1 };
  street.set({ ...sky, light: 1 }); assert.equal(lights.r, 0, 'the lamps burn by day'); street.set({ ...sky, light: 0.12 }); assert(lights.r > 0.6, 'the street is dark at night'); assert.equal(new THREE.Raycaster(new THREE.Vector3(0, 2, 6), new THREE.Vector3(-1, 0, 0)).intersectObject(out, true).length, 0);
  const shop = new THREE.Scene(); const room = createRoom(shop); shop.updateMatrixWorld(true); const wallAt = (z, y) => new THREE.Raycaster(new THREE.Vector3(10, FLOOR + y, z), new THREE.Vector3(1, 0, 0)).intersectObject(room.looks, true).length; assert.equal(wallAt(7.5, 5), 0, 'the door opens on a wall'); for (const [z, y] of [[4.8, 5], [11, 5], [7.5, 12], [0, 14.5], [-5.2, 5]]) assert(wallAt(z, y), 'there is a hole beside the door'); for (const z of [-4, 0, 4]) for (const y of [1, 7, 12]) assert.equal(wallAt(z, y), 0, 'the window looks out on a wall');
  // Whatever may stand in the window fits its place on the shelf, and stands on it. The glass is in nobody's way.
  const { forSpot, newFree } = R; const { newFront } = await import('./src/frontage.js'); const fit = { paint: 'teal', floor: 'boards', lamps: 'shades', owned: ['front', 'window'] }; room.dress(fit); const all = forSpot(newFree(rng)); assert(all.length > 70);
  for (let i = 0; i < all.length; i += 6) { const spots = Array.from({ length: 6 }, (_, k) => all[i + k] || null); room.front.set({ spots, sign: newFront().sign }); shop.updateMatrixWorld(true); spots.forEach((what, k) => { if (!what) return; const g = room.front.targets.find((x) => x.userData.go === `spot:${k}`); const b = new THREE.Box3().setFromObject(g.children[1]); const name = what.decor || what.item.id; const size = b.getSize(new THREE.Vector3()); assert(size.z < 1.5 && size.y < 1.75 && size.x < 1.6 && size.y > 0.1, `${name} is ${size.toArray().map((v) => v.toFixed(2))}`); assert(Math.abs(b.min.y - g.position.y) < 0.09, `${name} does not stand on the shelf`); }); }
  const looking = new THREE.Raycaster(new THREE.Vector3(22, FLOOR + 7, -3.75), new THREE.Vector3(-1, 0, 0)).intersectObjects([...room.targets, room.looks], true); assert.equal(looking[0]?.object.parent.userData.go, 'spot:0', 'something hides the shelf from the street');
}
{ // The things from Blender come out of their packing whole: they stand on the ground, every corner faces somewhere, and nothing is as large as a mistake would make it.
  const { crafted } = await import('./src/crafted.js'); const { THINGS } = await import('./src/things.js'); const names = Object.keys(THINGS); assert(names.length >= 5);
  for (const name of names) { const g = crafted(name); const b = new THREE.Box3().setFromObject(g); const s = b.getSize(new THREE.Vector3()); assert(Math.abs(b.min.y) < 0.12, `${name} stands at ${b.min.y}`); assert(Math.max(...s.toArray()) < 11 && Math.min(...s.toArray()) > 0.2, `${name} is ${s.toArray()}`); assert(g.children.length <= 6);
    for (const { geometry: { attributes: { position, normal, color }, index } } of g.children) { assert(Math.max(...index.array) < position.count && index.count % 3 === 0); assert(position.count === normal.count && color.array.every((c) => c >= 0 && c <= 1)); for (let i = 0; i < normal.count; i += 7) assert(Math.abs(Math.hypot(normal.getX(i), normal.getY(i), normal.getZ(i)) - 1) < 0.03, `${name} has a corner that faces nowhere`); } }
}
{ // Every case has its own front, which stays outside, where the fans are not, and clear of the glass. A closed one is shut.
  const { isCrafted, pieces } = await import('./src/crafted.js'); const { model } = await import('./src/models.js'); const { layout } = await import('./src/layout.js');
  for (const id of Object.keys(PARTS).filter((x) => PARTS[x].type === 'case')) {
    const { top, bottom, front, depth, back = 0, midX, midY } = layout(PARTS[id]); if (PARTS[id].kit) assert(isCrafted(`kit ${id}`) && isCrafted(`lid ${id}`), `${id} has no case`); else { assert(isCrafted(`front ${id}`), `${id} has no front`); const g = new THREE.Group(); pieces(g, `front ${id}`, 0xffffff); const b = new THREE.Box3().setFromObject(id === 'satchel' ? g.children.reduce((all, m) => { const s = new THREE.Box3().setFromObject(m); if (s.min.x > front - 0.1) all.add(m.clone()); return all; }, new THREE.Group()) : g);
    assert(b.min.x > front - 0.02 && b.max.x < front + 0.3, `the front of ${id} goes from ${b.min.x} to ${b.max.x}`); assert(b.min.z > -1.25 - back && b.max.z < depth + 0.06, `the front of ${id} is too wide`); assert(b.max.y < top + 0.12 && b.min.y > bottom - 0.12, `the front of ${id} is too high`); }
    const hit = (slot) => { const m = model(slot, id); m.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(m); const at = slot === 'shelf' ? [0, box.getCenter(new THREE.Vector3()).y, 5] : [midX, midY, 5]; return new THREE.Raycaster(new THREE.Vector3(...at), new THREE.Vector3(0, 0, -1)).intersectObject(m, true)[0].point.z - (slot === 'shelf' ? box.max.z : depth); };
    assert(hit('shelf') > -0.1, `${id} is open on the shelf`); assert(hit('case') < (PARTS[id].kit || depth < 0 ? -0.5 : -1), `${id} is shut on the bench`);
  }
}
{ // Every shape of a PC part comes out of its packing whole, also the pieces that are repeated or turned round.
  const { shapes } = await import('./src/crafted.js'); const { THINGS } = await import('./src/components.js'); const { model } = await import('./src/models.js'); const names = Object.keys(THINGS); assert(names.length > 150); const [a, b, c, n] = [0, 1, 2, 3].map(() => new THREE.Vector3());
  for (const name of names) for (const mirror of [false, true]) { let all = 0; let wrong = 0; for (const [{ attributes: { position, normal, color }, index }] of shapes(name, 0xffffff, { mirror })) {
    assert(position.count === normal.count && index.count % 3 === 0 && position.array.every(Number.isFinite) && color.array.every((v) => v >= 0 && v <= 1), `${name} is broken`);
    for (let i = 0; i < index.count; i += 3) { [a, b, c].forEach((v, k) => v.fromBufferAttribute(position, index.getX(i + k))); b.sub(a); c.sub(a); b.cross(c); if (b.length() < 1e-6) continue; all++; n.set(0, 0, 0); for (let k = 0; k < 3; k++) n.add(a.fromBufferAttribute(normal, index.getX(i + k))); if (b.dot(n) < 0) wrong++; } }
    assert(all && wrong / all < 0.04, `the light falls wrong on ${wrong} of ${all} faces of ${name}`); }
  // Seen from outside, what you meet first looks at you. When a skin is inside out, you look straight through it at the far side.
  for (const id of Object.keys(PARTS).filter((x) => PARTS[x].type !== 'case')) {
    const g = model(null, id, PARTS[id].rad ? 'top' : undefined); g.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(g); const s = box.getSize(new THREE.Vector3()); let met = 0; let through = 0; const side = (k) => g.traverse((o) => { if (o.isMesh) o.material.side = k; });
    side(THREE.DoubleSide); for (const [k, axis] of ['x', 'y', 'z'].entries()) for (const way of [-1, 1]) for (let i = 0; i < 9; i++) {
      const at = [0, 0, 0].map((_, m) => box.min.getComponent(m) + s.getComponent(m) * (((m === (k + 1) % 3 ? i % 3 : Math.floor(i / 3)) + 0.47) / 3)); at[k] = way < 0 ? box.max[axis] + 1 : box.min[axis] - 1; const to = new THREE.Vector3().setComponent(k, way);
      const hit = new THREE.Raycaster(new THREE.Vector3(...at), to).intersectObject(g, true)[0]; if (!hit) continue; met++; if (hit.face.normal.clone().transformDirection(hit.object.matrixWorld).dot(to) > 0.001) through++;
    } side(THREE.FrontSide);
    assert(met && through / met < 0.1, `you look through ${through} of ${met} spots of ${id}`);
  }
}
{ // Everybody has a whole body: no colour is missing, both hands go where they are told, the feet stay on the floor, and the mouse can find them.
  const { createPerson } = await import('./src/person.js'); const { NAMES, REGULARS } = await import('./src/people.js'); const at = new THREE.Vector3();
  const worn = new Set(); const { PLAN } = await import('./src/bodies.js');
  for (const name of ['R.', ...Object.keys(REGULARS), ...NAMES.slice(0, 40)]) {
    const p = createPerson(name); worn.add(p.kind); const world = new THREE.Scene(); world.add(p.g); p.g.position.set(3, 0, 2); p.g.rotation.y = 1; const mesh = p.g.getObjectByProperty('isSkinnedMesh', true); const bone = (n) => mesh.skeleton.bones.find((b) => b.name === n);
    assert(mesh.geometry.attributes.color.array.every((c) => c >= 0 && c <= 1), `${name} has a hole in their clothes`); assert.equal(p.brows.length, 2);
    for (let t = 0; t < 1.7; t += 0.1) { p.stand(t, t, 1); world.updateMatrixWorld(true); const low = Math.min(...['L', 'R'].map((s) => bone(`Foot${s}`).getWorldPosition(at).y)); assert(low > -0.2 && low < 1.1, `${name} leaves the floor: ${low}`); }
    p.stand(0.3, 0, 0); world.updateMatrixWorld(true); for (const [side, s] of [['L', 1], ['R', -1]]) { const to = new THREE.Vector3(s * 1.36, 4.85, 1.2); p.reach(side, to, new THREE.Vector3(s, -0.7, -0.3), 1); const off = bone(`Wrist${side}`).getWorldPosition(at).distanceTo(p.g.localToWorld(to.clone())); assert(off < 0.45, `${name} cannot reach the PC: ${off.toFixed(2)}`); }
    p.look(0.5, 0.1); p.speak(1, 0.5); p.g.traverse((o) => { for (const n of o.matrixWorld.elements) assert(Number.isFinite(n), `${name} fell apart`); });
    assert(new THREE.Raycaster(new THREE.Vector3(3, 5, 12), new THREE.Vector3(0, 0, -1)).intersectObject(p.g, true).length, `${name} cannot be spoken to`); p.dispose();
  }
  assert.deepEqual([...worn].sort(), Object.keys(PLAN.bodies).sort(), 'a body that nobody wears');
}
{ // The softer shadows are spliced into three.js, so an update of three.js must not quietly drop them.
  const { softenShadows } = await import('./src/effects.js'); const { Surface } = await import('./src/surfaces.js');
  softenShadows(); const { shadowmap_pars_fragment: shadows, lights_fragment_begin: lights } = THREE.ShaderChunk;
  assert(shadows.includes('shadow = softShadow('), 'shadows are back to one softness'); assert.equal(lights.split('lightFacing = ').length - 1, 2, 'the sun and the lamp should both check which way a surface faces');
  // Parts that are lit up to be clicked are copies, and must keep the same worn surface.
  const copy = new Surface({ roughness: 0.3 }).clone(); assert(copy instanceof Surface); const shader = { vertexShader: THREE.ShaderLib.standard.vertexShader, fragmentShader: THREE.ShaderLib.standard.fragmentShader }; copy.onBeforeCompile(shader);
  assert(shader.vertexShader.includes('vSpot = position') && shader.fragmentShader.includes('float smear'), 'surfaces are evenly shiny again');
}

{ // A cable goes round what is in its way, keeps its two ends, and stays in the room it has.
  const { detour } = await import('./src/detour.js'); const box = { min: [-1, -1, -1], max: [1, 1, 1] }; const room = { min: [-3, -3, -1.2], max: [3, 3, 3] }; const inside = (p) => p.every((v, i) => v > box.min[i] && v < box.max[i]);
  const way = detour([[0, -2, 0], [0, 0, 0], [0, 2, 0]], [box], room); assert.deepEqual([way[0], way.at(-1)], [[0, -2, 0], [0, 2, 0]]); assert(!way.some(inside), 'it goes straight through'); assert(way.every((p) => p[2] > -1.2), 'it squeezes in behind');
  const plug = detour([[0, -2, 0], [0, 0, 0.9]], [box], room); assert.deepEqual(plug.at(-1), [0, 0, 0.9]); assert.equal(plug.filter(inside).length, 1, 'a plug is reached from the nearest side');
  const free = detour([[2, -2, 0], [2, 0, 0], [2, 2, 0]], [box], room); assert(free.every((p) => Math.abs(p[0] - 2) < 1e-9), 'a cable with nothing in its way was moved');
}
{ // Drawing a PC again must not let go of its materials: the graphics card would build their shaders again, and every click would freeze the game.
  const v = createPcView(new THREE.Scene()); const pc = R.randomPc(5, seeded(3)); v.set(pc, R.targets(pc, 'remove')); let gone = 0; v.group.traverse((o) => o.material?.addEventListener('dispose', () => { gone++; }));
  const shapes = () => { const list = new Set(); v.group.traverse((o) => { if (o.isMesh && o.visible) list.add(o.geometry); }); return list; }; v.set(pc, R.targets(pc, 'cable')); assert.equal(gone, 0, 'materials were thrown away'); const first = shapes(); v.set(pc, R.targets(pc, 'cable')); const fresh = [...shapes()].filter((g) => !first.has(g)).length; assert(fresh < 6, `${fresh} shapes were made anew for a PC that had not changed`);
}
{ // The fans of a graphics card sit in open wells: each can be seen from below, and none hangs out of the cover.
  const { model } = await import('./src/models.js'); const { layoutOf } = await import('./src/layout.js');
  for (const id of Object.keys(PARTS).filter((x) => PARTS[x].type === 'gpu')) {
    const g = model(null, id, PARTS[id].rad ? 'top' : undefined); g.updateMatrixWorld(true); const low = -PARTS[id].thick / 90; const fans = []; g.traverse((o) => { if (o.name === 'rotor') fans.push(o); });
    for (const f of fans) { const box = new THREE.Box3().setFromObject(f); const at = box.getCenter(new THREE.Vector3()); if (at.y > 0.2) continue; // on a radiator of its own
      assert(box.min.y > low, `a fan hangs out of ${id}`); const up = new THREE.Raycaster(new THREE.Vector3(at.x, low - 1, at.z), new THREE.Vector3(0, 1, 0)).intersectObject(g, true)[0]; assert(f.getObjectById(up.object.id), `the cover of ${id} is closed over a fan`); }
  }
  // Whatever the board, the drive that a player has fitted is there to be seen, and its screw holds its end.
  for (const id of Object.keys(PARTS).filter((x) => PARTS[x].type === 'board')) for (const drive of ['dash500', 'dash4000'].filter((d) => PARTS[d])) {
    const L = layoutOf({ parts: { board: { id } } }); const g = new THREE.Group(); const put = (slot, part) => { const m = model(slot, part, undefined, L); m.position.set(...L.slots[slot].at); g.add(m); return m; }; put('board', id); const d = put('ssd', drive); g.updateMatrixWorld(true);
    const { min, max } = new THREE.Box3().setFromObject(d); let seen = 0; for (let i = 0; i < 80; i++) { const x = min.x + ((max.x - min.x) * ((i % 10) + 0.5)) / 10; const y = min.y + ((max.y - min.y) * (Math.floor(i / 10) + 0.5)) / 8; const hit = new THREE.Raycaster(new THREE.Vector3(x, y, 3), new THREE.Vector3(0, 0, -1)).intersectObject(g, true)[0]; if (hit && d.getObjectById(hit.object.id)) seen++; }
    assert(seen >= 76, `${id} hides ${80 - seen} of 80 spots on its drive`); assert(Math.abs(L.slots.ssd.at[0] + L.slots.ssd.screws[0][0] - max.x) < 0.03, `the screw of ${drive} is not at its end`);
  }
}
{ // The fan of a power supply can be seen, whichever way it lies, and what is drawn on the back wall is flat: cards and cables come right up to it.
  const { model } = await import('./src/models.js'); const { layout } = await import('./src/layout.js'); const shoot = (g, from, way) => new THREE.Raycaster(new THREE.Vector3(...from), new THREE.Vector3(...way)).intersectObject(g, true)[0];
  const seen = (g, from, way) => { const list = []; g.traverse((o) => { if (o.name === 'rotor') list.push(o); }); assert.equal(list.length, 1); const box = new THREE.Box3().setFromObject(list[0]); return shoot(g, from, way).distance < 2 - 0.2 && box.containsPoint(shoot(g, from, way).point.addScaledVector(new THREE.Vector3(...way), 0.001)); };
  const wall = PARTS.paperback;
  for (const id of Object.keys(PARTS).filter((x) => PARTS[x].type === 'psu' && PARTS[x].noise && !PARTS[x].flat && !PARTS[x].twin)) { const up = model('psu', id); up.updateMatrixWorld(true); assert(seen(up, [0.27, 2, 0], [0, -1, 0]), `the fan of ${id} is hidden`); if (!PARTS[id].small) continue; const low = model('psu', id, undefined, layout(wall)); low.updateMatrixWorld(true); assert(seen(low, [0.27, -2, 0], [0, 1, 0]), `the fan of ${id} faces the wall of a slim case`); }
  for (const id of Object.keys(PARTS).filter((x) => PARTS[x].type === 'case')) { const g = model('case', id); g.updateMatrixWorld(true); const L = layout(PARTS[id]); const kinds = new Set();
    for (let y = L.bottom + 0.1; y < L.top - 0.1; y += 0.07) for (let z = -1 - L.back; z < L.depth - 0.1; z += 0.07) { const over = y - L.slots.psu.at[1] - L.slots.psu.size[1] / 2; if (!L.slim && over > -0.01 && over < 0.07) continue; /* the sheet over the power supply */ const { point } = shoot(g, [-2.2, y, z], [-1, 0, 0]); assert(point.x < -2.48, `something sticks out of the back wall of ${id}`); kinds.add(shoot(g, [-4, y, z], [1, 0, 0]).point.x.toFixed(3)); } assert(kinds.size > (PARTS[id].kit ? 1 : 3), `the back of ${id} is a blank sheet`); }
}
{ // The vents stand proud of the lid. At the same height the two flicker through each other.
  for (const id of Object.keys(PARTS).filter((x) => PARTS[x].type === 'case')) { const { model } = await import('./src/models.js'); const { layout } = await import('./src/layout.js'); const g = model('case', id); g.updateMatrixWorld(true); const { top, midX, midZ } = layout(PARTS[id]);
    const down = (x) => new THREE.Raycaster(new THREE.Vector3(x, top + 2, midZ), new THREE.Vector3(0, -1, 0)).intersectObject(g, true).find((h) => h.point.y < top + 0.2)?.point.y; const heights = Array.from({ length: 60 }, (_, i) => down(midX - 0.9 + i * 0.02)).filter(Boolean); assert(Math.max(...heights) - Math.min(...heights) > 0.005, `the vents of ${id} are level with its lid`); }
}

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
  const key = (t) => [t.kind, t.slot, t.i, held?.id ?? held?.coolant ?? held?.cable ?? held?.tube ?? held?.wire ?? held, t.kind === 'plug' && PARTS[pc.parts.gpu?.id]?.thick, ['plug', 'pull'].includes(t.kind) && pc.wires[t.slot], mode === 'back' && pc.parts.board?.id, JSON.stringify(pc.joins), ['rad1', 'rad2', 'tube'].map((s) => pc.parts[s]?.id), JSON.stringify(pc.routes), pc.parts[t.slot]?.id, pc.parts.case?.id, pc.parts.cooler?.at, pc.turned].join();
  if (targets.every((t) => seen.has(key(t)))) return targets;
  view.set(pc, targets, '', null, false, mode === 'back');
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
  items.sort((a, b) => (PARTS[a.id].type === 'card') - (PARTS[b.id].type === 'card')); // a small card takes any slot, and a thick graphics card may need that one
  const later = [];
  for (const item of items) {
    const { type } = PARTS[item.id];
    if (type === 'cooler' && !pc.paste) R.act(state, pc, check(pc, 'install', 'paste', about).find((t) => t.kind === 'paste'), 'paste');
    const t = check(pc, 'install', item, about).find((x) => x.kind === 'slot');
    // A water card waits for its loop. A radiator may have taken another place this time, and pushed something out.
    if (!t) { if (!later.includes(item)) { later.push(item); items.push(item); } else assert(type === 'fan' || type === 'gpu' || type === 'ram' || PARTS[item.id].rad || PARTS[item.id].metal, `${about}: ${item.id} will not go back`); continue; }
    R.act(state, pc, t, item); fitted.add(item.id);
  }
  for (const [mode, kind] of [['install', 'screw'], ['cable', 'cable']]) for (let t; (t = check(pc, mode, null, about).find((x) => x.kind === kind));) R.act(state, pc, t);
  // Every wire on the back, into every socket it fits, and out again.
  pc.wires = {}; for (const c of ['card1', 'card2']) delete pc.cables[c];
  for (const wire of R.wiresFor(pc)) { const held = { wire }; assert(check(pc, 'back', null, about).some((x) => x.kind === 'wire' && x.slot === wire), `${about}: no ${wire} on the bench`); assert(check(pc, 'back', held, about).length); R.act(state, pc, { kind: 'plug', slot: R.rightSocket(pc, wire) }, held); }
  assert(check(pc, 'back', null, about).every((x) => x.kind === 'pull'), `${about}: a wire is left over`);
  // Every tube, from whichever port comes first. The end can also be taken off again.
  for (let end; (end = check(pc, 'cable', null, about).find((x) => x.kind === 'end'));) { const held = { tube: end.slot }; const list = check(pc, 'cable', held, about); assert(list.some((x) => x.kind === 'end')); R.act(state, pc, list.find((x) => x.kind === 'join'), held); }
  // Every cable, run every way it can go.
  if (!PARTS[pc.parts.board.id].behind) for (const c of ['main', 'cpu', 'gpu']) if (pc.cables[c]) for (const i of [0, 1, 2, -1]) { const held = { cable: c }; assert(check(pc, 'cable', null, about).some((x) => x.kind === 'pick' && x.slot === c)); const t = check(pc, 'cable', held, about).find((x) => x.i === i); if (t) R.act(state, pc, t, held); }
  // Wherever a cable can be seen, a click takes that cable and not whatever is near it.
  if (!PARTS[pc.parts.board.id].behind) for (const c of ['main', 'cpu', 'gpu']) if (pc.cables[c]) { pc.turned = false; const targets = R.targets(pc, 'cable'); view.set(pc, targets); world.updateMatrixWorld(true); const path = new THREE.CatmullRomCurve3(cablePath(pc, c)); let hit = 0;
    for (let k = 0.05; k < 1; k += 0.05) { const p = view.group.localToWorld(path.getPointAt(k)).project(cameras[0]); ray.setFromCamera(new THREE.Vector2(p.x, p.y), cameras[0]); if (view.pick(ray)?.kind === 'pick') hit++; } assert(hit >= 18, `${about}: the ${c} cable can only be taken in ${hit} of 19 places`); }
  for (const kind of ['tie', 'untie', 'tie']) { const t = check(pc, 'cable', null, about).find((x) => x.kind === kind); if (t) R.act(state, pc, t); }
  while (R.canFill(pc)) { const held = { coolant: 'cyan' }; R.act(state, pc, check(pc, 'install', held, about).find((t) => t.kind === 'fill'), held); }
  const t = check(pc, 'install', 'panel', about).find((x) => x.slot === 'panel');
  assert(t, `${about}: the side panel will not go back`);
}
const round = (pc, about) => pc.parts.case && rebuild(pc, strip(pc, about), about);

if (!only || only === 'parts') {
for (let i = 0; i < 30; i++) round(R.randomPc(1 + (i % 10), rng), `random PC ${i}`);
for (const type of R.JOB_TYPES) for (let i = 0; i < 3; i++) round(R.makeJob({ ...state, xp: R.LEVELS.at(-1) }, type, rng).pc, type);
for (let i = 0, n = 0; n < 1 && i < 200; i++) { const { pc } = R.makeJob({ ...state, xp: R.LEVELS.at(-1) }, 'loopfix', rng); if (pc.coolant.murky) { round(pc, 'murky loop'); n++; } }
// Anything still untested gets a PC built round it.
const base = { case: 'gust', board: 'basalt', cpu: 'volt5', ram1: 'flux16', ram2: null, gpu: 'lynx70', psu: 'brick1000', cooler: 'tower', fan1: null, fan2: null, fan3: null, hub: 'hub', strip1: null, strip2: null, strip3: null };
const PLUMBING = { cooler: 'limpet', rad1: 'weir240', rad2: 'weir360', pump: 'otter', tank: 'pickle', fits: 'grip13', tube: 'noodle13', card1: null, card2: null, hdd: null }; const isLoop = (p) => !!p.waterblock || ['rad', 'pump', 'tank', 'fits', 'tube'].includes(p.type);
// Server parts are in nobody's PC, and some special ones only go with each other.
const SERVER = { board: 'flagstone', cpu: 'forge16', ram1: 'keel64', ram2: null, cooler: 'glacier' };
const ARM = { ...SERVER, board: 'pergola', cpu: 'orchard80' }; const WITH = { forge96: { ...SERVER, cpu: 'forge96', cooler: 'tidepool', fan3: null }, pergola: ARM, orchard80: ARM, flagstone: SERVER, keel64: SERVER, bakingtray: FLAT, pencil500: FLAT, homesick: { ...SERVER, cpu: 'homesick' }, backstairs: { case: 'backstairs', board: 'wallflower' }, wallflower: { case: 'backstairs', board: 'wallflower' }, ox24: { cpu: 'volt5s', board: 'basalt', gpu: 'ox24', fan1: 'gale' }, mole70: { cpu: 'volt5s', board: 'basalt', gpu: 'mole70' }, waxfruit: { ram1: 'flux16', ram2: 'waxfruit' }, waiter: { case: 'waiter', cooler: 'disc' },
  filing: { ...FLAT, case: 'filing', psu: 'brick450s', cpu: 'ember5g' } };
const SLOT_OF = { rad: 'rad1', card: 'card1', ram: 'ram1', fan: 'fan1', sleeve: 'sleeves', strip: 'strip1' };
for (const [id, p] of Object.entries(PARTS)) {
  if (fitted.has(id) || R.GEAR_SLOTS.includes(p.type) || p.type === 'paste') continue; // those have a test of their own below
  let pc = null; const mini = p.kit || p.brick || p.only || p.short; if (p.made && p.type !== 'keyboard') continue; // what never leaves its kit
  if (p.kit && p.work) pc = R.makeJob({ ...state, xp: R.LEVELS.at(-1) }, id, rng).pc;
  for (let i = 0; mini && !pc; i++) { assert(i < 60000, `nobody has ${id}`); const x = R.randomPc(10, rng); if (Object.values(x.parts).some((y) => y.id === id)) pc = x; }
  for (let i = 0; i < 400 && !pc; i++) pc = R.withParts(i ? R.randomPc(1 + (i % 10), rng) : R.randomPc(9, rng), { ...(i % 2 ? {} : base), ...(p.water ? { cooler: 'tidepool' } : {}), ...(isLoop(p) ? { ...base, ...PLUMBING, ...(p.metal === 'aluminium' ? { cooler: 'barnacle', rad1: 'weir240a', rad2: null } : {}), ...(p.bore ? { fits: Object.keys(PARTS).find((x) => PARTS[x].type === 'fits' && PARTS[x].bore === p.bore), tube: Object.keys(PARTS).find((x) => PARTS[x].type === 'tube' && PARTS[x].bore === p.bore) } : {}) } : {}), ...(p.type === 'cpu' ? { board: { E1: 'slatepro', V2: 'basalt', K1: 'perch', F3: 'bastion' }[p.socket], ram1: p.socket === 'E1' ? 'swift16' : 'flux16', ram2: null } : {}), ...(p.socket === 'F3' ? { cpu: 'forge16', cooler: 'frostmax', psu: 'brick1000', fan1: 'gale', fan2: 'gale' } : {}), ...(p.type === 'board' && p.socket === 'K1' ? { cpu: 'kestrel5' } : {}), [SLOT_OF[p.type] || p.type]: id, ...(WITH[id] ? { ...base, ...WITH[id] } : {}) });
  assert(pc, `no PC can hold ${id}`);
  round(pc, id);
}
}
// A water loop with everything on it stays inside the case, and its parts and tubes stay out of each other.
if (!only || only === 'sizes') {
  const { layoutOf } = await import('./src/layout.js'); const { stops, canJoin } = await import('./src/loop.js'); const { joinPath } = await import('./src/models.js'); const sticks = new Set(); let looked = 0; let tubes = 0;
  for (const box of Object.keys(PARTS).filter((id) => PARTS[id].type === 'case' && !PARTS[id].size && PARTS[id].maxRad)) for (const gpu of ['lynx80w', 'tiger95w', 'lynx70']) for (const [rad1, rad2] of [['weir240', 'weir240'], ['weir280', 'weir280'], ['weir360', 'weir360'], ['weir360', null], [null, 'weir240']]) {
    const pc = R.withParts(R.randomPc(1, seeded(5)), { case: box, board: 'basalt', cpu: 'volt5', ram1: 'flux16', ram2: 'flux16', psu: 'brick1000', cooler: 'limpet', gpu, card1: null, card2: null, hdd: null, screen: null, hub: null, fan1: null, fan2: null, fan3: null, strip1: null, strip2: null, strip3: null, sleeves: null, rad1, rad2, pump: 'otter', tank: 'pickle', fits: 'collar14', tube: 'icicle14' });
    if (!pc) { assert(PARTS[box].maxRad < 360 && [rad1, rad2].includes('weir360') || PARTS[gpu].length > PARTS[box].maxGpu - 55, `${box} cannot hold ${rad1} and ${rad2}`); continue; }
    pc.panel = { on: false, screws: [false, false] }; view.set(pc); world.updateMatrixWorld(true); const L = layoutOf(pc); const lift = view.group.position.clone().negate(); const of = (s) => view.part(s) && new THREE.Box3().setFromObject(view.part(s)).translate(lift);
    const own = ['rad1', 'rad2', 'pump', 'tank']; const others = ['psu', 'gpu', 'ram1', 'ram2', 'cooler', ...own]; looked++;
    for (const s of own) { const b = of(s); if (!b) continue; if (b.min.x < -2.62 || b.max.x > L.front + 0.02 || b.min.y < L.bottom - 0.02 || b.max.y > L.top + 0.02 || b.max.z > L.depth) sticks.add(`${s} out of ${box}`); for (const o of others) { const c = o !== s && of(o); if (c && c.expandByScalar(-0.03).intersectsBox(b)) sticks.add(`${s} (${pc.parts[s].id}) in ${o} (${pc.parts[o].id})`); } }
    const every = { ...pc, joins: {} }; for (const a of stops(pc)) for (const b of stops(pc)) if (canJoin(every, a, b)) { tubes++; for (const p of joinPath(pc, a, b, 100, false).getSpacedPoints(80)) { if (p.x < -2.5 || p.x > L.front - 0.05 || p.y < L.bottom || p.y > L.top || p.z > L.depth - 0.06) sticks.add(`the tube from ${a} to ${b} leaves the case`); for (const o of ['ram1', 'gpu', 'psu', 'tank', 'pump']) if (o !== a && o !== b && of(o).expandByScalar(-0.05).containsPoint(p)) sticks.add(`the tube from ${a} to ${b} runs through ${o}`); } }
  }
  assert.deepEqual([...sticks], [], 'a loop does not fit'); assert(looked > 60 && tubes > 800, `${looked} loops, ${tubes} tubes`);
}
// Smaller cases: PCs of every kind are taken apart and rebuilt in each, and nothing sticks out through a wall or into the power supply.
if (!only || only === 'sizes') {
  const { layoutOf } = await import('./src/layout.js'); const { ROUTED, holesOf } = await import('./src/cables.js'); const sticks = {}; const built = {}; let looked = 0; let wires = 0; let crossed = 0;
  for (const box of Object.keys(PARTS).filter((id) => PARTS[id].type === 'case')) for (let i = 0, made = 0; i < 4000 && made < 14; i++) {
    const pc = R.randomPc(1 + (i % 10), rng); const small = PARTS[box].small || i % 2; const next = box === 'bakingtray' ? R.withParts(pc, FLAT) : ['henhouse', 'beehive'].includes(box) ? R.makeJob({ ...R.newGame(rng), xp: R.LEVELS.at(-1) }, box === 'henhouse' ? 'henhouse' : 'soldered', rng).pc : pc.parts.case.id === box ? pc : R.withParts(pc, { case: box, ...(small && PARTS[box].size === 'ITX' ? { psu: ['brick450s', 'hush650s', 'brick850s'][i % 3] } : {}), ...(PARTS[box].size === 'ITX' ? { board: PARTS[pc.parts.cpu.id].socket === 'E1' ? 'slatei' : ['flinti', 'veili'][i % 2], fan1: i % 3 ? 'whiff' : null, fan2: null, fan3: i % 3 || !PARTS[box].places.includes('fan3') ? null : 'whiff', strip1: 'glowline', strip2: 'glowline', strip3: 'glowline', hub: 'hub' } : {}) });
    if (!next || next.parts.case.id !== box) continue; made++; built[box] = made; if (made < 5 && box !== 'henhouse' /* its small computers hide the drive until one is out */) round(JSON.parse(JSON.stringify(next)), `${box} ${i}`);
    next.panel = { on: true, screws: [true, true] }; view.set(next); world.updateMatrixWorld(true); const L = layoutOf(next); const lift = view.group.position;
    const psu = new THREE.Box3().setFromObject(view.part('psu')).translate(lift.clone().negate());
    // Whichever way a power cable runs, it goes round the parts. Its ends may touch what they are plugged into.
    const solid = ['gpu', 'card1', 'card2', 'hdd', 'cooler', 'psu', 'ram1', 'ram2', 'fan1', 'fan2', 'fan3', 'hub', 'ssd'].flatMap((s) => { const list = []; view.part(s)?.traverse((o) => { if (o.isMesh) { o.userData.of = s; list.push(o); } }); return list; });
    for (const c of ROUTED) if (next.cables[c]) for (const r of ['loose', ...holesOf(next)]) { wires++; const path = new THREE.CatmullRomCurve3(cablePath({ ...next, routes: { [c]: r } }, c)); const long = path.getLength(); const at = path.getSpacedPoints(60).map((v) => v.clone().add(lift));
      if (at.some((v, k) => { if (!k) return false; const way = v.clone().sub(at[k - 1]); const far = way.length(); ray.set(at[k - 1], way.normalize()); ray.far = far; const [first, last] = [(k * long) / 60 < 0.25, long - (k * long) / 60 < 0.35]; return ray.intersectObjects(solid, false).some(({ object: { userData: { of } } }) => !(first && of === 'psu') && !(last && of === c)); })) crossed++; }
    ray.far = Infinity;
    for (const slot of R.SLOT_IDS) { const g = view.part(slot); if (!g || slot === 'case' || R.DESK_SLOTS.includes(slot) || PARTS[next.parts[slot].id].brick) continue; looked++; const b = new THREE.Box3().setFromObject(g).translate(lift.clone().negate()); const p = PARTS[next.parts[slot].id];
      const out = Math.max(-2.62 - b.min.x, b.max.x - L.front - 0.02, L.bottom - 0.02 - b.min.y, b.max.y - L.top - 0.02, b.max.z - L.depth - 0.02); if (out > 0) sticks[`${p.name} out of ${PARTS[box].name}`] = out.toFixed(2);
      if (L.slim) { for (const s of ['gpu', 'cooler', 'ram1', 'hub']) { const o = s !== slot && view.part(s); if (!o || ['strip1', 'strip2', 'strip3', 'cooler', 'cpu', 'board', 'ssd', 'panel'].includes(slot) || (s === 'cooler' && slot.startsWith('ram'))) continue; const c = new THREE.Box3().setFromObject(o).translate(lift.clone().negate()).expandByScalar(-0.03); if (c.intersectsBox(b)) sticks[`${p.name} in the ${PARTS[next.parts[s].id].name}, ${PARTS[box].name}`] = 'meets'; } const behind = -1.12 - L.back - b.min.z; if (behind > 0.02) sticks[`${p.name} out of the back of ${PARTS[box].name}`] = behind.toFixed(2); }
      else if (slot === 'gpu' && !p.shape.startsWith('flag')) { const meet = psu.max.y - (p.rad ? L.slots.gpu.at[1] - p.thick / 90 : b.min.y); /* a radiator of its own hangs far in front of the supply */ if (meet > 0.02 && b.min.x < psu.max.x) sticks[`${p.name} in the ${PARTS[next.parts.psu.id].name}, ${PARTS[box].name}`] = meet.toFixed(2); } }
  }
  assert(crossed <= wires / 200, `${crossed} of ${wires} cables run through a part`);
  assert.deepEqual(Object.keys(PARTS).filter((id) => PARTS[id].type === 'case' && !built[id]), [], 'no PC was ever built in these cases'); assert.deepEqual(sticks, {}, 'parts stick out'); assert(looked > 1500, `only ${looked} parts looked at`);
}
// What lies in front of the PC can be put down and taken away, with a case of any size behind it or none at all.
if (!only || only === 'parts') for (const pc of [R.emptyPc(), R.withParts(R.randomPc(1, rng), { case: 'crate' }), ...Array.from({ length: 200 }, (_, i) => R.randomPc(1 + (i % 10), rng)).filter((x) => PARTS[x.parts.case.id].size === 'ITX').slice(0, 2)].filter(Boolean)) {
  pc.panel = { on: false, screws: [false, false] };
  for (const id of Object.keys(PARTS).filter((x) => R.DESK_SLOTS.includes(PARTS[x].type) && !(pc.parts.case && R.GEAR_SLOTS.includes(PARTS[x].type)))) { const item = { id, broken: false, used: false, ...(PARTS[id].made ? { kb: { ...PARTS[id].kb, size: 'split' } } : {}) }; state.items.push(item); const t = check(pc, 'install', item, id).find((x) => x.slot === PARTS[id].type); assert(t, id); R.act(state, pc, t, item); fitted.add(id); const out = R.act(state, pc, check(pc, 'remove', null, id).find((x) => x.slot === PARTS[id].type)); assert.deepEqual(out, item, 'something was lost on the way'); }
}
// Everything for a desk at once, with its wires and its buttons. Boxes beside a PC of any size, and what goes under a cooler.
if (!only || only === 'parts') {
  const gear = Object.keys(PARTS).filter((id) => R.GEAR_SLOTS.includes(PARTS[id].type)); const most = Math.max(...R.GEAR_SLOTS.map((s) => gear.filter((id) => PARTS[id].type === s).length));
  for (let n = 0; n < most; n++) {
    const pc = R.emptyPc(); for (const s of R.GEAR_SLOTS) { const all = gear.filter((id) => PARTS[id].type === s); const id = all[n % all.length]; const item = { id, broken: false, used: false }; state.items.push(item); R.act(state, pc, check(pc, 'install', item, `desk ${n}`).find((t) => t.slot === s), item); }
    for (let t; (t = check(pc, 'cable', null, `desk ${n}`).find((x) => x.kind === 'cable'));) R.act(state, pc, t);
    for (const s of R.GEAR_SLOTS) for (let k = 0; k < 3 && !R.setRight(pc, s); k++) R.act(state, pc, check(pc, 'cable', null, `desk ${n}`).find((x) => x.kind === 'knob' && x.slot === s)); R.tryDesk(pc); assert(pc.tried, `desk ${n} does not work: ${R.tryOut(pc).filter((r) => !r.ok).map((r) => r.say)}`); check(pc, 'remove', null, `desk ${n}`);
  }
  for (const box of ['gust', 'paperback', 'pip5', 'bentoe', 'filing']) for (const id of Object.keys(PARTS).filter((x) => PARTS[x].type === 'beside')) { let pc = R.emptyPc(); pc.parts.case = { id: box, broken: false, used: false, screws: [] }; const item = { id, broken: false, used: false }; state.items.push(item); const t = check(pc, 'install', item, `${id} beside ${box}`).find((x) => x.slot === 'beside'); assert(t); R.act(state, pc, t, item); fitted.add(id); check(pc, 'cable', null, `${id} beside ${box}`); check(pc, 'remove', null, `${id} beside ${box}`); }
  { const { pc } = R.makeJob({ ...state, xp: R.LEVELS.at(-1) }, 'beeping', rng); pc.panel = { on: false, screws: [false, false] }; for (const h of R.HALVES) { const out = R.act(state, pc, check(pc, 'remove', null, 'half').find((t) => t.slot === h && t.kind === 'part')); R.act(state, pc, check(pc, 'install', out, 'half').find((t) => t.slot === h), out); fitted.add(out.id); } }
  for (const id of ['butter', 'mirror']) { const pc = R.randomPc(5, rng); pc.panel = { on: false, screws: [false, false] }; delete pc.parts.cooler; pc.paste = false; const item = { id, broken: false, used: false }; state.items.push(item); R.act(state, pc, check(pc, 'install', item, id).find((t) => t.kind === 'paste'), item); assert.equal(R.pasteOf(pc), PARTS[id].kind); view.set(pc); fitted.add(id); }
}
if (!only || only === 'parts') {
const missed = Object.keys(PARTS).filter((id) => !fitted.has(id) && !(PARTS[id].made && PARTS[id].type !== 'keyboard'));
assert.deepEqual(missed, [], 'parts never fitted in the 3D view');
// Cases whose front comes off: it can be clicked, on and off, and so can everything behind it.
for (const id of Object.keys(PARTS).filter((x) => PARTS[x].opens)) { let pc = null; while (!pc) pc = R.withParts(R.randomPc(3, Math.random, false), { case: id }); Object.assign(pc, { dust: Array(R.DUST_SPOTS).fill(true), grime: 'attic', panel: { on: false, screws: [false, false] } }); for (const off of [false, true]) { pc.frontOff = off; check(pc, 'clean', null, `${id}, front ${off ? 'off' : 'on'}`); } }
assert.deepEqual([...kinds].sort(), ['cable', 'dust', 'drain', 'end', 'fill', 'front', 'join', 'knob', 'part', 'paste', 'pick', 'plug', 'pull', 'route', 'screw', 'slot', 'tie', 'untie', 'wire'].sort());
}
if (only === 'shapes') console.log('every shape is whole, and faces the right way'); else console.log(`${seen.size} click spots checked in the 3D view, over ${fitted.size} parts. All can be reached`);
