// Lights, themes and the style score. Which looks go together is this game's opinion, so the numbers here are easy to change.
import { PARTS } from './parts.js';
import { neatness } from './cables.js';
import { craft, FINE } from './loop.js';

export const COLOURS = {
  'Ice white': '#eaf4ff', 'Warm white': '#ffb46b', Red: '#ff1a1a', Orange: '#ff6a00', Green: '#19ff5a', Cyan: '#00e5ff', Blue: '#1f55ff', Violet: '#6a2bff', Magenta: '#ff2bd6', Pink: '#ff6fb5', Off: '#000000',
};
export const EFFECTS = { static: 'Steady', breathing: 'Breathing', cycle: 'Colour cycle', rainbow: 'Rainbow wave', comet: 'Comet', starry: 'Starry', heat: 'Temperature' };
// What a small screen inside the case can show.
export const FACES = { temp: { name: 'Temperature', words: 'the temperature' }, cat: { name: 'A cat', words: 'a cat' }, fire: { name: 'A log fire', words: 'a log fire' }, sea: { name: 'The sea', words: 'the sea' } };
export const faceOf = (pc) => (Object.hasOwn(FACES, pc.face) ? pc.face : 'temp');
const SMOOTH = ['static', 'breathing', 'comet', 'starry'];

// `body` lists the colours that belong, `accent` the one that should appear somewhere, `light` the lamp colours that suit.
export const THEMES = {
  snow:     { name: 'Snow', words: 'all white, like the first morning of the holidays', body: ['white', 'silver'], accent: [], light: ['Ice white'], effects: ['static'] },
  coalfire: { name: 'Coalfire', words: 'black and red, like something is burning inside', body: ['black', 'grey'], accent: ['red'], light: ['Red'], effects: ['static', 'breathing'] },
  blossom:  { name: 'Blossom', words: 'white and pink, soft as a spring tree', body: ['white', 'silver'], accent: ['pink'], light: ['Pink'], effects: ['static', 'breathing'] },
  neon:     { name: 'Neon night', words: 'dark, with pink or cyan light, like a city in the rain', body: ['black', 'grey'], accent: [], light: ['Magenta', 'Cyan'], effects: SMOOTH },
  midnight: { name: 'Midnight', words: 'black, with just a low violet glow', body: ['black', 'grey'], accent: [], light: ['Violet'], effects: ['static'] },
  cabin:    { name: 'Cabin', words: 'wood and warm light, like a cabin with the fire lit', body: ['wood', 'brown', 'black'], accent: ['wood', 'brass'], light: ['Warm white', 'Off'], effects: ['static'] },
  ghost:    { name: 'Ghost', words: 'black, and not one single light', body: ['black'], accent: [], light: ['Off'], effects: ['static'] },
  carnival: { name: 'Carnival', words: 'every colour there is, all moving together', body: null, accent: [], light: null, effects: ['rainbow'] },
};
export const WISHES = {
  strips: { text: 'two light strips', ok: (pc) => ['strip1', 'strip2', 'strip3'].filter((s) => pc.parts[s]).length >= 2 },
  memory: { text: 'memory that lights up', ok: (pc) => !!PARTS[pc.parts.ram1?.id]?.leds },
  sleeves: { text: 'a cable set', ok: (pc) => !!pc.parts.sleeves },
  liquid: { text: 'liquid cooling', ok: (pc) => { const p = PARTS[pc.parts.cooler?.id]; return !!(p?.rad || p?.waterblock); } },
};

const FANS = ['fan1', 'fan2', 'fan3'];
export const STRIPS = ['strip1', 'strip2', 'strip3'];
export const HEADER_LEDS = 100;
export const HUB_LEDS = 200;
export const ledKey = (slot) => `led-${slot}`;
const part = (pc, slot) => PARTS[pc.parts[slot]?.id];
// Strips and lit fans need a lighting plug. Memory, cards, boards and coolers light up by themselves.
export const ledSlots = (pc) => [...STRIPS, ...FANS].filter((s) => part(pc, s)?.plug);

export function ledBudget(pc) { return pc.parts.hub ? HUB_LEDS : (part(pc, 'board')?.argb || 0) * HEADER_LEDS; }
// Why this light cannot be plugged in, or ''.
export function whyNoPlug(pc, slot) {
  const p = part(pc, slot); const board = part(pc, 'board');
  if (!board) return 'There is no motherboard to plug it into.';
  if (p.plug === 12) {
    const used = STRIPS.filter((s) => s !== slot && part(pc, s)?.plug === 12 && pc.cables[ledKey(s)]).length;
    return used < board.rgb ? '' : `${board.name} has no free 12 V light plug.`;
  }
  return pc.parts.hub || board.argb ? '' : `${board.name} has no 5 V light plug. The pins do not match.`;
}
// Every lit part, with how many lights hang on the 5 V plugs and whether that is too many.
export function lighting(pc) {
  const plugged = ledSlots(pc).filter((s) => pc.cables[ledKey(s)]);
  const own = ['board', 'gpu', 'cooler', 'ram1', 'ram2', 'sleeves', 'tank'].filter((s) => part(pc, s)?.leds);
  const leds = plugged.filter((s) => part(pc, s).plug === 5).reduce((n, s) => n + part(pc, s).leds, 0);
  return { lit: [...plugged, ...own], leds, budget: ledBudget(pc), over: leds > ledBudget(pc), dark: ledSlots(pc).length - plugged.length };
}

function hsv(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b); const d = max - Math.min(r, g, b);
  const h = !d ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s: max ? d / max : 0, v: max };
}
// 1 when the lamp matches, fading to 0 when it is 60 degrees round the colour wheel.
function lampMatch(name, wanted) {
  const a = hsv(COLOURS[name]);
  return Math.max(...wanted.map((w) => {
    if (w === 'Off' || name === 'Off') return w === name ? 1 : 0;
    const b = hsv(COLOURS[w]);
    if (b.s < 0.2 || a.s < 0.2) return a.s < 0.2 && b.s < 0.2 ? 1 : 0;
    const off = Math.abs(((a.h - b.h + 540) % 360) - 180);
    return Math.max(0, Math.min(1, (60 - off) / 40));
  }));
}

const WEIGHTS = { case: 5, gpu: 4, board: 3, cooler: 3, fans: 3, ram: 2, sleeves: 2 };
export function styleScore(pc, { theme, wish }, allPlugged) {
  const t = THEMES[theme];
  const fans = FANS.filter((s) => pc.parts[s]); const sticks = ['ram1', 'ram2'].filter((s) => pc.parts[s]);
  const plain = { tones: part(pc, 'psu')?.grade === 'bare' ? ['yellow', 'red', 'black'] : ['black'] };
  const seen = { case: [part(pc, 'case')], gpu: [part(pc, 'gpu')], board: [part(pc, 'board')], cooler: [part(pc, 'cooler')], fans: fans.map((s) => part(pc, s)), ram: sticks.map((s) => part(pc, s)), sleeves: [part(pc, 'sleeves') || plain] };
  // A radiator brings its own fans, so a build without separate ones is judged by its cooler.
  if (!fans.length && (part(pc, 'cooler')?.rad || pc.parts.rad1 || pc.parts.rad2)) seen.fans = seen.cooler;
  if (!fans.length && part(pc, 'case')?.places?.length === 0) seen.fans = seen.case; // nowhere to put one
  const good = [...(t.body || []), ...t.accent];
  let weight = 0;
  for (const [k, w] of Object.entries(WEIGHTS)) {
    const list = seen[k].filter(Boolean);
    if (list.length) weight += (w * list.filter((p) => !t.body || good.includes(p.tones[0])).length) / list.length;
  }
  if (t.body) for (const s of ['card1', 'card2', 'screen']) if (part(pc, s) && !good.includes(part(pc, s).tones[0])) weight -= 1; // a card can only spoil it
  const all = Object.values(seen).flat().filter(Boolean).flatMap((p) => p.tones);
  // A theme without colours of its own wants variety instead.
  const colours = !t.body ? 40 * Math.min(1, new Set(all).size / 9) : Math.max(0, (40 * weight) / 22 - (t.accent.length && !t.accent.some((a) => all.includes(a)) ? 10 : 0));

  const light = lighting(pc); const { color, effect, fault } = pc.glow;
  const shining = light.lit.length > 0 && color !== 'Off';
  let lights;
  if (!t.light) lights = shining ? (effect === 'rainbow' ? 25 : 10) * Math.min(1, light.lit.length / 6) : 0;
  else if (!shining) lights = t.light.includes('Off') ? 25 : 0;
  else if (['cycle', 'rainbow', 'heat'].includes(effect)) lights = 6; // colours that wander only match for a moment
  else lights = 25 * lampMatch(color, t.light) * (t.effects.includes(effect) ? 1 : 0.6);

  const tidy = Math.round(5 * neatness(pc)) + (allPlugged ? 5 : 0) + (STRIPS.some((s) => part(pc, s)?.id === 'dots' || part(pc, s)?.plug === 12) ? 0 : 5) + (light.dark || light.over || fault ? 0 : 5);
  const finish = Math.min(15, (craft(pc) >= FINE ? 5 : 0) + (new Set(fans.map((s) => pc.parts[s].id)).size <= 1 ? 5 : 0) + (new Set(sticks.map((s) => pc.parts[s].id)).size === 1 ? 5 : 0) + (!wish || WISHES[wish].ok(pc) ? 5 : 0)); // well bent tubes make up for something else
  const round = Math.round;
  return { colours: round(colours), lights: round(lights), tidy, finish, total: round(colours) + round(lights) + tidy + finish };
}
