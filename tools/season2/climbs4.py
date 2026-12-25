"""THE WORLD CLIMBS (2026-12-25): Worlds 12 to 15 each climb their own way (index.html, "THE WORLD CLIMBS", holds the machines):
  12  wheels()   ride a water wheel's bucket and step off before it tips      12-8, and the castle with levers that turn a wheel round
  13  drums()    bounce on taiko drums in time, light lanterns that rise      the castle (13-8 is the avalanche)
  14  geysers()  stone heads show the order, their geysers lift the stones    14-8, and the castle where the order changes every round
  15  lifts()    press one cabin down and the other goes up                   15-8, and the castle with the gargoyle as the counterweight
The room is lvgen.shaft()'s room with other footholds in it: the same walls, the same summit, gate, goal and boss keys (the fight at
the top knows nothing of all this). Columns k count from the room's first inner column (0 to 27), rows are the level's; the summit is
row -24. Every ledge in `tiers` is saved when he reaches it, and a fall below it ends in a bubble that carries him back."""
from lvgen import GROUND
W, S = 28, -24

def room(a, look, summit, own, tiers, candles, shelves=(), done=None, after=None):
    x = a.c; a.route.append(['shaft', x, [look, summit, 5, W], {}]); a.g(x, x + W + 3); L0, R0 = x + 1, x + W
    a.sol(x, S - 10, x, 8); a.sol(x + W + 1, S - 10, x + W + 1, 11); a.sol(x, S - 10, x + W + 1, S - 10)
    for r, k0, k1 in [t[:3] for t in tiers] + list(shelves) + [(S, 0, W - 1)]:
        for k in range(k0, k1 + 1): a.tile('shelf', L0 + k, r)
    a.cand([[L0 + k, r] for k, r in candles] + [[L0 + k, S - 1] for k in (11, 13, 15)])
    b = {'kind': 'rise', 'look': look, 'col0': L0, 'col1': R0, 'startCol': L0 + 2, 'stopRow': S + 2, 'summitRow': S, 'spd': round(0.64 + 0.14 * a.L.tier, 3)}
    if summit: b.update({'summit': summit, 'crab': [L0 + 1, R0 - 5], 'gateCol': R0 - 3})
    if done: b['done'] = done
    if after: b['after'] = after
    b['own'] = dict(own, tiers=[list(t) for t in tiers])
    a.boss = b; a.cps = [[2, GROUND]]; a.goal = {'col': R0 - 1, 'row': S - 1}; a.summit = S; a.c = x + W + 4

# ---- WORLD 12: THE WATER WHEELS ----
def wheels(a, done):
    room(a, 'flood', None, {'k': 'wheels', 'back': 'mumbai',
        'wheels': [{'c': [10.5, 4.875], 'r': 84, 'dir': -1, 'per': 800, 'wet': [12, 12]},          # it climbs on the right
                   {'c': [14.5, -6.125], 'r': 84, 'dir': 1, 'per': 780, 'a': 0.4, 'wet': [1, 1]},    # this one on the left
                   {'c': [15.5, -19.375], 'r': 44, 'n': 5, 'dir': 1, 'per': 620, 'tr': 20, 'wet': [-11, -11]}],   # a small quick one, to the roof
        'chains': [{'c': 2.75, 'r0': -9, 'r1': -16.4, 'side': -1, 'w': 14, 'gap': 66, 'spd': 0.75}],   # a chain of pots up the wall
        'fun': [2.5, -13, 'monkey', -15, 7.6, -10, -17.6],
        'wins': [[24.5, 10.2, 0], [3.5, 0.6, 1], [25, -4.4, 2], [9.4, -10.6, 0], [24.4, -13.6, 1], [7, -17.6, 2]],
        'lamps': [[20.6, 3], [12.6, -14.6], [21, -21.4], [11, -21.4]], 'wash': [[19, -8.4, 5], [21.4, -18.4, 6]]},
        tiers=[(1, 16, 27, 21), (-10, 4, 8, 6), (-15, 4, 12, 7)],
        candles=[(7, 11), (9, 10), (11, 10), (15, 8), (16, 5), (15, 2), (19, 0), (21, 0), (23, 0), (13, -2), (9, -5), (8, -8), (5, -11), (7, -11), (2, -13), (2, -15), (6, -16), (8, -16), (10, -16), (12, -19), (12, -22)], done=done)

def wheels2(a, after):
    room(a, 'flood', 'frog', {'k': 'wheels', 'back': 'gate',
        'wheels': [{'c': [10, 5.625], 'r': 72, 'dir': 1, 'per': 700, 'wet': [12, 12]},              # it turns the wrong way till he kicks the lever
                   {'c': [15, -3.625], 'r': 60, 'n': 5, 'dir': 1, 'per': 640, 'wet': [2, 2]},       # two wheels, tooth in tooth: from bucket to bucket
                   {'c': [8.875, -10.125], 'r': 60, 'n': 5, 'dir': -1, 'per': 640, 'a': 1.25, 'wet': [12, 12]},
                   {'c': [14.125, -16.625], 'r': 48, 'n': 5, 'dir': -1, 'per': 600, 'src': 1, 'wet': [-12, -14]}],   # its lever hangs where only a rider comes by
        'levers': [{'c': 19.5, 'r': 10.9, 'w': [0]}, {'c': 18.6, 'r': -17, 'w': [3], 'post': 4.5}],
        'fun': [5, -15, 'frogs', -18, 8],
        'wins': [[24, 9.4], [3.2, -4], [24.4, -4.6], [3.4, -13], [23.6, -14.4]], 'lamps': [[19.4, 3.4], [6.6, -3], [20.2, -9.6], [26.6, -21], [9.6, -22]], 'wash': [[21, -21.6, 0], [23.4, -21.6, 1], [16.4, 6.4, 2], [2.4, 1.6, 0]]},
        tiers=[(2, 16, 27, 22), (-12, 16, 27, 22), (-18, 0, 8, 5)], shelves=[(-21, 0, 3)],
        candles=[(6, 11), (8, 10), (15, 7), (15, 4), (18, 1), (20, 1), (23, 1), (12, -2), (11, -5), (13, -9), (12, -12), (18, -13), (21, -13), (24, -13), (18, -16), (9, -18), (6, -19), (3, -19), (1, -22), (2, -22)], after=after)

# ---- WORLD 13: THE TAIKO DRUMS AND THE PAPER LANTERNS ----
def drums(a, after):
    room(a, 'glitch', 'samurai', {'k': 'drums', 'back': 'keep',
        'drums': [{'c': 8, 'r': 12, 'w': 64, 'h': 28},                                     # the first drum: three bounces, or one good one
                  {'c': 8.4, 'r': -10.75, 'w': 40, 'h': 24, 'look': 'post', 'post': -5},   # two small ones on posts: don, don
                  {'c': 3.6, 'r': -13.25, 'w': 40, 'h': 24, 'look': 'post', 'post': -5},
                  {'c': 12, 'r': -18, 'w': 72, 'h': 28}],                                  # the great drum, under the paper ceiling
        'lamps': [{'c': 19.9, 'r': 2, 'up': 6}, {'c': 23.2, 'r': -4, 'up': 6}],
        'paper': [9, 14],
        'art': [['win', 1.6, 5, 54, 58], ['screen', 11, 5.4, 108, 78, 0], ['cho', 21.6, 4.6], ['cho', 24.6, 4.6],
                ['win', 1.8, -4.4, 90, 58], ['scroll', 11.4, -4.6, 0, 0, 0], ['scroll', 14.8, -4.6, 0, 0, 1], ['screen', 19.3, -5.2, 116, 84, 1],
                ['win', 20, -14, 100, 60], ['cho', 11, -14.4], ['cho', 15.6, -14.4], ['scroll', 3.6, -21.6, 0, 0, 2], ['screen', 19.3, -22, 118, 76, 2]]},
        tiers=[(2, 11, 17, 12.5), (-10, 11, 18, 15), (-18, 7, 15, 7.8)],
        candles=[(7, 8), (7, 6), (7, 3), (12, 1), (14, 1), (16, 1), (19, -1), (19, -3), (22, -6), (22, -8), (13, -11), (15, -11), (17, -11), (8, -14), (8, -16), (3, -16), (3, -18), (8, -19), (12, -21), (11, -22)], after=after)
