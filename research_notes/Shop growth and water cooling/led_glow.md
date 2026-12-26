# Cheap, good-looking LED glow and bloom in three.js 0.188 / WebGL2

How to read this file: "installed source" means the copy of three.js 0.188.0 in `node_modules/three`, read directly. The GitHub links point to the matching r188 files. "Game source" means the game's own files, read on 2026-12-26. Sums marked **(worked out)** are arithmetic done by hand from that source. They are not measurements. Nothing was run or profiled for this note.

**The five things that matter most**
1. The game already has bloom in high quality mode (strength 0.4, radius 0.5, threshold 1.05). With the current lamp brightness, **red, blue and violet lamps never reach the threshold, so they get no halo at all**. The threshold measures luminance, and blue counts for only 7% of it.
2. The same lamps are pushed to 4x brightness, and ACES tone mapping then bleaches them: red shows as peach, blue as near-white. So the core looks washed out and the coloured halo is missing. Brighter lamps make this worse.
3. The fix is small: judge brightness by the strongest of R, G and B in the bloom's first step, then lower the lamp multiplier.
4. Of the blur work in UnrealBloomPass, 63% is in the first, largest level. Dropping the three smallest levels saves about 8% of the whole pass. Running the whole pass at half size saves about two thirds.
5. No published bloom timing for Intel UHD 630 was found. The game already has a GPU timer, so measure it there.

## Question 1: How UnrealBloomPass works, what it costs, which settings matter, and what is cheaper

### Takeaway
UnrealBloomPass costs roughly 8 texture reads per screen pixel, nearly all in its largest level, so size is the setting that matters for speed. Strength, radius and threshold change only the look. Switching to dual filtering would gain little over simply running the existing pass at half size.

### Cited Findings

**How it works (installed source, 0.188)**
- It keeps the bright parts at half resolution, then blurs 5 levels, each half the size of the last, horizontally and vertically. It then adds the 5 levels together at half resolution and blends the result over the picture. All its targets are HalfFloat without depth. — [UnrealBloomPass.js r188](https://github.com/mrdoob/three.js/blob/r188/examples/jsm/postprocessing/UnrealBloomPass.js)
- Kernel sizes are 6, 10, 14, 18 and 22, with neighbouring reads merged. That gives 7, 11, 15, 19 and 23 texture reads per direction. — [UnrealBloomPass.js r188](https://github.com/mrdoob/three.js/blob/r188/examples/jsm/postprocessing/UnrealBloomPass.js)
- `radius` only changes the mix of the 5 levels. Each weight is `mix(factor, 1.2 - factor, radius)` with factors 1, 0.8, 0.6, 0.4, 0.2. At radius 0.5 all five weigh 0.6. The sum is then multiplied by `3 * strength`. — [UnrealBloomPass.js r188](https://github.com/mrdoob/three.js/blob/r188/examples/jsm/postprocessing/UnrealBloomPass.js)
- `bloomTintColors` allows a separate tint for each level at no extra cost. — [UnrealBloomPass.js r188](https://github.com/mrdoob/three.js/blob/r188/examples/jsm/postprocessing/UnrealBloomPass.js)
- `EffectComposer.setSize` and `setPixelRatio` call `setSize` on every pass at full size, so a smaller bloom size has to be set again after each of those calls. — [EffectComposer.js r188](https://github.com/mrdoob/three.js/blob/r188/examples/jsm/postprocessing/EffectComposer.js)
- **Version note:** the kernels were 3, 5, 7, 9, 11 until late 2025. A fix for blocky blur doubled them. The change was ported to UnrealBloomPass on 16 Oct 2025, before r181. The author's informal phone tests of the original change fell from about 55-60 to 47 fps on one device and from 55 to 50 on another. A maintainer expected no real effect on desktop. — [three.js PR 31528](https://github.com/mrdoob/three.js/pull/31528)

**Measured numbers (none are from a UHD 630)**

| Method | Hardware | Size | Time | Source |
|---|---|---|---|---|
| Gaussian, 97x97 blur | Mali-T760 MP8 (2015 phone chip) | 1080p / 720p | 41.9 / 19.2 ms | [ARM SIGGRAPH 2015 slides](https://community.arm.com:443/cfs-file/__key/communityserver-blogs-components-weblogfiles/00-00-00-20-66/siggraph2015_2D00_mmg_2D00_marius_2D00_slides.pdf) |
| Kawase | same | same | 4.5 / 2.8 ms | same |
| Dual filtering | same | same | 2.8 / 1.7 ms | same |
| Gaussian 127x127 at full size | AMD R9 290X | 2560x1600 | about 3 ms | [Intel blur article, 2014](https://intel.com/content/www/us/en/developer/articles/technical/an-investigation-of-fast-real-time-gpu-based-image-blur-algorithms.html) |
| Same look at half size (63x63) | same | same | 0.5 ms | same |
| Bloom: hardware mipmaps | Dimensity 8300 phone | 2712x1220 screen, blur at half | 2.97 ms | [ETASR vol. 16 no. 4, 2026](https://etasr.com/index.php/ETASR/article/download/19101/6940) |
| Bloom: dual Kawase | same | same | 4.25 ms | same |
| Bloom: Gaussian | same | same | 7.17 ms | same |

- Caution on the ARM figure: its Gaussian ran at full size. ARM later wrote that, against a Gaussian that had already been shrunk, dual filtering performs similarly but looks better. — [ARM: post processing on mobile](https://developer.arm.com/community/arm-community-blogs/b/mobile-graphics-and-gaming-blog/posts/post-processing-effects-on-mobile-optimization-and-alternatives) (read in search extract only)
- Caution on the ETASR figures: one phone, timed from the CPU with `glFinish`, and the author says they may not carry over to other chips. — [ETASR 2026](https://etasr.com/index.php/ETASR/article/download/19101/6940)
- Intel reports that half-size blur costs about 1/6 of full size, and that Kawase takes 1.5 to 3 times less time than an optimised Gaussian on the hardware it tested, including Intel laptop chips. The Intel chip timings are in pictures and could not be read. — [Intel blur article, 2014](https://intel.com/content/www/us/en/developer/articles/technical/an-investigation-of-fast-real-time-gpu-based-image-blur-algorithms.html)
- Anecdotes only: one user reports about 40 fps with bloom taking "90% of gpu" (2022, graphics chip not named). — [three.js forum 35476](https://discourse.threejs.org/t/unreal-bloom-optimize/35476). Another on an Intel MacBook in Safari got barely 20 fps at full window size and 60 with the canvas at about 400 px wide. — [three.js forum 42606](https://discourse.threejs.org/t/unrealbloompass-poor-performance-on-macos-safari-with-intel/42606) (read in search extract only)

**Cheaper choices**
- **Dual filtering:** the way down takes 5 reads (centre 1/2, four corners 1/8 each). The way up takes 8 reads (four at 1/6, four at 1/12). — [ARM slides](https://community.arm.com:443/cfs-file/__key/communityserver-blogs-components-weblogfiles/00-00-00-20-66/siggraph2015_2D00_mmg_2D00_marius_2D00_slides.pdf)
- **13-read down, 9-read up** (the Call of Duty method): steadier with small bright dots, but no timings are given. — [LearnOpenGL physically based bloom](https://learnopengl.com/Guest-Articles/2022/Phys.-Based-Bloom)
- **Relying on `glGenerateMipmap`:** ARM's comparison shows visibly blocky, uneven halos from this "naive" method. — [ARM slides](https://community.arm.com:443/cfs-file/__key/communityserver-blogs-components-weblogfiles/00-00-00-20-66/siggraph2015_2D00_mmg_2D00_marius_2D00_slides.pdf). The ETASR study found it fastest and rated its quality in the middle. — [ETASR 2026](https://etasr.com/index.php/ETASR/article/download/19101/6940)
- **Fake glow shell:** a slightly bigger copy of the mesh with a shader that is strong where the surface faces the camera and fades at the edge, added to the picture. The widely copied version turns off the depth test and draws both sides by default, so it shows through objects unless changed. Its `falloff` setting also does not match the name used in the shader, so it does nothing. — [FakeGlowMaterial gist](https://gist.github.com/ektogamat/4bc0035ed0702c6de3bab558658f9c84)
- **Emissive surfaces do not light anything near them** in real-time renderers. Point lights or baked light have to do that. — [Don McCurdy, Emission and Bloom](https://www.donmccurdy.com/2024/04/27/emission-and-bloom/)
- Every point light is looped over inside the shader of every lit material. — [lights_fragment_begin r188](https://github.com/mrdoob/three.js/blob/r188/src/renderers/shaders/ShaderChunk/lights_fragment_begin.glsl.js)

### Inferences

**Where the work goes (worked out), in texture reads per screen pixel**

| Step | Now | Whole pass at half size |
|---|---|---|
| Pick out bright parts | 0.25 | 0.06 |
| Blur level 1 | 3.50 | 0.88 |
| Blur level 2 | 1.38 | 0.34 |
| Blur levels 3, 4, 5 | 0.66 together | 0.17 |
| Add levels together | 1.25 | 0.31 |
| Blend over the picture | 1.00 | 1.00 |
| **Total** | **about 8.0** | **about 2.8** |

- Fewer levels is a poor saving: levels 3 to 5 are about 12% of the blur, and they give the wide soft halo.
- A dual-filter chain of 4 steps down and back to half size comes to about 1.7 + 2.6 + 1 = 5.3 reads. That is worse than the existing pass at half size, so new blur code is not worth writing for speed alone.
- Reads are not time. The bloom also makes about 13 target switches, which is a fixed cost that size does not reduce.
- **4x MSAA is a hidden cost.** The game gives the composer a 4-sample HalfFloat target and EffectComposer copies it, so both buffers are multisampled. three.js resolves the target after each render into it. The scene, corner, hands and bloom steps therefore each pay for a resolve. Adding the bloom inside the final output shader, instead of blending it into the 4-sample buffer, would remove one full-size blend and one resolve.
- Suggested set-up by mode:

| Mode | Glow |
|---|---|
| High | UnrealBloomPass at half size with a new first step (see questions 2, 4 and 5) |
| Normal | No bloom. One soft additive halo per lamp group, depth-tested, plus the case's point light |
| Compatibility | Lamp colour only, or baked colour on nearby parts |

- Halo sprites: use one card per fan ring, strip or memory stick, not one per LED. A ring needs a ring-shaped picture. All cards can share one material and one small picture, and one instanced mesh keeps it to one draw call.
- Keep one real point light, on the bench PC only, as now. The game's PCs in the window and on the second bench can use a halo card plus a flat tinted glow picture on the case floor and back wall.

### Gaps
- No measured bloom time for UHD 630, any Gen9 Intel chip or a named small discrete card. Intel's Gen9 guide refused the request.
- No measured comparison of sprite halos or glow shells against bloom.
- The Call of Duty slides are a 408 MB file and were not opened, so their timings are not covered.
- **Best next step:** the game already reads `EXT_disjoint_timer_query_webgl2`. Comparing `bloom.enabled` on and off at 1366x768 on the target laptop answers the cost question directly.

## Question 2: Tone mapping, HDR targets, `toneMapped: false`, and why LEDs go white or flat

### Takeaway
With a composer, `toneMapped: false` does nothing, because OutputPass tone maps the whole picture at the end. LEDs go white because the brightness multiplier and exposure push them far up the ACES curve. They look flat when their halo is missing or the same colour as the core.

### Cited Findings
- three.js only applies a material's tone mapping when drawing straight to the screen. Drawing into a render target always uses none, whatever `toneMapped` says. — [WebGLRenderer.js r188](https://github.com/mrdoob/three.js/blob/r188/src/renderers/WebGLRenderer.js), [WebGLPrograms.js r188](https://github.com/mrdoob/three.js/blob/r188/src/renderers/webgl/WebGLPrograms.js)
- OutputPass then tone maps and converts every pixel, with no exceptions. — [OutputShader.js r188](https://github.com/mrdoob/three.js/blob/r188/examples/jsm/shaders/OutputShader.js)
- Much forum advice says glowing materials need `toneMapped: false`. A typical example is from September 2022 and has no OutputPass; it uses a gamma shader placed before bloom. It is out of date for this set-up. — [three.js forum 43053](https://discourse.threejs.org/t/glowing-item-looking-through-wall-selective-bloom/43053/4)
- Bloom should come before tone mapping, then colour conversion. — [Don McCurdy](https://www.donmccurdy.com/2024/04/27/emission-and-bloom/)
- The bloom's first step uses luminance: 0.2126 R + 0.7152 G + 0.0722 B. So `#FF00FF` at a brightness of 100 does not pass a threshold of 99. — [Don McCurdy](https://www.donmccurdy.com/2024/04/27/emission-and-bloom/), confirmed in [LuminosityHighPassShader.js r188](https://github.com/mrdoob/three.js/blob/r188/examples/jsm/shaders/LuminosityHighPassShader.js)
- Very bright emissive colours lose colour towards white under tone mapping. Without tone mapping they clip, and shift hue on the way. — [Don McCurdy](https://www.donmccurdy.com/2024/04/27/emission-and-bloom/)
- ACES pushes bright colours to white and loses saturation, and some strong yellows, greens and blues cannot be reached at all. — [model-viewer tone mapping article](https://modelviewer.dev/examples/tone-mapping)
- Khronos Neutral has no hue shift and only starts to compress above about 0.8. — [Khronos PBR Neutral](https://github.com/KhronosGroup/ToneMapping/blob/main/PBR_Neutral/README.md). In three.js it is `NeutralToneMapping`, and it still fades to white when very bright. — [tonemapping_pars_fragment r188](https://github.com/mrdoob/three.js/blob/r188/src/renderers/shaders/ShaderChunk/tonemapping_pars_fragment.glsl.js)
- three.js multiplies by `exposure / 0.6` before ACES. — [tonemapping_pars_fragment r188](https://github.com/mrdoob/three.js/blob/r188/src/renderers/shaders/ShaderChunk/tonemapping_pars_fragment.glsl.js)

### Inferences

**What the game does today (worked out from `src/pcview.js`, `src/style.js` and `src/scene.js`).** Lamps are multiplied by 1.2 / luminance, held between 1.5 and 4. The comment there says this makes blue and red glow as much as white, but the limit of 4 stops that.

| Lamp colour | Luminance at x1 | Multiplier | Luminance drawn | Passes 1.05? |
|---|---|---|---|---|
| Red `#ff1a1a` | 0.22 | 4.0 (limit) | 0.88 | **No** |
| Blue `#1f55ff` | 0.14 | 4.0 (limit) | 0.56 | **No** |
| Violet `#6a2bff` | 0.12 | 4.0 (limit) | 0.48 | **No** |
| Magenta `#ff2bd6` | 0.28 | 4.0 (limit) | 1.11 | Barely |
| Orange `#ff6a00` | 0.32 | 3.8 | 1.20 | Yes |
| Pink `#ff6fb5` | 0.36 | 3.3 | 1.20 | Yes |
| Cyan `#00e5ff` | 0.63 | 1.9 | 1.20 | Yes |
| Green `#19ff5a` | 0.72 | 1.7 | 1.20 | Yes |

Further results of the same sums:
- **Breathing:** colours at 1.20 fall under the threshold once the level drops below about 0.88. The halo exists only near the top of each breath and switches almost at once, because the threshold is only 0.01 wide.
- **Colour cycle:** the halo should vanish as the hue passes through red and blue.
- **Rainbow:** the multiplier is only 1.5, so just the yellow, green and cyan parts pass.

**What ACES at exposure 1.95 does to the core (worked out, sRGB 0-255)**

| Lamp | Core at x1 | Core at x4 (now) |
|---|---|---|
| Red `#ff1a1a` | 255, 102, 62 (orange-red) | 255, 207, 160 (peach) |
| Blue `#1f55ff` | 104, 132, 244 (clear blue) | 207, 218, 255 (near white) |

**Suggested fix, smallest first**
1. In the bloom's first step, use `max(r, g, b)` instead of luminance. `bloom.materialHighPassFilter` is a normal property and can be given a new fragment shader. All lamp colours then behave alike.
2. Lower the lamp multiplier. With that rule about 1.3 to 1.8 for every colour is enough to pass the threshold and keep the hue. Raise `bloom.strength` if the halo is too weak.
3. Widen the threshold from 0.01 to about 0.3 to 0.5 (`bloom.highPassUniforms.smoothWidth.value`), so breathing fades smoothly.
4. For a white-hot core with a coloured halo, whiten the core on purpose with a thin inner mesh or a gradient picture. Leave the halo fully coloured. This is easier to control than letting ACES do it.
5. Changing the whole game to Neutral tone mapping would keep lamp colours truer, but every other colour in the room would change too. It is a bigger job than steps 1 to 4.

- Normal mode draws straight to the screen, so there `toneMapped` does work. The same lamp material with `toneMapped: false` would look different in the two modes, so avoid relying on it for lamps.

### Gaps
- Screenshots were not taken, so the tables above are predictions from the code. One look at a red or blue build in high quality mode will confirm them.
- No source was found that tests strong LED colours across ACES, AgX and Neutral side by side.

## Question 3: How real LEDs in a PC look, and how artists imitate them

### Takeaway
A lit LED reads as four layers: a nearly white core, a coloured halo, coloured light on nearby parts, and a dim reflection in the glass. Diffusers trade visible dots for an even line. Good sources on PC lighting in particular were thin, so much of this section is inference.

### Cited Findings
- Moving the diffuser further from the LEDs mixes the colours better and hides the separate points. Hackaday calls the distance critical. Thicker, less clear material blurs better but dims the light. — [Hackaday on diffusers](https://hackaday.com/2017/04/25/ask-hackaday-what-about-the-diffusers/comment-page-2)
- In a mostly dark scene, light sources look brighter than they are and gain a visible halo in photos. — [Overclockers UK forum](https://forums.overclockers.co.uk/threads/what-type-of-lighting-is-this.18184361/page-2) (forum post, search extract only)
- The halo is a camera or eye effect: a bright fringe around very bright areas. — [Don McCurdy](https://www.donmccurdy.com/2024/04/27/emission-and-bloom/)
- Artists commonly use a thin, brighter, white inner shape and a larger, dimmer coloured shell. — [Unity forum on neon materials](https://discussions.unity.com/t/neon-emissive-hdr-materials-look-bad/742420) (search extract only)
- An effects tool's manual advises a core slightly off white, leaning towards the glow colour, with separate settings for core width and feathering. — [HitFilm manual](https://www.manula.com/manuals/fxhome/hitfilm-pro/7/en/topic/lightsword) (search extract only)

### Inferences

**The game today:** every lamp is one flat colour on a plain mesh, with no core, and one point light for the bench PC takes the colour of the first lamp only.

| Part | What to draw |
|---|---|
| Strip with bare LEDs | Small dots with an off-white middle, dark gaps, and a dim coloured band on the board underneath |
| Diffused strip, memory light bar | One even bar, about 15-25% dimmer at the ends, faint bumps at most. A whiter line down the middle and fuller colour at the edges |
| Fan ring | Even ring, slightly brighter at each LED. The blades catch some colour near the rim |
| Small screen | Keep it below the bloom threshold, so the picture stays readable |
| Indicator light | One tiny dot with one halo card. Too small for bloom to handle steadily |

- One 64 px gradient picture across the width of each bar, white-tinted in the middle and full colour at the edges, gives the hot core with no extra geometry. It multiplies with the lamp colour, so the core needs a second, small additive mesh or a two-colour shader line.
- Light on nearby parts does more for realism than a bigger halo. The cheapest version is a soft additive picture on the case floor, back wall and board, tinted each frame with the lamp colour.
- For the glass, one very dim (3-6%) mirrored halo card just behind the panel is enough. A true mirror pass would mean drawing the PC twice.

### Gaps
- No good source was found with photographs or measurements of PC lighting behind tempered glass. The percentages above are starting points chosen by judgement.

## Question 4: Selective bloom without white walls and windows glowing

### Takeaway
Do not use the official selective bloom example. Keep everything that is not a lamp under 1.0 in the HDR picture and set the threshold just above. The game already works this way, so only the colour weighting needs to change.

### Cited Findings
- The official example draws the scene twice each frame with two composers. It swaps every other object to black for the first draw and puts the materials back after. — [webgl_postprocessing_unreal_bloom_selective](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/webgl_postprocessing_unreal_bloom_selective.html)
- A widely repeated reply calls that approach wrong. It advises a threshold of 1 and per-object brightness above 1, with no layers or second render. — [three.js forum 43053](https://discourse.threejs.org/t/glowing-item-looking-through-wall-selective-bloom/43053/4)
- If bloom cannot be kept to the intended surfaces, those surfaces are probably not bright enough compared with the rest. — [Don McCurdy](https://www.donmccurdy.com/2024/04/27/emission-and-bloom/)
- The other school uses no threshold and mixes in about 3-15% (typically 4%) of a blurred copy of the whole picture. — [LearnOpenGL](https://learnopengl.com/Guest-Articles/2022/Phys.-Based-Bloom). Its author notes that this softens the whole image slightly. — [Jimenez, Call of Duty talk page](https://www.iryoku.com/next-generation-post-processing-in-call-of-duty-advanced-warfare/)

### Inferences
- The no-threshold method is wrong for this game. White walls and windows are large, so they would spread a haze over the room.
- Game source already keeps lit surfaces under 1 and dims the sky to 0.42 in high quality. With the `max(r, g, b)` rule, warm lit walls sit closer to the threshold than under luminance, because red alone can be near 1. Check walls near the lamp and sun patches after the change, and raise the threshold to about 1.15 if they glow.
- Shiny highlights on metal and glass can still pass the threshold. If that is unwanted, cap non-lamp colour, or mark lamps in the alpha channel and multiply by it in the first step. Alpha needs care, because transparent glass also changes it.

### Gaps
- No timing was found for selective bloom by second render. In principle it costs close to a second scene pass, so it would hurt most on the target laptop.

## Question 5: Common problems

### Takeaway
The likely ones here are flicker from tiny lamps, halos lost or added behind glass, and banding on dark cases. Each has a small, cheap fix.

### Cited Findings
- **Flicker from hard thresholds, on Intel UHD:** a September 2026 report measured about 188 flashes a minute with UnrealBloomPass at threshold 0.82 on three.js r160, because lit surfaces sat right at the threshold. Making their brightness constant and below it gave 0 flashes. — [three.js forum 94341](https://discourse.threejs.org/t/single-frame-lightning-flashes-on-a-lit-globe-bloom-threshold-x-sliver-triangle-jitter/94341)
- **Black screen risk:** the same report says a 4-sample HalfFloat target gave a silent black canvas on that Intel chip in WebGL2 through Direct3D 11, and 0 samples fixed it. It is one report on an older version, but the game uses exactly that kind of target. — [three.js forum 94341](https://discourse.threejs.org/t/single-frame-lightning-flashes-on-a-lit-globe-bloom-threshold-x-sliver-triangle-jitter/94341)
- **Tiny bright dots:** weight each sample by 1 / (1 + luma) in the first step down (Karis average). It costs a little time and brightness. — [LearnOpenGL](https://learnopengl.com/Guest-Articles/2022/Phys.-Based-Bloom), [Jimenez](https://www.iryoku.com/next-generation-post-processing-in-call-of-duty-advanced-warfare/)
- **Skipped sizes:** bilinear reads below about 50% scale skip pixels. Lights then "turn on and off" in bloom, so shrink in steps of one half. — [frost.kiwi on dual Kawase](https://blog.frost.kiwi/dual-kawase/)
- **Bloom through walls:** a layer-based set-up loses the depth of the objects in front. — [three.js forum 43053](https://discourse.threejs.org/t/glowing-item-looking-through-wall-selective-bloom/43053/4)
- **Black boxes from bad pixels:** three.js 0.188 already clamps the input to the HalfFloat range to stop this. — [LuminosityHighPassShader.js r188](https://github.com/mrdoob/three.js/blob/r188/examples/jsm/shaders/LuminosityHighPassShader.js)

### Inferences

| Problem | Cause here | Fix |
|---|---|---|
| Halo flickers at half size | The first step would shrink 4x with one read and skip 3 of every 4 pixels | In the new first step take 4 reads, one pixel out on each diagonal, with Karis weights. About 0.25 reads per screen pixel |
| Halo vanishes when the glass goes on | Glass has opacity 0.1, so a lamp at 1.20 drops to about 1.08 before the glass adds its own light. Magenta falls under 1.05 | Use the `max` rule and a wider threshold |
| Bloom spills over objects in front | A halo is blurred in screen space, so it covers nearer edges. This is how a real lens behaves | Keep the wide levels modest. Lamps fully hidden cast no halo, because the threshold reads the finished picture |
| Halo cards cut hard edges into parts | Cards are tested against depth | Move the card slightly towards the camera. Do not turn off the depth test |
| Halo cards sort badly with glass | Both are transparent | `depthWrite: false` on both, and a fixed `renderOrder` with halos first |
| Banding in dark cases | 8-bit output. Neither the bloom nor OutputPass adds noise in 0.188 | Add noise of about 1/255 in the final step. `material.dithering` does not help before a HalfFloat target |
| Slow when close up | Large additive cards overlap and fill the screen | One card per lamp group, fade it out as it fills the view, and rely on bloom there |
| Double glow | Halo cards and bloom together | Hide the cards in high quality, or keep them below the threshold |

- `RGBFormat` with `UnsignedInt101111Type` is available in 0.188 and would halve the size of the bloom targets. Blue gets the fewest bits, so it may band on blue lamps. Try it only if the timer shows that memory traffic is the limit.
- If the pace control makes the picture smaller, bloom shrinks with it, and halos measured in pixels grow relative to the scene. The levels scale with the picture, so the change is small, but tiny dots flicker more.

### Gaps
- The black-canvas report could not be checked against r188 or against a UHD 630 specifically.
- No source gives the cost of transparent overdraw on UHD 630.

## Recommended order of work (inference)
1. New first step for bloom: `max(r, g, b)`, wide soft threshold, 4 reads with Karis weights.
2. Lamp multiplier down to about 1.3-1.8 for all colours, then tune `bloom.strength` by eye.
3. Bloom at half size, set again after every composer resize. Compare with the built-in GPU timer.
4. Whiter core on bars and rings, and a tinted glow picture on the case floor and back wall.
5. One halo card per lamp group in normal mode only.
6. Noise of 1/255 in the final step if banding shows.
