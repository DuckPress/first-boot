# First Boot: handover for a new Claude

Read this first, then the files it points to. Last updated 25 December 2026.

## What this is

First Boot is a first-person PC repair game that runs in the browser. The player runs a small repair shop: read mail, serve people at the counter, open PCs, find faults, fit parts by hand, and send them back. The user asked for something like PC Building Simulator with simpler graphics. It uses three.js 0.188 and plain JavaScript modules, bundled by esbuild into `game.js`. There are no image or sound files: everything is drawn or synthesised in code.

The folder is `Desktop\PC Workshop` (the old name). It is a git repository on `main`, and public at https://github.com/DuckPress/first-boot, so never commit anything private. Every push to `main` also updates the game people play at https://duckpress.github.io/first-boot/, so test and build first.

## What the user wants

- **PC first.** Keyboard and mouse. Phones still have basic controls, but are not a priority.
- **Clues, not instructions.** Hints stay cryptic. Never tell the player step by step what to do.
- **Invented brands only.** Never copy real logos or products. Check new names with a web search first. Kettle OS, Porthole, Knack and The Local were already taken. In use: Tealight (system), Lookabout (browser), Parts & Parcel, Loft Finds, Elbow Grease Academy, The Corner Lamp, Piggybank, Hum, Sieve, FrameMark.
- **Plain language** in replies: short, no jargon, honest about what was not tested.
- **Smallest complete change.** No speculative options or layers. New logic comes with a test.
- They often say "yes" or "all recommended" to a proposal. Do what was proposed, then report.
- **Commit and push only when asked.** End commit messages with the attribution line the session gives.

## Run and test

| Command | What it does |
|---|---|
| `npm run build` | Bundles `src/` into `game.js`. **Do this after every change to `src/`**, because the page loads `game.js` |
| `npm test` | Builds `game.js`, then runs all the tests, one after another. The parts below do not build |
| `node test.js 1/4` to `4/4`, `node test-view.js parts`, `node test-view.js sizes`, `node test-apps.js`, `node test-main.js`, `node test-scene.js` | The same tests in parts. Run all nine at once |
| `npm run pacing` | Plays 24 whole games as each of three imagined players. Run it after changing prices, jobs, levels or visitors |

Serve the folder with `python -m http.server 5190 --bind 127.0.0.1` (one may already be running).

**Protect the user's shop.** They play at `http://127.0.0.1:5190`, and never write to storage on that address. Test at `http://localhost:5190`, which has separate storage. **They sometimes play there too, in the browser pane.** So before loading a test shop, copy `pc-workshop`, `pc-workshop-free` and `pc-workshop-settings` to backup keys. Afterwards quit to the title, copy them back, and check the day and the cash.

Browser testing tips:
- The browser pane must be visible and the tab in front. Hidden tabs pause animation, delay pop-ups and give false speed readings.
- Real mouse capture cannot be tested there. Free build needs `"finished": true` in `pc-workshop-settings`. Drive the game with keyboard events, or load a prepared shop through the hidden `#file` input.
- Delete any `tmp-*` file you make in the folder.
- The pane stops at about 34 frames a second, whatever the game does. To compare speeds, set a 4K window size so that the graphics card is the limit.
- Sounds can be measured without a speaker: run `src/sound.js` with an `OfflineAudioContext`, and start the sound half a second in, after the volume has faded up.
- Click with the real mouse at least once. A test can prove that a click spot exists, but not that people will click there.

## The code

| File | Job |
|---|---|
| `src/rules.js` | All game rules, as pure functions on a plain `state` object. No page or 3D code. Start here |
| `src/jobs.js` | Random PCs, their faults, every kind of job, and the checklist. Part of the rules, so it is still reached as `R.makeJob` and so on |
| `src/contracts.js` | Projects for system integrators, and what popularity is called |
| `src/parts.js`, `style.js`, `tree.js`, `fittings.js`, `goals.js`, `days.js`, `people.js` | Data: parts, themes and lights, upgrades, shop fittings, ranks and the ending, special days, and every word the game says |
| `src/main.js` | Ties it together: saves, clock, buttons (`ACTIONS`), the bench panels, dialogs, the end of the day |
| `src/computer.js`, `apps.js`, `icons.js` | The shop computer: windows, every app and site, icons (`ICONS` in colour, `SIGNS` as thin lines). No emoji |
| `src/client.js`, `framemark.js` | The customers' PCs: start-up, desktops, virus scan, benchmark flight, copying files back, the tuner |
| `src/layout.js` | Where everything sits in a PC, for each size of case, board and power supply |
| `src/cables.js` | Which way each power cable runs, and how neat that is |
| `src/keyboards.js`, `keymat.js` | What keyboards are made of, where the keys are and how they sound; the mat where they are built |
| `src/deskware.js` | Keyboards, mice and headphones in 3D |
| `src/solder.js` | The soldering mat with its capacitors |
| `src/freebuild.js` | The two cards used in free build mode |
| `src/scene.js` | Camera, walking, mouse, the drawing loop, photos |
| `src/room.js` | The workshop, the shop next door, daylight and lamps |
| `src/pcview.js`, `models.js` | Draws one PC with its click spots; the shape of every part |
| `src/hands.js`, `handshape.js`, `visitor.js` | The player's hands; the people |
| `src/saving.js` | Whether compatibility mode is on. Everything that draws less looks at this |
| `src/effects.js`, `surfaces.js`, `textures.js`, `studio.js` | Corner shading, sunbeams and soft shadows; wear and relief; painted textures; part photos |
| `src/sound.js` | Every sound and the music |
| `index.html`, `desktop.css` | The page and its styles. The colours are variables at the top of `index.html`: a dark set for everything over the 3D world, and a light set for the screens inside it (`.os` and `.pcs`). Each site in the shop's browser only changes `--accent`. The old owner's notes keep his handwriting, and the adverts are ugly on purpose |
| `robot.js`, `pacing.js` | A robot that can finish any job; whole-game pacing |

### How it fits together
- `R.targets(pc, mode, held)` lists what can be done now, and `R.act(...)` does it. The 3D view, the keyboard and the robot all use the same two functions.
- The screen is redrawn from `state` by `render()`. App pages are functions that return HTML text, so tests can draw them without a browser.
- A job type with `gear` in `JOBS` only comes to shops that own that piece of gear (`FITTINGS`, kind `gear`), and the first one arrives when it is bought. `openJobs()` is the one place that decides. `keep` marks a part that stays the customer's: it cannot be sold, even while it lies in the stock, and `isElses()` keeps it out of other PCs.
- Sizes: a part without a `size` is ATX. A smaller case has a `room` (top, bottom and front), and `layoutOf(pc)` works out every position from it. Never write a position in a PC straight into the drawing code. `test-view.js sizes` fails when a part sticks out of any case.
- Slim cases have a `shape`: `console` (card under the board) or `sandwich` (card behind it). Both use `slim()` in `layout.js`, a riser cable that comes with the case, and no fans or radiators. In a sandwich, `pc.turned` says which side is in view, and `R.targets()` only lists that side. `wall` is the space a card and a cooler share.
- Processors with `graphics`: the Sketch ones (12 to 14) only show a desktop, and the G ones (26 and up) can play a little. About 1 customer PC in 11 at the top level has no card, so never assume `pc.parts.gpu`.
- Cards with `vram` are for work. `everyday()` keeps them out of ordinary jobs, like water loops.
- `popularity()` comes from the last 30 ratings and can fall. The rank (`rep`) is for ever and leads to the ending. Popularity decides how many visitors come and which projects are offered.
- A project is `state.contract`, one at a time. Its PCs wait in the mail as jobs of type `contract`, their parts arrive with `keep`, and they are never rated one by one: the client writes one review at the end.
- Compatibility mode (`prefs.compat`, `saving.on`) is set before anything is drawn, so switching it reloads the page. It leaves out shadows, surface relief, three lamps and edge smoothing, draws 30 pictures a second at three quarters of the size, and shrinks them further when the device cannot keep up.
- A PC that nobody works on is melted down to a few shapes: `bake(group, true)`, used for the PCs on display and for the bench seen from the room. The number of shapes on screen matters more than their detail.
- `setPc()` and `setRoom()` in `scene.js` do nothing when they are asked for what is already there. At the desk only about six pictures a second are drawn.
- Free build stays shut until the ending has been seen once. `prefs.finished` remembers that, so it survives a new shop.
- Sunbeams are worked out in `effects.js` from the sun's shadow map, in high quality only, and skipped at night and in rain.
- Things for the desk are parts like any other, in the slots of `DESK_SLOTS`, which need no PC. The `desk` and `keys` jobs have no PC at all, so never assume that a job has a case, a processor or a board.
- A keyboard is a `kb` object of choices. `voice(kb)` turns it into numbers, and `sound.key()` plays them, so the ticket, the words and the sound always agree. `state.desk` is the shop's own keyboard, heard whenever something is typed.
- Sockets are E1, V2, K1 and F3 (workstations, which need a `wide` cooler). A processor with `graphics` runs without a card: ask `canDraw(pc)`, never `pc.parts.gpu`.
- `pc.routes` holds the way of each power cable, and `pc.tidy` whether they are tied. A tied PC without routes counts as perfect, so older saves still work. `neatness()` feeds the temperature, the style score and a small extra when a job goes back.
- Achievements are `GOALS` in `goals.js`. The pause menu and the newspaper both draw them with `achievements()` in `apps.js`.
- All money goes through `pay()` in `rules.js`, so the bank app always adds up. Never change `state.cash` directly.
- `upgradeSave()` opens older saves. A new field in `state` needs a default in `newGame()` or `newName()`. Fields that can be `null` must also be listed in `fromFile()`.
- `whyNowhere(pc, id)` says why a part fits in no slot at all. A PC on the bench can lack any part, the power supply too, so the rules must never assume one is there.
- `leave()` in `main.js` is the only way to the title screen for a player. It stays in the shop when that could not be saved.
- Text goes straight into the page. `fromFile()` refuses any shop file containing `<`, `>`, `"` or a backtick, so game text must never contain them.

### Storage keys
`pc-workshop` (the shop), `pc-workshop-free` (free build), `pc-workshop-settings`, `pc-workshop-open` (which window has the shop), and `-damaged` copies of saves that would not open.

## Traps that have already caught me

- **A `//` comment swallowing code** when lines are joined by a script. It broke the game twice. Rebuild and look at the game after scripted edits.
- **`effects.js` patches three.js's own shadow code.** A test fails if an update of three.js drops the patch.
- **Graphics drivers often run both sides of a short `if`.** In shaders, skip work with loops of varying length instead.
- **Shadow map size matters more than sample count.** Going from 4096 to 2048 took full HD from 45 to 61 frames a second.
- **`REACH` in `effects.js` must cover both shops**, or sunlight leaks on to walls.
- **Tests use seeded dice.** Adding a random call shifts every later result, so an unrelated test may fail. Check whether the test or the game is wrong before changing either.
- **Long shell commands with inline code** can be blocked by the safety check. Write a script file and run that.
- **Small cases need testing by shape.** Run `node test-view.js sizes` after touching any part's size, a case or `layout.js`.
- **`makeJob()` may return another type** when nothing suits. A test that needs one type must ask again until it gets it.

## Where things stand

All of this is built and passes its tests: 172 parts in three sizes and four sockets, 30 kinds of job, 25 achievements, water loops, lights and styles, the upgrade tree, counter customers, reputation and an ending, working desktops, free build with photos, shop files, special days and the shop next door.

**Added on 25 December 2026, in this order:**

1. Seven fixes from an audit. The largest: going home early can no longer skip the ending, and giving up a build gives its parts back
2. Gear for harder jobs, in the room planner: soldering station, rescue rig and tuning kit
3. Achievements, with a page in the pause menu
4. Cable management: each power cable is picked up and run through a hole in the case, then tied
5. Sunbeams through the window
6. ATX, mATX and ITX sizes, small power supplies, and the "make it smaller" job (stage 1 below)
7. Sockets K1 and F3, processors with graphics or many cores, keyboards, mice and headphones
8. The keyboard mat, where players build keyboards and hear them
9. A modern look for every screen
10. A day of twelve minutes, and the rescue rig at 40 game minutes
11. Console and sandwich cases, a 40% grid keyboard, processors with basic or good graphics, workstation cards, and the jobs for them (`letters`, `lounge`, `render`)
12. Popularity from reviews, and projects for system integrators
13. Compatibility mode, faster drawing and start-up, and free build locked until the ending

**Pacing, from simulated players:** the ending comes after about 2.3 hours for a quick player, 4.4 for an average one and 7.0 for a new one. With the longer day, a quick player has nothing to do for about half of days 1 to 5. Those hours rest on guessed move times. `reports/Pacing report.md` was written before these additions.

**Never checked:**
- A real person playing from day 1 to the ending. This is the biggest gap, and it grew on 25 December: nobody has played the new jobs, prices or minigames
- Whether the sounds and music are pleasant, the keyboards above all. They were only measured
- Other browsers, slower graphics cards, a real phone
- Opening `index.html` by double-clicking it
- A real download of a photo or a shop file
- In a browser: the heatwave, storm, sale and school days, and the "cores" and "make it smaller" jobs. Their rules are tested
- Names. Quick searches found nothing for most new ones, but these were never searched: Tangerine, Clatter, Murmur, Quickstep, Biscuit, Rook, Harpsichord, Wren, Tortoise, Herald, Switchboard, Cathedral, Speed Bump, Slippers, Blush, Tundra. Nothing has had a real trademark check

## Next goals

Agreed with the user, to be built in stages they can play one by one. Stage 1 (sizes) is done. The research is in `reports/Small PC builds and water loops.md`; Reddit could not be read for it.

**Stage 2, new kinds of parts. This comes next.**
- Expansion cards: wireless, sound and video capture. ITX boards have no slot to spare, which gives large boards a reason to exist. A thick graphics card covers the slot under it
- A second drive: large and cheap, with its own bay and cable
- A small screen inside the case, showing the temperature or a picture
- Start in `SLOTS` (`rules.js`) and `layout.js`, then `models.js`. Each needs a job that asks for it, and moves for the robot

**Stage 3, water loops from separate parts**
- Pump, tank, radiators, blocks, fittings and tube, chosen and joined by the player
- The Tidepool kit stays as the simple way in, and older saves need it
- Only the strict real rules should block a player: the tank feeds the pump, fittings match the tube, and copper never meets aluminium. The order of the other parts hardly matters
- The report has one formula for the heat and a table of faults for repair jobs

**Stage 4, bending hard tube**
- A minigame, and optional, because soft tube just plugs in. Hard tube looks better and pays more
- No random failures, graded results, and one button to repeat a good bend. The report suggests about 30 seconds a tube, and less with practice

**Small things worth doing on the way**
- The mice are plain shapes and could look better
- `test-scene.js` starts the real `scene.js` with a pretend graphics card and counts what it draws. It cannot tell whether the picture looks right
- `test-main.js` starts `main.js` on a stand-in page and plays a first day, then tries free build, shop files, the counter and damaged saves. It also starts a customer's PC, scans it, runs FrameMark and builds a keyboard. Copying files back, the tuner and the soldering of a whole part are only tested in the rules

## Ideas not started

1. Small stories for the eight regulars, told over several visits
2. Comfort settings: larger text, changeable keys, help for colour-blind players on light jobs
3. More detailed people and furniture
4. An itch.io page. The user would have to create the account

Avoid more apps and multiplayer: the first are ahead of the rest of the game, and the second does not suit it.

## Other files

- `reports/`: the code review, the pacing report, the research on small PCs and water loops, and before and after pictures of the lighting.
- `research_notes/`: the notes behind that research, with sources.
- `Desktop\Transit Tycoon` is a different game. Its `reports/` and `research_notes/` folders hold the research on PC building and part design used here. They are untracked there.
- `Desktop\PC Shop Prototype` is an early throwaway.
