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
