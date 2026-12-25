// The player's hands. They live in their own little scene, drawn on top, so they never poke through the furniture.
import * as THREE from 'three';

const SKIN = 0xc98d63;
const SLEEVE = 0xb8532f;
const FOV = 50;
const HALF = Math.tan((FOV * Math.PI) / 360);
const REST = { x: 1.12, y: -1.12, z: -3 };

export function createHands({ box, disc, drawItem, still, reflections }) {
  const scene = new THREE.Scene();
  scene.environment = reflections;
  scene.environmentIntensity = 0.1;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 20);
  scene.add(new THREE.HemisphereLight(0xfff3dd, 0x8a7a68, 0.6));
  const sun = new THREE.DirectionalLight(0xfff0d4, 0.88);
  sun.position.set(2, 5, 3);
  scene.add(sun);

  // Fingers point away from the player (-z). `bend` curls them round whatever is held.
  function makeHand(side, bend) {
    const g = new THREE.Group();
    box(g, 0.46, 0.4, 1.7, SLEEVE, 0, 0, 1.3, { rough: 0.95, round: 0.14 });
    box(g, 0.52, 0.46, 0.14, 0xe9e4d8, 0, 0, 0.45, { rough: 0.9, round: 0.06 });
    box(g, 0.28, 0.22, 0.34, SKIN, 0, 0, 0.28, { round: 0.1 });
    box(g, 0.45, 0.2, 0.52, SKIN, 0, 0, -0.06, { round: 0.085 });
    const finger = (x, y, z, turn, w, l1, l2, curl = bend) => {
      const a = new THREE.Group();
      a.position.set(x, y, z);
      a.rotation.set(-curl, turn, 0);
      box(a, w, w * 1.1, l1 + 0.04, SKIN, 0, 0, -l1 / 2, { round: w * 0.45 });
      const b = new THREE.Group();
      b.position.z = -l1 + 0.02;
      b.rotation.x = -curl;
      box(b, w * 0.92, w, l2 + 0.04, SKIN, 0, 0, -l2 / 2, { round: w * 0.42 });
      box(b, w * 0.6, 0.02, l2 * 0.42, 0xe0b096, 0, w * 0.48, -l2 * 0.72, { rough: 0.35, round: 0.008 });
      a.add(b);
      g.add(a);
    };
    [0.24, 0.28, 0.27, 0.21].forEach((l, i) => finger(side * (-0.174 + i * 0.116), 0.02, -0.29, side * (0.07 - i * 0.05), 0.098, l, l * 0.8));
    finger(side * -0.2, 0.02, 0.06, side * 0.75, 0.12, 0.24, 0.17, 0.08);
    g.rotation.set(0.5, side * 0.2, side * 0.42);
    return g;
  }

  // Each tool returns the point that should touch the work.
  const TOOLS = {
    driver(g) { disc(g, 0.09, 0.55, 0xffc83d, 0, -0.16, -0.4, 8); disc(g, 0.03, 0.85, 0xd5dde2, 0, -0.16, -1.05, 6); return [0, -0.16, -1.48]; },
    can(g) {
      const c = disc(g, 0.17, 0.75, 0x3f9bd8, 0, 0.1, -0.5, 12); c.rotation.x = 0;
      const cap = disc(g, 0.11, 0.14, 0xe9e4d8, 0, 0.53, -0.5, 10); cap.rotation.x = 0;
      disc(g, 0.02, 0.45, 0xe2683c, 0, 0.55, -0.8, 6);
      return [0, 0.55, -1.05];
    },
    plug(g) { box(g, 0.26, 0.2, 0.3, 0xe9e4d8, 0, -0.04, -0.62); disc(g, 0.05, 0.9, 0x1b2024, 0, -0.14, -0.1, 6); return [0, -0.04, -0.8]; },
    paste(g) { disc(g, 0.08, 0.6, 0xf4f4f0, 0, -0.1, -0.55, 8); disc(g, 0.03, 0.2, 0x8b979f, 0, -0.1, -0.94, 6); return [0, -0.1, -1.05]; },
    bottle(g) { const b = disc(g, 0.17, 0.5, 0xf4f6f7, 0, 0.05, -0.55, 14); b.rotation.x = 0; const n = disc(g, 0.05, 0.4, 0xe2683c, 0, 0.42, -0.72, 8); n.rotation.x = 0.7; return [0, 0.6, -0.95]; },
    item(g, id) {
      const p = new THREE.Group();
      drawItem(p, id);
      const b = new THREE.Box3().setFromObject(p);
      const size = b.getSize(new THREE.Vector3());
      const s = 1.05 / Math.max(size.x, size.y, size.z);
      p.scale.setScalar(s);
      p.position.copy(b.getCenter(new THREE.Vector3()).multiplyScalar(-s));
      const turn = new THREE.Group();
      turn.position.set(-0.1, 0.3, -0.6);
      turn.rotation.set(-0.35, 0.3, 0);
      turn.add(p);
      g.add(turn);
      return [-0.1, 0.3, -0.6];
    },
  };

  let right; let left; let tool; let tip = new THREE.Vector3(); let key = null;
  const drop = (g) => { if (g) { scene.remove(g); g.traverse((o) => { if (!o.geometry?.userData.shared) o.geometry?.dispose(); if (!o.material?.userData.shared) o.material?.dispose(); }); } };
  function setTool(kind, id) {
    const next = `${kind}:${id || ''}`;
    if (next === key) return;
    key = next;
    const at = right?.position.clone();
    drop(right);
    right = makeHand(1, kind === 'none' ? 0.28 : kind === 'item' ? 0.5 : 1.15);
    right.position.copy(at || new THREE.Vector3(REST.x, -2.4, REST.z));
    tool = new THREE.Group();
    right.add(tool);
    tip = new THREE.Vector3(...(kind === 'none' ? [0, 0, -0.75] : TOOLS[kind](tool, id)));
    scene.add(right);
  }
  left = makeHand(-1, 0.28);
  left.position.set(-REST.x, -2.4, REST.z);
  scene.add(left);
  setTool('none');

  let reach = null; // where the hand is working, in screen units from -1 to 1
  let reachFor = 0;
  let cursor = { x: 0, y: 0 };
  const goal = new THREE.Vector3();

  return {
    scene, camera, setTool,
    follow(at) { cursor = at; },
    reach(at, seconds) { reach = at; reachFor = seconds; },
    update(dt, { walking, stride, turning, low }) {
      const { aspect } = camera;
      // At the bench the hands wait lower and wider, clear of the PC.
      const x = Math.min(low ? 1.3 : REST.x, aspect * 0.95);
      const y = low ? -1.42 : REST.y;
      const bob = still ? 0 : walking;
      const ease = 1 - Math.exp(-dt * (reach ? 18 : 9));
      if (reach) {
        // Put the tip of the tool, not the wrist, on the spot being worked.
        const t = tip.clone().applyEuler(right.rotation);
        const deep = -(REST.z + t.z);
        goal.set(reach.x * HALF * aspect * deep - t.x, reach.y * HALF * deep - t.y, REST.z);
        reachFor -= dt;
        if (reachFor <= 0) reach = null;
      } else goal.set(x + cursor.x * 0.12 + Math.sin(stride) * 0.04 * bob, y + cursor.y * 0.08 + Math.abs(Math.sin(stride)) * 0.07 * bob, REST.z + Math.sin(stride) * 0.16 * bob);
      right.position.lerp(goal, ease);
      goal.set(-x + cursor.x * 0.12 + Math.sin(stride) * 0.04 * bob, y + cursor.y * 0.08 + Math.abs(Math.cos(stride)) * 0.07 * bob, REST.z - Math.sin(stride) * 0.16 * bob);
      left.position.lerp(goal, 1 - Math.exp(-dt * 9));
      // The screwdriver's pieces are the only ones lying along the arm, so only they spin.
      for (const m of tool.children) if (turning && !still && m.rotation.x > 1) m.rotation.y += dt * 14;
    },
  };
}
