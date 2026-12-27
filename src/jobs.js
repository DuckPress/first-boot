// What people ask for: random PCs, their faults, every kind of job, and the checklist that says when one is done.
// It leans on the rules of a PC and of the shop in rules.js, which brings everything in here to the rest of the game.
import { PARTS, SIZES, SPARE, GIVES, sizeOf } from './parts.js';
import * as KB from './keyboards.js';
import { neatness } from './cables.js';
import { RAD_AT, joinAll, craft } from './loop.js';
import { DAYS } from './days.js';
import { homeFrom, slackOf } from './dust.js';
import { NAMES, REGULARS, LETTERS, EMAILS, RUSH } from './people.js';
import { COLOURS, FACES, faceOf, THEMES, WISHES, STRIPS, styleScore, lighting, ledSlots, ledKey, whyNoPlug } from './style.js';
import { ODD } from './oddjobs.js';
import { GEAR_SLOTS, backedUp, shielded, setRight, allWell } from './desk.js';
import { teamOf, stifled, shareOf, HENS, HALVES, pasteOf } from './special.js';
import { stutters, isFixed, canDraw, linkOf, flipLink, bestRate, SLOTS, SLOT_IDS, FAN_SLOTS, EXTRA_SLOTS, screenLit, FULL, DUST_SPOTS, pick, part, emptyPc, neededCables, burntPlug, looseLights, allPlugged, RAD_DEPTH, radiatorSpots, rank, whyNotFit, hasLoop, RAD_SLOTS, ramGb, load, temperature, noise, benchmark, boot, looseScrews, burn, levelOf, APPEAL_PAY, hasFitting, appeal } from './rules.js';

export const idsOf = (type, level) => Object.keys(PARTS).filter((id) => PARTS[id].type === type && PARTS[id].level <= level && !PARTS[id].made);
// A radiator adds two screws, a loop adds a fitting at each tube end that matters.
export const screwCount = (id, slot) => PARTS[id].brick ? 0 : SLOTS[slot].screws + (PARTS[id].loop ? 5 : RAD_SLOTS.includes(slot) && PARTS[id].rad ? 2 : 0);
export const fitted = (id, slot, used, at = RAD_AT[slot]) => ({ id, broken: false, used, ...(used && PARTS[id].asleep ? { taped: true } : {}), screws: Array(screwCount(id, slot)).fill(true), ...(at ? { at } : {}) });
export const everyday = (id) => PARTS[id].gb !== 0 && !PARTS[id].loop && !PARTS[id].water && !PARTS[id].waterblock && !PARTS[id].vram && !PARTS[id].work; // loops, what hangs on them, and cards for work are only ever asked for by name
export const idsFor = (gives, level) => Object.keys(PARTS).filter((id) => PARTS[id].gives === gives && PARTS[id].type !== 'gpu' && !PARTS[id].work && PARTS[id].level <= level);
export const cardSpot = (pc, id) => EXTRA_SLOTS.find((s) => !whyNotFit(pc, id, s));
// What comes with the case of a mini PC.
export function openKit(pc, used, slots = Object.keys(part(pc, 'case').kit || {})) { for (const s of slots) pc.parts[s] = fitted(part(pc, 'case').kit[s], s, used); }
export const plugAll = (pc) => { for (const c of [...neededCables(pc), ...looseLights(pc).map(ledKey)]) pc.cables[c] = true; if (pc.parts.tube) pc.joins = joinAll(pc); };

export const WHOLE = ['case', 'psu', 'board', 'cpu', 'cooler', 'ram1', 'ssd', 'gpu']; // what every PC that comes in has, except that some can do without a card
const APU = 20; // graphics good enough for a light game
// A complete, working PC made from parts the shop level allows.
export function randomPc(level, rng, used = true) {
  for (;;) {
    const pc = emptyPc(); const kits = used && rng() < 0.4; const strange = rng() < 0.25; // most people have something bigger, and nothing strange
    const put = (slot, id) => {
      if (whyNotFit(pc, id, slot)) return false;
      const spots = PARTS[id].rad ? radiatorSpots(pc, PARTS[id]) : null;
      pc.parts[slot] = fitted(id, slot, used, spots && pick(['top', 'front'].filter((s) => !spots[s]), rng)); if (slot === 'case') openKit(pc, used);
      return true;
    };
    // Whoever built it chose parts that go together, so small cases are not rarer than they should be.
    const any = (type) => { const all = idsOf(type, level).filter((id) => everyday(id) && (kits || !PARTS[id].kit) && (strange || !PARTS[id].odd) && (type !== 'cpu' || !part(pc, 'case').kit || PARTS[id].graphics)); const fit = ['board', 'cpu', 'ram', 'psu', 'gpu', 'cooler'].includes(type) ? all.filter((id) => !whyNotFit(pc, id, type === 'ram' ? 'ram1' : type)) : all; return pick(fit.length ? fit : all, rng); };
    const cardless = () => part(pc, 'case').kit || (used && part(pc, 'cpu').graphics >= APU && rng() < 0.35); // some people never saw the need
    if (!WHOLE.every((s) => pc.parts[s] || (s === 'gpu' && cardless()) || put(s, any(SLOTS[s].type)))) continue;
    if (rng() < 0.6) put('ram2', pc.parts.ram1.id);
    const fan = any('fan');
    put('fan1', fan);
    if (rng() < 0.6) put('fan2', fan);
    if (rng() < 0.3) put('fan3', fan);
    if (level >= 3 && rng() < 0.25) { if (put('strip1', any('strip')) && whyNoPlug(pc, 'strip1')) delete pc.parts.strip1; }
    if (used && level >= 3 && rng() < 0.4) { const id = any('card'); const slot = cardSpot(pc, id); if (slot && !(PARTS[id].gives === 'wifi' && part(pc, 'board').wifi)) put(slot, id); } // half of them have no slot for it
    if (used && level >= 3 && rng() < 0.2) put('hdd', any('hdd'));
    if (used && level >= 5 && rng() < 0.1) { put('screen', any('screen')); pc.face = pick(Object.keys(FACES), rng); }
    pc.tidy = rng() < 0.5;
    pc.glow = { color: pick(Object.keys(COLOURS).filter((c) => c !== 'Off'), rng), effect: pick(['static', 'static', 'rainbow', 'cycle'], rng), fault: '' };
    pc.panel = { on: true, screws: [true, true] };
    pc.paste = true;
    if (part(pc, 'gpu')?.split) pc.bios = { split: part(pc, 'gpu').split, wake: false, logo: true };
    if (part(pc, 'ssd').breeze && stifled(pc).length) continue;
    plugAll(pc);
    if (used) pc.dust = pc.dust.map(() => rng() < 0.3);
    if (boot({ ...pc, dust: Array(DUST_SPOTS).fill(true) }).ok) return pc;
  }
}

// A new PC with a wish for some kinds of part, put together in the order a person would do it. Returns null when nothing works.
// `gpu: false` leaves the card out, `kits` allows mini PCs, and `two` asks for a pair of sticks.
export function assemble(level, rng, wish) {
  if (Object.entries(wish).some(([type, ok]) => typeof ok === 'function' && !idsOf(type, level).some((id) => ok(PARTS[id])))) return null; // no need to try a hundred times
  for (let i = 0; i < 150; i++) {
    const pc = emptyPc();
    const put = (slot) => { const { type } = SLOTS[slot]; const fit = idsOf(type, level).filter((id) => (everyday(id) || (wish[type] && (PARTS[id].vram || PARTS[id].bays))) && (!PARTS[id].kit || wish.kits) && (!wish[type] || wish[type](PARTS[id])) && !whyNotFit(pc, id, slot)); if (!fit.length) return false; const id = pick(fit, rng); pc.parts[slot] = fitted(id, slot, false, PARTS[id].rad && ['top', 'front'].find((s) => !radiatorSpots(pc, PARTS[id])[s])); if (slot === 'case') openKit(pc, false); return true; };
    if (!WHOLE.every((slot) => (pc.parts[slot] ? !wish[slot] || wish[slot](part(pc, slot)) : (slot === 'gpu' && wish.gpu === false) || put(slot)))) continue;
    if (wish.two || rng() < 0.6) { if (whyNotFit(pc, pc.parts.ram1.id, 'ram2')) continue; pc.parts.ram2 = { ...pc.parts.ram1, screws: [] }; }
    put('fan1'); if (wish.two && pc.parts.fan1 && !whyNotFit(pc, pc.parts.fan1.id, 'fan2')) pc.parts.fan2 = fitted(pc.parts.fan1.id, 'fan2', false);
    pc.paste = true; plugAll(pc);
    if (boot(pc).ok) return pc;
  }
  return null;
}
export const partIds = (pc) => Object.fromEntries(SLOT_IDS.filter((s) => pc.parts[s]).map((s) => [s, pc.parts[s].id]));

// The same PC with some parts swapped, or null when they would not fit or would not run. Built up from nothing,
// in the order a person would do it, so every rule about size and space is checked.
export function withParts(pc, plan) {
  const next = { ...pc, parts: {}, cables: {}, joins: {}, paste: true };
  const want = (slot) => (slot in plan ? plan[slot] : pc.parts[slot]?.id);
  for (const slot of SLOT_IDS) {
    const twin = HALVES.includes(slot) && part(next, 'psu')?.twin; const id = HALVES.includes(slot) ? twin && (want(slot) || 'halfbrick') : want(slot);
    if (!id) continue;
    if (whyNotFit(next, id, slot)) return null;
    const old = pc.parts[slot];
    if (old?.id === id) { if (old.at && !RAD_AT[slot] && radiatorSpots(next, PARTS[id])[old.at === 'low' ? 'front' : old.at]) return null; next.parts[slot] = { ...old }; } else {
      let at;
      if (RAD_SLOTS.includes(slot) && PARTS[id].rad) {
        const spots = radiatorSpots(next, PARTS[id]); const stays = RAD_SLOTS.filter((s) => s !== slot && pc.parts[s]?.at && want(s) === pc.parts[s].id).map((s) => pc.parts[s].at); // nobody moves the other one for it
        const long = PARTS[want('gpu')]?.length > PARTS[next.parts.case.id].maxGpu - RAD_DEPTH; const tall = ['ram1', 'ram2'].some((s) => PARTS[want(s)]?.tall > 50);
        at = !spots.top && !want('fan3') && !want('rad1') && !tall && !stays.includes('top') ? 'top' : !spots.front && !stays.includes('front') && !want('rad2') && !want('fan1') && !want('fan2') && !long ? 'front' : null;
        if (!at) return null;
      }
      next.parts[slot] = fitted(id, slot, false, at);
    }
  }
  if (hasLoop(next)) next.coolant = { color: 'clear', level: FULL, murky: false, tested: true };
  plugAll(next);
  return boot(next).ok ? next : null;
}
export const styleOf = (pc, goal) => styleScore(pc, goal, allPlugged(pc));

// Finds affordable parts that bring a PC close to a theme. Returns the plan, the light setting and what it would score.
const RESTYLE = ['case', 'cooler', 'fans', 'ram', 'sleeves'];
export function restyle(pc, theme, level, rng) {
  const t = THEMES[theme];
  const wanted = t.body && [...t.body, ...t.accent];
  const plan = {}; const fits = (extra) => withParts(pc, { ...plan, ...extra });
  const now = (s) => PARTS[plan[s] || pc.parts[s]?.id];
  for (const group of RESTYLE) {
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
  ...['main', 'cpu', 'gpu', 'fan', 'riser', 'riser'].map((cable) => ({ cable })), // risers come loose more than most
  { paste: true },
];
// Faults that need a liquid cooler to happen to.
// A 360 mm radiator fills the whole front, and so does any radiator in a smaller case, so nobody could see that one hanging too low.
const WET_FAULTS = [{ low: true }, { slot: 'cooler' }];
// Breaks a working PC and returns what the faulty parts are worth.
export function addFaults(pc, count, level, rng) {
  const wet = part(pc, 'cooler').rad && !part(pc, 'cooler').loop;
  const possible = [...(wet ? [...WET_FAULTS, ...WET_FAULTS] : []), ...FAULTS].filter((f) => (f.cable ? pc.cables[f.cable] : !f.slot || (pc.parts[f.slot] && !isFixed(pc, f.slot) && !part(pc, f.slot).made && (f.slot !== 'board' || level >= 5))) && (!f.low || (part(pc, 'cooler').rad !== 360 && rank(part(pc, 'case')) === 2 && !pc.parts.fan1 && !pc.parts.fan2)));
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
// What is missing from a mini PC, or from a power supply in two halves, whose price covers everything that came inside.
const lacks = (id, inside) => Object.entries(PARTS[id].kit || (PARTS[id].twin ? { half1: 'halfbrick', half2: 'halfbrick' } : {})).reduce((sum, [s, x]) => sum + (inside[s] ? 0 : PARTS[x].price), 0);
export const priceOf = (item) => { const inside = item.holds || item.halves; return item.kb ? KB.costOf(item.kb) : PARTS[item.id].price - (inside && !Array.isArray(inside) ? lacks(item.id, inside) : 0); }; // a keyboard you built is worth what went into it
export const partsCost = (pc) => SLOT_IDS.reduce((sum, s) => sum + (pc.parts[s] && !HALVES.includes(s) && part(pc, 'case')?.kit?.[s] !== pc.parts[s].id ? priceOf(pc.parts[s]) : 0), 0) - (part(pc, 'psu')?.twin ? lacks(pc.parts.psu.id, pc.parts) : 0);
export const planCost = (plan) => Object.entries(plan).reduce((sum, [s, id]) => sum + (PARTS[plan.case]?.kit?.[s] === id ? 0 : PARTS[id]?.price || 0), 0); // a kit has its own things in it
export const round5 = (n) => Math.ceil(n / 5) * 5;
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
  for (const cpu of idsOf('cpu', level).filter(everyday)) {
    const p = PARTS[cpu];
    if (p[key] < now[key] * more || p.speed < now.speed || (!pc.parts.gpu && !(p.graphics >= now.graphics))) continue;
    let plan = { cpu };
    if (p.socket !== now.socket) {
      const board = idsOf('board', level).filter((id) => everyday(id) && PARTS[id].socket === p.socket && rank(PARTS[id]) <= rank(part(pc, 'case')) && PARTS[id].fans >= FAN_SLOTS.filter((s) => pc.parts[s]).length)[0];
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
// Something the PC could not do before, or not well, and that takes a card in a spare slot, or a big drive.
export function newCard(pc, level, rng, gives, pay) {
  if (linkOf(pc, gives).slot || (gives === 'wifi' && part(pc, 'board').wifi)) return null; // they have it already
  const options = idsFor(gives, level).filter((id) => !PARTS[id].asleep).map((id) => [id, EXTRA_SLOTS.find((s) => !pc.parts[s] && withParts(pc, { [s]: id }))]).filter(([, slot]) => slot);
  if (!options.length) return null;
  const [id, slot] = pick(options, rng); const { rate, price } = PARTS[id];
  return { words: { goal: GIVES[gives].say(rate) }, pay: pay + price * 1.12, plan: { [slot]: id }, goals: { cards: { [gives]: rate } } };
}
// Each job changes the PC and says what the customer wants. `plan` is one set of parts that is known to work,
// so no customer ever asks for the impossible. `gear` is what the shop must own before anybody brings one in, and `keep` the slot
// of a part that stays the customer's, wherever it is. Returning null means this PC does not suit the job.
export const JOBS = {
  virus: { level: 1, xp: 40, days: 2, make(pc) { pc.virus = true; return { pay: 70, goals: { virus: true } }; } },
  dust: { level: 1, xp: 45, days: 2, make(pc) { pc.dust.fill(true); return { pay: 80, goals: { clean: true } }; } },
  ram: { level: 1, xp: 55, days: 3, make(pc) {
    if (part(pc, 'case').kit?.ram1) return null; delete pc.parts.ram2;
    const now = part(pc, 'ram1');
    return { words: { now: now.gb, goal: now.gb * 2 }, pay: 60 + now.price * 1.2, plan: { ram2: pc.parts.ram1.id }, goals: { ram: now.gb * 2 } };
  } },
  storage: { level: 2, xp: 60, days: 3, make(pc, level, rng) {
    const bigger = idsOf('ssd', level).filter((id) => everyday(id) && PARTS[id].gb > part(pc, 'ssd').gb && PARTS[id].mbs >= part(pc, 'ssd').mbs);
    if (!bigger.length) return null;
    const id = pick(bigger, rng);
    return { words: { goal: specsGb(PARTS[id].gb) }, pay: 65 + PARTS[id].price * 1.1, plan: { ssd: id }, goals: { storage: PARTS[id].gb } };
  } },
  tuneup: { level: 2, xp: 75, days: 2, make(pc) { pc.virus = true; pc.dust.fill(true); return { pay: 135, goals: { virus: true, clean: true } }; } },
  replace: { level: 2, xp: 70, days: 3, make(pc, level, rng) {
    const slot = pick(['gpu', 'psu', 'ssd', 'cooler'].filter((s) => pc.parts[s] && !part(pc, s).made), rng); // nobody sells the fan of some mini PCs
    pc.parts[slot].broken = true;
    const p = part(pc, slot);
    return { words: { part: slot === 'ssd' ? 'main drive' : SLOTS[slot].name, name: p.name }, pay: 75 + p.price * 1.1, plan: { [slot]: pc.parts[slot].id } };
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
  hush: { slot: 'keyboard', name: 'A keyboard nobody else can hear', text: "a keyboard that won't wake a baby", ok: (p) => KB.voice(p.kb).loud <= 28 }, clicky: { slot: 'keyboard', name: 'A keyboard that clicks', text: 'a keyboard that answers back', ok: (p) => KB.voice(p.kb).kind === 'click' },
  numbers: { slot: 'keyboard', name: 'A keyboard with a number pad', text: 'a keyboard for somebody who adds things up', ok: (p) => p.kb.size === 'full' }, little: { slot: 'keyboard', name: 'A keyboard of 75% or smaller', text: 'a keyboard that leaves room for a plate', ok: (p) => ['k75', 'k65', 'k60', 'k40', 'g40'].includes(p.kb.size) }, tiny: { slot: 'keyboard', name: 'A 40% keyboard', text: 'a 40% keyboard, and yes, I know how small that is', ok: (p) => ['k40', 'g40'].includes(p.kb.size) },
  feather: { slot: 'mouse', name: 'A mouse of 60 g or less', text: "a mouse I'll forget I'm holding", ok: (p) => p.grams <= 60 }, wrist: { slot: 'mouse', name: 'A mouse that is kind to the wrist', text: "a mouse that doesn't hurt", ok: (p) => p.upright }, silent: { slot: 'mouse', name: 'A mouse with quiet buttons', text: 'a mouse for the library', ok: (p) => p.quiet }, loose: { slot: 'mouse', name: 'A mouse without a wire', text: "a mouse the cat can't pull off the desk", ok: (p) => p.wireless },
  lefty: { slot: 'mouse', name: 'A mouse for the left hand', text: "a mouse for my left hand, because that's the one I've got", ok: (p) => p.left }, large: { slot: 'keyboard', name: 'A keyboard with large letters', text: "a keyboard I can read without my other glasses", ok: (p) => p.large }, sink: { slot: 'keyboard', name: 'A keyboard that can be washed', text: 'a keyboard that survives jam', ok: (p) => p.wash }, till: { slot: 'keyboard', name: 'A keyboard for a shop till', text: 'a keyboard for the till, with a key for everything we sell', ok: (p) => p.till },
  flat: { slot: 'keyboard', name: 'A keyboard as flat as a laptop', text: 'a keyboard as flat as the one on my laptop', ok: (p) => KB.familyOf(p.kb) === 'flat' }, magnet: { slot: 'keyboard', name: 'A keyboard with magnets in the keys', text: 'a keyboard where I decide how far down is down', ok: (p) => KB.familyOf(p.kb) === 'magnet' && !KB.typesAlone(p.kb) },
  page: { slot: 'monitor', name: 'A screen that shows a whole page', text: 'a screen that shows a whole page without scrolling', ok: (p) => p.tall }, paper: { slot: 'monitor', name: 'A screen that does not glow', text: "a screen that doesn't shine in my face", ok: (p) => p.paper }, broad: { slot: 'monitor', name: 'A screen two screens wide', text: 'one screen as wide as my two old ones', ok: (p) => p.broad }, bag: { slot: 'monitor', name: 'A screen for a bag', text: 'a second screen I can take on the train', ok: (p) => p.slim }, nodesk: { slot: 'monitor', name: 'A screen to wear', text: "a big screen, and no desk to put it on", ok: (p) => p.worn }, bendy: { slot: 'monitor', name: 'A screen that bends', text: 'a screen that is flat in the week and curved on Saturdays', ok: (p) => p.bends },
  air: { slot: 'arm', name: 'An arm for the screen', text: 'something to get the screen up off the desk', ok: (p) => p.lifts }, radio: { slot: 'mic', name: 'A microphone that sounds like the radio', text: 'a microphone that makes me sound like the late news', ok: (p) => p.radio }, proper: { slot: 'amp', name: 'A box for a proper microphone', text: 'a box to plug a real microphone into', ok: (p) => p.knob },
  face4k: { slot: 'camera', name: 'A camera with a very good picture', text: "a camera that doesn't make me look like a potato", ok: (p) => p.sharp }, follow: { slot: 'camera', name: 'A camera that follows', text: 'a camera that keeps up with me when I walk about', ok: (p) => p.follows }, hifi: { slot: 'speakers', name: 'Speakers that tune themselves', text: "small speakers for a room that echoes", ok: (p) => p.tuned },
  parcels: { slot: 'gadget', name: 'A printer for parcel labels', text: 'something to print parcel labels, we send forty a day', ok: (p) => p.labels }, pictures: { slot: 'gadget', name: 'Keys with pictures on them', text: 'those keys with little pictures on, for when I stream', ok: (p) => p.buttons }, twist: { slot: 'gadget', name: 'A knob to turn 3D models', text: 'the knob that architects have', ok: (p) => p.spin }, onecable: { slot: 'gadget', name: 'One cable for everything', text: 'one cable for the laptop, instead of nine', ok: (p) => p.dock }, reach: { slot: 'gadget', name: 'Buttons within reach', text: 'big buttons for my daughter, who plays with her elbows', ok: (p) => p.reach },
  talk: { slot: 'headset', name: 'Headphones with a microphone', text: 'headphones I can shout at my friends with', ok: (p) => p.mic }, alone: { slot: 'headset', name: 'Headphones that keep the world out', text: 'headphones that make the office go away', ok: (p) => p.block }, airy: { slot: 'headset', name: 'Open headphones', text: 'headphones that sound like sitting in the room with the band', ok: (p) => p.open }, light: { slot: 'headset', name: 'Headphones of 260 g or less', text: 'headphones I can wear until midnight', ok: (p) => p.grams <= 260 },
};
const styleWords = (theme, wish) => ({ theme: THEMES[theme].name, words: THEMES[theme].words, wish: WISHES[wish]?.text || 'something nice inside' });
// The parts of a loop that go together, for a PC that can hold one, or null. `card` puts a graphics card on the same water.
function plumbing(pc, level, rng, { hard = false, card = null } = {}) {
  if (pc.parts.hdd) return null;
  const any = (type, ok = () => true) => idsOf(type, level).filter((id) => ok(PARTS[id]));
  for (let i = 0; i < 12; i++) {
    const metal = card ? 'copper' : pick(['copper', 'copper', 'aluminium'], rng); const fits = pick(any('fits', (p) => !!p.hard === hard), rng);
    const rads = any('rad', (p) => p.metal === metal); const both = card || rng() < 0.4; const top = both || rng() < 0.6; const front = both || !top;
    const plan = {
      cooler: pick(any('cooler', (p) => p.waterblock && p.metal === metal), rng), ...(card ? { gpu: card } : {}), ...(top ? { fan3: null, rad1: pick(rads, rng) } : {}), ...(front ? { fan1: null, fan2: null, rad2: pick(rads, rng) } : {}),
      pump: pick(any('pump'), rng), tank: pick(any('tank'), rng), fits, tube: pick(any('tube', (p) => p.bore === PARTS[fits].bore), rng),
    };
    for (const s of FAN_SLOTS) if (plan[s] === null && !pc.parts[s]) delete plan[s];
    if (withParts(pc, plan)) return plan;
  }
  return null;
}
// Fits a filled water loop to a PC that can hold one: a kit, or the parts in `plan`.
function giveLoop(pc, plan = { cooler: 'tidepool', fan3: null }) {
  const start = withParts(pc, plan);
  if (!start) return false;
  Object.assign(pc, { parts: start.parts, cables: start.cables, joins: start.joins, coolant: { ...start.coolant, color: 'pink' } });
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
    const plan = rng() < 0.65 && plumbing(pc, level, rng); if (!giveLoop(pc, plan || undefined)) return null;
    const cause = pick(plan ? ['murky', 'leak', 'air', 'pump', 'crust'] : ['murky', 'leak'], rng); const { parts, coolant } = pc; const goals = { loop: true };
    coolant.tested = false;
    if (cause === 'murky') coolant.murky = true;
    if (cause === 'leak') { if (plan) parts.fits.screws[Math.floor(rng() * 2)] = false; else parts.cooler.screws[4 + Math.floor(rng() * 3)] = false; coolant.level = 2; }
    if (cause === 'air') coolant.level = 1;
    if (cause === 'pump') { parts.pump.broken = true; return { mail: 'loop-pump', pay: 230, refund: part(pc, 'pump').price, vague: true, goals }; }
    if (cause === 'crust') { // somebody has mixed their metals
      const slot = ['rad1', 'rad2'].find((s) => parts[s] && part(pc, s).metal === 'copper' && PARTS[`weir${part(pc, s).rad}a`]); if (!slot) return null;
      const { id } = parts[slot]; parts[slot].id = `weir${PARTS[id].rad}a`;
      return { mail: 'loop-crust', pay: 240 + PARTS[id].price * 1.15, plan: { [slot]: id }, goals };
    }
    return { mail: `loop-${cause}`, pay: 240, goals };
  } },
  // The processor and the graphics card on one loop, from separate parts. How warm it may get decides how much radiator it takes.
  plumb: { level: 8, gear: 'wetbench', xp: 330, days: 7, make(pc, level, rng) {
    const cards = idsOf('gpu', level).filter((id) => PARTS[id].water && PARTS[id].speed >= (part(pc, 'gpu')?.speed || 0)); if (!cards.length) return null;
    const hard = rng() < 0.5; const plan = plumbing(pc, level, rng, { hard, card: pick(cards, rng) }); if (!plan) return null;
    const temp = temperature({ ...withParts(pc, plan), dust: [] }) + 6;
    return { mail: hard ? 'plumb-hard' : 'plumb', words: { temp }, pay: (hard ? 760 : 600) + planCost(plan) * 1.03, plan, goals: { loop: true, card: true, temp, ...(hard ? { hard: true } : {}) } };
  } },
  // Not one fan on the processor. Somebody has to work out where the breeze comes from instead.
  hush: { level: 5, xp: 125, days: 4, make(pc, level, rng) {
    if (part(pc, 'cooler').still || part(pc, 'cpu').watts > 110) return null;
    const options = idsOf('cooler', level).filter((id) => PARTS[id].still).flatMap((cooler) => [{ cooler }, { cooler, fan1: 'moth' }, { cooler, fan1: 'moth', fan2: 'moth' }]).filter((plan) => { const next = withParts(pc, plan); return next && temperature(next) <= 84; });
    if (!options.length) return null;
    const plan = pick(options, rng); const temp = temperature({ ...withParts(pc, plan), dust: [] }) + 5;
    return { words: { temp }, pay: 130 + planCost(plan) * 1.12, plan, goals: { fanless: true, temp } };
  } },
  // Two jobs without a PC: things for the desk, and a keyboard built to order. They only come by mail.
  desk: { level: 2, xp: 60, days: 3, mail: true, make(pc, level, rng) {
    const all = Object.entries(DESK_WISHES).filter(([, w]) => idsOf(w.slot, level).some((id) => w.ok(PARTS[id]))).map(([id]) => id); const want = {}; const plan = {};
    for (let n = 1 + Math.floor(rng() * 3); n > 0; n--) { const id = pick(all, rng); want[DESK_WISHES[id].slot] = id; }
    if (want.arm && !want.monitor) want.monitor = pick(all.filter((id) => DESK_WISHES[id].slot === 'monitor' && !['nodesk', 'bag'].includes(id)), rng); if (want.arm && ['nodesk', 'bag'].includes(want.monitor)) delete want.arm;
    for (const [slot, id] of Object.entries(want)) [plan[slot]] = idsOf(slot, level).filter((x) => DESK_WISHES[id].ok(PARTS[x])).sort((a, b) => PARTS[a].price - PARTS[b].price);
    if (PARTS[plan.mic]?.faint && !plan.amp) plan.amp = 'parlour'; // it does nothing by itself
    const list = Object.values(want).map((id) => DESK_WISHES[id].text);
    return { words: { list: list.length > 1 ? `${list.slice(0, -1).join(', ')}, and ${list.at(-1)}` : list[0] }, pay: 65 + 20 * list.length + planCost(plan) * 1.12, plan, goals: { desk: want, ...(Object.keys(plan).some((s) => GEAR_SLOTS.includes(s)) ? { tried: true } : {}) }, fresh: true };
  } },
  keys: { level: 2, gear: 'keymat', xp: 110, days: 5, mail: true, make(pc, level, rng) {
    const [sound, feel] = pick([['deep', 'smooth'], ['deep', 'smooth'], ['deep', 'bump'], ['deep', 'click'], ['bright', 'smooth'], ['bright', 'bump'], ['bright', 'click'], ['quiet', 'smooth'], ['quiet', 'bump'], ['loud', 'click']], rng);
    const [sizes, size] = pick([[['k60', 'k40'], 'My desk is tiny, so no arrows and no extras'], [['k65', 'k75'], 'Small, but I need the arrows'], [['tkl', 'k75'], 'I want the top row, but no number pad'], [['full', 'k96'], 'I work with numbers, so all the keys'], [['split', 'alice', 'halves'], 'My wrists hurt, so something that meets my hands'], [['k40', 'g40'], "I want a 40%, and yes, I do know what that means"], [['g40'], 'A 40% with the keys in a perfect grid, please']], rng);
    const want = { sizes, sound, feel, ...(rng() < 0.4 ? { colour: pick(Object.keys(KB.COLOURWAYS), rng) } : {}) }; const { kb, cost } = KB.cheapest(want);
    return { words: { sound: KEY_WORDS[sound], feel: KEY_WORDS[feel], size, colour: want.colour ? ` And the colours of ${KB.COLOURWAYS[want.colour].name.toLowerCase()}, please.` : '' }, pay: 130 + cost * 1.1, upfront: cost, goals: { keys: want }, best: kb, fresh: true };
  } },
  // Everything moves to a smaller case, and whatever does not fit there is replaced by something at least as good.
  shrink: { level: 5, xp: 190, days: 5, make(pc, level, rng) {
    const from = rank(part(pc, 'case')); if (!from || EXTRA_SLOTS.some((s) => pc.parts[s])) return null; // the smallest cases have no room for those
    const size = SIZES[from === 1 ? 0 : Math.floor(rng() * 2)]; const now = (s) => part(pc, s); const best = [];
    const cheap = (type, ok) => idsOf(type, level).filter((id) => everyday(id) && ok(PARTS[id])).sort((a, b) => PARTS[a].price - PARTS[b].price);
    const own = (s, others) => [pc.parts[s].id, ...others.filter((id) => id !== pc.parts[s].id)]; // their own part first, if it can stay
    const boards = own('board', cheap('board', (p) => p.socket === now('board').socket && p.ram === now('board').ram));
    const psus = own('psu', cheap('psu', (p) => p.watts >= load(pc))); const coolers = own('cooler', cheap('cooler', (p) => p.resist <= 0.36)); const gpus = pc.parts.gpu ? own('gpu', cheap('gpu', (p) => p.speed >= now('gpu').speed)) : [null];
    for (const box of cheap('case', (p) => sizeOf(p) === size)) {
      const bare = { fan1: PARTS[box].places?.length === 0 ? null : pc.parts.fan1?.id || 'whiff', fan2: null, fan3: null };
      const trial = emptyPc(); trial.parts.case = { id: box }; const fits = (slot, id) => !whyNotFit(trial, id, slot);
      const board = boards.find((id) => fits('board', id)); if (!board) continue; trial.parts.board = { id: board }; trial.parts.cpu = pc.parts.cpu;
      const found = psus.filter((id) => fits('psu', id)).flatMap((psu) => gpus.slice(0, 4).map((gpu) => ({ psu, gpu }))).flatMap((x) => coolers.filter((id) => fits('cooler', id)).slice(0, 4).map((cooler) => ({ ...bare, ...x, case: box, board, cooler }))).find((plan) => withParts(pc, plan));
      if (found) best.push(Object.fromEntries(Object.entries(found).filter(([s, id]) => id !== (pc.parts[s]?.id ?? null))));
    }
    if (!best.length) return null;
    const plan = pick(best, rng);
    return { words: { size: size === 'ITX' ? 'as small as they come' : 'a good deal smaller' }, pay: 240 + planCost(plan) * 1.06, plan, goals: { size } };
  } },
  // Somebody who works with pictures. A power supply comes with it when the old one cannot feed the card.
  render: { level: 6, xp: 150, days: 4, make(pc, level, rng) {
    if (!pc.parts.gpu) return null;
    const options = idsOf('gpu', level).filter((id) => PARTS[id].vram && !PARTS[id].blind).flatMap((gpu) => { const psu = [null, ...idsOf('psu', level).filter((id) => everyday(id) && PARTS[id].price >= part(pc, 'psu').price).sort((a, b) => PARTS[a].price - PARTS[b].price)].find((id) => withParts(pc, { gpu, ...(id ? { psu: id } : {}) })); return psu === undefined ? [] : [{ gpu, ...(psu ? { psu } : {}) }]; });
    if (!options.length) return null;
    const plan = pick(options, rng); const goal = PARTS[plan.gpu].vram;
    return { words: { goal, name: part(pc, 'gpu').name }, pay: 150 + planCost(plan) * 1.07, plan, goals: { vram: goal } };
  } },
  // The card is dead and nobody needs a new one, as long as something can draw a desktop. Often the processor can.
  letters: { level: 3, xp: 75, days: 3, make(pc, level, rng) {
    if (!pc.parts.gpu) return null;
    const chips = idsOf('cpu', level).filter((id) => PARTS[id].graphics && PARTS[id].socket === part(pc, 'cpu').socket);
    const next = rng() < 0.7 && chips.length && withParts(pc, { cpu: pick(chips, rng) }); if (next) Object.assign(pc, { parts: next.parts, cables: next.cables });
    pc.parts.gpu.broken = true;
    const gpu = part(pc, 'cpu').graphics ? null : idsOf('gpu', level).filter(everyday).sort((a, b) => PARTS[a].price - PARTS[b].price).find((id) => withParts(pc, { gpu: id }));
    return gpu === undefined ? null : { words: { name: part(pc, 'gpu').name }, pay: 85 + (gpu ? PARTS[gpu].price * 1.1 : 0), plan: { gpu }, goals: { letters: true } };
  } },
  // Small, quiet and without a card, but fit for a light game: only a processor with good graphics can do that.
  lounge: { level: 5, xp: 170, days: 5, mail: true, make(pc, level, rng) {
    if (level < 5) return null; // before that no small board takes such a processor
    const small = (p) => sizeOf(p) === 'ITX' && !p.bays; const next = assemble(level, rng, { case: small, board: small, cpu: (p) => p.graphics >= APU, gpu: false, cooler: (p) => !p.rad, kits: true });
    if (!next) return null;
    const goals = { size: 'ITX', nocard: true, noise: noise(next) + 2, score: Math.floor((benchmark(next) * 0.95) / 50) * 50, ram: ramGb(next), storage: part(next, 'ssd').gb };
    return { pay: partsCost(next) * 1.04 + 200, plan: partIds(next), goals, fresh: true };
  } },
  nocable: { level: 2, xp: 65, days: 3, make: (pc, level, rng) => newCard(pc, level, rng, 'wifi', 70) },
  hifi: { level: 4, xp: 85, days: 3, make: (pc, level, rng) => newCard(pc, level, rng, 'sound', 90) },
  archive: { level: 3, xp: 75, days: 3, make: (pc, level, rng) => newCard(pc, level, rng, 'space', 75) },
  sluggish: { level: 4, xp: 75, days: 3, make(pc, level, rng) {
    const now = part(pc, 'ssd'); const options = idsOf('ssd', level).filter((id) => everyday(id) && PARTS[id].mbs >= now.mbs * 1.9 && PARTS[id].gb >= now.gb);
    if (!options.length) return null;
    const id = pick(options, rng); const { mbs, price } = PARTS[id];
    return { words: { goal: `${mbs.toLocaleString('en-US')} MB/s` }, pay: 75 + price * 1.1, plan: { ssd: id }, goals: { mbs } };
  } },
  gauge: { level: 5, xp: 95, days: 3, make(pc, level, rng) {
    const options = pc.parts.screen ? [] : idsOf('screen', level).filter((id) => withParts(pc, { screen: id })); if (!options.length) return null;
    const id = pick(options, rng); const face = pick(Object.keys(FACES), rng);
    return { mail: `gauge-${face}`, pay: 85 + PARTS[id].price * 1.12, plan: { screen: id }, goals: { face } };
  } },
  stream: { level: 7, xp: 150, days: 4, make: (pc, level, rng) => newCard(pc, level, rng, 'capture', 150) },
  // It starts, every light is green, and still something is not right. Four causes, and one of them needs no tools at all.
  complaint: { level: 3, often: true, xp: 100, days: 3, make(pc, level, rng) {
    const gives = pick(['wifi', 'sound', 'space'], rng); if (gives === 'wifi' && part(pc, 'board').wifi) return null;
    let { slot } = linkOf(pc, gives);
    if (slot === 'gpu') return null; // a drive in the pocket of a card is another story
    if (!slot) {
      const id = pick(idsFor(gives, level), rng); slot = id && cardSpot(pc, id); if (!slot) return null;
      pc.parts[slot] = fitted(id, slot, true); pc.cables[slot] = true;
    }
    const cause = pick(gives === 'space' ? ['dead', 'bare'] : ['dead', 'lost', 'bare', 'off'], rng); const { rate, price } = part(pc, slot);
    if (cause === 'dead') pc.parts[slot].broken = true; else if (cause === 'lost') pc.parts[slot].crooked = true; else if (cause === 'bare') delete pc.cables[slot]; else flipLink(pc, gives);
    return { mail: `no-${gives}`, pay: 120, refund: cause === 'dead' ? price : 0, vague: true, goals: { cards: { [gives]: rate } } };
  } },
  // Three things to bring and two slots to put them in, so the board has to do one of them itself, and the graphics card has to be thin.
  broadcast: { level: 9, xp: 270, days: 6, mail: true, make(pc, level, rng) {
    if (!idsFor('capture', level).length) return null;
    const next = assemble(level, rng, { case: (p) => sizeOf(p) === 'ATX' && !p.bays, board: (p) => sizeOf(p) === 'ATX' && p.wifi, cpu: (p) => p.cores >= 8, gpu: (p) => !p.vram && p.speed >= 140 && p.thick <= SPARE.ATX[0], ram: (p) => p.gb >= 16, two: true });
    if (!next) return null;
    const cards = { wifi: 1200 };
    for (const [slot, gives, least] of [['card1', 'sound', 112], ['card2', 'capture', 1080]]) { const id = pick(idsFor(gives, level).filter((c) => PARTS[c].rate >= least), rng); if (!id) return null; next.parts[slot] = fitted(id, slot, false); cards[gives] = PARTS[id].rate; }
    const goals = { cards, score: Math.floor((benchmark(next) * 0.95) / 50) * 50, ram: ramGb(next), storage: part(next, 'ssd').gb };
    return { words: { sound: GIVES.sound.say(cards.sound), capture: GIVES.capture.say(cards.capture) }, pay: partsCost(next) * 1.04 + 420, plan: partIds(next), goals, fresh: true };
  } },
  // The part itself has to be saved, so buying another is no way out.
  mend: { level: 4, gear: 'solder', xp: 170, days: 4, make(pc, level, rng) {
    const slot = pick(['gpu', 'gpu', 'board'].filter((s) => pc.parts[s] && !isFixed(pc, s)), rng); if (!slot) return null; burn(pc.parts[slot], rng);
    return { words: { part: SLOTS[slot].name, name: part(pc, slot).name }, pay: slot === 'board' ? 290 : 240, keep: slot, goals: { mend: slot } };
  } },
  rescue: { level: 5, gear: 'rig', xp: 180, days: 4, make(pc) {
    const { id } = pc.parts.ssd; pc.parts.ssd.broken = true;
    return { words: { name: PARTS[id].name }, pay: 240 + PARTS[id].price * 1.1, plan: { ssd: id }, keep: 'ssd', goals: { files: true } };
  } },
  // The goal is two steps short of what the chips can do, and somebody has to pay for the cooling.
  tune: { level: 6, gear: 'tuner', xp: 190, days: 4, make(pc, level, rng) {
    if (part(pc, 'case').kit) return null; // there is nothing to turn up in one of those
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
for (const [type, odd] of Object.entries(ODD)) JOBS[type] = { ...odd, make: (pc, level, rng) => (!odd.able || odd.able(level) ? odd.make(pc, level, rng) : null) };
export const JOB_TYPES = Object.keys(JOBS);
// The jobs people bring to a shop of this level, with this gear.
export const openJobs = (state) => JOB_TYPES.filter((t) => JOBS[t].level <= levelOf(state) && (!JOBS[t].able || JOBS[t].able(levelOf(state))) && (!JOBS[t].gear || hasFitting(state, JOBS[t].gear)));
const CAN_RUSH = ['virus', 'dust', 'tuneup', 'diagnose', 'replace'];

// Everybody who has a PC here already, or is on the way with one.
export const namesAround = (state) => [...state.inbox, ...state.jobs, ...state.pickups, ...state.callers.map((c) => c.job), ...[...(state.later || []), ...(state.spare || [])].map((c) => c.job)].map((j) => j.name);
function chooseCustomer(state, type, rng) {
  const around = namesAround(state);
  const regulars = Object.keys(REGULARS).filter((n) => REGULARS[n].likes.includes(type) && !around.includes(n) && (state.regulars[n]?.bad || 0) < 2);
  if (regulars.length && rng() < 0.4) return pick(regulars, rng);
  return pick(NAMES.filter((n) => !around.includes(n)), rng);
}

export const goalsWithoutPc = ({ goals }) => !!(goals.desk || goals.keys || goals.tried);
export const brokenSlots = (pc) => SLOT_IDS.filter((s) => pc.parts[s]?.broken);

// What kind of dust it is, and now and then a plug that is only halfway in. Nothing here is rolled for: the number of the job decides.
export function soil(pc, text, id, risky) {
  if (part(pc, 'case').kit) return;
  const home = homeFrom(text, id); if (home !== 'plain') pc.grime = home;
  const plug = ['gpu', 'cpu'].find((c) => pc.cables[c]); if (risky && id % 3 === 1 && plug) pc.slack = plug;
}
export function makeJob(state, type, rng = Math.random, canRush = false, inPerson = false, from = '', letter = null) {
  const level = levelOf(state);
  for (;;) {
    const pc = randomPc(level, rng);
    const made = JOBS[type].make(pc, level, rng);
    if (!made) { if (rng() < 0.01 || (JOBS[type].able && !JOBS[type].able(level))) type = 'virus'; continue; } // nothing suitable at this level: fall back
    const { fresh, words = {}, mail = type, keep, upfront = 0, work = fresh ? emptyPc() : pc, ...rest } = made;
    for (const p of Object.values(work.parts)) p.used = true;
    const before = Object.fromEntries(SLOT_IDS.filter((s) => work.parts[s]).map((s) => [s, work.parts[s].id]));
    const name = from || chooseCustomer(state, type, rng);
    const fill = (text) => text.replace(/\{(\w+)\}/g, (_, w) => words[w]);
    const known = REGULARS[name];
    let [subject, text] = (letter || pick(LETTERS[name.replace(/ \d+$/, '')]?.[mail] || EMAILS[mail], rng)).map(fill);
    const job = { id: state.nextId++, type, name, subject, goals: {}, refund: 0, plan: {}, ...rest, days: JOBS[type].days, xp: JOBS[type].xp, arrived: state.day, pc: work, before, brokenBefore: brokenSlots(work) };
    if (keep) work.parts[keep].keep = job.id;
    job.deposit = planCost(job.plan) + upfront;
    job.pay = round5(job.pay + Math.max(0, job.pay - job.deposit) * appeal(state) * APPEAL_PAY);
    const today = DAYS[state.event?.id];
    if (today?.types.includes(type)) job.pay = round5(job.pay + (job.pay - job.deposit) * today.extra);
    if (canRush && level >= 2 && CAN_RUSH.includes(type) && rng() < 0.35) {
      job.rush = { by: pick([12, 13, 14, 15, 16], rng) * 60, extra: round5((job.pay - job.deposit) * 0.4) };
      job.days = 0;
      const asks = known?.rush ? [known.rush] : RUSH[/^[a-z]/.test(text) ? 'small' : 'tidy'];
      text += `${/[.?!]$/.test(text) ? '' : '.'} ${asks[job.id % asks.length].replace('{by}', clockText(job.rush.by))}`;
    }
    if (known) {
      const say = (lines, n) => lines[n % lines.length];
      const last = state.regulars[name]?.last;
      text = [say(known.hello, job.id), last && say(last >= 4 ? known.warm : known.cold, job.id >> 1), text, !inPerson && known.bye].filter(Boolean).join(inPerson ? ' ' : '\n');
    }
    job.text = text;
    if (work.parts.case) soil(work, `${subject} ${text}`, job.id, level >= 2 && ['dust', 'tuneup'].includes(type));
    if (state.tales?.[name]?.n) job.told = state.tales[name].n; // how much of their story shows on their desktop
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
    && atLeast('speed', 'cpu') && (goals.letters || goals.vram || goals.eyes || atLeast('speed', 'gpu')) && (before.gpu || pc.parts.gpu || atLeast('graphics', 'cpu')) && atLeast('gb', 'ssd') && atLeast('mbs', 'ssd') && (goals.size || atLeast('price', 'screen')) && atLeast('gb', 'ram1', 'ram2')
    && (goals.noise || goals.style || goals.size || atLeast('price', 'psu'))
    && (goals.noise || goals.temp || goals.cpu || goals.cores || goals.paste || change || atLeast('price', 'cooler'))
    && atLeast('price', 'rad1', 'rad2') && atLeast('price', 'pump') && atLeast('price', 'tank', 'fits', 'tube')
    && (goals.cpu || goals.cores || goals.size || atLeast('price', 'board'))
    && (goals.look || goals.style || goals.size || atLeast('price', 'case'))
    && (goals.noise || change || FAN_SLOTS.filter((s) => pc.parts[s]).length >= FAN_SLOTS.filter((s) => before[s]).length);
}

const sameParts = (a, b) => Object.values(a).sort().join() === Object.values(b).sort().join();
// The checklist. `must` items decide if the PC can go back, the rest only affect the stars.
export function checklist(job) {
  const { pc, goals, before, type } = job;
  const list = [];
  const must = (text, ok) => list.push({ text, ok: !!ok, must: true });
  if (goals.desk) for (const [slot, id] of Object.entries(goals.desk)) must(DESK_WISHES[id].name, pc.parts[slot] && !pc.parts[slot].broken && DESK_WISHES[id].ok({ ...part(pc, slot), ...pc.parts[slot] }));
  if (goals.keys) for (const [text, ok] of KB.wishes(pc.parts.keyboard?.kb, goals.keys)) must(text, ok);
  if (goals.tried) must('Everything plugged in, tried, and working', pc.tried && allWell(pc));
  if (goalsWithoutPc(job)) { if (Object.keys(before).length) must('Everything they brought is still here', Object.keys(before).every((s) => pc.parts[s]?.id === before[s])); return list; } // there is no PC to look at
  if (goals.virus) must('No viruses', !pc.virus);
  if (goals.clean) must('No dust', !pc.dust.includes(true));
  if (goals.ram) must(`At least ${goals.ram} GB of memory`, ramGb(pc) >= goals.ram);
  if (goals.storage) must(`A main drive of ${specsGb(goals.storage)} or more`, (part(pc, 'ssd')?.gb || 0) >= goals.storage);
  if (goals.mbs) must(`A main drive that reads ${goals.mbs.toLocaleString('en-US')} MB/s or more`, (part(pc, 'ssd')?.mbs || 0) >= goals.mbs);
  if (goals.face) must(`Small screen lit, and showing ${FACES[goals.face].words}`, pc.verified && screenLit(pc) && faceOf(pc) === goals.face);
  if (goals.cpu) must(`Processor speed of ${goals.cpu} or more`, (part(pc, 'cpu')?.speed || 0) >= goals.cpu);
  if (goals.cores) must(`${goals.cores} cores or more`, (part(pc, 'cpu')?.cores || 0) >= goals.cores);
  if (goals.look) must(`Case with ${'★'.repeat(goals.look)} looks or better`, (part(pc, 'case')?.look || 0) >= goals.look);
  if (goals.size) must(goals.size === 'ITX' ? 'In an ITX case' : 'In a case smaller than ATX', part(pc, 'case') && rank(part(pc, 'case')) <= SIZES.indexOf(goals.size));
  if (goals.score) must(`FrameMark score of ${goals.score.toLocaleString('en-US')} or more`, pc.score >= goals.score);
  if (goals.style) { const s = styleOf(pc, goals.style).total; must(`${THEMES[goals.style.theme].name} style of 60 or more (now ${s})`, s >= 60); }
  if (goals.vram) must(`A workstation card with ${goals.vram} GB or more`, (part(pc, 'gpu')?.vram || 0) * shareOf(pc, part(pc, 'gpu')) >= goals.vram);
  if (goals.kit) { must('Their parts, all of them, and nothing else', sameParts(partIds(pc), goals.kit)); must('Every cable out of sight and tied', pc.parts.case && neatness(pc) === 1); }
  if (goals.nocard) must('No graphics card in it', !pc.parts.gpu);
  if (goals.letters) must('Good enough for writing letters', pc.verified && canDraw(pc));
  if (goals.mend) must(`Their own ${SLOTS[goals.mend].name}, working again`, pc.parts[goals.mend]?.keep === job.id && !pc.parts[goals.mend].broken);
  if (goals.files) must('All their files, on a drive that works', pc.parts.ssd?.files === job.id && !pc.parts.ssd.broken);
  for (const [kind, { name, say }] of Object.entries(GIVES)) {
    const had = bestRate(EXTRA_SLOTS.map((s) => before[s]).filter(Boolean), kind); const want = goals.cards?.[kind] || had;
    if (want) must(`${name}${goals.cards?.[kind] ? '' : ' still'} working, at ${say(want)} or better`, pc.verified && linkOf(pc, kind).rate >= want);
  }
  if (goals.shield) must('A strip that still takes the hit when lightning strikes', shielded(pc));
  if (goals.steady) must('Stays on when the electricity goes, and somebody has tried it', pc.steady && backedUp(pc));
  if (goals.poses) must('Can be looked at from far away with no screen on it', part(pc, 'beside')?.poses);
  if (goals.eyes) must('A graphics card that shows a picture', pc.parts.gpu && !part(pc, 'gpu').blind && pc.verified);
  if (goals.ownbrick) must('Runs as fast as it did when it was new', pc.parts.psu && !pc.parts.psu.other && pc.verified);
  if (goals.calm) must('It does not sing any more', !pc.sings || pc.cap);
  if (goals.smooth) must('The mouse goes where it is told', !stutters(pc));
  if (goals.whole) must('All of the graphics card found', pc.verified && part(pc, 'gpu') && shareOf(pc, part(pc, 'gpu')) === 1);
  if (goals.paste) must(goals.paste === 'pad' ? 'A melting pad under the cooler, warmed through once' : 'Liquid metal under the cooler', pasteOf(pc) === goals.paste && pc.parts.cooler && pc.verified && (goals.paste !== 'pad' || pc.warmed));
  if (goals.nowires) must('Not one power cable to be seen', part(pc, 'board')?.behind);
  if (goals.breeze) must('Nothing in it slows down once it is warm', pc.verified && !stifled(pc).length);
  if (goals.team) { const { good, lamps, lost } = teamOf(pc); must(`Every drive with a green light (${good} of ${lamps.length})`, good === lamps.length); must('Nothing lost', !lost); }
  if (goals.halves) must('Both halves of the power supply at work', HALVES.every((h) => pc.parts[h] && !pc.parts[h].broken));
  if (goals.tape) must('The tape machine ready to write', part(pc, 'beside')?.tape && !pc.parts.beside.until);
  if (goals.towed) must('The big card outside found', pc.verified && pc.tows && setRight(pc, 'beside'));
  if (goals.melted) { const safe = !burntPlug(pc) && !pc.parts.gpu?.scorched; must('Nothing in it that smells', safe); must('Safe to leave on overnight', safe && (!neededCables(pc).includes('gpu') || (pc.cables.gpu && slackOf(pc) !== 'gpu'))); }
  if (goals.hens) must('All four little computers awake', HENS.every((h) => pc.parts[h] && !pc.parts[h].broken && !pc.parts[h].crooked));
  if (goals.evenheat) must('No spot hotter than everything round it', !pc.hot);
  if (goals.woken) must('Their own motherboard, awake again', pc.parts.board?.keep === job.id && !pc.parts.board.asleep);
  if (goals.same) must('The same processor and graphics card', ['cpu', 'gpu'].every((s) => pc.parts[s]?.id === before[s]));
  if (goals.lights) must('Every light working, and in step', !pc.glow.fault && !lighting(pc).dark && lighting(pc).lit.length);
  if (goals.liquid) must('Liquid cooling fitted', part(pc, 'cooler')?.rad || part(pc, 'cooler')?.waterblock);
  if (goals.fanless) must('No fan on the processor', part(pc, 'cooler')?.still);
  if (goals.card) must('The graphics card on the same water', part(pc, 'gpu')?.water);
  if (goals.hard) must(`Hard tube, bent to fit${part(pc, 'tube')?.hard && craft(pc) ? ` (bends ${craft(pc)} of 100)` : ''}`, part(pc, 'tube')?.hard);
  if (goals.loop) { must('Cooled by a water loop', part(pc, 'cooler')?.loop || part(pc, 'cooler')?.waterblock); must('Loop full and tight, by a night on the shelf or a test on the water bench', pc.coolant.tested); }
  if (goals.temp) must(`${goals.temp} °C or cooler`, pc.verified && temperature(pc) <= goals.temp);
  if (goals.noise) must(`${goals.noise} dB or quieter`, pc.verified && noise(pc) <= goals.noise);
  must('Seen starting up properly', pc.verified);
  if (Object.keys(before).length) must('No part swapped for a weaker one', keptValue(job));
  must('Every screw tight', !looseScrews(pc));
  if (pc.frontOff) must('Front of the case back on', false);
  must('Side panel on', pc.panel.on);
  if (!goals.clean && !job.cannot && Object.keys(before).length) list.push({ text: 'Extra star: leave it free of dust', ok: !pc.dust.includes(true), must: false });
  return list;
}
