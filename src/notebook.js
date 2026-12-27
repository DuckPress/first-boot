// The old owner's notebook: real paper, two pages at a time. The faults somebody has met come first, and then the notes he left around the shop.
import { NOTES, SYMPTOMS, LESSONS } from './people.js';

const PER = 2; // things on one page, so that a page never has to scroll on a laptop
const chapter = (head, set, key, notes, none) => {
  const all = Object.keys(set).filter((id) => notes.includes(key(id))).map((id) => ({ key: key(id), ...set[id] })); const pages = [];
  for (let i = 0; i < all.length; i += PER) pages.push({ head: i ? '' : head, items: all.slice(i, i + PER) });
  return pages.length || !none ? pages : [{ head, items: [], none }];
};
export const leaves = (notes) => [
  ...chapter('Faults you have met', SYMPTOMS, (id) => `fault:${id}`, notes),
  ...chapter('Stranger things', LESSONS, (id) => `odd:${id}`, notes),
  ...chapter(`His notes, ${Object.keys(NOTES).filter((id) => notes.includes(id)).length} of ${Object.keys(NOTES).length}`, NOTES, (id) => id, notes, 'Empty. He used to stick them everywhere.'),
];
// The left page of the pair that something is written on.
export const leafOf = (notes, key) => { const i = leaves(notes).findIndex((p) => p.items.some((x) => x.key === key)); return Math.max(0, i - (i % 2)); };
export const turnTo = (notes, at, by) => { const last = leaves(notes).length - 1; return Math.max(0, Math.min(last - (last % 2), at + by * 2)); };

// What he drew in the margin.
const DOODLES = {
  'fault:none': '<path d="M4 26q7-9 14 0t14 0 14 0"/><path d="M52 18h9v14h-9zM61 22h6M61 28h6"/>', 'fault:dram': '<path d="M14 6l5 1-5 32-5-1zM34 6l5 1-5 32-5-1zM52 16q0-6 5-6t5 5-6 8v4M56 32v2"/>',
  'fault:leak': '<path d="M22 6q-12 15-12 21a12 12 0 0 0 24 0q0-6-12-21zM16 28q1 6 6 6"/><path d="M46 38q10-5 20 0"/>', 'fault:heat': '<path d="M14 42L20 4M34 42L30 4M15 34h18M17 25h15M19 7h11"/><path d="M52 40q-8-8 2-18 2 6 5 7 1-5-1-9 10 9 3 20"/>',
  shelf: '<path d="M6 30q-2-12 10-10 4-12 15-6 12-4 12 8 9 4 2 10-18 4-37-1zM16 24l4 3M30 20l-3 4"/>', window: '<path d="M10 12l30-6 4 9-31 7zM44 9l9-1M11 17l-6 2"/><path d="M4 36q9-6 14 0t12-2"/>', back: '<path d="M10 8h26v32H10zM15 14h7v5h-7zM15 24h7v5h-7zM52 36q-22 8-24-9"/><path d="M52 32v8M56 33v6"/>',
};
const doodle = (key) => (DOODLES[key] ? `<svg class="doodle" viewBox="0 0 70 46" aria-hidden="true">${DOODLES[key]}</svg>` : '');

export function bookHtml(notes, at) {
  const all = leaves(notes); const page = (i) => {
    const p = all[i]; if (!p) return '<section></section>';
    return `<section>${p.head ? `<h3 class="head">${p.head}</h3>` : ''}${p.none ? `<p>${p.none}</p>` : ''}${p.items.map((x) => `<article>${doodle(x.key)}<h3>${x.title}</h3><p>${x.text}</p></article>`).join('')}<small>${i + 1}</small></section>`;
  };
  const turn = (by, text, off) => `<button data-act="leaf" data-id="${by}" data-key="leaf${by}" aria-label="${text}" ${off ? 'disabled' : ''}>${by < 0 ? '←' : '→'}</button>`;
  return `<h2 class="sr">Notebook</h2><div class="spread">${page(at)}${page(at + 1)}</div><nav>${turn(-1, 'Turn a page back', at <= 0)}${turn(1, 'Turn the page', at + 2 >= all.length)}</nav>`;
}
