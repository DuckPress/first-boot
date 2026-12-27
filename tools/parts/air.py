# Fans, radiators and power supplies. A fan is drawn at a radius of 0.62 and 0.26 deep, and the game makes it smaller.
RAD, DEEP = 0.62, 0.26; EDGE = RAD * 1.075; HUB = RAD * 0.44
C = thing('fan frame'); at_ = EDGE * 0.875; holes = [circ(EDGE * 0.055, sx * at_, sy * at_, 7) for sx in (-1, 1) for sy in (-1, 1)]
for s in (-1, 1): plate(C, rr(2 * EDGE, 2 * EDGE, 0.07), [circ(RAD, n=36)] + holes, 0.04, CP, z=s * 0.11, edge=0.007)
o = turned(C, [(RAD * 1.0, -0.1), (RAD * 1.045, -0.09), (RAD * 1.045, 0.09), (RAD, 0.1)], 0, 0, 0, CP, sides=36, open_top=True); q = turned(C, [(RAD * 0.999, 0.1), (RAD * 0.999, -0.1)], 0, 0, 0, CP, sides=36, open_top=True)
for sx in (-1, 1):
    for sy in (-1, 1): cyl(C, EDGE * 0.085, 0.19, sx * at_, sy * at_, 0, CP, sides=12, edge=0); [plate(C, rr(0.15, 0.15, 0.05), [circ(EDGE * 0.06, n=6)], 0.012, CR, x=sx * (EDGE - 0.082), y=sy * (EDGE - 0.082), z=s * 0.1275, edge=0) for s in (-1, 1)]
def struts(C, mt):
    for i in range(4):
        a = 0.5 + i * HALF; pts = [(math.cos(a + 0.5 * f) * (HUB * 0.9 + (RAD * 1.01 - HUB * 0.9) * f), math.sin(a + 0.5 * f) * (HUB * 0.9 + (RAD * 1.01 - HUB * 0.9) * f), -0.106) for f in (0, 0.33, 0.66, 1)]; o = wire(C, pts, 0.026, mt, sides=6, steps=3); o.data.transform(Matrix.Translation((0, 0, -0.053)) @ Matrix.Scale(0.5, 4, (0, 0, 1)))
    turned(C, [(HUB * 0.97, 0.018), (HUB, 0.01), (HUB, -0.012), (HUB * 0.95, -0.02)], 0, 0, -0.108, mt, sides=28); turned(C, [(HUB * 0.7, 0), (HUB * 0.7, -0.0015)], 0, 0, -0.128, R(0xd9dfe3), sides=24); quad(C, 0.16, 0.03, 0, 0.05, -0.1302, R(0x3a4046), '-z'); [quad(C, 0.24 - 0.06 * k, 0.012, 0, -0.01 - k * 0.03, -0.1302, R(0x7a858c), '-z') for k in range(3)]
struts(C, CP)
C = thing('fan hoop')  # a round one, on a cooler
for s in (-1, 1): ringy(C, RAD * 0.985, RAD * 0.05, 0, 0, s * DEEP * 0.36, CP, sides=40, minor=6)
times(box(C, 0.05, 0.03, DEEP * 0.7, RAD * 1.0, 0, 0, CP, 0.008), 8, turn=TAU / 8); struts(C, CP)

def blade(C, n, mt, root=1.0, tip=0.72, sweep=0.5, power=1.5, edge=None, twist=1.0, thick=0.016, cols=4, rows=6, far=0.955, bend=0.35):
    """One blade, repeated n times round the hub. `edge` pushes the trailing side in or out along its length."""
    up, low = [], []
    for j in range(rows + 1):
        out = j / rows; r = HUB * 0.95 + (RAD * far - HUB * 0.95) * out; row_u, row_l = [], []
        for k in range(cols + 1):
            side = -1 + 2 * k / cols; w = 0.92 * (root + (tip - root) * out)
            if edge: side_w = side * w + (edge(out) if side > 0 else edge(out, True) if edge.__code__.co_argcount > 1 else 0) * abs(side)
            else: side_w = side * w
            a = sweep * out ** power + side_w * PI / n; z = DEEP * twist * (0.33 - 0.11 * out) * (side + bend * (1 - side * side)); t = thick / 2 * (1.0 if abs(side) < 0.9 else 0.35) * (1.1 - 0.4 * out)
            p = (math.cos(a) * r, math.sin(a) * r); row_u.append((*p, z + t)); row_l.append((*p, z - t))
        up.append(row_u); low.append(row_l)
    rings = [u + l[::-1] for u, l in zip(up, low)]; o = grid(C, rings, mt, wrap=True, caps=True); times(o, n, turn=TAU / n); return o
def hub(C, mt, sticker=0xd9dfe3, mark=None, deep=0.143):
    turned(C, [(HUB, 0.02 - deep / 2), (HUB, 0.02 + deep / 2 - 0.03), (HUB * 0.97, 0.02 + deep / 2 - 0.012), (HUB * 0.9, 0.02 + deep / 2), (HUB * 0.72, 0.02 + deep / 2), (HUB * 0.7, 0.02 + deep / 2 - 0.006), (0.01, 0.02 + deep / 2 - 0.006)], 0, 0, 0, mt, sides=32)
    top = 0.02 + deep / 2 - 0.004; turned(C, [(HUB * 0.66, 0), (HUB * 0.655, 0.006), (0.01, 0.006)], 0, 0, top, R(sticker), sides=28)
    if mark: mark(C, top + 0.012)
band = lambda C, mt, r=0.955, w=0.075: ringy(C, RAD * r, 0.012, 0, 0, 0, mt, sides=48, minor=5, squash=w / 0.024)
def dot_mark(c): return lambda C, z: (plate(C, circ(0.05, n=20), [], 0.006, R(c), z=z, edge=0.001), plate(C, circ(0.12, n=28), [circ(0.108, n=28)], 0.006, R(c), z=z, edge=0.001))
# The rotors that every maker uses
for n in (7, 9): C = thing(f'blades {n}'); blade(C, n, CP); C = thing(f'hub {n}') if n == 7 else None; hub(C, CP) if C else None
C = thing('rotor card'); blade(C, 11, CP, root=0.95, tip=0.8, sweep=0.75, twist=0.9, far=0.93); band(C, CP, 0.94, 0.07); hub(C, CP, 0x1b1f23, dot_mark(0x8b979f))
C = thing('wheel')  # a blower: many short upright blades round a large hub
o = box(C, 0.22, 0.012, DEEP * 0.6, 0, 0, 0, CP, 0.003); put(o, RAD * 0.78, 0, 0, (0, 0, 0.5)); times(o, 36, turn=TAU / 36); ringy(C, RAD * 0.93, 0.014, 0, 0, 0.06, CP, sides=48, minor=5); turned(C, [(RAD * 0.93, -0.075), (RAD * 0.93, -0.066), (0.01, -0.066)], 0, 0, 0, CP, sides=48); turned(C, [(RAD * 0.56, -0.07), (RAD * 0.56, 0.06), (RAD * 0.52, 0.08), (RAD * 0.2, 0.08), (RAD * 0.18, 0.065), (0.01, 0.065)], 0, 0, 0, SH(0xaeb8bf), sides=36); plate(C, circ(0.09, n=20), [], 0.004, R(0x1d2125), z=0.068, edge=0.001)
# Every fan in the shop has blades of its own
F = {
 'whiff': dict(n=7, kw={}, mark=None),
 'breeze': dict(n=9, kw=dict(root=0.95, tip=0.86, sweep=0.62, far=0.95), mark=dot_mark(0x8fd0d8)),
 'gale': dict(n=9, kw=dict(root=1.02, tip=0.42, sweep=0.95, power=1.25, twist=1.12), mark=dot_mark(0xb3261e)),  # scythes
 'moth': dict(n=7, kw=dict(root=0.8, tip=1.0, sweep=0.35, edge=lambda f: -0.09 * abs(math.sin(f * PI * 2.0)), rows=8, far=0.93), ring=True, mark=None),  # scalloped like wings
 'aurora': dict(n=7, kw=dict(root=0.98, tip=0.8, sweep=0.45, far=0.87), mark=dot_mark(0x59cfff)),
 'prism': dict(n=9, kw=dict(root=0.9, tip=0.7, sweep=0.3, power=1.0, bend=0.0, cols=2, rows=2, far=0.87), ring=True, mark=lambda C, z: plate(C, [(0, 0.1), (-0.087, -0.05), (0.087, -0.05)], [], 0.004, R(0x59cfff), z=z, edge=0.001)),  # straight facets
 'blush': dict(n=9, kw=dict(root=0.55, tip=0.55, sweep=0.25, edge=lambda f, back=False: (-1 if back else 1) * 0.42 * math.sin(min(1, f * 1.02) * PI) ** 0.8 - (-1 if back else 1) * 0.25 * max(0, f - 0.8) / 0.2, rows=8), mark=dot_mark(0xf08fb4)),  # petals
 'tundra': dict(n=9, kw=dict(root=0.98, tip=0.9, sweep=0.55, twist=1.05, far=0.93), ring=True, mark=lambda C, z: [box(C, 0.2, 0.016, 0.004, 0, 0, z, R(0x7fb2c9), 0.001, rot=(0, 0, k * PI / 3)) for k in range(3)]),
 'lichen': dict(n=9, kw=dict(root=0.35, tip=0.06, sweep=0.5, edge=lambda f, back=False: (-1 if back else 1) * (0.62 * math.sin(f ** 0.8 * PI) + 0.05 * abs(math.sin(f * 15))), rows=12), mark=dot_mark(0x6f9a63)),  # leaves
 'owl': dict(n=9, kw=dict(root=1.0, tip=0.82, sweep=0.55, edge=lambda f: -0.1 * (round(f * 12) % 2), rows=12, far=0.93), ring=True, sticker=0xc9a77c, mark=lambda C, z: [(plate(C, circ(0.045, s * 0.055, 0.02, 18), [circ(0.028, s * 0.055, 0.02, 14)], 0.007, R(0x2a2320), z=z, edge=0.001), plate(C, circ(0.015, s * 0.055, 0.02, 10), [], 0.007, R(0x2a2320), z=z, edge=0.001)) for s in (-1, 1)] + [plate(C, [(0, -0.05), (0.018, -0.01), (-0.018, -0.01)], [], 0.004, R(0xd9902b), z=z, edge=0.001)]),  # combed edges, like the real wing
 'sparkler': dict(n=9, kw=dict(root=0.9, tip=0.6, sweep=0.8, far=0.87), ring=True, mark=lambda C, z: [box(C, 0.02 if k % 2 else 0.014, 0.21 if k % 2 == 0 else 0.13, 0.004, 0, 0, z, R(0x59636b), 0.001, rot=(0, 0, k * PI / 6)) for k in range(6)]),
}
F['barrel'] = dict(n=7, kw=dict(root=1.02, tip=0.95, sweep=0.5, twist=1.25, far=0.95), mark=lambda C, z: [plate(C, circ(r, n=24), [circ(r - 0.012, n=24)], 0.006, R(0xb98652), z=z, edge=0.001) for r in (0.14, 0.09)])
F['somersault'] = dict(n=9, kw=dict(root=0.7, tip=0.9, sweep=-0.55, twist=-1.0, bend=-0.35, far=0.95), mark=lambda C, z: [wire(C, [(math.cos(a) * 0.1, math.sin(a) * 0.1, z) for a in [s + 0.35 * i for i in range(7)]], 0.012, R(0xe2683c), 5, 2) for s in (0, PI)])
F['auroraw'] = F['aurora']
for id, d in F.items(): C = thing(f'blades {id}'); blade(C, d['n'], CP, **d['kw']); d.get('ring') and band(C, CP, d['kw'].get('far', 0.93) + 0.008); C = thing(f'hub {id}'); hub(C, CP, d.get('sticker', 0xd9dfe3), d['mark'])

# The wire over a fan
C = thing('guard')
for k in (0.96, 0.835, 0.71, 0.585, 0.46): ringy(C, k, 0.0135, 0, 0, 0, CD, sides=48, minor=4)
for a in (PI / 4, -PI / 4): wire(C, [(math.cos(a) * t, math.sin(a) * t, -0.012) for t in (-0.98, -0.3, 0.3, 0.98)], 0.016, CD, sides=5, steps=1)
plate(C, circ(0.2, n=28), [], 0.02, CD, edge=0.006); [ringy(C, 0.04, 0.014, math.cos(a) * 1.02, math.sin(a) * 1.02, -0.006, CD, sides=12, minor=4) for a in (PI / 4, 3 * PI / 4, 5 * PI / 4, 7 * PI / 4)]

# Radiators: along x, with the fans under them
for rad, L in ((240, 3.08), (280, 3.5), (360, 4.41)):
    C = thing(f'radiator {rad}'); W = 1.55 if rad == 280 else 1.33; n = 2 if rad == 280 else rad // 120
    fin = skin(0.6, 0.4); core = box(C, L - 0.42, 0.2, W - 0.1, 0, 0, 0, fin, 0); uv = core.data.uv_layers.new(name='UVMap')
    for p in core.data.polygons:
        for li in p.loop_indices: v = core.data.vertices[core.data.loops[li].vertex_index].co; uv.data[li].uv = (v.x / 0.7, (v.z if abs(p.normal.y) > 0.5 else v.y) / 0.7)
    rows_ = 13 if W < 1.4 else 15; step = (W - 0.14) / (rows_ - 1); times(box(C, L - 0.4, 0.236, 0.014, 0, 0, -(W - 0.14) / 2, D(0x14171a), 0.004), rows_, 0, 0, step)  # flat pipes between the zig-zags
    for s in (-1, 1): box(C, 0.21, 0.3, W, s * (L / 2 - 0.105), 0, 0, CB, 0.05, 3); plate(C, rr(L - 0.2, 0.3, 0.012), [rr(0.5, 0.07, 0.034, x0, 0, 3) for x0 in [(i - (n - 1) / 2) * W * 1.005 for i in range(n)]], 0.045, CB, z=s * (W / 2 - 0.0225), edge=0.006)
    for i in range(n):
        for sx in (-1, 1):
            for sz in (-1, 1): cyl(C, 0.035, 0.012, (i - (n - 1) / 2) * W * 1.005 + sx * W * 0.435, 0.15, sz * W * 0.455, SH(0x8b979f), 'y', 8, edge=0.003)
    words(C, str(rad), 0.13, -(L / 2 - 0.105), 0.152, 0, coat(0.4, 0.2, 0.7), '+y', deep=0.002, font_turn=HALF)

# ---- Power supplies: the fan looks up, the cables leave to +x, the wall socket is at -x ----
def hexagon(C, mt): bm = bmesh.new(); bm.faces.new([bm.verts.new((0, a, b)) for a, b in reversed(circ(0.036, n=6))]); return add(C, 'hex', from_bm(bm, 'hex'), mt)
def mains(C, h=0.96, d=1.67):  # looks to -x from the face at x = 0
    ky, kz = h / 0.96, d / 1.67; hexa = R(0x07090a)
    for i in range(8):
        for k in range(12):
            y, z = 0.335 - i * 0.088, 0.68 - k * 0.0762 - (0.038 if i % 2 else 0); o = hexagon(C, hexa) if (i, k) == (0, 0) else None
            if o: times(put(o, -0.0015, y * ky, z * kz), 12, 0, 0, -0.0762 * kz); mains.first = o.data
            elif k == 0: p = bpy.data.objects.new('p', mains.first.copy()); C.objects.link(p); p.matrix_world = Matrix.Translation((-0.0015, y * ky, z * kz)); times(p, 12, 0, 0, -0.0762 * kz)
    y, z = 0.17 * ky, -0.5 * kz; pl = P(0x15181b)
    plate(C, [(y - 0.135, z - 0.19), (y + 0.09, z - 0.19), (y + 0.135, z - 0.145), (y + 0.135, z + 0.145), (y + 0.09, z + 0.19), (y - 0.135, z + 0.19)], [[(y - 0.1, z - 0.145), (y - 0.1, z + 0.145), (y + 0.065, z + 0.145), (y + 0.1, z + 0.11), (y + 0.1, z - 0.11), (y + 0.065, z - 0.145)]], 0.026, pl, x=-0.004, edge=0.006, axis='x'); quad(C, 0.2, 0.29, -0.0035, y, z, BLACK, '-x')
    for a, b in ((0, 0.04), (-0.08, -0.03), (0.08, -0.03)): box(C, 0.016, 0.06, 0.02, -0.009, y + b, z + a, SH(0xc9d1d6), 0.003)
    y = -0.2 * ky; plate(C, rr(0.21, 0.27, 0.02, y, z), [rr(0.15, 0.21, 0.008, y, z)], 0.026, pl, x=-0.004, edge=0.006, axis='x'); box(C, 0.03, 0.14, 0.2, -0.008, y, z, P(0xb3261e), 0.006, rot=(0, 0, 0.12)); quad(C, 0.045, 0.01, -0.0245, y + 0.035, z, R(0xf4f6f7), '-x'); put(plate(C, circ(0.022, n=16), [circ(0.015, n=16)], 0.002, R(0xf4f6f7), edge=0, axis='x'), -0.0225, y - 0.035, z)
C = thing('mains'); mains(C)
for kind in ('brick', 'hush', 'hearth', 'sorbet', 'brick small', 'hush small'):
    C = thing(f'psu {kind}'); small = 'small' in kind; w, h, d, r = (1.11, 0.71, 1.39, 0.46) if small else (1.78, 0.96, 1.67, 0.7); mt = CB; k = kind.split()[0]; ks = 0.75 if small else 1
    box(C, w, h - 0.18, d - 0.012, 0, -0.09, 0, mt, 0.018, 2); plate(C, rr(w, d, 0.03), [circ(r + 0.03, n=48)], 0.2, mt, y=h / 2 - 0.1, edge=0.014, axis='y', seg=1); cyl(C, r + 0.03, 0.006, 0, h / 2 - 0.187, 0, R(0x0b0d0e), 'y', 32, 0)
    turned(C, [(r + 0.032, 0), (r + 0.075, 0.0), (r + 0.06, 0.007), (r + 0.036, 0.007)], 0, h / 2 - 0.001, 0, mt, 'y', 48, open_top=True)
    for sx in (-1, 1):
        for sz in (-1, 1): cyl(C, 0.036 * ks, 0.012, sx * (w / 2 - 0.09), h / 2 + 0.002, sz * (d / 2 - 0.09), SH(0xc9d1d6), 'y', 10, 0.004); [cyl(C, 0.036 * ks, 0.012, sx * (w / 2 - 0.08), sy * (h / 2 - 0.09), sz * (d / 2), SH(0xc9d1d6), 'z' if sz > 0 else '-z', 10, 0.004) for sy in (-1, 1)]
    for sz in (-1, 1):
        z = sz * (d / 2 - 0.004)
        if k == 'brick':  # laid in courses, like a wall
            hh = (h - 0.06) / 5; ww = w / 5.5
            for i in range(5):
                off = (i % 2) * ww / 2
                for j in range(6): x0 = -w / 2 + 0.02 + j * ww - off + 0.0; a, b = max(x0, -w / 2 + 0.03), min(x0 + ww - 0.03, w / 2 - 0.03); b - a > 0.05 and box(C, b - a, hh - 0.03, 0.02, (a + b) / 2, -h / 2 + 0.03 + hh * (i + 0.5), z, mt, 0.004)
        if k == 'hush': [box(C, w * (0.9 - 0.0 * j), 0.026, 0.014, 0, y, z, mt, 0.006) for j, y in enumerate((-h / 2 + 0.07, h / 2 - 0.07))]
        if k == 'hearth':  # an arch of stones
            for j in range(9): a = PI * (j + 0.5) / 9; box(C, 0.1, 0.2, 0.02, math.cos(a) * 0.7, math.sin(a) * 0.42 - 0.12, z, coat(0.4, 0.2, 0.72 if j % 2 else 0.84), 0.008, rot=(0, 0, math.atan2(math.sin(a) * 0.7, math.cos(a) * 0.42)))
        if k == 'sorbet':  # it drips
            pts = [(-w / 2 + 0.03, h / 2 - 0.03)]; m = 12
            for j in range(m * 4 + 1): f = j / (m * 4); pts.append((-w / 2 + 0.03 + (w - 0.06) * f, h / 2 - 0.13 - (0.05 + 0.05 * math.sin(j // 4 * 2.4)) * (math.sin(f * m * PI) ** 2)))
            plate(C, (pts + [(w / 2 - 0.03, h / 2 - 0.03)])[::-1], [], 0.014, col(0xfbe6ee, 0.4, 0.2), z=z, edge=0.004)
def sockets(C, w, h, d, small):
    kx, ky, kz = (0.624, 0.74, 0.832) if small else (1, 1, 1); x = w / 2
    for y, z, wide in ((0.12, 0.33, 0.58), (0.12, -0.2, 0.22), (0.12, -0.52, 0.22), (-0.2, 0.51, 0.22), (-0.2, 0.17, 0.22), (-0.2, -0.17, 0.22), (-0.2, -0.51, 0.22)):
        y, z, ww, hh = y * ky, z * kz, wide * kz, 0.17 * ky; plate(C, rr(hh + 0.045, ww + 0.045, 0.01, y, z), [rr(hh, ww, 0.006, y, z)], 0.022, P(0x2c3136), x=x + 0.001, edge=0.004, axis='x'); quad(C, hh, ww, x + 0.004, y, z, R(0x15181b), '+x')
        n = int(ww / 0.058); [times(quad(C, 0.04, 0.036, x + 0.0055, y + s * hh * 0.23, z - (n - 1) * 0.029, BLACK, '+x'), n, 0, 0, 0.058) for s in (-1, 1)]; quad(C, 0.012, ww * 0.6, x + 0.0015, y - hh / 2 - 0.036, z, R(0x8b979f), '+x')
for small in (False, True): w, h, d = (1.11, 0.71, 1.39) if small else (1.78, 0.96, 1.67); C = thing('psu sockets' + (' small' if small else '')); sockets(C, w, h, d, small); C = thing('psu mains' + (' small' if small else '')); mains(C, h, d); [setattr(o, 'matrix_world', Matrix.Translation((-w / 2, 0, 0)) @ o.matrix_world) for o in C.objects]
for name, cols in (('psu bundle', (0xd8b12c, 0xb3261e, 0x1b1f23, 0xd9702b, 0x1b1f23, 0xd8b12c)), ('psu bundle black', (0x15181b,) * 6)):  # cables that cannot be unplugged
    C = thing(name); ringy(C, 0.15, 0.03, 0.895, 0.01, 0.235, P(0x0f1214), 'x', 20, 6)
    for i, c in enumerate(cols): y, z = -0.05 + (i % 3) * 0.06, 0.2 + i // 3 * 0.07; wire(C, [(0.86, y, z), (0.98, y, z), (1.1, y * 0.8 - 0.01, z - 0.004), (1.21, y * 0.8 - 0.03, z - 0.01)], 0.03, P(c), sides=8, steps=2)
    ringy(C, 0.105, 0.012, 1.06, 0.0, 0.233, P(0xe9ecee if 'black' not in name else 0x2c3136), 'x', 14, 4, 2)
C = thing('psu fins')  # in place of a fan: a comb of upright fins that shows in the opening
cyl(C, 0.72, 0.03, 0, 0.27, 0, D(0x3a4046), 'y', 40, 0.004)
for i in range(17): x = -0.64 + i * 0.08; w = 2 * math.sqrt(max(0.01, 0.71 ** 2 - x * x)); box(C, 0.018, 0.2, w, x, 0.375, 0, SH(0xb6bfc5), 0.003)
C = thing('psu pencil500'); mt = D(0x59636b); box(C, 1.67, 0.45, 0.9, 0, 0, 0, mt, 0.014, 2)  # as long as a ruler and as thin as a sandwich
for z in (-0.452, 0.452): [box(C, 0.02, 0.3, 0.008, -0.6 + i * 0.09, 0, z, D(0x3a4046), 0.002) for i in range(14)]
plate(C, rr(0.4, 0.42, 0.03, 0, 0.17), [circ(0.19, 0, 0.17, 28)], 0.02, STEEL, x=0.842, edge=0.004, axis='x'); quad(C, 0.36, 0.36, 0.8355, 0, 0.17, BLACK, '+x'); m = len(C.objects); mains(C, 0.42, 0.86)
for o in list(C.objects)[m:]: o.matrix_world = Matrix.Translation((-0.835, 0, 0)) @ o.matrix_world
wire(C, [(0.83, 0, -0.25), (0.95, 0, -0.25), (1.02, 0.05, -0.2)], 0.06, P(0x15181b), sides=8, steps=3)
def own_psu(name, w, h, d, r, mt, x=0, z=0):  # a supply of its own shape, on the plate that every small case expects
    C = thing('psu ' + name); H0, D0 = 0.71, 1.39; box(C, 0.04, H0, D0, -0.535, 0, 0, STEEL, 0.008); box(C, w, h - 0.12, d, -0.53 + w / 2, h / 2 - H0 / 2 - 0.06 + (H0 - h) / 1 * 0.5, 0, mt, 0.02, 2); return C
C = own_psu('brickt300', 1.08, 0.71, 0.86, 0.46, D(0x9aa4ab)); plate(C, rr(1.08, 0.86, 0.03), [circ(0.4, n=40)], 0.12, D(0x9aa4ab), x=0.01, y=0.295, edge=0.012, axis='y', seg=1); [box(C, 0.16, 0.12, 0.01, -0.42 + i * 0.19 - (j % 2) * 0.09, -0.24 + j * 0.15, s * 0.433, coat(0.5, 0.3, 0.8), 0.004) for i in range(6) for j in range(3) for s in (-1, 1) if -0.5 < -0.42 + i * 0.19 - (j % 2) * 0.09 < 0.5]
C = own_psu('bricks1200', 1.11, 0.71, 1.38, 0.46, D(0x1b1f23)); plate(C, rr(1.11, 1.38, 0.03), [circ(0.49, n=44)], 0.12, D(0x1b1f23), y=0.295, edge=0.012, axis='y', seg=1); gold = SH(0xc99a2e); ringy(C, 0.505, 0.018, 0, 0.355, 0, gold, 'y', 48, 6); [box(C, 1.02, 0.02, 0.012, 0, y, s * 0.694, gold, 0.003) for y in (-0.3, 0.3) for s in (-1, 1)]; [cyl(C, 0.024, 0.014, -0.5 + i * 0.2, y, s * 0.698, gold, 'z' if s > 0 else '-z', 8, 0.003) for i in range(6) for y in (-0.22, 0.22) for s in (-1, 1)]
C = thing('psu sliver500'); box(C, 0.04, 0.71, 1.39, -0.535, 0, 0, STEEL, 0.008); m = SH(0xa8653c); box(C, 1.06, 0.6, 0.6, -0.0, -0.05, 0, m, 0.05, 3); plate(C, rr(1.06, 0.6, 0.06), [circ(0.23, 0.2, 0, 32)], 0.1, m, y=0.3, edge=0.012, axis='y', seg=1); cyl(C, 0.23, 0.01, 0.2, 0.25, 0, BLACK, 'y', 28, 0); times(box(C, 0.02, 0.012, 0.44, -0.44, 0.352, 0, D(0x5a3420), 0.003), 8, 0.05)
for name in ('brickt300', 'bricks1200', 'sliver500'):
    C = things['psu ' + name]; m = len(C.objects); mains(C, 0.71, 1.39)
    for o in list(C.objects)[m:]: o.matrix_world = Matrix.Translation((-0.556, 0, 0)) @ o.matrix_world
INK_ = R(0x0b0d0e); C = thing('psu twins900'); m = D(0x3a4249); w, h, d = 1.78, 0.96, 1.67  # a frame with two drawers, open to you: the halves slide out while it runs
[box(C, w, 0.03, d, 0, s * (h / 2 - 0.015), 0, m, 0.008) for s in (-1, 1)]; [box(C, 0.06, h, d, s * (w / 2 - 0.03), 0, 0, m, 0.008) for s in (-1, 1)]; box(C, w, h, 0.03, 0, 0, -d / 2 + 0.015, m, 0.008); box(C, w - 0.1, 0.02, d - 0.06, 0, 0, 0, STEEL, 0.004); box(C, w - 0.12, h - 0.06, 0.02, 0, 0, -0.7, INK_, 0.002)
quad(C, h - 0.1, 0.4, -w / 2 - 0.0005, 0, 0.5, R(0x15181b), '-x')
