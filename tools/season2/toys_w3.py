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
def mallow_river(a, n=10):           # 2: hot chocolate too wide to jump, and a marshmallow. What goes into hot chocolate?
    x = a.c; a.g(x, x + 11); pit(a, x + 12, x + 11 + n); a.g(x + 12 + n, x + 15 + n); put(a, 'mallow', x + 5, 12, x + 3, x + 14, x + 17)   # (it floats where a running jump comes down)
    a.cand([[x + 8, 10], [x + 9, 10], [x + 15, 8], [x + 17, 8], [x + 19, 9], [x + 13 + n, 10], [x + 14 + n, 10]])
    piece(a, 'mallow', x, 16 + n)
def mallow_tower(a):                # 3: one on a ledge, one right under it. Push: they stick, and the tower throws him twice as high
    x = a.c; a.g(x, x + 19); a.sol(x + 1, 10, x + 8, 11); put(a, 'mallow', x + 4, 10, x + 3, x + 10); put(a, 'mallow', x + 9, 12, x + 9, x + 9)
    sh(a, x + 11, x + 15, 0); gold(a, x + 13, -1); a.cand([[x + 3, 8], [x + 10, 6], [x + 10, 4], [x + 10, 2], [x + 12, -1], [x + 14, -1], [x + 15, 10], [x + 17, 10]]); a.foe(x + 15)
    piece(a, 'mallow', x, 20)

# ---- 15 THE ICE PALACE: the freeze pedal
def grip(a, x, y): a.__dict__.setdefault('grips', []).append([x, y])
def dry(a, key='ice'):              # after zone(): where he aims his hops, nobody slides (and no gust pushes)
    for x, y in getattr(a, 'grips', []): a.extra[key] = [p for c0, c1 in a.extra[key] for p in ([c0, min(c1, x - 1)], [max(c0, y + 1), c1]) if p[0] <= p[1]]
def pond(a, x, y): a.water.append([x, 12, y, 13]); put(a, 'pond', x, 12, y)
def ice_try(a):                     # 1: a pedal, a pond. Step on it: walk over. Step again: swim, there is candy down there
    x = a.c; a.g(x, x + 6); pond(a, x + 7, x + 16); a.g(x + 17, x + 20); put(a, 'pedal', x + 3, 12, x + 7, x + 16)
    a.cand([[x + 8, 10], [x + 10, 10], [x + 12, 10], [x + 14, 10], [x + 9, 13], [x + 11, 13], [x + 13, 13], [x + 15, 13]]); piece(a, 'freeze', x, 21)
def ice_fall(a):                    # 2: a wall nobody can jump, and a waterfall down its face: what if THAT were ice?
    x = a.c; a.g(x, x + 6); pond(a, x + 7, x + 12); a.g(x + 13, x + 24); a.sol(x + 13, 3, x + 16, 11); a.sol(x + 17, 6, x + 18, 11); a.sol(x + 19, 9, x + 20, 11)
    put(a, 'pedal', x + 3, 12, x + 7, x + 12); put(a, 'fall', x + 10, 12, 10)
    a.cand([[x + 10, 8], [x + 12, 5], [x + 14, 2], [x + 15, 2], [x + 17, 5], [x + 19, 8], [x + 22, 10], [x + 23, 10], [x + 8, 13], [x + 10, 13]]); a.foe(x + 22); grip(a, x, x + 24); piece(a, 'freeze', x, 25)
def ice_fish(a):                    # 3: they leap. Freeze them when they stand like stairs
    x = a.c; a.g(x, x + 6); pond(a, x + 7, x + 18); a.g(x + 19, x + 22); put(a, 'pedal', x + 4, 12, x + 7, x + 18)
    put(a, 'fish', x + 9, 12, 3.4, 230, 0.06); put(a, 'fish', x + 12, 12, 6.6, 230, 0); put(a, 'fish', x + 15, 12, 9.4, 230, 0.96)
    sh(a, x + 17, x + 21, 0); gold(a, x + 19, -1); a.cand([[x + 9, 7], [x + 12, 4], [x + 15, 1], [x + 18, -1], [x + 20, -1], [x + 20, 10], [x + 9, 13], [x + 11, 13], [x + 13, 13], [x + 15, 13]]); grip(a, x, x + 22); piece(a, 'freeze', x, 23)

# ---- 16 THE HUMBUG: SHHH! The burrow folk are asleep
def low(a, c, col='gold'): put(a, 'bell', c, 11, col, 8)      # in the way: hop over it
def high(a, c, r=8, col='gold'): put(a, 'bell', c, r, col, 4)  # over his head: do not jump here
def hush_try(a):                    # 1: walk, do not jump; hop, do not walk. Too loud: slippers, but they only tickle
    x = a.c; a.g(x, x + 27); put(a, 'hush', x + 2, 12, x + 26, 'soft'); put(a, 'snore', x + 9, 12); put(a, 'snore', x + 20, 12)
    high(a, x + 5); high(a, x + 7); low(a, x + 13); high(a, x + 17); high(a, x + 19, 7); low(a, x + 24)
    a.cand([[x + 4, 11], [x + 6, 11], [x + 8, 11], [x + 11, 9], [x + 13, 8], [x + 15, 9], [x + 17, 11], [x + 19, 11], [x + 22, 9], [x + 24, 8]]); piece(a, 'hush', x, 28)
def door(a, c, col): a.sol(c - 1, 4, c + 1, 9); put(a, 'bell', c, 10, col, 0.6)
def hush_socks(a):                  # 2: bells in the doorways, no way round. A red sock, a blue sock, on the line... and now the slippers count
    x = a.c; a.g(x, x + 31); put(a, 'hush', x + 2, 12, x + 30); put(a, 'snore', x + 11, 12); put(a, 'snore', x + 20, 12); put(a, 'snore', x + 28, 12)
    door(a, x + 15, 'red'); door(a, x + 24, 'blue'); low(a, x + 19)
    put(a, 'sock', x + 4, 9, 'red', x + 15); put(a, 'sock', x + 8, 8, 'blue', x + 24); a.cand([[x + 6, 11], [x + 13, 11], [x + 15, 11], [x + 17, 9], [x + 19, 8], [x + 21, 9], [x + 24, 11], [x + 26, 11]]); piece(a, 'hush', x, 32)
def hush_loud(a):                   # 3: this one lies in the way, and he sleeps like a rock. NOW be loud! (and look back up on the roof)
    x = a.c; a.g(x, x + 31); a.sol(x + 12, 5, x + 22, 8); put(a, 'hush', x + 2, 12, x + 15, 'loud'); put(a, 'snore', x + 14, 12, 2, 4)
    high(a, x + 4); high(a, x + 7, 7); high(a, x + 10)
    sh(a, x + 24, x + 26, 9); sh(a, x + 23, x + 24, 7); gold(a, x + 13, 4); a.cand([[x + 15, 4], [x + 17, 4], [x + 19, 4], [x + 21, 4], [x + 20, 11], [x + 22, 11], [x + 25, 8], [x + 28, 10]]); a.foe(x + 28); piece(a, 'hush', x, 32)

# ---- 18 THE BLIZZARD WIZARD: his stray spells, a mirror on a sled, frozen things on chains
def cube(a, c, r, what, *q): put(a, 'cube', c, r, what, *q)       # (row = the top of the cube; the floor is row 12)
def spell_try(a):                   # 1: the first spell shows it by itself: into the mirror, up, and out falls a sock. Push the mirror: a heart
    x = a.c; a.g(x, x + 25); put(a, 'mirror', x + 7, 12, x + 5, x + 17); put(a, 'wand', x + 23, 12, x + 1)
    cube(a, x + 7, 6, 'sock', 0, 0, 6); cube(a, x + 13, 6, 'heart', 0, 0, 6)
    a.cand([[x + 4, 9], [x + 7, 8], [x + 10, 9], [x + 13, 9], [x + 16, 9], [x + 18, 9]]); a.foe(x + 19); grip(a, x, x + 25); piece(a, 'spell', x, 26)
def spell_wall(a):                  # 2: a wall of ice nobody can jump. One cube is a load of snowballs, one is a balloon duck: choose, and stand clear
    x = a.c; a.g(x, x + 29); put(a, 'mirror', x + 4, 12, x + 3, x + 13); put(a, 'wand', x + 17, 12, x + 1)
    cube(a, x + 7, 7, 'snow', 0, 0, 5); cube(a, x + 12, 7, 'duck', 7, 7, 5, 1)
    a.sol(x + 20, 6, x + 22, 11); a.sol(x + 23, 8, x + 24, 11); a.sol(x + 25, 10, x + 26, 11)
    a.cand([[x + 12, 9], [x + 12, 4], [x + 16, 3], [x + 18, 3], [x + 21, 5], [x + 24, 7], [x + 26, 9]]); grip(a, x, x + 29); piece(a, 'spell', x, 30)
def spell_cage(a):                  # 3: the golden one is in a cage of ice. A duck to get up there, and a second mirror to get the SPELL up there
    x = a.c; a.g(x, x + 27); put(a, 'mirror', x + 4, 12, x + 3, x + 14); put(a, 'wand', x + 25, 12, x + 1)
    cube(a, x + 7, 7, 'duck', 4, 7, 5); put(a, 'turn', x + 13, 3, x + 20); sh(a, x + 14, x + 21, 5); put(a, 'cage', x + 17, 2, 3, 3); gold(a, x + 18, 4)
    a.cand([[x + 7, 9], [x + 7, 4], [x + 11, 3], [x + 15, 4], [x + 21, 4], [x + 16, 10], [x + 20, 10]]); a.foe(x + 23); grip(a, x, x + 27); piece(a, 'spell', x, 28)

# ---- 17 BLIZZARD MOUNTAIN: his scarf is a kite
def kite_try(a):                    # 1: the mountain breathes. Jump and hold: up he goes, candy all the way; let go: down again. Soft snow below
    x = a.c; a.g(x, x + 21); put(a, 'kite', x + 2, 12, x + 19, [[x + 5, x + 10, 7]], 1); sh(a, x + 12, x + 17, 6)
    a.cand([[x + 6, 9], [x + 8, 8], [x + 7, 6], [x + 9, 5], [x + 13, 5], [x + 14, 5], [x + 15, 5], [x + 16, 5]]); grip(a, x, x + 21); piece(a, 'kite', x, 22)
def kite_gorge(a):                  # 2: far too wide to jump. The wind in the middle takes a breath now and then: look at the ribbon
    x = a.c; a.g(x, x + 5); pit(a, x + 6, x + 20); a.g(x + 21, x + 25); put(a, 'kite', x + 2, 12, x + 23, [[x + 10, x + 16, 6, 210, 60]])
    a.cand([[x + 8, 8], [x + 11, 7], [x + 13, 5], [x + 15, 6], [x + 18, 8], [x + 22, 10], [x + 23, 10]]); grip(a, x, x + 25); piece(a, 'kite', x, 26)
def kite_wall(a):                   # 3: ice hangs from above. Up is not the way in: let go, sink under it, and hold again on the other side
    x = a.c; a.g(x, x + 25); a.sol(x + 11, 0, x + 12, 7); put(a, 'kite', x + 2, 12, x + 23, [[x + 4, x + 9, 8], [x + 13, x + 17, 11]])
    sh(a, x + 18, x + 22, 3); gold(a, x + 20, 2); a.cand([[x + 6, 8], [x + 7, 5], [x + 9, 4], [x + 12, 9], [x + 15, 6], [x + 15, 4], [x + 22, 2], [x + 21, 10]]); grip(a, x, x + 25); piece(a, 'kite', x, 26)

# ---- 13 THE BIG WINTER FESTIVAL: the strongman bell
def strong_try(a):                  # 1: a plate, a pole, a bell. Any good jump rings it: a heart
    x = a.c; a.g(x, x + 13); put(a, 'strong', x + 4, 12, 6, 3, 'gift'); a.cand([[x + 5, 9], [x + 5, 7], [x + 10, 10], [x + 11, 10]]); a.foe(x + 11); piece(a, 'strong', x, 14)
def strong_ride(a):                 # 2: the bell starts the carousel, and the carousel is the only way over the hot chocolate
    x = a.c; a.g(x, x + 10); pit(a, x + 11, x + 24); a.g(x + 25, x + 28); put(a, 'strong', x + 3, 12, 6, 3, 'ride'); put(a, 'horses', x + 17, 12, 5.4, 4)
    a.cand([[x + 4, 9], [x + 13, 7], [x + 16, 7], [x + 19, 7], [x + 22, 7], [x + 26, 10], [x + 27, 10]]); piece(a, 'strong', x, 29)
def strong_case(a):                 # 3: this bell hangs higher than he can jump. The farther he falls, the harder he hits: up the steps, and down on the plate
    x = a.c; a.g(x, x + 24); put(a, 'glass', x + 20, 12, 3, 2); gold(a, x + 21, 11); put(a, 'strong', x + 12, 12, 9, 7, 'case')
    sh(a, x + 1, x + 4, 9); sh(a, x + 4, x + 7, 6); sh(a, x + 7, x + 10, 4); a.cand([[x + 3, 8], [x + 6, 5], [x + 8, 3], [x + 9, 3], [x + 12, 4], [x + 12, 7]]); piece(a, 'strong', x, 25)
