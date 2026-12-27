// Models the PC parts in Blender again, and packs them for the game: node tools/parts.mjs <blender> [groups]
// The shapes are written down in tools/parts/. This replaces models/parts.blend, with whatever was changed in there by hand.
// Without groups it does all of them. With some, such as `card1 desk`, it keeps the others from the last time.
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
import { PARTS } from '../src/parts.js'; import { layout } from '../src/layout.js';
const [, , blender, ...some] = process.argv; const root = path.resolve(import.meta.dirname, '..'); const work = path.join(os.tmpdir(), 'first-boot-parts'); const here = (f) => path.join(root, 'tools', 'parts', f);
const GROUPS = ['chips', 'small', 'air', 'cool', 'board', 'card0', 'card1', 'card2', 'desk', 'odd', 'kits', 'boxes', 'held']; const groups = some.length ? some : GROUPS;
fs.mkdirSync(work, { recursive: true }); const parts = Object.fromEntries(Object.entries(PARTS).filter(([, p]) => p.type !== 'case' || p.kit));
fs.writeFileSync(path.join(work, 'parts.json'), JSON.stringify({ parts, boxes: Object.fromEntries(Object.entries(PARTS).filter(([, p]) => p.type === 'case' && p.special && !p.kit).map(([id, p]) => { const { top, bottom, front, depth, back = 0, slim } = layout(p); return [id, { top, bottom, front, depth, back, slim: !!slim, color: p.color }]; })), boards: Object.fromEntries(['ATX', 'mATX', 'ITX'].map((s) => [s, layout(null, s).slots.board])),
  minis: Object.fromEntries(['cube', 'palm'].map((mini) => { const { wide, high, midX, midY, depth, slots } = layout({ mini }); return [mini, { wide, high, midX, midY, depth, cpu: slots.cpu.at, board: slots.board.size, boardY: slots.board.at[1] }]; })) }));
const run = (...args) => new Promise((done, fail) => { let said = ''; const b = spawn(blender, ['--background', '--python-exit-code', '1', ...args]); for (const s of [b.stdout, b.stderr]) s.on('data', (d) => { said += d; }); b.on('error', fail); b.on('close', (code) => (code ? fail(new Error(said.split('Traceback').at(-1).slice(-1200))) : done(said))); });
const said = await Promise.all(groups.map((g) => { const f = path.join(work, `run-${g}.py`); fs.writeFileSync(f, `${fs.readFileSync(here('kit.py'), 'utf8')}\n${fs.readFileSync(here(`${g.replace(/\d/, '')}.py`), 'utf8')}\nfinish(GROUP)\n`); return run('--python', f, '--', work, g); }));
console.log(said.flatMap((s) => s.split('\n').filter((l) => /^(GROUP|note)/.test(l))).join('\n'));
const missing = GROUPS.filter((g) => !fs.existsSync(path.join(work, `${g}.blend`))); if (missing.length) throw new Error(`Model these too: ${missing.join(' ')}`);
const target = path.join(root, 'models', 'parts.blend'); await run('--python', here('join.py'), '--', work, target); console.log((await run(target, '--python', path.join(root, 'tools', 'things.py'))).split('\n').find((l) => l.startsWith('src/')));
