// How surfaces catch the light: raised grain, scratches, and patches worn smooth or smudged by hands.
import * as THREE from 'three';
import { texture } from './textures.js';

// Every painted or plain surface in the game. Its shine varies a little from place to place, so nothing looks freshly moulded.
const NOISE = `
  varying vec3 vSpot;
  float dots( vec3 p ) { p = fract( p * 0.3183099 + 0.1 ); p *= 17.0; return fract( p.x * p.y * p.z * ( p.x + p.y + p.z ) ); }
  float cloud( vec3 x ) {
    vec3 i = floor( x ); vec3 f = fract( x ); f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( mix( dots( i ), dots( i + vec3( 1, 0, 0 ) ), f.x ), mix( dots( i + vec3( 0, 1, 0 ) ), dots( i + vec3( 1, 1, 0 ) ), f.x ), f.y ),
      mix( mix( dots( i + vec3( 0, 0, 1 ) ), dots( i + vec3( 1, 0, 1 ) ), f.x ), mix( dots( i + vec3( 0, 1, 1 ) ), dots( i + vec3( 1, 1, 1 ) ), f.x ), f.y ), f.z );
  }`;
const WEAR = `
  float smear = cloud( vSpot * 2.7 ) * 0.62 + cloud( vSpot * 7.1 + 9.0 ) * 0.38;
  float grainSize = length( fwidth( vSpot ) ); // the fine marks would flicker from across the room, and turn to blocks right up close
  float closeUp = smoothstep( 0.005, 0.012, grainSize ) * ( 1.0 - smoothstep( 0.012, 0.05, grainSize ) );
  roughnessFactor = clamp( roughnessFactor + ( smear - 0.5 ) * mix( 0.34, 0.16, smoothstep( 0.2, 0.6, roughnessFactor ) ) + ( cloud( vSpot * vec3( 46.0, 46.0, 11.0 ) ) - 0.5 ) * 0.2 * closeUp, 0.04, 1.0 );`;
export class Surface extends THREE.MeshStandardMaterial {
  onBeforeCompile(shader) {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSpot;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSpot = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${NOISE}`).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${WEAR}`);
  }
  customProgramCacheKey() { return 'surface'; }
}

// How deep each texture's marks are, and how its shine follows them. `v` is how light a spot is against its surroundings,
// `c` is a slow cloud, both about -1 to 1. The answer is a share of the surface's roughness.
const RELIEF = {
  wood: [1.5, (v, c) => 0.8 - v * 0.9 + c * 0.16], floor: [2.4, (v, c) => 0.84 - v * 0.8 + c * 0.22], herringbone: [2, (v, c) => 0.76 - v * 0.9 + c * 0.26],
  plaster: [1.6, (v, c) => 0.92 + c * 0.08], concrete: [1, (v, c) => 0.72 + c * 0.4 - v * 0.5], lino: [0.9, (v, c) => 0.74 + c * 0.32], metal: [0.5, (v, c) => 0.76 - v * 2.2 + c * 0.3],
  rubber: [1.1, (v, c) => 0.88 + c * 0.12], card: [1.4, () => 0.95], board: [1.7, (v, c) => 0.74 - v * 0.8 + c * 0.1], fins: [2.6, (v) => 0.8 - v * 0.4],
};
export const EVEN = 0.8; // the middle of those shares

const cache = {};
// Raised and shiny parts, worked out from the picture itself, so grain and grooves line up with what you see.
export function relief(name, base) {
  // The same marks are painted whatever the colour, except on motherboards.
  const key = name === 'board' ? `board:${base}` : name;
  if (key in cache) return cache[key];
  const picture = texture(name, base).image;
  if (!RELIEF[name] || typeof ImageData === 'undefined' || !picture?.width) return (cache[key] = {});
  const [deep, shine] = RELIEF[name]; const k = Math.min(1, 640 / Math.max(picture.width, picture.height));
  const w = Math.round(picture.width * k); const h = Math.round(picture.height * k);
  const read = (iw, ih) => { const c = document.createElement('canvas'); c.width = iw; c.height = ih; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(picture, 0, 0, iw, ih); const { data } = g.getImageData(0, 0, iw, ih); const out = new Float32Array(iw * ih); for (let i = 0; i < out.length; i++) out[i] = (data[i * 4] * 0.3 + data[i * 4 + 1] * 0.59 + data[i * 4 + 2] * 0.11) / 255; return out; };
  const light = read(w, h); const S = 24; const wide = read(S, S); // the same picture, tiny, is a cheap blur
  const soft = (x, y) => { const fx = (x / w) * S - 0.5; const fy = (y / h) * S - 0.5; const ix = Math.floor(fx); const iy = Math.floor(fy); const u = fx - ix; const v = fy - iy; const at = (a, b) => wide[((b + S) % S) * S + ((a + S) % S)]; return (at(ix, iy) * (1 - u) + at(ix + 1, iy) * u) * (1 - v) + (at(ix, iy + 1) * (1 - u) + at(ix + 1, iy + 1) * u) * v; };
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const G = 9; const grid = Array.from({ length: G * G * 2 }, rnd);
  const cloud = (x, y) => { let sum = 0; for (const [cells, from, part] of [[4, 0, 0.6], [9, G * G, 0.4]]) { const fx = (x / w) * cells; const fy = (y / h) * cells; const ix = Math.floor(fx); const iy = Math.floor(fy); let u = fx - ix; let v = fy - iy; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const at = (a, b) => grid[from + (b % cells) * G + (a % cells)]; sum += part * ((at(ix, iy) * (1 - u) + at(ix + 1, iy) * u) * (1 - v) + (at(ix, iy + 1) * (1 - u) + at(ix + 1, iy + 1) * u) * v); } return sum * 2 - 1; };
  const bumps = new ImageData(w, h); const sheen = new ImageData(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x; const at = (a, b) => light[((b + h) % h) * w + ((a + w) % w)];
    const dx = (at(x - 1, y) - at(x + 1, y)) * deep; const dy = (at(x, y + 1) - at(x, y - 1)) * deep; const len = Math.hypot(dx, dy, 1);
    bumps.data.set([(dx / len) * 127.5 + 127.5, (dy / len) * 127.5 + 127.5, 127.5 / len + 127.5, 255], i * 4);
    const r = Math.max(0, Math.min(1, shine(light[i] - soft(x, y), cloud(x, y)))) * 255; sheen.data.set([r, r, r, 255], i * 4);
  }
  const make = (data) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(data, 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  return (cache[key] = { normalMap: make(bumps), roughnessMap: make(sheen) });
}
