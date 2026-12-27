# Interface and input of First Boot

Read on 27 December 2026, nothing changed in the project. Scripts are in `(scratch folder)/review-ui/` and run from the project folder. All fixes to `main.js` below were tried together in memory: the real `test-main.js` passes with them (`test-main-patched.mjs`), and six random players (`monkey3.mjs 1` to `6`, guide always on) found nothing but the one false alarm that `tools/monkey.mjs` describes in its own header.

## Which faults are there?

### Takeaway
One is severe: the guide breaks as soon as a part has to be ordered. One spoils the new pressing for everybody: the view jumps when the mouse moves. The rest is smaller, and half of it concerns players without a mouse.

### Cited Findings

#### 1. SEVERE. The guide breaks when a part has to be ordered
- Where: `src/main.js:681` uses `TYPES`, and `src/main.js:1` does not import it. `game.js` has the same fault, so whoever builds an exe from it has it as well
- Case: new shop, "Show me how", accept a job that needs a part, open Parts & Parcel. `ReferenceError: TYPES is not defined` in `coachStep()`, so in `render()`: nothing after it runs, not `draw()` and not `store()`. The card stays on "Open Parts & Parcel." although it is open. While a department other than the right one is open, or anything stands in its search, a picture breaks off four times a second. E still leads away, and the shop is still saved every five seconds
- Proved: `types.mjs now` against `types.mjs fixed`: 20 of 60 pictures break off at 10 a second, against none. First met by `monkey2.mjs 1` and `2`
- Why no test saw it: `test-main.js` never orders with the guide on, and `tools/monkey.mjs` has the guide on in half its shops only
- `free2.mjs` looked for such names in all of `src` except the five packed files: this is the only one
- Fix: old `import { PARTS, specs } from './parts.js';` new `import { PARTS, TYPES, specs } from './parts.js';` With a line in `test-main.js` that opens Parts & Parcel with the guide on

#### 2. HIGH. The view jumps and turns while a part is pressed in
- Where: `src/scene.js:326` and `507`. OrbitControls stay on in the press view
- Case: hold the mouse button to press and move the mouse at all. The camera of the press view stands 3.53 (memory) or 4.07 (card) from its target, and `minDistance` is 4.5. So the first movement throws it outwards, from (2.01, 1.18, 1.26) to (2.82, 1.17, 1.80) after 6 pixels, and then it orbits. The wheel does the same. On a phone the finger that lines the part up turns the view as well. It stays that way until the part is in or put down
- Proved: the real `scene.js` and the real OrbitControls with a pretend graphics card, `orbit.mjs`. With the fix nothing moves, `orbit-fixed.mjs`. How it looks was not seen
- Fix, in `press()`: old `if (pressing.on) { pressing.pose(at, dt);` new `if (pressing.on) { controls.enabled = false; pressing.pose(at, dt);` The game calls this for every picture, and `setView()` switches the controls on again afterwards

#### 3. MEDIUM, keyboard. The arrow keys at the bench are dead unless the canvas has the focus
- Where: `src/main.js:270` listens on the canvas. `startPress()` (223) gives the focus to "Hold to press", and `endPress()` (225) hides that button, so the focus falls to the page
- Case: press a stick in with Space. The next stick is in your hand, and arrows and Enter do nothing until you find the canvas with Tab. The same after walking to the bench with E, when the last button used was "Continue"
- Proved: `main.mjs` B. How a browser moves the focus from a hidden button to the page is known behaviour and was not seen here
- Fix, 270 to 271: old
  `$('view').addEventListener('keydown', (e) => {`
  `  if (ui.view !== 'bench' || ui.press) return;`
  new
  `addEventListener('keydown', (e) => {`
  `  if (ui.view !== 'bench' || ui.press || ui.cl.open || $('dialog').open || ![$('view'), document.body].includes(e.target)) return; // the page itself has the focus once the button that had it is gone`
- And 287: old `$('view').addEventListener('keyup', (e) => { if (e.key === 'Enter' || e.key === ' ') scene.stopHold(); });` new `addEventListener('keyup', (e) => { if (ui.view === 'bench' && (e.key === 'Enter' || e.key === ' ')) scene.stopHold(); });`

#### 4. LOW, keyboard. The Enter that chooses the slot also starts to press
- Where: `src/main.js:280` and then `1199`: one key press reaches both
- Case: arrow to the memory slot, Enter. The part is pressed down at once beside its slot, and "Line it up with the slot, and look at the notch." is replaced by "It sits next to the slot." before anybody can read it
- Proved: `main.mjs` A, force 0.22 with no key pressed for it. Gone with the fix
- Fix, 280 to 281, together with 3: after `!e.repeat && ui.focus) {` old `    e.preventDefault();` new `    e.preventDefault(); e.stopImmediatePropagation(); // or the same key would start to press the part in`

#### 5. LOW. Closing time does not come while a part hangs over its slot
- Where: `src/main.js:750`, because `ui.busy` is `press` for as long as the player likes. The clock runs on past 18:00
- Proved: `closing.mjs`, ten seconds after closing it is still day 1 at the bench. With the fix the part goes back in the stock and the shop closes
- Fix: before `if (state.time >= R.CLOSE && !ui.busy) closeShop();` add `if (state.time >= R.CLOSE && ui.press && !ui.press.down) endPress(false);`

#### 6. LOW. The Menu button does nothing while a part hangs over its slot
- Where: `src/main.js:1163`. The button is in full view, and nothing says why it is dead
- Proved: `main.mjs` D
- Fix: old `if (!b || (ui.busy && ![` new `if (!b || (ui.busy && !(ui.press && b.dataset.act === 'pause') && ![` Quitting from there is safe: `toTitle()` makes a new `ui`, and `pressPose()` lets go

#### 7. LOW. The slider for the mouse speed sets the graphics up again at every step
- Where: `src/main.js:1195`, through `applyPrefs()` to `setQuality()` and `resize()` in `scene.js:538`. That makes the picture buffers anew, and puts the view at the bench back to where it starts
- Proved: `main.mjs` C, 20 steps and 20 times `setQuality`. How much it stutters was not measured
- Fix: old `prefs.mouse = Number(e.target.value); applyPrefs(); }` new `prefs.mouse = Number(e.target.value); scene.setMouseSpeed(prefs.mouse); write(PREFS, prefs); }`

#### 8. LOW. Music switched off in Settings still shows as playing
- Where: `src/main.js:911`. Nothing is drawn after Settings close, so Hum keeps its pause button and the radio on the bench its light until something else draws the page
- Proved: `main.mjs` G
- Fix: old `if (pick === 'set') await settings();` new `if (pick === 'set') { await settings(); render(); }`

#### 9. LOW. E and Esc do nothing on a customer's screen while it is busy
- Where: `src/main.js:1203`. The button there reads "Back to the bench E", and the button works while the key does not: 2 seconds for Sieve, up to 5 for FrameMark, 3 for starting up
- Proved: `main.mjs` H
- Fix: old `if (e.repeat || ui.busy || !inShop()` new `if (e.repeat || (ui.busy && !ui.cl.open) || !inShop()` R and 1 to 4 already ask whether that screen is open

#### 10. LOW, keyboard. The sign editor loses your place after every colour
- Where: `drawSignBox()`, `src/main.js:347`. It draws all its buttons anew and, unlike `drawMat()`, `drawBend()` and `drawGear()`, does not give the focus back
- Proved: `main.mjs` I
- Fix: old `const s = ui.sign; const row` new `const s = ui.sign; const at = document.activeElement?.dataset; const row`, and as its last line `if (at?.act) $('signbox').querySelector(`[data-act="${at.act}"]${at.id ? `[data-id="${at.id}"]` : ''}`)?.focus({ preventScroll: true });`

#### 11. LOW. No arrow of the guide over a box that lies under another one
- Where: `src/main.js:668` and `scene.js:164`. Every box of a pile answers to the name of the one on top, so with three boxes `scene.find('box:1')` finds nothing. `nextMove()` names the oldest box, which lies at the bottom
- Proved: `arrow.mjs`, real `scene.js`. The fix was only reasoned through
- Fix: old ``place: `box:${m.box}` `` new ``place: `box:${state.boxes.slice(0, 6).filter((_, i, out) => i % 2 === out.findIndex((b) => b.id === m.box) % 2).at(-1)?.id ?? m.box}` ``

#### Redundant
- `src/scene.js:10`: `disc` is imported and never used. Old `import { box, disc, model, drawItem }` new `import { box, model, drawItem }`
- `SIDES` and `GRID` in `gearmat.js`, `bestStyle` in `freebuild.js` and `fillUp` in `bending.js` are exported and only used in their own files. They do no harm
- `tools/monkey.mjs:70`: `ids` lacks `'coach'` and `'press'`, so the random player never presses "Skip this", "Turn the guide off", "Turn round" or "Put down". Old `'computer', 'away'];` new `'computer', 'away', 'coach', 'press'];`

### Inferences
- 1 and 2 are both new today, and both hit exactly what the user is about to try

### Gaps
Three suspicions need a real browser and are NOT proved:
- **Enter may not open the next day.** `index.html:85` fades `visibility` in over 0.7 seconds, and `main.js:797` asks for the focus in the same moment. At the very start of such a fade an element still counts as hidden, and a hidden button cannot take the focus. To see it: end a day, wait for the summary, press Enter without touching the mouse. If nothing happens: old `#night.on { opacity: .96; visibility: visible; }` new `#night.on { opacity: .96; visibility: visible; transition: opacity .7s; }`
- **A double click on the title bar of a window may not enlarge it.** `computer.js:53` captures the pointer on the whole window, and a browser may then report the double click there and not on the bar, where line 56 looks for it. To see it: double click the bar of Mail
- **The card of the guide covers other cards in windows 900 to 1,077 wide.** By the sizes in `index.html` (430 in the middle, 308 and 16 at each side) it lies up to 89 pixels over the ticket and over the buttons Remove and Cables. If so: `@media (min-width: 900px) { #coach { width: min(430px, calc(100% - 680px)); } }`, though it also applies in the room, where nothing is in the way

## Async functions: what if something changes while they wait?

### Takeaway
No fault that a player would see.

### Cited Findings
- Another window taking the shop over while a pop-up is open leads to the title and the right message, for the door, the sign and the keyboard mat. `keymat()` leaves one error in the console (`main.js:380`, `ui.mat` of the new `ui`), which nobody sees — `main.mjs` E
- The same while a PC starts, with Continue pressed at once: the new shop is as it was — `main.mjs` F
- The day cannot end during a pop-up (`running()`, 713) or while `ui.busy` is set (750), and nobody can step away meanwhile
- `dialog()` over an open `dialog()` would answer the new question with "" at once, because the late `close` event of the old one reaches both. Only `movedAway()` can do that, and it asks nothing

## Is ui.busy always cleared?

### Takeaway
Yes. `boot`, `scan`, `restore`, `mark` and `press` all clear it on every way out, and `toTitle()` makes a new `ui`.

### Cited Findings
- `mark()` clears it even when the picture fails (`main.js:997` to `1001`)
- Buttons that work meanwhile: skip, sit, leave, the two of the pressing and the two of the guide (1163). None of them does harm

## Can text from a file or a customer reach the page unescaped?

### Takeaway
No. `fromFile()` refuses `<`, `>`, `"` and backticks in every value and every key (`rules.js:833` to `842`), and every attribute that holds such text stands in double quotes.

### Cited Findings
- The two names a player types are cleaned as well: `cleanName()` in `freebuild.js:12` and `cleanSign()` in `frontage.js:16`

## Sound

### Takeaway
Only fault 8. Fans and rain follow every change of view through `hear()` in `draw()`, and stop on the title and at night. Volume and the switches reach everything through `apply()`. A hidden tab stops all sound.

## Which names are never used?

### Takeaway
Every button has an action, every input a handler, and every id, style and sound is used — `names.mjs`. What is left stands under "Redundant" above.

### Cited Findings
- `nextMove()` never came back empty in 218,080 looks at PCs taken apart at random, so `coachStep()` may read `m.kind` without asking — `nomove.mjs`

## What was read

### Gaps
- Read completely: `main.js`, `computer.js`, `apps.js`, `client.js`, `gearmat.js`, `keymat.js`, `freebuild.js`, `framemark.js`, `sound.js`, `saving.js`, `bending.js`, `solder.js`, `frontage.js`, `pressing.js`, `pressview.js`, `coach.js`, `scene.js`, `index.html`, `desktop/main.cjs`, `test-main.js`, `test-scene.js`
- Only in part: `desktop.css` (long lines were cut off, and the last third by names only), `plates.js` (pages 11 to 110 not read one by one), `icons.js` (drawings not looked at), `tools/monkey.mjs` (long lines cut off)
- Not tried: any real browser, a phone, a screen reader, and what anything sounds or looks like
