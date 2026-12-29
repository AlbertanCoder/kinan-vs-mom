/* ============================================================================
   WORLD 20, THE QUIET, THE SECRET LEVEL: THE DRAWINGS
   A long wall with hooks on it, and sixteen drawings in crayon: eight pairs, all of the same small person. In each one a crayon ran out halfway, and the other drawing of the
   pair goes on in that colour. When the light finds a drawing, its crayon goes on drawing: out of the paper, along the wall, and one can walk on it, up to where it ran out.
   Stamp there, and the other half comes to meet it.
     1 a kite's string   2 stairs   3 a spring   4 a snake that wriggles   5 a slide   6 a swell   7 a balloon's string   8 a ribbon
   The small person climbs out of the first drawing and rolls on ahead; at every pair there's one more wheel.
     then                all eight crayons at once, and he rides on the small person's back
     and                 one hand up, two hands up. The light goes out
   Nothing can go wrong: whoever falls is thrown up again by a scribble. The golden candle: over the top of the rainbow.
   ============================================================================ */
(function () {
  const F = window.KV_DARK, T = 16, R = F.R, O = F.O, clamp = F.clamp, hash = F.hash, UP = 20, N = 8, STEP = 18, X0 = 8, CUES = 214, W = 254;
  const HUE = ['#ff5a5a', '#ff9a3c', '#ffd83c', '#5fd86c', '#5cd4ec', '#5a8cff', '#b47cff', '#ff84c4'], PALE = ['#ffb0a8', '#ffd0a0', '#fff2a8', '#b8f4b8', '#c4f4fc', '#b8ccff', '#dcc4ff', '#ffd0ec'];
  /* the shelves between the pairs (station 0 is the ground): row of each */
  const ROW = [12, 10, 6, 1, 1, 7, 6, 1, -2], B = () => F.B, St = () => F.cur().s, sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const LX = (i) => (X0 + i * STEP) * T, LEN = 11 * T, RX = (X0 + N * STEP + 2) * T, RL = 34 * T, END = (X0 + N * STEP + 2 + 34) * T, LAST = END + 11 * T;
  const talk = F.AT(CUES, [
    ['KINAN', 'That\'s you.', 1.2],
    ['SAME', 'SAME?', 0.7],
    ['KINAN', 'Well. Nearly. You could be his little brother.', 2.2],
    ['KINAN', 'There\'s one more wheel on every one.', 1.8],
    ['KINAN', 'He\'d be BIG by now.', 2.2]
  ]);

  /* ---- CRAYON. Never quite straight, never quite full ---- */
  function cray(g, c, x0, y0, x1, y1, w, s) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1)); for (let i = 0; i <= n; i++) { const h = hash(i + (s || 0) * 31, Math.round(x0 + y0 * 3)), u = i / n, x = x0 + (x1 - x0) * u + Math.sin(i / 5 + (s || 0)) * 0.6, y = y0 + (y1 - y0) * u + Math.cos(i / 6 + (s || 0) * 2) * 0.6; if (h % 9 === 0) continue; R(g, c, x - (w >> 1), y - (w >> 1), w, w - (h % 5 === 0 ? 1 : 0)); } }
  function loop(g, c, cx, cy, rx, ry, w, s) { const n = Math.ceil((rx + ry) * 3.4); for (let i = 0; i <= n + 2; i++) { const a = i / n * 6.283 + (s || 0), k = 1 + 0.05 * Math.sin(a * 3 + (s || 0)); if (hash(i, (s || 0) + rx) % 10 === 0) continue; R(g, c, cx + Math.cos(a) * rx * k - (w >> 1), cy + Math.sin(a) * ry * k - (w >> 1), w, w); } }
  const fill = (g, c, x, y, w, h, s) => { for (let i = 0; i < w + h; i++) for (let k = 0; k < h; k++) { const X = x + i - k; if (X < x || X >= x + w || i % 5 === 0 && hash(i * 7 + k, s | 0) % 3) continue; R(g, c, X, y + k, 1, 1); } };
  /* the small person: wheels, and a big smile. n: how many wheels; s: which of the wobbly versions; up: an arm in the air */
  const long = (n) => 26 + (n - 4) * 7;
  function rover(g, x, y, n, s, col, up) {
    const w = long(n), ink = '#2a3478'; R(g, '#fff8e8', x, y - 21, w, 14); for (let i = 0; i < w + 14; i += 5) for (let q = 0; q < 14; q++) { const X = x + i - q; if (X >= x && X < x + w && hash(i + q, s) % 5) R(g, '#dfe4f8', X, y - 21 + q, 1, 1); } cray(g, ink, x, y - 21, x + w, y - 21, 2, s); cray(g, ink, x + w, y - 21, x + w, y - 7, 2, s + 1); cray(g, ink, x + w, y - 7, x, y - 7, 2, s + 2); cray(g, ink, x, y - 7, x, y - 21, 2, s + 3);
    for (let i = 0; i < n; i++) { const X = x + 4 + i * (w - 8) / (n - 1), c = col(i); F.disc(g, c, X, y - 4, 2.6); loop(g, ink, X, y - 4, 3.4, 3.4, 1, s + i); }
    const e = x + w - 13; loop(g, ink, e - 4, y - 16, 2.6, 2.8, 1, s); loop(g, ink, e + 5, y - 16, 2.6, 2.8, 1, s + 2); R(g, ink, e - 4, y - 16, 2, 2); R(g, ink, e + 5, y - 16, 2, 2); for (let i = -6; i <= 6; i++) R(g, '#e8405a', e + i, y - 12 + Math.round(3 * (1 - i * i / 36)), 1, 2);
    cray(g, ink, x + 6, y - 21, x + 3, y - 29, 1, s); F.disc(g, '#ff5a5a', x + 3, y - 30, 2); if (up) { cray(g, ink, x + w - 3, y - 19, x + w + 5, y - 33, 4, s); cray(g, '#fff2a8', x + w - 3, y - 19, x + w + 5, y - 33, 2, s); for (const d of [-3, 0, 3]) cray(g, '#fff2a8', x + w + 5, y - 33, x + w + 5 + d, y - 38, 1, s + d); }
  }
  const roverPic = (n, s, k, up) => F.pic('rov' + n + '.' + s + '.' + k + (up ? 'u' : ''), long(n) + 22, 46, (g) => rover(g, 6, 44, n, s, (i) => (i < 4 ? (k ? HUE[(i * 3) % 8] : '#ffffff') : HUE[i - 4])
    , up), true);

  /* ---- THE SIXTEEN: what is on them. (x, y): the paper's left top corner in its box of 60 by 54; the crayon leaves the first of a pair on its right side, and comes into the second on its left ---- */
  function sheet(g, i, art) {
    const w = 56, h = 48, x = 2, y = 5, t = i % 3 - 1; g.save(); g.translate(30, 28); g.rotate(t * 0.045); g.translate(-30, -28); R(g, 'rgba(10,10,40,.35)', x + 2, y + 3, w, h); R(g, '#fff6e0', x, y, w, h); R(g, '#e0d0b8', x, y + h - 2, w, 2); R(g, '#e0d0b8', x + w - 1, y, 1, h); F.poly(g, '#d8c4a8', [[x + w - 7, y + h], [x + w, y + h - 7], [x + w - 7, y + h - 7]]); art(g, x, y); F.text(g, i % 4 === 1 ? 'COME BAK' : 'COME BACK', x + 28, y + 7, HUE[(i * 3 + 5) % 8], 8, false); F.text(g, 'PIM', x + 11, y + h - 5, '#2a3478', 8, false); R(g, '#e8405a', x + 27, y - 2, 4, 4); R(g, '#ffb0a8', x + 27, y - 2, 2, 2); g.restore();
  }
  const me = (g, x, y, i, s) => rover(g, x, y, 4 + (i >> 1), s || 0, (k) => HUE[(k * 3 + i) % 8]);
  const small = (g, x, y, i, k) => { g.save(); g.translate(x, y); g.scale(k, k); me(g, 0, 0, i); g.restore(); };
  const ARTS = [
    (g, x, y) => { cray(g, '#5fd86c', x + 3, y + 38, x + 52, y + 39, 2); me(g, x + 8, y + 38, 0); cray(g, HUE[0], x + 35, y + 20, x + 55, y + 26, 2); },                       /* he's got hold of a string */
    (g, x, y) => { cray(g, HUE[0], x, y + 26, x + 22, y + 24, 2); F.poly(g, '#ff8a8a', [[x + 36, y + 12], [x + 48, y + 24], [x + 36, y + 38], [x + 24, y + 24]]); for (const q of [[36, 12, 48, 24], [48, 24, 36, 38], [36, 38, 24, 24], [24, 24, 36, 12], [36, 12, 36, 38]]) cray(g, HUE[0], x + q[0], y + q[1], x + q[2], y + q[3], 2); for (let i = 0; i < 3; i++) cray(g, HUE[5 - i], x + 38 + i * 4, y + 39 + i, x + 43 + i * 4, y + 36 + i, 2); },
    (g, x, y) => { small(g, x + 6, y + 40, 2, 0.9); for (let i = 0; i < 3; i++) { cray(g, HUE[1], x + 38 + i * 6, y + 40 - i * 5, x + 44 + i * 6, y + 40 - i * 5, 2); cray(g, HUE[1], x + 44 + i * 6, y + 40 - i * 5, x + 44 + i * 6, y + 35 - i * 5, 2); } },   /* stairs, and at their top a house in a tree */
    (g, x, y) => { cray(g, HUE[1], x, y + 30, x + 12, y + 30, 2); fill(g, '#9a6a44', x + 28, y + 26, 6, 18, 3); loop(g, '#5fd86c', x + 32, y + 20, 18, 9, 3); fill(g, '#ffd0a0', x + 22, y + 17, 18, 10, 5); cray(g, HUE[1], x + 20, y + 17, x + 31, y + 10, 2); cray(g, HUE[1], x + 31, y + 10, x + 42, y + 17, 2); small(g, x + 24, y + 28, 3, 0.36); },
    (g, x, y) => { small(g, x + 4, y + 42, 4, 0.85); for (let i = 0; i < 4; i++) loop(g, HUE[2], x + 44 + i * 3, y + 36 - i, 4, 6, 1, i); },                                    /* a spring, and he's up among the stars */
    (g, x, y) => { cray(g, HUE[2], x, y + 34, x + 10, y + 22, 2); small(g, x + 10, y + 34, 5, 0.72); for (const q of [[8, 14], [46, 17], [50, 36], [30, 40], [40, 43]]) { cray(g, HUE[2], x + q[0] - 3, y + q[1], x + q[0] + 3, y + q[1], 1); cray(g, HUE[2], x + q[0], y + q[1] - 3, x + q[0], y + q[1] + 3, 1); } },
    (g, x, y) => { small(g, x + 4, y + 34, 6, 0.78); for (let i = 0; i < 26; i++) R(g, HUE[3], x + 30 + i, y + 38 + Math.round(3 * Math.sin(i / 3)), 2, 4); },                 /* a very long snake: its tail, and its head */
    (g, x, y) => { for (let i = 0; i < 20; i++) R(g, HUE[3], x + i, y + 30 + Math.round(3 * Math.sin(i / 3)), 2, 4); F.oval(g, HUE[3], x + 27, y + 28, 9, 7); loop(g, '#2c8a48', x + 27, y + 28, 9, 7, 1); R(g, '#2a3478', x + 26, y + 24, 2, 3); R(g, '#2a3478', x + 32, y + 24, 2, 3); cray(g, HUE[0], x + 36, y + 30, x + 45, y + 32, 1); cray(g, HUE[0], x + 45, y + 32, x + 48, y + 30, 1); for (let i = -4; i < 5; i++) R(g, '#2a3478', x + 28 + i, y + 31 + (Math.abs(i) < 3 ? 1 : 0), 1, 1); loop(g, HUE[7], x + 28, y + 17, 5, 3, 2); },
    (g, x, y) => { small(g, x + 5, y + 26, 8, 0.75); cray(g, '#8a94b8', x + 8, y + 28, x + 8, y + 44, 2); cray(g, '#8a94b8', x + 30, y + 28, x + 30, y + 44, 2); cray(g, HUE[4], x + 34, y + 26, x + 55, y + 38, 3); },   /* a slide, and a bath at the end of it */
    (g, x, y) => { cray(g, HUE[4], x, y + 22, x + 14, y + 30, 3); fill(g, '#ffffff', x + 14, y + 30, 36, 12, 2); loop(g, HUE[4], x + 32, y + 34, 19, 8, 2); for (let i = 0; i < 9; i++) loop(g, HUE[4], x + 17 + i * 4, y + 26 - (i % 3) * 2, 3, 3, 1, i); small(g, x + 20, y + 29, 9, 0.5); },
    (g, x, y) => { cray(g, '#ffd83c', x + 3, y + 40, x + 38, y + 40, 3); small(g, x + 4, y + 38, 10, 0.72); for (let i = 0; i < 20; i++) R(g, HUE[5], x + 37 + i, y + 38 + Math.round(4 * Math.sin(i / 4)), 2, 5); },     /* the sea, and a boat */
    (g, x, y) => { for (let i = 0; i < 54; i++) R(g, HUE[5], x + i, y + 36 + Math.round(3 * Math.sin(i / 4)), 1, 6); fill(g, '#c8844c', x + 14, y + 28, 32, 8, 4); cray(g, '#7a4a2c', x + 12, y + 28, x + 48, y + 28, 2); cray(g, '#7a4a2c', x + 30, y + 28, x + 30, y + 11, 2); F.poly(g, '#ffffff', [[x + 32, y + 11], [x + 46, y + 24], [x + 32, y + 24]]); small(g, x + 13, y + 28, 11, 0.34); },
    (g, x, y) => { me(g, x + 2, y + 40, 12); cray(g, HUE[6], x + 45, y + 20, x + 55, y + 14, 2); },                                                                        /* a balloon */
    (g, x, y) => { cray(g, HUE[6], x, y + 40, x + 30, y + 32, 2); F.oval(g, '#d8b8ff', x + 32, y + 20, 12, 13); loop(g, HUE[6], x + 32, y + 20, 12, 13, 2); cray(g, '#ffffff', x + 26, y + 14, x + 28, y + 11, 2); cray(g, HUE[6], x + 30, y + 33, x + 34, y + 33, 2); },
    (g, x, y) => { small(g, x + 3, y + 40, 14, 0.8); for (let i = 0; i < 12; i++) R(g, HUE[7], x + 44 + i, y + 24 + Math.round(4 * Math.sin(i / 2)), 2, 3); },                 /* a ribbon, and what it's tied round */
    (g, x, y) => { cray(g, HUE[7], x, y + 28, x + 16, y + 28, 2); fill(g, '#fff2a8', x + 16, y + 20, 26, 20, 7); for (const q of [[16, 20, 42, 20], [42, 20, 42, 40], [42, 40, 16, 40], [16, 40, 16, 20]]) cray(g, HUE[2], x + q[0], y + q[1], x + q[2], y + q[3], 2); cray(g, HUE[7], x + 16, y + 28, x + 42, y + 28, 3); cray(g, HUE[7], x + 29, y + 20, x + 29, y + 40, 3); loop(g, HUE[7], x + 24, y + 16, 5, 3, 2); loop(g, HUE[7], x + 34, y + 16, 5, 3, 2); }
  ];
  ARTS.forEach((a, i) => F.find('dr' + i, { w: 60, h: 56, ring: 1, art: (g) => sheet(g, i, a) }));
  /* the last one is bigger, and somebody has only drawn the ground, and the sun */
  F.find('drlast', { w: 132, h: 92, art: (g) => { R(g, 'rgba(10,10,40,.35)', 6, 8, 124, 82); R(g, '#fff6e0', 3, 4, 124, 82); R(g, '#e0d0b8', 3, 84, 124, 2); R(g, '#e0d0b8', 125, 4, 2, 82); F.text(g, 'COME BACK', 60, 14, '#e8405a', 14, false); F.text(g, 'PIM', 20, 78, '#2a3478', 11, false); for (let i = 0; i < 5; i++) cray(g, '#5fd86c', 8, 68 + i, 122, 69 + i, 1, i); loop(g, '#ffd83c', 108, 24, 8, 8, 3); for (let i = 0; i < 7; i++) cray(g, '#ffd83c', 108 + Math.cos(i * 0.9) * 11, 24 + Math.sin(i * 0.9) * 11, 108 + Math.cos(i * 0.9) * 16, 24 + Math.sin(i * 0.9) * 16, 1, i); cray(g, '#e8405a', 112, 67, 112, 57, 4); F.oval(g, '#5a78e0', 112, 53, 4, 4); fill(g, '#58c0c4', 107, 45, 10, 6, 3); cray(g, '#5a78e0', 109, 60, 101, 57, 2); for (const q of [[12, 6], [118, 6]]) { R(g, '#e8405a', q[0], q[1] - 3, 5, 5); R(g, '#ffb0a8', q[0], q[1] - 3, 2, 2); } } });

  /* ---- THE WAY: how high the crayon's line is at x. Line i goes from shelf i to shelf i + 1 ---- */
  function lineY(S, i, x) { const y = lineAt(S, i, x), d = LX(i) + LEN - x, b = ROW[i + 1] * T - 1; return d > 14 ? y : d <= 2 ? b : Math.min(y, b) + (y > b ? (y - b) * (d - 2) / 12 : 0); }
  function lineAt(S, i, x) {
    const u = clamp((x - LX(i)) / LEN, 0, 1), a = ROW[i] * T, b = ROW[i + 1] * T, t = S.t, end = Math.min(1, u * 6, (1 - u) * 6);
    switch (i) {
      case 0: return a + (b - a) * sm(u) - (1 + Math.sin(t / 22 + u * 5)) * 1.5 * end;
      case 1: { const k = u * 4, f = Math.floor(k), r = k - f; return a + (b - a) * (f + sm((r - 0.72) / 0.28)) / 4; }
      case 2: return u < 0.56 ? a : b;
      case 3: return a + Math.sin(x / 15 - t / 11) * 11 * end;
      case 4: return a + (b - a) * (0.3 * u + 0.7 * sm(u)) ;
      case 5: return a + (b - a) * u - Math.sin(x / 34 - t / 26) * 22 * end;
      case 6: return a + (b - a) * u * S.lift + Math.sin(u * 3.14) * 14 * S.lift - (1 - S.lift) * 0;
      default: return a + (b - a) * u - Math.abs(Math.sin(u * 9.42)) * 20 * end;
    }
  }
  const rainY = (u) => ROW[8] * T - 50 * Math.sin(clamp(u / 0.5, 0, 1) * 3.14) + 14 * T * sm((u - 0.24) / 0.72);
  const midOf = (i) => (i === 2 ? 0.5 : 0.52) * LEN;
  /* the ground under the small person at x, wherever that is */
  function wayY(S, x) { if (x >= RX) return x >= END ? 12 * T : S.rx >= x || S.ride ? rainY((x - RX) / RL) : ROW[8] * T; const i = Math.floor((x / T - X0) / STEP); if (i < 0) return 12 * T; return x < LX(i) + LEN ? (i === 0 ? Math.min(12 * T, lineY(S, i, x)) : lineY(S, i, x)) : ROW[i + 1] * T; }

  F.level('20-secret', {
    init(M) {
      const S = M.s = { t: 0, L: [], k: null, joined: 0, lift: 0, rx: RX, ride: 0, e: 0, et: 0, dim: 0 };
      for (let i = 0; i < N; i++) { const o = { i: i, a: 0, b: 0, la: 0, lb: 0, done: 0, pop: 0 }; S.L.push(o);
        const yA = ROW[i] * T - 26, yB = ROW[i + 1] * T - 26;
        o.A = F.thing(M, 'dr' + i * 2, LX(i) - 26, yA + (i === 0 ? 4 : 0), { v: 0, on: () => { o.la = 1; } }); o.B = F.thing(M, 'dr' + (i * 2 + 1), LX(i) + LEN + 26, yB, { v: 0, on: () => { o.lb = 1; } });
        o.m = F.pad(M, LX(i), 0, LEN + 14, (m) => { const x = B().P.x + 5, u = clamp(x - LX(i), 0, LEN + 14); m.y = lineY(S, i, LX(i) + u); m.off = !(u <= o.a + (o.done ? 3 : 12) || u >= LEN - o.b - 3) || i === 2 && Math.abs(u - 0.53 * LEN) < 15 && o.done > 0; }, { line: o, walkOn: 1 }); }
      S.back = F.pad(M, 0, 0, 40, (m) => { const k = S.k; m.off = !k || !k.big; if (k) { m.w = long(k.n) - 16; m.x = k.x - long(k.n) + 6; m.y = k.y - 20; } }, { back: 1 });
    },
    start(M) { const g = B().gold(); if (g) { S_gold(M, g); } },
    pre(M) {
      const S = M.s, b = B(), P = b.P, x = P.x + 5; S.t++; const ride = P.onGround && P.rideM ? P.rideM : null; if (S.t % 20 === 1) F.music(0);
      for (const o of S.L) {
        const mid = midOf(o.i); if (o.la && o.a < mid) { o.a = Math.min(mid, o.a + 6); scratch(S, o.i); if (o.a >= mid) crumb(M, o, LX(o.i) + mid, 1); } if (o.lb && o.b < LEN - mid) { o.b = Math.min(LEN - mid, o.b + 6); scratch(S, o.i); }
        if (o.pop > 0) o.pop--; if (!o.done && o.a >= mid && o.b >= LEN - mid) join(M, o);
      }
      /* where it ran out he stops by himself; and a stamp that begins a bit beyond the end still lands on it */
      for (const o of S.L) if (!o.done && o.a > 20) { const X = LX(o.i) + o.a, y = lineY(S, o.i, X); if (ride && ride.line === o && x > X + 2) { P.x = X - 3; P.vx = Math.min(0, P.vx); } if (P.slam && x > X - 6 && x < X + 44 && P.y + P.h < y + 6) P.x += clamp(X - 4 - x, -4, 4); }
      for (const o of S.L) if (!o.done && x > LX(o.i) + LEN + 5 * T) { o.la = o.lb = 1; }   /* whoever has gone by below: they finish by themselves */
      if (S.L[6].done) S.lift += (1 - S.lift) * 0.045;
      /* what the lines do with him */
      if (ride && ride.line) { const i = ride.line.i; S.on = i; if (i === 4 && ride.line.done) { P.x += 1.5; if (S.t % 4 === 0) b.part(P.x, P.y + 17, { vx: -1, vy: -1.6, g: 0.1, life: 18, size: 2, color: '#c4f4fc' }); } }
      { const o = S.L[2], X = LX(2) + 0.53 * LEN; if (o.done && P.onGround && Math.abs(x - X) < 13 && P.y + P.h > ROW[2] * T - 4 && P.y + P.h < ROW[2] * T + 6 || S.sprung) { if (!S.sprung) { S.sprung = 1; S.coil = 16; fling(P, 12.2); F.say(x, P.y - 14, 'BOINGGG', '#fff2a8', 40, 14); F.tone(200, 0.4, 'triangle', 0.1, 1000); } else { if (x < LX(2) + LEN * 0.8) P.x += 1.2; if (P.onGround && P.vy >= 0) S.sprung = 0; } } if (S.coil > 0) S.coil--; }
      /* a scribble on the ground under every shelf throws him up again */
      if (P.onGround && !P.rideM && P.y + P.h > 11.5 * T && !S.k3) for (let i = 1; i <= N; i++) { const X = coilX(i); if (Math.abs(x - X) < 12 && !(S.k && S.k.gone)) { fling(P, Math.sqrt(2 * 0.42 * ((12 - ROW[i]) * T + 34))); S.pop = { i: i, t: 14 }; F.tone(180, 0.35, 'triangle', 0.1, 900); F.say(x, P.y - 10, 'BOING', '#ffffff', 30, 11); } } if (S.pop && --S.pop.t <= 0) S.pop = null;
      if (!S.ride && !S.e && x > RX + 5 * T && P.onGround && P.y > 9 * T && !M.lift) F.carry(M, RX - 60, ROW[8] * T - P.h);
      small1(M, S, P, x); if (S.e) finish(M, S, P); else if (P.x > LAST - 60 && !S.ride) P.x = LAST - 60;
      /* the lines go on moving under Same, too */
      const Q = M.same; if (Q && Q.q.length) { const e = Q.q[Q.q.length - 1]; if (e.h == null) e.h = P.rideM && P.onGround && !P.rideM.back ? 1 : 0; for (let i = 0; i < Math.min(3, Q.q.length); i++) if (Q.q[i].h) { const q = Q.q[i], n = Math.floor((q.x / T - X0) / STEP); if (n >= 0 && n < N && q.x < LX(n) + LEN) q.f = lineY(S, n, q.x); } }
      if (S.gold && !S.gold.got) { S.gold.x = RX + 0.27 * RL; S.gold.y = rainY(0.27) - 84 + Math.sin(S.t / 18) * 3; }
    },
    slam(M, x, y) { const S = M.s, P = B().P; if (S.e || P.rideM && P.rideM.back) return true; if (P.rideM) { M.stamp = 1; F.tone(98, 0.5, 'sine', 0.16, 49); F.tone(392, 0.9, 'triangle', 0.05, 784); F.ring(M, x, y, { max: 10.4 * T }); return true; } M.stamp = 1; F.tone(98, 0.5, 'sine', 0.16, 49); F.tone(392, 0.9, 'triangle', 0.05, 784); F.ring(M, x, y, { max: 10.4 * T }); return true; },
    kick() { return true; },
    hall(M) { const S = M.s, x = B().P.x + 5, v = B().seen || [0, B().W]; if (S.ride === 1) return x - (v[0] + (v[1] - v[0]) * 0.4); if (S.e) return LAST - 10 - (v[0] + v[1]) / 2; return null; },
    cam(M) { const S = M.s, P = B().P; if (S.ride === 1) return P.y + P.h - 150; if (S.e) return -6; return null; },
    back(M, g, ox, dark) { wall(M, g, ox, dark); },
    mid(M, g, ox) { lines(M, g, ox); },
    over(M, g, ox) { last(M, g, ox); },
    look(M) { const S = M.s, P = B().P; return { s: { j: S.joined, L: S.L.map((o) => (o.la ? 1 : 0) + (o.lb ? 1 : 0) + (o.done ? 1 : 0)).join(''), k: S.k ? [Math.round(S.k.x / T), S.k.n] : 0, ride: S.ride, e: S.e, et: S.et, g: S.gold ? Math.round(S.gold.x) : 0, on: P.rideM ? (P.rideM.line ? 'l' + P.rideM.line.i : 'back') : '' } }; }
  });
  function S_gold(M, g) { M.s.gold = g; g.y = -999; }
  const coilX = (i) => (X0 + i * STEP - 3.5) * T;
  const fling = (P, v) => { P.vy = -v; P.onGround = false; P.rideM = null; P.springy = true; P.cuttable = false; P.coyote = 0; P.stretch = 8; P.slam = null; };
  function scratch(S, i) { if (S.t % 5 === 0) B().AudioSys.noise(0.07, { filter: 'bandpass', freq: 1500 + i * 160 + (S.t % 10) * 60, vol: 0.05 }); }
  function crumb(M, o, x, d) { const y = lineY(M.s, o.i, x); for (let i = 0; i < 9; i++) B().part(x + i % 4, y, { vx: d * (0.3 + i % 3 * 0.4), vy: -1.4 + (i % 4) * 0.4, g: 0.12, life: 26, size: 2, color: HUE[o.i] }); F.tone(240, 0.12, 'triangle', 0.05, 150); }
  /* the two halves meet: the small person gets one more wheel */
  function join(M, o) {
    const S = M.s, x = LX(o.i) + midOf(o.i), y = lineY(S, o.i, x), b = B(); o.done = 1; o.pop = 40; S.joined++; [0, 4, 7, 12].forEach((k, i) => b.AudioSys.tone(262 * Math.pow(2, ([0, 2, 4, 5, 7, 9, 11, 12][o.i] + k) / 12), 0.7, { type: 'triangle', vol: 0.06, at: i * 0.06 })); F.ring(M, x, y, { max: 10 * T, v: 4, c: [1, 3, 5].map((k) => parseInt(HUE[o.i].substr(k, 2), 16)).join(',') }); for (let i = 0; i < 16; i++) b.part(x, y, { vx: Math.cos(i * 0.4) * 2.4, vy: Math.sin(i * 0.4) * 2.4 - 1, g: 0.08, life: 34, size: 2, color: i % 2 ? HUE[o.i] : PALE[o.i] }); b.haptic(10);
    if (S.k) { S.k.n = Math.max(S.k.n, 5 + o.i); S.k.grow = 24; }
  }
  /* THE SMALL PERSON: out of the first drawing, and on ahead of him */
  function small1(M, S, P, x) {
    const b = B(); if (!S.k) { const o = S.L[0]; if (o.la && ++S.wake0 > 0 || o.la && (S.wake0 = 1)) { if (S.wake0 > 50) { S.k = { x: LX(0) - 10, y: 12 * T, n: 4, vy: 0, grow: 24, d: 1 }; F.tone(880, 0.12, 'square', 0.03); F.tone(1175, 0.16, 'square', 0.03); F.say(LX(0) - 10, 9 * T, 'Beep!', '#ffffff', 50, 11); F.soon(0, 1, 2); } } return; }
    const k = S.k; if (k.grow > 0) k.grow--; if (S.e) return;
    if (S.ride !== 1) {
      let to = x + 54 + long(k.n) * 0.5; for (const o of S.L) if (!o.done) { to = Math.min(to, LX(o.i) + (o.la ? midOf(o.i) - 8 : -6)); break; } to = Math.min(to, RX - 8); if (k.x < x - 40) to = Math.max(to, Math.min(x + 30, to)); const v = clamp((to - k.x) * 0.1, -2, to - k.x > 170 ? 9 : 4.4); k.v = v; k.x += v; k.rot = (k.rot || 0) + v; const y = wayY(S, k.x - long(k.n) * 0.4); k.y += clamp(y - k.y, -7, 6);
      k.wait = Math.abs(v) < 0.2 ? (k.wait || 0) + 1 : 0; { const o = S.L.find((q) => !q.done); if (o && !o.la && k.wait > 26 && Math.abs(k.x - LX(o.i)) < 40) { k.wait = 0; k.hop = 14; F.say(k.x, k.y - 46, 'Beep!', '#ffffff', 40, 11); F.tone(1047, 0.12, 'square', 0.025); F.ring(M, k.x - 20, k.y, { max: 5 * T, v: 3.4, c: '255,255,255' }); } } if (k.wait % 90 === 40 && !b.lite) k.hop = 14; if (k.hop > 0) k.hop--;
      if (S.joined === N && k.x > RX - 30 && Math.abs(v) < 0.3 && !k.big) { k.big = 1; F.say(k.x - 40, k.y - 46, 'Beep beep!', '#ffffff', 70, 12); F.tone(880, 0.1, 'square', 0.03); F.tone(1175, 0.2, 'square', 0.03); }
      if (k.big && P.onGround && x > k.x - long(k.n) + 6 && x < k.x - 2 && Math.abs(P.y + P.h - k.y) < 16 && !S.rideT) { P.y = k.y - 20 - P.h; P.vy = 0; }
      if (k.big && P.onGround && P.rideM === S.back) { S.rideT = (S.rideT || 0) + 1; if (S.rideT > 16) { S.ride = 1; S.rv = 0; S.rx = RX; F.tone(262, 1.4, 'triangle', 0.08, 1047); b.shake(2); } } else S.rideT = 0;
    } else {
      S.rv = Math.min(b.easy ? 2.9 : 3.5, S.rv + 0.06); const x0 = k.x; k.x += S.rv; k.v = S.rv; k.rot += S.rv; S.rx = Math.min(END, k.x + 70); const c = k.x - long(k.n) / 2, y = c > RX ? wayY(S, Math.min(c, END)) : ROW[8] * T; k.y = c < RX ? ROW[8] * T : y; k.sl = Math.atan((wayY(S, Math.min(END + 20, Math.max(RX, c + 14))) - wayY(S, Math.min(END + 20, Math.max(RX, c - 14)))) / 28);
      if (P.rideM !== S.back) { P.x += k.x - x0; } P.x = clamp(P.x, k.x - long(k.n) + 8, k.x - 26); if (S.t % 3 === 0) for (let i = 0; i < 2; i++) b.part(k.x + 40, wayY(S, k.x + 40) + i * 8, { vx: 1, vy: -2 + i, g: 0.1, life: 30, size: 2, color: HUE[(S.t / 3 + i * 4 | 0) % 8] });
      if (S.t % 28 === 0 && k.x > RX) F.ring(M, k.x, k.y, { max: 11 * T, v: 6, c: [1, 3, 5].map((q) => parseInt(HUE[(S.t / 28 | 0) % 8].substr(q, 2), 16)).join(','), who: 'song' });
      if (S.t % 7 === 0) F.chime([67, 64, 67, 64, 69, 67, 64, 65, 62, 65, 62, 67, 65, 62, 67, 64, 67, 64, 69, 67, 72][(S.nn = (S.nn || 0) + 1) % 21], 0.8);
      if (k.x > END + 48) { S.ride = 2; S.e = 1; S.et = 0; k.big = 0; k.sl = 0; k.y = 12 * T; F.ring(M, LAST, 9 * T, { max: 16 * T, v: 4, c: '255,240,200' }); }
    }
  }
  /* AND THEN: he rolls into the last drawing, and puts a hand up */
  function finish(M, S, P) {
    const k = S.k, b = B(); S.et++; const t = S.et; if (S.e === 1) {
      P.x = Math.min(P.x, LAST - 92); if (P.x < LAST - 92 && P.onGround) P.x = Math.min(LAST - 92, P.x + 2.4); const tx = LAST + 8 + long(12) / 2, ty = 139; if (t < 70) { k.x += clamp((LAST - 40 - k.x) * 0.12, -4, 4); k.rot += 2; } else { const u = sm((t - 70) / 50); k.in = u; if (k.x0 == null) { k.x0 = k.x; F.tone(660, 0.5, 'triangle', 0.06, 990); } k.x = k.x0 + (tx - k.x0) * u; k.y = 12 * T + (ty - 12 * T) * u - Math.sin(u * 3.14) * 26; }
      if (t === 150) F.soon(3, 4); if (t > 190 && !M.cq.length && !b.line()) { S.e = 2; S.et = 0; k.up = 1; F.tone(523, 0.3, 'triangle', 0.05); }
    } else if (S.e === 2) {
      P.x = LAST - 92; P.vx = 0; P.face = 1; b.input.jumpBuf = 0; S.dim = sm(t / 110) * (1 - sm((t - 350) / 60)); if (t === 60) { S.hand = 1; F.tone(587, 0.3, 'triangle', 0.05); } if (t === 60 + 81) { S.hand2 = 1; F.tone(659, 0.3, 'triangle', 0.05); if (M.same) M.same.heart = 50; }
      if (t === 350) F.tone(262, 1.6, 'triangle', 0.05, 392); if (t > 412) { S.e = 3; S.hand = S.hand2 = 0; }
    }
  }

  const PAINT = ['#454a94', '#5a4798', '#7a4486', '#8a4a6c', '#4a5a9c', '#2f6690', '#3a5a94', '#5c4a98'], tint = (x, v) => { const p = clamp(x / T / 24, 0, 7.98), i = Math.floor(p), c = F.mix(PAINT[i], PAINT[Math.min(7, i + 1)], p - i); return v === 0 ? c : v === 1 ? F.mix(c, '#ffffff', 0.06) : v === 2 ? F.mix(c, '#10143c', 0.1) : v === 3 ? F.mix(c, '#ffffff', 0.16) : F.mix(c, '#10143c', 0.36); };
  /* ---- THE WALL: boards, snow on top, and along the bottom a row of hooks, with a number over each. There's something on all of them but one ---- */
  function wall(M, g, ox, dark) {
    const W0 = B().W, top = -7 * T, a = Math.max(ox, -20), z = ox + W0, cy = Math.round(B().camY), y1 = cy + B().H + 4; for (let c = Math.floor(a / 22) - 1; c * 22 < z; c++) { const x = c * 22 - ox, v = hash(c, 3) % 3, t = top + Math.round(3 * Math.sin(c * 1.7)); R(g, dark ? ['#0b102a', '#0c122e', '#0a0f28'][v] : tint(x + ox, v), x, t, 22, 12 * T - t); R(g, dark ? '#080c20' : tint(x + ox, 4), x + 20, t, 2, 12 * T - t); R(g, dark ? '#101738' : tint(x + ox, 3), x, t, 1, 12 * T - t); if (!dark) for (let i = 0; i < 5; i++) { const y = t + 14 + hash(c, i + 9) % 280; R(g, '#3a3f82', x + 4 + hash(c, i) % 11, y, 1, 14); } }
    for (const y of [-5 * T, 4.4 * T]) { R(g, dark ? '#0e1536' : '#5a60ac', 0, y, W0, 5); R(g, dark ? '#172048' : '#7a82cc', 0, y, W0, 1); R(g, dark ? '#070a1c' : '#30346e', 0, y + 5, W0, 2); }
    for (let q = Math.floor(ox / 2) * 2; q < z; q += 2) { const y = top - 4 + Math.round(2 * Math.sin(q / 19) + Math.sin(q / 7)), n = 11 + Math.round(3 * Math.sin(q / 13)); R(g, dark ? '#141d44' : F.SNOW[2], q - ox, y, 2, n); R(g, dark ? '#1c2852' : F.SNOW[0], q - ox, y, 2, dark ? 1 : n - 5); }
    /* fairy lights */
    for (let q = Math.floor(ox / 13); q * 13 < z; q++) { const x = q * 13 - ox, y = top + 20 + Math.round(9 * Math.abs(Math.sin(q * 13 / 90))); R(g, dark ? '#172048' : '#2a2e60', x, y - 2, 13, 1); R(g, dark ? '#1c2852' : HUE[((q % 8) + 8) % 8], x + 4, y - 1, 3, 4); if (!dark && !B().lite && (q + (B().frame >> 4)) % 3) B().glowDisc(x + 5, y + 1, 8, HUE[((q % 8) + 8) % 8], 0.35); }
    /* the hooks: 20 at the beginning, 1 at the end */
    for (let i = 0; i < 20; i++) { const X = HOOK(i), x = Math.round(X - ox), y = 12 * T - 62; if (x < -30 || x > W0 + 30) continue; R(g, dark ? '#101738' : '#c89868', x - 13, y, 26, 5); R(g, dark ? '#1c2852' : '#f0c890', x - 13, y, 26, 1); R(g, dark ? '#1c2852' : '#8494bc', x - 1, y + 4, 2, 5); R(g, dark ? '#1c2852' : '#8494bc', x - 1, y + 8, 5, 2); if (!dark) { R(g, '#fff6e0', x - 6, y - 11, 12, 9); F.text(g, String(20 - i), x, y - 6, '#2a3478', 7, false); } else R(g, '#121a3c', x - 6, y - 11, 12, 9); if (i < 19) { const p = coat(i); g.drawImage(dark ? F.night('coat' + i % 7, p) : p, x - 13, y + 5); } }
  }
  const HOOK = (i) => (i === 19 ? LAST - 104 : (4 + i * 8.5) * T);
  const coat = (i) => F.pic('coat' + i % 7, 24, 40, (g) => { const c = HUE[[0, 4, 2, 6, 3, 1, 7][i % 7]], d = F.mix(c, '#2a1c50', 0.4), l = F.mix(c, '#ffffff', 0.4); F.poly(g, c, [[8, 2], [16, 2], [21, 8], [20, 21], [4, 21], [3, 8]]); R(g, l, 5, 7, 2, 13); R(g, d, 17, 8, 3, 13); R(g, d, 4, 19, 16, 2); R(g, '#fff6e0', 11, 4, 2, 16); F.oval(g, '#fff6e0', 12, 3, 6, 2); F.disc(g, HUE[(i * 3 + 4) % 8], 3, 23, 2.4); F.disc(g, HUE[(i * 3 + 4) % 8], 21, 23, 2.4); if (i % 7 !== 3) { for (const x of [6, 13]) { R(g, '#8a3c50', x, 31, 5, 6); R(g, '#c86478', x, 31, 1, 6); R(g, '#5a2438', x, 37, 6, 2); } } });

  /* ---- THE LINES, always seen: wax that glows a little ---- */
  function wax(g, i, X, y, x, th) { const h = hash(x, i + 50) % 7, h2 = hash(x >> 1, i + 5) % 5; R(g, HUE[i], X, y + (h2 ? 0 : 1), 2, th - (h === 1 ? 2 : 0)); if (h > 3) R(g, PALE[i], X, y + 1 + (h - 4), 2, 1); if (h === 2) R(g, '#2a3478', X, y + th - 2, 1, 1); }
  function lines(M, g, ox) {
    const S = M.s, b = B(), z = ox + b.W;
    for (const o of S.L) { const x0 = LX(o.i), pts = (f, t) => { for (let x = Math.max(f, ox - 2) & ~1; x < Math.min(t, z); x += 2) { if (o.i === 2 && Math.abs(x - x0 - 0.53 * LEN) < 15) continue; let y = lineY(S, o.i, x); wax(g, o.i, x - ox, Math.round(y) - (o.pop > 0 ? Math.round(Math.sin((x - x0) / 9 + o.pop / 2) * o.pop / 12) : 0), x, o.i === 3 ? 9 : o.i === 5 ? 12 : 6); if (o.i === 5 && (x >> 1) % 9 === 0) R(g, '#ffffff', x - ox, y - 1, 6, 2); if (o.i === 3 && (x >> 1) % 8 < 2) R(g, '#2c8a48', x - ox, y + 2, 2, 5); if (o.i === 4 && (x >> 1) % 6 === ((S.t >> 2) % 6)) R(g, '#ffffff', x - ox, y + 1, 4, 1); } };
      if (x0 > z || x0 + LEN < ox) continue; pts(x0, x0 + o.a); pts(x0 + LEN - o.b, x0 + LEN);
      if (o.i === 2 && (o.a > 60 || o.b > 60)) { const X = x0 + 0.53 * LEN - ox, y = ROW[2] * T, h = o.done ? 14 + (S.coil || 0) * 3 + Math.sin(S.t / 9) * 2 : 8; for (let k = 0; k < 90; k++) { const u = k / 90, a = u * 26; R(g, k % 7 ? HUE[2] : PALE[2], X + Math.cos(a) * 11, y + 6 - u * h + Math.sin(a) * 2, 2, 2); } }
      if (o.i === 6 && o.done && S.lift > 0.05) { const X = x0 + LEN * 0.62 - ox, y = lineY(S, 6, x0 + LEN * 0.62) - 78 + Math.sin(S.t / 30) * 4; F.oval(g, '#d8b8ff', X, y, 20, 23); loop(g, HUE[6], X, y, 20, 23, 3, (S.t >> 3) % 3); cray(g, '#ffffff', X - 10, y - 10, X - 6, y - 15, 3); cray(g, HUE[6], X, y + 24, X - 3, y + 78, 2, (S.t >> 3) % 3); }
      /* where it ran out: a stump of crayon lies there */
      if (!o.done && o.a >= midOf(o.i)) { const x = x0 + o.a - ox, y = lineY(S, o.i, x0 + o.a - 2); g.save(); g.translate(x - 2, y - 3); g.rotate(0.2); R(g, O, -9, -4, 13, 7); R(g, HUE[o.i], -8, -3, 9, 5); R(g, PALE[o.i], -8, -3, 9, 1); R(g, '#fff6e0', -5, -3, 2, 5); g.restore(); b.glowDisc(Math.round(x), Math.round(y), 13, HUE[o.i], 0.35 + 0.15 * Math.sin(S.t / 9)); } }
    /* all eight at once */
    if (S.ride) for (let x = Math.max(RX, ox - 2) & ~1; x < Math.min(S.rx, z); x += 2) { const y = rainY((x - RX) / RL), n = 3; for (let i = 0; i < 8; i++) { if (S.rx - x < i * 5) continue; wax(g, i, x - ox, Math.round(y + i * n), x, n + 1); } }
    /* scribbled springs on the ground */
    for (let i = 1; i <= N; i++) { const X = coilX(i) - ox; if (X < -20 || X > b.W + 20) continue; const q = S.pop && S.pop.i === i ? S.pop.t * 2.4 : 0, h = 9 + q + Math.sin(S.t / 12 + i); for (let k = 0; k < 70; k++) { const u = k / 70, a = u * 20; R(g, k % 6 ? '#e8ecff' : '#9aa4d8', X + Math.cos(a) * (10 - u * 2), 12 * T - 3 - u * h + Math.sin(a) * 1.6, 2, 1); } }
    if (S.k) person(M, S, g, ox);
  }
  function person(M, S, g, ox) {
    const k = S.k, v = (S.t >> 3) % 3, c = roverPic(k.n, v, 1, k.up), s = k.in ? 1 - 0.28 * k.in : k.grow > 0 ? 1 + 0.12 * Math.sin(k.grow / 24 * 9.4) : 1, w = long(k.n), X = Math.round(k.x - w / 2 - ox), Y = Math.round(k.y - (k.hop > 0 ? Math.sin(k.hop / 14 * 3.14) * 7 : 0)); if (!F.seen(k.x - w - 30, w + 60)) return;
    if (S.e < 1 || S.dim > 0) B().glowDisc(X, Y - 14, 26 + w / 4, 'rgba(255,250,230,.5)', 0.35); g.save(); g.translate(X, Y); if (k.sl) g.rotate(k.sl); g.scale(s, s * (1 + 0.03 * Math.sin(S.t / 7))); g.drawImage(c, -w / 2 - 6, -45); g.restore();
  }
  /* the end: the light goes. Three hands are up, and nobody says anything */
  function last(M, g, ox) {
    const S = M.s, b = B(), P = b.P, Q = M.same, cy = Math.round(b.camY); if (!S.L[0].la && P.onGround && P.x > 5 * T && P.x < 12 * T && M.idle > 30) F.keyTag(g, P.x + 5 - ox, P.y - 26, 'then ▼', 'JUMP');
    if (S.k && S.k.big && !S.ride && P.onGround && P.rideM !== S.back) { const x = S.k.x - long(S.k.n) / 2 - ox, y = S.k.y - 44 + Math.round(Math.sin(S.t / 8) * 3); F.poly(g, O, [[x - 8, y - 1], [x + 8, y - 1], [x, y + 9]]); F.poly(g, '#ffffff', [[x - 6, y], [x + 6, y], [x, y + 7]]); }
    if (S.dim > 0) { g.globalAlpha = 0.93 * S.dim; R(g, '#04061a', 0, cy - b.VT - 4, b.W, b.H + b.VT + 8); g.globalAlpha = 1; b.glowDisc(Math.round(P.x + 5 - ox), Math.round(P.y + 8), 40, 'rgba(255,226,170,.55)', 0.5 * S.dim); person(M, S, g, ox); if (Q) F.sameDraw(g, Q.x + Q.shx - ox, Q.f, Q); b.kid(); }
    if (S.hand) { const x = Math.round(P.x + 5 - ox) + 5, y = Math.round(P.y); R(g, O, x - 1, y - 7, 5, 14); R(g, '#d8404c', x, y - 2, 3, 8); R(g, '#e8b48c', x, y - 6, 3, 4); } if (S.hand2 && Q) { const x = Math.round(Q.x + Q.shx - ox) + 9, y = Math.round(Q.f) - 18; R(g, O, x - 1, y - 11, 4, 13); R(g, '#c9d4e4', x, y - 10, 2, 11); F.disc(g, O, x + 1, y - 12, 3.4); F.disc(g, '#f08a3a', x + 1, y - 12, 2.4); }
  }
  const C = [[6, 11]]; for (let i = 0; i < N; i++) { const a = X0 + i * STEP; C.push([a + 3, Math.round((ROW[i] * 3 + ROW[i + 1]) / 4) - 3], [a + 8, Math.round((ROW[i] + ROW[i + 1] * 3) / 4) - 3]); }
  KinanLevels.register({
    id: 'lab-w20-secret', world: 0, name: 'THE DRAWINGS', theme: 500, up: UP, song: 'space',
    spawn: { col: 3, row: 11 },
    areas: [{
      id: 'moon', name: 'THE DRAWINGS', cols: W, heights: Array(W).fill(192),
      candles: C, tiles: {}, goldenCandle: { col: 240, row: 5 },
      moon: {
        cues: CUES, len: 206, hue: 'rose', same: 1,
        shelves: ROW.slice(1).map((r, i) => [X0 + (i + 1) * STEP - 7, r, X0 + (i + 1) * STEP - 1 + (i === 7 ? 3 : 0), 'gutter']),
        finds: [['drlast', LAST / T, 9]], hints: []
      },
      talk: talk,
      goal: { col: Math.round(LAST / T) + 7, row: 11 }
    }]
  });
})();
