"""THE CHRISTMAS LEVELS (levels/xmas/, 2026-12): a gift for Kinan's Christmas visit. python3 tools/season2/xmas.py rewrites them.
Off the world map, on their own screen (index.html "THE CHRISTMAS LEVELS"). Each one can be a player's first level with
Season 2's moves, so only the crawl and climbing are used, and Shad says how. After a change: node tools/levels-manifest.mjs"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lvgen import *
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'levels', 'xmas') + '/'
HD = 'THE CHRISTMAS LEVELS: made by tools/season2/xmas.py. Candles are candy canes.'
SNOW = {'n': 25, 'treat': 'candycane', 'walk': ['gingerbread', 'snowball', 'penguin'], 'fly': ['bauble']}
SHOP = {'n': 25, 'treat': 'candycane', 'walk': ['toysoldier', 'gingerbread', 'jumpgift'], 'fly': ['bauble']}

def lv(W, n, name, theme, song, tier, hazard):
    L = Level(W, 'xmas-%d' % n, n, name, theme, hazard=hazard, flags={'crawl': True, 'song': song})
    L.tier = tier   # how wide the gaps are and how busy the runs (lvgen.py)
    return L

# ---- 1 SNOW DAY IN SASKATOON ----
L = lv(SNOW, 1, 'SNOW DAY IN SASKATOON', 400, 'jingle', 0.1, 'snow')
a = L.act('THE SNOWY STREET')
a.say(2, 'SHAD', 'Merry Christmas, bud! I built you some brand-new levels. Grab every candy cane!')
a.say(12, 'MOM', 'Kinan! Where is your toque?! It is minus thirty out there!')
a.run(14); a.gap(3); a.run(12, hidden=True); a.stairs()
a.say(a.c, 'DAD', 'What do snowmen eat for breakfast? FROSTED flakes!')
a.run(10); a.gap(3); a.run(10)
a.say(a.c - 3, 'SHAD', 'A snow tunnel, bud! Just keep going: you crawl right through.', hold=True)
a.tunnel(7); a.run(12)
a = L.act('THE SNOW FORTS')
a.say(3, 'CHENOA', 'Little bro, somebody built the biggest snow forts EVER. Climb them!')
a.run(12, fly=True); a.highblock(); a.gap(3); a.run(10); a.shelves(visible='heart'); a.gap(3); a.run(8); a.tower('ladder'); a.run(12)
a = L.act('THE LONG WAY TO THE TREE')
a.say(3, 'KINAN', 'Wait... are those gingerbread men WALKING?')
a.run(12, foes=2); a.gap(3); a.run(10); a.spring(); a.gap(3); a.run(10, fly=True); a.tunnel(9, golden=True); a.run(10); a.stairs(); a.gap(3)
a.say(a.c + 2, 'SHAD', 'Look, bud: a toy workshop, way up north. The lights are on! Go see!')
a.run(16)
L.write(OUT + 'l01.js', HD)

# ---- 2 THE TOY WORKSHOP ----
L = lv(SHOP, 2, 'THE TOY WORKSHOP', 401, 'deck', 0.3, 'cocoa')
a = L.act('THE WRAPPING ROOM')
a.say(2, 'KINAN', 'WOW. A real toy workshop! And the toys are all awake!')
a.say(10, 'SHAD', 'Those pits are full of hot cocoa, bud. Smells great. Do NOT fall in!')
a.run(14); a.gap(3); a.run(10, fly=True); a.highblock(); a.gap(3); a.run(10); a.tunnel(8); a.run(12, hidden=True)
a = L.act('THE TOY SHELVES')
a.say(3, 'DAD', 'I asked for a boat this year. Your mom says that SHIP has sailed!')
a.run(12, foes=2); a.shelves(visible='cake'); a.gap(3); a.run(10); a.tower('ladder'); a.gap(3); a.run(8); a.boards()
a.say(a.c - 7, 'SHAD', 'Wooden boards! You know what to do, bud. KICK!')
a.run(12); a.spring(); a.run(8)
a = L.act('THE COCOA KITCHEN')
a.say(3, 'MOM', 'Kinan, no cocoa until AFTER supper. ...Okay, one cup.')
a.run(12, fly=True); a.gap(3); a.run(8); a.stairs(); a.gap(3); a.run(10, foes=2); a.tunnel(9, golden=True); a.gap(3); a.run(10); a.tower('ladder', top=6); a.run(8); a.gap(3)
a.say(a.c + 2, 'CHENOA', 'All the presents are gone! There are big snowy tracks going NORTH.')
a.run(16)
L.write(OUT + 'l02.js', HD)

# ---- 3 THE NORTH POLE EXPRESS (the blizzard, then the Grumpy Snowman) ----
L = lv(SNOW, 3, 'THE NORTH POLE EXPRESS', 402, 'jingle', 0.42, 'snow')
a = L.act('THE NORTHERN LIGHTS')
a.say(2, 'ANNIE', 'The northern lights! They are dancing for you, Kinan. Shabash!')
a.say(12, 'KINAN', 'Is that... a SLEIGH up there?!')
a.run(14); a.gap(3); a.run(10, fly=True); a.tower('ladder', visible='heart'); a.gap(3); a.run(10, hidden=True); a.tunnel(8); a.run(10); a.highblock(); a.gap(3); a.run(12)
a = L.act('THE BLIZZARD')
a.say(4, 'DAD', 'Kinan? That big white cloud behind you... I do not think it is a cloud.')
a.run(14); a.gap(3); a.run(10); a.stairs(); a.run(8); a.gap(3); a.run(10); a.highblock(); a.run(8); a.gap(3); a.run(10)
a.tunnel(7, golden=True); a.run(8); a.gap(3); a.run(16)
a.boss = {'kind': 'chase', 'look': 'snow', 'startCol': 8, 'col1': a.c - 12, 'spd': 2.1,
          'say': ['SHAD', 'BLIZZARD! Run, bud, RUN! Do not look back!'], 'done': ['MOM', 'It stopped! Kinan, you were SO fast. Now zip up that coat.']}
a = L.act("THE GRUMPY SNOWMAN")
a.say(2, 'CHENOA', 'The tracks stop here, little bro. And so do all the presents!')
a.run(12, foes=0); arena(a, 'snowman')
a.say(a.c + 2, 'KINAN', 'Come to our house for Christmas, Mr. Snowman! Just... not too close to the fire.')
a.say(a.c + 3, 'SHAD', 'You did it, bud! I made this one just for you. Merry Christmas, Kinan. Love you, little bro.', hold=True)
a.run(30, foes=0)
L.write(OUT + 'l03.js', HD)
print('xmas written')
