// Pressing memory and graphics cards into their slots: line the part up, see that the notch is on the right side, and press just hard enough.
// Plain numbers and text, so it can be tested without a screen. Nothing breaks here: whoever gets it wrong loses a few seconds.
import { SLOTS } from './rules.js';

export const wantsPress = (slot) => ['ram', 'gpu'].includes(SLOTS[slot]?.type);
const LINED = 0.05; // how far off still counts as over the slot. One unit is 90 mm
const FULL = 1.35; // seconds from nothing to as hard as anybody would dare
const BLOCKED = 0.22; // how far the bar gets when something is in the way

// `again` is the next one of a pair: it is picked up the way the last one went in.
export function newPress(slot, again = false, rng = Math.random) {
  const kind = SLOTS[slot].type; const from = kind === 'gpu' ? 0.52 : 0.46;
  return { slot, kind, slide: (rng() < 0.5 ? -1 : 1) * (0.26 + rng() * 0.16), turned: kind === 'ram' && !again && rng() < 0.5, force: 0, down: false, green: [from, from + 0.26], note: kind === 'gpu' ? 'Line it up with the slot.' : 'Line it up with the slot, and look at the notch.' };
}
export const isLined = (p) => Math.abs(p.slide) < LINED;
// Moves it along its slot. Says whether it has just come to stand right over it.
export function moveBy(p, by) {
  if (p.down) return false;
  const was = isLined(p); p.slide = Math.max(-0.6, Math.min(0.6, p.slide + by));
  if (was === isLined(p)) return false;
  p.note = was ? 'Line it up with the slot.' : 'It stands right over the slot. Hold to press, and let go in the green.'; return !was;
}
export function turnRound(p) { if (p.kind !== 'ram' || p.down) return false; p.turned = !p.turned; if (isLined(p)) p.note = 'Look at the notch. Hold to press, and let go in the green.'; return true; }
export function pressDown(p) { p.down = true; }
// Presses a little longer. Says 'hard' when it has gone all the way, and then it is over.
export function squeeze(p, seconds) {
  if (!p.down) return '';
  p.force = Math.min(p.turned || !isLined(p) ? BLOCKED : 1, p.force + seconds / FULL);
  return p.force >= 1 ? letGo(p) : '';
}
// Letting go decides it: 'in', 'soft', 'hard', or 'no' when it could not have gone in like this.
export function letGo(p) {
  if (!p.down) return '';
  const { force, green: [low, high] } = p; const how = !isLined(p) || p.turned ? 'no' : force < low ? 'soft' : force > high ? 'hard' : 'in';
  Object.assign(p, { down: false, force: 0 });
  if (how !== 'in' && how !== 'no') p.green = [Math.max(0.3, low - 0.04), Math.min(0.92, high + 0.04)]; // nobody has to be good at this
  p.note = { in: 'Click.', soft: 'It gives a little, and comes back up. Harder.', hard: 'The board bends and creaks, and it jumps out again. Not that hard.', no: isLined(p) ? 'It will not go in. The notch is on the other side.' : 'It sits next to the slot.' }[how];
  return how;
}
// How high it stands over its place: well above it, on the edge of the slot, or on its way in.
export const heightOf = (p) => (!isLined(p) ? 0.3 : p.turned ? 0.17 : 0.17 - 0.13 * Math.min(1, p.force / p.green[0]));

export function pressHtml(p, name) {
  return `<b>${name}</b><p role="status" id="pressnote">${p.note}</p>
    <div class="force" id="force" role="meter" aria-label="How hard you press" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i id="forcegreen"></i><b id="forcebar"></b></div>
    <div class="row">${p.kind === 'ram' ? '<button data-act="pressturn" data-key="pressturn">Turn round <kbd>R</kbd></button>' : ''}<button class="main" id="pressbutton" data-key="pressbutton">Hold to press <kbd>Space</kbd></button><button data-act="pressdrop" data-key="pressdrop">Put down <kbd>E</kbd></button></div>`;
}
