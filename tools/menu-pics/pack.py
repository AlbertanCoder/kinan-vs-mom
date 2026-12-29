"""Cuts one piece out of every world's map (pictures from shoot.cjs) and puts them in index.html as WORLD_PICS, a 5 x 4 sheet
of 240 x 108 pieces, stored at 2/3 size to keep the offline game small: Worlds 1-15, then Christmas 1-4.   python3 tools/menu-pics/pack.py FOLDER index.html
With a .jpg in place of index.html it is the new look's sheet, in full size: python3 tools/menu-pics/pack.py FOLDER looks/world-pics.jpg
With a folder (looks/worlds/) in its place: one big piece a world."""
import base64, io, re, sys
from PIL import Image
W, H, COLS = 240, 108, 5
MIDDLE = {'w01': (150, 130), 'w02': (440, 372), 'w03': (842, 262), 'w04': (150, 345), 'w05': (620, 215), 'w06': (575, 372), 'w07': (560, 300), 'w08': (610, 432),
          'w09': (935, 205), 'w10': (770, 118), 'w11': (605, 381), 'w12': (625, 118), 'w13': (850, 160), 'w14': (200, 95), 'w15': (860, 240),
          'x1': (300, 128), 'x2': (472, 215), 'x3': (537, 118), 'x4': (330, 352)}
folder, page = sys.argv[1], sys.argv[2]
if page.endswith(('.jpg', '/')): MIDDLE.update(w03=(842, 280), w12=(410, 288), w13=(860, 398), w14=(650, 490), w15=(690, 212))   # the new maps have their best corners elsewhere
if page.endswith('levels/'):   # a sheet a world: what stands round every stop of the map, in the order of its stops, four in a row
    import json, os
    os.makedirs(page, exist_ok=True); total = 0; cw, ch = 160, 100
    for n, at in json.load(open(folder + '/stops.json')).items():
        im = Image.open(f'{folder}/{n}.png').convert('RGB'); out = Image.new('RGB', (cw * 4, ch * -(-len(at) // 4)))
        for i, (cx, cy) in enumerate(at):
            x, y = max(0, min(im.width - cw, int(cx) - cw // 2)), max(0, min(im.height - ch, int(cy) - ch // 2 - 6)); out.paste(im.crop((x, y, x + cw, y + ch)), (i % 4 * cw, i // 4 * ch))
        out.save(page + n + '.webp', 'WEBP', quality=58, method=6); total += os.path.getsize(page + n + '.webp')
    print(total, 'bytes'); sys.exit()
if page.endswith('/'):   # one piece of 640 x 480 a world, in the map's own size: the page of a world's levels shows it large (2026-12-29: the little piece blown up was a blur)
    import os
    os.makedirs(page, exist_ok=True); total = 0
    for n, (cx, cy) in MIDDLE.items():
        im = Image.open(f'{folder}/{n}.png').convert('RGB'); w, h = 640, 480
        x, y = max(0, min(im.width - w, cx - w // 2)), max(0, min(im.height - h, cy - h // 2))
        im.crop((x, y, x + w, y + h)).save(page + n + '.webp', 'WEBP', quality=66, method=6); total += os.path.getsize(page + n + '.webp')
    print(total, 'bytes'); sys.exit()
sheet = Image.new('RGB', (W * COLS, H * 4))
for k, (n, (cx, cy)) in enumerate(MIDDLE.items()):
    im = Image.open(f'{folder}/{n}.png').convert('RGB')
    x, y = max(0, min(im.width - W, cx - W // 2)), max(0, min(im.height - H, cy - H // 2))
    sheet.paste(im.crop((x, y, x + W, y + H)), ((k % COLS) * W, (k // COLS) * H))
sheet.save(folder + '/sheet.png')
out = io.BytesIO(); sheet.resize((160 * COLS, 72 * 4), Image.LANCZOS).save(out, 'WEBP', quality=12, method=6)
if page.endswith('.jpg'):
    out = io.BytesIO(); sheet.save(out, 'JPEG', quality=62, optimize=True, progressive=True); open(page, 'wb').write(out.getvalue())
elif page != '-':
    src = open(page, encoding='utf8').read()
    new, n = re.subn(r"const WORLD_PICS = '[^']*';", "const WORLD_PICS = 'data:image/webp;base64," + base64.b64encode(out.getvalue()).decode() + "';", src)
    assert n == 1, 'WORLD_PICS not found'
    open(page, 'w', encoding='utf8').write(new)
print(len(out.getvalue()), 'bytes')
