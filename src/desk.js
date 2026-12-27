// What stands on a desk besides a keyboard, and what stands between the wall and a PC. Plain rules, no page and no 3D.
// Each of these has a wire, and some have one thing to set: a button, a slider, a spring. `turn` on the item is where that stands.
import { PARTS } from './parts.js';

export const GEAR_SLOTS = ['monitor', 'arm', 'mic', 'amp', 'speakers', 'camera', 'gadget'];
const of = (pc, slot) => PARTS[pc.parts[slot]?.id];
const HOLDS = [5, 9, 20]; // the most an arm carries, in kg, with its spring loose, half tight and tight

export const knobOf = (pc, slot) => of(pc, slot)?.knob;
export const turnOf = (pc, slot) => { const n = pc.parts[slot]?.turn; const knob = knobOf(pc, slot); return knob?.of[n] ? n : knob?.start || 0; };
// Where it has to stand. A spring depends on what hangs from it.
export const rightTurn = (pc, slot) => (slot === 'arm' ? Math.max(0, HOLDS.findIndex((kg) => (of(pc, 'monitor')?.kg || 0) <= kg)) : knobOf(pc, slot)?.right || 0);
export const setRight = (pc, slot) => !knobOf(pc, slot) || turnOf(pc, slot) === rightTurn(pc, slot);
export function turnKnob(pc, slot) { pc.parts[slot].turn = (turnOf(pc, slot) + 1) % knobOf(pc, slot).of.length; }

// What each thing does when somebody tries it. Like everywhere, the words say what can be seen or heard, and not why.
export function tryOut(pc) {
  const fine = (slot) => pc.parts[slot] && !pc.parts[slot].broken && (of(pc, slot).loose || pc.cables[slot]) && setRight(pc, slot);
  return GEAR_SLOTS.filter((s) => pc.parts[s]).map((slot) => {
    const p = of(pc, slot); const no = (say) => ({ slot, name: p.name, ok: false, say });
    if (slot === 'arm') {
      if (!pc.parts.monitor) return no('It holds its hand out, and nobody has given it anything.');
      const by = turnOf(pc, slot) - rightTurn(pc, slot); return by ? no(by < 0 ? 'The screen bows, slowly, until it touches the desk.' : 'The screen floats up until it is looking at the ceiling.') : { slot, name: p.name, ok: true, say: 'The screen stays where you leave it.' };
    }
    if (!p.loose && !pc.cables[slot]) return no('Nothing happens. It might as well be a paperweight.');
    if (pc.parts[slot].broken) return no('Nothing happens, whatever you press.');
    if (!setRight(pc, slot)) return no(p.knob.wrong);
    if (p.faint && !fine('amp')) return no('You talk, and it whispers. You shout, and it whispers.');
    return { slot, name: p.name, ok: true, say: p.does };
  });
}
export const allWell = (pc) => { const rows = tryOut(pc); return rows.length > 0 && rows.every((r) => r.ok); };

// ---------- Between the wall and the PC ----------
// `battery` carries a PC through a power cut, and `surge` takes the hit when lightning strikes. Both wear out: `spent`.
export const backedUp = (pc) => { const p = pc.parts.beside; return !!p && !!PARTS[p.id].battery && !p.spent && !p.broken && setRight(pc, 'beside'); };
export const shielded = (pc) => { const p = pc.parts.beside; return !!p && !!PARTS[p.id].surge && !p.spent && !p.broken; };
// Somebody pulls the plug out of the wall on purpose. Says what happens next.
export function pullMains(pc) {
  const box = of(pc, 'beside')?.battery; pc.steady = backedUp(pc);
  if (pc.steady) return 'The lamp goes out, the box beeps, and the PC does not notice.';
  Object.assign(pc, { on: false, verified: false });
  return !box ? 'Everything goes dark at once.' : pc.parts.beside.spent ? 'The box gives one tired beep, and everything goes dark.' : 'The box beeps, quite pleased with itself. The PC goes dark.';
}
