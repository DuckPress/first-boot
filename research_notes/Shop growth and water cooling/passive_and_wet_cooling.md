# Passive processor coolers and water-cooled graphics cards

Evidence marks: no mark = the page itself was read. **[S]** = seen only in a search result summary, because the page blocked reading or was not opened. Treat [S] numbers as good leads, not proof. **[V]** = the maker's or seller's own claim. Real brands are evidence only; the game should use invented names. All sizes are length x height x thickness in mm unless stated. "Over room" means degrees above room temperature.

## 1. Which passive processor cooler designs exist, and what are their sizes?

### Takeaway
There are four real families: a large tower with about a dozen thick, widely spaced plates; a light ring or radial cooler; a small solid aluminium block; and a case whose walls are the heatsink. The tower is the one to model: 158 mm tall, 13 plates, six 6 mm heat pipes, about 1.2 kg, about $110.

### Cited Findings

**Large passive tower (Noctua NH-P1, 2021)**
- 13 aluminium plates, each 1.5 mm thick; six 6 mm heat pipes; nickel-plated copper cold plate about 39 x 40 mm; about 158 mm tall installed; $110 at launch. Each plate has six 2.8 mm holes for optional fan clips. Six of the plates reach down towards the pipes without being joined to them — [Gamers Nexus](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics)
- 158 high x 154 wide x 152 deep, 1180 g, six copper heat pipes, EUR 110. The plates have rectangular cut-outs and wide gaps. This source gives plate thickness as 1 mm — [HWCooling](https://www.hwcooling.net/en/?p=61266); the thickness is contradicted by Gamers Nexus (1.5 mm, above)
- The maker's spec page also gives 6 pipes of 6 mm and 13 fins, with pipes soldered to the fins [S] — [Noctua](https://noctua.at/fr/nh-p1/specification)
- The shape is off-centre, so it clears the graphics slot nearest the processor — [HWCooling](https://www.hwcooling.net/en/?p=61266)

**Ring or radial cooler (Nofan CR-80EH)**
- 155 mm across, 113 mm tall, only 300 g, copper, thin sealed wickless pipes instead of normal heat pipes, GBP 54.58, 0 dBA — [Quiet PC](https://quietpc.com/nofan-cr-80eh)
- Memory modules must be 32 mm tall or less, and nothing may stand within a 92 mm radius of the socket — [Quiet PC](https://quietpc.com/nofan-cr-80eh)

**Small solid block (Arctic Alpine 12 Passive)**
- 95 x 95 x 69 mm, about 508 g, no fan [S] — [Icecat](https://icecat.co.uk/en-my/p/arctic/acalp00024a/computer+cooling+systems-4895213701303-alpine+12+passive-58911697.html). The maker page lists 98 x 97 x 80 mm, which matches the box, not the cooler [S] — [Arctic](https://arctic.ac/eu_en/alpine-12-passive.html)
- Rated for processors up to 47 W [S][V] — [Arctic](https://arctic.de/en/Alpine-12-Passive/ACALP00024A)

**Case that is the heatsink, small (Streacom DB4, Mini-ITX cube)**
- 260 x 260 x 270 mm, 7.5 kg. Thick extruded aluminium side panels; four 6 mm heat pipes run from the processor to one wall [S] — [TechPowerUp](https://www.techpowerup.com/reviews/Streacom/DB4/)
- 65 W as sold; an add-on pipe kit that uses a second wall raises it to 105 W or 110 W depending on source [S] — [KitGuru](https://www.kitguru.net/components/cases/dominic-moass/streacom-db4-fanless-case-review/all/1/)
- Panel thickness is unclear: 4 mm and 13 mm both appear [S] — [TechPowerUp](https://www.techpowerup.com/reviews/Streacom/DB4/). A likely reading is a 4 mm wall with fins bringing it to 13 mm, but that is a guess.
- A comparable Mini-ITX fanless case with four copper heat pipes is also rated 65 W [S][V] — [Akasa case listing](https://theitstore.ie/product/akasa-maxwell-pro-plus-fanless-mini-itx-case-65w-tdp-2x-2-5-aluminium-copper-heatpipes/amp)

**Case that is the heatsink, large (MonsterLabo The Beast, full ATX)**
- 450 high x 380 long x 210 wide, 25 kg, 20 heat pipes and 6 copper bridges over two heatsinks, one for the processor and one for the graphics card. Steel 2.5 mm, aluminium 6 mm. The front and back panels join the heatsinks. Graphics board up to 290 mm. Now discontinued — [Quiet PC](https://quietpc.com/mlb-tb1-b2-tg-qpc)
- Two heatsinks of about 3 kg each; 6 mm pipes; EUR 790 for the case alone in 2021 [S] — [KitGuru](https://www.kitguru.net/components/cases/james-dawson/monsterlabo-the-beast-completely-passive-system-cooling/)

### Inferences
- **Fin gap for the model.** No source gives it. 13 plates of 1.5 mm across at most 152 mm means a pitch of 12.5 mm or less and a gap of 11 mm or less. Drawing 13 plates at about 11 to 12 mm pitch will look right. An ordinary fan tower has fins roughly 2 mm apart (general knowledge, not sourced here), so the wide gap is the detail that says "passive".
- **Model recipe, tower:** 13 separate thick plates with a few rectangular cut-outs, no fan, no clips, six pipes curving out of a small nickel base to one side so the stack sits off-centre, and pipe tips showing past the plates.
- **Model recipe, small block:** a finned solid cube, 95 x 95 x 69 mm, no pipes, matt black or silver.
- **Model recipe, heatsink case:** deep vertical ridges on the outside walls, with 4 bare copper pipes running flat from the processor block to clamps on the inside of the wall.
- "Low flat plate" coolers sold for 65 W at about 32 to 33 mm tall all turned out to carry a small fan. A flat, truly fanless desktop cooler is better treated as a 35 W-class part.

### Gaps
- No printed fin gap for any model. No price found for the small block or the small heatsink case. No verified size for a truly fanless flat plate cooler.

## 2. How many watts can passive coolers hold, and what do they need from the case?

### Takeaway
A big passive tower is comfortable with a real 65 W processor, marginal around 90 to 100 W, and fails at 120 W and above. One slow fan nearby is worth about 20 degrees. It needs vertical plates, an open or vented roof above, a clear inlet below, and as little graphics card heat as possible.

### Cited Findings

**Measured, no fan**
- 68 W processor (6 cores, open bench): 64.6 °C over room, about 84 to 86 °C on the chip. It took about 25 minutes to settle — [Gamers Nexus](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics)
- 65 W class processor, heavy synthetic load: steady at about 55 °C over room — [bit-tech](https://bit-tech.net/reviews/noctua-nh-p1-review/3/)
- 123 W: test stopped almost at once to protect the hardware. 200 W: hit the thermal limit within seconds — [Gamers Nexus](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics)
- Lab heater test, no airflow: 0.4064 °C per watt. Under 100 W judged manageable; sustained loads above 120 to 140 W would throttle [S] — [AnandTech](https://www.anandtech.com/show/17240/the-noctua-nhp1-passive-cooler-review/2)
- Another site ran it passively on an open bench at 85 to 90 W [S; temperature not captured] — [HWCooling, via Noctua](https://noctua.at/en/productreviewnew/productreview/view/id/9224)

**With gentle airflow**
- Adding one 120 mm fan at low speed lowered the 68 W result by about 21 °C. Even a full-speed fan on the 123 W chip still reached about 90 °C — [Gamers Nexus](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics)
- With a fan the total reached 206 W in one worst-case test [S] — [Tom's Hardware](https://www.tomshardware.com/pc-components/case-fans/noctua-nh-p1-review/2). This conflicts with the Gamers Nexus result; processor models with small, hot chips behave worse than test heaters.
- Ring cooler: up to 80 W with case fans running, up to 40 W truly fanless [S][V] — [Quiet PC](https://quietpc.com/nofan-cr-80eh). The page itself gives 80 W and 0.58 °C per watt. In a badly vented case a buyer saw a 35 W chip reach 85 °C and throttle, and a 65 W chip hit 100 °C; both then needed a case fan — [Quiet PC](https://quietpc.com/nofan-cr-80eh)
- Large heatsink case: processor 150 W and graphics 250 W fanless; 250 W and 320 W with four 140 mm fans at 500 rpm [V] — [Quiet PC](https://quietpc.com/mlb-tb1-b2-tg-qpc). The maker's campaign gives 200 W and 300 W with fans [S] — [Indiegogo](https://indiegogo.com/projects/the-beast-the-ultimate-fanless-pc/x/16494670)

**What the case must provide**
- In a tower case the plates must stand vertically so warm air can rise between them [S] — [Noctua guide](https://noctua.at/en/nh-p1-setup-guidelines). The cooler works both in an upright tower and on a flat bench — [Gamers Nexus](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics)
- Leave open space above; heat pools at the top of the fins if the way up is blocked — [Gamers Nexus](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics)
- Keep bottom inlets clear of cables. Take off roof covers and dust filters. Metal side panels shed heat better than glass [S] — [Noctua guide](https://noctua.at/en/nh-p1-setup-guidelines)
- A separate graphics card raises processor temperature; choose a fanless one if possible. A long card blocks the rising air, so a vertical card mount can help [S] — [Noctua guide](https://noctua.at/de/nh-p1-setup-guidelines)
- If case fans are used, line the plates up with the airflow. A fan fitted to the cooler but stopped gets in the way and costs 3 to 5 W [S] — [Noctua guide](https://noctua.at/en/nh-p1-setup-guidelines)
- Use roof vents or a grille — [Quiet PC](https://quietpc.com/nofan-cr-80eh)

**Clearance**
- About 158 mm of cooler height is needed, while many cases stop near 150 mm. Large graphics cards with thick backplates can touch it, so the card may have to move down a slot. Memory was generally fine because the stack can overhang the other side — [Gamers Nexus](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics)
- Where the stack does overhang memory, the limit is 45 mm — [HWCooling](https://www.hwcooling.net/en/?p=61266)

### Inferences
- **Why 0.41 °C per watt and 65 °C at 68 W are both true.** The first is the cooler alone. A real chip adds its own resistance: 64.6 / 68 = 0.95, and 55 / 65 = 0.85. Use about **0.9 °C per watt** for a real processor on the big tower with no airflow, and about **0.6 to 0.65** with one slow fan near it (64.6 - 21 = 43.6; 43.6 / 68 = 0.64).
- **Fair game numbers** (room 25 °C, limit 95 °C; rounded, worked out from the above):

| Cooler | No airflow | Gentle case airflow |
|---|---|---|
| Small solid block | 35 W safe, 47 W limit | 47 W safe |
| Ring cooler | 40 W | 65 to 80 W |
| Big passive tower | 65 W safe, 77 W limit | 95 to 105 W |
| Small heatsink case | 65 W | 65 W (105 to 110 W with the extra pipe kit) |
| Large heatsink case | 150 W | 200 to 250 W |

- The step from "none" to "gentle" airflow is worth roughly 1.3 to 2 times the watts across all three coolers with data.
- Simple penalties that match the evidence: closed roof, plates lying across the airflow, or a hot graphics card directly below each take one step off the limit.
- The 25-minute soak time gives a fair fault: a passive build passes a short test and fails a long one.

### Gaps
- No measured data for the tower inside a closed case, or for plates fitted the wrong way. The size of the closed-roof penalty is not known, so any number in the game is a design choice.
- The maker's own guide refused automated reading; its advice comes from search summaries.

## 3. What goes wrong with passive coolers, and who buys them?

### Takeaway
The usual faults are too many watts, no way out for hot air, cooked power stages on the board, dust, and parts that do not fit. Buyers want silence: living room PCs, recording, home servers, and people who hate fan noise.

### Cited Findings
- The motherboard's power stages run hotter, because no cooler fan blows over them — [Gamers Nexus](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics)
- Boards that feed the processor high automatic voltage can push a build over the edge — [Gamers Nexus](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics)
- The maker tells buyers to accept the processor sitting at its thermal limit under full load. Short bursts are fine; long loads run at lower speed [S] — [Noctua guide](https://www.noctua.at/en/expertise/guides/nh-p1-setup-guidelines-how-to-build-a-passively-cooled-pc)
- Dust matters: keeping a fanless PC clean is called critical [S] — [How-To Geek](https://www.howtogeek.com/854689/can-you-build-a-fanless-desktop-pc/)
- Uneven or over-tight screws are a stated warning. The board has to come out of the case to fit the backplate — [Quiet PC](https://quietpc.com/nofan-cr-80eh)
- The big tower is awkward to handle inside a cramped case, so fit it on a table first — [Gamers Nexus](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics)
- Fanless power supplies are rarer, and parts must be matched carefully [S] — [The Register](https://www.theregister.com/2016/02/26/fanless_pcs_do_it_cool/)
- A silent media PC is a typical use for the small heatsink case [S] — [HotHardware](https://hothardware.com/reviews/silent-kaby-lake-media-pc-build-streacom-db4)
- Reviewers call the big tower an excellent silent choice at about 65 W and a poor choice for 120 W and up — [bit-tech](https://bit-tech.net/reviews/noctua-nh-p1-review/3/), [Gamers Nexus](https://gamersnexus.net/coolers/noctua-nh-p1-passive-cpu-cooler-review-benchmarks-schlieren-photography-mechanics)

### Inferences
- Good customer types: a musician recording at home, a light sleeper with a PC in the bedroom, a living room media PC, a small office server. Natural order line: "I never want to hear it."
- Good repair faults: a new 125 W processor under a passive tower; a roof blocked by a magazine or solid cover; plates full of dust; a long graphics card shutting off the rising air; a fan clipped on by the last owner and unplugged.
- A fair trade: silent and nothing to fail, in exchange for low power limit, size, and price.

### Gaps
- No survey data on buyers; the customer types are inference.

## 4. All-in-one hybrid graphics cards: size, hoses, pump, fan, results, price

### Takeaway
A hybrid card is a short, fairly thin card (about 280 to 290 mm long, 2 to 2.7 slots) with **one fan** left on it, and two sleeved hoses about 450 mm long leaving the edge that faces the glass. A 360 mm radiator is normal for top cards today and 240 mm for the last two generations. It runs about 10 to 20 degrees cooler than air when the radiator is big enough, and no better when it is too small.

### Cited Findings

**Sizes**

| Card class | Card, mm | Radiator | Hose | Source |
|---|---|---|---|---|
| 575 W, 2025, A | 280 x 148 x 51 (2.7 slots) | 394 x 121 x 55 with fans | 450 mm | [MSI](https://us.msi.com/Graphics-Card/GeForce-RTX-5090-32G-SUPRIM-LIQUID-OC/Specification) [S][V] |
| 575 W, 2025, B | 288 x 154 x 48 | 400 x 120, about 70 thick with fans | not found | [HWCooling](https://www.hwcooling.net/en/test-asus-astral-lc-geforce-rtx-5090-oc-ed-extrem-s-aio/2/) |
| 575 W, 2025, C | 245 x 146 x 36 | 360 mm, three fans | not found | [Gigabyte](https://www.gigabyte.com/pt/Graphics-Card/GV-N5090AORUSX-W-32GD/sp) [S][V] |
| 450 W, 2022 | 280 x 140 x 43 | 240 mm, 27 thick plus 27.5 fans | 470 mm | [KitGuru](https://kitguru.net/components/graphic-cards/dominic-moass/msi-rtx-4090-suprim-liquid-x-review/2) |
| 320 to 350 W, 2021 | 289 x 138, 2 slots | 240 mm; 273 long | not found | [The FPS Review](https://www.thefpsreview.com/2022/01/04/evga-geforce-rtx-3080-ftw3-ultra-hybrid-gaming-video-card-review/) |

- Hose length on the 2022 card is 470 mm per KitGuru, but about 440 mm per another reviewer [S] — [Tom's Hardware](https://www.tomshardware.com/reviews/msi-rtx-4090-suprim-liquid-x-review/2)
- Card A weighs 2969 g by the maker's figure and 2913 g measured, probably with its radiator attached [S] — [TechPowerUp](https://techpowerup.com/review/msi-geforce-rtx-5090-suprim-liquid/4.html)
- Sleeved hoses are about 11.2 mm across [S] — [HotHardware](https://hothardware.com/reviews/msi-geforce-rtx-5090-suprim-liquid-review?page=1)

**Where the hoses leave and what is on the card**
- Hoses come straight out of the "top" edge of the card, adding 40 to 50 mm to its effective height. The reviewer wished for swivelling right-angle fittings — [KitGuru](https://kitguru.net/components/graphic-cards/dominic-moass/msi-rtx-4090-suprim-liquid-x-review/2)
- A copper plate covers the graphics chip and memory and is cooled by water. The power stages touch a separate black heatsink cooled by the 100 mm fan in the shroud — [KitGuru](https://kitguru.net/components/graphic-cards/dominic-moass/msi-rtx-4090-suprim-liquid-x-review/2)
- On the 2021 card the water block covers only the chip; a large card fan cools memory and power stages — [The FPS Review](https://www.thefpsreview.com/2022/01/04/evga-geforce-rtx-3080-ftw3-ultra-hybrid-gaming-video-card-review/)
- Card B keeps one fan with a 105 mm blade circle over a cast finned metal plate, and has a metal backplate. One hose sleeve also hides the radiator fan cable — [HWCooling](https://www.hwcooling.net/en/test-asus-astral-lc-geforce-rtx-5090-oc-ed-extrem-s-aio/2/)
- On card A the pump is built into the block on the card [S] — [HotHardware](https://hothardware.com/reviews/msi-geforce-rtx-5090-suprim-liquid-review?page=1)

**Temperature and noise**
- Card B: chip under 60 °C and memory a little above 70 °C in a heavy game, at 42 to 44 dBA. Quiet settings 34 to 37 dBA, all fans flat out 61 dBA — [HWCooling](https://www.hwcooling.net/en/test-asus-astral-lc-geforce-rtx-5090-oc-ed-extrem-s-aio/9/)
- Card A: peaks at 54 °C even when overclocked [S] — [HotHardware](https://hothardware.com/reviews/msi-geforce-rtx-5090-suprim-liquid-review?page=5)
- Air card of the same class: mid-50s °C over room, so about 75 °C in a 20 °C room — [KitGuru](https://www.kitguru.net/components/cooling/james-dawson/thermal-grizzly-deltamate-rog-astral-rtx-5090-gpu-block/)
- One 2021 kit was 17 °C cooler than the stock air card [S][V] — [Asetek](https://www.asetek.com/blogs/air-vs-liquid-cooling-lets-talk-gpu-cooling/)
- Liquid is not always better. A 450 W card with a radiator of about 270 mm ran hotter and louder than air cards, blamed partly on the small radiator [S] — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/acers-liquid-cooled-gpu-loser-custom-geforce-rtx-4090-hotter-and-louder-than-air-cooled-rivals). The 2022 240 mm card did not beat a large air cooler either [S] — [Tom's Hardware](https://www.tomshardware.com/reviews/msi-rtx-4090-suprim-liquid-x-review)
- The pump can be heard: "no louder than" a normal processor all-in-one on card A [S] — [PC Perspective](https://pcper.com/2025/02/msi-geforce-rtx-5090-32g-suprim-liquid-soc-review/); clearly noticeable on an open bench on a later card [S] — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/msi-geforce-rtx-5090-lightning-z-review/4)

**Price**
- Card A launched at $2,500 against a $2,000 base price for that chip, 25% more [S] — [TechPowerUp forum post on its review](https://techpowerup.com/forums/goto/post?id=5428394). The 2021 240 mm card listed at $949.99 — [The FPS Review](https://www.thefpsreview.com/2022/01/04/evga-geforce-rtx-3080-ftw3-ultra-hybrid-gaming-video-card-review/)

**Faults**
- An owner reported a hybrid card leaking from inside the pump, probably a bad seal [S; one person] — [Corsair forum](https://forum.corsair.com/forums/topic/181965-replacing-gpu-aio-on-rtx-2080-ti-in-one-i165/)
- Processor all-in-ones show the same fault types: a bracket that cracks the pump housing and leaks, about 0.05% of units by the maker's own count [S][V] — [TechSpot](https://techspot.com/news/114863-corsair-confirms-coolant-leaks-nautilus-ii-aio-coolers.html); dirt building up in the pump and slowing the flow [S] — [Tom's Hardware](https://www.tomshardware.com/news/enermax-liqmax-3-recall)
- A leak above can ruin the graphics card below it [S] — [igor'sLAB](https://www.igorslab.de/en/nzxt-aio-allegedly-damages-rtx-5090-rog-astral-a-leak-a-very-expensive-graphics-card-and-a-dispute-over-a-replacement/)
- Swapping radiator fans needs the right screw length, or the screw punctures the radiator — [KitGuru](https://kitguru.net/components/graphic-cards/dominic-moass/msi-rtx-4090-suprim-liquid-x-review/2)

### Inferences
- Radiator rule that fits every result above: 120 mm up to about 250 W (inferred, not tested here), 240 mm up to about 350 W, 360 mm for 450 W and more. One size too small means "no better than air, and louder", not failure.
- Suggested game figures at full load: air about 72 to 75 °C, hybrid 55 to 60 °C, price plus 15 to 25%.
- Good faults: pump dead (chip hits its limit within seconds, hoses cold, radiator cold); radiator fans not plugged in; card fan dead (chip fine, memory and power stages hot); slow coolant loss with gurgling in an old card.
- The unit is sealed, so a pump or leak fault should mean replacing the card's cooler or the card, not topping it up.

### Gaps
- Pump location is confirmed for only one card. One forum user worried that another card's pump is in its radiator; not confirmed — [ASUS ROG forum](https://rog-forum.asus.com/t5/hardware-build-advice/rog-astral-lc-geforce-rtx-5090-32gb-gddr7-oc-edition-radiator/td-p/1077789) [S].
- No current 120 mm hybrid card was found. No failure rate exists for hybrid cards. No clean same-model air versus liquid price or noise pair was captured.

## 5. Custom loop cards: full-cover blocks

### Takeaway
A full-cover block turns a thick air card into a slab 20 to 34 mm thick, weighing 1.2 to 2.1 kg, with a clear window over milled water channels and a terminal at the bracket end. On most blocks that terminal sticks up about 28 mm past the card's edge, toward the glass. The block must match the exact card, costs about 200 to 500, and roughly halves the temperature rise.

### Cited Findings

**Sizes, weights and prices (blocks for one 575 W chip, different boards)**

| Block | Block, mm | Backplate, mm | Ports | Weight | Price | Source |
|---|---|---|---|---|---|---|
| Reference board | 201 x 149 x 34 | 201 x 120 x 6 | 4 x G1/4 | 1.70 kg | EUR 220 | [Alphacool](https://shop.alphacool.com/en/shop/gpu-water-cooling/nvidia/wak-alphacool-core-geforce-rtx-5090-reference-with-backplate) |
| Board maker G | 238 x 157 x 34 | 238 x 129 x 6 | not captured | not found | NZ listing, 499 | [Computer Lounge](https://computerlounge.co.nz/products/alphacool-core-geforce-rtx-5090-gigabyte-gaming-windforce-gpu-block-with-backplate) [S] |
| Board maker M | 222 x 161 x 34 | 222 x 132 x 6 | not captured | not found | not found | [Newegg](https://www.newegg.com/p/37B-0003-009J2) [S] |
| Premium, metal frame | 282 x 135 x 28 | 4.5 thick | 2 x G1/4, 28 mm apart | 2.14 kg | EUR 499.90 | [Thermal Grizzly datasheet](https://www.thermal-grizzly.com/media/97/5b/41/1757500076/TG_Datasheet_DM_GPUBlock_EN_TGU20250905.pdf), price from [KitGuru](https://www.kitguru.net/components/cooling/james-dawson/thermal-grizzly-deltamate-rog-astral-rtx-5090-gpu-block/) |
| Single slot | 224 x 119 x 21 | 3 total | 2 x G1/4 at the rear end | 1.16 kg | EUR 300 | [Alphacool ES](https://shop.alphacool.com/en/shop/gpu-water-cooling/nvidia/wak-alphacool-es-rtx-5090-reference-1-slot-design-with-backplate) |
| Factory-fitted card | 235 x 172 x 29, 2 slots | included | not captured | not found | not found | [Gigabyte](https://www.gigabyte.com/se/Graphics-Card/GV-N5090AORUSX-WB-32GD/sp) [S][V] |

- Street prices in one comparison: 199.99, 253.99, 299.99 and 499.90 — [KitGuru](https://www.kitguru.net/components/cooling/james-dawson/thermal-grizzly-deltamate-rog-astral-rtx-5090-gpu-block/)

**Materials and build**
- Typical block: chrome- or nickel-plated copper base about 3 mm thick, acrylic top, black acetal terminal with brass threads, aluminium backplate 3 mm thick, 9 addressable lights. Micro fins 0.4 mm thick with 0.4 mm gaps. Limits: 60 °C water, tested at 0.8 bar — [Alphacool](https://shop.alphacool.com/en/shop/gpu-water-cooling/nvidia/wak-alphacool-core-geforce-rtx-5090-reference-with-backplate)
- Premium block: black anodised aluminium frame around a clear window, nickel-plated copper plates and nickel-plated brass terminal, 27 lights, 86 fins of 0.2 mm, 1.5 slots, holds 76 ml — [Thermal Grizzly datasheet](https://www.thermal-grizzly.com/media/97/5b/41/1757500076/TG_Datasheet_DM_GPUBlock_EN_TGU20250905.pdf)
- Another: 67 fins, acrylic top, 16 lights, full-length aluminium backplate, 60 °C water limit; a vertical mount needs a riser cable — [Corsair](https://www.corsair.com/explorer/diy-builder/custom-cooling/hydro-x-series-xg5-rgb-5090-astral-gpu-water-block-everything-you-need-to-know/)

**Terminal**
- Two styles. "Direct": one inlet and one outlet, both facing the side panel in a normal tower. "Through": two inlets and two outlets on the top and bottom faces, so tubes can run up or down and spare ports are plugged — [Thermal Grizzly datasheet](https://www.thermal-grizzly.com/media/97/5b/41/1757500076/TG_Datasheet_DM_GPUBlock_EN_TGU20250905.pdf)

**Active backplate**
- A second water block for the back of the card, joined through a special replacement terminal; $149.99 for one 2021 model; fits one reference board only [S] — [TechPowerUp](https://techpowerup.com/review/ek-quantum-vector-re-rtx-3080-3090-active-backplate-d-rgb-plexi)
- 231 x 124 x 15 mm. On a card with no memory on the back it did nothing visible for the chip and little for memory. It is expected to matter for cards with memory on the back — [KitGuru](https://www.kitguru.net/?p=514777)

**Results**
- 600 W card: stock air cooler mid-50s °C over room; all four custom blocks mid-20s over room, only about 3 °C apart. Two thick 420 mm radiators were used, 30-minute runs — [KitGuru](https://www.kitguru.net/components/cooling/james-dawson/thermal-grizzly-deltamate-rog-astral-rtx-5090-gpu-block/)
- A one-off block took a 2025 top card from 73.8 to 43.8 °C [S] — [ITC](https://itc.ua/en/news/youtuber-creates-the-world-s-first-water-block-for-nvidia-rtx-5090-fe). Another outlet says 25 °C lower, not 30 [S] — [TweakTown](https://www.tweaktown.com/news/103163/nvidia-geforce-rtx-5090-fe-with-a-custom-water-block-gpu-runs-25c-cooler-gddr7-is-30c-cooler/index.html)

**Matching and faults**
- The same chip needs a different block for each board family (see table). Even the "reference" block lists named cards, down to board revision "VER:1.1" — [Alphacool](https://shop.alphacool.com/en/shop/gpu-water-cooling/nvidia/wak-alphacool-core-geforce-rtx-5090-reference-with-backplate)
- Never mix with aluminium radiators or other parts that let aluminium touch the coolant — [Thermal Grizzly datasheet](https://www.thermal-grizzly.com/media/97/5b/41/1757500076/TG_Datasheet_DM_GPUBlock_EN_TGU20250905.pdf)
- Use clear coolant; pastel coolant can clog the fins and may void the warranty — [Alphacool](https://shop.alphacool.com/en/shop/gpu-water-cooling/nvidia/wak-alphacool-core-geforce-rtx-5090-reference-with-backplate)
- Acrylic can develop stress cracks over time if not heat-relieved after milling — [Thermal Grizzly datasheet](https://www.thermal-grizzly.com/media/97/5b/41/1757500076/TG_Datasheet_DM_GPUBlock_EN_TGU20250905.pdf)
- Wrong pad thickness is the classic mistake. An owner's hot card was fixed by using the pads that came with the block [S; forum] — [Alphacool forum](https://forum.alphacool.com/threads/core-and-hotspot-temps-problem-with-gigabyte-4070-ti-super-gaming-oc.5175). Over-tight screws bend the board, and pads too thick or too thin spoil contact [S][V] — [FormulaMod](https://www.formulamod.net/blogs/new/gpu-waterblock-installation-guide-how-to-mount-and-apply-thermal-paste)
- A poor fit showed as the chip running about 25 °C above water temperature at 600 W [S; one user] — [Overclock.net](https://www.overclock.net/threads/msi-rtx-5090-ventus-barrow-waterblock-experience.1816407/?u=422638)

### Inferences
- **Terminal height for the model.** Block height minus backplate height is the same on three boards: 148.6 - 120 = 28.6, 157.1 - 128.5 = 28.6, 160.8 - 132.2 = 28.6 mm. So draw a terminal rising about 28 to 29 mm above the board's edge. The premium and single-slot blocks keep it inside the outline.
- **Thickness by look:** single slot 20 mm, normal 30 to 34 mm, compared with 50 to 70 mm for a large air card. The empty slots left under the card are part of the look.
- Suggested game figures: 45 to 50 °C at full load with enough radiator; block price about 10 to 25% of a top card's price.
- Fair part rule: a block has a "board family" tag and only fits cards with the same tag. A universal block should cool only the chip and need the card's own fan or small heatsinks for memory.

### Gaps
- Exact distance from bracket to terminal is not published; photographs show it near the bracket end. Acetal-topped blocks for this generation were not priced. No measured memory drop for an active backplate on a card with memory at the back.

## 6. What do both look like through a glass side panel, and what makes a model read as real?

### Takeaway
In a normal tower the glass shows the card's long thin edge, not its face. A hybrid card reads by two thick sleeved hoses leaving that edge and curving up. A custom card reads by its slim profile, the terminal block with round fittings, and glowing water channels, which are seen best when the card is mounted vertically.

### Cited Findings
- Hybrid hoses come straight out toward the glass, 40 to 50 mm, before they bend — [KitGuru](https://kitguru.net/components/graphic-cards/dominic-moass/msi-rtx-4090-suprim-liquid-x-review/2)
- Hybrid shroud: grey two-tone plastic, brushed metal plate, one fan, two-tone metal backplate with a logo — [KitGuru](https://kitguru.net/components/graphic-cards/dominic-moass/msi-rtx-4090-suprim-liquid-x-review/2)
- Custom block: black frame, clear window over milled curved channels in nickel, lit from the edge by a strip of small lights, silver terminal at one end with two round ports facing the side panel — [Thermal Grizzly datasheet, photo and text](https://www.thermal-grizzly.com/media/97/5b/41/1757500076/TG_Datasheet_DM_GPUBlock_EN_TGU20250905.pdf)
- A vertical mount uses a riser cable — [Corsair](https://www.corsair.com/explorer/diy-builder/custom-cooling/hydro-x-series-xg5-rgb-5090-astral-gpu-water-block-everything-you-need-to-know/)

### Inferences
**Hybrid card, details in order of value**
1. Two matt black sleeved hoses, 11 to 12 mm thick, side by side, leaving the glass-side edge, going out 40 to 50 mm and then bending up in one smooth curve. Never a sharp corner.
2. One 100 to 105 mm fan on the lower face, off-centre toward one end, with the rest of the shroud closed. Three fans would read as an air card.
3. Metal backplate on top, a lit name strip on the edge, power plug on the same edge as the hoses.
4. Radiator with three fans, two hose ends at one end tank.

**Custom card, details in order of value**
1. Slab 20 to 34 mm thick, with a thin backplate, board and block visible as three layers on the edge.
2. Terminal block with round metal fittings about 28 mm apart, standing 28 mm above the edge.
3. Clear window with nickel or copper below, a dense patch of fine parallel lines over the chip, and wide smooth channels leading to it. Liquid colour shows in the channels.
4. A row of small screws around the window, and a dark rubber seal line just inside them.
5. Hex plugs in unused ports. A single-slot bracket on slim cards.
6. No fans at all.

**Passive tower:** plates seen edge-on as a row of separate thick bars with light passing between them, and no spinning part. Add nothing that glows.

### Gaps
- The visual lists combine two sources with general knowledge of these products; only the cited items above are sourced. No gallery pages could be read.

## 7. Fit rules: radiators, hose reach, and air at the pump

### Takeaway
Yes, one case can hold a processor radiator and a graphics card radiator, if it has two separate mounts; front plus top is the common pair. The one firm rule is that the highest point of a radiator must sit above its pump, so bottom mounting is wrong when the pump is on the card.

### Cited Findings

**Two radiators**
- Two 360 mm radiators need roughly 470 mm of case length or 500 mm of height. Front plus top is the most common and easiest; top plus side suits wide glass cases with two chambers — [GameMax guide](https://gamemaxpc.com/case-fitment/guides/dual-360-radiator-cases/)
- Allow 25 mm of fan thickness per radiator — [GameMax guide](https://gamemaxpc.com/case-fitment/guides/dual-360-radiator-cases/)
- A front 360 mm radiator takes 55 mm off the maximum card length [S] — [GameMax guide](https://gamemaxpc.com/case-fitment/guides/360mm-aio-cases/)
- Radiators are longer than their name: 394 to 400 mm for a 360 [S] — [MSI](https://us.msi.com/Graphics-Card/GeForce-RTX-5090-32G-SUPRIM-LIQUID-OC/Specification), [HWCooling](https://www.hwcooling.net/en/test-asus-astral-lc-geforce-rtx-5090-oc-ed-extrem-s-aio/2/); 273 mm for a 240 — [The FPS Review](https://www.thefpsreview.com/2022/01/04/evga-geforce-rtx-3080-ftw3-ultra-hybrid-gaming-video-card-review/)
- A radiator 70 mm thick with fans clashes with tall processor coolers when mounted in the roof of smaller cases. Front, side and bottom are named as alternatives, but the roof is called the most logical place [S] — [HWCooling](https://www.hwcooling.net/en/test-asus-astral-lc-geforce-rtx-5090-oc-ed-extrem-s-aio/2/)
- Compact cases that already hold one radiator may have no room for a second — [ASUS ROG](https://rog.asus.com/articles/gaming-graphics-cards/air-vs-liquid-cooling-for-the-rtx-5090-are-aio-gpus-better/)

**Hose reach**
- A hose of about 440 mm gives plenty of choice in a large case, but gets in the way in small micro-ATX builds [S] — [Tom's Hardware](https://www.tomshardware.com/reviews/msi-rtx-4090-suprim-liquid-x-review/2)
- For processor units in one wide case, at least 380 mm is advised and 400 mm preferred [S] — [Corsair](https://www.corsair.com/explorer/diy-builder/cases/corsair-air-5400-aio-compatibility/)
- One card maker's manual only says to line the radiator up with the case vents and turn the tubes into place first [S; mirror site] — [manuals.online](https://manuals.online/msi/computer-hardware/liquid-cooling-series/user-manual/t9r4)

**Air at the pump (written for processor coolers; the physics is the same)**
- The radiator's highest point should always sit above the pump. Roof is the best default; front or side is good; rear only for 120 or 140 mm; bottom is not recommended — [NZXT](https://nzxt.com/en-intl/blogs/news/aio-radiator-mounting-guide)
- Trapped air makes a pump move less heat, get louder and wear faster over months. Signs are bubbling, gurgling or rattling — [NZXT](https://nzxt.com/en-intl/blogs/news/aio-radiator-mounting-guide)
- Front mounting is fine with the hoses at the bottom and the radiator's top above the pump — [Corsair](https://www.corsair.com/explorer/diy-builder/cpu-coolers/how-should-you-mount-your-aio/). NZXT disagrees in part: hose end up or down is mostly preference and does not really change temperature — [NZXT](https://nzxt.com/en-intl/blogs/news/aio-radiator-mounting-guide)

### Inferences
- **Mount table for a hybrid card (pump on the card):**

| Radiator place | Result | Why |
|---|---|---|
| Roof | Best | Highest point well above the card; hose usually reaches |
| Front, hoses at the bottom | Good | Card sits low, so the radiator top is above it; shortens card room by about 55 mm |
| Front, hoses at the top | Works, may gurgle | Air gathers at the hose end |
| Side (wide case) | Good | Same rule as front |
| Rear | Only 120 or 140 mm | Size |
| Bottom | Wrong | Pump is the highest point |

- A graphics card sits lower than a processor, so it meets the pump rule more easily. With two radiators, giving the **roof to the processor and the front or side to the card** is sensible. The reverse also works if the front radiator's top is above the processor pump.
- **Hose reach rule.** Take the hose length, subtract about 100 mm for the outward stub and the bend, and compare with the straight distance from the card's hose exit to the nearest radiator end. With 450 mm that leaves about 350 mm of reach: enough for the roof or front of a mid tower, doubtful for the far end of a very large case. The 100 mm allowance is a design choice.
- Also check glass clearance: a card 140 to 150 mm high plus 40 to 50 mm of hose needs about 180 to 200 mm from the board to the glass.
- **Simple game check, in order:** free mount of that size; thickness (radiator plus fans, 55 or 70 mm) against cooler, memory and card length; hose reach; radiator top above pump. The first three block the build. The last allows it but adds noise and an early pump fault.

### Gaps
- No card maker's own orientation rule was found. No measured data on how fast a bottom-mounted hybrid card fails. No verified list of cases tested with a processor radiator plus a hybrid card. The case length and height rule comes from one case maker.
