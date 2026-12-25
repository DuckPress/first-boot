# First Boot code review

Reviewed on 25 December 2026, after the detailed-parts update. Nothing in the code was changed by this review.

**Update, same day:** version control is started, and findings 1 to 13 are fixed, each marked below. Findings 14 to 18 are still open. Line numbers point to the code as reviewed, which is the first commit.

**What this repo does:** First Boot is a first-person PC repair game that runs in a web browser. The rules, the 3D view and the screens are plain JavaScript. The only library shipped with the game is three.js, which draws the 3D. The game saves in the player's own browser, and there is no server.

**Load I assumed:** one player at a time, on a mid-range desktop PC. There are no accounts, no payments and no shared data, so security and heavy traffic matter little here. Losing a player's save, or their trust in the game's economy, matters most.

## How to read this

Every problem below was proven with a real case, by running the game's own rules or by trying it in the browser. The numbers let you say "fix 1, 3 and 5".

| Group | Findings | Meaning |
|---|---|---|
| Must fix (all fixed) | 1 to 3 | Players can cheat, or you or a player can lose work |
| Should fix (all fixed) | 4 to 11 | Wrong or confusing in normal play, or risky without a test |
| Nice to have | 12 to 18 | Small gains and tidying |

## Must fix

1. **Players can strip a customer's PC and keep the parts** (`src/rules.js:774`)
   - **Status:** Fixed. Giving up now charges the new price of any part that is missing, and says so first. The first version of this fix left out parts that arrived broken, which could still be taken and sold; that gap was closed when the upgrade tree was added.
   - **What this is:** "Give up" sends a PC back unfinished. It returns the deposit and costs one star.
   - **Problem:** It never checks what is left inside the PC. I took all 10 parts out of a customer's PC, gave up, and sold them for $446. The only cost was one bad rating, and ratings do not reduce income except from the eight regulars.
   - **Fix:** When giving up, charge the new price of every part in `job.before` that is no longer in the PC. That is about three lines in `giveUp`, plus one test.
   - **If we skip it:** Once players find it, stripping PCs beats honest repair, and the economy stops mattering.

2. **The project has no version history** (the whole folder)
   - **Status:** Done. The first commit is the game as reviewed.
   - **What this is:** Version control (Git) keeps every earlier state of the code, so any change can be undone.
   - **Problem:** `Desktop\PC Workshop` is not a Git repository. The only older copies are two folders in Windows' temporary files, which a cleanup can delete.
   - **Fix:** Run `git init` and make a first commit. A `.gitignore` that skips `node_modules` is already there.
   - **If we skip it:** One bad edit or a deleted folder loses the game, with no way back.

3. **A damaged save stops the game from starting** (`src/main.js:22`, `src/rules.js:658`)
   - **Status:** Fixed. A save that cannot be opened is copied aside, and the player is told. A PC or stock item that uses a removed part is dropped, and the rest of the shop opens.
   - **What this is:** At start-up the game reads the saved shop and updates it to the newest format.
   - **Problem:** Nothing catches an error there. A save without its `market` list fails with "old.market is not iterable", so the title screen shows but no button works. A save that names a part you have since removed loads, then fails as soon as that PC is used ("Cannot read properties of undefined").
   - **Fix:** Wrap the upgrade in a `try`. If it fails, copy the bad save to a second name and offer a new shop. In `upgradeSave`, drop any PC or item whose part id is not in `PARTS`.
   - **If we skip it:** Renaming or removing one part in a future update could lock existing players out for good.

## Should fix

4. **The pause menu says "Your shop is saved" even when it is not** (`src/main.js:18` and `:437`)
   - **Status:** Fixed. The menu says when saving is blocked, and a message appears the first time a save fails.
   - **What this is:** Saving can fail, for example when the browser blocks storage or it is full.
   - **Problem:** The failure is ignored without a word. I blocked saving, opened the pause menu, and it still said the shop was saved.
   - **Fix:** Let `write` return true or false, and show "Saving is blocked in this browser" when it is false.
   - **If we skip it:** A player in a private window can lose hours after being told everything was safe.

5. **Typing in the Effect list triggers game keys** (`src/main.js:546`)
   - **Status:** Fixed. Letters typed in the list stay in the list.
   - **What this is:** The Effect drop-down in the Lights panel can be used with the keyboard, by typing the first letter of a choice.
   - **Problem:** The game listens to every key press, wherever it was typed. With the list selected, pressing E walked me away from the bench. N opens the notebook, and 1 to 4 change the mode and switch the PC off.
   - **Fix:** Add one condition: ignore the key when `e.target` is a `select` or an `input`.
   - **If we skip it:** Keyboard players cannot choose an effect that way.

6. **"Only show what fits" shows parts that do not fit** (`src/rules.js:108`)
   - **Status:** Fixed for light strips. **Correction:** the part about fans was my mistake. The filter asks whether a part fits once the current one is out, and a new fan can always replace a fitted one, so showing it is right.
   - **What this is:** The parts shop can hide everything that will not work in the PC on the bench.
   - **Problem:** Light strips always pass. On a Moss E1 board the filter offers a 5 V strip, though that board has no 5 V plug.
   - **Fix:** Use the existing `whyNoPlug` check.
   - **If we skip it:** Players buy useless parts because the game told them they fit. In real PC-building games, poor filters are a common complaint.

7. **Space checks look at only one memory stick** (`src/rules.js:74` and `:96`)
   - **Status:** Fixed. The taller of the two sticks counts.
   - **What this is:** Tall memory blocks a top radiator, and pushes up the fan on some tower coolers.
   - **Problem:** The check takes the left stick and ignores the right one when both are fitted. A 56 mm stick on the left blocks the radiator. The same stick on the right does not.
   - **Fix:** Use the taller of the two sticks. One small helper, used in both places.
   - **If we skip it:** The same parts fit or do not fit depending on the order, which feels like a bug because it is one.

8. **No test covers the 3D view or the screens** (`test.js`)
   - **Status:** Fixed for the 3D view. `test-view.js` takes PCs apart and rebuilds them, and checks that every click spot exists and that the mouse can reach it, for all 91 parts. The drawing of a PC moved from `scene.js` to `pcview.js` so it can run without a screen. The menus and pages still have no test.
   - **What this is:** `npm test` plays thousands of jobs using the rules only. It never loads `scene.js`, `models.js` or `main.js`.
   - **Problem:** Earlier in this project, thermal paste could not be applied at all because its click spot was missing from the 3D view. Every test passed. The game now logs a message when that happens, but only if somebody plays that exact step with the console open.
   - **Fix:** Add one test that builds each kind of PC, asks the rules what can be clicked, and checks that the 3D view made a click spot for each. three.js can build shapes without a browser. It needs a small stand-in for the drawing canvas.
   - **If we skip it:** The next new part type can ship impossible to fit.

9. **Jobs never end, however late they are** (`src/rules.js:672` and `:743`)
   - **Status:** Fixed. Five days late, the customer takes the PC back. The deposit and the price of any missing part are charged, and the closing summary says so.
   - **What this is:** Customers pay a deposit for parts up front and expect the PC back by a day.
   - **Problem:** Nothing happens after the deadline except lost stars, which stop at one. I took a water loop job, kept its $750 deposit for 40 days, and could still finish it for full pay.
   - **Fix:** After about five days late, have the customer collect the PC: run the same code as giving up, and say so in the closing summary. Do number 1 first, so missing parts are charged too.
   - **If we skip it:** Deadlines are decoration, and deposits work as a free loan.

10. **One fault cannot be seen** (`src/models.js`, `radiatorPlace`)
    - **Status:** Fixed. The fault only happens to 240 and 280 mm radiators.
    - **What this is:** Some customers arrive with a radiator mounted too low. The player should spot it and move it.
    - **Problem:** A 360 mm radiator fills the whole height of the case, so its "low" and normal positions look the same. The only clue is the gurgling text. It is rare: 3 times in 1,500 fault jobs at top level.
    - **Fix:** In `addFaults`, allow this fault only for 240 and 280 mm radiators. One condition.
    - **If we skip it:** A few players will meet a repair that looks right and is wrong.

11. **Two used PCs have the same name on the bench** (`src/rules.js:727`)
   - **Status:** Fixed. The button shows whose PC it was, for example "PC from Jin".
    - **What this is:** Buttons at the top of the job card switch between the PCs in the shop.
    - **Problem:** Every PC you buy is called "Your own". With two of them, both buttons read the same.
    - **Fix:** Use the seller's name, for example "Jin's old PC".
    - **If we skip it:** Players have to guess which is which.

## Nice to have

12. **The basket empties without warning at closing time** (`src/main.js:368`)
    - **Status:** Fixed. The basket is kept overnight, and the Parts shop tab shows how many parts are in it.
    - **What this is:** At 18:00 the day ends, even if you are shopping.
    - **Problem:** Everything in the basket is thrown away, and the summary does not mention it.
    - **Fix:** Leave `basket` out of the list of things that get reset there.
    - **If we skip it:** A small annoyance on a busy day.

13. **Two open windows overwrite each other** (`src/main.js:25`)
    - **Status:** Fixed. Only the window that opened the shop last can save it, and the other one says so. A shop can also be saved to a file and opened again.
    - **What this is:** The game saves every five seconds under one name.
    - **Problem:** With the game open in two tabs, whichever saves last wins, and progress in the other tab is lost. I found this by reading the code and did not stage it.
    - **Fix:** Listen for the browser's `storage` event and pause the older tab with a message.
    - **If we skip it:** Rare, but the player loses real progress.

14. **The radiator's place is worked out from its label** (`src/scene.js:144`)
    - **Status:** Fixed. The drawing looks at `t.rad`.
    - **What this is:** The 3D view decides how to draw a radiator's outline by searching the button text for "at the top" or "at the front".
    - **Problem:** Changing or translating that sentence would break the drawing. The target already carries `t.rad`, which says the same thing.
    - **Fix:** Test `t.rad` instead of the text.
    - **If we skip it:** A harmless wording change breaks liquid coolers.

15. **The same fit check is written twice** (`src/main.js:246` and `:507`)
    - **Status:** Fixed. `whyNowhere` in `rules.js` is the only one.
    - **What this is:** Both lines ask "is there any slot this part can go in, and if not, why?"
    - **Problem:** They must always change together. If one changes, a part could look usable and then refuse to be picked up.
    - **Fix:** One function in `rules.js`, `whyNowhere(pc, id)`, used by both.
    - **If we skip it:** Easy to break by accident later.

16. **Leftover code** (several places)
    - **Status:** Fixed.
    - **What this is:** Small pieces that nothing uses. I searched the whole project for each one.
    - **Problem:** `cost` in `scene.js:528`; the second export of `lighting` and `THEMES` in `rules.js:707`; the `slots` option of `restyle` in `rules.js:347`; the `keep` option in `models.js:18` and `:23`; the unused `low` text in `rules.js:70`; and a loop over a single number in `scene.js:181`.
    - **Fix:** Delete them.
    - **If we skip it:** Nothing breaks. Readers waste a little time.

17. **`rules.js` does three jobs in 807 lines**
    - **What this is:** One file holds how a PC works, how customers' jobs are invented, and how the shop earns money.
    - **Problem:** Adding a job type means working in the middle of the rules for hardware. Most of the growth in this update was in job making.
    - **Fix:** Move the job making (about lines 279 to 598) to `jobs.js`. No behaviour changes, and the tests already cover it.
    - **If we skip it:** It keeps working, and gets harder to change with every job type.

18. **Moving the mouse at the bench costs up to 5 ms** (`src/scene.js:432`)
    - **What this is:** Each mouse movement checks which part is under the pointer, against every triangle of the PC.
    - **Problem:** On the most detailed PC it took 2.6 ms typically and 4.8 ms at worst on this computer. A frame has about 16 ms, so a slower PC may stutter.
    - **Fix:** Check once per drawn frame instead of once per movement. Test the simple click boxes first, and only look at the detailed shapes when none is hit.
    - **If we skip it:** Fine here, possibly rough on older machines.

## What is in good shape

- **The rules are well tested.** The robot player finishes about 10,000 random jobs using only moves a real player has. It covers all 20 kinds of job at every level, and it caught several real mistakes during this update.
- **Making jobs is quick.** The slowest took 19 ms, and starting a new day took 4 ms at worst.
- **Saves are small.** A full inbox at top level came to 12 KB.
- **It runs smoothly here.** I measured 57 frames a second with the most detailed, fully lit PC on the bench.
- **No known security problems** in the shipped library, according to `npm audit`.

## Suggested order when this was written

| Step | Findings | Why first |
|---|---|---|
| 1 | 2 | Protects everything after it, and takes a minute |
| 2 | 1, 3, 4 | Cheating and lost progress |
| 3 | 5, 6, 7, 10, 11 | Small fixes players will notice |
| 4 | 8 | Before adding more part types |
| 5 | 9 | A design choice, so decide how strict customers should be |
| 6 | 12 to 18 | When you are next working in those files |

**Verdict:** healthy for its size. Everything that could lose progress is fixed. What is left is tidying.

**Lean:** about -15 lines, -0 dependencies possible.

**Not checked:** a real phone, other browsers, slower graphics cards, screen readers, and whether the difficulty is right. Opening `index.html` by double-clicking is also untested. The design reference lists brand looks to avoid, but I did not check the invented part names against real products.
