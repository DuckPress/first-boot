// What stands on the workbench besides the PC: the screen on its arm, a keyboard and mouse, the tray for screws, the power strip, and what R. left behind.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { box, disc, model, bake, mat, finish } from './models.js';
import { texture } from './textures.js';
import { saving } from './saving.js';

const TOP = -2.33; // of the mat
const STEEL = { metal: 0.8, rough: 0.32 }; const DARK = { rough: 0.5 }; const WOOD = { tex: 'wood', tone: 0xb98652, tile: 5, rough: 0.6 };
export const GLASS = { w: 3.7, h: 2.31, at: [-1.35, 5, -2.66] }; // the screen of the bench
const MOST = 48; // screws the tray can show
// The places of the wires, in the room. Each goes back to what it belongs to.
export const ENDS = { power: [-3.1, -2.15, -3.05], screen: [-1.35, -2.2, -3.2], net: [2.9, -2.25, -3.4], sound: [3.3, -2.25, -3.3], antenna: [0, 0, 0] };
// Where the wires of the keyboard and the mouse begin.
export const wireEnds = (back) => (back ? { keys: [-3.3, TOP + 0.06, -0.9], mouse: [-2.65, TOP + 0.06, 0.3] } : { keys: [-2.1, TOP + 0.06, 1.75], mouse: [1.05, TOP + 0.06, 1.5] });

export function createBenchtop(bench) {
  const group = (go) => { const g = new THREE.Group(); g.name = 'keep'; if (go) g.userData.go = go; bench.add(g); return g; };
  const rod = (g, r, from, to, color, look = STEEL) => { const [a, b] = [from, to].map((v) => new THREE.Vector3(...v)); const m = disc(g, r, a.distanceTo(b), color, ...a.clone().add(b).multiplyScalar(0.5).toArray(), 12, look); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize()); return m; };

  // The screen hangs on an arm that is clamped to the back of the table.
  const screen = group('screen'); const [x, y, z] = GLASS.at;
  box(screen, GLASS.w + 0.22, GLASS.h + 0.22, 0.16, 0x1c2125, x, y, z - 0.09, { rough: 0.35, round: 0.05 }); box(screen, 1.3, 0.9, 0.16, 0x15181b, x, y, z - 0.22, DARK);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(GLASS.w, GLASS.h), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveIntensity: 0.36, roughness: 0.25 })); glass.position.set(x, y, z); screen.add(glass);
  box(screen, 0.62, 0.3, 0.5, 0x2a2f33, x - 0.9, -2.35, -3.35, STEEL); rod(screen, 0.1, [x - 0.9, -2.3, -3.35], [x - 0.9, 4.6, -3.35], 0x59636b); rod(screen, 0.085, [x - 0.9, 4.6, -3.35], [x, y, z - 0.3], 0x59636b); disc(screen, 0.15, 0.3, 0x2a2f33, x - 0.9, 4.6, -3.35, 16, STEEL).rotation.x = 0;

  // A keyboard and a mouse for whatever PC is on the bench. They step aside when it turns its back, and make room for the customer's own.
  const hands = group(); const keyboard = model('keyboard', 'clatter'); keyboard.scale.setScalar(0.78); const mouse = model('mouse', 'wren'); mouse.scale.setScalar(0.8); hands.add(keyboard, mouse);

  // The power strip, its switch lit, with the leads of the bench going in.
  const strip = group(); box(strip, 2, 0.2, 0.42, 0xe9e4d8, -3.1, TOP + 0.09, -3.1, { rough: 0.5, round: 0.05 }); for (let i = 0; i < 4; i++) { disc(strip, 0.15, 0.03, 0xcfc9ba, -3.75 + i * 0.42, TOP + 0.19, -3.1, 20, { rough: 0.6 }).rotation.x = 0; for (const s of [-1, 1]) disc(strip, 0.02, 0.035, 0x15181b, -3.75 + i * 0.42 + s * 0.05, TOP + 0.192, -3.1, 8).rotation.x = 0; }
  box(strip, 0.14, 0.06, 0.24, 0xff5a3c, -2.24, TOP + 0.2, -3.1, { emissive: 0xff3b1f, emissiveIntensity: 0.9 });
  for (const i of [0, 2]) box(strip, 0.3, 0.28, 0.3, 0x15181b, -3.75 + i * 0.42, TOP + 0.33, -3.1, { rough: 0.7, round: 0.05 });

  // The tray, and the screws in it. All of them are one shape, drawn as often as there are screws.
  const tray = group(); box(tray, 1.5, 0.05, 1, 0x8b979f, 3.6, TOP + 0.02, 1.2, { metal: 0.7, rough: 0.4 }); for (const s of [-1, 1]) { box(tray, 1.5, 0.16, 0.05, 0x8b979f, 3.6, TOP + 0.09, 1.2 + s * 0.48, { metal: 0.7, rough: 0.4 }); box(tray, 0.05, 0.16, 1, 0x8b979f, 3.6 + s * 0.73, TOP + 0.09, 1.2, { metal: 0.7, rough: 0.4 }); }
  const head = new THREE.CylinderGeometry(0.085, 0.085, 0.05, 12); const shank = new THREE.CylinderGeometry(0.034, 0.034, 0.17, 8); shank.translate(0, -0.1, 0); const cut = new THREE.BoxGeometry(0.12, 0.012, 0.024); cut.translate(0, 0.028, 0);
  const screws = new THREE.InstancedMesh(mergeGeometries([head, shank]), mat(0xdfe5e8, { metal: 0.9, rough: 0.28 }), MOST); const slots = new THREE.InstancedMesh(cut, mat(0x20262b, {}), MOST);
  for (const m of [screws, slots]) { m.castShadow = m === screws; m.receiveShadow = true; m.frustumCulled = false; m.count = 0; m.raycast = () => {}; tray.add(m); }
  { const pose = new THREE.Object3D(); const roll = (n) => { const s = Math.sin(n * 127.1) * 43758.5; return s - Math.floor(s); }; // the same screw always falls in the same spot
    for (let i = 0; i < MOST; i++) { pose.position.set(3.6 + (roll(i + 1) - 0.5) * 1.15, TOP + 0.12 + Math.floor(i / 16) * 0.09, 1.2 + (roll(i + 71) - 0.5) * 0.68); pose.rotation.set(Math.PI / 2 - 0.35 + roll(i + 9) * 0.3, roll(i + 13) * 6.28, 0, 'YXZ'); pose.updateMatrix(); screws.setMatrixAt(i, pose.matrix); slots.setMatrixAt(i, pose.matrix); } }

  // One box with one plug, for those who are tired of plugs.
  const dock = group(); box(dock, 0.95, 0.24, 0.6, 0x2a2f33, -3.9, TOP + 0.12, -2.1, { rough: 0.4, metal: 0.4, round: 0.06 }); for (let i = 0; i < 3; i++) box(dock, 0.15, 0.07, 0.02, 0x0b0d0e, -4.15 + i * 0.24, TOP + 0.12, -1.795, { round: 0 }); box(dock, 0.05, 0.03, 0.02, 0x43d17c, -3.52, TOP + 0.17, -1.795, { emissive: 0x43d17c, emissiveIntensity: 1.2 });

  // R.'s things. The lamp and the radio still work.
  const lamp = group('lamp'); disc(lamp, 0.42, 0.1, 0xb23a2b, 4.15, TOP + 0.03, -2.75, 28, { rough: 0.35, metal: 0.2 }).rotation.x = 0; rod(lamp, 0.045, [4.15, TOP, -2.75], [4.4, -0.3, -2.9], 0xb23a2b); rod(lamp, 0.045, [4.4, -0.3, -2.9], [3.55, 1.05, -2.2], 0xb23a2b); disc(lamp, 0.09, 0.14, 0xc9a54a, 4.4, -0.3, -2.9, 14, STEEL);
  const shade = new THREE.Group(); shade.position.set(3.5, 0.95, -2.12); shade.rotation.set(0.5, 0, -0.55); lamp.add(shade); { const cone = finish(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.48, 0.55, 28, 1, true), mat(0xb23a2b, { rough: 0.35, metal: 0.2, side: THREE.DoubleSide })), 0xb23a2b, { side: THREE.DoubleSide }); shade.add(cone); }
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffd9a0, emissiveIntensity: 0 })); bulb.position.y = -0.14; shade.add(bulb);
  const shine = new THREE.PointLight(0xffd2a0, 0, 9, 1.5); shine.position.set(3.1, 0.35, -1.5); if (!saving.on) bench.add(shine);
  const radio = group('radio'); box(radio, 1.35, 0.85, 0.5, 0xffffff, 2.95, TOP + 0.43, -3.15, { ...WOOD, tone: 0x8a5a34, round: 0.08 }); box(radio, 0.68, 0.62, 0.03, 0xcbb98f, 2.7, TOP + 0.43, -2.895, { rough: 0.95 }); for (let i = 0; i < 7; i++) box(radio, 0.64, 0.018, 0.02, 0x8f7f5a, 2.7, TOP + 0.2 + i * 0.078, -2.88, { round: 0 }); for (const dy of [0.24, 0.5]) disc(radio, 0.085, 0.09, 0xe9e4d8, 3.36, TOP + dy, -2.87, 18, { rough: 0.4 }); rod(radio, 0.014, [3.5, TOP + 0.85, -3.2], [4, 0.1, -3.4], 0xc9d1d6);
  const dial = box(radio, 0.32, 0.11, 0.02, 0xffe9b8, 3.36, TOP + 0.72, -2.89, { emissive: 0xffb84d, emissiveIntensity: 0, round: 0 });
  const old = group(); { // his mug, chipped, and the ring it left on the mat; cuts from thirty years of knives
    disc(old, 0.28, 0.56, 0xe2683c, -4.1, TOP + 0.27, -1.1, 24, { rough: 0.3 }).rotation.x = 0; disc(old, 0.24, 0.02, 0x2a1a10, -4.1, TOP + 0.53, -1.1, 20, { rough: 0.2 }).rotation.x = 0; const ear = finish(new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.04, 8, 20), mat(0xe2683c, { rough: 0.3 })), 0xe2683c, { rough: 0.3 }); ear.position.set(-4.4, TOP + 0.28, -1); ear.rotation.y = 0.35; old.add(ear); box(old, 0.07, 0.04, 0.03, 0xf1e9d8, -3.95, TOP + 0.545, -0.87, { round: 0 });
    for (const [px, pz, r] of [[2.9, 0.55, 0.27], [-3.05, 1.7, 0.27]]) { const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.025, r, 36, 1, 0.4, 5.4), new THREE.MeshStandardMaterial({ color: 0x4a2f1c, transparent: true, opacity: 0.45, roughness: 1, depthWrite: false })); ring.rotation.x = -Math.PI / 2; ring.position.set(px, TOP + 0.036, pz); old.add(ring); }
    for (const [px, pz, long, turn] of [[-2.2, 1.6, 1.3, 0.3], [-1.7, 1.75, 0.8, 0.42], [1.9, 1.65, 1.1, -0.25], [2.6, 1.3, 0.7, 1.2], [0.6, 1.8, 1.6, 0.06], [-3, 0.6, 0.9, 1.4], [3, -0.6, 1.2, 1.5]]) { const c = box(old, long, 0.006, 0.014, 0x7fa3b4, px, TOP + 0.034, pz, { rough: 1, round: 0 }); c.rotation.y = turn; c.castShadow = false; }
  }
  // Two drawers under the top, one of them never quite shut.
  const drawers = group(); box(drawers, 2.5, 1.35, 3.2, 0xffffff, 2.85, -3.4, -0.4, { ...WOOD, tone: 0x8f6239 }); for (const [i, out] of [[0, 0.02], [1, 0.16]]) { box(drawers, 2.3, 0.56, 0.12, 0xffffff, 2.85, -3.08 - i * 0.64, 1.22 + out, WOOD); box(drawers, 0.7, 0.08, 0.1, 0xc9a54a, 2.85, -3.04 - i * 0.64, 1.33 + out, STEEL); }
  for (const g of [strip, dock, old, drawers]) bake(g);

  let was = '';
  return {
    glass,
    // Everything that changes. Says whether anything did, so the shadows are only drawn again when they must be.
    set({ shows = 'dark', tray: n = 0, back = false, keys = true, docked = false, lit = true, music = false }) {
      const now = JSON.stringify([shows, n, back, keys, docked, lit, music]); if (now === was) return false; was = now;
      const on = shows !== 'dark'; glass.material.emissiveMap = on ? texture('bench', shows) : null; glass.material.emissive.setHex(on ? 0xffffff : 0); glass.material.needsUpdate = true;
      screws.count = slots.count = Math.min(MOST, n);
      hands.visible = keys; if (back) { keyboard.position.set(-3.75, TOP + 0.03, 0.2); keyboard.rotation.y = Math.PI / 2; mouse.position.set(-2.65, TOP + 0.03, 0.75); } else { keyboard.position.set(-0.85, TOP + 0.03, 2); keyboard.rotation.y = 0; mouse.position.set(1.05, TOP + 0.03, 1.95); }
      dock.visible = docked; bulb.material.emissiveIntensity = lit ? 1.6 : 0; shine.intensity = lit ? 9 : 0; dial.material.emissiveIntensity = music ? 1.1 : 0;
      return true;
    },
  };
}
