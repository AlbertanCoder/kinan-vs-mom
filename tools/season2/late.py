"""The castles' towers and the forts' yards of Worlds 12 to 15 (2026-12-25, Shad: "make the bosses of the late worlds their own"). Until then all four towers
were lvgen.shaft (the same six floors and ladders) and all four yards lvgen.arena (the same shelves and holes). Now each is built round its own fight
(index.html, THE BOSSES OF WORLDS 12 TO 15), and each tower goes up its own way, with the move of its world:
  frog()      12  slabs with a crawl under a low beam, broken ledges, vines at changing ends; at the top the flooded hall with its lily pads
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
