# Specialty graphics cards, accelerators and expansion cards (about 2020 to 2026)

How to read the source marks:
- **[P]** = I opened the page or PDF itself and read the figure there.
- **[S]** = the figure comes from a search engine's summary of the linked page. I did not open that page. Good enough to choose items; check it before quoting it as exact.
- Real names are evidence only. The game uses invented brands.
- "In the game" lines are my own suggestions (inference), not sourced facts.

The game already has fan, blower, water, hybrid and mini cards, three workstation cards (one, Yak 16, is already only 20 mm thick), and cards for wireless, sound and capture. The 48 kinds below are numbered straight through all three sections so they can be referred to by number.

## Which unusual graphics cards exist?

### Takeaway
There are at least 21 kinds of odd graphics hardware. The ones that change the repair job most are cards that need something from the board or the case: a special power slot (5), a split slot (6, 7), forced air (8, 9), a second card for the picture (8, 10), or a strict power-on order (19).

### Cited Findings

**1. Low-profile gaming card (half height, needs a short bracket)**
- Gigabyte RTX 5060 OC Low Profile 8G: 182 x 69 x 36 mm, two slots, three small fans, 145 W, one 8-pin plug that faces backward so it clears a low case, 3 DisplayPort + 1 HDMI. The full-height bracket is fitted at the factory and the low-profile bracket is loose in the box. The fans never stop, even at idle. — [ServeTheHome](https://www.servethehome.com/gigabyte-geforce-rtx-5060-oc-low-profile-8g-mini-review/) [P]
- ASUS sells a similar low-profile RTX 5060; no measurements found. — [PC Guide](https://www.pcguide.com/gpu/guide/best-low-profile/) [S]
- In the game: the player must swap the bracket (two screws) before it fits a slim case. Fault: "the card does not fit" because the short bracket is missing.

**2. Low-profile workstation card with no power plug (70 W from the slot)**
- Intel Arc Pro B50: 16 GB, 70 W, 168 x 69 mm, two slots, no power connector. — [Intel datasheet](https://www.intel.com/content/dam/www/central-libraries/us/en/documents/2026-03/datasheet-b50-gpu.pdf) [S]. Launch price 349 dollars. — [TechPowerUp](https://www.techpowerup.com/340632/intel-arc-pro-b50-gpu-arrives-at-usd-349-for-small-form-factor-workstations) [S]
- NVIDIA RTX PRO 4000 SFF Blackwell: 24 GB, 70 W, half height, no power connector, only eight PCIe 5.0 lanes, launch price given as 1,500 dollars. — [Heise](https://heise.de/-10518592) [S]. Length 168 mm. — [PB Tech](https://www.pbtech.co.nz/product/VGANV40200/NVIDIA-RTX-PRO-4000-Blackwell-24GB-SFF-Graphics-Ca) [S]. Another shop lists 2,999 dollars, so prices conflict. — [SHI](https://www.shi.com/product/50567645/NVIDIA-SFF-Edition) [S]
- In the game: the easy fix for a small office PC whose power supply has no spare plug.

**3. Single-slot gaming card**
- Galax RTX 5060 Ti 16GB: 280 x 126 x 20 mm, one blower fan, vapor chamber, 180 W, one 8-pin, 3 HDMI + 1 DisplayPort, about 450 dollars, sold mainly in Asia. — [TechRadar](https://www.techradar.com/pro/a-20mm-thick-geforce-rtx-5060-ti-graphics-card-just-launched-and-this-single-slot-pro-gpu-is-not-as-expensive-as-you-think), [WCCFTech](https://wccftech.com/galax-single-slot-geforce-rtx-5060-ti-gpu-16-gb-vram-blower-fan/) [S]
- INNO3D sells a single-slot RTX 5060 Ti 16GB PRO. The report warns that 180 W in so slim a body is rarely quiet. — [Technetbooks](https://www.technetbooks.com/2026/08/inno3d-launches-single-slot-geforce-rtx.html) [S]
- In the game: leaves the next slot free for another card. Louder than a normal card of the same speed.

**4. Fanless (passive) card**
- Palit RTX 3050 KalmX 6GB: two slots, two heat pipes, no fan, 70 W, no power plug, maker asks for a 300 W supply. — [Palit](https://eu.palit.com/palit/vgapro.php?id=5147) [S]
- Size 166 x 137 x 38 mm (one shop mixes up width and height). — [Multitronic](https://www.multitronic.fi/en/products/4389633) [S]. About 202 dollars. — [QuietPC](https://quietpc.com/pal-ne63050018je-1070h) [S]
- In the game: 0 noise, but needs a case fan nearby. Dust in the fins shows up as heat, not noise.

**5. Card with no visible power cable (back-connect power tongue)**
- ASUS BTF: a second gold contact strip behind the PCIe strip (GC-HPWR) takes up to 600 W from a matching slot on the motherboard. — [ASUS FAQ](https://www.asus.com/us/support/FAQ/1056347/) [P]
- Three generations, and they do not all mix. BTF 1.0 boards have no power slot. BTF 2.0 cards have **no** 16-pin socket, so they only work in a BTF board. BTF 2.5 cards have a **removable** power tongue plus a normal 16-pin socket, so they work in any board once the tongue is taken off. — [ASUS FAQ](https://www.asus.com/us/support/FAQ/1056347/) [P]
- Two special 800 W cards need both the board's plug and the card's plug. On every other BTF 2.5 card only one of the two may be used. — [ASUS FAQ](https://www.asus.com/us/support/FAQ/1056347/) [P]
- Typical mistakes listed by ASUS: cable in the board but the power tongue not fitted; both plugs used at once; dirt or metal on the gold contacts (short circuit); the bundled 8-pin adapter put in the board's socket; losing the plastic cover, which is also the tool for removing the tongue. — [ASUS FAQ](https://www.asus.com/us/support/FAQ/1056347/) [P]
- In the game: excellent puzzle. "No picture, card dark" because the tongue is missing or the board has no power slot.

**6. Card with an SSD slot on it**
- ASUS Dual RTX 4060 Ti SSD: the graphics chip uses 8 lanes and the drive gets 4 of the unused lanes, with no bridge chip. It takes a 2280 drive. The board's slot must be able to split x8/x8 or x8/x4/x4, set in the BIOS. — [ASUS FAQ](https://www.asus.com/support/faq/1051377/) [P], [TechPowerUp](https://techpowerup.com/review/asus-geforce-rtx-4060-ti-dual-with-m-2-slot/40.html) [S]
- If the BIOS is wrong, the drive is simply not seen. In RAID mode the slot splits in four and the graphics chip drops to 4 lanes. The drive on the card can also switch off an M.2 slot on the board. — [ASUS FAQ](https://www.asus.com/support/faq/1051377/) [P]
- ASUS claims drives run up to 40 percent cooler there. — [ASUS press](https://press.asus.com/news/asus-dual-geforce-rtx-4060-ti-ssd-m2-nvme-thermal-performance) [S]. No loss of graphics speed measured. — [TechPowerUp](https://techpowerup.com/review/asus-geforce-rtx-4060-ti-dual-with-m-2-slot/39.html) [S]
- Newer example: some versions of the ASUS ProArt RTX 5080 also have the slot. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/asus-rtx-5080-proart-comes-with-a-wood-grain-finish-and-m-2-slot-option) [S]

**7. Two graphics chips on one card**
- Maxsun Arc Pro B60 Dual 48G Turbo: two chips with 24 GB each, two slots, blower, no bridge chip, one 16-pin (12V-2x6) plug. — [TechPowerUp](https://www.techpowerup.com/336966/maxsun-arc-pro-b60-dual-48gb-graphics-card-hands-on) [S]
- Each chip has its own 8 lanes, so the slot must split x8/x8. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/maxsun-unveils-intel-dual-gpu-battlemage-graphics-card-with-48gb-gddr6-to-compete-with-nvidia-and-amd) [S]. About 1,200 dollars. — [StorageReview](https://www.storagereview.com/review/intel-arc-pro-b60-battlematrix-preview-192gb-of-vram-for-on-premise-ai) [S]
- A water-cooled version is only one slot thick. — [igor's LAB](https://www.igorslab.de/en/maxsun-arc-pro-b60-dual-48g-liquid-intels-battlemage-dual-chip-for-ai-workstations-in-single-slot/?format=md) [S]
- In the game: without the BIOS split, the PC sees only one of the two chips (half the memory, half the speed).

**8. Big server card: no fan, no picture**
- NVIDIA Tesla P40 (2016 card, very common used today): 24 GB, 250 W, 267 x 111 mm, two slots, 968 g, passive. Power is **one CPU-style 8-pin**, not a graphics plug; NVIDIA's own adapter joins two PCIe 8-pin cables to it. — [NVIDIA product brief](https://images.nvidia.com/content/pdf/tesla/Tesla-P40-Product-Brief.pdf) [P]
- In an ordinary PC: black screen or no start until "Above 4G Decoding" is on in the BIOS; no video ports, so another card or a chip with graphics is needed; slows down from about 90 C and protects itself near 95 C; needs a printed duct and fan, which adds 40 to 60 mm of length. — [GPU Dojo](https://gpudojo.com/articles/datacenter-gpu-setup-gotchas) [P] (a hobby site, not a maker)
- In the game: three faults in one card (wrong plug, BIOS setting, no air). Sell it with a separate "fan duct" part.

**9. Small server card**
- NVIDIA L4: one slot, low profile, 72 W, passive, no power cable; 50 to 65 W typical in use, seen above 70 W. Printed 40 mm fan ducts made for the older T4 do **not** fit it. — [ServeTheHome](https://www.servethehome.com/nvidia-l4-review-the-versatile-ai-inference-card-pny/2) [P]
- Size 169 x 69 mm. — [Lenovo Press](https://lenovopress.lenovo.com/lp1717-nvidia-l4-24gb-pcie-gen4-passive-gpu) [S]
- Readers of that review expect it to slow down from heat in a normal case, even with a fan pointed at it. This is a reader opinion, not a test. — [ServeTheHome comments](https://www.servethehome.com/nvidia-l4-review-the-versatile-ai-inference-card-pny/2) [P]

**10. Former mining card with no video ports**
- NVIDIA CMP 170HX: 250 W, no outputs, two 8-pin plugs, 600 W supply suggested, PCIe 4.0 x4 on paper. — [TechPowerUp](https://techpowerup.com/gpu-specs/cmp-170hx.c3830) [S]. Tested cards ran the link much slower, at PCIe 1.1 x4. — [Tom's Hardware](https://www.tomshardware.com/news/nvidias-cmp170hx-in-the-wild-with-164-mhps-ethereum-mining-performance) [S]
- In the game: a customer buys a cheap used card and says "it is dead, no picture". Nothing is broken; it has no sockets.

**11. Card with snap-on magnetic fans**
- XFX Quicksilver RX 9070 XT Magnetic Air: 355 x 140 x 67 mm (converted from 13.98 x 5.51 x 2.64 inches), described as 3.5 slots, 304 W, two 8-pin plugs, 800 W supply, 709.99 dollars list. The three fans come **loose in the box** and are snapped on by the buyer. Each magnet holds up to 1 kg. — [The FPS Review](https://www.thefpsreview.com/?p=138150) [P]
- The snap contact carries both power and the speed signal. — [PC Gamer](https://www.pcgamer.com/au/hardware/graphics-cards/xfxs-new-magnetic-air-graphics-cards-let-you-hot-swap-fans-solving-the-plague-of-fan-hub-axle-separation/) [S]
- In the game: very good for hand work. Pull a fan off, clean it, replace one. Fault: a fan was never fitted, or dirt on the contacts.

**12. Card with a removable cover**
- GALAX RTX 5090D Boomstar Luna: the whole cover comes off by magnets. China only when reported. — [TweakTown](https://www.tweaktown.com/news/104487/galaxs-new-geforce-rtx-50-series-gpu-features-a-magnetic-removable-shroud/index.html) [S]
- PowerColor RX 9070 XT Red Devil SE has swappable magnetic "skins". — [HotHardware](https://hothardware.com/news/powercolor-unveils-rx-9070-xt-red-devil-se-with-custom-magnetic-devil) [S]

**13. Card with a screen**
- Colorful iGame RTX 5080 Vulcan OC: 370 mm long, 164 mm high, just over three slots. A light panel on the edge can be swapped for a small screen set by an app. — [TechPowerUp](https://techpowerup.com/review/colorful-geforce-rtx-5080-vulcan-oc/single-page.html) [S]
- On the RTX 5070 Ti version the screen comes off and stands on the desk. — [PC Gamer](https://www.pcgamer.com/hardware/graphics-cards/colorful-igame-rtx-5070-ti-vulcan-oc-review) [S]. The RTX 4090 version's screen has 480 x 128 dots. — [WCCFTech](https://wccftech.com/review/colorful-igame-geforce-rtx-4090-vulcan-oc-v-review-the-bigger-the-lcd-the-better/7/) [S]

**14. Card with a wood finish**
- ASUS ProArt RTX 5080: 304 x 126 x 50 mm, 2.5 slots, three fans, a USB-C video port. — [ASUS shop](https://eshop.asus.com/us/90yv0n30-mvaa00-proart-geforce-rtxtm-5080-16gb-gddr7-oc-edition.html) [S]
- The maker calls the finish a wood-patterned laminate trim. — [ASUS press](https://press.asus.com/news/press-releases/asus-proart-geforce-rtx-50-series) [S]. One news site called it "real wood"; that conflicts. — [Notebookcheck](https://www.notebookcheck.net/RTX-5080-with-real-wood-USB-C-and-M-2-slot-Asus-launches-ProArt-desktop-GPU.1028453.0.html) [S]

**15. Scented card**
- Yeston Sakura RX 9070 XT (flower scent) and Sakura Atlantis RX 9070 XT (sea scent). The scent piece sits under the cover near the fans and does not look meant to be replaced by the owner. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/this-scent-dispensing-rx-9070-assures-at-least-one-gpu-launch-this-year-doesnt-stink) [S]
- AX Gaming RTX 5070 Autumn edition also has built-in "aromatherapy". — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/new-rtx-5070-autumn-limited-edition-gaming-gpu-doubles-as-an-air-freshener-with-built-in-e-sports-aromatherapy-ax-gamings-white-and-purple-card-also-features-an-anime-character-and-floral-graphics) [S]
- An earlier scented Yeston RX 6700 XT had a strong smell. — [TechRadar](https://www.techradar.com/news/this-yeston-waifu-radeon-6700-xt-gpu-stinksliterally) [S]
- In the game: a joke diagnosis. "My PC smells": is it burning, or is it the card?

**16. Card that measures its own power pins**
- ASUS ROG Astral RTX 5090 and 5080: software shows the current through each pin, warns above 9.2 A, and a red light by the power socket flashes when something is wrong, even with no software. ASUS's first advice is to reseat the plug at both ends. — [ASUS ROG](https://rog.asus.com/us/articles/guides/how-gpu-tweaks-power-detector-alerts-you-to-abnormal-current-on-your-rog-astral-graphics-card) [S]
- In the game: a card that tells the player what is wrong. A natural expensive upgrade.

**17. Card with a hidden cable channel**
- Sapphire Nitro+ RX 9070 XT: 304 W, one 16-pin plug hidden inside the card. — [TweakTown](https://www.tweaktown.com/news/108224/radeon-rx-9070-xt-16-pin-connector-melts-on-sapphires-premium-nitro-model/index.html) [S]
- By one count four burned plugs were reported on this model, five on RX 9070 XT cards overall, always the top row of pins, all below the plug's 600 W limit. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/another-16-pin-gpu-power-connector-gets-scorched-but-this-time-its-not-an-rtx-5090-user-finds-their-sapphire-nitro-9070-xt-with-scorched-pins), [Notebookcheck](https://www.notebookcheck.net/Curse-of-12VHPWR-lives-on-Ill-fated-connector-reportedly-burns-out-on-RX-9070-XT.1154708.0.html) [S]
- In the game: the burn mark is under a cover, so the player only finds it by opening the cover.

**18. Many-screens office card**
- ASUS GT710-4H-SL-2GD5: fanless, one slot, 167 x 105 x 19 mm, four HDMI for four screens, PCIe 2.0. — [ASUS](https://www.asus.com/motherboards-components/graphics-cards/asus/gt710-4h-sl-2gd5/techspec/) [P]
- In the game: for a shop display or a ticket desk. Slow, silent, cheap.

**19. Open graphics dock with an OCuLink cable**
- Minisforum DEG1: 99 dollars, 270 x 175 x 41 mm, PCIe 4.0 x4 (64 Gbit/s). The user supplies the graphics card and an ATX or SFX supply. — [Notebookcheck](https://www.notebookcheck.net/Minisforum-DEG1-Docking-station-for-eGPUs-promises-great-extra-performance-for-laptops-and-mini-PCs.844928.0.html), [Tom's Hardware](https://www.tomshardware.com/peripherals/docking-stations-hubs/minisforum-deg1-egpu-dock-launched-at-dollar99-open-air-device-supports-up-to-rtx-4090-and-oculink-connections) [S]
- **No plugging in while running.** The cable did nothing when the mini PC was already on. Working order: PC off, dock supply on, dock button, connect cable, then PC on. The slot has no lock, so a bracket screwed to the power supply holds the card. — [ServeTheHome](https://www.servethehome.com/minisforum-deg1-oculink-egpu-dock-quick-look-amd-nvidia/) [P]
- The cable and adapter matter. With one third-party cable the card's fans spun but there was no picture; the bundled cable, which has extra wires, worked. An RX 7900 XT was only found with an adapter that has a signal booster (redriver). A simpler dock at about 50 dollars worked with everything tried. — [Jeff Geerling](https://www.jeffgeerling.com/blog/2025/not-all-oculink-egpu-docks-are-created-equal/) [P]

**20. Closed graphics box with a Thunderbolt cable**
- Razer Core X V2: from 349.99 dollars, Thunderbolt 5 (80 Gbit/s), PCIe 4.0 x4 inside, one 120 mm fan, charges the laptop with up to 140 W. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/razer-unveils-core-x-v2-egpu-enclosure-with-tb5-bandwidth-costs-usd400-but-no-longer-has-a-power-supply-and-i-o-expansion-requires-a-separate-thunderbolt-5-dock), [Notebookcheck](https://www.notebookcheck.net/Core-X-V2-Razer-debuts-new-eGPU-enclosure-with-Thunderbolt-5-and-140-W-PD.1059405.0.html) [S]
- The box has **no power supply and no graphics card** in it; the older model did include a supply. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/razer-unveils-core-x-v2-egpu-enclosure-with-tb5-bandwidth-costs-usd400-but-no-longer-has-a-power-supply-and-i-o-expansion-requires-a-separate-thunderbolt-5-dock) [S]
- In the game: a tiny "PC" that holds only a power supply and a card. It could reuse the case, power supply and card handling already in the game.

**21. Laptop graphics module on a desktop adapter (MXM)**
- Zotac MXM 3.1 Type-B to PCIe x16 adapter, made for the RTX 5000 Ada module: 1,299 yuan (about 181 dollars), adds a 16-pin power plug. — [WCCFTech](https://wccftech.com/zotac-starts-selling-an-mxm-to-pcie-x16-adapter-for-installing-mxm-rtx-5000-ada-gpu-to-desktops/amp/) [S]
- Eurocom's 2020 adapter carries a removable cooler that sits on the module. — [Notebookcheck](https://www.notebookcheck.net/Eurocom-MXM-to-PCIe-x16-adapter-lets-you-put-a-laptop-GPU-inside-of-a-desktop-PC.479568.0.html) [S]
- In the game: a card in three pieces (adapter, module, cooler) that the player assembles with paste and screws.

### Inferences
- Best new "odd" cards for hand work: 5, 6, 8, 11, 19 and 21. Each needs an action the present cards do not need.
- Best new "just nice to own" cards: 13, 14, 15 and 18. They could be made mostly from new looks on existing shapes.
- 1, 2, 4, 9 and 18 all fit small or slim cases, which suits the small cases the game already has.

### Gaps
- GT710-4H: I remember it as a PCIe x1 card, but the ASUS page does not state the lanes, so this is unconfirmed.
- RTX PRO 4000 SFF: PB Tech lists it as one slot thick; I could not confirm this at NVIDIA.
- No length in mm or tested power found for the Maxsun dual card, and no outside dimensions as text for the Razer box.
- TechRadar and others call the ProArt finish fake wood while Notebookcheck calls it real; only the maker's wording is safe.
- Dual-slot "half-connector" cards (Gigabyte cut the strip to x8 length on RTX 5060 Ti cards) exist but I did not open the [Tom's Hardware report](https://www.tomshardware.com/pc-components/gpus/gigabyte-chops-pcie-finger-in-half-on-its-dual-fan-rtx-5060-ti-cards).

## Which expansion cards, risers and adapters exist?

### Takeaway
At least 27 kinds exist beyond wireless, sound and capture. Network, drive and remote-control cards suit office and server jobs; the CXL memory card, atomic clock card, FPGA and AI cards are the oddest new hardware.

### Cited Findings

#### Network

**22. 10 Gbit network card (ordinary network plug)**
- Realtek RTL8127 cards: under 50 dollars, PCIe 4.0 **x1**, chip under 2 W and whole card 3 to 4 W, both bracket heights in the box. One of the reviewer's cards failed during the review. Reader reports: Windows showed 1 Gbit until the driver was installed; the card vanished after a warm restart on older Linux; in a Gen 3 x1 slot it tops out near 7.7 Gbit/s. — [ServeTheHome](https://www.servethehome.com/cheap-10gbe-realtek-rtl8127-nic-review) [P]
- Cards seen from 35 dollars. — [CNX Software](https://www.cnx-software.com/2025/09/05/buy-realtek-rtl8127-10gbe-pcie-cards-and-m2-modules/) [S]
- Older kind: ASUS XG-C100C, 99.99 dollars list. — [TweakTown](https://www.tweaktown.com/reviews/8319/asus-xg-c100c-10gbe-pcie-network-adapter-review/) [S]

**23. Fibre-style network card (SFP+ cage)**
- Intel X710 and Mellanox ConnectX-4 types. The module or cable is a separate part. Intel publishes a list of accepted cables. — [Intel](https://www.intel.com/content/www/us/en/support/articles/000006051/graphics.html) [S]
- Users report no link with one module while another works. — [Intel community](https://community.intel.com/t5/Ethernet-Products/X710-DA2-no-link-with-SFP-works-with-SFP/m-p/1569845) [S]
- Modules that turn SFP+ into an ordinary network plug use more power and run hotter than a direct copper cable. — [Datacenterdisk](https://datacenterdisk.com/networking) [S] (a reseller)
- In the game: card, module and cable as three parts. Fault: wrong module, so the link light stays off.

**24. Card with two or four network plugs**
- Intel i350-T4 is the classic four-port card and is widely **counterfeited**; ServeTheHome compared a genuine card with a fake. — [ServeTheHome](https://www.servethehome.com/investigating-fake-intel-i350-network-adapters/) [S]
- Intel lets buyers check a code on the sticker. — [Intel](https://intel.com/content/www/us/en/support/articles/000091199.html) [S]
- In the game: "spot the fake card" by looking at the sticker and the parts on the board.

#### Drives

**25. Drive controller for many drives (HBA)**
- Broadcom/LSI 9300-8i: eight drives, needs 200 LFM of moving air, rated 0 to 55 C. — [LSI 9300 series page](https://www.acnc.com/products/product/lsi_sas_9300_series/) [S]
- Trouble in quiet desktop cases with gentle air is well known; a small fan on the heatsink is the usual fix. — [Datacenterdisk](https://datacenterdisk.com/server-parts/hba/lsi-9300-8i) [S]
- In the game: drives drop out one after another when the card gets hot. Fix: put a small fan on it.

**26. RAID card with memory and a backup capacitor**
- Broadcom MegaRAID 9560-8i: PCIe 4.0 x8, takes a separate supercapacitor pack (CacheVault) on a cable. — [Broadcom](https://www.broadcom.com/products/storage/raid-controllers/megaraid-9560-8i) [S]. 4 GB of cache memory. — [Thomas-Krenn](https://www.thomas-krenn.com/en/wiki/MegaRAID_controllers) [S]
- Broadcom says to use the slow, safe mode (write-through) until the pack is charged, then go back to the fast mode (write-back). — [CacheVault service manual](https://manualmachine.com/broadcom/cachevault/7670230-service-manual) [S]
- In the game: "the server got slow" because the backup pack is worn out or unplugged.

**27. Card for four SSDs, simple type (needs a split slot)**
- ASUS Hyper M.2 x16 Gen5: 290 x 122 x 15 mm, four slots up to 110 mm long. — [ASUS](https://www.asus.com/ie/motherboards-components/motherboards/accessories/hyper-m-2-x16-gen5-card/) [S]. 68 to 85 dollars in September 2025. — [PCWorld](https://www.pcworld.com/article/2884130/asus-hyper-m-2-x16-gen5-review.html) [S]
- How many drives appear depends on processor, board and slot; some slots show only three. Drives in one slot can leave no lanes for another slot. — [ASUS FAQ](https://www.asus.com/support/faq/1037507/) [P]

**28. Card for eight SSDs with its own switch chip**
- HighPoint Rocket 1608A: eight slots, a 48-lane switch chip, so no slot splitting is needed. — [TechPowerUp](https://techpowerup.com/review/high-point-rocket-1608a-gen-5) [S]. About 1,500 dollars, 80 mm fan, needs a 6-pin plug. — [TechPowerUp](https://techpowerup.com/review/high-point-rocket-1608a-gen-5/2.html) [S]. Up to about 83 W measured with all drives. — [Tom's Hardware](https://www.tomshardware.com/pc-components/storage/highpoint-rocket-1608a-add-in-card-review) [S]
- In the game: the dear answer to the problem that 27 has.

**29. SATA card (more plugs for ordinary drives)**
- Two common chips: ASM1166 (6 ports) and JMB585 (5 real ports). Cards with 8 plugs on a JMB585 share ports, which users advise against. Users report drive errors with some JMB585 cards. — [Unraid forum](https://forums.unraid.net/topic/184928-asm1166-vs-jmb585/) [S] (user reports, not tests)

#### Ports

**30. USB card**
- StarTech PEXUSB3S44V: four ports, each with its own controller chip. — [Datasheet](https://www.mouser.com/datasheet/3/6177/1/pexusb3s44v_datasheet.pdf) [S]
- StarTech PEXUSB3S4V: a SATA power plug is recommended but optional. — [Datasheet](https://www.mouser.com/datasheet/3/6177/1/pexusb3s4v_datasheet.pdf) [S]
- In the game: hungry devices cut out because the power plug on the card was left empty.

**31. Thunderbolt card**
- ASUS ThunderboltEX 5: PCIe 4.0 x4, two USB-C ports. Needs **four** connections: a Thunderbolt header cable to the board, a USB 2.0 cable to the board, a 6-pin power plug, and a DisplayPort cable from the graphics card into the card. Then it must be switched on in the BIOS and given a driver. Some boards accept it in one slot only. — [ASUS FAQ](https://www.asus.com/us/support/faq/1056854/) [P]
- About 140 dollars. — [Adorama](https://www.adorama.com/asthunderbo.html) [S]. ASUS Japan says it supports ASUS boards only. — [ASUS Japan](https://www.asus.com/jp/motherboards-components/motherboards/accessories/thunderboltex-5/) [S]
- In the game: the best wiring puzzle of the port cards. "Charges but no picture" = the DisplayPort cable is missing.

**32. Serial and parallel card**
- StarTech PEX1S1P952: one serial and one parallel port, low-profile brackets included. — [CDW](https://m.cdw.com/product/startech.com-1s1p-native-pci-express-parallel-serial-combo-card-16950/2437678) [S]
- The four-port PEX4S952LP can put 5 or 12 V on pin 9 for tills and scanners once an old-style drive plug feeds it. — [Datasheet](https://zoro.com/static/cms/enhanced_pdf/AB%20Distributing%20Inc_14b926fc0937890df5ab8d0797096297xxee84e4.pdf) [S]
- On a sister card the pin 9 jumpers default to no power, and must be set before the power plug goes in. — [PEX2S953](https://www.comms-express.com/assets/specs/PEX2S953-quick%20start%20guide.pdf), [PEX4S953](https://www.comms-express.com/assets/specs/PEX4S953-quick%20start%20guide.pdf) [S]
- In the game: a shop till's barcode scanner is dead. Fix: move a jumper.

**33. TV tuner card**
- Hauppauge WinTV-quadHD: four tuners, half height, both brackets, remote control and infrared cable in the box. — [Hauppauge](https://hauppauge.com/pages/products/data_quadhd.html) [S]. 119.90 dollars at the maker. — [Hauppauge store](https://hauppauge.com/pages/webstore2/webstore_quadhd.html) [S]
- American (ATSC) and European (DVB) versions are different cards. — [Hauppauge UK](https://www.hauppauge.co.uk/site/products/data_quadhd.html) [S]
- In the game: "finds no channels" because the customer bought the version for another region.

#### Fault finding and remote control

**34. POST code card (shows a two-digit start-up code)**
- The last code shown before the PC stops points at the failing part. — [Tom's Hardware](https://www.tomshardware.com/reviews/pc-repair-upgrade-maintenance-testing,3629-3.html) [S]
- Codes differ between makers and models. — [Wikipedia](https://en.wikipedia.org/wiki/POST_card) [S]
- Modern boards no longer send the codes over the old bus; a card that reads the LPC header is needed. — [Hackaday](https://hackaday.com/2023/05/08/can-you-use-a-post-card-with-a-modern-bios) [S]
- In the game: a **shop tool**, not a part to sell. Plug it in and it shows a code that narrows down the fault.

**35. Remote control card, home type (KVM over IP)**
- Sipeed NanoKVM-PCIe: 66 x 57 x 18 mm, 40 to 55 dollars. The slot gives **only power**. It still needs an HDMI cable, a USB cable, and a 9-pin lead to the board for the power button, with a second lead back to the case button. Full and half-height brackets. The first password is admin/admin and must be changed. — [StorageReview](https://www.storagereview.com/review/sipeed-nanokvm-pcie-review) [P]
- Wi-Fi 6 and power over the network cable are options. — [CNX Software](https://www.cnx-software.com/2024/12/24/sipeed-nanokvm-pcie-is-an-inexpensive-kvm-over-ip-solution-with-optional-wifi-6-and-poe-support/) [S]
- In the game: after fitting it, the case's power button stops working because the second lead was forgotten.

**36. Remote control card, server type (BMC/IPMI)**
- ASRock Rack PAUL: low profile, PCIe x1, own network plug and VGA plug, 7.54 W. — [Newegg](https://www.newegg.com/asrock-rack-paul-interface-module/p/N82E16816775027) [S]
- ASUS IPMI Expansion Card: needs a cable to the board's BMC header (sensors) and one to the SPI/TPM header (BIOS repair). — [ASUS ROG FAQ](https://rog.asus.com/support/faq/1050026) [S]. Works with selected ASUS boards only. — [ASUS UK](https://asus.com/uk/business/resources/news/ASUS-IPMI-Expansion-Card-gaming-PC-to-workstation) [S]

#### Accelerators and odd new cards

**37. Small AI card**
- Hailo-8 Century: PCIe card, 52 to 208 TOPS, from 249 dollars (2023). — [VentureBeat](https://venturebeat.com/ai/hailo-unveils-new-edge-ai-accelerators) [S]
- MemryX MX3: a stick for an **SSD slot**, 24 TOPS, 6 to 8 W, 149 dollars. — [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/memryx-launches-usd149-mx3-m-2-ai-accelerator-module-capable-of-24-tops-compute-power) [S]
- In the game: the stick looks like an SSD. Customer: "my new drive does not show up." It is not a drive.

**38. Large AI card**
- Tenstorrent Blackhole: p100a 999 dollars and p150a 1,399 dollars, both with a fan. — [Tenstorrent](https://tenstorrent.com/hardware/blackhole) [S]. Up to 300 W. — [Tenstorrent cards](https://tenstorrent.com/cards/) [S]. 270 x 111 x 42 mm. — [DeepWiki](https://deepwiki.com/tenstorrent/tenstorrent.github.io/2.2.1-blackhole-processors) [S] (second-hand copy of the maker's page)
- The p150b is the same idea without a fan, for servers with forced air. — [Tenstorrent docs](https://docs.tenstorrent.com/aibs/blackhole/) [S]

**39. FPGA card (a chip that can be rewired by software)**
- AMD Alveo U50: half height, half length, passive, 75 W, 300 to 325 g, one 100 Gbit network cage. — [AMD DS965](https://docs.amd.com/r/en-US/ds965-u50/Product-Details) [P]
- AMD Alveo U55C: one slot, full height, passive, two network cages. — [AMD DS978](https://docs.amd.com/r/en-US/ds978-u55c/Summary) [S]. 4,747 dollars. — [AMD](https://www.amd.com/en/products/accelerators/alveo/u55c/a-u55c-p00g-pq-g.html) [S]

**40. Video encoder card**
- AMD Alveo MA35D: half height, one slot, 50 W limit, about 35 W typical, up to 32 streams at 1080p60. — [CNX Software](https://www.cnx-software.com/2023/04/07/amd-alveo-ma35d-media-accelerator-transcodes-up-to-32-1080p60-av1-streams-in-real-time/) [P]. About 1,394 dollars. — [DigiKey](https://www.digikey.co.uk/en/product-highlight/a/amd-xilinx/alveo-ma35d-accelerator) [S]. Passive. — [AMD DS1010](https://docs.amd.com/r/en-US/ds1010-ma35d/Mechanical-Specifications) [S]

**41. Memory on a card (CXL)**
- Gigabyte AI TOP CXL R5X4: a PCIe x16 card with **four memory slots**, up to 512 GB of DDR5 registered ECC memory, its own fan, circuit board 120 x 254 mm. — [Gigabyte](https://www.gigabyte.com/PC-Accessory/AI-TOP-CXL-R5X4/sp) [S]
- Works in two Gigabyte workstation boards, and on one of them the fourth slot does not support it. — [Gigabyte](https://www.gigabyte.com/eu/PC-Accessory/AI-TOP-CXL-R5X4) [S]
- In the game: probably the best odd new item. The player already fits memory sticks; here they go into a card.

**42. Clock card (satellite receiver and atomic clock)**
- The Time Card was published by Meta as an open design; it turns a normal server into an exact time source. — [Meta Engineering](https://engineering.fb.com/2021/08/11/open-source/time-appliance/) [S]
- It stays within one microsecond for 24 hours after losing the satellites. — [Datacenter Dynamics](https://www.datacenterdynamics.com/en/news/facebook-creates-an-open-source-pci-express-card-that-tells-the-time-to-the-microsecond) [S]
- Timebeat versions: 2,495 pounds with a crystal clock, 6,500 pounds with a rubidium clock. — [Timebeat](https://timebeat.app/hardware/ocp-tap-timecard) [S]
- In the game: needs an aerial cable to a window. "The clock drifts" = the aerial is not connected.

#### Mounts, cables and power adapters

**43. Riser cable**
- AMD's own advice for faults with Gen 4 cards is to take the riser out, fit the card straight in the slot, and use a riser approved for that speed. — [AMD PA-270](https://www.amd.com/en/resources/support-articles/faqs/PA-270.html) [S]
- Users fixed a black screen by setting the slot to Gen 3 in the BIOS. To reach the BIOS they first had to fit a card without the riser. — [SFF forum](https://smallformfactor.net/forum/threads/black-screen-with-xtia-xproto-riser.16477) [S]

**44. Vertical mount kit**
- NZXT PCIe 4.0 kit: 175 mm cable, 89.99 dollars. — [Newegg](https://www.newegg.com/nzxt-model-ab-rh175-b1/p/N82E16814996011) [S]. PCIe 5.0 version: also 175 mm. — [NZXT](https://nzxt.com/blogs/news/meet-the-vertical-gpu-mounting-kit-pcie-5) [S]
- Lian Li: holds cards up to four slots thick; PCIe 5.0 version with a 200 mm cable, 89.99 dollars. — [Memory Express](https://www.MemoryExpress.com/Products/MX00124959), [Adorama](https://www.adorama.com/lian-li-4-slots-vertical-gpu-kit-200-mm-pcie-5-0/p/livg45v4x) [S]

**45. Anti-sag support**
- Simple magnetic or telescopic stands: about 7 to 20 dollars. — [Newegg](https://www.newegg.com/p/1DW-00DH-00073), [Walmart](https://www.walmart.com/ip/GPU-Support-Bracket-Fan-Mount-Graphics-Card-Stand-Dual-Brace-10-120mm-Adjustable-Aluminum-Black/5160057019) [S]
- One version is a small screen as well: Lamptron's stand has a 2.4-inch display with PC readings. — [Tom's Hardware](https://www.tomshardware.com/uk/news/lamptron-creates-gpu-support-with-integrated-24-inch-lcd) [S]

**46. Angled power adapter**
- CableMod 12VHPWR adapters (90 and 180 degrees): about 25,300 recalled in February 2024 after 272 reports of loosening and overheating and at least 74,500 dollars of damage. Owners were told to stop using them. — [US CPSC](https://www.cpsc.gov/Recalls/2024/GPU-Angled-Adapters-Recalled-Due-to-Fire-and-Burn-Hazards-Manufactured-by-CableMod) [S]. The refund was 40 dollars. — [AnandTech](https://at-web1.www.anandtech.com/show/21261/recall-of-cablemod-12vhpwer-adapter-1-percent-failure-rate) [S]
- In the game: a "recalled part" the player should recognise and remove.

**47. Power meter that sits in the plug**
- Thermal Grizzly WireView Pro II: small screen, shows the current in each wire, warns with sound and light. — [KitGuru](https://www.kitguru.net/components/graphic-cards/matthew-wilson/thermal-grizzly-wireview-pro-ii-brings-advanced-monitoring-to-12v-2x6-gpus) [S]. About 120 to 160 euros or dollars depending on version. — [Caseking](https://www.caseking.de/en/thermal-grizzly-wireview-pro-ii-wired-gpu-power-monitor/FSD8-081.html), [NikkTech](https://www.nikktech.com/main/articles/pc-hardware/graphics-cards/16195-thermal-grizzly-wireview-pro-ii-monitoring-device-review?showall=1) [S]. A Noctua edition costs more. — [Guru3D](https://www.guru3d.com/story/thermal-grizzly-and-noctua-launch-quieter-wireview-pro-ii-edition-at-a-staggering-usd-189/) [S]
- In the game: both a shop tool and something to sell.

**48. SSD slot to OCuLink adapter**
- A small board in an SSD slot with a cable to an outside dock. Simple ones could switch a dock on and off, yet the graphics card was never found; one with a signal booster worked. — [Jeff Geerling](https://www.jeffgeerling.com/blog/2025/not-all-oculink-egpu-docks-are-created-equal/) [P]

### Inferences
- Three cards look alike but behave differently, which is good for teaching: 27 (cheap, needs a split slot) against 28 (dear, does not), and 35 (any PC, many cables) against 36 (one maker's boards, header cables).
- 34 and 47 fit best as tools the shop owns.
- The game's `card` type uses a `gives` value (wifi, sound, capture). New values could be: network, drives, ports, remote, helper (AI), clock and memory.

### Gaps
- Hauppauge quadHD: I could not confirm whether one aerial cable feeds all four tuners.
- No measured heat or power found for the Marvell-based 10 Gbit cards (ASUS XG-C100C, TP-Link TX401), only the general claim that people worry about it.
- No power plug or slot thickness found for the CXL card; the maker's page refused my request.
- PCIe slot "exhaust fan" cards, smart network cards (DPU) and security-key cards were not searched.

## What goes wrong with each?

### Takeaway
Most "dead card" cases are not dead cards: the slot is not split, the BIOS setting is off, a second cable is missing, or the riser is too slow. The real physical damage is melted 16-pin plugs, circuit boards cracked by weight, and heat in cards made for servers.

### Cited Findings

**Melted 16-pin plugs (12VHPWR / 12V-2x6)**
- Tests on an RTX 5090 found one wire carrying over 22 A, against a limit of 9.5 A per pin; the report puts the cable at about 150 C. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/rtx-5090-cable-overheats-to-150-degrees-celsius-uneven-current-distribution-likely-the-culprit) [S]. ASUS uses 9.2 A as its warning level. — [ASUS ROG](https://rog.asus.com/us/articles/guides/how-gpu-tweaks-power-detector-alerts-you-to-abnormal-current-on-your-rog-astral-graphics-card) [S]
- Main suspect: the card does not share the current evenly between pins or watch each one. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/nvidias-rtx-5090-power-cables-may-be-doomed-to-burn) [S]
- Not everyone could repeat it: one PC builder tested several supplies and cables without the fault. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/rtx-5090-cable-melting-issues-havent-been-replicated-testers-assess-various-power-supplies-and-cable-types) [S]
- A coloured plug that shows when it is fully in does not prevent it; one still melted. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/msis-secure-yellow-tipped-rtx-5090-12v-2x6-cable-is-still-vulnerable-to-melting-user-report-suggests) [S]. One melted with the card limited to 500 W. — [Guru3D](https://www.guru3d.com/story/geforce-rtx-5090-12v2x6-connector-melts-even-under-a-500w-cap/) [S]

**Sagging and cracked boards**
- One repair shop received 19 RTX 4090 cards at once, most cracked beside the slot's lock tab. Many were called not worth repairing, because the broken lines run through several layers. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/todays-heavy-gpus-continue-to-be-plagued-with-cracking-around-pcie-slots-19-damaged-nvidia-rtx-4090s-most-with-cracked-pcbs-arrive-at-northbridgefix-repair), [TweakTown](https://www.tweaktown.com/news/95011/19-damaged-geforce-rtx-4090s-with-cracked-pcie-slots-fixed-by-professional-repairer/index.html) [S]
- Gigabyte RTX 30 and 40 cards were often named, and a repairer said warranty claims were refused. — [Tom's Hardware](https://www.tomshardware.com/news/gigabyte-rtx-30-rtx-40-series-gpu-pcbs-are-reportedly-cracking) [S]
- Years of sag can also break the solder under memory chips with no visible crack. The advice is a support or a vertical mount. — [Tom's Hardware](https://www.tomshardware.com/news/rtx-2080-ti-dying-from-gpu-sag) [S]

**Leaking heat gel**
- Some early Gigabyte RTX 50 cards had gel creeping out. Gigabyte blamed too much gel, called it harmless, and said the card may be mounted either way. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/gigabyte-addresses-rtx-50-series-thermal-gel-leak-blames-over-application-in-early-production-units) [S]. A later version went back to ordinary pads. — [Tom's Hardware](https://www.tomshardware.com/pc-components/gpus/gigabyte-removes-controversial-leaking-thermal-gel-from-rtx-5070-ti-windforce-v2-company-opts-for-traditional-thermal-pads-with-updated-graphics-card) [S]

**Table: what the customer says, and what is really wrong**

| What the customer says | Real cause | Fix | Kinds | Source |
|---|---|---|---|---|
| "The SSD on my graphics card does not show up" | Slot not split in the BIOS | Set x8/x8 or x8/x4/x4 | 6 | [ASUS](https://www.asus.com/support/faq/1051377/) [P] |
| "It only finds some of my four SSDs" | Board or processor gives too few lanes | Change slot or BIOS, or buy a switch card | 27 | [ASUS](https://www.asus.com/support/faq/1037507/) [P] |
| "My new expensive card does nothing" | Power tongue not fitted, or board has no such slot | Fit it, or remove it and use the 16-pin plug | 5 | [ASUS](https://www.asus.com/us/support/FAQ/1056347/) [P] |
| "PC will not start with my server card" | Above 4G Decoding is off | Switch it on in the BIOS | 8 | [GPU Dojo](https://gpudojo.com/articles/datacenter-gpu-setup-gotchas) [P] |
| "No picture from my used card" | It has no video ports | Add another card or use the processor's graphics | 8, 10 | [GPU Dojo](https://gpudojo.com/articles/datacenter-gpu-setup-gotchas) [P], [TechPowerUp](https://techpowerup.com/gpu-specs/cmp-170hx.c3830) [S] |
| "Fast for a minute, then very slow" | Server card with no forced air | Fan and duct | 8 | [GPU Dojo](https://gpudojo.com/articles/datacenter-gpu-setup-gotchas) [P] |
| "Drives keep vanishing under load" | Controller too hot | Small fan on the heatsink | 25 | [Datacenterdisk](https://datacenterdisk.com/server-parts/hba/lsi-9300-8i) [S] |
| "Black screen since I turned the card upright" | Riser too slow for the slot setting | Set Gen 3, or a better riser | 43, 44 | [AMD](https://www.amd.com/en/resources/support-articles/faqs/PA-270.html), [SFF forum](https://smallformfactor.net/forum/threads/black-screen-with-xtia-xproto-riser.16477) [S] |
| "The outside graphics card is not found" | Plugged in while running, or poor cable or adapter | Correct power-on order; better cable | 19, 48 | [ServeTheHome](https://www.servethehome.com/minisforum-deg1-oculink-egpu-dock-quick-look-amd-nvidia/), [Jeff Geerling](https://www.jeffgeerling.com/blog/2025/not-all-oculink-egpu-docks-are-created-equal/) [P] |
| "No picture through Thunderbolt" | DisplayPort cable missing, or switched off in the BIOS | Connect it, switch it on | 31 | [ASUS](https://www.asus.com/us/support/faq/1056854/) [P] |
| "10 Gbit card runs at 1 Gbit" | Driver missing | Install the driver | 22 | [ServeTheHome readers](https://www.servethehome.com/cheap-10gbe-realtek-rtl8127-nic-review) [P] |

### Inferences
- A **slot setting** on the board (whole or split; Gen 3, 4 or 5; Above 4G on or off) would make kinds 5 to 9, 27, 43 and 48 work as real puzzles with one new rule each. This is the cheapest way to get many new faults.
- A **short bracket** as a small loose part would serve kinds 1, 2, 9, 22, 32, 33, 35 and 36.
- A **second plug that can be forgotten** covers 5, 28, 30, 31, 32, 35 and 36.
- Sag could be a slow fault: heavy card, no support, later a cracked board that cannot be repaired. It gives the support stand (45) a purpose.
- Suggested first choice for the game (my judgement): 1, 4, 5, 6, 8, 11, 13, 15, 19, 21, 22, 25, 27, 31, 34, 35, 37, 41, 42, 44, 45, 47.

### Gaps
- I found no reliable failure **rates** for 16-pin plugs in general, only single reports and the CableMod recall figures.
- I searched for igor's LAB measurements on the melted plugs and found none, so none are quoted.
- "PCIe slot torn off the board" and "bent bracket" are known mistakes, but I found no source in this pass.
- The Tom's Hardware guide on preventing melted plugs did not load fully, so bend distance and seating advice are not quoted.
- Most prices are launch or shop prices from 2023 to 2026 and will have moved. Use them for relative cost only.
