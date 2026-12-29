"""The chosen frame of every move from moves.cjs, on one sheet: a row a fighter, ten pictures of 128 x 80 (the ten of MOVE_PICS in index.html).
   python3 movepack.py IN_FOLDER looks/moves.webp"""
import base64, io, json, os, sys
from PIL import Image
NAMES = ['side', 'up', 'down', 'super', 'jab3', 'fsmash', 'utilt', 'dtilt', 'dash', 'fair']
PICK = {'kinan': [1, 0, 4, 0, 1, 1, 1, 1, 3, 1], 'shad': [2, 0, 6, 4, 1, 4, 1, 1, 1, 1], 'chenoa': [1, 1, 1, 3, 1, 3, 2, 1, 1, 2],
        'mom': [1, 0, 4, 0, 1, 5, 1, 2, 1, 1], 'dad': [4, 0, 4, 3, 1, 3, 2, 1, 1, 2]}
W, H = 128, 80
src, out = sys.argv[1:3]
sheet = Image.new('RGB', (W * len(NAMES), H * len(PICK)))
for r, (who, picks) in enumerate(PICK.items()):
    shots = json.load(open(os.path.join(src, who + '.json')))
    for c, (name, n) in enumerate(zip(NAMES, picks)):
        x, y, pic, z = shots[name][n]
        full = Image.open(io.BytesIO(base64.b64decode(pic.split(',')[1]))).convert('RGB')
        left, top = min(max(0, x - 42), full.width - W), min(max(0, y - 26), full.height - H)
        sheet.paste(full.crop((left, top, left + W, top + H)), (c * W, r * H))
sheet.save(out, quality=90, method=6)
print(os.path.getsize(out), 'bytes')
