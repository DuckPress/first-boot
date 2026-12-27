# First Boot

A small repair shop, and everybody else's problems.

First Boot is a first-person PC repair game for the browser. Read your mail, serve people at the counter, open up their PCs, find out what is wrong, and send them home working. There are no image or sound files in the game: nearly everything is drawn or made in code, with [three.js](https://threejs.org). The PC cases and parts, the furniture, a cat and a few other things were modelled in [Blender](https://www.blender.org): they are in `models/`. The customers' bodies come from elsewhere: they are based on the free (CC0) characters by [Quaternius](https://quaternius.com).

## Play

**[Play it in your browser](https://duckpress.github.io/first-boot/)**

To run it on your own computer, there is nothing to install: the built game is in this repository. Serve the folder with any web server, for example:

```
python -m http.server 5190 --bind 127.0.0.1
```

Then open http://127.0.0.1:5190. It is made for a keyboard and mouse. Your shop is saved in your browser.

| Key | What it does |
|---|---|
| W A S D | Walk |
| Shift | Walk faster |
| Mouse | Look |
| E or click | Use something, and step away again |
| Esc | Pause |

Stuck on a repair? Sit down at the shop computer and open Guides. Type what you see or hear, such as “black screen”, “beeps” or “VGA light”, and it finds the page that helps, with a picture of what to look at.

If it runs slowly, turn on compatibility mode in Settings.

## As a Windows program

`npm install`, and then `npm run exe`, makes `dist/First Boot-win32-x64`. Start `First Boot.exe` in there, and keep the folder together. It has its own shops: use "Save to a file" and "Open a shop file" to bring one over from the browser. F11 switches full screen on and off.

## Change it

You need [Node.js](https://nodejs.org).

```
npm install
npm run build
npm test
```

The things from Blender are packed with `blender --background models/shop.blend --python tools/things.py`, and the PC cases with the same line for `models/cases.blend`. The PC parts are modelled by the scripts in `tools/parts/`: `node tools/parts.mjs <path to blender>` makes them all again. The player's hand comes from `node tools/hand.mjs <path to blender>`, and `node tools/grips.mjs` closes it round the tools.

The page loads `game.js`, which is built from `src/`, so build again after every change. `HANDOVER.md` explains how the code fits together.

Every brand and product in the game is invented.
