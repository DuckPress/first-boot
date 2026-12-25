// Free build: every part, no customers and no clock. These are its two cards at the bench, as plain text made from the state.
import { PARTS, TYPES, specs } from './parts.js';
import { THEMES } from './style.js';
import * as R from './rules.js';

// A PC needs one of each of these, and this is the order they go in.
const NEEDS = ['case', 'psu', 'board', 'cpu', 'cooler', 'ram', 'ssd', 'gpu'];
const has = (pc, type) => R.SLOT_IDS.some((s) => R.SLOTS[s].type === type && pc.parts[s]);
const done = (pc, t) => has(pc, t) || (t === 'gpu' && R.canDraw(pc)); // some processors need no graphics card
export const nextType = (pc) => NEEDS.find((t) => !done(pc, t)) || 'fan';
// A name ends up on the page and in file names, so it keeps only harmless characters.
export const cleanName = (text) => text.replace(/[<>"`&\\/:*?|]/g, '').slice(0, 24);

// The theme this PC comes closest to, and how close.
export function bestStyle(pc) {
  return Object.keys(THEMES).map((id) => ({ name: THEMES[id].name, score: R.styleOf(pc, { theme: id }).total })).sort((a, b) => b.score - a.score)[0];
}

export function cardHtml({ state, job, money, tick, shut }) {
  const { pc } = job; const works = R.boot(pc).ok; const row = (name, value) => `<dt>${name}</dt><dd>${value}</dd>`;
  const list = [...NEEDS.map((t) => [{ case: 'Case', psu: 'Power supply', board: 'Motherboard', cpu: 'Processor', cooler: 'Cooler', ram: 'Memory', ssd: 'Storage', gpu: 'Graphics card' }[t], done(pc, t)]), ['Thermal paste', pc.paste], ['Everything plugged in', !!pc.parts.board && R.allPlugged(pc)], ['Every screw tight', !!pc.parts.case && !R.looseScrews(pc)]];
  const left = list.filter(([, ok]) => !ok); const best = works && bestStyle(pc);
  return `<div class="clip" aria-hidden="true"></div>${state.jobs.length > 1 ? `<div class="chips">${state.jobs.map((x) => `<button data-act="bench" data-id="${x.id}" data-key="bench-${x.id}" aria-pressed="${x === job}">${x.name}</button>`).join('')}</div>` : ''}
    <details ${shut ? '' : 'open'}><summary><small>Free build, ${state.jobs.length} of ${R.FREE_PCS} PCs</small>${job.name}</summary>
    <label class="name">Name <input type="text" data-act="name" data-key="name" maxlength="24" value="${job.name}"></label>
    <dl class="facts">${row('Parts', money(R.partsCost(pc)))}${works ? `${row('FrameMark', R.benchmark(pc).toLocaleString('en-US'))}${row('Working hard', `${R.temperature(pc)} °C, ${R.noise(pc)} dB`)}${row('Style', `${best.score} of 100, ${best.name}`)}` : ''}</dl>
    ${left.length ? `<p class="soft">Still to do</p><ul class="check">${left.map(([name]) => `<li><i aria-hidden="true"></i>${name}</li>`).join('')}</ul>` : `<ul class="check"><li class="ok"><i aria-hidden="true">${tick}</i>${works ? 'Built, and it works' : 'Built. Press the power button and see'}</li></ul>`}
    <div class="row"><button class="main" data-act="photo" data-key="photo">Take a photo</button><button data-act="new-pc" data-key="new-pc" ${state.jobs.length >= R.FREE_PCS ? 'disabled' : ''}>New PC</button><button data-act="surprise" data-key="surprise" ${state.jobs.length >= R.FREE_PCS && Object.keys(pc.parts).length ? 'disabled' : ''}>Surprise me</button>
    ${R.canDisplay(state) ? `<button data-act="show" data-key="show" ${R.checklist(job).some((c) => c.must && !c.ok) ? 'disabled' : ''}>Put it in the window</button>` : ''}<button data-act="scrap" data-key="scrap">Take it apart</button></div></details>`;
}

// Every part there is, a department at a time. What fits comes first, and the rest says why it does not.
export function partsHtml({ pc, type, held, photo }) {
  const slots = R.SLOT_IDS.filter((s) => R.SLOTS[s].type === type);
  const rows = Object.keys(PARTS).filter((id) => PARTS[id].type === type && !PARTS[id].made).map((id) => { const why = slots.map((s) => R.whyNotFit(pc, id, s)); return { id, why: why.every(Boolean) ? why.at(-1) : '' }; }).sort((a, b) => !!a.why - !!b.why || PARTS[a.id].price - PARTS[b.id].price);
  return `<label class="dept">Parts <select data-act="dept" data-key="dept">${Object.entries(TYPES).map(([t, name]) => `<option value="${t}" ${t === type ? 'selected' : ''}>${name}${has(pc, t) ? ' ✓' : ''}</option>`).join('')}</select></label>
    ${rows.map(({ id, why }) => `<button class="item pictured" data-act="take" data-id="${id}" data-key="take-${id}" aria-pressed="${held?.id === id}" ${why ? 'aria-disabled="true"' : ''}><img src="${photo(id)}" alt="" draggable="false"><span><b>${PARTS[id].name}</b><small>${why || specs(PARTS[id])}</small></span></button>`).join('')}`;
}
