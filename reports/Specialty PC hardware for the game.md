# Add 135 strange new parts to First Boot

Build the list in two steps. **68 items come first and 67 later, 135 in all.** Of these, **75 work with rules the game already has**, and 60 need a new rule. Start with the 39 new models of the first group. They bring server parts, silent parts, tiny cases and odd mice without a change to how the game works. Then add the six rules of the first group (R1, R2, R3, R4, R5, R8). The largest win is R1, “more places on the desk”: one change opens the way for 17 screens, microphones, cameras and other desk things. The best stories come from R4, the healthy part that still does not work. The research found many real cases of it, and the game has almost none. Answer with numbers, for example “all of the first group, without no. 7 and no. 60”.

## Two steps, 135 items, 14 new rules

| Group | Build first: new model | Build first: new rule | Build later: new model | Build later: new rule | All |
|---|---|---|---|---|---|
| Boards, processors, paste and memory | 3 | 2 | 5 | 3 | 13 |
| Graphics and expansion cards | 7 | 4 | 3 | 8 | 22 |
| Cases and small systems | 9 | 1 | 9 | 3 | 22 |
| Servers, network and drives | 3 | 5 | 1 | 4 | 13 |
| Power, cooling, fans and small screens | 7 | 3 | 7 | 0 | 17 |
| Keyboards, keyboard parts and mice | 8 | 3 | 10 | 3 | 24 |
| Screens, sound and other desk things | 1 | 11 | 0 | 7 | 19 |
| For the shop itself | 1 | 0 | 1 | 3 | 5 |
| **All** | **39** | **29** | **36** | **31** | **135** |

The research notes hold about 400 entries, and many kinds appear in more than one file. I merged those, so each real thing counts once.

**New model** means that the rules of the game stay as they are. It is not free: each item still needs its shape, its line in the parts list, and a test. A few cases and kits (no. 19, no. 23, no. 22, no. 90, no. 91) also need a plan of where things sit inside. The two things for the window shelf (no. 68, no. 132) and the keyboard parts go into lists that exist already.

**New rule** means that the game has to learn something: a rule, a fault or a kind of job. Each such item has one main rule, R1 to R14. They are explained after the list.

New parts also turn up by themselves in customers' PCs, because the game puts those together from everything the shop level allows. Very odd parts, such as the server board (no. 1), should be kept out of that, as the game already does with work cards and water parts.

## The first group: build these 68

A name in the “based on” column is a link to its source. ✓ after a link means that a researcher opened the page and read it. No mark means that the fact comes from the short text of a search engine. **Levels and prices are proposals.** Each price was set next to the closest part in `src/parts.js`, not taken from a shop.

| No. | Name in the game | Kind | Based on | What it does in the game | New model or new rule | Level | Price |
|---|---|---|---|---|---|---|---|
| 1 | **Flagstone F3** | Motherboard | [Supermicro H13SSL-N, a server board](https://www.supermicro.com/en/products/motherboard/H13SSL-N) | Holds a Forge chip, and takes only server memory (no. 5). | new model | 8 | $560 |
| 2 | **Kestrel 7 Nap** | Processor | [Intel Core i9-14900T, a 35 W chip](https://www.tomshardware.com/pc-components/cpus/intels-latest-lower-powered-cpus-give-ryzen-rivals-a-run-for-their-money) | Eight cores on 35 W, so it stays cool under a cooler with no fan. | new model | 6 | $360 |
| 3 | **Homesick 32** | Processor | [A used AMD EPYC chip locked to one maker](https://www.servethehome.com/amd-psb-vendor-locks-epyc-cpus-for-enhanced-security-at-a-cost/) ✓ | A healthy used Forge chip that wakes up only in its old maker's board. | new rule R4 | 8 | $540 |
| 4 | **Wax Fruit** | Memory | [Corsair light stick with no memory in it](https://www.corsair.com/explorer/diy-builder/memory/what-is-a-corsair-light-enhancement-kit/) | Looks like memory, glows like memory, holds nothing. | new rule R4 | 4 | $30 |
| 5 | **Ballast 64 GB** | Memory | [Registered server memory (RDIMM)](https://www.corsair.com/uk/en/explorer/diy-builder/memory/dimm-vs-udimm-vs-rdimm-vs-sodimm-vs-cudimm-whats-the-difference/) ✓ | Fits server boards only (no. 1, no. 70). It does not go into an ordinary board. | new model | 8 | $380 |
| 6 | **Pika 20 Quartet** | Graphics card | [ASUS GT710-4H-SL, four screen sockets](https://www.asus.com/motherboards-components/graphics-cards/asus/gt710-4h-sl-2gd5/techspec/) ✓ | Silent, thin, slow and cheap. For letters, tills and shop displays. | new model | 2 | $62 |
| 7 | **Mole 70** | Graphics card | [NVIDIA CMP 170HX, a former mining card](https://techpowerup.com/gpu-specs/cmp-170hx.c3830) | A cheap used card with no screen sockets. It works, and shows nothing. | new rule R4 | 3 | $90 |
| 8 | **Pika 45 Still** | Graphics card | [Palit RTX 3050 KalmX, no fan](https://eu.palit.com/palit/vgapro.php?id=5147) | Makes no noise and needs no power cable. The first card for a silent PC. | new model | 3 | $215 |
| 9 | **Pika 65 Short** | Graphics card | [Gigabyte RTX 5060 Low Profile, 182 mm long](https://www.servethehome.com/gigabyte-geforce-rtx-5060-oc-low-profile-8g-mini-review/) ✓ | The fastest card that goes into the slim Letterbox case (no. 17). | new model | 4 | $330 |
| 10 | **Lynx 70 Slice** | Graphics card | [Galax RTX 5060 Ti, 20 mm thick](https://www.techradar.com/pro/a-20mm-thick-geforce-rtx-5060-ti-graphics-card-just-launched-and-this-single-slot-pro-gpu-is-not-as-expensive-as-you-think) | So thin that it leaves the card slot of a smaller mATX board free. The usual Lynx 70 covers it. | new model | 5 | $520 |
| 11 | **Tiger 85 Timber** | Graphics card | [ASUS ProArt RTX 5080, wood finish](https://press.asus.com/news/press-releases/asus-proart-geforce-rtx-50-series) | The first card with a wood tone, for the Cabin style jobs. | new model | 6 | $820 |
| 12 | **Yak 16 Calf** | Graphics card | [Intel Arc Pro B50, 70 W, no power plug](https://www.techpowerup.com/340632/intel-arc-pro-b50-gpu-arrives-at-usd-349-for-small-form-factor-workstations) | A work card for small office PCs. The power supply needs no spare cable for it. | new model | 7 | $740 |
| 13 | **Packhorse 10** | Expansion card | [Realtek RTL8127, a 10 Gbit network card](https://www.servethehome.com/cheap-10gbe-realtek-rtl8127-nic-review) ✓ | Fast network over a cable. The biggest hole in the card shelf. | new rule R2 | 5 | $65 |
| 14 | **Long Arm** | Expansion card | [Sipeed NanoKVM-PCIe, control from far away](https://www.storagereview.com/review/sipeed-nanokvm-pcie-review) ✓ | Lets the owner see and start a PC from another town. | new rule R2 | 6 | $85 |
| 15 | **Bright Spark** | Expansion card | [MemryX MX3, an AI helper on a stick](https://www.tomshardware.com/tech-industry/artificial-intelligence/memryx-launches-usd149-mx3-m-2-ai-accelerator-module-capable-of-24-tops-compute-power) | Looks exactly like a drive, and is not one. It tells cats from burglars. | new rule R2 | 6 | $150 |
| 16 | **Pigeon Sprint** | Expansion card | [TP-Link Archer TBE550E, Wi-Fi 7](https://www.tp-link.com/us/products/details/archer-tbe550e.html) | Wireless at 5,760 Mbit/s, the step above Pigeon Express. | new model | 8 | $130 |
| 17 | **Letterbox** | Case | [Slim office PCs such as the Dell OptiPlex SFF](https://www.dell.com/support/kbdoc/en-bb/000131591/) | Slim office case. Cards to 185 mm long and 40 mm thick, so only the short ones. | new model | 3 | $75 |
| 18 | **Paper Boat** | Case | [Teenage Engineering computer-1, bent from flat sheet](https://www.tomshardware.com/news/teenage-engineerings-computer-1-flat-pack-pc-case-is-orange-and-very-pricey) | Tiny, orange, folded from thin metal. Short cards and small supplies only. | new model | 5 | $150 |
| 19 | **Baking Tray** | Case | [Supermicro SC505, a rack case 43 mm tall](https://www.supermicro.com/en/products/chassis/Mini-1U/505/SC505-203B) | A flat server case. Coolers to 38 mm, small supplies only, no graphics card. | new model | 6 | $140 |
| 20 | **Birdhouse** | Case | [Cyberwood, a case made of plywood](https://www.trendhunter.com/trends/cyberwood-pc-case) | All wood, not only a wooden front. Small, warm and light. | new model | 6 | $165 |
| 21 | **Larder** | Case | [Jonsbo N5, a cube for twelve drives](https://www.galaxus.de/en/s1/product/jonsbo-n5-atx-e-atx-itx-matx-xl-atx-pc-case-53296768) | A case with a row of drive drawers below and a normal PC above. | new rule R3 | 6 | $190 |
| 22 | **Bottom Drawer** | Case | [SilverStone RM44, a 4U rack case](https://ple.com.au/products/659430/silverstone-rm44-4u-rackmount-case-black) | A full-size PC that lies in a server rack. Coolers to 148 mm. | new model | 7 | $210 |
| 23 | **Trivet** | Case | [Streacom DB4, a cube whose walls are the cooler](https://www.kitguru.net/components/cases/dominic-moass/streacom-db4-fanless-case-review/all/1/) | A kit with no fan at all. Made for chips of about 65 W. A cooler one, such as no. 2, is safer. | new model | 7 | $330 |
| 24 | **Tea Tray** | Small system | [Dell Wyse 5070, a small office box](https://www.parkytowers.me.uk/thin/wyse/5070/) ✓ | A silent little kit for writing and mail. Weak, cheap and never hot. | new model | 1 | $110 |
| 25 | **Purr** | Small system | [Zotac PI430AJ, cooled by chips that shake](https://www.theregister.com/2023/10/20/mini_pc_boasts_slimline_solidstate/) | A palm-size kit with no fan. Thin plates shake fast and push the air. | new model | 6 | $480 |
| 26 | **Pit Pony** | Small system | [Minisforum MS-01, a tiny home server](https://www.servethehome.com/minisforum-ms-01-review-the-10gbe-with-pcie-slot-mini-pc-intel/5/) ✓ | A small, strong kit that stays on day and night, for people who run their own server. | new model | 8 | $690 |
| 27 | **Filing Cabinet** | Server | [Synology DS925+, four drive drawers](https://www.synology.com/en-au/products/DS925%2B) | A file box for a family or an office. Find the red light, swap that drawer, wait. Sold without drives. | new rule R3 | 5 | $480 |
| 28 | **Scarecrow plug** | Network | [A dummy screen plug](https://hackaday.com/?p=787299) | A thumb-size plug. A PC with no screen now believes it has one. | new rule R2 | 3 | $9 |
| 29 | **Roundabout** | Network | [MikroTik CRS305, a small 10 Gbit switch](https://mikrotik.com/product/crs305_1g_4s_in) | Joins several PCs. A fast card behind a slow one stays slow. | new rule R2 | 5 | $130 |
| 30 | **Pencil Case 500** | Power supply | [SilverStone FX500 (Flex ATX)](https://www.anandtech.com/show/16222) | Small enough for flat server cases (no. 19), and very loud: about 50 dB. | new model | 4 | $95 |
| 31 | **Hush 700 Still** | Power supply | [Seasonic Prime Fanless TX-700](https://seasonic.com/prime-fanless-tx/) | A full-size supply with no fan. For the quiet jobs. | new model | 7 | $290 |
| 32 | **Brick 900 Twins** | Power supply | [FSP Twins Pro, two supplies in one](https://www.newegg.com/p/1HU-0095-000R9) | One half dies, the PC runs on, and it beeps. Swap that half with the power on. | new rule R3 | 8 | $420 |
| 33 | **Sandbag strip** | Desk power | [Tripp Lite Protect It! surge strip](https://tripplite.eaton.com/products/power-surge-protectors-explained/) | Takes the hit when lightning strikes. When its green light is out, it is used up. | new rule R8 | 2 | $35 |
| 34 | **Hot Water Bottle** | Desk power | [APC Back-UPS Pro BR1500MS2](https://www.bhphotovideo.com/c/product/1596645-REG/apc_br1500ms2_back_ups_pro_uninterruptible.html) | A battery box. It carries a PC through a power cut, for a few minutes. | new rule R8 | 5 | $240 |
| 35 | **Coaster** | Cooler | [Noctua NH-L9i, 37 mm tall](https://www.noctua.at/en/products/nh-l9i/specifications) | The lowest quiet cooler in the shop. Fits the flat Baking Tray (no. 19). Not for hot chips. | new model | 3 | $48 |
| 36 | **Hairdryer** | Cooler | [Inter-Tech 1U server cooler, 28 mm tall](https://www.galaxus.de/en/s1/product/intertech-sokel-2011-1u-558dba-4-pin-28-mm-cpu-coolers-21357048) | Very low, covers the largest chips, and screams. | new model | 6 | $70 |
| 37 | **Geyser** | Cooler | [IceGiant ProSiphon Elite, a 2 kg cooler](https://www.techspot.com/news/88865-fan-big-cpu-air-coolers-one-weighs-44.html) | Liquid boils inside and moves the heat with no pump. For the largest chips. | new model | 9 | $185 |
| 38 | **Liquorice tube 16** | Water tube | [EK ZMT, black rubber tube](https://www.ekwb.com/?p=1652) | A black tube for soft 16 mm fittings. It hides the coolant, on purpose. | new model | 8 | $24 |
| 39 | **Barrel fan** | Case fan | [Phanteks T30, 30 mm thick](https://techpowerup.com/review/phanteks-t30-120-fan/single-page.html) | The strongest fan in the shop, and not the quietest. | new model | 7 | $45 |
| 40 | **Saluki 2 TB** | Storage | [Crucial T705, a PCIe 5.0 drive](https://lanoc.org/review/storage/crucial-t705-2tb?showall=1) ✓ | Twice the speed of a Whippet, with a tall metal cooler on top. | new model | 9 | $330 |
| 41 | **Pantry 2 TB** | Big drive | [Samsung 870 EVO, a flat SATA drive](https://www.techpowerup.com/forums/goto/post?id=5516126) | Extra space with no noise at all. The everyday upgrade that the shop lacks. | new model | 3 | $115 |
| 42 | **Roof Tile 8 TB** | Big drive | [WD Red WD40EFAX (tracks overlap like tiles)](https://www.servethehome.com/wd-red-smr-vs-cmr-tested-avoid-red-smr/2/) ✓ | A cheap drive that is fine alone, and painfully slow in a team. | new rule R3 | 5 | $105 |
| 43 | **Cuckoo's Egg 14 TB** | Big drive | [A drive taken out of a USB box](https://www.tomshardware.com/news/hdd-sata-power-disable-feature,36146.html) | A healthy drive that will not spin, until one pin is covered with tape. | new rule R4 | 5 | $170 |
| 44 | **Cellar 30 TB** | Big drive | [Seagate Exos M 30 TB](https://www.tomshardware.com/pc-components/hdds/seagate-exos-m-30tb-hdd-review) | The largest drive in the shop, filled with helium gas. | new model | 10 | $620 |
| 45 | **Doorbell 3** | Keyboard | [DOIO KB03, three keys and a knob](https://keeb-finder.com/keyboards/doio-kb03-01k-macro-keyboard-3-keys-1-knob-macro-pad) | The smallest keyboard. A cheap first build on the keyboard mat. | new model | 2 | $30 |
| 46 | **Reading Glasses 104** | Keyboard | [Keys-U-See, large print keys](https://www.schoolhealth.com/keys-u-see-large-print-keyboards) | Large letters, for a customer who cannot find the letters any more. | new rule R5 | 2 | $52 |
| 47 | **Sardine 96** | Keyboard | [Keychron Q5, 100 keys pushed together](https://rtings.com/keyboard/reviews/keychron/q5) | A new size: the number pad stays, and the gaps go. | new model | 4 | $120 |
| 48 | **Washing-Up 104** | Keyboard | [Man & Machine Really Cool, a sealed keyboard](https://www.cdw.com/product/man-machine-really-cool-medical-grade-washable-disinfectable-keyboa/3380233) | Goes in the sink. A lock key makes it deaf while you wipe it. | new rule R5 | 4 | $140 |
| 49 | **Swallowtail** | Keyboard | [Keychron Q8, two angled halves in one body](https://appleinsider.com/articles/22/10/10/keychron-q8-review-an-alice-layout-mechanical-keyboard-open-to-customization) | A new size, split like a tail. It has two B keys. | new model | 6 | $190 |
| 50 | **Acorn Escape key** | Keyboard part | [Handmade resin keys, for example Jelly Key](https://www.jellykey.com/artisan-keycaps/) | One pretty key for the corner. An extra to tick when you build a keyboard. | new model | 3 | $35 |
| 51 | **Southpaw** | Mouse | [Logitech Lift Left](https://www.bhphotovideo.com/c/product/1699707-REG/logitech_910_006467_lift_vertical_left_handed.html) | Upright, and for the left hand. Most of the shelf is wrong for this customer. | new rule R5 | 4 | $68 |
| 52 | **Billiard** | Mouse | [Kensington Expert Mouse, a 55 mm ball](https://www.engadget.com/2019/10/20/the-best-trackballs/) | A large ball in the middle. Works for either hand. | new model | 5 | $88 |
| 53 | **Rolling Pin** | Mouse | [Contour RollerMouse Red, a rolling bar](https://www.shi.com/product/48305747/Contour-RollerMouse-Red) | A bar in front of the keyboard, rolled with the thumbs. Kind to the shoulder. | new model | 6 | $240 |
| 54 | **Mayfly** | Mouse | [Zaunkoenig M3K, 24 g](https://www.eloshapes.com/mouse/compare?p=zaunkoenig-m3k) | Half the weight of the lightest mouse in the shop. | new model | 7 | $170 |
| 55 | **Placebo** | Mouse | [Logitech G Pro X2 Superstrike](https://www.logitechg.com/en-my/products/gaming-mice/pro-x2-superstrike-mouse.html) | It has no click switches. It shakes your finger instead. Switched off, it feels dead. | new model | 8 | $175 |
| 56 | **Cheekbone** | Headphones | [Shokz OpenComm2, sound through the bone](https://uk.shokz.com/products/opencomm2uc2025upgrade) | 35 g, with a microphone. The ears stay open, so you hear the door. | new model | 5 | $165 |
| 57 | **Parlour box** | Sound | [Focusrite Scarlett 2i2, a sound box](https://us.focusrite.com/usb-audio-interface/scarlett/scarlett-2i2) | Makes a studio microphone loud enough. It has one button that people forget. | new rule R1 | 5 | $200 |
| 58 | **Potato Masher** | Sound | [Shure SM7B, a studio microphone](https://www.shure.com/en-US/insights/sm7b-or-sm7db-which-microphone-is-right-for-you) | A voice like the radio. Alone it only whispers: it needs the Parlour box (no. 57). | new rule R1 | 6 | $340 |
| 59 | **Tall Order 28** | Screen | [LG DualUp 28MQ780, nearly square and tall](https://www.lg.com/us/press-release/lg-announces-pricing-and-availability-of-new-dualup-monitor-28mq780) | Shows a whole long page at once. For writers and programmers. | new rule R1 | 6 | $620 |
| 60 | **Newsprint 25** | Screen | [Dasung Paperlike 253, e-paper](https://www.tomshardware.com/news/dasung-paperlike-253-available) | A grey screen that does not glow. Good to read, hopeless for films. | new rule R1 | 8 | $1,500 |
| 61 | **Panorama 49** | Screen | [Samsung Odyssey OLED G9, 49 inch](https://www.bhphotovideo.com/c/product/1852795-REG/samsung_ls49dg956snxgo_odyssey_qd_oled_g9_g95sd.html) | Two screens wide. Wants a strong graphics card and a strong arm (no. 65). | new rule R1 | 9 | $1,250 |
| 62 | **Luggage Tag** | Desk | [Rollo X1038, a label printer with no ink](https://www.shipstation.com/blog/brother-ql-1100) | Prints parcel labels with heat, for customers who sell from home. | new rule R1 | 4 | $190 |
| 63 | **Advent Calendar** | Desk | [Elgato Stream Deck MK.2, keys with pictures](https://www.mwave.com.au/products/elgato-stream-deck-mk2-ac46375) | Fifteen little screens to press. For streamers, and for people with habits. | new rule R1 | 6 | $155 |
| 64 | **Doorknob** | Desk | [3Dconnexion SpaceMouse Compact](https://3dconnexion.com/us/product/spacemouse-compact/) | Turns a 3D model with the other hand. Goes beside the mouse, not in its place. | new rule R1 | 6 | $165 |
| 65 | **Heron arm** | Desk | [Ergotron HX, holds 9 to 19 kg](https://res.cloudinary.com/iwh/image/upload/q_auto,g_center/assets/1/26/Ergotron_HX_Desk_Monitor_Arm_Data_Sheet.pdf) | Holds a screen in the air. Too heavy and it bows, too light and it floats up. | new rule R1 | 6 | $260 |
| 66 | **Keyhole 4K** | Desk | [Razer Kiyo Pro Ultra, a webcam](https://www.techradar.com/reviews/razer-kiyo-pro-ultra-review-made-for-streamers-tempting-for-everyone-else) | A very good camera with a little slider in front of the lens. | new rule R1 | 6 | $280 |
| 67 | **Pontoon** | Desk | [CalDigit TS5 Plus, a dock with 20 ports](https://9to5mac.com/2025/06/07/caldigit-ts5-plus-review-thunderbolt-5-dock-20-ports-the-best-dock-for-mac-video) | One cable to the laptop, and everything else into the dock. | new rule R1 | 7 | $420 |
| 68 | **Lido fan** | Window shelf | [Noctua NV-FS1, a desk fan made of a PC fan](https://noctua.at/en/nv-fs1/specification) | A desk fan built from a case fan. For the shelf in the shop window. | new model | 2 | $45 |

## The second group: these 67 can wait

Most of these are as good as the first ones. They wait because they need more drawing, a larger rule, or a customer who comes late in the game.

| No. | Name in the game | Kind | Based on | What it does in the game | New model or new rule | Level | Price |
|---|---|---|---|---|---|---|---|
| 69 | **Wallflower V2** | Motherboard | [MSI Project Zero, all plugs on the back](https://www.tomshardware.com/pc-components/motherboards/i-built-a-pc-with-msis-project-zero-motherboard-moving-all-the-ports-to-the-back-for-a-cleaner-quicker-build-with-better-airflow) | No cable can be seen from the front. It needs a case with holes (no. 94). | new rule R9 | 7 | $260 |
| 70 | **Pergola A1** | Motherboard | [ASRock Rack ALTRAD8UD, for an ARM chip](https://www.servethehome.com/asrock-rack-altrad8ud-1l2t-review-this-is-the-ampere-arm-motherboard-you-want/) ✓ | The only board for the Orchard chip (no. 72). Takes server memory. | new model | 9 | $650 |
| 71 | **Kestrel 9 Ledger** | Processor | [AMD EPYC 4004, a server chip for everyday boards](https://www.tomshardware.com/pc-components/cpus/amd-unveils-epyc-4004-cpus-am5-gets-server-grade-processors) | Sixteen cores for a small office server, on an ordinary Perch board. | new model | 8 | $660 |
| 72 | **Orchard 80** | Processor | [Ampere Altra, an ARM chip with up to 128 cores](https://www.newegg.com/p/N82E16813140134) | Eighty small cores. Slow at games, tireless at everything else. | new model | 9 | $1,100 |
| 73 | **Kestrel 9 Cache** | Processor | [AMD Ryzen 9 9950X3D2, extra fast memory inside](https://www.tomshardware.com/pc-components/cpus/amd-makes-the-flagship-ryzen-9-9950x3d2-official-first-dual-cache-x3d-cpu-arrives-in-april-with-208mb-cache-200w-tdp-promising-modest-performance-gains) | For games and for work, and dear for what it adds. | new model | 10 | $940 |
| 74 | **Forge 96** | Processor | [AMD Threadripper PRO 9995WX, 96 cores](https://hothardware.com/news/amd-confirms-ryzen-threadripper-pro-9000wx-pricing) | The top chip, at 350 W. Hard to cool, and hard to pay for. | new model | 10 | $4,200 |
| 75 | **Butter Pad** | Processor paste | [Honeywell PTM7950, a pad that melts](https://www.igorslab.de/en/mythos-phase-change-and-burn-in-example-measurement-with-the-honeywell-ptm7950/1/) | Goes on in place of paste. It has to get warm once before it works. | new rule R10 | 4 | $18 |
| 76 | **Mirror Drop** | Processor paste | [Thermal Grizzly Conductonaut, liquid metal](https://www.newegg.com/p/2MB-0048-000J7) | The coldest choice. Never on aluminium: it eats it. | new rule R10 | 8 | $28 |
| 77 | **Lynx 65 Pouch** | Graphics card | [ASUS Dual RTX 4060 Ti SSD, holds a drive](https://www.asus.com/support/faq/1051377/) ✓ | A card with a pocket for a drive. | new rule R7 | 5 | $380 |
| 78 | **Lynx 70 Lilac** | Graphics card | [Yeston Sakura RX 9070 XT, a scented card](https://www.tomshardware.com/pc-components/gpus/this-scent-dispensing-rx-9070-assures-at-least-one-gpu-launch-this-year-doesnt-stink) | A violet card that smells of flowers. Is that smell the card, or a fire? | new model | 5 | $500 |
| 79 | **Lynx 80 Snap** | Graphics card | [XFX Quicksilver RX 9070 XT, magnetic fans](https://www.thefpsreview.com/?p=138150) ✓ | Its fans click on with magnets. A new look first, real snapping by hand later. | new model | 6 | $700 |
| 80 | **Ox 24** | Graphics card | [NVIDIA Tesla P40, a server card with no fan](https://images.nvidia.com/content/pdf/tesla/Tesla-P40-Product-Brief.pdf) ✓ | Strong and cheap. It has no fan and no screen socket, so it cooks alone. | new rule R13 | 7 | $280 |
| 81 | **Tiger 95 Portrait** | Graphics card | [Colorful iGame RTX 5080 Vulcan, with a screen](https://techpowerup.com/review/colorful-geforce-rtx-5080-vulcan-oc/single-page.html) | A small lit picture on the edge of the card. For showpieces. | new model | 9 | $1,520 |
| 82 | **Yak 48 Twins** | Graphics card | [Maxsun Arc Pro B60 Dual, two chips](https://www.techpowerup.com/336966/maxsun-arc-pro-b60-dual-48gb-graphics-card-hands-on) | Two chips on one card. With the wrong setting, half of it is missing. | new rule R7 | 9 | $2,100 |
| 83 | **Coat Rack** | Expansion card | [StarTech PEXUSB3S4V, four more USB sockets](https://www.mouser.com/datasheet/3/6177/1/pexusb3s4v_datasheet.pdf) | Four USB sockets, and one power plug that people leave empty. | new rule R2 | 3 | $38 |
| 84 | **Egg Box 4** | Expansion card | [ASUS Hyper M.2 x16 Gen5, four drives on a card](https://www.asus.com/us/motherboards-components/motherboards/accessories/hyper-m-2-x16-gen5-card/techspec/) ✓ | Holds four drives. With the wrong setting the PC sees only one. | new rule R7 | 7 | $95 |
| 85 | **Piglet 8** | Expansion card | [Broadcom 9300-8i, a card for eight drives](https://datacenterdisk.com/server-parts/hba/lsi-9300-8i) | Feeds eight drives. When it gets hot they vanish one by one. | new rule R3 | 7 | $190 |
| 86 | **Weathervane** | Expansion card | [ASUS ThunderboltEX 5, needs four cables](https://www.asus.com/us/support/faq/1056854/) ✓ | One socket for everything, four cables to forget. | new rule R2 | 8 | $150 |
| 87 | **Attic card** | Expansion card | [Gigabyte AI TOP CXL R5X4, memory on a card](https://www.gigabyte.com/PC-Accessory/AI-TOP-CXL-R5X4/sp) | Four memory slots on a card, for when the board is full. | new rule R2 | 10 | $950 |
| 88 | **Bookshelf** | Case | [Cooler Master Qube 500 Flatpack](https://www.techradar.com/computing/computing-components/cooler-master-qube-500-flatpack) | A cheap full-size case sold flat in a box. In the game it comes ready built. | new model | 2 | $80 |
| 89 | **Sandcastle** | Case | [Epsilon 570, a 3D-printed case](https://www.printables.com/model/811863-epsilon-570-v2-477l-itx-pc-case-low-profile-gpu) | Tiny and home-made, with room for one short card. | new model | 4 | $60 |
| 90 | **Aquarium** | Case | [Lian Li O11 Dynamic EVO, two glass sides](https://www.bhphotovideo.com/c/product/1690347-REG/lian_li_o11dex_o11_dynamic_evo_atx.html) | Glass on two sides, and the ugly parts hidden behind the board. | new model | 6 | $195 |
| 91 | **Picture Frame** | Case | [Thermaltake Core P3, hangs on a wall](https://www.memoryexpress.com/Products/MX00124775) | A flat case for the wall. Very airy, and dust loves it. | new model | 7 | $170 |
| 92 | **Bandstand** | Case | [Thermaltake The Tower 300, eight sides](https://www.MemoryExpress.com/Products/MX00129241) | A tall show case with glass on three sides, for mATX boards. | new model | 7 | $180 |
| 93 | **Goldfish Bowl** | Case | [Montech King 95 Pro, curved glass](https://techpowerup.com/review/montech-king-95-pro) | One bent sheet of glass with no corner post. | new model | 7 | $185 |
| 94 | **Backstairs** | Case | [Corsair 2500X and 6500X, cases for such boards](https://www.corsair.com/explorer/diy-builder/cases/how-corsair-is-adapting-to-reverse-motherboards-with-the-2500dx-and-6500dx-cases/) | The case with the holes. Ordinary boards fit in it too. | new rule R9 | 7 | $185 |
| 95 | **Windmill** | Case | [Fractal Torrent, giant front fans](https://www.tomshardware.com/reviews/fractal-design-torrent-review) | The best air in the shop, from two huge fans of its own. | new model | 8 | $215 |
| 96 | **Lunch Tin** | Small system | [OnLogic Karbon 520, a tough box PC](https://linuxgizmos.com/onlogic-karbon-521-rugged-industrial-pc-powered-by-intel-core-ultra/) | A metal kit with fins and no fan, for vans and workshops. | new model | 6 | $420 |
| 97 | **Footstool** | Small system | [Valve Steam Machine (2026), a living-room cube](https://www.geeky-gadgets.com/valve-steam-machine-teardown/) ✓ | A cube kit that plays light games on the television. | new model | 7 | $760 |
| 98 | **Dovecote** | Small system | [Framework Desktop, memory soldered on](https://frame.work/desktop.html?tab=specs) | Plays games with no card. The memory can never be changed. | new rule R12 | 9 | $1,350 |
| 99 | **Beehive** | Small system | [NVIDIA DGX Spark, an AI box](https://docs.nvidia.com/dgx/dgx-spark/hardware.html) | A golden cube that thinks. The shop can only do dust, paste and drive. | new rule R12 | 10 | $2,600 |
| 100 | **Hen House** | Server | [Turing Pi 2.5, four computers on one board](https://turingpi.com/product/turing-pi-2/) | Four tiny computers on one small board. Find the one that sleeps. | new rule R14 | 8 | $390 |
| 101 | **Ribbon Drawer** | Server | [LTO-9 tape drive](https://www.dell.com/support/kbdoc/en-us/000191878/a-new-piece-of-lto9-media-may-take-longer-than-expected-to-become-ready) | Puts 18 TB on a tape. The first tape takes up to two hours to wake up. | new rule R3 | 9 | $2,400 |
| 102 | **Dumb Waiter** | Server | [Supermicro 2U server, twelve drives](https://www.supermicro.com/en/products/system/ultra/2u/sys-620u-tnr?mlg=0) | A real rack server. The lid slides off and most things lift out by a handle. | new rule R3 | 10 | $2,800 |
| 103 | **Brick T 300** | Power supply | [be quiet! TFX Power 3, long and thin](https://www.bequiet.com/en-at/products/tfx-power-3-300w-gold) | A quiet little supply for slim office cases such as no. 17. | new model | 2 | $50 |
| 104 | **Sliver 500** | Power supply | [HDPLEX 500 W GaN, 55 mm wide](https://hdplex.com/hdplex-500w-gan-aio-atx-power-supply.html) ✓ | Tiny and nearly silent. For the smallest cases. | new model | 7 | $185 |
| 105 | **Brick S 1200** | Power supply | [SilverStone Extreme 1200R (SFX-L)](https://www.kitguru.net/components/power-supplies/zardon/silverstone-extreme-1200r-platinum-psu-review/all/1/) | For a small case with a giant card and chips tuned to run faster. | new model | 10 | $340 |
| 106 | **Thermometer Tower** | Cooler | [Thermalright Phantom Spirit 120 Digital](https://www.techpowerup.com/340586/thermalright-launches-phantom-spirit-120-digital-cpu-cooler-series) | A good air cooler with its own temperature on the front. | new model | 4 | $95 |
| 107 | **Drift 240 Portrait** | Cooler | [HYTE THICC Q60, a cooler with a 5 inch screen](https://hyte.com/store/q60) | Strong for its size, with a picture on the pump. | new model | 8 | $270 |
| 108 | **Somersault fan** | Case fan | [Lian Li TL reverse fan](https://lian-li.com/product/uni-fan-tl-wireless/) ✓ | Blows the other way, so the pretty side faces the room. A little weaker. | new model | 5 | $34 |
| 109 | **Noticeboard** | Small screen | [Lian Li 8.8 inch screen](https://www.techpowerup.com/341163/lian-li-launches-8-8-universal-screen-with-flexible-mounting-solution) | A long, low screen for the back wall. Too wide for the smallest cases. | new model | 8 | $175 |
| 110 | **Pug 2 TB** | Storage | [Crucial P310, a drive 30 mm long](https://www.servethehome.com/crucial-p310-review-a-tiny-2tb-m-2-2230-nvme-ssd/) | The shortest drive in the shop, made for tiny PCs. | new model | 4 | $215 |
| 111 | **Fishbone 4 TB** | Storage | [E1.S "ruler" server drive](https://www.servethehome.com/adt-r27c-bk3-edsff-e1-s-and-e3-s-to-pcie-slot-review/2/) ✓ | A long drive with fins. Fast, until nothing blows on it. | new rule R13 | 9 | $620 |
| 112 | **Road Map** | Keyboard | [iClever BK08, folds in three](https://rtings.com/keyboard/reviews/iclever/tri-folding-keyboard-bk08) | Folds up like a map, for a coat pocket. | new model | 3 | $42 |
| 113 | **Pancake 75** | Keyboard | [NuPhy Air75 V3, a very flat keyboard](https://nuphy.com/collections/all/products/nuphy-air75-v3) | Thin as a laptop. Only its own flat switches fit. | new rule R11 | 4 | $130 |
| 114 | **Shopkeeper 127** | Keyboard | [Cherry G86-71411, a till keyboard](https://www.cdw.ca/product/cherry-lpos-g86-71411-pos-keyboard/2207653) | 127 keys with paper labels under clear caps. One of them says tea. | new rule R5 | 5 | $175 |
| 115 | **Lodestone 60** | Keyboard | [Wooting 60HE v2, magnets in the keys](https://wooting.io/wooting-60he-v2) ✓ | You choose how deep a key must go. Too shallow, and it types by itself. | new rule R11 | 5 | $185 |
| 116 | **Wishbone** | Keyboard | [ZSA Voyager, two separate halves](https://www.zsa.io/voyager) ✓ | Two halves joined by one cable, each where the hand wants it. | new model | 6 | $260 |
| 117 | **Cradle** | Keyboard | [Kinesis Advantage360, keys in two bowls](https://kinesis-ergo.com/keyboards/advantage360/) ✓ | The keys lie in two bowls. Odd for a week, then hard to leave. | new model | 8 | $390 |
| 118 | **Telephone Cord** | Keyboard part | [Keychron coiled cable](https://www.keychron.com/products/keychron-custom-coiled-cable?page=27) | A curly cable in the colour of the keys. An extra in the builder. | new model | 3 | $18 |
| 119 | **Soap plate** | Keyboard part | [POM plate, a soft plastic](https://keebsforall.com/blogs/mechanical-keyboards-101/how-plate-materials-affect-typing-feel) | A soft plate that makes a deep sound. | new model | 4 | $22 |
| 120 | **Trampoline mount** | Keyboard part | [Leaf spring mount](https://akkogear.eu/blogs/news/keyboard-mounting-style) | A third way to hang the plate: on thin metal springs. | new model | 4 | $40 |
| 121 | **Teacup caps** | Keyboard part | [Cerakey ceramic keycaps](https://the-gadgeteer.com/2024/03/22/cerakey-ceramic-keycap-set-review-slick-look-thock-sound/) | Smooth, heavy, breakable keys that sound like china. | new model | 7 | $130 |
| 122 | **Paving Slab case** | Keyboard part | [Keychron K2 HE Concrete Edition](https://www.techradar.com/computing/keyboards/keychron-k2-he-concrete-edition) | A keyboard case of concrete. It does not ring, and it does not move. | new model | 7 | $140 |
| 123 | **Curtain Ring** | Mouse | [Finger ring mice with no maker's name](https://www.newegg.com/p/3C6-0688-01572) | A 30 g mouse worn on a finger. For the sofa. | new model | 2 | $18 |
| 124 | **Butter Dish** | Mouse | [ProtoArc T1, a touchpad for the desk](https://protoarc.com/products/t1-wired-trackpad-for-windows) | A flat pad in place of a mouse. Quiet, and easy on the wrist. | new model | 4 | $45 |
| 125 | **Salt and Pepper** | Sound | [IK Multimedia iLoud Micro Monitor Pro](https://www.soundonsound.com/news/ik-multimedia-launch-iloud-micro-monitor-pro) | Two small speakers that listen to the room and tune themselves. | new rule R1 | 7 | $480 |
| 126 | **Place Mat 16** | Screen | [ASUS ZenScreen, picture and power in one cable](https://www.asus.com/za/support/FAQ/1012723) | A screen to carry. Two sockets look the same, and only one gives a picture. | new rule R1 | 5 | $190 |
| 127 | **Opera Glasses** | Screen | [XREAL One Pro, screen glasses of 87 g](https://www.tomshardware.com/peripherals/wearable-tech/xreal-one-pro-review) | A big screen on the nose. For people with no desk at all. | new rule R1 | 9 | $620 |
| 128 | **Hammock 45** | Screen | [Corsair Xeneon Flex, bends by hand](https://www.techradar.com/reviews/corsair-xeneon-flex) | Flat for work, curved for games. You bend it yourself. | new rule R1 | 10 | $1,650 |
| 129 | **Patchwork** | Desk | [Xbox Adaptive Controller](https://www.xbox.com/en-us/accessories/controllers/xbox-adaptive-controller) | Big buttons, laid out for one person's reach. | new rule R1 | 6 | $110 |
| 130 | **Caravan dock** | Desk | [Minisforum DEG1, a graphics card outside the PC](https://www.servethehome.com/minisforum-deg1-oculink-egpu-dock-quick-look-amd-nvidia/) ✓ | Gives a mini PC a big graphics card. The order of switching on matters. | new rule R14 | 7 | $110 |
| 131 | **Nosy Neighbour** | Desk | [OBSBOT Tiny 3, a camera that follows you](https://www.streamtechreviews.com/blog/tiny3-link2-pro) | A camera on a motor. It follows whoever moves, the cat included. | new rule R1 | 7 | $290 |
| 132 | **Spice Rack** | Window shelf | [DeskPi RackMate T1, a tiny server rack](https://www.cnx-software.com/2024/08/22/deskpi-rackmate-t1-u8-desktop-rack-designed-for-raspberry-pi-nvidia-jetson-mini-itx-motherboards/) | A half-size server rack for the shelf in the window. | new model | 5 | $150 |
| 133 | **Double Boiler** | Shop tool | [StarTech drive copier with two bays](https://www.cdw.com/product/startech-standalone-dual-bay-m.2-sata-nvme-duplicator-eraser-hdd-ssd-clone/6673233) | Copies one drive to another. Swap the two and the good one is gone. | new rule R6 | 4 | $450 |
| 134 | **Cat's Eyes** | Shop tool | [InfiRay P2 Pro, a heat camera](https://www.notebookcheck.net/InfiRay-P2-smartphone-infrared-camera-review-Tiny-even-with-a-macro-lens.747278.0.html) | Shows an open PC in the colours of heat: dry paste, still fans, hot drives. | new rule R6 | 6 | $650 |
| 135 | **Smelling Salts** | Shop tool | [CH341A chip programmer](https://github.com/OpenIPC/wiki/blob/master/en/hardware-programmer-ch341a-voltage-fix.md) | Wakes a board that died during an update. No new board needed. | new rule R6 | 7 | $700 |

## Six rules carry most of the new items

I looked in the code of the game for each rule before calling it new. None of the 14 is there today. The rules with the most items come first. “My guess at the work” is only a guess from reading the code.

| Rule | What it changes | Items | Numbers | My guess at the work |
|---|---|---|---|---|
| **R1. More places on the desk** | Today the shop sells three things for the desk: a keyboard, a mouse and headphones. This rule adds places for a screen, a microphone, a camera and other desk things. The job in which somebody asks for things for their desk already exists, so each new thing only needs a wish or two of its own. | 17 | first: 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67; later: 125, 126, 127, 128, 129, 131 | small for the rule itself; medium with the faults of the sound things and the arm |
| **R2. New things a card can bring** | Today a card brings wireless, sound or video capture. This rule adds wired network speed, help from far away, more sockets, an AI helper and extra memory. The game already knows a card that is dead, crooked or not plugged in, so those faults come free. The switch (no. 29) and the dummy plug (no. 28) belong to the same jobs. | 8 | first: 13, 14, 15, 28, 29; later: 83, 86, 87 | small for the network; medium for the rest |
| **R3. Parts that work as a team, and a swap with the power on** | Today a PC has one main drive and one big drive, and it switches off as soon as you touch the inside. This rule lets several drives hold the same files, so one may die and nothing is lost. You pull out the one with the red light while the machine runs. Pull the wrong one, and the files are gone. | 7 | first: 21, 27, 32, 42; later: 85, 101, 102 | large |
| **R4. A healthy part that still does not work** | Today a part does not fit at all, or it is broken. This rule adds a third kind: it fits, it is healthy, and it is still wrong here. The clue is on the part itself, on a label, a pin or a missing socket, so the player has to look closely. | 4 | first: 3, 4, 7, 43 | medium |
| **R5. More wishes for keyboards and mice** | The desk job knows 13 wishes today, such as “quiet” or “light”. This rule adds a few: for the left hand, with large letters, washable, and for a till. It is a few lines in a list that exists, plus the letters from customers. | 4 | first: 46, 48, 51; later: 114 | small |
| **R6. New tools with a job of their own** | The shop already has gear that brings in its own jobs, such as the soldering station and the rescue rig. Each new tool needs its own small hand game, so take them one at a time. Leave out tools that only name the broken part, because the Part tester does that already. | 3 | later: 133, 134, 135 | large |
| **R7. Settings of the board** | Today a board has no settings. This rule adds one page with a few switches, above all “share one long slot between several drives or chips”. When the switch is wrong, only part of the card is seen, although every part is healthy. | 3 | later: 77, 82, 84 | medium |
| **R8. What stands between the wall and the PC** | The game already has a day with a power cut and a day after a storm. A battery box would keep the bench and customers’ PCs running for a few minutes, and a surge strip would save a PC from the storm. Both wear out and have to be replaced. | 2 | first: 33, 34 | small |
| **R9. A board and a case made for each other** | Today any board that is small enough fits any case. This rule adds boards with all plugs on the back. They need a case with holes behind the board, while such a case takes ordinary boards too. The game calls Veil and Perch White “clean-front” boards, but that is only their look. | 2 | later: 69, 94 | medium |
| **R10. Different kinds of paste** | Today paste is there or not. This rule adds a pad that must get warm once before it works, and liquid metal that ruins aluminium. The game already knows which water blocks are aluminium. | 2 | later: 75, 76 | small |
| **R11. Keys that do not swap** | Today every switch fits every keyboard. This rule adds two families, magnetic and flat, that only fit their own boards. Magnetic keys also need a setting for how deep you press. | 2 | later: 113, 115 | small |
| **R12. Memory that is part of the board** | In the mini PC kits the board, and in some the chip, already stay in place for ever. This rule does the same for memory. The customer who asks for more has to hear “no”, or buy another machine. | 2 | later: 98, 99 | small |
| **R13. Parts that need a breeze of their own** | Today only the processor can get so hot that the PC stops. This rule gives some cards and drives a need for moving air. With no fan near them they run well for a minute and then slow down. The cure is a fan, not a new part. | 2 | later: 80, 111 | medium |
| **R14. Something outside the box, or more than one PC in it** | Today one job is one PC. The dock (no. 130) puts the graphics card outside, and it only works when things are switched on in the right order. The four-in-one board (no. 100) is one box with four small computers, and only one of them is ill. | 2 | later: 100, 130 | large |

Some items would touch a second rule. The server graphics card (no. 80) also has no screen socket, like no. 7. The card for eight drives (no. 85) also gets too hot, like the parts under R13. The AI helper (no. 15) also fools people by its looks, like the parts under R4.

## Fifteen jobs where nothing is really broken

These are the best stories in the research. In all of them the part is healthy, and the cure is to look, to know or to wait. The game has only a few such faults today, for example wireless that is switched off or a card that is not pushed all the way in. The customer's words are mine, and the evidence is real.

| The customer says | What is really wrong | Items | The real evidence |
|---|---|---|---|
| “I put in two sticks of memory. The PC only counts one.” | One of them only has lights in it. | no. 4 | [Corsair](https://www.corsair.com/us/en/p/pc-components-accessories/cmhlekit2-d5/vengeance-rgb-ddr5-light-enhancement-kit-black-cmhlekit2-d5) sells such light sticks with no memory, and says a real set is still needed. |
| “This drive works in its box, but not in my PC.” | A new kind of drive reads one power pin as “stay asleep”. A strip of tape over that pin wakes it. | no. 43 | [Tom’s Hardware](https://www.tomshardware.com/news/hdd-sata-power-disable-feature,36146.html), and [Unraid users](https://forums.unraid.net/topic/84038-so-your-new-sas-or-sata-drive-wont-start-spin-up/) ✓ who tried the tape. |
| “My file box has been repairing itself for days.” | The new drive is healthy, but of the wrong kind. | no. 42 in no. 27 | In [one test](https://www.servethehome.com/wd-red-smr-vs-cmr-tested-avoid-red-smr/2/) ✓ normal drives were done in under 17 hours. The wrong kind took nearly 230. |
| “I bought a good used chip. Nothing happens.” | The chip is locked for ever to the maker of its first board. | no. 3 | [ServeTheHome](https://www.servethehome.com/amd-psb-vendor-locks-epyc-cpus-for-enhanced-security-at-a-cost/) ✓ explains the lock in some Dell servers. |
| “My cheap graphics card is dead.” | It has no screen sockets. It was made for mining coins. | no. 7 | The [data page](https://techpowerup.com/gpu-specs/cmp-170hx.c3830) of a real mining card lists no outputs. |
| “Three of my four new drives are dead.” | None is. The board was not told to share the slot. | no. 84 | [ASUS](https://www.asus.com/support/faq/1037507/) ✓ and [a dealer’s guide](https://datacenterdisk.com/questions/pcie-bifurcation-not-detecting-all-nvme-drives) ✓. |
| “The tape machine is stuck. It has said c for an hour.” | It is measuring a new tape. The right repair is to wait. | no. 101 | [Dell](https://www.dell.com/support/kbdoc/en-us/000191878/a-new-piece-of-lto9-media-may-take-longer-than-expected-to-become-ready): about 40 minutes on average, some up to two hours. |
| “My battery box did nothing in the power cut.” | The PC was in one of the sockets that have no battery behind them. | no. 34 | [APC](https://www.se.com/ca/en/faqs/FA158811/) describes this mistake. |
| “My expensive microphone only whispers.” | This kind needs a strong amplifier in front of it. | no. 58 and no. 57 | [Shure](https://www.shure.com/en-US/insights/sm7b-or-sm7db-which-microphone-is-right-for-you) asks for about 60 dB of extra strength. |
| “My camera shows black.” | The little slider in front of the lens is shut. | no. 66 | [Microsoft](https://support.microsoft.com/office/32adb016-b29c-a928-0073-53d31da0dad5) lists the slider among the causes. |
| “You put in that card, and now my power button is dead.” | The card sits between the button and the board. The second wire was forgotten. | no. 14 | [StorageReview](https://www.storagereview.com/review/sipeed-nanokvm-pcie-review) ✓ shows both wires. |
| “The big card outside my little PC is not found.” | It was plugged in while the PC was running. | no. 130 | [ServeTheHome](https://www.servethehome.com/minisforum-deg1-oculink-egpu-dock-quick-look-amd-nvidia/) ✓ found one order that works: dock first, PC last. |
| “Our small office PC has been slow since we lost its power brick.” | It does not know the new brick, and holds itself back. | no. 24, with rule R4 | [Parky Towers](https://www.parkytowers.me.uk/thin/wyse/5070/) ✓ saw a Dell held at 1.5 GHz. |
| “My PC sings when I play.” | A coil in the card is humming. It is harmless. Limit the pictures per second, and sell nothing. | no new item | [Intel](https://www.intel.com/content/www/us/en/support/articles/000093133.html) says so, and [NZXT](https://nzxt.com/blogs/news/gpu-coil-whine-explained) tells how to hear the difference from a fan. |
| “My wireless mouse stutters when I sit close to the PC.” | Its receiver sits beside a fast USB socket, which disturbs it. Move it. | no new item | [MSI](https://us.msi.com/faq/-2813) and [Intel](https://www.intel.com/content/www/us/en/content-details/841692/usb-3-0-radio-frequency-interference-impact-on-2-4-ghz-wireless-devices-white-paper.html). |

Two of these need no new item, so they could be built at any time. They also ask an honest question: many of the cures cost nothing, and the player decides what to charge.

## Left out, and why

This list does not count towards the 135.

| Left out | Why |
|---|---|
| Handheld game PCs, laptops in modules, all-in-one PCs | Each is a whole new machine with its own inside. A handheld would be the best large project after this list: [iFixit](https://ifixit.com/News/98800/what-you-should-know-before-you-fix-your-steam-deck) ✓ describes a strict order of steps that breaks things when ignored. |
| Melting graphics plugs: angled adapters, plug meters, supplies that beep | The evidence is strong: [about 25,300 adapters](https://www.cpsc.gov/Recalls/2024/GPU-Angled-Adapters-Recalled-Due-to-Fire-and-Burn-Hazards-Manufactured-by-CableMod) were recalled in the US. But it needs a new kind of damage for only a few items. First choice for a second round. |
| Supports for heavy cards, and kits to stand a card upright | Heavy cards do crack: [one repair shop](https://www.tomshardware.com/pc-components/gpus/todays-heavy-gpus-continue-to-be-plagued-with-cracking-around-pcie-slots-19-damaged-nvidia-rtx-4090s-most-with-cracked-pcbs-arrive-at-northbridgefix-repair) got 19 at once. The game would need damage that grows over weeks. |
| Boards for two processors, giant boards, mining boards and frames, four-card AI machines | The game has no size above ATX and one place for a graphics card. All of these need more room inside. |
| Power supplies above 1,600 W | No PC in the game can use one. By its own sums, the hungriest needs about 1,100 W, even when tuned as far as it goes. |
| Half-speed memory, memory with its own clock, flat memory modules, laptop-memory adapters | The game counts the size of memory, not its speed, so nobody would notice a difference. |
| Very low and very tall memory | Tall memory is there already (Flux 64 GB, 56 mm). Below 45 mm the height changes nothing in the rules. |
| Boards with two memory slots only, boards with a water block, factory test chips, chips without their lid | Every board in the game has two memory slots, and the water parts exist. The two chips repeat the joke of the locked chip (no. 3). |
| Boards and supplies with 12 volts only | A real trap for repairers, but there is little to see, and both parts are useless without each other. |
| Giant, very thin and clip-together fans | The game has three fan places of one size. The case with its own giant fans (no. 95) gives the look without a rule. |
| Cases with the board turned or upside down, two PCs in one tower, a PC in a desk, a shark one metre tall | The whole inside has to be laid out again for one case. |
| Coolers below room temperature, water chillers, radiators beside the desk, PCs in oil | Too rare. [One such cooler](https://www.kitguru.net/components/cooling/luke-hill/cooler-master-ml360-sub-zero-core-i9-at-0c-200w-cooler/) works only with old processors, and uses 200 W itself. |
| Leak guards, flow meters and quick connectors for water loops | The water bench already tests a loop for leaks. |
| Power supply testers, start-up code cards, memory testers | The Part tester and the Good ear skill already do this. |
| Hot air station, ultrasonic bath, microscope, oscilloscope | Good tools, but each needs its own hand game. See first whether the three new tools (no. 133, no. 134, no. 135) are fun. |
| Drives with two arms, drives for cameras, very quick small drives that are no longer made | The game counts space and reading speed. These differ in other ways, so they would feel the same. |
| Disc burners, drive cages for the front, card readers | No case in the game has an opening at the front. |
| Mesh Wi-Fi, network over the house wires, print servers, 5G cards | They are used in the house, not on the bench. The research itself called two of them weak picks. |
| More screens: 1,000 Hz, 3D, 6K, medical, self-measuring | Sell the first six screens first. A medical screen also costs [about $13,300](https://texas.gs.shi.com/product/51454855/EIZO-RadiForce-RX670), far outside the prices of the game. |
| Racing wheels, flight sticks, arcade boxes, VR headsets, eye trackers | Large things with little to repair by hand. The big-button controller (no. 129) covers this corner in a kinder way. |
| Keyboards for shorthand or whole words at once, finger-well keyboards, braille displays | Very few buyers. For braille displays the research found no repair facts. |
| New keyboards in an old style, with metal springs or home-computer looks | You asked for no retro hardware. |

## How far to trust this

**The idea of each item is safe. Exact figures are not.** Only 24 of the 135 items rest on a page that a researcher opened. The other 111 rest on the short text that a search engine shows. In a few of those, the link may lead to a neighbouring page. That is good enough to choose items for a game. Check any figure before you print it as a fact.

Many faults come from forums. They show that a fault happens, not how often. No good numbers on “how often” were found for most of them. Sources also disagree on some weights and prices. The cube without fans is one example: its maker promises 65 W, and in [one test](https://www.kitguru.net/components/cases/dominic-moass/streacom-db4-fanless-case-review/6) a chip of 65 W got too hot.

The rest is my own judgement: which group an item is in, its level, its price, the size of the work, and the names. I checked the names against the parts in the game, but **not on the web**. The handover notes of the game ask for a web search before a name is used, so do that for the items you pick. I changed nothing in the game and tested nothing in it.

## Conclusion

The research changes what “special hardware” should mean here. More speed or more space is the dullest reason to add a part. The parts worth having are those that make the player ask a new question: does this belong here, is it really broken, may I pull it out while it runs?

So the next choice is not how many parts, but which rule comes first. If you want one only, take R1 for the most items or R4 for the best stories.
