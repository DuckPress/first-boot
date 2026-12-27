# The tools the player holds, in the directions of src/held.js: the working end points to -z, and y is up. Sizes in millimetres through mm().
YEL = col(0xffc83d, 0.42, 0.0); INK = R(0x23282c); ORA = col(0xe2683c, 0.45, 0.0); WHT = col(0xf4f1ea, 0.45, 0.0); BLU = col(0x3f9bd8, 0.3, 0.25)
def rod(c, prof, mt, sides=24, x=0, y=0): return turned(c, [(mm(r), mm(-z)) for r, z in prof], mm(x), mm(y), 0, mt, '-z', sides)  # a profile as (radius, z), from the back to the front
def up(c, prof, mt, sides=36, **kw): return turned(c, [(mm(r), mm(y)) for r, y in prof], 0, 0, 0, mt, 'y', sides, **kw)
def line(c, pts, r, mt, sides=8, **kw): return wire(c, [tuple(mm(v) for v in p) for p in pts], mm(r), mt, sides=sides, **kw)
def block(c, w, h, d, x, y, z, mt, edge=1.0, seg=2, rot=None): return box(c, mm(w), mm(h), mm(d), mm(x), mm(y), mm(z), mt, mm(edge), seg, rot)

# ---- Screwdriver: a thick grip in two colours with six hollows, and a shaft that turns by itself
C = thing('held driver'); rows = []
for z, r in ((52, 7), (50.5, 12), (46, 15), (38, 16.2), (20, 16), (0, 15.2), (-18, 14.8), (-30, 15.6), (-39, 16), (-43, 14), (-44, 9)):
    deep = 1.7 if -36 < z < 46 else 0.0; rows.append([(mm(math.cos(a) * (r - deep * max(0, math.cos(a * 6)) ** 1.5)), mm(math.sin(a) * (r - deep * max(0, math.cos(a * 6)) ** 1.5)), mm(z)) for a in (TAU * k / 48 for k in range(48))])
grid(C, rows, YEL, wrap=True, caps=True); [block(C, 4.2, 1.8, 56, math.cos(a) * 14.6, math.sin(a) * 14.6, 6, INK, 0.8, 2, (0, 0, a + HALF)) for a in (TAU * (k + 0.5) / 6 for k in range(6))]; rod(C, [(8, 53), (11.5, 52.5), (12, 51), (7, 50)], INK)
rod(C, [(9.5, -43), (10.4, -45), (10.4, -50), (8, -58), (6.5, -62), (3.4, -62.5)], INK, 24)
C = thing('held driver shaft'); rod(C, [(3.4, -60), (3.4, -158), (2.8, -161), (2.2, -167), (0.9, -171.5)], SH(0xd5dde2), 14); [block(C, 0.9, 5, 9, 0, 0, -164, SH(0xaab4ba), 0.2, 1, (0, 0, k * HALF)) for k in (0, 1)]; [block(C, 7.6, 1.2, 8, 0, 0, -80, SH(0xb6bfc5), 0.3, 1, (0, 0, k * HALF)) for k in (0, 1)]
# ---- Compressed air: a can, a button under the first finger, and a straw
C = thing('held can'); up(C, [(26, -80), (29, -79), (30, -76), (30, 50), (28.5, 55), (22, 61), (17, 63)], BLU, 40); up(C, [(30.25, -42), (30.25, 22)], WHT, 40, open_top=True); up(C, [(30.4, -30), (30.4, -24)], ORA, 40, open_top=True); up(C, [(29.4, -80.5), (30.6, -79), (30.6, -76.5), (29.8, -75.5)], SH(0xc9d1d6), 40, open_top=True); up(C, [(17.5, 62), (17.5, 68), (15, 71), (4, 71)], INK, 30)
words(C, 'AIR', mm(24), 0, mm(-6), mm(30.3), INK, '+z'); words(C, 'AIR', mm(24), mm(-30.3), mm(-6), 0, INK, '-x'); block(C, 15, 11, 19, 0, 75, -1, WHT, 2.5, 3); line(C, [(0, 79, -9), (0, 80, -40), (0, 80, -80), (0, 80, -118)], 1.5, ORA, 8)
# ---- Coolant: a soft bottle with a bent spout
C = thing('held bottle'); up(C, [(24, -70), (28.5, -69), (30, -64), (30, 30), (29, 42), (22, 55), (13, 61)], col(0xf4f6f7, 0.3, 0.0), 40); up(C, [(30.25, -44), (30.25, 12)], col(0x59cfd8, 0.4, 0.0), 40, open_top=True); up(C, [(13.5, 60), (13.5, 76), (11, 79), (5, 80)], ORA, 24); [block(C, 1.4, 14, 1.2, math.cos(a) * 13.6, 68, math.sin(a) * 13.6, ORA, 0.4, 1, (0, -a + HALF, 0)) for a in (TAU * k / 16 for k in range(16))]
line(C, [(0, 78, 0), (0, 102, 0), (0, 117, -10), (0, 120, -34), (0, 118, -70)], 3.6, WHT, 12, taper=lambda f: 1.25 - 0.65 * f)
# ---- Thermal paste: barrel, flange, nozzle, and a plunger that goes in
C = thing('held paste'); rod(C, [(7.4, 8), (7.5, 6), (7.5, -58), (6.4, -61), (3.2, -63)], WHT, 24); rod(C, [(7.75, -14), (7.75, -46)], BLU, 24); block(C, 30, 12, 2.4, 0, 0, 9, WHT, 1.1, 2); rod(C, [(3, -62), (2.6, -70), (1.3, -84)], INK, 14)
C = thing('held paste plunger'); block(C, 7, 1.8, 40, 0, 0, 25, WHT, 0.3, 1); block(C, 1.8, 7, 40, 0, 0, 25, WHT, 0.3, 1); rod(C, [(9, 47), (9.6, 46), (9.6, 44), (8.6, 43)], WHT, 24)
# ---- A power plug with its cable
C = thing('held plug'); block(C, 18, 13, 22, 0, 0, -3, INK, 1.4, 2); block(C, 15.5, 10.5, 12, 0, 0, -19, WHT, 0.8, 2); [block(C, 2.6, 2.6, 0.5, x * 3.7, y * 2.4, -25.1, BLACK, 0.2, 1) for x in (-1.5, -0.5, 0.5, 1.5) for y in (-1, 1)]; block(C, 6, 2, 15, 0, 7.4, -9, WHT, 0.8, 2)
for k, c in enumerate((0xd8b12c, 0x1b2024, 0xb3261e, 0x1b2024)): x = (k - 1.5) * 3.8; line(C, [(x, 0, 6), (x, -5, 22), (x * 1.1 + 4, -30, 48), (x * 1.2 + 14, -84, 84), (x * 1.2 + 26, -190, 130)], 1.7, R(c), 7)
# ---- Parcel knife
C = thing('held knife'); block(C, 11, 19, 104, 0, 0, 0, ORA, 4, 4); block(C, 12.2, 9, 62, 0, -3, 12, INK, 2.5, 3); block(C, 4, 3.4, 15, 0, 9.8, -20, INK, 1, 2); [block(C, 4.4, 1, 1.4, 0, 11.6, -26 + k * 3, INK, 0.3, 1) for k in range(5)]; block(C, 7, 13, 6, 0, 0, -53, SH(0x8b979f), 1, 2)
plate(C, [(mm(-84), mm(-6)), (mm(-54), mm(-6)), (mm(-54), mm(6)), (mm(-74), mm(6))], [], mm(0.8), SH(0xdfe5e8), axis='x', edge=0.0005).matrix_world = Matrix(((0, 0, 1, 0), (0, 1, 0, 0), (1, 0, 0, 0), (0, 0, 0, 1)))
# ---- Sledgehammer
C = thing('held hammer'); rod(C, [(13, 91), (16, 89), (16.5, 84), (14.5, 70), (14.5, -300), (16, -395), (15, -455)], col(0xb98652, 0.6, 0.0), 24); rod(C, [(15.6, 60), (15.6, -36)], INK, 24)
box(C, mm(60), mm(150), mm(60), 0, 0, mm(-425), col(0x59636b, 0.45, 0.8), mm(7), 2); [box(C, mm(54), mm(6), mm(54), 0, mm(s * 77), mm(-425), SH(0xaab4ba), mm(3), 2) for s in (-1, 1)]
