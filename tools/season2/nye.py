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

# ---- 2 TAIPEI: teeth. The toy: toothpaste ----
if doing(2):
    L = nl(nworld(['sugarbug', 'boba', 'sugarbug'], ['floss']), 2, 'MINTY FRESH')
    a = L.act('THE NIGHT MARKET')
    a.say(2, 'TINY MOM', "I smell dumplings. Can we have dumplings?")
    a.say(3, 'KINAN', "After teeth. No, BEFORE teeth. ...Why is this so hard?")
    x = floor(a, 14); a.foe(x + 11, 'sugarbug'); a.gap(); a.run(14, foes=2); cookie(a); a.run(12, foes=2, hidden=True); a.gap()
    a.say(a.c + 1, 'LAGGY', "Jump on the tube. It goes squirt. Then run, because it melts. Everything melts if I wait.")
    N.tube1(a); a.run(14, foes=2); a.shelves(); a.run(8, foes=1)
    a = L.act('SUGAR BUG ALLEY')
    a.say(3, 'TINY MOM', "Those bugs live on TEETH?")
    a.say(4, 'KINAN', "Only on teeth that somebody didn't brush, young lady. ...Who SAID that?")
    a.run(16, foes=3); a.gap(); a.run(10, foes=1); a.tower('ladder', visible='candle'); a.run(10, foes=1)
    a.say(a.c, 'KINAN', "This one melts FAST. Don't look down. Don't look back.")
    N.tube2(a); a.run(14, foes=2); a.gap(); a.spring(); a.run(12, foes=2)
    a = L.act('UNDER THE TOWER')
    a.say(3, 'TINY MOM', 'What is that big robot up there?'); a.say(4, 'KINAN', "I have a feeling that it's our aunt.")
    a.run(14, foes=2); a.gap(); a.stairs(); a.run(10, foes=2)
    a.say(a.c, 'KINAN', "Two ends. The back end points it UP. The front end keeps it flat.")
    N.tube3(a); a.run(14, foes=2); boss_room(a, 'ny-annie', cols=24)
    x = floor(a, 30); a.say(x + 6, 'LAGGY', "I brushed my teeth! In 1998!"); cast(a, x + 12, 'laggy')
    L.write(OUT + 'l02.js', HD)

# ---- 3 RIO: bath. The toy: the seventh wave ----
if doing(3):
    L = nl(nworld(['sandcrab', 'coco', 'sandcrab'], ['toucan']), 3, 'THE SEVENTH WAVE')
    a = L.act('THE BEACH')
    a.say(2, 'TINY MOM', "Everybody is wearing WHITE.")
    a.say(3, 'KINAN', "They jump over seven waves at midnight, and make a wish. That's nice.")
    x = floor(a, 14); a.foe(x + 11, 'sandcrab'); a.gap(); a.run(14, foes=2); cookie(a); a.run(12, foes=2); a.shelves(); a.gap()
    a.say(a.c + 1, 'KINAN', "Six little ones. And then a BIG one. Stand on the sand, and count!")
    N.wave1(a); a.run(14, foes=2); a.gap(); a.run(10, foes=2)
    a = L.act('ACROSS THE BAY')
    a.say(3, 'TINY MOM', "Is that a DUCK?"); a.say(4, 'LAGGY', "It was a boat. I was late, so they gave me the duck.")
    a.run(16, foes=3, hidden=True); a.gap(); a.run(10, foes=2); a.tower('vine', visible='candle'); a.run(8, foes=1)
    a.say(a.c, 'KINAN', "Hop over six. Hold on for seven!")
    N.wave2(a); a.run(14, foes=2); a.gap(); a.spring(); a.run(12, foes=2)
    a = L.act('THE ROOF POOL')
    a.say(3, 'TINY MOM', "I hear a truck."); a.say(4, 'KINAN', "On a beach? Oh no. DAD.")
    a.run(14, foes=3); a.gap(); a.stairs(); a.run(10, foes=2); a.gap()
    a.say(a.c, 'KINAN', "Two waves, two counts. The little ones up there push!")
    N.wave3(a); a.run(14, foes=2); boss_room(a, 'ny-dad', cols=26)
    x = floor(a, 30); a.say(x + 6, 'LAGGY', "Is it bath time? I can come back later. I always do."); cast(a, x + 12, 'laggy')
    L.write(OUT + 'l03.js', HD)

# ---- 4 NEW YORK: pyjamas. The toy: giant zippers ----
if doing(4):
    L = nl(nworld(['nypigeon', 'hotdog', 'nypigeon'], ['nyplane']), 4, 'THE TALLEST BLANKET FORT IN THE WORLD')
    a = L.act('TIMES SQUARE')
    a.say(2, 'TINY MOM', "It's so BRIGHT. Nobody can sleep here!")
    a.say(3, 'KINAN', "That's the whole problem. Nobody here EVER sleeps.")
    x = floor(a, 13); a.foe(x + 10, 'nypigeon'); a.gap(); a.run(14, foes=3); cookie(a); a.run(12, foes=2); a.shelves(); a.gap()
    a.say(a.c + 1, 'LAGGY', "Hold forward and the zipper closes the floor. Hold back and it opens. My coat has one. It's still stuck.")
    N.zip1(a); a.run(14, foes=3); a.gap(); a.run(10, foes=2)
    a = L.act('PIGEONS IN PYJAMAS')
    a.say(3, 'TINY MOM', "The PIGEONS have pyjamas!"); a.say(4, 'KINAN', "See? Even the pigeons. What does that tell you, Shad?")
    a.run(16, foes=3, hidden=True); a.gap(); a.run(10, foes=2); a.tower('ladder', visible='candle'); a.gap(); a.run(10, foes=2)
    a.say(a.c, 'KINAN', "This one opens the floor in FRONT of me. Sorry, pigeons!")
    N.zip2(a); a.run(14, foes=3); a.gap(); a.spring(); a.run(12, foes=3)
    a = L.act('UP THE FORT')
    a.say(3, 'TINY MOM', "Who made a fort THAT big?"); a.say(4, 'KINAN', "Somebody with a hard hat and no bedtime.")
    a.run(14, foes=3); a.gap(); a.stairs(); a.run(10, foes=3); a.gap(); a.run(8, foes=2)
    a.say(a.c, 'KINAN', "The second zipper has no floor under it. Unless I make one...")
    N.zip3(a); a.run(14, foes=3); boss_room(a, 'ny-shad', cols=26)
    x = floor(a, 30); a.say(x + 6, 'LAGGY', "Happy new year! ...No? Not yet? I'm EARLY? I'm never early!"); cast(a, x + 12, 'laggy')
    L.write(OUT + 'l04.js', HD)

# ---- 5 EDMONTON: a story and bed. The toy: the pop-up book ----
if doing(5):
    L = nl(nworld(['papsheep', 'papdrag', 'papsheep'], ['papplane']), 5, 'ONE MORE STORY')
    a = L.act('ONCE UPON A TIME')
    a.say(2, 'KINAN', "Once there was a boy who did NOT want to go to bed. So he ran.")
    a.say(3, 'TINY MOM', "I like him.")
    x = floor(a, 14); a.foe(x + 11, 'papsheep'); a.gap(); a.run(14, foes=3); cookie(a); a.run(12, foes=2); a.shelves(); a.gap()
    a.say(a.c + 1, 'KINAN', "And then he came to a big, big hole. You tell this part. Jump on the corner!")
    N.book1(a); a.run(14, foes=3); a.gap(); a.run(10, foes=2)
    a = L.act('AND THERE WAS A DRAGON')
    a.say(3, 'TINY MOM', "And there was a DRAGON."); a.say(4, 'KINAN', "Mom, there's no dragon in this... oh.")
    a.run(16, foes=3, hidden=True); a.gap(); a.run(10, foes=2); a.tower('ladder', visible='candle'); a.gap(); a.run(10, foes=3)
    a.say(a.c, 'TINY MOM', "And the floor was lava."); a.say(a.c + 2, 'KINAN', "Mom, the floor wasn't... ON THE BOOKS! GET ON THE BOOKS!")
    N.book2(a); a.run(14, foes=3); a.gap(); a.spring(); a.run(12, foes=3)
    a = L.act('ALL THE WAY HOME')
    a.say(3, 'TINY MOM', "Did he run far?"); a.say(4, 'KINAN', "Really far. Castles, pyramids, a haunted hotel. And his mom was right behind him.")
    a.run(14, foes=3); a.gap(); a.stairs(); a.run(10, foes=3); a.gap(); a.run(8, foes=2)
    a.say(a.c, 'KINAN', "A balloon needs hot air. So what's hot? ...Mom. Say the thing about the floor.")
    N.book3(a); a.run(14, foes=3); boss_room(a, 'ny-mom', cols=26)
    x = floor(a, 30); a.say(x + 4, 'KINAN', "Shhh. Everybody shhh. Even the birds."); cast(a, x + 12, 'laggy')
    L.write(OUT + 'l05.js', HD)

# ---- 6 ABOVE EDMONTON: somebody else's mom. The toy: riding the spark. Then she, and then the sky ----
if doing(6):
    L = nl(nworld(['bytebug', 'capspring', 'bytebug'], ['popupad']), 6, "SOMEBODY ELSE'S MOM")
    a = L.act('ONE MOM STILL AWAKE')
    a.say(2, 'KINAN', "She won't let go of my shirt. So she's coming.")
    a.say(3, 'LAGGY', "My mom's up here. She's been looking for us. Since last year.")
    x = floor(a, 14); a.foe(x + 11, 'bytebug'); a.gap(); a.run(14, foes=3); cookie(a); a.run(12, foes=3); a.shelves(); a.gap()
    a.say(a.c + 1, 'GLITCHY', "Touch the socket! You'll be a SPARK! It only tickles!")
    N.spark1(a); a.run(14, foes=3); a.gap(); a.run(10, foes=3)
    a = L.act('MIND THE CUT WIRES')
    a.say(3, 'LAGGY', "Hold JUMP at a corner for the high wire. Let go for the low one."); a.say(4, 'KINAN', "And the red ones?"); a.say(5, 'LAGGY', "Those are the ones I fixed.")
    a.run(16, foes=3, hidden=True); a.gap(); a.run(10, foes=3); a.tower('ladder', visible='candle'); a.gap(); a.run(10, foes=3)
    N.spark2(a); a.run(14, foes=3); a.gap(); a.spring(); a.run(12, foes=3)
    a = L.act('THE LAST MOM')
    a.say(3, 'KINAN', "How big IS your mom?"); a.say(4, 'GLITCHY', "You know the sky?")
    a.run(14, foes=3); a.gap(); a.stairs(); a.run(10, foes=3); a.gap(); a.run(8, foes=3)
    a.say(a.c, 'KINAN', "The door's shut. The switch is on the way round. So... round, and THEN up.")
    N.spark3(a); a.run(14, foes=3); boss_room(a, 'ny-motherboard', cols=26)
    floor(a, 8); N.show(a); floor(a, 18)
    L.write(OUT + 'l06.js', HD)

# ---- 7 EDINBURGH: the bonus. The toy: a glass of water ----
if doing(7):
    L = nl(nworld(['haggis', 'thistle', 'haggis'], ['gullthief']), 7, 'A GLASS OF WATER')
    a = L.act('THE ROYAL MILE')
    a.say(2, 'TINY GRANDMA', "(far away) I'm THIRSTY!")
    a.say(3, 'KINAN', "That's Grandma. That's Grandma, on the ROOF OF A CASTLE.")
    x = floor(a, 14); a.foe(x + 11, 'haggis'); a.gap(); a.run(14, foes=2); cookie(a); a.run(12, foes=2); a.shelves(); a.gap()
    a.say(a.c + 1, 'LAGGY', "Fill the glass. Step OFF things, don't jump off them. I spilled mine in the year two thousand and nine.")
    N.glass1(a); a.run(14, foes=2)
    a = L.act('THE COLD BAGPIPES')
    a.say(3, 'TINY MOM', 'That music is so LOUD!'); a.say(4, 'KINAN', "That's not music. That's a sneeze.")
    a.run(16, foes=2, hidden=True); a.gap(); a.run(10, foes=2); a.tower('ladder', visible='candle'); a.run(10, foes=1)
    N.glass2(a); a.run(14, foes=2); a.gap(); a.spring(); a.run(12, foes=2)
    a = L.act('THE VERY TOP')
    a.say(3, 'TINY GRANDMA', "I'm still THIRSTY!"); a.say(4, 'KINAN', 'I KNOW, Grandma!')
    a.run(14, foes=2); a.gap(); a.stairs(); a.run(10, foes=2); a.gap(); a.run(8, foes=1)
    a.say(a.c, 'KINAN', "This one wants the WHOLE glass. Nobody bump me.")
    N.glass3(a); a.run(10, foes=1); floor(a, 6); N.granny(a); floor(a, 18)
    L.write(OUT + 'l07.js', HD)

# ---- 8 LAGGY'S ROOM: the secret. The toy: the Kinan of a moment ago ----
if doing(8):
    L = nl(nworld(['latebell', 'oddsock', 'latebell'], ['calpage']), 8, 'TEN SECONDS AGO')
    a = L.act('WHO IS THAT?')
    a.say(2, 'LAGGY', "Welcome to my room! I lost my watch. It's been ten seconds. Or ten years.")
    a.say(3, 'KINAN', "Your room is a MESS.")
    x = floor(a, 14); a.foe(x + 11, 'latebell'); a.gap(); a.run(14, foes=3); cookie(a); a.run(12, foes=3); a.shelves(); a.gap()
    a.say(a.c + 1, 'LAGGY', "In here, everything you did ten seconds ago happens again. My seconds are a bit quick.")
    a.say(a.c + 2, 'KINAN', "So if I stand on the button NOW... then LATER I'm still standing on it?")
    N.echo1(a); a.run(14, foes=3)
    a = L.act('TWO OF ME')
    a.say(3, 'KINAN', "Hi, me!"); a.say(4, 'KINAN', "(a moment ago) Hi, me!")
    a.run(16, foes=3, hidden=True); a.gap(); a.run(10, foes=3); a.tower('ladder', visible='candle'); a.run(10, foes=2)
    a.say(a.c, 'KINAN', "Two buttons. One me. No. TWO me.")
    N.echo2(a); a.run(14, foes=3); a.gap(); a.spring(); a.run(12, foes=3)
    a = L.act('THREE OF ME')
    a.say(3, 'GLITCHY', "Did you look under the bed?"); a.say(4, 'LAGGY', "I'm going to look under the bed. In a minute.")
    a.run(14, foes=3); a.gap(); a.stairs(); a.run(10, foes=3); a.gap(); a.run(8, foes=2)
    a.say(a.c, 'KINAN', "One, then two, then three. And stay a while on each. I'm counting on me.")
    N.echo3(a); a.run(14, foes=3); x = floor(a, 34)
    a.say(x + 5, 'KINAN', "Laggy. What's that on your arm?"); a.say(x + 7, 'LAGGY', "My arm? That's my... OH."); a.say(x + 9, 'LAGGY', "It was on my ARM! Happy New Year! ...Again!"); cast(a, x + 14, 'laggy')
    L.write(OUT + 'l08.js', HD)
