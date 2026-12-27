# First Boot: handover for a new Claude

Read this first, then the files it points to. Last updated 28 December 2026.

## In short

- **The game is built and tested, and no job is half finished.** Everything the user asked for is in it, except the points further down that say **Open**
- **The user is playing it now** and sends notes in between, often while you are still at work on the last ones. Every note so far is dealt with: see "What the user has reported"
- **The next step is theirs:** they play the newest `First Boot.exe`, you put right what they find, and then the game is published. See "What is next"
- **The last things built,** and not yet judged by the user: the new hands, changing the mode while a PC starts, and the job with the melted plug

## Where to begin

1. **Work in this folder**, `Desktop\PC Workshop`, on the branch `specialty-parts`. Run `git status` and `git log --oneline origin/specialty-parts..HEAD` first: they are always more up to date than this file.
2. Read "What the user wants", "Run and test" and "Traps". Then read "What is next". The rest is for looking things up.
3. Run all the tests once before you change anything. Side by side they take about five minutes.

**Where the game can be played:**

| Where | Version |
|---|---|
| `dist/First Boot for Windows.zip`, or `First Boot.exe` in the folder beside it | Built on 28 December 2026, with everything in this file. Not in git, 158 MB, and not signed, so Windows may warn. **This is the one the user plays,** so build it again after every change they should see: "To build the exe" has the steps |
| This folder, served on a port | The newest: see "Run and test" |
| https://duckpress.github.io/first-boot/ | The old one from 26 December 2026 |

**What is published:** only `503e4ec`, from 26 December 2026. Everybody else plays that version, and it has none of what follows.

**What is built and not published.** Each branch holds the ones before it, so `specialty-parts` has everything:

| Branch | Commit | What it added |
|---|---|---|
| `regulars-letters` | `cb065a9` | All customers' mails rewritten, each in a voice of its own |
| `bench-stage` | `9b0d486` | Ports and wires on the back, a real screen, the screw tray, the dock |
| `shop-front` | `fe30d6d`, `8bc1614` | Tall windows, a shelf to fill, the pavement, the player's own sign; armchair, cat, telephone, coat stand and sweets from Blender |
| `desktop-exe` | `02f94ac` | The Windows program |
| `blender-furniture` | `eeed8ec`, `0d8dc8e` | Furniture from Blender; the interface put right (14 points) |
| `blender-cases` | `23fdbac` | All cases and all parts from Blender, and seven mini PC kits |
| `specialty-parts` | `a5850d4`, `53519d6`, `887207d`, `0f4587e` | 135 speciality items and 14 rules |
| `specialty-parts` | `01c1a00` | The guides: eight PDF files with 87 pages, a search, and a picture on every page. The notebook and the sticky notes are gone |
| `specialty-parts` | `67a6559` | The speedups, and this handover |
| `specialty-parts` | `d99793d` | No more late pictures in the room, and PCs on the shelves turned to show their fronts |
| `specialty-parts` | `a76ba94` | A shutter in front of the start screen while the game loads, and parts of mini PCs that stay their owner's |
| `specialty-parts` | `137b8b7` | Memory and cards are pressed in by hand, a guide for the first time, and new hands that hold their tools |
| `specialty-parts` | `137b8b7` | A review of the whole code, with its fixes: see "The review of 27 December 2026" |
| `specialty-parts` | `246d109` | The stories, the songs, and the first notes from playing: guide card, dust, adverts, Sieve |
| `specialty-parts` | `39cb24e` | The hands made anew, stories marked in the mail, before and after pictures, room for five PCs |
| `specialty-parts` | `aeb8798` | The job with the melted plug |

All the tests passed on all of it. The branch `specialty-parts` was pushed to GitHub as a backup, at the user's request, on 27 December 2026 and again on 28 December 2026, with everything in this table. `main` was left alone on purpose, because a push there publishes the game. The older branches in the table exist on this PC only, and `specialty-parts` holds all of them.

There is also a second checkout in `.claude/worktrees/look-trial`, with changes to the light and the room that were never committed. It looks like an old trial, and nobody has asked about it. Leave it alone unless the user says otherwise.

**In numbers:** 418 parts, 72 kinds of job that customers bring, 26 achievements, 94 pages of guides, about 5 hours for an average game. `game.js` is 11 MB, against 2.7 MB in the published version, nearly all of it models from Blender. Whoever plays in a browser waits for that once.

## What is next

**The aim: the user plays the newest version, you put right what they find, and it gets published.** In this order, and ask before each step.

1. **The user plays.** They have been through the first days: mail, the guide, cleaning, the virus scan, the hands. As far as we know they have not met the later jobs, the stories, the rooms or the 135 items. What they were asked to look at, and have not answered yet:
   - The hands: right at last, at rest and with a tool? They have said twice that they were not
   - Changing the mode while a PC starts: is that what they had in mind?
   - The guide card: out of the way now? Dragging and resizing?
   - Dust: is the second blast for what sticks fun, or a chore? When a loose plug is blown out, is it clear what happened?
   - Adverts that come back after 8 seconds: funny or annoying?
   - Mail that comes at once when there is nothing to do, and five PCs in the shop: is it clear which one is due first?
   - Before and after pictures: nice every time?
   - The melted plug, from level 4: can it be worked out without the guides? Do they think of "Look closer"? Does the second push feel like one, or like a click that did not work?
   - The two songs they were sent
   - From before: pressing memory in, plugging in without the dock, a graphics card that leaves the screen black, a desk job, the file box with a red light, "It cannot be done", and whether the guides say too much
2. **Publish**, once they have played and say so. "To publish" lists the steps. Two things to tell them again before it: a first visit loads 11 MB and not 2.7, and the `.blend` files hold the path of a folder with their Windows user name. They know about the second, and pushed the branch all the same.
3. **More improvements,** from a list of ten that Claude suggested on 28 December 2026. The user said to go with Claude's own order, and four are done. The others, none started, none urgent:
   - Names for the made-up songs, and a way to skip one or keep it
   - The two short freezes: 0.8 seconds when the room planner first opens, 0.4 on the first click
   - A brush and a cloth for dust that sticks
   - Customers who mention the hair, the loose plug or the file that was deleted by mistake
   - Blender rounds 2 and 3, in "Things from Blender"
   - Handheld game PCs to repair. The largest. Ask in rounds of questions first
4. **Small things nobody has decided:** see the end of "The review of 27 December 2026".
5. **A "Fast" setting** for weak graphics chips, or painting the light of the room in beforehand. Only if normal quality is not good enough for somebody. Neither is agreed.

The PCs on the shelves were turned by 20 degrees (`TURNED` in `scene.js`), as the user wanted.

## The lists

Every list made with the user from 26 to 28 December 2026, and how far each one is. "Agreed" means that the user said yes.

### What makes the game look made by a machine

| | Point | Status |
|---|---|---|
| 1 | The customers' voices: regulars first, then everybody | Done |
| 2 | Title, menus and top bar | Done. The paper notebook that was part of it has since been removed |
| 3 | A shop somebody has lived in: a calendar, a mug ring, a faded photo, a patch of old paint | Dropped by the user on 27 December 2026. R.'s mug, radio, telephone and coat stay |
| 4 | Stories for the eight regulars, three linked visits each and a last mail | Done, on 27 December 2026. Not played |
| 5 | Sound: one recorded track, and a few real screw and click sounds | Done another way. The user chose calm songs made up at random, so nothing is recorded or downloaded. Screws and clicks are still made in code |

They were also told what only they can add: five or ten true things, such as a PC they mended or something a relative said about computers.

### The songs

A fourth station on the radio, "Quiet songs". `newSong()` in `src/songs.js` writes a new song each time, and `sing()` in `sound.js` plays it a bar at a time: a key, a slow pace, four or three beats, one of four instruments for the tune, a tune that comes back (AABA and the like), and an end with a few seconds of quiet. Most last between a minute and a half and three minutes. A new player hears this station first. Whoever has opened the game before keeps the station they had, because the settings were saved with it.

Four songs were played into files and measured: no clicks, an end every time, and about as loud as the other stations. The user was sent two of them and has not said yet what they think. What makes them calmer or livelier: the pace (`beat`), `RHYTHMS` and `HANDS`, and the 0.35 of echo in `start()`.

### The stories of the regulars

Built on 27 December 2026. The user gave one true thing: they learned repair by opening an old office PC their dad had bought for the house, and from videos. It became the story of Coach Bruno and his daughter. They did not answer the other questions, so the rest is what Claude recommended, and may change.

- `src/tales.js` holds every word: three visits for each, and a last mail that is `good`, or `cool` when a visit got three stars or fewer. `tellTale()` in `rules.js` puts at most one a day in place of an ordinary mail, with at least three days between the parts of one story. Two bad visits still lose a customer, and the story with them
- `state.tales` says how far each story is. `job.tale` is the part a job tells, and `job.told` how many files of the story show on that desktop
- They only use kinds of job that were there. Marisol needs the rescue rig, so her story starts once the shop has one
- Ordinary letters come before, between and after the parts, so **no letter in `people.js` may contradict a story**: eight letters moved into the stories, one of Mrs Okafor's was dropped, and three of Mr Tan's were changed
- Story mails get into a full mailbox and wait there until they are answered. Before that, half of them were lost. A simulated player who answers regulars first hears about 5 of the 8 to the end before the ending (quick 3, slow 7), and one who only takes what pays best hardly any. They go on after the ending
- Nobody ever says what Vesper hears

### The bench and the shop front (32 questions, all settled, all built)

The user took every recommendation but one: they wanted two stages to play and not four.

- **Bench first**, then the shop. Wires are plugged in every time, until a dock takes over ($250, level 3: power, screen, keyboard and mouse; network and speakers stay by hand)
- **Wires:** power, screen, keyboard, mouse, and network or speakers when the job is about them. They come off by themselves. When one is wrong, only what a real PC would do happens
- **The bench screen** is the test screen, on an arm. **Screws** in the tray belong to this PC, and what is left over is a clue. **Ports** depend on the board
- **Windows** are old and half covered from day 1. Cleaning costs $300 at level 2, then $1,800 at level 4 for lamps and two stands. The room keeps its size, and the small window stays
- **The display** has fixed places. Things come from the storeroom, or are cheap decorations. Small things add a little appeal, up to a limit. Nothing is sold from it, and customers' own parts cannot go in
- **The sign:** name, colours, lettering and light, free to change, outside or in the planner. The name is also in the paper and in mails
- **Outside:** the door leads to a strip of pavement, and the Open/Closed sign ends the day

Left out, for later: drawing a logo, selling from the window.

### Things from Blender

Claude argued against remaking everything: the size, parts that change while you play, click spots that have to line up, hard boxes that gain little, and that it would still be Claude's work and not handmade. The user then had all cases and parts done anyway, and the parts did look better up close.

| Round | What | Status |
|---|---|---|
| 1 | Furniture | Done |
| - | 26 cases, 212 other parts, seven mini PCs, 135 speciality items | Done |
| 2 | Small things: lamp, radio, mug, wall tools, parcels, window decorations | **Open** |
| 3 | The eight regulars: their own hair, glasses, hats and clothes | **Open** |

### The interface (14 points, all done)

Faults: the mail window opened partly off the screen; small laptop windows got the phone layout; two “Stand up” buttons; no way to quit the Windows version. In the way: mail numbers that did not agree; repairs without a sign of what is urgent; windows that could not grow; messages that covered things; text that was hard to read; settings without keys, text size and separate volumes. Looked machine-made: title, notebook, one star for every achievement, a top bar like a dashboard.

Never looked at: the menus with only a keyboard, and the counter conversation in every window size.

### The 135 speciality items

The full list, with what each is based on, is `reports/Specialty PC hardware for the game.md`. The data is in `src/parts.js` and `src/specialty.js`. The order was the user's: first group without rules (39), second group without rules (36), the rules (14), then the items that need them (60). All done.

| Rule | What it brings | Where |
|---|---|---|
| R1 | Screens, arms, microphones, cameras and more on the desk, plugged in and tried | `desk.js` |
| R2 | Cards for network, help from far away, USB, a helper that thinks, memory | `linkOf()` in `rules.js` |
| R3 | Drives in a team, and a swap with the power on | `special.js` |
| R4 | Healthy parts that are wrong here. The clue is on the part: “Look closer” | `printOf()` in `special.js`, `gearmat.js` |
| R5 | Wishes: left hand, large letters, washable, for a till | `DESK_WISHES` in `jobs.js` |
| R6 | Three tools with a hand game: copier, heat camera, clip for sleeping boards | `gearmat.js`, `special.js` |
| R7 | Settings of the board | `settingsOf()` in `special.js` |
| R8 | Battery box and surge strip, for the shop as well | `desk.js`, `fittings.js` |
| R9 | Boards with plugs on the back, and cases with holes for them | `behind` and `holes` in the data |
| R10 | Melting pads and liquid metal | `special.js` |
| R11 | Magnetic and flat keys that fit only their own keyboards | `keyboards.js` |
| R12 | Memory that is part of the board, and the honest answer no | `cannot` in `oddjobs.js` |
| R13 | Parts that need a breeze from the front | `stifled()` in `special.js` |
| R14 | A card outside the PC, and four small computers in one case | `oddjobs.js` |

What was decided:
- Every item has a Blender model of its own. Check each invented name online first, and replace it when a real product of that kind has it. All names of this list were searched, and nothing was found
- They stand in the normal departments, with a “Speciality” filter. In customers' PCs everyday ones are normal, odd ones rare, and server parts only come in jobs about servers
- The game stays about as long as it was. Prices and levels started as in the report
- A mistake can cause a real loss, but only when there was a clue to see. No pop-ups
- Any loose part can be held up close and turned. “It cannot be done” pays a little and can earn five stars
- When nothing was broken the player chooses what to charge: nothing, a little, or all of it, which the customer may find out
- A swapped drive takes a few hours of shop time, and one of the wrong kind more than a week
- Special paste is bought for each PC. Ordinary paste stays free
- What cannot be done well is left out, and the user is told which and why

What the report left out, with its reasons, is a list of ideas in itself. It names two as the best for a next round: graphics plugs that melt, which are built now, and a handheld game PC to repair.

### The guides

Asked for on 27 December 2026: PDFs on the shop's computer for players who are stumped, based on the clues of customers' PCs, with a search. Then: pictures that show what to look at, and no more sticky notes or notebook. All done.

| File | Pages about |
|---|---|
| The five lights | PCs that do not start |
| Hot, loud and slow | Heat, noise, speed, dust |
| Nothing is broken | Healthy parts, wrong labels, switches and settings |
| What Devices is telling you | Wireless, sound, cards, network |
| Files, drives and visitors | Viruses, rescue, copying, drives in a team |
| Water, and where it should be | Leaks, air, pumps, loops, bending |
| It won't go in | Sizes, sockets, builds, cases |
| Desk, wall and window | Desk things, power cuts, lights, looks, cables |

- `src/guides.js` holds the text and the search, and `guides()` in `apps.js` draws the window. They say plainly what to do. Nothing else in the game does, and that is what the user asked for here, and only here
- `src/plates.js` sets up the PC or the screen a page is about, and says where the red rings go. `plate()` in `studio.js` photographs it when the page is opened. There are no image files, so the pictures follow the models
- When a clue or a kind of job is added, write its page and its picture too. `test-apps.js` fails when a kind of job has no page, when the words of a clue do not lead to theirs, or when a page has no picture. `test-view.js` checks that every ring has a place and every PC in a picture could be built

### Pressing, the guide and the hands

Asked for on 27 December 2026, and settled in two rounds of questions. All three are built. The user has seen the guide and the hands, and both were changed after their notes: see "What the user has reported".

**Pressing memory and graphics cards in.** Line the part up with the mouse, turn memory round (R) when the notch is on the wrong side, hold to press, and let go in the green. A miss breaks nothing and makes the green a little wider. Every stick is pressed, and the second of a pair starts the right way round. The skill “Sure hands” (one point, open from the start) takes it away for good, and free build never has it.
- `src/pressing.js` holds the rules as plain numbers, `src/pressview.js` shows the real part over its real slot, and `startPress()` in `main.js` joins them. The PC is drawn with the part already in it, and only that part moves
- The view stands on the side that faces the player, and leaves out the case where it hides the slot. In slim cases it draws the end of the riser cable. The notch is shown larger than it is, in yellow, or nobody could see it
- Pacing: the ending comes 3 to 6% later, after about 3.3, 5.2 and 8.4 hours

**The guide for the first time.** A new shop asks “Have you done this before?”. With the guide, a small card names one step at a time, and what to click glows. Each kind of step and each kind of job comes up once. Every card can be skipped, and Settings turns it all off. Shops from before start without it.
- `nextMove()` in `src/coach.js` looks at the PC and says what somebody with experience would do next. There are no fixed lessons, so it works for any job, from any state. A test lets a player who only obeys it finish at least 54 kinds of job. The others can end at something special (`NEEDS_A_PAGE` in `test.js`), and there the card shows the steps of the page in the guides
- When a kind of job is added, that test says whether the guide can finish it. `main.js` turns a step into a card, an arrow in the room (`scene.find`) and a glowing button (`.coached`)
- A new file on the shop computer, “First week”, has the basics to read again

**The hands.** The research is in `reports/Hands holding repair tools.md`. The tools used to lie along the fingers, which went through them.
- `src/handbones.js` has the bones and sizes, `tools/hand.py` models the skin in Blender (`node tools/hand.mjs <blender>`, 5 seconds), and `src/handskin.js` is the result: 6,300 faces, and `test-view.js` allows 7,000. **Made anew on 28 December 2026**, after the user had said twice that it looked webbed and odd, and sent a picture of how a hand is modelled from a block. The palm is a cage of 26 corners round, with three columns running up to every finger and a narrow strip between two fingers; the fingers and the thumb are pulled out of it in rings of eight; and one round of Catmull-Clark rounds it all off. No more blobs melted together. Shape it through `palm()`, `digit()` and `FIRST` (where the fingers part). The nails are dropped on to the finished skin. The hand at rest is more open (`POSES.relaxed`)
- `src/held.js` says how large each tool is, how it lies in the palm, and where it points on the screen (`aim`, `roll`, `rest`). `node tools/grips.mjs` closes the fingers until they touch and writes `src/grips.js`. **Run it after every change to the bones or to a tool**: a test fails otherwise
- The tools are modelled in `tools/parts/held.py`, as the group `held` of `tools/parts.mjs`. Never call `finish()` in such a file: the pipeline does, and twice turns everything by 90 degrees
- PC parts are held by their edge, nearly as large as they are. The parcel knife and the hammer are in the hand now, the hammer in both

### The review of 27 December 2026

Asked for by the user: look through everything, fix what is wrong or not needed. First by Claude alone, then by five reviewers at once, one for each area, with every finding proved by a script. The proofs, and exact old and new code, are in `research_notes/First Boot code review 2/`, and a summary is in `reports/First Boot code review 2.md`. About 50 faults were fixed. The ones worth knowing:

| Found | Fixed |
|---|---|
| **High quality was never given up on slow cards.** `hopeless()` measured before the shadows had been drawn once, and WebGL refuses nearly the whole room until then | The shadows are asked for before the chores in the loop of `scene.js` |
| **No shop file from the published version opened.** Those files have no `brews` | `fromFile()` adds it. **Every new field of the state needs a `??=` there and in `upgradeSave()`** |
| **Endless money:** a power supply in two halves, and mini PC cases, sold for more in pieces | `priceOf()` takes off what is missing from inside |
| “It cannot be done”, and desk repairs, let the player keep the customer's parts | `missingParts()` is charged, and the ticket asks for everything they brought |
| A job at level 9 or 10 could need a cooler that nobody sells | Parts with `made` do not break |
| The guide crashed when a part had to be ordered, and when it had no idea. It also refused good parts it had not planned itself | `TYPES` is imported, `nextMove()` always answers, and `passes()` in `coach.js` asks whether the PC would do |
| The camera jumped at every power-on, and turned while a part was pressed in | It stays within `controls.maxDistance`, and the orbit controls are off while pressing |
| Closing time and Menu did nothing while a part hung over its slot. The arrow keys at the bench died after each part pressed in with Space | Both work, in `main.js` |
| Eight tests could not fail. Nothing tested saving on leaving, two windows or closing time | They can now, and those are tested |

**Left as it was, on purpose:** a dead drive counts at full value inside a used PC. With reduced motion the hammer still swings in full. The stand-in page is written twice, in `test-main.js` and `tools/monkey.mjs`. (In the Hen House a full row of small computers hides the drive behind it. Since 28 December 2026 the game says so, and asks for one to be taken out first.) These are for the user to decide, or not worth it.

### Faults found on 27 December 2026, at night

All of these were tried in a real browser window before and after, except where it says so.

| Found | Fixed |
|---|---|
| Enter never opened the next day. The button was given the focus while the night screen was still hidden, and browsers refuse that | `#night.on` is visible at once, and only fades in |
| A double click on a title bar did nothing on the shop computer. The window took hold of the mouse, so the click never reached the bar | `handleDrags()` lets the bar hold the mouse |
| The card of the guide covered the ticket and the tools in windows 600 to 1,077 wide | Replaced a day later: it now finds a place by itself, see "What the user has reported" |
| "Switch everything on": the result of one desk job was still there on the next one. Found by reading, and tested in `test-main.js` only | `quiet()` clears it, and so does the dock |

With the focus put right, a key held down would have skipped the summary of the day. `skipper()` stops that.

All of `main.js` and `computer.js` was read, and in `rules.js` the money, saves, mail, jobs and the end of the day. Not read: the 3D files, `apps.js`, `jobs.js` and the odd jobs.

### What the user has reported, 28 December 2026

The first list, with four screenshots:

| The user said | What was done |
|---|---|
| The guide covers the mail | `placeCoach()` in `main.js` lists what is on the screen and how much it matters (`inTheWay()`), and `bestSpot()` in `src/card.js` picks the place that hides least. It looks again when the camera or a window has moved. The card can be dragged, and made wider or narrower at its corner, within the page. `prefs.card` keeps that, and a button gives it back to the game |
| Cleaning should not switch the PC off, unless something is loose | It stays on. `pc.slack` is a plug that is only halfway in: now and then in a dust job, a full service or a used PC, from level 2. A blast of air blows it out, and a PC that runs goes dark. It hangs crooked, the text says so, and under Cables it can be pushed in first |
| Say what has to go in the virus scan | “What should go?” in Sieve, with the lines of the page in the guides. It stands open until somebody has cleaned one PC (`prefs.sieved`) |
| Adverts should show when there is a virus | They are on the small screen of the bench as well, and new ones come 8 seconds after they are closed, but not while Sieve is open |
| More kinds of dust | `src/dust.js`: fluff, hair and cobwebs that come out by hand, and a film that takes two blasts. Where a PC comes from (`pc.grime`) follows from its letter: cats, flour, sawdust, a shed |
| Cases with parts that come off | Eleven cases have `opens`. With the front off, one blast takes everything that is loose. The front has to go back on before the PC leaves. The case of the first days, Crate, does not open |
| The hand looks webbed | See “The hands” |

New fields on a PC: `grime`, `thin`, `slack`, `frontOff` and `scorched`. All may be missing, and strange values out of a file are ignored. The number of the job decides the first four and no dice, so the results of seeded tests did not move. `scorched` belongs to the melted plug and is rolled for.

**Later the same day:**

- **The hands look odd**, with a picture of a hand modelled from a block: made anew, see "The hands"
- **Sieve jumps to the top with every tick**: `redraw()` in `main.js` keeps the place in every list that has a `data-scroll`. The list of parts on the bench had the same fault. Any new list that scrolls and is drawn again needs that attribute. The Remove button stays in sight
- While a PC starts up, the mode and a part can be chosen already (`MEANWHILE` in `main.js`). The PC itself stays locked
- Found on the way: the blade of the parcel knife hung in the air beside it, since the day it was modelled

### Melted graphics plugs, 28 December 2026

The job `melted` in `oddjobs.js`, from level 4. The research is in `research_notes/Specialty PC hardware for the game/`: most of them melt because the plug was never pushed all the way in.
- `pc.scorched` means that the plug on the supply's own cable has melted (`burntPlug()` in `rules.js`). A cable set replaces it, and so does a new power supply. The flag itself stays, also with a new cable set in, because without that set the old cable is back
- In 45 of 100 the socket of the card went with it: `scorched` and `broken` on the card. Only "Look closer" tells (`printOf()`), or a start with the new cable. The ticket must not give it away, so it asks for “Nothing in it that smells” and “Safe to leave on overnight”
- A new graphics plug takes two pushes on such a PC: the first leaves it in `pc.slack`. The skill that plugs everything in at once does both
- `melted` page in the guides, with a picture; `firm` step in `coach.js`

### Three improvements, 28 December 2026

Claude suggested ten, and the user said to go with Claude's own choice. These were the first three. The fourth was the melted plug, above. What is left of the ten is in "What is next".

- **Stories are marked in the mail**: "Story, part 2 of 3", and "The end of a story" on the last letter (`last` on a mail). The ticket says it too
- **Before and after**: a PC that came to be cleaned goes home with two pictures. `accept()` keeps how it came in `job.came`, and `beforeAndAfter()` hands over the two PCs. The pictures are taken once the pop-up is open, or it would come 0.4 seconds late
- **Quiet first days**: `hurryMail()` brings the next letter at once when there is nothing left to do, and in the first five days two small jobs stand by in `state.spare`. That alone did little (34% of the first five days with nothing to do became 29%), because the shelf stood full of PCs waiting for parts. So a shop now starts with **five places and not four**, and six with the bigger shelf: 20%. An average player went from 13% to 7%

`pacing.js` only orders parts in name, so it tells `hurryMail()` itself when its player is idle.

### Speed

The user wants 60 frames a second on their own laptop, which has an Intel UHD 630 and an NVIDIA Quadro T1000. Nearly all the time goes into colouring pixels. The four small lamps, the glow and the number of shapes hardly matter.

| | Step | Status |
|---|---|---|
| 1 | Skip hidden surfaces: everything large and solid is drawn first without colour (`src/depth.js`) | Done |
| 2 | Cheaper soft shadows: the maps hold 16 bits a spot and not 32 (`shadowMap()` in `effects.js`), and a lamp that is off is not looked up. They look the same. Fewer lookups gained only 4% and were left out | Done |
| 3 | Edges are smoothed once, on the finished picture (FXAA), and not four times over by MSAA | Done |
| + | Normal quality takes the same route, so there too the game may draw smaller when it cannot keep up | Done |
| 4 | A “Fast” setting: plain shadows and a smaller picture | Not agreed, and probably not needed |
| 5 | Painting the light of the room in beforehand | Not agreed. A large job |

Milliseconds for one picture, room / bench. 16.7 is 60 frames a second:

| | Before | After |
|---|---|---|
| High, Intel, 1366 x 768 | 73 / 87 | 33 / 39 |
| High, NVIDIA, 1920 x 1080 | 18 / 21 | 11 / 13 |

And in the running game, after it has settled: **normal quality on the Intel chip 60**, high quality on the Intel chip 41 to 49, high quality on the NVIDIA chip at 1920 x 1080 60. **The exe, 1366 x 705: 60**, in the room and at the bench. Walking into the shop takes a quarter to half a second. After that no picture in the room came late in a walk of 18 seconds, on the NVIDIA chip in high quality and on the Intel chip in normal quality. The exe asks for the NVIDIA chip. A browser usually gets the Intel one, unless Windows is told otherwise in its graphics settings.

- `drawWorld()` draws twice. Whatever is see-through, has holes, or does not write depth must stay out of the first round: `hides()` decides
- Without MSAA a small lamp that is drawn too bright turns white. The start-up lights use `lampLight()` for that reason. Never put a high `emissiveIntensity` on something small whose colour matters
- **The shutter** (`#opening` in `index.html`) is there from the first picture, after about 0.06 seconds, and rolls up when `onReady` of `scene.js` says that nothing is left to get ready. Until then `#work` is `inert`. It takes about 4 to 8 seconds here, longest with a shop full of PCs in high quality, and nothing stops after it. Only transforms move on it, because those carry on while the game is busy. When the game cannot start, it says so. Whoever films it with `capturePage` causes stops that are not there otherwise
- **Late pictures in the room,** fixed on 27 December 2026. Finding out what the player looks at took 15 ms at every fifth picture. Now `placeAt()` stops at arm's reach, and only one of its four looks is done for each picture. And the game stopped for up to 0.7 seconds, several times, when a player first turned round. Now whoever walks in draws all four sides of the shop first (`arrived` in `scene.js`). Drawing things that are out of view does not help: the driver only gets a surface ready once some of it is seen
- To measure, let the graphics card finish after each picture (`gl.finish()` and one pixel read back), wait a second after changing the quality, and look at a photo: a picture that is not ready yet looks very fast

## Fixes to the 3D models

Fixes 1 to 12 of `reports/Game models against real hardware.md` were built on 26 December 2026, and then 13 (the power supply) and 15 (the back of the case), which brought 26 (slot covers in line with the cards) along, and then all the others. Left out: 36, by the user's own choice, and part of 38. The mATX cases are 37 mm shorter and the slim ones 7 mm, but the small towers stay tall, because their power supply sits under the board: that takes a new layout. The pictures and measurements in the research notes show the models from before: `tools/sheet.html` and `tools/measure.mjs` make new ones.

What the user decided: **the PC on the main bench stays larger than life**, a little over twice its size in the room, and so do the tools on the wall. All other PCs in the room are at `SMALL` (0.5) in `scene.js`.

The user had all of it published on 26 December 2026. Ask before every new push.

What to know before changing these models again:
- `fan()` draws every fan. With `hoop: false` it is only what turns, for a cover with a hole of its own. Such covers are modelled by `shroud()` in `tools/parts/card.py`. **A well needs 0.075 more than its fan on every side**: when two wells touch, or one meets the edge, three.js leaves the hole out without a word. A test looks at every card from below
- `nameOn()` puts the name on the edge of a card. On cards with lights the letters are a lamp with an `alphaMap`, so whoever swaps the material of a lamp has to hand that on, as `studio.js` does
- The metal of a board, modelled in `tools/parts/board.py`, stays open over the drive. A test checks that the drive can be seen on every board
- `drawBack()` draws the back wall of a case on both sides. It has to stay flat, because cards and cables come right up to it: a test checks that. The grille is only drawn. A fan that a player can fit there would need a slot, rules and a place in saves
- The closed cases on the shelves always show the back of a power supply, also when a case is still for sale
- A power supply has its fan on top. In slim cases it is turned over, so that the fan faces you. The fan spins with the others
- The cover over a power supply (37) is short on purpose, with a hole over the fan. Cables go round it: `obstacles()` adds it to the supply
- Only double towers are pushed up by tall memory (33). Yak 16 is a one-slot card (35), so it fits in more cases
- `cardEnd()` says where the power cable of a card ends: at the end face on blowers, on the edge on all others. One plug up to 225 watts, two above that, in `drawCard` and in `pcview.js`
- `ribbon()` in `pcview.js` makes a sleeved main cable, worked back from the plug, and keeps it with its path
- The top of the counter is at `FLOOR + 4.335`. `COUNTER_PC` and `HOLD` in `visitor.js` hang from it
- Keys have `h` (rows tall) and `row` (counted from the space bar up). Keys in the game are 18 mm apart, so a cap is 17 mm wide and the gap 1 mm

## Making it sound less like a machine

The user asked on 26 December 2026 what would make the game less "AI like". The list, and what is done of it, is above. This is how the letters work.

- `LETTERS` in `people.js` holds what each regular writes, under the same names as `EMAILS`. `makeJob()` takes a letter from there first. A test fails when a regular has no letter for a job in their `likes`, or when a letter can never come up, so a new `likes` needs new letters
- `hello`, `warm`, `cold`, `joy`, `fine` (four stars) and `cross` are lists. `rush` is only for regulars whose jobs can be urgent
- `EMAILS` holds the 219 letters of everybody else, each by a different person: no two should share a habit. Before, all 130 were short and without contractions, and many ended on a joke. `RUSH`, `REACTIONS` and `THANKS` were rewritten with them
- The PCs of the school are numbered (`Hillside School 3`), so `makeJob()` drops the number to find their letters in `LETTERS`
- Never write "a {name}" for a processor, cooler or board: Ember, Archway and Anvil need "an"
- The same letter has to work in an email and spoken at the counter, so it cannot mention writing or attachments. An emailed one has its greeting and sign-off on lines of their own (`.letter` in `index.html`)
- No `<`, `>`, `"` or backtick in any letter (a test checks): `fromFile()` refuses shop files that contain them
- Voices: Mrs Okafor rambles about church. Big Dave has a stuck caps lock and no apostrophes, a friend Kev and a partner Shaz. Lindqvist uses no contractions and studies moss. Pixelpanda has no capitals. Mr Tan is as short as he can be. Aunt Marisol talks about family, above all Lucía, who is seven. Vesper notes down times and is matter-of-fact about it. Coach Bruno talks football and has a daughter
- In simulated games regulars bring about 1 in 6 jobs, and 0 to 4 of their letters come twice
- Not touched: spam, project offers, R., the newspaper and the reviews of parts. They still have the old short, dry voice

## What this is

First Boot is a first-person PC repair game that runs in the browser. The player runs a small repair shop: read mail, serve people at the counter, open PCs, find faults, fit parts by hand, and send them back. The user asked for something like PC Building Simulator with simpler graphics. It uses three.js 0.188 and plain JavaScript modules, bundled by esbuild into `game.js`. There are no image or sound files: everything is drawn or synthesised in code, except the customers' bodies and the things modelled in Blender. Those come from Quaternius's CC0 packs and are packed into `src/bodies.js`.

The folder is `Desktop\PC Workshop` (the old name). It is a git repository, public at https://github.com/DuckPress/first-boot, so never commit anything private. Every push to `main` also updates the game people play at https://duckpress.github.io/first-boot/, so test and build first. Work in progress can go on a branch: `play-test-changes` was one, and is fully merged.

## What the user wants

- **PC first.** Keyboard and mouse. Phones still have basic controls, but are not a priority.
- **Clues, not instructions.** Hints stay cryptic. There are two exceptions, both asked for: the guides on the shop computer, and the guide for the first time, which does say step by step what to do. Once somebody has seen a step, or has turned the guide off, the game goes back to clues.
- **Invented brands only.** Never copy real logos or products. Check new names with a web search first. Kettle OS, Porthole, Knack and The Local were already taken. In use: Tealight (system), Lookabout (browser), Parts & Parcel, Loft Finds, Elbow Grease Academy, The Corner Lamp, Piggybank, Hum, Sieve, FrameMark.
- **Plain language** in replies: short, no jargon, honest about what was not tested.
- **Smallest complete change.** No speculative options or layers. New logic comes with a test.
- They often say "yes", "all recommended" or "follow your suggestions" to a proposal. Do what was proposed, then report.
- When they type `/anthropic-skills:deep-research`, they want real research with a report in `reports/` and notes in `research_notes/`, and then the work.
- They notice looks, and compare with real things: for the hands they sent a picture of how it should be made, and that settled it. When something looks odd to them twice, do not adjust it again but ask what it should look like, or start afresh.
- They notice looks: glow, shapes, and things a new player could miss. The way out of every close view is large and white because they asked for that.
- When they suggest two ways ("let the player move it, or let the game find a place"), both together was welcome.
- **Commit and push only when asked.** They are separate questions: "commit it" does not mean "publish it". End commit messages with the attribution line the session gives.
- They play for real, and send notes while you work: take them along in the same turn, and say plainly which build has which change. They report in short lists, often with screenshots. Find the cause of each note in the code before proposing anything, and say what you could not check.
- Ask before downloading anything, and name the file, the source and the size.
- They like to be asked in rounds of numbered questions, each with a recommendation, before a large job (`/mattpocock-skills:grill-me`). They usually take all the recommendations.
- They follow along: give plain lists and tables of what is done, what is open and what was not checked.

## Run and test

| Command | What it does |
|---|---|
| `npm run build` | Bundles `src/` into `game.js`. **Do this after every change to `src/`**, because the page loads `game.js` |
| `npm test` | Builds `game.js`, then runs all the tests, one after another. The parts below do not build |
| `node test.js 1/12` to `12/12`, `node test-view.js shapes`, `parts` and `sizes`, `node test-apps.js`, `node test-main.js`, `node test-scene.js` | The same tests in parts, any number of shares. Run them side by side, as below |
| `npm run exe` | Builds the Windows program with Electron, in `dist/` (not in git): see "To build the exe" |
| `npm run pacing` | Plays 24 whole games as each of three imagined players. Run it after changing prices, jobs, levels or visitors |

All the tests side by side, in about five minutes, from Git Bash. Run them in the background, and do not edit `src/` meanwhile. It ends with `all passed`, or with the error of whatever failed:

```
{ seq 26 | sed 's|.*|test.js &/26|'; printf '%s\n' 'test-view.js shapes' 'test-view.js parts' 'test-view.js sizes' test-apps.js test-main.js test-scene.js; } | xargs -P 11 -L 1 node && echo all passed
```

**To build the exe,** which is what the user plays:
1. See that `First Boot.exe` is not running, or its files are locked. If the user has it open, ask
2. `npm run exe`
3. Start it once with `FIRST_BOOT_DATA` set to a folder of your own, to see that it opens. With `--remote-debugging-port=9341` its page can be looked at. Close it again
4. Pack `dist/First Boot-win32-x64` with PowerShell's `Compress-Archive` into a new file, check it with `unzip -tq`, and only then put it in the place of `First Boot for Windows.zip`. `tar -a` from Git Bash makes a plain tar with the name of a zip

Tools for looking and for shaking the game, all run from this folder:

| Command | What it does |
|---|---|
| `node tools/wreck.mjs 1` | 40 seconds of random legal moves on customers' PCs, which then have to be finished. Finds soft locks. The number sets the dice, so run several side by side |
| `node tools/monkey.mjs 1` | 40 seconds of random buttons and keys in the real `main.js`. Finds crashes and stuck screens |
| `node tools/measure.mjs out.md` | The size of every model in millimetres |
| `npx esbuild tools/sheet.js --bundle --format=esm --outfile=tmp-sheet.js` | Builds `tools/sheet.html`, which draws labelled sheets of the models: open it with `?gpu`, `?fans` and so on, or `?ids=tower,gale&from=0,0,1` |

Run both shakers after a change to `rules.js`, `jobs.js`, `loop.js` or `main.js`.

**To see the real game at work,** with no risk to a shop. It showed several faults on 28 December 2026 that no test had seen. The scripts are not kept, so set them up again in a scratch folder:
- A small Electron script (`npx electron script.cjs`, it is in `node_modules`) serves this folder on port 5197 and opens it in a window at `x: -4000`, with `showInactive()`, without a frame, and with a `userData` folder of its own. **A hidden window draws only two pictures a second**, so the camera never arrives and pictures lie
- Bundle `src/main.js` with an esbuild plugin that adds `globalThis.G = { go, ACTIONS, doTarget, targets, scene, R, get ui() { return ui; }, get state() { return state; } }` at the end. Then `G.go('bench')` saves the walk, and `capturePage()` shows what a player sees
- Make shops with `rules.js` in Node, write them to `localStorage` before the page loads, and stop `pagehide`, or the page saves its own shop over yours
- The shutter still covers the page for a second after `#work` is no longer `inert`. Clicks before that land on it
- The first start of an empty `userData` folder can hang. Start it once more
- For the page without the 3D view, swap `scene.js` for a stand-in, as `test-main.js` does. That was enough for the focus and the double click
- Look at every picture you make. A test cannot see a cinema poster where the dust should be

**To look at the game from any angle,** copy `src`, `index.html` and `desktop.css` to a scratch folder, and in that copy put `dbg: (window.dbg = { scene, camera, renderer, room, THREE, pcView }),` first in what `createScene()` returns. Bundle it there, serve it on a port of its own, and draw `dbg.scene` with a camera of your own. The same trick times the drawing: draw 40 pictures, then read one pixel, so that the graphics card has to finish. Do it for the old and the new version, with nothing else running.

**To publish,** only when the user asks. Every step was needed at least once:
1. Commit, `git fetch origin main`, and look at `git diff origin/main HEAD` for anything private. The repository is public, and so are the notes in it
2. Merge `origin/main` into the branch, build, and run all the tests on the result, with `npm run pacing` and both shakers beside them
3. Check that shops from the published version still open: take `src` out of `origin/main` with `git archive`, make shops with its `rules.js`, and give them to the new `upgradeSave()`. No test does this by itself
4. Start the build once in high quality and once in compatibility mode
5. `git push origin <branch>:main`, without force. The page follows in about half a minute: compare its `game.js` with ours

Serve the folder with `python -m http.server 5190 --bind 127.0.0.1`. If another program sits on 5190, use another port. Every address keeps its own shops.

**Protect the user's shop.** They played at `http://127.0.0.1:5190`, and sometimes at `http://localhost:5190`. On 27 December 2026 another program was on that port, so a shop kept there cannot be opened until the game is served on 5190 again. Do not stop that program without asking. Never write to storage on either. Serve the folder a second time on another port, such as 5197, and test there: every address has its own storage. A page saves its shop as you leave it, so put a test shop in place from a page that is not the game, then open the game.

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
| `src/tales.js` | The stories of the eight regulars |
| `src/contracts.js` | Projects for system integrators, and what popularity is called |
| `src/parts.js`, `style.js`, `tree.js`, `fittings.js`, `goals.js`, `days.js`, `people.js` | Data: parts, themes and lights, upgrades, shop fittings, ranks and the ending, special days, and every word the game says |
| `src/main.js` | Ties it together: saves, clock, buttons (`ACTIONS`), the bench panels, dialogs, the end of the day |
| `src/computer.js`, `apps.js`, `icons.js` | The shop computer: windows, every app and site, icons (`ICONS` in colour, `SIGNS` as thin lines). No emoji |
| `src/guides.js` | The PDF guides on the shop computer: one page for each kind of trouble, and the search through them. Their pictures are set up in `src/plates.js` |
| `src/client.js`, `framemark.js` | The customers' PCs: start-up, desktops, virus scan, benchmark flight, copying files back, the tuner |
| `src/layout.js` | Where everything sits in a PC, for each size of case, board and power supply |
| `src/ports.js`, `back.js` | The sockets on the back of a PC, and which wire fits in each; how they and the wires look |
| `src/shopfront.js`, `frontage.js` | The windows, shelf, stands and sign of the shop; which colours, letters and things there are |
| `src/crafted.js`, `things.js`, `casings.js`, `components.js` | Unpacks what was made in Blender; the packed things, PC cases and PC parts, made by `tools/things.py` |
| `src/benchtop.js` | What stands on the workbench: screen, keyboard, mouse, screw tray, lamp, radio and dock |
| `src/cables.js` | Which way each power cable runs, and how neat that is |
| `src/detour.js` | Leads a power cable round the parts in its way |
| `src/loop.js` | Water loops from separate parts: which tubes may join, whether the ring is closed, heat, metals, and where the tubes run |
| `src/glow.js` | The colour and the halo of every lamp |
| `src/bending.js` | The bending of hard tube, as plain numbers and text |
| `src/keyboards.js`, `keymat.js` | What keyboards are made of, where the keys are and how they sound; the mat where they are built |
| `src/deskware.js` | Keyboards in 3D, key by key |
| `src/solder.js` | The soldering mat with its capacitors |
| `src/freebuild.js` | The two cards used in free build mode |
| `src/scene.js` | Camera, walking, mouse, the drawing loop, photos |
| `src/room.js` | The workshop, the shop next door, daylight and lamps |
| `src/street.js` | The street behind the window and the door, and the sky |
| `src/pcview.js`, `models.js` | Draws one PC with its click spots; the shape of every part |
| `src/hands.js`, `handshape.js`, `handbones.js`, `held.js` | The player's hands: how they move, their skin on its bones, and what they hold. `handskin.js` and `grips.js` are made by tools |
| `src/pressing.js`, `pressview.js` | Pressing memory and cards into their slots: the rules, and how it looks |
| `src/coach.js` | The guide for the first time: what to do next, for any PC |
| `src/visitor.js`, `person.js`, `bodies.js` | Customers coming and going; one customer, with colours, face, walk and arms; their shapes, made by `tools/bodies.mjs` and never edited by hand |
| `src/saving.js` | Whether compatibility mode is on, and how large to draw on a slow device. Everything that draws less looks at this |
| `src/effects.js`, `surfaces.js`, `textures.js`, `studio.js` | Corner shading, sunbeams and soft shadows; wear and relief; painted textures; part photos and the pictures in the guides |
| `src/depth.js` | Draws what is large and solid first, without colour, so that nothing hidden is coloured |
| `src/desk.js`, `special.js`, `specialty.js`, `oddjobs.js`, `gearmat.js` | The strange parts: desk things and power; settings, paste, drive teams and tools; the data of 60 of them; their 33 kinds of job; the windows of the tools |
| `src/sound.js` | Every sound and the music |
| `src/dust.js`, `card.js` | Kinds of dust and how each goes; where the card of the guide lies |
| `src/songs.js` | Writes the songs for the station "Quiet songs", without playing them |
| `index.html`, `desktop.css` | The page and its styles. The colours are variables at the top of `index.html`: a dark set for everything over the 3D world, and a light set for the screens inside it (`.os` and `.pcs`). Each site in the shop's browser only changes `--accent`. The adverts are ugly on purpose |
| `robot.js`, `pacing.js` | A robot that can finish any job; whole-game pacing |

### How it fits together
- `R.targets(pc, mode, held)` lists what can be done now, and `R.act(...)` does it. The 3D view, the keyboard and the robot all use the same two functions.
- The screen is redrawn from `state` by `render()`. App pages are functions that return HTML text, so tests can draw them without a browser.
- A job type with `gear` in `JOBS` only comes to shops that own that piece of gear (`FITTINGS`, kind `gear`), and the first one arrives when it is bought. `openJobs()` is the one place that decides. `keep` marks a part that stays the customer's: it cannot be sold, even while it lies in the stock, and `isElses()` keeps it out of other PCs.
- Sizes: a part without a `size` is ATX. A smaller case has a `room` (top, bottom and front), and `layoutOf(pc)` works out every position from it. Never write a position in a PC straight into the drawing code. `test-view.js sizes` fails when a part sticks out of any case.
- Slim cases have a `shape`: `console` (card under the board) or `sandwich` (card behind it). Both use `slim()` in `layout.js`, a riser cable that comes with the case, and no fans or radiators. In a sandwich, `pc.turned` says which side is in view, and `R.targets()` only lists that side. `wall` is the space a card and a cooler share.
- Processors with `graphics`: the Sketch ones (12 to 14) only show a desktop, and the G ones (26 and up) can play a little. About 1 customer PC in 6 at the top level has no card, so never assume `pc.parts.gpu`.
- Cards with `vram` are for work. `everyday()` keeps them out of ordinary jobs, like water loops.
- `popularity()` comes from the last 30 ratings and can fall. The rank (`rep`) is for ever and leads to the ending. Popularity decides how many visitors come and which projects are offered.
- A project is `state.contract`, one at a time. Its PCs wait in the mail as jobs of type `contract`, their parts arrive with `keep`, and they are never rated one by one: the client writes one review at the end.
- Compatibility mode (`prefs.compat`, `saving.on`) is set before anything is drawn, so switching it reloads the page. It leaves out shadows, surface relief, three lamps and edge smoothing, draws 30 pictures a second at three quarters of the size, and shrinks them further when the device cannot keep up.
- **The back of a PC.** `ports.js` says which sockets a PC has and where: `io-` on the board (by price), `gpu-` on the card, `card1` and `card2` below it. `back.js` draws sockets, plugs and wires. The case has only a hole there, because the sockets come with the board
- `pc.wires` says where each wire of the shop is plugged in. The antenna and the speakers belong to the customer's card, so in their own socket they are in `pc.cables` as before. `leaveBench()` takes the wires off, and `setBench()` calls it
- The mode `back` turns the PC a quarter round. It is the fifth mode, without a button of its own: `ACTIONS.turn()` goes there. `R.targets(pc, 'back', held)` lists wires, sockets and plugs
- `boot()` still says what is wrong with a PC, and knows nothing of wires. `start()` is what happens on the bench, `signal()` whether the screen gets a picture, `picture()` what it shows, and `usable()` whether anybody can work on it. `verified` needs a picture, because the ticket says "seen"
- **The bench.** `benchtop.js` holds the screen, keyboard, mouse, tray, lamp, radio and dock. The picture on its screen is painted by `bench` in `textures.js`. Up close it is the real page from `client.js`
- `inTray(pc)` counts the screws in the tray. Nothing keeps a list: it follows from the screws that are open, and from `pc.out`, the parts that were taken out
- `scene.stand()` moves the camera at the bench: `bench`, `back`, `screen` while a PC runs, or `mat`
- On a phone (no fine pointer) one button plugs in everything, also without the dock
- **The front of the shop.** `shopfront.js` draws the windows, the shelf, the stands and the sign, and `frontage.js` holds the choices. `room.js` leaves a hole in the wall for it, `GLASS`. Everything that is painted is one shape in the colour of the sign
- Two fittings: `front` cleans it up, and `window` needs it and adds lamps and two stands. Shops that had `window` get `front` when they open. Fittings of kind `decor` are small things for the shelf
- `state.front` holds the six places and the sign. `setSpot()` moves parts between the stock and the shelf, `saneFront()` cleans what comes out of a file, and `charm()` is what the shelf adds to appeal, at most 2. `shopName()` is empty until the front is clean and has a name: the paper, the mail and the bank use it
- The door opens for whoever comes near, and leads to a strip of pavement. The sign on its glass is `go: 'door'` and ends the day. `scene.outdoors` says where the player is
- The houses on our side of the street are thin, because the rooms are right behind them: `row()` in `street.js`
- The dust in the sunbeams stops at the glass. From outside, the shader starts at the wall: see `RAYS` in `effects.js`
- **The Windows program.** The user asked for an exe on 27 December 2026 and does not plan to sell the game. `desktop/main.cjs` is the window, `tools/exe.mjs` puts it together with the same three files the web page uses, so there is one game and not two. Shops are kept under the address `game://first-boot/`, in the user's `AppData/Roaming/First Boot`. Never change that address, or every shop is gone. Closing the window fires `pagehide`, which saves. It asks for the fast graphics chip. `FIRST_BOOT_DATA` gives a test a data folder of its own: always set it, or you play in the user's shop
- **The interface, 27 December 2026.** The user asked what could be better, got a list of 14 points, and had all of them done:
  - The shop computer has three layouts, chosen in `renderComputer()`: on the monitor, covering the view (`fill`, where the monitor would be too small to read), and the one for phones (`small`, narrower than 900). `pullIn()` in `computer.js` keeps every window on the desktop when its size changes, `stretchApp()` makes one fill it, and windows grow with the monitor up to 1.35 times
  - Receipts, bank mail and junk are `quiet`: they are never counted, and are not in the inbox. `unread()` is the one number for new mail, in the top bar and on the icons
  - The buttons over a ticket are in order of hurry, with the days left. The top bar only has the time, day, cash, who is waiting and new mail. Level is on the Academy page and after each job, and `standing()` puts the rest in the pause menu
  - Messages are a slip of paper over the empty middle of the top bar. Do not put anything there
  - Text size is `prefs.text`, through the CSS variable `--zoom`. The title, the 3D view and customers' PCs keep their size. Sizes in vh or vw inside a dialog have to be divided by `--zoom`
  - `prefs.volume` is for sounds and `prefs.tunes` for music. The keys are listed in `KEYS`
  - The title is a painted board with planks under it, in the colours of the player's own sign once the front is cleaned up. All of it is CSS. In the Windows program it also has Quit
  - There is no notebook any more, and there are no sticky notes on the walls: the user had both taken out on 27 December 2026, once the guides were there. Do not bring them back. `state.notes` only remembers which ways of not starting somebody has met (`FAULTS`), for one achievement
  - Every achievement has a drawing in `GOAL_SIGNS` in `icons.js`; a test says so when one is missing
- **Things from Blender.** `models/shop.blend` holds an armchair, a cat, a telephone, a coat stand, a bowl of sweets, and the furniture: `workbench`, `sidebench` (the second bench), `desk`, `deskchair`, `shelf` (used twice), `counter`, `door` (hangs at the origin, on its hinges) and `radiator`. Each is a collection of its own. The heights of the tops, the shelves and the glass in the door are fixed, because things stand on them. A material with the custom property `tex` = `wood` gets the wood of `textures.js` over the UV map of the object (one repeat is 5 units), and `tint` then holds the paint and the worn edges. `tools/things.py` packs every collection into `src/things.js`, `crafted(name)` in `crafted.js` unpacks one, and `room.js` puts them in their places. One unit in Blender is one unit in the room, about 20 cm, with -y as the front. Colour attributes: `shade` is baked ambient occlusion, `tint` is colour that changes within one material. The user may add things of their own to that file
- **Parts from Blender.** The user asked for this twice, the second time after seeing a test in which a card gained little, so every part that is not a case is now modelled in Blender: `models/parts.blend`, packed into `src/components.js`. It is made by scripts in `tools/parts/`, one for each family (`chips`, `small`, `air`, `cool`, `board`, `card`, `desk`, `odd`, `kits`, `boxes`, `held`) with shared helpers in `kit.py`. `node tools/parts.mjs <blender> [groups]` models them again in about a minute and a half, side by side, and packs them. **That replaces `parts.blend`, so changes made there by hand are lost**: put them in the scripts, or pack the file with `tools/things.py` alone
  - Some parts are one thing (`ram flux32`, `card tiger99`, `cooler arch`, `mouse hornet`). Others are a kit: a board is a `pcb`, an `io`, a `socket`, slots and plugs that every board shares, and a `metal` for each design, and `drawBoard()` puts them in their places in millimetres. Every fan has blades and a hub of its own. Keyboards have one cap for each style and one case for each material, which `deskware.js` pulls out to size
  - Still made in code: what glows, what spins (the rotor is a group, its blades come from Blender), printed names, hoses, tubes, cables, and the inside and back wall of the cases
  - In the scripts, places are those of the game: x to the front, y up, z to the open side, 1 unit is 90 mm. `times(object, n, dx, dy, dz, turn)` stores a fin or a blade once and draws it n times. `CP`, `CD` and so on get their colour from the game
  - A new card, cooler, memory stick, mouse, headset, screen or fan needs a shape before it can be drawn. Add it to its script. The sizes in `parts.js` decide the size of a card or a cooler
  - `test-view.js` looks at every part from outside, and says so when a skin is inside out or a piece is broken
- **Mini PCs.** 16 cases are sold as kits. The first seven follow the lines of ASRock (Bento), ASUS (Pip) and MSI (Sugarlump), under invented names, and nine came with the speciality items. Such a case has `kit`, the parts that come with it, and `mini`: `cube` (155 mm) or `palm` (117 mm), each with a layout of its own at the end of `layout.js`. `openKit()` puts the parts in when the case is fitted. The board, and a chip that comes with it, are `made`, cost nothing and stay in the case: ask `isFixed(pc, slot)`
  - The power supply is a `brick` on the table. It has no screws, and no `main` or `cpu` cable: never look at `pc.cables.main` without asking `neededCables(pc)`. They take memory called `DDR4 SO-DIMM` or `DDR5 SO-DIMM`, coolers with `only` fit one line, and everything outside `KIT_SLOTS` is refused
  - A kit that is taken out as a whole remembers in `holds` what was still in it, so that nobody gets a new brick for a broken one
  - About 1 customer PC in 9 is one, and `assemble()` uses them only for a wish with `kits`, because the parts of a project arrive one by one. Their shapes are in `tools/parts/kits.py`: `kit <id>` is the open case, `lid <id>` the side panel
- **Cases from Blender.** `models/cases.blend` is packed into `src/casings.js` with `blender --background models/cases.blend --python tools/things.py`. It holds a `shell` and a `side` for each of the seven sizes, named after the numbers of `layout()`, and a `front` for each of the first 26 cases, designed after its name. The fronts of 16 later ones come from `tools/parts/boxes.py`. Shells and sides have the material property `paint`: the game gives them the colour of the case. `drawOutside()` in `models.js` puts them together, and `pieces()` in `crafted.js` hands them over so that they melt into one with what is drawn in code. The inside, the back wall, the sockets on top and the smoked glass are still drawn in code. A new case needs a front, and a shell if its size is new: `test-view.js` says so. A front has to stay outside x = `front`, because the fans are right behind it
- Blender 5.3.1 is in `Downloads\blender-5.3.1` on the user's PC, without an installer. Blender Lab's own MCP server is in `blender-mcp` in the home folder, and `.mcp.json` in this folder registers it (kept out of git by `.git/info/exclude`). It needs a Blender that runs with `--online-mode`, either `--background --online-mode --command blender_mcp`, or the window with the server started in the preferences of the add-on. Plain scripts with `--background --python` work without it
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
- **Rooms** are fittings of kind `room`. A bought room is in `fit.owned`, and in `fit.standing` until its wall is down: ask `isOpen()`. Thirteen PCs is the most: two benches, and twelve places on two shelves. A test goes through every combination of rooms. New rooms must stay within `REACH` in `effects.js`, or sunlight leaks in.
- A visitor can come without a PC: R. does, for his first two orders. Never assume `caller.job.pc.parts.case`.
- `mbs` is how fast a main drive reads. A slower one counts as a weaker part.
- `studio.js` turns cases to the front for their picture, because the front is what tells them apart.
- Things for the desk are parts like any other, in the slots of `DESK_SLOTS`, which need no PC. The `desk` and `keys` jobs have no PC at all, so never assume that a job has a case, a processor or a board.
- A keyboard is a `kb` object of choices. `voice(kb)` turns it into numbers, and `sound.key()` plays them, so the ticket, the words and the sound always agree. `state.desk` is the shop's own keyboard, heard whenever something is typed.
- Sockets are E1, V2, K1, F3 (workstations, which need a `wide` cooler) and A1 (one board and one processor). A processor with `graphics` runs without a card: ask `canDraw(pc)`, never `pc.parts.gpu`.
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
- `createPace()` draws a little smaller, down to 70%, in both qualities, but only when the graphics card itself is too slow. Firefox cannot tell the game how busy the card is, so there it never draws smaller. Instead `hopeless()` times the card on the title screen, and a card that could not reach 28 pictures a second loses high quality, once. Never make that switch during play: every surface is prepared again, which froze Firefox for almost 6 seconds.
- **Dust** goes by `clean()` in `dust.js`, and only there. Its textures are `lint`, `fur`, `web` and `crust`: `film` and `grime` were taken already, by a cinema poster and the old windows
- `boot(pc)` says what a player sees when they press power, in the order a real PC would fail. Two faults that one repair can swap must not share their words: taking the cooler off for paste also unplugs it, and with one text for both, the paste seemed to do nothing.
- The side panel comes on and off with the power on, dust can be blown out, and the front can come off. Any other work inside a PC switches it off.
- Five PCs fit in a new shop. The shelf and the second bench add one each, and the three rooms two each, which makes thirteen. Without the back room there is no place for more than eight, see `maxJobs()`.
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

- **Several reviewers at once can use up the user's limit.** Five of them hit the five-hour limit together on 27 December 2026. Their work was not lost: send each a message after the reset, and it goes on where it stopped. Have them write down every finding as soon as it is proved.
- **Nothing can be drawn before the shadows have been, once.** A picture made earlier is empty and fast, and the console fills with `GL_INVALID_OPERATION`. Look at the console of the real game now and then: no test sees it.
- **`ui.busy` locks the bench.** Whatever sets it has to clear it on every way out. Buttons that work meanwhile are listed by name in the click handler of `main.js`.
- **Keys go to every listener.** Something that uses E or Esc for itself must call `stopImmediatePropagation()`, or the player steps back from the bench as well.
- **A `//` comment swallowing code** when lines are joined by a script. It broke the game twice and a test once. Inside a line use `/* */`. Rebuild and look at the game after scripted edits.
- **Never dispose of a material when a PC is drawn again.** When the last material that uses a shader goes, three.js throws the shader away, and the next click waits about a quarter of a second for a new one. This was the lag at every action.
- **Two faces at the same height flicker.** The vents were level with the lid.
- **The browser pane sometimes pauses for exactly one second.** That is not the game. Time the work on the page's own thread instead.
- **`effects.js` patches three.js's own shadow code.** A test fails if an update of three.js drops the patch.
- **Graphics drivers often run both sides of a short `if`.** In shaders, skip work with loops of varying length instead.
- **Shadow map size matters more than sample count.** Going from 4096 to 2048 took full HD from 45 to 61 frames a second.
- **`REACH` in `effects.js` must cover both shops**, or sunlight leaks on to walls.
- **Tests use seeded dice.** Adding a random call shifts every later result, so an unrelated test may fail. Check whether the test or the game is wrong before changing either. It can also fail only now and then: run that part 18 times, and count how often the thing really happens, in the old version too. That is how a test that wanted all ten causes of a `complaint` in 150 draws was found to be at fault, and not the game.
- **Lightning struck a test.** On a rare stormy night the PC on the bench loses its power supply if it is plugged in, and the robot used to leave it there for the night. `loopfix: Seen starting up properly` then failed now and then. Now the robot puts it on the shelf first.
- **Long shell commands with inline code** can be blocked by the safety check. Write a script file and run that.
- **Small cases need testing by shape.** Run `node test-view.js sizes` after touching any part's size, a case or `layout.js`.
- **`makeJob()` may return another type** when nothing suits. A test that needs one type must ask again until it gets it.
- **Check the name of a new field in `parts.js` against every kind of part.** `block` already meant headphones that keep the world out, and using it for water blocks as well broke desk jobs.
- **Asking for a part that no level has yet can take seconds.** `assemble()` gives up at once when a wish cannot be met. Keep it that way, or the tests take twice as long.
- **Tall coolers sit beside the memory.** On ITX boards there are 56 mm from the middle of the processor to the first stick, and the case wall is close on the other side.
- **Numbers in a research note can be wrong.** Test a claim about the models on the models: two were tested that way, and both happened to be right.
- **`cd` into another folder stays for the next command** in the shell. Come back, or use paths.

- **A new kind of job moves the dice of every test after it.** The melted plug made `test-view.js` run into the Hen House, whose drive nobody could reach: a real fault, known and left alone for days. Look for the fault before you change the test.
- **`test-apps.js` failed once on 28 December 2026 and the message was lost.** Since then it passed more than twenty times in a row, and 3,600 shops with every tool showed nothing. The gear in that test rolls real dice (`fitOut()` without `rng`). If it fails again, keep the whole output.
- **`monkey.mjs` presses buttons of an earlier screen,** because its page keeps old text. `kbtab`, `kbpick`, and `finish` on the title screen are false alarms for that reason.
- **A list that is drawn again jumps to the top,** unless it has a `data-scroll` and is drawn through `redraw()`.
- **Focus on something hidden does nothing,** and no error says so. That is why Enter never opened the next day.
- **Whoever captures the mouse gets the click.** Give `setPointerCapture()` to the smallest thing that needs it.
- **A ticket must not give the answer away.** Read the checklist of a new job as a player who knows nothing.
- **`tools/hand.mjs` can turn a face inside out,** which shows as a dark crack. `test-view.js` counts them.

## Where things stand

This is how the game grew, oldest first. The newest work is at the top of this file. All of it is built and passes its tests: water loops with flow, rooms to break through to, lights and styles, the upgrade tree, counter customers, reputation and an ending, working desktops, free build with photos, shop files, special days and the shop next door.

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

**Last on that day:** the comparison of all 238 models with real hardware, and then the fixes from it.

The details of 4 to 7 in the first list were Claude's own choice: the user said to finish everything. As far as we know they have played nothing that was built after `e93325c`, but all of it is public now, so other players can reach it. The names Observatory and Firefly are real products, so do not use them.

**After stage 2, the shop front, 26 December 2026:** pacing did not change: about 3.0, 5.1 and 8.5 hours. Looking straight at the new windows takes about 15% longer to draw on the slow test chip, and everything else the same. It was looked at in high quality and in compatibility mode, by pictures only. Never checked: the pavement by a real person, a phone, Firefox, and rain seen from outside.

**After stage 1 of the bench, 26 December 2026:** the ending comes after about 3.0, 5.2 and 8.4 hours for the same three players, 5% later, because every PC has to be plugged in. Drawing the bench takes about 9% longer on the slow test chip, and the room the same. Never checked: the new bench by a real person, on a phone, in Firefox or in compatibility mode, and nobody has listened to the sounds of the plugs.

**Pacing, from simulated players:** the ending comes after about 3.4 hours for a quick player, 5.2 for an average one and 8.4 for a new one, measured on 28 December 2026 with five places in the shop. It was not measured again with the melted plug, which is one kind of job among 72. The published version takes 2.9, 4.9 and 8.0. Those hours rest on guessed move times. Nobody runs out of money. `reports/Pacing report.md` is older than most of the game.

**Looked into on 27 December 2026:** `tools/wreck.mjs` listed 76 kinds of trouble. Nobody could get stuck in any of them: the tool did not know that the board of a mini PC leaves with its case, and that a drive team really loses its files when a second drive comes out. It knows both now. One fault was real: the cooler and the brick that went out with the case came back as nobody's, so they could be sold. Now the case keeps the parts themselves (`holds` in `rules.js`), as a twin power supply does with its halves. `tools/monkey.mjs` was behind the times as well: it could not make pictures for the guides, and it pressed the key of the notebook that is gone. Both end with an error now when they find something. Errors about `kb` in `monkey.mjs` are the false alarm explained at its top.

**Never checked:**
- Freezes that remain: 0.8 seconds the first time the room planner opens, and about 0.4 seconds on the first click or key press, when the sound starts
- The hammer, the bubbles, the flow and the prices of the rooms, by a real person. The new sounds: nobody has listened to them
- Pressing parts in, by a real person, as far as we know
- Everything built after the user's last notes on 28 December 2026, by a real person: the hands made anew, changing the mode during the start, the melted plug
- The melted plug on the screen: the ticket, the text under Cables and "Look closer" were seen in the real game. The picture of its page in the guides, the guide card during that job, and the plug in slim cases were not. In some small cases the card hides the brown plug, and only the text tells
- The stories, by any reader but Claude, and the songs by any ear
- How fast the game draws with the new hands (6,300 faces each) and the new dust, on the slow chip
- The guide card that finds its own place, on a phone and in Firefox
- The guides: nobody has followed all 94 pages step by step, or looked for them while stuck. The 135 items: about ten of their jobs were looked at in the real game, and the rest only played by the robot. Phones and Firefox since the Blender models, the guides and the speedups
- A real person playing from day 1 to the ending. This is the biggest gap. The user has played the early days several times, but as far as we know not the later jobs, prices or minigames
- Smoothness on the user's own screen since the last fixes, and opening a box by holding the mouse button. The second passes an automated test
- Whether the sounds and music are pleasant, the keyboards above all. They were only measured
- Safari, very old graphics cards, a real phone. Firefox 162 was tested on 26 December on this PC's Intel graphics: 15 of 15 steps, 60 pictures a second in normal quality. That was before the new models. Mouse capture there was not
- The new models on a slow graphics chip or in Firefox. In compatibility mode only the title screen was looked at
- The front fans while they turn, now that they blow in, and the edges of the glowing names on cards from close up in normal quality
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

## How the last large jobs were agreed

**The bench and the shop front,** agreed with the user on 26 December 2026 in three rounds of questions. Both stages are built. The user has worked at the bench since then. Whether they have seen the shop front is not known.

Stage 1, the bench. How it works is under "How it fits together":
- The PC turns round with a button and a key. The back has real ports. They depend on the board, and a graphics card has its own sockets for a screen
- Players plug in every wire on the back: power, screen, keyboard and mouse, and network or speakers when the job is about those. Wires come off by themselves when the PC leaves the bench
- Nobody says what is wrong. Without power nothing happens, a screen on the board stays black when there is a graphics card, and without keyboard and mouse the screen cannot be used
- A dock, about $250 at level 3, plugs in power, screen, keyboard and mouse in one click. Network and speakers stay by hand
- A real screen on an arm at the back of the bench, to one side, with a keyboard and mouse in front. It replaces the test screen in the side panel
- Screws that are taken out lie in a tray on the bench. New parts bring their own. What is left in the tray is a clue, and goes when the PC leaves
- A lamp that switches, a power strip, drawers, a worn mat, R.'s mug and a radio that switches the music
- The wires lie in plain sight. No pop-up. (A sticky note about them is gone again)

Stage 2, the shop:
- Windows from floor to ceiling beside the door, old and half covered at first. The room keeps its size and the shelf moves. The small window on the other side stays
- Two upgrades: clean up the front (about $300, level 2), then lights and room for two PCs ($1,800, level 4) in place of the old `window`. Whoever has `window` gets both, and their PCs move
- A display with fixed spots, about two large and six small: PCs, parts, keyboards and headphones from the storeroom, and cheap decorations. Small things add a little appeal, up to a limit. Nothing is sold from it. Customers' own parts cannot go in
- The door leads out to a strip of pavement. An Open/Closed sign on the door ends the day, and still asks first
- A sign with a name, colours, lettering and light. Free to change, outside or in the room planner. R.'s old sign hangs there first, and the game asks for a name when the front is cleaned up. The name is also used in the newspaper, on receipts and in some mails

For both: everything is unlocked in free build, old shops keep all they have, thin cases get ports too, one button plugs in everything on a phone, all objects are made in code, and pacing is measured after each stage. Tell the user before changing prices.

Agreed with the user, to be built in stages they can play one by one. Stage 1 (sizes) is done. The research is in `reports/Small PC builds and water loops.md`; Reddit could not be read for it.

**Stage 2, new kinds of parts,** is built: see above. The rule agreed with the user is that parts for work need a real trade-off, and that for cases, fans, lights and cables looks are reason enough.

For another kind of part, start in `SLOTS` (`rules.js`) and `layout.js`, then `models.js`. Each needs a job that asks for it, and moves for the robot

**Stage 3, water loops from separate parts,** and **stage 4, bending hard tube,** are built. Left out on purpose: an air test before filling, blocks sold apart from their graphics card, loops in cases smaller than ATX, and a cut-and-smooth step in the bending.

**Small things worth doing on the way**
- Lower ITX towers, with the power supply in front of the board instead of under it. That moves every slot in `layout.js`. Not agreed yet
- With an ITX board in an ATX case, the tubes of the Tidepool kit miss its block: `PORTS` in `models.js` is written for larger boards. Loops from separate parts do follow the board
- `test-scene.js` starts the real `scene.js` with a pretend graphics card and counts what it draws. It cannot tell whether the picture looks right
- `test-main.js` starts `main.js` on a stand-in page and plays a first day, then tries free build, shop files, the counter and damaged saves. It also starts a customer's PC, scans it, runs FrameMark and builds a keyboard. Copying files back, the tuner and the soldering of a whole part are only tested in the rules

## Ideas not started

1. The open points in "The lists"
2. Comfort settings: changeable keys, and help for colour-blind players on light jobs. Larger text is there
3. More detailed people and furniture
4. An itch.io page. The user would have to create the account

Avoid more apps and multiplayer: the first are ahead of the rest of the game, and the second does not suit it.

## Other files

- `reports/`: the code review, the pacing report, before and after pictures of the lighting (`reports/Lighting before and after.jpg`), and five pieces of research: small PCs and water loops; growing shops, glow and cooling; the models against real hardware; speciality hardware, with all 135 items; and hands holding tools.
- `models/`: `shop.blend`, `cases.blend`, `parts.blend` and `hands.blend`. The last two are made by scripts, which overwrite them.
- `research_notes/`: the notes behind that research, with sources.
- `Desktop\Transit Tycoon` is a different game. Its `reports/` and `research_notes/` folders hold the research on PC building and part design used here. They are untracked there.
- `Desktop\PC Shop Prototype` is an early throwaway.
