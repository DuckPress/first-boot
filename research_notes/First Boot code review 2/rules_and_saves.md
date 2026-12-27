# First Boot: rules, saves and money

All proofs are scripts in `(scratch folder)/review-rules`. Line numbers are those of the working copy of 27 December 2026. Every fix below was applied to a copy (`fix/`, by `patch.mjs` and `patch2.mjs`). On that copy all 26 shares of `test.js`, `test-apps.js` and `test-main.js` pass, and the proofs show the right result. `test-view.js` and `test-scene.js` were not run. No project file was changed except this one.

## Can money, parts or a customer's belongings be gained or lost wrongly?

### Takeaway
Yes, in six ways. Two of them are endless or large. The ledger itself is right: every dollar goes through pay().

### Cited Findings

**2. Endless money from the power supply in two halves (serious).** A new twins900 costs $420 and brings two new halfbricks worth $160 each. Take the halves out and sell all three: $592. One round made +$162 after $10 for delivery, at level 8, as often as you like. The same with mini PC cases: teatray +$9, trivet +$10, lump and bentoe +$1. In a used PC the same supply counts as $740, so fitting one gains about $83 with Restorer. — `src/jobs.js:164-165` (priceOf, partsCost), `src/rules.js:571`; proof `p1.mjs` A and B, `data.mjs`

In `src/jobs.js`, replace
```js
export const priceOf = (item) => (item.kb ? KB.costOf(item.kb) : PARTS[item.id].price);
```
with
```js
// What is missing from a mini PC, or from a power supply in two halves, whose price covers everything that came inside.
const lacks = (id, inside) => Object.entries(PARTS[id].kit || (PARTS[id].twin ? { half1: 'halfbrick', half2: 'halfbrick' } : {})).reduce((sum, [s, x]) => sum + (inside[s] ? 0 : PARTS[x].price), 0);
export const priceOf = (item) => { const inside = item.holds || item.halves; return item.kb ? KB.costOf(item.kb) : PARTS[item.id].price - (inside && !Array.isArray(inside) ? lacks(item.id, inside) : 0); };
```

In `src/jobs.js`, replace
```js
(pc.parts[s] && part(pc, 'case')?.kit?.[s] !== pc.parts[s].id ? priceOf(pc.parts[s]) : 0), 0);
```
with
```js
(pc.parts[s] && !HALVES.includes(s) && part(pc, 'case')?.kit?.[s] !== pc.parts[s].id ? priceOf(pc.parts[s]) : 0), 0) - (part(pc, 'psu')?.twin ? lacks(pc.parts.psu.id, pc.parts) : 0);
```

**5. “It cannot be done” lets the player keep the customer's parts (serious).** On a `soldered` job: take out the drive, the cooler and the power brick, press “It cannot be done”. Paid $25, five stars, and $173 of parts are now yours. Giving up charges for them, refuse() does not. — `src/rules.js:1373-1379`; proof `p1.mjs` D

In `src/rules.js`, replace
```js
if (n >= 0) state.display.splice(n, 1);
```
with
```js
if (n >= 0) state.display.splice(n, 1);
  pay(state, -missingParts(job), `Parts missing from the PC of ${job.name}`, 'jobs');
```

In `src/main.js`, replace
```js
const other = n < 0 ? null : state.display[n];
```
with
```js
const other = n < 0 ? null : state.display[n]; const owed = R.missingParts(j);
```

In `src/main.js`, replace
```js
they will hear that from somebody else.</p>`,
```
with
```js
they will hear that from somebody else.</p>${owed ? `<p class="bad">Parts are missing from the PC. You will be charged ${money(owed)} for them.</p>` : ''}`,
```

**6. A desk repair does not notice that the customer's things are gone (serious).** On a `deskfix` job with a panorama screen ($1,250) on an arm ($260): take both, put down a placemat, switch it on, send it back. Five stars, and $1,510 of their things are yours. An honest player can also forget the arm on the mat without a word. checklist() returns before “No part swapped for a weaker one”. — `src/jobs.js:593`; proof `p1.mjs` E

In `src/jobs.js`, replace
```js
  if (goalsWithoutPc(job)) return list; // there is no PC to look at
```
with
```js
  if (goalsWithoutPc(job)) { if (Object.keys(before).length) must('Everything they brought is still here', Object.keys(before).every((s) => pc.parts[s]?.id === before[s])); return list; } // there is no PC to look at
```

**4. Breaking up a mini PC of your own makes parts from nothing (medium).** The case, the brick and the cooler land in the stock one by one, and the case has no `holds`. Fitted again, it opens like a new one: a second brick, board, chip and cooler. A dead brick comes back alive. The loose board and chip can never be used. Same for a twins900. Any level from 2 on. — `src/rules.js:1364`; proof `p1.mjs` C

In `src/rules.js`, replace
```js
  if (allYours(job)) state.items.push(...Object.values(job.pc.parts).map(loose));
```
with
```js
  if (allYours(job)) state.items.push(...breakUp(job.pc.parts));
```

In `src/rules.js`, replace
```js
// The way out of a job you cannot afford
```
with
```js
// What came as one thing stays one thing: a mini PC with its kit, and a power supply with its halves.
function breakUp({ ...parts }) {
  const tuck = (slot, name, inside) => { parts[slot] = { ...parts[slot], [name]: Object.fromEntries(inside.map((s) => [s, parts[s]])) }; for (const s of inside) delete parts[s]; };
  const kit = PARTS[parts.case?.id]?.kit; if (kit) tuck('case', 'holds', Object.keys(kit).filter((s) => parts[s]?.id === kit[s]));
  if (PARTS[parts.psu?.id]?.twin) tuck('psu', 'halves', HALVES.filter((h) => parts[h]));
  return Object.values(parts).map(loose);
}
// The way out of a job you cannot afford
```

(The anchor of the second one is the start of the comment line above giveUp().)

**8. Giving up a mini PC charges for its inside twice (small).** Once the kit is out in one piece, a PC worth $207 costs $246: the case, whose price covers the kit, and the brick and cooler again. — `src/rules.js:1351-1355`; proof `p1.mjs` G

In `src/rules.js`, replace
```js
  return [...new Set(SLOT_IDS.map((s) => SLOTS[s].type))].reduce(
```
with
```js
  const whole = (slot) => pc.parts[slot]?.id !== before[slot] && PARTS[before[slot]]; // it went out in one piece, and its price covers what was inside
  const inside = (s) => whole('case')?.kit?.[s] === before[s] || (HALVES.includes(s) && whole('psu')?.twin);
  return [...new Set(SLOT_IDS.map((s) => SLOTS[s].type))].reduce(
```

In `src/rules.js`, replace
```js
worth(type, (s) => before[s])
```
with
```js
worth(type, (s) => !inside(s) && before[s])
```

**9. Halves of a customer's supply stay the customer's for ever (small).** Give up a `beeping` job while its supply lies in your stock. It is yours then, but its halves keep `from`. Fitted and taken out again, a half cannot be sold or fitted, and the message reads “That belongs to .” with no name. Loading the shop heals it. Mini PCs have this right already. — `src/rules.js:571`; proof `p3.mjs`

In `src/rules.js`, replace
```js
if (x) pc.parts[h] = x; }
```
with
```js
if (x) pc.parts[h] = x; if (x && !ownerOf(held)) { delete x.keep; delete x.from; } }
```

**7. Three counts become NaN (no effect today).** The first copy, hotspot or sleeper job sets `tally.copy` and so on to NaN, because newName() lists only five of the eight kinds with gear. Nothing reads them. — `src/rules.js:1301`; proof `p1.mjs` F, `soak.mjs`

In `src/rules.js`, replace
```js
tally[done.type] += 1;
```
with
```js
tally[done.type] = (tally[done.type] || 0) + 1;
```

### Inferences
- A used PC can be sold with dead extras in it: a dead cellar4 drive brings $18 loose and $45 inside a used PC, because resale() never looks at `broken` (`src/rules.js:1221`, `p3.mjs`). That may be intended. Ask the owner before changing it.
- Lightning, giving up, late jobs, orders, boxes, projects, the shelf and the display kept their books in the long random run.

### Gaps
- None for these paths.

## What happens at the edges of the day, in relaxed mode, with a full shelf?

### Takeaway
No crash and no soft lock was found. Three things go wrong: relaxed drive teams, liquid metal, and offers that vanish. One is only an inconsistency in a power cut.

### Cited Findings

**10. In a relaxed shop a new drive in a team stays amber until the next day (medium).** teamChanged() sets “one minute from now” there, but `main.js` only calls passTime() when the shop is not relaxed. So `redlight` and `slowteam` jobs cannot be finished on the day, and nothing says why. The same holds for the tape machine. — `src/main.js:737`, `src/special.js` teamChanged, `src/rules.js:610`; proof `p2.mjs` 2

In `src/main.js`, replace
```js
  if (!state.relaxed) for (const name of R.passTime(state))
```
with
```js
  for (const name of R.passTime(state))
```

**11. Liquid metal on bare aluminium kills the PC without a word (medium).** power() works out what to show with R.start(), and then calls R.pressPower(), which ruins the cooler. The result of the second is thrown away: green light, the good sound, no text, and the PC is off. The words about wet coins only come at the next press. — `src/main.js:937` and `954`, `src/rules.js:627`; proof `p2.mjs` 3 for the two results; that main.js drops the second was read, not played

In `src/main.js`, replace
```js
  const result = R.start(pc); const seen
```
with
```js
  let result = R.start(pc); const seen
```

In `src/main.js`, replace
```js
  R.pressPower(pc);
```
with
```js
  result = R.pressPower(pc); // one warm minute can change the answer
```

**12. A project offer can be pushed out of the mail (small).** post() keeps the last 30 mails, and every order brings a receipt. After 30 orders within its three days the offer is gone, although it still stands. — `src/rules.js:873`; proof `p2.mjs` 1, fix proved by `p4.mjs`

In `src/rules.js`, replace
```js
  state.mails = [...state.mails, { id: state.nextId++, day: state.day, kind, from, subject, text, read: false, ...more }].slice(-30);
```
with
```js
  const all = [...state.mails, { id: state.nextId++, day: state.day, kind, from, subject, text, read: false, ...more }];
  state.mails = all.filter((m, i) => i >= all.length - 30 || standing(state, m)); // an offer waits its three days, however many receipts come in
```

**13. Desk things work in a power cut (small).** “Switch everything on” has no check for the power, unlike the PC, the iron, the rig, the copier and the clip. A deskfix job can be finished in the dark. — `src/main.js:1119`; read, not played

In `src/main.js`, replace
```js
  trydesk() { ui.trial
```
with
```js
  trydesk() { if (R.powerOut(state)) return toast('Nothing on the desk does anything. There is no electricity.'); ui.trial
```

### Inferences
- A rescue drive that is still being read and is put back into the PC before closing is not finished overnight, because endDay() only looks at the stock. At worst it costs one more day (`p2.mjs` 7). Not worth code.
- A rush customer who came before 10:30 and waits past 12:00 can only be told no: “Too late for that one”. Rare. Not worth code.

### Gaps
- Real play with a clock was not tried, only the rules and `test-main.js`.

## Do upgradeSave, dropUnknown and fromFile cope with old, partial and hostile files?

### Takeaway
Shops in the browser open well from every version tried. Shop files do not: every file from the published game is refused.

### Cited Findings

**1. No shop file from the published version opens (serious, one line).** `brews` was added to the state with the storms (887207d). fromFile() compares kinds before upgradeSave() fills in what is missing, so a file without it is refused with “It is not a First Boot shop, or it has been damaged”. 0 of 8 files opened from 503e4ec, which everybody else plays, and from every older version that could write files. With the fix 8 of 8 open from all 39 versions with files. The same shops opened normally as a save. — `src/rules.js:843`; proof `ff.mjs`, `ff_fix.mjs`

In `src/rules.js`, replace
```js
shop.recent ??= []; //
```
with
```js
shop.recent ??= []; shop.brews ??= false; //
```

A test worth adding: take `toFile(newGame())`, delete `brews`, `front`, `boxes`, `later` and `recent`, and expect fromFile() to open it.

- Saves from 13 versions, from the first commit to 887207d, opened with every job kept (up to 105 each), and the robot finished every one of those jobs with today's rules. No part has ever left the game. — `hist.mjs`
- About 1,000 files with one value changed at random: about half were refused. Two edits passed and stopped the shop later: `xp` below 0, and a `nextId` that is not a whole number. Only somebody who edits the file by hand gets there. — `fuzz.mjs`

### Inferences
- None.

### Gaps
- Files with several wrong values at once were not tried, nor what the 3D view does with them.

## Which code is never used, or does the same as something else?

### Takeaway
Almost nothing. No function or constant in these files is unused.

### Cited Findings
- Exported, but used only inside their own file: `cableName`, `isCardWire`, `farOff`, `RADIATOR_AT`, `purseOf` (rules.js), `windy` (special.js), `idsFor` (jobs.js). The word `export` can go; nothing changes for a player. Eleven more are exported only for tests and tools, which is fine. — `exp.mjs`
- `src/rules.js:624`: the last `.replace('A picture appears.', '')` never does anything, because the first replace has already taken the only one. Read, not run.
- `pacing.js` never buys the copier, the heat camera or the waker (its list in improve()), so the jobs copy, hotspot and sleeper are missing from the measured pace. Not a fault for players. Read, not run.

### Inferences
- None.

### Gaps
- None.

## What was checked and is fine
- 1,100 random shop days in each of two runs, over 8,000 jobs, with giving up, refusing, projects, used PCs, the window, half-dismantled PCs, storms, both modes: no crash, no money outside the ledger, no job number twice, never more PCs than places, and every shop came back the same from its own file (`soak.mjs`). The ending was reached.
- 160 project offers built in full (`contract.mjs`).
- 236,588 calls of suits() and whyNowhere() on half-built PCs without an error (`p2.mjs` 6).
- Every wire has a socket in every case, board and card that go together (`p2.mjs` 5).

## What was read
- Completely: rules.js, contracts.js, goals.js, days.js, fittings.js, frontage.js, tree.js, desk.js, special.js, ports.js, solder.js, pacing.js, robot.js.
- In parts: jobs.js and oddjobs.js (long lines cut at about 1,000 characters), main.js (the parts that call the rules), cables.js, test.js.
- Not read: the letters in people.js, loop.js, style.js, layout.js, and everything that draws. Pacing was not run.
