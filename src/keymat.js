// The keyboard mat: choose what a keyboard is made of, see it, hear it, and build it. Plain text made from the choices, so it can be tested without a screen.
import * as KB from './keyboards.js';

const TABS = { deep: 'Depth', size: 'Size', case: 'Case', mount: 'Mounting', plate: 'Plate', switch: 'Switches', caps: 'Keycaps', colour: 'Colours', mods: 'Mods' };
const BODY = { plastic: '#3a4249', acrylic: '#bfe3ea', wood: '#8a5a38', aluminium: '#aeb8bf', concrete: '#a3a39c', cloth: '#3a3f45', bowls: '#23272b', sealed: '#e9ebea', pancake: '#d5dadd', lodestone: '#1b1f23' };
const LABELS = { Space: '', Escape: 'Esc', Backspace: '←', Enter: '↵', ShiftLeft: '⇧', ShiftRight: '⇧', CapsLock: 'Caps', Tab: 'Tab', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Minus: '-', Equal: '=', BracketLeft: '[', BracketRight: ']', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', Backslash: '\\', Backquote: '`' };
const label = (code) => LABELS[code] ?? (/^(Key|Digit)/.test(code) ? code.at(-1) : /^F\d/.test(code) ? code : '');
const dark = (hex) => parseInt(hex.slice(1, 3), 16) * 0.3 + parseInt(hex.slice(3, 5), 16) * 0.6 + parseInt(hex.slice(5, 7), 16) * 0.1 < 130;

// The board from above. Each key can be pressed, with the mouse or the real thing.
export function picture(kb) {
  const { keys, w, h } = KB.keysOf(kb.size); const U = 40; const tones = KB.COLOURWAYS[kb.colour].tones; const round = { thin: 5, flat: 5, thick: 4, tall: 9, china: 11, large: 5 }[kb.caps]; const inset = { thin: 6, flat: 4, thick: 6, tall: 8, china: 6, large: 4 }[kb.caps];
  return `<svg class="board" viewBox="${-18} ${-18} ${w * U + 36} ${h * U + 36}" role="img" aria-label="Your keyboard, ${KB.SIZES[kb.size].name}"><rect x="-16" y="-16" width="${w * U + 32}" height="${h * U + 32}" rx="14" fill="${BODY[kb.case]}" ${kb.case === 'acrylic' ? 'fill-opacity=".55"' : ''}/><rect x="-5" y="-5" width="${w * U + 10}" height="${h * U + 10}" rx="6" fill="#0d1012"/>
    ${keys.map((k) => { const c = tones[KB.toneOf(k)]; const W = k.w * U; const H = k.h * U; return `<g class="cap" data-code="${k.code}" transform="translate(${(k.x * U).toFixed(1)} ${(k.y * U).toFixed(1)})${k.turn ? ` rotate(${((k.turn * 180) / Math.PI).toFixed(1)})` : ''}"><g><rect x="${-W / 2 + 1.5}" y="${-H / 2 + 1.5}" width="${W - 3}" height="${H - 3}" rx="${round}" fill="${c}"/><rect x="${-W / 2 + 1.5}" y="${-H / 2 + 1.5}" width="${W - 3}" height="${H - 3}" rx="${round}" fill="#0002"/><rect x="${-W / 2 + inset}" y="${-H / 2 + 3.5}" width="${W - inset * 2}" height="${H - 11}" rx="${round}" fill="${c}"/><text y="1" text-anchor="middle" font-size="${label(k.code).length > 1 ? 10 : 13}" fill="${dark(c) ? '#fff' : '#22292d'}">${label(k.code).replace('<', '&lt;')}</text></g></g>`; }).join('')}</svg>`;
}
const plus = (n) => (n ? `+$${n}` : 'included');
function price(tab, id, kb) {
  if (tab === 'mods') return plus(KB.MODS[id].price); if (tab === 'colour') return '';
  const now = KB.costOf({ ...kb, [tab]: id }) - KB.costOf(kb); return now ? `${now > 0 ? '+' : '−'}$${Math.abs(now)}` : kb[tab] === id ? 'chosen' : 'same price';
}
const FEEL = { smooth: 'smooth', bump: 'a bump', click: 'a click' };
// `mat` is what is on the mat: the choices, the open tab and the last message. `want` is the order being worked on, if there is one.
export function keymatHtml({ mat, want, money, free }) {
  const { kb, tab } = mat; const list = Object.entries(tab === 'mods' ? KB.MODS : KB.PARTS_OF[tab]).filter(([id, x]) => !x.shop && (tab !== 'switch' || KB.goesIn(kb, id))); const on = (id) => (tab === 'mods' ? kb.mods.includes(id) : String(kb[tab]) === id);
  const v = KB.voice(kb); const met = want ? KB.wishes(kb, want) : [];
  return `<div class="kmat"><header><h2>Keyboard mat</h2><p class="soft">Type on your own keyboard, or click the keys.</p></header>${picture(kb)}
    <p class="ear" role="status"><b>${KB.heard(kb)}</b> <span class="soft">${v.kind === 'smooth' ? 'Smooth all the way down' : v.kind === 'bump' ? 'A bump in every key' : 'A click in every key'}, ${KB.SWITCHES[kb.switch].grams} g.</span></p>
    <nav aria-label="What to change">${Object.entries(TABS).filter(([id]) => id !== 'deep' || KB.familyOf(kb) === 'magnet').map(([id, name]) => `<button data-act="kbtab" data-id="${id}" data-key="kbtab-${id}" aria-pressed="${tab === id}">${name}</button>`).join('')}</nav>
    <div class="picks">${list.map(([id, x]) => `<button data-act="kbpick" data-id="${id}" data-key="kbpick-${id}" aria-pressed="${on(id)}">${tab === 'colour' ? `<i>${x.tones.map((c) => `<s style="background:${c}"></s>`).join('')}</i>` : ''}<b>${x.name}</b><small>${x.text || ''}${x.kind ? ` ${x.grams} g, ${FEEL[x.kind]}.` : ''}</small><em>${free ? '' : price(tab, id, kb)}</em></button>`).join('')}</div>
    ${want ? `<ul class="check wants">${met.map(([text, ok]) => `<li class="${ok ? 'ok' : ''}"><i aria-hidden="true">${ok ? '✓' : ''}</i>${text}<span class="sr">${ok ? ' (yes)' : ' (not yet)'}</span></li>`).join('')}</ul>` : ''}
    <footer><button class="main" data-act="kbbuild" data-key="kbbuild">Build it${free ? '' : ` for ${money(KB.costOf(kb))}`}</button><button data-act="kbmine" data-key="kbmine">Build one for my own desk</button><span>${mat.note || ''}</span></footer></div>`;
}
