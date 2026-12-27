// The things that were modelled in Blender: see models/ and tools/things.py. Everything else in the shop is drawn in code.
import * as THREE from 'three';
import { THINGS, UNIT, FINE, DATA } from './things.js';
import * as CASES from './casings.js';
import * as PIECES from './components.js';
import { unzlibSync } from 'three/examples/jsm/libs/fflate.module.js';
import { mat, finish } from './models.js';

const unpack = (data) => unzlibSync(Uint8Array.from(atob(data), (c) => c.charCodeAt(0))).slice().buffer;
const packs = [[THINGS, DATA], [CASES.THINGS, CASES.DATA], [PIECES.THINGS, PIECES.DATA]]; const open = new Map(); // each is unpacked when it is first needed
export const isCrafted = (name) => packs.some(([list]) => name in list);
const color = new THREE.Color(); const under = new THREE.Color(); const made = {};
// A piece that comes back `n` times, each one step further and turned a little more. `mirror` turns it inside out along z.
function repeat(g, [n, x, y, z, turn] = [1, 0, 0, 0, 0], mirror) {
  if (n === 1 && !mirror) return g;
  const { position, normal, uv, color: paint } = g.attributes; const many = position.count; const index = g.index.array; const out = new THREE.BufferGeometry(); const m = new THREE.Matrix4(); const flip = mirror ? -1 : 1;
  const spots = new Float32Array(many * n * 3); const ways = new Float32Array(many * n * 3); const faces = new Uint32Array(index.length * n); const v = new THREE.Vector3();
  for (let k = 0; k < n; k++) {
    m.makeRotationZ(turn * k).setPosition(x * k, y * k, z * k);
    for (let i = 0; i < many; i++) { v.fromBufferAttribute(position, i); v.z *= flip; v.applyMatrix4(m).toArray(spots, (k * many + i) * 3); v.fromBufferAttribute(normal, i); v.z *= flip; v.transformDirection(m).toArray(ways, (k * many + i) * 3); }
    for (let i = 0; i < index.length; i += 3) for (let c = 0; c < 3; c++) faces[k * index.length + i + c] = k * many + index[i + (mirror ? 2 - c : c)];
  }
  const same = ({ array, itemSize }) => { const all = new Float32Array(array.length * n); for (let k = 0; k < n; k++) all.set(array, k * array.length); return new THREE.BufferAttribute(all, itemSize); };
  out.setAttribute('position', new THREE.BufferAttribute(spots, 3)); out.setAttribute('normal', new THREE.BufferAttribute(ways, 3)); out.setAttribute('uv', same(uv)); out.setAttribute('color', same(paint)); out.setIndex(new THREE.BufferAttribute(faces, 1));
  return out;
}
// The shapes of a thing, one for each finish. Each corner has its place, direction and colour, and with a surface also its spot on that.
export function shapes(name, coat, { skin, mirror } = {}) {
  const [list, data] = packs.find(([l]) => name in l); if (!open.has(list)) open.set(list, unpack(data)); const bytes = open.get(list);
  return list[name].map(([rough, metal, at, count, faces, many, tex, tone, bump, times]) => {
    const drawn = tex && tex !== 'paint' && tex !== 'clear'; const step = drawn ? 16 : 12; const view = new DataView(bytes, at, count * step); const spots = new Float32Array(count * 3); const ways = new Float32Array(count * 3); const paint = new Float32Array(count * 3); const uv = new Float32Array(count * 2);
    under.set(tex === 'paint' ? coat : 0xffffff);
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < 3; k++) { spots[i * 3 + k] = view.getInt16(i * step + k * 2, true) / UNIT; ways[i * 3 + k] = view.getInt8(i * step + 6 + k) / 127; }
      color.setRGB(view.getUint8(i * step + 9) / 255, view.getUint8(i * step + 10) / 255, view.getUint8(i * step + 11) / 255, THREE.SRGBColorSpace).multiply(under).toArray(paint, i * 3);
      if (drawn) for (let k = 0; k < 2; k++) uv[i * 2 + k] = view.getInt16(i * step + 12 + k * 2, true) / FINE;
    }
    const g = new THREE.BufferGeometry(); for (const [key, list, n] of [['position', spots, 3], ['normal', ways, 3], ['uv', uv, 2], ['color', paint, 3]]) g.setAttribute(key, new THREE.BufferAttribute(list, n)); g.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes, faces, many), 1));
    return [repeat(g, times, mirror), tex === 'clear' ? { rough, metal, transparent: true, opacity: bump } : tex === 'skin' ? { rough, metal, ...skin } : drawn ? { tex, tone, bump, rough, metal } : { rough, metal }];
  });
}
// The pieces of a PC part. They melt together with whatever is drawn in code round them: see bake() in models.js. Glass stays as it is.
// `skin` is the surface of a piece that leaves that to the game.
export const piece = (g, shape, look) => { const m = finish(new THREE.Mesh(shape, mat(0xffffff, look)), 0xffffff, look); if (look.transparent) { m.material.vertexColors = true; m.castShadow = false; } else m.userData.baked = m.userData.finish; g.add(m); return m; };
export const pieces = (g, name, coat, more) => shapes(name, coat, more).map(([shape, look]) => piece(g, shape, look));
// One of them, standing on its feet and facing you.
export function crafted(name) {
  const whole = new THREE.Group(); whole.name = 'keep';
  for (const [g, m] of (made[name] ??= shapes(name).map(([g, look]) => { g.userData.shared = true; return [g, look.tex ? mat(0xffffff, { ...look, vertexColors: true }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: look.rough, metalness: look.metal })]; }))) { const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; whole.add(mesh); }
  return whole;
}
