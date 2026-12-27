// What the right hand can hold, as sizes in millimetres and where it lies against the palm, measured from the wrist: see `reports/Hands holding repair tools.md`.
// `solids` are what the fingers close round: rods as [from, to, radius], and blocks as [middle, half sizes]. In the tool's own directions its working end points to -z,
// and y is up. tools/grips.mjs works out the pose from this, and keeps it in grips.js.
import * as THREE from 'three';

const rad = Math.PI / 180;
// Lays a tool across the palm: `cross` degrees away from the line of the middle finger, its middle at `at`, tipped by `tip` and rolled by `roll`.
const lay = (at, cross, tip = 0, roll = 0) => ({ at, turn: [tip, cross, roll] });
const start = (first, middle, ring, little, thumb, wrist) => ({ fingers: [first, middle, ring, little], thumb, wrist });
export const HELD = {
  // Slantwise from the heel of the hand to the first finger, which lies along it.
  driver: { ...lay([4, -33, -62], 40, 4), solids: [[[0, 0, 52], [0, 0, -44], 16], [[0, 0, -44], [0, 0, -62], 10], [[0, 0, -62], [0, 0, -170], 3.5]], tip: [0, 0, -172], start: start([0.7, 35, 40, 15], [0.3, 60, 75, 45], [0.3, 60, 78, 42], [0.3, 58, 65, 48], [28, 38, 78, 10, 12], [18, 16]), aim: [-0.5, 0.46, -1], roll: 34, rest: [-0.14, 0.12] },
  // Upright in the fist, with the first finger on the button.
  can: { ...lay([-4, -47, -66], 0, 0, 68), up: [0.42, 1, 0.1], rest: [-0.1, 0.24], solids: [[[0, -80, 0], [0, 62, 0], 30], [[0, 62, 0], [0, 76, 0], 15]], tip: [0, 80, -118], start: start([0.5, 45, 60, 25], [0.4, 46, 48, 35], [0.4, 39, 49, 27], [0.4, 35, 33, 30], [48, 30, 75, 10, 18], [14, 0]), aim: [-0.35, -0.05, -1] },
  bottle: { ...lay([-4, -47, -66], 0, 0, 68), up: [0.4, 1, 0.1], rest: [-0.1, 0.22], solids: [[[0, -70, 0], [0, 62, 0], 30], [[0, 62, 0], [0, 90, 0], 11]], tip: [0, 118, -70], start: start([0.4, 40, 48, 35], [0.4, 46, 48, 35], [0.4, 39, 49, 27], [0.4, 35, 33, 30], [50, 30, 75, 10, 12], [14, 0]), aim: [-0.4, -0.25, -1] },
  // The barrel between the first and the middle finger, which rest under its flange, and the thumb on the plunger.
  paste: { ...lay([-12, -48, -118], 4, -66), solids: [[[0, 0, 8], [0, 0, -62], 7.5], [[-14, 0, 9], [14, 0, 9], 3], [[0, 0, 12], [0, 0, 44], 3], [[0, 0, 42], [0, 0, 46], 9]], tip: [0, 0, -84], start: start([1.2, 45, 50, 20], [-0.4, 45, 50, 20], [0.4, 55, 70, 40], [0.4, 60, 75, 40], [40, 45, 80, 20, 30], [5, 0]), aim: [-0.55, 0.5, -1], rest: [-0.1, 0.1], skip: [2, 3] },
  // The thumb on one face, and the first two or three fingers on the other. The cable leaves below them.
  plug: { ...lay([-14, -52, -124], 6, -32), solids: [[[0, 0, -8], [9, 7, 17]]], tip: [0, 0, -26], start: start([0.4, 50, 35, 15], [0.3, 55, 40, 20], [0.5, 60, 65, 35], [0.5, 62, 70, 40], [42, 48, 80, 12, 14], [10, 0]), aim: [-0.75, 0.35, -0.8], rest: [-0.1, 0.12], skip: [2, 3], pads: [[2], [2], [2], [2]] },
  // Like the screwdriver, with the first finger along the back of the blade. It is drawn towards the player.
  knife: { ...lay([3, -29, -66], 44, 2), solids: [[[0, 0, 52], [0, 0, -52], 9.5]], tip: [0, 0, -84], start: start([0.6, 30, 34, 12], [0.3, 63, 83, 50], [0.3, 62, 86, 45], [0.3, 55, 72, 52], [28, 36, 78, 10, 14], [8, 10]), aim: [-0.5, 0.3, -1], roll: 34 },
  hammer: { ...lay([4, -34, -64], 66), solids: [[[0, 0, 90], [0, 0, -420], 15]], tip: [0, 0, -430], start: start([0.3, 50, 70, 40], [0.3, 58, 72, 46], [0.3, 57, 76, 42], [0.3, 55, 65, 48], [34, 44, 78, 20, 32], [8, 6]), aim: [-0.3, 0.75, -0.6] },
  // PC parts, by their edge: something as thin as a stick of memory, a block, and something wide.
  thin: { ...lay([-10, -54, -124], 6, -34), solids: [[[0, 0, -30], [60, 3.5, 40]]], tip: [0, 0, -74], start: start([0.4, 48, 42, 20], [0.3, 50, 45, 18], [0.4, 54, 58, 28], [0.4, 56, 62, 32], [40, 48, 80, 12, 12], [6, 0]), aim: [-0.35, 1.1, -0.75], flat: true, rest: [-0.12, 0.06], skip: [3], pads: [[2], [2], [2], [2]] },
  block: { ...lay([-10, -58, -120], 6, -34), solids: [[[0, 0, -26], [60, 13, 40]]], tip: [0, 0, -70], start: start([0.5, 42, 34, 18], [0.3, 44, 36, 18], [0.4, 46, 42, 22], [0.4, 48, 46, 25], [46, 50, 80, 8, 10], [6, 0]), aim: [-0.35, 1.1, -0.75], flat: true, rest: [-0.12, 0.06], skip: [3], pads: [[2], [2], [2], [2]] },
  wide: { ...lay([-10, -62, -112], 6, -30), solids: [[[0, 0, -20], [60, 25, 40]]], tip: [0, 0, -66], start: start([0.7, 34, 26, 14], [0.4, 34, 28, 14], [0.5, 35, 32, 16], [0.5, 36, 34, 18], [54, 52, 80, 2, 6], [6, 0]), aim: [-0.35, 1.1, -0.75], flat: true, rest: [-0.12, 0.06], skip: [3], pads: [[2], [2], [2], [2]] },
};
// The hand with nothing in it. `thumbs` presses a part into its slot, and its `tip` is where the thumb ends.
export const POSES = {
  relaxed: { fingers: [[0.9, 14, 22, 12], [0.8, 20, 28, 14], [0.8, 26, 32, 17], [0.8, 32, 36, 20]], thumb: [42, 26, 72, 10, 16], wrist: [12, 0] },
  open: { fingers: [[1, 2, 10, 6], [1, 3, 10, 6], [1, 4, 12, 7], [1, 8, 14, 8]], thumb: [50, 22, 72, 4, 6], wrist: [18, 0] },
  grab: { fingers: [[0.8, 42, 46, 24], [0.8, 44, 50, 26], [0.8, 46, 52, 28], [0.9, 48, 54, 30]], thumb: [46, 44, 80, 12, 18], wrist: [10, 0] },
  thumbs: { fingers: [[0.6, 55, 70, 35], [0.5, 62, 76, 40], [0.5, 66, 78, 42], [0.5, 68, 76, 42]], thumb: [14, 10, 84, 2, 4], wrist: [4, 0], tip: [-50, -26, -88] },
};
export const gripFor = (thick) => (thick < 14 ? 'thin' : thick < 38 ? 'block' : 'wide');
export const turned = (t) => new THREE.Quaternion().setFromEuler(new THREE.Euler(t.turn[0] * rad, t.turn[1] * rad, t.turn[2] * rad, 'YXZ'));
