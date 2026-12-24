"""Terrain for generated levels (2026-12-23, an outside check of the Christmas special: "all 25 levels sit on one flat ground height").
A level is still built from beats on row 12; land(a, E0) then lifts them: every column gets E, how many rows its ground is raised, and
whatever stands on the column goes up with it. E changes only where nothing stands: a slope (2 columns a row), a cliff (up 3 rows at
most, down any), or a pit whose far bank is higher or lower. L.land = (how high, the kinds of change, how lively), one per place:
  'hills' slopes; 'steps' cliffs and uneven banks (roofs, ice blocks, shelves); 'climb' up and up, then a drop; 'mix' all of them."""
import random, zlib

def locks(a, down=False):
    """columns where something stands, in intervals that must stay level; forced: E is 0 there (boss floors, slides)"""
    I = []; F = []
    def add(c0, c1, m=1, f=False): (F if f else I).append([max(0, c0 - m), min(a.c - 1, c1 + m)])
    for r in a.solid:
        if r[1] < 12: add(r[0], r[2], 2)
    for k, v in a.tiles.items():
        for t in v: add(t[0], t[0], 1)
    for l in a.ladders + a.vines: add(l[0], l[0], 2)
    for w in a.water: add(w[0], w[2], 3)
    for name in ('ropes', 'rings', 'bars'):
        for r in a.route:
            if r[0] == name and len(r) > 4: add(r[1], r[-1] - 1, 2)
    for r in a.route:
        if r[0] in ('glide', 'dashgap', 'dig') and len(r) > 4: add(r[1], r[-1] - 1, 2)
        if r[0] in ('skatest', 'shaft', 'arena', 'descent') : add(r[1], (r[-1] - 1) if isinstance(r[-1], int) else a.c - 1, 1, True)
    for u in a.updrafts: add(u[0], u[2] if len(u) > 2 else u[0], 2)
    for m in a.extra.get('cast', []): add(m[0], m[0], 2)
    for b in a.extra.get('belts', []): add(b[0], b[1], 1)
    for h in a.extra.get('hands', []): add(h[0] - 5, h[0] + 5, 0)
    for c in a.extra.get('iceblocks', []): add(c[0], c[0], 2)
    for col in ('switches', 'red', 'blue'):
        for c in (a.extra.get('circuit') or {}).get(col, []): add(c[0], c[0], 1)
    for f0, f1 in a.extra.get('floor', []): add(f0, f1, 2, True)
    if a.boss and 'col0' in a.boss: add(a.boss['col0'], a.boss['col1'], 3, True)
    for key in getattr(a, 'level_keys', []): add(key[0], key[1], 1)
    for key in getattr(a, 'flat0', []): add(key[0], key[1], 1, True)   # (toys_w2.py)
    for c in a.cps: add(c[0], c[0], 2)
    if a.goal: add(a.goal['col'], a.goal['col'], 3)
    if a.golden: add(a.golden['col'], a.golden['col'], 1)
    if down: add(a.c - 2, a.c - 1, 0, True)   # the next act starts on a floor that cannot move
    for s in a.secrets: add(s['col'], s['col'], 1)
    def merge(X):
        X.sort(); out = []
        for p in X:
            if out and p[0] <= out[-1][1]: out[-1][1] = max(out[-1][1], p[1])
            else: out.append(p[:])
        return out
    F = merge(F)
    for f in F:   # what touches a boss floor stays down with it
        I.append(f[:])
    I = merge(I)
    return [(p[0], p[1], any(f[0] <= p[1] and p[0] <= f[1] for f in F)) for p in I]

def pit_caps(L):
    """the older worlds' rule (levels/registry.js GAP_CAP): a pit is 3 wide at most in a level's first third, 4 in the next, 5 in the last"""
    base = 0; total = 0
    for a in L.acts:
        if a.extra.get('arena'): total = total or base + a.extra['arena']['col'] - 1
        base += a.c
    total = total or base; base = 0
    for a in L.acts:
        for r in a.route:
            if r[0] != 'gap': continue
            h = next((h for h in a.hazards if h[0] == r[1]), None)
            if not h: continue
            cap = 3 + min(2, int((base + r[1]) // (total / 3.0)))
            if h[2] - h[0] + 1 > cap: a.g(h[0] + cap, h[2]); h[2] = h[0] + cap - 1
        base += a.c

def land(a, E0, down):
    top, kind, live = getattr(a, 'land', None) or ((3, 'hills', .6) if a.boss and a.boss.get('kind') == 'chase' else a.L.land); rnd = random.Random(zlib.crc32(('land' + a.L.id + a.id).encode())); n = a.c
    ground = [False] * n
    for g0, g1 in a.ground:
        for c in range(max(0, g0), min(n, g1 + 1)): ground[c] = True
    for f0, f1 in a.extra.get('floor', []):
        for c in range(f0, f1 + 1): ground[c] = True
    lock = [None] * n
    for k, (p, q, f) in enumerate(locks(a, down)):
        for c in range(p, q + 1): lock[c] = (k, f)
    E = [0.0] * n; cliff = set(); H = [None] * n; e = E0; c = 0; up = 1; trend = 0
    forced = lambda c: next((True for x in range(c, min(n, c + 40)) if lock[x] and lock[x][1]), False)
    def free_len(c):   # free ground from c on
        k = 0
        while c + k < n and ground[c + k] and lock[c + k] is None: k += 1
        return k
    def room(c):   # the same, less a level run-up of 5 before a pit
        k = free_len(c); return k - 5 if c + k < n and not ground[c + k] else k
    def want(maxup, maxdown, c):
        """the next change, in rows: up while there is room, then down, never the same twice"""
        nonlocal up
        near0 = forced(c)
        if near0: return -int(min(maxdown, e))
        if e >= top: up = -1
        elif e <= 0: up = 1
        elif kind != 'climb' and rnd.random() < 0.45: up = -up
        d = rnd.randint(1, 3) if kind != 'hills' else rnd.randint(1, 2)
        if kind == 'climb' and up < 0: d = top
        return int(min(maxup, top - e, d)) if up > 0 else -int(min(maxdown, e, d))
    if getattr(a, 'lay', None):   # laid by hand: a.lay = [[from this column on, rows up], ...]
        for c0, h in a.lay:
            for c in range(c0, n): E[c] = h
        for c in range(1, n):
            if ground[c] and ground[c - 1] and E[c] != E[c - 1]: cliff.add(c if E[c] > E[c - 1] else c - 1)
        assert not any(lock[c] and lock[c][1] and E[c] for c in range(n)), a.L.id + ' ' + a.name + ': a boss floor is laid at 0'
        c = n
    while c < n:
        if lock[c] is not None:
            k, f = lock[c]
            if f and e != 0:   # a boss floor: straight down to it
                d = c - 1
                if d >= 0 and ground[d]: cliff.add(d)
                e = 0
            while c < n and lock[c] is not None and lock[c][0] == k: E[c] = e; c += 1
            continue
        if not ground[c]:   # a pit: the far bank higher or lower
            w = 0
            while c + w < n and not ground[c + w] and lock[c + w] is None: w += 1
            d = want(2 if w <= 3 else 1, 3, c) if rnd.random() < live else 0
            while d > 0 and any(0 <= c - x < n and (E[c - x] != e or not ground[c - x]) for x in range(1, 5)): d -= 1   # (up over a pit only with a run-up)
            for k in range(w): E[c + k] = int(e + d * (k + 1) / (w + 1.0) + 0.5)   # (the candles over it slope from bank to bank)
            if c + w < n and not (lock[c + w] and lock[c + w][1]): e += d
            c += w
            for _ in range(min(3, free_len(c))): E[c] = e; c += 1   # room to land
            continue
        m = room(c)
        if m < 2 and not (forced(c) and e > 0): m = 1
        if m >= 4 and rnd.random() < live or m >= 2 and forced(c) and e > 0:
            if kind in ('steps',) or (kind in ('mix', 'climb') and rnd.random() < 0.4) or m < 5:   # a cliff
                d = want(3 if m >= 5 else 2, 4, c)
                if d and m >= 3:
                    lead = 1 if m < 6 else rnd.randint(2, min(4, m - 3))
                    for x in range(c, c + lead): E[x] = e
                    k = c + lead; e += d
                    cliff.add(k if d > 0 else k - 1); E[k] = e
                    c = k + 1
                    for _ in range(min(2, free_len(c))): E[c] = e; c += 1
                    continue
            else:   # a slope
                d = want(min(3, (m - 2) // 2), min(3, (m - 2) // 2), c)
                if d:
                    E[c] = e; c += 1; sg = 1 if d > 0 else -1
                    for _ in range(2 * abs(d)): e += 0.5 * sg; E[c] = e; c += 1
                    for _ in range(min(2, free_len(c))): E[c] = e; c += 1
                    continue
        for _ in range(max(1, min(3, m))): E[c] = e; c += 1
    # ---- the ground itself
    sol = []
    for c in range(n):
        if ground[c] and c not in cliff: H[c] = int(192 - 16 * E[c])
        elif ground[c]:
            hi = max(E[x] for x in (c - 1, c, c + 1) if 0 <= x < n and ground[x]) if False else E[c]
            sol.append([c, 12 - int(hi), c, 13])
    small = set(c for r in a.route if r[0] == 'gap' and len(r) > 4 for c in range(r[1], r[-1]))
    for c in range(1, n - 1):   # a wide pit with something over it (ropes, boxes, a slide's cracks): its floor is real ground, but not its edges
        if not ground[c] and c not in small and not ground[c - 1] and not ground[c + 1]: H[c] = 224
    def runs(f):
        out = []
        for c in range(n):
            if f(c):
                if out and out[-1][1] == c - 1: out[-1][1] = c
                else: out.append([c, c])
        return out
    sol += [[p, 14, q, 14] for p, q in runs(lambda c: H[c] is None)]   # a pit's floor, under what fills it
    # ---- the older worlds' rule: never more than 8 flat columns with nothing on them (a few candles where there is nothing)
    busy = set(t[0] for v in a.tiles.values() for t in v) | set(f[0] for f in a.foes) | set(t[0] for t in a.candles) | set(m[0] for m in a.extra.get('cast', [])) | set(c for r in a.solid for c in range(r[0], r[2] + 1)) | set(s['col'] for s in a.secrets)
    busy |= set(c for c in range(n) if H[c] is None or H[c] == 224) | set(c[0] for c in (a.extra.get('circuit') or {}).get('switches', []))
    c = 0
    while c < n:
        k = c
        while k < n and k not in busy and H[k] == H[c]: k += 1
        if k - c > 8: m = (c + k) // 2; a.candles += [[m - 1, 10], [m, 9], [m + 1, 10]]
        c = max(k, c + 1)
    # ---- everything on it goes up with it
    at = lambda c: E[max(0, min(n - 1, int(c)))]
    iv = lambda c: int(at(c) + 0.5)
    a.solid = [r if r[1] >= 12 else [r[0], r[1] - iv(r[0]), r[2], r[3] - iv(r[0])] for r in a.solid]
    for k in a.tiles: a.tiles[k] = [[t[0], t[1] - iv(t[0])] + t[2:] for t in a.tiles[k]]
    a.candles = [[t[0], t[1] - iv(t[0])] + t[2:] for t in a.candles]
    foes = []
    for f in a.foes:
        c = f[0]
        if E[max(0, min(n - 1, c))] % 1 or c in cliff:   # nobody starts on a slope's half step or on an edge
            c = next((x for d in range(1, 6) for x in (c + d, c - d) if 0 <= x < n and ground[x] and E[x] % 1 == 0 and x not in cliff), c)
        foes.append([c, f[1] - iv(c)] + f[2:])
    a.foes = foes
    a.ladders = [[l[0], l[1] - iv(l[0]), l[2] - iv(l[0])] + l[3:] for l in a.ladders]; a.vines = [[l[0], l[1] - iv(l[0]), l[2] - iv(l[0])] + l[3:] for l in a.vines]
    for w in a.water:
        e = iv(w[0]); w[1] -= e; w[3] -= e
        if e: sol.append([w[0], 14 - e, w[2], 13])
    for r in a.l_ropes + a.l_bars + a.l_rings:
        r[1] -= iv(r[0])
    for u in a.updrafts:
        u[1] -= iv(u[0]); u[3:4] = [u[3] - iv(u[0])] if len(u) > 3 else []
    for m in a.extra.get('cast', []): m[1] -= iv(m[0])
    for b in a.extra.get('belts', []): b[2] -= iv(b[0])
    for h in a.extra.get('hands', []): h[1] -= iv(h[0])
    for c in a.extra.get('iceblocks', []): c[1] -= iv(c[0])
    for key, rows in (('zips', (1, 3)), ('lifts', (1, 2)), ('rollers', (2,))):
        for k in a.extra.get(key, []):
            for r in rows: k[r] -= iv(k[0])
    for k in a.extra.get('rides', []):   # (index.html THE CHRISTMAS RIDES)
        for r in (2, 3) if k[0] == 'lift' else (2,): k[r] -= iv(k[1])
    for k in a.extra.get('skins', []): e = iv(k[1]); k[2] -= e; k[4] -= e
    for h in a.hazards:   # (a toy's pit: what is in it stands just under its banks, however high they are)
        if h[0] in getattr(a, 'full_pits', ()): h[1] -= iv(h[0])
    for col in ('switches', 'red', 'blue'):
        for c in (a.extra.get('circuit') or {}).get(col, []): c[1] -= iv(c[0])
    for s in a.secrets: s['row'] -= iv(s['col'])
    if a.golden: a.golden['row'] -= iv(a.golden['col'])
    a.cps = [[c[0], c[1] - iv(c[0])] for c in a.cps]
    if a.goal: a.goal['row'] -= iv(a.goal['col'])
    for key, col, rows in getattr(a, 'level_rows', []):   # new pieces: a.extra[key] entries whose rows go up with a column: [key, index of the column, [indexes of rows]]
        for x in a.extra.get(key, []):
            if id(x) in getattr(a, 'moved', set()): continue
            for r in rows: x[r] -= iv(x[col])
    return H, sol, int(E[n - 1] + 0.5) if E[n - 1] % 1 == 0 else int(E[n - 1])
