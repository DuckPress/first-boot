# Special cases: a front for each, and a shell and a side where the usual ones will not do. x is the front, y up, z the open side.
BOXES = DATA['boxes']; INK = R(0x0b0d0e); RUB = R(0x1c2125)
def front(id):
    d = BOXES[id]; C = thing('front ' + id); z0, z1 = -1.14 - d['back'], d['depth'] + 0.015
    return C, d['front'], d['bottom'] - 0.07, d['top'] + 0.07, z0, z1, (z0 + z1) / 2, d['color']
def bl(C, x0, x1, y0, y1, z0, z1, mt, edge=0.03, seg=2): return box(C, x1 - x0, y1 - y0, z1 - z0, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, mt, edge, seg)
def knob(C, x, y, z, r, mt): turned(C, [(r, 0), (r, 0.03), (r * 0.82, 0.03), (r * 0.78, 0.014), (r * 0.7, 0.04), (0.001, 0.046)], x, y, z, mt, 'x', 26)
def shell(name, d, mt, wood=False):
    C = thing('shell ' + name); top, bottom, F, depth = d['top'], d['bottom'], d['front'], d['depth']; z0, z1 = -1.13 - d['back'], depth + 0.005; zm = (z0 + z1) / 2; lift = 0.06 if d['slim'] else 0.07; x0, x1 = -2.58, F + 0.03
    lid = planks(C, x1 - x0, lift + 0.03, z1 - z0, (x0 + x1) / 2, top + (lift - 0.03) / 2, zm, mt, 'x', 0.03) if wood else bl(C, x0, x1, top - 0.03, top + lift, z0, z1, mt, 0.035); deep = (z1 - z0) * 0.5; holes = []; n = 0
    while -2 + n * 0.3 < F - 0.9: holes.append(bl(C, -2.05 + n * 0.3, -1.93 + n * 0.3, top + lift - 0.035, top + 0.3, zm - deep / 2, zm + deep / 2, INK, 0.05)); n += 1
    cut(lid, *holes); bl(C, -2.1, -1.88 + (n - 1) * 0.3, top, top + lift - 0.032, zm - deep / 2 - 0.03, zm + deep / 2 + 0.03, INK, 0.004, 1)
    planks(C, x1 - x0, 0.1, z1 - z0, (x0 + x1) / 2, bottom - 0.02, zm, mt, 'x', 0.03) if wood else bl(C, x0, x1, bottom - 0.07, bottom + 0.03, z0, z1, mt, 0.035); zs = (z0 + 0.32, z1 - 0.32) if z1 - z0 > 1 else (z0 + 0.2, z1 - 0.2)
    for x in (-2.1, F - 0.45):
        for z in zs: turned(C, [(0.13, -0.22), (0.16, -0.2), (0.17, -0.1), (0.15, -0.06)], x, bottom, z, RUB, 'y', 14)
    o = turned(C, [(0.1, -0.01), (0.1, 0.018), (0.08, 0.018), (0.076, 0.006), (0.07, 0.03), (0.04, 0.036), (0.001, 0.036)], (F - 0.3) if d['slim'] else F - 0.35, top + lift, zm if d['slim'] else 0.6, STEEL, 'y', 22); return C
def side(name, d, mt, wood=False):
    C = thing('side ' + name); top, bottom, F, z = d['top'], d['bottom'], d['front'], d['depth']
    if wood: n = 6; step = (top - bottom) / n; [planks(C, F + 2.55, step - 0.015, 0.06, (F - 2.55) / 2, bottom + step * (i + 0.5), z - 0.03, mt, 'x', 0.012) for i in range(n)]
    else: bl(C, -2.55, F, bottom, top, z - 0.06, z, mt, 0.02, 1); bl(C, -2.2, F - 0.25, bottom + 0.3, top - 0.3, z - 0.03, z + 0.022, mt, 0.021)
    for y in (bottom + 0.28, top - 0.28): turned(C, [(0.1, 0), (0.1, 0.05), (0.08, 0.065), (0.03, 0.065), (0.001, 0.05)], -2.38, y, z, STEEL, 'z', 14)
    return C

# Letterbox: a brass flap for the post
C, F, b, t, z0, z1, zm, c = front('letterbox'); bl(C, F, F + 0.13, b, t, z0, z1, P(c), 0.045, 3); brass = SH(0xc99a2e); y = 0.75
plate(C, rr(0.52, z1 - z0 - 0.26, 0.05, y, zm, 4), [], 0.03, brass, x=F + 0.14, edge=0.01, axis='x', seg=2); plate(C, rr(0.3, z1 - z0 - 0.44, 0.03, y, zm, 3), [], 0.03, brass, x=F + 0.165, edge=0.01, axis='x', seg=2); words(C, 'LETTERS', 0.13, F + 0.181, y, zm, R(0x5a3a1a), '+x', 0.002, -HALF); [cyl(C, 0.03, 0.02, F + 0.158, y + s * 0.2, zm + q * 0.42, SH(0x8a6a1e), 'x', 10) for s in (-1, 1) for q in (-1, 1)]
[box(C, 0.02, 0.03, z1 - z0 - 0.3, F + 0.128, -0.3 - k * 0.1, zm, INK, 0.004) for k in range(8)]; knob(C, F + 0.125, 1.8, zm, 0.12, STEEL)
for s in (-0.2, 0.2): box(C, 0.02, 0.08, 0.17, F + 0.128, 1.42, zm + s, STEEL, 0.006); quad(C, 0.055, 0.145, F + 0.1385, 1.42, zm + s, BLACK, '+x')
# Paper Boat: folded from one sheet, and signed with a boat
C, F, b, t, z0, z1, zm, c = front('paperboat'); o_ = P(c); lite = P(0xff9a55); deep = P(0xd05f18); ym = (b + t) / 2; h = t - b; w = z1 - z0
bm_ = lambda pts, mt, lift: plate(C, pts, [], 0.02, mt, x=F + lift, edge=0.004, axis='x'); bl(C, F, F + 0.06, b, t, z0, z1, o_, 0.012, 1)
for pts, mt, up in (([(b, z0), (ym, zm), (t, z0)], lite, 0.075), ([(t, z1), (ym, zm), (b, z1)], deep, 0.075)): bm_(pts, mt, up)
boat = [(-0.42, -0.36), (-0.42, 0.36), (-0.06, 0.78), (-0.06, 0.2), (0.5, 0.0), (-0.06, -0.2), (-0.06, -0.78)]; plate(C, [(ym + a, zm + q) for a, q in boat][::-1], [], 0.05, P(0xfff4e6), x=F + 0.11, edge=0.01, axis='x'); [wire(C, [(F + 0.138, ym + a0, zm + q0), (F + 0.138, ym + a1, zm + q1)], 0.008, P(0xd9b48f), 4, 1) for a0, q0, a1, q1 in ((-0.06, -0.2, -0.06, 0.2), (-0.06, -0.2, -0.42, 0.0), (-0.06, 0.2, -0.42, 0.0), (0.5, 0, -0.06, 0.0))]
[wire(C, [(F + 0.09, ym - 0.62 - k * 0.16 + 0.04 * math.sin(i * 1.4 + k), z0 + 0.2 + (w - 0.4) * i / 8) for i in range(9)], 0.016, P(0xfff4e6), 5, 2) for k in range(2)]; knob(C, F + 0.06, t - 0.3, z1 - 0.3, 0.09, STEEL)
# Birdhouse: boards, a round door and a perch
C, F, b, t, z0, z1, zm, c = front('birdhouse'); oak = grain('house wood', c, 0.6); dark = grain('roof wood', 0x8a5a34, 0.6); n = 5; step = (z1 - z0) / n; y = 0.95
boards = [planks(C, 0.12, t - b, step - 0.012, F + 0.06, (t + b) / 2, z0 + step * (i + 0.5), oak, 'y', 0.02) for i in range(n)]
for q in boards: cut(q, cyl(C, 0.42, 0.5, F + 0.1, y, zm, INK, 'x', 40, 0))
cyl(C, 0.44, 0.02, F + 0.016, y, zm, INK, 'x', 40, 0); plate(C, circ(0.52, y, zm, 44), [circ(0.42, y, zm, 40)], 0.05, dark, x=F + 0.135, edge=0.014, axis='x', seg=2); cyl(C, 0.05, 0.22, F + 0.16, y - 0.68, zm, dark, 'x', 16, 0.02)
for s in (-1, 1): planks(C, 0.09, 0.12, (z1 - z0) / 2 + 0.06, F + 0.16, t - 0.28, zm + s * (z1 - z0) / 4, dark, 'z', 0.02, (s * 0.24, 0, 0))
knob(C, F + 0.12, b + 0.4, zm + 0.5, 0.1, SH(0xc99a2e)); [(box(C, 0.02, 0.08, 0.17, F + 0.125, b + 0.4, zm + s, STEEL, 0.006), quad(C, 0.055, 0.145, F + 0.1355, b + 0.4, zm + s, BLACK, '+x')) for s in (-0.5, -0.24)]
shell('birdhouse', BOXES['birdhouse'], oak, True); side('birdhouse', BOXES['birdhouse'], oak, True)
# The two for a server rack: ears with handles, a grille, and doors for the drives
def rack(id, bays):
    C, F, b, t, z0, z1, zm, c = front(id); m = CB; dk = D(0x1b1f23); w = z1 - z0; bl(C, F, F + 0.07, b, t, z0, z1, m, 0.014, 1)
    for s, e in ((1, t), (-1, b)): wire(C, [(F + 0.06, e - s * 0.16, zm - w * 0.3), (F + 0.2, e - s * 0.16, zm - w * 0.3), (F + 0.2, e - s * 0.16, zm + w * 0.3), (F + 0.06, e - s * 0.16, zm + w * 0.3)], 0.04, STEEL, 10, 5); [plate(C, rr(0.06, 0.12, 0.028, e - s * 0.04, zm + q * w * 0.34, 3), [], 0.004, INK, x=F + 0.071, edge=0, axis='x') for q in (-1, 1)]
    y0, y1 = b + 0.42, t - 0.42; low = y0 + (y1 - y0) * (0.52 if bays else 0.0); high = y1 - 0.5
    rows = int((high - low) / 0.13); cols = int((w - 0.24) / 0.13); plate(C, rr(high - low, w - 0.12, 0.02, (low + high) / 2, zm), [circ(0.05, low + 0.09 + i * 0.13, z0 + 0.17 + k * 0.13 + (0.0 if i % 2 else 0.03), 6) for i in range(rows) for k in range(cols)], 0.03, m, x=F + 0.08, edge=0.003, axis='x'); quad(C, high - low - 0.02, w - 0.14, F + 0.0705, (low + high) / 2, zm, BLACK, '+x')
    for i in range(bays): h = (low - y0 - 0.06) / bays; y = y0 + h * (i + 0.5); box(C, 0.06, h - 0.03, w - 0.16, F + 0.09, y, zm, dk, 0.012, 2); box(C, 0.03, h * 0.5, 0.1, F + 0.125, y, z1 - 0.2, P(0x2f6fb0), 0.01); [box(C, 0.01, 0.02, w * 0.5, F + 0.121, y - h * 0.2 + k * h * 0.13, zm - 0.08, INK, 0.002) for k in range(4)]; cyl(C, 0.014, 0.01, F + 0.122, y, z0 + 0.14, P(0x43d17c), 'x', 8, 0.002)
    knob(C, F + 0.07, y1 - 0.2, zm - w * 0.24, min(0.1, w * 0.12), STEEL); [cyl(C, 0.022, 0.014, F + 0.075, y1 - 0.12 - k * 0.1, zm + w * 0.12, P(q), 'x', 10, 0.003) for k, q in enumerate((0x43d17c, 0x3f9bd8, 0xe0a52e))]; [(box(C, 0.02, 0.17, 0.08, F + 0.075, y1 - 0.2, zm + w * q, STEEL, 0.006), quad(C, 0.145, 0.055, F + 0.0855, y1 - 0.2, zm + w * q, BLACK, '+x')) for q in (0.24, 0.36)]
    return C
rack('bakingtray', 2); C = rack('bottomdrawer', 4)
d = BOXES['bakingtray']; key = f"{d['top']:g} {d['bottom']:g} {d['front']:g} {d['depth']:g} {d['back']:g}"; shell(key, d, CB); C = side(key, d, CB); [cyl(C, 0.03, 0.012, x, y, d['depth'] + 0.004, STEEL, 'z', 10, 0.004) for x in (-2.0, -0.3, 1.5) for y in (0.05, 2.15)]; words(C, 'LIFT HERE', 0.12, 1.2, 1.9, d['depth'] + 0.024, coat(0.5, 0.2, 0.6))
# Bookshelf: a row of spines, and one book that is leaning
C, F, b, t, z0, z1, zm, c = front('bookshelf'); w = z1 - z0; oak = grain('shelf wood', 0xcaa06a, 0.6); bl(C, F, F + 0.05, b, t, z0, z1, P(c), 0.02, 1); q = random.Random(5); inks = (0xb3261e, 0x2f5f9e, 0x2f5d43, 0xc99a2e, 0x5a3a26, 0x8a5aa8, 0x23272b, 0xd9702b)
levels = [b + 0.05 + i * (t - b - 0.1) / 3 for i in range(4)]
for y in levels: planks(C, 0.2, 0.08, w, F + 0.1, min(t - 0.04, max(b + 0.04, y)), zm, oak, 'z', 0.012)
for s in (z0 + 0.04, z1 - 0.04): planks(C, 0.2, t - b, 0.08, F + 0.1, (t + b) / 2, s, oak, 'y', 0.012)
for k in range(3):
    z = z0 + 0.1; y0 = levels[k] + 0.04
    while z < z1 - 0.3:
        d = q.uniform(0.11, 0.22); h = q.uniform(1.05, 1.5); m = P(inks[q.randrange(8)]); box(C, 0.12, h, d - 0.012, F + 0.11, y0 + h / 2, z + d / 2, m, 0.022, 2); [box(C, 0.006, 0.02, d - 0.04, F + 0.172, y0 + h * f, z + d / 2, SH(0xd9b85a), 0.001) for f in (0.14, 0.86)]; z += d
knob(C, F + 0.17, levels[2] + 1.3, z1 - 0.2, 0.08, STEEL)
# Sandcastle: printed in layers, with towers and a flag
C, F, b, t, z0, z1, zm, c = front('sandcastle'); sand = R(c); wet = R(0xcfae74); w = z1 - z0; n = 34; hh = (t - b - 0.3) / n
for i in range(n): box(C, 0.12, hh * 0.94, w - 0.02 * (i % 2), F + 0.06, b + hh * (i + 0.5), zm, sand if i % 5 else wet, 0.012)
for k in range(5): box(C, 0.14, 0.24, w / 9 * 0.95, F + 0.07, t - 0.2, z0 + w / 9 * (k * 2 + 0.5), sand, 0.014)
for s in (-1, 1): turned(C, [(0.3, 0), (0.28, 0.9), (0.33, 0.92), (0.33, 1.05)], F + 0.15, b + 0.1, zm + s * (w / 2 - 0.36), wet, 'y', 22).scale = (0.42, 1, 1)
plate(C, [(b + 0.0, zm - 0.26), (b + 0.6, zm - 0.26)] + [(b + 0.6 + math.sin(a) * 0.26, zm - math.cos(a) * 0.26) for a in [PI * i / 8 for i in range(1, 8)]] + [(b + 0.6, zm + 0.26), (b + 0.0, zm + 0.26)], [], 0.03, R(0x4a3a26), x=F + 0.135, edge=0.004, axis='x'); [cyl(C, 0.09, 0.03, F + 0.125, b + 2.0 + 0.3 * (k % 2), zm + (k - 1) * 0.5, R(0x4a3a26), 'x', 16, 0.004) for k in range(3)]; turned(C, [(0.1, 0), (0.08, 0.03), (0.001, 0.05)], F + 0.12, b + 1.35, zm, P(0xf2b9a0), 'x', 10)
knob(C, F + 0.12, t - 0.55, z1 - 0.28, 0.09, STEEL)
# Aquarium: glass at the front too, and somebody at home
def frame(C, F, b, t, z0, z1, mt, inset=0.14, thick=0.17, r=0.1): return plate(C, rr(t - b, z1 - z0, 0.05, (t + b) / 2, (z0 + z1) / 2), [rr(t - b - 2 * inset, z1 - z0 - 2 * inset, r, (t + b) / 2, (z0 + z1) / 2, 4)], thick, mt, x=F + thick / 2, edge=0.03, axis='x', seg=2)
C, F, b, t, z0, z1, zm, c = front('aquarium'); frame(C, F, b, t, z0, z1, P(c)); q = random.Random(9); quad(C, t - b - 0.3, z1 - z0 - 0.3, F + 0.004, (t + b) / 2, zm, R(0x9fd3e6), '+x')
rows = [[(F + 0.01 + 0.085 * k / 3, b + 0.16 + (0.34 + 0.1 * math.sin(j * 0.8) + 0.05 * math.sin(j * 2.1)) * (1 if k else 1.06), z0 + 0.14 + (z1 - z0 - 0.28) * j / 16) for k in range(4)] for j in range(17)]; bl(C, F + 0.005, F + 0.09, b + 0.13, b + 0.42, z0 + 0.13, z1 - 0.13, R(0xe3c48a), 0.02); [cyl(C, q.uniform(0.03, 0.07), 0.03, F + 0.09, b + 0.18 + q.uniform(0, 0.2), z0 + 0.25 + q.uniform(0, 1.8), R(q.choice((0x8b979f, 0xb98a5a, 0xd9d0ba))), 'x', 10, 0.01) for _ in range(16)]
for k, (z, h) in enumerate(((-0.8, 1.5), (-0.62, 1.0), (0.72, 1.8), (0.88, 1.2), (0.55, 0.8))): wire(C, [(F + 0.05, b + 0.4 + h * i / 7, zm + z + 0.06 * math.sin(i * 1.3 + k)) for i in range(8)], 0.035, P((0x3f7f45, 0x5f9a4a)[k % 2]), 6, 3, taper=lambda f: 1 - 0.7 * f)
def fish(C, x, y, z, k, mt, s=1): o = turned(C, [(0.001, -0.2), (0.07, -0.13), (0.1, 0.0), (0.07, 0.12), (0.03, 0.2)], x, y, z, mt, (0 if s > 0 else PI, 0, 0), 14); o.matrix_world = Matrix.Translation((x, y, z)) @ Matrix.Diagonal((0.35 * k, k, k * s, 1)); plate(C, [(y, z + s * 0.17 * k), (y + 0.12 * k, z + s * 0.33 * k), (y - 0.12 * k, z + s * 0.33 * k)][::s], [], 0.02, mt, x=x, edge=0.004, axis='x'); cyl(C, 0.016 * k, 0.01, x + 0.034 * k, y + 0.03 * k, z - s * 0.11 * k, INK, 'x', 8, 0)
fish(C, F + 0.07, 0.9, zm - 0.1, 1.5, P(0xf07a2b)); fish(C, F + 0.07, 1.7, zm + 0.35, 1.0, P(0xf0b429), -1); fish(C, F + 0.07, -0.6, zm + 0.1, 1.15, P(0xd8433a), -1); [ringy(C, r, 0.008, F + 0.06, y, zm - 0.52 + 0.05 * k, P(0xf4fbff), 'x', 14, 5) for k, (y, r) in enumerate(((1.2, 0.05), (1.5, 0.035), (1.85, 0.06), (2.1, 0.03)))]
knob(C, F + 0.165, b + 0.075, zm, 0.05, STEEL)
# Picture Frame: gilt all round, and a sheet of glass
gilt = SH(0xc99a2e); old = SH(0x9a7422)
def moulding(C, x0, x1, y0, y1, z, mt=gilt):
    for (ax, ay, bx, by) in ((x0, y0, x1, y0), (x1, y0, x1, y1), (x1, y1, x0, y1), (x0, y1, x0, y0)):
        long = math.hypot(bx - ax, by - ay); hor = abs(by - ay) < 1e-6; mx, my = (ax + bx) / 2, (ay + by) / 2
        for w_, d_, off, m in ((0.16, 0.12, 0, mt), (0.07, 0.17, 0.03, old), (0.05, 0.2, -0.045, mt)): s = -1 if (hor and my < (y0 + y1) / 2) or (not hor and mx < (x0 + x1) / 2) else 1; box(C, long + 0.14 if hor else w_, w_ if hor else long + 0.14, d_, mx + (0 if hor else s * off), my + (s * off if hor else 0), z, m, 0.02, 2)
    for x in (x0, x1):
        for y in (y0, y1): [turned(C, [(0.09, 0), (0.07, 0.03), (0.001, 0.05)], x + math.cos(a) * 0.05, y + math.sin(a) * 0.05, z + 0.08, mt, 'z', 10) for a in [TAU * k / 5 for k in range(5)]]
d = BOXES['pictureframe']; C = shell('pictureframe', d, P(d['color'])); moulding(C, -2.6, d['front'] + 0.02, d['bottom'] - 0.02, d['top'] + 0.02, d['depth'] - 0.1)
C = side('pictureframe', d, P(d['color'])); plate(C, rr(2.6, 2.6, 0.02, (d['front'] - 2.55) / 2, (d['top'] + d['bottom']) / 2), [], 0.012, R(0x8fc0d4), z=d['depth'] + 0.03, edge=0.002); mx, my = (d['front'] - 2.55) / 2, (d['top'] + d['bottom']) / 2; zf = d['depth'] + 0.038  # a landscape, for when it is shut
plate(C, [(mx - 1.3, my - 1.3), (mx + 1.3, my - 1.3), (mx + 1.3, my - 0.2), (mx + 0.7, my + 0.1), (mx + 0.1, my - 0.25), (mx - 0.6, my + 0.15), (mx - 1.3, my - 0.15)], [], 0.008, R(0x5f8f4a), z=zf, edge=0.001); plate(C, [(mx - 1.3, my - 1.3), (mx + 1.3, my - 1.3), (mx + 1.3, my - 0.75), (mx + 0.2, my - 0.5), (mx - 1.3, my - 0.8)], [], 0.01, R(0x3f6f35), z=zf + 0.004, edge=0.001); plate(C, circ(0.22, mx + 0.75, my + 0.75, 24), [], 0.008, R(0xf6d98a), z=zf, edge=0.001); [plate(C, [(mx - 0.5 + k * 0.32 - 0.1, my - 0.62), (mx - 0.5 + k * 0.32 + 0.1, my - 0.62), (mx - 0.5 + k * 0.32, my - 0.1)], [], 0.008, R(0x28502a), z=zf + 0.012, edge=0.001) for k in range(3)]
C, F, b, t, z0, z1, zm, c = front('pictureframe'); bl(C, F, F + 0.08, b, t, z0, z1, P(c), 0.03, 2); [box(C, 0.02, t - b - 0.3, 0.03, F + 0.085, (t + b) / 2, zm + s * 0.42, gilt, 0.006) for s in (-1, 1)]; plate(C, rr(0.3, 0.6, 0.03, b + 0.5, zm), [], 0.02, gilt, x=F + 0.09, edge=0.005, axis='x'); words(C, 'UNTITLED', 0.1, F + 0.101, b + 0.5, zm, R(0x3a2a10), '+x', 0.001, -HALF); knob(C, F + 0.08, t - 0.4, zm, 0.1, STEEL)
# Bandstand: a roof, columns and a rail
C, F, b, t, z0, z1, zm, c = front('bandstand'); green = P(c); cream = P(0xf2ead6); w = z1 - z0; bl(C, F, F + 0.05, b, t, z0, z1, green, 0.02, 1); quad(C, t - b - 1.2, w - 0.24, F + 0.052, (t + b) / 2 - 0.15, zm, R(0x9fc0b0), '+x')
bl(C, F, F + 0.24, b, b + 0.34, z0, z1, cream, 0.03); bl(C, F, F + 0.22, b + 0.34, b + 0.44, z0 + 0.04, z1 - 0.04, green, 0.02)
for k in range(5): z = z0 + 0.16 + (w - 0.32) * k / 4; turned(C, [(0.075, 0), (0.075, 0.06), (0.05, 0.1), (0.045, t - b - 1.35), (0.08, t - b - 1.28), (0.08, t - b - 1.2)], F + 0.14, b + 0.44, z, cream, 'y', 14)
times(box(C, 0.025, 0.42, 0.025, F + 0.14, b + 0.65, z0 + 0.12, cream, 0.004), 21, 0, 0, (w - 0.24) / 20); box(C, 0.05, 0.04, w - 0.1, F + 0.14, b + 0.88, zm, cream, 0.01)
plate(C, [(t - 0.78, z0 + 0.0), (t - 0.78, z1), (t - 0.6, z1), (t - 0.1, zm + 0.16), (t + 0.03, zm + 0.05), (t + 0.03, zm - 0.05), (t - 0.1, zm - 0.16), (t - 0.6, z0)][::-1], [], 0.2, green, x=F + 0.12, edge=0.02, axis='x', seg=1); [cyl(C, 0.05, 0.22, F + 0.125, t - 0.79, z0 + 0.1 + (w - 0.2) * i / 9, cream, 'x', 12, 0.01) for i in range(10)]; knob(C, F + 0.225, t - 0.42, zm, 0.1, SH(0xc99a2e))
# Goldfish Bowl: one bent sheet of glass
C, F, b, t, z0, z1, zm, c = front('goldfish'); m = P(c); w = z1 - z0; bl(C, F, F + 0.2, b, b + 0.16, z0, z1, m, 0.04); bl(C, F, F + 0.2, t - 0.16, t, z0, z1, m, 0.04); quad(C, t - b - 0.3, w - 0.06, F + 0.004, (t + b) / 2, zm, R(0xb9dcea), '+x')
arc = [(0.17 * math.sin(PI * i / 14) ** 0.6, z0 + 0.03 + (w - 0.06) * i / 14) for i in range(15)]; grid(C, [[(F + 0.03 + a, y, z) for a, z in arc] for y in (b + 0.15, t - 0.15)], clear(0xdff2f8, 0.2), flip=True)
fish(C, F + 0.08, 0.5, zm, 2.3, P(0xf07a2b)); bl(C, F + 0.005, F + 0.12, b + 0.15, b + 0.36, z0 + 0.1, z1 - 0.1, R(0x7fb2c9), 0.03); [ringy(C, r, 0.01, F + 0.07, y, zm - 0.62, P(0xf4fbff), 'x', 16, 5) for y, r in ((0.9, 0.07), (1.3, 0.05), (1.65, 0.09))]; knob(C, F + 0.2, b + 0.08, zm, 0.055, SH(0xe2683c))
plate(C, [(b + 0.34, zm + 0.3), (b + 1.0, zm + 0.3), (b + 1.0, zm + 0.4), (b + 0.9, zm + 0.4), (b + 0.9, zm + 0.5), (b + 1.0, zm + 0.5), (b + 1.0, zm + 0.6), (b + 0.9, zm + 0.6), (b + 0.9, zm + 0.7), (b + 1.0, zm + 0.7), (b + 1.0, zm + 0.8), (b + 0.34, zm + 0.8)][::-1], [], 0.06, R(0x8b979f), x=F + 0.06, edge=0.01, axis='x')
# Windmill: four sails over two very large fans
C, F, b, t, z0, z1, zm, c = front('windmill'); m = P(c); w = z1 - z0; ys = (b + (t - b) * 0.27, b + (t - b) * 0.73); r = min(w / 2 - 0.1, (t - b) / 4 - 0.1)
plate(C, rr(t - b, w, 0.05, (t + b) / 2, zm), [circ(r, y, zm, 44) for y in ys], 0.12, m, x=F + 0.06, edge=0.025, axis='x', seg=2); quad(C, t - b - 0.1, w - 0.1, F + 0.006, (t + b) / 2, zm, R(0x15181b), '+x')
for y in ys:
    for k in range(9): a = TAU * k / 9; o = box(C, 0.02, r * 0.78, 0.34, F + 0.045, 0, 0, P(0x9aa4ab), 0.008); o.matrix_world = Matrix.Translation((F + 0.06, y, zm)) @ Matrix.Rotation(a, 4, "X") @ Matrix.Translation((0, r * 0.55, 0)) @ Matrix.Rotation(0.25, 4, "Y")
    turned(C, [(r * 0.24, 0), (r * 0.22, 0.05), (0.001, 0.06)], F + 0.04, y, zm, P(0x59636b), 'x', 24); [ringy(C, r * f, 0.011, F + 0.115, y, zm, SH(0xaeb8bf), 'x', 44, 5) for f in (0.35, 0.62, 0.88)]
red = P(0xb3261e); y = (ys[0] + ys[1]) / 2; oak = grain('sail wood', 0x8a5a34, 0.6)
for k in range(4):
    a = PI / 4 + k * HALF; T = Matrix.Translation((F + 0.17, y, zm)) @ Matrix.Rotation(a, 4, 'X')
    o = box(C, 0.05, 1.28, 0.06, 0, 0, 0, oak, 0.01); o.matrix_world = T @ Matrix.Translation((0, 0.64, 0)); o = box(C, 0.02, 0.85, 0.32, 0, 0, 0, cream, 0.004); o.matrix_world = T @ Matrix.Translation((0.01, 0.83, 0.19)); [setattr(box(C, 0.03, 0.02, 0.33, 0, 0, 0, red, 0.003), 'matrix_world', T @ Matrix.Translation((0.014, 0.44 + i * 0.195, 0.19))) for i in range(5)]
cyl(C, 0.13, 0.1, F + 0.2, y, zm, red, 'x', 20, 0.02); knob(C, F + 0.12, b + 0.14, z1 - 0.16, 0.08, STEEL)
# Backstairs: a flight of steps up the front, and a lamp at the top
C, F, b, t, z0, z1, zm, c = front('backstairs'); m = P(c); bl(C, F, F + 0.07, b, t, z0, z1, m, 0.03); n = 12; w = z1 - z0
for i in range(n): f_ = i / (n - 1); bl(C, F + 0.06, F + 0.23 - 0.12 * f_, b + 0.3 + i * (t - b - 1.1) / n, b + 0.3 + (i + 0.82) * (t - b - 1.1) / n, z0 + 0.22 + f_ * 0.18, z1 - 0.22 - f_ * 0.18, m, 0.018)
oak = grain('stair wood', 0xa8703c, 0.5); [planks(C, 0.05, t - b - 0.8, 0.06, F + 0.19, (b + t) / 2 - 0.15, zm + s * (w / 2 - 0.14), oak, 'y', 0.02) for s in (-1, 1)]; turned(C, [(0.13, 0), (0.14, 0.03), (0.1, 0.1), (0.001, 0.12)], F + 0.07, t - 0.42, zm, col(0xffe0a0, 0.3), 'x', 24); knob(C, F + 0.07, t - 0.2, z1 - 0.3, 0.09, STEEL)
# Larder: a pantry door with wire mesh above, and the drawers left open below
C, F, b, t, z0, z1, zm, c = front('larder'); m = P(c); oak = grain('larder wood', 0xb98652, 0.55); w = z1 - z0; cutoff = BOXES['larder']['bottom'] + 1.62
bl(C, F, F + 0.05, cutoff, t, z0, z1, m, 0.02); [planks(C, 0.08, 0.2, w - 0.02, F + 0.08, yy, zm, oak, 'z', 0.02) for yy in (t - 0.12, cutoff + 0.12)]; [planks(C, 0.08, t - cutoff - 0.4, 0.2, F + 0.08, (t + cutoff) / 2, zm + s * (w / 2 - 0.11), oak, 'y', 0.02) for s in (-1, 1)]
quad(C, t - cutoff - 0.4, w - 0.4, F + 0.052, (t + cutoff) / 2, zm, INK, '+x'); [box(C, 0.012, 0.012, w - 0.4, F + 0.07, cutoff + 0.28 + i * 0.13, zm, STEEL, 0) for i in range(int((t - cutoff - 0.5) / 0.13))]; [box(C, 0.012, t - cutoff - 0.44, 0.012, F + 0.074, (t + cutoff) / 2, z0 + 0.26 + i * 0.13, STEEL, 0) for i in range(int((w - 0.44) / 0.13))]
knob(C, F + 0.12, (t + cutoff) / 2, z1 - 0.12, 0.07, SH(0xc99a2e)); [bl(C, F, F + 0.05, b, cutoff, za, zb, m, 0.012) for za, zb in ((z0, -0.56), (0.56, z1))]; bl(C, F, F + 0.05, b, BOXES['larder']['bottom'] + 0.08, z0, z1, m, 0.012); knob(C, F + 0.05, b + 0.5, z1 - 0.3, 0.09, STEEL)
# Filing Cabinet: a rail round four drawers, and a card with the alphabet
d = BOXES['filing']; shell('filing', d, CB); side('filing', d, CB)
C, F, b, t, z0, z1, zm, c = front('filing'); m = P(c); [bl(C, F, F + 0.05, b, t, za, zb, m, 0.015) for za, zb in ((z0, -0.54), (0.54, z1))]; ys_ = [d['bottom'] + 0.45 + 0.78 * i for i in range(4)]
for lo, hi_ in zip([b] + [y + 0.18 for y in ys_], [y - 0.18 for y in ys_] + [t]): bl(C, F, F + 0.05, lo, hi_, -0.56, 0.56, m, 0.008)
for i, (y, s) in enumerate(zip(ys_[::-1], ('A-F', 'G-L', 'M-R', 'S-Z'))): box(C, 0.02, 0.15, 0.42, F + 0.06, y + 0.29, 0, SH(0xc99a2e), 0.008); quad(C, 0.11, 0.36, F + 0.0712, y + 0.29, 0, PAPER, '+x'); words(C, s, 0.1, F + 0.072, y + 0.29, 0, R(0x3a3a38), '+x', 0.001, 0)
knob(C, F + 0.05, b + 0.16, z1 - 0.2, 0.07, STEEL)
# Dumb Waiter: a hatch in a hotel kitchen, with a rope and a bell
C, F, b, t, z0, z1, zm, c = front('waiter'); m = SH(0x8b979f); w = z1 - z0; cutoff = BOXES['waiter']['bottom'] + 1.62; bl(C, F, F + 0.05, cutoff, t, z0, z1, m, 0.012); [bl(C, F, F + 0.05, b, cutoff, za, zb, m, 0.012) for za, zb in ((z0, -0.56), (0.56, z1))]; bl(C, F, F + 0.05, b, BOXES['waiter']['bottom'] + 0.08, z0, z1, m, 0.012)
bl(C, F + 0.05, F + 0.09, cutoff + 0.3, t - 0.5, z0 + 0.3, z1 - 0.5, D(0x4a5157), 0.012); [box(C, 0.02, 0.03, w - 0.95, F + 0.1, cutoff + 0.45 + i * 0.16, zm - 0.1, INK, 0.006) for i in range(int((t - cutoff - 1.0) / 0.16))]; [box(C, 0.14, 0.08, 0.3, F + 0.12, cutoff + 0.38, zm - 0.1 + s * 0.4, SH(0xc9d1d6), 0.02, 2) for s in (-1, 1)]
wire(C, [(F + 0.1, t - 0.12, z1 - 0.22), (F + 0.13, (t + cutoff) / 2, z1 - 0.21), (F + 0.1, cutoff + 0.2, z1 - 0.22)], 0.03, R(0xc9a56a), 7, 4); turned(C, [(0.13, 0), (0.12, 0.02), (0.1, 0.09), (0.03, 0.12), (0.001, 0.13)], F + 0.05, t - 0.24, zm - 0.1, SH(0xc99a2e), 'x', 24); knob(C, F + 0.05, t - 0.24, zm + 0.3, 0.08, STEEL)
