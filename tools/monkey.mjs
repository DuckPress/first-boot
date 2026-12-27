// Run from the folder of the game: node tools/monkey.mjs 1, with another number for other dice. It takes 40 seconds, so run a few side by side.
// Presses random buttons and keys in the real main.js, on the same stand-in page as test-main.js, and says what crashed or got stuck. An error about
// `kb` after a button of the keyboard mat comes from the stand-in page, which keeps old buttons, and not from the game.
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import { robot } from '../robot.js'; import * as R from '../src/rules.js';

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
  setAttribute() {}, focus() {}, click() {}, querySelector: element, querySelectorAll: () => [],
  showModal() { this.open = true; }, close(value) { if (!this.open) return; this.open = false; this.returnValue = value; setTimeout(() => this.fire('close')); } });

const disk = new Map();
globalThis.localStorage = { getItem: (key) => disk.get(key) ?? null, setItem: (key, value) => { disk.set(key, value); } };
globalThis.matchMedia = () => ({ matches: true }); globalThis.innerWidth = 1280; globalThis.innerHeight = 800;
const saved = () => JSON.parse(disk.get('pc-workshop'));

// Opens the game in a new window, over whatever is on the disk.
function open() {
  const all = new Map(); const $ = (id) => { if (!all.has(id)) all.set(id, element()); return all.get(id); }; const win = listens({}); let on;
  globalThis.addEventListener = win.addEventListener;
  globalThis.document = listens({ hidden: false, shown: [], activeElement: null, getElementById: $, createElement: element, querySelector: () => null, querySelectorAll(what) { return this.shown.filter((x) => what.includes(`#${x.id}"`)); } });
  const scene = { glass: () => ({ w: 1000, h: 600 }), guestReady: () => true, photo: () => '', photoPc: () => '', photoRoom: () => '', plate: () => ({ src: '', rings: [] }), nearness: () => 1, where: () => null }; globalThis.pretendScene = (calls) => { on = calls; return new Proxy(scene, { get: (o, key) => o[key] ?? (() => {}) }); };
  const { document } = globalThis; new Function(code)();
  return { $, win, scene, frame: (dt) => on.onFrame(dt), go: (place) => on.onGo(place), work: (target) => on.onAct(target), choose: (shop) => $('file').fire('change', { target: { files: [{ text: async () => (typeof shop === 'string' ? shop : R.toFile(shop)) }], value: '' } }),
    // Presses a stick or a card in, as a player does.
    fit(t) {
      this.work(t); if ($('press').hidden || !$('press').innerHTML) return; const note = () => $('pressnote').textContent; on.onPress('move', -2); for (let i = 0; i < 80 && !/right over/.test(note()); i++) on.onPress('move', 0.03);
      for (let i = 0; i < 6 && !$('press').hidden; i++) { on.onPress('down'); on.onFrame(0.1); for (let k = 0; k < 7; k++) on.onFrame(0.1); on.onPress('up'); if (!$('press').hidden && /other side/.test(note())) this.press('pressturn'); }
    },
    // Only a button that is really on the page can be pressed.
    press(act, id) {
      const tag = `data-act="${act}"${id === undefined ? '' : ` data-id="${id}"`}`; assert(page.includes(tag) || [...all.values()].some((e) => !e.hidden && e.innerHTML.includes(tag)), `there is no button for ${tag}`);
      const b = { dataset: { act, id: id === undefined ? undefined : String(id) }, closest: () => null }; document.fire('click', { target: { closest: () => b } });
    },
    async answer(value) { const d = $('dialog'); assert(d.open && d.innerHTML.includes(`value="${value}"`), `nobody asked for "${value}"`); d.close(value); await pause(5); } };
}


const seed = Number(process.argv[2] || 1); let r = seed * 7717 + 3; Math.random = () => { r = (r * 1664525 + 1013904223) >>> 0; return r / 2 ** 32; };
const realTimeout = setTimeout; const real = performance.now.bind(performance); const FAST = 60; globalThis.setTimeout = (f, ms, ...a) => realTimeout(f, (ms || 0) / FAST, ...a); const realInterval = setInterval; globalThis.setInterval = (f, ms) => realInterval(f, Math.max(1, ms / FAST)); Object.defineProperty(globalThis, 'performance', { value: { now: () => real() * FAST } });
globalThis.requestAnimationFrame = (f) => realTimeout(f, 0); globalThis.location = { reload() {} }; globalThis.document ??= {}; globalThis.URL.createObjectURL = () => 'x';
const idle = (ms) => new Promise((d) => realTimeout(d, ms)); const pick = (l) => l[Math.floor(Math.random() * l.length)];
const errors = new Map(); let last = []; const note = (e, where) => { const key = where + ': ' + (e?.stack || String(e)).split('\n').slice(0, 3).join(' | ').slice(0, 330); if (!errors.has(key)) errors.set(key, { n: 0, last: last.slice(-6) }); errors.get(key).n++; };
process.on('unhandledRejection', (e) => note(e, 'later')); process.on('uncaughtException', (e) => note(e, 'later'));
function world() {
  const s = R.newGame(Math.random, Math.random() < 0.3); const level = Math.floor(Math.random() * 10); Object.assign(s, { xp: R.LEVELS[level], cash: pick([-400, 300, 5000, 90000]), rep: pick([0, 60, 200]) }); s.finale = level >= 7 ? pick([0, 0, 1, 2, 3]) : 0; s.ratings = Array(20).fill(pick([2, 5]));
  if (Math.random() < 0.6) { for (const id of ['front', 'fern', 'robot', 'kettle', 'keymat', 'bench2', 'solder', 'window', 'rig', 'tuner', 'annex', 'backroom']) if (Math.random() < 0.7) s.fit.owned.push(id); if (s.fit.owned.includes('backroom') && Math.random() < 0.7) s.fit.owned.push('wetbench'); if (Math.random() < 0.4) { const w = ['annex', 'backroom'].filter((x) => s.fit.owned.includes(x)); if (w.length) s.fit.standing = w; } }
  for (let d = 0; d < 3; d++) { R.endDay(s); } for (const j of [...s.inbox]) if (Math.random() < 0.7 && s.jobs.length < R.maxJobs(s)) R.accept(s, j.id);
  for (const type of ['plumb', 'loopfix', 'complaint', 'mend', 'rescue', 'tune']) if (level >= 7 && s.jobs.length < R.maxJobs(s)) { const j = R.makeJob(s, type); s.inbox.push(j); R.accept(s, j.id); for (const q of Object.values(j.plan)) if (q && Math.random() < 0.7) s.items.push({ id: q, used: false, broken: false }); }
  if (Math.random() < 0.5) { const cash = s.cash; s.cash = 1e6; for (const j of [...s.jobs]) if (Math.random() < 0.6) { try { robot(s, j, { overnight() { j.pc.coolant.tested = true; } }); } catch (e) { note(e, 'robot ' + j.type); } } s.cash = cash; }
  if (Math.random() < 0.5) s.coach = { on: true, seen: [] };
  if (s.callers[0] && Math.random() < 0.5) s.time = Math.max(s.time, s.callers[0].at); return s;
}
let steps = 0; let days = 0; let done = 0; const acts = {}; const start = real(); const budget = 40000;
while (real() - start < budget) {
  disk.clear(); if (Math.random() < 0.3) disk.set('pc-workshop-settings', '{"finished":true}'); disk.set('pc-workshop', JSON.stringify(world())); const g = open(); let targets = []; let view = 'title'; g.scene.setPc = (pc, t) => { targets = t || []; }; g.scene.setView = (v) => { view = v; }; g.scene.where = () => ({ x: 1, y: 1 });
  const key = pick(['go-on', 'go-on', 'go-on', 'free-build']); const d = g.$('dialog'); const until = Math.min(start + budget, real() + 9000); const ids = ['title', 'top', 'job', 'panel', 'client', 'computer', 'away', 'coach', 'press'];
  const buttons = () => ids.filter((i) => !g.$(i).hidden).flatMap((i) => [...String(g.$(i).innerHTML).matchAll(/<button([^>]*)>/g)].map((m) => m[1])).filter((a) => /data-act=/.test(a) && !/\sdisabled/.test(a)).map((a) => ({ act: a.match(/data-act="([^"]*)"/)[1], id: a.match(/data-id="([^"]*)"/)?.[1] }));
  const click = (act, id) => { acts[act] = (acts[act] || 0) + 1; last.push(act + ' ' + (id ?? '')); try { globalThis.document.fire('click', { target: { closest: (q) => (q.startsWith('button') ? { dataset: { act, id }, closest: () => null } : null) } }); } catch (e) { note(e, 'click ' + act); } };
  try { click(disk.has('pc-workshop-settings') ? key : 'go-on'); } catch (e) { note(e, 'start'); }
  while (real() < until) {
    steps++; if (steps % 7 === 0) await idle(Math.random() < 0.2 ? 30 : 0);
    try {
      const night = g.$('morning'); if (typeof night.onclick === 'function') { const f = night.onclick; days++; await f(); await idle(4); continue; }
      if (d.open) { const values = [...d.innerHTML.matchAll(/<button value="([^"]*)"/g)].map((m) => m[1]); const inner = [...(d.innerHTML + (/id="mat"/.test(d.innerHTML) ? g.$('mat').innerHTML : '') + (/id="bend"/.test(d.innerHTML) ? g.$('bend').innerHTML : '')).matchAll(/<button([^>]*data-act=[^>]*)>/g)].map((m) => m[1]).filter((a) => !/\sdisabled/.test(a));
        if (inner.length && Math.random() < 0.7) { const a = pick(inner); click(a.match(/data-act="([^"]*)"/)[1], a.match(/data-id="([^"]*)"/)?.[1]); if (Math.random() < 0.2 && /id="bend"/.test(d.innerHTML)) globalThis.document.fire('input', { target: { dataset: { act: pick(['gunat', 'angle']) }, value: String(pick([0, 0.5, 90])) } }); } else { const v = pick(values.filter((x) => x !== 'quit' || Math.random() < 0.05)) ?? ''; last.push('answer ' + v); d.close(v); await idle(1); } continue; }
      if (g.$('title').hidden === false) { click(pick(['go-on', 'go-on', 'free-build'])); continue; }
      const what = Math.random(); g.frame(pick([0.02, 0.5, 2]));
      if (what < 0.03) { for (let n = 0; n < 40 && !d.open && typeof g.$('morning').onclick !== 'function'; n++) { g.win.fire('keydown', { key: 'Escape', code: 'Escape', target: {} }); if (!d.open) await idle(15); } if (!d.open && typeof g.$('morning').onclick !== 'function' && g.$('title').hidden) note('the game no longer answers, view ' + view, 'STUCK'); }
      else if (view === 'bench' && what < 0.1) click('finish'); else if (view === 'room' && what < 0.8) { const s = disk.has('pc-workshop-free') && Math.random() < 0.5 ? JSON.parse(disk.get('pc-workshop-free')) : saved(); const places = ['computer', 'computer', 'door', 'counter', 'counter', 'keys', 'bench', 'bench', 'bench', 'shelf', 'bench2', 'window', 'annex', ...s.boxes.map((b) => 'box:' + b.id), ...s.jobs.map((j) => 'job:' + j.id), 'note:desk', ...(s.fit.standing || []).flatMap((id) => ['wall:' + id, 'wall:' + id]), 'shelf2', 'wetbench']; const p = pick(places); if (p.startsWith('job:') && !d.shop) continue; last.push('go ' + p); if (p.startsWith('note') ) continue; g.go(p); }
      else if (view === 'bench' && targets.length && what < 0.55) { const t = pick(targets); last.push('work ' + t.kind + ' ' + t.slot); g.fit(t); }
      else if (what > 0.97) { const c = pick([['KeyE', 'e'], ['Escape', 'Escape'], ['KeyR', 'r'], ['Digit2', '2'], ['Digit3', '3']]); last.push('key ' + c[0]); g.win.fire('keydown', { code: c[0], key: c[1], target: {} }); }
      else { const list = buttons().filter((b) => b.act !== 'pause' || Math.random() < 0.1); if (list.length) { const b = pick(list); click(b.act, b.id); } }
    } catch (e) { note(e, 'step'); }
  }
  try { const s = saved(); done += s.tally.served; if (s.day) assert(R.fromFile(R.toFile(s)), 'its own file will not open'); } catch (e) { note(e, 'save'); }
}
console.log('seed', seed, steps, 'steps', days, 'nights', done, 'PCs sent home', Object.keys(acts).length, 'kinds of button'); for (const [k, v] of errors) console.log('!!', v.n, k, '\n     after:', v.last.join(' > ').slice(0, 260)); if (seed === 1) console.log(JSON.stringify(acts)); process.exit([...errors.keys()].some((k) => !/^click kb/.test(k)) ? 1 : 0); // the keyboard mat is a false alarm: see the top