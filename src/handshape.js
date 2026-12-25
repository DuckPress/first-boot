// Sculpts a right hand. Round-ended rods are blended into one smooth skin, which then follows a skeleton of 16 bones.
// The hand points away from the player (-z), with the palm down (-y) and the thumb on the left (-x).
import * as THREE from 'three';
import { saving } from './saving.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const mix = (a, b, k) => a + (b - a) * k;
// Where each finger starts, how long its three bones are, and how thick it is from base to tip.
const FINGERS = [
  { at: V(-0.185, 0, -0.3), long: [0.275, 0.175, 0.13], thick: [0.053, 0.046, 0.043, 0.034], turn: 0.09 },
  { at: V(-0.063, 0.012, -0.33), long: [0.305, 0.2, 0.14], thick: [0.055, 0.047, 0.044, 0.035], turn: 0.02 },
  { at: V(0.06, 0.004, -0.315), long: [0.285, 0.185, 0.135], thick: [0.052, 0.045, 0.042, 0.033], turn: -0.05 },
  { at: V(0.17, -0.014, -0.265), long: [0.22, 0.135, 0.115], thick: [0.046, 0.039, 0.036, 0.029], turn: -0.14 },
  { at: V(-0.15, -0.045, 0.06), long: [0.2, 0.18, 0.14], thick: [0.074, 0.057, 0.052, 0.037], turn: 0.72 }, // thumb
];

// Every bone's resting place, as { parent, position, turn }. Bone 0 is the palm.
const BONES = [{ parent: -1, at: V(0, 0, 0), turn: 0 }];
for (const f of FINGERS) f.long.forEach((_, n) => BONES.push({ parent: n ? BONES.length - 1 : 0, at: n ? V(0, 0, -f.long[n - 1]) : f.at, turn: n ? 0 : f.turn }));
function rest() {
  const bones = BONES.map(() => new THREE.Bone());
  BONES.forEach(({ parent, at, turn }, i) => { bones[i].position.copy(at); bones[i].rotation.set(0, turn, 0, 'YXZ'); if (parent >= 0) bones[parent].add(bones[i]); });
  bones[0].updateMatrixWorld(true);
  return bones;
}

// Rods as [ax, ay, az, bx, by, bz, radius a, radius b, bone].
function rods() {
  const bones = rest(); const palm = []; const chains = [];
  const rod = (a, b, ra, rb, bone) => [a.x, a.y, a.z, b.x, b.y, b.z, ra, rb, bone];
  FINGERS.forEach((f, i) => {
    const joint = [0, 1, 2].map((n) => bones[1 + i * 3 + n].getWorldPosition(V()));
    const tip = bones[3 + i * 3].localToWorld(V(0, 0, -f.long[2] + f.thick[3]));
    chains.push([...joint, tip].slice(0, 3).map((p, n) => rod(p, [...joint, tip][n + 1], f.thick[n], f.thick[n + 1], 1 + i * 3 + n)));
    if (i < 4) palm.push(rod(V(f.at.x * 0.55, 0, 0.24), V(f.at.x, f.at.y - 0.012, f.at.z), 0.088, f.thick[0] + 0.014, 0));
  });
  palm.push(rod(V(-0.05, -0.05, 0.22), V(-0.15, -0.05, 0.05), 0.1, 0.09, 0), rod(V(0.1, -0.05, 0.2), V(0.15, -0.045, -0.12), 0.085, 0.07, 0)); // the pads of the palm
  for (const s of [-1, 1]) palm.push(rod(V(s * 0.052, 0.005, 0.24), V(s * 0.055, 0.005, 0.5), 0.086, 0.09, 0), rod(V(s * 0.055, 0.005, 0.5), V(s * 0.085, 0.005, 1.5), 0.09, 0.155, 0)); // wrist and forearm
  return { palm, chains };
}
const blend = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - (h * h * k) / 4; };
function toRod(r, x, y, z) {
  const bx = r[3] - r[0]; const by = r[4] - r[1]; const bz = r[5] - r[2]; const px = x - r[0]; const py = y - r[1]; const pz = z - r[2];
  const t = Math.min(1, Math.max(0, (px * bx + py * by + pz * bz) / (bx * bx + by * by + bz * bz)));
  return Math.hypot(px - bx * t, py - by * t, pz - bz * t) - mix(r[6], r[7], t);
}

// The skin of anything given by its distance, as a grid of cells joined where they cross it.
function skinOf(far, lo, hi, cell) {
  const n = [0, 1, 2].map((a) => Math.ceil((hi[a] - lo[a]) / cell) + 1);
  const at = (i, j, k) => i + n[0] * (j + n[1] * k);
  const d = new Float32Array(n[0] * n[1] * n[2]);
  for (let k = 0; k < n[2]; k++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) d[at(i, j, k)] = far(lo[0] + i * cell, lo[1] + j * cell, lo[2] + k * cell);
  const id = new Int32Array(d.length).fill(-1); const points = []; const faces = [];
  for (let k = 0; k < n[2] - 1; k++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    let sx = 0; let sy = 0; let sz = 0; let count = 0;
    for (let a = 0; a < 3; a++) for (let u = 0; u < 2; u++) for (let v = 0; v < 2; v++) {
      const p = [0, 0, 0]; p[(a + 1) % 3] = u; p[(a + 2) % 3] = v; const q = [...p]; q[a] = 1;
      const da = d[at(i + p[0], j + p[1], k + p[2])]; const db = d[at(i + q[0], j + q[1], k + q[2])];
      if (da < 0 === db < 0) continue;
      p[a] = da / (da - db); sx += p[0]; sy += p[1]; sz += p[2]; count++;
    }
    if (count) { id[at(i, j, k)] = points.length; points.push([lo[0] + (i + sx / count) * cell, lo[1] + (j + sy / count) * cell, lo[2] + (k + sz / count) * cell]); }
  }
  for (let k = 1; k < n[2] - 1; k++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) {
    const here = d[at(i, j, k)] < 0;
    const quad = (there, a, b, c, e) => { if (here === there < 0) return; if (here) faces.push(a, b, c, a, c, e); else faces.push(a, c, b, a, e, c); };
    quad(d[at(i + 1, j, k)], id[at(i, j - 1, k - 1)], id[at(i, j, k - 1)], id[at(i, j, k)], id[at(i, j - 1, k)]);
    quad(d[at(i, j + 1, k)], id[at(i - 1, j, k - 1)], id[at(i - 1, j, k)], id[at(i, j, k)], id[at(i, j, k - 1)]);
    quad(d[at(i, j, k + 1)], id[at(i - 1, j - 1, k)], id[at(i, j - 1, k)], id[at(i, j, k)], id[at(i - 1, j, k)]);
  }
  return { points, faces };
}

export function handGeometry(cell = 0.02) {
  const { palm, chains } = rods();
  const palmFar = (x, y, z) => { let d = 9; for (const r of palm) d = blend(d, toRod(r, x, y, z), 0.09); return d; };
  const chainFar = (c, x, y, z) => { let d = 9; for (const r of c) d = blend(d, toRod(r, x, y, z), 0.02); return d; };
  // Fingers melt into the palm but not into each other.
  const far = (x, y, z) => { const p = palmFar(x, y, z); let d = p; if (z < 0.35) for (const [i, c] of chains.entries()) d = Math.min(d, blend(p, chainFar(c, x, y, z), i === 4 ? 0.08 : 0.045)); return d; };
  const { points, faces } = skinOf(far, [-0.64, -0.24, -1.06], [0.32, 0.2, 1.42], cell);
  const count = points.length; const position = new Float32Array(count * 3); const normal = new Float32Array(count * 3); const color = new Float32Array(count * 3);
  const skinIndex = new Uint16Array(count * 4); const skinWeight = new Float32Array(count * 4); const e = 0.004;
  points.forEach(([x, y, z], v) => {
    const g = V(far(x + e, y, z) - far(x - e, y, z), far(x, y + e, z) - far(x, y - e, z), far(x, y, z + e) - far(x, y, z - e)).normalize();
    position.set([x, y, z], v * 3); normal.set([g.x, g.y, g.z], v * 3);
    // Each point follows the palm and the nearest finger, whichever bones are close.
    const dp = Math.max(0, palmFar(x, y, z)); let best = 0; let near = 9;
    chains.forEach((c, i) => { const d = chainFar(c, x, y, z); if (d < near) { near = d; best = i; } });
    const w = [1 / (dp + 0.012) ** 3, ...chains[best].map((r) => 1 / (Math.max(0, toRod(r, x, y, z)) + 0.012) ** 3)];
    if (z > 0.2) w.fill(0, 1);
    const sum = w.reduce((a, b) => a + b, 0);
    skinIndex.set([0, 1 + best * 3, 2 + best * 3, 3 + best * 3], v * 4); skinWeight.set(w.map((n) => n / sum), v * 4);
    // Skin is darker where fingers meet, and pinker at the knuckles and tips.
    const open = Math.min(1, Math.max(0, far(x + g.x * 0.045, y + g.y * 0.045, z + g.z * 0.045) / 0.045));
    let pink = 0;
    chains[best].forEach((r, n) => { const k = Math.exp(-(((x - r[0]) ** 2 + (z - r[2]) ** 2) / 0.0016)); pink = Math.max(pink, k * (y > 0 ? 0.8 : 0.25) * (n ? 1 : 0.8)); });
    const [, , , tx, , tz] = chains[best][2]; pink = Math.max(pink, Math.exp(-(((x - tx) ** 2 + (z - tz) ** 2) / 0.004)) * 0.9);
    const shade = mix(0.42, 1, open);
    color.set([shade, shade * mix(1, 0.84, pink), shade * mix(1, 0.8, pink)], v * 3);
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(position, 3)); geometry.setAttribute('normal', new THREE.BufferAttribute(normal, 3)); geometry.setAttribute('color', new THREE.BufferAttribute(color, 3));
  geometry.setAttribute('skinIndex', new THREE.BufferAttribute(skinIndex, 4)); geometry.setAttribute('skinWeight', new THREE.BufferAttribute(skinWeight, 4));
  geometry.setIndex(faces);
  return geometry;
}

// How far each finger bends at its three joints, from first finger to little finger, and then the thumb as [bend, reach across, tip].
export const POSES = {
  relaxed: { fingers: [[0.18, 0.32, 0.2], [0.26, 0.38, 0.24], [0.34, 0.44, 0.28], [0.42, 0.5, 0.3]], thumb: [0.12, 0.05, 0.25] },
  open: { fingers: [[-0.06, 0.12, 0.08], [-0.02, 0.12, 0.08], [0.02, 0.14, 0.08], [0.06, 0.18, 0.1]], thumb: [-0.1, -0.2, 0.05] },
  grab: { fingers: [[0.62, 0.75, 0.4], [0.68, 0.8, 0.42], [0.74, 0.85, 0.45], [0.8, 0.9, 0.5]], thumb: [0.55, 0.3, 0.45] },
  grip: { fingers: [[0.85, 1.15, 0.55], [1.12, 1.35, 0.75], [1.2, 1.42, 0.8], [1.28, 1.45, 0.85]], thumb: [0.62, 0.5, 0.6] },
  pinch: { fingers: [[0.6, 0.82, 0.35], [0.66, 0.9, 0.42], [1.05, 1.25, 0.7], [1.15, 1.35, 0.8]], thumb: [0.42, 0.42, 0.3] },
  hold: { fingers: [[0.34, 0.5, 0.3], [0.38, 0.55, 0.32], [0.42, 0.58, 0.34], [0.48, 0.6, 0.36]], thumb: [0.2, -0.12, 0.3] },
};

let geometry = null;
// `left` mirrors the whole hand. The bend of every joint eases towards the pose asked for.
export function createHand(material, nail, left) {
  geometry ??= handGeometry(saving.on ? 0.034 : 0.02);
  const bones = rest(); const mesh = new THREE.SkinnedMesh(geometry, material);
  mesh.frustumCulled = false; mesh.add(bones[0]); mesh.bind(new THREE.Skeleton(bones));
  FINGERS.forEach((f, i) => {
    const n = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), nail); const r = f.thick[3];
    n.scale.set(r * 0.72, r * 0.24, r * 1.05); n.position.set(0, r * 0.93, -f.long[2] + r * 0.95); n.rotation.x = -0.16; bones[3 + i * 3].add(n);
  });
  const group = new THREE.Group(); group.add(mesh); if (left) group.scale.x = -1;
  const now = POSES.relaxed.fingers.flat().concat(POSES.relaxed.thumb); let goal = [...now];
  const bend = () => {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) bones[1 + i * 3 + j].rotation.x = -now[i * 3 + j];
    bones[13].rotation.set(-now[12] * 0.7, FINGERS[4].turn - now[13], 0, 'YXZ'); bones[14].rotation.set(-now[12] * 0.5, -now[14] * 0.45, 0, 'YXZ'); bones[15].rotation.set(-now[14] * 0.5, -now[14] * 0.55, 0, 'YXZ');
  };
  bend();
  return {
    group, mesh,
    pose(name) { goal = POSES[name].fingers.flat().concat(POSES[name].thumb); },
    update(dt, sway = 0) { const k = 1 - Math.exp(-dt * 13); for (let i = 0; i < now.length; i++) now[i] += (goal[i] + sway * (i % 3 ? 0.03 : 0.015) - now[i]) * k; bend(); },
  };
}
