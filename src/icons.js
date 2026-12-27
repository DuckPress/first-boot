// App icons, drawn here so the game needs no image files. Every one is invented.
const tile = (a, b, inside, id) => `<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="g-${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="11" fill="url(#g-${id})"/>${inside}</svg>`;
const line = 'fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
// Small line drawings in the colour of the text around them.
const sign = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
export const SIGNS = {
  safe: sign('M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3'), unsafe: sign('M12 4l9 16H3zM12 10v4M12 17v.1'),
  jobs: sign('M14.500 6.500a4 4 0 0 1 5-1l-2.500 2.500 1 2 2 .5 1.500-2a4 4 0 0 1-6 4.500L8 20.500 4 16.500 11.500 9a4 4 0 0 1 3-2.500z'), parts: sign('M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8'), used: sign('M4 5h16v11H4zM12 16v4M8 20h8'),
  shop: sign('M4 10l2-5h12l2 5M5 10v9h14v-9M4 10h16M10 19v-5h4v5'), rent: sign('M4 11l8-7 8 7M6 10v10h12V10'), goals: sign('M12 4l2.500 5 5.500.8-4 3.900 1 5.500-5-2.700-5 2.700 1-5.500-4-3.900 5.500-.8z'),
  window: sign('M4 5h16v14H4zM8 9h8v6H8z'), bench2: sign('M3 8h18M6 8v11M18 8v11M6 13h12'), front: sign('M3 5h18v3H3zM4 8v12h16V8M10 8v12M14 11h3v9'), fern: sign('M8 15h8l-1 6H9zM12 15V6M12 11c-4 0-5-3-5-5 3 0 5 2 5 5zM12 9c4 0 5-3 5-5-3 0-5 2-5 5z'), robot: sign('M8 4h8v5H8zM6 11h12v6H6zM9 17v4M15 17v4M12 2v2'), kettle: sign('M6 20h12l-1-9a5 5 0 0 0-10 0zM17 13l4-3M9 5h6'), beige: sign('M5 4h14v9H5zM3 16h18v4H3zM7 18h8'), film: sign('M6 3h12v18H6zM9 7h6M9 17c0-5 6-3 6-8'), spicerack: sign('M5 3h14v18H5zM5 8h14M5 13h14M5 18h14M8 5.500h.1M8 10.500h.1M8 15.500h.1'), lido: sign('M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12zM12 9V4M12 9l4 3M12 9l-4 3M12 15v5M8 20h8'), lantern: sign('M12 2v3M7 8c0-2 2-3 5-3s5 1 5 3v6c0 2-2 3-5 3s-5-1-5-3zM7 11h10M12 17v4'), dock: sign('M4 11h16v7H4zM8 14.5h2M13 14.5h2M12 11V6M9 6h6'), annex: sign('M3 20V10l6-5 6 5v10zM15 20h6v-8l-6-2M8 20v-5h2v5'), backroom: sign('M4 20V5h16v15M9 20V10h6v10M12 5v2'), bigfloor: sign('M3 8l9-4 9 4v12H3zM8 20v-8M16 20v-8'), wetbench: sign('M3 9h18M5 9v10M19 9v10M12 12c2 3 2 4 0 5-2-1-2-2 0-5'),
  solder: sign('M4 20l6-6M9 11l4 4 7-9-2-2z'), copier: sign('M4 5h6v9H4zM14 5h6v9h-6zM4 18h16M10 9h4M12 7l2 2-2 2'), heatcam: sign('M4 8h12v10H4zM16 11l4-2v8l-4-2M8 13a2 2 0 1 0 4 0 2 2 0 0 0-4 0z'), waker: sign('M6 9h12v7H6zM8 9V5M11 9V5M14 9V5M16 9V5M9 16v4M15 16v4'), surge: sign('M3 9h18v6H3zM6 12h1M10 12h1M14 12h1M18 12h1'), battery: sign('M5 7h12v11H5zM8 7V4h6v3M11 9l-2 4h4l-2 4'), rig: sign('M5 4h14v7H5zM5 13h14v7H5zM8 7.500h.1M8 16.500h.1M12 7.500h4M12 16.500h4'), tuner: sign('M13 3L5 14h6l-1 7 9-12h-6z'), keymat: sign('M3 7h18v10H3zM7 10.500h.1M11 10.500h.1M15 10.500h.1M8 14h8'),
};
// One for each achievement: see goals.js.
export const GOAL_SIGNS = {
  first: sign('M5 3h9v18H5zM8 7h3M8 10h3M16 15l2 2 4-5'),
  streak: sign('M5 5v14M9 5v14M13 5v14M17 5v14M3 17L20 7'),
  counter: sign('M4 17h16M6 17a6 6 0 0 1 12 0M12 11V8M10 8h4M3 20h18'),
  rush: sign('M12 7a7 7 0 1 0 .1 0zM12 14v-4M10 3h4M12 3v4M18 7l2-2'),
  flip: sign('M4 12a8 8 0 0 1 14-5l2 2M20 4v5h-5M20 12a8 8 0 0 1-14 5l-2-2M4 20v-5h5'),
  friends: sign('M12 11a3 3 0 1 0-.1 0zM6 20c0-4 3-6 6-6s6 2 6 6M5 10a2 2 0 1 0-.1 0zM2 17c0-2 1-4 3-4M19 10a2 2 0 1 0-.1 0zM22 17c0-2-1-4-3-4'),
  show: sign('M6 4h12l4 6-10 11L2 10zM2 10h20M9 10l3 11 3-11-3-6z'),
  faults: sign('M10 4a6 6 0 1 0 .1 0zM15 15l6 6M8 10h4M10 8v4'),
  loop: sign('M12 3c-5 7-6 9-6 12a6 6 0 0 0 12 0c0-3-1-5-6-12zM9 15a3 3 0 0 0 3 3'),
  dressed: sign('M3 4h18v16H3zM3 16h18M6 16v-4h4v4M14 16l2-5 2 5'),
  proper: sign('M4 10l2-5h12l2 5M5 10v9h14v-9M4 10h16M10 19v-5h4v5'),
  fifty: sign('M10 6H5v5c5-2 6 1 6 3a3 3 0 0 1-6 1M17 6a3 5 0 0 1 3 5v2a3 5 0 0 1-6 0v-2a3 5 0 0 1 3-5z'),
  mend: sign('M3 21l7-7M9 12l3 3 8-9-3-3zM5 13c-3-2 1-4-1-7 3 1 1-3 3-4'),
  rescue: sign('M12 3a9 9 0 1 0 .1 0zM12 8a4 4 0 1 0 .1 0zM5.600 5.600l3.500 3.500M14.900 14.900l3.500 3.500M18.400 5.600l-3.500 3.500M9.100 14.900l-3.500 3.500'),
  tune: sign('M4 18a9 9 0 1 1 16 0M12 16l5-7M7 10l1 1M12 6v1.500M4 18h3M17 18h3'),
  neat: sign('M3 18c4 0 4-12 8-12s0 12 4 12h1M16 14h4v8h-4zM20 16h2M20 20h2'),
  keys: sign('M5 20L7 6h10l2 14zM8 6l1-2h6l1 2M9 15l3-6 3 6M10 13h4'),
  contract: sign('M5 3h14v18H5zM8 7h8M8 10h8M8 17c2-4 3 2 4-1s2 2 4 0'),
  gear: sign('M12 8a4 4 0 1 0 .1 0zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2'),
  tools: sign('M3 9h18v11H3zM8 9V5h8v4M3 14h18M10 13v3h4v-3'),
  annex: sign('M3 4h18v16H3zM3 9h6M15 9h6M3 14h5M16 14h5M9 4v3M9 20c-2-6 0-9 3-9s5 3 3 9'),
  floor: sign('M4 5h12v5H4zM16 6c3 0 4 2 4 4M9 10v11h3V10'),
  ten: sign('M3 4v7M6 4v7M9 4v7M12 4v7M2 10l12-5M10 13v7M13 13v7M16 13v7M19 13v7M9 19l12-5'),
  month: sign('M4 5h16v15H4zM4 10h16M8 3v4M16 3v4M8 14h.1M12 14h.1M16 14h.1M8 17h.1M12 17h.1'),
  saved: sign('M3 12a9 8 0 0 1 18 0zM12 12v7a2 2 0 0 0 4 0M12 4V2'),
  hundred: sign('M3 8l2-2v12M11 6a3 4 0 0 0-3 4v4a3 4 0 0 0 6 0v-4a3 4 0 0 0-3-4zM19 6a3 4 0 0 0-3 4v4a3 4 0 0 0 6 0v-4a3 4 0 0 0-3-4z'),
};
export const ICONS = {
  mail: tile('#5aa9e6', '#2f6fb0', `<rect x="10" y="14" width="28" height="20" rx="3" fill="#fff"/><path d="M11 16l13 10 13-10" fill="none" stroke="#2f6fb0" stroke-width="2.6"/>`, 'mail'),
  web: tile('#3bb3a4', '#1f5f63', `<circle cx="24" cy="24" r="12" ${line}/><path d="M12 24h24M24 12c-8 7-8 17 0 24c8-7 8-17 0-24" ${line} stroke-width="2.2"/>`, 'web'),
  parts: tile('#f2a03d', '#d0702a', `<path d="M12 19l12-6 12 6v12l-12 6-12-6z" fill="#fff2dc"/><path d="M12 19l12 6 12-6M24 25v12" fill="none" stroke="#c26526" stroke-width="2.4"/>`, 'parts'),
  loft: tile('#b98a5e', '#7a5236', `<path d="M10 24L24 12l14 12" ${line}/><path d="M14 23v13h20V23" fill="#fff2dc"/><rect x="20" y="27" width="8" height="9" fill="#7a5236"/>`, 'loft'),
  stock: tile('#8fa3ae', '#566872', `<path d="M11 15h26M11 24h26M11 33h26" ${line}/><path d="M14 10h6v4h-6zM24 18h9v5h-9zM13 27h8v5h-8z" fill="#ffc83d"/>`, 'stock'),
  guides: tile('#d9604c', '#a02f26', `<path d="M14 10h14l7 7v21H14z" fill="#fff"/><path d="M28 10l7 7h-7z" fill="#f0b9ae"/><path d="M18 22h13M18 27h13M18 32h8" stroke="#a02f26" stroke-width="2.2" stroke-linecap="round"/>`, 'guides'),
  plan: tile('#e2705a', '#b0432f', `<path d="M11 12h26v24H11zM11 24h12M29 24h8M23 12v7M23 29v7" ${line} stroke-width="2.6"/>`, 'plan'),
  bank: tile('#f29bb7', '#d05f86', `<ellipse cx="23" cy="25" rx="11" ry="8.5" fill="#fff"/><path d="M16 31v5M29 31v5" ${line}/><circle cx="33" cy="24" r="4" fill="#fff"/><path d="M20 19h6" stroke="#d05f86" stroke-width="2.4" stroke-linecap="round"/><circle cx="29" cy="22.500" r="1.300" fill="#7a2f4c"/>`, 'bank'),
  hum: tile('#7a6be0', '#4a3aa8', `<path d="M19 33V15l14-3v17" ${line}/><circle cx="15.500" cy="33" r="4" fill="#fff"/><circle cx="29.500" cy="29.500" r="4" fill="#fff"/>`, 'hum'),
  school: tile('#5c9e58', '#33683a', `<path d="M8 20l16-7 16 7-16 7z" fill="#fff"/><path d="M15 25v7c5 4 13 4 18 0v-7M38 21v9" ${line} stroke-width="2.4"/>`, 'school'),
  news: tile('#4a555c', '#22292d', `<rect x="11" y="12" width="26" height="24" rx="2" fill="#f4efe2"/><path d="M14 17h20" stroke="#22292d" stroke-width="3"/><path d="M14 23h9M14 27h9M14 31h9M27 23h7v8h-7z" stroke="#6b757b" stroke-width="1.800" fill="none"/>`, 'news'),
  sieve: tile('#4fb0c9', '#23708a', `<path d="M10 17h28c0 10-6 17-14 17s-14-7-14-17z" fill="#fff"/><path d="M36 15l5-4" ${line}/><g fill="#23708a"><circle cx="18" cy="22" r="1.700"/><circle cx="24" cy="22" r="1.700"/><circle cx="30" cy="22" r="1.700"/><circle cx="21" cy="27" r="1.700"/><circle cx="27" cy="27" r="1.700"/></g>`, 'sieve'),
  mark: tile('#e24f7a', '#7a1f5c', `<path d="M11 33a13 13 0 1 1 26 0" ${line}/><path d="M24 33l7-11" stroke="#ffc83d" stroke-width="3.400" stroke-linecap="round"/><circle cx="24" cy="33" r="3" fill="#fff"/>`, 'mark'),
  links: tile('#5b7fd6', '#33458f', `<path d="M12 21c7-7 17-7 24 0M17 27c4-4 10-4 14 0" ${line}/><circle cx="24" cy="34" r="3" fill="#ffc83d"/>`, 'links'),
  system: tile('#7e8c94', '#444f56', `<rect x="14" y="14" width="20" height="20" rx="3" ${line}/><rect x="20" y="20" width="8" height="8" fill="#ffc83d"/><path d="M19 9v5M29 9v5M19 34v5M29 34v5M9 19h5M9 29h5M34 19h5M34 29h5" ${line} stroke-width="2.200"/>`, 'system'),
  rescue: tile('#6fae9c', '#2f6b5c', `<rect x="12" y="13" width="24" height="22" rx="3" fill="#fff"/><path d="M24 17v11M19 24l5 5 5-5M17 32h14" fill="none" stroke="#2f6b5c" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>`, 'rescue'),
  tuner: tile('#f0b429', '#b8621b', `<path d="M27 9L14 27h9l-3 13 14-19h-9z" fill="#fff"/>`, 'tuner'),
  folder: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 13a3 3 0 0 1 3-3h11l4 5h17a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#e0a52e"/><path d="M5 20h38v17a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#ffc957"/></svg>',
  flame: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6c2 8 9 11 9 19a9 9 0 0 1-18 0c0-5 3-7 4-11 2 2 3 4 3 6 2-3 3-8 2-14z" fill="#ffc83d"/><path d="M24 22c1 4 4 5 4 8a4 4 0 0 1-8 0c0-3 3-4 4-8z" fill="#fff6dc"/><rect x="12" y="36" width="24" height="6" rx="3" fill="#e9e4d8"/></svg>',
};
