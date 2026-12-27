// What the strange parts brought with them: parts that are healthy and still do not do their work, settings of the board, drives in a team, and answers that are not a repair.
import { PARTS } from './parts.js';
import { CARD_SLOTS, part } from './rules.js';

// ---------- Settings of the board ----------
// The long slot can be shared between several chips or drives on one card. Until somebody says so, the PC sees the first of them only.
export const SPLITS = { 1: 'One card, all of it', 2: 'Shared in two', 4: 'Shared in four' };
export const settingsOf = (pc) => ({ split: 1, wake: false, logo: true, ...pc.bios });
export function setBoard(pc, key, value) { pc.bios = { ...settingsOf(pc), [key]: value }; if (key === 'split') Object.assign(pc, { verified: false, score: 0, on: false }); } // it starts again to take that in
// How much of a card the PC finds, from 0 to 1.
export const shareOf = (pc, p) => (p?.split ? Math.min(1, settingsOf(pc).split / p.split) : 1);

// ---------- A breeze ----------
// Some parts have no fan and need somebody else's. Any fan at the front that turns will do.
export const windy = (pc) => ['fan1', 'fan2'].some((s) => pc.parts[s] && !pc.parts[s].broken) || ['cooler', 'rad2'].some((s) => part(pc, s)?.rad && (s === 'rad2' || pc.parts[s].at === 'front'));
export const stifled = (pc) => (windy(pc) ? [] : ['gpu', 'ssd', ...CARD_SLOTS].filter((s) => part(pc, s)?.breeze));

// ---------- Paste ----------
export const pasteOf = (pc) => (pc.paste === 'pad' || pc.paste === 'metal' ? pc.paste : pc.paste ? 'grey' : '');
// A pad is stiff until it has been warm once. Liquid metal is the best there is, on the right metal.
export const pasteDegrees = (pc) => ({ pad: pc.warmed ? -3 : 7, metal: -7 }[pasteOf(pc)] || 0);
// Bare aluminium under the small and cheap ones. The others are plated.
export const isAluminium = (p) => p?.type === 'cooler' && !p.rad && !p.waterblock && (p.price <= 60 || !!p.still);

// ---------- Drives in a team ----------
// A box with drawers keeps the same files on all of its drives. One may fail. While a new one is filled, or when two are gone, that is no longer true.
export const BAYS = ['bay1', 'bay2', 'bay3', 'bay4']; export const HENS = ['hen1', 'hen2', 'hen3', 'hen4']; export const HALVES = ['half1', 'half2'];
export const REBUILD = 180; const DAY = 1440; // minutes of shop time for an ordinary drive
export const nowOf = (state) => state.day * DAY + state.time;
export const lampOf = (pc, bay) => { const d = pc.parts[bay]; return !d ? 'empty' : d.broken ? 'red' : d.until ? 'amber' : d.mate ? 'green' : 'dark'; };
export const teamOf = (pc) => { const lamps = BAYS.slice(0, part(pc, 'case')?.bays || 0).map((b) => lampOf(pc, b)); return { lamps, good: lamps.filter((l) => l === 'green').length, whole: lamps.length > 0 && lamps.every((l) => l === 'green') && !pc.lost, lost: !!pc.lost }; };
// Makes four drives into a team that has been at work for years.
export function makeTeam(pc, id) { for (const b of BAYS) pc.parts[b] = { id, broken: false, used: true, screws: [], mate: true }; pc.lost = false; }
// Called whenever a drawer has been opened or closed.
export function teamChanged(state, pc) {
  const n = part(pc, 'case')?.bays; if (!n || pc.lost === undefined) return; const { good } = teamOf(pc);
  if (good < n - 1) { pc.lost = true; for (const b of BAYS) delete pc.parts[b]?.until; return; } // two gone: nobody has all of it any more
  for (const b of BAYS.slice(0, n)) { const d = pc.parts[b]; if (d && !d.broken && !d.mate && !d.until) d.until = PARTS[d.id].tiles ? nowOf(state) + 9 * DAY : state.relaxed ? nowOf(state) + 1 : nowOf(state) + REBUILD; }
}
// Time goes by, in the box as well.
export function teamWorks(state, pc) { let news = false; for (const b of [...BAYS, 'beside']) { const d = pc.parts[b]; if (d?.until && d.until <= nowOf(state)) { delete d.until; if (b !== 'beside') d.mate = true; news = true; } } return news; }

// ---------- Look closer ----------
// What is written on a part, for whoever holds it up to the light. Most of them only say their name.
export const printOf = (item) => { const { id } = item; return item.scorched ? 'Round the socket for the power plug everything is brown. Two of its holes have melted shut.' : item.other ? 'The label has a drawing of a printer on it.' : PARTS[id].print || (isAluminium(PARTS[id]) ? 'The bottom is bare and a little dull. Somebody has stamped “Al” in one corner.' : PARTS[id].type === 'cooler' && !PARTS[id].waterblock ? 'The bottom shines like a spoon. It is plated.' : ''); };
export const canTape = (item) => !!PARTS[item?.id]?.asleep && !item.taped;
export function tape(item) { item.taped = true; }

// ---------- Not a repair ----------
// Some things cannot be done, and an honest shop says so. `job.cannot` holds the reason, and nobody but the shop finds out about it.
export const REFUSED = 25;
// When nothing was broken, the price is up to whoever found that out.
export const CHARGES = { nothing: ['Nothing', 0], little: ['A little', 0.35], all: ['All of it', 1] };

// ---------- Tools of the shop's own ----------
// The copier reads the drive on the left and writes over the one on the right, without asking.
export function copyDrive(from, to) {
  if (from.broken || to.broken) return { ok: false, text: 'One of the two lamps stays red. It cannot get through to that drive.' };
  if (PARTS[to.id].gb < PARTS[from.id].gb) return { ok: false, text: 'It beeps twice. The drive on the right is too small.' };
  if (to.keep || to.files) { to.wiped = true; delete to.files; }
  const owner = from.wiped ? 0 : from.files || from.keep || 0; if (owner) to.files = owner;
  return owner ? { ok: true, text: 'Both lamps go green. 214,306 files copied.' } : { ok: false, text: 'Both lamps go green. 0 files copied.' };
}
// How warm it is somewhere on an open PC, as the heat camera sees it. Both go from 0 to 100 across the picture.
export const heatAt = (pc, x, y) => Math.round(36 + 4 * Math.sin(x / 9) * Math.cos(y / 13) + (pc.hot ? 62 * Math.exp(-(((x - pc.hot.x) / 15) ** 2 + ((y - pc.hot.y) / 15) ** 2)) : 0));
export function padAt(pc, x, y) { const hit = !!pc.hot && Math.hypot(x - pc.hot.x, y - pc.hot.y) <= 8; if (hit) pc.hot = null; return hit; }
// Six little chips on a board that fell asleep in the middle of an update, and one of them holds what it has forgotten. The clip only goes on one way round.
export const CHIPS = ['NE 555', 'LAN 219', 'BIOS 25Q', 'AUDIO 892', 'PWM 95', 'TPM 2.0'];
export function clipOn(item, i, turned) {
  if (CHIPS[i] !== CHIPS[2]) return { ok: false, text: 'The box reads nothing but zeros. Nothing to write there.' };
  if (turned) { if (item.singed) item.broken = true; item.singed = true; return { ok: false, text: item.broken ? 'A small curl of smoke. That was it.' : 'The chip gets hot at once, and you pull the clip off again. Just in time.' }; }
  if (item.broken) return { ok: false, text: 'Nothing. It is not asleep any more. It is dead.' };
  item.asleep = false; delete item.singed; return { ok: true, text: 'Reading. Writing. Every light on the board blinks, one after the other.' };
}
