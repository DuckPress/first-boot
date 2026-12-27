# Coolers: they stand on the processor and look up along z.
def h_of(id): p = PARTS[id]; return mm(p['height']) - (0 if p.get('rad') else 0.06)
NICKEL = SH(0xc9d1d6); BLACKM = D(0x23272b)
def hold(C): put(plate(C, rr(1.46, 0.13, 0.05), [circ(0.04, s * 0.67, 0, 12) for s in (-1, 1)], 0.03, SH(0xaeb8bf), edge=0.005), 0, 0, 0.02, (0, 0, math.atan2(0.5, 0.52)))
def base(C, w, h, mt=NICKEL): box(C, w, w, h * 0.55, 0, 0, h * 0.275, mt, 0.012); box(C, w * 0.86, w * 0.94, h * 0.6, 0, 0, h * 0.7, mt, 0.02)
def pipe(C, pts, mt=COPPER, r=0.036, steps=3, sides=7):
    wire(C, pts, r, mt, sides=sides, steps=steps)
    for a, b in ((pts[0], pts[1]), (pts[-1], pts[-2])): turned(C, [(r, 0), (r * 0.9, 0.018), (r * 0.45, 0.03), (0.002, 0.034)], *a, mt, axis=(Vector(a) - Vector(b)).to_track_quat('Z', 'Y').to_matrix().to_4x4(), sides=sides)  # drawn shut at its end
def loops(C, xs, ys, z1, mt):
    for x in xs:
        for y in ys: pipe(C, [(x, -y, z1), (x, -y, 0.5), (x * 0.9, -y * 0.92, 0.26), (x * 0.7, -y * 0.45, 0.08), (x * 0.7, y * 0.45, 0.08), (x * 0.9, y * 0.92, 0.26), (x, y, 0.5), (x, y, z1)], mt)
def fin(C, x, w, d, z0, z1, mt, pipes, gap=0.028, wave=0.03, teeth=9, tabs=True):  # one sheet of a tower, again and again
    n = int((z1 - z0) / gap + 1e-6) + 1; pts = []
    for s in (-1, 1): pts += [(s * (w / 2 - (wave * abs(math.sin(PI * j / 2)) if 0 < j < teeth * 2 else 0)), s * (-d / 2 + d * j / (teeth * 2))) for j in range(teeth * 2 + 1)]
    times(plate(C, pts, [], 0.008, mt, x=x, z=z0, edge=0), n, 0, 0, gap)
    if tabs: [box(C, 0.03, 0.05, z1 - z0, x + s * (w / 2 - 0.004), t * d * 0.36, (z0 + z1) / 2, mt, 0.004) for s in (-1, 1) for t in (-1, 1)]
def lid(C, x, w, d, z, mt, thick=0.035, name=None, ink=None):
    plate(C, rr(w, d, 0.05), [], thick, mt, x=x, z=z, edge=0.01, seg=1); plate(C, rr(w - 0.12, d - 0.12, 0.03), [], 0.008, mt, x=x, z=z + thick / 2 + 0.001, edge=0.003)
    if name: words(C, name, 0.15, x, 0, z + thick / 2 + 0.006, ink, font_turn=HALF, deep=0.0015)

# Puck: what comes in the box with a processor
C = thing('cooler puck'); h = h_of('puck'); turned(C, [(0.2, 0), (0.2, h * 0.7)], 0, 0, 0, COPPER, sides=24); al = D(0xd2d9dd); bm_pts = [[(math.cos(a) * r, math.sin(a) * r, z) for z in (h * 0.05, h * 0.67)] for r, a in ((0.19, 0), (0.3, 0.08), (0.42, 0.24), (0.53, 0.46))]; o = grid(C, bm_pts, al); o.modifiers.new('t', 'SOLIDIFY').thickness = 0.012; times(o, 40, turn=TAU / 40)
for i in range(4):
    a = PI / 4 + i * HALF; ca, sa = math.cos(a), math.sin(a); box(C, 0.32, 0.09, 0.06, ca * 0.6, sa * 0.6, 0.16, P(0x1b1f23), 0.015, rot=(0, 0, a)); turned(C, [(0.045, -0.11), (0.05, -0.03), (0.065, -0.02), (0.065, 0.06), (0.05, 0.075), (0.05, 0.11), (0.03, 0.11)], ca * 0.72, sa * 0.72, 0.12, P(0xe9ecee), sides=14); box(C, 0.07, 0.014, 0.01, ca * 0.72, sa * 0.72, 0.231, R(0x59636b), 0.002, rot=(0, 0, a))
# Saucer and Flapjack: fins lying down under one fan
for id in ('disc', 'flapjack'):
    C = thing(f'cooler {id}'); h = h_of(id); base(C, 0.48, 0.1, COPPER)
    for y in (-0.2, 0, 0.2): pipe(C, [(-0.52, y * 1.8, 0.2 + h * 0.2), (-0.44, y * 1.4, 0.17), (-0.2, y, 0.14), (0.2, y, 0.14), (0.44, y * 1.4, 0.17), (0.52, y * 1.8, 0.2 + h * 0.2)], steps=3)
    n = 23; times(plate(C, [(-0.51, 0.2), (0.51, 0.2), (0.51, 0.2 + h * 0.42)] + ([(0.3, 0.2 + h * 0.36), (-0.3, 0.2 + h * 0.36)] if id == 'disc' else []) + [(-0.51, 0.2 + h * 0.42)], [], 0.01, D(0xd2d9dd), x=-0.55, edge=0, axis='x'), n, 0.05); [box(C, 1.1, 0.03, 0.014, 0, s * 0.5, 0.2 + h * 0.42, D(0xd2d9dd), 0.003) for s in (-1, 1)]
# Petal: a flower round a copper heart
C = thing('cooler petal'); h = h_of('petal'); turned(C, [(0.24, 0), (0.24, 0.1), (0.2, 0.12)], 0, 0, 0, COPPER, sides=28); turned(C, [(0.16, 0.1), (0.12, h * 0.6)], 0, 0, 0, COPPER, sides=20)
for k, c in enumerate((0xe58aa8, 0xf2b6c8)):
    top = [0.72, 0.9, 1.02, 1.0, 0.86] if k else [0.7, 0.84, 0.95, 0.92, 0.8]; rows = [[(math.cos(b) * r, math.sin(b) * r, z) for z in (h * lo, h * hi * 0.89)] for r, lo, hi, b in ((0.18, 0.11, top[0], 0), (0.3, 0.1, top[1], 0.02), (0.42, 0.13, top[2], 0.05), (0.54, 0.2, top[3], 0.1), (0.61, 0.36, top[4], 0.14))]
    o = grid(C, rows, col(c, 0.4, 0.6)); o.modifiers.new('t', 'SOLIDIFY').thickness = 0.014; o.matrix_world = Matrix.Rotation(k * TAU / 44, 4, 'Z'); times(o, 22, turn=TAU / 22)
ringy(C, 0.44, 0.022, 0, 0, h * 0.92, SH(0xd9dfe3), sides=40)
# Towers
for id in ('tower', 'whisper', 'stubby', 'thermotower'):
    C = thing(f'cooler {id}'); h = h_of(id); pale = id == 'whisper'; c = D(0xe9ecec) if pale else D(0x3a4046) if id == 'thermotower' else SH(0xd2d9dd); pm = D(0xe9ecec) if pale else COPPER; base(C, 0.5, 0.11); hold(C); loops(C, (-0.2, 0.02), (0.42, 0.15), h - 0.03, pm)
    spots = [(x, s * y) for x in (-0.2, 0.02) for y in (0.42, 0.15) for s in (-1, 1)]; fin(C, -0.1, 0.6, 1.36, 0.5, h - 0.07, c, spots, wave=0.0 if pale else 0.035, teeth=5 if not pale else 1); lid(C, -0.1, 0.62, 1.38, h - 0.045, D(0xf4f5f4) if pale else BLACKM, 0.03, {'tower': 'TOWER', 'whisper': 'whisper', 'stubby': 'STUBBY'}.get(id), R(0x9db0a4 if pale else 0x8b979f))
    for s in (-1, 1): wire(C, [(0.52, s * 0.62, h - 0.3), (0.4, s * 0.68, h - 0.32), (0.0, s * 0.68, h - 0.6), (0.0, s * 0.68, 0.95), (0.4, s * 0.68, 0.72), (0.52, s * 0.62, 0.7)], 0.011, SH(0xaeb8bf), sides=5, steps=2)  # the clips of the fan
for id in ('twin', 'glacier', 'frost', 'frostmax'):
    C = thing(f'cooler {id}'); h = h_of(id); p = PARTS[id]; lit = p.get('leds'); c, cap, ink = (D(0x30363b), D(0x14171a), 0x8fd0d8) if lit else (SH(0xd2d9dd), D(0x2f5f9e), 0xe9ecee) if id == 'glacier' else (D(0x2c3136), D(0x1b1f23), 0x8b979f)
    base(C, 0.52, 0.11); hold(C); ys = (-0.5, -0.18, 0.18, 0.5)
    for y in ys:
        for a, b in ((-0.88, 0.12), (-0.62, -0.06)): pipe(C, [(a, y, h - 0.03), (a, y, 0.5), (a * 0.94, y * 0.8, 0.24), (-0.3, y * 0.42, 0.1), (0, y * 0.42, 0.08), (0.18 if b == 0.12 else 0.02, y * 0.7, 0.2), (b, y, 0.5), (b, y, h - 0.03)], NICKEL, steps=3)
    for x, px in ((-0.75, (-0.88, -0.62)), (0.03, (0.12, -0.06))):
        fin(C, x, 0.48, 1.44, 0.5, h - 0.07, c, [(a, y) for a in px for y in ys], wave=0.05 if id == 'twin' else 0.03, teeth=3 if id == 'twin' else 6 if lit else 5); lid(C, x, 0.5, 1.46, h - 0.045, cap, 0.035, None if lit else {'twin': 'TWIN', 'glacier': 'GLACIER'}[id] if x > 0 else {'twin': 'PEAK', 'glacier': 'No. 9'}[id], R(ink))
        if id == 'twin': [plate(C, [(-0.2, y0), (0.2, y0), (0, y0 + 0.24)], [], 0.01, cap, x=x, z=h - 0.024, edge=0.003) for y0 in (-0.66, 0.42)]  # its two peaks
        if lit: [box(C, 0.44, 0.02, 0.012, x, s * 0.62, h - 0.024, SH(0x8b979f), 0.004) for s in (-1, 1)]
# Archway: the pipes bend over like a cloister
C = thing('cooler arch'); h = h_of('arch'); base(C, 0.5, 0.11); hold(C); dk = D(0x2c3136)
for i in range(6): y = -0.45 + i * 0.18; pipe(C, [(0.2, y * 0.5, 0.12), (-0.45, y * 0.8, 0.14), (-0.8, y, 0.4), (-0.78, y, h - 0.55), (-0.4, y, h - 0.33), (0.5, y, h - 0.33)], dk)
arches = [(-0.75, h - 0.25), (-0.75, h - 0.55)]
for k in range(5):
    y0 = -0.75 + k * 0.3; arches += [(y0 + 0.03, h - 0.55)] + [(y0 + 0.15 - math.cos(t) * 0.12, h - 0.55 + math.sin(t) * 0.1) for t in [PI * j / 4 for j in range(5)]] + [(y0 + 0.27, h - 0.55)]
seen = []; [seen.append(q) for q in arches + [(0.75, h - 0.55), (0.75, h - 0.25)] if q not in seen]; times(plate(C, seen, [], 0.011, D(0x3a4046), x=-0.62, edge=0, axis='x'), 24, 0.05); [box(C, 1.17, 0.012, 0.3, -0.035, s * 0.75, h - 0.4, D(0x3a4046), 0.003) for s in (-1, 1)]
# Cairn: stones piled up. Every slab is a little smaller and turned
C = thing('cooler cairn'); h = h_of('cairn'); iron = D(0x23272b); box(C, 1.04, 1.04, 0.16, 0, 0, 0.08, iron, 0.03, 2); n = 12; times(plate(C, [(-0.52, 0.15), (0.52, 0.15), (0.52, h * 0.62), (0.46, h * 0.84), (0.33, h), (-0.33, h), (-0.46, h * 0.84), (-0.52, h * 0.62)], [], 0.042, iron, x=-0.4895, edge=0.008, axis='x'), n, 0.089)
[box(C, 0.14, 0.24, 0.06, x, 0.4 if x > 0 else -0.4, 0.05, NICKEL, 0.012) for x in (-0.58, 0.58)]; [cyl(C, 0.04, 0.02, x * 1.02, 0.44 if x > 0 else -0.44, 0.088, SH(0x8b979f), sides=10, edge=0.004) for x in (-0.58, 0.58)]
# Wreath: copper wire bent into a crown
C = thing('cooler wreath'); h = h_of('wreath'); k = 0.75; base(C, 0.51, 0.12, COPPER); old = SH(0xa8693a)
for i in range(6): a = i * PI / 3; pipe(C, [(0, 0, 0.12), (math.cos(a) * 0.3 * k, math.sin(a) * 0.3 * k, 0.16), (math.cos(a) * 0.58 * k, math.sin(a) * 0.58 * k, h * 0.4), (math.cos(a) * 0.62 * k, math.sin(a) * 0.62 * k, h - 0.1)], COPPER, 0.026)
for q, m in enumerate((COPPER, old)):
    z0, z1 = h * 0.27, h * 0.93; o = wire(C, [((0.62 + 0.17 * math.copysign(abs(math.cos(t)) ** 0.35, math.cos(t))) * k, 0.02 * math.sin(t * 2), (z0 + z1) / 2 + (z1 - z0) / 2 * math.copysign(abs(math.sin(t)) ** 0.35, math.sin(t))) for t in [TAU * (j + 0.5) / 12 for j in range(12)]], 0.0105, m, sides=4, steps=1, closed=True); o.matrix_world = Matrix.Rotation(q * TAU / 72, 4, 'Z'); times(o, 36, turn=TAU / 36)
for z in (h * 0.27, h * 0.94): ringy(C, 0.8 * k, 0.017, 0, 0, z, COPPER, sides=48); ringy(C, 0.45 * k, 0.017, 0, 0, z, COPPER, sides=36)
# Menhir: thirteen standing stones on six pipes
C = thing('cooler menhir'); h = h_of('menhir'); base(C, 0.54, 0.12); hold(C); st = SH(0xd2d9dd); tall = h - 0.62
side = [(-0.82, 0.62), (0.82, 0.62), (0.82, h - 0.12), (0.7, h - 0.02), (0.2, h), (-0.3, h - 0.03), (-0.74, h - 0.05), (-0.82, h - 0.2)]; times(plate(C, side, [rr(0.11, tall * 0.34, 0.05, s * 0.32, 0.62 + tall * q) for s in (-1, 1) for q in (0.3, 0.72)], 0.02, st, x=-0.88, edge=0.004, axis='x'), 13, 0.118)
for i in range(6): y = -0.35 + i * 0.14; z = 0.8 + (i % 3) * 0.3; pipe(C, [(0.2, y * 0.6, 0.1), (0.32, y * 1.2, 0.2), (0.5, y * 1.7, z * 0.75), (0.42, y * 1.8, z), (-0.885, y * 1.8, z)], NICKEL, 0.034)
# Monolith: nine thick shelves of black iron
C = thing('cooler monolith'); h = h_of('monolith'); base(C, 0.56, 0.12, D(0x2c3136)); hold(C); loops(C, (-0.4, -0.1, 0.2), (0.4,), h - 0.03, D(0x1d2125)); n = 9
times(plate(C, rr(1.36, 1.62, 0.07), [rr(0.07, 1.1, 0.03, x, 0, 2) for x in (-0.56, 0.56)], 0.035, D(0x23272b), x=-0.12, z=0.42, edge=0.008), n, 0, 0, (h - 0.46) / 8 - 0.0001)
# The pump of a sealed cooler: six-sided, with a lit rim
C = thing('pump head'); h = h_of('drift240'); turned(C, [(0.44, 0), (0.46, 0.02), (0.46, 0.17), (0.43, 0.2)], 0, 0, 0, D(0x2c3136), sides=36); times(box(C, 0.03, 0.06, 0.12, 0.455, 0, 0.1, D(0x2c3136), 0.008), 18, turn=TAU / 18)
hexa = lambda r: circ(r, n=6, turn=PI / 6); six = Matrix.Rotation(PI / 6 - PI / 6, 4, 'Z'); plate(C, hexa(0.44), [], h - 0.2, CB, z=0.2 + (h - 0.2) / 2, edge=0.03, seg=1); plate(C, hexa(0.335), [], 0.03, G(0x0c0e10), z=h + 0.008, edge=0.006)
for s in (-1, 1): box(C, 0.12, 0.13, 0.13, 0.4, s * 0.13, 0.3, D(0x2c3136), 0.02)
# Water blocks: a metal plate under a clear lid
for kind, m, cold in (('copper', COPPER, NICKEL), ('aluminium', D(0xb6bfc5), D(0xc3cbd0))):
    C = thing(f'waterblock {kind}'); hold(C); box(C, 0.78, 0.78, 0.12, 0, 0, 0.06, CB, 0.025, 2); plate(C, rr(0.72, 0.72, 0.05), [], 0.06, cold, z=0.15, edge=0.01); box(C, 0.3, 0.42, 0.012, 0, 0, 0.184, m, 0.003); times(box(C, 0.008, 0.4, 0.024, -0.14, 0, 0.2, m, 0.001), 15, 0.02)
    for x in (-0.17, 0.17): turned(C, [(0.115, -0.04), (0.115, 0.03), (0.105, 0.04), (0.08, 0.04), (0.08, 0.0), (0.01, 0.0)], x, 0, 0.42, D(0x23272b), sides=20); ringy(C, 0.088, 0.008, x, 0, 0.462, R(0x050607), sides=18, minor=4)
    for sx in (-1, 1):
        for sy in (-1, 1): cyl(C, 0.032, 0.02, sx * 0.31, sy * 0.31, 0.395, SH(0xaeb8bf), sides=6, edge=0.004); cyl(C, 0.02, 0.2, sx * 0.31, sy * 0.31, 0.29, SH(0x8b979f), sides=8, edge=0)
    box(C, 0.74, 0.74, 0.2, 0, 0, 0.29, clear(0xeaf6fa, 0.22), 0.02, 2)
# ---- Low, flat and strange ones ----
C = thing('cooler coaster'); h = h_of('coaster'); cork = R(0xb98a5a); base(C, 0.5, 0.06, COPPER); [pipe(C, [(-0.42, y, 0.13), (-0.2, y * 0.8, 0.07), (0.2, y * 0.8, 0.07), (0.42, y, 0.13)], steps=2) for y in (-0.16, 0, 0.16)]
times(box(C, 0.008, 1.0, 0.1, -0.5, 0, 0.13, D(0xd2d9dd), 0.001), 34, 0.0303); [box(C, 1.02, 0.014, 0.1, 0, s * 0.5, 0.13, D(0xd2d9dd), 0.002) for s in (-1, 1)]; hold(C)
[cyl(C, 0.05, 0.012, sx * 0.44, sy * 0.44, h - 0.006, cork, 'z', 14, 0.004) for sx in (-1, 1) for sy in (-1, 1)]
C = thing('cooler hairdryer'); h = h_of('hairdryer'); box(C, 0.72, 1.02, 0.06, -0.2, 0, 0.03, COPPER, 0.01); times(box(C, 0.6, 0.008, h - 0.07, -0.26, -0.48, 0.06 + (h - 0.07) / 2, COPPER, 0.001), 40, 0, 0.0246)
plate(C, circ(0.33, 0.24, 0, 36), [circ(0.26, 0.24, 0, 32)], h - 0.03, D(0x1b1f23), z=0.02 + (h - 0.03) / 2, edge=0.01, seg=1); cyl(C, 0.3, 0.02, 0.24, 0, 0.02, D(0x1b1f23), sides=32); box(C, 0.16, 0.5, h - 0.04, 0.0, 0, 0.02 + (h - 0.04) / 2, D(0x1b1f23), 0.01); hold(C); words(C, 'HOT AIR', 0.07, -0.3, 0, h + 0.0, R(0x5a3a22))
C = thing('cooler geyser'); h = h_of('geyser'); dk = D(0x1d2125); base(C, 0.56, 0.1); hold(C); box(C, 0.62, 0.74, 0.2, 0, 0, 0.26, SH(0xb6bfc5), 0.03, 2); box(C, 1.5, 0.3, 0.16, -0.19, 0, 0.44, SH(0xc3cbd0), 0.03, 2)  # it boils down here
for x in (-0.54, 0.2):
    times(box(C, 0.4, 0.014, h - 0.72, x, -0.6, 0.56 + (h - 0.72) / 2, SH(0xc3cbd0), 0.002), 11, 0, 0.12); times(box(C, 0.38, 1.2, 0.006, x, 0, 0.58, SH(0xd9dfe3), 0.001), int((h - 0.76) / 0.045), 0, 0, 0.045)
    box(C, 0.44, 1.34, 0.12, x, 0, h - 0.07, dk, 0.03, 2); [turned(C, [(0.05 + 0.02 * k, 0), (0.03 + 0.02 * k, 0.02)], x, -0.4 + k * 0.4, h - 0.01, SH(0x7fb2c9), sides=16) for k in range(3)]
words(C, 'GEYSER', 0.13, 0.2, 0, h - 0.008, R(0xc9d1d6), font_turn=HALF)
C = things['cooler thermotower']; h = h_of('thermotower'); glass = clear(0xeaf6fa, 0.35)  # an old glass thermometer up its side
turned(C, [(0.03, 0), (0.03, 0.8), (0.001, 0.82)], -0.1, -0.71, 0.58, glass, sides=14); cyl(C, 0.012, 0.6, -0.1, -0.71, 0.88, P(0xc2282d), sides=8); turned(C, [(0.001, 0), (0.04, 0.015), (0.05, 0.05), (0.03, 0.09)], -0.1, -0.71, 0.5, P(0xc2282d), sides=14)
