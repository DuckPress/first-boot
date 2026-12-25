// Run with: npm test. Starts the real main.js on a stand-in page, without the 3D view, and plays through a first day with its buttons.
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import * as R from './src/rules.js';

const { outputFiles: [{ text: code }] } = await build({ entryPoints: ['src/main.js'], bundle: true, write: false, format: 'iife', logLevel: 'error',
  plugins: [{ name: 'no-3d', setup(b) { b.onResolve({ filter: /^\.\/scene\.js$/ }, () => ({ path: 'scene', namespace: 'no-3d' })); b.onLoad({ filter: /.*/, namespace: 'no-3d' }, () => ({ contents: 'export const createScene = (canvas, on) => globalThis.pretendScene(on);' })); } }] });
const page = readFileSync('index.html', 'utf8');
const pause = (ms) => new Promise((done) => setTimeout(done, ms));
async function until(ok, what) { for (let i = 0; i < 300; i++) { if (ok()) return; await pause(10); } assert.fail(`waited too long for ${what}`); }

function listens(o) {
  const heard = [];
  o.addEventListener = (type, run, how) => heard.push({ type, run, once: !!how?.once });
  o.fire = (type, e = {}) => { for (const h of heard.filter((x) => x.type === type)) { if (h.once) heard.splice(heard.indexOf(h), 1); h.run({ type, target: o, preventDefault() {}, ...e }); } };
  return o;
}
const element = () => listens({ hidden: false, open: false, innerHTML: '', textContent: '', className: '', returnValue: '', dataset: {}, clientWidth: 1200, clientHeight: 700, style: { setProperty() {} }, classList: { add() {}, remove() {}, toggle() {} },
  setAttribute() {}, focus() {}, querySelector: element, querySelectorAll: () => [],
  showModal() { this.open = true; }, close(value) { if (!this.open) return; this.open = false; this.returnValue = value; setTimeout(() => this.fire('close')); } });

const disk = new Map();
globalThis.localStorage = { getItem: (key) => disk.get(key) ?? null, setItem: (key, value) => { disk.set(key, value); } };
globalThis.matchMedia = () => ({ matches: true }); globalThis.innerWidth = 1280; globalThis.innerHeight = 800;
const saved = () => JSON.parse(disk.get('pc-workshop'));

// Opens the game in a new window, over whatever is on the disk.
function open() {
  const all = new Map(); const $ = (id) => { if (!all.has(id)) all.set(id, element()); return all.get(id); }; const win = listens({}); let on;
  globalThis.addEventListener = win.addEventListener;
  globalThis.document = listens({ hidden: false, activeElement: null, getElementById: $, createElement: element, querySelector: () => null, querySelectorAll: () => [] });
  globalThis.pretendScene = (calls) => { on = calls; return new Proxy({ glass: () => ({ w: 1000, h: 600 }), guestReady: () => true, photo: () => '', photoPc: () => '', photoRoom: () => '', nearness: () => 1, where: () => null }, { get: (o, key) => o[key] ?? (() => {}) }); };
  const { document } = globalThis; new Function(code)();
  return { $, win, go: (place) => on.onGo(place),
    // Only a button that is really on the page can be pressed.
    press(act, id) {
      const tag = `data-act="${act}"${id === undefined ? '' : ` data-id="${id}"`}`; assert(page.includes(tag) || [...all.values()].some((e) => !e.hidden && e.innerHTML.includes(tag)), `there is no button for ${tag}`);
      const b = { dataset: { act, id: id === undefined ? undefined : String(id) }, closest: () => null }; document.fire('click', { target: { closest: () => b } });
    },
    async answer(value) { const d = $('dialog'); assert(d.open && d.innerHTML.includes(`value="${value}"`), `nobody asked for "${value}"`); d.close(value); await pause(5); } };
}

{ // A new shop: take a job from the mail, go home, and open up again on day 2.
  const g = open(); assert.equal(g.$('title').hidden, false); assert.equal(g.$('go-on').hidden, true);
  g.press('new-shop'); await g.answer('normal'); await g.answer('ok'); assert.deepEqual([saved().day, saved().jobs.length], [1, 0]);
  g.go('computer'); const [job] = saved().inbox; g.press('mail', job.id); g.press('accept', job.id); assert.deepEqual([saved().jobs[0].id, saved().cash], [job.id, 300 + job.deposit]);
  g.press('away'); g.go('bench'); assert(g.$('job').innerHTML.includes(job.subject)); g.press('mode', 'clean'); g.press('away');
  g.go('door'); assert.equal(saved().day, 2, 'the night was not saved'); g.win.fire('keydown', { key: ' ' }); await until(() => g.$('morning').onclick, 'the morning');
  await g.$('morning').onclick(); assert.equal(g.$('top').hidden, false);
}
{ // Coming back later, the same shop is there.
  const g = open(); assert.match(g.$('go-on').textContent, /day 2/); g.press('go-on'); assert.deepEqual([saved().day, saved().jobs.length], [2, 1]);
}
{ // One customer's part is refused by another's PC, and a poor shop is not charged for a healthy capacitor.
  const s = { ...R.newGame(), xp: R.LEVELS.at(-1), cash: R.OVERDRAFT, inbox: [], callers: [] }; s.fit.owned.push('solder');
  for (const type of ['dust', 'mend']) { const j = R.makeJob(s, type); s.inbox.push(j); assert.equal(R.accept(s, j.id), ''); } s.cash = R.OVERDRAFT;
  const [other, owner] = s.jobs; other.pc.panel.on = false; s.items = [{ id: 'pika60', used: true, broken: true, keep: owner.id, caps: ['plain', 'burst'] }]; disk.set('pc-workshop', JSON.stringify(s));
  const g = open(); g.press('go-on'); g.go('bench'); g.press('mode', 'install'); g.press('hold', 0); assert.equal(g.$('toast').textContent, `Belongs to ${owner.name}.`); assert(!g.$('panel').innerHTML.includes('data-key="hold-0" aria-pressed="true"'), 'it was picked up all the same');
  g.press('solder', 0); g.$('mat').innerHTML = g.$('dialog').innerHTML; g.press('cap', 0); assert.match(g.$('mat').innerHTML, /overdraft/); await g.answer('ok'); assert.deepEqual([saved().cash, saved().items[0].caps[0]], [R.OVERDRAFT, 'plain']);
}
{ // A damaged save is kept aside, and the game still starts.
  disk.set('pc-workshop', '{"v":2'); const g = open(); assert.equal(disk.get('pc-workshop-damaged'), '{"v":2'); assert(g.$('dialog').innerHTML.includes('could not be opened')); assert.equal(g.$('go-on').hidden, true);
}
console.log('main.js starts, saves, closes the day and opens again');
process.exit(); // messages on the screen would keep it waiting
