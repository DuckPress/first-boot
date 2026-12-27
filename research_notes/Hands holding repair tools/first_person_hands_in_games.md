# First-person hands holding tools in games

How to read these notes:
- **[read]** means the page itself was opened and read. **[summary only]** means the page refused to open, or was not opened, and the claim comes from a search engine's summary of it. Treat those as weaker.
- "Cited Findings" is what sources say. "Inferences" is this researcher's own reasoning, or measurements made on this game's code, and says so.
- Pages were read through a tool that summarises them, so quotes are kept very short.
- Evidence about the hands in the closest genre (PC, house and car repair games) is thin. The best evidence is from shooter animators and from VR.

## 1. How do games in this and nearby genres show hands and tools?

### Takeaway
Games that treat hands as part of the player's identity (Hardspace: Shipbreaker, PowerWash Simulator, The Long Dark, Firewatch) show them and dress them. PC Building Simulator installs by clicking, and reviewers miss the feeling of effort. In VR, one well-known studio hides the hand entirely while something is held, so "tool only" is a proven fallback for any grip that cannot be made to look right.

### Cited Findings
**Games that show hands**
- Hardspace: Shipbreaker: game director Trey Smith says the hands were designed to feel like the player's own and not "random bot hands". Players mostly see only their hands and legs. The character's movement responds to velocity and drift, and tech director Richard Harrison says hands, legs and motion add to the sense of zero gravity — [Unity case study](https://unity.com/resources/shipbreaker) [read]
- PowerWash Simulator: gloves are visible holding the washer in the first-person view, while the rest of the outfit is usually not seen, so gloves are the clothing that matters — [Gamertweak](https://gamertweak.com/powerwash-simulator-gloves), [GameRant](https://gamerant.com/powerwash-simulator-how-change-gloves-shop/) [summary only]
- The Long Dark: the developers later made hand coverings show on the first-person hands, matching what the player wears, and added a new set of first-person harvesting animations — [Dev diary, November 2023](https://www.thelongdark.com/?p=4531) [summary only]. Light sources (flare, lantern, torch, matches) got first-person animations in a 2016 update — [Worthplaying](https://worthplaying.com/article/2016/9/23/news/100764/) [summary only]
- Thief (2014): a journalist credits the hands with making the player feel present, through small actions such as lock picking, snuffing a candle and feeling along a picture frame — [PC Gamer](https://www.pcgamer.com/the-best-hand-animations-in-first-person-games) [read, page cut short]
- Firewatch: picking up, turning over and inspecting objects is praised as enjoyable in itself — [PC Gamer, page 2](https://www.pcgamer.com/uk/the-best-hand-animations-in-first-person-games/2) [summary only]. Its hands are oversized and cartoon-like, in contrast with Resident Evil 7's realistic ones, and both are praised by the same writer — [PC Gamer](https://www.pcgamer.com/uk/why-i-love-watching-my-hands-in-first-person-games) [read, page cut short]
- Seen from outside, the Firewatch character is badly deformed, with giant hands. The team's artist joked about it, and the article's point is that only the view from the player's eyes has to look right — [Game Informer](https://gameinformer.com/b/news/archive/2016/02/12/how-first-person-games-trick-our-brains-by-creating-monstrosities-firewatch-edition) [read]
- Overwatch: a video essay reported by Game Developer notes that hands and weapon are what players look at most, and that each character has a unique set of first-person animations. This is commentary, not Blizzard speaking — [Game Developer](https://www.gamedeveloper.com/design/how-i-overwatch-i-communicates-character-from-a-first-person-perspective) [read]

**Clicking, and hands that are hidden**
- PC Building Simulator (1): the reviewer describes installing as clicking the right parts, screws and sockets in the right order. It feels closer to Lego and loses the awkwardness and fear of the real job — [Vice](https://www.vice.com/en/article/pc-building-simulator-review) [read]
- An early preview of the same game complained that, with no sound effects, the pressure needed to seat a processor or memory is hard to judge — [PCWorld](https://www.pcworld.com/article/3267748/gaming/pc-building-simulator-early-access-preview.html) [summary only]
- Job Simulator hides the virtual hand while an object is held, and the object stands in for the hand. The studio says players keep the full feeling of having hands, and that it found this by accident. It offers player experience, not a study — [Owlchemy Labs](https://owlchemylabs.com/tomatopresence) [read]

**Realistic or stylised**
- Valve's Yasser Malaika reported that players felt less immersed when games tried to model hands realistically, and more immersed with cartoony ones. This was VR in 2015 — [Game Developer](https://www.gamedeveloper.com/design/valve-shares-advice-on-designing-great-vr-game-interactions) [read]
- Half-Life: Alyx shows hands without arms. Valve says playtesters mostly do not notice, but onlookers do at once, and that wrong arms are worse than none — [Game Informer](https://www.gameinformer.com/index.php/interview/2020/03/23/valve-talks-half-life-alyx-and-why-arms-dont-work-in-vr), [UploadVR](https://www.uploadvr.com/half-life-alyx-ama/) [both read]; contradicted by a PC Gamer writer who found the empty wrists distracting — [PC Gamer](https://www.pcgamer.com/alyx-needs-arms) [read]

### Inferences
- Valve's reason for leaving arms out is that a headset cannot know where the player's elbows are. A mouse-driven game sets its own arm pose, so that reason does not apply here. Short forearms with sleeves, as this game already has, are the safer choice on a flat screen.
- A stylised, slightly chunky hand with clean finger shapes suits this game better than realistic skin. It is also easier to pose without visible faults.
- The hand is worth customising (skin, sleeve, glove), since it is the only part of the player ever seen. This game already sets skin and sleeve.

### Gaps
- I found no reliable description of whether **PC Building Simulator 1 or 2, House Flipper 1 or 2, Car Mechanic Simulator or Viscera Cleanup Detail** draw hands around their tools, and no developer or player statement about that choice. Several searches found nothing. The report should not claim either way without someone watching footage.
- PowerWash Simulator and The Long Dark rest on search summaries, not on pages read in full.

## 2. What do developers and animators recommend for viewmodels?

### Takeaway
Treat hands and tool like actors on a stage: pose them only for the player's eye, keep them low and to one side with the work area clear, give them their own fixed field of view, and break realism on purpose whenever it makes the action readable.

### Cited Findings
**Purpose and framing**
- Ryan Duffin (then EA/Danger Close, GDC 2013), as summarised by Wolfire Games: animation that looks good from outside usually fails in first person because of perspective distortion, poor staging and low detail, so first person needs its own — [Wolfire](https://www.wolfire.com/blog/2013/04/GDC13-Summary-Animation-Bootcamp-Part-5-6) [read]
- Duffin: the view exists to give feedback: what is held, what is being done, and whether it is ready. Stage it to be readable while covering as little of the world as possible — [Wolfire](https://www.wolfire.com/blog/2013/04/GDC13-Summary-Animation-Bootcamp-Part-5-6) [read]
- Duffin found the most pleasing placement followed a golden spiral, and lining every weapon up to one spiral gave the whole set a consistent, deliberate look — [Wolfire](https://www.wolfire.com/blog/2013/04/GDC13-Summary-Animation-Bootcamp-Part-5-6) [read]
- Duffin: realism gives way so the key action stays on camera, for example reloading up in front of the face. Learn how the real thing is done first, so that rules are broken knowingly and not "by accident" — [Wolfire](https://www.wolfire.com/blog/2013/04/GDC13-Summary-Animation-Bootcamp-Part-5-6) [read]
- Bungie's animators set Destiny's aim point lower than other shooters to leave more open space — [GameRant on David Helsby's GDC 2015 talk](https://gamerant.com/destiny-smooth-fps-boxing/) [read; second-hand]
- A Blender tutor, drawing on Bungie's talk, describes the middle column of the screen as where the player's attention is, and advises playing important action there. He also suggests separate focal lengths for world and arms — [CG Cookie](https://cgcookie.com/lessons/general-tips-for-any-fps-animation) [summary only; page refused]

**Field of view for the hands**
- Unreal has a built-in separate field of view, and a scale, for first-person objects. Epic's reasons are keeping hands and tools out of walls and setting their view independently. It gives no recommended number — [Epic documentation](https://dev.epicgames.com/documentation/en-us/unreal-engine/first-person-rendering) [read]
- Bevy's official example uses a second camera for the hands, fixed at 70 degrees while the world camera changes — [Bevy example](https://bevy.org/examples-webgpu/camera/first-person-view-model/) [summary only]
- The developers of SCUM kept hands and held items at the default view because going from 60 to 90 stretched them out of proportion — [Steam discussion](https://steamcommunity.com/app/513710/discussions/0/3490879839973555273) [summary only; the page did not show the post when opened]
- Counter-Strike 2 lets players set the hand view separately, with a stated maximum of 68 — [The Global Gaming](https://theglobalgaming.com/cs/fov-commands); a guide gives 54 as the minimum — [Dot Esports](https://dotesports.com/counter-strike/news/the-best-viewmodel-settings-in-csgo) [summary only]
- One value may not suit every item: Valve's community wiki has a tutorial for giving each weapon its own hand view — [Valve Developer Community](https://developer.valvesoftware.com/wiki/Dynamic_Viewmodel_FOVs) [summary only]

**Motion**
- A camera or view that never moves feels like floating, but too much movement makes roughly one player in ten feel sick. Bungie copied boxers, whose heads lead and then over-correct — [GameRant](https://gamerant.com/destiny-smooth-fps-boxing/) [read; second-hand]
- Use camera movement as punctuation for forceful actions, such as slamming a magazine home, and only when the player is not aiming — [Wolfire](https://www.wolfire.com/blog/2013/04/GDC13-Summary-Animation-Bootcamp-Part-5-6) [read]
- For pushing a part home: start slowly and then accelerate into the socket, then settle with a small wobble that dies away. Block out a handful of key poses first, and act the job out with a prop — [80 Level, FPS animation study](https://80.lv/articles/002mrs-004adk-studying-realistic-fps-animation-in-maya-toolbag/) [read]
- To avoid making 24 special animations, Destiny's characters drop the gun out of view before throwing — [GameRant](https://gamerant.com/destiny-smooth-fps-boxing/) [read]

### Inferences
**Measured on this game's code** (`src/hands.js`, `src/handshape.js`, `src/scene.js`; own arithmetic, resting pose, 16:9 window, no cursor drift)
- The hands already have their own scene and camera with a 50 degree view. In three.js that is the *vertical* angle, or about 79 degrees across a 16:9 window. The world uses 62 vertical, about 94 across. That is in the normal range. **No change to the field of view is needed.** Shooter numbers are usually horizontal (Epic says so for Unreal), so they must not be copied straight into `PerspectiveCamera`.
- Screen positions, where 0 is the centre and 1 the edge (right, down):

| | Wrist | Knuckles | Screwdriver tip |
|---|---|---|---|
| Walking | 0.49, 0.79 | 0.37, 0.54 | 0.22, 0.28 |
| At the bench | 0.57, 1.05 (off screen) | 0.44, 0.77 | 0.28, 0.45 |

- So the placement is sound: lower right, tip pointing towards the middle, centre clear. At the bench the wrist is below the screen, so only fingers and tool can explain the grip. That is where detail should go.
- The real fault is the angle. The screwdriver lies exactly along the forearm (both on the hand's z axis), only 27 degrees off the line of sight, with the palm down and the handle underneath. The player sees the back of a hand with a shaft coming out beyond it. The grip itself is hidden.

**Starting values to try** (own suggestions, not from any source)
- Roll the right hand so the thumb and first finger side faces the camera, roughly 50 to 80 degrees from palm down. The thumb wrapped on the handle is what says "holding".
- Let the tool cross the forearm at 30 to 60 degrees where the real grip allows it, and keep it at least 35 to 45 degrees off the line of sight at rest, so its length is seen. When work starts it can turn to point at the spot.
- Let 0.5 to 1.5 hand lengths of forearm show, always leaving through the bottom or side edge, never ending in view.
- Test each pose as a flat black shape: hand and tool should be told apart, with at least the thumb, one finger and the tool's working end sticking out.
- Rest the tool tip outside the middle of the view. On use, bring the tip to the clicked spot in about 0.1 to 0.2 seconds, hold contact, then return slower. The game already solves for the tip and not the wrist (`aim`), which is right and should be kept.
- Idle: breathing of a few thousandths of the screen, plus lag when looking around. The game has these already. For the new memory and graphics card pressing game, use slow start, fast finish and small settle, with fingertips whitening or flexing slightly as the bar fills.

### Gaps
- No source gave numbers for wrist angle, forearm length or silhouettes. The numbers above are starting points to judge by eye.
- The GDC recordings themselves ([Duffin](https://gdcvault.com/play/1017633/Animation-Bootcamp-Giving-Purpose-to), [Helsby](https://gdcvault.com/play/1022297/The-Art-of-First-Person)) were not watched. Both are cited through write-ups.

## 3. How are grips authored?

### Takeaway
The usual pattern is one hand-made hand pose per tool, stored with the wrist's position relative to that tool, a socket on the hand to hang the tool from, and inverse kinematics for the arm only. For fixed grips, fingers are posed by hand and checked, not solved while playing.

### Cited Findings
- **One pose per object, stored as data.** SteamVR's Skeleton Poser keeps a hand pose plus rules for each finger on each object, says a few poses per object is usually enough, and can copy, mirror and blend poses — [Valve, Skeleton Poser](https://valvesoftware.github.io/steamvr_unity_plugin/articles/Skeleton-Poser.html) [read]
- **The pose is relative to the object.** In Meta's kit, a hand grab pose records the wrist's position and turn relative to the thing held. Each joint is then adjusted for bend, with sideways spread only at the root of each finger. One hand is authored and mirrored — [Meta, hand grab poses](https://developers.meta.com/horizon/documentation/unity/unity-isdk-creating-handgrab-poses/) [read]
- **One pose can slide along a shape.** Meta offers cylinder, sphere and box surfaces so one pose works all round a handle or along an edge — [Meta](https://developers.meta.com/horizon/documentation/unity/unity-isdk-creating-handgrab-poses/) [read]
- **Sockets.** An FPS animator hangs the weapon from link points on the hands, and switches which one owns an item by keying the constraint at the moment of the grab — [80 Level](https://80.lv/articles/002mrs-004adk-studying-realistic-fps-animation-in-maya-toolbag/) [read]. A three.js forum thread suggests an extra socket bone in the hand — [three.js forum, bones tag](https://discourse.threejs.org/tag/bones/123.md) [summary only; the exact thread was not identified]
- **Hand-over between owners.** Rigs must let an object pass smoothly between hands, body and world — Duffin in [Wolfire](https://www.wolfire.com/blog/2013/04/GDC13-Summary-Animation-Bootcamp-Part-5-6) [read]
- **Tool leads, arm follows.** In a third-person game, the gun is taken off the hand while aiming and placed by code, and inverse kinematics brings the arm to it, so only one system controls it. The hand has its own blend between a grip fitted to each gun, a relaxed hand and a running hand — [Game Developer, Anew](https://www.gamedeveloper.com/design/creating-fluid-gunplay-for-anew-the-distant-light) [read]
- **Inverse kinematics is for elbow and wrist.** It keeps the hand locked in place while the elbow moves, with a control for where the elbow points and forearm twist driven by hand turn — [80 Level](https://80.lv/articles/002mrs-004adk-studying-realistic-fps-animation-in-maya-toolbag/) [read]
- **A second pivot in the middle of the hand**, besides the one at the wrist, helps with pistols and vertical grips — [80 Level](https://80.lv/articles/002mrs-004adk-studying-realistic-fps-animation-in-maya-toolbag/) [read]
- **Fingers just touching.** A VR textbook chapter tells readers to curl fingers until they touch the grip without entering it — [Springer video segment](https://link.springer.com/video/segment/10.1007/979-8-8688-0182-2_2) [summary only]

### Inferences
**Measured on this game's code.** Each finger was treated as rounded rods, as in `handshape.js`, and compared with each tool's cylinder. Negative means the finger is inside the tool. The hand is about 1.2 units from wrist to fingertip, so 0.1 is roughly 15 mm on a real hand.

| Tool (pose) | First | Middle | Ring | Little | Thumb |
|---|---|---|---|---|---|
| Screwdriver (grip) | 0.05 gap | **-0.09** | **-0.05** | 0.07 gap | 0.02 gap |
| Air can (grip) | **-0.08** | **-0.10** | **-0.13** | **-0.14** | **-0.07** |
| Coolant bottle (grip) | **-0.08** | **-0.10** | **-0.13** | **-0.14** | **-0.07** |
| Paste syringe (pinch) | **-0.03** | **-0.05** | 0.09 gap | 0.21 gap | touching |
| Cable plug (pinch) | **-0.03** | **-0.05** | 0.11 gap | 0.27 gap | **0.12 gap** |

- **This explains why the tools look badly held.** The screwdriver runs along the fingers instead of across them. Fingers bend around the hand's x axis, so only something lying across the palm can be wrapped; a handle on the z axis has to pass through the middle and ring fingers. The can and bottle lie the right way, but the same tight fist is used for them, so every finger is buried. The thumb never touches the plug.
- A plain fix order: (1) one pose per tool and not one shared `grip`; (2) move and turn each tool to cross the palm the way the real one does; (3) open the fingers until they just touch; (4) check with the rod test above.
- The hand and the tool should be authored together in Blender: tool fixed at the origin, hand posed on to it, then export the wrist's place relative to the tool and the joint angles. At run time, either parent the tool under the palm bone with the inverse of that, or keep the tool's working end as the point that is steered. Both give the same picture.
- A small overlap (1 to 3 mm at real scale) reads as pressure from soft skin. A gap reads as floating, so if unsure, choose slight contact over a gap.

### Gaps
- Two animator posts that looked directly useful refused to open: [animation poses](https://www.moddb.com/news/animation-poses) and [managing first-person animations](https://www.moddb.com/news/the-hassle-of-managing-first-person-animations) on ModDB.
- Rounded-rod measurements leave out nails, the blend into the palm and the pose easing. They are good for finding faults, not for final fitting.

## 4. How do Half-Life: Alyx and other VR games compute hand poses, and what would suit ten fixed poses?

### Takeaway
I could not find Valve explaining the maths behind Alyx's hands. What is public is a mix: authored poses, blending, and generous "cheating" to land a grab. For about ten fixed tools, authored poses plus a one-time "close each finger until it touches" helper is enough; nothing needs solving while playing.

### Cited Findings
**Half-Life: Alyx**
- Valve artist Tristan Reidford: there is a sliding scale between full finger tracking and fully scripted animation, and the team had to find the balance. The aim was hands so natural that players stop thinking about them. Doors open when the player makes a fist nearby, and players believe they turned the handle — [UploadVR](https://uploadvr.com/importance-believable-vr-hands-presence/) [read]
- Programmer Kerry Davis said the game guesses what a reaching hand is about to do, and uses a lot of cheating to make pick-ups from tables work — [Kotaku](https://kotaku.com/half-life-alyx-almost-had-enemies-who-reacted-when-you-1846941509) [summary only; page refused]
- Alyx's level tools include `prop_handpose`, a point placed by a designer that changes the hand to a set pose when it comes near — [Valve Developer Community](https://developer.valvesoftware.com/wiki/Prop_handpose) [summary only; page refused]
- Valve said it planned a video on the technology behind the hands — [UploadVR](https://www.uploadvr.com/half-life-alyx-ama/) [read]

**The other ways, as documented**
- **Pose plus limits.** SteamVR gives each finger one of four rules: fixed; free; may open but not close past the pose; may close but not open past it. Poses blend by a weight set from code, and smoothing is recommended for on/off inputs — [Valve](https://valvesoftware.github.io/steamvr_unity_plugin/articles/Skeleton-Poser.html) [read]
- **Fingers fitted by the computer.** Meta's Touch Hand Grab fits fingers to the object's collision shape, testing small spheres at each hand joint, with a setting for the number of steps. Meta marks it experimental and warns that joints can look wrong in some cases and that hollow shapes must be split up — [Meta](https://developers.meta.com/horizon/documentation/unity/unity-isdk-touch-hand-grab-interaction/) [read]
- A developer on Unity's forum suggests casting rays from fingertips and joints, and using the distances to stop each finger along its closing movement — [Unity forum](https://forum.unity.com/threads/vr-realistic-hand-grabbing.720893/) [summary only]

### Inferences
**The simple version that suits this game** (own design)
1. For every tool, write down one open pose and one closed pose for the fingers, and the wrist's place relative to the tool.
2. In Blender, or in a small script, move each finger from open towards closed in about 20 steps. Test each finger bone, as a rod with thickness, against the tool's simple shape (cylinder or box). Stop the finger's first joint when the first bone touches, and go on closing the next two joints until they touch.
3. Look at it, correct the thumb and first finger by hand, and save the numbers. They become a table like the present `POSES`, with one row per tool.
4. While playing, only ease from one row to the next, as `handshape.js` already does.

- PC parts vary in size, so one "hold" pose will not fit all. Use two or three (thin edge pinch for memory, wide two-sided hold for cards, flat palm for large parts), chosen by the part's thickness. Or run the closing step once when the part is picked up. With 5 fingers, 20 steps and a box this costs next to nothing.
- SteamVR's "may close but not open past the pose" rule is a useful idea for squeezing: a trigger finger on the air can, or the thumb on the syringe, needs just one extra pose and a blend amount between 0 and 1.
- Physics hands, finger tracking and inverse kinematics for fingers solve problems this game does not have.

### Gaps
- No primary source was found on how Alyx fits fingers to surfaces. The 147-point developer commentary may cover it, but the [transcript page](https://combineoverwiki.net/wiki/Developer_commentary/Half-Life:_Alyx) came back empty. Any claim in the final report about Alyx tracing surfaces with rays should be left out or marked as unconfirmed.

## 5. What are the known mistakes that make first-person hands look wrong?

### Takeaway
Fingers inside the tool, poses made to look right from outside and not from the eye, stretching from a wide view, and rigid or broken arms come up most often. This game's hands currently show the first.

### Cited Findings
- **Fingers passing through the item.** An answer on Unreal's forum says a finger going through a magazine is very noticeable, and advises keeping hands and weapon as separate meshes — [Unreal forum](https://forums.unrealengine.com/t/question-about-best-practices-for-reload-animations-on-weapons/2833388.md) [summary only]
- **Using third-person poses in first person**, and unreal mechanics that nobody chose on purpose — Duffin in [Wolfire](https://www.wolfire.com/blog/2013/04/GDC13-Summary-Animation-Bootcamp-Part-5-6) [read]
- **Casting the first-person hands' shadow into the world.** Such poses look wrong from any other angle — [Wolfire](https://www.wolfire.com/blog/2013/04/GDC13-Summary-Animation-Bootcamp-Part-5-6) [read]
- **Stretched hands from a wide view** — SCUM's developers, [Steam discussion](https://steamcommunity.com/app/513710/discussions/0/3490879839973555273) [summary only]
- **Neighbouring fingers dragging each other's skin.** Keep skin weights separate per finger, and check them with the hand closed, not flat — [80 Level](https://80.lv/articles/002mrs-004adk-studying-realistic-fps-animation-in-maya-toolbag/) [read]
- **Arms bending where arms do not bend** — [Roblox developer forum](https://devforum.roblox.com/t/how-would-i-make-this-look-better/2271612) [summary only, a forum reply]
- **Shoulders and forearms left stiff**, when the motion really starts there — [Game Developer, common mistakes](https://www.gamedeveloper.com/programming/common-mistakes-in-game-animation) [summary only, not about first person]
- **Visible empty wrists** — [PC Gamer](https://www.pcgamer.com/alyx-needs-arms) [read, opinion]; Valve's playtesters mostly did not mind — [UploadVR](https://www.uploadvr.com/half-life-alyx-ama/) [read]

### Inferences
A check list for each grip (own reasoning, from the points above and the measurements in sections 2 and 3):
- Does any finger enter the tool, or float off it? The can and bottle fail now, and so do the driver's two middle fingers.
- Does the thumb oppose the fingers, on the other side of the tool? The plug fails now.
- Does the handle cross the palm, or does it look like a spear continuing the forearm? The driver fails now.
- Do all four fingers have the same bend? Real grips stagger from first to little finger.
- Is the wrist close to straight? A wrist bent past roughly 30 to 40 degrees at rest looks strained.
- Is the tool the right size against the hand? The present can is about 0.25 units across, or roughly 39 mm on the scale above, which looks thin for an air can. The true size should come from the notes on real tools.
- Does the tool touch the work, while the hand stays still relative to the handle? A screwdriver should turn with the hand and wrist, or roll in the fingers, and not spin by itself inside a still fist, as the driver does now while a screw turns.

### Gaps
- No systematic source lists first-person hand mistakes. This section is put together from scattered advice.

## 6. What does three.js offer for this?

### Takeaway
Everything needed is built in and already half in use here: a `SkinnedMesh` with 16 bones, tools added as children, and joint angles eased between poses. No extra library, animation clips or solver are needed for ten fixed grips.

### Cited Findings
- **SkinnedMesh** needs a skeleton plus skin index and weight attributes, with up to four bones per corner — [three.js docs, SkinnedMesh](https://threejs.org/docs/pages/SkinnedMesh.html) [read]
- Its bounding sphere is worked out once and not refreshed as bones move, so culling and picking can use an old shape unless it is recomputed — [SkinnedMesh docs](https://threejs.org/docs/pages/SkinnedMesh.html) [read]
- **Hanging a tool on a bone:** use `bone.add(tool)`. The tool takes on all of the bone's position, turn and scale, so it needs its own correction — [three.js forum, Mugen87](https://discourse.threejs.org/t/adding-weapon-to-character-hand/30702) [read]
- **`add` or `attach`:** `add` keeps the local numbers, so the thing jumps to the new parent. `attach` keeps it where it is in the world, but does not support parents scaled unevenly — [three.js docs, Object3D](https://threejs.org/docs/pages/Object3D.html) [read]
- **CCDIKSolver**, an official add-on, bends chains of bones towards a target bone, with limits per joint, a number of steps, and a blend amount. It works by bone index on a `SkinnedMesh` — [three.js docs, CCDIKSolver](https://threejs.org/docs/pages/CCDIKSolver.html) [read]
- **Skinning is the plain linear kind** (weighted sum of up to four bone matrices) — [three.js source, skinning_vertex](https://github.com/mrdoob/three.js/blob/dev/src/renderers/shaders/ShaderChunk/skinning_vertex.glsl.js) [read in the copy installed with this project, version 0.188]

### Inferences
- **Keep the present structure.** `createHand` already has the bones, eases joints and mirrors the left hand. The remake needs a better shape, a pose per tool, and correct tool placement. A mesh made in Blender can go in as plain arrays, the way the customers' bodies already do (`src/bodies.js`), with no model loader at run time.
- **Hang tools from a socket under the palm bone**, with uniform scale. At present the tool is a child of the arm group beside the hand, which works only because the palm bone never moves on its own. If the wrist is to bend or roll separately from the forearm, the tool must move to the palm bone, and `aim` must then read the tip through the bone's matrix and not only the arm's rotation.
- **Add one wrist joint.** The palm is now bone 0 and the forearm is part of it, so the hand cannot bend against the arm. A forearm bone plus a wrist bone allows the wrist angles that real grips need. A second forearm bone taking half the twist would help hide pinching.
- **Linear skinning loses volume** at sharp bends and strong twists. This is a well-known effect of the method, not something the cited page says. Practical answers are extra edge loops at knuckles and wrist, weights checked with the hand closed, and spreading twist over two bones.
- **Morph targets are optional.** They could plump the palm or whiten a pressed fingertip. They blend in straight lines, so use bones for bending fingers and never morphs from open to closed.
- **CCDIKSolver is not worth adding.** The poses are fixed, and the arm already follows the tool tip by plain arithmetic.
- **Mirroring** with `scale.x = -1`, as now, is handled by the renderer, which flips triangle facing when a mesh is mirrored (seen in the installed source, `WebGLRenderer.js`). Text on anything held in the left hand would be reversed, so held items should not be children of the mirrored group.
- `frustumCulled = false` on the hand is already set and is right, given the stale bounding sphere.
- A separate hand scene has one cost: world lights and shadows do not reach it, and the hand cannot pass behind a PC part. Matching its light colour to the room, and a soft shadow or smudge under the fingertips where they touch, would tie it in.

### Gaps
- Speed on slow machines was not measured. Two 16-bone hands are small next to this game's rooms, but a new Blender hand's triangle count should be compared with the present one, especially in the compatibility mode.
