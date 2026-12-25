# Small form factor (Mini-ITX) cases and power supply sizes

Checked December 2026. Real product names appear only as evidence; the game should use invented names.

How far to trust each line:
- No mark: read on the linked page.
- **[S]**: seen only in a search extract of the linked page; the page itself was not opened or blocked automated access. Good enough for game balance, not for a published claim.
- **[calc]**: worked out here from listed outer dimensions (L x W x H / 1,000,000). These include feet and bulges, so they often come out above the maker's stated litres.

## What power supply form factors exist, with dimensions, wattage, price and noise?

### Takeaway
Five internal box sizes matter, running from about 1.8 L (ATX) down to 0.5 L (Flex ATX), plus fanless boards fed by an external brick. SFX now reaches 1000 W, so in a small build it costs money and noise, not power: roughly 18% dearer in the one pair checked, and about 4 to 8 dB(A) louder on average at 850 W.

### Cited Findings

**Dimensions**

| Type | Width x height x depth (mm) | Box volume [calc] | Source |
|---|---|---|---|
| ATX, standard | 150 x 86 x 140 | 1.81 L | [Wikipedia](https://en.wikipedia.org/wiki/Power_supply_unit_(computer)) |
| ATX, long | 150 x 86 x 180 (EPS style up to 230) | 2.32 L | [Wikipedia](https://en.wikipedia.org/wiki/Power_supply_unit_(computer)) |
| SFX-L | 125 x 63.5 x 130 | 1.03 L | [Wikipedia](https://en.wikipedia.org/wiki/Power_supply_unit_(computer)), [Corsair](https://www.corsair.com/explorer/diy-builder/power-supply-units/power-supply-form-factors-and-sizes-explained/) [S] |
| SFX | 125 x 63.5 x 100 | 0.79 L | same two sources |
| TFX | 85 x 64 x 175 | 0.95 L | [Wikipedia](https://en.wikipedia.org/wiki/Power_supply_unit_(computer)); 85 x 65 x 175 on a real unit, [KitGuru](https://www.kitguru.net/components/power-supplies/zardon/seasonic-tfx-350w-psu-review) [S] |
| Flex ATX | 81.5 x 40.5 x 150 | 0.50 L | [Wikipedia](https://en.wikipedia.org/wiki/Power_supply_unit_(computer)) |
| Fanless GaN brick, internal | 170 x 50 x 25 | 0.21 L | [CNX Software, 2022](https://www.cnx-software.com/2022/05/26/ultra-compact-gan-atx-power-supply-delivers-up-to-250-watts/) [S] |
| DC-ATX board plus external brick | about 56 x 38 (200 W class) to 150 x 52 (400 W class) board only | n/a | [SFF.Network list](https://smallformfactor.net/forum/threads/list-of-dc-atx-power-supplies.1206/) [S] |

- ATX width and height are fixed. Only the length varies, commonly 140 to 180 mm — [Corsair](https://www.corsair.com/explorer/diy-builder/power-supply-units/power-supply-form-factors-and-sizes-explained/) [S]
- SFX-L is an SFX unit made 30 mm longer — [Corsair](https://www.corsair.com/explorer/diy-builder/power-supply-units/whats-the-difference-between-sfx-and-sfx-l-power-supplies/) [S]

**Wattage actually on sale**
- SFX: up to 1000 W (two different makers); most buying guides centre on 750 to 850 W — [Newegg.ca listing](https://www.newegg.ca/p/17-256-233) [S], [Tom's Hardware best PSUs 2026](https://www.tomshardware.com/reviews/best-psus,4183.html) [S]
- SFX-L: 1000 W units exist — [AnandTech SX1000 review](https://anandtech.com/show/16844/4) [S]
- Flex ATX: 350 W, 500 W and 650 W units found — [Tom's Hardware 350 W](https://www.tomshardware.com/news/silverstone-releases-first-flex-atx-psu,36879.html) [S], [AnandTech 500 W](https://at-web1.www.anandtech.com/show/16222/the-silverstone-fx500-flexatx-500w-psu-review/4) [S], [Funky Kit 650 W](https://www.funkykit.com/reviews/power-supplies/fsp-flexguru-pro-650w-80-platinum-atx-3-1-psu-review/4/) [S]
- TFX: 300 W and 350 W units found — [Tom's Hardware](https://www.tomshardware.com/news/tx300-silverstone-first-tfx-psu,34470.html) [S], [KitGuru](https://www.kitguru.net/components/power-supplies/zardon/seasonic-tfx-350w-psu-review) [S]
- Fanless GaN unit: 250 W, two can be linked for 500 W; $145 at launch in 2022 (older price) — [CNX Software](https://www.cnx-software.com/2022/05/26/ultra-compact-gan-atx-power-supply-delivers-up-to-250-watts/) [S]
- DC-ATX: boards from 200 W to 400 W are listed — [SFF.Network list](https://smallformfactor.net/forum/threads/list-of-dc-atx-power-supplies.1206/) [S]
- With an external brick the weaker half sets the limit: a 200 W board on an 80 W brick gives 80 W — [mini-itx.com guide](https://mini-itx.com/94074206) [S]

**Price, 850 W**
- SFX, Platinum: $199.99 (list $224.99), mid-2026 — [Corsair SF850](https://www.corsair.com/us/en/p/psu/cp-9020256-na/sf-series-sf850-fully-modular-80-plus-platinum-sfx-power-supply-cp-9020256-na) [S]
- ATX, Gold, same maker: $169.99, mid-2026 — [Corsair RM850x](https://corsair.com/rm850x-psu) [S]
- Another maker's 850 W Gold SFX: $199.99 list, $133 street in October 2026 — [Hardware Busters](https://hwbusters.com/psus/nzxt-c850-sfx-gold-atx-v3-1-psu-review/11/)

**Noise, 850 W, all from the same lab (Hardware Busters)**

| Unit | Average | When it gets loud |
|---|---|---|
| ATX 850 W | 21.3 dB(A) | Under 20 dB(A) to about 550 W; passes 30 dB(A) at about 815 W ([source](https://hwbusters.com/psus/corsair-rm850x-atx-v3-1-psu-review/9)) |
| SFX 850 W, unit A (same maker as the ATX unit) | "below 30" at 115 V, "below 28" at 230 V | 30 dB(A) at about 565 W; over 35 dB(A) above about 630 W ([source](https://hwbusters.com/psus/corsair-sf850-atx-v3-1-psu-review/9)) |
| SFX 850 W, unit B | 25.3 to 25.4 dB(A) | "Only gets loud close to full load" ([source](https://hwbusters.com/psus/nzxt-c850-sfx-gold-atx-v3-1-psu-review/11/); dB figure from [review page](https://hwbusters.com/psus/nzxt-c850-sfx-gold-atx-v3-1-psu-review/) [S]) |
| SFX 850 W, unit C | 29.4 at 115 V, 26.7 at 230 V | 44.0 dB(A) at full load ([source](https://hwbusters.com/psus/ncase-sfx850-atx-v3-1-psu-review/9/)) |

- One 850 W unit in that last comparison group (ASRock PG-850PSF) averaged only 12.7 dB(A) at 230 V, against a group median of about 30 dB(A). A quiet small supply is possible — [Hardware Busters](https://hwbusters.com/psus/ncase-sfx850-atx-v3-1-psu-review/9/)
- KitGuru, with a different method, found almost no gap at full load: 37.8 dB(A) for the ATX 850 W and 37.4 dB(A) for the SFX 850 W — [ATX review](https://www.kitguru.net/components/power-supplies/zardon/corsair-rm850x-atx-v3-1-3rd-gen-2024-review/all/1/) [S], [SFX review](https://www.kitguru.net/components/power-supplies/zardon/corsair-sf850-platinum-2024-psu-review/all/1) [S]
- SFX-L 600 W with a 120 mm fan: under 25 dB(A) at 200 to 300 W (older unit) — [Tom's Hardware](https://www.tomshardware.com/reviews/be-quiet-sfx-l-power-600w-psu,5294-9.html) [S]
- Flex ATX 500 W with a 40 mm fan: constantly above 50 dB(A) when worked hard; can run fanless to about 150 W (2020 review, tested hot) — [AnandTech](https://at-web1.www.anandtech.com/show/16222/the-silverstone-fx500-flexatx-500w-psu-review/4) [S]
- A newer (ATX 3.1) 650 W Flex unit still uses a 40 x 40 x 15 mm fan, and noise was named its one real downside — [Funky Kit](https://www.funkykit.com/reviews/power-supplies/fsp-flexguru-pro-650w-80-platinum-atx-3-1-psu-review/4/) [S]

### Inferences
- Price: SFX is about $30 or 18% dearer on the one same-maker pair, but that pair compares Platinum with Gold, so part of the gap is efficiency grade. One SFX street price ($133) was lower than the ATX list price. A game premium of 15 to 25% is reasonable.
- Noise: use about +5 dB on average for SFX at the same wattage, and nothing extra at idle. The bigger effect is that SFX gets loud at about two thirds load, where ATX waits until about 95%.
- Suggested game wattage bands. ATX, SFX and SFX-L tops are partly design judgement:

| Type | Band | Price vs ATX | Noise |
|---|---|---|---|
| ATX | 450 to 1200+ W | 1.0x | quietest |
| SFX-L | 500 to 1000 W | about 1.2x | between ATX and SFX |
| SFX | 450 to 1000 W | about 1.2x | +5 dB |
| TFX | 250 to 350 W | cheap | small fan, moderate |
| Flex ATX | 250 to 650 W | dear per watt | +15 dB or more under load |
| Fanless plus brick | 120 to 400 W | dear per watt | 0 dB |

- Fit rule by size: a bay that takes ATX also takes SFX with an adapter plate; a bay that takes SFX-L always takes SFX. Neither works the other way round.

### Gaps
- No verified like-for-like price for SFX-L, Flex ATX or TFX against ATX at the same wattage.
- No measured noise for TFX. The table entry is a guess from its fan size.
- No SFX unit above 1000 W was found, but that does not prove none exists.
- The dB(A) figures from different labs cannot be compared with each other.
- External brick dimensions were not found.

## Which Mini-ITX cases accept an ATX power supply, which accept only SFX or SFX-L, and what does ATX cost?

### Takeaway
ATX support in a small case comes in three kinds: built around ATX (bigger or cooler-limited boxes), convertible (ATX swaps in and something else comes out), and none (most cases under about 13 L). The clearest measured penalties are 75 mm of graphics card length, one whole 240/280 mm radiator, or a 61 mm cooler limit.

### Cited Findings

**Accept ATX**

| Case (evidence only) | Volume | Outer size (mm) | ATX limit | Graphics card | CPU cooler | What ATX costs |
|---|---|---|---|---|---|---|
| SilverStone SG13, shoebox | 11.5 L | 222 W x 181 H x 285 D | 150 mm, 140 advised | 267 mm long, 2 slots | 61 mm | The supply hangs over the board, so coolers must be low. One 120/140 mm fan or radiator only ([spec sheet](https://pdf.megekko.nl/00145282-specs.pdf)) |
| Lian Li Q58, sandwich | 14.5 L | 342 D x 170 W x 250 H | 160 mm | 320 mm, 3 slots, unchanged | 67 mm | Top radiator falls from 240/280 to 120 mm, top fans from two to one, SSD mounts from four to two ([maker](https://lian-li.com/product/q58/)) |
| SSUPD Meshlicious, vertical sandwich | about 14 L [S] | not found | 160 to 170 mm [S] | 332 mm (3 slot), 336 mm (4 slot) [S] | 73 mm (3 slot), 53 mm (4 slot) [S] | A 170 mm supply leaves room for the front fan only; 160 mm depends on the liquid cooler used ([PCWorld](https://www.pcworld.com/article/394074/sspud-meshlicious-packs-tons-of-mesh-and-configurations-into-a-tiny-case.html), [Newegg.ca](https://www.newegg.ca/black-ssupd-meshlicious-mini-itx/p/2AM-030R-00001), [PC Case Gear](https://www.pccasegear.com/products/53426/ssupd-meshlicious-mini-itx-tg-case-black)) |
| SSUPD Meshroom S, its successor | about 15 L [S] | not found | 150 to 170 mm | 332 falls to 307 mm (3 slot); 336 falls to 316 mm (4 slot) [S] | 74 mm (3 slot), 54 mm (4 slot) | 20 to 25 mm of card length ([TechPowerUp](https://techpowerup.com/review/ssupd-meshroom-s/5.html) [S], [maker's V2 page](https://ssupd.co/pages/compatibility-meshroom-s-v2), [Basic Tutorials](https://basic-tutorials.com/news/ssupd-meshroom-s-itx-case-introduced/) [S]) |
| DeepCool CH160, mini tower with handle | 19.1 L [calc] | 336 x 200 x 283.5 | 140 mm | 305 mm with SFX, **230 mm with ATX**, 65 mm thick | 172 mm | 75 mm of card length and the front fan ([maker](https://deepcool.com/products/Cases/CH160-Portable-High-Airflow-M-ITX-Case/2024/18115.shtml), [HWCooling](https://www.hwcooling.net/en/deepcool-ch160-small-affordable-yet-fully-featured-review/2/)) |
| Cougar QBX, mini tower | 17.0 L [calc] | about 178 x 260 x 368 [S] | 140 mm, and the mains socket must face a set way [S] | 350 mm [S] | 105 mm, at least 25 mm less with a side fan [S] | Medium cooler, short supply ([TechPowerUp](https://techpowerup.com/review/cougar-qbx), [AnandTech](https://www.anandtech.com/show/9757/the-cougar-qbx-mini-itx-case-review/3), [retailer](https://www.computeralliance.com.au/cougar-mini-itx-qbx-case-black)) |
| Fractal Node 304, cube | 19.5 L | 374 x 250 x 210 | not stated | 310 mm, 45 mm thick | 165 mm | Card must be about 2 slots; long cards mean removing drive brackets ([maker](https://www.fractal-design.com/products/cases/node/node-304/black/)) |
| Thermaltake Tower 100, vertical | about 31 L [S] | 462.8 x 266 x 266 [S] | 180 mm [S] | 330 mm [S] | 190 mm [S] | Sheer volume: a Mini-ITX board in a case of Micro-ATX size ([Tom's Hardware](https://www.tomshardware.com/reviews/thermaltake-the-tower-100-review), [KitGuru](https://www.kitguru.net/components/leo-waldock/thermaltake-the-tower-100-snow-edition-world-exclusive-review/)) |

- Swapping the SG13's ATX supply for SFX on an adapter plate raises its cooler limit from 61 to 82 mm — [Newegg.ca listing](https://www.newegg.ca/silverstone-mini-itx-sugo-series-mesh-front-panel-steel-body-computer-case-black-sg13b/p/N82E16811163274) [S]
- In its ATX and Micro-ATX board layouts the Meshroom S V2 needs SFX unless the card is a very short one — [maker](https://ssupd.co/pages/compatibility-meshroom-s-v2)

**SFX or SFX-L only**

| Case (evidence only) | Volume | Outer size (mm) | Supply | Graphics card | CPU cooler | Radiator |
|---|---|---|---|---|---|---|
| FormD / NCASE T1, sandwich | 9.95 L | 135 x 220 x 335 | SFX; SFX-L not advised with liquid cooling | 325 x 140 mm, 3.25 slots | 48 to 88 mm, see trade below | 240 mm; two with an extra kit and a 1-slot card ([maker](https://ncased.com/pages/specs-t1sw)) |
| Fractal Terra, sandwich | 10.4 L | 343 x 153 x 218 | SFX or SFX-L, 130 mm max | 322 mm, 72 mm thick | 48 mm at widest card; 77 mm with the spine moved ([maker support](https://support.fractal-design.com/support/solutions/articles/4000194849) [S]) | 120 mm, but it cuts the card to 200 mm ([maker](https://www.fractal-design.com/products/cases/terra/terra/graphite/)) |
| Lian Li x DAN A4-H2O, sandwich | 11 L stated, 12 L measured | 326 x 140 x 244 stated; 340 x 141 x 251 measured | SFX or SFX-L; plain SFX advised | 322 mm, 60 mm thick | 55 mm | 240 mm, 55 mm thick including fans ([Gamers Nexus](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management)) |
| Fractal Ridge, console | 12.6 L | 374 x 110 x 395.4 | SFX or SFX-L, 130 mm max | 335 mm, 57 mm thick | 70 mm | 120 mm ([maker](https://www.fractal-design.com/products/cases/ridge/ridge/black/)) |
| Cooler Master NR200P, mini tower | about 18 L | 376 x 185 x 292 | SFX or SFX-L, 135 mm max | 330 mm | 155 mm steel side, 153 mm glass | not recorded here ([TechPowerUp](https://techpowerup.com/review/cooler-master-nr200p) [S]) |
| HYTE Revolt 3, vertical with handle | 18.4 L [calc] | 253 x 178 x 409 | SFX or SFX-L | 335 x 140 x 58 mm, no riser | 140 mm | 240/280 mm, 35 mm thick ([maker](https://hyte.com/store/revolt-3/)) |
| Cooler Master NCore 100 Max, tall chimney style | 15.8 L; 17.5 L expanded | 155 (172) x 212 x 481 | 850 W SFX included | 337 x 62 mm; 357 x 79 mm expanded | 48 mm | 120 mm, included ([maker](https://www.coolermaster.com/au/products/ncore-100-max.html)) |
| Corsair 2000D, vertical | 24.8 L [calc] | 271 x 200 x 458 | SFX only | 365 mm | not found | 360 mm ([Corsair manual](https://www.corsair.com/tw/en/explorer/diy-builder/cases/corsair-2000d-airflow-case/) [S], [Tom's Hardware](https://www.tomshardware.com/features/corsair-2000d-airflow-pc-case) [S]) |

**Smaller than SFX**
- Velka 3, a tiny sandwich: about 3.99 L outside, Flex ATX only (150 mm max), 37 mm cooler, 175 mm two-slot card on a riser — [manual](https://cdn.shopify.com/s/files/1/0623/9725/1797/files/vk3_r30_manual_5oct23.pdf) [S], [retailer](https://reach.dog/shop/velkase/products/velka-3) [S]
- In Win Chopin: 4.45 L, 84 x 244 x 217 mm, own 150 W supply, no graphics card, 43 mm cooler — [PC Case Gear](https://www.pccasegear.com/products/35755/in-win-chopin-mini-itx-chassis-with-150w-psu-black) [S], [manual](https://www.in-win.com/media/gaming-chassis/Chopin/20160302064045_70032.pdf) [S]
- In Win Chopin Max: about 3.3 L, own 200 W Gold supply, no graphics card — [maker](https://shop.in-win.com/products/chopin-max) [S]; 54 mm cooler per [Guru3D headline](https://www.guru3d.com/news-story/in-win-chopin-max-3-3-liter-mini-itx-case-with-54mm-cpu-height.html) [S]

### Inferences
- ATX rarely removes just one thing at random. It follows the layout:
  - **Supply above the board (shoebox):** cooler height drops to about 60 mm.
  - **Supply in front of the board and card (mini tower):** card length drops by about 75 mm, plus the front fan.
  - **Supply beside the radiator bay (sandwich or vertical mesh):** the 240/280 mm radiator goes, or the card loses 20 to 25 mm.
  - **None of these:** the case is simply 19 to 31 L.
- Good rule for the game: `atx: { maxPsuLength, gpuLengthPenalty, coolerHeightPenalty, radiatorLost }`, applied only while an ATX supply is fitted. Check supply length too: 140 to 160 mm is the usual limit, so a 180 mm high-wattage ATX unit fails in nearly all of these.
- ATX was found in cases as small as 11.5 L, so "ATX needs a big case" is false. "ATX needs a case designed for it" is right.

### Gaps
- Meshlicious and Meshroom S outer dimensions were not verified.
- The maker's V2 Meshroom page seems to describe ATX supply limits of 150, 160 and 170 mm as widths. ATX width is always 150 mm, so these are read here as lengths.
- For the CH160, a [Tom's Hardware](https://www.tomshardware.com/pc-components/pc-cases/deepcool-latest-mini-itx-case-sports-a-carrying-handle-and-lots-of-mesh) [S] article suggests a low cooler with ATX, while the maker lists one 172 mm limit. The original has no radiator support; the later "Mesh" version adds 240 mm.
- QBX outer size came from one retailer and may exclude feet. Its volume is approximate.
- The "ATX costs 25 mm" figure is for the Meshroom S, not the original Meshlicious.
- Most of these launched between 2013 and 2024; current stock was not checked. The NR200P has left Tom's Hardware's list because it is no longer in stores ([Tom's Hardware 2026](https://www.tomshardware.com/uk/best-picks/best-mini-itx-pc-cases) [S]). Its V2 is a different layout with a 67 mm cooler limit ([Puget Systems](https://www.pugetsystems.com/parts/Case/Cooler-Master-NR200P-V2-15825/) [S]).

## What layouts are common, and what fits in each?

### Takeaway
Layout decides the CPU cooler more than volume does. Sandwich and console cases cap coolers at about 50 to 75 mm but take 320 to 335 mm cards; mini towers take 140 to 172 mm coolers but need 17 to 20 L.

### Cited Findings
- **Sandwich:** the card sits behind the board and supply and connects through a PCIe x16 extension cable — [Wikipedia mirror](https://wikipedia.com/wiki/UCFF) [S]
- **Console:** slim like a games console, with the card above or below the board and supply, on a riser. Limited cooling room, and often SFX only — [Wikipedia mirror](https://wikipedia.com/wiki/UCFF) [S]
- **Shoebox against console:** forum users call a case a shoebox when it lies flat only and has a longer footprint; a console works lying or standing and is thin — [SFF.Network layout thread](https://smallformfactor.net/forum/threads/common-sff-layout-types.7016/page-2) [S]
- **Vertical ("monolith" in that thread):** small footprint, cools better than a console, but the height makes cable routing harder — [SFF.Network layout thread](https://smallformfactor.net/forum/threads/common-sff-layout-types.7016/page-2) [S]
- **The sandwich spine trade:** in the 9.95 L T1, each quarter slot of card thickness costs 5 mm of cooler height — [maker](https://ncased.com/pages/specs-t1sw)

| Card thickness (slots) | 3.25 | 3 | 2.75 | 2.5 | 2.25 | 2 | 1.5 |
|---|---|---|---|---|---|---|---|
| Max cooler (mm) | 48 | 53 | 58 | 63 | 68 | 73 | 83 |

- **Same trade, as a sliding spine:** the 10.4 L Terra has 7 spine positions. One end gives a 72 mm thick card and 48 mm cooler, the other a 43 mm thick card and 77 mm cooler (33 mm if the card is 145 mm tall) — [maker support](https://support.fractal-design.com/support/solutions/articles/4000194849) [S], [PCGamesN](https://www.pcgamesn.com/fractal-design/terra-review) [S]
- **Vertical, more evidence:** Phanteks Evolv Shift 2 is 186 x 490 x 274 mm (25.0 L [calc]), 335 to 355 mm card depending on the source, 85 mm cooler — [Overclockers UK](https://www.overclockers.co.uk/phanteks-evolv-shift-2-mini-itx-case-tempered-glass-windows-drgb-black/CA-0AF-PT.html) [S], [Newegg.ca](https://www.newegg.ca/phanteks-mini-itx-tower-evolv-shift-2-air-steel-aluminum-computer-case-black-ph-es217a-bk02/p/N82E16811854106) [S]
- **Classic, more evidence:** NCASE M2 is 15.67 L without feet, 16.18 L with them; card plugs straight in, 359 mm and 4 slots; 280 mm liquid cooler or 145 mm air cooler — [maker](https://ncased.com/products/m2-round) [S]
- **Open frame:** XTIA Xproto-L is 375 x 190 x 168 mm (12.0 L envelope [calc]), 345 mm card — [Newegg listing](https://www.newegg.com/xtia-micro-atx-mini-itx-aluminum-cases-black/p/2AM-05K1-00002) [S]. An ATX board and ATX supply version is 16.5 L, with a triangular base and a hidden handle — [SFF.Network](https://smallformfactor.net/forum/threads/16-5l-atx-mobo-atx-psu-xtia-new-case-xproto-atx.17196/) [S]

### Inferences

Typical ranges, drawn from the cases above:

| Layout | Volume | Card length | Card thickness | CPU cooler | Radiator | Supply |
|---|---|---|---|---|---|---|
| Classic mini tower | 15 to 20 L | 305 to 359 mm | 3 to 4 slots | 105 to 172 mm | none to 280 mm | SFX, or ATX with a penalty |
| Shoebox / cube | 11 to 20 L | 267 to 310 mm | 2 slots | 61 mm (11 L), 165 mm (19 L) | 120/140 mm | ATX |
| Sandwich | 10 to 15 L | 320 to 336 mm | 3 to 4 slots | 48 to 74 mm | 120 to 280 mm | SFX; ATX from about 14 L |
| Console / slim | 12 to 13 L | 335 mm | 57 mm, under 3 slots | 70 mm | 120 mm | SFX |
| Vertical / chimney | 16 to 31 L | 330 to 365 mm | 3 to 4 slots | 48 to 190 mm | 120 to 360 mm | SFX; ATX only when large |
| Open frame | 12 to 17 L envelope | 345 mm | open | open | not verified | size depends on frame |
| Tiny, no card or short card | 3 to 5 L | 0 to 175 mm | 2 slots | 37 to 54 mm | none | Flex, own supply, or brick |

- The spine trade makes a good fit rule: `maxCooler = 113 - 20 x cardSlots` (mm) matches every row of the T1 table exactly.
- "Sandwich" and "vertical" are not exclusive. A tall mesh case is often a sandwich stood on end.

### Gaps
- The r/sffpc wiki and the SFF.Network thread could not be opened, so layout names rest on search extracts.
- No verified source for the word "chimney" as a layout, for hot air rising helping temperatures, or for how open frames compare on dust and noise.
- Only one true console case was fully checked.

## What are the typical limits by volume class?

### Takeaway
The community's own master list splits at 10 L and 20 L, calling anything over 20 L "MFF". Around 10 L is already enough for a 320 mm card. What more volume buys is cooler height, radiator size and the choice of a cheaper ATX supply.

### Cited Findings
- The "SFF PC Master List" spreadsheet uses SFF under 10 L, SFF 10 to 20 L and MFF over 20 L. It also splits coolers at 70 mm and graphics cards at 215 mm — [SFF PC Master List](https://docs.google.com/spreadsheets/d/1AddRvGWJ_f4B6UC7_IftDiVudVc8CJ8sxLUqlxVsCz4)
- There is no official definition of small form factor. An O'Reilly book calls 20 L or less "small" and 10 L or less "tiny" (older) — [O'Reilly](https://www.oreilly.com/library/view/building-the-perfect/0596006632/ch07.html) [S], [Wikipedia mirror](https://wikipedia.com/wiki/UCFF) [S]
- Stated litres flatter the case: one 11 L case measured about 12 L once feet and screws counted — [Gamers Nexus](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management)

### Inferences

Drawn from the cases in the tables above:

| Class | Supply | Card length | CPU cooler | Radiator |
|---|---|---|---|---|
| Under 5 L | Flex ATX, built-in or brick, about 150 to 650 W | none, or up to 175 mm | 37 to 54 mm | none |
| 5 to 10 L | SFX | up to 325 mm (sandwich) | 48 to 73 mm | 120 or 240 mm |
| 10 to 15 L | SFX or SFX-L; ATX in a few | 267 to 336 mm | 48 to 74 mm | 120 to 280 mm |
| 15 to 20 L | SFX or SFX-L; ATX common, with a penalty | 305 to 359 mm (230 with ATX in the worst case) | 105 to 172 mm, or 48 to 74 mm in riser layouts | up to 280 mm |
| Over 20 L | Either; some style-led vertical cases stay SFX only | 330 to 365 mm | 85 to 190 mm | up to 360 mm |

**Eight case archetypes for the game.** Numbers are rounded blends of the real cases and should be used with invented names. "Penalty" applies only with an ATX supply fitted.

| # | Archetype | Litres | Outer size L x W x H (mm) | Supply | Card (mm / slots) | Cooler (mm) | Radiator | ATX penalty | Look |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Pocket box | 4.5 | 217 x 84 x 244 | Built-in 150 to 200 W or brick | none | 43 | none | no ATX | thin metal slab |
| 2 | Tiny riser box | 4 | about 215 x 100 x 185 | Flex, 150 mm max | 175 / 2 | 37 | none | no ATX | bare metal, loud under load |
| 3 | Wood-front sandwich | 10.5 | 343 x 153 x 218 | SFX, SFX-L | 322 / 3 | 48 at 3 slots, 77 at 2 | 120, card then 200 max | no ATX | aluminium with a wood strip, pull tab |
| 4 | Water sandwich | 11 | 326 x 140 x 244 | SFX, SFX-L | 322 / 3 | 55 | 240, thin | no ATX | plain aluminium, silver or black |
| 5 | Living-room console | 12.5 | 374 x 110 x 395 | SFX, SFX-L | 335 / 2.75 | 70 | 120 | no ATX | fabric front, stands or lies flat |
| 6 | Budget shoebox | 11.5 | 285 x 222 x 181 | **ATX, 150 max** | 267 / 2 | 61; 82 with SFX and a plate | 120 or 140 | built in: the low cooler | steel, mesh face, cheapest |
| 7 | Convertible glass sandwich | 14.5 | 342 x 170 x 250 | SFX or **ATX, 160 max** | 320 / 3 | 67 | 280 with SFX, 120 with ATX | loses the big radiator and a fan | glass over mesh |
| 8 | Carry cube | 19 | 336 x 200 x 284 | SFX or **ATX, 140 max** | 305 / 3 with SFX, 230 with ATX | 172 | none, or 240 on a mesh version | 75 mm of card, front fan | mesh all round, top handle |

- Spare ninth and tenth: a tall tower (25 L, SFX only, 365 mm card, 360 mm radiator) and an open frame (12 L, 345 mm card, no cooler limit).
- Archetype 2's outer size is an estimate built to give about 4 L; the source gave volume only.

### Gaps
- The spreadsheet's per-case rows could not be read, so the class ranges come from about 18 cases, not the full market.
- No case between 5 and 9.9 L was checked. That row leans on one 9.95 L design.

## Which look or material features make these cases loved?

### Takeaway
Reviewers praise real materials used sparingly: thick aluminium, a small strip of real wood, full mesh, and handles that hide away. Glass looks good but cost one tall case about 10 degrees on the graphics card.

### Cited Findings
- **Wood:** the Terra uses solid walnut with anodised aluminium, including an 8 mm thick aluminium front — [maker](https://www.fractal-design.com/products/cases/terra/terra/graphite/). Reviewers called it cute, compact and easy to build in — [PC Gamer](https://www.pcgamer.com/hardware/pc-cases/fractal-design-terra-review) [S] — and Scandinavian in feel — [CGMagazine](https://www.cgmagonline.com/review/fractal-design-terra-pc-case/) [S]. The wood type changes with the case colour — [Gamers Nexus](https://gamersnexus.net/index%2ephp/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management) [S]
- **Complaints on the same case:** few front ports, no power light, and a $179.99 launch price seen as high for its size (2023) — [TweakTown](https://www.tweaktown.com/reviews/10455/fractal-design-terra-mitx-sff-case/images/applenews.png) [S], [Tom's Hardware](https://www.tomshardware.com/features/hands-on-fractals-tiny-terra-pc-case-has-wood-accents-adjustable-spine) [S]
- **Wood is spreading:** the Jonsbo T6 pairs a walnut front with aluminium, steel and handles, in black or silver — [Tom's Hardware via Yahoo](https://tech.yahoo.com/computing/articles/jonsbo-introduces-t6-itx-walnut-164241570.html) [S]. A larger Lian Li A3 comes with an optional wood-slat front — [Gamers Nexus](https://gamersnexus.net/index%2ephp/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks) [S]
- **Pull tab:** the Terra has a faux-leather tab on top — [Tom's Hardware](https://www.tomshardware.com/features/hands-on-fractals-tiny-terra-pc-case-has-wood-accents-adjustable-spine) [S]
- **Handles:** the Revolt 3's handle is rated for 14 kg — [maker](https://hyte.com/store/revolt-3/). It sits flush and pops up when needed — [Windows Central](https://www.windowscentral.com/hyte-revolt-3-review) [S]
- **Mesh:** the CH160 has mesh on the top, front, rear, base and one side, with glass on the other side; $59.99 — [Tom's Hardware](https://www.tomshardware.com/pc-components/pc-cases/deepcool-latest-mini-itx-case-sports-a-carrying-handle-and-lots-of-mesh) [S], [KitGuru](https://kitguru.net/!https:/www.kitguru.net/components/cases/joao-silva/deepcool-makes-mini-itx-accessible-with-new-ch160-case) [S]
- **Glass against mesh:** fitting mesh panels to the Evolv Shift 2 cut the graphics card temperature by 10 degrees — one of the reviews in the same search, most likely [KitGuru](https://www.kitguru.net/components/leo-waldock/phanteks-evolv-shift-2-air-review/) [S]
- **Fabric:** the Ridge has a fabric front in a machined aluminium frame — [maker](https://www.fractal-design.com/products/cases/ridge/ridge/black/)
- **Price anchors:** $59.99 (steel and mesh), $129.99 (vertical with handle, [maker](https://hyte.com/store/revolt-3/)), $155 (aluminium water sandwich, 2022, [Gamers Nexus](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management)), $179.99 (aluminium and wood)
- **What builders grumble about:** in the A4-H2O, no cable tie points, very tight routing on the board side, and a supply switch that is hard to reach, so the reviewer turns it on before fitting it — [Gamers Nexus](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management)

### Inferences
- Material tiers for the game: steel and mesh (cheap), glass and steel (middling, runs warmer), aluminium (dear), aluminium plus wood (dearest, best style score).
- Cable difficulty should rise as volume falls. SFX-L in the smallest sandwiches should add difficulty, because both the A4-H2O reviewer and the T1 maker advise against it there.
- Repair joke with a real basis: the supply was fitted with its switch off, and now nobody can reach it.

### Gaps
- No survey or vote data on which features the community prefers. This rests on reviews and product pages, not on r/sffpc threads, which could not be read.
- No verified source on coloured panel swaps or genuine leather straps.
- The page that gave the "10 degrees" figure was not opened, so the exact source and test conditions are unconfirmed.
