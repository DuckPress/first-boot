// What each app on the shop computer shows. Pages are plain text made from the shop's state, so they can be tested without a screen.
// `k` holds the state, the open windows, pictures, and the helpers these pages share with the rest of the game.
import { PARTS, TYPES, specs } from './parts.js';
import { TREE, BRANCHES } from './tree.js';
import { FITTINGS, LOOKS } from './fittings.js';
import { DAYS } from './days.js';
import { CONTRACTS, OFFER_DAYS, POPULAR } from './contracts.js';
import { RANKS, GOALS, FINALE, FINALE_LEVEL } from './goals.js';
import { ICONS, SIGNS, GOAL_SIGNS } from './icons.js';
import { GUIDES, pageOf, seek, marked } from './guides.js';
import { plateHtml } from './plates.js';
import { TALES } from './tales.js';
import * as R from './rules.js';

export const APPS = {
  mail: { name: 'Mail', w: 860, h: 500 }, web: { name: 'Lookabout', w: 930, h: 545 }, stock: { name: 'Storeroom', w: 720, h: 450 }, guides: { name: 'Guides', w: 900, h: 530 },
  plan: { name: 'Room planner', w: 830, h: 505 }, bank: { name: 'Piggybank', w: 560, h: 490 }, hum: { name: 'Hum', w: 330, h: 390 },
};
export const SITES = {
  home: { name: 'New tab', url: 'lookabout://start' }, parts: { name: 'Parts & Parcel', url: 'parts-and-parcel.shop' }, loft: { name: 'Loft Finds', url: 'loft-finds.town' },
  school: { name: 'Elbow Grease Academy', short: 'Academy', url: 'elbowgrease.academy' }, news: { name: 'The Corner Lamp', short: 'Corner Lamp', url: 'cornerlamp.news' },
};
export const DESK = ['mail', 'web', 'parts', 'loft', 'stock', 'guides', 'plan', 'bank', 'hum', 'school', 'news'];
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const hue = (name) => [...name].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 360, 7);
const face = (name) => `<i class="face" style="--h:${hue(name)}">${esc(name.replace(/^(Mrs?|Big|Aunt|Coach|Professor|Royal|The) /, '')[0])}</i>`;
const stars = (n) => `<span class="star" aria-label="${n} of 5 stars">${'★'.repeat(n)}<s>${'★'.repeat(5 - n)}</s></span>`;
const pic = (src, alt = '') => `<img src="${src}" alt="${esc(alt)}" draggable="false">`;
const dayName = (k, day) => { const d = k.state.day - day; return d <= 0 ? 'Today' : d === 1 ? 'Yesterday' : `Day ${day}`; };

// ---------- Mail ----------
const FOLDERS = { inbox: 'Inbox', jobs: 'Jobs', paid: 'Receipts', junk: 'Junk' };
export function letters({ state }) {
  const jobs = state.inbox.map((j) => ({ id: j.id, day: j.arrived, from: j.name, subject: j.subject, text: j.text, kind: 'job', read: j.read, job: j }));
  return [...jobs, ...state.mails].sort((a, b) => b.day - a.day || b.id - a.id);
}
// A regular who comes back has a story, told in letters: which part this one is.
const part3 = (m) => (m.job?.tale ? `Story, part ${m.job.tale} of ${TALES[m.from]?.visits.length || 3}` : m.last ? 'The end of a story' : '');
const storyTag = (m) => (part3(m) ? ` <span class="tag story">${part3(m)}</span>` : '');
const quiet = (m) => ['receipt', 'bank', 'junk'].includes(m.kind); // nobody is waiting for an answer to these
const inFolder = (m, f) => (f === 'inbox' ? !quiet(m) : f === 'jobs' ? m.kind === 'job' || m.kind === 'offer' : f === 'paid' ? m.kind === 'receipt' || m.kind === 'bank' : m.kind === 'junk');
export const unread = (state) => letters({ state }).filter((m) => !m.read && !quiet(m)).length;
function mail(k) {
  const { ui, state } = k; const all = letters(k); const list = all.filter((m) => inFolder(m, ui.folder)); const open = all.find((m) => m.id === ui.mailAt);
  const full = state.jobs.length >= R.maxJobs(state);
  const read = () => {
    const j = open.job; const o = open.offer; const no = o && !open.signed ? R.whyNotSign(state, open) : '';
    return `<header>${face(open.from)}<div><h3>${esc(open.subject)}${j?.rush ? ' <span class="tag">Rush</span>' : ''}${storyTag(open)}</h3><small>From <b>${esc(open.from)}</b> to ${esc(R.shopName(state) || 'you')}, ${dayName(k, open.day).toLowerCase()}</small></div></header>
      <div class="body"><p class="letter">${esc(open.text)}</p>${j ? `<div class="card"><b>${k.payText(j)}</b><span>${j.rush ? `${k.money(j.rush.extra)} more if it is ready by ${R.clockText(j.rush.by)} today.` : `You would have ${k.many(R.jobDays(state, j), 'day')}.`}</span></div>` : ''}${o ? `<div class="card"><b>${o.pcs} PCs at ${k.money(o.pay)} each, and ${k.money(o.bonus)} when the last one is done.</b><span>All the same, and they send the parts. You would have ${k.many(o.days, 'day')}. This offer stands for ${k.many(OFFER_DAYS, 'day')}.</span></div>` : ''}</div>
      <footer>${j ? (full ? '<p class="bad">Every place in the shop is taken. Finish something first.</p>' : `<button class="main" data-act="accept" data-id="${j.id}" data-key="accept-${j.id}">↩ Reply: “Bring it in”</button>`) : `${o ? open.signed ? '<p class="good">✓ Signed</p>' : `<button class="main" data-act="sign" data-id="${open.id}" data-key="sign-${open.id}" ${no ? 'disabled' : ''}>Sign the contract</button>${no ? `<p class="bad">${no}</p>` : ''}` : ''}<button data-act="bin" data-id="${open.id}" data-key="bin-${open.id}">Delete</button>`}</footer>`;
  };
  return `<div class="mail ${open ? 'reading' : ''}"><nav aria-label="Folders">${Object.entries(FOLDERS).map(([f, name]) => { const n = all.filter((m) => inFolder(m, f) && !quiet(m) && !m.read).length; return `<button data-act="folder" data-id="${f}" data-key="folder-${f}" aria-pressed="${ui.folder === f}">${name}${n ? `<b>${n}</b>` : ''}</button>`; }).join('')}<small>${state.jobs.length} of ${R.maxJobs(state)} places in the shop are taken.${state.contract ? `<br>${CONTRACTS[state.contract.kind].name}: ${state.contract.done} of ${state.contract.total} done.` : ''}</small></nav>
    <ul class="list" data-scroll="mail">${list.map((m) => `<li><button data-act="mail" data-id="${m.id}" data-key="mail-${m.id}" class="${m.read ? '' : 'new'}" aria-pressed="${m === open}">${face(m.from)}<span><b>${esc(m.from)}</b><i>${dayName(k, m.day)}</i></span><strong>${esc(m.subject)}</strong>${storyTag(m)}<small>${m.job ? `${k.money(m.job.pay)}${m.job.rush ? ', rush' : ''} · ` : ''}${esc(m.text.slice(0, 60))}</small></button></li>`).join('') || '<li class="none">Nothing here.</li>'}</ul>
    <article data-scroll="letter">${open ? `<button class="all" data-act="mail" data-id="" data-key="mail-up">‹ All mail</button>${read()}` : `<div class="empty">${ICONS.mail}<p>Choose a message to read it.</p></div>`}</article></div>`;
}

// ---------- The browser ----------
function web(k) {
  const { ui } = k; const site = SITES[ui.site];
  const page = { home, parts, loft, school, news }[ui.site](k);
  const path = ui.site === 'parts' ? (ui.shop.at ? `/item/${ui.shop.at}` : ui.shop.page === 'basket' ? '/basket' : `/${ui.type}`) : '';
  return `<div class="web"><div class="bar"><button data-act="back" data-key="back" aria-label="Back" ${ui.past.length ? '' : 'disabled'}>‹</button><button data-act="site" data-id="home" data-key="site-home" aria-label="Start page">⌂</button><div class="url">${SIGNS[ui.site === 'loft' ? 'unsafe' : 'safe']}${site.url}<i>${path}</i></div></div>
    <div class="marks">${Object.entries(SITES).slice(1).map(([id, s]) => `<button data-act="site" data-id="${id}" data-key="site-${id}" aria-pressed="${ui.site === id}">${ICONS[id]}${esc(s.name)}</button>`).join('')}</div>
    <div class="page ${ui.site}" data-scroll="${ui.site}${path}">${page}</div></div>`;
}
const home = () => `<div class="start"><h2>Lookabout</h2><p>Where to?</p><div>${Object.entries(SITES).slice(1).map(([id, s]) => `<button data-act="site" data-id="${id}" data-key="tile-${id}">${ICONS[id]}<b>${esc(s.name)}</b></button>`).join('')}</div></div>`;

function parts(k) {
  const { state, ui, pc } = k; const { shop } = ui; const level = R.levelOf(state); const total = ui.basket.reduce((s, id) => s + R.partPrice(state, id), 0);
  const top = `<div class="shoptop"><b class="logo">Parts <em>&amp;</em> Parcel</b><input type="search" data-act="find" data-key="find" placeholder="Search parts" aria-label="Search parts" value="${esc(shop.find)}"><button data-act="basket" data-key="basket" class="${ui.basket.length ? 'main' : ''}">Basket (${ui.basket.length}) ${ui.basket.length ? k.money(total) : ''}</button></div>`;
  const price = (id) => k.money(R.partPrice(state, id));
  const buy = (id, big) => (PARTS[id].level > level ? `<span class="soft">Trade only: level ${PARTS[id].level}</span>` : `<button class="${big ? 'main' : ''}" data-act="add" data-id="${id}" data-key="add-${id}" aria-label="Add ${PARTS[id].name} to the basket, ${price(id)}">${big ? 'Add to basket' : 'Add'}</button>`);
  const fits = (id) => (pc && !R.suits(pc, id) ? `<span class="no">Does not fit the PC on your bench</span>` : pc ? '<span class="yes">Fits the PC on your bench</span>' : '');
  if (shop.page === 'basket') {
    const rows = [...new Set(ui.basket)];
    return `${top}<div class="basket"><h2>Your basket</h2>${rows.map((id) => `<div class="row">${pic(k.photo(id))}<div><b>${PARTS[id].name}</b><small>${specs(PARTS[id])}</small></div><span>${ui.basket.filter((x) => x === id).length} × ${price(id)}</span><button data-act="drop" data-id="${id}" data-key="drop-${id}" aria-label="Remove one ${PARTS[id].name}">Remove</button></div>`).join('') || '<p>Nothing in here yet. Cardboard is standing by.</p>'}
      ${rows.length ? `<h3>Delivery</h3><div class="deliver">${Object.entries(R.DELIVERY).map(([w, d]) => `<button class="${w === 'slow' ? 'main' : ''}" data-act="buy" data-id="${w}" data-key="buy-${w}"><b>${d.name}</b><small>${R.deliveryPrice(state, w) ? `${k.money(R.deliveryPrice(state, w))} delivery` : 'Free delivery'}</small>Pay ${k.money(total + R.deliveryPrice(state, w))}</button>`).join('')}</div>` : ''}
      ${state.orders.length ? `<p class="soft">On its way for tomorrow: ${state.orders.flat().map((id) => PARTS[id].name).join(', ')}.</p>` : ''}</div>`;
  }
  if (shop.at) {
    const p = PARTS[shop.at]; const like = Object.keys(PARTS).filter((id) => PARTS[id].type === p.type && !PARTS[id].made && id !== shop.at && PARTS[id].level <= level).sort((a, b) => Math.abs(PARTS[a].price - p.price) - Math.abs(PARTS[b].price - p.price)).slice(0, 4);
    return `${top}<div class="product"><button class="link" data-act="product" data-id="" data-key="product-back">‹ ${TYPES[p.type]}</button><div class="hero">${pic(k.photo(shop.at), p.name)}<div><h2>${p.name}</h2><p class="price">${price(shop.at)}</p>${fits(shop.at)}<ul>${specs(p).split(/, (?![^(]*\))|\. /).filter(Boolean).map((s) => `<li>${s[0].toUpperCase()}${s.slice(1)}</li>`).join('')}</ul>${buy(shop.at, true)}${p.kb ? `<button data-act="listen" data-id="${shop.at}" data-key="listen">Hear somebody type on it</button>` : ''}</div></div>
      ${like.length ? `<h3>Others like it</h3><div class="grid">${like.map((id) => card(id)).join('')}</div>` : ''}</div>`;
  }
  function card(id) { const p = PARTS[id]; return `<div class="item ${p.level > level ? 'locked' : ''}"><button class="see" data-act="product" data-id="${id}" data-key="see-${id}">${pic(k.photo(id))}<b>${p.name}</b><small>${specs(p)}</small></button><div><span class="price">${price(id)}</span>${buy(id)}</div></div>`; }
  const word = shop.find.trim().toLowerCase(); const filter = ui.fitsOnly && pc;
  const all = Object.keys(PARTS).filter((id) => { const p = PARTS[id]; return !p.made && (word ? `${p.name} ${TYPES[p.type]} ${specs(p)}`.toLowerCase().includes(word) : p.type === ui.type); });
  const found = all.filter((id) => (!filter || R.suits(pc, id)) && (!ui.special || PARTS[id].special)); const hidden = all.length - found.length; // a job may need one of these, along with other new parts
  found.sort((a, b) => (PARTS[a].price - PARTS[b].price) * (shop.sort === 'high' ? -1 : 1));
  return `${top}<div class="shop"><nav aria-label="Departments" data-scroll="departments">${Object.entries(TYPES).map(([t, name]) => `<button data-act="type" data-id="${t}" data-key="type-${t}" aria-pressed="${!word && ui.type === t}">${name}</button>`).join('')}</nav>
    <div data-scroll="${word ? 'found' : ui.type}"><div class="tools"><b>${word ? `“${esc(shop.find)}”` : TYPES[ui.type]}</b><small>${k.many(found.length, 'item')}${hidden ? `, ${hidden} hidden` : ''}</small>${pc ? `<label><input type="checkbox" data-act="fits" data-key="fits" ${ui.fitsOnly ? 'checked' : ''}> Fits the PC on my bench</label>` : ''}<label><input type="checkbox" data-act="special" data-key="special" ${ui.special ? 'checked' : ''}> Speciality</label><label>Sort <select data-act="sort" data-key="sort"><option value="low" ${shop.sort === 'low' ? 'selected' : ''}>Cheapest first</option><option value="high" ${shop.sort === 'high' ? 'selected' : ''}>Dearest first</option></select></label></div>
    <div class="grid">${found.map(card).join('') || `<p>Nothing here ${filter ? 'fits that PC' : 'matches'}.${filter && ui.type === 'strip' ? ' There is nowhere on the board to plug a light in.' : ''}</p>`}</div></div></div>`;
}

function loft(k) {
  const { state } = k; const full = state.jobs.length >= R.maxJobs(state);
  const top = '<div class="lofttop"><b>loft finds</b><span>One person\'s junk is another person\'s junk.</span></div>';
  if (R.levelOf(state) < 2) return `${top}<div class="empty"><p>Sellers only answer shops with a bit of a name.</p><p class="soft">Come back at level 2.</p></div>`;
  return `${top}${state.market.map((l) => { const worth = R.resale(state, l.pc); const c = [l.pc.parts.cpu, l.pc.parts.gpu].map((p) => PARTS[p?.id]?.name || 'no graphics card'); return `<article class="ad">${pic(k.photoPc(l, l.pc), 'Photo of the PC')}<div><h3>PC, ${c[0]}, ${c[1]}</h3><p class="who">${face(l.seller)}<b>${esc(l.seller)}</b><small>listed ${dayName(k, l.arrived).toLowerCase()}</small></p><p class="says">“${esc(l.note)}”</p>
    <ul><li>${R.ramGb(l.pc)} GB memory</li><li>${PARTS[l.pc.parts.ssd.id].name}</li><li>${PARTS[l.pc.parts.case.id].name} case</li></ul>${R.owns(state, 'eye') ? `<p class="yes">${k.wrongText(R.faultCount(l.pc))}</p>` : ''}</div>
    <aside><span class="price">${k.money(l.price)}</span><small>Working ones go for about ${k.money(worth)}.</small><button class="main" data-act="used" data-id="${l.id}" data-key="used-${l.id}" ${full || state.cash < l.price ? 'disabled' : ''}>Buy now</button>${full ? '<small class="bad">No room in the shop.</small>' : state.cash < l.price ? '<small class="bad">Not enough money.</small>' : '<small>No returns. No promises.</small>'}</aside></article>`; }).join('') || '<div class="empty"><p>Nothing in the loft today.</p></div>'}`;
}

// The upgrade tree as a map. Each branch grows to the right, and what comes next hangs from what came before.
export function treeMap() {
  const at = {}; const lines = []; const heads = []; let row = 0;
  const put = (id, depth) => {
    const next = Object.keys(TREE).filter((x) => TREE[x].needs === id); const first = row;
    if (next.length) next.forEach((x) => put(x, depth + 1)); else row++;
    at[id] = { x: depth, y: next.length ? next.reduce((n, x) => n + at[x].y, 0) / next.length : first };
    next.forEach((x) => lines.push([id, x]));
  };
  for (const b of Object.keys(BRANCHES)) { heads.push([b, row]); row += 0.55; Object.keys(TREE).filter((id) => TREE[id].branch === b && !TREE[id].needs).forEach((id) => put(id, 0)); row += 0.25; }
  return { at, lines, heads, rows: row };
}
function school(k) {
  const { state, ui } = k; const { at, lines, heads, rows } = treeMap(); const X = 158; const Y = 66; const points = R.skillPoints(state); const next = R.nextLevelXp(state);
  const spot = (id) => [at[id].x * X + 12, at[id].y * Y + 8]; const id = ui.node && TREE[ui.node] ? ui.node : null; const u = TREE[id];
  const why = id && !R.owns(state, id) ? R.whyNotUpgrade(state, id) : '';
  return `<div class="acad"><div class="schooltop"><b>Elbow Grease <em>Academy</em></b><span class="level">You are level <b>${R.levelOf(state)}</b>${next ? ` <progress max="${next}" value="${state.xp}" aria-label="${state.xp} of ${next} experience"></progress>` : ''}</span><span><b>${k.many(points, 'skill point')}</b> to spend. ${next ? 'Each level brings one.' : 'Every 1,000 experience brings another.'}</span></div>
    <div class="map" data-scroll="map"><div style="width:${4 * X + 8}px;height:${rows * Y + 6}px"><svg width="${4 * X}" height="${rows * Y}" aria-hidden="true">${lines.map(([a, b]) => { const [ax, ay] = spot(a); const [bx, by] = spot(b); return `<path d="M${ax + 134} ${ay + 24}C${ax + 150} ${ay + 24} ${bx - 16} ${by + 24} ${bx} ${by + 24}" class="${R.owns(state, a) ? 'lit' : ''}"/>`; }).join('')}</svg>
    ${heads.map(([b, y]) => `<h3 style="top:${y * Y + 8}px">${BRANCHES[b]}</h3>`).join('')}
    ${Object.keys(TREE).map((n) => { const [x, y] = spot(n); const has = R.owns(state, n); const shut = !has && R.whyNotUpgrade(state, n); return `<button class="${has ? 'has' : shut ? 'shut' : 'can'}" style="left:${x}px;top:${y}px" data-act="node" data-id="${n}" data-key="node-${n}" aria-pressed="${n === id}"><b>${TREE[n].name}</b><small>${has ? (TREE[n].price ? '✓ Owned' : '✓ Learned') : TREE[n].price ? k.money(TREE[n].price) : '1 point'}</small></button>`; }).join('')}</div></div>
    <aside>${id ? `<h3>${u.name}</h3><p>${u.text}</p>${R.owns(state, id) ? `<p class="good">✓ ${u.price ? 'Owned' : 'Learned'}</p>` : `<button class="main" data-act="upgrade" data-id="${id}" data-key="upgrade-${id}" ${why ? 'disabled' : ''}>${u.price ? `Buy for ${k.money(u.price)}` : 'Learn for 1 point'}</button>${why ? `<p class="soft">${why}</p>` : ''}`}` : '<p class="soft">Pick a course to see what it teaches. Tools cost money, and skills cost points.</p>'}</aside></div>`;
}

// Everything there is to achieve. What is won comes first, then whatever is closest.
const PATCHES = ['#2f6b5c', '#a8432b', '#34548a', '#8a5a1c', '#6b3f73', '#3d6b34', '#8c3558']; // cloth
export function achievements({ state, money }) {
  const list = Object.entries(GOALS).map(([id, g], i) => ({ id, i, g, won: state.goals.includes(id), n: Math.min(g.now(state), g.of) })).sort((a, b) => b.won - a.won || b.n / b.g.of - a.n / a.g.of);
  return `<p class="soft">${state.goals.length} of ${list.length} won</p><div class="badges">${list.map(({ id, i, g, won, n }) => `<div class="badge ${won ? 'won' : ''}"><i style="--p:${won ? 1 : n / g.of};--c:${PATCHES[i % PATCHES.length]}">${GOAL_SIGNS[id]}</i><b>${g.name}</b><small>${g.text}</small><small>${won ? 'Won' : `${n.toLocaleString('en-US')} of ${g.of.toLocaleString('en-US')} · ${money(g.cash)}`}</small></div>`).join('')}</div>`;
}
const HEADLINES = [
  ['Old repair shop opens its doors again', 'A light was seen on at the back. Nobody knows who is in there, but the kettle has been heard.'], ['“They fixed it,” says local person', 'Word is getting round about the little shop with the red door. Some people have even been back twice.'],
  ['The shop you can trust with your PC', 'Readers have written in, and for once it was not about the bins.'], ['Everybody is talking about the shop with the red door', 'The queue on Saturday reached the bakery. The bakery is delighted.'], ['Best in the city, and it is on our street', 'We asked who the best was. Nobody even stopped to think.'],
];
function news(k) {
  const { state } = k; const own = R.shopName(state); const named = (text) => (own ? text.replace(/the (little )?shop with the red door/gi, esc(own)) : text); const fame = R.popularity(state); const big = Object.values(CONTRACTS).find((c) => c.popular > fame || c.level > R.levelOf(state)); const rank = R.rankOf(state); const next = RANKS[rank + 1]; const special = DAYS[state.event?.id]; const [title, text] = special ? [special.title, special.text] : HEADLINES[rank];
  const last = named(state.finale === FINALE.length ? 'A former owner was seen leaving the shop with the red door on Tuesday. He was smiling. Witnesses are certain.'
    : state.finale ? `A retired repairer has ordered three PCs for a children's workroom. ${state.finale} of 3 are done, we hear.` : next ? 'SEEN: older gentleman, round glasses, looking in at the window of his old shop. He only ever comes back for the best.' : R.levelOf(state) < FINALE_LEVEL ? 'SEEN: older gentleman, round glasses, outside the shop again. “Nearly,” he told us. We do not know what he meant.' : 'SEEN: older gentleman, round glasses, carrying three empty boxes.');
  const all = state.ratings; const avg = all.length ? all.reduce((a, b) => a + b, 0) / all.length : 0; const older = all.length - state.reviews.length;
  return `<div class="paper"><header><h1>The Corner Lamp</h1><p>Day ${state.day} · Tomorrow: ${state.brews ? 'thunder in the night. Pull out your plugs' : R.raining(state, state.day + 1) ? 'rain, bring a coat' : 'dry, more or less'} · Free, and worth it</p></header>
    <section class="lead"><div><h2>${named(title)}</h2><p>${named(text)}</p></div><div class="rank"><small>Our readers call it</small><b>${RANKS[rank].name}</b>${next ? `<progress max="${next.at - RANKS[rank].at}" value="${state.rep - RANKS[rank].at}" aria-label="Reputation"></progress><small>${next.at - state.rep} more good words until “${next.name}”</small>` : '<small>There is nowhere higher to go.</small>'}
      <small class="fame">Popularity, from your latest reviews</small><b>${fame} of 100</b><progress max="100" value="${fame}" aria-label="Popularity"></progress><small>${POPULAR.findLast(([at]) => fame >= at)[1]} ${big ? big.popular > fame ? `${big.client} only works with shops above ${big.popular}.` : `${big.client} would like to work with you, once your shop reaches level ${big.level}.` : 'The largest clients have your number.'}</small></div></section>
    <div class="cols"><section><h3>Reader reviews</h3>${all.length ? `<p class="avg"><b>${avg.toFixed(1)}</b>${stars(Math.round(avg))}<small>${k.many(all.length, 'review')}</small></p>` : ''}${[...state.reviews].reverse().slice(0, 12).map((r) => `<blockquote>${stars(r.stars)}<p>${esc(r.text)}</p><footer>${esc(r.name)}, ${dayName(k, r.day).toLowerCase()}</footer></blockquote>`).join('')}${older > 0 ? `<p class="soft">And ${k.many(older, 'older review')} with stars but no words.</p>` : all.length ? '' : '<p>Nobody has written in yet.</p>'}</section>
    <section><h3>The Lamp Awards</h3>${achievements(k)}
    <h3>Small ads</h3><p class="small">${last}</p></section></div></div>`;
}

// ---------- Storeroom ----------
export function shelves({ state }) {
  const known = R.owns(state, 'tester'); const out = new Map();
  state.items.forEach((item, n) => { const key = [item.id, item.used ? 1 : 0, item.used && known ? (item.broken ? 1 : 0) : ''].join('-') + (R.ownerOf(item) ? `-${item.keep ? 'k' : 'f'}${R.ownerOf(item)}` : '') + (item.kb ? `-${n}` : ''); if (!out.has(key)) out.set(key, { key, item, n, count: 0 }); out.get(key).count++; });
  return [...out.values()].sort((a, b) => Object.keys(TYPES).indexOf(PARTS[a.item.id].type) - Object.keys(TYPES).indexOf(PARTS[b.item.id].type));
}
function stock(k) {
  const { state, ui } = k; const all = shelves(k); const kinds = [...new Set(all.map((s) => PARTS[s.item.id].type))]; const list = all.filter((s) => !kinds.includes(ui.kind) || PARTS[s.item.id].type === ui.kind); const at = all.find((s) => s.key === ui.shelfAt);
  return `<div class="stock"><nav aria-label="Shelves"><button data-act="kind" data-id="" data-key="kind-" aria-pressed="${!kinds.includes(ui.kind)}">Everything</button>${kinds.map((t) => `<button data-act="kind" data-id="${t}" data-key="kind-${t}" aria-pressed="${ui.kind === t}">${TYPES[t]}</button>`).join('')}</nav>
    <div class="racks" data-scroll="racks">${list.map((s) => `<button data-act="shelfat" data-id="${s.key}" data-key="shelf-${s.key}" aria-pressed="${s === at}">${pic(k.photo(s.item.id))}${s.count > 1 ? `<em>×${s.count}</em>` : ''}<b>${PARTS[s.item.id].name}</b>${k.whoseTag(s.item)}<small class="${k.condition(s.item).includes('faulty') ? 'bad' : ''}">${k.condition(s.item)}</small></button>`).join('') || '<div class="empty"><p>The shelves are bare.</p></div>'}
    ${state.boxes.length ? `<div class="van"><b>Still taped up, by the window</b><small>${state.boxes.flatMap((b) => b.parts).map((id) => PARTS[id].name).join(', ')}</small></div>` : ''}${state.orders.length ? `<div class="van"><b>On the van for tomorrow</b><small>${state.orders.flat().map((id) => PARTS[id].name).join(', ')}</small></div>` : ''}</div>
    ${at ? `<aside>${pic(k.photo(at.item.id), PARTS[at.item.id].name)}<h3>${PARTS[at.item.id].name}</h3><p>${k.condition(at.item)}. ${specs(PARTS[at.item.id])}</p>${k.whoseTag(at.item)}${R.ownerOf(at.item) ? `<p class="soft">${at.item.keep ? 'Not yours to sell.' : `Not yours to sell until ${k.whose(at.item)} has the PC back.`}</p>` : `<button data-act="sell" data-id="${at.n}" data-key="sell-${at.key}">Sell one for ${k.money(R.sellPrice(state, at.item))}</button>`}</aside>` : ''}</div>`;
}

// ---------- Room planner ----------
const CHARM = ['Three small things would already make somebody look twice.', 'People slow down as they pass. That adds 1 to your appeal.', 'Children press their noses to it. That adds 2 to your appeal.'];
export const spotPic = (k, s) => (s.decor ? `<i class="wood">${SIGNS[s.decor]}</i>` : pic(k.photo(s.item.id)));
const SHIRT = (tone, short) => `<svg viewBox="0 0 120 100" aria-hidden="true"><path d="M42 14L18 26 ${short ? '8 48 24 56 32 44 32 92 88 92 88 44 96 56 112 48' : '6 88 22 92 32 50 32 92 88 92 88 50 98 92 114 88'} 102 26 78 14C72 24 48 24 42 14z" fill="${tone}" stroke="#0003" stroke-width="2"/><path d="M60 22v68" stroke="#0003" stroke-width="2"/></svg>`;
const hex = (n) => `#${n.toString(16).padStart(6, '0')}`;
const FLOORS = { boards: 'repeating-linear-gradient(0deg,#7d5a3b 0 11px,#5d4029 11px 12px)', lino: 'conic-gradient(#2f3a3f 25%,#d9d2c0 0 50%,#2f3a3f 0 75%,#d9d2c0 0) 0 0/24px 24px', concrete: 'linear-gradient(135deg,#8d9092,#787b7d)', oak: 'repeating-linear-gradient(45deg,#b07d4c 0 8px,#8f6238 8px 9px,#c18d5a 9px 17px,#8f6238 17px 18px)' };
function swatch(id) { const f = FITTINGS[id]; return f.kind === 'paint' ? `<i style="background:${hex(f.tone)}"></i>` : f.kind === 'floor' ? `<i style="background:${FLOORS[id]}"></i>` : f.kind === 'lamps' ? `<i style="background:radial-gradient(circle at 50% 60%,#fff,${hex(f.tone)} 45%,#38424a 47%)"></i>` : f.kind === 'sleeves' ? `<i>${SHIRT(hex(f.tone), f.short)}</i>` : `<i class="wood">${SIGNS[id]}</i>`; }
function plan(k) {
  const { state, ui } = k; const id = FITTINGS[ui.planAt] ? ui.planAt : null; const f = FITTINGS[id]; const n = R.appeal(state);
  const has = id && R.hasFitting(state, id); const why = id ? R.whyNotFitting(state, id) : ''; const stays = (x) => !LOOKS[FITTINGS[x].kind]; const up = id && (state.fit[f.kind] === id || (has && stays(id))); // furniture and gear are not a choice of looks
  // A picture of a room shows it with the rooms it needs, or there would be a hole in the wall.
  const look = !id || f.kind === 'sleeves' ? state.fit : stays(id) ? { ...state.fit, owned: [...new Set([...state.fit.owned, id, ...[f.needs || []].flat()])] } : { ...state.fit, [f.kind]: id };
  const inUse = (x) => state.fit[FITTINGS[x].kind] === x || (stays(x) && R.hasFitting(state, x));
  return `<div class="plan"><nav data-scroll="plan" aria-label="Things to choose">${[['gear', 'Gear for harder jobs'], ['room', 'More room'], ['extra', 'Furniture'], ['decor', 'For the shelf in the window'], ...Object.entries(LOOKS)].map(([kind, name]) => `<h3>${name}</h3><div>${Object.keys(FITTINGS).filter((x) => FITTINGS[x].kind === kind).map((x) => `<button data-act="planat" data-id="${x}" data-key="plan-${x}" aria-pressed="${x === id}" class="${inUse(x) ? 'up' : ''}">${swatch(x)}<small>${FITTINGS[x].name}</small></button>`).join('')}</div>`).join('')}</nav>
    <section><div class="view">${f?.kind === 'sleeves' ? SHIRT(hex(f.tone), f.short) : pic(k.photoRoom(look, ['annex', 'backroom', 'bigfloor', 'wetbench'].includes(id) ? id : id === 'front' || id === 'window' || f?.kind === 'decor' ? 'front' : ''), 'Your shop with this choice')}<span>${id && !up ? 'Preview' : 'Your shop now'}</span></div>
    ${id ? `<div class="about"><div><h3>${f.name}</h3><p>${[f.text, f.appeal && !state.free ? `Appeal ${f.appeal}.` : !f.price ? 'Came with the shop.' : !stays(id) && 'Just for you.'].filter(Boolean).join(' ')}</p></div>${up ? `<b class="good">✓ ${stays(id) ? 'Yours' : 'In use'}</b>` : `<div><button class="main" data-act="fit" data-id="${id}" data-key="fit-${id}" ${why ? 'disabled' : ''}>${has ? 'Use this' : `Buy: ${k.money(f.price)}`}</button>${why ? `<small>${why}</small>` : ''}</div>`}</div>` : '<p class="soft">Choose something to see how it would look.</p>'}
    ${state.free ? '' : `<p class="appeal"><b>Appeal ${n}</b> ${n ? `New customers pay ${R.appealPay(state)}% more for your work.` : 'A smarter shop brings customers who pay more.'}</p>`}
    ${R.hasFitting(state, 'front') ? `<h3>On the shelf in the window</h3><div class="spots">${state.front.spots.map((s, i) => `<button data-act="spotat" data-id="${i}" data-key="spot-${i}" aria-label="Place ${i + 1}: ${s ? k.spotName(s) : 'empty'}">${s ? spotPic(k, s) : '<i>+</i>'}</button>`).join('')}</div><p class="soft">${CHARM[R.charm(state)]}</p><div class="row"><button data-act="signedit" data-key="signedit">Change your sign</button></div>` : ''}
    ${R.hasFitting(state, 'window') ? `<h3>${R.isOpen(state, 'annex') ? 'In the window and next door' : 'In the window'} (${state.display.length} of ${R.showPlaces(state)})</h3>${state.display.map((d, i) => `<div class="shown">${pic(k.photoPc(d, d.pc))}<div><b>${esc(d.subject)}</b><small>${k.showText(d)}</small></div><button data-act="unshow" data-id="${i}" data-key="unshow-${i}">${state.free ? 'Take it back' : `Sell for ${k.money(R.resale(state, d.pc))}`}</button></div>`).join('') || `<p class="soft">Empty. Finish a ${state.free ? '' : 'used '}PC, then put it in the window.</p>`}` : ''}</section></div>`;
}

// ---------- Bank ----------
const KINDS = { jobs: 'Jobs', parts: 'Parts', used: 'Used PCs', shop: 'Shop and tools', rent: 'Rent and power', goals: 'Achievements' };
function bank(k) {
  const { state } = k; const week = state.ledger.filter((l) => state.day - l.day < 7); const sum = (list) => list.reduce((n, l) => n + l.amount, 0); const days = [...new Set(state.ledger.map((l) => l.day))].reverse().slice(0, 14);
  const due = R.BILL_EVERY - (state.day % R.BILL_EVERY);
  return `<div class="bank" data-scroll="bank"><header><small>${esc(R.shopName(state) || 'Shop account')}</small><b class="${state.cash < 0 ? 'minus' : ''}">${k.money(state.cash)}</b><small>You can go ${k.money(-R.OVERDRAFT)} below zero. Rent of ${k.money(R.rentOf(state))} is due in ${k.many(due, 'day')}.</small></header>
    <section><h3>Last seven days</h3>${Object.entries(KINDS).map(([id, name]) => { const list = week.filter((l) => l.kind === id); return list.length ? `<div class="sum"><i>${SIGNS[id]}</i><span>${name}</span><b class="${sum(list) < 0 ? '' : 'plus'}">${sum(list) < 0 ? '' : '+'}${k.money(sum(list))}</b></div>` : ''; }).join('') || '<p class="soft">No payments yet.</p>'}${week.length ? `<div class="sum total"><i></i><span>Altogether</span><b class="${sum(week) < 0 ? '' : 'plus'}">${sum(week) < 0 ? '' : '+'}${k.money(sum(week))}</b></div>` : ''}</section>
    <section><h3>Statement</h3>${days.map((d) => `<h4>${dayName(k, d)}</h4>${state.ledger.filter((l) => l.day === d).reverse().map((l) => `<div class="sum"><i>${SIGNS[l.kind] || ''}</i><span>${esc(l.text)}</span><b class="${l.amount > 0 ? 'plus' : ''}">${l.amount > 0 ? '+' : ''}${k.money(l.amount)}</b></div>`).join('')}`).join('') || '<p class="soft">Your statement starts with your next payment.</p>'}</section></div>`;
}

// ---------- Music ----------
function hum(k) {
  const { prefs, stations } = k; const at = prefs.station % stations.length; const on = prefs.music && prefs.sound;
  return `<div class="hum ${on ? 'on' : ''}"><div class="cover" style="--a:${stations[at].art[0]};--b:${stations[at].art[1]}">${'<i></i>'.repeat(9)}</div><h3>${stations[at].name}</h3><p class="soft">${stations[at].about}</p>
    <div class="keys"><button data-act="station" data-id="-1" data-key="st-prev" aria-label="Previous">⏮</button><button class="main" data-act="tune" data-key="tune" aria-label="${on ? 'Pause' : 'Play'}">${on ? '❚❚' : '▶'}</button><button data-act="station" data-id="1" data-key="st-next" aria-label="Next">⏭</button></div>
    <label>Volume <input type="range" data-act="tunes" data-key="tunes" min="0" max="1" step="0.05" value="${prefs.tunes}"></label></div>`;
}

// PDF files with help, one page for each kind of trouble. The search looks through all of them at once.
function guides({ ui, many, plate }) {
  const { find, at } = ui.guide; const word = find.trim(); const found = word ? seek(word) : []; const open = pageOf(at);
  const show = (text) => marked(text, word).map(([s, hit]) => (hit ? `<mark>${esc(s)}</mark>` : esc(s))).join('');
  const hitLine = (p) => [...p.see, ...p.steps].find((x) => marked(x, word).some(([, hit]) => hit)) || p.see[0];
  const link = (p, more) => `<button data-act="guide" data-id="${p.id}" data-key="guide-${p.id}" aria-pressed="${p === open}">${more}</button>`;
  const list = word ? `<h3 role="status">${found.length ? `${many(found.length, 'page')} found` : 'Nothing found'}</h3>${found.map((p) => link(p, `<b>${show(p.title)}</b><small>${show(hitLine(p))}</small><i>${p.guide.file}</i>`)).join('') || '<p class="soft">Try the words on the screen, the name of the light, or one word from the letter.</p>'}`
    : open ? `<h3>${open.guide.title}</h3>${open.guide.pages.map((p) => pageOf(p.id)).map((p) => link(p, p.title)).join('')}` : '<p class="soft">Type what you see, hear or read. “black screen”, “beeps”, “VGA light”.</p>';
  const step = (by, text, sign) => { const next = open.guide.pages[open.i + by]; return `<button data-act="guide" data-id="${next?.id || ''}" data-key="guideturn${by}" aria-label="${text}" ${next ? '' : 'disabled'}>${sign}</button>`; };
  const sheet = open && `<div class="pdfbar"><button data-act="guide" data-id="" data-key="guide-all">‹ All files</button><b>${open.guide.file}</b>${step(-1, 'Page before', '‹')}<span>${open.i + 1} / ${open.guide.pages.length}</span>${step(1, 'Next page', '›')}</div>
    <div class="pdf" data-scroll="pdf-${open.id}"><section class="sheet" style="--c:${open.guide.ink}"><header>${open.guide.title}</header><h2>${show(open.title)}</h2><h4>What you see</h4><ul>${open.see.map((x) => `<li>${show(x)}</li>`).join('')}</ul>${plateHtml(open.id, plate)}<h4>What to do</h4><ol>${open.steps.map((x) => `<li>${show(x)}</li>`).join('')}</ol>${open.note ? `<p class="note">${show(open.note)}</p>` : ''}<footer><span>${open.guide.by}</span><span>${open.i + 1}</span></footer></section></div>`;
  return `<div class="guides ${open ? 'reading' : ''}"><nav data-scroll="guides" aria-label="Pages"><input type="search" data-act="seek" data-key="seek" placeholder="Search all guides" aria-label="Search all guides" value="${esc(find)}">${list}</nav>
    <article>${sheet || `<div class="covers" data-scroll="covers">${GUIDES.map((g) => `<button data-act="guide" data-id="${g.pages[0].id}" data-key="cover-${g.id}"><i style="--c:${g.ink}"><b>${g.title}</b></i><span><b>${g.file}</b><small>${many(g.pages.length, 'page')}. ${g.about}</small></span></button>`).join('')}</div>`}</article></div>`;
}

export const appHtml = { mail, web, stock, guides, plan, bank, hum };
