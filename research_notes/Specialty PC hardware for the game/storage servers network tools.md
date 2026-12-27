# Storage, servers, network gear and workshop tools

How to read these notes. There are 70 numbered kinds. Facts carry a link. Lines that start with **Judgement** have no source: they are my own reasoning from general knowledge about who buys the thing, how the hands-on work differs, or how it could play in the game. Most facts come from search result extracts, not from a full reading of the page. The pages I opened in full are marked (opened). For the others the extract mixed several pages, so a few links may point to a neighbouring page instead of the exact one: check a figure again before you rely on it. Prices are the ones printed on the page on the day it was captured, mostly in US dollars, and retailers disagree with each other.

What the game has today (read from the parts list): SSDs from 250 GB to 16 TB at 1,800, 3,500 or 7,000 MB/s; hard drives of 2 to 16 TB; cards that give Wi-Fi, sound or capture. Shop gear is a soldering station, a drive rescue rig, a tuning kit, a keyboard mat and a water bench. There is no wired network card, no RAID, no second drive shape, no server and no measuring tool.

## Which unusual storage exists?

### Takeaway
The best new storage items differ in SHAPE (30 mm stubs, 110 mm sticks, 15 mm thick bricks, front bays), in HEAT (Gen5 drives need a cooler, server drives need moving air) or in a HIDDEN RULE (wrong connector, wrong sector size, slot not split). A drive that is only bigger or faster is the least interesting kind.

### Cited Findings

#### Drives

**1. PCIe 5.0 SSD with a tall heatsink**
- Crucial T705. Bare: 80.01 x 22.1 x 3.81 mm. With its heatsink about 20 mm thick, "almost as thick as it is wide". List prices seen: $188.99 (1 TB), $316.99 (2 TB), $543.99 (4 TB) bare, about $10 to $30 more with the heatsink — [LanOC](https://lanoc.org/review/storage/crucial-t705-2tb?showall=1) (opened)
- Managed throttling is given as starting at 81 C, and the bare drive heats fast under long loads and may throw errors — [HotHardware](https://hothardware.com/reviews/crucial-t705-pcie-gen-5-ssd-review)
- Fault: an earlier bare Gen5 drive (Crucial T700) was reported to fall to hard-drive speeds with no cooler — [Tom's Hardware](https://www.tomshardware.com/news/crucial-pcie-5-ssd-trottles-without-cooler) (headline confirmed, exact speeds not)
- **Judgement**: bought by people who move huge video files or want the biggest number. The heatsink fouls the graphics card or a big air cooler, and it does not fit under the motherboard's own cover, so the cover must come off first. Classic mistake: the plastic film left on the thermal pad.

**2. PCIe 5.0 SSD with its own fan**
- Corsair MP700 Pro with air cooler. The fan is fed by a SATA power plug, not a fan header, so it always runs at one speed. It held 51 C at most; throttling starts at 76 C. Faint noise, noticed only in a quiet room. A water-cooled version exists too — [PCGamesN](https://www.pcgamesn.com/corsair/mp700-pro-review) (opened)
- **Judgement**: this is an SSD with a cable, which is new for the game. Fault ideas: the fan plug was forgotten, so the drive works but slows down after a minute; or the tiny fan rattles and the customer blames the graphics card.

**3. M.2 2230 SSD (22 x 30 mm)**
- Crucial P310 2 TB: single-sided, up to 7,100 MB/s read and 6,000 MB/s write — [ServeTheHome](https://www.servethehome.com/crucial-p310-review-a-tiny-2tb-m-2-2230-nvme-ssd/). Corsair MP600 Core Mini 2 TB: 5,000 / 3,800 MB/s, QLC — [Corsair](https://www.corsair.com/lm/en/explorer/diy-builder/storage/corsair-mp600-core-mini-everything-you-should-know/)
- Long writes are slow: 336 MB/s for the P310 against 781 MB/s for the older TLC MP600 Mini 1 TB — [Tom's Hardware](https://www.tomshardware.com/uk/pc-components/ssds/crucial-p310-ssd-review)
- Buyers: owners of a Steam Deck and other handhelds — [PC Gamer](https://www.pcgamer.com/hardware/ssds/crucial-p310-2-tb-nvme-ssd-review)
- **Judgement**: in a desktop the stand-off screw must move to the 30 mm hole. If the stand-off stays at 80 mm, the drive has no screw and springs up. The Wi-Fi card is also 22 x 30 mm, so the two are easily mixed up.

**4. M.2 22110 SSD with power loss protection (22 x 110 mm)**
- Micron 7450 PRO comes as 2280 (480 and 960 GB) and 22110 (960 GB to 3.84 TB) — [SHI listing](https://www.shi.com/product/45282406/Micron-7450-PRO-SSD)
- Many boards cannot take the length: in one test the board's first slot did not fit a 22110 drive, so the second slot was used — [ServeTheHome, Micron 7400 Pro](https://www.servethehome.com/micron-7400-pro-3-84tb-and-960gb-m-2-pcie-gen4-ssds-with-plp-review/)
- Buyers: people who run virtual machines. On the Proxmox forum users report about 20% wear in two years, or 6% in six months, on ordinary SSDs, and some advise used server SSDs. Others see no unusual wear — [Proxmox forum thread](https://forum.proxmox.com/posts/875456/)
- **Judgement**: the row of small capacitors at the end is easy to see and to explain: it finishes the last write when the power goes. Good job: "the server loses its last ten minutes after each power cut".

**5. U.2 and U.3 server SSD (a thick metal 2.5-inch drive)**
- 69.85 x 100.35 mm, 7 or 15 mm tall — [Next](https://next.ink/2142/u-3-e1-sl-et-e3-sl-dans-serveurs-ssd-changent-format/)
- Extreme example: Solidigm D5-P5336, 122.88 TB, U.2 at 15 mm, 24 W active and 5 W idle — [StorageReview](https://www.storagereview.com/review/solidigm-122-88tb-d5-p5336-review-high-capacity-storage-meets-operational-efficiency); rated 7,000 / 3,000 MB/s and 0.6 drive writes a day — [Newegg listing](https://www.newegg.com/p/N82E16820318203). One listing: $42,199.99. The 7.68 TB version of the same family: $2,599.99 — [Newegg](https://www.newegg.com/solidigm-7-68tb-d5-p5336/p/N82E16820318052)
- U.3 drives work in U.2 hosts, but U.2 drives are not recognised in U.3 hosts — [Servermall](https://servermall.com/en-us/blog/u-2-u-3-and-e3-s-what-s-the-difference-between-modern-server-ssd-formats/)
- Fault: a U.3 drive was not found at all and the BIOS showed an "x0" link; another cheap adapter fixed it — [Level1Techs](https://forum.level1techs.com/t/kioxia-cm6-u-3-drive-not-showing-up-in-bios-or-windows-w-pci-e-gen4-x4-adapter-in-x4-slot/210034). Passive cables fail in some workstations — [Dell community](https://www.dell.com/community/Precision-Fixed-Workstations/2-5-quot-U-2-SSD-not-recognized-in-BIOS/td-p/8241162)
- **Judgement**: bought used by home server owners. It looks like a SATA SSD but its plug is one unbroken block, and it cooks in a desktop with no fan aimed at it.

**6. E1.S "ruler" SSD**
- About 111 to 119 mm long and 31.5 to 34 mm wide, in thicknesses of 5.9, 8.01, 9.5, 15 and 25 mm — [form factor notes](https://glennklockwood.com/garden/nvme-drive), [SNIA](https://www.snia.org/node/19496/revisions/28140/view)
- Two 15 mm E1.S drives fit in the room of one 15 mm U.2 drive (four for two) — [SNIA](https://snia.org/blog/2020/answering-your-questions-edsff)
- A passive slot adapter costs under $60, and the drives on it slow down: a Kioxia CD9 fell from 7.2 to 5.8 GB/s at 77 C, and a CM7 fell to about 2.9 GB/s in under 150 seconds. An adapter with a fan ran much cooler but cost $795 — [ServeTheHome](https://www.servethehome.com/adt-r27c-bk3-edsff-e1-s-and-e3-s-to-pcie-slot-review/2/) (opened)
- **Judgement**: the strangest-looking drive of all, a stick with fins. Perfect for the "odd new hardware" wish.

**7. Very low latency SSD (Optane)**
- Intel Optane P1600X 118 GB, M.2 2280, PCIe 3.0 x4: 7 microseconds read, 10 write, 6 drive writes a day, power loss protection, discontinued — [Intel](https://www.intel.com/content/www/us/en/products/sku/211867/intel-optane-ssd-p1600x-series-118gb-m-2-80mm-pcie-3-0-x4-3d-xpoint.html). P5800X: about 5 and 6 microseconds, up to 7,200 / 6,350 MB/s — [Intel](https://ark.intel.com/content/www/us/en/ark/products/201840/intel-optane-ssd-dc-p5800x-series-3-2tb-2-5in-pcie-x4-3d-xpoint.html)
- **Judgement**: tiny, dear, never wears out, no longer made. In the game: a collector's part with little space that makes a server or a database feel instant. Customer complaint: "I paid all that for 118 GB?"

**8. SATA SSD (2.5-inch, flat)**
- Samsung 870 EVO is the standard example. Forum reports tie early drives (late 2020 to September 2021) to bad blocks and reallocated sectors, and quote a maker's statement that firmware from about December 2021 improved it — [TechPowerUp forum](https://www.techpowerup.com/forums/goto/post?id=5516126) (users' reports, not a maker's page)
- **Judgement**: the cheapest way to revive an old office PC with no M.2 slot. Needs two cables, and it is so light that people leave it hanging. Note: the game has no SATA SSD, which is the most common upgrade in a real shop.

**9. NAS hard drive (CMR) against shingled (SMR)**
- In a ZFS rebuild test, normal drives finished in under 17 hours. The shingled WD40EFAX took nearly 230 hours. In simple speed tests the shingled drive looked just as fast — [ServeTheHome](https://www.servethehome.com/wd-red-smr-vs-cmr-tested-avoid-red-smr/2/) (opened)
- One model and firmware could also enter a faulty state under heavy writes — [TrueNAS notice](https://www.truenas.com/docs/hardware/notices/wdsmr)
- **Judgement**: the best diagnosis puzzle in these notes: every part tests good, the drive is healthy, and it is still the wrong drive. The clue is on the label.

**10. Very large helium and heat-assisted hard drive**
- Seagate Exos M and IronWolf Pro 30 TB: ten platters of 3 TB, helium filled — [Tom's Hardware](https://www.tomshardware.com/pc-components/hdds/seagate-exos-m-30tb-hdd-review). $599.99 at launch — [ITC](https://itc.ua/en/news/seagate-releases-first-30tb-hamr-drives-exos-m-and-ironwolf-pro-are-on-sale-now-for-600). About 292 and 287 MB/s measured — [StorageReview](https://www.storagereview.com/review/seagate-exos-m-30tb-review-hamr-ing-storage-density)
- Failure rates: 1.36% a year over 344,196 drives in 2025, down from 1.55% — [Backblaze](https://www.backblaze.com/blog/backblaze-drive-stats-for-2025/) (opened)
- Fault: used drives sold as new. The drive's own FARM log gave them away, until sellers learned to change that too — [Heise](https://heise.de/-10308297), [Tom's Hardware](https://www.tomshardware.com/pc-components/hdds/seagate-hard-drive-controversy-persists-as-scammers-discover-methods-to-alter-reliability-metrics)
- **Judgement**: a sealed helium drive cannot be opened on a normal rescue bench, so a rescue costs more or fails.

**11. Host-managed shingled drive (32 TB)**
- WD Ultrastar HC690: 32 TB, 11 disks, up to 257 MiB/s, 5.5 W idle, SATA or SAS. The 26 TB HC590 is the CMR sister sold as a direct replacement — [Tom's Hardware](https://www.tomshardware.com/pc-components/hdds/western-digital-launches-32tb-hard-drive-in-sata-and-sas-flavors-ultrastar-dc-hc690-delivers-sequential-performance-up-to-257-mib-s)
- **Judgement**: needs software that knows about it. In Windows it cannot be used like a normal disk. A bargain from an auction that nobody can format makes a good trick job.

**12. Dual-actuator hard drive (two sets of arms)**
- Seagate Exos 2X18, 18 TB: 554 MB/s (SAS) or 545 MB/s (SATA) — [Seagate data sheet](https://blog.seagate.com/content/dam/seagate/migrated-assets/www-content/datasheets/pdfs/exos-2x18-DS2093-1-2202US-en_CA.pdf). The SATA model shows up as one drive whose first half belongs to one arm and second half to the other — [Seagate FAQ](https://learn.seagate.com/content/dam/seagate/migrated-assets/www-content/solutions/mach-2-multi-actuator-hard-drive/files/sc702.2-2101us-mach-2-faq.pdf)
- **Judgement**: set up as one plain disk it is no faster than any other. Split in two halves and striped, it doubles. Nice "why is my fast drive slow" job.

**13. Surveillance hard drive**
- WD Purple Pro: up to 64 HD cameras plus 32 AI streams, five-year warranty — [WD press release](https://www.westerndigital.com/en-se/company/newsroom/press-releases/2021/2021-05-18-western-digital-expands-smart-video-surveillance-solutions). Rated for 550 TB a year against 180 for the plain Purple — [datacenterdisk](https://datacenterdisk.com/wd-purple-pro)
- **Judgement**: bought for camera recorders. Mistake both ways: a desktop drive in a recorder that writes all day, or a recorder drive in a gaming PC.

**14. SAS hard drive with a host adapter card**
- SATA drives plug into SAS backplanes; SAS drives cannot plug into SATA ones — [Wikipedia](https://en.wikipedia.org/wiki/Serial_Attached_SCSI) (opened)
- Second trap: drives from big storage arrays use 520-byte sectors and cannot be read until reformatted to 512, which erases them. One user reports about 16 hours — [Level1Techs](https://forum.level1techs.com/t/how-to-reformat-520-byte-drives-to-512-bytes-usually/133021/1), [cause explained](https://blog.nuvotex.de/sas-drives-showing-0b-in-lsblk-and-missing-from-multipath-the-520-byte-sector-problem/)
- **Judgement**: cheap second-hand drives. The plug bridges the gap where SATA has a notch, so the shape itself is the clue.

**15. SAS/SATA host adapter card (HBA)**
- Without airflow the controller overheats and protects itself, drives drop out, and data may be corrupted — [Broadcom](https://www.broadcom.com/support/knowledgebase/1211258248175/controller-is-overheating). Older 8-port cards are rated 13.5 W at most, about 7 W measured — [Unraid forum](https://forums.unraid.net/topic/91835-lsi-9240-8i-9211-8i-question/)
- **Judgement**: made for a howling server, then put in a silent tower. Cure: strap a 40 mm fan to its heatsink. One plug fans out to four drives.

**16. Hardware RAID card with cache backup**
- Broadcom MegaRAID 9560-16i: 8 GB cache, separate backup module (CVPM05) — [Broadcom](https://www.broadcom.com/products/storage/raid-controllers/megaraid-9560-16i). Write-back caching is safe only with that module; write-through is safer but slower — [Broadcom module guide](https://docs.broadcom.com/doc/CVPM02-05-CVFM04-UG)
- Drives moved to another card appear as a "foreign configuration". Import is the right step — [Dell](https://www.dell.com/support/kbdoc/en-us/000139205). Clearing it destroys the array's map — [Rossmann Group](https://rossmanngroup.com/problems/dell-perc-foreign-configuration) (a recovery firm)
- **Judgement**: a one-button moral test: Import or Clear.

**17. Passive four-drive M.2 card**
- ASUS Hyper M.2 x16 Gen5: 290 x 122 x 15 mm, four Key M slots up to 22110, fan with on/off switch, PCIe drives only — [ASUS](https://www.asus.com/us/motherboards-components/motherboards/accessories/hyper-m-2-x16-gen5-card/techspec/) (opened). Has a 6-pin power plug — [B&H](https://www.bhphotovideo.com/c/product/1790762-REG/asus_hyper_m_2_x16_gen5.html)
- Rule: slot not split means one drive seen; split wrongly (x2x2x2x2) none; split x4x4 both on a two-drive card. A four-drive card needs x4x4x4x4 — [datacenterdisk](https://datacenterdisk.com/questions/pcie-bifurcation-not-detecting-all-nvme-drives) (opened), [Supermicro](https://www.supermicro.com/support/faqs/faq.php?faq=45053)
- **Judgement**: the fault is a setting, not a part. "Three of my four drives are dead" and none is.

**18. M.2 card with a switch chip**
- HighPoint Rocket 1608A: eight M.2, 56 GB/s measured limit, 28 x 10 cm, about $1,500 — [TechPowerUp](https://techpowerup.com/review/high-point-rocket-1608a-gen-5/single-page.html). Listed at 82.64 W — [HighPoint](https://www.highpoint-tech.com/nvme-switch-aic/gen5/rocket-1608a)
- **Judgement**: the costly answer to item 17: works in any slot.

**19. M.2 to six SATA ports**
- Chips ASM1166 and JMB585. Users report drives dropping when the chip gets hot, cured with a 40 mm fan — [Radxa forum](https://forum.radxa.com/t/i-o-errors-nvme-to-sata-adapter-doesnt-work-well/24881). Versions with a port multiplier are advised against for ZFS — [TrueNAS forum](https://forums.truenas.com/t/5x-6x-8x-sata-m-2-pcie-cards/319)
- **Judgement**: a small board in the M.2 slot with six cables pulling at it: it can break the slot or lift out.

#### Bays, boxes and other media

**20. Hot-swap cage for the front of the case**
- Icy Dock FatCage MB155SP-B: five 3.5-inch SATA drives in the room of three 5.25-inch bays — [Newegg](https://www.newegg.com/icy-dock-mb155sp-b/p/N82E16817994155). MB154SP-B: four drives in the same room — [Icy Dock](https://www.icydock.com/goods.php?id=154)
- **Judgement**: needs an old-style case with open bays, so it gives such a case a purpose. Faults: a dead backplane slot (move the drive one slot up to prove it), a clogged rear fan, one loose power plug that takes out two drives.

**21. Hot-swap M.2 bay**
- Icy Dock MB852M2PO-B: two M.2 drives of any length up to 110 mm in the 9.5 mm slim optical bay, one OCuLink cable each plus SATA power; will not work with SATA drives; 128 x 159 x 9.5 mm — [Icy Dock](https://www.icydock.com/goods.php?id=317), [LDLC](https://www.ldlc.com/en/product/PB00390239.html). Live swapping also needs support from the system — [ServeTheHome](https://www.servethehome.com/icy-dock-tougharmor-mb852m2po-b-review/)
- **Judgement**: for video crews and labs that lock their drives in a safe at night.

**22. USB drive box (DAS)**
- TerraMaster D5-310: five bays, 227 x 225 x 136 mm, 2.16 kg, RAID set by a switch — [TerraMaster](https://www.terra-master.com/pages/d5-310-specification). QNAP TR-004: four bays, 168.5 x 160.2 x 219 mm, USB 3.2 Gen 1 — [QNAP](https://www.qnap.com/en/product/tr-004/specs)
- **Judgement**: the RAID switch on the back is a trap: turn it and the data is gone.

**23. External drive to be "shucked"**
- Newer SATA drives switch off when they see 3.3 V on the third power pin. Power supplies with an orange 3.3 V wire do that; four-wire cables do not — [Tom's Hardware](https://www.tomshardware.com/news/hdd-sata-power-disable-feature,36146.html)
- Cures: heat-resistant tape over the pin, a Molex adapter without 3.3 V, or cutting the wire. All are users' methods and some report failures — [Unraid forum](https://forums.unraid.net/topic/73717-solutions-shucked-wd-8tb-easystore-33v-pin-issue), [TrueNAS forum](https://www.truenas.com/community/goto/post?id=677069)
- Clue: it spins in the USB box but not in the PC — [Level1Techs](https://forum.level1techs.com/t/solved-hard-drive-not-spinning-up-using-sata-power-but-is-spinning-up-in-usb-dock/134804)
- **Judgement**: a wonderful hands-on job: a 2 mm strip of tape repairs a "dead" drive. It needs the shell opened, the drive taken out, the tape put on and the drive fitted.

**24. Rugged Thunderbolt 5 SSD**
- LaCie Rugged SSD Pro5: 17 x 65 x 98 mm, 150 g; not recognised at all on one Thunderbolt 4 system — [Tom's Hardware](https://www.tomshardware.com/pc-components/external-ssds/lacie-rugged-ssd-pro5-review). Claimed 6,700 / 5,300 MB/s; $399.99 for 2 TB — [PetaPixel](https://petapixel.com/2025/01/24/lacie-rugged-ssd-pro5-review-a-lightning-fast-rugged-thunderbolt-5-ssd-for-your-new-mac)
- **Judgement**: photographers and film crews. Real fault: the wrong cable, which fits and is ten times slower.

**25. NVMe to USB box**
- Chips RTL9210B and JMS583. Users report random disconnects on both, some cured by firmware, and JMS583 runs hotter — [AnandTech forum](https://forums.anandtech.com/threads/stable-nvme-usb-adapter.2572973/page-14)
- **Judgement**: a shop tool as well as a product: any customer's M.2 drive becomes a USB stick.

**26. Drive with a keypad (hardware encryption)**
- Apricorn Aegis Padlock: 7 to 16 digit PIN on the Fortress model, and after a set number of wrong tries (up to 20) it erases its key — [Apricorn at B&H](https://www.bhphotovideo.com/c/product/1023983-REG/apricorn_a25_3pl256_500_aegis_padlock.html), [2026 brochure, up to 16 TB SSD](https://webobjects2.cdw.com/is/content/CDW/cdw/on-domain-ca/pdfs/apricorn-product-brochure-2026.pdf)
- **Judgement**: the honest answer to a customer who forgot the PIN is "no, and nobody can". Good for lawyers and doctors in the job list.

**27. LTO tape drive**
- LTO-9: 18 TB per tape, up to 300 MB/s half height or 400 full height; desktop units about $5,699 to $11,806 — [MagStor at Newegg](https://www.newegg.com/p/35Y-00JH-00012), [Symply at Backupworks](https://www.backupworks.com/Symply-Pro-LTO-9-XTF-Tape-Drive.aspx)
- A new tape is calibrated on first load: about 40 minutes on average, most within 60, some up to 2 hours, and it must not be interrupted — [Dell](https://www.dell.com/support/kbdoc/en-us/000191878/a-new-piece-of-lto9-media-may-take-longer-than-expected-to-become-ready). The display shows a small "c" meanwhile — [Overland-Tandberg](https://overlandtandberg.atlassian.net/wiki/download/attachments/107806731/LTO-9_Initialization_Notes.pdf?api=v2)
- **Judgement**: the comic job writes itself: "it is broken, it has said c for an hour". The right repair is to wait.

**28. Blu-ray writer**
- Pioneer ended PC Blu-ray drives in 2025 and moved the business to a Chinese group — [TechPowerUp](https://www.techpowerup.com/336803/pioneer-has-ended-production-of-computer-blu-ray-drives-transfers-pddm-business-to-shanxi-group). LG is called the last big maker — [What Hi-Fi](https://www.whathifi.com/tv-home-cinema/blu-ray-players/the-future-of-physical-discs-just-suffered-another-blow-courtesy-of-pioneer)
- **Judgement**: archives, wedding films and film collectors. Its price could rise through the game as the makers stop. Needs a case with a front bay. Faults: dirty lens, tray stuck.

**29. Pro memory card reader (USB4, CFexpress 4.0)**
- ProGrade dual slot: CFexpress 4.0 plus UHS-II SD at 312 MB/s, detachable USB4 cable — [B&H](https://www.bhphotovideo.com/c/product/1970073-REG/prograde_digital_pgrwcfxtasddna_cfexpress_type_a.html). OWC Atlas is another — [OWC](https://owc.com/solutions/atlas-cfexpress-card-reader)
- **Judgement**: photographers. Rescue job: deleted wedding photos from a card. I found no internal front-bay CFexpress reader, so one in the game would be an invention.

### Inferences
- A game drive could carry four new properties that cover almost everything above: shape (2230, 2280, 22110, 2.5-inch, 3.5-inch, ruler), plug (M.2, SATA, SAS, U.2), heat (needs airflow or not) and one hidden trait (shingled, 520-byte, needs split slot, dislikes 3.3 V).
- Best first picks for "odd new hardware": 2 (SSD with fan), 6 (ruler), 12 (two arms), 17 (four-drive card), 21 (front M.2 drawer), 23 (taped pin), 26 (keypad), 27 (tape).

### Gaps
- No heights in mm found for Gen5 fan coolers, or for the thickness of 2230 drives.
- Idle and active watts of the 30 TB drives not found.
- The ASUS card's "14 W" figure is described unclearly: some pages read as the whole card, but it may be per slot. Do not use it.
- 20TB+ failure rate for all of 2025 not found (0.72% was the figure for the first quarter of 2025 only).

## Which server set-ups could a small shop build or repair?

### Takeaway
A small shop can build or repair about ten kinds of server, and five more kinds of part go with them (30 to 44): from a $250 cluster board to a four-card AI machine. They create a new kind of job: "it must never be off", with several drives, a redundant part, and data that matters more than the hardware.

### Cited Findings

**30. Four-bay home NAS**
- Synology DS925+: 166 x 199 x 223 mm, 2.24 kg — [Puget Systems](https://www.pugetsystems.com/parts/Motherboard/Synology-DiskStation-DS925-16340/). 2.5 GbE, two M.2 slots, up to 522 / 565 MB/s, up to 9 drives with an extra box — [Synology](https://www.synology.com/en-au/products/DS925%2B)
- Story: in 2025 the maker blocked other brands' drives, then gave way in October 2025 with DSM 7.3 — [Tom's Hardware](https://www.tomshardware.com/pc-components/nas/synology-walks-back-controversial-compatibility-policy-for-2025-nas-units-third-party-hdd-and-ssd-support-returns-with-diskstation-manager-7-3-update). M.2 pools still need approved SSDs — [Starry Hope](https://www.starryhope.com/nas/models/synology-ds925-plus/)
- **Judgement**: families and small offices. Work is by drawer, not by screwdriver: find the red light, pull that drawer only, put in a new drive, start the rebuild and hand it back when the bar is full.

**31. All-SSD mini NAS**
- Beelink ME mini: 99 mm cube, about 730 g, six M.2 slots, 24 TB at most, two 2.5 Gb ports. Five slots run at x1 and one at x2 — [CNX Software](https://www.cnx-software.com/2025/05/10/beelink-me-mini-compact-6-slot-ssd-nas-and-mini-pc-powered-by-an-intel-n150-twin-lake-soc/), [TechRadar](https://www.techradar.com/computing/beelink-me-mini-nas-mini-pc-review)
- Asustor Flashstor 12 Pro: twelve M.2 slots, 10 Gb, $799 — [Jeff Geerling](https://www.jeffgeerling.com/blog/2023/first-look-asustors-new-12-bay-all-m2-nvme-ssd-nas/)
- **Judgement**: silent NAS for a living room. Mistake: paying for fast SSDs that then run at a quarter of their speed. Fits the game's very small cases well.

**32. Single-board NAS**
- Radxa Penta SATA HAT for the Raspberry Pi 5: four SATA ports and one eSATA, $45 — [Jeff Geerling](https://www.jeffgeerling.com/blog/2024/radxas-sata-hat-makes-compact-pi-5-nas/). 12 V / 5 A supply; the 27 W USB-C one is enough only for two 2.5-inch SSDs — [Radxa](https://docs.radxa.com/en/accessories/storage/penta-sata-hat/penta-for-rpi5)
- **Judgement**: fault: too small a power brick, so drives drop out when all spin up together.

**33. Rack NAS**
- Ubiquiti UNAS Pro: 2U, seven bays, $499 — [Ubiquiti](https://store.ui.com/us/en/products/unas-pro) (opened). One 10G SFP+ and one 1 Gb port — [B&H](https://www.bhphotovideo.com/c/product/1915214-REG/ubiquiti_networks_56tb_unas_pro_7_bay.html)
- **Judgement**: small firms with a network cupboard.

**34. Virtual machine mini PC ("homelab node")**
- Minisforum MS-01: 196 x 189 x 48 mm, two 10 Gb SFP+ and two 2.5 Gb ports, two USB4, three M.2, U.2 by adapter; from $589 bare — [Starry Hope](https://www.starryhope.com/minipcs/models/minisforum-ms-01/) (opened). x16 slot wired x8 — [ServeTheHome](https://www.servethehome.com/minisforum-ms-01-review/)
- Idle 25 to 29 W, 90 to 95 W under long load with a spike to 115 W, 180 W brick, 44 dBA — [ServeTheHome](https://www.servethehome.com/minisforum-ms-01-review-the-10gbe-with-pcie-slot-mini-pc-intel/5/) (opened)
- **Judgement**: runs ten small "computers" for one fan of home automation. Real job: more memory, server SSD, and new paste, because it never sleeps.

**35. Fanless firewall box**
- Protectli VP2430: Intel N150, four 2.5 Gb i226-V ports, runs pfSense or OPNsense — [CNX Software](https://www.cnx-software.com/2025/05/22/protectli-vault-pro-vp2430-intel-n150-fanless-network-appliance-with-four-2-5gbe-ports-four-video-outputs/)
- Cheap lookalikes freeze: see [OPNsense forum](https://forum.opnsense.org/index.php?topic=51792.0)
- **Judgement**: cafés and offices. Two ports look the same but one faces the internet: a swapped cable gives "no internet" with nothing broken. The case is the heatsink, so a missing pad under the lid means heat.

**36. Cluster board**
- Turing Pi 2.5: 170 x 170 mm (Mini-ITX), four computer modules, built-in switch, own management chip, two SATA ports — [Turing Pi](https://turingpi.com/product/turing-pi-2/), [LinuxGizmos](https://linuxgizmos.com/turing-pi-2-5-4-node-mini-itx-cluster-board-receives-hardware-upgrades/). $259 at launch — [Liliputing](https://liliputing.com/turing-pi-2-5-compute-module-cluster-board-launches-for-259-and-up/)
- **Judgement**: four tiny PCs on one normal-size board, in a case the game already has. One of the most charming items here. Fault: one of four nodes is dead, so swap modules between slots to learn whether it is the module or the slot.

**37. Rack server**
- Supermicro 2U SYS-620U-TNR: twelve 3.5-inch front bays, 738 mm deep — [Supermicro](https://www.supermicro.com/en/products/system/ultra/2u/sys-620u-tnr?mlg=0). 2U GPU type: 438 x 87 x 900 mm, four 2,000 W supplies, up to eight 60 mm fans — [Supermicro](https://www.supermicro.com/en/products/system/gpu/2u/sys-221ge-fnr2)
- **Judgement**: no side panel: the lid slides back and nearly everything lifts out by blue or orange handles without tools. It does not fit on a small bench and it screams when started. Common job: one of the redundant parts failed and nobody noticed for a year.

**38. AI workstation with several graphics cards**
- WRX90 boards such as the ASRock WRX90 WS EVO take four x16 cards — [ASRock](https://asrock.com/AICenter/workstation.html). A four-card RTX 5090 example uses a 4,000 W supply and four 600 W plugs — [Autonomous](https://www.autonomous.ai/ourblog/build-a-4x-rtx-5090-128gb-vram-ai-workstation). One maker's four-card system needs 200 to 240 V — [BOXX](https://boxx.com/systems/workstations/t-pro-class/apexx-t4pro-x)
- **Judgement**: the top job of the late game. Faults: cards packed so close that the inner ones starve for air, one card on a bad riser, and the shop's fuse going when all four start. The game already has a 1,600 W supply, the Forge chips and the F3 boards, so it needs few new parts.

**39. Small AI box**
- NVIDIA DGX Spark: 150 x 150 x 50.5 mm, 1.2 kg, 128 GB shared memory, 240 W brick, 10 Gb port, two 200 Gb-class ports; two units can be joined — [NVIDIA](https://docs.nvidia.com/dgx/dgx-spark/hardware.html)
- **Judgement**: memory is soldered, so the shop can only do SSD, dust, paste and network. Two boxes with one thick cable look good on a shelf.

**40. Server memory (registered ECC)**
- DDR5 server modules (RDIMM) use 12 V and desktop ones 5 V, and the notch is in a different place — [Kingston](https://www.kingston.com/en/memory/ddr5-overview). RDIMMs have an extra buffer chip — [Corsair](https://www.corsair.com/uk/en/explorer/diy-builder/memory/dimm-vs-udimm-vs-rdimm-vs-sodimm-vs-cudimm-whats-the-difference/)
- **Judgement**: "I bought 256 GB cheap and it does not go in." The answer is in the notch. Do not push.

**41. Redundant power supply**
- FSP Twins 500 W: two pull-out modules in one ATX frame 190 mm deep; if one fails the other carries on, an alarm sounds and a light shows which — [Tom's Hardware](https://www.tomshardware.com/news/fsp-twin-series-redundant-psus,33069.html). Fixed ribbon-style cables — [Tom's Hardware review](https://www.tomshardware.com/reviews/fsp-twins-500w-redundant-psu%2C4864.html). A newer 900 W Gold version exists — [Newegg](https://www.newegg.com/p/1HU-0095-000R9)
- Loud, and electrically behind desktop units of the same size — [Tom's Hardware](https://www.tomshardware.com/uk/reviews/fsp-twins-500w-redundant-psu,4864-12.html)
- **Judgement**: wonderful in the hand: pull one module while the PC runs. "It beeps all day, but it works."

**42. Battery back-up (UPS)**
- CyberPower CP1500PFCLCD: 99 x 279 x 356 mm, 11.3 kg, 1,500 VA / 1,000 W, sine wave — [CyberPower](https://www.cyberpowersystems.com/product/ups/pfc-sinewave/cp1500pfclcd/). Two 12 V 9 Ah batteries — [SHI](https://www.shi.com/product/22053913/CyberPower-PFC-Sinewave-Series-CP1500PFCLCD)
- Fault: cheap units give a stepped wave on battery; some modern power supplies then switch off just when they are needed — [APC community](https://community.se.com/t5/APC-UPS-for-Home-and-Office-Forum/Active-PFC-PSU-requires-A-sine-wave-generatin-UPS/td-p/307575). A "Replace Battery" light means a failed self-test — [APC FAQ](https://www.se.com/ph/en/faqs/FA158827)
- **Judgement**: repair is one slide-out battery pack. Mistake: the PC is plugged into the "surge only" side.

**43. Remote management card**
- ASUS IPMI Expansion Card: half height, PCIe x1, own network and VGA port, own small computer — [TechPowerUp](https://techpowerup.com/291767/asus-outs-ipmi-expansion-card-to-give-your-workstation-remote-management-capabilities). About $160 to $190 — [Phoronix](https://phoronix.com/news/asus-ipmi-expansion-card-linux). Needs a cable to the board's header — [ASUS manual](https://dlcdnets.asus.com/pub/ASUS/mb/Add-on_card/IPMI_Expansion_Card_EM_WEB_EN.pdf). ASRock Rack PAUL is similar, $181.99 — [Newegg](https://www.newegg.com/asrock-rack-paul-interface-module/p/N82E16816775027)
- **Judgement**: for firms whose server stands in another town. Mistake: the sensor cable is left off, so the card works but shows no temperatures. Item 55 does the same from outside the case.

**44. AI accelerator in an M.2 slot**
- Hailo-8: M.2 2230, 26 TOPS, about 2.5 W, about $170 — [ComputingForGeeks](https://computingforgeeks.com/hailo-vs-coral-frigate-object-detection/). Google Coral with two chips: 8 TOPS, $39.99 — [Seeed](https://www.seeedstudio.com/blog/2024/07/16/raspberry-pi-ai-kit-vs-coral-usb-accelerator-vs-coral-m-2-accelerator-with-dual-edge-tpu/)
- Fault: the driver of the M.2 Coral no longer builds on newer Linux — [ComputingForGeeks](https://computingforgeeks.com/coral-to-hailo-frigate-migration/)
- **Judgement**: lets a camera recorder tell a cat from a burglar. Looks like a Wi-Fi card, so people fit it in the wrong slot.

### Inferences
- Backup server: item 30 or 33 as a second copy in another room, or item 27 for people who must keep data for decades. Media server: 30, 31 or 34 with a small graphics card. Render node: item 38 with one or two cards and no screen, plus item 57 (dummy plug).
- A "keep it running" job type is new: the player repairs while the machine is on, and pulling the wrong drawer costs the data.

### Gaps
- No noise figure found for rack servers, and no depth for the UNAS Pro.
- I did not research Jetson or ARM servers, or prices of used rack servers.

## Which network gear exists?

### Takeaway
Wired network cards are the largest hole in the game's card list. The good ones for play are 10 Gb cards, cages that take different plugs (SFP+), and boxes that let you repair a PC from another room.

### Cited Findings

**45. 10 Gb copper network card**
- Realtek RTL8127 cards from $35 — [CNX Software](https://www.cnx-software.com/2025/09/05/buy-realtek-rtl8127-10gbe-pcie-cards-and-m2-modules/); 1.95 W claimed — [Guru3D](https://www.guru3d.com/story/realtek-10gbe-pcie-network-card-consumes-just-195w-power/); $46 for the one reviewed — [ServeTheHome](https://www.servethehome.com/cheap-10gbe-realtek-rtl8127-nic-review)
- The same chip also comes on an M.2 stick with the socket on a short cable — [CNX Software](https://www.cnx-software.com/2025/09/05/buy-realtek-rtl8127-10gbe-pcie-cards-and-m2-modules/) (the M.2 version is confirmed; the cable is my description)
- Related fault: Intel 2.5 Gb chips (I225-V, I226-V) on many boards drop the link. The advice was to turn off Energy-Efficient Ethernet, then a new driver — [AnandTech](https://www.anandtech.com/show/18755), [PC Gamer](https://www.pcgamer.com/au/the-fix-is-in-for-the-intel-ethernet-chip-that-keeps-dropping-out/)
- **Judgement**: bought by people with a NAS. Mistake: a 10 Gb card behind an old 1 Gb switch. A 2.5 Gb card as the $20 cure for a flaky built-in port is the everyday sale.

**46. 25 Gb card (SFP28)**
- Mellanox ConnectX-4 Lx: takes 10 Gb SFP+ too, and is common in servers — [ServeTheHome](https://www.servethehome.com/mellanox-connectx-4-lx-mini-review-ubiquitous-25gbe/). 11.6 W at most and wants strong airflow — [ComputingForGeeks](https://computingforgeeks.com/best-25gbe-nic-homelab/). It raised one PC's idle draw from about 7 to 20 W — [NVIDIA forum](https://forums.developer.nvidia.com/t/connectx4-lx-high-idle-power-consumption-despite-every-requirement-on/285240); another user measured only 6 W more — [Level1Techs](https://forum.level1techs.com/t/connectx-4-lx-2x-25gbe-with-aspm-support-idle-power-consumption-measurements/205713)
- **Judgement**: cheap second-hand server part. Mistakes: no fan near it, or a cable whose maker the other end refuses.

**47. SFP+ modules and cables**
- Copper module MikroTik S+RJ10: gets up to 90 C, and the maker says to leave the cage beside it empty or put an optical one there — [MikroTik](https://help.mikrotik.com/docs/spaces/ROS/pages/240156916/S+RJ10+general+guidance). A user reports 101 C and a burnt finger — [MikroTik forum](https://forum.mikrotik.com/t/s-rj10-transceiver-101oc-temperature-causing-burn-injury/147997)
- Direct copper cable MikroTik XS+DA0001 / 0003: 1 m and 3 m, 1 / 10 / 25 Gb — [MikroTik](https://mikrotik.com/product/xs%5Fda0003). Compatible type: smallest bend 35 mm — [Optcore](https://www.optcore.net/product/xsda000-mik)
- Fibre faults, in order: the two strands swapped, short-range and long-range parts mixed, dirt on the tip — [Cisco community](https://community.cisco.com/t5/optics-and-optical-networking/no-link-between-two-sfp-10g-lrm/m-p/2918520/highlight/true), [Cisco](https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9200-switch-stack/222738-troubleshoot-fiber-links-on-catalyst-900.html), [Meraki](https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Troubleshooting_and_Support/Troubleshooting/Basic_SFP_troubleshooting_guide)
- **Judgement**: small metal plugs that click into a cage, with coloured latches: very good to handle.

**48. Small 10 Gb switch and cheap 2.5 Gb switch**
- MikroTik CRS305: four SFP+ and one 1 Gb port, no fan, 18 W at most, 10 W without modules — [MikroTik](https://mikrotik.com/product/crs305_1g_4s_in); 141 x 115 x 28 mm — [PB Tech](https://www.pbtech.co.nz/product/NETMKT1290/MikroTik-CRS305-1G-4SIN-Cloud-Router-Switch); $130 — [Baltic Networks](https://www.balticnetworks.com/collections/in-stock-and-ready-to-ship/products/mikrotik-crs305-4-port-sfp-802-3at-af-switch-l5)
- YuanLey YS25-0402: four 2.5 Gb and two 10 Gb ports, no fan, under $69 — [ServeTheHome](https://www.servethehome.com/yuanley-ys25-0402-fanless-4-port-2-5gbe-2-port-10gbe-switch-review/)
- **Judgement**: a switch on the shop bench could be a tool: plug in the customer's PC and read the lamp colour (1, 2.5 or 10 Gb).

**49. Wi-Fi 7 card**
- TP-Link Archer TBE550E: 95 x 121 x 21.5 mm, antenna on a magnetic foot with a cable, 5,760 Mbps on 6 GHz, low bracket included, Windows 11 only — [TP-Link](https://www.tp-link.com/us/products/details/archer-tbe550e.html). Bluetooth works only with the extra cable to a USB header (same page)
- Bare M.2 type, Intel BE200: reported not to work in AMD PCs — [Tom's Hardware](https://www.tomshardware.com/networking/intel-has-a-new-driver-for-wi-fi-7-adapters-but-they-may-still-not-work-on-amd-systems); needs an E-key slot — [Intel](https://www.intel.com/content/www/us/en/support/articles/000097320/wireless.html)
- **Judgement**: the best step above the Pigeon cards. Two natural faults: "Wi-Fi works, Bluetooth does not" (USB cable not plugged in), and a card that works in one maker's boards only.

**50. Mesh Wi-Fi set**
- Eero Max 7: 10 Gb ports, up to 230 m2 a unit (2,500 sq ft), $1,700 for three — [Tom's Guide](https://www.tomsguide.com/reviews/eero-max-7). TP-Link Deco BE85: 11,520 + 8,640 + 1,376 Mbps, 10 Gb port — [TP-Link](https://www.tp-link.com/my/products/details/deco-be85.html)
- **Judgement**: large homes. Mistake: the second unit stands where the signal is already bad. Better as a shop decoration or a network upgrade than as a repair job.

**51. Ceiling access point and power over the network cable (PoE)**
- Ubiquiti U7 Pro: 206 mm across, 46 mm deep, 680 g, 21 W, 2.5 Gb, needs PoE+ — [Ubiquiti](https://techspecs.ui.com/unifi/wifi/u7-pro?s=eu)
- PoE classes: 60 W and 90 W at the source for the two highest types — [Omada](https://support.omadanetworks.com/lk/document/14211/). Proper injectors ask first. "Passive" 24 V ones send power at once and can harm the wrong device — found in search extracts from [Omada passive injectors](https://store.omadanetworks.com/collections/passive-poe-injector) and [MikroTik forum](https://forum.mikrotik.com/t/passive-poe-standard/107898)
- **Judgement**: fault from a passive injector: a PC's network port is burnt while all else works. Repair: a network card, or the soldering station.

**52. Internet over house wires: powerline and MoCA**
- MoCA 2.5 (TV cable): 2.5 Gb at best, Actiontec ECB7250 has a 2.5 Gb port — [Newegg](https://www.newegg.com/actiontec-ecb7250k02-moca-2-5-to-2-5-gbps-ethernet-port/p/N82E16812109012). Powerline suffers from surge strips — [PCWorld](https://www.pcworld.com/article/428655/powerline-vs-moca-which-alternative-networking-technology-is-the-best.html) (2015) — and from some safety breakers — [TRENDnet](https://www.trendnet.com/press/resource-library/moca-hpna-powerline)
- **Judgement**: "slow" job where the cure is to move the plug from the strip to the wall.

**53. 5G modem card and back-up line**
- Quectel RM520N-GL: M.2 Key B, 30 x 52 x 2.3 mm, up to 2.4 Gbps down on pure 5G — [Quectel](https://www.quectel.com/product/5g-rm520n-series/)
- **Judgement**: wider than an SSD, with four aerial leads the size of a pin head and a SIM slot. For the shop or café that must take card payments when the line is down.

**54. KVM switch (one desk, two PCs)**
- StarTech two-PC, two-screen DisplayPort 1.4 model with 10 Gb USB ports — [CDW](https://cdw.com/product/startech.com-2-port-dual-monitor-displayport-1.4-kvm-switch-8k-60hz-4k-1/7957126). Level1Techs sells similar ones — [store](https://www.store.level1techs.com/products/p/14-kvm-switch-dual-monitor-2computer-z5erd-n6mbj)
- Faults: black screen after switching, windows that jump, refresh rate that falls back, mostly from poor handling of the screen's identity data (EDID) — [TESmart](https://www.tesmart.com/blogs/news/displayport-2-1-monitors-and-kvm-switches-uhbr-dp80-dsc-and-real-world-compatibility-explained) (a seller), [user case](https://forum.level1techs.com/t/dell-monitor-goes-black-after-switching-hdmi-2-1-kvm-inputs/258869)
- **Judgement**: the "bench dock" in the game is a cousin of this. A KVM for home-office people fits the "desk" wish.

**55. KVM over IP (repair a PC from far away)**
- JetKVM: 60 x 43 x 31 mm, $69 at launch, 1080p at 60 frames, add-on boards for power buttons — [CNX Software](https://www.cnx-software.com/2025/03/21/jetkvm-a-69-kvm-over-ip-solution-with-open-source-software/). Delay claimed 30 to 60 ms — [Gigazine](https://gigazine.net/gsc_news/en/20251028-jetkvm); 80 ms measured in an early test — [Jeff Geerling](https://www.jeffgeerling.com/blog/2024/jetkvm-tiny-ip-kvm-thats-not-apple-watch/)
- GL.iNet Comet: 80 x 60 x 17.5 mm, 85 g, $89.99, works at BIOS level; power board about $13 — [TechRadar](https://www.techradar.com/pro/phone-communications/gl-inet-comet-gl-rm1-review). PiKVM V4 Plus: 120 x 68 x 44 mm, 0.35 kg — [Pimoroni](https://shop.pimoroni.com/products/pikvm-v4-plus)
- **Judgement**: strong pick. As a part it goes inside the customer's server; as a shop upgrade it opens remote jobs that take no place on the shelf.

**56. Print server**
- IOGEAR GPSU21 does not work with multifunction printers — [B&H](https://www.bhphotovideo.com/c/product/447126-REG/Iogear_GPSU21_GPSU21_Single_Port_USB_2.html). StarTech PM1115UW is still listed with drivers up to Windows 11 — [data sheet](https://media.startech.com/cms/pdfs/pm1115uwgb_datasheet.pdf)
- **Judgement**: weak pick: old, slow technology.

**57. Dummy screen plug**
- A thumb-size HDMI plug that makes a PC with no screen believe one is there, with its identity held in a small rewritable chip — [Hackaday](https://hackaday.com/?p=787299)
- **Judgement**: costs almost nothing and cures a baffling fault (remote control of a server stuck at a tiny picture). Good as a cheap, funny item.

### Inferences
- One new card type, "wired network", with speeds of 2,500, 10,000 and 25,000 follows the pattern the Wi-Fi cards already use.
- Hot modules and hot adapter cards (15, 46, 47) could share one rule: "needs a fan nearby".

### Gaps
- No reliable speed test of current powerline sets, and no size or watt figures for mesh units.
- No source found for the common fault of a cheap copper-clad network cable failing with PoE.
- A DisplayPort 2.1 KVM from a named maker was not confirmed.

## Which workshop tools exist?

### Takeaway
Tools are the best value for the game: each one can turn a guess into a reading. Thirteen kinds are worth thinking about, numbered 58 to 70.

### Cited Findings

**58. Power supply tester**
- Thermaltake Dr. Power III: reads +12, +5, +3.3 and standby voltage and the "power good" signal, and tells 150, 300, 450 and 600 W graphics plugs apart — [Thermaltake](https://www.thermaltake.com/news/view/index?id=1392). A "Pro" model with colour screen came in July 2026 — [TechPowerUp](https://www.techpowerup.com/350491/thermaltake-intros-dr-power-iii-pro-tester-for-atx-3-1-psus)
- Limit: said to put no load on the supply, so faults that show only under load are missed — [TechPowerUp comment](https://techpowerup.com/forums/posts/5223402) (a user, not the maker)
- **Judgement**: that limit is good for play: "passes the tester, still crashes in games".

**59. POST code card**
- Shows the start-up code on two digits — [Wikipedia](https://en.wikipedia.org/wiki/POST_card). On modern boards the firmware must choose to send codes to a card, so many show nothing — [Hackaday](https://hackaday.com/2023/05/08/can-you-use-a-post-card-with-a-modern-bios)
- **Judgement**: for PCs that turn on but show no picture. It names the group (memory, graphics, processor), not the part. Sits well beside the "Good ear" skill.

**60. Drive duplicator and eraser**
- StarTech SM2DUPE11: M.2 NVMe, M.2 SATA and SATA drives, up to 7.5 GB a minute, erases to the NIST 800-88 standard, needs no PC — [CDW](https://www.cdw.com/product/startech-standalone-dual-bay-m.2-sata-nvme-duplicator-eraser-hdd-ssd-clone/6673233)
- Mistakes: the target must be as large as the source or larger — [duplicator manual](https://cdn.shopify.com/s/files/1/0108/1108/0768/files/PCIe_NVMe_Duplicator_User_Manual.pdf); drives in the wrong bays mean the good one is wiped — [StarTech guide](https://sgcdn.startech.com/005329/media/sets/N2-M2-SSD-DUPLICATOR_Manual/N2-M2-SSD-DUPLICATOR_QSG.PDF), [Simplecom manual](https://www.simplecom.com.au/media/linksforce/pdf/s/d/sd570_simplecom_manual.pdf)
- **Judgement**: the strongest tool idea: two bays, SOURCE and TARGET, one button, and a real mistake to make. It fills a gap between a plain drive swap and the rescue rig.

**61. Drive crusher and shredder**
- Degaussers do nothing to an SSD — [Data Center Dynamics](https://www.datacenterdynamics.com/en/opinions/hard-drives-vs-ssds-how-destruction-methods-must-evolve-with-technology/). Garner's SSD-1 tool punches drives up to 0.5 inch thick with 90 spikes — [Garner at B&H](https://www.bhphotovideo.com/c/product/1675336-REG/garner_dd_1xt5ssd_deguass_destroy_package_with.html)
- **Judgement**: paid jobs from a lawyer or clinic: destroy ten drives and prove it.

**62. USB-C cable and power tester**
- ChargerLAB KM003C: up to 50 V / 6 A (240 W), reads the chip inside the cable, about $221 at one shop — [Newegg](https://www.newegg.com/p/0X6-0FA5-003S0), [AnandTech](https://www.anandtech.com/show/18944). FNIRSI FNB58 is the smaller type — [Elektor](https://www.elektormagazine.com/review/fnirsi-fnb58-review?view=print)
- **Judgement**: finds the bad cable in the drawer that "charges but moves no data".

**63. Thermal camera**
- InfiRay P2 Pro for phones: 256 x 192 points, magnetic close-up lens with focus at about 5 cm — [Notebookcheck](https://www.notebookcheck.net/InfiRay-P2-smartphone-infrared-camera-review-Tiny-even-with-a-macro-lens.747278.0.html); $249, or $299 with the lens — [TechWalls](https://www.techwalls.com/infiray-p2-pro-thermal-camera-review/). FLIR ONE Edge Pro: 160 x 120, $529 — [FLIR](https://www.flir.com/products/flir-one-edge-pro/)
- Use: a shorted part lights up as a hot spot when a little current is fed in — [Altium](https://resources.altium.com/p/using-thermal-camera-pcb-diagnostics), [ACDI](https://www.acdi.com/troubleshooting-electronic-board-power-rail-shorts-with-a-thermal-camera/)
- **Judgement**: the best-looking tool. A colour view of an open PC shows a dry cooler, a dead fan, a cooking SSD (items 1, 2, 5), a hot network plug (47) or a short. One tool, many faults.

**64. Bench power supply with current limit**
- Start at about 0.5 A at the board's normal voltage and raise in small steps — [ACDI](https://www.acdi.com/?p=4399). Weak ones collapse into a hard short and show nothing — [Rossmann forum](https://boards.rossmanngroup.com/forum/tools/37610-need-good-power-supply-solutions-that-does-work-for-classic-vcc-main-shorts)
- **Judgement**: it works as a pair with the thermal camera (63), so the two could be one upgrade.

**65. Hot air station**
- Quick 861DW: 1,000 W, 100 to 500 C, 120 litres a minute, 188 x 245 x 135 mm, 3.65 kg, three memory buttons — [Elektor](https://elektor.com/products/quick-861dw-hot-air-rework-station-1000-w), [review](https://clevercreations.org/quick-861dw-hot-air-rework-station-review/). $479 in one US listing — [TEquipment](https://tequipment.net/Quick/861DW-(220V)/Desoldering-Equipment/Rework-Stations)
- **Judgement**: the next step after the game's soldering station: chips with hidden feet, such as memory on a graphics card, need hot air and heat from below. Mistakes: small parts blown away, plastic sockets melted, a damp chip that pops.

**66. Ultrasonic cleaner**
- About 40,000 vibrations a second in special fluid — [Breakfixnow](https://breakfixnow.com.sg/?p=5409). A Crest tank with 2 gallons of water and 200 mL of cleaner is one repairer's set-up — [MacRumors forum](https://forums.macrumors.com/threads/how-cleaning-liquid-damaged-pcb-ultrasone.2132424/)
- Take off heatsinks and the BIOS battery first — [Beijing Ultrasonic](https://www.bjultrasonic.com/how-to-clean-a-motherboard/); keep displays, batteries, cameras, microphones and speakers out — [BestPCBs](https://www.bestpcbs.com/blog/2026/10/ultrasonic-pcb-cleaner-safety/?format=md)
- **Judgement**: opens the job "I spilt tea in it": strip everything off, bath, dry overnight, rebuild.

**67. BIOS chip programmer**
- CH341A with a clip. The common black board feeds 5 V on its data lines though the chip wants 3.3 V — [OpenIPC](https://github.com/OpenIPC/wiki/blob/master/en/hardware-programmer-ch341a-voltage-fix.md), [EEVblog](https://eevblog.com/forum/repair/ch341a-serial-memory-programmer-power-supply-fix/75). Some users see no harm — [Level1Techs](https://winraid.level1techs.com/t/guide-using-ch341a-based-programmer-to-flash-spi-eeprom/30834/82?page=5)
- **Judgement**: saves a board that died in a failed BIOS update: a new kind of fault that needs a tool instead of a new part.

**68. Memory tester**
- Two kinds. Small lamp cards for DDR4 / DDR5 slots that show open or shorted lines, about $11 to $68 — [one Newegg listing](https://www.newegg.com/p/3C6-05CM-000U0). Full bench testers such as RAMCHECK LX, quoted at $2,495 for DDR4 — [TechPowerUp forum](https://techpowerup.com/forums/posts/3849275)
- **Judgement**: overlaps with the game's "Part tester". Skip, or make it look for a bad SLOT, not a bad stick.

**69. Network cable tester**
- Fluke LinkIQ: checks speed up to 10 Gb, wiring map with split pairs, length up to 305 m with the distance to the break, and PoE under load — [Fluke](https://www.fluke.com/en-us/product/network-cable-testers/copper/linkiq-duo)
- **Judgement**: a professional's tool, too dear for a small shop; a cheap lamp tester finds a broken wire but not a split pair. Weak pick unless the game gets jobs outside the shop.

**70. Microscope, borescope, oscilloscope and ESD mat (four smaller kinds)**
- Microscope: 7x to 45x zoom, 3.5x to 22.5x with the 0.5x lens that gives more room for hands — [AmScope at Walmart](https://www.walmart.com/ip/39557176)
- Borescope: Teslong NTS500, 5.5 mm probe, two lenses, 5-inch screen, front view sharp from 30 to 100 mm — [B&H](https://www.bhphotovideo.com/c/product/1727982-REG/teslong_tsnts500d55dl3_nts500_dual_lens_inspection_camera.html)
- Oscilloscope: Rigol DHO804, four channels, 70 MHz, 12-bit, 265 x 162 x 77 mm, 1.78 kg — [Batronix](https://www.batronix.com/shop/oscilloscopes/Rigol-DHO804.html), [distributor](https://www.testequity.com/product/20002525-DHO804); $439 — [Transcat](https://www.transcat.com/rigol-dho804-70mhz-1-25gsa-s-4-channels)
- ESD mat: common size 2 x 3 ft; surface 10^6 to 10^9 ohms. The wrist strap has a 1 megohm resistor and must not be earthed through the mat — [Desco](https://statguard.descoindustries.com/QuestionsAndAnswers/ShowQuestion.aspx?i=1113), [3M sheet](https://www.farnell.com/datasheets/4426137.pdf) (which of the two gives each figure was not checked)
- **Judgement**: the oscilloscope is the partner of item 58: it shows the ripple the simple tester misses. The mat is a good cheap first upgrade (a small chance less of killing a part, if the game wants that rule). The borescope finds dust or a lost screw without opening a tiny case.

### Inferences
- Tools with a real decision in them (60 duplicator, 63 thermal camera, 58 PSU tester with its blind spot, 67 BIOS programmer) suit the game better than tools that only read out the answer, because "Part tester" already does that.
- Order by price, low to high: ESD mat, dummy plug, PSU tester, POST card, BIOS programmer, thermal camera, oscilloscope, hot air, duplicator, ultrasonic bath.

### Gaps
- BGA rework machines with heat from below: no model or price confirmed.
- Load and ripple limits of the Dr. Power III are not stated by the maker in what I found.
- The StarTech duplicator's size and weight could not be read (data sheet would not load).

## What goes wrong with each?

### Takeaway
The most useful real faults are those in which NO part is broken: a pin, a setting, a slot or a wrong pairing. These need knowledge instead of a swap, and the game has few of them now.

### Cited Findings

| Fault | What the customer sees | Real cause and cure | Source |
|---|---|---|---|
| Rebuild takes 9 days | The NAS is slow, one lamp blinks | Shingled drive in a ZFS array; use CMR | [ServeTheHome](https://www.servethehome.com/wd-red-smr-vs-cmr-tested-avoid-red-smr/2/) |
| Second drive dies in the rebuild | All files gone | Read errors, equal age of drives, or a healthy consumer drive thrown out for answering late. RAID 5 has no margin left; RAID 6 survives one more | [Rossmann Group](https://rossmanngroup.com/problems/nas-raid-rebuild-data-loss) |
| Drive spins in the USB box, not in the PC | "Dead" drive | 3.3 V on the third power pin; tape or adapter | [Tom's Hardware](https://www.tomshardware.com/news/hdd-sata-power-disable-feature,36146.html) |
| Only one of four SSDs shows | "Three dead drives" | Slot not split in the BIOS | [datacenterdisk](https://datacenterdisk.com/questions/pcie-bifurcation-not-detecting-all-nvme-drives) |
| SATA drive vanished after adding an SSD | Old photos gone | M.2 slot and SATA port share a line; move the cable | [ASRock forum](https://forum.asrock.com/printer_friendly_posts.asp?TID=7565) |
| Graphics card at half its lanes | A little slower | Second M.2 slot takes 8 lanes from the x16 slot | [PC Games Hardware](https://www.pcgameshardware.de/SSD-Hardware-255552/News/Grafikkarten-Mainboard-Lane-Anbindung-16x-8x-1556832/) |
| M.2 drive fits but is not seen | "Bad SSD" | SATA M.2 drive in a slot that takes NVMe only | [ASRock forum](https://forum.asrock.com/printer_friendly_posts.asp?TID=15127) |
| SSD slows after a minute | Copies start fast, then crawl | No heatsink, or the fan plug is out | [Tom's Hardware](https://www.tomshardware.com/news/crucial-pcie-5-ssd-trottles-without-cooler) |
| All drives drop at once | Random errors when busy | Adapter card overheats; add a fan | [Broadcom](https://www.broadcom.com/support/knowledgebase/1211258248175/controller-is-overheating) |
| Black screen in games, upright card | Screen goes dark | Riser cable errors; seat the card in the slot or lower the PCIe speed | [AMD](https://www.amd.com/en/resources/support-articles/faqs/PA-270.html), [Igor's Lab](https://www.igorslab.de/en/blackscreens-and-data-loss-when-the-pci-sig-falls-into-the-tolerance-trap-and-pciexpress-gen5-fails-at-the-edge-of-the-card-investigative/) |
| PC dies in a power cut in spite of the UPS | "The UPS is useless" | Stepped wave upsets the power supply; buy a sine wave model | [APC community](https://community.se.com/t5/APC-UPS-for-Home-and-Office-Forum/Active-PFC-PSU-requires-A-sine-wave-generatin-UPS/td-p/307575) |
| Array missing after moving drives | "RAID gone" | "Foreign" drives: import, never clear | [Dell](https://www.dell.com/support/kbdoc/en-us/000139205) |
| No link on fibre | No lamp | Two strands swapped, wrong pair of modules, or dirt | [Meraki](https://documentation.meraki.com/Platform_Management/Dashboard_Administration/Troubleshooting_and_Support/Troubleshooting/Basic_SFP_troubleshooting_guide) |
| Network drops for seconds | Games lag out | Energy saving in the 2.5 Gb chip; switch off, new driver, or a card | [AnandTech](https://www.anandtech.com/show/18755) |
| "New" drive with thousands of hours | A bargain | Used drive with reset counters | [Heise](https://heise.de/-10254518) |
| Tape drive says "c" | "Stuck" | First-load calibration; wait up to 2 hours | [Dell](https://www.dell.com/support/kbdoc/en-us/000191878/a-new-piece-of-lto9-media-may-take-longer-than-expected-to-become-ready) |
| Clone wiped the good drive | Data gone | Source and target swapped | [StarTech](https://sgcdn.startech.com/005329/media/sets/N2-M2-SSD-DUPLICATOR_Manual/N2-M2-SSD-DUPLICATOR_QSG.PDF) |

- High failure numbers can mislead. One 16 TB model showed 16.95% for a quarter in 2025, because drives were taken out for a firmware update — [Blocks & Files](https://www.blocksandfiles.com/disk/2025/11/13/backblaze-reports-disk-drive-failure-rates-for-q3/1720504). The next quarter it was 4.14% — [Backblaze](https://www.backblaze.com/blog/backblaze-drive-stats-for-2025/) (opened)

### Inferences
- Dead drive in a hot-swap bay: to tell a dead drive from a dead bay, move the drive to another bay. If the fault moves with it, it is the drive. This three-move test would work well by hand in the game, and also fits items 20, 30, 36 and 37.
- Pulling the wrong drawer from a weakened array is the one mistake a player should be able to make and regret. I found only one forum case of it — [Zyxel community](https://community.zyxel.com/en/discussion/comment/27694/)
- My 20 strongest picks, by fun to handle, clear look and new kind of puzzle: 2 SSD with fan, 6 ruler SSD, 12 two-arm drive, 9 shingled drive as a hidden trait, 17 four-drive card, 20 hot-swap cage, 21 M.2 drawer, 23 shucked drive, 26 keypad drive, 27 tape drive, 30 four-bay NAS, 36 cluster board, 38 four-card workstation, 41 twin power supply, 42 UPS, 45 10 Gb card, 47 SFP+ modules, 55 KVM over IP, 60 duplicator, 63 thermal camera.
- Weakest picks: 56 print server, 52 powerline, 68 memory tester, 11 host-managed drive as something to sell.

### Gaps
- No measured rates found for how often each fault happens in a small repair shop. The order above is not a ranking by frequency.
- Many fault reports come from forums. They show that a fault exists, not how common it is.
