// The things that were modelled in Blender: see models/shop.blend and tools/things.py. Everything else in the shop is drawn in code.
import * as THREE from 'three';
import { THINGS, UNIT, FINE, DATA } from './things.js';
import { mat } from './models.js';

const bytes = Uint8Array.from(atob(DATA), (c) => c.charCodeAt(0)).buffer; // each corner has its place, direction and colour, and with a surface also its spot on that
const color = new THREE.Color(); const made = {};
function build(name) {
  return THINGS[name].map(([roughness, metalness, at, count, faces, many, tex, tone, bump]) => {
    const STEP = tex ? 16 : 12; const view = new DataView(bytes, at, count * STEP); const spots = new Float32Array(count * 3); const ways = new Int8Array(count * 3); const paint = new Float32Array(count * 3); const uv = new Float32Array(tex ? count * 2 : 0);
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < 3; k++) { spots[i * 3 + k] = view.getInt16(i * STEP + k * 2, true) / UNIT; ways[i * 3 + k] = view.getInt8(i * STEP + 6 + k); }
      color.setRGB(view.getUint8(i * STEP + 9) / 255, view.getUint8(i * STEP + 10) / 255, view.getUint8(i * STEP + 11) / 255, THREE.SRGBColorSpace).toArray(paint, i * 3);
      if (tex) for (let k = 0; k < 2; k++) uv[i * 2 + k] = view.getInt16(i * STEP + 12 + k * 2, true) / FINE;
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(spots, 3)); g.setAttribute('normal', new THREE.BufferAttribute(ways, 3, true)); g.setAttribute('color', new THREE.BufferAttribute(paint, 3)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes, faces, many), 1)); g.userData.shared = true;
    if (tex) g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    return [g, tex ? mat(0xffffff, { tex, tone, bump, rough: roughness, metal: metalness, vertexColors: true }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness, metalness })];
  });
}
// One of them, standing on its feet and facing you.
export function crafted(name) {
  const whole = new THREE.Group(); whole.name = 'keep';
  for (const [g, m] of (made[name] ??= build(name))) { const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; whole.add(mesh); }
  return whole;
}
