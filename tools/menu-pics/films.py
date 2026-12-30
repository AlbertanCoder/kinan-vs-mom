# films.py <folder with the level pictures> <folder with the whole-window pictures> <outdir>
# The tile pictures of the how-to films (looks/films/*.webp). The pictures come from films.cjs: a film runs by itself in a
# 1000 x 640 window and is photographed just before it ends. Here each is cut to what the film is about: middle x, middle y, width.
import sys, os
from PIL import Image
CV = {'first': (440, 330, 640), 'point': (496, 330, 340), 'flag': (440, 330, 420), 'ladder': (445, 290, 420), 'hill': (400, 280, 560), 'mover': (520, 370, 520),
      'pipe': (523, 320, 580), 'door': (540, 320, 580), 'water': (463, 400, 480), 'vine': (445, 290, 420), 'rope': (497, 230, 420), 'bars': (517, 310, 580),
      'ring': (463, 280, 420), 'belt': (449, 350, 520), 'draft': (475, 270, 520), 'skate': (429, 360, 560), 'crate': (440, 390, 420), 'crack': (440, 390, 420),
      'board': (530, 340, 420), 'iceblock': (534, 350, 400), 'ice': (449, 380, 520), 'lava': (449, 420, 420), 'robot': (735, 310, 430), 'foemaker': (528, 350, 330),
      'powmaker': (235, 280, 380), 'paint': (530, 350, 330)}
UI = {'boss': (605, 312, 385), 'place': (266, 281, 430), 'rules': (280, 279, 430), 'goal': (312, 245, 512), 'story': (235, 259, 360), 'track': (355, 390, 640),
      'stage': (355, 390, 520), 'world': (480, 360, 720)}   # ('keep' has its drawn disk: a page of words is no picture)
W, H = 480, 270
cv, ui, out = sys.argv[1:4]; os.makedirs(out, exist_ok=True); size = 0
for src, L in ((cv, CV), (ui, UI)):
    for k, (x, y, w) in L.items():
        im = Image.open(f'{src}/{k}.png').convert('RGB'); z = im.width / 1000; h = w * H / W
        x0 = max(40 if src == cv else 0, min(950 - w if src == cv else 1000 - w, x - w / 2)); y0 = max(88 if src == cv else 0, min(548 - h if src == cv else 640 - h, y - h / 2))
        im.crop([round(v * z) for v in (x0, y0, x0 + w, y0 + h)]).resize((W, H), Image.LANCZOS).save(f'{out}/{k}.webp', quality=80, method=6); size += os.path.getsize(f'{out}/{k}.webp')
print(len(CV) + len(UI), 'pictures', size // 1024, 'KB')
