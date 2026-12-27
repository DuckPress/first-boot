# Graphics cards: along x from the bracket, z is up towards the glass, and the fans look down (-y). Each family has marks of its own.
PITCH = mm(20.32); B = mm(120); FINS = SH(0xb6bfc5)
def lamella(C, x0, x1, gap, y0, y1, z0, z1, mt): times(box(C, 0.01, y1 - y0, z1 - z0, x0, (y0 + y1) / 2, (z0 + z1) / 2, mt, 0), int((x1 - x0) / gap) + 1, gap)
def bracket(C, T, plain_, wells=True):
    n = 1 if T < 0.25 else 3 if T > 0.75 else 2; wide = n * PITCH - 0.026; y0, y1 = 0.12 - wide, 0.12
    air = [rr(0.13, 0.04, 0.018, -0.2 - k * PITCH, 0.1 + i * 0.085, 2) for i in range(12) for k in range(n - 1)]; plate(C, [(y0, -0.08), (y1, -0.08), (y1, B - 0.08), (y0, B - 0.08)], air, 0.036, STEEL, edge=0.004, axis='x'); air and box(C, 0.004, wide - 0.2, 1.05, 0.02, (y0 + y1) / 2 - 0.1, 0.57, BLACK, 0)
    box(C, 0.13, wide, 0.03, 0.045, 0.12 - wide / 2, B - 0.095, STEEL, 0.006); [plate(C, circ(0.034, n=12), [circ(0.02, n=8)], 0.004, SH(0x8b979f), x=0.06, y=0.02 - k * PITCH, z=B - 0.078, edge=0) for k in range(n)]
    for i in range(4): z = 0.17 + i * 0.27; plate(C, rr(0.095, 0.21, 0.01, -0.02, z), [rr(0.065, 0.18, 0.006, -0.02, z)], 0.02, SH(0xaeb8bf), x=-0.02, edge=0.003, axis='x'); quad(C, 0.065, 0.18, -0.0185, -0.02, z, BLACK, '-x'); box(C, 0.012, 0.012, 0.13, -0.022, -0.02, z, P(0x59636b), 0.002)
    if not plain_: [box(C, 0.17, 0.13, 0.23, 0.105, -0.075, 0.17 + i * 0.27, SH(0xaeb8bf), 0.012) for i in range(4)]
def pcb(C, x0, x1, H, mt=None):
    m = mt or P(0x14181b); plate(C, rr(x1 - x0, H - 0.14, 0.02, (x0 + x1) / 2, H / 2 - 0.02), [], 0.02, m, edge=0.002, axis='y'); times(box(C, 0.05, 0.022, 0.03, x0 + 0.25, 0.014, 0.16, P(0xb59b6c), 0.004), max(2, int((x1 - x0 - 0.5) / 0.12)), 0.12)
def fingers(C):
    m = P(0x14181b); [box(C, w, 0.018, 0.13, x, 0, -0.04, m, 0.002) for x, w in ((0.6, 0.15), (1.1, 0.75))]
    for y, way in ((0.0105, '+y'), (-0.0105, '-y')): times(quad(C, 0.012, 0.085, 0.545, y, -0.055, GOLD, way), 6, 0.022); times(quad(C, 0.012, 0.085, 0.745, y, -0.055, GOLD, way), 33, 0.0218)
    box(C, 0.09, 0.03, 0.06, 1.52, 0, -0.06, m, 0.01)  # the hook that the slot holds
def wells(fans, z, more=0.03): return [circ(r + more, x, z, 30) for x, r in fans]
def shroud(C, x0, x1, z0, z1, y, t, fans, mt, r=0.09, edge=0.03, z=None, lip=None, shape=None):  # y is its middle
    zm = (z0 + z1) / 2 if z is None else z; plate(C, shape or rr(x1 - x0, z1 - z0, r, (x0 + x1) / 2, (z0 + z1) / 2), wells(fans, zm), t, mt, y=y, edge=min(edge, t * 0.3), axis='y')
    if lip: [ringy(C, r_ + 0.045, 0.011, x, y - t / 2, zm, lip, 'y', 30, 4) for x, r_ in fans]
def plug(C, p, L, H, T):  # one carries 150 watts, and the slot 75
    if p['watts'] <= 75: return
    w = 0.44 if p['watts'] > 225 else 0.24; m = P(0x0f1214); n = 8 if w > 0.3 else 4
    if p['shape'] == 'blower':
        x, y, z = L - 0.03, -T / 2 + 0.03, H * 0.72; box(C, 0.1, 0.17, w, x, y, z, m, 0.012); [times(quad(C, 0.036, 0.034, x + 0.0506, y + s * 0.033, z - (n - 1) * 0.027, BLACK, '+x'), n, 0, 0, 0.054) for s in (-1, 1)]; box(C, 0.06, 0.02, 0.06, x, y + 0.092, z, m, 0.005)
    else:
        x, y, z = L * 0.62 + (0.5 if p.get('water') else 0), -0.09, H - 0.02; box(C, w, 0.14, 0.14, x, y, z, m, 0.012); [times(quad(C, 0.034, 0.036, x - (n - 1) * 0.027, y + s * 0.031, z + 0.0706, BLACK), n, 0.054) for s in (-1, 1)]; box(C, 0.06, 0.02, 0.06, x, y + 0.078, z, m, 0.005)
SLASH = lambda x, z, w, h, lean: [(x - w / 2 + lean, z + h / 2), (x + w * 0.1 + lean * 0.2, z), (x - w / 2 - lean * 0.4, z - h / 2), (x + w / 2, z - h * 0.1), (x + w / 2 + lean * 0.6, z + h * 0.2)]
def stripe_(x, z, w, h, lean, n=5):  # a tiger's stripe: thick in the middle, a point at both ends
    left = [(x + lean * (f - 0.5) + 0.05 * math.sin(f * PI) - w / 2 * math.sin(f * PI) ** 0.7, z + h * (f - 0.5)) for f in [i / n for i in range(n + 1)]]; right = [(x + lean * (f - 0.5) + 0.05 * math.sin(f * PI) + w / 2 * math.sin(f * PI) ** 0.7, z + h * (f - 0.5)) for f in [i / n for i in range(n - 1, 0, -1)]]; return left + right
def motif(C, id, p, L, H, y, fans, shell, acc, X0=0, Z0=0):  # on the side that looks down
    fam = re_fam(id); put_ = lambda pts, m, t=0.02: plate(C, pts, [], t, m, y=y - t * 0.2, edge=0.006, axis='y'); lighter = col(sum(min(255, round(((shell >> s) & 255) * 1.0 + 26)) << s for s in (16, 8, 0)) if shell < 0x808080 else 0xc9d1d6, 0.4, 0.2); xs = [x for x, r in fans]; gaps = [(a + b) / 2 for a, b in zip(xs, xs[1:])]
    if fam == 'pika':  # round ears in the corners
        for x in (X0 + 0.155, L - X0 - 0.155): [put_(circ(0.1, x, z, 18), lighter) for z in (H - Z0 - 0.155, Z0 + 0.155)]; [put_(circ(0.055, x, z, 12), acc, 0.028) for z in (H - Z0 - 0.155, Z0 + 0.155)]
    if fam == 'lynx':  # pointed ears with a tuft
        for x in gaps or [X0 + 0.15, L - X0 - 0.15]:
            for s in (-1, 1): z = H / 2 + s * (H * 0.41 if gaps else H / 2 - Z0 - 0.06); k = 0.17 if gaps else 0.1; put_([(x - k, z), (x, z - s * 0.24), (x + k, z)], lighter); put_([(x - k * 0.45, z - s * 0.02), (x, z - s * 0.16), (x + k * 0.45, z - s * 0.02)], acc, 0.028)
        if gaps: [put_([(x - 0.07, z), (x + 0.07, z), (x + (0.03 if x < 1 else -0.03), H / 2)], lighter) for x in (0.1, L - 0.1) for z in (H * 0.25, H * 0.75)]
    if fam == 'tiger':
        for x in gaps: [put_(stripe_(x + dx, H / 2 + s * H * 0.36, 0.075, 0.3, 0.1 * s * (1 if dx <= 0 else -1)), acc, 0.024) for s in (-1, 1) for dx in (-0.13, 0, 0.13)]
        for x, s in ((0.1, 1), (L - 0.1, -1)): [put_(stripe_(x, H * f, 0.05, 0.26, 0.09 * s), acc, 0.024) for f in (0.2, 0.5, 0.8)]
def re_fam(id): return next((f for f in ('pika', 'lynx', 'tiger', 'yak') if id.startswith(f)), 'lynx' if id == 'pouch' else 'yak')
for id, p in PARTS.items():
    if p['type'] != 'gpu' or list(PARTS).index(id) % 3 != int(GROUP[-1]): continue
    C = thing(f'card {id}'); L, H, T = mm(p['length']), mm(p['high']), mm(p['thick']); shape = p['shape']; shell = p.get('shell', 0x24282c); pale = 'shell' in p; fam = re_fam(id)
    body = col(shell, 0.4, 0.2); acc = col(p['color'], 0.5, 0.2); low = -T + 0.01; name = {'pika': 'pika', 'lynx': 'LYNX', 'tiger': 'TIGER', 'yak': 'YAK'}[fam] + ' ' + p['name'].split()[1]
    if id in ('mole70', 'ox24'): name = p['name'].upper()
    if shape not in ('water', 'hybrid'): bracket(C, T, shape in ('blower',))
    else: bracket(C, T, True)
    fingers(C); open_ = min(1.1, L * 0.34) if shape in ('dual', 'triple', 'flagship') else 0
    pcb(C, L * 0.4, L * 0.6, H) if shape == 'slim' else pcb(C, 0.0, L - 0.05 - open_, H)
    if shape == 'slim': plate(C, [(0.5, 0.02), (1.52, 0.02), (1.52, 0.16), (0.5, 0.16)], [], 0.02, P(0x14181b), edge=0.002, axis='y')
    def backplate(y, t, mt, ink):
        x0 = L - open_; plate(C, rr(L, H, 0.05, L / 2, H / 2), [rr(open_ - 0.09, H - 0.2, 0.03, (x0 + L - 0.09) / 2, H / 2)], t, mt, y=y, edge=0.007, axis='y')  # open at the far end, where the air goes on through
        words(C, name, 0.26, (L - open_) * 0.55, y + t / 2, H * 0.5, ink, '+y', 0.0025); [cyl(C, 0.03, 0.008, x, y + t / 2, z, SH(0x8b979f), 'y', 8, 0) for x in (0.14, (L - open_) * 0.5, L - open_ - 0.08) for z in (0.1, H - 0.1)]
        for s in (0.42, 0.58): box(C, x0 * 0.5, 0.006, 0.012, x0 * 0.55, y + t / 2, H * s + (0.06 if s > 0.5 else -0.06), acc, 0.002)
    if shape == 'still':  # nothing turns: a slab of fins on two pipes
        n = FINS if id != 'pika20q' else D(0x4a555c); box(C, L * 0.86, 0.05, H * 0.8, L * 0.5, -0.035, H / 2, D(0x59636b), 0.01); lamella(C, 0.16, L - 0.05, 0.062 if T > 0.3 else 0.08, low, -0.05, 0.03, H - 0.02, n)
        for z in (0.12, H - 0.12): box(C, L * 0.88, 0.02, 0.05, L * 0.52, low + 0.004, z, body, 0.006)
        if T > 0.3: [wire(C, [(L * 0.3, -T * 0.3, H * 0.5), (L * 0.6, -T * 0.32, z), (L * 0.86, -T * 0.32, z), (L * 0.95, -T * 0.5, z), (L * 0.86, -T * 0.72, z), (L * 0.2, -T * 0.72, z)], 0.032, COPPER, sides=7, steps=3) for z in (H * 0.28, H * 0.72)]
        [plate(C, circ(0.1, x, H - 0.17, 18), [], 0.03, body, y=low - 0.004, edge=0.006, axis='y') for x in (L * 0.12, L * 0.92)]; [plate(C, circ(0.055, x, H - 0.17, 12), [], 0.034, acc, y=low - 0.006, edge=0.006, axis='y') for x in (L * 0.12, L * 0.92)]
        words(C, name, 0.2, L * 0.55, 0.0105, H * 0.55, R(0xd9dfe3), '+y', 0.001)
        if id == 'pika20q': [quad(C, 0.05, 0.03, 0.05, -0.012, 0.17 + i * 0.27 + 0.12, R((0xb3261e, 0xf0b429, 0x43d17c, 0x3f9bd8)[i]), '+z') for i in range(4)]
    if shape == 'single':
        fans = [(L * 0.48, min(0.5, H * 0.38))]; h = H * 0.86; x0, x1 = L * 0.05, L * 0.91; lamella(C, 0.25, L - 0.12, 0.05, -T * 0.42, -0.03, H * 0.08, H * 0.92, FINS); box(C, L * 0.8, 0.05, H * 0.6, L * 0.5, -0.035, H / 2, D(0x59636b), 0.01)
        shroud(C, x0, x1, H / 2 - h / 2, H / 2 + h / 2, low + T * 0.35, T * 0.7, fans, body, 0.16 if fam == 'pika' else 0.06, lip=body); motif(C, id, p, L * 0.96, H, low, fans, shell, acc, x0, H / 2 - h / 2)
        [wire(C, [(L * 0.2, -T * 0.2, z), (L * 0.9, -T * 0.2, z), (L * 0.95, -T * 0.28, z), (L * 0.9, -T * 0.36, z)], 0.03, COPPER, sides=7, steps=3) for z in (H * 0.35, H * 0.65)]; words(C, name, 0.2, L * 0.55, 0.0105, H * 0.55, R(0xd9dfe3), '+y', 0.001)
    if shape in ('dual', 'triple'):
        n = 2 if shape == 'dual' else 3; fans = [((L * (i + 0.5)) / n, min(0.55, L / n / 2 - 0.075, H * 0.42)) for i in range(n)]; blossom = id in ('lynx80p', 'lynx70l')
        backplate(0.045, 0.03, col(0xdfe3e4, 0.4, 0.6) if pale else D(0x3a4046), R(0x59636b if pale else 0xc9d1d6)); lamella(C, 0.2, L - 0.08, 0.05, -T * 0.52, -T * 0.06, H * 0.03, H * 0.965, FINS); shroud(C, 0, L, 0, H, low + T * 0.28, T * 0.56, fans, body, 0.14 if fam == 'pika' else 0.07, lip=body)
        box(C, L * 0.62, T * 0.2, 0.05, L * 0.42, -T * 0.32, H - 0.02, body, 0.012); [wire(C, [(L * 0.72, y, H * 0.93), (L * 0.86, y, H * 0.945), (L - 0.09, y, H * 0.92), (L - 0.09, y, H * 0.75)], 0.03, COPPER, sides=7, steps=4) for y in (-T * 0.2, -T * 0.38)]
        if p.get('snap'):  # three fans in frames of their own, held by magnets
            for x, r in fans: s = min(L / n - 0.04, H - 0.06); plate(C, rr(s, s, 0.09, x, H / 2), [circ(r + 0.035, x, H / 2, 30)], 0.05, col(0x2f353a, 0.4, 0.2), y=low - 0.018, edge=0.012, axis='y', seg=2); [cyl(C, 0.035, 0.012, x + sx * (s / 2 - 0.08), low - 0.046, H / 2 + sz * (s / 2 - 0.08), SH(0xc9a54a), '-y', 12, 0.003) for sx in (-1, 1) for sz in (-1, 1)]; plate(C, rr(0.2, 0.05, 0.02, x, H * 0.955), [], 0.02, acc, y=low - 0.05, edge=0.005, axis='y')
        elif p.get('timber'):  # walnut along the edge and on the back
            oak = grain('card wood', 0xb98652, 0.5); planks(C, L * 0.56, T * 0.34, 0.04, L * 0.32, -T * 0.3, H + 0.012, oak, 'x', 0.012); planks(C, (L - open_) * 0.8, 0.02, H * 0.2, (L - open_) * 0.52, 0.066, H * 0.2, oak, 'x', 0.006); planks(C, (L - open_) * 0.8, 0.02, H * 0.2, (L - open_) * 0.52, 0.066, H * 0.8, oak, 'x', 0.006)
            [planks(C, 0.09, 0.026, H * 0.92, x, low - 0.002, H / 2, oak, 'z', 0.01) for x in (L / 3, L * 2 / 3)]
        elif blossom:  # five petals between the fans
            x = L / 2
            for s in (-1, 1): z = H / 2 + s * H * 0.37; [plate(C, [(x + math.cos(a) * 0.075 + math.cos(b) * 0.055, z + math.sin(a) * 0.075 + math.sin(b) * 0.055) for b in [TAU * j / 12 for j in range(12)]], [], 0.02, acc, y=low - 0.004, edge=0.006, axis='y') for a in [TAU * k / 5 + 0.3 for k in range(5)]]; plate(C, circ(0.035, x, z, 12), [], 0.03, col(0xfff4f7, 0.4, 0.2), y=low - 0.004, edge=0.006, axis='y')
        else: motif(C, id, p, L, H, low, fans, shell, acc)
    if shape == 'blower':
        lo = -T + 0.03; dark = col(0x1d2125, 0.4, 0.2); fans = [(L - 0.55, 0.42)]; plate(C, rr(L, H, 0.03, L / 2, H / 2), [], 0.03, D(0x3a4046), y=0.045, edge=0.006, axis='y'); words(C, name, 0.24, L * 0.5, 0.06, H * 0.5, R(0xc9d1d6), '+y', 0.0025)
        shroud(C, 0, L, 0, H, lo + T / 2 - 0.0, T, fans, dark, 0.03, 0.02); floor = min(0.2, T - 0.02); cyl(C, 0.45, 0.01, L - 0.55, lo + floor, H / 2, R(0x0b0d0e), 'y', 28, 0); ringy(C, 0.465, 0.014, L - 0.55, lo, H / 2, SH(0x8b979f), 'y', 40, 5)
        for i in range(6): box(C, 0.02, T * 0.7, 0.02, L - 0.95 + i * 0.12, -T * 0.45, H + 0.002, acc, 0.004)
        if fam == 'yak':  # a long coat
            for i in range(15): z = 0.12 + i * (H - 0.24) / 14; x1 = L - 1.13 - 0.16 * abs(math.sin(i * 1.7)); wire(C, [(0.14 + (x1 - 0.14) * f, lo + 0.005, z + 0.02 * math.sin(f * 7 + i * 1.3)) for f in (0, 0.2, 0.4, 0.6, 0.8, 1)], 0.011, col(0x2f353a, 0.4, 0.2), sides=5, steps=2)
            plate(C, rr(0.62, 0.24, 0.03, (L - 1.0) * 0.55, H / 2), [], 0.03, dark, y=lo - 0.004, edge=0.008, axis='y'); words(C, name, 0.15, (L - 1.0) * 0.55, lo - 0.019, H / 2, acc, '-y', 0.002)
        else: [plate(C, [(0.12 + k * 0.42, 0.1), (0.4 + k * 0.42, H / 2), (0.12 + k * 0.42, H - 0.1), (0.22 + k * 0.42, H - 0.1), (0.5 + k * 0.42, H / 2), (0.22 + k * 0.42, 0.1)], [], 0.02, acc if k == 2 else col(0x3a4249, 0.4, 0.2), y=lo - 0.002, edge=0.006, axis='y') for k in range(3)]
    if shape == 'slim':
        fans = [(L * s, 0.62) for s in (0.27, 0.74)]; st = SH(0xaeb8bf); dk = D(0x2c3136); shroud(C, 0, L, 0, H, 0.03, 0.05, fans, D(0x5b636a), 0.03, 0.01, z=H / 2)
        for z in (0.06, H - 0.06): box(C, L, T, 0.1, L / 2, -T / 2 + 0.03, z, st, 0.02, 2)
        for x in (0.1, L / 2, L - 0.06): box(C, 0.1, T, H, x, -T / 2 + 0.03, H / 2, st, 0.02, 2)
        lamella(C, 0.2, L - 0.12, 0.045, -T * 0.53, -T * 0.07, H * 0.08, H * 0.92, dk); shroud(C, 0.06, L - 0.06, 0.05, H - 0.05, -T + 0.072, 0.08, fans, dk, 0.04, 0.012, lip=st)
        [plate(C, stripe_(L * 0.505 + dx, H / 2 + s * H * 0.34, 0.05, 0.28, 0.08 * s), [], 0.02, acc, y=-T + 0.03, edge=0.005, axis='y') for s in (-1, 1) for dx in (-0.09, 0.03)]; words(C, name, 0.12, L * 0.505, 0.056, H * 0.5, acc, '+y', 0.002, HALF)
    if shape == 'flagship':
        fans = [((L * i) / 3, 0.55) for i in (0.5, 1.5, 2.5)]; dk = col(0x1d2125, 0.4, 0.2); backplate(0.055, 0.05, D(0x2c3136), acc); p.get('panel') and plate(C, rr(0.78, 0.56, 0.04, L * 0.5, H * 0.5), [rr(0.63, 0.43, 0.01, L * 0.5, H * 0.5)], 0.04, SH(0xc99a2e), y=0.09, edge=0.01, axis='y', seg=2)
        lamella(C, 0.2, L - 0.07, 0.05, -T * 0.6, -T * 0.05, H * 0.02, H * 0.98, SH(0x9aa4ab)); shroud(C, 0, L, -0.02, H + 0.02, low + T * 0.22, T * 0.44, fans, dk, 0.1, 0.04, lip=dk); motif(C, id, p, L, H, low, fans, 0x1d2125, acc)
        [wire(C, [(0.3, y, H * 0.95), (L * 0.5, y, H * 0.96), (L - 0.2, y, H * 0.95), (L - 0.1, y, H * 0.85)], 0.034, COPPER, sides=7, steps=3) for y in (-T * 0.16, -T * 0.32, -T * 0.48)]
        [plate(C, stripe_(0.3 + k * 0.22, -T * 0.36, 0.05, T * 0.36, 0.1), [], 0.02, acc, z=H + 0.004, edge=0.004) for k in range(int((L - 0.5) / 0.22)) if not 0.55 < (0.3 + k * 0.22) / L < 0.7]
    if shape == 'water':  # a thin plate, the board, and a slab of metal under a clear window with channels cut in it
        cov = D(0x1b1f23) if not pale else col(0xeceeed, 0.4, 0.2); nick = SH(0xc9d1d6); groove = D(0x4a555c); plate(C, rr(L, H, 0.04, L / 2, H / 2), [], 0.035, cov, y=0.05, edge=0.006, axis='y'); box(C, L * 0.34, 0.008, 0.07, L * 0.28, 0.069, H - 0.16, acc, 0.002); words(C, name, 0.24, L * 0.45, 0.0675, H * 0.45, R(0xc9d1d6 if not pale else 0x59636b), '+y', 0.0025)
        plate(C, rr(L - 0.12, H - 0.08, 0.04, L / 2, H / 2), [], 0.13, nick, y=-0.09, edge=0.012, axis='y'); plate(C, rr(L - 0.08, H, 0.05, L / 2, H / 2), [rr(L - 0.36, H - 0.22, 0.06, L / 2 + 0.02, H / 2)], 0.1, cov, y=-0.2, edge=0.014, axis='y', seg=1)
        box(C, L - 0.34, 0.1, H - 0.2, L / 2 + 0.02, -0.203, H / 2, clear(0xeaf6fa, 0.22), 0.01)
        for z in (H * 0.18, H * 0.78): plate(C, rr(L * 0.52, 0.07, 0.034, L * 0.36, z), [], 0.014, groove, y=-0.158, edge=0.003, axis='y')
        for x, w in ((L * 0.6, 0.07), (L * 0.8, 0.1)): plate(C, rr(w, H * 0.6, w * 0.48, x, H / 2), [], 0.014, groove, y=-0.158, edge=0.003, axis='y')
        plate(C, rr(0.44, 0.44, 0.03, L * 0.36, H * 0.48), [], 0.014, COPPER, y=-0.158, edge=0.003, axis='y'); times(box(C, 0.012, 0.018, 0.4, L * 0.36 - 0.2, -0.17, H * 0.48, nick, 0), 16, 0.027)
        o = [times(cyl(C, 0.03, 0.02, 0.24, -0.255, z, SH(0x9aa4ab), '-y', 8, 0.005), 9, (L - 0.48) / 8) for z in (0.07, H - 0.07)]
        x = L * 0.62 - 0.15; box(C, 0.74, 0.3, 0.34, x, -0.1, H + 0.02, cov, 0.035, 2)
        for s in (-0.2, 0.2): turned(C, [(0.13, 0), (0.13, 0.012), (0.1, 0.012), (0.095, -0.001), (0.01, -0.001)], x + s, -0.09, H + 0.19, nick, sides=24); cyl(C, 0.09, 0.004, x + s, -0.09, H + 0.194, BLACK, sides=18, edge=0)
    if shape == 'hybrid':  # smooth, with one small fan. Its hoses leave by the edge
        cov = col(0xe6e9e8 if pale else 0x1d2125, 0.4, 0.2); fans = [(L * 0.79, min(0.5, H * 0.36))]; plate(C, rr(L, H, 0.05, L / 2, H / 2), [], 0.035, col(0xdfe3e4, 0.4, 0.6) if pale else D(0x2c3136), y=0.05, edge=0.006, axis='y'); words(C, name, 0.26, L * 0.5, 0.0675, H * 0.5, acc, '+y', 0.0025)
        t = T * 0.86; lo = -T * 0.89; shroud(C, 0.02, L - 0.02, 0, H, lo + t / 2, t, fans, cov, 0.12, 0.04, lip=acc); cyl(C, fans[0][1] + 0.03, 0.01, fans[0][0], lo + 0.2, H / 2, R(0x0b0d0e), 'y', 28, 0)
        pan = col(0xd3d8d9 if pale else 0x2a2f33, 0.4, 0.2); plate(C, rr(L * 0.5, H * 0.7, 0.1, L * 0.33, H / 2), [], 0.02, pan, y=-T * 0.9, edge=0.007, axis='y')
        if fam == 'tiger': [plate(C, stripe_(L * 0.13 + k * L * 0.1, H * 0.5, 0.08, H * (0.42 + 0.14 * (k % 2)), 0.16), [], 0.02, acc, y=-T * 0.905, edge=0.005, axis='y') for k in range(5)]
        else: [plate(C, [(L * 0.33 + s * 0.42, H * 0.72), (L * 0.33 + s * 0.2, H * 0.4), (L * 0.33 + s * 0.05, H * 0.62)][::s], [], 0.02, acc, y=-T * 0.905, edge=0.005, axis='y') for s in (-1, 1)]
        times(box(C, 0.05, T * 0.28, 0.012, 0.2, -T * 0.3, H + 0.001, R(0x0b0d0e), 0.002), 5, 0.1)
        for i in (0, 1): turned(C, [(0.095, -0.06), (0.095, 0.0), (0.085, 0.015), (0.085, 0.08), (0.07, 0.09), (0.02, 0.09)], L * 0.44 + i * 0.17, -T * 0.42, H + 0.04, D(0x3a4046), sides=18)
    plug(C, p, L, H, T)
if GROUP == 'card0': C = thing('stripe'); box(C, 1, 0.05, 0.02, 0, 0, 0, CP, 0.004)
if 'card pouch' in things:  # a pocket on its back, with a drive looking out of it
    C = things['card pouch']; p = PARTS['pouch']; L, H = mm(p['length']), mm(p['high']); box(C, 1.0, 0.03, 0.36, L * 0.3, 0.072, H * 0.5, P(0x2b2f33), 0.01, 2); box(C, 0.9, 0.012, 0.24, L * 0.3 + 0.12, 0.09, H * 0.5, P(0x14181b), 0.004); quad(C, 0.4, 0.14, L * 0.3 + 0.2, 0.0965, H * 0.5, PAPER, '+y'); words(C, '2 TB', 0.1, L * 0.3 + 0.2, 0.097, H * 0.5, R(0x23272b), '+y', 0.001)
if 'card yaktwins' in things: C = things['card yaktwins']; p = PARTS['yaktwins']; L, H, T = mm(p['length']), mm(p['high']), mm(p['thick']); [(box(C, 0.42, 0.03, 0.42, L * f, -T - 0.004, H * 0.5, SH(0xc99a2e), 0.02), words(C, n, 0.2, L * f, 0.075, H * 0.75, R(0xc9a54a), '+y', 0.001)) for f, n in ((0.3, 'I'), (0.58, 'II'))]
if 'card mole70' in things: C = things['card mole70']; H, T = mm(111), mm(38); [box(C, 0.01, 0.05, 0.16, -0.03, -0.09 - k * 0.075, 0.2 + j * 0.24, R(0x0b0d0e), 0.004) for k in range(4) for j in range(4)]; quad(C, 0.5, 0.26, 1.3, 0.07, H * 0.25, PAPER, '+y'); words(C, 'HALL 3', 0.11, 1.3, 0.0705, H * 0.25, R(0xb3261e), '+y', 0.001)
