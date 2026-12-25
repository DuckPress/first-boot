// The screen of the PC on the bench: starting up, the owner's own desktop, and the three programs you use on it.
import { PARTS } from './parts.js';
import { DESKTOP, DESKTOPS, ADVERTS } from './people.js';
import { ICONS } from './icons.js';
import * as R from './rules.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function dice(name) { let h = 2166136261; for (const c of name) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return () => { h = (Math.imul(h ^ (h >>> 15), 2246822519) + 3266489917) >>> 0; return ((h ^ (h >>> 13)) >>> 0) / 2 ** 32; }; }
const WALLS = [['#2f6fb0', '#8fd3f4'], ['#33683a', '#bfe3a0'], ['#4a3aa8', '#e79ac8'], ['#23708a', '#ffe0a3'], ['#7a5236', '#f1d9b5'], ['#3b4a57', '#9fb4c0'], ['#a83f56', '#ffc9a3'], ['#1d2b4a', '#6f7fd0']];
// The same person always has the same wallpaper and the same mess.
export function deskOf(job) {
  if (!job.before || !Object.keys(job.before).length) return { wall: ['#1f5f63', '#ffc83d'], files: job.type === 'flip' ? ['backup', 'backup of backup', 'stuff'] : [] };
  if (DESKTOPS[job.name]) return DESKTOPS[job.name];
  const roll = dice(job.name); const files = [...DESKTOP].map((f) => [roll(), f]).sort((a, b) => a[0] - b[0]).slice(0, 3 + Math.floor(roll() * 7)).map(([, f]) => f);
  return { wall: WALLS[Math.floor(roll() * WALLS.length)], files };
}
const PROGRAMS = { sieve: 'Sieve', mark: 'FrameMark', system: 'About this PC', rescue: 'Bring back', tuner: 'Tuner' };
// Two of them come with the shop's gear, and only for the jobs that need it.
const programsFor = (state, job) => Object.entries(PROGRAMS).filter(([id]) => (id === 'rescue' ? job.goals.files : id !== 'tuner' || R.canTune(state, job)));
export const freshClient = () => ({ open: false, shows: 'dark', app: '', ads: [], picks: [], stage: 'idle', note: '' });

// `cl` is what is happening on the screen: see freshClient. `score` is what this kind of job wants, when it wants one.
export function clientHtml({ state, job, cl, seconds, busy }) {
  const { pc } = job; const name = (slot) => PARTS[pc.parts[slot]?.id]?.name;
  if (cl.shows === 'dark') return '';
  if (cl.shows === 'nosignal') return '<div class="nosignal"><b>No signal</b><span>Check the cable. It is never the cable.</span></div>';
  if (cl.shows === 'post') return `<div class="post"><b>${esc(name('board') || '')}</b><p>Processor . . . . ${esc(name('cpu') || 'none')}</p><p>Memory . . . . . . ${pc.parts.ram1 || pc.parts.ram2 ? `${R.ramGb(pc)} GB` : 'none'}</p><p>Storage . . . . . ${busy ? 'looking' : esc(name('ssd') || 'none')}</p><p class="blink">_</p></div>`;
  if (cl.shows === 'nodisk') return '<div class="post"><b>No boot device found.</b><p>Insert something to start from, and press any key.</p><p class="blink">_</p></div>';
  if (cl.shows === 'logo') return `<div class="splash">${ICONS.flame}<b>Tealight</b><i></i></div>`;
  const { wall, files } = deskOf(job);
  return `<div class="cdesk" style="--a:${wall[0]};--b:${wall[1]}"><div class="cicons">${programsFor(state, job).map(([id, n]) => `<button data-act="run" data-id="${id}" data-key="run-${id}" ${busy ? 'disabled' : ''}>${ICONS[id]}<span>${n}</span></button>`).join('')}${files.map((f, i) => `<button class="file" data-act="snoop" data-id="${i}" data-key="file-${i}">${ICONS.folder}<span>${esc(f)}</span></button>`).join('')}</div>
    ${cl.app ? `<section class="cwin ${cl.app}"><header><span>${ICONS[cl.app]}${PROGRAMS[cl.app]}</span><button data-act="run" data-id="" data-key="run-close" aria-label="Close ${PROGRAMS[cl.app]}" ${busy ? 'disabled' : ''}>✕</button></header>${{ sieve, mark, system, rescue, tuner }[cl.app]({ state, job, cl, seconds })}</section>` : ''}
    ${cl.ads.map((a, i) => `<section class="ad${a % ADVERTS.length} advert" style="left:${90 + ((i * 197) % 460)}px;top:${50 + ((i * 113) % 250)}px"><button class="shut" data-act="ad" data-id="${i}" data-key="ad-${i}" aria-label="Close this advert">✕</button><b>${ADVERTS[a % ADVERTS.length][0]}</b><p>${ADVERTS[a % ADVERTS.length][1]}</p><button data-act="bait" data-key="bait-${i}">${ADVERTS[a % ADVERTS.length][2]}</button></section>`).join('')}
    <footer class="cbar"><span>${ICONS.flame}Tealight</span><span>${job.type === 'flip' ? 'Somebody' : esc(job.name)}</span></footer></div>`;
}

function sieve({ job, cl, seconds }) {
  const { pc } = job;
  if (cl.stage === 'run') return `<div class="cbody mid"><p>Shaking out every folder…</p><div class="load" style="--t:${seconds}s"></div></div>`;
  if (cl.stage === 'found' && pc.found) return `<div class="cbody"><p><b>${pc.found.length} things look odd.</b> Sieve cannot tell what is junk and what is somebody's homework. Tick what should go.</p>
    <table><thead><tr><th></th><th>Name</th><th>Where</th><th>Last opened</th></tr></thead><tbody>${pc.found.map((f, i) => `<tr class="${cl.picks.includes(i) ? 'on' : ''}"><td><input type="checkbox" data-act="pick" data-id="${i}" data-key="pick-${i}" aria-label="Remove ${esc(f.name)}" ${cl.picks.includes(i) ? 'checked' : ''}></td><td>${esc(f.name)}</td><td>${f.where}</td><td>${f.opened}</td></tr>`).join('')}</tbody></table>
    <div class="cfoot"><span>${cl.note}</span><button class="main" data-act="sweep" data-key="sweep" ${cl.picks.length ? '' : 'disabled'}>Remove ${cl.picks.length || ''}</button></div></div>`;
  return `<div class="cbody mid">${ICONS.sieve}<p>${cl.note || 'Looks for anything that should not be here.'}</p><button class="main" data-act="scan" data-key="scan">${cl.stage === 'done' ? 'Scan again' : 'Scan this PC'}</button></div>`;
}
const RIVALS = [['Office PC, long lunch', 1500], ['A good gaming PC', 3600], ['Tournament rig', 6500]];
function mark({ job, cl }) {
  const { pc } = job;
  if (cl.stage === 'run') return '<div class="cbody film"><canvas class="fm" width="640" height="360"></canvas><button data-act="skip" data-key="skip">Skip ▸</button></div>';
  if (!pc.score) return `<div class="cbody mid">${ICONS.mark}<p>A short flight through a city that does not exist. The faster the PC, the smoother the flight.</p><button class="main" data-act="mark" data-key="mark">Start the test</button></div>`;
  const close = pc.tune && R.limitOf(pc) - pc.tune < 2;
  const want = job.goals.score; const rows = [...RIVALS, ['This PC', pc.score], ...(want ? [['What was asked for', want]] : [])].sort((a, b) => a[1] - b[1]); const top = rows.at(-1)[1];
  return `<div class="cbody result"><small>FrameMark score</small><b>${pc.score.toLocaleString('en-US')}</b><p>About ${framesOf(pc.score)} frames a second.${close ? ' The picture flickered, once.' : ''}</p>${rows.map(([n, s]) => `<div class="race ${n === 'This PC' ? 'me' : ''}"><span>${n}</span><i style="--w:${(s / top) * 100}%"></i><em>${s.toLocaleString('en-US')}</em></div>`).join('')}<button data-act="mark" data-key="mark">Run it again</button></div>`;
}
export const framesOf = (score) => Math.round(score / 60);
function rescue({ state, job, cl, seconds }) {
  if (cl.stage === 'run') return `<div class="cbody mid"><p>Putting everything back where it was…</p><div class="load" style="--t:${seconds}s"></div></div>`;
  if (job.pc.parts.ssd.files) return `<div class="cbody mid">${ICONS.rescue}<p>Everything is back. The first folder is called “do not delete”.</p></div>`;
  const why = R.whyNotRestore(state, job);
  return `<div class="cbody mid">${ICONS.rescue}<p>${why || 'The rig has read all it can, and it can read a lot.'}</p><button class="main" data-act="restore" data-key="restore" ${why ? 'disabled' : ''}>Copy the files to this drive</button></div>`;
}
function tuner({ job }) {
  const { pc } = job; const n = pc.tune || 0; const step = (by, label, sign, off) => `<button data-act="faster" data-id="${by}" data-key="faster${by}" aria-label="${label}" ${off ? 'disabled' : ''}>${sign}</button>`;
  return `<div class="cbody mid tuner"><p>Every chip has a limit. None of them will tell you where.</p><div>${step(-1, 'Slower', '−', !n)}<b role="status">+${n}%</b>${step(1, 'Faster', '+', n >= R.TUNE_MOST)}</div>
    <p>${R.temperature(pc)} °C and ${Math.round(R.load(pc))} W when it works hard.</p><p class="soft">Starting up proves nothing. A long flight does.</p></div>`;
}
function system({ job }) {
  const { pc } = job; const list = [['Processor', 'cpu'], ['Graphics', 'gpu'], ['Motherboard', 'board'], ['Storage', 'ssd'], ['Cooler', 'cooler'], ['Power supply', 'psu']];
  const t = R.temperature(pc); const n = R.noise(pc);
  return `<div class="cbody"><dl>${list.map(([w, s]) => `<dt>${w}</dt><dd>${PARTS[pc.parts[s]?.id]?.name || 'the processor draws it'}</dd>`).join('')}<dt>Memory</dt><dd>${R.ramGb(pc)} GB</dd></dl><div class="gauges"><div><small>Processor, working hard</small><b class="${t > 85 ? 'bad' : ''}">${t} °C</b><meter min="24" max="105" high="85" value="${t}"></meter></div><div><small>Noise, working hard</small><b>${n} dB</b><meter min="15" max="50" high="40" value="${n}"></meter></div></div></div>`;
}
