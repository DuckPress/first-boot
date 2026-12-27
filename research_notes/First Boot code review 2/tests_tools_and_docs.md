# Tests, tools, documents, the Windows program and redundancy

Sources are files of the project as they were on 27 December 2026 at 18:22 (line numbers too). "Mutant" means: one change in a copy, then the test run there. Copies and scripts: `(scratch folder)/review-tools`. While this was written, `src/main.js`, `src/scene.js` and `test-main.js` were already being changed by somebody else, so look at the text and not only at the line.

## Do the tests fail when they should?

### Takeaway
Of 13 mutants, 5 were caught and 8 were not: saving on leaving, the lock between two windows, the regular save, closing time, a missing Buy button, parts got ready twice, the hammer, and the guide when the tests run in shares.

### Cited Findings
Caught, so these tests work: money outside the bank book (`pay`), code in a shop file (`fromFile`), another customer's part (`isElses`), the copy of a damaged save, and shadows before the chores.

**T1. HIGH. In shares, the guide is hardly tested.** `test.js:952`. Every share but the last leaves at `test.js:58`, and the guide block then still takes only its own share of the kinds of job. With 26 shares, the command in HANDOVER.md:296, that is 2 of 71 (`render`, `usedchip`). With 12 it is 5, with 4 it is 17. Mutant: `nextMove()` returns null for all kinds but those two. The block passes as 26/26 and fails as 1/1. `npm test` runs without shares and is not affected.
- Old: `    if (t % shares !== share - 1) continue; const s = { ...stateAt(`
- New: `    const s = { ...stateAt(`
- Checked: with this the mutant fails as 26/26. The whole block takes about a second.

**T2 to T5. HIGH, HIGH, MEDIUM, MEDIUM. Nothing tests saving on leaving, two windows, the regular save, or closing time.** `test-main.js` passes without each of these lines of `src/main.js`: 1225 (`pagehide`; the Windows program saves only through this when it is closed), 67 (`mine = () => true`, so an old window writes over the newer shop), 731 (`sinceSave > 5`) and 750 (`closeShop()`).
- Old, in `test-main.js`: `{ // Compatibility mode is kept`
- New: this block, then the same line. It passes on the game, and each of the four mutants fails it with its own message:
```js
{ // The shop is saved every few seconds and when the page is left, closing time ends the day, and a window that is no longer in charge writes nothing.
  disk.clear(); disk.set('pc-workshop', JSON.stringify({ ...R.newGame(), callers: [], later: [] })); let g = open(); g.press('go-on'); g.frame(6); const { time } = saved(); assert(time > R.OPEN, 'it does not save by itself'); g.frame(1); assert.equal(saved().time, time); g.win.fire('pagehide'); assert(saved().time > time, 'leaving the page loses the last seconds');
  open().press('go-on'); disk.set('pc-workshop', JSON.stringify({ ...saved(), cash: 4242 })); g.frame(6); g.win.fire('pagehide'); assert.equal(saved().cash, 4242, 'an old window wrote over the shop');
  disk.clear(); disk.set('pc-workshop', JSON.stringify({ ...R.newGame(), callers: [], later: [], time: R.CLOSE - 0.1 })); g = open(); g.press('go-on'); g.frame(2); g.win.fire('keydown', { key: ' ' }); await until(() => g.$('morning').onclick, 'the shop to close by itself'); assert.equal(saved().day, 2);
}
```

**T6. MEDIUM. "Every button must do something" misses 16 of 54 buttons.** `test-apps.js`, the last check. It looks for `buy(` anywhere after `const ACTIONS`, and `R.buy(` satisfies it. Each action was renamed in turn; these went unnoticed: app, mail, back, site, accept, sign, listen, upgrade, sell, used, drop, buy, show, ad, skip, notes. With `buy` gone (the shop's order button), `test-main.js` passes too.
- Add `import { transformSync } from 'esbuild';`, and replace the last three lines before `console.log` (from `const main = readFileSync('src/main.js'` through the `for (const act of acts)` line) with:
```js
const main = readFileSync('src/main.js', 'utf8'); const tidied = transformSync(main).code; const list = tidied.slice(tidied.indexOf('const ACTIONS = {')); const named = new Set([...list.slice(0, list.indexOf('\n};')).matchAll(/^  (?:async )?"?([\w-]+)"?(?:\(|:|,|$)/gm)].map((m) => m[1]));
for (const act of acts) assert(named.has(act) || main.includes(`act === '${act}'`), `nothing happens when you press "${act}"`);
```
- Checked with the 68 buttons that the test collects: passes on the game, fails without `buy`.

**T7. MEDIUM. The last block of `test-scene.js` cannot fail.** It asks whether shadows are drawn again, but `prepare()` never asks for shadows. Without `met.add(key)` (`scene.js:122`) it passes.
- Old: `render() { this.pictures++; }` New: `render(place) { this.pictures++; this.place = place || this.place; }`
- Replace the inside of the block with: `saving.on = true; const { scene, run } = start(); scene.setView('title', true); scene.prepare(pc); run(0.02); const below = () => card.place.children.find((o) => o.position.y === -90).children.length; assert(below() > 0, 'nothing was got ready'); run(3); assert.equal(below(), 0); scene.prepare(pc); run(0.02); assert.equal(below(), 0, 'the same parts were got ready twice'); saving.on = false;`
- Checked: passes on the game, fails on the mutant.

**T8. MEDIUM. `test-view.js sizes` skips two cases without a word, and parts stick out of both.** `test-view.js`, "Smaller cases". It builds no PC at all in `bakingtray` and `henhouse`, and only 1 to 6 (instead of 14) in purr, trivet, pitpony, lunchtin, footstool, dovecote and beehive. HANDOVER.md:380 says it covers any case. With PCs made for the two, the same check fails: `Pencil Case 500 out of Baking Tray` by 0.16 (14 mm past the front) and `Pullet out of Hen House` by 0.06 (over 5 mm, through the side panel).
- `layout.js:90` old `psu: { at: [1.06, 1.2, -0.86]` new `psu: { at: [0.88, 1.2, -0.86]`
- `layout.js:29` old `L.bottom + 0.42, midZ + 0.02]` new `L.bottom + 0.42, midZ - 0.07]`
- Checked: nothing sticks out after that, and every click spot of the tray can be reached. Not looked at in a picture.
- In the test, build those two from a plan (`R.withParts(pc, FLAT)`, and `R.makeJob(..., 'henhouse', rng).pc`), and count what was made for each case: `assert(made, box + ' was never built')`.

**T9. LOW. The guide test depends on the dice.** Over 24 other seeds, `archive` ended at "read the page" in 7, `build` and `render` in 1 each. None is in `NEEDS_A_PAGE`, so a random call added elsewhere can make it fail. The causes are real: the guide does not tape the pin of Cuckoo's Egg, cannot set the board for a Yak 48 Twins, and stopped at a style of 59 where 60 was asked.
- Old: `sharing letterc caravan hotspot'` New: `sharing letterc caravan hotspot archive build render'`

**T10. LOW. A wrong part name passes.** `node test-view.js shape` says "0 click spots checked ... All can be reached", and `node test.js 27/26` says "passed".
- After `const only = process.argv[2];` add `assert(!only || ['shapes', 'parts', 'sizes'].includes(only), 'no such part');`
- After the line with `[share, shares]` in `test.js` add `assert(share >= 1 && share <= shares, 'no such share');`

**T11. LOW. The fixed hammer has no test.** Without the first line of `setTool()` (`hands.js:81`) the hands block of `test-view.js` passes.
- Old: `hands.swing(); step(120);`. A check needs something to look at, such as a getter for the tool. None was tried.

**T12. LOW. The same block twice.** "R. orders a PC that does not exist yet" stands at `test-main.js:88` and `:98`, word for word. Delete one.

**T13. HIGH, already being fixed.** `src/main.js:681` used `TYPES` without importing it. The guide crashed as soon as it named a part to buy. `npm test` did not see it. `tools/monkey.mjs` did, with seeds 1 and 2. Another reviewer has it too (`interface_and_input.md`), and the import was there at 20:30. A search for other names that are exported somewhere and used without an import found no more.

### Inferences
- `npm test` passing says little about saving, because no test leaves the page.

### Gaps
- `test.js` as a whole, `test-view.js parts` and the unchanged `sizes` were not run to the end. `test.js 26/26` and `shapes` ran into a limit of 110 seconds on a busy PC, without an error until then.

## Do the tools still work?

### Takeaway
`monkey`, `wreck`, `measure`, `sheet` (built only) and `pacing average` run. Two of them say something outdated, and `monkey` leaves out the guide's own buttons.

### Cited Findings
- **O1. LOW.** `tools/monkey.mjs` never presses the buttons of the guide or of the pressing. Old `'client', 'computer', 'away']` new `'client', 'computer', 'away', 'coach', 'press']`. Checked: it then presses `coachskip` and `coachoff`.
- **O2. LOW.** `monkey.mjs` and `wreck.mjs` end with 0 also when they find something. In `monkey.mjs`, last line: old `process.exit();` new `process.exit(errors.size ? 1 : 0);`. In `wreck.mjs`, add at the end `process.exitCode = Object.keys(found).length ? 1 : 0;`. HANDOVER.md:564 then has to change too.
- **O3. LOW.** `tools/measure.mjs:14` writes a false sentence into its report. Old `PCs on the shelves at half of that, on the second bench at 0.72 and in the window at 0.78.` new `all other PCs at half of that.` (`SMALL` in `scene.js:55, 59, 142, 148`).
- **O4. LOW.** `tools/sheet.html` promises every model, but 11 kinds are on no sheet: amp, mic, monitor, gadget, arm, camera, speakers, beside, paste, half, hen. In `sheet.js`, after `desk: [of('keyboard', 'mouse', 'headset'), [-0.45, 0.8, 0.75]]` add `, gear: [of('amp', 'mic', 'monitor', 'gadget', 'arm', 'camera', 'speakers', 'beside', 'paste', 'half', 'hen'), [-0.45, 0.5, 1]]`. Not tried.
- Pacing of the average player: 4.9 hours, 24 of 24 finished. That agrees with "about 5 hours".

### Gaps
- Nothing that needs Blender was run: `parts.mjs`, `hand.mjs`, `things.py`, `tools/parts/*.py`. `bodies.mjs` needs files that are not here. `exe.mjs` was read only.

## What is wrong in HANDOVER.md and README.md?

### Takeaway
README.md is right. HANDOVER.md has ten outdated statements. All commits, branches, files and other names in it were checked and exist.

### Cited Findings
| Line | Says | Correct |
|---|---|---|
| 170 | finishes 56 of 71, the other 15 | The list in the test has 14 kinds, so 57 always have to be finished. After T9 it is 17 kinds and 54 |
| 233 | `shroud()` makes such covers | `shroud()` is in `tools/parts/card.py`, not in the game's code |
| 235 | `surround()` in `drawBoard` leaves the metal open | No such function any more. The metal of a board is modelled in `tools/parts/board.py` |
| 252 | `EMAILS` holds the 143 letters | 219 letters |
| 382 | about 1 customer PC in 11 has no card | About 1 in 6 at the top level (5.6 of 4,000), or 1 in 12 when mini PCs are left out |
| 413 | families chips, small, air, cool, board, card, desk, kits | Also `odd`, `boxes` and `held` |
| 419 | Seven cases are sold as kits | 16 cases have a `kit`. Seven are the first lines, nine came with the speciality items |
| 423 | a `front` for each of the 26 cases | For the first 26. The fronts of 16 later ones are in `src/components.js`, from `tools/parts/boxes.py`; the others are kits |
| 448 | Sockets are E1, V2, K1 and F3 | Also A1 (Orchard 80 on the Pergola) |
| 564 | Both tools find nothing now | `monkey.mjs` found the crash of T13 with seeds 1 and 2 |
- Line 380, "any case", is not true either until T8 is fixed.
- Right: 418 parts, 71 kinds of job, 26 achievements, 93 pages (87 and the 6 of "First week"), 32 kinds in `oddjobs.js`, 12 bodies, 8 regulars, 12 PCs at most, 4,200 faces on the hand, 2.7 MB published, 4.335 for the counter, mini PCs 1 in 9 or 10, `dist` from 17:21.

### Gaps
- "About five minutes" for all tests, and the frame rates, were not timed.

## Is anything private in the public repository?

### Takeaway
No key, no e-mail address and no full home path in any tracked or new text file. Small things only.

### Cited Findings
- **P1. LOW.** Each of the four `models/*.blend` holds the path of a folder in the Windows user's home once (found after unpacking them). `parts.blend` also holds thousands of relative paths to `AppData\Local\Temp\first-boot-parts\*.blend`. The name is the same as the author of the commits. None of these files is published yet, but they are in the history of the branch, so changing the newest does not take it out of the older ones.
- **P3. LOW.** `.mcp.json` (with home paths) and `*.blend1` are kept out by `.git/info/exclude`, which a new clone does not have. `.gitignore`: add `.mcp.json`, `*.blend1` and `tmp-*`, one on each line.
- Commits use `duck@localhost`.

## Is the Windows program safe?

### Takeaway
No fault was proved. It was read, not started.

### Cited Findings
- `desktop/main.cjs`: the protocol only serves four fixed files; navigation away from `game://first-boot/` is stopped; no new windows, and only `https://` goes to the browser; only mouse capture and full screen are allowed on request; Node is not switched on in the page, and nothing is passed in through a preload.
- `fromFile()` refuses `<`, `>`, `"` and backticks, tested by mutant. No attribute in `src/` is in single quotes, which it does allow.
- **E1. LOW.** `autoHideMenuBar: true` does nothing, because `window.removeMenu()` follows. It can go.

### Gaps
- There is no Content-Security-Policy. No way in was found that it would have stopped. Electron's own defaults were taken from memory and not looked up.

## What is redundant or unused in src/?

### Takeaway
Little. Two copies have to change together, one call goes to a function that does not exist, and three imports are unused.

### Cited Findings
- **R1. LOW.** `coach.js:70` asks `R.canDrain?.(pc)`. No such function exists, so everything after the `||` never happens. Old `((pc.coolant.murky && pc.coolant.level) || (R.canDrain?.(pc) && wrong.some((s) => pc.parts[s] && /^(rad|pump|tank|fits|tube)/.test(s))))` new `pc.coolant.murky && pc.coolant.level`.
- **R2. LOW.** `HOT` is written twice, in `coach.js:8` and `rules.js:64`. A new kind of part that may be changed while the PC runs has to go in both. Export it from `rules.js`, delete the one in `coach.js`, and use `R.HOT` there.
- **R3. LOW.** `piece` in `deskware.js:18` is the inside of `pieces()` in `crafted.js:45`, word for word: how glass and baked colour are treated. Export one `piece(g, shape, look)` from `crafted.js` and use it in both.
- **R4. LOW.** The stand-in page (`listens`, `element`, `open`, about 45 lines) is in `test-main.js` and `tools/monkey.mjs`. The copies have drifted apart: only one has `plate`, only the other has `ready`.
- **R5. LOW.** Unused imports: `disc` in `scene.js:10`, `joinsOf` in `test-view.js:280`, `FLOOR` in `tools/measure.mjs:5`.
- Exported, but used only in their own file, which harms nothing: `fillUp`, `drawKeyboard`, `bestStyle`, `SIDES`, `GRID`, `rootsOf`, `idsFor`, `DEPTHS`, `MOUNTS`, `FEELS`, `DRAW`, `drawCase`, `drawPanel`, `cableName`, `isCardWire`, `farOff`, `RADIATOR_AT`, `purseOf`, `windy`, `HEADER_LEDS`, `HUB_LEDS`, `ledBudget`.
- No function, style or variable of the page without a use was found. `ad1` to `ad4` are put together in code.
- **R6. LOW, seen on the way.** In the Hen House, once memory and cooler are out and all four small computers are in, "Take out" the drive is offered but cannot be clicked: in 7 of 25 PCs that reached this state, all 150 points tried hit a small computer. Taking those out first helps, and no job asks for it.

### Gaps
- Parameters that are never used were not searched for in every function.
- Not read line by line: `src/` as a whole (only searched by script and in parts), `tools/parts/*.py` except `held`, `join` and `kit`, `desktop.css`, `package-lock.json`, the reports and research notes (only searched for private things), and pictures.
