// Computer mice, drawn from measured outlines: see research_notes/Shop growth and water cooling/mouse_shapes.md. The front looks to -z, and the cable leaves there.
import * as THREE from 'three';
import { disc, box, mat, finish } from './models.js';

const S = 1 / 100; // a little under full size, like the keyboards
const AT = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 1]; // the places along the length that the numbers below belong to
// Millimetres: `high` is the top of the shell over the desk, `left` and `right` how far it reaches to each side. `lean` lifts the left side for hands that lie at a slant.
const FORMS = {
  office: { long: 101, lip: 9, high: [13, 22, 30, 33, 36, 38, 39, 38, 36, 30, 25, 17], left: [10, 26, 30, 30, 29, 27.5, 27, 28, 28, 25, 20, 11] },
  ergo: { long: 127, lip: 15, high: [18, 26, 35, 39, 42, 44, 43, 39, 32, 22, 15, 8], left: [12, 32.5, 32, 31.5, 32, 32, 32, 33, 33, 29, 23.5, 12], right: [10, 31.5, 31.5, 31, 31, 32, 33.5, 33, 31, 24, 17, 8], lean: 0.13, side: true },
  sym: { long: 125, lip: 13, high: [17, 23, 33, 36, 39, 40, 40, 37, 33, 25, 19, 9], left: [10, 28, 31, 31, 31, 30, 31, 32, 31, 26, 20, 10], side: true },
  comb: { long: 122, lip: 13, high: [16, 24, 32, 34, 37, 38, 38, 35, 29, 21, 15, 8], left: [11, 30, 31, 31.5, 31.5, 31, 31, 33, 32, 27, 21, 11], side: true, holes: true },
  travel: { long: 107, lip: 7, high: [10, 14, 18, 21, 23, 24.5, 25.5, 26.3, 26.5, 23, 19, 12], left: [16, 27, 29, 29.4, 29.4, 29.4, 29.4, 29.2, 28.4, 25, 20, 12], boxy: 0.34 },
  ball: { long: 132, lip: 11, high: [15, 26, 38, 42, 46, 48, 48, 45, 40, 31, 24, 14], left: [22, 30, 34.5, 42, 49, 50, 42, 28, 21, 18, 15, 8], right: [6, 26, 37, 44, 48, 50, 50, 47, 41, 31, 23, 12] },
};
const curve = (list) => (t) => { // passes through every number, without corners
  let i = 1; while (i < AT.length - 1 && t > AT[i]) i++; const k = Math.min(1, Math.max(0, (t - AT[i - 1]) / (AT[i] - AT[i - 1]))); const at = (n) => list[Math.min(list.length - 1, Math.max(0, n))];
  const [a, b, c, d] = [at(i - 2), at(i - 1), at(i), at(i + 1)]; return b + 0.5 * k * (c - a + k * (2 * a - 5 * b + 4 * c - d + k * (3 * (b - c) + d - a)));
};
const tail = (t) => (t > 0.9 ? Math.sqrt(Math.max(0, 1 - ((t - 0.9) / 0.1) ** 2)) : 1); // rounds off the back
// Each shape is one function: `t` runs from the front to the back, and `u` from the foot of the left side over the top to the foot of the right side.
function shell({ long, lip, high, left, right = left, lean = 0, boxy = 0.5 }) {
  const [h, l, r] = [high, left, right].map(curve);
  return (t, u) => {
    const a = Math.PI * u; const c = Math.cos(a); const w = (c > 0 ? l(t) : r(t)) * (0.25 + 0.75 * tail(t)); const x = -Math.sign(c) * Math.abs(c) ** boxy * w; const foot = 2 + lip * Math.max(0, 1 - t / 0.09);
    const top = foot + Math.max(2, h(t) - foot) * (0.12 + 0.88 * tail(t)); const y = foot + (top - foot) * Math.sin(a) ** 0.62 * (1 - lean * (x / w) * Math.min(1, t * 3)); return new THREE.Vector3(x * S, y * S, (t - 0.5) * long * S);
  };
}
// A mouse held like a hand to be shaken: a ridge with the thumb in a hollow on the left, and the fingers down a long slope on the right.
const RIDGE = new THREE.CatmullRomCurve3([[-37, 0], [-35, 9], [-25, 24], [-26, 46], [-25, 62], [-13, 74], [0, 70], [12, 52], [23, 31], [31, 13], [35, 0]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
const tall = curve([0.62, 0.79, 0.86, 0.91, 0.96, 0.99, 1, 0.97, 0.88, 0.7, 0.55, 0.36]); const wide = curve([0.42, 0.7, 0.84, 0.92, 0.97, 1, 1, 0.98, 0.92, 0.78, 0.64, 0.4]);
const upright = (t, u) => { const p = RIDGE.getPoint(u); return new THREE.Vector3(p.x * wide(t) * (0.25 + 0.75 * tail(t)) * S, (2 + p.y * tall(t) * (0.12 + 0.88 * tail(t))) * S, (t - 0.5) * 115 * S); };

export function drawMouse(g, p) {
  const form = FORMS[p.form]; const at = form ? shell(form) : upright; const dark = 0x15181b; const long = (form?.long || 115) * S;
  const add = (geometry, color, look) => { const m = finish(new THREE.Mesh(geometry, mat(color, look)), color, look); g.add(m); return m; };
  const out = (t, u) => { const e = 0.004; const a = at(Math.min(1, t + e), u).sub(at(Math.max(0, t - e), u)); const b = at(t, Math.min(1, u + e)).sub(at(t, Math.max(0, u - e))); const n = a.cross(b).normalize(); return Number.isFinite(n.x) ? n : new THREE.Vector3(0, 1, 0); };
  const on = (t, u, lift) => at(t, u).add(out(t, u).multiplyScalar(lift * S));
  // A piece of the shell from t0 to t1 and from u0 to u1, lifted off it. The whole shell is the largest piece.
  const patch = (t0, t1, u0, u1, lift, color, look, n = 8, k = 8) => {
    const spots = []; const sides = []; for (let i = 0; i <= n; i++) for (let j = 0; j <= k; j++) spots.push(...(lift ? on : at)(lift ? t0 + ((t1 - t0) * i) / n : 1 - (1 - i / n) ** 1.7, u0 + ((u1 - u0) * j) / k, lift && (i % n && j % k ? lift : -0.6)).toArray()); // its rim is sunk into the shell
    for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const a = i * (k + 1) + j; const b = a + k + 1; sides.push(a, b, a + 1, b, b + 1, a + 1); }
    const s = new THREE.BufferGeometry(); s.setAttribute('position', new THREE.Float32BufferAttribute(spots, 3)); s.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((spots.length / 3) * 2), 2)); s.setIndex(sides); s.computeVertexNormals(); return add(s, color, look);
  };
  const seam = (list, r = 0.55) => add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(list.map(([t, u]) => on(t, u, 0.1))), list.length * 5, r * S, 5), 0x07090a, { rough: 0.9 });
  const line = (t0, t1, u0, u1, n = 6) => Array.from({ length: n + 1 }, (_, i) => [t0 + ((t1 - t0) * i) / n, u0 + ((u1 - u0) * i) / n]);
  const look = { rough: p.form === 'travel' ? 0.32 : 0.48 }; const grip = new THREE.Color(p.color).multiplyScalar(0.55).getHex();
  patch(0, 1, 0, 1, 0, p.color, look, 40, 30);
  { const n = 30; const nose = [0, 1].map((t) => { const spots = [at(t, 0).lerp(at(t, 1), 0.5).toArray()]; const sides = []; for (let j = 0; j <= n; j++) spots.push(at(t, j / n).toArray()); for (let j = 1; j <= n; j++) sides.push(...(t ? [0, j + 1, j] : [0, j, j + 1])); const s = new THREE.BufferGeometry(); s.setAttribute('position', new THREE.Float32BufferAttribute(spots.flat(), 3)); s.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(spots.length * 2), 2)); s.setIndex(sides); s.computeVertexNormals(); return s; }); for (const s of nose) add(s, p.color, look); } // closed at the front and the back
  const [u0, uc, u1] = form ? [0.2, 0.5, 0.8] : [0.56, 0.7, 0.86]; const back = p.form === 'office' ? 0.44 : 0.47;
  seam(line(0.005, back, uc, uc)); seam(line(back, back, u0, u1, 10)); if (form) for (const u of [u0, u1]) seam(line(0.02, back, u, u)); // between the buttons, behind them and under them
  for (const [a, b] of [[0.02, 0.09], [0.91, 0.98]]) seam(line(0.1, 0.93, a, a, 14), b < 0.5 || form ? 0.45 : 0.3); // where the shell meets its base
  // The wheel stands in a dark slot, and only its top shows.
  patch(0.11, 0.34, uc - 0.03, uc + 0.03, 0.35, 0x07090a, { rough: 0.9 }, 10, 2); const hub = on(0.215, uc, form ? -7.4 : -7); const n = out(0.215, uc); const wheel = new THREE.Group(); wheel.position.copy(hub); wheel.rotation.z = -Math.atan2(n.x, n.y); g.add(wheel);
  disc(wheel, 12.5 * S, 7 * S, 0x23282c, 0, 0, 0, 28, { rough: 0.85 }).rotation.set(0, 0, Math.PI / 2); for (let i = 0; i < 24; i++) { const a = (i * Math.PI) / 12; box(wheel, 7.4 * S, 1.1 * S, 1.6 * S, 0x0b0d0e, 0, Math.cos(a) * 12.6 * S, Math.sin(a) * 12.6 * S, { rough: 0.9, round: 0 }).rotation.x = a; } disc(wheel, 7 * S, 7.6 * S, 0x8b979f, 0, 0, 0, 18, { metal: 0.8, rough: 0.35 }).rotation.set(0, 0, Math.PI / 2);
  if (p.form !== 'travel') patch(0.36, 0.42, uc - 0.035, uc + 0.035, 0.9, dark, { rough: 0.5 }, 4, 4); // changes the speed
  if (form?.side || !form) { const [a, b] = form ? [0.13, 0.235] : [0.3, 0.38]; for (const [t0, t1] of [[0.37, 0.505], [0.52, 0.655]]) patch(t0, t1, a, b, 1.3, dark, { rough: 0.35 }, 6, 5); }
  if (p.form === 'ergo' || p.form === 'office') patch(0.3, 0.8, p.form === 'ergo' ? 0.045 : 0.06, 0.12, 0.35, grip, { rough: 0.95 }, 14, 4); if (p.form === 'office') patch(0.3, 0.8, 0.88, 0.94, 0.35, grip, { rough: 0.95 }, 14, 4);
  // Holes in the back of the shell, to save weight. They get narrower with it.
  if (form?.holes) for (let i = 0; i < 11; i++) for (let j = -5; j <= 5; j++) { const t = 0.52 + i * 0.037; const u = 0.5 + (j + (i % 2) / 2) * 0.052; if (u < 0.25 || u > 0.75) continue; const h = disc(g, 1.75 * S, 0.5 * S, 0x050607, 0, 0, 0, 6, { rough: 0.95 }); h.position.copy(on(t, u, 0.02)); h.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), out(t, u)); }
  if (p.form === 'ball') { // the thumb rolls a ball, and the mouse stays where it is
    const spot = new THREE.Vector3(-31 * S, 33 * S, (0.43 - 0.5) * long); const ring = new THREE.TorusGeometry(17.6 * S, 2.6 * S, 10, 36); const r = add(ring, 0x0b0d0e, { rough: 0.6 }); r.position.copy(spot); r.lookAt(spot.clone().add(new THREE.Vector3(-0.75, 0.75, 0.05)));
    const s = add(new THREE.SphereGeometry(17 * S, 30, 20), 0xc2282d, { rough: 0.12, metal: 0.1 }); s.position.copy(spot).add(new THREE.Vector3(-0.045, 0.045, 0));
  }
  if (!p.wireless) {
    const z = -long / 2; const y = ((form?.lip || 10) + 3) * S; const boot = disc(g, 3.4 * S, 11 * S, 0x0f1214, 0, y, z - 4 * S, 12, { rough: 0.9 }); boot.rotation.x = Math.PI / 2;
    const path = new THREE.CatmullRomCurve3([[0, y, z], [0, y * 0.9, z - 0.12], [0.06, 0.03, z - 0.3], [0.3, 0.025, z - 0.46], [0.75, 0.025, z - 0.5]].map((v) => new THREE.Vector3(...v))); add(new THREE.TubeGeometry(path, 30, 1.7 * S, 8), dark, { rough: 0.9 });
  }
}
