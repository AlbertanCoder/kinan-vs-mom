"""The forts' yards of Worlds 12 to 15 (2026-12-25, "make the bosses of the late worlds their own"). Until then all four were lvgen.arena (the same
shelves and holes). Now each is built round its own fight (index.html, THE BOSSES OF WORLDS 12 TO 15). The castles' towers and the halls on top of them are
climbs4.py's (`hall`: what the fight at the top needs, in s2boss.lb)."""
from lvgen import GROUND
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
