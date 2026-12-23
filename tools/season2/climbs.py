"""The three rising climbs of the Christmas levels 11, 17 and 23 (2026-12-23, an outside check: "one climb four times"). Level 4 keeps the plain
one (lvgen.shaft: floors and ladders); each of these goes up its own way, with the rides of its place (index.html THE CHRISTMAS RIDES):
  11 storm()  floats from cloud to cloud in light gravity: drifting clouds, puffs that burst, one bouncy cloud that throws him half the way
  17 ice()    a narrow crack in the mountain: ledges on both walls, thin ice that breaks, a door of ice to kick in, a chimney for wall jumps
  23 clock()  inside the clock: a big gear, the pendulum, a weight on its chain, a second gear
The frame is the same as shaft()'s (what rises, the walls, the goal at the top), so the rules, the quiet help and the ending are the same.
A fall is never the end: what rises stings once and pops him up again, and every way up has a second way beside it."""
from lvgen import GROUND
def frame(a, look, w, S, say, done, spd):
    x = a.c; a.route.append(['shaft', x, [look, None, 0, w], {}]); a.g(x, x + w + 3); L0, R0 = x + 1, x + w
    a.sol(x, S - 10, x, 8); a.sol(x + w + 1, S - 10, x + w + 1, 11); a.sol(x, S - 10, x + w + 1, S - 10)
    for c in range(L0, R0 + 1): a.tile('shelf', c, S)
    a.boss = {'kind': 'rise', 'look': look, 'col0': L0, 'col1': R0, 'startCol': L0 + 2, 'stopRow': S + 2, 'summitRow': S, 'spd': spd, 'hop': True, 'say': say, 'done': done}
    a.cps = [[2, GROUND]]; a.goal = {'col': R0 - 1, 'row': S - 1}; a.summit = S; a.c = x + w + 4
    return L0
def ride(a, k, c, *p): a.extra.setdefault('rides', []).append([k, c] + list(p))
def shelf(a, L0, k0, k1, r):
    for k in range(k0, k1 + 1): a.tile('shelf', L0 + k, r)
def canes(a, L0, cells): a.cand([[L0 + k, r] for k, r in cells])
def bouncy(a, L0, k, r): a.tiles['shelf'] = [t for t in a.tiles['shelf'] if t != [L0 + k, r]]; a.tile('spring', L0 + k, r)

def storm(a, say, done, spd):
    S = -36; L0 = frame(a, 'stardust', 26, S, say, done, spd)
    shelf(a, L0, 5, 10, 6); shelf(a, L0, 19, 23, 6)                                              # out of the storm: the first cloud
    ride(a, 'drift', L0 + 14, 0, 4, 3, 420, 0.0, 'cloud')               # one that drifts, to the right
    shelf(a, L0, 20, 24, -6); shelf(a, L0, 8, 13, -4)                    # (the left one catches him when he misses)
    ride(a, 'crumb', L0 + 12, -10, 5, 100, 'puff')                       # puffs burst: keep going, to the left
    shelf(a, L0, 1, 8, -14); [bouncy(a, L0, k, -14) for k in (1, 2, 3)]   # the bouncy cloud: as wide as a bed
    ride(a, 'crumb', L0 + 11, -18, 4, 90, 'puff'); ride(a, 'crumb', L0 + 16, -22, 4, 90, 'puff')   # (or puff by puff)
    shelf(a, L0, 5, 11, -25)
    ride(a, 'drift', L0 + 15, -30, 4, 4, 380, 0.5, 'cloud')
    canes(a, L0, [(8, 4), (9, 3), (14, -2), (16, -2), (21, -8), (22, -9), (23, -8), (14, -12), (5, -16), (2, -18), (2, -20), (2, -22), (4, -26), (8, -27), (9, -27), (16, -32), (18, -32), (17, -20)])
    a.foe(L0 + 22, r=-14, fly=True)

def ice(a, say, done, spd):
    S = -18; L0 = frame(a, 'frost', 16, S, say, done, spd); sol = lambda k0, r0, k1, r1: a.sol(L0 + k0, r0, L0 + k1, r1)
    sol(0, 9, 4, 9); ride(a, 'crumb', L0 + 5, 6, 5, 110, 'ice'); sol(10, 3, 15, 3)          # left, a thin bit, right: never more than three rows at a time
    ride(a, 'crumb', L0 + 11, 0, 3, 85, 'ice'); shelf(a, L0, 14, 15, 0); sol(0, -3, 10, -3)   # up through the hole on the right: thin ice, and beside it a bit of rock that holds (2026-12-23: a clumsy player lost heart after heart waiting here)
    sol(5, -10, 5, -6); a.extra.setdefault('iceblocks', []).extend([[L0 + 5, -5], [L0 + 5, -4]])   # the door of ice, and the chimney behind it
    sol(0, -7, 2, -7); sol(6, -10, 8, -10)
    ride(a, 'crumb', L0 + 10, -6, 4, 85, 'ice'); ride(a, 'crumb', L0 + 13, -9, 3, 85, 'ice')      # or round the outside, on thin ice
    sol(12, -12, 15, -12); ride(a, 'crumb', L0 + 6, -15, 4, 85, 'ice')
    canes(a, L0, [(2, 8), (3, 7), (7, 4), (12, 2), (14, 2), (13, -2), (9, -4), (7, -4), (2, -5), (3, -7), (3, -9), (2, -11), (7, -11), (13, -13), (14, -13), (8, -16)])
    a.tile('gift', L0, -11, 'heart')

def clock(a, say, done, spd):
    S = -26; L0 = frame(a, 'confetti', 24, S, say, done, spd)
    ride(a, 'gear', L0 + 11, 4.5, 5, 4, 3, 640, 0.0, 'brass')             # on at the bottom, off at the top
    shelf(a, L0, 17, 23, -1)
    ride(a, 'swing', L0 + 11, -13, 10, 4, 38, 330, 0.0, 'bob')          # the pendulum
    shelf(a, L0, 0, 4, -7); shelf(a, L0, 20, 23, -8); shelf(a, L0, 21, 23, -12)   # (off the pendulum on the right: two ledges up to the second gear)
    ride(a, 'lift', L0 + 6, -15, -8, 3, 420, 0.0, 'brass')              # the weight on its chain
    shelf(a, L0, 0, 3, -13)
    ride(a, 'gear', L0 + 15, -18.5, 4, 4, 3, 760, 0.12, 'brass')
    canes(a, L0, [(8, 8), (6, 4), (7, 0), (11, -3), (18, -2), (20, -2), (22, -2), (8, -7), (15, -7), (1, -8), (3, -8), (7, -11), (7, -13), (1, -14), (12, -20), (15, -24), (18, -20)])
    a.foe(L0 + 4, r=-20, fly=True)
