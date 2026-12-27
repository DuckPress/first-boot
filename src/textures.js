// Every surface is painted here in code, so the game needs no image files.
import * as THREE from 'three';
import { BOARDS, INKS, LETTERS } from './frontage.js';

const cache = {};
let seed = 1;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const between = (a, b) => a + rnd() * (b - a);
const css = (hex, alpha = 1) => `rgba(${hex >> 16},${(hex >> 8) & 255},${hex & 255},${alpha})`;
const shade = (hex, by) => [16, 8, 0].reduce((n, s) => n | (Math.max(0, Math.min(255, ((hex >> s) & 255) * by)) << s), 0);

export const SIGNS = ['Bakery', 'Books', 'Flowers', 'Tea room', 'Barber', 'Records', 'Shoes', 'Grocer'];
function paint(w, h, draw, { color = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  seed = 7;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
const speckle = (g, w, h, n, alpha, size = 2) => { for (let i = 0; i < n; i++) { g.fillStyle = rnd() < 0.5 ? `rgba(0,0,0,${alpha * rnd()})` : `rgba(255,255,255,${alpha * rnd()})`; g.fillRect(rnd() * w, rnd() * h, between(1, size), between(1, size)); } };

function grain(g, x, y, w, h, base) {
  g.save();
  g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.fillStyle = css(base); g.fillRect(x, y, w, h);
  for (let i = 0; i < h * 0.9; i++) {
    const yy = y + rnd() * h; const bend = between(-5, 5);
    g.strokeStyle = css(shade(base, between(0.62, 1.22)), between(0.06, 0.3));
    g.lineWidth = between(0.5, 2.4);
    g.beginPath(); g.moveTo(x, yy);
    g.bezierCurveTo(x + w * 0.3, yy + bend, x + w * 0.7, yy - bend, x + w, yy + between(-3, 3));
    g.stroke();
  }
  if (rnd() < 0.55) {
    const kx = x + between(0.15, 0.85) * w; const ky = y + between(0.3, 0.7) * h;
    for (let r = Math.min(h * 0.24, 17); r > 1; r -= 2.2) { g.strokeStyle = css(shade(base, 0.5), 0.35); g.beginPath(); g.ellipse(kx, ky, r * 1.8, r, 0.1, 0, 7); g.stroke(); }
  }
  g.restore();
}

export const badgeShape = (name) => Math.min(6.4, name.length / 2 + 0.4); // how wide the name of a card is against its height
const MAKERS = {
  floor: () => paint(1024, 1024, (g, w, h) => {
    const rows = 6; const rh = h / rows;
    for (let r = 0; r < rows; r++) {
      const cut = between(0.25, 0.75) * w;
      for (const [x, len] of [[0, cut], [cut, w - cut]]) grain(g, x, r * rh, len, rh, shade(0x86603f, between(0.78, 1.12)));
      g.fillStyle = 'rgba(20,10,4,.75)'; g.fillRect(0, r * rh, w, 3); g.fillRect(cut, r * rh, 3, rh);
      g.fillStyle = 'rgba(255,230,190,.12)'; g.fillRect(0, r * rh + 3, w, 2);
      for (const x of [cut - 12, cut + 14]) for (const y of [0.2, 0.8]) { g.fillStyle = 'rgba(25,15,8,.8)'; g.beginPath(); g.arc(x, (r + y) * rh, 3, 0, 7); g.fill(); }
    }
    speckle(g, w, h, 5000, 0.08);
  }),
  lino: () => paint(1024, 1024, (g, w, h) => {
    const n = 4; const s = w / n;
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
      const base = shade((r + c) % 2 ? 0x2f3a3f : 0xd9d2c0, between(0.95, 1.05));
      g.fillStyle = css(base); g.fillRect(c * s, r * s, s, s);
      for (let i = 0; i < 26; i++) { g.strokeStyle = css(shade(base, between(0.8, 1.25)), 0.22); g.lineWidth = between(1, 5); const x = c * s + rnd() * s; const y = r * s + rnd() * s; g.beginPath(); g.moveTo(x, y); g.lineTo(Math.min((c + 1) * s, x + between(8, 46)), Math.min((r + 1) * s, y + between(2, 16))); g.stroke(); }
      g.strokeStyle = 'rgba(0,0,0,.4)'; g.lineWidth = 2; g.strokeRect(c * s, r * s, s, s);
    }
    speckle(g, w, h, 5000, 0.07);
  }),
  concrete: () => paint(1024, 1024, (g, w, h) => {
    g.fillStyle = '#85888a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 420; i++) {
      const x = rnd() * w; const y = rnd() * h; const r = between(20, 150); const c = shade(0x85888a, between(0.78, 1.2));
      const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, css(c, 0.13)); s.addColorStop(1, css(c, 0));
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.setTransform(1, 0, 0, 1, dx, dy); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); }
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    speckle(g, w, h, 22000, 0.12, 2);
    g.fillStyle = 'rgba(30,32,34,.55)'; g.fillRect(0, 0, w, 4); g.fillRect(0, 0, 4, h);
  }),
  // Short planks laid in a zig-zag. The pattern repeats every four planks both ways.
  herringbone: () => paint(1024, 1024, (g, w) => {
    const B = 128; const L = B * 4; // a plank is four times as long as it is wide
    for (let n = -8; n < 16; n++) for (let m = -2; m < 3; m++) for (const flat of [true, false]) {
      const x = n * B + m * L * 2 + (flat ? 0 : L); const y = n * B + (flat ? 0 : B - L);
      if (x > w || y > w || x + L < 0 || y + L < 0) continue;
      const k = Math.abs(Math.sin((((n % 8) + 8) % 8) * 12.9 + (flat ? 5 : 0)) * 43758.5) % 1; // the same plank has the same colour on both edges of the picture
      const tone = shade(0xb07d4c, 0.8 + k * 0.34);
      g.save(); g.translate(x, y);
      if (!flat) { g.translate(B, 0); g.rotate(Math.PI / 2); }
      grain(g, 0, 0, L, B, tone);
      g.strokeStyle = 'rgba(35,18,6,.65)'; g.lineWidth = 3; g.strokeRect(0, 0, L, B);
      g.restore();
    }
  }),
  award: (n) => paint(270, 350, (g, w, h) => {
    g.fillStyle = '#f7f1df'; g.fillRect(0, 0, w, h); g.strokeStyle = n === 4 ? '#b9851c' : '#5c7f86'; g.lineWidth = 6; g.strokeRect(16, 16, w - 32, h - 32); g.lineWidth = 1.5; g.strokeRect(25, 25, w - 50, h - 50);
    const words = ['', 'KNOWN|ON THE|STREET', 'A|TRUSTED|SHOP', 'TALK|OF THE|TOWN', 'BEST|IN THE|CITY'][n].split('|');
    g.fillStyle = '#26343a'; g.textAlign = 'center'; g.font = '800 34px Georgia, serif'; words.forEach((t, i) => g.fillText(t, w / 2, 88 + i * 42));
    g.fillStyle = n === 4 ? '#d9a530' : '#b5563c'; g.beginPath(); for (let i = 0; i < 24; i++) { const r = i % 2 ? 34 : 41; g.lineTo(w / 2 + Math.cos((i * Math.PI) / 12) * r, 264 + Math.sin((i * Math.PI) / 12) * r); } g.fill();
    g.fillStyle = '#fff6e2'; g.font = '700 30px sans-serif'; g.fillText('★', w / 2, 275);
  }),
  rain: () => paint(256, 512, (g, w, h) => { for (let i = 0; i < 130; i++) { const x = rnd() * w; const y = rnd() * h; const l = between(26, 90); g.strokeStyle = `rgba(215,230,240,${between(0.1, 0.5)})`; g.lineWidth = between(0.6, 1.5); for (const dy of [0, -h]) { g.beginPath(); g.moveTo(x, y + dy); g.lineTo(x - l * 0.06, y + l + dy); g.stroke(); } } }),
  // A sheet full of holes. Both rows of holes go on over the edge, so it can be laid side by side.
  holes: (base) => paint(256, 256, (g, w) => { g.fillStyle = css(base); g.fillRect(0, 0, w, w); const n = 6; const s = w / n; for (let j = 0; j <= n; j++) for (let i = -1; i <= n; i++) { const x = (i + (j % 2 ? 0.5 : 0) + 0.25) * s; const y = j * s; g.fillStyle = css(shade(base, 1.18)); g.beginPath(); g.arc(x, y + 1.5, s * 0.37, 0, 7); g.fill(); g.fillStyle = '#08090a'; g.beginPath(); g.arc(x, y, s * 0.35, 0, 7); g.fill(); } }),
  wood: (base) => paint(1024, 512, (g, w, h) => { const n = 3; for (let i = 0; i < n; i++) { grain(g, 0, (i * h) / n, w, h / n, shade(base, between(0.9, 1.08))); g.fillStyle = 'rgba(30,15,5,.35)'; g.fillRect(0, (i * h) / n, w, 1.5); } }),
  plaster: (base) => paint(512, 512, (g, w, h) => {
    g.fillStyle = css(base); g.fillRect(0, 0, w, h);
    for (let i = 0; i < 240; i++) {
      const x = rnd() * w; const y = rnd() * h; const r = between(16, 80);
      const s = g.createRadialGradient(x, y, 0, x, y, r); const c = shade(base, between(0.84, 1.14));
      s.addColorStop(0, css(c, 0.16)); s.addColorStop(1, css(c, 0));
      for (const dx of [-w, 0, w]) for (const dy of [-h, 0, h]) { g.setTransform(1, 0, 0, 1, dx, dy); g.fillStyle = s; g.fillRect(x - r, y - r, r * 2, r * 2); }
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    speckle(g, w, h, 14000, 0.1, 2.5);
  }),
  metal: () => paint(512, 512, (g, w, h) => { g.fillStyle = '#e8e8e8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '255,255,255'},${between(0.02, 0.1)})`; g.fillRect(between(-100, w), rnd() * h, between(60, 420), 1); } }),
  rubber: (base) => paint(512, 512, (g, w, h) => {
    g.fillStyle = css(base); g.fillRect(0, 0, w, h); speckle(g, w, h, 16000, 0.16);
    g.strokeStyle = 'rgba(235,245,250,.3)'; g.lineWidth = 1.6;
    for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo((i * w) / 4, 0); g.lineTo((i * w) / 4, h); g.moveTo(0, (i * h) / 4); g.lineTo(w, (i * h) / 4); g.stroke(); }
  }),
  card: () => paint(256, 256, (g, w, h) => { g.fillStyle = '#b98e5b'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 5) { g.fillStyle = `rgba(80,50,20,${between(0.04, 0.14)})`; g.fillRect(0, y, w, 2); } speckle(g, w, h, 3000, 0.12); }),
  // Each motherboard has its own print. Coordinates are millimetres from the top left corner.
  board: (id) => {
    const tall = id === 'moss' || id === 'slate' ? 244 : 305; const S = 4;
    const base = { moss: 0x1f6b35, slate: 0x17181a, slatepro: 0x2b2c2b, flint: 0x141619, basalt: 0xdfe2e4, basaltpro: 0x0d0e11, veil: 0xeff0ee, anvil: 0x121110, flagstone: 0x17503a, wallflower: 0xe9ece4, pergola: 0x3a2f24 }[id];
    const light = base > 0x808080;
    return paint(244 * S, tall * S, (g) => {
      g.scale(S, S);
      g.fillStyle = css(base); g.fillRect(0, 0, 244, tall);
      const line = (c, w, pts) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); pts.forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
      if (id === 'slate') for (let k = 0; k < 15; k++) { g.strokeStyle = `rgba(190,198,204,${0.16 + (k % 3) * 0.09})`; g.lineWidth = 0.7; g.beginPath(); for (let x = 0; x <= 244; x += 6) g.lineTo(x, 130 + k * 9 + Math.sin(x / 26 + k * 0.32) * (8 + k) + Math.sin(x / 11 + k) * 2); g.stroke(); }
      if (id === 'slatepro') { g.fillStyle = '#a58d63'; for (const s of [[[0, 170], [70, 170], [110, 215], [40, 244], [0, 230]], [[150, 250], [244, 215], [244, 270], [190, 290]], [[60, 270], [120, 252], [150, 305], [70, 305]]]) { g.beginPath(); s.forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); } g.fillStyle = 'rgba(0,0,0,.35)'; for (let k = 0; k < 9; k++) g.fillRect(176 + k * 7, 258, 3, 18); }
      if (id === 'flint') { g.fillStyle = '#4a5157'; g.beginPath(); g.moveTo(120, 305); g.lineTo(190, 160); g.lineTo(214, 160); g.lineTo(144, 305); g.fill(); line('#27b7ac', 2, [[150, 305], [220, 160]]); }
      if (id === 'basaltpro') { for (let k = 0; k < 13; k++) line(`rgba(150,165,190,${0.1 + (k % 4) * 0.05})`, 1.1, [[212, 208], [212 + Math.cos(2 + k * 0.17) * 330, 208 + Math.sin(2 + k * 0.17) * 330]]); }
      if (id === 'basalt') for (let k = 0; k < 6; k++) line('rgba(120,130,138,.4)', 0.6, [[20 + k * 5, 305], [20 + k * 5, 240 - k * 5], [80 + k * 5, 180 - k * 5]]);
      if (id === 'wallflower') for (let k = 0; k < 70; k++) { // old wallpaper
        const x = (k % 7) * 36 + (Math.floor(k / 7) % 2) * 18 + 8; const y = Math.floor(k / 7) * 31 + 14; line('rgba(120,150,110,.6)', 0.7, [[x, y + 4], [x - 3, y + 13], [x + 2, y + 22]]); g.fillStyle = 'rgba(150,175,135,.6)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(x + s * 4, y + 13, 4, 1.6, s * 0.5, 0, 7); g.fill(); }
        for (let a = 0; a < 5; a++) { g.fillStyle = k % 2 ? 'rgba(214,150,60,.75)' : 'rgba(190,110,110,.6)'; g.beginPath(); g.arc(x + Math.cos(a * 1.257) * 3.2, y + Math.sin(a * 1.257) * 3.2, 2.5, 0, 7); g.fill(); } g.fillStyle = '#7a5a2a'; g.beginPath(); g.arc(x, y, 1.6, 0, 7); g.fill();
      }
      if (!['veil', 'wallflower'].includes(id)) {
        const traces = { moss: 'rgba(120,190,110,.7)', flagstone: 'rgba(120,190,150,.55)', anvil: 'rgba(190,120,60,.75)' }[id] || (light ? 'rgba(170,178,184,.7)' : 'rgba(95,104,112,.5)');
        for (let k = 0; k < (id === 'moss' || id === 'anvil' ? 150 : 90); k++) {
          let x = Math.round(rnd() * 48) * 5; let y = Math.round(rnd() * (tall / 5)) * 5; const pts = [[x, y]];
          for (let s = 0; s < 4; s++) { const d = Math.floor(rnd() * 8) * (Math.PI / 4); const l = between(4, 24); x += Math.cos(d) * l; y += Math.sin(d) * l; pts.push([x, y]); }
          line(traces, between(0.35, 0.9), pts);
          g.fillStyle = '#c8b26a'; g.beginPath(); g.arc(x, y, 0.8, 0, 7); g.fill();
        }
        for (let k = 0; k < 170; k++) { const x = rnd() * 240; const y = rnd() * tall; const l = between(1.4, 3.6); const up = rnd() < 0.5; g.fillStyle = rnd() < 0.5 ? '#1b1f22' : '#b59b6c'; g.fillRect(x, y, up ? 1.4 : l, up ? l : 1.4); g.fillStyle = '#d9dddf'; g.fillRect(x, y, up ? 1.4 : 0.6, up ? 0.6 : 1.4); }
      }
      g.strokeStyle = g.fillStyle = light ? 'rgba(40,48,54,.75)' : 'rgba(240,245,245,.8)'; g.lineWidth = 0.5; g.font = '600 4.4px monospace';
      for (const [x, y, w, h] of [[84, 124, 20, 9], [168, 262, 30, 8], [20, 232, 26, 14]]) g.strokeRect(x, y, w, h);
      for (const [s, x, y] of [['CPU_FAN', 160, 11], ['DIMM', 184, 166], ['PCIE_1', 100, 178], ['M2_1', 26, 149], ['CMOS', 44, 229]]) g.fillText(s, x, y);
      if (id === 'moss') { g.font = '700 5px monospace'; g.fillText('MADE FOR WORK  REV A02', 120, 236); }
      if (id === 'flint') { g.fillStyle = '#27b7ac'; g.font = '700 9px sans-serif'; g.fillText('flint', 60, 262); }
    });
  },
  // The zig-zag of a radiator.
  fins: () => paint(256, 256, (g, w) => { g.fillStyle = '#14171a'; g.fillRect(0, 0, w, w); for (let row = 0; row < 8; row++) { g.fillStyle = '#3d444a'; g.fillRect(0, row * 32, w, 5); g.strokeStyle = '#6d777f'; g.lineWidth = 2; g.beginPath(); for (let x = 0; x <= w; x += 8) g.lineTo(x, row * 32 + ((x / 8) % 2 ? 30 : 7)); g.stroke(); } }),
  // Light patterns that slide along strips and rings.
  rainbow: () => paint(256, 4, (g, w, h) => { for (let x = 0; x < w; x++) { g.fillStyle = `hsl(${(x / w) * 360},100%,55%)`; g.fillRect(x, 0, 1, h); } }),
  comet: () => paint(256, 4, (g, w, h) => { const s = g.createLinearGradient(0, 0, w, 0); s.addColorStop(0, '#060606'); s.addColorStop(0.55, '#0c0c0c'); s.addColorStop(0.95, '#fff'); s.addColorStop(1, '#060606'); g.fillStyle = s; g.fillRect(0, 0, w, h); }),
  stars: () => paint(256, 4, (g, w, h) => { for (let x = 0; x < w; x += 8) { const v = Math.round(rnd() ** 2 * 255); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, 0, 8, h); } }),
  half: () => paint(256, 4, (g, w, h) => { for (let x = 0; x < w; x++) { g.fillStyle = x < w / 2 ? `hsl(${(x / w) * 720},100%,55%)` : '#050505'; g.fillRect(x, 0, 1, h); } }),
  poster1: () => paint(512, 700, (g, w, h) => {
    g.fillStyle = '#e2683c'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd98a'; g.beginPath(); g.arc(w / 2, 300, 170, 0, 7); g.fill();
    g.fillStyle = '#22303a'; g.fillRect(150, 210, 212, 250); g.fillStyle = '#3f9bd8'; g.beginPath(); g.arc(256, 290, 52, 0, 7); g.fill(); g.fillStyle = '#22303a'; g.beginPath(); g.arc(256, 290, 16, 0, 7); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.moveTo(362, 420); g.bezierCurveTo(480, 400, 400, 560, 512, 540); g.stroke();
    g.fillStyle = '#fff6e2'; g.textAlign = 'center'; g.font = '800 58px sans-serif'; g.fillText('DUST NEVER', w / 2, 575); g.fillText('SLEEPS', w / 2, 640); g.font = '700 26px sans-serif'; g.fillText('CLEAN PC WEEK 1998', w / 2, 80); speckle(g, w, h, 5000, 0.1);
  }),
  poster2: () => paint(512, 700, (g, w, h) => {
    g.fillStyle = '#1e4258'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(220,240,250,.8)'; g.lineWidth = 3; g.strokeRect(90, 120, 332, 420);
    for (const [x, y, a, b] of [[150, 170, 100, 100], [310, 160, 20, 160], [345, 160, 20, 160], [120, 400, 240, 24], [130, 320, 110, 24]]) g.strokeRect(x, y, a, b);
    g.beginPath(); g.arc(200, 220, 36, 0, 7); g.stroke(); g.fillStyle = 'rgba(220,240,250,.92)'; g.textAlign = 'center'; g.font = '700 38px monospace'; g.fillText('KNOW YOUR BOARD', w / 2, 80); g.font = '22px monospace'; g.fillText('FIG. 1: THE PATIENT', w / 2, 590); speckle(g, w, h, 5000, 0.08);
  }),
  screen: () => paint(512, 300, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0, '#1d6f9b'); s.addColorStop(1, '#2d3f7c'); g.fillStyle = s; g.fillRect(0, 0, w, h);
    g.fillStyle = '#f4f7f9'; g.fillRect(140, 46, 300, 190); g.fillStyle = '#d3dee4'; g.fillRect(140, 46, 300, 24);
    for (let i = 0; i < 5; i++) { g.fillStyle = i ? '#8fa3ae' : '#ffc83d'; g.fillRect(158, 88 + i * 28, 14, 14); g.fillStyle = '#60727c'; g.fillRect(184, 90 + i * 28, between(110, 230), 9); }
    for (let i = 0; i < 4; i++) { g.fillStyle = ['#ffc83d', '#e2683c', '#7ff0d0', '#fff'][i]; g.fillRect(28, 34 + i * 54, 34, 30); }
    g.fillStyle = 'rgba(10,20,30,.7)'; g.fillRect(0, h - 26, w, 26);
  }),
  // What lies in a dusty PC, on nothing: grey fluff, long hairs, a cobweb in a corner, and a film whose colour comes from the material.
  lint: () => paint(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const a = rnd() * 7; const d = rnd() * 54; const x = w / 2 + Math.cos(a) * d; const y = h / 2 + Math.sin(a) * d; const r = 18 + rnd() * 34; const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, 'rgba(196,190,180,.3)'); s.addColorStop(1, 'rgba(196,190,180,0)'); g.fillStyle = s; g.fillRect(0, 0, w, h); }
    for (let i = 0; i < 950; i++) { const a = rnd() * 7; const d = (rnd() + rnd()) * 56; const x = w / 2 + Math.cos(a) * d; const y = h / 2 + Math.sin(a) * d; const l = 9 + rnd() * 22; const t = rnd() * 7; const v = 120 + rnd() * 120; g.strokeStyle = `rgba(${v},${v * 0.97},${v * 0.92},${0.2 + rnd() * 0.45})`; g.lineWidth = 0.6 + rnd() * 1.1; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(t) * l, y + Math.sin(t) * l, x + Math.cos(t + 1.3) * l * 1.2, y + Math.sin(t + 1.3) * l * 1.2); g.stroke(); }
  }),
  fur: () => paint(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); for (let i = 0; i < 420; i++) { const a = rnd() * 7; const d = rnd() * 46; const x = w / 2 + Math.cos(a) * d; const y = h / 2 + Math.sin(a) * d * 0.6; const t = a + 1.2 + rnd(); const l = 30 + rnd() * 62; g.strokeStyle = [`rgba(236,214,180,${0.5 + rnd() * 0.4})`, `rgba(190,140,86,${0.5 + rnd() * 0.4})`, `rgba(104,72,44,${0.4 + rnd() * 0.4})`][Math.floor(rnd() * 3)]; g.lineWidth = 0.8 + rnd() * 1.2; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + Math.cos(t) * l * 0.5, y + Math.sin(t) * l * 0.4, x + Math.cos(t + 1) * l * 0.8, y + Math.sin(t + 1) * l * 0.7, x + Math.cos(t + 1.7) * l, y + Math.sin(t + 1.7) * l * 0.8); g.stroke(); }
  }),
  web: () => paint(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(240,244,246,.85)'; const ways = Array.from({ length: 9 }, (_, i) => (i / 8) * (Math.PI / 2)); const at = (i, r) => [w - Math.cos(ways[i]) * r, Math.sin(ways[i]) * r]; const long = ways.map(() => 190 + rnd() * 60);
    g.lineWidth = 1.5; ways.forEach((_, i) => { g.beginPath(); g.moveTo(w, 0); g.lineTo(...at(i, long[i])); g.stroke(); });
    g.lineWidth = 1.1; for (let r = 26; r < 214; r += 15 + rnd() * 7) for (let i = 0; i < 8; i++) { if (rnd() < 0.12) continue; const [a, b] = [at(i, Math.min(r, long[i])), at(i + 1, Math.min(r, long[i + 1]))]; const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(m[0] + (w - m[0]) * 0.13, m[1] * 0.87, ...b); g.stroke(); }
    for (let i = 0; i < 46; i++) { const [x, y] = at(Math.floor(rnd() * 9), 20 + rnd() * 180); g.fillStyle = `rgba(190,186,178,${0.3 + rnd() * 0.5})`; g.beginPath(); g.ellipse(x, y, 1.5 + rnd() * 5, 1 + rnd() * 3, rnd() * 3, 0, 7); g.fill(); }
  }),
  crust: () => paint(256, 256, (g, w, h) => {
    g.clearRect(0, 0, w, h); for (let i = 0; i < 46; i++) { const a = rnd() * 7; const d = rnd() * 70; const x = w / 2 + Math.cos(a) * d; const y = h / 2 + Math.sin(a) * d; const r = 16 + rnd() * 42; const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, 'rgba(255,255,255,.34)'); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(0, 0, w, h); }
    for (let i = 0; i < 1500; i++) { const a = rnd() * 7; const d = (rnd() + rnd()) * 60; const v = 170 + rnd() * 85; g.fillStyle = `rgba(${v},${v},${v},${0.35 + rnd() * 0.5})`; const s = 0.8 + rnd() * 2.4; g.fillRect(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, s, s); }
  }),
  // The screen on the bench. Up close it is a real page: see client.js.
  bench: (what) => paint(640, 400, (g, w, h) => {
    const [kind, a, b, app, ads] = what.split('|'); const line = (text, x, y, size, color, weight = 400, font = 'system-ui, sans-serif') => { g.fillStyle = color; g.font = `${weight} ${size}px ${font}`; g.fillText(text, x, y); };
    g.fillStyle = '#04070a'; g.fillRect(0, 0, w, h); g.textBaseline = 'middle';
    if (kind === 'nosignal') { g.textAlign = 'center'; g.strokeStyle = '#3f6f8f'; g.lineWidth = 3; g.strokeRect(w / 2 - 120, h / 2 - 44, 240, 88); line('No signal', w / 2, h / 2, 34, '#cfe4f0', 600); }
    if (['post', 'nokeys', 'nodisk'].includes(kind)) { const mono = 'Consolas, monospace'; const say = { post: ['Tealight board check', '', 'Processor . . . . ok', 'Memory  . . . . . ok', '_'], nokeys: ['No keyboard found.', '', 'Press any key to go on.', '_'], nodisk: ['No boot device found.', '', 'Insert something to start from,', 'and press any key.', '_'] }[kind]; say.forEach((t, i) => line(t, 44, 60 + i * 40, 26, '#d8dde0', 400, mono)); }
    if (kind === 'logo') { g.textAlign = 'center'; g.fillStyle = '#ffb84d'; g.beginPath(); g.ellipse(w / 2, h / 2 - 40, 24, 42, 0, 0, 7); g.fill(); line('Tealight', w / 2, h / 2 + 50, 40, '#f4efe4', 600); }
    if (kind === 'desk') {
      const s = g.createLinearGradient(0, 0, w, h); s.addColorStop(0, a); s.addColorStop(1, b); g.fillStyle = s; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) { g.fillStyle = ['#ffc83d', '#e2683c', '#7ff0d0', '#ffffff', '#8fb8ff', '#ffc83d', '#ffffff', '#e79ac8'][i]; g.beginPath(); g.roundRect(28 + Math.floor(i / 4) * 84, 26 + (i % 4) * 82, 44, 38, 8); g.fill(); g.fillStyle = 'rgba(255,255,255,.85)'; g.fillRect(24 + Math.floor(i / 4) * 84, 72 + (i % 4) * 82, 52, 6); }
      if (app) { g.fillStyle = '#f6f8f9'; g.beginPath(); g.roundRect(212, 50, 390, 270, 12); g.fill(); g.fillStyle = '#dfe6ea'; g.fillRect(212, 62, 390, 28); for (let i = 0; i < 5; i++) { g.fillStyle = i ? '#9fb0ba' : '#10696c'; g.fillRect(240, 124 + i * 34, between(150, 320), 12); } }
      // The adverts of an infected PC, in the places they have on the real page.
      for (let i = 0; i < Number(ads || 0); i++) { const x = (90 + ((i * 197) % 460)) * 0.667; const y = (50 + ((i * 113) % 250)) * 0.667; const s2 = g.createLinearGradient(x, y, x + 220, y + 116); s2.addColorStop(0, '#fff200'); s2.addColorStop(1, '#ff7a00'); g.fillStyle = '#d6001c'; g.fillRect(x, y, 220, 116); g.fillStyle = s2; g.fillRect(x + 4, y + 4, 212, 108); g.textAlign = 'center'; line(['YOU WON!', 'HATS. HATS.', 'PC is SLOW', 'WARNING'][i % 4], x + 110, y + 34, 27, '#d6001c', 900, 'Impact, sans-serif'); g.textAlign = 'left'; g.fillStyle = '#3a0a00'; g.fillRect(x + 36, y + 56, 148, 6); g.fillStyle = '#0a8428'; g.fillRect(x + 56, y + 74, 108, 26); }
      g.fillStyle = 'rgba(12,18,22,.82)'; g.fillRect(0, h - 38, w, 38); g.fillStyle = '#ffb84d'; g.beginPath(); g.ellipse(24, h - 19, 6, 11, 0, 0, 7); g.fill();
    }
  }),
  // The sign over the windows. Without a choice it is the old one: faded, and short of a few letters.
  shopsign: (what) => paint(2048, 296, (g, w, h) => {
    g.textAlign = 'center'; g.textBaseline = 'middle'; const fit = (text, font, most) => { let size = 210; do g.font = font.replace('{}', size); while (g.measureText(text).width > most && (size -= 6) > 40); };
    if (!what) {
      g.fillStyle = '#7b877d'; g.fillRect(0, 0, w, h); speckle(g, w, h, 5200, 0.16, 9); for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(120,86,58,${rnd() * 0.4})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 14 + rnd() * 60, 5 + rnd() * 16, rnd(), 0, 7); g.fill(); }
      const text = 'COMPUTER REPAIRS'; g.font = '700 170px Georgia, serif'; const all = g.measureText(text).width; let x = (w - all) / 2; g.textAlign = 'left'; [...text].forEach((c, i) => { g.fillStyle = [3, 7, 12].includes(i) ? 'rgba(60,70,64,.35)' : 'rgba(243,232,205,.78)'; g.fillText(c, x, h / 2 + 8); x += g.measureText(c).width; }); return;
    }
    const [name, board, ink, letters] = JSON.parse(what); g.fillStyle = BOARDS[board][1]; g.fillRect(0, 0, w, h); speckle(g, w, h, 1500, 0.05, 6); const color = INKS[ink][1]; g.strokeStyle = color; g.lineWidth = 5; g.globalAlpha = 0.75; g.strokeRect(22, 22, w - 44, h - 44); g.globalAlpha = 1; g.fillStyle = color; const text = name || 'Repairs'; fit(text, LETTERS[letters][1], w - 190); g.fillText(text, w / 2, h / 2 + 8);
  }),
  doorsign: (word) => paint(512, 270, (g, w, h) => { g.fillStyle = word === 'Open' ? '#f4ecd8' : '#8a3f2c'; g.fillRect(0, 0, w, h); g.strokeStyle = word === 'Open' ? '#8a3f2c' : '#f4ecd8'; g.lineWidth = 10; g.strokeRect(16, 16, w - 32, h - 32); g.fillStyle = g.strokeStyle; g.font = '700 128px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(word, w / 2, h / 2 + 6); }),
  // Pages of an old paper, taped over the glass by somebody in a hurry.
  newsprint: () => paint(1024, 850, (g, w, h) => {
    g.clearRect(0, 0, w, h); for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const [x, y] = [c * 172 - 14 + rnd() * 16, r * 206 + 18 + rnd() * 22]; g.save(); g.translate(x + 95, y + 112); g.rotate((rnd() - 0.5) * 0.16); g.fillStyle = ['#d9ceb0', '#d2c5a2', '#dfd6bb'][Math.floor(rnd() * 3)]; g.fillRect(-100, -120, 200, 240); g.fillStyle = 'rgba(50,46,40,.8)'; g.fillRect(-86, -106, 172, 18 + rnd() * 10); g.fillStyle = 'rgba(70,64,54,.42)';
      const pic = rnd() < 0.5; for (let k = 0; k < 3; k++) for (let l = 0; l < 17; l++) if (!(pic && k === 1 && l < 8)) g.fillRect(-86 + k * 60, -72 + l * 10.5, 40 + rnd() * 12, 3.4); if (pic) { g.fillStyle = 'rgba(80,74,64,.55)'; g.fillRect(-28, -74, 56, 76); } g.fillStyle = 'rgba(240,232,190,.75)'; g.fillRect(-112, -116, 40, 14); g.restore(); } }),
  grime: () => paint(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, 'rgba(120,112,92,.42)'); s.addColorStop(0.5, 'rgba(120,112,92,.2)'); s.addColorStop(1, 'rgba(96,86,66,.6)'); g.fillStyle = s; g.fillRect(0, 0, w, h); for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(100,92,72,${rnd() * 0.16})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 10 + rnd() * 70, 8 + rnd() * 34, rnd() * 3, 0, 7); g.fill(); } }),
  film: () => paint(344, 512, (g, w, h) => {
    const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, '#1b1330'); s.addColorStop(0.55, '#8a2f4a'); s.addColorStop(1, '#f0a04a'); g.fillStyle = s; g.fillRect(0, 0, w, h); g.fillStyle = '#140d1c'; for (let i = 0; i < 9; i++) { const bh = 60 + rnd() * 90; g.fillRect(i * 40, h - 120 - bh, 36, bh + 120); }
    for (const [c, k] of [['#7ff0d0', 0], ['#ffc83d', 1], ['#e2683c', 2]]) { g.strokeStyle = c; g.lineWidth = 15; g.lineCap = 'round'; g.beginPath(); g.moveTo(60 + k * 105, h); g.bezierCurveTo(-60 + k * 170, 360, 260 - k * 50, 330, 80 + k * 90, 190 + k * 22); g.stroke(); g.fillStyle = c; g.fillRect(60 + k * 90, 160 + k * 22, 42, 32); g.fillStyle = '#fff'; g.fillRect(68 + k * 90, 150 + k * 22, 7, 12); g.fillRect(86 + k * 90, 150 + k * 22, 7, 12); }
    g.fillStyle = '#ffe9b0'; g.textAlign = 'center'; g.font = '700 34px Impact, sans-serif'; g.fillText('ATTACK OF THE', w / 2, 58); g.font = '700 50px Impact, sans-serif'; g.fillText('CABLE SNAKES', w / 2, 110); g.font = '700 17px Georgia, serif'; g.fillText('They were only untied for a minute', w / 2, h - 22); }),
  clock: () => paint(512, 512, (g, w) => {
    g.fillStyle = '#f7f3e8'; g.fillRect(0, 0, w, w); g.translate(w / 2, w / 2); g.fillStyle = '#20282d'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '700 54px sans-serif';
    for (let i = 0; i < 60; i++) { const a = (i * Math.PI) / 30; g.save(); g.rotate(a); g.fillRect(-(i % 5 ? 1.5 : 5), -232, i % 5 ? 3 : 10, i % 5 ? 12 : 26); g.restore(); if (i % 5 === 0) g.fillText(String(i / 5 || 12), Math.sin(a) * 172, -Math.cos(a) * 172); }
  }),
  sign: () => paint(1024, 200, (g, w, h) => { g.clearRect(0, 0, w, h); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 148px system-ui, sans-serif'; g.lineJoin = 'round'; g.lineWidth = 9; g.strokeStyle = '#fff'; g.strokeText('First Boot.', w / 2, h / 2 + 6); }),
  // A paper tag with somebody's name on it, as large as the name allows.
  tag: (name) => paint(256, 112, (g, w, h) => {
    g.fillStyle = '#f7efdc'; g.fillRect(0, 0, w, h); g.fillStyle = '#c2543a'; g.fillRect(0, 0, w, 14); g.fillStyle = '#26343a'; g.textAlign = 'center'; g.textBaseline = 'middle';
    let size = 46; do g.font = `700 ${size}px system-ui, sans-serif`; while (g.measureText(name).width > w - 20 && --size > 14); g.fillText(name, w / 2, 64);
  }),
  // The name on the edge of a graphics card: the words, their colour, and what they are printed on.
  badge: (what) => paint(Math.round(80 * badgeShape(what.split('|')[0])), 80, (g, w, h) => {
    const [name, ink, paper] = what.split('|'); g.fillStyle = paper; g.fillRect(0, 0, w, h); g.fillStyle = ink; g.textBaseline = 'middle';
    let size = 68; do g.font = `800 ${size}px system-ui, sans-serif`; while (g.measureText(name.toUpperCase()).width > w - 24 && --size > 20); g.fillText(name.toUpperCase(), 12, h / 2 + 4);
  }),
  // What the small screen inside a case shows: `temp` with a number, or a picture.
  face: (what) => paint(240, 168, (g, w, h) => {
    const [kind, n] = what.split(' '); const sky = (a, b) => { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, a); s.addColorStop(1, b); g.fillStyle = s; g.fillRect(0, 0, w, h); };
    if (kind === 'temp') { sky('#0e1a22', '#1b3340'); g.textAlign = 'center'; g.fillStyle = n > 85 ? '#ff7a5c' : '#7ff0d0'; g.font = '700 84px system-ui, sans-serif'; g.fillText(`${n}°`, w / 2 + 8, 104); g.fillRect(24, 128, Math.min(1, n / 105) * (w - 48), 12); g.strokeStyle = '#4a6572'; g.lineWidth = 3; g.strokeRect(24, 128, w - 48, 12); }
    if (kind === 'cat') { sky('#f4b860', '#e58a5a'); g.fillStyle = '#2a2320'; g.beginPath(); g.ellipse(120, 150, 62, 46, 0, 0, 7); g.arc(120, 82, 40, 0, 7); g.fill(); for (const s of [-1, 1]) { g.beginPath(); g.moveTo(120 + s * 38, 74); g.lineTo(120 + s * 34, 22); g.lineTo(120 + s * 8, 48); g.fill(); g.fillStyle = '#d8f07a'; g.beginPath(); g.ellipse(120 + s * 16, 80, 8, 10, 0, 0, 7); g.fill(); g.fillStyle = '#2a2320'; g.fillRect(118 + s * 16, 72, 4, 16); } g.fillStyle = '#f0a3a3'; g.fillRect(116, 94, 8, 5); }
    if (kind === 'fire') { sky('#1a0c08', '#5a1c0c'); for (const [c, k] of [['#e2541e', 1], ['#ff9a2e', 0.68], ['#ffe07a', 0.36]]) { g.fillStyle = c; g.beginPath(); g.moveTo(120 - 70 * k, 142); g.quadraticCurveTo(120 - 60 * k, 142 - 70 * k, 120 - 18 * k, 142 - 120 * k); g.quadraticCurveTo(120 + 4 * k, 142 - 66 * k, 120 + 30 * k, 142 - 92 * k); g.quadraticCurveTo(120 + 74 * k, 142 - 40 * k, 120 + 66 * k, 142); g.fill(); } g.fillStyle = '#3a2216'; g.fillRect(44, 138, 152, 14); g.fillRect(62, 126, 116, 12); }
    if (kind === 'sea') { sky('#8fd3f4', '#fbe3b4'); g.fillStyle = '#ffd76a'; g.beginPath(); g.arc(172, 62, 20, 0, 7); g.fill(); for (let i = 0; i < 4; i++) { g.fillStyle = ['#4fb0c9', '#3795b5', '#23708a', '#185468'][i]; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, 92 + i * 20 + Math.sin(x / 19 + i * 1.7) * 5); g.lineTo(w, h); g.fill(); } }
  }),
  shadow: () => paint(256, 256, (g, w) => { const s = g.createRadialGradient(w / 2, w / 2, 8, w / 2, w / 2, w / 2); s.addColorStop(0, 'rgba(0,0,0,.62)'); s.addColorStop(0.6, 'rgba(0,0,0,.3)'); s.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = s; g.fillRect(0, 0, w, w); }),
  // The names over the shops across the street, one under the other.
  shopnames: () => paint(512, 512, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#f7efdc'; g.textAlign = 'center'; g.textBaseline = 'middle'; SIGNS.forEach((t, i) => { g.font = `700 ${i % 2 ? 46 : 50}px ${i % 3 ? 'Georgia, serif' : 'system-ui, sans-serif'}`; g.fillText(t, w / 2, (i + 0.52) * (h / 8)); }); }),
  clouds: () => paint(1024, 256, (g, w, h) => { g.clearRect(0, 0, w, h); for (let i = 0; i < 16; i++) { const x = rnd() * w; const y = between(h * 0.35, h * 0.85); const big = between(14, 34); for (let k = 0; k < 14; k++) { const px = x + between(-2.6, 2.6) * big; const py = y + between(-0.5, 0.25) * big; const r = big * between(0.5, 1.1); for (const at of [px, px - w, px + w]) { const s = g.createRadialGradient(at, py, 0, at, py, r); s.addColorStop(0, 'rgba(255,255,255,.34)'); s.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = s; g.fillRect(at - r, py - r, r * 2, r * 2); } } } }),
};

export function texture(name, base) {
  const key = `${name}:${base ?? ''}`;
  return (cache[key] ??= MAKERS[name](base));
}

// Stretches a box's texture by its real size, so wood grain is the same scale on a shelf and on a desk.
export function scaleUv(geometry, w, h, d, tile) {
  const uv = geometry.attributes.uv;
  const faces = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  const each = uv.count / 6;
  for (let i = 0; i < uv.count; i++) { const [a, b] = faces[Math.floor(i / each)]; uv.setXY(i, (uv.getX(i) * a) / tile, (uv.getY(i) * b) / tile); }
}
