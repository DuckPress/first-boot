// Packs people from Quaternius's Ultimate Modular Men and Women packs (CC0, https://quaternius.com) into src/bodies.js.
// Run by hand, only when a body is added: node tools/bodies.mjs <folder with the .glb files>
// Keeps the shape, which bone moves what, one skeleton for each sort of body, and two movements. Colours are chosen in person.js.
import { readFileSync, writeFileSync } from 'node:fs';
import assert from 'node:assert';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

globalThis.self ??= globalThis;
const folder = process.argv[2]; assert(folder, 'say which folder holds the .glb files');
// What each material stands for, by the piece it is on: Head, Body, Legs or Feet.
const BODIES = {
  dress: { file: 'w-casual', roles: { 'Head Red': 'hair', 'Head Brown': 'eye', 'Body LimeGreen': 'top', 'Legs LimeGreen': 'top', 'Body Gold': 'trim', 'Feet Red': 'shoe' } },
  tee: { file: 'm-casual', roles: { 'Head LightBlue': 'trim', 'Head Skin_Darker': 'chin', 'Body LightBrown': 'top', 'Legs LightBlue': 'legs', 'Feet White': 'sole', 'Feet Red_Dark': 'shoe' } },
  suit: { file: 'm-suit', roles: { 'Body Suit': 'top', 'Legs Suit': 'top', 'Body White': 'shirt', 'Body Tie': 'tie', 'Body Black': 'shoe', 'Feet Black': 'shoe' } },
  blouse: { file: 'w-dress', roles: { 'Head Hair_Blond': 'hair', 'Head Hair_Brown': 'brow', 'Head Brown': 'eye', 'Body White': 'top', 'Legs Orange': 'legs', 'Feet Grey': 'shoe' } },
  hoodie: { file: 'm-hoodie', roles: { 'Body Purple': 'top', 'Legs LightBlue': 'legs', 'Feet White': 'sole', 'Feet Purple': 'shoe' } },
  vest: { file: 'm-beach', roles: { 'Body LightBrown': 'top', 'Legs Red_Dark': 'shorts', 'Legs White': 'sole', 'Feet Red_Dark': 'shorts' } },
  farmer: { file: 'm-farmer', roles: { 'Head Beige': 'hat', 'Head Red': 'band', 'Body Brown': 'top', 'Body LightBlue': 'legs', 'Body Beige': 'sole', 'Legs LightBlue': 'legs', 'Feet Brown': 'shoe', 'Feet Brown2': 'dark' } },
  builder: { file: 'm-worker', roles: { 'Head Worker_Yellow': 'helmet', 'Head Moustache': 'hair', 'Body Worker_Yellow': 'stripe', 'Body Worker_Vest': 'safety', 'Body LightBrown': 'top', 'Legs Brown': 'legs', 'Legs Brown2': 'patch', 'Feet Grey': 'shoe', 'Feet Black': 'dark' } },
  hiker: { file: 'm-adventurer', roles: { 'Body Green': 'top', 'Body LightGreen': 'under', 'Legs Brown': 'legs', 'Legs Brown2': 'patch', 'Feet Grey': 'shoe', 'Feet Black': 'dark', 'Backpack Brown': 'strap', 'Backpack Green': 'strap', 'Backpack LightGreen': 'pack', 'Backpack Gold': 'roll' } },
  scout: { file: 'w-adventurer', roles: { 'Head Hair_Brown': 'hair', 'Head Brown': 'eye', 'Body LightGreen': 'top', 'Body Green': 'pack', 'Body White': 'shirt', 'Body Brown2': 'strap', 'Body Gold': 'roll', 'Legs Brown_02': 'legs', 'Legs LightGreen': 'pack', 'Legs Brown2': 'strap', 'Legs White': 'sole', 'Legs Gold': 'roll', 'Feet Brown_02': 'shoe', 'Feet Brown2': 'strap' } },
  rocker: { file: 'm-punk', roles: { 'Head Red': 'hair', 'Head Red_Dark': 'shaved', 'Body Black': 'dark', 'Body White': 'top', 'Legs LightBlue': 'legs', 'Feet Black': 'dark' } },
  punk: { file: 'w-punk', roles: { 'Head Pink': 'hair', 'Head Black': 'dark', 'Head Hair_Brown': 'brow', 'Head Brown': 'eye', 'Body Pink': 'top', 'Body Black': 'dark', 'Legs Black': 'legs', 'Feet Black': 'dark', 'Feet Grey': 'strap' } },
};
const ALWAYS = { Skin: 'skin', Hair: 'hair', Eye: 'eye', Eyebrows: 'brow', Earrings: 'trim' };
const CLIPS = { idle: 'Idle_Neutral', walk: 'Walk' }; const RATE = 15; // pictures a second

const bytes = []; let size = 0;
const put = (array) => { const at = size; const b = Buffer.from(array.buffer, array.byteOffset, array.byteLength); bytes.push(b); size += b.length; const gap = (4 - (size % 4)) % 4; bytes.push(Buffer.alloc(gap)); size += gap; return [at, array.length]; };
const round = (n) => Math.round(n * 1e5) / 1e5;
const pack = { rigs: {}, bodies: {} };

for (const [name, { file, roles }] of Object.entries(BODIES)) {
  const raw = readFileSync(`${folder}/${file}.glb`); const gltf = await new GLTFLoader().parseAsync(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length), '');
  const root = gltf.scene; root.updateMatrixWorld(true); const skins = []; root.traverse((o) => { if (o.isSkinnedMesh) skins.push(o); });
  const { bones } = skins[0].skeleton; const rig = file[0]; const names = bones.map((b) => b.name);

  // Every piece of every body, in one list of corners, standing in the pose its bones rest in.
  const seen = new Map(); const at = []; const joints = []; const weights = []; const role = []; const kinds = []; const faces = [];
  for (const mesh of skins) {
    const piece = `${mesh.name} ${mesh.parent.name}`.match(/Head|Body|Legs|Pants|Feet|Backpack/)?.[0].replace('Pants', 'Legs'); const what = ALWAYS[mesh.material.name] || roles[`${piece} ${mesh.material.name}`]; assert(what, `${name}: what is ${piece} ${mesh.material.name}?`);
    if (!kinds.includes(what)) kinds.push(what); assert.deepEqual(mesh.skeleton.bones.map((b) => b.name), names);
    const g = mesh.geometry; const index = g.index.array; const v = new THREE.Vector3(); const to = [];
    for (let i = 0; i < g.attributes.position.count; i++) {
      v.fromBufferAttribute(g.attributes.position, i); mesh.applyBoneTransform(i, v); v.applyMatrix4(mesh.matrixWorld);
      const w = [0, 1, 2, 3].map((k) => [g.attributes.skinIndex.getComponent(i, k), Math.round(g.attributes.skinWeight.getComponent(i, k) * 255)]).sort((a, b) => b[1] - a[1]); w[0][1] += 255 - w.reduce((n, x) => n + x[1], 0);
      const key = [what, ...v.toArray().map((n) => Math.round(n * 2000)), ...w.flat()].join();
      if (!seen.has(key)) { seen.set(key, at.length); at.push(v.toArray()); joints.push(...w.map((x) => x[0])); weights.push(...w.map((x) => x[1])); role.push(kinds.indexOf(what)); }
      to.push(seen.get(key));
    }
    for (let i = 0; i < index.length; i += 3) { const f = [to[index[i]], to[index[i + 1]], to[index[i + 2]]]; if (new Set(f).size === 3) faces.push(f); }
  }
  // The farmer's gloves are cut from the same cloth as the shirt, and have to be told apart by the bones they hang on.
  if (name === 'farmer') { kinds.push('strap'); role.forEach((r, i) => { if (kinds[r] === 'top' && /Wrist|Index|Middle|Ring|Pinky|Thumb/.test(names[joints[i * 4]])) role[i] = kinds.length - 1; }); }
  const owner = at.map((_, i) => i); const find = (i) => { while (owner[i] !== i) i = owner[i] = owner[owner[i]]; return i; };
  const spots = new Map(); at.forEach((p, i) => { const key = p.map((n) => Math.round(n * 2000)).join(); if (spots.has(key)) owner[find(i)] = find(spots.get(key)); else spots.set(key, i); });
  for (const [a, b, c] of faces) { owner[find(a)] = find(b); owner[find(b)] = find(c); }
  // Eyebrows are the loose bits just over the eyes. On some heads they share a material with the eyes or the hair, and on others sideburns pass for eyebrows.
  if (!kinds.includes('hair')) kinds.push('hair'); if (!kinds.includes('brow')) kinds.push('brow');
  const eyeAt = [0, 1, 2].map((k) => { const l = at.filter((_, i) => kinds[role[i]] === 'eye').map((p) => p[k]); return k === 1 ? Math.min(...l) : Math.max(...l); });
  const bits = new Map(); at.forEach((p, i) => { if (['eye', 'hair', 'brow'].includes(kinds[role[i]])) { const k = `${find(i)} ${role[i]}`; if (!bits.has(k)) bits.set(k, []); bits.get(k).push(i); } });
  for (const list of bits.values()) {
    const middle = [0, 1, 2].map((k) => list.reduce((n, i) => n + at[i][k], 0) / list.length); const tall = Math.max(...list.map((i) => at[i][1])) - Math.min(...list.map((i) => at[i][1])); const was = kinds[role[list[0]]];
    const over = middle[2] > eyeAt[2] - 0.035 && middle[1] > eyeAt[1] + 0.022 && middle[1] < eyeAt[1] + 0.06 && tall < 0.03 && Math.abs(middle[0]) > 0.01;
    const now = over ? 'brow' : was === 'brow' ? 'hair' : was; for (const i of list) role[i] = kinds.indexOf(now);
  }
  assert(role.some((r) => kinds[r] === 'brow') && role.some((r) => kinds[r] === 'eye'), `${name} has lost their eyebrows or eyes`);
  // Where a mouth goes: on the skin, a third of the way from the chin to the eyes.
  const ys = (what) => at.filter((_, i) => kinds[role[i]] === what).map((p) => p[1]); const headAt = bones[names.indexOf('Head')].getWorldPosition(new THREE.Vector3());
  const eyes = ys('eye').reduce((a, b) => a + b, 0) / ys('eye').length; const front = at.filter((p, i) => ['skin', 'chin'].includes(kinds[role[i]]) && Math.abs(p[0]) < 0.05 && p[1] > headAt.y - 0.04 && p[1] < eyes); const nose = Math.max(...front.map((p) => p[2])); const chin = Math.min(...front.filter((p) => p[2] > nose - 0.085).map((p) => p[1]));
  const y = chin + (eyes - chin) * 0.34; const skin = new THREE.BufferGeometry(); skin.setAttribute('position', new THREE.BufferAttribute(new Float32Array(at.flat()), 3)); skin.setIndex(faces.filter((f) => kinds[role[f[0]]] === 'skin' || kinds[role[f[0]]] === 'chin').flat());
  const hit = new THREE.Raycaster(new THREE.Vector3(0, y, 3), new THREE.Vector3(0, 0, -1)).intersectObject(new THREE.Mesh(skin, new THREE.MeshBasicMaterial({ side: THREE.DoubleSide })))[0]; assert(hit, `${name} has no face`);

  const low = [0, 1, 2].map((k) => Math.min(...at.map((p) => p[k]))); const wide = Math.max(...[0, 1, 2].map((k) => Math.max(...at.map((p) => p[k])) - low[k]));
  faces.sort((a, b) => role[a[0]] - role[b[0]]);
  pack.bodies[name] = { rig, kinds, low: low.map(round), wide: round(wide), mouth: [0, round(y), round(hit.point.z)], eyes: round(eyes), at: put(Uint16Array.from(at.flatMap((p) => p.map((n, k) => ((n - low[k]) / wide) * 65535)))), joints: put(Uint8Array.from(joints)), weights: put(Uint8Array.from(weights)), role: put(Uint8Array.from(role)), faces: put(Uint16Array.from(faces.flat())) };

  // One skeleton will do for each sort of body. Its bones are written with whatever stands between them and the ground.
  const chain = []; const add = (o) => { if (o === root || chain.includes(o)) return; if (o.parent) add(o.parent); chain.push(o); }; bones.forEach(add);
  const rest = chain.map((o) => ({ name: o.name, up: chain.indexOf(o.parent), p: o.position.toArray().map(round), q: o.quaternion.toArray().map(round), s: o.scale.toArray().map(round) }));
  const mixer = new THREE.AnimationMixer(root); const moves = {};
  const known = pack.rigs[rig];
  if (!known) for (const [id, clipName] of Object.entries(CLIPS)) {
    const clip = gltf.animations.find((a) => a.name.endsWith(`|${clipName}`)); assert(clip, `${file} cannot ${clipName}`); mixer.stopAllAction(); mixer.clipAction(clip).play(); const steps = Math.round(clip.duration * RATE); const turns = []; const hips = []; const foot = [];
    const movers = clip.tracks.filter((t) => t.name.endsWith('.position')).map((t) => t.name.split('.')[0]).filter((n) => { const { p } = rest.find((r) => r.name === n); return clip.tracks.find((x) => x.name === `${n}.position`).values.some((x, i) => Math.abs(x - p[i % 3]) > 2e-5); }); // bones that leave their place
    for (let i = 0; i <= steps; i++) { mixer.setTime(((i % steps) / steps) * clip.duration); root.updateMatrixWorld(true); for (const b of bones) turns.push(...b.quaternion.toArray().map((n) => Math.round(n * 32767))); for (const m of movers) hips.push(...root.getObjectByName(m).position.toArray()); foot.push(root.getObjectByName('FootL').getWorldPosition(new THREE.Vector3()).z); }
    moves[id] = { long: round(clip.duration), steps: steps + 1, turns: put(Int16Array.from(turns)), movers, places: put(Float32Array.from(hips)) };
    if (id === 'walk') moves[id].speed = round((2 * (Math.max(...foot) - Math.min(...foot))) / clip.duration); // metres a second, at which the feet do not slide
  }
  if (known) assert.deepEqual(known.rest.map((x) => x.name), rest.map((x) => x.name)); 
  if (known) { const off = Math.max(...rest.flatMap((r, i) => r.p.map((n, k) => Math.abs(n - known.rest[i].p[k])))); console.log(`${name} shares skeleton ${rig}, furthest bone off by ${off}`); assert(off < 0.002, 'these two do not share a skeleton'); } else pack.rigs[rig] = { bones: names, rest, moves };
  console.log(name, { brows: role.filter((r) => kinds[r] === 'brow').length, eyeCorners: role.filter((r) => kinds[r] === 'eye').length, corners: at.length, faces: faces.length, kinds: kinds.join(' '), mouth: pack.bodies[name].mouth, chin: round(chin), eyes: round(eyes) });
}
const data = Buffer.concat(bytes);
writeFileSync(new URL('../src/bodies.js', import.meta.url), `// Made by tools/bodies.mjs. Do not edit. The people are by Quaternius (https://quaternius.com), who gave them away under CC0.\nexport const PLAN = ${JSON.stringify(pack)};\nexport const DATA = '${data.toString('base64')}';\n`);
console.log(`src/bodies.js: ${Math.round(data.length / 1024)} KB of shapes and movement`);
