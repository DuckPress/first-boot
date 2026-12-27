import { PARTS, TYPES, specs } from './parts.js';
import { TREE } from './tree.js';
import { ADVERTS } from './people.js';
import { RANKS, GOALS, FINALE, ENDING } from './goals.js';
import * as R from './rules.js';
import { COLOURS, EFFECTS, FACES, faceOf, THEMES, lighting, ledSlots } from './style.js';
import { createScene } from './scene.js';
import { saving } from './saving.js';
import { SIGNS } from './icons.js';
import { createSound } from './sound.js';
import { SKINS } from './person.js';
import { FITTINGS } from './fittings.js';
import { DAYS, SCHOOL } from './days.js';
import { CONTRACTS } from './contracts.js';
import { openApp, visit as browse, goBack, closeApp, toggleApp, stretchApp, closeFront, putAllAway, desktopHtml, handleDrags, freshDesk, setRoom } from './computer.js';
import { clientHtml, deskOf, freshClient, framesOf } from './client.js';
import { createFrameMark } from './framemark.js';
import { solderHtml } from './solder.js';
import * as G from './gearmat.js';
import * as B from './bending.js';
import * as P from './pressing.js';
import { nextMove, say as coachSays, pageAbout, pageFor } from './coach.js';
import { bestSpot, hold, LEAST, MOST } from './card.js';
import { byHand as pulledOut, kindAt, slackOf } from './dust.js';
import { tubeLine } from './loop.js';
import * as KB from './keyboards.js';
import { keymatHtml } from './keymat.js';
import { ROUTED, routeOf, bestRoute } from './cables.js';
import { achievements, letters, spotPic, unread } from './apps.js';
import { cardHtml, partsHtml, nextType, cleanName } from './freebuild.js';
import { BOARDS, INKS, LETTERS, LONGEST, cleanSign, newFront } from './frontage.js';

const $ = (id) => document.getElementById(id);
const SAVE = 'pc-workshop';
const FREE = 'pc-workshop-free'; // free build is kept apart, so nothing done there can touch the shop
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
const prefs = { sound: true, music: true, volume: 0.7, mouse: 1, high: true, skin: 2, station: 3, lamp: true, text: 1, ...read(PREFS) };
prefs.tunes ??= prefs.volume; // the music had no volume of its own once
applyText();
saving.on = !!prefs.compat; // before anything is drawn
document.body?.classList.toggle('saving', saving.on);

let saved = null;
let state = null;
// Reads the shop again, in case another window has moved it on.
function load() { saved = read(SAVE); state = null; try { state = R.upgradeSave(saved); } catch { /* damaged: handled below */ } }
load();
// A shop that cannot be opened is set aside before a new one can write over it.
let lost = false;
try { const raw = localStorage.getItem(SAVE); lost = !!raw && !state && write(`${SAVE}-damaged`, raw); } catch { /* storage is blocked, so there was no shop to lose */ }
const fresh = () => ({ ...freshDesk(), cl: freshClient(), view: 'title', mode: 'remove', held: null, light: '', screen: '', busy: '', type: 'gpu', fitsOnly: true, basket: [], focus: null, guest: null, cheers: [], warned: new Set(), jobShut: innerWidth < 900 });
let ui = fresh();
const NOT_SAVED = 'This browser is not letting the game save. Your shop will be gone when you close it.';
let toldUnsaved = false;
// Only one window may have the shop open, or each would write over the other. The last one to open it wins.
const OPEN = 'pc-workshop-open';
const ME = Math.random().toString(36).slice(2);
const claim = () => write(OPEN, ME);
const mine = () => { try { return [ME, null].includes(localStorage.getItem(OPEN)); } catch { return true; } };
function movedAway() {
  load(); toTitle();
  dialog('<h2>Your shop is open in another window</h2><p>It carries on there. To play here instead, press Continue.</p>');
}
addEventListener('storage', (e) => {
  if (e.key === OPEN && inShop() && !mine()) movedAway(); // at night it waits for the morning
  if (e.key === SAVE && ui.view === 'title') { load(); renderTitle(); }
});
function store() {
  if (!state) return true;
  if (!mine()) { movedAway(); return false; }
  const ok = write(state.free ? FREE : SAVE, state);
  if (!ok && !toldUnsaved) { toldUnsaved = true; toast(NOT_SAVED); }
  return ok;
}
// Free build is the reward for seeing the story through. Once open it stays open, whatever becomes of that shop.
function freeOpen() {
  if (!prefs.finished && state && !state.free && state.finale >= FINALE.length) { prefs.finished = true; write(PREFS, prefs); }
  return !!prefs.finished;
}
const FREE_LATER = 'Free build opens when the story is over.';
const inShop = () => ['room', 'bench', 'computer'].includes(ui.view);

const job = () => (state && ui.view !== 'title' ? state.jobs.find((j) => j.id === state.bench) : null) || null;
const docked = () => R.hasFitting(state, 'dock') || !mouse; const leftToPlug = (pc) => (docked() ? R.toPlug(pc, !mouse) : []); // on a phone one button does them all
const targets = () => (job() && !ui.busy ? R.targets(job().pc, ui.mode, ui.held) : []);
const demo = R.withParts(R.randomPc(1, Math.random, false), { case: 'gust', psu: 'brick1000', board: 'basaltpro', cpu: 'volt7', cooler: 'drift360', ram1: 'flux32', ram2: 'flux32', ssd: 'dash4000', gpu: 'tiger90', screen: 'billboard', fan1: 'aurora', fan2: 'aurora', fan3: null, sleeves: 'sleeveb', strip1: 'silk', strip2: null, strip3: 'silk' });
Object.assign(demo, { on: true, heat: 56, tidy: true, dust: [], panel: { on: true, screws: [true, true] }, glow: { color: 'Cyan', effect: 'breathing', fault: '' } }); R.plugAll(demo);

// ---------- Sound ----------
const sound = createSound(prefs);
const SOUNDS = sound.play;
for (const type of ['pointerdown', 'keydown']) addEventListener(type, () => { const first = !sound.on; sound.start(); if (first) hear(); }, true);
// What the PC on the bench and the weather sound like right now.
function hear() {
  const pc = inShop() && job()?.pc;
  sound.fans(pc?.on ? R.noise(pc) - (ui.busy === 'mark' ? 0 : 3) : 0, scene.nearness());
  sound.rain(inShop() && R.raining(state));
}

// ---------- 3D view ----------
const scene = createScene($('view'), {
  onAct: doTarget,
  onMiss(slot) { const why = job() && R.whyNotTouch(job().pc, ui.mode, slot); if (why) toast(why); },
  onHover: showTip,
  // Once only: whoever switches high quality back on has made up their mind.
  onSlow() { if (prefs.eased) return; prefs.eased = true; prefs.high = false; applyPrefs(); setTimeout(toast, 1500, 'High quality graphics are too slow here, so they are off now. You can switch them back on in Settings.'); },
  onLook(place) { $('prompt').innerHTML = place && state ? (place.startsWith('box:') ? `Hold <kbd>E</kbd> to open the box from ${state.boxes.find((b) => `box:${b.id}` === place)?.shop}` : `<kbd>E</kbd> ${placeName(place)}`) : ''; $('cross').classList.toggle('on', !!place); },
  onGo(seen) {
    const place = onShelf(seen);
    if (place === 'far') toast('Too far away.');
    else if (place === 'computer') { if (R.powerOut(state)) toast('The screen is black. So is everything else.'); else go('computer'); }
    else if (place === 'door') { if (state.free) leave(); else goHome(); }
    else if (place.startsWith('box:')) unpack(Number(place.slice(4)));
    else if (place === 'counter') { if (ui.guest && scene.guestReady()) talk(); else toast(ui.guest ? 'Give them a second.' : 'Nobody here at the moment.'); }
    else if (place === 'keys') keymat();
    else if (place.startsWith('job:')) { toBench(Number(place.slice(4))); SOUNDS.part(); toast(`${owner(job())} is on the bench.`); render(); }
    else if (place.startsWith('show:')) lookAtShow(Number(place.slice(5)));
    else if (place.startsWith('spot:')) fillSpot(Number(place.slice(5)));
    else if (place === 'shopsign') { if (R.hasFitting(state, 'front')) editSign(); else toast('You can still read most of it. R. never did like ladders.'); }
    else if (place === 'window' || place === 'annex') toast(state.display.length >= R.showPlaces(state) ? 'Every stand is taken.' : 'A PC of your own would look good here.');
    else if (place.startsWith('wall:')) swing(place.slice(5));
    else if (place === 'wetbench') toast('Steel, a drain, and a pump with a needle. Fill a loop on the workbench, and test it from there.');
    else if (place === 'lamp') { prefs.lamp = !prefs.lamp; SOUNDS.click(); write(PREFS, prefs); draw(); } else if (place === 'radio') { SOUNDS.click(); ACTIONS.tune(); } else if (place === 'screen' && ui.view === 'bench') { if (ui.cl.shows === 'dark') toast('The screen is dark.'); else ACTIONS.sit(); }
    else if (['bench', 'screen'].includes(place) && job()) go('bench');
    else toast('Nothing here yet.');
  },
  onPause: pause,
  onFrame(dt) { develop(); tick(dt); if (ui.press) showPress(dt); }, onPress,
  onReady() { $('work').inert = false; $('opening').classList.add('up'); },
  onEnter() { if (ui.hello && inShop()) { SOUNDS.bell(); toast(ui.hello); } ui.hello = ''; },
  onSound: (name) => SOUNDS[name](state?.fit.floor),
});
// Taking a picture of a part takes a moment, and a page can need a dozen. So a page gets empty frames first, and one is filled for every picture drawn.
const EMPTY = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'/%3E"; const wanted = new Set();
function photo(id) { if (scene.hasPhoto(id)) return scene.photo(id); wanted.add(id); return `${EMPTY}#${id}`; }
function develop() {
  for (const id of wanted) {
    wanted.delete(id); const frames = document.querySelectorAll(`img[src$="#${id}"]`); if (!frames.length) continue; // that page has been closed
    const src = scene.photo(id); for (const i of frames) i.src = src;
    return;
  }
}
// The box is open, so its parts are in the stock. This shows what was in it.
function unpack(id) {
  const box = R.openBox(state, id); if (!box) return;
  render();
  const kinds = [...new Set(box.parts)];
  dialog(`<h2>${box.shop}</h2><p>${box.keep ? 'Everything in here has to end up in their PC.' : 'Fresh cardboard, and that smell.'}</p><div class="unpacked">${kinds.map((p) => { const n = box.parts.filter((x) => x === p).length; return `<figure><img src="${photo(p)}" alt=""><figcaption>${n > 1 ? `${n} × ` : ''}${PARTS[p].name}</figcaption></figure>`; }).join('')}</div>`, [['ok', 'Put it in stock']], 'box');
}
const owner = (j) => (j.type === 'free' ? R.nameOf(j) : j.type === 'flip' ? `The ${j.subject}` : `${j.name}'s PC`);
// The second bench takes the first PC in the queue, and the shelf takes the rest.
function waiting() {
  const rest = state.jobs.filter((j) => j.id !== state.bench);
  return { spare: R.hasFitting(state, 'bench2') ? rest.shift() : null, rest };
}
// Pointing at the shelf itself means the next PC waiting on it.
function onShelf(place) {
  const { spare, rest } = waiting();
  const next = place === 'shelf' ? rest[0] : place === 'shelf2' ? rest[6] : place === 'bench2' && spare;
  return next ? `job:${next.id}` : place;
}
function placeName(seen) {
  const place = onShelf(seen);
  if (place.startsWith('job:')) { const j = state.jobs.find((x) => x.id === Number(place.slice(4))); return j ? `Put ${owner(j).replace('The ', 'the ')} on the bench` : ''; }
  if (place.startsWith('show:')) return `Look at the ${state.display[place.slice(5)]?.subject}`;
  if (place === 'counter' && ui.guest && scene.guestReady()) return ui.guest.pickup ? `Give ${ui.guest.pickup.name} the PC` : `Talk to ${ui.guest.caller.job.name}`;
  if (place.startsWith('spot:')) { const what = state.front.spots[place.slice(5)]; return what ? spotName(what) : 'Put something here'; }
  if (place.startsWith('wall:')) return ui.hits ? 'Again' : 'Swing the hammer';
  return { lamp: 'Switch the lamp', radio: prefs.music && prefs.sound ? 'Switch the radio off' : 'Switch the radio on', screen: job() ? `Work on ${owner(job())}` : 'Workbench', wetbench: 'Water bench', shelf2: 'Empty shelf', keys: 'Build a keyboard', counter: 'Counter', bench2: 'Second bench', window: 'Display window', annex: 'Showroom', computer: 'Use the computer', door: state.free ? 'Turn the sign and leave' : 'Turn the sign and go home', shopsign: R.hasFitting(state, 'front') ? 'Change your sign' : 'Look at the old sign', shelf: 'Empty shelf', bench: job() ? `Work on ${owner(job()).replace('The ', 'the ')}` : 'Workbench' }[place];
}

// Four good swings bring a wall down.
const SWINGS = 4;
function swing(id) {
  ui.hits = ui.wall === id ? (ui.hits || 0) + 1 : 1; ui.wall = id; SOUNDS.hammer(); scene.smash(id, ui.hits / SWINGS);
  if (ui.hits < SWINGS) { toast(['The plaster cracks.', 'You can see light through it.', 'One more.'][ui.hits - 1]); return; }
  R.knock(state, id); ui.hits = 0; ui.wall = ''; SOUNDS.good(); toast({ backroom: 'A store room, and nothing in it but dust and a shelf. It is yours.', annex: 'So that is what is behind it. Four stands, waiting for something to show.', bigfloor: 'You can see from the street to the back wall. It is a proper workshop now.' }[id]); render();
}
function doTarget(t) {
  const { pc } = job();
  const { held } = ui; const slack = slackOf(pc); const ran = pc.on; const pulled = t.kind === 'dust' && pulledOut(pc, t.i);
  if (t.kind === 'join' && PARTS[pc.parts.tube.id].hard && held.grade === undefined) return bend(t);
  const byHand = t.kind === 'slot' && P.wantsPress(t.slot) && !state.free && !R.owns(state, 'sure'); if (byHand && !t.pressed) return startPress(t);
  const at = scene.where(t);
  if (at) scene.reach(at, { part: 'grab', slot: 'push', paste: 'push', cable: 'twist', wire: 'grab', plug: 'push', pull: 'grab', tie: 'grab', pick: 'grab', route: 'push', knob: 'push', end: 'grab', join: 'push', untie: 'twist', dust: pulled ? 'grab' : 'spray', front: 'grab', drain: 'grab', fill: 'push', screw: 'turn' }[t.kind]);
  if (t.kind === 'part') scene.slide(t.slot, true);
  const out = R.act(state, pc, t, held);
  SOUNDS[t.kind === 'knob' ? 'click' : pulled ? 'pick' : t.kind](); ui.trial = null;
  if (t.kind === 'dust' && slack && !slackOf(pc)) { SOUNDS[ran ? 'bad' : 'pull'](); toast(ran ? 'Everything goes dark. A plug was only halfway in, and the air has blown it out.' : 'Something rattles. A plug was only halfway in, and the air has blown it out.'); }
  if (!pc.on) quiet(); else if (['plug', 'pull'].includes(t.kind)) ui.screen = '';
  if (['wire', 'pull'].includes(t.kind)) ui.held = { wire: t.slot };
  if (t.kind === 'plug') ui.held = null;
  if (t.kind === 'slot') {
    ui.held = null;
    // Memory and fans usually go in several at a time, so pick up the next matching one, but never one that is known to be faulty.
    if (held.id && !PARTS[held.id].rad && !['card', 'hdd', 'screen', 'beside', 'paste', 'half', 'hen'].includes(PARTS[held.id].type)) ui.held = state.items.find((i) => i.id === held.id && i.used === held.used && !(i.broken && R.owns(state, 'tester')) && !R.isElses(i, job()) && !R.whyNowhere(pc, i.id)) || null;
  }
  if (t.kind === 'pick') ui.held = { cable: t.slot };
  if (t.kind === 'end') ui.held = held?.tube ? null : { tube: t.slot };
  if (t.kind === 'join') { ui.held = null; if (R.closed(pc)) toast('That was the last one. The ring is closed.'); }
  if (t.kind === 'route') { ui.held = null; if (t.i >= 0) toast(routeOf(pc, t.slot) === bestRoute(pc, t.slot) ? 'It slips out of sight, right behind its plug.' : 'It comes out on the wrong side, and has to cross everything.'); }
  if (t.kind === 'paste' || (t.kind === 'fill' && !R.canFill(pc))) ui.held = null;
  if (state.free) {
    state.items = []; // parts come from nowhere and go back there
    if (t.kind === 'slot') { ui.dept = ''; if (held.id && !PARTS[held.id].rad && !['card', 'hdd', 'screen'].includes(PARTS[held.id].type) && !R.whyNowhere(pc, held.id)) { ui.held = { ...held }; ui.dept = PARTS[held.id].type; } }
  } else if (out) say(`${PARTS[out.id].name} is in your stock.`);
  render();
  if (t.kind === 'slot' && !byHand) scene.slide(t.slot, false);
  ui.focus = null;
}

// Memory and graphics cards are pressed in by hand, until somebody has learnt "Sure hands". The PC is shown with the part in it, and only the part moves.
function startPress(t) {
  const pc = structuredClone(job().pc); pc.parts[t.slot] = { ...ui.held, screws: Array(R.screwCount(ui.held.id, t.slot)).fill(true) };
  ui.press = { ...P.newPress(t.slot, ui.lastPress === ui.held.id), target: t, pc }; ui.busy = 'press'; ui.focus = null; $('tip').hidden = true;
  $('press').innerHTML = P.pressHtml(ui.press, PARTS[ui.held.id].name); render(); $('pressbutton').focus?.({ preventScroll: true });
}
function endPress(fits) {
  const { target } = ui.press; ui.press = null; ui.busy = '';
  if (!fits) return render();
  ui.lastPress = ui.held.id; doTarget({ ...target, pressed: true });
}
function onPress(what, by) {
  const p = ui.press; if (!p) return; let how = '';
  if (what === 'move') { if (P.moveBy(p, by)) SOUNDS.tap(); } else if (what === 'turn') { if (P.turnRound(p)) SOUNDS.pick(); } else if (what === 'down') P.pressDown(p); else if (what === 'up') how = P.letGo(p); else how = P.squeeze(p, by);
  if (how === 'in') return endPress(true);
  if (how) SOUNDS[how === 'hard' ? 'creak' : 'cable']();
  const note = $('pressnote'); if (note.textContent !== p.note) note.textContent = p.note;
}
// Where the part hangs now. Without one the bench is free again, also when another window has taken the shop over.
function pressPose(dt = 0) { const p = ui.press; scene.press(p ? { slot: p.slot, kind: p.kind, slide: P.isLined(p) ? 0 : p.slide, turned: p.turned, high: P.heightOf(p), force: p.down ? 0.15 + p.force : 0 } : null, dt); }
function showPress(dt) {
  onPress('on', dt); const p = ui.press; if (!p) return;
  pressPose(dt);
  $('forcebar').style.setProperty('--at', p.force); $('forcegreen').style.setProperty('--from', p.green[0]); $('forcegreen').style.setProperty('--to', p.green[1]); $('force').setAttribute('aria-valuenow', Math.round(p.force * 100));
}
function pressKey(e, up) {
  if (!up && (/^(Key[ER]|Escape)$/.test(e.code) || e.key.startsWith('Arrow'))) e.stopImmediatePropagation(); // or E would step back from the bench as well
  if (e.key === ' ' || e.key === 'Enter') { if (e.target.closest?.('button:not(#pressbutton)')) return; e.preventDefault(); if (!e.repeat) onPress(up ? 'up' : 'down'); return; }
  if (up) return;
  const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (by) { e.preventDefault(); onPress('move', by * 0.03); }
  if (e.code === 'KeyR' && !e.repeat) onPress('turn'); if (e.code === 'KeyE' || e.key === 'Escape') endPress(false);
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
  $('tiptext').textContent = h.target?.kind === 'thing' ? (h.target.slot === 'screen' ? 'The screen on the bench' : placeName(h.target.slot)) : h.target?.kind === 'part' && h.target.slot !== 'panel' ? `${h.target.label}. ${describe(h.target.slot)}` : h.target ? h.target.label : describe(h.slot);
  $('ring').style.setProperty('--k', h.progress ?? 0);
  $('ring').hidden = h.progress === undefined;
  tip.style.left = `${Math.min(h.x + 16, innerWidth - 240)}px`;
  tip.style.top = `${Math.min(h.y + 16, innerHeight - 90)}px`;
}

// Keyboard play at the bench: arrow keys choose a highlighted spot, Enter or Space works it.
addEventListener('keydown', (e) => {
  if (ui.view !== 'bench' || ui.press || ui.cl.open || $('dialog').open || ![$('view'), document.body].includes(e.target)) return; // the page itself has the focus once the button that had it is gone
  const list = targets();
  if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) {
    e.preventDefault();
    if (!list.length) return say('Nothing to do in this mode.');
    const at = list.findIndex((t) => t.label === ui.focus?.label && t.i === ui.focus?.i && t.slot === ui.focus?.slot);
    ui.focus = list[(at + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1) + list.length + (at < 0 && e.key.match(/Left|Up/) ? 1 : 0)) % list.length];
    draw();
    say(ui.focus.label);
  } else if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && ui.focus) {
    e.preventDefault(); e.stopImmediatePropagation(); // or the same key would start to press the part in
    const at = scene.where(ui.focus);
    if (!at) return;
    if (['screw', 'fill'].includes(ui.focus.kind)) scene.startHold(ui.focus, at.x, at.y); else doTarget(ui.focus);
  }
});
addEventListener('keyup', (e) => { if (ui.view === 'bench' && (e.key === 'Enter' || e.key === ' ')) scene.stopHold(); });

function draw() {
  if (state) for (const x of [...state.jobs, ...state.callers.map((c) => c.job), ...state.later.map((c) => c.job), ...state.spare.map((c) => c.job), ...state.inbox]) scene.prepare(x.pc); // so that nobody waits for them later
  if (ui.view === 'title' || !state) { pressPose(); if (state) { scene.dress(state.fit); scene.setRank(R.rankOf(state)); } scene.setPc(demo, [], 'ok'); if (state) scene.setFront(state.front); scene.setBenchtop({ shows: 'desk|#1f5f63|#ffc83d|', lit: true }); scene.setRoom({ pcs: [], boxes: [] }); hear(); return; }
  const j = job();
  if (j?.pc.on) j.pc.heat = R.temperature(j.pc);
  const back = ui.view === 'bench' && ui.mode === 'back'; const mat = !!j && R.goalsWithoutPc(j); const { pc } = j || {};
  scene.setPc(ui.press?.pc || pc, ui.view === 'bench' ? targets() : [], ui.light, ui.focus || ui.coach?.target || null, back); pressPose();
  const mini = PARTS[pc?.parts.case?.id]?.mini; scene.stand(ui.press ? 'press' : mat ? 'mat' : back ? (mini ? 'smallback' : 'back') : pc && (pc.on || ui.busy) ? 'screen' : mini ? 'small' : 'bench');
  const { wall } = pc ? deskOf(j) : {}; const { shows } = ui.cl;
  scene.setBenchtop({ shows: shows === 'desk' ? `desk|${wall.join('|')}|${ui.cl.app ? 'app' : ''}|${Math.min(4, ui.cl.ads.length) || ''}` : shows, tray: pc ? R.inTray(pc) : 0, back, keys: !mat && !(pc && !back && R.DESK_SLOTS.some((s) => s !== 'headset' && pc.parts[s])), docked: docked() && R.hasFitting(state, 'dock'), lit: !!prefs.lamp && !R.powerOut(state), music: prefs.music && prefs.sound });
  applyHands(); scene.setDeskKeys(state.desk || KB.OFFICE);
  scene.setHoldTime(R.owns(state, 'quick') ? 0.2 : 0.55);
  const { spare, rest } = waiting(); const closed = (x) => ({ id: x.id, box: x.pc.parts.case?.id, name: x.name });
  scene.dress(state.fit); scene.setRank(R.rankOf(state)); scene.setFront(state.front);
  scene.setRoom({ keepsake: state.keepsake, dark: R.powerOut(state), pcs: rest.map(closed), spare: spare && closed(spare), boxes: state.boxes.map(({ id, shop }) => ({ id, shop })), shown: state.display.map((d) => { d.pc.heat = 50; return d.pc; }) });
  hear();
  const { held } = ui;
  if (ui.view !== 'bench' || ui.press) scene.setTool('none');
  else if (held === 'paste') scene.setTool('paste');
  else if (held?.coolant) scene.setTool('bottle');
  else if (held?.cable || held?.tube || held?.wire) scene.setTool('plug');
  else if (held) scene.setTool('item', held.id || `panel ${job().pc.parts.case?.id || 'crate'}`);
  else scene.setTool({ cable: 'plug', back: 'none', clean: 'can' }[ui.mode] || 'driver');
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
  d.showModal(); d.scrollTop = 0; // the button that takes the focus is at the bottom
  return new Promise((done) => {
    d.addEventListener('close', () => { if (ui.view === 'room' && mouse) scene.lock(); done(d.returnValue); }, { once: true });
  });
}

// ---------- The window ----------
const spotName = (s) => (s.decor ? FITTINGS[s.decor].name : PARTS[s.item.id].name);
let choices = []; let spotNow = 0;
async function fillSpot(i) {
  const now = state.front.spots[i]; choices = R.forSpot(state); spotNow = i;
  const tile = (html, name, id) => `<button data-act="spotput" data-id="${id}" data-key="put-${id}">${html}<small>${name}</small></button>`; const kit_ = kit();
  await dialog(`<h2>${now ? spotName(now) : 'An empty place'}</h2><p class="soft">${choices.length ? 'What should people see here?' : state.items.length ? 'Nothing in your stock would show behind the glass.' : 'You have nothing to put here yet. The room planner has a few small things.'}</p><div class="spotlist">${now ? tile('<i>✕</i>', 'Take it away', -1) : ''}${choices.map((c, n) => tile(spotPic(kit_, c), spotName(c), n)).join('')}</div>`, [['', 'Leave it']], 'window');
  render();
}
// The sign is drawn again with every letter, and hung up when the ladder goes away.
function drawSignBox() {
  const s = ui.sign; const at = document.activeElement?.dataset; const row = (act, set, now, look) => `<div class="hues" role="group">${Object.entries(set).map(([id, x]) => `<button data-act="${act}" data-id="${id}" aria-pressed="${now === id}" aria-label="${x[0]}" title="${x[0]}" style="${look(x)}">${act === 'letters' ? x[0] : ''}</button>`).join('')}</div>`; const font = (css) => css.replace('{}px ', '18px ').replaceAll('"', "'");
  $('signbox').innerHTML = `<div class="signview" style="background:${BOARDS[s.board][1]};color:${INKS[s.ink][1]};font:${font(LETTERS[s.letters][1])}"><span>${s.name.trim() || 'Repairs'}</span></div><h3>Board</h3>${row('board', BOARDS, s.board, (x) => `--c:${x[1]}`)}<h3>Paint</h3>${row('ink', INKS, s.ink, (x) => `--c:${x[1]}`)}<h3>Letters</h3>${row('letters', LETTERS, s.letters, (x) => `font:${font(x[1])}`)}
    <button class="wide" data-act="signlit" aria-pressed="${s.lit}" ${R.hasFitting(state, 'window') ? '' : 'disabled'}>${R.hasFitting(state, 'window') ? `Lamps over the sign: ${s.lit ? 'on' : 'off'}` : 'There are no lamps over it yet'}</button>`;
  if (at?.act) $('signbox').querySelector(`[data-act="${at.act}"]${at.id ? `[data-id="${at.id}"]` : ''}`)?.focus({ preventScroll: true });
}
async function editSign(first = false) {
  ui.sign = { ...state.front.sign };
  const open = dialog(`<h2>${first ? 'What is it called?' : 'Your sign'}</h2>${first ? '<p>The old letters came off with the newspaper. The board is yours to paint.</p>' : ''}<label class="name">Name <input type="text" data-act="shopname" maxlength="${LONGEST}" value="${ui.sign.name}" autocomplete="off"></label><div id="signbox"></div>`, [['ok', 'Hang it up'], ...(first ? [] : [['', 'Leave it']])], 'signs'); drawSignBox();
  const said = await open; if (said === 'ok' || first) { R.setSign(state, ui.sign); SOUNDS.hammer(); if (R.shopName(state)) toast(`${R.shopName(state)}. It looks good up there.`); } ui.sign = null; render();
}

// ---------- Bending hard tube ----------
// The clock of the shop stands still meanwhile, as it does for any other pop-up. Leaving puts the tube down, and nothing is lost.
async function bend(t) {
  const { pc } = job(); const { held } = ui; const corners = tubeLine(pc, held.tube, t.slot).length - 2;
  scene.unlock(); ui.bend = B.newTube(corners, ui.bestBend);
  const shut = dialog('<div id="bend"></div>', [['', 'Put the tube down']], 'bend'); drawBend();
  let last = performance.now(); const beat = setInterval(() => { const now = performance.now(); const b = ui.bend; if (b && !B.isDone(b)) { B.warm(b, Math.min(0.2, (now - last) / 1000)); showBend(); } last = now; }, 50);
  const done = await shut; clearInterval(beat); const b = ui.bend; ui.bend = null; ui.bestBend = Math.max(ui.bestBend || 0, b.best);
  if (done === 'fit' && B.isDone(b)) { ui.held = { ...held, grade: B.scoreOf(b) }; doTarget(t); } else render();
}
function drawBend() { const at = document.activeElement?.dataset?.key; $('bend').innerHTML = B.bendHtml(ui.bend); ($('bend').querySelector(`[data-key="${at}"]`) || $('bend').querySelector('button'))?.focus({ preventScroll: true }); }
// The sliders stay as they are, or they would slip out of the player's hand.
function showBend() { const pic = $('tubepic'); if (!pic) return; pic.innerHTML = B.tubePicture(ui.bend); const note = $('bendnote'); if (note.textContent !== ui.bend.note) note.textContent = ui.bend.note; }
// ---------- The keyboard mat ----------
const VOICES = new Map(); // working out a voice for every key press would be a waste
const voiceOf = (kb) => { const key = JSON.stringify(kb); if (!VOICES.has(key)) { if (VOICES.size > 60) VOICES.clear(); VOICES.set(key, KB.voice(kb)); } return VOICES.get(key); };
const ownKeys = () => state?.desk || KB.OFFICE;
const strike = (kb, code, up) => SOUNDS.key(voiceOf(kb), /^(Space|Enter|Shift|Backspace|NumpadEnter|Numpad0)/.test(code), up);
const order = () => state.jobs.find((j) => j.goals.keys && !j.pc.parts.keyboard)?.goals.keys;
function drawMat() { const at = document.activeElement?.dataset?.key; $('mat').innerHTML = keymatHtml({ mat: ui.mat, want: order(), money, free: state.free }); $('mat').querySelector(`[data-key="${at}"]`)?.focus({ preventScroll: true }); }
async function keymat() {
  ui.mat = { kb: ui.lastKb || { ...KB.plainBoard(), ...(order() ? { size: order().sizes[0] } : {}) }, tab: 'size', note: '' };
  const closed = dialog('<div id="mat"></div>', [['ok', 'Leave the mat']], 'keymat'); drawMat(); await closed; ui.lastKb = ui.mat.kb; ui.mat = null; render();
}
// A few words typed at an even pace, for those who would rather listen.
async function listen(kb) {
  if (ui.typing) return; ui.typing = true;
  for (const c of 'the quick brown fox ') { const code = c === ' ' ? 'Space' : `Key${c.toUpperCase()}`; strike(kb, code); await wait(45 + Math.random() * 25); strike(kb, code, true); await wait(35 + Math.random() * 70); }
  ui.typing = false;
}
const capOf = (code) => document.querySelector(`#mat .cap[data-code="${code}"]`);
function matKey(e, up) {
  if (!ui.mat?.kb || !$('dialog').open || e.ctrlKey || e.metaKey || e.altKey || e.key === 'Escape' || e.key === 'Tab') return;
  if (e.target.closest?.('button') && (e.key === 'Enter' || e.key === ' ')) return; // those two still press the button that has the focus
  e.preventDefault(); if (e.repeat) return;
  const cap = capOf(e.code); cap?.classList.toggle('down', !up); if (cap) strike(ui.mat.kb, e.code, up);
}
addEventListener('keydown', (e) => matKey(e, false)); addEventListener('keyup', (e) => matKey(e, true));
addEventListener('pointerdown', (e) => { const cap = e.target.closest?.('#mat .cap'); if (!cap || !ui.mat?.kb) return; const { code } = cap.dataset; cap.classList.add('down'); strike(ui.mat.kb, code); addEventListener('pointerup', () => { cap.classList.remove('down'); if (ui.mat?.kb) strike(ui.mat.kb, code, true); }, { once: true }); });
// Whatever is typed into a box in the shop sounds like the keyboard on the desk.
for (const [type, up] of [['keydown', false], ['keyup', true]]) addEventListener(type, (e) => { if (!e.repeat && e.target.matches?.('input[type=search], input[type=text]') && state && (e.key.length === 1 || e.key === 'Backspace')) strike(ownKeys(), e.code, up); });

// ---------- Screens ----------
function renderTop() {
  $('top').hidden = !inShop();
  $('away').hidden = !['bench', 'computer'].includes(ui.view) || ui.cl.open || !!ui.press; $('press').hidden = !ui.press; $('work').classList.toggle('pressing', !!ui.press); $('awayword').textContent = ui.view === 'computer' ? 'Stand up' : 'Step away';
  $('walk').hidden = ui.view !== 'room';
  if ($('top').hidden) return;
  if (state.free) { $('top').innerHTML = '<b>Free build</b><span>Every part is yours, and nobody is waiting.</span><span class="end"></span><button data-act="pause" data-key="pause">Menu</button>'; return; }
  $('top').innerHTML = `<span id="time"></span><span>Day <b>${state.day}</b></span>${state.event ? `<span class="event">${R.powerOut(state) ? `No power until about ${R.clockText(Math.ceil(state.event.to / 15) * 15)}` : DAYS[state.event.id].name}</span>` : ''}${state.school ? `<span>School PCs <b>${state.school.done} of ${SCHOOL.pcs}</b></span>` : ''}<span>Cash <b class="${state.cash < 0 ? 'low' : ''}">${money(state.cash)}</b></span>
    ${ui.guest ? `<span class="end">At the counter <b>${(ui.guest.pickup || ui.guest.caller.job).name}</b></span>` : ''}<span class="${ui.guest ? '' : 'end'}">New mail <b>${unread(state)}</b></span><button data-act="pause" data-key="pause">Menu</button>`;
  showTime();
}
function showTime() {
  const late = !state.relaxed && state.time >= R.CLOSE - 60;
  for (const c of document.querySelectorAll('.osclock')) c.textContent = state.relaxed ? '' : R.clockText(state.time);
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

const TICK = '<svg viewBox="0 0 24 24"><path d="M7 12.5l3.5 3.5L17 9"/></svg>';
// Who comes first: a rush job, and then whoever is due first. Nobody waits for an old PC you bought yourself.
const rushing = (j) => !!j.rush && !R.rushMissed(state, j);
const byHurry = (jobs) => [...jobs].sort((a, b) => rushing(b) - rushing(a) || (a.due ?? Infinity) - (b.due ?? Infinity) || a.id - b.id);
function hurry(j) {
  if (rushing(j)) return ['rush', true]; if (!j.due) return ['', false];
  const n = R.daysLeft(state, j); return n < 0 ? ['late', true] : n === 0 ? ['today', true] : [`${n} d`, false];
}
function renderJob() {
  const j = job();
  $('job').hidden = ui.view !== 'bench' || !j;
  if ($('job').hidden) return;
  if (j.type === 'free') { $('job').innerHTML = cardHtml({ state, job: j, money, tick: TICK, shut: ui.jobShut }); return; }
  const list = R.checklist(j); const flip = j.type === 'flip';
  $('job').innerHTML = `${state.jobs.length > 1 ? `<div class="chips">${byHurry(state.jobs).map((x) => { const [when, late] = hurry(x); return `<button data-act="bench" data-id="${x.id}" data-key="bench-${x.id}" aria-pressed="${x === j}">${x.type === 'flip' ? x.subject : x.contract ? `${x.name}, ${x.subject.match(/PC \d+/)?.[0] || ''}` : x.name}${when ? ` <i class="${late ? 'late' : ''}">${when}</i>` : ''}</button>`; }).join('')}</div>` : ''}
    <details ${ui.jobShut ? '' : 'open'}><summary><small>Repair ticket ${j.id}</small>${j.subject}</summary>
    <p class="soft">${flip ? '' : `From ${j.name}${j.tale ? `, part ${j.tale} of a story` : ''}. `}<span class="${(!flip && R.daysLeft(state, j) < 0) || R.rushMissed(state, j) ? 'bad' : ''}">${dueText(j)}</span> ${payText(j)}</p><p class="letter">${j.text}</p>
    ${j.goals.style ? styleHtml(j) : ''}<ul class="check">${list.map((c) => `<li class="${c.ok ? 'ok' : ''}"><i aria-hidden="true">${c.ok ? TICK : ''}</i>${c.text}<span class="sr">${c.ok ? ' (done)' : ' (not done)'}</span></li>`).join('')}</ul>
    <div class="row"><button class="main" data-act="finish" data-key="finish" ${list.some((c) => c.must && !c.ok) ? 'disabled' : ''}>${flip ? 'Sell it' : j.inPerson ? 'It is ready' : j.contract ? 'Ship it' : 'Send it back'}</button>${flip || j.contract || R.goalsWithoutPc(j) || !Object.keys(j.before).length ? '' : '<button data-act="refuse" data-key="refuse">It cannot be done</button>'}<button data-act="giveup" data-key="giveup">${flip ? 'Break for parts' : j.contract ? 'Put it aside' : 'Give up'}</button>${flip && R.canDisplay(state) ? `<button data-act="show" data-key="show" ${list.some((c) => c.must && !c.ok) ? 'disabled' : ''}>Put it in the window</button>` : ''}</div></details>`;
}

function styleHtml(j) {
  const s = R.styleOf(j.pc, j.goals.style); const t = THEMES[j.goals.style.theme];
  const row = (name, n, max) => `<div><span>${name}</span><meter min="0" max="${max}" value="${n}">${n} of ${max}</meter><b>${n}</b></div>`;
  return `<div class="style"><b>${t.name}: ${s.total} of 100</b>${row('Colours', s.colours, 40)}${row('Lights', s.lights, 25)}${row('Tidiness', s.tidy, 20)}${row('Finish', s.finish, 15)}</div>`;
}
const wrongText = (n) => (n ? `You notice ${many(n, 'thing')} wrong.` : 'Nothing seems broken or unplugged.');
const whose = (i) => state.jobs.find((j) => j.id === R.ownerOf(i))?.name || '';
const whoseTag = (i) => `<span class="whose ${whose(i) ? 'theirs' : ''}">${whose(i) || 'Yours'}</span>`;
const condition = (i) => (i.keep ? 'Goes back to its owner' : !i.used ? 'New' : R.owns(state, 'tester') ? (i.broken ? 'Used, faulty' : 'Used, works') : 'Used, untested');
const inRig = (i) => (R.reading(state, i) ? `In the rescue rig${state.relaxed ? '' : ` until ${R.clockText(i.until)}`}` : '');
function trayHtml(pc) {
  const shut = pc.panel.on; const drawers = PARTS[pc.parts.case?.id]?.bays; const outside = (i) => PARTS[i.id].type === 'beside' || (drawers && PARTS[i.id].type === 'hdd'); // these go in with the side panel on
  if (shut && !state.items.some(outside)) return '<p class="soft">The side panel is on.</p>';
  const row = (key, title, note, on, why) => `<button class="item" data-act="hold" data-id="${key}" data-key="hold-${key}" aria-pressed="${on}" ${why ? 'aria-disabled="true"' : ''}><b>${title}</b><small>${why || note}</small></button>`;
  let html = '';
  if (pc.parts.case && !shut) html += row('panel', 'Side panel', 'Leaning on the bench', ui.held === 'panel', '');
  if (pc.parts.cpu && !pc.parts.cooler && !pc.paste && !shut) html += row('paste', 'Grey tube', 'Thermal paste', ui.held === 'paste', '');
  if (R.canFill(pc) && !shut) for (const [k, name] of Object.entries(R.COOLANTS)) html += row(`coolant-${k}`, `${name} coolant`, `Squeeze ${pc.coolant.level} of ${R.FULL}`, ui.held?.coolant === k, '');
  if (R.hasFitting(state, 'keymat') && !pc.parts.keyboard && (state.free || job().goals.keys)) html += '<button class="gear" data-act="keymat" data-key="keymat">Open the keyboard mat</button>';
  if (state.free) return html + partsHtml({ pc, type: ui.dept || nextType(pc), held: ui.held, photo });
  const rows = state.items.map((i, n) => ({ i, n })).filter(({ i }) => !shut || outside(i)).map(({ i, n }) => ({ i, n, why: inRig(i) || (R.isElses(i, job()) ? 'It belongs to another PC.' : '') || R.whyNowhere(pc, i.id) })).sort((a, b) => !!a.why - !!b.why);
  const use = (act, n, text) => `<button class="gear" data-act="${act}" data-id="${n}" data-key="${act}-${n}">${text}</button>`;
  const part = ({ i, n, why }) => `<button class="item pictured ${why ? 'cannot' : 'fits'}" data-act="hold" data-id="${n}" data-key="hold-${n}" aria-pressed="${ui.held === i}" ${why ? 'aria-disabled="true"' : ''}><img src="${photo(i.id)}" alt="" draggable="false"><span><b>${PARTS[i.id].name}</b>${whoseTag(i)}<small>${why || `<em>Fits.</em> ${condition(i)}. ${specs(PARTS[i.id])}`}</small></span></button>`;
  html += rows.map(({ i, n, why }) => part({ i, n, why })
    + (R.isBurnt(i) && R.hasFitting(state, 'solder') ? use('solder', n, 'Lay it on the soldering mat') : '') + (R.isDeadDrive(i) && i.until === undefined && R.hasFitting(state, 'rig') ? use('rig', n, 'Put it in the rescue rig') : '')
    + (R.hasFitting(state, 'copier') && i.keep && PARTS[i.id].type === 'ssd' && !i.broken ? use('copier', n, 'Open the copier') : '') + (i.asleep && R.hasFitting(state, 'waker') ? use('waker', n, 'Lay it out and get the clip') : '') + (ui.held === i ? use('closer', n, 'Look closer') : '')).join('');
  html += state.boxes.flatMap((b) => b.parts).map((id) => `<div class="item pictured cannot"><img src="${photo(id)}" alt=""><span><b>${PARTS[id].name}</b><small>In a box that is still taped up.</small></span></div>`).join('');
  return html + (state.items.length || state.boxes.length ? '' : '<p class="soft">No parts in stock.</p>');
}

function cablesText(pc) {
  if (R.burntPlug(pc)) return 'The plug in the graphics card is brown, and has run like candle wax.';
  if (pc.scorched && slackOf(pc) === 'gpu') return 'The new plug is in, but not all the way. It has not clicked yet.';
  if (ui.held?.tube) return `One end is on the ${R.SLOTS[ui.held.tube].name}. The other end is in your hand.`;
  if (ui.held?.cable) return `You have the ${R.CABLES[ui.held.cable].name}. Which way should it run?`;
  const [first] = targets(); if (!first) return R.twoSided(pc) && !R.allPlugged(pc) ? 'Everything on this side is plugged in.' : R.neatness(pc) === 1 ? 'Not a wire in sight. The air goes straight through.' : 'There are no cables yet.';
  if (first.kind === 'end') return `${many(R.looseEnds(pc).length, 'open port')}. Water has to come back to where it started, and the tank has to feed the pump.`;
  if (first.slot && first.slot === slackOf(pc)) return 'One plug hangs a little crooked. It is only halfway in.';
  if (first.kind === 'cable') return pc.parts.pump && pc.parts.tank && !pc.parts.tube ? 'Something is unplugged. There is no tube for the water yet.' : 'Something is unplugged.';
  if (R.twoSided(pc) && !R.allPlugged(pc)) return 'Everything on this side is plugged in.';
  const all = ROUTED.filter((c) => pc.cables[c]).length; const seen = R.hidden(pc);
  return `${seen} of ${many(all, 'cable')} out of sight. ${first.kind === 'untie' ? 'Tied down as it is.' : seen === all ? 'Now to keep them there.' : 'What hangs in front stands in the wind.'}`;
}
function cleanText(pc) {
  if (!pc.dust.includes(true)) return pc.frontOff ? 'No dust left. The front still has to go back on.' : 'No dust left. Lovely.';
  const kinds = new Set(pc.dust.map((d, i) => d && kindAt(pc, i)));
  return ['Click what does not belong in there.', kinds.has('fur') && 'The hair has wound itself round everything, and has to come out by hand.', kinds.has('web') && 'Cobwebs come down by hand.', kinds.has('film') && 'Some of it sticks, and takes a second blast.', slackOf(pc) && 'One plug hangs a little crooked.'].filter(Boolean).join(' ');
}
function wiresText(pc) {
  if (!pc.parts.case) return 'There is no back yet, only a mat.';
  if (ui.held?.wire) return `You have the ${R.wireName(pc, ui.held.wire)} in your hand.`;
  const loose = R.wiresFor(pc).filter((w) => !R.wiredTo(pc, w)).length; return loose ? `${many(loose, 'wire')} on the bench.` : 'Every wire is in something.';
}
// Draws something again without losing the place in its lists. `data-scroll` names a list, and one with another name starts at the top.
function redraw(el, html) {
  const was = new Map([...el.querySelectorAll('[data-scroll]')].map((s) => [s.dataset.scroll, [s.scrollTop, s.scrollLeft]])); el.innerHTML = html;
  for (const s of el.querySelectorAll('[data-scroll]')) if (was.has(s.dataset.scroll)) [s.scrollTop, s.scrollLeft] = was.get(s.dataset.scroll);
}
function renderPanel() {
  const j = job();
  $('panel').hidden = ui.view !== 'bench' || !j;
  if ($('panel').hidden) return;
  const { pc } = j;
  const n = targets().length;
  const about = ui.mode === 'back' ? wiresText(pc) : pc.panel.on && ui.mode !== 'remove' ? (n && ui.mode === 'cable' ? 'The side panel is on. Something beside it can be set.' : 'The side panel is on.') : { remove: n ? 'Hold to turn a screw. Click to lift a part.' : 'Nothing will come off.', cable: cablesText(pc), clean: cleanText(pc) }[ui.mode];
  redraw($('panel'), `<div class="modes" role="group" aria-label="What to do with the PC">${Object.entries(MODES).map(([m, t], i) => `<button data-act="mode" data-id="${m}" data-key="mode-${m}" aria-pressed="${ui.mode === m}">${t} <kbd>${i + 1}</kbd></button>`).join('')}</div>${pc.parts.case ? '<button class="turn" data-act="turn" data-key="turn">Turn it round <kbd>R</kbd></button>' : ''}
    <div class="tray" data-scroll="tray ${j.id} ${ui.mode} ${ui.dept || ''}">${ui.mode === 'install' ? trayHtml(pc) : `<p class="soft">${about}</p>`}</div>
    <div class="test">${leftToPlug(pc).length ? `<div class="row"><button data-act="dock" data-key="dock" ${ui.busy ? 'disabled' : ''}>${mouse ? 'Plug in the dock' : 'Plug everything in'}</button></div>` : ''}
    ${G.lampsHtml(pc)}${R.goalsWithoutPc(j) ? `<div class="row"><button class="main" data-act="trydesk" data-key="trydesk">Switch everything on</button></div>${G.trialHtml(ui.trial)}` : ''}
    <p class="heard" role="status" ${R.goalsWithoutPc(j) ? 'hidden' : ''}>${ui.busy === 'boot' ? '…' : ui.screen || (pc.on ? `Under load: ${R.temperature(pc)} °C${pc.parts.gpu ? `, graphics card ${R.cardHeat(pc)} °C` : ''}, ${R.noise(pc)} dB.${oddities(pc)}` : 'Switched off.')}</p>${pc.parts.beside?.until ? '<p class="readout">c</p>' : ''}
    <div class="row" ${R.goalsWithoutPc(j) ? 'hidden' : ''}><button class="power" data-act="power" data-key="power" ${ui.busy || !pc.parts.board ? 'disabled' : ''}>${pc.on ? 'Turn off' : 'Power'}</button>
    ${pc.on ? `<button class="main" data-act="sit" data-key="use" ${ui.busy ? 'disabled' : ''}>Use this PC</button>` : ''}</div>${pc.on && pc.parts.case ? `<div class="row"><button data-act="boardpage" data-key="boardpage">Start again, into the settings</button>${pc.parts.beside && PARTS[pc.parts.beside.id].battery ? '<button data-act="mains" data-key="mains">Pull the plug out of the wall</button>' : ''}</div>` : ''}${pc.on && !pc.panel.on && R.hasFitting(state, 'heatcam') ? '<div class="row"><button data-act="heatcam" data-key="heatcam">Get the heat camera</button></div>' : ''}${!pc.panel.on && R.hasLoop(pc) && R.hasFitting(state, 'wetbench') && !pc.coolant.tested ? '<div class="row"><button data-act="airtest" data-key="airtest">Test the loop with air</button></div>' : ''}${pc.on ? waterHtml(pc) + faceHtml(pc) + lightsHtml(pc) : ''}</div>`);
}
// Things somebody notices about a PC that runs well enough. As everywhere, only what can be heard and seen.
function oddities(pc) {
  const has = (s) => PARTS[pc.parts[s]?.id]; const say = [];
  if (pc.sings && !pc.cap) say.push('Over it all sings one thin note, like a wet finger on a glass.');
  if (has('psu')?.twin && !['half1', 'half2'].every((h) => pc.parts[h] && !pc.parts[h].broken)) say.push('Every ten seconds it beeps. One of two small lamps on the power supply is out.');
  if (R.stifled(pc).length) say.push(`After a minute ${PARTS[pc.parts[R.stifled(pc)[0]].id].name} is too hot to touch, and everything crawls.`);
  if (R.stutters(pc)) say.push('The pointer of the wireless mouse stops, and jumps.');
  if (pc.parts.psu?.other) say.push('It takes its time over everything.');
  if (has('case')?.hens) say.push(`${R.HENS.filter((h) => pc.parts[h] && !pc.parts[h].broken && !pc.parts[h].crooked).length} of 4 small lamps blink.`);
  if (has('beside')?.tows) say.push(R.setRight(pc, 'beside') ? (pc.tows ? 'It has found the big card outside.' : 'The dock is on. The PC has not noticed.') : 'The dock next to it is dark.');
  if (has('beside')?.surge) say.push(pc.parts.beside.spent ? 'The green light on the strip is out.' : '');
  if (pc.hot) say.push('There is a warm smell, and no number to go with it.');
  return say.filter(Boolean).length ? `<br>${say.filter(Boolean).join(' ')}` : '';
}
// What the water does while the PC runs. The words describe, and leave the thinking to the player.
function waterHtml(pc) {
  if (!R.hasLoop(pc)) return ''; const flow = Math.round(R.flowOf(pc)); const air = R.airIn(pc); const now = Object.hasOwn(R.SPEEDS, pc.pump) ? pc.pump : 'mid';
  const say = air > 0.5 ? 'It gurgles, and the tubes are full of bubbles.' : air ? 'Now and then a bubble comes round.' : flow < R.CARRIES ? 'It only just creeps round.' : flow < R.CARRIES_UP ? 'It moves along quietly.' : 'A good strong stream, and not one bubble.';
  return `<fieldset class="lights"><legend>Water</legend><label>Flow <span><meter min="0" max="300" low="${R.CARRIES}" value="${flow}">${flow}</meter> <b>${flow}</b> litres an hour</span></label><p>${say}</p>
    <label>Pump <select data-act="pump" data-key="pump">${Object.entries(R.SPEEDS).map(([k, { name }]) => `<option value="${k}" ${now === k ? 'selected' : ''}>${name}</option>`).join('')}</select></label>${air ? '<div class="row"><button data-act="rock" data-key="rock">Rock the case</button></div>' : ''}</fieldset>`;
}
const faceHtml = (pc) => (R.screenLit(pc) ? `<fieldset class="lights"><legend>Small screen</legend><label>It shows <select data-act="face" data-key="face">${Object.entries(FACES).map(([k, { name }]) => `<option value="${k}" ${faceOf(pc) === k ? 'selected' : ''}>${name}</option>`).join('')}</select></label></fieldset>` : '');
function lightsHtml(pc) {
  const l = lighting(pc);
  if (!l.lit.length && !ledSlots(pc).length) return '';
  const { color, effect, fault } = pc.glow;
  return `<fieldset class="lights"><legend>Lights</legend><div class="swatches">${Object.entries(COLOURS).map(([name, hex]) => `<button data-act="colour" data-id="${name}" data-key="colour-${name}" aria-pressed="${color === name}" title="${name}" aria-label="${name}" style="--c:${hex}">${name === 'Off' ? '✕' : ''}</button>`).join('')}</div>
    <p>${color}</p><label>Effect <select data-act="effect" data-key="effect">${Object.entries(EFFECTS).map(([k, n]) => `<option value="${k}" ${effect === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <small>${l.leds} of ${l.budget} lights on the 5 V plugs${l.over ? '. That is too many: the last one flickers' : ''}${l.dark ? `. ${many(l.dark, 'light')} not plugged in` : ''}</small>
    <div class="row"><button data-act="sync" data-key="sync">Sync all</button><button data-act="count" data-key="count">Count lights</button></div></fieldset>`;
}
const client = () => ({ state, job: job(), cl: ui.cl, busy: !!ui.busy, seconds: appSeconds(), tips: !prefs.sieved });
// The same screen up close, where it can be used.
function renderClient() {
  const el = $('client'); el.hidden = ui.view !== 'bench' || !ui.cl.open || !job();
  if (!el.hidden) {
    const { clientWidth: w, clientHeight: h } = $('work'); el.style.setProperty('--w', `${Math.min(w - 28, (h - 112) * 1.6, 1120)}px`);
    redraw(el, `<div class="frame"><div class="pcs" ${R.usable(job().pc) || ui.busy ? '' : 'inert'}>${clientHtml(client())}</div></div><button class="exit" data-act="leave" data-key="leave">← Back to the bench <kbd>E</kbd></button>`);
  }
  // The desktop is drawn at one size, and shrunk or grown to fit wherever it is shown.
  for (const s of document.querySelectorAll('.pcs')) s.style.setProperty('--k', s.parentElement.clientWidth / 960);
}
const showText = (d) => ['People walk straight past it.', 'People slow down to look.', 'People stop and point.', 'There are nose prints on the glass.'][R.showing(d.pc)];
async function lookAtShow(i) {
  const d = state.display[i];
  if (!d) return;
  const name = (slot) => PARTS[d.pc.parts[slot].id].name;
  const sell = await dialog(`<h2>${d.subject}</h2><p>${[name('cpu'), d.pc.parts.gpu && name('gpu')].filter(Boolean).join(', ')}, ${R.ramGb(d.pc)} GB.</p><p>${showText(d)} ${state.free ? '' : `<span class="soft">Appeal ${R.showing(d.pc)}.</span>`}</p>`, [['', 'Leave it there'], ['yes', state.free ? 'Take it back' : `Sell for ${money(R.resale(state, d.pc))}`]]);
  if (sell) { if (state.free) takeBack(i); else sellShow(i); }
}
function takeBack(i) { const why = R.takeFromWindow(state, i); if (why) return toast(why); SOUNDS.part(); toBench(state.bench); render(); toast(`${owner(job())} is on the bench.`); }
function sellShow(i) { const d = R.sellFromWindow(state, i); render(); showResult(d); }

// ---------- Goals ----------
// Notices anything that has just been reached. The news waits its turn, so no message hides another.
function celebrate() {
  const rank = R.rankOf(state);
  for (const id of R.award(state)) ui.cheers.push(`Achievement: ${GOALS[id].name}. ${money(GOALS[id].cash)} richer.`);
  const after = R.rankOf(state);
  if (after > (ui.rank ?? rank)) ui.cheers.push(`Your shop is now “${RANKS[after].name}”. There is a new frame on the wall.`);
  ui.rank = after;
}

// ---------- The counter ----------
// Lets people in and out as the day goes on.
function visit() {
  const { came, left, wrote, gone, caller, pickup } = R.atCounter(state);
  if (wrote) { scene.guestTakes(true); toast(`${wrote} could not wait any longer, and will send you an email.`); }
  if (gone) { scene.guestTakes(true); toast(`${gone} was in a hurry, and has taken the PC somewhere else.`); }
  if (left) { scene.guestTakes(true); scene.guestReact('cross'); toast(`${left} got tired of waiting and left.`); }
  if (came) ui.hello = caller ? `${caller.job.name} comes in, ${caller.job.pc.parts.case ? 'carrying a PC' : 'with empty hands and an idea'}.` : `${pickup.name} is here for the PC.`; // said when they reach the door
  ui.guest = caller ? { caller } : pickup ? { pickup } : null;
  const who = caller?.job || pickup;
  scene.setGuest(who ? { key: caller ? `in${who.id}` : `out${who.name}${who.at}`, name: who.name, box: caller ? who.pc.parts.case?.id : who.box, bringing: !!caller } : null);
  if (came || left || wrote || gone) renderTop();
}
async function talk() {
  scene.faceGuest();
  const { caller, pickup } = ui.guest;
  if (pickup) return handOver(pickup);
  const j = caller.job; const full = state.jobs.length >= R.maxJobs(state);
  scene.guestTalk(Math.min(6, j.text.length / 22)); SOUNDS.chat(j.name, j.text.length);
  const say = await dialog(`<h2>${j.name}${j.rush ? ' <span class="tag">Rush</span>' : ''}</h2><p class="speech">“${j.text}”</p><p><b>${payText(j)}</b> ${j.rush ? `${money(j.rush.extra)} more if it is ready by ${R.clockText(j.rush.by)} today.` : `You would have ${many(R.jobDays(state, j), 'day')}.`}</p>${full ? '<p class="bad">There is no room for another PC. Finish one first.</p>' : ''}`,
    full ? [['', 'Ask them to wait'], ...(j.finale || j.rush ? [] : [['note', 'Ask them to email']]), ['no', 'Turn them away']] : [['yes', 'Take the job'], ['', 'Ask them to wait'], ['no', 'Turn them away']], 'talk');
  if (say === 'yes') {
    const why = R.takeCaller(state);
    if (why) return toast(why);
    SOUNDS.slot(); toast(j.pc.parts.case ? `${j.name} leaves the PC with you.` : `You have an order from ${j.name}.`);
  } else if (say === 'note') { R.leaveNote(state); scene.guestTakes(true); SOUNDS.page(); toast(`${j.name} will send you an email about it.`);
  } else if (say === 'no') { R.refuseCaller(state); scene.guestTakes(true); }
  if (say) { visit(); render(); }
}
async function handOver(pickup) {
  const d = R.handOver(state, pickup);
  const mood = d.stars >= 4 ? 'happy' : 'cross'; const words = d.finale === FINALE.length ? '' : d.words;
  render();
  if (d.finale === FINALE.length) { await ending(); scene.guestTakes(false); }
  scene.guestReact(d.finale === FINALE.length ? 'happy' : mood); scene.guestTalk(2.2); if (words) SOUNDS.chat(d.name, words.length);
  await showResult(d, words, 'talk');
  visit(); render();
}
async function ending() {
  freeOpen();
  for (const [i, text] of ENDING.entries()) await dialog(i ? `<p>${text}</p>` : `<p class="soft">${text}</p>`, [['ok', i < ENDING.length - 1 ? '…' : 'Thank you']], 'letter');
  const { tally } = state;
  await dialog(`<h1>First Boot</h1><p>It took you ${many(state.day, 'day')}.</p><p>${many(tally.served, 'PC')} sent home, ${tally.counter} of them over the counter.</p><p>${many(tally.flips, 'wreck')} brought back to life. ${many(state.goals.length, 'achievement')}.</p><p>Free build is open now, on the title screen: every part there is, and nobody waiting.</p><p class="sign">The shop stays open for as long as you like.</p>`, [['ok', 'Carry on']], 'credits');
}

const roomShots = new Map();
function photoRoom(whole, nextDoor) {
  const { standing, ...fit } = whole; // a picture shows how it will be
  const key = JSON.stringify([fit, state.day, nextDoor || '', state.front]);
  if (!roomShots.has(key)) { if (roomShots.size > 30) roomShots.clear(); roomShots.set(key, scene.photoRoom(fit, 520, 260, nextDoor)); }
  return roomShots.get(key);
}
const kit = () => ({ state, ui, prefs, pc: job()?.pc, money, many, payText, condition, whose, whoseTag, wrongText, showText, spotName, photo, photoPc: scene.photoPc, plate: scene.plate, photoRoom, stations: sound.stations });
function renderComputer() {
  const el = $('computer'); el.hidden = ui.view !== 'computer';
  if (el.hidden) return;
  const glass = scene.glass(); const { clientWidth, clientHeight } = $('stage');
  // Where the monitor would be too small to read, the desktop covers all of the view. Only a narrow one gets the layout of a phone.
  const z = prefs.text; const fill = glass.w / z < 880 || glass.h / z < 500; const small = fill && clientWidth / z < 900; const w = (fill ? clientWidth : glass.w) / z; const h = (fill ? clientHeight : glass.h) / z;
  el.className = `${fill ? 'fill' : ''} ${small ? 'small' : ''}`; el.style.width = `${w}px`; el.style.height = `${h}px`; el.style.zoom = z; setRoom(w, h, small, fill, z);
  redraw(el, desktopHtml(kit()));
  showTime();
}
function renderTitle() {
  $('title').hidden = ui.view !== 'title';
  $('go-on').hidden = !state; $('quit').hidden = globalThis.location?.protocol !== 'game:'; // a page on the web is closed by its tab
  // The board hangs in the colours of your own sign, once you have painted one.
  const { board, ink, letters } = state && R.hasFitting(state, 'front') ? state.front.sign : newFront().sign; $('title').style.setProperty('--board', BOARDS[board][1]); $('title').style.setProperty('--ink', INKS[ink][1]); $('board').style.font = LETTERS[letters][1].replace('{}', '16');
  const open = freeOpen(); $('free').innerHTML = open ? 'Free build' : `Free build ${SIGNS.safe}<small>${FREE_LATER}</small>`; $('free').setAttribute('aria-disabled', !open);
  if (state) $('where').textContent = `${R.shopName(state) ? `${R.shopName(state)}, day` : 'Day'} ${state.day}, ${money(state.cash)}`;
}

function render() {
  const at = document.activeElement; const key = at?.dataset?.key; const caret = ['search', 'text'].includes(at?.type) ? at.selectionStart : null;
  const pc = ui.view !== 'title' && job()?.pc;
  // A running PC shows whatever its wires let through, and that can change under your hands.
  if (pc && !ui.busy) { const shows = pc.on ? R.picture(pc) : ['desk', 'nokeys'].includes(ui.cl.shows) ? 'dark' : ui.cl.shows; if (shows !== ui.cl.shows) ui.cl = { ...freshClient(), open: ui.cl.open && pc.on, shows, ads: shows === 'desk' && pc.virus ? adverts() : [] }; }
  if (inShop() && !state.free) celebrate(); // it can pay, so it comes before the cash is shown
  renderTitle(); renderTop(); renderJob(); renderPanel(); renderClient(); renderComputer();
  const again = key && (document.querySelector(`#client:not([hidden]) [data-key="${key}"], #computer:not([hidden]) [data-key="${key}"]`) || document.querySelector(`[data-key="${key}"]`));
  if (again) { again.focus({ preventScroll: true }); if (caret !== null) again.setSelectionRange(caret, caret); }
  coachOn(); showCoach(); draw();
  if (inShop()) store();
}

// ---------- The guide for the first time ----------
// `state.coach` says whether somebody wants it, and which steps and kinds of job they have been through. Each comes up once, and can be skipped.
const APPROACH = ['walk', 'mail', 'letter', 'accept', 'leavedesk', 'shelf', 'counter', 'hold'];
function coachStep() {
  const c = state?.coach; if (!c?.on || !inShop() || state.free || (ui.busy && !ui.press) || ui.cl.open || $('dialog').open) return null;
  const say = coachSays; const j = job() || state.jobs[0]; if (ui.view === 'bench' && j && (ui.screen || j.pc.on)) c.looked = j.id;
  if (ui.press) return { ...say(!P.isLined(ui.press) ? 'line' : ui.press.kind === 'ram' && ui.press.turned ? 'notch' : 'press'), job: j };
  const m = j && nextMove(state, j, !(j.vague || j.type === 'flip') || c.looked === j.id); const step = (kind, more) => ({ ...say(kind), under: m?.kind, job: j, ...more });
  if (ui.view === 'room') {
    if (ui.guest && scene.guestReady() && !c.seen.includes('counter')) return step('counter', { place: 'counter' });
    if (!j) return state.inbox.length ? step('walk', { place: 'computer' }) : null;
    if (m.kind === 'order') return { ...m, under: m.kind, job: j, place: 'computer' }; if (m.kind === 'box') return { ...m, under: m.kind, job: j, place: `box:${topOf(m.box)}` };
    return ['tomorrow', 'night', 'filling'].includes(m.kind) ? { ...m, under: m.kind, job: j, place: 'door' } : step('shelf', { place: job() ? 'bench' : 'shelf' });
  }
  if (ui.view === 'computer') {
    const open = (app) => ui.win.some((w) => w.app === app && !w.min);
    if (!j) {
      const mail = letters({ state }).find((x) => x.job); if (!mail) return null; if (!open('mail')) return step('mail', { act: ['app', 'mail'] });
      return state.inbox.some((x) => x.id === ui.mailAt) ? step('accept', { act: ['accept', ui.mailAt] }) : step('letter', { act: ['mail', mail.id] });
    }
    if (m.kind !== 'order') return step('leavedesk', { act: ['away', ''] });
    const left = [...m.buy]; for (const id of ui.basket) { const i = left.indexOf(id); if (i >= 0) left.splice(i, 1); } const at = (text, act) => ({ ...m, text, under: m.kind, job: j, act }); const part = PARTS[left[0]];
    if (!open('web') || ui.site !== 'parts') return at('Open Parts & Parcel.', ['app', 'parts']);
    if (!left.length) return ui.shop.page === 'basket' ? at('Choose how soon you want it. The courier is quicker, tomorrow is cheaper.', ['buy', 'fast']) : at('That is everything. Open the basket.', ['basket', '']);
    if (ui.type !== part.type || ui.shop.find) return at(`You need ${part.name}. Choose “${TYPES[part.type]}” on the left.`, ['type', part.type]);
    return at(`Add ${part.name} to the basket.`, ['add', left[0]]);
  }
  const it = { ...m, under: m.kind, job: j }; if (ui.view !== 'bench' || !job()) return null;
  if (['order', 'box', 'tomorrow', 'night', 'filling'].includes(m.kind)) return { ...it, act: ['away', ''] };
  if (m.flip) return it; if (m.mode && m.mode !== ui.mode) return { ...it, act: m.mode === 'back' ? ['turn', ''] : ['mode', m.mode] }; if (!m.mode && ui.mode === 'back' && m.kind !== 'dock') return { ...it, act: ['turn', ''] };
  const same = m.held && (typeof m.held === 'string' || m.held.id ? ui.held === m.held : ['wire', 'tube', 'cable', 'coolant'].some((k) => m.held[k] && m.held[k] === ui.held?.[k]));
  if (m.held && !same) return m.first ? { ...it, target: m.first } : { ...(m.kind === 'place' ? { ...say('hold'), under: m.kind, job: j } : it), target: null, act: ['hold', typeof m.held === 'string' ? m.held : m.held.coolant ? `coolant-${m.held.coolant}` : state.items.indexOf(m.held)] };
  return it;
}
// Boxes lie in two piles, and only the one on top of a pile answers.
const topOf = (id) => { const out = state.boxes.slice(0, 6); const at = out.findIndex((b) => b.id === id); return out.filter((_, i) => i % 2 === at % 2).at(-1)?.id ?? id; };
const problemOf = (j) => `job:${j.type}`;
// Works out the step, ticks off what is behind the player, and says whether something new has to be shown.
function coachOn() {
  const c = state?.coach; const s = coachStep(); const was = ui.coach; if (!c) return false;
  const learn = (what) => { if (!c.seen.includes(what)) c.seen.push(what); };
  if (was && c.on && ((APPROACH.includes(was.kind) ? s && s.kind !== was.kind : s && s.under && s.under !== was.under && s.job === was.job) || (['line', 'notch', 'press'].includes(was.kind) && s?.kind !== was.kind && (s?.kind !== 'line')))) learn(was.kind);
  if (c.at && !state.jobs.some((j) => j.id === c.at[0])) { learn(c.at[1]); delete c.at; } // that job is behind them
  if (s?.job && ui.view === 'bench') c.at = [s.job.id, problemOf(s.job)];
  const show = s && (!c.seen.includes(s.kind) || (s.job && !APPROACH.includes(s.kind) && !c.seen.includes(problemOf(s.job)))) ? s : null; ui.coach = show;
  const key = show ? JSON.stringify([show.kind, show.text, show.act, show.target, show.place, show.left, ui.screen]) : ''; if (key === ui.coachKey) return false; ui.coachKey = key; return true;
}
function showCoach() {
  const s = ui.coach; $('coach').hidden = !s; for (const x of document.querySelectorAll('.coached')) x.classList.remove('coached'); $('coachmark').hidden = !s?.place; if (!s) return;
  const j = s.job; const fresh = j && !state.coach.seen.includes(problemOf(j)); const page = s.kind === 'read' ? pageAbout(j, ui.screen) : pageFor(s, j, ui.screen); const about = fresh && !APPROACH.includes(s.kind) && pageAbout(j, ui.screen);
  $('coach').innerHTML = `<small>${about ? about.title : 'For the first time'}</small><p>${s.text}</p>${s.kind === 'read' && page ? `<ul>${page.steps.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}
    ${page ? `<p class="soft">More in “${page.title}”, under Guides on the shop computer.</p>` : ''}<div class="row"><button data-act="coachskip" data-key="coachskip">Skip this</button><button data-act="coachoff" data-key="coachoff">Turn the guide off</button>${prefs.card ? '<button data-act="coachauto" data-key="coachauto">Let it find its own place</button>' : ''}</div><i class="grip" aria-hidden="true"></i>`;
  if (s.act) document.querySelector(`[data-act="${s.act[0]}"]${s.act[1] === '' ? '' : `[data-id="${s.act[1]}"]`}`)?.classList.add('coached');
  placeCoach();
}
// What the card should not hide, and how much each thing matters. All of it is measured from the corner of the page under the bar.
function inTheWay() {
  const page = $('work').getBoundingClientRect(); const list = []; const put = (r, weight, more = 0) => { const [x, y, w, h] = [r.x - page.x - more, r.y - page.y - more, (r.width ?? r.w) + more * 2, (r.height ?? r.h) + more * 2]; if (w > 0 && h > 0) list.push({ x, y, w, h, weight }); };
  const all = (what, weight) => { for (const e of document.querySelectorAll(what)) put(e.getBoundingClientRect(), weight); };
  all('.coached', 40); all('#away:not([hidden])', 8);
  if (ui.view === 'computer') { all('#computer .win.front > header', 2); all('#computer .task', 2); all('#computer .win.front .inner :is(button, input, select, label, h1, h2, h3, p, td, li, img)', 1); all('#computer .icons button', 0.3); }
  if (ui.view === 'room') put({ x: page.x + page.width / 2, y: page.y + page.height / 2, w: 0.1, h: 0.1 }, 5, 130);
  if (ui.view === 'bench') { all('#job:not([hidden])', 2); all('#panel:not([hidden])', 2.5); all('#press:not([hidden])', 5); const pc = scene.frame(); if (pc) put(pc, 0.7); const glass = scene.frame('screen'); if (glass) put(glass, ui.cl.ads.length ? 0.9 : 0.25); const at = ui.coach?.target && scene.where(ui.coach.target); if (at) put({ ...at, w: 0.1, h: 0.1 }, 40, 70); }
  return list;
}
let dragging = null; let cardAt = null; let placedFor = '';
// Changes when the camera or a window has moved, and it is time to look for a place again.
const outlook = () => { const r = ui.view === 'bench' ? scene.frame() : ui.view === 'computer' && $('computer').getBoundingClientRect?.(); return `${ui.view} ${r ? [r.x, r.y, r.width ?? r.w].map((n) => Math.round(n / 16)) : ''}`; };
const cardRoom = () => ({ w: $('work').clientWidth, h: $('work').clientHeight });
function putCard({ x, y }) { const { style } = $('coach'); style.left = `${Math.round(x)}px`; style.top = `${Math.round(y)}px`; }
// It looks for a place of its own, until somebody drags it. Then it stays where they put it, as a share of the page, so that it also fits another window.
function placeCoach() {
  const el = $('coach'); if (el.hidden || dragging || !el.getBoundingClientRect) return; placedFor = outlook(); const area = cardRoom(); const as = (w) => { el.style.width = `${w}px`; return { w, h: el.offsetHeight }; }; const most = area.w - 24;
  if (prefs.card) { const size = as(Math.min(prefs.card.w, most)); cardAt = null; return putCard(hold(area, { x: prefs.card.x * (area.w - size.w), y: prefs.card.y * (area.h - size.h) }, size)); }
  const sizes = [430, 340, 280].map((w) => Math.min(w, most)).filter((w, i, all) => all.indexOf(w) === i).map(as); cardAt = bestSpot(area, sizes, inTheWay(), cardAt); as(cardAt.w); putCard(cardAt);
}
$('coach').addEventListener('pointerdown', (e) => {
  if (e.target.closest('button')) return; const el = $('coach'); const wide = !!e.target.closest('.grip'); dragging = { wide, dx: e.clientX - (wide ? el.offsetWidth : el.offsetLeft), dy: e.clientY - el.offsetTop }; el.setPointerCapture(e.pointerId); el.classList.add('held'); e.preventDefault();
});
$('coach').addEventListener('pointermove', (e) => {
  if (!dragging) return; const el = $('coach'); const area = cardRoom();
  if (dragging.wide) { el.style.width = `${Math.max(LEAST, Math.min(e.clientX - dragging.dx, MOST, area.w - el.offsetLeft))}px`; if (el.offsetTop + el.offsetHeight > area.h) putCard(hold(area, { x: el.offsetLeft, y: el.offsetTop }, { w: el.offsetWidth, h: el.offsetHeight })); } else putCard(hold(area, { x: e.clientX - dragging.dx, y: e.clientY - dragging.dy }, { w: el.offsetWidth, h: el.offsetHeight }));
});
for (const end of ['pointerup', 'pointercancel']) $('coach').addEventListener(end, () => {
  if (!dragging) return; dragging = null; const el = $('coach'); const area = cardRoom(); el.classList.remove('held'); const share = (at, room) => (room > 0 ? at / room : 0);
  prefs.card = { x: share(el.offsetLeft, area.w - el.offsetWidth), y: share(el.offsetTop, area.h - el.offsetHeight), w: el.offsetWidth }; write(PREFS, prefs); showCoach();
});
function pointCoach() { const at = ui.coach?.place && scene.find(ui.coach.place); const m = $('coachmark'); m.hidden = !at; if (at) { m.style.setProperty('--x', at.x); m.style.setProperty('--y', at.y); m.className = at.away ? (at.x > 0.5 ? 'right' : 'left') : ''; } }

// ---------- The clock ----------
let sinceBled = 0; let sinceAd = 0; let sinceSave = 0; let sinceHeard = 0; let shownMinute = -1;
const running = () => inShop() && !$('dialog').open && !document.hidden;
// Says so once when this device cannot keep up, because nobody goes looking for a setting they have not heard of.
let watched = 0; let pictures = 0;
function watchSpeed(dt) {
  if (saving.on || prefs.told || !running() || ui.view === 'computer') return;
  watched += dt; pictures++; if (watched < 12) return;
  if (pictures / watched < 20) { prefs.told = true; write(PREFS, prefs); ui.cheers.push('This device is working hard. Settings has a compatibility mode that asks less of it.'); }
  watched = pictures = 0;
}
function tick(dt) {
  if (!state || !inShop()) return;
  watchSpeed(dt);
  if ((sinceHeard += dt) > 0.25) { sinceHeard = 0; hear(); if (coachOn()) { showCoach(); draw(); } else if (ui.coach && outlook() !== placedFor) placeCoach(); } if (ui.coach?.place) pointCoach(); // the PC gets quieter as you walk away
  if (!running()) return;
  if ((sinceBled += dt) > 1) { const pc = job()?.pc; if (pc?.on && !ui.busy && R.airIn(pc)) { const was = Math.ceil(R.airIn(pc) * 10); R.bleed(pc, sinceBled); if (Math.ceil(R.airIn(pc) * 10) !== was) { if (R.airIn(pc) > 0.3) SOUNDS.gurgle(); if (ui.view === 'bench') render(); } } sinceBled = 0; }
  // Whoever closes the adverts of an infected PC gets new ones, but not while they are looking through the files.
  if ((sinceAd += dt) > 8) { sinceAd = 0; const pc = job()?.pc; const { cl } = ui; if (ui.view === 'bench' && pc?.on && pc.virus && !ui.busy && cl.shows === 'desk' && cl.app !== 'sieve' && cl.ads.length < 3) { cl.ads.push(((cl.ads.at(-1) ?? state.bench) + 1) % ADVERTS.length); render(); } }
  if (ui.cheers.length && $('toast').hidden) { SOUNDS.good(); toast(ui.cheers.shift()); }
  state.time += dt * R.MINUTES_PER_SECOND;
  sinceSave += dt;
  if (sinceSave > 5) { sinceSave = 0; store(); if (!inShop()) return; }
  const minute = Math.floor(state.time);
  if (minute === shownMinute) return;
  shownMinute = minute;
  electricity();
  visit();
  for (const name of R.passTime(state)) { SOUNDS.bell(); toast(`Something at ${name}'s PC has gone green.`); render(); }
  R.hurryMail(state); const mail = R.bringMail(state); if (mail.length) { SOUNDS.page(); toast(`New email from ${mail[0].name}: ${mail[0].subject}`); render(); }
  for (const i of state.items) if (i.until && !R.reading(state, i)) { i.until = 0; SOUNDS.bell(); toast('The rescue rig beeps. It has read the whole drive.'); render(); }
  // Without a clock, the day never moves on and the wall shows the real time.
  if (state.relaxed) { const real = new Date(); scene.setClock(11.5, real.getHours() + real.getMinutes() / 60); return; }
  scene.setClock(state.time / 60);
  showTime();
  const once = (key, text) => { if (!ui.warned.has(key)) { ui.warned.add(key); SOUNDS.bell(); toast(text); } };
  if (state.time >= R.CLOSE - 60) once('hour', 'One hour until closing.');
  if (state.time >= R.CLOSE - 15) once('soon', 'Fifteen minutes until closing.');
  const guest = ui.guest?.caller;
  if (guest && guest.until - state.time <= 20 && !guest.job.finale) once(`wait${guest.job.id}`, `${guest.job.name} is looking at the door.`);
  for (const j of state.jobs) if (j.rush && !R.rushMissed(state, j) && j.rush.by - state.time <= 30) once(`rush${j.id}`, `${j.name} needs that PC by ${R.clockText(j.rush.by)}.`);
  if (state.time >= R.CLOSE && ui.press && !ui.press.down) endPress(false);
  if (state.time >= R.CLOSE && !ui.busy) closeShop();
}

// The street goes dark for a while on some days. Everything with a plug stops; hands, screwdrivers and visitors do not.
function electricity() {
  const out = R.powerOut(state); if (out === !!ui.out || ui.busy) return;
  ui.out = out; scene.setLamps(out ? 0 : 1, !out); SOUNDS.click();
  if (out) { for (const j of state.jobs) j.pc.on = false; quiet(); if (ui.view === 'computer') go('room'); toast('Everything goes dark and quiet. The power is off.'); } else { SOUNDS.good(); toast('The lights come back on.'); }
  render();
}
let skip = false;
const skipper = (e) => { if (ui.view !== 'night') return; if (!$('morning')?.onclick) { e.preventDefault(); skip = true; } else if (e.repeat) e.preventDefault(); }; // once the button is there, keys belong to it, but not one that is still held down
addEventListener('keydown', skipper); addEventListener('pointerdown', skipper);
// Runs `step` from 0 to 1. A key press or click jumps to the end.
async function play(seconds, step = () => {}) {
  const start = performance.now();
  for (let k = 0; k < 1;) { k = skip ? 1 : Math.min((performance.now() - start) / 1000 / seconds, 1); step(k); if (k < 1) await wait(16); }
}
// Going home by the door ends the day, so it asks first. At closing time nobody is asked.
async function goHome() {
  const late = state.jobs.filter((j) => j.type !== 'flip' && (R.daysLeft(state, j) <= 0 || (j.rush && !R.rushMissed(state, j))));
  const left = [...late.map((j) => `${j.name}'s PC is due today`), ...(ui.guest ? [`${(ui.guest.pickup || ui.guest.caller.job).name} is at the counter`] : []), ...(state.boxes.length ? [state.boxes.length === 1 ? 'One box is still taped up' : `${state.boxes.length} boxes are still taped up`] : [])];
  if (await dialog(`<h2>Go home for the day?</h2><p>${state.relaxed ? '' : `It is ${R.clockText(state.time)}. `}The next thing you see will be tomorrow morning.</p>${left.length ? `<ul>${left.map((x) => `<li>${x}</li>`).join('')}</ul>` : ''}`, [['', 'Stay'], ['yes', 'Go home']])) closeShop();
}
async function closeShop() {
  if (!mine()) return movedAway();
  const from = state.relaxed ? 16.5 : state.time / 60;
  const day = state.day;
  const forced = !state.relaxed && state.time >= R.CLOSE;
  const news = R.endDay(state);
  scene.setGuest(null, true); ui.guest = null;
  store();
  skip = false;
  quiet();
  Object.assign(ui, { view: 'night', held: null, focus: null, warned: new Set(), out: false });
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
    <ul><li>${many(news.done, 'PC')} finished</li>${news.handed.map((d) => `<li>${d.name} collected a PC at the door: ${money(d.due)}, ${d.stars} ★</li>`).join('')}${news.level ? `<li>You reached level ${news.level}</li>` : ''}${news.contract ? `<li class="low">${news.contract} could not wait any longer, and took the project back</li>` : ''}${news.struck === 'strip' ? '<li>Lightning struck. The surge strip took it, and its light has gone out</li>' : news.struck ? `<li class="low">Lightning struck. The PC of ${news.struck} was still plugged in, and its power supply is dead</li>` : ''}${news.flat ? '<li class="low">The battery box for the shop is worn out</li>' : ''}${news.puddles ? '<li class="low">There is a puddle on the shelf. A loop has run dry.</li>' : ''}${(news.walls || []).map((id) => `<li>The builders have taken the wall down: ${FITTINGS[id].name.toLowerCase()}</li>`).join('')}${news.collected.map((c) => `<li class="low">${c.name} got tired of waiting and took the PC back${c.cost > 0 ? `: ${money(-c.cost)}` : ''}</li>`).join('')}${news.bill ? `<li>Rent and power: ${money(-news.bill)}</li>` : ''}<li>${many(news.mail, 'new email')} for the morning</li>${news.delivered ? `<li>${many(news.delivered, 'part')} delivered, by the window</li>` : ''}${late.map((j) => `<li class="low">${owner(j)}: ${dueText(j).replace(/^./, (c) => c.toLowerCase())}</li>`).join('')}</ul>
    <button class="main" id="morning">Open up on day ${state.day}</button></div>`;
  $('night').classList.add('on');
  $('morning').focus({ preventScroll: true });
  $('morning').onclick = async () => {
    $('morning').onclick = null;
    $('fade').classList.add('on');
    await wait(450);
    $('night').classList.remove('on');
    openShop();
    if (state.event) ui.cheers.unshift(DAYS[state.event.id].say); if (state.brews) ui.cheers.unshift('The sky over the roofs is the colour of a bruise. It has not started yet.');
    await wait(80);
    $('fade').classList.remove('on');
    SOUNDS.bell();
  };
}
function openShop() {
  shownMinute = -1;
  scene.setLamps(1);
  scene.setClock(state.relaxed ? 11.5 : state.time / 60);
  scene.setRain(R.raining(state));
  ui.view = 'room'; ui.sat = false;
  scene.setGuest(null, true); visit();
  scene.setView('room', true);
  render();
  if (mouse) scene.lock();
}

// ---------- Title, pause and settings ----------
function toTitle() {
  ui = fresh(); if (state?.free) load();
  scene.unlock(); scene.setGuest(null, true);
  scene.setLamps(0.1); scene.setRain(false); scene.setClock(20.2);
  scene.setView('title', true);
  render();
}
// The title screen reads the shop from the disk again, so what could not be saved would be lost there.
function leave() { if (store()) toTitle(); else if (inShop()) toast(NOT_SAVED); }
async function newShop() {
  const how = await dialog(`<h2>New shop</h2>${state ? `<p class="bad">This replaces your shop on day ${state.day}.</p>` : ''}<p><b>Normal:</b> the shop is open from 9:00 to 18:00, about twelve minutes. Rush jobs pay extra.</p><p><b>Relaxed:</b> no clock. You go home when you feel like it.</p>`, [['normal', 'Normal'], ['relaxed', 'Relaxed'], ...(state ? [['file', 'Save the old one to a file first']] : []), ['', 'Back']]);
  if (!how) return;
  if (how === 'file') { saveFile(); return newShop(); }
  const first = await dialog('<h2>Have you done this before?</h2><p>With the guide, a small card says what to do whenever something comes up for the first time. You can skip any of it, and turn it off in Settings.</p>', [['yes', 'Show me how'], ['no', 'I know my way'], ['', 'Back']]); if (!first) return newShop();
  claim();
  state = R.newGame(Math.random, how === 'relaxed'); state.coach = { on: first === 'yes', seen: [] };
  saved = state;
  scene.setView('door', true); // start by the door
  openShop();
  dialog(`<p>The shop is yours now. The kettle works. The rest you will have to find out.</p><p>There are guides on the computer, for when you are stuck. I never was much good at explaining.</p><p class="sign">R.</p>
    <table class="controls">${KEYS.slice(0, 5).map(([key, does]) => `<tr><td>${key}</td><td>${does}</td></tr>`).join('')}</table>`, [['ok', 'Go in']], 'letter');
}
// ---------- Shop files ----------
function freeBuild() {
  if (!freeOpen()) return toast(FREE_LATER);
  claim();
  let raw = null; let next = null;
  try { raw = localStorage.getItem(FREE); const kept = JSON.parse(raw); next = kept?.free ? R.upgradeSave(kept) : null; } catch { /* damaged: set aside below */ }
  const lost = !!raw && !next && write(`${FREE}-damaged`, raw);
  state = next || R.newFree();
  scene.setView('door', true); openShop(); toBench(state.bench); go('bench');
  if (lost) dialog('<h2>Your free build could not be opened</h2><p>The save is damaged. A copy has been kept in this browser, and this is a new workshop.</p>');
}
async function takePhoto() {
  const j = job(); ui.held = null; ui.focus = null;
  scene.setPc(j.pc, [], j.pc.on ? 'ok' : ''); const picture = scene.picture(); SOUNDS.click(); render();
  const pick = await dialog(`<img src="${picture}" alt="Your PC on the bench"><p class="soft">${j.pc.on ? 'Turn the view by dragging, then take another if you like.' : 'Tip: the lights only show when the PC is on.'}</p>`, [['save', 'Save the picture'], ['', 'Back']], 'photo');
  if (pick === 'save') { const a = document.createElement('a'); a.href = picture; a.download = `First Boot, ${j.name || 'my PC'}.jpg`; a.click(); toast('Your picture is on its way to your downloads.'); }
}
function saveFile() {
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([R.toFile(state)], { type: 'application/json' }));
  a.download = state.free ? 'First Boot, free build.json' : `First Boot, day ${state.day}.json`; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  toast('Your shop is on its way to your downloads.');
}
async function openFile(file) {
  const next = R.fromFile(await file.text().catch(() => ''));
  if (!next) return dialog('<h2>That file will not open</h2><p>It is not a First Boot shop, or it has been damaged or changed. Your own shop has not been touched.</p>');
  if (next.free && !freeOpen()) return dialog(`<h2>Not yet</h2><p>That file holds a free build. ${FREE_LATER}</p>`);
  const old = next.free ? read(FREE) : state;
  const sure = await dialog(next.free ? `<h2>Open this free build?</h2><p>${many(next.jobs.length + next.display.length, 'PC')}. Your shop stays as it is.</p>${old ? '<p class="bad">It replaces the free build you have now.</p>' : ''}` : `<h2>Open this shop?</h2><p>Day ${next.day}, ${money(next.cash)}, level ${R.levelOf(next)}.</p>${state ? `<p class="bad">It replaces your shop on day ${state.day}.</p>` : ''}`, [['yes', 'Open it'], ...(state && !next.free ? [['file', 'Save mine to a file first']] : []), ['', 'Back']]);
  if (sure === 'file') { saveFile(); return openFile(file); }
  if (!sure) return;
  claim(); const before = state; saved = state = next;
  try { scene.setView('door', true); openShop(); } catch { state = before; if (before && !next.free) write(SAVE, before); toTitle(); dialog('<h2>That file will not open</h2><p>Your own shop has not been touched.</p>'); }
}
$('file').addEventListener('change', (e) => { const [file] = e.target.files; e.target.value = ''; if (file) openFile(file); });

function goOn() {
  load(); if (!state) return toTitle();
  claim();
  const old = saved?.v === 1;
  saved = state;
  scene.setView('door', true);
  openShop();
  if (old) dialog('<h2>The shop has been refitted</h2><p>Your cash, level, tools and stock came with you. The PCs you were working on went back to their owners.</p>');
}
// How things stand, for whoever stops to look. The paper, the Academy and the bank tell the rest.
function standing() {
  const avg = state.ratings.length ? (state.ratings.reduce((a, b) => a + b, 0) / state.ratings.length).toFixed(1) : '';
  return `<p class="soft">Day <b>${state.day}</b>, level <b>${R.levelOf(state)}</b>, popularity <b>${R.popularity(state)}</b>${avg ? `, rating <b>${avg} ★</b>` : ''}.${state.contract ? ` ${CONTRACTS[state.contract.kind].name}: <b>${state.contract.done} of ${state.contract.total}</b>.` : ''}</p>`;
}
const KEYS = [['<kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>', 'Walk'], ['<kbd>Shift</kbd>', 'Walk faster'], ['Mouse', 'Look'], ['<kbd>E</kbd> or click', 'Use, and step away again'], ['<kbd>Esc</kbd>', 'Pause'], ['<kbd>1</kbd> to <kbd>4</kbd>', 'Remove, install, cables, clean'], ['<kbd>R</kbd>', 'Turn the PC round'], ['Arrows, <kbd>Enter</kbd>', 'Choose and use without a mouse']];
const TEXT = [[1, 'Normal'], [1.15, 'Large'], [1.3, 'Extra large']];
function applyText() { document.documentElement?.style.setProperty('--zoom', prefs.text); }
function settings() {
  const slide = (act, name, min, max, step) => `<label class="tick">${name} <input type="range" data-act="${act}" min="${min}" max="${max}" step="${step}" value="${prefs[act]}"></label>`; const tick = (act, name, on, off = '') => `<label class="tick"><input type="checkbox" data-act="${act}" ${on ? 'checked' : ''} ${off}> ${name}</label>`;
  return dialog(`<h2>Settings</h2><div class="sides"><div>${tick('sound', 'Sound', prefs.sound)}${slide('volume', 'Sound volume', 0, 1, 0.05)}${tick('music', 'Music', prefs.music)}${slide('tunes', 'Music volume', 0, 1, 0.05)}${slide('mouse', 'Mouse speed', 0.3, 2.5, 0.1)}</div>
    <div>${tick('high', 'High quality graphics', prefs.high && !saving.on, saving.on ? 'disabled' : '')}${tick('compat', '<span>Compatibility mode<small>For slow devices. The game starts again.</small></span>', saving.on)}${tick('full', 'Full screen', document.fullscreenElement)}<label class="tick">Text size <select data-act="text">${TEXT.map(([n, name]) => `<option value="${n}" ${prefs.text === n ? 'selected' : ''}>${name}</option>`).join('')}</select></label>
    ${state && !state.free ? tick('coach', 'Guide for the first time', !!state.coach?.on) : ''}<div class="tick">Your hands <div class="swatches">${SKINS.map((c, i) => `<button data-act="skin" data-id="${i}" aria-pressed="${prefs.skin === i}" aria-label="Skin tone ${i + 1} of ${SKINS.length}" style="--c:#${c.toString(16)}"></button>`).join('')}</div></div></div></div>
    <h3>Keys</h3><dl class="keylist">${KEYS.map(([key, does]) => `<div><dt>${key}</dt><dd>${does}</dd></div>`).join('')}</dl>`, [['ok', 'Done']], 'prefs');
}
async function pause() {
  if (!inShop() || $('dialog').open) return;
  if (!mine()) return movedAway();
  const pick = await dialog(`<h2>Paused</h2><p class="soft">${state.relaxed ? '' : 'The clock has stopped. '}${store() ? 'Your shop is saved.</p>' : `</p><p class="bad">${NOT_SAVED}</p>`}${state.free ? '' : standing()}`, [['', 'Carry on'], ...(state.free ? [] : [['won', 'Achievements']]), ['set', 'Settings'], ['file', 'Save to a file'], ['quit', 'Quit to title']], 'stack');
  if (pick === 'won') await dialog(`<h2>Achievements</h2>${achievements({ state, money })}`, [['ok', 'Close']], 'awards');
  if (pick === 'set') { await settings(); render(); }
  if (pick === 'file') saveFile();
  if (pick === 'quit') leave(); else if (pick) pause();
}
function applySound() { sound.apply(); write(PREFS, prefs); }
function applyHands() { const f = FITTINGS[state?.fit.sleeves || 'rolled']; scene.setHands({ skin: SKINS[prefs.skin] ?? SKINS[2], sleeve: f.tone, short: !!f.short }); }
function applyPrefs() { applyHands(); scene.setQuality(prefs.high); scene.setMouseSpeed(prefs.mouse); sound.apply(); write(PREFS, prefs); }

// ---------- Doing things ----------
function go(view) {
  ui.view = view; ui.cl.open = false;
  if (view === 'computer' && !ui.sat) { ui.sat = true; openApp(ui, state.free ? 'plan' : 'mail'); } // the first time each day it starts with the mail
  scene.setView(view === 'computer' ? 'desk' : view);
  if (view !== 'room') scene.unlock(); else if (mouse) scene.lock();
  showTip(null);
  render();
}
// The PC on the bench is off, or not what it was a moment ago.
function quiet() { Object.assign(ui, { light: '', screen: '', trial: null, cl: freshClient() }); }
const adverts = () => [0, 1, 2].map((n) => (state.bench + n * 2) % ADVERTS.length);
function toBench(id) { R.setBench(state, id); quiet(); Object.assign(ui, { mode: state.free && !job()?.pc.panel.on ? 'install' : 'remove', dept: '', held: null, focus: null }); }

async function power() {
  const { pc } = job();
  if (pc.on) { SOUNDS.click(); pc.on = false; quiet(); render(); return; }
  if (R.powerOut(state)) { SOUNDS.click(); return toast('Click. Nothing. There is no electricity.'); }
  let result = R.start(pc); const seen = R.signal(pc); // the result is held back until the lights have run
  const { open } = ui.cl; quiet();
  Object.assign(ui, { busy: 'boot', held: null }); ui.cl.open = open;
  const shows = async (what, ms) => { ui.cl.shows = what; render(); await wait(ms); };
  SOUNDS.click();
  let alive = result.light !== 'none';
  if (alive) {
    const stages = ['cpu', 'dram', 'vga', 'boot'];
    for (const stage of stages) {
      ui.light = stage; if (stage === 'boot') ui.cl.shows = seen ? 'post' : 'nosignal'; render();
      await wait(stage === 'boot' ? 700 : 330);
      if (result.light === stage || result.light === 'all') { alive = false; break; }
      SOUNDS.beep(stages.indexOf(stage));
    }
  } else { render(); await wait(700); }
  if (alive) { ui.light = 'ok'; if (seen && pc.wires.keys) { await shows('logo', 900); if (!result.ok) await shows('desk', 900); } else await shows(seen ? 'nokeys' : 'nosignal', 900); } // some only die once they are up
  const forgot = pc.tune && !result.ok ? '<br>It has forgotten its tuning.' : '';
  result = R.pressPower(pc); // one warm minute can change the answer
  Object.assign(ui, { busy: '', light: result.light, screen: result.text + forgot + (!result.ok && R.owns(state, 'ear') ? `<br>${wrongText(R.faultCount(pc))}` : '') });
  ui.cl.shows = result.ok ? R.picture(pc) : !seen ? (result.light === 'none' ? 'dark' : 'nosignal') : result.light === 'boot' ? 'nodisk' : ['cpu', 'dram', 'vga', 'all'].includes(result.light) ? 'nosignal' : 'dark';
  if (ui.cl.shows === 'desk' && pc.virus) ui.cl.ads = adverts();
  if (ui.cl.shows === 'dark') ui.cl.open = false;
  SOUNDS[result.ok ? (seen ? 'good' : 'click') : /gurgl/.test(result.text) ? 'gurgle' : 'bad']();
  if (!result.ok && !state.notes.includes(`fault:${result.light}`)) state.notes.push(`fault:${result.light}`);
  render();
}
// The mat in the open pop-up is drawn again, and the button that was used keeps the focus.
function drawGear(html) { const key = document.activeElement?.dataset?.key; $('mat').innerHTML = html; ($('mat').querySelector(`[data-key="${key}"]:not(:disabled)`) || $('mat').querySelector('button:not(:disabled)'))?.focus(); }
const closeUp = () => G.closerHtml(ui.gear.item, ui.gear.side, scene.closeup(ui.gear.item.id, ui.gear.side));
const appSeconds = () => (R.owns(state, 'prep') ? 1 : 2);
async function scan() {
  const { pc } = job(); const { cl } = ui;
  Object.assign(cl, { app: 'sieve', stage: 'run', note: '', picks: [] }); ui.busy = 'scan'; render();
  await wait(appSeconds() * 1000);
  ui.busy = ''; const files = R.scanFiles(pc);
  Object.assign(cl, files.length ? { stage: 'found' } : { stage: 'done', note: 'Nothing odd in here. This PC is clean.' });
  SOUNDS[files.length ? 'page' : 'good'](); store(); render();
}
function sweep() {
  const { cl } = ui; const { gone, lost, left } = R.cleanUp(job(), cl.picks);
  const oops = lost.length ? ` ${lost.join(' and ')} went too. That was not junk.` : '';
  cl.picks = [];
  if (!left && !prefs.sieved) { prefs.sieved = true; write(PREFS, prefs); } // they know now what junk looks like
  if (left) cl.note = `Removed ${gone}.${oops} Something is still busy in here.`; else Object.assign(cl, { stage: 'done', ads: [], note: `Removed ${gone}. This PC is clean.${oops}` });
  SOUNDS[lost.length ? 'bad' : left ? 'cable' : 'good'](); render();
}
// A tuned PC that gives up goes dark, and says why in the only way it can.
function cutOut(text) { quiet(); ui.screen = text; SOUNDS.bad(); }
async function restore() {
  const j = job(); const { cl } = ui;
  Object.assign(cl, { stage: 'run' }); ui.busy = 'restore'; render();
  await wait(appSeconds() * 1000);
  ui.busy = ''; R.restore(state, j); cl.stage = 'done'; SOUNDS.good(); render();
}
// The flight is drawn once and copied to the small screen and the large one.
async function mark() {
  const { pc } = job(); const { cl } = ui; const score = R.benchmark(pc);
  Object.assign(cl, { app: 'mark', stage: 'run', skip: false }); ui.busy = 'mark'; render();
  let film = null; try { film = createFrameMark(framesOf(score)); } catch { /* no second 3D view on this device: go straight to the score */ }
  const start = performance.now(); const length = appSeconds() * ((pc.tune || 0) > R.limitOf(pc) ? 1.3 : 2.5);
  // Whatever goes wrong with the picture, the score still comes. Without it, not one button would work again.
  try { for (let t = 0; film && t < length && !cl.skip; t = (performance.now() - start) / 1000) {
    if (film.draw(t)) for (const c of document.querySelectorAll('canvas.fm')) { const g = c.getContext('2d'); g.drawImage(film.canvas, 0, 0, c.width, c.height); g.font = '700 22px system-ui, sans-serif'; g.fillStyle = '#fff'; g.fillText(`${Math.max(1, Math.round(framesOf(score) * (0.93 + Math.random() * 0.14)))} fps`, 16, 32); }
    await new Promise((done) => { setTimeout(done, 100); requestAnimationFrame(done); }); // a hidden window draws no frames, but still finishes
  } film?.dispose(); } catch { /* the graphics card has let go of it */ }
  ui.busy = '';
  if (R.measure(pc)) { cl.stage = 'done'; SOUNDS.good(); } else cutOut('Halfway through the city, the picture freezes. Then everything switches off.');
  render();
}

async function finish() {
  const j = job(); let charge = 'all';
  if (j.nothing) { charge = await dialog(`<h2>What do you ask for it?</h2><p>Nothing in it was broken. ${j.name} does not know that yet.</p>`, [...G.chargeButtons(money, j.pay, R.round5), ['', 'Not yet']]); if (!charge) return; }
  const pair = R.beforeAndAfter(j); const d = R.finish(state, j, charge);
  if (!d) return; const pictures = pair ? twoPictures(pair) : '';
  toBench(state.bench);
  if (!state.jobs.length) go('room'); else render();
  if (d.waiting && pictures) { SOUNDS.good(); dialog(`<h2>Before and after</h2>${pictures}<p>You ring ${d.name}, who is on the way to collect it.</p>`, [['ok', 'Next']], 'pair'); } else if (d.waiting) { SOUNDS.good(); toast(`You ring ${d.name}, who is on the way to collect it.`); } else showResult(d, '', pictures && 'pair', pictures);
}
// How it came in, and how it leaves. The pictures are taken once the pop-up is open, one after the other, because each holds the game up for a moment.
const twoPictures = (pair) => { pair.forEach((pc, i) => setTimeout(() => { const at = document.querySelector(`.twice [data-shot="${i}"]`); if (at) at.src = scene.photoPc(pc, pc, true); }, 80 + i * 120)); return `<div class="twice">${pair.map((_, i) => `<figure><img src="${EMPTY}" data-shot="${i}" alt="${i ? 'The PC as it leaves, clean' : 'The PC as it came in, full of dust'}"><figcaption>${i ? 'As it leaves' : 'As it came in'}</figcaption></figure>`).join('')}</div>`; };
function showResult(d, words = '', look = '', pictures = '') {
  SOUNDS.cash();
  if (d.type === 'contract') return dialog(`${d.words ? `<p class="speech">“${d.words}”</p>` : ''}<h2>${d.bonus ? 'The project is finished' : `${d.done} of ${d.total} done`}</h2><p>${d.name} pays ${money(d.pay)}${d.bonus ? `, plus ${money(d.bonus)} for the whole project` : ''}.</p><p>You earned ${d.xp} experience.</p>${levelText(d)}`, [['ok', 'Next']], look);
  const paid = [`${d.name === 'R.' ? 'He pays' : 'Paid'} ${money(d.pay)}`, d.refund && `${money(d.refund)} for the faulty parts`, d.extra && `${money(d.extra)} for the rush`, d.praise && `${money(d.praise)} because it looks ${d.style >= 90 ? 'incredible' : 'great'}`, d.neat && `${money(d.neat)} for the neat cables`, d.glass && `${money(d.glass)} for the bends`, d.bonus && `a ${money(d.bonus)} bonus for all five`, d.tip && `a tip of ${money(d.tip)}`].filter(Boolean).join(', plus ');
  return dialog(`${words ? `<p class="speech">“${words}”</p>` : ''}${d.type === 'flip' ? `<h2>Sold for ${money(d.pay)}</h2><p>That is ${d.profit < 0 ? `${money(-d.profit)} less` : `${money(d.profit)} more`} than you paid, before parts.</p>`
    : `<h2>${d.stars === 5 ? `${d.name} is delighted` : d.stars === 4 ? `${d.name} says thanks` : `${d.name} is not impressed`}</h2><p class="stars" aria-label="${d.stars} out of 5 stars">${starsText(d.stars)}</p>${pictures}<p>${paid}.${d.missed ? ' The rush was missed.' : ''}${d.lost ? ` ${d.lost === 1 ? 'One of their files is' : 'Some of their files are'} missing.` : ''}${d.late ? ` It was ${many(d.late, 'day')} late.` : ''}</p>`}
    <p>You earned ${d.xp} experience.</p>${R.nextLevelXp(state) ? `<progress class="wide" max="${R.nextLevelXp(state)}" value="${state.xp}" aria-label="${state.xp} of ${R.nextLevelXp(state)} experience"></progress>` : ''}${levelText(d)}`, [['ok', 'Next']], look);
}
function levelText({ level }) {
  if (!level) return '';
  const unlocked = [...Object.values(PARTS), ...Object.values(TREE), ...Object.values(FITTINGS)].filter((p) => p.level === level).map((p) => p.name);
  return `<h3>Level ${level}</h3><p>${unlocked.length ? `Now available: ${unlocked.join(', ')}.` : 'Harder jobs are on their way.'}</p><p>You have ${many(R.skillPoints(state), 'skill point')} to spend at the computer.</p>`;
}

// A card for a sandwich goes in from the back, and everything else from the front.
function otherSide() { const { pc } = job(); if (!ui.busy && ui.held && ui.held !== 'panel' && R.twoSided(pc) && !targets().some((t) => t.kind !== 'screw')) toast('There is no room for it on this side.'); }
const ACTIONS = {
  skin(id) { prefs.skin = Number(id); for (const b of document.querySelectorAll('[data-act=skin]')) b.setAttribute('aria-pressed', b.dataset.id === id); applyHands(); write(PREFS, prefs); },
  pause, away: () => go('room'),
  'go-on': goOn, 'new-shop': newShop, 'free-build': freeBuild, photo: takePhoto,
  take(id) { const { pc } = job(); const why = R.whyNowhere(pc, id); if (why) return toast(why); ui.dept = PARTS[id].type; ui.held = ui.held?.id === id ? null : { id, broken: false, used: false }; ui.focus = null; otherSide(); render(); },
  'new-pc'() { const why = R.addFree(state); if (why) return toast(why); SOUNDS.part(); toBench(state.bench); render(); },
  surprise() { const j = job(); const pc = R.surprisePc(); if (Object.keys(j.pc.parts).length) R.addFree(state, pc); else j.pc = pc; SOUNDS.slot(); toBench(state.bench); render(); },
  async scrap() { const j = job(); if (Object.keys(j.pc.parts).length && !await dialog(`<h2>Take ${R.nameOf(j)} apart?</h2><p>Every part goes back in the drawer. This cannot be undone.</p>`, [['yes', 'Take it apart'], ['', 'Keep it']])) return; R.scrapFree(state, j); SOUNDS.part(); toBench(state.bench); render(); },
  quit: () => window.close(),
  settings, 'open-file': () => $('file').click(),
  app(id) { openApp(ui, id); render(); }, task(id) { toggleApp(ui, id); render(); }, 'all-away': () => { putAllAway(ui); render(); },
  'win-close': (id) => { closeApp(ui, id); render(); }, 'win-max': (id) => { stretchApp(ui, id); render(); }, 'win-min': (id) => { ui.win.find((w) => w.app === id).min = true; render(); },
  folder(id) { ui.folder = id; ui.mailAt = null; render(); },
  mail(id) { ui.mailAt = Number(id) || null; const m = [...state.inbox, ...state.mails].find((x) => x.id === ui.mailAt); if (m) m.read = true; render(); },
  bin(id) { state.mails = state.mails.filter((m) => m.id !== Number(id)); ui.mailAt = null; render(); },
  site(id) { browse(ui, id); render(); }, back() { goBack(ui); render(); },
  product(id) { ui.past.push({ site: 'parts', at: ui.shop.at, page: ui.shop.page }); Object.assign(ui.shop, { at: id, page: '' }); render(); }, basket() { ui.past.push({ site: 'parts', at: ui.shop.at, page: ui.shop.page }); Object.assign(ui.shop, { at: '', page: 'basket' }); render(); },
  node(id) { ui.node = id; render(); }, planat(id) { ui.planAt = id; render(); }, shelfat(id) { ui.shelfAt = ui.shelfAt === id ? '' : id; render(); }, kind(id) { ui.kind = id; render(); }, guide(id) { ui.guide.at = id; SOUNDS.page(); render(); },
  tune() { prefs.music = !(prefs.music && prefs.sound); if (prefs.music) prefs.sound = true; applySound(); render(); }, station(by) { prefs.station = (prefs.station + Number(by) + sound.stations.length) % sound.stations.length; prefs.music = prefs.sound = true; applySound(); render(); },
  sit() { ui.cl.open = true; render(); }, leave() { ui.cl.open = false; render(); },
  run(id) { Object.assign(ui.cl, { app: id, stage: id === 'sieve' && job().pc.found ? 'found' : 'idle', note: '' }); render(); },
  ad(i) { ui.cl.ads.splice(i, 1); render(); }, bait() { if (ui.cl.ads.length < 7) ui.cl.ads.push(Math.floor(Math.random() * ADVERTS.length)); SOUNDS.bad(); render(); },
  link(id) { R.flipLink(job().pc, id); ui.cl.stage = 'idle'; SOUNDS.click(); render(); }, notes() { SOUNDS.notes(R.linkOf(job().pc, 'sound')); ui.cl.stage = 'rung'; render(); },
  snoop: () => toast('Best not. It is not your folder.'),
  sweep, tips() { ui.cl.tips = !(ui.cl.tips ?? !prefs.sieved); SOUNDS.tap(); render(); }, skip() { ui.cl.skip = true; }, restore, keymat, listen: (id) => listen(PARTS[id].kb),
  kbtab(id) { ui.mat.tab = id; drawMat(); },
  kbpick(id) { const { mat } = ui; const { kb, tab } = mat; mat.kb = tab === 'mods' ? { ...kb, mods: kb.mods.includes(id) ? kb.mods.filter((m) => m !== id) : [...kb.mods, id] } : KB.choose(kb, tab, id); mat.note = ''; drawMat(); if (tab !== 'colour') { strike(mat.kb, 'KeyA'); setTimeout(() => ui.mat && strike(ui.mat.kb, 'KeyA', true), 90); } },
  kbbuild() {
    const why = R.buildKeyboard(state, ui.mat.kb); if (why) { ui.mat.note = why; return drawMat(); }
    if (state.free) { const item = state.items.pop(); job().pc.parts.keyboard = { ...item, screws: [] }; } SOUNDS.good(); listen(ui.mat.kb); ui.mat.note = state.free ? 'It is on the bench.' : 'Built. It is in your stock.'; store(); drawMat();
  },
  kbmine() { const { kb } = ui.mat; const why = R.buildKeyboard(state, kb); if (why) { ui.mat.note = why; return drawMat(); } state.items.pop(); state.desk = { ...kb }; SOUNDS.good(); listen(kb); ui.mat.note = 'It is on your desk. Type something at the computer.'; store(); drawMat(); },
  gun() { ui.bend.gun = !ui.bend.gun; if (ui.bend.gun) SOUNDS.dust(); drawBend(); },
  letgo() { const score = B.letGo(ui.bend); SOUNDS[score === null ? 'bad' : score >= 75 ? 'good' : 'cable'](); drawBend(); },
  bendsame() { B.repeat(ui.bend); SOUNDS.good(); drawBend(); }, bendbuy() { B.readyMade(ui.bend); SOUNDS.cable(); drawBend(); },
  bendnew() { ui.bend = B.newTube(ui.bend.corners, ui.bend.best); SOUNDS.cable(); drawBend(); }, bendok() { $('dialog').close('fit'); },
  faster(by) { const { pc } = job(); if (!R.setTune(pc, (pc.tune || 0) + Number(by))) cutOut('Too much. Everything switches off, and it has forgotten its tuning.'); else SOUNDS.tap(); render(); },
  // The clock stops while the part is on the mat, like it does for any other pop-up.
  async solder(id) {
    if (R.powerOut(state)) return toast('The iron is stone cold. So is the kettle.');
    ui.held = null; ui.mat = state.items[id]; render(); await dialog(`<div id="mat">${solderHtml(ui.mat)}</div>`, [['ok', 'Put it down']], 'solder'); render();
  },
  cap(i) {
    const bad = R.solder(state, ui.mat, Number(i)); const broke = bad === null; const done = !R.isBurnt(ui.mat); SOUNDS[done ? 'good' : bad ? 'dust' : 'bad']();
    $('mat').innerHTML = solderHtml(ui.mat, bad ? '' : broke ? `That would take you past your ${money(-R.OVERDRAFT)} overdraft.` : `There was nothing wrong with that one. ${money(R.CAP_PRICE)} for the new one.`);
    ($('mat').querySelector('button:not(:disabled)') || $('dialog').querySelector('form button')).focus();
  },
  rig(id) {
    if (R.powerOut(state)) return toast('The rig needs electricity.');
    const item = state.items[id]; const why = R.startRescue(state, item); if (why) return toast(why);
    if (ui.held === item) ui.held = null; SOUNDS.slot(); toast(`The rig starts to read. ${R.rigDone(state, item)}`); render();
  },
  // From the open side to the back, and round to the open side again. A sandwich has another open side in between.
  turn() {
    const { pc } = job(); if (!pc.parts.case) return; ui.focus = null; SOUNDS.part();
    if (ui.mode === 'back') { ui.mode = ui.front || 'remove'; ui.held = null; pc.turned = false; } else if (R.twoSided(pc) && !pc.turned) pc.turned = true; else { ui.front = ui.mode; ui.mode = 'back'; ui.held = null; }
    render();
  },
  dock() { const { pc } = job(); R.plugAll(pc, !mouse); ui.held = ui.trial = null; if (pc.on) ui.screen = ''; SOUNDS.plug(); render(); },
  mode(id) { if (ui.mode === 'back') job().pc.turned = false; ui.mode = id; ui.held = null; ui.focus = null; render(); },
  hold(id) {
    if (id.startsWith('coolant-')) { const coolant = id.slice(8); ui.held = ui.held?.coolant === coolant ? null : { coolant }; ui.focus = null; return render(); }
    const item = id === 'panel' || id === 'paste' ? id : state.items[id];
    const { pc } = job();
    if (item.id && inRig(item)) return toast(`${inRig(item)}.`);
    if (R.isElses(item, job())) return toast(`That belongs to ${whose(item)}.`);
    if (item.id) { const why = R.whyNowhere(pc, item.id); if (why) return toast(why); }
    ui.held = ui.held === item ? null : item; ui.focus = null;
    otherSide(); render();
  },
  coachskip() { const { coach: s } = ui; const { seen } = state.coach; if (s) for (const x of [s.kind, s.job && problemOf(s.job)]) if (x && !seen.includes(x)) seen.push(x); render(); }, coachoff() { state.coach.on = false; toast('The guide is off. You can turn it on again in Settings.'); render(); },
  coachauto() { delete prefs.card; write(PREFS, prefs); showCoach(); },
  pressturn() { onPress('turn'); }, pressdrop() { endPress(false); },
  bench: (id) => { toBench(Number(id)); render(); },
  colour(name) { job().pc.glow.color = name; SOUNDS.cable(); render(); },
  sync() { const { glow } = job().pc; if (glow.fault === 'odd') { glow.fault = ''; SOUNDS.good(); } else SOUNDS.cable(); render(); },
  count() { const { glow } = job().pc; if (glow.fault === 'half') { glow.fault = ''; SOUNDS.good(); } else SOUNDS.cable(); render(); },
  airtest() { const why = R.airTest(state, job().pc); if (why) { SOUNDS.bad(); toast(why); } else { SOUNDS.good(); toast('The needle does not move. Not a drop will get out of there.'); } render(); },
  rock() { const { pc } = job(); R.rock(pc); SOUNDS.gurgle(); render(); },
  power, scan, mark, finish,
  spotat: (id) => { fillSpot(Number(id)); }, signedit: () => { editSign(); },
  spotput(id) { if (R.setSpot(state, spotNow, choices[id] || null)) SOUNDS.slot(); if (ui.held && !state.items.includes(ui.held)) ui.held = null; $('dialog').close('put'); },
  board(id) { ui.sign.board = id; drawSignBox(); }, ink(id) { ui.sign.ink = id; drawSignBox(); }, letters(id) { ui.sign.letters = id; drawSignBox(); }, signlit() { ui.sign.lit = !ui.sign.lit; drawSignBox(); },
  async refuse() {
    const j = job(); const n = R.instead(state, j); const other = n < 0 ? null : state.display[n]; const owed = R.missingParts(j);
    const say = await dialog(`<h2>Tell ${j.name} that it cannot be done?</h2><p>If that is true, they will want to know why, and pay for your time. If it is not, they will hear that from somebody else.</p>${owed ? `<p class="bad">Parts are missing from the PC. You will be charged ${money(owed)} for them.</p>` : ''}`, [['', 'Not yet'], ['no', 'It cannot be done'], ...(j.cannot && other ? [['sell', `It cannot, but ${other.subject} in the window can, for ${money(R.resale(state, other.pc))}`]] : [])]);
    if (!say) return; const d = R.refuse(state, j, say === 'sell'); toBench(state.bench); if (!state.jobs.length) go('room'); else render();
    if (d) showResult(d, '', ''); else { SOUNDS.bad(); toast(`${j.name} takes the PC to somebody who can. It was possible after all.`); }
  },
  trydesk() { if (R.powerOut(state)) return toast('Nothing on the desk does anything. There is no electricity.'); ui.trial = R.tryDesk(job().pc); SOUNDS[job().pc.tried ? 'good' : 'bad'](); render(); },
  mains() { const { pc } = job(); const text = R.pullMains(pc); if (!pc.on) quiet(); ui.screen = pc.on ? '' : text; SOUNDS[pc.on ? 'good' : 'bad'](); toast(text); render(); },
  async boardpage() { const { pc } = job(); SOUNDS.beep(0); await dialog(`<div id="mat">${G.boardHtml(pc)}</div>`, [['ok', 'Leave the settings']], 'settings-page'); quiet(); render(); },
  boardset(id) { const [key, v] = id.split(':'); const { pc } = job(); R.setBoard(pc, key, v === 'true' ? true : v === 'false' ? false : Number(v)); SOUNDS.tap(); drawGear(G.boardHtml(pc)); },
  async closer(n) { ui.gear = { item: state.items[n], side: 0 }; await dialog(`<div id="mat">${closeUp()}</div>`, [['ok', 'Put it down']], 'solder'); render(); },
  closerturn(by) { ui.gear.side = (ui.gear.side + Number(by) + 4) % 4; SOUNDS.tap(); drawGear(closeUp()); },
  tape() { R.tape(ui.gear.item); SOUNDS.cable(); drawGear(closeUp()); },
  async copier() { if (R.powerOut(state)) return toast('The copier needs electricity.'); ui.held = null; ui.gear = { left: null, right: null, note: '', drives: state.items.filter((i) => PARTS[i.id].type === 'ssd' && !R.isElses(i, job()) && !inRig(i)) }; await dialog(`<div id="mat">${G.copierHtml(ui.gear.drives, ui.gear)}</div>`, [['ok', 'Close the lid']], 'solder'); render(); },
  copyleft(i) { Object.assign(ui.gear, { left: ui.gear.left === Number(i) ? null : Number(i), note: '' }); SOUNDS.slot(); drawGear(G.copierHtml(ui.gear.drives, ui.gear)); }, copyright(i) { Object.assign(ui.gear, { right: ui.gear.right === Number(i) ? null : Number(i), note: '' }); SOUNDS.slot(); drawGear(G.copierHtml(ui.gear.drives, ui.gear)); },
  copygo() { const { drives, left, right } = ui.gear; const { ok, text } = R.copyDrive(drives[left], drives[right]); Object.assign(ui.gear, { ok, note: text }); SOUNDS[ok ? 'good' : 'bad'](); store(); drawGear(G.copierHtml(drives, ui.gear)); },
  async heatcam() { ui.held = null; ui.gear = { x: 0, y: 0, note: '' }; const { pc } = job(); await dialog(`<div id="mat">${G.heatHtml(pc, ui.gear)}</div>`, [['ok', 'Put it down']], 'solder'); render(); },
  heatat(id) { const [x, y] = id.split(',').map(Number); Object.assign(ui.gear, { x, y, note: '' }); SOUNDS.tap(); drawGear(G.heatHtml(job().pc, ui.gear)); },
  heatpad() { const { pc } = job(); const was = !!pc.hot; const hit = R.padAt(pc, ...G.spotOf(ui.gear.x, ui.gear.y)); ui.gear.note = hit ? 'It cools down while you watch.' : was ? 'The pad does nothing here. You peel it off again.' : 'There is nothing here that needs one.'; SOUNDS[hit ? 'good' : 'cable'](); store(); drawGear(G.heatHtml(pc, ui.gear)); },
  async waker(n) { if (R.powerOut(state)) return toast('The clip needs electricity.'); const item = state.items[n]; item.dot ??= Math.random() < 0.5; ui.held = null; ui.gear = { item, chip: null, turned: false, note: '' }; await dialog(`<div id="mat">${G.wakerHtml(item, ui.gear)}</div>`, [['ok', 'Put it down']], 'solder'); render(); },
  chipat(i) { Object.assign(ui.gear, { chip: Number(i), note: '' }); SOUNDS.tap(); drawGear(G.wakerHtml(ui.gear.item, ui.gear)); }, clipturn() { Object.assign(ui.gear, { turned: !ui.gear.turned, note: '' }); SOUNDS.tap(); drawGear(G.wakerHtml(ui.gear.item, ui.gear)); },
  clipgo() { const { item, chip, turned } = ui.gear; const { ok, text } = R.clipOn(item, chip, !G.redAtDot(item, turned)); ui.gear.note = text; SOUNDS[ok ? 'good' : 'bad'](); store(); drawGear(G.wakerHtml(item, ui.gear)); },
  cap60() { const { pc } = job(); pc.cap = !pc.cap; SOUNDS.click(); render(); },
  async giveup() {
    const j = job(); const flip = j.type === 'flip';
    if (j.contract) { if (await dialog('<h2>Put this one aside?</h2><p>Everything goes back in its box, and it waits in your mail until you want it again. The project still has to be done in time.</p>', [['yes', 'Put it aside'], ['', 'Keep working']])) { R.giveUp(state, j); toBench(state.bench); if (state.jobs.length) render(); else go('room'); } return; }
    const owed = R.missingParts(j); const inside = R.leftInside(j);
    const sure = await dialog(flip ? '<h2>Break it for parts?</h2><p>Every part goes into your stock, working or not.</p>' : `<h2>Send it back unfinished?</h2><p>${j.name} gives you one star${j.deposit ? ` and gets the ${money(j.deposit)} deposit back` : ''}.</p>${owed ? `<p class="bad">Parts are missing from the PC. You will be charged ${money(owed)} for them.</p>` : ''}${inside.length ? `<p class="bad">New parts still in the PC go with it: ${inside.map((p) => PARTS[p.id].name).join(', ')}.</p>` : j.before && !Object.keys(j.before).length ? '<p>The parts you put in go back to your stock.</p>' : ''}`, [['yes', flip ? 'Break it up' : 'Give up'], ['', 'Keep working']]);
    if (!sure) return;
    R.giveUp(state, j); toBench(state.bench);
    if (state.jobs.length) render(); else go('room');
  },
  accept(id) { const why = R.accept(state, Number(id)); if (why) return toast(why); SOUNDS.knock(); toast('Someone knocks, and leaves a PC.'); render(); },
  sign(id) { const why = R.sign(state, Number(id)); if (why) return toast(why); ui.folder = 'jobs'; ui.mailAt = null; SOUNDS.page(); toast('Signed. The PCs are in your mail, one letter for each.'); render(); },
  used(id) { const why = R.buyUsed(state, Number(id)); if (why) return toast(why); SOUNDS.knock(); toast('It is yours now. For better or worse.'); render(); },
  type: (id) => { ui.type = id; Object.assign(ui.shop, { find: '', at: '', page: '' }); render(); },
  add: (id) => { ui.basket.push(id); SOUNDS.cable(); render(); },
  drop: (id) => { ui.basket.splice(ui.basket.indexOf(id), 1); render(); },
  buy(speed) { const why = R.buy(state, ui.basket, speed); if (why) return toast(why); ui.basket = []; SOUNDS[speed === 'fast' ? 'bell' : 'cable'](); toast(speed === 'fast' ? 'A courier leaves a box by the window.' : 'Ordered for tomorrow.'); render(); },
  sell(id) { const item = state.items[id]; if (ui.held === item) ui.held = null; R.sell(state, item); SOUNDS.cable(); render(); },
  fit(id) { const isNew = !R.hasFitting(state, id); const why = R.fitOut(state, id); if (why) return toast(why); SOUNDS[isNew ? 'hammer' : 'click'](); if (isNew && FITTINGS[id].kind === 'gear' && !state.free) toast('Word gets out fast. Somebody has written to you about it.'); if (isNew && FITTINGS[id].kind === 'room') toast('Signed and paid. A hammer is leaning against the back wall, under a cross in chalk.');
    if (isNew && FITTINGS[id].kind === 'decor') { const i = state.front.spots.indexOf(null); if (i >= 0) R.setSpot(state, i, { decor: id }); toast(i >= 0 ? 'It is in the window already.' : 'The shelf in the window is full. Take something away first.'); }
    render(); if (isNew && id === 'front') editSign(true); },
  show() { const j = job(); if (!R.putInWindow(state, j)) return; SOUNDS.good(); toBench(state.bench); toast(showText(state.display.at(-1))); if (state.jobs.length) render(); else go('room'); },
  unshow: (id) => (state.free ? takeBack(Number(id)) : sellShow(Number(id))),
  upgrade(id) { const why = R.upgrade(state, id); if (why) return toast(why); SOUNDS.good(); render(); },
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]');
  if (!b && !ui.busy && ui.cl.shows === 'desk' && e.target.closest('#client .frame') && job() && !R.usable(job().pc)) toast("The pointer doesn't move.");
  if (!b || (ui.busy && !(ui.press && b.dataset.act === 'pause') && !['skip', 'sit', 'leave', 'pressturn', 'pressdrop', 'coachskip', 'coachoff', 'coachauto'].includes(b.dataset.act) && !(ui.busy === 'boot' && MEANWHILE.includes(b.dataset.act)))) return;
  if (b.closest('#computer, #client')) SOUNDS.tap();
  ACTIONS[b.dataset.act](b.dataset.id);
});
// While a PC starts, the next step can be chosen already. Its parts stay out of reach until it is up.
const MEANWHILE = ['mode', 'hold'];
let byMouse = false;
addEventListener('pointerdown', () => { byMouse = true; }, true);
addEventListener('keydown', () => { byMouse = false; }, true);
document.addEventListener('input', (e) => {
  const { act } = e.target.dataset; const on = e.target.checked;
  if (act === 'gunat' && ui.bend) { ui.bend.at = Number(e.target.value); showBend(); }
  if (act === 'angle' && ui.bend) { if (!B.bendTo(ui.bend, Number(e.target.value))) e.target.value = ui.bend.angle; showBend(); }
  if (act === 'effect') { job().pc.glow.effect = e.target.value; if (byMouse) e.target.blur(); render(); } // so E works again after a click
  if (act === 'pump') { const { pc } = job(); pc.pump = e.target.value; pc.score = 0; if (byMouse) e.target.blur(); render(); }
  if (act === 'face') { job().pc.face = e.target.value; if (byMouse) e.target.blur(); render(); }
  if (act === 'find') { Object.assign(ui.shop, { find: e.target.value, at: '', page: '' }); render(); }
  if (act === 'seek') { ui.guide.find = e.target.value; render(); }
  if (act === 'sort') { ui.shop.sort = e.target.value; if (byMouse) e.target.blur(); render(); }
  if (act === 'dept') { ui.dept = e.target.value; ui.held = null; if (byMouse) e.target.blur(); render(); }
  if (act === 'shopname' && ui.sign) { ui.sign.name = cleanSign(e.target.value); drawSignBox(); }
  if (act === 'name') { job().name = cleanName(e.target.value); render(); }
  if (act === 'pick') { const i = Number(e.target.dataset.id); ui.cl.picks = on ? [...ui.cl.picks, i] : ui.cl.picks.filter((x) => x !== i); render(); }
  if (act === 'fits') { ui.fitsOnly = on; render(); } if (act === 'special') { ui.special = on; render(); }
  if (act === 'sound') { prefs.sound = on; applySound(); }
  if (act === 'music') { prefs.music = on; applySound(); }
  if (act === 'volume' || act === 'tunes') { prefs[act] = Number(e.target.value); applySound(); }
  if (act === 'text') { prefs.text = Number(e.target.value); applyText(); write(PREFS, prefs); render(); }
  if (act === 'coach' && state) { state.coach = { seen: [], ...state.coach, on }; if (inShop()) render(); else store(); }
  if (act === 'high') { prefs.high = on; applyPrefs(); }
  if (act === 'compat') {
    if (inShop() && !store()) { e.target.checked = !on; return; } // starting again would lose the shop
    prefs.compat = on; write(PREFS, prefs); location.reload();
  }
  if (act === 'mouse') { prefs.mouse = Number(e.target.value); scene.setMouseSpeed(prefs.mouse); write(PREFS, prefs); }
  if (act === 'full') (on ? document.documentElement.requestFullscreen() : document.exitFullscreen()).catch(() => { e.target.checked = !on; });
});
// While something is pressed in, the keys belong to that.
addEventListener('keydown', (e) => { if (ui.press && !$('dialog').open) pressKey(e, false); }); addEventListener('keyup', (e) => { if (ui.press) pressKey(e, true); }); addEventListener('blur', () => onPress('up'));
addEventListener('pointerdown', (e) => { if (ui.press && e.target.closest?.('#pressbutton')) { e.preventDefault(); onPress('down'); } });
// E uses whatever you are looking at, and steps back again from the bench or the computer.
addEventListener('keydown', (e) => {
  if (e.repeat || (ui.busy && !ui.cl.open && !(ui.busy === 'boot' && /^Digit[1-4]$/.test(e.code))) || !inShop() || $('dialog').open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target.closest?.('select, input[type=search], input[type=text]') && e.key !== 'Escape') return; // letters belong to the list or the search there
  if (ui.view === 'bench' && ui.cl.open && (e.code === 'KeyE' || e.key === 'Escape')) return ACTIONS.leave();
  if (e.code === 'KeyE') { if (ui.view === 'room') scene.use(); else go('room'); }
  if (e.key === 'Escape') { if (ui.view === 'room') pause(); else if (ui.view === 'computer' && closeFront(ui)) render(); else go('room'); }
  if (ui.view === 'bench' && !ui.cl.open && e.code === 'KeyR' && job()) ACTIONS.turn();
  if (ui.view === 'bench' && !ui.cl.open && /^Digit[1-4]$/.test(e.code) && job()) ACTIONS.mode(Object.keys(MODES)[e.code.at(-1) - 1]);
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

handleDrags($('computer'), () => ui);
addEventListener('resize', () => { if (state && ['computer', 'bench'].includes(ui.view)) render(); });

applyPrefs();
{ // Everything that can be seen on a PC, shown to the graphics card while the title is up.
  const sample = R.withParts(R.randomPc(1, Math.random, false), { case: 'crate', board: 'moss', cpu: 'ember5', ram1: 'swift16', cooler: 'tower', gpu: 'pika60', psu: 'brick550' }) || R.randomPc(3, Math.random, false); sample.panel = { on: false, screws: [true, true] }; sample.dust = sample.dust.map(() => true); sample.tidy = false;
  const open = structuredClone(sample); delete open.parts.gpu; delete open.cables.gpu; const card = { id: 'pika60', used: false, broken: false };
  scene.warm([[sample, R.targets(sample, 'clean')], [sample, R.targets(sample, 'remove')], [sample, R.targets(sample, 'cable')], [open, R.targets(open, 'install', card)], [{ ...demo, panel: { on: false, screws: [true, true] } }, []]]);
}
toTitle();
if (lost) dialog('<h2>Your shop could not be opened</h2><p>The save is damaged. A copy has been kept in this browser, and you can start a new shop.</p>');
