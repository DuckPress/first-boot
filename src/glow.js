// What makes a lamp look lit. The picture is developed like film (ACES), which bleaches every strong colour, so a lamp cannot be made to glow by drawing
// it brighter: red turned to peach, and blue to white. Instead the light is worked out backwards from the colour that has to be seen, and a mark in the
// fourth channel of the picture, above 1, tells the glow pass how much of a halo to give it. Everything else in the shop has a 1 there.
import * as THREE from 'three';

const EXPOSURE = 1.95; // the same as toneMappingExposure in scene.js
const FROM_FILM = new THREE.Matrix3().set(1.60475, -0.53108, -0.07367, -0.10208, 1.10813, -0.00605, -0.00327, -0.07276, 1.07602).invert();
const TO_LIGHT = new THREE.Matrix3().set(0.59719, 0.35458, 0.04823, 0.076, 0.90834, 0.01566, 0.0284, 0.13383, 0.83777).invert();
const curve = (y) => { const a = 1 - 0.983729 * y; const b = 0.0245786 - 0.432951 * y; const c = -0.000090537 - 0.238081 * y; return (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a); };
const v = new THREE.Vector3(); const WHITE = new THREE.Color(1, 1, 1);
// Sets `out` to the light that ends up on the screen as `color`. The middle of a real lamp is a little paler than the light it gives.
export function lampLight(out, color, pale = 0.1) {
  out.copy(color).lerp(WHITE, pale); v.set(out.r, out.g, out.b).multiplyScalar(0.92).applyMatrix3(FROM_FILM);
  v.set(...v.toArray().map((x) => curve(Math.min(0.97, Math.max(0, x))))).applyMatrix3(TO_LIGHT).multiplyScalar(0.6 / EXPOSURE);
  return out.setRGB(v.x, v.y, v.z);
}
// The mark is the opacity. Nothing is mixed, so the lamp is as solid as before.
export const lampMaterial = () => new THREE.MeshBasicMaterial({ color: 0x20262b, transparent: true, blending: THREE.NoBlending });
export const markLamp = (material, halo) => { material.opacity = 1 + halo; };
// Glass that only adds light must leave the mark behind it alone.
export const ADD_ONLY = { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.SrcAlphaFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor, depthWrite: false };

// The glow pass of three.js starts by picking the bright spots by how bright they seem to the eye, in which blue counts for 7%. This picks what is marked, and
// whatever is brighter than white in any one colour. It looks at four places at once, and a single hot dot counts for less, so that small lamps do not flicker.
const PICK = `
  uniform sampler2D tDiffuse; uniform float luminosityThreshold; varying vec2 vUv;
  vec4 part( vec2 at ) {
    vec4 c = clamp( texture2D( tDiffuse, at ), 0.0, 64.0 ); float top = max( c.r, max( c.g, c.b ) ); float mark = clamp( c.a - 1.0, 0.0, 1.5 );
    vec3 light = c.rgb * max( mark * 1.6, smoothstep( luminosityThreshold, luminosityThreshold + 0.4, top ) ); return vec4( light, 1.0 ) / ( 1.0 + max( light.r, max( light.g, light.b ) ) );
  }
  void main() { vec2 s = 1.0 / vec2( textureSize( tDiffuse, 0 ) ); vec4 sum = part( vUv + s ) + part( vUv - s ) + part( vUv + vec2( s.x, - s.y ) ) + part( vUv + vec2( - s.x, s.y ) ); gl_FragColor = vec4( sum.rgb / sum.a, 1.0 ); }`;
// Halos are soft, so half the size does, at a third of the work. Every change of size goes through setSize.
export function improveGlow(bloom) {
  bloom.materialHighPassFilter.fragmentShader = PICK; bloom.materialHighPassFilter.needsUpdate = true;
  const full = bloom.setSize.bind(bloom); bloom.setSize = (w, h) => full(Math.max(2, Math.round(w / 2)), Math.max(2, Math.round(h / 2)));
  return bloom;
}

// Without the glow pass, a soft card in front of each lamp stands in for the halo. scene.js switches them.
export const halos = { on: false };
let soft = null;
function card() {
  if (soft) return soft;
  const n = 64; const data = new Uint8Array(n * n * 4);
  for (let i = 0; i < n * n; i++) { const x = Math.max(0, Math.abs((i % n) / (n - 1) * 2 - 1)); const y = Math.abs(Math.floor(i / n) / (n - 1) * 2 - 1); const k = Math.max(0, 1 - y) ** 2 * Math.min(1, Math.max(0, 1 - x) * 7); data.set([255, 255, 255, Math.round(k * 255)], i * 4); }
  soft = new THREE.DataTexture(data, n, n); soft.magFilter = soft.minFilter = THREE.LinearFilter; soft.needsUpdate = true; return soft;
}
// Only bars get one: a ring is small, and its light would lie over the blades. The card lies along the bar and faces whoever looks into the case.
export function addHalo(lamp) {
  const { width: w, height: h, depth: d } = lamp.geometry.parameters; if (!w || w < h * 3 || lamp.material.alphaMap) return null; // letters would drown in it
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.12, 0.62), new THREE.MeshBasicMaterial({ map: card(), opacity: 0.8, ...ADD_ONLY })); m.position.z = d / 2 + 0.02; m.raycast = () => {}; m.renderOrder = 2; m.name = 'halo'; lamp.add(m); return m;
}
