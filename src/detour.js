// Leads a cable round whatever is in its way. Works on plain numbers: a point is [x, y, z], and a box is { min, max }.
const AXES = [0, 1, 2];
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
const within = (p, { min, max }) => AXES.every((i) => p[i] > min[i] + 1e-6 && p[i] < max[i] - 1e-6);
const moved = (p, axis, to) => p.map((v, i) => (i === axis ? to : v));

// The same line, cut into pieces of one length.
function even(line, step) {
  const out = [line[0]]; let left = step;
  for (let i = 1; i < line.length; i++) {
    let a = line[i - 1]; const b = line[i];
    for (let d = dist(a, b); d >= left; d = dist(a, b)) { const k = left / d; a = a.map((v, n) => v + (b[n] - v) * k); out.push(a); left = step; }
    left -= dist(a, b);
  }
  if (dist(out.at(-1), line.at(-1)) > step / 3) out.push(line.at(-1)); else out[out.length - 1] = line.at(-1);
  return out;
}

// `line` is the way the cable would like to go, `boxes` what it may not go through, and `room` the box it may not leave.
// The first and the last point stay where they are, even when a plug sits deep inside something.
export function detour(line, boxes, room, gap = 0.09) {
  const fat = boxes.map(({ min, max }) => ({ min: min.map((v) => v - gap), max: max.map((v) => v + gap) }));
  const faces = (box) => AXES.flatMap((axis) => [[axis, box.min[axis], -1], [axis, box.max[axis], 1]]);
  const trouble = (p) => fat.filter((b) => within(p, b)).length + (within(p, room) ? 0 : 3);
  // A plug inside a box is reached from its nearest free side.
  const way = (end) => {
    let p = end;
    for (let n = 0; n < 4; n++) { const box = fat.find((b) => within(p, b)); if (!box) break; const from = p; p = faces(box).map(([axis, to]) => moved(from, axis, to)).sort((a, b) => trouble(a) - trouble(b) || dist(a, from) - dist(b, from))[0]; }
    return p;
  };
  const start = way(line[0]); const goal = way(line.at(-1));
  let path = even([start, ...line.slice(1, -1).map((p) => p.map((v, i) => Math.min(room.max[i], Math.max(room.min[i], v)))), goal], 0.1);
  for (let round = 0; round < 14; round++) {
    let clear = true;
    for (const box of fat) {
      const a = path.findIndex((p) => within(p, box)); if (a < 1) continue;
      let b = a; for (let i = a; i < path.length - 1; i++) if (within(path[i], box)) b = i; // all of it at once, also when it leaves and comes back
      const before = path[a - 1]; const after = path[b + 1]; if (!after) continue;
      // Past one side of the box. That does not work for the side opposite to where the cable came in or goes out.
      const ways = faces(box).filter(([axis, to, out]) => [before, after].every((p) => (out > 0 ? p[axis] > box.min[axis] : p[axis] < box.max[axis]) || AXES.some((i) => i !== axis && (p[i] <= box.min[i] || p[i] >= box.max[i]))))
        .map(([axis, to]) => { const via = [before, ...path.slice(a, b + 1), after].map((p) => moved(p, axis, to)); return { via, cost: via.reduce((sum, p, i) => sum + dist(p, path[a - 1 + i]) + trouble(p) * 4, 0) }; });
      if (!ways.length) continue;
      const best = ways.sort((x, y) => x.cost - y.cost)[0];
      path = even([...path.slice(0, a), ...best.via, ...path.slice(b + 1)], 0.1); clear = false;
    }
    if (clear) break;
  }
  // Pulls it into gentle curves, but never back into something.
  for (let n = 0; n < 24; n++) path = path.map((p, i) => { if (!i || i === path.length - 1) return p; const mid = p.map((v, k) => (path[i - 1][k] + path[i + 1][k]) / 2 * 0.6 + v * 0.4); return trouble(mid) > trouble(p) ? p : mid; });
  const some = path.filter((_, i) => i % 2 === 0 || i === path.length - 1);
  return [...(dist(line[0], start) > 0.01 ? [line[0]] : []), ...some, ...(dist(line.at(-1), goal) > 0.01 ? [line.at(-1)] : [])];
}
