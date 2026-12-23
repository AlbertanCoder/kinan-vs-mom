"""The toys of Christmas World 1 (2026-12-23; index.html TOYS OF CHRISTMAS WORLD 1): one toy a level, found in no other level.
toy(a, kind, col, row, **options) puts one down as an area's `toy1` entry; the pieces below are the places where he plays with it.
Every piece stands on level ground (shapes.level), and hill() raises a stretch of it once land.py is done."""
from lvgen import Act, GROUND
from shapes import level, gold, seen
def toy(a, kind, c, r=11, **o):
    if not a.extra.get('toy1'): a.__dict__.setdefault('level_rows', []).append(('toy1', 1, [2]))   # (its row goes up with the ground under it)
    a.extra.setdefault('toy1', []).append([kind, c, r, o])
def hill(a, c, h, top): a.__dict__.setdefault('toy_hills', []).append((c, h, top))   # from column c: up h rows (2 columns a row), `top` flat columns, down again
def lift(c, H):   # how many rows column c is raised by a hill
    c0, h, top = H; n = 2 * h; k = c - c0
    return 0 if k <= 0 or k > 2 * n + top else k * .5 if k <= n else h if k <= n + top else h - (k - n - top) * .5
_pack = Act.pack
def pack(self, H, sol, own):
    for hl in getattr(self, 'toy_hills', []):
        up = lambda c: lift(c, hl); iv = lambda c: int(up(c) + .5)
        for c in range(hl[0], hl[0] + 4 * hl[1] + hl[2] + 1): H[c] = int(H[c] - 16 * up(c))
        for t in self.candles + self.foes + [t for v in self.tiles.values() for t in v]: t[1] -= iv(t[0])
        for t in self.extra.get('toy1', []): t[2] -= iv(t[1])
        for m in self.extra.get('cast', []): m[1] -= iv(m[0])
    a = _pack(self, H, sol, own)
    if self.extra.get('toy1'): a['toy1'] = self.extra['toy1']
    return a
Act.pack = pack

# ---- 1 the snowball
def snowplug(a, n=16, at=6, foes=0, r0=6):   # a ball on the way to a pit: he only has to walk, and it plugs the pit
    x = a.c; a.run(n, foes=0, cand=False); toy(a, 'ball', x + at, r0=r0); g = a.c; a.gap(3); level(a, x + at - 1, a.c)
    for k in range(foes): a.foe(x + at + 4 + 2 * k)
def bricks(cols, rows): return [[c, r] for r in rows for c in cols]
def fort(a):   # a fort of snow bricks too high to jump: the ball knocks the door in, rolls up the gang inside, and goes out at the back. The golden cane is in there
    x = a.c; a.g(x, x + 31); level(a, x, x + 31); toy(a, 'ball', x + 3, r0=6, max=14)
    toy(a, 'fort', x + 13, 11, need=8, flag=[0, -6], b=bricks((0, 1), range(-5, 1)))
    toy(a, 'fort', x + 23, 11, need=8, flag=[1, -6], b=bricks((0, 1), range(-5, 1)) + bricks(range(-8, 0), (-5,)) + bricks((-7, -4, -1), (-6,)))
    a.foes += [[x + 18, 11, a.L.W['walk'][1]], [x + 20, 11, a.L.W['walk'][1]]]
    gold(a, x + 19, 8); a.cand([[x + 6, 10], [x + 8, 10], [x + 10, 10], [x + 16, 11], [x + 17, 11], [x + 21, 11], [x + 22, 11], [x + 27, 10], [x + 28, 10], [x + 29, 10]]); a.c += 32
def bowl(a):   # a ball on top of a hill, a gang and six snowmen at the bottom, and a wall that is one snowball too high
    x = a.c; h = 4; top = 6; a.g(x, x + 50); hill(a, x + 1, h, top); e = x + 1 + 4 * h + top; w = e + 16; level(a, x, w + 9)
    toy(a, 'ball', x + 1 + 2 * h + top - 1, r0=8, max=22, grow=.06, auto=1); toy(a, 'pins', e + 3, n=8, cells=[[w - 2 - e - 3, -2], [w - 1 - e - 3, -2]])
    a.foe(e - 3); a.foe(e + 1); a.foe(e + 10)
    a.sol(w, 6, w + 3, 11); a.sol(w + 4, 9, w + 6, 11); a.tile('gift', w + 2, 2, 'candle'); a.cand([[x + 4, 10], [x + 6, 10], [x + 8, 10], [w + 1, 5], [w + 3, 5], [w + 5, 8], [w + 6, 8]]); a.c = w + 10; a.ground[-1] = [x, w + 9]
def gang(a, n=24):   # a whole gang walking in line, a ball, and a pit to drop them in
    x = a.c; snowplug(a, n, at=3, r0=7)
    for k in range(4): a.foe(x + 9 + 3 * k)
    a.cand([[x + 6 + 2 * k, 10] for k in range(6)])

# ---- 2 the shiny and the magpies
def trade(a, canes=8):   # something shiny on the path, and a fat magpie dreaming of it
    x = a.c; a.run(18, foes=0, cand=False); level(a, x + 2, x + 14); toy(a, 'shiny', x + 4, fat=[8, 0, canes], to=16)
def drawbridge(a):   # three magpies on a wire: throw the shiny on the plate, they sit down on it, and a bridge folds out for as long as they like it
    x = a.c; w = 10; a.g(x, x + 19); level(a, x, x + 20 + w + 5); toy(a, 'shiny', x + 3, n=3, wire=[3, 9, -6], plate=[10, 5], bridge=[17, w], to=17 + w + 3, cells=[[17 + k, 0] for k in range(w)])
    a.hazards.append([x + 20, 13, x + 19 + w, 14]); a.g(x + 20 + w, x + 25 + w); a.cand([[x + 7, 10], [x + 9, 10], [x + 11, 10]] + [[x + 20 + k, 10] for k in (1, 3, 5, 7)]); a.c += 26 + w
def skyhook(a):   # six of them can carry him: hold JUMP, and up over the house. The golden cane hangs where only a flock gets him
    x = a.c; a.g(x, x + 34); level(a, x, x + 34); W0 = 17
    toy(a, 'shiny', x + 5, n=6, wire=[2, 10, -6], lift=1, top=-17, to=27, fat=[W0 + 2, -9, 10], house=[W0 - 4, -7, W0 + 4, -1], cells=[[c, r] for c in range(4, 24, 2) for r in range(-15, -2, 3)])
    a.sol(x + W0, 3, x + W0 + 10, 11); a.cand([[x + 11, 9], [x + 13, 7], [x + 14, 5], [x + 15, 3], [x + 15, 1], [x + W0 + 8, 2], [x + W0 + 9, 2], [x + W0 + 12, 10], [x + W0 + 13, 10]])
    gold(a, x + W0 - 5, -3); a.c += 35

# ---- 5 the lanterns
def lights(a, w=9, b=1.5, fade=0, at=4, cand=True):   # a sleeping lantern in front of a pit too wide to jump: touch it, and a road of northern lights unrolls
    x = a.c; g = x + at + 4; a.g(x, g - 1); level(a, x, g + w + 3); toy(a, 'lamp', x + at, road=[4, 0, 3 + w, 0, b], **({'fade': fade} if fade else {}))
    a.hazards.append([g, 13, g + w - 1, 14]); a.g(g + w, g + w + 3)
    if cand: a.cand([[g + k, 9 - int(b)] for k in range(1, w - 1, 2)])
    a.c = g + w + 4
def lightsway(a, prize='heart'):   # two of them over a very wide pit, and each road rolls up again behind him; from the top of the first arch he reaches the golden cane
    x = a.c; a.g(x, x + 8); level(a, x, x + 45); g = x + 9; w1 = 14; i = g + w1; w2 = 11; e = i + 4 + w2
    toy(a, 'lamp', x + 5, road=[4, 0, 3 + w1, 0, 4], fade=70); a.hazards.append([g, 13, i - 1, 14]); a.g(i, i + 3)
    toy(a, 'lamp', i + 1, road=[3, 0, 2 + w2, 0, 3], fade=70); a.hazards.append([i + 4, 13, e - 1, 14]); a.g(e, e + 6)
    gold(a, g + 7, 4); seen(a, i + 4 + w2 // 2, 4, prize); a.cand([[g + k, 11 - round(4 * .9 * min(k, 13 - k) / 6.5) - 1] for k in (2, 4, 9, 11)] + [[e + 2, 10], [e + 4, 10]]); a.c = e + 7
def whiteout(a):   # he sees no further than his mitts. Every lantern he wakes keeps a round of it clear for good; all four, and the storm blows away
    x = a.c; a.g(x, x + 14); p = x + 15; a.hazards.append([p, 13, p + 2, 14]); m = p + 3; pil = m + 27; w = 13; e = pil + 3 + w; a.g(m, pil + 2); a.g(e, e + 5); level(a, x, e + 5)
    toy(a, 'lamp', x + 10, g='w', fog=[-8, e - x - 10]); a.sol(m + 4, 9, m + 7, 11); toy(a, 'lamp', m + 5, 8, g='w')
    toy(a, 'lamp', m + 12, g='w', road=[2, 0, 14, -6, 2.4]); a.sol(pil, 6, pil + 2, 11); toy(a, 'lamp', pil + 1, 5, g='w', all=1, road=[2, 0, 1 + w, 6, 1.6])
    a.hazards.append([pil + 3, 13, e - 1, 14]); a.foe(x + 13); a.foe(m + 10); a.foe(m + 18); a.foe(m + 21)
    a.cand([[p + k, 9] for k in range(3)] + [[m + 5, 6], [m + 6, 6], [m + 16, 8], [m + 19, 5], [m + 22, 3]] + [[pil + 5 + 2 * k, 4 + k] for k in range(5)]); a.c = e + 6

# ---- 3 the chimneys
def chim(a, c, top, w=2, base=11, up=6, **o): a.sol(c, top, c + w - 1, base); toy(a, 'chim', c, top - 1, w=w, h=o.pop('show', base - top + 1), up=up, **o)   # its mouth is the top of row `top`
def puff(a):   # a chimney that puffs at the foot of a house too high to climb: stand on it, and up he goes
    x = a.c; a.g(x, x + 21); level(a, x, x + 21); chim(a, x + 6, 10, up=8); a.sol(x + 8, 4, x + 14, 11); a.sol(x + 15, 8, x + 17, 11)
    a.cand([[x + 6, 7], [x + 7, 5], [x + 6, 3], [x + 10, 3], [x + 12, 3], [x + 16, 7], [x + 19, 10]]); a.tile('gift', x + 12, 0, 'candle'); a.c += 22
def puffs(a, prize='heart'):   # three of them, each higher than the last: puff, over, puff, over. Nothing but snow under them
    x = a.c; a.g(x, x + 37); level(a, x, x + 37); chim(a, x + 4, 10, up=8); chim(a, x + 9, 5, up=8, ph=.66, show=7); chim(a, x + 14, 0, up=8, ph=.33, show=8); a.sol(x + 11, 8, x + 13, 11); a.sol(x + 16, 3, x + 18, 11); a.sol(x + 19, -5, x + 26, 11); a.sol(x + 27, 1, x + 29, 11); a.sol(x + 30, 7, x + 32, 11)
    a.foe(x + 12, r=7); a.foe(x + 24, r=-6); a.foe(x + 34); seen(a, x + 4, 0, prize)
    a.cand([[x + 6, 4], [x + 7, 3], [x + 11, -1], [x + 12, -2], [x + 16, -6], [x + 17, -7], [x + 21, -6], [x + 23, -6], [x + 28, 0], [x + 31, 6], [x + 35, 10]]); a.c += 38
def plug(a):   # two chimneys on one pipe, and a wall too high for either: stuff a present in the first, and the second one puffs for two. The golden cane is at the very top of that puff
    x = a.c; a.g(x, x + 27); level(a, x, x + 27); toy(a, 'chim', x + 7, 9, w=2, h=2, up=4, id='a', gift=-3); a.sol(x + 7, 10, x + 8, 11); chim(a, x + 13, 10, up=5, ph=.5, plug='a', big=17)
    a.sol(x + 15, 0, x + 21, 11); a.sol(x + 22, 5, x + 24, 11); gold(a, x + 14, -8); a.cand([[x + 13, 4], [x + 14, 2], [x + 13, 0], [x + 14, -2], [x + 17, -1], [x + 19, -1], [x + 23, 4], [x + 26, 9]]); a.c += 28

# ---- 4 the wrapper
def on_belt(a, c0, c1, spd): a.extra.setdefault('belts', []).append([c0, c1, 12, spd])
def wrapped(a):   # the wrapping machine: in goes Kinan, out comes a present. A belt carries him past the gang, through the door for presents only, to the big scissors
    x = a.c; a.g(x, x + 33); level(a, x, x + 33); toy(a, 'wrap', x + 5); on_belt(a, x + 11, x + 21, .8); toy(a, 'pdoor', x + 23, h=8); toy(a, 'snip', x + 28)
    for k in (13, 16, 19): a.foe(x + k)
    a.cand([[x + k, 10] for k in (12, 14, 16, 18, 20)] + [[x + 25, 10], [x + 26, 10], [x + 31, 10]]); a.c += 34
def claws(a, w=16):   # a claw that only picks up presents, over a pit nobody can jump
    x = a.c; g = x + 16; a.g(x, g - 1); level(a, x, g + w + 9); toy(a, 'wrap', x + 3); toy(a, 'claw', g - 3, to=w + 4, up=8); a.hazards.append([g, 13, g + w - 1, 14]); a.g(g + w, g + w + 9); toy(a, 'snip', g + w + 6)
    a.foe(x + 11); a.foe(g + w + 4); a.cand([[g + 1 + 2 * k, 6 + k % 2] for k in range(w // 2)]); a.c = g + w + 10
def surprise(a):   # a present in the middle of a whole gang: KICK! And who goes back to the tube finds where the lost presents went: the golden cane
    x = a.c; a.g(x, x + 37); level(a, x, x + 37); toy(a, 'tube', x + 3, up=11, dx=3, legs=[4, 9], cells=[[k, -11] for k in range(2, 10)])
    for k in range(6, 13): a.tile('shelf', x + k, 1)
    gold(a, x + 11, 0); a.cand([[x + 8, 0], [x + 9, 0], [x + 10, 0], [x + 17, 10], [x + 19, 10], [x + 33, 10], [x + 35, 10]]); toy(a, 'wrap', x + 9)
    for k in (18, 21, 24, 26, 28): a.foe(x + k)
    toy(a, 'snip', x + 32); a.c += 38

# ---- 6 the sleeper
def nap_dad(a):   # Dad asleep in his armchair, and three old boards in front of him: CREAK! One eye opens. Freeze!
    x = a.c; a.g(x, x + 27); level(a, x, x + 27); toy(a, 'nap', x + 16, who='dad', boards=[[-5, -3], [4, 5]], back=-9, to=11); a.cand([[x + 7, 10], [x + 9, 10], [x + 22, 10], [x + 24, 10]]); a.c += 28
def nap_mom(a, prize='heart'):   # Mom snores in turns: walk while it is loud, stand still while it is quiet. Two laundry baskets in the way
    x = a.c; a.g(x, x + 39); level(a, x, x + 39); toy(a, 'nap', x + 19, who='mom', snore=1, boards=[[-14, -8], [-5, 5], [8, 15]], back=-16, to=17)
    a.sol(x + 12, 10, x + 13, 11); a.sol(x + 25, 9, x + 26, 11); seen(a, x + 30, 7, prize); a.cand([[x + 6, 10], [x + 8, 10], [x + 10, 10], [x + 12, 8], [x + 13, 8], [x + 17, 10], [x + 21, 10], [x + 25, 7], [x + 26, 7], [x + 33, 10]]); a.c += 40
def nap_lamp(a):   # Mom is awake and reads, and her lamp shines down the hallway. A rubber duck makes her look the other way: run, and hide behind her chair until she looks back
    x = a.c; a.g(x, x + 41); level(a, x, x + 41); toy(a, 'nap', x + 20, who='mom', lamp=11, duck=-14, back=-15, to=13); gold(a, x + 27, 7)
    a.cand([[x + 11, 10], [x + 13, 10], [x + 15, 10], [x + 17, 10], [x + 24, 10], [x + 30, 10], [x + 35, 10], [x + 37, 10]]); a.c += 42
