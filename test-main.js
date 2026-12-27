// Run with: npm test. Starts the real main.js on a stand-in page, without the 3D view, and plays through a first day with its buttons.
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { build } from 'esbuild';
import * as R from './src/rules.js';
import { PARTS } from './src/parts.js';
import * as KB from './src/keyboards.js';
import { robot } from './robot.js';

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
  globalThis.document = listens({ hidden: false, shown: [], activeElement: null, getElementById: $, createElement: element, querySelector: () => null, querySelectorAll(what) { return this.shown.filter((x) => what.includes(`#${x.id}"`)); } });
  const scene = { glass: () => ({ w: 1000, h: 600 }), guestReady: () => true, photo: () => '', photoPc: () => '', photoRoom: () => '', nearness: () => 1, where: () => null }; globalThis.pretendScene = (calls) => { on = calls; return new Proxy(scene, { get: (o, key) => o[key] ?? (() => {}) }); };
  const { document } = globalThis; new Function(code)();
  return { $, win, scene, ready: () => on.onReady(), frame: (dt) => on.onFrame(dt), go: (place) => on.onGo(place), work: (target) => on.onAct(target), choose: (shop) => $('file').fire('change', { target: { files: [{ text: async () => (typeof shop === 'string' ? shop : R.toFile(shop)) }], value: '' } }),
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

{ // A new shop: take a job from the mail, go home, and open up again on day 2.
  const g = open(); assert(page.includes('<div id="work" inert>')); g.ready(); assert.equal(g.$('work').inert, false, 'the shutter went up, and nothing can be pressed'); assert.equal(g.$('title').hidden, false); assert.equal(g.$('go-on').hidden, true);
  g.press('new-shop'); await g.answer('normal'); await g.answer('no'); await g.answer('ok'); assert.deepEqual([saved().day, saved().jobs.length], [1, 0]);
  g.go('computer'); const [job] = saved().inbox; g.press('mail', job.id); g.press('accept', job.id); assert.deepEqual([saved().jobs[0].id, saved().cash], [job.id, 300 + job.deposit]);
  g.press('away'); g.go('bench'); assert(g.$('job').innerHTML.includes(job.subject)); g.press('mode', 'clean'); g.press('away');
  g.go('door'); await g.answer(''); assert.equal(saved().day, 1, 'the day ended without asking'); g.go('door'); await g.answer('yes'); assert.equal(saved().day, 2, 'the night was not saved'); g.win.fire('keydown', { key: ' ' }); await until(() => g.$('morning').onclick, 'the morning'); let kept = true; g.win.fire('keydown', { key: 'Enter', preventDefault() { kept = false; } }); assert(kept, 'Enter does not open up the next day'); kept = true; g.win.fire('keydown', { key: 'Enter', repeat: true, preventDefault() { kept = false; } }); assert(!kept, 'a key held down skips the summary of the day');
  await g.$('morning').onclick(); assert.equal(g.$('top').hidden, false);
}
{ // Coming back later, the same shop is there.
  const g = open(); assert.match(g.$('where').textContent, /Day 2/); g.press('go-on'); assert.deepEqual([saved().day, saved().jobs.length], [2, 1]);
}
{ // One customer's part is refused by another's PC, and a poor shop is not charged for a healthy capacitor.
  const s = { ...R.newGame(), xp: R.LEVELS.at(-1), cash: R.OVERDRAFT, inbox: [], callers: [] }; s.fit.owned.push('solder');
  for (const type of ['dust', 'mend']) { const j = R.makeJob(s, type); s.inbox.push(j); assert.equal(R.accept(s, j.id), ''); } s.cash = R.OVERDRAFT;
  const [other, owner] = s.jobs; other.pc.panel.on = false; s.items = [{ id: 'pika60', used: true, broken: true, keep: owner.id, caps: ['plain', 'burst'] }]; disk.set('pc-workshop', JSON.stringify(s));
  const g = open(); g.press('go-on'); g.go('bench'); g.press('mode', 'install'); g.press('hold', 0); assert.equal(g.$('toast').textContent, `That belongs to ${owner.name}.`); assert(!g.$('panel').innerHTML.includes('data-key="hold-0" aria-pressed="true"'), 'it was picked up all the same');
  g.press('solder', 0); g.$('mat').innerHTML = g.$('dialog').innerHTML; g.press('cap', 0); assert.match(g.$('mat').innerHTML, /overdraft/); await g.answer('ok'); assert.deepEqual([saved().cash, saved().items[0].caps[0]], [R.OVERDRAFT, 'plain']);
}
{ // What was tried on one desk says nothing about the next.
  const s = { ...R.newGame(), xp: R.LEVELS.at(-1), inbox: [], callers: [], later: [] }; while (s.jobs.length < 2) { const j = R.makeJob(s, 'desk'); if (j.type !== 'desk') continue; s.inbox.push(j); assert.equal(R.accept(s, j.id), ''); } s.jobs.find((j) => j.id === s.bench).pc.parts.mic = { id: Object.keys(PARTS).find((id) => PARTS[id].type === 'mic'), screws: [] }; disk.set('pc-workshop', JSON.stringify(s));
  const g = open(); g.press('go-on'); g.go('bench'); g.press('trydesk'); assert(g.$('panel').innerHTML.includes('check trial'), 'nothing was tried'); g.press('bench', s.jobs.find((j) => j.id !== s.bench).id); assert(!g.$('panel').innerHTML.includes('check trial'), 'the next desk shows what was tried on the last one');
}
{ // A cleaned PC goes home with two pictures: how it came, and how it leaves.
  const s = { ...R.newGame(), callers: [], later: [], spare: [], inbox: [], relaxed: true }; const j = R.makeJob(s, 'dust'); assert.equal(j.type, 'dust'); s.inbox.push(j); assert.equal(R.accept(s, j.id), ''); robot(s, j); disk.set('pc-workshop', JSON.stringify(s));
  const g = open(); const shots = []; g.scene.photoPc = (_, pc) => { shots.push(pc.dust.filter(Boolean).length); return 'x'; }; g.press('go-on'); g.go('bench'); document.querySelector = (what) => (what.startsWith('.twice') ? {} : null); g.press('finish'); await until(() => shots.length === 2, 'the pictures'); assert.deepEqual(shots, [6, 0]); assert.match(g.$('dialog').innerHTML, /As it came in[\s\S]*As it leaves/);
}
{ // An infected PC shows adverts, also on the small screen, and closing them does not help for long. Sieve explains what to look for.
  const s = { ...R.newGame(), inbox: [], callers: [], later: [], relaxed: true }; const j = R.makeJob(s, 'virus'); assert.equal(j.type, 'virus'); s.inbox.push(j); assert.equal(R.accept(s, j.id), ''); R.plugAll(j.pc, true); assert(R.pressPower(j.pc).ok); disk.set('pc-workshop', JSON.stringify(s)); disk.delete('pc-workshop-settings');
  const g = open(); let small = ''; g.scene.setBenchtop = (what) => { small = what.shows; }; const adverts = () => g.$('client').innerHTML.split('data-act="ad"').length - 1; g.press('go-on'); g.go('bench'); g.press('sit'); assert.equal(adverts(), 3, 'no adverts'); assert.match(small, /\|3$/, 'the small screen shows none');
  for (let i = 0; i < 3; i++) g.press('ad', 0); assert.equal(adverts(), 0); for (let i = 0; i < 50; i++) g.frame(0.2); assert.equal(adverts(), 1, 'they never come back');
  g.press('run', 'sieve'); g.press('scan'); await until(() => g.$('client').innerHTML.includes('things look odd'), 'the scan'); assert.match(g.$('client').innerHTML, /are programs/); { let kept = 0; const el = g.$('client'); el.querySelectorAll = () => { const s = { dataset: { scroll: 'sieve' }, scrollLeft: 0, get scrollTop() { return 140; }, set scrollTop(n) { kept = n; } }; return [s]; }; document.fire('input', { target: { dataset: { act: 'pick', id: '0' }, checked: true } }); assert.equal(kept, 140, 'the list jumps to the top with every tick'); el.querySelectorAll = () => []; }
  g.press('tips'); assert(!g.$('client').innerHTML.includes('are programs'), 'the help cannot be folded away');
}
{ // While a PC starts up, the player can choose the next step and pick up a part, but not touch the PC.
  const s = { ...R.newGame(), callers: [], later: [], spare: [], inbox: [], relaxed: true }; const j = R.makeJob(s, 'dust'); s.inbox.push(j); assert.equal(R.accept(s, j.id), ''); R.plugAll(j.pc, true); j.pc.panel = { on: false, screws: [false, false] }; s.items = [{ id: 'swift16', broken: false, used: false }]; disk.set('pc-workshop', JSON.stringify(s));
  const g = open(); let list = null; g.scene.setPc = (_, targets) => { list = targets; }; const pressed = (id) => g.$('panel').innerHTML.includes(`data-id="${id}" data-key="mode-${id}" aria-pressed="true"`); g.press('go-on'); g.go('bench'); g.press('power'); assert(pressed('remove'));
  g.press('mode', 'install'); assert(pressed('install'), 'the mode cannot be changed while it starts'); assert.deepEqual(list, [], 'its parts can be taken out while it starts'); g.win.fire('keydown', { key: '4', code: 'Digit4', target: {} }); assert(pressed('clean'), 'the keys do not work while it starts'); g.press('mode', 'install'); g.press('hold', 0); const was = g.$('panel').innerHTML; g.press('turn'); assert.equal(g.$('panel').innerHTML, was, 'the PC turned round while it starts');
  await until(() => list.length || !g.$('panel').innerHTML.includes('…'), 'the start'); assert(pressed('install'), 'starting up changed the mode back');
}
{ // A damaged save is kept aside, and the game still starts.
  disk.set('pc-workshop', '{"v":2'); const g = open(); assert.equal(disk.get('pc-workshop-damaged'), '{"v":2'); assert(g.$('dialog').innerHTML.includes('could not be opened')); assert.equal(g.$('go-on').hidden, true);
}
{ // Free build has a save of its own. One that will not open is kept aside, whatever is wrong with it, and the player hears about it.
  const free = () => JSON.parse(disk.get('pc-workshop-free')); const shop = JSON.stringify({ ...R.newGame(), cash: 777 }); disk.clear(); disk.set('pc-workshop', shop);
  let g = open(); g.press('free-build'); assert.equal(disk.get('pc-workshop-free'), undefined, 'free build opened before the ending'); assert.match(g.$('toast').textContent, /when the story is over/); assert.match(g.$('free').innerHTML, /story is over/);
  g.choose(R.newFree()); await pause(5); assert(g.$('dialog').innerHTML.includes('Not yet')); await g.answer('ok'); assert.equal(disk.get('pc-workshop-free'), undefined, 'a file opened free build too early');
  disk.set('pc-workshop', JSON.stringify({ ...R.newGame(), finale: 3 })); open(); assert.equal(JSON.parse(disk.get('pc-workshop-settings')).finished, true); disk.set('pc-workshop', shop); // finished once, and it stays open for the next shop
  g = open(); assert.equal(g.$('free').innerHTML, 'Free build'); g.press('free-build'); assert(free().free && !g.$('dialog').open); g.press('surprise'); const parts = Object.keys(free().jobs[0].pc.parts); assert(parts.length > 6);
  g = open(); g.press('free-build'); assert.deepEqual(Object.keys(free().jobs[0].pc.parts), parts, 'the build was gone the next day'); assert(!g.$('dialog').open);
  for (const bad of ['{"v":2,"free":true,"jobs":[', '{"v":2,"free":true}']) { disk.set('pc-workshop-free', bad); g = open(); g.press('free-build'); assert.equal(disk.get('pc-workshop-free-damaged'), bad, 'no copy was kept'); assert(g.$('dialog').open && g.$('dialog').innerHTML.includes('could not be opened')); assert.equal(free().jobs.length, 1); }
  assert.equal(disk.get('pc-workshop'), shop, 'free build touched the shop');
}
{ // A shop file replaces the shop only when it is sound and the player says yes, and a free build leaves the shop alone.
  disk.clear(); disk.set('pc-workshop-settings', '{"finished":true}'); disk.set('pc-workshop', JSON.stringify({ ...R.newGame(), cash: 777 })); const g = open(); const other = { ...R.newGame(), cash: 42 };
  g.choose('{"firstBoot":1}'); await pause(5); assert(g.$('dialog').innerHTML.includes('will not open')); await g.answer('ok'); assert.equal(saved().cash, 777);
  g.choose(other); await pause(5); await g.answer(''); assert.equal(saved().cash, 777, 'it was opened without a yes');
  g.choose(R.newFree()); await pause(5); await g.answer('yes'); assert.equal(saved().cash, 777, 'a free build replaced the shop'); assert(JSON.parse(disk.get('pc-workshop-free')).free);
  const h = open(); h.choose(other); await pause(5); await h.answer('yes'); assert.equal(saved().cash, 42);
}
{ // R. orders a PC that does not exist yet, so he brings none. The shop goes on, his order can be taken, and a save made while he waits still opens.
  const s = { ...R.newGame(), xp: R.LEVELS.at(-1), rep: 1000, jobs: [], inbox: [] }; R.endDay(s); assert.equal(s.callers[0].job.finale, 1); s.time = s.callers[0].at; s.event = null; const { id } = s.callers[0].job; disk.set('pc-workshop', JSON.stringify(s));
  let g = open(); let seen = null; g.scene.setGuest = (who) => { seen = who; }; g.press('go-on'); g.frame(2); assert.deepEqual([seen?.name, seen?.box], ['R.', undefined]); g = open(); g.press('go-on'); g.go('counter'); await g.answer('yes'); assert(saved().jobs.some((j) => j.id === id), 'his order cannot be taken');
}
{ // At the counter: one visitor hands over a PC, and another collects theirs and pays.
  const s = { ...R.newGame(), callers: [], inbox: [] }; const job = R.makeJob(s, 'dust', Math.random, false, true); s.callers = [{ at: R.OPEN, came: false, job }]; disk.set('pc-workshop', JSON.stringify(s));
  let g = open(); g.press('go-on'); g.go('counter'); await g.answer('yes'); assert.deepEqual([saved().jobs[0].id, saved().callers.length], [job.id, 0]);
  const done = saved(); const [mine] = done.jobs; mine.pc.dust.fill(false); R.plugAll(mine.pc); R.pressPower(mine.pc); assert(R.finish(done, mine).waiting); done.time += 10; const { cash } = done; const { due } = done.pickups[0]; disk.set('pc-workshop', JSON.stringify(done));
  g = open(); g.press('go-on'); g.go('counter'); await pause(5); await g.answer('ok'); assert.deepEqual([saved().pickups.length, saved().tally.counter], [0, 1]); assert(saved().cash >= cash + due, 'nobody paid');
}
{ // Four swings bring a wall down, and only then is the room there.
  const s = { ...R.newGame(), xp: R.LEVELS.at(-1), cash: 9000, callers: [], inbox: [], later: [] }; assert.equal(R.fitOut(s, 'backroom'), ''); const jobs = R.maxJobs(s); disk.set('pc-workshop', JSON.stringify(s)); const g = open(); g.press('go-on');
  for (let i = 0; i < 4; i++) { assert.deepEqual(saved().fit.standing, ['backroom']); g.go('wall:backroom'); } assert.equal(saved().fit.standing, undefined); assert.equal(R.maxJobs(saved()), jobs + 2);
}
{ // Part pictures are taken one at a time while the game runs, so a page full of them does not freeze it.
  disk.set('pc-workshop', JSON.stringify({ ...R.newGame(), callers: [] })); const g = open(); g.press('go-on'); g.go('computer'); g.press('app', 'parts'); g.press('type', 'gpu'); assert.match(g.$('computer').innerHTML, /<img src="data:image\/svg[^"]*#pika40"/, 'the page waited for its pictures');
  document.shown = [{ id: 'pika50' }, { id: 'pika60' }]; const taken = []; g.scene.photo = (id) => { taken.push(id); return 'x'; }; g.frame(0.01); assert.deepEqual(taken, ['pika50'], 'a picture was taken for nobody'); g.frame(0.01); assert.deepEqual(taken, ['pika50', 'pika60']); assert.equal(document.shown[0].src, 'x');
}
{ // The guide shows what to do the first time, ticks off what has been done, and goes away for whoever does not want it.
  disk.delete('pc-workshop'); let g = open(); g.press('new-shop'); await g.answer('normal'); await g.answer('yes'); await g.answer('ok'); assert.equal(g.$('coach').hidden, false); assert.match(g.$('coach').innerHTML, /W, A, S and D/); g.go('computer'); assert.match(g.$('coach').innerHTML, /Choose a letter/); assert(saved().coach.seen.includes('walk'));
  g.press('coachskip'); assert.equal(g.$('coach').hidden, true, 'a skipped step stays'); const letter = saved().inbox[0].id; g.press('mail', letter); assert.match(g.$('coach').innerHTML, /tell them to bring it in/); g.press('accept', letter); assert.match(g.$('coach').innerHTML, /Stand up/); g.press('away'); assert.match(g.$('coach').innerHTML, /PC is waiting/); g.go('bench'); assert.match(g.$('coach').innerHTML, /More in “/);
  g.press('coachoff'); assert.equal(g.$('coach').hidden, true); assert.equal(saved().coach.on, false); g = open(); g.press('go-on'); g.go('bench'); assert.equal(g.$('coach').hidden, true, 'it came back');
  { // A part has to be ordered: the guide leads through the shop as far as the basket.
    const s = { ...R.newGame(), callers: [], inbox: [], cash: 5000, coach: { on: true, seen: [] } }; let j; do j = R.makeJob(s, 'ram'); while (j.type !== 'ram'); s.inbox.push(j); R.accept(s, j.id); disk.set('pc-workshop', JSON.stringify(s)); g = open(); g.press('go-on'); g.go('computer'); g.press('app', 'parts'); const says = () => g.$('coach').innerHTML; const id = Object.values(j.plan).find(Boolean);
    if (/on the left/.test(says())) g.press('type', PARTS[id].type); assert.match(says(), /Add .* to the basket/); for (let i = 0; i < 3 && /Add /.test(says()); i++) g.press('add', id); assert.match(says(), /Open the basket/); g.press('basket'); assert.match(says(), /how soon/);
  }
  const old = { ...R.newGame() }; delete old.coach; disk.set('pc-workshop', JSON.stringify(old)); g = open(); g.press('go-on'); assert.equal(g.$('coach').hidden, true, 'an old shop is taught how to walk');
}
{ // Memory is pressed in by hand. Putting it down changes nothing, E does not step away from the bench as well, and "Sure hands" does it at once.
  for (const tools of [[], ['sure']]) {
    const s = { ...R.newGame(), callers: [], inbox: [], tools }; const j = R.makeJob(s, 'dust'); s.inbox.push(j); R.accept(s, j.id); const { id } = j.pc.parts.ram1; delete j.pc.parts.ram1; delete j.pc.parts.ram2; j.pc.panel.on = false; s.items = [{ id, used: true, broken: false }]; disk.set('pc-workshop', JSON.stringify(s));
    const g = open(); g.press('go-on'); g.go('bench'); g.press('mode', 'install'); g.press('hold', 0); const t = R.targets(saved().jobs[0].pc, 'install', { id }).find((x) => x.kind === 'slot'); g.work(t); if (tools.length) { assert.equal(saved().items.length, 0); continue; }
    assert.equal(g.$('press').hidden, false); assert.equal(saved().items.length, 1); g.win.fire('keydown', { code: 'KeyE', key: 'e', target: {}, preventDefault() {}, stopImmediatePropagation() {} }); assert.equal(g.$('press').hidden, true); assert.equal(saved().items.length, 1); g.go('bench'); g.fit(t); assert.equal(saved().items.length, 0, 'it never went in');
  }
}
{ // The next stick is picked up by itself, unless the shop can tell that it is faulty.
  for (const tools of [['ear', 'tester'], []]) {
    const s = { ...R.newGame(), callers: [], inbox: [], tools }; const j = R.makeJob(s, 'dust'); s.inbox.push(j); R.accept(s, j.id); const { id } = j.pc.parts.ram1; delete j.pc.parts.ram1; delete j.pc.parts.ram2; j.pc.panel.on = false;
    s.items = [{ id, used: true, broken: true }, { id, used: true, broken: false }]; disk.set('pc-workshop', JSON.stringify(s)); const g = open(); g.press('go-on'); g.go('bench'); g.press('mode', 'install'); g.press('hold', 1);
    g.fit(R.targets(saved().jobs[0].pc, 'install', { id }).find((t) => t.kind === 'slot')); assert.equal(saved().items.length, 1, 'the stick never went in'); assert.equal(g.$('panel').innerHTML.includes('data-key="hold-0" aria-pressed="true"'), !tools.length, tools.length ? 'a stick marked faulty was picked up' : 'the next stick stayed where it was');
  }
}
{ // A sandwich turns round with a button and a key, and says when a part belongs on its other side.
  const s = { ...R.newGame(), xp: R.LEVELS.at(-1), callers: [], inbox: [] }; let pc = null; while (!pc) pc = R.withParts(R.randomPc(10, Math.random), { case: 'toastie', gpu: null, fan1: null, fan2: null, fan3: null, cooler: 'puck', cpu: 'kestrel5g', board: 'perchi', ram1: 'flux16', ram2: null });
  const j = R.makeJob(s, 'dust'); j.pc = Object.assign(pc, { panel: { on: false, screws: [true, true] } }); s.inbox.push(j); R.accept(s, j.id); s.items = [{ id: 'pika40', used: false, broken: false }]; disk.set('pc-workshop', JSON.stringify(s));
  const g = open(); g.press('go-on'); g.go('bench'); g.press('mode', 'install'); g.press('hold', 0); assert.match(g.$('toast').textContent, /this side/); g.press('turn'); assert.equal(saved().jobs[0].pc.turned, true); for (let i = 0; i < 2; i++) g.win.fire('keydown', { code: 'KeyR', key: 'r', target: {} }); assert.equal(saved().jobs[0].pc.turned, false, 'past the back it is where it began');
}
{ // The front: cleaned up in the planner, named at once, and filled from the stock. The name turns up in the paper and the mail.
  const s = { ...R.newGame(), xp: R.LEVELS.at(-1), cash: 5000, callers: [], items: [{ id: 'pika60', used: false, broken: false }] }; disk.set('pc-workshop', JSON.stringify(s)); const g = open(); g.press('go-on');
  g.go('shopsign'); assert.match(g.$('toast').textContent, /ladders/); g.go('computer'); g.press('app', 'plan'); g.press('planat', 'front'); g.press('fit', 'front'); assert(g.$('dialog').open && g.$('dialog').innerHTML.includes('What is it called')); const type = (value) => globalThis.document.fire('input', { target: { dataset: { act: 'shopname' }, value } });
  type('Bits <&> Bobs'); g.press('board', 'plum'); g.press('letters', 'loud'); assert(g.$('signbox').innerHTML.includes('Bits Bobs')); await g.answer('ok'); assert.deepEqual([saved().front.sign.name, saved().front.sign.board, saved().front.sign.letters], ['Bits Bobs', 'plum', 'loud']);
  g.press('planat', 'fern'); g.press('fit', 'fern'); assert.deepEqual(saved().front.spots[0], { decor: 'fern' }); g.press('spotat', 1); g.press('spotput', 0); await pause(5); assert.equal(saved().front.spots[1].item.id, 'pika60'); assert.equal(saved().items.length, 0); g.press('spotat', 1); g.press('spotput', -1); await pause(5); assert.deepEqual([saved().front.spots[1], saved().items.length], [null, 1]);
  g.press('app', 'web'); g.press('site', 'news'); assert(!/red door/.test(g.$('computer').innerHTML)); g.press('app', 'mail'); g.press('mail', saved().inbox[0].id); assert(g.$('computer').innerHTML.includes('to Bits Bobs')); g.press('away'); g.go('spot:0'); assert(g.$('dialog').open); await g.answer(''); g.go('shopsign'); type('Other'); await g.answer(''); assert.equal(saved().front.sign.name, 'Bits Bobs', 'a sign that was left alone has changed');
}
{ // A project is signed in the mail, and its PCs arrive one letter at a time.
  const s = { ...R.newGame(), xp: R.LEVELS.at(-1), callers: [], ratings: Array(30).fill(5) }; while (!s.mails.some((m) => R.standing(s, m))) { R.endDay(s); s.ratings = Array(30).fill(5); } s.jobs = []; s.callers = []; disk.set('pc-workshop', JSON.stringify(s)); const offer = s.mails.find((m) => R.standing(s, m));
  const g = open(); g.press('go-on'); g.go('computer'); g.press('mail', offer.id); g.press('sign', offer.id); const { total } = saved().contract; assert.equal(saved().inbox.filter((j) => j.contract).length, total); assert(g.$('computer').innerHTML.includes(`0 of ${total} done`));
  const { id } = saved().inbox.find((j) => j.contract); g.press('mail', id); g.press('accept', id); g.press('away'); g.go('bench'); g.press('giveup'); await g.answer('yes'); assert.deepEqual([saved().jobs.length, saved().inbox.filter((j) => j.contract).length], [0, total]);
}
{ // A shop that cannot be saved is not left for the title screen, which would only find the old one on the disk.
  disk.clear(); disk.set('pc-workshop', JSON.stringify({ ...R.newGame(), callers: [] })); const g = open(); g.press('go-on'); const real = globalThis.localStorage.setItem; globalThis.localStorage.setItem = () => { throw new Error('full'); };
  g.go('computer'); const [job] = saved().inbox; g.press('mail', job.id); g.press('accept', job.id); g.press('away'); g.press('pause'); await g.answer('quit');
  assert.equal(g.$('title').hidden, true, 'the shop was left behind'); assert.match(g.$('toast').textContent, /not letting the game save/); globalThis.localStorage.setItem = real; g.press('pause'); await g.answer('quit'); assert.equal(g.$('title').hidden, false); assert.equal(saved().jobs[0].id, job.id);
}
{ // The screen of a customer's PC: start it, clean it, and run the benchmark. No button may stay locked afterwards.
  const s = { ...R.newGame(), callers: [], inbox: [], tools: ['prep'] }; const j = R.makeJob(s, 'virus'); s.inbox.push(j); R.accept(s, j.id); disk.set('pc-workshop', JSON.stringify(s)); const g = open(); g.press('go-on'); g.go('bench'); const pc = () => saved().jobs[0].pc;
  // Nothing happens until somebody goes round the back and plugs it in.
  g.press('power'); await until(() => g.$('panel').innerHTML.includes("doesn't even click"), 'a PC without electricity'); assert.equal(pc().on, false); g.press('turn'); assert(g.$('panel').innerHTML.includes('on the bench')); const put = (w, at = R.rightSocket(pc(), w)) => { g.work({ kind: 'wire', slot: w }); assert(g.$('panel').innerHTML.includes('in your hand')); g.work({ kind: 'plug', slot: at }); assert.equal(R.wiredTo(pc(), w), at); };
  for (const w of ['power', 'mouse']) put(w); g.press('turn'); g.press('power'); await until(() => g.$('panel').innerHTML.includes('stays black'), 'a PC nobody can see'); assert(pc().on && !pc().verified); g.press('sit'); assert(g.$('client').innerHTML.includes('No signal')); g.press('leave');
  g.press('turn'); put('screen'); g.press('sit'); assert(g.$('client').innerHTML.includes('No keyboard found')); g.press('leave'); put('keys'); assert(pc().on && pc().verified && R.usable(pc())); g.press('sit'); assert(g.$('client').innerHTML.includes('Sieve')); g.press('leave'); g.work({ kind: 'pull', slot: 'power' }); assert.equal(pc().on, false, 'it runs on nothing'); g.work({ kind: 'plug', slot: 'inlet' }); g.press('turn');
  g.press('power'); g.press('giveup'); assert(!g.$('dialog').open, 'a button works while the PC starts'); await until(() => g.$('panel').innerHTML.includes('Under load'), 'the PC to start'); assert(pc().on && pc().verified);
  g.press('sit'); g.press('run', 'sieve'); g.press('scan'); await until(() => g.$('client').innerHTML.includes('things look odd'), 'the scan'); pc().found.forEach((f, i) => { if (!f.own) globalThis.document.fire('input', { target: { dataset: { act: 'pick', id: String(i) }, checked: true } }); }); g.press('sweep'); assert.deepEqual([pc().virus, saved().jobs[0].lost], [false, undefined]);
  g.press('run', 'mark'); g.press('mark'); await until(() => g.$('client').innerHTML.includes('FrameMark score'), 'the benchmark'); assert.equal(pc().score, R.benchmark(pc()));
  const page = (what) => assert(g.$('client').innerHTML.includes(what), what); g.press('run', 'links'); page('It finds no wireless'); g.press('notes'); page('There is some hiss'); g.press('link', 'sound'); assert.equal(pc().off.sound, true); page('Off.'); g.press('link', 'sound'); page('Nobody has played anything yet'); assert(pc().verified); g.press('leave'); g.press('power'); assert.equal(pc().on, false);
}
{ // The keyboard mat: build one, and it is paid for and in the stock.
  const s = { ...R.newGame(), cash: 1000, callers: [], inbox: [] }; s.fit.owned.push('keymat'); disk.set('pc-workshop', JSON.stringify(s)); const g = open(); g.press('go-on'); g.go('keys'); await pause(5); g.press('kbtab', 'case'); g.press('kbpick', 'wood'); g.press('kbbuild');
  assert.equal(saved().items[0].kb.case, 'wood'); assert.equal(saved().cash, 1000 - KB.costOf(saved().items[0].kb)); await g.answer('ok');
}
{ // Two ports are joined with hard tube: the bending comes first, leaving puts the tube down, and a bend made well once can be repeated.
  const s = { ...R.newGame(), xp: R.LEVELS.at(-1), callers: [], inbox: [] }; let job; do job = R.makeJob(s, 'dust'); while (!(job.pc = R.withParts(job.pc, { case: 'gust', board: 'basalt', cpu: 'volt5', ram1: 'flux16', ram2: null, gpu: 'lynx70', psu: 'brick1000', hdd: null, fan1: null, fan2: null, fan3: null, cooler: 'limpet', rad1: 'weir240', pump: 'otter', tank: 'pickle', fits: 'collar14', tube: 'icicle14' })));
  s.inbox.push(job); R.accept(s, job.id); Object.assign(job.pc, { joins: {}, panel: { on: false, screws: [true, true] }, coolant: { color: 'clear', level: 0, murky: false, tested: false } }); disk.set('pc-workshop', JSON.stringify(s));
  const g = open(); g.press('go-on'); g.go('bench'); g.press('mode', 'cable'); const pc = () => saved().jobs[0].pc; const from = (slot) => g.work(R.targets(pc(), 'cable').find((t) => t.kind === 'end' && t.slot === slot)); const to = (tube, slot) => g.work(R.targets(pc(), 'cable', { tube }).find((t) => t.kind === 'join' && t.slot === slot));
  from('tank'); assert.match(g.$('panel').innerHTML, /One end is on the water tank/); to('tank', 'pump'); assert.match(g.$('bend').innerHTML, /Bend 1 of/); await g.answer(''); assert.deepEqual(pc().joins, {}, 'a tube that was put down is on');
  to('tank', 'pump'); g.press('gun'); globalThis.document.fire('input', { target: { dataset: { act: 'angle' }, value: '90' } }); g.press('letgo'); g.press('bendbuy'); g.press('bendok'); await pause(5); assert.deepEqual([pc().joins, pc().bends], [{ tank: 'pump' }, { tank: 65 }]);
  from('pump'); from('pump'); assert.doesNotMatch(g.$('panel').innerHTML, /One end is on/); for (const [a, b] of [['pump', 'cooler'], ['cooler', 'rad1'], ['rad1', 'tank']]) { from(a); to(a, b); g.press('bendbuy'); g.press('bendok'); await pause(5); } assert.match(g.$('toast').textContent, /ring is closed/); assert(R.closed(pc()));
}
{ // The shop is saved every few seconds and when the page is left, closing time ends the day, and a window that is no longer in charge writes nothing.
  disk.clear(); disk.set('pc-workshop', JSON.stringify({ ...R.newGame(), callers: [], later: [] })); let g = open(); g.press('go-on'); g.frame(6); const { time } = saved(); assert(time > R.OPEN, 'it does not save by itself'); g.frame(1); assert.equal(saved().time, time); g.win.fire('pagehide'); assert(saved().time > time, 'leaving the page loses the last seconds');
  open().press('go-on'); disk.set('pc-workshop', JSON.stringify({ ...saved(), cash: 4242 })); g.frame(6); g.win.fire('pagehide'); assert.equal(saved().cash, 4242, 'an old window wrote over the shop');
  disk.clear(); disk.set('pc-workshop', JSON.stringify({ ...R.newGame(), callers: [], later: [], time: R.CLOSE - 0.1 })); g = open(); g.press('go-on'); g.frame(2); g.win.fire('keydown', { key: ' ' }); await until(() => g.$('morning').onclick, 'the shop to close by itself'); assert.equal(saved().day, 2);
}
{ // Compatibility mode is kept, and starts the game again with the shop saved.
  let again = 0; globalThis.location = { reload() { again++; } }; disk.clear(); disk.set('pc-workshop', JSON.stringify({ ...R.newGame(), cash: 555 })); const g = open(); g.press('go-on'); g.press('settings'); const flip = (on) => globalThis.document.fire('input', { target: { dataset: { act: 'compat' }, checked: on } });
  assert(g.$('dialog').innerHTML.includes('Compatibility mode')); flip(true); assert.deepEqual([again, JSON.parse(disk.get('pc-workshop-settings')).compat, saved().cash], [1, true, 555]); const h = open(); h.press('settings'); assert.match(h.$('dialog').innerHTML, /data-act="compat" checked/); flip(false); assert.equal(JSON.parse(disk.get('pc-workshop-settings')).compat, false);
}
console.log('main.js starts, saves, closes the day and opens again');
process.exit(); // messages on the screen would keep it waiting
