# Cases, power supplies, cables, big drives, light strips, hubs and small screens: game models against real hardware

How to read the evidence marks:
- **[page]** = the number was read on the linked page or in the linked document (PDF text or its drawing).
- **[summary]** = the number was seen only in a search-result summary. The linked page was not opened, or it refused.
- **[code]** / **[measured]** = read in the game's code, or in `game_models_measured.md`. 1 unit = 90 mm.
- "Would a player notice?" is always this researcher's judgement, not a sourced fact.

Differences are game minus real. The camera on the bench can only turn 63 degrees to each side of straight-on (`scene.js`, azimuth limit 1.1 rad) [code]. So **the outside of the back of the case is never seen while building**. The inside of the back wall, the top and the front can be seen.

## Cases: how far off are the drawn ones, and what is missing or misplaced?

### Takeaway
ATX and console cases have believable outer sizes (within about 10 %). The mATX, ITX tower and sandwich cases are too big, by 28 to 73 % in volume against the real examples checked. The larger visual gaps are missing features: no rear fan, no power supply shroud, no front ports, no cable space behind the board wall.

### Cited Findings

**Outer sizes, depth x height x width (mm), feet included**

| Game case | Drawn [measured] | Real example | Real | Depth diff | Height diff | Width diff | Box volume, game / real | Notice? |
|---|---|---|---|---|---|---|---|---|
| ATX (Gust) | 476 x 506 x 208 | [Corsair 4000D Airflow](https://www.corsair.com/us/en/p/pc-cases/cc-9011200-ww/4000d-airflow-tempered-glass-mid-tower-atx-case-black-cc-9011200-ww) [page] | 453 x 466 x 230 | +23 (+5 %) | +40 (+9 %) | -22 (-10 %) | 50.1 / 48.6 L (+3 %) | Barely: a bit tall and narrow |
| ATX (Gust) | same | [Fractal North](https://www.fractal-design.com/products/cases/north/north/chalk-white/) [page] | 447 x 469 x 215 | +29 (+6 %) | +37 (+8 %) | -7 (-3 %) | 50.1 / 45.1 L (+11 %) | No |
| mATX (Bramble) | 453 x 448 x 208 | [Asus AP201](https://www.asus.com/motherboards-components/cases/prime/asus-prime-ap201-microatx-case/techspec/) [page: "205 x 350 x 460", axis order from a retailer, summary] | 350 x 460 x 205 | +103 (+29 %) | -12 (-3 %) | +3 (+1 %) | 42.2 / 33.0 L (+28 %) | Yes: looks like an ATX case |
| mATX (Bramble) | same | [Lian Li A3-mATX](https://lian-li.com/product/a3-matx/) [page] | 443 x 321.5 x 194 | +10 (+2 %) | +126 (+39 %) | +14 (+7 %) | 42.2 / 27.6 L (+53 %) | Yes |
| ITX (Pebble) | 367 x 381 x 208 | [Cooler Master NR200P](https://www.igorslab.de/wp-content/uploads/2022/02/Product-Sheet-MasterBox-NR200P-Color-Variants.pdf) [summary; the sheet refused to open] | 376 x 292 x 185 | -9 (-2 %) | +89 (+30 %) | +23 (+12 %) | 29.1 / 20.3 L (+43 %) | Yes, next to an ATX one |
| ITX (Breadbox) | 344 x 407 x 189 | same [summary] | same | -32 (-9 %) | +115 (+39 %) | +4 (+2 %) | 26.5 / 20.3 L (+30 %) | Yes |
| Console (Paperback) | 394 x 416 x 114 | [Fractal Ridge](https://www.fractal-design.com/products/cases/ridge/ridge/white/) [page] | 374 x 395.4 x 110 | +20 (+5 %) | +21 (+5 %) | +4 (+4 %) | 18.7 / 16.3 L (+15 %) | No, a very good match |
| Sandwich (Toastie) | 391 x 254 x 199 | [Fractal Terra](https://www.fractal-design.com/products/cases/terra/terra/terra-jade/) [page] | 343 x 218 x 153 | +48 (+14 %) | +36 (+17 %) | +46 (+30 %) | 19.8 / 11.4 L (+73 %) | Yes: a sandwich case should look tiny |

"Box volume" is simply length x width x height with feet, computed the same way for both sides, so it is larger than makers' own litre figures (North 42 L, A3 26.3 L, Ridge 12.6 L, Terra 10.4 L, all [page]).

Other real mid towers sit in the same range: DeepCool CG560 452 x 470 x 230 and MSI Vixta 300R 455 x 497 x 235 (depth x height x width) — [DeepCool](https://deepcool.com/products/Cases/CG560-Airflow-Mid-Tower-ATX-Case/2021/13520.shtml), [MSI](https://www.msi.com/PC-Case/MPG-VIXTA-300R-AIRFLOW-PZ/Specification) [both summary]. So the game's 506 mm height is at the top of the normal range, not outside it.

**Clearances already agree well.** Real: 4000D cooler 170, card 360, supply 220; North card 355, supply 255; Ridge cooler 70, card 335 long and 57 thick; Terra card 322 long and 72 thick (all [page], same links as above). Game: Harbor cooler 170 and card 360; Mantel cooler 70, card 335 and 57 thick; Toastie card 322 and 68 thick, Panino 322 and 72 thick [measured].

**Features and positions**

| Feature | Real (source) | Game [code] | Difference | Notice? |
|---|---|---|---|---|
| Cable space behind the board wall | 29 mm in the table, 25 mm in the text ([4000D](https://www.corsair.com/us/en/p/pc-cases/cc-9011200-ww/4000d-airflow-tempered-glass-mid-tower-atx-case-black-cc-9011200-ww)); 30 mm ([North](https://www.fractal-design.com/products/cases/north/north/chalk-white/)); up to 32 mm ([AP201](https://www.asus.com/motherboards-components/cases/prime/asus-prime-ap201-microatx-case/techspec/)); 13.8 mm ([Ridge](https://www.fractal-design.com/products/cases/ridge/ridge/white/)) [all page] | 0 mm: the board wall is the outer wall | -25 to -32 mm. This is the main reason ATX cases are too narrow | Only from the side or on the shelf; explains where cables "go" |
| Rear fan | One 120 mm mount in the back on 4000D, North, A3-mATX and AP201; the AP201 ships with one fitted [all page, links above] | None. Slots are two front, one top | Missing | **Yes. Anyone who has built a PC looks for it behind the processor cooler** |
| Power supply cover (shroud) | 4000D has a "front PSU cover" with drive trays on it [page, link above] | None; supply, big drive, pump and tank stand open on the floor | Missing | **Yes. Makes the inside look like a case from years ago** |
| Front ports | 1 USB-C, 1 USB-A, audio (4000D); 1 USB-C, 2 USB-A, 2 audio (North); 1 USB-C, 2 USB-A, 2 audio (AP201) [page] | Only a round power button | Missing | **Yes, visible on the top near the front and on shelves** |
| Expansion slot covers | 7 slots (4000D, North), 4 (A3, AP201), 3 (Ridge), 2 (Terra) [page]. Pitch 0.800 in = 20.32 mm ([ATX 2.2, figure 3](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf)) [page] | 6 black slits on the inside of the back wall, 14.4 mm apart | -5.9 mm pitch (-29 %). They start 221 mm below the board's top edge while the card sits at 182 mm, so slits and cards do not line up | Slightly, when turned to the side |
| Spare card positions | 20.32 mm steps [page, same] | 61 and 102 mm below the graphics card = 3 and 5 steps | 0 | Correct |
| Rear port opening | 158.75 x 44.45 mm ([ATX 2.2, section 3.3.5](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf)) [page] | No opening. The port blocks on the board stop 1 to 2 mm short of the wall | Missing | No, the outside of the back is not seen |
| Board edge to back wall | Panel is 0.483 in from the hole line, board edge 0.400 in from it, so 2.1 mm gap (computed from ATX 2.2 figures 3 and 4) [page] | 6.3 mm | +4.2 mm | No |
| Space under the board | At least 0.250 in = 6.35 mm, board 1.57 mm thick ([ATX 2.2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf)) [page] | 10.4 mm gap, board 4.5 mm thick | +4 mm; +2.9 mm (x2.9) | No |
| Board fixing screws | ATX uses holes A, C, F, G, H, J, K, L, M = 9 ([ATX 2.2, figure 2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf)) [page] | 4 screws on every size; no standoffs drawn | -5 on ATX | Builders may; fine as a game shortcut |
| Steel thickness | Back panel must be 0.94 to 1.32 mm at the port opening ([ATX 2.2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf)) [page]; one budget case uses 0.6 mm ([review](https://pokde.net/review/gamemax-nex-c56-review)) [summary] | Board wall 5.4, back wall 7.2, lid and floor 9 mm | 5 to 9 times too thick | Somewhat: the open edge looks chunky, but it suits the rounded style |
| Glass thickness | 3 mm ([A3 glass edition](https://lian-li.com/product/a3-matx/)) [page] | 3.6 mm | +0.6 mm (+20 %) | No |
| Glass frame | Not measured on a real one | 18 mm coloured frame, 7.2 mm thick, on all four sides | n/a | Style choice |
| Feet | 15.5 mm (A3: 321.5 with, 306 without) [page] | 13.5 mm | -2 mm (-13 %) | No |
| Cable grommets | North has them [page] | Plain black rectangles, 27 x 67 mm, 54 x 27 in the corner | No rubber lip | Slightly |
| Drive mounts | Two 3.5 in (4000D), two 3.5/2.5 (North), three (AP201) [page] | Drive in a small bracket, open on the floor in the middle of the case | No cage | Follows from the missing shroud |
| Front fan mounts | 3 x 120 mm on 4000D and North [page] | 2 x 120 | -1 | A little: a gap at the bottom of a tall front |
| Power supply place | "at the back, on the bottom of the case" in mid and full towers ([Corsair guide](https://www.corsair.com/explorer/diy-builder/power-supply-units/psu-fan-up-or-down-how-to-mount-your-psu/)) [page] | Same place, right way round: 150 mm across, 86 high, cables towards the front | 0 | Correct |
| Power supply in small towers | A3-mATX: front or beside the board ([Lian Li](https://lian-li.com/product/a3-matx/)) [page]; NR200P: front mounting mentioned [summary] | Always at the bottom at the back, under the board | Different layout. This is why the small towers are 80 to 125 mm too tall | Builders yes |

**Room around the board in the game** (computed from [code]): 59 mm from the board to the inside of the lid, 17 mm between the board's lower edge and the power supply, 3.6 mm under the supply.

### Inferences
- The inside depth is right. A 170 mm cooler plus board and standoffs needs what the game gives (205 mm wall to glass). Adding a 25 to 30 mm chamber behind the wall would make the case 233 to 238 mm wide, close to the 230 to 235 mm real ones.
- There is room for a rear 120 mm fan above the card, beside the port covers, at roughly x 16, y 360, z 115 mm. The port cover reaches about 52 mm out from the wall and a fan centred at z 115 starts at 55. This was worked out on paper, not tried in the game.
- A full shroud fits by height: the supply's top is at 93 mm, the board's lower edge at 110 mm. But it would hide things the player must click or see: supply screws, big drive, pump, tank (its top is at about 160 mm) and the floor strip. A short cover over the supply only, or one with a cut-out, is safer.
- Shrinking the mATX, ITX and sandwich cases is a layout change, not only a drawing change, because the supply sits under the board and all slot positions come from `layout.js`. The cheap part is depth: the mATX case could lose length, but only as far as cards of 345 mm and the front fans allow. The AP201 takes 338 mm cards in 350 mm of case, which shows how tight a real one is.

### Gaps
- No page gave the exact position of the front ports or thumbscrews, or the height of a shroud. That side panels are held by thumbscrews at the back edge is general knowledge here. North and Ridge pages say only "captive thumbscrews". The game puts two screws on the front edge of the glass.
- Only one real sandwich and one real console case were measured.
- The A3-mATX was measured by [Gamers Nexus](https://gamersnexus.net/index%2ephp/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks) at 456 x 194 x 322 mm with protrusions [page], 13 mm deeper than the maker says.

## Power supplies: size, faces, and what shows through the case

### Takeaway
Size and orientation are right to the millimetre. What is missing is on the faces: no fan grille, no socket and switch, and a cable side with nine equal black squares where real sockets have different sizes.

### Cited Findings

| Item | Real (source) | Game | Difference | Notice? |
|---|---|---|---|---|
| ATX width | 150 mm ([ATX12V guide 2.2, figures 9 and 10](https://xDevs.com/doc/xDevs.com/Neutron/pdf/ATX12V_PSDG_2_2_public_br2.pdf)) [page] | 150.3 (152 with label) | 0 | No |
| ATX height | 86 mm [page, same] | 86.4 | 0 | No |
| ATX depth | 140 mm [page, same]; 160 mm for an 850 W modular one ([Gigabyte P850W](https://www.gigabyte.com/Power-Supply/GP-AP850GM/sp)) [summary] | 160 for every ATX model, 450 to 1600 W | +20 (+14 %) against the guide, 0 against the 850 W one | Only that all wattages are the same size |
| SFX | 125 x 63.5 x 100 mm ([SFX12V guide 2.0](https://xdevs.com/doc/_PC_HW/Form_factors/SFX12V.pdf)) [page] | 125 x 64 x 100 | 0 | No |
| Fan | 80 mm in the rear face in the old drawings [page, same guides]; 135 mm in a current 850 W unit [summary, Gigabyte] | None on any face | Missing | **Yes in the shop, on the bench and in the hands**. In the case it would face the floor and be hidden |
| Fan direction in the case | Down, if the case has an opening in the floor ([Corsair guide](https://www.corsair.com/explorer/diy-builder/power-supply-units/psu-fan-up-or-down-how-to-mount-your-psu/)) [page] | Not shown; no opening in the case floor | Missing | No |
| Rear face | Inlet and switch beside the fan, 4 threaded holes: 138 mm apart across the top, 114 mm drawn along the bottom, 64 and 74 mm in height [page, ATX12V figure 9] | Plain box; 2 large screw heads on the side that faces the glass | Wrong side, 2 instead of 4 | Screws: builders yes, but the player must be able to reach them |
| Label | "Preferred location of manufacturer label": side or top [page, ATX12V figures 9 and 10] | On the side that faces the glass | 0 | Correct, and good to look at |
| Cable side, plain models | One bundle through one hole near a corner: 16 mm from the side, 53 mm from the edge [page, ATX12V figure 9] | 6 wires of 5 mm in the middle | Few and thick | A little |
| Cable side, modular models | Sockets take plugs 51.6 x 15.1 mm (24-pin) down to 18 mm wide (8-pin), see the cable section | 3 x 3 equal black squares, 18 mm wide and 34 mm across | Looks like a window or a grille | **Yes, up close** |

### Inferences
- A round grille with a hub on the top face (or the bottom, for the installed one) and a socket with a rocker switch on the rear face would make the item readable at once in the shop. Neither needs any layout change.
- For the modular side, one wide socket (about 52 mm) and five or six narrow ones (about 18 mm) in two rows would be truer than nine squares.

### Gaps
- No reliable source was found for the depth of 1000 to 1600 W units. One weak page says 180 mm, and a shop lists another 1000 W unit at 160 mm (summary only). The 4000D and North accept supplies up to 220 and 255 mm [page], which suggests longer ones exist.
- No measured drawing of a real modular panel was found.

## Cables: thickness, plugs and sleeved sets

### Takeaway
Plug sizes are close to real. The cables are not: every cable is one round hose or six fat strands, so the wide flat 24-wire ribbon, which is the main thing a sleeved set is bought for, is missing.

### Cited Findings

| Item | Real (source) | Game [code] | Difference | Notice? |
|---|---|---|---|---|
| 24-pin plug | 51.6 x 15.1 mm, pins 4.2 mm apart, 2 rows ([RS, Molex 39-01-2245](https://uk.rs-online.com/web/p/wire-housings-plugs/6704565P?gb=s)) [summary]; depth 19.6 mm from the 2-pin part of the series ([RS](https://uk.rs-online.com/web/p/wire-housings-plugs/4841748)) [summary] | 49.5 x 12.6 x 16.2 mm | -2 (-4 %), -2.5 (-17 %), -3.4 (-17 %) | No. No pins, latch or wire side drawn |
| 8-pin plug (processor, card) | 18.0 x 15.1 mm. The 18.0 is computed: the 2-pin part is 5.4 mm and each further pair adds 4.2 mm, which also gives the 4-pin 9.6 and 24-pin 51.6 that RS lists | 18 x 12.6 x 16.2 | 0, -2.5 (-17 %), -3.4 | No |
| Card power socket | Two 8-pin plugs side by side = about 36 mm (computed) | Socket block 37.8 mm wide with **one** 18 mm plug in it, on every card over 75 W, up to 450 W | Half the socket stays empty | **Yes, up close** |
| 12V-2x6 plug | Pins 3.0 mm apart, against 4.2 mm on 8-pin plugs ([Igor's Lab](https://igorslab.de/en/rest-in-peace-12vhpwr-connector-welcome-12v-2x6-connector/2)) [summary] | Not in the game | Missing | Players with recent cards may miss it |
| Processor plug position | n/a | On ATX and mATX boards other than Moss the plug ends 59 mm from the board's edge, between the two sockets at 42 to 60 and 62 to 80 mm | 8 to 12 mm off either socket. Right on ITX boards | Only up close |
| One wire | 18 AWG suggested, 16 AWG for higher power ([ATX12V guide](https://xDevs.com/doc/xDevs.com/Neutron/pdf/ATX12V_PSDG_2_2_public_br2.pdf)) [page]; 18 AWG is 2.0 mm, 16 AWG 2.4 mm over the insulation ([UL1007 sheet](https://cdn.shopify.com/s/files/1/1381/0993/files/UL1007_Dual-Rated_Hookup_Wire.pdf)) [summary] | Bare cables on cheap supplies: 4 wires of 4.7 mm each | +2.7 (2.3 times), and 4 wires for 24 | Slightly |
| Main cable, whole | 24 wires in a round bundle: about 11 mm (computed from 2.0 mm wires) | 11.7 mm hose | +0.6 | No |
| Processor and card cable, whole | 8 wires: about 6.5 to 8 mm (computed) | 11.7 mm hose | +4 to 5 (+50 to 80 %) | Slightly: all three cables look the same |
| Sleeved set, one strand | 3 mm on one 18 AWG kit ([one of several shop listings](https://www.newegg.com/p/3C6-00U6-009A5)) [summary, weak; the summary did not say which listing, so this link may not be the one] | 4.3 mm | +1.3 (+44 %) | No |
| Sleeved set, layout | 24-pin, 4+4-pin and PCIe leads of 300 mm, with 4 combs for the 24-pin, 12 for the 8-pin and 8 for the 6-pin ([kit listing](https://www.newegg.com/p/3C6-00U6-004K3)) [summary; the summary did not say exactly which listing] | 6 strands, 3 x 2, 13 x 9 mm, for every cable; no combs on the installed cable | 24-pin is 13 mm wide where the plug is 51.6 mm: -38 mm (-75 %) | **Yes. The biggest cable difference** |
| Sleeved set, item in the shop | As above | One white comb with 14 stubs of 4.7 mm, 16 mm long | Reads as a sample, not a set | Yes, but clear enough |

### Inferences
- Drawing the main cable with a dressed set as a flat ribbon (12 x 2 strands, or 12 fatter ones in a single visible row, 50 mm wide) with two or three combs would do more for the look than any change to plugs. The 8-pin cables should be 4 x 2.
- A ribbon 50 mm wide needs its own twist along the path and could pass through parts at tight corners. The path finder in `detour.js` plans for a thin cable. This is a real cost.
- On cards over about 225 W, draw the plug twice as wide (36 mm). That is one number.

### Gaps
- Overall size of the 12V-2x6 plug was not found. Only the pin spacing is sourced.
- The connector drawings of the maker would not open, so plug sizes rest on a distributor's listing. RS lists a different 24-pin part (series 5559) at 57 x 11.6 mm.
- No reliable outer diameter was found for good 16 AWG sleeving.

## Big drives, light strips, hubs and small screens

### Takeaway
These are the most accurate group. Strip lengths, the number of lights and the drive's outline match real products. The hub is about a quarter too small and hangs in plain sight.

### Cited Findings

| Item | Real (source) | Game | Difference | Notice? |
|---|---|---|---|---|
| 3.5 in drive, length | 147.0 mm max ([SFF-8301, table 3-1](https://members.snia.org/document/dl/25862)) [page] | 144 | -3 (-2 %) | No |
| Width | 101.6 mm [page, same] | 99 with the bracket, 97 the drive | -3 to -5 (-3 to -5 %) | No |
| Height | 26.1 mm max for the common size (17.8 and 42.0 also defined) [page, same] | Drive 23.4, bracket 28.8 | -2.7 (-10 %) | No |
| Look | Not checked against a source | Metal lid, round boss, label, coloured strip | n/a | Reads well as a drive |
| Strip length | 400 mm ([DeepCool EA080](https://deepcool.com/products/Accessories/accessories/EA080-ARGB-LED-Strips/2024/19151.shtml)); 430 mm ([Corsair LS430](https://www.corsair.com/us/en/p/ambient-lights/cl-9011138-ww/ls430-aurora-rgb-light-strips-430mm)) [page] | 300, 400, 430 | 0 | Correct |
| Strip section | 8 x 16 mm (EA080), 10 x 10 (LS430, units not stated) [page]; 13 x 5.5 (28 lights, 400 mm, shop listing, [summary](https://www.newegg.com/p/13K-00EM-00M71), exact listing not certain) | 8 x 13 to 8 x 15 | Within the real range | No |
| Light spacing | 30 on 400 mm = 13.3 mm (EA080); 49 on 430 mm = 8.8 mm (LS430) [page, computed] | Glowline 14.3, Silk 9.8, Aurora 7.2, Milky 5.4, Dots 30, Candle 33 mm | Glowline +1.0, Silk +1.0 | No. Milky at 80 lights is denser than any strip found |
| Diffuser | Silicone that spreads the light (LS430); translucent upper layer on a white base (EA080) [page] | One smooth glowing bar for more than 12 lights, separate dots below | Same idea | Correct |
| Strip fixing | Magnets (LS430); clips and tape (EA080) [page] | None drawn | Missing | No |
| Hub | 86.3 x 55.6 x 14.3 mm, 10 ports, SATA power ([Arctic](https://arctic.de/Case-Fan-Hub)) [summary; the page itself did not show the size]; about 97 x 59 x 15 for generic light hubs ([listing](https://www.newegg.com/p/0VE-0211-003M1)) [summary, exact listing not certain] | 68 x 38 x 14, 6 ports | -18 (-21 %), -18 (-32 %), 0 against Arctic | A little; ports look large |
| Hub place | Not sourced. It is general practice to hide hubs behind the board wall | On the front of the board wall, in view | n/a | Builders yes, but the player must be able to click it |
| Small screen | About 85 x 55 x 8 mm for a 3.5 in USB one, 320 x 480 dots ([listing](https://www.newegg.com/p/3C6-0748-000D0)) [summary; page refused]; another module is 85.5 x 60.6 ([Mango](https://directindustry.com/prod/mango-display-technology-co-ltd/product-222360-2552312.html)) [summary] | Postcard 80 x 60 x 7; Billboard 108 x 72 x 7 | -5 (-6 %), +5 (+9 %), -1 | No |

### Inferences
- The hub can grow to about 86 x 56 mm. In the code it is one box, plus the size in `layout.js`. In ITX and console cases the free wall should be checked first.
- Lights per strip could stay as they are. "80 on 430 mm" is invented, but not visible.

### Gaps
- No source for the size of a larger (5 in) in-case screen, so Billboard was not checked.
- Hub sizes rest on search summaries only.

## What is worth fixing, ranked

### Takeaway
Six fixes give most of the gain. The first three are what a person who has built a PC would name first. Everything here is opinion built on the tables above.

### Cited Findings
Sources for each point are in the tables above. Ranking = how visible it is, against how much must change.

| Rank | Fix | Why | Work, and what it touches |
|---|---|---|---|
| 1 | **Rear 120 mm fan**, at least as a fixed, drawn fan or an empty round grille in the back wall behind the cooler | On all four ATX and mATX cases checked; the most obvious absence | Small if only drawn in `drawCase`; larger if it becomes a real slot with rules, noise and air |
| 2 | **Front ports beside the power button** (one USB-C, two USB-A, one audio) | On every case checked; seen on every shelf and every bench | Very small: four boxes in `drawCase` and `drawSlim` |
| 3 | **Sleeved 24-pin as a wide flat ribbon with combs**, 4 x 2 for the others | 13 mm wide where the real one is about 50 | Medium to large: `pcview.js` strands and corner behaviour |
| 4 | **Power supply faces**: fan grille on top, socket and switch behind, sockets of two sizes on the cable side | The item is now a plain box with a label | Small: `DRAW.psu` only |
| 5 | **Power supply cover** on the better cases, over the supply only or with a cut-out | Largest single change to how modern the inside looks | Medium: must not hide screws, drive, pump, tank, strip or cable starts |
| 6 | **Double-width plug on cards over about 225 W** | Socket is 38 mm, plug 18 | One number in `pcview.js` |
| 7 | **Smaller sandwich cases**, then ITX and mATX | +73 %, +30 to 43 %, +28 to 53 % in volume | Large: `layout.js`, clearances, cable paths, tests |
| 8 | Slot covers: 20.3 mm apart, 7 on ATX and 4 on mATX, lined up with the cards | Now 14.4 mm apart and too low | Small: one loop in `drawCase` |
| 9 | Thinner processor and card cables (about 8 mm) so the three cables differ; processor plug moved about 8 to 12 mm onto a socket | Cheap polish | Two or three numbers |
| 10 | Cable chamber: make the closed case 25 to 30 mm wider at the back | Gets the width right, explains the holes | Medium: outside only, nothing inside moves |
| 11 | Hub to about 86 x 56 mm; rubber lips round the cable holes | Cheap polish | Small |

**Leave alone:** ATX and console outer sizes, supply sizes and place, plug sizes, drive, strips, small screens, glass thickness, feet, spare card positions. Leave the thick steel edges, the four board screws and the supply screws on the glass side as deliberate choices for style and play. The rear port opening and the outside of the back cannot be seen on the bench.

### Inferences
- Numbers 1, 2, 4, 6, 8 and 9 are drawing changes and could be done together with little risk to the rules of the game.
- Numbers 5, 7 and 10 touch where things sit, so saved PCs, click spots and tests would need checking.

### Gaps
- No play test was made. "Notice?" is a judgement from the supplied pictures and the camera limits in the code.
- No position in the list was tried in the game.
