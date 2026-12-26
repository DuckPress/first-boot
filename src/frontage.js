// What the street sees of the shop: the sign over the windows, and the six small places in them. Plain data; rules.js decides what may go where.
import { PARTS } from './parts.js';
import { FITTINGS } from './fittings.js';

export const BOARDS = { green: ['Bottle green', '#22483b'], navy: ['Navy', '#22344f'], red: ['Door red', '#7d3326'], black: ['Black', '#1d2023'], cream: ['Cream', '#e6dcc3'], teal: ['Old teal', '#3f6f70'], plum: ['Plum', '#4f2f4c'], mustard: ['Mustard', '#b98a2a'] };
export const INKS = { cream: ['Cream', '#f6ecd2'], gold: ['Gold', '#e6b84a'], white: ['White', '#ffffff'], black: ['Black', '#1a1c1e'], red: ['Red', '#d8432f'], sky: ['Sky blue', '#8fd0ee'], mint: ['Mint', '#9fe3c0'], pink: ['Pink', '#f4a3c4'] };
export const LETTERS = {
  painted: ['Painted', '700 {}px Georgia, "Times New Roman", serif'], plain: ['Plain', '700 {}px "Segoe UI", system-ui, sans-serif'], brush: ['By hand', '700 {}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive'],
  loud: ['Loud', '400 {}px Impact, "Arial Black", sans-serif'], typed: ['Typed', '700 {}px "Courier New", Courier, monospace'],
};
export const SPOTS = 6; export const LONGEST = 20; // letters on the sign
// What may stand in the window. Anything smaller is lost behind the glass, and anything larger has a stand of its own.
export const SHOWABLE = ['gpu', 'cooler', 'case', 'keyboard', 'mouse', 'headset', 'board', 'psu', 'screen'];

export const newFront = () => ({ spots: Array(SPOTS).fill(null), sign: { name: '', board: 'green', ink: 'cream', letters: 'painted', lit: true } });
export const cleanSign = (text) => String(text).replace(/[<>"`&\\]/g, '').replace(/\s+/g, ' ').slice(0, LONGEST);
// Shops from before there was a front, and files somebody has been at, still open. Whatever makes no sense is left out.
export function saneFront(front) {
  const fresh = newFront(); const { sign = {}, spots = [] } = front && typeof front === 'object' ? front : {}; const has = (set, key, other) => (Object.hasOwn(set, key) ? key : other);
  const seen = new Set(); const one = (s) => {
    if (s?.decor) return FITTINGS[s.decor]?.kind === 'decor' && !seen.has(s.decor) && seen.add(s.decor) ? { decor: s.decor } : null;
    return SHOWABLE.includes(PARTS[s?.item?.id]?.type) ? { item: s.item } : null;
  };
  return { spots: fresh.spots.map((_, i) => one(Array.isArray(spots) ? spots[i] : null)), sign: { name: typeof sign?.name === 'string' ? cleanSign(sign.name).trim() : '', board: has(BOARDS, sign?.board, 'green'), ink: has(INKS, sign?.ink, 'cream'), letters: has(LETTERS, sign?.letters, 'painted'), lit: sign?.lit !== false } };
}
