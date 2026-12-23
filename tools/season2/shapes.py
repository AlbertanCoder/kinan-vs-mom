"""The Christmas levels' pieces in several shapes (2026-12-23, an outside check: "the same step pyramids, blocks, ladder forts and crawl
tunnels repeat"). Each piece of lvgen.py keeps its first shape and gets three more. A level takes them in turn and starts somewhere
else than the level before it, so it never shows a shape twice before it has shown them all. Rows are as on the flat floor (row 12);
land.py lifts everything. He jumps 4 rows; a gift is bonked from 3 rows below."""
from lvgen import Act, beat
def sh(a, c0, c1, r):
    for c in range(c0, c1 + 1): a.tile('shelf', c, r)
def seen(a, c, r, prize): a.tile('gift', c, r, prize or 'candle'); prize and a.secrets.append({'kind': 'visible', 'col': c, 'row': r, 'prize': prize})
def gold(a, c, r):
    a.golden = {'col': c, 'row': r}; a.secrets.append({'kind': 'hidden', 'col': c, 'row': r, 'prize': 'GOLDEN CANDLE'})

# ---- steps
def stairs1(a):          # three posts: hop across, or walk between them
    x = a.c; a.g(x, x + 12); a.sol(x + 1, 10, x + 2, 11); a.sol(x + 5, 8, x + 6, 11); a.sol(x + 9, 6, x + 10, 11)
    a.sol(x + 3, 11, x + 4, 11); a.sol(x + 7, 9, x + 8, 11)   # (a raised floor between the posts: a missed hop is one ordinary jump from the next post, never a trench to be stuck in, least of all with an avalanche behind him)
    a.cand([[x + 1, 9], [x + 3, 7], [x + 5, 7], [x + 7, 5], [x + 9, 5], [x + 10, 5]]); a.c += 13
def stairs2(a):          # an arch: over the top or straight through
    x = a.c; a.g(x, x + 12); a.sol(x + 1, 10, x + 1, 11); a.sol(x + 3, 8, x + 10, 8); a.sol(x + 5, 6, x + 8, 7)
    a.cand([[x + 4, 7], [x + 6, 5], [x + 7, 5], [x + 9, 7], [x + 5, 11], [x + 6, 11], [x + 7, 11]]); a.c += 13
def stairs3(a):          # one long climb and a big drop, with candles all the way down
    x = a.c; a.g(x, x + 14); a.sol(x + 1, 10, x + 2, 11); a.sol(x + 3, 8, x + 4, 11); a.sol(x + 5, 6, x + 6, 11); a.sol(x + 7, 4, x + 9, 11)
    a.cand([[x + 1, 9], [x + 3, 7], [x + 5, 5], [x + 8, 3], [x + 11, 4], [x + 12, 7], [x + 12, 9]]); a.c += 15
# ---- a way through
def tunnel1(a, n=9, golden=False):      # over or under: candles both ways
    x = a.c; a.g(x, x + n + 4); a.sol(x + 1, 10, x + 1, 11) if False else sh(a, x, x + 1, 9); a.sol(x + 3, 7, x + n + 2, 10)
    a.cand([[x + 4 + k, 11] for k in range(0, n - 2, 2)] + [[x + 5 + k, 6] for k in range(0, n - 3, 2)])
    if golden: gold(a, x + 3 + n // 2, 11)
    a.foe(x + n // 2 + 3, r=6); a.c += n + 5
def tunnel2(a, n=9, golden=False):      # two short burrows with a skylight between them
    x = a.c; a.g(x, x + 14); a.sol(x + 2, 6, x + 5, 10); a.sol(x + 9, 8, x + 12, 10)
    a.cand([[x + 3, 11], [x + 5, 11], [x + 7, 9], [x + 7, 8], [x + 10, 11], [x + 12, 11], [x + 10, 7], [x + 11, 7]])
    if golden: gold(a, x + 11, 11)
    a.c += 15
def tunnel3(a, n=9, golden=False):      # a low cave with a bumpy floor: small hops, mind your head
    x = a.c; a.g(x, x + 14); a.sol(x + 2, 3, x + 12, 7); a.sol(x + 4, 11, x + 5, 11); a.sol(x + 9, 11, x + 9, 11)
    a.cand([[x + 3, 11], [x + 4, 9], [x + 5, 9], [x + 7, 11], [x + 9, 9], [x + 11, 11]])
    if golden: a.sol(x + 7, 8, x + 7, 8) ; gold(a, x + 7, 10)
    a.foe(x + 13); a.c += 15
# ---- a gift up high
def block1(a, gift='candle'):           # two posts and a plank between them
    x = a.c; a.g(x, x + 11); a.sol(x + 1, 9, x + 2, 11); a.sol(x + 8, 9, x + 9, 11); sh(a, x + 3, x + 7, 7)
    a.cand([[x + 1, 8], [x + 4, 6], [x + 6, 6], [x + 9, 8]]); a.tile('gift', x + 5, 3, gift); a.foe(x + 5); a.c += 12
def block2(a, gift='candle'):           # an island in the air
    x = a.c; a.g(x, x + 10); a.sol(x + 1, 10, x + 1, 11); a.sol(x + 3, 8, x + 8, 8); a.sol(x + 4, 9, x + 7, 9)
    a.cand([[x + 4, 7], [x + 7, 7]]); a.tile('gift', x + 6, 4, gift); a.foe(x + 6); a.c += 11
def block3(a, gift='candle'):           # an L: a wall with a step on its back
    x = a.c; a.g(x, x + 10); a.sol(x + 2, 10, x + 3, 11); a.sol(x + 4, 7, x + 5, 11); a.sol(x + 6, 9, x + 7, 11)
    a.cand([[x + 2, 9], [x + 4, 6], [x + 5, 6]]); a.tile('gift', x + 7, 5, gift); a.foe(x + 9); a.c += 11
# ---- forts
def up(a, kind, c, t, b): (a.ladders if kind == 'ladder' else a.vines).append([c, t, b])
def tower1(a, kind='ladder', visible=None, top=5):   # a scaffold: two floors, open underneath
    x = a.c; a.g(x, x + 12); sh(a, x + 1, x + 9, 8); sh(a, x + 3, x + 11, 4); up(a, kind, x + 2, 8, 11); up(a, kind, x + 9, 4, 7)
    a.cand([[x + 4, 7], [x + 6, 7], [x + 8, 3], [x + 6, 3], [x + 4, 3]]); seen(a, x + 5, 0, visible); a.foe(x + 5, r=7); a.foe(x + 8); a.c += 13
def tower2(a, kind='ladder', visible=None, top=5):   # a fort on legs: up the ladder, or under it
    x = a.c; a.g(x, x + 12); a.sol(x + 2, 5, x + 9, 7); a.sol(x + 9, 8, x + 9, 8); up(a, kind, x + 1, 5, 11)
    a.cand([[x + 1, 7], [x + 3, 4], [x + 5, 4], [x + 7, 4], [x + 4, 11], [x + 6, 11]]); seen(a, x + 5, 1, visible); a.foe(x + 7, r=4); a.c += 13
def tower3(a, kind='ladder', visible=None, top=5):   # twin towers and a bridge
    x = a.c; a.g(x, x + 14); a.sol(x + 2, 7, x + 4, 11); a.sol(x + 9, 5, x + 11, 11); sh(a, x + 5, x + 7, 6); up(a, kind, x + 1, 7, 11); up(a, kind, x + 8, 5, 11)   # (the inside ladder: whoever falls between them climbs out)
    a.cand([[x + 1, 9], [x + 3, 6], [x + 6, 5], [x + 7, 5], [x + 10, 4], [x + 6, 11], [x + 7, 11]]); seen(a, x + 10, 1, visible); a.c += 15
# ---- shelves
def shelves1(a, visible=None):          # a spiral of little ledges
    x = a.c; a.g(x, x + 12); sh(a, x + 1, x + 2, 9); sh(a, x + 5, x + 6, 7); sh(a, x + 9, x + 10, 5); sh(a, x + 5, x + 6, 3)
    a.cand([[x + 2, 8], [x + 5, 6], [x + 9, 4], [x + 10, 4], [x + 6, 2]]); seen(a, x + 5, -1, visible); a.foe(x + 8); a.c += 13
def shelves2(a, visible=None):          # a tree of branches: wide at the bottom, narrow at the top
    x = a.c; a.g(x, x + 13); sh(a, x + 1, x + 4, 9); sh(a, x + 9, x + 12, 9); sh(a, x + 4, x + 9, 6); sh(a, x + 6, x + 7, 3)
    a.cand([[x + 2, 8], [x + 11, 8], [x + 5, 5], [x + 8, 5], [x + 6, 2], [x + 7, 2]]); seen(a, x + 6, -1, visible); a.foe(x + 7, r=5); a.c += 14
def shelves3(a, visible=None):          # a balcony: solid, with a rail of candles, and a shelf over it
    x = a.c; a.g(x, x + 13); a.sol(x + 1, 10, x + 1, 11); a.sol(x + 4, 8, x + 11, 8); a.sol(x + 11, 9, x + 11, 9); sh(a, x + 6, x + 8, 5)
    a.cand([[x + 5, 7], [x + 9, 7], [x + 10, 7], [x + 6, 4], [x + 8, 4], [x + 6, 11], [x + 8, 11]]); seen(a, x + 7, 1, visible); a.foe(x + 10, r=7); a.c += 14
# ---- trampolines
def spring1(a, visible=None):           # onto a high ledge
    x = a.c; a.g(x, x + 11); a.tile('spring', x + 2, 12); a.sol(x + 5, 4, x + 9, 5)
    a.cand([[x + 2, 8], [x + 2, 6], [x + 3, 3], [x + 6, 3], [x + 8, 3]]); seen(a, x + 7, 0, visible); a.foe(x + 8); a.c += 12
def spring2(a, visible=None):           # two of them, and a cloud of candles between
    x = a.c; a.g(x, x + 12); a.tile('spring', x + 2, 12); a.tile('spring', x + 10, 12); sh(a, x + 5, x + 7, 3)
    a.cand([[x + 2, 7], [x + 2, 5], [x + 10, 7], [x + 10, 5], [x + 5, 2], [x + 7, 2]]); seen(a, x + 6, -1, visible); a.foe(x + 6); a.c += 13

SHAPES = {k: [getattr(Act, n).raw] + v for k, n, v in (('stairs', 'stairs', [stairs1, stairs2, stairs3]), ('tunnel', 'tunnel', [tunnel1, tunnel2, tunnel3]),
          ('highblock', 'highblock', [block1, block2, block3]), ('tower', 'tower', [tower1, tower2, tower3]), ('shelves', 'shelves', [shelves1, shelves2, shelves3]),
          ('spring', 'spring', [spring1, spring2]))}
USED = {}
def varied(name):
    S = SHAPES[name]
    def f(self, *p, v=None, **k):
        T = self.L.__dict__.setdefault('turn', {}); i = T.get(name, self.L.xn + (self.L.xn // len(S))) if v is None else v
        T[name] = i + 1; USED.setdefault(self.L.id, []).append(name + str(i % len(S))); S[i % len(S)](self, *p, **k)
    f.__name__ = name; return beat(f)
for _n in SHAPES: setattr(Act, _n, varied(_n))

# ---- rides (Worlds 9 and 10 have them): never the only way on
def level(a, x, y): a.__dict__.setdefault('level_keys', []).append([x, y])
def zipline(a):          # up a tower, jump onto the cable, and down over the pit and the whole gang
    x = a.c; a.g(x, x + 12); a.hazards.append([x + 13, 13, x + 15, 14]); a.g(x + 16, x + 29); a.sol(x + 2, 5, x + 5, 11); a.ladders.append([x + 1, 5, 11])
    a.extra.setdefault('zips', []).append([x + 5, 2, x + 25, 9]); a.cand([[x + 1, 8], [x + 3, 4]] + [[x + 8 + 3 * k, 4 + k] for k in range(5)] + [[x + 10, 10], [x + 18, 10], [x + 19, 10]])
    a.foe(x + 9); a.foe(x + 19); a.foe(x + 22); a.route.append(['zipline', x, [], {}, x + 30]); level(a, x, x + 27); a.c += 30
def lift(a, prize='candle'):   # the yellow lift up to the high beam (or the ladder at its far end)
    x = a.c; a.g(x, x + 16); sh(a, x + 6, x + 14, 2); a.extra.setdefault('lifts', []).append([x + 2, 2, 11, 3, 0.8, 60]); a.ladders.append([x + 14, 2, 11])
    a.cand([[x + 3, 8], [x + 3, 6], [x + 3, 4], [x + 7, 1], [x + 9, 1], [x + 11, 1]]); a.tile('gift', x + 10, -2, prize); a.foe(x + 9); a.foe(x + 12, r=1)
    a.route.append(['lift', x, [], {}, x + 17]); level(a, x + 1, x + 15); a.c += 17
def sled(a, prize='candle'):   # a wagon that rolls to and fro over everybody's heads
    x = a.c; a.g(x, x + 21); a.sol(x + 1, 9, x + 2, 11); a.extra.setdefault('rollers', []).append([x + 4, x + 18, 7, 3, 0.7, 'wagon'])
    a.cand([[x + 1, 8]] + [[x + 6 + 2 * k, 5] for k in range(5)] + [[x + 9, 10], [x + 13, 10]]); a.tile('gift', x + 17, 3, prize); a.foe(x + 8); a.foe(x + 14)
    a.route.append(['sled', x, [], {}, x + 22]); level(a, x + 1, x + 20); a.c += 22
