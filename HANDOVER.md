# First Boot: handover for a new Claude

Read this first, then the files it points to. Last updated 26 December 2026.

## Where to begin

- **State:** everything described here is built and passes its tests, and all of it is committed on the branch `expansion-cards`. That branch has never been pushed, so it exists only on this PC.
- **Published:** `main` is at `18a032f`: the version from before the expansion cards, plus one fix for a crash that made the ending unreachable. `expansion-cards` holds the same fix in its own commits. When the branch goes to `main` one day, expect small conflicts in `game.js`, `src/main.js`, `src/visitor.js`, `test-main.js` and `test-view.js`. Keep the side of the branch, then build again.
- **Next:** the twelve fixes under "The next job". The user has agreed to them and wants a fresh instance to do them. That is you.
- **Start the session in this folder**, `Desktop\PC Workshop`. Earlier work was done from `Desktop\Transit Tycoon`, which is another game with its own git repository. Check `git status` here, not there.
- Before changing anything: read "What the user wants" and "Traps", and run the tests once.

## The next job: twelve fixes to the 3D models

On 26 December 2026 the user asked for every model to be compared with real hardware. The report is `reports/Game models against real hardware.md`: read "How to read the numbers" and fixes 1 to 12 there first. The sizes are mostly right, and the details are what look wrong. They then agreed to all three suggestions:

1. **Do fixes 1 to 12.** The rest of the list, 13 to 38, is not agreed. Report on the twelve, then ask.
2. **The PC on the main bench stays larger than life**, a little over twice its size in the room. It makes small parts easy to see and click. Only the PCs on the second bench and in the window get smaller, which is fix 12. The tools on the wall keep their scale too.
3. **Commit the work so far first.** That is done.

They have not asked for any of this to be published. Ask before every push.

| # | What to do | Where | Take care |
|---|---|---|---|
| 1 | Open the board's metal plate where the drive goes. The drive covers x 52 to 133 and y 152 to 175, in mm from the top left corner of the board | `drawBoard` in `models.js`: the `block(...)` that spans y 148 to 176, for each design under "The metal" | 13 boards: slatepro, flint, flintm, basalt, basaltm, basaltpro, veil, anvil, anvilmax, perch, perchw, bastion, bastionmax. `checked_on_the_models.md` in the research notes has how much of the drive each one shows |
| 2 | A real case fan: curved blades that are wide at the root, a hub of about 50 mm, closed corners with screw holes 105 mm apart, a frame of 120 mm | `fan()` in `models.js` | The same function draws the fans of towers, radiators and cards. The corner braces at `e * 1.13` poke through the frame: about 1.05 does not. The sweep in the code only comes to 1.8 mm. `test-view.js sizes` |
| 3 | Fans level with the cover of a card, or a little inside it | `fanDown` in `drawCard`, and the fan in `drawHybridCard` | They hang 5 to 13 mm below it on 21 cards |
| 4 | Take the post, the tilted plates and the outside copper pipes off the flagships | `p.shape === 'flagship'` in `drawCard` | Take the post away and do not make it longer: a longer one changes the box that power cables go round |
| 5 | Headphones near 155 x 87 x 190 mm without the stand, oval cups of about 100 x 80, yokes and sliders, and the microphone on the wearer's left | `drawHeadset` in `deskware.js`, and the `headset` slot in `layout.js` | No test looks at the size of desk things, so look at them yourself |
| 6 | Ports by the power button: one USB-C, two USB-A, sound | `drawCase` and `drawSlim` in `models.js` | Keep clear of the vents: two faces at one height flicker |
| 7 | `+` and `Enter` on the number pad are two rows tall | `pad()` in `keyboards.js`, `drawKeyboard` in `deskware.js`, `picture()` in `keymat.js` | Keys have no height yet, only a width. A test expects 104 keys |
| 8 | Screws in their real places. Mini-ITX: (33, 6), (165, 6), (10, 164) and (165, 164) mm from the top left corner. The drive: on its end edge | `board` and `ssd` in `layout.js`. For ITX a place is `[mm / 90 - 0.945, 0.945 - mm / 90]`, and the end of the drive is at x 0.445 | Keep four board screws and one drive screw: saves hold one mark for each. The rear cover in `drawTinyBoard` needs a notch. `test-view.js parts` checks that every screw can be reached |
| 9 | The name of the card on the edge that faces the glass, lit where the card has lights | `drawCard`, `drawWaterCard`, `drawHybridCard`, and a new painter in `textures.js` | Invented names only. A new kind of surface belongs in `scene.warm()` |
| 10 | Three shapes of processor: E1 a plain square of 40 x 40, V2 a rectangle of 37.5 x 45 with ears, K1 a square with eight cut-outs in the lid. The green board is 1.1 mm thick, not 3.6 | `DRAW.cpu` in `models.js` | F3 is right already |
| 11 | Keycaps 18 mm wide with 1 mm between them, sloping sides, and a height for each row | `drawKeyboard` in `deskware.js` | 104 of them: look at the speed |
| 12 | PCs on the second bench and in the window at the scale of the shelves, 0.5 | `scene.js`: `setScalar(0.72)` with `position.y`, and `setScalar(0.78)` with `FLOOR + 5.36` | They have to stand on the wood again. The feet are 2.87 under the middle, before scaling |

Look at every kind before and after with `tools/sheet.html` (see "Run and test"), and in the game at the bench. Pictures of how they look now are in `research_notes/Game models against real hardware/pictures`.

## What this is

First Boot is a first-person PC repair game that runs in the browser. The player runs a small repair shop: read mail, serve people at the counter, open PCs, find faults, fit parts by hand, and send them back. The user asked for something like PC Building Simulator with simpler graphics. It uses three.js 0.188 and plain JavaScript modules, bundled by esbuild into `game.js`. There are no image or sound files: everything is drawn or synthesised in code, except the customers' bodies. Those come from Quaternius's CC0 packs and are packed into `src/bodies.js`.

The folder is `Desktop\PC Workshop` (the old name). It is a git repository, public at https://github.com/DuckPress/first-boot, so never commit anything private. Every push to `main` also updates the game people play at https://duckpress.github.io/first-boot/, so test and build first. Work in progress can go on a branch: `play-test-changes` was one, and is fully merged.

## What the user wants

- **PC first.** Keyboard and mouse. Phones still have basic controls, but are not a priority.
- **Clues, not instructions.** Hints stay cryptic. Never tell the player step by step what to do.
- **Invented brands only.** Never copy real logos or products. Check new names with a web search first. Kettle OS, Porthole, Knack and The Local were already taken. In use: Tealight (system), Lookabout (browser), Parts & Parcel, Loft Finds, Elbow Grease Academy, The Corner Lamp, Piggybank, Hum, Sieve, FrameMark.
- **Plain language** in replies: short, no jargon, honest about what was not tested.
- **Smallest complete change.** No speculative options or layers. New logic comes with a test.
- They often say "yes", "all recommended" or "follow your suggestions" to a proposal. Do what was proposed, then report.
- When they type `/anthropic-skills:deep-research`, they want real research with a report in `reports/` and notes in `research_notes/`, and then the work.
- They notice looks: glow, shapes, and things a new player could miss. The way out of every close view is large and white because they asked for that.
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

Tools for looking and for shaking the game, all run from this folder:

| Command | What it does |
|---|---|
| `node tools/wreck.mjs 1` | 40 seconds of random legal moves on customers' PCs, which then have to be finished. Finds soft locks. The number sets the dice, so run several side by side |
| `node tools/monkey.mjs 1` | 40 seconds of random buttons and keys in the real `main.js`. Finds crashes and stuck screens |
| `node tools/measure.mjs out.md` | The size of every model in millimetres |
| `npx esbuild tools/sheet.js --bundle --format=esm --outfile=tmp-sheet.js` | Builds `tools/sheet.html`, which draws labelled sheets of the models: open it with `?gpu`, `?fans` and so on, or `?ids=tower,gale&from=0,0,1` |

Run both shakers after a change to `rules.js`, `jobs.js`, `loop.js` or `main.js`.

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
| `src/loop.js` | Water loops from separate parts: which tubes may join, whether the ring is closed, heat, metals, and where the tubes run |
| `src/mice.js` | Computer mice, from measured outlines |
| `src/glow.js` | The colour and the halo of every lamp |
| `src/bending.js` | The bending of hard tube, as plain numbers and text |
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
- **Water loops.** The Tidepool kit is a cooler with `loop` and four tubes in `CABLES`. A loop from separate parts is a cooler with `waterblock`, and the slots `rad1`, `rad2`, `pump`, `tank`, `fits` and `tube`. `hasLoop(pc)` covers both. `pc.joins` says where the tube from each stop goes, and `pc.bends` how well it is bent: always read them with `joinsOf(pc)` and `gradeOf()`.
- `canJoin()` never lets a ring close while a part is left out, so any order can be finished. A part that is fitted opens the ring at the tank, and one that is taken out takes its tubes along. Only four rules block a player: the tank feeds the pump, fittings match the tube, copper never meets aluminium, and the case has to be ATX.
- Heat: `rise()` is watts divided by what the radiators carry off per degree. A graphics card on the water counts. Water straight from the card costs the processor 3 degrees.
- Hard tube opens the bending before it is joined. Nothing in it is random, and no bend can fail: it is graded from 10 to 100. Ready-made bends count as 65. From 75 a job with `goals.hard` pays extra, and the style score goes up. `ui.bestBend` lets a good bend be repeated.
- **Flow.** `flowOf(pc)` in `loop.js` is where the pump curve meets the drag of the loop, in litres an hour. `drag`, `head` and `slip` in `parts.js` come from measurements: see `research_notes/Shop growth and water cooling/loop_fluid_model.md`. A slow stream makes the radiators and the blocks worse. `pc.pump` is the speed (low, mid, high). `coolant.air` goes from 1 after filling to 0: `bleed()` carries it off while the PC runs, `rock()` helps, and a night or the air test clears it. Always read it with `airIn(pc)`.
- `cardHeat(pc)` is the temperature of the graphics card. No job asks for it yet.
- A radiator can belong to the cooler, to a hybrid graphics card (`rad` on a `gpu`), or to `rad1` and `rad2`. `radsAt(pc)` lists the places taken, and `at` on the part says where it hangs. `RAD_SLOTS` are the two parts that have to choose.
- Coolers with `still` have no fan. They cool with `resist` in a breeze and `still` in dead air, and have no cable.
- **Lamps.** Never make a lamp brighter to make it glow: the film colours bleach it. `lampLight()` works out the light from the colour that has to be seen, and `markLamp()` puts the size of the halo in the fourth channel. Everything else must leave a 1 there, so glass that only adds light uses `ADD_ONLY`. In normal quality soft cards stand in for the halo.
- **Rooms** are fittings of kind `room`. A bought room is in `fit.owned`, and in `fit.standing` until its wall is down: ask `isOpen()`. Twelve PCs is the most, because the two shelves have no more places. New rooms must stay within `REACH` in `effects.js`, or sunlight leaks in.
- A visitor can come without a PC: R. does, for his first two orders. Never assume `caller.job.pc.parts.case`.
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
- Four PCs fit in a new shop. The shelf and the second bench add one each, and the three rooms two each, which makes twelve.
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
- **Check the name of a new field in `parts.js` against every kind of part.** `block` already meant headphones that keep the world out, and using it for water blocks as well broke desk jobs.
- **Asking for a part that no level has yet can take seconds.** `assemble()` gives up at once when a wish cannot be met. Keep it that way, or the tests take twice as long.
- **Tall coolers sit beside the memory.** On ITX boards there are 56 mm from the middle of the processor to the first stick, and the case wall is close on the other side.
- **Numbers in a research note can be wrong.** Test a claim about the models on the models: two were tested that way, and both happened to be right.
- **`cd` into another folder stays for the next command** in the shell. Come back, or use paths.

## Where things stand

All of this is built and passes its tests: 238 parts in three sizes and four sockets, 40 kinds of job, 26 achievements, water loops with flow, rooms to break through to, lights and styles, the upgrade tree, counter customers, reputation and an ending, working desktops, free build with photos, shop files, special days and the shop next door.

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

**Added after that on 26 December 2026, on the same branch:**

1. Stage 3: a loop from separate parts, joined port to port, with the job `plumb` and three new causes in `loopfix` (air, a dead pump, mixed metals)
2. Stage 4: bending hard tube, in half of the `plumb` jobs
3. A review for soft locks. The worst find: R. crashed the shop when he came with his first order, so nobody could have reached the ending. Two tests played the game at random, and are kept as `tools/wreck.mjs` and `tools/monkey.mjs`: 12,500 customer PCs taken apart and put right again, and 86,000 random buttons. Neither found anything after the fixes. The crash with R. is also fixed in the published game
4. The base of the tank no longer sticks out of the floor of the case

**And then, still on 26 December 2026,** from the user's next list, with the research in `reports/Shop growth and water cooling.md`:

1. Seven new mouse shapes
2. Rooms: the back room, the shop next door and one big floor, each behind a wall that the player knocks down. The water bench stands in the back room. It brings the `plumb` jobs, and tests a loop at once. Shift walks faster
3. A large white button to leave any close view
4. True colours and halos for every lamp
5. Flow in water loops, with bubbles, a pump speed and a filling front
6. Three coolers without a fan and the job `hush`, three hybrid graphics cards, and one more card for a loop
7. Pacing: the ending comes after about 5 hours for an average player, half an hour later than before, because the rooms cost money. Money for customers' parts can no longer be spent on anything over $1,500

**Last on that day:** the comparison of all 238 models with real hardware. It changed no code.

The details of 4 to 7 in the first list were Claude's own choice: the user said to finish everything. As far as we know they have played nothing that was built after `e93325c`. The names Observatory and Firefly are real products, so do not use them.

**Pacing, from simulated players:** the ending comes after about 2.8 hours for a quick player, 5.0 for an average one and 8.2 for a new one. Those hours rest on guessed move times. Nobody runs out of money. `reports/Pacing report.md` is older than most of the game.

**Never checked:**
- Freezes that remain: 0.8 seconds the first time the room planner opens, and about 0.4 seconds on the first click or key press, when the sound starts
- The hammer, the bubbles, the flow and the prices of the rooms, by a real person. The new sounds: nobody has listened to them
- A real person playing from day 1 to the ending. This is the biggest gap. The user has played the early days twice, but as far as we know not the later jobs, prices or minigames
- Smoothness on the user's own screen since the last fixes, and opening a box by holding the mouse button. The second passes an automated test
- Whether the sounds and music are pleasant, the keyboards above all. They were only measured
- Safari, very old graphics cards, a real phone. Firefox 162 was tested on 26 December on this PC's Intel graphics: 15 of 15 steps, 60 pictures a second in normal quality. Mouse capture there was not
- Opening `index.html` by double-clicking it
- A real download of a photo or a shop file
- In a browser: the heatwave, storm, sale and school days, and the "cores" and "make it smaller" jobs. Their rules are tested
- How the test notes sound with each sound card, and how the crackle of a dead one does. They were measured, and the hiss halves with every better card, but nobody has listened to them
- How much the new glow costs on a weak graphics chip. It should cost less than before, because it is drawn at half the size, but nobody has timed it
- How the bending feels to a person, and whether its prices and rewards are right. One bend was made with a real mouse
- Names. Menhir, Cairn and Wreath were searched quickly as coolers, and nothing came up. Limpet, Otter, Manatee, Weir, Demijohn and Pickle Jar were searched quickly, and nothing in water cooling came up. Barnacle, Grip, Collar, Noodle and Icicle were not searched. Neither were the names of the rooms and the water bench, which are plain words. Quick searches found nothing for most earlier ones, but these were never searched: Tangerine, Clatter, Murmur, Quickstep, Biscuit, Rook, Harpsichord, Wren, Tortoise, Herald, Switchboard, Cathedral, Speed Bump, Slippers, Blush, Tundra. Nothing has had a real trademark check

**From the user's play test, 26 December 2026.** Agreed in four stages. All four are built. Claude played days 1 and 2 with a real mouse in the browser pane, before the last two were built:

1. Fixes: lag, case vents, cables through parts, separate scrolling in the shop, the hidden sticky note, and a question before the day ends
2. Boxes with tape to cut, an install list with pictures and colours, and owner tags on parts and waiting PCs
3. Better customers: twelve bodies, liked by the user on trial. To add another, put all the .glb files in a folder, add a line to `BODIES` in `tools/bodies.mjs`, run it, and give any new role a colour in `person.js`. The files are not in the repository: the user allowed 12 CC0 ones from Quaternius's page on poly.pizza, because Google Drive refused the packs. Five of the women there are marked CC-BY, and were left out. Who gets which body is drawn from the name, and does not follow whether the name is a man's or a woman's
4. A still 3D street behind the window and the door, following the time of day, with customers walking up from it. Passing people and cars may come later, if the user wants them

## Next goals

Agreed with the user, to be built in stages they can play one by one. Stage 1 (sizes) is done. The research is in `reports/Small PC builds and water loops.md`; Reddit could not be read for it.

**Stage 2, new kinds of parts,** is built: see above. The rule agreed with the user is that parts for work need a real trade-off, and that for cases, fans, lights and cables looks are reason enough.

For another kind of part, start in `SLOTS` (`rules.js`) and `layout.js`, then `models.js`. Each needs a job that asks for it, and moves for the robot

**Stage 3, water loops from separate parts,** and **stage 4, bending hard tube,** are built. Left out on purpose: an air test before filling, blocks sold apart from their graphics card, loops in cases smaller than ATX, and a cut-and-smooth step in the bending.

**Small things worth doing on the way**
- Fixes 13 to 38 in `reports/Game models against real hardware.md`, if the user wants them. Not agreed yet
- With an ITX board in an ATX case, the tubes of the Tidepool kit miss its block: `PORTS` in `models.js` is written for larger boards. Loops from separate parts do follow the board
- `test-scene.js` starts the real `scene.js` with a pretend graphics card and counts what it draws. It cannot tell whether the picture looks right
- `test-main.js` starts `main.js` on a stand-in page and plays a first day, then tries free build, shop files, the counter and damaged saves. It also starts a customer's PC, scans it, runs FrameMark and builds a keyboard. Copying files back, the tuner and the soldering of a whole part are only tested in the rules

## Ideas not started

1. Small stories for the eight regulars, told over several visits
2. Comfort settings: larger text, changeable keys, help for colour-blind players on light jobs
3. More detailed people and furniture
4. An itch.io page. The user would have to create the account

Avoid more apps and multiplayer: the first are ahead of the rest of the game, and the second does not suit it.

## Other files

- `reports/`: the code review, the pacing report, before and after pictures of the lighting, and three pieces of research: small PCs and water loops; growing shops, glow and cooling; and the models against real hardware.
- `research_notes/`: the notes behind that research, with sources.
- `Desktop\Transit Tycoon` is a different game. Its `reports/` and `research_notes/` folders hold the research on PC building and part design used here. They are untracked there.
- `Desktop\PC Shop Prototype` is an early throwaway.
