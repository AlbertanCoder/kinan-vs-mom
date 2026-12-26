"""brawl_stages.py raw-folder out.webp : one file of the 15 pictures tools/brawl-stages.cjs took, five in a row, 480 x 262 each."""
import sys
from PIL import Image

raw, out = sys.argv[1], sys.argv[2]
sheet = Image.new('RGB', (5 * 480, 3 * 262))
for i in range(15):
    im = Image.open('%s/%02d.png' % (raw, i)).convert('RGB')
    im = im.crop((0, 0, im.width, round(im.width * 262 / 480))).resize((480, 262), Image.LANCZOS)
    sheet.paste(im, (i % 5 * 480, i // 5 * 262))
sheet.save(out, 'WEBP', quality=74, method=6)
