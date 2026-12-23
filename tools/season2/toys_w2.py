"""TOYS OF CHRISTMAS WORLD 2 (2026-12-23): one toy to a level, used three times (index.html TOYS OF CHRISTMAS WORLD 2).
Rows are as on the flat floor (12); the toy stretches stay level (shapes.level), some at height 0 (flat0: a valley you can climb out of)."""
import shapes
# How often each shape had been used before level 7 and before level 13 when World 2 still had its towers and tunnels: the other
# worlds keep the shapes they were tested with, whatever this one takes out (xmas.py calls keep() at both places).
SHAPES_AT = {'W2': ({'highblock1': 2, 'stairs1': 2, 'shelves1': 2, 'tunnel1': 2, 'tunnel0': 2, 'tower1': 2, 'spring1': 1, 'stairs2': 2, 'highblock2': 2, 'shelves2': 2, 'tunnel2': 2, 'spring2': 2, 'highblock3': 2, 'tower3': 2, 'stairs3': 2, 'tunnel3': 2, 'tower2': 1, 'stairs0': 2, 'highblock0': 2, 'snowblocks': 1, 'table': 1, 'shelves3': 1, 'spring0': 1, 'airduct': 1}, {'door1-2': 2, 'door0-1': 1}),
             'W3': ({'highblock1': 2, 'stairs1': 2, 'shelves1': 2, 'tunnel1': 2, 'tunnel0': 2, 'tower1': 2, 'spring1': 2, 'stairs2': 2, 'highblock2': 2, 'shelves2': 2, 'tunnel2': 2, 'spring2': 2, 'highblock3': 2, 'tower3': 2, 'stairs3': 2, 'tunnel3': 2, 'tower2': 1, 'stairs0': 2, 'highblock0': 2, 'snowblocks': 1, 'table': 1, 'shelves3': 1, 'spring0': 1, 'airduct': 1, 'boxes': 1, 'couch': 1, 'bookcase': 1, 'bunkbed': 1, 'bed': 1, 'boxfort': 1, 'igloo': 1, 'gatehouse': 1, 'thinice': 1, 'benches': 1, 'waferhook': 1, 'cookiehouse': 1, 'wafers': 1, 'gable': 1, 'waferroll': 1, 'cake': 1, 'canes': 1, 'canearches': 1, 'cloudhops': 1, 'highcloud': 2, 'cloudhole': 2, 'driftcloud': 1, 'puffs': 1}, {'door1-2': 2, 'door0-1': 4, 'sky': 4})}
def keep(w, top):
    for d, was in zip((shapes.COUNT, top), SHAPES_AT[w]): d.clear(); d.update(was)
def toy(act, kind, col, /, **q):
    """a.extra['toys2']: [kind, the column whose height it goes up with, 0, {what the toy needs}]"""
    act.extra.setdefault('toys2', []).append([kind, col, 0, q]); lr = act.__dict__.setdefault('level_rows', [])
    if not any(r[0] == 'toys2' for r in lr): lr.append(('toys2', 1, [2]))
def flat(a, x0, x1): a.__dict__.setdefault('flat0', []).append([x0, x1])
def pit(a, x0, x1, soft=False): a.hazards.append([x0, 13, x1, 14] + (['soft'] if soft else []))
def seen(a, c, r, prize): a.tile('gift', c, r, prize); a.secrets.append({'kind': 'visible', 'col': c, 'row': r, 'prize': prize})
def gold(a, c, r): a.golden = {'col': c, 'row': r}; a.secrets.append({'kind': 'hidden', 'col': c, 'row': r, 'prize': 'GOLDEN CANDLE'})

def stop(a, c): a.sol(c, 11, c, 11)   # a low step: no monster walks in among a toy's jumps

HOPS = ('jumpgift', 'coal')
def calm(L):   # fair monsters: nobody hops into a toy while he uses it, and nobody stands where a cable or a STAY LOW sign takes his way out away
    walker = next(k for k in L.W['walk'] if k not in HOPS)
    for a in L.acts:
        cars, signs = a.extra.get('trainCars', []), [s[0] for s in a.extra.get('signs', [])]
        for f in a.foes:
            if f[2] in HOPS and (any(t[1] - 12 <= f[0] <= t[3].get('end', t[1]) + 12 for t in a.extra.get('toys2', [])) or any(0 <= f[0] - c0 <= 5 for c0, _ in cars)): f[2] = walker
            if any(abs(f[0] - s) <= 3 for s in signs):
                if f[2] in L.W['fly']: f[1] -= 4; continue   # (up out of the jump he has to make there)
                if f[2] in HOPS: f[2] = walker
                c0, c1 = next(c for c in cars if c[0] <= f[0] <= c[1]); full = [r for r in a.solid if r[3] >= 0]
                free = [c for c in range(c0 + 3, c1 - 2) if all(abs(c - s) >= 5 for s in signs) and all(g is f or abs(g[0] - c) >= 3 for g in a.foes) and not any(r[0] - 1 <= c <= r[2] + 1 for r in full)]
                if free: f[0] = min(free, key=lambda c: (abs(c - f[0]), c))

# ---- 11: a cloud he kicks through the sky
def cloud_wall(a):      # 1: a valley (nothing in it hurts) and a cliff too high to jump: push the cloud over to it, and up
    x = a.c; a.g(x, x + 6); a.g(x + 18, x + 30); a.sol(x + 18, 7, x + 23, 11); a.sol(x + 24, 9, x + 26, 11)
    toy(a, 'cloud', x, c=x + 8, r=10, w=3, a=x + 7, b=x + 17, end=x + 19)
    a.cand([[x + 9, 8], [x + 12, 8], [x + 15, 8], [x + 19, 6], [x + 21, 6], [x + 25, 8], [x + 10, 13], [x + 13, 13]]); a.foe(x + 22, r=6); flat(a, x, x + 27); a.c += 31
def cloud_boat(a, prize='heart'):   # 2: a pit eighteen wide: the cloud gets smaller with every kick. A gift hangs half way
    x = a.c; a.g(x, x + 5); pit(a, x + 6, x + 23); a.g(x + 24, x + 31); stop(a, x + 1); stop(a, x + 29)
    toy(a, 'cloud', x, c=x + 6, r=12, w=4, a=x + 6, b=x + 23, max=4, end=x + 25)
    a.cand([[x + 8, 10], [x + 11, 9], [x + 13, 9], [x + 18, 9], [x + 21, 10]]); seen(a, x + 15, 7, prize); flat(a, x, x + 27); a.c += 32
def cloud_rain(a):      # 3: a grey cloud, a sunbeam, a thirsty flower: rain in the sun is a rainbow to walk on, rain on the flower makes it grow
    x = a.c; a.g(x, x + 18); pit(a, x + 19, x + 35); a.g(x + 36, x + 42); stop(a, x); stop(a, x + 40)
    toy(a, 'cloud', x, c=x + 7, r=10, w=3, a=x + 1, b=x + 15, rain=1, sun=[x + 12, x + 14], bow=[x + 19, x + 35, 46], pot=[x + 3, 6], end=x + 37)
    a.cand([[x + 21, 9], [x + 24, 7], [x + 27, 7], [x + 30, 7], [x + 33, 9], [x + 9, 11]]); gold(a, x + 3, 2); flat(a, x, x + 38); a.c += 43

# ---- 7: a remote-control truck
def truck_fort(a):      # 1: bonk the remote: the truck knocks the tower of presents over
    x = a.c; a.g(x, x + 27); stop(a, x); stop(a, x + 26)
    toy(a, 'truck', x, a=x + 8, b=x + 20, remotes=[[x + 4, 8]], fort=[x + 16, x + 17, 2], end=x + 19)
    a.cand([[x + 16, 11], [x + 17, 11], [x + 16, 9], [x + 17, 9], [x + 10, 9], [x + 12, 9]]); flat(a, x, x + 25); a.c += 28
def truck_ride(a):      # 2: hop on before it goes: over the laundry, and over a chair on the way. The golden cane is for who stays on the chair
    x = a.c; a.g(x, x + 12); pit(a, x + 13, x + 33); a.g(x + 34, x + 42); stop(a, x); stop(a, x + 41)
    toy(a, 'truck', x, a=x + 7, b=x + 35, remotes=[[x + 3, 8]], pits=[[x + 13, x + 33]], seat=[x + 21, x + 25, 10], end=x + 36)
    a.cand([[x + 15, 9], [x + 18, 9], [x + 22, 8], [x + 24, 8], [x + 28, 9], [x + 31, 9]]); a.sol(x + 21, 10, x + 25, 10); gold(a, x + 23, 6); flat(a, x, x + 41); a.c += 43
def truck_couch(a):     # 3: the button is behind the armchair, where only the truck fits. And something is in its way
    x = a.c; a.g(x, x + 34); stop(a, x); stop(a, x + 33)
    toy(a, 'truck', x, a=x + 7, b=x + 23, remotes=[[x + 3, 8]], box=x + 14, couch=[x + 17, x + 21, 3, x + 27], end=x + 24)
    a.cand([[x + 11, 10], [x + 18, 11], [x + 19, 11], [x + 20, 11], [x + 29, 10], [x + 30, 9], [x + 31, 10]]); flat(a, x, x + 33); a.c += 35

# ---- 12: the red nose: what it shines on is there
def lamp_blink(a):      # 1: it blinks: hop over while it is red. Nothing below hurts
    x = a.c; a.g(x, x + 6); pit(a, x + 7, x + 21, soft=True); a.g(x + 22, x + 28); a.sol(x + 13, 12, x + 15, 12); stop(a, x); stop(a, x + 27)
    toy(a, 'lamp', x, mode='blink', on=130, off=70, lamp=[x + 14, 7], foot=12, pads=[[x + 8, x + 11, 12, 0], [x + 17, x + 20, 12, 0]], rest=[[x + 13, x + 15, 12]], **{'from': x + 2, 'end': x + 23})
    a.cand([[x + 9, 10], [x + 10, 10], [x + 13, 9], [x + 15, 9], [x + 18, 10], [x + 19, 10]]); flat(a, x, x + 26); a.c += 29
def lamp_sweep(a):      # 2: the light walks over a pit 22 wide, and the floor walks with it. One little cloud to rest on
    x = a.c; a.g(x, x + 11); stop(a, x); x += 4; pit(a, x + 8, x + 29); a.g(x + 30, x + 37); a.sol(x + 18, 11, x + 19, 12); stop(a, x + 36)
    toy(a, 'lamp', x, mode='sweep', win=8, c0=x + 8, c1=x + 29, lamp=[x + 18, 2], pads=[], rest=[[x + 18, x + 19, 11]], **{'from': x - 3, 'end': x + 31})
    a.cand([[x + 10, 10], [x + 13, 10], [x + 16, 9], [x + 21, 9], [x + 24, 10], [x + 27, 10]]); flat(a, x - 4, x + 35); a.c += 42
def lamp_turn(a):       # 3: he turns it himself, and it stays where he points it. Two of them; both together show the way up to the golden cane
    x = a.c; a.g(x, x + 7); pit(a, x + 8, x + 19); a.g(x + 20, x + 26); pit(a, x + 27, x + 38); a.g(x + 39, x + 46); stop(a, x); stop(a, x + 45)
    toy(a, 'lamp', x, mode='turn', lamp=[x + 5, 9], want=1, pads=[[x + 1, x + 3, 9, 0], [x + 8, x + 19, 12, 1], [x + 8, x + 10, 9, 2], [x + 12, x + 14, 7, 2]], **{'from': x + 2, 'end': x + 21})
    toy(a, 'lamp', x, mode='turn', lamp=[x + 23, 9], want=1, face0=-1, face2=-1, pads=[[x + 21, x + 22, 9, 0], [x + 27, x + 38, 12, 1], [x + 16, x + 18, 5, 2]], **{'from': x + 20, 'end': x + 40})
    a.cand([[x + 1, 7], [x + 2, 7], [x + 10, 10], [x + 17, 10], [x + 21, 7], [x + 29, 10], [x + 36, 10], [x + 13, 5]]); gold(a, x + 17, 2); flat(a, x, x + 44); a.c += 47

# ---- 10: the town is made of cookie, and a kick is a bite
def cookie_wall(a):     # 1: a cookie house across the road: eat a way through. There are candy canes baked into it
    x = a.c; a.g(x, x + 15); stop(a, x)
    toy(a, 'cookie', x, rects=[[x + 7, x + 11, 3, 11]], roof=1, end=x + 12)
    a.cand([[x + 4, 10], [x + 8, 11], [x + 9, 11], [x + 10, 11], [x + 9, 10], [x + 14, 10]]); flat(a, x, x + 14); a.c += 16
def cookie_tower(a):    # 2: two bites at its foot, and the tower is a bridge over the cocoa. It gets soggy: go!
    x = a.c; a.g(x, x + 9); pit(a, x + 10, x + 21); a.g(x + 22, x + 28); stop(a, x); stop(a, x + 27)
    toy(a, 'tower', x, c0=x + 8, r0=0, end=x + 22)
    a.cand([[x + 4, 10], [x + 6, 10], [x + 12, 10], [x + 14, 10], [x + 16, 9], [x + 18, 10], [x + 20, 10]]); flat(a, x, x + 26); a.c += 29
def cookie_house(a):    # (the golden cane behind a sugar window, too high to jump to: eat yourself a STEP)
    x = a.c; a.g(x, x + 18); stop(a, x)
    toy(a, 'cookie', x, rects=[[x + 6, x + 14, 2, 11]], roof=1, win=[x + 11, 5], step=[x + 8, x + 9, 9], end=x + 15)
    a.cand([[x + 3, 10], [x + 8, 11], [x + 12, 11], [x + 17, 10]]); gold(a, x + 11, 5); flat(a, x, x + 17); a.c += 19
def cube_river(a):      # 3: a sugar cube on a cookie shelf: eat the shelf, ride the cube, eat the way free in the middle, before it has melted
    x = a.c; a.g(x, x + 9); pit(a, x + 10, x + 34); a.g(x + 35, x + 42); stop(a, x); stop(a, x + 41)
    toy(a, 'cookie', x, rects=[[x + 19, x + 19, 3, 11]], end=x + 20)
    toy(a, 'cookie', x, rects=[[x + 27, x + 27, 3, 11]], end=x + 28)
    toy(a, 'cube', x, post=[x + 7, x + 8, 3], x0=x + 10, x1=x + 34, end=x + 35)
    a.cand([[x + 4, 10], [x + 14, 9], [x + 17, 10], [x + 19, 11], [x + 23, 9], [x + 27, 11], [x + 30, 9], [x + 33, 10]]); flat(a, x, x + 40); a.c += 43

# ---- 8: curling stones on the ice
def stone_net(a):       # 1: kick it into the net: the light goes on, the boards go up
    x = a.c; a.g(x, x + 26); stop(a, x); stop(a, x + 25)
    toy(a, 'stone', x, stones=[x + 7], net=x + 17, gate=x + 21, end=x + 22)
    a.cand([[x + 4, 10], [x + 9, 11], [x + 11, 11], [x + 13, 11], [x + 23, 10]]); flat(a, x, x + 24); a.c += 27
def stone_pins(a):      # 2: penguins on each other's heads: STRIKE! (and it comes back: mind your feet)
    x = a.c; a.g(x, x + 24); stop(a, x); stop(a, x + 23)
    toy(a, 'stone', x, stones=[x + 6], pins=[x + 14, x + 16, 6], end=x + 17)
    a.cand([[x + 4, 10], [x + 9, 10], [x + 11, 10], [x + 14, 11], [x + 15, 11], [x + 16, 11], [x + 15, 9], [x + 20, 10]]); flat(a, x, x + 22); a.c += 25
def stone_crack(a):     # 3: the first one drops into the crack and closes it, the next one slides over it into the net. To the LEFT there is a bell...
    x = a.c; a.g(x, x + 17); pit(a, x + 18, x + 19); a.g(x + 20, x + 34); stop(a, x); stop(a, x + 33)
    toy(a, 'stone', x, stones=[x + 9, x + 12], net=x + 24, gate=x + 28, crack=[x + 18, x + 19], bell=x + 1, board=[x + 4, x + 7, 9], end=x + 30)
    a.cand([[x + 14, 10], [x + 16, 10], [x + 18, 9], [x + 19, 9], [x + 22, 10], [x + 31, 10]]); gold(a, x + 5, 5); flat(a, x, x + 32); a.c += 35

# ---- 9: the train roofs are the toy already; a loose wagon between two cars, and what the slabs over the roofs hang from
def wagon(a):           # a gap seventeen wide: kick the coupling, the wagon rolls up; kick again on its roof, and it takes him over
    x = a.c; a.g(x, x + 5); stop(a, x); w = x + 6; a.hazards.append([w, 13, w + 16, 14])
    toy(a, 'cart', x, lever=x + 4, x0=w, x1=w + 16, w=8)
    a.cand([[x + 2, 10], [w + 2, 10], [w + 5, 9], [w + 8, 9], [w + 11, 9], [w + 14, 10]]); a.c += 23
def mountain(a, c0, c1): toy(a, 'tunnel', c0, c0=c0, c1=c1, r=7)
def gantry(a, x): toy(a, 'gantry', x, c0=x + 5, c1=x + 9, r0=4, r1=5)   # (the ledge of shapes.spring1)
