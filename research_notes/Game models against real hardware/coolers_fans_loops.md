# Coolers, fans, radiators and water loop parts: the game's models against real ones

How to read this:
- Checked 26 December 2026. Real products are evidence only; the game keeps its invented names.
- **[R]** = I read the page. **[S]** = seen only in a search summary (the page refused reading or was not opened): a good lead, not proof. **[E]** = taken from this project's earlier research notes, with the original link; not checked again.
- **[C]** = my own figure, worked out from `src/models.js`, `src/pcview.js`, `src/layout.js` and `src/rules.js` at 90 mm to the unit. "Measured" game sizes come from `game_models_measured.md`.
- Difference = game minus real; percent is of the real size. "Notice?" is my opinion, for an ordinary player at normal viewing distance.
- For processor coolers, height is above the chip. Real coolers are written width x depth x height.

## 1. Air coolers: sizes, fans, pipes, fins, mounting, direction and memory clearance

### Takeaway
Overall sizes are good: the single tower, dual tower and low profile coolers are within a few mm of real ones, and every cooler fan blows the right way. What is wrong is the detail. Fins are half as many as real ones, heat pipes run straight down and mostly miss the base, nothing holds the cooler to the board, and the rule about tall memory disagrees with both the picture and real single towers.

### Cited Findings

**Size table**

| Thing | Real (source) | Game | Difference | Notice? |
|---|---|---|---|---|
| Single tower, 120 mm fan: height | 158 mm [R] [NH-U12S at Quiet PC](https://www.quietpc.com/nh-u12s) | Tower: 156 drawn, 150 stated | -2 mm, -1% | No |
| ... width | 125 mm [R] same | 124 | -1 mm, -1% | No |
| ... depth with one fan | 71 mm [R] same | 79 | +8 mm, +11% | No |
| ... fin depth | 42 or 45 mm (the page gives both) [R] same | 54 [C] | +9 to +12 mm, +20 to +29% | No |
| Dual tower, 120 mm fans | 125 x 135 x 155 mm [S] [listing at Newegg](https://www.newegg.com/p/1EF-023W-012P7); another shop gives 110 deep without fans [S] | Twin Peak: 131 x 140 x 159 | +6, +5, +4 mm; +5%, +4%, +3% | No |
| Dual tower, 140 mm fans | 150 x 161 x 165 mm, 135 deep without the front fan [R] [NH-D15 at Quiet PC](https://www.quietpc.com/nh-d15) | Glacier and Frostbite: 131 x 140 x 164 to 166 | -19, -21, 0 mm; -13%, -13%, 0% | Slightly: the dear ones look no bigger than the cheap one |
| Top-flow ("C" shape) | 140 x 163 x 142 mm with the fan on top, 115 with it underneath; 140 mm fan; six pipes [R] [NH-C14S at Quiet PC](https://www.quietpc.com/nh-c14s) | Archway: 135 x 138 x 129, 120 mm fan, six pipes | -5, -25, -13 mm; -4%, -15%, -9% | No |
| Low profile, 92 mm fan | 94.5 x 95 x 47 mm, fan 92 x 92 x 15 [S] [AXP90-X47 at Newegg](https://www.newegg.com/thermalright-axp90-x47/p/13C-000Y-000F8) | Flapjack: 96 x 100 x 49 drawn, 55 stated; fan 93 x 93 x 16 | +1, +5, +2 mm; under 6% | No |
| Low profile, lowest kind | 95 x 95 x 37 mm, fan 92 x 92 x 14 [R] [NH-L9i at Quiet PC](https://www.quietpc.com/nh-l9i) | none in the game | - | No |
| Low profile, 120 mm fan | 128 x 146 x 70 mm with a 120 x 15 fan under the fins, 86 with it on top [S] [NH-L12S spec](https://www.noctua.at/en/products/nh-l12s/specifications) | Saucer: 96 x 100 x 69 drawn, 75 stated, 92 mm fan | -32, -46, -1 mm; -25%, -32%, -1% | No, but at this height a real one has a bigger fan |
| Short tower, stated height against drawn | - | Stubby Tower: 128 stated, 145 drawn; the fins stop at 123 and its full-size fan stands above them [C] | +17 mm, +13% against its own label | A little: the fan sticks out over the fins |
| Large passive tower | 154 x 152 x 158 mm [E] [HWCooling](https://www.hwcooling.net/en/?p=61266) | Menhir: 148 x 134 x 153 | -6, -18, -5 mm; -4%, -12%, -3% | No |
| Small passive block | 95 x 95 x 69 mm [E, S] [Icecat](https://icecat.co.uk/en-my/p/arctic/acalp00024a/computer+cooling+systems-4895213701303-alpine+12+passive-58911697.html) | Cairn: 94 square plus feet, 64 high | -1, -5 mm; -1%, -7% | No |
| Ring-shaped passive cooler | 155 across, 113 high [E] [Quiet PC](https://quietpc.com/nofan-cr-80eh) | Wreath: 111 across, 103 high | -44, -10 mm; -28%, -9% | No. The code says it was shrunk on purpose to clear the memory |

**Detail table**

| Detail | Real (source) | Game [C] | Difference | Notice? |
|---|---|---|---|---|
| Number of fins on a tower | 40 [S] [TweakTown](https://www.tweaktown.com/reviews/6958/cryorig-h7-cpu-cooler-review/index.html); 47 [S] [TechPowerUp](https://techpowerup.com/review/scythe-fuma/3.html); 57 [S] [TechPowerUp](https://techpowerup.com/review/cooler-master-hyper-212x/3.html); 54 [S] [Tom's Hardware](https://www.tomshardware.com/reviews/fsp-windale-6-cpu-cooler,5427.html) | Tower 21, Twin Peak 22, Glacier and Frostbite 25, Stubby 16 | about half | Yes, close up: it looks chunky |
| Fin pitch | 0.4 mm fin + 2.2 mm gap = 2.6 mm [S] TweakTown, above | 4.5 mm | +1.9 mm, +73% | Same as above |
| Fin thickness | 0.4 mm [S] same | 1.08 mm | +0.7 mm, +170% | Same as above |
| Heat pipe diameter | 6 mm on every tower found [S], sources above | 6.5 mm | +0.5 mm, +8% | No |
| Number of pipes | four, single tower [S] Hyper 212X above; six, dual tower [R] NH-D15 above; eight on one big dual tower [S] [TechPowerUp](https://techpowerup.com/review/deepcool-assassin/3.html) | Tower: 8 tips on top, which is 4 bent pipes. Twin Peak: 8 tips per tower, which is 8 pipes | fits real ones | No |
| Path of the pipes | They run from the base up into the fins ("fed heat from the base via six heatpipes") [S] TechPowerUp Fuma, above | Straight rods down to the level of the chip. The base is 45 mm wide, but the outer rods stand 38 mm from the middle. On the Tower 4 of 8 rods miss the base; on the dual towers 12 of 16 do, and end in the air | wrong shape | Yes, when you look in under the fins. The Archway and Menhir do bend properly |
| Bar, screws, backplate | A real kit has 2 mounting bars, 4 thumb screws, 4 bolts, spacers and a backplate [S] [NH-U12S manual](https://noctua.at/pub/media/blfa_files/manual/noctua_nh_u12s_chromax.black_en_web_1.pdf) | No bar, no backplate. Two screws at opposite corners | missing | Yes: two screws sit beside the cooler and touch nothing of it |
| Hole pattern | 75 x 75 mm or 78 x 78 mm on one maker's sockets, 54 x 90 mm on the other's [S] [WaterCoolingUK](https://www.watercoolinguk.co.uk/mounting-hole-spacing-cpu-coolers-water-blocks/) | Screws 94 x 90 mm apart | +16 to +19 mm across, about +22%, against the square ones | Only an expert |
| Push pins, round stock cooler | 75 x 75 mm [S] same | Puck: 92 x 92 mm | +17 mm, +22% | No |
| Fan clips | Steel wire clips; a spare pair comes for a second fan [S] manual above | none | missing | A little |
| Memory room under a dual tower | The front fan overhangs the memory: 32 mm tall sticks fit under it, more if the fan is moved up [R] NH-D15 above. For the 120 mm class: 42 mm of room [S] [guide](https://www.pcbuildhelper.com/article/will-peerless-assassin-clear-your-ram), or the fan overhangs the first slot by about 8 mm [S] [review](https://www.vividrepairs.co.uk/thermalright-peerless-assassin-120-se-review) | The front face of the fan stops 49.5 mm from the middle of the chip. The first stick starts at 62.6 mm (ATX, mATX) or 51.8 mm (ITX) | 13 mm short of the memory, or 2 mm | Only an expert by eye, but see the rule below |
| Memory room beside a single tower | Does not overhang the memory, even with two fans [R] NH-U12S above | Front face at 42 mm, so 20 mm of air to the memory | matches | No |
| Memory room under a top-flow cooler | Sticks to 70 mm fit with the fan on top [R] NH-C14S above | The rule treats it like a dual tower | wrong | See below |

**Which way the fans blow [C]**
- The game's fan has its open side towards +z, three struts behind it, and turns counterclockwise seen from the open side. With the blade tilt in the code, that moves air from the open side to the strut side. This follows from the shape of the blade.
- Tower, Whisper, Twin Peak: the fans stand at the front of the stack or between the towers, open side to the front of the case, and push air to the back. Whisper's second fan pulls from behind in the same direction. Correct.
- Puck, Saucer, Flapjack, Petal, Archway: they blow down onto the board. Correct.

**The rule about tall memory [C]**
- `src/rules.js` counts any memory over 45 mm as raising the cooler, for the shapes `tower`, `dual` and `arch`. Real single towers do not overhang the memory, and a C-shaped cooler with its fan on top takes 70 mm sticks (both [R], above). The drawn Tower is 20 mm away from the memory. So the game can refuse a cooler "over that memory" while the picture shows clear air between them.

### Inferences
- Fins: 94 mm of fin stack at a 2.6 mm pitch would be about 36 fins. Going from 4.5 to 3 mm (0.05 to 0.033 units) and from 1.08 to about 0.6 mm thick gives 30 to 32 and would look right. The fins are thin boxes in a baked group, so I expect the cost to be small, but I did not measure it.
- Pipes: the Archway already bends its pipes with a curve and a tube. The same way of drawing would do for the towers: start at the base (within 20 mm of the middle), spread to 13 and 38 mm by the bottom of the fins at 45 mm, then go straight up.
- One steel bar across the base, 90 mm long, with the two existing screws moved onto its ends, would give the cooler something to be held by. That fits a real two-bar kit closely enough.

### Gaps
- No page gave the height at which the fins begin, the exact bend of the pipes, or the size of a real boxed stock cooler, so the Puck's outer size is unchecked.
- Where a search summary drew on several listings of one shop (the 125 x 135 x 155 mm dual tower and the 94.5 x 95 x 47 mm low profile cooler), it did not say which one held the number, so the link may be to a sister listing.
- The maker's own pages refused reading (error 429). Tower sizes come from a shop that repeats the spec tables.

## 2. All-in-one coolers and radiators

### Takeaway
This is the best matched group. The 240 and 360 mm all-in-one radiators are right to the millimetre, and the pump head, its height and the fans are close. Hoses are slightly thin, and the way a front radiator blows is backwards. The radiators for custom loops are drawn as all-in-one radiators: real ones are 10 to 13 mm wider and usually thicker.

### Cited Findings

| Thing | Real (source) | Game | Difference | Notice? |
|---|---|---|---|---|
| 360 mm radiator | 397 x 120 x 27 mm [R] [Antec Luna 360](https://antec.com/product/cooling/luna360-argb) | 397 x 120 x 27 [C] | 0 | No |
| 240 mm radiator | 277 x 120 x 27 mm [S] [MSI M240](https://www.msi.com/Liquid-Cooling/MAG-CORELIQUID-M240/Specification) | 277 x 120 x 27 [C] | 0 | No |
| 280 mm radiator | About 313 mm long, one model [S] [Tech4Gamers](https://tech4gamers.com/240mm-vs-280mm/). The width was not found | 315 x 140 x 27 [C] | +2 mm, +1% | No |
| Thicker all-in-one, 360 | 398 x 120 x 38 mm [S] [Guru3D](https://www.guru3d.com/review/arctic-liquid-freezer-iii-360-argb-cooler-review/page-4/) | 27 thick | -11 mm, -29% | No: this is a choice of model |
| Radiator with fans | 27 + 25 = 52 mm, from the Antec page [R] | 51 | -1 mm, -2% | No |
| Pump head across | 74.5 mm, round [R] Antec, above | 83 mm base, six-sided top 79 mm corner to corner [C] | +8 mm, +11% | No |
| Pump head, a bigger kind | About 90 x 110 x 71 mm [S] [Basic Tutorials](https://basic-tutorials.com/reviews/hardware-reviews/arctic-liquid-freezer-iii-360-a-rgb/) | same model as above | -7 to -27 mm | No |
| Pump head height | 53.5 mm [R] Antec, above | 55 stated | +1.5 mm, +3% | No |
| Hose outside | 12.4 mm, 6 mm bore [S] [Arctic](https://arctic.de/en/liquid-freezer-III-360-a-rgb); 11.2 mm for sleeved hoses on a graphics card [E, S] [HotHardware](https://hothardware.com/reviews/msi-geforce-rtx-5090-suprim-liquid-review?page=1) | 11.2 mm [C] | -1.2 mm, -10%; or 0 | No |
| Hose length | 380 mm [S] [Aorus 240](https://www.aorus.com/CPU-Coolers/AORUS-WATERFORCE-II-240/specification), 400 mm [S] [MSI P360](https://www.msi.com/Liquid-Cooling/MAG-CORELIQUID-P360/Specification), 420 mm [S] [Aorus 360](https://www.aorus.com/ge/cpu-cooler/AORUS-ELITE-360/specification), 450 mm [S] Arctic, above | Top mount 233 to 356 mm, front mount 349 to 438 mm [C, along the curve] | Top 240: about -150 mm, -40%. Front: within the range | A little: hoses to a top 240 look short and neat. Real ones have slack and stand out more |
| End tanks | (397 - 360) / 2 = 18.5 mm each on average, worked out from the Antec size | 19 mm each | 0 | No |
| Rows and fins | 16 fins an inch, which is 1.6 mm a fin; 15 to 16 measured [R] [XtremeRigs](https://xtremerigs.net/2015/02/11/hardwarelabs-nemesis-360-gts-radiator-review/2); 18 an inch [S] [Scan, P360M](https://www.scan.co.uk/products/ek-quantum-surface-p360m-radiator-supports-3x-120mm-fans-5x-g1-4-port-threads-copper-brass-aluminium) | A picture with one fin about every 2 mm and tube rows 7.9 mm apart [C] | +0.4 mm, +25% | No: it looks right |
| Custom loop radiator, 360 slim | 398 x 133 x 29.6 mm [R] XtremeRigs, above | 397 x 120 x 27 | -1, -13, -3 mm; 0%, -10%, -9% | No |
| Custom loop radiator, 360 medium | 405 x 130 x 44 mm [S] [TechPowerUp](https://techpowerup.com/review/ek-quantum-surface-p360m-radiator) | same | -8, -10, -17 mm; -2%, -8%, -39% | A little: the dear copper one looks the same as the cheap one |
| Custom loop radiator, 280 | 325 x 145 x 44 mm [S] [PC Case Gear](https://www.pccasegear.com/products/74248/ek-quantum-surface-p280m-radiator-white) | 315 x 140 x 27 | -10, -5, -17 mm; -3%, -3%, -39% | same |
| Custom loop radiator, 240 | 285 x 130 x 48 mm [S] [PC Case Gear](https://www.pccasegear.com/products/74246/ek-quantum-surface-p240m-radiator-black). The thickness is doubtful, as the same family is 44 elsewhere | 277 x 120 x 27 | -8, -10, -21 mm; -3%, -8%, -44% | same |
| Ports | Two G1/4 holes on the slim one [R] XtremeRigs, above; five on the medium ones [S] above | Two, at one end, on the side where the fans are; 50 mm apart, 12.6 mm from the end [C] | fits the slim kind | No |
| Direction, radiator at the top | Top fans should blow outward [R] [Corsair](https://www.corsair.com/us/en/explorer/diy-builder/fans/how-to-tell-which-way-pc-fans-will-blow/) | Fans below, pushing up and out [C] | correct | - |
| Direction, radiator in front | "Install the fans in the front to blow air into your case" [R] same | Fans on the inside, taking air from the case and pushing it out through the front [C] | backwards | Only an expert. The bright middle of the fan faces the player, which looks nice but is the wrong side |

### Inferences
- If one thing here is changed, make the copper Weir radiators thicker, 27 to about 40 mm. The step from cheap to dear would then be visible. It also needs room under the roof, and the check against tall memory would have to follow, so it is more than a cosmetic change.
- The game's top hoses are shorter than any real hose found. Real hoses have one fixed length, so on a top mount the spare length bows out towards the glass. Moving the two middle points of the curve outwards by 0.2 to 0.3 units would show that.

### Gaps
- No source gave the distance between the two ports of a radiator, or their distance from the end.
- I found no page that says whether all-in-one hoses leave the end tank at its short end or on its broad face. From general knowledge most leave at the short end, along the length of the radiator, while the game has them on the broad face beside the fans. Check a photograph before changing it.
- No full size for a 280 mm all-in-one radiator.

## 3. Case fans

### Takeaway
The square, the depth and the number of blades are right. The fan still looks like a toy for four reasons: the blades are straight strips of even width with wide gaps at the tips, the hub is too small, the corners are open triangles instead of solid ears with screw holes, and eight little stubs poke out of the frame. The same drawing is used on towers, radiators and as case fans, so a better one improves nearly every PC in the game.

### Cited Findings

| Detail | Real (source) | Game [C] | Difference | Notice? |
|---|---|---|---|---|
| Frame | 120 x 120 x 25 mm [S] [NF-A12x25 spec](https://noctua.at/en/products/fan/nf-a12x25-pwm/specification); 120 x 120 x 25 [R] Antec, above | 120 x 120 x 23.4, plus the stubs below | 0, 0, -1.6 mm (-6%) | No |
| Outer bounds | 120 mm [S] | 123.9 mm: the corner braces go through the walls and stick out 1.9 mm, two at each corner | +3.9 mm, +3% | Yes: small stubs on every edge, clear in the picture. This is a drawing fault |
| Screw holes | 105 x 105 mm apart [S] Noctua, above | None. Open three-sided holes in the corners | missing | Yes: solid corners with a round hole are what makes a fan look like a fan |
| Corner pads | Small silicone pads in the corners [R] [HWCooling](https://www.hwcooling.net/en/noctua-nf-a12x25-g2-pwm-the-king-is-dead-long-live-the-king-review/) | none | missing | A little. A cheap way to tell the quiet fans apart |
| Hub across | About 50 to 52 mm on one model, 58.75 on another; the reviewer calls the first large [S] [TechPowerUp, Vardar](https://techpowerup.com/review/ekwb-vardar-evo-120er/3.html), [Meltemi](https://techpowerup.com/review/ek-meltemi-120er-fan/3.html). Hubs vary: one fan's is 17% smaller than two well-known quiet fans' and over 26% larger than a budget fan's [R] [HWCooling](https://www.hwcooling.net/en/pccooler-cps-f5-r120-bk-mid-range-attacking-the-top-review/) | 31 mm, with a 19 mm pale badge | -20 mm, about -40%, against the large ones | Yes, together with the blades |
| Number of blades | 9 [R] both HWCooling pages; 7 [S] [Phanteks T30](https://techpowerup.com/review/phanteks-t30-120-fan/3.html) | 7 or 9 | right | No |
| Blade shape | Curved front edges, a wide root, a hump in the back edge [R] HWCooling, PCCooler; on another, the 120 mm size has smaller gaps between its blades than the 140 mm size [S] HWCooling, NF-A12x25 G2 | Flat strips, one width from hub to tip: 24.6 mm (7 blades) or 17.9 mm (9). Seen from the front they cover less than half of the circle at the tips (47% and 44%) | wrong shape | **Yes, the most of all** |
| Sweep | Curved, above | The code means to sweep the tips back, but it measures from the middle of the blade and not from the hub, so the whole curve is 1.8 mm | nearly none | Yes, same as above |
| Depth of the blades front to back | About 16.5 to 17.5 mm in a 25 mm fan, 21.5 in a 30 mm one [S] Phanteks T30, above | 12.8 mm (7 blades), 9.3 mm (9) | -4 to -8 mm, -25% to -45% | No |
| Blade thickness | Up to about 3 mm at the tips [R] HWCooling, PCCooler | 1.8 mm | -1.2 mm | No |
| Gap at the tips | About 0.5 mm [R] HWCooling, Noctua; about 1 mm [R] HWCooling, PCCooler | 1 to 2.5 mm to the ring | +0.5 to +2 mm | No |
| Struts | Number not found in a source | 3, at the back | - | No |
| Cable | About 15 cm fixed to the fan [R] HWCooling, PCCooler | Drawn when it is in a case; none on the loose fan | - | No |
| Lit rings | No measurements found | 104 mm across; the dearer ones have a second one round the hub, 33 mm | - | No |
| Direction, top | Outward [R] Corsair, above | Upward and out | correct | - |
| Direction, front | Into the case [R] Corsair, above | Open side faces the inside, so by the tilt of the blades they blow **out** through the front | backwards | Only an expert, but this game teaches building PCs |

- One hint for telling the sides apart: where the rounded blades curve away from you is the intake side [S] [PCWorld](https://www.pcworld.com/article/3619063/how-to-tell-which-way-your-fan-is-blowing.html). Real fans often carry two small arrows on the frame, one for spin and one for air [R] Corsair, above.

### Inferences
- **Blades.** Keep the box with its three segments, but shape its points by their distance from the hub: width about 0.75 of today's at the root and 1.5 at the tip, and shift the tip sideways by 0.25 to 0.3 of the radius (14 to 17 mm). It needs perhaps five segments. No new meshes.
- **Hub.** 0.28 to about 0.38 of the radius gives 42 mm. That is a compromise: the sourced hubs are the large kind, and from general knowledge many are near 40 mm. The badge can stay as it is.
- **Stubs.** The braces sit at 1.13 times the half width from the middle. At 1.05 they end inside the wall (0.98 of it). A one-number fix.
- **Corners.** Filling each corner with a flat plate at the front and back, with a dark disc at 52.5 mm from the middle both ways, gives the 105 mm holes.
- **Direction.** Either turn the front fans and front radiators round, which hides the lit face, or tilt the blades the other way for those places. The second keeps the look. Fans with reversed blades are sold for exactly this reason, but that is general knowledge without a source here.

### Gaps
- No source gave the size of the round opening or the blade circle of a 120 mm case fan. The game's opening is 104 mm and the blades reach 102 mm. I believe real ones are nearer 110 mm or more, but cannot show it.
- No source for the number of struts, or for spin direction in words. The spin above follows from the code only.
- Fan reviews with hub sizes refused reading (error 403), so those numbers are [S].

## 4. Loop parts: pumps, tanks, fittings, tubes, bends and blocks

### Takeaway
Sizes are close for the tank, the fittings and the small pump. Four things are off. Loose tubes are 16 to 29% thinner than their label and then become 16 to 25% thicker than it once fitted. Bends in hard tube are less than half as wide as real ones. The big quiet pump should be a round can, not a box. The processor block has no mounting bracket and is a quarter too small.

### Cited Findings

| Thing | Real (source) | Game | Difference | Notice? |
|---|---|---|---|---|
| Quiet high-flow pump ("D5", the Manatee's figures) | Round, 66 mm across x 57 mm high [S] [Caseking](https://www.caseking.de/en/aqua-computer-d5-next-pump/WAPU-158.html); 65 x 65 x 57 [S] [Aquatuning](https://www.aquatuning.com/en/watercooling/pumps/d5-serie/d5-pumps/pum-watercool-wcp-d5) | Box 72 x 40 x 68 mm, a metal disc on top, four feet; 76 x 49 x 70 in all | +6, -17, +2 mm; height -30% | Yes for anyone who has seen one: it should be round. Everybody sees that both pumps are the same box in two colours |
| Strong small pump ("DDC", the Otter's figures) | With its top: 63 x 68 x 55 mm [S] [Scan](https://www.scan.co.uk/products/ekwb-ek-xtop-ddc-32-pwm-elite-acetal-including-pump-4-pin-pwm-fan-header-2x-g1-4-threaded-ports). Bare: 90 x 62 x 38, probably with the plug [S] [PC Case Gear](https://www.pccasegear.com/products/29238/ek-ddc-3-2-pwm-12v-pump) | the same box, 76 x 70 x 49 | +13, +2, -6 mm; +21%, +3%, -11% | No. A box is right |
| Tube tank across | 60 mm [S] [Scan, TBE 200](https://www.scan.co.uk/products/ek-quantum-kinetic-tbe-200-d5-reservoir-60mm-diameter-d-rgb-silent-operation-plexi) | Glass 57.6, cap 65 [C] | -2.4 mm, -4% | No |
| Tube tank height | 200 mm, 205 ml, with room for the pump [S] same family, [Caseking](https://www.caseking.de/en/ek-water-blocks-ek-quantum-kinetic-tbe-200-d5-pwm-d-rgb-acetal/WAEK-1848.html) | 143 in all, glass 101 | -57 mm, -29% | No: it looks like a short one |
| Tank mounting | A bracket that also damps the hum, holes 65 x 34 mm apart [S] same | Square base, 77 mm, with one screw | different | No |
| Hard tube, loose | 14 mm, its own label | 9.9 mm [C] | -4.1 mm, -29% | Yes: it grows by 64% when it is fitted |
| Hard tube, fitted | 14 mm | 16.2 mm [C] | +2.2 mm, +16% | No |
| Soft tube 10/13, loose and fitted | 13 mm outside [E, S] [Koolance](https://koolance.com/fitting-single-compression-for-10mm-x-13mm-3-8in-x-1-2in-fit-v10x13) | 9.9 in the coil, 16.2 fitted [C] | -3.1 mm (-24%), +3.2 mm (+25%) | Yes, the same jump |
| Soft tube 10/16, loose and fitted | 16 mm outside, or 15.9 [S] [EK](https://www.ekwb.com/shop/ek-duraclear-9-5-15-9mm) | 13.5 in the coil, 18.9 fitted [C] | -2.5 mm (-16%), +2.9 mm (+18%) | A little |
| Fitted soft 13 against hard 14 | 13 and 14 mm | both 16.2 [C] | no difference | No |
| Bend radius, hard tube, along the middle | 30 to 35 mm for 16 mm tube [E, S] [Printables](https://www.printables.com/model/124629-tube-bending-kit-for-16mm-od-acrylic-or-petg-hard-); about 2 x the outside as a rule, 28 mm here [E, S, metal tube] [Entag](https://www.entag.co/blog-portal/tube-bending-radius) | 12.7 mm at the tightest point; the bend takes up 18 mm of each leg [C] | -15 to -22 mm, -55% to -64% | **Yes**: corners look like plumbing, not like bent tube. Bending is a job in this game |
| Bend radius, soft tube | No figure found | 32 mm at the tightest point [C] | - | No |
| Fitting for hard 14 | 22 mm across, 15 mm high [S] [MD Computers](https://mdcomputers.in/ek-quantum-torque-hdc-14-satin-titanium.html); another make 22 x 17 [S] [FormulaMod](https://formulamod.net/en-ca/products/barrow-choice-smooth-od14mm-hard-tube-fitting-hand-compression-fitting-g1-4-od14mm-hard-pipe-tdkn-t14) | Loose 19.8 x 12.6 with a 21.6 mm pin; in place 21.6 x 11.7 [C] | In place -0.4 mm (-2%), -3.3 mm high (-22%) | No |
| Fitting for soft 10/16 | 23 mm across, 19 mm high [S] [Memory Express](https://memoryexpress.com/Products/MX00128012), [Micro Center](https://Microcenter.com/quickView/626930/ekwb-quantum-torque-6-pack-stc-10-16-fitting-pack-nickel) | Loose 22.5 x 12.6; in place 24.3 x 11.7 [C] | +1.3 mm (+6%), -7.3 mm high (-38%) | A little: soft tube fittings are taller than hard ones, and the game has one shape |
| Processor block | 94.5 x 94.5 x 33 mm [S] [EK manual at igor'sLAB](https://www.igorslab.de/wp-content/uploads/2024/03/EK-IM-3831109857663.pdf); 89 x 113.5 x 34 mm for the other socket [S] [aio.lv](https://aio.lv/en/product--ekwb-3831109857700--6812894.md) | 70 x 70 x 35 | -24.5, -24.5, +2 mm (-26%, -26%, +6%); or -19, -43.5, +1 mm (-21%, -38%, +3%) | **Yes**: with no bracket and no ports it looks like a coaster lying on the chip |
| Ports on the block | Two G1/4 holes, one marked as the way in [S] EK manual, above | None drawn on the block. The tubes start 30.6 mm apart [C] | missing | Yes, before the tubes are on |

### Inferences
- **Tube sizes.** Use the label everywhere: radius 0.078 units for 14 mm, 0.072 for 13 and 0.089 for 16. Making the loose ones match is safe. Making the fitted ones thinner changes how they look and pass each other, and the fitted size may have been chosen so that the coolant can be seen; leaving the fitted ones thick is a fair choice.
- **Bends.** The curve is tighter than the number suggests: a corner that uses 18 mm of each leg has a tightest radius of only 0.7 x 18. For 28 mm the corner needs about 40 mm of each leg, 0.44 units instead of 0.2. Short legs already limit it to 45% of their length, so nothing can overshoot, but corners next to a port will stay tight. Look at whether tubes then cut into parts.
- **Block.** A flat bracket of about 94 x 94 mm under it, with a screw at each corner and two short round ports on top at the places where the tubes start, would fix most of it with four or five simple shapes.
- **Pump.** A round body, 66 mm across and 57 high, for the Manatee alone.

### Gaps
- No size for a 10/13 fitting, no distance between the ports of a processor block, and no smallest bend for soft tube was found.
- No drawing for either pump from its maker. All sizes in this section are [S] because the shops and the maker refuse automated reading.
- The earlier notes also found no brand that publishes the radius of its bending former. The 30 to 35 mm is one hobby maker's figure for 16 mm tube.

## 5. What is worth fixing, in order

### Takeaway
Fix the fan first: it is one function, it is on screen in nearly every PC, and it is the least like the real thing. Then the bends and tube sizes, the processor block, and the way coolers are held and piped. Overall sizes need no work.

### Cited Findings
The sources for each line are in the tables above; this table adds only my ranking.

| Rank | What | Evidence | How much work (my estimate) |
|---|---|---|---|
| 1 | **Fan blades**: wider towards the tip, really swept, and a bigger hub (31 to about 42 mm) | [HWCooling](https://www.hwcooling.net/en/pccooler-cps-f5-r120-bk-mid-range-attacking-the-top-review/) for shape [R], TechPowerUp for hubs [S] | Small: a few numbers in `fan` in `src/models.js` |
| 2 | **Fan frame**: stop the stubs poking out (1.13 to 1.05), solid corners with holes 105 mm apart | [Noctua](https://noctua.at/en/products/fan/nf-a12x25-pwm/specification) [S] | Tiny for the stubs, small for the corners |
| 3 | **Hard tube bends**: more than twice as wide (0.2 to about 0.44) | [Printables](https://www.printables.com/model/124629-tube-bending-kit-for-16mm-od-acrylic-or-petg-hard-) [E, S] | One number, then look at every case for tubes that cut into parts |
| 4 | **Processor block**: a bracket with four screws, and two ports | [EK manual](https://www.igorslab.de/wp-content/uploads/2024/03/EK-IM-3831109857663.pdf) [S] | Small |
| 5 | **Loose tubes as thick as their label** (9.9 to 13 or 14 mm, 13.5 to 16) | Own labels in `src/parts.js` | Tiny |
| 6 | **Memory rule** for `tower` and `arch`: a single tower does not overhang the memory, and a C shape clears 70 mm | [NH-U12S](https://www.quietpc.com/nh-u12s), [NH-C14S](https://www.quietpc.com/nh-c14s) [R] | One line in `src/rules.js`, but it changes play and probably tests |
| 7 | **Tower heat pipes** that bend out of the base, and **a bar** that the screws hold | [Manual](https://noctua.at/pub/media/blfa_files/manual/noctua_nh_u12s_chromax.black_en_web_1.pdf) [S] | Medium: the Archway shows how |
| 8 | **Front fans and front radiators blow in**, not out | [Corsair](https://www.corsair.com/us/en/explorer/diy-builder/fans/how-to-tell-which-way-pc-fans-will-blow/) [R] | Small: tilt the blades the other way there |
| 9 | **A round body for the quiet pump** | [Caseking](https://www.caseking.de/en/aqua-computer-d5-next-pump/WAPU-158.html) [S] | Small |
| 10 | **More and thinner fins** on towers (22 to about 32) | [TweakTown](https://www.tweaktown.com/reviews/6958/cryorig-h7-cpu-cooler-review/index.html) [S] | Two numbers; watch the speed of a full shop |
| 11 | **Stubby Tower**: a 92 mm fan, so that it is as tall as it says (128, not 145) | Own label | Small |
| 12 | Copper radiators thicker than the cheap ones; taller fittings for soft tube; fan clips; rubber corners on quiet fans; more slack in top hoses | above | Optional |

**Leave alone:** all-in-one radiators, pump heads, end tanks, radiator fins, hose thickness, single and dual tower outer sizes, low profile coolers, the glass tank, fitting widths, pipe thickness, blade counts, and the direction of processor cooler fans and top fans.

### Inferences
- Ranks 1, 2, 3, 5 and 10 are mostly changes to numbers that exist already. Together they should bring the largest gain for the least new code.
- The dear 140 mm class coolers (Glacier, Frostbite) could be made 10 to 15 mm wider to look worth their price, but the space to the memory and to the back wall is tight. I would not do it.

### Gaps
- What a player notices is my judgement from the pictures. Nobody was asked.
- I read the code and the pictures, and did not run the game. Blade cover, air direction, bend radius and hose length are calculated from the code.
