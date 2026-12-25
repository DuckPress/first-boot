# Custom PC water loops built from separate parts

Reading notes for the writer:
- Checked December 2026. Items marked **(snippet)** were seen only as a search-result extract, because the page itself refused automated access. Treat them as slightly weaker.
- Items marked **(older)** predate 2020. The physics has not changed; prices and models have.
- Brand and product names appear only so the source can be checked. The game should use invented names.
- "Inferences" are my own arithmetic or design readings, not sourced facts.

## 1. What does each part do, which are essential, and what types, sizes and prices exist?

### Takeaway
A working loop needs a pump, a radiator with fans, at least one block, fittings, tubing and coolant. A reservoir is not strictly needed for cooling, but it feeds the pump, takes the fill and collects air. The two real pump choices are a larger, quieter, high-flow type ("D5") and a smaller, noisier, high-pressure type ("DDC").

### Cited Findings

**Pump**
- Two pump families dominate, D5 and DDC. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc), [HYTE](https://hyte.com/blog/beginners-guide-to-custom-liquid-cooling)
- D5 type: 1100-1500 L/h maximum flow, 3.5-3.9 m head, 18-23 W, about 62 mm diameter by 130 mm tall with housing, near silent at low speed. — [FormulaMod, a parts seller](https://www.formulamod.net/blogs/new/d5-vs-ddc-pump-comparison-ai-workstation)
- DDC type: 10-18 W, about 63 x 63 x 38 mm, audible hum at all speeds, more vibration, more easily hurt by debris. — [FormulaMod](https://www.formulamod.net/blogs/new/d5-vs-ddc-pump-comparison-ai-workstation)
- DDC figures conflict. FormulaMod gives 300-600 L/h and 4.0-5.2 m; a pump maker gives 1000 L/h and 5.2 m, or 7 m for the stronger model. — [FormulaMod](https://www.formulamod.net/blogs/new/d5-vs-ddc-pump-comparison-ai-workstation); contradicted by [EKWB (snippet)](https://www.ekwb.com/?p=6004)
- These are no-restriction maximums. Real flow in a loop is much lower: one test loop ran at about 60 L/h (low pump speed) and 170 L/h (higher). — [Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/does-the-order-of-the-loop-matter-for-water-cooling/)
- Rated life is 40,000-50,000 hours (4.5-5.7 years of non-stop running) for both types. The seller suggests replacing at 3-4 years of 24/7 use. — [FormulaMod](https://www.formulamod.net/blogs/new/d5-vs-ddc-pump-comparison-ai-workstation)

**Reservoir**
- Used for filling and bleeding air. Its size does not affect cooling. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- Tube reservoirs are the most common type. — [HYTE](https://hyte.com/blog/beginners-guide-to-custom-liquid-cooling)
- Bay reservoirs sit in a 5.25-inch drive bay. They are easy to fill but are dying out because new cases lack the bays. — [HardForum thread (snippet)](https://hardforum.com/threads/reservoir-question.2025866/latest)
- Distribution plates are flat panels with internal channels that act as reservoir and tube routing. They are usually made for one location in one specific case, often include the pump, and are expensive. — [Titan Rig (snippet)](https://www.titanrig.com/blog/post/water-cooling-components-distribution-plates)
- A compact cube pump and reservoir combo measures 114 x 114 x 58 mm and holds 180 ml. — [AnandTech, 2020 (snippet)](https://www.anandtech.com/show/15550)
- The smallest form is a CPU block with the pump and a tiny reservoir built in. — [Superflux build log](https://superflux.dev/blog/sff-pc-part-2)

**Radiator**
- Named by fan support: 240 mm takes two 120 mm fans. Common thicknesses are 30, 45, 60 and 85 mm. A 45 mm radiator is a good compromise. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- One seller's classes: slim 25-30 mm, standard 35-45 mm, thick 55-65 mm; lengths 120, 240, 360 and 480 mm. — [FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling)
- A "240 mm" radiator is really about 272-293 mm long and 124 mm wide because of its end tanks. Listings disagree by up to 15 mm for the same model. — [Galaxus, 30 mm model (snippet)](https://galaxus.de/en/s1/product/alphacool-nexxxos-st30-full-copper-x-flow-240mm-120-mm-water-cooling-radiators-5712118), [Galaxus, 45 mm model (snippet)](https://galaxus.de/en/s1/product/alphacool-nexxxos-xt45-full-copper-x-flow-240mm-120-mm-water-cooling-radiators-5712133)
- Fans add 25-30 mm to the thickness. A 45 mm radiator with 30 mm fans makes a 75 mm stack. — [Tom's Hardware ITX build](https://www.tomshardware.com/pc-components/cooling/showstopper-build-greyscale-custom-looped-itx-pc-pushes-the-form-factor-to-its-limits/3)

**Blocks**
- Types: CPU block; full-cover graphics block; universal graphics block, which cools only the chip; monoblock, which cools the CPU and the motherboard's power stages. — [HYTE](https://hyte.com/blog/beginners-guide-to-custom-liquid-cooling)
- Bare copper versus nickel plating makes little temperature difference. Users report roughly 0-0.5 °C. A review says plating thickness does not make a major difference by itself. — [Overclockers UK forum (snippet)](https://forums.overclockers.co.uk/threads/copper-v-nickel-plated.18322027), [TechPowerUp (snippet)](https://techpowerup.com/review/ekwb-ek-velocity-cpu-block/5.html)
- Bad nickel plating can flake. One large maker had reports of this and blamed distilled water used with silver or copper sulphate additives; users disputed that. **(older)** — [EKWB (snippet)](https://www.ekwb.com/?p=2709)

**Prices (US dollars unless noted)**

| Part | Price found | Source |
|---|---|---|
| Pump only, value brands | D5 $35-55, DDC $25-45 | [FormulaMod](https://www.formulamod.net/blogs/new/d5-vs-ddc-pump-comparison-ai-workstation) |
| Pump only, premium brands | D5 $90-130, DDC $70-100 | same |
| Pump and reservoir, value | D5 $65-85, DDC $45-65 | same |
| Pump and reservoir, premium | D5 $150-200, DDC $120-160 | same |
| Pump in distribution plate | D5 $80-120, DDC $65-100 | same |
| Premium D5 pump and tube reservoir | $169.99 | [Corsair (snippet)](https://www.corsair.com/p/CX-9040006-WW) |
| Radiator 240 mm, premium | $74.99 | [Tech Insider, Nov 2026](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/) |
| Radiator 360 mm, premium | $154.99 | same |
| Radiator 360 x 30 mm, value | $56.43 | [FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling) |
| Radiator 480 x 40 mm, value | $83.12 | same |
| CPU block | $80-150 (weak source); $74.99 in 2019 | [ExpertBeacon (snippet)](https://expertbeacon.com/is-it-expensive-to-water-cool-a-pc/); [PC Perspective 2019 (snippet)](https://pcper.com/2019/08/corsair-hydro-x-series-liquid-cooling-review/) |
| Graphics block, older top card, value | $175.08 | [Newegg (snippet, undated)](https://www.newegg.com/Water-Liquid-Cooling/BrandSubCat/ID-86963-575/Page-18) |
| Graphics block, RTX 5090 class | $275-425 | [Tech Insider, 2026 (snippet)](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/) |
| Soft tubing, 3 m | $16.99 | [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/) |
| Fittings | $20-60 a set (weak source) | [Cost guide (snippet)](https://new.risingsunartscentre.org/news/water-cooling-a-pc-cost-guide-2026.html) |
| Complete CPU-only kit | $599.99 with 360 mm radiator, pump/reservoir, block, 8 hard fittings, 3 m hard tube | [Corsair (snippet)](https://www.corsair.com/p/CX-9070005-WW) |
| Shop labour, custom soft-tube build | $399.99 (Aug 2026) | [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/) |

- Whole-loop parts estimates disagree. One 2026 guide says roughly $600-1,000; it also quotes a value-brand seller at $150-250 for CPU only and $400-700 for CPU plus graphics card. — [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)

### Inferences
- Archetypes that fall out of the data: quiet big pump, small loud pump, cube combo for small cases, tube combo as the flexible default, distribution plate as the expensive case-locked option, bay reservoir as a retro part.
- Suggested game price bands, rounded from the table: pump/reservoir combo $60-170, 240 mm radiator $45-75, 360 mm $55-155, CPU block $60-150, graphics block $150-400, tubing $10-20. The 240 mm lower bound is my own scaling from the 360 mm value price.
- Copper versus nickel should be a cosmetic and upkeep choice in the game, not a performance one.

### Gaps
- No reliable 2026 price for one litre of coolant, a bare reservoir, or a single fitting.
- Fittings and CPU block prices rest on weak sources.

## 2. How much heat does radiator area handle?

### Takeaway
The rule of thumb is one 120 mm section per 80-100 W. Older lab-derived figures show a slim section moving only about 50-60 W per 10 °C of coolant rise at quiet fan speeds, so the rule really means "about 15-20 °C above room temperature". Fan speed matters far more than thickness until fans run fast.

### Cited Findings

**Rules of thumb**
- 120 mm of radiator for every 80-100 W. — [Corsair (snippet)](https://www.corsair.com/ca/en/explorer/diy-builder/cpu-coolers/what-size-radiator-do-i-need-to-cool-my-pc/)
- 120 mm per 100 W plus one spare 120 mm section; add another 120 mm for near-silent fans (600-800 rpm) or rooms of 30 °C and above. — [FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling)
- Minimums at 1,500-2,000 rpm: 120 mm for a CPU of up to 8 cores; 240 mm with a mid-range graphics card; 360 mm with a high-end card; 360 + 240 mm for a 12-core or larger CPU with a high-end card. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- One seller's chart, minimum / quiet: 160 W card 240 / 360 mm; 285 W card 360 / 480 mm; 450 W card 600 / 720 mm; 575 W card 720 / 840 mm. — [FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling)

**Coolant temperature scale**
- Coolant minus room temperature: under 15 °C excellent, 15-20 °C good, above 20 °C radiator-limited. Aim for coolant under 50 °C at 800-1200 rpm in a 22-25 °C room. — [FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling)
- Pump bearings wear faster above 50 °C coolant. — [FormulaMod](https://www.formulamod.net/blogs/new/d5-vs-ddc-pump-comparison-ai-workstation)

**Measured or lab-derived numbers (older; second-hand)**
- A slim 30 mm-thick 360 mm radiator at 10 °C coolant rise, fans on one side: 150 W at 1000 rpm, 181 W at 1250, 199 W at 1400, 242 W at 1800, 281 W at 2200. Fans on both sides: 182, 219, 241, 293, 340 W. — [Tom's Hardware forum, 2015, quoting the Overclock.net estimator](https://forums.tomshardware.com/threads/radiator-size-for-cpu-gpu.2203720/)
- Watts per 120 mm section by thickness, quoted from Martin's Liquid Lab (2012): — [same thread](https://forums.tomshardware.com/threads/radiator-size-for-cpu-gpu.2203720/)

| Thickness | 1250 rpm | 1800 rpm | 2200 rpm |
|---|---|---|---|
| 30 mm | 60 W | 81 W | 91 W |
| 45 mm | 61 W | 86 W | 102 W |
| 60 mm | 63 W | 90 W | 109 W |
| 80 mm | 66 W | 94 W | 122 W |

- The thread does not state the coolant rise for this table. It labels the 60 mm row "30mm", an apparent typo since the same post calls that model the 60 mm one. — [same thread](https://forums.tomshardware.com/threads/radiator-size-for-cpu-gpu.2203720/)
- The same post also gives a more generous generic rule of 83 W at 1000 rpm up to 170 W at 2200 rpm per 120 mm. This does not match its own table. — [same thread](https://forums.tomshardware.com/threads/radiator-size-for-cpu-gpu.2203720/)
- A radiator maker claims far more: about 350 W per 10 °C for a 240 mm radiator at 1800 rpm. — [EKWB (snippet)](https://www.ekwb.com/?p=7872)
- 140 mm sections give about 36% more than 120 mm; fans on both sides about 21% more. — [same Tom's Hardware thread](https://forums.tomshardware.com/threads/radiator-size-for-cpu-gpu.2203720/)
- A lab test of a very thick radiator for 140 mm fans found fans on both sides gave 16.5% more at 750 and 1300 rpm, 21% at 1850 rpm. **(older, 2015)** — [XtremeRigs](https://xtremerigs.net/2015/11/08/hwlabs-sr2-multi-port-radiator-review/4)

**Thickness**
- Lab test, two 420 mm radiators: the thinner, denser one matched the thicker one overall (0.1% apart). The thicker one led by about 2% at 1850 rpm with fans on one side. **(older, 2015)** — [XtremeRigs](https://xtremerigs.net/2015/10/06/ek-ce-420-radiator-review/5)
- Going from 30 to 60 mm on a 360 mm radiator adds only about 11 W at 1400 rpm. — [HardForum (snippet)](https://hardforum.com/threads/how-important-is-45mm-and-60mm-to-you.1777679/)
- A seller claims bigger gains: standard 15-25% better than slim, thick 25-40% better at high fan speed. It agrees thick radiators gain little at 600-900 rpm. — [FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling); contradicted by the lab-derived table above
- Radiator output depends much more on fan speed than on water flow. — [EKWB (snippet)](https://www.ekwb.com/?p=7872)

### Inferences
- The thickness table matches the 360 mm figures divided by three (181/3 = 60, 242/3 = 81), so it is almost certainly also at a 10 °C coolant rise.
- Thickness gain over 30 mm from that table: 45 mm is +2% / +6% / +12% at 1250 / 1800 / 2200 rpm; 60 mm is +5% / +11% / +20%.
- Simple game formula: coolant rise (°C) = heat (W) x 10 / (sections x watts per section at that fan speed). Coolant temperature = room + rise.
- Check: 100 W on one slim section at 1250 rpm gives 100 x 10 / 60 = about 17 °C, which lands in the "good" band. The rule of thumb and the lab numbers agree.
- Suggested watts per slim section per 10 °C: 50 (1000 rpm), 60 (1250), 66 (1400), 81 (1800), 91 (2200). Multiply by 1.36 for 140 mm sections and 1.2 for fans on both sides.
- Suggested coolant bands for the game: under 40 °C good, 40-50 °C warm, above 50 °C warning, above 60 °C soft tubing or PETG risk. The 60 °C line is a design suggestion, not a sourced limit.

### Gaps
- I could not read 2020s test tables (TechPowerUp refuses automated access; XtremeRigs publishes its values as images). Newer radiators may do better than these 2012 figures.
- The gap between the maker's 350 W claim and the lab-derived figures is unexplained; test conditions were not visible.

## 3. Does the order of parts in the loop matter?

### Takeaway
Only one order rule is strict: the reservoir must directly feed the pump inlet so the pump never runs dry. Order of blocks and radiators changes temperatures by about 1-5 °C, and only the low-flow case reaches the top of that range.

### Cited Findings
- **Real:** put the reservoir directly before the pump, or attached to it, so the pump does not run dry. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- **Real:** the pump must not run without coolant; it damages the pump. — [Corsair manual (snippet)](https://corsair.com/explorer/diy-builder/custom-cooling/icue-link-XD5-rgb-elite-pump-reservoir)
- **Real:** a tube combo should stand upright with the pump below the tube. On its side only about 2 cm of coolant covers the inlet, so it can suck air. — [Corsair (snippet)](https://www.corsair.com/zh/en/explorer/diy-builder/custom-cooling/can-i-mount-my-xd5-pumpreservoir-sideways-or-horizontal/)
- **Real:** blocks have a marked inlet and outlet. See section 6 for the cost of getting it wrong.
- **Mostly myth:** "a radiator must sit between the CPU and graphics card". Placing a radiator before or after a block makes little difference once the loop has warmed up. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- Measured: with an RTX 4090 at full load, coolant warmed about 5 °C across the card at 60 L/h, and about 2 °C at 170 L/h. A CPU placed after the card would run an estimated 5 °C hotter at low flow or 3 °C hotter at high flow. — [Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/does-the-order-of-the-loop-matter-for-water-cooling/)
- Another source puts the whole order effect at 1-2 °C. — [FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling)
- **Myth:** more flow is always better. Above a few hundred litres per hour, blocks gain little. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- Example order: radiator, reservoir, pump, graphics block, CPU block, back to radiator. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)

### Inferences
- Physics check: 450 W into 170 L/h of water raises it about 2.3 °C, and into 60 L/h about 6.5 °C, which fits the measured values.
- Game rule: reject or penalise only "pump not fed by reservoir". Allow any other order, with at most a small bonus (1-3 °C) for CPU before graphics card. A customer or junior tech who insists on "radiator between each part" is a good myth-busting dialogue.
- One closed loop is enough; every part needs one tube in and one out. Two inlets or two outlets joined, or a part left out of the ring, is a true assembly fault.

### Gaps
- No controlled test found comparing "reservoir before pump" with "reservoir elsewhere". The rule rests on fill and priming practice.

## 4. What must match?

### Takeaway
Hard rules: fitting type and size must match the tube, the CPU block needs the right socket bracket, a full-cover graphics block fits only its card, and aluminium must not share a loop with copper. The thread on nearly every port is one standard (G1/4), so fittings screw into anything.

### Cited Findings

**Fittings and tubing**
- Nearly all fittings use the G1/4 thread. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- Hard-tube fittings do not seal on soft tube, or the other way round; the loop will leak. — [Corsair](https://www.corsair.com/explorer/diy-builder/custom-cooling/hard-tubing-vs-soft-tubing-which-is-better/)
- Fitting size must match tubing size; colour and style are free choice. — [HYTE](https://hyte.com/blog/beginners-guide-to-custom-liquid-cooling)
- Soft sizes seen in use: 10 mm inside / 13 mm outside (3/8 x 1/2 inch) and 10 / 16 mm (3/8 x 5/8 inch). — [Koolance](https://koolance.com/fitting-single-compression-for-10mm-x-13mm-3-8in-x-1-2in-fit-v10x13) (snippet), [Tom's Hardware](https://www.tomshardware.com/pc-components/cooling/showstopper-build-greyscale-custom-looped-itx-pc-pushes-the-form-factor-to-its-limits/3)
- Near sizes can work: a builder used 10/16 mm fittings with 9.5/15.9 mm tube without trouble. — [Superflux](https://superflux.dev/blog/sff-pc-part-2)
- Hard tube comes in 12 mm and 14 mm outside at one large brand, with the same inside diameter. 12 mm suits compact builds and 14 mm is easier to cut. — [Corsair](https://www.corsair.com/explorer/diy-builder/custom-cooling/hard-tubing-vs-soft-tubing-which-is-better/)
- Tube bore from 6 to 13 mm makes no noticeable temperature difference. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- Hard versus soft gives the same temperatures. Hard takes roughly twice the time and needs cutting and bending tools. Soft can kink. — [Corsair](https://www.corsair.com/explorer/diy-builder/custom-cooling/hard-tubing-vs-soft-tubing-which-is-better/)
- PETG bends easily but softens at high coolant temperature. Acrylic is harder to bend but takes more heat. For soft tube, EPDM rubber is plasticiser-free and does not leach. — [HYTE](https://hyte.com/blog/beginners-guide-to-custom-liquid-cooling)
- Clear soft tube can yellow with UV exposure. — [Corsair](https://www.corsair.com/explorer/diy-builder/custom-cooling/hard-tubing-vs-soft-tubing-which-is-better/)

**Blocks**
- Match the CPU block to the socket and the graphics block to the exact card. — [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)
- Graphics blocks are model-specific. They need thermal paste on the chip and pads on memory and power stages. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- A new graphics card therefore needs a new block, plus the full leak test again. — [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)
- Some small pump/block combos come in socket-specific versions (one build used the AMD version). — [Superflux](https://superflux.dev/blog/sff-pc-part-2)

**Metals**
- Copper with brass or nickel is fine. Copper with aluminium corrodes quickly. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- Inhibitors in coolant slow this but do not stop it. — [Corsair (snippet)](https://corsair.com/explorer/diy-builder/custom-cooling/can-i-use-copper-and-aluminum-in-the-same-loop)
- Avoid aluminium unless every metal part in the loop is aluminium. — [HYTE](https://hyte.com/blog/beginners-guide-to-custom-liquid-cooling)
- Clue for spotting a cheap aluminium radiator: a 360 mm unit under 400 g is suspect. — [FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling)

**Coolant**
- Use premix, or distilled water plus corrosion inhibitor and biocide. Never tap water. One litre covers a 240 mm radiator with one or two blocks. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- Clear coolant lasts longer than coloured, because it has less in it to drop out. — [Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/how-often-should-i-change-the-coolant-in-my-custom-cooling-loop)
- Opaque or pastel coolants can drop white particles. — [Watercooling UK (snippet)](https://www.watercoolinguk.co.uk/common-watercooling-problems-and-how-to-fix-them/)
- A builder's report: pastel and shimmer mixtures usually cause problems if not changed regularly. — [HWCooling (snippet; the extract did not make clear which result it came from)](https://www.hwcooling.net/en/?p=37169)

### Inferences
- Coolant tiers for the game: clear (12+ months, no clog risk), dyed (about 12 months, can stain), pastel (about 6 months, clog risk), shimmer (weeks to a few months, show builds only). Only the clear-beats-coloured and pastel-is-riskier ordering is sourced; the month figures for the last three are design suggestions.
- Backplates and outer trim can be aluminium safely, because they never touch coolant. The Superflux build used an aluminium backplate.

### Gaps
- 16 mm hard tube is widely sold but I did not capture a source for it.
- No maker's official lifetime for pastel or shimmer coolant was readable.

## 5. Procedure from assembly to first start, and maintenance

### Takeaway
Dry-fit, air test at about 0.2-0.5 bar for 5-15 minutes, fill with only the pump powered, bleed for hours with top-ups, soak for 6-24 hours with tissue at each joint, then power the PC. Change coolant about yearly.

### Cited Findings

**Assembly**
1. Rinse new radiators with deionised water to clear factory debris. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
2. Hand-tighten fittings, cap every open port, and put a drain valve at the lowest point. — [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)
3. Soft tube: slide on the locking ring, push the tube over the barb (warm it in hot water if tight), tighten the ring. Cut slightly long, then trim. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)

**Air pressure test (no liquid)**
- Attach a tester to a spare reservoir port, pump to 0.3 bar, close the valve, wait 10 minutes. A falling gauge means a leak. Tighten all fittings first; if it persists, raise the pressure to the gauge's red line and listen for a hiss. — [Custom PC](https://www.custompc.com/how-to-leak-test-water-cooling-loops)
- Other figures: about 3 psi (0.2 bar) — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc); 0.45 ± 0.15 bar for a loop and 0.6 ± 0.05 bar for a lone block, wait 5-15 minutes, ±0.02 bar drift is normal — [EK tester manual (snippet)](https://manuals.plus/m/be48161866e4381e64a417cad3ac6c768f38c496f50bbf31a46b955da2b71f04)
- The tester's maker says a passed air test makes the 24-hour wet test unnecessary. — [EK manual (snippet)](https://www.ekwb.com/shop/EK-IM/EK-IM-3831109848388.pdf); a 2026 guide still does both — [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)

**Fill and bleed**
1. Unplug the motherboard's 24-pin connector and use a jumper so the power supply runs only the pump. Put paper towels at blocks and fittings. — [Tom's Hardware forum guide](https://forums.tomshardware.com/faq/how-to-fill-your-custom-loop-test-for-leaks-and-maintain-the-loop.1525613)
2. Fill the reservoir, leaving about 2 cm at the top. — [Corsair manual (snippet)](https://corsair.com/explorer/diy-builder/custom-cooling/icue-link-XD5-rgb-elite-pump-reservoir)
3. Run the pump. When the level drops near empty, stop, top up, restart. Repeat until the level holds. — [Tom's Hardware forum guide](https://forums.tomshardware.com/faq/how-to-fill-your-custom-loop-test-for-leaks-and-maintain-the-loop.1525613)
4. Bleed at full pump speed and tilt the case to free air at the top of the radiator. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
5. Gurgling can last several hours. Vary pump speed and check the level every hour. In a small reservoir a fast pump can hinder bleeding. — [Custom PC](https://www.custompc.com/how-to-leak-test-water-cooling-loops)
6. Soak: 24 hours or longer — [Tom's Hardware forum guide](https://forums.tomshardware.com/faq/how-to-fill-your-custom-loop-test-for-leaks-and-maintain-the-loop.1525613); or 6 hours with white tissue on each joint, then check again after a few days of use because warm-up can reveal slow leaks — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
7. First boot: fix the pump speed (about 65% for a D5), tie fans to coolant temperature, run a stress test, log temperatures. — [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)

**Draining**
- A drain port removes only about a third of the coolant. Open fittings away from the hardware for the rest, then flush with deionised water. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)

**Upkeep**
- Coolant change: about every 12 months, though some clear loops run for years untouched. — [Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/how-often-should-i-change-the-coolant-in-my-custom-cooling-loop); 12-24 months for premix — [Watercooling UK (snippet)](https://www.watercoolinguk.co.uk/how-much-does-it-cost-to-water-cool-a-pc/); every 6 months in an older guide and for non-stop workstations — [Tom's Hardware forum guide](https://forums.tomshardware.com/faq/how-to-fill-your-custom-loop-test-for-leaks-and-maintain-the-loop.1525613), [FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling)
- Dust cuts radiator airflow 10-20% over 6-12 months; clean every 6 months. — [FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling)
- Clean blocks by flushing backwards, opposite to normal flow, or better, open them and clean the fins. Flushing through the inlet pushes debris deeper. Use distilled water. — [Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/how-often-should-i-change-the-coolant-in-my-custom-cooling-loop)

### Inferences
- Minigame shape: pump the tester into the green zone (0.3-0.5 bar), hold, and read the needle. A steady needle passes; a slow fall means one loose ring; a fast fall means an open port or a missing ring. The loose-fitting hunt (hiss, then tighten) is a second beat.
- Shortcut trade-off for the player: skipping the air test saves time but risks finding the leak with liquid over hardware.
- Pump-only power is a natural safety check: powering the whole PC before the soak ends should be the costly mistake.

### Gaps
- No measured rate for how often home-built loops leak.

## 6. What goes wrong, and what does the owner notice first?

### Takeaway
Owners usually notice heat, noise (gurgling, rattling, grinding) or a falling reservoir level before they see liquid. The common causes are loose fittings, trapped air, clogged block fins and, less often, a dying pump.

### Cited Findings

| Fault | First symptom | Cause | Fix | Source |
|---|---|---|---|---|
| Fitting leak | Damp spot; reservoir level slowly falls | Fitting not tight, loose clamp | Reseat tube, hand-tighten, repeat the soak | [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/), [Tom's Hardware guide](https://forums.tomshardware.com/faq/how-to-fill-your-custom-loop-test-for-leaks-and-maintain-the-loop.1525613) |
| Trapped air | Gurgling or rattling | Air near the pump inlet or in the radiator | Tilt the case, run the pump longer | [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/) |
| Air lock | Pump spins but nothing flows; temperatures climb | Air pocket in the pump housing | Tilt or tap, fill the reservoir | [FTC Watercooling (snippet)](https://ftcwatercooling.com/?p=7987) |
| Clogged block | Hotter than usual, flow indicator slows | Debris, dye or pastel residue in the fine fins | Open and clean, or flush backwards | [Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/how-often-should-i-change-the-coolant-in-my-custom-cooling-loop), [Watercooling UK (snippet)](https://www.watercoolinguk.co.uk/common-watercooling-problems-and-how-to-fix-them/) |
| Bad or old coolant | Cloudy, faded, particles in reservoir | Growth or additives dropping out | Drain, flush, refill with biocide | [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/), [Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/how-often-should-i-change-the-coolant-in-my-custom-cooling-loop) |
| Corrosion or minerals | White or green residue at joints | Mixed metals, tap water | Replace the part, refill with distilled water | [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/) |
| Pump wearing out | Grinding, clicking, slow cold start | Bearing wear, hot coolant, debris | Replace promptly | [FormulaMod](https://www.formulamod.net/blogs/new/d5-vs-ddc-pump-comparison-ai-workstation) |
| Pump dead | Temperatures spike within minutes | Bearing, debris, no power | Shut down, replace | [FormulaMod](https://www.formulamod.net/blogs/new/d5-vs-ddc-pump-comparison-ai-workstation) |
| Badly seated graphics block | CPU normal, graphics card hot | Wrong pad thickness, uneven contact | Remount | [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/) |
| Kinked soft tube | Reduced flow, may appear only once warm | Tube too long or bent too tightly | Trim, reroute, or fit an anti-kink spring | [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc) |

- A user's CPU climbed to 90 °C in the setup screen and then shut down; the pump had been damaged by debris. — [AnandTech forum (snippet)](https://forums.anandtech.com/threads/custom-water-cooling-setup-has-failed-help.2565046/post-39815650)
- **Reversed block ports:** costs little. A maker measured 1.5 °C on a graphics chip. — [EKWB (snippet)](https://www.ekwb.com/?p=26456). A CPU block maker says only "slightly lower performance". — [Corsair (snippet)](https://www.corsair.com/explorer/diy-builder/custom-cooling/what-is-inlet-and-outlet-on-the-xc7-rgb-elite-cpu-water-block/)
- Over-tightening compression fittings, ragged tube ends and open ports are listed as common mistakes. — [Tech Insider](https://tech-insider.org/custom-water-cooling-loop-pc-build-2026/)
- From industrial tube fittings: a missing or pinched ring is the likeliest leak cause, a cut that is not square stops the seal, and burrs damage the ring. — [Parker (snippet)](https://www.parker.com/content/dam/Parker-com/Literature/Tube-Fittings-Division/FCG-TFD-Connection-Leak-Problems-and-Probable-Causes.pdf), [Swagelok (snippet)](https://www.swagelok.com.cn/en/blog/proper-tube-preparation)

### Inferences
- Diagnosis tree for repair jobs: both parts hot points to a pump, air lock or clog; one part hot points to that block's mount or fins; both slowly worse over months points to dust or old coolant; falling level points to a leak.
- Reversed ports should be a small penalty (1-3 °C), not a failure. A reversed pump is worse: its inlet and outlet are fixed, so the reservoir would no longer feed it.
- Clog source differs by coolant: pastel leaves white paste, algae leaves green slime, old soft tube leaves cloudy film. This makes the residue colour a readable clue. The algae and tube-film colours are common knowledge I did not source here.

### Gaps
- No failure-rate statistics found for any fault.
- No PC-specific source for ring damage; the evidence is from industrial fittings.

## 7. Water loops in small cases (ITX and mATX)

### Takeaway
A one-radiator 240 mm loop is the practical floor for a CPU plus graphics card, and it runs hot. Builders save space with slim 240 mm radiators, 15 mm fans, a pump built into the CPU block or a cube combo, soft tube, and many angled fittings.

### Cited Findings

**Smallest full loop found: 13.5 L**
- An ITX board in an mATX-capable aluminium case with a 240 mm bottom radiator. — [Superflux](https://superflux.dev/blog/sff-pc-part-2)
- Parts: CPU block with built-in pump and tiny reservoir, full-cover block on an RTX 3080, one slim 240 mm radiator, two 15 mm-thick fans, about 60 cm of 10/16 mm soft tube, 8 straight fittings, 4 angled 90° fittings, one 4-way adaptor, 5 plugs, 350-400 ml of coolant. — [Superflux](https://superflux.dev/blog/sff-pc-part-2)
- Gaming temperatures: CPU 80-85 °C and card 65-70 °C at first; more than 5 °C better after new paste and fan tuning. — [Superflux](https://superflux.dev/blog/sff-pc-part-2)
- Problems: a 90° rotary terminal was too tall for the case, mounting tension was uneven, the pump had only a manual dial, and draining fully was hard. Filling used a temporary tube as the loop's highest point. — [Superflux](https://superflux.dev/blog/sff-pc-part-2)

**Extreme ITX: 16-core CPU plus RTX 5090**
- 280 x 30 mm radiator at the bottom, 240 x 45 mm at the top, a pump/reservoir combo that mounts on a 120 mm fan position, 10/16 mm soft tube. — [Tom's Hardware, page 3](https://www.tomshardware.com/pc-components/cooling/showstopper-build-greyscale-custom-looped-itx-pc-pushes-the-form-factor-to-its-limits/3)
- Result: 65-85 °C under gaming load, fans 800-1300 rpm, 34-35 dBA. — [Tom's Hardware, page 9](https://www.tomshardware.com/pc-components/cooling/showstopper-build-greyscale-custom-looped-itx-pc-pushes-the-form-factor-to-its-limits/9)
- Problems: a fan corner blocked the CPU block's port, so the radiator was turned round; a third radiator was 10 mm too tall; the reservoir screws were too short; stiff tube was hard to route. — [Tom's Hardware, page 3](https://www.tomshardware.com/pc-components/cooling/showstopper-build-greyscale-custom-looped-itx-pc-pushes-the-form-factor-to-its-limits/3)

**About 10-11 L cases**
- A popular 11 L case takes one 240 mm radiator on top, with up to 55 mm for radiator and fans together. — [Lian Li (snippet)](https://lian-li.com/product/a4h2o/)
- Builders in a roughly 10 L case say one slim 240 mm radiator is not ideal for both CPU and card. Some water-cool only the CPU and leave the card on air. — [SFF.Network thread (snippet)](https://smallformfactor.net/forum/threads/custom-loop-formd-t1-7800x3d-w-modultra-block-and-rtx-3090-w-stock-cooler.19426/)
- One builder found a single 280 mm radiator in a 14.5 L case cooler, quieter (38.1 versus 41.1 dB) and much easier to build than two 240 mm radiators in the smaller case. — [SFF.Network (snippet)](https://smallformfactor.net/forum/threads/meshlicious-14-5l-vertical-280aio-mainstream-case.14608/page-84)

**General small-case notes**
- 12 mm hard tube suits compact builds better than 14 mm. — [Corsair](https://www.corsair.com/explorer/diy-builder/custom-cooling/hard-tubing-vs-soft-tubing-which-is-better/)
- An external radiator gets round the space limit. — [PCGamesN](https://www.pcgamesn.com/how-to-water-cool-your-pc)
- A seller lists ITX cases at 240 mm of radiator and generic mid-towers at 240-360 mm. — [FormulaMod](https://www.formulamod.net/blogs/new/radiator-sizing-guide-gpu-water-cooling)

### Inferences
- Stack check for a 55 mm slot: 30 mm radiator + 25 mm fan = 55 mm fits exactly; 45 mm radiator + 15 mm fan = 60 mm does not. This gives a simple, honest fit rule for the game.
- Heat check: a 120 W CPU plus 320 W card on one slim 240 mm radiator at 1250 rpm gives about 37 °C of coolant rise, so roughly 59 °C coolant in a 22 °C room. This is above the 50 °C guideline and explains why builders undervolt, spin fans faster or leave the card on air.
- CPU-only (120 W) on the same radiator gives about 10 °C of rise, which is comfortable.
- Suggested size tiers: ITX under 12 L: CPU-only loop with one slim 240; ITX 13-20 L: CPU plus card with one or two radiators, soft tube; mATX: 240 + 240 or 280/360 with a cube or short tube combo; ATX: 360 + 360, any pump, distribution plates.

### Gaps
- Reddit pages were not reachable through the search tool, so community evidence comes from SFF.Network and personal build logs instead.
- No dedicated mATX loop build with temperatures was found. The mATX tier is an interpolation.
- The volume of the extreme ITX case was not shown on the pages read. The volumes given for the forum threads come from thread titles or general knowledge ("roughly 10 L" is unsourced).
