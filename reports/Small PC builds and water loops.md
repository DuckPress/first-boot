# Small PCs make space the puzzle

The best lesson from real small PCs is that **a case is one shared space, not a list of fixed limits**. A thicker graphics card lowers the room for the processor cooler. A longer power supply shortens the graphics card. A radiator can take the card's place entirely. A standard power supply does fit some very small cases, down to about 11.5 litres, but only in cases designed for it, and it nearly always costs the builder something specific. Water cooling is simpler than it looks: only a handful of matching rules are strict, and several popular "rules" change temperatures by just a few degrees. Bending hard tubing would suit a short minigame, because every real fault has a visible cause. No PC building game the researchers found has one. The evidence on real parts is good. The evidence on what the small PC community likes is weaker, because the researchers could not read Reddit.

## How far to trust this report

**The researchers could not read Reddit.** It blocks automated reading, so nothing here comes from r/sffpc or r/mffpc. The community view rests on stand-ins: the SFF.Network forum (mostly seen through search results), personal build logs, a community spreadsheet, reviews and makers' own pages. No survey or vote data was found either. Where this report says builders like or dislike something, read it as "reviewers and a few builders said so".

Each section gives sourced facts first. Ideas for the game sit under their own "Suggestions for the game" heading. Real product names appear only so you can check the facts. The game should use invented names.

The marks below carry over the researchers' own confidence notes:

| Mark | Meaning |
|---|---|
| no mark | The researchers read it on the linked page |
| **[extract]** | Seen only in a search engine's summary of the page. Fine for game balance, too weak to publish as fact |
| **[calc]** | Worked out from listed numbers, not stated by a source |
| **[older]** | From before 2020. The physics holds, but models and prices have moved on |

## Layout shapes a small PC more than litres do

Case size is given in litres, meaning the volume of the whole box. The motherboard, the main circuit board, sets the starting point. **ATX** is the standard size at 305 x 244 mm. **Micro-ATX (mATX)** is 244 x 244 mm. **Mini-ITX (ITX)** is 170 x 170 mm.

Dropping from ATX to mATX costs little. Dropping to ITX costs a lot. On three boards from one maker, memory slots went 4, 4, 2. Plugs for case fans went 4, 3, 1. Long slots for add-in cards went 2, 2, 1 ([ATX](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850-plus-wifi/techspec/), [mATX](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850m-plus/techspec/), [ITX](https://rog.asus.com/au/motherboards/rog-strix/rog-strix-b850-i-gaming-wifi/spec/)). ITX also costs more: one maker's boards were about **$240, $220 and $350** ([TechSpot](https://www.techspot.com/review/3050-amd-b850-motherboards-full/)) **[extract]**. That ITX board is from a fancier range, so the gap due to size alone is smaller.

There is no official size for "small". One community spreadsheet splits cases at 10 and 20 litres and calls anything above 20 "MFF", or medium ([SFF PC Master List](https://docs.google.com/spreadsheets/d/1AddRvGWJ_f4B6UC7_IftDiVudVc8CJ8sxLUqlxVsCz4)). Another database puts the middle ITX case at **17.5 litres**, the middle mATX case at **35** and the middle ATX case at **45.3** ([ComponentScale](https://componentscale.com/guides/pc-case-sizes)). Makers' figures also flatter the case. One "11 litre" case measured about 12 once feet and screws counted ([Gamers Nexus](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management)).

### ITX layouts decide what fits

In a **sandwich** case, the graphics card sits back to back with the motherboard. A flat extension cable, called a **riser**, joins them. These cases run from about 10 to 15 litres and still take cards of 320 mm or longer, but the processor cooler must be very flat. A 9.95 litre example shows the trade well. **Each extra quarter slot of card thickness costs 5 mm of cooler height** ([maker](https://ncased.com/pages/specs-t1sw)). (A slot is the width of one add-in card, about 20 mm.) A 10.4 litre case does the same with a sliding middle wall: a 48 mm cooler with a 72 mm thick card, or a 77 mm cooler with a 43 mm card ([Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management)).

**Mini towers** need more room, roughly 15 to 20 litres, but some take tall coolers. One 19 litre example **[calc]** allows 172 mm ([maker](https://deepcool.com/products/Cases/CH160-Portable-High-Airflow-M-ITX-Case/2024/18115.shtml)). A **shoebox** puts the power supply over the motherboard, so an 11.5 litre one caps the cooler at 61 mm ([spec sheet](https://pdf.megekko.nl/00145282-specs.pdf)). A **console** case is slim like a games console. One 12.6 litre model takes a 335 mm card but only a 70 mm cooler ([maker](https://www.fractal-design.com/products/cases/ridge/ridge/black/)). At the tiny end, a 4.45 litre box has its own 150 W supply and no graphics card ([PC Case Gear](https://www.pccasegear.com/products/35755/in-win-chopin-mini-itx-chassis-with-150w-psu-black)) **[extract]**.

### mATX cases give up little, until parts collide

Most mATX cases checked were between 20 and 35 litres. They take near full-size parts, but not always together. A 35 litre case fits a 377 mm card, or **317 mm once a radiator is on the front** ([maker](https://nzxt.com/products/h3-flow)). A 26 litre case with a radiator on its side has **no room for a graphics card at all** ([maker](https://www.lian-li.com/product/a3-matx/)). In the same case, a large top radiator touched one motherboard and made the plugs along its top edge almost impossible to reach ([KitGuru](https://www.kitguru.net/components/cases/james-dawson/lian-li-x-dan-cases-a3-matx-case-review/all/1/)). Glass display cases for mATX reach about 54 litres **[calc]** ([maker](https://corsair.com/2500x)) **[extract]**, so people buy those for looks, not to save space.

### Suggestions for the game: cases

Let parts change each other's limits, and tell the player which part caused the clash. "Card too long by 20 mm because of the front radiator" teaches more than "does not fit". For the sandwich case, the rule *tallest cooler in mm = 113 minus 20 x card slots* matches every row of that maker's table **[calc]**.

These ten cases give clear, different choices. The numbers are rounded from real cases and are meant for balance.

| Invented type | Litres | Power supply | Longest card | Tallest cooler | Radiator | Its catch |
|---|---|---|---|---|---|---|
| ITX pocket box | 4.5 | Built in, 150 to 200 W | none | 43 mm | none | No graphics card |
| ITX wood-front sandwich | 10.5 | Small only | 322 mm | 48 to 77 mm | 120 mm, card then 200 mm | Sliding wall: card or cooler |
| ITX water sandwich | 11 | Small only | 322 mm | 55 mm | 240 mm | 55 mm total for radiator and fans |
| ITX budget shoebox | 11.5 | **Standard, 150 mm** | 267 mm | 61 mm | 120 or 140 mm | Low cooler |
| ITX console | 12.5 | Small only | 335 mm | 70 mm | 120 mm | Card under 3 slots |
| ITX convertible | 14.5 | Small, or **standard to 160 mm** | 320 mm | 67 mm | 280 mm, or 120 mm with standard | Loses the big radiator |
| ITX carry cube | 19 | Small, or **standard to 140 mm** | 305 mm, or 230 mm with standard | 172 mm | none | Loses 75 mm of card |
| mATX handled tower | 20 | Standard, 140 mm advised | 363 mm | 163 mm | 240 mm | Big drive costs a floor fan |
| mATX wood-front box | 26 | Standard | 415 mm | 165 mm | 360 mm | Side radiator blocks the card |
| mATX mesh tower | 35 | Standard | 377 mm, or 317 mm with front radiator | 170 mm | 280 mm | Few; the safe choice |

Materials can set price and taste. One aluminium case with a strip of real wood won warm reviews ([PC Gamer](https://www.pcgamer.com/hardware/pc-cases/fractal-design-terra-review)) **[extract]**. Real case prices ran from $59.99 for steel and mesh ([Tom's Hardware](https://www.tomshardware.com/pc-components/pc-cases/deepcool-latest-mini-itx-case-sports-a-carrying-handle-and-lots-of-mesh)) **[extract]** to $179.99 for aluminium and wood ([Tom's Hardware](https://www.tomshardware.com/features/hands-on-fractals-tiny-terra-pc-case-has-wood-accents-adjustable-spine)) **[extract]**.

## A standard power supply fits some ITX cases, at a price

The power supply turns mains power into what the PC needs. A standard **ATX** unit is 150 x 86 mm and at least 140 mm long. The small type, **SFX**, is 125 x 63.5 x 100 mm. **SFX-L** is the same but 30 mm longer ([Wikipedia](https://en.wikipedia.org/wiki/Power_supply_unit_(computer))). Standard units vary only in length, commonly 140 to 180 mm ([Corsair](https://www.corsair.com/explorer/diy-builder/power-supply-units/power-supply-form-factors-and-sizes-explained/)) **[extract]**.

"ITX with a standard supply needs a big case" is false. The smallest one checked is 11.5 litres. What matters is whether the case was designed for it, and the cost follows from where the supply sits:

| Real case (evidence only) | Litres | Longest standard supply | What it costs the builder |
|---|---|---|---|
| Shoebox, SilverStone SG13 ([spec sheet](https://pdf.megekko.nl/00145282-specs.pdf)) | 11.5 | 150 mm, 140 advised | Supply hangs over the board, so the cooler stops at 61 mm |
| Sandwich, Lian Li Q58 ([maker](https://lian-li.com/product/q58/)) | 14.5 | 160 mm | Top radiator drops from 240/280 to **120 mm**; one fan and two drive mounts go. Card length is unchanged |
| Mesh sandwich, SSUPD Meshroom S ([TechPowerUp](https://techpowerup.com/review/ssupd-meshroom-s/5.html)) **[extract]** | about 15 | 150 to 170 mm | **20 to 25 mm** of card length |
| Mini tower, DeepCool CH160 ([maker](https://deepcool.com/products/Cases/CH160-Portable-High-Airflow-M-ITX-Case/2024/18115.shtml)) | 19.1 **[calc]** | 140 mm | Card drops from 305 to **230 mm**, and the front fan goes |
| Cube, Fractal Node 304 ([maker](https://www.fractal-design.com/products/cases/node/node-304/black/)) | 19.5 | not stated | Card held to about 2 slots; long cards mean removing drive brackets |
| Vertical, Thermaltake Tower 100 ([Tom's Hardware](https://www.tomshardware.com/reviews/thermaltake-the-tower-100-review)) **[extract]** | about 31 | 180 mm | Sheer size |

Several well-known designs take **SFX or SFX-L only**. They include the 10.4 litre [Fractal Terra](https://www.fractal-design.com/products/cases/terra/terra/graphite/), the 11 litre [A4-H2O](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management), the 12.6 litre [Fractal Ridge](https://www.fractal-design.com/products/cases/ridge/ridge/black/) and the 18.4 litre **[calc]** [HYTE Revolt 3](https://hyte.com/store/revolt-3/). So size alone does not tell you. A 14.5 litre case takes a standard supply while an 18.4 litre one does not. The one very tiny riser case checked, at about 4 litres, needs an even smaller type called Flex ATX ([manual](https://cdn.shopify.com/s/files/1/0623/9725/1797/files/vk3_r30_manual_5oct23.pdf)) **[extract]**.

**Going small no longer means going weak.** SFX units reach 1000 W ([Newegg](https://www.newegg.ca/p/17-256-233)) **[extract]**. It does tend to cost more. One maker's 850 W pair was [$199.99 small](https://www.corsair.com/us/en/p/psu/cp-9020256-na/sf-series-sf850-fully-modular-80-plus-platinum-sfx-power-supply-cp-9020256-na) against [$169.99 standard](https://corsair.com/rm850x-psu), about 18% more **[extract]**. The small one was also the more efficient grade, so size explains only part of that.

Noise is less settled. In one lab's tests, a standard 850 W unit averaged 21.3 dB(A), a loudness scale where higher is louder ([Hardware Busters](https://hwbusters.com/psus/corsair-rm850x-atx-v3-1-psu-review/9)). Three small units averaged roughly 25 to 30. One of them passed 30 dB(A) at about 565 W, against about 815 W for the standard unit ([Hardware Busters](https://hwbusters.com/psus/corsair-sf850-atx-v3-1-psu-review/9)). Yet another small unit averaged only 12.7 ([Hardware Busters](https://hwbusters.com/psus/ncase-sfx850-atx-v3-1-psu-review/9/)), and a second lab found almost no gap at full load ([KitGuru](https://www.kitguru.net/components/power-supplies/zardon/corsair-sf850-platinum-2024-psu-review/all/1)) **[extract]**. Small supplies are often louder, not always.

### Suggestions for the game: power supplies

Give each case a yes or no for the standard supply, a longest length, and a penalty that applies only while one is fitted. Use three penalties: a lower cooler, a shorter card, or a lost radiator. Check length too, because a 180 mm unit fails in nearly all of these cases. Let a standard bay accept a small supply with a cheap adapter plate. That is a real fix: in the shoebox it raises the cooler limit from 61 to 82 mm ([Newegg.ca](https://www.newegg.ca/silverstone-mini-itx-sugo-series-mesh-front-panel-steel-body-computer-case-black-sg13b/p/N82E16811163274)) **[extract]**. A price about 15 to 25% above standard and about 5 dB more noise under load are fair balance numbers, not measured averages.

One ready-made repair job comes from a real complaint. In the 11 litre case, the supply's switch is so hard to reach that the reviewer turns it on before fitting it ([Gamers Nexus](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management)). A customer's "dead" PC could simply have been built with the switch off.

## Below about 12 litres, builders pay in heat, money and patience

A good 26 litre mATX case gives up almost nothing. A reviewer put a 16-core processor and a very large card in one, and found temperatures close to those in bigger ATX cases ([KitGuru](https://www.kitguru.net/components/cases/james-dawson/lian-li-x-dan-cases-a3-matx-case-review/all/1/)). In that size the processor ran 44 to 46 °C above room temperature ([Gamers Nexus](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks)). In the 10 to 12 litre cases it ran about **57 to 59 °C above** ([water-cooled](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management), [air-cooled](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management)). This is not a fair race, since coolers and test settings differed. No test with identical parts in all three sizes was found.

Small choices matter more than people expect:

| Change | Effect | Source |
|---|---|---|
| Add side fans blowing into a 26 litre case | Graphics card about **11 °C hotter** | [Gamers Nexus](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks) |
| Swap that case's mesh side for glass | Card 2 °C hotter | same |
| Swap its plastic front for wood | No real difference | same |
| Open the doors of a 10.4 litre case | Card 8 °C cooler, processor 3 °C cooler | [Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management) |
| Use a thin card in the outer position of an 11 litre case | Card 7 to 8 °C cooler | [Gamers Nexus](https://gamersnexus.net/cases/water-cooled-mini-itx-review-dan-case-a4-h2o-thermals-noise-cable-management) |

The mATX case above costs $70 to $85 ([Gamers Nexus](https://gamersnexus.net/cases/excellent-budget-case-lian-li-dan-a3-matx-review-benchmarks)). ITX sandwich cases cost $155 to $220 ([Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management)). Then comes patience. Swapping a drive or a power cable can mean taking much of the PC apart ([XDA](https://www.xda-developers.com/nobody-tells-you-this-about-your-first-sff-pc/)). In the 10.4 litre case, the processor's power cable must go in **before** the motherboard ([Gamers Nexus](https://gamersnexus.net/cases/fractal-terra-mini-itx-case-review-build-quality-thermals-acoustics-cable-management)).

### Add-in cards, drives and screens have hidden needs

Extra parts are interesting because of the second thing they need. A **header**, below, is a small plug point on the motherboard.

| Part | What it does | The hidden need |
|---|---|---|
| Wi-Fi card | Fits any slot | Bluetooth needs its own cable to an internal USB header. Without it, Wi-Fi works and Bluetooth does not ([TP-Link](https://www.tp-link.com/uy/document/27680/)) **[extract]** |
| Sound card | One slot, about $150 to $176 | One model's lights need an older-style power plug ([Creative](https://us.creative.com/p/sound-cards/sound-blasterx-ae-5-plus)) **[extract]** |
| High-end capture card (records video) | Needs a medium or long slot | Does not work in the shortest slot type ([Elgato](https://help.elgato.com/hc/en-us/articles/23710571317517)) **[extract]** |
| 2.5 inch solid-state drive | About 560 MB/s ([B&H](https://www.bhphotovideo.com/c/product/1606520-REG/samsung_mz_77e1t0b_am_1tb_870_evo_sata.html)) **[extract]** | A place to mount it |
| 3.5 inch hard drive, 4 TB | 180 MB/s, 23 to 25 dB(A) ([Seagate](https://www.seagate.com/www-content/datasheets/pdfs/ironwolf-12tb-DS1904-19-2106US-en_US.pdf)) | A bay. In one 20 litre case that costs a floor fan ([ComputerBase](https://www.computerbase.de/2024-06/jonsbo-jonsplus-z20-micro-atx-kann-auch-itx-kompakt-sein/)) |
| 3.5 inch hard drive, 8 TB | 210 MB/s, 28 to 32 dB(A), same source | The same, and it is louder |
| 3.5 inch screen | Shows stats and pictures, not video ([CNX Software](https://www.cnx-software.com/2022/04/29/turing-smart-screen-a-low-cost-3-5-inch-usb-type-c-information-display/)) **[extract]** | One USB connection |
| 8.8 inch strip screen | Acts as a second monitor | Common type needs a spare HDMI port plus USB power ([Lamptron](https://www.pccasegear.com/products/51905/lamptron-hm088-pc-hardware-8-8in-lcd-display)) **[extract]** |

Parts can also switch each other off. On one ATX board, filling the third fast-drive slot disables the second long card slot ([ASUS](https://www.asus.com/motherboards-components/motherboards/tuf-gaming/tuf-gaming-b850-plus-wifi/techspec/)). Some ITX boards hide a drive slot on the back, behind the front one, with no metal cooler on it ([Tech4Gamers](https://tech4gamers.com/asrock-phantom-gaming-b850i-lighting-wifi-review)).

### Suggestions for the game: extras and repair jobs

Use a simple slot rule. A card up to 2 slots thick covers the slot below it. A 3-slot card covers two. mATX has four slot positions, so a 3-slot card leaves one free. ITX has a single slot, so a graphics card there means no Wi-Fi, sound or capture card at all. This is standard geometry, but no source page was checked for it.

Good repair jobs follow from the facts above. "I added two fans and it got hotter." "Bluetooth is missing." "My second slot died after I fitted a new drive." "Only one fan spins", because an ITX board may have one fan plug and needs a splitter. The best puzzle is a riser fault: a new card shows a black screen through the riser, and lowering the slot speed in the settings fixes it ([NVIDIA forum](https://forums.developer.nvidia.com/t/lock-up-black-screen-for-rtx-5060ti-asus-x670e-i-ryzen-7800x3d/381761)) **[extract]**. No data shows how common any of these are.

Keep drive prices at ordinary levels. Real 2026 prices are inflated by a shortage: solid-state drives reached 2 to 3 times earlier levels by April ([Slashdot](https://tech.slashdot.org/story/26/04/11/0539235/)) **[extract]**. That could make a good temporary price event.

## Water loops have a few strict rules and several myths

A custom loop pumps coolant round a ring of separate parts. The **pump** moves it. **Blocks** are metal plates that take heat from the processor or graphics card. The **radiator**, with fans on it, gives that heat to the air. The **reservoir** is a small tank that feeds the pump, takes the fill and collects air bubbles. **Fittings** are the screw-in connectors that hold the tubing.

There are two main pump families ([PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)). The larger, called D5, is near silent at low speed. The smaller, DDC, hums and shakes more, but its compact body suits small cases. Those descriptions come from a parts seller, which lists value pumps at $35 to $55 and $25 to $45 ([FormulaMod](https://www.formulamod.net/blogs/new/d5-vs-ddc-pump-comparison-ai-workstation)). A reservoir's size does not affect cooling ([PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)). A **distribution plate** is a flat panel with channels inside that replaces much of the tubing. It is expensive and usually made for one case ([Titan Rig](https://www.titanrig.com/blog/post/water-cooling-components-distribution-plates)) **[extract]**.

Graphics blocks for a top card cost about $275 to $425 ([Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)) **[extract]**. Premium radiators cost about $75 for a 240 mm one (two 120 mm fans long) and $155 for a 360 mm one ([Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)). Prices for processor blocks and fittings rest on weak sources.

### What must match, and what only sounds important

| Claim | Verdict | Evidence |
|---|---|---|
| The reservoir must feed the pump directly | **Strict** | Stops the pump running dry ([PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)). Based on practice; no controlled test was found |
| Hard tube needs hard-tube fittings, soft needs soft | **Strict** | The wrong kind leaks ([Corsair](https://www.corsair.com/explorer/diy-builder/custom-cooling/hard-tubing-vs-soft-tubing-which-is-better/)) |
| Fitting size must match tube size | **Strict** | [HYTE](https://hyte.com/blog/beginners-guide-to-custom-liquid-cooling). One builder did get away with a half-millimetre mismatch on soft tube ([Superflux](https://superflux.dev/blog/sff-pc-part-2)) |
| A block must match the socket or the exact card | **Strict** | So a new card needs a new block ([Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)) |
| Never mix copper and aluminium | **Strict** | The metals corrode quickly together ([PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)) |
| Never use tap water | **Strict** | Use ready-mixed coolant, or distilled water with additives ([PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)) |
| Put a radiator between every hot part | **Mostly myth** | A processor placed after a top graphics card ran an estimated 3 to 5 °C hotter ([Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/does-the-order-of-the-loop-matter-for-water-cooling/)) |
| Reversed block ports ruin cooling | **Small effect** | A maker measured 1.5 °C on a graphics chip ([EKWB](https://www.ekwb.com/?p=26456)) **[extract]** |
| Wider tube cools better | **Myth** | No noticeable change from 6 to 13 mm inside ([PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)) |

Nearly all fittings share one screw thread, called G1/4, so they fit almost any part ([PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)). Hard and soft tube cool equally well. Hard takes roughly twice as long to build ([Corsair](https://www.corsair.com/explorer/diy-builder/custom-cooling/hard-tubing-vs-soft-tubing-which-is-better/)).

### Radiator space sets how much heat a small case can lose

The usual rule is one 120 mm fan's worth of radiator for every 80 to 100 W of heat ([Corsair](https://www.corsair.com/ca/en/explorer/diy-builder/cpu-coolers/what-size-radiator-do-i-need-to-cool-my-pc/)) **[extract]**. Lab-based figures suggest **about 60 W per section at a moderate 1250 rpm for each 10 °C the coolant rises above the room**. That climbs to about 81 W at 1800 rpm ([Tom's Hardware forum](https://forums.tomshardware.com/threads/radiator-size-for-cpu-gpu.2203720/)) **[older] [calc]**. In those figures, doubling the thickness from 30 to 60 mm adds only 5% at the lower speed and 20% at the fastest **[calc]**. Fan speed matters far more. These numbers are second-hand, and one maker claims much higher ones ([EKWB](https://www.ekwb.com/?p=7872)) **[extract]**. The gap is unexplained.

This is why small loops run hot. The smallest full loop found was **13.5 litres**, with one 240 mm radiator, soft tube and a pump built into the processor block. In games the processor first ran at 80 to 85 °C and the card at 65 to 70 °C ([Superflux](https://superflux.dev/blog/sff-pc-part-2)). Some builders in cases of about 10 litres cool only the processor with water and leave the card on air ([SFF.Network](https://smallformfactor.net/forum/threads/custom-loop-formd-t1-7800x3d-w-modultra-block-and-rtx-3090-w-stock-cooler.19426/)) **[extract]**. An extreme ITX build with two radiators ran at 65 to 85 °C and 34 to 35 dB(A). Along the way, a fan corner blocked a port and a third radiator proved 10 mm too tall ([temperatures](https://www.tomshardware.com/pc-components/cooling/showstopper-build-greyscale-custom-looped-itx-pc-pushes-the-form-factor-to-its-limits/9), [problems](https://www.tomshardware.com/pc-components/cooling/showstopper-build-greyscale-custom-looped-itx-pc-pushes-the-form-factor-to-its-limits/3)).

### Filling, testing and what goes wrong

Builders test for leaks with air before any liquid goes in. One guide pumps the loop to 0.3 bar, waits 10 minutes and watches the needle ([Custom PC](https://www.custompc.com/how-to-leak-test-water-cooling-loops)). Next they fill the loop with **only the pump powered**, topping up as air escapes ([Tom's Hardware forum](https://forums.tomshardware.com/faq/how-to-fill-your-custom-loop-test-for-leaks-and-maintain-the-loop.1525613)). Advice on the final soak differs, from 6 hours ([PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)) to 24. Coolant is changed about once a year, though some clear loops run much longer ([Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/how-often-should-i-change-the-coolant-in-my-custom-cooling-loop)).

| What the owner notices | Likely cause | Fix |
|---|---|---|
| Damp spot, tank level slowly falling | Loose fitting | Reseat, hand-tighten, test again ([Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)) |
| Gurgling or rattling | Trapped air | Tilt the case, run the pump longer ([Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)) |
| Pump spins, nothing flows, heat climbs | Air stuck in the pump | Tilt or tap, top up ([FTC Watercooling](https://ftcwatercooling.com/?p=7987)) **[extract]** |
| Hotter than usual, slow flow | Block clogged with debris or dye | Open and clean, or flush backwards ([Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/how-often-should-i-change-the-coolant-in-my-custom-cooling-loop)) |
| White or green crust at joints | Mixed metals or tap water | Replace the part, refill properly ([Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)) |
| Grinding or clicking | Worn pump | Replace it soon ([FormulaMod](https://www.formulamod.net/blogs/new/d5-vs-ddc-pump-comparison-ai-workstation)) |
| Processor fine, graphics card hot | Block badly seated on the card | Refit it ([Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)) |
| Weak flow once warm | Soft tube kinked | Trim or reroute ([PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)) |

### Suggestions for the game: water loops

Block only the strict mistakes. Let players build in any other order, with a bonus of 1 to 3 °C at most for cooling the processor first. A customer who insists on a radiator between every part makes a good myth-busting chat. Treat reversed block ports as a small penalty and copper against nickel as a matter of looks.

One sum can run the heat side: **coolant rise in °C = watts x 10 ÷ (radiator sections x watts per section)**. A 120 W processor and a 320 W card on one slim 240 mm radiator gives about 37 °C of rise, or 59 °C coolant in a 22 °C room. The processor alone gives a comfortable 10 °C. A seller's guide advises staying under 50 °C ([FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling)), so the player meets the same dilemma real builders do.

Use thickness as a fit rule. In a 55 mm gap, a 30 mm radiator with a 25 mm fan just fits. A 45 mm radiator with a slim 15 mm fan does not. The air test suits a quick needle game: steady means sealed, a slow fall means one loose ring, a fast fall means an open port. Powering the whole PC before the test is done should be the costly mistake.

For coolant, clear outlasts coloured ([Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/how-often-should-i-change-the-coolant-in-my-custom-cooling-loop)), and opaque pastel can drop white particles ([Watercooling UK](https://www.watercoolinguk.co.uk/common-watercooling-problems-and-how-to-fix-them/)) **[extract]**. That supports a trade between looks and upkeep. Exact lifetimes for each type would be your own design choice.

## A five-minute bend must become a thirty-second game

Real builders bend plastic tube with a heat gun, and a simple right-angle bend takes about **5 minutes** ([Gamers Nexus](https://gamersnexus.net/guides/2621-hard-tube-bending-tutorial-pc-liquid-cooling)). First they plan the path and mark the tube. They push in a bendy silicone cord, which stops the tube collapsing and which one guide treats as essential ([bit-tech](https://bit-tech.net/guides/water-cooling-with-hardline-tubing-guide-petg-and-acrylic/3/)). They roll the tube over the heat at least once a second ([PCGamesN](https://www.pcgamesn.com/how-to-cut-bend-hard-water-cooling-tubing)). When it sags under its own weight, it is ready ([EK manual](https://cdn.inet.se/pdf/5322881_0.pdf)). They bend it in one smooth move, often round a shaped block called a **former**, and hold it until it sets. Then they pull out the cord, cut to length and smooth the cut. That last step matters because a rough edge can harm the rubber ring that seals the fitting ([bit-tech](https://bit-tech.net/guides/modding/watercooling/water-cooling-with-hardline-tubing-guide-petg-and-acrylic/2/)).

Two plastics dominate. **PETG** is easier to heat, bend and cut, and it resists shattering. If a pump or fan fails, though, hot coolant can make it bulge or leak ([bit-tech](https://bit-tech.net/guides/modding/watercooling/water-cooling-with-hardline-tubing-guide-petg-and-acrylic/1/)). Sources disagree on when. One says softening can begin with coolant held above 50 °C ([WaterCoolingUK](https://www.watercoolinguk.co.uk/getting-started-with-hard-tubing-petg-vs-acrylic/)) **[extract]**. A forum post gives a limit of 82 °C ([Overclock.net](https://www.overclock.net/threads/petg-tubing-vs-acrylic-tubing-pros-cons.1490076/)) **[extract]**. **Acrylic** is clearer and resists scratches, but needs more even heat and can crack if bent too fast ([bit-tech](https://bit-tech.net/guides/modding/watercooling/water-cooling-with-hardline-tubing-guide-petg-and-acrylic/1/)). Glass and metal tube are also sold ready-bent ([glass](https://www.newegg.com/p/37B-0003-000Z4), [metal](https://www.primochill.com/collections/rigid-metal)) **[extract]**.

Each fault points to its cause:

| What you see | Why it happened | Can it be saved? (partly our reasoning) |
|---|---|---|
| Sharp fold | No cord, or uneven heat ([PCGamesN](https://www.pcgamesn.com/how-to-cut-bend-hard-water-cooling-tubing)) | Not covered by the sources |
| Bubbles in the wall | Acrylic too hot, heated too long, or damp ([Exlong](https://exlongplastics.com/how-to-bend-acrylic-tube/)) | No |
| Yellow or brown spot | Heat held in one place ([Exlong](https://exlongplastics.com/how-to-bend-acrylic-tube/)) | No |
| Angle opens up | Let go too early ([XtremeRigs](https://www.xtremerigs.net/2016/05/10/xspc-petg-easy-cut-easy-bend-toolkit/3/)) | **Yes**, reheat and correct (same source) |
| Fine cracks | Acrylic bent too fast or too cold ([bit-tech](https://bit-tech.net/guides/modding/watercooling/water-cooling-with-hardline-tubing-guide-petg-and-acrylic/1/)) | No |
| Drip at the fitting | Rough cut hurt the seal ([bit-tech](https://bit-tech.net/guides/modding/watercooling/water-cooling-with-hardline-tubing-guide-petg-and-acrylic/2/)) | Not covered by the sources |
| Tube too short | Forgot the part hidden inside the fitting ([PCGamesN](https://www.pcgamesn.com/how-to-cut-bend-hard-water-cooling-tubing)) | No |

### Other games warn against repetition and poor teaching

PC Building Simulator treats rigid pipe as a drag-the-handle job with no heat. A player complained that "it doesn't do anything when I drag it", and another called the missing demonstration ridiculous ([Steam thread](https://steamcommunity.com/app/621060/discussions/0/1729837292631528089/)). The trouble there was teaching, not the idea.

The closest models are glassblowing games. In a small browser game called Gaffer, the player keeps hot glass turning so it does not droop. The result is scored against a dashed ghost outline, and a character explains what went wrong ([Vibe Arcade](https://vibearcade.com/games/gaffer)). No independent reviews of it were found, so its design is useful but its quality is unproven.

Repetition kills even good minigames. Players of Hogwarts Legacy called its lockpicking tedious after about 50 locks ([Steam thread](https://steamcommunity.com/app/990080/discussions/0/3761105130208575735)). A Car Mechanic Simulator player wanted animations of about **15 seconds** at most ([Steam thread](https://steamcommunity.com/app/1190000/discussions/0/3037103480418589845/?ctp=2)). Blades of Fire lets players remake known weapons, yet its reviewer still wanted a single quick button ([GamingBolt](https://gamingbolt.com/blades-of-fire-review-a-powerful-but-rugged-blade/amp)). Kingdom Come: Deliverance 2 lowers quality for smithing mistakes and never fails you outright ([TheGamer](https://www.thegamer.com/kingdom-come-deliverance-2-black-smithing-forging-crafting-guide/)). These are mostly single voices, but they point the same way.

### Suggestions for the game: the bending minigame

Aim for 25 to 45 seconds per tube for a new player and under 15 for a skilled one. A loop has roughly 4 to 7 tubes, so a first loop takes about 2 to 5 minutes of bending. These times are estimates and need playtesting.

| Step | The player does | The player reads | Judged on | Seconds |
|---|---|---|---|---|
| Plan | Drags handles on a ghost tube | Lengths, and red where it hits a part | Few bends, enough clearance | 10 to 20 |
| Heat | Moves the tube over the gun; rolling continues by itself | Sag, shine, first tiny bubbles, a marked heat strip | Even heat | 6 to 10 |
| Bend | One steady drag, slightly past the mark | Angle number and ghost shape | Angle and smoothness | 2 to 4 |
| Hold | Waits until it sets | Colour and an icon | Letting go early opens the angle | 2 to 3 |
| Cut and smooth | Two strokes and a twist | The marked line | Length; skipping smoothing risks a leak | 4 to 6 |
| Fit | Pushes it home | A click | Seated or not | 1 to 2 |

Three choices matter most. First, **never use random failure**. Track heat along and around the tube, so every kink or bubble comes from something the player did and can see. Second, **grade the bend, do not fail it**. An ugly bend should hold water, look worse and pay less. Save leaks for skipped smoothing or short tubes, and show them in the air test before any power is on. Third, **let mastery shorten the job**. After a good bend, offer one button that repeats it.

Start with PETG, then unlock the former, a better heat gun, acrylic, and bends in two directions. A beauty score can stay fair if it measures things: matching curves, true right angles, parallel runs, even gaps and few bends. One guide does say that using the same curve on every tube looks cleaner ([Tom's Hardware](https://www.tomshardware.com/uk/how-to/cut-hard-tubing-for-your-custom-loop)) **[extract]**. The rest of that list is our reading.

Follow published accessibility advice too. Offer a toggle instead of holding a button, avoid exact timing, never rely on colour or sound alone, and allow practice without failure ([Game Accessibility Guidelines](https://gameaccessibilityguidelines.com/full-list/)). A skip that gives a plain "good" tube would cover everyone else.

## Conclusion

The three topics turn out to be one system. The case limits the radiator, the radiator limits the heat, and too much heat softens the easy tubing. That gives the game a believable chain from a purchase to a repair job months later: a tight case, one thin radiator, warm coolant, a sagging PETG tube. No source describes that full chain, and sources disagree on how hot PETG can safely run, but each link has some support here. The order of work follows from it, as a suggestion. Build the shared space rules first, because cases, supplies, drives and radiators all depend on them. Add the separate loop parts next, with the air test. Bring in bending last, as an optional step up from soft tube, so a player who dislikes it can still finish every job.

Three things remain unproven. Nobody has checked these ideas against what r/sffpc and r/mffpc actually celebrate, so an hour of reading top posts by hand would be worth more than further searching. No fair test compares the same parts across ITX, mATX and ATX, so heat penalties by case size are a balance choice. And the minigame's timing is a guess until someone plays it. A rough playable test of one tube would settle more than any further reading.
