"""TOYS OF CHRISTMAS WORLD 2 (2026-12-23): one toy to a level, used three times (index.html TOYS OF CHRISTMAS WORLD 2).
Rows are as on the flat floor (12); the toy stretches stay level (shapes.level), some at height 0 (flat0: a valley you can climb out of)."""
import shapes
def toy(act, kind, col, /, **q):
    """a.extra['toys2']: [kind, the column whose height it goes up with, 0, {what the toy needs}]"""
    act.extra.setdefault('toys2', []).append([kind, col, 0, q]); lr = act.__dict__.setdefault('level_rows', [])
    if not any(r[0] == 'toys2' for r in lr): lr.append(('toys2', 1, [2]))
def flat(a, x0, x1): a.__dict__.setdefault('flat0', []).append([x0, x1])
def pit(a, x0, x1, soft=False): a.hazards.append([x0, 13, x1, 14] + (['soft'] if soft else []))
def seen(a, c, r, prize): a.tile('gift', c, r, prize); a.secrets.append({'kind': 'visible', 'col': c, 'row': r, 'prize': prize})
def gold(a, c, r): a.golden = {'col': c, 'row': r}; a.secrets.append({'kind': 'hidden', 'col': c, 'row': r, 'prize': 'GOLDEN CANDLE'})

def stop(a, c): a.sol(c, 11, c, 11)   # a low step: no monster walks in among a toy's jumps

# ---- 11: a cloud he kicks through the sky
def cloud_wall(a):      # 1: a valley (nothing in it hurts) and a cliff too high to jump: push the cloud over to it, and up
    x = a.c; a.g(x, x + 6); a.g(x + 18, x + 30); a.sol(x + 18, 7, x + 23, 11); a.sol(x + 24, 9, x + 26, 11)
    toy(a, 'cloud', x, c=x + 8, r=10, w=3, a=x + 7, b=x + 17, end=x + 19)
    a.cand([[x + 9, 8], [x + 12, 8], [x + 15, 8], [x + 19, 6], [x + 21, 6], [x + 25, 8], [x + 10, 13], [x + 13, 13]]); a.foe(x + 22, r=6); flat(a, x, x + 27); a.c += 31
def cloud_boat(a, prize='heart'):   # 2: a pit eighteen wide: the cloud gets smaller with every kick. A gift hangs half way
    x = a.c; a.g(x, x + 5); pit(a, x + 6, x + 23); a.g(x + 24, x + 31); stop(a, x + 1); stop(a, x + 29)
    toy(a, 'cloud', x, c=x + 6, r=12, w=4, a=x + 6, b=x + 23, max=4, end=x + 25)
    a.cand([[x + 8, 10], [x + 11, 9], [x + 13, 9], [x + 18, 9], [x + 21, 10]]); seen(a, x + 15, 7, prize); flat(a, x, x + 27); a.c += 32
def cloud_rain(a):      # 3: a grey cloud, a sunbeam, a thirsty flower: rain in the sun is a rainbow to walk on, rain on the flower makes it grow
    x = a.c; a.g(x, x + 16); pit(a, x + 17, x + 33); a.g(x + 34, x + 40); stop(a, x); stop(a, x + 38)
    toy(a, 'cloud', x, c=x + 7, r=9, w=3, a=x + 1, b=x + 15, rain=1, sun=[x + 12, x + 14], bow=[x + 17, x + 33, 46], pot=[x + 3, 6], end=x + 35)
    a.cand([[x + 19, 9], [x + 22, 7], [x + 25, 7], [x + 28, 7], [x + 31, 9], [x + 9, 10]]); gold(a, x + 3, 2); flat(a, x, x + 36); a.c += 41
