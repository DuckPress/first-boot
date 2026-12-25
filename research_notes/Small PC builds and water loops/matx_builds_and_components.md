# Micro-ATX builds and small-PC component choices

Gathered 25 December 2026. Product names appear only so facts can be checked; the game should use invented names.
Marks: **[S]** = figure came from a search-result summary, the page itself was not opened, so treat as medium confidence. No mark = read on the page. "Over ambient" = degrees above room temperature (add about 21 C for a real reading).

## Motherboard sizes: dimensions, slots, headers, price

### Takeaway
ATX is 305 x 244 mm, mATX 244 x 244 mm, ITX 170 x 170 mm. Going ATX to mATX costs very little (one or two small slots, one fan header) and is slightly cheaper. Going to ITX halves memory slots, leaves one PCIe slot, 1 to 2 case fan headers, and costs roughly 45 to 60% more on the same chipset.

### Cited Findings

Same maker, same chipset (AMD B850, current generation):

| | ATX | mATX | Mini-ITX |
|---|---|---|---|
| Board size (mm) | 305 x 244 | 244 x 244 | 170 x 170 |
| Memory slots / max | 4 / 256 GB | 4 / 256 GB | 2 / 128 GB |
| Long PCIe slots | 2 (x16 + x4 speed) | 2 (x16 + x4 speed, see note) | 1 (x16) |
| Short x1 PCIe slots | 2 | 1 | 0 |
| M.2 slots | 3 | 3 | 2 |
| SATA ports | 4 | 4 | 2 |
| CPU-side fan headers | CPU, CPU OPT, pump | CPU, CPU OPT, pump | CPU, extra flow, pump |
| Case fan headers | 4 | 3 | 1 |
| Addressable lighting headers | 3 | 3 | 2 |
| 12 V RGB headers | none listed | none listed | none listed |
| CPU power plugs | 2 x 8-pin | 2 x 8-pin | 1 x 8-pin |
| USB 2.0 internal headers | 2 | 2 | 1 |
| Source | [ASUS ATX spec](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850-plus-wifi/techspec/) | [ASUS mATX spec](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850m-plus/techspec/) | [ASUS ITX spec](https://rog.asus.com/au/motherboards/rog-strix/rog-strix-b850-i-gaming-wifi/spec/) |

- Note on the second long slot: the source extract lists it as "PCIe 4.0 x16, x8/x4 mode" and names a chipset x4 mode only for the ATX board. Treat "x4 speed" on the mATX board as likely, not confirmed — [ASUS mATX spec](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850m-plus/techspec/)
- Shared lanes: on the ATX board above, the second long slot is switched off when the third M.2 slot is filled — [ASUS ATX spec](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850-plus-wifi/techspec/)
- A better-equipped ATX board on the same chipset: 4 M.2 slots, 3 long PCIe slots, 6 case fan headers plus CPU and pump, 3 addressable lighting headers and 1 older RGB header. Its third PCIe slot drops from x4 to x2 when one M.2 slot is used **[S]** — [MSI spec](https://us.msi.com/Motherboard/MAG-B850-TOMAHAWK-MAX-WIFI/Specification)
- General M.2 counts for 2026: ATX 4 to 6, mATX 3 to 4, ITX 1 to 2 **[S]** — [Newegg Insider](https://www.newegg.com/insider/?p=92749) (the search did not say which Newegg article; check before quoting)
- Slot on the back is real: a $210 ITX board has a front Gen5 M.2 slot with heatsink and a second Gen4 slot on the rear of the board, directly behind the first, **with no heatsink**. Both take 2280 (80 mm) drives only. It has 1 case fan, 1 CPU fan, 1 pump header and 2 addressable lighting headers — [Tech4Gamers](https://tech4gamers.com/asrock-phantom-gaming-b850i-lighting-wifi-review)

Prices, B850 chipset (2025 to 2026, US):
- Same maker, near-equivalent lines: ATX $240, mATX $220, ITX $350 **[S]** — [TechSpot 47-board roundup](https://www.techspot.com/review/3050-amd-b850-motherboards-full/). An earlier TechSpot article was reported at $120 for the mATX board, which looks like a different model; ignore it. The ITX board is from a higher product line, so $350 overstates the pure size premium.
- Cheapest mATX B850 board: $110 **[S]** — [TechSpot](https://www.techspot.com/review/3027-amd-b850-motherboards/)
- Only one ITX B850 board could be found at $200 or less in the same roundup **[S]** — [TechSpot](https://www.techspot.com/review/3027-amd-b850-motherboards/); its list price is $209.99 — [Tech4Gamers](https://tech4gamers.com/asrock-phantom-gaming-b850i-lighting-wifi-review)
- Another maker: mATX $149.99, ITX $302.59, from different shops and dates **[S]** — [Staples listing for the ITX board](https://www.staples.com/gigabyte-ultra-durable-pro-socket-am5-mini-itx-amd-ryzen-gaming-desktop-motherboard-b850i-aorus-pro/product_24700740)

### Inferences
- Fit rule: a case accepts its largest board size and everything smaller. mATX is ATX with the bottom 61 mm cut off, so the rear port area is in the same place.
- Suggested game stats. ATX: 4 RAM, 1 long + 1 long(x4) + 2 short, 3 to 4 M.2, 4 to 6 fan headers, 3 five-volt lighting. mATX: 4 RAM (2 on the cheapest), 1 long + 1 long(x4) + 1 short, 2 to 3 M.2, 3 fan headers, 3 lighting. ITX: 2 RAM, 1 long, 2 M.2 (1 front, 1 back), 1 fan header, 2 lighting.
- Suggested price multiplier: ATX 1.0, mATX 0.9, ITX 1.4 to 1.5. Floor price: mATX $110, ITX $210.
- The 12 V 4-pin lighting header is now rare (0 or 1 per board). It suits old customer PCs. Plugging a 5 V strip into it is a good fault for a repair job.
- A back M.2 slot is a good job: the player must take the whole board out to reach it, and with no heatsink it can run hot.
- ITX boards need a fan splitter or hub as soon as there are 2 or more case fans.

### Gaps
- TechSpot refused automated access, so its prices are second-hand.
- ASUS pages do not state the voltage of their "Addressable Gen 2" headers. 5 V, 3-pin is common knowledge for this header but was not confirmed on a source page here.
- No survey found of average header counts across many boards.

## mATX cases as built by the medium form factor community

### Takeaway
No official volume limit was found, and Reddit blocked automated access. Measured data puts the middle mATX case at 35 L against about 17 L for ITX and 45 L or more for ATX, so 20 to 35 L is a fair "medium" band. Modern mATX cases near 20 to 35 L take full tower coolers (163 to 170 mm), 240 to 360 mm radiators, long graphics cards and full-size power supplies, if the parts do not fight for the same space.

### Cited Findings

Size bands:
- Median volume by largest board supported: ITX 17.5 L (26 cases), mATX 35 L (63 cases), ATX 45.3 L (86), E-ATX 62.4 L (97) — [ComponentScale](https://componentscale.com/guides/pc-case-sizes)
- Median clearances by class — [ComponentScale](https://componentscale.com/guides/pc-case-sizes):

| Class | Volume | H x W x D (mm) | Max GPU | Max cooler |
|---|---|---|---|---|
| Full tower (28 cases) | 81.9 L | 566 x 265 x 587 | 458 mm | 185 mm |
| Mid tower (167) | 49.5 L | 469 x 230 x 454 | 390 mm | 170 mm |
| Mini tower (55) | 33.6 L | 390 x 215 x 400 | 350 mm | 165 mm |
| SFF (33) | 16.3 L | 298 x 185 x 325 | 326 mm | 140 mm |

- A second guide gives ranges: mid tower 45 to 58 L; mATX 26 to 40 L with 280 to 360 mm radiators; ITX 10 to 18 L with 48 to 155 mm coolers and 120 to 280 mm radiators — [Gaming PC Builder](https://www.gamingpcbuilder.com/pc-case-sizes-compared/)
- "Small form factor" has no official definition **[S]** — [Wikipedia](https://en.wikipedia.org/wiki/Small_form_factor_PC)

Real mATX cases (9 examples):

| Archetype | Volume | D x W x H (mm) | Max GPU | Max cooler | Radiators | Power supply | Drives | Price |
|---|---|---|---|---|---|---|---|---|
| A. Tiny mesh tower with carry handle ([maker](https://www.jonsbo.com/en/products/Z20Black.html)) | 20.3 L body, 25.3 L with handle and feet (calculated) | 370 x 186 x 295 | 363 | 163 to 164 | 240 top | ATX up to 180, **140 or less advised**, or SFX | 3 x 2.5", 1 x 3.5" | [about EUR 80 to 95, 2024](https://www.computerbase.de/2024-06/jonsbo-jonsplus-z20-micro-atx-kann-auch-itx-kompakt-sein/) |
| B. Budget steel box ([shops](https://www.newegg.com/sama-micro-atx-tower-steel-computer-case-black-im01/p/N82E16811197012R)) **[S]** | [21.9 L](https://smallformfactor.net/forum/threads/case-overview-sama-im01.17034/post-255800) | 391 x 185 x 303 | 245 with ATX PSU (up to 335 listed by a database) | 88 to 155, depends on PSU position | 240 top (mATX board fitted), 240 bottom | ATX or SFX | not found | not found |
| C. Community favourite, wood front option ([maker](https://www.lian-li.com/product/a3-matx/)) | 26.3 L claimed, [28.5 L measured](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks) | 443 x 194 x 322 | 415, 4 slots (3 slots / 61 mm with bottom fan) | 165 | 360 top, 360 side, 240 bottom | ATX, SFX, SFX-L up to 220 | 2 x 2.5" plus 1 x 2.5" or 3.5" | [$70 plastic, $80 to 85 wood](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks) |
| D. Mesh tower with front screen ([shop](https://www.ldlc.com/en/product/PB00608457.html)) **[S]** | 32 L | 440 x 205 x 363 | 330 to 400 | 168 | 360 / 280 | not found | not found | not found |
| E. All-mesh box ([maker](https://www.asus.com/motherboards-components/cases/prime/asus-prime-ap201-microatx-case/techspec/)) | 33 L (calculated) | 460 x 205 x 350 | 338 | 170 | 360 top, 120 rear | 140 to 180 long | 3 x 2.5"/3.5", 1 x 2.5" | not found |
| F. Mesh-front mini tower ([maker](https://nzxt.com/products/h3-flow)) | 35.0 L | 389 x 225 x 400 | 377; 352 with front fans; 317 with front radiator | 170 | 280 front, 240 top | ATX up to 185 | 1 x 3.5", 2 or 3 x 2.5" | not found |
| G. Cube, board lies flat, stackable ([maker](https://www.thermaltake.com/core-v21.html)) **[S]**, older design | not found | ? x 320 x 336 | 350, 2 slots | 185 | 240 front, 280 top, 280 sides | 200 with bottom fan | not found | not found |
| H. Dual chamber, two glass sides, wood or metal trim ([maker](https://corsair.com/2500x)) **[S]** | about 54 L (calculated) | 469 x 304 x 376 | 400 | 180 | 360 top, 360 bottom, 240 side | 225 | not found | not found |
| I. Vertical glass display tower ([shop](https://www.ldlc.com/en/product/PB00711033.html)) **[S]** | about 53 L (calculated) | 551 x 342 x 281 (order unclear) | 280 per one shop; a [build review](https://www.kitguru.net/components/cases/leo-waldock/thermaltake-the-tower-300-build-feel-the-buzz/) fitted an "enormous" card | 210 | 420 side | 220 | not found | about $150 to 185 |

How limits interact:
- Case C fits 4-slot cards 415 mm long, but the length you really get depends on power supply length. Vertical card kit cuts it to 3.5 slots and 355 mm. It has 10 fan spots, but some power supply positions remove 1 or 2 — [Gamers Nexus, Sept 2024](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks)
- Case C with a radiator and fans on the side has no room for a graphics card — [maker](https://www.lian-li.com/product/a3-matx/)
- Case C with a 360 mm top radiator: the radiator touched the tall VRM heatsink of one mATX board and it became "virtually impossible" to plug anything into the top edge of the board afterwards — [KitGuru](https://www.kitguru.net/components/cases/james-dawson/lian-li-x-dan-cases-a3-matx-case-review/all/1/)
- Case F radiator depth limit including fans: 63 mm front, 70 mm top — [maker](https://nzxt.com/products/h3-flow)
- Case A: one reviewer lists a power supply limit of 150 mm, or 140 mm with a radiator, and the radiator may be only 30 mm thick. It calls the PSU SFX, but the maker's page says ATX or SFX — [ComputerBase](https://www.computerbase.de/2024-06/jonsbo-jonsplus-z20-micro-atx-kann-auch-itx-kompakt-sein/), [maker](https://www.jonsbo.com/en/products/Z20Black.html)
- Case F also accepts mATX boards with their plugs on the back — [maker](https://nzxt.com/products/h3-flow)

ITX comparison cases (for the third size):
- "Sandwich" case with wood trim: 10.4 L (11.4 L with feet), $180, SFX or SFX-L up to 130 mm, card up to 322 mm. A movable middle wall trades cooler height for card thickness: 48 mm cooler with a 72 mm card, or 77 mm cooler with a 43 mm card — [Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management)
- Water-cooled sandwich case: 11 L claimed, 12 L measured, $155, 55 mm max cooler, one 240 mm radiator (55 mm deep with fans), card up to 322 mm and 3 slots, SFX or SFX-L — [Gamers Nexus, Oct 2023](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management)

### Inferences
- Good game rule: size bands of under 20 L (small), 20 to 35 L (medium), over 40 L (standard).
- Make space a shared budget, not fixed limits. Three clear conflicts: (1) longer power supply = shorter card, (2) front radiator = shorter card by about 60 mm, (3) top radiator = shorter RAM/VRM parts and blocked plugs.
- Suggested new cases: 20 L handled tower, 26 L wood-front box, 33 L all-mesh box, 32 L tower with front screen, 45 to 55 L dual chamber, flat-board cube. ITX: 11 L sandwich with movable wall.
- A dual-chamber mATX case is as big as an ATX mid tower. People buy it for looks, not for saved space. That suits a "showpiece" customer.
- Measured volume ran about 1 to 2.5 L above the claim in the three cases Gamers Nexus measured here, because feet and screws count.

### Gaps
- r/mffpc rules, sidebar and top posts could not be read (Reddit blocks automated fetching). No other source gave its volume definition, so "20 to 35 L" is an inference. Case popularity is likewise inferred from review coverage.
- Case B and D dimensions conflict between shops. Case I's 280 mm card limit conflicts with the build review.

## Coolers, graphics cards and fans chosen in small builds

### Takeaway
Cooler height is the main limit: 37 to 77 mm in sandwich cases, 135 mm "mini" towers in tight boxes, 155 to 165 mm towers in most mATX cases. A $35, 135 mm dual tower holds 200 W, about 7 to 8 C hotter than its 155 mm sibling. Graphics cards run from 145 mm single-fan cards to the 304 mm, 2.5-slot "small PC ready" standard.

### Cited Findings

CPU coolers:
- 37 mm: heatsink alone 23 mm, slim fan on top, fits under all RAM. Maker says it is **not suitable for CPUs with high heat loads** **[S]** — [Noctua](https://noctua.at/en/nh-l9a-am5). A review held a 12-core, 65 W-class chip at 55 C over ambient at full load **[S]** — [PCGamesN](https://www.pcgamesn.com/noctua/nh-l9-review)
- 47 mm: 95 x 94.5 x 47 mm with fan, 520 g in full copper **[S]** — [TechPowerUp](https://techpowerup.com/forums/goto/post?id=4560584). Other sites give 72 to 78 C on 6- and 8-core chips and place its limit at about 95 to 100 W **[S]**, but they look like advert-driven lists, so low confidence — [example](https://digitalnpq.org/best-47mm-cpu-cooler/)
- 77 mm: 120 mm fan; RAM clearance 44 mm in low mode, 56 mm in high mode **[S]** — [Noctua FAQ](https://www.noctua.at/en/support/faqs/what-is-the-ram-clearance-of-my-noctua-cpu-cooler)
- One maker's own relative cooling score (higher is better, **not watts**): 37 mm = 61, compact 92 mm-fan tower = 93, 77 mm down-blower = 100, large 120 mm single tower with two fans = 169 **[S]** — [Noctua ratings](https://noctua.at/en/noctua-standardised-performance-rating), [Tom's Hardware](https://www.tomshardware.com/pc-components/air-cooling/noctua-releases-low-profile-cpu-coolers-for-sff-builds-nh-l12sx77-has-better-clearance-for-ram-vrm-heatsinks)
- 135 mm dual tower against its taller original (about 155 to 157 mm), same test bench, degrees over ambient — [Gamers Nexus, 2024](https://gamersnexus.net/coolers/tiny-beast-thermalright-peerless-assassin-mini-cooler-review-benchmarks):

| Test | 135 mm tower ($35) | Full-size tower |
|---|---|---|
| 200 W, noise matched at 35 dBA | 64 C (about 85 C real) | 56 C |
| 200 W, full fan speed (39 dBA for the 135 mm) | 60 C | 53 C |
| 123 W, noise matched | 59 C | 54 C |
| 123 W, full speed | about 56 C | 52 C |

- The 155 mm budget dual tower cost $36 at its review and was called the best air cooler the site had tested **[S]** — [Tom's Hardware](https://www.tomshardware.com/reviews/thermalright-peerless-assassin-120-se)
- A 200 W chip cooled by a small budget single tower at full speed: 68 C over ambient and about 43 dBA. It could not finish the quiet test — [Gamers Nexus](https://gamersnexus.net/coolers/tiny-beast-thermalright-peerless-assassin-mini-cooler-review-benchmarks)
- 120 mm against 240 mm liquid: at most 4 C apart across the noise range in one test, but the 120 mm is overwhelmed at high heat. The single-fan unit peaked at 44 dB **[S]** — [Hardware Canucks](https://hardwarecanucks.com/cooling-power/how-to-choose-the-best-aio-cooler-for-your-gaming-pc)
- At 200 W, 360 and 420 mm radiators ran about 4 to 6 dBA quieter than a 240 mm at the same CPU temperature **[S]** — [Noctua](https://www.noctua.at/en/expertise/guides/which-aio-radiator-size-should-i-choose-420-360-or-240mm)

Graphics cards:
- "Small PC ready" standard for upper mid-range and better cards: max 304 mm long, 151 mm tall **including the power cable bend**, 50 mm or 2.5 slots thick. Matching cases need 312 mm of length **[S]** — [NVIDIA](https://www.nvidia.com/en-us/geforce/news/small-form-factor-sff-ready/), [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/rtx-5090-founders-edition-is-the-only-sku-that-meets-nvidia-sff-ready-requirements)

| Archetype | Size (mm) | Source |
|---|---|---|
| Single-fan ITX card, entry gaming chip | 145 x 120 x 45 | [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/msi-unveils-one-of-the-tiniest-rtx-5060-gpus-yet-single-fan-inspire-rtx-model-measures-just-145-x-120-x-45mm) **[S]** |
| Mini card, next chip up | 180 long | [Wccftech](https://wccftech.com/colorful-debuts-rtx-50-mini-series/) **[S]** |
| Low-profile, 2-slot, three tiny fans | 182 long (the length came from a [buying guide](https://dropreference.com/en/blog/guide/best-compact-graphics-card-mini-itx-2026-low-profile-sff-ready) and may be another card) | [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/zotac-preps-low-profile-geforce-rtx-5060-mini-itx-rtx-5060) **[S]** |
| Short dual-fan, entry chip | 197, 41 thick | [Guru3D](https://www.guru3d.com/story/msi-geforce-rtx-5060-ventus-2x-oc-v1-shrinks-blackwell-card-to-197mm/) **[S]** |
| Slim true 2-slot, mid to high chips | 290 x 128 x 40 | [PNY](https://www.pny.com/company/press-center/pny-press-releases/pny-announces-new-dual-slot-slim-models-for-nvidia-geforce-rtx-50-series) **[S]** |
| 2.5-slot small-PC triple fan | 282 x 110 x 50 | [Gigabyte](https://www.gigabyte.com/lv/Graphics-Card/GV-N5070WF3OC-12GD/sp) **[S]** |

Slim fans:
- 120 x 15 mm fan: 1,850 rpm, 55.4 CFM (94 m3/h). Same maker's 25 mm fan: 2,000 rpm, 60.1 CFM (102 m3/h) **[S]** — [comparison site](https://www.bestadvisor.com/case-fans/noctua-nf-a12x25-pwm-vs-noctua-nf-a12x15-pwm)
- Slim fans can match thick ones for free airflow per unit of noise, but lose most when pushing through filters and radiators **[S]** — [HWCooling](https://www.hwcooling.net/en/alphacool-sl-15-pwm-low-profile-does-not-equal-low-airflow/)
- Adding two slim 120 mm floor fans to an 11 L case improved the CPU by only about 1.4 C and the GPU not at all — [Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management)

### Inferences
Game-ready cooler tiers. Watt limits are estimates for balance, built from the tests above, not maker ratings:

| Tier | Height | Quiet limit | Hard limit | Typical price |
|---|---|---|---|---|
| Ultra-flat | 37 mm | 65 W | 90 W | not sourced |
| Low profile | 47 mm | 80 W | 100 W | not sourced |
| Tall low profile | 67 to 77 mm | 100 W | 130 W | not sourced |
| Mini dual tower | 135 mm | 150 W | 200 W | $35 |
| Standard dual tower | 155 mm | 200 W | 230 W | $35 |
| 120 mm liquid | 27 mm radiator + 25 mm fan | 130 W | 180 W | not sourced |
| 240 mm liquid | about 52 to 55 mm deep | 200 W | 250 W | not sourced |

- Slim fan rule: about 90% of the airflow in the open, 70% (estimate) through a radiator or dust filter, and 10 mm of space saved.
- Card rule: usable height matters as much as length. A card that fits on paper can still fail because the power cable needs bend room.

### Gaps
- No single bench compares 37, 47, 67 and 77 mm coolers with real watt numbers. The Tom's Hardware page that likely does was cut off, and the small form factor forum refused access.
- Noctua's site limited requests, so exact dB and static pressure for the two fans are missing.
- The 125 mm height often given for 92 mm-fan towers was not confirmed.

## What builders give up by going small

### Takeaway
A well-designed 26 L mATX case gives up almost nothing in temperature. The real cost starts near 10 to 12 L: CPU and GPU sit 53 to 59 C over ambient at full load, fans run louder, parts cost more, and almost every upgrade means stripping the PC down.

### Cited Findings

| Case size | CPU over ambient | GPU over ambient | Noise | Setup | Source |
|---|---|---|---|---|---|
| mATX, 26 to 28 L | 44 to 46 C | 47 C best | loudness close between fronts, no figure | 240 mm liquid at 100%, RTX 4070 FE | [Gamers Nexus](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks) |
| ITX water-cooled sandwich, 11 to 12 L | 57 C | about 53 C (70s real) | 36.5 dBA (26 dBA floor) | 240 mm liquid, i5-13600K, RTX 4070 FE | [Gamers Nexus](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management) |
| ITX air-cooled sandwich, 10.4 L | 58.6 C | worst of its own chart; figure not in text | 5.6 dBA quieter with doors open | low-profile cooler | [Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management) |

- **These rows are not a fair head-to-head.** Coolers, fan settings and test rules differ; Gamers Nexus says its ITX figures should only be compared within each case.
- A reviewer with a 16-core CPU (Ryzen 9 7950X) and a very large card (RX 7900 XTX) in the 26 L case, with a 360 mm liquid cooler, found temperatures "not far" from larger ATX cases, at about 48 dBA — [KitGuru](https://www.kitguru.net/components/cases/james-dawson/lian-li-x-dan-cases-a3-matx-case-review/all/1/)

Setup choices that change results (very usable as game mechanics):
- Side intake fans in the 26 L case made the GPU about **11 C hotter**, by stealing its air, while helping the CPU — [Gamers Nexus](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks)
- Swapping mesh side for glass: +2 C on the GPU — [same](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks)
- Wood front against plastic front: no real difference in heat or noise — [same](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks)
- Radiator as side exhaust: board power parts and memory about 5 C hotter — [same](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks)
- Two-slot card in the outer position in a 12 L case: 7 to 8 C cooler with no fan change. Turning the PSU fan to face the card: about 2 C cooler — [Gamers Nexus](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management)
- Opening the doors of the 10.4 L case: CPU -3 C, GPU -8 C, hotspot -10 C — [Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management)
- Liquid cooler as intake: CPU slightly cooler, GPU much hotter and the PC louder — [KitGuru](https://www.kitguru.net/components/cases/james-dawson/lian-li-x-dan-cases-a3-matx-case-review/all/1/)
- One reviewer saw the GPU rise 9 C to 87 C after a layout change in the 10.4 L case **[S]** — [PCGamesN](https://www.pcgamesn.com/fractal-design/terra-review)

Price and upgrades:
- mATX case $70 to 85, ITX sandwich cases $155 to 220 — [mATX](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks), [ITX](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management). Low production volume is the stated reason ITX cases cost more — [Gamers Nexus](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management)
- Small power supplies usually cost more than ATX units; boards lose M.2, USB, PCIe or lighting headers; swapping an SSD or a power cable can mean taking much of the PC apart — [XDA, Aug 2025](https://www.xda-developers.com/nobody-tells-you-this-about-your-first-sff-pc/)

### Inferences
- Size surcharge for a full build: mATX about $0 to -40 against ATX. ITX about +$90 to 130 on the board and +$80 to 120 on the case, before the smaller power supply.
- Suggested heat penalty by free space: ATX 0 C, mATX 25 to 35 L +0 to 2 C, 20 L +3 to 5 C, 11 L +8 to 12 C. Only the first two are supported by reviews; the rest is a balance estimate.
- Labour time in small cases should rise. "Strip-down" steps before reaching the SSD are realistic.

### Gaps
- No controlled test was found with identical parts in an ITX, mATX and ATX case.
- No sourced price for SFX against ATX power supplies at equal watts.

## Expansion cards and extra drives

### Takeaway
Wi-Fi and sound cards use a short x1 slot; good capture cards need x4. The hidden needs are the interesting part: Bluetooth needs a second cable to an internal USB header, some sound cards need a drive power plug, and thick graphics cards cover the very slots these cards use. A 3.5 inch drive holds many TB cheaply but adds 19 to 32 dBA, 4 to 10 W and needs two cables.

### Cited Findings

Cards:
- Wi-Fi card: works in x1, x4 or x16 slots. For Bluetooth, a cable runs from a 4-pin plug on the card to a **9-pin internal USB header** on the board. Without it Wi-Fi works but Bluetooth does not, even with drivers. A short bracket is included for slim cases **[S]** — [TP-Link setup guide](https://www.tp-link.com/uy/document/27680/), [user guide](https://static.tp-link.com/upload/manual/2024/202410/20241025/1910013810_Archer%20TX50E(UN)3.0_UG_V1.pdf)
- Antennas: two external ones screwed to the bracket, or on a magnetic base joined by a cable **[S]** — [TP-Link](https://www.tp-link.com/baltic/products/details/archer-tx3000e.html)
- The $350 ITX board above has Wi-Fi 7 built in, so no card is needed **[S]** — [ASUS](https://rog.asus.com/sg/motherboards/rog-strix/rog-strix-b850-i-gaming-wifi/spec/)
- Sound card: 145 x 20 x 128 mm, one slot, about $150 to 176. Audio runs off the slot; its **lighting needs a 4-pin Molex plug** from the power supply **[S]** — [Creative](https://us.creative.com/p/sound-cards/sound-blasterx-ae-5-plus)
- High-end capture card: PCIe 2.0 x4. Fits x4, x8 or x16 slots; **does not work in x1**. The slot may share lanes with M.2 drives **[S]** — [Elgato](https://help.elgato.com/hc/en-us/articles/23710571317517), [Windows Central](https://www.windowscentral.com/gaming/elgato-4k-pro-2024-review)
- Older 1080p-class capture cards from the same maker used x1. The older 4K x4 card measured 7 x 4.76 x 0.83 in (178 x 121 x 21 mm) **[S]** — [Windows Central](https://www.windowscentral.com/elgato-4k60-pro-review), [Elgato](https://help.elgato.com/hc/en-us/articles/360028240751)

Drives. Real 3.5 inch NAS drive figures, all 147 x 102 x 26 mm except the 1 TB (20 mm thick) — [Seagate datasheet, 2021](https://www.seagate.com/www-content/datasheets/pdfs/ironwolf-12tb-DS1904-19-2106US-en_US.pdf):

| Capacity | rpm | Speed (MB/s) | Idle / seek noise (dBA) | Idle / working power (W) | Weight (g) |
|---|---|---|---|---|---|
| 1 TB | 5,900 | 180 | 21 / 23 | 2.5 / 3.8 | 415 |
| 2 TB | 5,900 | 180 | 19 / 21 | 3.6 / 4.3 | 535 |
| 4 TB | 5,900 | 180 | 23 / 25 | 4.0 / 4.8 | 610 |
| 6 TB | 5,400 | 190 | 26 / 27 | 3.4 / 5.3 | 610 |
| 8 TB | 7,200 | 210 | 28 / 32 | 7.8 / 10.1 | 720 |
| 12 TB (helium) | 7,200 | 210 | 18 / 28 | 5.0 / 7.8 | 690 |

- Same drives: maximum 65 C, and the maker advises staying under 60 C. Start-up draw 1.8 A on 12 V, about 22 W — [Seagate](https://www.seagate.com/www-content/datasheets/pdfs/ironwolf-12tb-DS1904-19-2106US-en_US.pdf)
- 2.5 inch SATA SSD: 560 MB/s read, 530 MB/s write, at the limit of SATA 6 Gb/s. Launch price $129.99 for 1 TB in 2021 **[S]** — [B&H](https://www.bhphotovideo.com/c/product/1606520-REG/samsung_mz_77e1t0b_am_1tb_870_evo_sata.html), [Samsung](https://www.samsung.com/us/memory-storage/sata-ssd/870-evo-sata-2-5-ssd-1tb-sku-mz-77e1t0b-am/)
- **2026 storage prices are abnormal.** AI data centre demand pushed SSD prices to 2 to 3 times earlier levels by April 2026, and one 1 TB NVMe drive in Japan went from 12,980 to 25,980 yen in the year to December 2026 **[S]** — [Slashdot / The Verge](https://tech.slashdot.org/story/26/04/11/0539235/), [Tech Insider](https://tech-insider.org/hdd-prices-vs-ssd-prices-nand-wafers-fall-20-46-percent-seagate-supply/)
- A 12 TB NAS hard drive listed at EUR 606.99 in Germany in December 2026 **[S]** — [Tech Insider](https://tech-insider.org/hdd-prices-vs-ssd-prices-nand-wafers-fall-20-46-percent-seagate-supply/)
- Small-case bays: a 20 L mATX case takes one 3.5 inch drive, by giving up a bottom fan — [ComputerBase](https://www.computerbase.de/2024-06/jonsbo-jonsplus-z20-micro-atx-kann-auch-itx-kompakt-sein/). In the 26 L case the front floor drive mount blocks the front fan spot — [Gamers Nexus](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks)

### Inferences
- Slot rule: slots are 20.3 mm apart. A 2-slot card (about 40 mm) covers the slot below it; 2.5 and 3-slot cards (50 to 60 mm) cover two; 4-slot cards cover three. An mATX board has 4 slot positions, so a 3-slot card leaves one position free and a 4-slot card leaves none.
- On ITX, one graphics card means no expansion cards at all. Wi-Fi, sound and capture must be on the board or on USB.
- Drive rule: every 2.5 or 3.5 inch drive needs 1 bay + 1 SATA data cable + 1 SATA power plug. M.2 needs none.
- Suggested parts: Wi-Fi card (x1 + USB header, short bracket), sound card (x1 + Molex for lights), capture card (x4), 2.5 inch SSD (silent, 560 MB/s), quiet 4 TB drive (180 MB/s, 23 to 25 dBA), loud 8 TB drive (210 MB/s, 28 to 32 dBA).
- For steady game prices, use 2024-style SSD prices and offer the 2026 shortage as a price event.

### Gaps
- SSD power and exact case size (commonly 100 x 70 x 7 mm) were not confirmed on a page. Current US prices for 1, 2, 4 and 8 TB drives were not found.
- The slot rule is standard geometry; no source page was opened for it.
- No Wi-Fi card price found.

## Small screens inside cases

### Takeaway
Three common kinds: a 3.5 inch USB info screen (480 x 320, about $30 to 50), a long 8.8 inch strip (1920 x 480), and an 8 inch screen built into the case front (1280 x 800). USB kinds draw only stats and pictures. HDMI kinds act as a second monitor and use up a graphics output.

### Cited Findings
- 3.5 inch screen: IPS, 480 x 320, portrait or landscape, 85 x 55 x 8 mm, USB-C for power and data. It cannot show video **[S]** — [CNX Software](https://www.cnx-software.com/2022/04/29/turing-smart-screen-a-low-cost-3-5-inch-usb-type-c-information-display/). Two shop prices: $28.68 and $51.99 **[S]** — [Newegg](https://www.newegg.com/p/3C6-00U7-00M28) (the search did not say which listing had which price)
- The same USB family comes in 2.1, 2.8, 3.5, 4.6, 5, 5.2, 8, 8.8, 9.2 and 12.3 inch sizes. Free software shows CPU and GPU load, temperatures, memory and disk use as themes, plus custom pictures, text, bars and round gauges, with brightness and rotation control. Some models have RGB lights on the back plate — [turing-smart-screen-python](https://github.com/mathoudebine/turing-smart-screen-python)
- 8.8 inch strip: 1920 x 480 at 60 Hz, IPS. Common type uses mini HDMI for picture and micro USB for power; others use USB-C only **[S]** — [Newegg listing](https://www.newegg.com/p/3C6-05M1-000E4), [Lamptron](https://www.pccasegear.com/products/51905/lamptron-hm088-pc-hardware-8-8in-lcd-display)
- The HDMI type needs a spare HDMI port and a PC set to use two displays **[S]** — [Lamptron](https://www.pccasegear.com/products/51905/lamptron-hm088-pc-hardware-8-8in-lcd-display)
- Built into a case front: 8 inch, 1280 x 800, 60 Hz, 300 cd/m2, on a 32 L mATX tower **[S]** — [LDLC](https://www.ldlc.com/en/product/PB00608457.html)
- Add-on round or square screen kits exist for display cases; one 53 L vertical tower sells an optional 100 mm LCD kit, and buyers complain it is not in the box **[S]** — [Thermaltake](https://thermaltakeusa.com/the-tower-300-micro-tower-chassis.html), [Best Buy reviews](https://www.bestbuy.com/product/thermaltake-the-tower-300-micro-atx-pc-case-bumblebee-yellow/J39ZPC9ZKS/sku/6577423/reviews)
- Mounting: one buyer used a 35 mm bracket on the case front panel **[S]** — [Newegg listing](https://www.newegg.com/p/3C6-05M1-000E4) (exact listing not confirmed)

### Inferences
- Three screen parts for the game: small stat screen (1 USB header, stats and pictures only), strip screen (HDMI out + USB power), case with built-in screen.
- Realistic faults: black screen because HDMI is not plugged into the card; screen acts as a second desktop and windows get lost on it; no free USB header on an ITX board (it has only one, and the pump or Wi-Fi card may be using it).

### Gaps
- Magnetic mounting and internal 9-pin USB versions exist by general knowledge, but no source page confirmed them. No price found for the 8.8 inch type.

## Beginner mistakes and complaints a repair customer might bring in

### Takeaway
Most problems come from clearance, cable order and airflow, not broken parts. The best diagnosis puzzle is the graphics riser cable: a card that works directly in the slot but crashes or shows black through a riser, fixed by lowering the slot speed.

### Cited Findings
- **Riser speed mismatch.** A user with a Gen4 riser and a Gen5 card had lock-ups and black screens. Setting the slot to Gen3 in BIOS fixed it **[S]** — [NVIDIA forum](https://forums.developer.nvidia.com/t/lock-up-black-screen-for-rtx-5060ti-asus-x670e-i-ryzen-7800x3d/381761). A board maker's advice for black screens was to set Gen4 and remove the riser to test **[S]** — [ASUS forum](https://rog-forum.asus.com/t5/gaming-graphics-cards/rtx-5090-astral-b2-code-after-restarting-windows/td-p/1080188). This can also be a driver or card fault, as many new cards had black screens without risers in 2025 **[S]** — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/nvidia-rtx-50-series-black-screen-and-bsod-issues-to-be-fixed-by-upcoming-driver-update)
- **Bluetooth not found** because the USB cable from the Wi-Fi card is unplugged **[S]** — [TP-Link](https://www.tp-link.com/uy/document/27680/)
- **Extra fans made it hotter.** Side intakes in a 26 L case: GPU about +11 C — [Gamers Nexus](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks)
- **Radiator hits the board** or blocks the top plugs, so cables had to be fitted first — [KitGuru](https://www.kitguru.net/components/cases/james-dawson/lian-li-x-dan-cases-a3-matx-case-review/all/1/)
- **CPU power cable forgotten or out of reach** after the board and cooler went in; it must be plugged in before the board — [Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management)
- **Power cable too stiff** to bend inside the side panel at the graphics card. Needs a flexible cable or 90-degree adapter — [Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management). Very large cards risk strain on the power plug — [Gamers Nexus](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks)
- **Longer small power supply (SFX-L)** leaves no hand space for plugs, and costs the floor SSD tray and fan mount in one case — [Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management)
- **Radiator too thick.** A popular thick 240 mm liquid cooler did not fit a case with a 55 mm limit; other tubes needed the side panel to press them in — [Gamers Nexus](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management)
- **Radiator on the floor.** The review warns that a closed liquid cooler with its pump in the wrong position relative to a floor radiator is more likely to fail — [Gamers Nexus](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks) (wording unclear in the extract; check before using)
- **Noise.** Small cases are louder because fans work harder — [XDA](https://www.xda-developers.com/nobody-tells-you-this-about-your-first-sff-pc/). Slatted panels close to a fan make a tone near 850 Hz; opening the doors cut 5.6 dBA — [Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management)
- **Too few headers** for fans and lights, solved with a hub. Card sag brackets, thick SSD heatsinks and cable extensions often do not fit — [XDA](https://www.xda-developers.com/nobody-tells-you-this-about-your-first-sff-pc/)
- **Short front USB cable** does not reach an ITX board in a larger mATX case — [Gamers Nexus](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks)
- **Capture card not detected** in a x1-speed slot **[S]** — [Windows Central](https://www.windowscentral.com/gaming/elgato-4k-pro-2024-review). **Card or slot dead after adding an SSD** because they share lanes — [ASUS](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850-plus-wifi/techspec/)

### Inferences

| Customer says | Cause | Fix |
|---|---|---|
| "Black screen when I start a game" | Gen4 riser on Gen5 card | Lower slot speed, or fit a better riser |
| "I added two fans and it got hotter" | Side intakes starve the card | Move them to the floor or remove them |
| "Bluetooth is missing" | USB header cable unplugged | Plug it into an internal USB header |
| "My second slot stopped working" | New M.2 drive took its lanes | Move the drive |
| "The side will not close" | Cooler too tall, cable too stiff | Shorter cooler, 90-degree adapter |
| "It sounds like a hairdryer" | 37 mm cooler on a 120 W chip | Power limit, better cooler, or bigger case |
| "Only one fan spins" | One case fan header on ITX | Splitter or hub |
| "It rattles when saving files" | 3.5 inch drive screwed to thin steel | Rubber mounts or an SSD |

The cooler, fan and rattle rows are reasoned from the specs above, not from customer reports.

### Gaps
- No counted data on how common each complaint is. Reddit r/sffpc and r/buildapc could not be read, so ranking is by judgement.
