// Jobs about strange parts. In many of them nothing is broken at all: `nothing` says so, and then the shop decides what to ask for it.
// `able` keeps a job away until everything it needs is for sale. They work like the ones in jobs.js, which takes them in.
import { PARTS, GIVES } from './parts.js';
import { idsOf, everyday, fitted, withParts, assemble, openKit, planCost, newCard, plugAll, cardSpot } from './jobs.js';
import { SLOTS, CARD_SLOTS, FAN_SLOTS, part, pick, emptyPc, whyNotFit, boot, ramGb, neededCables, isFixed, linkOf } from './rules.js';
import { makeTeam, isAluminium, BAYS, HENS, stifled } from './special.js';
import { socketsOf } from './ports.js';

const have = (...ids) => (level) => ids.every((id) => PARTS[id]?.level <= level);
const swapIn = (pc, plan) => { const next = withParts(pc, plan); if (next) Object.assign(pc, { parts: next.parts, cables: next.cables, joins: next.joins, coolant: next.coolant }); return !!next; };
// A mini PC of one kind, whole and working.
function boxed(id, level, rng) {
  const { kit } = PARTS[id]; const pc = emptyPc(); pc.parts.case = fitted(id, 'case', true); openKit(pc, true);
  const put = (slot, ok = () => true) => { if (pc.parts[slot]) return true; const all = idsOf(SLOTS[slot].type, level).filter((x) => everyday(x) && ok(PARTS[x]) && !whyNotFit(pc, x, slot)); if (!all.length) return false; pc.parts[slot] = fitted(pick(all, rng), slot, true); return true; };
  for (const [s, ok] of [['cpu', (p) => p.graphics], ['cooler'], ['ram1', (p) => p.gb], ['ssd', (p) => !p.breeze]]) if (!put(s, ok)) return null;
  Object.assign(pc, { paste: true, tidy: true }); pc.panel = { on: true, screws: [true, true] }; plugAll(pc); pc.dust = pc.dust.map(() => rng() < 0.3);
  return kit && boot(pc).ok ? pc : null;
}
const theirs = (id, slot, more = {}) => ({ ...fitted(id, slot, true), ...more });
const desk = (parts) => { const pc = emptyPc(); for (const [slot, [id, more]] of Object.entries(parts)) { pc.parts[slot] = theirs(id, slot, more); if (neededCables(pc).includes(slot)) pc.cables[slot] = true; } return pc; };

export const ODD = {
  // ---------- On the desk, and in the wall ----------
  deskfix: { level: 5, xp: 85, days: 3, mail: true, able: have('placemat'), make(_, level, rng) {
    const all = { socket: ['placemat'], whisper: ['masher', 'parlour'], button: ['masher', 'parlour'], cover: ['keyhole'], bow: ['heron', 'tallorder'] }; const cause = pick(Object.keys(all).filter((c) => have(...all[c])(level)), rng);
    const work = { socket: () => desk({ monitor: ['placemat', { turn: 0 }] }), whisper: () => desk({ mic: ['masher'] }), button: () => desk({ amp: ['parlour', { turn: 0 }], mic: ['masher'] }), cover: () => desk({ camera: ['keyhole', { turn: 0 }] }), bow: () => desk({ monitor: [level >= 9 && rng() < 0.5 ? 'panorama' : 'tallorder'], arm: ['heron', { turn: 0 }] }) }[cause]();
    const goals = { tried: true };
    return cause === 'whisper' ? { mail: 'desk-whisper', pay: 85 + PARTS.parlour.price * 1.1, plan: { amp: 'parlour' }, goals, work } : { mail: `desk-${cause === 'button' ? 'whisper' : cause}`, pay: 95, nothing: true, goals, work };
  } },
  shield: { level: 2, xp: 60, days: 3, able: have('sandbag'), make(pc, level, rng) {
    if (rng() < 0.5) pc.parts.beside = theirs('sandbag', 'beside', { spent: true });
    return { mail: pc.parts.beside ? 'shield-spent' : 'shield', pay: 60 + PARTS.sandbag.price * 1.2, plan: { beside: 'sandbag' }, goals: { shield: true } };
  } },
  steady: { level: 5, xp: 90, days: 3, able: have('hotwater'), make: () => ({ pay: 85 + PARTS.hotwater.price * 1.12, plan: { beside: 'hotwater' }, goals: { steady: true } }) },
  wrongrow: { level: 5, xp: 85, days: 3, able: have('hotwater'), make(pc) { pc.parts.beside = theirs('hotwater', 'beside', { turn: 0 }); return { pay: 95, nothing: true, goals: { steady: true } }; } },
  // ---------- Cards that bring something new ----------
  fastnet: { level: 5, xp: 95, days: 3, able: have('packhorse', 'roundabout'), make(pc, level, rng) {
    const slot = cardSpot(pc, 'packhorse'); if (linkOf(pc, 'net').slot || !CARD_SLOTS.includes(slot) || !withParts(pc, { [slot]: 'packhorse' })) return null; const old = rng() < 0.6; if (old) pc.parts.beside = theirs('cobble', 'beside');
    const plan = { [slot]: 'packhorse', ...(old ? { beside: 'roundabout' } : {}) }; return { mail: old ? 'fastnet-box' : 'fastnet', words: { goal: GIVES.net.say(10000) }, pay: 85 + planCost(plan) * 1.12, plan, goals: { cards: { net: 10000 } } };
  } },
  faraway: { level: 6, xp: 110, days: 4, able: have('longarm', 'scarecrow'), make(pc) {
    const slot = cardSpot(pc, 'longarm'); if (linkOf(pc, 'remote').slot || !CARD_SLOTS.includes(slot) || !withParts(pc, { [slot]: 'longarm' })) return null; const plan = { [slot]: 'longarm', beside: 'scarecrow' };
    return { pay: 100 + planCost(plan) * 1.12, plan, goals: { cards: { remote: 1080 }, poses: true } };
  } },
  deadbutton: { level: 6, xp: 100, days: 3, able: have('longarm'), make(pc) {
    const slot = cardSpot(pc, 'longarm'); if (!CARD_SLOTS.includes(slot) || !swapIn(pc, { [slot]: 'longarm' })) return null; pc.parts[slot].used = true; delete pc.cables[`pins${slot.at(-1)}`]; return { pay: 110, nothing: true, goals: { cards: { remote: 1080 } } };
  } },
  clever: { level: 6, xp: 90, days: 3, able: have('spark'), make: (pc, level, rng) => newCard(pc, level, rng, 'think', 85) },
  sockets: { level: 3, xp: 70, days: 3, able: have('coatrack'), make: (pc, level, rng) => newCard(pc, level, rng, 'usb', 70) },
  upstairs: { level: 10, xp: 190, days: 5, able: have('attic'), make(pc, level) {
    const slot = cardSpot(pc, 'attic'); if (!CARD_SLOTS.includes(slot) || !pc.parts.ram2 || part(pc, 'ram1').gb < 32 || !withParts(pc, { [slot]: 'attic' })) return null; const goal = ramGb(pc) + PARTS.attic.rate;
    return { words: { now: ramGb(pc), goal }, pay: 180 + PARTS.attic.price * 1.1, plan: { [slot]: 'attic' }, goals: { ram: goal } };
  } },
  // ---------- Healthy, and still not right ----------
  twosticks: { level: 4, xp: 80, days: 3, able: have('waxfruit'), make(pc) {
    if (part(pc, 'board').ram !== PARTS.waxfruit.ram || isFixed(pc, 'ram1')) return null; const { id } = pc.parts.ram1; if (!withParts(pc, { ram2: id }) || !swapIn(pc, { ram2: 'waxfruit' })) return null; pc.parts.ram2.used = true;
    const goal = PARTS[id].gb * 2; return { words: { now: goal / 2, goal }, pay: 75 + PARTS[id].price * 1.15, plan: { ram2: id }, goals: { ram: goal } };
  } },
  cuckoo: { level: 5, xp: 110, days: 3, able: have('cuckoo'), make(pc) { delete pc.parts.hdd; if (!swapIn(pc, { hdd: 'cuckoo' })) return null; Object.assign(pc.parts.hdd, { used: true, taped: false }); return { pay: 105, nothing: true, goals: { cards: { space: PARTS.cuckoo.rate } } }; } },
  usedchip: { level: 8, xp: 170, days: 4, able: have('homesick', 'forge16'), make(pc, level, rng) {
    const next = assemble(level, rng, { board: (p) => p.socket === 'F3' && !p.work, gpu: (p) => p.speed >= 90 && !p.vram }); if (!next || !withParts(next, { cpu: 'forge16' })) return null;
    for (const p of Object.values(next.parts)) p.used = true; Object.assign(next, { panel: { on: true, screws: [true, true] }, tidy: true }); next.parts.cpu = theirs('homesick', 'cpu');
    return { pay: 160 + PARTS.forge16.price * 1.05, plan: { cpu: 'forge16' }, goals: {}, work: next };
  } },
  blindcard: { level: 3, xp: 85, days: 3, able: have('mole70'), make(pc, level) {
    const gpu = idsOf('gpu', level).filter((id) => everyday(id) && PARTS[id].speed >= PARTS.mole70.speed).sort((a, b) => PARTS[a].price - PARTS[b].price).find((id) => withParts(pc, { gpu: id })); if (!gpu || pc.parts.card1 || pc.parts.card2 || !pc.parts.gpu || whyNotFit({ ...pc, parts: { ...pc.parts, gpu: undefined } }, 'mole70', 'gpu')) return null;
    pc.parts.gpu = theirs('mole70', 'gpu'); pc.cables.gpu = true; return { pay: 80 + PARTS[gpu].price * 1.1, plan: { gpu }, goals: { eyes: true } };
  } },
  stranger: { level: 2, xp: 75, days: 3, able: have('teatray'), make(_, level, rng) {
    const id = pick(['teatray', 'pip3', 'lump', 'pip5'].filter((x) => PARTS[x].level <= level), rng); const work = boxed(id, level, rng); if (!work) return null; work.parts.psu.other = true;
    const { psu } = PARTS[id].kit; return { pay: 75 + PARTS[psu].price * 1.2, plan: { psu }, goals: { ownbrick: true }, work };
  } },
  whine: { level: 4, xp: 80, days: 3, able: () => true, make(pc) { if (!pc.parts.gpu || part(pc, 'gpu').watts < 100) return null; pc.sings = true; return { pay: 95, nothing: true, goals: { calm: true } }; } },
  stutter: { level: 3, xp: 75, days: 2, able: () => true, make(pc, level, rng) {
    const list = socketsOf(pc).filter((s) => s.fits === 'usb' && s.id.startsWith('io-')); const row = (s) => Number(s.id.split('-')[1]); const pairs = list.filter((s) => list.some((o) => o !== s && row(o) === row(s)) && list.filter((o) => Math.abs(row(o) - row(s)) > 1).length >= 3); if (!pairs.length) return null; // two more are for the shop's keyboard and mouse
    const at = pick(pairs, rng); pc.radio = { loud: list.find((o) => o !== at && row(o) === row(at)).id }; pc.wires = { radio: at.id }; return { pay: 80, nothing: true, goals: { smooth: true } };
  } },
  // ---------- What the board has to be told ----------
  sharing: { level: 7, xp: 130, days: 4, able: have('eggbox'), make(pc, level, rng) {
    delete pc.bios;
    if (level >= 9 && rng() < 0.4) { if (!swapIn(pc, { gpu: 'yaktwins' })) return null; pc.parts.gpu.used = true; return { mail: 'sharing-half', pay: 150, nothing: true, goals: { whole: true } }; }
    delete pc.parts.hdd; const slot = cardSpot(pc, 'eggbox'); if (!CARD_SLOTS.includes(slot) || !swapIn(pc, { [slot]: 'eggbox' })) return null; pc.parts[slot].used = true; return { pay: 130, nothing: true, goals: { cards: { space: PARTS.eggbox.rate } } };
  } },
  // ---------- Paste, plugs and a breeze ----------
  butter: { level: 4, xp: 80, days: 3, able: have('butter'), make: (pc) => (part(pc, 'cooler').waterblock || part(pc, 'cooler').loop ? null : { pay: 85 + PARTS.butter.price * 1.2, plan: { paste: 'butter' }, goals: { paste: 'pad' } }) },
  coldest: { level: 8, xp: 150, days: 4, able: have('mirror'), make(pc, level, rng) {
    const now = part(pc, 'cooler'); if (now.loop || now.waterblock || now.only) return null; const plan = { paste: 'mirror' };
    if (isAluminium(now)) { const cooler = idsOf('cooler', level).filter((id) => everyday(id) && !isAluminium(PARTS[id]) && !PARTS[id].rad && PARTS[id].resist <= now.resist && withParts(pc, { cooler: id })); if (!cooler.length) return null; plan.cooler = pick(cooler, rng); }
    return { pay: 130 + planCost(plan) * 1.12, plan, goals: { paste: 'metal' } };
  } },
  nowires: { level: 7, xp: 190, days: 5, able: have('wallflower', 'backstairs'), make(pc) {
    if (part(pc, 'cpu').socket !== PARTS.wallflower.socket || part(pc, 'board').behind || part(pc, 'case').kit || part(pc, 'case').shape) return null; const plan = { case: 'backstairs', board: 'wallflower' }; if (part(pc, 'case').look > PARTS.backstairs.look || part(pc, 'board').price > PARTS.wallflower.price || !withParts(pc, plan)) return null;
    return { pay: 230 + planCost(plan) * 1.07, plan, goals: { nowires: true, look: PARTS.backstairs.look } };
  } },
  gasping: { level: 7, xp: 120, days: 3, able: have('ox24'), make(pc, level, rng) {
    if (part(pc, 'case').places?.length === 0 || part(pc, 'cooler').rad) return null; const what = pick(['ox24', ...(level >= 9 ? ['fishbone'] : [])], rng); const slot = PARTS[what].type; const bare = Object.fromEntries(FAN_SLOTS.map((s) => [s, null]).filter(([s]) => pc.parts[s]));
    if (slot === 'gpu' && !part(pc, 'cpu').graphics) { const chip = idsOf('cpu', level).filter((id) => PARTS[id].graphics && PARTS[id].socket === part(pc, 'cpu').socket); if (!chip.length) return null; bare.cpu = pick(chip, rng); }
    if (!swapIn(pc, { ...bare, [slot]: what }) || !stifled(pc).length) return null; for (const p of Object.values(pc.parts)) p.used = true; const fan1 = pick(idsOf('fan', level).filter((id) => PARTS[id].air >= 1 && withParts(pc, { fan1: id })), rng); if (!fan1) return null;
    return { mail: `gasping-${slot}`, pay: 100 + PARTS[fan1].price * 1.2, plan: { fan1 }, goals: { breeze: true } };
  } },
  // A plug that was never pushed all the way in, until it melted. Sometimes the socket of the card went with it, and nobody can say so before it has been looked at.
  melted: { level: 4, xp: 130, days: 3, able: have('sleeveb'), make(pc, level, rng) {
    const card = part(pc, 'gpu'); if (!card || card.watts < 120 || card.water || part(pc, 'case').kit || part(pc, 'psu').brick || !everyday(pc.parts.gpu.id) || !neededCables(pc).includes('gpu')) return null;
    delete pc.parts.sleeves; pc.scorched = true; const both = rng() < 0.45; if (both) Object.assign(pc.parts.gpu, { broken: true, scorched: true });
    return { pay: 115 + PARTS.sleeveb.price * 1.2, refund: both ? card.price : 0, vague: true, plan: { sleeves: 'sleeveb' }, goals: { melted: true } };
  } },
  // ---------- An honest no ----------
  soldered: { level: 9, xp: 110, days: 3, able: have('dovecote'), make(_, level, rng) {
    const id = level >= 10 && rng() < 0.4 ? 'beehive' : 'dovecote'; const work = boxed(id, level, rng); if (!work) return null; const now = ramGb(work);
    return { words: { now, goal: now * 2 }, pay: 140, cannot: 'The memory is part of the board. There is no slot, and there never was one.', goals: { ram: now * 2 }, work };
  } },
  // ---------- Drives in a team ----------
  redlight: { level: 5, xp: 130, days: 4, able: have('filing', 'cellar8'), make: (_, level, rng) => team(level, rng, (pc, bay) => { pc.parts[bay].broken = true; delete pc.parts[bay].mate; return 'redlight'; }) },
  slowteam: { level: 5, xp: 130, days: 5, able: have('filing', 'cellar8', 'rooftile'), make: (_, level, rng) => team(level, rng, (pc, bay) => { pc.parts[bay] = theirs('rooftile', bay, { until: 1e9 }); return 'slowteam'; }, 'cellar8') },
  beeping: { level: 8, xp: 120, days: 3, able: have('twins900', 'halfbrick'), make(pc, level, rng) {
    if (part(pc, 'case').kit || !swapIn(pc, { psu: 'twins900' })) return null; for (const h of ['half1', 'half2']) pc.parts[h] = theirs('halfbrick', h); const half = pick(['half1', 'half2'], rng); pc.parts[half].broken = true;
    return { pay: 110 + PARTS.halfbrick.price * 1.12, plan: { [half]: 'halfbrick' }, goals: { halves: true } };
  } },
  letterc: { level: 9, xp: 120, days: 3, able: have('ribbon'), make(pc) { pc.parts.beside = theirs('ribbon', 'beside', { until: 1e9 }); return { pay: 150, nothing: true, goals: { tape: true } }; } },
  // ---------- Outside the box, and several in one ----------
  caravan: { level: 7, xp: 120, days: 3, able: have('caravan', 'pip5'), make(_, level, rng) { const work = boxed(pick(['pip5', 'pip3'], rng), level, rng); if (!work) return null; work.parts.beside = theirs('caravan', 'beside', { turn: 0 }); return { pay: 120, nothing: true, goals: { towed: true }, work }; } },
  henhouse: { level: 8, xp: 130, days: 4, able: have('henhouse', 'pullet'), make(_, level, rng) {
    const work = boxed('henhouse', level, rng); if (!work) return null; for (const h of HENS) work.parts[h] = theirs('pullet', h); const hen = pick(HENS, rng); const dead = rng() < 0.4; work.parts[hen][dead ? 'broken' : 'crooked'] = true;
    return { pay: dead ? 105 + PARTS.pullet.price * 1.2 : 120, nothing: !dead, plan: dead ? { [hen]: 'pullet' } : {}, goals: { hens: true }, work };
  } },
  // ---------- With a tool of the shop's own ----------
  copy: { level: 4, gear: 'copier', xp: 130, days: 3, make(pc, level, rng) {
    if (part(pc, 'ssd').breeze) return null; const bigger = idsOf('ssd', level).filter((id) => PARTS[id].gb > part(pc, 'ssd').gb && PARTS[id].mbs >= part(pc, 'ssd').mbs && !PARTS[id].breeze && withParts(pc, { ssd: id })); if (!bigger.length) return null; const id = pick(bigger, rng);
    return { words: { goal: PARTS[id].gb >= 1000 ? `${PARTS[id].gb / 1000} TB` : `${PARTS[id].gb} GB` }, pay: 130 + PARTS[id].price * 1.1, plan: { ssd: id }, keep: 'ssd', goals: { files: true, storage: PARTS[id].gb } };
  } },
  hotspot: { level: 6, gear: 'heatcam', xp: 150, days: 3, make(pc, level, rng) { if (part(pc, 'case').kit || part(pc, 'case').shape) return null; pc.hot = { x: Math.round(12 + rng() * 76), y: Math.round(14 + rng() * 72) }; return { pay: 180, goals: { evenheat: true } }; } },
  sleeper: { level: 7, gear: 'waker', xp: 190, days: 4, make(pc) { if (isFixed(pc, 'board')) return null; pc.parts.board.asleep = true; return { words: { name: part(pc, 'board').name }, pay: 230, keep: 'board', goals: { woken: true } }; } },
};
// A box with four drives that hold the same files, and something the matter with one of them.
function team(level, rng, harm, better) {
  const box = pick(['filing', ...(PARTS.larder?.level <= level ? ['larder'] : []), ...(PARTS.waiter?.level <= level ? ['waiter'] : [])], rng); let work = null;
  { work = assemble(level, rng, { case: (p) => p === PARTS[box], cooler: (p) => !p.rad, ...(PARTS[box].maxGpu ? {} : { gpu: false, cpu: (p) => p.graphics }) }); if (work) { for (const p of Object.values(work.parts)) p.used = true; Object.assign(work, { panel: { on: true, screws: [true, true] }, tidy: true }); } }
  if (!work) return null; const id = better || pick(['cellar4', 'cellar8', ...(level >= 6 ? ['cellar8q'] : []), ...(level >= 8 ? ['cellar16'] : [])], rng);
  makeTeam(work, id); const bay = pick(BAYS, rng); const mail = harm(work, bay);
  return { mail, words: { name: PARTS[box].name }, pay: 120 + PARTS[id].price * 1.12, plan: { [bay]: id }, goals: { team: true }, work };
}
