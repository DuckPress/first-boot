# Specialty and unusual motherboards, processors and memory (about 2020 to 2026)

**How to read this.** 46 entries, numbered B (boards) 1-22, P (processors) 1-12, M (memory) 1-12. P11, P12 and M12 point back to board entries, so 43 are separate kinds. Real names are evidence only; the game uses invented brands.
Source strength: **[read]** = I opened the page or manual and read it. **[search]** = taken from a search result's extract of that page, not opened. Treat [search] prices and measurements as good leads, not as checked facts. Where the search tool did not say which result a line came from, I matched it to the most likely link. Prices moved a lot in 2025-2026 because of the memory shortage; each price is the one the source gave at its date.
Lines marked *Game use* are my own ideas, not findings.

**What the game already covers** (from its part list and `src/parts.js`): a cache chip (Kestrel 7 Cache), one cooler-running chip (Volt 7 Cool), chips with and without their own graphics, workstation chips of 24, 32 and 64 cores with two workstation boards, one bare green stick (Swift 8 GB), tall lit sticks up to 56 mm, SO-DIMM sticks, and mini PC boards with soldered chips. `src/rules.js` already refuses memory of the wrong generation. I found no sign of registered/ECC memory, boards with rear connectors, server management, two-processor boards, or BIOS age as a fault (quick text search only, not a full code reading).

## Which unusual board layouts exist?

### Takeaway
22 distinct kinds were sold, and most change the job in a clear physical way: connectors behind the board, a different screw pattern, a different power plug, a processor or cooler that cannot come off, or a second computer (the BMC) on the board. The strongest for a repair game are back-connect boards, 12-volt-only boards, two-processor boards, boards with a BMC, laptop-chip boards, NAS boards and the ex-mining console-chip board.

### Cited Findings

**B1. Back-connect board (all connectors on the rear)**
- What: internal power, SATA, fan and USB headers sit on the back of the board. ASUS calls it BTF, MSI Project Zero, Gigabyte Project Stealth — [search, Corsair](https://www.corsair.com/explorer/diy-builder/cases/how-corsair-is-adapting-to-reverse-motherboards-with-the-2500dx-and-6500dx-cases/)
- Examples: ASUS TUF Gaming B760M-BTF WiFi D4, suggested price 187 EUR — [search, HWCooling](https://www.hwcooling.net/en/asus-tuf-b760m-btf-wifi-d4-all-connectors-out-of-sight-review/); ASUS TUF Gaming B850-BTF WiFi, ATX, 305 x 244 mm — [search, B&H](https://www.bhphotovideo.com/c/product/1896719-REG/asus_tuf_gaming_b850_btf_wifi.html); MSI B650M Project Zero, with 24-pin and processor power on the back — [search, Wccftech](https://wccftech.com/msi-unveils-b650m-project-zero-motherboard-with-all-the-connectors-hidden-on-the-back/)
- Installing: the case tray needs matching openings, and one builder found no standard case works without extra cutouts — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/motherboards/i-built-a-pc-with-msis-project-zero-motherboard-moving-all-the-ports-to-the-back-for-a-cleaner-quicker-build-with-better-airflow). MSI's page advises taking out standoffs that are not needed — [search, MSI](https://www.msi.com/Motherboard/B760M-PROJECT-ZERO/Overview)
- The other way round works: a standard ATX board fits a back-connect case and mostly covers the spare holes; smaller boards may leave holes showing — [search, darkFlash](https://www.darkflash.com/article/standard-motherboard-in-back-connect-pc-case)
- *Game use:* a job where the customer's new board will not go into the old case; the plugs are only reachable from the back panel.

**B2. Board that powers the graphics card through a second slot (ASUS GC-HPWR)**
- What: a power slot in line with the PCIe slot gives up to 600 W, so no cable goes to the card. The cable from the power supply plugs into the back of the board — [read, ASUS FAQ](https://www.asus.com/in/support/faq/1056347/)
- Three generations: BTF 1.0 boards have rear connectors only. A BTF 2.0 card has no 16-pin socket at all and works only in a board with the power slot. A BTF 2.5 card has a normal 16-pin socket plus a removable power tab, so it works in both kinds of board — [read, ASUS FAQ](https://www.asus.com/in/support/faq/1056347/)
- Examples: ROG Crosshair X870E Hero BTF board, ROG Astral RTX 5090 BTF card — [read, ASUS FAQ](https://www.asus.com/in/support/faq/1056347/)
- Faults: no picture or a wrong power light means checking that the removable tab is seated. For ordinary 2.5 cards use only one 16-pin connection, board or card. The bundled 8-pin adapter must go to the card, not to the board. The plastic slot cover is also the tool that removes the tab, so people should keep it — [read, ASUS FAQ](https://www.asus.com/in/support/faq/1056347/)

**B3. Desktop board with a flat CAMM2 memory module**
- What: no memory slots. One module lies flat and is pressed onto spring contacts by several screws, like a processor. Example: MSI Z790 Project Zero Plus (2024) — [read, heise](https://heise.de/-9731106); four screws, module right of the processor socket, described as a concept — [search, Wccftech](https://wccftech.com/msi-ddr5-camm2-memory-desktop-pcs-z790-project-zero-plus-motherboard/)
- Upgrade rule: one module carries the full 128-bit width, at most 128 GB in that design, and modules cannot be stacked. More memory means replacing the module. The low height leaves room for big air coolers — [read, heise](https://heise.de/-9731106)
- *Game use:* screws in the right order; dirt on the contacts or one loose screw gives "no memory".

**B4. Two-slot overclocking board**
- What: two memory slots rather than four for shorter, cleaner memory lines, plus overclocking controls on the board.
- Examples: ASRock X870E Taichi OCF, $499.99, with buttons for clock steps, a slow-mode switch, an LN2 (liquid nitrogen) switch and a profile button — [search, Newegg](https://www.newegg.com/asrock-x870e-taichi-ocf-atx-motherboard-amd-x870e-am5/p/N82E16813162238); ASUS ROG Crosshair X870E Apex, two slots, LN2 mode, listed at $730 — [search, ASUS](https://rog.asus.com/sg/articles/press-releases/asus-republic-of-gamers-unveils-crosshair-x870e-extreme-apex-motherboards), [search, TechSpot](https://www.techspot.com/news/113020-amd-x870-motherboard-roundup-53-motherboards-tested.html)
- *Game use:* a slow PC whose only fault is that somebody left the slow-mode switch on.

**B5. Board with a factory water block**
- Examples: ASUS ROG Maximus Z690 Extreme Glacial, $1,999.99 against $1,099.99 for the same board without the block — [search, Tom's Hardware](https://www.tomshardware.com/reviews/asus-rog-z690-extreme-review); Gigabyte Z390 Aorus Xtreme Waterforce $899.99 at launch — [search, PC Gamer](https://pcgamer.com/this-motherboard-with-its-own-waterblock-will-set-you-back-dollar900); Z590 Aorus Xtreme Waterforce, E-ATX — [search, Newegg](https://www.newegg.com/gigabyte-z590-aorus-xtreme-waterforce-extended-atx-intel-motherboard-intel-z590-lga-1200/p/N82E16813145310)
- Different: the Glacial's block was sold only with the board, not alone — [search, Tom's Hardware](https://www.tomshardware.com/reviews/asus-rog-z690-extreme-review). Separate "monoblocks" exist for normal boards: EK's special edition for the Z790 Extreme was 799.90 EUR — [search, TechPowerUp](https://www.techpowerup.com/311136/ek-intros-quantum-momentum-rog-maximus-z790-extreme-d-rgb-special-edition-monoblock)

**B6. E-ATX enthusiast board**
- "E-ATX" is not one size: guides give 305 x 330 mm, but makers also use narrower boards such as 305 x 280 mm — [search, GameMax guide](https://gamemaxpc.com/case-fitment/guides/e-atx-cases/). They can cover the cable holes in the case — [search, XPG](https://www.xpg.com/lb/knowledgehub/pc-chassis/105)
- With an E-ATX board Corsair says the cable cover beside the board in its Frame 4000D may have to come off; the MSI MEG Z890 Godlike clears it — [search, Corsair](https://www.corsair.com/ww/lt/explorer/diy-builder/cases/frame-4000d-motherboard-size-compatibility/)

**B7. SSI-EEB workstation board, eight memory channels**
- Examples: ASUS Pro WS W790E-SAGE SE, EEB 305 x 330 mm — [search, AVADirect](https://www.avadirect.com/Pro-WS-W790E-SAGE-SE-Intel-W790-Chipset-LGA-4677-EEB-Motherboard/Product/15785248), with its own network port for remote management — [search, ASUS Edge Up](https://edgeup.asus.com/2023/asus-pro-ws-w790-series-workstation-motherboards-and-intel-xeon-w-3400-cpus-make-a-potent-combination/); ASUS Pro WS WRX90E-SAGE SE, EEB, $1,299.99 at launch, eight memory slots — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/motherboards/walletripper-dollar1300-threadripper-7000-motherboard-costs-more-than-cheapest-12-core-pro-chip)
- Trap: AMD's non-PRO Threadripper 7000 works on TRX50 boards (four channels) but not on WRX90 boards. PRO chips work on TRX50 but only with four channels — [search, Puget Systems](https://www.pugetsystems.com/labs/articles/amd-trx50-vs-wrx90/), [search, AnandTech](https://www.anandtech.com/show/21124/amd-ryzen-threadripper-7980x-and-7970x-review)

**B8. Two-processor board**
- Examples: Supermicro X13DEI, E-ATX 307.4 x 331.5 mm, two LGA-4677 sockets, processors up to 350 W each, 16 memory slots — [search, Supermicro](https://www.supermicro.com/en/products/motherboard/X13DEI); ASRock Rack ROME2D16-2T, SSI-EEB 305 x 330 mm, two SP3 sockets, 16 slots, up to 4 TB — [read, ServeTheHome](https://www.servethehome.com/asrock-rack-rome2d16-2t-dual-amd-epyc-motherboard-review/)
- Different: on the ROME2D16 the sockets are offset for cooling, the memory slots then get in the way of large cards, and the extra slot power comes from a PCIe power plug at the bottom of the board. Fan headers have 6 pins but accept 4-pin fans. A two-digit code display helps finding faults. Big desktop coolers blow bottom to top, while servers want front to back — [read, ServeTheHome](https://www.servethehome.com/asrock-rack-rome2d16-2t-dual-amd-epyc-motherboard-review/)
- With one processor fitted, memory goes only in that processor's slots: one stick in slot A1, two in A1 and G1. The PCIe ports are also grouped per processor in the manual — [read, Supermicro H13DSG-O-CPU-D manual](https://www.supermicro.com/manuals/motherboard/H13/MNL-2615.pdf)

**B9. Single-processor server board in ATX size**
- Example: Supermicro H13SSL-N, ATX 304.8 x 256.5 mm, 12 memory slots, registered ECC only, 3 PCIe 5.0 x16 and 2 x8 slots, 8 SATA, separate management port, VGA — [search, Supermicro](https://www.supermicro.com/en/products/motherboard/H13SSL-N)
- Trap: EPYC 9005 chips need board revision 2.x; an older board of the same name takes only 9004 — [search, Supermicro](https://supermicro.com/en/products/motherboard/h13ssl-n), [search, Phoronix](https://phoronix.com/review/supermicro-h13ssln-epyc-turin)

**B10. Desktop-socket board with remote management (BMC/IPMI)**
- What: a second small computer on the board runs all the time, with its own network port, so the PC can be switched on, watched and repaired from another room.
- Example: ASRock Rack B650D4U, micro-ATX 244 x 244 mm, AM5, takes Ryzen 7000-9000 and EPYC 4004/4005 — [search, Newegg](https://www.newegg.com/p/13-140-100). Its AST2600 management chip gives a web page with remote screen at no extra cost — [search, ServeTheHome](https://www.servethehome.com/amd-ryzen-server-the-asrock-rack-1u4lw-b650-2l2t-review/3/). It takes ECC UDIMM but not registered memory — [search, ServeTheHome](https://www.servethehome.com/amd-ryzen-server-the-asrock-rack-1u4lw-b650-2l2t-review/4)
- Diagnosing: a green "heartbeat" light tells the state. Blinking = normal, fast blinking = starting, steady = not ready. The administrator password is unique and printed on a label on the board — [read, Supermicro manual](https://www.supermicro.com/manuals/motherboard/H13/MNL-2615.pdf). No heartbeat with the system on means a return for repair — [search, Supermicro FAQ](https://www.supermicro.com/support/faqs/faq.cfm?faq=21206)

**B11. 12-volt-only board (ATX12VO)**
- What: a 10-pin plug replaces the 24-pin one. The board makes 5 V and 3.3 V itself, and SATA drives take their power from the board. Examples: ASUS Prime Z490-S, ASRock Z490 Phantom Gaming 4SSR — [read, PCWorld](https://www.pcworld.com/article/3576039/intels-power-play-hands-on-with-atx12vo-motherboards-and-power-supply.html)
- Traps: a 12-volt-only power supply cannot run an ordinary board. A SATA plug straight from it carries only 12 V, so drives that need 5 V do not start. An adapter lets a normal supply run the board, but loses the saving. Efficiency at a 15 W load: about 78% against about 59% — [read, PCWorld](https://www.pcworld.com/article/3576039/intels-power-play-hands-on-with-atx12vo-motherboards-and-power-supply.html)
- The 10-pin supply also turned up in ready-made PCs, for example the Samsung DM500TFA — [search, MODDIY](https://www.moddiy.com/products/6807/ATX-24-Pin-to-10-Pin-ATX12VO-Power-Adapter-Cable-for-Samsung-DM500TFA.html)

**B12. Mini-STX board**
- Example: ASRock X600M-STX (sold in the DeskMini X600), 147 x 140 mm, AM5 up to 65 W, two DDR5 SO-DIMM slots, two M.2, two SATA; discontinued August 2025 — [search, ASRock](https://www.asrock.com/mb/AMD/X600M-STX%20R2.0/index.asp)
- Limits: cooler at most 47 mm high, 120 W / 19 V outside power brick, case 155 x 155 x 80 mm — [search, TechPowerUp](https://techpowerup.com/review/asrock-deskmini-x600-barebones-amd-ryzen-8600g-mini-pc/single-page.html), [search, ASCII.jp](https://ascii.jp/elem/000/004/204/4204383/4/). A 47 mm cooler can catch on the hooks of the cover — [search, ASCII.jp](https://ascii.jp/elem/000/004/204/4204383/4/). One owner reports that an 8700G under full load pulls slightly over 120 W — [search, TechPowerUp forum](https://techpowerup.com/forums/goto/post?id=5353887)

**B13. Thin Mini-ITX board**
- Example: ASUS Pro H610T D4-CSM, LGA1700, two DDR4 SO-DIMM slots, up to 64 GB, power from an outside 19 V brick through a round plug at the back, low cooler needed — [search, Tom's Hardware](https://www.tomshardware.com/news/asus-launches-thin-mini-itx-motherboard-for-alder-lake), [search, Tom's Hardware](https://www.tomshardware.com/news/asus-pro-h610t-itx-ddr4-sodimm)
- One builder needed a cooler of 30-38 mm — [search, SFF forum](https://smallformfactor.net/forum/threads/thin-itx-discussion-thread.10257/post-266066)

**B14. Mini-DTX board**
- Example: ASUS ROG Crosshair VIII Impact (2019, X570), 203 x 170 mm, $430. Two M.2 drives sit on a card that stands in its own slot (SO-DIMM.2) — [search, AnandTech](https://www.anandtech.com/show/14950/the-asus-rog-crosshair-viii-review/4)
- Fit: same width as ITX but two slot positions tall, so it goes into ITX cases that take a two-slot graphics card — [search, TechPowerUp](https://techpowerup.com/259650/asus-rolls-out-rog-crosshair-viii-impact-not-strictly-mini-itx)

**B15. Desktop board with a soldered laptop processor**
- Minisforum BD795i SE: Mini-ITX, Ryzen 9 7945HX (16 cores, 100 W limit), $399.92, two DDR5 SO-DIMM slots up to 96 GB, full PCIe 5.0 x16 slot, two M.2, no SATA. The factory heatsink covers processor and power parts and cannot be swapped. The 120 mm fan is not included and must be added. No Wi-Fi, no addressable-light headers — [read, Notebookcheck](https://www.notebookcheck.net/Minisforum-BD795i-SE-review-The-Mini-ITX-desktop-mainboard-with-an-AMD-Ryzen-9-CPU-as-a-DIY-solution-for-gaming-mini-PCs.990335.0.html)
- Minisforum BD795M: the micro-ATX sister, sold without a cooler, takes any LGA1700 cooler, $479 at launch — [search, TechPowerUp](https://techpowerup.com/330233/minisforum-launches-bd795m-motherboard-with-amd-ryzen-9-7945hx). BD790i X3D has the laptop cache chip 7945HX3D, $599 — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/motherboards/amds-mobile-x3d-chips-come-to-desktops-minisforums-usd599-modt-debuts-with-ryzen-9-7945hx3d)
- Erying B760M boards with a soldered i9-13900H: 45 W base, 115 W peak, expected $230-360 — [search, Tom's Hardware](https://www.tomshardware.com/news/intel-b760m-motherboard-debuts-with-mobile-raptor-lake-cpus-vapor-chamber-cooling). A forum post says a thick copper plate over the bare chip makes ordinary LGA1700 coolers fit — [search, TechPowerUp forum](https://www.techpowerup.com/forums/goto/post?id=5524281)
- *Game use:* customer forgot the fan, so it overheats; a dead processor means a new board.

**B16. Board with a soldered large-graphics chip and soldered memory (Strix Halo)**
- Framework Desktop board: Mini-ITX, ordinary ATX headers, PCIe x4 slot, Ryzen AI Max. The LPDDR5X is soldered because the 256 GB/s bandwidth needed it. Board alone from $799 at launch — [search, Framework](https://community.frame.work/t/introducing-the-framework-desktop/65008). Whole PC with Max+ 395 and 128 GB: $1,999 in 2025 — [search, TweakTown](https://www.tweaktown.com/news/103516/frameworks-tiny-new-modular-desktop-pc-16c-32t-amd-strix-halo-apu-128gb-ram-for-just-1999/index.html), from $3,449 by September 2026 — [search, Phoronix](https://www.phoronix.com/news/framework-desktop-gorgon-halo)
- Others: Sixunited STHT1, thin Mini-ITX 170 x 170 mm, 128 GB soldered — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/motherboards/amd-strix-halo-mini-itx-motherboard-flaunts-128gb-lpddr5x-add-a-cpu-cooler-boot-drive-and-power-supply-for-a-slim-gaming-or-ai-rig); Minisforum BD395i MAX, whose long slot probably runs at only x4 — [search, Liliputing](https://liliputing.com/minisforum-bd395i-max-is-a-mini-itx-motherboard-with-amd-ryzen-ai-max-395/)
- Repair: more memory, or one bad memory chip, means a new board.

**B17. NAS board with many SATA ports**
- CWWK board, Celeron J6412/J6413: 170 x 170 mm, $174-200, six SATA ports of which one is native and five come from a JMB585 chip, two DDR4 SO-DIMM slots, two M.2, three 2.5 Gb network ports, 24-pin + 4-pin power. A user measured a whole PC with three disks at about 38 W idle and 55 W peak — [read, CNX Software](https://www.cnx-software.com/2024/04/06/cwwk-nas-mini-itx-motherboard-features-six-sata-connectors-three-2-5gbps-ethernet-ports/)
- A newer kind has an N100 or N305 chip and a 10 Gb port — [search, NASCompares](https://nascompares.com/?p=75896)
- Faults: one owner saw disks only on the first SATA port until the seller's support solved it — [search, serverbuilds forum](https://forums.serverbuilds.net/t/cwwk-nas-100-sata-problem/14815). The extra controller cannot run all five ports at full speed together, and one owner reports growing instability — [search, TrueNAS forum](https://forums.truenas.com/t/a-sad-tale-of-aliexpress-itx-motherboards/15573)

**B18. Mining board**
- ASRock H510 Pro BTC+: 501 x 224 mm, no standard shape, six x16 slots of which only the first is really x16 and the others x1, one DDR4 slot, $279.99 — [search, Wccftech](https://wccftech.com/asrock-unveils-the-h510-pro-btc-cryptocurrency-mining-motherboard/). Several 24-pin power plugs: ASRock's page says two extra, Tom's Hardware counts three plus four Molex — [search, ASRock](https://www.asrock.com/mb/Intel/H510%20Pro%20BTC+/), [search, Tom's Hardware](https://www.tomshardware.com/news/asrock-crypto-mining-h510-motherboard)
- BIOSTAR TB360-BTC D+: 485 x 235 mm, eight x16 slots spaced for 2.5-slot cards without risers, SO-DIMM memory — [search, Newegg](https://www.newegg.com/biostar-tb360-btc-d-lga1151-sodimm-ddr4-atx-motherboards-intel-intel-b360-lga-1151/p/1JW-0007-000E1), [search, TechPowerUp](https://techpowerup.com/276121/biostar-annnounces-the-latest-tb360-btc-d-crypto-mining-motherboard)
- *Game use:* fits no case, so it lives on an open rack. A customer who wants a cheap gaming PC from one has bought a trap: the other slots are x1.

**B19. Ex-mining board with a console chip**
- ASRock/AMD BC-250: cut-down PlayStation 5 chip, six cores, 24 graphics units, 16 GB fast shared memory, about $120 used, Cyberpunk 2077 at 1080p averaging 42 frames a second — [search, Tom's Hardware](https://www.tomshardware.com/video-games/playstation/amds-rare-playstation-5-apu-based-bc-250-mining-board-resurfaces-for-usd120-and-can-actually-run-cyberpunk-2077)
- About 310-340 x 115 mm, one 8-pin PCIe plug as its only power, 220 W rated, 65-105 W idle, one DisplayPort (no HDMI), one M.2 slot, 1 Gb network — [read, BC-250 community documentation](https://elektricm.github.io/amd-bc250-docs/hardware/specifications)
- Faults: heatsink made for rack airflow, so it needs added fans; dried paste and worn memory pads on used ones; the IOMMU setting must be off or the screen stays black; no hardware video decoding; guide covers Linux only — [read, BC-250 documentation](https://elektricm.github.io/amd-bc250-docs/hardware/specifications)

**B20. ARM and RISC-V boards in PC sizes**
- ASRock Rack ALTRAD8UD-1L2T (Ampere Altra, up to 128 ARM cores): "deep" micro-ATX 244 x 267 mm, eight DDR4 slots, registered only. No 24-pin plug because there is no room; two 12 V plugs on the front edge instead. Slot 4 takes only short cards. Fans must blow front to back — [read, ServeTheHome](https://www.servethehome.com/asrock-rack-altrad8ud-1l2t-review-this-is-the-ampere-arm-motherboard-you-want/). With a 64-core chip about $1,450 — [search, Newegg](https://www.newegg.com/p/N82E16813140134)
- Milk-V Pioneer (64 RISC-V cores): micro-ATX 244 x 244 mm, four DDR4 slots, up to 128 GB, five SATA, $1,199 bare — [search, CNX Software](https://www.cnx-software.com/2023/06/30/64-core-risc-v-motherboard-and-workstation-enables-native-risc-v-development/?amp=1), [search, Liliputing](https://liliputing.com/milk-v-pioneer-is-a-64-core-risc-v-workstation-for-1199-and-up-crowdfunding/)
- Radxa ROCK 5 ITX: Mini-ITX 170 x 170 mm, phone-type RK3588 chip, 4-32 GB LPDDR5, four SATA, ordinary 24-pin plug, $99-239 at launch — [search, Radxa](https://dl.radxa.com/rock5/5itx/radxa_rock5_itx_product_brief.pdf), [search, Liliputing](https://liliputing.com/radxa-rock-5-itx-is-now-available-itx-motherboard-with-rk3588-processor-and-lpddr5-memory/)

**B21. Computer-on-a-module with a carrier board**
- Raspberry Pi Compute Module 5: 55 x 40 x 4.7 mm module with four M2.5 holes. It goes on a 160 x 90 mm IO board with one PCIe 2.0 x1 slot for an M.2 drive (NVMe only) and 5 V / 5 A USB-C power — [search, Waveshare](https://waveshare.com/compute-module-5-io-board.htm), [search, Raspberry Pi](https://www.raspberrypi.com/products/compute-module-5/)

**B22. Board with both DDR4 and DDR5 slots**
- ASRock H610M Combo has two DDR4 and four DDR5 slots, only one kind in use at a time. Up to 96 GB DDR5 or 64 GB DDR4 — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/motherboards/asrock-releases-new-intel-motherboard-with-support-for-both-ddr4-and-ddr5-memory-the-h610-combo-features-both-types-of-dimm-slots-but-you-cant-mix-generations). The Combo II has one DDR4 slot and two DDR5 slots, and DDR4 runs single channel — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/motherboards/asrock-launches-new-frankensteined-motherboard-with-one-ddr4-slot-and-two-ddr5-slots-intel-board-signals-the-ram-apocalypse-is-truly-nigh), [search, Club386](https://www.club386.com/?p=137610)

### Inferences
- Best new sizes for the game: Mini-STX (147 x 140), Mini-DTX (203 x 170), deep mATX (244 x 267), EEB (305 x 330), and the "no case fits" pair, mining (about 500 x 224) and console-chip (about 340 x 115).
- B1, B2 and B11 depend on another part (case, card, power supply), so each gives a matching puzzle as well as an item.
- In a two-processor board with one processor missing, the ports and memory of the empty socket should be dead. The manual's grouping of ports and memory per processor supports this, but I did not find the sentence saying so.

### Gaps
- Several maker and review pages refused automated reading (MSI, Framework, TechPowerUp, NASCompares), so their figures come from search extracts.
- Not found: official power figure for the Framework board, block weight or leak reports for B5, maximum height of thin Mini-ITX parts from a standard, retail sale of any CAMM2 desktop board.
- No reliable source on the ONDA mining boards with 12 slots.

## Which unusual processors exist?

### Takeaway
Ten separate kinds, plus two covered under boards, are different enough to be items or jobs. The best repair material is a bare chip that a normal cooler does not touch properly, a used server chip locked to its old maker's boards, an engineering sample that only some BIOS versions accept, and server chips that need a torque screwdriver.

### Cited Findings

**P1. Double-cache chip**
- AMD Ryzen 9 9950X3D2 (April 2026): 16 cores, extra cache on both halves, 208 MB total cache, 200 W rated and 270 W peak, $899. The older single-cache 9950X3D is 170 W and launched at $699 — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/cpus/amd-makes-the-flagship-ryzen-9-9950x3d2-official-first-dual-cache-x3d-cpu-arrives-in-april-with-208mb-cache-200w-tdp-promising-modest-performance-gains), [search, PC Gamer](https://pcgamer.com/hardware/processors/top-dollar-for-top-cache-amds-dual-3d-v-cache-ryzen-9-9950x3d2-will-sell-for-a-wallet-burning-usd899). Reviewers called it very poor value — [search, TechSpot](https://www.techspot.com/review/3114-amd-ryzen-9-9950x3d2/)

**P2. Bare (delidded) chip sold ready-made**
- Thermal Grizzly sells the 9800X3D, 9850X3D, 9950X3D, 9950X3D2 and Intel 285K without the metal lid. Up to 20 °C cooler by its own figure. The box holds the chip, the removed lid and a USB stick with a test picture. It takes over the warranty, because removing the lid ends the maker's own. It recommends liquid metal and its direct-die blocks or replacement lid — [read, Thermal Grizzly datasheet](https://www.thermal-grizzly.com/media/00/ae/d4/1787056836/Datasheet_TG-DEL-CPU_EN_TGU20260817.pdf)
- Price $599 without tax for the 9800X3D, two-year warranty — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/cpus/delidded-ryzen-7-9800x3ds-are-now-available-for-usd599-with-a-two-year-warranty)
- Risk: bare chips are easily damaged — [search, TechPowerUp forum](https://techpowerup.com/forums/posts/5460630)

**P3. Engineering sample**
- What: pre-production chips lent to makers; Intel keeps ownership, gives no warranty, and says they are not for sale. Marks: "Intel Confidential", or no name and speed on the lid — [read, Intel](https://www.intel.com/content/www/us/en/support/articles/000056190/processors.html)
- Trouble: early Alder Lake samples probably do not work in shop-bought boards for lack of BIOS support; late samples have a better chance — [search, HotHardware](https://hothardware.com/news/buyer-beware-early-intel-alder-lake-es-cpu-samples-ebay). A forum post says newer BIOS versions dropped the older samples — [search, TechPowerUp forum](https://www.techpowerup.com/forums/posts/4649524)
- *Game use:* bargain chip from an auction site; a BIOS update makes it stop working.

**P4. Low-power "T" chip**
- Intel Core i9-14900T: 35 W base, 106 W peak, almost as fast as a 14900K in short tests — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/cpus/intels-latest-lower-powered-cpus-give-ryzen-rivals-a-run-for-their-money). Average score about 19% below the ordinary 14900 — [search, PassMark](https://www.cpubenchmark.net/compare/5886vs5903/Intel-i9-14900-vs-Intel-i9-14900T)
- *Game use:* right answer for thin and silent PCs. Partly covered by Volt 7 Cool.

**P5. Server chip in an everyday socket**
- AMD EPYC 4004 in AM5: 4 to 16 cores, 65-170 W, $149-699, up to 192 GB with ECC — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/cpus/amd-unveils-epyc-4004-cpus-am5-gets-server-grade-processors), [search, heise](https://heise.de/-9725672). Models ending in PX have the extra cache: 4584PX, 16 cores, 120 W, $699 — [search, TweakTown](https://www.tweaktown.com/news/98423/amd-epyc-4004-cpus-on-am5-package-launched-up-to-16-zen-4-cores-3d-cache-for-699/index.html). EPYC 4005 is the Zen 5 follow-up, also 65-170 W — [search, AMD](https://www.amd.com/en/blogs/2025/efficiency-meets-value--amd-epyc--4005-series-processors-.html)

**P6. Big-socket server chip (SP5, LGA4677)**
- Fitting: the chip slides in a carrier into a rail frame, never dropped in by hand. A Torx T20 torque screwdriver set to 10.85-13.01 lbf-in (12.5-15.0 kgf·cm, about 1.2-1.5 N·m) closes the frame with one screw. The heatsink's six screws are tightened in a diagonal order — [read, Supermicro SP5 manual](https://www.supermicro.com/manuals/motherboard/H13/MNL-2615.pdf)
- The older SP3 socket has three frame screws, tightened in the order 1-2-3 — [search, Exxact](https://support.exxactcorp.com/hc/en-us/articles/20957304642711-How-to-Install-and-Remove-an-AMD-EPYC-Processor)
- Fault: memory slots that vanish point first at how the processor sits — [search, ASRock forum](https://forum.asrock.com/printer_friendly_posts.asp?TID=10811). One owner refitted the chip six times before the screws caught — [search, Level1Techs](https://forum.level1techs.com/t/desperate-help-needed-from-threadripper-owners/186110)

**P7. Used server chip locked to one maker**
- On first start in a protected Dell board, one-time fuses inside an EPYC tie it to Dell's firmware. After that it does not work in other makers' boards, and nothing in the article undoes it. HPE says it does not do this — [read, ServeTheHome](https://www.servethehome.com/amd-psb-vendor-locks-epyc-cpus-for-enhanced-security-at-a-cost/). Dell's own text says "permanently fuse" — [search, Dell](https://www.dell.com/support/kbdoc/en-us/000189498). Lenovo does it with Threadripper PRO and Ryzen PRO — [search, ServeTheHome](https://www.servethehome.com/lenovo-vendor-locking-ryzen-based-systems-with-amd-psb/)
- *Game use:* the chip is healthy but dead in this board. The clue is a sticker or note from the old owner.

**P8. 96-core workstation chip**
- AMD Threadripper PRO 9995WX: 96 cores, 350 W, $11,699 — [search, HotHardware](https://hothardware.com/news/amd-confirms-ryzen-threadripper-pro-9000wx-pricing). Older boards for this socket need a BIOS update first, for example Gigabyte's TRX50 boards — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/motherboards/gigabyte-drops-bios-update-for-trx50-motherboards-now-supports-ryzen-threadripper-9000-series-cpus)

**P9. Industrial chip in an old everyday socket**
- Intel Core 9 273PQE ("Bartlett Lake"): 12 fast cores and no small ones, 125 W, LGA1700, sold for embedded use — [search, Igor's Lab](https://www.igorslab.de/en/intel-bartlett-lake-on-a-z790-modder-enables-core-9-273pqe-via-a-bios-mod-up-to-post/). It fits shop-bought Z790 boards but is not officially supported. In 2026 a modder started it with a changed BIOS — [search, PC Gamer](https://www.pcgamer.com/hardware/motherboards/modder-uses-claude-ai-to-code-new-bios-that-gets-obscure-all-p-core-intel-bartlett-lake-cpus-running-on-a-z790-motherboard); later reports say some MSI boards start it unchanged — [search, TechPowerUp](https://www.techpowerup.com/355104/intel-bartlett-lake-s-cpus-reportedly-boot-natively-on-msi-z690-z790-motherboards)

**P10. Chip whose graphics are switched off ("F")**
- Intel chips ending in F need a graphics card. With the screen on the board's own port "the processor will not boot", in Intel's words — [read, Intel](http://www.intel.com/content/www/us/en/support/articles/000058487/processors.html). AMD equivalents: Ryzen 7 8700F, Ryzen 5 8400F — [search, TweakTown](https://www.tweaktown.com/news/98297/amd-launches-new-ryzen-7-8700f-and-5-8400f-processors-without-integrated-graphics/)
- *Game use:* already implied by game chips without `graphics`; better as a job than an item.

**P11. Soldered chip with very large graphics** — see B16 (Strix Halo) and B19 (console chip).

**P12. Many-core ARM server chip** — Ampere Altra, up to 80 cores, or Altra Max, up to 128 cores — [read, ServeTheHome](https://www.servethehome.com/asrock-rack-altrad8ud-1l2t-review-this-is-the-ampere-arm-motherboard-you-want/). See B20.

### Inferences
- P2 needs a matching cooler part. With the 2-4 mm lid gone, a normal cooler may not press on the chip, and liquid metal conducts, so a spill can short parts. (General knowledge; I found no measured source.)
- P3, P7 and P9 look the same to a customer ("new chip, no picture") but have three causes: wrong BIOS, locked chip, no official support. Good for teaching diagnosis.

### Gaps
- No measured height difference or independent temperature test for delidded chips.
- No Intel statement on Bartlett Lake in consumer boards; those reports rest on enthusiasts' posts.
- AMD's "GE" low-power chips were not researched.

## Which unusual memory exists?

### Takeaway
Twelve kinds, and most fit wrongly in a way a player can see or measure: a notch in another place, half the chips, no chips at all, too tall for the cooler, or flat with screws.

### Cited Findings

**M1. Registered ECC memory (RDIMM)**
- A register chip sits between processor and memory, for bigger sizes, usually with ECC, slightly slower to answer — [read, Corsair](https://www.corsair.com/uk/en/explorer/diy-builder/memory/dimm-vs-udimm-vs-rdimm-vs-sodimm-vs-cudimm-whats-the-difference/)
- In DDR5 the notch differs between ordinary and registered sticks, and server sticks take 12 V where PC sticks take 5 V — [search, Kingston](https://www.kingston.com/en/memory/ddr5-overview)
- Up to 256 GB per stick on a current server board — [read, Supermicro manual](https://www.supermicro.com/manuals/motherboard/H13/MNL-2615.pdf)

**M2. ECC without a register (ECC UDIMM)**
- Goes in ordinary slots, but the board must support it. ASRock removed and later restored the ECC claim for AM5 boards; owners report mixed results — [search, ASRock forum](https://forum.asrock.com/am5-ecc-supportpound_topic24901.html). Not the same as the "on-die ECC" that every DDR5 stick has — [search, ASRock forum](https://forum.asrock.com/whats-the-status-of-ecc-support-on-am5_topic57755.html)

**M3. CUDIMM (stick with its own clock chip)**
- Same 288-pin connector as DDR5 UDIMM, plus a clock driver — [read, Corsair](https://www.corsair.com/uk/en/explorer/diy-builder/memory/dimm-vs-udimm-vs-rdimm-vs-sodimm-vs-cudimm-whats-the-difference/). Sold up to DDR5-9600 — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/ram/teamgroup-rolls-out-cudimms-up-to-ddr5-9600-for-intel-arrow-lake-cpus-clock-driver-enables-massive-overclocking)
- Full speed only on Intel Core Ultra 200. On Ryzen 8000 and 9000 the clock chip is bypassed and gives no gain — [search, Wccftech](https://wccftech.com/amd-expo-1-2-cudimm-ddr5-memory-next-gen-ryzen-cpus-current-cpus-bypass-mode//amp/). Ryzen 7000 may not start with them — [search, HWCooling](https://www.hwcooling.net/en/?p=206972)
- *Game use:* "I paid for fast memory and it is slow": right stick, wrong processor.

**M4. HUDIMM (half stick, 2026)**
- One 32-bit half channel instead of two, half the chips, in the normal DDR5 slot; made because of the memory shortage. ASRock supports it on Intel 600, 700 and 800 boards from April 2026 — [search, ASRock](https://asrock.com/news/index.asp?iD=5777), first made by TeamGroup — [search, heise](https://heise.de/-11263172)
- About half the throughput; two half sticks are as fast as one normal one — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/ddr5/new-cost-effective-ddr5-memory-hudimms-show-around-50-percent-reduction-in-throughput-with-single-subchannel-two-hudimms-are-as-fast-as-a-single-stick-of-regular-ddr5-ram). Ready-made PCs may not say they use them — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/ddr5/new-hudimm-memory-specification-debuts-with-goal-of-lowering-prices-during-ram-shortages-a-new-cheaper-memory-standard-featuring-only-one-subchannel-per-stick-aimed-at-budget-pcs)

**M5. CAMM2 (flat DDR5 module)**
- 78 mm long and 29.6 to 68 mm wide, by size — [search, ComputerBase](https://www.computerbase.de/2023-12/camm2-neuer-ram-standard-ist-nicht-verloetet-und-dennoch-flach/); 8 to 128 GB — [search, TechSpot](https://www.techspot.com/news/101162-jeded-publishes-camm2-memory-standard-capacities-up-128.html). Held by screws on spring contacts, see B3.

**M6. LPCAMM2 (flat low-power laptop module)**
- Crucial LPDDR5X-7500: 32 GB 194 EUR, 64 GB 365 EUR; first used in the Lenovo ThinkPad P1 Gen 7; slightly smaller than CAMM2 — [read, heise](https://heise.de/-9712486). It replaces memory that used to be soldered — [search, AnandTech](https://www.anandtech.com/show/21390)

**M7. Dummy light stick**
- Corsair Vengeance RGB DDR5 Light Enhancement Kit, $34.99: looks like the real stick, ten lights, no memory at all; a real kit is still needed — [search, Corsair](https://www.corsair.com/us/en/p/pc-components-accessories/cmhlekit2-d5/vengeance-rgb-ddr5-light-enhancement-kit-black-cmhlekit2-d5). Cannot be told from real sticks once fitted — [search, Corsair](https://www.corsair.com/explorer/diy-builder/memory/what-is-a-corsair-light-enhancement-kit/)
- *Game use:* very strong. "Four sticks but only 32 GB", or no start because only the dummies are in.

**M8. Very low stick (VLP)**
- 18.75 mm high, for flat servers — [search, eeNews Europe](https://www.eenewseurope.com/en/ddr5-very-low-profile-ecc-udimms-for-1u-blade-servers), [search, Innodisk](https://www.innodisk.com/en/products/dram-modules/ddr5/ddr5-rdimm-vlp). A normal registered stick is 31.25 mm — [search, Micron](https://in.micron.com/content/dam/micron/global/public/documents/products/product-flyer/mrdimm_product_brief.pdf)

**M9. Very tall stick**
- Corsair Dominator Titanium 57 mm; Corsair warns of trouble with big air coolers — [search, Corsair](https://corsair.com/explorer/diy-builder/memory/how-tall-is-dominator-titanium). For comparison, G.Skill Trident Z5 RGB 43.5 mm — [search, Noctua](https://ncc.noctua.at/ram/model/-ram-423). The game's Flux 64 GB is already 56 mm.

**M10. MRDIMM (server stick with two ranks at once)**
- Tall version 56.9 mm — [search, Micron](https://in.micron.com/content/dam/micron/global/public/documents/products/product-flyer/mrdimm_product_brief.pdf), needs a server 2U or higher and a processor that supports it — [search, Lenovo](https://lenovopress.lenovo.com/lp2028-introduction-to-mrdimm-memory-technology). 8800 MT/s on Xeon 6900P, 8000 on 6500P/6700P, same connector as RDIMM — [search, Intel](https://www.intel.com/content/www/us/en/support/articles/000098737/processors.html)

**M11. Laptop stick in a desktop adapter**
- A riser card that puts a DDR5 SO-DIMM in a full-size slot, 15-20 EUR — [search, PC Games Hardware](https://www.pcgameshardware.de/RAM-Hardware-154108/News/SO-DIMM-Adapter-im-Desktop-PC-1489708/). In one test 5600 failed and 4800 was stable — [search, Nerdzap](https://nerdzap.com/news/so-dimm-to-dimm-adapter-laptop-ram-desktop/). Some sellers say the board may need a BIOS update — [search, Newegg](https://www.newegg.com/p/35G-00N3-003R2)

**M12. Soldered memory** — see B16. No repair by swapping sticks.

### Inferences
- Easiest to add as items with rules the game already has (memory kind must match board): M1, M4, M5, M6, M8. M7 and M11 are the most surprising for a player.
- M1 in an ordinary DDR5 board does not fit at all because of the notch, so it is a refusal, not a hidden fault. Registered DDR4 is different: it goes into the slot but the PC does not start. (The DDR4 half is general knowledge, not sourced here.)

### Gaps
- LPCAMM2 size in mm not confirmed by any page I reached. No current retail price for HUDIMM, ECC UDIMM or CAMM2.
- Little independent testing of SO-DIMM adapters; the test writers themselves call their samples small.
- I did not find sources on memory sticks with fans or water blocks.

## What goes wrong with each?

### Takeaway
The common real faults are few and testable: pins, seating pressure, wrong slot, wrong BIOS, stray standoff, wrong cable and dead management chip. Each leaves a different trace, so they work as diagnosis puzzles.

### Cited Findings

**Bent socket pins**
- Signs: processor not found, dead memory slots or no dual channel — [search, Tom's Hardware forum](https://forums.tomshardware.com/threads/advice-on-fixing-some-broken-ram-pins.3862977). Even slight misalignment can stop a whole channel — [search, Intel community](https://community.intel.com/t5/Mobile-and-Desktop-Processors/Issue-with-RAM/m-p/1748909)
- Repair: fine tool, magnification, steady hand — [search, iFixit](https://www.ifixit.com/Guide/How+to+Fix+Bent+CPU+Socket+Pins/140082). One enthusiast replaced a single pin with hot air and tweezers — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/motherboards/enthusiast-demos-motherboard-socket-pin-replacement-hot-air-tweezers-and-a-steady-hand). One owner was refused warranty because bent pins counted as his fault — [search, AMD community](https://community.amd.com/t5/pc-building/am5-socket-pins/m-p/611107/highlight/true)

**Bowed processor and contact frames (LGA1700)**
- The standard clamp bends long Intel chips. A replacement frame lowered one bent chip by up to 12 °C, and does nothing if contact was already good — [search, Tom's Hardware](https://www.tomshardware.com/reviews/thermalright-lga1700-bcf-contact-frame). Igor's Lab advises "hand-tight only" — [search, Igor's Lab](https://www.igorslab.de/en/cpu-temperatures-within-limits-thermal-grizzly-thermalright-jeyi-and-feng-zao-lga1700-frames-in-comparison-test/). These frames do not fit the next socket — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/cpus/lga-1700-contact-frames-are-incompatible-with-arrow-lake)

**Burned socket on cache chips**
- Many Ryzen 7 9800X3D deaths were reported in 2025, mostly on ASRock boards. AMD blamed board makers for not following its BIOS guidance — [search, Tom's Hardware](https://www.tomshardware.com/uk/pc-components/cpus/amd-comments-on-burning-am5-socket-chipmaker-blames-motherboard-vendors-for-not-following-official-bios-guidelines). ASRock revived one "burned" board by cleaning the socket — [search, Tom's Hardware](https://www.tomshardware.com/pc-components/cpus/asrock-fixes-burned-out-am5-motherboard-by-cleaning-the-socket). A case after the BIOS updates was still reported — [search, Wccftech](https://wccftech.com/user-reports-ryzen-7-9800x3d-failure-on-asrock-motherboard-despite-updating-to-the-latest-bios-v4-10/amp/). Cause remains disputed.

**Memory in the wrong slot, and slow first start**
- On most everyday DDR5 boards one stick goes in A2 and two in A2 and B2 — [search, Box](https://box.co.uk/blog/ddr5-not-detected-no-post-fix). First start after a change can show a black screen and a yellow memory light for 10-15 minutes while the board trains the memory — [search, ASUS ROG forum](https://rog-forum.asus.com/t5/gaming-motherboards/yellow-dram-light/m-p/1096432)
- Server boards differ: first stick in A1 — [read, Supermicro manual](https://www.supermicro.com/manuals/motherboard/H13/MNL-2615.pdf)

**BIOS too old for the processor**
- Many boards can load a new BIOS from a USB stick with no processor, memory or card fitted. Gigabyte's needs the file named gigabyte.bin, the 24-pin and 8-pin plugs connected, and a button press — [search, Gigabyte](https://www.gigabyte.com/Motherboard/A620M-H-rev-10/support); about 2-3 minutes — [search, Tech Insider](https://tech-insider.org/bios-flashback-update-without-cpu-13-steps-2026/)

**Standoffs**
- A stray standoff under the board can short it so that it looks dead. The cure is to count holes and standoffs and look for scratches underneath — [search, PCWorld](https://www.pcworld.com/article/3630414/how-to-troubleshoot-a-dead-motherboard.html). Symptom in one case: fans spin, no start — [search, Tom's Hardware forum](https://forums.tomshardware.com/threads/wont-boot-no-post-no-signal-but-fan-spins.2241969)
- A server manual asks for metal standoffs, nine on that board, because they also earth it, and no more than 8 lb-inch (about 0.9 N·m) per screw — [read, Supermicro manual](https://www.supermicro.com/manuals/motherboard/H13/MNL-2615.pdf)

**Dead server board: the maker's own order of tests**
- Take everything off, start with one memory stick, swap sticks between slots, check that the battery still gives about 3 V, look at the heartbeat light, change one part at a time. Clearing the settings needs the battery out and two bare pads shorted for at least four seconds, and also clears passwords — [read, Supermicro manual](https://www.supermicro.com/manuals/motherboard/H13/MNL-2615.pdf)

**Quick table of kind, mistake and what the player would see** (sources are the entries above)

| Kind | Mistake or fault | What is seen |
|---|---|---|
| B1 back-connect | ordinary case | plugs press on the tray |
| B2 slot-powered card | power tab not seated | no picture, power light wrong |
| B3 / M5 flat memory | poor contact (inference) | no memory found |
| B8 two processors | sticks by the empty socket | memory missing |
| B10 managed board | dead management chip | no heartbeat light |
| B11 12-volt board | drive plugged into the supply | drive never spins |
| B15 laptop-chip board | fan never fitted | overheats |
| B17 NAS board | extra SATA chip | only one disk found |
| B19 console chip | old pads, wrong setting | hot, or black screen |
| P2 bare chip | normal cooler (inference) | very hot at once |
| P3 sample | new BIOS | no start |
| P7 locked chip | other maker's board | no start, chip healthy |
| M3 clocked stick | AMD processor | runs slow |
| M4 half stick | sold as normal | half speed |
| M7 dummy | counted as memory | less memory than sticks |

### Inferences
- Four tools would open most of these jobs: torque screwdriver, magnifier or microscope, USB stick for BIOS loading, multimeter for the 3 V battery and stray standoffs.
- Suggested first ten for novelty against effort: M7 dummy stick, B1 back-connect board, B11 12-volt board, P7 locked chip, B19 console-chip board, B15 laptop-chip board, B17 NAS board, B8 two-processor board, P2 bare chip, B10 managed board.

### Gaps
- Fault evidence is mostly from forums, so it shows that a fault happens, not how often. No maker publishes failure rates by kind.
- No source ties an over-tight cooler directly to memory failure, though forum helpers often suggest it.
- Published warranty rules for bent pins were not found.
