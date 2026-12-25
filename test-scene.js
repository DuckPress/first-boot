// Run with: npm test. Starts the real scene.js with a pretend graphics card, and counts what it draws.
import assert from 'node:assert';
import { build } from 'esbuild';

// three.js is the real one, except for the two parts that talk to a graphics card.
const { outputFiles: [{ text }] } = await build({
  stdin: { contents: "export { createScene } from './src/scene.js'; export { saving, createSharpness } from './src/saving.js'; export * as R from './src/rules.js';", resolveDir: '.' }, bundle: true, write: false, format: 'esm', logLevel: 'error',
  plugins: [{ name: 'no-card', setup(b) {
    b.onResolve({ filter: /^three$/ }, (a) => (a.pluginData === 'real' ? undefined : { path: 'three', namespace: 'no-card' }));
    b.onResolve({ filter: /EffectComposer\.js$/ }, () => ({ path: 'composer', namespace: 'no-card' }));
    b.onLoad({ filter: /^three$/, namespace: 'no-card' }, async () => ({ contents: `export * from ${JSON.stringify((await b.resolve('three', { kind: 'import-statement', resolveDir: '.', pluginData: 'real' })).path)}; export const WebGLRenderer = globalThis.PretendRenderer; export class PMREMGenerator { fromScene() { return { texture: null }; } }`, resolveDir: '.' }));
    b.onLoad({ filter: /^composer$/, namespace: 'no-card' }, () => ({ contents: 'export class EffectComposer { constructor(renderer) { this.renderer = renderer; } addPass() {} setSize() {} setPixelRatio() {} render() { this.renderer.render(); } }' }));
  } }],
});

const brush = new Proxy(() => brush, { get: (_, key) => (key === Symbol.toPrimitive ? () => 0 : brush), set: () => true });
function listens(o) { const heard = []; o.addEventListener = (type, run) => heard.push([type, run]); o.removeEventListener = () => {}; o.fire = (type, e) => heard.filter(([t]) => t === type).forEach(([, run]) => run(e)); return o; }
let card = null;
globalThis.PretendRenderer = class {
  constructor({ canvas }) { this.domElement = canvas; this.shadowMap = {}; this.pictures = 0; this.ratio = 1; card = this; }
  setAnimationLoop(run) { this.loop = run; } render() { this.pictures++; } setPixelRatio(r) { this.ratio = r; } getPixelRatio() { return this.ratio; }
  setSize() {} clear() {} clearDepth() {} setRenderTarget() {} setViewport() {} getViewport() {} setScissor() {} setScissorTest() {} setClearColor() {} getClearColor() {} getClearAlpha() { return 1; }
};
Object.assign(globalThis, listens({}), { matchMedia: () => ({ matches: false }), devicePixelRatio: 1, ResizeObserver: class { observe() {} } });
globalThis.document = listens({ createElement: () => ({ getContext: () => brush, toDataURL: () => '' }), querySelector: () => null, pointerLockElement: null, exitPointerLock() {} });
const { createScene, saving, createSharpness, R } = await import(`data:text/javascript;base64,${Buffer.from(text).toString('base64')}`);

function start() {
  const canvas = listens({ style: {}, width: 1280, height: 720, clientWidth: 1280, clientHeight: 720, parentElement: { clientWidth: 1280, clientHeight: 720 }, getBoundingClientRect: () => ({ left: 0, top: 0, width: 1280, height: 720 }), setPointerCapture() {}, releasePointerCapture() {} });
  canvas.getRootNode = () => globalThis.document; canvas.ownerDocument = globalThis.document;
  const hovers = []; const done = []; const scene = createScene(canvas, { onAct: (t) => done.push(t), onMiss() {}, onHover: (h) => hovers.push(h), onGo() {}, onLook() {}, onPause() {}, onFrame() {}, onSound() {} });
  let now = performance.now(); const run = (seconds, each = 1000 / 60) => { const from = card.pictures; for (let t = 0; t < seconds * 1000; t += each) card.loop(now += each); return card.pictures - from; };
  scene.setQuality(true); scene.dress({ paint: 'teal', floor: 'boards', lamps: 'shades', owned: [] });
  // Says whether the shadows had to be drawn again, which happens whenever something was built.
  const built = (change) => { run(1); card.shadowMap.needsUpdate = false; change(); run(0.1); return card.shadowMap.needsUpdate; };
  return { scene, canvas, hovers, done, run, built };
}
let n = 5; const rng = () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 2 ** 32; };
const pc = R.randomPc(5, rng); const same = () => R.targets(pc, 'remove');

{ // Nothing is built again when nothing has changed, and everything that has changed is.
  const { scene, canvas, hovers, run, built } = start(); assert(card.shadowMap.enabled);
  scene.setView('bench', true); assert(run(1) >= 60, 'the bench is not drawn'); assert(built(() => scene.setPc(pc, same(), '', null)), 'the PC never arrived');
  assert(!built(() => scene.setPc(pc, same(), '', null)), 'the same PC was built again'); assert(built(() => { R.act({ tools: [], items: [] }, pc, same()[0]); scene.setPc(pc, same(), '', null); }), 'a turned screw does not show');
  const room = { pcs: [{ id: 3, box: 'crate' }], boxes: 1, shown: [pc] }; assert(built(() => scene.setRoom(room))); assert(!built(() => scene.setRoom({ ...room, pcs: [{ id: 3, box: 'crate' }] })), 'the same room was built again'); assert(built(() => scene.setRoom({ ...room, boxes: 2 })), 'a new parcel does not show');
  // However fast the mouse moves, it is looked up once for every picture.
  const at = scene.where(same()[0]); assert(at); hovers.length = 0; for (let i = 0; i < 20; i++) canvas.fire('pointermove', { clientX: at.x, clientY: at.y, buttons: 0, pointerType: 'mouse' }); run(0.01); assert.equal(hovers.length, 1); assert(hovers[0]?.target, 'the mouse does not find a screw');
  // At the desk a few pictures a second will do, but a photo paints over the screen, so the next one follows at once.
  scene.setView('desk', true); run(1); const few = run(2); assert(few >= 8 && few <= 20, `${few} pictures in two seconds at the desk`); run(0.02); scene.photo('pika60'); assert(run(0.01) >= 1, 'a photo stayed on the screen');
}
{ // A screw turns while it is held, and stops when the player is taken away from the bench.
  const { scene, done, run } = start(); scene.setView('bench', true); scene.setPc(pc, same(), '', null); run(1); const t = same().find((x) => x.kind === 'screw'); const { x, y } = scene.where(t);
  scene.startHold(t, x, y); run(1); assert.deepEqual(done, [t]); scene.startHold(t, x, y); run(0.1); scene.setView('door'); run(2); assert.equal(done.length, 1, 'a screw was turned after closing time');
}
{ // Compatibility mode: no shadows, half the pictures, and a smaller one only while the device is struggling.
  saving.on = true; const { run, scene } = start(); assert.equal(card.shadowMap.enabled, false); assert.equal(card.ratio, 0.75); scene.setView('bench', true); const half = run(2) / 2; assert(half >= 50 && half <= 64, `${half / 2} pictures a second`); // the room and the hands are drawn apart
  run(4); run(6, 90); assert(card.ratio < 0.75, 'a slow device gets no help'); run(60); assert.equal(card.ratio, 0.75, 'the picture stays small for ever');
}
{ // Stutters while loading do not count, trouble that comes back is met with more patience, and there is a limit both ways.
  const next = createSharpness(); const play = (ms, times) => { let r; let changes = 0; let was = null; for (let i = 0; i < times; i++) { r = next(ms); if (was !== null && r !== was) changes++; was = r; } return [r, changes]; };
  for (let i = 0; i < 8; i++) next(200); assert.deepEqual(play(33, 600), [0.75, 0]); assert.equal(play(90, 2000)[0], 0.45); assert.equal(play(33, 40000)[0], 0.75);
  let changes = 0; for (let i = 0; i < 40; i++) { changes += play(33, 1200)[1]; changes += play(60, 60)[1]; } assert(changes < 30, `the size changed ${changes} times`);
}
console.log('scene.js draws what has changed, and no more');
process.exit();
