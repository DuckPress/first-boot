// Makes the Windows version: npm run exe. It ends up in dist/First Boot-win32-x64, and all of that folder belongs together.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { packager } from '@electron/packager';

const { version } = JSON.parse(readFileSync('package.json', 'utf8')); const { version: electronVersion } = JSON.parse(readFileSync('node_modules/electron/package.json', 'utf8'));
const stage = 'dist/app'; rmSync(stage, { recursive: true, force: true }); mkdirSync(stage, { recursive: true });
for (const file of ['index.html', 'desktop.css', 'game.js', 'desktop/main.cjs', 'desktop/icon.ico']) cpSync(file, `${stage}/${file.split('/').at(-1)}`);
writeFileSync(`${stage}/package.json`, JSON.stringify({ name: 'first-boot', productName: 'First Boot', version, main: 'main.cjs' }));
const [made] = await packager({ dir: stage, out: 'dist', name: 'First Boot', platform: 'win32', arch: 'x64', electronVersion, overwrite: true, asar: true, icon: 'desktop/icon.ico', win32metadata: { CompanyName: 'First Boot', FileDescription: 'First Boot', ProductName: 'First Boot' } });
rmSync(stage, { recursive: true, force: true });
console.log(`Made ${made}`);
