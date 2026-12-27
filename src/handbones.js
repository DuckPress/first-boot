// The bones of the right hand, for the game, for Blender (tools/hand.mjs) and for fitting the grips (tools/grips.mjs). In millimetres and degrees, after
// `reports/Hands holding repair tools.md`. The hand points away from the player (-z), with the palm down (-y) and the thumb on the left (-x).
import * as THREE from 'three';

export const MM = 1 / 155; // a millimetre of a hand, in the scene of the hands
export const WRIST = 36; // where the crease of the wrist lies, on z
// Where each finger starts, measured from the wrist (across, and forward), how long its three pieces are, how far it is spread, and how wide and deep it is
// at its start, first piece, middle joint, middle piece, last joint and pad.
export const DIGITS = [
  { at: [-22, 0, 87], long: [42, 22, 24], turn: 11, wide: [21, 19.5, 20, 17.5, 16.5, 16.5], deep: [23, 20, 19, 17, 15, 13.5] },
  { at: [0, 1.5, 88.5], long: [45, 26, 27], turn: 0, wide: [21, 19.5, 20, 17.5, 16.5, 16.5], deep: [23.5, 20, 20, 17.5, 15.5, 14] },
  { at: [19, 0.5, 81], long: [42, 23.5, 28], turn: -10, wide: [20, 18, 18.5, 16.5, 15.5, 15.5], deep: [22, 18.5, 18.5, 16, 14, 13] },
  { at: [34, -2, 70], long: [33, 17, 25.5], turn: -21, wide: [18, 16, 16.5, 14.5, 14, 14], deep: [20, 16, 16, 14, 12.5, 11.5] },
  { at: [-24, -9, 17], long: [44, 33, 32.5], wide: [26, 24, 22, 20.5, 21.5, 21], deep: [26, 23, 21, 19.5, 19, 15] }, // the thumb: its bone in the palm, and its two pieces
];
// A pose: for each finger how far it is spread (as a share of open) and the bend of its three joints. For the thumb which way its bone points (out, down,
// and rolled) and the bend of its two joints. For the wrist how far it is bent back and towards the little finger.
export const BIND = { fingers: [[1, 28, 38, 22], [1, 28, 38, 22], [1, 28, 38, 22], [1, 28, 38, 22]], thumb: [40, 24, 72, 14, 18], wrist: [0, 0] }; // as it was modelled: half closed, because then no joint ever has to bend far
export const flat = (p) => [...p.fingers.flat(), ...p.thumb, ...p.wrist];

const V = (x, y, z) => new THREE.Vector3(x, y, z); const rad = Math.PI / 180;
// Bone 0 is the forearm, 1 the palm, and then three for each finger and for the thumb.
export function skeleton(scale = MM) {
  const bones = Array.from({ length: 17 }, () => new THREE.Bone()); const [arm, palm] = bones; arm.position.set(0, 0, WRIST * scale); arm.add(palm);
  DIGITS.forEach((d, i) => d.long.forEach((_, n) => { const b = bones[2 + i * 3 + n]; b.rotation.order = 'YXZ'; if (n) b.position.set(0, 0, -d.long[n - 1] * scale); else b.position.set(d.at[0] * scale, d.at[1] * scale, -d.at[2] * scale); (n ? bones[1 + i * 3 + n] : palm).add(b); }));
  return bones;
}
// `p` is a pose as a plain list, so that one can ease into another.
export function bend(bones, p) {
  for (let i = 0; i < 4; i++) { const [spread, a, b, c] = p.slice(i * 4, i * 4 + 4); bones[2 + i * 3].rotation.set(-a * rad, DIGITS[i].turn * spread * rad, 0); bones[3 + i * 3].rotation.x = -b * rad; bones[4 + i * 3].rotation.x = -c * rad; }
  const [out, down, roll, a, b, back, side] = p.slice(16); bones[14].rotation.set(-down * rad, out * rad, roll * rad); bones[15].rotation.x = -a * rad; bones[16].rotation.x = -b * rad;
  bones[1].rotation.set(back * rad, -side * rad, 0);
}
// The middle line of every piece, as [from, to], in the measure of the bones.
export function pieces(bones, scale = MM) {
  bones[0].updateMatrixWorld(true);
  return DIGITS.map((d, i) => d.long.map((l, n) => { const b = bones[2 + i * 3 + n]; const end = n === 2 ? l - d.deep[5] * 0.5 : l; return [b.getWorldPosition(V()), b.localToWorld(V(0, 0, -end * scale))]; }));
}
