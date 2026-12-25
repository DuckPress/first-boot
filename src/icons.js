// App icons, drawn here so the game needs no image files. Every one is invented.
const tile = (a, b, inside, id) => `<svg viewBox="0 0 48 48" aria-hidden="true"><defs><linearGradient id="g-${id}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect x="2" y="2" width="44" height="44" rx="11" fill="url(#g-${id})"/>${inside}</svg>`;
const line = 'fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
export const ICONS = {
  mail: tile('#5aa9e6', '#2f6fb0', `<rect x="10" y="14" width="28" height="20" rx="3" fill="#fff"/><path d="M11 16l13 10 13-10" fill="none" stroke="#2f6fb0" stroke-width="2.6"/>`, 'mail'),
  web: tile('#3bb3a4', '#1f5f63', `<circle cx="24" cy="24" r="12" ${line}/><path d="M12 24h24M24 12c-8 7-8 17 0 24c8-7 8-17 0-24" ${line} stroke-width="2.2"/>`, 'web'),
  parts: tile('#f2a03d', '#d0702a', `<path d="M12 19l12-6 12 6v12l-12 6-12-6z" fill="#fff2dc"/><path d="M12 19l12 6 12-6M24 25v12" fill="none" stroke="#c26526" stroke-width="2.4"/>`, 'parts'),
  loft: tile('#b98a5e', '#7a5236', `<path d="M10 24L24 12l14 12" ${line}/><path d="M14 23v13h20V23" fill="#fff2dc"/><rect x="20" y="27" width="8" height="9" fill="#7a5236"/>`, 'loft'),
  stock: tile('#8fa3ae', '#566872', `<path d="M11 15h26M11 24h26M11 33h26" ${line}/><path d="M14 10h6v4h-6zM24 18h9v5h-9zM13 27h8v5h-8z" fill="#ffc83d"/>`, 'stock'),
  plan: tile('#e2705a', '#b0432f', `<path d="M11 12h26v24H11zM11 24h12M29 24h8M23 12v7M23 29v7" ${line} stroke-width="2.6"/>`, 'plan'),
  bank: tile('#f29bb7', '#d05f86', `<ellipse cx="23" cy="25" rx="11" ry="8.5" fill="#fff"/><path d="M16 31v5M29 31v5" ${line}/><circle cx="33" cy="24" r="4" fill="#fff"/><path d="M20 19h6" stroke="#d05f86" stroke-width="2.4" stroke-linecap="round"/><circle cx="29" cy="22.500" r="1.300" fill="#7a2f4c"/>`, 'bank'),
  hum: tile('#7a6be0', '#4a3aa8', `<path d="M19 33V15l14-3v17" ${line}/><circle cx="15.500" cy="33" r="4" fill="#fff"/><circle cx="29.500" cy="29.500" r="4" fill="#fff"/>`, 'hum'),
  school: tile('#5c9e58', '#33683a', `<path d="M8 20l16-7 16 7-16 7z" fill="#fff"/><path d="M15 25v7c5 4 13 4 18 0v-7M38 21v9" ${line} stroke-width="2.4"/>`, 'school'),
  news: tile('#4a555c', '#22292d', `<rect x="11" y="12" width="26" height="24" rx="2" fill="#f4efe2"/><path d="M14 17h20" stroke="#22292d" stroke-width="3"/><path d="M14 23h9M14 27h9M14 31h9M27 23h7v8h-7z" stroke="#6b757b" stroke-width="1.800" fill="none"/>`, 'news'),
  sieve: tile('#4fb0c9', '#23708a', `<path d="M10 17h28c0 10-6 17-14 17s-14-7-14-17z" fill="#fff"/><path d="M36 15l5-4" ${line}/><g fill="#23708a"><circle cx="18" cy="22" r="1.700"/><circle cx="24" cy="22" r="1.700"/><circle cx="30" cy="22" r="1.700"/><circle cx="21" cy="27" r="1.700"/><circle cx="27" cy="27" r="1.700"/></g>`, 'sieve'),
  mark: tile('#e24f7a', '#7a1f5c', `<path d="M11 33a13 13 0 1 1 26 0" ${line}/><path d="M24 33l7-11" stroke="#ffc83d" stroke-width="3.400" stroke-linecap="round"/><circle cx="24" cy="33" r="3" fill="#fff"/>`, 'mark'),
  system: tile('#7e8c94', '#444f56', `<rect x="14" y="14" width="20" height="20" rx="3" ${line}/><rect x="20" y="20" width="8" height="8" fill="#ffc83d"/><path d="M19 9v5M29 9v5M19 34v5M29 34v5M9 19h5M9 29h5M34 19h5M34 29h5" ${line} stroke-width="2.200"/>`, 'system'),
  rescue: tile('#6fae9c', '#2f6b5c', `<rect x="12" y="13" width="24" height="22" rx="3" fill="#fff"/><path d="M24 17v11M19 24l5 5 5-5M17 32h14" fill="none" stroke="#2f6b5c" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>`, 'rescue'),
  tuner: tile('#f0b429', '#b8621b', `<path d="M27 9L14 27h9l-3 13 14-19h-9z" fill="#fff"/>`, 'tuner'),
  folder: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M5 13a3 3 0 0 1 3-3h11l4 5h17a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#e0a52e"/><path d="M5 20h38v17a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3z" fill="#ffc957"/></svg>',
  flame: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6c2 8 9 11 9 19a9 9 0 0 1-18 0c0-5 3-7 4-11 2 2 3 4 3 6 2-3 3-8 2-14z" fill="#ffc83d"/><path d="M24 22c1 4 4 5 4 8a4 4 0 0 1-8 0c0-3 3-4 4-8z" fill="#fff6dc"/><rect x="12" y="36" width="24" height="6" rx="3" fill="#e9e4d8"/></svg>',
};
