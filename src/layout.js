// Where everything sits in a PC, for each size of case, board and power supply. One unit is 90 mm, seen from the front.
// Every PC keeps the same plan: the board hangs from the top left corner, with the power supply on the floor below it.
import { PARTS, sizeOf } from './parts.js';

const BACK = -2.55; const BOARD_Z = -0.95;
const BIG = [2.65, -2.65, 2.55]; // top, bottom and front of an ATX case
const cache = new Map();
export function layoutOf(pc) {
  const box = PARTS[pc?.parts.case?.id]; const board = PARTS[pc?.parts.board?.id]; const psu = PARTS[pc?.parts.psu?.id];
  return layout(box, board ? sizeOf(board) : box ? sizeOf(box) : 'ATX', !!(psu ? psu.small : box?.small));
}
export function layout(box, board = 'ATX', small = false) {
  const [top, bottom, front] = box?.room || BIG; const depth = box?.depth || 1.16; const key = [top, bottom, front, depth, board, small, !box].join();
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
    board: itx ? { at: [-1.496, 1.016, BOARD_Z], size: [1.89, 1.89, 0.06], screws: [[-0.2, 0.87, 0.07], [0.86, 0.87, 0.07], [-0.86, -0.62, 0.07], [0.86, -0.62, 0.07]] }
      : matx ? { at: [-1.085, 0.604, BOARD_Z], size: [2.71, 2.71, 0.06], screws: [[0.475, 1.286, 0.07], [1.285, 1.286, 0.07], [-1.245, -0.464, 0.07], [1.285, -0.464, 0.07]] }
        : { at: [-1.085, 0.265, BOARD_Z], size: [2.71, 3.39, 0.06], screws: [[0.475, 1.625, 0.07], [1.285, 1.625, 0.07], [-1.245, -0.125, 0.07], [1.285, -0.125, 0.07]] },
    cpu: { at: [...cpu, BOARD_Z + 0.09], size: [0.5, 0.5, 0.1], screws: [] },
    cooler: { at: [...cpu, BOARD_Z + 0.15], size: [1.1, 1.3, 1], mid: [0, 0, 0.5], screws: [[-0.52, -0.5, 0.06], [0.52, 0.5, 0.06]] },
    ram1: { at: [ram[0], 1.01, BOARD_Z + 0.09], size: [0.1, 1.5, 0.46], mid: [0, 0, 0.23], screws: [] },
    ram2: { at: [ram[1], 1.01, BOARD_Z + 0.09], size: [0.1, 1.5, 0.46], mid: [0, 0, 0.23], screws: [] },
    ssd: { at: [itx ? -1.5 : -1.41, itx ? 0.36 : 0.14, BOARD_Z + 0.08], size: [0.92, 0.27, 0.09], screws: [[0.55, 0, 0.04]] },
    gpu: { at: [-2.47, itx ? 0.12 : -0.06, BOARD_Z + 0.13], size: [tiny ? 2.6 : 3, 0.55, 1.45], mid: [tiny ? 1.3 : 1.5, -0.22, 0.72], screws: [[0.05, 0.15, 0.95]] },
    fan1: { at: [front - 0.23, tiny ? 1.1 : 1.62, 0.05], size: [0.28, 1.33, 1.33], screws: [[0, 0.6, 0.73]] },
    fan2: { at: [front - 0.23, 0.2, 0.05], size: [0.28, 1.33, 1.33], screws: [[0, -0.6, 0.73]] },
    fan3: { at: [-1.0, top - 0.21, 0.05], size: [1.33, 0.28, 1.33], screws: [[0.6, 0, 0.73]] },
    sleeves: { at: [psu.at[0] + 1, psu.at[1] + 0.05, 0.5], size: [0.16, 0.5, 0.46], screws: [] },
    hub: { at: tiny ? [front - 0.72, 0.62, -1.02] : [1.35, Math.max(-1.45, bottom + 0.6), -1.02], size: [0.75, 0.42, 0.16], screws: [] },
    strip1: { at: [midX, top - 0.15, depth - 0.19], size: [Math.min(4.5, wide - 0.5), 0.18, 0.18], screws: [] },
    strip2: { at: [front - 0.11, midY - 0.05, depth - 0.19], size: [0.18, Math.min(4.5, high - 0.7), 0.18], screws: [] },
    strip3: { at: [(floor[0] + floor[1]) / 2, bottom + 0.15, depth - 0.19], size: [Math.min(3.4, floor[1] - floor[0]), 0.18, 0.18], screws: [] },
    // On the bench in front of the case, whatever its size. Without one, the headphones have the middle of the mat.
    keyboard: { at: [midX - 0.65, bottom - 0.21, 1.98], size: [3.4, 0.2, 1.1], screws: [] }, mouse: { at: [midX + 2.45, bottom - 0.21, 1.95], size: [0.7, 0.3, 1], screws: [] }, headset: { at: bare ? [midX + 0.3, bottom - 0.21, -0.2] : [midX - 3.75, bottom - 0.21, 1.5], size: [1.3, 1.7, 0.8], mid: [0, 0.85, 0], screws: [] },
    panel: { at: [midX, midY, depth], size: [wide, high, 0.06], screws: [[wide / 2 - 0.13, high / 2 - 0.25, 0.07], [wide / 2 - 0.13, 0.25 - high / 2, 0.07]] },
  };
  const spread = ([x, y, z]) => [BACK + ((x + 2.55) * wide) / 5.1, bottom + ((y + 2.65) * high) / 5.3, z];
  return {
    slots, top, bottom, front, depth, wide, high, midX, midY, itx, tiny, psuRight, psuTop,
    holes: { corner: [-1.75, 2.26], upper: [ports, 1.2], lower: [ports, tiny ? -0.72 : -0.9] },
    plugs: { main: [itx ? -0.63 : 0.2, 1.18], lights: itx ? [-0.62, 0.5] : [0.19, 0.42] }, // the main power plug, and the four start-up lights
    dust: [[-1.0, 1.9, 0.35], [0.95, -0.75, -0.75], [-1.6, -1.5, 0.55], [1.2, 1.4, -0.85], [-0.5, 0.12, 0.35], [1.5, -2.45, 0.35]].map((d) => (front === 2.55 && bottom === -2.65 ? d : spread(d))),
  };
}
