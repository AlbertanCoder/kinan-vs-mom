"""The toys of Christmas World 3 (2026-12-23): one to a level, used three times: safe, with a consequence, clever.
What they do is in index.html, "TOYS OF CHRISTMAS WORLD 3"; here is where they stand. Rows as on the flat floor (row 12): the ground under a
toy is kept flat, so everything beside it goes up with it."""
from shapes import sh, level, gold
def put(a, *q):
    if not a.extra.get('w3'): a.__dict__.setdefault('level_rows', []).append(('w3', 1, [2]))
    a.extra.setdefault('w3', []).append(list(q))
def flat(a, x, y): level(a, x, y)
def piece(a, name, x, n): a.route.append([name, x, [], {}, x + n]); flat(a, x, x + n - 1); a.c = x + n
def pit(a, c0, c1): a.hazards.append([c0, 13, c1, 14]); a.__dict__.setdefault('full_pits', set()).add(c0)

# ---- 14 THE NAUGHTY ELVES: giant marshmallows
def mallow_try(a, prize=None):      # 1: there it sits. Jump on it: up to the shelf. Push it: the next jump starts there
    x = a.c; a.g(x, x + 18); put(a, 'mallow', x + 4, 12, x + 2, x + 15); sh(a, x + 7, x + 12, 5)
    a.cand([[x + 5, 8], [x + 5, 6], [x + 8, 4], [x + 9, 4], [x + 10, 4], [x + 11, 4], [x + 14, 6], [x + 14, 8]])
    if prize: a.tile('gift', x + 10, 1, prize); a.secrets.append({'kind': 'visible', 'col': x + 10, 'row': 1, 'prize': prize})
    a.foe(x + 11); piece(a, 'mallow', x, 19)
def mallow_river(a, n=11):           # 2: hot chocolate too wide to jump, and a marshmallow. What goes into hot chocolate?
    x = a.c; a.g(x, x + 11); pit(a, x + 12, x + 11 + n); a.g(x + 12 + n, x + 15 + n); put(a, 'mallow', x + 5, 12, x + 3, x + 14, x + 18)   # (it floats where a running jump comes down)
    a.cand([[x + 8, 10], [x + 9, 10], [x + 15, 8], [x + 17, 8], [x + 20, 9], [x + 13 + n, 10], [x + 14 + n, 10]])
    piece(a, 'mallow', x, 16 + n)
def mallow_tower(a):                # 3: one on a ledge, one right under it. Push: they stick, and the tower throws him twice as high
    x = a.c; a.g(x, x + 19); a.sol(x + 1, 10, x + 8, 11); put(a, 'mallow', x + 4, 10, x + 3, x + 10); put(a, 'mallow', x + 9, 12, x + 9, x + 9)
    sh(a, x + 11, x + 15, 0); gold(a, x + 13, -1); a.cand([[x + 3, 8], [x + 10, 6], [x + 10, 4], [x + 10, 2], [x + 12, -1], [x + 14, -1], [x + 15, 10], [x + 17, 10]]); a.foe(x + 15)
    piece(a, 'mallow', x, 20)
