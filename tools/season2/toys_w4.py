"""THE TOYS OF CHRISTMAS WORLD 4 (2026-12-23, an outside check: "the ideas are far better than the running and jumping between
them"): one toy to a level, each used three times: easy, then with something at stake, then with a thought in it. What they do is in
index.html ("TOYS OF CHRISTMAS WORLD 4"); here is where they stand. Every dx is columns from where the piece starts, every h rows
over the floor he stands on (he jumps 4; a block to bonk hangs at h 4). `bank` and `way` are for the robot: where he starts, and the
footholds in order, ['pad', which] or ['at', dx0, dx1, h]."""
from shapes import level, seen, gold, sh

def toy(a, kind, x, w, **o):
    a.extra.setdefault('toys4', []).append([kind, x, 12, dict(o, w=w)]); level(a, x, x + w - 1)
    if not getattr(a, 'level_rows', None): a.level_rows = []
    if ('toys4', 1, [2]) not in a.level_rows: a.level_rows.append(('toys4', 1, [2]))
    a.route.append(['toy', x, [kind], {}, x + w]); a.c = x + w
def top(h): return 12 - h                       # the row of a floor h rows up
def pit(a, c0, c1): a.hazards.append([c0, 13, c1, 14])
def wall(a, c0, c1, h, h0=0): a.sol(c0, top(h), c1, 11 - h0)

# ---- 23 THE WINDING KEY: ['lift', dx, h0, h1, wide, period, phase] and ['cart', dx0, dx1, h, wide, period, phase] run while it is wound
def key1(a, visible=None):      # safe: wind it, and the lift carries him over a wall nobody can jump
    x = a.c; a.g(x, x + 16); wall(a, x + 10, x + 12, 9)
    a.cand([[x + 7, 8], [x + 7, 5], [x + 10, 2], [x + 12, 2], [x + 14, 8], [x + 14, 10]])
    seen(a, x + 11, top(9) - 4, visible)
    toy(a, 'key', x, 17, knobs=[[2, 4]], run=420, pads=[['lift', 6, .6, 7.4, 3, 300, 0]], gears=[[4.2, 9, 20, 11, 1], [8.8, 6, 30, 16, -1]],
        bank=[0, 6], way=[['pad', 0], ['at', 10, 13, 9]])
def key2(a):                    # a pit, two carts that meet in the middle, and only so many seconds
    x = a.c; a.g(x, x + 6); pit(a, x + 7, x + 20); a.g(x + 21, x + 26)
    a.cand([[x + 8, 9], [x + 11, 8], [x + 13, 7], [x + 14, 7], [x + 16, 8], [x + 19, 9]]); a.foe(x + 14, r=5, fly=True)
    toy(a, 'key', x, 27, knobs=[[2, 4]], run=330, pads=[['cart', 7, 10.5, 0, 3, 260, 0], ['cart', 14.5, 18, 0, 3, 260, .5]], gears=[[9, 6, 26, 14, 1], [13.3, 8.6, 34, 18, -1], [18, 6.4, 24, 13, 1]],
        bank=[0, 7], way=[['pad', 0], ['pad', 1], ['at', 21, 26, 0]])
def key3(a, golden=True):       # three lifts, each with a beat of its own: stop them when they make a staircase. (The other way round, they lead back up to the golden one)
    x = a.c; a.g(x, x + 28); wall(a, x + 21, x + 23, 10)
    sh(a, x + 4, x + 7, top(9)); a.cand([[x + 4, 2], [x + 21, 1], [x + 23, 1], [x + 26, 8], [x + 26, 10]])
    if golden: gold(a, x + 5, 2)
    toy(a, 'key', x, 29, knobs=[[7, 4]], run=960, pads=[['lift', 11, .6, 6.6, 2, 480, 0], ['lift', 14, 1, 7.4, 2, 480, .5], ['lift', 17, 1.6, 8, 2, 480, .6]], gears=[[12.6, 9.4, 22, 12, 1], [16, 7, 30, 16, -1], [19.6, 9, 24, 13, 1]],
        bank=[0, 21], still=1, calm='TICKED OFF!', way=[['pad', 0], ['pad', 1], ['pad', 2], ['at', 21, 24, 10]])

# ---- 19 ONE TICK: things = [look, wide, [[dx, h] at tick 0, 1, 2, ... round and round]]
def beat1(a, visible=None):     # safe: the plates are a little too high; one tick later they are a step
    x = a.c; a.g(x, x + 18); wall(a, x + 13, x + 15, 9)
    a.cand([[x + 7, 5], [x + 10, 4], [x + 11, 4], [x + 13, 2], [x + 15, 2], [x + 17, 8]]); seen(a, x + 14, top(9) - 3, visible)   # (one row lower: a tablet's top bar hid it)
    toy(a, 'beat', x, 19, knobs=[[2, 4]], things=[['plates', 2.5, [[6, 6.4], [6, 3.2], [6, .8]]], ['cake', 3, [[9.4, 6.2]]]], bank=[0, 13], way=[['pad', 0], ['pad', 1], ['at', 13, 16, 9]])
def beat2(a):                   # a pit: the dog jumps over it and back, the popcorn goes up and down. Which tick is a bridge?
    x = a.c; a.g(x, x + 6); pit(a, x + 7, x + 18); a.g(x + 19, x + 24)
    a.cand([[x + 9, 10], [x + 11, 7], [x + 14, 7], [x + 16, 8], [x + 20, 9]])
    toy(a, 'beat', x, 25, knobs=[[2, 4]], calm='PAUSED!', things=[['popcorn', 4.4, [[8.6, 6.4], [8.6, 1.2], [8.6, 4.4]]], ['dog', 4.2, [[3.2, 1], [8, 4.8], [13.6, 1.8], [18.8, 1], [13.6, 1.8], [8, 4.8]]]], bank=[0, 7], way=[['pad', 0], ['pad', 1], ['at', 19, 24, 0]])
def beat3(a, golden=True):      # three things, each with a round of its own: one tick makes a way to the golden one, another a way over the wall
    x = a.c; a.g(x, x + 25); wall(a, x + 20, x + 22, 11)
    sh(a, x + 4, x + 6, top(9.6) if False else 2); a.cand([[x + 4, 1], [x + 10, 10], [x + 20, 0], [x + 22, 0], [x + 24, 8]])
    if golden: gold(a, x + 5, 1)
    toy(a, 'beat', x, 26, knobs=[[5, 4]], calm='PAUSED!', things=[['plates', 2.5, [[9, 6.8], [9, 2.6]]], ['cake', 2.5, [[12.6, 1.6], [12.6, 8.6], [12.6, 5.4]]], ['balloon', 2.5, [[16.4, 5], [16.4, 8.4], [16.4, 2], [16.4, 5.4]]]], bank=[0, 20], way=[['pad', 0], ['pad', 1], ['pad', 2], ['at', 20, 23, 11]])

# ---- 21 THE CRANE: knobs [dx, h, 'go' (the trolley, stop by stop) or 'hook' (lower, let go; or fetch it again)]
def crane1(a, visible=None):    # safe: drive the girder over the pit and put it down. (Lowered here and lifted again with him on it, it is the way up to the heart)
    x = a.c; a.g(x, x + 14); pit(a, x + 15, x + 22); a.g(x + 23, x + 27)
    a.cand([[x + 7, 10], [x + 9, 10], [x + 16, 9], [x + 18, 9], [x + 20, 9], [x + 22, 9]]); seen(a, x + 8, top(9), visible)
    toy(a, 'crane', x, 28, knobs=[[1, 4, 'go'], [4, 4, 'hook']], calm='HARD HAT AREA!', load='girder', lw=9, stops=[10.5, 19], floors=[.7, 0], bank=[0, 15], way=[['pad', 0], ['at', 23, 27, 0]])
def crane2(a):                  # tell it UP and OVER, and hop on while it beeps: the other side is six rows high
    x = a.c; a.g(x, x + 6); pit(a, x + 7, x + 17); a.g(x + 18, x + 27); wall(a, x + 18, x + 21, 6)
    a.cand([[x + 8, 9], [x + 10, 7], [x + 11, 4], [x + 13, 4], [x + 15, 4], [x + 19, 5], [x + 21, 5], [x + 24, 8]])
    toy(a, 'crane', x, 28, knobs=[[1, 4, 'hook'], [4, 4, 'go']], calm='HARD HAT AREA!', load='girder', ride=1, rest=.4, high=5.4, lw=5, stops=[9.6, 15.4], bank=[0, 7], way=[['pad', 0], ['at', 18, 22, 6]])
def crane3(a, golden=True):     # gravel: two loads against the wall are a ramp; one load in the other place is a step to the golden one
    x = a.c; a.g(x, x + 26); wall(a, x + 19, x + 21, 9)
    sh(a, x + 6, x + 8, top(6)); a.cand([[x + 6, 5], [x + 8, 5], [x + 19, 2], [x + 21, 2], [x + 24, 8], [x + 14, 8]])
    if golden: gold(a, x + 7, 5)
    toy(a, 'crane', x, 27, knobs=[[1, 4, 'go'], [4, 4, 'hook']], calm='HARD HAT AREA!', load='gravel', rest=8, stops=[7.5, 11, 17], bank=[0, 19], way=[['at', 19, 22, 9]])

# ---- 22 THE SHY SKELETONS: who = [look, wide, h of its back, home, from, to, only a scare?]: it creeps up on him between `from` and `to` while he looks the other way
def bones1(a, visible=None):    # safe (it only says BOO): it follows him to a wall that is too high, and then it is the step he needs
    x = a.c; a.g(x, x + 24); wall(a, x + 18, x + 20, 6)
    a.cand([[x + 12, 9], [x + 14, 9], [x + 18, 5], [x + 20, 5], [x + 22, 8]]); seen(a, x + 12, top(7), visible)
    toy(a, 'bones', x, 25, calm='SHHH!', who=[['tri', 4, 3, 3, 3, 17.4, 1]], bank=[0, 18], way=[['pad', 0], ['at', 18, 21, 6]])
def bones2(a):                  # a pit, and one on the other side that rolls over on its rail as soon as he turns his back. Look again when it is in the middle
    x = a.c; a.g(x, x + 7); pit(a, x + 8, x + 18); a.g(x + 19, x + 30)
    a.cand([[x + 10, 8], [x + 13, 7], [x + 16, 8], [x + 22, 9], [x + 24, 9]])
    toy(a, 'bones', x, 31, calm='SHHH!', who=[['neck', 5, 2, 20, 4, 27, 0]], rails=[[2, 28]], bank=[0, 8], way=[['pad', 0], ['at', 19, 30, 0]])
def bones3(a, golden=True):     # one on each side: whichever way he looks, the other one moves
    x = a.c; a.g(x, x + 26); wall(a, x + 20, x + 22, 9)
    sh(a, x + 7, x + 9, top(9)); a.cand([[x + 7, 2], [x + 9, 2], [x + 14, 9], [x + 20, 2], [x + 22, 2], [x + 24, 8]])
    if golden: gold(a, x + 8, 2)
    toy(a, 'bones', x, 27, calm='SHHH!', who=[['tri', 4, 3, 2, 2, 19.4, 0], ['ptero', 3, 6, 15.5, 5, 19.5, 0]], bank=[0, 20], way=[['pad', 0], ['pad', 1], ['at', 20, 23, 9]])

# ---- 20 SET THE CLOCK: hours are 0..3 = 12, 3, 6, 9 o'clock. doors=[dx, wide, high, [hours]], birds=[dx, h, wide, [hours]], mouse=[hole, runs to, [hours]]. `need` = the hour the robot wants before each step of its way
def hour1(a, visible=None):     # safe: the door opens at 3. (At 6 a cuckoo comes out: the way up to the heart)
    x = a.c; a.g(x, x + 19); wall(a, x + 13, x + 15, 9, 3)
    a.cand([[x + 8, 8], [x + 10, 8], [x + 13, 2], [x + 15, 2], [x + 14, 11], [x + 18, 9]]); seen(a, x + 9, top(7), visible)
    toy(a, 'hour', x, 20, knobs=[[2, 4]], calm='CLOSED TODAY!', hour=0, doors=[[13, 3, 3, [1]]], birds=[[8, 3, 3, [2]], [11, 6, 2.4, [2]]], bank=[0, 16], way=[['at', 16, 20, 0]], need=[1])
def hour2(a):                   # three porches that make one bridge to walk over, and only one hour brings them ALL out: the hour is the riddle, not the hop. (At 6 the mouse comes, too. The cocoa costs no heart: TRY AGAIN)
    x = a.c; a.g(x, x + 10); pit(a, x + 11, x + 21); a.hazards[-1].append('soft'); a.g(x + 22, x + 27)
    a.cand([[x + 12, 8], [x + 13, 8], [x + 16, 7], [x + 17, 7], [x + 20, 8], [x + 21, 8]]); w = 11 / 3
    toy(a, 'hour', x, 28, knobs=[[2, 4]], calm='CLOSED TODAY!', hour=0, birds=[[11, 0, w, [1, 3]], [11 + w, 0, w, [3]], [11 + 2 * w, 0, w, [2, 3]]], mouse=[[8.6, .5, [2]]], bank=[0, 11], way=[['pad', 0], ['pad', 1], ['pad', 2], ['at', 22, 27, 0]], need=[3, 3, 3, 3])
def hour3(a, golden=True):      # two clocks, one time: 3 gets him up, but the last cuckoo only comes at 6. (And what opens at midnight?)
    x = a.c; a.g(x, x + 27); wall(a, x + 19, x + 23, 9, 2); a.sol(x + 23, 10, x + 23, 11)
    a.cand([[x + 9, 8], [x + 11, 5], [x + 15, 3], [x + 19, 2], [x + 21, 2], [x + 23, 2], [x + 19, 11], [x + 26, 8]])
    if golden: gold(a, x + 21, 11)
    toy(a, 'hour', x, 28, knobs=[[2, 4], [11, 10]], calm='CLOSED TODAY!', hour=3, doors=[[19, 4, 2, [0]]], birds=[[6.9, 3, 2.6, [1]], [9.9, 6, 4.3, [1, 2]], [15.3, 8, 2.6, [2]]], mouse=[[15.6, .5, [1]]], bank=[0, 19], way=[['pad', 0], ['pad', 1], ['pad', 2], ['at', 19, 24, 9]], need=[1, 1, 2, 2])

# ---- 24 THE FIREWORKS: a battery ('a', 'b') sends up stars [dx, h, wide, frames after the first one]; they hang there for `hold` frames, sinking a little
def fuse1(a, visible=None):     # safe: light it, and there is a staircase in the sky
    x = a.c; a.g(x, x + 18); wall(a, x + 14, x + 16, 9)
    a.cand([[x + 7, 5], [x + 8, 5], [x + 11, 2], [x + 14, 2], [x + 16, 2], [x + 18, 8]]); seen(a, x + 15, top(9) - 4, visible)
    toy(a, 'fuse', x, 19, knobs=[[2, 4, 'a']], calm='HAPPY NEW YEAR!', sets={'a': [[6.6, 3.2, 2.8, 0], [10.3, 6.3, 2.8, 12]]}, hold=360, bank=[0, 14], way=[['pad', 0], ['pad', 1], ['at', 14, 17, 9]])
def fuse2(a, golden=True):      # a wide pit and two batteries: the first is the bridge; light both, and they lead up to the golden one
    x = a.c; a.g(x, x + 8); pit(a, x + 9, x + 22); a.g(x + 23, x + 28); sh(a, x + 18, x + 20, top(9))
    a.cand([[x + 10, 8], [x + 14, 7], [x + 18, 8], [x + 18, 2], [x + 20, 2], [x + 26, 8]])
    if golden: gold(a, x + 19, 2)
    toy(a, 'fuse', x, 29, knobs=[[1, 4, 'a'], [5, 4, 'b']], calm='HAPPY NEW YEAR!', sets={'a': [[9.4, .6, 3.8, 0], [13.6, 1, 3.8, 14], [17.8, .7, 4, 28]], 'b': [[11.8, 3.9, 2.6, 0], [15, 6.8, 2.4, 14]]}, hold=270, bank=[0, 9], way=[['pad', 0], ['pad', 1], ['pad', 2], ['at', 23, 28, 0]])
def fuse3(a):                   # with the snow right behind him: it lights itself, a bridge to RUN over, and behind him it goes out star by star
    x = a.c; a.g(x, x + 8); pit(a, x + 9, x + 21); a.g(x + 22, x + 25)
    a.cand([[x + 10, 8], [x + 14, 7], [x + 18, 8]])
    toy(a, 'fuse', x, 26, auto=2, sets={'a': [[9 + 3.25 * k, 0, 3.25, 8 * k] for k in range(4)]}, hold=130, bank=[0, 9], way=[['pad', 0], ['pad', 1], ['pad', 2], ['pad', 3], ['at', 22, 26, 0]])
def again(a):                   # the finale: this world's toys once more, one after another, dressed for the party
    x = a.c; a.g(x, x + 5); pit(a, x + 6, x + 14); a.g(x + 15, x + 17); a.cand([[x + 9, 6], [x + 11, 6]])
    toy(a, 'beat', x, 18, knobs=[[2, 4]], calm='PARTY TIME!', things=[['dog', 4, [[3.4, 1], [8.4, 2.2], [15, 1], [8.4, 2.2]]]], bank=[0, 6], way=[['pad', 0], ['at', 15, 18, 0]])
    x = a.c; a.g(x, x + 18); wall(a, x + 14, x + 16, 6); a.cand([[x + 14, 5], [x + 16, 5]])
    toy(a, 'bones', x, 19, calm='PARTY TIME!', hat=1, who=[['tri', 4, 3, 2, 2, 13.4, 0]], bank=[0, 14], way=[['pad', 0], ['at', 14, 17, 6]])
    x = a.c; a.g(x, x + 13); wall(a, x + 9, x + 11, 9); a.cand([[x + 9, 2], [x + 11, 2]])
    toy(a, 'key', x, 14, knobs=[[1, 4]], calm='PARTY TIME!', run=420, pads=[['lift', 5, .6, 7.4, 3, 300, 0]], gears=[[3.2, 9, 20, 11, 1], [7.8, 6, 30, 16, -1]], bank=[0, 5], way=[['pad', 0], ['at', 9, 12, 9]])
