# The mini PCs: their cases with whatever is on the front, their boards, coolers and bricks, and memory for laptops.
SIZES = DATA['minis']  # inside measures, from layout.js
K = lambda c, k: sum(max(0, min(255, round(((c >> s) & 255) * k))) << s for s in (16, 8, 0))
WOOD = grain('bento wood', 0xd2a673, 0.55); INK = R(0x0b0d0e); RUB = R(0x1c2125)
def usb(C, x, y, z, up=True): h, d = (0.17, 0.08) if up else (0.08, 0.17); box(C, 0.02, h, d, x, y, z, STEEL, 0.006); quad(C, h - 0.025, d - 0.025, x + 0.0105, y, z, BLACK, '+x'); box(C, 0.008, h - 0.05, 0.016, x + 0.009, y, z + 0.008, P(0x2f6fb0), 0.002)
def usbc(C, x, y, z): box(C, 0.02, 0.1, 0.045, x, y, z, STEEL, 0.008); quad(C, 0.08, 0.025, x + 0.0105, y, z, BLACK, '+x')
def jack(C, x, y, z): cyl(C, 0.045, 0.02, x, y, z, STEEL, 'x', 16, 0.005); cyl(C, 0.022, 0.006, x + 0.01, y, z, BLACK, 'x', 12, 0)
def button(C, x, y, z, r, mt): turned(C, [(r, 0), (r, 0.022), (r * 0.8, 0.022), (r * 0.77, 0.01), (r * 0.7, 0.03), (0.001, 0.034)], x, y, z, mt, 'x', 24)
def body(id, r=0.1, vents=7):
    """A square tube of sheet metal, open to you, with slots for the air on top and at the back, and the stand it is on."""
    p = PARTS[id]; m = SIZES[p['mini']]; w, h, x, y, d = m['wide'], m['high'], m['midX'], m['midY'], m['depth']; C = thing(f'kit {id}'); z0, z1 = -1.15, d; zm = (z0 + z1) / 2; deep = z1 - z0
    ring = plate(C, rr(w + 0.08, h + 0.08, r, x, y, 5), [rr(w, h, max(0.02, r - 0.04), x, y, 5)], deep, CB, z=zm, edge=0.01)
    top = y + h / 2; back = x - w / 2; step = (w - 0.6) / (vents - 1); hole = [box(C, 0.07, 0.3, deep * 0.52, x - (w - 0.6) / 2 + i * step, top, zm, INK, 0.03, 2) for i in range(vents)]
    cut(ring, *hole); box(C, w - 0.1, 0.01, deep * 0.6, x, top - 0.012, zm, INK, 0.002)
    box(C, w - 0.002, h - 0.002, 0.03, x, y, -1.135, coat(0.4, 0.6, 0.6), 0.004)
    bx = back - 0.04; bd, bh = m['board'][:2]; by = m['boardY']; plate(C, rr(bh + 0.02, 0.56, 0.03, by, zm, 3), [rr(bh - 0.08, 0.47, 0.02, by, zm, 3)], 0.008, STEEL, x=bx - 0.002, edge=0.002, axis='x'); quad(C, bh - 0.07, 0.48, bx - 0.003, by, zm, INK, '-x')  # open, until there is a board
    for s in (-1, 1):  # vents beside the sockets where there is room, and else above and below them
        if deep > 0.8: [quad(C, 0.05, 0.1, bx - 0.004, y + (i - 5) * 0.135, zm + s * 0.355, INK, '-x') for i in range(11)]
        [quad(C, 0.05, 0.035, bx - 0.004, y + s * (h / 2 - 0.035), zm + (i - 3) * 0.06, INK, '-x') for i in range(7)]
        cyl(C, 0.03, 0.014, bx - 0.005, y - h / 2 + 0.09, zm + s * (deep / 2 - 0.05), STEEL, 'x', 10, 0.004)
    for sx in (-1, 1): box(C, 0.17, 0.2, deep + 0.12, x + sx * w * 0.3, y - h / 2 - 0.12, zm, RUB, 0.04, 2)
    return C, p, w, h, x + w / 2 + 0.04, y, zm, deep
def lid(id, r=0.1, holes=(), mt=None): p = PARTS[id]; m = SIZES[p['mini']]; L = thing(f'lid {id}'); w, h = m['wide'] + 0.08, m['high'] + 0.08; plate(L, rr(w, h, r, 0, 0, 5), list(holes), 0.04, mt or CB, z=0.02, edge=0.012, seg=1); return L, w, h, m

# ---- Bento: a lunch box with something in every corner ----
def food(C, what, x, y, z, h, d):
    if what == 'rice':
        for i in range(5):
            for k in range(4): a = rnd.uniform(-0.6, 0.6); o = cyl(C, 0.032, 0.05, x + 0.012, y + (i - 2) * h / 5.6 + rnd.uniform(-0.012, 0.012), z + (k - 1.5) * d / 4.8, P(0xf7f4ea), (a, HALF, a), 7, 0.02)
        turned(C, [(0.06, -0.02), (0.06, 0.03), (0.04, 0.055), (0.001, 0.06)], x + 0.03, y, z, col(0xc23b4a, 0.35), 'x', 16)
    if what == 'salmon':
        for i in range(3): box(C, 0.07, h / 3.7, d * 0.84, x + 0.012, y + (i - 1) * h / 3.3, z, P(0xf08a52), 0.03, 2, (0.12, 0, 0)); [box(C, 0.012, h / 26, d * 0.72, x + 0.044, y + (i - 1) * h / 3.3 + (k - 0.5) * h / 11, z, P(0xf9c7a2), 0.004, 1, (0.12, 0, 0)) for k in range(2)]
    if what == 'egg':
        for i in (-1, 1): box(C, 0.08, h * 0.38, d * 0.78, x + 0.014, y + i * h * 0.23, z, P(0xf3c64e), 0.03, 2); box(C, 0.086, h * 0.1, d * 0.8, x + 0.015, y + i * h * 0.23, z, P(0x1f2a22), 0.012)
    if what == 'beans':
        for i in range(3):
            for k in (-1, 1): a = k * 0.4; [turned(C, [(0.001, -0.045), (0.035, -0.02), (0.04, 0.0), (0.035, 0.02), (0.001, 0.045)], x + 0.03, y + (i - 1) * h / 3.4 + j * 0.05, z + k * d * 0.2 + j * 0.02, P(0x7fae4a), 'y', 10) for j in (-1, 0, 1)]
    if what == 'plum':
        for i in range(2):
            for k in range(2): turned(C, [(0.09, -0.02), (0.09, 0.01), (0.07, 0.035), (0.001, 0.04)], x + 0.01, y + (i - 0.5) * h * 0.46, z + (k - 0.5) * d * 0.46, col(0xe58aa4 if (i + k) % 2 else 0xf2b9c8, 0.4), 'x', 18)
    if what == 'onigiri': o = plate(C, [(cy + math.cos(q) * 0.055, cz + math.sin(q) * 0.055) for (cy, cz), a in (((h * 0.22, 0), 0), ((-h * 0.2, d * 0.24), TAU / 3), ((-h * 0.2, -d * 0.24), 2 * TAU / 3)) for q in [a - PI / 3 + k * PI / 9 for k in range(7)]], [], 0.08, P(0xf7f4ea), x + 0.012, y, z, 0.02, 'x', 2); box(C, 0.088, h * 0.3, d * 0.34, x + 0.014, y - h * 0.2, z, P(0x1f2a22), 0.01)
for id, frame, inner, menu in (('bentoe', CB, col(0x9c1f24, 0.35), ('rice', 'salmon', 'egg', 'plum')), ('bentok', WOOD, col(0xb98a58, 0.6), ('onigiri', 'beans', 'egg', 'rice'))):
    C, p, w, h, F, y, zm, deep = body(id, 0.07, 8); t = h + 0.08; o = box(C, 0.13, t, deep, F + 0.06, y, zm, frame, 0.04, 3); gap = 0.05; low = 0.42; hh = (t - low - 0.18) / 2; dd = (deep - 0.17 - gap) / 2; cells = []
    for i in range(2):
        for k in range(2): cells.append((y + t / 2 - 0.1 - hh / 2 - i * (hh + gap), zm + (k - 0.5) * (dd + gap)))
    cut(o, *[box(C, 0.3, hh, dd, F + 0.055 + 0.15, a, b, INK, 0.05, 3) for a, b in cells])
    for (a, b), what in zip(cells, menu): box(C, 0.012, hh - 0.01, dd - 0.01, F + 0.062, a, b, inner, 0.002); food(C, what, F + 0.068, a, b, hh, dd)
    f = F + 0.125; b = y - t / 2 + 0.22; usb(C, f, b + 0.03, zm - 0.2); usbc(C, f, b + 0.03, zm - 0.06); jack(C, f, b + 0.03, zm + 0.07); button(C, f, b + 0.03, zm + 0.26, 0.075, GOLD if id == 'bentoe' else STEEL); words(C, 'BENTO', 0.1, f + 0.002, b - 0.12, zm, SH(0xc9a54a) if id == 'bentoe' else R(0x5a3a22), '+x', font_turn=-HALF)
    m = SIZES['cube']; cx, cy = m['cpu'][0] - m['midX'], m['cpu'][1] - m['midY']; n = 5; dots = [circ(0.042, cx + a * 0.13, cy + c * 0.13, 10) for a in range(-3, 4) for c in range(-3, 4) if 0.5 < math.hypot(a, c) < 3.4]
    L, w, h, m = lid(id, 0.07, dots, CB if id == 'bentoe' else WOOD); cyl(L, 0.5, 0.004, cx, cy, 0.003, INK, 'z', 24, 0)
    if id == 'bentoe':
        for k in range(4): wire(L, [(-w / 2 + 0.12 + i * (w - 0.24) / 14, -h / 2 + 0.16 + k * 0.11 + 0.035 * math.sin(i * 1.35 + k * 1.6), 0.041) for i in range(15)], 0.011, GOLD, 5, 2)
        ringy(L, 0.47, 0.012, cx, cy, 0.042, GOLD, 'z', 40, 5)
    else:
        for s in (-1, 1): box(L, w - 0.2, 0.05, 0.014, 0, s * (h / 2 - 0.08) - (0.0 if s > 0 else 0), 0.043, CB, 0.006)
        words(L, 'K1', 0.2, w / 2 - 0.32, -h / 2 + 0.26, 0.042, R(0x5a3a22))

# ---- Pip: the heart of an apple ----
def seed(r, a, long=0.2, wide=0.075, n=9):  # its tip looks to the middle
    out = []
    for k in range(n * 2): t = TAU * k / (n * 2); u = math.cos(t); v = math.sin(t) * wide * (0.62 + 0.38 * u); q = r + long * 0.5 * u; out.append((math.cos(a) * q - math.sin(a) * v, math.sin(a) * q + math.cos(a) * v))
    return out
for id, seeds in (('pip3', P(0x6b4a33)), ('pip5', P(0x1d2125)), ('pip7', GOLD)):
    C, p, w, h, F, y, zm, deep = body(id, 0.2, 6); t = h + 0.08
    plate(C, rr(t - 0.36, deep - 0.09, 0.09, y, zm, 5), [], 0.024, P(0x15181b), x=F + 0.004, edge=0.008, axis='x', seg=1); f = F + 0.016
    button(C, f, y + 0.34, zm, 0.085, seeds if id != 'pip3' else STEEL); usb(C, f, y + 0.07, zm - 0.09); usb(C, f, y + 0.07, zm + 0.09); usbc(C, f, y - 0.14, zm - 0.09); jack(C, f, y - 0.14, zm + 0.09); words(C, 'pip ' + id[-1], 0.13, f + 0.002, y - 0.36, zm, R(0xe9ecee), '+x', font_turn=-HALF)
    star = [seed(0.27, HALF + k * TAU / 5, 0.27, 0.105) for k in range(5)]; L, w, h, m = lid(id, 0.2, star); cyl(L, 0.46, 0.004, 0, 0, 0.003, INK, 'z', 28, 0)
    for k in range(5): plate(L, seed(0.27, HALF + k * TAU / 5, 0.2, 0.066), [], 0.05, seeds, z=0.022, edge=0.014, seg=2)
    ringy(L, 0.5, 0.01, 0, 0, 0.04, CB, 'z', 44, 5)

# ---- Sugarlump: nine lumps, and one that keeps quiet behind a row of fins ----
for id in ('lump', 'lumpstill'):
    C, p, w, h, F, y, zm, deep = body(id, 0.06, 6); t = h + 0.08; still = id == 'lumpstill'
    box(C, 0.05, t - 0.02, deep - 0.02, F + 0.02, y, zm, CB, 0.02, 2); f = F + 0.05
    usb(C, f, y - 0.05, zm - 0.12); usb(C, f, y - 0.05, zm + 0.12); usbc(C, f, y - 0.27, zm - 0.12); jack(C, f, y - 0.27, zm + 0.12); button(C, f, y - 0.5, zm, 0.07, STEEL)
    for i in range(2):
        for k in range(2): box(C, 0.07, 0.2, 0.2, f + 0.005, y + 0.24 + i * 0.22, zm + (k - 0.5) * 0.22, CR if not still else CD, 0.035, 2)
    L, w, h, m = lid(id, 0.06); s = (w - 0.1) / 3
    if still:
        box(L, w - 0.42, h - 0.12, 0.02, -0.15, 0, 0.045, CD, 0.006); times(box(L, 0.022, h - 0.14, 0.11, -w / 2 + 0.1, 0, 0.095, CD, 0.006), 15, (w - 0.48) / 14); words(L, 'STILL', 0.1, w / 2 - 0.16, 0, 0.041, R(0xe9ecee), font_turn=HALF)
    else:
        for i in range(3):
            for k in range(3): edge = i == 2 and k != 1; box(L, s - 0.02, s - 0.02, 0.05 if edge else 0.085 + 0.012 * ((i * 2 + k) % 3), (i - 1) * s, (k - 1) * s, 0.02 if edge else 0.04, CR, 0.02 if edge else 0.045, 3)

# ---- Boards, measured in millimetres from their top left corner ----
def board(kind, w, h, rows):
    C = thing(f'kit board {kind}'); at = lambda x, y: (mm(x), -mm(y)); plate(C, rr(mm(w), mm(h), 0.04, mm(w) / 2, -mm(h) / 2), [], 0.06, CB, z=-0.03, edge=0.004); quad(C, mm(w) - 0.04, mm(h) - 0.04, mm(w) / 2, -mm(h) / 2, 0.0006, coat(0.6, 0.1, 0.82))
    B = lambda ww, hh, dd, x, y, mt, e=0.006: box(C, mm(ww), mm(hh), mm(dd), *at(x, y), mm(dd) / 2, mt, e)
    for i in range(rows): B(13, 15 if h > 120 else 14, 14, 6.5, 13 + i * (h - 26) / (rows - 1), STEEL if i else P(0x15181b))
    def slot(x, y, flat):
        long, thin = (74, 5.5); B(*((long, thin) if flat else (thin, long)), 6, x, y, P(0x0f1214))
        for s in (-1, 1): B(*((3, 7) if flat else (7, 3)), 12, x + (s * 38 if flat else 0), y + (0 if flat else s * 38), STEEL, 0.004)
    def drive(x, y): B(9, 23, 5, x - 42, y, P(0x0f1214)); cyl(C, mm(3), mm(4), *at(x + 40, y), mm(2), GOLD, 'z', 12, 0.004)
    def coil(x, y): B(7, 7, 5, x, y, P(0x6b7278), 0.012)
    def cap(x, y): cyl(C, mm(2.6), mm(7), *at(x, y), mm(3.5), STEEL, 'z', 12, 0.006)
    def chip(x, y, s, mt=None): B(s, s, 1.4, x, y, mt or P(0x0f1214), 0.003); cyl(C, mm(0.7), 0.002, *at(x - s / 2 + 2, y - s / 2 + 2), mm(1.4) + 0.001, R(0x59636b), 'z', 8, 0)
    def dust(spots, n): [B(1.8, 1, 0.8, x + i * 2.7, y, P(0xb59b6c), 0.001) for x, y in spots for i in range(n)]
    if kind == 'cube':
        slot(120, 54, False); slot(131, 54, False); drive(62, 128); [coil(21, 30 + i * 9) for i in range(5)]; [cap(29, 26 + i * 8) for i in range(3)]; chip(88, 108, 11); chip(30, 108, 8); chip(104, 104, 6); cyl(C, mm(8), mm(3), *at(131, 112), mm(2.5), STEEL, 'z', 24, 0.006); B(20, 20, 0.6, 131, 112, P(0x0f1214)); B(9, 4, 6, 104, 116, P(0xe9e4d8)); dust(((40, 112), (60, 106), (108, 124), (20, 90)), 6); B(4, 14, 8, 137, 136, P(0x0f1214))
    else:
        slot(58, 66, True); slot(58, 76, True); drive(60, 92); B(5, 8, 6, 20, 62, P(0xe9e4d8)); [coil(88 + i * 8, 6) for i in range(2)]; chip(98, 46, 7); chip(20, 82, 6); chip(96, 100, 5); dust(((84, 100), (22, 96), (92, 54)), 4); [cap(100, 18 + i * 7) for i in range(3)]
board('cube', 140, 147, 5); board('palm', 105, 105, 4)
C = thing('cpu soldered'); box(C, 0.44, 0.3, 0.03, 0, 0, -0.045, P(0x1f5f43), 0.004); box(C, 0.24, 0.17, 0.028, -0.05, 0, -0.018, G(0x7a868c), 0.004); box(C, 0.08, 0.14, 0.024, 0.14, 0, -0.02, G(0x59636b), 0.003); [box(C, 0.016, 0.03, 0.012, -0.2 + i * 0.05, s * 0.125, -0.026, P(0xb59b6c), 0.002) for i in range(8) for s in (-1, 1)]

# ---- Coolers for a soldered chip: a cold plate, two flat pipes, and fins at the slot in the back ----
top = mm(30) - 0.06
for id, metal in (('pipfan', COPPER), ('lumpfan', SH(0xc3cbd0))):
    C = thing(f'cooler {id}'); box(C, 0.5, 0.36, 0.05, 0.0, 0, 0.0, COPPER, 0.01); box(C, 0.9, 0.52, 0.02, 0.0, 0, 0.034, D(0x2c3136), 0.004)
    for s in (-1, 1): wire(C, [(0.3, s * 0.05, 0.05), (0.0, s * 0.07, 0.055), (-0.24, s * 0.11, 0.055), (-0.38, s * 0.13, 0.055)], 0.026, metal, 8, 3)
    times(box(C, 0.17, 0.008, top - 0.06, -0.38, -0.27, 0.06 + (top - 0.06) / 2, metal, 0.001), 28, 0, 0.02); box(C, 0.18, 0.56, 0.008, -0.38, 0, top, metal, 0.002)
    shape = circ(0.27, 0.16, 0, 36) if id == 'pipfan' else rr(0.56, 0.56, 0.06, 0.16, 0, 4); plate(C, shape, [circ(0.225, 0.16, 0, 32)], top - 0.05, D(0x1b1f23), z=0.045 + (top - 0.05) / 2, edge=0.01, seg=1); box(C, 0.12, 0.4, top - 0.06, -0.21, 0, 0.05 + (top - 0.06) / 2, D(0x1b1f23), 0.01); [box(C, 0.1, 0.09, 0.02, s * 0.42, s * 0.23, 0.03, STEEL, 0.006) for s in (-1, 1)]
C = thing('cooler lumpsink'); box(C, 0.5, 0.36, 0.05, 0, 0, 0, COPPER, 0.01); box(C, 0.94, 0.56, 0.035, 0, 0, 0.04, SH(0xb9c3c8), 0.008); times(box(C, 0.018, 0.54, top - 0.06, -0.36, 0, 0.055 + (top - 0.06) / 2, SH(0xb9c3c8), 0.003), 17, 0.045); [box(C, 0.1, 0.09, 0.02, s * 0.42, s * 0.23, 0.05, STEEL, 0.006) for s in (-1, 1)]

# ---- The brick, and the lead that hangs from it until it lies next to a PC ----
for id, w in (('brick90p', 1.18), ('brick120p', 1.4)):
    C = thing(f'psu {id}'); s = 0.7 - w / 2; box(C, w, 0.36, 0.56, -s, 0, 0, P(0x1b1f23), 0.05, 3); box(C, w - 0.16, 0.006, 0.4, -s, 0.181, 0, P(0x2a2f33), 0.002); words(C, id[5:-1] + ' W', 0.13, -s + 0.2, 0.184, -0.03, R(0xe9ecee), '+y'); quad(C, 0.3, 0.2, -s - 0.24, 0.1845, 0.0, PAPER, '+y'); cyl(C, 0.018, 0.01, w / 2 - s - 0.1, 0.184, 0.14, col(0x43d17c, 0.3), 'y', 10, 0.002)
    box(C, 0.012, 0.24, 0.34, -0.7, 0, 0, P(0x0f1214), 0.004); quad(C, 0.17, 0.27, -0.7065, 0, 0, BLACK, '-x'); [box(C, 0.012, 0.022 if a else 0.06, 0.06 if a else 0.022, -0.707, b, a, STEEL, 0.002) for a, b in ((0, 0.04), (-0.08, -0.03), (0.08, -0.03))]; turned(C, [(0.07, 0), (0.05, 0.06), (0.035, 0.14)], w / 2 - s, 0, 0, RUB, 'x', 12)
C = thing('brick lead'); wire(C, [(0.82, 0, 0)] + [(1.05 + math.cos(a) * 0.2, -0.13 + 0.012 * a, math.sin(a) * 0.24) for a in [k * 0.7 for k in range(20)]] + [(1.05, 0.0, 0.42)], 0.03, RUB, 7, 2); cyl(C, 0.05, 0.16, 1.02, 0.0, 0.5, RUB, 'z', 12); cyl(C, 0.03, 0.1, 1.02, 0.0, 0.62, STEEL, 'z', 12)

# ---- Memory for laptops ----
for id, p in PARTS.items():
    if not p.get('short'): continue
    C = thing(f'ram {id}'); h = mm(30); w = mm(69.6) / 2; g = -0.13 if 'swift' in id else 0.06; plate(C, [(-w, 0), (g - 0.012, 0), (g - 0.012, 0.045), (g + 0.012, 0.045), (g + 0.012, 0), (w, 0), (w, 0.12), (w - 0.02, 0.135), (w, 0.15), (w, h), (-w, h), (-w, 0.15), (-w + 0.02, 0.135), (-w, 0.12)], [], 0.016, P(p['color']), edge=0.002, axis='x')
    for s, way in ((1, '+x'), (-1, '-x')):
        for a, b in ((-w + 0.02, g - 0.02), (g + 0.02, w - 0.02)): n = int((b - a) / 0.016); times(quad(C, 0.01, 0.03, s * 0.0085, a + 0.006, 0.018, GOLD, way), n, 0, 0.016)
        times(box(C, 0.013, 0.13, 0.11, s * 0.014, -0.285, 0.13, P(0x0f1214), 0.003), 4, 0, 0.19); quad(C, 0.44, 0.1, s * 0.0092 if s < 0 else 0.0092, 0, 0.27, PAPER, way); words(C, id.replace('s', '', 0)[:5].upper().rstrip('0123456789') + ' S', 0.07, s * 0.0092, 0, 0.27, R(0x23272b), way, deep=0.0006)
# ---- Tea Tray, Purr, Trivet and Pit Pony ----
C, p, w, h, F, y, zm, deep = body('teatray', 0.08, 5); t = h + 0.08; box(C, 0.03, t - 0.08, deep - 0.06, F + 0.012, y, zm, CB, 0.012, 2); f = F + 0.028; usb(C, f, y - 0.2, zm - 0.1); usb(C, f, y - 0.2, zm + 0.1); jack(C, f, y - 0.42, zm); button(C, f, y + 0.36, zm, 0.06, STEEL)
L, w, h, m = lid('teatray', 0.08); plate(L, rr(w - 0.1, h - 0.36, 0.3, 0, 0, 7), [rr(w - 0.2, h - 0.46, 0.26, 0, 0, 7)], 0.035, SH(0xaeb8bf), z=0.052, edge=0.012, seg=2)  # a tray, with a cup on it
for s in (-1, 1): wire(L, [(s * (w / 2 - 0.1), -0.14, 0.05), (s * (w / 2 - 0.1), -0.1, 0.1), (s * (w / 2 - 0.1), 0.1, 0.1), (s * (w / 2 - 0.1), 0.14, 0.05)], 0.014, SH(0xaeb8bf), 7, 3)
turned(L, [(0.2, 0), (0.2, 0.012), (0.15, 0.02)], -0.05, 0, 0.04, P(0xf2ead6), sides=30); turned(L, [(0.12, 0), (0.12, 0.03), (0.105, 0.03), (0.1, 0.02), (0.001, 0.02)], -0.05, 0, 0.055, P(0xf2ead6), sides=26); cyl(L, 0.1, 0.004, -0.05, 0, 0.078, R(0x8a5a2e), sides=24, edge=0); wire(L, [(0.065, 0.04, 0.07), (0.12, 0.05, 0.07), (0.12, -0.05, 0.07), (0.065, -0.04, 0.07)], 0.012, P(0xf2ead6), 6, 3)
C, p, w, h, F, y, zm, deep = body('purr', 0.22, 6); t = h + 0.08; plate(C, rr(t - 0.4, deep - 0.1, 0.1, y, zm, 5), [], 0.024, P(0xf4efe4), x=F + 0.004, edge=0.008, axis='x', seg=1); f = F + 0.016; usb(C, f, y - 0.1, zm - 0.09); usbc(C, f, y - 0.1, zm + 0.09); button(C, f, y + 0.26, zm, 0.08, STEEL); words(C, 'purr', 0.15, f + 0.002, y - 0.34, zm, R(0x6b4a33), '+x', font_turn=-HALF)
L, w, h, m = lid('purr', 0.22, [rr(0.05, 0.22, 0.024, -0.14 + i * 0.07, -0.36, 3) for i in range(5)]); pale = P(0xf4efe4); dk = R(0x3a2a20); quad(L, 0.5, 0.3, 0, -0.36, 0.004, BLACK)  # a cat, asleep
for s in (-1, 1):
    plate(L, [(s * a, b) for a, b in ((0.12, 0.42), (0.42, 0.24), (0.36, 0.56))][::s], [], 0.03, CB, z=0.052, edge=0.012, seg=2); plate(L, [(s * a, b) for a, b in ((0.2, 0.41), (0.37, 0.3), (0.335, 0.48))][::s], [], 0.012, P(0xf0b3a0), z=0.07, edge=0.004)
    wire(L, [(s * 0.32, 0.12, 0.048), (s * 0.22, 0.07, 0.048), (s * 0.12, 0.12, 0.048)], 0.014, dk, 6, 5); [wire(L, [(s * 0.16, -0.02 - k * 0.05, 0.046), (s * 0.46, 0.03 - k * 0.08, 0.05)], 0.006, dk, 4, 1) for k in range(3)]
plate(L, circ(0.13, 0.0, -0.05, 24), [], 0.02, pale, z=0.046, edge=0.008); plate(L, [(-0.04, -0.01), (0.0, -0.06), (0.04, -0.01)], [], 0.016, P(0xe58aa4), z=0.06, edge=0.005); [wire(L, [(0, -0.06, 0.058), (s * 0.03, -0.11, 0.058), (s * 0.075, -0.1, 0.058)], 0.007, dk, 5, 4) for s in (-1, 1)]
C, p, w, h, F, y, zm, deep = body('trivet', 0.05, 8); t = h + 0.08; times(box(C, 0.13, 0.03, deep - 0.02, F + 0.06, y - t / 2 + 0.44, zm, CS, 0.006), 19, 0, 0.07); f = F + 0.01; box(C, 0.03, 0.36, deep - 0.06, F + 0.012, y - t / 2 + 0.22, zm, CS, 0.01); usb(C, F + 0.03, y - t / 2 + 0.24, zm - 0.2); usb(C, F + 0.03, y - t / 2 + 0.24, zm); button(C, F + 0.03, y - t / 2 + 0.24, zm + 0.22, 0.07, STEEL)
L, w, h, m = lid('trivet', 0.05); iron = D(0x2c3136)  # the walls are the cooler, and this one is a trivet
for r in (0.66, 0.42, 0.18): ringy(L, r, 0.032, 0, 0, 0.06, iron, 'z', 48, 8, 0.9)
for k in range(8): a = k * PI / 4 + 0.2; wire(L, [(math.cos(a) * 0.18, math.sin(a) * 0.18, 0.06), (math.cos(a + 0.18) * 0.42, math.sin(a + 0.18) * 0.42, 0.075), (math.cos(a) * 0.66, math.sin(a) * 0.66, 0.06)], 0.026, iron, 7, 5)
C, p, w, h, F, y, zm, deep = body('pitpony', 0.1, 8); t = h + 0.08; box(C, 0.06, t - 0.06, deep - 0.06, F + 0.026, y, zm, CB, 0.025, 2); f = F + 0.058; usb(C, f, y + 0.1, zm - 0.24); usb(C, f, y + 0.1, zm - 0.05); usbc(C, f, y + 0.1, zm + 0.1); jack(C, f, y + 0.1, zm + 0.24); button(C, f, y + 0.5, zm, 0.09, P(0xe2683c)); words(C, 'PIT PONY', 0.09, f + 0.002, y - 0.2, zm, R(0xc9d1d6), '+x', font_turn=-HALF); [box(C, 0.02, 0.03, deep - 0.3, f, y - 0.42 - k * 0.09, zm, INK, 0.004) for k in range(4)]
L, w, h, m = lid('pitpony', 0.1, [rr(0.05, 0.5, 0.024, 0.45 + i * 0.09, -0.3, 3) for i in range(3)]); quad(L, 0.4, 0.6, 0.54, -0.3, 0.004, BLACK); shoe = SH(0x9aa4ab)
arc = [(math.cos(a) * 0.46 - 0.18, math.sin(a) * 0.5 + 0.08) for a in [-HALF * 0.62 - 0.0 + (PI + HALF * 1.24) * i / 20 for i in range(21)]]; inner = [(math.cos(a) * 0.29 - 0.18, math.sin(a) * 0.34 + 0.08) for a in [-HALF * 0.62 + (PI + HALF * 1.24) * i / 20 for i in range(20, -1, -1)]]; plate(L, arc + inner, [], 0.03, shoe, z=0.052, edge=0.01, seg=1); [cyl(L, 0.024, 0.012, math.cos(a) * 0.375 - 0.18, math.sin(a) * 0.42 + 0.08, 0.07, INK, sides=10, edge=0.002) for a in [-0.6 + i * (PI + 1.2) / 6 for i in range(7)]]
C = thing('cooler teasink'); dk = D(0x23272b); box(C, 0.5, 0.36, 0.05, 0, 0, 0, COPPER, 0.01); box(C, 0.86, 0.52, 0.03, 0, 0, 0.035, dk, 0.006); times(times(box(C, 0.05, 0.04, top - 0.1, -0.36, -0.2, 0.05 + (top - 0.1) / 2, dk, 0.006), 10, 0.08), 10, 0.08); [times(box(C, 0.05, 0.04, top - 0.1, -0.36, -0.2 + k * 0.1, 0.05 + (top - 0.1) / 2, dk, 0.006), 10, 0.08) for k in range(1, 5)]; [box(C, 0.1, 0.09, 0.02, s * 0.42, s * 0.23, 0.05, STEEL, 0.006) for s in (-1, 1)]
C = thing('cooler purrpads'); box(C, 0.94, 0.54, 0.05, 0, 0, 0.01, COPPER, 0.01); times(box(C, 0.9, 0.012, 0.09, 0, -0.24, 0.075, COPPER, 0.002), 13, 0, 0.04)  # three thin plates that shake
for i in range(3): x = -0.3 + i * 0.3; box(C, 0.27, 0.48, 0.05, x, 0, 0.145, D(0x3a4046), 0.01); plate(C, rr(0.22, 0.4, 0.03, x, 0), [], 0.012, SH(0xd9dfe3), z=0.174, edge=0.003); [box(C, 0.16, 0.014, 0.006, x, -0.12 + k * 0.08, 0.182, R(0x0b0d0e), 0) for k in range(4)]
[box(C, 0.1, 0.09, 0.02, s * 0.42, s * 0.23, 0.19, STEEL, 0.006) for s in (-1, 1)]
hi = mm(47) - 0.06
C = thing('cooler trivetsink'); st = SH(0xc3cbd0); box(C, 0.5, 0.5, 0.08, 0, 0, 0.04, COPPER, 0.012); box(C, 0.44, 0.6, 0.06, 0, 0, 0.11, st, 0.012)
for i, y_ in enumerate((-0.21, -0.07, 0.07, 0.21)): wire(C, [(-0.5, y_ * 2.2, 0.3), (-0.4, y_ * 1.8, 0.16), (-0.15, y_, 0.1), (0.15, y_, 0.1), (0.36, y_ * 1.8, 0.16), (0.5, y_ * 2.2, 0.3)], 0.034, COPPER, 8, 4)
[box(C, 0.06, 1.08, 0.2, s * 0.52, 0, 0.32, st, 0.012) for s in (-1, 1)]; box(C, 1.46, 0.13, 0.03, 0, 0, 0.02, STEEL, 0.006, 1, (0, 0, math.atan2(0.5, 0.52)))
C = thing('cooler ponyfan'); dk = D(0x1b1f23); box(C, 0.5, 0.5, 0.06, 0, 0, 0.03, COPPER, 0.012); box(C, 1.06, 0.98, 0.025, 0, 0, 0.075, D(0x2c3136), 0.006); times(box(C, 0.16, 0.008, hi - 0.1, -0.45, -0.46, 0.09 + (hi - 0.1) / 2, COPPER, 0.001), 38, 0, 0.025); plate(C, circ(0.42, 0.1, 0, 40), [circ(0.36, 0.1, 0, 36)], hi - 0.08, dk, z=0.09 + (hi - 0.08) / 2, edge=0.012, seg=1); box(C, 0.1, 0.7, hi - 0.1, -0.33, 0, 0.09 + (hi - 0.1) / 2, dk, 0.01); [wire(C, [(0.2, s * 0.05, 0.08), (-0.1, s * 0.14, 0.09), (-0.44, s * 0.3, 0.12)], 0.034, COPPER, 8, 3) for s in (-1, 1)]; [box(C, 0.16, 0.12, 0.03, s * 0.5, s * 0.5, 0.05, STEEL, 0.006) for s in (-1, 1)]
# ---- Lunch Tin and Footstool ----
C, p, w, h, F, y, zm, deep = body('lunchtin', 0.12, 8); t = h + 0.08; times(box(C, 0.1, 0.03, deep - 0.06, F + 0.045, y - t / 2 + 0.62, zm, CB, 0.008), 13, 0, 0.085); box(C, 0.05, 0.5, deep - 0.06, F + 0.02, y - t / 2 + 0.3, zm, CB, 0.015, 2); f = F + 0.047; usb(C, f, y - t / 2 + 0.34, zm - 0.24); usb(C, f, y - t / 2 + 0.34, zm - 0.06); jack(C, f, y - t / 2 + 0.34, zm + 0.1); button(C, f, y - t / 2 + 0.34, zm + 0.27, 0.07, STEEL)
L, w, h, m = lid('lunchtin', 0.12); plate(L, rr(w - 0.24, h - 0.24, 0.14, 0, 0, 5), [rr(w - 0.32, h - 0.32, 0.11, 0, 0, 5)], 0.03, CB, z=0.046, edge=0.012, seg=2)  # a tin with a handle and two clips
wire(L, [(-0.34, 0.2, 0.04), (-0.34, 0.2, 0.07), (-0.22, 0.2, 0.09), (0.22, 0.2, 0.09), (0.34, 0.2, 0.07), (0.34, 0.2, 0.04)], 0.032, SH(0xb6bfc5), 9, 5); [box(L, 0.12, 0.08, 0.02, s * 0.34, 0.2, 0.05, SH(0x8b979f), 0.008) for s in (-1, 1)]; words(L, 'LUNCH', 0.22, 0, -0.18, 0.042, R(0xf2ead6)); [box(L, 0.05, 0.22, 0.03, -w / 2 + 0.09, s * 0.4, 0.055, SH(0xb6bfc5), 0.01) for s in (-1, 1)]
C, p, w, h, F, y, zm, deep = body('footstool', 0.14, 8); t = h + 0.08; oak = grain('stool wood', 0x9a6b42, 0.5); planks(C, 0.09, t - 0.1, deep - 0.06, F + 0.04, y, zm, oak, 'y', 0.02); f = F + 0.088; usb(C, f, y - 0.3, zm - 0.18); usb(C, f, y - 0.3, zm); usbc(C, f, y - 0.3, zm + 0.16); button(C, f, y + 0.5, zm, 0.1, STEEL); quad(C, 0.05, 0.5, f, y + 0.1, zm, R(0x59cfff), '+x')
L = thing('lid footstool'); m = SIZES['cube']; w, h = m['wide'] + 0.08, m['high'] + 0.08; plate(L, rr(w, h, 0.14, 0, 0, 5), [], 0.03, oak, z=0.015, edge=0.01); n_ = 16; rows = []  # a cushion with buttons
for i in range(n_ + 1):
    row = []
    for j in range(n_ + 1):
        u, v = -1 + 2 * i / n_, -1 + 2 * j / n_; a, b = u * (w / 2 - 0.08), v * (h / 2 - 0.08); swell = (max(0, 1 - abs(u) ** 5) * max(0, 1 - abs(v) ** 5)) ** 0.5; pit = sum(math.exp(-((a - c) ** 2 + (b - d) ** 2) / 0.012) for c in (-0.38, 0.0, 0.38) for d in (-0.38, 0.0, 0.38)); row.append((a, b, 0.03 + 0.1 * swell - 0.055 * min(1, pit) * swell))
    rows.append(row)
grid(L, rows, coat(0.95)); [turned(L, [(0.035, 0), (0.03, 0.014), (0.001, 0.02)], c, d, 0.07, SH(0xc99a2e), sides=12) for c in (-0.38, 0.0, 0.38) for d in (-0.38, 0.0, 0.38)]
C = thing('cooler lunchsink'); st = SH(0xb6bfc5); box(C, 0.5, 0.5, 0.06, 0, 0, 0.03, COPPER, 0.012); box(C, 1.06, 1.02, 0.06, 0, 0, 0.09, st, 0.012); times(box(C, 0.02, 0.98, hi - 0.13, -0.5, 0, 0.11 + (hi - 0.13) / 2, st, 0.004), 17, 0.0625); box(C, 1.46, 0.13, 0.03, 0, 0, 0.04, STEEL, 0.006, 1, (0, 0, math.atan2(0.5, 0.52)))
C = thing('cooler footfan'); dk = D(0x2c3136); box(C, 0.5, 0.5, 0.06, 0, 0, 0.03, COPPER, 0.012); [wire(C, [(0.3, s * 0.2, 0.09), (0, s * 0.16, 0.08), (-0.46, s * 0.34, 0.14)], 0.036, SH(0xc9d1d6), 8, 4) for s in (-1, 1)]; times(box(C, 0.18, 0.01, hi - 0.1, -0.44, -0.46, 0.09 + (hi - 0.1) / 2, SH(0xc9d1d6), 0.001), 38, 0, 0.025); plate(C, rr(0.86, 0.94, 0.14, 0.1, 0, 5), [circ(0.36, 0.1, 0, 36)], hi - 0.08, dk, z=0.09 + (hi - 0.08) / 2, edge=0.02, seg=2); cyl(C, 0.37, 0.02, 0.1, 0, 0.09, dk, sides=30); box(C, 1.46, 0.13, 0.03, 0, 0, 0.03, STEEL, 0.006, 1, (0, 0, math.atan2(0.5, 0.52)))
# ---- Two that nobody can open up any further, and a house with four stalls ----
C, p, w, h, F, y, zm, deep = body('dovecote', 0.1, 8); t = h + 0.08; f = F + 0.05; box(C, 0.06, t - 0.06, deep - 0.05, F + 0.02, y, zm, CB, 0.02, 2)
for r in range(3):
    for k in range(3): yy, zz = y + 0.52 - r * 0.36, zm - 0.24 + k * 0.24; plate(C, circ(0.075, yy, zz, 20), [], 0.012, INK, x=f, edge=0, axis='x'); box(C, 0.05, 0.018, 0.13, f + 0.02, yy - 0.09, zz, P(0x2f5f9e), 0.004)
usb(C, f + 0.002, y - 0.62, zm - 0.2); usbc(C, f + 0.002, y - 0.62, zm); button(C, f, y - 0.62, zm + 0.22, 0.08, STEEL); [turned(C, [(0.001, -0.06), (0.03, -0.03), (0.04, 0.02), (0.02, 0.06), (0.001, 0.07)], f + 0.05, y + 0.52 - 0.055, zm + 0.0, P(0xf4f1e8), 'z', 12)]
L, w, h, m = lid('dovecote', 0.1); [plate(L, circ(0.07, x_, y_, 20), [], 0.004, INK, z=0.043, edge=0) for x_ in (-0.4, 0, 0.4) for y_ in (-0.3, 0.1, 0.5)]
C, p, w, h, F, y, zm, deep = body('beehive', 0.1, 8); t = h + 0.08; f = F + 0.05; hon = SH(0xd9a530); box(C, 0.06, t - 0.06, deep - 0.05, F + 0.02, y, zm, CB, 0.02, 2)
hexes = [(yy, zz) for r in range(9) for yy, zz in [(y + 0.68 - r * 0.17, zm - 0.3 + k * 0.196 + (r % 2) * 0.098) for k in range(4)] if abs(zz - zm) < 0.34]
for i, (yy, zz) in enumerate(hexes): plate(C, circ(0.098, yy, zz, 6, PI / 6 * 0), [circ(0.078, yy, zz, 6, 0)], 0.05, hon, x=f, edge=0.004, axis='x'); plate(C, circ(0.078, yy, zz, 6, 0), [], 0.01, INK if i % 5 else col(0xe8a020, 0.15), x=f - 0.012, edge=0, axis='x')
L, w, h, m = lid('beehive', 0.1); [plate(L, circ(0.2, x_, y_, 6), [circ(0.17, x_, y_, 6)], 0.03, hon, z=0.05, edge=0.004) for x_, y_ in ((0, 0), (0, 0.36), (0, -0.36), (0.31, 0.18), (-0.31, 0.18), (0.31, -0.18), (-0.31, -0.18))]
C, p, w, h, F, y, zm, deep = body('henhouse', 0.04, 8); t = h + 0.08; oak = grain('hen wood', 0x8a5a38, 0.6); f = F + 0.08; [planks(C, 0.07, 0.29, deep - 0.05, F + 0.04, y - t / 2 + 0.17 + i * 0.3, zm, oak, 'z', 0.014) for i in range(6)]
plate(C, rr(0.42, 0.3, 0.12, y - 0.35, zm, 5), [], 0.012, INK, x=f, edge=0, axis='x'); o = planks(C, 0.03, 0.62, 0.26, F + 0.2, y - 0.72, zm, oak, 'y', 0.008, (0, 0, -0.45)); [cyl(C, 0.025, 0.012, f + 0.004, y + 0.5, zm - 0.24 + i * 0.16, col(0x43d17c, 0.3), 'x', 10, 0.002) for i in range(4)]; button(C, f, y + 0.2, zm, 0.08, STEEL); usb(C, f + 0.004, y + 0.2, zm - 0.24)
L, w, h, m = lid('henhouse', 0.04, mt=oak); [box(L, 0.05, h - 0.1, 0.03, s * w * 0.3, 0, 0.05, oak, 0.008) for s in (-1, 1)]; words(L, 'EGGS', 0.26, 0, 0.0, 0.042, R(0xf2ead6))
for id, c1, c2 in (('dovefan', D(0x23272b), SH(0x8fa9c4)), ('beefan', SH(0xc99a2e), COPPER), ('henfan', D(0x2c3136), SH(0xaeb8bf))):  # a wheel in a round house, and fins behind it
    C = thing(f'cooler {id}'); box(C, 0.5, 0.5, 0.06, 0, 0, 0.03, COPPER, 0.012); box(C, 1.02, 0.96, 0.025, 0, 0, 0.075, c1, 0.006); times(box(C, 0.16, 0.012, hi - 0.1, -0.43, -0.44, 0.09 + (hi - 0.1) / 2, c2, 0.001), 25, 0, 0.0366); plate(C, circ(0.4, 0.1, 0, 36), [circ(0.35, 0.1, 0, 32)], hi - 0.08, c1, z=0.09 + (hi - 0.08) / 2, edge=0.012, seg=1); [box(C, 0.012, 0.2, hi - 0.14, 0.1 + math.cos(a) * 0.2, math.sin(a) * 0.2, 0.09 + (hi - 0.14) / 2, c1, 0.002, rot=(0, 0, a + 1.1)) for a in [TAU * i / 13 for i in range(13)]]; cyl(C, 0.12, hi - 0.1, 0.1, 0, 0.08 + (hi - 0.1) / 2, c2, 'z', 20); box(C, 1.46, 0.13, 0.03, 0, 0, 0.03, STEEL, 0.006, 1, (0, 0, math.atan2(0.5, 0.52)))
