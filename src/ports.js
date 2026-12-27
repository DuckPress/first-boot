// The back of a PC: which sockets it has, where they are, and which of the wires on the bench fits in each. Plain data, so the rules and the 3D view agree.
import { PARTS } from './parts.js';
import { layoutOf } from './layout.js';

const mm = (n) => n / 90; const OUT = -2.6; // just outside the back wall
// What each letter in a row of sockets stands for. Without `fits` it is only there to be looked at.
export const KINDS = {
  u: { fits: 'usb', name: 'a USB socket' }, c: { name: 'a small USB socket' }, k: { name: 'an old round socket' }, v: { name: 'an old blue socket' },
  h: { fits: 'screen', name: 'a screen socket' }, d: { fits: 'screen', name: 'a screen socket' }, l: { fits: 'net', name: 'the network socket' }, a: { name: 'an antenna' },
  j: { name: 'the socket of the power brick' },
  g: { fits: 'sound', name: 'the green socket' }, b: { fits: 'sound', name: 'the blue socket' }, p: { fits: 'sound', name: 'the pink socket' },
};
// The rows on a motherboard, from the top down. A cheap one has little, and old sockets among it.
function rowsOf(board) {
  if (board.rows) return board.rows;
  const rows = board.price < 100 ? ['kv', 'uu', 'h', 'uu', 'l', 'gbp'] : board.price < 200 ? ['kd', 'uu', 'h', 'uu', 'uc', 'l', 'gbp'] : board.price < 300 ? ['uu', 'dh', 'uu', 'uc', 'uu', 'l', 'gbp'] : ['uu', 'dh', 'uu', 'uu', 'cc', 'uu', 'll', 'gbp'];
  const own = board.wifi ? [...rows.slice(0, -1), 'aa', rows.at(-1)] : rows;
  return ['F3', 'A1'].includes(board.socket) ? own.map((r) => r.replace(/[dhv]/g, 'u')) : own; // those processors cannot draw
}
const cardRow = (card) => (card.blind ? '' : card.speed < 90 ? 'dh' : 'dddh');

// Everything on the back of this PC. `id` says where a socket is: io- on the board, gpu- on the graphics card, card1 and card2 on the cards under it.
export function portsOf(pc) {
  const L = layoutOf(pc); const at = L.slots; const part = (slot) => PARTS[pc.parts[slot]?.id]; const list = []; if (!pc.parts.case) return list;
  const add = (id, kind, y, z, more) => list.push({ id, kind, at: [OUT, y, z], ...KINDS[kind], ...more });
  const psu = part('psu');
  if (psu) list.push({ id: 'inlet', kind: 'inlet', fits: 'power', name: psu.brick ? 'the power brick' : 'the power supply', at: psu.brick ? [at.psu.at[0] - at.psu.size[0] / 2, at.psu.at[1], at.psu.at[2]] : L.tray ? [OUT, 2.15, -0.74] : L.slim ? [OUT, 1.9, -0.17] : [OUT, at.psu.at[1] + (0.17 * at.psu.size[1]) / 0.96, at.psu.at[2] - (0.5 * at.psu.size[2]) / 1.67] });
  const board = part('board');
  if (board) { const top = at.board.at[1] + at.board.size[1] / 2; const rows = rowsOf(board); const span = L.mini ? at.board.size[1] * 90 - 26 : 132; const mid = L.mini ? L.midZ : at.board.at[2] + 0.24; rows.forEach((row, i) => [...row].forEach((kind, k) => add(`io-${i}-${k}`, kind, top - mm(13 + (i * span) / (rows.length - 1)), mid + (k - (row.length - 1) / 2) * (row.length > 2 ? 0.16 : 0.23)))); }
  const gpu = part('gpu');
  if (gpu) { const row = [...cardRow(gpu)]; row.forEach((kind, k) => { const s = (k - (row.length - 1) / 2) * 0.31; const [, y, z] = at.gpu.at; const name = `${KINDS[kind].name} on the graphics card`; if (L.slim) add(`gpu-${k}`, kind, y + (L.sandwich ? -0.58 : 0.58) + s, z + (L.sandwich ? 0.02 : -0.02), { name, up: true }); else add(`gpu-${k}`, kind, y + 0.02, -0.24 + s, { name }); }); }
  for (const slot of ['card1', 'card2']) {
    const card = part(slot); if (!card || !at[slot] || L.slim) continue; const [, y, z] = at[slot].at; const on = `on ${card.name}`;
    if (card.gives === 'wifi') add(slot, 'a', y + 0.02, z + 0.42, { fits: 'antenna', name: `the two gold posts ${on}` });
    if (card.gives === 'sound') ['g', 'b', 'p'].forEach((kind, k) => add(k ? `${slot}-${k}` : slot, kind, y + 0.02, z + 0.25 + k * 0.2, { name: `${KINDS[kind].name} ${on}` }));
    if (['net', 'remote'].includes(card.gives)) add(slot === 'card1' ? 'card1-n' : 'card2-n', 'l', y + 0.02, z + 0.3, { name: `the network socket ${on}` });
    if (card.gives === 'remote') add(`${slot}-h`, 'h', y + 0.02, z + 0.66, { fits: undefined, name: `a small screen socket ${on}` });
    if (card.gives === 'usb') (card.pins ? ['c', 'c', 'd'] : ['u', 'u', 'u', 'u']).forEach((kind, k) => add(`${slot}-${k}`, kind, y + 0.02, z + 0.2 + k * 0.21, { ...(kind === 'd' ? { fits: undefined } : {}), name: `${KINDS[kind].name} ${on}` }));
    if (card.gives === 'capture') [0, 1].forEach((k) => add(`${slot}-${k}`, 'h', y + 0.02, z + 0.25 + k * 0.34, { name: `a screen socket ${on}` }));
  }
  return list;
}
export const socketsOf = (pc) => portsOf(pc).filter((s) => s.fits);
