// The whole game as plain data and functions, with no page or 3D code, so test.js can play it in Node.
import { PARTS, SIZES, sizeOf, spareSlots, GIVES } from './parts.js';
import * as KB from './keyboards.js';
import { TREE } from './tree.js';
import { HOLES, ROUTED, holesOf, routeOf, neatness, untie, runNeatly } from './cables.js';
import { FITTINGS, LOOKS, PLACES } from './fittings.js';
import { DAYS, SCHOOL } from './days.js';
import { socketsOf } from './ports.js';
import { newFront, saneFront, cleanSign, SHOWABLE } from './frontage.js';
import { LOOP_SLOTS, RAD_AT, FINE, stops, joinsOf, looseEnds, closed, canJoin, joinAll, clash, crusty, rise, afterCard, craft, flowOf, airIn, speedOf } from './loop.js';
import { CONTRACTS, OFFER_DAYS, CLIENT_WORDS } from './contracts.js';
import { RANKS, REP, GOALS, GOAL_REP, FINALE, FINALE_LEVEL } from './goals.js';
import { FAULTS, NAMES, REGULARS, SELLER_NOTES, REACTIONS, JUNK, OWN, SPAM, THANKS, FOUND_OUT, FOR_NOTHING, HONEST } from './people.js';
import { THEMES, ledSlots, ledKey, whyNoPlug } from './style.js';
import { openKit, assemble, partIds, screwCount, fitted, WHOLE, randomPc, styleOf, restyle, addFaults, priceOf, partsCost, round5, JOBS, JOB_TYPES, openJobs, brokenSlots, makeJob, soil, namesAround, clockText, checklist } from './jobs.js';
import { TALES } from './tales.js';
import { clean, doWhat, opens, slackOf } from './dust.js';
import { GEAR_SLOTS, knobOf, turnOf, turnKnob, setRight, tryOut, shielded } from './desk.js';
import { shareOf, pasteDegrees, isAluminium, BAYS, HENS, HALVES, teamChanged, teamWorks, REFUSED, CHARGES, nowOf } from './special.js';
export * from './jobs.js'; export * from './desk.js'; export * from './special.js';
export { stops, joinsOf, looseEnds, closed, joinAll, craft, flowOf, airIn, bleed, rock, SPEEDS, speedOf, CARRIES, CARRIES_UP } from './loop.js';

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
  card1:  { type: 'card', screws: 1, needs: 'board', name: 'expansion card' },
  card2:  { type: 'card', screws: 1, needs: 'board', name: 'lower expansion card' },
  hdd:    { type: 'hdd', screws: 2, needs: 'case', name: 'big drive' },
  fan1:   { type: 'fan', screws: 1, needs: 'case', name: 'upper front fan' },
  fan2:   { type: 'fan', screws: 1, needs: 'case', name: 'lower front fan' },
  fan3:   { type: 'fan', screws: 1, needs: 'case', name: 'top fan' },
  sleeves:{ type: 'sleeve', screws: 0, needs: 'psu', name: 'cable set' },
  hub:    { type: 'hub', screws: 0, needs: 'case', name: 'light hub' },
  strip1: { type: 'strip', screws: 0, needs: 'case', name: 'top light strip' },
  strip2: { type: 'strip', screws: 0, needs: 'case', name: 'front light strip' },
  strip3: { type: 'strip', screws: 0, needs: 'case', name: 'floor light strip' },
  screen: { type: 'screen', screws: 0, needs: 'case', name: 'small screen' },
  // A water loop from separate parts: see loop.js.
  rad1:   { type: 'rad', screws: 2, needs: 'case', name: 'top radiator' },
  rad2:   { type: 'rad', screws: 2, needs: 'case', name: 'front radiator' },
  pump:   { type: 'pump', screws: 2, needs: 'case', name: 'water pump' },
  tank:   { type: 'tank', screws: 1, needs: 'case', name: 'water tank' },
  fits:   { type: 'fits', screws: 2, needs: 'tank', name: 'tube fittings' },
  tube:   { type: 'tube', screws: 0, needs: 'fits', name: 'water tube' },
  // These lie on the bench in front of the PC, and need none.
  keyboard: { type: 'keyboard', screws: 0, needs: null, name: 'keyboard' },
  mouse:  { type: 'mouse', screws: 0, needs: null, name: 'mouse' },
  headset:{ type: 'headset', screws: 0, needs: null, name: 'headphones' },
  // More of what stands on a desk, for customers who send a list and no PC: see desk.js.
  monitor: { type: 'monitor', screws: 0, needs: null, name: 'big screen' }, arm: { type: 'arm', screws: 0, needs: null, name: 'arm for a screen' }, amp: { type: 'amp', screws: 0, needs: null, name: 'sound box' }, mic: { type: 'mic', screws: 0, needs: null, name: 'microphone' },
  speakers: { type: 'speakers', screws: 0, needs: null, name: 'speakers' }, camera: { type: 'camera', screws: 0, needs: null, name: 'camera' }, gadget: { type: 'gadget', screws: 0, needs: null, name: 'helper on the desk' },
  // What lies next to a PC, and what slides into one while it runs: see special.js.
  beside: { type: 'beside', screws: 0, needs: null, name: 'box beside the PC' },
  half1: { type: 'half', screws: 0, needs: 'psu', name: 'left half of the power supply' }, half2: { type: 'half', screws: 0, needs: 'psu', name: 'right half of the power supply' },
  ...Object.fromEntries([1, 2, 3, 4].flatMap((n) => [[`bay${n}`, { type: 'hdd', screws: 0, needs: 'case', name: `drive in drawer ${n}` }], [`hen${n}`, { type: 'hen', screws: 0, needs: 'case', name: `small computer ${n}` }]])),
};
export const SLOT_IDS = Object.keys(SLOTS);
export const DESK_SLOTS = ['keyboard', 'mouse', 'headset', 'monitor', 'arm', 'amp', 'mic', 'speakers', 'camera', 'gadget'];
const HOT = /^(bay|half|hen|beside)/; // what may come and go while the PC runs
export const FAN_SLOTS = ['fan1', 'fan2', 'fan3'];
export const CARD_SLOTS = ['card1', 'card2'];
export const EXTRA_SLOTS = [...CARD_SLOTS, 'hdd']; // everything a PC can do without, and that `linkOf` keeps an eye on
export const CABLES = {
  main: { from: 'psu', to: 'board', name: 'main power cable' },
  cpu:  { from: 'psu', to: 'board', name: 'processor power cable' },
  gpu:  { from: 'psu', to: 'gpu', name: 'graphics power cable' },
  fan:  { from: 'cooler', to: 'board', name: 'cooler cable' },
  riser: { from: 'gpu', to: 'board', name: 'riser cable' }, // comes with a case that hangs the card somewhere else
  // What hangs on the back of an expansion card: see `lead` below.
  card1: { from: 'card1', to: 'card1', lead: true }, card2: { from: 'card2', to: 'card2', lead: true },
  hdd: { from: 'psu', to: 'hdd', name: 'cables of the big drive' }, screen: { from: 'board', to: 'screen', name: 'cable of the small screen' },
  pump: { from: 'pump', to: 'board', name: 'pump cable' },
  // The tubes of a loop kit. The third tube goes by way of the graphics card when that has a water block.
  tube1: { from: 'cooler', to: 'cooler', name: 'tube from the pump to the processor', tube: true },
  tube2: { from: 'cooler', to: 'cooler', name: 'tube to the radiator', tube: true },
  tube3: { from: 'cooler', to: 'cooler', name: 'tube back to the tank', tube: true },
  tube4: { from: 'gpu', to: 'cooler', name: 'tube from the graphics card', tube: true },
  // Some cards want power of their own, and some sit between the power button and the board.
  feed1: { from: 'card1', to: 'card1', name: 'power plug of the card', wants: 'feed' }, feed2: { from: 'card2', to: 'card2', name: 'power plug of the lower card', wants: 'feed' },
  pins1: { from: 'card1', to: 'card1', name: 'thin wire from the card to the board', wants: 'pins' }, pins2: { from: 'card2', to: 'card2', name: 'thin wire from the lower card to the board', wants: 'pins' },
  ...Object.fromEntries(['monitor', 'amp', 'mic', 'speakers', 'camera', 'gadget'].map((s) => [s, { from: s, to: s, name: { monitor: 'cable of the screen', amp: 'cable of the sound box', mic: 'cable of the microphone', speakers: 'cable of the speakers', camera: 'cable of the camera', gadget: 'cable of the helper' }[s] }])),
};
export const COOLANTS = { clear: 'Clear', cyan: 'Cyan', red: 'Red', violet: 'Violet', white: 'Pastel white', pink: 'Pastel pink' };
export const FULL = 3; // squeezes of the bottle that fill a loop
export const DUST_SPOTS = 6;
export const LEVELS = [0, 80, 260, 560, 1000, 1600, 2400, 3500, 5000, 7000]; // checked with pacing.js
export const COLLECT_AFTER = 5; // days late before a customer comes to take their PC away
const BILLS = [100, 100, 150, 220, 320, 450, 600, 750, 900, 1100]; // rent and power for a week, at each level: a busier shop costs more to run
export const BILL_EVERY = 7;
export const OVERDRAFT = -500;
export const OPEN = 9 * 60;
export const CLOSE = 18 * 60;
export const MINUTES_PER_SECOND = (CLOSE - OPEN) / 720; // a working day lasts twelve real minutes
export const DELIVERY = { slow: { name: 'Next day', price: 10 }, fast: { name: 'Right now', price: 40 } };

export const owns = (state, id) => state.tools.includes(id); // tools and skills share one list
export const pick = (list, rng) => list[Math.floor(rng() * list.length)];
export const part = (pc, slot) => (pc.parts[slot] ? PARTS[pc.parts[slot].id] : null);
const others = (slot) => SLOT_IDS.filter((s) => SLOTS[s].needs === slot);

// ---------- One PC ----------

export function emptyPc() {
  return { parts: {}, panel: { on: false, screws: [false, false] }, cables: {}, paste: false, dust: Array(DUST_SPOTS).fill(false), virus: false, on: false, verified: false, score: 0, tidy: false, glow: { color: 'Ice white', effect: 'rainbow', fault: '' }, coolant: { color: 'clear', level: 0, murky: false, tested: false }, wires: {} };
}

const LEADS = { wifi: 'antenna', sound: 'speakers' };
// Mini PCs come as a kit, and the board in one stays where it is. So does a soldered chip.
const KIT_SLOTS = ['psu', 'board', 'cpu', 'cooler', 'ram1', 'ram2', 'ssd', 'beside', 'bay1', 'bay2', 'bay3', 'bay4', 'hen1', 'hen2', 'hen3', 'hen4', ...DESK_SLOTS];
const kitOf = (pc) => part(pc, 'case')?.kit;
export const isFixed = (pc, slot) => ['board', 'cpu', 'ram1'].includes(slot) && !!kitOf(pc)?.[slot];

// The plug at the end of the supply's own cable has melted. A cable set brings new ones, and so does a new supply.
export const burntPlug = (pc) => !!pc.scorched && !pc.parts.sleeves && !!pc.parts.psu && neededCables(pc).includes('gpu');
export const cableName = (pc, c) => (CABLES[c].lead ? LEADS[part(pc, c).gives] : CABLES[c].name);
export function neededCables(pc) {
  const loop = part(pc, 'cooler')?.loop; const wet = part(pc, 'gpu')?.water;
  return Object.keys(CABLES).filter((c) => pc.parts[CABLES[c].from] && pc.parts[CABLES[c].to] && !(CABLES[c].from === 'psu' && part(pc, 'psu').brick) && (c !== 'gpu' || part(pc, 'gpu').watts > 75) && (c !== 'fan' || !(part(pc, 'cooler').waterblock || part(pc, 'cooler').still)) && (c !== 'riser' || part(pc, 'case')?.shape) && (!CABLES[c].lead || LEADS[part(pc, c).gives]) && (!CABLES[c].wants || part(pc, CABLES[c].from)[CABLES[c].wants]) && (!CABLES[c].tube || (loop && (c !== 'tube4' || wet))));
}

// ---------- The wires on the back ----------

// The shop's own wires lie on the bench. The antenna and the speakers belong to a card of the customer, so where those are plugged in is kept in `cables`.
const WIRES = { power: { name: 'power lead', fits: 'power' }, screen: { name: 'screen cable', fits: 'screen' }, keys: { name: 'keyboard', fits: 'usb' }, mouse: { name: 'mouse', fits: 'usb' }, net: { name: 'network cable', fits: 'net' }, radio: { name: 'receiver of the wireless mouse', fits: 'usb' } };
const FITS = { wifi: 'antenna', sound: 'sound' };
export const SHOP_WIRES = ['power', 'screen', 'keys', 'mouse'];
export const isCardWire = (wire) => CARD_SLOTS.includes(wire);
export const wiresFor = (pc) => [...SHOP_WIRES, ...(CARD_SLOTS.some((s) => ['wifi', 'net', 'remote'].includes(part(pc, s)?.gives)) || part(pc, 'beside')?.passes ? ['net'] : []), ...(pc.radio ? ['radio'] : []), ...CARD_SLOTS.filter((s) => LEADS[part(pc, s)?.gives])];
export const wireName = (pc, wire) => WIRES[wire]?.name || LEADS[part(pc, wire)?.gives];
const wireFits = (pc, wire) => WIRES[wire]?.fits || FITS[part(pc, wire)?.gives];
// The socket a wire is in, or ''.
export const wiredTo = (pc, wire) => (isCardWire(wire) && pc.cables[wire] ? wire : pc.wires?.[wire] || '');
const taken = (pc) => [...wiresFor(pc).map((w) => wiredTo(pc, w)), pc.radio?.loud].filter(Boolean);
export const freeSockets = (pc, wire) => { const used = taken(pc); return socketsOf(pc).filter((s) => s.fits === wireFits(pc, wire) && !used.includes(s.id)); };
// Where somebody who knows would plug it in.
export const rightSocket = (pc, wire) => { const free = freeSockets(pc, wire); return (wire === 'screen' ? free.find((s) => s.id.startsWith(besideCard(pc))) : wire === 'radio' ? free.find((s) => farOff(pc, s.id)) : wire === 'net' && netCard(pc) ? free.find((s) => s.id.startsWith(netCard(pc))) : isCardWire(wire) ? free.find((s) => s.id === wire) : free[0])?.id || ''; };
function plugIn(pc, wire, socket) {
  if (!socket) return;
  if (socket === wire) pc.cables[wire] = true; else pc.wires = { ...pc.wires, [wire]: socket };
  if (pc.on && signal(pc)) pc.verified = true; // it was running all along, and now somebody sees it
}
function pullOut(pc, wire) {
  if (isCardWire(wire)) delete pc.cables[wire]; if (pc.wires) delete pc.wires[wire];
  if (wire === 'power') pc.on = false;
}
const besideCard = (pc) => (pc.parts.gpu && !part(pc, 'gpu').blind ? 'gpu-' : 'io-'); // where a picture comes out
const netCard = (pc) => CARD_SLOTS.find((s) => part(pc, s)?.gives === 'net' && !pc.parts[s].broken);
// A fast drive plugged in beside the receiver of a mouse drowns it out. “Beside” is the same row of sockets, or the next one.
const rowOf = (id) => Number(id.split('-')[1]); export const farOff = (pc, id) => !!id && (!id.startsWith('io-') || Math.abs(rowOf(id) - rowOf(pc.radio.loud)) > 1);
export const stutters = (pc) => !!pc.radio && !farOff(pc, wiredTo(pc, 'radio'));
const amiss = (pc, wire) => (!wiredTo(pc, wire) || (wire === 'screen' && !wiredTo(pc, wire).startsWith(besideCard(pc))) || (wire === 'radio' && stutters(pc)) || (wire === 'net' && netCard(pc) && !wiredTo(pc, wire).startsWith(netCard(pc))) || (isCardWire(wire) && !pc.cables[wire])) && !!rightSocket(pc, wire);
// What the dock does in one go. On a phone, where sockets are too small to hit, one button does `all` of them.
export const toPlug = (pc, all = false) => (pc.parts.case ? (all ? wiresFor(pc) : SHOP_WIRES).filter((w) => amiss(pc, w)) : []);
export function plugAll(pc, all = false) { for (const w of toPlug(pc, all)) { const right = rightSocket(pc, w); if (pc.wires) delete pc.wires[w]; plugIn(pc, w, right); } }
// Wires whose socket has gone, because the part that had it came out.
function dropWires(pc) { if (!pc.wires) return; const here = socketsOf(pc).map((s) => s.id); for (const [w, at] of Object.entries(pc.wires)) if (!here.includes(at) || (isCardWire(w) && !pc.parts[w])) delete pc.wires[w]; }
// Whether the screen on the bench gets a picture. With a graphics card in the PC, the sockets of the board stay dark.
export const signal = (pc) => { const at = pc.wires?.screen || ''; return at.startsWith(besideCard(pc)) && canDraw(pc); };
// What the screen on the bench shows while the PC runs.
export const picture = (pc) => (!signal(pc) ? 'nosignal' : pc.wires.keys ? 'desk' : 'nokeys');
export const usable = (pc) => pc.on && picture(pc) === 'desk' && !!pc.wires.mouse;
// The wires stay on the bench when a PC leaves it, and so do the screws nobody put back.
export function leaveBench(pc) { const { radio } = pc.wires || {}; if (pc.wires?.power) pc.last = { net: wiredTo(pc, 'net'), screen: !!pc.wires.screen }; pc.on = false; pc.wires = pc.radio && radio ? { radio } : {}; delete pc.out; } // the receiver of a mouse is the customer's, and stays in
export function setBench(state, id) { const old = state.jobs.find((j) => j.id === state.bench); if (old && old.id !== id) leaveBench(old.pc); state.bench = id; }
// Every screw that is out of its hole lies in the tray: those of parts that hang loose, of the side panel, and of parts that have been taken out.
export const inTray = (pc) => Object.values(pc.parts).reduce((n, p) => n + p.screws.filter((s) => !s).length, 0) + (pc.panel.on ? pc.panel.screws.filter((s) => !s).length : pc.parts.case ? pc.panel.screws.length : 0) + Object.entries(pc.out || {}).reduce((n, [slot, screws]) => n + (pc.parts[slot] ? 0 : screws), 0);

export const looseLights = (pc) => ledSlots(pc).filter((s) => !pc.cables[ledKey(s)] && !whyNoPlug(pc, s));
export const allPlugged = (pc) => neededCables(pc).every((c) => pc.cables[c]) && !looseLights(pc).length && !looseEnds(pc).length;
// Whether this PC holds a water loop that can be filled: a kit, or a pump and a tank of its own.
export const hasLoop = (pc) => !!(part(pc, 'cooler')?.loop || (pc.parts.pump && pc.parts.tank));
const looseRing = (pc) => !!(part(pc, 'cooler')?.loop ? pc.parts.cooler : pc.parts.fits)?.screws.includes(false);
// Something in here counts on separate loop parts to keep it cool.
const onWater = (pc) => !!part(pc, 'cooler')?.waterblock || (!!part(pc, 'gpu')?.water && !part(pc, 'cooler')?.loop);
const isPlumbing = (p) => !!p.waterblock || LOOP_SLOTS.some((s) => SLOTS[s].type === p.type);

// How tall the cooler ends up. The front fan of a double tower hangs over the memory, and tall memory pushes it up. The others stand clear of it.
const coolerHeight = (p, tall) => p.height + (p.shape === 'dual' ? Math.max(0, tall - 45) : 0);
// In a sandwich, a thick card pushes the wall towards the cooler.
const coolerRoom = (box, card) => (box.wall && card ? Math.min(box.maxCooler, box.wall - card.thick) : box.maxCooler);
const tallest = (pc) => Math.max(0, ...['ram1', 'ram2'].map((s) => part(pc, s)?.tall || 0));
export const RADIATOR_AT = { top: 'at the top', front: 'at the front' };
export const RAD_DEPTH = 55; // a front radiator and its fans take this much away from the graphics card
// What stops a radiator from hanging in each place. Customers sometimes have one mounted too low, which players never do.
export const RAD_SLOTS = ['cooler', 'gpu']; // parts that may bring a radiator of their own, and so have to choose a place for it
const radsAt = (pc) => ['cooler', 'gpu', 'rad1', 'rad2'].flatMap((s) => (part(pc, s)?.rad ? [RAD_AT[s] || (pc.parts[s].at === 'low' ? 'front' : pc.parts[s].at)] : []));
export function radiatorSpots(pc, p) {
  const box = part(pc, 'case'); const used = radsAt(pc); const card = p.type === 'gpu' ? p : part(pc, 'gpu');
  const both = !box.maxRad ? `${box.name} has no room for a radiator.` : p.rad > box.maxRad ? `${box.name} only holds radiators to ${box.maxRad} mm.` : '';
  return {
    top: both || (used.includes('top') ? 'There is already a radiator at the top.' : pc.parts.fan3 ? 'A fan is in the way at the top.' : tallest(pc) > 50 ? 'The memory is too tall for a radiator above it.' : ''),
    front: both || (used.includes('front') ? 'There is already a radiator at the front.' : pc.parts.fan1 || pc.parts.fan2 ? 'Fans are in the way at the front.' : card?.length > box.maxGpu - RAD_DEPTH ? 'The graphics card leaves no room at the front.' : ''),
  };
}

export const rank = (p) => SIZES.indexOf(sizeOf(p));
// Whether a graphics card hides this spare slot. In the slimmest cases it hangs somewhere else, but the boards for those have none.
const covers = (card, board, slot) => card?.thick > spareSlots(board)[CARD_SLOTS.indexOf(slot)];
// How thick a card may be before it meets the power supply under it.
const thickest = (box, psu) => (psu && !psu.small && box.thickBig) || box.thick || Infinity;
// Why this part cannot go in this slot, or '' when it can.
export function whyNotFit(pc, id, slot) {
  const p = PARTS[id];
  if (p.type !== SLOTS[slot].type) return `That is not a ${SLOTS[slot].name}.`;
  if (pc.parts[slot]) return `There is already a ${SLOTS[slot].name} fitted.`;
  if (SLOTS[slot].needs && !pc.parts[SLOTS[slot].needs]) return `There is no ${SLOTS[SLOTS[slot].needs].name} to hold it.`;
  if (GEAR_SLOTS.includes(slot) && pc.parts.case) return `There is no room for ${p.name} with a PC on the bench.`;
  if (slot === 'case' && GEAR_SLOTS.some((s) => pc.parts[s])) return 'The bench is full of things for a desk.';
  if (slot === 'beside') return pc.parts.case ? '' : 'There is no PC for it to lie next to.';
  if (HALVES.includes(slot)) return part(pc, 'psu').twin ? '' : `${part(pc, 'psu').name} is all one piece.`;
  if (HENS.includes(slot)) return part(pc, 'case').hens ? '' : `${part(pc, 'case').name} has no stalls for it.`;
  if (BAYS.includes(slot)) return part(pc, 'case').bays ? '' : `${part(pc, 'case').name} has no drawers for drives.`;
  const board = part(pc, 'board'); const box = part(pc, 'case'); const kit = box?.kit;
  if (kit && !KIT_SLOTS.includes(slot)) return `${box.name} has no room for ${p.name}.`;
  if (slot === 'psu' && !!p.brick !== !!kit) return kit ? `${box.name} runs on a power brick.` : `${p.name} is for mini PCs.`;
  if (isFixed(pc, slot) ? kit[slot] !== id : p.made && ['board', 'cpu'].includes(slot)) return kit ? `${box.name} has its own ${SLOTS[slot].name}.` : `${p.name} belongs in its kit.`;
  if (slot === 'cooler' && (kit?.cooler ? kit.cooler !== id : p.only)) return kit?.cooler ? `${p.name} does not fit over the chip of ${box.name}.` : `${p.name} only fits the ${p.only}.`;
  if (slot === 'ram2' && kit?.ram1) return `The memory of ${box.name} is part of its board, and there is no slot for more.`;
  if (slot === 'board' && p.behind && !box.holes) return `${p.name} has its plugs on the back, and ${box.name} has no holes behind the board.`;
  if (slot === 'board' && rank(p) > rank(box)) return `${p.name} is an ${sizeOf(p)} board. ${box.name} only has room for ${sizeOf(box)}.`;
  if (slot === 'psu' && box.shape === 'tray' && !p.flat) return `${p.name} is too thick for ${box.name}. It takes the thinnest kind only.`;
  if (slot === 'psu' && p.flat && box.shape !== 'tray') return `${p.name} is made for flat server cases.`;
  if (p.type === 'ram' && p.tall > box.maxRam) return `${p.name} is ${p.tall - box.maxRam} mm too tall for ${box.name}.`;
  if (slot === 'gpu' && !box.maxGpu) return `${box.name} has no room for a graphics card.`;
  if (slot === 'psu' && box.small && !p.small) return `${box.name} only takes small power supplies.`;
  const chip = slot === 'cpu' ? p : part(pc, 'cpu'); const lid = slot === 'cooler' ? p : part(pc, 'cooler');
  if ((slot === 'cpu' || slot === 'cooler') && ['F3', 'A1'].includes(chip?.socket) && lid && !lid.wide) return `${lid.name} is too small to cover ${chip.name}.`;
  const card = slot === 'gpu' ? p : part(pc, 'gpu'); const psu = slot === 'psu' ? p : part(pc, 'psu');
  if ((slot === 'gpu' || slot === 'psu') && card?.thick > thickest(box, psu)) return `${card.name} is ${card.thick - thickest(box, psu)} mm too thick for ${box.name}${box.thickBig && psu && !psu.small ? ' over a standard power supply' : ''}.`;
  if (p.type === 'card') {
    if (!spareSlots(board).length) return `${board.name} has no spare slot for a card.`;
    if (!spareSlots(board)[CARD_SLOTS.indexOf(slot)]) return `${board.name} has only one spare slot.`;
    if (covers(card, board, slot)) return `${card.name} is so thick that it covers the slot.`;
  }
  if (slot === 'gpu') { const under = CARD_SLOTS.find((s) => pc.parts[s] && covers(p, board, s)); if (under) return `${p.name} is so thick that it needs the slot of ${part(pc, under).name}.`; }
  if (p.type === 'hdd' && sizeOf(box) === 'ITX') return `${box.name} has no bay for a big drive.`;
  if (isPlumbing(p)) {
    if (sizeOf(box) !== 'ATX') return `${box.name} is too small for a water loop from separate parts. The tank has nowhere to stand.`;
    if (lid?.rad && !p.waterblock) return `${lid.name} is a loop of its own.`;
    if (slot === 'tube' && p.bore !== part(pc, 'fits').bore) return `${p.name} is ${p.bore}. ${part(pc, 'fits').name} hold ${part(pc, 'fits').bore}.`;
  }
  if (slot === 'cooler' && p.rad && LOOP_SLOTS.some((s) => pc.parts[s])) return `${p.name} is a loop of its own, and there are parts of another one in here.`;
  const other = p.metal && clash(pc, p, slot); if (other) return `${p.name} is ${p.metal}, and ${other.name} is ${other.metal}. In the same water they eat each other.`;
  if (p.type === 'rad') { const why = radiatorSpots(pc, p)[slot === 'rad1' ? 'top' : 'front']; if (why) return why; }
  if (slot === 'cooler' && part(pc, 'gpu')?.water && !p.loop && !p.waterblock && !pc.parts.pump) return `${part(pc, 'gpu').name} has no fans. It needs a water loop.`;
  if ((p.type === 'hdd' && (part(pc, 'cooler')?.loop || pc.parts.pump || pc.parts.tank)) || ((p.loop || p.type === 'pump' || p.type === 'tank') && pc.parts.hdd)) return 'The tank of a water loop stands where a big drive goes.';
  if (p.type === 'screen' && box.shape) return `${box.name} is too slim for a screen.`;
  if (p.type === 'screen' && p.wide > 90 && sizeOf(box) === 'ITX') return `${p.name} is too wide for ${box.name}.`;
  if (p.type === 'screen' && p.wide > 110 && sizeOf(box) !== 'ATX') return `${p.name} is too wide for ${box.name}.`;
  if (p.type === 'fan' && box.places?.length === 0) return `${box.name} is too slim for fans.`;
  if (p.type === 'fan' && box.places && !box.places.includes(slot)) return `${box.name} has no place for a ${SLOTS[slot].name}.`;
  if (slot === 'cpu' && p.socket !== board.socket) return `${p.name} needs socket ${p.socket}. ${board.name} has ${board.socket}.`;
  if (p.type === 'ram' && p.ram !== board.ram) return `${board.name} takes ${board.ram}, not ${p.ram}.`;
  const used = radsAt(pc); const front = used.includes('front'); const top = used.includes('top');
  const room = box?.maxGpu - (front ? RAD_DEPTH : 0);
  if (slot === 'gpu' && p.length > room) return `${p.name} is ${p.length - room} mm too long for ${box.name}${room < box.maxGpu ? ' with that radiator' : ''}.`;
  if (slot === 'gpu' && box.wall && lid && !lid.rad && coolerHeight(lid, tallest(pc)) > coolerRoom(box, p)) return `${p.name} pushes the wall ${coolerHeight(lid, tallest(pc)) - coolerRoom(box, p)} mm too far towards ${lid.name}.`;
  if (slot === 'gpu' && p.water && !lid?.loop && !lid?.waterblock && !pc.parts.pump) return `${p.name} has no fans. It needs a water loop.`;
  if (RAD_SLOTS.includes(slot) && p.rad) { const spots = radiatorSpots(pc, p); if (spots.top && spots.front) return p.type === 'gpu' ? `${p.name} has a radiator to hang. ${spots.front}` : spots.top; }
  const cooler = slot === 'cooler' ? p : part(pc, 'cooler'); const tall = Math.max(tallest(pc), p.tall || 0);
  if ((slot === 'cooler' || p.type === 'ram') && cooler && !cooler.rad) {
    const space = coolerRoom(box, part(pc, 'gpu')); const over = coolerHeight(cooler, tall) - space;
    if (over > 0) return `${cooler.name} would be ${over} mm too tall for ${box.name}${coolerHeight(cooler, tall) > cooler.height ? ' over that memory' : space < box.maxCooler ? ' beside that card' : ''}.`;
  }
  if (p.type === 'ram' && top && p.tall > 50) return `${p.name} would hit the radiator.`;
  if ((slot === 'fan3' && top) || ((slot === 'fan1' || slot === 'fan2') && front)) return 'The radiator is in the way.';
  if (p.type === 'fan' && board && FAN_SLOTS.filter((s) => pc.parts[s]).length >= board.fans) return `${board.name} can only run ${board.fans} case fan${board.fans > 1 ? 's' : ''}.`;
  return '';
}

// Why this part cannot go in any slot at all, or '' when there is one for it.
export function whyNowhere(pc, id) {
  if (PARTS[id].type === 'paste') return pc.parts.cpu && !pc.parts.cooler && !pc.paste ? '' : 'It goes on a bare processor, before the cooler.';
  const why = SLOT_IDS.filter((s) => SLOTS[s].type === PARTS[id].type).map((s) => whyNotFit(pc, id, s));
  return why.every(Boolean) ? (['card', 'half', 'hen', 'hdd'].includes(PARTS[id].type) ? why[0] : why.at(-1)) : ''; // about cards, the first slot has more to say
}

// Would this part suit the PC if its current one came out first? Used by the shop filter.
export function suits(pc, id) {
  const slot = { ram: 'ram1', fan: 'fan1', strip: 'strip1', sleeve: 'sleeves', card: 'card1', rad: 'rad1' }[PARTS[id].type] || PARTS[id].type;
  if (GEAR_SLOTS.includes(slot)) return !pc.parts.case; if (slot === 'paste') return true;
  if (slot === 'half') return !!part(pc, 'psu')?.twin; if (slot === 'hen') return !!part(pc, 'case')?.hens; if (slot === 'hdd' && part(pc, 'case')?.bays) return true;
  if (kitOf(pc) && slot !== 'case' && !KIT_SLOTS.includes(slot)) return false;
  if (slot === 'strip1') return !pc.parts.board || !whyNoPlug({ ...pc, parts: { ...pc.parts, strip1: { id } } }, 'strip1');
  if (slot === 'fan1') return part(pc, 'case')?.places?.length !== 0; // a fan can always take the place of another, but the slimmest cases have none
  if (SLOTS[slot].needs && !pc.parts[SLOTS[slot].needs]) return true;
  if (slot === 'card1') { const { card1, card2, ...rest } = pc.parts; return !whyNowhere({ ...pc, parts: rest }, id); }
  if (slot === 'rad1') { const { rad1, rad2, ...rest } = pc.parts; return !whyNowhere({ ...pc, parts: rest }, id); }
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
const eye = (pc) => (part(pc, 'gpu')?.blind ? null : part(pc, 'gpu')); // a card without a screen socket draws for nobody
const drawer = (pc) => eye(pc) || { speed: part(pc, 'cpu').graphics, noise: 0 };
export const canDraw = (pc) => !!eye(pc) || !!part(pc, 'cpu')?.graphics;
export const ramGb = (pc) => ['ram1', 'ram2'].reduce((sum, s) => sum + (part(pc, s)?.gb || 0), 0) + CARD_SLOTS.reduce((sum, s) => sum + (part(pc, s)?.gives === 'memory' && !pc.parts[s].broken && !pc.parts[s].crooked && pc.cables[`feed${s.at(-1)}`] ? part(pc, s).rate : 0), 0);
// A PC that is tuned to run 5% faster draws 10% more power.
const eats = (pc, slot) => (part(pc, slot)?.watts || 0) * (1 + (pc.tune || 0) * 0.02);
export const load = (pc) => eats(pc, 'cpu') + eats(pc, 'gpu') + (kitOf(pc) ? (kitOf(pc).ram1 ? 10 : 20) : 100);
// Fans beyond what the motherboard can run stay still.
const spinning = (pc) => FAN_SLOTS.filter((s) => pc.parts[s] && !pc.parts[s].broken).slice(0, part(pc, 'board').fans).map((s) => part(pc, s));
const dustiness = (pc) => pc.dust.filter(Boolean).length;
// Degrees that the heat of everything adds to the air in the case. Water carries most of what a card on it makes straight out.
const warmth = (pc, flow) => (eats(pc, 'cpu') + eats(pc, 'gpu') * (part(pc, 'gpu')?.water || part(pc, 'gpu')?.rad ? 0.4 : 1)) * (part(pc, 'case').air / (1 + 0.7 * flow));
const breeze = (pc) => spinning(pc).reduce((sum, f) => sum + f.air, 0) + ['cooler', 'gpu', 'rad1', 'rad2'].reduce((sum, s) => sum + (part(pc, s)?.rad || 0), 0) / 200; // radiator fans move air as well
const onLoop = (pc) => eats(pc, 'cpu') * (part(pc, 'cooler')?.waterblock ? 1 : 0) + (part(pc, 'gpu')?.water ? eats(pc, 'gpu') : 0);
// The graphics card under load, or 0 without one. One on air keeps to about the same, one with its own radiator is a good deal cooler, and one on the loop cooler still.
export function cardHeat(pc) {
  const p = part(pc, 'gpu'); if (!p) return 0; const watts = eats(pc, 'gpu'); const kit = part(pc, 'cooler')?.loop;
  const own = p.water ? (kit ? watts / 18 : rise(pc, onLoop(pc))) + watts * (0.03 + 1.5 / Math.max(5, flowOf(pc))) : p.rad ? watts / (p.rad / 20) + watts * 0.05 : 26 + watts * 0.055;
  return Math.round(24 + warmth(pc, breeze(pc)) + own + dustiness(pc) * (p.water ? 0.5 : 1.5));
}
export function temperature(pc) {
  const cpu = eats(pc, 'cpu');
  const lid = part(pc, 'cooler'); const flow = breeze(pc);
  const inside = warmth(pc, flow);
  const water = lid.waterblock ? rise(pc, onLoop(pc)) + (cpu * 3) / Math.max(5, flowOf(pc)) + (afterCard(pc) ? 3 : 0) : 0; // whatever else is on the water warms it too
  return Math.round(24 + inside + water + cpu * (lid.still ? lid.still + (lid.resist - lid.still) * Math.min(1, flow / 1.5) : lid.resist) + // a cooler without a fan needs somebody else's breeze
    pasteDegrees(pc) + dustiness(pc) * 2 + (1 - neatness(pc)) * 2); // loose cables stand in the wind
}
export function noise(pc) {
  const all = [drawer(pc), part(pc, 'cooler'), part(pc, 'psu'), ...spinning(pc), ...['hdd', 'pump', 'rad1', 'rad2'].filter((s) => pc.parts[s]).map((s) => part(pc, s))];
  const loud = (p) => p.noise + (p.type === 'pump' ? 16 * Math.log10(speedOf(pc) / 0.75) + 6 * airIn(pc) : 0); // air in a pump is the sound of a bath running out
  return Math.round(10 * Math.log10(all.reduce((sum, p) => sum + 10 ** (loud(p) / 10), 0)) - part(pc, 'case').hush + dustiness(pc) * 0.4);
}
export function benchmark(pc) {
  const fps = (part(pc, 'cpu').speed ** -4 + drawer(pc).speed ** -4) ** -0.25; // the lower of two limits, softened
  const memory = ((part(pc, 'ram1')?.gb && part(pc, 'ram2')?.gb) || kitOf(pc)?.ram1 ? 1 : 0.92) * (ramGb(pc) < 16 ? 0.9 : 1);
  return Math.round(fps * memory * (pc.parts.psu?.other ? 0.45 : 1) * 40 * (1 + (pc.tune || 0) / 100)); // some small PCs hold back when they do not know the brick
}

// What happens when power is pressed. `light` is the motherboard light that stays on.
// The text says only what a person would see. Working out why is the player's job.
export function boot(pc) {
  const bad = (slot) => !pc.parts[slot] || pc.parts[slot].broken;
  const stop = (light, text) => ({ ok: false, light, text });
  const off = neededCables(pc).filter((c) => !pc.cables[c]);
  if (bad('psu') || !pc.parts.board || off.includes('main') || (part(pc, 'psu').twin && HALVES.every(bad))) return stop('none', 'Nothing. No fans, no lights.');
  if (pc.parts.board.asleep) return stop('all', 'The fans spin up and stay up, all of them, as loud as they go. Every light on the board is on, and nothing else happens.');
  if (pc.parts.board.broken) return stop('all', 'Every light flashes once. Then silence.');
  if (bad('cpu') || off.includes('cpu')) return stop('cpu', 'The fans spin. The CPU light stays on.');
  if (part(pc, 'cpu').home && part(pc, 'cpu').home !== pc.parts.board.id) return stop('cpu', 'The fans spin. The CPU light stays on.');
  const sticks = ['ram1', 'ram2'].filter((s) => part(pc, s)?.gb); // the ones that only shine do not count
  if (!sticks.length || sticks.some((s) => pc.parts[s].broken)) return stop('dram', 'The fans spin. The CPU light goes out, and the DRAM light stays on.');
  if (burntPlug(pc) && pc.cables.gpu) return stop('vga', 'There is a smell of hot plastic, and the screen stays black. The VGA light stays on.');
  if (!canDraw(pc) || (eye(pc) && pc.parts.gpu.broken) || (pc.parts.gpu && !part(pc, 'gpu').blind && neededCables(pc).some((c) => ['gpu', 'riser'].includes(c) && !pc.cables[c]))) return stop('vga', 'It sounds alive, but the screen is black. The VGA light stays on.');
  if (bad('ssd')) return stop('boot', 'White text on a black screen: “No boot device found.” The BOOT light stays on.');
  const cooler = part(pc, 'cooler');
  if (hasLoop(pc) && pc.coolant.level && looseRing(pc)) return stop('leak', 'A coloured drop falls on the graphics card. Everything switches off.');
  if (cooler?.rad && !cooler.loop && pc.parts.cooler.broken) return stop('heat', 'The pump reads 0 RPM. Seconds later the processor passes 105 °C and everything switches off.');
  if (cooler?.rad && pc.parts.cooler.at === 'low') return stop('heat', 'You hear gurgling, like a drain. The processor climbs past 105 °C and everything switches off.');
  if (cooler?.loop && pc.coolant.murky) return stop('heat', 'It warms up slowly, minute by minute, until the processor passes 105 °C. The coolant looks like pond water.');
  if (cooler?.loop && (pc.coolant.level < FULL || neededCables(pc).some((c) => CABLES[c].tube && !pc.cables[c]))) return stop('heat', 'The pump whines, dry. The processor passes 105 °C and everything switches off.');
  if (onWater(pc)) {
    if (!pc.parts.pump || !pc.parts.tank) return stop('heat', 'It is very quiet. Nothing moves the water, and in less than a minute the processor passes 105 °C and everything switches off.');
    if (!pc.cables.pump) return stop('heat', 'The water stands as still as a pond. In less than a minute the processor passes 105 °C and everything switches off.');
    if (pc.parts.pump.broken) return stop('heat', 'Something clicks, over and over, where a pump should hum. The processor passes 105 °C and everything switches off.');
    if (pc.coolant.murky) return stop('heat', 'It warms up slowly, minute by minute, until the processor passes 105 °C. The coolant looks like pond water.');
    if (crusty(pc)) return stop('heat', 'The water hardly gets through. There is a white crust round the joints, like in an old kettle. The processor passes 105 °C and everything switches off.');
    if (!closed(pc) || pc.coolant.level < FULL) return stop('heat', 'The pump gurgles and spits, half on air. The processor passes 105 °C and everything switches off.');
    if (!pc.parts.rad1 && !pc.parts.rad2) return stop('heat', 'The water goes round and round, and is warmer every time. The processor passes 105 °C and everything switches off.');
    if (cooler && pc.paste && temperature(pc) > 100) return stop('heat', 'It runs well for ten minutes. By then the tubes are too hot to touch, and the processor passes 105 °C.');
  }
  // Taking the cooler off to add paste unplugs it too. In the same words as missing paste, it would seem that the paste had done nothing.
  if (pc.parts.cooler?.eaten) return stop('heat', 'It smells of wet coins. The bottom of the cooler crumbles like a biscuit, and the processor passes 105 °C.');
  if (cooler?.still && pc.parts.cooler.broken) return stop('heat', 'A picture appears. The cooler stays stone cold, while the processor under it passes 105 °C and everything switches off.');
  if (cooler?.still && pc.paste && temperature(pc) > 100) return stop('heat', 'It runs for a good while, without a sound. By then the cooler is too hot to touch, the air round it does not move, and the processor passes 105 °C.');
  if (cooler && (pc.parts.cooler.broken || (neededCables(pc).includes('fan') && !pc.cables.fan))) return stop('heat', 'A picture appears, but nothing turns on the cooler. A minute later the processor passes 105 °C and everything switches off.');
  if (!cooler || !pc.paste || temperature(pc) > 100) return stop('heat', 'A picture appears. A minute later the processor passes 105 °C and everything switches off.');
  if (load(pc) > part(pc, 'psu').watts) return stop('trip', 'It starts, a game begins to load, and the whole PC cuts out.');
  return { ok: true, light: 'ok', text: '' };
}

// ---------- Expansion cards ----------

// How wireless, sound or video capture is doing on a PC that runs. `state` is one of:
// ok, none (it cannot do this at all), off (on the desktop), lost (a card that is not all the way in, so nothing finds it), dead, or bare (nothing on its plug).
// `rate` is 0 unless it works. With two cards of a kind, the better working one counts. A sound card takes over from the plain sound of the board.
export function linkOf(pc, kind) {
  const at = wiredTo(pc, 'net') || (pc.wires?.power ? '' : pc.last?.net || ''); const slow = part(pc, 'beside')?.passes || Infinity; const seen = !!pc.wires?.screen || (!pc.wires?.power && pc.last?.screen) || part(pc, 'beside')?.poses; // off the bench, what was seen there still counts
  const cards = [...EXTRA_SLOTS, 'gpu'].filter((s) => part(pc, s)?.gives === kind).map((slot) => {
    const p = pc.parts[slot]; const own = PARTS[p.id]; const n = slot.at(-1);
    const state = p.crooked ? 'lost' : p.broken ? 'dead' : own.asleep && !p.taped ? 'asleep' : (neededCables(pc).includes(slot) && !pc.cables[slot] && slot !== 'gpu') || (own.feed && !pc.cables[`feed${n}`]) || (['net', 'remote'].includes(kind) && !at) ? 'bare' : kind === 'remote' && !seen ? 'blank' : 'ok';
    const share = shareOf(pc, own); const rate = kind === 'net' ? Math.min(slow, at.startsWith(slot) ? own.rate : 1000) : own.rate * share;
    return { slot, id: p.id, state, share, rate: state === 'ok' ? rate : 0 };
  }).sort((a, b) => b.rate - a.rate);
  const own = kind === 'wifi' ? part(pc, 'board')?.wifi || 0 : kind === 'net' ? Math.min(slow, GIVES.net.plain) : GIVES[kind].plain;
  const best = cards.length && !(kind === 'wifi' && own > cards[0].rate) ? cards[0] : { slot: '', id: '', state: own ? 'ok' : 'none', rate: own };
  return pc.off?.[kind] ? { ...best, state: 'off', rate: 0 } : best;
}
export const flipLink = (pc, kind) => { pc.off = { ...pc.off, [kind]: !pc.off?.[kind] }; };
// The best a list of parts can do, when everything in it works.
export const bestRate = (ids, kind) => Math.max(0, ...ids.map((id) => PARTS[id]).filter((p) => p.gives === kind).map((p) => p.rate));

// Whether the small screen inside the case shows anything while the PC runs.
export const screenLit = (pc) => !!pc.parts.screen && !pc.parts.screen.broken && !!pc.cables.screen;

// How many things stop this PC from working, for ears and eyes trained to notice. Parts that simply do not suit each other do not count.
export function faultCount(pc) {
  const { parts, coolant } = pc; const wet = part(pc, 'cooler')?.loop;
  const wrong = [
    ...['psu', 'board', 'cpu', 'cooler', 'ssd'].map((s) => !parts[s] || parts[s].broken), !canDraw(pc) || parts.gpu?.broken, !parts.ram1 && !parts.ram2, ...['ram1', 'ram2'].map((s) => parts[s]?.broken),
    ...neededCables(pc).map((c) => !pc.cables[c]), burntPlug(pc), parts.cpu && parts.cooler && !pc.paste, parts.cooler?.at === 'low',
    ...EXTRA_SLOTS.flatMap((s) => [parts[s]?.broken, parts[s]?.crooked]),
    onWater(pc) && (!parts.pump || !parts.tank || !closed(pc) || coolant.level < FULL), parts.pump?.broken, hasLoop(pc) && !wet && coolant.murky, !wet && parts.fits?.screws.includes(false), crusty(pc),
    wet && coolant.murky, wet && !coolant.murky && (coolant.level < FULL || parts.cooler.screws.includes(false)),
  ];
  return wrong.filter(Boolean).length;
}

export const looseScrews = (pc) => SLOT_IDS.filter((s) => pc.parts[s]?.screws.includes(false)).length > 0 || (pc.panel.on && pc.panel.screws.includes(false));

// ---------- Working on it by hand ----------

function removeBlock(pc, slot) {
  if (isFixed(pc, slot)) return 'It is part of the kit, and stays where it is.';
  if (slot === 'case' && kitOf(pc)) return SLOT_IDS.some((s) => pc.parts[s] && s !== 'case' && !DESK_SLOTS.includes(s) && (kitOf(pc)[s] !== pc.parts[s].id || pc.parts[s].broken || pc.parts[s].keep)) ? 'Something is still in it.' : '';
  if (slot === 'ssd' && HENS.every((h) => pc.parts[h])) return 'It is behind the four small computers. Take one of them out first.'; // nobody can reach past a full row
  const onTop = others(slot).filter((s) => pc.parts[s] && !HALVES.includes(s)); // the halves stay in their frame
  return onTop.length ? 'Something is still attached to it.' : '';
}

// A sandwich has the card and its plugs on the other side of the wall.
export const twoSided = (pc) => part(pc, 'case')?.shape === 'sandwich' || !!part(pc, 'board')?.behind;
const behind = (pc, { kind, slot }) => (part(pc, 'board')?.behind ? kind === 'cable' && ['main', 'cpu', 'fan'].includes(slot) : (slot === 'gpu' && kind !== 'pick' && kind !== 'route') || slot === 'riser');
// Everything the player can touch right now. The 3D view highlights these and nothing else.
export const targets = (pc, mode, held) => everything(pc, mode, held).filter((t) => mode === 'back' || !twoSided(pc) || t.slot === 'panel' || behind(pc, t) === !!pc.turned);
function everything(pc, mode, held) {
  const list = [];
  const add = (kind, slot, i, label) => list.push({ kind, slot, i, label });
  if (mode === 'back') {
    if (!pc.parts.case) return list;
    if (held?.wire) { for (const s of freeSockets(pc, held.wire)) add('plug', s.id, 0, `Push it into ${s.name}`); return list; }
    for (const w of wiresFor(pc)) { const at = wiredTo(pc, w); if (at) add('pull', w, 0, `Pull out the ${wireName(pc, w)}`); else if (freeSockets(pc, w).length) add('wire', w, 0, `Pick up the ${wireName(pc, w)}`); }
    return list;
  }
  const screws = (slot, have, want) => have.forEach((tight, i) => tight !== want && add('screw', slot, i, `${want ? 'Tighten' : 'Loosen'} ${slot === 'panel' ? 'side panel' : SLOTS[slot].name} screw`));
  // A box beside the PC, and whatever has a button, can be reached at any time.
  const knobs = () => { for (const s of [...GEAR_SLOTS, 'beside']) { const k = knobOf(pc, s); if (k) add('knob', s, 0, k.of[turnOf(pc, s)]); } };
  // The front only matters while somebody cleans, but it can go back on at any time.
  const front = () => { if (pc.frontOff) add('front', 'case', 0, 'Put the front back on'); else if (mode === 'clean' && opens(pc) && pc.dust.includes(true)) add('front', 'case', 0, 'Take off the front of the case'); };
  const outside = ['beside', ...(part(pc, 'case')?.bays ? BAYS : [])]; // drawers open at the front
  if (pc.panel.on) {
    for (const s of outside) if (mode === 'remove' && pc.parts[s]) add('part', s, 0, `Take away ${part(pc, s).name}`); else if (mode === 'install' && held?.id && !whyNotFit(pc, held.id, s)) add('slot', s, 0, s === 'beside' ? `Put ${PARTS[held.id].name} beside it` : `Slide ${PARTS[held.id].name} into ${SLOTS[s].name.slice(9)}`);
    if (mode === 'cable') knobs();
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
    if (held === 'paste' || PARTS[held?.id]?.type === 'paste') { if (pc.parts.cpu && !pc.parts.cooler && !pc.paste) add('paste', 'cpu', 0, held === 'paste' ? 'Spread thermal paste' : `Put on the ${PARTS[held.id].name}`); }
    else if (held === 'panel') { if (pc.parts.case) add('slot', 'panel', 0, 'Fit the side panel'); }
    else if (held?.coolant) { if (canFill(pc)) add('fill', 'cooler', 0, 'Squeeze in coolant'); }
    else if (held) {
      for (const slot of SLOT_IDS) {
        if (whyNotFit(pc, held.id, slot)) continue;
        const p = PARTS[held.id];
        if (RAD_SLOTS.includes(slot) && p.rad) { const spots = radiatorSpots(pc, p); ['top', 'front'].forEach((at, i) => spots[at] || list.push({ kind: 'slot', slot, i, rad: p.rad, label: `Fit ${p.name} with the radiator ${RADIATOR_AT[at]}` })); }
        else if (p.type === 'rad') list.push({ kind: 'slot', slot, i: slot === 'rad1' ? 0 : 1, rad: p.rad, at: RAD_AT[slot], label: `Hang ${p.name} ${RADIATOR_AT[slot === 'rad1' ? 'top' : 'front']}` });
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
    if (held?.tube) { // one end is on, and the other is in the hand
      for (const s of stops(pc)) if (canJoin(pc, held.tube, s)) add('join', s, 0, `Push the other end on to the ${SLOTS[s].name}`);
      add('end', held.tube, 0, 'Pull the tube off again');
      return list;
    }
    for (const s of looseEnds(pc)) add('end', s, 0, `Start a tube at the ${SLOTS[s].name}`);
    if (slackOf(pc)) add('cable', pc.slack, 0, `Push the ${cableName(pc, pc.slack)} all the way in`);
    for (const c of neededCables(pc)) if (!pc.cables[c] && !CABLES[c].lead) add('cable', c, 0, `${CABLES[c].tube ? 'Push in' : 'Plug in'} the ${cableName(pc, c)}`);
    for (const s of looseLights(pc)) add('cable', ledKey(s), 0, `Plug in the ${SLOTS[s].name}`);
    if (!list.length && pc.parts.case && neededCables(pc).length && !kitOf(pc) && !pc.tidy && !part(pc, 'board')?.behind) {
      for (const c of ROUTED) if (pc.cables[c]) add('pick', c, 0, `Move the ${CABLES[c].name}`);
      add('tie', null, 0, 'Tie the cables down');
    } else if (!list.length && pc.tidy && neatness(pc) < 1) add('untie', null, 0, 'Cut the tie');
    knobs();
  }
  if (mode === 'clean' && hasLoop(pc) && pc.coolant.murky) add('drain', 'cooler', 0, 'Drain the loop');
  if (mode === 'clean') pc.dust.forEach((d, i) => d && add('dust', null, i, doWhat(pc, i)));
  if (['clean', 'install'].includes(mode) && !held) front();
  return list;
}

// A loop can be filled once every tube is in.
export const canFill = (pc) => hasLoop(pc) && pc.coolant.level < FULL && !pc.coolant.murky && (!!part(pc, 'cooler')?.loop || closed(pc)) && neededCables(pc).every((c) => !CABLES[c].tube || pc.cables[c]);

// What it feels like when a part will not move.
export function whyNotTouch(pc, mode, slot) {
  if (mode !== 'remove') return '';
  if (pc.panel.on) return 'The side panel is in the way.';
  return removeBlock(pc, slot) || (pc.parts[slot]?.screws.includes(true) ? 'It wobbles, but something is holding it.' : '');
}

// A part that stays one customer's has no business in the PC of another.
// `keep` is a part that has to go back to its owner. `from` came out of a customer's PC, and is yours once that PC has gone home.
export const ownerOf = (item) => item.keep || item.from;
export const isElses = (item, job) => !!ownerOf(item) && ownerOf(item) !== job.id;
const loose = ({ screws, at, crooked, ...item }) => item; // a part once it is out of its PC
const isDecor = (slot) => DESK_SLOTS.includes(slot) || slot === 'sleeves' || slot === 'hub' || slot === 'screen' || !!slot?.startsWith('strip') || !!slot?.startsWith('led-');
// A part of a loop that comes out takes its tubes along. One that goes in opens the ring at the tank, or there would be no way to join it.
function openRing(pc, slot, gone) {
  if (slot === 'tube') { pc.joins = {}; pc.bends = {}; }
  for (const [from, to] of Object.entries(pc.joins || {})) if (gone ? from === slot || to === slot : to === 'tank') { delete pc.joins[from]; delete pc.bends?.[from]; }
}
const isWet = (id, slot) => !!(PARTS[id].loop || PARTS[id].water || PARTS[id].waterblock || LOOP_SLOTS.includes(slot));
const dryLoop = (pc) => Object.assign(pc.coolant, { level: 0, murky: false, tested: false, air: 0 });

// Carries out one target. Returns the item that was taken out, if any.
export function act(state, pc, target, held) {
  const { kind, slot, i } = target;
  if (kind === 'plug') plugIn(pc, held.wire, slot);
  if (kind === 'pull') pullOut(pc, slot);
  if (['wire', 'plug', 'pull'].includes(kind)) return null; // a PC may run while its wires come and go
  if (HOT.test(slot || '') || GEAR_SLOTS.includes(slot)) return actHot(state, pc, target, held);
  if (slot !== 'panel' && !['dust', 'front'].includes(kind)) pc.on = false; // nobody works inside a PC with the power on, but the side panel comes and goes as it likes, and dust can be blown out of one that runs
  // Screws, dust and the side panel cannot change how it runs, so earlier results still count.
  if (slot !== 'panel' && ['part', 'slot', 'paste', 'cable', 'join', 'fill', 'drain'].includes(kind) && !isDecor(slot)) Object.assign(pc, { verified: false, score: 0 });
  if (kind === 'screw') {
    const screws = slot === 'panel' ? pc.panel.screws : pc.parts[slot].screws;
    const to = !screws[i];
    if (owns(state, 'auto')) screws.fill(to); else screws[i] = to;
  }
  if (kind === 'part' && slot === 'panel') pc.panel.on = false;
  else if (kind === 'part') {
    const item = loose(pc.parts[slot]); const { id } = item;
    if (pc.tidy) untie(pc);
    if (slot === 'case' && kitOf(pc)) { item.holds = Object.fromEntries(Object.keys(kitOf(pc)).filter((s) => pc.parts[s]).map((s) => [s, pc.parts[s]])); for (const s in item.holds) delete pc.parts[s]; pc.cables = {}; pc.paste = false; } // it goes as one
    if (slot === 'psu' && PARTS[id].twin) { item.halves = Object.fromEntries(HALVES.filter((h) => pc.parts[h]).map((h) => [h, pc.parts[h]])); for (const h of HALVES) delete pc.parts[h]; }
    if (pc.parts[slot].screws.length) pc.out = { ...pc.out, [slot]: pc.parts[slot].screws.length };
    delete pc.parts[slot]; if (slot === 'case') delete pc.frontOff;
    for (const c of Object.keys(CABLES)) if (CABLES[c].from === slot || CABLES[c].to === slot) delete pc.cables[c];
    for (const c of Object.keys(pc.cables)) if (c === ledKey(slot) || (c.startsWith('led-') && (slot === 'board' || slot === 'hub'))) delete pc.cables[c];
    if (isWet(id, slot)) { dryLoop(pc); openRing(pc, slot, true); }
    untie(pc);
    if (slot === 'cooler' || slot === 'cpu') pc.paste = false;
    dropWires(pc);
    if (pc.tune && ['cpu', 'gpu', 'board'].includes(slot)) pc.tune = 0;
    state.items.push(item);
    return item;
  }
  if (kind === 'slot' && slot === 'panel') pc.panel = { on: true, screws: [false, false] };
  else if (kind === 'slot') {
    state.items.splice(state.items.indexOf(held), 1);
    pc.parts[slot] = { ...held, screws: Array(screwCount(held.id, slot)).fill(false) };
    if (slot === 'case' && kitOf(pc)) { delete pc.parts.case.holds; if (held.holds && !Array.isArray(held.holds)) { Object.assign(pc.parts, held.holds); if (!ownerOf(held)) for (const p of Object.values(held.holds)) { delete p.keep; delete p.from; } } else openKit(pc, held.used, held.holds); /* a list is from an older save */ if (pc.parts.cooler && !pc.parts.cpu) { state.items.push(loose(pc.parts.cooler)); delete pc.parts.cooler; } /* it goes on last, over a chip that is yet to come */ if (pc.parts.cooler) { pc.paste = true; for (const c of neededCables(pc)) pc.cables[c] = true; } }
    if (slot === 'psu' && !held.used) delete pc.scorched; if (slot === 'sleeves' && pc.scorched) delete pc.cables.gpu; // the new one is not in yet
    if (PARTS[held.id].twin) for (const h of HALVES) { const x = held.halves ? held.halves[h] : fitted('halfbrick', h, held.used); if (x) pc.parts[h] = x; if (x && !ownerOf(held)) { delete x.keep; delete x.from; } }
    if (PARTS[held.id].rad) pc.parts[slot].at = RAD_AT[slot] || ['top', 'front'][i];
    if (isWet(held.id, slot)) { dryLoop(pc); openRing(pc, slot, false); }
    if (pc.tidy) untie(pc);
  }
  if (kind === 'paste') { const p = PARTS[held?.id]; pc.paste = p ? p.kind : true; pc.warmed = false; if (p) state.items.splice(state.items.indexOf(held), 1); }
  if (kind === 'cable') {
    const second = slackOf(pc) === slot; if (second || slot === pc.slack || owns(state, 'cables')) delete pc.slack; if (!second && slot === 'gpu' && pc.scorched && !owns(state, 'cables')) pc.slack = 'gpu'; // where one has melted, the next one shows that there is a second push to it
    for (const c of owns(state, 'cables') ? [...neededCables(pc), ...looseLights(pc).map(ledKey)] : [slot]) pc.cables[c] = true;
    if (owns(state, 'neat') && allPlugged(pc)) runNeatly(pc);
  }
  if (kind === 'join') {
    pc.joins = { ...joinsOf(pc), [held.tube]: slot }; if (held.grade !== undefined) pc.bends = { ...pc.bends, [held.tube]: held.grade }; else delete pc.bends?.[held.tube];
    if (owns(state, 'neat') && allPlugged(pc)) runNeatly(pc);
  }
  if (kind === 'tie') { untie(pc); pc.tidy = true; } // notes where each cable runs, then holds it there
  if (kind === 'untie') untie(pc);
  if (kind === 'route') pc.routes = { ...pc.routes, [slot]: Object.keys(HOLES)[i] || 'loose' };
  if (kind === 'fill') Object.assign(pc.coolant, { color: held.coolant, level: pc.coolant.level + 1, tested: false, air: 1 });
  if (kind === 'drain') dryLoop(pc);
  if (kind === 'dust') clean(pc, i, owns(state, 'blower'));
  if (kind === 'front') { if (pc.frontOff) delete pc.frontOff; else pc.frontOff = true; }
  return null;
}

// Things that come and go while the PC runs, or that have nothing to do with it.
function actHot(state, pc, { kind, slot }, held) {
  let item = null; const half = HALVES.includes(slot);
  if (GEAR_SLOTS.includes(slot)) pc.tried = false; if (slot === 'beside') pc.steady = false;
  if (kind === 'knob') { turnKnob(pc, slot); return null; }
  if (kind === 'cable') { for (const c of owns(state, 'cables') ? neededCables(pc) : [slot]) pc.cables[c] = true; return null; }
  if (kind === 'part') {
    item = loose(pc.parts[slot]); delete item.mate; delete item.until; delete pc.parts[slot]; delete pc.cables[slot]; state.items.push(item);
    if (half && !HALVES.some((h) => pc.parts[h] && !pc.parts[h].broken)) Object.assign(pc, { on: false, verified: false }); // that was the half that carried it
  }
  if (kind === 'slot') { state.items.splice(state.items.indexOf(held), 1); pc.parts[slot] = { ...held, screws: [] }; if (slot === 'beside' && PARTS[held.id].tape) pc.parts.beside.until = tapeReady(state); }
  if (HENS.includes(slot)) pc.heard = false;
  if (BAYS.includes(slot)) teamChanged(state, pc);
  return item;
}
// How long the tape machine measures a new tape. Taking it out and putting it back starts all over again.
const TAPE_TIME = 110; const tapeReady = (state) => (state.relaxed ? nowOf(state) + 1 : nowOf(state) + TAPE_TIME);

// The water bench pumps air into a loop and watches the needle. A tight loop passes at once, and needs no night on the shelf.
export function airTest(state, pc) {
  if (!hasFitting(state, 'wetbench')) return 'You have nothing to test it with.';
  if (!hasLoop(pc) || pc.coolant.level < FULL || pc.coolant.murky) return 'There is no full loop to test.';
  if (looseRing(pc)) return 'The needle sinks, slowly. Somewhere a ring is loose.';
  Object.assign(pc.coolant, { tested: true, air: 0 }); return '';
}
// What pressing power does on the bench: the PC may be fine, and nobody can see it.
export function start(pc) {
  if (!pc.wires?.power) return { ok: false, light: 'none', text: "You press the button. It doesn't even click." };
  if (CARD_SLOTS.some((s) => part(pc, s)?.pins && !pc.cables[`pins${s.at(-1)}`])) return { ok: false, light: 'none', text: 'You press the button. It clicks under your finger, and that is all it does.' };
  const result = boot(pc); if (signal(pc)) return result;
  const text = result.ok ? 'It hums along, and every light on the board is green. The screen stays black.' : result.light === 'boot' ? 'It sounds alive, but the screen is black. The BOOT light stays on.' : result.text.replace('A picture appears.', 'The screen stays black.').replace('A picture appears, but', 'The screen stays black, and').replace('A picture appears.', '');
  return { ...result, text };
}
export function pressPower(pc) {
  // Bare aluminium does not survive a meeting with liquid metal. It takes one warm minute.
  if (pc.wires?.power && pc.paste === 'metal' && isAluminium(part(pc, 'cooler')) && !pc.parts.cooler.broken) { pc.parts.cooler.broken = pc.parts.cooler.eaten = true; }
  const result = start(pc);
  if (result.ok) { pc.warmed = pc.paste === 'pad'; pc.tows = !!part(pc, 'beside')?.tows && setRight(pc, 'beside'); }
  pc.on = result.ok;
  pc.verified = result.ok && signal(pc);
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
export function burn(part, rng) {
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

export const RESCUE_TIME = 40; // minutes the rig needs for one drive, a little under a real one
export const reading = (state, item) => item.until > state.time;
export const isDeadDrive = (item) => !!item.keep && item.broken && PARTS[item.id].type === 'ssd';
export function startRescue(state, item) {
  if (state.items.some((i) => reading(state, i))) return 'The rig is still busy with a drive.';
  item.until = state.time + RESCUE_TIME;
  return '';
}
// Without a clock on the wall, a time means nothing.
export const rigDone = (state, item) => (state.relaxed ? 'It will beep when it is done.' : `It should be done by ${clockText(item.until)}.`);
// Why the files cannot go on to the drive in the PC yet, or ''.
export function whyNotRestore(state, job) {
  const old = state.items.find((i) => i.keep === job.id);
  if (old?.until === undefined) return 'There is nothing to copy yet. It is all still on the old drive.';
  return reading(state, old) ? `The rig is still reading. ${rigDone(state, old)}` : '';
}
export function restore(state, job) {
  const why = whyNotRestore(state, job);
  if (!why) job.pc.parts.ssd.files = job.id;
  return why;
}

// ---------- The shop ----------

export const rentOf = (state) => BILLS[levelOf(state) - 1] + ROOMS.reduce((n, id) => n + (hasFitting(state, id) ? FITTINGS[id].rent : 0), 0);
export function levelOf(state) { return LEVELS.filter((xp) => state.xp >= xp).length; }
export const nextLevelXp = (state) => LEVELS[levelOf(state)] ?? null;
// One PC on the bench, one on the second bench, and six on the shelf: without the back room there is no place for more. That has a shelf of its own with another six.
// Five to begin with, because with four the shelf stood full of PCs waiting for parts in the first days, and a quick player had nothing to do.
export const maxJobs = (state) => Math.min(isOpen(state, 'backroom') ? Infinity : 7 + (hasFitting(state, 'bench2') ? 1 : 0), (owns(state, 'shelf') ? 6 : 5) + (hasFitting(state, 'bench2') ? 1 : 0) + ROOMS.reduce((n, id) => n + (isOpen(state, id) ? FITTINGS[id].jobs : 0), 0));
export const ROOMS = Object.keys(FITTINGS).filter((id) => FITTINGS[id].kind === 'room');
// A room is of use once its wall has come down. Walls that have been paid for and still stand are listed in `fit.standing`.
export const isOpen = (state, id) => hasFitting(state, id) && !state.fit.standing?.includes(id);
export function knock(state, id) { state.fit.standing = (state.fit.standing || []).filter((x) => x !== id); if (!state.fit.standing.length) delete state.fit.standing; }
export const jobDays = (state, job) => job.days + (owns(state, 'patience') && !job.rush ? 1 : 0);
export const daysLeft = (state, job) => job.due - state.day;
export const rushMissed = (state, job) => !!job.rush && (state.day > job.arrived || state.time > job.rush.by);
export const sellPrice = (state, item) => Math.round(priceOf(item) * (!item.used ? 0.8 : owns(state, 'salvage') ? 0.4 : 0.25));
export const partPrice = (state, id) => Math.round(PARTS[id].price * (owns(state, 'bulk') ? 0.95 : 1) * (1 - (DAYS[state.event?.id]?.off || 0)));
export const deliveryPrice = (state, speed) => (!owns(state, 'trade') ? DELIVERY[speed].price : speed === 'slow' ? 0 : DELIVERY[speed].price / 2);

export function newGame(rng = Math.random, relaxed = false) {
  const state = { v: 2, relaxed, day: 1, time: OPEN, cash: 300, xp: 0, ratings: [], regulars: {}, notes: [], inbox: [], jobs: [], market: [], items: [], orders: [], boxes: [], later: [], recent: [], tools: [], fit: newFit(), front: newFront(), display: [], bench: null, nextId: 1, today: { cash: 300, done: 0 }, ...newName() };
  firstMail(state, rng);
  planCallers(state, rng); planSpare(state, rng);
  return state;
}
// Two small jobs to begin with, and more as the day goes on.
function firstMail(state, rng) {
  for (const type of ['virus', 'dust']) { state.inbox.push(makeJob(state, type, rng)); cameIn(state, state.inbox.at(-1)); }
  planMail(state, rng, ['ram']);
}

// Parts can leave the game in an update. PCs and stock that use one go too, so the rest of the shop still opens.
function dropUnknown(state) {
  const whole = ({ pc }) => Object.values(pc.parts).every((p) => PARTS[p.id]);
  for (const list of ['inbox', 'jobs', 'market']) state[list] = state[list].filter(whole);
  for (const list of ['callers', 'later', 'spare']) state[list] = (state[list] || []).filter((c) => whole(c.job));
  state.items = state.items.filter((i) => PARTS[i.id]); for (const i of state.items) if (i.holds && !Array.isArray(i.holds) && !whole({ pc: { parts: i.holds } })) delete i.holds; // it opens like a new one then
  state.recent ??= [];
  // Shops saved before parts came in boxes have one plain list on order, and nothing that says where an old part came from.
  if (typeof state.orders[0] === 'string') state.orders = [state.orders];
  state.orders = state.orders.map((ids) => ids.filter((id) => PARTS[id])).filter((ids) => ids.length);
  state.boxes = (state.boxes || []).map((b) => ({ ...b, parts: b.parts.filter((id) => PARTS[id]) })).filter((b) => b.parts.length);
  for (const x of [...state.items, ...state.boxes]) for (const tie of ['keep', 'from']) if (typeof x[tie] === 'number' && !state.jobs.some((j) => j.id === x[tie])) delete x[tie]; // its owner is long gone
  for (const j of state.jobs) nameParts(j);
  state.fit ??= newFit(); // shops saved before they could be done up
  if (state.fit.owned.includes('window') && !state.fit.owned.includes('front')) state.fit.owned.push('front'); // the window came first once
  state.front = saneFront(state.front);
  state.display = (state.display || []).filter(whole);
  state.fit.owned = state.fit.owned.filter((id) => FITTINGS[id]); if (state.fit.standing) { state.fit.standing = [state.fit.standing].flat().filter((id) => ROOMS.includes(id) && state.fit.owned.includes(id)); if (!state.fit.standing.length) delete state.fit.standing; }
  for (const kind of Object.keys(LOOKS)) if (FITTINGS[state.fit[kind]]?.kind !== kind) state.fit[kind] = newFit()[kind];
  if (!DAYS[state.event?.id]) state.event = null; state.brews = !!state.brews;
  if (!(state.school?.by > 0)) state.school = null;
  // A project whose parts have left the game cannot be finished, so it is called off. So are PCs that belong to no project.
  const known = (kit) => !!kit && Object.values(kit).every((id) => PARTS[id]);
  state.mails = state.mails.filter((m) => m.kind !== 'offer' || (CONTRACTS[m.offer?.kind] && known(m.offer.kit)));
  const batch = [...state.inbox, ...state.jobs].filter((j) => j.type === 'contract');
  if (state.contract ? !(CONTRACTS[state.contract.kind] && state.contract.by > 0 && batch.every((j) => j.contract === state.contract.by && known(j.goals.kit))) : batch.length) callOff(state);
  if (!state.jobs.some((j) => j.id === state.bench)) state.bench = state.jobs[0]?.id ?? null;
  return state;
}

// Carries a shop from an older version over. Jobs in progress are lost, because the PCs in them have changed.
export function upgradeSave(old, rng = Math.random) {
  if (old?.v === 2) {
    // Shops saved before people came in have earned their name already.
    for (const [key, value] of Object.entries(newName(old.ratings))) old[key] ??= value;
    if (old.coach && !Array.isArray(old.coach.seen)) delete old.coach; // nothing the guide can work with
    for (const [name, t] of Object.entries(old.tales)) if (!TALES[name] || ![t?.n, t?.day, t?.bad].every(Number.isInteger) || t.n < 0) delete old.tales[name]; // out of somebody's file
    old.tally = { ...newName().tally, ...old.tally }; // newer counts start from nothing
    // Shops saved before lights and water loops existed have PCs without those fields.
    for (const j of [...old.inbox, ...old.jobs, ...old.market]) {
      const blank = emptyPc();
      for (const key of ['tidy', 'glow', 'coolant']) j.pc[key] ??= blank[key];
      if (j.type && !['flip', 'free'].includes(j.type)) j.brokenBefore ??= brokenSlots(j.pc);
      if (j.school === true) j.school = old.school?.by ?? 0; // from before school PCs knew their order
    }
    for (const { pc } of old.jobs) if (!pc.wires) leaveBench(pc); else { dropWires(pc); for (const [slot, n] of Object.entries(pc.out || {})) if (!SLOTS[slot] || !(n > 0 && n < 9)) delete pc.out[slot]; } // from before there was anything to plug in, or out of somebody's file
    for (const j of old.jobs) if (j.goals.files && j.pc.parts.ssd?.files === true) j.pc.parts.ssd.files = j.id; // from before drives knew whose files they hold
    old.notes = old.notes.filter((n) => FAULTS.includes(n.slice(6))); old.goals = old.goals.filter((id) => GOALS[id]); // there used to be notes on the walls, and an achievement for them
    return dropUnknown(old);
  }
  if (old?.v !== 1) return null;
  const { day, cash, xp, ratings, tools, items, orders } = old;
  const state = { ...newGame(rng), day, cash, xp, ratings, tools, items, orders, today: { cash, done: 0 }, ...newName(ratings) };
  dropUnknown(state);
  state.inbox = [];
  firstMail(state, rng);
  planCallers(state, rng);
  return state;
}

// ---------- Free build ----------

export const FREE_PCS = 8; // one on each bench and six on the shelf
// A workshop with everything in it and nobody waiting. It is a shop like any other, so the bench, the room and the files all work the same.
export function newFree(rng = Math.random) {
  const state = { ...newGame(rng, true), free: true, xp: LEVELS.at(-1), cash: 0, inbox: [], callers: [], later: [], spare: [], tools: Object.keys(TREE), notes: FAULTS.map((s) => `fault:${s}`) };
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
export const nameOf = (job) => job.name.trim() || 'No name'; // a build may be called nothing at all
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
    const model = newGame(rng); shop.front ??= {}; shop.boxes ??= []; shop.later ??= []; shop.recent ??= []; shop.brews ??= false; shop.tales ??= {}; shop.spare ??= []; // files from before parts came in boxes, mail at any time, and jobs that take turns
    for (const key of Object.keys(model)) if (!['bench', 'event', 'school', 'contract'].includes(key) && kind(shop[key]) !== kind(model[key])) return null;
    const state = upgradeSave(shop, rng);
    const shaped = (list, shape) => list.every((x) => Object.entries(shape).every(([key, type]) => typeof x?.[key] === type));
    if (!shaped(state.mails, { id: 'number', day: 'number', kind: 'string', from: 'string', subject: 'string', text: 'string' }) || !shaped(state.ledger, { day: 'number', amount: 'number', kind: 'string', text: 'string' })
      || !shaped(state.reviews, { day: 'number', stars: 'number', name: 'string', text: 'string' }) || ![...state.ratings, ...state.reviews.map((r) => r.stars)].every((stars) => [1, 2, 3, 4, 5].includes(stars))
      || !shaped(state.market, { id: 'number', price: 'number', arrived: 'number', seller: 'string', note: 'string' }) || !state.market.every(({ pc }) => WHOLE.every((s) => pc.parts[s] || (s === 'gpu' && canDraw(pc)))) || !shaped(state.display, { subject: 'string', paid: 'number', xp: 'number' })
      || !shaped([...state.inbox, ...state.jobs, ...state.callers.map((c) => c.job)], { xp: 'number', deposit: 'number', refund: 'number' }) || !state.jobs.every((j) => typeof j.due === 'number' || ['flip', 'free'].includes(j.type))
      || !shaped(state.boxes, { id: 'number', shop: 'string' }) || !shaped(state.later, { at: 'number' }) || !shaped(state.pickups, { name: 'string', stars: 'number', due: 'number', xp: 'number', at: 'number' })
      || !shaped([...state.inbox, ...state.callers.map((c) => c.job)], { subject: 'string', days: 'number', arrived: 'number' })) return null;
    if (!shaped(state.mails.filter((m) => m.offer).map((m) => m.offer), { pcs: 'number', days: 'number', pay: 'number', bonus: 'number' }) || (state.contract && !shaped([state.contract], { done: 'number', total: 'number', by: 'number', bonus: 'number' }))) return null;
    // A scan that makes no sense is forgotten, and can be run again.
    for (const { pc } of [...state.inbox, ...state.jobs, ...state.market, ...state.callers.map((c) => c.job)]) if (pc.radio && !/^io-\d+-\d+$/.test(pc.radio.loud)) delete pc.radio; else if (pc.found && !(Array.isArray(pc.found) && shaped(pc.found, { name: 'string', where: 'string', opened: 'string', own: 'boolean' }))) pc.found = null;
    for (const key of ['tally', 'today']) for (const part of Object.keys(model[key])) if (typeof state[key][part] !== 'number') return null;
    // Every PC has to be one the game can work with.
    for (const job of [...state.inbox, ...state.jobs, ...state.callers.map((c) => c.job), ...[...state.later, ...state.spare].map((c) => c.job)]) { checklist(job); boot(job.pc); if (typeof job.id !== 'number' || typeof job.pay !== 'number' || typeof job.text !== 'string' || typeof job.name !== 'string') return null; }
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
function post(state, kind, from, subject, text, more = {}) {
  const all = [...state.mails, { id: state.nextId++, day: state.day, kind, from, subject, text, read: false, ...more }];
  state.mails = all.filter((m, i) => i >= all.length - 30 || standing(state, m)); // an offer waits its three days, however many receipts come in
}
const pick2 = (list, state) => list[state.ratings.length % list.length];
function wordsFrom(state, { name, stars, style = 0, finale, charge, found, honest }) {
  if (finale) return FINALE[finale - 1].thanks || 'It started. I heard it start.';
  if (honest) return pick2(HONEST, state); if (found) return pick2(FOUND_OUT, state); if (charge === 'nothing' && stars === 5) return pick2(FOR_NOTHING, state);
  const known = REGULARS[name];
  const list = known ? (stars === 5 ? known.joy : stars === 4 ? known.fine : known.cross) : style >= 75 && stars === 5 ? REACTIONS.style : REACTIONS[stars] || REACTIONS[1];
  return list[state.ratings.length % list.length];
}
// Overnight mail: a word from someone whose PC went home, and now and then some junk.
function nightMail(state, rng) {
  const today = state.reviews.filter((r) => r.day === state.day - 1);
  const cross = today.find((r) => r.stars <= 2); const glad = today.find((r) => r.stars === 5);
  if (cross) post(state, 'person', cross.name, 'About my PC', REGULARS[cross.name] ? cross.text : `${cross.text} I've left a review, and I'm afraid it isn't a good one.`);
  else if (glad && rng() < 0.5) { const [subject, text] = pick(REGULARS[glad.name]?.thanks || THANKS, rng); post(state, 'person', glad.name, subject, text); }
  if (rng() < 0.35) { const [from, subject, text] = pick(SPAM, rng); post(state, 'junk', from, subject, text); }
}

// ---------- The stories of the regulars ----------

const TALE_GAP = 3; // days between one part of a story and the next
const taleOf = (state, name) => state.tales[name] || { n: 0, day: -TALE_GAP, bad: 0 };
// Once a day at most, the next part of a story comes in place of an ordinary mail, so there is no more work than before.
// Its mail finds a place in a full mailbox and waits there until it is answered. A part counts once the PC has gone home; until then it comes again. Whoever is furthest along goes first, so that stories end.
function tellTale(state, rng) {
  const ready = (name) => state.day - taleOf(state, name).day >= TALE_GAP && (state.regulars[name]?.bad || 0) < 2;
  const over = Object.keys(TALES).find((name) => ready(name) && taleOf(state, name).n === TALES[name].visits.length);
  if (over) { const t = state.tales[over]; post(state, 'person', over, ...TALES[over][t.bad ? 'cool' : 'good'], { last: true }); t.n += 1; }
  if (!state.later.length) return;
  const [slot] = state.later.splice(Math.floor(rng() * state.later.length), 1); const open = openJobs(state); const around = namesAround(state); const soon = tooSoon(state, slot.at, APART);
  const could = Object.keys(TALES).map((name) => ({ name, visit: TALES[name].visits[taleOf(state, name).n], n: taleOf(state, name).n, dice: rng() }))
    .filter(({ name, visit }) => visit && ready(name) && !around.includes(name) && open.includes(visit.type) && !soon.includes(visit.type)).sort((a, b) => b.n - a.n || a.dice - b.dice);
  if (could.length) {
    const [{ name, visit, n }] = could; const shop = visit.old ? { ...state, xp: 0 } : state;
    for (let i = 0; i < 40; i++) {
      const job = makeJob(shop, visit.type, rng, false, false, name, visit.letter); state.nextId = shop.nextId;
      if (job.type === visit.type && (!visit.ok || visit.ok(job.goals))) { slot.job = Object.assign(job, { tale: n + 1, told: n + 1 }); state.tales[name] = { ...taleOf(state, name), day: state.day }; break; }
    }
  }
  state.later.push(slot); state.later.sort((a, b) => a.at - b.at);
}

// ---------- Days that are not like the others ----------

// From day 4, about one day in three is special, never two in a row, and never one of the last three again.
function planDay(state, rng) {
  const quiet = state.event !== null; state.event = null;
  if (state.brews) { state.brews = false; state.event = { id: 'storm' }; return; }
  if (quiet || rng() > 0.5) return;
  const level = levelOf(state);
  const could = Object.keys(DAYS).filter((id) => state.day >= DAYS[id].from && level >= DAYS[id].level && !state.pastDays.includes(id) && !(id === 'cut' && state.relaxed) && !(id === 'school' && state.school));
  if (!could.length) return;
  const id = pick(could, rng);
  state.pastDays = [...state.pastDays, id].slice(-3); if (id === 'storm') { state.brews = true; return; } // it is only on its way
  state.event = { id };
  if (id === 'cut') { const from = OPEN + 120 + Math.floor(rng() * 180); Object.assign(state.event, { from, to: from + 75 + Math.floor(rng() * 45) }); }
}
// Special days bring their own kind of trouble, most of the time.
// `at` is when the job comes in. A type that comes just before or after that moment has to wait, except on special days.
function likely(state, open, rng, at = 0) {
  const types = (DAYS[state.event?.id]?.types || []).filter((t) => open.includes(t));
  if (types.length && rng() < 0.7) return pick(types, rng);
  const soon = tooSoon(state, at, Math.min(APART, Math.floor((new Set(open).size - 1) / 2)));
  const list = open.filter((t) => !soon.includes(t)); return pick([...list, ...list.filter((t) => JOBS[t].often)], rng);
}
// The job itself. When nothing suits a type, makeJob turns to another, which may have been here a moment ago. So then it is drawn again.
function nextJob(state, open, rng, at, ...how) { for (;;) { const type = likely(state, open, rng, at); const job = makeJob(state, type, rng, ...how); if (job.type === type) return job; } }
const APART = 3; // how many others come in before a type of job returns, once there are enough types
// The types on both sides of a moment today: what came in last, then everybody still expected.
function tooSoon(state, at, n) {
  const list = [...state.recent.map((type) => ({ at: 0, type })), ...[...state.callers, ...state.later].filter((c) => !c.came).map((c) => ({ at: c.at, type: c.job.type }))].sort((a, b) => a.at - b.at);
  const i = list.filter((x) => x.at <= at).length;
  return list.slice(Math.max(0, i - n), i + n).map((x) => x.type);
}
const cameIn = (state, job) => { state.recent = [...state.recent, job.type].slice(-APART); };
export const streetDark = (state) => state.event?.id === 'cut' && state.time >= state.event.from && state.time < state.event.to;
// A battery box of the shop's own keeps the bench and the computer going. It wears out: see endDay.
export const powerOut = (state) => streetDark(state) && !hasFitting(state, 'battery');
// Five small jobs from one customer, and a bonus when all of them are back in time.
function schoolJobs(state, rng) {
  const types = SCHOOL.types.filter((t) => JOBS[t].level <= levelOf(state));
  state.school = { done: 0, by: state.day + SCHOOL.days, bonus: 200 + 60 * levelOf(state) };
  for (let i = 1; i <= SCHOOL.pcs; i++) {
    const job = makeJob(state, pick(types, rng), rng, false, false, `${SCHOOL.name} ${i}`);
    state.inbox.push(Object.assign(job, { school: state.school.by, days: SCHOOL.days, text: `PC ${i} of ${SCHOOL.pcs}. ${job.text} There's $${state.school.bonus} extra if all ${SCHOOL.pcs} are back by the end of day ${state.school.by}.` }));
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
  event: null, brews: false, pastDays: [], school: null, contract: null, ledger: [], mails: [], reviews: [], callers: [], pickups: [], goals: [], tales: {}, spare: [], finale: 0, rep: Math.max(0, ratings.reduce((sum, stars) => sum + REP[stars], 0)),
  tally: { served: ratings.length, streak: 0, best: 0, counter: 0, rush: 0, flips: 0, style: 0, loops: 0, mend: 0, rescue: 0, tune: 0, keys: 0, plumb: 0, neat: 0, contracts: 0 },
});
export const rankOf = (state) => RANKS.filter((r) => state.rep >= r.at).length - 1;
// How popular the shop is, from 0 to 100, by its latest reviews. The rank is for ever, but this can fall again.
const LATEST = 30; const WORTH = [0, 0, 15, 40, 75, 100]; // what one to five stars are worth
export function popularity(state) {
  return Math.round(state.ratings.slice(-LATEST).reduce((sum, stars) => sum + WORTH[stars], 0) / LATEST); // a handful of reviews is not a name yet
}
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
  const fame = popularity(state); const level = levelOf(state);
  // The first days bring one visitor each, once you have had a minute to look round.
  const count = state.day <= 4 ? 1 : 1 + (rng() < 0.3 + fame / 160 ? 1 : 0) + (fame >= 75 && rng() < 0.5 ? 1 : 0) + (DAYS[state.event?.id]?.visitors || 0);
  const open = openJobs(state).filter((t) => t !== 'build' && !JOBS[t].mail); // nobody carries in a PC that does not exist yet
  state.callers = [];
  for (let i = 0; i < count; i++) {
    const at = Math.round((state.day <= 2 ? OPEN + 60 : OPEN + 30) + ((i + rng()) * (state.day <= 2 ? 150 : 390)) / count);
    state.callers.push({ at, came: false, job: nextJob(state, open, rng, at, !state.relaxed && at < OPEN + 90, true) });
  }
  const ready = level >= FINALE_LEVEL && (state.finale > 0 || rankOf(state) === RANKS.length - 1); // a smaller shop never thinks up what R. asks for, and would look for it for ever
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
// Mail that comes in while the shop is open: when, and which job. They are thought up in the morning, so nobody waits for them later.
const FULL_BOX = 8;
const waitingMail = (state) => state.inbox.filter((j) => !j.contract && !j.school && !j.tale).length;
function planMail(state, rng, first = []) {
  const level = levelOf(state); const open = openJobs(state); const count = 3 + (rng() < 0.5 ? 1 : 0) + (level >= 4 ? 1 : 0); const from = OPEN + 40; const span = CLOSE - 150 - from; state.later = [];
  for (let i = 0; i < count; i++) { const at = Math.round(from + ((i + rng()) * span) / count); const rush = !state.relaxed && at < OPEN + 60; state.later.push({ at, job: first[i] ? makeJob(state, first[i], rng, rush) : nextJob(state, open, rng, at, rush) }); }
}
// Brings whatever is due, and says what it was. A full mailbox takes no more, and overnight one place is kept for a job that needs no parts.
export function bringMail(state, all = false) {
  const come = [];
  while (state.later.length && (all || state.later[0].at <= state.time)) { const { job } = state.later.shift(); if (job.tale || waitingMail(state) < FULL_BOX - (all ? 1 : 0)) { state.inbox.push(job); come.push(job); cameIn(state, job); } }
  return come;
}
// ---------- Quiet hours ----------
// In the first days there is less to do than a quick player can do. Whoever has nothing left gets the next letter at once, and then a small job that stood by. Nobody else notices, and what is not needed is thrown away at night.
const SOON = 6; const QUIET_DAYS = 5; const SPARES = 2;
function planSpare(state, rng) {
  state.spare = []; if (state.day > QUIET_DAYS) return;
  const small = openJobs(state).filter((t) => JOBS[t].level <= 2 && !JOBS[t].gear && !JOBS[t].mail && t !== 'build');
  for (let i = 0; i < SPARES; i++) state.spare.push({ job: nextJob(state, small, rng, CLOSE) });
}
// A PC whose parts are on their way asks for nothing today.
const waitsForParts = (state, { pc, plan, before }) => { const coming = state.orders.flat(); return coming.length > 0 && [...Object.values(plan || {}), ...Object.entries(before || {}).filter(([s]) => !pc.parts[s] || pc.parts[s].broken).map(([, id]) => id)].some((id) => coming.includes(id)); };
export const nothingToDo = (state) => !state.inbox.length && !state.pickups.length && !state.callers[0]?.came && state.jobs.length < maxJobs(state) && (state.relaxed || state.time < CLOSE - 60) && state.jobs.every((j) => waitsForParts(state, j));
export function hurryMail(state, idle = nothingToDo(state)) {
  if (state.free || !idle) return; const at = state.time + SOON;
  if (state.later.length) state.later[0].at = Math.min(state.later[0].at, at); else if (state.spare.length) state.later.push({ at, job: state.spare.shift().job });
}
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
  if (first && first.at <= time) { first.came = true; cameIn(state, first.job); first.until = time + patience(state); return { ...news, came: true, caller: first }; }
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

// Whatever is in a customer's PC when it comes in is theirs, also once it has been taken out.
function nameParts(job) {
  if (allYours(job)) return;
  for (const [slot, id] of Object.entries(job.before)) { const p = job.pc.parts[slot]; if (p?.used && p.id === id) p.from = job.id; }
}
export function accept(state, id) {
  if (state.jobs.length >= maxJobs(state)) return 'Your shelf is full.';
  const i = state.inbox.findIndex((j) => j.id === id);
  if (rushMissed(state, state.inbox[i])) return 'Too late for that one. They found someone else.';
  const [job] = state.inbox.splice(i, 1);
  job.due = job.contract || state.day + jobDays(state, job);
  nameParts(job); if (job.goals.clean) job.came = { dust: [...job.pc.dust], tidy: job.pc.tidy, routes: job.pc.routes };
  if (job.pc.parts.beside?.until) job.pc.parts.beside.until = tapeReady(state);
  if (job.goals.kit) state.boxes.push({ id: state.nextId++, shop: job.name, parts: Object.values(job.goals.kit), keep: job.id }); // their parts come with it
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
  post(state, 'receipt', 'Parts & Parcel', `Your order: $${total.toLocaleString('en-US')}`, `${lines.join(', ')}. ${speed === 'fast' ? 'The box should be with you already.' : 'It will be on your doorstep in the morning.'} Thank you for keeping us in cardboard.`);
  if (speed === 'fast') arrive(state, ids); else state.orders.push([...ids]);
  return '';
}
const arrive = (state, ids) => state.boxes.push({ id: state.nextId++, shop: 'Parts & Parcel', parts: [...ids] });
// Cuts one open. What is in it goes into the stock, and is handed back so that it can be shown.
export function openBox(state, id) {
  const i = state.boxes.findIndex((b) => b.id === id); if (i < 0) return null;
  const [box] = state.boxes.splice(i, 1);
  state.items.push(...box.parts.map((p) => ({ id: p, broken: false, used: false, ...(box.keep ? { keep: box.keep } : {}) })));
  return box;
}

export function sell(state, item) {
  if (ownerOf(item)) return; // it is not yours, or not yet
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
  if (!KB.goesIn(kb, kb.switch)) return 'Those switches do not go into that board.';
  const cost = KB.costOf(kb); const item = { id: 'custom', broken: false, used: false, kb: { ...kb, mods: [...kb.mods] } };
  if (!state.free) { if (state.cash - cost < OVERDRAFT) return `That would take you past your ${-OVERDRAFT} dollar overdraft.`; pay(state, -cost, 'Keyboard parts', 'parts'); }
  state.items.push(item);
  return '';
}

// ---------- Doing up the shop ----------

export const APPEAL_PAY = 0.02;
const newFit = () => ({ owned: [], paint: 'teal', floor: 'boards', lamps: 'shades', sleeves: 'rolled' });
export const hasFitting = (state, id) => !FITTINGS[id].price || state.fit.owned.includes(id);
// How good a PC looks in the window, from its best score over every theme: 0 to 3 points, at the marks customers praise.
export const showing = (pc) => { const best = Math.max(...Object.keys(THEMES).map((theme) => styleOf(pc, { theme }).total)); return [60, 75, 90].filter((mark) => best >= mark).length; };
// The best thing bought of each kind counts, so changing back to an old favourite costs nothing.
export function appeal(state) {
  const best = {};
  for (const id of state.fit.owned) { const { kind, appeal: n } = FITTINGS[id]; const key = LOOKS[kind] ? kind : id; best[key] = Math.max(best[key] || 0, n); }
  return rankOf(state) + Object.values(best).reduce((a, b) => a + b, 0) + state.display.reduce((n, d) => n + showing(d.pc), 0) + charm(state);
}
// ---------- The shelf in the window ----------
// A handful of small things makes people stop, and more than six fit nowhere.
export const charm = (state) => (hasFitting(state, 'front') ? Math.floor(state.front.spots.filter(Boolean).length / 3) : 0);
// What could go there: things of your own from the stock, one of each kind, and whatever you bought for it. In free build every part there is.
export function forSpot(state) {
  const out = new Map(); const items = state.free ? Object.keys(PARTS).filter((id) => !PARTS[id].made).map((id) => ({ id, used: false, broken: false })) : state.items;
  for (const item of items) if (SHOWABLE.includes(PARTS[item.id].type) && !ownerOf(item) && !item.until && (!out.has(item.id) || item.kb)) out.set(item.kb ? `${item.id} ${out.size}` : item.id, { item });
  return [...Object.keys(FITTINGS).filter((id) => FITTINGS[id].kind === 'decor' && hasFitting(state, id) && !state.front.spots.some((s) => s?.decor === id)).map((decor) => ({ decor })), ...out.values()];
}
// Puts something in a place, or takes away what is there. Parts come out of your stock, and go back to it.
export function setSpot(state, i, what = null) {
  if (!hasFitting(state, 'front') || !(i in state.front.spots)) return false;
  if (what && !(what.decor ? forSpot(state).some((x) => x.decor === what.decor) : state.free || (state.items.includes(what.item) && !ownerOf(what.item)))) return false;
  const old = state.front.spots[i]; if (old?.item && !state.free) state.items.push(old.item);
  if (what?.item && !state.free) state.items.splice(state.items.indexOf(what.item), 1);
  state.front.spots[i] = what && (what.decor ? { decor: what.decor } : { item: what.item }); return true;
}
export function setSign(state, sign) { state.front.sign = saneFront({ sign: { ...state.front.sign, ...sign, name: cleanSign(sign.name ?? state.front.sign.name) } }).sign; }
export const shopName = (state) => (hasFitting(state, 'front') ? state.front.sign.name : ''); // until then R.'s old sign hangs there
export const appealPay = (state) => Math.round(appeal(state) * APPEAL_PAY * 100);
// Money customers have already paid for parts. Spending it on something big would leave no way to finish their PCs.
const promised = (state) => state.jobs.reduce((sum, j) => sum + j.deposit, 0);
export function whyNotFitting(state, id) {
  const { price, level } = FITTINGS[id];
  if (hasFitting(state, id)) return '';
  const missing = [FITTINGS[id].needs || []].flat().find((x) => !isOpen(state, x)); if (missing) return `Needs ${FITTINGS[missing].name}${hasFitting(state, missing) ? ', and its wall is still standing' : ''}`;
  if (levelOf(state) < level) return `Needs level ${level}`;
  if (state.cash < price) return 'You cannot afford that yet';
  const kept = price > 1500 ? promised(state) : 0;
  return state.cash - kept < price ? `$${kept.toLocaleString('en-US')} of your money is for customers' parts` : '';
}
// Buys it if need be, and puts it up.
export function fitOut(state, id, rng = Math.random) {
  const why = whyNotFitting(state, id);
  if (why) return why;
  const { kind, price } = FITTINGS[id];
  if (!hasFitting(state, id)) { pay(state, -price, FITTINGS[id].name, 'shop'); state.fit.owned.push(id); if (kind === 'room') state.fit.standing = [...(state.fit.standing || []), id]; if (kind === 'gear' && !state.free) state.inbox.push(makeJob(state, JOB_TYPES.find((t) => JOBS[t].gear === id), rng)); } // word gets out at once
  if (LOOKS[kind]) state.fit[kind] = id;
  return '';
}
export const showPlaces = (state) => (hasFitting(state, 'window') ? PLACES.window : 0) + (isOpen(state, 'annex') ? PLACES.annex : 0);
export const canDisplay = (state) => state.display.length < showPlaces(state);
// A finished PC of your own goes in the window. It can be sold from there on any later day.
export function putInWindow(state, job) {
  if (!['flip', 'free'].includes(job.type) || !canDisplay(state) || checklist(job).some((c) => c.must && !c.ok)) return false;
  job.pc.turned = false; leaveBench(job.pc);
  state.display.push({ pc: job.pc, subject: job.subject || nameOf(job), paid: job.paid || 0, xp: job.xp });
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
  const id = state.nextId++; const seller = pick(NAMES, rng); const note = pick(SELLER_NOTES, rng); soil(pc, note, id, true);
  return { id, seller, note, price: round5(worth * (0.5 + rng() * 0.35)), arrived: state.day, pc };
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
  for (const i of state.items) if (ownerOf(i) === job.id) { delete i.keep; delete i.from; delete i.until; } // whatever they left behind is yours now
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

// A PC that came to be cleaned, as it was and as it is, with the side panel off so that it shows. Nothing when it is not clean yet.
export function beforeAndAfter({ pc, came }) {
  if (!Array.isArray(came?.dust) || !came.dust.includes(true) || pc.dust.includes(true)) return null;
  const { frontOff, thin, slack, ...clean } = { ...pc, on: false, panel: { on: false, screws: [false, false] } }; return [{ ...clean, ...came }, clean];
}
// Sends a PC back. An emailed job is paid at once. Somebody who came in person comes back for it, and pays at the counter.
export function finish(state, job, charge = 'all') {
  const list = checklist(job);
  if (list.some((c) => c.must && !c.ok)) return null;
  if (job.type === 'flip') { dropJob(state, job); return sellPc(state, job.pc, job.paid, job.xp); }
  if (job.type === 'contract') return deliver(state, job);
  const late = Math.max(0, -daysLeft(state, job));
  const missed = rushMissed(state, job);
  const stars = Math.max(1, (list.every((c) => c.ok) ? 5 : 4) - late - (missed ? 1 : 0) - (job.lost ? 1 : 0));
  const fond = REGULARS[job.name] && (state.regulars[job.name]?.last || 0) >= 4;
  // Nothing was broken, so what it costs is a question of character. Whoever pays in full for a flick of a switch sometimes hears about it.
  if (job.nothing) job.pay = round5(job.pay * CHARGES[charge][1]);
  const found = !!job.nothing && charge === 'all' && job.id % 5 < 2;
  const tip = stars === 5 && !(job.nothing && charge === 'nothing') ? Math.round((job.pay - job.deposit) * (fond ? 0.3 : 0.15) * (owns(state, 'charm') ? 1.5 : 1) * (job.inPerson && DAYS[state.event?.id]?.tips || 1)) : 0;
  const extra = job.rush && !missed ? job.rush.extra : 0;
  const style = job.goals.style ? styleOf(job.pc, job.goals.style).total : 0;
  const xp = Math.round((job.xp * stars * (style >= 90 ? 1.5 : 1)) / 5);
  const praise = style >= 75 ? Math.round((job.pay - job.deposit) * (style >= 90 ? 0.5 : 0.25) * (owns(state, 'stylist') ? 1.5 : 1)) : 0;
  const neat = job.messy && neatness(job.pc) === 1 ? Math.round((job.pay - job.deposit) * 0.1) : 0; // only for cables you have put right yourself
  const bent = job.goals.hard ? craft(job.pc) : 0; const glass = bent >= FINE ? Math.round((job.pay - job.deposit) * (bent >= 90 ? 0.3 : 0.15)) : 0;
  dropJob(state, job);
  const done = { ...(job.nothing ? { charge, found } : {}), type: job.type, name: job.name, stars: found ? Math.max(1, stars - 2) : stars, pay: job.pay, due: job.pay - job.deposit + job.refund + tip + extra + praise + neat + glass, neat, glass, refund: job.refund, tip, extra, style, praise, missed, late, lost: job.lost?.length || 0, xp, loop: !!job.goals.loop, finale: job.finale || 0, tale: job.tale || 0, school: job.school };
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
  if (done.charge === 'nothing') state.rep += 3; // people talk about a shop like that
  if (done.inPerson) tally.counter += 1;
  if (done.extra) tally.rush += 1;
  if (done.loop) tally.loops += 1;
  if (done.neat) tally.neat += 1;
  if (JOBS[done.type]?.gear) tally[done.type] = (tally[done.type] || 0) + 1;
  tally.style = Math.max(tally.style, done.style);
  if (done.school && done.school === state.school?.by && (state.school.done += 1) === SCHOOL.pcs) { // a late PC from an older order does not count
    done.bonus = state.school.bonus; pay(state, done.bonus, `Bonus from ${SCHOOL.name}`, 'jobs'); state.school = null;
  }
  if (done.finale) state.finale = Math.max(state.finale, done.finale);
  if (done.tale) { const t = taleOf(state, done.name); state.tales[done.name] = { n: Math.max(t.n, done.tale), day: state.day, bad: t.bad + (done.stars <= 3 ? 1 : 0) }; }
  if (done.finale === FINALE.length) state.keepsake = done.box;
  return { ...done, level: levelOf(state) > levelBefore ? levelOf(state) : 0 };
}

// ---------- Projects for system integrators ----------

// Every so often a client writes to a shop that people speak well of. One project at a time is plenty.
export const standing = (state, mail) => !!mail.offer && !mail.signed && state.day - mail.day < OFFER_DAYS;
function offerProject(state, rng) {
  if (state.contract || state.mails.some((m) => standing(state, m)) || rng() > 0.3) return;
  const could = Object.keys(CONTRACTS).filter((id) => levelOf(state) >= CONTRACTS[id].level && popularity(state) >= CONTRACTS[id].popular).slice(-2); // the largest ones they trust the shop with
  if (!could.length) return;
  const kind = pick(could, rng); const c = CONTRACTS[kind]; const pc = assemble(levelOf(state), rng, c.wish); if (!pc) return;
  post(state, 'offer', c.client, c.title, c.text, { offer: { kind, kit: partIds(pc), pcs: c.pcs, days: c.days, pay: round5(c.each + partsCost(pc) * 0.06), bonus: c.bonus } });
}
export function whyNotSign(state, mail) { return state.contract ? `Finish the work for ${CONTRACTS[state.contract.kind].client} first.` : standing(state, mail) ? '' : 'They have found somebody else.'; }
export function sign(state, id) {
  const mail = state.mails.find((m) => m.id === id); const why = whyNotSign(state, mail); if (why) return why;
  const { kind, kit, pcs, days, pay: each, bonus } = mail.offer; const c = CONTRACTS[kind]; mail.signed = true;
  state.contract = { kind, done: 0, total: pcs, by: state.day + days, bonus };
  for (let i = 1; i <= pcs; i++) state.inbox.push({ id: state.nextId++, type: 'contract', contract: state.contract.by, name: c.client, subject: `${c.name}, PC ${i} of ${pcs}`, text: `One of ${pcs}, all the same. The parts are in the box, and they are counted. The work is done when all of them are, by the end of day ${state.contract.by}.`, goals: { kit: { ...kit } }, plan: {}, pay: each, refund: 0, deposit: 0, xp: 70 + c.level * 10, days, arrived: state.day, before: {}, brokenBefore: [], pc: emptyPc() });
  return '';
}
// The box goes back to them with everything that came in it.
function sendBox(state, job) { for (const list of ['items', 'boxes']) state[list] = state[list].filter((i) => i.keep !== job.id); dropJob(state, job); }
// The same for a PC that is not finished, but whatever you put in yourself is yours to keep.
function putAside(state, job) { state.items.push(...Object.values(job.pc.parts).filter((p) => !p.keep).map(loose)); sendBox(state, job); }
function callOff(state) {
  for (const j of state.jobs.filter((x) => x.type === 'contract')) putAside(state, j);
  state.inbox = state.inbox.filter((j) => j.type !== 'contract'); state.contract = null;
}
function deliver(state, job) {
  const levelBefore = levelOf(state); const c = state.contract; const { client } = CONTRACTS[c.kind];
  sendBox(state, job); c.done += 1; pay(state, job.pay, `${client}, PC ${c.done} of ${c.total}`, 'jobs'); state.xp += job.xp; state.today.done += 1; state.tally.served += 1;
  const d = { type: 'contract', name: client, pay: job.pay, xp: job.xp, done: c.done, total: c.total, bonus: 0, words: '' };
  if (c.done === c.total) {
    d.bonus = c.bonus; d.words = CLIENT_WORDS.done[state.tally.contracts % CLIENT_WORDS.done.length]; pay(state, c.bonus, `${client}, project finished`, 'jobs');
    state.tally.contracts += 1; state.contract = null; rate(state, { name: client }, 5, d.words);
  }
  return { ...d, level: levelOf(state) > levelBefore ? levelOf(state) : 0 };
}

// What a customer is owed for parts that are no longer in their PC. A broken part counts as theirs only where it was broken already.
// The price is never lower for a broken part, or giving up would be a free way to test one.
export function missingParts({ pc, before, brokenBefore = [] }) {
  const worth = (type, id) => SLOT_IDS.filter((s) => SLOTS[s].type === type).reduce((sum, s) => sum + (PARTS[id(s)]?.price || 0), 0);
  const whole = (slot) => pc.parts[slot]?.id !== before[slot] && PARTS[before[slot]]; // it went out in one piece, and its price covers what was inside
  const inside = (s) => whole('case')?.kit?.[s] === before[s] || (HALVES.includes(s) && whole('psu')?.twin);
  return [...new Set(SLOT_IDS.map((s) => SLOTS[s].type))].reduce((owed, type) => owed + Math.max(0,
    worth(type, (s) => !inside(s) && before[s]) - worth(type, (s) => (!pc.parts[s]?.broken || brokenBefore.includes(s)) && pc.parts[s]?.id)), 0);
}

// A PC of your own, or one you are building from nothing, holds only parts you paid for.
const allYours = (job) => job.type === 'flip' || !Object.keys(job.before).length;
// New parts that would leave with the customer's PC.
export const leftInside = (job) => (allYours(job) ? [] : Object.values(job.pc.parts).filter((p) => !p.used));
// What came as one thing stays one thing: a mini PC with its kit, and a power supply with its halves.
function breakUp({ ...parts }) {
  const tuck = (slot, name, inside) => { parts[slot] = { ...parts[slot], [name]: Object.fromEntries(inside.map((s) => [s, parts[s]])) }; for (const s of inside) delete parts[s]; };
  const kit = PARTS[parts.case?.id]?.kit; if (kit) tuck('case', 'holds', Object.keys(kit).filter((s) => parts[s]?.id === kit[s]));
  if (PARTS[parts.psu?.id]?.twin) tuck('psu', 'halves', HALVES.filter((h) => parts[h]));
  return Object.values(parts).map(loose);
}
// The way out of a job you cannot afford or fix, so the shop never gets stuck. Your own PCs are broken up for parts.
export function giveUp(state, job) {
  if (job.type === 'contract') { putAside(state, job); state.inbox.push(Object.assign(job, { pc: emptyPc(), due: undefined })); return; }
  if (allYours(job)) state.items.push(...breakUp(job.pc.parts));
  if (job.type !== 'flip') { pay(state, -(job.deposit + missingParts(job)), `Refund to ${job.name}`, 'jobs'); rate(state, job, 1, wordsFrom(state, { name: job.name, stars: 1 })); }
  dropJob(state, job);
}

// Telling somebody that it cannot be done. For a shop that is right about it, that is a day's work like any other.
// With a PC in the window that can do it, they may take that one instead, if they have the money with them.
export const purseOf = (job) => 400 + ((job.id * 377) % 2600);
export const instead = (state, job) => (job.cannot ? state.display.findIndex((d) => ramGb(d.pc) >= (job.goals.ram || 0) && resale(state, d.pc) <= purseOf(job)) : -1);
export function refuse(state, job, sell = false) {
  if (!job.cannot) { giveUp(state, job); return null; }
  const n = sell ? instead(state, job) : -1; const price = n < 0 ? 0 : resale(state, state.display[n].pc); if (n >= 0) state.display.splice(n, 1);
  pay(state, -missingParts(job), `Parts missing from the PC of ${job.name}`, 'jobs');
  dropJob(state, job); const late = Math.max(0, -daysLeft(state, job)); const stars = Math.max(1, 5 - late);
  return settle(state, { type: job.type, name: job.name, stars, pay: REFUSED + price, due: REFUSED + price, refund: 0, tip: 0, extra: 0, style: 0, praise: 0, neat: 0, glass: 0, missed: false, late, lost: 0, xp: job.xp, loop: false, finale: 0, honest: true, inPerson: job.inPerson });
}
// Everything on the desk, switched on and tried.
export function tryDesk(pc) { const rows = tryOut(pc); pc.tried = rows.length > 0 && rows.every((r) => r.ok); return rows; }
// Drives in a team and the tape machine get on with it while the clock runs.
export const passTime = (state) => state.jobs.filter(({ pc }) => teamWorks(state, pc)).map((j) => j.name);
// A storm is seen coming the day before. Whatever is still plugged in on the bench that night takes the hit, or the strip does.
function strike(state) {
  if (hasFitting(state, 'surge')) { state.fit.owned.splice(state.fit.owned.indexOf('surge'), 1); return 'strip'; }
  const job = state.jobs.find((j) => j.id === state.bench); const { pc } = job || {}; if (!pc?.wires?.power || !pc.parts.psu) return '';
  if (shielded(pc)) { pc.parts.beside.spent = true; return 'strip'; }
  pc.parts.psu.broken = true; Object.assign(pc, { on: false, verified: false }); return job.name;
}

export function endDay(state, rng = Math.random) {
  // Anyone still waiting for a finished PC gets it at the door on the way out.
  // R. comes back in the morning instead, because what he says at the counter is the end of the story.
  const levelBefore = levelOf(state); const handed = state.pickups.filter((p) => !p.finale).map((p) => handOver(state, p));
  for (const p of state.pickups) Object.assign(p, { at: OPEN, came: false });
  const news = { handed, level: levelOf(state) > levelBefore ? levelOf(state) : 0, done: state.today.done, delivered: state.orders.flat().length, mail: 0, bill: 0, collected: [] };
  // The shop's own battery box is worn out after the second time it had to do its work.
  if (state.event?.id === 'cut' && hasFitting(state, 'battery') && (state.fit.worn = (state.fit.worn || 0) + 1) >= 2) { state.fit.owned.splice(state.fit.owned.indexOf('battery'), 1); delete state.fit.worn; news.flat = true; }
  state.day += 1;
  state.time = OPEN;
  passTime(state);
  // Nobody waits for ever. The deposit goes back, and so does the price of anything missing.
  for (const job of state.jobs.filter((j) => j.type !== 'flip' && -daysLeft(state, j) >= COLLECT_AFTER)) {
    const { cash } = state;
    giveUp(state, job);
    news.collected.push({ name: job.name, cost: cash - state.cash });
  }
  news.earned = state.cash - state.today.cash;
  // Full loops stand overnight. Any fitting left loose lets them run dry.
  for (const { pc } of state.jobs) {
    if (!hasLoop(pc) || pc.coolant.level < FULL) continue;
    if (looseRing(pc)) { dryLoop(pc); news.puddles = (news.puddles || 0) + 1; } else if (!pc.coolant.murky) Object.assign(pc.coolant, { tested: true, air: 0 }); // overnight the last bubbles find their own way up
  }
  for (const i of state.items) if (i.until) i.until = 0; // the rig works through the night
  if (state.fit.standing) { news.walls = state.fit.standing; delete state.fit.standing; } // whoever leaves a wall to the builders finds it gone in the morning
  for (const ids of state.orders) arrive(state, ids);
  state.orders = [];
  if (state.day % BILL_EVERY === 0) { news.bill = rentOf(state); pay(state, -news.bill, 'Rent and power', 'rent'); post(state, 'bank', 'Piggybank', 'Rent and power paid', `$${news.bill} has left your account for rent and power. The next one is due on day ${state.day + BILL_EVERY}.`); }
  if (state.school && state.day > state.school.by) state.school = null;
  if (state.contract && state.day > state.contract.by) { const { client } = CONTRACTS[state.contract.kind]; news.contract = client; callOff(state); rate(state, { name: client }, 1, CLIENT_WORDS.late); }
  bringMail(state, true); // what would still have come today is there in the morning
  state.inbox = state.inbox.filter((j) => !j.rush && (j.tale ? (state.regulars[j.name]?.bad || 0) < 2 : j.contract ? !!state.contract : j.school ? !!state.school : state.day - j.arrived < 3));
  const level = levelOf(state);
  planDay(state, rng); if (state.event?.id === 'storm') news.struck = strike(state);
  const open = openJobs(state);
  // Newer job types are listed more than once, so a growing shop sees fewer chores and more of what its gear is for.
  const pool = [...open, ...open.filter((t) => JOBS[t].level >= 2), ...open.filter((t) => JOBS[t].level >= 3), ...open.filter((t) => JOBS[t].gear), ...open.filter((t) => JOBS[t].mail), ...open.filter((t) => JOBS[t].mail)]; // some only ever come by mail
  const add = (job) => { state.inbox.push(job); cameIn(state, job); news.mail += 1; };
  // One job a day needs no parts, so an empty till can never end the game.
  if (!state.inbox.some((j) => j.type === 'virus' || j.type === 'dust')) add(makeJob(state, pick(['virus', 'dust'].filter((t) => t !== state.recent.at(-1)), rng), rng));
  const more = owns(state, 'word') ? 1 : 0;
  const wanted = Math.floor(rng() * 2) + (level >= 4 ? 1 : 0) + more;
  for (let n = 0; n < wanted && state.inbox.filter((j) => !j.contract && !j.tale).length < 7 + more; n++) add(nextJob(state, pool, rng, 0, !state.relaxed));
  if (state.event?.id === 'school') schoolJobs(state, rng);
  state.market = state.market.filter((l) => state.day - l.arrived < 2);
  if (level >= 2 && state.market.length < 2) state.market.push(makeListing(state, rng));
  if (level >= 4 && state.market.length < 2 && rng() < 0.5) state.market.push(makeListing(state, rng));
  planCallers(state, rng);
  planMail(state, rng);
  tellTale(state, rng); planSpare(state, rng);
  nightMail(state, rng);
  offerProject(state, rng);
  state.today = { cash: state.cash, done: 0 };
  return news;
}
