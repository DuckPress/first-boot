// The pictures in the guides. Each one sets up the trouble its page is about, and says what to look at. The game photographs it with its own models,
// or shows its own screens, so a picture can never be out of date. Plain data and text, so it can be tested without a screen.
import { PARTS } from './parts.js';
import { fitted, openKit, plugAll as cables } from './jobs.js';
import { emptyPc, plugAll as wires, SLOT_IDS, HALVES } from './rules.js';
import { portsOf } from './ports.js';
import { layoutOf } from './layout.js';
import { makeTeam, printOf, BAYS, HENS } from './special.js';
import { clientHtml, freshClient } from './client.js';
import { boardHtml, copierHtml, heatHtml, wakerHtml } from './gearmat.js';
import { solderHtml } from './solder.js';
import { newTube, tubePicture } from './bending.js';

const BASE = { case: 'harbor', psu: 'brick650', board: 'basalt', cpu: 'volt5', cooler: 'tower', ram1: 'flux16', ram2: 'flux16', ssd: 'dash1000', gpu: 'pika60', fan1: 'breeze' };
const and = (pc, change) => { change(pc); return pc; };
// An open PC with everything in it and everything plugged in. `parts` changes some of it, and null leaves a part out.
function pcWith(parts = {}, base = BASE) {
  const pc = emptyPc(); const all = { ...base, ...parts };
  for (const slot of SLOT_IDS) if (all[slot]) pc.parts[slot] = fitted(all[slot], slot, true);
  if (PARTS[all.case]?.kit) openKit(pc, true, Object.keys(PARTS[all.case].kit).filter((s) => !(s in parts)));
  Object.assign(pc, { paste: true, dust: [], panel: { on: false, screws: [false, false] }, glow: { color: 'Ice white', effect: 'static', fault: '' } }); cables(pc); if (all.case) wires(pc, true);
  return pc;
}
const desk = (parts) => and(pcWith(parts, {}), (pc) => { pc.paste = false; }); // things on a mat, without a PC
const kit = (id, parts = {}) => pcWith({ case: id, ram1: 'flux16s', ssd: 'dash500', ...parts }, {});
const without = (pc, ...ids) => { for (const id of ids) delete pc.cables[id]; return pc; };
const loop = () => pcWith({ gpu: 'lynx70', fan1: null, cooler: 'limpet', rad1: 'weir360', pump: 'otter', tank: 'pickle', fits: 'grip13', tube: 'noodle13', case: 'gust' });
const wet = (pc) => and(pc, (p) => Object.assign(p.coolant, { level: 4, color: 'pink', tested: true, air: 0 }));

// Screens. `look` is something that stands in the tag to look at.
const shop = { fit: { owned: ['tuner', 'rig'] }, items: [{ id: 'dash500', keep: 1, until: 0 }], jobs: [], time: 600 };
const screen = (app, pc, { look = [], cl = {}, goals = {}, type = 'virus' } = {}) => ({ look: [look].flat(), html: `<div class="pcs">${clientHtml({ state: shop, seconds: 0, busy: false, cl: { ...freshClient(), shows: 'desk', app, ...cl }, job: { pc: and(pc, (p) => { p.on = true; }), goals, type, name: 'Theo', before: {}, id: 1 } })}</div>`, wide: true });
const mat = (html, look = []) => ({ look: [look].flat(), html: `<div class="matpic">${html}</div>` });
const print = (id, item = { id }) => ({ part: id, side: 2, label: printOf(item) });
const lights = (light, at, pc = pcWith(), zoom = 0.4) => ({ pc, light, at, zoom });
const JUNK = [['free_coins.exe', 'Downloads', 'today, 03:12'], ['holiday.jpg.exe', 'Email attachments', 'runs all the time'], ['grandad_1974.jpg', 'Pictures', 'yesterday'], ['virus_essay_v3.docx', 'Documents', 'last week']].map(([name, where, opened], i) => ({ name, where, opened, own: i > 1 }));
const card = (slot, id, more = {}) => pcWith({ [slot]: id, ...more });

export const PLATES = {
  // ---------- First week ----------
  firstday: () => ({ pc: and(pcWith(), (p) => { p.panel = { on: true, screws: [true, true] }; }), at: [['screw:panel:0', 'It comes to you like this, with everything shut.']], zoom: 1 }),
  opening: () => ({ pc: pcWith(), at: [['part:cooler', 'This has to come off before the processor.'], ['screw:gpu:0', 'One screw holds the card.'], ['part:psu', 'The power supply has two.']], zoom: 1 }),
  ordering: () => ({ pc: pcWith({ gpu: null }), at: [['part:gpu', 'An empty place. Only what fits here is any use.']], zoom: 0.8 }),
  pressing: () => ({ pc: pcWith({ cooler: 'puck', ram2: null }), at: [['part:ram1', 'This one is in.'], ['part:ram2', 'The next one goes here.']], zoom: 0.4 }),
  plugging: () => ({ pc: pcWith(), back: true, at: [['socket:inlet', 'Power.'], ['socket:gpu-:screen', 'The screen, on the card.'], ['socket:io-:usb', 'The keyboard and the mouse.']], zoom: 0.8 }),
  sendback: () => ({ pc: and(pcWith(), (p) => { p.panel = { on: true, screws: [true, false] }; }), at: [['screw:panel:1', 'One screw is still loose.']], zoom: 1 }),
  // ---------- The five lights ----------
  noclick: () => ({ pc: and(pcWith(), (p) => { delete p.wires.power; }), back: true, at: [['socket:inlet', 'The power lead goes in here.']], zoom: 0.55 }),
  clicks: () => ({ pc: without(card('card1', 'longarm', { gpu: null }), 'pins1'), at: [['cable:pins1', 'The thin wire is missing here.']], zoom: 0.5 }),
  nolight: () => ({ pc: without(pcWith(), 'main'), light: 'none', at: [['cable:main', 'The main power cable goes here.'], ['part:psu', 'It comes from the power supply.']], zoom: 0.85 }),
  flash: () => lights('all', [['light:all', 'All four at once, and then none.'], ['part:board', 'So it is the board itself.']], pcWith(), 0.7),
  asleep: () => mat(wakerHtml({ id: 'basalt', dot: true }, { chip: 2, turned: true, note: '' }), 'data-id="2"'),
  cpu: () => lights('cpu', [['light:cpu', 'The first light.'], ['cable:cpu', 'Its power cable goes in up here.']], without(pcWith(), 'cpu'), 0.62),
  dram: () => lights('dram', [['light:dram', 'The second light.'], ['part:ram1', 'Try each stick on its own.']], pcWith({ cooler: 'puck' }), 0.4),
  vga: () => lights('vga', [['light:vga', 'The third light.'], ['cable:gpu', 'The card wants power of its own.']], without(pcWith(), 'gpu'), 0.62),
  boot: () => lights('boot', [['light:boot', 'The fourth light.'], ['part:ssd', 'The main drive.']], pcWith({ gpu: null, cpu: 'volt5' }), 0.5),
  hotstop: () => ({ pc: without(pcWith(), 'fan'), light: 'heat', at: [['part:cooler', 'Does it turn?'], ['cable:fan', 'Its cable goes in here.']], zoom: 0.55 }),
  cutsout: () => ({ pc: pcWith({ gpu: 'tiger90', psu: 'brick450' }), at: [['part:gpu', 'This eats the most.'], ['part:psu', 'This has to feed all of it.']], zoom: 0.85 }),
  wronghole: () => ({ pc: pcWith(), back: true, at: [['socket:gpu-:screen', 'With a card in it, the screen goes here.'], ['socket:io-:screen', 'Not here. This one stays dark.']], zoom: 0.45 }),
  nokeys: () => ({ pc: and(pcWith(), (p) => { delete p.wires.keys; delete p.wires.mouse; }), back: true, at: [['socket:io-:usb', 'Any of these takes the keyboard or the mouse.']], zoom: 0.5 }),
  two: () => lights('vga', [['light:dram', 'Green now. That one is mended.'], ['light:vga', 'The next thing that is wrong.']], pcWith(), 0.25),
  // ---------- Hot, loud and slow ----------
  dust: () => ({ pc: and(pcWith(), (p) => { p.dust = Array(6).fill(true); }), at: [['dust:4', 'Click every one of these.'], ['dust:0', ''], ['dust:3', '']], zoom: 1 }),
  hot: () => ({ pc: pcWith({ fan3: 'breeze' }), at: [['part:cooler', 'A better cooler.'], ['part:fan1', 'A fan at the front.'], ['part:fan3', 'And one at the top.']], zoom: 1 }),
  loud: () => ({ pc: pcWith({ hdd: 'cellar4' }), at: [['part:cooler', 'The cooler.'], ['part:fan1', 'The fans.'], ['part:psu', 'The power supply.'], ['part:hdd', 'The big drive.']], zoom: 1 }),
  still: () => ({ pc: pcWith({ cooler: 'monolith', fan1: 'moth', gpu: null }), at: [['part:cooler', 'Only metal, and no fan.'], ['part:fan1', 'One slow fan helps it.']], zoom: 0.9 }),
  slowdrive: () => ({ pc: pcWith({ gpu: null }), at: [['part:ssd', 'The main drive. One screw holds it.']], zoom: 0.5 }),
  score: () => screen('mark', and(pcWith(), (p) => { p.score = 4200; }), { look: 'class="race me"', goals: { score: 6000 } }),
  tune: () => screen('tuner', and(pcWith(), (p) => { p.tune = 6; }), { look: 'data-id="1"', goals: { same: true } }),
  breeze: () => ({ pc: pcWith({ gpu: 'ox24', psu: 'hush850' }), at: [['part:gpu', 'Fins, and no fan.'], ['part:fan1', 'So this one has to blow.']], zoom: 0.95 }),
  warmsmell: () => mat(heatHtml({ hot: { x: 62, y: 45 } }, { x: 7, y: 4, note: '' }), 'aria-current'),
  service: () => ({ pc: and(pcWith(), (p) => { p.dust = Array(6).fill(true); p.parts.gpu.screws[0] = false; }), at: [['dust:4', 'The dust first.'], ['screw:gpu:0', 'A loose screw.']], zoom: 0.9 }),
  melted: () => ({ pc: and(pcWith({ gpu: 'lynx70' }), (p) => { p.scorched = true; }), at: [['part:gpu', 'Look where the cable goes into the card.']], zoom: 0.55 }),
  // ---------- Nothing is broken ----------
  waxfruit: () => print('waxfruit'), pin3: () => print('cuckoo'), blind: () => print('mole70'), brick: () => print('brick90p', { id: 'brick90p', other: true }),
  whine: () => screen('system', pcWith(), { look: 'data-act="cap60"' }),
  hiccups: () => ({ pc: and(pcWith(), (p) => { const usb = portsOf(p).filter((s) => s.fits === 'usb' && s.id.startsWith('io-')); const row = usb[0].id.split('-')[1]; p.radio = { loud: usb[0].id }; p.wires = { ...p.wires, keys: '', mouse: '', radio: usb.find((s) => s !== usb[0] && s.id.split('-')[1] === row).id }; }), back: true, at: [['socket:radio', 'The small receiver.'], ['socket:loud', 'The noisy plug beside it.'], ['socket:far', 'Far enough away.']], zoom: 0.28 }),
  split: () => mat(boardHtml(pcWith()), ['data-id="split:2"', 'data-id="split:4"']),
  dock: () => ({ pc: kit('pip5', { beside: 'caravan' }), at: [['knob:beside', 'The switch of the dock comes first.'], ['part:case', 'The PC comes second.']], zoom: 1 }),
  tapec: () => ({ pc: and(pcWith({ beside: 'ribbon' }), (p) => { p.parts.beside.until = 1e9; p.panel = { on: true, screws: [true, true] }; }), at: [['part:beside', 'Let it think.']], zoom: 0.7 }),
  no: () => ({ pc: kit('dovecote', { ram1: undefined }), at: [['part:board', 'No slot anywhere on this board.']], zoom: 0.9 }),
  // ---------- What Devices is telling you ----------
  wifi: () => ({ pc: and(card('card1', 'pigeon'), (p) => { delete p.cables.card1; }), back: true, at: [['socket:card1', 'The antenna goes on these two posts.']], zoom: 0.55 }),
  sound: () => screen('links', card('card1', 'nightjar'), { look: 'data-act="notes"' }),
  bigdrive: () => ({ pc: without(pcWith({ hdd: 'cellar4' }), 'hdd'), at: [['part:hdd', 'The big drive.'], ['cable:hdd', 'Its cables go in here.']], zoom: 0.6 }),
  capture: () => ({ pc: card('card1', 'jamjar', { gpu: null }), at: [['part:card1', 'A capture card. A thick graphics card would cover it.']], zoom: 0.65 }),
  net: () => ({ pc: card('card1', 'packhorse'), back: true, at: [['socket:card1:net', 'The fast socket is on the card.'], ['socket:io-:net', 'This one is the slow one.']], zoom: 0.5 }),
  remote: () => ({ pc: card('card1', 'longarm', { beside: 'scarecrow', gpu: null }), at: [['part:card1', 'The card that looks from far away.'], ['part:beside', 'The plug that pretends to be a screen.']], zoom: 1 }),
  usb: () => ({ pc: without(card('card1', 'coatrack', { gpu: null }), 'feed1'), at: [['cable:feed1', 'Power for the card goes in here.']], zoom: 0.5 }),
  think: () => print('spark'),
  memorycard: () => ({ pc: without(pcWith({ card1: 'attic', gpu: null, cpu: 'volt5' }), 'feed1'), at: [['part:card1', 'Memory on a card.'], ['cable:feed1', 'It wants power of its own.']], zoom: 0.65 }),
  newcard: () => ({ pc: pcWith({ gpu: 'tiger90', psu: 'hush850' }), at: [['part:gpu', 'A thick card.'], ['part:card1', 'It covers the slot down here.']], zoom: 0.75 }),
  // ---------- Files, drives and visitors ----------
  virus: () => screen('sieve', and(pcWith(), (p) => { p.virus = true; p.found = JUNK; }), { look: ['aria-label="Remove free_coins', 'aria-label="Remove holiday'], cl: { stage: 'found', picks: [0, 1] } }),
  rescue: () => screen('rescue', pcWith(), { look: 'data-act="restore"', goals: { files: true }, type: 'rescue' }),
  copy: () => mat(copierHtml([{ id: 'dash500', keep: 1 }, { id: 'dash2000' }], { left: 0, right: 1, note: '' }), ['data-id="0" data-key="copyleft-0"', 'data-id="1" data-key="copyright-1"']),
  space: () => ({ pc: pcWith({ hdd: 'cellar4', gpu: null }), at: [['part:ssd', 'The main drive.'], ['part:hdd', 'The bay for a big one.']], zoom: 0.85 }),
  redlight: () => ({ pc: and(kit('filing', { ...ITX }), (p) => { makeTeam(p, 'cellar8'); p.parts.bay2.broken = true; p.panel = { on: true, screws: [true, true] }; }), front: true, at: [['part:bay2', 'Only this one.']], zoom: 0.5 }),
  slowteam: () => print('rooftile'),
  // ---------- Water ----------
  leak: () => ({ pc: and(wet(pcWith({ cooler: 'tidepool', case: 'gust', fan1: null })), (p) => { p.parts.cooler.screws[4] = false; }), at: [['screw:cooler:4', 'The ring that still turns.']], zoom: 0.45 }),
  gurgle: () => ({ pc: and(pcWith({ cooler: 'drift240', fan1: null, case: 'harbor' }), (p) => { p.parts.cooler.at = 'low'; }), at: [['rad:low', 'Too low. The air stays in the pump.'], ['rad:top', 'It belongs up here.']], zoom: 1 }),
  norpm: () => ({ pc: without(wet(loop()), 'pump'), at: [['part:pump', 'The pump.'], ['cable:pump', 'Its cable goes in here.']], zoom: 0.6 }),
  murky: () => ({ pc: and(wet(loop()), (p) => { p.coolant.murky = true; }), at: [['part:tank', 'It should be as clear as the day it went in.'], ['drain', 'Drain it here.']], zoom: 0.55 }),
  air: () => ({ pc: and(wet(loop()), (p) => { p.coolant.level = 2; }), at: [['part:tank', 'It has to be full to the top.']], zoom: 0.55 }),
  crust: () => ({ pc: and(wet(loop()), (p) => { p.parts.rad1.id = 'weir360a'; }), at: [['part:rad1', 'Light and grey: aluminium.'], ['part:cooler', 'Copper.']], zoom: 0.95 }),
  sealed: () => ({ pc: pcWith({ cooler: 'drift240', fan1: null }), at: [['part:cooler', 'The pump sits on the processor.'], ['rad:top', 'The radiator hangs up here.']], zoom: 1 }),
  loop: () => ({ pc: wet(loop()), at: [['part:tank', 'The tank.'], ['part:pump', 'The pump, right after the tank.'], ['part:cooler', 'The block on the processor.'], ['part:rad1', 'The radiator.']], zoom: 1 }),
  bends: () => mat(tubePicture(Object.assign(newTube(1), { angle: 74, heat: [82, 90, 96, 90, 82] }))),
  stillhot: () => ({ pc: wet(loop()), at: [['part:rad1', 'All the heat has to leave through this.'], ['part:pump', 'And this has to bring it there.']], zoom: 1 }),
  // ---------- It won't go in ----------
  out: () => ({ pc: pcWith(), at: [['screw:gpu:0', 'A screw first.'], ['part:cooler', 'This sits on top of the processor.']], zoom: 0.65 }),
  in: () => ({ pc: pcWith({ gpu: 'lynx70', cooler: 'disc' }), at: [['part:gpu', 'How long, and how thick?'], ['part:cooler', 'How tall?'], ['part:ram1', 'DDR4 or DDR5?']], zoom: 0.85 }),
  memory: () => ({ pc: pcWith({ ram2: null, gpu: null, cooler: 'puck' }), at: [['part:ram1', 'One stick.'], ['part:ram2', 'A free slot.']], zoom: 0.45 }),
  chip: () => ({ pc: and(pcWith({ cooler: null, gpu: null }), (p) => { p.paste = true; }), at: [['part:cpu', 'The processor, with fresh paste on it.']], zoom: 0.4 }),
  newcase: () => ({ pc: pcWith(), at: [['part:board', 'How large is the board?'], ['part:gpu', 'How long is the card?'], ['part:cooler', 'How tall is the cooler?'], ['part:psu', 'And will the power supply go in?']], zoom: 0.95 }),
  build: () => ({ pc: pcWith({ gpu: null, cooler: null, ram2: null, fan1: null }), at: [['part:psu', 'The power supply is in.'], ['part:cpu', 'Now paste, and then the cooler.'], ['part:gpu', 'The card comes last.']], zoom: 0.95 }),
  sofa: () => ({ pc: kit('pip5'), at: [['part:cooler', 'Low, quiet, and no graphics card.'], ['part:psu', 'The power brick lies outside.']], zoom: 1 }),
  letterwriting: () => ({ pc: pcWith({ gpu: null }), back: true, at: [['socket:io-:screen', 'Without a card, the screen goes here.']], zoom: 0.55 }),
  workcard: () => ({ pc: pcWith({ gpu: 'yak24', psu: 'hush850' }), at: [['part:gpu', 'Look at its memory, and not at its speed.'], ['part:psu', 'Can this feed it?']], zoom: 0.85 }),
  burnt: () => mat(solderHtml({ id: 'pika60', caps: ['plain', 'domed', 'dusty', 'plain', 'leaking', 'plain', 'scuffed', 'burst', 'plain', 'dusty', 'plain', 'plain'], broken: true }), ['data-id="1"', 'data-id="4"', 'data-id="7"']),
  paste: () => print('puck'),
  henhouse: () => ({ pc: and(kit('henhouse', { ram1: 'swift16s' }), (p) => { for (const h of HENS) p.parts[h] = fitted('pullet', h, true); p.parts.hen3.crooked = true; p.on = true; }), at: [['part:hen3', 'This one sits crooked, and its lamp is dark.']], zoom: 0.8 }),
  beep: () => ({ pc: and(pcWith({ psu: 'twins900' }), (p) => { for (const h of HALVES) p.parts[h] = fitted('halfbrick', h, true); p.parts.half2.broken = true; }), at: [['part:half2', 'The half without a lamp.'], ['part:half1', 'This one works for two.']], zoom: 0.5 }),
  // ---------- Desk, wall and window ----------
  trydesk: () => ({ pc: without(desk({ monitor: 'tallorder', mic: 'masher' }), 'mic'), at: [['cable:mic', 'This one is not plugged in.']], zoom: 0.8 }),
  quietmic: () => ({ pc: desk({ mic: 'masher', amp: 'parlour' }), at: [['knob:amp', 'The button marked +.']], zoom: 0.6 }),
  nopicture: () => ({ pc: desk({ monitor: 'placemat' }), at: [['knob:monitor', 'Two sockets. Only one of them has the picture.']], zoom: 0.7 }),
  blackcam: () => ({ pc: and(desk({ camera: 'keyhole' }), (p) => { p.parts.camera.turn = 0; }), at: [['knob:camera', 'The cover in front of the lens.']], zoom: 0.8 }),
  arm: () => ({ pc: desk({ arm: 'heron' }), at: [['knob:arm', 'The spring is in here.']], zoom: 0.8 }),
  desk: () => ({ pc: desk({ keyboard: 'murmur', mouse: 'wren', headset: 'earmuff' }), at: [['part:keyboard', 'How loud, and how large?'], ['part:mouse', 'How heavy, and for which hand?'], ['part:headset', 'With a microphone, or without?']], zoom: 1 }),
  keys: () => ({ part: 'harpsichord', side: 0 }),
  surge: () => ({ pc: and(pcWith({ beside: 'sandbag' }), (p) => { p.parts.beside.spent = true; p.panel = { on: true, screws: [true, true] }; }), at: [['part:beside', 'The light is out, so it is only a strip now.']], zoom: 0.5 }),
  battery: () => ({ pc: and(pcWith({ beside: 'hotwater' }), (p) => { p.parts.beside.turn = 0; p.panel = { on: true, screws: [true, true] }; }), at: [['knob:beside', 'Which row is the plug in?']], zoom: 0.5 }),
  strips: () => ({ pc: and(without(pcWith({ strip1: 'glowline', strip2: 'glowline' }), 'led-strip2'), (p) => { p.on = true; }), at: [['cable:led-strip2', 'This strip is not plugged in.'], ['part:strip1', 'This one is.']], zoom: 1 }),
  style: () => ({ pc: and(pcWith({ case: 'peony', gpu: 'tiger90w', psu: 'hush850', ram1: 'flux32w', ram2: 'flux32w', cooler: 'frost', sleeves: 'sleevew', fan1: 'auroraw', fan2: 'auroraw' }), (p) => { p.on = true; p.tidy = true; }), at: [['part:sleeves', 'The cables match.'], ['part:gpu', 'So does the card.'], ['part:fan1', 'And the lights.']], zoom: 1 }),
  screeninside: () => ({ pc: and(pcWith({ screen: 'postcard' }), (p) => { p.on = true; p.face = 'cat'; }), at: [['part:screen', 'It can show a cat.']], zoom: 0.6 }),
  cables: () => ({ pc: pcWith({ gpu: null }), at: [['route:main:0', 'A hole in the wall, near the plug.'], ['route:main:1', 'Another one.'], ['cable end:main', 'The cable starts out in front of everything.']], zoom: 0.95 }),
  finish: () => ({ pc: and(pcWith(), (p) => { p.parts.psu.screws[0] = false; p.parts.gpu.screws[0] = false; }), at: [['screw:gpu:0', 'An empty hole.'], ['screw:psu:0', 'And another.']], zoom: 0.95 }),
};
const ITX = { board: 'slatei', cpu: 'ember3', cooler: 'puck', ram1: 'swift16', psu: 'brick450s', ssd: 'dash500' };

// ---------- Where to look ----------
// A spot is written as `kind:slot:number`. What can be clicked is found by the PC view, which lights it up as well. The rest is worked out here, in the PC's own places.
export function targetOf(spot) {
  const [kind, slot, i = '0'] = spot.split(':');
  if (kind === 'drain') return { kind, slot: 'cooler', i: 0, label: '' }; if (kind === 'dust') return { kind, slot: null, i: Number(slot), label: '' };
  return ['cable', 'screw', 'knob', 'route'].includes(kind) ? { kind, slot, i: Number(i), label: '' } : null;
}
const RAD = { top: [-0.35, 0], low: [0, -0.85] };
export function placeOf(pc, spot) {
  const [kind, slot, fits] = spot.split(':'); const L = layoutOf(pc);
  if (kind === 'light') { const n = ['cpu', 'dram', 'vga', 'boot'].indexOf(slot); const step = L.plugs.step || 0.14 * (L.itx ? 0.75 : 1); return [L.plugs.lights[0], L.plugs.lights[1] - (n < 0 ? 1.5 : n) * step, -0.9]; }
  if (kind === 'socket') {
    const all = portsOf(pc); const row = (s) => Number(s.id.split('-')[1]);
    const found = slot === 'radio' ? all.find((s) => s.id === pc.wires.radio) : slot === 'loud' ? all.find((s) => s.id === pc.radio.loud) : slot === 'far' ? all.find((s) => s.fits === 'usb' && s.id.startsWith('io-') && row(s) - row({ id: pc.radio.loud }) > 1) : all.find((s) => s.id.startsWith(slot) && (!fits || s.fits === fits));
    return found?.at;
  }
  if (kind === 'rad') return slot === 'top' ? [RAD.top[0], L.top - 0.23, 0.4] : [L.front - 0.21, RAD.low[1], 0.4];
  if (kind === 'cable end') return [L.psuRight + 0.3, L.psuTop + 0.3, 0];
  if (slot === 'case') return [L.midX, L.midY, L.midZ];
  const p = L.slots[slot]; if (BAYS.includes(slot)) return [L.front + 0.05, p.at[1], p.at[2]];
  return p && p.at.map((v, a) => v + (p.mid?.[a] || 0));
}
// How large the ring is, in the measure of the PC.
export const ringOf = (spot) => ({ light: spot.endsWith('all') ? 0.36 : 0.1, socket: /radio|loud|far/.test(spot) ? 0.1 : 0.2, screw: 0.24, dust: 0.36, knob: spot.endsWith('arm') ? 0.45 : 0.3, cable: 0.32, route: 0.36, drain: 0.3 }[spot.split(':')[0]] || ({ ram1: 0.2, ram2: 0.2, ssd: 0.4, cpu: 0.42, case: 0.8, strip1: 0.4, board: 0.6, half1: 0.24, half2: 0.24, hen3: 0.32, bay2: 0.62, keyboard: 0.4, mouse: 0.3, headset: 0.5 }[spot.split(':')[1]] ?? 0.55));

// ---------- On the page ----------
const quiet = (html) => html.replace(/ (?:data-(?!look)[a-z-]+|id|tabindex|aria-[a-z]+)="[^"]*"/g, (m) => (/aria-pressed|aria-current|aria-checked/.test(m) ? m : '')); // a picture of a page: nothing in it can be pressed
export function plateHtml(id, take) {
  const make = PLATES[id]; if (!make) return ''; const p = make();
  if (p.html) { const html = p.look.reduce((h, look) => { const i = h.indexOf(look); return i < 0 ? h : `${h.slice(0, i)}data-look="" ${look}${h.slice(i + look.length)}`; }, p.html); return `<figure class="plate ${p.wide ? 'wide' : ''}" inert>${quiet(html)}</figure>`; }
  const { src, rings } = take(id, p); const words = (p.at || []).map(([, text]) => text);
  return `<figure class="plate"><div><img src="${src}" alt="" draggable="false">${rings.map(({ x, y, r }, i) => `<i class="ring" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${r.toFixed(1)}%">${words.filter(Boolean).length > 1 && words[i] ? `<b>${i + 1}</b>` : ''}</i>`).join('')}${p.label ? `<p class="print">${p.label}</p>` : ''}</div>${words.some(Boolean) ? `<figcaption>${words.map((text, i) => (text ? `<span>${words.filter(Boolean).length > 1 ? `<b>${i + 1}</b>` : ''}${text}</span>` : '')).join('')}</figcaption>` : ''}</figure>`;
}
