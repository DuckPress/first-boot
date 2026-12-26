# Right sizes hide wrong details

The game's models are close to real hardware in size and wrong mostly in detail. Boards, memory, drives, power supplies, radiators, tall cases and most graphics cards sit within about 10% of real ones, and several match to the millimetre. The errors a player will see are of three kinds. Some parts **look like mistakes**: a drive that disappears inside the board on 13 of 16 larger boards, a support post that stops about 98 mm above the floor, two holes in the number pad. Some **shapes are too simple**, above all the fans, which appear in nearly every PC and have straight, narrow blades. And a few **things really are the wrong size**: headphones with cups about 40% too small, small cases up to 73% too large in volume, and a tower on the main bench drawn more than twice as tall as life. Most of the best fixes change only the drawing. Five starting jobs give the largest gain for the work: open the board's metal over the drive, reshape the case fan, sink the graphics card fans, clean up the flagship card, and redraw the headphones.

## How to read the numbers

Facts, calculations and opinion are kept apart with these marks.

| Mark | Meaning |
|---|---|
| no mark, with a link | Read on the linked page or in the linked document |
| **[summary]** | Seen only in a search summary, because the page refused or was not opened. A good lead, not proof |
| **[photo]** | Judged by eye or scaled from a photograph or a manual's drawing. Allow about 5% |
| **[calc]** | Worked out from other numbers |
| **[confirmed]** | Checked on the game's real models on 26 December 2026 |

Game sizes come from the measurements and the code, at 90 mm to the unit. The room uses its own scale, explained near the end. Differences are game minus real. **Every "Notice?" answer, the ranking and every suggested fix are opinion.** Nobody play tested any of this and no fix was tried. Real products are evidence only, and the game should keep its invented names.

## One list of fixes, ranked across everything

The order weighs how visible the fault is, how many PCs show it, and how little has to change. "Touches" says what else a fix reaches. I checked that column against the code:

- **Drawing** means nothing but the look changes.
- **Click spots** means a position in `layout.js` moves. A test checks that every spot can be reached.
- **Saved games** keep one on/off mark per screw and no positions. Moving a screw is therefore safe. Adding a screw or a new slot is not.

### Do first: 1 to 12

| # | What is wrong | Real | Drawn | Notice? | Touches |
|---|---|---|---|---|---|
| 1 | A fitted M.2 drive sinks into the board's metal plate on 13 of 16 ATX and mATX boards | The plate [comes off, the drive goes in, the plate goes back](https://download-2.msi.com/archive/mnu_exe/mb/PROB650-AWIFI_EN.pdf) | 0 to 14% of a bare drive can be seen. Drives with a heatsink poke through **[confirmed]** | **Yes**, the part you fitted is gone | Drawing, if the plate gets an opening |
| 2 | Case fans: straight thin blades, small hub, stubs through the frame, open corners | [Curved blades with a wide root](https://www.hwcooling.net/en/pccooler-cps-f5-r120-bk-mid-range-attacking-the-top-review/). Hub [50 to 59 mm on large ones](https://techpowerup.com/review/ekwb-vardar-evo-120er/3.html) **[summary]**. Holes [105 mm apart](https://noctua.at/en/products/fan/nf-a12x25-pwm/specification) **[summary]** | Same width from hub to tip. Hub 31 mm. No holes. Frame 123.9 mm in place of 120 | **Yes**, on nearly every PC | Drawing |
| 3 | Graphics card fans hang below the cover, on all 21 cards with a fan | Level with the cover or below it on five cards **[photo]** ([example](https://www.kitguru.net/wp-content/uploads/2022/10/overview1-7.jpg)) | Rings stick out 5 to 13 mm | **Yes** | Drawing. Cards get smaller, so nothing new can collide |
| 4 | Flagship cards: post ends in the air, tilted coloured plates, straight copper pipes outside | A [support that reaches](https://www.kitguru.net/components/graphic-cards/dominic-moass/asus-rtx-4090-tuf-gaming-oc-review/all/1/?PageSpeed=noscript). Pipes are nickel, seen [as bends in a gap](https://www.kitguru.net/wp-content/uploads/2022/10/power-1.jpg) **[photo]** | Post ends 98 mm above an ATX floor, 40 mm in mATX **[calc]**. Plates tilt 17 degrees | **Yes** | Drawing if the post goes. A longer post touches cable routes and tests (see below) |
| 5 | Headphones too small and too squat | [155 x 87 x 190 mm](https://www.hp.com/ie-en/products/accessories/product-details/product-specifications/2102196344). Pads [about 100 x 80](https://www.newegg.com/Brainwavz-Headphones-Accessories/BrandSubCat/ID-117439-70) **[summary]** | 125 x 54 x 100 without the stand. Round 49 mm pads on 54 mm cups | **Yes** | Drawing and the desk slot size. Tests skip desk things, so look by eye |
| 6 | No ports on the front or top of any case | [1 USB-C, 2 USB-A, 2 audio](https://www.fractal-design.com/products/cases/north/north/chalk-white/) is typical | A power button only | **Yes**, on bench and shelves | Drawing |
| 7 | Number pad `+` and `Enter` are one row tall | Two rows (common knowledge, no source) | A dark hole under each | **Yes** | Drawing and key layout, including the flat keyboard in the shop computer. A test expects 104 keys |
| 8 | Screws in the wrong place: three on Mini-ITX boards, one on every M.2 drive | Mini-ITX at [(33, 6), (10, 164), (165, 164) mm](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf). Drive screw [on the end edge](https://myriad.splitkb.com/assets/pdf/m2_spec.pdf) | (67, 7), (8, 141), (162, 141). Drive screw 9.5 mm past the end **[confirmed]** | Up close. One sits inside a power plug | Click spots and tests. The rear cover needs a notch |
| 9 | No name on the edge of any graphics card | Large printed or [lit lettering](https://lanoc.org/review/video-cards/nvidia-rtx-5090-founders-edition?start=2) | A plain coloured bar | **Yes**, this edge faces the glass | Drawing |
| 10 | All everyday processors share one square shape | [45 x 37.5 mm](https://edc.intel.com/content/www/us/en/design/ipla/software-development-platforms/client/platforms/alder-lake-desktop/12th-generation-intel-core-processors-datasheet-volume-1-of-2/package-mechanical-attributes/) or [40 x 40](https://en.wikipedia.org/wiki/Socket_AM5) with [eight cut-outs in the lid](https://www.club386.com/this-is-what-ryzen-7000-series-cpus-look-like-underneath-the-heatspreader/) | 45 x 45, green board 3.6 mm thick (real 1.1) | **Yes**, in the hand and the shop | Drawing |
| 11 | Keycaps are flat blocks with wide gaps | About [18 mm wide](https://reddit.rtrace.io/r/MechanicalKeyboards/wiki/keycap_guides) **[summary]**, 1 mm gap **[calc]**, sloping sides, a [height for each row](https://keysfusion.com/blog/keycap-guides/what-is-cherry-profile/) | 16 mm wide, 2 mm gap, straight sides, all rows level | **Yes** | Drawing. Watch speed with 104 keys |
| 12 | PCs on the second bench and in the window are too big | A 506 mm tower | 809 to 865 and 877 to 937 mm, so 60 to 85% too tall **[calc]** | **Yes**, beside one at half the scale | Two numbers in `scene.js`, plus how they stand |

### Do next: 13 to 26

| # | What is wrong | Real | Drawn | Notice? | Touches |
|---|---|---|---|---|---|
| 13 | Power supply is a plain box with a label | [Fan, inlet and switch](https://xDevs.com/doc/xDevs.com/Neutron/pdf/ATX12V_PSDG_2_2_public_br2.pdf). Plugs [about 52 mm](https://uk.rs-online.com/web/p/wire-housings-plugs/6704565P?gb=s) **[summary]** and 18 mm wide **[calc]** | No fan, no switch, nine equal black squares | **Yes**, in shop and hand | Drawing |
| 14 | Water block on the processor has no bracket and no ports | [94.5 x 94.5 x 33 mm, two ports](https://www.igorslab.de/wp-content/uploads/2024/03/EK-IM-3831109857663.pdf) **[summary]** | 70 x 70 x 35, bare | **Yes** | Drawing. Its two screws are already 94 x 90 mm apart, so a 94 mm bracket meets them **[calc]** |
| 15 | Back of the case: no rear fan inside, a blank sheet outside | One [120 mm rear mount](https://www.corsair.com/us/en/p/pc-cases/cc-9011200-ww/4000d-airflow-tempered-glass-mid-tower-atx-case-black-cc-9011200-ww), a [159 x 44 mm port opening](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf), slot covers | None of them | **Yes**: inside on the bench, outside on shelves and in arms | Drawing for a fixed grille. A fan the player can fit would touch rules, saves and tests |
| 16 | Sleeved main cable is a thin bundle | [24 wires](https://www.newegg.com/p/3C6-00U6-004K3) **[summary]** as wide as their 51.6 mm plug | 6 strands, 13 mm wide (-75%) | **Yes** | Cable drawing. A flat ribbon turns corners differently, so routes and tests need a look |
| 17 | Hard tube bends too sharply | [30 to 35 mm radius on 16 mm tube](https://www.printables.com/model/124629-tube-bending-kit-for-16mm-od-acrylic-or-petg-hard-) **[summary]**, about 28 on 14 mm **[calc]** | 12.7 mm (-55 to -64%) | **Yes** | One number, but a test checks tubes against walls, card, memory, pump and tank |
| 18 | Loose tube changes size when fitted | 13, 14 and 16 mm, by their labels | Loose 9.9, 9.9 and 13.5. Fitted 16.2, 16.2 and 18.9 | **Yes**, 14 mm tube grows 64% | Drawing for the loose ones. Leave the fitted ones thick |
| 19 | Tools say "garage", not "PC shop" | A repair kit has [bits, tweezers, spudgers and a wrist strap](https://www.ifixit.com/Store/Tools/Pro-Tech-Toolkit/IF145-307) | Four square-handled drivers, pliers without jaws, a coil | **Yes** | Drawing |
| 20 | Chair floats and cannot go under the desk | Seat [375 to 512 mm high](https://www.upliftdesk.com/blog/office-chair-height/) **[summary]** | 555 to 593 mm, feet 76 to 81 mm off the floor | **Yes** | Drawing |
| 21 | Workstation blower cards have the wrong fan and socket | Many-bladed wheel **[photo]** ([picture](https://www.servethehome.com/wp-content/uploads/2023/03/NVIDIA-RTX-6000-Ada-Card-Front-1.jpg)). Socket [on the end face](https://images.nvidia.com/aem-dam/Solutions/design-visualization/quadro-product-literature/proviz-rtx-ada-gen-online-qsg.pdf) | Ordinary 7-blade fan. Socket on the glass side, about 100 mm away | Up close | Wheel: drawing. Socket: cable end and tests |
| 22 | Card backs are too closed | [Openings of about 10 cm](https://www.kitguru.net/components/graphic-cards/dominic-moass/asus-rtx-4090-tuf-gaming-oc-review/all/1/?PageSpeed=noscript). The flow-through kind has [fins behind both fans](https://lanoc.org/review/video-cards/nvidia-rtx-5090-founders-edition?start=2) | 45 mm of slits, none on the flagship, a solid sheet on Tiger 85 | **Yes**, the back faces up | Drawing |
| 23 | Tower coolers: pipes miss the base, nothing holds the cooler, half the fins | Pipes [start in the base](https://techpowerup.com/review/scythe-fuma/3.html), a kit has [bars and screws](https://noctua.at/pub/media/blfa_files/manual/noctua_nh_u12s_chromax.black_en_web_1.pdf), [40](https://www.tweaktown.com/reviews/6958/cryorig-h7-cpu-cooler-review/index.html) to [57 fins](https://techpowerup.com/review/cooler-master-hyper-212x/3.html), all **[summary]** | 4 of 8 pipes miss on Tower, 12 of 16 on dual towers. No bar. 16 to 25 fins | Up close | Drawing. Watch speed in a full shop |
| 24 | Power plugs do not fit the card's socket | One 8-pin is about 18 mm wide **[calc]** and rated [150 W](https://corsair.com/explorer/diy-builder/power-supply-units/native-12v-2x6-vs-8-pin-to-12v-2x6-what-is-the-difference) **[summary]** | Socket 38 mm, plug 18 mm, on every card over 75 W | Up close | Drawing. Narrow socket up to about 225 W, two plugs above |
| 25 | Counter too low | [Up to 915 mm](https://www.access-board.gov/ada/chapter/ch09/) for an accessible one **[summary]** | 758 to 810 mm | **Yes**, a customer stands beside it | The PC, bell, till and hands all rest on it |
| 26 | Slot covers do not line up with the cards | [20.32 mm apart](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf), [7 on ATX](https://www.fractal-design.com/products/cases/north/north/chalk-white/), [4 on mATX](https://lian-li.com/product/a3-matx/) | 6 slits, 14.4 mm apart, starting too low | From the side | Drawing |

### Later, or only with care: 27 to 38

| # | What is wrong | Real | Drawn | Notice? | Touches |
|---|---|---|---|---|---|
| 27 | Processor lies loose on its socket | A frame [closes over the lid's edge](https://download-2.msi.com/archive/mnu_exe/mb/PROB650-AWIFI_EN.pdf), held by a bent lever | Chip on top of the frame, straight bar beside it | Builders | Drawing, if it does not become a new step |
| 28 | Graphics card bracket stretches with the card, and is blank | [Always 120 mm](https://en.wikipedia.org/wiki/Peripheral_Component_Interconnect), with [four sockets](https://lanoc.org/review/video-cards/nvidia-rtx-5090-founders-edition?start=2) | 122 to 160 mm, no sockets | In the hand | Drawing |
| 29 | Small cards: short bracket, blank top, tall capture card | Bracket [120 mm](https://en.wikipedia.org/wiki/Peripheral_Component_Interconnect). Capture board [56 mm high](https://pugetsystems.com/parts/Controllers/Elgato-Game-Capture-4K-Pro-HDMI-PCI-E-Capture-Card-15720) | 94.5 and 90 mm | Up close | Drawing. Check neighbours |
| 30 | Quiet pump is the same box as the strong one | [Round, 66 x 57 mm](https://www.caseking.de/en/aqua-computer-d5-next-pump/WAPU-158.html) **[summary]** | 76 x 70 x 49 mm box | Builders | Drawing, but its two screws sit on the flat front, so it needs a foot |
| 31 | Upright mouse has a low nose | [About 60 mm high](https://www.eloshapes.com/mouse/compare?p=logitech-mx-vertical) near the front **[photo]** | About 43 mm (-28%) | Shape only | Drawing |
| 32 | Front fans and front radiators blow out of the case | Front fans [blow in](https://www.corsair.com/us/en/explorer/diy-builder/fans/how-to-tell-which-way-pc-fans-will-blow/) | Blade tilt pushes air out **[calc]** | Builders | Drawing: tilt the blades the other way there |
| 33 | Tall memory "raises" single towers and the Archway | Single towers [do not overhang memory](https://www.quietpc.com/nh-u12s). C-shapes [clear 70 mm](https://www.quietpc.com/nh-c14s) | 20 mm of clear air in the picture, yet the rule adds 11 mm | Only when refused | **Fit rule** and tests |
| 34 | Memory and M.2 lack their notches, boards lack the M.2 connector | [Notch 5.6 mm off centre](https://www.kingston.com/datasheets/KVR32N22S8_8.pdf) on DDR4. [Half-circle](https://myriad.splitkb.com/assets/pdf/m2_spec.pdf) at the drive's end | None | In the hand | Drawing |
| 35 | Yak 16 is twice as thick as its class | [241 x 112 x 20 mm, one slot](https://www.pugetsystems.com/parts/Video-Card/NVIDIA-RTX-PRO-4000-Blackwell-24GB-PCI-E-16228) | 241 x 111 x 38 mm | Builders | **Part data**. The fit rules and shop text read it, so more cases will take it |
| 36 | The PC on the main bench is twice life size | 506 mm | 1124 to 1201 mm (+122 to +137%) **[calc]** | **Yes**, when walking | Bench camera, hands, dust and lamps |
| 37 | Power supply stands open on the case floor | [A cover, with drives on it](https://www.corsair.com/us/en/p/pc-cases/cc-9011200-ww/4000d-airflow-tempered-glass-mid-tower-atx-case-black-cc-9011200-ww) | None | **Yes** | Hides screws, drive, pump, tank and cable starts |
| 38 | Small cases are too large | Volumes from three makers, in the case table below | mATX +28 to 53%, ITX towers +30 to 43%, sandwich +73% **[calc]** | **Yes**, beside an ATX case | **Everything**: slots, clearances, cable paths, tests |

Rank 36 has more effect than its place suggests. It stands low because it touches the most delicate part of the game, and rank 12 delivers part of the gain for two numbers. Rank 33 looks worse than it is: only one memory kit, Flux 64 GB, is over the 45 mm limit. It wrongly blocks Tower and Whisper Tower in Crate and four ITX cases, and Stubby Tower and Archway in Breadbox **[calc]**.

Cheap extras can ride along with any of these: a larger hub, rubber lips on cable holes, thinner processor and card cables, a cord on the soldering iron and mat, taller fittings for soft tube, thicker copper radiators, a 92 mm fan on Stubby Tower, legends on office keyboards, and a steeper typing angle. I would skip turning workstation boards into their real layout. It is true to life, but it moves memory, cooler and hoses for something few players know.

## Every kind of model in one line

"Leave" means spend no time on it. A number points to the list above.

| Kind | How close | Largest error | Leave alone? |
|---|---|---|---|
| ATX cases | Good outside | No ports, rear fan or power supply cover | Size yes. Details 6, 15, 26, 37 |
| mATX cases | Fair | +28 to 53% volume | 6, 15. Size is a big job (38) |
| ITX tower cases | Fair | +30 to 43% volume | Same |
| Console cases | Very good | +15% volume, no ports | Yes, after 6 |
| Sandwich cases | Poor in size | +73% volume | 38 |
| ATX and mATX boards | Excellent layout | Drive hidden in metal | Layout yes. Fix 1 |
| Mini-ITX boards | Good | Screws up to 34 mm off | Fix 8 |
| Workstation boards | Outline fair, layout ordinary | Socket and memory stand the wrong way | Yes |
| Everyday processors | Poor in shape | Square where one kind is oblong, no cut-outs | Fix 10 |
| Workstation processors | Very good | +4% wide | Yes |
| Sockets | Good size | Nothing holds the chip | 27, later |
| Memory | Excellent size | No notch | Yes, apart from 34 |
| M.2 drives | Exact size | Screw 9.5 mm too far | 8, 34 |
| Big drives | Very good | Drive 10% thin | Yes |
| Power supplies | Exact width and height | No fan, switch or true sockets | Size yes. Fix 13 |
| Single-fan cards | Very good size | Fan 12 to 13 mm below the cover | 3, 9 |
| Dual and triple-fan cards | Very good size | Fans 9 to 10 mm below | 3, 9, 22 |
| Flagship cards | Excellent size | Loose post, plates and pipes | 3, 4, 9 |
| Flow-through card | Exact size | Closed back, fans 11% small | 3, 22 |
| Blower cards | Exact but for Yak 16 | Wrong kind of fan, Yak 16 +90% thick | 21, 35 |
| Hybrid cards | Very good | Fan 7 to 11% small, 5 mm proud | Yes, after 3 |
| Water-block cards | Good | Terminal about 10 mm low | Yes |
| Tower coolers | Very good size | Pipes miss the base | 23 |
| Low profile and top-flow coolers | Good | Saucer 25 to 32% small for its height | Yes |
| Round and flower coolers | Not checked, no real size found | Puck's pins 17 mm too far apart | Yes |
| Passive coolers | Good | Wreath 28% narrow, on purpose | Yes |
| All-in-one coolers | Excellent | Hoses to a top 240 about 40% short **[summary]** | Yes |
| Processor water blocks | Poor | No bracket, about 26% narrow | 14 |
| Case fans | Right frame, wrong blades | Hub about 40% small, tips cover under half the circle | Fix 2 |
| Loop radiators | Good | 27 mm thick where a medium one is 44 | Yes, optional |
| Pumps | Strong one good, quiet one wrong | Box in place of a round can | 30 |
| Tanks | Good | 29% shorter than one 200 mm example | Yes |
| Fittings | Good | Soft-tube kind 38% low | Yes |
| Tube and bends | Poor | Bend radius under half | 17, 18 |
| Small expansion cards | Fair | Bracket 21% short | 29 |
| Light strips | Excellent | None that shows | Yes |
| Light hub | Fair | 21 to 32% small | Yes, optional |
| Small case screens | Very good | 5 mm | Yes |
| Cables and plugs | Plugs good, cables poor | Main ribbon 75% narrow | 16, 24 |
| Keyboards | Good footprint | Cap shape. Split board one slab, 21% narrow | 7, 11 |
| Mice | Good, best of the desk things | Badger's nose 28% low | Yes, apart from 31 |
| Headphones | Poor | Height -47% | Fix 5 |
| Shop furniture | Good, two misses | Chair floats, counter 11 to 17% low | 20, 25 |
| Tools | Poor | Wrong set, wrong shapes | 19 |
| PCs standing in the room | Poor | Up to +137% tall | 12, then 36 |

## Inside the case, layout is right and surfaces are wrong

### Tall cases match, small ones do not

The [outside of the cases](../research_notes/Game%20models%20against%20real%20hardware/pictures/cases.jpg) and the [six finished PCs](../research_notes/Game%20models%20against%20real%20hardware/pictures/whole_pcs.jpg) show the pattern. Sizes are depth x height x width in mm, feet included. Volume is a plain box around the case **[calc]**.

| Case | Real | Drawn | Volume |
|---|---|---|---|
| ATX | [453 x 466 x 230](https://www.corsair.com/us/en/p/pc-cases/cc-9011200-ww/4000d-airflow-tempered-glass-mid-tower-atx-case-black-cc-9011200-ww), [447 x 469 x 215](https://www.fractal-design.com/products/cases/north/north/chalk-white/) | 476 x 506 x 208 | +3 to +11% |
| mATX | [350 x 460 x 205](https://www.asus.com/motherboards-components/cases/prime/asus-prime-ap201-microatx-case/techspec/) (which side is which: **[summary]**), [443 x 322 x 194](https://lian-li.com/product/a3-matx/) | 453 x 448 x 208 | +28 to +53% |
| ITX tower | [376 x 292 x 185](https://www.igorslab.de/wp-content/uploads/2022/02/Product-Sheet-MasterBox-NR200P-Color-Variants.pdf) **[summary]** | 367 x 381 x 208 and 344 x 407 x 189 | +30 to +43% |
| Console | [374 x 395 x 110](https://www.fractal-design.com/products/cases/ridge/ridge/white/) | 394 x 416 x 114 | +15% |
| Sandwich | [343 x 218 x 153](https://www.fractal-design.com/products/cases/terra/terra/terra-jade/) | 391 x 254 x 199 | +73% |

The small towers are tall because the power supply always sits under the board, while the A3-mATX puts it [in front or beside it](https://lian-li.com/product/a3-matx/). That is a choice in the layout, so shrinking them means moving every slot. ATX cases are about 22 mm narrow against one example because the board wall is also the outer wall. Real cases keep [25 to 30 mm for cables](https://www.fractal-design.com/products/cases/north/north/chalk-white/) behind it.

What is missing shows more than what is mis-sized. On the bench the camera turns only 63 degrees each way, so the outside of the back is never seen there **[confirmed]**. Builders will still look behind the cooler for a rear fan. On shelves, on the counter and in customers' arms the back does come into view, and in the code it is one plain sheet. A 120 mm grille fits above the card beside the port covers on paper **[calc]**. One drawn grille outside, with a port field and slot covers, would serve both views.

### Boards are accurate enough to trust

The [boards](../research_notes/Game%20models%20against%20real%20hardware/pictures/motherboards.jpg) follow real layouts closely. ATX is [243.8 x 304.8 mm](https://xdevs.com/doc/_PC_HW/Form_factors/atx2_2.pdf) and is drawn at 244 x 304.8. The socket centre is within 5 mm of [two](https://download.asrock.com/Manual/Z790%20Pro%20RS.pdf) [real boards](https://download-2.msi.com/archive/mnu_exe/mb/PROB650-AWIFI_EN.pdf) **[photo]**, card slots are within 1 mm, and the four ATX and mATX screws match real holes to 0.4 mm. Real ATX boards use nine screws. Four is a fair shortcut, and changing the number would touch saved games.

The hidden drive is the one serious fault. Bare drives are fully visible on Moss, Slate and Perch M and on all four ITX boards **[confirmed]**. Nine boards show 14% of the drive, and Basalt Pro, Veil, Perch White and Bastion Max show nothing. Drives with a heatsink show fully except on Basalt Pro and Bastion Max, where 43% is visible, but they do so by passing through solid metal. An opening in the plate cures both cases. Hiding the plate until the drive is in would need the board to know what is fitted.

### Processors are the clearest shape error on the board

[Every everyday chip](../research_notes/Game%20models%20against%20real%20hardware/pictures/processors_memory_drives_screens.jpg) is the same 45 mm square, and only a label colour separates 22 of them. The three game families have natural stand-ins: a plain 40 mm square for E1, an oblong with long ears for V2, a square with eight cut-outs for K1. Add a gold corner triangle, since that is how a builder knows which way round the chip goes. Lid details here are scaled from manual pictures **[photo]**, because no drawing with lid sizes would open. The workstation chip needs nothing: [58.5 x 75.4 mm](https://en.wikipedia.org/wiki/Socket_sTR5) against 60.8 x 76.5.

### Memory, drives, screens and strips need almost nothing

| Part | Real | Drawn |
|---|---|---|
| Memory, length x bare height | [133.35 x 31.25](https://www.kingston.com/datasheets/KVR32N22S8_8.pdf) | 133.2 x 31 |
| Memory with heatsink, heights | [35, 44, 56](https://www.corsair.com/explorer/diy-builder/memory/ddr5-memory-module-dimensions/) | 37, 44, 56 |
| M.2 drive | [22 x 80](https://myriad.splitkb.com/assets/pdf/m2_spec.pdf) | 22 x 80 |
| M.2 with heatsink, at most | [80.15 x 25 x 8.88](https://download.semiconductor.samsung.com/resources/data-sheet/Samsung_NVMe_SSD_990_PRO_with_Heatsink_Datasheet_Rev_2.0_10129695053410.pdf) **[summary]** | 81 x 24 x 10 |
| Big drive | [147 x 101.6 x 26.1](https://members.snia.org/document/dl/25862) at most | 144 x 99 x 23.4, bracket 28.8 high |
| Power supply, ATX | [150 x 86 x 140](https://xDevs.com/doc/xDevs.com/Neutron/pdf/ATX12V_PSDG_2_2_public_br2.pdf), an 850 W one [160 deep](https://www.gigabyte.com/Power-Supply/GP-AP850GM/sp) **[summary]** | 150 x 86 x 160 |
| Power supply, SFX | [125 x 63.5 x 100](https://xdevs.com/doc/_PC_HW/Form_factors/SFX12V.pdf) | 125 x 64 x 100 |
| Light strip, length | [400](https://deepcool.com/products/Accessories/accessories/EA080-ARGB-LED-Strips/2024/19151.shtml), [430](https://www.corsair.com/us/en/p/ambient-lights/cl-9011138-ww/ls430-aurora-rgb-light-strips-430mm) | 300, 400, 430 |
| Light hub | [86 x 56 x 14](https://arctic.de/Case-Fan-Hub) **[summary]** | 68 x 38 x 14 |
| Small screen | [85 x 55 x 8](https://www.newegg.com/p/3C6-0748-000D0) **[summary]** | 80 x 60 x 7. The larger Billboard was not checked |

All sizes in mm. A bare 8 GB stick really has [eight chips on one side](https://www.kingston.com/datasheets/KVR32N22S8_8.pdf), and the game draws sixteen on two. The hub hangs in plain sight where a builder would hide it, which is fair because the player has to click it.

### Cables and supplies want truer faces

The [power supplies and cables](../research_notes/Game%20models%20against%20real%20hardware/pictures/power_supplies_cards_hub_cables.jpg) have the right outer size and little on their faces. The supply's fan belongs on one of the two large faces, usually [turned to the floor](https://www.corsair.com/explorer/diy-builder/power-supply-units/psu-fan-up-or-down-how-to-mount-your-psu/) once fitted. A grille there helps the item in the shop and in the hand, and changes nothing you see inside the case. The 24-pin plug is right to 4% in width. The cable behind it is not: a real set spreads 24 wires as wide as the plug, held flat by combs. Twelve fatter strands in one visible row would read the same at this distance.

Small cards sit exactly on the slot pitch, and their contacts are within 3 mm. From above, the side the player sees, they are blank sheets. A few printed lines would do more than a new size.

## Cards, coolers and loops fail at the moving parts

### Graphics cards: keep every size, change the fans

| Class | Real, length x height x thickness, mm | Drawn, mm |
|---|---|---|
| Single fan | [172 x 125 x 43](https://wccftech.com/msi-introduces-the-rtx-3060-ti-aero-itx-graphics-card/) | 172 x 126 x 42 |
| Dual fan | [245 x 120](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2), [40 thick](https://www.storagereview.com/?p=144546) **[summary]** | 230 x 123 x 50 |
| Triple fan | [about 340 long, 50 thick](https://www.hwcooling.net/en/msi-geforce-rtx-5070-ti-gaming-trio-oc-plus-review-for-picky-users/2/), [348 x 146 x 72](https://lanoc.org/review/video-cards/asus-tuf-gaming-rtx-5070-ti-oc?start=2) | 305 to 330 x 138 to 140 x 65 |
| Flagship | [348 x 150 x 73](https://www.kitguru.net/components/graphic-cards/dominic-moass/asus-rtx-4090-tuf-gaming-oc-review/all/1/?PageSpeed=noscript) | 355 x 149 x 75 |
| Flow-through | [304 x 137 x 40](https://lanoc.org/review/video-cards/nvidia-rtx-5090-founders-edition?start=2) | 304 x 137 x 40 |
| Blower, 200 to 300 W | [267 x 112 x 42](https://www.pugetsystems.com/parts/Video-Card/NVIDIA-RTX-6000-Ada-Generation-48GB-PCI-E-14611/) | 267 x 111 x 39 |
| Hybrid, 450 W | [280 x 140 x 43](https://kitguru.net/components/graphic-cards/dominic-moass/msi-rtx-4090-suprim-liquid-x-review/2) | 285 x 138 x 45 |
| Water block | [21](https://shop.alphacool.com/en/shop/gpu-water-cooling/nvidia/wak-alphacool-es-rtx-5090-reference-1-slot-design-with-backplate) to [34](https://shop.alphacool.com/en/shop/gpu-water-cooling/nvidia/wak-alphacool-core-geforce-rtx-5090-reference-with-backplate) thick | 29 thick |

The fans also cover the right share of the face: 46 to 51% on the flagship against 50% on a real one **[calc]**. The [first](../research_notes/Game%20models%20against%20real%20hardware/pictures/graphics_cards_1.jpg) and [second](../research_notes/Game%20models%20against%20real%20hardware/pictures/graphics_cards_2.jpg) card pictures show what goes wrong instead: hoops hang under the cover like baskets, worst on the single-fan cards. The cause is a helper that reuses the case fan. A card fan has no fixed hoop. Its ring [joins the blade tips and turns with them](https://lanoc.org/review/video-cards/nvidia-rtx-5070-founders-edition?start=2), inside [an opening a little larger than the fan](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2). A dark disc behind the blades is enough if real openings cost too much.

The flagship's post needs a decision. Lengthening it looks simple, but the cable router treats an air-cooled card as one box around everything drawn on it. A post to the floor would stretch that box to the floor and push cables around empty space. It would also pass right at the front face of the water tank **[calc]**. **Removing the post is the safe choice.** If you want to keep it, draw it as part of the case and leave the card alone.

Hybrids and water-block cards follow the earlier research well: one fan and two thick hoses on the first, a thin slab with a terminal on the second. Their terminal stands 18 to 20 mm above the card edge where three blocks give 28.6 **[calc]**.

### One better fan improves nearly every PC

The frame is right at [120 x 120 x 25 mm](https://antec.com/product/cooling/luna360-argb), and so is the count of 7 or 9 blades. The [fan picture](../research_notes/Game%20models%20against%20real%20hardware/pictures/fans_and_strips.jpg) shows blades like flat paddles that cover only 44 to 47% of the circle at their tips **[calc]**, plus small stubs poking through every edge. The code means to sweep the blades but measures from the wrong point, so the whole curve is 1.8 mm. Because towers, radiators and case fans all use this one drawing, it is the best single job in the report after the hidden drive. A hub of about 42 mm is a compromise: the sourced hubs are the large kind.

### Coolers are the right size and badly plumbed

| Cooler | Real, width x depth x height | Drawn |
|---|---|---|
| Single tower | [125 x 71 x 158](https://www.quietpc.com/nh-u12s) | 124 x 79 x 156 |
| Dual tower, 120 mm fans | [125 x 135 x 155](https://www.newegg.com/p/1EF-023W-012P7) **[summary]** | 131 x 140 x 159 |
| Dual tower, 140 mm fans | [150 x 161 x 165](https://www.quietpc.com/nh-d15) | 131 x 140 x 164 to 166 |
| Top-flow | [140 x 163 x 142](https://www.quietpc.com/nh-c14s) | 135 x 138 x 129 |
| Low profile, 92 mm fan | [94.5 x 95 x 47](https://www.newegg.com/thermalright-axp90-x47/p/13C-000Y-000F8) **[summary]** | 96 x 100 x 49 |
| Large passive tower | [154 x 152 x 158](https://www.hwcooling.net/en/?p=61266) | Menhir 148 x 134 x 153, Monolith 146 x 122 x 153 |
| Small passive block | [95 x 95 x 69](https://icecat.co.uk/en-my/p/arctic/acalp00024a/computer+cooling+systems-4895213701303-alpine+12+passive-58911697.html) **[summary]** | Cairn 94 x 94 x 64, plus feet |
| Passive ring | [155 across, 113 high](https://quietpc.com/nofan-cr-80eh) | Wreath 111 across, 103 high |
| All-in-one, 360 mm radiator | [397 x 120 x 27](https://antec.com/product/cooling/luna360-argb) | 397 x 120 x 27 |

Seen in the [cooler picture](../research_notes/Game%20models%20against%20real%20hardware/pictures/coolers.jpg), towers pass at a glance. From below, straight pipes run past a 45 mm base and end in the air. Archway and Menhir already bend their pipes properly, so the method exists. Tower, Whisper Tower and Twin Peak are also drawn 4 to 6 mm taller than the height the fit rules use, and **Stubby Tower is 17 mm taller than its label** (145 against 128), because its full-size fan stands above the fins.

### Water loops need rounder shapes

The [loop parts](../research_notes/Game%20models%20against%20real%20hardware/pictures/water_loop_parts.jpg) are close in width: the tank glass is 57.6 mm against [60](https://www.scan.co.uk/products/ek-quantum-kinetic-tbe-200-d5-reservoir-60mm-diameter-d-rgb-silent-operation-plexi) **[summary]**, and fittings for hard tube are 21.6 mm against [22](https://mdcomputers.in/ek-quantum-torque-hdc-14-satin-titanium.html) **[summary]**. Radiators borrow the all-in-one's body, so they are [10 to 13 mm narrow](https://xtremerigs.net/2015/02/11/hardwarelabs-nemesis-360-gts-radiator-review/2) and the dear copper ones look like the cheap ones. The strong pump is fairly drawn as a box, within 13 mm of [63 x 68 x 55](https://www.scan.co.uk/products/ekwb-ek-xtop-ddc-32-pwm-elite-acetal-including-pump-4-pin-pwm-fan-header-2x-g1-4-threaded-ports) **[summary]**.

Bends matter most, because bending tube is a job in this game. For a 28 mm radius, a corner must use about 40 mm of each leg in place of 18 **[calc]**. Short legs already limit themselves, but a test walks every tube through the case and will fail if a wider curve cuts into a part. Try the number first and read what the test says.

## At the desk, only the headphones need a redraw

The [desk picture](../research_notes/Game%20models%20against%20real%20hardware/pictures/keyboards_mice_headphones.jpg) shows the odd one out. A headphone cup is drawn narrower than a mouse, 54 against 58 mm, when in life it is about half as wide again. The arch leaves 92 mm for a head, and an average man's head is [154 mm wide](https://ergocenter.ncsu.edu/wp-content/uploads/sites/358/2026/02/01-Anthropometry-Summary-Tables.pdf). Closed and gaming pairs still pass at a glance. Open pairs do not, since three rings look like a target and not a grille. A redraw wants oval cups of about 100 x 80 mm, a flat band, a yoke and slider on each side, and a taller stand. Put the boom on the left, where headsets [usually carry it](https://www.corsair.com/explorer/gamer/headsets/virtuoso-pro/) **[summary]**.

Keyboards are 3 to 8% narrow, on purpose, to fit the bench. A full-size board is 418 x 125 mm against [441.5 x 149](https://logitech.com/en-gb/product/wireless-keyboard-k270) **[summary]**. Keys are 18 mm apart against [19.05](https://deskthority.net/wiki/Keycap_size_by_keyboard). Leave both. What says "toy" is the cap: one shared shape with sloping sides, stretched for each key, would close the gaps at the foot and part the tops. Boards are also all 4 degrees steep and about 27 mm high, so a dear mechanical one looks as thin as an office one. Real mechanical boards reach [about 44 mm](https://www.rtings.com/keyboard/reviews/keychron/q6) **[summary]**.

Mice are the success here. Earlier research found the old mouse to be a stretched ball. The current ones have the sunken wheel, dark seams, lifted lip and side buttons it asked for. They are drawn about 10% small against targets such as [125 x 64 x 40 mm](https://www.eloshapes.com/mouse/compare?p=logitech-g-pro-x-superlight-2), next to keyboards about 5% small, which nobody will see. Only Badger has the wrong outline.

## The room holds up, the PCs standing in it do not

The room has **two rival scales**. The player's eye height suggests about 200 mm to the unit, and the code for people says 214. The table gives both.

| Thing | Real, mm | Drawn at 200 / 214 |
|---|---|---|
| Player's eye | [1640 for men, 1517 for women](https://ergocenter.ncsu.edu/wp-content/uploads/sites/358/2026/02/01-Anthropometry-Summary-Tables.pdf) | 1660 / 1774 |
| Bench top | [about 914](https://www.woodsmith.com/article/woodshop-ergonomics/) | 769 / 822 |
| Desk top | [700 to 750](https://www.ikea.com.tr/en/ideas/ideal-desk-dimensions) **[summary]** | 690 / 737 |
| Counter top | [up to 915](https://www.access-board.gov/ada/chapter/ch09/) **[summary]** | 758 / 810 |
| Door knob | [865 to 1220](https://www.access-board.gov/ada/chapter/ch04/) | 980 / 1047 |
| Shelf unit | [914 x 457 x 1829](https://www.lowes.com/pd/MonsterRax-Steel-Heavy-Duty-5-Tier-Utility-Shelving-Unit-36-in-W-x-18-in-D-x-72-in-H-Gray/5013582423) **[summary]** | 1336 x 520 x 1680 / 1427 x 556 x 1795 |
| Wall screwdriver | [202 to 225 long](https://uk.rs-online.com/web/p/screwdrivers/4594161) **[summary]** | 415 / 443 |
| Tool board, lower edge | [150 to 300 above the bench](https://boxic24.com/english/ratgeber/tool-pegboard) **[summary]** | 1160 / 1240 above |

The same 506 mm tower is drawn at four sizes: 562 to 601 mm in a customer's arms, on the counter and on shelves, then up to 1201 on the main bench. Its top stands above the player's eyes, where in life it would be at chest height. The [big floor picture](../research_notes/Game%20models%20against%20real%20hardware/pictures/room_big_floor.jpg) shows even the second bench's smaller copy looking like a cabinet. Enlarging things for a first-person camera is normal, but the examples found are rooms made [up to about 25% larger](https://discussions.unity.com/t/understanding-scales-for-first-person/641107), or [things held in the hand](https://dev.epicgames.com/documentation/en-us/unreal-engine/first-person-rendering) that nothing nearby can be compared with.

While working at the bench, the scale does little harm. The gentlest cure is to draw the PC at about half size while the player walks, and grow it as the camera moves in. The cleaner cure keeps it small for good and brings the bench camera closer by the same factor. Settle this before redrawing the tools, because the [tool wall](../research_notes/Game%20models%20against%20real%20hardware/pictures/room_first_shop.jpg) is drawn to the PC's scale and hung high enough to clear it. If the PC shrinks, the tools should shrink by half and come down.

The missing tools are cheap to add: a wrist strap clipped to the mat, tweezers, a plastic pry tool, a small bit driver. The air can and paste, which the player uses all the time, could simply stand on the bench. The narrow counter, large clock, high ceiling and wide monitor are normal for a game. Leave them.

## Where the notes disagree, and what stays unknown

**Room heights.** The measurement file gives 890 mm for the bench, 1295 for the desk and 953 for the counter. Those include the mug, the monitor and the till screen. This report uses the corrected tops.

**The back of the case.** The case notes call the outside of the back unseen. That holds only on the bench. The check on the real models found that PCs are seen from other sides elsewhere, which is why rank 15 stands higher here than in the notes.

**The hidden drive.** The board notes reached it by arithmetic and asked for a render. The check has since confirmed it board by board.

**Water terminals.** The earlier research placed them near the bracket end. A [newer photograph](https://www.kitguru.net/wp-content/uploads/2026/02/P1024981-copy.jpg) shows one at 54% of the length **[photo]**. The game's 56 to 57% is fine.

**Card power plugs.** One set of notes asks for a wider plug on cards over 225 W, the other for a narrower socket under about 200. They describe the same mismatch from two sides. One plug (150 W) plus the slot (75 W) gives 225 as a clean line **[calc]**. Large new cards use [one narrow 12V-2x6 socket](https://www.kitguru.net/components/graphic-cards/dominic-moass/nvidia-rtx-5090-review-ray-tracing-dlss-4-and-raw-power-explored/2/), which the game lacks.

**The DDR5 notch.** Kingston's [own sheet](https://www.kingston.com/datasheets/KVR56U46BS8K2-32.pdf) prints 72.25 mm in its drawing and shows about 68 in its picture **[photo]**. Trust the picture: closer to the middle than on DDR4.

**Passive plate thickness** is [1.5 mm](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics) in one review and [1 mm](https://www.hwcooling.net/en/?p=61266) in another. It does not matter at this scale.

Some gaps remain. The claim that card fans never stick out rests on five photographs. ITX, sandwich and console cases were each checked against one real product, so their percentages describe a gap to a compact example and not to an average. No source gave a real boxed round cooler, the blade circle of a case fan, the taper of a keycap, the width of a headband or the outer size of a 12V-2x6 plug. Loop part sizes are almost all **[summary]**, because shops refused automated reading. Speed was not measured, and fins, keycaps and card openings all add shapes.

## Conclusion

The faults gather where parts turn, bend or hold on to something else: fans, tubes, pipes, screws and brackets. That suggests a test for any new model. Before checking its size, ask what it touches. A screw should meet an edge, a pipe a base, a post a floor.

It also changes how to plan. Ranks 1 to 6, 9 and 10 can go in without touching a fit rule or a saved game, and each can be judged from one picture. The scale of the PC in the room is the only fix here that asks for a design decision, and it settles the tools, the pegboard and how imposing the bench feels. Make that decision before drawing anything else for the walls.
