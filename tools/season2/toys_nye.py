"""THE TOYS OF THE NEW YEAR'S EVE LEVELS: one to a level, each used three times: safe, then something can go wrong, then with a thought in
it. What they do is in index.html (PAST MOM'S BEDTIME, THE TOYS); here is where they stand. They run on the toy frame of Christmas World 4:
every dx is columns from where the piece starts, every h rows over the floor; `bank` and `way` are the robot's footholds."""
from shapes import seen, gold, sh
from toys_w4 import toy, top, pit, wall, level

# ---- WHAT ONLY THIS CITY HAS, between the toys (T4.city): first an easy one (more=0), later a longer one (more=1)
def city(a, style, more=0):
    D = {
     'ferry':   ([dict(dx=9.2, h=.5, w=5.2, ax=3, per=270), dict(dx=18.6, h=.5, w=5.2, ax=3, per=270, ph=.5)], 28,
                 [dict(dx=9.4, h=.5, w=4.2, ax=3.8, per=240), dict(dx=19, h=.9, w=4.2, ax=3.8, per=240, ph=.5), dict(dx=28.6, h=.5, w=4.2, ax=3.8, per=240)], 38),
     'awning':  ([dict(dx=10, h=.4, w=4.6), dict(dx=16, h=1.6, w=3.4), dict(dx=22, h=2.6, w=3.4)], 28,
                 [dict(dx=9.8, h=.4, w=3.8), dict(dx=15.8, h=2.2, w=3.8), dict(dx=22, h=4, w=3.8), dict(dx=28.4, h=3, w=3.8)], 35),
     'gondola': ([dict(dx=8.8, h=.6, w=3.2, ax=4.4, ay=3, per=270), dict(dx=18.6, h=3.6, w=3.2, ax=4.4, ay=-3, per=270, ph=.5)], 28,
                 [dict(dx=8.8, h=.6, w=4, ax=4.4, ay=4, per=240), dict(dx=18.4, h=4.6, w=3.6, ax=4.4, ay=2, per=240, ph=.5), dict(dx=28, h=6.6, w=3.6, ax=4.4, ay=-6, per=240)], 38),
     'taxi':    ([dict(dx=8.6, h=1, w=5.6, ax=6), dict(dx=20.4, h=1, w=4, ax=5)], 31,
                 [dict(dx=8.6, h=1, w=3.6, ax=6), dict(dx=20.4, h=2, w=3.6, ax=6), dict(dx=32.2, h=1, w=3.6, ax=6)], 43),
     'cloud':   ([dict(dx=9.6, h=1.8, w=4.6), dict(dx=15.2, h=2.8, w=4), dict(dx=20.8, h=2, w=4)], 26,
                 [dict(dx=9.6, h=1.8, w=4.4), dict(dx=15.2, h=2.6, w=3.6), dict(dx=20.8, h=3.2, w=3.6), dict(dx=26.4, h=2.6, w=3.6)], 32),
     'window':  ([dict(dx=10, h=1.2, w=4.6), dict(dx=15.6, h=2.4, w=4), dict(dx=21.2, h=1.6, w=4)], 27,
                 [dict(dx=10, h=1.2, w=4.4), dict(dx=15.4, h=2.6, w=3.6), dict(dx=20.8, h=3.6, w=3.6), dict(dx=26.2, h=2.4, w=3.6)], 32)}
    e, we, m, wm = D[style]; pads, far = (m, wm) if more else (e, we); x = a.c
    a.g(x, x + 7); pit(a, x + 8, x + far - 1); a.g(x + far, x + far + 5)
    for q in pads:                # sparklers over every foothold (over the awnings: where he flies)
        c = x + int(q['dx'] + q.get('ax', 0) / 2 + q['w'] / 2); r = int(12 - max(q['h'], q['h'] + q.get('ay', 0) / 2)) - (4 if style == 'awning' else 2); a.cand([[c - 1, max(1, r)], [c + 1, max(1, r)]])
    o = dict(per=300) if style == 'window' else {}
    toy(a, 'city', x, far + 6, style=style, pads=pads, bank=[0, 7.9], way=[['pad', i] for i in range(len(pads))] + [['at', far, far + 5, 0]], **o)

# ---- 1 THE AIRPLANE SPOON   (h0, where it waits: under 5 px, or whoever just WALKS on goes through it: moverLand)
def spoon1(a, visible=None):    # safe: over the harbour, nothing in the way, a garland of sparklers that goes up and down
    x = a.c; a.g(x, x + 6); pit(a, x + 7, x + 25); a.g(x + 26, x + 31)
    a.cand([[x + 11 + k, 9 - r] for k, r in enumerate((0, 1, 2, 3, 4, 4, 3, 2, 1, 0, 0))]); visible and seen(a, x + 18, 3, visible)
    toy(a, 'spoon', x, 32, **{'from': 7, 'to': 21.8}, pw=4, h0=.25, h1=.25, lo=.4, hi=4.2, bank=[0, 7], way=[['pad', 0], ['at', 26, 31, 0]])
def spoon2(a):                  # supper is on it now, and bin chickens come for it: over them or under them
    x = a.c; a.g(x, x + 6); pit(a, x + 7, x + 40); a.g(x + 41, x + 47)
    a.cand([[x + 14 + 2 * k, 5 if k % 4 < 2 else 9] for k in range(12)])
    toy(a, 'spoon', x, 48, **{'from': 7, 'to': 36.8}, pw=4, h0=.25, h1=.25, lo=.4, hi=5.4, food=5, birds=[[.16, 3], [.38, .9], [.58, 4.6], [.74, 1.2]], bank=[0, 7], way=[['pad', 0], ['at', 41, 47, 0]])
def spoon3(a, golden=True):     # over a tower, under a cloud, over a tower again; the golden one hangs over the cloud
    x = a.c; a.g(x, x + 6); pit(a, x + 7, x + 46); a.g(x + 47, x + 53)
    a.cand([[x + 15, 5], [x + 17, 5], [x + 19, 5], [x + 26, 10], [x + 28, 10], [x + 30, 10], [x + 37, 6], [x + 39, 6], [x + 41, 8]])
    if golden: gold(a, x + 27, 2)
    toy(a, 'spoon', x, 54, **{'from': 7, 'to': 42.8}, pw=4, h0=.25, h1=.25, lo=.4, hi=8, food=5, rocks=[[17, 19, 0, 3.6], [26, 30, 4, 6], [37, 39, 0, 3]], birds=[[.3, 5.6], [.66, 1]], bank=[0, 7], way=[['pad', 0], ['at', 47, 53, 0]])

def toyr(a, kind, x, w, r, **o):    # like toy(), but its floor is row r
    a.extra.setdefault('toys4', []).append([kind, x, r, dict(o, w=w)]); a.route.append(['toy', x, [kind], {}, x + w]); a.c = x + w

# ---- 2 TOOTHPASTE: tubes = [dx, h, (stand: it stands on a sink), out: the paths the foam takes]
def tube1(a, visible=None):     # safe: a wide gap, and foam that takes its time
    x = a.c; a.g(x, x + 8); pit(a, x + 9, x + 24); a.g(x + 25, x + 30)
    a.cand([[x + 11 + 2 * k, 9] for k in range(7)]); visible and seen(a, x + 17, 6, visible)
    toy(a, 'tube', x, 31, tubes=[{'dx': 5, 'h': 1.1, 'out': [[[8.5, .5], [24, .12], [26, .12]]]}], hold=190, melt=10, calm='FOAMED!', bank=[0, 9], way=[['pad', 0], ['at', 25, 30, 0]])
def tube2(a):                   # two tubes, the second on a sink in the middle; the foam climbs, and it melts right behind him
    x = a.c; a.g(x, x + 8); pit(a, x + 9, x + 41); a.g(x + 42, x + 47)
    a.cand([[x + 11 + 2 * k, 9 - k // 2] for k in range(6)] + [[x + 30 + 2 * k, 6 + k // 2] for k in range(6)]); a.foe(x + 17, r=4, fly=True); a.foe(x + 35, r=5, fly=True)
    toy(a, 'tube', x, 48, tubes=[{'dx': 5, 'h': 1.1, 'out': [[[8.5, .5], [24, 3]]]}, {'dx': 24, 'h': 3.9, 'stand': 0, 'out': [[[27.5, 3.2], [41, .12], [43, .12]]]}], hold=84, melt=8.2, bank=[0, 9], way=[['pad', 0], ['pad', 1], ['at', 42, 47, 0]])
def tuberun(a):                 # one long squirt over the whole alley, and it melts behind him: run, and hop over what lives in it
    x = a.c; a.g(x, x + 8); pit(a, x + 9, x + 79); a.g(x + 80, x + 86)
    P = [[8.5, .5], [22, 3.2], [34, 1.2], [48, 5], [60, 2], [70, 3.4], [79, .12], [81, .12]]
    a.cand([[x + 14, 8], [x + 18, 7], [x + 22, 6], [x + 28, 8], [x + 34, 9], [x + 40, 6], [x + 46, 4], [x + 50, 4], [x + 56, 6], [x + 62, 8], [x + 67, 7], [x + 71, 7], [x + 76, 9]])
    a.foe(x + 30, r=4, fly=True); a.foe(x + 45, r=2, fly=True); a.foe(x + 63, r=5, fly=True)
    toy(a, 'tube', x, 87, tubes=[{'dx': 5, 'h': 1.1, 'out': [P]}], hold=110, melt=7.4, calm='FOAMED!', bank=[0, 9], way=[['pad', 0], ['at', 80, 86, 0]])
def tube3(a, golden=True):      # which end? The back end lifts the nozzle: over the wall. The front end holds it flat: to a little island, a golden one and a tube back up
    x = a.c; a.g(x, x + 8); pit(a, x + 9, x + 31); a.g(x + 32, x + 41); wall(a, x + 32, x + 35, 7)
    a.cand([[x + 11 + 3 * k, 8 - k] for k in range(6)] + [[x + 33, 3], [x + 35, 3], [x + 38, 9]])
    a.g(x + 19, x + 26)
    if golden: gold(a, x + 25, 10)
    toy(a, 'tube', x, 42, tubes=[{'dx': 4, 'h': 1.1, 'out': [[[8.5, .8], [30.5, 7.12], [33, 7.12]], [[8.5, .4], [18.5, .12], [19.5, .12]]]}, {'dx': 18, 'h': 1.1, 'out': [[[21.4, 1], [31.2, 7.12], [33, 7.12]]]}], want=[0, 0], hold=120, melt=9, calm='FOAMED!', bank=[0, 9], way=[['pad', 0], ['at', 32, 36, 7]])

# ---- 3 THE SEVENTH WAVE
def wave1(a, visible=None):     # safe: stand on the sand, count, and be carried over the wall
    x = a.c; a.g(x, x + 31); wall(a, x + 18, x + 20, 7)
    a.cand([[x + 8, 8], [x + 11, 6], [x + 14, 4], [x + 18, 3], [x + 20, 3], [x + 24, 8], [x + 27, 9]]); visible and seen(a, x + 12, 1, visible)
    toy(a, 'wave', x, 32, path=[[4, 0], [8, 1.6], [14.4, 7.4], [16.4, 7.4]], pw=4, per=42, start=2, zone=12, board=[3, 0], calm='SWOOSH!', bank=[0, 18], way=[['pad', 0], ['at', 18, 21, 7]])
def wave2(a):                   # across the bay on a rubber duck: hop over six, ride the seventh up onto the sea wall
    x = a.c; a.g(x, x + 7); pit(a, x + 8, x + 41); a.g(x + 42, x + 52); wall(a, x + 42, x + 46, 5)
    a.cand([[x + 14 + 3 * k, 8] for k in range(6)] + [[x + 34, 7], [x + 37, 5], [x + 40, 4], [x + 43, 5], [x + 45, 5], [x + 49, 9]])
    toy(a, 'wave', x, 53, duck=1, drift=[[8.4, .3], [29, .3]], path=[[29, .3], [33, 1.6], [38, 5.3], [38.2, 5.3]], low=2, pw=4, per=50, board=[4, 0], bank=[0, 8], way=[['pad', 0], ['at', 42, 47, 5]])
def duck2(a):                   # and on, on the next duck: a longer way, and a higher wall
    x = a.c; a.cps.append([x + 2, 12]); a.g(x, x + 7); pit(a, x + 8, x + 51); a.g(x + 52, x + 60); wall(a, x + 52, x + 55, 8)
    a.cand([[x + 13 + 4 * k, 8 if k % 2 else 9] for k in range(7)] + [[x + 42, 7], [x + 45, 5], [x + 48, 3], [x + 53, 2], [x + 55, 2], [x + 58, 9]]); a.foe(x + 24, r=5, fly=True)
    toy(a, 'wave', x, 61, duck=1, drift=[[8.4, .3], [37, .3]], path=[[37, .3], [42, 2.4], [48, 8.3], [48.2, 8.3]], low=2, pw=4, per=46, board=[4, 0], bank=[0, 8], way=[['pad', 0], ['at', 52, 56, 8]])
def wave3(a, golden=True):      # two waves with two counts: the first one up to the pool on the roof, where the little ones push him back; and the golden one is only close when the first is highest
    x = a.c; a.g(x, x + 24); wall(a, x + 18, x + 25, 6); pit(a, x + 26, x + 36); a.g(x + 37, x + 46); wall(a, x + 37, x + 39, 10); a.g(x + 25, x + 25)
    a.cand([[x + 7, 8], [x + 10, 6], [x + 13, 3], [x + 20, 4], [x + 28, 3], [x + 31, 1], [x + 34, 0], [x + 38, 0], [x + 42, 8], [x + 44, 9]])
    if golden: gold(a, x + 12, 0)
    toy(a, 'wave', x, 18, path=[[3, 0], [7, 1.6], [11, 8.4], [14.4, 6.5], [15.6, 6.5]], pw=4, per=42, start=1, zone=12, board=[2, 0], calm='SWOOSH!', bank=[0, 18], way=[['pad', 0], ['at', 18, 25, 6]])
    toyr(a, 'wave', x + 18, 29, 6, path=[[2.6, 0], [6, 1.2], [13, 4.4], [15.2, 4.4]], low=6, pw=4, per=44, start=3, zone=6, push=-1, board=[1, 0, 7], bank=[0, 8], way=[['pad', 0], ['at', 19, 21, 4]])

# ---- 4 THE ZIPPER
def zip1(a, visible=None):      # safe: ride it over the gap; the floor closes behind him. Then it climbs
    x = a.c; a.g(x, x + 7); pit(a, x + 8, x + 26); a.g(x + 27, x + 36); wall(a, x + 27, x + 30, 5)
    a.cand([[x + 11 + 2 * k, 9] for k in range(4)] + [[x + 20, 7], [x + 22, 6], [x + 24, 5], [x + 28, 5], [x + 30, 5], [x + 33, 9]]); visible and seen(a, x + 15, 6, visible)
    toy(a, 'zip', x, 37, zips=[{'path': [[8.2, .05], [17, .05], [26, 4.5]]}], calm='ZIPPED!', bank=[0, 8], way=[['pad', 0], ['at', 27, 31, 5]], hop=1)
def zip2(a):                    # a closed floor full of pigeons in pyjamas: this one opens the floor in front of it, right under them. (And then there is no floor)
    x = a.c; a.g(x, x + 7); wall(a, x + 4, x + 7, 3); pit(a, x + 8, x + 41); a.g(x + 42, x + 48); wall(a, x + 42, x + 45, 3)
    a.cand([[x + 13 + 3 * k, 6] for k in range(9)] + [[x + 43, 7], [x + 45, 7]]); a.foe(x + 25, r=3, fly=True)
    toy(a, 'zip', x, 49, zips=[{'path': [[9.3, 3.05], [40.8, 3.05]], 'ahead': 1}], mobs=[18, 21, 27, 31, 35, 38], bank=[0, 4], way=[['at', 4, 8, 3], ['pad', 0], ['at', 42, 46, 3]], hop=1)
def zip3(a, golden=True):       # two of them: the second one starts over the gap, where there is no floor until the first one has made it. Walk back on that floor, too, for the golden one
    x = a.c; a.g(x, x + 7); pit(a, x + 8, x + 34); a.g(x + 35, x + 45); wall(a, x + 35, x + 38, 9); wall(a, x + 26, x + 27, 4)
    sh(a, x + 10, x + 11, top(4)); a.cand([[x + 10, 9], [x + 13, 9], [x + 16, 9], [x + 19, 9], [x + 24, 6], [x + 27, 4], [x + 30, 2], [x + 36, 0], [x + 38, 0], [x + 42, 9]])
    if golden: gold(a, x + 10, 6)
    toy(a, 'zip', x, 46, zips=[{'path': [[8.2, .05], [24, .05]]}, {'path': [[20, 1.6], [20.4, 1.6], [34, 8.6]]}], turn=12, calm='ZIPPED!', bank=[0, 8], way=[['pad', 0], ['pad', 1], ['at', 35, 39, 9]], hop=1)

def fort(a):                    # the fort itself: two rides up, each to a landing of pillows, twenty rows over the street; and one long ride all the way down
    x = a.c; a.g(x, x + 7); pit(a, x + 8, x + 29); a.g(x + 30, x + 43); wall(a, x + 30, x + 43, 10); pit(a, x + 44, x + 65); a.g(x + 66, x + 79); wall(a, x + 66, x + 79, 20); pit(a, x + 80, x + 119); a.g(x + 120, x + 127)
    a.cand([[x + 11 + 3 * k, 9 - int(k * 1.4)] for k in range(7)] + [[x + 34, -1], [x + 37, -1], [x + 40, -1]] + [[x + 47 + 3 * k, -1 - int(k * 1.4)] for k in range(7)] + [[x + 70, -11], [x + 73, -13], [x + 76, -11]] + [[x + 84 + 3 * k, -9 + int(k * 1.45)] for k in range(12)])
    seen(a, x + 74, top(20) - 4, 'candle'); a.foe(x + 20, r=1, fly=True); a.foe(x + 56, r=-9, fly=True); a.foe(x + 98, r=-5, fly=True); a.foe(x + 109, r=1, fly=True)
    a.cps += [[x + 32, top(10)], [x + 68, top(20)]]
    toy(a, 'zip', x, 36, zips=[{'path': [[8.2, .05], [30, 9.95]]}], calm='ZIPPED!', bank=[0, 8], way=[['pad', 0], ['at', 30, 36, 10]], hop=1, quilt=[[30, 43, 10]])
    toyr(a, 'zip', x + 36, 36, top(10), zips=[{'path': [[8.2, .05], [30, 9.95]]}], calm='ZIPPED!', bank=[0, 8], way=[['pad', 0], ['at', 30, 36, 10]], hop=1, quilt=[[30, 43, 10]])
    toyr(a, 'zip', x + 72, 56, top(20), zips=[{'path': [[8.2, .05], [48, -19.9]]}], calm='ALL THE WAY DOWN!', bank=[0, 8], way=[['pad', 0], ['at', 49, 55, -20]], hop=1)
    level(a, x, x + 127)

# ---- 5 THE POP-UP BOOK: what she says comes true
def book1(a, visible=None):     # safe: one word, one jump on the page corner, one bridge
    x = a.c; a.g(x, x + 7); pit(a, x + 8, x + 24); a.g(x + 25, x + 30)
    a.cand([[x + 10 + 2 * k, 9] for k in range(7)]); visible and seen(a, x + 16, 6, visible)
    toy(a, 'book', x, 31, words=['bridge'], tab=3, bridge=[8, 25, .05], calm='THE END!', bank=[0, 8], way=[['at', 25, 30, 0]])
def book2(a):                   # she tells it herself now: "and the floor was LAVA!" onto the books. "And there was a DRAGON!" jump
    x = a.c; a.g(x, x + 45)
    a.cand([[x + 8 + 6 * k, 9] for k in range(6)] + [[x + 11 + 6 * k, 11] for k in range(5)])
    toy(a, 'book', x, 46, lava=[5, 40], auto=['lava', 'dragon'], steps=[[7 + 6 * k, .95, 2.4] for k in range(6)], calm='THE END!', bank=[0, 5], way=[['at', 41, 46, 0]])
def book3(a, golden=True):      # a balloon goes nowhere without hot air. And what is hot?
    x = a.c; a.g(x, x + 29); wall(a, x + 22, x + 25, 8)
    a.cand([[x + 9, 9], [x + 13, 8], [x + 18, 6], [x + 18, 4], [x + 23, 2], [x + 25, 2], [x + 28, 9]])
    if golden: gold(a, x + 18, 1)
    toy(a, 'book', x, 30, words=['balloon', 'lava'], tab=3, lava=[7, 22], steps=[[7.4, 1, 3.8], [12.5, 1, 3.6]], balloon={'dx': 17, 'w': 3, 'h0': 1, 'h1': 8.5}, calm='THE END!', bank=[0, 7], way=[['pad', 1], ['pad', 2], ['pad', 3], ['at', 22, 26, 8]])

# ---- 6 THE SPARK: nodes on a wire, always forwards; where there are two ways, JUMP is the high one
def _wirecand(a, x, pts, n=2):  # sparklers along the right way
    for (d0, h0), (d1, h1) in zip(pts, pts[1:]):
        for k in range(n): u = (k + .5) / n; a.cand([[x + round(d0 + (d1 - d0) * u), max(1, round(10.4 - (h0 + (h1 - h0) * u)))]])
def spark1(a, visible=None):    # safe: one wire, up and over
    x = a.c; a.g(x, x + 9); pit(a, x + 10, x + 28); a.g(x + 29, x + 36)
    N = {'a': [8, 1.1], 'b': [13, 1.1], 'c': [17, 5.5], 'd': [22, 5.5], 'e': [27.5, 1.6]}; _wirecand(a, x, [N[k] for k in 'bcde'])
    visible and seen(a, x + 19, 1, visible)
    toy(a, 'spark', x, 37, nodes=N, wires=[['a', 'b'], ['b', 'c'], ['c', 'd'], ['d', 'e']], start='a', calm='ZAPPED!', bank=[0, 10], way=[['at', 29, 36, 0]])
def spark2(a):                  # corners now, and two of the wires end in the air
    x = a.c; a.g(x, x + 9); pit(a, x + 10, x + 36); a.g(x + 37, x + 44)
    N = {'a': [8, 1.1], 'b': [13, 3.2], 'c': [18, 7.4], 'x': [23, 8.4], 'd': [18.5, 1.4], 'e': [24, 3.2], 'f': [29, 7], 'y': [29.5, .9], 'h': [35.5, 1.6]}; _wirecand(a, x, [N[k] for k in 'abdefh'])
    toy(a, 'spark', x, 45, nodes=N, wires=[['a', 'b'], ['b', 'c'], ['b', 'd'], ['c', 'x'], ['d', 'e'], ['e', 'f'], ['e', 'y'], ['f', 'h']], cut=['x', 'y'], pick={'e': 1}, start='a', calm='ZAPPED!', bank=[0, 10], way=[['at', 37, 44, 0]])
def sparklong(a):               # one long ride over the whole city: four corners, three wires that end in the air, and two loops
    x = a.c; a.cps += [[x + 2, 12], [x + 105, 12]]; a.g(x, x + 9); pit(a, x + 10, x + 101); a.g(x + 102, x + 109)
    N = {'a': [8, 1.1], 'b': [13, 3.2], 'c': [18, 7.4], 'x': [23, 8.4], 'd': [18.5, 1.4], 'e': [24, 3.2], 'f': [29, 6.4], 'y': [29.5, .9], 'l1': [34, 5.4], 'l2': [39, 7], 'l3': [39.6, 9.4], 'l4': [36.4, 10.8], 'l5': [33.4, 9.2], 'l6': [35, 6.6], 'g': [45, 5],
         'h': [51, 9], 'i': [58, 9.6], 'j': [65, 4], 'z': [55, 1], 'h2': [50, 2], 'k': [70, 4], 'm': [75, 8], 'w': [80, 8.8], 'n': [75.6, 1.4], 'o': [81, 2.2], 'r1': [86, 6], 'r2': [90, 9.4], 'r3': [87.4, 11], 'r4': [84.6, 9], 'r5': [88, 5.6], 'q': [94, 4], 't': [100.5, 1.6]}
    P = 'a b d e f l1 l2 l3 l4 l5 l6 g h i j k n o r1 r2 r3 r4 r5 q t'.split(); _wirecand(a, x, [N[k] for k in P], 1); seen(a, x + 106, 8, 'candle')
    W = list(zip(P, P[1:])) + [('b', 'c'), ('c', 'x'), ('e', 'y'), ('g', 'h2'), ('h2', 'z'), ('k', 'm'), ('m', 'w')]
    toy(a, 'spark', x, 110, nodes=N, wires=[list(w) for w in W], cut=['x', 'y', 'z', 'w'], pick={'e': 1, 'g': 1}, start='a', calm='ZAPPED!', bank=[0, 10], way=[['at', 102, 109, 0]])
def spark3(a, golden=True):     # the way out is behind a door, and its switch is on a loop: round once, through the switch, and then high
    x = a.c; a.g(x, x + 9); pit(a, x + 10, x + 40); a.g(x + 41, x + 48)
    N = {'a': [8, 1.1], 'b': [13, 2.6], 'c': [17, 7.6], 'd': [18.5, .9], 'e': [24, 2.4], 's': [24.5, 5.6], 'r': [18.5, 4.2], 'x': [29.5, .9], 'g': [22.5, 8.4], 'p': [27, 9.6], 'j': [28, 6.6], 'i': [33, 7], 'k': [39.5, 1.6]}; _wirecand(a, x, [N[k] for k in 'abdesr']); _wirecand(a, x, [N[k] for k in 'cgjik'])
    if golden: gold(a, x + 27, 1)
    toy(a, 'spark', x, 49, nodes=N, wires=[['a', 'b'], ['b', 'c'], ['b', 'd'], ['d', 'e'], ['e', 's'], ['e', 'x'], ['s', 'r'], ['r', 'b'], ['c', 'g'], ['g', 'p'], ['g', 'j'], ['p', 'i'], ['j', 'i'], ['i', 'k']],
        doors={'1': 's'}, switches=['s'], cut=['x'], pick={'b': 1, 'e': 1}, start='a', calm='ZAPPED!', bank=[0, 10], way=[['at', 41, 48, 0]])
def show(a):                    # HE SETS THEM OFF: the bridge, eight launch pads, and nothing that can go wrong
    x = a.c; a.g(x, x + 37)
    toy(a, 'show', x, 38, pads=[5, 17, 29, 9, 21, 32, 13, 25], calm='SHHH!', bank=[0, 34], way=[['at', 36, 38, 0]])

# ---- 7 A GLASS OF WATER: fill it at the tap, carry it, pour it on the thistle, ride up on the flower
def glass1(a, visible=None):    # safe: one step on the way, and one third is enough
    x = a.c; a.g(x, x + 36); a.sol(x + 9, 10, x + 11, 11); a.sol(x + 23, 6, x + 30, 11); a.sol(x + 31, 8, x + 33, 11); a.sol(x + 34, 10, x + 35, 11)
    a.cand([[x + 9 + k, 8] for k in range(3)] + [[x + 24 + 2 * k, 4] for k in range(4)]); visible and seen(a, x + 27, 2, visible)
    toy(a, 'glass', x, 37, tap=4, pot=20, need=1, top=6, steps=[[9, 12, 2]], calm='SPLASHED!', bank=[0, 22], way=[['pad', 0], ['at', 23, 31, 6]])
def glass2(a):                  # a tower to come down from (step off it, a jump spills) and a set of bagpipes with a cold
    x = a.c; a.g(x, x + 46); a.sol(x + 8, 10, x + 9, 11); a.sol(x + 10, 8, x + 13, 11); a.sol(x + 32, 5, x + 39, 11); a.sol(x + 40, 7, x + 42, 11); a.sol(x + 43, 9, x + 45, 11)
    a.cand([[x + 10 + k, 6] for k in range(4)] + [[x + 33 + 2 * k, 3] for k in range(4)])
    toy(a, 'glass', x, 47, tap=4, pot=29, need=2, top=7, steps=[[8, 14, 2], [10, 14, 4]], pipes=[[24.5, .9, -1, 190, 0]], calm='SPLASHED!', bank=[0, 31], way=[['pad', 0], ['at', 32, 40, 7]])
def glass3(a, golden=True):     # the full glass, not one drop: up, down, and two pipers who don't take turns
    x = a.c; a.g(x, x + 54); a.sol(x + 8, 10, x + 9, 11); a.sol(x + 10, 8, x + 12, 11); a.sol(x + 22, 10, x + 23, 11); a.sol(x + 38, 3, x + 46, 11); a.sol(x + 47, 5, x + 48, 11); a.sol(x + 49, 7, x + 50, 11); a.sol(x + 51, 9, x + 53, 11)
    a.cand([[x + 10 + k, 6] for k in range(3)] + [[x + 39 + 2 * k, 1] for k in range(4)])
    if golden: gold(a, x + 35, 1)
    toy(a, 'glass', x, 55, tap=4, pot=35, need=3, top=9, steps=[[8, 13, 2], [10, 13, 4], [22, 24, 2]], pipes=[[20.5, .9, -1, 210, 0], [31, .9, -1, 170, 60]], calm='SPLASHED!', bank=[0, 37], way=[['pad', 0], ['at', 38, 47, 9]])
def granny(a):
    x = a.c; a.g(x, x + 13); toy(a, 'granny', x, 14, at=9, calm='SHHH!', bank=[0, 10], way=[['at', 11, 14, 0]])
def party(a, w, kids=0):        # the last stretch of the bonus and of the secret: fireworks (and every Kinan of the last minute)
    x = a.c; a.g(x, x + w - 1); toy(a, 'party', x, w, bank=[0, w], way=[['at', w - 6, w, 0]], **({'kids': 1} if kids else {})); return x

# ---- 8 A MOMENT AGO: his own echo holds the buttons
def echo1(a):                   # safe: one button, one door that shuts when he lets go
    x = a.c; a.g(x, x + 26); a.cand([[x + 10 + 2 * k, 10] for k in range(4)])
    toy(a, 'echo', x, 27, buttons=[[6, 0]], door=20, hold=1, echoes=1, delay=250, calm='LATE!', bank=[0, 19], way=[['at', 22, 27, 0]])
def echo2(a, visible=None):     # two buttons, at the same moment
    x = a.c; a.g(x, x + 28); a.sol(x + 11, 9, x + 13, 9); visible and seen(a, x + 12, 5, visible)
    a.cand([[x + 8 + k, 10] for k in range(3)])
    toy(a, 'echo', x, 29, buttons=[[5, 0], [15.5, 0]], door=22, echoes=1, delay=250, calm='LATE!', bank=[0, 21], way=[['at', 24, 29, 0]])
def echo3(a, golden=True):      # three buttons, three of him: and the last one is up on a shelf
    x = a.c; a.g(x, x + 34); a.sol(x + 17, 10, x + 25, 11); a.cand([[x + 7 + 2 * k, 10] for k in range(4)])
    if golden: gold(a, x + 20, 5)
    toy(a, 'echo', x, 35, buttons=[[4, 0], [13, 0], [22, 2]], door=28, echoes=2, delay=250, calm='LATE!', bank=[0, 27], way=[['at', 30, 35, 0]])
