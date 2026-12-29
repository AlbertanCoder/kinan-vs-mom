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
    L.tier = L.busy = tier; L.xn = 100 + n; L.gn = n; L.land = land; L.quiet = []; L.talk_run, L.talk_max = 4.2, 14; L.rope_rd_max = 0.0; L.pin_now = True; L.spawn_col = 9;   # (he starts clear of a phone's buttons)
    shapes.FAM[L.xn] = fam; _pw[0] = 1; return L
def highblock_ny(self, gift=None, v=None):   # a cookie for Tiny Mom (THE LOOK), then snowballs, the lasso
    g = gift or ['cake', 'popper', 'lasso'][_pw[0] % 3 - 1]; _pw[0] += 1; _hb(self, gift=g, **({} if v is None else {'v': v}))
Act.highblock = highblock_ny
_act = Level.act
def act_ny(self, name):
    a = _act(self, name)
    if len(self.acts) == 1 and getattr(self, 'spawn_col', 0): a.cps[0][0] = self.spawn_col - 2; a.flat0 = [[0, 14]]   # (level ground under his first steps: he starts on it, not in it)
    return a
Level.act = act_ny
def floor(a, n, **k): x = a.c; a.run(n, foes=0, cand=False, **k); return x
def pit(a, w): x = a.c; a.hazards.append([x, 13, x + w - 1, 14]); a.arc(x, w, 8); a.c += w
def pit_back(a, d):   # the gap just made lies d columns nearer than the land was made for: a phone's KICK does not lie on it at the start (2026-12-27, the Inspector). Everything else of the level stays where it was
    z = a.hazards[-1]; x, w = z[0], z[2] - z[0] + 1; pack = a.pack
    def packed(H, sol, *k):
        assert all(H[c] == H[x + w] for c in range(x - d, x)) and all(H[c] is None for c in range(x, x + w)), 'level ground on both sides'
        H = list(H); g = H[x + w]
        for c in range(x, x + w): H[c] = g
        for c in range(x, x + w): H[c - d] = None
        for r in a.route:   # (only now: the land reads it)
            if r[0] == 'gap' and r[1] == x: r[1] -= d; r[-1] -= d
        return pack(H, [[x - d, 14, x + w - 1 - d, 14] if s == [x, 14, x + w - 1, 14] else s for s in sol], *k)
    a.pack = packed; z[0] -= d; z[2] -= d
    for q in a.candles:
        if x <= q[0] < x + w: q[0] -= d
def trail(a, c0, n, r=11): a.cand([[c0 + k, r] for k in range(n)])
def cookie(a, k=5): x = floor(a, 11); a.tile('gift', x + k, 8, 'cake'); return x
def doing(n): return not ONLY or n in ONLY

# ---- 1 SYDNEY: supper. The toy: the airplane spoon ----
if doing(1):
    L = nl(nworld(['ibis', 'bincan', 'ibis'], ['ibisfly']), 1, 'OPEN WIDE!')
    a = L.act('THE HARBOUR')
    a.say(2, 'TINY MOM', "Where is the KANGAROO?")
    a.say(3, 'KINAN', "No kangaroos. ...Okay. ONE kangaroo.")
    floor(a, 22); trail(a, 11, 4); a.gap(); pit_back(a, 7); a.run(14, foes=1); cookie(a)
    a.say(a.c - 8, 'TINY MOM', 'COOKIE! Now watch. This is my mad face.', fx='now')
    a.run(12, foes=2); N.city(a, 'ferry')
    a.say(a.c - 2, 'LAGGY', "That spoon flies! Stand at the back to go up. At the front to go down.", fx='now')
    N.spoon1(a); a.run(12, foes=1)
    a = L.act('BIN CHICKEN ALLEY')
    a.say(3, 'KINAN', "What ARE those birds?")
    a.say(4, 'TINY MOM', "Bin chickens. They eat GARBAGE. I like them.")
    a.run(16, foes=2, hidden=True); a.gap(); a.run(10, foes=1); a.shelves(visible='candle'); a.run(8)
    a.say(a.c - 2, 'KINAN', 'This spoon has peas on it. And here come the birds. Up, or down!', fx='now')
    N.spoon2(a); a.run(14, foes=2); a.gap(); a.run(8, foes=1); a.spring(); a.run(12, foes=2)
    a = L.act('THE LONG WAY OVER')
    a.say(3, 'TINY MOM', 'Again! Again! AGAIN!')
    a.run(14, foes=2); N.city(a, 'ferry', 1); a.run(8, foes=1)
    a.say(a.c - 2, 'KINAN', "Over the tower, under the cloud. I can hear somebody yelling NO.", fx='now')
    N.spoon3(a); a.run(14, foes=1); boss_room(a, 'ny-chenoa', cols=24)
    x = floor(a, 30)
    a.say(x + 6, 'LAGGY', 'Good luck in Sydney!'); a.say(x + 7, 'KINAN', "We're DONE in Sydney, Laggy."); cast(a, x + 12, 'laggy')
    L.write(OUT + 'l01.js', HD)

# ---- 2 TAIPEI: teeth. The toy: toothpaste ----
if doing(2):
    L = nl(nworld(['sugarbug', 'boba', 'sugarbug'], ['floss']), 2, 'MINTY FRESH')
    a = L.act('THE NIGHT MARKET')
    a.say(2, 'TINY MOM', "I smell dumplings. Can we have dumplings?")
    a.say(3, 'KINAN', "After teeth. ...No, BEFORE teeth.")
    floor(a, 14); N.city(a, 'awning'); a.run(14, foes=2, hidden=True); a.gap(); a.run(8, foes=1)
    a.say(a.c - 2, 'LAGGY', "Jump on the tube. It goes squirt. Then run, because it melts. Everything melts if I wait.", fx='now')
    N.tube1(a); a.run(14, foes=2); a.shelves(); a.run(8, foes=1)
    a = L.act('SUGAR BUG ALLEY')
    a.say(3, 'TINY MOM', "Those bugs live on TEETH?")
    a.say(4, 'KINAN', "Only on teeth that somebody didn't brush, young lady. ...Who SAID that?")
    a.run(12, foes=2); cookie(a)
    N.tube2(a); a.run(12, foes=2, hidden=True)
    a.say(a.c - 2, 'KINAN', "This one melts FAST. No running in the... never mind. RUN!", fx='now')
    N.tuberun(a); a.run(8, foes=1)
    a = L.act('UNDER THE TOWER')
    a.say(3, 'TINY MOM', 'What is that big robot up there?'); a.say(4, 'KINAN', "I have a feeling that it's Annie.")
    a.run(14, foes=2); N.city(a, 'awning', 1); a.run(8, foes=2)
    a.say(a.c - 2, 'KINAN', "Two ends. The back end points it UP. The front end keeps it flat.", fx='now')
    N.tube3(a); a.run(14, foes=2); boss_room(a, 'ny-annie', cols=24)
    x = floor(a, 30); a.say(x + 6, 'LAGGY', "I brushed my teeth! In 1998!"); cast(a, x + 12, 'laggy')
    L.write(OUT + 'l02.js', HD)

# ---- 3 RIO: bath. The toy: the seventh wave ----
if doing(3):
    L = nl(nworld(['sandcrab', 'coco', 'sandcrab'], ['toucan']), 3, 'THE SEVENTH WAVE')
    a = L.act('THE BEACH')
    a.say(2, 'TINY MOM', "Everybody is wearing WHITE.")
    a.say(3, 'KINAN', "Seven waves at midnight, and you get a wish.")
    floor(a, 16)
    a.say(a.c - 2, 'KINAN', "Six little ones. And then a BIG one. Stand on the sand, and count!", fx='now')
    N.wave1(a); a.run(14, foes=2, hidden=True); N.city(a, 'gondola'); a.run(14, foes=2)
    a = L.act('ACROSS THE BAY')
    a.say(3, 'TINY MOM', "Is that a DUCK?"); a.say(4, 'LAGGY', "It was a boat. I was late, so they gave me the duck.")
    a.run(8, foes=1)
    a.say(a.c - 2, 'KINAN', "Hop over six. Hold on for seven!", fx='now')
    N.wave2(a); a.run(6)
    a.say(a.c - 2, 'TINY MOM', "ANOTHER duck! A FASTER duck!", fx='now')
    N.duck2(a); a.run(8, foes=1, hidden=True); cookie(a)
    a = L.act('THE ROOF POOL')
    a.say(3, 'TINY MOM', "I hear a truck."); a.say(4, 'KINAN', "On a beach? Oh no. DAD.")
    a.run(14, foes=3); N.city(a, 'gondola', 1); a.run(8, foes=2)
    a.say(a.c - 2, 'KINAN', "Ride up. Then HOP over the little ones, and count AGAIN!", fx='now')
    N.wave3(a); a.run(14, foes=2); boss_room(a, 'ny-dad', cols=26)
    x = floor(a, 30); a.say(x + 6, 'LAGGY', "Is it bath time? I can come back later. I always do."); cast(a, x + 12, 'laggy')
    L.write(OUT + 'l03.js', HD)

# ---- 4 NEW YORK: pyjamas. The toy: giant zippers ----
if doing(4):
    L = nl(nworld(['nypigeon', 'hotdog', 'nypigeon'], ['nyplane']), 4, 'THE TALLEST BLANKET FORT IN THE WORLD'); L.up = 30
    a = L.act('TIMES SQUARE')
    a.say(2, 'TINY MOM', "It's so BRIGHT. Nobody can sleep here!")
    a.say(3, 'KINAN', "That's the whole problem. Nobody here EVER sleeps.")
    floor(a, 14); N.city(a, 'taxi'); a.run(14, foes=3); cookie(a); a.gap(); a.run(8, foes=1)
    a.say(a.c - 2, 'LAGGY', "Hold forward: the zipper closes the floor. Hold back: it opens. Mine's still stuck.", fx='now')
    N.zip1(a); a.run(14, foes=3); a.gap(); a.run(10, foes=2)
    a = L.act('PIGEONS IN PYJAMAS')
    a.say(3, 'TINY MOM', "The PIGEONS have pyjamas!"); a.say(4, 'KINAN', "See? Even the pigeons. What does that tell you, Mom?")
    a.run(14, foes=3, hidden=True)
    a.say(a.c - 2, 'KINAN', "This one opens the floor in FRONT of me. Sorry, pigeons!", fx='now')
    N.zip2(a); a.run(10, foes=2)
    a.say(a.c - 2, 'KINAN', "The second zipper has no floor under it. Unless I make one...", fx='now')
    N.zip3(a); a.run(8, foes=1)
    a = L.act('UP THE FORT')
    a.say(3, 'TINY MOM', "Who made a fort THAT big?"); a.say(4, 'KINAN', "Somebody with a hard hat and no bedtime.")
    a.run(12, foes=2); a.say(a.c - 2, 'KINAN', "It goes UP. It goes all the way up.", fx='now'); u = a.c
    a.say(u + 68, 'TINY MOM', "I can see our HOUSE!", fx='now'); a.say(u + 71, 'KINAN', "That's a pigeon, Mom. ...Hold on tight. We're going DOWN.")
    N.fort(a); a.run(10, foes=1); boss_room(a, 'ny-shad', cols=26)
    x = floor(a, 30); a.say(x + 6, 'LAGGY', "Happy new year! ...No? Not yet? I'm EARLY? I'm never early!"); cast(a, x + 12, 'laggy')
    L.write(OUT + 'l04.js', HD)

# ---- 5 EDMONTON: a story and bed. The toy: the pop-up book ----
if doing(5):
    L = nl(nworld(['papsheep', 'papdrag', 'papsheep'], ['papplane']), 5, 'ONE MORE STORY')
    a = L.act('ONCE UPON A TIME')
    a.say(2, 'KINAN', "Once there was a boy who did NOT want to go to bed.")
    a.say(3, 'TINY MOM', "I like him.")
    floor(a, 14); N.city(a, 'cloud'); a.run(14, foes=3); a.gap(); a.run(8, foes=1)
    a.say(a.c - 2, 'KINAN', "Then he came to a big hole. You tell this part. Jump on the corner!", fx='now')
    N.book1(a); a.run(14, foes=3); a.gap(); a.run(10, foes=2)
    a = L.act('AND THERE WAS A DRAGON')
    a.say(3, 'TINY MOM', "And there was a DRAGON."); a.say(4, 'KINAN', "Mom, there's no dragon in this... oh.")
    a.run(16, foes=3, hidden=True); a.gap(); a.run(10, foes=2); a.tower('ladder', visible='candle'); a.gap(); a.run(10, foes=3)
    a.say(a.c - 2, 'TINY MOM', "And the floor was lava.", fx='now'); a.say(a.c + 2, 'KINAN', "Mom, the floor wasn't... ON THE BOOKS! GET ON THE BOOKS!")
    N.book2(a); a.run(14, foes=3); a.gap(); a.spring(); a.run(12, foes=3)
    a = L.act('ALL THE WAY HOME')
    a.say(3, 'TINY MOM', "Did he run far?"); a.say(4, 'KINAN', "Really far. Castles, pyramids, a haunted hotel. And his mom was right behind him.")
    a.run(14, foes=3); cookie(a); N.city(a, 'cloud', 1); a.run(8, foes=2)
    a.say(a.c - 2, 'KINAN', "A balloon needs hot air. So what's hot? ...Mom. Say the thing about the floor.", fx='now')
    N.book3(a); a.run(14, foes=3); boss_room(a, 'ny-mom', cols=26)
    x = floor(a, 30); a.say(x + 4, 'KINAN', "Shhh. Everybody shhh. Even the birds."); cast(a, x + 12, 'laggy')
    L.write(OUT + 'l05.js', HD)

# ---- 6 ABOVE EDMONTON: somebody else's mom. The toy: riding the spark. Then she, and then the sky ----
if doing(6):
    L = nl(nworld(['bytebug', 'capspring', 'bytebug'], ['popupad']), 6, "SOMEBODY ELSE'S MOM")
    a = L.act('ONE MOM STILL AWAKE')
    a.say(2, 'KINAN', "She still won't let go of my shirt.")
    a.say(3, 'LAGGY', "My mom's up here. She's been looking for us. Since last year.")
    floor(a, 14); N.city(a, 'window'); a.run(14, foes=3, hidden=True); a.gap(); a.run(8, foes=1)
    a.say(a.c - 2, 'GLITCHY', "Touch the socket! You'll be a SPARK! It only tickles!", fx='now')
    N.spark1(a); a.run(14, foes=3); a.gap(); a.run(10, foes=3)
    a = L.act('MIND THE CUT WIRES')
    a.say(3, 'LAGGY', "Hold JUMP at a corner for the high wire. Let go for the low one."); a.say(4, 'KINAN', "And the red ones?"); a.say(5, 'LAGGY', "Those are the ones I fixed.")
    a.run(14, foes=2)
    N.sparklong(a); a.run(12, foes=2)
    a = L.act('THE LAST MOM')
    a.say(3, 'KINAN', "How big IS your mom?"); a.say(4, 'GLITCHY', "You know the sky?")
    a.run(14, foes=3); N.city(a, 'window', 1); a.run(8, foes=3)
    a.say(a.c - 2, 'KINAN', "The door's shut! Go round, hit the switch, and THEN go up.", fx='now')
    N.spark3(a); a.run(14, foes=3); boss_room(a, 'ny-motherboard', cols=26)
    floor(a, 8); N.show(a); floor(a, 18)
    L.write(OUT + 'l06.js', HD)

# ---- 7 EDINBURGH: the bonus. The toy: a glass of water ----
if doing(7):
    L = nl(nworld(['haggis', 'thistle', 'haggis'], ['gullthief']), 7, 'A GLASS OF WATER')
    a = L.act('THE ROYAL MILE')
    a.say(2, 'TINY GRANDMA', "(far away) I'm THIRSTY!")
    a.say(3, 'KINAN', "That's Grandma. That's Grandma, on the ROOF OF A CASTLE.")
    floor(a, 14); a.shelves(); a.run(14, foes=2); cookie(a); a.run(12, foes=2); a.gap(); a.run(6)
    a.say(a.c - 2, 'LAGGY', "Fill the glass. Step OFF things, don't jump off them. I spilled mine in the year two thousand and nine.", fx='now')
    N.glass1(a); a.run(14, foes=2)
    a = L.act('THE COLD BAGPIPES')
    a.say(3, 'TINY MOM', 'That music is so LOUD!'); a.say(4, 'KINAN', "That's not music. That's a sneeze.")
    a.run(16, foes=2, hidden=True); a.gap(); a.run(10, foes=2); a.tower('ladder', visible='candle'); a.run(10, foes=1)
    N.glass2(a); a.run(14, foes=2); a.gap(); a.spring(); a.run(12, foes=2)
    a = L.act('THE VERY TOP')
    a.say(3, 'TINY GRANDMA', "I'm still THIRSTY!"); a.say(4, 'KINAN', 'I KNOW, Grandma!')
    a.run(14, foes=2); a.gap(); a.stairs(); a.run(10, foes=2); a.gap(); a.run(8, foes=1)
    a.say(a.c - 2, 'KINAN', "This one wants the WHOLE glass. Nobody bump me.", fx='now')
    N.glass3(a); a.run(10, foes=1); floor(a, 6); N.granny(a); N.party(a, 24)
    L.write(OUT + 'l07.js', HD)

# ---- 8 LAGGY'S ROOM: the secret. The toy: the Kinan of a moment ago ----
if doing(8):
    L = nl(nworld(['latebell', 'oddsock', 'latebell'], ['calpage']), 8, 'TEN SECONDS AGO')
    a = L.act('WHO IS THAT?')
    a.say(2, 'LAGGY', "Welcome to my room! I lost my watch. It's been ten seconds. Or ten years.")
    a.say(3, 'KINAN', "Your room is a MESS.")
    floor(a, 14); a.spring(); a.run(12, foes=3); cookie(a); a.run(12, foes=3); a.shelves(); a.gap()
    a.say(a.c - 2, 'LAGGY', "In here, everything you did ten seconds ago happens again. My seconds are a bit quick.", fx='now')
    a.say(a.c + 2, 'KINAN', "So if I stand on the button NOW... then LATER I'm still standing on it?")
    N.echo1(a); a.run(14, foes=3)
    a = L.act('TWO OF ME')
    a.say(3, 'KINAN', "Hi, me!"); a.say(4, 'KINAN', "(a moment ago) Hi, me!")
    a.run(16, foes=3, hidden=True); a.gap(); a.run(10, foes=3); a.tower('ladder', visible='candle'); a.run(10, foes=2)
    a.say(a.c - 2, 'KINAN', "Two buttons. One me. No. TWO me.", fx='now')
    N.echo2(a); a.run(14, foes=3); a.gap(); a.spring(); a.run(12, foes=3)
    a = L.act('THREE OF ME')
    a.say(3, 'GLITCHY', "Did you look under the bed?"); a.say(4, 'LAGGY', "I'm going to look under the bed. In a minute.")
    a.run(14, foes=3); a.gap(); a.stairs(); a.run(10, foes=3); a.gap(); a.run(8, foes=2)
    a.say(a.c - 2, 'KINAN', "One, then two, then three. And stay a while on each. I'm counting on me.", fx='now')
    N.echo3(a); a.run(14, foes=3); x = N.party(a, 34, kids=1)
    a.say(x + 5, 'KINAN', "Laggy. What's that on your arm?"); a.say(x + 7, 'LAGGY', "My arm? That's my... OH."); a.say(x + 9, 'LAGGY', "It was on my ARM! Happy New Year! ...Again!"); cast(a, x + 14, 'laggy')
    L.write(OUT + 'l08.js', HD)
