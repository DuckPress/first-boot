# Simplified fluid model for custom PC water loops

Research date: 26 December 2026. Basics of loops, prices, radiator area and tube bending are in the two earlier notes (`water_loop_parts.md`, `hardline_bending_and_minigames.md`) and are not repeated.

**How to read the marks**
- **[M]** measured by a tester. Most come from one 2011-2013 lab (Martin's Liquid Lab). Its own charts say the meters were not calibrated and are for "approximate relative comparison".
- **[S]** from a maker's data sheet.
- **[C]** calculated by me.
- **[D]** a design suggestion for the game, not a fact.
- **[W]** weak: search extract only, a forum, or a seller. The page itself could not be read.
- "Read off chart" means I read the value from a picture of a graph. Expect an error of about 2-3%.

**Units.** Q is flow in L/min. dp and H are in kPa. 1 US gallon per minute (GPM) = 3.785 L/min = 227 L/h. 1 psi = 6.895 kPa. 1 m of water = 9.8 kPa.

## 0. The whole model on one page

### Takeaway
Use pump head H = a·s² - b·s·Q and loop loss dp = K·Q², where s is pump speed from 0 to 1 and K is the sum of the parts. The meeting point has a one-line answer, so no solver is needed. Flow then sets a small extra on chip temperature, and decides whether air clears.

### Cited Findings
- The method (find where the pump curve crosses the loop curve, and add the drops of parts in a row) is the standard hobby method. — [Martin's pump planning guide](https://martinsliquidlab.wordpress.com/pump-planning-guide/)
- All source data for the numbers below is cited in sections 1 to 7.

### Inferences

**The code [C], [D]**

```js
// s: pump speed 0..1. K: sum of part values. Answer in L/h.
const flow = (a, b, s, K) => 60 * s * (Math.sqrt(b * b + 4 * K * a) - b) / (2 * K);
// D5 type: a = 38.8, b = 1.52.  DDC type: a = 47.2, b = 2.23.  Two pumps in a row: double both a and b.
```

**K values [C from M]** (kPa per (L/min)²)

| Part | K | Part | K |
|---|---|---|---|
| Processor block, easy / typical / tight | 0.30 / 0.58 / 0.83 | Straight fitting | 0.010 |
| Graphics block, easy / typical / tight | 0.14 / 0.34 / 0.63 | 90° fitting | 0.034 |
| 360 radiator, thick / 45 mm / slim / worst | 0.08 / 0.11 / 0.17 / 0.48 | 45° fitting | 0.017 |
| 240 radiator, slim | 0.125 | Tank | 0.039 |
| Flow meter | 0.07-0.15 | Tube 10 mm bore, per metre | 0.080 |
| Quick coupling (pair) | 0.27-0.55 | Tube 12 mm bore, per metre | 0.034 |

**Temperatures [C], constants [D]**

```
warm  = heat / (1.16 * Q_Lh)                      // °C the coolant gains across a block
rad   = Q / (Q + h) * (227 + h) / 227             // h = 28 * (fanRpm / 1850)^1.5, multiplies radiator watts
mean  = room + totalHeat / (radiatorWattsPerDegree * rad)
chip  = coolantAtInlet + heat * (R0 + r / Q_Lh)   // processor R0 0.25, r 3; graphics R0 0.05, r 1.5
```

**Air [D from M]**: air in a tube clears if speed is above about 0.18 m/s (50 L/h in 10 mm tube, 80 L/h in 12 mm). A top radiator needs about 115 L/h, or tilting.

**What it teaches the player, honestly**
- Pump speed, block type and clogs matter most. Tube type and normal bends hardly matter.
- Above about 100-150 L/h, more flow gives almost nothing. Below 50 L/h things go wrong quickly.

### Gaps
- No single source gives this whole chain for one modern loop. The parts are from different years and testers.

## 1. Pump curves, noise and power

### Takeaway
At full speed a D5 type gives about 39 kPa (4.0 m) at zero flow and 32 kPa at 1 GPM. A DDC type with a good top gives about 47 kPa and 38 kPa. Both obey the speed law well, so one curve and a speed number are enough. Rubber mounting matters more for noise than pump type.

### Cited Findings

**D5 type, measured at 12 V [M], read off chart** — [Martin's PMP-450 chart](https://martinsliquidlab.wordpress.com/wp-content/uploads/2011/04/pmp-450-pqsummary.png), [article](https://martinsliquidlab.wordpress.com/2011/04/03/koolance-pmp-450-d5-vario-pump/)

| Setting | Speed [S] | Zero flow | 0.5 GPM | 1 GPM | 1.5 GPM | 2 GPM | Power 0 / 1 / 2 GPM |
|---|---|---|---|---|---|---|---|
| 5 | 4800 rpm | 5.75 psi | 5.15 | 4.70 | 4.42 | 4.00 | 15 / 19 / 21 W |
| 4 | 4050 | 3.50 | 3.02 | 2.75 | 2.55 | 2.28 | 9 / 11 / 12.5 W |
| 3 | 3300 | 2.70 | 2.28 | 2.06 | 1.89 | 1.6 | 7 / 8.5 / 9.7 W |
| 2 | 2550 | 1.68 | 1.38 | 1.23 | 1.0 | - | 5 / 5.8 W |
| 1 | 1800 | 0.75 | 0.60 | 0.46 | - | - | 3 / 3.4 W |

- The rpm of each setting comes from the maker's sheet. The same sheet gives 37 kPa at zero flow and about 1400 L/h with no resistance for the 3/4 inch housing, and 38 kPa and about 1050 L/h for the 1/2 inch housing [S], read off chart. — [Laing D5 data sheet](https://static.chipdip.ru/lib/098/DOC032098021.pdf)
- Another maker's sheet lists 15 L/min and 3.9 m at 12 V, 25 W [S][W]. — [Koolance](https://koolance.com/pmp-450-pump-id-13mm-1-2in)
- In a real loop it draws 18-21 W at full speed; the lowest setting draws about 3 W [M]. — [Martin, PMP-450](https://martinsliquidlab.wordpress.com/2011/04/03/koolance-pmp-450-d5-vario-pump/), [Martin, H220](https://martinsliquidlab.wordpress.com/2013/01/27/swiftech-h220-prefilled-2x120mm-water-cooling-kit/4/)

**DDC type, measured [M]**
- DDC 3.25 with an after-market top: 6.85 psi at zero flow, 6.25 at 0.5 GPM, 5.55 at 1, 4.92 at 1.5, 4.24 at 2, 3.54 at 2.5. Power 13 to 18 W. Read off chart. — [Martin, comparison chart](https://martinsliquidlab.wordpress.com/wp-content/uploads/2011/04/pmp-450-pqvspmp400.png)
- It beats the D5 up to about 2.5 GPM, where the lines cross. No normal loop reaches that. — same chart
- The pump top matters: a DDC 3.2 gives 5.15 psi at 1 GPM in its stock housing and 5.0 to 6.35 with various tops. — [Martin's pump table](https://martinsliquidlab.wordpress.com/wp-content/uploads/2013/01/pump101-04.png)
- Speed control of a DDC type is not even. Pressure at 1 GPM: 10% signal 0.10 psi, 20% 0.44, 30% 1.70, 40% 3.50, 50% 5.75, 60 to 100% 6.36. — [same table](https://martinsliquidlab.wordpress.com/wp-content/uploads/2013/01/pump101-04.png)
- Two D5 pumps in a row give almost exactly double: 9.37 psi against 4.72 at 1 GPM. — [same table](https://martinsliquidlab.wordpress.com/wp-content/uploads/2013/01/pump101-04.png)
- Sellers' limits for DDC types vary by model: 3.7 m and 420 L/h; 4.34 m and 517 L/h; 5.7 m and 900 L/h [S][W]. — [Performance-PCs, 1T](https://www.performance-pcs.com/productpdf/download/file/id/24823/name/Laing_DDC-pump_12V_DDC-1T.pdf/), [Alphacool, 4.2 PWM](https://download.alphacool.com/datasheet/ENG_13996_Laing_DDC-pump_12V_DDC_4.2_PWM_datasheet.pdf), [EKWB, 3.25](https://www.ekwb.com/shop/ek-ddc-3-25-12v-dc-pump)

**Small closed-cooler pump, for contrast [M]**
- 2.97 psi at zero flow, 1.20 at 0.5 GPM, 0.29 at 0.77 GPM; 3030 rpm; 6.4 W. — [Martin, H220](https://martinsliquidlab.wordpress.com/2013/01/27/swiftech-h220-prefilled-2x120mm-water-cooling-kit/4/)

**Noise [M], at 15 cm; the meter cannot read below 31 dBA; read off charts**

| Pump | On thick foam | Bolted to metal |
|---|---|---|
| D5 type, good top | 31.3 (0.8 GPM) to 33 (full) | 33 to 46 |
| DDC 3.2 / 3.25 | 32 to 36 | 33.5 to 48 |
| DDC, PWM model | 31.5 to 38.5 | 35.5 to 48 |
| Older DDC-1 | 35 to 41 | 39.5 to 47 |

— [Foam chart](https://martinsliquidlab.wordpress.com/wp-content/uploads/2011/03/pnr1-b-comparisondecoupled.png), [metal chart](https://martinsliquidlab.wordpress.com/wp-content/uploads/2011/03/pnr1-b-comparisonmetal.png), [article](https://martinsliquidlab.wordpress.com/2011/03/10/pump-noise-testing-round-1/)

- Noise does not rise smoothly. At certain speeds pumps hit a resonance: one D5 sample jumped to about 40 dBA at one speed and fell to 33 just above it. — same charts
- Bolting to metal added up to 13 dBA on the D5 and 1 to 10 on the PWM DDC. — [same article](https://martinsliquidlab.wordpress.com/2011/03/10/pump-noise-testing-round-1/)
- The DDC-1 has a buzz that sounds louder than its number. — [same article](https://martinsliquidlab.wordpress.com/2011/03/10/pump-noise-testing-round-1/)

### Inferences

**Quadratic fits to the measured points [C]** (kPa, Q in L/min)

| Pump | Fit | Largest error |
|---|---|---|
| D5 full (4800) | 38.8 - 1.52·Q - 0.005·Q² | 0.8 kPa |
| D5 setting 4 | 23.7 - 1.32·Q + 0.032·Q² | 0.5 |
| D5 setting 3 (medium) | 18.3 - 1.19·Q + 0.036·Q² | 0.5 |
| D5 setting 2 | 11.5 - 0.94·Q + 0.031·Q² | 0.3 |
| D5 setting 1 (low) | 5.2 - 0.52·Q - 0.002·Q² | 0.1 |
| DDC 3.25 full | 47.2 - 2.23·Q - 0.020·Q² | 0.2 |

- Use them only up to about 11 L/min (680 L/h). Beyond that the real D5 curve bends down faster.
- The Q² term is tiny, so the pump line is nearly straight. Dropping it gives the model in section 0.
- **One curve for all speeds [C]:** H = 38.8·s² - 1.52·s·Q. It matches settings 1, 2 and 3 within about 1 kPa. It overstates this sample's setting 4 by 2-4 kPa, although the maker's own sheet for setting 4 (25.5 kPa) does fit the law. With this form and dp = K·Q², flow is exactly in proportion to speed.
- Power, D5 type [C fit]: about 20·s² watts in a loop (20, 14, 9.5, 5.6, 2.8 W for settings 5 to 1; measured 19, 11, 8.5, 5.8, 3.4).
- PWM signal is not speed. For a simple slider in the game, let the slider mean speed directly [D].
- Noise in the game [D from M]: D5 type 31 + 2·s dBA on rubber, 33 + 12·s bolted hard. DDC type 32 + 4·s on rubber, 34 + 13·s bolted. Add one or two narrow "hum" speeds as a small bonus for players who tune by ear. These are at 15 cm; at 1 m expect roughly 16 dBA less [C, free-field distance rule], so a D5 on rubber vanishes under the fans.

### Gaps
- The newer tests at TechPowerUp refused access. No 2020s pump curve with numbers was readable.
- No DDC curve at medium speed was readable, only the pressures at 1 GPM. The speed law is assumed for it.

## 2. Pressure drop of each part

### Takeaway
Blocks take over half of the loop's resistance. Radiators are easy, except a few very restrictive ones. Fittings are small one by one but a dozen add up to one radiator. Real curves follow Q^1.75 closely, and Q² is good enough for a game.

### Cited Findings

**Everything at 1 GPM (227 L/h), in psi [M]** — [Martin's parts table](https://martinsliquidlab.wordpress.com/wp-content/uploads/2013/01/pump101-03.png) unless noted. He marks each row as his own test, another tester's (Skinnee Labs) or from the internet.

| Part | psi at 1 GPM |
|---|---|
| Processor blocks | 0.62, 0.91 (XSPC Raystorm versions); 1.32; 1.67; 1.73; worst 3.56 to 5.96 (Swiftech XT family) |
| Processor block, 2015-18 | 0.65 (EK Supremacy) — [XtremeRigs](https://www.xtremerigs.net/2018/02/15/cpu-gpu-water-cooling-tubing-setup-vs-performance/) |
| Graphics full-cover | 0.18, 0.58, 0.70, 1.05, 1.26, 1.28, 1.82, worst 3.05 |
| Graphics full-cover, GTX 980 | 0.56 and 0.60 — [XtremeRigs](https://www.xtremerigs.net/2018/02/15/cpu-gpu-water-cooling-tubing-setup-vs-performance/) |
| 360 radiators, slim (about 30 mm) | 0.18, 0.26, 0.30, 0.48 |
| 360 radiator, 45 mm | 0.23 |
| 360 radiators, 60 mm | 0.10 to 0.17 |
| 360 radiators, restrictive designs | 0.93, 1.02, 1.24 |
| 240 radiators | 0.13 (slim), 0.26 (slim) |
| 480 radiators | 0.21, 0.97 |
| Straight compression fitting | 0.01 to 0.02 |
| 90° fittings | 0.05 to 0.09 |
| 45° fittings | 0.03 to 0.04 |
| T piece | 0.02 to 0.04 |
| Tank | 0.08 |
| Tube, 10 ft (3.05 m) of 3/8 inch bore (9.5 mm) | 0.64 |
| Tube, 10.16 ft of 7/16 inch (11.1 mm) | 0.32 |
| Tube, 10.58 ft of 1/2 inch (12.7 mm) | 0.27 |
| Quick couplings | 0.55 to 1.14 |
| Flow meters | 0.12 to 0.83; the common wheel type 0.32 |

- Slim 360 radiators differ a lot by design: one was 0.91 psi in the normal version and 0.36 in the cross-flow version. — [XtremeRigs](https://xtremerigs.net/2015/09/19/hwlabs-nemesis-360-gts-x-flow-360mm-radiator-review/3)
- Nearly half of 22 radiators tested stayed under 0.5 psi even at 1.5 GPM. — [XtremeRigs round-up](https://www.xtremerigs.net/2015/02/11/radiator-round-2015/all/1/)
- **Newer processor block [M][W]:** 39.4 mbar (3.9 kPa) at 148 L/h. — [igor'sLAB](https://www.igorslab.de/en/thermal-grizzly-equalizer-cpu-water-block-hotspot-model/)
- **Spread among newer processor blocks [M][W]:** 43 mbar for the easiest and nearly 100 mbar for the tightest, with one fixed pump setting that gave 230 L/h with no block. The flow with each block was not visible. — [igor'sLAB](https://www.igorslab.de/can-the-big-brother-do-everything-better-corsair-icue-xc7-rgb-elite-lcd-water-block-test-with-teardown-and-test-loop-2-0/5/)
- **Curve shapes, read off chart [M]:** a slim 360 radiator goes 0.27, 0.85, 1.82 psi at 1, 2, 3 GPM. — [Martin's radiator chart](https://martinsliquidlab.wordpress.com/wp-content/uploads/2012/05/aquacomputerams-pd2.png)
- Closed-cooler pump-and-block units are far tighter: about 5.4 psi at 1 GPM for one and 5.6 psi at 0.5 GPM for another. — [Martin's block chart](https://martinsliquidlab.wordpress.com/wp-content/uploads/2013/01/swiftech-h220-pd04.png)
- One 90° fitting equals about 4 ft (1.2 m) of 1/2 inch tube, and a 45° about half that. — [Martin, fittings](https://martinsliquidlab.wordpress.com/2011/01/30/fittings-and-elbow-impacts/)
- **Clogged block, effect on temperature [W]:** a routine clean gains 1-3 °C, a badly clogged block 5-10 °C or more. — [WaterCoolingUK](https://www.watercoolinguk.co.uk/how-to-clean-a-cpu-water-block/)
- **Kinked tube:** listed as a common cause of low flow, near tight bends or after moving the case. — [FormulaMod](https://www.formulamod.net/blogs/new/water-cooling-troubleshooting-guide)

### Inferences

**Turning the table into K [C]:** K2 = psi × 6.895 / 14.33 for Q². For Q^1.75, k = psi × 6.895 / 10.28.

| Part (typical pick) | psi at 1 GPM | K for Q² | k for Q^1.75 | kPa at 100 / 200 L/h (Q^1.75) |
|---|---|---|---|---|
| Processor block, easy | 0.62 | 0.30 | 0.42 | 1.0 / 3.4 |
| Processor block, typical modern | 1.2 | 0.58 | 0.81 | 2.0 / 6.6 |
| Processor block, tight | 1.73 | 0.83 | 1.16 | 2.8 / 9.6 |
| Graphics block, typical | 0.70 | 0.34 | 0.47 | 1.1 / 3.9 |
| Graphics block, tight | 1.3 | 0.63 | 0.87 | 2.1 / 7.2 |
| Radiator 360 slim | 0.35 | 0.17 | 0.235 | 0.6 / 1.9 |
| Radiator 360 45 mm | 0.23 | 0.11 | 0.154 | 0.4 / 1.3 |
| Radiator 360 60 mm | 0.17 | 0.08 | 0.114 | 0.3 / 0.9 |
| Radiator 240 slim | 0.26 | 0.125 | 0.175 | 0.4 / 1.4 |
| 90° fitting | 0.07 | 0.034 | 0.047 | 0.1 / 0.4 |
| Straight fitting | 0.02 | 0.010 | 0.013 | 0.03 / 0.1 |
| Tank | 0.08 | 0.039 | 0.054 | 0.1 / 0.4 |

- The typical modern block is worked back from igor'sLAB's 39.4 mbar at 148 L/h, which equals about 1.2 psi at 1 GPM.
- **Exponent check:** the slim radiator points give an exponent of 1.74, so Q^1.75 is right. Because K2 is matched at 227 L/h, Q² gives flows within about 2% at full pump speed, and overstates flow by about 11% at the lowest speed. Fine for a game.
- **280 radiator:** no value was found. Use the 240 value [D]. Radiator width does more than length: a 480 is hardly tighter than a 360 of the same line.

**Tube, per metre [C, scaled from the measured 9.5 mm tube]**

| Tube | Bore | k for Q^1.75 | K for Q² | kPa/m at 200 L/h |
|---|---|---|---|---|
| Soft 10/13 and 10/16 mm | 10 mm | 0.112 | 0.080 | 0.9 |
| Hard 14 mm, 10 mm bore | 10 mm | 0.112 | 0.080 | 0.9 |
| Hard 12 mm, 9 mm bore | 9 mm | 0.185 | 0.13 | 1.5 |
| Hard 16 mm, 12 mm bore | 12 mm | 0.047 | 0.034 | 0.4 |

- Check: smooth-pipe theory gives 0.60 psi for the 3/8 inch test against 0.64 measured, and 0.29 against 0.32 for 7/16 inch. The 1/2 inch figure (0.27 measured, 0.16 by theory) is off, perhaps because of the end fittings.
- 10/13 and 10/16 have the same bore, so the same flow. The thicker wall only resists kinking.

**Kink and flattened tube [C, geometry plus standard sudden-narrowing losses]**
- Let f be the height left between the walls divided by the bore. Open area left = f·(2 - f). Loss K_loss = (0.5·(1 - A) + (1 - A)²) / A², where A is that open area. Then add 0.0224 × K_loss to K for a 10 mm bore.

| Height left | Area left | K_loss | Flow, full pump, example loop | Change |
|---|---|---|---|---|
| 100% | 100% | 0 | 264 L/h | - |
| 50% | 75% | 0.3 | 263 | 0% |
| 30% | 51% | 1.9 | 261 | -1% |
| 20% | 36% | 5.6 | 255 | -3% |
| 10% | 19% | 29 | 226 | -14% |
| 5% | 10% | 133 | 164 | -38% |
| 3% | 6% | 388 | 112 | -58% |

- So a kink does nothing until it is nearly shut, then flow collapses. That is the honest and useful game lesson: a slightly squashed tube is ugly, a folded one is a fault.

**Clogged block [C] [D]:** multiply the block's K. ×2 costs 13% of flow, ×4 28%, ×8 44%, ×16 58%. Suggested stages: light dirt ×2, visible gunk ×6, nearly blocked ×20. Flow alone understates it, because covered fins also carry less heat: add 1-3 °C for light and 5-10 °C for heavy clogging, as the cleaning guide says.

### Gaps
- No measured curve was found for a kinked soft tube or a clogged block. Both tables above are calculated.
- Most table values are for blocks from 2008 to 2012. Only a few newer ones were readable. Modern full-cover graphics blocks for 2022-2026 cards are missing.

## 3. Hard against soft tube: bore, bends, elbows

### Takeaway
It makes almost no difference to flow. Swapping tube type, bore or bend style moves flow by about 2-7%, and temperature by a fraction of a degree. A bad bend should cost looks and money, not cooling, unless it is folded nearly shut.

### Cited Findings
- About thirty 90° fittings add up to 1 °C of processor temperature (worked out by the tester, not measured). — [Martin, fittings](https://martinsliquidlab.wordpress.com/2011/01/30/fittings-and-elbow-impacts/)
- **Smooth 90° bend loss K [engineering tables]:** 0.35-0.40 at bend radius/bore = 1; 0.19-0.25 at 2; 0.16-0.18 at 4. **Sharp mitred 90°:** 0.80. — [Bentley](https://DOCS.BENTLEY.COM/LiveContent/web/Bentley%20HAMMER%20SS6-v1/en/GUID-AE658DC6-1645-4F41-A3C1-BC1BC3531848.html) (extract)
- **As extra tube length, in bores:** smooth bend 20 at radius/bore 1; 12 at 2 and 3; 14 at 4; 17 at 6. Sharp mitred 90°: 60. — [Machinery's Handbook](https://online.flippingbook.com/view/954046886/1492) (extract)
- A second set for smooth pipe: 0.21, 0.14, 0.11, 0.09 at radius/bore 1, 2, 4, 6. A 30° bend counts 0.4 of a 90°, and a 60° bend 0.7 [W]. — [Eng-Tips, citing Dubbel](https://eng-tips.com/threads/where-can-i-find-the-loss-coefficient-k-for-bends-below-90-degrees.8478) (extract)
- These K values are for strong turbulent flow. They are rough for the low, half-turbulent flow in small tube. — [MathWorks](https://ch.mathworks.com/help/hydro/ref/pipebend.html), [Altair](https://help.altair.com/flowsim/topics/internal/solver_technical_manual/elements/elements_bends_internal.htm) (extracts)

### Inferences

**Which K to use in 10 mm tube [C]**

| Bend | K_loss | K to add for 10 mm bore (0.0224 × K_loss) |
|---|---|---|
| Neat 90° bend, 30-35 mm radius (radius/bore about 3) | 0.3-0.4 | 0.007-0.009 |
| Neat 45° bend | 0.2 | 0.004 |
| Tight 90° bend (radius = bore) | 0.4-0.65 | 0.009-0.015 |
| Sharp 90° corner | 0.8-2.0 | 0.02-0.045 |
| Bought 90° fitting | 1.1-1.5 (worked back from 0.05-0.07 psi) | 0.024-0.034 |
| Bend flattened to 50% / 30% / 20% / 10% height | add 0.3 / 1.9 / 5.6 / 29 | add 0.007 / 0.04 / 0.13 / 0.66 |

- The range for the sharp corner is wide because the extra-length method gives about 2 at our low Reynolds number, and the direct table gives 0.8. The bought fitting sits between, which is reassuring.
- For 12 mm bore use 0.0108 instead of 0.0224. For any bore, scale by (10/d)⁴.

**What it does to the example loop [C]** (full pump / medium pump)

| Change | L/h | Against base |
|---|---|---|
| Base: 10 mm bore, 4 bought elbows, 2 m tube | 264 / 181 | - |
| 8 neat hard bends, no elbows | 270 / 185 | +2% |
| 8 sharp corners | 249-259 / 171-178 | -2 to -6% |
| 8 bends all flattened to 30% height | 247 / 170 | -6% |
| 8 bends all flattened to 20% height | 215 / 148 | -18% |
| 12 bought elbows instead of 4 | 246 / 169 | -7% |
| 12 mm bore | 270 / 186 | +3% |
| 8 mm bore | 244 / 168 | -7% |
| 4 m of tube instead of 2 m | 253 / 174 | -4% |

- Suggested rule [D]: turn bend grade into flattening. A grade of 65 or more means no effect. 40-65 leaves 30-50% height. Below 40 leaves 10-20%. Only the last group shows on the flow meter.
- The real gain of hard tube in a game is looks. Its real gain in practice is fewer elbows, and that is worth about 2%.

### Gaps
- No direct test of hard against soft tube flow in a PC loop was readable.
- No measured K for home-bent plastic tube with flattened bends exists in anything found.

## 4. Flow and temperature

### Takeaway
Chip temperature falls a lot up to about 60 L/h, a little up to about 135-230 L/h, and almost nothing after that. The extra temperature follows 1/flow. Radiators barely care about flow except with fast fans.

### Cited Findings

**Chips [M]**
- Going from 1 GPM to 0.5 GPM costs about 3 °C on a processor. Beyond 1.5 GPM (340 L/h) gains are usually under 1 °C. — [Martin, quoting another tester's block data](https://martinsliquidlab.wordpress.com/2013/01/27/swiftech-h220-prefilled-2x120mm-water-cooling-kit/4/)
- Adding blocks to cut flow from 73 to 55 L/h made the processor about 1 °C hotter. At 35 L/h it was 2.7 °C hotter. The graphics chip hardly changed [W]. — [PC Games Hardware](https://www.pcgameshardware.de/Wasserkuehlung-Hardware-217994/Specials/durchfluss-foerderhoehe-praxis-test-1163623/) (extract)
- A processor block stayed constant from about 135 L/h up and rose only slightly below. Graphics blocks with winding channels react more strongly to low flow. Below about 60 L/h it gets borderline [W]. — [igor'sLAB](https://www.igorslab.de/zusammenhang-von-volumenstrom-druckverlust-und-kuehlleistung-am-beispiel-eines-gpu-wasserblocks-praxiswissen/3/) (extract)
- These two conflict on graphics chips (hardly any change against strong change). The difference is probably the block design and the flow range.
- Putting processor and graphics block side by side instead of in a row cost 2.5 °C on the processor (one card) or 4 °C (two cards), because its share of the flow falls. — [XtremeRigs](https://www.xtremerigs.net/2018/02/15/cpu-gpu-water-cooling-tubing-setup-vs-performance/)
- Coolant gained about 5 °C across an RTX 4090 at 60 L/h, and about 2 °C at 170 L/h. — [Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/does-the-order-of-the-loop-matter-for-water-cooling/)
- Rule of thumb from users: 50 L/h is the floor, 100 L/h is easy to reach in most loops, and more brings little [W]. — [PCGH forum](https://extreme.pcgameshardware.de/threads/durchfluss-zu-gering.671708/) (extract)
- Suggested target: about 1 GPM, and about 0.7 GPM works without much trouble. — [Martin, planning guide](https://martinsliquidlab.wordpress.com/pump-planning-guide/)

**Radiators [M]**, across 0.5 to 1.5 GPM — [XtremeRigs round-up](https://www.xtremerigs.net/2015/02/11/radiator-round-2015/all/1/)
- 750 rpm fans: a few percent difference.
- 1300 rpm: roughly 5-10%.
- 1850 rpm, fans on both sides: halving 1.0 to 0.5 GPM cost one thick radiator almost 10% and another about 4%.
- Above 1.0 GPM most radiators change little.
- For 95% of those tested, flow over 1 GPM had no significant effect. — [XtremeRigs](https://www.xtremerigs.net/2015/03/05/ek-xtx-360-radiator-review/all/1/) (extract)

**Pump heat:** 10-25 W of pump power is enough. Beyond 40-60 W the added heat can do more harm than good. — [Martin, planning guide](https://martinsliquidlab.wordpress.com/pump-planning-guide/)

### Inferences

**Coolant warming [C], from Q = m·c·dT:** dT = watts / (1.16 × L/h)

| Flow | per 100 W | 150 W processor | 350 W card | 450 W card |
|---|---|---|---|---|
| 30 L/h | 2.9 °C | 4.3 | 10.1 | 13 |
| 60 | 1.4 | 2.2 | 5.0 | 6.5 |
| 100 | 0.86 | 1.3 | 3.0 | 3.9 |
| 150 | 0.58 | 0.9 | 2.0 | 2.6 |
| 200 | 0.43 | 0.6 | 1.5 | 1.9 |
| 300 | 0.29 | 0.4 | 1.0 | 1.3 |

- Corsair's 5 °C at 60 L/h and 2 °C at 170 L/h both match a card of about 350-400 W.

**Chip formula [C]:** the measured losses fit "extra = constant / flow". Martin's 3 °C fits 680 / L/h. The German test fits about 220 / L/h (it predicts 3.3 °C for the 35 L/h step, 2.7 was measured). The two loads differ and were not stated, so r = 3 °C·L/h per watt for processors is a middle value [D]. The graphics value 1.5 and both R0 values are design choices, set so that results land in the range owners report.

**Radiator factor [C fit]:** with h = 28 × (rpm/1850)^1.5, halving 1 GPM costs 10% at 1850 rpm, about 6% at 1300 rpm and 3% at 750 rpm. This follows the measurements. It multiplies the watts per degree from the earlier note.

**Example, 150 W processor + 350 W card + 15 W pump, 360 + 240 slim radiators, 1250 rpm, 22 °C room [C]**

| Flow | Mean coolant | Gain round loop | Processor | Graphics chip |
|---|---|---|---|---|
| 15 L/h | 55 °C | 29 °C | 108 (throttles) | 102 |
| 30 | 46 | 14 | 92 | 79 |
| 45 | 44 | 10 | 86 | 71 |
| 60 | 42 | 7 | 84 | 67 |
| 100 | 41 | 4 | 80 | 63 |
| 150 | 40 | 3 | 79 | 60 |
| 200 | 39 | 2 | 78 | 59 |
| 250 | 39 | 2 | 78 | 58 |

- From 100 to 250 L/h the player gains 2-4 °C. From 30 to 100 L/h, 11-16 °C. This is the "enough is enough" curve worth showing.
- Suggested bands [D]: over 100 L/h green, 60-100 fine, 40-60 yellow, under 40 red, zero = shut down within a minute or so.

### Gaps
- No readable table gives one modern processor and one modern graphics card at 30, 60, 100, 150 and 200 L/h. The table above is a model.
- Power loads behind the two measured flow tests were not visible.

## 5. Filling and bleeding

### Takeaway
A pocket of air leaves a tube only if water outruns its wish to rise. A home test found that in 12.7 mm tube a pocket stayed at 0.3 GPM, cleared at 0.4 and moved easily at 0.5. For 10 mm tube that means about 50 L/h. Radiators need more flow or tilting, because the water splits into many channels and slows down.

### Cited Findings

**Speeds**
- **Coiled 1/2 inch tube standing upright [M]:** a pocket stayed at about 0.3 GPM, cleared at about 0.4, and 0.5 moved it easily. — [Martin, H220](https://martinsliquidlab.wordpress.com/2013/01/27/swiftech-h220-prefilled-2x120mm-water-cooling-kit/4/)
- 0.5 GPM is his bare minimum for radiators mounted on top; 1 GPM or more is better. Thick radiators can still hold air. Below 1 GPM he advises filling with the loop outside the case, so parts can be turned. — [same page](https://martinsliquidlab.wordpress.com/2013/01/27/swiftech-h220-prefilled-2x120mm-water-cooling-kit/4/)
- **Water-industry formula for pushing a pocket down a slope:** speed / √(g·bore) = a + 0.56·√(sin slope), with a = 0.45 for tiny pockets up to 0.61 for large ones. Tested only in 150 mm pipe and slopes to 22.5°. In a rising pipe, pockets move up by themselves. — [HR Wallingford manual, eq. 6.1](https://eprints.hrwallingford.com/545/1/Air-problems-in-pipelines.pdf)
- Loose bubbles rise in still water at about 0.2-0.25 m/s. Bubbles a few millimetres wide are carried along more easily than pockets. — [same manual](https://eprints.hrwallingford.com/545/1/Air-problems-in-pipelines.pdf)
- A long bubble that fills the tube rises at about 0.35·√(g·bore). In narrow tube surface tension slows it: factor = 0.34 / (1 + 3805/Eo^3.06)^0.58, with Eo = density·g·bore²/surface tension. — [arXiv](https://arxiv.org/pdf/2109.09091), [Viana et al., J. Fluid Mech. 2003](https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/abs/universal-correlation-for-the-rise-velocity-of-long-gas-bubbles-in-round-pipes/EB80B8CBC3EFA93310B3046CED69088A) (extracts)

**How it goes**
- Air gathers at high points: radiator tops, the graphics block and level tube runs. In the tank it shows as foam. Tiny bubbles can last a day or two of use. — [FormulaMod](https://www.formulamod.net/blogs/new/water-cooling-troubleshooting-guide)
- Run the pump in short bursts first, then without a break once the level stops dropping fast. Tilt slowly front to back and side to side. — [same guide](https://www.formulamod.net/blogs/new/water-cooling-troubleshooting-guide)
- For a DDC type with air stuck inside, cut power for about two seconds and restart, a few times. — [same guide](https://www.formulamod.net/blogs/new/water-cooling-troubleshooting-guide)
- Leaving the pump off for about ten minutes lets small bubbles join and rise [W]. — [Hardwareluxx forum](https://www.hardwareluxx.de/community/threads/wasserk%C3%BChlungskreislauf-entl%C3%BCften-riesen-luftblase-geht-nicht-raus.1007799/) (extract; which of several German threads said this was not clear)
- For closed coolers a maker suggests full pump speed for 30-60 minutes, with the radiator above the pump. — [ASRock](https://asrock.com/support/faq.asp?id=554) (extract)
- **Fast flow can also pull air in.** A combo tank bled cleanly below 1.5 GPM but sucked air at 2 GPM and more. With a tube leading down into the tank the surface stayed still to 3 GPM. — [Martin, MCP-35X](https://martinsliquidlab.wordpress.com/2011/02/25/swiftech-mcp-35x-reservoir/)

**Sound**
- Gurgling means air has reached the pump. Faint trickling in the first few days is normal. — [NZXT](https://nzxt.com/blogs/news/aio-pump-noise-gurgling-rattling?market=us) (extract)
- Rattling or gurgling means air is stuck in the pump. — [FormulaMod](https://www.formulamod.net/blogs/new/water-cooling-troubleshooting-guide)

**Air in the pump**
- Ordinary centrifugal pumps cope with up to about 4% air by volume. Above that, output falls hard until the pump loses its water. Air gathers at the centre of the wheel and blocks it. — [B-K](https://b-k.com/index.php/properties-of-liquid/pumping-liquids-with-entrained-gas), [WaterTech](https://www.watertechonline.com/wastewater/article/16194170/negative-effects-of-airgas-on-pump-performance-npshanpshr) (extracts)
- Another source says 1-2% is already enough for a sharp drop. — [Pumps & Systems](https://pumpsandsystems.com/how-reduce-or-eliminate-air-entrainment) (extract; which page said it was not certain); contradicted by the 4% figure above
- One forum reply: a single small bubble passing through does not make a pump rattle; rattling means a lot of air [W]. — [ComputerBase forum](https://www.computerbase.de/forum/threads/wasserkuehlung-macht-komische-geraeusche.1948627/) (extract; source thread uncertain)

### Inferences

**Clearing flow by bore [C, scaled from Martin's test].** His 0.4 GPM is 0.20 m/s, or 0.56·√(g·bore). The water-industry formula gives 0.45-0.61 for a level pipe, so the two agree, even though the formula was made for pipes ten times wider.

| Bore | Pocket stays below | Clears at | Moves easily at | Speed needed |
|---|---|---|---|---|
| 9 mm | 29 L/h | 38 L/h | 48 L/h | 0.17 m/s |
| 10 mm | 38 | 50 | 63 | 0.18 |
| 12 mm | 59 | 79 | 99 | 0.19 |
| 12.7 mm (tested) | 68 | 91 | 114 | 0.20 |

- **Fun fact with substance:** wider tube is harder to bleed. The flow needed grows with bore to the power 2.5.
- A tube-filling bubble in still 10 mm tube rises at only about 0.07 m/s [C]. After switching the pump off, a pocket takes about 7 s to climb half a metre. Loose bubbles in the tank take under a second.
- **Why tilting helps [C]:** a radiator sends water through many flat channels at once. With an assumed 12 channels of 24 mm² per pass, water there is nearly four times slower than in the tube, so 200 L/h is only about 0.2 m/s. Tilting puts the port at the top, and the air leaves by itself.

**Simple air rule for the game [D]**
1. Air is one number, litres of air left, plus where it sits: tubes, top radiator, pump.
2. Tube air leaves within one or two trips round the loop if flow is above the clearing value. One trip = volume / flow: 0.6 L at 200 L/h is 11 s [C].
3. Radiator air leaves slowly: with a time constant of about 60 s when flow is over 115 L/h, and very slowly below. Tilting the right way makes it about ten times faster.
4. Fine bubbles fade over about a day of game time. They only cloud the tank a little.
5. Each amount of air that leaves lowers the tank level by the same amount. If the level reaches the pump inlet, air goes back in.
6. Air in the pump: no effect up to 2%, then head falls in a straight line to zero at 10%. Flow falls and wobbles, and the rattle starts.
7. Pump at full speed with the tank under a quarter full pulls fresh air in. So bursts and patience beat brute force, which is what the guides say.

**Sound cues [D from the sources]:** slurp and gulp while filling; loud rattle with uneven pitch when the pump holds air; water trickle for radiator air; then only a soft hum. The pump speeds up slightly and sounds thinner when it holds air, because it has less to push [general engineering knowledge, not sourced].

### Gaps
- No source gives a measured bleeding time. Guides say from "several minutes" to "a day or two".
- No measured flow or noise with air in a PC loop was found. The 4% rule is from industrial pumps.
- The channel sizes for the radiator are my assumption.

## 6. Laminar or turbulent? Worked example

### Takeaway
At usual flow the water in 10 mm tube is lightly turbulent. It is laminar only below about 50 L/h. The example loop runs at about 180 L/h on medium and 264 L/h on full speed; real loops with tighter modern parts often show less.

### Cited Findings
- Laminar below Reynolds number 2300, turbulent above 4000, in between it switches back and forth. Friction factor 64/Re for laminar and 0.316/Re^0.25 for smooth turbulent pipe. — [Purdue notes](https://engineering.purdue.edu/~wassgren/teaching/ME30900/NotesAndReading/PipeFlows_Losses_Reading.pdf) (extract)
- Measured flows in real loops, for comparison: 170 L/h at high speed (Corsair test loop) — [Corsair](https://corsair.com/explorer/diy-builder/custom-cooling/does-the-order-of-the-loop-matter-for-water-cooling/); 204 L/h with two D5 pumps — [comment at Martin's flow meter page](https://martinsliquidlab.wordpress.com/2012/01/21/aquacomputer-water-high-flow-sensor-meter/); 73 L/h in a quiet test system — [PCGH](https://www.pcgameshardware.de/Wasserkuehlung-Hardware-217994/Specials/durchfluss-foerderhoehe-praxis-test-1163623/) (extract); 108-136 L/h across processor blocks — [ComputerBase](https://www.computerbase.de/artikel/kuehlung/cpu-wasserkuehler-fuer-amd-ryzen-test.77551/seite-2) (extract)

### Inferences

**Reynolds number [C]**, water at 30 °C (viscosity 0.8 × 10⁻⁶ m²/s, from general knowledge)

| Flow | 10 mm: speed, Re | 12 mm: speed, Re | State in 10 mm |
|---|---|---|---|
| 30 L/h | 0.11 m/s, 1330 | 0.07, 1110 | laminar |
| 50 | 0.18, 2210 | 0.12, 1840 | edge of laminar |
| 90 | 0.32, 3980 | 0.22, 3320 | edge of turbulent |
| 150 | 0.53, 6630 | 0.37, 5530 | turbulent |
| 200 | 0.71, 8840 | 0.49, 7370 | turbulent |
| 300 | 1.06, 13300 | 0.74, 11100 | turbulent |

- Shortcut: speed in 10 mm tube (m/s) = L/h / 283. Re = 44 × L/h.
- Coolant with additives is a little thicker, which moves the borders up by perhaps 10-50%.
- By luck, the border (about 50 L/h) is also where air stops clearing. One warning line does both jobs.

**Worked example [C].** D5 type; processor block, graphics block, slim 360, slim 240, tank, 4 elbows, 12 straight fittings, 2 m of 10 mm bore tube.

| Part | K | kPa at full speed | Share |
|---|---|---|---|
| Processor block | 0.580 | 11.2 | 35% |
| Graphics block | 0.340 | 6.6 | 20% |
| Radiator 360 | 0.170 | 3.3 | 10% |
| Radiator 240 | 0.125 | 2.4 | 8% |
| 2 m tube | 0.160 | 3.1 | 10% |
| 4 elbows | 0.136 | 2.6 | 8% |
| 12 straight fittings | 0.115 | 2.2 | 7% |
| Tank | 0.039 | 0.8 | 2% |
| **Sum** | **1.665** | **32.1** | |

By hand, full speed: Q = (√(1.52² + 4 × 1.665 × 38.8) - 1.52) / (2 × 1.665) = 4.4 L/min = 264 L/h. Check: pump 38.8 - 1.52 × 4.4 = 32.1 kPa; loop 1.665 × 4.4² = 32.2 kPa.

| Pump | Flow | Head | Power | Speed in tube | Re |
|---|---|---|---|---|---|
| D5 setting 5 | 264 L/h | 32.1 kPa | 20 W | 0.93 m/s | 11700 |
| 4 | 222 | 22.9 | 14 | 0.79 | 9800 |
| 3 | 181 | 15.2 | 9.5 | 0.64 | 8000 |
| 2 | 140 | 9.1 | 5.6 | 0.49 | 6200 |
| 1 | 99 (89 with Q^1.75) | 4.5 | 2.8 | 0.35 | 4400 |
| DDC type, full | 280 | - | 16 | 0.99 | 12400 |
| Two D5 in a row, full | 358 | - | 40 | 1.27 | 15800 |

- A loop with only a processor block and the 360: 305 L/h, 16% more.
- Two pumps give 36% more flow, and only about 1 °C.
- The example is on the generous side. With a tight processor block, tight card and two restrictive radiators, the sum is about 2.8 and flow falls to about 207 L/h.

### Gaps
- No published full breakdown of one real loop, with every part measured, was found to test the sum against.

## 7. What can an owner see?

### Takeaway
Clear coolant in motion is almost invisible. Owners judge flow by bubbles, a small spinning wheel, a flow meter number, the tank's surface, and the tank level while bleeding. The first fill is the one moment when the flow is plainly visible.

### Cited Findings
- Flow indicators hold a small wheel that spins with the coolant. Owners of clear loops like them, but in dyed coolant the wheel is hard to see [W]. — [Newegg listing reviews](https://www.newegg.com/p/0VE-05HF-000B8), [Desertcart listing](https://www.desertcart.com.cy/products/20502104-bitspower-g1-4-flow-indicator-clear-main-body-black-blade) (extracts)
- A stopped wheel does not always mean no flow: one owner's wheel stuck while cooling was fine, and tapping can free it. — [Alphacool forum](https://forum.alphacool.com/threads/alphacool-eisfluegel-aurora-flow-indicator-stuck.13175/) (extract)
- A PC builder's help page tells owners to look for movement such as bubbles to see whether the pump works. — [Aftershock](https://kb.aftershockpc.com.au/crashes-and-freezes/pump-check) (extract)
- A wheel-type flow meter reads 0.67-10 L/min (40-600 L/h) at ±2%, sending about 169 pulses per litre. The tester uses it as a health gauge that shows a block clogging over time. — [Martin, flow meter](https://martinsliquidlab.wordpress.com/2012/01/21/aquacomputer-water-high-flow-sensor-meter/)
- Note the reading when the loop is new and compare at each check. — [FormulaMod](https://www.formulamod.net/blogs/new/water-cooling-troubleshooting-guide)
- A chip that heats quickly while the radiator stays cold points to a pump or flow problem. — [FormulaMod](https://www.formulamod.net/blogs/new/water-cooling-troubleshooting-guide)
- The tank surface can stay still or be pulled down until it sucks air, depending on flow and inlet design. — [Martin, MCP-35X](https://martinsliquidlab.wordpress.com/2011/02/25/swiftech-mcp-35x-reservoir/)

### Inferences

**What to draw, tied to the model's numbers [D]**

| Sign | Drive it with | Looks like |
|---|---|---|
| Coolant front on first fill | v = L/h / 283 m/s | A coloured edge running through the tube, 0.3-0.9 m/s; slows on climbs, breaks into slugs after bends |
| Bubbles in tubes | v, and only while air is left | Slide along the top of level runs; hang and shiver in falling runs when flow is under the clearing value; rush through above it |
| Flow wheel | turns per second in proportion to L/h, for example L/h / 40 | Blur above about 150 L/h, tick by tick near 40, still at zero |
| Tank swirl | s² | Flat at low speed, a dimple at medium, a small whirl at full; sucks bubbles if the level is low |
| Tank level | air removed so far | Drops in steps while bleeding, then holds |
| Flow meter number | Q with ±2% wobble | Jumps about while air passes, then settles |
| Foam or haze | fine bubbles left | Clears over a day |

- After bleeding, true to life, a clear loop shows nothing. A slow drift of a few specks or a faint shimmer along the tube is a fair cheat so the player can tell it runs [D].
- Diagnosis by flow number: slow fall over months = clog; sudden drop = kink or half-shut valve; jumping number with rattle = air; zero with a humming pump = air lock; zero and silence = dead pump.

**How this could sit in the game's current loop code (`src/loop.js`, read only, not changed)**
- `stops(pc)` already lists what the water runs through, so K is a sum over it plus tube, fittings and bend grade from `gradeOf`.
- `rise(pc, watts)` already uses `pull` in watts per degree per fan section (5 to 6). That matches the measured 60 W per 10 °C at 1250 rpm. It needs only the radiator factor from section 0.
- `afterCard(pc)` can become the real warming across the card: heat / (1.16 × flow).
- New part data needed: K for blocks and radiators, a and b for pumps. Nothing else.

### Gaps
- No source describes tank swirl in numbers. The swirl row is design.
- The wheel's turning rate against flow was not found for indicators, only pulses per litre for one meter.

## 8. How sure is each number?

### Takeaway
Pump curves, part drops and the air-clearing test are measured, but old and mostly from one lab. Bend, kink and clog effects are calculated. Chip constants and air timing are design values.

### Cited Findings

| Number | Status |
|---|---|
| D5 and DDC curves, power | Measured 2011, read off charts; the D5 agrees with the [maker's sheet](https://static.chipdip.ru/lib/098/DOC032098021.pdf) within about 7% at zero flow |
| Pump noise | Measured 2011 at 15 cm, meter floor 31 dBA — [Martin](https://martinsliquidlab.wordpress.com/2011/03/10/pump-noise-testing-round-1/) |
| Part drops at 1 GPM | Measured 2008-2013, uncalibrated meters, two labs — [table](https://martinsliquidlab.wordpress.com/wp-content/uploads/2013/01/pump101-03.png) |
| Modern processor block, 39.4 mbar at 148 L/h | Measured, but seen only as a search extract — [igor'sLAB](https://www.igorslab.de/en/thermal-grizzly-equalizer-cpu-water-block-hotspot-model/) |
| Air clears at 0.4 GPM in 1/2 inch tube | One simple home test — [Martin](https://martinsliquidlab.wordpress.com/2013/01/27/swiftech-h220-prefilled-2x120mm-water-cooling-kit/4/) |
| Bend loss values | Engineering tables for large pipe and strong turbulence |
| 4% air limit | Industrial pumps, search extracts |

### Inferences
- Calculated by me: all K values, all fits, tube per metre, kink and flattening tables, clog effect on flow, clearing flow for 9-12 mm tube, Reynolds table, worked example, temperature table.
- Design values with no source: processor R0 0.25 and r 3, graphics R0 0.05 and r 1.5, air rules 3 to 7, noise formulas, wheel speed, colour bands.

### Gaps
- TechPowerUp, igor'sLAB, PC Games Hardware, EKWB and WaterCoolingUK refused direct reading. If someone can open igor'sLAB's article on flow, pressure and cooling, it likely holds the best modern check of sections 2 and 4.
