import * as KB from './keyboards.js';
import { SPECIALTY } from './specialty.js';
// Every brand and number here is invented. `level` is the shop level that unlocks the part.
// `noise` is in dB on its own. `tones` are the colours a part shows, the main one first; style jobs score them.
// Sizes are in millimetres and are drawn to scale.
// Boards and cases come in three sizes, and the ones without a `size` are ATX. `small` power supplies are for the smallest cases.
export const SIZES = ['ITX', 'mATX', 'ATX'];
export const sizeOf = (p) => p.size || 'ATX';
// Where the spare card slots of a board are, in millimetres below the graphics card. A card thicker than that covers them.
export const SPARE = { ATX: [61, 102], mATX: [40], ITX: [] };
export const spareSlots = (board) => SPARE[sizeOf(board)];
// What an expansion card can bring. `rate` says how well it does that, and `plain` is what every PC manages without one.
// A board with `wifi` has wireless built in, at that rate, and those are all the ITX ones and the dearest of the rest.
export const GIVES = {
  wifi: { name: 'Wireless', plain: 0, say: (n) => `${n.toLocaleString('en-US')} Mbit/s` },
  sound: { name: 'Sound', plain: 90, say: (n) => `${n} dB clean` },
  capture: { name: 'Video capture', plain: 0, say: (n) => `${n}p` },
  space: { name: 'Big drive', plain: 0, say: (n) => tb(n) }, // not a card, but it can fail in the same ways
  net: { name: 'Network cable', plain: 1000, say: (n) => `${n.toLocaleString('en-US')} Mbit/s` },
  remote: { name: 'Help from far away', plain: 0, say: (n) => `${n}p` },
  usb: { name: 'More USB', plain: 0, say: (n) => `${n} Gbit/s` },
  think: { name: 'Helper that thinks', plain: 0, say: (n) => `${n} trillion guesses a second` },
  memory: { name: 'Memory on a card', plain: 0, say: (n) => `${n} GB` },
  team: { name: 'Drives in a team', plain: 0, say: (n) => `up to ${n} drives` },
};
// Processors: `cores` do heavy work, `speed` is what games feel, and one with `graphics` can draw a picture by itself.
// The Sketch ones only just can, which is enough for a desktop. The G ones are fit for a light game: see APU in jobs.js.
// Socket F3 is for workstations. Its chips are so large that only a `wide` cooler covers them.
export const PARTS = {
  ember2:   { type: 'cpu', name: 'Ember 2', price: 80, level: 1, socket: 'E1', cores: 2, speed: 75, watts: 55 },
  ember3:   { type: 'cpu', name: 'Ember 3', price: 110, level: 1, socket: 'E1', cores: 4, speed: 95, watts: 65 },
  ember5:   { type: 'cpu', name: 'Ember 5', price: 190, level: 2, socket: 'E1', cores: 6, speed: 150, watts: 105 },
  ember5x:  { type: 'cpu', name: 'Ember 5X', price: 235, level: 3, socket: 'E1', cores: 6, speed: 165, watts: 110 },
  ember7:   { type: 'cpu', name: 'Ember 7', price: 290, level: 4, socket: 'E1', cores: 8, speed: 185, watts: 125 },
  volt3:    { type: 'cpu', name: 'Volt 3', price: 175, level: 3, socket: 'V2', cores: 4, speed: 140, watts: 65 },
  volt5:    { type: 'cpu', name: 'Volt 5', price: 240, level: 3, socket: 'V2', cores: 6, speed: 170, watts: 95 },
  volt7:    { type: 'cpu', name: 'Volt 7', price: 380, level: 5, socket: 'V2', cores: 8, speed: 210, watts: 120 },
  volt7c:   { type: 'cpu', name: 'Volt 7 Cool', price: 410, level: 6, socket: 'V2', cores: 8, speed: 200, watts: 75 },
  volt9:    { type: 'cpu', name: 'Volt 9', price: 560, level: 7, socket: 'V2', cores: 12, speed: 250, watts: 170 },
  volt9x:   { type: 'cpu', name: 'Volt 9X', price: 760, level: 9, socket: 'V2', cores: 16, speed: 290, watts: 190 },
  volt10x:  { type: 'cpu', name: 'Volt 10X', price: 980, level: 10, socket: 'V2', cores: 16, speed: 320, watts: 205 },
  kestrel3g: { type: 'cpu', name: 'Kestrel 3G', price: 130, level: 2, socket: 'K1', cores: 4, speed: 100, watts: 60, graphics: 26, about: 'draws its own picture' },
  kestrel5g: { type: 'cpu', name: 'Kestrel 5G', price: 215, level: 4, socket: 'K1', cores: 6, speed: 145, watts: 65, graphics: 42, about: 'draws its own picture' },
  kestrel5:  { type: 'cpu', name: 'Kestrel 5', price: 205, level: 4, socket: 'K1', cores: 6, speed: 160, watts: 75, about: 'cool and quick' },
  kestrel7c: { type: 'cpu', name: 'Kestrel 7 Cache', price: 460, level: 6, socket: 'K1', cores: 8, speed: 238, watts: 95, about: 'made for games' },
  kestrel9:  { type: 'cpu', name: 'Kestrel 9', price: 610, level: 8, socket: 'K1', cores: 16, speed: 235, watts: 165, about: 'made for work' },
  kestrel9l: { type: 'cpu', name: 'Kestrel 9 Ledger', price: 660, level: 8, special: true, odd: true, socket: 'K1', cores: 16, speed: 226, watts: 125, about: 'made for a small server' },
  kestrel9c: { type: 'cpu', name: 'Kestrel 9 Cache', price: 940, level: 10, special: true, socket: 'K1', cores: 16, speed: 285, watts: 185, about: 'made for games and for work' },
  kestrel7g: { type: 'cpu', name: 'Kestrel 7G', price: 345, level: 8, socket: 'K1', cores: 8, speed: 205, watts: 80, graphics: 62, about: 'draws its own picture, and well' },
  kestrel7n: { type: 'cpu', name: 'Kestrel 7 Nap', price: 360, level: 6, special: true, socket: 'K1', cores: 8, speed: 180, watts: 35, about: 'sips its power' },
  ember3s:   { type: 'cpu', name: 'Ember 3 Sketch', price: 122, level: 2, socket: 'E1', cores: 4, speed: 95, watts: 65, graphics: 12, about: 'draws a plain picture' },
  ember5g:   { type: 'cpu', name: 'Ember 5G', price: 215, level: 4, socket: 'E1', cores: 6, speed: 145, watts: 70, graphics: 32, about: 'draws its own picture' },
  volt5s:    { type: 'cpu', name: 'Volt 5 Sketch', price: 255, level: 4, socket: 'V2', cores: 6, speed: 170, watts: 95, graphics: 14, about: 'draws a plain picture' },
  volt7g:    { type: 'cpu', name: 'Volt 7G', price: 395, level: 7, socket: 'V2', cores: 8, speed: 200, watts: 90, graphics: 50, about: 'draws its own picture' },
  forge16:   { type: 'cpu', name: 'Forge 16', price: 820, level: 7, socket: 'F3', cores: 24, speed: 195, watts: 220, about: 'workstation chip' },
  forge32:   { type: 'cpu', name: 'Forge 32', price: 1500, level: 9, socket: 'F3', cores: 32, speed: 205, watts: 260, about: 'workstation chip' },
  forge64:   { type: 'cpu', name: 'Forge 64', price: 2700, level: 10, socket: 'F3', cores: 64, speed: 215, watts: 280, about: 'workstation chip' },
  forge96:  { type: 'cpu', name: 'Forge 96', price: 4200, level: 10, special: true, work: true, socket: 'F3', cores: 96, speed: 230, watts: 350, about: 'workstation chip, hard to cool' },
  // A server chip of another kind: many small cores, a socket and a board of its own.
  orchard80: { type: 'cpu', name: 'Orchard 80', price: 1100, level: 9, special: true, work: true, socket: 'A1', cores: 80, speed: 110, watts: 180, about: 'server chip, slow at games and never tired' },

  // `rgb` counts the old 12 V lighting plugs, `argb` the newer 5 V ones. `art` borrows the look of a bigger sister.
  moss:     { type: 'board', name: 'Moss E1', price: 70, level: 1, socket: 'E1', ram: 'DDR4', size: 'mATX', fans: 1, rgb: 0, argb: 0, tones: ['green', 'blue'], about: 'office board' },
  slate:    { type: 'board', name: 'Slate E1', price: 90, level: 1, socket: 'E1', ram: 'DDR4', size: 'mATX', fans: 2, rgb: 1, argb: 0, tones: ['black', 'grey'], about: 'budget board' },
  slatepro: { type: 'board', name: 'Slate Pro E1', price: 140, level: 3, socket: 'E1', ram: 'DDR4', fans: 3, rgb: 1, argb: 1, tones: ['grey', 'brown', 'black'], about: 'tough board' },
  flint:    { type: 'board', name: 'Flint V2', price: 125, level: 3, socket: 'V2', ram: 'DDR5', fans: 1, rgb: 1, argb: 1, tones: ['black', 'grey', 'cyan'], about: 'everyday board' },
  basalt:   { type: 'board', name: 'Basalt V2', price: 160, level: 3, socket: 'V2', ram: 'DDR5', fans: 2, rgb: 0, argb: 2, leds: 12, tones: ['white', 'silver', 'wood'], about: 'studio board' },
  basaltpro:{ type: 'board', name: 'Basalt Pro V2', price: 245, level: 6, socket: 'V2', ram: 'DDR5', fans: 3, rgb: 0, argb: 3, wifi: 1200, leds: 20, tones: ['black', 'silver'], about: 'flagship board' },
  veil:     { type: 'board', name: 'Veil V2', price: 220, level: 7, socket: 'V2', ram: 'DDR5', fans: 3, rgb: 0, argb: 2, wifi: 1200, tones: ['white', 'silver'], about: 'clean-front board' },
  anvil:    { type: 'board', name: 'Anvil V2', price: 330, level: 9, socket: 'V2', ram: 'DDR5', fans: 3, rgb: 0, argb: 2, wifi: 2400, leds: 8, tones: ['black', 'brass'], about: 'overclocking board' },
  anvilmax: { type: 'board', name: 'Anvil Max V2', price: 480, level: 10, socket: 'V2', ram: 'DDR5', fans: 3, rgb: 0, argb: 3, wifi: 2400, leds: 8, tones: ['black', 'brass'], about: 'board for showing off', art: 'anvil' },
  flintm:   { type: 'board', name: 'Flint M V2', price: 110, level: 3, socket: 'V2', ram: 'DDR5', size: 'mATX', fans: 2, rgb: 1, argb: 1, tones: ['black', 'grey', 'cyan'], about: 'everyday board', art: 'flint' },
  basaltm:  { type: 'board', name: 'Basalt M V2', price: 150, level: 5, socket: 'V2', ram: 'DDR5', size: 'mATX', fans: 3, rgb: 0, argb: 2, leds: 12, tones: ['white', 'silver', 'wood'], about: 'studio board', art: 'basalt' },
  slatei:   { type: 'board', name: 'Slate I E1', price: 125, level: 3, socket: 'E1', ram: 'DDR4', size: 'ITX', fans: 1, rgb: 0, argb: 1, wifi: 600, tones: ['black', 'grey'], about: 'tiny budget board', art: 'slate' },
  flinti:   { type: 'board', name: 'Flint I V2', price: 180, level: 5, socket: 'V2', ram: 'DDR5', size: 'ITX', fans: 1, rgb: 0, argb: 1, wifi: 1200, tones: ['black', 'grey', 'cyan'], about: 'tiny everyday board', art: 'flint' },
  veili:    { type: 'board', name: 'Veil I V2', price: 290, level: 8, socket: 'V2', ram: 'DDR5', size: 'ITX', fans: 1, rgb: 0, argb: 2, wifi: 2400, tones: ['white', 'silver'], about: 'tiny clean-front board', art: 'veil' },
  perchm:   { type: 'board', name: 'Perch M K1', price: 95, level: 2, socket: 'K1', ram: 'DDR5', size: 'mATX', fans: 2, rgb: 1, argb: 1, tones: ['black', 'grey'], about: 'sensible board', art: 'slate' },
  perch:    { type: 'board', name: 'Perch K1', price: 150, level: 4, socket: 'K1', ram: 'DDR5', fans: 3, rgb: 0, argb: 2, tones: ['black', 'grey', 'cyan'], about: 'all-round board', art: 'flint' },
  perchw:   { type: 'board', name: 'Perch White K1', price: 215, level: 6, socket: 'K1', ram: 'DDR5', fans: 3, rgb: 0, argb: 2, wifi: 1200, tones: ['white', 'silver'], about: 'clean-front board', art: 'veil' },
  perchi:   { type: 'board', name: 'Perch I K1', price: 205, level: 6, socket: 'K1', ram: 'DDR5', size: 'ITX', fans: 1, rgb: 0, argb: 1, wifi: 1200, tones: ['black', 'grey'], about: 'tiny all-round board', art: 'slate' },
  bastion:  { type: 'board', name: 'Bastion F3', price: 420, level: 7, socket: 'F3', ram: 'DDR5', fans: 3, rgb: 0, argb: 2, tones: ['grey', 'brown', 'black'], about: 'workstation board', art: 'slatepro' },
  bastionmax: { type: 'board', name: 'Bastion Max F3', price: 760, level: 10, socket: 'F3', ram: 'DDR5', fans: 3, rgb: 0, argb: 3, wifi: 2400, leds: 20, tones: ['black', 'silver'], about: 'workstation flagship', art: 'basaltpro' },
  // `special` parts have a filter of their own in the shop. The `odd` ones are rare in customers' PCs, and `work` ones, for servers, are never in one.
  flagstone: { type: 'board', name: 'Flagstone F3', price: 560, level: 8, special: true, work: true, socket: 'F3', ram: 'DDR5 server', fans: 3, rgb: 0, argb: 0, tones: ['grey', 'silver'], about: 'server board' },
  pergola:  { type: 'board', name: 'Pergola A1', price: 650, level: 9, special: true, work: true, socket: 'A1', ram: 'DDR5 server', size: 'mATX', fans: 3, rgb: 0, argb: 0, tones: ['green', 'wood'], about: 'server board' },

  swift8:   { type: 'ram', name: 'Swift 8 GB', price: 30, level: 1, ram: 'DDR4', gb: 8, tall: 31, bare: true, color: 0x2a6b45, tones: ['green'] },
  swift16:  { type: 'ram', name: 'Swift 16 GB', price: 55, level: 1, ram: 'DDR4', gb: 16, tall: 35, color: 0x23272b, tones: ['black'] },
  swift16w: { type: 'ram', name: 'Swift Glow 16 GB', price: 72, level: 3, ram: 'DDR4', gb: 16, tall: 44, leds: 10, color: 0xeef0f0, tones: ['white'] },
  swift32:  { type: 'ram', name: 'Swift 32 GB', price: 105, level: 3, ram: 'DDR4', gb: 32, tall: 35, color: 0xb3261e, tones: ['red', 'black'] },
  flux16:   { type: 'ram', name: 'Flux 16 GB', price: 85, level: 3, ram: 'DDR5', gb: 16, tall: 35, color: 0x23272b, tones: ['black'] },
  flux32:   { type: 'ram', name: 'Flux 32 GB', price: 150, level: 5, ram: 'DDR5', gb: 32, tall: 44, leds: 12, color: 0x2c3136, tones: ['black', 'grey'] },
  flux32w:  { type: 'ram', name: 'Flux Glow 32 GB', price: 168, level: 5, ram: 'DDR5', gb: 32, tall: 44, leds: 12, color: 0xf2f4f4, tones: ['white'] },
  flux64:   { type: 'ram', name: 'Flux 64 GB', price: 290, level: 8, ram: 'DDR5', gb: 64, tall: 56, leds: 12, color: 0x9aa4ab, tones: ['silver', 'black'] },
  // Memory for laptops, and for the mini PCs.
  swift8s:  { type: 'ram', name: 'Swift S 8 GB', price: 28, level: 1, ram: 'DDR4 SO-DIMM', gb: 8, tall: 30, short: true, color: 0x2a6b45, tones: ['green'] },
  swift16s: { type: 'ram', name: 'Swift S 16 GB', price: 52, level: 1, ram: 'DDR4 SO-DIMM', gb: 16, tall: 30, short: true, color: 0x23272b, tones: ['black'] },
  flux16s:  { type: 'ram', name: 'Flux S 16 GB', price: 78, level: 3, ram: 'DDR5 SO-DIMM', gb: 16, tall: 30, short: true, color: 0x23272b, tones: ['black'] },
  flux32s:  { type: 'ram', name: 'Flux S 32 GB', price: 140, level: 5, ram: 'DDR5 SO-DIMM', gb: 32, tall: 30, short: true, color: 0x1f4f7a, tones: ['blue'] },
  flux96:   { type: 'ram', name: 'Flux 96 GB', price: 440, level: 10, ram: 'DDR5', gb: 96, tall: 44, leds: 12, color: 0x1b1f23, tones: ['black', 'brass'] },
  keel64:   { type: 'ram', name: 'Keel 64 GB', price: 380, level: 8, special: true, work: true, ram: 'DDR5 server', gb: 64, tall: 31, bare: true, color: 0x1f5f43, tones: ['green'] },

  // Cards with `vram` are for work: a great deal of memory, and slow at games for what they cost. No everyday customer has one.
  // `high` runs from the board towards the glass, `thick` from top to bottom.
  pika40:   { type: 'gpu', name: 'Pika 40', price: 110, level: 1, speed: 45, watts: 60, length: 168, high: 115, thick: 40, noise: 27, shape: 'single', color: 0x9aa7b0, tones: ['black', 'silver'] },
  pika50:   { type: 'gpu', name: 'Pika 50', price: 160, level: 1, speed: 60, watts: 75, length: 200, high: 115, thick: 40, noise: 29, shape: 'single', color: 0xe9e4d8, tones: ['black'] },
  pika20q:  { type: 'gpu', name: 'Pika 20 Quartet', price: 62, level: 2, special: true, odd: true, speed: 24, watts: 19, length: 155, high: 100, thick: 20, noise: 0, shape: 'still', color: 0x5fae8a, tones: ['black', 'green'] },
  pika45s:  { type: 'gpu', name: 'Pika 45 Still', price: 215, level: 3, special: true, speed: 52, watts: 70, length: 182, high: 130, thick: 45, noise: 0, shape: 'still', color: 0xc9d1d6, tones: ['silver', 'black'] },
  pika65s:  { type: 'gpu', name: 'Pika 65 Short', price: 330, level: 4, special: true, speed: 105, watts: 130, length: 182, high: 72, thick: 40, noise: 36, shape: 'dual', color: 0x5fb0c9, tones: ['black', 'blue'] },
  pika60:   { type: 'gpu', name: 'Pika 60', price: 250, level: 1, speed: 90, watts: 150, length: 230, high: 123, thick: 50, noise: 31, shape: 'dual', color: 0xf0b429, tones: ['black', 'yellow'] },
  lynx65:   { type: 'gpu', name: 'Lynx 65', price: 340, level: 2, speed: 115, watts: 180, length: 260, high: 111, thick: 40, noise: 33, shape: 'blower', color: 0x6fbfe0, tones: ['black', 'blue'] },
  lynx70:   { type: 'gpu', name: 'Lynx 70', price: 450, level: 3, speed: 140, watts: 220, length: 290, high: 134, thick: 51, noise: 33, shape: 'dual', color: 0x3f9bd8, tones: ['black', 'blue'] },
  lynx70q:  { type: 'gpu', name: 'Lynx 70 Quiet', price: 510, level: 4, speed: 140, watts: 200, length: 305, high: 138, thick: 65, noise: 25, shape: 'triple', shell: 0xe8ebea, color: 0x8fa396, tones: ['white', 'silver'] },
  lynx70s:  { type: 'gpu', name: 'Lynx 70 Slice', price: 520, level: 5, special: true, speed: 138, watts: 190, length: 267, high: 111, thick: 20, noise: 37, shape: 'blower', color: 0x3f9bd8, tones: ['black', 'blue'] },
  lynx70l:  { type: 'gpu', name: 'Lynx 70 Lilac', price: 500, level: 5, special: true, odd: true, speed: 142, watts: 220, length: 288, high: 134, thick: 51, noise: 31, shape: 'dual', shell: 0xcdb8ea, leds: 10, color: 0x7d5cc4, tones: ['violet', 'white'] },
  lynx80n:  { type: 'gpu', name: 'Lynx 80 Snap', price: 700, level: 6, special: true, speed: 172, watts: 270, length: 312, high: 138, thick: 60, noise: 32, shape: 'triple', snap: true, color: 0xf0b429, tones: ['black', 'yellow'] },
  lynx80:   { type: 'gpu', name: 'Lynx 80', price: 620, level: 4, speed: 170, watts: 270, length: 315, high: 138, thick: 65, noise: 34, shape: 'triple', leds: 14, color: 0x2f6fb0, tones: ['black', 'grey'] },
  lynx80w:  { type: 'gpu', name: 'Lynx 80 Hydro', price: 780, level: 8, speed: 178, watts: 270, length: 260, high: 130, thick: 29, noise: 0, shape: 'water', water: true, drag: 0.34, metal: 'copper', color: 0xd5dde2, tones: ['silver', 'black'] },
  lynx70w:  { type: 'gpu', name: 'Lynx 70 Hydro', price: 620, level: 8, speed: 147, watts: 220, length: 240, high: 130, thick: 29, noise: 0, shape: 'water', water: true, drag: 0.34, metal: 'copper', shell: 0xeceeed, color: 0x3f9bd8, tones: ['white', 'silver'] },
  // Cards with a sealed cooler of their own: a pump and one small fan on the card, and two hoses to a radiator that has to hang somewhere.
  lynx80h:  { type: 'gpu', name: 'Lynx 80 Hybrid', price: 740, level: 5, speed: 176, watts: 270, length: 262, high: 138, thick: 42, noise: 25, shape: 'hybrid', rad: 240, leds: 10, color: 0x2f6fb0, tones: ['black', 'blue'] },
  tiger90h: { type: 'gpu', name: 'Tiger 90 Hybrid', price: 1090, level: 7, speed: 222, watts: 340, length: 285, high: 138, thick: 45, noise: 26, shape: 'hybrid', rad: 360, leds: 12, color: 0xe2683c, tones: ['black', 'red'] },
  tiger99h: { type: 'gpu', name: 'Tiger 99 Hybrid', price: 2290, level: 10, speed: 302, watts: 450, length: 290, high: 138, thick: 48, noise: 28, shape: 'hybrid', rad: 360, leds: 16, white: true, shell: 0xeceeed, color: 0xc99a2e, tones: ['white', 'brass'] },
  tiger95w: { type: 'gpu', name: 'Tiger 95 Hydro', price: 1620, level: 9, speed: 268, watts: 420, length: 285, high: 130, thick: 29, noise: 0, shape: 'water', water: true, drag: 0.34, metal: 'copper', color: 0xc2282d, tones: ['black', 'red'] },
  tiger85:  { type: 'gpu', name: 'Tiger 85', price: 750, level: 5, speed: 190, watts: 300, length: 304, high: 137, thick: 40, noise: 35, shape: 'slim', leds: 10, color: 0xf08a4b, tones: ['black', 'silver'] },
  tiger85t: { type: 'gpu', name: 'Tiger 85 Timber', price: 820, level: 6, special: true, odd: true, speed: 190, watts: 300, length: 304, high: 126, thick: 50, noise: 31, shape: 'triple', timber: true, color: 0xb98652, tones: ['wood', 'black'] },
  tiger90:  { type: 'gpu', name: 'Tiger 90', price: 900, level: 6, speed: 215, watts: 340, length: 340, high: 142, thick: 68, noise: 36, shape: 'flagship', leds: 20, color: 0xe2683c, tones: ['black', 'red'] },
  tiger95:  { type: 'gpu', name: 'Tiger 95', price: 1400, level: 9, speed: 260, watts: 420, length: 355, high: 149, thick: 75, noise: 37, shape: 'flagship', leds: 24, color: 0xc2282d, tones: ['black', 'red'] },
  tiger95p: { type: 'gpu', name: 'Tiger 95 Portrait', price: 1520, level: 9, special: true, odd: true, speed: 262, watts: 420, length: 350, high: 149, thick: 75, noise: 36, shape: 'flagship', leds: 20, panel: 'cat', color: 0xc99a2e, tones: ['black', 'brass'] },
  tiger99:  { type: 'gpu', name: 'Tiger 99', price: 1950, level: 10, speed: 295, watts: 450, length: 358, high: 149, thick: 75, noise: 38, shape: 'flagship', leds: 24, color: 0xc99a2e, tones: ['black', 'brass'] },
  tiger90w: { type: 'gpu', name: 'Tiger 90 White', price: 950, level: 7, speed: 215, watts: 340, length: 330, high: 140, thick: 65, noise: 34, shape: 'triple', shell: 0xeceeed, leds: 14, color: 0xb9c0c3, tones: ['white', 'silver'] },
  lynx80p:  { type: 'gpu', name: 'Lynx 80 Blossom', price: 680, level: 6, speed: 170, watts: 270, length: 300, high: 136, thick: 58, noise: 32, shape: 'dual', shell: 0xf6c9d6, leds: 12, color: 0xe58aa8, tones: ['pink', 'white'] },
  // Short cards, for cases where every millimetre is taken.
  lynx70m:  { type: 'gpu', name: 'Lynx 70 Mini', price: 490, level: 4, speed: 138, watts: 215, length: 172, high: 126, thick: 42, noise: 37, shape: 'single', color: 0x3f9bd8, tones: ['black', 'blue'] },
  tiger85m: { type: 'gpu', name: 'Tiger 85 Mini', price: 810, level: 7, speed: 187, watts: 290, length: 242, high: 128, thick: 50, noise: 38, shape: 'dual', color: 0xf08a4b, tones: ['black', 'silver'] },

  yak16:    { type: 'gpu', name: 'Yak 16', price: 690, level: 6, speed: 118, watts: 140, length: 241, high: 111, thick: 20, noise: 30, shape: 'blower', vram: 16, color: 0x8fa396, tones: ['black', 'green'] },
  yak16c:   { type: 'gpu', name: 'Yak 16 Calf', price: 740, level: 7, special: true, speed: 100, watts: 70, length: 168, high: 72, thick: 40, noise: 29, shape: 'single', vram: 16, color: 0x8fa396, tones: ['black', 'green'] },
  yak24:    { type: 'gpu', name: 'Yak 24', price: 1250, level: 7, speed: 160, watts: 230, length: 267, high: 111, thick: 39, noise: 32, shape: 'blower', vram: 24, color: 0x8fa396, tones: ['black', 'green'] },
  yak48:    { type: 'gpu', name: 'Yak 48', price: 2900, level: 9, speed: 205, watts: 300, length: 280, high: 111, thick: 39, noise: 34, shape: 'blower', vram: 48, color: 0xc99a2e, tones: ['black', 'brass'] },

  // Cards for the spare slots. Wireless ones have an antenna to connect, and sound cards the speakers.
  pigeon:   { type: 'card', name: 'Pigeon', price: 25, level: 2, gives: 'wifi', rate: 300, color: 0x2a6b45, tones: ['green', 'black'] },
  pigeonw:  { type: 'card', name: 'Pigeon White', price: 60, level: 5, gives: 'wifi', rate: 1200, shell: 0xeef0f0, color: 0xb9c0c3, tones: ['white', 'silver'] },
  pigeonx:  { type: 'card', name: 'Pigeon Express', price: 80, level: 6, gives: 'wifi', rate: 2400, shell: 0x23272b, color: 0xc2282d, tones: ['black', 'red'] },
  pigeons:  { type: 'card', name: 'Pigeon Sprint', price: 130, level: 8, special: true, gives: 'wifi', rate: 5760, shell: 0x2b2d30, color: 0x59cfff, tones: ['black', 'blue'] },
  nightjar: { type: 'card', name: 'Nightjar', price: 40, level: 3, gives: 'sound', rate: 100, color: 0x1f5f8c, tones: ['blue', 'black'] },
  nightjarc: { type: 'card', name: 'Nightjar Concert', price: 95, level: 5, gives: 'sound', rate: 112, shell: 0x23272b, color: 0xe2683c, tones: ['black', 'orange'] },
  nightjars: { type: 'card', name: 'Nightjar Studio', price: 230, level: 8, gives: 'sound', rate: 124, shell: 0x2b2d30, color: 0xc99a2e, tones: ['black', 'brass'] },
  jamjar:   { type: 'card', name: 'Jam Jar', price: 140, level: 7, gives: 'capture', rate: 1080, shell: 0x3a4249, color: 0xb3261e, tones: ['grey', 'red'] },
  jamjarx:  { type: 'card', name: 'Jam Jar Extra', price: 310, level: 9, gives: 'capture', rate: 2160, shell: 0x1b1f23, color: 0x6a4bd6, tones: ['black', 'violet'] },

  brick450: { type: 'psu', name: 'Brick 450', price: 45, level: 1, watts: 450, noise: 28, grade: 'bare' },
  brick550: { type: 'psu', name: 'Brick 550', price: 60, level: 1, watts: 550, noise: 28, grade: 'bare' },
  brick650: { type: 'psu', name: 'Brick 650', price: 80, level: 2, watts: 650, noise: 27, grade: 'black' },
  hush650:  { type: 'psu', name: 'Hush 650', price: 125, level: 3, watts: 650, noise: 15, grade: 'white' },
  brick750: { type: 'psu', name: 'Brick 750', price: 100, level: 3, watts: 750, noise: 27, grade: 'black' },
  hush850:  { type: 'psu', name: 'Hush 850', price: 175, level: 5, watts: 850, noise: 15, grade: 'white' },
  brick1000:{ type: 'psu', name: 'Brick 1000', price: 170, level: 5, watts: 1000, noise: 28, grade: 'best' },
  brick1200:{ type: 'psu', name: 'Brick 1200', price: 240, level: 8, watts: 1200, noise: 29, grade: 'best' },
  hush1200: { type: 'psu', name: 'Hush 1200', price: 330, level: 10, watts: 1200, noise: 17, grade: 'white' },
  hush700:  { type: 'psu', name: 'Hush 700 Still', price: 290, level: 7, special: true, watts: 700, noise: 0, grade: 'white' },
  brick450s:{ type: 'psu', name: 'Brick S 450', price: 65, level: 3, watts: 450, noise: 32, grade: 'black', small: true },
  pencil500: { type: 'psu', name: 'Pencil Case 500', price: 95, level: 4, special: true, work: true, watts: 500, noise: 50, grade: 'black', small: true, flat: true },
  hush650s: { type: 'psu', name: 'Hush S 650', price: 150, level: 5, watts: 650, noise: 21, grade: 'white', small: true },
  brick850s:{ type: 'psu', name: 'Brick S 850', price: 195, level: 7, watts: 850, noise: 32, grade: 'best', small: true },
  // These lie next to a mini PC, and come with it.
  brick90p: { type: 'psu', name: 'Brick P 90', price: 25, level: 1, watts: 90, noise: 0, grade: 'black', brick: true },
  brick120p: { type: 'psu', name: 'Brick P 120', price: 35, level: 1, watts: 120, noise: 0, grade: 'black', brick: true },
  hearth750: { type: 'psu', name: 'Hearth 750', price: 160, level: 6, watts: 750, noise: 20, grade: 'copper' },
  sorbet850: { type: 'psu', name: 'Sorbet 850', price: 190, level: 6, watts: 850, noise: 18, grade: 'pink' },
  brick1600: { type: 'psu', name: 'Brick 1600', price: 380, level: 9, watts: 1600, noise: 31, grade: 'best' },
  hush850s: { type: 'psu', name: 'Hush S 850', price: 255, level: 9, watts: 850, noise: 22, grade: 'white', small: true },
  brickt300: { type: 'psu', name: 'Brick T 300', price: 50, level: 2, special: true, watts: 300, noise: 21, grade: 'black', small: true },
  sliver500: { type: 'psu', name: 'Sliver 500', price: 185, level: 7, special: true, odd: true, watts: 500, noise: 12, grade: 'copper', small: true },
  bricks1200: { type: 'psu', name: 'Brick S 1200', price: 340, level: 10, special: true, watts: 1200, noise: 33, grade: 'best', small: true },

  puck:     { type: 'cooler', name: 'Puck', price: 20, level: 1, resist: 0.42, height: 47, noise: 38, shape: 'round', tones: ['silver', 'black'] },
  disc:     { type: 'cooler', name: 'Saucer', price: 35, level: 1, resist: 0.36, height: 75, noise: 35, shape: 'flat', tones: ['silver', 'black'] },
  petal:    { type: 'cooler', name: 'Petal', price: 45, level: 2, resist: 0.34, height: 62, noise: 33, shape: 'flower', tones: ['pink', 'silver'] },
  tower:    { type: 'cooler', name: 'Tower', price: 60, level: 2, resist: 0.28, height: 150, noise: 28, shape: 'tower', tones: ['silver', 'black'] },
  arch:     { type: 'cooler', name: 'Archway', price: 75, level: 3, resist: 0.29, height: 134, noise: 26, shape: 'arch', tones: ['black', 'silver'] },
  whisper:  { type: 'cooler', name: 'Whisper Tower', price: 95, level: 4, resist: 0.3, height: 152, noise: 20, shape: 'tower', pair: true, tones: ['white', 'silver'] },
  twin:     { type: 'cooler', name: 'Twin Peak', price: 85, level: 4, resist: 0.25, height: 155, noise: 30, shape: 'dual', tones: ['black', 'silver'] },
  drift240: { type: 'cooler', name: 'Drift 240', price: 110, level: 4, resist: 0.2, height: 55, noise: 27, shape: 'aio', rad: 240, leds: 12, tones: ['black'] },
  drift240p: { type: 'cooler', name: 'Drift 240 Portrait', price: 270, level: 8, special: true, resist: 0.188, height: 55, noise: 25, shape: 'aio', rad: 240, leds: 12, panel: 'sea', white: true, tones: ['white', 'silver'] },
  glacier:  { type: 'cooler', wide: true, name: 'Glacier', price: 110, level: 5, resist: 0.22, height: 165, noise: 27, shape: 'dual', tones: ['silver', 'blue'] },
  monolith: { type: 'cooler', name: 'Monolith', price: 110, level: 5, resist: 0.44, still: 0.62, height: 158, noise: 0, shape: 'fanless', tones: ['black'] },
  // Coolers without a fan of their own. `resist` is what they manage in a gentle breeze from the case, and `still` what is left of that in dead air.
  cairn:    { type: 'cooler', name: 'Cairn', price: 38, level: 3, resist: 0.62, still: 0.9, height: 69, noise: 0, shape: 'lump', tones: ['black'] },
  wreath:   { type: 'cooler', name: 'Wreath', price: 85, level: 5, resist: 0.5, still: 0.74, height: 113, noise: 0, shape: 'wreath', tones: ['brown', 'brass'] },
  menhir:   { type: 'cooler', name: 'Menhir', price: 150, level: 7, resist: 0.34, still: 0.56, height: 158, noise: 0, shape: 'menhir', tones: ['silver', 'grey'] },
  drift280: { type: 'cooler', wide: true, name: 'Drift 280', price: 130, level: 5, resist: 0.19, height: 55, noise: 26, shape: 'aio', rad: 280, leds: 12, white: true, tones: ['white'] },
  drift360: { type: 'cooler', wide: true, name: 'Drift 360', price: 160, level: 6, resist: 0.18, height: 55, noise: 25, shape: 'aio', rad: 360, leds: 16, tones: ['black'] },
  frost:    { type: 'cooler', wide: true, name: 'Frostbite', price: 135, level: 8, resist: 0.21, height: 168, noise: 25, shape: 'dual', leds: 10, tones: ['black', 'grey'] },
  flapjack: { type: 'cooler', name: 'Flapjack', price: 60, level: 5, resist: 0.32, height: 55, noise: 31, shape: 'flat', tones: ['silver', 'black'] },
  coaster:  { type: 'cooler', name: 'Coaster', price: 48, level: 3, special: true, resist: 0.4, height: 37, noise: 25, shape: 'low', tones: ['brown', 'silver'] },
  hairdryer: { type: 'cooler', wide: true, name: 'Hairdryer', price: 70, level: 6, special: true, work: true, resist: 0.27, height: 30, noise: 54, shape: 'server', tones: ['brown', 'silver'] },
  geyser:   { type: 'cooler', wide: true, name: 'Geyser', price: 185, level: 9, special: true, odd: true, resist: 0.185, height: 165, noise: 29, shape: 'geyser', tones: ['black', 'silver'] },
  stubby:   { type: 'cooler', name: 'Stubby Tower', price: 65, level: 4, resist: 0.29, height: 128, noise: 29, shape: 'tower', tones: ['silver', 'black'] },
  thermotower: { type: 'cooler', name: 'Thermometer Tower', price: 95, level: 4, special: true, resist: 0.265, height: 154, noise: 27, shape: 'tower', leds: 4, tones: ['black', 'grey'] },
  frostmax: { type: 'cooler', wide: true, name: 'Frostbite Max', price: 190, level: 10, resist: 0.19, height: 168, noise: 22, shape: 'dual', leds: 10, tones: ['black', 'grey'] },
  // Made for one line of mini PCs each: see `kit` below.
  pipfan:   { type: 'cooler', name: 'Pip blower', price: 22, level: 1, resist: 1.05, height: 30, noise: 33, shape: 'mini', only: 'Pip', tones: ['black', 'brown'] },
  lumpfan:  { type: 'cooler', name: 'Sugarlump blower', price: 18, level: 1, resist: 1.3, height: 30, noise: 30, shape: 'mini', only: 'Sugarlump', tones: ['silver', 'black'] },
  lumpsink: { type: 'cooler', name: 'Sugarlump sink', price: 24, level: 1, resist: 2.4, still: 2.6, height: 30, noise: 0, shape: 'mini', only: 'Sugarlump Still', tones: ['silver'] },
  trivetsink: { type: 'cooler', name: 'Trivet walls', price: 60, level: 1, resist: 0.72, still: 0.78, height: 47, noise: 0, shape: 'mini', only: 'Trivet', tones: ['silver'] },
  teasink:  { type: 'cooler', name: 'Tea Tray sink', price: 14, level: 1, resist: 2.8, still: 3.1, height: 30, noise: 0, shape: 'mini', only: 'Tea Tray', tones: ['black'] },
  purrpads: { type: 'cooler', name: 'Purr plates', price: 45, level: 1, resist: 1.5, height: 30, noise: 12, shape: 'mini', only: 'Purr', tones: ['black', 'silver'] },
  ponyfan:  { type: 'cooler', name: 'Pit Pony blower', price: 34, level: 1, resist: 0.8, height: 47, noise: 36, shape: 'mini', only: 'Pit Pony', tones: ['black', 'brown'] },
  lunchsink: { type: 'cooler', name: 'Lunch Tin fins', price: 32, level: 1, resist: 1.4, still: 1.55, height: 47, noise: 0, shape: 'mini', only: 'Lunch Tin', tones: ['silver'] },
  footfan:  { type: 'cooler', name: 'Footstool blower', price: 40, level: 1, resist: 0.56, height: 47, noise: 31, shape: 'mini', only: 'Footstool', tones: ['black', 'silver'] },
  tidepool: { type: 'cooler', wide: true, name: 'Tidepool loop kit', price: 750, level: 8, resist: 0.18, height: 40, noise: 22, shape: 'loop', rad: 360, loop: true, leds: 14, tones: ['silver', 'black'] },

  // A water loop from separate parts, for full-size cases. A `waterblock` sits on the processor and does nothing by itself. `metal` has to be the same
  // everywhere in one loop. `drag` is how hard it is to push water through a part, and `head` and `slip` say how hard a pump pushes: see flowOf in loop.js.
  // And `bore` the same for the fittings and the tube. `pull` is how many watts each fan's worth of a radiator carries off per degree.
  barnacle: { type: 'cooler', name: 'Barnacle block', price: 45, level: 8, resist: 0.11, height: 40, noise: 0, shape: 'block', waterblock: true, drag: 0.83, metal: 'aluminium', tones: ['silver', 'grey'] },
  limpet:   { type: 'cooler', wide: true, name: 'Limpet block', price: 90, level: 8, resist: 0.08, height: 40, noise: 0, shape: 'block', waterblock: true, drag: 0.58, metal: 'copper', tones: ['black', 'silver'] },
  limpetw:  { type: 'cooler', wide: true, name: 'Limpet block, white', price: 115, level: 9, resist: 0.075, height: 40, noise: 0, shape: 'block', waterblock: true, drag: 0.42, metal: 'copper', leds: 12, white: true, tones: ['white', 'silver'] },
  weir240a: { type: 'rad', drag: 0.2, name: 'Weir Light 240', price: 45, level: 8, rad: 240, pull: 5, noise: 23, metal: 'aluminium', tones: ['black'] },
  weir360a: { type: 'rad', drag: 0.28, name: 'Weir Light 360', price: 75, level: 8, rad: 360, pull: 5, noise: 24, metal: 'aluminium', tones: ['black'] },
  weir240:  { type: 'rad', drag: 0.125, name: 'Weir 240', price: 80, level: 8, rad: 240, pull: 6, noise: 22, metal: 'copper', tones: ['black'] },
  weir280:  { type: 'rad', drag: 0.12, name: 'Weir 280', price: 105, level: 8, rad: 280, pull: 6, noise: 21, metal: 'copper', white: true, tones: ['white'] },
  weir360:  { type: 'rad', drag: 0.17, name: 'Weir 360', price: 150, level: 8, rad: 360, pull: 6, noise: 23, metal: 'copper', tones: ['black'] },
  weir360w: { type: 'rad', drag: 0.17, name: 'Weir 360 White', price: 165, level: 9, rad: 360, pull: 6, noise: 23, metal: 'copper', white: true, tones: ['white'] },
  otter:    { type: 'pump', head: 47.2, slip: 2.23, name: 'Otter pump', price: 50, level: 8, noise: 29, color: 0x23272b, tones: ['black'] },
  manatee:  { type: 'pump', head: 38.8, slip: 1.52, name: 'Manatee pump', price: 95, level: 8, noise: 16, color: 0xc9d1d6, tones: ['silver'] },
  pickle:   { type: 'tank', name: 'Pickle Jar tank', price: 40, level: 8, color: 0x23272b, tones: ['black'] },
  demijohn: { type: 'tank', name: 'Demijohn tank', price: 85, level: 9, color: 0xeef0f2, leds: 10, tones: ['white'] },
  grip13:   { type: 'fits', name: 'Grip fittings, soft 13', price: 45, level: 8, bore: 'soft 13 mm', color: 0xc9d1d6, tones: ['silver'] },
  grip16:   { type: 'fits', name: 'Grip fittings, soft 16', price: 55, level: 8, bore: 'soft 16 mm', color: 0x2c3136, tones: ['black'] },
  collar14: { type: 'fits', name: 'Collar fittings, hard 14', price: 95, level: 8, bore: 'hard 14 mm', hard: true, color: 0xc99a2e, tones: ['brass'] },
  noodle13: { type: 'tube', name: 'Noodle tube 13', price: 15, level: 8, bore: 'soft 13 mm', tones: ['clear'] },
  noodle16: { type: 'tube', name: 'Noodle tube 16', price: 20, level: 8, bore: 'soft 16 mm', thick: true, tones: ['clear'] },
  liquorice16: { type: 'tube', name: 'Liquorice tube 16', price: 24, level: 8, special: true, bore: 'soft 16 mm', thick: true, dark: true, tones: ['black'] },
  icicle14: { type: 'tube', name: 'Icicle tube 14', price: 40, level: 8, bore: 'hard 14 mm', hard: true, tones: ['clear'] },

  dash250:  { type: 'ssd', name: 'Dash 250 GB', price: 30, level: 1, gb: 250, mbs: 3500 },
  dash500:  { type: 'ssd', name: 'Dash 500 GB', price: 45, level: 1, gb: 500, mbs: 3500 },
  dash1000: { type: 'ssd', name: 'Dash 1 TB', price: 75, level: 1, gb: 1000, mbs: 3500 },
  dash2000: { type: 'ssd', name: 'Dash 2 TB', price: 130, level: 2, gb: 2000, mbs: 3500, sink: true },
  dash4000: { type: 'ssd', name: 'Dash 4 TB', price: 280, level: 5, gb: 4000, mbs: 3500, sink: true },
  dash8000: { type: 'ssd', name: 'Dash 8 TB', price: 620, level: 8, gb: 8000, mbs: 3500, sink: true },
  dash16000: { type: 'ssd', name: 'Dash 16 TB', price: 1350, level: 10, gb: 16000, mbs: 3500, sink: true },

  // `mbs` is how fast a drive reads. The big ones need a bay, which the smallest cases do not have, and you can hear them.
  stroll500: { type: 'ssd', name: 'Stroll 500 GB', price: 35, level: 1, gb: 500, mbs: 1800, color: 0xb9a37a },
  stroll1000: { type: 'ssd', name: 'Stroll 1 TB', price: 58, level: 2, gb: 1000, mbs: 1800, color: 0xb9a37a },
  stroll2000: { type: 'ssd', name: 'Stroll 2 TB', price: 98, level: 3, gb: 2000, mbs: 1800, color: 0xb9a37a },
  whippet1000: { type: 'ssd', name: 'Whippet 1 TB', price: 120, level: 4, gb: 1000, mbs: 7000, sink: true, color: 0xb3261e },
  whippet2000: { type: 'ssd', name: 'Whippet 2 TB', price: 205, level: 5, gb: 2000, mbs: 7000, sink: true, color: 0xb3261e },
  whippet4000: { type: 'ssd', name: 'Whippet 4 TB', price: 400, level: 7, gb: 4000, mbs: 7000, sink: true, color: 0xb3261e },
  saluki2000: { type: 'ssd', name: 'Saluki 2 TB', price: 330, level: 9, special: true, gb: 2000, mbs: 14000, sink: true, color: 0x23272b },
  pug2000:  { type: 'ssd', name: 'Pug 2 TB', price: 215, level: 4, special: true, gb: 2000, mbs: 5000, color: 0xc9a77c },
  cellar2:  { type: 'hdd', name: 'Cellar 2 TB', price: 45, level: 3, gives: 'space', rate: 2000, noise: 28, color: 0x3f7f5c },
  cellar4:  { type: 'hdd', name: 'Cellar 4 TB', price: 70, level: 3, gives: 'space', rate: 4000, noise: 29, color: 0x2f6fb0 },
  cellar8:  { type: 'hdd', name: 'Cellar 8 TB', price: 130, level: 5, gives: 'space', rate: 8000, noise: 31, color: 0xc99a2e },
  cellar8q: { type: 'hdd', name: 'Cellar Quiet 8 TB', price: 175, level: 6, gives: 'space', rate: 8000, noise: 20, color: 0x8fa396 },
  cellar16: { type: 'hdd', name: 'Cellar 16 TB', price: 260, level: 8, gives: 'space', rate: 16000, noise: 33, color: 0xb3261e },
  cellar30: { type: 'hdd', name: 'Cellar 30 TB', price: 620, level: 10, special: true, gives: 'space', rate: 30000, noise: 34, color: 0x6a4bd6 },
  pantry2:  { type: 'hdd', name: 'Pantry 2 TB', price: 115, level: 3, special: true, flat: true, gives: 'space', rate: 2000, noise: 0, color: 0x5fae8a },
  // Small screens for the back wall of a case, `wide` and `high` in millimetres.
  postcard: { type: 'screen', name: 'Postcard', price: 55, level: 5, wide: 80, high: 60, color: 0x1b1f23, tones: ['black'] },
  postcardw: { type: 'screen', name: 'Postcard White', price: 62, level: 6, wide: 80, high: 60, color: 0xf0f2f1, tones: ['white'] },
  billboard: { type: 'screen', name: 'Billboard', price: 140, level: 7, wide: 108, high: 72, color: 0x2c3136, tones: ['black', 'grey'] },
  noticeboard: { type: 'screen', name: 'Noticeboard', price: 175, level: 8, special: true, wide: 168, high: 52, drop: 0.53, color: 0xb98652, tones: ['wood', 'brown'] },

  // `room` is the inside of a smaller case: its top, bottom and front, as models.js measures them. `depth` is where the glass sits.
  // `thick` is the thickest card it takes, and `thickBig` what is left of that under a standard power supply. `places` are its fan mounts.
  // A `shape` of its own means the card hangs on a riser: a `console` has it under the board, a `sandwich` behind it.
  // In a sandwich the wall between the two halves moves, and `wall` is what a cooler and a card share.
  // `air` is how much heat the bare case traps, `hush` how much noise it soaks up, `maxRad` the longest radiator it holds.
  crate:    { type: 'case', name: 'Crate', price: 65, level: 1, plainBack: true, maxGpu: 300, maxCooler: 160, maxRad: 0, look: 1, air: 0.06, hush: 0, front: 'office', color: 0xd9d0ba, tones: ['beige'] },
  harbor:   { type: 'case', name: 'Harbor', price: 95, level: 2, maxGpu: 360, maxCooler: 170, maxRad: 280, look: 2, air: 0.055, hush: 0, front: 'panel', color: 0x35607a, tones: ['blue'] },
  ember:    { type: 'case', name: 'Coral', price: 95, level: 3, maxGpu: 360, maxCooler: 170, maxRad: 280, look: 2, air: 0.055, hush: 0, opens: true, front: 'mesh', color: 0xc2453a, tones: ['red'] },
  gust:     { type: 'case', name: 'Gust', price: 120, level: 3, maxGpu: 365, maxCooler: 170, maxRad: 360, look: 2, air: 0.04, hush: 0, opens: true, front: 'mesh', color: 0x23272b, tones: ['black'] },
  cocoon:   { type: 'case', name: 'Cocoon', price: 145, level: 4, maxGpu: 350, maxCooler: 168, maxRad: 280, look: 2, air: 0.07, hush: 5, front: 'padded', color: 0x454c50, tones: ['grey', 'black'] },
  walnut:   { type: 'case', name: 'Walnut', price: 190, level: 5, maxGpu: 355, maxCooler: 168, maxRad: 280, look: 3, air: 0.055, hush: 2, front: 'wood', color: 0x24211f, tones: ['wood', 'black', 'brass'] },
  peony:    { type: 'case', name: 'Peony', price: 160, level: 5, maxGpu: 360, maxCooler: 170, maxRad: 360, look: 3, air: 0.05, hush: 0, opens: true, front: 'mesh', color: 0xf0a3bf, tones: ['pink'] },
  arctic:   { type: 'case', name: 'Arctic', price: 175, level: 5, maxGpu: 365, maxCooler: 170, maxRad: 360, look: 3, air: 0.045, hush: 0, front: 'smoked', color: 0xf1f4f6, tones: ['white'] },
  tangerine:{ type: 'case', name: 'Tangerine', price: 130, level: 4, maxGpu: 360, maxCooler: 170, maxRad: 360, look: 2, air: 0.045, hush: 0, opens: true, front: 'mesh', color: 0xe8792b, tones: ['orange'] },
  bramble:  { type: 'case', name: 'Bramble', price: 85, level: 2, size: 'mATX', room: [2.65, -2, 1.85], maxGpu: 345, maxCooler: 165, maxRad: 240, look: 2, air: 0.05, hush: 0, opens: true, front: 'mesh', color: 0x1f2429, tones: ['black'] },
  meringue: { type: 'case', name: 'Meringue', price: 135, level: 5, size: 'mATX', room: [2.65, -2, 1.85], maxGpu: 345, maxCooler: 165, maxRad: 280, look: 3, air: 0.052, hush: 0, front: 'smoked', color: 0xf3f1ea, tones: ['white'] },
  lantern:  { type: 'case', name: 'Lantern', price: 165, level: 6, size: 'mATX', room: [2.65, -2, 1.85], maxGpu: 345, maxCooler: 165, maxRad: 280, look: 3, air: 0.055, hush: 3, front: 'wood', color: 0x2a2320, tones: ['wood', 'black', 'brass'] },
  breadbox: { type: 'case', name: 'Breadbox', price: 70, level: 3, size: 'ITX', room: [2.45, -1.75, 1.05], depth: 0.95, thick: 68, thickBig: 52, places: ['fan1'], maxGpu: 262, maxCooler: 135, maxRad: 0, look: 1, air: 0.068, hush: 0, front: 'panel', color: 0x8b979f, plainBack: true, tones: ['grey'] },
  satchel:  { type: 'case', name: 'Satchel', price: 130, level: 5, size: 'ITX', room: [2.45, -1.46, 1.3], thick: 65, thickBig: 42, places: ['fan1', 'fan3'], handle: true, maxGpu: 305, maxCooler: 155, maxRad: 240, look: 2, air: 0.06, hush: 0, opens: true, front: 'mesh', color: 0x202529, tones: ['black'] },
  pebble:   { type: 'case', name: 'Pebble', price: 185, level: 7, size: 'ITX', room: [2.45, -1.46, 1.3], small: true, thick: 65, places: ['fan1', 'fan3'], maxGpu: 305, maxCooler: 155, maxRad: 240, look: 3, air: 0.062, hush: 2, front: 'smoked', color: 0xf1f3f2, tones: ['white'] },
  thimble:  { type: 'case', name: 'Thimble', price: 240, level: 9, size: 'ITX', room: [2.45, -1.55, 1.3], small: true, thick: 78, places: ['fan1', 'fan3'], maxGpu: 332, maxCooler: 155, maxRad: 240, look: 3, air: 0.056, hush: 2, front: 'wood', color: 0xb9c0c3, tones: ['silver', 'wood'] },
  letterbox: { type: 'case', name: 'Letterbox', price: 75, level: 3, special: true, size: 'ITX', shape: 'console', small: true, thick: 40, places: [], maxGpu: 185, maxCooler: 63, maxRad: 0, look: 1, air: 0.075, hush: 0, front: 'slot', color: 0x2b2f33, tones: ['black'] },
  paperboat: { type: 'case', name: 'Paper Boat', price: 150, level: 5, special: true, odd: true, size: 'ITX', room: [2.45, -1.46, 1.3], small: true, thick: 45, places: ['fan1', 'fan3'], maxGpu: 184, maxCooler: 140, maxRad: 0, look: 3, air: 0.058, hush: 0, front: 'folded', color: 0xf07a2b, tones: ['orange'] },
  birdhouse: { type: 'case', name: 'Birdhouse', price: 165, level: 6, special: true, odd: true, size: 'ITX', room: [2.45, -1.55, 1.3], small: true, thick: 70, places: ['fan1', 'fan3'], maxGpu: 300, maxCooler: 155, maxRad: 0, look: 3, air: 0.06, hush: 3, front: 'timber', color: 0xcaa06a, tones: ['wood'] },
  bakingtray: { type: 'case', name: 'Baking Tray', price: 140, level: 6, special: true, work: true, size: 'ITX', shape: 'tray', small: true, places: [], maxGpu: 0, maxCooler: 38, maxRam: 35, maxRad: 0, look: 1, air: 0.07, hush: 0, front: 'rack', color: 0x8b979f, tones: ['silver'] },
  bottomdrawer: { type: 'case', name: 'Bottom Drawer', price: 210, level: 7, special: true, work: true, maxGpu: 340, maxCooler: 148, maxRad: 360, look: 2, air: 0.045, hush: 0, front: 'rack', color: 0x2b2f33, tones: ['black', 'silver'] },

  paperback: { type: 'case', name: 'Paperback', price: 105, level: 4, size: 'ITX', shape: 'console', small: true, thick: 52, places: [], maxGpu: 320, maxCooler: 63, maxRad: 0, look: 2, air: 0.072, hush: 0, front: 'panel', color: 0x24282c, tones: ['black'] },
  mantel:   { type: 'case', name: 'Mantel', price: 215, level: 7, size: 'ITX', shape: 'console', small: true, thick: 57, places: [], maxGpu: 335, maxCooler: 70, maxRad: 0, look: 3, air: 0.066, hush: 3, front: 'wood', color: 0x2b2d30, tones: ['wood', 'black'] },
  toastie:  { type: 'case', name: 'Toastie', price: 175, level: 6, size: 'ITX', shape: 'sandwich', small: true, thick: 68, wall: 115, places: [], maxGpu: 322, maxCooler: 75, maxRad: 0, look: 2, air: 0.062, hush: 0, front: 'mesh', color: 0xb9c0c3, tones: ['silver'] },
  panino:   { type: 'case', name: 'Panino', price: 240, level: 8, size: 'ITX', shape: 'sandwich', small: true, thick: 72, wall: 122, places: [], maxGpu: 322, maxCooler: 77, maxRad: 0, look: 3, air: 0.058, hush: 1, front: 'wood', color: 0xeff1f0, tones: ['white', 'wood'] },

  domino:   { type: 'case', name: 'Domino', price: 110, level: 4, size: 'mATX', room: [2.65, -2, 1.85], maxGpu: 345, maxCooler: 165, maxRad: 240, look: 2, air: 0.053, hush: 0, opens: true, front: 'dots', color: 0x1d2125, tones: ['black', 'white'] },
  radiogram: { type: 'case', name: 'Radiogram', price: 185, level: 6, maxGpu: 350, maxCooler: 168, maxRad: 280, look: 3, air: 0.058, hush: 3, front: 'radio', color: 0x4a3020, tones: ['brown', 'brass', 'wood'] },
  hedgerow: { type: 'case', name: 'Hedgerow', price: 170, level: 7, maxGpu: 360, maxCooler: 170, maxRad: 360, look: 3, air: 0.042, hush: 0, opens: true, front: 'slats', color: 0x2f5d43, tones: ['green', 'brass'] },
  bookshelf: { type: 'case', name: 'Bookshelf', price: 80, level: 2, special: true, maxGpu: 340, maxCooler: 160, maxRad: 280, look: 2, air: 0.055, hush: 0, opens: true, front: 'books', color: 0xe9e2d0, tones: ['white', 'red'] },
  sandcastle: { type: 'case', name: 'Sandcastle', price: 60, level: 4, special: true, odd: true, size: 'ITX', room: [2.45, -1.46, 1.3], small: true, thick: 45, places: ['fan1', 'fan3'], maxGpu: 184, maxCooler: 140, maxRad: 0, look: 2, air: 0.062, hush: 0, front: 'sand', color: 0xe3c48a, tones: ['yellow'] },
  aquarium: { type: 'case', name: 'Aquarium', price: 195, level: 6, special: true, maxGpu: 365, maxCooler: 168, maxRad: 360, look: 3, air: 0.05, hush: 0, front: 'glass', color: 0xeef2f3, tones: ['white', 'blue'] },
  pictureframe: { type: 'case', name: 'Picture Frame', price: 170, level: 7, special: true, odd: true, size: 'ITX', shape: 'console', small: true, thick: 54, places: [], maxGpu: 330, maxCooler: 68, maxRad: 0, look: 3, air: 0.034, hush: 0, front: 'gilt', color: 0x2a2320, tones: ['black', 'brass'] },
  bandstand: { type: 'case', name: 'Bandstand', price: 180, level: 7, special: true, odd: true, size: 'mATX', room: [2.65, -2, 1.85], maxGpu: 345, maxCooler: 165, maxRad: 280, look: 3, air: 0.05, hush: 0, front: 'stage', color: 0x2f5d43, tones: ['green', 'white'] },
  goldfish: { type: 'case', name: 'Goldfish Bowl', price: 185, level: 7, special: true, maxGpu: 360, maxCooler: 168, maxRad: 360, look: 3, air: 0.052, hush: 0, front: 'bowl', color: 0xdfe6ea, tones: ['silver', 'orange'] },
  windmill: { type: 'case', name: 'Windmill', price: 215, level: 8, special: true, maxGpu: 370, maxCooler: 172, maxRad: 360, look: 3, air: 0.032, hush: 0, opens: true, front: 'sails', color: 0xf0ead9, tones: ['white', 'red'] },
  lagoon:   { type: 'case', name: 'Lagoon', price: 215, level: 8, size: 'ITX', room: [2.45, -1.46, 1.3], small: true, thick: 68, places: ['fan1', 'fan3'], maxGpu: 310, maxCooler: 155, maxRad: 240, look: 3, air: 0.056, hush: 0, opens: true, front: 'slats', color: 0x1f7f86, tones: ['cyan', 'silver'] },
  moonrise: { type: 'case', name: 'Moonrise', price: 265, level: 9, maxGpu: 370, maxCooler: 172, maxRad: 360, look: 3, air: 0.04, hush: 2, front: 'moon', color: 0xeef0f2, tones: ['white', 'silver'] },
  // Mini PCs, sold as kits. What is in `kit` comes with the case, and a board or a chip that does stays in it. They have a power brick
  // on the table, take laptop memory, and have no room for a graphics card. `mini` says which of the two sizes it is.
  bentoe:   { type: 'case', name: 'Bento E1', price: 135, level: 2, size: 'ITX', mini: 'cube', kit: { psu: 'brick120p', board: 'bentoeb' }, places: [], maxGpu: 0, maxCooler: 47, maxRad: 0, look: 2, air: 0.08, hush: 0, front: 'kit', color: 0x23272b, tones: ['black', 'red'] },
  bentok:   { type: 'case', name: 'Bento K1', price: 210, level: 5, size: 'ITX', mini: 'cube', kit: { psu: 'brick120p', board: 'bentokb' }, places: [], maxGpu: 0, maxCooler: 47, maxRad: 0, look: 3, air: 0.075, hush: 0, front: 'kit', color: 0xeceae2, tones: ['white', 'wood'] },
  pip3:     { type: 'case', name: 'Pip 3', price: 195, level: 3, size: 'ITX', mini: 'palm', kit: { psu: 'brick90p', board: 'pipb', cpu: 'pipc3', cooler: 'pipfan' }, places: [], maxGpu: 0, maxCooler: 30, maxRad: 0, look: 2, air: 0.12, hush: 0, front: 'kit', color: 0x3a4249, tones: ['grey', 'black'] },
  pip5:     { type: 'case', name: 'Pip 5', price: 345, level: 5, size: 'ITX', mini: 'palm', kit: { psu: 'brick90p', board: 'pipb', cpu: 'pipc5', cooler: 'pipfan' }, places: [], maxGpu: 0, maxCooler: 30, maxRad: 0, look: 2, air: 0.12, hush: 0, front: 'kit', color: 0xb9c0c3, tones: ['silver', 'black'] },
  pip7:     { type: 'case', name: 'Pip 7', price: 640, level: 8, size: 'ITX', mini: 'palm', kit: { psu: 'brick90p', board: 'pipb', cpu: 'pipc7', cooler: 'pipfan' }, places: [], maxGpu: 0, maxCooler: 30, maxRad: 0, look: 3, air: 0.11, hush: 0, front: 'kit', color: 0x2f5d43, tones: ['green', 'brass'] },
  lump:     { type: 'case', name: 'Sugarlump', price: 165, level: 2, size: 'ITX', mini: 'palm', kit: { psu: 'brick90p', board: 'lumpb', cpu: 'lumpc', cooler: 'lumpfan' }, places: [], maxGpu: 0, maxCooler: 30, maxRad: 0, look: 2, air: 0.12, hush: 0, front: 'kit', color: 0xf4f3ee, tones: ['white'] },
  lumpstill: { type: 'case', name: 'Sugarlump Still', price: 230, level: 4, size: 'ITX', mini: 'palm', kit: { psu: 'brick90p', board: 'lumpb', cpu: 'lumpcs', cooler: 'lumpsink' }, places: [], maxGpu: 0, maxCooler: 30, maxRad: 0, look: 3, air: 0.1, hush: 2, front: 'kit', color: 0x59636b, tones: ['grey', 'silver'] },
  teatray:  { type: 'case', name: 'Tea Tray', price: 110, level: 2, special: true, size: 'ITX', mini: 'palm', kit: { psu: 'brick90p', board: 'teab', cpu: 'teac', cooler: 'teasink' }, places: [], maxGpu: 0, maxCooler: 30, maxRad: 0, look: 1, air: 0.12, hush: 0, front: 'kit', color: 0x2f3438, tones: ['black'] },
  purr:     { type: 'case', name: 'Purr', price: 480, level: 6, special: true, odd: true, size: 'ITX', mini: 'palm', kit: { psu: 'brick90p', board: 'purrb', cpu: 'purrc', cooler: 'purrpads' }, places: [], maxGpu: 0, maxCooler: 30, maxRad: 0, look: 3, air: 0.11, hush: 1, front: 'kit', color: 0xd9a06a, tones: ['orange', 'white'] },
  trivet:   { type: 'case', name: 'Trivet', price: 330, level: 7, special: true, odd: true, size: 'ITX', mini: 'cube', kit: { psu: 'brick120p', board: 'trivetb', cooler: 'trivetsink' }, places: [], maxGpu: 0, maxCooler: 47, maxRad: 0, look: 3, air: 0.06, hush: 2, front: 'kit', color: 0xb9c0c3, tones: ['silver'] },
  pitpony:  { type: 'case', name: 'Pit Pony', price: 690, level: 8, special: true, odd: true, size: 'ITX', mini: 'cube', kit: { psu: 'brick120p', board: 'ponyb', cpu: 'ponyc', cooler: 'ponyfan' }, places: [], maxGpu: 0, maxCooler: 47, maxRad: 0, look: 2, air: 0.07, hush: 0, front: 'kit', color: 0x3a4249, tones: ['grey', 'orange'] },
  lunchtin: { type: 'case', name: 'Lunch Tin', price: 420, level: 6, special: true, odd: true, size: 'ITX', mini: 'cube', kit: { psu: 'brick120p', board: 'lunchb', cpu: 'lunchc', cooler: 'lunchsink' }, places: [], maxGpu: 0, maxCooler: 47, maxRad: 0, look: 2, air: 0.08, hush: 2, front: 'kit', color: 0x4f7ea8, tones: ['blue', 'silver'] },
  footstool: { type: 'case', name: 'Footstool', price: 760, level: 7, special: true, odd: true, size: 'ITX', mini: 'cube', kit: { psu: 'brick120p', board: 'footb', cpu: 'footc', cooler: 'footfan' }, places: [], maxGpu: 0, maxCooler: 47, maxRad: 0, look: 3, air: 0.07, hush: 2, front: 'kit', color: 0x8a3b35, tones: ['red', 'wood'] },
  // What is inside those. None of it is for sale by itself. `rows` are the sockets on the back: see ports.js.
  bentoeb:  { type: 'board', name: 'Bento E1 board', price: 0, level: 1, made: true, mini: 'cube', socket: 'E1', ram: 'DDR4 SO-DIMM', size: 'ITX', fans: 0, rgb: 0, argb: 0, rows: ['j', 'vh', 'uu', 'uu', 'lg'], color: 0x1b4a34, tones: ['green'], about: 'mini PC board' },
  bentokb:  { type: 'board', name: 'Bento K1 board', price: 0, level: 1, made: true, mini: 'cube', socket: 'K1', ram: 'DDR5 SO-DIMM', size: 'ITX', fans: 0, rgb: 0, argb: 0, wifi: 1200, rows: ['j', 'dh', 'uu', 'cu', 'lg'], color: 0x1d2125, tones: ['black'], about: 'mini PC board' },
  pipb:     { type: 'board', name: 'Pip board', price: 0, level: 1, made: true, mini: 'palm', socket: 'soldered', ram: 'DDR5 SO-DIMM', size: 'ITX', fans: 0, rgb: 0, argb: 0, wifi: 1200, rows: ['j', 'dh', 'uu', 'cl'], color: 0x1f3f6b, tones: ['blue'], about: 'mini PC board' },
  lumpb:    { type: 'board', name: 'Sugarlump board', price: 0, level: 1, made: true, mini: 'palm', socket: 'soldered', ram: 'DDR4 SO-DIMM', size: 'ITX', fans: 0, rgb: 0, argb: 0, wifi: 600, rows: ['j', 'hh', 'uu', 'lu'], color: 0x1d2125, tones: ['black'], about: 'mini PC board' },
  teab:     { type: 'board', name: 'Tea Tray board', price: 0, level: 1, made: true, mini: 'palm', socket: 'soldered', ram: 'DDR4 SO-DIMM', size: 'ITX', fans: 0, rgb: 0, argb: 0, rows: ['j', 'dd', 'uu', 'lu'], color: 0x1b4a34, tones: ['green'], about: 'mini PC board' },
  purrb:    { type: 'board', name: 'Purr board', price: 0, level: 1, made: true, mini: 'palm', socket: 'soldered', ram: 'DDR5 SO-DIMM', size: 'ITX', fans: 0, rgb: 0, argb: 0, wifi: 2400, rows: ['j', 'ch', 'uu', 'lu'], color: 0x3a2a20, tones: ['brown'], about: 'mini PC board' },
  trivetb:  { type: 'board', name: 'Trivet board', price: 0, level: 1, made: true, mini: 'cube', socket: 'K1', ram: 'DDR5 SO-DIMM', size: 'ITX', fans: 0, rgb: 0, argb: 0, wifi: 1200, rows: ['j', 'dh', 'uu', 'uu', 'lg'], color: 0x1d2125, tones: ['black'], about: 'mini PC board' },
  ponyb:    { type: 'board', name: 'Pit Pony board', price: 0, level: 1, made: true, mini: 'cube', socket: 'soldered', ram: 'DDR5 SO-DIMM', size: 'ITX', fans: 0, rgb: 0, argb: 0, wifi: 1200, rows: ['j', 'ch', 'uu', 'll', 'll'], color: 0x1f3f6b, tones: ['blue'], about: 'mini PC board' },
  lunchb:   { type: 'board', name: 'Lunch Tin board', price: 0, level: 1, made: true, mini: 'cube', socket: 'soldered', ram: 'DDR4 SO-DIMM', size: 'ITX', fans: 0, rgb: 0, argb: 0, wifi: 600, rows: ['j', 'dh', 'uu', 'll', 'ug'], color: 0x1b4a34, tones: ['green'], about: 'mini PC board' },
  footb:    { type: 'board', name: 'Footstool board', price: 0, level: 1, made: true, mini: 'cube', socket: 'soldered', ram: 'DDR5 SO-DIMM', size: 'ITX', fans: 0, rgb: 0, argb: 0, wifi: 2400, rows: ['j', 'dh', 'uu', 'cu', 'lg'], color: 0x1d2125, tones: ['black'], about: 'mini PC board' },
  lunchc:   { type: 'cpu', name: 'Lunch Tin chip', price: 0, level: 1, made: true, socket: 'soldered', cores: 8, speed: 135, watts: 20, graphics: 16, about: 'draws a plain picture' },
  footc:    { type: 'cpu', name: 'Footstool chip', price: 0, level: 1, made: true, socket: 'soldered', cores: 6, speed: 195, watts: 85, graphics: 74, about: 'draws its own picture, and well' },
  teac:     { type: 'cpu', name: 'Tea Tray chip', price: 0, level: 1, made: true, socket: 'soldered', cores: 2, speed: 62, watts: 8, graphics: 12, about: 'draws a plain picture' },
  purrc:    { type: 'cpu', name: 'Purr chip', price: 0, level: 1, made: true, socket: 'soldered', cores: 8, speed: 138, watts: 15, graphics: 26, about: 'draws its own picture' },
  ponyc:    { type: 'cpu', name: 'Pit Pony chip', price: 0, level: 1, made: true, socket: 'soldered', cores: 14, speed: 205, watts: 60, graphics: 24, about: 'draws its own picture' },
  pipc3:    { type: 'cpu', name: 'Pip 3 chip', price: 0, level: 1, made: true, socket: 'soldered', cores: 4, speed: 105, watts: 15, graphics: 20, about: 'draws its own picture' },
  pipc5:    { type: 'cpu', name: 'Pip 5 chip', price: 0, level: 1, made: true, socket: 'soldered', cores: 8, speed: 150, watts: 28, graphics: 33, about: 'draws its own picture' },
  pipc7:    { type: 'cpu', name: 'Pip 7 chip', price: 0, level: 1, made: true, socket: 'soldered', cores: 12, speed: 190, watts: 45, graphics: 48, about: 'draws its own picture, and well' },
  lumpc:    { type: 'cpu', name: 'Sugarlump chip', price: 0, level: 1, made: true, socket: 'soldered', cores: 4, speed: 95, watts: 15, graphics: 15, about: 'draws a plain picture' },
  lumpcs:   { type: 'cpu', name: 'Sugarlump Still chip', price: 0, level: 1, made: true, socket: 'soldered', cores: 4, speed: 80, watts: 10, graphics: 12, about: 'draws a plain picture' },
  midnightoil: { type: 'case', name: 'Midnight Oil', price: 340, level: 10, maxGpu: 375, maxCooler: 175, maxRad: 360, look: 3, air: 0.038, hush: 4, front: 'moon', color: 0x1a1c22, tones: ['black', 'brass'] },

  whiff:    { type: 'fan', name: 'Whiff fan', price: 10, level: 1, air: 1, noise: 27, blades: 7, color: 0x3a4249, tones: ['black'] },
  breeze:   { type: 'fan', name: 'Breeze fan', price: 18, level: 2, air: 1.2, noise: 22, blades: 9, color: 0xdfe4e6, frame: 0xeef0f0, tones: ['white'] },
  gale:     { type: 'fan', name: 'Gale fan', price: 26, level: 3, air: 1.9, noise: 32, blades: 9, color: 0xb3261e, tones: ['red', 'black'] },
  moth:     { type: 'fan', name: 'Moth fan', price: 32, level: 4, air: 1.1, noise: 14, blades: 7, ring: true, color: 0x8fa396, frame: 0x565f5a, tones: ['grey', 'green'] },
  aurora:   { type: 'fan', name: 'Halo fan', price: 40, level: 4, air: 1.4, noise: 20, blades: 7, leds: 16, plug: 5, color: 0x3a4249, tones: ['black'] },
  auroraw:  { type: 'fan', name: 'Halo fan, white', price: 42, level: 5, air: 1.4, noise: 20, blades: 7, leds: 16, plug: 5, color: 0xe6eaec, frame: 0xf2f4f4, tones: ['white'] },
  prism:    { type: 'fan', name: 'Prism fan', price: 58, level: 7, air: 1.5, noise: 21, blades: 9, ring: true, leds: 40, plug: 5, color: 0x3a4249, tones: ['black', 'silver'] },

  blush:    { type: 'fan', name: 'Blush fan', price: 28, level: 4, air: 1.3, noise: 21, blades: 9, color: 0xf08fb4, frame: 0xf6dfe6, tones: ['pink', 'white'] },
  tundra:   { type: 'fan', name: 'Tundra fan', price: 48, level: 6, air: 2, noise: 25, blades: 9, ring: true, color: 0xc9d1d6, frame: 0xf2f4f4, tones: ['white', 'silver'] },
  barrel:   { type: 'fan', name: 'Barrel fan', price: 45, level: 7, special: true, air: 2.2, noise: 28, blades: 7, deep: 0.33, color: 0x8b979f, frame: 0x3a4249, tones: ['grey', 'black'] },
  somersault: { type: 'fan', name: 'Somersault fan', price: 34, level: 5, special: true, air: 1.15, noise: 21, blades: 9, back: true, color: 0xf0b429, frame: 0xf2f4f4, tones: ['yellow', 'white'] },

  lichen:   { type: 'fan', name: 'Lichen fan', price: 30, level: 5, air: 1.3, noise: 20, blades: 9, color: 0x6f9a63, frame: 0xe6ebdf, tones: ['green', 'white'] },
  owl:      { type: 'fan', name: 'Owl fan', price: 62, level: 8, air: 1.9, noise: 16, blades: 9, ring: true, color: 0x7a5236, frame: 0x2a2320, tones: ['brown', 'black'] },
  sparkler: { type: 'fan', name: 'Sparkler fan', price: 78, level: 9, air: 1.8, noise: 20, blades: 9, ring: true, leds: 48, plug: 5, color: 0x23272b, tones: ['black', 'silver'] },

  dots:     { type: 'strip', name: 'Dot strip', price: 8, level: 2, leds: 10, plug: 12, length: 300 },
  glowline: { type: 'strip', name: 'Glowline strip', price: 18, level: 3, leds: 28, plug: 5, length: 400 },
  silk:     { type: 'strip', name: 'Silk strip', price: 30, level: 5, leds: 44, plug: 5, length: 430 },
  aurorastrip: { type: 'strip', name: 'Aurora strip', price: 46, level: 7, leds: 60, plug: 5, length: 430 },
  candle:   { type: 'strip', name: 'Candle strip', price: 12, level: 4, leds: 12, plug: 12, length: 400 },
  milky:    { type: 'strip', name: 'Milky strip', price: 68, level: 9, leds: 80, plug: 5, length: 430 },
  hub:      { type: 'hub', name: 'Light hub', price: 28, level: 3 },

  sleeveb:  { type: 'sleeve', name: 'Black cable set', price: 25, level: 2, color: 0x1b1f23, tones: ['black'] },
  sleevew:  { type: 'sleeve', name: 'White cable set', price: 28, level: 3, color: 0xf0f1ee, tones: ['white'] },
  sleever:  { type: 'sleeve', name: 'Red cable set', price: 28, level: 3, color: 0xb3261e, tones: ['red'] },
  sleevep:  { type: 'sleeve', name: 'Pink cable set', price: 30, level: 4, color: 0xf08fb4, tones: ['pink'] },
  sleevec:  { type: 'sleeve', name: 'Copper cable set', price: 32, level: 4, color: 0xa8703c, tones: ['brown', 'brass'] },
  sleevel:  { type: 'sleeve', name: 'Violet cable set', price: 30, level: 5, color: 0x6a4bd6, tones: ['violet'] },
  sleevef:  { type: 'sleeve', name: 'Green cable set', price: 30, level: 5, color: 0x3f7f5c, tones: ['green'] },
  sleeveo:  { type: 'sleeve', name: 'Sea blue cable set', price: 32, level: 7, color: 0x1f9aa8, tones: ['cyan'] },
  sleeveg:  { type: 'sleeve', name: 'Lit cable set', price: 65, level: 6, leds: 108, lit: true, color: 0xe6eaec, tones: ['white'] },

  // What goes in front of the PC. `kb` is how a keyboard is made: see keyboards.js. `grams` is what the hand or the head has to carry.
  clatter:  { type: 'keyboard', name: 'Clatter 104', price: 24, level: 1, tones: ['black'], kb: { size: 'full', case: 'plastic', mount: 'tray', plate: 'steel', switch: 'dome', caps: 'thin', colour: 'soot', mods: [] } },
  murmur:   { type: 'keyboard', name: 'Murmur 104', price: 58, level: 2, tones: ['white'], kb: { size: 'full', case: 'plastic', mount: 'tray', plate: 'fr4', switch: 'slippers', caps: 'flat', colour: 'milk', mods: ['stabs', 'foam'] } },
  quickstep:{ type: 'keyboard', name: 'Quickstep', price: 75, level: 2, tones: ['black'], kb: { size: 'tkl', case: 'plastic', mount: 'tray', plate: 'steel', switch: 'cricket', caps: 'thin', colour: 'nightbus', mods: ['stabs'] } },
  biscuit:  { type: 'keyboard', name: 'Biscuit 60', price: 85, level: 3, tones: ['white', 'brown'], kb: { size: 'k60', case: 'plastic', mount: 'tray', plate: 'fr4', switch: 'custard', caps: 'flat', colour: 'oatmeal', mods: ['stabs', 'foam'] } },
  rook:     { type: 'keyboard', name: 'Rook 75', price: 145, level: 5, tones: ['black', 'grey'], kb: { size: 'k75', case: 'aluminium', mount: 'gasket', plate: 'aluminium', switch: 'pebbledash', caps: 'thick', colour: 'soot', mods: ['stabs', 'lube', 'foam'] } },
  harpsichord: { type: 'keyboard', name: 'Harpsichord', price: 210, level: 7, tones: ['wood', 'white'], kb: { size: 'full', case: 'wood', mount: 'gasket', plate: 'brass', switch: 'stapler', caps: 'tall', colour: 'hedge', mods: ['stabs', 'lube', 'foam'] } },
  crumb:    { type: 'keyboard', name: 'Crumb 40', price: 68, level: 3, tones: ['black', 'yellow'], kb: { size: 'k40', case: 'plastic', mount: 'tray', plate: 'fr4', switch: 'custard', caps: 'flat', colour: 'nightbus', mods: ['stabs'] } },
  muffin:   { type: 'keyboard', name: 'Muffin Tin 40', price: 165, level: 6, tones: ['white', 'silver'], kb: { size: 'g40', case: 'aluminium', mount: 'gasket', plate: 'aluminium', switch: 'pebbledash', caps: 'flat', colour: 'milk', mods: ['stabs', 'lube', 'foam'] } },
  sardine:  { type: 'keyboard', name: 'Sardine 96', price: 120, level: 4, special: true, tones: ['blue', 'white'], kb: { size: 'k96', case: 'aluminium', mount: 'gasket', plate: 'poly', switch: 'custard', caps: 'thick', colour: 'lagoon', mods: ['stabs', 'foam'] } },
  swallowtail: { type: 'keyboard', name: 'Swallowtail', price: 190, level: 6, special: true, tones: ['black', 'blue'], kb: { size: 'alice', case: 'aluminium', mount: 'gasket', plate: 'aluminium', switch: 'treacle', caps: 'tall', colour: 'nightbus', mods: ['stabs', 'lube', 'foam'] } },
  doorbell: { type: 'keyboard', name: 'Doorbell 3', price: 30, level: 2, special: true, tones: ['black', 'orange'], kb: { size: 'k3', case: 'plastic', mount: 'tray', plate: 'fr4', switch: 'pebbledash', caps: 'thin', colour: 'soot', mods: [] } },
  roadmap:  { type: 'keyboard', name: 'Road Map', price: 42, level: 3, special: true, tones: ['grey'], kb: { size: 'k60', case: 'cloth', mount: 'tray', plate: 'fr4', switch: 'dome', caps: 'flat', colour: 'soot', mods: ['stabs'] } },
  wishbone: { type: 'keyboard', name: 'Wishbone', price: 260, level: 6, special: true, tones: ['white', 'green'], kb: { size: 'halves', case: 'aluminium', mount: 'gasket', plate: 'aluminium', switch: 'slippers', caps: 'flat', colour: 'hedge', mods: ['stabs', 'lube', 'foam'] } },
  cradle:   { type: 'keyboard', name: 'Cradle', price: 390, level: 8, special: true, tones: ['black', 'grey'], kb: { size: 'wells', case: 'bowls', mount: 'gasket', plate: 'poly', switch: 'treacle', caps: 'tall', colour: 'soot', mods: ['stabs', 'lube', 'foam'] } },
  custom:   { type: 'keyboard', name: 'Custom keyboard', price: 60, level: 1, made: true, tones: ['white'], kb: { size: 'k65', case: 'plastic', mount: 'tray', plate: 'steel', switch: 'custard', caps: 'thin', colour: 'oatmeal', mods: [] } },

  dormouse: { type: 'mouse', form: 'office', name: 'Dormouse', price: 14, level: 1, grams: 88, quiet: true, color: 0x3a4249, tones: ['black'] },
  wren:     { type: 'mouse', form: 'travel', name: 'Wren', price: 38, level: 2, grams: 76, wireless: true, color: 0xeef0f0, tones: ['white'] },
  gnat:     { type: 'mouse', form: 'comb', name: 'Gnat', price: 65, level: 3, grams: 52, color: 0x23272b, tones: ['black'] },
  badger:   { type: 'mouse', form: 'upright', name: 'Badger', price: 58, level: 3, grams: 128, upright: true, color: 0x565f5a, tones: ['grey'] },
  tortoise: { type: 'mouse', form: 'ball', name: 'Tortoise', price: 72, level: 4, grams: 170, ball: true, upright: true, quiet: true, color: 0x2c3136, tones: ['black', 'red'] },
  billiard: { type: 'mouse', form: 'own', name: 'Billiard', price: 88, level: 5, special: true, grams: 365, ball: true, quiet: true, color: 0x23272b, tones: ['black', 'red'] },
  rollingpin: { type: 'mouse', form: 'own', name: 'Rolling Pin', price: 240, level: 6, special: true, grams: 780, bar: true, upright: true, quiet: true, color: 0x3a4249, tones: ['grey', 'wood'] },
  mayfly:   { type: 'mouse', form: 'sprite', name: 'Mayfly', price: 170, level: 7, special: true, grams: 24, color: 0xe6ebdf, tones: ['white', 'green'] },
  placebo:  { type: 'mouse', form: 'calm', name: 'Placebo', price: 175, level: 8, special: true, grams: 61, wireless: true, quiet: true, color: 0xf2f4f4, tones: ['white'] },
  curtainring: { type: 'mouse', form: 'own', name: 'Curtain Ring', price: 18, level: 2, special: true, grams: 30, wireless: true, quiet: true, color: 0xc99a2e, tones: ['brass'] },
  butterdish: { type: 'mouse', form: 'own', name: 'Butter Dish', price: 45, level: 4, special: true, grams: 210, pad: true, upright: true, quiet: true, color: 0xf2ead6, tones: ['white', 'yellow'] },
  hornet:   { type: 'mouse', form: 'sym', name: 'Hornet', price: 135, level: 6, grams: 49, wireless: true, color: 0xf0b429, tones: ['yellow', 'black'] },
  petalm:   { type: 'mouse', form: 'ergo', name: 'Petal mouse', price: 48, level: 4, grams: 69, wireless: true, quiet: true, color: 0xf0a3bf, tones: ['pink'] },

  earmuff:  { type: 'headset', name: 'Earmuff', price: 22, level: 1, grams: 260, color: 0x23272b, tones: ['black'] },
  herald:   { type: 'headset', name: 'Herald', price: 60, level: 2, grams: 290, mic: true, color: 0x2c3136, tones: ['black', 'red'] },
  conch:    { type: 'headset', name: 'Conch', price: 110, level: 3, grams: 280, block: true, wireless: true, color: 0xe9e4d8, tones: ['white'] },
  veranda:  { type: 'headset', name: 'Veranda', price: 165, level: 5, grams: 245, open: true, color: 0x8a5a38, tones: ['wood', 'black'] },
  cheekbone: { type: 'headset', name: 'Cheekbone', price: 165, level: 5, special: true, grams: 35, mic: true, wireless: true, open: true, bone: true, color: 0x2c3136, tones: ['black', 'orange'] },
  switchboard: { type: 'headset', name: 'Switchboard', price: 140, level: 5, grams: 250, mic: true, wireless: true, block: true, color: 0x35607a, tones: ['blue'] },
  cathedral: { type: 'headset', name: 'Cathedral', price: 390, level: 8, grams: 370, open: true, color: 0xb9c0c3, tones: ['silver', 'black'] },
};

// The shapes of the mice are in models/parts.blend.
export const TYPES = { case: 'Cases', psu: 'Power supplies', board: 'Motherboards', cpu: 'Processors', cooler: 'Coolers', rad: 'Radiators', pump: 'Water pumps', tank: 'Water tanks', fits: 'Tube fittings', tube: 'Water tube', fan: 'Case fans', ram: 'Memory', ssd: 'Storage', hdd: 'Big drives', gpu: 'Graphics cards', card: 'Expansion cards', strip: 'Light strips', hub: 'Light hubs', sleeve: 'Cable sets', screen: 'Small screens', keyboard: 'Keyboards', mouse: 'Mice', headset: 'Headphones', monitor: 'Big screens', arm: 'Screen arms', camera: 'Cameras', mic: 'Microphones', amp: 'Sound boxes', speakers: 'Speakers', gadget: 'Desk helpers', beside: 'Beside the PC', paste: 'Pads and paste', half: 'Spare halves', hen: 'Tiny computers' };
Object.assign(PARTS, SPECIALTY);

const tb = (gb) => (gb >= 1000 ? `${gb / 1000} TB` : `${gb} GB`);
const colours = (p) => (p.tones ? `, ${p.tones.join(' and ')}` : '');
const lights = (p) => (p.leds ? ', lit' : '');
export function specs(p) {
  switch (p.type) {
    case 'cpu': return `Socket ${p.socket}, speed ${p.speed}, ${p.cores} cores, ${p.watts} W${p.about ? `, ${p.about}` : ''}`;
    case 'board': if (p.mini) return `Part of a kit, socket ${p.socket}, ${p.ram}${p.wifi ? ', wireless built in' : ''}`;
      return `${sizeOf(p)}, socket ${p.socket}, ${p.ram}, ${p.fans} fan plug${p.fans > 1 ? 's' : ''}, ${['no spare card slot', 'one spare card slot', 'two spare card slots'][spareSlots(p).length]}${p.wifi ? ', wireless built in' : ''}, light plugs: ${[p.rgb && `${p.rgb} × 12 V`, p.argb && `${p.argb} × 5 V`].filter(Boolean).join(', ') || 'none'}. ${p.about[0].toUpperCase()}${p.about.slice(1)}${colours(p)}${lights(p)}`;
    case 'ram': return `${p.ram}, one stick, ${p.tall} mm tall${colours(p)}${lights(p)}`;
    case 'gpu': return `${p.vram ? `For workstations, ${p.vram} GB of memory, speed` : 'Speed'} ${p.speed}, ${p.watts} W, ${p.length} mm long, ${p.thick} mm thick, ${p.noise} dB${colours(p)}${lights(p)}${p.water ? '. Needs a water loop' : p.rad ? `. Brings its own ${p.rad} mm radiator` : p.about ? `. ${p.about[0].toUpperCase()}${p.about.slice(1)}` : ''}`;
    case 'card': return `${GIVES[p.gives].name}, ${GIVES[p.gives].say(p.rate)}${{ wifi: ', with an antenna', sound: ', takes over the speakers', capture: ', records what is on the screen', net: ', for a cable', remote: ', shows the screen to somebody far away and presses the button for them', usb: `, ${p.pins ? 'one socket for everything' : 'four more sockets'}`, think: ', tells one thing from another', memory: ', for when the board is full', space: `, ${p.about}`, team: ', needs a breeze' }[p.gives]}${p.feed ? ', wants a power plug of its own' : ''}${p.pins ? ', with a thin wire to the board' : ''}${colours(p)}`;
    case 'psu': if (p.brick) return `${p.watts} W, lies next to a mini PC, silent`;
      return `${p.small ? 'Small, ' : ''}${p.watts} W, ${p.noise ? `${p.noise} dB` : 'no fan, no sound'}${p.flat ? ', as thin as they come' : ''}, ${{ bare: 'loose coloured wires', black: 'black cables', white: 'white', best: 'socket panel', copper: 'copper', pink: 'pink' }[p.grade]}`;
    case 'cooler': if (p.waterblock) return `${p.metal[0].toUpperCase()}${p.metal.slice(1)} water block, ${p.resist < 0.1 ? 'best' : 'strong'} cooling${p.wide ? ', covers the largest chips' : ''}. Needs a pump, a tank, a radiator, fittings and tube${colours(p)}${lights(p)}`;
      return `${p.rad ? `${p.rad} mm radiator` : `${p.height} mm tall`}, ${p.resist < 0.24 ? 'best' : p.resist < 0.32 ? 'strong' : 'basic'} cooling, ${p.noise ? `${p.noise} dB` : p.only ? 'no fan' : 'no fan of its own, so it lives on a breeze through the case'}${p.only ? `, only for the ${p.only}` : ''}${p.wide ? ', covers the largest chips' : ''}${colours(p)}${lights(p)}`;
    case 'ssd': return `${tb(p.gb)}, reads ${p.mbs.toLocaleString('en-US')} MB/s${p.sink ? ', with heatsink' : ''}`;
    case 'case': if (p.kit) return `Mini PC kit, ${p.mini === 'cube' ? '155 by 155 by 80' : '117 by 117 by 54'} mm, looks ${'★'.repeat(p.look)}. Comes with a board, ${p.kit.cpu ? `a chip (speed ${PARTS[p.kit.cpu].speed}, ${PARTS[p.kit.cpu].cores} cores), a cooler` : `socket ${PARTS[p.kit.board].socket}${p.kit.cooler ? ', a cooler' : ''}`} and a power brick. Add ${p.kit.cpu ? '' : `a processor that draws its own picture, ${p.kit.cooler ? '' : `a cooler to ${p.maxCooler} mm, `}`}${PARTS[p.kit.board].ram} memory and storage. No room for a graphics card${colours(p)}`;
      return `${sizeOf(p)}${p.shape === 'sandwich' ? ', the card sits behind the board' : p.shape === 'tray' ? ', flat, for a server rack' : p.shape ? ', slim as a console' : ''}, looks ${'★'.repeat(p.look)}, ${p.small ? 'small power supplies only, ' : ''}cards to ${p.maxGpu} mm${p.thick ? ` long and ${p.thick} mm thick${p.thickBig ? ` (${p.thickBig} with a standard power supply)` : ''}` : ''}, coolers to ${p.maxCooler} mm${p.wall ? ', less beside a thick card' : ''}, ${p.maxRad ? `radiators to ${p.maxRad} mm` : 'no radiators'}${colours(p)}${p.air < 0.05 ? ', airy' : ''}${p.hush ? ', padded walls' : ''}${p.opens ? ', the front comes off for cleaning' : ''}`;
    case 'rad': return `${p.rad} mm, ${p.metal}, carries off ${Math.round((p.rad / 120) * p.pull)} W for every degree, ${p.noise} dB${colours(p)}`;
    case 'pump': return `Moves the water, ${p.head > 40 ? 'pushes hard' : 'smooth and steady'}, ${p.noise} dB${colours(p)}`;
    case 'tank': return `Feeds the pump, and shows the coolant${colours(p)}${lights(p)}`;
    case 'fits': return `For ${p.bore} tube${colours(p)}`;
    case 'tube': return `${p.bore[0].toUpperCase()}${p.bore.slice(1)}${p.hard ? ', has to be bent to fit' : ', goes where you push it'}${p.dark ? ', black, so nobody sees the coolant' : ''}`;
    case 'hdd': return `${tb(p.rate)}, ${p.noise ? `${p.noise} dB` : 'silent'}, needs a bay${p.flat ? ', nothing in it turns' : ', and slow'}`;
    case 'screen': return `${p.wide} by ${p.high} mm, for the back wall${p.wide > 110 ? ', only for full-size cases' : p.wide > 90 ? ', not for the smallest cases' : ''}${colours(p)}`;
    case 'fan': return `${p.air >= 1.6 ? 'Strong' : p.air >= 1.2 ? 'Good' : 'Gentle'} airflow, ${p.noise} dB${p.back ? ', blows the other way, so its good side shows' : ''}${colours(p)}${p.leds ? `, ${p.leds} lights (5 V)` : ''}`;
    case 'strip': return `${p.length} mm, ${p.leds} lights, ${p.plug} V plug${p.plug === 12 ? '. One colour at a time, dots show' : p.leds > 40 ? '. Perfectly smooth' : '. Smooth'}`;
    case 'hub': return 'Runs 200 lights from the power supply, 5 V plugs';
    case 'keyboard': return p.made ? 'Built by you' : `${KB.SIZES[p.kb.size].name}, ${KB.SWITCHES[p.kb.switch].kind === 'click' ? 'clicks' : KB.SWITCHES[p.kb.switch].kind === 'bump' ? 'a bump in every key' : 'smooth keys'}, ${KB.voice(p.kb).loud <= 28 ? 'quiet' : KB.voice(p.kb).loud >= 72 ? 'loud' : 'neither loud nor quiet'}${colours(p)}`;
    case 'mouse': return `${p.grams} g${p.wireless ? ', no wire' : ', with a wire'}${p.upright ? ', kind to the wrist' : ''}${p.quiet ? ', quiet buttons' : ''}${p.ball ? ', stays still and rolls a ball' : ''}${p.bar ? ', a bar to roll under the keyboard' : ''}${p.pad ? ', a pad to stroke in place of a mouse' : ''}${colours(p)}`;
    case 'headset': return `${p.grams} g${p.wireless ? ', no wire' : ', with a wire'}${p.mic ? ', with a microphone' : ''}${p.block ? ', keeps the world out' : ''}${p.bone ? ', plays through the cheekbones and leaves the ears free' : p.open ? ', open at the back, sounds like a room' : ''}${colours(p)}`;
    case 'monitor': return `${p.inch > 1 ? `${p.inch} inch, ${p.kg} kg, ` : ''}${p.about}${colours(p)}`;
    case 'arm': case 'camera': case 'mic': case 'amp': case 'speakers': case 'gadget': case 'beside': case 'paste': case 'half': case 'hen': return `${p.about[0].toUpperCase()}${p.about.slice(1)}${p.type === 'paste' ? '' : colours(p)}`;
    case 'sleeve': return `Dresses the power cables${colours(p)}${lights(p)}`;
  }
}
