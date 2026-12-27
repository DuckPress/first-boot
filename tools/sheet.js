// The page behind sheet.html. ?cases boards chips power gpu gpu2 coolers fans loop desk pcs, or ?ids=tower,gale for a few parts, and &from=-0.4,-0.5,1 for another view.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { model } from '../src/models.js';
import { PARTS } from '../src/parts.js';
import { createPcView } from '../src/pcview.js';
import * as R from '../src/rules.js';

const W = 1280; const H = 700; const r = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true }); r.setSize(W, H); r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.1; r.setClearColor(0xdfe5e9); r.autoClear = false;
const page = document.createElement('div'); page.style.cssText = `position:relative;width:${W}px;height:${H}px`; document.body.append(page); page.append(r.domElement);
const s = new THREE.Scene(); s.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment()).texture; s.environmentIntensity = 0.55; const sun = new THREE.DirectionalLight(0xffffff, 2); sun.position.set(-3, 5, 6); s.add(sun);
const of = (...types) => Object.keys(PARTS).filter((id) => types.includes(PARTS[id].type)); const below = [-0.4, -0.55, 1]; // fans on a card face down
const SHEETS = { cases: [of('case'), [0.95, 0.35, 0.75]], boards: [of('board'), [-0.12, 0.1, 1]], chips: [of('cpu', 'ram', 'ssd', 'hdd', 'screen'), [-0.5, 0.4, 1]], power: [of('psu', 'card', 'hub', 'sleeve'), [0.6, 0.4, 1]], gpu: [of('gpu').slice(0, 15), below], gpu2: [of('gpu').slice(15), below], coolers: [of('cooler'), [-0.55, 0.45, 1]], fans: [of('fan', 'strip'), [-0.35, 0.25, 1]], loop: [of('rad', 'pump', 'tank', 'fits', 'tube'), [-0.45, 0.35, 1]], desk: [of('keyboard', 'mouse', 'headset'), [-0.45, 0.8, 0.75]], gear: [of('amp', 'mic', 'monitor', 'gadget', 'arm', 'camera', 'speakers', 'beside', 'paste', 'half', 'hen'), [-0.45, 0.5, 1]] };
const none = { card1: null, card2: null, hdd: null, screen: null, hub: null, fan1: null, fan2: null, fan3: null, strip1: null, strip2: null, strip3: null, sleeves: null }; const itx = { board: 'flinti', cpu: 'volt3', ram1: 'flux16', ram2: null, psu: 'brick450s', gpu: 'pika60', cooler: 'puck' };
const PCS = { 'ATX, air': { case: 'gust', board: 'basalt', cpu: 'volt5', ram1: 'flux16', ram2: 'flux16', psu: 'brick750', gpu: 'tiger90', cooler: 'tower', fan1: 'gale', fan2: 'gale', card2: 'nightjar', hdd: 'cellar4' }, 'ATX, loop': { case: 'arctic', board: 'veil', cpu: 'volt7', ram1: 'flux16', ram2: 'flux16', psu: 'brick1000', gpu: 'lynx80w', cooler: 'limpet', rad1: 'weir360', rad2: 'weir240', pump: 'otter', tank: 'pickle', fits: 'collar14', tube: 'icicle14' }, mATX: { case: 'bramble', board: 'flintm', cpu: 'volt5', ram1: 'flux16', ram2: null, psu: 'brick750', gpu: 'lynx70', cooler: 'drift240', fan1: 'gale' }, ITX: { ...itx, case: 'satchel', cpu: 'volt5', cooler: 'stubby', fan1: 'gale' }, Console: { ...itx, case: 'paperback' }, Sandwich: { ...itx, case: 'toastie' } };
const ask = new URLSearchParams(location.search); const which = [...ask.keys()][0] || 'cases'; const ids = ask.get('ids')?.split(','); const cells = [];
if (which === 'pcs') for (const [name, plan] of Object.entries(PCS)) {
  let pc = null; for (let i = 0; i < 300 && !pc; i++) pc = R.withParts(R.randomPc(1, Math.random), { ...none, ...plan }); const g = new THREE.Group();
  if (pc) { Object.assign(pc, { dust: Array(6).fill(false), tidy: true, panel: { on: false, screws: [true, true] }, coolant: { ...pc.coolant, color: 'cyan' } }); createPcView(g, { still: true, desk: false }).set(pc); } cells.push([pc ? name : `${name}: no PC`, g, [-0.12, 0.12, 1]]);
} else {
  const [list, view] = ids ? [ids, below] : SHEETS[which];
  for (const id of list) { const g = new THREE.Group(); g.add(PARTS[id].type === 'case' ? model('shelf', id) : model(null, id, PARTS[id].rad ? 'top' : undefined)); g.traverse((o) => { if (o.name === 'lamp') { const { alphaMap, alphaTest } = o.material; o.material = new THREE.MeshBasicMaterial({ color: 0x59cfff, alphaMap, alphaTest }); } }); cells.push([PARTS[id].name, g, view]); }
}
const from = ask.get('from')?.split(',').map(Number); const cols = which === 'pcs' ? 3 : Math.ceil(Math.sqrt(cells.length * 1.6)); const [cw, ch] = [W / cols, H / Math.ceil(cells.length / cols)]; r.clear(); r.setScissorTest(true);
cells.forEach(([name, g, view], i) => {
  s.add(g); g.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(g); const mid = b.getCenter(new THREE.Vector3()); const size = b.getSize(new THREE.Vector3()).length() || 1; const cam = new THREE.PerspectiveCamera(24, cw / ch, 0.01, 200); cam.position.copy(mid).add(new THREE.Vector3(...(from || view)).normalize().multiplyScalar(2.15 * size * Math.max(1, ch / cw))); cam.lookAt(mid);
  const x = (i % cols) * cw; const y = H - ch * (Math.floor(i / cols) + 1); r.setViewport(x, y, cw, ch); r.setScissor(x, y, cw, ch); r.render(s, cam); s.remove(g); const t = document.createElement('span'); t.textContent = name; t.style.cssText = `position:absolute;left:${x + 6}px;top:${H - y - ch + 4}px;font:600 12px sans-serif;color:#111`; page.append(t);
});
