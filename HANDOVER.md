# First Boot: handover for a new Claude

Read this first, then the files it points to. Last updated 26 December 2026.

## Where to begin

- **State:** everything described here is built and passes its tests. The published version is `e93325c`, from 26 December 2026. All of stage 2 came after it, on the branch `expansion-cards`: expansion cards, big drives, small screens and new models. It is committed there for the user to play first, and is not published.
- **Next:** the user's notes on that branch. After that comes stage 3 under "Next goals", when they ask for it.
- **Start the session in this folder**, `Desktop\PC Workshop`. Earlier work was done from `Desktop\Transit Tycoon`, which is another game with its own git repository. Check `git status` here, not there.
- Before changing anything: read "What the user wants" and "Traps", and run the tests once.

## What this is

First Boot is a first-person PC repair game that runs in the browser. The player runs a small repair shop: read mail, serve people at the counter, open PCs, find faults, fit parts by hand, and send them back. The user asked for something like PC Building Simulator with simpler graphics. It uses three.js 0.188 and plain JavaScript modules, bundled by esbuild into `game.js`. There are no image or sound files: everything is drawn or synthesised in code, except the customers' bodies. Those come from Quaternius's CC0 packs and are packed into `src/bodies.js`.

The folder is `Desktop\PC Workshop` (the old name). It is a git repository, public at https://github.com/DuckPress/first-boot, so never commit anything private. Every push to `main` also updates the game people play at https://duckpress.github.io/first-boot/, so test and build first. Work in progress can go on a branch: `play-test-changes` was one, and is fully merged.

## What the user wants

- **PC first.** Keyboard and mouse. Phones still have basic controls, but are not a priority.
- **Clues, not instructions.** Hints stay cryptic. Never tell the player step by step what to do.
- **Invented brands only.** Never copy real logos or products. Check new names with a web search first. Kettle OS, Porthole, Knack and The Local were already taken. In use: Tealight (system), Lookabout (browser), Parts & Parcel, Loft Finds, Elbow Grease Academy, The Corner Lamp, Piggybank, Hum, Sieve, FrameMark.
- **Plain language** in replies: short, no jargon, honest about what was not tested.
- **Smallest complete change.** No speculative options or layers. New logic comes with a test.
- They often say "yes" or "all recommended" to a proposal. Do what was proposed, then report.
- **Commit and push only when asked.** They are separate questions: "commit it" does not mean "publish it". End commit messages with the attribution line the session gives.
- They play for real and report in short lists, often with screenshots. Find the cause of each note in the code before proposing anything, and say what you could not check.
- Ask before downloading anything, and name the file, the source and the size.

## Run and test

| Command | What it does |
|---|---|
| `npm run build` | Bundles `src/` into `game.js`. **Do this after every change to `src/`**, because the page loads `game.js` |
| `npm test` | Builds `game.js`, then runs all the tests, one after another. The parts below do not build |
| `node test.js 1/12` to `12/12`, `node test-view.js parts`, `node test-view.js sizes`, `node test-apps.js`, `node test-main.js`, `node test-scene.js` | The same tests in parts, any number of shares. Run them side by side, as below |
| `npm run pacing` | Plays 24 whole games as each of three imagined players. Run it after changing prices, jobs, levels or visitors |

All the tests side by side, in about a minute, from Git Bash. It ends with `all passed`, or with the error of whatever failed:

```
{ seq 26 | sed 's|.*|test.js &/26|'; printf '%s\n' 'test-view.js parts' 'test-view.js sizes' test-apps.js test-main.js test-scene.js; } | xargs -P 11 -L 1 node && echo all passed
```

Serve the folder with `python -m http.server 5190 --bind 127.0.0.1` (one may already be running).

**Protect the user's shop.** They play at `http://127.0.0.1:5190`, and sometimes at `http://localhost:5190`. Never write to storage on either. Serve the folder a second time on another port, such as 5197, and test there: every address has its own storage. A page saves its shop as you leave it, so put a test shop in place from a page that is not the game, then open the game.

Browser testing tips:
- The browser pane must be visible and the tab in front. Hidden tabs pause animation, delay pop-ups and give false speed readings.
- Real mouse capture cannot be tested there. Free build needs `"finished": true` in `pc-workshop-settings`. Drive the game with keyboard events, or load a prepared shop through the hidden `#file` input.
- Delete any `tmp-*` file you make in the folder.
- The pane stops at about 34 frames a second, whatever the game does. To compare speeds, set a 4K window size so that the graphics card is the limit.
- Sounds can be measured without a speaker: run `src/sound.js` with an `OfflineAudioContext`, and start the sound half a second in, after the volume has faded up.
- For Firefox there is Mozilla's own tool, `firefox` in the user's Claude settings (`@mozilla/firefox-mcp`, installed on 26 December at their request). Its tools should be there in any session started since. It opens a separate window with an empty profile. It clicks on buttons and presses keys, but cannot hold a mouse button or aim at a spot in the 3D view. On this PC Firefox runs on the weak Intel chip, which makes it a good test of a slow one. Its calls give up after five seconds, which the start of the game can take, so ask again.
- The user's own Chrome and Firefox can only be looked at through computer use, not clicked. Do not work round that.
- This PC has two graphics chips, a Quadro T1000 and Intel UHD 630, and a 1366 x 768 screen. An idle Quadro needs about 0.2 seconds to reach full speed, so never trust the first few pictures.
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
| `src/detour.js` | Leads a power cable round the parts in its way |
| `src/keyboards.js`, `keymat.js` | What keyboards are made of, where the keys are and how they sound; the mat where they are built |
| `src/deskware.js` | Keyboards, mice and headphones in 3D |
| `src/solder.js` | The soldering mat with its capacitors |
| `src/freebuild.js` | The two cards used in free build mode |
| `src/scene.js` | Camera, walking, mouse, the drawing loop, photos |
| `src/room.js` | The workshop, the shop next door, daylight and lamps |
| `src/street.js` | The street behind the window and the door, and the sky |
| `src/pcview.js`, `models.js` | Draws one PC with its click spots; the shape of every part |
| `src/hands.js`, `handshape.js` | The player's hands |
| `src/visitor.js`, `person.js`, `bodies.js` | Customers coming and going; one customer, with colours, face, walk and arms; their shapes, made by `tools/bodies.mjs` and never edited by hand |
| `src/saving.js` | Whether compatibility mode is on, and how large to draw on a slow device. Everything that draws less looks at this |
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
- Expansion cards sit in `card1` and `card2`. `SPARE` in `parts.js` says how far each spare slot is below the graphics card, and a card thicker than that covers it. ATX boards have two, mATX one, ITX none.
- `linkOf(pc, kind)` says how wireless, sound or capture is doing (`ok`, `none`, `off`, `lost`, `dead`, `bare`), and at what rate. The checklist, the customer's desktop and the robot all ask it. A big drive (`hdd`) is not a card, but goes through the same function as the kind `space`. `EXTRA_SLOTS` lists all three places. None of these faults stops a PC from starting, so `boot()` knows nothing of them. Every board has plain sound, and some have `wifi` built in.
- `likely()` keeps a type of job away until three others have come in, looking at both sides of the moment it is due. `state.recent` remembers the last three. A type marked `often` in `JOBS` counts twice. `nextJob()` draws again when `makeJob()` turned to another type. Special days, school PCs and the one free job a day do not follow it.
- Big drives need a bay, so ITX cases take none, and the tank of a water loop stands in the same place. Small screens hang on the back wall, and slim cases have no room for one. `pc.face` is what a screen shows: always read it with `faceOf(pc)`.
- `mbs` is how fast a main drive reads. A slower one counts as a weaker part.
- `studio.js` turns cases to the front for their picture, because the front is what tells them apart.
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
- Parts arrive in boxes: `state.boxes`, each with its `parts` and the `shop` or client it came from. `openBox()` is the only way they get into `state.items`. `state.orders` is a list of orders, each a list of parts.
- Nothing may be seen for the first time in the middle of play. `scene.warm()` shows samples of every surface to the graphics card while the title is up, and `scene.prepare(pc)` builds the parts of a PC below the floor, one for each picture, overnight or at the desk. A new kind of surface belongs in `warm()`.
- `keepShapes()` in `pcview.js` keeps the small shapes of the PC on the bench, so that a turned screw does not send a hundred of them to the graphics card again.
- `createPace()` draws high quality a little smaller, down to 70%, but only when the graphics card itself is too slow. Firefox cannot tell the game how busy the card is, so there it never draws smaller. Instead `hopeless()` times the card on the title screen, and a card that could not reach 28 pictures a second loses high quality, once. Never make that switch during play: every surface is prepared again, which froze Firefox for almost 6 seconds.
- `boot(pc)` says what a player sees when they press power, in the order a real PC would fail. Two faults that one repair can swap must not share their words: taking the cooler off for paste also unplugs it, and with one text for both, the paste seemed to do nothing.
- The side panel comes on and off with the power on. Anything else done to a PC switches it off.
- Four PCs fit in a new shop. The shelf, the second bench and the annex add 1, 1 and 2, which makes eight, and there is room for no more.
- Jobs come by mail all day. `state.later` holds them with their times, thought up in the morning, and `bringMail()` delivers them.
- The street is eight shapes with light and shade painted into their corners once. No lamp in the shop shines on it: `relight()` hands it the colour of the day through `street.set()`. It has its own haze, because fog in three.js would change the shader of everything indoors too.
- A customer's walk starts out on the pavement. The bell and the message come from `onEnter`, when they reach the door.
- Boxes stand by the window, the one stretch of floor in full view from the door. In the way of the door or behind the workbench, nobody saw them.
- `ownerOf(item)` says whose a part is. `keep` has to go back to its owner. `from` came out of a customer's PC: it cannot be sold or used elsewhere until that PC has gone home, and then it is yours.
- `cablePath()` takes the way a cable would like to go and sends it through `detour()`. `test-view.js sizes` fails when more than 1 in 200 runs through a part.
- `photo()` in `main.js` gives a page an empty frame first, and `develop()` fills one for every picture drawn. Never take many part photos at once.

### Storage keys
`pc-workshop` (the shop), `pc-workshop-free` (free build), `pc-workshop-settings`, `pc-workshop-open` (which window has the shop), and `-damaged` copies of saves that would not open.

## Traps that have already caught me

- **A `//` comment swallowing code** when lines are joined by a script. It broke the game twice. Rebuild and look at the game after scripted edits.
- **Never dispose of a material when a PC is drawn again.** When the last material that uses a shader goes, three.js throws the shader away, and the next click waits about a quarter of a second for a new one. This was the lag at every action.
- **Two faces at the same height flicker.** The vents were level with the lid.
- **The browser pane sometimes pauses for exactly one second.** That is not the game. Time the work on the page's own thread instead.
- **`effects.js` patches three.js's own shadow code.** A test fails if an update of three.js drops the patch.
- **Graphics drivers often run both sides of a short `if`.** In shaders, skip work with loops of varying length instead.
- **Shadow map size matters more than sample count.** Going from 4096 to 2048 took full HD from 45 to 61 frames a second.
- **`REACH` in `effects.js` must cover both shops**, or sunlight leaks on to walls.
- **Tests use seeded dice.** Adding a random call shifts every later result, so an unrelated test may fail. Check whether the test or the game is wrong before changing either.
- **Long shell commands with inline code** can be blocked by the safety check. Write a script file and run that.
- **Small cases need testing by shape.** Run `node test-view.js sizes` after touching any part's size, a case or `layout.js`.
- **`makeJob()` may return another type** when nothing suits. A test that needs one type must ask again until it gets it.

## Where things stand

All of this is built and passes its tests: 211 parts in three sizes and four sockets, 38 kinds of job, 25 achievements, water loops, lights and styles, the upgrade tree, counter customers, reputation and an ending, working desktops, free build with photos, shop files, special days and the shop next door.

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

**Added on 26 December 2026,** after two play tests by the user:

1. The four stages listed further down
2. From the second play test: sharper store pictures and normal quality, power that stays on while the side panel is fitted, far less stutter, and jobs that come by mail all day
3. Four PCs at once in a new shop, instead of three
4. Firefox: slow graphics chips get normal quality, decided on the title screen
5. An unplugged cooler no longer reads like missing thermal paste

**Added on 26 December 2026, on the branch `expansion-cards`,** because the user finds the jobs samey:

1. Eight expansion cards: Pigeon (wireless), Nightjar (sound) and Jam Jar (video capture)
2. Five jobs: `nocable`, `complaint`, `hifi`, `stream` and `broadcast`. In `complaint` the PC starts normally, and the fault is found on its desktop, under Devices
3. No type of job comes back at once
4. Big drives (Cellar), slow and fast main drives (Stroll and Whippet), and the jobs `archive` and `sluggish`. A big drive can also be what is wrong in a `complaint`
5. Small screens (Postcard and Billboard) that show the temperature, a cat, a fire or the sea, and the job `gauge`
6. Six cases with four new fronts, three fans, two light strips, two cable sets and four power supplies
7. `complaint` comes twice as often as other jobs. The new jobs are about 13% of all work
8. Pacing hardly changed: the ending comes after about 4.5 hours for an average player

The details of 4 to 7 were Claude's own choice: the user said to finish everything, and has not played them yet. The names Observatory and Firefly are real products, so do not use them.

**Pacing, from simulated players:** the ending comes after about 2.6 hours for a quick player, 4.6 for an average one and 7.3 for a new one. An average player does 4.9 jobs a day in the first five days, and has nothing to do for 16% of them. Those hours rest on guessed move times. `reports/Pacing report.md` was written before these additions.

**Never checked:**
- Freezes that remain: 0.8 seconds the first time the room planner opens, and about 0.4 seconds on the first click or key press, when the sound starts
- A real person playing from day 1 to the ending. This is the biggest gap. The user has played the early days twice, but as far as we know not the later jobs, prices or minigames
- Smoothness on the user's own screen since the last fixes, and opening a box by holding the mouse button. The second passes an automated test
- Whether the sounds and music are pleasant, the keyboards above all. They were only measured
- Safari, very old graphics cards, a real phone. Firefox 162 was tested on 26 December on this PC's Intel graphics: 15 of 15 steps, 60 pictures a second in normal quality. Mouse capture there was not
- Opening `index.html` by double-clicking it
- A real download of a photo or a shop file
- In a browser: the heatwave, storm, sale and school days, and the "cores" and "make it smaller" jobs. Their rules are tested
- How the test notes sound with each sound card, and how the crackle of a dead one does. They were measured, and the hiss halves with every better card, but nobody has listened to them
- Names. Quick searches found nothing for most new ones, but these were never searched: Tangerine, Clatter, Murmur, Quickstep, Biscuit, Rook, Harpsichord, Wren, Tortoise, Herald, Switchboard, Cathedral, Speed Bump, Slippers, Blush, Tundra. Nothing has had a real trademark check

**From the user's play test, 26 December 2026.** Agreed in four stages. All four are built. Claude played days 1 and 2 with a real mouse in the browser pane, before the last two were built:

1. Fixes: lag, case vents, cables through parts, separate scrolling in the shop, the hidden sticky note, and a question before the day ends
2. Boxes with tape to cut, an install list with pictures and colours, and owner tags on parts and waiting PCs
3. Better customers: twelve bodies, liked by the user on trial. To add another, put all the .glb files in a folder, add a line to `BODIES` in `tools/bodies.mjs`, run it, and give any new role a colour in `person.js`. The files are not in the repository: the user allowed 12 CC0 ones from Quaternius's page on poly.pizza, because Google Drive refused the packs. Five of the women there are marked CC-BY, and were left out. Who gets which body is drawn from the name, and does not follow whether the name is a man's or a woman's
4. A still 3D street behind the window and the door, following the time of day, with customers walking up from it. Passing people and cars may come later, if the user wants them

## Next goals

Agreed with the user, to be built in stages they can play one by one. Stage 1 (sizes) is done. The research is in `reports/Small PC builds and water loops.md`; Reddit could not be read for it.

**Stage 2, new kinds of parts,** is built: see above. The rule agreed with the user is that parts for work need a real trade-off, and that for cases, fans, lights and cables looks are reason enough.

For another kind of part, start in `SLOTS` (`rules.js`) and `layout.js`, then `models.js`. Each needs a job that asks for it, and moves for the robot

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
