"""The Christmas levels' pieces in several shapes (2026-12-23, an outside check: "the same step pyramids, blocks, ladder forts and crawl
tunnels repeat"). Each piece of lvgen.py keeps its first shape and gets three more. A level takes them in turn and starts somewhere
else than the level before it, so it never shows a shape twice before it has shown them all. Rows are as on the flat floor (row 12);
land.py lifts everything. He jumps 4 rows; a gift is bonked from 3 rows below.
2026-12-23 (Shad played it: "jumping on top of stuff felt like it's harder"): every first shelf is at most 3 rows over the floor, every next
one at most 3 over the last, at least 3 wide, and there are two of them, not three: as easy as Worlds 1 to 3."""
from lvgen import Act, beat, GROUND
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
    x = a.c; a.g(x, x + 11); a.sol(x + 1, 10, x + 2, 11); a.sol(x + 8, 10, x + 9, 11); sh(a, x + 3, x + 7, 9)
    a.cand([[x + 1, 9], [x + 4, 8], [x + 6, 8], [x + 9, 9]]); a.tile('gift', x + 5, 5, gift); a.foe(x + 5); a.c += 12
def block2(a, gift='candle'):           # an island in the air
    x = a.c; a.g(x, x + 10); a.sol(x + 1, 10, x + 1, 11); sh(a, x + 3, x + 8, 9)
    a.cand([[x + 4, 8], [x + 7, 8]]); a.tile('gift', x + 6, 5, gift); a.foe(x + 6); a.c += 11
def block3(a, gift='candle'):           # an L: a wall with a step on its back
    x = a.c; a.g(x, x + 10); a.sol(x + 2, 10, x + 3, 11); a.sol(x + 4, 7, x + 5, 11); a.sol(x + 6, 9, x + 7, 11)
    a.cand([[x + 2, 9], [x + 4, 6], [x + 5, 6]]); a.tile('gift', x + 7, 5, gift); a.foe(x + 9); a.c += 11
# ---- forts
def up(a, kind, c, t, b): (a.ladders if kind == 'ladder' else a.vines).append([c, t, b])
def tower1(a, kind='ladder', visible=None, top=5):   # a scaffold: two floors, open underneath
    x = a.c; a.g(x, x + 12); sh(a, x + 1, x + 9, 9); sh(a, x + 3, x + 11, 6); up(a, kind, x + 2, 9, 11); up(a, kind, x + 9, 6, 8)
    a.cand([[x + 4, 8], [x + 6, 8], [x + 8, 5], [x + 6, 5], [x + 4, 5]]); seen(a, x + 5, 2, visible); a.foe(x + 5, r=8); a.foe(x + 8); a.c += 13
def tower2(a, kind='ladder', visible=None, top=5):   # a fort on legs: up the ladder, or under it
    x = a.c; a.g(x, x + 12); a.sol(x + 2, 5, x + 9, 7); a.sol(x + 9, 8, x + 9, 8); up(a, kind, x + 1, 5, 11)
    a.cand([[x + 1, 7], [x + 3, 4], [x + 5, 4], [x + 7, 4], [x + 4, 11], [x + 6, 11]]); seen(a, x + 5, 1, visible); a.foe(x + 7, r=4); a.c += 13
def tower3(a, kind='ladder', visible=None, top=5):   # twin towers and a bridge
    x = a.c; a.g(x, x + 14); a.sol(x + 2, 7, x + 4, 11); a.sol(x + 9, 5, x + 11, 11); sh(a, x + 5, x + 7, 6); up(a, kind, x + 1, 7, 11); up(a, kind, x + 8, 5, 11)   # (the inside ladder: whoever falls between them climbs out)
    a.cand([[x + 1, 9], [x + 3, 6], [x + 6, 5], [x + 7, 5], [x + 10, 4], [x + 6, 11], [x + 7, 11]]); seen(a, x + 10, 1, visible); a.c += 15
# ---- shelves
def shelves1(a, visible=None):          # a spiral of little ledges
    x = a.c; a.g(x, x + 12); sh(a, x + 1, x + 3, 9); sh(a, x + 5, x + 7, 7); sh(a, x + 9, x + 11, 5)
    a.cand([[x + 2, 8], [x + 5, 6], [x + 7, 6], [x + 9, 4], [x + 11, 4]]); seen(a, x + 10, 1, visible); a.foe(x + 8); a.c += 13
def shelves2(a, visible=None):          # a tree of branches: wide at the bottom, narrow at the top
    x = a.c; a.g(x, x + 13); sh(a, x + 1, x + 4, 9); sh(a, x + 9, x + 12, 9); sh(a, x + 4, x + 9, 6)
    a.cand([[x + 2, 8], [x + 3, 8], [x + 11, 8], [x + 10, 8], [x + 5, 5], [x + 8, 5]]); seen(a, x + 6, 2, visible); a.foe(x + 7, r=5); a.c += 14
def shelves3(a, visible=None):          # a balcony: solid, with a rail of candles, and a shelf over it
    x = a.c; a.g(x, x + 13); a.sol(x + 1, 10, x + 1, 11); sh(a, x + 4, x + 11, 9); sh(a, x + 6, x + 8, 6)
    a.cand([[x + 5, 8], [x + 9, 8], [x + 10, 8], [x + 6, 5], [x + 8, 5], [x + 6, 11], [x + 8, 11]]); seen(a, x + 7, 2, visible); a.foe(x + 10, r=8); a.c += 14
# ---- trampolines
def spring1(a, visible=None):           # onto a high ledge
    x = a.c; a.g(x, x + 11); a.tile('spring', x + 2, 12); sh(a, x + 5, x + 9, 6)
    a.cand([[x + 2, 8], [x + 2, 6], [x + 3, 5], [x + 6, 5], [x + 8, 5]]); seen(a, x + 7, 2, visible); a.foe(x + 8); a.c += 12
def spring2(a, visible=None):           # two of them, and a cloud of candles between
    x = a.c; a.g(x, x + 12); a.tile('spring', x + 2, 12); a.tile('spring', x + 10, 12); sh(a, x + 4, x + 8, 5)
    a.cand([[x + 2, 7], [x + 2, 5], [x + 10, 7], [x + 10, 5], [x + 5, 4], [x + 7, 4]]); seen(a, x + 6, 1, visible); a.foe(x + 6); a.c += 13

def spring0(a, visible=None):           # lvgen's own, with its long shelf two rows lower
    x = a.c; a.g(x, x + 11); a.tile('spring', x + 2, GROUND); sh(a, x + 1, x + 8, 5)
    a.cand([[x + 3, 4], [x + 4, 4], [x + 5, 4], [x + 6, 4]]); seen(a, x + 7, 1, visible); a.foe(x + 9); a.c += 12
SHAPES = {k: [spring0 if k == 'spring' else getattr(Act, n).raw] + v for k, n, v in (('stairs', 'stairs', [stairs1, stairs2, stairs3]), ('tunnel', 'tunnel', [tunnel1, tunnel2, tunnel3]),
          ('highblock', 'highblock', [block1, block2, block3]), ('tower', 'tower', [tower1, tower2, tower3]), ('shelves', 'shelves', [shelves1, shelves2, shelves3]),
          ('spring', 'spring', [spring1, spring2]))}
USED = {}; COUNT = {'highblock1': 1, 'stairs1': 1, 'shelves1': 1, 'tunnel1': 1}   # (what level 17 keeps, counted before the first level is built)
# ---- the places' own pieces (kit.py): what each level is made of, and what its moving footholds look like
from kit import KIT
FAM = {1: 'snow', 2: 'city', 3: 'roof', 4: 'shop', 5: 'snow', 6: 'home', 7: 'home', 8: 'ice', 9: 'train', 10: 'candy', 11: 'cloud', 12: 'cloud', 13: 'fest', 14: 'fest', 15: 'ice', 16: 'burrow', 17: 'ice', 18: 'ice',
       19: 'home', 20: 'clock', 21: 'site', 22: 'museum', 23: 'clock', 24: 'city', 25: 'snow', 26: 'snow', 27: 'fest', 28: 'city', 29: 'july'}
LOOK = {'cloud': 'cloud', 'ice': 'ice', 'snow': 'ice', 'candy': 'wafer', 'fest': 'lantern', 'clock': 'brass', 'site': 'girder', 'city': 'girder', 'museum': 'bone'}
def kitpiece(a, K, gift=None, visible=None, golden=False):
    x = a.c; art = K['art']; top = 12 - len(art); fam = FAM[a.L.xn]; w = max(len(l.rstrip('.')) for l in art); cells = {}
    for i, l in enumerate(art):
        for c, ch in enumerate(l):
            if ch != '.': cells[(c, top + i)] = ch
    a.g(x, x + w)
    done = set()
    for (c, r) in sorted(cells, key=lambda q: (q[1], q[0])):   # the fewest boxes: a row's run, then as far down as it goes
        if cells[(c, r)] != '#' or (c, r) in done: continue
        c1 = c
        while cells.get((c1 + 1, r)) == '#' and (c1 + 1, r) not in done: c1 += 1
        r1 = r
        while all(cells.get((k, r1 + 1)) == '#' and (k, r1 + 1) not in done for k in range(c, c1 + 1)): r1 += 1
        done |= {(k, q) for k in range(c, c1 + 1) for q in range(r, r1 + 1)}; a.sol(x + c, r, x + c1, r1)
    for (c, r), ch in sorted(cells.items()):
        if ch in '=h': a.tile('shelf', x + c, r)
        if ch in 'Hh' and cells.get((c, r - 1), '.') not in 'Hh':
            b = r
            while cells.get((c, b + 1), '.') in 'Hh': b += 1
            a.ladders.append([x + c, r, b])
        if ch == 'S': a.tile('spring', x + c, 12 if r == 11 else r)
        if ch == 'i': a.extra.setdefault('iceblocks', []).append([x + c, r])
        if ch == 'f': a.foe(x + c, r=r) if r != 11 else a.foe(x + c)
        if ch == '*': a.foe(x + c, r=r, fly=True)
    a.cand([[x + c, r] for (c, r), ch in sorted(cells.items()) if ch == 'o' or ch == 'G' and not golden])
    for (c, r), ch in sorted(cells.items()):
        if ch == '?': a.tile('gift', x + c, r, gift) if gift else seen(a, x + c, r, visible)
        if ch == 'G' and golden: gold(a, x + c, r)
    for k in K['rides']:
        look = 'puff' if fam == 'cloud' and k[0] == 'crumb' else 'bob' if fam == 'clock' and k[0] == 'swing' else 'cuckoo' if K['name'] in ('cuckoo', 'cuckoos') else LOOK.get(fam, 'wood')
        a.extra.setdefault('rides', []).append([k[0], x + k[1]] + list(k[2:]) + [look])
    if K['rides']: level(a, x, x + w)
    a.c += w + 1
def varied(name):
    S = SHAPES[name]
    def f(self, *p, v=None, **k):
        L = self.L; here = USED.setdefault(L.id, []); fam = FAM[L.xn]; own = [q for q in KIT[name] if fam in q['fams']]
        base = [i for i in range(len(S)) if COUNT.get(name + str(i), 0) < 2 and name + str(i) not in here]
        mine = sorted((q for q in own if COUNT.get(q['name'], 0) < 2 and q['name'] not in here), key=lambda q: COUNT.get(q['name'], 0))
        if v is not None: pick = v % len(S)
        elif L.xn <= 6 and base: i = L.xn + L.xn // len(S); pick = min(base, key=lambda b: (b - i) % len(S))   # World 1 keeps the plain ones
        elif mine: pick = mine[0]
        elif base: pick = min(base, key=lambda b: COUNT.get(name + str(b), 0))
        else: raise SystemExit(f'{L.id}: no {name} left for a {fam} place: draw one more in kit.py')
        if isinstance(pick, int):
            n = name + str(pick)
            if L.xn != 17: COUNT[n] = COUNT.get(n, 0) + 1
            here.append(n); return S[pick](self, *p, **k)
        COUNT[pick['name']] = COUNT.get(pick['name'], 0) + 1; here.append(pick['name'])
        g = k.get('gift') or (p[0] if p and name == 'highblock' else None)
        return kitpiece(self, pick, gift=(g or 'candle') if name == 'highblock' else None, visible=k.get('visible'), golden=k.get('golden', False))
    f.__name__ = name; return beat(f)
for _n in SHAPES: setattr(Act, _n, varied(_n))

# ---- rides (Worlds 9 and 10 have them): never the only way on
def level(a, x, y): a.__dict__.setdefault('level_keys', []).append([x, y])
def zipline(a, v=0):          # up a tower, jump onto the cable, and down over the pit and the whole gang
    x = a.c; a.g(x, x + 12); a.hazards.append([x + 13, 13, x + 15, 14]); a.g(x + 16, x + 29)
    if v: a.sol(x, 10, x + 1, 11); a.sol(x + 2, 8, x + 3, 9); sh(a, x + 4, x + 6, 5)   # (up a pile of crates, not a tower)
    else: a.sol(x + 2, 5, x + 5, 11); a.ladders.append([x + 1, 5, 11])
    a.extra.setdefault('zips', []).append([x + 5, 2, x + 25, 9]); a.cand([[x + 1, 8], [x + 3, 4]] + [[x + 8 + 3 * k, 4 + k] for k in range(5)] + [[x + 10, 10], [x + 18, 10], [x + 19, 10]])
    a.foe(x + 9); a.foe(x + 19); a.foe(x + 22); a.route.append(['zipline', x, [], {}, x + 30]); level(a, x, x + 27); a.c += 30
def lift(a, prize='candle', v=0):   # the yellow lift up to the high beam (or the ladder at its far end)
    x = a.c; a.g(x, x + 16); a.extra.setdefault('lifts', []).append([x + 2, 2, 11, 3, 0.8, 60])
    if v == 1: sh(a, x + 6, x + 11, 2); sh(a, x + 13, x + 15, 4); a.ladders.append([x + 12, 2, 11])   # (two beams with the ladder between them)
    else: sh(a, x + 6, x + 14, 2); a.ladders.append([x + 14, 2, 11])
    a.cand([[x + 3, 8], [x + 3, 6], [x + 3, 4], [x + 7, 1], [x + 9, 1], [x + 11, 1]]); a.tile('gift', x + 10, -2, prize); a.foe(x + 9); a.foe(x + 12, r=1)
    a.route.append(['lift', x, [], {}, x + 17]); level(a, x + 1, x + 15); a.c += 17
def sled(a, prize='candle'):   # a wagon that rolls to and fro over everybody's heads
    x = a.c; a.g(x, x + 21); a.sol(x + 1, 9, x + 2, 11); a.extra.setdefault('rollers', []).append([x + 4, x + 18, 7, 3, 0.7, 'wagon'])
    a.cand([[x + 1, 8]] + [[x + 6 + 2 * k, 5] for k in range(5)] + [[x + 9, 10], [x + 13, 10]]); a.tile('gift', x + 17, 3, prize); a.foe(x + 8); a.foe(x + 14)
    a.route.append(['sled', x, [], {}, x + 22]); level(a, x + 1, x + 20); a.c += 22
