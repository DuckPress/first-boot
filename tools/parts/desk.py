# Mice, headphones and what keyboards are made of.
from bisect import bisect_right
K = 1 / 100; AT = [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 1]
FORMS = {
  'office': dict(long=101, lip=9, high=[13, 22, 30, 33, 36, 38, 39, 38, 36, 30, 25, 17], left=[10, 26, 30, 30, 29, 27.5, 27, 28, 28, 25, 20, 11]),
  'ergo': dict(long=127, lip=15, high=[18, 26, 35, 39, 42, 44, 43, 39, 32, 22, 15, 8], left=[12, 32.5, 32, 31.5, 32, 32, 32, 33, 33, 29, 23.5, 12], right=[10, 31.5, 31.5, 31, 31, 32, 33.5, 33, 31, 24, 17, 8], lean=0.13, side=True),
  'sym': dict(long=125, lip=13, high=[17, 23, 33, 36, 39, 40, 40, 37, 33, 25, 19, 9], left=[10, 28, 31, 31, 31, 30, 31, 32, 31, 26, 20, 10], side=True),
  'comb': dict(long=122, lip=13, high=[16, 24, 32, 34, 37, 38, 38, 35, 29, 21, 15, 8], left=[11, 30, 31, 31.5, 31.5, 31, 31, 33, 32, 27, 21, 11], side=True, holes=True),
  'travel': dict(long=107, lip=7, high=[10, 14, 18, 21, 23, 24.5, 25.5, 26.3, 26.5, 23, 19, 12], left=[16, 27, 29, 29.4, 29.4, 29.4, 29.4, 29.2, 28.4, 25, 20, 12], boxy=0.34),
  'ball': dict(long=132, lip=11, high=[15, 26, 38, 42, 46, 48, 48, 45, 40, 31, 24, 14], left=[22, 30, 34.5, 42, 49, 50, 42, 28, 21, 18, 15, 8], right=[6, 26, 37, 44, 48, 50, 50, 47, 41, 31, 23, 12]),
  'upright': None,
  'sprite': dict(long=98, lip=8, high=[10, 16, 24, 27, 29, 30, 29, 26, 20, 14, 10, 6], left=[7, 21, 23, 23, 22, 21.5, 22, 23, 22, 18, 14, 8], holes=True),
  'calm': dict(long=125, lip=13, high=[17, 23, 33, 36, 39, 40, 40, 37, 33, 25, 19, 9], left=[10, 28, 31, 31, 30, 29, 30, 31.5, 31, 26, 20, 10], side=True),
  'own': None,
}
def curve(l):
    def f(t):
        i = 1
        while i < len(AT) - 1 and t > AT[i]: i += 1
        k = min(1, max(0, (t - AT[i - 1]) / (AT[i] - AT[i - 1]))); g = lambda n: l[min(len(l) - 1, max(0, n))]; a, b, c, d = g(i - 2), g(i - 1), g(i), g(i + 1); return b + 0.5 * k * (c - a + k * (2 * a - 5 * b + 4 * c - d + k * (3 * (b - c) + d - a)))
    return f
tail = lambda t: math.sqrt(max(0, 1 - ((t - 0.9) / 0.1) ** 2)) if t > 0.9 else 1
def shell(long, lip, high, left, right=None, lean=0, boxy=0.5, **_):
    h, l, r = curve(high), curve(left), curve(right or left)
    def f(t, u):
        a = PI * u; c = math.cos(a); w = (l(t) if c > 0 else r(t)) * (0.25 + 0.75 * tail(t)); x = -math.copysign(abs(c) ** boxy, c) * w if c else 0; foot = 2 + lip * max(0, 1 - t / 0.09); top = foot + max(2, h(t) - foot) * (0.12 + 0.88 * tail(t)); y = foot + (top - foot) * max(0, math.sin(a)) ** 0.62 * (1 - lean * (x / w) * min(1, t * 3)); return Vector((x * K, y * K, (t - 0.5) * long * K))
    return f
RID = [Vector((x, y, 0)) for x, y in ((-37, 0), (-35, 9), (-25, 24), (-26, 46), (-25, 62), (-13, 74), (0, 70), (12, 52), (23, 31), (31, 13), (35, 0))]
def ridge(u):
    s = min(0.99999, max(0, u)) * (len(RID) - 1); i = int(s); t = s - i; g = lambda n: RID[n] if 0 <= n < len(RID) else (2 * RID[0] - RID[1] if n < 0 else 2 * RID[-1] - RID[-2]); a, b, c, d = g(i - 1), g(i), g(i + 1), g(i + 2); return 0.5 * ((2 * b) + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)
tall_, wide_ = curve([0.62, 0.79, 0.86, 0.91, 0.96, 0.99, 1, 0.97, 0.88, 0.7, 0.55, 0.36]), curve([0.42, 0.7, 0.84, 0.92, 0.97, 1, 1, 0.98, 0.92, 0.78, 0.64, 0.4])
def upright(t, u): p = ridge(u); return Vector((p.x * wide_(t) * (0.25 + 0.75 * tail(t)) * K, (2 + p.y * tall_(t) * (0.12 + 0.88 * tail(t))) * K, (t - 0.5) * 115 * K))
for id, p in PARTS.items():
    if p['type'] != 'mouse' or p['form'] == 'own': continue
    form = FORMS[p['form']]; f_ = p['form']; C = thing(f'mouse {id}'); at = shell(**form) if form else upright; long = (form['long'] if form else 115) * K; c = p['color']; rough = 0.3 if f_ == 'travel' else 0.5; main = col(c, rough, 0); dark = P(0x15181b); grip = R(sum(round(((c >> s) & 255) * 0.72) << s for s in (16, 8, 0))); inky = R(0x07090a)
    def out(t, u, e=0.004): n = (at(min(1, t + e), u) - at(max(0, t - e), u)).cross(at(t, min(1, u + e)) - at(t, max(0, u - e))); return n.normalized() if n.length > 1e-9 else Vector((0, 1, 0))
    on = lambda t, u, lift: at(t, u) + out(t, u) * lift * K
    u0, uc, u1 = (0.2, 0.5, 0.8) if form else (0.56, 0.7, 0.86); back = 0.44 if f_ == 'office' else 0.47
    # The shell itself, with real grooves where its parts meet
    nt, nu = 44, 34; ts = [1 - (1 - i / nt) ** 1.45 for i in range(nt + 1)]; us = [j / nu for j in range(nu + 1)]
    ts[min(range(len(ts)), key=lambda i: abs(ts[i] - back))] = back
    for q in (u0, uc, u1): us[min(range(len(us)), key=lambda i: abs(us[i] - q))] = q
    def deep(t, u):
        g = 0
        for q in ((u0, uc, u1) if form else (uc,)): g = max(g, 1.0 if abs(u - q) < 1e-6 and 0.004 < t <= back + 1e-6 else 0)
        if abs(t - back) < 1e-6 and u0 - 1e-6 <= u <= u1 + 1e-6: g = 1.0
        return g
    grid(C, [[(on(t, u, -deep(t, u) * 1.1) if deep(t, u) else at(t, u)) for u in us] for t in ts], main, flip=True)
    for t, flip in ((0, False), (1, True)):  # closed at the front and the back
        bm = bmesh.new(); m0 = bm.verts.new(at(t, 0).lerp(at(t, 1), 0.5)); ring = [bm.verts.new(at(t, u)) for u in us]
        for a, b in zip(ring, ring[1:]): bm.faces.new((m0, b, a) if flip else (m0, a, b))
        add(C, 'end', from_bm(bm, 'end'), main)
    grid(C, [[at(t, 0).lerp(at(t, 1), j / 6) for j in range(7)] for t in ts], main, flip=False)  # its belly, with something smooth to slide on
    for t0, t1 in ((0.08, 0.17), (0.83, 0.92)): grid(C, [[at(t, 0).lerp(at(t, 1), 0.2 + 0.6 * j / 6) + Vector((0, -0.012, 0)) for j in range(7)] for t in [t0 + (t1 - t0) * i / 4 for i in range(5)]], P(0xe9ecee), flip=False)
    def patch(t0, t1, a0, a1, lift, mt, n=8, k=8): return grid(C, [[on(t0 + (t1 - t0) * i / n, a0 + (a1 - a0) * j / k, lift * (0.75 if i in (1, n - 1) or j in (1, k - 1) else 1) if i % n and j % k else -0.6) for j in range(k + 1)] for i in range(n + 1)], mt, flip=True)
    def seam(pts, r=0.5): wire(C, [on(t, u, 0.05) for t, u in pts], r * K, inky, sides=5, steps=2)
    line = lambda t0, t1, a0, a1, n=6: [(t0 + (t1 - t0) * i / n, a0 + (a1 - a0) * i / n) for i in range(n + 1)]
    seam(line(0.006, back, uc, uc), 0.42); seam(line(back, back, u0, u1, 10), 0.42)
    for a in ((0.055, 0.945) if form else (0.055,)): seam(line(0.1, 0.93, a, a, 14), 0.42 if a < 0.5 or form else 0.3)
    patch(0.11, 0.34, uc - 0.032, uc + 0.032, 0.5, inky, 14, 6); h = on(0.215, uc, -7.4 if form else -7); n = out(0.215, uc); T = Matrix.Translation(h) @ Matrix.Rotation(-math.atan2(n.x, n.y), 4, 'Z') @ Matrix.Rotation(HALF, 4, 'Y')
    for o in (turned(C, [(11.2 * K, -3.6 * K), (12.6 * K, -2.6 * K), (12.6 * K, 2.6 * K), (11.2 * K, 3.6 * K)], 0, 0, 0, R(0x23282c), sides=32), turned(C, [(7 * K, -3.8 * K), (7 * K, 3.8 * K)], 0, 0, 0, SH(0x8b979f), sides=18)): o.matrix_world = T
    for i in range(24): o = box(C, 1.1 * K, 1.5 * K, 6 * K, 0, 0, 0, R(0x0b0d0e), 0.002); o.matrix_world = T @ Matrix.Rotation(i * PI / 12, 4, 'Z') @ Matrix.Translation((12.6 * K, 0, 0))
    if f_ != 'travel': patch(0.365, 0.42, uc - 0.035, uc + 0.035, 1.0, dark, 6, 6)
    if (form and form.get('side')) or not form: a, b = (0.13, 0.235) if form else (0.3, 0.38); [patch(t0, t1, a, b, 1.5, dark, 8, 6) for t0, t1 in ((0.37, 0.505), (0.52, 0.655))]
    if f_ in ('ergo', 'office'): patch(0.3, 0.8, 0.06, 0.12, 0.4, grip, 14, 4)
    if f_ == 'office': patch(0.3, 0.8, 0.88, 0.94, 0.4, grip, 14, 4)
    if form and form.get('holes'):
        for i in range(11):
            for j in range(-5, 6):
                t = 0.52 + i * 0.037; u = 0.5 + (j + (i % 2) / 2) * 0.052
                if 0.25 <= u <= 0.75: o = plate(C, circ(2.0 * K, n=6), [], 0.5 * K, inky, edge=0); o.matrix_world = Matrix.Translation(on(t, u, 0.02)) @ out(t, u).to_track_quat('Z', 'Y').to_matrix().to_4x4()
    logo = {'dormouse': 'zz', 'wren': 'wren', 'hornet': None, 'petalm': None, 'badger': None, 'tortoise': None, 'gnat': None, 'placebo': 'hm.'}.get(id); t = 0.74; Q = Matrix.Translation(on(t, 0.5, 0.45)) @ out(t, 0.5).to_track_quat('Z', 'Y').to_matrix().to_4x4()
    if id == 'hornet': [grid(C, [[on(t0 + dt, u, 0.4) for u in [0.24 + 0.52 * j / 14 for j in range(15)]] for dt in (0, 0.02, 0.045)], dark, flip=True) for t0 in (0.6, 0.7, 0.8)]  # a striped tail
    if id == 'petalm': [setattr(plate(C, [(math.cos(a) * 0.055 + math.cos(b) * 0.04, math.sin(a) * 0.055 + math.sin(b) * 0.04) for b in [TAU * j / 10 for j in range(10)]], [], 0.008, P(0xfbdce7), edge=0.002), 'matrix_world', Q) for a in [TAU * k / 5 for k in range(5)]]
    if id == 'badger': [grid(C, [[on(0.55 + 0.4 * i / 16, u, 0.5) for u in (a, a + 0.02, a + 0.04, a + 0.06)] for i in range(17)], P(0xe9ecee), flip=True) for a in (0.44, 0.56)]
    if f_ == 'ball':  # the thumb rolls a ball, and the mouse stays where it is
        s = Vector((-31 * K, 33 * K, (0.43 - 0.5) * long)); w = Vector((-0.75, 0.75, 0.05)); o = ringy(C, 17.6 * K, 2.6 * K, 0, 0, 0, R(0x0b0d0e), sides=36, minor=8); o.matrix_world = Matrix.Translation(s) @ w.to_track_quat('Z', 'Y').to_matrix().to_4x4()
        turned(C, [(17 * K * math.sin(PI * i / 14) + (0.0005 if i in (0, 14) else 0), -17 * K * math.cos(PI * i / 14)) for i in range(15)], s.x - 0.045, s.y + 0.045, s.z, col(0xc2282d, 0.1, 0.1), sides=24)
    if not p.get('wireless'):
        z = -long / 2; y = ((form['lip'] if form else 10) + 3) * K; turned(C, [(3.6 * K, -5 * K), (3.4 * K, 0), (2.6 * K, 6 * K)], 0, y, z - 3 * K, R(0x0f1214), '-z', 12); wire(C, [(0, y, z), (0, y * 0.9, z - 0.12), (0.06, 0.03, z - 0.3), (0.3, 0.025, z - 0.46), (0.75, 0.025, z - 0.5)], 1.7 * K, dark, sides=8, steps=6)

# ---- Headphones, on a stand. They face you, so the wearer's left is on your right ----
LOW = 0.3; MID = LOW + 0.56; UP = LOW + 1.31
C = thing('headset stand'); turned(C, [(0.42, 0), (0.425, 0.012), (0.42, 0.035), (0.39, 0.052), (0.06, 0.056), (0.045, 0.09), (0.035, 0.14)], 0, 0.0, 0, P(0x23272b), 'y', 36); turned(C, [(0.035, 0), (0.035, UP + 0.47)], 0, 0.1, 0, SH(0x8b979f), 'y', 14); wire(C, [(-0.17, UP + 0.585, 0), (-0.1, UP + 0.6, 0), (0, UP + 0.606, 0), (0.1, UP + 0.6, 0), (0.17, UP + 0.585, 0)], 0.055, R(0x23272b), sides=10, steps=2)
for id, p in PARTS.items():
    if p['type'] != 'headset' or p.get('bone'): continue
    C = thing(f'headset {id}'); c = p['color']; wooden_ = id == 'veranda'; main = grain('cup wood', c, 0.4) if wooden_ else col(c, 0.4, 0.2); band_ = col(0x2a2320 if wooden_ else c, 0.4, 0.2); steel = SH(0x8b979f); soft = R(0x23272b); lea = R({'conch': 0xb9a98a, 'veranda': 0x3a2a20}.get(id, 0x1b1f23))
    def arch(ro, ri, d, a0, mt, puff=0.0, n=30):  # a strip bent over the head
        rows = []
        for i in range(n + 1):
            a = a0 + (PI - 2 * a0) * i / n; ca, sa = math.cos(a), math.sin(a); e = 0.02; prof = [(ri, -d / 2 + e), (ri + e, -d / 2), (ro - e, -d / 2), (ro, -d / 2 + e), (ro + puff, 0), (ro, d / 2 - e), (ro - e, d / 2), (ri + e, d / 2), (ri, d / 2 - e), (ri - puff, 0)]
            rows.append([(ca * r, UP + sa * r, z) for r, z in prof])
        return grid(C, rows, mt, wrap=True, caps=True)
    arch(0.79, 0.745, 0.3, 0.0, band_); arch(0.735, 0.655, 0.27, 0.5, soft if id != 'conch' else lea, puff=0.012)
    [wire(C, [(math.cos(a) * 0.735, UP + math.sin(a) * 0.735, z) for a in [0.55 + (PI - 1.1) * i / 10 for i in range(11)]], 0.006, R(0x59636b), sides=4, steps=2) for z in (-0.137, 0.137)]
    for s in (-1, 1):
        def cup(prof, mt, sides=36):  # profile of (share of the whole cup, x)
            o = turned(C, [(r, x) for r, x in prof], 0, 0, 0, mt, sides=min(sides, 32)); o.matrix_world = Matrix.Translation((0, MID, 0)) @ Matrix(((0, 0, s, 0), (0.555, 0, 0, 0), (0, 0.44 * s, 0, 0), (0, 0, 0, 1))); return o
        if p.get('open'):
            cup([(0.97, 0.62), (1.0, 0.64), (1.0, 0.75), (0.93, 0.8), (0.86, 0.85), (0.78, 0.852), (0.77, 0.8), (0.02, 0.8)], main); cup([(0.76, 0.803), (0.02, 0.803)], R(0x0d1012))
            for i in range(-4, 5): w = 0.42 * math.sqrt(1 - (i / 4.9) ** 2); box(C, 0.022, 2 * w, 0.03, s * 0.842, MID, i * 0.068, main, 0.006)
            if id == 'cathedral': [ringy(C, 1, 0.03, 0, 0, 0, steel, sides=36, minor=5).__setattr__('matrix_world', Matrix.Translation((s * 0.85, MID, 0)) @ Matrix(((0, 0, s, 0), (0.555 * q, 0, 0, 0), (0, 0.44 * q * s, 0, 0), (0, 0, 0, 1)))) for q in (0.82, 0.45)]
        else:
            cup([(0.97, 0.62), (1.0, 0.64), (1.0, 0.75), (0.97, 0.785), (0.88, 0.84), (0.8, 0.852), (0.62, 0.852), (0.6, 0.846), (0.56, 0.856), (0.3, 0.864), (0.02, 0.864)], main); cup([(0.55, 0.858), (0.5, 0.865), (0.02, 0.8665)], G(0x15181b))
            w = {'earmuff': 'E', 'herald': 'H', 'conch': '@', 'switchboard': '#'}[id]; words(C, w, 0.24, s * 0.868, MID, 0, P(0xb3261e) if id == 'herald' else SH(0xc9d1d6), '+x' if s > 0 else '-x', 0.002, -HALF * s)
        cup([(0.7, 0.59), (0.7, 0.61), (0.02, 0.61)], R(0x0d1012), 24); o = ringy(C, 0.75, 0.24, 0, 0, 0, lea, sides=36, minor=10); o.matrix_world = Matrix.Translation((s * 0.52, MID, 0)) @ Matrix.Rotation(HALF, 4, 'Y') @ Matrix.Diagonal((0.42, 0.54, 0.425, 1)); o = ringy(C, 0.99, 0.018, 0, 0, 0, R(0x3a4046), sides=36, minor=4); o.matrix_world = Matrix.Translation((s * 0.612, MID, 0)) @ Matrix.Rotation(HALF, 4, 'Y') @ Matrix.Diagonal((0.42, 0.54, 1, 1))
        box(C, 0.035, 0.34, 0.13, s * 0.765, UP - 0.08, 0, steel, 0.012); times(box(C, 0.004, 0.006, 0.09, s * 0.785, UP - 0.2, 0, R(0x3a4046), 0), 6, 0, 0.03); wire(C, [(s * 0.74, MID + math.sin(a) * 0.6, math.cos(a) * 0.465) for a in [PI * i / 8 for i in range(9)]], 0.026, D(0x3a4046), sides=8, steps=3); [cyl(C, 0.045, 0.05, s * 0.745, MID, z, steel, 'x', 12) for z in (-0.462, 0.462)]
    if wooden_:
        for o in C.objects:
            if o.data.materials[0].name == 'cup wood': uv = o.data.uv_layers.new(name='UVMap'); [setattr(uv.data[l.index], 'uv', ((o.matrix_world @ o.data.vertices[l.vertex_index].co).z / 1.4, (o.matrix_world @ o.data.vertices[l.vertex_index].co).y / 1.4)) for l in o.data.loops]
    if p.get('mic'): wire(C, [(0.78, MID - 0.25, 0.32), (0.74, MID - 0.42, 0.56), (0.42, MID - 0.48, 0.74)], 0.022, R(0x15181b), sides=7, steps=8); turned(C, [(0.02, -0.095), (0.05, -0.08), (0.066, -0.03), (0.066, 0.03), (0.05, 0.08), (0.02, 0.095)], 0.38, MID - 0.48, 0.75, R(0x0d1012), 'x', 14); ringy(C, 0.066, 0.006, 0.44, MID - 0.48, 0.75, P(0xb3261e if id == 'herald' else 0x59636b), 'x', 14, 4)
    if not p.get('wireless'): wire(C, [(0.72, MID - 0.52, 0.02), (0.71, MID - 0.62, 0.03), (0.68, 0.1, 0.08), (0.6, 0.03, 0.16), (0.4, 0.024, 0.42)], 0.02, R(0x15181b), sides=6, steps=5)

# ---- Keyboards. The game puts one cap on every key and stretches it to its width ----
U = 0.2; GAP = 0.011; W0 = U - GAP
def cap(name, tall, dish, bow=False, taper=(0.058, 0.046), corner=0.022, soft=0.012, scoop=0.0):
    C = thing(f'cap {name}'); m = CP
    def ring(w, d, r, y, k=2): return [(a, y, b) for a, b in rr(w, d, r, 0, 0, k)]
    wt, dt = W0 - taper[0], W0 - taper[1]; low = ring(W0, W0, corner * 0.6, 0.0); mid = ring(W0 - taper[0] * 0.8, W0 - taper[1] * 0.8, corner * 0.9, tall * 0.86); rows = [low, mid]
    def topy(x, z): q = (1 - min(1, abs(x) / (wt / 2)) ** 2) if not bow else -(1 - min(1, abs(z) / (dt / 2)) ** 2) * 0.6; return tall - dish * q - scoop * (1 - min(1, (abs(z) / (dt / 2))) ** 2)
    for f in (1.0, 0.8, 0.45): r = ring(wt * f - (0 if f < 1 else 0.004), dt * f - (0 if f < 1 else 0.004), corner * f, 0); rows.append([(x, topy(x, z), z) for x, _, z in r])
    bm = bmesh.new(); g = [[bm.verts.new(q) for q in r] for r in rows]; n = len(rows[0]); [bm.faces.new((a[k], b[k], b[(k + 1) % n], a[(k + 1) % n])) for a, b in zip(g, g[1:]) for k in range(n)]; c = bm.verts.new((0, topy(0, 0), 0)); [bm.faces.new((g[-1][k], c, g[-1][(k + 1) % n])) for k in range(n)]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    if sum(f.normal.y * f.calc_area() for f in bm.faces) < 0: bmesh.ops.reverse_faces(bm, faces=bm.faces)
    add(C, 'cap', from_bm(bm, 'cap'), m)
for name, tall, dish, scoop in (('thin', 0.075, 0.006, 0), ('flat', 0.075, 0.003, 0.003), ('thick', 0.08, 0.009, 0), ('tall', 0.12, 0.008, 0.008)):
    more = {'thick': dict(corner=0.014, taper=(0.05, 0.04)), 'flat': dict(corner=0.034, taper=(0.05, 0.05)), 'tall': dict(corner=0.03, taper=(0.066, 0.052)), 'thin': {}}[name]; cap(name, tall, dish, scoop=scoop, **more); cap(f'{name} bar', tall, 0.007, bow=True, **more)
C = thing('cap bump'); box(C, 0.045, 0.006, 0.008, 0, 0, 0, CP, 0.002)
# A case for four keys by four, which the game pulls out to its size: nothing may stand in the middle.
def frame_of(C, w, h, r, y0, y1, mt, edge, seg=2, inner=0.84): plate(C, rr(w, h, r, 0, 0, 4), [rr(inner, inner, 0.02, 0, 0, 2)], y1 - y0, mt, y=(y0 + y1) / 2, edge=edge, axis='y', seg=seg)
B0 = 0.94
for kind in ('plastic', 'acrylic', 'wood', 'aluminium'):
    C = thing(f'keys {kind}'); mt = skin(0.5, 0.0)
    if kind == 'plastic': frame_of(C, B0, B0, 0.05, 0.05, 0.16, mt, 0.018); plate(C, rr(B0 - 0.05, B0 - 0.05, 0.04), [], 0.03, mt, y=0.04, edge=0.012, axis='y')
    if kind == 'acrylic': [frame_of(C, B0, B0, 0.03, 0.025 + k * 0.0335, 0.025 + k * 0.0335 + 0.032, mt, 0.003, 0) for k in range(4)]; plate(C, rr(B0 - 0.02, B0 - 0.02, 0.03), [], 0.02, mt, y=0.03, edge=0.003, axis='y'); [cyl(C, 0.013, 0.14, x, 0.092, z, SH(0xc9a54a), 'y', 8, 0.003) for x in (-0.445, 0.445) for z in (-0.445, 0.445)]
    if kind == 'wood': frame_of(C, B0, B0, 0.07, 0.03, 0.158, mt, 0.034, 3); plate(C, rr(B0 - 0.03, B0 - 0.03, 0.05), [], 0.03, mt, y=0.04, edge=0.01, axis='y')
    if kind == 'aluminium': frame_of(C, B0, B0, 0.035, 0.062, 0.16, mt, 0.022, 0); plate(C, rr(B0 - 0.012, B0 - 0.012, 0.03), [], 0.012, SH(0xc99a2e), y=0.055, edge=0.002, axis='y'); plate(C, rr(B0, B0, 0.035), [], 0.028, mt, y=0.036, edge=0.01, axis='y')
    plate(C, rr(0.86, 0.86, 0.02, 0, 0, 1), [], 0.02, R(0x0d1012), y=0.155 - (0.0), edge=0, axis='y'); [cyl(C, 0.035, 0.02, x, 0.018, z, R(0x15181b), 'y', 10, 0.004) for x in (-0.38, 0.38) for z in (-0.38, 0.38)]
# ---- Special things for the hand and the head ----
def soft_slab(C, w, h, d, r, mt, y=0, z=0): return plate(C, rr(w, d, r, 0, z, 6), [], h, mt, y=y + h / 2, edge=min(0.06, h * 0.35), axis='y', seg=3)
C = thing('mouse billiard'); c = P(0x23272b); soft_slab(C, 1.24, 0.24, 1.32, 0.3, c, 0.01)  # one big ball between four buttons
for sx in (-1, 1): [plate(C, [(sx * a, b) for a, b in ((0.1, s * 0.6), (0.44, s * 0.58), (0.56, s * 0.42), (0.56, s * 0.1), (0.42, s * 0.1), (0.36, s * 0.3), (0.1, s * 0.42))][::sx * s], [], 0.05, P(0x3a4046), y=0.262, edge=0.014, axis='y', seg=2) for s in (-1, 1)]
turned(C, [(0.4, 0), (0.4, 0.03), (0.36, 0.055), (0.32, 0.03), (0.32, -0.01)], 0, 0.255, 0, SH(0x8b979f), 'y', 44); times(box(C, 0.05, 0.012, 0.012, 0.36, 0.305, 0, R(0x3a4046), 0.002, rot=(0, 0, 0)), 1, 0)
turned(C, [(0.275 * math.sin(PI * i / 18) + (0.0005 if i in (0, 18) else 0), -0.275 * math.cos(PI * i / 18)) for i in range(19)], 0, 0.27, 0, col(0xb3261e, 0.08, 0.1), sides=32); plate(C, circ(0.09, n=24), [], 0.01, col(0xf4f1e8, 0.12), y=0.541, edge=0.004, axis='y'); words(C, '8', 0.12, 0, 0.547, 0, R(0x15181b), '+y', 0.001)
wire(C, [(0, 0.1, -0.66), (0, 0.06, -0.8), (0.2, 0.03, -0.95), (0.6, 0.025, -1.0)], 0.02, P(0x15181b), sides=8, steps=6)
C = thing('mouse rollingpin'); soft_slab(C, 1.6, 0.13, 0.62, 0.1, P(0x3a4249), 0.0); planks(C, 1.56, 0.06, 0.16, 0, 0.13, 0.25, grain('pin wood', 0xb98652, 0.55), 'x', 0.02)  # a bar to roll, and a rest for the wrists
turned(C, [(0.075, -0.62), (0.085, -0.6), (0.085, 0.6), (0.075, 0.62)], 0, 0.15, -0.14, R(0x23272b), 'x', 24); times(ringy(C, 0.086, 0.004, -0.56, 0.15, -0.14, R(0x4a555c), 'x', 24, 4), 29, 0.04); [turned(C, [(0.05, 0), (0.06, 0.04), (0.05, 0.12), (0.02, 0.15)], s * 0.62, 0.15, -0.14, grain('pin wood', 0xb98652, 0.55), 'x' if s > 0 else '-x', 16) for s in (-1, 1)]
[box(C, 0.17, 0.03, 0.11, -0.42 + i * 0.21, 0.145, 0.06, P(0x59636b if i != 2 else 0xe2683c), 0.012, 2) for i in range(5)]; wire(C, [(0.5, 0.07, -0.3), (0.5, 0.05, -0.45), (0.7, 0.03, -0.6)], 0.02, P(0x15181b), sides=8, steps=5)
C = things['mouse mayfly']; wing = clear(0xdff0f6, 0.35)
for s in (-1, 1):
    plate(C, [(s * a, b) for a, b in ((0.0, 0.1), (0.1, -0.02), (0.17, 0.12), (0.18, 0.3), (0.1, 0.42), (0.02, 0.34))][::s], [], 0.004, wing, y=0.262, edge=0.001, axis='y'); [wire(C, [(s * 0.02, 0.266, 0.12), (s * (0.07 + k * 0.03), 0.266, 0.2 + k * 0.04), (s * (0.1 + k * 0.03), 0.264, 0.3 + k * 0.03)], 0.0035, R(0x7a9a6a), sides=4, steps=2) for k in range(3)]
C = thing('headset cheekbone'); k = R(0x23272b); o_ = P(0xe2683c)  # no cups: two small pads that sit in front of the ears
wire(C, [(-0.5, MID + 0.2, 0.2), (-0.56, MID + 0.5, 0.1), (-0.6, UP + 0.25, 0.0), (-0.42, UP + 0.56, 0), (0, UP + 0.66, 0), (0.42, UP + 0.56, 0), (0.6, UP + 0.25, 0.0), (0.56, MID + 0.5, 0.1), (0.5, MID + 0.2, 0.2)], 0.032, k, sides=9, steps=6)
for s in (-1, 1): box(C, 0.1, 0.3, 0.2, s * 0.48, MID + 0.08, 0.24, k, 0.045, 3); box(C, 0.02, 0.2, 0.12, s * 0.425, MID + 0.08, 0.24, SH(0x8b979f), 0.008, 2); wire(C, [(s * 0.56, MID + 0.44, 0.1), (s * 0.6, MID + 0.5, -0.06), (s * 0.58, MID + 0.36, -0.2), (s * 0.52, MID + 0.18, -0.22)], 0.04, k, sides=8, steps=4); quad(C, 0.1, 0.04, s * 0.531, MID + 0.08, 0.24, R(0xe2683c), '+x' if s > 0 else '-x')
wire(C, [(0.48, MID - 0.05, 0.3), (0.44, MID - 0.2, 0.5), (0.26, MID - 0.27, 0.68)], 0.018, k, sides=7, steps=5); turned(C, [(0.02, -0.07), (0.045, -0.05), (0.045, 0.05), (0.02, 0.07)], 0.23, MID - 0.27, 0.7, R(0x0d1012), 'x', 14)
C = thing('keyboard knob'); turned(C, [(0.085, 0), (0.085, 0.02), (0.072, 0.024), (0.072, 0.1), (0.064, 0.112), (0.01, 0.112)], 0, 0, 0, CD, 'y', 28); times(box(C, 0.006, 0.07, 0.01, 0.073, 0.06, 0, CD, 0.002), 1, 0); [box(C, 0.008, 0.07, 0.012, math.cos(a) * 0.073, 0.062, math.sin(a) * 0.073, CD, 0.002, rot=(0, -a, 0)) for a in [TAU * i / 20 for i in range(20)]]; box(C, 0.008, 0.004, 0.04, 0, 0.113, -0.035, PAPER, 0.001)
C = thing('cap acorn'); plate(C, rr(0.186, 0.186, 0.02), [], 0.03, clear(0xf3dcae, 0.5), y=0.015, edge=0.006, axis='y'); turned(C, [(0.012, 0.0), (0.05, 0.012), (0.062, 0.04), (0.056, 0.066)], 0, 0.028, 0, P(0xb9803f), 'y', 20); turned(C, [(0.056, 0.0), (0.072, 0.004), (0.07, 0.026), (0.045, 0.044), (0.012, 0.05)], 0, 0.09, 0, R(0x6b4a33), 'y', 20); [ringy(C, r, 0.004, 0, y, 0, R(0x5a3a26), 'y', 20, 4) for r, y in ((0.071, 0.1), (0.066, 0.115), (0.05, 0.13))]; cyl(C, 0.008, 0.03, 0, 0.152, 0, R(0x5a3a26), 'y', 8)
C = thing('lido fan'); cream = P(0xf2ead6); red = P(0xb8433a)  # a case fan with a life of its own
turned(C, [(0.42, 0), (0.42, 0.03), (0.36, 0.07), (0.1, 0.1), (0.05, 0.16)], 0, 0, 0, cream, 'y', 36); cyl(C, 0.045, 0.3, 0, 0.24, 0, SH(0xc9d1d6), 'y', 14); [ringy(C, 0.6, 0.035, 0, 0.86, z, cream if z else red, 'z', 48, 8) for z in (-0.06, 0.06, 0.18)]
for a in [TAU * i / 12 for i in range(12)]: box(C, 0.03, 0.03, 0.24, math.cos(a) * 0.6, 0.86 + math.sin(a) * 0.6, 0.06, red if int(a * 2) % 2 else cream, 0.006)
for r in (0.18, 0.32, 0.46): ringy(C, r, 0.008, 0, 0.86, 0.2, SH(0xc9d1d6), 'z', 40, 5)
for a in [PI * i / 4 for i in range(4)]: wire(C, [(math.cos(a) * t, 0.86 + math.sin(a) * t, 0.2) for t in (-0.6, -0.2, 0.2, 0.6)], 0.008, SH(0xc9d1d6), sides=5, steps=1)
cyl(C, 0.03, 0.06, 0.24, 0.1, 0.2, red, 'y', 12)
C = thing('mouse curtainring'); brass = SH(0xc99a2e)  # worn on a finger: here it hangs on its little post
turned(C, [(0.2, 0), (0.2, 0.02), (0.17, 0.04), (0.03, 0.05), (0.025, 0.3)], 0, 0, 0, P(0x23272b), 'y', 24); ringy(C, 0.115, 0.032, 0, 0.36, 0, brass, 'z', 32, 8, 1.5); box(C, 0.1, 0.05, 0.16, 0, 0.49, 0, P(0x15181b), 0.02, 3); box(C, 0.06, 0.012, 0.08, 0, 0.519, 0, SH(0x8b979f), 0.005); [box(C, 0.03, 0.012, 0.06, s * 0.03, 0.5, 0.075, brass, 0.004) for s in (-1, 1)]
C = thing('mouse butterdish'); soft_slab(C, 1.16, 0.09, 0.9, 0.09, P(0xf2ead6)); plate(C, rr(1.02, 0.76, 0.05), [], 0.012, P(0xf3d98a), y=0.094, edge=0.004, axis='y'); [box(C, 0.004, 0.003, 0.1, 0, 0.101, 0.31, R(0xc9a54a), 0)]; soft_slab(C, 1.24, 0.03, 0.98, 0.12, P(0xe4d8bc)); wire(C, [(0, 0.05, -0.45), (0, 0.04, -0.6), (0.3, 0.025, -0.72), (0.6, 0.025, -0.74)], 0.018, P(0xe4d8bc), sides=7, steps=6)
cap('china', 0.09, 0.012, scoop=0.004, corner=0.05, taper=(0.06, 0.055)); cap('china bar', 0.09, 0.008, bow=True, corner=0.05, taper=(0.06, 0.055))
C = thing('keys concrete'); mt = skin(0.95, 0.0); frame_of(C, B0, B0, 0.03, 0.02, 0.17, mt, 0.012, 1); plate(C, rr(B0, B0, 0.03), [], 0.03, mt, y=0.02, edge=0.006, axis='y'); plate(C, rr(0.86, 0.86, 0.02, 0, 0, 1), [], 0.02, R(0x0d1012), y=0.155, edge=0, axis='y'); [cyl(C, 0.035, 0.02, x, 0.0, z, R(0x15181b), 'y', 10, 0.004) for x in (-0.38, 0.38) for z in (-0.38, 0.38)]
C = thing('keys cloth'); mt = skin(1.0, 0.0); plate(C, rr(B0, B0, 0.05, 0, 0, 4), [], 0.05, mt, y=0.13, edge=0.02, axis='y', seg=2); plate(C, rr(0.86, 0.86, 0.02, 0, 0, 1), [], 0.012, R(0x0d1012), y=0.158, edge=0, axis='y')
C = thing('keys cradle'); k = P(0x23272b); W, H = 3.92, 1.62; oz = 0.02  # a rim round two bowls, with the thumbs in the middle
hol = [rr(1.27, 1.1, 0.12, s * 1.2, -0.17, 4) for s in (-1, 1)] + [rr(1.24, 0.38, 0.08, 0.0, 0.525, 3)]
plate(C, rr(W, H, 0.3, 0, oz, 7), hol, 0.13, k, y=0.115, edge=0.045, axis='y', seg=3); plate(C, rr(W - 0.06, H - 0.06, 0.28, 0, oz, 6), [], 0.05, R(0x15181b), y=0.03, edge=0.01, axis='y'); [soft_slab(C, 0.95, 0.04, 0.26, 0.1, R(0x3a4046), 0.165, 0.66) .__setattr__('matrix_world', Matrix.Translation((s * 1.28, 0.185, 0.0))) for s in (-1, 1)]
C = thing('coiled cable'); n = 11; wire(C, [(0, 0, 0), (0, 0.0, -0.1), (0.08, 0.03, -0.2)] + [(0.14 + 0.055 * a / TAU, 0.07 + 0.065 * math.sin(a), -0.24 + 0.065 * math.cos(a)) for a in [TAU * i / 8 for i in range(8 * n + 1)]] + [(0.86, 0.03, -0.24), (1.1, 0.02, -0.26)], 0.016, CR, sides=6, steps=2); turned(C, [(0.045, -0.06), (0.05, -0.04), (0.05, 0.05), (0.035, 0.07)], 1.14, 0.045, -0.26, SH(0xc9a54a), 'x', 14); cyl(C, 0.03, 0.1, 1.24, 0.045, -0.26, CD, 'x', 12)
C = thing('spice rack'); k = D(0x23272b); [box(C, 0.05, 1.26, 0.05, sx * 0.46, 0.65, sz * 0.24, k, 0.008) for sx in (-1, 1) for sz in (-1, 1)]; [box(C, 0.97, 0.04, 0.53, 0, y, 0, k, 0.008) for y in (0.03, 1.27)]; lids = (0xb3261e, 0xf0b429, 0x4c7d43, 0x8a5a2e, 0xe9e2d0)
for j, y in enumerate((0.2, 0.52, 0.84)):
    box(C, 0.86, 0.22, 0.48, 0, y, 0, D(0x59636b), 0.01); quad(C, 0.8, 0.05, 0, y + 0.04, 0.2405, BLACK); [box(C, 0.1, 0.07, 0.03, -0.32 + i * 0.16, y - 0.05, 0.25, P(lids[(i + j) % 5]), 0.012, 2) for i in range(5)]
box(C, 0.86, 0.12, 0.44, 0, 1.12, 0, D(0x8b979f), 0.01); [quad(C, 0.05, 0.04, -0.36 + i * 0.09, 1.12, 0.2205, BLACK) for i in range(9)]
# ---- For somebody in particular ----
C = thing('mouse southpaw'); c = P(0x3a4249)  # stands up like a hand about to be shaken: the left one. The fingers lie on its left side, and the thumb on the right
def section(z):  # the outline from the right foot over the ridge to the left foot
    u = z / 0.72; k = max(0.0, 1 - abs(u) ** 2.6) ** 0.5; low = 0.55 + 0.45 * k; pts = [(0.44, 0.02), (0.43, 0.14), (0.31, 0.3), (0.2, 0.5), (0.13, 0.68), (0.02, 0.78), (-0.1, 0.74), (-0.2, 0.58), (-0.3, 0.38), (-0.4, 0.16), (-0.43, 0.02)]; tall = (0.42 + 0.58 * k) * (1 - 0.16 * max(0, u))
    return [(x * low, 0.02 + (y - 0.02) * tall, z) for x, y in pts]
grid(C, [section(-0.72 + 1.44 * i / 18) for i in range(19)], c, wrap=True, caps=True); box(C, 0.96, 0.035, 1.38, 0, 0.018, 0, R(0x15181b), 0.015, 2)
for k in range(2): f0, f1 = (0.62, 0.36) if k == 0 else (0.33, 0.09); grid(C, [[(x - 0.014, y + 0.008, z) for x, y, z in [tuple(a + (b - a) * s for a, b in zip(section(z_)[7 if h > 0.5 else 8], section(z_)[6 if h > 0.5 else 7])) for h, s in ((0, f1 * 0.0 + (0.1 if k else 0.62)), (0, 0.55 if k else 1.0), (1, 0.0 if not k else 0.0))][:2]] for z_ in [0.12 + 0.46 * q / 8 for q in range(9)]], P(0x59636b))
o = turned(C, [(0.07, -0.03), (0.085, -0.02), (0.085, 0.02), (0.07, 0.03)], -0.235, 0.545, 0.42, R(0x15181b), 'y', 18); [box(C, 0.02, 0.05, 0.16, 0.235, 0.44, -0.02 + s * 0.12, P(0x59636b), 0.01, 2, (0, 0, 0.5)) for s in (-1, 1)]; words(C, 'L', 0.16, 0.36, 0.2, -0.1, PAPER, '+x')
cap('large', 0.075, 0.003, corner=0.02, taper=(0.036, 0.03)); cap('large bar', 0.075, 0.003, corner=0.02, taper=(0.036, 0.03))
C = thing('keys sealed'); mt = skin(0.45, 0.0); frame_of(C, B0, B0, 0.1, 0.02, 0.168, mt, 0.05, 4); plate(C, rr(B0, B0, 0.1, 0, 0, 5), [], 0.03, mt, y=0.03, edge=0.012, axis='y'); plate(C, rr(0.86, 0.86, 0.02, 0, 0, 1), [], 0.02, P(0xdfe4e6), y=0.158, edge=0, axis='y')
C = thing('keys pancake'); mt = skin(0.35, 0.7); frame_of(C, B0, B0, 0.05, 0.1, 0.16, mt, 0.012, 2); plate(C, rr(B0, B0, 0.05, 0, 0, 4), [], 0.02, mt, y=0.1, edge=0.006, axis='y'); plate(C, rr(0.86, 0.86, 0.02, 0, 0, 1), [], 0.02, R(0x23272b), y=0.153, edge=0, axis='y'); [cyl(C, 0.05, 0.08, x, 0.05, z, R(0x15181b), 'y', 12, 0.01) for x in (-0.38, 0.38) for z in (-0.38, 0.38)]
C = thing('keys lodestone'); mt = skin(0.6, 0.3); frame_of(C, B0, B0, 0.02, 0.03, 0.165, mt, 0.008, 1); plate(C, rr(B0, B0, 0.02), [], 0.03, mt, y=0.03, edge=0.006, axis='y'); plate(C, rr(0.86, 0.86, 0.02, 0, 0, 1), [], 0.02, R(0x0d1012), y=0.155, edge=0, axis='y'); [cyl(C, 0.035, 0.02, x, 0.01, z, R(0x15181b), 'y', 10, 0.004) for x in (-0.38, 0.38) for z in (-0.38, 0.38)]; [box(C, 0.07, 0.05, 0.004, s * 0.41, 0.1, B0 / 2 + 0.001, P(0xb3261e if s < 0 else 0xdfe5e8), 0) for s in (-1, 1)]
