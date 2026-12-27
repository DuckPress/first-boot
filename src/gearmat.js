// What lies on the mat besides a soldering job: a part held up to the light, the drive copier, the heat camera, the clip for sleeping boards, and the settings page of a board.
// Plain text, so it can be tested without a screen.
import { PARTS } from './parts.js';
import { printOf, canTape, heatAt, CHIPS, SPLITS, settingsOf, CHARGES, BAYS, lampOf } from './special.js';
import { part } from './rules.js';

const act = (name, id, text, more = '') => `<button data-act="${name}" data-id="${id}" data-key="${name}-${id}" ${more}>${text}</button>`;

// ---------- Look closer ----------
export const SIDES = ['front', 'left', 'back', 'right'];
export function closerHtml(item, side, photo) {
  const print = printOf(item); const p = PARTS[item.id]; const here = side === 2;
  return `<h2>${p.name}</h2><div class="closer"><img src="${photo}" alt="${p.name}, seen from the ${SIDES[side]}" draggable="false">${here && print ? `<p class="label">${print}</p>` : ''}</div>
    <p role="status" class="soft">${here ? (print ? '' : p.type === 'gpu' && p.watts > 75 ? 'The socket for the power plug is clean, and every hole in it is round.' : 'Nothing is written there but the name, and a number nobody will ever need.') : 'You hold it up to the lamp.'}${item.taped ? ' There is a strip of tape over pin 3.' : ''}</p>
    <div class="row">${act('closerturn', -1, '← Turn it')}${act('closerturn', 1, 'Turn it →')}${canTape(item) && here ? act('tape', '', 'Put a strip of tape over pin 3') : ''}</div>`;
}

// ---------- The copier ----------
export function copierHtml(drives, { left, right, note, ok }) {
  const bay = (side, at) => `<section class="bay"><h3>${side === 'left' ? 'Left' : 'Right'}</h3><i class="${note ? (ok ? 'green' : 'red') : at === null ? '' : 'amber'}"></i>${drives.map((d, i) => act(`copy${side}`, i, `<b>${PARTS[d.id].name}</b><small>${d.keep ? 'Theirs' : d.used ? 'Used' : 'New'}</small>`, `aria-pressed="${at === i}" ${(side === 'left' ? right : left) === i ? 'disabled' : ''}`)).join('') || '<p class="soft">No drives in stock.</p>'}</section>`;
  return `<h2>Double Boiler</h2><p class="soft">Stamped into the lid: “From left. To right.”</p><div class="bays">${bay('left', left)}${bay('right', right)}</div>
    <p role="status">${note || 'Two bays, two lamps, one button.'}</p><div class="row">${act('copygo', '', 'Press the button', left === null || right === null ? 'disabled' : '')}</div>`;
}

// ---------- The heat camera ----------
export const GRID = [12, 9]; // the camera is held over one of these at a time, and sees a little way round it
export const spotOf = (x, y) => [((x + 0.5) * 100) / GRID[0], ((y + 0.5) * 100) / GRID[1]];
const warmth = (t) => { const k = Math.max(0, Math.min(1, (t - 32) / 62)); return `hsl(${Math.round(250 - k * 215)} ${Math.round(70 + k * 25)}% ${Math.round(22 + k * 46)}%)`; };
export function heatHtml(pc, { x, y, note }) {
  const cells = []; for (let r = 0; r < GRID[1]; r++) for (let c = 0; c < GRID[0]; c++) { const far = Math.max(Math.abs(c - x), Math.abs(r - y)); const t = heatAt(pc, ...spotOf(c, r)); cells.push(`<button data-act="heatat" data-id="${c},${r}" data-key="heatat-${c},${r}" style="${far <= 1 ? `background:${warmth(t)}` : ''}" aria-label="Column ${c + 1}, row ${r + 1}${far <= 1 ? `, ${t} degrees` : ''}" ${far ? '' : 'aria-current="true"'}></button>`); }
  return `<h2>Cat's Eyes</h2><p class="soft">Hold the camera somewhere over the open PC. It only sees what is right under it.</p><div class="warmth" style="--n:${GRID[0]}">${cells.join('')}</div>
    <p role="status"><b>${heatAt(pc, ...spotOf(x, y))} °C</b> ${note || ''}</p><div class="row">${act('heatpad', '', 'Stick a cooling pad here')}</div>`;
}

// ---------- The clip ----------
export function wakerHtml(item, { chip, turned, note }) {
  const dot = item.dot ? 1 : -1; const one = (name, i) => `<button class="chip" data-act="chipat" data-id="${i}" data-key="chipat-${i}" aria-pressed="${chip === i}" aria-label="Chip marked ${name}, its dot at the ${dot > 0 ? 'right' : 'left'}"><svg viewBox="0 0 90 60" aria-hidden="true">${[0, 1, 2, 3].map((k) => `<path d="M${20 + k * 16} 4v10M${20 + k * 16} 46v10" stroke="#c9d1d6" stroke-width="5"/>`).join('')}<rect x="10" y="12" width="70" height="36" rx="3" fill="#1b1f23"/><circle cx="${45 + dot * 28}" cy="40" r="3" fill="#dfe5e8"/><text x="45" y="33" text-anchor="middle" font-size="11" fill="#9aa7ae">${name}</text>${chip === i ? `<path d="M6 8h78v44h-78z" fill="none" stroke="#4aa3df" stroke-width="3"/><path d="M${turned === (dot > 0) ? 6 : 84} 8v44" stroke="#d8432f" stroke-width="7"/>` : ''}</svg></button>`;
  // The red wire belongs on the side of the dot. `turned` is how the clip is held, and it starts with red at the left.
  return `<h2>Smelling Salts</h2><p class="soft">${PARTS[item.id].name}, asleep. One of these little chips has forgotten what it was told.</p><div class="chipmat">${CHIPS.map(one).join('')}</div>
    <p role="status">${note || (chip === null ? 'The clip has eight teeth, and one red wire.' : 'The red wire is on the side that is marked red.')}</p><div class="row">${act('clipturn', '', 'Turn the clip round', chip === null ? 'disabled' : '')}${act('clipgo', '', 'Send it', chip === null ? 'disabled' : '')}</div>`;
}
export const redAtDot = (item, turned) => turned === !!item.dot;

// ---------- The settings of a board ----------
export function boardHtml(pc) {
  const s = settingsOf(pc); const row = (name, text, body) => `<tr><th>${name}<small>${text}</small></th><td>${body}</td></tr>`; const pick = (key, list) => list.map(([v, t]) => `<button data-act="boardset" data-id="${key}:${v}" data-key="boardset-${key}-${v}" aria-pressed="${String(s[key]) === String(v)}">${t}</button>`).join('');
  return `<div class="bios"><h2>${part(pc, 'board')?.name || 'Settings'}</h2><table>${row('Long slot', 'How it is divided between what sits on one card', pick('split', Object.entries(SPLITS)))}${row('After a power cut', 'What to do when the electricity is back', pick('wake', [[false, 'Stay off'], [true, 'Start again']]))}${row('Picture at the start', 'The one with the name', pick('logo', [[true, 'Show it'], [false, 'Skip it']]))}</table><p class="soft">Changes count from the next start.</p></div>`;
}

// ---------- On the panel ----------
const LAMPS = { green: 'green', red: 'red', amber: 'blinking', dark: 'no light', empty: 'empty' };
export const lampsHtml = (pc, bays = part(pc, 'case')?.bays) => (bays && pc.lost !== undefined ? `<ul class="lamps" aria-label="Drawers">${BAYS.slice(0, bays).map((b, i) => `<li><i class="${lampOf(pc, b)}"></i>${i + 1}<span class="sr">: ${LAMPS[lampOf(pc, b)]}</span></li>`).join('')}</ul>${pc.lost ? '<p class="bad">The box asks whether you would like to start again, with nothing on it.</p>' : ''}` : '');
export const trialHtml = (rows) => (rows?.length ? `<ul class="check trial">${rows.map((r) => `<li class="${r.ok ? 'ok' : ''}"><i aria-hidden="true">${r.ok ? '✓' : ''}</i><b>${r.name}</b> ${r.say}</li>`).join('')}</ul>` : '');
export const chargeButtons = (money, pay, round) => Object.entries(CHARGES).map(([id, [name, share]]) => [id, share ? `${name}: ${money(round(pay * share))}` : name]);
