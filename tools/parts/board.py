# Motherboards, in millimetres from their top left corner. What every board has is a kit; the metal is different for each design.
FORM = {'ATX': (244, 304.8), 'mATX': (244, 244), 'ITX': (170, 170)}; LEFT, TOP = -2.44, 1.96
def bk(C, x0, y0, x1, y1, h, mt, lift=0, edge=0.01, seg=1, down=0.0): return box(C, mm(x1 - x0), mm(y1 - y0), mm(h) + down, mm((x0 + x1) / 2), -mm((y0 + y1) / 2), mm(lift + h / 2) - down / 2, mt, edge, seg)
def can(C, x, y, r, h, mt, sides=14, edge=0.008): return cyl(C, mm(r), mm(h), mm(x), -mm(y), mm(h / 2), mt, sides=sides, edge=edge)
def mark(C, x, y, w, h, z, mt): return quad(C, mm(w), mm(h), mm(x), -mm(y), mm(z), mt)
for size, (w, tall) in FORM.items():
    C = thing(f'pcb {size}'); b = BOARDS[size]; spots = [(b['at'][0] + s[0] - LEFT, b['at'][1] + s[1] - TOP) for s in b['screws']]; W, H = mm(w), mm(tall)
    o = plate(C, rr(W, H, 0.03, W / 2, -H / 2), [circ(0.024, x, y, 10) for x, y in spots], 0.05, skin(0.5, 0.08), z=-0.03, edge=0.003); uv = o.data.uv_layers.new(name='UVMap')
    for l in o.data.loops: v = o.data.vertices[l.vertex_index].co; uv.data[l.index].uv = (v.x / W, 1 + v.y / H)
    for x, y in spots: plate(C, circ(0.05, x, y, 14), [circ(0.026, x, y, 10)], 0.004, SH(0xd9b85a), z=-0.0035, edge=0)
CANM = SH(0xb6bfc5)
for n in (5, 4):  # the cans of the sockets at the back
    C = thing(f'io {n}')
    for i, (y0, y1) in enumerate(((8, 34), (40, 66), (72, 96), (104, 126), (132, 152))[:n]):
        last = i == n - 1; h = 26; bk(C, -4, y0, 24, y1, h, P(0x15181b) if last else CANM, edge=0.02 if not last else 0.03)
        if last:  # sound: three rings one above the other
            for k, c in enumerate((0x43d17c, 0x3f9bd8, 0xf08fb4)): cyl(C, 0.045, 0.03, mm(-4.4), -mm((y0 + y1) / 2), mm(5 + k * 8), P(c), '-x', 14)
            continue
        ym = (y0 + y1) / 2; [bk(C, 2, y - 0.4, 22, y + 0.4, 0.5, D(0x59636b), lift=h, edge=0) for y in (ym,)]; [bk(C, 8, y - 1.6, 15, y + 1.6, 0.5, SH(0xd9dfe3), lift=h, edge=0.002) for y in (y0 + 6, y1 - 6)]; [bk(C, 23.6, ym + s * 6 - 1.5, 24.6, ym + s * 6 + 1.5, 9, SH(0xd9dfe3), lift=6, edge=0.002) for s in (-1, 1)]
        for k in range(2): bk(C, -4.6, y0 + 3, -3.8, y1 - 3, 7, BLACK, lift=3 + k * 11, edge=0); bk(C, -5, y0 + 5, -3.9, y1 - 5, 2, P((0x1f55c8, 0xb3261e, 0x59636b, 0x1f55c8)[i]), lift=6 + k * 11, edge=0)
def socket(C, kind, x0, y0, x1, y1):
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; frame = SH(0xaeb8bf); w, h = x1 - x0, y1 - y0
    if kind in ('F3', 'A1'): bk(C, 82, 36, 171, 137, 5, D(0x5b636a), edge=0.02); bk(C, 90, 44, 163, 129, 5.8, CP, edge=0.01); [can(C, x, y, 3.4, 7, SH(0xc9d1d6), 6) for x in (86.5, 166.5) for y in (41, 86.5, 132)]; ax, ay, bx, by = 92, 46, 161, 127
    else:
        plate(C, rr(mm(w), mm(h), 0.04, mm(cx), -mm(cy)), [rr(mm(w - 13), mm(h - 19), 0.02, mm(cx), -mm(cy))], mm(4), frame, z=mm(2), edge=0.008); bk(C, x0 + 6, y0 + 8, x1 - 6, y1 - 8, 5, CP, edge=0.008); ax, ay, bx, by = x0 + 11, y0 + 15, x1 - 11, y1 - 15
        [can(C, x, y, 2.4, 5.2, SH(0x8b979f), 8) for x, y in ((x0 + 5, y0 + 4.5), (x1 - 5, y0 + 4.5), (cx, y1 - 4.5))]
        L = lambda x, y, z: (mm(x), -mm(y), mm(z)); wire(C, [L(x1 - 5, y0 + 4, 5.6), L(x1 + 2, y0 + 4, 5.6), L(x1 + 3, y0 + 6, 5.6), L(x1 + 3, cy, 5.6), L(x1 + 3, y1 - 13, 5.6), L(x1 + 4, y1 - 11, 6), L(x1 + 7.4, y1 - 10, 6.4), L(x1 + 7.4, y1 - 3, 6.4)], mm(0.95), SH(0xd5dde2), sides=6, steps=3); bk(C, x1 + 1.4, y1 - 22, x1 + 5, y1 - 18, 5, frame, edge=0.006)
    gold = SH(0xa98f4e); z = 5.9; step = 2.6
    if kind == 'E1':  # holes in white plastic
        n = int((bx - ax + 8) / step); m = int((by - ay + 8) / step); [times(mark(C, ax - 4 + step / 2, ay - 4 + step * (j + 0.5), 1.1, 1.1, 5.1, BLACK), n, mm(step)) for j in range(m) if True]
    else:
        n = int((bx - ax) / step); m = int((by - ay) / step); bk(C, ax - 0.8, ay - 0.8, bx + 0.8, by + 0.8, 5.5, D(0x59512f), edge=0.002); lift = 5.6 if kind not in ('F3', 'A1') else 5.85
        [times(mark(C, ax + step / 2 + (j % 2) * 0.5, ay + step * (j + 0.5), 1.5, 0.9, lift, gold), n, mm(step)) for j in range(m) if kind not in ('F3', 'A1') or j % 2 == 0]
for kind in ('E1', 'V2', 'K1', 'F3', 'A1'): socket(thing(f'socket {kind}'), kind, 96, 50, 157, 123)
for kind in ('E1', 'V2', 'K1'): socket(thing(f'socket {kind} ITX'), kind, 47, 52, 109, 116)
C = thing('stages'); SM = SH(0xcfd6da)  # chokes and cans, which show wherever there is no metal over them
for x, y, n, dx, dy in ((83.5, 49.5, 9, 0, 8.6), (96, 40.5, 7, 9.4, 0)):
    times(bk(C, x - 3.6, y - 3.6, x + 3.6, y + 3.6, 7, coat(0.6, 0.2), edge=0.014, seg=1), n, mm(dx), -mm(dy)); times(mark(C, x, y, 3.6, 1.4, 7.15, R(0xe9ecee)), n, mm(dx), -mm(dy)); q = x == 83.5
    if q: times(can(C, 92, 49.5, 3, 8, SM, 12), n, 0, -mm(dy)); times(plate(C, [(mm(92) + math.cos(a) * mm(2.7), -mm(49.5) + math.sin(a) * mm(2.7)) for a in [PI * k / 6 for k in range(7)]], [], 0.003, R(0x2a3a5a), z=mm(8) + 0.001, edge=0), n, 0, -mm(dy)); times(bk(C, 74.5, 47, 78.5, 52, 1.4, P(0x15181b), edge=0.002), n, 0, -mm(dy))
C = thing('dimm')
plate(C, rr(mm(6.8), mm(145), 0.012, 0, -mm(85.5)), [rr(mm(1.7), mm(131), 0.004, 0, -mm(85.5), 1)], mm(7), CP, z=mm(3.5), edge=0.006); quad(C, mm(1.8), mm(131), 0, -mm(85.5), mm(1), BLACK)
for s in (-1, 1): times(quad(C, 0.004, 0.012, s * mm(0.65), -mm(22), mm(5.4), GOLD), 60, 0, -mm(2.15))
C = thing('dimm latches')
for y, s in ((15, 1), (157, -1)): plate(C, [(-mm(3.2), -mm(3)), (mm(3.2), -mm(3)), (mm(3.2), mm(3)), (-mm(3.2), mm(3))], [], mm(12), CP, y=-mm(y), z=mm(6), edge=0.012, seg=1); box(C, mm(4.4), mm(2), mm(1.6), 0, -mm(y - s * 2.6), mm(12.2), CP, 0.004)
C = thing('dimm steel')
for s in (-1, 1): bk(C, s * 3.55 - 0.3, 17, s * 3.55 + 0.3, 154, 7.6, SH(0xc9d1d6), edge=0.002)
for name, cols, deep in (('24', 2, 12), ('8', 4, 2)):  # power plugs: a comb of square holes, with a clip
    C = thing(f'plug {name}'); w, h = (11, 51) if name == '24' else (18, 10); y0 = 45 if name == '24' else 3
    nx, ny = (2, 12) if name == '24' else (4, 2); px, py = (4.4, 4.1) if name == '24' else (4.2, 4.2); cx, cy = w / 2, y0 + h / 2
    plate(C, rr(mm(w), mm(h), 0.012, mm(cx), -mm(cy)), [rr(mm(3), mm(3), 0.005, mm(cx + (i - (nx - 1) / 2) * px), -mm(cy + (j - (ny - 1) / 2) * py), 1) for i in range(nx) for j in range(ny)], mm(13), CP, z=mm(6.5), edge=0.006); quad(C, mm(w - 1.5), mm(h - 1.5), mm(cx), -mm(cy), mm(9), BLACK)
    bk(C, *((w, cy - 3, w + 1.6, cy + 3) if name == '24' else (cx - 3, y0 + h, cx + 3, y0 + h + 1.4)), 11, CP, edge=0.004)
for name, l in (('16', 89), ('1', 25)):  # card slots, with their middle at y = 0
    C = thing(f'slot {name}'); plate(C, rr(mm(l), mm(7.4), 0.01, mm(42 + l / 2), 0), [rr(mm(a), mm(1.8), 0.004, mm(b), 0, 1) for a, b in (((11, 49.5), (l - 16.5, 42 + (l + 13.5) / 2)) if l > 30 else ((9, 48.3), (12, 60)))], mm(11), CP, z=mm(5.5), edge=0.006); quad(C, mm(l - 3), mm(2), mm(42 + l / 2), 0, mm(3), BLACK)
    for s in (-1, 1): times(quad(C, 0.008, 0.005, mm(46), s * mm(0.55), mm(9.5), GOLD), int((l - 5) / 1.6), mm(1.6))
    plate(C, rr(mm(6), mm(6), 0.01, mm(45 + l), 0), [], mm(9), CP, z=mm(4.5), edge=0.008); l > 30 and box(C, mm(3), mm(9), mm(2), mm(46.5 + l), 0, mm(9), CP, 0.006)
C = thing('slot steel'); plate(C, rr(mm(91), mm(9.6), 0.014, mm(86.5), 0), [rr(mm(88), mm(7.3), 0.008, mm(86.5), 0, 1)], mm(9), SH(0xc9d1d6), z=mm(4.5), edge=0.004); [bk(C, 50 + k * 18, s * 4.8 - 0.35, 56 + k * 18, s * 4.8 + 0.35, 1.2, SH(0x8b979f), lift=4, edge=0) for k in range(5) for s in (-1, 1)]
C = thing('drive socket'); plate(C, [(0, 0), (mm(5.5), 0), (mm(5.5), -mm(22)), (0, -mm(22))], [], mm(6), P(0x15181b), z=mm(3), edge=0.01); times(quad(C, mm(1.6), 0.005, mm(4.6), -mm(2), mm(6.1), GOLD), 24, 0, -mm(0.78))
C = thing('battery'); plate(C, circ(mm(11.4), n=24), [circ(mm(10.1), n=24)], mm(4), P(0x15181b), z=mm(2), edge=0.006); turned(C, [(mm(10), 0), (mm(10), mm(4.4)), (mm(9.4), mm(5)), (0.01, mm(5))], 0, 0, 0, SH(0xd9dfe3), sides=28); plate(C, [(-0.035, 0.008), (-0.035, -0.008), (0.035, -0.008), (0.035, 0.008)], [], 0.003, SH(0x9aa4ab), z=mm(5) + 0.0015, edge=0); plate(C, [(-0.008, 0.035), (-0.008, -0.035), (0.008, -0.035), (0.008, 0.035)], [], 0.003, SH(0x9aa4ab), z=mm(5) + 0.001, edge=0); bk(C, -3, 9, 3, 12, 6, SH(0xc9d1d6), edge=0.006)
C = thing('sound caps')
for i in range(4): x, y = 20 + i * 5.4, 285 - (i % 2) * 5; can(C, x, y, 2.6, 9, CP, 14); plate(C, circ(mm(2.1), mm(x), -mm(y), 12), [], 0.003, SH(0xcfd6da), z=mm(9) + 0.001, edge=0)
bk(C, 30, 262, 38, 270, 1.6, P(0x15181b), edge=0.003); times(bk(C, 31, 261, 31.6, 262, 0.6, SH(0xc9d1d6), edge=0), 11, mm(0.62)); times(bk(C, 31, 270, 31.6, 271, 0.6, SH(0xc9d1d6), edge=0), 11, mm(0.62))
C = thing('pins'); plate(C, rr(mm(14), mm(5), 0.006, mm(7), -mm(2.5)), [], mm(2.6), CP, z=mm(1.3), edge=0.004); [times(box(C, 0.007, 0.007, mm(9), mm(1.7), -mm(y), mm(6.4), GOLD, 0), 5, mm(2.65)) for y in (1.35, 3.65)]
C = thing('cage'); plate(C, rr(mm(14), mm(5), 0.006, mm(7), -mm(2.5)), [rr(mm(12.4), mm(3.6), 0.003, mm(7), -mm(2.5), 1)], mm(8), CP, z=mm(4), edge=0.004); quad(C, mm(12.4), mm(3.6), mm(7), -mm(2.5), mm(1), BLACK); [times(box(C, 0.007, 0.007, mm(6.5), mm(2.4), -mm(y), mm(3.4), GOLD, 0), 9, mm(1.15)) for y in (1.7, 3.3)]
C = thing('sata')
bk(C, 0, 0, 15, 12, 9, CP, edge=0.01); [(bk(C, 14.6, 1.6, 15.2, 10.4, 2.6, BLACK, lift=1 + k * 4, edge=0), bk(C, 14.8, 2.6, 15.3, 8.6, 0.6, GOLD, lift=2 + k * 4, edge=0)) for k in range(2)]; bk(C, 3, 4, 9, 8, 0.4, coat(0.5, 0, 0.7), lift=9, edge=0)
C = thing('light plug'); bk(C, 0, 0, 6, 1.2, 7, CP, edge=0.003); bk(C, 0, 0, 6, 5, 2.4, CP, edge=0.003); times(box(C, 0.007, 0.007, mm(7), mm(1.3), -mm(3), mm(3.5), GOLD, 0), 3, mm(1.7))
C = thing('chips')
for x, y, w, h in ((29, 172, 7, 7), (29, 196, 5, 9), (146, 200, 9, 9), (150, 183, 4, 4)): bk(C, x, y, x + w, y + h, 1.4, P(0x15181b), edge=0.003); mark(C, x + w / 2 - 0.6, y + h * 0.4, w * 0.6, 0.7, 1.55, R(0x7a858c)); [times(bk(C, x + 0.5, y + k, x + 1, y + k + 0.8, 0.5, SH(0xc9d1d6), edge=0), int(w / 0.95), mm(0.95)) for k in (-0.8, h)]
for x, y, n in ((40, 178.0, 8), (146, 216, 6), (150, 238, 7), (24, 212, 5)): times(bk(C, x, y, x + 1.1, y + 2, 1, P(0xb59b6c), edge=0), n, mm(2.4))

# ---- The metal ----
def sink(C, x0, y0, x1, y1, h, mt, n, gap=1.8, low=0.45):  # fins on a foot
    bk(C, x0, y0, x1, y1, h * low, mt, edge=0.012); long = y1 - y0 > x1 - x0; size = ((y1 - y0) if long else (x1 - x0)) / n
    o = bk(C, x0, y0, x1, y0 + size - gap, h, mt, edge=0.016) if long else bk(C, x0, y0, x0 + size - gap, y1, h, mt, edge=0.016); size_ = size + gap / n * 0; times(o, n, 0 if long else mm(size + gap / (n)), -mm(size + gap / n) if long else 0)
def around(C, x0, y0, x1, y1, h, mt, tall): [bk(C, a, b, c, min(d, tall), h, mt, edge=0.014) for a, b, c, d in ((x0, y0, 49, y1), (138, y0, x1, y1), (49, y0, 138, 151))]  # open over the drive, so that it can be seen
def columns(C, x0, y0, x1, y1, h, mt, r=5.2, seed=1, low=0.72):  # basalt grows in six-sided columns
    q = random.Random(seed); bk(C, x0, y0, x1, y1, h * low * 0.8, mt, edge=0.01); dx, dy = r * 1.5, r * math.sqrt(3); a = int((x1 - x0 - r * 0.6) / dx); b = int((y1 - y0) / dy)
    mx = (x1 - x0 - (a - 1) * dx) / 2; my = (y1 - y0 - (b - 0.5) * dy) / 2 + dy * 0.0
    for i in range(a):
        for j in range(b):
            x, y = x0 + mx + i * dx, y0 + my + (j + (i % 2) * 0.5 + 0.0) * dy + dy * 0.0
            if y0 + r * 0.7 < y < y1 - r * 0.7: hh = h * (1 if q.random() < 0.25 else q.uniform(low, 0.97)); put(plate(C, circ(mm(r * 0.95), n=6), [], mm(hh), mt, edge=0.012), mm(x), -mm(y), mm(hh / 2))
def strata(C, x0, y0, x1, y1, h, mt, layers, seed=2):  # slate splits into sheets
    q = random.Random(seed)
    for k in range(layers): a = [q.uniform(0, 2.2) for _ in range(4)]; bk(C, x0 + a[0], y0 + a[1], x1 - a[2], y1 - a[3], h / layers - 0.7 if k < layers - 1 else h / layers, mt, lift=h / layers * k, edge=0.01)
    bk(C, x0 + 2.4, y0 + 2.4, x1 - 2.4, y1 - 2.4, h * 0.92, D(0x15181b), edge=0)
def wooden(C, x0, y0, x1, y1, h, lift):
    o = bk(C, x0, y0, x1, y1, h, grain('board wood', 0xc9a77c, 0.7), lift=lift, edge=0.006); uv = o.data.uv_layers.new(name='UVMap'); long = (y1 - y0) > (x1 - x0)
    for l in o.data.loops: v = o.matrix_world @ o.data.vertices[l.vertex_index].co; uv.data[l.index].uv = ((v.y, v.x) if long else (v.x, v.y)); uv.data[l.index].uv /= 1.5
def emblem(C, pts, x, y, k, z, mt, deep=0.6): plate(C, [(mm(x + a * k), -mm(y - b * k)) for a, b in pts], [], mm(deep), mt, z=mm(z + deep / 2), edge=0.003)
ARROW = [(0, 1), (-0.2, 0.45), (-0.5, -0.35), (-0.36, -0.5), (-0.17, -0.42), (-0.2, -0.95), (0.2, -0.95), (0.17, -0.42), (0.36, -0.5), (0.5, -0.35), (0.2, 0.45)]; ANVIL = [(-1, 0.5), (-0.4, 0.45), (-0.4, 0.6), (0.9, 0.6), (0.9, 0.3), (0.4, 0.1), (0.25, -0.2), (0.6, -0.5), (0.6, -0.65), (-0.5, -0.65), (-0.5, -0.5), (-0.15, -0.2), (-0.35, 0.1), (-0.75, 0.25)]
PALE = lambda c: col(c, 0.5, 0.3); TAN = col(0xa58d63, 0.6, 0.2); TEAL = P(0x27b7ac)
def metal(art, size):
    C = thing(f'metal {art} {size}'); tall = FORM[size][1]; big = size == 'ATX'
    if art == 'moss': sink(C, 188, 196, 216, 224, 14, SH(0x9aa4ab), 6)
    if art == 'slate': strata(C, 50, 46, 74, 130, 22, D(0x4a5157), 5); strata(C, 186, 192, 220, 226, 10, D(0x2c3136), 3, 5)
    if art == 'slatepro':
        k = D(0x4d4e4a); strata(C, 46, 44, 77, 136, 28, k, 6); strata(C, 80, 3, 156, 33, 28, k, 6, 7); bk(C, 47, 14, 78, 42, 27, TAN, edge=0.03, seg=2); [bk(C, 52, 19 + i * 5, 73, 20 + i * 5, 0.4, D(0x3a3a37), lift=27, edge=0) for i in range(4)]
        bk(C, 180, 170, 226, 244, 9, k, edge=0.03, seg=2); bk(C, 184, 176, 222, 190, 10, TAN, edge=0.01); [bk(C, 188, 200 + i * 7, 218, 202 + i * 7, 0.6, D(0x3a3a37), lift=9, edge=0) for i in range(5)]; around(C, 28, 147, 150, 172, 8, D(0x3a3a37), tall)
        for x, y, h in ((50, 20, 30), (150, 8, 30), (184, 238, 11), (222, 238, 11), (32, 154, 11), (146, 154, 11)): can(C, x, y, 2.8, h, SH(0xc9b88f), 6, 0.006)
    if art == 'flint':
        k = D(0x5b636a); dark = D(0x24282c); bk(C, -3, 2, 46, 154, 30, dark, edge=0.09, seg=1); [bk(C, 50, y0, 76, y1, h, k, edge=0.07, seg=1) for y0, y1, h in ((18, 47, 26), (49, 78, 24), (80, 110, 26), (112, 142, 23))]; [bk(C, x0, 3, x1, 32, h, k, edge=0.07, seg=1) for x0, x1, h in ((78, 103, 24), (105, 131, 26), (133, 156, 23))]  # knapped into facets
        bk(C, 182, 170, 226, 236 if not big else 244, 8, k, edge=0.05, seg=1); emblem(C, ARROW, 204, 203, 18, 8, TEAL); around(C, 26, 147, 152, 172, 8, k, tall); o = box(C, mm(34), mm(3), mm(1), mm(20), -mm(58), mm(30.4), TEAL, 0.004, rot=(0, 0, 0.8)); box(C, mm(20), mm(2), mm(1), mm(24), -mm(66), mm(30.4), TEAL, 0.004, rot=(0, 0, 0.8))
    if art == 'basalt':
        k = PALE(0xc9cfd3); cover = PALE(0xdfe3e5); bk(C, -3, 2, 46, 154, 30, cover, edge=0.05, seg=2); columns(C, 48, 16, 77, 144, 26, k); columns(C, 78, 2, 158, 33, 26, k, seed=4); columns(C, 180, 168, 226, 230, 8, k, seed=6, low=0.6); bk(C, 180, 231, 226, min(250, tall - 1), 8, k, edge=0.02); around(C, 24, 147, 162, 173, 8, k, tall); bk(C, 24, 194, 172, 216, 7, k, edge=0.03)
        wooden(C, 4, 20, 14, 138, 1.4, 29.6); wooden(C, 183, 233, 223, 241, 1, 8)
    if art == 'basaltpro':
        g = G(0x14161a); k = D(0x2a2e35); bk(C, -3, 1, 46, 156, 34, g, edge=0.05, seg=2); columns(C, 47, 12, 78, 146, 32, k); columns(C, 79, 1, 159, 35, 32, k, seed=4); around(C, 20, 147, 168, 174, 10, g, tall); bk(C, 20, 193, 172, 234, 9, g, edge=0.03); bk(C, 20, 252, 172, 276, 8, g, edge=0.03); bk(C, 172, 166, 226, 292, 10, g, edge=0.03); words(C, 'BASALT', 0.14, mm(96), -mm(214), mm(9.1), SH(0x8b979f))
        bk(C, 226, 104, 240, 114, 7, P(0x050607), edge=0.006); [words(C, d, 0.085, mm(x), -mm(109), mm(7.3), R(0xd8322a)) for d, x in (('A', 230.2), ('0', 236.2))]
        wire(C, [(mm(62), -mm(24), mm(31)), (mm(62), -mm(60), mm(33.4)), (mm(62), -mm(100), mm(33.4)), (mm(62), -mm(136), mm(31))], mm(2.6), COPPER, sides=8, steps=3)
    if art == 'veil':  # cloth that hangs in folds
        k = PALE(0xe6e8e7); f = PALE(0xf4f5f3); [bk(C, *q, 26, k, edge=0.05, seg=2) for q in ((-3, 0, 95, 48), (-3, 49, 77, 146), (96, 0, 160, 35))]; around(C, 14, 126, 178, 176, 9, k, tall); lows = [(14, 189, 226, 236), (14, 250, 226, 291), (178, 163, 226, 188)]; [bk(C, a, b, c, min(d, tall - 11), 9, k, edge=0.03, seg=2) for a, b, c, d in lows if b < tall - 20]
        for i in range(9): x = 4 + i * 8; wire(C, [(mm(x + 2.4 * math.sin(j * 0.9 + i * 0.5)), -mm(54 + j * 14), mm(26)) for j in range(7)], mm(1.3), f, sides=6, steps=2)
        for i in range(6 if big else 5): y = 194 + i * 7.4; wire(C, [(mm(22 + j * 24.5), -mm(y + 1.8 * math.sin(j * 0.8 + i * 0.6)), mm(9)) for j in range(9)], mm(0.9), f, sides=5, steps=2)
        words(C, 'veil', 0.2, mm(118), -mm(18), mm(26.1), R(0x8b979f))
    if art == 'wallflower':  # smooth covers, and flowers that climbed over them
        k = PALE(0xe9ece4); [bk(C, *q, 24, k, edge=0.05, seg=2) for q in ((-3, 0, 95, 48), (-3, 49, 77, 146), (96, 0, 160, 35))]; around(C, 14, 126, 178, 176, 9, k, tall); [bk(C, a, b, c, d, 9, k, edge=0.03, seg=2) for a, b, c, d in ((14, 189, 226, 236), (14, 250, 226, 291), (178, 163, 226, 188))]
        for i, (fx, fy, z) in enumerate(((18, 30, 25), (40, 66, 25), (22, 104, 25), (58, 128, 25), (60, 16, 25), (128, 18, 25), (60, 212, 10), (120, 206, 10), (190, 216, 10), (90, 270, 10), (170, 268, 10), (204, 176, 10))):
            stem = P(0x7f9a68); wire(C, [(mm(fx), -mm(fy), mm(z)), (mm(fx + 5), -mm(fy + 9), mm(z + 1.2)), (mm(fx + 2), -mm(fy + 18), mm(z))], mm(0.8), stem, 6, 4); pet = P((0xd9963c, 0xbe6e6e, 0xe0b04a)[i % 3])
            for a in [TAU * j / 5 + i for j in range(5)]: turned(C, [(0.001, -0.002), (mm(3), 0), (mm(2.6), mm(1.4)), (0.001, mm(1.8))], mm(fx + math.cos(a) * 3.6), -mm(fy + math.sin(a) * 3.6), mm(z), pet, sides=12)
            turned(C, [(mm(2), 0), (mm(1.8), mm(1.8)), (0.001, mm(2.6))], mm(fx), -mm(fy), mm(z), P(0x7a5a2a), sides=12)
    if art == 'flagstone':  # plain fins where it matters, and paving over the rest
        sink(C, 48, 16, 76, 144, 30, SH(0xaeb8bf), 16); sink(C, 80, 3, 156, 32, 30, SH(0xaeb8bf), 12); q = random.Random(4); stone = [D(k) for k in (0x6b7278, 0x7a828a, 0x59636b)]
        for i, (x0, y0, x1, y1) in enumerate(((180, 168, 203, 190), (205, 168, 226, 182), (205, 184, 226, 205), (180, 192, 203, 212), (180, 214, 212, 232), (214, 207, 226, 232))): plate(C, [(mm(a + q.uniform(-1, 1)), -mm(b + q.uniform(-1, 1))) for a, b in ((x0 + 2, y1), (x1 - 3, y1), (x1, y1 - 3), (x1, y0 + 2), (x1 - 2, y0), (x0 + 3, y0), (x0, y0 + 3), (x0, y1 - 2))], [], mm(7 + i % 3), stone[i % 3], z=mm(3.5 + (i % 3) / 2), edge=0.02, seg=2)
        bk(C, 30, 196, 52, 218, 4, P(0x15181b), edge=0.006); bk(C, 33, 199, 49, 215, 9, D(0x2f6fb0), edge=0.01); [bk(C, 33 + i * 4, 199, 35 + i * 4, 215, 12, D(0x2f6fb0), edge=0.002) for i in range(4)]; words(C, 'FLAGSTONE', 0.1, mm(110), -mm(214), mm(0.4), R(0xd9dfe3))
    if art == 'pergola':  # slats overhead, and a vine that has found them
        oak = grain('pergola wood', 0xa9774a, 0.7); [planks(C, mm(5), mm(128), mm(7), mm(50 + i * 8), -mm(80), mm(25), oak, 'y', 0.01) for i in range(4)]; [planks(C, mm(36), mm(5), mm(7), mm(62), -mm(24 + i * 37), mm(18), oak, 'x', 0.01) for i in range(4)]; [bk(C, 48 + i * 24, 20, 52 + i * 24, 24, 16, D(0x59636b), edge=0.006) for i in range(2)]; [bk(C, 48 + i * 24, 134, 52 + i * 24, 138, 16, D(0x59636b), edge=0.006) for i in range(2)]
        sink(C, 80, 3, 156, 32, 26, SH(0xaeb8bf), 12); wire(C, [(mm(48), -mm(140), mm(4)), (mm(56), -mm(118), mm(29)), (mm(72), -mm(92), mm(31)), (mm(54), -mm(66), mm(30)), (mm(70), -mm(40), mm(31))], mm(1.3), P(0x3f6f35), 6, 6)
        q = random.Random(8); [put(plate(C, [(0, -0.05), (0.035, 0), (0, 0.055), (-0.035, 0)], [], 0.006, P((0x5f9a4a, 0x4c7d43)[i % 2]), edge=0.002), mm(60 + 11 * math.sin(i * 0.9)), -mm(132 - i * 6.6), mm(31.5 + q.uniform(0, 1.5)), (0.3, 0.2, q.uniform(0, 6))) for i in range(15)]; sink(C, 188, 176, 216, 204, 12, D(0x4c7d43), 6); words(C, 'PERGOLA', 0.1, mm(110), -mm(214), mm(0.4), R(0xe9e4d8))
    if art == 'anvil':
        k = D(0x24201d); sink(C, 46, 14, 78, 146, 36, k, 14); sink(C, 80, 1, 158, 35, 36, k, 10); bk(C, 182, 176, 226, 236, 10, k, edge=0.04, seg=2); around(C, 24, 147, 152, 173, 9, k, tall)
        for y in (10, 22): wire(C, [(mm(80), -mm(y), mm(34)), (mm(92), -mm(y), mm(37)), (mm(120), -mm(y), mm(37)), (mm(148), -mm(y), mm(37)), (mm(157), -mm(y), mm(34))], mm(3.1), COPPER, sides=10, steps=3)
        emblem(C, ANVIL, 204, 224, 8, 10, SH(0xb87a48)); bk(C, 206, 2, 230, 11, 8, P(0x050607), edge=0.006); words(C, 'HOT', 0.075, mm(218), -mm(6.5), mm(8.2), R(0xe2683c))
        for i, c in enumerate((0xb3261e, 0x9aa4ab, 0x9aa4ab, 0xc99a2e)): plate(C, rr(mm(8.4), mm(8.4), 0.01, mm(226), -mm(112 + i * 11)), [], mm(5), P(0x15181b), z=mm(2.5), edge=0.006); can(C, 226, 112 + i * 11, 3, 7, P(c), 14)
for art, size in (('moss', 'mATX'), ('slate', 'mATX'), ('slatepro', 'ATX'), ('flint', 'ATX'), ('flint', 'mATX'), ('basalt', 'ATX'), ('basalt', 'mATX'), ('basaltpro', 'ATX'), ('veil', 'ATX'), ('wallflower', 'ATX'), ('anvil', 'ATX'), ('flagstone', 'ATX'), ('pergola', 'mATX')): metal(art, size)
for art in ('slate', 'flint', 'veil'):  # 170 mm each way, with everything pushed together
    C = thing(f'metal {art} ITX'); k = {'slate': D(0x4a5157), 'flint': D(0x5b636a), 'veil': PALE(0xe6e8e7)}[art]
    if art == 'slate': strata(C, -3, 2, 27, 46, 24, k, 5); strata(C, 27, 13, 44, 46, 24, k, 5, 9); strata(C, 74, 3, 126, 34, 22, k, 5, 4)
    if art == 'flint': bk(C, -3, 2, 27, 46, 24, k, edge=0.07); bk(C, 28, 13, 44, 46, 22, k, edge=0.05); bk(C, 74, 3, 99, 34, 22, k, edge=0.07); bk(C, 101, 3, 126, 34, 20, k, edge=0.07); bk(C, 76, 35, 124, 37, 20, TEAL, edge=0.004)
    if art == 'veil': bk(C, -3, 2, 27, 46, 24, k, edge=0.05, seg=2); bk(C, 27, 13, 44, 46, 24, k, edge=0.04, seg=2); bk(C, 74, 3, 126, 34, 22, k, edge=0.05, seg=2); [wire(C, [(mm(80 + i * 8 + 1.2 * math.sin(j + i)), -mm(7 + j * 6), mm(22)) for j in range(5)], mm(1.1), PALE(0xf4f5f3), sides=5, steps=2) for i in range(6)]
