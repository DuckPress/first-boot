# Graphics cards: real hardware against the drawn models

How to read this file:
- **[R]** the number or statement was read on the page itself. **[S]** it was seen only in a search summary. **[P]** I looked at the photograph and judged or measured it by eye; allow about 5% error. Everything under "Inferences" is my own reasoning or opinion.
- Game sizes come from `game_models_measured.md` and from the code in `src/models.js` (1 unit = 90 mm). "Drawn" ring sizes include the thickness of the ring.
- Real products are evidence only. The game keeps its invented brands.
- Water-cooled cards were researched before in `Shop growth and water cooling/passive_and_wet_cooling.md`. Only new facts and the comparison are here.

## 1. How big are real cards in each class, and do the game's cards fit?

### Takeaway
The outer sizes are good. Almost every card is within about 5% of a real card of the same kind. The clear exceptions are the smallest workstation card, which should be half as thick, and the bracket, which is drawn up to 40 mm too long. What looks wrong is the detail, mainly the fans, and not the size.

### Cited Findings

**Single fan (Pika 40, Pika 50, Lynx 70 Mini)**

| Detail | Real | Game | Difference | Noticed? |
|---|---|---|---|---|
| Small card, high power | 172 x 125 x 43 mm, 200 W, one 8-pin [R] — [Wccftech](https://wccftech.com/msi-introduces-the-rtx-3060-ti-aero-itx-graphics-card/) | Lynx 70 Mini: 172 x 126 x 42 mm, 215 W | 0 / +1 / -1 mm (0 / +1 / -2%) | No, excellent |
| Small card, low power | 167 x 111 x 43 mm, 115 W [S] — [MSI](https://www.msi.com/Graphics-Card/GeForce-RTX-4060-AERO-ITX-8G-OC/Specification); 145 x 120 x 45 mm [S] — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/msi-unveils-one-of-the-tiniest-rtx-5060-gpus-yet-single-fan-inspire-rtx-model-measures-just-145-x-120-x-45mm); 155 x 122 x 39 mm [S] — [Notebookcheck](https://www.notebookcheck.net/Nvidia-AIBs-present-the-first-mini-ITX-RTX-4060-GPUs.718808.0.html) | Pika 40: 168 x 115 x 40 mm, 60 W | +1 / +4 / -3 mm against the first (+1 / +4 / -7%) | No |
| Pika 50 length | No current single-fan card of 200 mm found; the ones above are 145 to 172 mm | 200 mm | about +28 mm (+16%) over the longest found | Hardly. It leaves plain plastic on both sides of the fan |
| Fan over the shroud | See section 3 | Rim hangs 12 to 13 mm below the shroud | +12 mm | **Yes, the worst case of all** |

**Dual fan (Pika 60, Lynx 70, Lynx 80 Blossom, Tiger 85 Mini)**

| Detail | Real | Game | Difference | Noticed? |
|---|---|---|---|---|
| Plain mid-range card | 245 x 120 mm, true two-slot [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2); thickness 40 mm [S] — [StorageReview](https://www.storagereview.com/?p=144546) | Pika 60: 230 x 123 x 50 mm | -15 / +3 / +10 mm (-6 / +3 / +25%) | Barely |
| Fans on that card | 90 mm openings, blades about 85 mm, 9 blades, no outer ring [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2) | Ring 102 mm, blade circle 88 mm, 7 blades | +12 mm (+13%) on the opening, +3 mm on the blades | Only the ring |
| Compact premium card | 242 x 112 mm, two slots, two 90 mm fans with 7 blades and a joined outer ring [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5070-founders-edition?start=2) | Tiger 85 Mini: 242 x 128 x 50 mm | 0 / +16 mm (0 / +14%) | No |

**Triple fan (Lynx 70 Quiet, Lynx 80, Tiger 90 White)**

| Detail | Real | Game | Difference | Noticed? |
|---|---|---|---|---|
| Length and height | 329 x 128 mm and 292 x 117 mm, both two-slot [R] — [KitGuru](https://www.kitguru.net/components/graphic-cards/dominic-moass/nvidia-rtx-5060-ti-16gb-review-ft-gigabyte-palit/all/1); about 340 mm, 50 mm thick [R] — [HWCooling](https://www.hwcooling.net/en/msi-geforce-rtx-5070-ti-gaming-trio-oc-plus-review-for-picky-users/2/); 348 x 146 x 72 mm [R] — [LanOC](https://lanoc.org/review/video-cards/asus-tuf-gaming-rtx-5070-ti-oc?start=2); 300 x 116 x 41 mm [S] — [eTeknix](https://eteknix.com/inno3d-nvidia-rtx-5070-ti-x3-graphics-card-review) | 305 to 330 x 138 to 140 x 65 mm | Inside the real range of 292 to 348 x 116 to 146 x 41 to 72 mm | No |
| Fan diameter | 85, 96 and 100 mm [R] — [KitGuru](https://www.kitguru.net/components/graphic-cards/dominic-moass/nvidia-rtx-5060-ti-16gb-review-ft-gigabyte-palit/all/1), [HWCooling](https://www.hwcooling.net/en/msi-geforce-rtx-5070-ti-gaming-trio-oc-plus-review-for-picky-users/2/) | Rings 97 to 102 mm, blades 83 to 88 mm | 0 to -10 mm on the blades | No |

**Flagship (Tiger 90, 95, 99)**

| Detail | Real | Game | Difference | Noticed? |
|---|---|---|---|---|
| Size | 348.2 x 150 x 72.6 mm, over 2.3 kg [R] — [KitGuru](https://www.kitguru.net/components/graphic-cards/dominic-moass/asus-rtx-4090-tuf-gaming-oc-review/all/1/?PageSpeed=noscript) | Tiger 95: 355 x 149 x 75 mm | +7 / -1 / +2 mm (+2 / -1 / +3%) | No, excellent |
| Fans | Three of 105 mm [R] — same page. Seven blades and an outer ring, counted on [its photograph](https://www.kitguru.net/wp-content/uploads/2022/10/overview1-7.jpg) [P] | Three rings of 102 mm, 7 blades, blades 88 mm with no joined ring | -3 mm (-3%); blade circle -17 mm (-16%) | The gap between blade tips and ring, a little |

**Flow-through (Tiger 85)**

| Detail | Real | Game | Difference | Noticed? |
|---|---|---|---|---|
| Size | 304 x 137 x 40 mm [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5090-founders-edition?start=2) | 304 x 137 x 40 mm | 0 | No, exact |
| Fans | Two of 115 mm edge to edge, 7 blades, joined ring [R] — same page | Two rings of 102 mm | -13 mm (-11%) | A little |
| Back of the card | Open black fins behind both fans; only an X-shaped middle is solid [R] same page, [P] [KitGuru](https://www.kitguru.net/wp-content/uploads/2025/01/rtx-5090-founders-edition-5.jpg) | One solid plate over the whole back | Missing | **Yes**, the back faces up in a tower |
| Edge | Closed, smooth metal with no fins showing, lit lettering near the far end, two vent slots and a recessed socket in a black middle part [P] — [KitGuru](https://www.kitguru.net/wp-content/uploads/2025/01/rtx-5090-founders-edition-10.jpg); lettering lit white [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5090-founders-edition?start=2) | Closed metal with one light bar | Close | No |

**Blower and workstation (Lynx 65, Yak 16, 24, 48)**

| Detail | Real | Game | Difference | Noticed? |
|---|---|---|---|---|
| 140 W class | 241 x 112 x **20** mm, **one slot**, one 12V-2x6 socket, four outputs [R] — [Puget Systems](https://www.pugetsystems.com/parts/Video-Card/NVIDIA-RTX-PRO-4000-Blackwell-24GB-PCI-E-16228) | Yak 16: 241 x 111 x 38 mm, 140 W | 0 / -1 / **+18 mm (+90%)** | Yes, to anyone who knows them. A one-slot card would also be a nice contrast |
| 200 to 300 W class | 267 x 112 x 42 mm, two slots [R] — [Puget Systems](https://www.pugetsystems.com/parts/Video-Card/NVIDIA-RTX-6000-Ada-Generation-48GB-PCI-E-14611/). PNY lists 4.4 x 10.5 inches for its 200 to 300 W cards and 11.1 inches (282 mm) for a 600 W one [R] — [PNY line card](https://www.pny.com/nvidia-rtx/linecard) | Yak 24: 267 x 111 x 39 mm; Yak 48: 280 mm long | 0 / -1 / -3 mm; Yak 48 +13 mm (+5%) | No |
| Fan type | Radial wheel: many short blades around a large metal hub, in a round hole flush with the shroud [P] — [ServeTheHome](https://www.servethehome.com/wp-content/uploads/2023/03/NVIDIA-RTX-6000-Ada-Card-Front-1.jpg) | Ordinary 7-blade fan on a hoop that hangs 8 mm below the shroud | Wrong kind of fan | **Yes** |
| Fan hole and place | About 73 mm across, centre about 50 mm from the far end [P] — same photograph | 71 mm ring, centre 49.5 mm from the end | -2 mm (-3%) | No, already right |
| Power socket | On the **end face** of the card [R] — [NVIDIA guide, step 8](https://images.nvidia.com/aem-dam/Solutions/design-visualization/quadro-product-literature/proviz-rtx-ada-gen-online-qsg.pdf), [ServeTheHome](https://www.servethehome.com/nvidia-rtx-6000-ada-graphics-card-review-pny/) | On the edge facing the glass, at 62% of the length | about 100 mm away, wrong side | Yes, the cable leaves the wrong place |
| Edge towards the glass | Ribbed strip along nearly the whole length, in one accent colour, between black borders [P] — [ServeTheHome](https://www.servethehome.com/wp-content/uploads/2023/03/NVIDIA-RTX-6000-Ada-Card-Top.jpg) | 5 to 6 coloured bars and a plain pale plate | Same idea, less of it | Slightly |

**Hybrid (Lynx 80, Tiger 90, Tiger 99 Hybrid).** Real sizes are in the earlier notes.

| Detail | Real | Game | Difference | Noticed? |
|---|---|---|---|---|
| Size, 450 W card | 280 x 140 x 43 mm (earlier notes) | Tiger 90 Hybrid: 285 x 138 x 45 mm | +5 / -2 / +2 mm | No |
| Card fan | 100 to 105 mm (earlier notes), sunk into the shroud at the far end [P] — [KitGuru](https://www.kitguru.net/wp-content/uploads/2022/10/overview2-5.jpg) | 93 mm ring at 79% of the length, 5 mm proud | -7 to -12 mm (-7 to -11%) | Only the hoop |
| Where the hoses leave | About 25 to 40% of the length from the bracket [P] — [KitGuru](https://www.kitguru.net/wp-content/uploads/2022/10/side1-5.jpg) | 44% and 50 to 51% | about +30 to 40 mm | No |

**Custom loop (three Hydro cards).** Real block sizes are in the earlier notes.

| Detail | Real | Game | Difference | Noticed? |
|---|---|---|---|---|
| Terminal place | About the middle: 54% of the block's length from the bracket side on one block [P] — [KitGuru](https://www.kitguru.net/wp-content/uploads/2026/02/P1024981-copy.jpg) | 56 to 57% of the card's length | about +3% | No. The earlier note says terminals sit near the bracket end; this photograph shows that is not a rule |
| Terminal height above the card edge | 28.6 mm (earlier notes) | 18 to 20 mm | -9 to -11 mm (about -35%) | Slightly |
| Water channels | Many thin curved lines around the chip, screws in the window [P] — same photograph | Four straight bars and 16 fins | Simplified | Close up only |

**Share of the face covered by fans** (ring area divided by length x height, worked out from the sizes above)

| Kind | Real | Game |
|---|---|---|
| Flagship, 3 x 105 mm | 50% | 46 to 51% |
| Triple, 3 x 100 and 3 x 85 mm | 56% and 50% | 52 to 54% |
| Flow-through, 2 x 115 mm | 50% | 40% |
| Compact dual, 2 x 90 mm | 47% | 40 to 58% |
| Single | not found | 28 to 33% |
| Blower | about 14% | 13 to 14% |

### Inferences
- Lengths, heights, thicknesses and fan share need no general change. Raise the flow-through card's fan radius from 0.55 to about 0.63 (113 mm). Set the Yak 16 to 20 mm thick with one bracket slot.
- "Dual" at 300 mm (Lynx 80 Blossom) leaves a 48 mm band of plain shroud between the fans. LanOC remarks on "a big gap" at 245 mm, so gaps are real, but this one is wide.
- Heights over 112 mm are correct for modern cards. The specification's 111 mm limit is widely exceeded; the measured cards are proof.

### Gaps
- Fan diameter of single-fan cards was not found, so 90 mm is neither confirmed nor refuted.
- No real 290 W card as short as 242 mm (Tiger 85 Mini) was found. I did not search for one by name.
- Two review sites and one maker's site refused automatic reading; those numbers are marked [S].

## 2. Bracket, slot connector, backplate and power socket

### Takeaway
The slot connector is drawn in almost exactly the right place and size. The bracket is not: a real one is always 120 mm long and tall cards rise about 34 mm past it, while the game stretches the bracket to fit the card. It is also blank, with no sockets and no vents.

### Cited Findings
- Figures are from the PCI Express card specification, revision 4.0, section 9 and figures 37, 61, 65 and 73 [R, drawings read] — [CEM 4.0 copy](https://billxiang.github.io/BillXiang-BookMarks/./书签工具栏/设备与驱动/PCI/PCIe/PCIe_CEM_SPEC_R4_V1_0_08072019_NCB.pdf). This is a copy on a private site, not the standards body's own page.

| Detail | Real | Game | Difference | Noticed? |
|---|---|---|---|---|
| Bracket length | 120.02 mm, always | Card height + 10.8 mm: 122 mm on a blower, 149 on a triple, **160 on the flagship** | +2 to +40 mm (+2 to +33%) | Yes, from behind or above |
| Card past the end of the bracket | 34 mm on a 146 mm card, 15 mm on a 120 mm card [R] — [LanOC](https://lanoc.org/review/video-cards/asus-tuf-gaming-rtx-5070-ti-oc?start=2), [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2); 35 mm [R] — [HWCooling](https://www.hwcooling.net/en/msi-geforce-rtx-5070-ti-gaming-trio-oc-plus-review-for-picky-users/2/) | The bracket ends 3.6 mm past the card instead | about 38 mm | Yes |
| Sheet thickness | 0.86 mm steel | 3.6 mm | +2.7 mm | A little |
| Shape | One sheet: 18.4 mm wide for one slot, about 39 to 42 mm for two, with a bent lip for the screws | A stack of separate bars 18 mm high with 2 mm gaps | Wrong build | Yes, up close |
| Slots on a 73 to 75 mm card | **Two**, with the shroud hanging past it [P] — [KitGuru](https://www.kitguru.net/wp-content/uploads/2022/10/displayout-4.jpg) | Four | +2 | Yes, from behind |
| Sockets, normal card | 3 DisplayPort + 1 HDMI on the row next to the board [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5090-founders-edition?start=2); some have a second HDMI in the next row, beside vents [R] — [LanOC](https://lanoc.org/review/video-cards/asus-tuf-gaming-rtx-5070-ti-oc?start=2) | None | Missing | Yes, from behind |
| Sockets, blower | 4 DisplayPort in one row [R] — [PNY](https://www.pny.com/nvidia-rtx/linecard); one large slotted vent fills the other slot [P] — [ServeTheHome](https://www.servethehome.com/wp-content/uploads/2023/03/NVIDIA-RTX-6000-Ada-Card-Ports-2.jpg) | None | Missing | Yes, from behind |
| Slot connector, start | 45.0 mm from the bracket end of the board (57.15 - 12.15) | 47 mm | +2 mm | No |
| Slot connector, length | 84.3 mm (12.15 + 72.15), with a 1.9 mm notch 12 mm from the start | 85.5 mm, no notch | +1 mm (+1%) | Only when the card is held |
| Slot spacing | 20.32 mm | 20.25 mm | 0 | No |

- Slots allow 34.8 mm for a two-slot and 55.1 mm for a three-slot card on the parts side [R] — same specification.
- **Backplate.** Air openings at the far end are normal: a 10 cm cut-out [R] — [KitGuru](https://www.kitguru.net/components/graphic-cards/dominic-moass/asus-rtx-4090-tuf-gaming-oc-review/all/1/?PageSpeed=noscript); a "large flow-through area" on a cheaper card [R] — [KitGuru](https://www.kitguru.net/components/graphic-cards/dominic-moass/nvidia-rtx-5060-ti-16gb-review-ft-gigabyte-palit/all/1); three openings [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2). The game draws seven slits over 45 mm on dual and triple cards and none on the flagship. Real writing on the backplate is turned so it reads correctly once installed [R] — [LanOC](https://lanoc.org/review/video-cards/asus-tuf-gaming-rtx-5070-ti-oc?start=2).
- **Power socket, place.** Along the edge that faces the glass, close to the board. Distance from the bracket as a share of the length: 57% [P] — [KitGuru](https://www.kitguru.net/wp-content/uploads/2022/10/side2-7.jpg); 39% [P] — [KitGuru](https://www.kitguru.net/wp-content/uploads/2025/04/gigabyte-5060-ti-8.jpg); 64% on two flow-through cards [P] — [KitGuru](https://www.kitguru.net/wp-content/uploads/2025/01/rtx-5090-founders-edition-10.jpg), [KitGuru](https://www.kitguru.net/wp-content/uploads/2025/02/nvidia-5070-fe-6.jpg); right at the bracket end on one dual card [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2). The game's 62% is well inside this.
- **Power socket, kind.** An 8-pin plug is rated 150 W [S] — [Corsair](https://corsair.com/explorer/diy-builder/power-supply-units/native-12v-2x6-vs-8-pin-to-12v-2x6-what-is-the-difference). A 145 to 200 W card uses one 8-pin [R] — [Wccftech](https://wccftech.com/msi-introduces-the-rtx-3060-ti-aero-itx-graphics-card/), [KitGuru](https://www.kitguru.net/components/graphic-cards/dominic-moass/nvidia-rtx-5060-ti-16gb-review-ft-gigabyte-palit/all/1). Large new cards use one 12V-2x6 socket, up to 600 W [R] — [KitGuru](https://www.kitguru.net/components/graphic-cards/dominic-moass/nvidia-rtx-5090-review-ray-tracing-dlss-4-and-raw-power-explored/2/).
- Contact spacing is 4.2 mm on an 8-pin and 3.0 mm on a 12V-2x6 [S] — [igor'sLAB](https://igorslab.de/en/rest-in-peace-12vhpwr-connector-welcome-12v-2x6-connector/2).

### Inferences
- **Bracket recipe.** One thin plate, 1.33 units long whatever the card's height, starting 0.08 below the board edge. Width 0.2 for one slot and 0.45 for two; use two slots even for the flagship, or three for variety. Add four dark sockets in the row next to the board and a grid of dark slits in the other row; on blowers make the grid large.
- **Power socket recipe.** Either socket is about 18 to 19 mm wide (contact spacing times contacts, plus walls; the photographs agree). The game's block is 38 x 13 x 13 mm, about twice the width of one plug, so it matches two 8-pin plugs side by side. Half that width is right below about 200 W and for 12V-2x6 cards.
- The upper surface of the card is what the camera looks down on in a tower, so the opening at the far end of the backplate is worth more than detail on the hidden fan side.

### Gaps
- No page gave the outer size of either power plug, or a rule for how far a cable must run before it bends. HWCooling only says that space behind the side panel is needed.
- Bracket slot count was seen on one flagship and one blower only. Three-slot brackets exist in the specification.

## 3. Do fans stick out below the shroud, or cover too little of it?

### Takeaway
Cover, yes: the game's share is realistic. Sticking out, no: on every card I looked at, the fan sits inside a round opening with its rim level with the shroud or below it. The game's hoops hang 5 to 13 mm below the face, and this is the most visible mistake on almost every card.

### Cited Findings

| Shape | Shroud face at | Lowest point of the fan ring | Sticks out |
|---|---|---|---|
| Single | 33 to 35 mm | 46 to 48 mm | **12 to 13 mm** |
| Dual, triple | 47 to 61 mm | 56 to 71 mm | **9 to 10 mm** |
| Flow-through | 37 mm | 46 mm | 9 mm |
| Blower | 36 to 37 mm | 44 to 45 mm | 8 mm |
| Flagship | 67 to 74 mm | 74 to 81 mm | 7 mm |
| Hybrid | 37 to 43 mm | 43 to 48 mm | 5 to 6 mm |

(Worked out from `drawCard`, `drawHybridCard` and `fan` in `src/models.js`; distances are below the board.)

- One review measures the opening and the fan apart: 90 mm openings in the shroud with 85 mm fans inside [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2).
- A fan's wheel is only about 9 mm high at 96 mm across [R] — [HWCooling](https://www.hwcooling.net/en/msi-geforce-rtx-5070-ti-gaming-trio-oc-plus-review-for-picky-users/2/).
- Fans level with or below the face [P]: [flagship](https://www.kitguru.net/wp-content/uploads/2022/10/overview1-7.jpg), [triple](https://www.kitguru.net/wp-content/uploads/2025/04/gigabyte-5060-ti-6.jpg), [flow-through](https://www.kitguru.net/wp-content/uploads/2025/02/nvidia-5070-fe-4.jpg), [hybrid](https://www.kitguru.net/wp-content/uploads/2022/10/overview2-5.jpg), [blower](https://www.servethehome.com/wp-content/uploads/2023/03/NVIDIA-RTX-6000-Ada-Card-Front-1.jpg).
- **The ring turns with the blades.** It joins the blade tips and makes the wheel stiffer [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5070-founders-edition?start=2). Cheap fans have no ring at all [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2).
- **Blade count:** 7 [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5090-founders-edition?start=2); 9 [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2); 11 and 13 on one older card [S, shop text] — [listing](https://whiteangeljo.com/shop-categories/asus-rog-strix-geforce-rtx-3080-gaming-10gb-oc-edition).
- In the flagship and triple photographs the fin stack shows clearly between the blades, and light comes through the last fan [P]. In the game a flat shroud lies behind the blades, and `drawCard` cuts no hole.

### Inferences
- Seven blades is correct. For variety, 9 or 11 on triple cards.
- The game's fan carries two fixed rings and three struts because it was made as a case fan. A graphics card fan wants: no fixed hoops, a ring on the wheel (`joined` already does this), a thin dark lip level with the shroud, and fins or darkness behind it.
- The drawn blades are about 10 mm high, close to the real 9 mm. They must therefore sit in a real opening, or be flattened if the shroud stays solid.
- **Blower wheel:** 30 or more short upright blades in a ring from about 0.5 to 1.0 of the radius, with a brushed metal hub half as wide as the hole. The count is an estimate from the photograph.

### Gaps
- No source states outright that fans never stick out. The claim rests on five cards seen in photographs. Some slim fans can stand a millimetre or two proud; I found no measurement.

## 4. What is seen through the side glass?

### Takeaway
The glass shows the long edge: a shroud band with large printed or lit lettering, a strip of fine fins under the backplate, and the power plug near the middle. The game has the right layers in the right order, but no lettering on any card.

### Cited Findings

| Detail | Real | Game | Difference | Noticed? |
|---|---|---|---|---|
| Shroud band as a share of thickness | About 40% on a flagship and on a two-slot triple card [P] — [flagship](https://www.kitguru.net/wp-content/uploads/2022/10/side2-7.jpg), [triple](https://www.kitguru.net/wp-content/uploads/2025/04/gigabyte-5060-ti-8.jpg) | 42% flagship, 50% dual and triple (70% along the middle part) | +2 to +10 points | No |
| Fins | Fine and dense, dark or silver, over most of the length [P] — same photographs | 1.1 mm fins every 4.5 mm; on single cards 12 fins every 10 to 12 mm | Coarser | On single cards, yes |
| Lettering | Two groups: a product line name near one end and the maker's name near the other. Upright once the fans face down [P] — same photographs. Printed white, or backlit [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2), [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5090-founders-edition?start=2) | A plain coloured bar | Missing | **Yes** |
| Light | A lit logo or name, sometimes thin accents. One reviewer calls it "limited" [R] — [LanOC](https://lanoc.org/review/video-cards/asus-tuf-gaming-rtx-5070-ti-oc?start=2). Logo and three stripes [R] — [HWCooling](https://www.hwcooling.net/en/msi-geforce-rtx-5070-ti-gaming-trio-oc-plus-review-for-picky-users/2/) | One or two straight bars; the flagship's upper bar runs 82% of the length | Longer and plainer | Slightly |
| By the bracket | Metal shells of the display sockets and bare board [P] — [KitGuru](https://www.kitguru.net/wp-content/uploads/2022/10/side1-7.jpg) | An empty gap of 18 mm before the first fin | Missing | Yes, it reads as a hole |

- Blowers, hybrids and flow-through cards show no fins from this side: their edges are closed [P] — links in section 1. The game does the same.

### Inferences
- One small text texture per card, with the game's own names, would do more for realism than any size change. The player reads this edge in every tower build.
- A pale metal box about 0.18 wide next to the bracket would fill the hole.

### Gaps
- Shroud share was measured on two cards by eye. Fin spacing was not found as a number.

## 5. Which drawn details are wrong, and which are missing?

### Takeaway
Wrong: the tilted coloured plates, straight copper pipes lying on the outside, a prop that ends in mid-air, ordinary fans on blowers. Missing: lettering, sockets and vents on the bracket, openings in the backplate.

### Cited Findings

| Drawn detail | Real | Verdict |
|---|---|---|
| Two bright plates, 45 x 24 mm, tilted 17 degrees over the flagship's fins | Accents are part of the shroud: moulded corners, flat metal strips [P] [KitGuru](https://www.kitguru.net/wp-content/uploads/2022/10/side2-7.jpg), [R] [LanOC](https://lanoc.org/review/video-cards/asus-tuf-gaming-rtx-5070-ti-oc?start=2) | **Wrong.** They look like loose stickers. Not seen on any card |
| Two bare copper pipes, 7.2 mm, straight, lying half outside the fins along 70% of the length | Pipes can be seen from this edge, but as bends in the gap between two fin blocks, and nickel-plated [P] — [KitGuru](https://www.kitguru.net/wp-content/uploads/2022/10/power-1.jpg). Five of 8 mm and three of 6 mm, nickel-plated [R] — [KitGuru](https://www.kitguru.net/components/graphic-cards/dominic-moass/asus-rtx-4090-tuf-gaming-oc-review/all/1/?PageSpeed=noscript). Four pipes seen in the gap between heatsinks on a cheap card [R] — [LanOC](https://lanoc.org/review/video-cards/nvidia-rtx-5060-ti-16gb?start=2) | Half right. The thickness is right; the colour, the place and the straight line are not |
| A prop under the flagship | Real. A small adjustable support bar comes in the box, and the reviewer advises using one [R] — [KitGuru](https://www.kitguru.net/components/graphic-cards/dominic-moass/asus-rtx-4090-tuf-gaming-oc-review/all/1/?PageSpeed=noscript). Another maker bundles a holder [R] — [ASUS](https://rog.asus.com/za/graphics-cards/graphics-cards/rog-astral/rog-astral-rtx5090-o32g-gaming/) | Right idea, **wrong length.** It ends 135 mm below the board. In an ATX case the floor is about 233 mm below, so it hangs about 98 mm above the floor. The first picture in `whole_pcs.jpg` shows it |
| Axial fan on blower cards | Radial wheel (section 1) | **Wrong** |
| Coloured patch on the flagship's backplate | Printed logos and stripes [R] — [LanOC](https://lanoc.org/review/video-cards/asus-tuf-gaming-rtx-5070-ti-oc?start=2) | Acceptable, but plain |
| Solid back on the flow-through card | Open fins behind both fans (section 1) | **Wrong**; it is the point of the design |

### Inferences
- The prop's gap, from `src/layout.js`: card origin y = -0.06, prop end 1.5 lower, ATX floor at -2.65. (2.65 - 1.56) x 90 = 98 mm. In a mATX case, with the floor at -2, it is 40 mm. The prop belongs to the case, not to the card: it needs the floor's height, or should be left out when the card is not in a tower.

### Gaps
- I looked closely at photographs of six cards and one water block. An unusual design could have loose-looking plates, but none turned up.

## 6. What is worth fixing, in order?

### Takeaway
Fix the fans first, then the flagship's loose parts, then lettering and the bracket. Leave the sizes alone, apart from the Yak 16.

### Cited Findings
- All real figures behind this list are sourced in sections 1 to 5.

### Inferences
This ranking is opinion: how visible the fault is, how many cards share it, and how small the change is.

1. **Fans hang below the shroud (all 21 cards with a fan, 5 to 13 mm).** Sink them level, drop the two fixed hoops, turn on the joined ring, put a dark opening with fins behind the blades. Mostly one helper, `fanDown`, plus the hybrid's own call.
2. **Flagship: prop floats 98 mm above the floor.** Make it reach the floor of the case, or remove it. One line plus the floor height.
3. **Flagship: tilted plates and copper pipes.** Delete the plates, or set them flat and straight into the shroud. Make the pipes dark nickel, and show them only as short bends in a gap in the fins. One line each.
4. **Lettering on the edge facing the glass (every card).** Card name and brand in white, or lit when the card has lights. In place of the plain bar.
5. **Blowers: radial wheel, and power socket on the end face.** Four cards. The cable's end point must move too.
6. **Bracket: fixed 120 mm, one thin sheet, two slots, with sockets and vents.** Every card. Visible mainly from behind and in the hand.
7. **Flow-through card: open fins on the back at both ends, a solid X in the middle, fans 113 to 115 mm.**
8. **Backplate openings.** A cut-out about 100 mm long at the far end of dual, triple and flagship cards, in place of the 45 mm of slits.
9. **Yak 16: 20 mm thick, one slot.** This changes part data, so check the clearance rules and any text that quotes its thickness.
10. **Small things.** Fill the 18 mm hole beside the bracket with socket shells; finer fins on single cards; one narrow power plug on cards under about 200 W; water terminal 9 mm taller.

Leave alone: lengths, heights and thicknesses, fan share of the face, seven blades, slot connector, power socket at 62%, hybrid hoses, terminal position, shroud and fin layers.

### Gaps
- I did not test any change, and did not check whether the player can turn a PC to see the bracket. If not, item 6 drops to the bottom.
- Frame rate was not looked at. Real openings and fins behind each fan add shapes; a flat dark disc with drawn lines is the cheap choice.
