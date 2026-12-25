# First Boot: handover for a new Claude

Read this first, then the files it points to. Last updated 25 December 2026.

## What this is

First Boot is a first-person PC repair game that runs in the browser. The player runs a small repair shop: read mail, serve people at the counter, open PCs, find faults, fit parts by hand, and send them back. The user asked for something like PC Building Simulator with simpler graphics. It uses three.js 0.188 and plain JavaScript modules, bundled by esbuild into `game.js`. There are no image or sound files: everything is drawn or synthesised in code.

The folder is `Desktop\PC Workshop` (the old name). It is a local git repository on `main`, with no remote.

## What the user wants

- **PC first.** Keyboard and mouse. Phones still have basic controls, but are not a priority.
- **Clues, not instructions.** Hints stay cryptic. Never tell the player step by step what to do.
- **Invented brands only.** Never copy real logos or products. Check new names with a web search first. Kettle OS, Porthole, Knack and The Local were already taken. In use: Tealight (system), Lookabout (browser), Parts & Parcel, Loft Finds, Elbow Grease Academy, The Corner Lamp, Piggybank, Hum, Sieve, FrameMark.
- **Plain language** in replies: short, no jargon, honest about what was not tested.
- **Smallest complete change.** No speculative options or layers. New logic comes with a test.
- They often say "yes" or "all recommended" to a proposal. Do what was proposed, then report.
- **Commit only when asked**, and never push. End commit messages with the attribution line the session gives.

## Run and test

| Command | What it does |
|---|---|
| `npm run build` | Bundles `src/` into `game.js`. **Do this after every change to `src/`**, because the page loads `game.js` |
| `npm test` | All the tests, one after another, about 25 seconds |
| `node test.js 1/4` to `4/4`, `node test-view.js`, `node test-apps.js` | The same tests in parts. Run all six at once: about 5 seconds |
| `npm run pacing` | Plays 24 whole games as each of three imagined players. Run it after changing prices, jobs, levels or visitors |

Serve the folder with `python -m http.server 5190 --bind 127.0.0.1` (one may already be running).

**Protect the user's shop.** They play at `http://127.0.0.1:5190`. Test at `http://localhost:5190`, which has separate storage. Never write to storage on the first address.

Browser testing tips:
- The browser pane must be visible and the tab in front. Hidden tabs pause animation, delay pop-ups and give false speed readings.
- Real mouse capture cannot be tested there. Drive the game with keyboard events, or load a prepared shop through the hidden `#file` input.
- Delete any `tmp-*` file you make in the folder.

## The code

| File | Job |
|---|---|
| `src/rules.js` | All game rules, as pure functions on a plain `state` object. No page or 3D code. Start here |
| `src/parts.js`, `style.js`, `tree.js`, `fittings.js`, `goals.js`, `days.js`, `people.js` | Data: parts, themes and lights, upgrades, shop fittings, ranks and the ending, special days, and every word the game says |
| `src/main.js` | Ties it together: saves, clock, buttons (`ACTIONS`), the bench panels, dialogs, the end of the day |
| `src/computer.js`, `apps.js`, `icons.js` | The shop computer: windows, every app and site, icons |
| `src/client.js`, `framemark.js` | The customers' PCs: start-up, desktops, virus scan, benchmark flight |
| `src/freebuild.js` | The two cards used in free build mode |
| `src/scene.js` | Camera, walking, mouse, the drawing loop, photos |
| `src/room.js` | The workshop, the shop next door, daylight and lamps |
| `src/pcview.js`, `models.js` | Draws one PC with its click spots; the shape of every part |
| `src/hands.js`, `handshape.js`, `visitor.js` | The player's hands; the people |
| `src/effects.js`, `surfaces.js`, `textures.js`, `studio.js` | Corner shading and soft shadows; wear and relief; painted textures; part photos |
| `src/sound.js` | Every sound and the music |
| `index.html`, `desktop.css` | The page and its styles |
| `robot.js`, `pacing.js` | A robot that can finish any job; whole-game pacing |

### How it fits together
- `R.targets(pc, mode, held)` lists what can be done now, and `R.act(...)` does it. The 3D view, the keyboard and the robot all use the same two functions.
- The screen is redrawn from `state` by `render()`. App pages are functions that return HTML text, so tests can draw them without a browser.
- All money goes through `pay()` in `rules.js`, so the bank app always adds up. Never change `state.cash` directly.
- `upgradeSave()` opens older saves. A new field in `state` needs a default in `newGame()` or `newName()`. Fields that can be `null` must also be listed in `fromFile()`.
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

## Where things stand

Everything described here is built and all tests pass: 91 parts, 20 kinds of job, water loops, lights and styles, the upgrade tree, counter customers, reputation and an ending, working desktops, free build with photos, shop files, special days and the shop next door.

**Pacing, from simulated players:** the ending comes after about 2.4 hours for a quick player, 4.3 for an average one and 7.5 for a new one. Those hours rest on guessed move times. See `reports/Pacing report.md`.

**Never checked:**
- A real person playing from day 1 to the ending. This is the biggest gap
- Other browsers, slower graphics cards, a real phone
- Opening `index.html` by double-clicking it
- A real download of a photo or a shop file
- Whether the sounds and music are pleasant. They were only measured
- In a browser: the heatwave, storm, sale and school days. Their rules are tested. The power cut was played, and market day was only seen as a label
- Trademark checks. Only quick web searches were done

## Ideas not started

1. Small stories for the eight regulars, told over several visits
2. Comfort settings: larger text, changeable keys, help for colour-blind players on light jobs
3. Overclocking
4. More detailed people and furniture
5. An itch.io page. The user would have to create the account

`reports/First Boot code review.md` still has findings 11 and 14 to 18 open. All are small tidying jobs.

Avoid adding more parts, more apps or multiplayer: the first two are ahead of the rest of the game, and the third does not suit it.

## Other files

- `reports/`: the code review, the pacing report, and before and after pictures of the lighting.
- `Desktop\Transit Tycoon` is a different game. Its `reports/` and `research_notes/` folders hold the research on PC building and part design used here. They are untracked there.
- `Desktop\PC Shop Prototype` is an early throwaway.
