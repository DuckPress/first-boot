// What a neglected PC is full of. `pc.dust` says where something lies, and `pc.grime` what kind of home it comes from; old saves have only plain dust.
// Loose dust goes with one blast of air. Hair and cobwebs hold on, and come out by hand. A film sticks: the first blast loosens it, the second takes it away.
import { PARTS } from './parts.js';

const [LINT, FILM, FUR, WEB] = ['lint', 'film', 'fur', 'web'];
export const KINDS = {
  lint: { do: 'Blow away the dust' }, film: { do: 'Blow the crust loose', then: 'Blow the rest away' }, fur: { do: 'Pull out the hair', byHand: true }, web: { do: 'Pull down the cobweb', byHand: true },
};
// For each home, what lies on the six spots, the colour of its film, and the words in a letter that give it away.
export const HOMES = {
  plain: { mix: [LINT, LINT, LINT, LINT, LINT, LINT] },
  pets: { mix: [FUR, LINT, FUR, LINT, LINT, FUR], says: /\b(cats?|dogs?|hair)\b/i },
  flour: { mix: [LINT, FILM, LINT, FILM, LINT, FILM], film: 0xe9e2d2, says: /\b(flour|chalk|plaster)\b/i },
  sawdust: { mix: [LINT, FILM, LINT, FILM, LINT, FILM], film: 0xc79a5e, says: /\b(sawdust|sand)\b/i },
  smoke: { mix: [LINT, FILM, LINT, FILM, LINT, LINT], film: 0x6d5a42, says: /\b(smok\w*|chimney|frying)\b/i },
  attic: { mix: [LINT, WEB, LINT, WEB, LINT, WEB], says: /\b(attic|cellar|shed|garage|under a bed)\b/i },
};
const home = (pc) => (Object.hasOwn(HOMES, pc.grime) ? HOMES[pc.grime] : HOMES.plain);
// Which home a PC comes from: what its letter says, or else its number, so that nobody has to roll for it.
export const homeFrom = (text, id) => Object.keys(HOMES).find((h) => HOMES[h].says?.test(text)) || ['plain', 'pets', 'plain', 'smoke', 'attic'][id % 5];
export const kindAt = (pc, i) => home(pc).mix[i] || LINT;
export const filmOf = (pc) => home(pc).film || 0x8d8474;
export const byHand = (pc, i) => !!KINDS[kindAt(pc, i)].byHand;
export const isThin = (pc, i) => Array.isArray(pc.thin) && pc.thin.includes(i);
export const doWhat = (pc, i) => (pc.frontOff && !byHand(pc, i) ? 'Blow it all out through the front' : KINDS[kindAt(pc, i)][isThin(pc, i) ? 'then' : 'do']);

// On some cases the front comes off. Then the air goes right through, and one blast takes everything that is not held.
export const opens = (pc) => !!PARTS[pc.parts.case?.id]?.opens;
// A plug that is only halfway in. The PC runs, until a blast of air finds it.
export const slackOf = (pc) => (['gpu', 'cpu'].includes(pc.slack) && pc.cables[pc.slack] ? pc.slack : '');

// Works on one spot. `strong` is the blower, which clears the whole case in one go. Says whether a plug was blown out.
export function clean(pc, i, strong = false) {
  if (byHand(pc, i) && !strong) { pc.dust[i] = false; tidyUp(pc); return false; }
  if (strong) pc.dust.fill(false);
  else if (pc.frontOff) pc.dust.forEach((d, k) => { if (d && !byHand(pc, k)) pc.dust[k] = false; });
  else if (kindAt(pc, i) === FILM && !isThin(pc, i)) pc.thin = [...(pc.thin || []), i];
  else pc.dust[i] = false;
  tidyUp(pc); const slack = slackOf(pc); if (!slack) return false;
  delete pc.cables[slack]; delete pc.slack; Object.assign(pc, { on: false, verified: false, score: 0 }); return true;
}
function tidyUp(pc) { if (pc.thin) { pc.thin = [pc.thin].flat().filter((i) => pc.dust[i]); if (!pc.thin.length) delete pc.thin; } }
