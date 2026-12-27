# Hand and forearm anatomy for modelling and rigging

How to read this file:
- "Cited" = stated by the source linked on that line. "Derived" = arithmetic on cited numbers. "Estimate" = the researcher's own judgement, to be tuned by eye.
- M = men, F = women, Mid = plain average of M and F. All lengths in millimetres, all angles in degrees.
- Lines marked "(search summary only)" come from a search result's text; the page itself was not opened.
- The main size source is the US Army hand survey (Greiner 1991, 1,003 men and 1,304 women, right hands). It was read as machine-scanned text, so single digits could be wrong; suspect values are flagged.
- **To build at once, go to "Build sheet" (under the first question), "Pose sheet" (third), and "Rig and mesh recipe" (last).**

## What are the average segment lengths, breadths and depths of the hand, wrist and forearm?

### Takeaway
A mid adult hand is about 187 long (wrist crease to middle fingertip) and 85 wide at the knuckles, with a wrist about 61 x 42-45 and a forearm that swells to about 95 x 80 near the elbow. Fingertips are 15-17 wide and middle joints 17-20 wide, and finger sections are nearly as deep as they are wide.

### Cited Findings

**Whole hand, wrist, forearm** — all [Greiner 1991, US Army hand survey](https://archive.org/stream/DTIC_ADA244533/DTIC_ADA244533_djvu.txt)

| Measure | M mean (SD) | F mean (SD) | Mid |
|---|---|---|---|
| Hand length, wrist crease to middle tip | 194.1 (9.9) | 180.7 (9.8) | 187 |
| Hand length, 5th to 95th percentile | 178.5-210.9 | 165.3-197.6 | |
| Hand breadth at knuckles, caliper | 90.4 (4.2) | 79.5 (3.8) | 85 |
| Hand breadth, widest, digitised outline | 95.3 (5.8) | 83.1 (4.4) | 89 |
| Hand circumference over index and little knuckles | 213.3 (9.8) | 186.5 (8.6) | 200 |
| Palm length, wrist crease to base crease of middle finger | 110.5 (6.0) | 100.9 (5.7) | 106 |
| Wrist breadth | 65.8 (4.5) | 57.0 (3.4) | 61 |
| Wrist circumference | 174.3 (8.2) | 151.4 (6.9) | 163 |
| Wrist to centre of a gripped dowel | 69.8 (4.8) | 66.2 (4.9) | 68 |
| Forearm circumference, flexed, just below elbow | 303.9 (18.9) | 254.1 (15.0) | 279 |
| Forearm bone length (radiale to stylion) | 269.2 (15.8) | 243.6 (15.6) | 256 |
| Elbow to wrist | 290.0 (15.3) | 262.8 (15.6) | 276 |
| Web heights above wrist crease: thumb-index | 69.1 | 62.8 | 66 |
| index-middle | 110.4 | 100.5 | 105 |
| middle-ring | 109.9 | 100.3 | 105 |
| ring-little | 96.6 | 87.9 | 92 |

**Digits** — same survey

| Measure | Thumb M/F | Index M/F | Middle M/F | Ring M/F | Little M/F |
|---|---|---|---|---|---|
| Free length, base crease to tip | 69.7 / 63.5 | 75.3 / 69.6 | 83.8 / 77.2 | 79.2 / 72.2 | 64.7 / 58.3 |
| Tip height straight above wrist crease line | 100.3 / 92.6 | 180.0 / 165.1 | 194.1 / 177.9 | 180.2 / 164.6 | 145.4 / 132.1 |
| Tip to wrist crease along the digit's own axis | 137.9 / 125.7 | 185.2 / 169.9 | 194.5 / 178.4 | 185.0 / 168.9 | 159.9 / 145.5 |
| Tip to last joint | 34.5 / 30.8 | see note | 28.4 / 25.5 | 29.6 / 26.1 | 27.3 / 23.7 |
| Last joint to middle joint | - | 22.6 / 21.1 | 26.4 / 25.1 | 24.3 / 22.8 | 17.5 / 16.3 |
| Tip to palm crease that stands in for the knuckle joint | - | 108.3 / 100.2 | 109.9 / 100.3 | 106.9 / 97.3 | 86.0 / 77.6 |
| Middle joint breadth (thumb: its only finger joint) | 24.0 / 20.6 | 23.0 / 19.9 | 22.5 / 19.3 | 21.4 / 18.4 | 19.2 / 16.5 |
| Middle joint circumference | 72.3 / 63.0 | 68.4 / 61.2 | 69.6 / 61.3 | 64.9 / 57.4 | 57.8 / 50.6 |
| Last joint breadth | - | 20.1 / 17.3 | 19.8 / 17.1 | 18.5 / 15.8 | 17.4 / 14.7 |
| Last joint circumference | - | 57.4 / 50.8 | 57.8 / 50.9 | 53.8 / 46.8 | 49.2 / 42.5 |

- Note on the index: the report prints 28.4 / 25.5 for tip to last joint, identical to the middle finger, but its index segments then add to more than its own index total. Subtracting gives 24.9 M / 22.6 F (derived). Use the subtracted figure.
- The survey's knuckle joint is not a true joint centre. It uses the palm crease as a stand-in, and joint circumferences were calculated by regression from breadths, not taped — [Greiner 1991](https://archive.org/stream/DTIC_ADA244533/DTIC_ADA244533_djvu.txt)
- **Conflict:** a smaller study (18 men, 20 women) gives much narrower last joints: thumb 19.7 / 17.5, index 15.4 / 13.8, middle 15.6 / 14.0 — [PMC5702813](https://pmc.ncbi.nlm.nih.gov/articles/PMC5702813/). The Army outline method also reads about 5 wider than a caliper across the palm. Real last joints probably lie between the two.
- Bone lengths of the metacarpals on X-ray (25 M, 25 F): index 72.7 / 67.7, middle 70.4 / 65.4, ring 62.8 / 58.2, little 57.5 / 52.7 — [PMC10837299](https://pmc.ncbi.nlm.nih.gov/articles/PMC10837299/)
- Bone ratios on X-ray (353 adult hands): middle finger first bone / second bone = 1.59-1.63; index first bone is about equal to its two outer bones together; thumb metacarpal is 5-6 shorter than its two finger bones together — [PMC13723288](https://pmc.ncbi.nlm.nih.gov/articles/PMC13723288/)
- Forearm section is an ellipse whose size follows a cubic curve. With x = 0.2 near the elbow to 1.0 at the wrist (share of forearm bone length) and C = forearm circumference, palm-down: half-width = C(0.2536x^3 - 0.3264x^2 - 0.0004x + 0.1808), half-depth = C(0.2882x^3 - 0.5210x^2 + 0.1894x + 0.1225). Palm-up: half-width = C(0.1713x^3 - 0.1990x^2 - 0.0535x + 0.1922), half-depth = C(0.3329x^3 - 0.5798x^2 + 0.2068x + 0.1156). Fitted on only 6 people — [Frontiers in Robotics and AI 2021](https://www.frontiersin.org/articles/10.3389/frobt.2021.576783/full)

### Inferences

**Forearm rings, palm down (derived from the formula above with the Army sizes). Full width x full depth.**

| Distance above wrist (Mid) | M | F | Mid |
|---|---|---|---|
| 0 (wrist) | 65 x 48 | 55 x 40 | 60 x 44 |
| 26 | 61 x 49 | 51 x 41 | 56 x 45 |
| 51 | 62 x 54 | 52 x 45 | 57 x 49 |
| 77 | 65 x 60 | 55 x 50 | 60 x 55 |
| 103 | 72 x 67 | 60 x 56 | 66 x 62 |
| 128 | 79 x 75 | 66 x 62 | 73 x 69 |
| 154 | 88 x 81 | 74 x 68 | 81 x 74 |
| 179 | 96 x 85 | 80 x 71 | 88 x 78 |
| 205 | 103 x 86 | 86 x 72 | 95 x 79 |

- Check: solving the wrist's measured breadth and circumference as an ellipse gives a depth of 44 M / 38.5 F, close to the 48 / 40 of the formula, by a separate route. Wrist depth is about 0.70 of breadth.
- The narrowest point is not the crease. It is 25-50 up the arm, just behind the wrist bones. Keep that small waist; it is a strong "human wrist" cue.
- The section goes from flat at the wrist (width/depth 1.36) to nearly round at mid-forearm (1.06), then a little wide again near the elbow (1.2).
- Joint depths (derived, ellipse from the Army breadth and circumference): middle joints index 20.5 M / 19.1 F, middle 21.8 / 19.7, ring 19.9 / 18.1, little 17.6 / 15.7; last joints 16.3 / 15.0, 16.9 / 15.3, 15.7 / 14.0, 13.8 / 12.3; thumb joint 22.0 / 19.5. So depth is about 0.9-1.0 of breadth at the middle joint and 0.8-0.9 at the last joint.
- Palm thickness across the knuckles (derived): the measured breadth and circumference give 28.5 M / 24 F if the section is a flat slab with round edges, and 41 / 35 if it is an ellipse. Take about 32 M / 28 F / 30 Mid.

**Build sheet, Mid hand (right hand, palm down, wrist crease at Y = 0, +Y to the fingertips, thumb at -X, +Z = back of hand).** Joint centres; the Y and X values reconcile the survey's tip heights, axis lengths and knuckle breadth.

| Digit | Knuckle joint (X, Y) | Direction in open hand, from +Y | First segment | Second | Last, to tip | Total |
|---|---|---|---|---|---|---|
| Index | -22, 87 | 14 to thumb side | 42 | 22 | 24 | 88 |
| Middle | 0, 88.5 | 0 | 45 | 26 | 27 | 98 |
| Ring | +19, 81 | 13 to little side | 42 | 23.5 | 28 | 93.5 |
| Little | +34, 70 | 25 to little side | 33 | 17 | 25.5 | 75.5 |
| Thumb | base joint -24, 17, about 8 toward the palm (estimate) | about 43 to thumb side when spread | 44 (metacarpal) | 33 | 32.5 | 109.5 |

- The directions are derived from the survey (cosine = tip height / axis length: index 13.6, ring 13, little 25, thumb 43). They describe the survey's open hand and make a good bind pose, because the gaps keep fingers from sharing weights.
- The second and last segments are close to measured values. The first-segment lengths are an estimate, plus or minus 4: working forward from the palm crease gives about 42 for the middle finger, and the artists' rule that the web sits halfway along gives nearer 48. I took 45. Thumb segments and the thumb base position are estimates that fit the survey's thumb tip.
- To get a man's hand scale by 1.04, a woman's by 0.96. Then widen the man's a little more: breadth differs by 14% between sexes, length by only 7-9%.
- Suggested sections, breadth x depth, Mid (estimate, taking 1-2 off the Army breadths because of the conflict above):

| Digit | Mid first segment | Middle joint | Mid second segment | Last joint | Widest part of pad |
|---|---|---|---|---|---|
| Index | 19.5 x 20 | 20 x 19 | 17.5 x 17 | 16.5 x 15 | 16.5 x 13.5 |
| Middle | 19.5 x 20 | 20 x 20 | 17.5 x 17.5 | 16.5 x 15.5 | 16.5 x 14 |
| Ring | 18 x 18.5 | 18.5 x 18.5 | 16.5 x 16 | 15.5 x 14 | 15.5 x 13 |
| Little | 16 x 16 | 16.5 x 16 | 14.5 x 14 | 14 x 12.5 | 14 x 11.5 |
| Thumb | 20 x 20 (between its joints) | 22 x 20 (tip joint) | - | - | 21.5 x 15 |

### Gaps
- The Buryanov and Kotiuk paper refused access and no other page gave its table. From memory only, not checked and not to be cited: index 39.8 / 22.4 / 15.8, middle 44.6 / 26.3 / 17.4, ring 41.4 / 25.7 / 17.3, little 32.7 / 18.1 / 16.0, thumb 31.6 / 21.7, plus about 4 of flesh at the tip. The build sheet does not depend on these.
- A Spanish study by Vergara and others (2017) measured 32 finger depths directly. It is only available as a PDF, which was not opened because files were not to be downloaded.
- A palm thickness of 32.9 M / 27.6 F for US Air Force staff appeared in a search summary with no clear source page. It agrees with the figures above but is unconfirmed.
- Newer Army figures (ANSUR II) were not found on a readable page.

## Where are the joint centres compared with visible knuckles and creases, and how do fingertips align, converge and spread?

### Takeaway
The big knuckle joint sits well inside the hand, about 17 behind the web, so a finger must bend inside the palm shape and never at the web. Knuckles and tips lie on arcs, bent fingers aim at one point at the thumb side of the wrist, and spreading is only free when the fingers are straight.

### Cited Findings
- The palm crease used for splints lies 19 closer to the wrist than the end of the metacarpal head on X-ray, with a mean metacarpal length of 65 (40 volunteers). Blocking 10 past that crease cut knuckle bending from 91 to 56 — [PMC4870322](https://pmc.ncbi.nlm.nih.gov/articles/PMC4870322/)
- The far palm crease was nearer the wrist than the knuckle joint in 95-100% of volunteers for most fingers — [SlideShare summary of a crease study](https://www.slideshare.net/sanjeevjain40/skjain-50627068) (search summary only, weak source)
- The survey treats the near palm crease as the knuckle line for the index and the far palm crease for the middle and ring fingers — [Greiner 1991](https://archive.org/stream/DTIC_ADA244533/DTIC_ADA244533_djvu.txt)
- The true knuckle is much lower than where the skin makes the finger seem to begin, and joints fall on concentric arcs — [Envato Tuts+ hand anatomy](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-how-to-draw-hands--cms-21440)
- Artist's rule of halves: knuckle at half of wrist-to-middle-tip, halve again for the next joints, and once more for the nail. The web reaches about halfway from the knuckle to the first finger joint, so fingers look longer from the back — [Proko](https://proko.com/course-lesson/how-to-draw-hand-bones-anatomy-for-artists/notes)
- Bent fingertips tend to meet at one spot, over the far end of the scaphoid (the bony bump at the base of the thumb) — [eatonhand.com](https://eatonhand.com/fig/figt001a.htm)
- Side fingers curve slightly toward the middle finger, knuckles never line up straight, and each first segment faces a slightly different way — [Anatomy For Sculptors](https://anatomy4sculptors.com/?p=38936)
- Fingers bend slightly toward the gap between the middle and ring fingers — [Envato Tuts+](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-how-to-draw-hands--cms-21440)
- When a finger bends, skin over the joint slides: 0.053 per degree at the middle joint and 0.055 per degree at the last joint; earlier work cited there found about 1-11 at the big knuckle — [Metcalf 2020, PMC7154021](https://pmc.ncbi.nlm.nih.gov/articles/PMC7154021/)

### Inferences
- Knuckle bump versus joint centre: put the big knuckle's pivot at the build-sheet position, about 7 behind the end of the metacarpal head and roughly a third of the palm's thickness below the back skin (estimate). The visible bump of a fist is then the rounded metacarpal head in front of and above that pivot.
- Middle and last joints: put the pivot under the back wrinkles, level with the palm-side crease, at mid depth or slightly to the back of it (estimate).
- Web height minus knuckle height in the build sheet gives about 17 (index to ring) of finger hidden inside the palm. Those vertices should follow the finger bone partly, not fully.
- Skin slide of 0.053 per degree means about 5 at a 95 degree bend. This is a cheap corrective: shift the back-of-joint loop about 5 toward the fingertip at full bend.
- Convergence: turn each finger's bend axis so its tip lands near the thumb-side wrist corner, about (-20, 5) on the build sheet. From each knuckle this means pointing, relative to straight back down the Y axis: index 0, middle 14, ring 27, little 40 toward the thumb side (derived geometry for a full curl). These are targets for the closed fist, not axis tilts to use at every angle.
- Practical rule: when curl goes from 0 to 1, fade the open-hand spread to 0 and add the inward lean above only near the end.

### Gaps
- No page gave a measured offset from each finger crease to its joint centre, or tilt angles for each finger's bend axis.

## What are normal ranges of motion, the coupling of the last two joints, and the relaxed pose?

### Takeaway
Working limits are about 85-90 at the big knuckle, 100-105 at the middle joint and 65-80 at the last joint. The last joint follows the middle joint at about 0.6-0.8 of its angle. At rest every joint is part bent, and the bend grows from the index to the little finger.

### Cited Findings

**Bending range, average of several published studies (SD between studies)** — [Lee and Jung 2015, PMC4372184](https://pmc.ncbi.nlm.nih.gov/articles/PMC4372184/)

| Digit | Big knuckle | Middle joint | Last joint |
|---|---|---|---|
| Index | 80 (13) | 104 (5) | 68 (11) |
| Middle | 85 (15) | 107 (6) | 70 (12) |
| Ring | 87 (16) | 107 (3) | 66 (9) |
| Little | 86 (17) | 104 (6) | 69 (10) |
| Thumb | base 49 (6) | knuckle 61 (14) | tip joint 81 (1) |

- Active motion in 195 healthy adults: big knuckle 84-87, middle joint 92-97, last joint 82-85, big knuckle backward bend 22-26 — [PMC11436331](https://pmc.ncbi.nlm.nih.gov/articles/PMC11436331/). Its last-joint figures are higher than the pooled ones above.
- Side-to-side at the big knuckles is about 25-30 in all, more in the index and little fingers, and largely lost when the knuckle is bent — [Physiopedia](https://physio-pedia.com/Goniometry:_Finger_Metacarpophalangeal_Joint_Abduction), [Kenhub](https://kenhub.com/en/library/anatomy/metacarpophalangeal-mcp-joints) (search summary only)
- Coupling, last joint divided by middle joint while gripping: overall 0.75 (SD 0.48); 0.58 on a 10 rod and 0.80 on a 60 cylinder. By finger: index 0.70, middle 0.78, ring 0.61, little 0.93 — [Shimawaki 2019, PMC6339738](https://pmc.ncbi.nlm.nih.gov/articles/PMC6339738/)

**Measured angles gripping cylinders (big knuckle / middle joint / last joint), 10 men** — [Shimawaki 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6339738/)

| Finger | 10 diameter (almost a fist) | 60 diameter | 120 diameter |
|---|---|---|---|
| Index | 66 / 106 / 48 | 40 / 48 / 35 | 32 / 24 / 19 |
| Middle | 76 / 105 / 65 | 46 / 48 / 35 | 23 / 26 / 20 |
| Ring | 77 / 111 / 57 | 39 / 49 / 27 | 15 / 25 / 16 |
| Little | 64 / 93 / 66 | 35 / 33 / 30 | 13 / 15 / 12 |

- Tip pinch: 48 / 50 / 25. Power grasp: 62 / 48 / 23 — [Lee and Jung 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4372184/)
- At rest the fingers show more bend from index to little — [eatonhand.com](https://eatonhand.com/fig/figt001a.htm); the index stays straightest — [Envato Tuts+](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-how-to-draw-hands--cms-21440)
- A motion-capture study of resting hands found the wrist bent back about 16, and fingers more bent when the palm faces up — [Lee and Jung 2014 abstract](https://doi.org/10.1080/10803548.2014.11077038). At rest the middle joint is the most bent finger joint; in the thumb it is the knuckle — [paper copy](https://yadda.icm.edu.pl/baztech/element/bwmeta1.element.baztech-785f4b91-56ad-477b-8b98-36d5dc7e344c/c/Lee.pdf) (search summary only)
- **Conflict:** a clinical chapter gives the resting position as big knuckles 45-75, middle joints about 10, last joints 0-10 — [Taylor & Francis chapter](https://www.taylorfrancis.com/books/9780429089152/chapters/10.1201/9781498713283-85) (search summary only). This resembles the pose used for splinting, and it disagrees with the motion-capture finding. Do not use it as a natural idle.

### Inferences

**Pose sheet (estimate unless marked; big knuckle / middle joint / last joint)**

| Pose | Index | Middle | Ring | Little | Thumb knuckle / tip | Wrist |
|---|---|---|---|---|---|---|
| Relaxed | 20 / 30 / 12 | 28 / 36 / 15 | 34 / 40 / 17 | 38 / 40 / 18 | 15 / 15 | back 16 (cited) |
| Handle of 30 diameter (derived, between the 10 and 60 columns) | 55 / 82 / 43 | 64 / 82 / 53 | 61 / 86 / 45 | 53 / 69 / 52 | 25 / 35 | back 15-25 |
| Pinch on a small screw | 48 / 50 / 25 (cited) | same or more bent | 40 / 50 / 25 | 40 / 45 / 25 | 20 / 25 | back 20 |
| Fist | 80 / 104 / 65 | 85 / 107 / 68 | 87 / 107 / 65 | 86 / 104 / 68 | 45 / 50 | back 15-20 |

- Drive the last joint automatically: 0.7 x middle joint, limited to 70. Allow an override for pressing a fingertip flat on a part, where the last joint straightens or goes slightly back.
- Clamp the bent-back big knuckle to about 25 and the middle joint to 0-5.
- Avoid equal angles on all fingers. Even 5-8 of difference from one finger to the next gives the resting cascade.

### Gaps
- Per-finger resting angles are behind a paywall, so the relaxed row is an estimate that follows the published order, not measured values.

## How does the thumb base move and bulge, and where does the thumb point at rest?

### Takeaway
The thumb is a separate limb on the side of the palm, turned about 80 away from the fingers, so at rest its nail faces sideways and not up. Most of its reach comes from its base joint next to the wrist, and the muscle pad must move with that bone.

### Cited Findings
- The thumb base's axes sit at about 48 bent, 38 spread and 80 rolled inward compared with the middle metacarpal — [Cooney and others 1981](https://www.ece.uvic.ca/~bctill/papers/mocap/Cooney_etal_1981.pdf) (search summary only). A later summary gives 50 / 40 / 80 — [Wikipedia, carpometacarpal joint](https://en.wikipedia.org/wiki/Carpometacarpal_joint)
- Range of the thumb base: 53 bend and straighten, 42 spread and close, 17 roll — [Wikipedia, citing one reference](https://en.wikipedia.org/wiki/Carpometacarpal_joint); a pooled mean of 49 for bending — [Lee and Jung 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4372184/); 38 side to side in healthy controls — [Hamann 2014 abstract, PMID 25245769](https://pubmed.ncbi.nlm.nih.gov/25245769/)
- Thumb knuckle: about 60 bend (43-70) and 8 back. Tip joint: about 88 bend and 12 back (0-45), 100 people — [PMC3653006](https://pmc.ncbi.nlm.nih.gov/articles/PMC3653006/) (search summary only)
- The thumb pad is the largest of three teardrop muscle forms, wider toward the wrist, and changes shape a lot as the thumb moves. A smaller pad rounds the little-finger edge. A small egg-shaped muscle on the back between thumb and index pops up when the thumb squeezes in — [Anatomy For Sculptors](https://anatomy4sculptors.com/?p=38936)
- The thumb's real base is very low, where it meets the wrist; relaxed, it leaves a clear gap to the hand — [Envato Tuts+](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-how-to-draw-hands--cms-21440)
- The palm folds too: base joints allow about 11 at the index and 7 at the middle finger, with more at the ring and most at the little finger — [Wikipedia](https://en.wikipedia.org/wiki/Carpometacarpal_joint); a thesis measured about 12 at the ring finger — [Uni Duesseldorf](https://docserv.uni-duesseldorf.de/servlets/DerivateServlet/Derivate-51554) (search summary only)

### Inferences
- Bind pose for the thumb: metacarpal about 40-45 out from the hand axis, dropped about 30-40 toward the palm side, rolled 60-80 so the pad faces the index fingertip (range from the cited values; pick by eye).
- Suggested limits for the thumb base bone (estimate from the cited ranges): 25 either way for bend, 20 either way for spread, roll 17 in all. Tie the roll to closing: as the thumb crosses the palm, roll it further inward by up to 17.
- Thumb pad size (estimate, Mid): about 60 long, 35 wide and standing 12-15 proud of the hollow of the palm, from the wrist crease up to the thumb knuckle. Little-finger pad about 65 long, 25 wide, 8 proud.
- Pad movement (estimate): when the thumb crosses the palm, raise the pad by about 4-6 and narrow it. When the thumb spreads, flatten it. Weighting the pad 60-70% to the thumb metacarpal and the rest to the hand gives most of this for free; one corrective shape covers the rest.
- Cupping the palm when gripping a handle: tip the ring metacarpal about 8-10 and the little one about 15 toward the palm. The ring value is near the 12 found above; the little-finger value is an estimate.

### Gaps
- No measured size for the thumb pad or its bulge was found. The full Cooney paper is a PDF and was not opened.

## Which shapes make a hand read as human at low detail?

### Takeaway
Boxy finger sections, knuckles on an arc, filled webs, a separate thumb pad and a flat wrist that widens into a rounder forearm matter more than wrinkles. Tube fingers and V-shaped gaps are the most common giveaways of a bad hand.

### Cited Findings
- Build fingers from square forms, because their sections are not round and cylinders give "sausage" fingers. Avoid V-shaped gaps between fingers. The palm is arched, not flat, and the arch runs through the knuckles — [Anatomy For Sculptors](https://anatomy4sculptors.com/?p=38936)
- The middle finger is half of the hand's length, and the nail is half of the last bone — [Anatomy For Sculptors](https://anatomy4sculptors.com/?p=38936)
- Each knuckle is a wide box with a ball at the joint and a trapezoid on top. The palm is roughly square with the thumb metacarpal added as a triangle. Segments are boxy, slightly arched beneath, and taper to a flat end — [Proko](https://proko.com/course-lesson/how-to-draw-hand-bones-anatomy-for-artists/notes)
- The nail begins about halfway along the last segment and curves like a roof tile — [Envato Tuts+](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-how-to-draw-hands--cms-21440)
- In a fist the middle knuckle stands out most and the others fall away — [Envato Tuts+](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-how-to-draw-hands--cms-21440)
- Seen from the little-finger side the wrist runs into the palm with a gentle bump; from the thumb side the change is more abrupt — [Envato Tuts+](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-how-to-draw-hands--cms-21440)
- Nail width x length: thumb 13.6 x 13.7 M, 12.1 x 13.5 F; index 10.6 x 12.3, 9.1 x 11.8; middle 11.4 x 13.4, 10.0 x 12.6 — [PMC5702813](https://pmc.ncbi.nlm.nih.gov/articles/PMC5702813/)
- Nail side-to-side curve radius: thumb 11.4 M / 9.6 F, index 8.9 / 7.4, middle 8.8 / 7.3, ring 7.3 / 6.8, little 5.8 / 5.2 — [PMC4659990](https://pmc.ncbi.nlm.nih.gov/articles/PMC4659990/). The same study gives width / length of 0.91-0.95 for the fingers, a squarer nail than the one above (0.77-0.86).
- Nail plate thickness is only about 0.35-0.45 — [PMC8236586](https://pmc.ncbi.nlm.nih.gov/articles/PMC8236586/)

### Inferences
- Order of importance for a stylised hand (estimate): 1. overall lengths and the arc of knuckles and tips; 2. thumb rolled, set low and with its own pad; 3. square finger sections, flat on the back and softly round on the palm side; 4. webs filled to about 16-18 past the knuckle pivot, as a shallow U; 5. joints slightly wider than the parts between, by 1-2; 6. waist of the wrist and the flat-to-round forearm; 7. nails; 8. creases.
- Side view of a finger: back line almost straight with small steps at the joints, palm line made of three soft pads with a notch at each crease. The three pads per finger show well in a grip, so model them and leave wrinkles to colour or a normal map.
- Fingertip: the pad is fullest a third of the way back from the tip, and the tip slopes up to the nail.
- Nail: model it as a separate raised or outlined patch, about 10.5 x 12.5 on Mid fingers and 13 x 13.5 on the thumb, starting halfway along the last segment and ending 0-1 short of the tip. Raise it by 0.5-0.8, more than life, so its edge shows on screen.
- For a chunkier style, scale finger breadth by 1.10-1.15 and keep lengths. Longer lengths read as elegant or uncanny rather than friendly (judgement).
- In a first-person view with palms down, the back planes, knuckle row, thumb side and wrist-to-sleeve change fill most of the picture. Spend detail there.

### Gaps
- Advice on low-detail hand shapes is from teaching artists, not tests of what viewers notice.
- Anatomy For Sculptors also prints wrist limits (sideways bend toward the thumb of 1-3) that conflict with common clinical teaching of about 20. Not used here.

## What mesh, triangle count, bones, weights and corrective shapes suit a first-person hand, so that a fist does not collapse?

### Takeaway
Plan for about 1,500-1,800 triangles for a hand with forearm, three rings at each finger joint, and at most four bones per point. three.js mixes bones in the simple linear way, so a sharply bent finger will lose thickness unless half-angle helper bones or corrective shapes are added.

### Cited Findings
- three.js (0.188, installed in this project) adds up four weighted bone matrices per point. There is no volume-keeping mode — read locally in `node_modules/three/src/renderers/shaders/ShaderChunk/skinning_vertex.glsl.js`; [three.js SkinnedMesh](https://threejs.org/docs/pages/SkinnedMesh.html)
- A glTF viewer only has to support four bones per point and may ignore more — [Khronos glTF tutorial](https://github.khronos.org/glTF-Tutorials/gltfTutorial/gltfTutorial_020_Skins.html) (search summary only)
- Blender's Preserve Volume option keeps thickness with quaternions — [Blender manual](https://docs.blender.org/manual/en/4.5/modeling/modifiers/deform/armature.html) (search summary only)
- Simple linear mixing is known to be over-smooth and to "collapse" at joints. The MANO research hand uses 15 joints plus a root, and pose-driven corrective shapes limited to nearby joints cut its fitting error from 1.3 to 0.93 — [Romero and others, Embodied Hands](https://ar5iv.labs.arxiv.org/html/2201.02610). Its mesh has 778 points and 1,538 triangles — [EvHandPose paper](https://arxiv.org/pdf/2303.02862) (search summary only)
- The same paper warns that a flat-hand bind pose was far from its average pose and gave unnatural knuckles — [Embodied Hands](https://ar5iv.labs.arxiv.org/html/2201.02610)
- Use two to three rings at each main joint; a single ring right on the joint gives a sharp crease. Keep four-sided faces where the skin bends, and avoid five-sided ones on a knuckle — [Tripo blog](https://www.tripo3d.ai/blog/explore/smart-mesh-topology-for-hands-fingers-low-poly) (search summary only; a company blog)
- For joints without quaternion mixing, one modeller uses a ring that is wider on the inside of the bend, plus extra rings; bone placement matters a great deal at low detail — [Blender Artists thread](https://blenderartists.org/t/modeling-low-poly-hands/1304168)
- Two collapsing edges at a joint forgive a misplaced pivot better than one, and strips of triangles can turn three rings on the outside into one on the inside — [Polycount](https://polycount.com/discussion/comment/828560) (search summary only)
- Examples of size: 701 triangles for a hand by a Polycount artist in 2006 — [Polycount](https://forums.polycount.com/discussion/comment/683328); a sold hand of 512 faces and a first-person hand of 833 triangles — [CGTrader](https://www.cgtrader.com/3d-models/character/human-anatomy/hands-rigged) (search summary only)
- First-person models are drawn once, so artists say triangle limits there are loose — [Polycount](https://polycount.com/discussion/comment/1529881/) (search summary only)
- A helper joint that turns by 50% of its parent keeps volume, and forearms can use several bones that twist less and less toward the elbow — [helper joint article](https://newaccount1619350932681.freshdesk.com/support/solutions/articles/69000835122-helperjoints), [Blender Artists](https://blenderartists.org/t/fix-clipping-on-joints/1325741) (search summary only)

### Inferences

**Why a fist collapses (derived)**
- A point weighted 50/50 between two bones bent by angle A keeps only cos(A/2) of its distance from the pivot. At 100 degrees that is 0.64, a loss of 36%. With a half-angle helper bone each blend spans only 50, so the worst point keeps cos(25) = 0.91, a loss of 9%.
- On the inside of the bend the skin has to give up 2 x half-depth x tan(A/2). For a middle joint 19 deep bent to 100 that is about 23, nearly the whole 26 second segment. So flesh must overlap or press flat there. Use few points on the palm side of each joint and let the pads meet.

**Rig and mesh recipe (estimate, for this web game)**

1. Bones per arm, 20: forearm, forearm twist, hand, thumb x3, index x3, middle x3, ring x3 plus palm bone, little x3 plus palm bone. Then add half-angle helpers at the four middle joints (4 more), and at the four big knuckles if fists still look thin.
2. Forearm twist: turning the palm takes place along the whole forearm. Give the twist bone about half of the turn, with rings blending smoothly, to avoid a pinched wrist.
3. Finger rings: 8 sides (3 back, 2 sides, 3 palm), corners softened to a rounded square. Per finger: 3 rings at the middle joint, 3 at the last joint, 1 mid ring per segment, 2 at the web, 2-3 closing the tip. About 220-240 triangles per finger, nail included.
4. Ring spacing at a joint: one on the pivot, one each side at 0.3-0.4 of the finger depth (6-8 at the middle joint, 5-6 at the last). On the palm side draw the outer two close to the crease, or merge them into one.
5. Rough budget: four fingers 920, thumb 220, palm and back 350, forearm 200 = about 1,700 triangles per arm. Two arms make about 3,400, small beside a shop full of PCs. A lighter version with 6-sided fingers and 2 rings per joint is about 900 per arm, but its fists will look angular.
6. Bind pose: not flat. Use the open-hand directions from the build sheet, with each finger joint bent about 15-20 and the thumb in its natural turned position. This halves the distance to a fist and matches the paper's warning.
7. Weights at a joint, without helper: far ring 100/0, near ring 85/15, pivot ring 50/50, then 15/85, 0/100. With a helper: pivot ring 100% helper, neighbours 50/50 helper and bone. On the back of the joint shift weights slightly toward the outer bone so the knuckle stays round.
8. Web points: about 40% each to the two neighbouring fingers and 20% to the hand. Finger bones should never affect the finger next door beyond the web.
9. Palm: points above the big knuckles stay on the hand (or palm bones). Weighting them to fingers makes the knuckles sink in a fist.
10. Limit to 4 bones per point, normalise, clean weights below 0.02, then test with Preserve Volume OFF, because the game will not have it. three.js does not run Blender's Corrective Smooth or drivers either; bake shapes to morph targets and set their strength in code from the joint angles.
11. Corrective shapes, in order of value: (a) fist: knuckles raised 2-3, finger pads flattened where they touch the palm; (b) thumb across the palm: pad raised 4-6; (c) middle joint at 100: back corners squared, inner flesh pushed sideways about 1-1.5. If the game has only a handful of fixed grips, a baked shape for each grip is simpler than a general system.
12. Test poses: open spread, relaxed, 30 handle, pinch, fist, thumb to little finger, palm turned 90 either way. Check that finger thickness at the middle joint stays above 85% of the open value.

- If the hands are only seen in a few held poses, posing and baking each hand as a still mesh removes the fist problem altogether, at the cost of blending between poses.

### Gaps
- No studio has published triangle or bone counts for first-person hands that could be found. The counts above come from single artists, a research model and arithmetic.
- The best-known topology page (Polycount wiki, Limb Topology) shows only pictures, which were not opened.
- How Blender's glTF exporter treats Preserve Volume was not confirmed from a source. The three.js skinning code settles the result on screen.
