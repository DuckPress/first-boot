// Where everything sits in a PC, for each size of case, board and power supply. One unit is 90 mm, seen from the front.
// Every PC keeps the same plan: the board hangs from the top left corner, with the power supply on the floor below it.
import { PARTS, SPARE, sizeOf } from './parts.js';

const BACK = -2.55; const BOARD_Z = -0.95;
const BIG = [2.65, -2.65, 2.55]; // top, bottom and front of an ATX case
const RAD_LENGTH = { 240: 3.08, 280: 3.5, 360: 4.41 }; export const radLength = (rad) => RAD_LENGTH[rad];
// Where a radiator's middle sits, and how it is turned. In front it hangs low enough to leave room for another one at the top.
export function radiatorPlace(rad, at, L) {
  if (at === 'top') return { x: rad === 360 ? 0 : -0.35, y: L.top - 0.23, z: 0.06, turn: 0 };
  return { x: L.front - 0.21, y: at === 'low' ? (rad === 360 ? -0.05 : -0.85) : L.top - 0.75 - RAD_LENGTH[rad] / 2, z: 0.06, turn: -Math.PI / 2 };
}
// The two ports at the end of the radiator, in case coordinates.
export function radiatorPorts(rad, at, L) {
  const p = radiatorPlace(rad, at, L); const end = RAD_LENGTH[rad] / 2 - 0.14;
  return [0.28, -0.28].map((z) => (p.turn ? [p.x - 0.18, p.y - end, z + 0.06] : [p.x + end, p.y - 0.18, z + 0.06]));
}
const cache = new Map();
export function layoutOf(pc) {
  const box = PARTS[pc?.parts.case?.id]; const board = PARTS[pc?.parts.board?.id]; const psu = PARTS[pc?.parts.psu?.id];
  return layout(box, board ? sizeOf(board) : box ? sizeOf(box) : 'ATX', !!(psu ? psu.small : box?.small));
}
// Places that every layout has: on the mat, beside the PC, and in the drawers and stalls of the boxes that have them.
function roomy(L, box) {
  const floor = L.bottom - 0.21; const { midX, midZ = 0 } = L; const put = (x, z, w, h, d) => ({ at: [x, floor, z], size: [w, h, d], mid: [0, h / 2, 0], screws: [] }); const { psu } = L.slots; const half = (y) => ({ at: [psu.at[0], psu.at[1] + y, psu.at[2]], size: [1.62, 0.41, 1.46], screws: [] });
  Object.assign(L.slots, {
    monitor: put(midX - 0.3, -1.35, 2.4, 2.6, 0.5), arm: put(midX - 0.3, -1.45, 0.5, 1.5, 0.7), mic: put(midX - 2.75, 0.1, 0.8, 1.4, 1.2), amp: put(midX - 2.85, 1.75, 1.5, 0.45, 1), speakers: put(midX + 2.75, -0.95, 1.8, 1.05, 0.75), camera: put(midX + 1.55, 0.35, 0.65, 1.2, 0.6), gadget: put(midX + 2.9, 0.7, 1.4, 0.8, 1),
    beside: put(L.front + 0.95, midZ, 1.1, 1.4, 2.3), half1: half(0.22), half2: half(-0.22),
    ...Object.fromEntries([0, 1, 2, 3].flatMap((i) => [[`bay${i + 1}`, { at: [L.front - 0.98, L.bottom + 0.27 + (box?.size === 'ITX' ? 0.78 : 0.36) * (3 - i) + (box?.size === 'ITX' ? 0.18 : 0), 0.0], size: [1.63, 0.32, 1.13], screws: [] }], [`hen${i + 1}`, { at: [midX - 0.55 + i * 0.37, L.bottom + 0.42, midZ + 0.02], size: [0.1, 0.62, 0.8], screws: [] }]])),
  });
  return L;
}
export const layout = (box, board, small) => { const L = plan(box, board, small); return L.slots.beside ? L : roomy(L, box); };
function plan(box, board = 'ATX', small = false) {
  if (box?.mini) { if (!cache.has(box.mini)) cache.set(box.mini, { key: box.mini, ...mini(box.mini === 'cube') }); return cache.get(box.mini); }
  if (box?.shape) { if (!cache.has(box.shape)) cache.set(box.shape, { key: box.shape, ...(box.shape === 'tray' ? tray() : slim(box.shape === 'sandwich')) }); return cache.get(box.shape); }
  const [top, bottom, front] = box?.room || BIG; const depth = box?.depth || 1.16; const key = [top, bottom, front, depth, board, small, !box, box?.bays].join();
  if (!cache.has(key)) cache.set(key, { key, ...work(top, bottom, front, depth, board === 'ITX', board === 'mATX', small, (box ? sizeOf(box) : 'ATX') === 'ITX', !box) });
  return cache.get(key);
}
function work(top, bottom, front, depth, itx, matx, small, tiny, bare) {
  const wide = front - BACK; const high = top - bottom; const midX = (front + BACK) / 2; const midY = (top + bottom) / 2;
  const cpu = itx ? [-1.57, 1.03] : [-1.03, 1]; const ram = itx ? [-0.95, -0.82] : [-0.29, -0.07]; const ports = itx ? -0.25 : 0.62; // the x of the cable holes, just past the board
  const psu = small ? { at: [-1.93, bottom + 0.43, 0], size: [1.11, 0.71, 1.39], screws: [[-0.45, 0.25, 0.72], [0.45, -0.25, 0.72]] } : { at: [-1.6, bottom + 0.55, 0], size: [1.78, 0.96, 1.67], screws: [[-0.8, 0.39, 0.86], [0.8, -0.39, 0.86]] };
  const psuRight = psu.at[0] + psu.size[0] / 2; const psuTop = psu.at[1] + psu.size[1] / 2;
  const floor = [Math.max(psuRight + 0.06, -0.9), front - 0.15]; // the floor beside the power supply
  const slots = {
    psu,
    board: itx ? { at: [-1.496, 1.016, BOARD_Z], size: [1.89, 1.89, 0.06], screws: [[-0.578, 0.878, 0.07], [0.888, 0.878, 0.07], [-0.834, -0.877, 0.07], [0.888, -0.877, 0.07]] }
      : matx ? { at: [-1.085, 0.604, BOARD_Z], size: [2.71, 2.71, 0.06], screws: [[0.475, 1.286, 0.07], [1.285, 1.286, 0.07], [-1.245, -0.464, 0.07], [1.285, -0.464, 0.07]] }
        : { at: [-1.085, 0.265, BOARD_Z], size: [2.71, 3.39, 0.06], screws: [[0.475, 1.625, 0.07], [1.285, 1.625, 0.07], [-1.245, -0.125, 0.07], [1.285, -0.125, 0.07]] },
    cpu: { at: [...cpu, BOARD_Z + 0.09], size: [0.5, 0.5, 0.1], screws: [] },
    cooler: { at: [...cpu, BOARD_Z + 0.15], size: [1.1, 1.3, 1], mid: [0, 0, 0.5], screws: [[-0.52, -0.5, 0.06], [0.52, 0.5, 0.06]] },
    ram1: { at: [ram[0], 1.01, BOARD_Z + 0.09], size: [0.1, 1.5, 0.46], mid: [0, 0, 0.23], screws: [] },
    ram2: { at: [ram[1], 1.01, BOARD_Z + 0.09], size: [0.1, 1.5, 0.46], mid: [0, 0, 0.23], screws: [] },
    ssd: { at: [itx ? -1.5 : -1.41, itx ? 0.36 : 0.14, BOARD_Z + 0.08], size: [0.92, 0.27, 0.09], screws: [[0.445, 0, 0.04]] },
    gpu: { at: [-2.47, itx ? 0.12 : -0.06, BOARD_Z + 0.13], size: [tiny ? 2.6 : 3, 0.55, 1.45], mid: [tiny ? 1.3 : 1.5, -0.22, 0.72], screws: [[0.05, 0.15, 0.95]] },
    ...Object.fromEntries(['card1', 'card2'].map((s, i) => [s, { at: [-2.47, -0.06 - ((SPARE[matx ? 'mATX' : 'ATX'][i] ?? 0) / 90), BOARD_Z + 0.13], size: [1.35, 0.2, 1.05], mid: [0.68, -0.08, 0.52], screws: [[0.05, 0.1, 0.95]] }])),
    hdd: { at: [0.75, bottom + 0.2, -0.45], size: [1.63, 0.32, 1.13], screws: [[-0.62, 0, 0.6], [0.62, 0, 0.6]] },
    // A water loop from separate parts stands on the floor of a full-size case, next to the power supply.
    rad1: { at: [-0.35, top - 0.23, 0.06], size: [3.08, 0.6, 1.33], screws: [] }, rad2: { at: [front - 0.21, 0, 0.06], size: [0.6, 3.08, 1.33], screws: [] },
    pump: { at: [0.05, bottom + 0.3, 0.15], size: [0.8, 0.55, 0.8], screws: [[-0.3, 0.17, 0.42], [0.32, 0.17, 0.42]] }, tank: { at: [1.05, bottom + 0.93, 0.15], size: [0.88, 1.7, 0.88], screws: [[-0.32, -0.75, 0.45]] },
    fits: { at: [1.05, bottom + 0.93, 0.15], size: [0.5, 1.5, 0.5], mid: [0.1, -0.14, 0.5], screws: [[0, 0.49, 0.42], [0.2, -0.75, 0.52]] }, tube: { at: [0.95, 0.45, 0.35], size: [0.9, 0.9, 0.3], screws: [] },
    screen: { at: tiny ? [0.4, 1.3, -1.03] : [Math.min(1.35, front - 0.7), 0.95, -1.03], size: [0.9, 0.67, 0.08], screws: [] },
    fan1: { at: [front - 0.23, tiny ? 1.1 : 1.62, 0.05], size: [0.28, 1.33, 1.33], screws: [[0, 0.6, 0.73]] },
    fan2: { at: [front - 0.23, 0.2, 0.05], size: [0.28, 1.33, 1.33], screws: [[0, -0.6, 0.73]] },
    fan3: { at: [-1.0, top - 0.21, 0.05], size: [1.33, 0.28, 1.33], screws: [[0.6, 0, 0.73]] },
    sleeves: { at: [psu.at[0] + 1, psu.at[1] + 0.05, 0.5], size: [0.16, 0.5, 0.46], screws: [] },
    hub: { at: tiny ? [front - 0.72, 0.62, -1.02] : [1.35, Math.max(-1.45, bottom + 0.6), -1.02], size: [0.75, 0.42, 0.16], screws: [] },
    strip1: { at: [midX, top - 0.15, depth - 0.19], size: [Math.min(4.5, wide - 0.5), 0.18, 0.18], screws: [] },
    strip2: { at: [front - 0.11, midY - 0.05, depth - 0.19], size: [0.18, Math.min(4.5, high - 0.7), 0.18], screws: [] },
    strip3: { at: [(floor[0] + floor[1]) / 2, bottom + 0.15, depth - 0.19], size: [Math.min(3.4, floor[1] - floor[0]), 0.18, 0.18], screws: [] },
    // On the bench in front of the case, whatever its size. Without one, the headphones have the middle of the mat.
    keyboard: { at: [midX - 0.65, bottom - 0.21, 1.98], size: [3.4, 0.2, 1.1], screws: [] }, mouse: { at: [midX + 2.45, bottom - 0.21, 1.95], size: [0.7, 0.3, 1], screws: [] }, headset: { at: bare ? [midX + 0.3, bottom - 0.21, -0.2] : [midX - 3.75, bottom - 0.21, 0.85], size: [1.75, 2.45, 1], mid: [0, 1.22, 0], screws: [] },
    panel: { at: [midX, midY, depth], size: [wide, high, 0.06], screws: [[wide / 2 - 0.13, high / 2 - 0.25, 0.07], [wide / 2 - 0.13, 0.25 - high / 2, 0.07]] },
  };
  const spread = ([x, y, z]) => [BACK + ((x + 2.55) * wide) / 5.1, bottom + ((y + 2.65) * high) / 5.3, z];
  return {
    slots, top, bottom, front, depth, wide, high, midX, midY, midZ: 0, back: 0, itx, tiny, psuRight, psuTop,
    holes: { corner: [-1.75, 2.26], upper: [ports, 1.2], lower: [ports, tiny ? -0.72 : -0.9] },
    plugs: { main: [itx ? -0.63 : 0.2, 1.18], lights: itx ? [-0.62, 0.5] : [0.19, 0.42] }, // the main power plug, and the four start-up lights
    dust: [[-1.0, 1.9, 0.35], [0.95, -0.75, -0.75], [-1.6, -1.5, 0.55], [1.2, 1.4, -0.85], [-0.5, 0.12, 0.35], [1.5, -2.45, 0.35]].map((d) => (front === 2.55 && bottom === -2.65 ? d : spread(d))),
  };
}
// A flat server case, stood on edge to be worked on: a small board, and the thinnest kind of power supply beside it. No card, no fans.
function tray() {
  const L = slim(false); const top = 2.35; const bottom = -0.15; const front = 1.95; const depth = -0.42; const midZ = (depth - 1.12) / 2; const base = work(top, bottom, front, depth, true, false, true, true, false); const { midX, midY, wide, high } = base;
  const desk = Object.fromEntries(['keyboard', 'mouse', 'headset'].map((s) => [s, { ...base.slots[s], at: base.slots[s].at.map((v, i) => (i === 2 ? v + midZ : v)) }]));
  return { ...L, ...base, midZ, back: 0, slim: true, tray: true, sandwich: false, psuRight: 1.9, psuTop: 1.66, holes: L.holes, loose: [0.35, 2.12, -0.62], tie: [0.5, 0.2, -0.75], riser: L.riser,
    slots: { ...base.slots, ...desk, psu: { at: [1.06, 1.2, -0.86], size: [1.67, 0.91, 0.45], rot: [-Math.PI / 2, 0, 0], screws: [[-0.72, 0.36, 0.25], [0.72, -0.36, 0.25]] }, cooler: { ...base.slots.cooler, size: [1.1, 1.1, 0.34], mid: [0, 0, 0.17] }, sleeves: { ...L.slots.sleeves, at: [0.05, 0.3, -0.8] }, panel: { ...base.slots.panel, at: [midX, midY, depth], size: [wide, high, 0.06], screws: [[wide / 2 - 0.13, high / 2 - 0.25, 0.07], [wide / 2 - 0.13, 0.25 - high / 2, 0.07]] } },
    dust: [[-1, 2.02, -0.6], [1.6, 0.3, -0.62], [-2.2, 0.1, -0.62], [0.6, 2.1, -0.6], [-0.35, 0.95, -0.62], [0.7, 0.25, -0.62]] };
}
// The two sizes of mini PC, 155 and 117 mm square. They stand on edge to be worked on. The brick lies on the table to the left of them.
function mini(cube) {
  const top = 2.35; const side = cube ? 1.72 : 1.3; const bottom = top - side; const front = BACK + side; const depth = cube ? -0.24 : -0.53; const midZ = (depth - 1.12) / 2;
  const base = work(top, bottom, front, depth, true, false, true, true, false); const { midX, midY } = base; const [w, h] = cube ? [140, 147] : [105, 105]; const [left, high] = cube ? [-2.51, 2.31] : [-2.5, 2.285];
  const on = (x, y, z) => [left + x / 90, high - y / 90, BOARD_Z + z]; const [bw, bh] = [w / 180 - 0.07, h / 180 - 0.07]; // from the corner of the board, in millimetres
  const desk = Object.fromEntries(['keyboard', 'mouse', 'headset'].map((s) => [s, { ...base.slots[s], at: base.slots[s].at.map((v, i) => (i === 2 ? v + midZ : v)) }]));
  const stick = (x, y) => ({ at: on(x, y, 0.04), size: cube ? [0.1, 0.78, 0.34] : [0.78, 0.1, 0.34], mid: [0, 0, 0.17], ...(cube ? {} : { rot: [0, 0, Math.PI / 2] }), screws: [] });
  return {
    ...base, mini: true, midZ,
    slots: {
      ...base.slots, ...desk, psu: { at: [midX - 2.05, bottom - 0.04, midZ + 0.5], size: [1.4, 0.36, 0.56], screws: [] },
      board: { at: [left + w / 180, high - h / 180, BOARD_Z], size: [w / 90, h / 90, 0.06], screws: [[-bw, bh, 0.07], [bw, bh, 0.07], [-bw, -bh, 0.07], [bw, -bh, 0.07]] },
      cpu: { ...base.slots.cpu, at: on(...(cube ? [64, 54] : [60, 30]), 0.09) },
      cooler: { ...base.slots.cooler, at: on(...(cube ? [64, 54] : [60, 30]), 0.15), ...(cube ? { size: [1.1, 1.1, 0.5], mid: [0, 0, 0.25] } : { size: [0.96, 0.58, 0.28], mid: [0, 0, 0.14], screws: [[-0.42, -0.23, 0.06], [0.42, 0.23, 0.06]] }) },
      ram1: cube ? stick(120, 54) : stick(58, 66), ram2: cube ? stick(131, 54) : stick(58, 76), ssd: { ...base.slots.ssd, at: on(...(cube ? [62, 128] : [60, 92]), 0.08) },
      panel: { ...base.slots.panel, at: [midX, midY, depth] },
    },
    plugs: { main: [0, 0], lights: on(...(cube ? [118, 106] : [101, 56]), 0).slice(0, 2), step: 0.1 },
    header: on(...(cube ? [104, 116] : [20, 62]), 0.12), // where the cooler is plugged in
    dust: [-0.27, 0.27].flatMap((x) => [0.31, 0, -0.31].map((y) => [midX + x * side, midY + y * side, depth - 0.16])),
  };
}
// The two slim cases share their upper half: a small board, and a small power supply next to it, turned on its side.
// `rot` turns a part from the way it is drawn. The card lies flat under the board, facing you, or behind the wall, facing away.
function slim(sandwich) {
  const top = 2.35; const bottom = sandwich ? -0.15 : -1.95; const front = 1.5; const depth = 0.12; const back = sandwich ? 0.95 : 0; // how far it goes on behind the wall
  const base = work(top, bottom, front, depth, true, false, true, true, false); const { midX, midY, wide, high } = base; const midZ = (depth - 1.12 - back) / 2;
  const psu = { at: [0.76, 1.2, -0.62], size: [1.11, 1.39, 0.71], rot: [-Math.PI / 2, 0, 0], screws: [[-0.45, 0.6, 0.38], [0.45, -0.6, 0.38]] };
  const gpu = sandwich ? { at: [-2.47, 2, -1.2], size: [3.4, 1.45, 0.6], mid: [1.7, -0.75, -0.4], rot: [Math.PI / 2, 0, 0], screws: [[0.05, 0.15, -0.4]] } : { at: [-2.47, -1.66, -1], size: [3.4, 1.45, 0.5], mid: [1.7, 0.75, 0.3], rot: [-Math.PI / 2, 0, 0], screws: [[0.05, -0.13, 0.3]] };
  const desk = Object.fromEntries(['keyboard', 'mouse', 'headset'].map((s) => [s, { ...base.slots[s], at: base.slots[s].at.map((v, i) => (i === 2 ? v + midZ : v)) }])); // the mat stays where it is
  return {
    ...base, midZ, back, slim: true, sandwich, psuRight: 1.32, psuTop: 1.9,
    slots: { ...base.slots, ...desk, psu, gpu, sleeves: { ...base.slots.sleeves, at: [0.08, 0.95, -0.45] }, hub: { ...base.slots.hub, at: [0.76, 0.26, -1.02] }, strip3: { ...base.slots.strip3, at: [midX, bottom + 0.15, depth - 0.19], size: [3.4, 0.18, 0.18] }, panel: { ...base.slots.panel, at: [midX, midY, depth], size: [wide, high, 0.06] } },
    holes: { corner: [-1.75, 2.14], upper: [-0.25, 1.5], lower: [-0.25, 0.5] }, loose: [0.35, 2.12, -0.1], tie: [1.2, bottom + 0.3, -0.1],
    riser: sandwich ? [-1.47, 2.12, -1.45] : [-1.47, 0.08, -0.42], // where its end hangs when it has come loose
    dust: [[-1, 2.02, -0.25], [1.35, 0.4, -0.5], [-2.2, 0.45, -0.4], [0.5, 2.1, -0.3], [-0.35, 0.95, -0.5], [1.2, bottom + 0.62, -0.2]],
  };
}
