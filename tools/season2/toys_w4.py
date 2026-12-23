"""THE TOYS OF CHRISTMAS WORLD 4 (2026-12-23, an outside check: "the ideas are far better than the running and jumping between
them"): one toy to a level, each used three times: easy, then with something at stake, then with a thought in it. What they do is in
index.html ("TOYS OF CHRISTMAS WORLD 4"); here is where they stand. Every dx is columns from where the piece starts, every h rows
over the floor he stands on (he jumps 4; a block to bonk hangs at h 4). `bank` and `way` are for the robot: where he starts, and the
footholds in order, ['pad', which] or ['at', dx0, dx1, h]."""
from shapes import level, seen, gold, sh

def toy(a, kind, x, w, **o):
    a.extra.setdefault('toys4', []).append([kind, x, 12, dict(o, w=w)]); level(a, x, x + w - 1)
    if not getattr(a, 'level_rows', None): a.level_rows = []
    if ('toys4', 1, [2]) not in a.level_rows: a.level_rows.append(('toys4', 1, [2]))
    a.route.append(['toy', x, [kind], {}, x + w]); a.c = x + w
def top(h): return 12 - h                       # the row of a floor h rows up
def pit(a, c0, c1): a.hazards.append([c0, 13, c1, 14])
def wall(a, c0, c1, h, h0=0): a.sol(c0, top(h), c1, 11 - h0)

# ---- 23 THE WINDING KEY: ['lift', dx, h0, h1, wide, period, phase] and ['cart', dx0, dx1, h, wide, period, phase] run while it is wound
def key1(a, visible=None):      # safe: wind it, and the lift carries him over a wall nobody can jump
    x = a.c; a.g(x, x + 16); wall(a, x + 10, x + 12, 9)
    a.cand([[x + 7, 8], [x + 7, 5], [x + 10, 2], [x + 12, 2], [x + 14, 8], [x + 14, 10]])
    seen(a, x + 11, top(9) - 4, visible)
    toy(a, 'key', x, 17, knobs=[[2, 4]], run=420, pads=[['lift', 6, .6, 7.4, 3, 300, 0]], gears=[[4.2, 9, 20, 11, 1], [8.8, 6, 30, 16, -1]],
        bank=[0, 6], way=[['pad', 0], ['at', 10, 13, 9]])
def key2(a):                    # a pit, two carts that meet in the middle, and only so many seconds
    x = a.c; a.g(x, x + 6); pit(a, x + 7, x + 20); a.g(x + 21, x + 26)
    a.cand([[x + 8, 9], [x + 11, 8], [x + 13, 7], [x + 14, 7], [x + 16, 8], [x + 19, 9]]); a.foe(x + 14, r=5, fly=True)
    toy(a, 'key', x, 27, knobs=[[2, 4]], run=330, pads=[['cart', 7, 10.5, 0, 3, 260, 0], ['cart', 14.5, 18, 0, 3, 260, .5]], gears=[[9, 6, 26, 14, 1], [13.3, 8.6, 34, 18, -1], [18, 6.4, 24, 13, 1]],
        bank=[0, 7], way=[['pad', 0], ['pad', 1], ['at', 21, 26, 0]])
def key3(a, golden=True):       # three lifts, each with a beat of its own: stop them when they make a staircase. (The other way round, they lead back up to the golden one)
    x = a.c; a.g(x, x + 28); wall(a, x + 21, x + 23, 10)
    sh(a, x + 4, x + 7, top(10)); a.cand([[x + 4, 1], [x + 21, 1], [x + 23, 1], [x + 26, 8], [x + 26, 10]])
    if golden: gold(a, x + 5, 1)
    toy(a, 'key', x, 29, knobs=[[7, 4]], run=960, pads=[['lift', 11, .6, 6.6, 2, 480, 0], ['lift', 14, 1, 7.4, 2, 480, .5], ['lift', 17, 1.6, 8, 2, 480, .6]], gears=[[12.6, 9.4, 22, 12, 1], [16, 7, 30, 16, -1], [19.6, 9, 24, 13, 1]],
        bank=[0, 21], still=1, calm='TICKED OFF!', way=[['pad', 0], ['pad', 1], ['pad', 2], ['at', 21, 24, 10]])
