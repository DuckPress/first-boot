// Keyboards: what they are made of, where every key sits, and what all of it does to the sound. Plain data and functions.
// `pitch` pushes the sound deeper or brighter, `loud` softer or louder. `ping`, `hollow` and the rest are flaws you can hear.
export const SIZES = {
  full: { name: 'Full size', text: 'Everything, and a number pad.', price: 1.25 }, tkl: { name: 'No number pad', text: 'All the usual keys, and room for a mouse.', price: 1.1 },
  k75: { name: '75%', text: 'The same keys, pushed together.', price: 1 }, k65: { name: '65%', text: 'No top row, but the arrows stay.', price: 0.95 }, k60: { name: '60%', text: 'Letters and numbers. The arrows are a rumour.', price: 0.9 },
  k40: { name: '40%', text: 'Even the numbers had to go. Brave.', price: 0.85 }, g40: { name: '40% grid', text: 'Straight rows and straight columns, like a muffin tin.', price: 0.9 }, split: { name: 'Split and angled', text: 'Two halves, turned to meet your hands.', price: 1.15 },
  k96: { name: '96%', text: 'The number pad stays, and the gaps go.', price: 1.2 }, alice: { name: 'Swallow tail', text: 'One body, two wings, and a B for either hand.', price: 1.2 }, halves: { name: 'Two halves', text: 'One for each hand, wherever the hand would like it.', price: 1.3 },
  wells: { name: 'Two bowls', text: 'The keys come up to meet your fingers.', price: 1.6, shop: true }, till: { name: 'Shop till', text: 'A key for every price, and one for tea.', price: 1.5, shop: true }, k3: { name: 'Three keys and a knob', text: 'Yes, no, and maybe. The knob is for volume.', price: 0.5, few: true },
};
export const CASES = {
  plastic: { name: 'Plastic', text: 'Light and cheap, with a lot of air in it.', price: 25, pitch: 4, hollow: 30 }, acrylic: { name: 'Clear acrylic', text: 'You can see right in.', price: 60, pitch: 6, hollow: 18 },
  wood: { name: 'Walnut', text: 'Warm to the hand and to the ear.', price: 85, pitch: -8, hollow: 10 }, aluminium: { name: 'Aluminium', text: 'Heavy enough to stop a door. Metal likes to sing.', price: 95, ping: 18, hollow: 12 },
  concrete: { name: 'Concrete', text: 'It does not ring, it does not hum, and it does not move.', price: 140, pitch: -12, loud: -5 }, cloth: { name: 'Folding cloth', text: 'For a coat pocket.', price: 20, pitch: -4, loud: -8, hollow: 4, shop: true }, bowls: { name: 'Two bowls', text: 'Moulded round a pair of hands.', price: 150, pitch: -6, loud: -2, hollow: 6, shop: true },
};
// Two boards that take only their own switches: one as flat as a laptop, and one that feels where a magnet is. `family` says which go together.
Object.assign(CASES, {
  pancake: { name: 'Pancake', text: 'As flat as a laptop. It takes flat switches and no others.', price: 60, pitch: 6, hollow: 4, family: 'flat' }, lodestone: { name: 'Lodestone', text: 'It feels how deep each key is. It takes magnetic switches and no others.', price: 95, pitch: -4, ping: 6, family: 'magnet' },
  sealed: { name: 'Sealed', text: 'Goes in the sink.', price: 70, pitch: -6, loud: -6, shop: true },
});
// How far a magnetic key has to go before it counts.
export const DEPTHS = { 1: { name: 'A breath', text: 'A tenth of a millimetre.' }, 2: { name: 'A touch', text: 'One millimetre.' }, 3: { name: 'Half way', text: 'Two millimetres.' }, 4: { name: 'All the way', text: 'Until it hits the floor.' } };
export const familyOf = (kb) => CASES[kb.case].family || '';
export const goesIn = (kb, sw) => (SWITCHES[sw].family || '') === familyOf(kb);
export const typesAlone = (kb) => familyOf(kb) === 'magnet' && Number(kb.deep) === 1;
// A board takes the switches of its family with it.
export function choose(kb, tab, id) { const next = { ...kb, [tab]: id }; if (tab === 'case' && !goesIn(next, next.switch)) next.switch = Object.keys(SWITCHES).find((s) => goesIn(next, s)); if (familyOf(next) === 'magnet') next.deep ??= 2; else delete next.deep; return next; }
export const MOUNTS = { tray: { name: 'Screwed down', text: 'Stiff under the fingers.', price: 0, loud: 4 }, gasket: { name: 'On rubber', text: 'The plate floats, and gives a little.', price: 30, pitch: -6, loud: -5 }, leaf: { name: 'On springs', text: 'Thin strips of metal. It bounces, politely.', price: 40, pitch: -3, loud: -2, ping: 3 } };
export const PLATES = {
  steel: { name: 'Steel', text: 'Stiff and bright.', price: 8, pitch: 14, ping: 25 }, aluminium: { name: 'Aluminium', text: 'Crisp.', price: 15, pitch: 10, ping: 14 }, fr4: { name: 'Glass fibre', text: 'Neither here nor there, in a good way.', price: 15, ping: 4 },
  brass: { name: 'Brass', text: 'Dense. It has a voice of its own.', price: 26, pitch: 6, ping: 20 }, poly: { name: 'Polycarbonate', text: 'Soft, and swallows the sharp edges.', price: 18, pitch: -14, loud: -3 },
  pom: { name: 'Soap', text: 'A slippery plastic that sounds like somebody else typing downstairs.', price: 22, pitch: -18, loud: -1 },
};
export const SWITCHES = {
  custard: { name: 'Custard', kind: 'smooth', grams: 45, price: 0.35, text: 'Straight down, no bumps.' }, treacle: { name: 'Treacle', kind: 'smooth', grams: 62, price: 0.55, pitch: -14, loud: -3, text: 'Slow, heavy and round.' },
  pebbledash: { name: 'Pebbledash', kind: 'bump', grams: 55, price: 0.4, pitch: 4, loud: 3, text: 'A small step on the way down.' }, speedbump: { name: 'Speed Bump', kind: 'bump', grams: 67, price: 0.6, pitch: -8, loud: 2, text: 'You will know when you have pressed it.' },
  cricket: { name: 'Cricket', kind: 'click', grams: 50, price: 0.35, pitch: 16, loud: 24, text: 'Chirps at every letter.' }, stapler: { name: 'Stapler', kind: 'click', grams: 65, price: 0.5, pitch: 8, loud: 34, text: 'Everybody will know when you have pressed it.' },
  snowfall: { name: 'Snowfall', kind: 'smooth', grams: 48, price: 0.7, pitch: -10, loud: -34, soft: true, text: 'Little rubber feet inside.' }, slippers: { name: 'Slippers', kind: 'bump', grams: 55, price: 0.75, pitch: -8, loud: -30, soft: true, text: 'A step, taken quietly.' },
  crepe: { name: 'Crepe', kind: 'smooth', grams: 45, price: 0.45, pitch: 6, loud: -4, family: 'flat', text: 'Flat, and down before you know it.' }, wafer: { name: 'Wafer', kind: 'bump', grams: 50, price: 0.45, pitch: 4, family: 'flat', text: 'Flat, with a small step.' }, cracker: { name: 'Cracker', kind: 'click', grams: 50, price: 0.45, pitch: 12, loud: 18, family: 'flat', text: 'Flat, and it snaps.' },
  compass: { name: 'Compass', kind: 'smooth', grams: 40, price: 0.8, pitch: -2, soft: true, family: 'magnet', text: 'A magnet on a spring. Nothing in it ever touches.' }, northpole: { name: 'North Pole', kind: 'smooth', grams: 60, price: 0.95, pitch: -10, loud: -6, soft: true, family: 'magnet', text: 'The same, for heavier hands.' },
  dome: { name: 'Rubber domes', kind: 'bump', grams: 58, price: 0.05, pitch: -16, loud: -20, soft: true, shop: true, text: 'What came with the office.' },
};
export const CAPS = {
  thin: { name: 'Thin and light', text: 'Shiny after a month.', price: 18, pitch: 12, loud: 3 }, flat: { name: 'Flat and even', text: 'Every row the same.', price: 40, pitch: 3 },
  thick: { name: 'Thick and low', text: 'A solid little brick for every letter.', price: 48, pitch: -6 }, tall: { name: 'Tall and scooped', text: 'Like a typewriter that did well for itself.', price: 75, pitch: -14, loud: 5, hollow: 4 },
  china: { name: 'Teacup', text: 'Real china. Smooth, cool, and not to be dropped.', price: 130, pitch: 9, loud: 6, ping: 5 },
  large: { name: 'Large print', text: 'One letter, as large as the key.', price: 25, pitch: 2, shop: true },
};
export const MODS = {
  stabs: { name: 'Tune the long keys', text: 'Space, Enter and Shift each stand on a wire.', price: 5 }, lube: { name: 'Grease every switch', text: 'One drop each. It takes an evening.', price: 10, pitch: -5, loud: -3 }, films: { name: 'Switch films', text: 'A thin sheet, so nothing wobbles.', price: 8, pitch: -2 },
  foam: { name: 'Foam in the case', text: 'For the air in there.', price: 8, loud: -4 }, sheet: { name: 'Sheet under the switches', text: 'Thin and springy. It makes them pop.', price: 6, pitch: 6, loud: 2 }, tape: { name: 'Tape on the back', text: 'Painter\'s tape. Really.', price: 3, pitch: -8, loud: 2 },
  acorn: { name: 'Acorn Escape key', text: 'One small acorn, cast by hand, for the corner. It makes one key a little deeper.', price: 35, pitch: -1 },
  cord: { name: 'Telephone cord', text: 'A curly cable, in the colour of the long keys. It holds the board still.', price: 18, loud: -1 },
};
// Letters, long keys, and the one or two that stand out.
export const COLOURWAYS = {
  headline: { name: 'Headline', tones: ['#f2d32e', '#f2d32e', '#f2d32e'], shop: true },
  oatmeal: { name: 'Oatmeal', tones: ['#e9e0cb', '#b7a98a', '#c9654a'] }, milk: { name: 'Milk', tones: ['#f6f7f5', '#dfe4e6', '#8fd0d8'] }, soot: { name: 'Soot', tones: ['#2a2f33', '#1b1f22', '#e2683c'] }, lagoon: { name: 'Lagoon', tones: ['#d9efe9', '#2f8f93', '#ffc83d'] },
  candyfloss: { name: 'Candyfloss', tones: ['#fbdce7', '#8ecbe8', '#f08fb4'] }, hedge: { name: 'Hedge', tones: ['#e4e6d0', '#4c7d43', '#d9a530'] }, nightbus: { name: 'Night bus', tones: ['#2c3558', '#1b2140', '#f2c14e'] }, beetroot: { name: 'Beetroot', tones: ['#efe3e6', '#7a1f4a', '#c2285a'] },
};
export const PARTS_OF = { deep: DEPTHS, size: SIZES, case: CASES, mount: MOUNTS, plate: PLATES, switch: SWITCHES, caps: CAPS, colour: COLOURWAYS };
export const plainBoard = () => ({ size: 'k65', case: 'plastic', mount: 'tray', plate: 'steel', switch: 'custard', caps: 'thin', colour: 'oatmeal', mods: [] });
export const OFFICE = { ...plainBoard(), size: 'full', switch: 'dome', plate: 'fr4', mods: ['stabs'] }; // the one that came with the shop

// ---------- Where the keys are ----------

const row = (y, x, keys) => { const out = []; for (const k of keys) { const [code, w = 1] = Array.isArray(k) ? k : [k]; if (code) out.push({ code, w, h: 1, line: y, x: x + w / 2, y }); x += w; } return out; };
const KEYS = (s) => s.split('').map((c) => `Key${c}`); const DIGITS = [...'1234567890'].map((d) => `Digit${d}`); const F = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => `F${a + i}`);
const top = (first) => [first, ...DIGITS, 'Minus', 'Equal', ['Backspace', 2]]; const qwerty = [['Tab', 1.5], ...KEYS('QWERTYUIOP'), 'BracketLeft', 'BracketRight', ['Backslash', 1.5]];
const home = [['CapsLock', 1.75], ...KEYS('ASDFGHJKL'), 'Semicolon', 'Quote', ['Enter', 2.25]]; const low = [['ShiftLeft', 2.25], ...KEYS('ZXCVBNM'), 'Comma', 'Period', 'Slash'];
const left = [['ControlLeft', 1.25], ['MetaLeft', 1.25], ['AltLeft', 1.25], ['Space', 6.25]]; const whole = [...left, ['AltRight', 1.25], ['MetaRight', 1.25], ['ContextMenu', 1.25], ['ControlRight', 1.25]];
const compact = (y, first) => [...row(y, 0, [...top(first), 'Delete']), ...row(y + 1, 0, [...qwerty, 'PageUp']), ...row(y + 2, 0, [...home, 'PageDown']), ...row(y + 3, 0, [...low, ['ShiftRight', 1.75], 'ArrowUp', 'End']), ...row(y + 4, 0, [...left, 'AltRight', 'MetaRight', 'ControlRight', 'ArrowLeft', 'ArrowDown', 'ArrowRight'])];
const block = (y, first) => [...row(y, 0, top(first)), ...row(y + 1, 0, qwerty), ...row(y + 2, 0, home), ...row(y + 3, 0, [...low, ['ShiftRight', 2.75]]), ...row(y + 4, 0, whole)];
const tkl = () => [...row(0, 0, ['Escape', [null, 1], ...F(1, 4), [null, 0.5], ...F(5, 8), [null, 0.5], ...F(9, 12), [null, 0.25], 'PrintScreen', 'ScrollLock', 'Pause']), ...block(1.25, 'Backquote'),
  ...row(1.25, 15.25, ['Insert', 'Home', 'PageUp']), ...row(2.25, 15.25, ['Delete', 'End', 'PageDown']), ...row(4.25, 16.25, ['ArrowUp']), ...row(5.25, 15.25, ['ArrowLeft', 'ArrowDown', 'ArrowRight'])];
const tall = (k) => (['NumpadAdd', 'NumpadEnter'].includes(k.code) ? { ...k, h: 2, y: k.y + 0.5 } : k);
const pad = () => [...row(1.25, 18.5, ['NumLock', 'NumpadDivide', 'NumpadMultiply', 'NumpadSubtract']), ...row(2.25, 18.5, ['Numpad7', 'Numpad8', 'Numpad9', 'NumpadAdd']), ...row(3.25, 18.5, ['Numpad4', 'Numpad5', 'Numpad6']), ...row(4.25, 18.5, ['Numpad1', 'Numpad2', 'Numpad3', 'NumpadEnter']), ...row(5.25, 18.5, [['Numpad0', 2], 'NumpadDecimal'])].map(tall);
// The letters fall either side of a gap, and each half is turned a little.
const split = () => { const cut = [6, 6.5, 6.75, 7.25]; const all = [...row(0, 0, top('Escape')), ...row(1, 0, qwerty), ...row(2, 0, home), ...row(3, 0, [...low, ['ShiftRight', 2.75]]), ...row(4, 1.5, [['ControlLeft', 1.25], ['AltLeft', 1.25], ['Space', 2.75]]), ...row(4, 8, [['Space', 2.75], ['AltRight', 1.25], ['ControlRight', 1.25]])];
  return all.map((k) => { const right = k.x > (cut[k.y] ?? 7); const turn = right ? -0.13 : 0.13; const [cx, cy] = right ? [15, 2] : [0, 2]; const x = k.x + (right ? 1.2 : 0) - cx; const y = k.y - cy; const c = Math.cos(turn); const s = Math.sin(turn); return { ...k, x: cx + x * c - y * s, y: cy + x * s + y * c, turn }; }); };
// The letters on two wings, turned towards each other, with a second B, and the arrows under the right one.
const alice = () => { const cut = [6.4, 6.9, 7.1, 7.6]; const all = [...row(0, 0, top('Escape')), ...row(1, 0, qwerty), ...row(2, 0, home), ...row(3, 0, [...low, ['ShiftRight', 1.75]]), ...row(4, 1.25, [['ControlLeft', 1.25], ['AltLeft', 1.25], ['Space', 2.25]])];
  const wing = (k, right, gap) => { const turn = right ? -0.17 : 0.17; const [cx, cy] = right ? [15, 2.5] : [0, 2.5]; const x = k.x + (right ? gap : 0) - cx; const y = k.y - cy; const c = Math.cos(turn); const s = Math.sin(turn); return { ...k, x: cx + x * c - y * s, y: cy + x * s + y * c, turn }; };
  return [...all.map((k) => wing(k, k.x > (cut[k.y] ?? 9), 1.5)), ...[{ code: 'KeyB2', w: 1, h: 1, line: 3, x: 6.75, y: 3 }, ...row(4, 6.6, [['Space', 2.75], ['ControlRight', 1.25]])].map((k) => wing(k, true, 1.5)), ...[['ArrowLeft', 0, 0], ['ArrowDown', 1, 0], ['ArrowUp', 1, -1], ['ArrowRight', 2, 0]].map(([code, x, y]) => ({ code, w: 1, h: 1, line: 4 + y, x: 14.9 + x, y: 5.8 + y }))]; };
const k96 = () => [...row(0, 0, ['Escape', ...F(1, 12), 'PrintScreen', 'Delete', 'Home', 'End', 'PageUp', 'PageDown']), ...row(1, 0, [...top('Backquote'), 'NumLock', 'NumpadDivide', 'NumpadMultiply', 'NumpadSubtract']), ...row(2, 0, [...qwerty, 'Numpad7', 'Numpad8', 'Numpad9', 'NumpadAdd']), ...row(3, 0, [...home, 'Numpad4', 'Numpad5', 'Numpad6']),
  ...row(4, 0, [...low, ['ShiftRight', 1.75], 'ArrowUp', 'Numpad1', 'Numpad2', 'Numpad3', 'NumpadEnter']), ...row(5, 0, [...left, 'AltRight', 'MetaRight', 'ControlRight', 'ArrowLeft', 'ArrowDown', 'ArrowRight', 'Numpad0', 'NumpadDecimal'])].map(tall);
// The same letters in two halves, with room for a cup between them. And straight columns in two bowls, with the long keys under the thumbs.
const halves = () => split().map((k) => { const right = k.turn < 0; return { ...k, x: k.x + (right ? 3.4 : 0), turn: k.turn, side: right ? 1 : 0 }; });
const wells = () => { const L = [['Equal', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5'], ['Tab', ...KEYS('QWERT')], ['CapsLock', ...KEYS('ASDFG')], ['ShiftLeft', ...KEYS('ZXCVB')], [null, 'Backquote', 'BracketLeft', 'ArrowLeft', 'ArrowRight']]; const Q = [['Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus'], [...KEYS('YUIOP'), 'Backslash'], [...KEYS('HJKL'), 'Semicolon', 'Quote'], [...KEYS('NM'), 'Comma', 'Period', 'Slash', 'ShiftRight'], [[null, 1], 'ArrowUp', 'ArrowDown', 'BracketRight', 'Escape']];
  const block = (rows, x, side) => rows.flatMap((keys, y) => row(y, x, keys.map((k) => k || [null, 1])).map((k) => ({ ...k, side, dip: Math.hypot(k.x - x - 3, (y - 1.8) * 1.2) })));
  return [...block(L, 0, 0), ...block(Q, 12, 1), ...[['Backspace', 6.5, 1.5, 0], ['Delete', 7.5, 1.5, 0], ['Home', 8.5, 0.5, 0], ['PageUp', 9.5, 0.5, 1], ['Enter', 10.5, 1.5, 1], ['Space', 11.5, 1.5, 1]].map(([code, x, h, side]) => ({ code, w: 1, h, line: 5, x, y: 4.4 + h / 2 - 0.25 + 0.6, side }))]; };
const LAYOUTS = { halves, wells, k96, alice, k3: () => row(0, 0, ['Digit1', 'Digit2', 'Digit3']), full: () => [...tkl(), ...pad()], tkl, k75: () => [...row(0, 0, ['Escape', ...F(1, 12), 'PrintScreen', 'Pause', 'Insert']), ...compact(1, 'Backquote')], k65: () => compact(0, 'Escape'), k60: () => block(0, 'Escape'), split,
  g40: () => [['Tab', ...KEYS('QWERTYUIOP'), 'Backspace'], ['Escape', ...KEYS('ASDFGHJKL'), 'Semicolon', 'Enter'], ['ShiftLeft', ...KEYS('ZXCVBNM'), 'Comma', 'Period', 'Slash', 'ShiftRight'], ['ControlLeft', 'MetaLeft', 'AltLeft', 'Home', 'End', ['Space', 2], 'Delete', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'ArrowRight']].flatMap((keys, y) => row(y, 0, keys)),
  k40: () => [...row(0, 0, ['Escape', ...KEYS('QWERTYUIOP'), 'Backspace']), ...row(1, 0, [['Tab', 1.25], ...KEYS('ASDFGHJKL'), ['Enter', 1.75]]), ...row(2, 0, [['ShiftLeft', 1.75], ...KEYS('ZXCVBNM'), 'Comma', 'Period', ['ShiftRight', 1.25]]), ...row(3, 0, [['ControlLeft', 1.25], ['MetaLeft', 1.25], ['AltLeft', 1.25], ['Space', 4.5], ['AltRight', 1.25], ['MetaRight', 1.25], ['ControlRight', 1.25]])] };
// Everything on a full board, and a row for the shop above it.
LAYOUTS.till = () => { const whole = LAYOUTS.full(); return [...row(-1.25, 0, Array.from({ length: 23 }, (_, i) => [`Till${i + 1}`, 0.97])), ...whole]; };
const placed = {};
// Every key of a size: its code, width, height, and the middle of it in key widths from the top left corner, with the size of the whole. `row` counts from the space bar up.
export function keysOf(size) {
  if (!placed[size]) {
    const keys = LAYOUTS[size](); const x0 = Math.min(...keys.map((k) => k.x - k.w / 2)); const y0 = Math.min(...keys.map((k) => k.y - k.h / 2)); const last = Math.max(...keys.map((k) => k.line));
    for (const k of keys) { k.x -= x0; k.y -= y0; k.row = Math.round(last - k.line); }
    placed[size] = { keys, w: Math.max(...keys.map((k) => k.x + k.w / 2)) + (size === 'k3' ? 1.2 : 0), h: Math.max(...keys.map((k) => k.y + k.h / 2)) + (['split', 'alice', 'halves'].includes(size) ? 0.2 : 0) };
  }
  return placed[size];
}
export const toneOf = (k) => (['Escape', 'Enter'].includes(k.code) ? 2 : k.code === 'Space' || (k.w === 1 && !/^(F\d|Arrow|Page|Home|End|Ins|Del|Print|Scroll|Pause|Num[lL]ock)/.test(k.code)) ? 0 : 1);

// ---------- What it costs, and how it sounds ----------

export function costOf(kb) {
  const box = (CASES[kb.case].price + MOUNTS[kb.mount].price + PLATES[kb.plate].price + CAPS[kb.caps].price) * SIZES[kb.size].price;
  return Math.round(box + keysOf(kb.size).keys.length * SWITCHES[kb.switch].price + kb.mods.reduce((n, m) => n + MODS[m].price, 0));
}
const clamp = (n) => Math.max(0, Math.min(100, n));
// Pitch from 0, deep, to 100, bright. `clean` is what is left once every flaw is taken away.
export function voice(kb) {
  const sw = SWITCHES[kb.switch]; const all = [CASES[kb.case], MOUNTS[kb.mount], PLATES[kb.plate], sw, CAPS[kb.caps], ...kb.mods.map((m) => MODS[m])]; const has = (m) => kb.mods.includes(m); const sum = (key) => all.reduce((n, p) => n + (p[key] || 0), 0);
  const ping = Math.max(0, sum('ping') - (has('lube') ? 18 : 0) - (has('foam') ? 8 : 0)); const hollow = Math.max(0, sum('hollow') - (has('foam') ? 26 : 0) - (has('sheet') ? 8 : 0) - (has('tape') ? 4 : 0));
  const scratch = Math.max(0, (has('lube') || sw.soft ? 0 : 12) - (has('films') ? 4 : 0)); const rattle = has('stabs') ? 0 : 24;
  const pitch = clamp(50 + sum('pitch'));
  return { pitch, loud: clamp(50 + sum('loud')), kind: sw.kind, soft: !!sw.soft, ping, hollow, scratch, rattle, clean: clamp(100 - ping - hollow - scratch - rattle), hz: Math.round(120 * 2 ** (pitch / 28)) };
}
export const SOUNDS = {
  deep: { name: 'Deep', ok: (v) => v.pitch <= 34 && v.loud > 24 }, bright: { name: 'Bright', ok: (v) => v.pitch >= 62 }, quiet: { name: 'Hardly makes a sound', ok: (v) => v.loud <= 24 }, loud: { name: 'Loud', ok: (v) => v.loud >= 72 },
};
export const FEELS = { smooth: 'Smooth all the way down', bump: 'A bump you can feel', click: 'A click with every key' };
export const CLEAN = 80;
// What an ear would say about it.
export function heard(kb) {
  const v = voice(kb); const pitch = v.pitch <= 20 ? 'Very deep' : v.pitch <= 34 ? 'Deep' : v.pitch < 48 ? 'On the low side' : v.pitch < 62 ? 'In the middle' : v.pitch < 78 ? 'Bright' : 'Sharp'; const loud = v.loud <= 24 ? 'hardly there' : v.loud < 42 ? 'soft' : v.loud < 60 ? 'neither loud nor quiet' : v.loud < 72 ? 'on the loud side' : 'loud';
  const flaws = [v.rattle && 'The space bar rattles.', v.ping > 6 && 'Something rings after every key.', v.hollow > 8 && 'It sounds empty inside.', v.scratch && 'There is sand in it somewhere.'].filter(Boolean);
  if (typesAlone(kb)) flaws.push('It wrote an s while you were only looking at it.');
  return `${pitch}, and ${loud}. ${flaws.join(' ') || 'Clean as a bell, without the bell.'}`;
}
// The wishes of a customer, as [text, met].
export function wishes(kb, want) {
  const v = kb && voice(kb); const list = [[`${want.sizes.map((s) => SIZES[s].name).join(' or ')}`, kb && want.sizes.includes(kb.size)], [SOUNDS[want.sound].name, v && SOUNDS[want.sound].ok(v)], [FEELS[want.feel], v?.kind === want.feel], ['No rattle, ring or echo', v?.clean >= CLEAN]];
  if (want.family) list.push([want.family === 'magnet' ? 'Magnets in it, and no letters by itself' : 'As flat as a laptop', kb && familyOf(kb) === want.family && !typesAlone(kb)]);
  if (want.colour) list.push([`Keys in ${COLOURWAYS[want.colour].name}`, kb?.colour === want.colour]);
  return list;
}
// The cheapest board that would please them. Nobody asks for one that cannot be made.
export function cheapest(want) {
  let best = null; const mods = [[], ['stabs', 'lube'], ['stabs', 'lube', 'foam'], ['stabs', 'lube', 'foam', 'tape'], ['stabs', 'lube', 'foam', 'sheet'], ['stabs', 'lube', 'films', 'foam', 'tape']];
  for (const size of want.sizes) for (const box of Object.keys(CASES).filter((c) => !CASES[c].shop)) for (const mount of Object.keys(MOUNTS)) for (const plate of Object.keys(PLATES)) for (const sw of Object.keys(SWITCHES)) for (const caps of Object.keys(CAPS)) for (const m of mods) {
    if (SWITCHES[sw].kind !== want.feel || SWITCHES[sw].shop || CAPS[caps].shop || SIZES[size].shop || (SWITCHES[sw].family || '') !== (CASES[box].family || '') || (CASES[box].family || '') !== (want.family || '')) continue;
    const kb = { size, case: box, mount, plate, switch: sw, caps, colour: want.colour || 'oatmeal', mods: m, ...(CASES[box].family === 'magnet' ? { deep: 2 } : {}) }; const cost = costOf(kb);
    if ((!best || cost < best.cost) && wishes(kb, want).every(([, ok]) => ok)) best = { kb, cost };
  }
  return best;
}
