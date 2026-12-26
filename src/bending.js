// Bending hard tube: warm it evenly, bend it to a right angle, and hold it until it has set. Plain numbers and text, so it can be tested without a screen.
// Nothing here is left to chance. Every kink and bubble comes from something the player did, and could see. A bad bend looks bad and still holds water.
import { PLAIN, FINE } from './loop.js';

export const SPOTS = 5; // the stretch that has to be warm, in as many pieces
const STIFF = 45; const SOFT = 78; const BUBBLES = 118; // how warm a piece is when it starts to give, bends well, and boils
export const RIGHT = 90;

export const newTube = (corners, best = 0) => ({ corners, done: [], best, ...cold() });
const cold = () => ({ heat: Array(SPOTS).fill(0), at: 0, gun: false, angle: 0, kink: 0, burnt: 0, note: 'Cold and stiff. Switch the heat on, and keep it moving.' });
const softness = (b) => Math.min(...b.heat);

// Time goes by. The gun warms what it points at, and a tube without a gun near it cools down.
export function warm(b, seconds) {
  b.heat = b.heat.map((h, i) => { const near = Math.max(0, 1 - Math.abs(i / (SPOTS - 1) - b.at) * 2.4); return Math.max(0, h + (b.gun ? near * 62 - (near ? 0 : 3) : -14) * seconds); });
  b.burnt = Math.max(b.burnt, ...b.heat);
}
// Moves the free end. A stiff tube does not move, and one that is not warm all the way through folds.
export function bendTo(b, angle) {
  if (softness(b) < STIFF) { b.note = b.angle ? 'It has set. Warm it again to move it.' : 'It will not move. Part of it is still cold.'; return false; }
  if (Math.abs(angle - b.angle) > 0.5) b.kink = Math.max(b.kink, SOFT - softness(b));
  b.angle = angle; b.note = Math.abs(angle - RIGHT) <= 2 ? 'That looks like a right angle. Heat off, and hold it until it is stiff.' : 'It moves like toffee.';
  return true;
}
export const isSet = (b) => softness(b) < STIFF;
// Letting go of a soft tube lets it open up again. It can be warmed and put right. Once it has set, the bend is done.
export function letGo(b) {
  if (b.angle < 20) { b.note = 'That is hardly a bend yet.'; return null; }
  if (!isSet(b)) { const back = Math.min(b.angle, Math.round((softness(b) - STIFF) / 4) + 3); b.angle -= back; b.gun = false; b.note = `Still soft. It opened up by ${back} degrees.`; return null; }
  const score = grade(b); const why = verdict(b); finishBend(b, score); b.note = `${score} of 100. ${why}`;
  return score;
}
export function grade({ kink, burnt, angle }) {
  return Math.round(Math.min(100, Math.max(10, 100 - Math.max(0, kink) * 1.6 - Math.max(0, burnt - BUBBLES) * 1.3 - Math.max(0, Math.abs(angle - RIGHT) - 2) * 2.5)));
}
// The largest fault is the one people will see.
export function verdict({ kink, burnt, angle }) {
  const faults = [[kink * 1.6, 'It folded, because part of it was still cold.'], [(burnt - BUBBLES) * 1.3, 'There are bubbles in it. The heat stayed in one place for too long.'], [(Math.abs(angle - RIGHT) - 2) * 2.5, angle > RIGHT ? 'It went past the right angle.' : 'It is short of a right angle.']];
  const [worst, text] = faults.sort((a, b) => b[0] - a[0])[0];
  return worst > 3 ? text : 'Smooth, clear and square.';
}
function finishBend(b, score) { b.done.push(score); b.best = Math.max(b.best, score); Object.assign(b, cold()); }
export const isDone = (b) => b.done.length >= b.corners;
export const scoreOf = (b) => Math.round(b.done.reduce((a, n) => a + n, 0) / b.done.length);
// Whoever has made one good bend does not have to prove it again.
export const canRepeat = (b) => b.best >= FINE;
export function fillUp(b, score) { while (!isDone(b)) b.done.push(score); b.note = ''; }
export const readyMade = (b) => fillUp(b, PLAIN);
export const repeat = (b) => fillUp(b, b.best);

// ---------- The page ----------

const word = (h) => (h < STIFF ? 'cold' : h < SOFT ? 'warm' : h <= BUBBLES ? 'soft' : 'boiling');
const TONE = { cold: '#bfd9e2', warm: '#f0d28a', soft: '#ff9d3c', boiling: '#ff4b3e' };
const UNIT = 26;
// The tube from the side: a straight end, the warm stretch in as many pieces, and a free end that turns up.
export function tubePicture(b) {
  let x = 60; let y = 214; let turn = 0; const step = (b.angle / SPOTS) * (Math.PI / 180); let parts = `<path d="M14 214H60" stroke="#dfeef3" stroke-width="18" stroke-linecap="round"/>`;
  const ghost = []; for (let i = 0, gx = 60, gy = 214, gt = 0; i <= SPOTS; i++) { ghost.push(`${gx.toFixed(1)} ${gy.toFixed(1)}`); gt += (Math.PI / 2) / SPOTS; if (i < SPOTS) { gx += Math.cos(gt - Math.PI / 4 / SPOTS) * UNIT; gy -= Math.sin(gt - Math.PI / 4 / SPOTS) * UNIT; } else ghost.push(`${gx.toFixed(1)} ${(gy - 84).toFixed(1)}`); }
  b.heat.forEach((h) => {
    turn += step; const nx = x + Math.cos(turn - step / 2) * UNIT; const ny = y - Math.sin(turn - step / 2) * UNIT; const w = word(h); const pinch = b.kink > 8 ? 11 : 18;
    parts += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${nx.toFixed(1)} ${ny.toFixed(1)}" stroke="${TONE[w]}" stroke-width="${pinch}" stroke-linecap="round"/>${w === 'boiling' || b.burnt > BUBBLES ? `<circle cx="${((x + nx) / 2).toFixed(1)}" cy="${((y + ny) / 2).toFixed(1)}" r="3.500" fill="none" stroke="#fff" stroke-width="1.500"/>` : ''}`;
    x = nx; y = ny;
  });
  parts += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${(Math.cos(turn) * 84).toFixed(1)} ${(-Math.sin(turn) * 84).toFixed(1)}" stroke="#dfeef3" stroke-width="18" stroke-linecap="round"/>`;
  const gun = 60 + b.at * UNIT * SPOTS;
  return `<svg viewBox="0 22 300 234" role="img" aria-label="The tube, bent to ${Math.round(b.angle)} degrees"><polyline points="14 214 ${ghost.join(' ')}" fill="none" stroke="#7ff0d0" stroke-width="2" stroke-dasharray="5 5"/>${parts}
    <path d="M${gun.toFixed(1)} 232l9 22h-18z" fill="${b.gun ? '#ff9d3c' : '#59636b'}"/></svg>
    <ol class="heat" aria-label="How warm each piece is">${b.heat.map((h) => `<li style="--h:${Math.min(100, (h / BUBBLES) * 84).toFixed(0)}%;--c:${TONE[word(h)]}">${word(h)}</li>`).join('')}</ol>`;
}
export function bendHtml(b) {
  if (isDone(b)) return `<h2>${scoreOf(b)} of 100</h2><p>${b.note}</p><p class="soft">${scoreOf(b) >= 90 ? 'You could hang this on a wall.' : scoreOf(b) >= FINE ? 'People will look at that.' : scoreOf(b) >= 50 ? 'It holds water, and nobody will say a word about it.' : 'It holds water. Best seen from the other side of the room.'}</p><div class="row"><button class="main" data-act="bendok" data-key="bendok">Push it on</button><button data-act="bendnew" data-key="bendnew">Cut a new piece</button></div>`;
  return `<h2>Bend ${b.done.length + 1} of ${b.corners}</h2><div id="tubepic">${tubePicture(b)}</div>
    <label class="tick">Heat gun <input type="range" data-act="gunat" data-key="gunat" min="0" max="1" step="0.01" value="${b.at}"></label>
    <label class="tick">Bend <input type="range" id="bendangle" data-act="angle" data-key="angle" min="0" max="120" step="1" value="${b.angle}"></label>
    <p role="status" id="bendnote">${b.note}</p>
    <div class="row"><button data-act="gun" data-key="gun" aria-pressed="${b.gun}">${b.gun ? 'Heat is on' : 'Heat is off'}</button><button class="main" data-act="letgo" data-key="letgo">Let go</button>${canRepeat(b) ? '<button data-act="bendsame" data-key="bendsame">The rest like my best one</button>' : ''}<button data-act="bendbuy" data-key="bendbuy">Use ready-made bends</button></div>`;
}
