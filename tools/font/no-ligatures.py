"""Take the joined letters (fi, fl, ff, ffi, ffl) out of fonts/pixelify-sans-latin.woff2 (2026-12-23): in this pixel font the joined
"fi" looks like a capital A, so "find" read "And" and "first" read "Arst", on every screen of the game. Run once more after a new
download of the font. Needs: pip install fonttools brotli.   usage: python tools/font/no-ligatures.py"""
from pathlib import Path
from fontTools.ttLib import TTFont
P = Path(__file__).resolve().parents[2] / 'fonts' / 'pixelify-sans-latin.woff2'
f = TTFont(P)
n = 0
for l in f['GSUB'].table.LookupList.Lookup:
    for st in l.SubTable:
        st = getattr(st, 'ExtSubTable', st)
        if hasattr(st, 'ligatures') and 'f' in st.ligatures: n += len(st.ligatures.pop('f'))
f.save(P)
print('joined letters taken out:', n)
