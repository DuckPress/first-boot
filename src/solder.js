// The soldering mat: a burnt part seen from close by, with twelve capacitors on it. Plain text, so it can be tested without a screen.
import { PARTS } from './parts.js';
import { isBurnt } from './rules.js';

// What each one looks like, in words for a screen reader and in lines on top of the can. They describe, and never judge.
const LOOKS = {
  plain: ['flat top', ''],
  dusty: ['flat top, dusty', '<g fill="#b9ae9a"><circle cx="19" cy="21" r="2.500"/><circle cx="31" cy="18" r="1.800"/><circle cx="33" cy="31" r="2.600"/><circle cx="22" cy="33" r="1.600"/><circle cx="26" cy="26" r="1.400"/></g>'],
  scuffed: ['flat top, scratched', '<path d="M16 30l12-11M21 34l14-12" stroke="#f4f7f8" stroke-width="1.500"/>'],
  new: ['brand new', '<circle cx="26" cy="26" r="12.500" fill="none" stroke="#7ff0d0" stroke-width="2.500"/>'],
  domed: ['top swollen into a dome', '<circle cx="26" cy="26" r="13" fill="url(#dome)"/><path d="M26 16v20M16 26h20" stroke="#59636b" stroke-width="2.600"/>'],
  leaking: ['brown crust round its foot', '<path d="M8 32c-3 7 3 14 11 13 6 5 17 2 19-4 6-1 8-8 4-12-4 9-24 14-34 3z" fill="#7a4a1e"/><path d="M12 38c4 5 9 4 13 4" stroke="#a8703c" stroke-width="2" fill="none"/>'],
  burst: ['top split open', '<path d="M26 15l3 8 8 3-8 4-3 8-4-8-7-4 8-3z" fill="#1b1410"/><path d="M26 15l-2 10M37 26l-9 1" stroke="#c9d1d6" stroke-width="1.500"/>'],
};
const can = (look) => `<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="27" cy="28" r="20" fill="#0005"/><circle cx="26" cy="26" r="19" fill="#23303a"/><path d="M12 13a19 19 0 0 0 0 26z" fill="#8fa3ae"/><circle cx="26" cy="26" r="15" fill="#c3ccd1"/><path d="M26 15v22M15 26h22" stroke="#98a4ab" stroke-width="1.400"/>${LOOKS[look]?.[1] || ''}</svg>`;

export function solderHtml(item, note = '') {
  const done = !isBurnt(item);
  return `<h2>${PARTS[item.id].name}</h2><p class="soft">Healthy ones are as flat as a coin. Dust never hurt anybody.</p>
    <svg width="0" height="0" aria-hidden="true"><defs><radialGradient id="dome" cx=".38" cy=".34"><stop stop-color="#fff"/><stop offset=".55" stop-color="#b4bec4"/><stop offset="1" stop-color="#5d6970"/></radialGradient></defs></svg>
    <div class="mat">${item.caps.map((look, i) => `<button data-act="cap" data-id="${i}" data-key="cap-${i}" aria-label="Capacitor ${i + 1}: ${LOOKS[look]?.[0] || 'odd'}" ${look === 'new' || done ? 'disabled' : ''}>${can(look)}</button>`).join('')}</div>
    <p role="status">${note || (done ? 'Nothing on here looks burnt any more.' : 'Click one to swap it for a new one.')}</p>`;
}
