# Lay the tools across the palm

A real hand wraps a tool that lies **across** the palm. In the game the screwdriver lies **along** the fingers, like a spear growing out of the forearm, so two fingers pass straight through it. That is the main reason the grips look wrong, and no amount of finger bending will fix it. The other causes are just as plain. One tight fist is used for the screwdriver, the air can and the coolant bottle. The can and bottle are far too thin. Loose PC parts hang about 2 cm above the *back* of the hand. The knife and the wall hammer are never in the hand at all. The hand model itself is closer than expected: its length is right, but its fingers are about a quarter too thin and its thumb about a quarter too short. The best way to rebuild it is one hand in Blender, one fixed pose for each tool, and each tool hung from the palm. No clever maths is needed while the game runs. One honest limit: real joint angles have been measured on plain cylinders, not on these tools, so most poses here are starting points to judge by eye.

## How to read the numbers

| Mark | Meaning |
|---|---|
| **[measured]** | A published measurement, with a link |
| **[game]** | Checked in this game's code or on its hand model, on 27 December 2026 |
| **[calc]** | Worked out from measured numbers |
| **[estimate]** | Judgement. Nobody measured it. Start here, then trust your eyes |
| **[summary]** | The source was seen only as a search summary, because the page refused or was not opened |

Three numbers such as **46/48/35** are the bend in degrees at the knuckle, the middle joint and the end joint. Zero is straight. "First finger" is the pointing finger. Sizes assume the game's hand is a normal adult hand, which makes one unit about 155 mm **[calc]**. Everything describes a right hand; the left is its mirror.

## Six faults explain why today's grips look wrong

I treated each finger as a rounded rod and measured how far it is from the tool's surface. A minus means the finger is inside the tool. The skin lies about 1 mm outside these rods, so the true overlaps are slightly worse. All of it is **[game]**.

| Tool | First | Middle | Ring | Little | Thumb |
|---|---|---|---|---|---|
| Screwdriver | 7 mm gap | **-14 mm** | **-8 mm** | 11 mm gap | 3 mm gap |
| Air can and coolant bottle | **-13 mm** | **-15 mm** | **-20 mm** | **-22 mm** | **-10 mm** |
| Paste syringe | -5 mm | -7 mm | 14 mm gap | 33 mm gap | touching |
| Cable plug | -7 mm | -10 mm | 15 mm gap | 39 mm gap | **15 mm gap** |

**1. The screwdriver points the wrong way.** Fingers can only close round something that crosses them. The screwdriver runs in the same direction as the fingers, so it has to go through them. It also points only 27 degrees away from the line of sight, with the palm down. The player sees the back of a hand and a shaft beyond it, and never the grip.

**2. One fist serves three tools.** The fist itself is good. Its bends (first finger 49/66/32, middle 64/77/43) are close to what a stick of 25 to 30 mm needs. It is wrong for a can, where every finger should be more open, and the little finger only half as bent.

I tested this. With today's fist, a 26 or 32 mm handle laid across the palm at 65 degrees touches **all four fingers to within 2 mm**. Only the thumb is wrong, about 10 mm inside the handle. So the direction is the fault, not the fist **[game]**.

**3. The tools are the wrong size for the hand.** The can and the bottle are both about 39 mm thick. The syringe has no plunger, so the thumb has nothing to push.

**4. Loose parts float.** A held part sits above the back of a palm-down hand. With test boxes the size of a stick, a card and a block, the nearest skin was 17 to 20 mm away. Every part is also drawn with its longest side at about 155 mm, so a processor is as long as a graphics card.

**5. Some jobs are done with an empty hand.** Cutting parcel tape and knocking down a wall both show a loose, empty hand moving forward. In the new pressing game the part moves by itself, and an empty right hand makes a short push each time you press.

**6. The screwdriver spins faster than the hand.** While a screw turns, the forearm rocks about 13 degrees each way, but the driver whirls round more than twice a second inside the closed fist.

## Real hands use a few grips, chosen by thickness

The best data comes from CT scans of ten men gripping cylinders ([Shimawaki 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6339738/)). It gives a rule that is easy to use: **the thinner the tool, the more the middle joint bends**.

| Cylinder | First | Middle | Ring | Little | Basis |
|---|---|---|---|---|---|
| 10 mm | 66/106/48 | 76/105/65 | 77/111/57 | 64/93/66 | **[measured]** |
| 20 mm | 56/85/44 | 65/85/54 | 63/89/47 | 54/72/53 | **[calc]**, give or take 10 |
| 30 mm | 50/71/40 | 58/71/47 | 54/74/39 | 47/57/45 | **[calc]**, give or take 10 |
| 60 mm | 40/48/35 | 46/48/35 | 39/49/27 | 35/33/30 | **[measured]** |

The notes held two different answers for a 30 mm handle. The other one bent the middle joints 11 to 12 degrees more. I tested both by working out what thickness of rod would just touch all three finger bones. The row above fits a rod of 21 to 27 mm, and the tighter one only 14 to 20 mm. The measured 60 mm row reads 40 to 51 mm on the same test, so the test reads low. The row above is the better start **[calc]**.

Four more facts shape every pose. The end joint bends about **0.75 times** as much as the middle joint in a grip ([same study](https://pmc.ncbi.nlm.nih.gov/articles/PMC6339738/)). A handle does not cross the hand at a right angle: the one natural angle anybody measured is **65 degrees, give or take 7** ([Young 2013](https://researchprofiles.kettering.edu/en/publications/the-natural-angle-between-the-hand-and-handle-and-the-effect-of-h/)). That test had people pushing while seated, and its summary does not say from which line the angle was taken. The thumb is turned about **80 degrees** away from the fingers, so its nail faces sideways ([Wikipedia](https://en.wikipedia.org/wiki/Carpometacarpal_joint)). And on a screwdriver the middle and ring fingers do about **35% of the finger work each**, while the first and little fingers do about 15% each and mostly guide ([Kong 2008](https://zenodo.org/record/1234393)) **[summary]**. So the middle and ring fingers must look firm, and the other two lighter.

No study was found that measured finger angles on a screwdriver, box cutter, spray can, syringe or squeeze bottle.

## Work order: how each tool should look

### The numbers, in one table

"Crossing" is the angle between the tool and the line of the middle finger's palm bone. Thumb numbers are: how far it stands out from the palm, then the bend at its knuckle and its tip. **Everything is [estimate] unless marked.**

| Tool | First | Middle | Ring | Little | Thumb | Crossing | Wrist |
|---|---|---|---|---|---|---|---|
| Screwdriver | 35/40/15 | 60/75/45 | 60/78/42 | 58/65/48 | 25, 10, 12 | 30 to 45 | 15 to 25 back, 10 to 20 toward the little finger |
| Air can | 45/60/25 on the button | 46/48/35 **[measured]** | 39/49/27 **[measured]** | 35/33/30 **[measured]** | 45 to 50, 10, 15 to 20 | 80 to 90 | 10 to 20 back |
| Coolant bottle | 40/48/35 **[measured]** | 46/48/35 **[measured]** | 39/49/27 **[measured]** | 35/33/30 **[measured]** | 50, 10, 10 to 15 | 80 to 90 | 10 to 20 back |
| Paste syringe | 45/50/20 | 45/50/20 | 50/60/30 | 50/60/30 | 45, 20, 35 closing to 15 | barrel between two fingers | straight |
| Cable plug | 50/35/15 | 55/40/20 | 50/40/20 | 50/55/30, tucked | 45, 10, 10 | in line with the push | straight to 20 back |
| Box cutter | 30/30/10 along the top | 63/83/50 | 62/86/45 | 55/72/52 | 15 to 20, 10, 15 | 35 to 50 | nearly straight |
| Wall hammer | 50/70/40 | 58/72/46 | 57/76/42 | 55/65/48 | 30, 20, 35 | about 65 | nearly straight |
| Small part by its edges | 48/50/25 **[measured]** | 50/45/15 | 50/60/25 | 50/60/30 | 40, 15, 10 | pinched at the edge | straight |

The measured values for the can and bottle are for a plain 60 mm cylinder. The one for small parts is an ordinary fingertip pinch ([Lee and Jung 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4372184/)).

### The sizes to build

| Tool | Now **[game]** | Build to | Basis |
|---|---|---|---|
| Screwdriver handle | 26 mm thick, 81 mm long | 32 mm thick, 110 mm long | [CCOHS](https://www.ccohs.ca/oshanswers/ergonomics/handtools/tooldesign.html) advises 30 to 50 mm thick, best about 40, and at least 100 mm long. I chose the slim end |
| Air can | 39 mm thick | 60 mm | **[estimate]**. Real cans were not looked up. It also lets the measured 60 mm pose be used as it is |
| Coolant bottle | 39 mm thick | 60 mm | **[estimate]**, as above |
| Paste syringe | 19 mm barrel, no plunger | 15 mm barrel, plus a finger flange and a plunger | **[estimate]** |
| Box cutter | does not exist in the hand | about 20 mm thick | **[estimate]** |

If you own any of these tools, put a ruler on them. That beats every estimate here.

### Screwdriver

The handle lies slantwise in the palm. It comes in beside the base of the first finger, crosses under the middle and ring fingers, and ends in the hollow at the heel of the hand **[estimate]**. The first finger lies forward along the handle, with its pad near the shaft. The thumb runs forward on the other side. A hand database built from real tool use shows the same thing: a wrap with the first finger stretched along the tool, not a plain fist ([Carnegie Mellon](https://www.cs.cmu.edu/~jialiu1/database.html)).

While the screwdriver only waits, a crossing of about 65 degrees looks natural, and it can swing to 30 to 45 as it goes to work. If one pose has to do both, try 45 **[estimate]**.

**What moves:** the forearm turns, and the fingers stay locked to the handle. People turned their forearm through about **78 degrees** in a screwdriver task, with large differences between them ([Pereira 2012](https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE%3A%28%22natural%20angle%20between%20the%20hand%20and%20handle%22%29%20OR%20TITLE%3A%28%22limited%20forearm%20motion%20compensated%22%29%20OR%20EXT_ID%3A17572374%20OR%20TITLE%3A%28%22grip%20force%20vectors%20for%20varying%20handle%20diameters%22%29&format=json&resultType=core&pageSize=10)). To tighten, a right hand starts palm down and ends thumb up. To loosen, it goes the other way. Then the fingers open by 10 to 15 degrees, the arm rolls back, and they close again. One stroke of about half a second looks right **[estimate]**. The current whirl can stay for speed if the screw must be out quickly, but then only the metal shaft should spin, as on a ratchet driver, and not the handle.

A tiny driver with a spinning cap is held differently: first finger on the cap, thumb and middle finger rolling the handle ([House Digest](https://www.housedigest.com/2239088/spinning-cap-on-your-precision-screwdriver-has-a-genius-function/)). The game has one screwdriver, so this second pose is not needed.

### Compressed air can

The can stands upright, with three fingers and the thumb round the body. The fingertips stay well away from the thumb. The first finger arches over the shoulder, and only its pad touches the button. Patents describe this same hold, and complain that it is tiring ([US 7204393](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/7204393)) **[summary]**. **What moves:** the first finger presses 5 to 10 degrees further, and the hand sweeps in short bursts. The can stays upright **[estimate]**.

### Thermal paste syringe

The barrel sits between the first and middle fingers, which are spread 15 to 20 degrees apart **[estimate]**. The flange rests against them, and the thumb pad sits on the plunger. The Carnegie Mellon database lists this as its own grip ([same database](https://www.cs.cmu.edu/~jialiu1/database.html)). The tube points down at the processor. **What moves:** only the thumb, and only a few millimetres.

### Coolant squeeze bottle

The same wrap as the can, but with the first finger on the wall beside the others. **What moves:** the forearm turns palm down to pour. The fingers bend 5 to 10 degrees more, and the wall dents 3 to 8 mm under them **[estimate]**. Without the dent, nobody will see a squeeze.

### Cable plugs

The thumb pad is on one broad face, and the pads of the first, middle and ring fingers are on the other. For a small plug, the first and middle fingers are enough. The cable leaves between thumb and first finger, or through the loose lower fingers. It never goes through the back of the hand. **What moves:** a small sideways search, a firm push of 5 to 10 mm from the elbow, and a dead stop at the click **[estimate]**. On graphics card plugs, the tab clicks when it is in, and is squeezed to let go ([NZXT](https://nzxt.com/blogs/news/how-to-install-a-graphics-card)).

### Box cutter

This is close to the screwdriver grip on a thinner handle. The first finger lies along the top edge behind the blade, and the thumb is on the side or on the slider. The hand pulls toward the body with the wrist held still. The left hand rests on the box beside the line, never in front of the blade. No study of this hold was found, so all of it is **[estimate]**.

### Wall hammer

The hammer that leans on the chalk-marked wall has a long shaft and a big head, so it is a two-handed sledge **[game]**. The right hand wraps the shaft fully, with the thumb over the fingers. The left hand holds the far end the same way, palms facing each other. As the head comes down, the right hand slides toward the left. This is general knowledge without a source. An ordinary one-handed hammer would use the same right hand ([Carnegie Mellon](https://www.cs.cmu.edu/~jialiu1/database.html)).

### Memory sticks and graphics cards

Makers describe the hold well. They do not describe single joints, so the finger detail here is **[estimate]**.

| Part | Carry | Press |
|---|---|---|
| Memory stick | Two hands at the top corners, thumb on one face and first finger on the other. Keep off the chips and the gold ([Kingston](https://www.kingston.com/unitedkingdom/en/support/technical/how-to-install-memory-laptop), about laptop sticks) **[summary]** | One thumb flat on the top edge at each end, nearly straight. First fingers hook down outside the slot, clear of the clips |
| Graphics card | Two hands: one at the metal bracket, one palm up under the far end. Fingers on the rim, not over the fans | Palm on the edge right above the slot, fingers lightly round the cooler ([Digital Trends](https://www.digitaltrends.com/computing/how-to-install-a-graphics-card-version-1602101749-2/)) |
| Processor | Thumb and first finger on two opposite edges, never the underside ([MaxMyBuild](https://www.maxmybuild.com/guides/building-your-pc/how-to-install-a-cpu)) | None. It drops in by its own weight |
| Small drive (M.2) | Thumb and first finger on the long edges, near the free end | One fingertip holds the free end flat while the other hand turns the screw ([iFixit](https://ts.ifixit.com/Guide/translate/153566/319062/ko)) **[summary]** |

Sources disagree about how to press memory. Lenovo presses both ends at once ([manual](https://pubs.lenovo.com/sr650-v2/install_a_memory_module)). Intel presses the middle, then each side ([article](https://www.intel.com/content/www/us/en/support/articles/000058081/processors.html)). **Use both thumbs at once.** The pressing game has a single bar, so one shared push fits it best. When the part seats, let the thumbs drop about 1 mm and stop dead. When it is too hard, let the wrists stiffen as the board bends **[estimate]**.

Draw parts nearer their true size, so a processor looks small between two fingertips. A graphics card is too long for that and should run out of the picture, not shrink.

## The hand: right length, thin fingers, short thumb

The target is a middle adult hand: the average of the men's and women's averages in a US Army survey of about 2,300 people ([Greiner 1991](https://archive.org/stream/DTIC_ADA244533/DTIC_ADA244533_djvu.txt)). It was read as scanned text, so a digit here or there could be wrong.

| Measure, in mm | Real | Now **[game]** | Do |
|---|---|---|---|
| Hand length, wrist to middle fingertip | 187 **[measured]** | about 187, which sets the scale | keep |
| Palm width at the knuckles | 85 **[measured]** | about 75 | widen |
| Palm thickness at the knuckles | about 30 **[calc]** | about 25 | thicken |
| Finger width at the middle joint, first to little | 21 / 21 / 20 / 18 **[measured]** | 15 / 16 / 15 / 13 | widen to 20 / 20 / 18.5 / 16.5 |
| Fingertip pad width, first and middle | about 16.5 **[estimate]** | about 11 | widen |
| Thumb, last joint to tip | 33 **[measured]** | 22 | lengthen |
| Whole thumb, from its base by the wrist | about 110 **[estimate]** | 81 | lengthen |
| Wrist, width by depth | 61 by 44 **[measured, calc]** | 63 by 45 | keep |

I set the finger widths slightly under the Army figures. A smaller study found much narrower end joints ([PMC5702813](https://pmc.ncbi.nlm.nih.gov/articles/PMC5702813/)), and the truth is probably between the two.

### Bone lengths to build **[estimate, fitted to the survey]**

The knuckle position is measured from the middle of the wrist crease: sideways (minus is the thumb side), then forward. The segments run from the knuckle to the tip.

| Digit | Knuckle at | Segments | Turned out, open hand | Now **[game]** |
|---|---|---|---|---|
| First | -22, 87 | 42 / 22 / 24 | 14 to the thumb side | 43 / 27 / 20 |
| Middle | 0, 88.5 | 45 / 26 / 27 | 0 | 47 / 31 / 22 |
| Ring | 19, 81 | 42 / 23.5 / 28 | 13 to the little side | 44 / 29 / 21 |
| Little | 34, 70 | 33 / 17 / 25.5 | 25 to the little side | 34 / 21 / 18 |
| Thumb | -24, 17 | 44 / 33 / 32.5 | about 43 to the thumb side | 31 / 28 / 22 |

The fingers' totals are already right to within 3 mm. Only the split is off: the middle pieces are too long and the end pieces too short.

### Shapes that make it look human

Teaching artists agree on a short list. Finger sections are softly **square**, not round tubes. The gaps between fingers are shallow U shapes, not sharp Vs. The knuckles sit on a curve, and the thumb has its own thick pad ([Anatomy For Sculptors](https://anatomy4sculptors.com/?p=38936)). The nail starts about halfway along the last piece and curves like a roof tile ([Envato Tuts+](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-how-to-draw-hands--cms-21440)). This is advice from artists, not a test of what players notice.

A slightly chunky, clean hand suits this game better than realistic skin. Valve's Yasser Malaika reported in 2015 that players in virtual reality felt *less* present with realistic hands than with cartoon ones ([Game Developer](https://www.gamedeveloper.com/design/valve-shares-advice-on-designing-great-vr-game-interactions)). A flat screen is not a headset, so take that as a hint. If you want it chunkier, make the fingers 10 to 15% wider and leave the lengths alone **[estimate]**.

## Build one hand, pose it per tool, store the numbers

### What games do, and what I cannot tell you

The common method is one hand-made pose for each object. Valve's tool stores a pose per object ([Skeleton Poser](https://valvesoftware.github.io/steamvr_unity_plugin/articles/Skeleton-Poser.html)). Meta's stores the wrist's place relative to the object, and mirrors one hand to make the other ([hand grab poses](https://developers.meta.com/horizon/documentation/unity/unity-isdk-creating-handgrab-poses/)). Animator Ryan Duffin's advice is to pose for the player's eye and nobody else's, to keep the action readable, and to cover little of the world ([Wolfire's summary of his talk](https://www.wolfire.com/blog/2013/04/GDC13-Summary-Animation-Bootcamp-Part-5-6)). Another animator keeps each finger's skin separate from its neighbour's, and checks it with the hand closed ([80 Level](https://80.lv/articles/002mrs-004adk-studying-realistic-fps-animation-in-maya-toolbag/)).

**I found no reliable word on whether PC Building Simulator, House Flipper, Car Mechanic Simulator or Viscera Cleanup Detail draw hands round their tools.** Somebody would have to watch footage. I also found no explanation from Valve of how Half-Life: Alyx fits fingers to surfaces. The closest documented fallback is Job Simulator, which hides the hand while something is held ([Owlchemy Labs](https://owlchemylabs.com/tomatopresence)). If one grip never looks right, showing only the tool is a respectable way out.

### The steps, in order

| # | Step | Why, and what it touches |
|---|---|---|
| 1 | Model one right hand and forearm in Blender, in a new `models/hands.blend`, from the tables above. Model it half open, with joints bent 15 to 20 degrees | A flat hand is far from every pose in use and gives [unnatural knuckles](https://ar5iv.labs.arxiv.org/html/2201.02610) |
| 2 | Give it a **wrist joint**: a forearm bone, then a palm bone. Add a second forearm bone that takes half the twist, and small palm bones for ring and little finger | The palm and forearm are one bone today, so the wrist cannot bend **[game]** |
| 3 | Put three rings of points at each finger joint, and a helper bone that turns half as far at each middle joint | At 100 degrees, plain bending keeps only 64% of the thickness at the worst point. With a helper it keeps 91% **[calc]** |
| 4 | Aim for 2,000 to 4,000 triangles **[estimate]** | Today's hand has 17,378, or 5,962 in compatibility mode **[game]**. A cleaner shape needs fewer |
| 5 | Build the tools at the new sizes. Add the plunger, flange, box cutter and two-handed hammer | `TOOLS` in `src/hands.js` |
| 6 | For each tool, fix the tool in place, set the pose from the table, then close each finger until it just touches. Correct the thumb and first finger by eye | Do it in Blender, once. Nothing is worked out while playing |
| 7 | Save two things per tool: the finger angles, and where the palm sits against the tool. Can, bottle and syringe get a second "pressed" pose | One row per tool in `POSES`, `src/handshape.js`, in place of the shared `grip` and `pinch` |
| 8 | Hang the tool from the **palm bone**, not from the arm. Then `aim` must find the tool's tip through that bone | Otherwise the tool stays behind when the wrist bends |
| 9 | Put hands into the pressing game, the parcel and the wall | `pushAt` and the parcel code in `src/scene.js`, `smash`, and the tool choice in `src/main.js` |
| 10 | Update the checks in `test-view.js` | They call `handGeometry`, `setTool` and `reach` by name **[game]** |

The new hand can be packed into plain numbers, as the customers' bodies are now by `tools/bodies.mjs`. Test it in Blender with *Preserve Volume* switched **off**, because three.js has no such mode ([its source](https://github.com/mrdoob/three.js/blob/dev/src/renderers/shaders/ShaderChunk/skinning_vertex.glsl.js)). No new library is needed. Keep loose parts out of the mirrored left hand, or any writing on them will read backwards.

### Framing: turn the hand, leave the camera

The hand camera is fine. It has its own view of 50 degrees up and down, which is about 79 across a wide screen **[game]**. Numbers quoted for shooters are usually measured across, so do not copy them in. The placement is sound too: lower right, with the tool pointing to the middle.

What must change is the turn of the hand. Roll it 50 to 80 degrees from palm down, so **the thumb side faces the player**. The can and bottle already roll about 66 degrees **[game]**; the screwdriver does not. At rest, keep the tool at least 35 to 45 degrees off the line of sight, so its length shows. At the bench the wrist is below the edge of the screen, so only fingers and tool can explain the grip. Put the detail there. No source gives these angles; they are **[estimate]**.

### A grip is finished when it passes these checks

| Check | Pass |
|---|---|
| Contact | Every finger that should touch sinks in 1 to 3 mm. None floats, none goes deeper **[estimate]** |
| Thumb | On the opposite side from the fingers, nail facing sideways |
| Direction | The handle crosses the palm and does not carry on the line of the forearm. A turning screwdriver may come close to that line, but only because the wrist is tilted |
| Bend | The four fingers differ. In a wrap, the middle joint bends more than the end joint |
| Thin or thick | On a thin handle the fingertips nearly reach the thumb or palm. On a can they stay well apart |
| Fist | No finger loses more than 15% of its thickness at the middle joint |
| Outline | As a flat black shape, you can still see the thumb, a finger and the working end of the tool |
| Movement | The handle never slides or spins inside the closed fingers |

## Conclusion

The hand is not the first thing to blame. Today's fingers would already hold a handle that lay across the palm. So the cheapest test is to turn the screwdriver to 65 degrees, make it 32 mm thick, move the thumb out, roll the hand thumb up, and look at one picture before modelling anything. That also shows whether you like the new angle. Then build the new hand, and fit the poses to that one, because every pose must be fitted again when finger widths change.

The weakest part of this report is the finger angles on real tools. A photo of your own hand on a screwdriver, a can and a memory stick, taken from eye height, would be better evidence than anything found online, and it would settle most of the estimates in a few minutes.
