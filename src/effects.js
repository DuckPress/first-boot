// Three things high quality adds to the light: corners that darken where surfaces meet, sunbeams in the dusty air, and shadows that blur the further they fall.
import * as THREE from 'three';
import { Pass, FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';

// ---------- Ambient occlusion ----------

const QUAD = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const PLACE = `
  uniform sampler2D tDepth; uniform mat4 unproject; uniform vec2 size; varying vec2 vUv;
  vec3 place(vec2 at) { vec4 p = unproject * vec4(vec3(at, textureLod(tDepth, at, 0.0).x) * 2.0 - 1.0, 1.0); return p.xyz / p.w; }`;
// Looks at spots around each pixel, close together near the middle, and asks how much of the view above the surface they block.
const LOOK = `${PLACE}
  uniform float zoom;
  const float REACH = 2.0; const int SPOTS = 14;
  vec3 facing(vec3 p) {
    vec2 s = 1.0 / size;
    vec3 a = place(vUv + vec2(s.x, 0.0)) - p; vec3 b = p - place(vUv - vec2(s.x, 0.0)); vec3 c = place(vUv + vec2(0.0, s.y)) - p; vec3 d = p - place(vUv - vec2(0.0, s.y));
    return normalize(cross(abs(a.z) < abs(b.z) ? a : b, abs(c.z) < abs(d.z) ? c : d)); // the flatter side of an edge
  }
  void main() {
    if (texture2D(tDepth, vUv).x > 0.99999) { gl_FragColor = vec4(1.0); return; }
    vec3 p = place(vUv); vec3 n = facing(p);
    float turn = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.2831853;
    float wide = min(zoom * REACH / -p.z, size.y * 0.22); float blocked = 0.0;
    for (int i = 0; i < SPOTS; i++) {
      float k = (float(i) + 0.5) / float(SPOTS); float angle = turn + k * 31.4159;
      vec3 v = place(vUv + vec2(cos(angle), sin(angle)) * pow(k, 1.6) * wide / size) - p;
      float far = dot(v, v); float fade = max(0.0, 1.0 - far / (REACH * REACH));
      blocked += fade * fade * max(0.0, dot(v, n) - 0.0025 * -p.z) / (sqrt(far) + 0.015);
    }
    gl_FragColor = vec4(vec3(clamp(1.0 - blocked * 5.4 / float(SPOTS), 0.0, 1.0)), 1.0);
  }`;
// Smooths away the grain, without letting one object's shade run on to the next.
const SMOOTH = `${PLACE}
  uniform sampler2D tShade; uniform vec2 along;
  void main() {
    float z = place(vUv).z; float sum = 0.0; float weight = 0.0;
    for (int i = -3; i <= 3; i++) { vec2 at = vUv + along * float(i) / size; float w = exp(-float(i * i) * 0.13) * max(0.0, 1.0 - abs(place(at).z - z) / (0.02 * -z + 0.03)) + 0.0001; sum += texture2D(tShade, at).x * w; weight += w; }
    gl_FragColor = vec4(vec3(sum / weight), 1.0);
  }`;
// Walks from the eye to whatever is seen, and asks the sun's shadow map at each step whether the air there is lit.
// Whatever stands in the light, from the bars of the window to a PC on its plinth, cuts its own dark line through the beam.
const RAYS = `${PLACE}
  uniform sampler2DShadow tSun; uniform mat4 toWorld; uniform mat4 toSun; uniform vec3 eye; uniform vec3 sunWay; uniform float wall;
  const int STEPS = 20;
  void main() {
    vec3 far = ( toWorld * vec4( place( vUv ), 1.0 ) ).xyz - eye; vec3 from = eye;
    // From the pavement, only the air behind the glass has dust in it.
    if ( eye.x > - wall ) { if ( eye.x + far.x > - wall ) { gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 ); return; } float skip = ( - wall - eye.x ) / far.x; from += far * skip; far *= 1.0 - skip; }
    // Someone who stands at the window looks out of it, and past the dust.
    float dust = from.x + far.x < wall - 0.5 ? mix( 0.22, 0.75, smoothstep( 4.0, 20.0, eye.x - wall ) ) : 1.0;
    if ( from.x + far.x < wall ) far *= ( wall - from.x ) / far.x; // the air outside is not dusty
    if ( from.x + far.x > - wall + 0.01 ) far *= ( - wall - from.x ) / far.x; // nor is it beyond the door, in the wall across
    float len = length( far ); vec3 way = far / len; len = min( len, 32.0 );
    float start = fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ); float lit = 0.0;
    for ( int i = 0; i < STEPS; i ++ ) { vec4 c = toSun * vec4( from + way * len * ( float( i ) + start ) / float( STEPS ), 1.0 ); lit += textureLod( tSun, vec3( c.xy / c.w, c.z / c.w - 0.002 ), 0.0 ); }
    float toward = dot( way, sunWay ); // dust glows most when you look towards the light
    gl_FragColor = vec4( vec3( min( 1.0, lit / float( STEPS ) * len * 0.05 * ( 0.6 + 0.5 * max( 0.0, toward ) ) ) * dust ), 1.0 );
  }`;
// Lamps and lit screens make their own light, so they are left alone.
const APPLY = `
  uniform sampler2D tColor; uniform sampler2D tShade; uniform sampler2D tRays; uniform vec3 beam; uniform float strength; varying vec2 vUv;
  void main() { vec4 c = texture2D(tColor, vUv); float glow = smoothstep(0.7, 1.3, max(c.r, max(c.g, c.b))); gl_FragColor = vec4(c.rgb * mix(1.0, texture2D(tShade, vUv).x, strength * (1.0 - glow)) + beam * texture2D(tRays, vUv).x, c.a); }`;

export class CornerPass extends Pass {
  // `sun` is the light that comes in at the window, and `wall` the x of the wall that window is in.
  constructor(camera, sun, wall) {
    super();
    this.camera = camera; this.sun = sun; this.size = new THREE.Vector2(1, 1);
    const make = (fragmentShader, more = {}) => new THREE.ShaderMaterial({ vertexShader: QUAD, fragmentShader, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending, uniforms: { tDepth: { value: null }, unproject: { value: new THREE.Matrix4() }, size: { value: this.size }, ...more } });
    this.look = make(LOOK, { zoom: { value: 1 } }); this.smooth = make(SMOOTH, { tShade: { value: null }, along: { value: new THREE.Vector2() } }); this.apply = make(APPLY, { tColor: { value: null }, tShade: { value: null }, tRays: { value: null }, beam: { value: new THREE.Color(0) }, strength: { value: 1 } });
    this.rays = make(RAYS, { tSun: { value: null }, toWorld: { value: new THREE.Matrix4() }, toSun: { value: new THREE.Matrix4() }, eye: { value: new THREE.Vector3() }, sunWay: { value: new THREE.Vector3() }, wall: { value: wall } });
    const flat = () => new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });
    this.a = flat(); this.b = flat(); this.c = flat(); this.quad = new FullScreenQuad();
  }
  // Drawn at half size: the shade is soft anyway, and this is a quarter of the work.
  set strength(k) { this.apply.uniforms.strength.value = k; }
  setSize(...full) { const [w, h] = full.map((x) => Math.max(1, Math.ceil(x / 2))); this.size.set(w, h); this.a.setSize(w, h); this.b.setSize(w, h); this.c.setSize(w, h); }
  render(renderer, writeBuffer, readBuffer) {
    const { camera, quad, look, smooth, apply, a, b, c, sun, rays } = this;
    const draw = (material, to) => { quad.material = material; renderer.setRenderTarget(to); quad.render(renderer); };
    for (const m of [look, smooth, rays]) { m.uniforms.tDepth.value = readBuffer.depthTexture; m.uniforms.unproject.value.copy(camera.projectionMatrixInverse); }
    look.uniforms.zoom.value = this.size.y / (2 * Math.tan((camera.fov * Math.PI) / 360));
    // Smooths what is in `to`, along and then across, by way of `b`.
    const soften = (to) => { smooth.uniforms.tShade.value = to.texture; smooth.uniforms.along.value.set(1, 0); draw(smooth, b); smooth.uniforms.tShade.value = b.texture; smooth.uniforms.along.value.set(0, 1); draw(smooth, to); };
    draw(look, a); soften(a);
    const bright = sun.shadow.map && sun.intensity > 0.15 ? sun.intensity : 0; apply.uniforms.beam.value.copy(sun.color).multiplyScalar(bright * 0.24);
    if (bright) { // nothing to see at night or in the rain, so nothing to work out
      const u = rays.uniforms; u.tSun.value = sun.shadow.map.depthTexture; u.toSun.value.copy(sun.shadow.matrix); u.toWorld.value.copy(camera.matrixWorld); u.eye.value.setFromMatrixPosition(camera.matrixWorld); u.sunWay.value.copy(sun.position).sub(sun.target.position).normalize();
      draw(rays, c); soften(c);
    }
    apply.uniforms.tColor.value = readBuffer.texture; apply.uniforms.tShade.value = a.texture; apply.uniforms.tRays.value = c.texture; draw(apply, this.renderToScreen ? null : writeBuffer);
  }
}

// ---------- Shadows that soften with distance ----------

// three.js blurs every shadow by the same amount. This first finds roughly how far away the thing casting the shadow is,
// by asking whether anything still blocks the light when the spot is moved nearer to it, and then blurs by that distance.
// A light asks for it with one of these as its shadow radius. The numbers in the shader are the reach of the two shadow cameras in room.js.
export const SOFT = { sun: 100, lamp: 200 };
export const REACH = { sun: { near: 1, far: 90, wide: 44, high: 48 }, lamp: { near: 2, far: 24, angle: 0.72 } };
const { sun: S, lamp: L } = REACH;
const n = (x) => x.toFixed(5);
const SOFTEN = `
  float lightFacing = 1.0; // above 0 when the surface faces the light being looked at
  // Graphics drivers often work out both sides of a short "if", so work is skipped here by giving loops nothing to do.
  float softShadow( sampler2DShadow map, vec3 c, bool sun ) {
    float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
    float d = sun ? ${n(S.near)} + c.z * ${n(S.far - S.near)} : ${n(L.near * L.far)} / ( ${n(L.far)} - c.z * ${n(L.far - L.near)} );
    vec2 unit = sun ? vec2( ${n(1 / S.wide)}, ${n(1 / S.high)} ) : vec2( ${n(1 / (2 * Math.tan(L.angle)))} / d );
    #define DEPTH_AT( x ) ( sun ? ( ( x ) - ${n(S.near)} ) / ${n(S.far - S.near)} : ${n(L.far)} * ( ( x ) - ${n(L.near)} ) / ( ( x ) * ${n(L.far - L.near)} ) )
    #define BLUR( a ) ( sun ? 0.034 * ( a ) : 0.42 * ( a ) / max( d - ( a ), 1.0 ) )
    float found = 0.0; float away = 0.0;
    vec4 steps = sun ? vec4( 0.15, 0.7, 2.8, 10.0 ) : vec4( 0.12, 0.5, 1.8, 5.0 ); vec4 gaps = vec4( steps.x, steps.yzw - steps.xyz );
    int levels = lightFacing > 0.0 ? 4 : 0;
    for ( int j = 0; j < levels; j ++ ) {
      int k = 3 - j;
      float a = min( steps[ k ], d - ${n(S.near)} - ${n(L.near - S.near)} * float( ! sun ) );
      vec2 spread = vogelDiskSample( 1, 2, phi + float( k ) * 1.7 ) * BLUR( a * 1.7 ) * unit; float z = DEPTH_AT( d - a );
      found = max( found, 1.0 - 0.5 * ( textureLod( map, vec3( c.xy + spread, z ), 0.0 ) + textureLod( map, vec3( c.xy - spread, z ), 0.0 ) ) );
      away += gaps[ k ] * found;
    }
    float wide = max( found > 0.0 ? BLUR( away / found * 1.25 ) : 0.0, 0.02 );
    float z = DEPTH_AT( d - wide * 1.4 ); float light = 0.0;
    for ( int i = 0; i < levels; i ++ ) light += textureLod( map, vec3( c.xy + vogelDiskSample( i + 8, 12, phi ) * wide * unit, z ), 0.0 );
    bool plain = ( light > 3.99 && found == 0.0 ) || ( light < 0.01 && found > 0.99 ) || levels == 0; // clearly lit, clearly dark, or facing away
    int more = plain ? 0 : 8;
    for ( int i = 0; i < more; i ++ ) light += textureLod( map, vec3( c.xy + vogelDiskSample( i, 12, phi ) * wide * unit, z ), 0.0 );
    return plain ? light * 0.25 : light / 12.0;
  }
`;
// The picture a shadow is looked up in. three.js would make one with 32 bits for each spot, which weak graphics chips compare very slowly:
// on an Intel UHD 630 the same shadows with 16 bits take a quarter off the whole frame. It is made here first, and three.js uses what it finds.
export function shadowMap(size) {
  const depthTexture = new THREE.DepthTexture(size, size, THREE.UnsignedShortType); depthTexture.compareFunction = THREE.LessEqualCompare; depthTexture.minFilter = depthTexture.magFilter = THREE.LinearFilter;
  return new THREE.WebGLRenderTarget(size, size, { depthTexture });
}

let patched = false;
export function softenShadows() {
  if (patched) return;
  const code = THREE.ShaderChunk.shadowmap_pars_fragment; const start = 'float getShadow( sampler2DShadow'; const test = 'if ( frustumTest ) {';
  if (!code.includes(start) || !code.includes(test) || !code.includes('vogelDiskSample')) { console.warn('Shadows keep one softness: three.js has changed how it draws them.'); return; }
  patched = true;
  THREE.ShaderChunk.lights_fragment_begin = THREE.ShaderChunk.lights_fragment_begin.replace(/(directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\()/g, 'lightFacing = directLight.visible && directLight.color.r + directLight.color.g > 0.002 ? dot( geometryNormal, directLight.direction ) : 0.0;\n\t\t$1');
  THREE.ShaderChunk.shadowmap_pars_fragment = code.replace(start, `${SOFTEN}\n${start}`).replace(test, `if ( frustumTest && shadowRadius > 50.0 ) { shadow = softShadow( shadowMap, shadowCoord.xyz, shadowRadius < 150.0 ); } else ${test}`);
}
