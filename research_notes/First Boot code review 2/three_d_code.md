# Review of the 3D code: scene, PC view, hands, pressing and room

Source of every statement: the files in `src`, as they were on 27 December 2026 at 18:19. Nothing in the project was changed. The proofs are small scripts in `(scratch folder)/review-3d/`, run from the project folder. `rig.mjs` starts the real `scene.js` with a pretend graphics card, as `test-scene.js` does, and hands out its insides. All fixes below were put into a copy of the game (`review-3d/fixed`, by `patch.mjs`), and the same proofs were run again there. No real picture was looked at.

## Verified faults, worst first

### Takeaway
Twelve faults, none of which stops a game. Three can be seen by many players: a jump of the camera at every power-on, a camera that turns while a part is pressed in, and dark lights on the player's own PCs with reduced motion or in compatibility mode.

### Cited Findings

**1. The camera jumps at every power-on. Medium to high** — [src/scene.js:38, 234, 250, 450](../../src/scene.js)
- Case: any PC is switched on at the bench. `main.js:296` asks for the view `screen`, 15.2 units away. The orbit controls allow 13.5, so in the first picture after the glide they pull the camera in by 1.7 units at once.
- Proof: `b.mjs`. At 1920 x 1080 the camera's z goes 14.59, 14.60, 12.91 in three pictures. The same at 1366 x 705. In a window of 1000 x 1000 the jump is 2.5. In one of 800 x 1000 it is 6.5, and the views `bench` (1.5) and `back` (0.9) jump too.
- Fix: end the glide where the camera ends up today. Raising the limit would be wrong: in square windows the camera would end inside or behind the back wall.
- Old: `      // At the desk, look at the monitor square on, so the page can lie exactly over its glass.`
- New: the same line, with this one before it: `      if (name === 'bench') p.sub(t).clampLength(0, controls.maxDistance).add(t); // no further than the controls allow, or the picture jumps once it is there`
- After the fix: no jump over 0.01 in any of five window sizes and six views.

**2. The camera turns while a part is pressed in. Medium to high, new today** — [src/scene.js:332, 347, 449](../../src/scene.js)
- Case: hold the mouse button to press memory or a card in, and move the mouse a little. The orbit controls are on, so they turn the view. They also want at least 4.5 units of distance where the pressing view stands at 3.5, so the picture first jumps back. The mouse wheel does the same.
- Proof: `a.mjs`. 15 pixels of movement with the button down move the camera from (2.01 1.18 1.26) to (2.72 1.23 1.95). Two turns of the wheel take it to (3.09 1.25 2.26). It stays there until the pressing ends.
- Fix, in all three places. Old: `controls.enabled = view === 'bench'` New: `controls.enabled = view === 'bench' && !pressing.on`
- After the fix: the camera does not move.

**3. PCs on the player's stands have dark lights with reduced motion and in compatibility mode. Medium** — [src/scene.js:137, 432](../../src/scene.js), [src/pcview.js:400](../../src/pcview.js)
- Case: a PC with light strips on a stand in the window or the showroom. Lamps only get their colour from `shine()`, and the loop calls it for these PCs only when there is motion and no compatibility mode. The PC on the bench is not affected.
- Proof: `h.mjs lamps`. Four red lamps are #bc343b normally, and #20262b, the colour of a lamp that is off, with reduced motion and in compatibility mode.
- Fix. Old: `w.v.set(pc && { ...pc, on: !dark }); } });` New: `w.v.set(pc && { ...pc, on: !dark }); w.v.shine(0); } });`
- After the fix: #bc343b in all three.

**4. The left hand does something odd after the hammer. Low to medium, new today** — [src/hands.js:133, 141](../../src/hands.js)
- Case: E on a wall first starts a press of the left hand (`use()` in `scene.js:296`) and then the swing. The press waits until the hammer is gone, and is then played at nothing, 1.6 seconds after the last blow. Without that press the left hand keeps the fist it held the shaft with, up to 59 degrees off, until its next move.
- Proof: `c.mjs`. In 250 random orders of `setTool`, `swing`, `reach`, `push` and waiting, this was the only thing that went wrong (136 times).
- Fix 1. Old: `swing() { after = ['none']; setTool('hammer');` New: `swing() { after = ['none']; left.act = null; setTool('hammer');`
- Fix 2. Old: `if (swung > 0 && (swung -= dt) <= 0) setTool(...after);` New: `if (swung > 0 && (swung -= dt) <= 0) { setTool(...after); left.hand.pose(POSES.relaxed); }`
- After the fix: the 250 random orders find nothing.

**5. The kept PC of the story stands inside a customer's PC. Low to medium, rare** — [src/scene.js:155](../../src/scene.js)
- Case: the ending has been played, the back room is open, the showroom is not, and five or more PCs wait on the shelf. The keepsake stands in the middle of the top shelf, where the fifth and sixth PC stand to its sides. Without the back room at most four PCs wait there with one on the bench, or five with the bench empty and the extra shelf.
- Proof: `g.mjs`. Every size of case overlaps the kept one, by 0.24 to 1.35 units.
- Fix: the top of the second shelf is free as long as there is no showroom. Old: `(next ? honour : waiting).add(g);` New: `(next ? honour : room.store.visible ? more : waiting).add(g);`
- After the fix: no overlap with 8 waiting PCs, for every kind of kept case (`j.mjs`). Not covered: five waiting PCs without the back room (the bench empty, and the extra shelf learnt).

**6. The stand of the kept PC in the showroom can be walked through. Low** — [src/scene.js:156, 188, 204](../../src/scene.js)
- Case: after the ending, with the showroom. The stand is at x 0.45 to 2.35, z 16.35 to 18.25, on open floor.
- Proof: `h.mjs keep` says that (1.4, 17.3), its middle, is not blocked. `i.mjs` finds 50 cells of open floor with something solid in them.
- Fix 1. Old: `const PILLARS = ` New: `const KEPT = [0.5, 2.3, 16.4, 18.2]; const PILLARS = `
- Fix 2. Old: `...(room.whole ? PILLARS : [])]` New: `...(room.whole ? PILLARS : []), ...(honour.children.length ? [KEPT] : [])]`
- After the fix: it is blocked, and all the open floor is still one piece, also with every room (`j.mjs`).

**7. Things that are hidden still answer the mouse. Low** — [src/scene.js:284, 285, 289](../../src/scene.js)
- Cause: the three searches ask whether the shape itself is visible, and not whether the group it is in is.
- Case a: a finished water loop from separate parts. The coil of loose tube is hidden, but pointing at the empty air where it would be names the tube. `d.mjs`: 39 points of a grid of 8 pixels, round the middle of the screen.
- Case b: with one big floor, the archway to the showroom is gone, but looking at where its posts and beam were still offers the showroom. `i.mjs`: at x -5.9 and at the beam, z 15.15.
- Fix. Add before `  function targetAt(e) {`: `  const shows = (o) => { while (o?.visible) o = o.parent; return !o; }; // a thing in a hidden group is hidden too, but the ray does not know`
- Then three times. Old: `.find((h) => h.object.visible)` New: `.find((h) => shows(h.object))`
- After the fix: neither answers any more. The click spots of the PC do not go through these searches.

**8. The desk chair can be walked through. Low** — [src/scene.js:186](../../src/scene.js), [src/room.js, `put('deskchair'`](../../src/room.js)
- Case: between the workbench and the desk, a strip at x -6.5 to -5.9 is open floor, and the chair stands in it.
- Proof: `i.mjs`, 27 cells with something solid 2.2 units above the floor. The eye is at 8.3, so it shows when looking down.
- Fix. Old: `[-16.6, -14.2, -5, -2.4]]; // bench, desk, shelf, counter, armchair, coat stand` New: `[-16.6, -14.2, -5, -2.4], [-7.6, -4.8, -3.7, -1.4]]; // bench, desk, shelf, counter, armchair, coat stand, desk chair`

**9. A way out of the shop through the wall, at a very low speed. Low** — [src/scene.js:223-225](../../src/scene.js)
- Case: a parcel lands on the player. Whoever stands inside something solid may walk anywhere. At 12 pictures a second a running step is 1.2 units, longer than the 1.1 between the parcels and the back wall, so the player steps into the wall, which counts as "stuck" again, and walks on for ever.
- Proof: `e.mjs`. At 12 pictures a second z is 67.6 after four seconds. At 60, 20 and 10 it happened to go well.
- Fix. Old: `if (stuck || !blocked(x + dx, z)) player.x += dx;` New: `if (stuck ? inside(x + dx, z) : !blocked(x + dx, z)) player.x += dx;`
- Old: `if (stuck || !blocked(player.x, z + dz)) player.z += dz;` New: `if (stuck ? inside(player.x, z + dz) : !blocked(player.x, z + dz)) player.z += dz;`

**10. Bubbles are never let go. Low** — [src/pcview.js:25, 355](../../src/pcview.js), [three.js, WebGLBindingStates.js:84, WebGLObjects.js:70-76](../../node_modules/three/src/renderers/webgl/WebGLBindingStates.js)
- Case: each time a running PC with a water loop is drawn again, `drift()` makes a new `InstancedMesh` over one shared sphere. three.js keeps a vertex array for each such mesh until the mesh is disposed or its shape is, and neither happens.
- Proof: `d.mjs`, 51 made in 51 drawings, none disposed. That the graphics card keeps them follows from reading three.js, and was not measured. Each is small.
- Fix. Old: `export const free = (group) => group.traverse((o) => { if (!o.geometry?.userData.shared) o.geometry?.dispose(); });` New: `export const free = (group) => group.traverse((o) => { if (!o.geometry?.userData.shared) o.geometry?.dispose(); if (o.isInstancedMesh) o.dispose(); });`
- After the fix: 50 of 51 disposed, and the last one is in use.

**11. The bench screen keeps the same picture up to six times. Low** — [src/main.js:298](../../src/main.js), [src/textures.js:184-197, 246](../../src/textures.js)
- Case: opening programs on customers' PCs. The name of the program is part of the key of the picture, but the painter only asks whether there is one. Each picture is 640 x 400, about 1.4 MB on the graphics card with its smaller copies, and none is ever dropped. 19 desktops and 7 states make at most about 180 MB, instead of about 52. This is worked out and not measured. Each program that is opened also has the shadows drawn again for nothing.
- Fix. Old: `` `desk|${wall.join('|')}|${ui.cl.app}` `` New: `` `desk|${wall.join('|')}|${ui.cl.app ? 'app' : ''}` ``

**12. Unused import. No effect on a player** — [src/scene.js:10](../../src/scene.js)
- Old: `import { box, disc, model, drawItem } from './models.js';` New: `import { box, model, drawItem } from './models.js';`

### Inferences
- Fault 2 makes the tenth pressing more annoying than the rules intend, because every try with a slightly moving hand leaves the view somewhere else.
- After fault 1 is fixed, the resting place is exactly what the owner sees today. Only the way there is shorter.

### Gaps
- None of this was seen on a real screen. For faults 1 to 4 a look in the game is worth it.

## Geometry, textures and materials

### Takeaway
Disposal is right, except for the bubbles (10) and the pictures of the bench screen (11).

### Cited Findings
- `setTool()` frees the last tool, and never touches shared shapes. Switching a tool takes 0.4 to 0.9 ms — [src/hands.js:80-96](../../src/hands.js), `h.mjs time`
- `show()` adds its yellow marks to the group of the PC, so the next drawing frees them. It returns at once while the part is the same — [src/pressview.js:28-41](../../src/pressview.js)
- `keepShapes()` holds. Among the 17 of 90 different PCs that were printed, one turned screw sent 0 to 4 shapes, and it did not get worse later on — [src/pcview.js:28-36](../../src/pcview.js), `h.mjs shapes`
- One keyboard that is kept for good takes 0.38 MB — [src/deskware.js:42](../../src/deskware.js), `j.mjs`

### Inferences
- Three smaller stores only grow as well: the name tags, the signs and the keyboards. All are bounded by what a player does, and too small to matter.

### Gaps
- Memory on a real graphics card was not measured.

## The new hands

### Takeaway
No order of calls left a wrong, missing or second tool. The only fault is number 4.

### Cited Findings
- 250 random orders of 14 steps, a third of them with reduced motion, compared with a fresh hand that was only given the last tool: right tool, right grip, right direction, one tool only, no invalid numbers — `c.mjs`
- Every part and every side panel was held in windows of 0.46 and 1.78 to 1, and one in twelve in four other shapes up to 3.6 to 1. Nothing was out of view, behind the eye or invalid — `c.mjs`
- On a phone held upright (0.46 to 1), 61 parts lie over the middle of the picture while they are carried at the bench. In windows from 1.33 to 1 none does — `c.mjs`

### Inferences
- The phone case is a matter of taste, and phones are not a priority, so it is not listed as a fault.

### Gaps
- With reduced motion the hammer still swings in full, and a new tool still dips the hand. Whether that should be so is for the owner.

## The pressing view

### Takeaway
Everything comes back, because the PC is always drawn again when it ends. The camera is fault 2.

### Cited Findings
- 37 things are hidden just after `press(null)`, and none after the next `setPc()` — `a.mjs`
- `main.js` always gives `setPc()` another PC when pressing ends, because the one shown meanwhile is a copy. So it is never taken for "the same as before" — [src/main.js:227-236, 295](../../src/main.js), [src/scene.js:71-78](../../src/scene.js)
- When the PC is drawn again meanwhile, `show()` finds the new part, and keeps how far it was turned and moved — [src/pressview.js:32](../../src/pressview.js)

### Gaps
- Whether something stands between the eye and the slot was not checked for every case and slot.

## Walking

### Takeaway
Nobody can be locked in with any set of fittings. The faults are 6, 8 and 9.

### Cited Findings
- All 96 possible sets of front, lamps, second bench, three rooms and water bench, with and without a parcel: the open floor is one piece, and every place where a player is put down is free — `e.mjs`
- Low things that are also not solid: the edge of the armchair (1.5 high), and two boxes in the corner of the back room (2.3 high) — `i.mjs`

### Gaps
- Customers were left out of the walking test: they are not solid by design.

## Frame rate

### Takeaway
Movement, hands, doors and lights all follow the time and not the number of pictures. The one exception is fault 9.

### Cited Findings
- The longest step is a tenth of a second — [src/scene.js:413](../../src/scene.js)
- The arrow of the guide is looked up for every picture, and costs 0.07 ms at most in the full shop — [src/scene.js:545](../../src/scene.js), `h.mjs time`

### Gaps
- No picture was timed on a real card.

## What was read

### Takeaway
Read completely: `scene.js`, `pcview.js`, `hands.js`, `pressview.js`, `handshape.js`, `room.js`, `visitor.js`, `person.js`, `benchtop.js`, `shopfront.js`, `deskware.js`, `crafted.js`, `glow.js`, `depth.js`, `saving.js`, `studio.js`, `surfaces.js`, `detour.js`, `held.js`.

### Gaps
- `models.js`: read to the end, but with its longest lines cut off. `street.js`, `back.js`, `effects.js` (the shaders) and `handbones.js`: read, partly with long lines cut off, and not checked number by number
- `textures.js`: only the store, the painters of the bench screen, the signs and the small screens
- Not read, as agreed: the packed data

## The project's own tests on the copy with the fixes

### Takeaway
Fixes 1 to 10 passed `test-scene.js`, `test-main.js` and `test-view.js parts` (42,016 click spots). Two more parts were cut off by a time limit before they ended, without having reported an error.

### Gaps
- `test-view.js shapes` and `sizes` were stopped after 280 seconds, all three parts running side by side. `shapes` had passed its ring check by then, and `sizes` prints nothing until the end. Run both after the fixes
- `patch.mjs` holds fixes 1 to 10. Fixes 11 and 12 were not applied or tried
