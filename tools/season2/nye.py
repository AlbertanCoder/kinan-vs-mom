"""PAST MOM'S BEDTIME, the New Year's Eve levels (levels/nye/, 2026-12). python3 tools/season2/nye.py [n ...] rewrites them.
Six levels, a bonus climb (7) and a secret one (8), on a map of their own (map/worlds/nye.js, index.html PAST MOM'S BEDTIME).
The pieces, the lay of the land and the helpers are the Christmas levels' own: everything in xmas.py above its first level is used
here as it stands, so a Christmas level is never written by this file. One new toy a level (toys_nye.py), three uses.
After a change: node tools/levels-manifest.mjs"""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
_src = open(os.path.join(HERE, 'xmas.py'), encoding='utf-8').read(); __file__ = os.path.join(HERE, 'xmas.py')
exec(compile(_src[:_src.index('\nL = lv(SNOW, 1,')], 'xmas.py (helpers)', 'exec'))
import toys_nye as N
OUT = os.path.join(HERE, '..', '..', 'levels', 'nye') + '/'; os.makedirs(OUT, exist_ok=True)
HD = "PAST MOM'S BEDTIME, the New Year's Eve levels: made by tools/season2/nye.py. Candles are sparklers."
ONLY = [int(q) for q in sys.argv[1:] if q.isdigit()]
def nworld(walk, fly): return {'n': 31, 'treat': 'sparkler', 'walk': walk, 'fly': fly}
# n: (theme, song, how hard (the ramp: gaps and monsters), hazard, land, the kit's look)
PLAN = {1: (440, 'nysydney', .18, 'tide', (3, 'steps', .7), 'city'), 2: (441, 'nytaipei', .34, 'tide', (3, 'mix', .8), 'city'), 3: (442, 'nyrio', .46, 'tide', (3, 'hills', .8), 'fest'),
        4: (443, 'nyyork', .58, 'tide', (4, 'steps', .8), 'city'), 5: (444, 'nystory', .60, 'tide', (4, 'mix', .8), 'candy'), 6: (445, 'nyspark', .72, 'glitch', (4, 'steps', .8), 'shop'),
        7: (446, 'nyedin', .62, 'tide', (4, 'steps', .8), 'city'), 8: (447, 'nylaggy', .70, 'glitch', (3, 'steps', .7), 'shop')}
def nl(W, n, name):
    theme, song, tier, hazard, land, fam = PLAN[n]
    L = Level(dict(W, n=31), 'ny-%d' % n, n, name, theme, hazard=hazard, flags={'crawl': True, 'song': song})
    L.tier = L.busy = tier; L.xn = 100 + n; L.gn = n; L.land = land; L.quiet = []; L.talk_run, L.talk_max = 4.2, 14; L.rope_rd_max = 0.0; shapes.FAM[L.xn] = fam; _pw[0] = 1; return L
def highblock_ny(self, gift=None, v=None):   # a cookie for Tiny Mom (THE LOOK), then snowballs, the lasso
    g = gift or ['cake', 'popper', 'lasso'][_pw[0] % 3 - 1]; _pw[0] += 1; _hb(self, gift=g, **({} if v is None else {'v': v}))
Act.highblock = highblock_ny
def floor(a, n, **k): x = a.c; a.run(n, foes=0, cand=False, **k); return x
def pit(a, w): x = a.c; a.hazards.append([x, 13, x + w - 1, 14]); a.arc(x, w, 8); a.c += w
def trail(a, c0, n, r=11): a.cand([[c0 + k, r] for k in range(n)])
def cookie(a, k=5): x = floor(a, 11); a.tile('gift', x + k, 8, 'cake'); return x
def doing(n): return not ONLY or n in ONLY

# ---- 1 SYDNEY: supper. The toy: the airplane spoon ----
if doing(1):
    L = nl(nworld(['ibis', 'bincan', 'ibis'], ['ibisfly']), 1, 'OPEN WIDE!')
    a = L.act('THE HARBOUR')
    a.say(2, 'TINY MOM', "Is this Sydney? Where is the KANGAROO?")
    a.say(3, 'KINAN', "No kangaroos. We're only here to feed Chenoa. ...Okay. ONE kangaroo.")
    x = floor(a, 16); trail(a, 8, 4); a.foe(x + 13, 'ibis'); a.gap(); a.run(14, foes=1); cookie(a)
    a.say(a.c - 8, 'TINY MOM', 'COOKIE! Now watch. This is my mad face.')
    a.run(12, foes=2); a.shelves(); a.gap()
    a.say(a.c + 1, 'LAGGY', "That spoon flies. Stand at the back to go up. At the front to go down. I tested it. I was late.")
    N.spoon1(a); a.run(12, foes=1)
    a = L.act('BIN CHICKEN ALLEY')
    a.say(3, 'KINAN', "What ARE those birds?")
    a.say(4, 'TINY MOM', "Bin chickens. They eat GARBAGE. I like them.")
    a.run(16, foes=2, hidden=True); a.gap(); a.run(10, foes=1); a.tower('ladder', visible='candle'); a.run(8)
    a.say(a.c, 'KINAN', 'This spoon has peas on it. And here come the birds. Up, or down!')
    N.spoon2(a); a.run(14, foes=2); a.gap(); a.run(8, foes=1); a.spring(); a.run(12, foes=2)
    a = L.act('THE LONG WAY OVER')
    a.say(3, 'TINY MOM', 'Again! Again! AGAIN!')
    a.run(14, foes=2); a.gap(); a.run(10, foes=1); a.stairs(); a.run(8, foes=1)
    a.say(a.c, 'KINAN', "Over the tower, under the cloud. I can hear somebody yelling NO.")
    N.spoon3(a); a.run(14, foes=1); boss_room(a, 'ny-chenoa', cols=24)
    x = floor(a, 30)
    a.say(x + 6, 'LAGGY', 'Good luck in Sydney!'); a.say(x + 7, 'KINAN', "We're DONE in Sydney, Laggy."); cast(a, x + 12, 'laggy')
    L.write(OUT + 'l01.js', HD)
