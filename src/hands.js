// The player's hands. They live in their own little scene, drawn on top, so they never poke through the furniture.
import * as THREE from 'three';
import { createHand } from './handshape.js';
import { MM } from './handbones.js';
import { HELD, POSES, turned, gripFor } from './held.js';
import { GRIPS } from './grips.js';
import { pieces } from './crafted.js';
import { bake } from './models.js';
import { free } from './pcview.js';

const FOV = 50;
const HALF = Math.tan((FOV * Math.PI) / 360);
const REST = { x: 1.12, y: -0.98, z: -3.15 };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const ONE = V(1, 1, 1);

export function createHands({ drawItem, still, reflections }) {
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
    const hand = createHand(skin, nail, side < 0, POSES.relaxed);
    const arm = new THREE.Group(); arm.add(hand.group);
    const sleeve = new THREE.Mesh(drawSleeve(true), cloth); hand.group.add(sleeve); sleeves.push(sleeve);
    arm.position.set(side * REST.x, -2.4, REST.z); arm.rotation.set(0.42, side * 0.24, side * 0.36);
    scene.add(arm);
    return { arm, hand, side, idle: arm.quaternion.clone(), way: arm.quaternion.clone(), act: null, tip: V(side * -0.1, -0.12, -0.78) };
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

  // ---------- What is held ----------
  // The hand closes round a tool as tools/grips.mjs worked it out, and the arm is turned so that the tool points where it has to.
  const inArm = (hand, h) => new THREE.Matrix4().copy(hand.palm.matrix).premultiply(hand.bones[0].matrix).multiply(new THREE.Matrix4().compose(V(...h.at).multiplyScalar(MM), turned(h), ONE)); // where a tool lies, seen from the arm
  const ELBOW = V(0.42, -0.62, 0.66).normalize(); // where the elbow should be, seen from the hand
  function pointing(h, lying) {
    const ahead = V(...h.aim).normalize(); const q = new THREE.Quaternion(); const m = new THREE.Matrix4(); const back = new THREE.Quaternion().setFromRotationMatrix(lying).invert(); let best = null;
    for (let k = h.roll ?? 0; k < (h.up || h.flat || h.roll !== undefined ? (h.roll ?? 0) + 1 : 72); k++) { // a round tool may be rolled, so the elbow gets to choose
      m.lookAt(V(0, 0, 0), ahead, h.up ? V(...h.up) : V(0, 1, 0)); q.setFromRotationMatrix(m).multiply(new THREE.Quaternion().setFromAxisAngle(V(0, 0, 1), (k * Math.PI) / 36)).multiply(back); const score = V(0, 0, 1).applyQuaternion(q).dot(ELBOW) + V(0, 1, 0).applyQuaternion(q).dot(V(-0.1, 0.85, 0.45)) * 0.8; if (!best || score > best.score) best = { q: q.clone(), score };
    }
    return best.q;
  }
  let tool = new THREE.Group(); let key = null; let held = null; let grip = POSES.relaxed; let swap = 1;
  const poseOf = (list) => ({ fingers: [list.slice(0, 16)], thumb: list.slice(16, 21), wrist: list.slice(21) });
  let swung = 0; let after = null; // the hammer stays in both hands until the blow is over, whatever is asked for meanwhile
  function setTool(kind, id) {
    if (swung > 0 && kind !== 'hammer') { after = [kind, id]; return; }
    const next = `${kind}:${id || ''}`;
    if (next === key) return;
    key = next; free(tool); tool.removeFromParent(); tool = new THREE.Group(); held = null; grip = POSES.relaxed; swap = 0; // the hand dips out of sight and comes back with it
    if (kind === 'none') { right.way = right.idle; right.tip = V(-0.1, -0.12, -0.78); right.hand.pose(grip); return; }
    let part = null; let name = kind;
    if (kind === 'item') {
      // A part is held by its edge, the flat side towards the player, and nearly as large as it really is.
      part = new THREE.Group(); drawItem(part, id); const b = new THREE.Box3().setFromObject(part); const size = b.getSize(V(0, 0, 0)).toArray(); const order = [0, 1, 2].sort((x, y) => size[y] - size[x]); const [long, deep, thin] = order; const k = Math.min(1, 1.75 / size[long], 0.6 / size[thin]);
      name = gripFor(size[thin] * k * 90); const h = HELD[name]; const [mid, half] = h.solids[0]; const axis = (i, s = 1) => V(...[0, 1, 2].map((n) => (n === i ? s : 0))); const m = new THREE.Matrix4().makeBasis(axis(long), axis(thin), axis(long).cross(axis(thin))).invert();
      part.position.copy(b.getCenter(V(0, 0, 0)).negate()); const turn = new THREE.Group(); turn.add(part); turn.quaternion.setFromRotationMatrix(m); turn.scale.setScalar(k * 90); turn.position.set(0, half[1] - (size[thin] * k * 90) / 2, mid[2] + half[2] - 7 - (size[deep] * k * 90) / 2); tool.add(turn);
    } else for (const piece of [`held ${kind}`, ...({ driver: ['held driver shaft'], paste: ['held paste plunger'] }[kind] || [])]) { const g = new THREE.Group(); g.name = piece; g.scale.setScalar(90); pieces(g, piece); bake(g); tool.add(g); }
    held = HELD[name]; grip = poseOf(GRIPS[name]); right.hand.pose(grip); const ready = [...right.hand.now]; right.hand.snap(); right.hand.bones[0].updateMatrixWorld(true);
    const lying = inArm(right.hand, held); right.way = pointing(held, lying); right.tip = V(...held.tip).applyMatrix4(new THREE.Matrix4().copy(lying).scale(V(MM, MM, MM))); ready.forEach((v, i) => { right.hand.now[i] = v; }); right.hand.pose(grip);
    tool.position.set(...held.at).multiplyScalar(MM); tool.quaternion.copy(turned(held)); tool.scale.setScalar(MM); right.hand.palm.add(tool); tool.traverse((o) => { o.frustumCulled = false; });
  }
  setTool('none');

  // With both thumbs forward: the tip of a thumb, seen from its arm, and how the arm is turned for it.
  const THUMB_TIP = V(...POSES.thumbs.tip).multiplyScalar(MM);
  const thumbs = ({ side }) => new THREE.Quaternion().setFromEuler(new THREE.Euler(0.5, side * 0.2, side * 0.55));

  let cursor = { x: 0, y: 0 }; let pushing = null;
  // What each kind of work looks like: which hand, how long, and how it moves on the way.
  const MOVES = {
    turn: { who: right, time: 0.14, push: 0 }, push: { who: right, time: 0.42, push: 0.3 }, twist: { who: right, time: 0.42, push: 0.2, twist: 0.5 }, spray: { who: right, time: 0.4, push: 0.05, shake: 0.05 }, slice: { who: right, time: 0.14, push: 0 }, swing: { who: right, time: 0.62, push: 0 },
    grab: { who: left, time: 0.62, push: 0.12, pull: 0.5 }, press: { who: left, time: 0.34, push: 0.2 },
  };
  const goal = V(0, 0, 0); const spin = new THREE.Quaternion(); const wanted = new THREE.Quaternion(); const AHEAD = V(0, 0, -1);
  function reach(at, kind = 'press') {
    const move = MOVES[kind]; const { who } = move;
    if (who.act?.kind === kind && ['turn', 'slice'].includes(kind)) { who.act.at = at; who.act.t = 0; } else who.act = { ...move, kind, at, t: 0 };
  }
  function aim(who, at, aspect) {
    // Put the tip of the tool, or the fingertips, on the spot being worked, not the wrist.
    const t = who.tip.clone().applyQuaternion(who.arm.quaternion); const deep = -(REST.z + t.z);
    goal.set(at.x * HALF * aspect * deep - t.x, at.y * HALF * deep - t.y, REST.z);
  }
  // Fingers that press a button, squeeze a bottle or push a plunger, by `k` from 0 to 1.
  function work(k) {
    if (!held) return; const p = GRIPS[Object.keys(HELD).find((n) => HELD[n] === held)].slice();
    if (held === HELD.can) { p[1] += 6 * k; p[3] += 10 * k; } else if (held === HELD.bottle) { for (let i = 0; i < 4; i++) { p[i * 4 + 1] += 5 * k; p[i * 4 + 2] += 7 * k; } p[19] += 6 * k; } else if (held === HELD.paste) { p[20] -= 16 * k; p[19] += 8 * k; const rod = tool.children.find((c) => c.name === 'held paste plunger'); if (rod) rod.position.z = -20 * k; } else return;
    right.hand.pose(poseOf(p));
  }

  let stroke = 0;
  return {
    scene, camera, setTool, setLook, reach,
    follow(at) { cursor = at; },
    // Both thumbs on a part that goes into its slot: where its two ends are on the screen, which way it goes, and how hard. Nothing lets go of it.
    push(what) { if (!what !== !pushing) for (const who of [left, right]) { who.hand.pose(what?.ends[who === right ? 1 : 0] ? POSES.thumbs : who === right ? grip : POSES.relaxed); who.act = null; } pushing = what; },
    // One blow with the big hammer. It stays in both hands for a moment, in case there is another one.
    swing() { after = ['none']; left.act = null; setTool('hammer'); swap = Math.max(swap, 0.5); right.act = { ...MOVES.swing, kind: 'swing', at: { x: 0, y: 0 }, t: 0 }; swung = 1.6; },
    update(dt, { walking, stride, turning, low }) {
      const { aspect } = camera;
      // At the bench the hands wait lower and wider, clear of the PC.
      const x = Math.min(low ? 1.3 : REST.x, aspect * 0.95);
      const y = low ? -1.3 : REST.y;
      const bob = still ? 0 : walking;
      const now = performance.now() / 1000;
      swap = Math.min(1, swap + dt * 4.5); if (swung > 0 && (swung -= dt) <= 0) { setTool(...after); left.hand.pose(POSES.relaxed); }
      const both = held === HELD.hammer;
      for (const who of [right, left]) {
        const { side, arm, hand } = who; const { act } = who; let twist = 0; let speed = 9; wanted.copy(who.way);
        const end = pushing?.ends[side > 0 ? 1 : 0];
        if (end) { wanted.copy(who.thumb ??= thumbs(who)); const t = THUMB_TIP.clone(); t.x *= side; t.applyQuaternion(arm.quaternion); const deep = -(REST.z + t.z); const k = 0.05 * pushing.force - 0.02;
          goal.set((end.x + pushing.way.x * k) * HALF * aspect * deep - t.x, (end.y + pushing.way.y * k) * HALF * deep - t.y, REST.z); speed = 16;
        } else if (both && side < 0) {
          // The other hand holds the end of the shaft.
          scene.updateMatrixWorld(true); const lying = inArm(hand, HELD.hammer); const mirror = new THREE.Matrix4().makeScale(-1, 1, 1); lying.premultiply(mirror).multiply(mirror);
          const there = right.arm.matrixWorld.clone().multiply(inArm(right.hand, HELD.hammer)).multiply(new THREE.Matrix4().makeTranslation(0, 0, 118 * MM)).multiply(lying.invert()); hand.pose(poseOf(GRIPS.hammer)); arm.position.setFromMatrixPosition(there); arm.quaternion.setFromRotationMatrix(there); hand.update(dt, 0); continue;
        } else if (act) {
          act.t += dt; const k = act.t / act.time; speed = 20;
          const there = Math.max(0, Math.sin(Math.min(1, k) * Math.PI));
          if (act.kind === 'swing') { const lift = k < 0.45 ? k / 0.45 : 1 - ((k - 0.45) / 0.55) ** 0.6 * 1.55; goal.set(0.42 - lift * 0.1, -0.72 + lift * 0.45, REST.z - (1 - lift) * 0.12); wanted.premultiply(spin.setFromAxisAngle(V(1, 0, 0), lift * 0.7)); speed = 26; } else { aim(who, act.at, aspect); goal.z -= act.push * there; }
          // Take hold first, then lift it away.
          if (act.pull) { hand.pose(k < 0.38 ? POSES.open : POSES.grab); if (k > 0.5) { goal.z += act.pull * (k - 0.5) * 2; goal.y -= (k - 0.5) * 0.5; } }
          if (act.kind === 'press') hand.pose(POSES.open);
          if (side > 0 && ['push', 'spray'].includes(act.kind)) work(there);
          if (act.twist && !still) twist = Math.sin(k * Math.PI * 3) * act.twist * there;
          if (act.shake && !still) { goal.x += Math.sin(act.t * 60) * act.shake; goal.y += Math.cos(act.t * 47) * act.shake; }
          if (k >= 1) { who.act = null; hand.pose(who === right ? grip : POSES.relaxed); }
        } else {
          const s = Math.sin(stride) * side; const breath = still ? 0 : Math.sin(now * 1.3 + side) * 0.008; const [dx, dy] = side > 0 && held?.rest ? held.rest : [0, 0];
          goal.set(side * x + dx + cursor.x * 0.12 + Math.sin(stride) * 0.04 * bob, y + dy + cursor.y * 0.08 + Math.abs(Math.sin(stride + (side < 0 ? Math.PI / 2 : 0))) * 0.07 * bob + breath, REST.z + s * 0.16 * bob);
          if (side > 0) goal.y -= Math.sin(swap * Math.PI) * 0.55;
        }
        // Turning a screw: the forearm rolls and the fingers hold on, then they loosen, and it rolls back.
        if (turning && side > 0 && held === HELD.driver) {
          stroke = (stroke + dt * 2.1) % 1; const k = stroke < 0.6 ? stroke / 0.6 : 1 - (stroke - 0.6) / 0.4; if (!still) twist = (0.5 - k * k * (3 - 2 * k)) * 1.25;
          const p = GRIPS.driver.slice(); if (stroke > 0.62 && stroke < 0.96) for (let i = 0; i < 4; i++) { p[i * 4 + 1] -= 9; p[i * 4 + 2] -= 12; } hand.pose(poseOf(p));
        }
        if (twist) wanted.premultiply(spin.setFromAxisAngle(held ? V(...held.aim).normalize() : AHEAD, -twist));
        arm.position.lerp(goal, 1 - Math.exp(-dt * speed)); arm.quaternion.slerp(wanted, 1 - Math.exp(-dt * 16));
        hand.update(dt, still || held && side > 0 ? 0 : Math.sin(now * 0.9 + side * 2));
      }
      if (turning && !still) for (const m of tool.children) if (m.name === 'held driver shaft') m.rotation.z -= dt * 11;
    },
  };
}
