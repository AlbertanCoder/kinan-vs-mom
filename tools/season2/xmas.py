"""THE CHRISTMAS LEVELS (levels/xmas/, 2026-12): four worlds of six, a gift for Kinan's Christmas visit.
python3 tools/season2/xmas.py rewrites them. Off the world map, on their own screen (index.html "THE CHRISTMAS LEVELS"; the
cast, the clues, the Christmas boss fights and the present are in "THE CHRISTMAS CAST"). Each one can be a player's first
level with Season 2's moves, so every new move is taught by a line that holds Kinan still.
The mystery: all the presents vanish from the truck. The magpies (they took the star), Santa Claws (the Raccoon King: he was
GIVING presents), then the snowy trail to the Grumpy Snowman, who had never had one. One is still missing, Kinan's: Vader is
asleep in it (the hints: 3 he is covered in wrapping paper, 6 the present is warm, and purring). Running gag: the TOQUE.
World 2 (7-12) THE LOST SLEIGH: a beeper, then hoofprints, then a MOOSE pulling it. World 3 (13-18) THE FROZEN FESTIVAL:
naughty elves, the Humbug, the Blizzard Wizard. World 4 (19-24) THE STOLEN MIDNIGHT:
everybody stopped a clock, so that the holiday would not end.
25 and up are the bonus climbs, one to a world: 25 the tallest tree, 26 the snoring hill, 27 the frozen wheel, 28 the midnight rocket (climb() below).
29 OOPS, IT'S JULY: the secret level behind MIDNIGHT (index.html OOPS, IT'S JULY): the clock kept turning, and it is summer.
After a change: node tools/levels-manifest.mjs"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lvgen import *
import shapes   # each piece in four shapes, taken in turn
import toys_w3 as t3   # World 3's toys: one to a level, three uses (13 to 18)
import climbs   # the three rising climbs that are not ladders (11, 17, 23)
import toys_w1 as T1   # World 1: one toy a level
import toys_w4   # World 4: one toy to a level (index.html TOYS OF CHRISTMAS WORLD 4)
import toys_w2 as t2   # World 2's toys (7-12), one to a level
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'levels', 'xmas') + '/'
HD = 'THE CHRISTMAS LEVELS: made by tools/season2/xmas.py. Candles are candy canes.'
def world(walk, fly): return {'n': 25, 'treat': 'candycane', 'walk': walk, 'fly': fly}
SNOW = world(['gingerbread', 'snowball', 'penguin'], ['bauble'])
SNOWMEN = world(['snowman', 'gingerbread', 'snowball'], ['bauble'])
CITY = world(['snowball', 'gopher', 'penguin'], ['magpie', 'bauble'])
ROOF = world(['raccoon', 'snowball', 'gingerbread'], ['bauble', 'pigeon'])
SHOP = world(['toysoldier', 'elf', 'jumpgift'], ['bauble'])
HOME = world(['sock', 'roomba', 'jumpgift'], ['bauble', 'plane'])

# the challenge builds up, level by level and world by world (the owner, 2026-12-23: "progressive, getting harder"): L.tier is how
# wide the gaps are (0.45: 4 tiles, 0.8: 5; he clears 6; 15 is all ice, so its gaps stay 3) and how busy the runs (0.55: one monster more, 0.75: fliers too)
RAMP = {1: .10, 2: .16, 3: .22, 4: .28, 5: .34, 6: .40,   7: .20, 8: .42, 9: .46, 10: .50, 11: .53, 12: .56,
        13: .30, 14: .55, 15: .44, 16: .62, 17: .66, 18: .70,   19: .44, 20: .68, 21: .74, 22: .78, 23: .82, 24: .76,   25: .30, 26: .44, 27: .57, 28: .72,   29: .36}   # 25 and up: the bonus climbs
# (7, 13 and 19 come right after a big boss: a breather, easier than what came before; Shad, 2026-12-23)
# the levels a clumsy robot found too soft for their world (tools/s2-sweep.mjs --clumsy): busier runs, the same pits
BUSY = {8: .60, 11: .60, 12: .76, 15: .76, 18: .90}
CLIMB = {4: .6, 11: .68, 17: .8, 23: .82}   # how fast what rises comes up behind him
# the lay of the land, one per place (tools/season2/land.py): how many rows it rises, what kind of ground, how lively
LAND = {1: (3, 'hills', .8), 2: (3, 'mix', .7), 3: (4, 'steps', .9), 4: (3, 'steps', .7), 5: (4, 'mix', .8), 6: (2, 'steps', .7),
        7: (3, 'steps', .7), 8: (3, 'hills', .8), 9: (3, 'steps', .9), 10: (4, 'mix', .8), 11: (5, 'steps', .8), 12: (5, 'mix', .8),
        13: (3, 'hills', .8), 14: (4, 'mix', .8), 15: (4, 'steps', .8), 16: (4, 'mix', .8), 17: (6, 'climb', .9), 18: (5, 'climb', .9),
        19: (3, 'steps', .7), 20: (4, 'steps', .8), 21: (5, 'steps', .9), 22: (3, 'steps', .8), 23: (4, 'steps', .8), 24: (4, 'mix', .8),
        25: (3, 'hills', .8), 26: (3, 'hills', .8), 27: (3, 'mix', .8), 28: (4, 'mix', .8), 29: (2, 'hills', .5)}
# how wide the pits are, in turn: never the same one twice running (he clears 6)
PITS = [(.0, [2, 2, 3, 2]), (.15, [2, 3, 2, 3, 2]), (.3, [3, 2, 3, 3, 2]), (.45, [3, 4, 2, 3, 4]), (.6, [4, 3, 4, 3, 4]), (.75, [4, 3, 5, 3, 4])]   # as wide as in Worlds 1 to 3 (2026-12-24, Shad: it was harder than the original)
# the garland of bells in each level, a carol in four parts (index.html T1_TUNES). None in 6 (everybody is asleep) and 16 (its own toy is bells he must NOT touch)
TUNES = {1: 'jingle', 2: 'deck', 3: 'house', 4: 'jolly', 5: 'tree', 7: 'wish', 8: 'king', 9: 'jingle', 10: 'joy', 11: 'deck', 12: 'house', 13: 'wish', 14: 'jolly', 15: 'king',
         17: 'tree', 18: 'joy', 19: 'auld', 20: 'jolly', 21: 'jingle', 22: 'king', 23: 'auld', 24: 'auld', 25: 'tree', 26: 'jolly', 27: 'joy', 28: 'wish', 29: 'jingle'}
# Lines left out of the levels (2026-12-24, Shad: "there's some spots where they're talking too much"): chatter that came right on top of another line.
# They are dropped when a level is written, so that not one brick or present moves
QUIET = ["It's... around.", 'somebody built the biggest snow forts EVER', 'Robin. NOT now.', 'can I hear WIND on the phone? Are you on a ROOF', "just on... a very high floor", 'WOW. A real toy workshop!',
         'a SLEIGH up there?!', 'Whose is it?', 'He tells jokes in his SLEEP.', 'Pancakes first, dear.', 'I can hear wind. Again.', "I'm... upstairs, Mom!", 'Not in front of the big man.',
         "Everybody stay together! And where's your toque", 'MOTHER!', 'The lights are back ON!', 'Just a little bit more. Easy', "I've never been so happy to be this COLD",
         'That gift had a snowball launcher in it']   # (13: the gift there holds hot chocolate)
def lv(W, n, name, theme, song, tier, hazard):
    W = dict(W, n=25 + (n - 1) // 6)   # (each Christmas world has its own number, so no two levels claim one slot)
    L = Level(W, 'xmas-%d' % n, (n - 1) % 6 + 1, name, theme, hazard=hazard, flags={'crawl': True, 'song': song})
    L.tier = RAMP.get(n, tier); L.busy = BUSY.get(n, L.tier); L.xn = n; _pw[0] = 0; L.land = LAND.get(n); L.gn = n
    L.quiet = QUIET
    L.talk_run, L.talk_max = 4.2, 14   # how fast he really gets along (robot runs: 3.7 columns a second), and how far a line may be moved
    L.tune = TUNES.get(n)
    L.rope_rd_max = 0.0 if n < 19 else 0.45    # the easy rope gaps: two ropes, close together (World 4: three)
    return L

_hb, _pw = Act.highblock, [0]
XW = lambda n: min(3, n - 25) if n > 24 else (n - 1) // 6      # which Christmas world (0-3) a level belongs to
OLD, NEW = ['popper', 'tree', 'cake', 'lasso'], ['toque', 'boots', 'mug', 'watch']
def highblock(self, gift=None, v=None):   # every high block holds a Christmas power: the world's own new one first, then snowballs, the tree, a cookie, the tinsel lasso
    n = self.L.xn; w = XW(n)
    if _pw[0] == 0: gift = NEW[w]
    elif gift is None: gift = OLD[(n + _pw[0]) % 4]
    _pw[0] += 1; _hb(self, gift=gift, **({} if v is None else {'v': v}))
def power(a, kind=None):   # a gift block with a power over the path
    x = a.c; a.run(10, foes=0); _pw[0] += 1
    a.tile('gift', x + 5, 8, kind or NEW[XW(a.L.xn)])
def lintel(a, c0, r, c1):   # the wall over a door: another top every time (level 17 keeps the plain one)
    a.sol(c0, r, c1, 7); k = f'door{c1 - c0}-{r}'; n = TOP.get(k, 0)
    if a.L.xn == 17: return
    TOP[k] = n + 1
    for d0, r0, d1, r1 in TOPS[(n + 1) // 2 % len(TOPS)]:
        a.sol((c1 if d0 > 0 else c0) + d0, max(r, r0), (c0 if d1 < 0 else c1) + d1, r1)
        if r0 > 1: a.L.lips.append([a] + a.solid[-1])   # (a bit sticking out of its side: with snow on it that was a ledge six rows up that nobody can jump to. lvgen.write takes it off again once the ground is laid. Shad, 2026-12-24)
TOP = {}; TOPS = [[], [(-1, 1, 1, 2)], [(-1, 6, -1, 7)], [(1, 6, 1, 7)], [(-2, 1, 2, 1)], [(-1, 4, 1, 5)], [(-1, 6, 1, 7)], [(-1, 2, -1, 3), (1, 2, 1, 3)], [(-2, 3, -1, 3)], [(1, 3, 2, 3)]]
@beat
def boards(self):
    x = self.c; self.g(x, x + 6); lintel(self, x + 3, 2, x + 4)
    for c in (x + 3, x + 4):
        for r in range(8, 12): self.tile('board', c, r)
    self.cand([[x + 6, 10]]); self.c += 7
Act.boards = boards
def sky(a, prize='candle'):   # World 2's boots: a cloud shelf a second jump reaches easily (and one good jump just), candy canes along it, a gift over it
    x = a.c; a.run(14, foes=1); k = TOP.setdefault('sky', 0) % 3; TOP['sky'] += 1
    for c, r in [[(c, 8) for c in range(4, 11)], [(c, 8) for c in range(3, 6)] + [(c, 7) for c in range(6, 9)] + [(c, 8) for c in range(9, 12)], [(c, 8) for c in range(3, 9)] + [(c, 6) for c in range(10, 13)]][k]: a.tile('shelf', x + c, r)
    a.cand([[x + c, 7 - (k == 1 and 5 < c < 9)] for c in range(4, 9)]); a.tile('gift', x + 7, 3 if k == 1 else 4, prize)
def icewall(a, mug=False):   # World 3: a wall of ice across the path. Hot chocolate melts it; two kicks break a block
    x = a.c; a.run(15, foes=0, cand=False)
    if mug: a.tile('gift', x + 3, 8, 'mug')
    lintel(a, x + 9, 1, x + 10); a.extra.setdefault('iceblocks', []).extend([[c, r] for c in (x + 9, x + 10) for r in range(8, 12)])
    a.cand([[x + 12, 10], [x + 13, 10]])
Act.highblock = highblock
from lvgen import beat
@beat
def gap(self, w=3):
    P = [p for t, p in PITS if self.L.tier >= t][-1]; w = P[self.L.gn % len(P)]; self.L.gn += 1
    x = self.c; self.hazards.append([x, 13, x + w - 1, 14]); self.arc(x, w, 8); self.c += w
Act.gap = gap

# each place plays its own way (2026-12-22, the grading: they looked different and played the same)
def zone(a, key):          # the whole act: 'ice' underfoot, 'wind' gusts, 'lowGrav' up in the clouds (never in a boss room)
    end = a.extra['arena']['col'] - 3 if a.extra.get('arena') else a.c - 1
    a.extra[key] = [[0, end]]
    if key == 'wind':      # no gust pushes him about while he thinks
        for p in a.extra.get('puzzles', []): a.extra[key][-1:] = [[a.extra[key][-1][0], p['col'] - 1], [p['col'] + 28, end]]
def belt(a, n, spd, foes=1):   # a run on the workshop's conveyor belt
    x = a.c; a.run(n, foes=foes); a.extra.setdefault('belts', []).append([x + 2, x + n - 3, 12, spd])
# the present-box puzzles: bonk a light switch and every red box and blue box in the level trades places. Each lock has its own
# switch in front of it, so no order of bonks can ever shut Kinan in
def lights(a): return a.extra.setdefault('circuit', {'switches': [], 'red': [], 'blue': []})
def boxgate(a, x, col):
    lintel(a, x, 1, x); lights(a)[col] += [[x, r] for r in range(8, 12)]
def lock(a):               # one switch, one wall of boxes
    x = a.c; a.run(13, foes=0, cand=False); lights(a)['switches'] += [[x + 4, 8], [x + 5, 8]]; boxgate(a, x + 9, 'red'); a.cand([[x + 11, 10], [x + 12, 10]])
def airlock(a):            # two walls, never both open: bonk, walk in, then bonk again INSIDE
    x = a.c; a.run(24, foes=0, cand=False); lights(a)['switches'] += [[x + 4, 8], [x + 5, 8], [x + 13, 8], [x + 14, 8]]; boxgate(a, x + 8, 'red'); boxgate(a, x + 18, 'blue')
    a.cand([[x + 11, 10], [x + 15, 10], [x + 20, 10], [x + 21, 10], [x + 22, 10]])
def boxbridge(a):          # a pit too wide to jump: the blue boxes are a bridge
    x = a.c; a.run(9, foes=0, cand=False); lights(a)['switches'] += [[x + 4, 8], [x + 5, 8]]; w = a.c
    a.hazards.append([w, 13, w + 9, 14]); lights(a)['blue'] += [[w + k, 12] for k in range(10)]
    a.cand([[w + k, 10] for k in (2, 3, 6, 7)]); a.c += 10; a.run(6, foes=0)
# the puzzle rooms (2026-12-23, Shad: "he likes puzzles"; index.html THE PUZZLE ROOMS): one screen, one idea each, dealt anew on
# every play. The ground under one is flat; the walls, the blocks and the door are the engine's
PZ_SAY = {
    'song': ('dad', ['DAD', "These chimneys can SING, bud! Watch the puffs, then hop on them in the same order."],
             ['DAD', "Say it out loud, bud: this one, then that one. And if something smells... that was the chimney. Honest."],
             ['DAD', "Bravo, bud! Now that's what I call a SOOT-ophone solo!"]),
    'scale': ('chenoa', ['CHENOA', "The door only opens when both sides weigh the SAME, little bro. Bonk the presents onto the scale!"],
              ['CHENOA', "Add up the numbers, little bro. If it goes CLONK, bonk one of them off again and try a different one."],
              ['DAD', "I stood on a scale once, bud. It said: ONE AT A TIME, PLEASE."]),
    'socks': ('grandma', ['GRANDMA (EDMONTON)', "(whispering) Who hung these stockings all wrong? Swap them around until every card is true, sweetheart."],
              ['GRANDMA (EDMONTON)', "(whispering) Find the one with only ONE place to go, dear. Then see who fits beside them."],
              ['DAD', "(asleep) Zzz... my sock has a hole in one... zzz... best golf sock I ever had... zzz."]),
    'puck': ('shad', ['SHAD', "The puck slides until it HITS something, bud. Bonk the arrows and put it in the net!"],
             ['SHAD', "Think backwards, bud. Where does it have to STOP, so the last shot goes in?"],
             ['DAD', "What do you call a penguin on a hockey rink, bud? The REF. Look at the outfit!"]),
    'train': ('grandpa', ['GRANDPA', "In my day the cars were in the RIGHT order. Bonk the turntable until our train looks like the sign."],
              ['GRANDPA', "Fix the very LAST car first. Bring it up to the engine, then turn the whole train around."],
              ['DAD', "Never stand behind a train with a cold, bud. It goes ah... ah... ah-CHOO-CHOO!"]),
    'bake': ('mom', ['MOM', "Somebody ripped up my secret recipe! Three things, in the right order. Bake one, look at the board, try again."],
             ['MOM', "A green check is perfect, sweetie. A question mark means: right thing, wrong SPOT."],
             ['DAD', "That cookie is so good, bud, I'd marry it. Don't tell your mother. ...She heard me."]),
    'lights': ('annie', ['ANNIE', "The gate has no power, detective! Every bulb you bonk flips itself AND the ones beside it. Light them ALL!"],
               ['ANNIE', "Go from left to right, detective. If a bulb is still dark, bonk the one right AFTER it."],
               ['DAD', "How many dads does it take to change a light bulb, bud? None. We say it's FINE, and sit in the dark."]),
    'beam': ('chenoa', ['CHENOA', "It's a light made of ICE, little bro! Turn the mirrors until it hits the crystal by the door."],
             ['CHENOA', "Follow the light with your finger, little bro. Find the mirror where it goes wrong, and turn THAT one."],
             ['DAD', "I was scared of mirrors once, bud. Then I took a good look at myself. Now I'm TERRIFIED."]),
    'elves': (None, ['A NAUGHTY ELF', "Tee hee! The key is under ONE hat. And only ONE of us is telling the truth!"],
              ['GRANDPA', "(on the phone) Pretend the key is under the red hat. How many elves would be right? It has to be ONE."],
              ['DAD', "Never trust an elf with a secret, bud. They always come up a little SHORT."]),
    'clocks': ('dad', ['DAD', "Every row of clocks has a secret rule, bud. Work it out, set the last one, and ring the bell!"],
               ['DAD', "Count how many hours it jumps, bud. Is it always the same jump? Or back and forth? Or more every time?"],
               ['DAD', "I ate a clock once, bud. It was very TIME-consuming."]),
    'crane': ('shad', ['SHAD', "Stack ALL the beams on the truck, bud. One at a time, and NEVER a big one on a small one!"],
              ['SHAD', "The BIG one has to go on the truck first, bud. So park the little ones on the other spot."],
              ['DAD', "I had a really good joke about that crane, bud. But it might go right over your head."]),
    'rush': ('chenoa', ['CHENOA', "See the plate over your head, little bro? Bonk the bell over the table that ORDERED it!"],
             ['CHENOA', "Say the orders out loud, little bro: burger, corn, water! And keep your eyes on who MOVES."],
             ['DAD', "Best glass of water I ever had, bud. A little DRY, though."]),   # (the July level's own: none of the twelve)
    'art': ('chenoa', ['CHENOA', "Somebody mixed up the painting, little bro! Slide the pieces back. And hands OFF the real dinosaurs."],
            ['CHENOA', "Do the top row first, little bro. Then go round and round with the rest."],
            ['DAD', "What do you call a dinosaur with a toque over his ears, bud? Anything you like. He can't HEAR you!"]),
    'jugs': ('chenoa', ['CHENOA', "The lock is thirsty, little bro! It wants an EXACT number of cups. Fill, pour, and DRINK what's too much."],
             ['CHENOA', "Pour one jug into the other, little bro. What doesn't fit stays behind. THAT is the clever part."],
             ['DAD', "The police took a picture of my cocoa, bud. It was a MUG shot."]),
    'ferry': ('dad', ['DAD', "There's ONE seat beside you, bud. Take everybody across, and watch who you leave ALONE together!"],
              ['DAD', "First trip, bud: who can you take, so that the ones you LEAVE get along? And later, you may bring somebody BACK."],
              ['DAD', "I used to be scared of cable cars, bud. But now I'm OVER it."]),
    'stars': ('annie', ['ANNIE', "Draw the star picture in ONE go, detective! Bonk one star after the other, and never use a line TWICE."],
              ['ANNIE', "Count the lines at every star, detective. Some pictures have two SPECIAL stars. START there!"],   # (true in all three: the first has none, the house and the hard one have two)
              ['DAD', "Santa's house has a special room for this, bud. The DRAWING room!"]),
    # the last level's own case. The rest of its lines are in index.html (CASE_SAY)
    'case': (None, ['KINAN', "Six clues in bags. Six suspects in a row. Whose is whose? Bonk the block under the right one!"],
             ['GRANDPA', '(on the phone) Read EVERY word on that board, Kinan. And when you think you have the thief... count the clues again.'],
             ['KINAN', "It was EVERYBODY!"]),   # (said the moment he rings the bell)
}
PZ_HINT2 = {'lights': ['ANNIE', "If the last one stays dark, bonk the FIRST bulb and go again."]}   # the second sentence of a hint (easy and medium, four bulbs: without it the hint often ended with one dark bulb; with five, on hard, that never happens)
def room(a, kind, before=2, after=8, light=0):   # light: one step easier (a level right after a big boss is a breather)
    who, say_in, hint, done = PZ_SAY[kind]
    if before: a.run(before, foes=0, cand=False)
    x = a.c; a.g(x, x + 27); shapes.level(a, x, x + 27)
    p = {'kind': kind, 'col': x}
    if who: p['who'] = who
    if light: p['light'] = light
    p['say'] = {'in': say_in, 'hint': hint, 'done': done}
    if kind in PZ_HINT2: p['say']['hint2'] = PZ_HINT2[kind]
    a.extra.setdefault('puzzles', []).append(p); a.c += 28
    if after: a.run(after)
    return x
_wr = Level.write
def write(self, path, header):   # nobody on foot stands where a jump over a pit comes down (2026-12-23, the inspection: an elf in level 4 did)
    for a in self.acts:
        for h in a.hazards:
            for f in a.foes:
                if f[1] >= 11 and h[2] < f[0] <= h[2] + 4:
                    free = [c for c in range(h[2] + 5, h[2] + 10) if any(g[0] <= c <= g[1] for g in a.ground) and not any(q[0] - 2 <= c <= q[2] + 3 for q in a.hazards) and not any(q[0] - 1 <= c <= q[2] + 1 for q in a.solid) and not any(g is not f and abs(g[0] - c) < 2 for g in a.foes)]
                    print(f'  {self.id}: a monster at {f[0]} moves to {free[0] if free else "(nowhere: gone)"}, a pit ends at {h[2]}')
                    f[0] = free[0] if free else -99
        a.foes = [f for f in a.foes if f[0] != -99]
    _wr(self, path, header)
    # no padding after commas and colons, never inside a text: the whole game is kept for playing offline, and that has a limit
    import re
    t = open(path, encoding='utf-8').read(); i = t.index('KinanLevels.register('); parts = re.split(r'("(?:[^"\\]|\\.)*")', t[i:])
    open(path, 'w', encoding='utf-8').write(t[:i] + ''.join(q if k % 2 else re.sub(r'([,:]) +', r'\1', q) for k, q in enumerate(parts)))
Level.write = write
def crowd(L, per100):   # World 4 is the busiest one (2026-12-23, an outside check: "7.0 monsters per 100 columns in World 3, 6.4 in World 4"): more of the place's own, spread over the runs that have the most room
    acts = L.acts; width = sum(a.c for a in acts); spots = []
    for a in acts:
        E = a.extra; ends = [x + 4 for x in [h[2] for h in a.hazards]]   # never where a jump comes down: five columns after a pit
        no = [(x - 1, x + 28) for x in [p['col'] for p in E.get('puzzles', [])]] + ([(E['arena']['col'] - 8, a.c)] if E.get('arena') else [])
        near = [m[0] for m in E.get('cast', [])] + [c for k in ('switches', 'red', 'blue') for c, r in E.get('circuit', {}).get(k, [])] + [c for c, r in E.get('iceblocks', [])] + [t[0] for k, v in a.tiles.items() if k in ('board', 'spring') for t in v]
        for r in a.route:
            if r[0] != 'run' or r[3].get('foes') == 0 or not r[2] or r[2][0] < 10: continue
            for c in range(max(r[1] + 3, 15), r[1] + r[2][0] - 2):
                if any(p <= c <= q for p, q in no) or any(abs(c - m) < 4 for m in near) or any(h[0] - 2 <= c <= e for h, e in zip(a.hazards, ends)): continue
                spots += [(a, c, r, 0)] + ([(a, c, r, 1)] if c >= 40 else [])   # (nothing flies at him in a part's first steps: a paper plane got nearly everybody two seconds into 19)
    n = 0
    while sum(len(a.foes) for a in acts) < per100 * width / 100:   # walkers keep three columns between them, fliers six
        def room_(s): return min([abs(f[0] - s[1]) for f in s[0].foes if (f[1] < 11) == bool(s[3])] + [20])
        spots = [s for s in spots if room_(s) >= (6 if s[3] else 3)]
        if not spots: print(f'  {L.id}: no more room for monsters ({sum(len(a.foes) for a in acts) / width * 100:.1f} per 100 columns)'); break
        a, c, r, fly = max(spots, key=lambda s: (-s[3], room_(s), s[1])); n += 1
        a.foe(c, fly=bool(fly))
def card(a, col, n): cast(a, col, 'clue', clue=('The top half of a recipe! It says what goes in FIRST.', 'The bottom half of a recipe! It says what does NOT go in.')[n], card=n)
def wheel(a, look):        # something big that turns: the festival's wheel, a clock's hands. Ride it up to the candles
    x = a.c; a.run(16, foes=0, cand=False)
    a.extra.setdefault('hands', []).extend([[x + 7, 6, [4], 620, d, 3, look] for d in (0, 120, 240)])
    a.cand([[x + 6, 1], [x + 7, 0], [x + 8, 1]])
    if a.L.xn >= 20: a.foe(x + 13)

def cast(a, col, who, row=GROUND, **o):   # somebody (or something, or a clue) standing at a column
    a.extra.setdefault('cast', []).append([col, row, who] + ([o] if o else []))
def clue(a, col, text): cast(a, col, 'clue', clue=text)

def boss_room(a, boss, cols=24):
    """a boss arena (docs/LEVEL-AUTHORING.md 4.7): real flat ground between its two gates"""
    x = a.c; a.g(x, x)
    a.extra.setdefault('floor', []).append([x + 1, x + cols + 9])
    a.extra['arena'] = {'col': x + 7, 'cols': cols, 'boss': boss}
    a.c = x + cols + 10

# ---- 1 SNOW DAY IN SASKATOON: the truck is empty. The toy: a snowball that grows as it rolls ----
# 2026-12-24 (Shad played it: "mimic, identically, exactly, how the original plays"): this level is laid out by hand from World 1's own pieces,
# at World 1's own heights: a flat first screen, 1-1's row of bricks and gifts, 1-2's hill with a shelf on it, 1-4's block fort and its trampoline
# with the high ledge, candle trails on the floor, 2-wide pits. No line of talk stops him.
import shapes as _sh
_sh.COUNT.update(highblock1=2, tower1=1, spring1=1)   # (the shapes it had before: levels 2 to 29 go on counting from there, so not one of them changes)
L = lv(SNOW, 1, 'SNOW DAY IN SASKATOON', 400, 'jingle', 0.1, 'snow'); L.land = (0, 'hills', 0)
def pit(a, w=2): x = a.c; a.hazards.append([x, 13, x + w - 1, 14]); a.cand([[x - 1, 9], [x, 8], [x + w - 1, 8], [x + w, 9]]); a.c += w
def floor(a, n): x = a.c; a.g(x, x + n - 1); a.c += n; a.route.append(['run', x, [n], {}, a.c]); return x   # (written down as a run: the garland of bells and the flags look for their calm ground there)
def row(a, x, r, art, prizes=()):   # World 1's rows of blocks: b a brick, ? a gift
    p = list(prizes)
    for k, ch in enumerate(art):
        if ch == 'b': a.tile('brick', x + k, r)
        if ch == '?': a.tile('gift', x + k, r, p.pop(0) if p else 'candle')
def trail(a, c0, n, r=11): a.cand([[c0 + k, r] for k in range(n)])
a = L.act('THE SNOWY STREET')
a.say(2, 'SHAD', 'Merry Christmas, bud! Everybody is coming to my place. Pack the truck, and bring the PRESENTS!')
a.say(12, 'MOM', "Kinan! Where's your toque?! Stay close, sweetie, it's minus thirty out there!")
a.say(13, 'KINAN', "It's... around.")
x = floor(a, 17); T1.toy(a, 'ball', x + 6, r0=6); cast(a, 13, 'mom', bark='ZIP UP THAT COAT!'); trail(a, 8, 3); pit(a)
x = floor(a, 58)                                                     # 19 to 76
trail(a, x + 3, 3); a.foe(x + 6, 'snowball')
row(a, x + 9, 9, 'b?b?b'); trail(a, x + 10, 3)                       # 1-1's bricks and gifts
a.tile('gift', x + 17, 8, 'heart'); a.secrets.append({'kind': 'hidden', 'col': x + 17, 'row': 8, 'prize': 'heart+candles', 'glint240': True})
cast(a, x + 20, 'cat1', bark='MEOW!', gift=3)
T1.hill(a, x + 24, 3, 11); h = x + 30                                # 1-2's hill, and the shelf over it
a.cand([[h - 4, 9], [h - 2, 9], [h, 9], [h + 13, 9], [h + 15, 9]])
_sh.sh(a, h + 2, h + 4, 10); _sh.sh(a, h + 5, h + 7, 8); _sh.sh(a, h + 9, h + 10, 6); a.tile('gift', h + 9, 3, 'cake'); a.cand([[h + 3, 9], [h + 6, 7], [h + 10, 5]]); a.foe(h + 8, 'gingerbread')
a.say(x + 22, 'DAD', "Hey bud. What do snowmen eat for breakfast? FROS... hee... FROST... HAHAHA... I can't...", fx='wheeze')
a.say(x + 23, 'KINAN', '...Frosted flakes. EVERY year, Dad. Every single year.')
cast(a, h + 1, 'dad', bark='HEE HEE HEE!'); a.cps.append([x + 49, GROUND])
row(a, x + 51, 9, 'bbb'); trail(a, x + 50, 5); pit(a)
x = floor(a, 15); trail(a, x + 4, 2); a.tile('spring', x + 7, 12); a.cand([[x + 7, 9], [x + 7, 7], [x + 7, 5], [x + 8, 4], [x + 8, 6], [x + 8, 8]]); a.foe(x + 11, 'penguin')   # 1-1's bouncy pillow, for fun
a = L.act('THE SNOW FORTS')
a.say(3, 'MOM', 'I knitted you a SPARE toque, Kinan. It takes one hit for you. Do NOT lose this one too.', fx='now')   # ('now': somebody who runs the whole way hears it at the toque, not three jokes later)
a.say(4, 'CHENOA', '(on a video call) Snow forts, little bro? GO! I want to hear the CRUNCH all the way in Edmonton!')   # (after Mom: a 'now' line cuts off whoever talks before it, and Chenoa's call was on for a blink)
x = floor(a, 32); cast(a, 6, 'mom', bark='NOT TOO HIGH!'); trail(a, 7, 3); f = 12
a.sol(f, 11, f + 2, 11); a.sol(f + 1, 10, f + 2, 10); a.sol(f + 2, 9, f + 15, 9)   # 1-4's fort: three steps, a long roof to run on or under, two blocks, a top floor
a.sol(f + 4, 7, f + 7, 7); _sh.sh(a, f + 8, f + 11, 5); a.tile('gift', f + 10, 2, 'toque')
a.cand([[f, 10], [f + 1, 9], [f + 5, 6], [f + 6, 6], [f + 8, 4], [f + 10, 4], [f + 12, 8], [f + 13, 8], [f + 14, 8], [f + 5, 11], [f + 6, 11], [f + 7, 11], [f + 11, 11], [f + 12, 11], [f + 13, 11]])
a.foe(f + 12, 'gingerbread', r=8); a.foe(f + 10, 'snowball'); pit(a)
x = floor(a, 10); cast(a, x + 6, 'dog1', bark='WOOF!', gift=3); trail(a, x + 3, 3)
x = floor(a, 30); T1.toy(a, 'ball', x + 3, r0=6, max=14)             # the fort of snow bricks, three rows high like everything else here: the ball knocks both walls in, or he hops over them (they were too high to hop: a ball left behind meant walking back)
T1.toy(a, 'fort', x + 12, 11, need=8, flag=[0, -4], b=T1.bricks((0, 1), range(-2, 1)))
T1.toy(a, 'fort', x + 22, 11, need=8, flag=[1, -4], b=T1.bricks((0, 1), range(-2, 1)))
a.foes += [[x + 17, 11, 'snowball'], [x + 20, 11, 'snowball']]; _sh.gold(a, x + 18, 8)
a.cand([[x + 6, 11], [x + 7, 11], [x + 8, 11], [x + 9, 11], [x + 12, 7], [x + 13, 7], [x + 15, 11], [x + 16, 11], [x + 19, 11], [x + 20, 11], [x + 22, 7], [x + 23, 7], [x + 26, 11], [x + 27, 11], [x + 28, 11]])
x = floor(a, 24); trail(a, x + 2, 3); row(a, x + 6, 9, 'b?b'); trail(a, x + 6, 3)
_sh.sh(a, x + 12, x + 15, 9); _sh.sh(a, x + 15, x + 17, 6); _sh.sh(a, x + 19, x + 21, 4); _sh.sh(a, x + 15, x + 18, 2); _sh.up(a, 'ladder', x + 16, 6, 11); _sh.seen(a, x + 16, -1, 'heart')   # the first ladder, or two jumps
a.cand([[x + 13, 8], [x + 14, 8], [x + 17, 5], [x + 21, 3]]); a.foe(x + 20, 'penguin'); pit(a)
a.say(a.c + 1, 'DAD', "Too many snowballs up ahead, bud? Stand back. Dad's bringing the hydro vac.")
x = floor(a, 20); cast(a, x + 2, 'dad', act='vac')                   # (his hydro vac takes the whole gang)
for k, w in enumerate(('snowball', 'penguin', 'snowball', 'gingerbread')): a.foe(x + 7 + 3 * k, w)
row(a, x + 9, 8, 'bb?bb'); trail(a, x + 8, 5); trail(a, x + 15, 3); a.cps.append([x - 6, GROUND])
a = L.act('THE EMPTY TRUCK')
a.say(3, 'KINAN', 'Wait... are those gingerbread men WALKING?')
x = floor(a, 43); trail(a, x + 3, 4); a.foe(x + 8, 'gingerbread'); T1.hill(a, x + 9, 4, 6); e = x + 31
T1.toy(a, 'ball', x + 22, r0=8, max=22, grow=.06, auto=1); T1.toy(a, 'pins', e + 1, n=8, cells=[[8, -2], [9, -2]])   # a ball on a hill, and eight little snowmen at the bottom of it
a.cand([[x + 12, 10], [x + 14, 10], [x + 16, 10], [x + 18, 9], [x + 19, 9], [x + 20, 9], [x + 25, 10], [x + 27, 10], [x + 29, 10], [e + 9, 7], [e + 10, 7]]); a.foe(e - 4, 'gingerbread'); pit(a)
x = floor(a, 30); trail(a, x + 3, 5); row(a, x + 5, 9, 'bb?bb'); a.foe(x + 9, 'gingerbread')
a.tile('spring', x + 14, 12); _sh.sh(a, x + 17, x + 21, 5); _sh.sh(a, x + 25, x + 26, 3); _sh.sh(a, x + 21, x + 22, 1); a.tile('gift', x + 21, -2, 'tree')   # 1-4's trampoline and its high ledge
a.cand([[x + 14, 9], [x + 14, 7], [x + 14, 5], [x + 15, 4], [x + 18, 4], [x + 19, 4], [x + 20, 4], [x + 26, 2], [x + 22, 0]]); a.foe(x + 25, 'penguin'); pit(a)
a.say(x + 2, 'DAD', 'How does a snowman get to work, bud? By ICICLE!')
a.say(x + 3, 'GRANDPA', "(on the phone) One out of ten, son. And I'm being nice. It's Christmas.")
x = floor(a, 20); trail(a, x + 5, 3); a.sol(x + 10, 11, x + 10, 11); a.sol(x + 11, 10, x + 11, 11); a.sol(x + 12, 9, x + 13, 11); a.sol(x + 14, 10, x + 14, 11); a.sol(x + 15, 11, x + 15, 11)   # 1-1's pyramid
a.cand([[x + 11, 9], [x + 12, 8], [x + 13, 8], [x + 14, 9]]); a.foe(x + 18, 'snowball'); row(a, x + 2, 9, 'bbb')
x = a.c; floor(a, 39); trail(a, x + 2, 3); trail(a, x + 17, 3); a.cps.append([x + 1, GROUND])
cast(a, x + 9, 'dad'); cast(a, x + 15, 'truck'); cast(a, x + 21, 'mom'); cast(a, x + 6, 'dog2', bark='WOOF?')
a.say(x + 3, 'KINAN', 'The truck is EMPTY! All the presents are GONE!', fx='now')
a.say(x + 4, 'DAD', "Well... that's what I call a clean getaway.")
a.say(x + 5, 'MOM', 'Robin. NOT now.')
a.say(x + 6, 'KINAN', "Nobody move! I'm on the case. And everybody is a suspect. Even you, Mom.")
clue(a, x + 27, 'A black feather. Very shiny. Smells like garbage.')
a.say(x + 28, 'CHENOA', '(on a video call) A black feather? Those are big city magpies, little bro. Come to the city!')
L.write(OUT + 'l01.js', HD)

# ---- 2 THE MAGPIE JOB: the frozen river valley, downtown, the magpies in tinsel. The toy: something shiny, and the flock that wants it ----
L = lv(CITY, 2, 'THE MAGPIE JOB', 403, 'deck', 0.2, 'snow')
a = L.act('THE FROZEN RIVER')
a.say(2, 'SHAD', "Welcome to the big city, bud! It's minus thirty. So, basically T-shirt weather.")
a.run(16); cast(a, 11, 'shad', bark='HEY, BUD!'); a.gap(3); T1.trade(a)
a.say(a.c - 3, 'SHAD', 'The river is frozen solid, so I brought the toboggan. Hold on, and JUMP the cracks!', fx='now')
a.skatest(46, gaps=2); a.run(12)
cast(a, a.c - 5, 'grandma', bark='COME HERE, YOU!', gift='heart')
a.say(a.c - 8, 'GRANDMA (EDMONTON)', "There's my sweetheart! Oh, you're so SKINNY! And where's your TOQUE?!")
a.say(a.c - 7, 'KINAN', 'How does EVERYBODY know about the toque?!')
a = L.act('DOWNTOWN')
a.say(3, 'ANNIE', 'Detective! My scanner found the trail. Shiny things are missing ALL over the city. Chalo! (Let\'s go!)')
a.run(16, fly=True); cast(a, 11, 'annie', bark='BEEP... BEEP...'); a.gap(3); T1.drawbridge(a); a.highblock(); a.run(10)
a.say(a.c, 'DAD', 'I tried to catch the fog on the river this morning, bud. I MIST.')
a.say(a.c + 1, 'MOM', "Ha! ...Don't tell him I laughed.", fx='laugh')
a.run(12, hidden=True); cast(a, a.c - 7, 'dad'); cast(a, a.c - 5, 'mom'); a.gap(3); a.run(10); cast(a, a.c - 4, 'dog1', bark='WOOF!', gift=3)
a.shelves(visible='cake'); a.gap(3); a.run(12, foes=2); a.spring(); a.run(8)
a = L.act('THE SHINIEST NEST IN TOWN')
a.say(3, 'KINAN', 'Tinsel. Spoons. Somebody\'s hubcap. This is a magpie nest!')
a.run(14, foes=2); T1.skyhook(a); a.gap(3); a.run(14, foes=2); boss_room(a, 'xmas-magpies')
x = a.c; a.run(30, foes=0); cast(a, x + 7, 'annie', bark='SO MUCH TINSEL!'); cast(a, x + 18, 'chenoa', bark='LOOK UP!'); clue(a, x + 14, 'Bottle caps. A LOT of bottle caps. And one red hat.')
a.say(x + 15, 'CHENOA', 'Little bro! Up on the roofs! Somebody with a big SACK. Going down the CHIMNEYS!')
L.write(OUT + 'l02.js', HD)

# ---- 3 SANTA CLAWS: over the roofs, Vader looking very guilty, the Raccoon King in a Santa hat. The toy: chimneys that puff him up, and one to plug ----
L = lv(ROOF, 3, 'SANTA CLAWS', 404, 'jingle', 0.28, 'snow'); L.rope_rd_max = 0.0   # (two ropes close together after the practice one: it is a present, not a test)
a = L.act('UP ON THE ROOFTOP')
a.say(2, 'SHAD', 'I framed half of these roofs myself, bud. Solid work. ...Maybe tiptoe on that third one.')
a.run(16); cast(a, 11, 'shad', bark='MEASURE TWICE!'); a.gap(3); a.run(12, fly=True)
a.say(a.c, 'DAD', 'I love it up here, bud. My jokes are finally going over... hee hee... over everybody\'s... HAHAHA...', fx='wheeze')
a.say(a.c, 'KINAN', "...Heads. Over everybody's heads. Yes, Dad. They really are.")
T1.puff(a); a.run(12); cast(a, a.c - 5, 'dad', bark='GET IT?'); a.gap(3); a.run(12)
a.say(a.c - 2, 'SHAD', 'Rope of Christmas lights! Jump on, press ◀ ▶ with the swing to go higher, and JUMP to let go.', fx='now')
a.ropes(10, practice=True); a.run(14, foes=0)
cast(a, a.c - 6, 'cat2', bark='...MEOW.', act='dash')
a.say(a.c - 9, 'KINAN', 'Vader! What are YOU doing up here? And why are you covered in wrapping paper?')
a = L.act('THE CHIMNEYS')
a.say(3, 'MOM', 'Sweetie, why can I hear WIND on the phone? Are you on a ROOF?')
a.say(4, 'KINAN', "No, Mom! I'm just on... a very high floor.")
a.run(14, foes=2); T1.puffs(a); a.gap(3); a.run(6, foes=0); shapes.zipline(a); a.gap(3); a.run(8); a.ropes(10); a.hazards[-1].append('soft'); a.run(12, fly=True)
a.say(a.c, 'SHAD', "Snowballs with FACES, bud! A whole gang! I'm coming up. CONSTRUCTION SLAM!")
a.run(16, foes=3); cast(a, a.c - 14, 'shad', act='slam')
a.gap(3); a.run(10); cast(a, a.c - 4, 'cat3', bark='PURRRR.', gift='heart'); T1.plug(a)
a.say(a.c, 'DAD', "I had a good chimney joke, bud, but now I'm sick of it. I think I caught the FLUE.")
a.run(12); room(a, 'song', before=0)
a = L.act('SANTA... CLAWS?')
a.say(3, 'KINAN', "Red hat. Big sack. Black mask. Hold on. Santa doesn't have a TAIL.")
a.run(14, hidden=True); a.gap(3); a.run(12); boss_room(a, 'xmas-king')
x = a.c; a.run(30, foes=0); cast(a, x + 9, 'dad'); clue(a, x + 15, 'A trail in the snow. Big, round... and no footprints at all.')
a.say(x + 16, 'ANNIE', 'The trail goes north, detective. To a toy workshop. My scanner says our thief is very, VERY cold.')
L.write(OUT + 'l03.js', HD)

# ---- 4 THE TOY WORKSHOP: the saddest gift tag, and the cocoa machine boils over. The toy: a machine that wraps HIM ----
L = lv(SHOP, 4, 'THE TOY WORKSHOP', 401, 'deck', 0.34, 'cocoa'); L.up = 26   # (the cocoa machine is three screens tall)
a = L.act('THE WRAPPING ROOM')
a.say(2, 'KINAN', 'WOW. A real toy workshop! And the toys are all awake!')
a.say(10, 'SHAD', 'Those pits are full of hot cocoa, bud. Smells great. Do NOT fall in!')
a.run(14); a.gap(3); a.run(10, fly=True); T1.wrapped(a); a.gap(3); a.run(12, foes=0); cast(a, a.c - 6, 'chenoa', bark='MMMPH?')
a.say(a.c - 7, 'CHENOA', "I did NOT eat the gingerbread door. ...Okay. I ate the door. But I didn't take the presents!")
a.run(14, hidden=True)
clue(a, a.c - 5, "A gift tag. 'To: ME. From: NOBODY.'")
a.say(a.c - 4, 'KINAN', "'To me, from nobody'? ...That's the saddest gift tag I have ever seen.")
room(a, 'scale')
a = L.act('THE TOY SHELVES')
a.say(3, 'DAD', 'I asked for a boat this year. Your mom says that SHIP has sailed!')
a.run(14, foes=2); cast(a, 11, 'dad'); a.shelves(visible='cake'); a.gap(3)
a.say(a.c, 'KINAN', "The floor is MOVING! It's a toy conveyor belt!")
belt(a, 16, 0.7); T1.claws(a); a.run(8)
a.say(a.c - 3, 'SHAD', 'Wooden boards! You know what to do, bud. KICK!')
a.boards(); a.run(12); cast(a, a.c - 5, 'cat4', bark='MEOW!', gift=3); a.spring(); a.run(10)
a.say(a.c, 'CHENOA', 'Walls made of PRESENTS! Bonk the big light with your head, little bro. Red ones out, blue ones in!')
lock(a); a.run(8)
a = L.act('THE COCOA KITCHEN')
a.say(3, 'MOM', "Is that all you do, Robin? Tell jokes? I'm going to go look at the gingerbread.", fx='walkoff')
a.say(4, 'DAD', "...I'll be here all week! Tough cookie.")
a.run(16, fly=True); cast(a, 10, 'mom'); cast(a, 13, 'dad'); a.gap(3); belt(a, 16, -0.6); a.gap(3); T1.surprise(a); a.gap(3); a.run(12)
a.say(a.c - 5, 'ANNIE', "Fingerprints on the wrapping machine! ...No. Not fingers. TWIGS. Hai Rabba!")
cast(a, a.c - 4, 'annie', bark='TWIGS AND A CARROT?!')
a.run(10)
a = L.act('THE COCOA MACHINE')
a.say(3, 'DAD', "Uh, bud? I may have pushed a button. The button said 'DO NOT PUSH.' I thought it was a joke.")
a.run(14, foes=0); cast(a, 11, 'dad', bark='OOPS.')
shaft(a, 'cocoa', None, floors=3, say=['SHAD', "The hot cocoa is rising, bud! CLIMB! And no, there's no time for marshmallows!"],
      done=['KINAN', 'Snow on the roof hatch. Twigs. And carrot crumbs! The thief went NORTH!'], spd=CLIMB[L.xn])
a.boss['hop'] = True   # (2026-12-23: who is caught by the cocoa is thrown up a floor and it sinks back, like the other climbs)
L.write(OUT + 'l04.js', HD)

# ---- 5 THE NORTH POLE EXPRESS: the blizzard, then the Grumpy Snowman. The toy: sleeping lanterns; a lit one unrolls a road of northern lights ----
L = lv(SNOWMEN, 5, 'THE NORTH POLE EXPRESS', 402, 'jingle', 0.42, 'snow')
a = L.act('THE NORTHERN LIGHTS')
a.say(2, 'ANNIE', "The northern lights! They're dancing for you, detective. Shabash!")
a.say(12, 'KINAN', 'Is that... a SLEIGH up there?!')
a.run(14, foes=0); cast(a, 11, 'annie', bark='SO PRETTY!'); T1.lights(a); a.run(12, foes=2, hidden=True); T1.lightsway(a)
a.say(a.c, 'DAD', 'What do you call an old snowman, bud? W... hee... WAT... HAHAHA...', fx='wheeze')
a.say(a.c, 'GRANDPA', '(on the phone) Water. Two out of ten, son. That one was old when I was a snowman.')
a.run(14, fly=True); cast(a, a.c - 6, 'dad'); a.gap(3); a.run(12); cast(a, a.c - 5, 'dog2', bark='WOOF!', gift='heart')
a.say(a.c, 'KINAN', 'That snowman just MOVED. Shad... that snowman just MOVED!')
a.say(a.c + 1, 'SHAD', 'Bonk him, bud! He rolls apart into two little ones. Then get them both!')
a.run(10, foes=0); a.foe(a.c - 2, 'snowman'); a.run(14, foes=2)
a = L.act('THE BLIZZARD')
a.say(4, 'DAD', "Bud? That big white cloud behind you... I don't think it's a cloud.")
a.run(14); a.gap(3); a.run(8); T1.lights(a, 10, 2, at=6); a.highblock(); T1.lights(a, 9, 3, at=5); T1.lights(a, 9, 1.5); a.run(16)
for f in a.foes: f[2] = 'gingerbread' if f[2] == 'snowman' else f[2]   # (no snowmen in the way while the blizzard is behind him)
a.boss = {'kind': 'chase', 'look': 'snow', 'startCol': 8, 'col1': a.c - 12, 'spd': 2.1,
          'say': ['SHAD', "BLIZZARD! Run, bud, RUN! Don't look back!"], 'done': ['MOM', 'It stopped! Kinan, you were SO fast. Now zip up that coat, sweetie.']}
a = L.act('THE GRUMPY SNOWMAN')
a.say(2, 'CHENOA', 'The trail stops here, little bro. Big. Round. No feet. ...Oh. OH.')
a.run(16, foes=0); cast(a, 11, 'chenoa', bark='BIG. ROUND. NO FEET.'); T1.whiteout(a); boss_room(a, 'xmas-snowman')
x = a.c; a.run(55, foes=0)   # (the snowman stands far enough on: he shows up here once the one in the ring is out of the picture)
cast(a, x + 8, 'presents'); cast(a, x + 17, 'snowman', bark='I AM SORRY ABOUT THAT.'); cast(a, x + 12, 'presents'); cast(a, x + 21, 'mom', bark='MERRY CHRISTMAS, DEAR.'); cast(a, x + 30, 'annie'); cast(a, x + 33, 'shad')
a.say(x + 11, 'MOM', 'Nobody goes without a present. Not near THIS family. Here you go, dear. I made it myself.')
a.say(x + 12, 'KINAN', 'HE gets a toque?!')
a.say(x + 13, 'MOM', 'HE wears it.', hold=True)
a.say(x + 30, 'ANNIE', 'Let me count the presents. Nineteen... twenty... Hai Rabba! One is still missing!')
a.say(x + 31, 'KINAN', "Whose is it?")
a.say(x + 32, 'SHAD', '...Yours, bud.', hold=True)
L.write(OUT + 'l05.js', HD)

# ---- 6 THE LAST PRESENT: Shad's house at midnight, Mom's patrol, and everybody by the tree. The toy: whoever sleeps in the armchair ----
L = lv(HOME, 6, 'THE LAST PRESENT', 405, 'deck', 0.45, 'laundry')
a = L.act('THE MIDNIGHT HALLWAY')
a.say(2, 'KINAN', '(whispering) Christmas Eve. Midnight. My present is SOMEWHERE in this house. And everybody is asleep.')
a.say(12, 'DAD', "(asleep) Zzz... knock knock... zzz... who's there... zzz... snow... SNOW laughing matter... zzz.")
a.say(13, 'KINAN', 'He tells jokes in his SLEEP.')
T1.nap_dad(a); cast(a, 25, 'grandpa', hat=False, bark='TWO OUT OF TEN.')
a.gap(3); a.run(12, fly=True); a.gap(3); a.run(8)
a.say(a.c - 3, 'KINAN', '(whispering) When she SNORES, I walk. When she stops... I stop.', fx='now')
T1.nap_mom(a); a.gap(3); a.run(12)
a.say(a.c - 8, 'CHENOA', "Little bro?! I'm NOT eating Santa's cookies. You didn't see me. I didn't see you. Go.")
cast(a, a.c - 5, 'chenoa', bark='CRUNCH.', gift=5)
a.run(12, foes=2, hidden=True); room(a, 'socks')
a = L.act('THE LAUNDRY ROOM')
a.say(3, 'KINAN', 'Lava? No. Worse. LAUNDRY.')
a.run(14, foes=2); a.gap(3); a.run(10); a.shelves(); a.gap(3); a.run(12)
clue(a, a.c - 5, 'Shredded wrapping paper... and one black cat hair.')
a.say(a.c - 4, 'ANNIE', "(on the phone) I'm scanning for your present, detective. It's close. It's warm. It is... PURRING?")
a.boards(); a.run(10, foes=2); a.gap(3); a.run(12); a.spring(); a.run(8, foes=2); a.gap(3); a.run(12)
cast(a, a.c - 6, 'grandma', bark='SHHH! COOKIE.', gift='heart')
a.say(a.c - 8, 'GRANDMA (EDMONTON)', "(whispering) Sweetheart! Where's your toque?")
a.say(a.c - 7, 'KINAN', "(whispering) Grandma! I'm INSIDE!")
a.highblock(); a.run(8)
a = L.act("MOM'S MIDNIGHT PATROL")
a.say(3, 'SHAD', "(whispering) Last hallway, bud. Whatever you do... don't wake up Mom.")
a.run(14, foes=1); a.gap(3); T1.nap_lamp(a); boss_room(a, 'xmas-mom')
x = a.c; a.run(80, foes=0)
for k, who in enumerate(['grandpa', 'nana', 'grandma', 'chenoa']): cast(a, x + 4 + k * 3, who, bark=['WRITE THAT DOWN, SON!', 'THERE IS BANNOCK, DEAR.', 'EAT SOMETHING!', 'WE SAVED YOU A COOKIE.'][k])
cast(a, x + 17, 'fire'); cast(a, x + 21, 'cat1', bark='MEOW!'); cast(a, x + 23, 'dog1', bark='WOOF!'); cast(a, x + 25, 'cat3', bark='PURRRR.')
cast(a, x + 28, 'magpie', bark='KAK!'); cast(a, x + 32, 'king', bark='HO HO HO!'); cast(a, x + 37, 'snowman', bark='NOT TOO CLOSE TO THE FIRE!')
cast(a, x + 41, 'dog2', bark='WOOF!'); cast(a, x + 43, 'cat4', bark='MEOW!'); cast(a, x + 46, 'dad', bark='MISTLETOE!'); cast(a, x + 48, 'mom', bark='OH, HONEY.'); cast(a, x + 53, 'annie', bark='SHABASH, DETECTIVE!'); cast(a, x + 56, 'shad', bark='LOVE YOU, BUD.')
cast(a, x + 61, 'tree'); cast(a, x + 65, 'presents')
a.say(x + 30, 'KINAN', "Everybody's here! Even the SUSPECTS!")
a.say(x + 31, 'DAD', "Of course they are, bud. It wouldn't be Christmas without a few familiar FELONS.")
a.say(x + 47, 'KINAN', 'MISTLETOE?! Ew! Come ON, you guys, STOP!')
a.say(x + 54, 'SHAD', 'You did it, bud. I made this one just for you. Merry Christmas, bud. Love you, little bro.', hold=True)
a.goal = {'col': x + 67, 'row': GROUND - 1}
L.write(OUT + 'l06.js', HD)

# ============ CHRISTMAS WORLD 2: THE CASE OF THE LOST SLEIGH ============
# World 1 ended with a BEEP in the box, and a sleigh has gone by overhead in every outdoor level: it is lost, and the box holds its
# beeper. Red herrings: Annie's scanner, the smoke alarm. The driver's helper is a MOOSE with a red nose tied on with string.
RINK = world(['snowball', 'penguin', 'snowman'], ['magpie', 'bauble'])
TRAIN = world(['jumpgift', 'snowball', 'raccoon'], ['bauble', 'pigeon'])
CANDY = world(['gingerbread', 'elf', 'jumpgift'], ['bauble'])
CLOUD = world(['snowball', 'gingerbread', 'penguin'], ['bauble', 'plane'])

# (what World 1 had used up before it got its toys: so levels 7 and on keep the shapes they have)
shapes.COUNT.clear(); shapes.COUNT.update({'highblock1': 2, 'stairs1': 2, 'shelves1': 2, 'tunnel1': 2, 'tunnel0': 2, 'tower1': 2, 'spring1': 1, 'stairs2': 2, 'highblock2': 2, 'shelves2': 2, 'tunnel2': 2, 'spring2': 2, 'highblock3': 2, 'tower3': 2, 'stairs3': 2, 'tunnel3': 2, 'tower2': 1, 'stairs0': 2, 'highblock0': 2, 'snowblocks': 1, 'table': 1, 'shelves3': 1, 'spring0': 1, 'airduct': 1}); TOP.clear(); TOP.update({'door1-2': 2, 'door0-1': 1})
# ---- 7 THE BEEPING BOX ----
t2.keep('W2', TOP)
L = lv(HOME, 7, 'THE BEEPING BOX', 406, 'deck', 0.2, 'laundry')
a = L.act('CHRISTMAS MORNING')
a.say(2, 'KINAN', "Beep. Beep. BEEP. It's been doing that since SIX in the morning!")
a.say(3, 'DAD', "Not the smoke alarm, bud. I checked. Then your mom made toast, and THEN it was the smoke alarm.")
a.run(16); cast(a, 12, 'dad', bark='MORNING, BUD!'); a.gap(3); a.run(10)
a.say(a.c + 2, 'MOM', 'Sweetie, who left ALL this wrapping paper on the floor? ...Robin?')
a.say(a.c + 3, 'DAD', 'It was already a wrap when I got here.')
a.run(14, hidden=True); cast(a, a.c - 6, 'mom', bark='BREAKFAST FIRST!', gift='heart'); cast(a, a.c - 3, 'nana'); a.say(a.c - 5, 'GRANDMA (ONION LAKE)', 'Pancakes first, dear. Nobody solves anything on an empty tummy.'); a.gap(3); a.run(10)
a.say(a.c, 'KINAN', 'Somebody made a present FORT in the living room! Ooh. And they left me the remote for the truck...')
t2.truck_fort(a); a.run(8)
a.say(a.c, 'GRANDPA', 'Jingle boots! Jump, then jump AGAIN in the air. In my day we only got the ONE jump.')
power(a); sky(a, 'heart')
a = L.act('SUSPECT: THE SCANNER')
a.say(3, 'ANNIE', "It's NOT my scanner! My scanner goes BOOP. This one goes BEEP. Very different!")
a.run(16, fly=True); cast(a, 11, 'annie', bark='BOOP!'); a.shelves(visible='heart'); a.gap(3); a.run(12); cast(a, a.c - 5, 'cat1', bark='MEOW!', gift=3)
t2.truck_ride(a); a.run(12)
a.say(a.c, 'GRANDPA', 'In my day a present made NO noise. It was a sock. And we were GLAD.')
a.run(12); cast(a, a.c - 5, 'grandpa', bark='ONE SOCK.'); a.gap(3); a.run(12, fly=True)
a = L.act('BEHIND THE COUCH')
a.say(3, 'DAD', 'I looked for a joke behind this couch, bud. Found one. It was a little... STUFFY.')
a.run(14, foes=2); a.gap(3); a.run(10); t2.truck_couch(a); a.run(8); a.spring(); a.gap(3); a.run(10)
x = a.c; a.run(34, foes=0)
cast(a, x + 5, 'couch'); clue(a, x + 11, "A tag on the beeper: 'PROPERTY OF S. C. Please do not lose. AGAIN.'"); cast(a, x + 17, 'shad', bark='S. C.?!'); cast(a, x + 21, 'chenoa', bark='SANTA CLAWS?'); cast(a, x + 25, 'dog2', bark='WOOF?')
a.say(x + 12, 'KINAN', 'S. C. ...Santa Claws? The Raccoon King?')
a.say(x + 13, 'CHENOA', 'Think BIGGER, little bro. Who else wears a red hat and works ONE night a year?')
a.say(x + 14, 'KINAN', 'Oh. OH! We have to give this BACK!', hold=True)
crowd(L, 4.5); t2.calm(L); L.write(OUT + 'l07.js', HD)

# ---- 8 THE BACKYARD RINK ----
L = lv(RINK, 8, 'THE BACKYARD RINK', 407, 'jingle', 0.28, 'snow')
a = L.act('THE FLOODED YARDS')
a.say(2, 'SHAD', 'Somebody must have seen that sleigh, bud. The rink has the best view of the sky. Come on!')
a.run(16); cast(a, 11, 'shad', bark='CAR! ...GAME ON!'); t2.stone_net(a); a.run(10)
a.say(a.c - 3, 'SHAD', 'The whole lane is ice. Toboggan time! JUMP the cracks!', fx='now')
a.skatest(46, gaps=2); a.run(6, foes=0); shapes.sled(a); a.run(14); cast(a, a.c - 5, 'dog1', bark='WOOF!', gift=3)
zone(a, 'ice'); a = L.act('THE SNOWBANKS')
a.say(3, 'DAD', 'Why did the hockey rink get so hot, bud? After the game... hee hee... all the FANS... HAHAHA...', fx='wheeze')
a.say(3, 'KINAN', '...All the fans left. Got it. Thank you, Dad.')
a.run(14, fly=True); cast(a, 11, 'dad', bark='FANS!'); a.highblock(); sky(a); a.gap(3); a.run(12); t2.stone_pins(a); a.run(8); a.gap(3); a.run(10); a.shelves(visible='heart')
a.run(12, hidden=True); cast(a, a.c - 5, 'grandma', bark='HOT CHOCOLATE!', gift='heart'); t2.stone_crack(a); a.run(12)
a.say(a.c, 'SHAD', 'Snowball ambush! I got this one, bud. CONSTRUCTION SLAM!')
cast(a, a.c + 1, 'shad', act='slam'); a.run(20, foes=4)
a.say(a.c, "THE GRUMPY SNOWMAN", "Hey, kid. Those snowmen are my COUSINS. They're not mean. Nobody ever gave them a hat.")
a.say(a.c + 1, 'KINAN', "So THAT is why everybody is so grumpy! Okay. I'm on the case. The HAT case.")
a.run(16, foes=2); cast(a, a.c - 11, 'snowman', bark='HMPH. HELLO.'); room(a, 'puck')
a = L.act('CENTRE ICE')
a.say(3, 'KINAN', 'Why is there a goalie out here? On Christmas? By himself?')
a.run(14); a.gap(3); a.run(12); boss_room(a, 'xmas-goalie')
x = a.c; a.run(30, foes=0); cast(a, x + 7, 'dad', bark='SHOOTS! SCORES!'); clue(a, x + 13, 'One train ticket. NORTH. One way. Smells like hay.'); cast(a, x + 18, 'mom', bark='ZIP UP!')
a.say(x + 14, 'MOM', "A train? In THIS cold? Then you're bringing a snack. And your toque.")
t2.calm(L); L.write(OUT + 'l08.js', HD)

# ---- 9 THE NIGHT TRAIN ---- (2026-12-23: he rides on the roofs. Every car has its own height; the train pulls out when he is on board and
# rolls into the last station for the Conductor)
def at(a, h): a.__dict__.setdefault('lay', []).append([a.c, h])      # from here on the ground is h rows up
def car(a, h, n): at(a, h); a.extra.setdefault('trainCars', []).append([a.c, a.c + n - 1]); return a.c
def pit(a, w):                                                       # a pit exactly this wide
    x = a.c; a.hazards.append([x, 13, x + w - 1, 14]); a.arc(x, w, 8); a.route.append(['gap', x, [w], {}, x + w]); a.c += w
def cable(a, c): a.extra.setdefault('signs', []).append([c, 'jump'])
def low(a, c): a.extra.setdefault('signs', []).append([c, 'duck'])
L = lv(TRAIN, 9, 'THE NIGHT TRAIN', 408, 'deck', 0.34, 'snow')
a = L.act('ALL ABOARD')
a.say(2, 'CHENOA', 'The beeper is getting LOUDER, little bro. North! Follow the train!')
at(a, 0); a.run(16); cast(a, 11, 'chenoa', bark='CHOO CHOO!'); room(a, 'train', before=0, after=4)
at(a, 1); a.run(9, foes=0); cast(a, a.c - 5, 'shad', bark='ALL ABOARD, BUD!')
a.say(a.c - 7, 'SHAD', "We're riding on the ROOF, bud! JUMP over the low cables. And under a sign, stay LOW: no jumping!", fx='now')
ride0 = a.c; pit(a, 2)
x = car(a, 1, 17); a.g(x, x + 16); a.sol(x + 3, 10, x + 4, 11); a.sol(x + 7, 8, x + 8, 11); a.sol(x + 9, 10, x + 10, 11)          # a flatcar full of crates
a.cand([[x + 3, 9], [x + 5, 7], [x + 7, 7], [x + 10, 9], [x + 13, 10], [x + 14, 10]]); a.tile('gift', x + 10, 6, NEW[XW(9)]); a.foe(x + 5); a.foe(x + 12); a.c += 17
pit(a, 2); x = car(a, 3, 18); a.run(18, foes=2, fly=True); cable(a, x + 11)
pit(a, 3); x = car(a, 3, 19); a.g(x, x + 18); a.sol(x + 5, 10, x + 12, 11); a.sol(x + 7, 9, x + 10, 9)                               # the dome car
a.cand([[x + 3, 10], [x + 6, 9], [x + 8, 8], [x + 9, 8], [x + 11, 9], [x + 15, 10], [x + 16, 10]]); a.foe(x + 9, r=8); a.foe(x + 2); a.c += 19
a.say(a.c, 'DAD', "I used to be a train driver, bud. But I got SIDE-TRACKED.")
a.say(a.c + 1, 'MOM', 'You drove it for ONE ride. At the zoo.')
pit(a, 3); x = car(a, 1, 18); a.run(18, hidden=True); cast(a, a.c - 10, 'dad'); cast(a, a.c - 7, 'mom')                              # down onto another flatcar
pit(a, 3); x = car(a, 3, 24); sky(a, 'heart'); a.run(10); low(a, x + 18)
a = L.act('THE BAGGAGE CAR')
x = car(a, 3, 20); a.run(8, foes=0); a.run(12, foes=2); cable(a, x + 10)
pit(a, 3); x = car(a, 1, 24); a.g(x, x + 23); a.sol(x + 1, 7, x + 23, 7); a.extra.setdefault('skins', []).append(['xcarin', x + 1, 8, x + 23, 11])   # over the baggage car, or right through it
a.sol(x + 7, 10, x + 8, 11); a.sol(x + 13, 11, x + 13, 11); a.sol(x + 14, 10, x + 15, 11); a.sol(x + 16, 10, x + 16, 11)
a.cand([[x + 3, 11], [x + 5, 10], [x + 8, 9], [x + 11, 11], [x + 19, 11], [x + 21, 11], [x + 4, 6], [x + 8, 6], [x + 12, 6], [x + 16, 6], [x + 20, 6]])
a.golden = {'col': x + 18, 'row': 8}; a.secrets.append({'kind': 'hidden', 'col': x + 18, 'row': 8, 'prize': 'GOLDEN CANDLE'}); a.foe(x + 11); a.foe(x + 14, r=6); a.sol(x + 7, 6, x + 7, 6)   # (a trunk on the roof: nobody waits at the edge he jumps up to)
cast(a, x + 10, 'cat2', bark='...MEOW.', act='dash'); a.say(x + 2, 'KINAN', 'Is that VADER? Are you in the LUGGAGE?'); a.c += 24
pit(a, 3); x = car(a, 2, 16); a.run(16, foes=1); cast(a, a.c - 5, 'cat3', bark='PURRRR.', gift='heart')
a.say(a.c, 'DAD', "I told my suitcase there's no holiday this year, bud. Now I have to deal with its emotional BAGGAGE.")
pit(a, 3); x = car(a, 3, 17); a.run(17, foes=1); cable(a, x + 9); pit(a, 2); y = car(a, 3, 15); a.run(15, foes=0); a.sol(x + 1, -6, y + 7, 7); t2.mountain(a, x + 1, y + 7)      # through the mountain: mind your head (seven columns of open sky before the jump)
pit(a, 3); x = car(a, 3, 15); t2.gantry(a, x); a.spring(visible='cake', v=1); a.run(3, foes=0)                                                                      # a signal bridge over the track
pit(a, 3); x = car(a, 3, 32)
a.say(a.c, 'ANNIE', 'A puzzle lock! Every switch changes ALL the boxes. Think first, detective. THEN bonk.')
a.run(4, foes=0); airlock(a); a.run(4, foes=0)
a = L.act('THE CONDUCTOR')
x = car(a, 3, 20); a.run(14, foes=1, fly=True); low(a, x + 9); t2.wagon(a)
x = car(a, 2, 18); a.g(x, x + 17)                                                                                        # the coal car
for k, (r, w) in enumerate(((11, 9), (10, 7), (9, 5), (8, 2))): a.sol(x + 1 + k + (k == 3), r, x + w + k + (k == 3), r)
a.cand([[x + 2, 10], [x + 4, 8], [x + 5, 7], [x + 6, 7], [x + 8, 8]]); a.foe(x + 6, r=7); a.c += 18
pit(a, 3); x = car(a, 3, 16); a.run(16, foes=1); a.sol(x + 8, 9, x + 9, 11); cable(a, x + 13); ride1 = a.c - 2                        # the engine
at(a, 0); a.run(9, foes=0); boss_room(a, 'xmas-conductor')
x = a.c; a.run(30, foes=0); clue(a, x + 12, 'Hoofprints on the roof. Way too BIG for a reindeer.'); cast(a, x + 17, 'annie', bark='SO BIG!')
a.say(x + 13, 'ANNIE', 'These hooves are HUGE. Reindeer feet are this small. These are... Hai Rabba. What IS it?')
L.flags = dict(L.flags or {}, ride=[ride0, L.acts[0].c + L.acts[1].c + ride1])
t2.calm(L); L.write(OUT + 'l09.js', HD)

# ---- 10 GINGERBREAD COUNTRY ----
L = lv(CANDY, 10, 'GINGERBREAD COUNTRY', 409, 'jingle', 0.4, 'cocoa')
a = L.act('GUMDROP LANE')
a.say(2, 'KINAN', 'The houses are made of COOKIE. The whole TOWN is made of cookie!')
a.run(16); a.gap(3); a.run(12, fly=True)
a.say(a.c + 1, 'CHENOA', "Somebody has been nibbling these houses! It's a CRIME! ...Mmf. A delicious crime.")
a.run(14, hidden=True); cast(a, a.c - 6, 'chenoa', bark='CRUNCH.', gift=5); t2.cookie_wall(a); a.run(8); shapes.sled(a); a.gap(3); a.run(12); card(a, a.c - 5, 0); t2.cookie_tower(a); a.run(8)
a = L.act('THE COOKIE ROOFS')
a.say(3, 'DAD', "Why did the gingerbread man go to the doctor? He felt... hee... he felt CRUM... HAHAHA...", fx='wheeze')
a.say(3, 'GRANDPA', "(on the phone) Crumby! That one's MINE, son. I taught you that one in 1987. Three out of ten.")
a.run(14); cast(a, 11, 'dad', bark='THREE!'); a.gap(3); a.run(10); a.ropes(10); a.run(12)
a.shelves(visible='heart'); a.run(10, foes=2); t2.cookie_house(a); a.run(8); t2.cube_river(a); a.run(12); cast(a, a.c - 5, 'dog2', bark='WOOF!', gift=3); a.run(8); card(a, a.c - 4, 1); room(a, 'bake')
a = L.act('THE ICING SUGAR AVALANCHE')
a.say(3, 'MOM', "Sweetie? Don't sneeze. There's a LOT of icing sugar up on that hill.")
a.run(14); a.gap(3); a.run(10); a.highblock(); a.run(8); a.gap(3); a.run(10); a.stairs(); a.run(8); a.gap(3); a.run(12); a.tunnel(7); a.run(8); a.gap(3); a.run(20)
a.boss = {'kind': 'chase', 'look': 'snow', 'startCol': 8, 'col1': a.c - 14, 'spd': 2.18,
          'say': ['DAD', 'Ah... ah... AH-CHOO! ...Oops. Run, bud! RUN!'], 'done': ['KINAN', 'DAD! She said do NOT sneeze!']}
x = a.c; a.run(26, foes=0); clue(a, x + 8, 'The hoofprints go up a ladder. Hooves. On a LADDER.'); cast(a, x + 14, 'shad', bark='THAT IS TALL.')
a.say(x + 9, 'SHAD', "That's the tallest ladder I've ever seen, bud. And I'm in construction.")
t2.calm(L); L.write(OUT + 'l10.js', HD)

# ---- 11 THE LADDER TO THE CLOUDS ----
L = lv(CLOUD, 11, 'THE LADDER TO THE CLOUDS', 410, 'deck', 0.42, 'snow'); L.up = 48
a = L.act('THE FOOTHILLS')
a.say(2, 'ANNIE', "Clouds you can STAND on! Don't ask me how, detective. I'm a scientist, and I'm not asking.")
a.run(16); cast(a, 11, 'annie', bark='FLUFFY!'); t2.cloud_wall(a); a.gap(3); a.run(12, fly=True, hidden=True); a.cps.append([a.c - 2, GROUND]); t2.cloud_boat(a)   # (a flag right before the ride: a miss is no walk back to the start)
a.say(a.c - 6, 'DAD', "(on the phone) I'd climb up there too, bud, but my head is already in the CLOUDS.")
a.say(a.c - 5, 'GRANDPA', '(on the phone) Four out of ten, son. It floated right past me.')
a.run(14, foes=2); t2.cloud_rain(a); a.run(10); room(a, 'stars')
a = L.act('THE STORM CLOUD')
a.say(3, 'MOM', '(on the phone) Sweetie, WHERE are you? I can hear wind. Again.')
a.say(4, 'KINAN', "I'm... upstairs, Mom!")
a.say(5, 'KINAN', "I can jump SO HIGH up here! It's like the moon, but fluffy!")
a.run(6, foes=0); power(a)
climbs.storm(a, say=['SHAD', 'That storm is coming UP, bud! CLIMB!'],
      done=['KINAN', "I can see a red light! It's the sleigh! ...It's a really BIG reindeer."], spd=CLIMB[L.xn])
zone(a, 'lowGrav')
crowd(L, 6.6); t2.calm(L); L.write(OUT + 'l11.js', HD)

# ---- 12 THE LOST SLEIGH ----
L = lv(CLOUD, 12, 'THE LOST SLEIGH', 411, 'jingle', 0.46, 'snow')
a = L.act('THE RED LIGHT')
a.say(2, 'KINAN', "BEEP BEEP BEEP! We're really close! Follow the red light!")
a.run(16); t2.lamp_blink(a); a.run(12, fly=True); a.shelves(visible='heart'); a.gap(3); a.run(10, foes=2); sky(a); t2.lamp_sweep(a); a.run(8)
a.say(a.c + 1, 'DAD', "What do you call a reindeer with no eyes? NO-EYE DEER. That one's a classic, bud.")
a.say(a.c + 2, 'KINAN', 'Dad, how did you even get UP here?')
a.run(14); cast(a, a.c - 6, 'dad', bark='SAME LADDER!'); a.gap(3); a.run(12, hidden=True); t2.lamp_turn(a); a.run(8)
zone(a, 'lowGrav'); a = L.act("THE LEAD 'REINDEER'")
a.run(16, foes=1); a.gap(3); a.run(12, foes=0); boss_room(a, 'xmas-moose')
x = a.c; a.run(74, foes=0)
cast(a, x + 8, 'moose', bark='I AM KEEPING THE NOSE.'); cast(a, x + 14, 'magpie', bark='KAK!'); cast(a, x + 19, 'king', bark='NOW THAT IS A RED HAT!'); cast(a, x + 24, 'snowman', bark='I LIKE IT UP HERE!')
cast(a, x + 28, 'cat1', bark='MEOW!'); cast(a, x + 30, 'dog1', bark='WOOF!'); cast(a, x + 33, 'chenoa', bark='WAVE, LITTLE BRO!'); cast(a, x + 36, 'annie', bark='SHABASH, DETECTIVE!'); cast(a, x + 40, 'mom', bark='ZIP UP THAT COAT!')
cast(a, x + 43, 'dad', bark='SLEIGH IT AGAIN!'); cast(a, x + 47, 'shad', bark='PROUD OF YOU, BUD.'); cast(a, x + 55, 'sleigh', bark='HO HO HO!')
a.say(x + 37, 'DAD', 'He flew around in circles all night? Bud, that was one big MOOSE-take.')
a.say(x + 38, 'MOM', 'Robin! Not in front of the big man.')
a.say(x + 50, 'KINAN', "Here's your beeper, sir. Please don't lose it. AGAIN.", hold=True)
a.say(x + 58, 'SHAD', "You found a lost SLEIGH, bud. Nobody else in the world can say that. Come on. There's one more box under the tree.", hold=True)
a.goal = {'col': x + 64, 'row': GROUND - 1}
crowd(L, 5.3); t2.calm(L); L.write(OUT + 'l12.js', HD)

# ============ CHRISTMAS WORLD 3: THE CASE OF THE FROZEN FESTIVAL ============
# The big winter festival freezes solid. The trail: a tiny shoe with a bell (the naughty elves), a pay slip in marshmallows (the
# Humbug, a bug who only wants to SLEEP), a pointy hat (the Blizzard Wizard). Why: forty years of SECOND PLACE in the ice
# sculpture contest, and who came first? Grandma. All of these characters are made up for this game.
t2.keep('W3', TOP)
FEST = world(['elf', 'snowball', 'gingerbread'], ['snowflake', 'bauble'])
MIDWAY = world(['elf', 'jumpgift', 'coal'], ['bauble', 'snowflake'])
ICE = world(['penguin', 'elf', 'snowball'], ['snowflake'])
BURROW = world(['coal', 'elf', 'toysoldier'], ['bauble'])
PEAK = world(['snowball', 'elf', 'snowman'], ['snowflake', 'bauble'])

# ---- 13 THE BIG WINTER FESTIVAL ----
L = lv(FEST, 13, 'THE BIG WINTER FESTIVAL', 417, 'jingle', 0.24, 'cocoa')
a = L.act('THE FESTIVAL GATE')
a.say(2, 'SHAD', 'The Winter Festival, bud! Ice slides, hot chocolate, a million lights! Best day of the YEAR!')
a.say(3, 'MOM', "Everybody stay together! And where's your toque, mister?")
a.run(18); cast(a, 10, 'shad', bark='HOT CHOCOLATE FIRST!'); cast(a, 14, 'mom', bark='MITTENS ON!'); a.gap(3); a.run(4, foes=0); t3.strong_try(a); a.highblock(gift='popper'); a.run(10)
a.say(a.c, 'SHAD', 'That gift had a snowball launcher in it, bud! Tap POW to throw one!')
a.run(16, foes=3); shapes.sled(a); a.gap(3)
a.say(a.c - 1, 'SHAD', 'Hop on the big wheel, bud! It goes ALL the way up!')
wheel(a, 'wheel'); a.run(12, hidden=True)
a.say(a.c, 'GRANDMA (EDMONTON)', "Hot chocolate, sweetheart! Drink up. You'll be so warm that ice and snow monsters MELT!")
icewall(a, mug=True); a.run(6); t3.strong_ride(a); a.run(8, foes=2)
a = L.act('LIGHTS OUT')
a.say(3, 'CHENOA', 'Uh, little bro? Why did all the lights just go out?')
a.run(16, foes=2); cast(a, 11, 'chenoa', bark='NOT IT!'); a.shelves(visible='heart'); a.gap(3); a.run(12)
a.say(a.c, 'DAD', 'What do elves learn in school, bud? The ELF-abet!')
a.say(a.c + 1, 'MOM', "I'm going to stand over THERE now.", fx='walkoff')
a.run(14); cast(a, a.c - 7, 'dad', bark='ELF-ABET!'); cast(a, a.c - 4, 'mom'); a.gap(3); a.run(12, foes=2); cast(a, a.c - 5, 'dog1', bark='WOOF!', gift=3); t3.strong_case(a); a.run(10, foes=3); room(a, 'lights', light=1)
a = L.act('THE FROZEN FOUNTAIN')
a.run(14, foes=2); a.gap(3); a.run(10); a.spring(); a.run(8); a.gap(3)
x = a.c; a.run(36, foes=0); cast(a, x + 8, 'elf', bark='TEE HEE HEE!', act='dash'); clue(a, x + 13, 'A tiny pointy shoe. With a BELL on it.'); cast(a, x + 19, 'annie', bark='FROZEN SOLID!'); cast(a, x + 24, 'grandma', bark='HOW STRANGE, DEAR.')
a.say(x + 7, 'KINAN', 'HEY! That was an ELF! That elf just stole a whole bag of marshmallows!')
a.say(x + 14, 'ANNIE', "The fountain, the slides, even the hot chocolate! Everything is FROZEN. This isn't normal ice.")
a.say(x + 15, 'KINAN', 'Somebody froze the festival. And I know where to start. Follow that elf!', hold=True)
L.write(OUT + 'l13.js', HD)

# ---- 14 THE NAUGHTY ELVES ----
L = lv(MIDWAY, 14, 'THE NAUGHTY ELVES', 417, 'deck', 0.32, 'cocoa')
a = L.act('ELF MISCHIEF')
a.say(2, 'KINAN', 'They tied all the mittens together! They put a carrot on EVERYTHING! These elves are so naughty.')
a.say(3, 'KINAN', '...I kind of love them.')
a.run(12, foes=2); a.gap(3); a.run(8); t3.mallow_try(a); a.run(10); icewall(a); a.run(14, foes=3); a.gap(3); a.run(10)
a.say(a.c, 'GRANDPA', "(on the phone) An elf tied my shoelaces together. Good knots. Better than your dad's jokes.")
a.run(12, hidden=True); a.highblock(); a.run(12); cast(a, a.c - 5, 'cat1', bark='MEOW!', gift='heart'); room(a, 'elves')
a = L.act('THE MARSHMALLOW TRAIL')
a.say(3, 'SHAD', 'Marshmallows, bud! A whole trail of them! Do NOT eat the evidence. ...Okay, one.')
a.run(16, foes=2); cast(a, 11, 'shad', bark='MMF. WHAT?'); t3.mallow_river(a); a.run(10, foes=2); a.shelves(visible='heart'); a.boards(); a.run(10, foes=2); t3.mallow_tower(a); a.gap(3); a.run(12); cast(a, a.c - 5, 'dog2', bark='WOOF!', gift=3)
a.say(a.c, 'DAD', 'What do you call an elf who sings, bud? A WRAPPER!')
a.run(10)
a.say(a.c, 'KINAN', 'The elves built a MAZE out of presents! Red, blue, red... I can figure this out.')
boxbridge(a); a.run(14, foes=2)
a = L.act('ONE VERY TALL MAN')
a.run(14); a.gap(3); a.run(12); boss_room(a, 'xmas-elves')
x = a.c; a.run(32, foes=0); clue(a, x + 11, 'A pay slip: ONE HUNDRED MARSHMALLOWS. Signed, THE HUMBUG.'); cast(a, x + 17, 'chenoa', bark='WHO IS THE HUMBUG?'); cast(a, x + 21, 'elf', bark='SORRY!')
a.say(x + 12, 'KINAN', "ONE HUNDRED marshmallows?! For that, I'd tie some mittens too. Down we go!")
L.write(OUT + 'l14.js', HD)

# ---- 15 THE ICE PALACE ----
L = lv(ICE, 15, 'THE ICE PALACE', 418, 'jingle', 0.4, 'snow')
a = L.act('THE FRONT HALL')
a.say(2, 'KINAN', 'WHOA. A whole palace made of ice! Somebody carved EVERY bit of this!')
a.say(26, 'KINAN', 'Whoa, whoa, WHOA! The floor is SLIPPERY!')
a.run(16); a.gap(3); a.run(12, fly=True); t3.ice_try(a); a.run(8, foes=2); icewall(a); a.gap(3); a.run(10, foes=2); a.highblock(); a.run(10)
a.say(a.c, 'DAD', "What's an ice palace's favourite kind of music, bud? COOL... hee... cool jazz... HAHAHA...", fx='wheeze')
a.say(a.c, 'KINAN', "He's sliding. Mom! Dad is laughing AND sliding!")
a.run(14, hidden=True); cast(a, a.c - 6, 'dad', bark='WHOOOOPS!', act='dash'); a.gap(3); a.run(10)
zone(a, 'ice'); a = L.act('THE HALL OF STATUES')
a.say(3, 'ANNIE', 'So many ice sculptures! Swans, castles, a very good dog. And EVERY one has a ribbon. Second place.')
a.run(16, foes=2); cast(a, 11, 'annie', bark='SECOND PLACE?'); a.shelves(visible='heart'); a.gap(3); a.run(12); a.spring(); a.run(10)
cast(a, a.c - 4, 'shad', act='slam'); a.run(20, foes=4); t3.ice_fall(a); a.gap(3); a.run(10, foes=2); t3.ice_fish(a); a.run(10); cast(a, a.c - 4, 'cat3', bark='PURRRR.', gift=3)
x = room(a, 'beam'); a.extra['ice'] = [[0, x - 1], [x + 28, a.c - 1]]; t3.dry(a); a = L.act('THE TROPHY ROOM')   # (a carpet in the puzzle room: no ice underfoot while he thinks)
a.run(14, foes=2); a.gap(3); a.run(10); a.highblock(gift='cake'); a.run(8); a.gap(3)
x = a.c; a.run(36, foes=0); clue(a, x + 11, 'Forty ribbons on one wall. ALL of them say SECOND PLACE.'); cast(a, x + 18, 'grandma', bark='OH DEAR. LOOK AT THE TIME.'); cast(a, x + 24, 'mom', bark='MOTHER?')
a.say(x + 12, 'KINAN', "Forty years of SECOND place. That's a motive! So... who kept coming FIRST?")
a.say(x + 17, 'GRANDMA (EDMONTON)', 'Oh, who could remember that, sweetheart. Was that a noise? In that burrow? Go look!', hold=True)
zone(a, 'ice')
L.write(OUT + 'l15.js', HD)

# ---- 16 THE HUMBUG ----
L = lv(BURROW, 16, 'THE HUMBUG', 419, 'deck', 0.42, 'cocoa')
a = L.act('THE LONG BURROW')
a.say(2, 'KINAN', "A door in the ground. It says: GO AWAY. And under that: NO JINGLING.")
a.run(16); a.gap(3); a.run(12, foes=2); a.tunnel(8); a.run(12, fly=True); a.highblock(); icewall(a); a.gap(3); a.run(10)
a.say(a.c, 'CHENOA', "Somebody lives down here. Look, tiny slippers! SIX of them!")
a.run(14, hidden=True); cast(a, a.c - 6, 'chenoa', bark='SIX SLIPPERS!'); t3.hush_try(a); a.run(10, foes=2); room(a, 'jugs')
a = L.act('THE PANTRY')
a.say(3, 'DAD', 'Know why they call him the Humbug, bud? He never learned the WORDS!')
a.run(16, foes=2); cast(a, 11, 'dad', bark='HMM HMM HMMM!'); a.shelves(visible='heart'); a.gap(3); a.run(10); t3.hush_socks(a); a.gap(3); a.run(12, foes=2); a.tower('ladder'); t3.hush_loud(a); a.run(10); cast(a, a.c - 5, 'dog1', bark='WOOF!', gift='heart')
a.say(a.c, 'GRANDPA', '(on the phone) He never learned the words? HA! Six out of ten, son. Do NOT tell your mother.')
a.run(10)
a.say(a.c, 'KINAN', "He locked his pantry with PRESENTS? He's not even good at being grumpy.")
airlock(a); a.run(8)
a = L.act('BAH!')
a.run(14); a.gap(3); a.run(12); boss_room(a, 'xmas-humbug')
x = a.c; a.run(32, foes=0); clue(a, x + 11, 'A blue pointy hat, covered in frost.'); cast(a, x + 17, 'annie', bark='BRRR! IT IS FREEZING!'); cast(a, x + 22, 'mom', bark='THAT POOR BUG.')
a.say(x + 12, 'KINAN', 'A pointy hat. A mountain of snow. So the wizard is REAL. And now he has a very cold head!')
L.write(OUT + 'l16.js', HD)

# ---- 17 BLIZZARD MOUNTAIN ----
L = lv(PEAK, 17, 'BLIZZARD MOUNTAIN', 420, 'jingle', 0.46, 'snow'); L.up = 32
a = L.act('UP THE MOUNTAIN')
a.say(2, 'SHAD', '(on the phone) Dress warm, bud! And if the snow starts to GLOW, run!')
a.run(16); a.gap(3); a.run(8); t3.kite_try(a); icewall(a); a.run(6, foes=2); t3.kite_gorge(a); a.run(8, foes=2); a.stairs(v=1); a.run(6, foes=0); shapes.zipline(a); a.gap(3); a.run(12)
a.say(a.c, 'DAD', "What do you call a wizard in a snowstorm? LOST, bud. He's just... he's lost. So am I.")
a.say(28, 'KINAN', 'That wind is trying to push me OFF this mountain!')
a.run(14, hidden=True); cast(a, a.c - 6, 'dad', bark='IS THIS THE PARKADE?'); a.shelves(visible='heart', v=1); a.gap(3); a.run(12); cast(a, a.c - 5, 'elf', bark='GO GET HIM!', gift=5); t3.kite_wall(a); a.run(8); room(a, 'ferry')
a.say(a.c, "THE GRUMPY SNOWMAN", "More cousins live up here, kid. I told them about you. They only throw snow because they're SHY.")
a.run(14, foes=2); cast(a, a.c - 10, 'snowman', bark='SAY HELLO, FRANK!')
zone(a, 'wind'); t3.dry(a, 'wind'); a = L.act('THE WIZARD\'S STAIRS')
a.say(3, 'ANNIE', "The ice is climbing up the stairs! It'll freeze ANYTHING it touches. Go, go, go!")
a.run(16, foes=0); cast(a, 11, 'annie', bark='CHALO, CHALO!')
climbs.ice(a, say=['ANNIE', 'The frost is rising! CLIMB!'],
      done=['KINAN', "I made it! And there's a light on up there. Somebody is... carving something?"], spd=CLIMB[L.xn])
L.write(OUT + 'l17.js', HD)

# ---- 18 THE BLIZZARD WIZARD ----
L = lv(PEAK, 18, 'THE BLIZZARD WIZARD', 420, 'deck', 0.48, 'snow')
a = L.act('THE LAST STORM')
a.say(2, 'KINAN', "One wizard. One frozen festival. One kid with a LOT of snowballs. Let's go!")
a.run(12, foes=2); t3.spell_try(a); a.gap(3); a.run(10, foes=2); icewall(a); a.run(6); t3.spell_wall(a); a.run(10, foes=2, hidden=True); a.shelves(visible='heart'); a.gap(3); a.run(8)
cast(a, a.c - 4, 'dad', act='vac'); a.run(14, foes=4); t3.spell_cage(a); a.run(8); cast(a, a.c - 4, 'cat2', bark='...MEOW.', gift='heart')
zone(a, 'wind'); t3.dry(a, 'wind'); a = L.act('SECOND PLACE')
a.say(3, 'SABUMNIM', '(video call) The ice is not your enemy, Kinan. Focus first. Then kick.')
a.run(16, foes=1); a.gap(3); a.run(12, foes=0); boss_room(a, 'xmas-wizard')
x = a.c; a.run(92, foes=0)
cast(a, x + 8, 'wizard', bark='FORTY YEARS!'); cast(a, x + 13, 'grandma', bark='A HOT SPOON, DEAR.')
a.say(x + 9, 'KINAN', 'So who beat you? Who came first, forty years in a row?')
a.say(x + 10, 'GRANDMA (EDMONTON)', '...It was me, sweetheart. I use a hot spoon.')
a.say(x + 11, 'MOM', 'MOTHER!')
a.say(x + 12, 'KINAN', 'Grandma?! You were the CHAMPION this whole time?!', hold=True)
a.say(x + 30, 'GRANDMA (EDMONTON)', 'You carve beautifully, young man. How about this year, we make one TOGETHER?')
a.say(x + 31, 'THE BLIZZARD WIZARD', 'Together? Nobody ever asked me together. ...I have something in my eye. It is an icicle.')
a.say(x + 32, 'KINAN', 'Un-freeze the festival, and you can stand right beside us. Deal?', hold=True)
a.say(x + 50, 'SHAD', 'Look, bud! The festival! The lights are back ON!')
for k, (who, bark) in enumerate([('elf', 'ALL THE GLOVES ARE FIXED!'), ('humbug', 'EARPLUGS! BEST GIFT EVER.'), ('elf', 'TEE HEE!'), ('chenoa', 'HOT CHOCOLATE IS BACK!'), ('annie', 'SHABASH!'), ('dad', 'THAT WAS VERY ICE OF THEM.'), ('mom', 'NOBODY LICK THE STATUE.'), ('shad', 'WAY TO GO, BUD!')]): cast(a, x + 32 + k * 5, who, bark=bark)
cast(a, x + 71, 'statue'); cast(a, x + 75, 'cat1', bark='MEOW!'); cast(a, x + 77, 'dog1', bark='WOOF!')
a.say(x + 56, 'DAD', "That's one cool sculpture, bud. You could say they really... broke the ICE.")
a.say(x + 57, 'MOM', "...That one was actually good. Don't tell him.")
a.say(x + 68, 'THE BLIZZARD WIZARD', 'FIRST PLACE! WE GOT FIRST PLACE! Kid, there is a box for you under your tree. Careful. It is chilly.', hold=True)
a.goal = {'col': x + 82, 'row': GROUND - 1}
crowd(L, 7.4); L.write(OUT + 'l18.js', HD)

# ============ CHRISTMAS WORLD 4: THE CASE OF THE STOLEN MIDNIGHT ============
# New Year's Eve: every clock stops at 11:59. One clue a level: a mitten (Grandma), crumbs (Chenoa), a chewed pencil (Shad), a hose
# clamp (Dad), and in the tower's gears all of those, plus a sock (Mom) and a scanner battery (Annie). EVERYBODY did it: when the
# holiday ends, Kinan goes home, and nobody wanted that. The toque gag ends here too: it is under the hat.
SHOPC = world(['toysoldier', 'jumpgift', 'sock'], ['plane', 'bauble'])
SITE = world(['snowman', 'raccoon', 'gopher'], ['pigeon', 'bauble'])
MUSE = world(['babydino', 'jumpgift', 'toysoldier'], ['plane', 'bauble'])
TOWER = world(['toysoldier', 'raccoon', 'jumpgift'], ['pigeon', 'plane'])

# ---- 19 ELEVEN FIFTY-NINE ----
L = lv(HOME, 19, 'ELEVEN FIFTY-NINE', 405, 'deck', 0.28, 'laundry')
a = L.act('THE PARTY')
a.say(2, 'SHAD', "Happy New Year's Eve, bud! One minute to midnight! Get ready to count down!")
a.say(3, 'KINAN', "TEN! NINE! EIGHT! ...Wait. The clock isn't moving.")
a.run(18); cast(a, 9, 'clock'); cast(a, 20, 'shad', bark='ANY SECOND NOW!'); a.gap(3); a.run(12); toys_w4.beat1(a)
a.say(a.c + 2, 'DAD', "I'd tell you a joke about a broken clock, bud, but this isn't the TIME.")
a.run(14, hidden=True); cast(a, a.c - 6, 'dad', bark='TICK... TICK...'); a.gap(3); a.run(18, foes=2)
a.say(a.c, 'DAD', 'Take my stopwatch, bud. It makes everything go SLOW. You could say it buys you a few SECONDS.')
power(a); a.run(12, foes=3)
a = L.act('EVERY SINGLE CLOCK')
a.say(3, 'ANNIE', 'The oven clock, the car clock, my PHONE! All 11:59! Somebody has stolen midnight, detective!')
a.run(16, foes=2); cast(a, 11, 'annie', bark='EVEN MY PHONE!'); a.shelves(visible='heart'); a.gap(3); a.run(12); cast(a, a.c - 5, 'clock'); toys_w4.beat2(a); a.run(12); cast(a, a.c - 5, 'cat3', bark='PURRRR.', gift=3)
a.boards(); a.run(12); toys_w4.beat3(a); a.run(10)
a = L.act('THE FIRST CLUE')
a.run(14, foes=2); a.gap(3); a.run(10); a.spring(); a.run(8); a.gap(3); a.run(12)
x = a.c; a.run(34, foes=0); cast(a, x + 6, 'clock'); clue(a, x + 11, 'A fuzzy grey mitten, stuck in the clock. It smells like cookies.'); cast(a, x + 17, 'grandma', bark='WHAT MITTEN, DEAR?', gift='heart'); cast(a, x + 22, 'mom', bark='BEDTIME... EVENTUALLY.')
a.say(x + 12, 'KINAN', 'Grandma? Is this YOUR mitten?')
a.say(x + 13, 'GRANDMA (EDMONTON)', "Me? Oh, sweetheart. I'm just an old lady. Have a cookie! Look over THERE!")
a.say(x + 14, 'KINAN', 'No midnight, no New Year. The detective is back on the case!', hold=True)
L.write(OUT + 'l19.js', HD)

# ---- 20 THE CLOCK SHOP ----
L = lv(SHOPC, 20, 'THE CLOCK SHOP', 412, 'jingle', 0.34, 'cocoa')
a = L.act('A HUNDRED CLOCKS')
a.say(2, 'KINAN', 'A hundred clocks. And not ONE tick. This is the creepiest shop EVER.')
a.run(16); a.gap(3)
a.say(a.c - 1, 'KINAN', 'Wait. The big one is still turning! Climb on!')
wheel(a, 'hour'); a.run(12, fly=True); a.highblock()
a.say(a.c + 1, 'DAD', 'Did you hear about the hungry clock, bud? It went back FOUR... hee... four SEC... HAHAHA...', fx='wheeze')
a.say(a.c + 1, 'KINAN', '...Four seconds. Dad, you told that one at my SCHOOL. The lunch lady is still laughing.')
a.run(14, hidden=True); cast(a, a.c - 6, 'dad', bark='FOUR SECONDS!'); a.gap(3); a.run(10); toys_w4.hour1(a, visible='heart'); a.run(12); room(a, 'clocks')
a = L.act('THE CUCKOO ROOM')
a.say(3, 'MOM', "Sweetie, don't touch ANYTHING in here. Honey, that means you too.")
a.run(14); cast(a, 11, 'mom', bark='HANDS IN POCKETS!'); a.shelves(); a.gap(3); a.run(10, foes=2); toys_w4.hour2(a); a.run(12); cast(a, a.c - 5, 'clock'); toys_w4.hour3(a); a.run(10); a.spring(); a.run(12); cast(a, a.c - 5, 'dog2', bark='WOOF!', gift=3)
a.say(a.c, 'KINAN', "No floor! But there are blue outlines all the way across the hole. So where's the light?")
boxbridge(a); a.run(8)
a = L.act('THE LAST COOKIE')
a.run(14); a.gap(3); a.run(12); boss_room(a, 'xmas-chenoa')
x = a.c; a.run(30, foes=0); clue(a, x + 11, 'Cookie crumbs INSIDE the cuckoo clock. Fresh ones.'); cast(a, x + 17, 'annie', bark='VERY FRESH!')
a.say(x + 12, 'KINAN', 'A mitten AND crumbs. So there were TWO of them...')
crowd(L, 8.6); L.write(OUT + 'l20.js', HD)

# ---- 21 THE NIGHT SHIFT ----
L = lv(SITE, 21, 'THE NIGHT SHIFT', 413, 'deck', 0.4, 'snow')
a = L.act('THE JOB SITE')
a.say(2, 'SHAD', "My job site! Nothing to see here, bud! No clues at all! Great! Let's go home!")
a.run(16); cast(a, 11, 'shad', bark='NOTHING HERE!'); a.gap(3); a.run(12, fly=True); toys_w4.crane1(a, visible='heart'); a.run(12, foes=2)
a.say(a.c, 'GRANDPA', "(on the phone) Night shift, Kinan? I worked nights once. It finally DAWNED on me. Tell your dad that one's mine.")
a.run(12, hidden=True); a.highblock(); a.gap(3); a.run(10); cast(a, a.c - 5, 'dog1', bark='WOOF!', gift=3); room(a, 'crane')
a = L.act('THE HIGH BEAMS')
a.run(14); toys_w4.crane2(a); a.run(10); a.ropes(10); a.run(12); cast(a, a.c - 5, 'cat1', bark='MEOW!', gift='heart')
a.say(a.c + 3, 'DAD', 'Rush hour up here, bud! Worse than the camp kitchen on pancake day. Stand back, here comes the hydro vac!')
cast(a, a.c + 4, 'dad', act='vac'); a.run(22, foes=4); a.gap(3); a.run(10); toys_w4.crane3(a); a.run(12)
a.say(a.c, "THE GRUMPY SNOWMAN", "Kid! I got a real JOB! Night guard! I stand very, very still. I'm SO good at it.")
a.say(a.c + 1, 'DAD', "A cool head, bud. That's what you want in a guard. A cool head, and a COLD everything else.")
a.run(14, foes=0); cast(a, a.c - 9, 'snowman', bark='HALT! OH. IT IS YOU.'); a.run(8)
a = L.act('THE FOREMAN')
a.run(14); a.gap(3); a.run(12); boss_room(a, 'xmas-foreman')
x = a.c; a.run(30, foes=0); clue(a, x + 11, 'A carpenter pencil. Chewed. Somebody was NERVOUS.'); cast(a, x + 17, 'shad', bark='LOTS OF GUYS CHEW PENCILS!')
a.say(x + 12, 'KINAN', 'A mitten. Crumbs. A pencil. How many people steal ONE minute?!')
crowd(L, 8.4); L.write(OUT + 'l21.js', HD)

# ---- 22 THE MUSEUM AT NIGHT ----
L = lv(MUSE, 22, 'THE MUSEUM AT NIGHT', 414, 'jingle', 0.44, 'cocoa')
a = L.act('AFTER CLOSING')
a.say(2, 'KINAN', '(whispering) The museum. At night. With ALL the dinosaurs. This is the best clue EVER.')
a.run(16); a.gap(3); a.run(12, fly=True); toys_w4.bones1(a, visible='heart'); a.run(10, foes=2); a.gap(3); a.run(12)
a.say(a.c, 'DAD', "What do you call a dinosaur that's asleep, bud? A dino-SNORE.")
a.say(a.c + 1, 'MOM', "Ha! ...No. I didn't laugh. That was a cough.", fx='laugh')
a.run(14, hidden=True); cast(a, a.c - 7, 'dad'); cast(a, a.c - 4, 'mom'); a.gap(3); a.run(10)
a.say(a.c, 'ANNIE', 'The museum locks its doors with holiday boxes? This is VERY bad security. Shabash, museum.')
lock(a); a.run(8)
a = L.act('THE BONE HALL')
a.say(3, 'ANNIE', "Something BIG is awake in here. My scanner says it's VERY grumpy. Chalo... slowly.")
a.run(14, foes=2); cast(a, 11, 'annie', bark='QUIET, PLEASE!'); a.highblock(); a.run(10); toys_w4.bones2(a); a.boards(); a.run(10); a.tower('ladder'); a.gap(3); a.run(12)
cast(a, a.c - 6, 'cat2', bark='...MEOW.', act='dash')
a.say(a.c - 8, 'KINAN', "The cat?! ...You know what? I'm not even surprised.")
toys_w4.bones3(a); a.run(12); cast(a, a.c - 5, 'cat4', bark='MEOW!', gift='heart'); room(a, 'art')
a = L.act('WAY PAST BEDTIME')
a.run(14); a.gap(3); a.run(12); boss_room(a, 'xmas-rex')
x = a.c; a.run(30, foes=0); clue(a, x + 11, "A hose clamp. The kind that goes on a HYDRO VAC."); cast(a, x + 17, 'dad', bark='NEVER SEEN IT.'); cast(a, x + 21, 'mom', bark='HONEY...')
a.say(x + 12, 'KINAN', "Dad?! No. It can't be. Four clues, and every one of them points at somebody ELSE!")
crowd(L, 8.2); L.write(OUT + 'l22.js', HD)

# ---- 23 THE BIG CLOCK TOWER ----
L = lv(TOWER, 23, 'THE BIG CLOCK TOWER', 415, 'deck', 0.48, 'snow'); L.up = 38
a = L.act('THE STUCK GEARS')
a.say(2, 'KINAN', 'The biggest clock in the city. If I can start THIS one, midnight has to come back!')
a.run(16); a.gap(3)
a.say(a.c - 1, 'KINAN', 'These clock hands still turn! I can RIDE them!')
wheel(a, 'hour'); a.run(10, foes=2); toys_w4.key1(a, visible='heart'); a.run(12, fly=True); a.highblock(); a.gap(3); a.run(12, foes=2); toys_w4.key2(a); a.run(12)
cast(a, a.c - 5, 'chenoa', bark='OH. HI.', gift=5)
a.say(a.c - 7, 'CHENOA', "Little bro! You don't want to go up there! It's dusty! There are... bats! Dusty bats!")
a.gap(3); a.run(12, foes=2); toys_w4.key3(a); a.run(14, hidden=True); cast(a, a.c - 6, 'grandma', bark='STAY FOR COOKIES!', gift='heart')
a.say(a.c, 'DAD', 'I made a belt out of watches once, bud. It was a WAIST of time.')
a.say(a.c + 1, 'GRANDPA', "(on the phone) EIGHT out of ten! Who's this, and what have you done with my son?")
a.run(12)
a = L.act('UP THE TOWER')
a.say(3, 'DAD', "Bud, before you go up... the confetti machine is up there. And I may have leaned on it.")
a.run(16, foes=0); cast(a, 11, 'dad', bark='OOPS. AGAIN.'); power(a)
climbs.clock(a, say=['DAD', "It's ALL coming out, bud! CLIMB!"],
      done=['KINAN', 'The gears are JAMMED! The OTHER mitten, more crumbs, another pencil, another clamp, a battery and a SOCK! Whose is WHOSE?'], spd=CLIMB[L.xn])
crowd(L, 8.6); L.write(OUT + 'l23.js', HD)

# ---- 24 MIDNIGHT: everybody did it ----
L = lv(CITY, 24, 'MIDNIGHT', 416, 'jingle', 0.42, 'snow')
a = L.act('ONE MINUTE LEFT')
a.say(2, 'KINAN', 'The clock is ticking again! ONE minute! I have to get home and solve this case. ALL the suspects are there!')
a.run(16); toys_w4.fuse1(a, visible='heart'); a.run(14, hidden=True); a.gap(3); a.run(12); toys_w4.again(a); a.run(12)
a.say(a.c - 3, 'SHAD', '(on the phone) Take the toboggan, bud! Down the river valley! JUMP the cracks!', fx='now')
a.skatest(46, gaps=2); a.run(12); toys_w4.fuse2(a); a.run(14); cast(a, a.c - 5, 'moose', bark='I AM STILL A REINDEER.', gift='heart')
a.say(a.c, "THE GRUMPY SNOWMAN", 'Nobody ever gave us presents, kid. So I knitted HATS! One for every cousin. They cried. It was icicles.')
a.say(a.c + 1, 'KINAN', "Case closed. The HAT case. That's the best one yet.")
a.run(16, foes=0); cast(a, a.c - 11, 'snowman', bark='HATS FOR EVERYBODY!')
a = L.act('THE LONGEST HILL')
a.say(3, 'DAD', '(on the phone) That rumbling, bud? The fireworks shook the snow loose. ALL the snow.')
a.run(14); a.gap(3); a.run(10); a.stairs(); a.run(8); toys_w4.fuse3(a); a.run(10); a.highblock(); a.run(8); a.gap(3); a.run(18)
a.boss = {'kind': 'chase', 'look': 'snow', 'startCol': 8, 'col1': a.c - 12, 'spd': 2.45,
          'say': ['CHENOA', 'SNOW! So much snow! RUN, little bro!'], 'done': ['KINAN', 'Made it! Ha! ...Uh. Why is the snow GROWLING?']}
# Mom at last (the owner: "Maybe she could come in at the end"): the avalanche piles up into a face in the front yard. index.html "KNOCK, KNOCK"
a = L.act('KNOCK, KNOCK')
a.run(10, foes=0); boss_room(a, 'xmas-whumpf')
# the front hall: he solves it himself (index.html PZV.case: the six suspects stand there in person, then run ahead to the party)
a = L.act('THE CASE')
a.lay = [[0, 0]]   # one flat floor: this is indoors (index.html whRoom draws the party room over these columns)
a.say(0, 'KINAN', 'And here they are. ALL the suspects. In ONE room.')
room(a, 'case', before=0, after=0)
a = L.act('THE CONFESSION'); a.quiet = True   # (the family's big scene: no bells over it)
a.lay = [[0, 0]]
x = 0; a.run(112, foes=0)
cast(a, 9, 'clock', runs=True); cast(a, 21, 'grandma', bark='THE MITTEN WAS MINE.'); cast(a, 24, 'chenoa', bark='THE CRUMBS TOO.'); cast(a, 17, 'annie', bark='MY BATTERY!'); cast(a, 47, 'dad', bark='THAT IS A LOAD OFF MY MINUTE!'); cast(a, 27, 'mom', bark='MY SOCK.'); cast(a, 34, 'shad', bark='MY PENCIL.')
# (the long talk is gone: they own up in his case room, one by one, as he marks them. He stands still for ONE line, the one that matters)
a.say(36, 'SHAD', "Why? Because when the holidays end, you go home, bud. And nobody wanted that part.", hold=True)
a.say(37, 'KINAN', '...You guys. You know I can just come BACK, right?')
for k, (who, bark) in enumerate([('magpie', 'KAK!'), ('king', 'BOTTLE CAPS FOR EVERYBODY!'), ('snowman', 'I GOT INVITED!'), ('moose', 'REINDEER.'), ('elf', 'TEE HEE HEE!'), ('humbug', 'BAH. FINE. ONE PARTY.'), ('wizard', 'HAPPY NEW ICE!'), ('whumpf', 'I AM ONLY MELTING A LITTLE!')]): cast(a, 51 + round(k * 2.9), who, bark=bark)
cast(a, 42, 'nana', bark='OH, HERE WE GO.'); cast(a, 44, 'grandpa', bark='REMATCH TONIGHT, SON.')
cast(a, 73, 'cat1', bark='MEOW!'); cast(a, 75, 'dog1', bark='WOOF!'); cast(a, 77, 'cat3', bark='PURRRR.'); cast(a, 79, 'dog2', bark='WOOF!'); cast(a, 84, 'fire'); cast(a, 91, 'tree'); cast(a, 97, 'clock', runs=True)
a.say(80, 'KINAN', 'FIVE! FOUR! THREE! TWO! ONE!')
a.say(81, 'DAD', "HAPPY NEW YEAR! I haven't told you a joke since LAST year, bud!")
a.say(82, 'KINAN', "DAD! ...I was going to say that one. Oh no. I'm turning into you.")
a.say(98, 'SHAD', 'Best Christmas ever, bud. Come back any time. Well. Any time but 11:59.', hold=True)
a.goal = {'col': 104, 'row': GROUND - 1}
crowd(L, 7.4); L.write(OUT + 'l24.js', HD)

# ---- 25 THE TALLEST TREE: the bonus climb beside level 2 (he has the star back). A real tree, nuts rolling down it, and Sir
# Chestnut in the nest: he thought the light bulbs were nuts. index.html "THE TALLEST TREE" ----
def tree(a, half, say, start, after):
    a.route.append(['shaft', a.c, ['tree', 'squirrel', len(half), 30], {}])
    x = a.c; w = 30; a.g(x, x + w + 3)
    L0, R0, c, n = x + 1, x + w, x + 15, len(half); S = GROUND - 6 * (n + 1)
    a.sol(x, S - 9, x, 8); a.sol(x + w + 1, S - 9, x + w + 1, 11)      # the candy cane poles
    lad = []; prev = GROUND
    for k in range(n + 1):
        row = GROUND - 6 * (k + 1); h = half[min(k, n - 1)]; right = k % 2 == 0
        lo, hi = (c - h + 1, c + h) if k < n else (L0, R0)
        for q in range(lo, hi + 1): a.tile('shelf', q, row)
        cc = c + h - 2 if right else c - h + 3
        a.ladders.append([cc, row, prev - 1]); lad.append(cc); prev = row
        if k < n: a.cand([[c - 3, row - 1], [c, row - 1], [c + 3, row - 1]]); a.cand([[c + (1 if not right else 0) - 5 * (1 if right else -1), row - 4]])
    a.boss = {'kind': 'rise', 'look': 'tree', 'col0': L0, 'col1': R0, 'startCol': L0 + 1, 'stopRow': S + 2, 'summitRow': S, 'spd': 1,
              'summit': 'squirrel', 'crab': [L0 + 1, R0 - 5], 'gateCol': R0 - 3, 'say': start, 'after': after,
              'tree': {'c': c, 'half': half, 'lad': lad, 'say': say}}
    a.cps = [[2, GROUND]]; a.goal = {'col': R0 - 1, 'row': S - 1}
    a.c = x + w + 4
    return S, c
L = lv(SNOW, 25, 'THE TALLEST TREE', 421, 'jingle', 0.3, 'snow'); L.up = 45
a = L.act('THE DARK TREE')
a.say(2, 'KINAN', "That's the TALLEST Christmas tree I have ever seen. Why is it all dark?")
a.run(16); cast(a, 11, 'annie', bark='NOT ONE LIGHT!'); a.gap(3); a.run(12, fly=True)
a.say(a.c - 2, 'ANNIE', 'Somebody unscrewed the bulbs, Kinan. Ten thousand of them! My scanner found tooth marks. Very SMALL tooth marks.')
a.highblock(); a.gap(3); a.run(12, hidden=True); cast(a, a.c - 5, 'dad')
a.say(a.c - 3, 'DAD', "I tried to put the star up myself, bud. But the job had its ups and downs. Mostly DOWNS.")
a.shelves(visible='heart'); a.gap(3); a.run(12); cast(a, a.c - 5, 'mom', bark='HOLD ON TIGHT!'); a.stairs(); a.run(8)
a = L.act('THE PRESENTS UNDERNEATH')
a.say(3, 'CHENOA', "Presents as big as HOUSES, little bro! They're only decorations. I checked. Twice.")
a.run(14); cast(a, 11, 'chenoa', bark='I SHOOK THEM ALL!'); lock(a); a.run(8); a.gap(3); a.run(10, foes=2); a.tower('ladder'); a.spring(); boxbridge(a)
a.say(a.c, 'SHAD', "That's a big climb, bud. Three points of contact on the ladder, and don't look down till you're proud.")
a.run(12); cast(a, a.c - 5, 'shad', bark='YOU GOT THIS!', gift='heart')
a = L.act('UP THE TALLEST TREE')
a.say(3, 'KINAN', 'Okay, star. You and me. All the way to the top.')
a.run(14, foes=0); cast(a, 10, 'clue', clue='A nutshell. And another one. They go all the way UP.')
S, c = tree(a, [13, 12, 11, 10, 9, 8],
    say=[[1, 'CHENOA', 'Every branch you reach lights up! I can see you from HERE, little bro!'],
         [3, 'DAD', "How do you catch a squirrel, bud? Climb a tree and act like a NUT!"],
         [4, 'MOM', "(on the phone) Sweetie, I can see a tiny person in that tree. Please tell me it's not you."],
         [5, 'KINAN', "It's... a very brave decoration, Mom!"]],
    start=['KINAN', 'Whoa! NUTS are rolling down the branches! JUMP over them!'],
    after=[['KINAN', "They're LIGHT BULBS, sir! But Grandma always cooks too much. You're ALL coming for dinner!", 4],
           ['SHAD', '(on the phone) The whole city is looking up, bud. Go on. Put up the STAR!', 4],
           ['DAD', "(on the phone) Thirteen squirrels for dinner? I hope they don't SHELL out for seconds, bud!", 3.6],
           ['MOM', "(on the phone) Oh, sweetie. It's beautiful. ...Now come down from there. SLOWLY.", 3.6]])
a.golden = {'col': c - 11, 'row': GROUND - 18 - 1}; a.secrets.append({'kind': 'hidden', 'col': c - 11, 'row': GROUND - 18 - 1, 'prize': 'GOLDEN CANDLE'})
a.golden['col'] = a.secrets[-1]['col'] = c - 10
for k, kind in ((1, 'heart'), (4, 'heart')): a.tile('gift', c + 5, GROUND - 6 * (k + 1) - 4, kind)
L.write(OUT + 'l25.js', HD)

# ==== 26 THE SNORING HILL (World 2's bonus climb, after the rink): a giant snowman, asleep, with a weathervane on his hat ====
def climb(a, look, c_, tiers, S, walls, say0, say, after):   # the frame of a big climb (index.html THE BIG CLIMBS): two walls, the floors, the summit's gate and goal
    x = a.c; w = 30; a.g(x, x + w + 3); c = x + 15; L0, R0 = x + 1, x + w
    a.route.append(['shaft', a.c, [look, 'climb', len(tiers), w], {}])
    a.sol(x, S - 9, x, walls); a.sol(x + w + 1, S - 9, x + w + 1, 11)
    T2 = []
    for row, spans in tiers:
        T2.append([row, [[c + p, c + q] for p, q in spans]])
        for p, q in spans:
            for k in range(c + p, c + q + 1): a.tile('shelf', k, row)
    for k in range(L0, R0 + 1): a.tile('shelf', k, S)
    T2.append([S, [[L0, R0]]])
    a.boss = {'kind': 'climb', 'look': look, 'c': c, 'col0': L0, 'col1': R0, 'startCol': L0 + 1, 'summitRow': S, 'gateCol': R0 - 3, 'tiers': T2, 'say0': say0, 'say': say, 'after': after}
    a.cps = [[2, GROUND]]; a.goal = {'col': R0 - 1, 'row': S - 1}; a.c = x + w + 4
    return c
L = lv(SNOW, 26, 'THE SNORING HILL', 422, 'jingle', 0.44, 'snow'); L.up = 59
a = L.act('THE HILL THAT SNORES')
a.say(2, 'KINAN', 'The sleigh tracks go right up that hill. And the hill is... SNORING?')
a.run(14); cast(a, 10, 'annie', bark='IT HAS A HEARTBEAT!'); a.gap(3); a.run(12, fly=True)
a.say(a.c - 2, 'ANNIE', "My scanner says that hill is four hundred years old, Kinan. And that it's wearing a scarf.")
a.highblock(); sky(a); a.gap(3); a.run(14, foes=2); cast(a, a.c - 5, 'dad', bark='BIG HILL!')
a.say(a.c - 3, 'DAD', "That's no hill, bud. That's a giant snowman! And I'd say he's out COLD.")
a.gap(3); a.run(12, fly=True); a.stairs(); a.run(8)
a = L.act('TIPTOE')
a.say(3, 'THE GRUMPY SNOWMAN', "SHHH! That's my GRANDPA! He sat down for one little nap, and that was in 1974.")
a.run(14); cast(a, 11, 'snowman', bark='SHHHH!'); a.gap(3); a.run(12, foes=2); a.shelves(visible='heart'); a.gap(3)
a.run(14); cast(a, a.c - 6, 'mom', bark='WIPE YOUR FEET!')
a.say(a.c - 4, 'MOM', 'Mister, you wipe your boots before you climb on anybody. And NO stomping. The poor man is sleeping.')
a.tunnel(8); a.spring(); a.run(12, hidden=True); cast(a, a.c - 5, 'chenoa', bark='HONK HIS NOSE!', gift='heart')
a = L.act('UP THE SLEEPING GIANT')
a.say(3, 'KINAN', 'Okay. Quiet feet. Very, very quiet feet. ...Why did I wear the JINGLE boots?!')
a.run(14, foes=0); cast(a, 10, 'clue', clue='One tin feather, very rusty. It fell from way UP there.')
c = climb(a, 'giant', None, [[8, [[-12, -5], [6, 13]]], [-8, [[-12, 13]]], [-18, [[-9, 10]]], [-27, [[-6, 7]]], [-36, [[1, 9]]]], -44, 8,
    ['KINAN', 'His buttons move when he breathes! Hop on when they come close!'],
    [[1, 'SHAD', "(on the phone) You're standing on his BELT, bud. That thing is holding up a LOT of snow. Easy does it."],
     [2, 'MOM', '(on the phone) Sweetie, I can hear snoring. Is your father asleep on the job again?'],
     [3, 'DAD', "(on the phone) Climbing a moustache, bud? I have to say, that idea is GROWING on me."],
     [4, 'KINAN', "Don't sneeze, Mister Snowman. Don't sneeze. Please do NOT..."]],
    [['KINAN', 'So THAT is why the sleigh flew in circles all night! It was following YOU!', 3.6],
     ['GRANDPA SNOWMAN', 'Mmmf... is it Christmas already? Why, hello up there. What a polite little hat I have.', 4],
     ['DAD', "(on the phone) He slept through fifty Christmases? That's a lot of presents to CATCH up on, bud! He must be SNOWED under!", 4],
     ['MOM', '(on the phone) Tell him supper is at six. And tell him to bring his own chair.', 3.6]])
for p in range(-12, -7): a.tile('shelf', c + p, 0)
for p in range(9, 14): a.tile('shelf', c + p, 2)
for p in (-8, -7, 8, 9): a.tiles['shelf'] = [t for t in a.tiles['shelf'] if t != [c + p, -18]]; a.tile('spring', c + p, -18)
a.cand([[c - 10, 7], [c - 8, 7], [c + 8, 7], [c + 10, 7], [c, 1], [c + 1, 1], [c, -3], [c + 1, -3], [c, -7], [c + 1, -7]])
a.cand([[c - 6, -9], [c - 3, -9], [c + 4, -9], [c + 7, -9], [c - 13, -13], [c - 13, -15], [c + 13, -13], [c + 13, -15]])
a.cand([[c - 3, -19], [c, -19], [c + 1, -19], [c + 4, -19], [c - 7, -23], [c + 8, -23], [c - 3, -28], [c, -28], [c + 1, -28], [c + 4, -28]])
a.cand([[c + 9, -31], [c + 9, -33], [c + 3, -37], [c + 5, -37], [c + 7, -37], [c + 5, -40], [c + 5, -42]])
a.tile('gift', c - 10, -4, 'heart'); a.tile('gift', c - 4, -31, 'heart')
a.golden = {'col': c - 11, 'row': -1}; a.secrets.append({'kind': 'hidden', 'col': c - 11, 'row': -1, 'prize': 'GOLDEN CANDLE'})
L.write(OUT + 'l26.js', HD)

# ==== 27 THE FROZEN WHEEL (World 3's bonus climb, after the elves): the festival's giant double wheel, and one very fluffy yak ====
L = lv(MIDWAY, 27, 'THE FROZEN WHEEL', 417, 'jingle', 0.57, 'cocoa'); L.up = 57
a = L.act('THE QUIET END OF THE FAIR')
a.say(2, 'KINAN', "That's the BIGGEST wheel I have ever seen. Why is nobody on it?")
a.run(14, foes=2); cast(a, 10, 'elf', bark='BRRR!'); a.gap(4); a.run(12, foes=3)
a.say(a.c - 2, 'A NAUGHTY ELF', 'The blizzard froze it solid! We were going to fix it. Then there was a snowball. We got distracted.')
icewall(a); a.gap(3); a.run(12, fly=True); cast(a, a.c - 5, 'chenoa', bark='YOU GO FIRST!')
a.say(a.c - 3, 'CHENOA', "I'll hold your mitts. You go first. That's what little brothers are FOR.")
a.gap(4); a.run(12, foes=3); a.highblock(); a.stairs(); a.run(8)
a = L.act('TICKETS, PLEASE')
a.say(3, 'MOM', "One ride. ONE. And you sit properly, mister. I've seen how you sit on a couch.")
a.run(14, foes=2); cast(a, 11, 'mom', bark='SIT PROPERLY!'); a.gap(4); a.run(10, foes=2); shapes.lift(a, v=1); a.boards(); a.run(12, hidden=True)
a.say(a.c, 'GRANDPA', '(on the phone) I got stuck at the top of one of those once. Best nap of my life.')
a.gap(4); a.run(12, fly=True); a.shelves(visible='heart'); a.gap(3); a.run(12, foes=3); cast(a, a.c - 5, 'dad', bark='OH, MY BACK!', gift='heart')
a.say(a.c - 3, 'DAD', "I'd go up with you, bud, but I have a WHEEL-y bad back.")
a.run(8)
a = L.act('UP THE FROZEN WHEEL')
a.say(3, 'KINAN', "It's frozen solid. Okay. Up the cabins, to the motor in the middle.")
a.run(14, foes=0); cast(a, 10, 'clue', clue='A ticket stub, chewed at one corner. It says: GOOD FOR ONE MORE TURN.')
c = climb(a, 'wheel', None, [[8, [[-5, 6]]], [-5, [[-3, 4]]], [-17, [[-12, 13]]], [-30, [[-3, 4]]]], -42, 8,
    ['SHAD', "(on the phone) See the motor box in the middle, bud? Three good KICKS. That's how we fix everything at work."],
    [[1, 'KINAN', 'One frozen motor. Three good kicks, coming right UP!'],
     [2, 'MOM', '(on the phone) Sweetie, why can I see you from the PARKING LOT?'],
     [3, 'ANNIE', '(on the phone) This motor froze too! Same trick, Kinan: three good kicks!']],
    [['KINAN', 'She was never mad at anybody. She just wanted one more turn!', 3.4],
     ['A NAUGHTY ELF', 'The lights! The lights are ON! Everybody, get ON!', 3.4],
     ['DAD', '(on the phone) See, bud? What goes around comes a-ROUND!', 3.4],
     ['MOM', '(on the phone) Fine. One turn. ...Okay, TWO.', 3]])
for q in (c + 6, c + 7, c - 6, c - 7): a.tile('shelf', q, 2); a.tile('shelf', q, -3); a.tile('shelf', q, -28)   # (service steps on the wheel's legs: cabin to cabin was a very picky jump)
a.cand([[c - 3, 7], [c - 1, 7], [c + 2, 7], [c + 4, 7], [c - 4, 3], [c + 5, 3], [c - 10, -2], [c + 11, -2], [c - 4, -6], [c + 5, -6]])
a.cand([[c + 11, -6], [c + 11, -8], [c + 10, -11], [c + 7, -14], [c - 9, -18], [c - 5, -18], [c + 6, -18], [c + 10, -18]])
a.cand([[c - 5, -22], [c - 9, -25], [c - 10, -28], [c - 4, -31], [c + 5, -31], [c - 10, -32], [c - 9, -36], [c - 6, -39]])
a.tile('gift', c - 12, -12, 'heart'); a.tile('gift', c + 12, -24, 'heart')
a.golden = {'col': c + 11, 'row': -34}; a.secrets.append({'kind': 'hidden', 'col': c + 11, 'row': -34, 'prize': 'GOLDEN CANDLE'})
L.write(OUT + 'l27.js', HD)

# ==== 28 THE MIDNIGHT ROCKET (World 4's bonus climb, after the clock shop): all the fireworks in one rocket, and a firecracker who is scared of midnight ====
L = lv(CITY, 28, 'THE MIDNIGHT ROCKET', 416, 'jingle', 0.72, 'snow'); L.up = 69
a = L.act('THE FIREWORKS FIELD')
a.say(2, 'KINAN', 'Every firework in the whole city is inside that ONE rocket? This is the best night of my LIFE.')
a.run(14, foes=2); cast(a, 10, 'shad', bark='BIGGEST ONE YET!'); a.gap(4); a.run(12, foes=3)
a.say(a.c - 2, 'SHAD', 'It goes off at midnight, bud. Only... midnight never comes. And now somebody is sitting on top of it!')
a.highblock(); a.gap(4); a.run(12, fly=True); cast(a, a.c - 5, 'mom', bark='WHO SIGNED FOR THIS?!')
a.say(a.c - 3, 'MOM', "Is that thing SAFE? Who signed the form? There's a FORM, isn't there? Mister, put your toque on.")
a.tower('ladder'); a.gap(4); a.run(12, foes=3); a.stairs(); a.run(8)
a = L.act('THE LAUNCH PAD')
a.say(3, 'CHENOA', 'Dibs on the window seat, little bro. You can have the seat with the FIRE.')
a.run(14, foes=2); cast(a, 11, 'chenoa', bark='WINDOW SEAT!'); a.gap(4); a.run(10, foes=2); shapes.zipline(a, v=1); a.run(12, hidden=True)
a.say(a.c, 'GRANDPA', '(on the phone) When I was a boy, we had ONE sparkler. We all looked at it, and then we went to bed.')
a.shelves(visible='heart'); a.gap(4); a.run(12, fly=True); a.tunnel(8); a.gap(3); a.run(12, foes=3); cast(a, a.c - 5, 'dad', bark='THREE! TWO! ONE!', gift='heart')
a.say(a.c - 3, 'DAD', 'How do you throw a party in space, bud? You PLANET!')
a.run(8)
a = L.act('UP THE MIDNIGHT ROCKET')
a.say(3, 'KINAN', "Somebody small is up there. And I think he's crying. Hang on, I'm coming UP!")
a.run(14, foes=0); cast(a, 10, 'clue', clue='A tiny gold paper hat. It smells like birthday candles.')
c = climb(a, 'rocket', None, [[8, [[-10, 11]]], [-6, [[-7, 8]]], [-18, [[-12, 13]]], [-30, [[-6, 7]]], [-44, [[-12, 13]]]], -54, 8,
    ['SHAD', "(on the phone) Arms swing out, arms fold in, bud. Green light: go! Red light: jump! It's the opposite of driving."],
    [[1, 'KINAN', "That's a REALLY big hook. I'm going to ride it. Nobody tell Mom."],
     [1, 'MOM', '(on the phone) I HEARD that, mister. WHAT hook?'],
     [2, 'ANNIE', '(on the phone) The numbers light up FIVE to ONE, Kinan! Start on five, and keep going!'],
     [3, 'SHAD', '(on the phone) That lift only goes up while you stand on it, bud. Watch for icicles!'],
     [4, 'DAD', '(on the phone) Tick goes left, tock goes right, bud. And Dad goes straight to the snack table.']],
    [['KINAN', "You were never the END of the party, Fizz. You're how it STARTS!", 3.4],
     ['SHAD', "(on the phone) Bud! BUD! We can see it from the driveway! Look UP! It's your NAME!", 3.6],
     ['DAD', '(on the phone) I just KNEW this party would take OFF!', 3.2],
     ['MOM', "(on the phone) That's my baby up there! ...Wait. WHY is my baby up there?!", 3.4]])
a.cand([[c - 5, 3], [c - 3, 3], [c + 4, 0], [c + 6, 0], [c - 5, -4], [c - 3, -4], [c - 8, -10], [c - 2, -10], [c + 3, -10], [c + 9, -10], [c - 12, -16]])
a.cand([[c - 10, -23], [c - 5, -24], [c + 1, -26], [c + 7, -28], [c - 1, -35], [c + 2, -35], [c - 1, -38], [c + 2, -38], [c - 1, -41], [c + 2, -41], [c - 4, -48], [c + 5, -51], [c - 3, -53]])
a.tile('gift', c + 10, -22, 'watch'); a.tile('gift', c - 13, -48, 'heart')
a.golden = {'col': c + 13, 'row': -16}; a.secrets.append({'kind': 'hidden', 'col': c + 13, 'row': -16, 'prize': 'GOLDEN CANDLE'})   # the far end of the second hook's swing
L.write(OUT + 'l28.js', HD)
# ---- 29 OOPS, IT'S JULY: the secret behind MIDNIGHT. No pits (a lake to swim in), no boss: a present for whoever solved it all ----
SUMMER = world(['mudcrab', 'ball', 'gopher'], ['mosquito', 'goose'])
L = lv(SUMMER, 29, "OOPS, IT'S JULY", 430, 'july', 0.36, 'flood')
def jul(a, *q):
    a.extra.setdefault('july', []).append(list(q))
    if not getattr(a, 'level_rows', None): a.level_rows = [('july', 1, [2])]
def lake(a, n):            # water he can swim in, right up to the edge of the sand: a miss is a splash, never a heart
    x = a.c; a.water.append([x, 12, x + n - 1, 13]); a.route.append(['lake', x, [], {}, x + n]); shapes.level(a, x - 2, x + n + 1); a.c += n; return x
def dock(a, c0, c1):       # Shad's planks, level with the bank
    for c in range(c0, c1 + 1): a.tile('shelf', c, 12)
    jul(a, 'dock', c0, 12, c1)
def turn(a, to):           # one giant clock: its hand is in the way until he has pushed it back
    x = a.c; a.run(16, foes=0, cand=False); shapes.level(a, x, x + 15); jul(a, 'turn', x + 4, 12, 8, to); return x

a = L.act('THE BEACH')
a.say(2, 'KINAN', 'We put the stolen minute back, and the clock went DING. So why is it so... HOT?')
a.say(3, 'DAD', "I may have turned it a LITTLE too far, bud. Surprise! It's JULY!")
a.run(24, foes=0); cast(a, 7, 'parasol'); cast(a, 12, 'mom', bark='TOQUE ON, MISTER!'); cast(a, 17, 'castle')
cast(a, 22, 'puddle', bark='I AM MELTING. BEST DAY EVER.'); a.run(12, foes=2); a.stairs(); a.run(10, foes=0)
a.say(a.c - 9, 'SHAD', 'I built you a dock, bud! Measured twice, cut once. ...And ONE plank is missing. How?!')
cast(a, a.c - 4, 'shad', bark='WHO TOOK MY PLANK?!'); cast(a, a.c - 7, 'hammer')
x = lake(a, 15); dock(a, x, x + 4); dock(a, x + 7, x + 14); a.cand([[x + 2, 11], [x + 5, 9], [x + 6, 9], [x + 9, 11], [x + 12, 11], [x + 6, 13], [x + 8, 13]])
a.golden = {'col': x + 11, 'row': 13}; a.secrets.append({'kind': 'hidden', 'col': x + 11, 'row': 13, 'prize': 'GOLDEN CANDLE'})   # under the planks, through the hole
a.run(14, foes=2, fly=True)
x = lake(a, 17)
for k in (2, 7, 12): jul(a, 'duck', x + k, 12); a.cand([[x + k, 9], [x + k + 1, 8], [x + k + 2, 9]])
a.run(10)
x = a.c; a.run(16, foes=0, cand=False); shapes.level(a, x, x + 15); jul(a, 'ball', x + 2, 12); jul(a, 'ball', x + 13, 12); a.foe(x + 8)   # two beach balls, a shelf in the clouds between them
shapes.sh(a, x + 5, x + 10, 5); a.cand([[x + 2, 8], [x + 3, 6], [x + 6, 4], [x + 8, 4], [x + 9, 4], [x + 13, 8]]); a.tile('gift', x + 7, 1, 'heart'); a.secrets.append({'kind': 'visible', 'col': x + 7, 'row': 1, 'prize': 'heart'})
a.say(a.c, 'ANNIE', 'I turned the snow blower UPSIDE DOWN, detective! Stand on the fan, and hold on to your toque!')
x = a.c; a.run(22, foes=0, cand=False); shapes.level(a, x, x + 21); cast(a, x + 3, 'annie', bark='IT IS SCIENCE!'); cast(a, x + 9, 'blower'); jul(a, 'fan', x + 8, 12, 9)
a.sol(x + 11, 5, x + 18, 11); jul(a, 'keep', x + 11, 12, x + 18, 7); a.cand([[x + 9, 9], [x + 9, 7], [x + 9, 5], [x + 12, 4], [x + 14, 4], [x + 16, 4], [x + 19, 5], [x + 20, 7]]); a.foe(x + 15, r=4)
a.run(12, foes=2)
a.say(a.c - 7, 'KINAN', 'That mosquito is as big as a TRUCK! It even has a licence plate!')
a.say(a.c - 6, 'DAD', 'What has four wheels and flies, bud? A GARBAGE truck! ...This one just flies.')
a.run(9, foes=0, cand=False); cast(a, a.c - 8, 'dad', bark='ALL ABOARD!')
x = lake(a, 24); jul(a, 'bug', x - 5, 12, x + 25); a.cand([[x + 2 + 3 * k, 6 + abs(k - 3) // 2] for k in range(7)] + [[x + 5, 13], [x + 10, 13], [x + 15, 13], [x + 20, 13]])
a.run(14, foes=0)

a = L.act("CHENOA'S PATIO")
a.say(3, 'CHENOA', 'Little bro! FORTY hungry customers, and my only waiter is a GOOSE. I need you. NOW!')
a.run(30, foes=0); cast(a, 8, 'goose', bark='HONK!'); cast(a, 16, 'foodtruck'); cast(a, 22, 'grill'); cast(a, 26, 'mom', bark='HATS ON, EVERYBODY!')
a.say(21, 'MOM', 'Look up, sweetie! I knitted a toque for the SUN. Now EVERYBODY is dressed properly.')
room(a, 'rush', before=4, after=10)
a.stairs(); a.run(12, foes=2, hidden=True)
x = lake(a, 9); jul(a, 'duck', x + 3, 12); a.cand([[x + 3, 8], [x + 4, 8], [x + 5, 8]])
a.run(10, foes=1); x = a.c; a.run(12, foes=0, cand=False); shapes.level(a, x, x + 11); jul(a, 'ball', x + 2, 12); a.sol(x + 5, 8, x + 9, 11); jul(a, 'cooler', x + 5, 12, x + 9, 4); a.cand([[x + 2, 8], [x + 3, 6], [x + 5, 5], [x + 6, 7], [x + 8, 7]])
a.run(14, foes=2, fly=True)

a = L.act('TURN IT BACK')
a.say(3, 'SHAD', "Found it, bud! The year clock. Grab the gold part, and PUSH the hand back. It's a BIG one.", fx='now')
a.run(14, foes=0); cast(a, 9, 'shad', bark='PUSH, BUD!'); a.cps.append([12, GROUND])
turn(a, 'may'); a.say(a.c, 'KINAN', "It works! Flowers! Spring! ...We're going BACKWARDS!")
a.run(16, foes=0); a.foe(a.c - 8, 'bee'); a.stairs(); a.run(8, foes=0)
turn(a, 'apr'); a.say(a.c, 'DAD', 'What goes up when the rain comes down, bud? An UMBRELLA. Which I left at HOME.')
a.run(14, foes=0); cast(a, a.c - 9, 'dad', bark='I AM SOAKED.'); a.foe(a.c - 3, 'puddlefrog'); lake(a, 6); a.cand([[a.c - 4, 9], [a.c - 3, 9]]); a.run(10, foes=0)
turn(a, 'feb'); a.say(a.c, 'CHENOA', '(on the phone) FEBRUARY?! No! Too cold! Who orders ICE CREAM in February?! ...Everybody. Hmm.')
x = a.c; a.run(18, foes=0); shapes.level(a, x, x + 17); a.extra.setdefault('ice', []).append([x + 2, x + 15]); a.foe(x + 10, 'snowball'); a.run(8, foes=0)
a.say(a.c - 1, 'KINAN', 'Just a little bit more. Easy... easy...')
turn(a, 'oct'); a.say(a.c, 'GRANDPA', "(on the phone) October? That's scarecrow season. Still outstanding in his field! Tell your dad that one's mine.")
a.run(16, foes=0); a.foe(a.c - 6, 'crow'); a.run(10, foes=0)
a.say(a.c - 8, 'ANNIE', '(on the phone) That last hand is on a SPRING, detective! Bump it three times. NOT four!', fx='now')
x = a.c; a.run(16, foes=0, cand=False); shapes.level(a, x, x + 15); jul(a, 'tap', x + 8, 12)
x = a.c; a.run(58, foes=0, cand=False); shapes.level(a, x, x + 57); cast(a, x + 5, 'snowman', bark='I MISS MY STRAW.'); cast(a, x + 12, 'dad', bark='NOBODY SAW THAT.'); cast(a, x + 17, 'mom', bark='COCOA TIME!'); cast(a, x + 21, 'homey'); cast(a, x + 27, 'grandma', bark='HELLO, SWEETHEART!', gift='heart'); cast(a, x + 30, 'chenoa', bark='THE KITCHEN IS CLOSED!'); cast(a, x + 33, 'dog1', bark='WOOF!'); cast(a, x + 36, 'annie', bark='EXACTLY THREE!'); cast(a, x + 40, 'shad', bark='MY PLANK!')
a.say(x + 6, 'KINAN', "Snow! Dark! Minus thirty! I've never been so happy to be this COLD!")
a.say(x + 7, 'DAD', 'Happy New Year, bud! AGAIN! That was the longest second of my life.')
a.say(x + 34, 'SHAD', 'Wait. That sign on the little clock... THAT is my missing PLANK!')
a.say(x + 43, 'KINAN', "Um. Guys? It's still summer in there. And something just flew past the SUN.", hold=True)
jul(a, 'end', x + 46, 12); a.goal = {'col': x + 54, 'row': GROUND - 1}
L.write(OUT + 'l29.js', HD)
print('xmas written')
if os.environ.get('KV_SHAPES'):
    for k, u in shapes.USED.items(): print(k, ' '.join(u))
