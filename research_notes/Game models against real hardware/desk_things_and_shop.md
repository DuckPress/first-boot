# Desk things, the shop and its tools: the game against real life

How to read these notes:

- **[read]** = the number was read on the linked page (or in the PDF itself). **[search]** = seen only in a search engine's summary of that page. **[code]** = taken from the drawing code. **[general]** = common knowledge with no source found; treat as unconfirmed.
- "Notice?" is always the researcher's opinion. No player was asked.
- Keyboards, mice and headphones are at PC scale: 1 unit = 90 mm.
- **The room has two rival scales.** The measurement file uses 200 mm to the unit, worked out from the player's eye at 8.3 units. But `person.js` says outright that a metre of person is 4.68 units (`TALL`), which is **213.7 mm to the unit**. Room sizes below are given as "at 200 / at 214". Where both miss in the same direction, the finding is safe.
- **Three heights in the measurement file include things standing on the furniture.** The real tops in the code are: bench 769 / 822 mm (not 890, which includes the mug), desk 690 / 737 (not 1295, which includes the monitor), counter 758 / 810 (not 953, which includes the till screen).
- Real products are evidence only.

## Keyboards: size, height, keycaps, gaps and legends

### Takeaway
Footprints are good: 3-8% short, which nobody will see. What gives the boards away is the caps: plain flat blocks with no taper, no dish, no difference between rows, no legends, and gaps about twice as wide as real ones. Full-size boards also have two holes in the number pad.

### Cited Findings

| Detail | Real | Game draws | Difference | Notice? |
|---|---|---|---|---|
| Key pitch | 19.05 mm — [Deskthority](https://deskthority.net/wiki/Keycap_size_by_keyboard) [read] | 18.0 [code] | -1.05 mm, -5.5% | No |
| Cap width at the base | about 18 — [Reddit keycap guide](https://reddit.rtrace.io/r/MechanicalKeyboards/wiki/keycap_guides) [search]; 18.25 measured — [Deskthority forum](https://deskthority.net/viewtopic.php?p=327503) [search] | 16.0 [code] | -2 mm, -11% | Yes, as wide dark gaps |
| Gap between caps at the base | about 1.05 (19.05 less 18; calculated) | 2.0 [code] | +0.95 mm, +90% | Yes |
| Cap height, ordinary | Cherry about 9.3-9.4 and OEM about 11.9 — [Keychron](https://keychron.com/blogs/news/oem-vs-cherry-profile), [Tech Insider](https://tech-insider.org/cherry-vs-oem-vs-sa-keycap-profiles-2026/) [search] | "thin" 6.75, "thick" 7.2 [code] | thin against OEM -5.2 mm, -43%; thick against Cherry -2.1 mm, -23% | Slightly: boards look low |
| Cap height, uniform | DSA about 7.6 — [Keebs For All](https://keebsforall.com/blogs/mechanical-keyboards-101/keycap-profiles-explained-cherry-sa-oem-dsa) and others [search]; one table says 8.4 | "flat" 6.75 [code] | -0.85 mm, -11% | No |
| Cap height, tall | SA about 16.5 — same sources [search] | "tall" 10.8 [code] | -5.7 mm, -35% | Slightly: Harpsichord should tower |
| Row sculpt | Cherry rows about 9.81, 7.85, 7.22, 8.59 mm, tilted -1, 1, 5, 12 degrees — [Keysfusion](https://keysfusion.com/blog/keycap-guides/what-is-cherry-profile/) [read; the page contradicts itself in places] | every row the same height, no tilt [code] | up to 2.6 mm missing | Yes from the side, on the dear boards |
| Cap shape | angled rows with a slight dish on top — [Das Keyboard](https://www.daskeyboard.com/blog/types-of-keycap-profiles/) [search] | straight-sided box, flat top, 1.6 mm rounding [code] | shape | Yes, the main "toy" cue |
| Legends | letters on nearly every cap [general] | none | missing | Yes on office boards; blank caps do exist on enthusiast ones |
| Full size, width x depth | 441.5 x 149 — [Logitech K270](https://logitech.com/en-gb/product/wireless-keyboard-k270) [search]; 430.2 x 131.6 — [Logitech MX Keys S](https://wwwtest.logitech.com/en/products/keyboards/mx-keys-s.html) [search] | 418 x 125 | against the K270 -24 mm, -5%; against the MX -12 mm, -3% | No |
| No number pad | 360 x 132 calculated (18.25 keys at 19.05, same border) | 341 x 125 | -19 mm, -5% | No |
| 75% | 327.5 x 145 — [Keychron Q1](https://www.keychron.com/collections/add-on-for-iso-oem-dye-sub-pbt-keycap-set-iso/products/keychron-q1-qmk-custom-mechanical-keyboard) [search; page refused access] | 301 x 121 | -27 mm, -8%; depth -24 mm, -17% | No |
| 65% | 311.75 x 112.27 — [KBDfans](https://kbdfans.com/blogs/news/tofu60-3-0-vs-tofu65-3-0) [search] | 301 x 103 | -11 mm, -3%; depth -8% | No |
| 60% | 294.8 x 109.3 — [KBDfans](https://kbdfans.com/products/tofu60-redux-case) [search] | 283 x 103 | -12 mm, -4%; depth -6% | No |
| 40% | 248 x 76.2 x 25.5 — [TechPowerUp, Vortex Core](https://techpowerup.com/review/vortex-core/3.html) [search] | 229 x 85 x 24 | -19 mm, -8%; depth +9 mm, +12% | No |
| Split | 391 x 180 — [Kinesis Freestyle2](https://kinesis-ergo.com/?p=800) [search, converted from inches]; 456 x 233 — [Logitech K860](https://hub.sync.logitech.com/ergo-k860/post/specifications---ergo-k860-for-business-Mii4XrDcma4TpBs) [search] | about 309 x 119 (calculated from the layout; not in the measurement file) | -82 mm, -21% or worse | Yes, for the shape: see below |
| Whole height | mechanical: 44 overall, home row 34.6 — [RTINGS, Q6](https://www.rtings.com/keyboard/reviews/keychron/q6) [search]; slim office: 18 front, 22 back — [K270](https://logitech.com/en-gb/product/wireless-keyboard-k270) [search] | 27 (31 with tall caps) | mechanical -17 mm, -39%; slim office +5 mm, +23% | Slightly: a $145 board is as thin as a $24 one |
| Typing angle | Q1 5.2 degrees; Tofu60 8.5 degrees (both calculated from front and back heights of 21.6/34.8 and 18.6/34.9 mm in the same summaries) | 4.0 degrees for every board [code] | -1 to -4.5 degrees | No |

- The game's key counts are right for the sizes: 104, 87, 84, 68, 61, 41, 47 and 59 (split) [code].
- The number pad's `+` and `Enter` are drawn one row high in the code, which leaves a dark empty square below each. They show in the picture of Murmur 104.
- The split board's two halves are turned 7.4 degrees each, but they lie on one plain rectangular slab [code].

### Inferences
- The number pad holes are a plain error and small to fix: both keys should be two rows tall [general]. The layout has no key height yet, so `keysOf` and `drawKeyboard` would need one more number.
- Best single gain for all boards: a cap with sloping sides, about 18 wide at the foot and 12-14 at the top [general; no source gave the top size]. The key tops then stand apart, which is what the eye knows, while the feet nearly touch. One shared shape can be stretched for all keys.
- Row sculpt can be faked by giving each row its own height and tilt from the table above.
- Legends: at the usual camera distance a small light mark, or one texture sheet of letters, is enough. Leaving the enthusiast boards blank is defensible.
- Widening the pitch to 19.05 would add 23 mm to a full board. The code says it was shrunk on purpose to fit the bench. Not worth undoing.

### Gaps
- No page gave the taper or top size of a cap, the gap between key clusters, or the gap below the function row. The game uses a quarter key for both. Many real full-size boards leave about half a key below the function row [general].
- Keychron, KBDfans and RTINGS pages refused access or came back empty, so their figures rest on search summaries.

## Mice: checked against the earlier notes

### Takeaway
The shapes follow the earlier notes closely, and the mice are the best models of the three groups. They are all drawn at 90% of full size (keyboards at 94.5%). The upright mouse is the only one with a clearly wrong outline.

### Cited Findings
Real sizes come from the project's own `mouse_shapes.md`, where the sources are linked, for instance [EloShapes, Superlight 2](https://www.eloshapes.com/mouse/compare?p=logitech-g-pro-x-superlight-2) and [EloShapes, MX Vertical](https://www.eloshapes.com/mouse/compare?p=logitech-mx-vertical). They were not looked up again.

| Mouse | Target, L x W x H | Game draws | Difference | Notice? |
|---|---|---|---|---|
| Hornet (symmetrical) | 125 x 64 x 40 | 113 x 58 x 35 | -12 mm, -10%; height -12% | No |
| Petal (ergonomic) | 126 x 67 x 43 | 114 x 61 x 40 | -12 mm, -10% | No |
| Wren (travel) | 107 x 59 x 26 | 96 x 54 x 26 | -11 mm, -10% | No |
| Dormouse (office) | 105 x 61 x 38 | body 91 x about 54 x 35 (137 long with cable) | -14 mm, -13% | No |
| Gnat (honeycomb) | 122 x 63 x 37 | body 110 x about 58 x 35 (156 with cable) | -12 mm, -10% | No |
| Badger (upright) | 115 x 75 x 75 | body 104 long, 68 high (150 with cable) | -11 mm, -10%; height -9% | Shape, yes |
| Tortoise (trackball) | 132 x 98 x 49 | body 119 x about 90 x 49 (165 with cable) | -13 mm, -10% | No |

- What now matches the notes [code]: wheel 25 across and 7 wide, sunk in a dark slot; 1.1 mm seams; front lip lifted 7-15 mm; two side buttons on the left only; ball of 34 mm; stiff sleeve and 3.4 mm cable; holes of 3.5 mm at about 4.5 mm.
- Badger's front: the notes read the real one as already about 60 mm high at 10-12% of its length. The code gives about 43 mm there, -28%. So the nose slopes like a pebble where the real one stands up like a wall.
- Gnat has roughly 100 holes; the earlier notes estimated 150-250 [code; counted from the loop].

### Inferences
- Still off, in order: (1) Badger's low nose and its soft thumb shelf, which make it read as a stone in the picture; (2) the seam round the base breaks up into short dashes on Wren, Hornet and Petal in the picture; (3) no feet, and no underside at all, which matters only if a mouse can be turned over.
- The 10% shrink is invisible by itself. Next to a keyboard at 94.5% it is a 5% mismatch, also invisible.

### Gaps
- Bodies without a cable were worked out from the code's lengths, not measured again.

## Headphones: do they look like closed, open and gaming headsets?

### Takeaway
They read as headphones, but as a child's pair. The cups are about half the real size, and the whole thing is too low and wide. The band is a round tube with no yokes and no sliders. This is the largest error among the things on the bench.

### Cited Findings

| Detail | Real | Game draws | Difference | Notice? |
|---|---|---|---|---|
| Outside of the ear pad | 100 x 80 x 20 — [Newegg, M50x pads](https://www.newegg.com/Brainwavz-Headphones-Accessories/BrandSubCat/ID-117439-70) [search]; 101 x 74 and 100 x 81 x 22 from other sellers — [Audio46](https://audio46.com/products/dekoni-audio-epz-athm50x-chl-replacement-ear-pads-for-audio-technica-ath-m20x-m30x-m40x-m50x-and-sony-cdr900st-mdr7506-headphones-choice-leather) [search]; round pads of 85 for the DT 770 — [Thomann](https://www.thomann.co.uk/beyerdynamic_foam_pad_set.htm) [search]; 110 x 100 x 24 — [Head-Fi, user figures](https://www.head-fi.org/threads/size-matters-earpad-hole-measurements-for-over-ear-headphones.653032/page-10) [search] | round, 49 pad, 54 shell [code] | against 85-100: -31 to -46 mm, -36% to -46% | Yes |
| Pad thickness | 20-24 (same sources) | 11 [code] | -10 mm, -50% | Yes |
| Whole headset, W x D x H | 155 x 86.7 x 190 — [HP, HyperX Cloud III](https://www.hp.com/ie-en/products/accessories/product-details/product-specifications/2102196344) [read] | 125 x 54 x 100 without the stand [code] | -19%, -38%, -47% | Yes |
| Width against height | 0.82 (same page) | 1.25 | wide and squat, not tall | Yes |
| Room for a head | head breadth 154 for the median man, 147 for the median woman — [NC State Ergonomics Center](https://ergocenter.ncsu.edu/wp-content/uploads/sites/358/2026/02/01-Anthropometry-Summary-Tables.pdf) [read] | 92 inside the band [code] | -62 mm, -40% | Only next to a head |
| Microphone side | fitted to the left cup by default — [Bose](https://www.bose.hk/en_hk/support/articles/HC1715/productCodes/A30-HEADSETAVIA/article.html) [search]; the boom goes in the left port — [Corsair](https://www.corsair.com/explorer/gamer/headsets/virtuoso-pro/) [search] | on the wearer's right (the boom points forward to +z from the cup at -x) [code] | wrong side | By headset owners only |
| Stand height | 276-285 — [Nedis](https://nedis.com/HPST200AL), [Desky](https://www.jbhifi.com.au/products/desky-premium-headphone-stand), [Quad](https://audiot.co.uk/p-29730-era-1-stand.aspx) [search] | 139 [code] | about -140 mm, -50% | Goes with the headset |
| Stand base | 115-161 across — Quad above, [Woo Audio](https://www.addictedtoaudio.com.au/products/woo-audio-hps-r-aluminum-headphone-stand-for-single-headphone) [search] | 65 [code] | -50 to -96 mm, -43% to -60% | As above |

- Drawn parts [code]: band = a 9 mm round tube bent in a half circle, with an 8 mm round cushion under it; cups fixed straight to the ends of the band. There are no yokes, hinges, sliders or cable.
- Open pairs (Veranda, Cathedral) have three rings one inside the other on the outside of the cup. In the picture this looks like a target, not a grille.

### Inferences
- A cup (54 mm) is drawn narrower than a mouse (58 mm). In life the cup is half as wide again as the mouse, and both lie on the same bench.
- Verdict by kind (opinion): **closed** passes at a glance; **open** does not, because nothing suggests a see-through grille; **gaming** passes because of the boom, which is the strongest cue there is.
- Suggested build at 90 mm to the unit: oval cups about 100 high, 80 wide and 25-30 deep, with a 20 mm pad; the arch about 150 inside; whole height 180-190; the band a flat strap about 30 wide and 6-10 thick [general]; a flat metal slider strip and a U-shaped yoke on each side; stand 280 high on a 120-150 base.
- For open pairs: a dark disc with a fine mesh texture, or a ring with 6-8 spokes over a dark cone, in place of the rings.
- At real size the headset fills almost twice the space. The layout gives it a 117 x 153 x 72 mm slot starting only 108-164 mm behind the PC, so it may touch the case or reach the bench edge. Check the slot at the same time.

### Gaps
- No source gave a headband width or thickness, slider travel, or boom length in mm.
- All pad sizes are sellers' or users' figures.

## The shop: furniture, eye height, and the double scale

### Takeaway
The room itself is close to real. The clear misses are a low counter, a chair that cannot go under the desk, and a pegboard hung above anyone's reach. The double scale is a bigger matter: a tower on the bench stands about 1.1-1.2 m tall, twice the size of the same tower on the shelf or in a customer's arms.

### Cited Findings

Furniture and room (at 200 / at 214 mm to the unit; all drawn sizes from the code):

| Thing | Real | Game draws | Difference | Notice? |
|---|---|---|---|---|
| Player's eye | median 1640 for men, 1517 for women; 95th percentile man 1753 — [NC State](https://ergocenter.ncsu.edu/wp-content/uploads/sites/358/2026/02/01-Anthropometry-Summary-Tables.pdf) [read] | 1660 / 1774 | +20 / +134 mm, +1% / +8% (men) | Slightly: the player's eye is about 0.55 units (110-120 mm) above an average customer's |
| Bench height | 36 in (914) "often considered" standard — [Woodsmith](https://www.woodsmith.com/article/woodshop-ergonomics/) [read]; precise work a little above elbow height — [Zoro](https://www.zoro.com/resourcehub/work-bench-height-guide/) [search]; elbow at 1083 for men, 1002 for women — NC State [read] | 769 / 822 | -145 / -92 mm, -16% / -10% | Slightly |
| Bench depth | 610-914 — trade guides in the same search [search] | 960 / 1026 | +5% / +12% over the top of the range | No |
| Desk height | about 700-750 — [IKEA](https://www.ikea.com.tr/en/ideas/ideal-desk-dimensions) [search] | 690 / 737 | right | No |
| Desk depth | 700 ideal — IKEA, same page [search] | 680 / 727 | right | No |
| Counter height | 36 in (915) at most for an accessible counter — [US Access Board](https://www.access-board.gov/ada/chapter/ch09/) [search]; ordinary shop counters are often about that or higher [general] | 758 / 810 | -157 / -105 mm, -17% / -11% | Yes, with a customer standing at it |
| Counter depth | no source | 400 / 427 | looks narrow | Slightly |
| Chair seat height | adjusts 375-512 — BIFMA G1, quoted by [UPLIFT](https://www.upliftdesk.com/blog/office-chair-height/) and others [search] | 555 / 593 | +43 / +81 mm above the top of the range, +8% / +16% | Yes, see below |
| Room for thighs | 180 for the median man — NC State [read] | 75 / 80 between seat and desk | -105 mm, -58% | By some: nobody could sit there |
| Chair base | 635 across on one listed chair — [Walmart](https://www.walmart.com/ip/112115215) [search] | 480 / 513, with no castors; the feet hang 76 / 81 above the floor | -155 mm, -24% | Yes: the chair floats |
| Shelf unit, W x D x H | 914 x 457 x 1829 is widely sold — [Lowe's](https://www.lowes.com/pd/MonsterRax-Steel-Heavy-Duty-5-Tier-Utility-Shelving-Unit-36-in-W-x-18-in-D-x-72-in-H-Gray/5013582423) [search] | 1336 x 520 x 1680 / 1427 x 556 x 1795 | wider, depth +14% / +22%, height -8% / -2% | No |
| Door leaf | clear opening 815 at least — [US Access Board](https://www.access-board.gov/ada/chapter/ch04/) [read]; about 2030 x 910 is common [general] | 2080 x 920 / 2222 x 983 | +2% / +9% in height | No, and games usually go larger |
| Door knob | 865-1220 above the floor — same page [read] | 980 / 1047 | right | No |
| Window sill | no source | 920 / 983 | plausible | No |
| Monitor | 27-inch: 613.5 x 363.5 — [LG](https://www.lg.com/uk/monitors/uhd-4k-5k/27up600-w/) [search] | 760 x 470 / 812 x 502, about 32-34 inches | +147 / +199 mm, +24% / +32% | No, it passes for a large one |
| Shop keyboard on the desk (full size) | 430-441 wide (above) | 575 / 615 | +31% / +40% | Slightly: it fills 45% of the desk's width |
| Mouse on the desk | 107 long | 133 / 142 | +24% / +32% | No |
| Wall clock | about 250-300 [general] | 500 / 534 | about twice as large | It helps the player read the time: leave it |
| Ceiling | no source | 3120 / 3334 | high for a small shop | No |

How large the same 506 mm tower is drawn, by place [code]:

| Where | Scale | Height at 200 / 214 | Against 506 mm |
|---|---|---|---|
| In a customer's arms, on the counter, on the shelves | 0.5 | 562 / 601 | +11% / +19% |
| Second bench | 0.72 | 809 / 865 | +60% / +71% |
| Window and showroom stands | 0.78 | 877 / 937 | +73% / +85% |
| Main bench | 1.0 | 1124 / 1201 | +122% / +137% |

- A true scale would be 0.45 (at 200) or 0.42 (at 214) [calculated].
- On the main bench the top of an ATX case is about 9.5 units above the floor. The player's eye is at 8.3 and an average customer is about 8.5 tall with hair [code]. In life it would be at about 1.3 m, chest height.
- In `room_big_floor.jpg` the tower on the second bench, at only 0.72, already looks as big as a small fridge.

What other games do:

- Unreal Engine has a "First Person Field of View" and a "First Person Scale" for things held in the hand. The second makes them **smaller**, so that they do not poke through walls; the result looks right only from the player's own camera — [Epic](https://dev.epicgames.com/documentation/en-us/unreal-engine/first-person-rendering) [read]
- This game already does the same: the hands have their own scene and a 50 degree view, against 62 for the room [code].
- Close-up things in first-person games are often scaled "in unnatural ways" that the player's view hides; the example is Firewatch, whose animations look grotesque from outside — [Treehouse](https://blog.teamtreehouse.com/size-matters-scale-relationships-vr) [read; no numbers]. The same article says this fails in VR.
- Doors, rooms and ceilings are commonly made larger than life for the camera, for collisions and for comfort — [GamesRadar](https://www.gamesradar.com/why-are-the-doors-so-big-in-video-games-some-developers-explain) [search]; [Unreal forum](https://forums.unrealengine.com/t/ue5-8-recommended-room-and-living-room-dimensions-for-a-first-person-horror-game/2764845.md) [read; one developer: real scale first, then wider and taller doors, ceilings of 3.5-4 m]; [Unity forum](https://discussions.unity.com/t/understanding-scales-for-first-person/641107) [read; one developer scaled a true-to-life house by 1.25]
- The best-known PC building game went the other way for parts: a changelog says a cooler model was resized to match its real size — [GOG forum](https://gog.com/forum/pc_building_simulator/changelog) [search]

### Inferences
- Enlarging is normal, but the examples enlarge **spaces**, by about 10-25%, or cheat with things **held in front of the camera**, which can never be compared with anything. The game enlarges one object by 120% in a room where the same object stands nearby at 0.5. That is why it shows.
- **At the bench** (the camera circles the PC) the double scale does little harm. Only the bench, tray, mug and mat give a measure, and the tray happens to suit the PC's scale.
- **Walking about** it is noticeable: the PC hides the wall, towers over the bench, and doubles in size between the counter and the bench.
- The least risky cure: draw the PC at about 0.5 while the player walks, and grow it to full size during the camera's move to the bench. The clean cure: keep it at 0.45-0.5 for good and bring the bench camera nearer by the same factor. The PC then fills the screen exactly as now, and the bench behind it looks properly large. That touches the camera limits (4.5-13.5 units), the aiming of the hands, the slide-in distances, dust and lamps, so it needs testing.
- The second bench and the window could go to 0.5-0.55 with little risk. Window PCs at 0.6 would still show off well.
- Chair: lower the seat by about 0.6 units and add castors under the feet to fill the gap of 0.38 units.
- Counter: raise the top from 3.79 to about 4.5 units (900 / 960 mm). The resting place of the PC, the bell, the till and the customer's hands all hang from that number.

### Gaps
- No source was found that says how much a first-person game may enlarge a workpiece before players notice, or how large PCs are drawn in other PC building games.
- No measured source for shop counter depth, sill height or clock size.
- The rest of the GamesRadar article could not be read.

## Tools: what is missing or wrong for a PC repair shop?

### Takeaway
The wall shows four large screwdrivers, two crossed red bars and a cable coil, which is a garage more than a PC shop. The tools are drawn to the PC's scale, so in the room they are twice life size, and they hang out of reach. The things every PC technician has on the bench (wrist strap, tweezers, plastic pry tools, a bit driver) are nowhere.

### Cited Findings

| Thing | Real | Game draws (at 200 / at 214) | Difference | Notice? |
|---|---|---|---|---|
| Screwdriver on the wall | 202-225 long with a 100 blade — [RS 1](https://uk.rs-online.com/web/p/screwdrivers/4594161), [RS 2](https://uk.rs-online.com/web/p/products/1829691) [search]; handle 105 — [Wera at RS](https://au.rs-online.com/web/p/screwdrivers/3231948) [search] | 415 / 443 long, square handle 190 x 52 | about +200 mm, +95% or more | Yes, mostly the square handles. At PC scale it is 187 mm, which is right |
| Pliers | no size found | two plain bars 340 / 363 long; no jaws, no pivot | shape | Yes: they read as chopsticks |
| Pegboard holes | 25.4 apart, about 6.4 across — [Engineer Fix](https://engineerfix.com/what-are-the-standard-pegboard-hole-sizes/) [search] | 80 / 85 apart, 14 / 15 across | three times too far apart, twice as wide | Slightly; fewer holes are cheaper to draw |
| Pegboard height | starts 150-250 or 200-300 above the bench and ends at shoulder height — [Boxic24](https://boxic24.com/english/ratgeber/tool-pegboard) and one more guide [search]; reach with a grip 2139 for men, 1964 for women — [NC State](https://ergocenter.ncsu.edu/wp-content/uploads/sites/358/2026/02/01-Anthropometry-Summary-Tables.pdf) [read] | starts 1160 / 1240 above the bench mat, runs from 1940 to 2620 / 2073 to 2800 above the floor | about 1 m too high | Yes, once pointed out. Probably done so that the large PC does not hide it |
| Anti-static mat | 610 x 1220 x 2 with a 10 mm snap and a cord — [TestEquity](https://www.testequity.com/product/10032821-MT2448GY) [search] | 1400 x 720 x 12 / 1496 x 769 x 13, no snap, no cord | +15% / +23% long, 6 times as thick | Only the missing cord |
| Soldering station | 100 x 120 x 120 (W x H x D), iron 217 long — [Hakko](https://www.hakko.com/english/products/hakko_fx888d_spec.html) [read] | 180 x 124 x 160 / 192 x 132 x 171, no cord between iron and box | width +80% / +92% | No; a cord would help |
| Air can (in the hand) | 65-70 across, 190-225 high — [Quiet PC](https://quietpc.com/qpc-airduster-400ml), [Currys](https://www.currys.co.uk/products/af-aadu400ut-utility-spray-duster-400-ml-10258541.html), [Dateks](https://m.dateks.lv/en/cenas/pc-aksesuari/189365-fellowes-hfc-free-air-duster-400ml) [search] | about 41-49 across, 120-140 high plus nozzle (estimate) | about -30% | No |
| Driver in the hand | 202-225 | about 215-255 (estimate) | right | No |
| Paste syringe (in the hand) | 117-152 long, 12-23 across; the sources conflict and may describe packets — [Arctic](https://arctic.de/en/MX-6), [Multitronic](https://www.multitronic.fi/en/products/2374472) [search] | about 85-100 long plus tip, 20-23 across (estimate) | short and fat | No |
| Screw tray | magnetic pads or sorting trays in kits — [iFixit](https://www.ifixit.com/Store/Tools/Pro-Tech-Toolkit/IF145-307) [search] | 260 x 160 / 278 x 171, nine screws with 20 mm heads | large in the room, right for the PC's scale | No |

- What a maker of repair kits puts in its main kit: 64-bit driver set, three tweezers, three spudgers, opening tools and picks, a thin pry tool, a flexible extension, a suction handle and an anti-static wrist strap — [iFixit](https://www.ifixit.com/Store/Tools/Pro-Tech-Toolkit/IF145-307) [read]. The case is 210 x 142 x 70 mm.
- Drawn in the room [code]: four drivers, pliers, coil, tray, mug, mat; and, once bought, a soldering station, a drive dock, a meter with a dial and two leads, and a switch drawer. The air can, paste and cleaning bottle exist only in the hand.

### Inferences
- Missing, by how much each would say "PC shop" (opinion): wrist strap with a coiled cord clipped to the mat; a small bit driver in its case; tweezers; a plastic spudger; the air can and the paste syringe standing on the bench, since the player uses them; cable ties; a small torch; flush cutters. A meter is there already.
- Cheap repairs: round or six-sided handles in place of square ones (`disc` in place of `box`), and jaws, a pivot and bent grips for the pliers.
- If the PC is shrunk in the room, the wall tools should shrink too, to about half, and the board can then come down. If the PC stays large, leave the tools alone: they fit it.

### Gaps
- The scale of the hands is an estimate: 165-195 mm to the unit, from a median man's hand of 193 x 88 mm (NC State) laid over the finger and palm lengths in the code. All sizes "in the hand" depend on it.
- No reliable size for a bare paste syringe or for ordinary pliers.

## What is worth fixing, in order

### Takeaway
Fix the headphones first, then the size of the PC in the walking view, then the number pad and the keycaps. Most other differences are under 15% and can be left alone.

### Cited Findings
- The evidence for each line is in the tables above; for instance the headset size comes from [HP](https://www.hp.com/ie-en/products/accessories/product-details/product-specifications/2102196344) [read] and body sizes from [NC State](https://ergocenter.ncsu.edu/wp-content/uploads/sites/358/2026/02/01-Anthropometry-Summary-Tables.pdf) [read].

### Inferences
Ranking is opinion: how visible it is, set against the work and the risk.

| # | Fix | Why | Work, risk |
|---|---|---|---|
| 1 | Redraw the headphones at real size: oval cups, flat band, yokes, sliders, taller stand; a grille on open pairs; the boom on the left | cups 36-46% too small, height -47%, wrong proportions, no working parts | one function; check the slot |
| 2 | One size for PCs in the walking view: main bench, second bench and window nearer to 0.5 | the same tower is drawn at four sizes, up to +137% | second bench and window easy; main bench needs care |
| 3 | Two-row `+` and `Enter` on the number pad | visible holes; a plain error | small |
| 4 | Tapered keycaps, narrower gaps, a height and tilt for each row | the main reason boards look like toys | one shape; watch the drawing cost on 104 keys |
| 5 | Chair: lower seat, castors | it floats about 80 mm and cannot go under the desk | small |
| 6 | Pegboard tools: round handles, real pliers, then strap, tweezers, spudger; can and paste on the bench | the trade cannot be read from the tools | small |
| 7 | Counter up by about 0.7 units | 11-17% low, with a customer beside it for scale | small, but several things rest on it |
| 8 | Badger mouse: a tall front edge and a clearer thumb shelf | the one mouse with the wrong outline | small |
| 9 | Legends on the office boards; taller caps and case on mechanical ones | helps close up | medium |
| 10 | Split board on two halves in place of one slab | seen only by players who build one | medium |
| 11 | Mat: a snap and a cord; soldering iron: a cord | detail | tiny |

Leave alone: key pitch, board footprints, the 10% shrink of the mice, door, knob, window, shelves, desk, monitor, clock and pegboard hole spacing.

### Gaps
- Key counts, board sizes and body heights were read by running a short throwaway script over two of the game's data files. No project file was changed.
- Nothing here was tested with players, and nothing was looked at in the running game. The judgement of looks rests on three still pictures and the code.
