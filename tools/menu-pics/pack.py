"""Cuts one piece out of every world's map (pictures from shoot.cjs) and puts them in index.html as WORLD_PICS, a 5 x 4 sheet
of 240 x 108 pieces, stored at 2/3 size to keep the offline game small: Worlds 1-15, then Christmas 1-4.   python3 tools/menu-pics/pack.py FOLDER index.html"""
import base64, io, re, sys
from PIL import Image
W, H, COLS = 240, 108, 5
MIDDLE = {'w01': (150, 130), 'w02': (440, 372), 'w03': (842, 262), 'w04': (150, 345), 'w05': (620, 215), 'w06': (575, 372), 'w07': (560, 300), 'w08': (610, 432),
          'w09': (935, 205), 'w10': (770, 118), 'w11': (605, 381), 'w12': (700, 215), 'w13': (850, 160), 'w14': (200, 95), 'w15': (860, 240),
          'x1': (300, 128), 'x2': (472, 215), 'x3': (537, 118), 'x4': (330, 352)}
folder, page = sys.argv[1], sys.argv[2]
sheet = Image.new('RGB', (W * COLS, H * 4))
for k, (n, (cx, cy)) in enumerate(MIDDLE.items()):
    im = Image.open(f'{folder}/{n}.png').convert('RGB')
    x, y = max(0, min(im.width - W, cx - W // 2)), max(0, min(im.height - H, cy - H // 2))
    sheet.paste(im.crop((x, y, x + W, y + H)), ((k % COLS) * W, (k // COLS) * H))
sheet.save(folder + '/sheet.png')
out = io.BytesIO(); sheet.resize((160 * COLS, 72 * 4), Image.LANCZOS).save(out, 'WEBP', quality=18, method=6)
if page != '-':
    src = open(page, encoding='utf8').read()
    new, n = re.subn(r"const WORLD_PICS = '[^']*';", "const WORLD_PICS = 'data:image/webp;base64," + base64.b64encode(out.getvalue()).decode() + "';", src)
    assert n == 1, 'WORLD_PICS not found'
    open(page, 'w', encoding='utf8').write(new)
print(len(out.getvalue()), 'bytes')
