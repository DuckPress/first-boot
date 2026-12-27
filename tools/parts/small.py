# ---- Small things ----
C = thing('hub'); b = D(0x1d2125); box(C, 0.75, 0.42, 0.13, 0, 0, -0.005, b, 0.03, 2); plate(C, rr(0.66, 0.33, 0.04), [], 0.014, D(0x2c3136), z=0.062, edge=0.004)
for i in range(6): plate(C, rr(0.082, 0.1, 0.006), [rr(0.06, 0.074, 0.003)], 0.03, P(0xf0f1ef), x=-0.27 + i * 0.108, y=0.09, z=0.078, edge=0.002); quad(C, 0.065, 0.08, -0.27 + i * 0.108, 0.09, 0.0705, BLACK); times(box(C, 0.007, 0.007, 0.02, -0.27 + i * 0.108, 0.065, 0.078, GOLD, 0), 3, 0, 0.025)
quad(C, 0.4, 0.03, -0.1, -0.09, 0.0698, R(0x7ff0d0)); box(C, 0.11, 0.09, 0.03, 0.24, -0.09, 0.076, P(0x0f1214), 0.004); words(C, 'HUB', 0.07, -0.1, -0.035, 0.0695, R(0xb6bfc5))
C = thing('sleeve')  # a bundle in woven sleeves, held by a comb, with its plug
for i in range(7):
    for y in (-0.03, 0.03): z = -0.18 + i * 0.06; wire(C, [(-0.075, y * 0.96, z * 0.97), (-0.03, y, z), (0.03, y, z), (0.08, y * 1.04, z * 1.02)], 0.0265, CR, sides=8, steps=2)
plate(C, rr(0.13, 0.46, 0.03), [], 0.03, P(0xd9dfe3), edge=0.006, axis='x'); box(C, 0.024, 0.14, 0.46, -0.07, 0, 0, P(0x15181b), 0.01)
C = thing('strip')  # as long as one unit; the game stretches it
plate(C, rr(0.05, 0.12, 0.012, 0, -0.03, 2), [], 1, CR, edge=0.001, axis='x')
C = thing('strip end'); box(C, 0.13, 0.085, 0.1, -0.05, 0, 0, P(0x15181b), 0.014); box(C, 0.03, 0.065, 0.08, -0.115, 0, 0, P(0x2c3136), 0.008); [wire(C, [(0.0, y, -0.02), (0.05, y, -0.02), (0.09, y, -0.03)], 0.006, P(k), sides=5, steps=2) for y, k in ((-0.02, 0xb3261e), (0, 0x43d17c), (0.02, 0xe9ecee))]
C = thing('antennas')
for i, z in enumerate((0.3, 0.55)):
    lean = 0.06 + i * 0.07; cyl(C, 0.055, 0.1, -0.15, -0.02, z, P(0x15181b), 'x', 14); box(C, 0.07, 0.12, 0.08, -0.215, -0.0, z, P(0x15181b), 0.02)
    turned(C, [(0.034, -0.45), (0.042, -0.4), (0.046, 0.1), (0.044, 0.44), (0.03, 0.475), (0.001, 0.48)], -0.24 - i * 0.03, 0.42, z, P(0x15181b), axis=(-HALF, 0, lean), sides=14)
C = thing('speaker lead'); cyl(C, 0.06, 0.17, -0.18, -0.02, 0.25, P(0x43d17c), 'x', 14, edge=0.02); cyl(C, 0.024, 0.05, -0.08, -0.02, 0.25, GOLD, 'x', 10); wire(C, [(-0.26, -0.02, 0.25), (-0.42, -0.1, 0.24), (-0.46, -0.5, 0.2), (-0.4, -0.95, 0.1)], 0.028, P(0x15181b), sides=8, steps=8)

# ---- Water, in separate parts ----
for kind, r in (('13', 0.11), ('16', 0.125), ('hard', 0.11)):
    C = thing(f'fitting {kind}'); turned(C, [(r - 0.012, -0.07), (r, -0.058), (r, 0.058), (r - 0.012, 0.07), (0.078, 0.07)], 0, 0, 0, CS, sides=24); times(box(C, 0.012, 0.012, 0.1, r, 0, 0, CS, 0.003), 24, turn=TAU / 24)
    turned(C, [(0.066, -0.12), (0.07, -0.115), (0.07, 0.1), (0.062, 0.12), (0.05, 0.12), (0.048, 0.06)], 0, 0, 0, SH(0xc9d1d6), sides=18); cyl(C, 0.05, 0.01, 0, 0, 0.075, BLACK, sides=14); ringy(C, 0.07, 0.01, 0, 0, -0.085, R(0x15181b), sides=18, minor=5)
C = thing('collar'); turned(C, [(0.088, -0.07), (0.1, -0.058), (0.1, 0.058), (0.088, 0.07), (0.06, 0.07)], 0, 0, 0, CS, sides=20); times(box(C, 0.012, 0.012, 0.09, 0.097, 0, 0, CS, 0.003), 18, turn=TAU / 18)
for id in ('otter', 'manatee'):
    C = thing(f'pump {id}'); c = PARTS[id]['color']; b = D(c); k = D(0x23272b)
    for x in (-0.36, 0.36):
        for z in (-0.3, 0.3): cyl(C, 0.07, 0.05, x, -0.26, z, R(0x15181b), 'y', 14, edge=0.012)
    if id == 'manatee':  # a round can under a block with the ports in it, on a foot
        turned(C, [(0.35, -0.21), (0.367, -0.19), (0.367, 0.19), (0.35, 0.21)], 0, -0.06, -0.02, b, 'y', 40); ringy(C, 0.366, 0.012, 0, -0.16, -0.02, P(0x2f6fb0), 'y', 40, 5, 2.4)
        box(C, 0.8, 0.2, 0.76, 0, 0.17, 0, k, 0.04, 2); box(C, 0.2, 0.3, 0.12, 0.19, -0.02, 0.32, k, 0.02); plate(C, rr(0.74, 0.7, 0.08), [], 0.03, k, y=-0.255, edge=0.008, axis='y'); words(C, 'manatee', 0.1, -0.1, 0.17, 0.3815, R(0xc9d1d6), deep=0.001)
    else:
        box(C, 0.8, 0.44, 0.76, 0, -0.03, 0, b, 0.06, 3); [box(C, 0.7, 0.014, 0.78, 0, -0.2 + i * 0.05, 0, D(0x101315), 0.003) for i in range(3)]; turned(C, [(0.31, -0.04), (0.31, 0.03), (0.29, 0.045), (0.2, 0.045), (0.19, 0.03), (0.02, 0.03)], 0, 0.215, 0, SH(0xd9dfe3), 'y', 32); plate(C, rr(0.5, 0.12, 0.05), [], 0.016, R(0xf0b429), y=0.02, z=0.384, edge=0.004); words(C, 'OTTER', 0.095, 0, 0.02, 0.3925, R(0x15181b), deep=0.001)
    for x in (-0.33, 0.33):
        for z in (-0.31, 0.31): cyl(C, 0.028, 0.02, x, 0.272 if id == 'manatee' else 0.19, z, SH(0xaeb8bf), 'y', 8)
C = thing('tank'); g = clear()  # a jar between two caps, with a tube down the middle
box(C, 0.86, 0.32, 0.86, 0, -0.75, 0, CB, 0.05, 2); turned(C, [(0.38, -0.03), (0.385, 0.0), (0.38, 0.03), (0.33, 0.03)], 0, -0.57, 0, SH(0xd9dfe3), 'y', 32); turned(C, [(0.33, -0.06), (0.36, -0.045), (0.36, 0.045), (0.34, 0.06), (0.22, 0.06), (0.21, 0.045), (0.02, 0.045)], 0, 0.62, 0, CB, 'y', 32)
cyl(C, 0.1, 0.03, 0, 0.685, 0, SH(0xd9dfe3), 'y', 6, edge=0.006); cyl(C, 0.035, 0.7, 0, -0.2, 0, SH(0xd9dfe3), 'y', 12); [cyl(C, 0.03, 0.02, x, -0.585, z, SH(0xaeb8bf), 'y', 8) for x in (-0.36, 0.36) for z in (-0.36, 0.36)]
turned(C, [(0.32, -0.56), (0.32, 0.56)], 0, 0.02, 0, g, 'y', 36, open_top=True); words(C, 'min', 0.05, 0, -0.3, 0.322, R(0xe9ecee), deep=0.0006); quad(C, 0.1, 0.006, 0, -0.335, 0.3225, R(0xe9ecee))
glass = clear(0xeaf6fa, 0.42)
for id, r in (('noodle13', 0.09), ('noodle16', 0.105)):  # a roll of soft tube
    C = thing(f'tube {id}'); wire(C, [((0.33 + 0.03 * math.sin(k * TAU / 50)) * math.cos(k * TAU / 16), (0.33 + 0.03 * math.sin(k * TAU / 50)) * math.sin(k * TAU / 16), -0.17 + 0.34 * k / 48) for k in range(49)], r, glass, sides=12, steps=2); [wire(C, [(math.cos(a) * (0.33 + math.cos(b) * 0.14), math.sin(a) * (0.33 + math.cos(b) * 0.14), math.sin(b) * 0.29) for b in [TAU * j / 10 for j in range(10)]], 0.012, R(0xb3261e), sides=5, steps=2, closed=True) for a in (2.2, 5.2)]
C = thing('tube icicle14')
for i in range(4): turned(C, [(0.09, -0.475), (0.09, 0.475), (0.064, 0.475), (0.064, -0.475), (0.09, -0.475)], -0.33 + i * 0.22, 0, 0, glass, axis=(-HALF, 0, 0.12), sides=16, open_top=True)

# ---- Cards for a spare slot: their parts hang down ----
for id, p in PARTS.items():
    if p['type'] != 'card': continue
    C = thing(f'card {id}'); kind = p['gives']; L = mm({'wifi': 92, 'sound': 118, 'capture': 112}.get(kind, 118)); H = mm({'wifi': 70, 'sound': 90, 'capture': 56, 'net': 68, 'think': 62}.get(kind, 90)); c = p['color']; sh = p.get('shell'); B = mm(120)
    plate(C, [(-0.1, -0.08), (0.1, -0.08), (0.1, B - 0.08), (-0.1, B - 0.08)], [], 0.036, STEEL, edge=0.004, axis='x'); box(C, 0.13, 0.2, 0.03, 0.045, 0, B - 0.095, STEEL, 0.006)
    pcb = P(0x14181b if sh else c); plate(C, rr(L, H, 0.02, L / 2 + 0.02, H / 2), [circ(0.035, L - 0.06, H - 0.07, 10)], 0.02, pcb, edge=0.002, axis='y'); box(C, 0.3, 0.018, 0.13, 0.62, 0, -0.04, pcb, 0.002)
    for y, way in ((0.0105, '+y'), (-0.0105, '-y')): times(quad(C, 0.012, 0.08, 0.49, y, -0.055, GOLD, way), 13, 0.021)
    ink = R(0x4a5157 if sh else 0xd9b85a); [quad(C, L * (0.6 - (i % 3) * 0.16), 0.01, L * (0.42 + (i % 2) * 0.12), 0.0107, H * (0.2 + i * 0.15), ink, '+y') for i in range(5)]; box(C, 0.16, 0.014, 0.16, L * 0.78, 0.014, H * 0.3, P(0x0f1214), 0.003); times(box(C, 0.02, 0.012, 0.012, L * 0.25, 0.013, H * 0.86, P(0xb59b6c), 0.002), 9, 0.04)
    word = {'wifi': 'pigeon', 'sound': 'nightjar', 'capture': 'jam jar'}.get(kind, p['name'].lower())
    if sh:
        case = col(sh, 0.4, 0.2); x0, x1, z0, z1 = 0.1, L - 0.02, 0.05, H - 0.01; w = x1 - x0; xm = (x0 + x1) / 2; zm = (z0 + z1) / 2
        plate(C, rr(w, z1 - z0, 0.07, xm, zm), [], 0.11, case, y=-0.08, edge=0.02, axis='y', seg=1); acc = col(c, 0.4, 0.2)
        if kind == 'wifi': [wire(C, [(xm + math.cos(a) * r, -0.136, zm - 0.12 + math.sin(a) * r) for a in [0.6 + k * 0.32 for k in range(7)]], 0.014, acc, sides=6, steps=2) for r in (0.1, 0.18, 0.26)]; cyl(C, 0.03, 0.02, xm, -0.136, zm - 0.12, acc, '-y', 12)
        elif kind == 'sound': [box(C, 0.03, 0.02, 0.1 + 0.34 * abs(math.sin(k * 0.9 + 0.6)), x0 + 0.14 + k * 0.085, -0.136, zm, acc, 0.01) for k in range(int((w - 0.2) / 0.085))]  # a song
        elif kind == 'net': times(box(C, 0.05, 0.02, z1 - z0 - 0.1, x0 + 0.12, -0.14, zm, acc, 0.006), 10, 0.1)
        elif kind == 'usb': wire(C, [(x0 + 0.2, -0.137, zm), (xm, -0.137, zm), (x1 - 0.2, -0.137, zm)], 0.014, acc, 6, 2); cyl(C, 0.05, 0.016, x0 + 0.2, -0.137, zm, acc, '-y', 16); [wire(C, [(xm - 0.1 + s * 0.1, -0.137, zm), (xm + s * 0.1, -0.137, zm + s * 0.16), (xm + 0.25 + s * 0.08, -0.137, zm + s * 0.16)], 0.012, acc, 6, 2) for s in (-1, 1)]
        elif kind == 'space': [(cyl(C, 0.13, 0.1, x0 + 0.2 + i * 0.26, -0.12, zm + s * 0.17, P(0xd9d6cc), '-y', 20, 0.03), turned(C, [(0.1, 0), (0.11, 0.03), (0.08, 0.1), (0.001, 0.13)], x0 + 0.2 + i * 0.26, -0.15, zm + s * 0.17, P(0xf2e2c4), '-y', 20)) for i in range(4) for s in (-1, 1)]  # eggs
        else: turned(C, [(0.16, 0), (0.16, 0.012), (0.12, 0.012), (0.115, 0.004), (0.06, 0.004), (0.05, 0.014), (0.02, 0.014)], xm + 0.2, -0.134, zm, acc, '-y', 28); box(C, 0.24, 0.014, 0.05, xm - 0.2, -0.136, zm + 0.1, acc, 0.004)
        box(C, L * 0.5, 0.03, 0.012, L * 0.6, -0.08, H - 0.006, acc, 0.004)
    else:
        box(C, 0.3, 0.05, 0.3, L * 0.6, -0.035, H * 0.45, P(0x0f1214), 0.006); quad(C, 0.18, 0.05, L * 0.6, -0.0605, H * 0.48, R(0x7a858c), '-y'); times(box(C, 0.07, 0.05, 0.1, L * 0.25, -0.035, H * 0.82, P(0x23272b), 0.006), 4, 0.1); times(cyl(C, 0.045, 0.11, L * 0.85, -0.065, H * 0.7, SH(0xcfd6da), '-y', 14, edge=0.012), 2, 0, 0, -0.14); times(box(C, 0.02, 0.014, 0.012, L * 0.3, -0.016, H * 0.2, P(0xb59b6c), 0.002), 11, 0.035)
    if kind in ('net', 'remote'): box(C, 0.03, 0.14, 0.17, -0.02, -0.02, 0.3, STEEL, 0.006); quad(C, 0.1, 0.13, -0.036, -0.02, 0.3, BLACK, '-x'); [box(C, 0.006, 0.018, 0.018, -0.037, 0.04, 0.3 + s * 0.05, R(c_), 0) for s, c_ in ((-1, 0x43d17c), (1, 0xf0b429))]
    if kind == 'remote': box(C, 0.03, 0.07, 0.16, -0.02, -0.02, 0.66, STEEL, 0.006); quad(C, 0.045, 0.13, -0.036, -0.02, 0.66, BLACK, '-x'); quad(C, 0.34, 0.16, L * 0.6, -0.062, H * 0.5, R(0x59cfff), '-y')
    if kind == 'usb': [(box(C, 0.03, 0.08 if not p.get('pins') else 0.05, 0.16 if not p.get('pins') else 0.1, -0.02, -0.02, 0.2 + i * 0.21, STEEL, 0.006), quad(C, 0.055 if not p.get('pins') else 0.025, 0.13 if not p.get('pins') else 0.075, -0.036, -0.02, 0.2 + i * 0.21, BLACK, '-x')) for i in range(3 if p.get('pins') else 4)]
    if kind == 'think': box(C, 0.78, 0.04, 0.2, L * 0.5, -0.045, H * 0.42, P(0x14181b), 0.006); box(C, 0.3, 0.02, 0.17, L * 0.42, -0.072, H * 0.42, SH(0xaeb8bf), 0.006); wire(C, [(L * 0.42 + math.cos(a) * 0.05, -0.084, H * 0.42 + math.sin(a) * 0.05) for a in [TAU * j / 8 for j in range(8)]], 0.008, R(0xf0b429), 5, 2, True)
    if kind == 'memory': [box(C, 0.05, 0.1, 0.07, L * (0.32 + i * 0.16), -0.06, H * 0.5, P(0x15181b), 0.006) for i in range(0)]; [(box(C, 0.07, 0.06, H * 0.8, 0.45 + i * 0.22, -0.04, H * 0.5, P(0x0f1214), 0.006), box(C, 0.02, 0.2, H * 0.72, 0.45 + i * 0.22, -0.13, H * 0.5, P(0x2a6b45), 0.002)) for i in range(4)]
    if kind == 'team': box(C, 0.6, 0.12, 0.5, L * 0.55, -0.07, H * 0.5, D(0x59636b), 0.01); times(box(C, 0.018, 0.08, 0.48, L * 0.55 - 0.27, -0.16, H * 0.5, D(0x59636b), 0.002), 13, 0.045); [box(C, 0.1, 0.09, 0.2, L - 0.06, -0.05, H * (0.28 + k * 0.42), P(0x0f1214), 0.006) for k in range(2)]
    if p.get('feed'): box(C, 0.16, 0.11, 0.12, L - 0.1, -0.06, 0.62, P(0xf2ead6), 0.008)
    if kind == 'sound': [(cyl(C, 0.045, 0.09, -0.05, -0.02, 0.25 + i * 0.2, P(k), 'x', 16), cyl(C, 0.022, 0.004, -0.096, -0.02, 0.25 + i * 0.2, BLACK, 'x', 10)) for i, k in enumerate((0x43d17c, 0x3f9bd8, 0xf08fb4))]
    if kind == 'capture': [(plate(C, rr(0.075, 0.2, 0.012, -0.02, z), [rr(0.05, 0.17, 0.008, -0.02, z)], 0.075, STEEL, x=-0.03, edge=0.004, axis='x'), quad(C, 0.05, 0.17, -0.055, -0.02, z, BLACK, '-x'), box(C, 0.03, 0.012, 0.12, -0.05, -0.02, z, P(0x59636b), 0.002)) for z in (0.3, 0.62)]
    if kind == 'wifi': [(cyl(C, 0.032, 0.11, -0.06, -0.02, z, GOLD, 'x', 12), times(ringy(C, 0.032, 0.005, -0.1, -0.02, z, GOLD, 'x', 12, 4), 5, 0.014), cyl(C, 0.045, 0.02, -0.022, -0.02, z, GOLD, 'x', 6)) for z in (0.3, 0.55)]
# ---- Special drives and tube ----
C = thing('tube liquorice16'); r = 0.105
wire(C, [((0.33 + 0.03 * math.sin(k * TAU / 50)) * math.cos(k * TAU / 16), (0.33 + 0.03 * math.sin(k * TAU / 50)) * math.sin(k * TAU / 16), -0.17 + 0.34 * k / 48) for k in range(49)], r, R(0x15181b), sides=12, steps=2); [wire(C, [(math.cos(a) * (0.33 + math.cos(b) * 0.14), math.sin(a) * (0.33 + math.cos(b) * 0.14), math.sin(b) * 0.29) for b in [TAU * j / 10 for j in range(10)]], 0.014, R(0xf0b429), sides=5, steps=2, closed=True) for a in (2.2, 5.2)]
