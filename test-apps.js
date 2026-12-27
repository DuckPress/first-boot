// Run with: npm test. Draws every page of every app for shops of all sizes, without a browser:
// nothing may be missing, no tag left open, and every button must do something.
import assert from 'node:assert';
import { readFileSync, readdirSync } from 'node:fs';
import { PARTS } from './src/parts.js';
import { TREE } from './src/tree.js';
import { FITTINGS } from './src/fittings.js';
import * as R from './src/rules.js';
import { appHtml, DESK, treeMap, achievements, unread } from './src/apps.js';
import { bookHtml, leafOf, turnTo } from './src/notebook.js';
import { NOTES, SYMPTOMS } from './src/people.js';
import { GOALS } from './src/goals.js';
import { GOAL_SIGNS } from './src/icons.js';
import { solderHtml } from './src/solder.js';
import { keymatHtml } from './src/keymat.js';
import * as KB from './src/keyboards.js';
import * as D from './src/computer.js';
import { clientHtml, freshClient, deskOf } from './src/client.js';

const seeded = (n) => () => { n = (n * 1664525 + 1013904223) >>> 0; return n / 2 ** 32; };
const rng = seeded(23);
const acts = new Set();
let pages = 0;
const EMPTY = ['img', 'input', 'br', 'path', 'circle', 'rect', 'ellipse', 'stop'];

function look(html, where) {
  pages++;
  const bad = html.match(/.{0,60}(undefined|NaN|\[object).{0,40}/);
  assert(!bad, `${where}: ${bad?.[0]}`);
  const open = [];
  for (const [, end, tag, self] of html.matchAll(/<(\/?)([a-z][a-z0-9]*)\b[^>]*?(\/?)>/gi)) {
    if (self || EMPTY.includes(tag)) continue;
    if (end) assert.equal(open.pop(), tag, `${where}: a closing ${tag} closes something else`); else open.push(tag);
  }
  assert.deepEqual(open, [], `${where}: left open`);
  const keys = [...html.matchAll(/data-key="([^"]*)"/g)].map((m) => m[1]);
  assert.equal(new Set(keys).size, keys.length, `${where}: two buttons share a key: ${keys.filter((x, i) => keys.indexOf(x) !== i)}`);
  for (const [, act] of html.matchAll(/data-act="([^"]*)"/g)) acts.add(act);
}

const kit = (state, ui, pc, station) => ({
  state, ui, pc, prefs: { music: true, sound: true, volume: 0.5, tunes: 0.5, station }, money: (n) => `$${n}`, many: (n, w) => `${n} ${w}`,
  payText: () => 'Pays', condition: (x) => (x.used ? 'Used, faulty' : 'New'), whose: () => 'Mei', whoseTag: () => '<span>Mei</span>', wrongText: () => 'Two things', showText: () => 'Nice',
  photo: () => 'x', photoPc: () => 'x', photoRoom: () => 'x', stations: [{ name: 'a', about: 'b', art: ['#000', '#fff'] }],
});

for (let i = 0; i < 24; i++) {
  const s = { ...R.newGame(rng), xp: [0, 100, R.LEVELS[4], R.LEVELS.at(-1)][i % 4], cash: 20000, rep: (i % 5) * 25 };
  if (i % 2) s.tools = Object.keys(TREE);
  if (i % 3) for (const id of Object.keys(FITTINGS)) R.fitOut(s, id);
  for (let d = 0; d < i; d++) {
    const j = s.inbox[0];
    if (j && !R.accept(s, j.id) && d % 2) R.giveUp(s, j);
    R.endDay(s, rng);
  }
  s.items.push({ id: 'pika60', used: true, broken: true }, { id: 'pika60', used: false }, { id: 'flux16', used: false });
  if (s.fit.owned.includes('window')) s.display.push({ pc: R.randomPc(5, rng, false), subject: 'PC from Jin', paid: 100, xp: 60 });
  R.buy(s, ['puck', 'puck'], 'slow');
  const ui = { ...D.freshDesk(), type: 'gpu', basket: i % 2 ? ['pika60', 'pika60', 'puck'] : [], fitsOnly: true };
  const k = kit(s, ui, i % 3 ? R.randomPc(3, rng) : undefined, i);

  D.setRoom(i % 2 ? 1100 : 690, 650, !(i % 2));
  for (const id of DESK) { D.openApp(ui, id); look(D.desktopHtml(k), id); }
  for (const m of [...s.inbox, ...s.mails].slice(0, 6)) { ui.mailAt = m.id; look(appHtml.mail(k), 'letter'); }
  { const s2 = { ...R.newGame(rng), xp: R.LEVELS.at(-1), ratings: Array(30).fill(5) }; for (let d = 0; d < 60 && !s2.mails.some((m) => m.offer); d++) { R.endDay(s2, rng); s2.ratings = Array(30).fill(5); } const m = s2.mails.find((x) => x.offer); const k2 = kit(s2, { ...ui, folder: 'jobs', mailAt: m.id }, undefined, 0); look(appHtml.mail(k2), 'offer'); R.sign(s2, m.id); const html = appHtml.mail(k2); look(html, 'signed offer'); assert(html.includes('Signed')); }
  for (const f of ['jobs', 'paid', 'junk']) { ui.folder = f; look(appHtml.mail(k), f); }

  ui.site = 'parts';
  for (const id of Object.keys(PARTS).filter((_, n) => n % 6 === i % 6)) {
    ui.shop.at = id; look(appHtml.web(k), id);
    ui.shop.at = ''; ui.type = PARTS[id].type; look(appHtml.web(k), ui.type);
  }
  ui.shop.find = '"white <b>'; look(appHtml.web(k), 'search');
  Object.assign(ui.shop, { find: '', page: 'basket' }); look(appHtml.web(k), 'basket');
  ui.site = 'school'; for (const id of Object.keys(TREE)) { ui.node = id; look(appHtml.web(k), id); }
  for (const id of Object.keys(FITTINGS)) { ui.planAt = id; look(appHtml.plan(k), id); }
  ui.shelfAt = 'pika60-1-'; look(appHtml.stock(k), 'shelf'); look(achievements(k), 'achievements');
  s.items.push({ id: 'pika60', used: true, broken: true, keep: 7 }); ui.shelfAt = i % 2 ? 'pika60-1-1-k7' : 'pika60-1--k7'; const theirs = appHtml.stock(k); look(theirs, "a customer's part"); assert(theirs.includes('Not yours to sell') && !theirs.includes('data-act="sell"'));
}

// Free build: a PC put together from nothing, part by part, with both cards drawn at every step.
{
  const F = await import('./src/freebuild.js'); const s = R.newFree(rng); const ui = D.freshDesk(); const k = kit(s, ui, undefined, 0); D.setRoom(1100, 650, false);
  for (const id of ['plan', 'hum']) D.openApp(ui, id); const desk = D.desktopHtml(k); look(desk, 'free desktop'); assert(!desk.includes('app-mail') && !desk.includes('Sell for'), 'free build still has mail or money');
  const [job] = s.jobs; const { pc } = job; const draw = (type, held) => { look(F.cardHtml({ state: s, job, money: k.money, tick: '', shut: false }), 'free card'); look(F.partsHtml({ pc, type, held, photo: () => 'x' }), `free parts, ${type}`); };
  for (let step = 0; step < 8; step++) {
    const type = F.nextType(pc); const fits = Object.keys(PARTS).filter((id) => PARTS[id].type === type && !PARTS[id].water && !PARTS[id].loop && (type !== 'cpu' || PARTS[id].graphics || PARTS[pc.parts.case.id].maxGpu) && R.SLOT_IDS.some((x) => R.SLOTS[x].type === type && !R.whyNotFit(pc, id, x))); if (!fits.length) break; /* a slim case has no room for fans */ const id = fits[Math.floor(rng() * fits.length)]; draw(type, { id });
    if (type === 'cooler') R.act(s, pc, R.targets(pc, 'install', 'paste').find((t) => t.kind === 'paste'), 'paste');
    pc.turned = R.twoSided(pc) && type === 'gpu'; const held = { id, broken: false, used: false }; R.act(s, pc, R.targets(pc, 'install', held).find((t) => t.kind === 'slot'), held); assert.equal(s.items.length, 0);
  }
  assert.equal(F.nextType(pc), 'fan', 'the eight parts a PC needs did not all go in'); for (const t of ['fan', 'strip', 'hub', 'sleeve']) draw(t, null);
  s.jobs[0].pc = R.surprisePc(rng); look(F.cardHtml({ state: s, job: s.jobs[0], money: k.money, tick: '', shut: true }), 'finished card');
  assert.equal(F.cleanName('<b>"My" & PC: 1/2</b>'), 'bMy  PC 12b');
}

{ // The filter says when it hides something, because a job may ask for a part that needs others along with it.
  const ui = { ...D.freshDesk(), site: 'parts', type: 'board', basket: [], fitsOnly: true }; const k = kit(R.newGame(rng), ui, R.randomPc(3, rng), 0);
  const html = appHtml.web(k); look(html, 'filtered'); assert.match(html, /items?, \d+ hidden</); ui.fitsOnly = false; assert(!/ hidden</.test(appHtml.web(k)));
}

const { at } = treeMap();
assert.equal(new Set(Object.values(at).map((p) => `${p.x} ${p.y}`)).size, Object.keys(TREE).length, 'two upgrades sit on top of each other');

// The keyboard mat: every tab, for every size and with everything chosen once, with and without an order.
for (const tab of ['size', 'case', 'mount', 'plate', 'switch', 'caps', 'colour', 'mods']) for (const id of Object.keys(tab === 'mods' ? KB.MODS : KB.PARTS_OF[tab])) {
  const kb = { ...KB.plainBoard(), ...(tab === 'mods' ? { mods: [id] } : { [tab]: id }) }; const kin = tab === 'switch' && Object.keys(KB.CASES).find((c) => (KB.CASES[c].family || '') === (KB.SWITCHES[id].family || '')); if (kin) kb.case = kin; const html = keymatHtml({ mat: { kb, tab, note: '' }, want: id.length % 2 ? { sizes: ['k65'], sound: 'deep', feel: 'smooth', colour: 'milk' } : null, money: (n) => `$${n}`, free: id.length % 3 === 0 }); look(html, `keyboard mat, ${tab} ${id}`);
  assert.equal(html.split('class="cap"').length - 1, KB.keysOf(kb.size).keys.length); assert.equal(html.includes(`data-id="${id}"`), !(tab === 'mods' ? KB.MODS : KB.PARTS_OF[tab])[id].shop, `${id} should ${KB.PARTS_OF[tab]?.[id]?.shop ? 'not ' : ''}be for sale`);
}
{ // The soldering mat, with every kind of capacitor on it, before and after.
  const item = { id: 'pika60', broken: true, caps: ['plain', 'dusty', 'scuffed', 'new', ...R.BAD_CAPS] }; const s = R.newGame(rng); const html = solderHtml(item); look(html, 'mat'); assert.equal(new Set(html.match(/aria-label="[^"]*"/g).map((l) => l.replace(/\d+/, ''))).size, 7, 'two kinds sound the same');
  assert(!/\b(bad|broken|faulty|fine)\b/i.test(html), 'the mat gives the answer away'); for (const i of [4, 5, 6]) R.solder(s, item, i); look(solderHtml(item, 'Done.'), 'mended mat');
}

// The customers' PCs, for every kind of job and everything their screens can show.
const filesBack = Array.from({ length: 80 }, (_, i) => i % 2 === 0);
for (const type of R.JOB_TYPES) {
  for (const shows of ['dark', 'nosignal', 'post', 'nokeys', 'nodisk', 'logo', 'desk']) {
    for (const app of ['', 'sieve', 'mark', 'links', 'system', 'rescue', 'tuner']) {
      const state = { ...R.newGame(rng), xp: R.LEVELS.at(-1) }; state.fit.owned.push('tuner'); const job = R.makeJob(state, type, rng); if (type === 'rescue') job.pc.parts.ssd = { id: 'dash500', used: false, broken: false, screws: [true], files: filesBack.pop() };
      R.plugAll(job.pc); if (shows === 'desk' && !R.pressPower(job.pc).ok) continue;
      if (job.pc.virus) R.scanFiles(job.pc, rng);
      if (app === 'mark') job.pc.score = 3000;
      for (const stage of ['idle', 'run', 'found', 'done', 'rung']) look(clientHtml({ state, job, seconds: 2, busy: false, cl: { ...freshClient(), shows, app, stage, ads: [0, 1, 4], picks: [1] } }), `${type} ${shows} ${app}`);
    }
  }
}
assert.deepEqual(deskOf({ name: 'Kofi', before: { cpu: 'x' } }), deskOf({ name: 'Kofi', before: { cpu: 'y' } }), 'a desktop changes between visits');

// Windows stack, step aside and close in order, and Back retraces the pages you came by.
const ui = D.freshDesk();
D.openApp(ui, 'mail'); D.openApp(ui, 'parts');
assert.deepEqual(ui.win.map((w) => w.app), ['mail', 'web']);
D.toggleApp(ui, 'mail'); assert(D.closeFront(ui)); assert.deepEqual(ui.win.map((w) => w.app), ['web']);
D.toggleApp(ui, 'web'); assert(ui.win[0].min); assert(!D.closeFront(ui), 'a window that was put away got closed');
D.visit(ui, 'news'); D.visit(ui, 'loft'); D.goBack(ui); assert.equal(ui.site, 'news'); D.goBack(ui); assert.equal(ui.site, 'parts');

// A window opened before the desktop knew its size, or on a larger one, still has all of itself on the screen. There is one way to stand up, not two.
for (const [w, h] of [[918, 538], [1350, 624], [1000, 560]]) {
  D.setRoom(1600, 900, false); const ui = { ...D.freshDesk(), type: 'gpu', basket: [], fitsOnly: true }; for (const id of DESK) D.openApp(ui, id); D.setRoom(w, h, false, w > 1300); const html = D.desktopHtml(kit(R.newGame(rng), ui, undefined, 0));
  for (const [, left, top, wide, high] of html.matchAll(/left:([\d.]+)px;top:([\d.]+)px;width:([\d.]+)px;height:([\d.]+)px/g)) assert(+left >= 0 && +top >= 0 && +left + +wide <= w && +top + +high <= h - 44, `a window hangs over the edge of ${w} x ${h}`);
  assert.equal((html.match(/data-act="away"/g) || []).length, w > 1300 ? 1 : 0);
}
{ // Receipts, the bank and junk do not count as mail that somebody is waiting on, and stay out of the inbox.
  const s = R.newGame(rng); const { length } = s.inbox; s.mails = ['receipt', 'bank', 'junk', 'person'].map((kind, i) => ({ id: 900 + i, day: 1, kind, from: 'A', subject: `S-${kind}`, text: 'T' })); assert.equal(unread(s), length + 1);
  const html = appHtml.mail(kit(s, D.freshDesk(), undefined, 0)); assert(html.includes('S-person') && !/S-(receipt|bank|junk)/.test(html));
}
{ // Every achievement has a drawing of its own.
  for (const id of Object.keys(GOALS)) assert(GOAL_SIGNS[id], `${id} has no drawing`); assert.equal(new Set(Object.values(GOAL_SIGNS)).size, Object.keys(GOALS).length);
}
{ // A window can fill the desktop, and goes back to where it was.
  const ui = D.freshDesk(); D.setRoom(1280, 760, false); D.openApp(ui, 'mail'); const s = R.newGame(rng); const draw = () => { const html = D.desktopHtml(kit(s, ui, undefined, 0)); look(html, 'a large window'); return html; }; const before = draw(); D.stretchApp(ui, 'mail'); assert(draw().includes('left:0;top:0;width:1280px;height:716px')); D.stretchApp(ui, 'mail'); assert.equal(draw().replace(/z-index:\d+/, ''), before.replace(/z-index:\d+/, ''));
}
{ // Every page of the notebook can be turned to, and everything that was found is on exactly one of them.
  const all = [...Object.keys(NOTES), ...Object.keys(SYMPTOMS).map((x) => `fault:${x}`)]; const seen = [];
  for (let at = 0; ; at = turnTo(all, at, 1)) { seen.push(bookHtml(all, at)); look(seen.at(-1), 'notebook'); if (turnTo(all, at, 1) === at) break; } const text = seen.join('');
  for (const { title } of [...Object.values(NOTES), ...Object.values(SYMPTOMS)]) assert.equal(text.split(`<h3>${title}</h3>`).length, 2, `${title} is not in the notebook once`);
  for (const key of all) assert(bookHtml(all, leafOf(all, key)).includes((key.startsWith('fault:') ? SYMPTOMS[key.slice(6)] : NOTES[key]).title)); assert.equal(turnTo(all, 0, -1), 0); assert(bookHtml([], 0).includes('Empty')); look(bookHtml([], 0), 'empty notebook');
}

// Lines joined by a script can end up behind a comment, where they do nothing and nobody notices. It has happened three times.
for (const file of readdirSync('src')) readFileSync(`src/${file}`, 'utf8').split('\n').forEach((line, i) => assert(!/\/\/ [^'"`]*\b(return;|return \w+;|else \w+\(|\w+\(\);)/.test(line), `src/${file}:${i + 1}: there is code in this comment`));

// The paper never promises a project that cannot come yet, whether it is the name or the level that is missing.
{
  const says = (xp, stars) => { const s = { ...R.newGame(rng), xp, ratings: Array(30).fill(stars) }; return appHtml.web(kit(s, { ...D.freshDesk(), site: 'news' }, undefined, 0)); };
  assert.match(says(300, 5), /once your shop reaches level 5/); assert.match(says(R.LEVELS.at(-1), 3), /only works with shops above 50/); assert.match(says(R.LEVELS.at(-1), 5), /have your number/);
}

// Every button and field has something behind it.
const main = readFileSync('src/main.js', 'utf8'); const actions = main.slice(main.indexOf('const ACTIONS'));
for (const act of acts) assert(actions.includes(`act === '${act}'`) || [`${act}(`, `${act}:`, `'${act}':`, `'${act}'(`, ` ${act},`].some((form) => actions.includes(form)), `nothing happens when you press "${act}"`);
console.log(`${pages} pages drawn on the shop computer and customers' PCs, with ${acts.size} kinds of button`);
