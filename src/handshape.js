// The player's hand: a skin modelled in Blender (tools/hand.py) that follows a skeleton of 17 bones, and the poses it can take.
// The hand points away from the player (-z), with the palm down (-y) and the thumb on the left (-x).
import * as THREE from 'three';
import { unzlibSync } from 'three/examples/jsm/libs/fflate.module.js';
import { MM, BIND, skeleton, bend, flat } from './handbones.js';
import { SKIN, NAILS } from './handskin.js';

function unpack([count, data]) {
  const bytes = unzlibSync(Uint8Array.from(atob(data), (c) => c.charCodeAt(0))).slice().buffer; const view = new DataView(bytes); const g = new THREE.BufferGeometry(); const list = (n, Kind = Float32Array) => new Kind(count * n);
  const spots = list(3); const ways = list(3); const paint = list(3); const index = list(4, Uint16Array); const weight = list(4); const color = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const at = i * 20; for (let k = 0; k < 3; k++) { spots[i * 3 + k] = (view.getInt16(at + k * 2, true) / 100) * MM; ways[i * 3 + k] = view.getInt8(at + 6 + k) / 127; }
    color.setRGB(...[9, 10, 11].map((k) => view.getUint8(at + k) / 255)).toArray(paint, i * 3); for (let k = 0; k < 4; k++) { index[i * 4 + k] = view.getUint8(at + 12 + k); weight[i * 4 + k] = view.getUint8(at + 16 + k) / 255; }
  }
  for (const [key, l, n] of [['position', spots, 3], ['normal', ways, 3], ['color', paint, 3], ['skinIndex', index, 4], ['skinWeight', weight, 4]]) g.setAttribute(key, new THREE.BufferAttribute(l, n));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes, count * 20), 1)); return g;
}
let shapes = null;
export const handGeometry = () => (shapes ??= [unpack(SKIN), unpack(NAILS)]);

// `left` mirrors the whole hand. Every joint eases towards the pose asked for. Whatever is held hangs from the palm.
export function createHand(material, nail, left, start) {
  const bones = skeleton(); bend(bones, flat(BIND)); const group = new THREE.Group(); group.add(bones[0]); group.updateMatrixWorld(true); const bound = new THREE.Skeleton(bones);
  for (const [i, m] of [material, nail].entries()) { const mesh = new THREE.SkinnedMesh(handGeometry()[i], m); mesh.frustumCulled = false; group.add(mesh); mesh.bind(bound, new THREE.Matrix4()); }
  if (left) group.scale.x = -1;
  const now = flat(start); let goal = [...now]; bend(bones, now);
  return {
    group, bones, palm: bones[1], now,
    pose(p) { goal = flat(p); },
    snap() { goal.forEach((v, i) => { now[i] = v; }); bend(bones, now); },
    update(dt, sway = 0) { const k = 1 - Math.exp(-dt * 13); for (let i = 0; i < now.length; i++) now[i] += (goal[i] + (i < 16 && i % 4 ? sway * (i % 4 === 1 ? 0.8 : 1.6) : 0) - now[i]) * k; bend(bones, now); },
  };
}
