# Specialty power, protection, cooling, fans, thermal materials, cables and lighting (about 2020 to 2026)

Reading guide

- Each numbered entry (P = power, C = cooling, F = fans and light) is one KIND of item the game does not have. 64 kinds in total (23 power, 28 cooling, 13 fans and light).
- Real names are evidence only. The game uses invented brands.
- How far each fact was checked: only four pages were read in full (Corsair SHIFT fit guide, Lian Li TL Wireless, HDPLEX 500 W, Gamers Nexus on the CableMod recall). Every other cited fact comes from search-result excerpts of the linked page. Several sites (TechPowerUp, igor's LAB, TweakTown) refused a direct read, and Tom's Hardware pages came back cut off. Numbers are good enough for game balance; recheck any number that will be quoted as fact.
- Prices are snapshots from different years and countries.
- Checked against the game's own list. Already there, so not proposed as new: plain ATX and small supplies up to 1600 W, power bricks, fanless CPU coolers, plain 240/280/360 liquid coolers, plain loop parts, a light hub, light strips, one lit cable set, small in-case screens, one fanless case.

## Which unusual power items exist?

### Takeaway
There are 23 distinct kinds, four of them shop tools or meters. The best ones for a repair game change a rule the player already knows: plugs on the side, two modules in one box, a wall outlet that limits the power, a connector that reports its own heat, or a battery that ages.

### Cited Findings

**P1. Fully fanless ATX supply**
- Seasonic Prime Fanless TX-700: 700 W, 170 x 150 x 86 mm, 80 Plus Titanium, fully modular — [Seasonic](https://seasonic.com/prime-fanless-tx/)
- Price was $265.99 at review time — [TechPowerUp](https://techpowerup.com/review/seasonic-prime-fanless-700-w/11.html); now marked as no longer sold, last price 289.94 EUR — [LDLC](https://ldlc.com/en/product/PB00405881.html)
- igor's LAB praised the parts but its headline reports "a hidden design problem" — [igor's LAB](https://www.igorslab.de/en/seasonic-prime-fanless-tx-700w-innovative-power-supply-solid-components-and-a-hidden-design-problem/?format=md)

**P2. Tiny GaN supply, almost fanless**
- HDPLEX 500 W GaN: 200.2 x 55 x 40 mm, 640 g, $175, 500 W (600 W peak), +12 V at 40 A. A 40 mm fan starts only above 60 C — [HDPLEX](https://hdplex.com/hdplex-500w-gan-aio-atx-power-supply.html)
- Two units can be joined with a sync cable to make 1000 W: the first feeds board and processor, the second feeds the graphics card — [HDPLEX](https://hdplex.com/hdplex-500w-gan-aio-atx-power-supply.html)
- The 250 W version is 170 x 50 x 25 mm, fully passive, launched at $145 — [CNX Software](https://www.cnx-software.com/2022/05/26/ultra-compact-gan-atx-power-supply-delivers-up-to-250-watts/), [Tom's Hardware](https://www.tomshardware.com/news/hdplex-smallest-psu)

**P3. Redundant supply in an ATX box (two hot-swap modules)**
- FSP Twins Pro: 500, 700 and 900 W; 190 x 150 x 86 mm; 40 mm dual-ball fan; 90% efficiency; the surviving module carries the full load — [Newegg listing](https://www.newegg.com/p/1HU-0095-000R9)
- When a module fails an alarm sounds and a light shows which one to replace — [Tom's Hardware news](https://www.tomshardware.com/news/fsp-twin-series-redundant-psus,33069.html)
- Each module has a lit button that resets it after the alarm. The review of the older 500 W model measured a 70.2 ms gap on the 12 V rail while one module took over — [Tom's Hardware review](https://www.tomshardware.com/reviews/fsp-twins-500w-redundant-psu,4864-2.html) (excerpt only; the exact review page number is uncertain)

**P4. Server slide-in module (CRPS)**
- Common size 185 x 73.5 x 40 mm; Murata has 1600 W and 2700 W Titanium units of that size — [Murata](https://www.murata.com/en-global/products/power/campaign/front-end-titanium)
- FSP makes them 73.5 mm wide and 185 or 265 mm long, 1U high; faulty modules can be changed while the machine runs; the case needs a matching bay and backplane — [FSP FAQ](https://www.fsp-group.com/en/faq/crps.html)
- Supermicro 2600 W module: 73.5 x 40 x 265 mm — [Supermicro store](https://store.supermicro.com/us_en/supermicro-2600w-1u-redundant-power-supply-pws-2k63a-1r.html)

**P5. Flex ATX**
- SilverStone FX500: 500 W, 81.5 x 40.5 x 150 mm, 40 mm fan. In a hot-box test the fan stayed above 50 dB(A) almost all the time and the inside passed 60 C — [AnandTech](https://www.anandtech.com/show/16222)

**P6. TFX (long and thin, for slim office cases)**
- be quiet! TFX Power 3 300 W Gold — [be quiet!](https://www.bequiet.com/en-at/products/tfx-power-3-300w-gold)
- Shop figures: 21.7 dB and 175 x 85 x 65 mm, 1.1 kg. The size is printed in a muddled part of the sheet, so treat with care — [box.co.uk](https://box.co.uk/bn323-be-quiet-tfx-power-3-300w-tfx-80p-gold-psu)

**P7. SFX-L (small, a little longer, very strong)**
- SilverStone Extreme 1200R: 130 x 125 x 63.5 mm, 1200 W, 35.8 dBA at full load, no coil whine heard — [KitGuru](https://www.kitguru.net/components/power-supplies/zardon/silverstone-extreme-1200r-platinum-psu-review/all/1/)
- The extra depth means several cases made for plain SFX do not have room — [AnandTech](https://anandtech.com/show/16844/4)
- ASUS ROG Loki 1000 W and 1200 W: 125 x 125 x 63.5 mm — [ASUS](https://rog.asus.com/ch-en/power-supply-units/rog-loki/rog-loki-1200t-sfx-l-gaming-model/spec/)

**P8. Giant supply, 2200 to 3200 W**
- Seasonic Prime PX-2200: 210 x 150 x 86 mm, about 460 to 500 GBP; the length rules out smaller cases — [KitGuru](https://www.kitguru.net/components/power-supplies/zardon/seasonic-prime-px-2200-atx-3-1-psu-review/)
- SilverStone HELA 2500Rz: 200 x 150 x 86 mm, 4.16 kg — [TechPowerUp](https://techpowerup.com/336142/silverstone-announces-hela-2500rz-2500-w-atx-3-1-and-pcie-5-fully-modular-atx-power-supply). It needs a 200 to 240 V outlet for full power — [TweakTown](https://www.tweaktown.com/news/104878/silverstones-new-power-supply-can-up-to-three-geforce-rtx-5090s-or-four-5080s/index.html). A forum comment quoting the spec sheet gives about 1650 W on a 120 V outlet — [Tom's Hardware forum](https://forums.tomshardware.com/threads/this-psu-has-enough-juice-to-power-four-rtx-4090s-—-the-hela-2500r-comes-with-four-12v-2x6-connectors-and-requires-a-special-wall-plug.3846634); one catalogue says 240 V only — [E-Catalog](https://e-catalog.com/SILVERSTONE-HA2500R-PM.htm)
- SilverStone HELA 3000Rz (August 2026): 3000 W, 200 mm deep, four 12V-2x6 plugs, 140 mm fan running from about 400 rpm to nearly 3000 rpm. A UK 13 A lead limits it to 2600 W — [KitGuru](https://kitguru.net/components/power-supplies/joao-silva/silverstone-details-massive-hela-3000rz-power-supply/), [Vortez](https://www.vortez.net/news_story/silverstone_introduces_hela_3000rz_3000w_atx_3_1_platinum_psu.html). Reported US price $819.99 — [GamerTech](https://gamertech.ca/blogs/pc-tech-news/silverstone-hela-3000rz-3000w-power-supply)
- A 3200 W model also exists — [AVADirect](https://www.avadirect.com/HELA-3200Rz-80-PLUS-Platinum-3200W-Fully-Modular-ATX-Power-Supply/Product/20694636)

**P9. Supply with a screen that shows watts**
- ASUS ROG Thor 1600 W Titanium III: 200 x 150 x 86 mm, 769.99 GBP. The OLED screen is magnetic and moves to either side, so it can be read with the fan up or down — [ASUS UK](https://rog.asus.com/uk/power-supply-units/rog-thor/rog-thor-1600t3-gaming)

**P10. Supply that watches the graphics plug and beeps**
- MSI MPG Ai1600TS: measures the current in each pin of both 12V-2x6 plugs and warns with a buzzer and on screen — [MSI](https://www.msi.com/Power-Supply/MPG-Ai1600TS-PCIE5)
- Tom's Hardware saw the buzzer sound for 3 minutes after a fault — [Tom's Hardware](https://tomshardware.com/pc-components/gpus/testing-gpu-safeguard-on-the-msi-mpg-ai1600ts-psu-solution-aims-to-tame-melting-16-pin-connectors); MSI's blog says a continuous beep, and the card's power limit can drop to 75% automatically — [MSI blog](https://www.msi.com/blog/msi-gpu-safeguard-msi-afterburner-protect-your-gpu-by-reducing-power-during-abnormal-current)
- With only one plug in use, the alarm setting must match that plug — [MSI blog](https://www.msi.com/blog/msi-gpu-safeguard-msi-afterburner-protect-your-gpu-by-reducing-power-during-abnormal-current)

**P11. Graphics cable with a heat cut-out**
- ASRock Taichi and Phantom Gaming supplies have an extra two-pin sensor plug beside each 12V-2x6 plug; it cuts power when the cable gets too hot — [PC Gamer](https://www.pcgamer.com/hardware/power-supplies/fear-not-rtx-50-series-owners-because-asrocks-new-psus-have-extra-thermal-sensors-to-shut-off-overheating-gpu-power-cables)
- Corsair ThermalProtect cable: a bimetal switch that opens at 65 C (plus or minus 5) and makes the card shut down. In Corsair's test the plug itself had passed 115 C by then — [Corsair](https://www.corsair.com/eu/el/explorer/diy-builder/power-supply-units/corsair-thermalprotect-technical-overview/)
- A sensor at only one end can miss a hot plug at the supply end, where airflow is poor — [HWCooling](https://www.hwcooling.net/en/wp-json/wp/v2/posts/279470)

**P12. Supply with plugs on its side**
- Corsair RMx SHIFT: 1200/1000 W are 180 mm long, 850/750 W are 160 mm. The case must be at least 210 mm wide and the supply reachable from the side. A 215 mm wide case leaves about 5 mm spare — [Corsair](https://www.corsair.com/us/en/explorer/diy-builder/power-supply-units/will-a-corsair-rmx-shift-psu-fit-in-my-case/)

**P13. 12-volt-only supply and board (ATX12VO)**
- One 10-pin plug replaces the 24-pin. The supply gives only 12 V and 12 V standby — [Gamers Nexus](https://gamersnexus.net/guides/3568-intel-atx-12vo-spec-explained-what-manufacturers-think)
- The board makes 5 V itself, so drives take their power from 4-pin sockets on the board. An extra 6-pin plug may be needed — [PCWorld](https://www.pcworld.com/article/3576039/intels-power-play-hands-on-with-atx12vo-motherboards-and-power-supply.html)
- Example board: ASRock Z490 Phantom Gaming 4SR — [AnandTech](https://www.anandtech.com/show/15763). MSI later showed a matching AM5 board and supply — [HotHardware](https://hothardware.com/news/msi-atx12vo-mobo-psu)

**P14. Plug-in DC board (Pico)**
- Mini-Box picoPSU-160-XT: 160 W (200 W peak), 12 V in, no fan, plugs straight into the 24-pin socket — [Mini-Box](https://www.mini-box.com/picoPSU-160-XT)
- 5 V and 3.3 V at 8 A each; efficiency over 96% — [install guide](https://visiiri.tt.utu.fi/lab/i/c3e1decc2cf22fab6f21858e6a2d386d6f523ab2.pdf)
- Sellers disagree on size; one says 53 x 13 x 36 mm — [Mini-ITX.com](https://Mini-itx.com/~picoPSU-160-XT)

**P15. Two supplies in one PC (sync adapter)**
- Add2PSU-type boards make a second supply start and stop with the first — [TechYorker](https://techyorker.com/add2psu-how-to-combine-multiple-power-supplies-in-a-single-computer/)
- (Several shop and forum pages were found for this item, so the exact page for the next two points is uncertain.)
- Buyers report a second supply that starts but does not switch off properly — [Newegg reviews](https://www.newegg.com/p/3A5-003G-00027)
- Advice from users: a riser must take power from the same supply as the graphics card on it — [TechPowerUp forum](https://www.techpowerup.com/forums/threads/dedicated-psu-for-gpu.328818)

**P16. One supply for two PCs**
- Phanteks Revolt X: 1000 W ($229.99) and 1200 W ($249.99), 170 x 150 x 86 mm, separate board and processor plugs for system 1 and 2, covers for unused system 2 plugs, fan stays off under 40% load — [Tom's Hardware](https://www.tomshardware.com/news/phanteks-revoltx-psu-specs-price,37714.html), [Phanteks](https://phanteks.com/Revolt-X.html). From about 2019; now mostly out of stock — [Newegg](https://www.newegg.com/phanteks-revolt-x-ph-p1000ps-us-1000w/p/N82E16817987004)

**P17. UPS (battery backup)**
- APC BR1500MS2: 1500 VA / 900 W, sine wave output, 10 outlets, screen — [Best Buy](https://www.bestbuy.com/site/questions/apc-back-ups-pro-1500va-900w-tower-10-outlets-lcd-display-usb-a-usb-c-ports-black/6165881), [B&H](https://www.bhphotovideo.com/c/product/1596645-REG/apc_br1500ms2_back_ups_pro_uninterruptible.html/overview)
- Battery life 3 to 5 years; the battery is a replaceable cartridge (APCRBC163) — [Schneider datasheet](https://iportal2.schneider-electric.com/Contents/docs/BR1500MS2_DATASHEET.PDF)

**P18. Surge protector**
- Tripp Lite Protect It!: up to 3,345 joules — [DigiKey](https://www.digikey.co.uk/en/product-highlight/t/tripp-lite/protect-it-surge-protectors)
- When the green "Protected" light goes out, or the outlets are cut off for good, it must be replaced — [Eaton Tripp Lite](https://tripplite.eaton.com/products/power-surge-protectors-explained/)
- Its protection parts wear with every surge — [TechRadar](https://www.techradar.com/best/best-surge-protector)

**P19. Wall power meter (shop tool)**
- Kill A Watt P4400: 115 V, 15 A, 1,875 VA; power accuracy 0.5% typical, 2% worst — [ITechGuides quoting the maker's table](https://www.itechguides.com/kill-a-watt-power-meter-accuracy-how-reliable-are-the-p4400-and-p4460/); about $34 — [Walmart](https://www.walmart.com/ip/27537242)

**P20. Power supply tester with a screen (shop tool)**
- Thermaltake Dr. Power III: tests 24-pin, processor, PCIe, SATA, Molex and 12V-2x6 plugs. White backlight means pass; red backlight and a beep mean fault. Alarms for low, high or no voltage and for the "power good" signal — [Thermaltake USA](https://thermaltakeusa.com/products/dr-power-iii-ac-069-oo1nan-a1), [Newegg](https://www.newegg.com/p/N82E16817153493)
- Good range on the 12 V line: 11.4 to 12.6 V — [Newegg](https://www.newegg.com/p/N82E16817153493)
- Price $44.99; the Pro version was $49.99 in July 2026, and a commenter notes it puts no load on the supply — [TechPowerUp](https://www.techpowerup.com/350491/thermaltake-intros-dr-power-iii-pro-tester-for-atx-3-1-psus)

**P21. In-line meter for the graphics plug**
- Thermal Grizzly WireView Pro: sits between cable and card, OLED screen, warning buzzer, about $76 — [TechPowerUp](https://techpowerup.com/327061/thermal-grizzly-unveils-the-new-wireview-pro-gpu)
- Alarm settings on that model: 15 to 100 A in 5 A steps, 60 to 105 C in 5 C steps — [Thermal Grizzly guide](https://www.thermal-grizzly.com/media/e8/cb/6c/1721642949/WireViewPRO_Guide_10xMultilanguage.pdf)
- WireView Pro II measures each pin and can shut the PC down through a splitter cable — [datasheet](https://www.thermal-grizzly.com/media/87/a7/c2/1783063400/TG_Datasheet_WV-P2-W_EN_TGU20260511.pdf), [PC Gamer](https://www.pcgamer.com/hardware/graphics-cards/thermal-grizzlys-wireview-pro-ii-keeps-an-eye-on-your-12v-2x6-gpu-power-connector-and-can-turn-your-pc-off-entirely-if-things-get-melty). A version with a small Noctua fan costs 189.90 EUR — [Noctua](https://www.noctua.at/en/news/thermal-grizzly-and-noctua-introduce-wireview-pro-ii-noctua-edition). It comes in "reversed" and "wired" forms, so the right one must be bought — [Noctua](https://www.noctua.at/en/products/thermal-grizzly-wireview-pro-ii-noctua-edition-reversed)

**P22. Angled graphics plug adapter**
- CableMod 90 and 180 degree adapters (V1.0 and V1.1), sold February to December 2023, all recalled: about 25,300 units, 272 reports of loosening and overheating, at least $74,500 damage — [US CPSC](https://www.cpsc.gov/Recalls/2024/GPU-Angled-Adapters-Recalled-Due-to-Fire-and-Burn-Hazards-Manufactured-by-CableMod)
- Causes listed: loose contact, tight tolerances, possible bad board design or batch. Owners were told to stop using and destroy them. The maker's angled cables are not affected — [Gamers Nexus](https://gamersnexus.net/news-gpus/pc-part-failure-list-update-cablemod-12vhpwr-angled-adapter-failures-recall)

**P23. Hidden-plug graphics power (BTF)**
- ASUS GC-HPWR: a second gold edge on the card takes up to 600 W from a slot on the board; the cables plug in behind the board — [ASUS FAQ](https://www.asus.com/us/support/FAQ/1056347/)
- On version 2.5 cards the edge adapter comes off, so the card also works in a normal board. Use only one of the two 16-pin plugs, never both (one 800 W card is the exception). The plastic cover is also the removal tool — [ASUS FAQ](https://www.asus.com/us/support/FAQ/1056347/)

### Inferences
- Strongest candidates for hands-on play: P3 (swap one module while the PC keeps running), P12 (case width check), P13 (no 24-pin; drives powered from the board), P14 (a tiny card in the 24-pin socket), P17 (battery with an age), P20 (red or white screen makes fault finding visible), P22 (find and throw away a recalled part).
- P8 allows a clear rule: the outlet, not the supply, sets the limit.
- P9, P10, P19 and P21 all give the player numbers. One or two of them are enough; four would feel the same.
- Matching faults to symptoms: a failed P3 module gives a beep and one dark light, but the PC still works.

### Gaps
- No noise figures for server modules, and no source for the colour of their fault light.
- No independent review found of the current ROG Thor or of the HDPLEX 500 W.
- No default alarm limits found for the WireView Pro II.
- Rack power strips and PC voltage regulators were not researched.

## Which unusual cooling exists?

### Takeaway
Cooling offers the widest choice of odd machines (no-pump boiling coolers, below-room-temperature coolers, chips that blow air with no fan) and of cheap small materials (metal, graphite and melting pads). The materials each come with one clear rule that a player can break.

### Cited Findings

**C1. Case that is the cooler**
- Streacom DB4: 260 x 260 x 270 mm, no fans; heat pipes carry heat to the side walls. Claimed 65 W for each side; an extra kit raises the processor limit to 105 W — [Streacom](https://streacom.com/products/db4-fanless-chassis/), [KitGuru](https://www.kitguru.net/components/cases/dominic-moass/streacom-db4-fanless-case-review/all/1/). KitGuru's 65 W processor overheated and slowed down, so the claim did not hold in that test — [KitGuru](https://www.kitguru.net/components/cases/dominic-moass/streacom-db4-fanless-case-review/6)
- Streacom SG10: 600 W in total (250 W processor, 350 W graphics) using two loop heat pipes, about $999. Clip-on 120 mm fans add 15 to 20% — [AnandTech](https://www.anandtech.com/show/18887), [Notebookcheck](https://www.notebookcheck.net/Streacom-shows-fanless-PC-case-that-dissipates-600-W-of-heat-from-an-i9-13900K-RTX-4080-system.722709.0.html)
- The game already has one fanless case (Sugarlump Still), so the new idea is a large one the player connects by hand.

**C2. Thermosiphon air cooler (boiling liquid, no pump)**
- IceGiant ProSiphon Elite: 165.1 mm high — [Tom's Hardware](https://www.tomshardware.com/reviews/ice-giant-prosiphon-elite-review); 2 kg — [TechSpot](https://www.techspot.com/news/88865-fan-big-cpu-air-coolers-one-weighs-44.html); $170 — [HEXUS](https://HEXUS.net/qaeqcd?print=1)

**C3. Pumpless liquid cooler (thermosiphon with a radiator)**
- Noctua and Calyos prototype — [Tom's Hardware](https://www.tomshardware.com/pc-components/cooling/noctua-shows-off-pumpless-aio-liquid-cooler-prototype-that-uses-evaporative-cooling); planned for the third quarter of 2027, so not on sale — [Tom's Hardware](https://www.tomshardware.com/pc-components/heatsinks/noctua-shows-off-improved-thermosiphon-prototype-passively-circulated-liquid-cooler-gets-q3-2027-projected-launch-date)

**C4. Below-room-temperature liquid cooler (thermoelectric)**
- Cooler Master ML360 Sub-Zero: $350, 200 W used by the cooler itself. Only for Intel 10th and 11th generation; needs special software. Sensors work out the dew point so that water does not form — [KitGuru](https://www.kitguru.net/components/cooling/luke-hill/cooler-master-ml360-sub-zero-core-i9-at-0c-200w-cooler/)
- Test: 36 C against 65 C for a normal 360 cooler, but the PC drew about 409 W instead of 201 W — [LanOC](https://lanoc.org/review/cooling/cooler-master-masterliquid-ml360-sub-zero?showall=1)
- For custom loops: EK Delta TEC, up to 200 W, now end of life — [EK](https://www.ekwb.com/shop/ek-quantumx-delta-tec); second version for LGA 1700, 445.29 EUR — [eTeknix](https://eteknix.com/ekwb-unveil-delta²-tec-for-intel-lga-1700-cpus)

**C5. Water chiller beside the desk (compressor)**
- Hailea HC-500A: 1/2 HP, 790 W of cooling, $599.95 at a PC water-cooling shop — [Performance-PCs](https://www.performance-pcs.com/water-cooling/water-chillers.html?stock=2). It is an aquarium and plant-growing machine, 1200 to 3000 litres an hour — [Hydroexperts](https://hydroexperts.com.au/Hailea-Water-Chiller-HC-500A), using R134a refrigerant

**C6. Liquid cooler with a big screen and a thick radiator**
- HYTE THICC Q60: radiator 120 x 288 x 52 mm, 32 mm thick fans, 5-inch 720 x 1280 screen on the pump, $299 at launch — [HYTE](https://hyte.com/store/q60), [Tom's Hardware](https://www.tomshardware.com/pc-components/liquid-cooling/hyte-thicc-q60-240mm-aio-review)
- Radiator and fans together measured 84 mm against 52 to 60 mm for normal coolers, so it does not fit many cases — [TechPowerUp](https://techpowerup.com/review/hyte-thicc-q60-240-mm-aio-cpu-liquid-cooler), [Windows Central](https://www.windowscentral.com/hardware/cpu-gpu-components/hyte-thicc-q60-review)

**C7. Liquid cooler with a small fan for the board**
- Arctic Liquid Freezer III Pro 360: radiator 398 x 120 x 38 mm — [Club386](https://www.club386.com/arctic-liquid-freezer-iii-pro-360-argb-review/); a small fan on the pump cools the board's power parts, and a contact frame is in the box — [Overclockers UK](https://www.overclockers.co.uk/arctic-liquid-freezer-iii-pro-high-performance-all-in-one-cpu-cooler-360mm/COO-ARC-04932.html); $124.99 — [HWBusters](https://hwbusters.com/cooling/arctic-liquid-freezer-iii-pro-360-aio-review/)

**C8. Air cooler with a temperature display**
- Thermalright Phantom Spirit 120 Digital: 125 x 135 x 160 mm, about $49 — [TechPowerUp](https://www.techpowerup.com/340586/thermalright-launches-phantom-spirit-120-digital-cpu-cooler-series). A version with a 3.95-inch picture screen was listed at $99.90 — [Newegg](https://www.newegg.com/p/2S7-08DZ-00BD8)

**C9. Very low cooler (37 mm)**
- Noctua NH-L9i: 37 mm high with fan, 23 mm without, 23.6 dB(A). The maker says it is not for hot processors — [Noctua](https://www.noctua.at/en/products/nh-l9i/specifications)
- The game's lowest retail cooler is 47 mm, so there is a real gap.

**C10. Server 1U cooler**
- Dynatron L25 (1U cooler; the excerpt does not say if it is air or liquid, and the "L" suggests liquid): 40 x 40 x 28 mm fans, up to 12,000 rpm, 25.9 dBA at low speed and 54 dBA at full speed — [Mini-ITX.com](https://www.mini-itx.com/~L25-1)
- Inter-Tech 1U air cooler: 28 mm high, 55.8 dBA — [Galaxus](https://www.galaxus.de/en/s1/product/intertech-sokel-2011-1u-558dba-4-pin-28-mm-cpu-coolers-21357048)

**C11. Solid-state cooler (vibrating chip, no fan)**
- Frore AirJet Mini: 2.8 mm thick, uses 1 W, removes 5.25 W — [PC Gamer](https://www.pcgamer.com/zotacs-new-mini-pc-will-hopefully-usher-in-a-new-era-of-device-cooling)
- First PC with it: Zotac PI430AJ, 0.21 litres, two chips on a 7 W processor, $499 — [The Register](https://www.theregister.com/2023/10/20/mini_pc_boasts_slimline_solidstate/). Later units reach 25 W — [Tom's Hardware](https://www.tomshardware.com/pc-components/cooling/frore-intros-trio-of-airjet-pak-coolers-targeting-edge-ai-systems-up-to-25w)

**C12. Oil-filled PC**
- Puget Systems sold aquarium kits; the warranty is lost, oil almost cannot be cleaned off, and the tank must not be filled to the top because oil expands when warm — [Puget Systems](https://www.pugetsystems.com/submerged). Rubber cable insulation should be avoided — [Puget kit manual](https://www.pugetsystems.com/files/4903/parts/Aquarium-Computer-Kits/Puget-Systems-Aquarium-Mini-ITX-V1-DIY-Kit-9629/Aquarium_MiniITX_V1.pdf)
- Oil goes cloudy with time; sales stopped after a patent claim — [How-To Geek](https://www.howtogeek.com/769887/why-oil-cooled-pcs-arent-popular-anymore/). The "return" post of 1 April 2024 was a joke — [Puget Systems](https://www.pugetsystems.com/blog/2024/04/01/new-mineral-oil-pc/). The kits themselves are older than 2015.

**C13. Giant outside radiator**
- Watercool MO-RA IV 600: 700 x 662 x 75 mm, 15.9 kg, nine 200 mm fans, 549.95 EUR (about $600) — [Tom's Hardware](https://www.tomshardware.com/pc-components/liquid-cooling/new-massive-liquid-cooling-radiator-weighs-over-35lbs-holds-nine-200mm-fans). A UK shop says up to 18 fans, nine on each side — [Watercooling UK](https://www.watercoolinguk.co.uk/product/watercool-mo-ra-iv-600-black/)

**C14. Outside cooling box with its own pumps**
- Alphacool Eiswand 360: copper 360 radiator, six fans, two pumps (if one fails, cooling barely drops), 3 m of tube, two quick connectors — [Vortez](https://www.vortez.net/news_story/alphacool_eiswand_360_all_in_one_cooling_solution_now_available.html); 439.98 EUR — [Alphacool](https://shop.alphacool.com/en/shop/water-cooling-sets/external-sets/koe-alphacool-eiswand-360-cpu-black)

**C15. Distribution plate (tank, pump and channels in one clear panel)**
- EK-Mana G2 for the Lian Li O11D EVO: D5 pump, 1500 litres an hour, up to 30 W — [EK](https://www.ekwb.com/shop/ek-mana-g2-pc-o11d-evo-d5-distribution-plate)
- Each plate fits only its own case, for example "O11D Mini only" — [Computer Lounge](https://computerlounge.co.nz/products/ekwb-ek-quantum-reflection-pc-o11d-mini-d5-pwm-d-rgb-plexi). The pump must never run dry or its bearing is damaged — [PB Tech](https://www.pbtech.co.nz/product/WTREKW826140/EKWB-EK-Quantum-Reflection-PC-O11D-D5-PWM-D-RGB)

**C16. Quick connectors**
- Koolance QD3: closes by itself when pulled apart; different series do not fit each other — [Koolance](https://koolance.com/help-quick-disconnect-shutoff-couplings). About 0.2 ml is lost each time — [Newegg](https://www.newegg.com/p/3C6-01ZU-00054); $14.99 for one half — [Performance-PCs](https://www.performance-pcs.com/koolance-qd3-female-quick-disconnect-no-spill-coupling-male-threaded-1-4-npt-qd3-fsn14.html)
- EK's version must not be opened while the loop runs and cannot be used to drain it — [Tom's Hardware](https://www.tomshardware.com/news/ekwb-watercooling-cpc-quick-disconnect-coupling,34290.html)

**C17. Flow, temperature and water-quality meter**
- Aqua Computer high flow NEXT: 51 x 43 x 34 mm, OLED screen, buzzer, measures coolant from 2 to 200 microsiemens — [Aqua Computer](https://shop.aquacomputer.de/Monitoring-and-Controlling/Sensors/Flow-sensor-high-flow-NEXT-G1-4::3953.html); 84.88 EUR — [Aquatuning](https://www.aquatuning.com/en/watercooling/monitoring/flow-sensor/sen-aquacomputer-flow-sensor-high-flow-next-g1/4)

**C18. Leak guard (vacuum)**
- Aqua Computer LEAKSHIELD: keeps the loop below air pressure, so a small leak sucks air in and no water comes out. Maximum 450 mbar vacuum. A fully torn hose still leaks — [Aqua Computer](https://shop.aquacomputer.de/Wasserkuehlung/Lecktester-Leckschutz/LEAKSHIELD-Leckageschutzsystem-Standalone::4063.html); $179.10 — [Newegg](https://www.newegg.com/aquacomputer-4260473314059/p/37B-0007-00498)

**C19. Air leak tester (shop tool)**
- EK-Leak Tester: hand pump and 0 to 1 bar gauge, green zone 0.5 to 0.75 bar — [Tom's Hardware](https://www.tomshardware.com/news/ek-leak-tester-water-cooler,40077.html); 34.90 EUR — [HEXUS](https://hexus.net/qaecjb)
- Test lasts about 15 minutes. It shows that there is a leak, not where; soapy water on the fittings then shows bubbles — [TechPowerUp forum](https://techpowerup.com/forums/goto/post?id=4721345)

**C20. Black rubber tube (EPDM)**
- EK ZMT 10/16 mm: no plasticizer — [EK](https://www.ekwb.com/?p=1652). EK says plasticizer from ordinary soft tube is the usual cause of loop failure: it blocks the fine fins of the block or builds up on the pump shaft. Cure: strip and clean everything and fit new tube — [EK](https://www.ekwb.com/?p=2617)

**C21. Liquid metal**
- Thermal Grizzly Conductonaut Extreme: shops give 73 W/mK — [Digitec](https://www.digitec.ch/en/s1/product/thermal-grizzly-conductonaut-extreme-73-wm-k-1-g-thermal-grease-35857346); another says 79 — [LDLC](https://www.ldlc.com/en/product/PB00603055.html). Never on aluminium — [Newegg](https://www.newegg.com/p/2MB-0048-000J7). It conducts electricity; nickel-plated copper lasts best — [Thermal Grizzly](https://www.thermal-grizzly.com/en/Conductonaut-Extreme/S-TG-CE)

**C22. Melting pad (phase change)**
- Honeywell PTM7950: 8.5 W/mK — [Honeywell](https://advancedmaterials.honeywell.com/cn/en/products/semiconductor-materials/thermal-management/phase-change-materials/ptm7950). It softens and flows at around 45 C and costs $10 to $25 — [BGR](https://bgr.com/2170798/thermal-paste-vs-pad-pc-cooling-differences-explained). It needs that first heat-up to make good contact — [igor's LAB](https://www.igorslab.de/en/mythos-phase-change-and-burn-in-example-measurement-with-the-honeywell-ptm7950/1/)

**C23. Graphite sheet**
- Thermal Grizzly KryoSheet: 0.2 mm, conducts electricity — [Newegg](https://www.newegg.com/thermal-grizzly-tg-ks-25-25/p/2MB-001D-00034), $19.99 for 25 x 25 mm. Do not reuse: taking it off makes cracks too small to see. Nearby contacts must be insulated — [Thermal Grizzly](https://www.thermal-grizzly.com/en/KryoSheet/S-TG-KS)

**C24. Contact frame (replaces the processor clamp)**
- Thermalright LGA1700 frame: up to 12 C cooler, 6 C on average in one test; no gain if contact was already good — [Tom's Hardware](https://www.tomshardware.com/reviews/thermalright-lga1700-bcf-contact-frame). igor's LAB measured 10.19 C with another maker's frame, and 5.40 C with simple 1 mm washers — [Tom's Hardware](https://www.tomshardware.com/news/thermal-grizzlys-contact-frame-reduces-alder-lake-temps-by-10-degrees-celsius)
- LGA1700 frames do not fit the next socket — [Tom's Hardware](https://www.tomshardware.com/pc-components/cpus/lga-1700-contact-frames-are-incompatible-with-arrow-lake)

**C25. Offset mounting bars**
- Noctua NM-AMB12: move the cooler 7 mm toward the hot spot on AM5; 1 to 3 C cooler; $3.90 — [Noctua](https://www.noctua.at/en/news/noctua-releases-offset-mounting-for-improved-cooling-performance-on-amd-am5-processors-old)

**C26. Bare-chip water block (processor lid removed)**
- Thermal Grizzly Mycro Direct-Die: only for processors with the lid removed; surface suits liquid metal — [Thermal Grizzly](https://www.thermal-grizzly.com/en/Mycro-Direct-Die/S-TG-MY-DD). Maker's figure: 61.4 C for the Pro on a Ryzen 9 7900X at 5.4 GHz — [datasheet](https://thermal-grizzly.com/media/4e/f6/f8/1725953343/TG_Datasheet_amd_MDD_P_RGB_V1_EN_TGU20240902.pdf); $141.59 — [Vortez](https://www.vortez.net/news_story/thermal_grizzly_launches_amd_mycro_direct_die_pro_rgb_v1_waterblock.html)

**C27. SSD tower cooler with a fan**
- Thermalright HR-10 Pro: 23.7 x 90.3 x 43.8 mm, 95 g — [TechPowerUp](https://techpowerup.com/news-tags/2280?page=2); four heat pipes, 30 mm fan at 3,500 to 6,500 rpm — [Guru3D](https://www.guru3d.com/story/thermalright-introduces-highperformance-m2-ssd-heatsink-featuring-four-heatpipes-and-fan/); up to 32 C cooler than a plain heatsink, $22.99 — [Wccftech](https://wccftech.com/review/thermalright-hr-10-pro-keeping-gen-5-ssds-cool/). A taller version (51 mm) shows drive data on a display — [Tom's Hardware](https://www.tomshardware.com/pc-components/ssds/m-2-ssd-cooler-displays-your-ssds-performance-and-vitals-in-real-time-thermalright-hr-10-2280-pro-digital-features-an-argb-display-for-colorful-readouts)

**C28. Memory cooler**
- Corsair Vengeance Airflow: $25 fan unit over the memory. Server memory without it could pass 90 C under load; the cooler lowered the average a lot — [Tom's Hardware](https://www.tomshardware.com/pc-components/ram/usd25-active-memory-cooler-reduces-temperatures-of-naked-ram-by-up-to-41-percent-corsair-vengeance-airflow-cooler-prevents-768gb-ddr5-6400-of-server-ram-from-overheating)
- Cooler Master and G.Skill MasterDIMM: memory with a fan built in, up to 15 C cooler (maker's claim) — [Tom's Hardware](https://www.tomshardware.com/pc-components/ddr5/cooler-master-is-bringing-active-cooling-to-ddr5-ram-promising-up-to-15-degree-temperature-drops-masterdimm-combines-g-skill-memory-with-a-built-in-fan-kits-run-up-to-128gb)

### Inferences
- Cheap parts with one clear rule teach best: C21 (never on aluminium), C22 (warm it once before judging the temperature), C23 (use once), C24 (only the right socket), C25 (only the newer AMD-type socket).
- The game already stores the metal of each water block, so C21 on an aluminium block can be a real fault with little new data.
- C17, C18 and C19 fit the water loop the game already has. C19 is the simplest useful tool: pump it up, wait, read the needle.
- C4 needs a trade that shows on screen: a cold processor, but about 200 W more from the supply.
- C5, C13 and C14 stand on the desk or floor, so they need C16 at the back of the case.
- C3 is not on sale until 2027. C12 is best as a rare customer PC, not as shop stock.

### Gaps
- "Coolers with two chambers" was not researched, and no source was collected for it.
- No reliable source found for a phase-change (freon) processor cooler on sale in 2020 to 2026.
- Noise of C2, C5 and C11 not found.
- Hard tube in satin, metal or glass: the search returned nothing useful.
- Exact thickness of the melting pad and its results against paste: igor's LAB refused the page read.

## Which unusual fans and lights exist?

### Takeaway
The real change since 2020 is how fans connect: they clip together and use one cable or a radio link. Size and direction (reverse, slim, thick, giant) give the clearest new choices for the player.

### Cited Findings

**F1. Clip-together fans on a smart hub**
- Corsair iCUE LINK QX120: one fan $54.99; three fans and a hub $139.99 (normally $169.99) — [Corsair](https://www.corsair.com/us/en/p/case-fans/co-9051005-ww/icue-link-qx120-rgb-120mm-pwm-pc-fan-expansion-kit-white-co-9051005-ww), [Corsair kit](https://www.corsair.com/us/en/p/case-fans/co-9051006-ww/icue-link-qx120-rgb-120mm-pwm-pc-fans-starter-kit-with-icue-link-system-hub-white-co-9051006-ww)
- Limits differ by source: 14 devices for a hub — [Scan](https://www.scan.co.uk/shops/corsair/icue-link); seven — [Tom's Hardware](https://www.tomshardware.com/uk/news/corsair-icue-link-tested). The hub has two ports, so seven per port would explain both, but no source says so.

**F2. Wireless fans**
- Lian Li UNI FAN TL Wireless: 120 x 124 x 28 mm, 200 to 2600 rpm, 90.1 CFM, 33 dBA. A USB controller handles 10 groups, up to 40 fans. Power still comes from a fan plug or a SATA lead. Fans are a little wider and thicker than normal, so clearance must be checked — [Lian Li](https://lian-li.com/product/uni-fan-tl-wireless/)

**F3. Fan with a screen in the hub**
- TL120 LCD Wireless: 350 to 1900 rpm, 62 CFM, 27 dBA — [Lian Li](https://lian-li.com/product/uni-fan-tl-wireless/); the screen is 1.8 inch on the FLEX model — [JB Hi-Fi](https://www.jbhifi.com.au/products/lian-li-uni-fan-tl-1-8in-lcd-flex-2-4ghz-wireless-120mm-reverse-blade-argb-fan-black-12rtllcd1f1b)
- Each group also needs a USB plug on the board. Limit: 6 fans on a plain USB splitter, 9 on a powered one, 20 for one board — [Lian Li](https://lian-li.com/product/uni-fan-tl-wireless/)

**F4. Reverse-blade fan**
- Blows the other way, so the pretty side faces the room when used as an intake — [Corsair](https://www.corsair.com/us/lt/explorer/diy-builder/fans/are-reverse-blade-fans-as-good-as-normal-fans/)
- Slightly weaker and louder: TL120 reverse 83.4 CFM and 34 dBA against 90.1 CFM and 33 dBA — [Lian Li](https://lian-li.com/product/uni-fan-tl-wireless/)

**F5. Thick 30 mm fan**
- Phanteks T30-120: 120 x 120 x 30 mm, switch for 1200, 2000 or 3000 rpm; 39.1, 67.0 or 101 CFM; 11.1, 27.3 or 39.7 dBA — [TechPowerUp](https://techpowerup.com/review/phanteks-t30-120-fan/single-page.html); $29.99 — [Tom's Hardware](https://www.tomshardware.com/news/phanteks-t30-120-tested)

**F6. Slim 15 mm fan**
- Noctua NF-A12x15: 120 x 120 x 15 mm, 1850 rpm, 55.44 CFM, 23.9 dB(A) — [Noctua](https://www.noctua.at/en/products/nf-a12x15-pwm/specifications)

**F7. 200 mm fan**
- Noctua NF-A20: 200 x 200 x 30 mm, 350 to 800 rpm, 86.46 CFM, 18.1 dB(A), low pressure (1.08 mm H2O) — [Noctua](https://www.noctua.at/en/products/nf-a20-pwm/specifications)
- Screw holes: three sets, so the case must match — [Noctua](https://noctua.at/en/nf-a20-pwm)

**F8. Fan controller or powered hub**
- Aqua Computer OCTO: 8 channels, 25 W each, 100 W in total — [Aqua Computer](https://shop.aquacomputer.de/Monitoring-and-Controlling/QUADRO-and-OCTO/OCTO-fan-controller-for-PWM-fans::3832.html)
- Noctua NA-FH1: 54 W in total with its own SATA power, only 24 W from the board's fan plug; fuses cut in on overload — [Noctua manual](https://noctua.at/pub/media/blfa_files/manual/noctua_na_fh1_manual_spot_en.pdf)

**F9. Blower graphics card**
- Pushes hot air out of the back of the case, which suits several cards side by side, but gets noisy at speed and noisier with each card — [Puget Systems](https://www.pugetsystems.com/?p=41344)
- RTX PRO 6000 Max-Q: two slots, 300 W, up to four in a desktop tower (a seller's claim) — [ArsenalPC](https://arsenalpc.com/ai-workstation-vs-rackmount-rtx-5090-2026/)

**F10. Slot bracket fans under the graphics card**
- Generic brackets screw into a card slot and hold two 80, 90 or 120 mm fans — [VXB](https://vxb.com/products/dual-fan-mount-rack-for-graphics-card-cooling-diy), [Akasa at Alza](https://m.alza.cz/EN/akasa-pci-slot-bracket-for-mounting-onetwo-120mm-fans-d6435933.htm)

**F11. Lit cables**
- Lian Li Strimer Plus V2, 24-pin: 267 x 56.6 x 8 mm, 120 LEDs, 12 light guides, own controller — [Lian Li](https://lian-li.com/product/strimer-plus-v2/)
- Lit graphics cable, 12+4 pin, rated 600 W — [LanOC](https://lanoc.org/review/power-supplies/lian-li-strimer-plus-v2-12vhpwr?showall=1); Lian Li warns that it does not fit RTX 50 Founders cards — [Lian Li](https://lian-li.com/ko/product/strimer-plus-v2/)
- The game has one lit cable set. A single lit graphics cable would be the new item.

**F12. Soft neon strip (diffused light)**
- Phanteks NEON M5: 500 x 13 x 5.5 mm, 38 LEDs — [Phanteks](https://phanteks.com/?p=18737) (Newegg says 550 mm — [Newegg](https://www.newegg.com/p/N82E16811984033)); 5 V, up to 0.84 A or 4.2 W — [Phanteks](https://phanteks.com/product/neon-drgb-black/)
- The game's Milky strip may already be this idea.

**F13. Wide screen inside the case**
- Lian Li 8.8-inch Universal Screen: 1920 x 480, 60 Hz, 500 nits, $84.99, connects to a USB plug on the board or at the back — [TechPowerUp](https://www.techpowerup.com/341163/lian-li-launches-8-8-universal-screen-with-flexible-mounting-solution)
- The game already has three small screens; this one is wider.

### Inferences
- F4 is the best new fan for play. It breaks the visual rule the player has learned (open side in, frame side out), so the airflow test must be read, not the look.
- F6 against F5 is a pure clearance puzzle: 15 mm where nothing else fits, 30 mm where there is room.
- F1 gives a new fault: one bad link in the chain and everything after it stops. This is logic, not a sourced claim.
- F3 can use up the USB plugs of the board, which is a new limit to manage.

### Gaps
- No measured result found for a normal fan mounted backwards.
- No source found for what happens when a 5 V light is plugged into 12 V. It is widely known to kill the LEDs, but this is not cited here.
- No noise figure found for blower cards.
- 180 mm fans: only an old test turned up — [Gamers Nexus](https://gamersnexus.net/guides/3229-revisiting-best-200mm-fan-silverstone-ap-180mm).

## What goes wrong with each?

### Takeaway
The best-proven faults are: a graphics plug not pushed fully in, cables from another supply (kills drives), liquid coolers that clog or leak, liquid metal that eats aluminium or runs, and a UPS that is too weak or has an old battery.

### Cited Findings

**Melted graphics plug**
- Main reported cause: plug not pushed fully in while under load. Nvidia looked at about 50 cases and found this common — [Wikipedia summary](https://en.Wikipedia.com/wiki/16-pin_12VHPWR_connector)
- The newer 12V-2x6 plug has sense pins about 1.5 mm shorter, so a loose plug is not recognised — [Wikipedia summary](https://en.Wikipedia.com/wiki/16-pin_12VHPWR_connector)
- It still happens: melting at the supply end — [Tom's Hardware](https://www.tomshardware.com/news/12vhpwr-connector-melting-psu-side); a coloured-tip plug on an RTX 5090 — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/rtx-5090-yellow-tipped-connector-becomes-a-charred-mess-following-gpu-meltdown)
- A melted plug can hide: one reviewer found it two years later on a card that still worked — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/official-rtx-4090-power-cable-found-melted-by-reviewer-2-years-later-card-functioned-fine-despite-hidden-melted-connector)

**Cables from another supply**
- The plug fits but the pins differ, even between models of one brand — [NZXT](https://nzxt.com/blogs/news/psu-cable-compatibility?market=us), [ASUS](https://www.asus.com/us/support/faq/1056866/)
- One user kept the old SATA cables and lost four drives — [Tom's Hardware forum](https://forums.tomshardware.com/threads/shorted-4-drives-after-installing-new-psu-repair-recovery-advice-needed.3751627/latest). A 14 TB drive died in a similar mix-up — [Tom's Hardware](https://www.tomshardware.com/pc-components/power-supplies/enthusiast-fries-14tb-hdd-due-to-sata-power-slipup-bemoans-lack-of-sata-power-safety-and-modular-psu-cable-standardization)
- A replacement supply of the same model allegedly had other pins and killed 22 TB of drives — [Tom's Hardware](https://www.tomshardware.com/pc-components/power-supplies/evga-power-supply-allegedly-blows-up-22tb-of-customer-storage-revised-model-from-rma-had-a-different-pin-layout-and-killed-all-sata-powered-devices)

**Liquid cooler: pump, clog, leak, air**
- Signs: idle above 75 C and sudden shutdowns — [NZXT support](https://support.nzxt.com/hc/en-us/articles/43715888947611). Pump speed 0 or N/A means no power or a stuck pump. Normal pump speed but hot points to mounting pressure, dead fans or dust — [NZXT](https://nzxt.com/blogs/news/is-my-aio-cooler-failing)
- An opened Lian Li Galahad 360 had yellow liquid with crystals, and the radiator was blocked too — [igor's LAB](https://www.igorslab.de/en/das-aio-sterben-geht-munter-weiter-lian-li-galahad-360-1-version-mit-komplettverstopfung-kaufwarnung/)
- Arctic Liquid Freezer II sold from May 2021 to March 2022: badly made rubber gasket, leaving residue, weaker cooling and possible loss of liquid — [Arctic](https://arctic.de/en/blog/produktmitteilung-liquid-freezer-ii-serie). Arctic sent a free repair kit: copper plate, gasket, screws, paste and extra coolant — [TechPowerUp](https://techpowerup.com/review/quick-look-arctic-liqiuid-freezer-ii-service-kit), and a home repair kept the warranty — [Club386](https://www.club386.com/arctic-identifies-faulty-batch-of-liquid-freezer-ii-aio-coolers/)
- Corsair Nautilus II, December 2026: the mounting bracket presses too hard and can crack the pump. About 0.05% of units; sales stopped; free new brackets for all owners — [KitGuru](https://www.kitguru.net/components/cooling/joao-silva/corsair-pauses-nautilus-ii-aio-shipments-and-offers-free-replacement-mounting-brackets-to-all-owners/), [TechPowerUp](https://www.techpowerup.com/355540/corsair-stops-nautilus-ii-cooler-shipments-after-confirming-reports-of-leaks). The new bracket has springs — [Wccftech](https://wccftech.com/corsair-adds-retention-springs-to-its-updated-nautilus-ii-rs-mounting-brackets/). TechSpot gives 1 in 20,000, which does not match 0.05% — [TechSpot](https://www.techspot.com/community/topics/corsair-confirms-coolant-leaks-in-nautilus-ii-aio-coolers-halts-shipments-temporarily.299753/)
- Gurgling: the pump is the highest point and holds air. Put the top of the radiator above the pump — [NZXT](https://nzxt.com/blogs/news/aio-radiator-mounting-guide). Cure: pump at 100% for 30 to 60 minutes and tilt the case gently — [ASRock](https://asrock.com/SUPPORT/faq.asp?id=554), [Corsair](https://www.corsair.com/eu/sk/explorer/diy-builder/cpu-coolers/how-to-fix-rattling-or-bubbling-sounds-in-aio-cooler/)

**Liquid metal**
- PlayStation 5 cases: metal runs down when the console stands upright and leaves dry spots, causing shutdowns — [TweakTown](https://www.tweaktown.com/news/106035/playstation-5-liquid-metal-problems-can-kill-the-console-in-few-years-more-issues-for-gamers/index.html). It can short the board — [Notebookcheck](https://www.notebookcheck.net/Liquid-metal-in-Sony-s-PlayStation-5-Pro-might-cause-more-defects.1044675.0.html)
- One heatsink was eaten through its plating down to copper — [Club386](https://www.club386.com/?p=153252)

**UPS**
- Cheap models with a stepped wave can make a modern supply drop out when the battery takes over — [Tom's Hardware forum](https://forums.tomshardware.com/threads/ups-shuts-off-when-power-fluctuates-but-only-while-gaming.3720003)
- Too much load: long beep and shutdown while gaming, fine at the desktop — [iFixit answers](https://www.ifixit.com/Answers/View/698534/UPS+shuts+down+my+PC+with+continuous+beep+when+playing+games.)

**Coil whine**
- Harmless; it comes from a vibrating coil. Cap the frame rate — [Intel](https://www.intel.com/content/www/us/en/support/articles/000093133.html)
- How to tell: coil whine follows load and frame rate, fan noise follows temperature and fan speed. A rattle is a fan, a gurgle is a pump. An old game at 900 frames a second whines more than a new one at 90 — [NZXT](https://nzxt.com/blogs/news/gpu-coil-whine-explained)

**Below-room-temperature cooling**
- Water can form around the socket. Makers use a barrier, humidity sensors and a software limit; an "unregulated" mode ignores them — [Tom's Hardware](https://www.tomshardware.com/reviews/cooler-master-ml360-sub-zero-review), [KitGuru](https://www.kitguru.net/components/cooling/luke-hill/cooler-master-ml360-sub-zero-core-i9-at-0c-200w-cooler/)

**Fan plugs**
- Too many fans on one board plug: check its limit; a hub with its own power avoids the problem — [Noctua manual](https://noctua.at/pub/media/blfa_files/manual/noctua_na_fh1_manual_spot_en.pdf)

### Inferences
- Five fault stories ready for the game, each with a symptom, a check and a cure:
  1. Black screen under load: pull the graphics plug, see brown plastic, change cable (and card if burnt).
  2. "New supply, now no drives": old cables were kept. Drives are dead; replace drives and cables.
  3. Hot at idle, pump speed normal, fans fine, paste fine: the cooler is clogged.
  4. PC dies only when gaming on the UPS: too much load, or an old battery.
  5. Customer hears a whine: nothing is broken; set a frame limit. A good trap, because the right answer is to sell nothing.
- The Arctic repair kit is a real example of fixing a sealed cooler, so a "cooler service kit" item is believable.
- The two recalls (angled adapter, pump bracket) support a "check the recall list" job.

### Gaps
- No source found for how often fans are fitted the wrong way.
- Age at which sealed coolers usually fail: no solid statistics found.
- A swollen UPS battery: no direct source collected.
- Limits often quoted for the graphics plug (30 insertions, no bend within 35 mm) were searched for and not confirmed.
