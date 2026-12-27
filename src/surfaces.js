// How surfaces catch the light: raised grain, scratches, and patches worn smooth or smudged by hands.
import * as THREE from 'three';
import { texture } from './textures.js';
import { saving } from './saving.js';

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
    if (saving.on) return;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vSpot;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSpot = position;');
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${NOISE}`).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${WEAR}`);
  }
  customProgramCacheKey() { return saving.on ? 'plain' : 'surface'; }
}

// How deep each texture's marks are, and how its shine follows them. `v` is how light a spot is against its surroundings,
// `c` is a slow cloud, both about -1 to 1. The answer is a share of the surface's roughness.
const RELIEF = {
  wood: [1.5, (v, c) => 0.8 - v * 0.9 + c * 0.16], floor: [2.4, (v, c) => 0.84 - v * 0.8 + c * 0.22], herringbone: [2, (v, c) => 0.76 - v * 0.9 + c * 0.26],
  plaster: [1.6, (v, c) => 0.92 + c * 0.08], concrete: [1, (v, c) => 0.72 + c * 0.4 - v * 0.5], lino: [0.9, (v, c) => 0.74 + c * 0.32], metal: [0.5, (v, c) => 0.76 - v * 2.2 + c * 0.3],
  rubber: [1.1, (v, c) => 0.88 + c * 0.12], card: [1.4, () => 0.95], board: [1.7, (v, c) => 0.74 - v * 0.8 + c * 0.1], fins: [2.6, (v) => 0.8 - v * 0.4], holes: [1.2, (v) => 0.8 - v * 0.2],
};
export const EVEN = 0.8; // the middle of those shares

// A small picture stretched over a line of the large one. `ease` rounds off the steps, and `wrap` says how many cells there are before it repeats.
const SOFT = 24;
function stretch(long, cells, middle, ease) {
  const at = new Int32Array(long); const on = new Int32Array(long); const k = new Float64Array(long);
  for (let i = 0; i < long; i++) { const f = (i / long) * cells - middle; const n = Math.floor(f); const u = f - n; at[i] = (n + cells) % cells; on[i] = (n + 1 + cells) % cells; k[i] = ease ? u * u * (3 - 2 * u) : u; }
  return { at, on, k };
}
// The slopes and the shine of a picture, from how light each spot is. This is most of the wait at the start, so it works a line at a time
// and makes nothing along the way. `wide` is the same picture, tiny, which is a cheap blur.
export function marks(light, wide, w, h, deep, shine) {
  const bumps = new Uint8ClampedArray(w * h * 4); const sheen = new Uint8ClampedArray(w * h * 4);
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const G = 9; const grid = Array.from({ length: G * G * 2 }, rnd);
  // Each layer is a grid, how many cells it has, how many there are to a row, and how much it counts for.
  const layers = [[wide, SOFT, SOFT, 0.5, false], [grid.slice(0, G * G), 4, G, 0, true], [grid.slice(G * G), 9, G, 0, true]].map(([from, cells, row, middle, ease]) => ({ from, cells, row, x: stretch(w, cells, middle, ease), y: stretch(h, cells, middle, ease), line: new Float64Array(cells) }));
  const [blur, big, small] = layers; const read = ({ x, line }, i) => line[x.at[i]] * (1 - x.k[i]) + line[x.on[i]] * x.k[i];
  for (let y = 0; y < h; y++) {
    for (const { from, cells, row, y: v, line } of layers) for (let c = 0; c < cells; c++) line[c] = from[v.at[y] * row + c] * (1 - v.k[y]) + from[v.on[y] * row + c] * v.k[y];
    const up = ((y - 1 + h) % h) * w; const here = y * w; const down = ((y + 1) % h) * w;
    for (let x = 0; x < w; x++) {
      const i = here + x; const o = i * 4;
      const dx = (light[here + (x ? x - 1 : w - 1)] - light[here + (x + 1 < w ? x + 1 : 0)]) * deep; const dy = (light[down + x] - light[up + x]) * deep; const n = 127.5 / Math.sqrt(dx * dx + dy * dy + 1);
      bumps[o] = dx * n + 127.5; bumps[o + 1] = dy * n + 127.5; bumps[o + 2] = n + 127.5; bumps[o + 3] = 255;
      const cloud = (read(big, x) * 0.6 + read(small, x) * 0.4) * 2 - 1;
      sheen[o] = sheen[o + 1] = sheen[o + 2] = Math.max(0, Math.min(1, shine(light[i] - read(blur, x), cloud))) * 255; sheen[o + 3] = 255;
    }
  }
  return { bumps, sheen };
}

const cache = {};
// Raised and shiny parts, worked out from the picture itself, so grain and grooves line up with what you see.
export function relief(name, base) {
  // The same marks are painted whatever the colour, except on motherboards.
  const key = name === 'board' ? `board:${base}` : name;
  if (key in cache) return cache[key];
  if (saving.on) return {};
  const picture = texture(name, base).image;
  if (!RELIEF[name] || typeof ImageData === 'undefined' || !picture?.width) return (cache[key] = {});
  const [deep, shine] = RELIEF[name]; const k = Math.min(1, 640 / Math.max(picture.width, picture.height));
  const w = Math.round(picture.width * k); const h = Math.round(picture.height * k);
  const read = (iw, ih) => { const c = document.createElement('canvas'); c.width = iw; c.height = ih; const g = c.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(picture, 0, 0, iw, ih); const { data } = g.getImageData(0, 0, iw, ih); const out = new Float32Array(iw * ih); for (let i = 0; i < out.length; i++) out[i] = (data[i * 4] * 0.3 + data[i * 4 + 1] * 0.59 + data[i * 4 + 2] * 0.11) / 255; return out; };
  const { bumps, sheen } = marks(read(w, h), read(SOFT, SOFT), w, h, deep, shine);
  const make = (data) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').putImageData(new ImageData(data, w, h), 0, 0); const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  return (cache[key] = { normalMap: make(bumps), roughnessMap: make(sheen) });
}
