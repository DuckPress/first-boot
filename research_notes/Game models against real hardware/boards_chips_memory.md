# Boards, processors, sockets, memory, M.2 drives and small cards: game against real hardware

**How to read this**

- "Read" = I opened the page or PDF and read the number or the labelled drawing. "Scaled" = I measured it with pixels on a manufacturer's layout drawing that I opened, using the board outline as the ruler; accuracy about 1 to 2 mm. "Summary only" = seen in a search summary, page not opened.
- The scaled drawings can be trusted as rulers: on the MSI ATX drawing I measure 53.5 mm from the processor centre to the nearest memory slot, and the same manual prints 53.60 mm. On the ASRock and MSI ATX drawings the expansion slots land within 0.5 mm of the ATX specification.
- Game numbers come from `src/models.js` (`drawBoard`, `drawTinyBoard`, `DRAW.cpu`, `DRAW.ram`, `DRAW.ssd`, `drawSmallCard`), `src/layout.js`, `src/pcview.js` and `game_models_measured.md`. x and y are mm from the top left corner of the board (x from the rear edge, y down). 1 unit = 90 mm.
- "Notice?" is my opinion. Everything about collisions between game shapes is worked out from the numbers in the code, not from a render.
- Real products are evidence only.

Main sources, all opened: [ATX spec 2.2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf), [MSI B650 ATX manual](https://download-2.msi.com/archive/mnu_exe/mb/PROB650-AWIFI_EN.pdf), [MSI B760 mATX manual](https://download-2.msi.com/archive/mnu_exe/mb/B760MGAMINGWIFI_EN.pdf), [ASRock Z790 ATX manual](https://download.asrock.com/Manual/Z790%20Pro%20RS.pdf), [ASRock B550M mATX manual](https://download.asrock.com/Manual/B550M%20Pro4.pdf), [ASRock B650I Mini-ITX manual](https://download.asrock.com/Manual/B650I%20Lightning%20WiFi.pdf), [ASRock TRX50 manual](https://download.asrock.com/Manual/TRX50%20WS.pdf), [M.2 spec 1.0](https://myriad.splitkb.com/assets/pdf/m2_spec.pdf), Kingston data sheets.

## Boards

### Takeaway
The ATX and microATX boards are very accurate: outline, socket centre, slot rows, power plugs and four of the screw positions are within 0 to 5 mm of real boards, and slots are on the 20.32 mm pitch. The real errors are the Mini-ITX screw positions (23 to 34 mm off, one inside a plug), a missing M.2 connector, metal plates that swallow a bare M.2 drive, and workstation boards laid out like ordinary ones.

### Cited Findings

**Table 1. Outline and mounting holes**

| Thing | Real | Game | Difference | Notice? |
|---|---|---|---|---|
| ATX outline | 243.84 x 304.8 mm (read, [ATX spec 2.2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf)) | 244 x 304.8 | +0.2, 0% | No |
| microATX outline | 9.6 x 9.6 in, 244 x 244 (read, [ATX spec 2.2, fig. 2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf)). Many are narrower: one real board is 220 x 244 (read, [MSI B760 mATX](https://download-2.msi.com/archive/mnu_exe/mb/B760MGAMINGWIFI_EN.pdf)) | 244 x 244 | 0% | No |
| Mini-ITX outline | 170 x 170 (summary only, [Wikipedia](https://en.wikipedia.com/wiki/Mini_ITX)) | 170 x 170 | 0% | No |
| Board thickness | 1.57 mm typical (read, [ATX spec 2.2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf)) | 4.5 | +2.9 mm, +187% | Slightly, when a bare board is held edge on |
| Hole diameter | 3.96 mm (0.156 in), with a 10.16 mm square kept clear on the underside (read, [ATX spec 2.2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf)) | No hole is drawn on any board. Screw head is 16.2 mm across | Head is 59% wider than the kept-clear square | Yes, but a big head is easy to click |
| Number of screws | ATX boards need 9 positions, microATX 9 (read, [ATX spec 2.2, fig. 2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf)); Mini-ITX 4, which line up with four ATX holes (summary only, [Wikipedia](https://en.wikipedia.com/wiki/Mini_ITX)) | 4 on every board | 5 fewer | Builders will; fine as a game simplification |

Real ATX hole centres, converted from the inches in figure 3 of the [ATX spec 2.2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf) (read): (33.0, 6.35), (165.1, 6.35), (237.5, 6.35), (10.2, 163.8), (165.1, 163.8), (237.5, 163.8), (10.2, 288.3), (165.1, 288.3), (237.5, 288.3). The figure also shows a tenth hole at (10.2, 209.6), which I take to be hole B, "not required for ATX".

**Table 2. Do the drawn screws match real holes?**

| Game board | Game screws | Nearest real hole | Off by | Verdict |
|---|---|---|---|---|
| ATX | (164.7, 6.3) (237.6, 6.3) (9.9, 163.8) (237.6, 163.8) | (165.1, 6.35) (237.5, 6.35) (10.2, 163.8) (237.5, 163.8) | 0.1 to 0.4 mm | Correct |
| microATX | the same four | the same four | 0.1 to 0.4 mm | Correct |
| Mini-ITX | (67.0, 6.7) | (33.0, 6.35) | 34 mm in x | Wrong |
| Mini-ITX | (162.4, 6.7) | (165.1, 6.35) | 2.7 mm | Fine |
| Mini-ITX | (7.6, 140.8) | (10.2, 163.8) | 23 mm too high | Wrong |
| Mini-ITX | (162.4, 140.8) | (165.1, 163.8) | 23 mm too high | Wrong |

Real positions from [ATX spec 2.2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf) (read); that Mini-ITX uses four of them is summary only.

**Table 3. Layout on the board (mm from the top left corner)**

Real columns are scaled from the drawings in the four manuals unless marked "spec".

| Thing | Real ATX: [ASRock Z790](https://download.asrock.com/Manual/Z790%20Pro%20RS.pdf) / [MSI B650](https://download-2.msi.com/archive/mnu_exe/mb/PROB650-AWIFI_EN.pdf) | Game ATX | Difference | Notice? |
|---|---|---|---|---|
| Rear port opening | 158.75 x 44.45 mm, spec, running from y -2.4 to 156.3 ([ATX spec 2.2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf), read) | Ports from y 8 to 152, up to 26 high | Inside the opening | No |
| Ports past the board edge | About 1.1 mm: faces 11.30 mm from the hole line, which is 10.16 mm in (spec, read) | 4 to 5 mm | +3 to 4 mm | No |
| Socket centre | (124.9, 85.8) / (126.3, 91.3) | (126.5, 86.5) | 0.2 to 1.6 in x, 0.7 to 4.8 in y | No. Excellent |
| Socket centre to first memory slot | 53.60 mm (read, MSI B650); 53.4 (read, [MSI B760 mATX](https://download-2.msi.com/archive/mnu_exe/mb/B760MGAMINGWIFI_EN.pdf)) | 54.1 | +0.5 to 0.7, +1% | No |
| Memory slots, x of the centres | 180.7, 191.5, 202.1, 212.4 / 183, 192, 201, 210 | 184, 194, 204, 214 | 1 to 4 | No |
| Memory slot pitch | 10.6 / 8.9; 8.5 on [ASRock B550M](https://download.asrock.com/Manual/B550M%20Pro4.pdf), 9.3 on MSI B760 mATX | 10 | Within the real spread | No |
| Memory slot ends, y | 16 to 160 / 24 to 162 | 12 to 160 | 0 to 12 | No |
| First long card slot, y | 182.0 / 181.7 | 182 | 0 to 0.3 | No |
| Second long slot, y | 243.4 / 243.0 | 243 | 0 to 0.4 | No |
| Small slot, y | 284.0 / 283.2 | 284 | 0 to 0.8 | No |
| Slot pitch | 20.32 mm (0.800 in, spec, read) | 61 and 102 from the first slot (3 and 5 steps are 60.96 and 101.6); microATX 40 (2 steps are 40.64) | 0.04, 0.4 and 0.6 mm | No. Exact |
| Long slot, start and length | starts 43 to 45, 85 long (MSI) | starts 42, 89 long | 1 to 4 | No |
| Slot latch | sticks out about 17 mm past the slot, wider than the slot, with a lever (MSI) | plain 6 x 6 mm block | -11 mm, -65% | Slightly: it is what you press to free a card |
| 24-pin power | x 230 to 241, y 49 to 100 / x 232 to 242, y 76 to 125 | x 232 to 243, y 45 to 96 | 4 mm / 30 mm | No, it varies by board |
| Processor power, 8-pin | x 40 to 59 and 59 to 77, y 4 to 14 / 40 to 57 and 59 to 76, y 2 to 11 | x 42 to 60 and 62 to 80, y 3 to 13 | 1 to 5 | No |
| Chipset | x 180 to 210, y 189 to 223 (Z790) | cover at x 180 to 226, y 166 to 250 depending on design | On target | No |
| Battery | centre (27, 222) / (99, 210), 22 mm wide with its holder | (53, 208), 20 mm wide | Between the two | No |
| Drive data plugs | right edge, y 202 to 235 (MSI) | right edge, y 185 to 229 | about 10 | No |
| Front panel pins | bottom right corner, y about 298 (MSI) | nine headers along the bottom edge | On target | No |
| Processor fan pins | top edge just left of the memory, x 167 to 177 (MSI) | printed words "CPU_FAN" at (160, 11), no plug | Missing | Slightly |
| Front USB plug | right edge below the 24-pin, x 232 to 241, y 137 to 154 (MSI) | not drawn | Missing | Slightly |
| M.2 connector | a 20 mm tall black connector, with a round nut 80 mm from it, on all six drawings | not drawn on any board | Missing | Yes, on boards without a metal plate |

**Table 4. Mini-ITX against [ASRock B650I](https://download.asrock.com/Manual/B650I%20Lightning%20WiFi.pdf) (scaled)**

| Thing | Real | Game | Difference | Notice? |
|---|---|---|---|---|
| Card slot, y | 164.1 | 165.3 | +1.2 | No |
| Socket centre | (84.5, 62.4) | (78, 84.5) | 22 mm lower | No; the real one makes room for the drive and chipset below it |
| Memory slots, x | 140.5 and 149.8, pitch 9.3 | 134 and 145.8, pitch 11.8 | pitch +27% | No |
| 24-pin power, y | 14 to 59 | 45 to 96 | 34 mm lower | No |
| M.2 connector side and row | left end, y 144 | left end, y 144 | 0 | No |
| M.2 screw nut | (134.2, 145.6) | (134.1, 144) | under 2 mm | No |

**Table 5. Workstation board against [ASRock TRX50](https://download.asrock.com/Manual/TRX50%20WS.pdf) (scaled)**

| Thing | Real | Game (F3) | Notice? |
|---|---|---|---|
| Board | E-ATX, about 277 x 305 mm | ATX, 244 wide | No |
| Socket | lies on its side: frame about 118 wide x 78 tall | stands up: frame 89 wide x 101 tall | Yes, to anyone who knows these boards |
| Memory | slots lie flat, two above and two below the socket | same four upright slots as an ordinary board | Yes, to the same people |
| Long card slots | five | two long and one short, as on other ATX boards | Slightly |

- The specification asks for the 24-pin plug at the "right edge of board, near processor" and front panel connectors at the front edge to the right of the slots; the game does both — [ATX spec 2.2](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf) (read)
- On microATX and Mini-ITX boards the first long slot can sit one step higher, at y about 162 to 163 (scaled, [MSI B760 mATX](https://download-2.msi.com/archive/mnu_exe/mb/B760MGAMINGWIFI_EN.pdf) and [ASRock B550M](https://download.asrock.com/Manual/B550M%20Pro4.pdf)). The game's microATX puts it at 182, which is also a legal slot position.

### Inferences
- **A bare M.2 drive nearly vanishes when it is fitted to 13 of the 16 ATX and microATX boards.** The drive is placed at x 53 to 133, y 153 to 175, and its top is 7.6 mm over the board. Six designs (slatepro, flint, basalt, basaltpro, veil, anvil) draw a solid plate 8 to 10 mm high over that same area. Only a strip of 0 to 3 mm of the drive stays outside. Drives with their own heatsink rise to 13.5 mm and poke through the plate. Real boards solve this by having the plate come off: the MSI manual tells you to loosen the plate's screws, lift it off, fit the drive and put it back ([MSI B650, pages 31 to 34](https://download-2.msi.com/archive/mnu_exe/mb/PROB650-AWIFI_EN.pdf), read), and to remove the plate if the drive has its own heatsink. Not confirmed in a render.
- **The first Mini-ITX screw sits inside the processor power plug.** The screw is at (67.0, 6.7); the plug block covers x 52 to 70, y 3 to 13 and is 13 mm high, taller than the screw head. The real position (33.0, 6.35) lies under the game's rear cover (x -3 to 44, y 2 to 46), so a fix needs a notch in that cover as well. The two lower screws can go to y 163.8 directly: the card slot metal only covers x 41 to 133.
- Moss is a fair cheap office board, and the ATX layout matches the ASRock Z790 almost point for point. No general rework of the boards is needed.
- The art made for ATX is reused on microATX by squeezing the print, so printed labels drift from the parts they name. Small.

### Gaps
- Could not open the Mini-ITX addendum or the microATX specification. The ATX specification covers the shared holes, but the claim that Mini-ITX uses four of them rests on a search summary.
- Socket, memory and M.2 positions are not set by any standard. The real figures are examples from six boards.

## Processors and sockets

### Takeaway
All three everyday families are drawn as one 45 x 45 mm square chip. No real mainstream chip has that shape: AMD's are 40 x 40 mm, Intel's are 45 x 37.5 mm. The outline and the metal lid are what tell real families apart, so this is the most visible model error in this group.

### Cited Findings

**Table 6. Chips**

| Thing | Real | Game | Difference | Notice? |
|---|---|---|---|---|
| Intel LGA1700 package | 45.0 x 37.5 mm (read, [Intel datasheet](https://edc.intel.com/content/www/us/en/design/ipla/software-development-platforms/client/platforms/alder-lake-desktop/12th-generation-intel-core-processors-datasheet-volume-1-of-2/package-mechanical-attributes/)); LGA1851 the same (summary only, [Wikipedia](https://www.Wikipedia.org/wiki/LGA_1851)) | 45 x 45 | +7.5 mm, +20% on the short side | Yes: a rectangle is drawn as a square |
| AM5 package | 40 x 40 (read, [Wikipedia](https://en.wikipedia.org/wiki/Socket_AM5)) | 45 x 45 | +5 mm, +12.5% each way | The size no, the lid yes |
| AM4 package | 40 x 40 (read, [Wikipedia](https://en.wikipedia.org/wiki/Socket_AM4)) | 45 x 45 | +12.5% | No |
| sTR5 package | 58.5 x 75.4 (read, [Wikipedia](https://en.wikipedia.org/wiki/Socket_sTR5)) | 60.8 x 76.5 | +2.3 and +1.1 mm, +4% and +1% | No. Very good |
| Green board thickness | 1.116 mm on LGA1700 (read, [Intel datasheet](https://edc.intel.com/content/www/us/en/design/ipla/software-development-platforms/client/platforms/alder-lake-desktop/12th-generation-intel-core-processors-datasheet-volume-1-of-2/package-mechanical-attributes/)) | 3.6 | +2.5 mm, +223% | Yes, in the shop picture it looks like a tile |
| Intel lid | Rounded rectangle about 31 x 40.5 mm, with one long, low ear on each long side, about 16 mm long and 3 mm out (scaled from the chip picture, [MSI B760 manual p. 27](https://download-2.msi.com/archive/mnu_exe/mb/B760MGAMINGWIFI_EN.pdf)) | 37.8 mm square; two small pegs 4.5 mm long, 1.8 mm out | Pegs are 72% too short | Yes |
| AM5 lid | About 37.5 mm wide, with eight cut-outs, two on each side, about 8 to 10 mm long and 4.5 mm deep (scaled from the chip picture, [MSI B650 manual p. 28](https://download-2.msi.com/archive/mnu_exe/mb/PROB650-AWIFI_EN.pdf)). Eight cut-outs confirmed by [Club386](https://www.club386.com/this-is-what-ryzen-7000-series-cpus-look-like-underneath-the-heatspreader/) (read), which says small parts sit in them | the same square with pegs | Cut-outs missing | Yes, it is the best known chip shape of recent years |
| Notches in the green board | Intel four, AM5 two, plus a gold triangle in one corner (read, the same two MSI manuals) | none, no triangle | Missing | Yes for builders: the triangle is how you know which way round it goes |
| Pins | AM4 has them on the chip, 1,331 (read, [Wikipedia](https://en.wikipedia.org/wiki/Socket_AM4)); AM5 has 1,718 contacts in the socket (read, [Wikipedia](https://en.wikipedia.org/wiki/Socket_AM5)); LGA1700 has 1,700 pins in the socket (read, [Wikipedia](https://en.wikipedia.org/wiki/LGA_1700)) | no underside drawn | Missing | Only if the player can see the underside |

**Table 7. Sockets**

| Thing | Real | Game | Difference | Notice? |
|---|---|---|---|---|
| Metal frame, Intel | about 53 x 76 mm (scaled, [ASRock Z790](https://download.asrock.com/Manual/Z790%20Pro%20RS.pdf)) | 61 x 73 | +8 and -3 mm | No |
| Metal frame, AM5 | about 57 x 70 mm (scaled, [MSI B650](https://download-2.msi.com/archive/mnu_exe/mb/PROB650-AWIFI_EN.pdf)) | 61 x 73 | +4 and +3 mm | No |
| AM4 socket | plastic block about 57 x 50 mm with a lever, **no metal frame** (scaled, [ASRock B550M](https://download.asrock.com/Manual/B550M%20Pro4.pdf)) | same metal frame as the rest | Different kind | Only builders |
| Lever | a bent rod hooked over the frame, with a kinked handle that stands out; right side (read, both MSI drawings) | a straight 2 x 62 mm bar, 2 mm clear of the frame | No bend, touches nothing | Slightly |
| Chip under the frame | the frame closes over the edges of the lid, which shows through a window (read, both MSI drawings) | the chip lies on top of the frame and nothing holds it | Missing | Yes: closing the lever is the best known step of building a PC |
| AM5 cooler brackets | two brackets above and below the socket; four holes 54 x 90 mm apart (read, [Wikipedia](https://en.wikipedia.org/wiki/Socket_AM5), drawing in the MSI manual) | none | Missing | Slightly |
| Cooler holes, Intel | 78 x 78 mm (read, [Wikipedia](https://en.wikipedia.org/wiki/LGA_1700)) | two cooler screws on a diagonal, 94 x 90 mm apart | +16 and +12 mm | No |
| Workstation socket | hinged metal lid, chip in an orange carrier that slides into a rail, three star screws, no lever (read, pictures in [ASRock TRX50, pages 15 to 18](https://download.asrock.com/Manual/TRX50%20WS.pdf)) | larger plain frame, and the ordinary lever is still there | Different | Only experts |

### Inferences
- The game's sockets suggest natural real counterparts: E1 takes DDR4, so it can be the older kind with pins under the chip and no metal frame; V2 can be the rectangle with ears; K1 (the family whose chips "draw their own picture") can be the square with eight cut-outs. That gives three outlines that can be told apart without reading a label. This is my suggestion, not a fact.
- With 40 x 40 and 37.5 x 45 mm chips the socket's gold area (37 x 41 mm) would still be covered.

### Gaps
- No published drawing with lid sizes was reachable (Intel's drawing document and Igor's Lab returned errors, WikiChip refused the connection). The lid sizes above are scaled from manual pictures and are only good to about 1 mm, if the pictures are to scale; the package outlines in both pictures do come out at the right ratio.
- The TRX50 socket is one example; I did not check whether other workstation boards stand it upright.

## Memory

### Takeaway
Length and heights are right, and the three heatsink heights (35, 44, 56 mm) are exactly those of one real DDR5 range. What is missing is the notch, the bare stick's true chip layout, and any difference between DDR4 and DDR5.

### Cited Findings

**Table 8. Memory sticks**

| Thing | Real | Game | Difference | Notice? |
|---|---|---|---|---|
| Length | 133.35 mm, DDR4 and DDR5 (read, [Kingston DDR4](https://www.kingston.com/datasheets/KVR32N22S8_8.pdf), [Kingston DDR5](https://www.kingston.com/datasheets/KVR56U46BS8K2-32.pdf)) | 133.2 | 0% | No |
| Height, bare | 31.25 mm, both kinds (read, the same) | 31 | -1% | No |
| Height, low heatsink | 34.9 (read, [Kingston FURY DDR5](https://www.kingston.com/datasheets/KF556C40BB-64.pdf)); 35 (read, [Corsair](https://www.corsair.com/explorer/diy-builder/memory/ddr5-memory-module-dimensions/)) | stated 35, drawn 37 because teeth stand on top | +2 mm, +6% | No |
| Height with lights | 44 and 56 (read, [Corsair](https://www.corsair.com/explorer/diy-builder/memory/ddr5-memory-module-dimensions/)) | 44 and 56 | 0% | No |
| Thickness with heatsink | 6.62 (read, [Kingston FURY](https://www.kingston.com/datasheets/KF556C40BB-64.pdf)); 7 to 8 (read, [Corsair](https://www.corsair.com/explorer/diy-builder/memory/ddr5-memory-module-dimensions/)) | 7.7 | Within range | No |
| Notch in the contacts | 1.5 mm wide, 3.8 deep. DDR4: 72.25 mm from one end, so 5.6 mm off centre (read, [Kingston DDR4](https://www.kingston.com/datasheets/KVR32N22S8_8.pdf)). DDR5: nearer the middle, see note | none; one unbroken gold strip | Missing | Yes on a bare stick; it is why a stick only goes in one way |
| Side notches | two on each short side, 2.1 mm deep, 8 to 17.6 mm up (read, [Kingston DDR4](https://www.kingston.com/datasheets/KVR32N22S8_8.pdf)) | none | Missing | No |
| Chips on a bare 8 GB DDR4 stick | 8, on one side, in two groups of four with a gap of about 41 mm; each about 9 x 13 mm (read; sizes scaled from the picture, [Kingston DDR4](https://www.kingston.com/datasheets/KVR32N22S8_8.pdf)) | 16, on both sides, evenly spaced, each 11.7 x 15.3 mm | Twice as many, no gap | Slightly |
| DDR5 look | 8 chips on one side, and a cluster of small power parts in the middle (read, [Kingston DDR5](https://www.kingston.com/datasheets/KVR56U46BS8K2-32.pdf)) | no bare DDR5 stick; DDR4 and DDR5 share one shape | No difference | Slightly |
| Which slots | From the processor outward the order is A1, A2, B1, B2; one stick goes in A2 first, two in A2 and B2, which are the second and fourth (read, [MSI B650 pages 27 and 29](https://download-2.msi.com/archive/mnu_exe/mb/PROB650-AWIFI_EN.pdf)) | second and fourth; sticks within 1 mm of the slot centres | Correct | No |

### Inferences
- The notch would show in the shop picture and while a stick is held, and is hidden once it is in the slot. One small dark gap in the gold strip, off centre for DDR4 and close to the middle for DDR5, would do.

### Gaps
- **Source conflict on the DDR5 notch.** Kingston's DDR5 page prints 72.25 mm in its line drawing, the same as DDR4, but the picture on the same page shows the notch at about 68 mm. [Corsair](https://www.corsair.com/uk/en/explorer/diy-builder/memory/dimm-vs-udimm-vs-rdimm-vs-sodimm-vs-cudimm-whats-the-difference/) (summary only) says the notch is in a slightly different place on the two kinds. I would trust the picture; the drawing looks copied from the DDR4 sheet. The JEDEC outline was not opened.
- Corsair gives the length as 135 mm where Kingston gives 133.35. Corsair's figure may include the heatsink.

## M.2 drives

### Takeaway
The size is right, but the drive has no notch for its screw, and the game's screw stands 9.5 mm beyond the end of the drive, so it does not hold anything. The chip layout is also bare on one third of the drive.

### Cited Findings

**Table 9. M.2 2280**

| Thing | Real | Game | Difference | Notice? |
|---|---|---|---|---|
| Size | 22 x 80 mm, 0.15 mm tolerance (read, [M.2 spec, fig. 13](https://myriad.splitkb.com/assets/pdf/m2_spec.pdf)) | 22 x 80 | 0% | No |
| Board thickness | 0.8 mm (read, [M.2 spec](https://myriad.splitkb.com/assets/pdf/m2_spec.pdf)) | 1.8 | +1 mm, +125% | No |
| Parts on top | at most 1.35 mm for the common one-sided kind, label included, so about 2.15 in all (read, [M.2 spec](https://myriad.splitkb.com/assets/pdf/m2_spec.pdf)) | 4 mm in all | +1.9 mm, +86% | No |
| Screw notch | half circle in the middle of the end opposite the contacts (read, [M.2 spec, fig. 13](https://myriad.splitkb.com/assets/pdf/m2_spec.pdf)) | none | Missing | Yes |
| Screw position | centre of that half circle, so on the end edge of the drive (read, the same) | 49.5 mm from the middle of a drive that ends at 40 mm | 9.5 mm too far; about 1.3 mm of air between screw head and drive | Yes, on boards without a plate |
| Number of screws | one (read, [MSI B650 manual](https://download-2.msi.com/archive/mnu_exe/mb/PROB650-AWIFI_EN.pdf), figure) | one | Correct | No |
| Gold contacts | at least 4 mm deep, with one or two key slots cut into them; fast drives use the single M key (read, [M.2 spec](https://myriad.splitkb.com/assets/pdf/m2_spec.pdf)) | 3.6 mm gold strip, no key slot | Key missing | Slightly |
| Chips | the whole top except the contact strip may carry parts (read, [M.2 spec, fig. 13](https://myriad.splitkb.com/assets/pdf/m2_spec.pdf)) | two equal chips under one label, then 26 mm of empty board | Last third is bare | Slightly |
| Size with heatsink | at most 80.15 x 25 x 8.88 mm (summary only, [Samsung data sheet](https://download.semiconductor.samsung.com/resources/data-sheet/Samsung_NVMe_SSD_990_PRO_with_Heatsink_Datasheet_Rev_2.0_10129695053410.pdf)) | 81 x 24 x 10 | +1.1 mm, +13% in height | No |
| Which end has the plug | either. Rear end on ASRock Z790, ASRock B650I and MSI B760 (screw towards the front); front end on MSI B650 (read, the four drawings) | rear end, screw towards the front | Correct | No |
| Place on an ATX board | row y 156 to 161, between processor and first long slot (scaled, ASRock Z790 and MSI B650) | y 163.8 | 3 to 8 mm | No |

### Inferences
- The Mini-ITX screw in the game matches the real nut (134.1 against 134.2 mm), so the drive is what sits too far from it. Moving the drive 9.5 mm towards the screw, or the screw 9.5 mm towards the drive, fixes it; adding the half circle and a small black connector at the contact end completes the picture.

### Gaps
- I found no opened source for a typical controller, memory chip and cache arrangement, so I give no "correct" chip layout.

## Small expansion cards

### Takeaway
Position, contacts and sockets are right. The metal bracket is a fifth too short, and the capture card is much taller than a real modern one. All cards are plain from above, which is the side the player sees.

### Cited Findings

**Table 10. Cards**

| Thing | Real | Game | Difference | Notice? |
|---|---|---|---|---|
| Bracket, full height | 120.02 mm (read, [Wikipedia, PCI](https://en.wikipedia.org/wiki/Peripheral_Component_Interconnect)) | 94.5 mm | -25.5 mm, -21% | Yes, next to a graphics card or the case slots |
| Bracket, half height | 79.2 mm (read, the same) | not offered | - | No |
| Bracket shape | fits one 20.32 mm slot step ([ATX spec](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf), read) | plain bar 18 x 3.6 mm, no bent tab for the screw | Shape missing | Slightly |
| Tallest allowed card board | 106.68 mm full height, 64.41 mm half height (read, [Wikipedia, PCI](https://en.wikipedia.org/wiki/Peripheral_Component_Interconnect)) | 70 wireless, 90 sound and capture | Legal | No |
| Wireless card | 95.2 x 120.8 x 21.5 mm over all, with bracket; two outside antennas, heatsink, short bracket in the box (read, [TP-Link](https://www.tp-link.com/uk/home-networking/adapter/archer-tx50e/)) | 105 x 101 x 21 drawn, two antennas | Bracket short, the rest close | No |
| Capture card | 122 x 56 x 14 mm, two HDMI sockets (read, [Puget Systems](https://pugetsystems.com/parts/Controllers/Elgato-Game-Capture-4K-Pro-HDMI-PCI-E-Capture-Card-15720)) | board 112 x 90 mm, two sockets | 90 against 56: +34 mm, +61%; length -8% | Slightly |
| Sound card | 136 x 127 x 22 mm; five 3.5 mm sockets and two optical (summary only, [Currys](https://www.currys.co.uk/products/creative-sound-blaster-z-se-5.1-channel-pcie-sound-card-10292709.html), [B&H](https://www.bhphotovideo.com/c/product/1635910-REG/creative_labs_70sb150000004_sound_blaster_z_se.html)) | 129 x 101 x 22, three sockets | two sockets fewer | No |
| Small slot | about 25 mm long, starting 43 mm from the rear edge (scaled, [MSI B650](https://download-2.msi.com/archive/mnu_exe/mb/PROB650-AWIFI_EN.pdf)) | slot 25 mm at 42; contacts 27 mm at 40 to 67 | 1 to 3 mm | No |
| Card rows | on the slot pitch, y 243 and 284 | y 242.8 and 283.8 | 0.2 mm | No |

- The capture card example uses a four-lane connector, not the one-lane kind — [Puget Systems](https://pugetsystems.com/parts/Controllers/Elgato-Game-Capture-4K-Pro-HDMI-PCI-E-Capture-Card-15720) (read)

### Inferences
- The covers, lights and chips are drawn on the lower face, which is correct for a tower. From the usual camera height the player sees a flat green, blue or black sheet (see `pictures/power_supplies_cards_hub_cables.jpg`). A few solder rows or a printed outline on the upper face would help more than any size fix.

### Gaps
- No specification for the PCI Express bracket or card edge was opened; the bracket height comes from the older PCI standard, whose bracket PCI Express cards share. Bracket thickness and antenna size not found.

## What is worth fixing, ranked

### Takeaway
Fix the drive under the plates and the Mini-ITX screw first, because they can look like bugs. Then give the three chip families their own shape. The board layout needs no work.

### Cited Findings
The real values behind each item are cited in the tables above.

### Inferences

This ranking is opinion. Effort is a guess from reading the code.

| Rank | Fix | Why | Effort |
|---|---|---|---|
| 1 | A fitted M.2 drive should not disappear in the board's metal plate (13 of 16 larger boards). Either lift the drive onto the plate, leave an opening in the plate, or hide that plate until the drive is in | The player buys and fits a part and then cannot see it; heatsink drives poke through. Check in a render first | Small |
| 2 | Mini-ITX screws: move to (33.0, 6.35), (165.1, 6.35), (10.2, 163.8), (165.1, 163.8), and notch the rear cover | One screw is inside a power plug; the others are up to 34 mm off | Small |
| 3 | M.2 screw on the end of the drive, half-circle notch, and a connector on the board | The one screw of this part holds nothing now | Small |
| 4 | Three chip outlines: 40 x 40 with a plain lid (E1), 37.5 x 45 with long ears (V2), 40 x 40 with eight cut-outs (K1). Add a gold corner triangle, thin the green board from 3.6 to about 1.5 mm | Chips are held, bought and looked at closely, and today only a label colour separates 22 of them | Medium |
| 5 | Socket: a frame that closes over the chip, and a bent lever hooked to it | The chip now lies loose on top | Medium |
| 6 | Card brackets 120 mm long with a bent top tab, and some detail on the upper face of the cards | Visible beside the graphics card | Small; check the case back and neighbours |
| 7 | Memory: a notch in the gold strip; on the bare stick 8 chips in two groups of four | Cheap; the notch explains which way round | Small |
| 8 | Mounting holes with a metal ring on the board print, at all nine real positions | Shows where screws go, before the board is in | Small, print only |
| 9 | Longer slot latch, a fan plug near the memory, a front USB plug | Nice detail | Small |
| 10 | Workstation boards: socket on its side, memory above and below | True, but few players know it, and it moves memory, cooler and hoses | Large; I would skip it |

Leave alone: board outlines, socket centre, slot rows, power plugs, memory sizes and slots, workstation chip size, big screw heads (they help the player).

### Gaps
- Nothing here was checked in the running game. Items 1 to 3 rest on arithmetic from the code.
