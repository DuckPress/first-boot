// Models the player's hand in Blender and packs it for the game: node tools/hand.mjs <blender>
// The bones and sizes are in src/handbones.js, and the shapes in tools/hand.py. It writes models/hands.blend and src/handskin.js. Fit the grips again afterwards: node tools/grips.mjs
import { spawnSync } from 'node:child_process'; import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path'; import { zlibSync } from 'three/examples/jsm/libs/fflate.module.js';
import { DIGITS, WRIST, BIND, skeleton, bend, flat } from '../src/handbones.js';
const root = path.resolve(import.meta.dirname, '..'); const work = path.join(os.tmpdir(), 'first-boot-hand'); fs.mkdirSync(work, { recursive: true });
const bones = skeleton(1); bend(bones, flat(BIND)); bones[0].updateMatrixWorld(true);
fs.writeFileSync(path.join(work, 'hand.json'), JSON.stringify({ digits: DIGITS, wrist: WRIST, bones: bones.map((b) => b.matrixWorld.toArray()), faces: 4200 }));
const b = spawnSync(process.argv[2], ['--background', '--python-exit-code', '1', '--python', path.join(root, 'tools', 'hand.py'), '--', work, path.join(root, 'models', 'hands.blend')], { encoding: 'utf8' }); console.log((b.stdout || '').split('\n').filter((l) => /^HAND|Error|line \d/.test(l)).join('\n')); if (b.status) { console.error(b.stderr || b.error); process.exit(1); }
const pack = (name) => { const [points, faces] = [0, 1].map((k) => fs.readFileSync(path.join(work, `${name}${k}.bin`))); return `export const ${name.toUpperCase()} = [${points.length / 20}, '${Buffer.from(zlibSync(new Uint8Array(Buffer.concat([points, faces])), { level: 9 })).toString('base64')}'];\n`; };
fs.writeFileSync(path.join(root, 'src', 'handskin.js'), `// The player's hand, modelled in Blender: made by tools/hand.mjs, and never edited by hand. Each corner has its place, direction, colour and four bones.\n${pack('skin')}${pack('nails')}`);
