// The window of the desktop version. The game in it is the same page as on the web: see tools/exe.mjs, which puts the two together.
const { app, BrowserWindow, protocol, session, shell } = require('electron');
const { readFile } = require('node:fs/promises');
const path = require('node:path');

// The page gets an address of its own, so that shops are kept in the same place however the program is started.
const HOME = 'game://first-boot/';
const FILES = { '/': ['index.html', 'text/html'], '/index.html': ['index.html', 'text/html'], '/desktop.css': ['desktop.css', 'text/css'], '/game.js': ['game.js', 'text/javascript'] };
protocol.registerSchemesAsPrivileged([{ scheme: 'game', privileges: { standard: true, secure: true } }]);
app.commandLine.appendSwitch('force_high_performance_gpu'); // laptops with two graphics chips give the slow one otherwise
if (process.env.FIRST_BOOT_DATA) app.setPath('userData', process.env.FIRST_BOOT_DATA); // tests keep away from the player's shop

let window = null;
function open() {
  window = new BrowserWindow({ width: 1366, height: 768, minWidth: 640, minHeight: 480, show: false, backgroundColor: '#0f1214', title: 'First Boot', autoHideMenuBar: true, icon: path.join(__dirname, 'icon.ico') });
  window.removeMenu();
  window.once('ready-to-show', () => { window.maximize(); window.show(); });
  window.webContents.on('before-input-event', (e, key) => { if (key.type === 'keyDown' && key.key === 'F11') { window.setFullScreen(!window.isFullScreen()); e.preventDefault(); } });
  // Nothing in the game leads anywhere else, and if something ever does, it opens in the browser.
  window.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https://')) shell.openExternal(url); return { action: 'deny' }; });
  window.webContents.on('will-navigate', (e, url) => { if (!url.startsWith(HOME)) e.preventDefault(); });
  window.loadURL(HOME);
}

// One shop, one window. Starting it again brings the first one forward.
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => { if (window) { if (window.isMinimized()) window.restore(); window.focus(); } });
  app.whenReady().then(() => {
    protocol.handle('game', async (request) => {
      const file = FILES[new URL(request.url).pathname]; if (!file) return new Response('Not here', { status: 404 });
      return new Response(await readFile(path.join(__dirname, file[0])), { headers: { 'content-type': `${file[1]}; charset=utf-8` } });
    });
    session.defaultSession.setPermissionRequestHandler((_, what, answer) => answer(['pointerLock', 'fullscreen'].includes(what)));
    open();
  });
  app.on('window-all-closed', () => app.quit());
}
