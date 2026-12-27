// Where the card of the guide goes: wherever it hides the least. Plain numbers in and out, so a test can ask.
const over = (a, b) => Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x)) * Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
export const costOf = (spot, things) => things.reduce((sum, t) => sum + over(spot, t) * t.weight, 0);
const EDGE = 12; const STEPS = 10;
export const MOST = 560; export const LEAST = 250;

// `sizes` are the shapes the card can take, the nicest first. `things` are what lies on the screen, and `weight` how much each of them matters.
// The card stays where it was, `last`, unless another place is clearly better, or it would hop about with every click.
export function bestSpot(area, sizes, things, last = null) {
  let best = null;
  for (const [nth, { w, h }] of sizes.entries()) {
    const right = Math.max(EDGE, area.w - w - EDGE); const low = Math.max(EDGE, area.h - h - EDGE);
    for (let i = 0; i <= STEPS; i++) for (let k = 0; k <= STEPS; k++) {
      const spot = { x: EDGE + ((right - EDGE) * i) / STEPS, y: EDGE + ((low - EDGE) * k) / STEPS, w, h };
      const far = Math.abs(i / STEPS - 0.5) * 2 + k / STEPS; // with nothing in the way it hangs at the top, in the middle
      const cost = costOf(spot, things) + far * 900 + nth * 1500; if (!best || cost < best.cost) best = { ...spot, cost };
    }
  }
  if (last) { const size = sizes.find((s) => s.w === last.w); const same = size && { ...hold(area, { x: last.x, y: last.y }, size), w: size.w, h: size.h }; if (same && same.x === last.x && same.y === last.y && costOf(same, things) <= best.cost * 1.25 + 2500) return { ...same, cost: best.cost }; }
  return best;
}
// Nobody can drag it off the screen.
export const hold = (area, { x, y }, { w, h }) => ({ x: Math.max(0, Math.min(x, area.w - w)), y: Math.max(0, Math.min(y, area.h - h)) });
