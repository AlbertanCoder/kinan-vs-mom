"""The castles' towers and the forts' yards of Worlds 12 to 15 (2026-12-25, Shad: "make the bosses of the late worlds their own"). Until then all four towers
were lvgen.shaft (the same six floors and ladders) and all four yards lvgen.arena (the same shelves and holes). Now each is built round its own fight
(index.html, THE BOSSES OF WORLDS 12 TO 15), and each tower goes up its own way, with the move of its world:
  frog()      12  slabs with a crawl under a low beam, broken ledges, vines at changing ends; at the top the flooded hall with its lily pads
  samurai()   13  ropes that hang down through the floors (climb, swing, let go) and a long row of monkey bars; at the top one smooth hall
  iguana()    14  ledge over ledge, every other hop to the other side, and walls of boards to kick through; the lava rests, glows and surges; at the top the four vents
  gargoyle()  15  up in three long flights on the wind, nine rows each, from one end to the other; at the top two perches and two winds
A tower: 28 columns between two walls, the top floor at row S; s2boss.lb holds what the fight needs (columns of the act)."""
from lvgen import GROUND
def tower(a, look, summit, lb, S=-24, spd=None, after=None, gate=24):
    x = a.c; w = 28; a.route.append(['shaft', x, [look, summit, 5, w], {}]); a.g(x, x + w + 3); L0, R0 = x + 1, x + w
    a.sol(x, S - 10, x, 8); a.sol(x + w + 1, S - 10, x + w + 1, 11); a.sol(x, S - 10, x + w + 1, S - 10)
    a.boss = {'kind': 'rise', 'look': look, 'col0': L0, 'col1': R0, 'startCol': L0 + 2, 'stopRow': S + 5, 'summitRow': S, 'spd': spd, 'summit': summit, 'crab': [L0 + 1, R0 - 5], 'gateCol': L0 + gate, 'lb': lb}
    if after: a.boss['after'] = after
    a.cps = [[2, GROUND]]; a.goal = {'col': R0 - 1, 'row': S - 1}; a.summit = S; a.c = x + w + 4
    return L0
def shelf(a, L0, k0, k1, r):
    for k in range(k0, k1 + 1): a.tile('shelf', L0 + k, r)
def canes(a, L0, cells): a.cand([[L0 + k, r] for k, r in cells])

def frog(a, spd, after):
    S = -24; L0 = tower(a, 'flood', 'frog', None, S, spd, after); sol = lambda k0, r0, k1, r1: a.sol(L0 + k0, r0, L0 + k1, r1)
    # floor 1: a stone slab, its opening on the right (the vine); a beam so low that he crawls under it
    sol(0, 6, 22, 6); shelf(a, L0, 23, 27, 6); a.vines.append([L0 + 25, 6, 11]); sol(9, 1, 14, 4)
    # up the steps in the left corner to floor 2, the other way round, with two beams
    shelf(a, L0, 0, 3, 3); shelf(a, L0, 0, 4, 0); sol(5, 0, 27, 0); sol(10, -5, 13, -2); sol(18, -5, 21, -2)
    # floor 3: broken, ledge by ledge over the flood
    a.vines.append([L0 + 25, -6, -1]); shelf(a, L0, 22, 27, -6); shelf(a, L0, 16, 19, -6); shelf(a, L0, 10, 13, -6); shelf(a, L0, 0, 7, -6)
    # floor 4: the longest crawl
    shelf(a, L0, 0, 3, -9); shelf(a, L0, 0, 4, -12); sol(5, -12, 27, -12); sol(9, -17, 17, -14)
    a.ladders.append([L0 + 25, -18, -13]); shelf(a, L0, 0, 27, -18)
    # the flooded hall: two stone banks, the water between them, its floor
    a.ladders.append([L0 + 1, S, -19]); shelf(a, L0, 0, 2, S); sol(3, S, 3, S + 3); sol(4, S + 3, 19, S + 3); sol(20, S, 27, S + 3)
    a.boss['lb'] = {'water': [L0 + 4, L0 + 19], 'pads': 4, 'hatch': [L0, L0 + 2]}
    canes(a, L0, [(18, 11), (10, 5), (12, 5), (14, 5), (25, 8), (1, 2), (11, -1), (13, -1), (19, -1), (21, -1), (25, -4), (17, -7), (11, -7), (5, -7), (10, -13), (12, -13), (14, -13), (16, -13), (12, -19), (16, -19)])
    a.foe(L0 + 16, r=3, fly=True); a.foe(L0 + 9, r=-10, fly=True)

def samurai(a, spd, after):
    S = -24; L0 = tower(a, 'glitch', 'samurai', {'hatch': None}, S, spd, after)
    # floor 1, and a rope that hangs down through the hole in floor 2: climb it, swing, let go
    shelf(a, L0, 0, 27, 6); a.ladders.append([L0 + 25, 6, 11]); shelf(a, L0, 0, 9, 0); shelf(a, L0, 17, 27, 0); a.l_ropes.append([L0 + 13, -5, 10])
    # floor 3: two landings, and the monkey bars between them
    a.ladders.append([L0 + 2, -6, -1]); shelf(a, L0, 0, 6, -6); shelf(a, L0, 21, 27, -6); a.l_bars.append([L0 + 5, L0 + 22, -10])
    # up the steps on the right to floor 4, the second rope up to floor 5
    shelf(a, L0, 24, 27, -9); shelf(a, L0, 0, 23, -12); shelf(a, L0, 0, 9, -18); shelf(a, L0, 17, 27, -18); a.l_ropes.append([L0 + 13, -23, 10])
    # the top hall: one smooth floor
    a.ladders.append([L0 + 1, S, -19]); shelf(a, L0, 0, 2, S); a.sol(L0 + 3, S, L0 + 27, S)
    a.boss['lb'] = {'hatch': [L0, L0 + 2]}
    canes(a, L0, [(6, 11), (14, 11), (19, 5), (13, 1), (13, -2), (5, -1), (22, -1), (24, -1), (9, -7), (12, -7), (15, -7), (18, -7), (25, -10), (18, -13), (8, -13), (13, -16), (13, -20), (22, -19), (24, -19), (5, -19)])
    a.foe(L0 + 20, r=3, fly=True); a.foe(L0 + 5, r=-15, fly=True)

def iguana(a, spd, after):
    S = -24; L0 = tower(a, 'lava', 'iguana', {'hatch': None}, S, spd, after); sol = lambda k0, r0, k1, r1: a.sol(L0 + k0, r0, L0 + k1, r1)
    def boards(k, r):   # a wall over floor r with a door of boards in it: he kicks it in
        sol(k, r - 6, k + 1, r - 5)
        for c in (k, k + 1):
            for q in range(r - 4, r): a.tile('board', L0 + c, q)
    # hops from side to side, three rows at a time, up to floor 1
    shelf(a, L0, 15, 20, 9); shelf(a, L0, 22, 27, 6); shelf(a, L0, 7, 13, 6); shelf(a, L0, 15, 20, 3); shelf(a, L0, 0, 27, 0)
    # floor 1: boards to the left half, hops up it; floor 2: boards to the right half
    boards(13, 0); shelf(a, L0, 0, 5, -3); shelf(a, L0, 0, 12, -6); shelf(a, L0, 15, 27, -6)
    boards(13, -6); shelf(a, L0, 22, 27, -9); shelf(a, L0, 0, 12, -12); shelf(a, L0, 15, 27, -12)
    # floor 3 to 4: hops back over
    shelf(a, L0, 14, 19, -15); shelf(a, L0, 0, 27, -18); shelf(a, L0, 5, 10, -21)
    # the crater hall
    a.ladders.append([L0 + 1, S, -19]); shelf(a, L0, 0, 2, S); sol(3, S, 27, S)
    a.boss['lb'] = {'hatch': [L0, L0 + 2], 'surge': True}
    canes(a, L0, [(14, 11), (17, 8), (24, 5), (10, 5), (17, 2), (22, -1), (24, -1), (9, -1), (3, -4), (8, -7), (17, -7), (24, -10), (20, -13), (16, -16), (9, -13), (12, -19), (15, -19), (7, -22), (21, -19)])
    a.foe(L0 + 11, r=-15, fly=True)

def gargoyle(a, spd, after):
    S = -24; L0 = tower(a, 'glitch', 'gargoyle', {'hatch': None}, S, spd, after); wind = lambda k, r0, r1: a.updrafts.append([L0 + k, r0, L0 + k + 3, r1])
    # three floors nine rows apart: the wind goes up THROUGH the planks, so letting go never costs more than half a flight (a landing halfway up in each wind)
    shelf(a, L0, 0, 27, 3); shelf(a, L0, 0, 27, -6); shelf(a, L0, 0, 27, -15)
    wind(20, -1, 11); shelf(a, L0, 20, 23, 7); wind(3, -10, 2); shelf(a, L0, 3, 6, -2); wind(21, -19, -7); shelf(a, L0, 21, 24, -11)
    # the portal's hall: two winds between the two perches
    a.ladders.append([L0 + 1, S, -16]); shelf(a, L0, 0, 2, S); a.sol(L0 + 3, S, L0 + 27, S); a.updrafts.append([L0 + 4, S - 9, L0 + 6, S - 1]); a.updrafts.append([L0 + 17, S - 9, L0 + 19, S - 1])
    a.boss['lb'] = {'hatch': [L0, L0 + 2]}
    canes(a, L0, [(8, 11), (15, 7), (21, 8), (22, 5), (21, 2), (12, 2), (10, 2), (4, 0), (5, -3), (4, -7), (14, -7), (16, -7), (18, -7), (22, -10), (23, -13), (22, -16), (12, -16), (10, -16), (6, -16), (1, -20)])
    a.foe(L0 + 13, r=-9, fly=True); a.foe(L0 + 12, r=-19, fly=True)


# ---- the forts: a courtyard between two gates, 25 columns wide, so that all of it is in the picture. What stands in it is the fight's own (index.html, LB) ----
def court(a, look, width=30, cols=25, canals=()):
    """canals: [k0, k1] of the yard's columns that lie one row deeper"""
    a.route.append(['arena', a.c, [look], {}])
    x = a.c; c0 = x + 3; at = x
    for k0, k1 in canals: a.g(at, c0 + k0); a.sol(c0 + 1 + k0, 13, c0 + 1 + k1, 13); at = c0 + 2 + k1
    a.g(at, x + width + 3)
    a.boss = {'kind': 'late', 'look': look, 'col0': c0, 'col1': c0 + cols + 1, 'rowTop': 1}
    a.cps = [[2, 12], [c0 - 3, 12]]; a.c = x + width + 4
    return c0
def monkey(a): court(a, 'monkey')
def snowmonkey(a):
    c = court(a, 'snowmonkey') + 1   # the first column of the yard: 8 of bank, 9 of spring, 8 of bank, and a bamboo bar over the spring
    a.l_bars.append([c + 7, c + 17, 8])
def axolotl(a): court(a, 'axolotl', canals=[(3, 6), (10, 14), (18, 21)])
def pigeon(a): court(a, 'pigeon')
