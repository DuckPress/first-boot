// The whole game as plain data and functions, with no page or 3D code, so test.js can play it in Node.
import { PARTS, SIZES, sizeOf } from './parts.js';
import * as KB from './keyboards.js';
import { TREE } from './tree.js';
import { HOLES, ROUTED, holesOf, routeOf, neatness, untie, runNeatly } from './cables.js';
import { FITTINGS, LOOKS, PLACES } from './fittings.js';
import { DAYS, SCHOOL } from './days.js';
import { RANKS, REP, GOALS, GOAL_REP, FINALE, FINALE_LEVEL } from './goals.js';
import { NOTES, SYMPTOMS, NAMES, REGULARS, EMAILS, SELLER_NOTES, REACTIONS, JUNK, OWN, SPAM, THANKS } from './people.js';
import { COLOURS, THEMES, WISHES, STRIPS, styleScore, lighting, ledSlots, ledKey, whyNoPlug } from './style.js';

export const SLOTS = {
  case:   { type: 'case', screws: 0, needs: null, name: 'case' },
  psu:    { type: 'psu', screws: 2, needs: 'case', name: 'power supply' },
  board:  { type: 'board', screws: 4, needs: 'case', name: 'motherboard' },
  cpu:    { type: 'cpu', screws: 0, needs: 'board', name: 'processor' },
  cooler: { type: 'cooler', screws: 2, needs: 'cpu', name: 'cooler' },
  ram1:   { type: 'ram', screws: 0, needs: 'board', name: 'memory, left slot' },
  ram2:   { type: 'ram', screws: 0, needs: 'board', name: 'memory, right slot' },
  ssd:    { type: 'ssd', screws: 1, needs: 'board', name: 'storage' },
  gpu:    { type: 'gpu', screws: 1, needs: 'board', name: 'graphics card' },
  fan1:   { type: 'fan', screws: 1, needs: 'case', name: 'upper front fan' },
  fan2:   { type: 'fan', screws: 1, needs: 'case', name: 'lower front fan' },
  fan3:   { type: 'fan', screws: 1, needs: 'case', name: 'top fan' },
  sleeves:{ type: 'sleeve', screws: 0, needs: 'psu', name: 'cable set' },
  hub:    { type: 'hub', screws: 0, needs: 'case', name: 'light hub' },
  strip1: { type: 'strip', screws: 0, needs: 'case', name: 'top light strip' },
  strip2: { type: 'strip', screws: 0, needs: 'case', name: 'front light strip' },
  strip3: { type: 'strip', screws: 0, needs: 'case', name: 'floor light strip' },
  // These lie on the bench in front of the PC, and need none.
  keyboard: { type: 'keyboard', screws: 0, needs: null, name: 'keyboard' },
  mouse:  { type: 'mouse', screws: 0, needs: null, name: 'mouse' },
  headset:{ type: 'headset', screws: 0, needs: null, name: 'headphones' },
};
export const SLOT_IDS = Object.keys(SLOTS);
export const DESK_SLOTS = ['keyboard', 'mouse', 'headset'];
export const FAN_SLOTS = ['fan1', 'fan2', 'fan3'];
export const CABLES = {
  main: { from: 'psu', to: 'board', name: 'main power cable' },
  cpu:  { from: 'psu', to: 'board', name: 'processor power cable' },
  gpu:  { from: 'psu', to: 'gpu', name: 'graphics power cable' },
  fan:  { from: 'cooler', to: 'board', name: 'cooler cable' },
  // Water loops only. The third tube goes by way of the graphics card when that has a water block.
  tube1: { from: 'cooler', to: 'cooler', name: 'tube from the pump to the processor', tube: true },
  tube2: { from: 'cooler', to: 'cooler', name: 'tube to the radiator', tube: true },
  tube3: { from: 'cooler', to: 'cooler', name: 'tube back to the tank', tube: true },
  tube4: { from: 'gpu', to: 'cooler', name: 'tube from the graphics card', tube: true },
};
export const COOLANTS = { clear: 'Clear', cyan: 'Cyan', red: 'Red', violet: 'Violet', white: 'Pastel white', pink: 'Pastel pink' };
export const FULL = 3; // squeezes of the bottle that fill a loop
const DUST_SPOTS = 6;
export const LEVELS = [0, 80, 260, 560, 1000, 1600, 2400, 3500, 5000, 7000]; // checked with pacing.js
export const COLLECT_AFTER = 5; // days late before a customer comes to take their PC away
const BILLS = [100, 100, 150, 220, 320, 450, 600, 750, 900, 1100]; // rent and power for a week, at each level: a busier shop costs more to run
export const BILL_EVERY = 7;
export const OVERDRAFT = -500;
export const OPEN = 9 * 60;
export const CLOSE = 18 * 60;
export const MINUTES_PER_SECOND = (CLOSE - OPEN) / 480; // a working day lasts eight real minutes
export const DELIVERY = { slow: { name: 'Next day', price: 10 }, fast: { name: 'Right now', price: 40 } };

export const owns = (state, id) => state.tools.includes(id); // tools and skills share one list
const pick = (list, rng) => list[Math.floor(rng() * list.length)];
const part = (pc, slot) => (pc.parts[slot] ? PARTS[pc.parts[slot].id] : null);
const others = (slot) => SLOT_IDS.filter((s) => SLOTS[s].needs === slot);

// ---------- One PC ----------

export function emptyPc() {
  return { parts: {}, panel: { on: false, screws: [false, false] }, cables: {}, paste: false, dust: Array(DUST_SPOTS).fill(false), virus: false, on: false, verified: false, score: 0, tidy: false, glow: { color: 'Ice white', effect: 'rainbow', fault: '' }, coolant: { color: 'clear', level: 0, murky: false, tested: false } };
}

export function neededCables(pc) {
  const loop = part(pc, 'cooler')?.loop; const wet = part(pc, 'gpu')?.water;
  return Object.keys(CABLES).filter((c) => pc.parts[CABLES[c].from] && pc.parts[CABLES[c].to] && (c !== 'gpu' || part(pc, 'gpu').watts > 75) && (!CABLES[c].tube || (loop && (c !== 'tube4' || wet))));
}
const looseLights = (pc) => ledSlots(pc).filter((s) => !pc.cables[ledKey(s)] && !whyNoPlug(pc, s));
export const allPlugged = (pc) => neededCables(pc).every((c) => pc.cables[c]) && !looseLights(pc).length;

// How tall the cooler ends up. A fan pushed up by tall memory counts too.
const TOWERS = ['tower', 'dual', 'arch'];
const coolerHeight = (p, tall) => p.height + (TOWERS.includes(p.shape) ? Math.max(0, tall - 45) : 0);
const tallest = (pc) => Math.max(0, ...['ram1', 'ram2'].map((s) => part(pc, s)?.tall || 0));
export const RADIATOR_AT = { top: 'at the top', front: 'at the front', low: 'down low' };
const RAD_DEPTH = 55; // a front radiator and its fans take this much away from the graphics card
// What stops a radiator from hanging in each place. Customers sometimes have one mounted too low, which players never do.
export function radiatorSpots(pc, p) {
  const box = part(pc, 'case');
  const both = !box.maxRad ? `${box.name} has no room for a radiator.` : p.rad > box.maxRad ? `${box.name} only holds radiators to ${box.maxRad} mm.` : '';
  return {
    top: both || (pc.parts.fan3 ? 'A fan is in the way at the top.' : tallest(pc) > 50 ? 'The memory is too tall for a radiator above it.' : ''),
    front: both || (pc.parts.fan1 || pc.parts.fan2 ? 'Fans are in the way at the front.' : part(pc, 'gpu')?.length > box.maxGpu - RAD_DEPTH ? 'The graphics card leaves no room at the front.' : ''),
  };
}

const rank = (p) => SIZES.indexOf(sizeOf(p));
// How thick a card may be before it meets the power supply under it.
const thickest = (box, psu) => (psu && !psu.small && box.thickBig) || box.thick || Infinity;
// Why this part cannot go in this slot, or '' when it can.
export function whyNotFit(pc, id, slot) {
  const p = PARTS[id];
  if (p.type !== SLOTS[slot].type) return `That is not a ${SLOTS[slot].name}.`;
  if (pc.parts[slot]) return `There is already a ${SLOTS[slot].name} fitted.`;
  if (SLOTS[slot].needs && !pc.parts[SLOTS[slot].needs]) return `There is no ${SLOTS[SLOTS[slot].needs].name} to hold it.`;
  const board = part(pc, 'board'); const box = part(pc, 'case');
  if (slot === 'board' && rank(p) > rank(box)) return `${p.name} is an ${sizeOf(p)} board. ${box.name} only has room for ${sizeOf(box)}.`;
  if (slot === 'psu' && box.small && !p.small) return `${box.name} only takes small power supplies.`;
  const chip = slot === 'cpu' ? p : part(pc, 'cpu'); const lid = slot === 'cooler' ? p : part(pc, 'cooler');
  if ((slot === 'cpu' || slot === 'cooler') && chip?.socket === 'F3' && lid && !lid.wide) return `${lid.name} is too small to cover ${chip.name}.`;
  const card = slot === 'gpu' ? p : part(pc, 'gpu'); const psu = slot === 'psu' ? p : part(pc, 'psu');
  if ((slot === 'gpu' || slot === 'psu') && card?.thick > thickest(box, psu)) return `${card.name} is ${card.thick - thickest(box, psu)} mm too thick for ${box.name}${box.thickBig && !psu.small ? ' over a standard power supply' : ''}.`;
  if (p.type === 'fan' && box.places && !box.places.includes(slot)) return `${box.name} has no place for a ${SLOTS[slot].name}.`;
  if (slot === 'cpu' && p.socket !== board.socket) return `${p.name} needs socket ${p.socket}. ${board.name} has ${board.socket}.`;
  if (p.type === 'ram' && p.ram !== board.ram) return `${board.name} takes ${board.ram}, not ${p.ram}.`;
  const at = pc.parts.cooler?.at;
  const room = box?.maxGpu - (at === 'front' || at === 'low' ? RAD_DEPTH : 0);
  if (slot === 'gpu' && p.length > room) return `${p.name} is ${p.length - room} mm too long for ${box.name}${room < box.maxGpu ? ' with that radiator' : ''}.`;
  if (slot === 'gpu' && p.water && !part(pc, 'cooler')?.loop) return `${p.name} has no fans. It needs a water loop.`;
  if (slot === 'cooler' && p.rad) { const spots = radiatorSpots(pc, p); if (spots.top && spots.front) return spots.top; }
  const cooler = slot === 'cooler' ? p : part(pc, 'cooler'); const tall = Math.max(tallest(pc), p.tall || 0);
  if ((slot === 'cooler' || p.type === 'ram') && cooler && !cooler.rad) {
    const over = coolerHeight(cooler, tall) - box.maxCooler;
    if (over > 0) return `${cooler.name} would be ${over} mm too tall for ${box.name}${coolerHeight(cooler, tall) > cooler.height ? ' over that memory' : ''}.`;
  }
  if (p.type === 'ram' && at === 'top' && p.tall > 50) return `${p.name} would hit the radiator.`;
  if ((slot === 'fan3' && at === 'top') || ((slot === 'fan1' || slot === 'fan2') && (at === 'front' || at === 'low'))) return 'The radiator is in the way.';
  if (p.type === 'fan' && board && FAN_SLOTS.filter((s) => pc.parts[s]).length >= board.fans) return `${board.name} can only run ${board.fans} case fan${board.fans > 1 ? 's' : ''}.`;
  return '';
}

// Would this part suit the PC if its current one came out first? Used by the shop filter.
export function suits(pc, id) {
  const slot = { ram: 'ram1', fan: 'fan1', strip: 'strip1', sleeve: 'sleeves' }[PARTS[id].type] || PARTS[id].type;
  if (slot === 'strip1') return !pc.parts.board || !whyNoPlug({ ...pc, parts: { ...pc.parts, strip1: { id } } }, 'strip1');
  if (slot === 'fan1') return true; // a fan can always take the place of another, and every case has that one
  if (SLOTS[slot].needs && !pc.parts[SLOTS[slot].needs]) return true;
  const { [slot]: _, ...parts } = pc.parts;
  if (!['case', 'board'].includes(slot)) return !whyNotFit({ ...pc, parts }, id, slot);
  // Everything else has to go back in around a new case or board.
  const next = { ...pc, parts: {} };
  return SLOT_IDS.every((s) => {
    const item = s === slot ? { id } : pc.parts[s];
    if (item && whyNotFit(next, item.id, s)) return false;
    if (item) next.parts[s] = item;
    return true;
  });
}

// What draws the picture: the graphics card, or a processor that can do it by itself.
const drawer = (pc) => part(pc, 'gpu') || { speed: part(pc, 'cpu').graphics, noise: 0 };
export const canDraw = (pc) => !!pc.parts.gpu || !!part(pc, 'cpu')?.graphics;
export const ramGb = (pc) => ['ram1', 'ram2'].reduce((sum, s) => sum + (part(pc, s)?.gb || 0), 0);
// A PC that is tuned to run 5% faster draws 10% more power.
const eats = (pc, slot) => (part(pc, slot)?.watts || 0) * (1 + (pc.tune || 0) * 0.02);
export const load = (pc) => eats(pc, 'cpu') + eats(pc, 'gpu') + 100;
// Fans beyond what the motherboard can run stay still.
const spinning = (pc) => FAN_SLOTS.filter((s) => pc.parts[s] && !pc.parts[s].broken).slice(0, part(pc, 'board').fans).map((s) => part(pc, s));
const dustiness = (pc) => pc.dust.filter(Boolean).length;
export function temperature(pc) {
  const cpu = eats(pc, 'cpu');
  const flow = spinning(pc).reduce((sum, f) => sum + f.air, 0) + (part(pc, 'cooler').rad || 0) / 200; // radiator fans move air as well
  const inside = (cpu + eats(pc, 'gpu')) * (part(pc, 'case').air / (1 + 0.7 * flow));
  return Math.round(24 + inside + cpu * part(pc, 'cooler').resist + dustiness(pc) * 2 + (1 - neatness(pc)) * 2); // loose cables stand in the wind
}
export function noise(pc) {
  const all = [drawer(pc), part(pc, 'cooler'), part(pc, 'psu'), ...spinning(pc)];
  return Math.round(10 * Math.log10(all.reduce((sum, p) => sum + 10 ** (p.noise / 10), 0)) - part(pc, 'case').hush + dustiness(pc) * 0.4);
}
export function benchmark(pc) {
  const fps = (part(pc, 'cpu').speed ** -4 + drawer(pc).speed ** -4) ** -0.25; // the lower of two limits, softened
  const memory = (pc.parts.ram1 && pc.parts.ram2 ? 1 : 0.92) * (ramGb(pc) < 16 ? 0.9 : 1);
  return Math.round(fps * memory * 40 * (1 + (pc.tune || 0) / 100));
}

// What happens when power is pressed. `light` is the motherboard light that stays on.
// The text says only what a person would see. Working out why is the player's job.
export function boot(pc) {
  const bad = (slot) => !pc.parts[slot] || pc.parts[slot].broken;
  const stop = (light, text) => ({ ok: false, light, text });
  if (bad('psu') || !pc.parts.board || !pc.cables.main) return stop('none', 'Nothing. No fans, no lights.');
  if (pc.parts.board.broken) return stop('all', 'Every light flashes once. Then silence.');
  if (bad('cpu') || !pc.cables.cpu) return stop('cpu', 'The fans spin. The CPU light stays on.');
  const sticks = ['ram1', 'ram2'].filter((s) => pc.parts[s]);
  if (!sticks.length || sticks.some((s) => pc.parts[s].broken)) return stop('dram', 'The fans spin. The CPU light goes out, and the DRAM light stays on.');
  if (!canDraw(pc) || pc.parts.gpu?.broken || (part(pc, 'gpu')?.watts > 75 && !pc.cables.gpu)) return stop('vga', 'It sounds alive, but the screen is black. The VGA light stays on.');
  if (bad('ssd')) return stop('boot', 'White text on a black screen: “No boot device found.” The BOOT light stays on.');
  const cooler = part(pc, 'cooler');
  if (cooler?.loop && pc.coolant.level && pc.parts.cooler.screws.includes(false)) return stop('leak', 'A coloured drop falls on the graphics card. Everything switches off.');
  if (cooler?.rad && !cooler.loop && pc.parts.cooler.broken) return stop('heat', 'The pump reads 0 RPM. Seconds later the processor passes 105 °C and everything switches off.');
  if (cooler?.rad && pc.parts.cooler.at === 'low') return stop('heat', 'You hear gurgling, like a drain. The processor climbs past 105 °C and everything switches off.');
  if (cooler?.loop && pc.coolant.murky) return stop('heat', 'It warms up slowly, minute by minute, until the processor passes 105 °C. The coolant looks like pond water.');
  if (cooler?.loop && (pc.coolant.level < FULL || neededCables(pc).some((c) => CABLES[c].tube && !pc.cables[c]))) return stop('heat', 'The pump whines, dry. The processor passes 105 °C and everything switches off.');
  if (bad('cooler') || !pc.paste || !pc.cables.fan || temperature(pc) > 100) return stop('heat', 'A picture appears. A minute later the processor passes 105 °C and everything switches off.');
  if (load(pc) > part(pc, 'psu').watts) return stop('trip', 'It starts, a game begins to load, and the whole PC cuts out.');
  return { ok: true, light: 'ok', text: '' };
}

// How many things stop this PC from working, for ears and eyes trained to notice. Parts that simply do not suit each other do not count.
export function faultCount(pc) {
  const { parts, coolant } = pc; const wet = part(pc, 'cooler')?.loop;
  const wrong = [
    ...['psu', 'board', 'cpu', 'cooler', 'ssd'].map((s) => !parts[s] || parts[s].broken), !canDraw(pc) || parts.gpu?.broken, !parts.ram1 && !parts.ram2, ...['ram1', 'ram2'].map((s) => parts[s]?.broken),
    ...neededCables(pc).map((c) => !pc.cables[c]), parts.cpu && parts.cooler && !pc.paste, parts.cooler?.at === 'low',
    wet && coolant.murky, wet && !coolant.murky && (coolant.level < FULL || parts.cooler.screws.includes(false)),
  ];
  return wrong.filter(Boolean).length;
}

export const looseScrews = (pc) => SLOT_IDS.filter((s) => pc.parts[s]?.screws.includes(false)).length > 0 || (pc.panel.on && pc.panel.screws.includes(false));

// ---------- Working on it by hand ----------

function removeBlock(pc, slot) {
  const onTop = others(slot).filter((s) => pc.parts[s]);
  return onTop.length ? 'Something is still attached to it.' : '';
}

// Everything the player can touch right now. The 3D view highlights these and nothing else.
export function targets(pc, mode, held) {
  const list = [];
  const add = (kind, slot, i, label) => list.push({ kind, slot, i, label });
  const cooler = part(pc, 'cooler');
  const screws = (slot, have, want) => have.forEach((tight, i) => tight !== want && add('screw', slot, i, `${want ? 'Tighten' : 'Loosen'} ${slot === 'panel' ? 'side panel' : SLOTS[slot].name} screw`));
  if (pc.panel.on) {
    if (mode === 'remove') {
      screws('panel', pc.panel.screws, false);
      if (!pc.panel.screws.includes(true)) add('part', 'panel', 0, 'Take off the side panel');
    }
    if (mode === 'install') screws('panel', pc.panel.screws, true);
    return list;
  }
  if (mode === 'remove') {
    for (const slot of SLOT_IDS) {
      const p = pc.parts[slot];
      if (!p || removeBlock(pc, slot)) continue;
      if (p.screws.includes(true)) screws(slot, p.screws, false);
      else add('part', slot, 0, `Take out ${PARTS[p.id].name}`);
    }
  }
  if (mode === 'install') {
    for (const slot of SLOT_IDS) if (pc.parts[slot]) screws(slot, pc.parts[slot].screws, true);
    if (held === 'paste') { if (pc.parts.cpu && !pc.parts.cooler && !pc.paste) add('paste', 'cpu', 0, 'Spread thermal paste'); }
    else if (held === 'panel') { if (pc.parts.case) add('slot', 'panel', 0, 'Fit the side panel'); }
    else if (held?.coolant) { if (canFill(pc)) add('fill', 'cooler', 0, 'Squeeze in coolant'); }
    else if (held) {
      for (const slot of SLOT_IDS) {
        if (whyNotFit(pc, held.id, slot)) continue;
        const p = PARTS[held.id];
        if (slot === 'cooler' && p.rad) { const spots = radiatorSpots(pc, p); ['top', 'front'].forEach((at, i) => spots[at] || list.push({ kind: 'slot', slot, i, rad: p.rad, label: `Fit ${p.name} with the radiator ${RADIATOR_AT[at]}` })); }
        else add('slot', slot, 0, p.type === 'strip' || p.type === 'fan' ? `Fit ${p.name}, ${SLOTS[slot].name}` : `Fit ${p.name}`);
      }
    }
  }
  if (mode === 'cable') {
    if (held?.cable) {
      for (const h of holesOf(pc)) if (routeOf(pc, held.cable) !== h) add('route', held.cable, Object.keys(HOLES).indexOf(h), `Run it through ${HOLES[h].name}`);
      add('route', held.cable, -1, 'Let it hang loose');
      return list;
    }
    for (const c of neededCables(pc)) if (!pc.cables[c]) add('cable', c, 0, `${CABLES[c].tube ? 'Push in' : 'Plug in'} the ${CABLES[c].name}`);
    for (const s of looseLights(pc)) add('cable', ledKey(s), 0, `Plug in the ${SLOTS[s].name}`);
    if (!list.length && neededCables(pc).length && !pc.tidy) {
      for (const c of ROUTED) if (pc.cables[c]) add('pick', c, 0, `Move the ${CABLES[c].name}`);
      add('tie', null, 0, 'Tie the cables down');
    } else if (!list.length && pc.tidy && neatness(pc) < 1) add('untie', null, 0, 'Cut the tie');
  }
  if (mode === 'clean' && cooler?.loop && pc.coolant.murky) add('drain', 'cooler', 0, 'Drain the loop');
  if (mode === 'clean') pc.dust.forEach((d, i) => d && add('dust', null, i, 'Blow away dust'));
  return list;
}

// A loop can be filled once every tube is in.
export const canFill = (pc) => !!part(pc, 'cooler')?.loop && pc.coolant.level < FULL && !pc.coolant.murky && neededCables(pc).every((c) => !CABLES[c].tube || pc.cables[c]);

// What it feels like when a part will not move.
export function whyNotTouch(pc, mode, slot) {
  if (mode !== 'remove') return '';
  if (pc.panel.on) return 'The side panel is in the way.';
  return removeBlock(pc, slot) || (pc.parts[slot]?.screws.includes(true) ? 'It wobbles, but something is holding it.' : '');
}

// A part that stays one customer's has no business in the PC of another.
export const isElses = (item, job) => !!item.keep && item.keep !== job.id;
const loose = ({ screws, at, ...item }) => item; // a part once it is out of its PC
const isDecor = (slot) => DESK_SLOTS.includes(slot) || slot === 'sleeves' || slot === 'hub' || !!slot?.startsWith('strip') || !!slot?.startsWith('led-');
const dryLoop = (pc) => Object.assign(pc.coolant, { level: 0, murky: false, tested: false });

// Carries out one target. Returns the item that was taken out, if any.
export function act(state, pc, target, held) {
  const { kind, slot, i } = target;
  pc.on = false;
  // Screws, dust and the side panel cannot change how it runs, so earlier results still count.
  if (slot !== 'panel' && ['part', 'slot', 'paste', 'cable', 'fill', 'drain'].includes(kind) && !isDecor(slot)) Object.assign(pc, { verified: false, score: 0 });
  if (kind === 'screw') {
    const screws = slot === 'panel' ? pc.panel.screws : pc.parts[slot].screws;
    const to = !screws[i];
    if (owns(state, 'auto')) screws.fill(to); else screws[i] = to;
  }
  if (kind === 'part' && slot === 'panel') pc.panel.on = false;
  else if (kind === 'part') {
    const item = loose(pc.parts[slot]); const { id } = item;
    if (pc.tidy) untie(pc);
    delete pc.parts[slot];
    for (const c of Object.keys(CABLES)) if (CABLES[c].from === slot || CABLES[c].to === slot) delete pc.cables[c];
    for (const c of Object.keys(pc.cables)) if (c === ledKey(slot) || (c.startsWith('led-') && (slot === 'board' || slot === 'hub'))) delete pc.cables[c];
    if (PARTS[id].loop || PARTS[id].water) dryLoop(pc);
    untie(pc);
    if (slot === 'cooler' || slot === 'cpu') pc.paste = false;
    if (pc.tune && ['cpu', 'gpu', 'board'].includes(slot)) pc.tune = 0;
    state.items.push(item);
    return item;
  }
  if (kind === 'slot' && slot === 'panel') pc.panel = { on: true, screws: [false, false] };
  else if (kind === 'slot') {
    state.items.splice(state.items.indexOf(held), 1);
    pc.parts[slot] = { ...held, screws: Array(screwCount(held.id, slot)).fill(false) };
    if (PARTS[held.id].rad) pc.parts[slot].at = ['top', 'front'][i];
    if (PARTS[held.id].water) dryLoop(pc);
    if (pc.tidy) untie(pc);
  }
  if (kind === 'paste') pc.paste = true;
  if (kind === 'cable') {
    for (const c of owns(state, 'cables') ? [...neededCables(pc), ...looseLights(pc).map(ledKey)] : [slot]) pc.cables[c] = true;
    if (owns(state, 'neat') && allPlugged(pc)) runNeatly(pc);
  }
  if (kind === 'tie') { untie(pc); pc.tidy = true; } // notes where each cable runs, then holds it there
  if (kind === 'untie') untie(pc);
  if (kind === 'route') pc.routes = { ...pc.routes, [slot]: Object.keys(HOLES)[i] || 'loose' };
  if (kind === 'fill') Object.assign(pc.coolant, { color: held.coolant, level: pc.coolant.level + 1, tested: false });
  if (kind === 'drain') dryLoop(pc);
  if (kind === 'dust') { if (owns(state, 'blower')) pc.dust.fill(false); else pc.dust[i] = false; }
  return null;
}

export function pressPower(pc) {
  const result = boot(pc);
  pc.on = result.ok;
  pc.verified = result.ok;
  if (!result.ok && pc.tune) pc.tune = 0; // or a PC tuned until it will not start could never be tuned back
  return result;
}

// ---------- Tuning ----------

export const TUNE_MOST = 20;
// How far, in percent, the chips in this PC can be pushed. Nobody is told. Without a number of its own it follows from the parts.
export const limitOf = (pc) => pc.limit ?? 6 + [...`${pc.parts.cpu?.id}${pc.parts.gpu?.id}`].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7) % 10;
export const canTune = (state, job) => hasFitting(state, 'tuner') && !!(job.goals.same || state.free);
// Changes the speed of a running PC. Says whether it kept running.
export function setTune(pc, n) {
  pc.tune = Math.max(0, Math.min(TUNE_MOST, n)); pc.score = 0;
  return pressPower(pc).ok;
}
// Runs the benchmark. A PC pushed past its limit does not get to the end.
export function measure(pc) {
  const steady = (pc.tune || 0) <= limitOf(pc);
  if (steady) pc.score = benchmark(pc); else Object.assign(pc, { score: 0, on: false, verified: false });
  return steady;
}

// ---------- Mending parts ----------

// The twelve capacitors on a burnt part, as they look. These are the ones that have to go.
export const BAD_CAPS = ['domed', 'leaking', 'burst'];
const FINE_CAPS = ['plain', 'plain', 'plain', 'dusty', 'scuffed'];
export const CAP_PRICE = 20;
function burn(part, rng) {
  const bad = 3 + Math.floor(rng() * 3);
  part.caps = Array.from({ length: 12 }, (_, i) => [rng(), pick(i < bad ? BAD_CAPS : FINE_CAPS, rng)]).sort((a, b) => a[0] - b[0]).map(([, look]) => look);
  part.broken = true;
}
export const isBurnt = (item) => !!item.caps?.some((c) => BAD_CAPS.includes(c));
// Puts a new capacitor in. Swapping one that was fine is only a waste of money. Says whether it was a bad one, or null when that money is not there.
export function solder(state, item, i) {
  const bad = BAD_CAPS.includes(item.caps[i]);
  if (!bad && state.cash - CAP_PRICE < OVERDRAFT) return null;
  item.caps[i] = 'new';
  if (!bad) pay(state, -CAP_PRICE, 'A capacitor that was fine', 'parts');
  if (!isBurnt(item)) item.broken = false;
  return bad;
}

// ---------- Rescuing files ----------

export const RESCUE_TIME = 60; // minutes the rig needs for one drive
export const reading = (state, item) => item.until > state.time;
export const isDeadDrive = (item) => !!item.keep && item.broken && PARTS[item.id].type === 'ssd';
export function startRescue(state, item) {
  if (state.items.some((i) => reading(state, i))) return 'The rig is still busy with a drive.';
  item.until = state.time + RESCUE_TIME;
  return '';
}
// Why the files cannot go on to the drive in the PC yet, or ''.
export function whyNotRestore(state, job) {
  const old = state.items.find((i) => i.keep === job.id);
  if (old?.until === undefined) return 'There is nothing to copy yet. It is all still on the old drive.';
  return reading(state, old) ? `The rig is still reading. It should be done by ${clockText(old.until)}.` : '';
}
export function restore(state, job) {
  const why = whyNotRestore(state, job);
  if (!why) job.pc.parts.ssd.files = true;
  return why;
}

// ---------- Customers ----------

const idsOf = (type, level) => Object.keys(PARTS).filter((id) => PARTS[id].type === type && PARTS[id].level <= level && !PARTS[id].made);
// A radiator adds two screws, a loop adds a fitting at each tube end that matters.
export const screwCount = (id, slot) => SLOTS[slot].screws + (PARTS[id].loop ? 5 : PARTS[id].rad ? 2 : 0);
const fitted = (id, slot, used, at) => ({ id, broken: false, used, screws: Array(screwCount(id, slot)).fill(true), ...(at ? { at } : {}) });
const everyday = (id) => !PARTS[id].loop && !PARTS[id].water; // loops and what hangs on them are only ever asked for by name
const plugAll = (pc) => { for (const c of [...neededCables(pc), ...looseLights(pc).map(ledKey)]) pc.cables[c] = true; };

const WHOLE = ['case', 'psu', 'board', 'cpu', 'cooler', 'ram1', 'ssd', 'gpu']; // what every PC that comes in has
// A complete, working PC made from parts the shop level allows.
export function randomPc(level, rng, used = true) {
  for (;;) {
    const pc = emptyPc();
    const put = (slot, id) => {
      if (whyNotFit(pc, id, slot)) return false;
      const spots = PARTS[id].rad ? radiatorSpots(pc, PARTS[id]) : null;
      pc.parts[slot] = fitted(id, slot, used, spots && pick(['top', 'front'].filter((s) => !spots[s]), rng));
      return true;
    };
    // Whoever built it chose parts that go together, so small cases are not rarer than they should be.
    const any = (type) => { const all = idsOf(type, level).filter(everyday); const fit = ['board', 'cpu', 'ram', 'psu', 'gpu', 'cooler'].includes(type) ? all.filter((id) => !whyNotFit(pc, id, type === 'ram' ? 'ram1' : type)) : all; return pick(fit.length ? fit : all, rng); };
    if (!WHOLE.every((s) => put(s, any(SLOTS[s].type)))) continue;
    if (rng() < 0.6) put('ram2', pc.parts.ram1.id);
    const fan = any('fan');
    put('fan1', fan);
    if (rng() < 0.6) put('fan2', fan);
    if (rng() < 0.3) put('fan3', fan);
    if (level >= 3 && rng() < 0.25) { put('strip1', any('strip')); if (whyNoPlug(pc, 'strip1')) delete pc.parts.strip1; }
    pc.tidy = rng() < 0.5;
    pc.glow = { color: pick(Object.keys(COLOURS).filter((c) => c !== 'Off'), rng), effect: pick(['static', 'static', 'rainbow', 'cycle'], rng), fault: '' };
    pc.panel = { on: true, screws: [true, true] };
    pc.paste = true;
    plugAll(pc);
    if (used) pc.dust = pc.dust.map(() => rng() < 0.3);
    if (boot({ ...pc, dust: Array(DUST_SPOTS).fill(true) }).ok) return pc;
  }
}

// The same PC with some parts swapped, or null when they would not fit or would not run. Built up from nothing,
// in the order a person would do it, so every rule about size and space is checked.
export function withParts(pc, plan) {
  const next = { ...pc, parts: {}, cables: {}, paste: true };
  const want = (slot) => (slot in plan ? plan[slot] : pc.parts[slot]?.id);
  for (const slot of SLOT_IDS) {
    const id = want(slot);
    if (!id) continue;
    if (whyNotFit(next, id, slot)) return null;
    const old = pc.parts[slot];
    if (old?.id === id) { next.parts[slot] = { ...old }; } else {
      let at;
      if (PARTS[id].rad) {
        const spots = radiatorSpots(next, PARTS[id]);
        const long = PARTS[want('gpu')]?.length > PARTS[next.parts.case.id].maxGpu - RAD_DEPTH; const tall = ['ram1', 'ram2'].some((s) => PARTS[want(s)]?.tall > 50);
        at = !spots.top && !want('fan3') && !tall ? 'top' : !spots.front && !want('fan1') && !want('fan2') && !long ? 'front' : null;
        if (!at) return null;
      }
      next.parts[slot] = fitted(id, slot, false, at);
    }
  }
  if (part(next, 'cooler')?.loop) next.coolant = { color: 'clear', level: FULL, murky: false, tested: true };
  plugAll(next);
  return boot(next).ok ? next : null;
}
export const styleOf = (pc, goal) => styleScore(pc, goal, allPlugged(pc));

// Finds affordable parts that bring a PC close to a theme. Returns the plan, the light setting and what it would score.
const RESTYLE = ['case', 'cooler', 'fans', 'ram', 'sleeves'];
export function restyle(pc, theme, level, rng, slots = RESTYLE) {
  const t = THEMES[theme];
  const wanted = t.body && [...t.body, ...t.accent];
  const plan = {}; const fits = (extra) => withParts(pc, { ...plan, ...extra });
  const now = (s) => PARTS[plan[s] || pc.parts[s]?.id];
  for (const group of slots) {
    const type = { fans: 'fan', sleeves: 'sleeve' }[group] || group;
    const spots = group === 'fans' ? FAN_SLOTS.filter((s) => pc.parts[s]) : group === 'ram' ? ['ram1', 'ram2'].filter((s) => pc.parts[s]) : [group];
    if (!wanted || !spots.length || spots.every((s) => now(s) && wanted.includes(now(s).tones[0]))) continue;
    // The accent comes first for small parts, because one splash of it is all a theme needs.
    const accentFirst = (id) => (['sleeves', 'fans'].includes(group) && t.accent.includes(PARTS[id].tones[0]) ? 0 : 1);
    const options = idsOf(type, level).filter(everyday).filter((id) => wanted.includes(PARTS[id].tones[0])
      && (type !== 'ram' || PARTS[id].gb >= now(spots[0]).gb) && (theme !== 'ghost' || !PARTS[id].leds) && (type !== 'cooler' || PARTS[id].resist <= now('cooler').resist + 0.02))
      .sort((a, b) => accentFirst(a) - accentFirst(b) || PARTS[a].price - PARTS[b].price);
    const id = options.find((o) => fits(Object.fromEntries(spots.map((s) => [s, o]))));
    if (id) for (const s of spots) plan[s] = id;
  }
  if (theme !== 'ghost') {
    const strip = idsOf('strip', level).filter((id) => PARTS[id].plug === 5 && PARTS[id].leds < 40)[0];
    if (strip) {
      for (const s of STRIPS) if (pc.parts[s] && PARTS[pc.parts[s].id].plug === 12) plan[s] = strip;
      for (const s of t.body ? ['strip2'] : STRIPS) if (!pc.parts[s]) plan[s] = strip;
      if (!now('board').argb && !pc.parts.hub) plan.hub = 'hub';
    }
  } else for (const s of STRIPS) if (pc.parts[s]) plan[s] = null;
  const next = fits({});
  if (!next) return null;
  Object.assign(next, { tidy: true, glow: { color: t.light ? pick(t.light, rng) : 'Ice white', effect: t.effects[0], fault: '' } });
  const wish = pick(Object.keys(WISHES).filter((w) => WISHES[w].ok(next)), rng);
  return { plan, glow: next.glow, wish, score: styleOf(next, { theme, wish }).total, next };
}

const FAULTS = [
  ...['psu', 'cpu', 'ram1', 'gpu', 'ssd', 'cooler', 'board'].map((slot) => ({ slot })),
  ...['main', 'cpu', 'gpu', 'fan'].map((cable) => ({ cable })),
  { paste: true },
];
// Faults that need a liquid cooler to happen to.
// A 360 mm radiator fills the whole front, and so does any radiator in a smaller case, so nobody could see that one hanging too low.
const WET_FAULTS = [{ low: true }, { slot: 'cooler' }];
// Breaks a working PC and returns what the faulty parts are worth.
function addFaults(pc, count, level, rng) {
  const wet = part(pc, 'cooler').rad && !part(pc, 'cooler').loop;
  const possible = [...(wet ? [...WET_FAULTS, ...WET_FAULTS] : []), ...FAULTS].filter((f) => (f.cable ? pc.cables[f.cable] : f.slot !== 'board' || level >= 5) && (!f.low || (part(pc, 'cooler').rad !== 360 && rank(part(pc, 'case')) === 2 && !pc.parts.fan1 && !pc.parts.fan2)));
  let cost = 0;
  for (let n = 0; n < count; n++) {
    const [f] = possible.splice(Math.floor(rng() * possible.length), 1);
    if (!f) break;
    if (f.low) pc.parts.cooler.at = 'low';
    if (f.slot && !pc.parts[f.slot].broken) { pc.parts[f.slot].broken = true; cost += part(pc, f.slot).price; }
    if (f.cable) delete pc.cables[f.cable];
    if (f.paste) pc.paste = false;
  }
  return cost;
}
const priceOf = (item) => (item.kb ? KB.costOf(item.kb) : PARTS[item.id].price); // a keyboard you built is worth what went into it
export const partsCost = (pc) => SLOT_IDS.reduce((sum, s) => sum + (pc.parts[s] ? priceOf(pc.parts[s]) : 0), 0);
const planCost = (plan) => Object.values(plan).reduce((sum, id) => sum + (PARTS[id]?.price || 0), 0);
const round5 = (n) => Math.ceil(n / 5) * 5;
const specsGb = (gb) => (gb >= 1000 ? `${gb / 1000} TB` : `${gb} GB`);

// The cooler that does most for this PC, along with any other parts, or null when none will fit.
function coolest(pc, level, more = {}) {
  let best = null;
  for (const cooler of idsOf('cooler', level).filter(everyday)) {
    const plan = { cooler, ...more }; const next = withParts(pc, plan);
    if (next && (!best || temperature(next) < best.temp)) best = { plan, temp: temperature(next) };
  }
  return best;
}
// A processor with a good deal more of something, and whatever has to change along with it.
function newChip(pc, level, rng, key, goal, more) {
  const now = part(pc, 'cpu');
  const options = [];
  for (const cpu of idsOf('cpu', level)) {
    const p = PARTS[cpu];
    if (p[key] < now[key] * more || p.speed < now.speed) continue;
    let plan = { cpu };
    if (p.socket !== now.socket) {
      const board = idsOf('board', level).filter((id) => PARTS[id].socket === p.socket && rank(PARTS[id]) <= rank(part(pc, 'case')) && PARTS[id].fans >= FAN_SLOTS.filter((s) => pc.parts[s]).length)[0];
      const stick = board && (PARTS[board].ram === part(pc, 'ram1').ram ? pc.parts.ram1.id : idsOf('ram', level).find((id) => PARTS[id].ram === PARTS[board].ram && PARTS[id].gb >= part(pc, 'ram1').gb));
      if (!stick) continue;
      plan = { cpu, board, ...(stick === pc.parts.ram1.id ? {} : { ram1: stick, ...(pc.parts.ram2 ? { ram2: stick } : {}) }) };
      if (p.socket === 'F3' && !part(pc, 'cooler').wide) plan.cooler = idsOf('cooler', level).filter((id) => everyday(id) && PARTS[id].wide).find((id) => withParts(pc, { ...plan, cooler: id }));
    }
    if (withParts(pc, plan)) options.push(plan);
  }
  if (!options.length) return null;
  const plan = pick(options, rng);
  return { words: { goal: PARTS[plan.cpu][key], name: now.name }, pay: 120 + (plan.board ? 70 : 0) + planCost(plan) * 1.06, plan, goals: { [goal]: PARTS[plan.cpu][key] } };
}
// Each job changes the PC and says what the customer wants. `plan` is one set of parts that is known to work,
// so no customer ever asks for the impossible. `gear` is what the shop must own before anybody brings one in, and `keep` the slot
// of a part that stays the customer's, wherever it is. Returning null means this PC does not suit the job.
const JOBS = {
  virus: { level: 1, xp: 40, days: 2, make(pc) { pc.virus = true; return { pay: 70, goals: { virus: true } }; } },
  dust: { level: 1, xp: 45, days: 2, make(pc) { pc.dust.fill(true); return { pay: 80, goals: { clean: true } }; } },
  ram: { level: 1, xp: 55, days: 3, make(pc) {
    delete pc.parts.ram2;
    const now = part(pc, 'ram1');
    return { words: { now: now.gb, goal: now.gb * 2 }, pay: 60 + now.price * 1.2, plan: { ram2: pc.parts.ram1.id }, goals: { ram: now.gb * 2 } };
  } },
  storage: { level: 2, xp: 60, days: 3, make(pc, level, rng) {
    const bigger = idsOf('ssd', level).filter((id) => PARTS[id].gb > part(pc, 'ssd').gb);
    if (!bigger.length) return null;
    const id = pick(bigger, rng);
    return { words: { goal: specsGb(PARTS[id].gb) }, pay: 65 + PARTS[id].price * 1.1, plan: { ssd: id }, goals: { storage: PARTS[id].gb } };
  } },
  tuneup: { level: 2, xp: 75, days: 2, make(pc) { pc.virus = true; pc.dust.fill(true); return { pay: 135, goals: { virus: true, clean: true } }; } },
  replace: { level: 2, xp: 70, days: 3, make(pc, level, rng) {
    const slot = pick(['gpu', 'psu', 'ssd', 'cooler'], rng);
    pc.parts[slot].broken = true;
    const p = part(pc, slot);
    return { words: { part: SLOTS[slot].name, name: p.name }, pay: 75 + p.price * 1.1, plan: { [slot]: pc.parts[slot].id } };
  } },
  diagnose: { level: 2, xp: 100, days: 3, make(pc, level, rng) {
    const refund = addFaults(pc, 1, level, rng);
    const { light } = boot(pc);
    return { mail: light === 'cpu' ? 'cpuLight' : light, pay: 120, refund, vague: true };
  } },
  hot: { level: 3, xp: 90, days: 3, make(pc, level) {
    const start = withParts(pc, { cooler: 'puck' });
    if (!start) return null;
    Object.assign(pc, { parts: start.parts, cables: start.cables });
    for (const s of ['fan2', 'fan3']) { delete pc.parts[s]; delete pc.cables[ledKey(s)]; }
    if (!boot(pc).ok) return null; // hot, but still alive
    const best = coolest(pc, level, part(pc, 'board').fans > 1 ? { fan2: 'breeze' } : {});
    const goal = best && best.temp + 3;
    if (!best || temperature(pc) - goal < 6) return null;
    return { words: { goal }, pay: 95 + planCost(best.plan) * 1.15, plan: best.plan, goals: { temp: goal } };
  } },
  loud: { level: 3, xp: 95, days: 3, make(pc, level) {
    const start = withParts(pc, { cooler: 'puck' });
    if (!start) return null;
    Object.assign(pc, { parts: start.parts, cables: start.cables });
    const quietest = (type, list = idsOf(type, level)) => list.sort((a, b) => PARTS[a].noise - PARTS[b].noise);
    const plan = {};
    for (const s of FAN_SLOTS) if (pc.parts[s]) [plan[s]] = quietest('fan');
    // Silent coolers cannot cope with much heat, so nobody gets promised one.
    plan.cooler = quietest('cooler').filter((id) => everyday(id) && PARTS[id].noise).find((id) => withParts(pc, { ...plan, cooler: id }));
    const next = plan.cooler && withParts(pc, plan);
    const goal = next && noise(next) + 1;
    if (!next || noise(pc) - goal < 3) return null;
    return { words: { goal }, pay: 100 + planCost(plan) * 1.15, plan, goals: { noise: goal } };
  } },
  cpu: { level: 3, xp: 130, days: 4, make: (pc, level, rng) => newChip(pc, level, rng, 'speed', 'cpu', 1.2) },
  cores: { level: 5, xp: 150, days: 4, make: (pc, level, rng) => newChip(pc, level, rng, 'cores', 'cores', 1.5) },
  case: { level: 3, xp: 150, days: 4, make(pc, level, rng) {
    const options = idsOf('case', level).filter((id) => PARTS[id].look > part(pc, 'case').look && withParts(pc, { case: id }));
    if (!options.length) return null;
    const id = pick(options, rng);
    return { words: { goal: '★'.repeat(PARTS[id].look) }, pay: 190 + PARTS[id].price * 1.1, plan: { case: id }, goals: { look: PARTS[id].look } };
  } },
  build: { level: 3, xp: 160, days: 5, make(pc, level, rng) {
    const plan = randomPc(level, rng, false);
    const goals = { score: Math.floor((benchmark(plan) * 0.95) / 50) * 50, ram: ramGb(plan), storage: part(plan, 'ssd').gb };
    const ids = Object.fromEntries(SLOT_IDS.filter((s) => plan.parts[s]).map((s) => [s, plan.parts[s].id]));
    if (level >= 5 && rng() < 0.4) goals.noise = noise(plan) + 1;
    else if (level >= 5 && rng() < 0.6) {
      const theme = pick(Object.keys(THEMES), rng); const look = restyle(plan, theme, level, rng);
      if (look?.score >= 65) {
        Object.assign(ids, look.plan);
        for (const s of Object.keys(ids)) if (!ids[s]) delete ids[s];
        Object.assign(goals, { style: { theme, wish: look.wish }, score: Math.floor((benchmark(look.next) * 0.95) / 50) * 50, ram: ramGb(look.next) });
        return { mail: 'showpiece', words: styleWords(theme, look.wish), pay: planCost(ids) * 1.03 + 260, plan: ids, glow: look.glow, goals, fresh: true };
      }
    }
    return { pay: partsCost(plan) * 1.03 + 180, plan: ids, goals, fresh: true };
  } },
  double: { level: 4, xp: 150, days: 4, make(pc, level, rng) { return { refund: addFaults(pc, 2, level, rng), pay: 190, vague: true }; } },
  score: { level: 4, xp: 130, days: 4, make(pc, level, rng) {
    const options = idsOf('gpu', level).filter(everyday).map((id) => [id, withParts(pc, { gpu: id })]).filter(([, next]) => next && benchmark(next) > benchmark(pc) * 1.1);
    if (!options.length) return null;
    const [gpu, next] = pick(options, rng);
    const goal = Math.floor((benchmark(next) * 0.98) / 50) * 50;
    return { words: { now: benchmark(pc).toLocaleString('en-US'), goal: goal.toLocaleString('en-US') }, pay: 110 + PARTS[gpu].price * 1.08, plan: { gpu }, goals: { score: goal } };
  } },
};
// How people talk about keyboards who do not know the words.
const KEY_WORDS = { deep: 'like the door of an expensive car', bright: 'like rain on a tin roof', quiet: 'like nothing at all', loud: 'like I mean every word', smooth: 'nothing in the way', bump: 'a little step I can feel', click: 'a click for every letter' };
// What people want from the things on their desk. `text` is how they say it, and `name` how the ticket puts it.
export const DESK_WISHES = {
  hush: { slot: 'keyboard', name: 'A keyboard nobody else can hear', text: 'a keyboard that will not wake a baby', ok: (p) => KB.voice(p.kb).loud <= 28 }, clicky: { slot: 'keyboard', name: 'A keyboard that clicks', text: 'a keyboard that answers back', ok: (p) => KB.voice(p.kb).kind === 'click' },
  numbers: { slot: 'keyboard', name: 'A keyboard with a number pad', text: 'a keyboard for somebody who adds things up', ok: (p) => p.kb.size === 'full' }, little: { slot: 'keyboard', name: 'A keyboard of 75% or smaller', text: 'a keyboard that leaves room for a plate', ok: (p) => ['k75', 'k65', 'k60', 'k40'].includes(p.kb.size) },
  feather: { slot: 'mouse', name: 'A mouse of 60 g or less', text: 'a mouse I will forget I am holding', ok: (p) => p.grams <= 60 }, wrist: { slot: 'mouse', name: 'A mouse that is kind to the wrist', text: 'a mouse that does not hurt', ok: (p) => p.upright }, silent: { slot: 'mouse', name: 'A mouse with quiet buttons', text: 'a mouse for the library', ok: (p) => p.quiet }, loose: { slot: 'mouse', name: 'A mouse without a wire', text: 'a mouse the cat cannot pull off the desk', ok: (p) => p.wireless },
  talk: { slot: 'headset', name: 'Headphones with a microphone', text: 'headphones I can shout at my friends with', ok: (p) => p.mic }, alone: { slot: 'headset', name: 'Headphones that keep the world out', text: 'headphones that make the office go away', ok: (p) => p.block }, airy: { slot: 'headset', name: 'Open headphones', text: 'headphones that sound like sitting in the room with the band', ok: (p) => p.open }, light: { slot: 'headset', name: 'Headphones of 260 g or less', text: 'headphones I can wear until midnight', ok: (p) => p.grams <= 260 },
};
const styleWords = (theme, wish) => ({ theme: THEMES[theme].name, words: THEMES[theme].words, wish: WISHES[wish]?.text || 'something nice inside' });
// Fits a filled water loop to a PC that can hold one.
function giveLoop(pc) {
  const start = withParts(pc, { cooler: 'tidepool', fan3: null });
  if (!start) return false;
  Object.assign(pc, { parts: start.parts, cables: start.cables, coolant: { ...start.coolant, color: 'pink' } });
  pc.parts.cooler.used = true;
  return true;
}
Object.assign(JOBS, {
  style: { level: 4, xp: 140, days: 4, make(pc, level, rng) {
    const theme = pick(Object.keys(THEMES), rng);
    const look = restyle(pc, theme, level, rng);
    if (!look || look.score < 65 || !Object.keys(look.plan).length || styleOf(pc, { theme, wish: look.wish }).total >= 60) return null;
    return { words: styleWords(theme, look.wish), pay: 170 + planCost(look.plan) * 1.1, plan: look.plan, glow: look.glow, goals: { style: { theme, wish: look.wish } } };
  } },
  lights: { level: 4, xp: 80, days: 3, make(pc, level, rng) {
    const strip = pick(['glowline', 'glowline', 'silk'].filter((id) => PARTS[id].level <= level), rng);
    if (!strip) return null;
    for (const s of ['strip1', 'strip2']) pc.parts[s] = fitted(strip, s, true);
    if (ledSlots(pc).some((s) => PARTS[pc.parts[s].id].plug === 5 && whyNoPlug(pc, s))) return null;
    plugAll(pc);
    if (lighting(pc).over) return null;
    const fault = pick(['odd', 'half', 'plug'], rng);
    if (fault === 'plug') delete pc.cables[ledKey('strip2')]; else pc.glow.fault = fault;
    return { mail: `lights-${fault}`, pay: 95, goals: { lights: true } };
  } },
  liquid: { level: 5, xp: 120, days: 4, make(pc, level, rng) {
    if (part(pc, 'cooler').rad) return null;
    const options = idsOf('cooler', level).filter((id) => PARTS[id].rad && everyday(id)).flatMap((id) => [{ cooler: id }, { cooler: id, fan3: null }]).filter((plan) => withParts(pc, plan));
    if (!options.length) return null;
    const plan = pick(options, rng);
    return { words: { name: part(pc, 'cooler').name }, pay: 130 + planCost(plan) * 1.12, plan, goals: { liquid: true } };
  } },
  loop: { level: 8, xp: 260, days: 6, make(pc) {
    const plan = [{ cooler: 'tidepool' }, { cooler: 'tidepool', fan3: null }].find((p) => withParts(pc, p));
    return plan ? { pay: 750 + 550, plan, goals: { loop: true } } : null;
  } },
  loopfix: { level: 8, xp: 150, days: 5, make(pc, level, rng) {
    if (!giveLoop(pc)) return null;
    const murky = rng() < 0.5;
    if (murky) pc.coolant.murky = true; else { pc.parts.cooler.screws[4 + Math.floor(rng() * 3)] = false; pc.coolant.level = 2; }
    pc.coolant.tested = false;
    return { mail: murky ? 'loop-murky' : 'loop-leak', pay: 240, goals: { loop: true } };
  } },
  // Two jobs without a PC: things for the desk, and a keyboard built to order. They only come by mail.
  desk: { level: 2, xp: 60, days: 3, mail: true, make(pc, level, rng) {
    const all = Object.entries(DESK_WISHES).filter(([, w]) => idsOf(w.slot, level).some((id) => w.ok(PARTS[id]))).map(([id]) => id); const want = {}; const plan = {};
    for (let n = 1 + Math.floor(rng() * 3); n > 0; n--) { const id = pick(all, rng); want[DESK_WISHES[id].slot] = id; }
    for (const [slot, id] of Object.entries(want)) [plan[slot]] = idsOf(slot, level).filter((x) => DESK_WISHES[id].ok(PARTS[x])).sort((a, b) => PARTS[a].price - PARTS[b].price);
    const list = Object.values(want).map((id) => DESK_WISHES[id].text);
    return { words: { list: list.length > 1 ? `${list.slice(0, -1).join(', ')}, and ${list.at(-1)}` : list[0] }, pay: 65 + 20 * list.length + planCost(plan) * 1.12, plan, goals: { desk: want }, fresh: true };
  } },
  keys: { level: 2, gear: 'keymat', xp: 110, days: 5, mail: true, make(pc, level, rng) {
    const [sound, feel] = pick([['deep', 'smooth'], ['deep', 'smooth'], ['deep', 'bump'], ['deep', 'click'], ['bright', 'smooth'], ['bright', 'bump'], ['bright', 'click'], ['quiet', 'smooth'], ['quiet', 'bump'], ['loud', 'click']], rng);
    const [sizes, size] = pick([[['k60', 'k40'], 'My desk is tiny, so no arrows and no extras'], [['k65', 'k75'], 'Small, but I need the arrows'], [['tkl', 'k75'], 'I want the top row, but no number pad'], [['full'], 'I work with numbers, so all the keys'], [['split'], 'My wrists hurt, so something that meets my hands']], rng);
    const want = { sizes, sound, feel, ...(rng() < 0.4 ? { colour: pick(Object.keys(KB.COLOURWAYS), rng) } : {}) }; const { kb, cost } = KB.cheapest(want);
    return { words: { sound: KEY_WORDS[sound], feel: KEY_WORDS[feel], size, colour: want.colour ? ` And the colours of ${KB.COLOURWAYS[want.colour].name.toLowerCase()}, please.` : '' }, pay: 130 + cost * 1.1, upfront: cost, goals: { keys: want }, best: kb, fresh: true };
  } },
  // Everything moves to a smaller case, and whatever does not fit there is replaced by something at least as good.
  shrink: { level: 5, xp: 190, days: 5, make(pc, level, rng) {
    const from = rank(part(pc, 'case')); if (!from) return null;
    const size = SIZES[from === 1 ? 0 : Math.floor(rng() * 2)]; const now = (s) => part(pc, s); const best = [];
    const cheap = (type, ok) => idsOf(type, level).filter((id) => everyday(id) && ok(PARTS[id])).sort((a, b) => PARTS[a].price - PARTS[b].price);
    const own = (s, others) => [pc.parts[s].id, ...others.filter((id) => id !== pc.parts[s].id)]; // their own part first, if it can stay
    const boards = own('board', cheap('board', (p) => p.socket === now('board').socket && p.ram === now('board').ram));
    const psus = own('psu', cheap('psu', (p) => p.watts >= load(pc))); const coolers = own('cooler', cheap('cooler', (p) => p.resist <= 0.36)); const gpus = own('gpu', cheap('gpu', (p) => p.speed >= now('gpu').speed));
    for (const box of cheap('case', (p) => sizeOf(p) === size)) {
      const bare = { fan1: pc.parts.fan1?.id || 'whiff', fan2: null, fan3: null };
      const trial = emptyPc(); trial.parts.case = { id: box }; const fits = (slot, id) => !whyNotFit(trial, id, slot);
      const board = boards.find((id) => fits('board', id)); if (!board) continue; trial.parts.board = { id: board }; trial.parts.cpu = pc.parts.cpu;
      const found = psus.filter((id) => fits('psu', id)).flatMap((psu) => gpus.slice(0, 4).map((gpu) => ({ psu, gpu }))).flatMap((x) => coolers.filter((id) => fits('cooler', id)).slice(0, 4).map((cooler) => ({ ...bare, ...x, case: box, board, cooler }))).find((plan) => withParts(pc, plan));
      if (found) best.push(Object.fromEntries(Object.entries(found).filter(([s, id]) => id !== (pc.parts[s]?.id ?? null))));
    }
    if (!best.length) return null;
    const plan = pick(best, rng);
    return { words: { size: size === 'ITX' ? 'as small as they come' : 'a good deal smaller' }, pay: 240 + planCost(plan) * 1.06, plan, goals: { size } };
  } },
  // The part itself has to be saved, so buying another is no way out.
  mend: { level: 4, gear: 'solder', xp: 170, days: 4, make(pc, level, rng) {
    const slot = pick(['gpu', 'gpu', 'board'], rng); burn(pc.parts[slot], rng);
    return { words: { part: SLOTS[slot].name, name: part(pc, slot).name }, pay: slot === 'board' ? 290 : 240, keep: slot, goals: { mend: slot } };
  } },
  rescue: { level: 5, gear: 'rig', xp: 180, days: 4, make(pc) {
    const { id } = pc.parts.ssd; pc.parts.ssd.broken = true;
    return { words: { name: PARTS[id].name }, pay: 240 + PARTS[id].price * 1.1, plan: { ssd: id }, keep: 'ssd', goals: { files: true } };
  } },
  // The goal is two steps short of what the chips can do, and somebody has to pay for the cooling.
  tune: { level: 6, gear: 'tuner', xp: 190, days: 4, make(pc, level, rng) {
    const limit = 6 + Math.floor(rng() * 10); const pushed = { ...pc, tune: limit - 1 };
    const now = withParts(pushed, {}); const best = coolest(pushed, level);
    if (!now && !best) return null;
    const enough = now && (!best || temperature(now) - best.temp < 6); const plan = enough ? {} : best.plan;
    const goals = { same: true, score: Math.floor(benchmark({ ...pc, tune: limit - 2 }) / 50) * 50, temp: (enough ? temperature(now) : best.temp) + 3 };
    if (goals.score <= benchmark(pc)) return null;
    pc.limit = limit;
    return { words: { goal: goals.score.toLocaleString('en-US'), temp: goals.temp }, pay: 250 + planCost(plan) * 1.15, plan, goals };
  } },
});
export const JOB_TYPES = Object.keys(JOBS);
// The jobs people bring to a shop of this level, with this gear.
export const openJobs = (state) => JOB_TYPES.filter((t) => JOBS[t].level <= levelOf(state) && (!JOBS[t].gear || hasFitting(state, JOBS[t].gear)));
const CAN_RUSH = ['virus', 'dust', 'tuneup', 'diagnose', 'replace'];

function chooseCustomer(state, type, rng) {
  const around = [...state.inbox, ...state.jobs, ...state.pickups, ...state.callers.map((c) => c.job)].map((j) => j.name);
  const regulars = Object.keys(REGULARS).filter((n) => REGULARS[n].likes.includes(type) && !around.includes(n) && (state.regulars[n]?.bad || 0) < 2);
  if (regulars.length && rng() < 0.4) return pick(regulars, rng);
  return pick(NAMES.filter((n) => !around.includes(n)), rng);
}

const goalsWithoutPc = ({ goals }) => !!(goals.desk || goals.keys);
const brokenSlots = (pc) => SLOT_IDS.filter((s) => pc.parts[s]?.broken);

export function makeJob(state, type, rng = Math.random, canRush = false, inPerson = false, from = '') {
  const level = levelOf(state);
  for (;;) {
    const pc = randomPc(level, rng);
    const made = JOBS[type].make(pc, level, rng);
    if (!made) { if (rng() < 0.01) type = 'virus'; continue; } // nothing suitable at this level: fall back
    const { fresh, words = {}, mail = type, keep, upfront = 0, ...rest } = made;
    const work = fresh ? emptyPc() : pc;
    for (const p of Object.values(work.parts)) p.used = true;
    const before = Object.fromEntries(SLOT_IDS.filter((s) => work.parts[s]).map((s) => [s, work.parts[s].id]));
    const name = from || chooseCustomer(state, type, rng);
    const fill = (text) => text.replace(/\{(\w+)\}/g, (_, w) => words[w]);
    let [subject, text] = pick(EMAILS[mail], rng).map(fill);
    const job = { id: state.nextId++, type, name, subject, goals: {}, refund: 0, plan: {}, ...rest, days: JOBS[type].days, xp: JOBS[type].xp, arrived: state.day, pc: work, before, brokenBefore: brokenSlots(work) };
    if (keep) work.parts[keep].keep = job.id;
    job.deposit = planCost(job.plan) + upfront;
    job.pay = round5(job.pay + Math.max(0, job.pay - job.deposit) * appeal(state) * APPEAL_PAY);
    const today = DAYS[state.event?.id];
    if (today?.types.includes(type)) job.pay = round5(job.pay + (job.pay - job.deposit) * today.extra);
    if (canRush && level >= 2 && CAN_RUSH.includes(type) && rng() < 0.35) {
      job.rush = { by: pick([12, 13, 14, 15, 16], rng) * 60, extra: round5((job.pay - job.deposit) * 0.4) };
      job.days = 0;
      text += ` I need it back today by ${clockText(job.rush.by)}. I will pay extra.`;
    }
    const known = REGULARS[name];
    if (known) {
      const last = state.regulars[name]?.last;
      text = [known.hello, last && (last >= 4 ? known.warm : known.cold), text, !inPerson && known.bye].filter(Boolean).join(' ');
    }
    job.text = text;
    job.messy = !goalsWithoutPc(job) && neatness(work) < 1;
    if (inPerson) job.inPerson = true;
    return job;
  }
}
export const clockText = (minutes) => `${Math.floor(minutes / 60)}:${String(Math.floor(minutes % 60)).padStart(2, '0')}`;

// Nothing that matters may be swapped for something weaker, except where the job asks for a change.
function keptValue({ pc, before, goals }) {
  const old = (s) => PARTS[before[s]];
  const change = goals.style || goals.liquid || goals.loop || goals.size;
  const sum = (from, key, slots) => slots.reduce((n, s) => n + (from(s)?.[key] || 0), 0);
  const now = (s) => part(pc, s);
  const atLeast = (key, ...slots) => sum(now, key, slots) >= sum(old, key, slots);
  return (goals.style || (atLeast('price', 'strip1', 'strip2', 'strip3') && atLeast('price', 'hub') && atLeast('price', 'sleeves')))
    && atLeast('speed', 'cpu') && atLeast('speed', 'gpu') && atLeast('gb', 'ssd') && atLeast('gb', 'ram1', 'ram2')
    && (goals.noise || goals.style || goals.size || atLeast('price', 'psu'))
    && (goals.noise || goals.temp || goals.cpu || goals.cores || change || atLeast('price', 'cooler'))
    && (goals.cpu || goals.cores || goals.size || atLeast('price', 'board'))
    && (goals.look || goals.style || goals.size || atLeast('price', 'case'))
    && (goals.noise || change || FAN_SLOTS.filter((s) => pc.parts[s]).length >= FAN_SLOTS.filter((s) => before[s]).length);
}

// The checklist. `must` items decide if the PC can go back, the rest only affect the stars.
export function checklist(job) {
  const { pc, goals, before, type } = job;
  const list = [];
  const must = (text, ok) => list.push({ text, ok: !!ok, must: true });
  if (goals.desk) for (const [slot, id] of Object.entries(goals.desk)) must(DESK_WISHES[id].name, pc.parts[slot] && !pc.parts[slot].broken && DESK_WISHES[id].ok({ ...part(pc, slot), ...pc.parts[slot] }));
  if (goals.keys) for (const [text, ok] of KB.wishes(pc.parts.keyboard?.kb, goals.keys)) must(text, ok);
  if (goals.desk || goals.keys) return list; // there is no PC to look at
  if (goals.virus) must('No viruses', !pc.virus);
  if (goals.clean) must('No dust', !pc.dust.includes(true));
  if (goals.ram) must(`At least ${goals.ram} GB of memory`, ramGb(pc) >= goals.ram);
  if (goals.storage) must(`At least ${specsGb(goals.storage)} of storage`, (part(pc, 'ssd')?.gb || 0) >= goals.storage);
  if (goals.cpu) must(`Processor speed of ${goals.cpu} or more`, (part(pc, 'cpu')?.speed || 0) >= goals.cpu);
  if (goals.cores) must(`${goals.cores} cores or more`, (part(pc, 'cpu')?.cores || 0) >= goals.cores);
  if (goals.look) must(`Case with ${'★'.repeat(goals.look)} looks or better`, (part(pc, 'case')?.look || 0) >= goals.look);
  if (goals.size) must(goals.size === 'ITX' ? 'In an ITX case' : 'In a case smaller than ATX', part(pc, 'case') && rank(part(pc, 'case')) <= SIZES.indexOf(goals.size));
  if (goals.score) must(`FrameMark score of ${goals.score.toLocaleString('en-US')} or more`, pc.score >= goals.score);
  if (goals.style) { const s = styleOf(pc, goals.style).total; must(`${THEMES[goals.style.theme].name} style of 60 or more (now ${s})`, s >= 60); }
  if (goals.mend) must(`Their own ${SLOTS[goals.mend].name}, working again`, pc.parts[goals.mend]?.keep === job.id && !pc.parts[goals.mend].broken);
  if (goals.files) must('All their files, on a drive that works', pc.parts.ssd?.files && !pc.parts.ssd.broken);
  if (goals.same) must('The same processor and graphics card', ['cpu', 'gpu'].every((s) => pc.parts[s]?.id === before[s]));
  if (goals.lights) must('Every light working, and in step', !pc.glow.fault && !lighting(pc).dark && lighting(pc).lit.length);
  if (goals.liquid) must('Liquid cooling fitted', part(pc, 'cooler')?.rad);
  if (goals.loop) { must('Cooled by a water loop', part(pc, 'cooler')?.loop); must('Loop left full overnight without a drip', pc.coolant.tested); }
  if (goals.temp) must(`${goals.temp} °C or cooler`, pc.verified && temperature(pc) <= goals.temp);
  if (goals.noise) must(`${goals.noise} dB or quieter`, pc.verified && noise(pc) <= goals.noise);
  must('Seen starting up properly', pc.verified);
  if (Object.keys(before).length) must('No part swapped for a weaker one', keptValue(job));
  must('Every screw tight', !looseScrews(pc));
  must('Side panel on', pc.panel.on);
  if (!goals.clean && Object.keys(before).length) list.push({ text: 'Extra star: leave it free of dust', ok: !pc.dust.includes(true), must: false });
  return list;
}

// ---------- The shop ----------

export const rentOf = (state) => BILLS[levelOf(state) - 1] + (hasFitting(state, 'annex') ? 400 : 0);
export function levelOf(state) { return LEVELS.filter((xp) => state.xp >= xp).length; }
export const nextLevelXp = (state) => LEVELS[levelOf(state)] ?? null;
export const maxJobs = (state) => (owns(state, 'shelf') ? 5 : 3) + (hasFitting(state, 'bench2') ? 1 : 0) + (hasFitting(state, 'annex') ? 2 : 0);
export const jobDays = (state, job) => job.days + (owns(state, 'patience') && !job.rush ? 1 : 0);
export const daysLeft = (state, job) => job.due - state.day;
export const rushMissed = (state, job) => !!job.rush && (state.day > job.arrived || state.time > job.rush.by);
export const sellPrice = (state, item) => Math.round(priceOf(item) * (!item.used ? 0.8 : owns(state, 'salvage') ? 0.4 : 0.25));
export const partPrice = (state, id) => Math.round(PARTS[id].price * (owns(state, 'bulk') ? 0.95 : 1) * (1 - (DAYS[state.event?.id]?.off || 0)));
export const deliveryPrice = (state, speed) => (!owns(state, 'trade') ? DELIVERY[speed].price : speed === 'slow' ? 0 : DELIVERY[speed].price / 2);

export function newGame(rng = Math.random, relaxed = false) {
  const state = { v: 2, relaxed, day: 1, time: OPEN, cash: 300, xp: 0, ratings: [], regulars: {}, notes: [], inbox: [], jobs: [], market: [], items: [], orders: [], tools: [], fit: newFit(), display: [], bench: null, nextId: 1, today: { cash: 300, done: 0 }, ...newName() };
  for (const type of ['virus', 'dust', 'ram']) state.inbox.push(makeJob(state, type, rng));
  planCallers(state, rng);
  return state;
}

// Parts can leave the game in an update. PCs and stock that use one go too, so the rest of the shop still opens.
function dropUnknown(state) {
  const whole = ({ pc }) => Object.values(pc.parts).every((p) => PARTS[p.id]);
  for (const list of ['inbox', 'jobs', 'market']) state[list] = state[list].filter(whole);
  state.callers = state.callers.filter((c) => whole(c.job));
  state.items = state.items.filter((i) => PARTS[i.id]);
  for (const i of state.items) if (i.keep && !state.jobs.some((j) => j.id === i.keep)) delete i.keep; // its owner is long gone
  state.orders = state.orders.filter((id) => PARTS[id]);
  state.fit ??= newFit(); // shops saved before they could be done up
  state.display = (state.display || []).filter(whole);
  state.fit.owned = state.fit.owned.filter((id) => FITTINGS[id]);
  for (const kind of Object.keys(LOOKS)) if (FITTINGS[state.fit[kind]]?.kind !== kind) state.fit[kind] = newFit()[kind];
  if (!DAYS[state.event?.id]) state.event = null;
  if (!(state.school?.by > 0)) state.school = null;
  if (!state.jobs.some((j) => j.id === state.bench)) state.bench = state.jobs[0]?.id ?? null;
  return state;
}

// Carries a shop from an older version over. Jobs in progress are lost, because the PCs in them have changed.
export function upgradeSave(old, rng = Math.random) {
  if (old?.v === 2) {
    // Shops saved before people came in have earned their name already.
    for (const [key, value] of Object.entries(newName(old.ratings))) old[key] ??= value;
    old.tally = { ...newName().tally, ...old.tally }; // newer counts start from nothing
    // Shops saved before lights and water loops existed have PCs without those fields.
    for (const j of [...old.inbox, ...old.jobs, ...old.market]) {
      const blank = emptyPc();
      for (const key of ['tidy', 'glow', 'coolant']) j.pc[key] ??= blank[key];
      if (j.type && !['flip', 'free'].includes(j.type)) j.brokenBefore ??= brokenSlots(j.pc);
      if (j.school === true) j.school = old.school?.by ?? 0; // from before school PCs knew their order
    }
    return dropUnknown(old);
  }
  if (old?.v !== 1) return null;
  const { day, cash, xp, ratings, tools, items, orders } = old;
  const state = { ...newGame(rng), day, cash, xp, ratings, tools, items, orders, today: { cash, done: 0 }, ...newName(ratings) };
  dropUnknown(state);
  state.inbox = [];
  for (const type of ['virus', 'dust', 'ram']) state.inbox.push(makeJob(state, type, rng));
  planCallers(state, rng);
  return state;
}

// ---------- Free build ----------

export const FREE_PCS = 8; // one on each bench and six on the shelf
// A workshop with everything in it and nobody waiting. It is a shop like any other, so the bench, the room and the files all work the same.
export function newFree(rng = Math.random) {
  const state = { ...newGame(rng, true), free: true, xp: LEVELS.at(-1), cash: 0, inbox: [], callers: [], tools: Object.keys(TREE), notes: [...Object.keys(NOTES), ...Object.keys(SYMPTOMS).map((s) => `fault:${s}`)] };
  state.fit = { ...newFit(), owned: Object.keys(FITTINGS).filter((id) => FITTINGS[id].price) };
  addFree(state);
  return state;
}
// Puts another PC on the bench: an empty one, unless it is given one. Says why when there is no room.
export function addFree(state, pc = emptyPc(), name = '') {
  if (state.jobs.length >= FREE_PCS) return 'There is no room for another PC. Take one apart first.';
  const id = state.nextId++;
  let n = 1; while (state.jobs.some((j) => j.name === `Build ${n}`)) n++;
  state.jobs.push({ id, type: 'free', name: name || `Build ${n}`, subject: '', text: '', goals: {}, before: {}, plan: {}, pay: 0, refund: 0, deposit: 0, xp: 0, due: null, pc });
  state.bench = id;
  return '';
}
export function scrapFree(state, job) { dropJob(state, job); if (!state.jobs.length) addFree(state); }
export function takeFromWindow(state, i) {
  const { pc, subject } = state.display[i];
  const why = addFree(state, pc, subject);
  if (!why) state.display.splice(i, 1);
  return why;
}
// A finished PC in one of the themes, to start from or just to look at.
export function surprisePc(rng = Math.random) {
  for (;;) {
    const look = restyle(randomPc(LEVELS.length, rng, false), pick(Object.keys(THEMES), rng), LEVELS.length, rng);
    if (look && look.score >= 70) return Object.assign(look.next, { on: false, verified: true, panel: { on: true, screws: [true, true] } });
  }
}

// ---------- Shop files ----------

export const toFile = (state) => JSON.stringify({ firstBoot: 1, shop: state });
// Opens a shop file, or returns null. Files get passed around, so nothing in one is trusted: the game writes its text straight
// into the page, and no real shop holds a character that could turn text into something else there.
export function fromFile(text, rng = Math.random) {
  const plain = (v, deep = 0) => {
    if (typeof v === 'string') return v.length < 3000 && !/[<>"`]/.test(v);
    if (v === null || typeof v !== 'object') return true;
    return deep < 14 && Object.entries(v).every(([key, x]) => key !== '__proto__' && plain(key) && plain(x, deep + 1));
  };
  const kind = (v) => (Array.isArray(v) ? 'list' : v === null ? 'none' : typeof v);
  try {
    if (text.length > 3e6) return null;
    const { firstBoot, shop } = JSON.parse(text);
    if (firstBoot !== 1 || shop?.v !== 2 || !plain(shop)) return null;
    const model = newGame(rng);
    for (const key of Object.keys(model)) if (!['bench', 'event', 'school'].includes(key) && kind(shop[key]) !== kind(model[key])) return null;
    const state = upgradeSave(shop, rng);
    const shaped = (list, shape) => list.every((x) => Object.entries(shape).every(([key, type]) => typeof x?.[key] === type));
    if (!shaped(state.mails, { id: 'number', day: 'number', kind: 'string', from: 'string', subject: 'string', text: 'string' }) || !shaped(state.ledger, { day: 'number', amount: 'number', kind: 'string', text: 'string' })
      || !shaped(state.reviews, { day: 'number', stars: 'number', name: 'string', text: 'string' }) || !state.reviews.every((r) => [1, 2, 3, 4, 5].includes(r.stars))
      || !shaped(state.market, { id: 'number', price: 'number', arrived: 'number', seller: 'string', note: 'string' }) || !state.market.every(({ pc }) => WHOLE.every((s) => pc.parts[s])) || !shaped(state.display, { subject: 'string' })
      || !shaped([...state.inbox, ...state.callers.map((c) => c.job)], { subject: 'string', days: 'number', arrived: 'number' })) return null;
    // A scan that makes no sense is forgotten, and can be run again.
    for (const { pc } of [...state.inbox, ...state.jobs, ...state.market, ...state.callers.map((c) => c.job)]) if (pc.found && !(Array.isArray(pc.found) && shaped(pc.found, { name: 'string', where: 'string', opened: 'string', own: 'boolean' }))) pc.found = null;
    for (const key of ['tally', 'today']) for (const part of Object.keys(model[key])) if (typeof state[key][part] !== 'number') return null;
    // Every PC has to be one the game can work with.
    for (const job of [...state.inbox, ...state.jobs, ...state.callers.map((c) => c.job)]) { checklist(job); boot(job.pc); if (typeof job.id !== 'number' || typeof job.pay !== 'number' || typeof job.text !== 'string' || typeof job.name !== 'string') return null; }
    for (const { pc } of [...state.market, ...state.display]) { boot(pc); partsCost(pc); showing(pc); }
    return state;
  } catch { return null; }
}

// ---------- Money, mail and what people say ----------

// Every dollar in or out goes through here, so the bank app can always say where it went.
function pay(state, amount, text, kind) {
  if (!amount) return;
  state.cash += amount;
  state.ledger = [...state.ledger, { day: state.day, amount, text, kind }].slice(-200);
}
function post(state, kind, from, subject, text) {
  state.mails = [...state.mails, { id: state.nextId++, day: state.day, kind, from, subject, text, read: false }].slice(-30);
}
function wordsFrom(state, { name, stars, style = 0, finale }) {
  if (finale) return FINALE[finale - 1].thanks || 'It started. I heard it start.';
  const known = REGULARS[name];
  if (known && stars !== 4) return stars === 5 ? known.joy : known.cross;
  const list = style >= 75 && stars === 5 ? REACTIONS.style : REACTIONS[stars] || REACTIONS[1];
  return list[state.ratings.length % list.length];
}
// Overnight mail: a word from someone whose PC went home, and now and then some junk.
function nightMail(state, rng) {
  const today = state.reviews.filter((r) => r.day === state.day - 1);
  const cross = today.find((r) => r.stars <= 2); const glad = today.find((r) => r.stars === 5);
  if (cross) post(state, 'person', cross.name, 'About my PC', `${cross.text} I have left a review. It is not a nice one.`);
  else if (glad && rng() < 0.5) { const [subject, text] = pick(THANKS, rng); post(state, 'person', glad.name, subject, text); }
  if (rng() < 0.35) { const [from, subject, text] = pick(SPAM, rng); post(state, 'junk', from, subject, text); }
}

// ---------- Days that are not like the others ----------

// From day 4, about one day in three is special, never two in a row, and never one of the last three again.
function planDay(state, rng) {
  const quiet = state.event !== null; state.event = null;
  if (quiet || rng() > 0.5) return;
  const level = levelOf(state);
  const could = Object.keys(DAYS).filter((id) => state.day >= DAYS[id].from && level >= DAYS[id].level && !state.pastDays.includes(id) && !(id === 'cut' && state.relaxed) && !(id === 'school' && state.school));
  if (!could.length) return;
  const id = pick(could, rng);
  state.event = { id }; state.pastDays = [...state.pastDays, id].slice(-3);
  if (id === 'cut') { const from = OPEN + 120 + Math.floor(rng() * 180); Object.assign(state.event, { from, to: from + 75 + Math.floor(rng() * 45) }); }
}
// Special days bring their own kind of trouble, most of the time.
function likely(state, open, rng) {
  const types = (DAYS[state.event?.id]?.types || []).filter((t) => open.includes(t));
  return types.length && rng() < 0.7 ? pick(types, rng) : pick(open, rng);
}
export const powerOut = (state) => state.event?.id === 'cut' && state.time >= state.event.from && state.time < state.event.to;
// Five small jobs from one customer, and a bonus when all of them are back in time.
function schoolJobs(state, rng) {
  const types = SCHOOL.types.filter((t) => JOBS[t].level <= levelOf(state));
  state.school = { done: 0, by: state.day + SCHOOL.days, bonus: 200 + 60 * levelOf(state) };
  for (let i = 1; i <= SCHOOL.pcs; i++) {
    const job = makeJob(state, pick(types, rng), rng, false, false, `${SCHOOL.name} ${i}`);
    state.inbox.push(Object.assign(job, { school: state.school.by, days: SCHOOL.days, text: `PC ${i} of ${SCHOOL.pcs}. ${job.text} There is $${state.school.bonus} extra if all ${SCHOOL.pcs} are back by the end of day ${state.school.by}.` }));
  }
}

// ---------- The scanner ----------

// An infected PC holds a handful of nasty programs, and the scanner is just as suspicious of a few files that matter to somebody.
export function scanFiles(pc, rng = Math.random) {
  if (!pc.virus) return [];
  const some = (list, n, own) => [...list].map((f) => [rng(), f]).sort((a, b) => a[0] - b[0]).slice(0, n).map(([, [name, where, opened]]) => ({ name, where, opened, own }));
  pc.found ||= [...some(JUNK, 5, false), ...some(OWN, 3, true)].sort((a, b) => a.name.localeCompare(b.name));
  return pc.found;
}
// Deletes the chosen files. The PC is clean once no junk is left. A customer who loses something of their own will notice.
export function cleanUp(job, chosen) {
  const { pc } = job; const gone = pc.found.filter((_, i) => chosen.includes(i));
  pc.found = pc.found.filter((f) => !gone.includes(f));
  const lost = gone.filter((f) => f.own).map((f) => f.name);
  if (lost.length && job.type !== 'flip') job.lost = [...(job.lost || []), ...lost];
  const left = pc.found.filter((f) => !f.own).length;
  if (!left) { pc.virus = false; pc.found = null; }
  return { gone: gone.length, lost, left };
}

// ---------- A name for yourself ----------

// Everything a shop is known for. An older shop starts from the stars it already has.
const newName = (ratings = []) => ({
  event: null, pastDays: [], school: null, ledger: [], mails: [], reviews: [], callers: [], pickups: [], goals: [], finale: 0, rep: Math.max(0, ratings.reduce((sum, stars) => sum + REP[stars], 0)),
  tally: { served: ratings.length, streak: 0, best: 0, counter: 0, rush: 0, flips: 0, style: 0, loops: 0, mend: 0, rescue: 0, tune: 0, keys: 0, neat: 0 },
});
export const rankOf = (state) => RANKS.filter((r) => state.rep >= r.at).length - 1;
// Pays out every goal that has been reached since last time, and returns them.
export function award(state) {
  const won = Object.keys(GOALS).filter((id) => !state.goals.includes(id) && GOALS[id].now(state) >= GOALS[id].of);
  for (const id of won) { state.goals.push(id); pay(state, GOALS[id].cash, `Achievement: ${GOALS[id].name}`, 'goals'); state.rep += GOAL_REP; }
  return won;
}

// ---------- The counter ----------

export const PATIENCE = 150; // minutes somebody will stand at the counter
const patience = (state) => (state.day <= 4 ? 200 : PATIENCE); // word has it that you are new
const COLLECT_IN = 4; // minutes until the customer comes for a finished PC

// One to three people a day bring a PC in themselves. More come to a shop with a name.
function planCallers(state, rng) {
  const rank = rankOf(state); const level = levelOf(state);
  // The first days bring one visitor each, and never before you have had time to look round.
  const count = state.day <= 4 ? 1 : 1 + (rng() < 0.3 + rank * 0.15 ? 1 : 0) + (rank >= 3 && rng() < 0.5 ? 1 : 0) + (DAYS[state.event?.id]?.visitors || 0);
  const open = openJobs(state).filter((t) => t !== 'build' && !JOBS[t].mail); // nobody carries in a PC that does not exist yet
  state.callers = [];
  for (let i = 0; i < count; i++) {
    const at = Math.round((state.day <= 2 ? OPEN + 120 : OPEN + 30) + ((i + rng()) * (state.day <= 2 ? 240 : 390)) / count);
    state.callers.push({ at, came: false, job: makeJob(state, likely(state, open, rng), rng, !state.relaxed && at < OPEN + 90, true) });
  }
  const ready = state.finale > 0 || (rankOf(state) === RANKS.length - 1 && level >= FINALE_LEVEL);
  if (ready && state.finale < FINALE.length && ![...state.jobs, ...state.pickups].some((j) => j.finale)) {
    state.callers.unshift({ at: OPEN + 15, came: false, job: finaleJob(state, state.finale, rng) });
  }
}
function finaleJob(state, n, rng) {
  const { type, wants, bonus, xp, days, subject, text } = FINALE[n];
  const last = n === FINALE.length - 1;
  let job; do job = makeJob(last ? { ...state, xp: 0 } : state, type, rng); while (wants && !job.goals[wants]); // his own PC is an old one
  Object.assign(job, { id: state.nextId++, name: 'R.', subject, text, xp, days, inPerson: true, finale: n + 1, pay: job.pay + bonus });
  if (last) {
    job.refund += addFaults(job.pc, 1, levelOf(state), rng);
    job.pc.virus = true; job.pc.dust.fill(true);
    Object.assign(job, { pay: 50, goals: { virus: true, clean: true }, brokenBefore: brokenSlots(job.pc) });
  }
  return job;
}

// Who is at the counter now. One person at a time: whoever is there already, then anyone collecting, then the next caller.
// `came`, `left`, `wrote` and `gone` (too much of a hurry to write) say what has just changed.
export function atCounter(state) {
  const { callers, pickups, time } = state; const news = {};
  if (callers[0]?.came && time >= callers[0].until && !state.relaxed && !callers[0].job.finale) {
    // With no room in the shop it is nobody's fault, so they write instead. Being ignored is another matter.
    if (state.jobs.length >= maxJobs(state)) news[callers[0].job.rush ? 'gone' : 'wrote'] = leaveNote(state);
    else { news.left = callers.shift().job.name; state.rep = Math.max(0, state.rep - 1); }
  }
  const first = callers[0];
  if (first?.came) return { ...news, caller: first };
  const pickup = pickups.find((p) => p.came) || pickups.find((p) => p.at <= time);
  if (pickup) { news.came = !pickup.came; pickup.came = true; return { ...news, pickup }; }
  if (first && first.at <= time) { first.came = true; first.until = time + patience(state); return { ...news, came: true, caller: first }; }
  return news;
}
export function takeCaller(state) {
  const [{ job }] = state.callers;
  state.inbox.push(job);
  const why = accept(state, job.id);
  if (why) state.inbox.pop(); else state.callers.shift();
  return why;
}
// They take the PC home and send an email about it. A rush job cannot wait that long.
export function leaveNote(state) {
  const { job } = state.callers.shift();
  if (!job.rush && !job.finale) state.inbox.push(job);
  return job.name;
}
export const refuseCaller = (state) => state.callers.shift();
export function handOver(state, pickup) {
  state.pickups.splice(state.pickups.indexOf(pickup), 1);
  return settle(state, pickup);
}

export function accept(state, id) {
  if (state.jobs.length >= maxJobs(state)) return 'Your shelf is full.';
  const i = state.inbox.findIndex((j) => j.id === id);
  if (rushMissed(state, state.inbox[i])) return 'Too late for that one. They found someone else.';
  const [job] = state.inbox.splice(i, 1);
  job.due = state.day + jobDays(state, job);
  pay(state, job.deposit, `Deposit from ${job.name}`, 'jobs'); // customers pay for parts up front, so big builds are always affordable
  state.jobs.push(job);
  state.bench ??= job.id;
  return '';
}

export function buy(state, ids, speed) {
  const total = ids.reduce((sum, id) => sum + partPrice(state, id), 0) + deliveryPrice(state, speed);
  if (state.cash - total < OVERDRAFT) return `That would take you past your ${-OVERDRAFT} dollar overdraft.`;
  pay(state, -total, `Parts & Parcel, ${ids.length} part${ids.length === 1 ? '' : 's'}`, 'parts');
  const lines = [...new Set(ids)].map((id) => `${ids.filter((x) => x === id).length} × ${PARTS[id].name}`);
  post(state, 'receipt', 'Parts & Parcel', `Your order: $${total.toLocaleString('en-US')}`, `${lines.join(', ')}. ${speed === 'fast' ? 'Already with you, we hope.' : 'It will be on your doorstep in the morning.'} Thank you for keeping us in cardboard.`);
  if (speed === 'fast') state.items.push(...ids.map((id) => ({ id, broken: false, used: false })));
  else state.orders.push(...ids);
  return '';
}

export function sell(state, item) {
  if (item.keep) return; // it is not yours
  pay(state, sellPrice(state, item), `Sold ${PARTS[item.id].name}`, 'parts');
  state.items.splice(state.items.indexOf(item), 1);
}

// ---------- The upgrade tree ----------

// One point for each level gained, then one for every 1,000 experience after the last level.
const TOP = LEVELS.at(-1);
export function skillPoints(state) {
  const earned = levelOf(state) - 1 + Math.max(0, Math.floor((state.xp - TOP) / 1000));
  return earned - state.tools.filter((id) => TREE[id] && !TREE[id].price).length;
}
// What still stands in the way of an upgrade, or '' when it can be had now.
export function whyNotUpgrade(state, id) {
  const { price, level, needs } = TREE[id];
  if (owns(state, id)) return 'You have this already.';
  if (needs && !owns(state, needs)) return `Needs ${TREE[needs].name}`;
  if (!price) return skillPoints(state) > 0 ? '' : 'Needs a skill point';
  if (levelOf(state) < level) return `Needs level ${level}`;
  return state.cash < price ? 'You cannot afford that yet' : '';
}
export function upgrade(state, id) {
  const why = whyNotUpgrade(state, id);
  if (why) return why;
  pay(state, -(TREE[id].price || 0), TREE[id].name, 'shop');
  state.tools.push(id);
  return '';
}

// ---------- Building a keyboard ----------

// Buys everything that goes into one, and puts it together. In free build it lands on the bench at once.
export function buildKeyboard(state, kb) {
  const cost = KB.costOf(kb); const item = { id: 'custom', broken: false, used: false, kb: { ...kb, mods: [...kb.mods] } };
  if (!state.free) { if (state.cash - cost < OVERDRAFT) return `That would take you past your ${-OVERDRAFT} dollar overdraft.`; pay(state, -cost, 'Keyboard parts', 'parts'); }
  state.items.push(item);
  return '';
}

// ---------- Doing up the shop ----------

const APPEAL_PAY = 0.02;
const newFit = () => ({ owned: [], paint: 'teal', floor: 'boards', lamps: 'shades', sleeves: 'rolled' });
export const hasFitting = (state, id) => !FITTINGS[id].price || state.fit.owned.includes(id);
// How good a PC looks in the window, from its best score over every theme: 0 to 3 points, at the marks customers praise.
export const showing = (pc) => { const best = Math.max(...Object.keys(THEMES).map((theme) => styleOf(pc, { theme }).total)); return [60, 75, 90].filter((mark) => best >= mark).length; };
// The best thing bought of each kind counts, so changing back to an old favourite costs nothing.
export function appeal(state) {
  const best = {};
  for (const id of state.fit.owned) { const { kind, appeal: n } = FITTINGS[id]; const key = LOOKS[kind] ? kind : id; best[key] = Math.max(best[key] || 0, n); }
  return rankOf(state) + Object.values(best).reduce((a, b) => a + b, 0) + state.display.reduce((n, d) => n + showing(d.pc), 0);
}
export const appealPay = (state) => Math.round(appeal(state) * APPEAL_PAY * 100);
// Money customers have already paid for parts. Spending it on something big would leave no way to finish their PCs.
const promised = (state) => state.jobs.reduce((sum, j) => sum + j.deposit, 0);
export function whyNotFitting(state, id) {
  const { price, level } = FITTINGS[id];
  if (hasFitting(state, id)) return '';
  if (FITTINGS[id].needs && !hasFitting(state, FITTINGS[id].needs)) return `Needs ${FITTINGS[FITTINGS[id].needs].name}`;
  if (levelOf(state) < level) return `Needs level ${level}`;
  if (state.cash < price) return 'You cannot afford that yet';
  const kept = price > 5000 ? promised(state) : 0;
  return state.cash - kept < price ? `$${kept.toLocaleString('en-US')} of your money is for customers' parts` : '';
}
// Buys it if need be, and puts it up.
export function fitOut(state, id, rng = Math.random) {
  const why = whyNotFitting(state, id);
  if (why) return why;
  const { kind, price } = FITTINGS[id];
  if (!hasFitting(state, id)) { pay(state, -price, FITTINGS[id].name, 'shop'); state.fit.owned.push(id); if (kind === 'gear' && !state.free) state.inbox.push(makeJob(state, JOB_TYPES.find((t) => JOBS[t].gear === id), rng)); } // word gets out at once
  if (LOOKS[kind]) state.fit[kind] = id;
  return '';
}
export const showPlaces = (state) => (hasFitting(state, 'window') ? PLACES.window : 0) + (hasFitting(state, 'annex') ? PLACES.annex : 0);
export const canDisplay = (state) => state.display.length < showPlaces(state);
// A finished PC of your own goes in the window. It can be sold from there on any later day.
export function putInWindow(state, job) {
  if (!['flip', 'free'].includes(job.type) || !canDisplay(state) || checklist(job).some((c) => c.must && !c.ok)) return false;
  state.display.push({ pc: job.pc, subject: job.subject || job.name, paid: job.paid || 0, xp: job.xp });
  if (state.free) scrapFree(state, job); else dropJob(state, job);
  return true;
}
export function sellFromWindow(state, i) {
  const [{ pc, paid, xp }] = state.display.splice(i, 1);
  return sellPc(state, pc, paid, xp);
}
function sellPc(state, pc, paid, xp) {
  const levelBefore = levelOf(state); const price = resale(state, pc);
  pay(state, price, 'Sold a repaired PC', 'used'); state.xp += xp; state.today.done += 1; state.tally.flips += 1;
  return { type: 'flip', pay: price, profit: price - paid, xp, level: levelOf(state) > levelBefore ? levelOf(state) : 0 };
}

// About one day in four is wet. The same day always has the same weather, unless something special is going on.
export const raining = (state, day = state.day) => (day !== state.day || !state.event ? wetDay(day) : state.event.id === 'storm' ? true : ['heat', 'market'].includes(state.event.id) ? false : wetDay(day));
const wetDay = (day) => day > 1 && Math.abs(Math.sin(day * 78.233) * 43758.5453) % 1 < 0.26;

// ---------- Used PCs: buy broken, fix, sell ----------

export { hidden, neatness } from './cables.js';
export const resale = (state, pc) => round5(partsCost(pc) * (owns(state, 'restorer') ? 0.68 : 0.62));

export function makeListing(state, rng = Math.random) {
  const level = levelOf(state);
  const pc = randomPc(level, rng);
  const worth = partsCost(pc) * 0.62; // sellers do not know what you could make of it
  const luck = rng();
  addFaults(pc, luck < 0.15 ? 0 : luck < 0.55 ? 1 : luck < 0.85 ? 2 : 3, level, rng);
  pc.virus = rng() < 0.3;
  pc.dust = pc.dust.map(() => rng() < 0.6);
  return { id: state.nextId++, seller: pick(NAMES, rng), note: pick(SELLER_NOTES, rng), price: round5(worth * (0.5 + rng() * 0.35)), arrived: state.day, pc };
}

export function buyUsed(state, id) {
  const listing = state.market.find((l) => l.id === id);
  if (state.jobs.length >= maxJobs(state)) return 'Your shelf is full.';
  if (state.cash < listing.price) return 'You cannot afford that.';
  pay(state, -listing.price, `Loft Finds, from ${listing.seller}`, 'used');
  state.market.splice(state.market.indexOf(listing), 1);
  state.jobs.push({ id, type: 'flip', name: 'Your own', subject: `PC from ${listing.seller}`, text: `“${listing.note}”`, goals: { virus: true }, before: {}, plan: {}, pay: 0, refund: 0, deposit: 0, paid: listing.price, xp: 60, due: null, pc: listing.pc });
  state.bench ??= id;
  return '';
}

// ---------- Finishing ----------

function dropJob(state, job) {
  for (const i of state.items) if (i.keep === job.id) { delete i.keep; delete i.until; } // whatever they left behind is yours now
  state.jobs.splice(state.jobs.indexOf(job), 1);
  if (state.bench === job.id) state.bench = state.jobs[0]?.id ?? null;
}
function rate(state, job, stars, text) {
  state.ratings.push(stars);
  state.reviews = [...state.reviews, { name: job.name, stars, text, day: state.day }].slice(-60);
  state.rep = Math.max(0, state.rep + REP[stars]);
  state.tally.streak = stars === 5 ? state.tally.streak + 1 : 0;
  state.tally.best = Math.max(state.tally.best, state.tally.streak);
  if (REGULARS[job.name]) state.regulars[job.name] = { last: stars, bad: (state.regulars[job.name]?.bad || 0) + (stars <= 3 ? 1 : 0) };
}

// Sends a PC back. An emailed job is paid at once. Somebody who came in person comes back for it, and pays at the counter.
export function finish(state, job) {
  const list = checklist(job);
  if (list.some((c) => c.must && !c.ok)) return null;
  if (job.type === 'flip') { dropJob(state, job); return sellPc(state, job.pc, job.paid, job.xp); }
  const late = Math.max(0, -daysLeft(state, job));
  const missed = rushMissed(state, job);
  const stars = Math.max(1, (list.every((c) => c.ok) ? 5 : 4) - late - (missed ? 1 : 0) - (job.lost ? 1 : 0));
  const fond = REGULARS[job.name] && (state.regulars[job.name]?.last || 0) >= 4;
  const tip = stars === 5 ? Math.round((job.pay - job.deposit) * (fond ? 0.3 : 0.15) * (owns(state, 'charm') ? 1.5 : 1) * (job.inPerson && DAYS[state.event?.id]?.tips || 1)) : 0;
  const extra = job.rush && !missed ? job.rush.extra : 0;
  const style = job.goals.style ? styleOf(job.pc, job.goals.style).total : 0;
  const xp = Math.round((job.xp * stars * (style >= 90 ? 1.5 : 1)) / 5);
  const praise = style >= 75 ? Math.round((job.pay - job.deposit) * (style >= 90 ? 0.5 : 0.25) * (owns(state, 'stylist') ? 1.5 : 1)) : 0;
  const neat = job.messy && neatness(job.pc) === 1 ? Math.round((job.pay - job.deposit) * 0.1) : 0; // only for cables you have put right yourself
  dropJob(state, job);
  const done = { type: job.type, name: job.name, stars, pay: job.pay, due: job.pay - job.deposit + job.refund + tip + extra + praise + neat, neat, refund: job.refund, tip, extra, style, praise, missed, late, lost: job.lost?.length || 0, xp, loop: !!job.goals.loop, finale: job.finale || 0, school: job.school };
  if (!job.inPerson) return settle(state, done);
  state.pickups.push({ ...done, at: state.time + COLLECT_IN, came: false, inPerson: true, box: job.pc.parts.case.id });
  return { waiting: true, name: job.name };
}
// The customer has the PC, and the shop has the money.
function settle(state, done) {
  const levelBefore = levelOf(state); const { tally } = state;
  done.words = wordsFrom(state, done);
  pay(state, done.due, `${done.name}, job done`, 'jobs');
  state.xp += done.xp;
  rate(state, done, done.stars, done.words);
  state.today.done += 1;
  tally.served += 1;
  if (done.inPerson) tally.counter += 1;
  if (done.extra) tally.rush += 1;
  if (done.loop) tally.loops += 1;
  if (done.neat) tally.neat += 1;
  if (JOBS[done.type]?.gear) tally[done.type] += 1;
  tally.style = Math.max(tally.style, done.style);
  if (done.school && done.school === state.school?.by && (state.school.done += 1) === SCHOOL.pcs) { // a late PC from an older order does not count
    done.bonus = state.school.bonus; pay(state, done.bonus, `Bonus from ${SCHOOL.name}`, 'jobs'); state.school = null;
  }
  if (done.finale) state.finale = Math.max(state.finale, done.finale);
  if (done.finale === FINALE.length) state.keepsake = done.box;
  return { ...done, level: levelOf(state) > levelBefore ? levelOf(state) : 0 };
}

// What a customer is owed for parts that are no longer in their PC. A broken part counts as theirs only where it was broken already.
// The price is never lower for a broken part, or giving up would be a free way to test one.
export function missingParts({ pc, before, brokenBefore = [] }) {
  const worth = (type, id) => SLOT_IDS.filter((s) => SLOTS[s].type === type).reduce((sum, s) => sum + (PARTS[id(s)]?.price || 0), 0);
  return [...new Set(SLOT_IDS.map((s) => SLOTS[s].type))].reduce((owed, type) => owed + Math.max(0,
    worth(type, (s) => before[s]) - worth(type, (s) => (!pc.parts[s]?.broken || brokenBefore.includes(s)) && pc.parts[s]?.id)), 0);
}

// A PC of your own, or one you are building from nothing, holds only parts you paid for.
const allYours = (job) => job.type === 'flip' || !Object.keys(job.before).length;
// New parts that would leave with the customer's PC.
export const leftInside = (job) => (allYours(job) ? [] : Object.values(job.pc.parts).filter((p) => !p.used));
// The way out of a job you cannot afford or fix, so the shop never gets stuck. Your own PCs are broken up for parts.
export function giveUp(state, job) {
  if (allYours(job)) state.items.push(...Object.values(job.pc.parts).map(loose));
  if (job.type !== 'flip') { pay(state, -(job.deposit + missingParts(job)), `Refund to ${job.name}`, 'jobs'); rate(state, job, 1, wordsFrom(state, { name: job.name, stars: 1 })); }
  dropJob(state, job);
}

export function endDay(state, rng = Math.random) {
  // Anyone still waiting for a finished PC gets it at the door on the way out.
  // R. comes back in the morning instead, because what he says at the counter is the end of the story.
  const levelBefore = levelOf(state); const handed = state.pickups.filter((p) => !p.finale).map((p) => handOver(state, p));
  for (const p of state.pickups) Object.assign(p, { at: OPEN, came: false });
  const news = { handed, level: levelOf(state) > levelBefore ? levelOf(state) : 0, done: state.today.done, delivered: state.orders.length, mail: 0, bill: 0, collected: [] };
  state.day += 1;
  state.time = OPEN;
  // Nobody waits for ever. The deposit goes back, and so does the price of anything missing.
  for (const job of state.jobs.filter((j) => j.type !== 'flip' && -daysLeft(state, j) >= COLLECT_AFTER)) {
    const { cash } = state;
    giveUp(state, job);
    news.collected.push({ name: job.name, cost: cash - state.cash });
  }
  news.earned = state.cash - state.today.cash;
  // Full loops stand overnight. Any fitting left loose lets them run dry.
  for (const { pc } of state.jobs) {
    if (!part(pc, 'cooler')?.loop || pc.coolant.level < FULL) continue;
    if (pc.parts.cooler.screws.includes(false)) { dryLoop(pc); news.puddles = (news.puddles || 0) + 1; } else if (!pc.coolant.murky) pc.coolant.tested = true;
  }
  for (const i of state.items) if (i.until) i.until = 0; // the rig works through the night
  state.items.push(...state.orders.map((id) => ({ id, broken: false, used: false })));
  state.orders = [];
  if (state.day % BILL_EVERY === 0) { news.bill = rentOf(state); pay(state, -news.bill, 'Rent and power', 'rent'); post(state, 'bank', 'Piggybank', 'Rent and power paid', `$${news.bill} has left your account for rent and power. The next one is due on day ${state.day + BILL_EVERY}.`); }
  if (state.school && state.day > state.school.by) state.school = null;
  state.inbox = state.inbox.filter((j) => !j.rush && (j.school ? !!state.school : state.day - j.arrived < 3));
  const level = levelOf(state);
  planDay(state, rng);
  const open = openJobs(state);
  // Newer job types are listed more than once, so a growing shop sees fewer chores and more of what its gear is for.
  const pool = [...open, ...open.filter((t) => JOBS[t].level >= 2), ...open.filter((t) => JOBS[t].level >= 3), ...open.filter((t) => JOBS[t].gear), ...open.filter((t) => JOBS[t].mail), ...open.filter((t) => JOBS[t].mail)]; // some only ever come by mail
  const add = (type, canRush) => { state.inbox.push(makeJob(state, type, rng, canRush)); news.mail += 1; };
  // One job a day needs no parts, so an empty till can never end the game.
  if (!state.inbox.some((j) => j.type === 'virus' || j.type === 'dust')) add(pick(['virus', 'dust'], rng), false);
  const more = owns(state, 'word') ? 1 : 0;
  const wanted = 1 + Math.floor(rng() * 2) + (level >= 4 ? 1 : 0) + more;
  for (let n = 0; n < wanted && state.inbox.length < 7 + more; n++) add(likely(state, pool, rng), !state.relaxed);
  if (state.event?.id === 'school') schoolJobs(state, rng);
  state.market = state.market.filter((l) => state.day - l.arrived < 2);
  if (level >= 2 && state.market.length < 2) state.market.push(makeListing(state, rng));
  if (level >= 4 && state.market.length < 2 && rng() < 0.5) state.market.push(makeListing(state, rng));
  planCallers(state, rng);
  nightMail(state, rng);
  state.today = { cash: state.cash, done: 0 };
  return news;
}
