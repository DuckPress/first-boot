import { PARTS, TYPES, specs } from './parts.js';
import { TREE, BRANCHES } from './tree.js';
import { NOTES, SYMPTOMS } from './people.js';
import * as R from './rules.js';
import { COLOURS, EFFECTS, THEMES, lighting, ledSlots } from './style.js';
import { createScene } from './scene.js';
import { createSound } from './sound.js';
import { FITTINGS, LOOKS, PLACES } from './fittings.js';

const $ = (id) => document.getElementById(id);
const SAVE = 'pc-workshop';
const PREFS = 'pc-workshop-settings';
const money = (n) => `${n < 0 ? '−' : ''}$${Math.abs(n).toLocaleString('en-US')}`;
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
const starsText = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
const many = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const MODES = { remove: 'Remove', install: 'Install', cable: 'Cables', clean: 'Clean' };
const mouse = matchMedia('(pointer: fine)').matches;

const read = (key) => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
// Says whether it worked. A private window or a full disk can refuse.
const write = (key, value) => { try { localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value)); return true; } catch { return false; } };
const prefs = { sound: true, music: true, volume: 0.7, mouse: 1, high: true, ...read(PREFS) };

let saved = read(SAVE);
let state = null;
try { state = R.upgradeSave(saved); } catch { /* damaged: handled below */ }
// A shop that cannot be opened is set aside before a new one can write over it.
let lost = false;
try { const raw = localStorage.getItem(SAVE); lost = !!raw && !state && write(`${SAVE}-damaged`, raw); } catch { /* storage is blocked, so there was no shop to lose */ }
const fresh = () => ({ view: 'title', tab: 'mail', mode: 'remove', held: null, light: '', screen: '', busy: '', type: 'gpu', fitsOnly: true, basket: [], focus: null, warned: new Set(), jobShut: innerWidth < 900 });
let ui = fresh();
const NOT_SAVED = 'This browser is not letting the game save. Your shop will be gone when you close it.';
let toldUnsaved = false;
function store() {
  if (!state) return true;
  const ok = write(SAVE, state);
  if (!ok && !toldUnsaved) { toldUnsaved = true; toast(NOT_SAVED); }
  return ok;
}
const inShop = () => ['room', 'bench', 'computer'].includes(ui.view);

const job = () => (state && ui.view !== 'title' ? state.jobs.find((j) => j.id === state.bench) : null) || null;
const targets = () => (job() && !ui.busy ? R.targets(job().pc, ui.mode, ui.held) : []);
const demo = R.withParts(R.randomPc(1, Math.random, false), { case: 'gust', psu: 'brick1000', board: 'basaltpro', cpu: 'volt7', cooler: 'drift360', ram1: 'flux32', ram2: 'flux32', ssd: 'dash4000', gpu: 'tiger90', fan1: 'aurora', fan2: 'aurora', fan3: null, sleeves: 'sleeveb', strip1: 'silk', strip2: null, strip3: 'silk' });
Object.assign(demo, { on: true, tidy: true, dust: [], panel: { on: true, screws: [true, true] }, glow: { color: 'Cyan', effect: 'breathing', fault: '' } });

// ---------- Sound ----------
const sound = createSound(prefs);
const SOUNDS = sound.play;
for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => { const first = !sound.on; sound.start(); if (first) hear(); }, true);
// What the PC on the bench and the weather sound like right now.
function hear() {
  const pc = inShop() && job()?.pc;
  sound.fans(pc?.on ? R.noise(pc) - (ui.busy === 'mark' ? 0 : 3) : 0, scene.nearness());
  sound.rain(inShop() && R.raining(state.day));
}

// ---------- 3D view ----------
const scene = createScene($('view'), {
  onAct: doTarget,
  onMiss(slot) { const why = job() && R.whyNotTouch(job().pc, ui.mode, slot); if (why) toast(why); },
  onHover: showTip,
  onLook(place) { $('prompt').innerHTML = place && state ? `<kbd>E</kbd> ${placeName(place)}` : ''; $('cross').classList.toggle('on', !!place); },
  onGo(seen) {
    const place = onShelf(seen);
    if (place === 'far') toast('Too far away.');
    else if (place === 'computer') go('computer');
    else if (place === 'door') closeShop();
    else if (place.startsWith('note:')) readNote(place.slice(5));
    else if (place.startsWith('job:')) { toBench(Number(place.slice(4))); SOUNDS.part(); toast(`${owner(job())} is on the bench.`); render(); }
    else if (place.startsWith('show:')) lookAtShow(Number(place.slice(5)));
    else if (place === 'window') toast(state.display.length ? 'There is room for one more here.' : 'A PC of your own would look good here.');
    else if (place === 'bench' && job()) go('bench');
    else toast('Nothing here yet.');
  },
  onPause: pause,
  onFrame: tick,
  onSound: (name) => SOUNDS[name](state?.fit.floor),
});
const owner = (j) => (j.type === 'flip' ? `The ${j.subject}` : `${j.name}'s PC`);
// The second bench takes the first PC in the queue, and the shelf takes the rest.
function waiting() {
  const rest = state.jobs.filter((j) => j.id !== state.bench);
  return { spare: R.hasFitting(state, 'bench2') ? rest.shift() : null, rest };
}
// Pointing at the shelf itself means the next PC waiting on it.
function onShelf(place) {
  const { spare, rest } = waiting();
  const next = place === 'shelf' ? rest[0] : place === 'bench2' && spare;
  return next ? `job:${next.id}` : place;
}
function placeName(seen) {
  const place = onShelf(seen);
  if (place.startsWith('note:')) return 'Read the note';
  if (place.startsWith('job:')) { const j = state.jobs.find((x) => x.id === Number(place.slice(4))); return j ? `Put ${owner(j).replace('The ', 'the ')} on the bench` : ''; }
  if (place.startsWith('show:')) return `Look at the ${state.display[place.slice(5)]?.subject}`;
  return { bench2: 'Second bench', window: 'Display window', computer: 'Use the computer', door: 'Close up and go home', shelf: 'Empty shelf', bench: job() ? `Work on ${owner(job()).replace('The ', 'the ')}` : 'Workbench' }[place];
}

function doTarget(t) {
  const { pc } = job();
  const { held } = ui;
  const at = scene.where(t);
  if (at) scene.reach(at);
  if (t.kind === 'part') scene.slide(t.slot, true);
  const out = R.act(state, pc, t, held);
  SOUNDS[t.kind]();
  ui.light = ''; ui.screen = '';
  if (t.kind === 'slot') {
    ui.held = null;
    // Memory and fans usually go in several at a time, so pick up the next matching one.
    if (held.id && !PARTS[held.id].rad) ui.held = state.items.find((i) => i.id === held.id && i.used === held.used && R.SLOT_IDS.some((s) => !R.whyNotFit(pc, i.id, s))) || null;
  }
  if (t.kind === 'paste' || (t.kind === 'fill' && !R.canFill(pc))) ui.held = null;
  if (out) say(`${PARTS[out.id].name} is in your stock.`);
  render();
  if (t.kind === 'slot') scene.slide(t.slot, false);
  ui.focus = null;
}

function describe(slot) {
  if (slot === 'panel') return 'Side panel';
  const p = job().pc.parts[slot];
  const fault = R.owns(state, 'tester') && slot !== 'case' ? (p.broken ? '. Tester: faulty' : '. Tester: works') : '';
  return `${PARTS[p.id].name}${slot === 'case' ? '' : `, ${specs(PARTS[p.id])}`}${fault}`;
}
function showTip(h) {
  const tip = $('tip');
  tip.hidden = !h;
  if (!h) return;
  $('tiptext').textContent = h.target?.kind === 'part' && h.target.slot !== 'panel' ? `${h.target.label}. ${describe(h.target.slot)}` : h.target ? h.target.label : describe(h.slot);
  $('ring').style.setProperty('--k', h.progress ?? 0);
  $('ring').hidden = h.progress === undefined;
  tip.style.left = `${Math.min(h.x + 16, innerWidth - 240)}px`;
  tip.style.top = `${Math.min(h.y + 16, innerHeight - 90)}px`;
}

// Keyboard play at the bench: arrow keys choose a highlighted spot, Enter or Space works it.
$('view').addEventListener('keydown', (e) => {
  if (ui.view !== 'bench') return;
  const list = targets();
  if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) {
    e.preventDefault();
    if (!list.length) return say('Nothing to do in this mode.');
    const at = list.findIndex((t) => t.label === ui.focus?.label && t.i === ui.focus?.i && t.slot === ui.focus?.slot);
    ui.focus = list[(at + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + list.length + (at < 0 && e.key.match(/Left|Up/) ? 1 : 0)) % list.length];
    draw();
    say(ui.focus.label);
  } else if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && ui.focus) {
    e.preventDefault();
    const at = scene.where(ui.focus);
    if (!at) return;
    if (['screw', 'fill'].includes(ui.focus.kind)) scene.startHold(ui.focus, at.x, at.y); else doTarget(ui.focus);
  }
});
$('view').addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') scene.stopHold(); });

function draw() {
  if (ui.view === 'title' || !state) { if (state) scene.dress(state.fit); scene.setPc(demo, [], 'ok'); scene.setRoom({ pcs: [], boxes: 0 }); hear(); return; }
  const j = job();
  if (j?.pc.on) j.pc.heat = R.temperature(j.pc);
  scene.setPc(j?.pc, ui.view === 'bench' ? targets() : [], ui.light, ui.focus);
  scene.setHoldTime(R.owns(state, 'quick') ? 0.2 : 0.55);
  const { spare, rest } = waiting(); const closed = (x) => ({ id: x.id, box: x.pc.parts.case?.id });
  scene.dress(state.fit);
  scene.setRoom({ pcs: rest.map(closed), spare: spare && closed(spare), boxes: state.orders.length, shown: state.display.map((d) => { d.pc.heat = 50; return d.pc; }) });
  hear();
  const { held } = ui;
  if (ui.view !== 'bench') scene.setTool('none');
  else if (held === 'paste') scene.setTool('paste');
  else if (held?.coolant) scene.setTool('bottle');
  else if (held) scene.setTool('item', held.id || 'panel');
  else scene.setTool({ cable: 'plug', clean: 'can' }[ui.mode] || 'driver');
}

// ---------- Messages ----------
let toastTimer;
function toast(text) {
  $('toast').textContent = text;
  $('toast').hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { $('toast').hidden = true; }, 4200);
}
const say = (text) => { $('live').textContent = text; };
// Shows a pop-up and resolves with the value of the button that closed it ('' for Esc). The clock stops meanwhile.
function dialog(html, buttons = [['ok', 'OK']], look = '') {
  scene.unlock();
  const d = $('dialog');
  if (d.open) d.close('');
  d.className = look;
  d.innerHTML = `${html}<form method="dialog">${buttons.map(([value, text], i) => `<button value="${value}" class="${i ? '' : 'main'}" ${i ? '' : 'autofocus'}>${text}</button>`).join('')}</form>`;
  d.returnValue = '';
  d.showModal();
  return new Promise((done) => {
    d.addEventListener('close', () => { if (ui.view === 'room' && mouse) scene.lock(); done(d.returnValue); }, { once: true });
  });
}

// ---------- Clues ----------
function readNote(id) {
  const isNew = !state.notes.includes(id);
  if (isNew) { state.notes.push(id); store(); }
  SOUNDS.page();
  dialog(`<p>${NOTES[id].text}</p>${isNew ? `<small>Copied into your notebook. ${Object.keys(NOTES).filter((n) => state.notes.includes(n)).length} of ${Object.keys(NOTES).length} found.</small>` : ''}`, [['ok', 'Put it back']], 'sticky');
}
function notebook() {
  const page = (p) => `<article><h3>${p.title}</h3><p>${p.text}</p></article>`;
  const notes = Object.keys(NOTES).filter((n) => state.notes.includes(n)).map((n) => page(NOTES[n]));
  const seen = Object.keys(SYMPTOMS).filter((s) => state.notes.includes(`fault:${s}`)).map((s) => page(SYMPTOMS[s]));
  SOUNDS.page();
  return dialog(`<h2>Notebook</h2>${seen.length ? `<h3 class="soft">Faults you have met</h3>${seen.join('')}` : ''}<h3 class="soft">The old owner's notes (${notes.length} of ${Object.keys(NOTES).length})</h3>${notes.join('') || '<p>Empty. He used to stick them everywhere.</p>'}`, [['ok', 'Close']], 'book');
}

// ---------- Screens ----------
function renderTop() {
  $('top').hidden = !inShop();
  $('away').hidden = !['bench', 'computer'].includes(ui.view);
  $('walk').hidden = ui.view !== 'room';
  if ($('top').hidden) return;
  const level = R.levelOf(state); const next = R.nextLevelXp(state);
  const avg = state.ratings.length ? (state.ratings.reduce((a, b) => a + b, 0) / state.ratings.length).toFixed(1) : '–';
  $('top').innerHTML = `<span id="time"></span><span>Day <b>${state.day}</b></span><span class="${state.cash < 0 ? 'low' : ''}">Cash <b>${money(state.cash)}</b></span>
    <span>Level <b>${level}</b> ${next ? `<progress max="${next}" value="${state.xp}" aria-label="${state.xp} of ${next} experience"></progress>` : ''}</span><span>Rating <b>${avg}${avg === '–' ? '' : ' ★'}</b></span>
    <span class="end">Email <b>${state.inbox.length}</b></span><button data-act="book" data-key="book">Notebook (N)</button><button data-act="pause" data-key="pause">Menu</button>`;
  showTime();
}
function showTime() {
  const late = !state.relaxed && state.time >= R.CLOSE - 60;
  if ($('time')) $('time').innerHTML = state.relaxed ? 'Relaxed' : `<b class="${late ? 'late' : ''}">${R.clockText(state.time)}</b>`;
}

function dueText(j) {
  if (j.type === 'flip') return 'No deadline.';
  if (j.rush) return R.rushMissed(state, j) ? `Rush missed (${R.clockText(j.rush.by)}).` : `Rush: today by ${R.clockText(j.rush.by)}, for ${money(j.rush.extra)} extra.`;
  const d = R.daysLeft(state, j);
  const left = R.COLLECT_AFTER + d;
  return d > 1 ? `Due in ${d} days.` : d === 1 ? 'Due tomorrow.' : d === 0 ? 'Due today.' : `${many(-d, 'day')} late. ${left > 1 ? `They will take it back in ${left} days.` : 'They will take it back in the morning.'}`;
}
const payText = (j) => (j.type === 'flip' ? `You paid ${money(j.paid)}. Working, it would sell for ${money(R.resale(state, j.pc))}.` : j.vague ? `Pays ${money(j.pay)} plus the cost of any faulty part.` : `Pays ${money(j.pay)}${j.deposit ? `, ${money(j.deposit)} of it up front for parts` : ''}.`);

function renderJob() {
  const j = job();
  $('job').hidden = ui.view !== 'bench' || !j;
  if ($('job').hidden) return;
  const list = R.checklist(j); const flip = j.type === 'flip';
  $('job').innerHTML = `${state.jobs.length > 1 ? `<div class="chips">${state.jobs.map((x) => `<button data-act="bench" data-id="${x.id}" data-key="bench-${x.id}" aria-pressed="${x === j}">${x.name}</button>`).join('')}</div>` : ''}
    <details ${ui.jobShut ? '' : 'open'}><summary>${j.subject}</summary>
    <p class="soft">${flip ? '' : `From ${j.name}. `}<span class="${(!flip && R.daysLeft(state, j) < 0) || R.rushMissed(state, j) ? 'bad' : ''}">${dueText(j)}</span> ${payText(j)}</p><p>${j.text}</p>
    ${j.goals.style ? styleHtml(j) : ''}<ul class="check">${list.map((c) => `<li class="${c.ok ? 'ok' : ''}">${c.ok ? '✓' : '○'} ${c.text}<span class="sr">${c.ok ? ' (done)' : ' (not done)'}</span></li>`).join('')}</ul>
    <div class="row"><button class="main" data-act="finish" data-key="finish" ${list.some((c) => c.must && !c.ok) ? 'disabled' : ''}>${flip ? 'Sell it' : 'Send it back'}</button><button data-act="giveup" data-key="giveup">${flip ? 'Break for parts' : 'Give up'}</button>${flip && R.canDisplay(state) ? `<button data-act="show" data-key="show" ${list.some((c) => c.must && !c.ok) ? 'disabled' : ''}>Put it in the window</button>` : ''}</div></details>`;
}

function styleHtml(j) {
  const s = R.styleOf(j.pc, j.goals.style); const t = THEMES[j.goals.style.theme];
  const row = (name, n, max) => `<div><span>${name}</span><meter min="0" max="${max}" value="${n}">${n} of ${max}</meter><b>${n}</b></div>`;
  return `<div class="style"><b>${t.name}: ${s.total} of 100</b>${row('Colours', s.colours, 40)}${row('Lights', s.lights, 25)}${row('Tidiness', s.tidy, 20)}${row('Finish', s.finish, 15)}</div>`;
}
const wrongText = (n) => (n ? `You notice ${many(n, 'thing')} wrong.` : 'Nothing seems broken or unplugged.');
const condition = (i) => (!i.used ? 'New' : R.owns(state, 'tester') ? (i.broken ? 'Used, faulty' : 'Used, works') : 'Used, untested');
function trayHtml(pc) {
  if (pc.panel.on) return '<p class="soft">The side panel is on.</p>';
  const row = (key, title, note, on, why) => `<button class="item" data-act="hold" data-id="${key}" data-key="hold-${key}" aria-pressed="${on}" ${why ? 'aria-disabled="true"' : ''}><b>${title}</b><small>${why || note}</small></button>`;
  let html = '';
  if (pc.parts.case) html += row('panel', 'Side panel', 'Leaning on the bench', ui.held === 'panel', '');
  if (pc.parts.cpu && !pc.parts.cooler && !pc.paste) html += row('paste', 'Grey tube', 'Thermal paste', ui.held === 'paste', '');
  if (R.canFill(pc)) for (const [k, name] of Object.entries(R.COOLANTS)) html += row(`coolant-${k}`, `${name} coolant`, `Squeeze ${pc.coolant.level} of ${R.FULL}`, ui.held?.coolant === k, '');
  const open = (i) => R.SLOT_IDS.filter((s) => R.SLOTS[s].type === PARTS[i.id].type).map((s) => R.whyNotFit(pc, i.id, s));
  const rows = state.items.map((i, n) => ({ i, n, why: open(i).every(Boolean) ? open(i).at(-1) : '' })).sort((a, b) => !!a.why - !!b.why);
  html += rows.map(({ i, n, why }) => row(n, PARTS[i.id].name, `${condition(i)}. ${specs(PARTS[i.id])}`, ui.held === i, why)).join('');
  return html + (state.items.length ? '' : '<p class="soft">No parts in stock.</p>');
}

function renderPanel() {
  const j = job();
  $('panel').hidden = ui.view !== 'bench' || !j;
  if ($('panel').hidden) return;
  const { pc } = j;
  const n = targets().length;
  const about = pc.panel.on && ui.mode !== 'remove' ? 'The side panel is on.' : { remove: n ? 'Hold to turn a screw. Click to lift a part.' : 'Nothing will come off.', cable: n ? (targets()[0].kind === 'tie' ? 'All plugged in, and all over the place.' : 'Something is unplugged.') : 'Every cable is plugged in and tied back.', clean: n ? 'Click the dust.' : 'No dust left. Lovely.' }[ui.mode];
  $('panel').innerHTML = `<div class="modes" role="group" aria-label="What to do with the PC">${Object.entries(MODES).map(([m, t], i) => `<button data-act="mode" data-id="${m}" data-key="mode-${m}" aria-pressed="${ui.mode === m}">${t} <kbd>${i + 1}</kbd></button>`).join('')}</div>
    <div class="tray">${ui.mode === 'install' ? trayHtml(pc) : `<p class="soft">${about}</p>`}</div>
    <div class="test"><div class="screen ${pc.on ? 'lit' : ''}" role="status">${screenHtml(pc)}</div>
    <div class="row"><button class="power" data-act="power" data-key="power" ${ui.busy || !pc.parts.board ? 'disabled' : ''}>${pc.on ? 'Turn off' : 'Power'}</button>
    ${pc.on ? `<button data-act="scan" data-key="scan" ${ui.busy ? 'disabled' : ''}>Virus scan</button><button data-act="mark" data-key="mark" ${ui.busy ? 'disabled' : ''}>FrameMark</button>` : ''}</div>${pc.on ? lightsHtml(pc) : ''}</div>`;
}
function lightsHtml(pc) {
  const l = lighting(pc);
  if (!l.lit.length && !ledSlots(pc).length) return '';
  const { color, effect, fault } = pc.glow;
  return `<fieldset class="lights"><legend>Lights</legend><div class="swatches">${Object.entries(COLOURS).map(([name, hex]) => `<button data-act="colour" data-id="${name}" data-key="colour-${name}" aria-pressed="${color === name}" title="${name}" aria-label="${name}" style="--c:${hex}">${name === 'Off' ? '✕' : ''}</button>`).join('')}</div>
    <p>${color}</p><label>Effect <select data-act="effect" data-key="effect">${Object.entries(EFFECTS).map(([k, n]) => `<option value="${k}" ${effect === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <small>${l.leds} of ${l.budget} lights on the 5 V plugs${l.over ? '. That is too many: the last one flickers' : ''}${l.dark ? `. ${many(l.dark, 'light')} not plugged in` : ''}</small>
    <div class="row"><button data-act="sync" data-key="sync">Sync all</button><button data-act="count" data-key="count">Count lights</button></div></fieldset>`;
}
function screenHtml(pc) {
  if (ui.busy === 'boot') return '<p>…</p>';
  if (ui.busy) return `<p>${ui.busy === 'scan' ? 'Scanning files…' : 'Running FrameMark…'}</p><div class="load" style="--t:${appSeconds()}s"></div>`;
  if (ui.screen) return `<p>${ui.screen}</p>`;
  if (pc.on) return `<p>${R.ramGb(pc)} GB memory, ${PARTS[pc.parts.ssd.id].name.replace('Dash ', '')} of storage.<br>Under load: ${R.temperature(pc)} °C, ${R.noise(pc)} dB.</p>`;
  return '<p class="off">Test screen</p>';
}

function mailHtml() {
  const full = state.jobs.length >= R.maxJobs(state);
  return `<h2>Email</h2><p class="soft">${state.jobs.length} of ${R.maxJobs(state)} places in the shop are taken.</p>${state.inbox.map((j) => `<article><h3>${j.subject}${j.rush ? ' <span class="tag">Rush</span>' : ''}</h3><p class="soft">From ${j.name}</p><p>${j.text}</p>
    <p><b>${payText(j)}</b> ${j.rush ? `${money(j.rush.extra)} more if it is ready by ${R.clockText(j.rush.by)} today.` : `You would have ${many(R.jobDays(state, j), 'day')}.`}</p><button class="main" data-act="accept" data-id="${j.id}" data-key="accept-${j.id}" ${full ? 'disabled' : ''}>Take the job</button></article>`).join('') || '<p>No new email today.</p>'}`;
}
function usedHtml() {
  const full = state.jobs.length >= R.maxJobs(state);
  if (R.levelOf(state) < 2) return '<h2>Used PCs</h2><p>Sellers want to see a shop with some reputation first. Come back at level 2.</p>';
  return `<h2>Used PCs</h2><p class="soft">No returns, no promises. Whatever you buy takes a place in the shop.</p>${state.market.map((l) => `<article><h3>${[l.pc.parts.cpu, l.pc.parts.gpu].map((p) => PARTS[p.id].name).join(' and ')}, ${R.ramGb(l.pc)} GB</h3><p class="soft">Sold by ${l.seller}</p><p>“${l.note}”</p>
    <p>If it worked, it would sell for about <b>${money(R.resale(state, l.pc))}</b>.${R.owns(state, 'eye') ? ` ${wrongText(R.faultCount(l.pc))}` : ''}</p><button class="main" data-act="used" data-id="${l.id}" data-key="used-${l.id}" ${full || state.cash < l.price ? 'disabled' : ''}>Buy for ${money(l.price)}</button></article>`).join('') || '<p>Nothing for sale today.</p>'}`;
}
function shopHtml() {
  const level = R.levelOf(state); const pc = job()?.pc;
  const filter = ui.fitsOnly && pc;
  const rows = Object.entries(PARTS).filter(([id, p]) => p.type === ui.type && (!filter || R.suits(pc, id))).sort((a, b) => a[1].price - b[1].price);
  const total = ui.basket.reduce((s, id) => s + R.partPrice(state, id), 0);
  return `<h2>Parts shop</h2><div class="chips">${Object.entries(TYPES).map(([t, name]) => `<button data-act="type" data-id="${t}" data-key="type-${t}" aria-pressed="${ui.type === t}">${name}</button>`).join('')}</div>
    ${pc ? `<label class="tick"><input type="checkbox" data-act="fits" data-key="fits" ${ui.fitsOnly ? 'checked' : ''}> Only show what fits the PC on the bench</label>` : ''}
    <div class="cols"><div>${rows.map(([id, p]) => `<div class="line"><div><b>${p.name}</b><small>${specs(p)}</small></div>
      ${p.level > level ? `<span class="soft">Level ${p.level}</span>` : `<button data-act="add" data-id="${id}" data-key="add-${id}" aria-label="Add ${p.name} to basket, ${money(R.partPrice(state, id))}">${money(R.partPrice(state, id))}</button>`}</div>`).join('') || `<p>Nothing in this group fits that PC.${ui.type === 'strip' ? ' There is nowhere on the board to plug a light in.' : ''}</p>`}</div>
    <aside><h3>Basket</h3>${ui.basket.map((id, n) => `<div class="line"><span>${PARTS[id].name}</span><button data-act="drop" data-id="${n}" data-key="drop-${n}" aria-label="Remove ${PARTS[id].name} from basket">${money(R.partPrice(state, id))} ✕</button></div>`).join('') || '<p class="soft">Empty. Each order has one delivery fee.</p>'}
      ${Object.entries(R.DELIVERY).map(([k, d]) => `<button class="${k === 'slow' ? 'main' : ''} wide" data-act="buy" data-id="${k}" data-key="buy-${k}" ${ui.basket.length ? '' : 'disabled'}>${d.name}: ${money(total + R.deliveryPrice(state, k))}</button>`).join('')}
      ${state.orders.length ? `<p class="soft">Arriving tomorrow: ${state.orders.map((id) => PARTS[id].name).join(', ')}</p>` : ''}</aside></div>`;
}
const stockHtml = () => `<h2>Stock</h2>${state.items.map((i, n) => `<div class="line"><div><b>${PARTS[i.id].name}</b><small>${condition(i)}. ${specs(PARTS[i.id])}</small></div><button data-act="sell" data-id="${n}" data-key="sell-${n}">Sell for ${money(R.sellPrice(state, i))}</button></div>`).join('') || '<p>Nothing in stock.</p>'}`;
// One upgrade, with everything that grows out of it nested inside.
function nodeHtml(id) {
  const u = TREE[id]; const has = R.owns(state, id); const why = has ? '' : R.whyNotUpgrade(state, id);
  const cost = u.price ? money(u.price) : '1 point';
  const next = Object.keys(TREE).filter((k) => TREE[k].needs === id);
  return `<li><div class="node ${has ? 'has' : why ? 'shut' : 'open'}"><b>${u.name}</b><small>${u.text}</small>
    ${has ? `<span class="good">✓ ${u.price ? 'Owned' : 'Learned'}</span>` : `<button data-act="upgrade" data-id="${id}" data-key="upgrade-${id}" aria-label="${u.price ? 'Buy' : 'Learn'} ${u.name}, ${cost}" class="${why ? '' : 'main'}" ${why ? 'disabled' : ''}>${u.price ? 'Buy' : 'Learn'}: ${cost}</button>${why ? `<small>${why}</small>` : ''}`}</div>
    ${next.length ? `<ul>${next.map(nodeHtml).join('')}</ul>` : ''}</li>`;
}
function treeHtml() {
  const points = R.skillPoints(state); const next = R.nextLevelXp(state);
  return `<h2>Upgrades</h2><p>You have <b>${many(points, 'skill point')}</b>. <span class="soft">${next ? 'Each new level brings one.' : 'Every 1,000 experience brings another.'} Tools cost money instead.</span></p>
    <div class="tree">${Object.entries(BRANCHES).map(([b, name]) => `<section><h3>${name}</h3><ul>${Object.keys(TREE).filter((id) => TREE[id].branch === b && !TREE[id].needs).map(nodeHtml).join('')}</ul></section>`).join('')}</div>`;
}
// ---------- Doing up the shop ----------
function fitHtml() {
  const n = R.appeal(state);
  const row = (id) => {
    const f = FITTINGS[id]; const has = R.hasFitting(state, id); const why = R.whyNotFitting(state, id); const up = state.fit[f.kind] === id || (has && f.kind === 'extra');
    const about = [f.text, f.appeal ? `Appeal ${f.appeal}` : ''].filter(Boolean).join(' ');
    return `<div class="line"><div class="fit">${f.kind === 'paint' ? `<i style="background:#${f.tone.toString(16).padStart(6, '0')}"></i>` : ''}<div><b>${f.name}</b><small>${about || 'Came with the shop'}</small></div></div>
      ${up ? `<span class="good">✓ ${f.kind === 'extra' ? 'Yours' : 'In use'}</span>` : `<span>${why ? `<small>${why}</small>` : ''}<button data-act="fit" data-id="${id}" data-key="fit-${id}" class="${has || why ? '' : 'main'}" ${why ? 'disabled' : ''} aria-label="${has ? 'Use' : 'Buy'} ${f.name}${has ? '' : `, ${money(f.price)}`}">${has ? 'Use this' : `Buy: ${money(f.price)}`}</button></span>`}</div>`;
  };
  const group = (kind, name) => `<section><h3>${name}</h3>${Object.keys(FITTINGS).filter((id) => FITTINGS[id].kind === kind).map(row).join('')}</section>`;
  return `<h2>Your shop</h2><p>Appeal <b>${n}</b>. <span class="soft">${n ? `New customers pay ${R.appealPay(state)}% more for your work.` : 'A smarter shop brings customers who pay more for your work.'}</span></p>
    <div class="tree">${group('extra', 'Furniture')}${Object.entries(LOOKS).map(([k, name]) => group(k, name)).join('')}</div>
    ${R.hasFitting(state, 'window') ? `<h3>In the window (${state.display.length} of ${PLACES})</h3>${state.display.map((d, i) => `<div class="line"><div><b>${d.subject}</b><small>${showText(d)}</small></div><button data-act="unshow" data-id="${i}" data-key="unshow-${i}">Sell for ${money(R.resale(state, d.pc))}</button></div>`).join('') || '<p class="soft">Empty. Finish a used PC, then choose “Put it in the window”.</p>'}` : ''}`;
}
const showText = (d) => ['People walk straight past it.', 'People slow down to look.', 'People stop and point.', 'There are nose prints on the glass.'][R.showing(d.pc)];
async function lookAtShow(i) {
  const d = state.display[i];
  if (!d) return;
  const name = (slot) => PARTS[d.pc.parts[slot].id].name;
  const sell = await dialog(`<h2>${d.subject}</h2><p>${name('cpu')}, ${name('gpu')}, ${R.ramGb(d.pc)} GB.</p><p>${showText(d)} <span class="soft">Appeal ${R.showing(d.pc)}.</span></p>`, [['', 'Leave it there'], ['yes', `Sell for ${money(R.resale(state, d.pc))}`]]);
  if (sell) sellShow(i);
}
function sellShow(i) { const d = R.sellFromWindow(state, i); render(); showResult(d); }

function renderComputer() {
  $('computer').hidden = ui.view !== 'computer';
  if ($('computer').hidden) return;
  const points = R.skillPoints(state);
  const tabs = { mail: `Email (${state.inbox.length})`, shop: `Parts shop${ui.basket.length ? ` (${ui.basket.length})` : ''}`, used: 'Used PCs', stock: 'Stock', tree: `Upgrades${points > 0 ? ` (${points})` : ''}`, fit: 'Your shop' };
  const top = $('page')?.scrollTop || 0; const was = $('page')?.dataset.tab;
  $('computer').innerHTML = `<nav aria-label="Computer">${Object.entries(tabs).map(([t, n]) => `<button data-act="tab" data-id="${t}" data-key="tab-${t}" aria-pressed="${ui.tab === t}">${n}</button>`).join('')}</nav>
    <div id="page" data-tab="${ui.tab}">${{ mail: mailHtml, shop: shopHtml, used: usedHtml, stock: stockHtml, tree: treeHtml, fit: fitHtml }[ui.tab]()}</div>`;
  if (was === ui.tab) $('page').scrollTop = top;
}
function renderTitle() {
  $('title').hidden = ui.view !== 'title';
  $('go-on').hidden = !state;
  if (state) $('go-on').textContent = `Continue: day ${state.day}, ${money(state.cash)}`;
}

function render() {
  const key = document.activeElement?.dataset?.key;
  renderTitle(); renderTop(); renderJob(); renderPanel(); renderComputer();
  if (key) document.querySelector(`[data-key="${key}"]`)?.focus({ preventScroll: true });
  draw();
  if (inShop()) store();
}

// ---------- The clock ----------
let sinceSave = 0; let sinceHeard = 0; let shownMinute = -1;
const running = () => inShop() && !state.relaxed && !$('dialog').open && !document.hidden;
function tick(dt) {
  if (!state || !inShop()) return;
  if ((sinceHeard += dt) > 0.25) { sinceHeard = 0; hear(); } // the PC gets quieter as you walk away
  if (state.relaxed) { const now = new Date(); const m = now.getHours() * 60 + now.getMinutes(); if (m !== shownMinute) { shownMinute = m; scene.setClock(11.5, m / 60); } return; }
  if (!running()) return;
  state.time += dt * R.MINUTES_PER_SECOND;
  sinceSave += dt;
  if (sinceSave > 5) { sinceSave = 0; store(); }
  const minute = Math.floor(state.time);
  if (minute === shownMinute) return;
  shownMinute = minute;
  scene.setClock(state.time / 60);
  showTime();
  const once = (key, text) => { if (!ui.warned.has(key)) { ui.warned.add(key); SOUNDS.bell(); toast(text); } };
  if (state.time >= R.CLOSE - 60) once('hour', 'One hour until closing.');
  if (state.time >= R.CLOSE - 15) once('soon', 'Fifteen minutes until closing.');
  for (const j of state.jobs) if (j.rush && !R.rushMissed(state, j) && j.rush.by - state.time <= 30) once(`rush${j.id}`, `${j.name} needs that PC by ${R.clockText(j.rush.by)}.`);
  if (state.time >= R.CLOSE && !ui.busy) closeShop();
}

let skip = false;
const skipper = (e) => { if (ui.view === 'night') { e.preventDefault(); skip = true; } };
addEventListener('keydown', skipper); addEventListener('pointerdown', skipper);
// Runs `step` from 0 to 1. A key press or click jumps to the end.
async function play(seconds, step = () => {}) {
  const start = performance.now();
  for (let k = 0; k < 1;) { k = skip ? 1 : Math.min((performance.now() - start) / 1000 / seconds, 1); step(k); if (k < 1) await wait(16); }
}
async function closeShop() {
  const from = state.relaxed ? 16.5 : state.time / 60;
  const day = state.day;
  const forced = !state.relaxed && state.time >= R.CLOSE;
  const news = R.endDay(state);
  store();
  skip = false;
  Object.assign(ui, { view: 'night', held: null, light: '', screen: '', focus: null, warned: new Set() });
  scene.unlock(); showTip(null); $('toast').hidden = true;
  scene.setView('door');
  render();
  await play(1.1);
  SOUNDS.click(); scene.setLamps(0);
  await play(0.5);
  await play(3, (k) => scene.setClock(from + (21.5 - from) * k));
  await play(0.6);
  const late = state.jobs.filter((j) => j.type !== 'flip' && R.daysLeft(state, j) <= 0);
  $('night').innerHTML = `<div><p class="soft">${forced ? 'Closing time' : 'You lock up'}</p><h2>Day ${day}</h2><p class="big ${news.earned < 0 ? 'low' : ''}">${news.earned < 0 ? '' : '+'}${money(news.earned)} <small>in the till</small></p>
    <ul><li>${many(news.done, 'PC')} finished</li>${news.puddles ? '<li class="low">There is a puddle on the shelf. A loop has run dry.</li>' : ''}${news.collected.map((c) => `<li class="low">${c.name} got tired of waiting and took the PC back${c.cost > 0 ? `: ${money(-c.cost)}` : ''}</li>`).join('')}${news.bill ? `<li>Rent and power: ${money(-news.bill)}</li>` : ''}<li>${many(news.mail, 'new email')} for the morning</li>${news.delivered ? `<li>${many(news.delivered, 'part')} on the doorstep</li>` : ''}${late.map((j) => `<li class="low">${owner(j)}: ${dueText(j).replace(/^./, (c) => c.toLowerCase())}</li>`).join('')}</ul>
    <button class="main" id="morning">Open up on day ${state.day}</button></div>`;
  $('night').classList.add('on');
  $('morning').focus({ preventScroll: true });
  $('morning').onclick = async () => {
    $('morning').onclick = null;
    $('fade').classList.add('on');
    await wait(450);
    $('night').classList.remove('on');
    openShop();
    await wait(80);
    $('fade').classList.remove('on');
    SOUNDS.bell();
  };
}
function openShop() {
  shownMinute = -1;
  scene.setLamps(1);
  scene.setClock(state.relaxed ? 11.5 : state.time / 60);
  scene.setRain(R.raining(state.day));
  ui.view = 'room';
  scene.setView('room', true);
  render();
  if (mouse) scene.lock();
}

// ---------- Title, pause and settings ----------
function toTitle() {
  ui = fresh();
  scene.unlock();
  scene.setLamps(0.1); scene.setRain(false); scene.setClock(20.2);
  scene.setView('title', true);
  render();
}
async function newShop() {
  const how = await dialog(`<h2>New shop</h2>${state ? `<p class="bad">This replaces your shop on day ${state.day}.</p>` : ''}<p><b>Normal:</b> the shop is open from 9:00 to 18:00, about eight minutes. Rush jobs pay extra.</p><p><b>Relaxed:</b> no clock. You go home when you feel like it.</p>`, [['normal', 'Normal'], ['relaxed', 'Relaxed'], ['', 'Back']]);
  if (!how) return;
  state = R.newGame(Math.random, how === 'relaxed');
  saved = state;
  scene.setView('door', true); // start by the door
  openShop();
  dialog(`<p>The shop is yours now. The kettle works. The rest you will have to find out.</p><p>I left notes. I never was much good at explaining.</p><p class="sign">R.</p>
    <table class="controls"><tr><td><kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd></td><td>Walk</td></tr><tr><td>Mouse</td><td>Look</td></tr><tr><td><kbd>E</kbd> or click</td><td>Use, and step away again</td></tr><tr><td><kbd>N</kbd></td><td>Notebook</td></tr><tr><td><kbd>Esc</kbd></td><td>Pause</td></tr></table>`, [['ok', 'Go in']], 'letter');
}
function goOn() {
  const old = saved?.v === 1;
  saved = state;
  scene.setView('door', true);
  openShop();
  if (old) dialog('<h2>The shop has been refitted</h2><p>Your cash, level, tools and stock came with you. The PCs you were working on went back to their owners.</p>');
}
function settings() {
  return dialog(`<h2>Settings</h2><label class="tick"><input type="checkbox" data-act="sound" ${prefs.sound ? 'checked' : ''}> Sound</label>
    <label class="tick"><input type="checkbox" data-act="music" ${prefs.music ? 'checked' : ''}> Music</label>
    <label class="tick">Volume <input type="range" data-act="volume" min="0" max="1" step="0.05" value="${prefs.volume}"></label>
    <label class="tick"><input type="checkbox" data-act="high" ${prefs.high ? 'checked' : ''}> High quality graphics</label>
    <label class="tick"><input type="checkbox" data-act="full" ${document.fullscreenElement ? 'checked' : ''}> Full screen</label>
    <label class="tick">Mouse speed <input type="range" data-act="mouse" min="0.3" max="2.5" step="0.1" value="${prefs.mouse}"></label>`, [['ok', 'Done']]);
}
async function pause() {
  if (!inShop() || $('dialog').open) return;
  const pick = await dialog(`<h2>Paused</h2><p class="soft">${state.relaxed ? '' : 'The clock has stopped. '}${store() ? 'Your shop is saved.</p>' : `</p><p class="bad">${NOT_SAVED}</p>`}`, [['', 'Carry on'], ['book', 'Notebook'], ['set', 'Settings'], ['quit', 'Quit to title']], 'stack');
  if (pick === 'book') await notebook();
  if (pick === 'set') await settings();
  if (pick === 'quit') { store(); toTitle(); } else if (pick) pause();
}
function applySound() { sound.apply(); write(PREFS, prefs); }
function applyPrefs() { scene.setQuality(prefs.high); scene.setMouseSpeed(prefs.mouse); sound.apply(); write(PREFS, prefs); }

// ---------- Doing things ----------
function go(view) {
  ui.view = view;
  scene.setView(view === 'computer' ? 'desk' : view);
  if (view !== 'room') scene.unlock(); else if (mouse) scene.lock();
  showTip(null);
  render();
}
function toBench(id) { state.bench = id; Object.assign(ui, { mode: 'remove', held: null, light: '', screen: '', focus: null }); }

async function power() {
  const { pc } = job();
  if (pc.on) { SOUNDS.click(); pc.on = false; ui.light = ''; ui.screen = ''; render(); return; }
  const result = R.boot(pc); // the result is held back until the lights have run
  Object.assign(ui, { busy: 'boot', screen: '', held: null });
  SOUNDS.click();
  if (result.light !== 'none') {
    const stages = ['cpu', 'dram', 'vga', 'boot'];
    for (const stage of stages) {
      ui.light = stage; render();
      await wait(330);
      if (result.light === stage || result.light === 'all') break;
      SOUNDS.beep(stages.indexOf(stage));
    }
  } else { render(); await wait(700); }
  R.pressPower(pc);
  Object.assign(ui, { busy: '', light: result.light, screen: result.text + (!result.ok && R.owns(state, 'ear') ? `<br>${wrongText(R.faultCount(pc))}` : '') });
  SOUNDS[result.ok ? 'good' : /gurgl/.test(result.text) ? 'gurgle' : 'bad']();
  if (!result.ok && !state.notes.includes(`fault:${result.light}`)) { state.notes.push(`fault:${result.light}`); toast('A new page in your notebook.'); }
  render();
}
const appSeconds = () => (R.owns(state, 'prep') ? 1 : 2);
async function runApp(app) {
  const { pc } = job();
  ui.busy = app; render();
  await wait(appSeconds() * 1000);
  ui.busy = '';
  if (app === 'scan') { ui.screen = pc.virus ? 'Found and removed 14 nasty files.' : 'No viruses found.'; pc.virus = false; } else { pc.score = R.benchmark(pc); ui.screen = `FrameMark score: <b>${pc.score.toLocaleString('en-US')}</b>`; }
  SOUNDS.good();
  render();
}

function finish() {
  const d = R.finish(state, job());
  if (!d) return;
  toBench(state.bench);
  if (!state.jobs.length) go('room'); else render();
  showResult(d);
}
function showResult(d) {
  SOUNDS.cash();
  const unlocked = d.level ? [...Object.values(PARTS), ...Object.values(TREE), ...Object.values(FITTINGS)].filter((p) => p.level === d.level).map((p) => p.name) : [];
  const paid = [`Paid ${money(d.pay)}`, d.refund && `${money(d.refund)} for the faulty parts`, d.extra && `${money(d.extra)} for the rush`, d.praise && `${money(d.praise)} because it looks ${d.style >= 90 ? 'incredible' : 'great'}`, d.tip && `a ${money(d.tip)} tip`].filter(Boolean).join(', plus ');
  dialog(`${d.type === 'flip' ? `<h2>Sold for ${money(d.pay)}</h2><p>That is ${d.profit < 0 ? `${money(-d.profit)} less` : `${money(d.profit)} more`} than you paid, before parts.</p>`
    : `<h2>${d.stars === 5 ? `${d.name} is delighted` : d.stars === 4 ? `${d.name} says thanks` : `${d.name} is not impressed`}</h2><p class="stars" aria-label="${d.stars} out of 5 stars">${starsText(d.stars)}</p><p>${paid}.${d.missed ? ' The rush was missed.' : ''}${d.late ? ` It was ${many(d.late, 'day')} late.` : ''}</p>`}
    <p>You earned ${d.xp} experience.</p>${d.level ? `<h3>Level ${d.level}</h3><p>${unlocked.length ? `Now available: ${unlocked.join(', ')}.` : 'Harder jobs are on their way.'}</p><p>You have ${many(R.skillPoints(state), 'skill point')} to spend at the computer.</p>` : ''}`, [['ok', 'Next']]);
}

const ACTIONS = {
  book: notebook, pause, away: () => go('room'),
  'go-on': goOn, 'new-shop': newShop, settings,
  tab: (id) => { ui.tab = id; render(); $('page').scrollTop = 0; },
  mode(id) { ui.mode = id; ui.held = null; ui.focus = null; if (job().pc.on) { job().pc.on = false; ui.screen = ''; ui.light = ''; } render(); },
  hold(id) {
    if (id.startsWith('coolant-')) { const coolant = id.slice(8); ui.held = ui.held?.coolant === coolant ? null : { coolant }; ui.focus = null; return render(); }
    const item = id === 'panel' || id === 'paste' ? id : state.items[id];
    const { pc } = job();
    if (item.id) { const why = R.SLOT_IDS.filter((s) => R.SLOTS[s].type === PARTS[item.id].type).map((s) => R.whyNotFit(pc, item.id, s)); if (why.every(Boolean)) return toast(why.at(-1)); }
    ui.held = ui.held === item ? null : item; ui.focus = null;
    render();
  },
  bench: (id) => { toBench(Number(id)); render(); },
  colour(name) { job().pc.glow.color = name; SOUNDS.cable(); render(); },
  sync() { const { glow } = job().pc; if (glow.fault === 'odd') { glow.fault = ''; SOUNDS.good(); } else SOUNDS.cable(); render(); },
  count() { const { glow } = job().pc; if (glow.fault === 'half') { glow.fault = ''; SOUNDS.good(); } else SOUNDS.cable(); render(); },
  power, scan: () => runApp('scan'), mark: () => runApp('mark'), finish,
  async giveup() {
    const j = job(); const flip = j.type === 'flip';
    const owed = R.missingParts(j);
    const sure = await dialog(flip ? '<h2>Break it for parts?</h2><p>Every part goes into your stock, working or not.</p>' : `<h2>Send it back unfinished?</h2><p>${j.name} gives you one star${j.deposit ? ` and gets the ${money(j.deposit)} deposit back` : ''}.</p>${owed ? `<p class="bad">Parts are missing from the PC. You will be charged ${money(owed)} for them.</p>` : ''}`, [['yes', flip ? 'Break it up' : 'Give up'], ['', 'Keep working']]);
    if (!sure) return;
    R.giveUp(state, j); toBench(state.bench);
    if (state.jobs.length) render(); else go('room');
  },
  accept(id) { const why = R.accept(state, Number(id)); if (why) return toast(why); SOUNDS.knock(); toast('Someone knocks, and leaves a PC.'); render(); },
  used(id) { const why = R.buyUsed(state, Number(id)); if (why) return toast(why); SOUNDS.knock(); toast('It is yours now. For better or worse.'); render(); },
  type: (id) => { ui.type = id; render(); },
  add: (id) => { ui.basket.push(id); SOUNDS.cable(); render(); },
  drop: (id) => { ui.basket.splice(id, 1); render(); },
  buy(speed) { const why = R.buy(state, ui.basket, speed); if (why) return toast(why); ui.basket = []; SOUNDS[speed === 'fast' ? 'bell' : 'cable'](); toast(speed === 'fast' ? 'A courier drops the parts in your stock.' : 'Ordered for tomorrow.'); render(); },
  sell(id) { const item = state.items[id]; if (ui.held === item) ui.held = null; R.sell(state, item); SOUNDS.cable(); render(); },
  fit(id) { const isNew = !R.hasFitting(state, id); const why = R.fitOut(state, id); if (why) return toast(why); SOUNDS[isNew ? 'hammer' : 'click'](); render(); },
  show() { const j = job(); if (!R.putInWindow(state, j)) return; SOUNDS.good(); toBench(state.bench); toast(showText(state.display.at(-1))); if (state.jobs.length) render(); else go('room'); },
  unshow: (id) => sellShow(Number(id)),
  upgrade(id) { const why = R.upgrade(state, id); if (why) return toast(why); SOUNDS.good(); render(); },
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]');
  if (b && !(ui.busy && b.dataset.act !== 'tab')) ACTIONS[b.dataset.act](b.dataset.id);
});
let byMouse = false;
addEventListener('pointerdown', () => { byMouse = true; }, true);
addEventListener('keydown', () => { byMouse = false; }, true);
document.addEventListener('input', (e) => {
  const { act } = e.target.dataset; const on = e.target.checked;
  if (act === 'effect') { job().pc.glow.effect = e.target.value; if (byMouse) e.target.blur(); render(); } // so E works again after a click
  if (act === 'fits') { ui.fitsOnly = on; render(); }
  if (act === 'sound') { prefs.sound = on; applySound(); }
  if (act === 'music') { prefs.music = on; applySound(); }
  if (act === 'volume') { prefs.volume = Number(e.target.value); applySound(); }
  if (act === 'high') { prefs.high = on; applyPrefs(); }
  if (act === 'mouse') { prefs.mouse = Number(e.target.value); applyPrefs(); }
  if (act === 'full') (on ? document.documentElement.requestFullscreen() : document.exitFullscreen()).catch(() => { e.target.checked = !on; });
});
// E uses whatever you are looking at, and steps back again from the bench or the computer.
addEventListener('keydown', (e) => {
  if (e.repeat || ui.busy || !inShop() || $('dialog').open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target.closest?.('select')) return; // letters pick from the list there
  if (e.code === 'KeyE') { if (ui.view === 'room') scene.use(); else go('room'); }
  if (e.code === 'KeyN') notebook();
  if (e.key === 'Escape') { if (ui.view === 'room') pause(); else go('room'); }
  if (ui.view === 'bench' && /^Digit[1-4]$/.test(e.code) && job()) ACTIONS.mode(Object.keys(MODES)[e.code.at(-1) - 1]);
});
// Thumb pad for touch screens.
function pad(e) {
  const r = $('stick').getBoundingClientRect();
  let x = (e.clientX - r.left) / r.width * 2 - 1; let y = (e.clientY - r.top) / r.height * 2 - 1;
  const size = Math.max(1, Math.hypot(x, y));
  x /= size; y /= size;
  $('stick').style.setProperty('--x', x); $('stick').style.setProperty('--y', y);
  scene.setStick(x, y);
}
function padOff() { $('stick').style.setProperty('--x', 0); $('stick').style.setProperty('--y', 0); scene.setStick(0, 0); }
$('stick').addEventListener('pointerdown', (e) => { $('stick').setPointerCapture(e.pointerId); pad(e); });
$('stick').addEventListener('pointermove', (e) => { if (e.buttons) pad(e); });
for (const end of ['pointerup', 'pointercancel', 'lostpointercapture']) $('stick').addEventListener(end, padOff);
$('job').addEventListener('toggle', (e) => { ui.jobShut = !e.target.open; }, true);
addEventListener('pagehide', () => { if (inShop()) store(); });

applyPrefs();
toTitle();
if (lost) dialog('<h2>Your shop could not be opened</h2><p>The save is damaged. A copy has been kept in this browser, and you can start a new shop.</p>');
