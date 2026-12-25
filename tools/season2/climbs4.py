"""THE WORLD CLIMBS (2026-12-25): Worlds 12 to 15 each climb their own way (index.html, "THE WORLD CLIMBS", holds the machines):
  12  wheels()   ride a water wheel's bucket and step off before it tips      12-8, and the castle with levers that turn a wheel round
  13  drums()    bounce on taiko drums in time, light lanterns that rise      the castle (13-8 is the avalanche)
  14  geysers()  stone heads show the order, their geysers lift the stones    14-8, and the castle where the order changes every round
  15  lifts()    press one cabin down and the other goes up                   15-8, and the castle with the gargoyle as the counterweight
14-8 and 15-8 are twice as high (HIGH): the first half ends on a floor at row -24 with a flag, a heart and nothing to be afraid of, and from there
he climbs in a new way out in the open: 14 `stones` (he runs on a round stone and it rolls up a rail), 15 `winds` (his jacket and the wind).
The room is lvgen.shaft()'s room with other footholds in it: the same walls, the same summit, gate, goal and boss keys (the fight at
the top knows nothing of all this). Columns k count from the room's first inner column (0 to 27), rows are the level's; the summit is
row -24 (in a castle its hall is made for the fight there, late.py's: `hall`, and he comes up through an opening in its floor that shuts behind him). Every ledge in `tiers` is saved when he reaches it, and a fall below it ends in a bubble that carries him back."""
from lvgen import GROUND
W, LOW, HIGH = 28, -24, -60

def room(a, look, summit, own, tiers, candles, shelves=(), done=None, after=None, say=None, hall=None, S=LOW):
    """hall: {'open': [k0, k1] of the top floor where he comes up, 'lb': what the fight needs (columns k), 'water': [k0, k1] a basin in the floor}"""
    x = a.c; a.route.append(['shaft', x, [look, summit, 5, W], {}]); a.g(x, x + W + 3); L0, R0 = x + 1, x + W
    a.sol(x, S - 10, x, 8); a.sol(x + W + 1, S - 10, x + W + 1, 11); a.sol(x, S - 10, x + W + 1, S - 10)
    for r, k0, k1 in [t[:3] for t in tiers] + list(shelves) + [(S, *hall['open']) if hall else (S, 0, W - 1)]:
        for k in range(k0, k1 + 1): a.tile('shelf', L0 + k, r)
    a.cand([[L0 + k, r] for k, r in candles] + ([] if hall else [[L0 + k, S - 1] for k in (11, 13, 15)]))
    if S == HIGH: a.tile('gift', L0 + own['heart'], LOW - 4, 'heart')   # the rest half-way
    if hall:   # the floor of the fight is stone (in some of them he ducks, and a shelf would let him drop); a basin is three rows deep
        (o0, o1), (w0, w1) = hall['open'], hall.get('water', (W, W)); run = None
        for k in range(W + 1):
            if k < W and not o0 <= k <= o1 and not w0 <= k <= w1: run = k if run is None else run
            elif run is not None: a.sol(L0 + run, S, L0 + k - 1, S); run = None
        if w0 < W: a.sol(L0 + w0 - 1, S + 1, L0 + w0 - 1, S + 3); a.sol(L0 + w0, S + 3, L0 + w1, S + 3); a.sol(L0 + w1 + 1, S + 1, L0 + W - 1, S + 3)
    b = {'kind': 'rise', 'look': look, 'col0': L0, 'col1': R0, 'startCol': L0 + 2, 'stopRow': S + 2, 'summitRow': S, 'spd': round(0.64 + 0.14 * a.L.tier, 3)}
    if summit: b.update({'summit': summit, 'crab': [L0 + 1, R0 - 5], 'gateCol': R0 - 3})
    if hall: b['lb'] = dict(hall.get('lb', {}), hatch=[L0 + o0, L0 + o1], **({'water': [L0 + w0, L0 + w1]} if w0 < W else {}))
    if say: b['say'] = say
    if done: b['done'] = done
    if after: b['after'] = after
    b['own'] = dict({k: v for k, v in own.items() if k != 'heart'}, tiers=[list(t) for t in tiers])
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
                   {'c': [14.125, -15.625], 'r': 48, 'n': 5, 'dir': -1, 'per': 600, 'src': 1, 'wet': [-12, -13]}],   # its lever hangs where only a rider comes by
        'levers': [{'c': 19.5, 'r': 10.9, 'w': [0]}, {'c': 18.6, 'r': -16, 'w': [3], 'post': 3.5}],
        'fun': [5, -15, 'frogs', -17, 8],
        'wins': [[24, 9.4], [3.2, -4], [24.4, -4.6], [3.4, -13], [23.6, -14.4]], 'lamps': [[19.4, 3.4], [6.6, -3], [20.2, -9.6], [26.6, -19], [9.6, -19]], 'wash': [[21, -19.6, 0], [23.4, -19.6, 1], [16.4, 6.4, 2], [2.4, 1.6, 0]]},
        tiers=[(2, 16, 27, 22), (-12, 16, 27, 22), (-17, 0, 9, 5)], shelves=[(-20, 0, 3)],
        candles=[(6, 11), (8, 10), (15, 7), (15, 4), (18, 1), (20, 1), (23, 1), (12, -2), (11, -5), (13, -9), (12, -12), (18, -13), (21, -13), (24, -13), (18, -15), (9, -17), (6, -18), (3, -18), (1, -21), (2, -21), (1, -23)], after=after, hall={'open': (0, 2), 'water': (4, 19), 'lb': {'pads': 4}})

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
        candles=[(7, 8), (7, 6), (7, 3), (12, 1), (14, 1), (16, 1), (19, -1), (19, -3), (22, -6), (22, -8), (13, -11), (15, -11), (17, -11), (8, -14), (8, -16), (3, -16), (3, -18), (8, -19), (12, -21), (11, -22)], after=after, hall={'open': (9, 14)})

# ---- WORLD 14: THE GEYSER STAIRS ----
def geysers(a, done):
    room(a, 'lava', None, {'k': 'geysers', 'back': 'crater', 'stages': [
        {'heads': [{'c': 6, 'r': 12, 'up': 5}], 'ways': [[0]], 'H': 150},                                       # one head: its eyes light up, it blows, he rides
        {'heads': [{'c': 17, 'r': 3, 'up': 4.5, 'lv': 0, 'col': 1}, {'c': 22.6, 'r': -2, 'up': 4, 'lv': 1, 'post': 3}], 'ways': [[0, 1]], 'D': 130, 'H': 120},
        {'heads': [{'c': 13, 'r': -9, 'up': 4.2, 'lv': 0, 'col': 1}, {'c': 5.4, 'r': -10.4, 'up': 5.6, 'lv': 1, 'big': 1, 'post': -9}], 'ways': [[0, 1]], 'D': 130, 'H': 120}],
        'art': [['win', 19.5, 9.6, 96, 66], ['pots', 24.6, 12, 1], ['pots', 11.6, 12, 0], ['torch', 13, 6.4], ['torch', 26, 6.4], ['flags', 0, -1.6, 13, -2.6], ['sun', 6.5, -4.9 + 5.2, 30], ['torch', 26, -4], ['torch', 12.6, -1],
                ['win', 20.4, -10.8, 86, 60], ['torch', 14.6, -14.6], ['flags', 14, -21.6, 28, -22.4], ['sun', 22.5, -18, 26], ['pots', 11, -9, 0]],
        'mid': LOW, 'flag': [2, 3.4, ['#3aa05a', '#ffffff', '#e8465a']], 'heart': 13, 'k2': 'stones', 'back2': 'rim',
        'discs': [{'n': 2, 'c': 21, 'r': LOW, 'to': -36, 'run': 'rl'},                                                          # run to the right, turn round, run to the left: off onto the ledge
                  {'n': 3, 'c': 7, 'r': -36, 'to': -48, 'run': 'lr', 'jets': [[-43.4, 1, 0]]},                                  # and an old snake blows steam across
                  {'n': 4, 'c': 20.6, 'r': -48, 'to': -57, 'run': 'rlr', 'rad': 24, 'big': 1, 'jets': [[-53.6, -1, 60], [-56.6, 1, 130]]}],   # the great one, to the rim
        'art2': [['bench', 8.4, -24], ['fire', 15.6, -24], ['rock', 1, -24, 15], ['rock', 26.6, -24, 18], ['flags', 1.4, -30.6, 17, -31.4], ['flags', 11, -43.4, 26.6, -42.6], ['flags', 1.4, -55.4, 16, -56.4]]},
        S=HIGH, tiers=[(3, 9, 27, 12), (-9, 2, 18, 16), (LOW, 0, 27, 7), (-36, 3, 19, 12), (-48, 8, 25, 14)],
        candles=[(6, 8), (6, 6), (6, 4), (10, 2), (12, 2), (14, 2), (17, -1), (17, -3), (20, -5), (22, -7), (22, -9), (16, -10), (13, -13), (13, -15), (10, -16), (5, -18), (5, -20), (3, -20), (7, -20),
                 (17, -25), (19, -25), (21, -30), (21, -33), (21, -37), (16, -37), (13, -37), (10, -37), (6, -42), (7, -45), (7, -50), (11, -49), (14, -49), (17, -49), (20, -54), (20, -58)], done=done)

def geysers2(a, after):
    room(a, 'lava', 'iguana', {'k': 'geysers', 'back': 'gems', 'babies': {'lv': 1}, 'stages': [
        {'heads': [{'c': 5, 'r': 12, 'up': 5, 'col': 2}, {'c': 11, 'r': 12, 'up': 5, 'col': 3}, {'c': 17, 'r': 12, 'up': 5, 'col': 4}], 'ways': [[1], [2], [0], [1], [0], [2]], 'F': 44, 'H': 110},   # only one of the three blows, never the same twice
        {'heads': [{'c': 11.4, 'r': 2, 'up': 4.2, 'lv': 0, 'col': 3}, {'c': 17, 'r': 2, 'up': 4.2, 'lv': 0, 'col': 4},
                   {'c': 8.6, 'r': -2.9, 'up': 4, 'lv': 1, 'col': 2, 'post': 2}, {'c': 14.2, 'r': -2.9, 'up': 4, 'lv': 1, 'col': 3, 'post': 2}, {'c': 19.8, 'r': -2.9, 'up': 4, 'lv': 1, 'col': 4, 'post': 2}],
         'ways': [[1, 4], [0, 2], [1, 3], [0, 3]], 'D': 112, 'H': 104},
        {'heads': [{'c': 13, 'r': -11, 'up': 4.2, 'lv': 0, 'col': 4}, {'c': 7.4, 'r': -11, 'up': 4.2, 'lv': 0, 'col': 2},
                   {'c': 15.8, 'r': -15.9, 'up': 4, 'lv': 1, 'col': 3, 'post': -11}, {'c': 10.2, 'r': -15.9, 'up': 4, 'lv': 1, 'col': 4, 'post': -11}, {'c': 4.6, 'r': -15.9, 'up': 4, 'lv': 1, 'col': 2, 'post': -11}],
         'ways': [[1, 3], [0, 2], [1, 4], [0, 3]], 'D': 104, 'H': 96}],
        'art': [['cave', 22.6, 7.6, 46, 34, 1], ['gem', 25, 12, 1.1, 0], ['gem', 1.6, 12, 0.9, 0], ['seam', 1, 6, 9], ['cave', 3.4, -3, 38, 30, 0], ['gem', 24.6, 2, 1, 0], ['cave', 24.2, -4.6, 34, 40, 2], ['seam', 8, -7.6, 8],
                ['cave', 22.6, -15, 52, 40, 0], ['gem', 25.6, -8, 0.8, 1], ['seam', 1, -20.6, 11], ['gem', 20, -23.6, 0.9, 1], ['gem', 1.4, -11, 0.7, 0]]},
        tiers=[(2, 6, 24, 9), (-11, 0, 17, 10.2)],
        candles=[(5, 7), (11, 7), (17, 7), (8, 1), (14, 1), (20, 1), (11, -3), (17, -3), (14, -7), (8, -7), (19, -8), (3, -12), (10, -12), (15, -12), (7, -16), (13, -16), (10, -20), (4, -20), (15, -20)], after=after, hall={'open': (3, 17)})

# ---- WORLD 15: THE COUNTERWEIGHT LIFTS ----
def lifts(a, say, done):
    room(a, 'gargoyle', None, {'k': 'lifts', 'back': 'iron', 'floors': [-13.4, -4, 5.4, 12], 'garg': 'glide', 'rest': 230,
        'perch': [[24.6, 5], [1.8, 1], [25.6, -8.4], [2, -15.4], [26, -28], [2, -40], [25.6, -52]],
        'pairs': [{'a': [6, 10.7], 'da': 1.1, 'b': [13, 11.2], 'db': 2.8, 'wa': 6.6, 'wb': 4.6, 'dial': [9.5, 6.4], 'hold': 260},      # press, run, hop on, jump
                  {'a': [24.6, 3.7], 'da': 1.1, 'b': [18.6, 4.2], 'db': 6.2, 'wa': -1.4, 'wb': -5.4, 'dial': [22.4, -4.2], 'wait': 50, 'hold': 110},   # this one leaves with him, if he is quick
                  {'a': [13.4, -6.3], 'da': 1.1, 'b': [6.4, -5.8], 'db': 2.9, 'wa': -10.2, 'wb': -12.2, 'dial': [10, -9.6], 'hold': 200},
                  {'a': [12, -13.3], 'da': 1.1, 'b': [19.6, -12.8], 'db': 8, 'wa': -18.4, 'wb': -23, 'dial': [15.6, -20], 'wait': 62, 'hold': 120}],
        'gears': [[24, 10.2, 28, 16, 1], [26, 6.6, 15, 10, -1.8], [3.4, 2.6, 24, 14, -1], [6.2, 0.6, 14, 10, 1.7], [22.6, -9.4, 26, 15, 1], [25.4, -7.4, 15, 10, -1.7], [3.6, -19.4, 26, 15, -1], [25, -18.6, 20, 12, 1]],
        'art': [['cafe', 21, 12], ['scope', 2.6, 12], ['bulbs', 1.4, 6.6, 26.6, 6.6], ['lamp', 12.4, -1.6], ['bulbs', 1.4, -2.8, 26.6, -2.8], ['lamp', 20, -11], ['bulbs', 1.4, -12.2, 26.6, -12.2], ['lamp', 8.4, -19.6], ['bulbs', 1.4, -22.6, 26.6, -22.6]],
        'mid': LOW, 'flag': [3, 24, ['#3f6ad8', '#ffffff', '#e8465a']], 'heart': 15, 'k2': 'winds', 'back2': 'paris', 'cock': [12.6, -48],
        'winds': [{'n': 3, 'c': 5.4, 'r0': LOW, 'r1': -38.4, 'w': 28, 'v': 1.5},                                                 # a still one: up, and out at its side
                  {'n': 4, 'c': 15.5, 'r0': -36, 'r1': -50.4, 'w': 30, 'v': 1.3, 'sway': 5, 'per': 430},                          # one that wanders: he steers
                  {'n': 5, 'c': 6, 'r0': -48, 'r1': -55.6, 'w': 28, 'v': 1.5, 'beat': [170, 330, 0]},                              # two that take turns: over from one to the other
                  {'n': 5, 'c': 17, 'r0': -49.6, 'r1': -62.6, 'w': 30, 'v': 1.7, 'beat': [190, 330, 185], 'last': 1}],
        'art2': [['table', 18.6, -24], ['scope', 10.6, -24], ['bulbs', 1.4, -31, 26.6, -31], ['lamp', 24.6, -34], ['bulbs', 1.4, -43.4, 26.6, -43.4], ['lamp', 2.6, -45.4], ['bulbs', 1.4, -58, 26.6, -58]]},
        S=HIGH, tiers=[(5, 15, 26, 21.6), (-5, 4, 16, 10), (-12, 8, 24, 16.4), (LOW, 0, 27, 14), (-36, 8, 22, 12), (-48, 3, 13, 9)],
        candles=[(8, 11), (10, 11), (13, 9), (13, 7), (16, 4), (18, 1), (18, -1), (18, -3), (14, -6), (10, -6), (8, -6), (6, -9), (9, -13), (15, -13), (17, -13), (19, -15), (19, -17), (19, -19), (19, -22),
                 (10, -25), (8, -25), (5, -28), (5, -31), (5, -34), (11, -37), (14, -37), (17, -37), (15, -41), (13, -44), (15, -46), (8, -49), (11, -49), (6, -52), (6, -54), (11, -54), (17, -53), (17, -56), (17, -58)], say=say, done=done)

def lifts2(a, after):
    c = a.c + 1; a.updrafts.append([c + 4, LOW - 9, c + 6, LOW - 1]); a.updrafts.append([c + 17, LOW - 9, c + 19, LOW - 1])   # the two winds of the portal's hall
    room(a, 'glitch', 'gargoyle', {'k': 'lifts', 'back': 'core', 'garg': 'weight', 'rest': 200,
        'perch': [[3, 6.4], [2.4, 0], [16.6, -14], [21, -20]],
        'pairs': [{'a': [6.6, 10.5], 'da': 1.3, 'b': [13, 11.2], 'db': 5.8, 'wa': 4.8, 'wb': 1.8, 'dial': [9.6, 2.8], 'wait': 40, 'hold': 170, 'sp': 1.7, 'heavy': 1},   # HE is too light: the gargoyle does it
                  {'a': [24, .7], 'da': 1.1, 'b': [17.8, 1.2], 'db': 6.6, 'wa': -4.4, 'wb': -8.8, 'dial': [21.4, -7.2], 'wait': 46, 'hold': 90},
                  {'a': [11.6, -10.5], 'da': 1.3, 'b': [5, -9.8], 'db': 5, 'wa': -15.6, 'wb': -18, 'dial': [8.4, -16.8], 'wait': 34, 'hold': 150, 'sp': 1.7, 'heavy': 1},
                  {'a': [16, -19.5], 'da': 1.3, 'b': [10, -18.8], 'db': 2.4, 'wa': -22.6, 'wb': -23, 'dial': [13, -22.2], 'wait': 24, 'hold': 150, 'sp': 1.7, 'heavy': 1}],
        'gears': [[25, 9, 26, 15, 1], [22.4, 7.2, 15, 10, -1.7], [3, -5.6, 24, 14, -1], [23.6, -21, 20, 12, 1], [26, -13, 24, 14, -1], [23.4, -11.4, 14, 10, 1.7]],
        'art': [['port', 19, 7.6, 34, 0], ['tube', 1.4, 3, 11, '#7ae0f0', '#a070f0'], ['port', 9, -4, 32, 1], ['tube', 26.2, -7, 1.4, '#ff9ad0', '#7a6af0'], ['port', 21, -14.6, 36, 2], ['tube', 1.4, -20, -11, '#7ae0f0', '#a070f0'], ['port', 5, -21, 25, 3], ['pipe', 13, -8, [16, -8, 16, -11, 27, -11]], ['pipe', 0.6, 1, [5, 1, 5, 3.6, 12, 3.6]]]},
        tiers=[(2, 15, 26, 21), (-9, 3, 15, 13.4), (-18, 7, 19, 12.8)],
        candles=[(9, 11), (11, 11), (13, 8), (13, 6), (16, 1), (20, 1), (18, -2), (18, -4), (18, -6), (14, -10), (9, -10), (7, -10), (5, -12), (5, -14), (5, -16), (8, -19), (13, -19), (18, -19), (10, -22)], after=after, hall={'open': (7, 13)})
