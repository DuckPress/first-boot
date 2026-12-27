# Jobs, parts and the guide

Review of 27 December 2026. Sources are the files on this PC. Scripts and fixed copy: `(scratch folder)/review-jobs` (called S below). `S/edits.py` holds every fix as exact old and new text, `S/fix` a copy of `src` with all of them in it. No file of the project was changed.

How bad: **high** stops or crashes something, **medium** gives wrong advice or wrong money, **low** is a wrong word or a rare case.

| No. | Fault | Where | How bad | Fix |
|---|---|---|---|---|
| 1 | The guide crashes the game: `nextMove()` returns null | coach.js 36-111, main.js 664-668 | high | A |
| 2 | The dead part is a cooler that nobody sells: job impossible | jobs.js 152, 227 | high, rare | K |
| 3 | The guide does not accept a part that is as good as the plan's: buy another, take the good one out | coach.js 58 | medium | C |
| 4 | One memory stick put back in the other slot: the guide says to buy a second | coach.js 58 | medium | C |
| 5 | “Every line on the ticket is ticked”, and one is not | coach.js 20, 108-110 | medium | F |
| 6 | A used PC that does not start: “Press Power” for ever | coach.js 102, main.js 664 | medium | E |
| 7 | Case of a mini PC taken out: the guide orders its board and chip, which are not for sale. It also buys a second Trivet cooler | coach.js 54-60 | medium | B |
| 8 | Something of the player's own in the way: “Press Power”, or “close the panel” and “open the panel”, for ever | coach.js 42-47, 86, 102 | medium, rare | A, D, E |
| 9 | The heading and the page on the guide's card are about something else | coach.js 32 | medium | G |
| 10 | A studio PC paid as if it needed a rack case for $2,800, a living room PC with a filing cabinet | jobs.js 69, 448, 484 | medium | L |
| 11 | Guide page: “Drain the loop”, where it cannot be drained | guides.js, page `crust` | medium | Q |
| 12 | Guide page: the old network box passes 1,000. It passes 100 | guides.js, page `net` | low | Q |
| 13 | Guide page: the dock comes from the parts shop. It is in the room planner | guides.js, page `nokeys` | low | Q |
| 14 | The card for help from far away works without a network cable, against its guide page | rules.js 394 | low | R |
| 15 | A second fast network card for somebody who has one | oddjobs.js 37, 41 | low | N |
| 16 | A “second drive for photos” is planned as the drive that stays asleep | jobs.js 203 | low to medium | M |
| 17 | After turning memory the right way, the note still says that the notch is on the other side | pressing.js 23 | low | P |
| 18 | “Small white box” about the Beehive, which is brass | people.js 587 | low | O |
| 19 | The rescue rig: “The new drive is being filled. That takes a few hours” | coach.js 23, 77 | low | I |
| 20 | A loop that is a few degrees too warm because of its bubbles: “something special”, where a night helps | coach.js 108 | low | H |
| 21 | Dead code: `R.canDrain?.`, and `gives === 'team'` | coach.js 70, jobs.js 20 | tidy up | J, S |

## Can a job be impossible, already done, or contradict itself?

### Takeaway
Nearly never. About 18,000 jobs of all 71 kinds at all levels were made and finished by the robot, all with five stars. One kind of fault makes a job impossible (2), and a few jobs are paid or written wrongly (10, 15, 16, 18).

### Cited Findings
- **2. Impossible job.** At level 9 and 10 a customer can bring a Dovecote or a Beehive with a dead cooler. `dovefan` and `beefan` are `made: true` (specialty.js 67, 71), the shop leaves those out (apps.js 83), and `whyNotFit()` lets no other cooler in. Letter: “My Dovecote fan has died … If you can do me the same cooler”. 6 of 3,454 `replace`, `diagnose` and `double` jobs at those levels. The robot buys by id and never saw it. After the fix 0 of 3,227 — S/cases.mjs number 13, S/jobs1.mjs seed 2
- **10. Money.** `assemble()` lets cases with drawers in whenever a job has a wish about the case. `broadcast` at level 10: 8 of 250 are planned with a Dumb Waiter ($2,800), mean pay $6,148. The ticket does not ask for that case, so a player who fits a Crate ($65) earns about $3,385 in place of $650. `lounge` (“a very small, quiet PC beside the television”) at level 5: 26 of 250 planned as a Filing Cabinet for $480, the case for four server drives. After the fix 0 — S/bays.mjs
- **15. Already there.** 50 of 1,953 `fastnet` jobs and 33 of 1,308 `faraway` jobs come with that very card in the PC. 21 of the `fastnet` ones only need the network cable, and the customer pays $65 for a second card. The other card jobs go through `newCard()`, which checks this — S/cases.mjs number 8
- **16. Sleeping drive.** `archive` picks the Cuckoo's Egg as its plan in 258 of 1,859 jobs from level 5. In 156 of them the shop has no other drive of 14 TB or more. It does not work until pin 3 is taped, so the guide sends a beginner to buy it and then says that something special is left. It can be done, by reading the drive and its guide page — S/cases.mjs number 11
- **18. Letter.** 56 of 300 `soldered` jobs at level 10 say “small white box” about a Beehive (`tones: ['brass']`) — S/cases.mjs number 9
- Nothing found in: jobs finished on arrival (apart from 15, and `complaint` and `stutter` where plugging in is the repair), broken words in letters, deposits larger than the pay, parts above the shop's level, keyboards that cannot be made (all 63 combinations work) — S/jobs1.mjs, S/cases.mjs number 10

### Inferences
- The board Perch M K1 and the Kestrel 3G are sold from level 2, and their DDR5 memory only from level 3. No job asks for them at level 2, so a player can at most buy too early.

### Gaps
- Projects (`contracts.js`) and the orders of R. were only looked at through `assemble()`, not played.

## Does the guide ever crash, loop, or give wrong advice?

### Takeaway
Yes, all of it, though mostly after the player has done something of his own. About 16,000 PCs were played: obeying only, and after up to 6, 40 and 200 random moves with random parts in stock. With all fixes: no crash, no null, no loop and no part that is not for sale, in about 9,000 more, and 2,000 again after the last small edit.

### Cited Findings
- **1. Crash.** A `lounge` order, planned as a Bento E1. The player buys a Pip 3 instead and puts the drive in. `out('case')` then finds nothing to click, `nextMove()` returns null, and `coachStep()` reads `m.kind`. In the real main.js, from a saved shop, “go on”, “walk to the bench” and every button throw `Cannot read properties of null (reading 'kind')`, and so does the drawing loop four times a second. With the guide off nothing happens. Reproduced with S/nulls.mjs and S/mainnull.mjs. The fixed copy runs without an error
- **3. Better part refused.** `storage`, 1 TB or more. The player fits a 2 TB Dash that ticks every line. The guide: “You need a part for this. Order it”, `whippet1000`. Once that has come, it has the Dash taken out — S/cases.mjs number 1
- **4. Other slot.** A PC with one stick in `ram1`. The player takes it out and puts it in `ram2`. It starts. The guide orders a `flux16` — S/cases.mjs number 2
- **5. Ticked.** Of 3,569 PCs finished by obeying, 2,542 went home with “Extra star: leave it free of dust” open, while the card said that every line was ticked. The guide never names the dust, and those players get four stars — S/coach1.mjs 1 0, S/cases.mjs number 3
- **6. Used PCs.** 423 of 500 do not start. The guide says “Press Power, and watch what happens”, before and after, and offers no page, because `pageAbout()` only looks at what the screen said when the job is `vague` — S/flip.mjs, S/coach1.mjs 2 6 (241 loops)
- **7. Not for sale.** Whoever takes the case of a mini PC out gets “order pipb, pipc5” or the same of six other kits (`made: true`). And for a Trivet the guide buys its cooler, although one comes in the kit: $60, and one is left over in stock — S/coach1.mjs 3 40 and 4 200, S/trivet.mjs
- **8. In the way.** A dead stick in a slot that was empty before, or a radiator or fan where another part has to go: the guide does not see it. Also, a PC rebuilt with loose cables that stops at 101 or 102 °C gets “Press Power” for ever, even when only obeying (1 of 1,625 in `score`, `cpu`, `cores` and `case`): two degrees come from the cables, which it never mentions — S/coach1.mjs 4 200, S/dbg2.mjs
- **9. Wrong page.** `pageAbout()` takes the first page that names the kind of job. `cpu`, `score` and `render` get the heading “It cuts out when a game starts”, `rescue` “No boot device found”, `build` “It needs a higher FrameMark score”, `lounge` “It has to be quieter”, `replace` “Nothing. No fans, no lights”, `cores` “A part won't go in”, `desk` “Something on the desk does nothing”, `tuneup` “Full of dust” — S/pages.mjs
- **19.** `rescue`: the rig reads the old drive for 40 minutes, and the card says that the new drive is being filled for a few hours. When the rig is busy with somebody else's drive, the card says to put this one in, which is refused — coach.js 23, 77 against rules.js 680-687 (read, not played)
- **20.** Of about 50 `plumb` jobs played after random moves, 5 ended at “something special” with only the night and the temperature open. The bubbles cost degrees, and are gone after the night — S/c200.txt

### Inferences
- With fix C one call takes up to 0.5 ms, against 0.05 ms before. It runs four times a second.

### Gaps
- “Not enough money”: the guide names a part to order whatever is in the till. The shop then refuses beyond the overdraft of $500. Not counted how often that happens.
- When a second drive of a team has been pulled and the files are lost, the job cannot be finished any more, and the guide shows its page and does not say “give up”.
- For `render` with the Yak 48 Twins (level 9) the guide stops at “something special”. Fix Q adds the line that is missing on its page.

## Are the pages of the guides right?

### Takeaway
Yes, apart from four claims. All 93 pages were read against the rules.

### Cited Findings
- **11.** Page `crust` says “Drain the loop”. Clean only offers that when the coolant is murky (rules.js 504), and in this job it is clear: 0 targets. Taking the part out empties the loop by itself — S/cases.mjs number 4
- **12.** Page `net`: “An old one passes 1,000 and no more”. `cobble` has `passes: 100`, and Devices shows 100 — S/cases.mjs number 6
- **13.** Page `nokeys`: “The dock from the parts shop”. It is a fitting (fittings.js 27), sold in the room planner under Furniture
- **14.** Page `remote`: “The card needs a network cable of its own”, and Devices has “It waits for a network cable”. `linkOf()` only asks for that cable when the kind is `net`, so the card works without it, the ticket is ticked, and the text can never come up — S/cases.mjs number 5
- **17.** Not a page, but the same kind of thing: `turnRound()` leaves the note of the last failed try standing — S/cases.mjs number 7

### Inferences
- Page `gurgle` sends the radiator to the top. In front, fitted properly, also works (`at` becomes `front` and not `low`). Not wrong, only narrower than the rules.

### Gaps
- Names of buttons were compared with main.js. The pictures in `plates.js` were not looked at.

## What is never used?

### Takeaway
Very little: two bits of code and two fields.

### Cited Findings
- **21.** `R.canDrain?.(pc)` in coach.js 70: nothing of that name exists anywhere, so that half of the line never runs. `gives === 'team'` in `idsFor()`: nobody calls it with `team`
- `form` on 14 mice and `handle` on the Satchel (parts.js) are read by no source, tool or test
- The Piglet 8 card (`gives: 'team'`, $190, level 7) does nothing but show a line in Devices. No rule about drive teams looks at it, and no job asks for it. That may be meant
- Every export of the files in this area is used somewhere

### Inferences
- None

### Gaps
- None

## The fixes

### Takeaway
All were made together in a copy, and the copy passes `test.js` (26 of 26 shares), `test-apps.js` and `test-main.js`. `test-view.js`, `test-scene.js`, `pacing.js` and the two shakers were not run on it.

### Cited Findings
- D needs C, because it uses its `fine`. All the others stand by themselves
- C is the largest. It asks whether the PC would pass as it stands, once everything is plugged in, and leaves the player's parts alone if so
- A alone stops the crash. Its first edit is enough for that, and the other two make the guide know what to do
- R changes a rule: the card for help from far away then needs its cable. The other way is to change the page and leave the rule

### Inferences
- J has to go in after C or before it, not in place of it: `wrong` is still used further down.

### Gaps
- No fix was looked at in the browser.

### The exact edits, by letter

Every `old` occurs exactly once in its file. Made and tested together.

#### Fix A

`src/coach.js`, old:
```js
export function nextMove(state, job, looked = true) {
  const { pc, goals, before } = job;
```
new:
```js
export const nextMove = (state, job, looked = true) => move(state, job, looked) || say('read'); // there is always something to say, or the page would have nothing to show
function move(state, job, looked) {
  const { pc, goals, before } = job;
```

`src/coach.js`, old:
```js
    if (pc.panel.on) { const p
```
new:
```js
    if (pc.panel.on) { const bare = { ...pc, panel: { on: false, screws: [false, false] } }; if (![false, true].some((turned) => R.targets({ ...bare, turned }, mode, held).some(want))) return null; const p
```

`src/coach.js`, old:
```js
  const out = (s) => { const over = R.SLOT_IDS.find((x) => x !== s && R.SLOTS[x].needs === s && pc.parts[x] && !HOT.test(x) && !(s === 'case' && PARTS[pc.parts.case.id].kit?.[x] === pc.parts[x].id)); return over
```
new:
```js
  const out = (s) => { const own = s === 'case' && PARTS[pc.parts.case.id].kit; const over = R.SLOT_IDS.find((x) => x !== s && pc.parts[x] && !R.HALVES.includes(x) && (own ? !R.DESK_SLOTS.includes(x) && own[x] !== pc.parts[x].id : R.SLOTS[x].needs === s)); return over
```

#### Fix B

`src/coach.js`, old:
```js
  const kit = PARTS[plan.case]?.kit; const bad
```
new:
```js
  const bad
```

`src/coach.js`, old:
```js
  const comes = (s) => kit?.[s] === ids[s] && !(s === 'cooler' && !kit.cpu); // it comes with the new case

```
new:
```js
  const kit = pc.parts.case?.id !== ids.case && PARTS[ids.case]?.kit; const comes = (s) => !!kit && kit[s] === ids[s]; // it comes with the case, and leaves with it

```

#### Fix C

`src/coach.js`, old:
```js
  const wrong = R.SLOT_IDS.filter(
```
new:
```js
  // Whoever chose other parts than the plan did, or another slot, may be right as well. So this asks whether the PC would pass once it is put together.
  const passes = (more) => {
    const t = structuredClone(job); const p = t.pc; for (const s of more) { delete p.parts[s]; if (R.whyNotFit(p, ids[s], s)) return false; p.parts[s] = { id: ids[s], broken: false, used: true, screws: [] }; }
    for (const x of Object.values(p.parts)) x.screws.fill(true); for (const s of R.GEAR_SLOTS) if (p.parts[s]) p.parts[s].turn = R.rightTurn(p, s);
    Object.assign(p, { paste: p.paste || true, virus: false, dust: p.dust.map(() => false), panel: { on: true, screws: [true, true] }, tidy: true, routes: undefined, face: goals.face || p.face, steady: R.backedUp(p), joins: R.joinAll(p) });
    for (const c of [...R.neededCables(p), ...R.looseLights(p).map(ledKey)]) p.cables[c] = true; if (R.hasLoop(p)) Object.assign(p.coolant, { level: R.FULL, murky: false, tested: true, air: 0 });
    if (table) R.tryDesk(p); else { R.plugAll(p, true); if (!R.pressPower(p).ok) return false; if (goals.score) R.measure(p); } return R.checklist(t).every((c) => !c.must || c.ok);
  };
  const asPlanned = R.SLOT_IDS.filter(
```

`src/coach.js`, old:
```js
pc.parts[s].until > 1e8 && plan[s]));

```
new:
```js
pc.parts[s].until > 1e8 && plan[s]));
  const gaps = asPlanned.filter((s) => !pc.parts[s] || bad(pc.parts[s])); const fine = passes([]); const wrong = fine ? [] : gaps.length < asPlanned.length && passes(gaps) ? gaps : asPlanned;

```

`src/coach.js`, old:
```js
  for (const s of R.SLOT_IDS) if (pc.parts[s] && plan[s] === null) return out(s);
```
new:
```js
  if (!fine) for (const s of R.SLOT_IDS) if (pc.parts[s] && plan[s] === null) return out(s);
```

`src/coach.js`, old:
```js
import { ROUTED, HOLES, routeOf, bestRoute } from './cables.js';
```
new:
```js
import { ROUTED, HOLES, routeOf, bestRoute } from './cables.js';
import { ledKey } from './style.js';
```

#### Fix D

`src/coach.js`, old:
```js
if (got[s] && !pc.parts[s]) { const p = place(s); if (p) return p; }

```
new:
```js
if (got[s] && !pc.parts[s]) { const p = place(s); if (p) return p; }
  // Something that was never in there, and stands in the way or stops it from starting.
  const extra = Object.keys(ids).length && !fine && R.SLOT_IDS.find((s) => pc.parts[s] && !ids[s] && !(PARTS[ids.case]?.kit?.[s] === pc.parts[s].id)); if (extra && (Object.keys(got).some((s) => !pc.parts[s]) || pc.parts[extra].broken || (table && extra === 'case'))) return out(extra);

```

#### Fix E

`src/coach.js`, old:
```js
if (!pc.on) return step('power', { act: ['power', ''] }); }
  if (pc.verified &&
```
new:
```js
if (!pc.on && looked && R.boot(pc).light === 'heat' && R.neatness(pc) < 1) { const t = tidy(); if (t) return t; } if (!pc.on) return looked && !R.boot(pc).ok ? step('read', { left: [] }) : step('power', { act: ['power', ''] }); }
  if (pc.verified &&
```

`src/coach.js`, old:
```js
(said && job?.vague ? seek(said)[0] : null)
```
new:
```js
(said && (job?.vague || job?.type === 'flip') ? seek(said)[0] : null)
```

`src/main.js`, old:
```js
nextMove(state, j, !j.vague || c.looked === j.id)
```
new:
```js
nextMove(state, j, !(j.vague || j.type === 'flip') || c.looked === j.id)
```

#### Fix F

`src/coach.js`, old:
```js
  if (!pc.panel.on || pc.panel.screws.includes(false)) return
```
new:
```js
  if (!pc.panel.on && pc.dust.includes(true)) return touch('dust', 'clean', null, (t) => t.kind === 'dust'); // that is worth a star, now that it is open
  if (!pc.panel.on || pc.panel.screws.includes(false)) return
```

`src/coach.js`, old:
```js
finish: 'Every line on the ticket is ticked. Send it back.'
```
new:
```js
finish: 'Everything that has to be done is done. Send it back.'
```

#### Fix G

`src/coach.js`, old:
```js
|| PAGES.find((p) => p.jobs.includes(job?.type)) || null;
```
new:
```js
|| PAGES.filter((p) => p.jobs.includes(job?.type)).sort((a, b) => a.jobs.indexOf(job.type) - b.jobs.indexOf(job.type))[0] || null; // the page that is mostly about it
```

`src/guides.js`, old:
```js
weak psu crashes', jobs: ['cpu', 'score', 'render'] }
```
new:
```js
weak psu crashes' }
```

`src/guides.js`, old:
```js
graphics card water', jobs: ['loop', 'plumb'] }
```
new:
```js
graphics card water', jobs: ['plumb', 'loop'] }
```

#### Fix H

`src/coach.js`, old:
```js
left.every((c) => /night on the shelf/.test(c.text))
```
new:
```js
left.some((c) => /night on the shelf/.test(c.text))
```

#### Fix I

`src/coach.js`, old:
```js
filling: 'The new drive is being filled. That takes a few hours in the shop, so do something else.'
```
new:
```js
filling: 'A drive is being read or filled. That takes its time, so do something else in the shop.'
```

`src/coach.js`, old:
```js
files[0].until === undefined) return step('rig',
```
new:
```js
files[0].until === undefined) return state.items.some((i) => R.reading(state, i)) ? step('filling') : step('rig',
```

#### Fix J

`src/coach.js`, old:
```js
((pc.coolant.murky && pc.coolant.level) || (R.canDrain?.(pc) && wrong.some((s) => pc.parts[s] && /^(rad|pump|tank|fits|tube)/.test(s))))) {
```
new:
```js
pc.coolant.murky && pc.coolant.level) {
```

#### Fix K

`src/jobs.js`, old:
```js
pick(['gpu', 'psu', 'ssd', 'cooler'].filter((s) => pc.parts[s]), rng);
```
new:
```js
pick(['gpu', 'psu', 'ssd', 'cooler'].filter((s) => pc.parts[s] && !part(pc, s).made), rng); // nobody sells the fan of some mini PCs
```

`src/jobs.js`, old:
```js
!isFixed(pc, f.slot) && (f.slot
```
new:
```js
!isFixed(pc, f.slot) && !part(pc, f.slot).made && (f.slot
```

#### Fix L

`src/jobs.js`, old:
```js
const small = (p) => sizeOf(p) === 'ITX';
```
new:
```js
const small = (p) => sizeOf(p) === 'ITX' && !p.bays;
```

`src/jobs.js`, old:
```js
case: (p) => sizeOf(p) === 'ATX', board:
```
new:
```js
case: (p) => sizeOf(p) === 'ATX' && !p.bays, board:
```

#### Fix M

`src/jobs.js`, old:
```js
  const options = idsFor(gives, level).map(
```
new:
```js
  const options = idsFor(gives, level).filter((id) => !PARTS[id].asleep).map(
```

#### Fix N

`src/oddjobs.js`, old:
```js
make(pc, level, rng) {
    const slot = cardSpot(pc, 'packhorse'); if (
```
new:
```js
make(pc, level, rng) {
    const slot = cardSpot(pc, 'packhorse'); if (linkOf(pc, 'net').slot || 
```

`src/oddjobs.js`, old:
```js
make(pc) {
    const slot = cardSpot(pc, 'longarm'); if (!CARD_SLOTS.includes(slot) || !withParts
```
new:
```js
make(pc) {
    const slot = cardSpot(pc, 'longarm'); if (linkOf(pc, 'remote').slot || !CARD_SLOTS.includes(slot) || !withParts
```

`src/oddjobs.js`, old:
```js
neededCables, isFixed } from
```
new:
```js
neededCables, isFixed, linkOf } from
```

#### Fix O

`src/people.js`, old:
```js
small white box, you cant miss it
```
new:
```js
small box, you cant miss it
```

#### Fix P

`src/pressing.js`, old:
```js
p.turned = !p.turned; return true; }
```
new:
```js
p.turned = !p.turned; if (isLined(p)) p.note = 'Look at the notch. Hold to press, and let go in the green.'; return true; }
```

#### Fix Q

`src/guides.js`, old:
```js
An old one passes 1,000 and no more.
```
new:
```js
An old one passes 100 and no more.
```

`src/guides.js`, old:
```js
'Drain the loop, and replace that part with one of the same metal as the rest. Fill it and test it.'
```
new:
```js
'Take that part out, which empties the loop, and fit one of the same metal as the rest. Join the tubes, fill it and test it.'
```

`src/guides.js`, old:
```js
The dock from the parts shop puts in
```
new:
```js
The dock from the room planner puts in
```

`src/guides.js`, old:
```js
'A server card without fans needs a fan at the front of the case.'
```
new:
```js
'A card with two chips shows half of its memory at first. Read “One of four drives, or half a card”.', 'A server card without fans needs a fan at the front of the case.'
```

#### Fix R

`src/rules.js`, old:
```js
(kind === 'net' && !at) ? 'bare'
```
new:
```js
(['net', 'remote'].includes(kind) && !at) ? 'bare'
```

#### Fix S

`src/jobs.js`, old:
```js
(!PARTS[id].work || gives === 'team')
```
new:
```js
!PARTS[id].work
```

## What was read, and what was not

### Takeaway
Completely, line by line: jobs.js, oddjobs.js, coach.js, pressing.js, specialty.js, style.js, loop.js, cables.js, layout.js, bending.js, keyboards.js, guides.js, robot.js, desk.js, special.js, and rules.js.

### Cited Findings
- parts.js: the code and all rows, but long rows only up to about 200 characters. Names, slots, kits and levels were checked by script (S/data.mjs)
- client.js, main.js and people.js: only where this area touches them. The letters of everybody were read; those of the regulars only up to about 500 characters for each kind of job

### Inferences
- None

### Gaps
- The positions in layout.js, and how a bend feels, were read and not checked against the models. Nothing was looked at on a screen.
