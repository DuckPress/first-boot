# The review found about 50 faults, and nearly all are fixed

27 December 2026. Five reviewers read the code at the same time, each in one area, after a first pass over the riskiest parts. They proved what they found with small scripts. Every fix was read before it went in, and tested afterwards. The full lists, with proofs and exact code, are in `research_notes/First Boot code review 2/`.

## What a player would have noticed

| Fault | Now |
|---|---|
| On slow graphics cards the game never switched to normal quality by itself: it timed an empty picture | It times the real one |
| Shop files saved from the published version did not open | They open |
| With the new guide on, ordering a part broke the page | It leads through the shop as far as the basket |
| The view jumped while a part was pressed in, and at every power-on | It stays still, and glides |
| A power supply could be bought, taken apart and sold for a profit, for ever | In pieces it is worth no more than whole |
| “It cannot be done” let you keep the customer's parts, and desk repairs did not miss a screen that stayed behind | You are told, and pay for them |
| Rarely, at level 9 or 10, a job needed a cooler that no shop sells | Those parts no longer break |
| The guide sent good parts back because it had planned others, and promised every tick while dust still cost a star | It checks whether the PC would do, and mentions the dust |
| Closing time never came while a part hung over its slot | The part is put down, and the day ends |
| Arrow keys at the bench stopped working after pressing a part in with Space | They work |
| Some letters asked for something that was already there, or were paid far too much | Fixed |
| PCs on your own stands had dark lights in compatibility mode | They shine |

## What only shows underneath

- Eight of thirteen deliberate breaks were not noticed by the tests. Saving when the game closes, two windows with one shop, closing time and the order button were not tested at all. They are now.
- Two cases had parts sticking out by 5 to 14 mm, because the size test skipped them without a word.
- Little was redundant: a few unused imports, one call to a function that does not exist, and two copies of the same helper.
- Ten statements in the handover were out of date, and are corrected.

## What is left

- For you to decide: a dead drive counts at full value inside a used PC. With reduced motion, the hammer still swings in full.
- Suspected, and not checked in a real browser: Enter may not open the next day until the button has faded in; double clicking a window's title bar on the shop computer may not enlarge it; in narrow windows the guide's card covers part of the ticket.
- The Blender files hold the name of a folder on this PC, with your Windows user name. They are not published yet.

## What nobody looked at

A phone, Safari, a screen reader, and the sounds. The longest lines of `models.js`, `street.js` and `parts.js` were only read in part, though all of them are tested. Nobody has played the whole game since these changes.
