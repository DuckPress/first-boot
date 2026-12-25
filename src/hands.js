// The player's hands. They live in their own little scene, drawn on top, so they never poke through the furniture.
import * as THREE from 'three';
import { createHand } from './handshape.js';

const FOV = 50;
const HALF = Math.tan((FOV * Math.PI) / 360);
const REST = { x: 1.12, y: -0.98, z: -3.15 };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

export function createHands({ box, disc, drawItem, still, reflections }) {
  const scene = new THREE.Scene();
  scene.environment = reflections;
  scene.environmentIntensity = 0.1;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 20);
  scene.add(new THREE.HemisphereLight(0xfff3dd, 0x8a7a68, 0.6));
  const sun = new THREE.DirectionalLight(0xfff0d4, 0.95);
  sun.position.set(-2.5, 5, 2.5);
  scene.add(sun);

  const skin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62 });
  const nail = new THREE.MeshStandardMaterial({ roughness: 0.32 });
  const cloth = new THREE.MeshStandardMaterial({ roughness: 0.95, side: THREE.DoubleSide });
  // A sleeve with folds in it. Short ones stop halfway up the arm, with a thick roll at the end.
  // They run on behind the player, so the open end never comes into view.
  function drawSleeve(short) {
    const start = short ? 0.62 : 0.36; const rows = 110; const end = 4.6; const round = 40; const points = []; const faces = [];
    for (let r = 0; r <= rows; r++) for (let a = 0; a <= round; a++) {
      const t = r / rows; const z = start + t * (end - start); const along = z - start; const turn = (a / round) * Math.PI * 2;
      const cuff = Math.exp(-((along / (short ? 0.13 : 0.08)) ** 2)) * (short ? 0.06 : 0.022) + (r ? 0 : -0.03);
      const fold = Math.sin(z * 21 + Math.sin(turn * 2 + z * 3) * 1.6) * 0.011 * Math.min(1, along * 5) + Math.sin(turn * 3 + z * 8) * 0.008;
      const size = 0.185 + Math.min(1.3, z - 0.36) * 0.09 + cuff + fold;
      points.push(Math.cos(turn) * size * 1.22, Math.sin(turn) * size + 0.005, z);
      if (r < rows && a < round) { const i = r * (round + 1) + a; faces.push(i, i + 1, i + round + 1, i + 1, i + round + 2, i + round + 1); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(points, 3)); g.setIndex(faces); g.computeVertexNormals();
    return g;
  }
  const sleeves = [];
  function makeArm(side) {
    const hand = createHand(skin, nail, side < 0);
    const arm = new THREE.Group(); arm.add(hand.group);
    const sleeve = new THREE.Mesh(drawSleeve(true), cloth); hand.group.add(sleeve); sleeves.push(sleeve);
    arm.position.set(side * REST.x, -2.4, REST.z);
    arm.rotation.set(0.42, side * 0.24, side * 0.36);
    scene.add(arm);
    return { arm, hand, side, turn: arm.rotation.clone(), act: null };
  }
  const right = makeArm(1); const left = makeArm(-1);
  let worn = '';
  function setLook({ skin: tone, sleeve, short }) {
    const next = `${tone} ${sleeve} ${short}`;
    if (next === worn) return;
    if (!worn.endsWith(` ${short}`)) for (const s of sleeves) { s.geometry.dispose(); s.geometry = drawSleeve(short); }
    worn = next;
    skin.color.set(tone); nail.color.set(tone).lerp(new THREE.Color(0xf3cfc0), 0.5); cloth.color.set(sleeve);
  }
  setLook({ skin: 0xc98d63, sleeve: 0xb8532f, short: true });

  // Each tool lies in the closed hand, and returns the point that should touch the work.
  const TOOLS = {
    driver(g) { const h = disc(g, 0.085, 0.52, 0xffc83d, -0.02, -0.175, -0.33, 8, { rough: 0.4 }); h.name = 'spins'; disc(g, 0.055, 0.1, 0x2a2f33, -0.02, -0.175, -0.62, 14, { rough: 0.5 }); const s = disc(g, 0.028, 0.75, 0xd5dde2, -0.02, -0.175, -1, 6, { metal: 0.8, rough: 0.3 }); s.name = 'spins'; return ['grip', -0.02, -0.175, -1.4]; },
    can(g) {
      // Held upright, with the thumb on top.
      const up = (r, h, color, x, look) => disc(g, r, h, color, x, -0.185, -0.34, 24, look).rotation.set(0, 0, Math.PI / 2);
      up(0.125, 0.72, 0x3f9bd8, 0.02, { rough: 0.3, metal: 0.3 }); up(0.127, 0.16, 0xf4f1ea, 0.08, { rough: 0.5 }); up(0.09, 0.1, 0xe9e4d8, -0.39);
      disc(g, 0.018, 0.5, 0xe2683c, -0.4, -0.185, -0.64, 8);
      return ['grip', -0.4, -0.185, -0.9, -1.15];
    },
    plug(g) {
      box(g, 0.2, 0.13, 0.22, 0x23282c, -0.13, -0.2, -0.66, { rough: 0.45, round: 0.02 }); box(g, 0.17, 0.1, 0.1, 0xe9e4d8, -0.13, -0.2, -0.8, { rough: 0.4, round: 0.01 });
      for (let i = 0; i < 4; i++) disc(g, 0.017, 1.1, [0xd8b12c, 0x1b2024, 0xb3261e, 0x1b2024][i], -0.19 + i * 0.04, -0.2, -0.02, 8, { rough: 0.7 });
      return ['pinch', -0.13, -0.2, -0.86];
    },
    paste(g) { disc(g, 0.06, 0.5, 0xf4f4f0, -0.13, -0.19, -0.6, 18, { rough: 0.35 }); disc(g, 0.062, 0.14, 0x3f9bd8, -0.13, -0.19, -0.55, 18, { rough: 0.5 }); disc(g, 0.02, 0.18, 0x8b979f, -0.13, -0.19, -0.92, 10); return ['pinch', -0.13, -0.19, -1.02]; },
    bottle(g) { const up = (r, h, color, x) => disc(g, r, h, color, x, -0.185, -0.34, 22, { rough: 0.35 }).rotation.set(0, 0, Math.PI / 2); up(0.125, 0.62, 0xf4f6f7, 0.04); up(0.05, 0.14, 0xe2683c, -0.33); const n = disc(g, 0.028, 0.42, 0xe2683c, -0.52, -0.185, -0.46, 10); n.rotation.set(0, 0, Math.PI / 2 ); n.rotateX(0.7); return ['grip', -0.66, -0.185, -0.6, -1.15]; },
    item(g, id) {
      const p = new THREE.Group();
      drawItem(p, id);
      const b = new THREE.Box3().setFromObject(p);
      const size = b.getSize(V(0, 0, 0));
      const s = 1 / Math.max(size.x, size.y, size.z);
      p.scale.setScalar(s);
      p.position.copy(b.getCenter(V(0, 0, 0)).multiplyScalar(-s));
      // Held between the fingers underneath and the thumb at the side.
      const turn = new THREE.Group();
      turn.position.set(-0.08, 0.1 + (size.y * s) / 2, -0.62);
      turn.rotation.set(-0.35, 0.3, 0);
      turn.add(p);
      g.add(turn);
      return ['hold', -0.08, 0.1 + (size.y * s) / 2, -0.62];
    },
  };

  let roll = 0; // how far the wrist turns to hold it upright
  let tool = new THREE.Group(); let tip = V(0, 0, -0.75); let key = null; let grip = 'relaxed'; let swap = 1;
  right.arm.add(tool);
  function setTool(kind, id) {
    const next = `${kind}:${id || ''}`;
    if (next === key) return;
    key = next;
    tool.traverse((o) => { if (!o.geometry?.userData.shared) o.geometry?.dispose(); if (!o.material?.userData.shared) o.material?.dispose(); });
    tool.removeFromParent();
    tool = new THREE.Group(); right.arm.add(tool);
    const [pose, x, y, z, turned = 0] = kind === 'none' ? ['relaxed', 0, 0, -0.75] : TOOLS[kind](tool, id);
    grip = pose; tip = V(x, y, z); roll = turned; swap = 0; // the hand dips out of sight and comes back with it
    right.hand.pose(grip);
  }
  setTool('none');

  let cursor = { x: 0, y: 0 };
  const FINGERTIPS = V(-0.1, -0.12, -0.78);
  // What each kind of work looks like: which hand, how long, and how it moves on the way.
  const MOVES = {
    turn: { who: right, time: 0.14, push: 0 }, push: { who: right, time: 0.42, push: 0.34 }, twist: { who: right, time: 0.42, push: 0.22, twist: 0.5 }, spray: { who: right, time: 0.4, push: 0.05, shake: 0.05 },
    grab: { who: left, time: 0.62, push: 0.12, pull: 0.5 }, press: { who: left, time: 0.34, push: 0.2 },
  };
  const goal = V(0, 0, 0);
  function reach(at, kind = 'press') {
    const move = MOVES[kind]; const { who } = move;
    if (who.act?.kind === kind && kind === 'turn') { who.act.at = at; who.act.t = 0; } else who.act = { ...move, kind, at, t: 0 };
  }
  function aim(who, act, aspect) {
    // Put the tip of the tool, or the fingertips, on the spot being worked, not the wrist.
    const t = (who === right ? tip.clone() : FINGERTIPS.clone().setX(-FINGERTIPS.x)).applyEuler(who.arm.rotation);
    const deep = -(REST.z + t.z);
    goal.set(act.at.x * HALF * aspect * deep - t.x, act.at.y * HALF * deep - t.y, REST.z);
  }

  return {
    scene, camera, setTool, setLook, reach,
    follow(at) { cursor = at; },
    update(dt, { walking, stride, turning, low }) {
      const { aspect } = camera;
      // At the bench the hands wait lower and wider, clear of the PC.
      const x = Math.min(low ? 1.32 : REST.x, aspect * 0.95);
      const y = low ? -1.34 : REST.y;
      const bob = still ? 0 : walking;
      const now = performance.now() / 1000;
      swap = Math.min(1, swap + dt * 4.5);
      for (const who of [right, left]) {
        const { side, arm, hand, turn } = who; const { act } = who; let twist = 0; let speed = 9;
        if (act) {
          act.t += dt; const k = act.t / act.time; speed = 20;
          aim(who, act, aspect);
          const there = Math.max(0, Math.sin(Math.min(1, k) * Math.PI));
          goal.z -= act.push * there;
          // Take hold first, then lift it away.
          if (act.pull) { hand.pose(k < 0.38 ? 'open' : 'grab'); if (k > 0.5) { goal.z += act.pull * (k - 0.5) * 2; goal.y -= (k - 0.5) * 0.5; } }
          if (act.kind === 'press') hand.pose('open');
          if (act.twist && !still) twist = Math.sin(k * Math.PI * 3) * act.twist * there;
          if (act.shake && !still) { goal.x += Math.sin(act.t * 60) * act.shake; goal.y += Math.cos(act.t * 47) * act.shake; }
          if (k >= 1) { who.act = null; hand.pose(who === right ? grip : 'relaxed'); }
        } else {
          const s = Math.sin(stride) * side; const breath = still ? 0 : Math.sin(now * 1.3 + side) * 0.008;
          goal.set(side * x + cursor.x * 0.12 + Math.sin(stride) * 0.04 * bob, y + cursor.y * 0.08 + Math.abs(Math.sin(stride + (side < 0 ? Math.PI / 2 : 0))) * 0.07 * bob + breath, REST.z + s * 0.16 * bob);
          if (side > 0) goal.y -= Math.sin(swap * Math.PI) * 0.55;
        }
        // Turning a screw rolls the whole forearm back and forth, while the driver goes round.
        if (turning && side > 0 && !still) twist = Math.sin(now * 13) * 0.22;
        arm.position.lerp(goal, 1 - Math.exp(-dt * speed));
        arm.rotation.z += (turn.z + twist + (side > 0 ? roll : 0) - arm.rotation.z) * (1 - Math.exp(-dt * 16));
        hand.update(dt, still ? 0 : Math.sin(now * 0.9 + side * 2));
      }
      if (turning && !still) for (const m of tool.children) if (m.name === 'spins') m.rotation.y += dt * 14;
    },
  };
}
