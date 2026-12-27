# Processors, memory, drives, screens and the small things.
# ---- Processors ----
LID = D(0xdfe4e6); GREEN = P(0x2f6a49)
for sock, (w, h) in {'E1': (0.444, 0.444), 'K1': (0.444, 0.444), 'V2': (0.417, 0.5), 'F3': (0.675, 0.85), 'A1': (0.675, 0.85)}.items():
    C = thing(f'cpu {sock}'); band = {'V2': 0x2f5f9e, 'E1': 0xb8532f, 'K1': 0x2f8f6a, 'F3': 0x5b4bd6, 'A1': 0x4c9a3c}[sock]
    key = [(-w / 2 + 0.03, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2), (-w / 2, -h / 2 + 0.03)]; plate(C, key, [], 0.012, GREEN, z=0.002, edge=0.002)
    if sock == 'E1': lids = [rr(0.372, 0.372, 0.03)]
    if sock == 'V2': lids = [rr(0.3, 0.42, 0.02)]; [box(C, 0.05, 0.26, 0.026, s * 0.172, 0, 0.02, LID, 0.008) for s in (-1, 1)]
    if sock == 'K1':  # bites out of the edge of its lid
        r = 0.186; a, b, d = 0.052, 0.12, 0.05; side = [(-r, r), (-b, r), (-b, r - d), (-a, r - d), (-a, r), (a, r), (a, r - d), (b, r - d), (b, r)]; lids = [[p for k in range(4) for p in [(x * math.cos(-k * HALF) - y * math.sin(-k * HALF), x * math.sin(-k * HALF) + y * math.cos(-k * HALF)) for x, y in side]][::-1]]
        for k in range(4): T = Matrix.Rotation(k * HALF, 4, 'Z'); [put(box(C, 0.034, 0.018, 0.016, 0, 0, 0, P(0xb59b6c), 0.003), *(T @ Vector((s * 0.086, 0.165, 0.014))), rot=(0, 0, k * HALF)) for s in (-1, 1)]
    if sock in ('F3', 'A1'): lids = [rr(0.567, 0.714, 0.03)]; [box(C, 0.16, 0.085, 0.05, s * 0.23, 0, 0.034, LID, 0.008) for s in (-1, 1)]
    plate(C, lids[0], [], 0.03, LID, z=0.02, edge=0.004)
    inner = [(x * 0.9, y * 0.92) for x, y in lids[0]]; plate(C, inner, [], 0.034, LID, z=0.048, edge=0.01, seg=1)
    k = 1.35 if sock in ('F3', 'A1') else 1; n = 1.7 if sock in ('F3', 'A1') else 1; top = 0.0655
    quad(C, 0.2 * k, 0.05 * n, 0, 0.09 * n, top, R(band)); [quad(C, (0.24 - i * 0.05) * k, 0.014 * n, -0.02 * k, (0.02 - i * 0.045) * n, top, R(0x7a858c)) for i in range(3)]; [quad(C, 0.014 * k, 0.014 * n, 0.07 * k + i * 0.02 * k, -0.115 * n, top, R(0x7a858c)) for i in range(3)]
    o = turned(C, [(0.02, 0), (0.02, 0.003), (0.001, 0.003)], 0.03 - w / 2 + 0.012, 0.03 - h / 2 + 0.012, 0.008, GOLD, sides=3)
    for y in (-h / 2 + 0.016, h / 2 - 0.016): times(box(C, 0.014, 0.008, 0.008, -w / 2 + 0.09, y, 0.011, P(0xb59b6c), 0.002), int((w - 0.16) / 0.03), 0.03)
    m = int(w / 0.04) - 1; [times(quad(C, 0.026, 0.026, -w / 2 + 0.03 + 0.04 * (k0 % m), -h / 2 + 0.03 + 0.04 * k0, -0.0045, GOLD, '-z'), m - 0, 0.04) for k0 in range(int(h / 0.04) - 0) if abs(k0 % m) == 0]
for sock, (a, b) in {'V2': (0.27, 0.39), 'K1': (0.35, 0.35)}.items():  # in its socket, a frame closes over the edge of the lid
    C = thing(f'cpu frame {sock}'); plate(C, rr(0.6, 0.72, 0.03), [rr(a, b, 0.015)], 0.014, SH(0xb6bfc5), z=0.071, edge=0.004); box(C, 0.12, 0.05, 0.012, 0.0, -0.33, 0.079, SH(0xb6bfc5), 0.004); [cyl(C, 0.02, 0.012, s * 0.26, 0.32, 0.08, SH(0x8b979f), sides=10, edge=0.003) for s in (-1, 1)]

# ---- Memory: it stands on its long edge, along y ----
def stick(C, ddr4, high, board):
    gap = 0.062 if ddr4 else 0.014; hh = min(high, 0.34)
    plate(C, [(-0.74, 0.0), (gap - 0.014, 0.0), (gap - 0.014, 0.045), (gap, 0.055), (gap + 0.014, 0.045), (gap + 0.014, 0.0), (0.74, 0.0), (0.74, 0.07), (0.725, 0.085), (0.74, 0.1), (0.74, hh), (-0.74, hh), (-0.74, 0.1), (-0.725, 0.085), (-0.74, 0.07)], [], 0.02, board, edge=0.002, axis='x')
    for s, way in ((0.0113, '+x'), (-0.0113, '-x')):
        for a, b in ((-0.71, gap - 0.03), (gap + 0.03, 0.71)): n = int((b - a) / 0.024); times(quad(C, 0.015, 0.032, s, a + 0.012, 0.02, GOLD, way), n, 0, 0.024)
for id, p in PARTS.items():
    if p['type'] != 'ram' or p.get('short'): continue
    if p['ram'] == 'soldered': C = thing(f'ram {id}'); [(box(C, 0.3, 0.17, 0.03, 0.1, -0.26 + i * 0.26, 0.02, P(0x14181b), 0.004), quad(C, 0.2, 0.03, 0.1, -0.24 + i * 0.26, 0.036, R(0x7a858c))) for i in range(3)]; continue  # flat on the board, for ever
    C = thing(f'ram {id}'); d4 = p['ram'] == 'DDR4'; h = mm(p['tall']); lit = p.get('leds'); c = p['color']
    if p.get('bare'):
        stick(C, d4, h, P(c))
        for s in (-1, 1):
            times(box(C, 0.018, 0.115, 0.17, s * 0.018, -0.62, 0.2, P(0x0f1214), 0.004), 8, 0, 0.177); times(quad(C, 0.05, 0.02, s * 0.0275, -0.62, 0.235, R(0x59636b), '+x' if s > 0 else '-x'), 8, 0, 0.177); times(box(C, 0.012, 0.02, 0.012, s * 0.014, -0.66, 0.085, P(0xb59b6c), 0.002), 28, 0, 0.049)
            if p.get('work'): box(C, 0.02, 0.15, 0.09, s * 0.02, 0.02, 0.12, SH(0x9aa4ab), 0.004); words(C, 'KEEL', 0.06, s * 0.0292, -0.35, 0.2, R(0x23272b), '+x' if s > 0 else '-x', 0.0006)  # the chip that ordinary memory does without
            quad(C, 0.36, 0.1, s * 0.0285, -0.35, 0.2, PAPER, '+x' if s > 0 else '-x'); box(C, 0.012, 0.03, 0.04, s * 0.014, 0.0, 0.29, P(0x0f1214), 0.002)
        continue
    stick(C, d4, h, P(0x15181b)); top = h - 0.1 if lit else h; coat1 = col(c, 0.4, 0.6 if c not in (0xeef0f0, 0xf2f4f4) else 0.2); dark = D(0x1b1f23 if c > 0x606060 else 0x59636b)
    sw = 'swift' in id; n = 14
    if sw:  # a wing with feathers cut in its top
        crest = [(0.73 - i * 1.46 / n, top - (0.0 if lit else (0.02 if i % 2 else 0.0))) for i in range(n + 1)]; low = [(-0.73, 0.075), (-0.6, 0.06), (0.6, 0.06), (0.73, 0.075)]
    else:  # a long wave
        crest = [(0.73 - i * 1.46 / n, top - (0.0 if lit else 0.012 + 0.012 * math.cos(i * TAU / n))) for i in range(n + 1)]; low = [(-0.73, 0.06), (0.73, 0.06)]
    for s in (-1, 1):
        plate(C, low + crest, [], 0.026, coat1, x=s * 0.026, edge=0.006, axis='x')
        if sw: [plate(C, [(y0, top * 0.3), (y0 + 0.07, top * 0.3), (y0 + 0.33, top * 0.88), (y0 + 0.24, top * 0.88)], [], 0.018, coat1, x=s * 0.041, edge=0.004, axis='x') for y0 in (-0.71, -0.6, -0.49, 0.16, 0.27, 0.38)]
        else:
            for k in range(3): wire(C, [(s * 0.039, -0.68 + j * 0.0971, 0.14 + k * (top - 0.24) / 2 * 0.9 + 0.022 * math.sin(j * 0.9 + k)) for j in range(15)], 0.012, coat1, sides=6, steps=1)
        box(C, 0.008, 0.36, top * 0.24, s * 0.041, 0.0 if sw else -0.4, top * 0.55, dark, 0.004); words(C, 'SWIFT' if sw else 'FLUX' if id != 'waxfruit' else 'WAX', 0.085, s * 0.0455, 0.0 if sw else -0.4, top * 0.55, R(0xe9ecee), '+x' if s > 0 else '-x', deep=0.0008)
        cyl(C, 0.016, 0.006, s * 0.041, 0.69, top * 0.6, SH(0xaeb8bf), 'x', 8); cyl(C, 0.016, 0.006, s * 0.041, -0.69, top * 0.6, SH(0xaeb8bf), 'x', 8)
    if lit: box(C, 0.03, 1.42, 0.05, 0, 0, top - 0.01, P(0x15181b), 0.004)
    if id == 'flux96': [box(C, 0.006, 1.4, 0.012, s * 0.04, 0, top - 0.02, SH(0xc99a2e), 0.002) for s in (-1, 1)]

# ---- Drives ----
def m2(C):
    plate(C, [(-0.445, -0.1225), (-0.445, 0.02), (-0.41, 0.02), (-0.41, 0.045), (-0.445, 0.045), (-0.445, 0.1225), (0.445, 0.1225)] + [(0.445 + math.cos(a) * 0.024, math.sin(a) * 0.024) for a in [HALF + k * PI / 6 for k in range(7)]] + [(0.445, -0.1225)], [], 0.02, P(0x14181b), edge=0.002)
    times(quad(C, 0.03, 0.007, -0.428, -0.115, 0.0105, GOLD), 12, 0, 0.0115); times(quad(C, 0.03, 0.007, -0.428, 0.055, 0.0105, GOLD), 6, 0, 0.0115); ringy(C, 0.021, 0.005, 0.445, 0, 0.009, SH(0xaeb8bf), sides=14, minor=4, squash=0.5); cyl(C, 0.015, 0.012, 0.445, 0, 0.002, BLACK, sides=10)
C = thing('ssd'); m2(C)
for x in (-0.25, 0.04): box(C, 0.22, 0.19, 0.022, x, 0, 0.02, P(0x0f1315), 0.004)
box(C, 0.1, 0.1, 0.016, 0.24, 0.03, 0.018, P(0x1b1f22), 0.003); times(box(C, 0.012, 0.02, 0.01, 0.2, -0.07, 0.014, P(0xb59b6c), 0.002), 8, 0.024); box(C, 0.03, 0.05, 0.014, 0.35, 0.05, 0.016, SH(0xaeb8bf), 0.003)
plate(C, rr(0.5, 0.17, 0.012), [], 0.004, CR, x=-0.1, z=0.033, edge=0.001); quad(C, 0.17, 0.05, -0.22, 0.03, 0.0356, PAPER); times(quad(C, 0.006, 0.05, 0.03, -0.035, 0.0356, R(0x15181b)), 9, 0.011); [quad(C, 0.2 - 0.05 * k, 0.012, -0.2 - 0.025 * k, -0.02 - k * 0.025, 0.0356, PAPER) for k in range(2)]
C = thing('ssd sink'); m2(C); box(C, 0.85, 0.27, 0.045, 0, 0, 0.033, CD, 0.012)
o = times(box(C, 0.78, 0.018, 0.05, 0, -0.112, 0.077, coat(0.4, 0.6, 0.85), 0.004), 7, 0, 0.0373); [cyl(C, 0.014, 0.012, s * 0.405, t * 0.115, 0.058, SH(0xaeb8bf), sides=8) for s in (-1, 1) for t in (-1, 1)]
C = thing('hdd'); steel = SH(0xc3cbd0)  # on its side, in the cage that holds it
box(C, 1.6, 0.2, 1.08, 0, -0.02, 0, D(0x23272b), 0.03, 2); plate(C, rr(1.54, 1.02, 0.1), [], 0.05, steel, y=0.1, edge=0.014, axis='y', seg=1)
turned(C, [(0.44, 0), (0.44, 0.008), (0.41, 0.014), (0.39, 0.006), (0.16, 0.006), (0.15, 0.016), (0.02, 0.018)], -0.26, 0.122, 0, steel, 'y', 36); wire(C, [(0.0, 0.127, 0.4), (0.12, 0.127, 0.3), (0.16, 0.127, 0.0), (0.1, 0.127, -0.34)], 0.014, steel)
for x, z in ((-0.7, 0.44), (0.02, 0.45), (0.71, 0.44), (-0.7, -0.44), (0.02, -0.45), (0.71, -0.44)): cyl(C, 0.032, 0.014, x, 0.127, z, SH(0x8b979f), 'y', 10); quad(C, 0.03, 0.03, x, 0.1345, z, BLACK, '+y')
quad(C, 0.56, 0.72, 0.42, 0.1262, 0, PAPER, '+y'); quad(C, 0.56, 0.17, 0.42, 0.1268, -0.27, CR, '+y'); times(quad(C, 0.012, 0.09, 0.22, 0.1268, 0.27, R(0x15181b), '+y'), 14, 0.022); [quad(C, 0.4 - k * 0.07, 0.022, 0.36 - k * 0.035, 0.1268, -0.1 + k * 0.06, R(0x7a858c), '+y') for k in range(4)]
plate(C, rr(0.9, 0.1, 0.03), [], 0.012, CR, x=0.1, y=-0.01, z=0.543, edge=0.003); [quad(C, 0.36 - k * 0.1, 0.014, -0.1 - k * 0.05, 0.012 - k * 0.032, 0.5495, PAPER) for k in range(2)]
for s in (-1, 1):
    plate(C, rr(0.32, 1.1, 0.03), [rr(0.09, 0.26, 0.04, 0, z, 2) for z in (-0.32, 0.0, 0.32)], 0.04, D(0x59636b), x=s * 0.78, edge=0.006, axis='x'); [cyl(C, 0.035, 0.016, s * 0.802, -0.1, z, steel, 'x' if s > 0 else '-x', 10) for z in (-0.44, 0.44)]
for id, p in PARTS.items():
    if p['type'] != 'screen': continue
    C = thing(f'screen {id}'); w, h = mm(p['wide']), mm(p['high']); mt = P(p['color']); o = plate(C, rr(w, h, 0.04), [rr(w - 0.1, h - 0.1, 0.012)], 0.07, mt, edge=0.012, seg=1); box(C, w - 0.05, h - 0.05, 0.05, 0, 0, -0.005, mt, 0.01); box(C, w - 0.08, h - 0.08, 0.02, 0, 0, 0.03, G(0x0b0d0e), 0)
    if id == 'billboard': [box(C, 0.05, 0.06, 0.07, s * w * 0.3, -h / 2 + 0.03, -0.0, D(0x59636b), 0.01) for s in (-1, 1)]
    else: [quad(C, 0.05, 0.0225, w / 2 - 0.1 - k * 0.0, h / 2 - 0.028, 0.0353, R(0x8b979f)) for k in (0,)]
C = thing('ssd saluki2000'); m2(C); k = D(0x23272b); box(C, 0.85, 0.26, 0.05, 0, 0, 0.035, k, 0.008); times(box(C, 0.012, 0.25, 0.15, -0.38, 0, 0.13, k, 0.002), 24, 0.0332); box(C, 0.8, 0.27, 0.014, 0, 0, 0.211, SH(0xc9d1d6), 0.004); wire(C, [(-0.36, 0.06, 0.07), (-0.41, 0.06, 0.12), (-0.36, 0.06, 0.17), (0.36, 0.06, 0.17), (0.41, 0.06, 0.12), (0.36, 0.06, 0.07)], 0.018, SH(0xb87a48), sides=7, steps=3)
wire(C, [(-0.3 + i * 0.06, -0.02 + 0.05 * math.sin(i * 0.9), 0.219) for i in range(10)], 0.007, R(0xc9a54a), sides=5, steps=3)  # running
def copy_of(name, new):
    D_ = thing(new)
    for o in things[name].objects: q = bpy.data.objects.new(o.name, o.data.copy()); D_.objects.link(q); q.matrix_world = o.matrix_world.copy(); [q.__setitem__(k, o[k]) for k in ('times',) if k in o]
    return D_
C = copy_of('hdd', 'hdd cellar30'); turned(C, [(0.001, -0.105), (0.06, -0.085), (0.095, -0.03), (0.1, 0.02), (0.075, 0.075), (0.001, 0.1)], 0.42, 0.14, -0.27, P(0xb3261e), (HALF, 0, 0), 20); wire(C, [(0.42, 0.135, -0.17), (0.44, 0.132, -0.08), (0.4, 0.132, 0.0)], 0.005, R(0xe9ecee), sides=4, steps=3); words(C, '30', 0.17, 0.42, 0.1275, 0.14, R(0x23272b), '+y')  # a balloon: it is full of helium
C = thing('hdd pantry2'); steel = SH(0xc3cbd0)  # a flat drive on a tray of its own
for s in (-1, 1): plate(C, rr(0.32, 1.1, 0.03), [rr(0.09, 0.26, 0.04, 0, z, 2) for z in (-0.32, 0.0, 0.32)], 0.04, D(0x59636b), x=s * 0.78, edge=0.006, axis='x')
plate(C, rr(1.54, 1.06, 0.04), [rr(0.2, 0.5, 0.06, x, 0, 3) for x in (-0.6, 0.6)], 0.03, D(0x59636b), y=-0.1, edge=0.006, axis='y'); box(C, 1.11, 0.08, 0.78, 0, -0.04, 0, D(0x2c3136), 0.02, 2); plate(C, rr(0.98, 0.66, 0.03), [], 0.008, CR, y=0.004, edge=0.002, axis='y'); words(C, 'PANTRY', 0.16, 0, 0.0085, -0.06, PAPER, '+y')
[cyl(C, 0.045, 0.004, -0.3 + i * 0.2, 0.0105, 0.18, R((0xf2ead6, 0xb3261e, 0xf0b429, 0x4c7d43)[i]), 'y', 14, 0) for i in range(4)]; [cyl(C, 0.03, 0.012, x, 0.0, z, SH(0x8b979f), 'y', 8) for x in (-0.5, 0.5) for z in (-0.34, 0.34)]  # four jars on a shelf
C = thing('ssd pug2000'); k = P(0x23272b)  # short and square, on a rail that reaches the screw
plate(C, [(-0.445, -0.1225), (-0.445, 0.02), (-0.41, 0.02), (-0.41, 0.045), (-0.445, 0.045), (-0.445, 0.1225), (-0.12, 0.1225), (-0.12, -0.1225)], [], 0.02, k, edge=0.002); times(quad(C, 0.03, 0.007, -0.428, -0.115, 0.0105, GOLD), 12, 0, 0.0115); box(C, 0.2, 0.19, 0.022, -0.26, 0, 0.02, P(0x0f1315), 0.004); plate(C, rr(0.22, 0.2, 0.012), [], 0.004, CR, x=-0.26, z=0.033, edge=0.001)
box(C, 0.56, 0.09, 0.014, 0.17, 0, 0, SH(0xaeb8bf), 0.004); plate(C, circ(0.05, 0.445, 0, 14), [circ(0.02, 0.445, 0, 10)], 0.014, SH(0xaeb8bf), edge=0.003); [plate(C, circ(r, -0.26 + x, y, 12), [], 0.003, R(q), z=0.0365, edge=0) for x, y, r, q in ((0, 0, 0.055, 0x8a6a48), (-0.045, 0.045, 0.02, 0x3a2a20), (0.045, 0.045, 0.02, 0x3a2a20), (0, -0.012, 0.024, 0x1b1512))]
C = things['screen noticeboard']; [cyl(C, 0.03, 0.03, s * 0.88, 0.2 * t, 0.05, P(q), 'z', 12, 0.008) for s, t, q in ((-1, 1, 0xb3261e), (1, 1, 0xf0b429), (-1, -1, 0x3f9bd8), (1, -1, 0x4c9a3c))]  # drawing pins
C = things['ram waxfruit']; [turned(C, [(0.001, -0.05), (0.045, -0.035), (0.055, 0.0), (0.04, 0.04), (0.001, 0.05)], s * 0.045, y, 0.3, P(c), 'x', 14) for s in (-1, 1) for y, c in ((0.36, 0xb3261e), (0.48, 0xf0b429), (0.58, 0x6aa84f))]; [quad(C, 0.5, 0.02, s * 0.0465, 0.2, 0.17, R(0x8b979f), '+x' if s > 0 else '-x') for s in (-1, 1)]
C = thing('ssd fishbone'); m2(C); fi = SH(0xaeb8bf); box(C, 0.86, 0.05, 0.06, 0, 0, 0.05, fi, 0.012); times(box(C, 0.018, 0.25, 0.1, -0.38, 0, 0.08, fi, 0.003), 14, 0.056); turned(C, [(0.001, -0.03), (0.07, -0.02), (0.07, 0.02), (0.001, 0.03)], 0.4, 0, 0.1, fi, 'z', 14); cyl(C, 0.012, 0.01, 0.42, 0.02, 0.135, BLACK, sides=8)
C = copy_of('hdd', 'hdd cuckoo'); words(C, '14', 0.15, 0.42, 0.1275, 0.12, R(0x23272b), '+y'); times(quad(C, 0.012, 0.05, 0.2, 0.128, -0.27, R(0x23272b), '+y'), 15, 0.03); quad(C, 0.026, 0.09, 0.26, 0.1285, -0.27, R(0xb3261e), '+y'); [box(C, 0.16, 0.01, 0.1, -0.5 + i * 0.1, 0.13, 0.42 - i * 0.06, P(0xe9e4d8), 0.002, rot=(0, 0.3 * i, 0)) for i in range(2)]  # pin 3 is marked
C = copy_of('hdd', 'hdd rooftile'); [box(C, 0.17, 0.008, 0.075, 0.2 + i * 0.105 + (k % 2) * 0.05, 0.13 + k * 0.002, -0.3 + k * 0.05, P((0xb5583c, 0xa84e33)[(i + k) % 2]), 0.002, rot=(0.12, 0, 0)) for k in range(3) for i in range(4)]; words(C, '8', 0.17, 0.42, 0.1275, 0.14, R(0x23272b), '+y')
