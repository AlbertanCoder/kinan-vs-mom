"""KV Clear: the few characters of Pixelify Sans that read as something else at small sizes (its 2 looks like an 8, its 5 like
an S, its C like an O: level 1-2 read as "1-8"), redrawn from scratch on the same 5 x 7 grid with the same widths. index.html
lays them over the font with unicode-range (two small data: fonts, 400 and 700).
usage: python clear.py <index.html>   (needs fonttools + brotli)"""
import base64, io, re, sys
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
G = {
 '2': ".###.|#...#|....#|...#.|..#..|.#...|#####", '5': "#####|#....|####.|....#|....#|#...#|.###.", '7': "#####|....#|...#.|...#.|..#..|..#..|..#..",
 'B': "####.|#...#|#...#|####.|#...#|#...#|####.", 'C': ".####|#....|#....|#....|#....|#....|.####", 'E': "#####|#....|#....|####.|#....|#....|#####",
 'F': "#####|#....|#....|####.|#....|#....|#....", 'G': ".####|#....|#....|#..##|#...#|#...#|.####", 'J': "..###|...#.|...#.|...#.|...#.|#..#.|.##..",
 'L': "#....|#....|#....|#....|#....|#....|#####", 'T': "#####|..#..|..#..|..#..|..#..|..#..|..#..", 'S': ".####|#....|#....|.###.|....#|....#|####.", 'Z': "#####|....#|...#.|..#..|.#...|#....|#####",
 'e': ".....|.....|.###.|#...#|#####|#....|.####",
 'a': ".....|.....|.###.|....#|.####|#...#|.####", 'c': ".....|.....|.####|#....|#....|#....|.####",   # (c read as o: "Piok", "looked"; a as an o with a tail)
 '(': "..#|.#.|#..|#..|#..|.#.|..#", ')': "#..|.#.|..#|..#|..#|.#.|#..",   # (the font's own read as { and })
}
def make(w):
    bold = w == 700; x0, x1, y0, y1, adv = (61, 542, -11, 638, 603) if bold else (60, 525, -12, 631, 586)
    gx, gy = (17, 14) if bold else (5, 5); cw, ch = (x1 - x0) / 5, (y1 - y0) / 7
    glyphs, cmap, met = {}, {}, {}
    for nm in ['.notdef'] + list(G):
        pen = TTGlyphPen(None)
        rows = G.get(nm, '').split('|') if nm in G else []
        def rect(a, b, c, d):
            a, b, c, d = max(x0, round(a)), min(x1, round(b)), max(y0, round(c)), min(y1, round(d))
            pen.moveTo((a, c)); pen.lineTo((a, d)); pen.lineTo((b, d)); pen.lineTo((b, c)); pen.closePath()
        for r, row in enumerate(rows):
            for m in re.finditer('#+', row): rect(x0 + m.start() * cw - gx, x0 + m.end() * cw + gx, y1 - (r + 1) * ch - gy, y1 - r * ch + gy)
        n = nm if nm == '.notdef' else 'u%04x' % ord(nm); glyphs[n] = pen.glyph(); met[n] = (374 if nm in '()' else adv, x0)
        if nm != '.notdef': cmap[ord(nm)] = n
    fb = FontBuilder(1000, isTTF=True); fb.setupGlyphOrder(list(glyphs)); fb.setupCharacterMap(cmap); fb.setupGlyf(glyphs); fb.setupHorizontalMetrics(met)
    fb.setupHorizontalHeader(ascent=920, descent=-280); fb.setupNameTable({'familyName': 'KV Clear', 'styleName': 'Bold' if bold else 'Regular'})
    fb.setupOS2(sTypoAscender=920, sTypoDescender=-280, usWinAscent=922, usWinDescent=289, usWeightClass=w); fb.setupPost(keepGlyphNames=False)
    fb.font.flavor = 'woff2'; o = io.BytesIO(); fb.save(o); return base64.b64encode(o.getvalue()).decode()
rng = ','.join('U+%x' % ord(c) for c in sorted(G))
css = ''.join("@font-face{font-family:'Pixelify Sans';font-style:normal;font-weight:%d;font-display:block;unicode-range:%s;src:url(data:font/woff2;base64,%s) format('woff2')}" % (w, rng, make(w)) for w in (400, 700))
p = sys.argv[1]; t = open(p, encoding='utf-8').read()
line = '/* KV Clear (tools/font/clear.py): 2 5 7 B C E F G J L S T Z a c e ( ), easy to tell apart */' + css
if '/* KV Clear' in t: t = re.sub(r'/\* KV Clear.*', lambda m: line, t, count=1)
else:
    m = re.search(r"@font-face\{font-family:'Pixelify Sans'.*\n", t); t = t[:m.end()] + line + '\n' + t[m.end():]
open(p, 'w', encoding='utf-8').write(t); print('added', len(line), 'bytes')
