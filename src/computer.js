// The shop computer's desktop: icons, a taskbar, and windows you can move, stack and put away.
import { APPS, DESK, SITES, appHtml, unread } from './apps.js';
import { ICONS } from './icons.js';

export const freshDesk = () => ({ win: [], top: 0, folder: 'inbox', mailAt: null, site: 'home', past: [], shop: { find: '', sort: 'low', at: '', page: '' }, node: '', planAt: '', shelfAt: '', kind: '' });

const appOf = (id) => (SITES[id] ? 'web' : id);
// The size of the desktop, without the taskbar.
let room = { w: 1000, h: 560, small: false };
export const setRoom = (w, h, small) => { room = { w, h: h - 44, small }; };
const front = (ui) => ui.win.filter((w) => !w.min).sort((a, b) => b.z - a.z)[0];

export function openApp(ui, id) {
  const app = appOf(id); if (SITES[id]) visit(ui, id);
  let w = ui.win.find((x) => x.app === app);
  if (!w) {
    const n = ui.win.length; const size = APPS[app];
    w = { app, x: Math.max(8, Math.min(118 + n * 26, room.w - size.w - 8)), y: Math.max(6, Math.min(12 + n * 22, room.h - size.h - 6)) };
    ui.win.push(w);
  }
  w.min = false; w.z = ++ui.top;
}
export function visit(ui, site) { if (ui.site !== site || ui.shop.at || ui.shop.page) ui.past = [...ui.past, { site: ui.site, at: ui.shop.at, page: ui.shop.page }].slice(-20); ui.site = site; Object.assign(ui.shop, { at: '', page: '', find: '' }); }
export function goBack(ui) { const last = ui.past.pop(); if (last) { ui.site = last.site; Object.assign(ui.shop, { at: last.at, page: last.page }); } }
export const closeApp = (ui, app) => { ui.win = ui.win.filter((w) => w.app !== app); };
// A click on the taskbar brings a window up, or puts away the one already in front.
export function toggleApp(ui, app) { const w = ui.win.find((x) => x.app === app); if (!w) return openApp(ui, app); if (front(ui) === w) w.min = true; else { w.min = false; w.z = ++ui.top; } }
export function closeFront(ui) { const w = front(ui); if (w) closeApp(ui, w.app); return !!w; }
export const putAllAway = (ui) => { const any = ui.win.some((w) => !w.min); for (const w of ui.win) w.min = any; };

export function desktopHtml(k) {
  const { ui, state } = k; const first = front(ui); const mail = unread(k);
  const only = (id) => !state.free || ['plan', 'hum'].includes(id); // nobody writes, sells or pays in free build
  const title = (w) => (w.app === 'web' ? `${SITES[ui.site].name} - Lookabout` : APPS[w.app].name);
  return `<div class="os ${room.small ? 'small' : ''}"><div class="icons">${DESK.filter(only).map((id) => `<button data-act="app" data-id="${id}" data-key="app-${id}">${ICONS[id]}<span>${SITES[id]?.short || (APPS[id] || SITES[id]).name}</span>${id === 'mail' && mail ? `<em>${mail}</em>` : ''}</button>`).join('')}</div>
    ${ui.win.filter((w) => !w.min).map((w) => { const a = APPS[w.app]; const width = Math.min(a.w, room.w - 12); const height = Math.min(a.h, room.h - 10); return `<section class="win ${w === first ? 'front' : ''}" data-win="${w.app}" aria-label="${title(w)}" style="z-index:${w.z};${room.small ? '' : `left:${Math.min(w.x, room.w - 80)}px;top:${Math.min(w.y, room.h - 40)}px;width:${width}px;height:${height}px`}">
      <header data-drag="${w.app}"><span>${ICONS[w.app]}${title(w)}</span><button data-act="win-min" data-id="${w.app}" data-key="min-${w.app}" aria-label="Minimise ${a.name}">–</button><button data-act="win-close" data-id="${w.app}" data-key="close-${w.app}" aria-label="Close ${a.name}">✕</button></header><div class="inner">${appHtml[w.app](k)}</div></section>`; }).join('')}
    <footer class="task"><button data-act="all-away" data-key="all-away" aria-label="Show the desktop">${ICONS.flame}</button>${Object.keys(APPS).filter(only).map((id) => { const w = ui.win.find((x) => x.app === id); return `<button data-act="task" data-id="${id}" data-key="task-${id}" class="${w ? 'open' : ''}" aria-pressed="${w === first && !!w}" aria-label="${APPS[id].name}" title="${APPS[id].name}">${ICONS[id]}${id === 'mail' && mail ? `<em>${mail}</em>` : ''}</button>`; }).join('')}
    <span class="gap"></span>${state.free ? '' : `<b>${k.money(state.cash)}</b>`}<b class="osclock"></b><button class="stand" data-act="away" data-key="stand">← Stand up <kbd>E</kbd></button></footer></div>`;
}

// Moving a window touches only its own box, so nothing is drawn again until something changes.
export function handleDrags(root, getUi) {
  let drag = null;
  root.addEventListener('pointerdown', (e) => {
    const win = e.target.closest('.win'); if (!win) return; const ui = getUi(); const w = ui.win.find((x) => x.app === win.dataset.win); if (!w) return;
    if (w.z !== ui.top) { w.z = ++ui.top; win.style.zIndex = w.z; for (const o of root.querySelectorAll('.win')) o.classList.toggle('front', o === win); for (const b of root.querySelectorAll('.task [data-act=task]')) b.setAttribute('aria-pressed', b.dataset.id === w.app); }
    if (room.small || !e.target.closest('[data-drag]') || e.target.closest('button')) return;
    drag = { w, win, dx: e.clientX - w.x, dy: e.clientY - w.y }; win.setPointerCapture?.(e.pointerId); e.preventDefault();
  });
  root.addEventListener('pointermove', (e) => { if (!drag) return; const { w, win } = drag; w.x = Math.max(60 - win.offsetWidth, Math.min(room.w - 60, e.clientX - drag.dx)); w.y = Math.max(0, Math.min(room.h - 34, e.clientY - drag.dy)); win.style.left = `${w.x}px`; win.style.top = `${w.y}px`; });
  for (const end of ['pointerup', 'pointercancel', 'lostpointercapture']) root.addEventListener(end, () => { drag = null; });
}
