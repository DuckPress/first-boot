// One customer: a body from bodies.js, dressed in colours of their own, with a face and arms that can be told what to do.
import * as THREE from 'three';
import { PLAN, DATA } from './bodies.js';
import { mat, box } from './models.js';
import { dice } from './people.js';

const pick = (list, n) => list[Math.floor(n * list.length) % list.length];
export const SKINS = [0xf0c8a6, 0xe0ac82, 0xc98d63, 0xa56c45, 0x7d4c30, 0x55331f];
const HAIR = [0x1c1714, 0x2e2018, 0x5a3a22, 0x8c5a2e, 0xc79a55, 0x8f8f8d, 0x9c3b22];
const TOPS = [0x3f6f8f, 0xb5563c, 0x4f7a52, 0xd0a23c, 0x7a5a8c, 0xc9c4b6, 0x2f3b45, 0xa83f56, 0x5d8f8a];
const SUITS = [0x2b3440, 0x3a3f45, 0x4b3a2c, 0x3b4a3f, 0x57504a];
const LEGS = [0x2b3440, 0x3c4a5c, 0x4a4238, 0x24272a, 0x6a6458];
const VIVID = [0xb0268f, 0xc02a30, 0x3f9a4a, 0x2f6fd0, 0xe07a2a];
const HELMETS = [0xe9b824, 0xf0ede4, 0x2f6fb0, 0xd9601f]; const PACKS = [0x5c5a35, 0x7a3b2e, 0x2f4a5a];
const SHOES = [0x2a2522, 0x8a3b30, 0x3f5568, 0x4b3a2c];
// Regulars are characters, so each has a look of their own: body, skin, hair, top, what they wear on their head, and how broad they are.
const KNOWN = {
  'Mrs Okafor': ['dress', 4, 0x2e2018, 0x7a3f7a, 'scarf glasses', 1.06], 'Big Dave': ['tee', 0, 0x9c3b22, 0xa82f2f, '', 1.14], 'Professor Lindqvist': ['suit', 0, 0x8f8f8d, 0x4a5a3c, 'glasses', 0.96],
  Pixelpanda: ['tee', 1, 0xd86fa8, 0x2c2f36, '', 0.94], 'Mr Tan': ['tee', 1, 0x1c1714, 0xc9c4b6, 'glasses', 0.97], 'Aunt Marisol': ['dress', 2, 0x2e2018, 0xd0603c, '', 1.05],
  Vesper: ['suit', 0, 0x111013, 0x1d1a22, '', 0.92], 'Coach Bruno': ['tee', 3, 0x1c1714, 0x2f7a4a, 'beanie', 1.1], 'R.': ['suit', 0, 0xd9d7d0, 0x5b4a3a, 'glasses', 0.97],
};
const TALL = 4.68; // the shop's measure for a metre of person

let bytes = null;
function part(Kind, [at, count]) {
  bytes ??= Uint8Array.from(atob(DATA), (c) => c.charCodeAt(0)).buffer;
  return new Kind(bytes, at, count);
}
// Everybody shares one material. The colours are kept in the corners of the shape.
let cloth = null;
const fabric = () => { if (!cloth) { cloth = mat(0xffffff, { rough: 0.86 }); cloth.vertexColors = true; cloth.userData.shared = true; } return cloth; };

export function createPerson(name) {
  const roll = dice(name); const known = KNOWN[name]; const kind = known?.[0] ?? pick(Object.keys(PLAN.bodies), roll()); const plan = PLAN.bodies[kind]; const rig = PLAN.rigs[plan.rig];
  const wears = known?.[4] ?? (roll() < 0.3 ? 'glasses' : ''); const skin = known ? SKINS[known[1]] : pick(SKINS, roll()); const hair = known?.[2] ?? pick(/punk|rocker/.test(kind) ? VIVID : HAIR, roll());
  const more = dice(`${name} `); const darker = (color, k) => new THREE.Color(color).multiplyScalar(k).getHex();
  const colours = { skin, chin: darker(skin, 0.8), hair, brow: hair, eye: 0x1d1612, top: known?.[3] ?? pick(kind === 'suit' ? SUITS : TOPS, roll()), legs: pick(LEGS, roll()), shoe: kind === 'suit' ? 0x201b18 : pick(SHOES, roll()), sole: 0xe4e0d6, shirt: 0xeeeae0, tie: pick(TOPS, roll()), trim: 0xd9b04a, shorts: pick(TOPS, more()), helmet: pick(HELMETS, more()), pack: pick(PACKS, more()), hat: 0xcdb98a, band: 0x8a3b30, safety: 0xe8782a, stripe: 0xf2dc55, roll: 0xb98a45, strap: 0x5a4430, dark: 0x24211f };
  Object.assign(colours, { patch: darker(colours.legs, 0.7), under: darker(colours.top, 0.65), shaved: darker(hair, 0.5) });
  const size = 0.96 + roll() * 0.08; const wide = known?.[5] ?? 0.95 + roll() * 0.12;
  const g = new THREE.Group(); const body = new THREE.Group(); body.scale.set(wide, 1, (1 + wide) / 2).multiplyScalar(TALL * size);

  const v0 = new THREE.Vector3();
  // The bones, standing as they were when the shape was made round them.
  const bone = {}; const all = rig.rest.map((r) => { const b = new THREE.Bone(); b.name = r.name; b.position.fromArray(r.p); b.quaternion.fromArray(r.q); b.scale.fromArray(r.s); bone[r.name] = b; return b; });
  const still = new THREE.Group(); all.forEach((b, i) => (rig.rest[i].up < 0 ? still : all[rig.rest[i].up]).add(b)); still.updateMatrixWorld(true);
  const bones = rig.bones.map((n) => bone[n]); const skeleton = new THREE.Skeleton(bones);
  // Whatever sits on the face is placed in metres from the ground, and goes along with the head.
  const face = new THREE.Group(); still.add(face); bone.Head.attach(face); body.add(...still.children);

  const at = Float32Array.from(part(Uint16Array, plan.at), (n, i) => plan.low[i % 3] + (n / 65535) * plan.wide); const role = part(Uint8Array, plan.role); const faces = part(Uint16Array, plan.faces);
  const covered = /scarf|beanie/.test(wears) ? 'hair' : ''; const is = (i, what) => plan.kinds[role[i]] === what;
  const shape = new THREE.BufferGeometry(); const paint = new Float32Array(at.length); const c = new THREE.Color(); for (const k of plan.kinds) console.assert(colours[k] !== undefined, `No colour for ${k}`); role.forEach((r, i) => c.set(colours[plan.kinds[r]]).toArray(paint, i * 3));
  shape.setAttribute('position', new THREE.BufferAttribute(at, 3)); shape.setAttribute('color', new THREE.BufferAttribute(paint, 3));
  shape.setAttribute('skinIndex', new THREE.BufferAttribute(part(Uint8Array, plan.joints), 4)); shape.setAttribute('skinWeight', new THREE.BufferAttribute(part(Uint8Array, plan.weights), 4, true));
  const only = (test) => { const list = []; for (let i = 0; i < faces.length; i += 3) if (test(faces[i])) list.push(faces[i], faces[i + 1], faces[i + 2]); return list; };
  shape.setIndex(only((i) => !is(i, 'brow') && !is(i, covered))); shape.computeVertexNormals();
  const mesh = new THREE.SkinnedMesh(shape, fabric()); body.add(mesh); mesh.bind(skeleton, new THREE.Matrix4()); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
  mesh.raycast = () => {}; // looking for one corner among thousands that move is slow, so a plain box stands in
  const spot = new THREE.Mesh(new THREE.BoxGeometry(2.6, 8.6, 1.8), new THREE.MeshBasicMaterial({ visible: false })); spot.position.y = 4.3; g.add(body, spot);

  const brows = [1, -1].map((s) => {
    const list = only((i) => is(i, 'brow') && Math.sign(at[i * 3]) === s); const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(list.flatMap((i) => [...at.slice(i * 3, i * 3 + 3)])), 3)); b.computeBoundingBox();
    const middle = b.boundingBox.getCenter(new THREE.Vector3()); b.translate(-middle.x, -middle.y, -middle.z); b.computeVertexNormals(); const m = new THREE.Mesh(b, mat(hair, { rough: 0.95 })); m.position.copy(middle); m.position.z += 0.004; m.userData.y = middle.y; face.add(m); return m;
  });
  // How large the head is over the ears, so that whatever goes on it fits, and where the eyes are.
  const scarfed = wears.includes('scarf'); // under some hair there is no back to the head, so a scarf is measured round the hair
  const skull = new THREE.Box3(); const eyes = new THREE.Box3(); for (let i = 0; i < role.length; i++) { v0.fromArray(at, i * 3); if ((is(i, 'skin') || (scarfed && is(i, 'hair'))) && Math.abs(v0.y - plan.eyes - 0.065) < 0.03) skull.expandByPoint(v0); if (is(i, 'eye') && v0.x > 0) eyes.expandByPoint(v0); }
  const top = Math.max(...Array.from(role, (_, i) => (is(i, 'skin') || (scarfed && is(i, 'hair')) ? at[i * 3 + 1] : 0))); const mid = skull.getCenter(new THREE.Vector3()); const half = skull.getSize(new THREE.Vector3()).multiplyScalar(0.5); const eye = eyes.getCenter(new THREE.Vector3());

  // The mouth is a short arc, bent round the face. Turned over, a smile becomes a frown. A second, dark shape opens when they speak.
  const lips = new THREE.Color(skin).lerp(new THREE.Color(0x5e2019), 0.82).getHex(); const mouth = new THREE.Group(); mouth.position.fromArray(plan.mouth); face.add(mouth); const R = 0.024;
  const arc = new THREE.TorusGeometry(R, 0.004, 6, 18, Math.PI * 0.72); arc.rotateZ(Math.PI * 1.14); { const p = arc.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i), p.getY(i) + R, p.getZ(i) - p.getX(i) ** 2 * 9 + 0.001); arc.computeVertexNormals(); }
  const line = new THREE.Mesh(arc, mat(lips, { rough: 0.7 })); const open = new THREE.Mesh(new THREE.SphereGeometry(0.014, 16, 10), mat(0x3a1513, { rough: 0.8 })); open.scale.set(1, 0.01, 0.22); open.position.y = 0.002; mouth.add(line, open);
  // `smile` goes from -1 to 1, and `wide` says how far it is open.
  function speak(smile, wide) { line.scale.y = Math.abs(smile) < 0.12 ? 0.12 : smile; line.visible = wide < 0.12; open.visible = !line.visible; open.scale.y = Math.max(0.01, wide); }

  const dome = (y, tilt, len, grow, high, color) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 30, 20, 0, Math.PI * 2, 0, len), mat(color, { rough: 0.98, side: THREE.DoubleSide })); m.scale.set(half.x + grow, Math.max(high, top - plan.eyes - y + 0.012), half.z + grow); m.position.set(0, plan.eyes + y, mid.z); m.rotation.x = tilt; m.castShadow = true; face.add(m); };
  if (wears.includes('beanie')) { const color = pick(TOPS, roll()); dome(0.055, -0.16, 1.5, 0.014, 0.12, color); const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.075, 8, 34), mat(color, { rough: 1 })); rim.scale.set(half.x + 0.01, half.z + 0.01, 0.2); rim.rotation.x = Math.PI / 2 - 0.16; rim.position.set(0, plan.eyes + 0.064, mid.z); face.add(rim); }
  if (scarfed) { const color = pick(TOPS, roll()); dome(0.03, -0.86, 2.1, 0.008, 0.12, color); const knot = new THREE.Mesh(new THREE.SphereGeometry(0.042, 16, 12), mat(color, { rough: 0.98 })); knot.scale.set(1.25, 0.9, 0.8); knot.position.set(0, plan.eyes - 0.02, mid.z - half.z * 0.86); knot.castShadow = true; face.add(knot); }
  if (wears.includes('glasses')) {
    const front = eyes.max.z + 0.012; const wire = { rough: 0.3, metal: 0.4 }; const ring = 0.027; const ear = new THREE.Vector3(half.x + (scarfed ? -0.012 : 0.006), plan.eyes + 0.006, mid.z + (scarfed ? 0.035 : -0.01));
    for (const s of [-1, 1]) {
      const r = new THREE.Mesh(new THREE.TorusGeometry(ring, 0.0026, 8, 26), mat(0x23272a, wire)); r.position.set(s * eye.x, eye.y, front); face.add(r);
      const from = new THREE.Vector3(s * (eye.x + ring), eye.y + 0.006, front); const to = ear.clone().setX(s * ear.x); const arm = box(face, 0.0035, 0.005, from.distanceTo(to), 0x23272a, 0, 0, 0, { ...wire, round: 0 }); arm.position.copy(from).lerp(to, 0.5); arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), to.sub(from).normalize());
    }
    box(face, (eye.x - ring) * 2, 0.0035, 0.0035, 0x23272a, 0, eye.y + 0.005, front, { ...wire, round: 0 });
  }

  // ---------- Moving ----------
  const clips = Object.fromEntries(Object.entries(rig.moves).map(([id, m]) => [id, { ...m, turns: part(Int16Array, m.turns), places: part(Float32Array, m.places) }]));
  const rest = Object.fromEntries(rig.rest.map((r) => [r.name, new THREE.Vector3().fromArray(r.p)])); const movers = [...new Set(Object.values(clips).flatMap((m) => m.movers))];
  const q = new THREE.Quaternion(); const q2 = new THREE.Quaternion(); const v = new THREE.Vector3(); const v2 = new THREE.Vector3();
  const turnAt = (clip, f, i, out) => out.fromArray(clip.turns, (f * bones.length + i) * 4).normalize();
  // Stands as far into a movement as `t` says, going over from `a` to `b` by `k`.
  function stand(a, b, k) {
    for (const [clip, t, share] of [[clips.idle, a, 1], [clips.walk, b, k]]) {
      if (!share) continue;
      const f = ((t / clip.long) % 1) * (clip.steps - 1); const from = Math.floor(f); const on = f - from;
      bones.forEach((bo, i) => { turnAt(clip, from, i, q).slerp(turnAt(clip, from + 1, i, q2), on); if (share === 1) bo.quaternion.copy(q); else bo.quaternion.slerp(q, share); });
      for (const n of movers) { const w = clip.movers.indexOf(n); if (w < 0) v.copy(rest[n]); else v.fromArray(clip.places, (from * clip.movers.length + w) * 3).lerp(v2.fromArray(clip.places, ((from + 1) * clip.movers.length + w) * 3), on); if (share === 1) bone[n].position.copy(v); else bone[n].position.lerp(v, share); }
    }
  }
  const S = new THREE.Vector3(); const E = new THREE.Vector3(); const W = new THREE.Vector3(); const T = new THREE.Vector3(); const P = new THREE.Vector3(); const D = new THREE.Vector3(); const up = new THREE.Quaternion();
  // Turns a bone so that what pointed along `from` points along `to`, as far as `k` says.
  function aim(b, from, to, k) { q.setFromUnitVectors(from.normalize(), to.normalize()); b.getWorldQuaternion(q2); b.parent.getWorldQuaternion(up); b.quaternion.slerp(q.multiply(q2).premultiply(up.invert()), k); b.updateMatrixWorld(true); }
  // Brings a hand to a place in front of the body. The elbow goes the way of `out`.
  function reach(side, to, out, k) {
    const [upper, lower, wrist] = ['UpperArm', 'LowerArm', 'Wrist'].map((n) => bone[n + side]);
    upper.getWorldPosition(S); lower.getWorldPosition(E); wrist.getWorldPosition(W); g.localToWorld(T.copy(to)); const a = S.distanceTo(E); const b = E.distanceTo(W);
    D.copy(T).sub(S); const far = Math.min(D.length(), (a + b) * 0.995); D.normalize(); T.copy(S).addScaledVector(D, far);
    const along = (a * a - b * b + far * far) / (2 * far); const off = Math.sqrt(Math.max(0, a * a - along * along)); P.copy(out).applyQuaternion(g.quaternion); P.addScaledVector(D, -P.dot(D)).normalize();
    const elbow = S.clone().addScaledVector(D, along).addScaledVector(P, off);
    aim(upper, E.sub(S), v.copy(elbow).sub(S), k); lower.getWorldPosition(E); wrist.getWorldPosition(W); aim(lower, W.sub(E), v.copy(T).sub(E), k);
  }
  const Y = new THREE.Vector3(0, 1, 0); const X = new THREE.Vector3(1, 0, 0);
  // Turns the head on its neck: sideways, and then up or down.
  function look(yaw, pitch) { g.updateMatrixWorld(true); bone.Head.parent.getWorldQuaternion(up); bone.Head.getWorldQuaternion(q2); g.getWorldQuaternion(q); const about = q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(Y, yaw)).multiply(new THREE.Quaternion().setFromAxisAngle(X, pitch)).multiply(q.invert()); bone.Head.quaternion.copy(about.multiply(q2).premultiply(up.invert())); bone.Head.updateMatrixWorld(true); }
  return { g, kind, size, pace: clips.walk.speed * TALL * size, stand, reach, look, speak, brows, dispose: () => skeleton.dispose() };
}
