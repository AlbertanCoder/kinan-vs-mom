/* ============================================================================
   WORLD 20, THE QUIET, THE SECRET LEVEL: THE DRAWINGS
   A long wall with hooks on it, and sixteen drawings in crayon: eight pairs, all of the same small person. In each one a crayon ran out halfway, and the other drawing of the
   pair goes on in that colour. When the light finds a drawing, its crayon goes on drawing: out of the paper, along the wall, and one can walk on it, up to where it ran out.
   Stamp there, and the other half comes to meet it.
     1 a kite's string (walk)   2 stairs that play notes   3 a spring: three times, higher each time
     4 a snake that is asleep at both ends: its tail wants a stamp here and its head one over there, at the same moment. So Same's late one does the tail, and Kinan's, from the hat shelf, the head
     5 a slide so long that the light has to go down it by itself, and he after it, over a bump, and off its end through the air
     6 the sea: its other drawing hangs high up, and only from the top of a wave does a light get there
     7 a balloon: he hangs on its string, Same on his foot, the cats on Same   8 a ribbon that throws him from bow to bow
   The small person climbs out of the first drawing and rolls on ahead; at every pair there's one more wheel.
     then                all eight crayons at once, over two humps, all of them on the small person's back. Whoever missed the golden candle can have another go
     and                 one hand up, two hands up. The light goes out
   Nothing can go wrong: whoever falls is thrown up again by a scribble. The golden candle: over the top of the rainbow.
   ============================================================================ */
(function () {
  const F = window.KV_DARK, T = 16, R = F.R, O = F.O, clamp = F.clamp, hash = F.hash, UP = 20, N = 8, X0 = 8, CUES = 268, W = 312;
  const LAG = 81, HUE = ['#ff5a5a', '#ff9a3c', '#ffd83c', '#5fd86c', '#5cd4ec', '#5a8cff', '#b47cff', '#ff84c4'], PALE = ['#ffb0a8', '#ffd0a0', '#fff2a8', '#b8f4b8', '#c4f4fc', '#b8ccff', '#dcc4ff', '#ffd0ec'];
  /* the shelves between the pairs (station 0 is the ground): row of each */
  const ROW = [12, 10, 6, 1, 1, 7, 6, 1, -2], B = () => F.B, St = () => F.cur().s, sm = (u) => { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  const LNS = [11, 11, 11, 18, 24, 13, 11, 11], COL = [X0]; LNS.forEach((n, i) => COL.push(COL[i] + n + 7));
  const LX = (i) => COL[i] * T, LN = (i) => LNS[i] * T, RX = (COL[N] + 2) * T, RL = 60 * T, END = RX + RL, LAST = END + 11 * T, at = (x) => { let i = N; while (i > 0 && x < LX(i)) i--; return x < LX(0) ? -1 : i; };
  /* the snake: as far as this its tail always lies there; and the shelf for hats over the middle of it. The sea: how high its drawing hangs */
  const STUB = 4.6 * T, HAT = [8, 12.4], SEA = -0.6 * T;
  const talk = F.AT(CUES, [
    ['KINAN', 'That\'s you.', 1.2],
    ['SAME', 'SAME?', 0.7],
    ['KINAN', 'Well. Nearly. You could be his little brother.', 2.2],
    ['KINAN', 'There\'s one more wheel on every one.', 1.8],
    ['KINAN', 'You do the TAIL, Same. I\'ll do the head.', 2]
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
    (g, x, y) => { cray(g, '#5fd86c', x + 3, y + 38, x + 52, y + 39, 2); small(g, x + 6, y + 39, 0, 0.86); cray(g, HUE[0], x + 30, y + 22, x + 55, y + 26, 2); },                       /* he's got hold of a string */
    (g, x, y) => { cray(g, HUE[0], x, y + 26, x + 22, y + 24, 2); F.poly(g, '#ff8a8a', [[x + 36, y + 12], [x + 48, y + 24], [x + 36, y + 38], [x + 24, y + 24]]); for (const q of [[36, 12, 48, 24], [48, 24, 36, 38], [36, 38, 24, 24], [24, 24, 36, 12], [36, 12, 36, 38]]) cray(g, HUE[0], x + q[0], y + q[1], x + q[2], y + q[3], 2); for (let i = 0; i < 3; i++) cray(g, HUE[5 - i], x + 38 + i * 4, y + 39 + i, x + 43 + i * 4, y + 36 + i, 2); },
    (g, x, y) => { small(g, x + 5, y + 41, 2, 0.8); for (let i = 0; i < 3; i++) { cray(g, HUE[1], x + 38 + i * 6, y + 40 - i * 5, x + 44 + i * 6, y + 40 - i * 5, 2); cray(g, HUE[1], x + 44 + i * 6, y + 40 - i * 5, x + 44 + i * 6, y + 35 - i * 5, 2); } },   /* stairs, and at their top a house in a tree */
    (g, x, y) => { cray(g, HUE[1], x, y + 30, x + 12, y + 30, 2); fill(g, '#9a6a44', x + 28, y + 26, 6, 18, 3); loop(g, '#5fd86c', x + 32, y + 20, 18, 9, 3); fill(g, '#ffd0a0', x + 22, y + 17, 18, 10, 5); cray(g, HUE[1], x + 20, y + 17, x + 31, y + 10, 2); cray(g, HUE[1], x + 31, y + 10, x + 42, y + 17, 2); small(g, x + 24, y + 28, 3, 0.36); },
    (g, x, y) => { small(g, x + 4, y + 42, 4, 0.8); for (let i = 0; i < 4; i++) loop(g, HUE[2], x + 44 + i * 3, y + 36 - i, 4, 6, 1, i); },                                    /* a spring, and he's up among the stars */
    (g, x, y) => { cray(g, HUE[2], x, y + 34, x + 10, y + 22, 2); small(g, x + 10, y + 34, 5, 0.72); for (const q of [[8, 14], [46, 17], [50, 36], [30, 40], [40, 43]]) { cray(g, HUE[2], x + q[0] - 3, y + q[1], x + q[0] + 3, y + q[1], 1); cray(g, HUE[2], x + q[0], y + q[1] - 3, x + q[0], y + q[1] + 3, 1); } },
    (g, x, y) => { small(g, x + 4, y + 34, 6, 0.78); for (let i = 0; i < 26; i++) R(g, HUE[3], x + 30 + i, y + 38 + Math.round(3 * Math.sin(i / 3)), 2, 4); },                 /* a very long snake: its tail, and its head */
    (g, x, y) => { for (let i = 0; i < 20; i++) R(g, HUE[3], x + i, y + 30 + Math.round(3 * Math.sin(i / 3)), 2, 4); F.oval(g, HUE[3], x + 27, y + 28, 9, 7); loop(g, '#2c8a48', x + 27, y + 28, 9, 7, 1); R(g, '#2a3478', x + 26, y + 24, 2, 3); R(g, '#2a3478', x + 32, y + 24, 2, 3); cray(g, HUE[0], x + 36, y + 30, x + 45, y + 32, 1); cray(g, HUE[0], x + 45, y + 32, x + 48, y + 30, 1); for (let i = -4; i < 5; i++) R(g, '#2a3478', x + 28 + i, y + 31 + (Math.abs(i) < 3 ? 1 : 0), 1, 1); loop(g, HUE[7], x + 28, y + 17, 5, 3, 2); },
    (g, x, y) => { small(g, x + 5, y + 31, 8, 0.56); cray(g, '#8a94b8', x + 8, y + 33, x + 8, y + 41, 2); cray(g, '#8a94b8', x + 32, y + 33, x + 32, y + 44, 2); cray(g, HUE[4], x + 5, y + 32, x + 36, y + 32, 2); cray(g, HUE[4], x + 36, y + 32, x + 55, y + 42, 3); },   /* a slide, and a bath at the end of it */
    (g, x, y) => { cray(g, HUE[4], x, y + 22, x + 14, y + 30, 3); fill(g, '#ffffff', x + 14, y + 30, 36, 12, 2); loop(g, HUE[4], x + 32, y + 34, 19, 8, 2); for (let i = 0; i < 9; i++) loop(g, HUE[4], x + 17 + i * 4, y + 26 - (i % 3) * 2, 3, 3, 1, i); small(g, x + 20, y + 29, 9, 0.5); },
    (g, x, y) => { cray(g, '#ffd83c', x + 3, y + 40, x + 38, y + 40, 3); small(g, x + 3, y + 39, 10, 0.56); for (let i = 0; i < 20; i++) R(g, HUE[5], x + 37 + i, y + 38 + Math.round(4 * Math.sin(i / 4)), 2, 5); },     /* the sea, and a boat */
    (g, x, y) => { for (let i = 0; i < 54; i++) R(g, HUE[5], x + i, y + 36 + Math.round(3 * Math.sin(i / 4)), 1, 6); fill(g, '#c8844c', x + 14, y + 28, 32, 8, 4); cray(g, '#7a4a2c', x + 12, y + 28, x + 48, y + 28, 2); cray(g, '#7a4a2c', x + 30, y + 28, x + 30, y + 11, 2); F.poly(g, '#ffffff', [[x + 32, y + 11], [x + 46, y + 24], [x + 32, y + 24]]); small(g, x + 13, y + 28, 11, 0.34); },
    (g, x, y) => { small(g, x + 3, y + 41, 12, 0.66); cray(g, HUE[6], x + 46, y + 26, x + 55, y + 22, 2); },                                                                        /* a balloon */
    (g, x, y) => { cray(g, HUE[6], x, y + 42, x + 30, y + 37, 2); F.oval(g, '#d8b8ff', x + 32, y + 24, 11, 11); loop(g, HUE[6], x + 32, y + 24, 11, 11, 2); cray(g, '#ffffff', x + 27, y + 20, x + 29, y + 17, 2); cray(g, HUE[6], x + 30, y + 36, x + 34, y + 36, 2); },
    (g, x, y) => { small(g, x + 2, y + 41, 14, 0.56); for (let i = 0; i < 12; i++) R(g, HUE[7], x + 44 + i, y + 24 + Math.round(4 * Math.sin(i / 2)), 2, 3); },                 /* a ribbon, and what it's tied round */
    (g, x, y) => { cray(g, HUE[7], x, y + 28, x + 16, y + 28, 2); fill(g, '#fff2a8', x + 16, y + 20, 26, 20, 7); for (const q of [[16, 20, 42, 20], [42, 20, 42, 40], [42, 40, 16, 40], [16, 40, 16, 20]]) cray(g, HUE[2], x + q[0], y + q[1], x + q[2], y + q[3], 2); cray(g, HUE[7], x + 16, y + 28, x + 42, y + 28, 3); cray(g, HUE[7], x + 29, y + 20, x + 29, y + 40, 3); loop(g, HUE[7], x + 24, y + 16, 5, 3, 2); loop(g, HUE[7], x + 34, y + 16, 5, 3, 2); }
  ];
  ARTS.forEach((a, i) => F.find('dr' + i, { w: 60, h: 56, ring: 1, art: (g) => sheet(g, i, a) }));
  /* the last one is bigger, and somebody has only drawn the ground, and the sun */
  F.find('drlast', { w: 132, h: 92, art: (g) => { R(g, 'rgba(10,10,40,.35)', 6, 8, 124, 82); R(g, '#fff6e0', 3, 4, 124, 82); R(g, '#e0d0b8', 3, 84, 124, 2); R(g, '#e0d0b8', 125, 4, 2, 82); F.text(g, 'COME BACK', 60, 14, '#e8405a', 14, false); F.text(g, 'PIM', 20, 78, '#2a3478', 11, false); for (let i = 0; i < 5; i++) cray(g, '#5fd86c', 8, 68 + i, 122, 69 + i, 1, i); loop(g, '#ffd83c', 108, 24, 8, 8, 3); for (let i = 0; i < 7; i++) cray(g, '#ffd83c', 108 + Math.cos(i * 0.9) * 11, 24 + Math.sin(i * 0.9) * 11, 108 + Math.cos(i * 0.9) * 16, 24 + Math.sin(i * 0.9) * 16, 1, i); cray(g, '#e8405a', 112, 67, 112, 57, 4); F.oval(g, '#5a78e0', 112, 53, 4, 4); fill(g, '#58c0c4', 107, 45, 10, 6, 3); cray(g, '#5a78e0', 109, 60, 101, 57, 2); for (const q of [[12, 6], [118, 6]]) { R(g, '#e8405a', q[0], q[1] - 3, 5, 5); R(g, '#ffb0a8', q[0], q[1] - 3, 2, 2); } } });

  /* ---- THE WAY: how high the crayon's line is at x. Line i goes from shelf i to shelf i + 1 ---- */
  function lineY(S, i, x) { const y = lineAt(S, i, x), d = LX(i) + LN(i) - x, b = ROW[i + 1] * T - 1; return d > 14 ? y : d <= 2 ? b : Math.min(y, b) + (y > b ? (y - b) * (d - 2) / 12 : 0); }
  function lineAt(S, i, x) {
    const LEN = LN(i), u = clamp((x - LX(i)) / LEN, 0, 1), a = ROW[i] * T, b = ROW[i + 1] * T, t = S.t, end = Math.min(1, u * 6, (1 - u) * 6);
    switch (i) {
      case 0: return a + (b - a) * sm(u) - (1 + Math.sin(t / 22 + u * 5)) * 1.5 * end;
      case 1: { const k = u * 4, f = Math.floor(k), r = k - f; return a + (b - a) * (f + sm((r - 0.72) / 0.28)) / 4; }
      case 2: return u < 0.56 ? a : b;
      case 3: return a + Math.sin(x / 17 - t / 13) * (S.L[3].done ? 6 + 12 * (S.wrig || 0) : 3 + 4 * clamp((S.tail || 0) / 20, 0, 1)) * end;
case 4: { const h = [[0, 0], [0.2, 0], [0.5, 0.62], [0.6, 0.5], [0.86, 1.14], [1, 1]]; let k = 0; while (k < 4 && u > h[k + 1][0]) k++; return a + (b - a) * (h[k][1] + (h[k + 1][1] - h[k][1]) * sm((u - h[k][0]) / (h[k + 1][0] - h[k][0]))); }   /* down, over a bump, and down again */
      case 5: return a + (b - a) * u - Math.sin(x / 40 - t / (B().easy ? 34 : 27)) * (S.L[5].done ? 24 : 34) * end;
      case 6: return a + Math.sin(u * 6) * 5 * end;
      default: return a + (b - a) * u - Math.abs(Math.sin(u * 9.42)) * 20 * end + (S.bend && Math.abs(x - S.bend.x) < 26 ? S.bend.t * (1 - Math.abs(x - S.bend.x) / 26) : 0);
    }
  }
  /* the rainbow: a hump, a dip, a higher hump, and down, down, down */
  const HUMP = [[0, 0], [0.13, -46], [0.28, 44], [0.45, -72], [0.9, 14 * T], [1, 14 * T]], rainY = (u) => { let k = 0; while (k < 4 && u > HUMP[k + 1][0]) k++; const p = HUMP[k], q = HUMP[k + 1]; return ROW[8] * T + p[1] + (q[1] - p[1]) * sm((u - p[0]) / (q[0] - p[0])); }, TOP = 0.45;
  const midOf = (i) => [0.52, 0.52, 0.5, 0.5, 0.2, 0.5, 0.52, 0.52][i] * LN(i);
  /* the ground under the small person at x, wherever that is */
  function wayY(S, x) { if (x >= RX) return x >= END ? 12 * T : S.rx >= x || S.ride ? rainY((x - RX) / RL) : ROW[8] * T; const i = at(x), LEN = LN(Math.max(0, Math.min(N - 1, i))); if (i < 0) return 12 * T; if (i >= N) return ROW[N] * T; if (i === 6 && x < LX(6) + LEN && x > LX(6) + midOf(6)) return ROW[6] * T + (ROW[7] - ROW[6]) * T * sm((x - LX(6) - midOf(6)) / (LEN - midOf(6)) * 1.15); return x < LX(i) + LEN ? (i === 0 ? Math.min(12 * T, lineY(S, i, x)) : lineY(S, i, x)) : ROW[i + 1] * T; }

  F.level('20-secret', {
    init(M) {
      const S = M.s = { t: 0, L: [], k: null, joined: 0, rx: RX, ride: 0, e: 0, et: 0, dim: 0 };
      for (let i = 0; i < N; i++) { const o = { i: i, a: 0, b: 0, la: 0, lb: 0, done: 0, pop: 0 }; S.L.push(o);
        const yA = ROW[i] * T - 26, yB = ROW[i + 1] * T - 26;
        const LEN = LN(i); o.A = F.thing(M, 'dr' + i * 2, LX(i) - 26, yA + (i === 0 ? 4 : 0), { v: 0, on: () => { o.la = 1; } }); o.B = F.thing(M, 'dr' + (i * 2 + 1), LX(i) + LEN + (i === 5 ? 2 : 26), i === 5 ? SEA : yB, { v: 0, on: (M2) => { if (i !== 3) o.lb = 1; if (i === 5) { S.rope = 0.01; F.paint(M2, LX(5) + LEN + 2, SEA - 28, 50); F.say(LX(5) + LEN - 56, SEA - 30, 'AHOY!', PALE[5], 56, 14); } } });
        o.m = F.pad(M, LX(i), 0, LEN + 14, (m) => { const x = B().P.x + 5, u = clamp(x - LX(i), 0, LEN + 14); m.y = lineY(S, i, LX(i) + u); m.off = i === 6 && u > midOf(6) + 6 || !(u <= o.a + (o.done ? 3 : i === 3 ? 4 : 12) || u >= LEN - o.b - 3) || i === 2 && Math.abs(u - 0.53 * LEN) < 15 && o.done > 0; }, { line: o, walkOn: 1 }); }
      S.hat = F.pad(M, LX(3) + HAT[0] * T, (ROW[3] - 3) * T, (HAT[1] - HAT[0]) * T, null, { hat: 1 });
      S.back = F.pad(M, 0, 0, 40, (m) => { const k = S.k; m.off = !k || !k.big; if (k) { m.w = long(k.n) - 16; m.x = k.x - long(k.n) + 6; m.y = k.y - 20; } }, { back: 1 });
    },
    start(M) { const g = B().gold(); if (g) { S_gold(M, g); } },
    pre(M) {
      const S = M.s, b = B(), P = b.P, x = P.x + 5; S.t++; if (S.raw) { M.same.x = S.raw[0]; M.same.f = S.raw[1]; S.raw = null; } crowd(M); if (P.s2bar === 1) P.s2bar = null; const ride = P.onGround && P.rideM ? P.rideM : null; if (S.t % 20 === 1) F.music(0);
      for (const o of S.L) {
        const mid = midOf(o.i), LEN = LN(o.i); if (o.i === 3 && !o.done && !o.all) snake(M, S, o, mid, LEN); else if (o.i === 4 && !o.done && o.go) slideLight(M, S, o, LEN);
        else { if (o.la && o.a < mid) { o.a = Math.min(mid, o.a + 6); scratch(S, o.i); if (o.a >= mid) crumb(M, o, LX(o.i) + mid, 1); } if (o.lb && o.b < LEN - mid && !(o.i === 5 && S.rope < 1)) { o.b = Math.min(LEN - mid, o.b + (o.i === 6 ? 2 : 6)); scratch(S, o.i); } }
        if (o.pop > 0) o.pop--; if (!o.done && o.a >= mid && o.b >= LEN - mid) join(M, o);
      }
      /* where it ran out he stops by himself; and a stamp that begins a bit beyond the end still lands on it */
      for (const o of S.L) if (!o.done && o.a > 20) { const X = LX(o.i) + o.a, y = lineY(S, o.i, X); if (ride && ride.line === o && x > X + 2) { P.x = o.i === 3 ? Math.max(X - 3, P.x - 5) : X - 3; P.vx = Math.min(0, P.vx); } const E = o.i === 3 ? LX(3) + STUB : X; if (P.slam && x > E - 6 && x < E + 44 && P.y + P.h < y + 6) P.x += clamp(E - 4 - x, -4, 4); }
      for (const o of S.L) if (!o.done && x > LX(o.i) + LN(o.i) + 5 * T) { o.la = o.lb = o.all = 1; if (o.i === 5) S.rope = Math.max(S.rope || 0, 0.01); if (o.i === 4) o.go = 1; }   /* whoever has gone by below: they finish by themselves */
      if (S.rope > 0 && S.rope < 1) { S.rope = Math.min(1, S.rope + 0.028); scratch(S, 5); } if (S.L[3].done) S.wrig = Math.min(1, (S.wrig || 0) + 0.02); if (S.bend && --S.bend.t <= 0) S.bend = null; toys(M, S, P, x, ride);
      /* what the lines do with him */
      if (ride && ride.line) { const i = ride.line.i; S.on = i; } else if (P.onGround) S.on = -1;
      { const o = S.L[2], LEN = LN(2), X = LX(2) + 0.53 * LEN, low = P.y + P.h > ROW[2] * T - 4 && P.y + P.h < ROW[2] * T + 8;   /* the spring: up, higher, and right up there */
        if (o.done && Math.abs(x - X) < 13 && low && P.vy >= 0 && (P.onGround || S.sprung) && !(S.coil > 12)) { const n = S.sprung = Math.min(3, (S.sprung || 0) + 1); S.coil = 14 + n * 3; fling(P, [0, 7.6, 9.8, 12.2][n]); F.say(x + 34, P.y - 6, ['', 'Boing', 'BOING!', 'BOINGGGG!'][n], ['', '#ffffff', PALE[2], HUE[2]][n], 36 + n * 6, 9 + n * 3); F.tone(150 + n * 50, 0.3 + n * 0.06, 'triangle', 0.1, 500 + n * 220); if (n === 3) b.shake(2); }
        else if (S.sprung) { if (S.sprung < 3) { P.x += clamp((X - x) * 0.25, -3, 3); P.vx = 0; } else if (x < LX(2) + LEN * 0.8) P.x += 1.2; if (P.onGround && P.vy >= 0 && !(S.coil > 12)) S.sprung = 0; } if (S.coil > 0) S.coil--; }
      /* a scribble on the ground under every shelf throws him up again */
      if (P.onGround && !P.rideM && P.y + P.h > 11.5 * T && !S.k3) for (let i = 1; i <= N; i++) { const X = coilX(i); if (Math.abs(x - X) < 12 && !(S.k && S.k.gone)) { fling(P, Math.sqrt(2 * 0.42 * ((12 - ROW[i]) * T + 34))); S.pop = { i: i, t: 14 }; F.tone(180, 0.35, 'triangle', 0.1, 900); F.say(x, P.y - 10, 'BOING', '#ffffff', 30, 11); } } if (S.pop && --S.pop.t <= 0) S.pop = null;
      if (!S.ride && !S.e && x > RX + 5 * T && P.onGround && P.y > 9 * T && !M.lift) F.carry(M, RX - 60, ROW[8] * T - P.h);
      small1(M, S, P, x); if (S.e) finish(M, S, P); else if (P.x > LAST - 60 && !S.ride || S.ride === 4 && P.x > LAST - 60) P.x = LAST - 60;
      if (S.gold && !S.gold.got) { S.gold.x = RX + TOP * RL; S.gold.y = rainY(TOP) - 76 + Math.sin(S.t / 18) * 3; }
    },
    slam(M, x, y) { const S = M.s, P = B().P; if (S.e) return true; if (P.rideM && P.rideM.back) { if (S.ride !== 1) return true; const c = HUE[(S.hue = (S.hue || 0) + 3) % 8]; F.ring(M, x, y, { max: 13 * T, v: 7, c: [1, 3, 5].map((q) => parseInt(c.substr(q, 2), 16)).join(',') }); F.say(x, y - 58, 'Beep!', c, 40, 12); F.tone(1047, 0.12, 'square', 0.025); return true; } const l = P.rideM && P.rideM.line ? P.rideM.line : null; M.stamp = 1; F.tone(98, 0.5, 'sine', 0.16, 49); F.tone(392, 0.9, 'triangle', 0.05, 784); F.ring(M, x, y, { max: (l && l.i === 5 ? 8.4 : 10.4) * T, who: 'kinan' }); if (l && l.i === 5 && !l.lb) { S.sea = (S.sea || 0) + 1; S.seaT = S.t; } if (l && l.i === 4 && l.la && !l.go && x > LX(4) + midOf(4) - 5 * T) { l.go = 1; F.tone(700, 1, 'triangle', 0.06, 180); } return true; },
    /* a light that begins near the snake's tail wakes its tail, and one that gets as far as its head wakes its head */
    ring(M, q) { const S = M.s, o = S.L[3], X = LX(3); if (!o || o.done || !o.la || q.who !== 'kinan' && q.who !== 'same') return; if (Math.abs(q.x - X - STUB) < 5 * T && q.x < X + 7.6 * T && q.y > ROW[3] * T - 34 && q.y < ROW[3] * T + 30) { S.tail = q.who === 'same' ? 118 : S.stubs > 6 ? 150 : B().easy ? 60 : 44; if (q.who === 'kinan') { S.stubs = (S.stubs || 0) + 1; S.echo = LAG; if (S.stubs === 3) F.soon(4); } F.tone(330, 0.2, 'triangle', 0.07, 520); F.say(X + STUB, ROW[3] * T + 34, 'Hsss?', PALE[3], 40, 11); } if (q.x > X + 7.6 * T && X + LN(3) - q.x < q.max) { S.head = B().easy ? 110 : 66; F.tone(262, 0.2, 'triangle', 0.07, 440); F.say(X + LN(3) - 20, ROW[3] * T - 30, 'Hsss!', PALE[3], 40, 12); } },
    kick() { return true; },
    hall(M) { const S = M.s, x = B().P.x + 5, v = B().seen || [0, B().W]; if (S.ride === 1 || S.ride === 3) return x - (v[0] + (v[1] - v[0]) * 0.4); if (S.e) return LAST - 10 - (v[0] + v[1]) / 2; return null; },
    cam(M) { const S = M.s, P = B().P; if (S.ride === 1 || S.ride === 3) { const u = ((S.k ? S.k.x : P.x) - RX) / RL; return (S.k ? S.k.y - 20 : P.y + P.h) - 150 - (u > 0.2 && u < TOP + 0.03 ? 34 : 0); } if (S.e) return -6; if (S.bal && S.bal.st === 1) return P.y - 120; if (S.on === 5 && !S.L[5].done && P.x > LX(5) + 4 * T && P.x < LX(5) + LN(5) && P.y < 11 * T - P.h) return -5.9 * T; return null; },
    back(M, g, ox, dark) { place(M); wall(M, g, ox, dark); },
    tile: ground,
    mid(M, g, ox) { const S = M.s, P = B().P; lines(M, g, ox); balloon(M, g, ox); if (S.bal && S.bal.st === 1) P.s2bar = 1; if (S.sv > 0.8 && P.onGround) P.slamLand = 2; },
    over(M, g, ox) { const P = B().P; if (P.s2bar === 1) P.s2bar = null; last(M, g, ox); },
    look(M) { const S = M.s, P = B().P; return { s: { j: S.joined, L: S.L.map((o) => (o.la ? 1 : 0) + (o.lb ? 1 : 0) + (o.done ? 1 : 0)).join(''), k: S.k ? [Math.round(S.k.x / T), S.k.n] : 0, ride: S.ride, e: S.e, bal: S.bal ? [S.bal.st, Math.round(S.bal.x), Math.round(S.bal.y)] : 0, et: S.et, g: S.gold ? Math.round(S.gold.x) : 0, on: P.rideM ? (P.rideM.line ? 'l' + P.rideM.line.i : 'back') : '' } }; }
  });
  function S_gold(M, g) { M.s.gold = g; g.y = -999; }
  const coilX = (i) => (COL[i] - 3.5) * T;
  const fling = (P, v) => { P.vy = -v; P.onGround = false; P.rideM = null; P.springy = true; P.cuttable = false; P.coyote = 0; P.stretch = 8; P.slam = null; };
  function scratch(S, i) { if (S.t % 5 === 0) B().AudioSys.noise(0.07, { filter: 'bandpass', freq: 1500 + i * 160 + (S.t % 10) * 60, vol: 0.05 }); }
  function crumb(M, o, x, d) { const y = lineY(M.s, o.i, x); for (let i = 0; i < 9; i++) B().part(x + i % 4, y, { vx: d * (0.3 + i % 3 * 0.4), vy: -1.4 + (i % 4) * 0.4, g: 0.12, life: 26, size: 2, color: HUE[o.i] }); F.tone(240, 0.12, 'triangle', 0.05, 150); }
  /* THE SNAKE sleeps. A light wakes the end that it reaches, and only for a moment: then that end is tired again, and draws back. Its tail is here and its head is over there, and nobody can stamp in two places.
     But whoever stamps by the tail has somebody with him who'll stamp there once more, three beats later: from up on the hat shelf his own light gets as far as the head */
  function snake(M, S, o, mid, LEN) {
    if (S.echo > 0) S.echo--; if (o.la && o.a < STUB) { o.a = Math.min(STUB, o.a + 6); scratch(S, 3); if (o.a >= STUB) crumb(M, o, LX(3) + STUB, 1); return; } if (!o.la) return;
    if (S.tail > 0) { S.tail--; o.a = Math.min(mid, o.a + 6); } else o.a = Math.max(STUB, o.a - 2.6); if (S.head > 0) { S.head--; o.b = Math.min(LEN - mid, o.b + 6); } else o.b = Math.max(0, o.b - 2.6);
    if (S.tail === 1 || S.head === 1) { F.say(S.tail === 1 ? LX(3) + o.a : LX(3) + LEN - o.b, ROW[3] * T - 22, 'yawn', '#dceaff', 40, 10); F.tone(300, 0.5, 'sine', 0.04, 150); }
  }
  /* THE SLIDE is so long that no light gets to its end. So the light has to go down it, too */
  function slideLight(M, S, o, LEN) { o.a = Math.min(LEN, o.a + 5.2); const x = LX(4) + o.a, y = lineY(S, 4, x); if (S.t % 3 === 0) F.paint(M, x, y - 10, 62); if (S.t % 4 === 0) { F.tone(900 - o.a * 1.6, 0.06, 'triangle', 0.04); B().part(x, y - 4, { vx: 1, vy: -1.4, g: 0.1, life: 26, size: 2, color: PALE[4] }); } if (o.a >= LEN - 60 && !o.lb) { o.lb = 1; F.found(M, o.B, null); } if (o.a >= LEN) o.b = LEN - midOf(4); }
  /* the two halves meet: the small person gets one more wheel */
  function join(M, o) {
    const S = M.s, x = LX(o.i) + (o.i === 4 ? LN(4) - 6 : midOf(o.i)), y = lineY(S, o.i, x), b = B(); o.done = 1;  o.la = o.lb = 1; o.pop = 40; S.joined++; [0, 4, 7, 12].forEach((k, i) => b.AudioSys.tone(262 * Math.pow(2, ([0, 2, 4, 5, 7, 9, 11, 12][o.i] + k) / 12), 0.7, { type: 'triangle', vol: 0.06, at: i * 0.06 })); F.ring(M, x, y, { max: 10 * T, v: 4, c: [1, 3, 5].map((k) => parseInt(HUE[o.i].substr(k, 2), 16)).join(',') }); for (let i = 0; i < 16; i++) b.part(x, y, { vx: Math.cos(i * 0.4) * 2.4, vy: Math.sin(i * 0.4) * 2.4 - 1, g: 0.08, life: 34, size: 2, color: i % 2 ? HUE[o.i] : PALE[o.i] }); b.haptic(10);
    if (S.k) { S.k.n = Math.max(S.k.n, 5 + o.i); S.k.grow = 24; } if (S.joined === 7) F.soon(3);
    /* both papers, and the next one, stand in the light, all of them */
    for (const q of [o.A, o.B, S.L[o.i + 1] && S.L[o.i + 1].A]) if (q) F.paint(M, q.x, q.y - 28, 58);
  }
  /* WHAT ONE DOES WITH THEM. The stairs play; the slide goes, and its end throws him off; the ribbon throws him from bow to bow; the balloon takes him up */
  const NOTE = [523, 587, 659, 784, 880];
  function toys(M, S, P, x, ride) {
    const b = B(), I = b.input, i = ride && ride.line ? ride.line.i : -1, done = i >= 0 && ride.line.done;
    if (i === 1 && done) { const n = clamp(Math.floor((x - LX(1)) / LN(1) * 4 + 0.28), 0, 4); if (n !== S.step) { S.step = n; F.tone(NOTE[n], 0.5, 'triangle', 0.09); F.say(x, P.y - 12, '♪', PALE[1], 30, 12); for (let k = 0; k < 4; k++) b.part(x + k * 3 - 5, P.y + 17, { vx: k * 0.4 - 0.6, vy: -1, g: 0.08, life: 20, size: 2, color: HUE[1] }); } }
    { const o = S.L[4], LEN = LN(4), u = (x - LX(4)) / LEN; if (i === 4 && (done || o.go && o.a > (u + 0.04) * LEN) && u > 0.2) {
      S.sv = Math.min(2.7, (S.sv || 0) + 0.1); S.fly = 0; P.x += S.sv; P.face = 1; if (S.t % 2 === 0) b.part(P.x, P.y + 17, { vx: -1.4, vy: -1.2 - S.t % 3 * 0.4, g: 0.1, life: 20, size: 2, color: S.t % 4 ? '#c4f4fc' : '#ffffff' }); if (!S.whee) { S.whee = 1; F.say(P.x + 5, P.y - 16, 'WHEE', '#c4f4fc', 40, 12); F.tone(300, 0.9, 'triangle', 0.07, 1200); }
      if (u > 0.585 && u < 0.64 && S.whee === 1 && S.sv > 1.2) { S.whee = 2; fling(P, 5.6); S.fly = 2.9; F.say(P.x + 5, P.y - 16, 'EEEE', '#ffffff', 40, 13); F.tone(500, 0.4, 'triangle', 0.08, 1300); }
      else if (P.x + 5 > LX(4) + LEN - 7) { S.L[5].la = 1; fling(P, 8.6); S.fly = 1.9; S.sv = 0; F.say(P.x + 5, P.y - 16, 'EEEEE!', '#c4f4fc', 54, 16); b.shake(1.5); }
    } else if (P.onGround) { S.sv = 0; S.whee = 0; if (S.fly && P.vy >= 0) { S.fly = 0; b.dust(x, P.y + 18, 8, 'rgba(196,244,252,.9)'); } } }
    if (S.fly && !P.onGround) { P.x += S.fly; if (S.whee === 2 && P.vx > 1.4) P.x -= P.vx - 1.4; const n = S.L[5], lim = LX(5) + midOf(5) - 9; if (!n.done && P.x > lim) P.x = lim; }
    if (i === 7 && done && (Math.abs(P.vx) > 0.4 || S.air7) && x > LX(7) + 8 && x < LX(7) + LN(7) - 16) { S.bend = { x: x, t: 9 }; fling(P, I.jump ? 8.6 : 6.9); S.bow = (S.bow || 0) + 1; F.tone([392, 494, 587, 784][S.bow % 4], 0.3, 'triangle', 0.09, [784, 988, 1175, 1568][S.bow % 4]); F.say(x, P.y - 10, 'boing', PALE[7], 28, 11); }
    S.air7 = P.onGround ? 0 : 1;
    /* the balloon comes out of the second drawing; whoever takes hold of the string goes up with it. JUMP or DOWN: let go */
    const LEN = LN(6), o = S.L[6], hx = LX(6) + midOf(6) + 15, hy = ROW[6] * T - 22; if (o.b > 0 && !S.bal) S.bal = { x: LX(6) + LEN + 26, y: ROW[7] * T + 4, st: 0, t: 0, vx: 0 }; const q = S.bal; if (!q) return; q.t++;
    if (!q.st) {
      const u = o.done ? 1 : sm(o.b / (LEN - midOf(6))), tx = o.done ? hx : LX(6) + LEN + 26 + (hx - LX(6) - LEN - 26) * u, ty = o.done ? hy : ROW[7] * T + 4 + (hy - ROW[7] * T - 4) * u; q.x += clamp((tx - q.x) * 0.1, -5, 5); q.y += clamp((ty + Math.sin(S.t / 20) * 3 - q.y) * 0.1, -5, 5);
      if (i === 6 && done && x > LX(6) + midOf(6) - 3) { P.x = LX(6) + midOf(6) - 8; P.vx = Math.min(0, P.vx); }
      if (o.done && q.t > 20 && Math.abs(x - q.x) < 21 && P.y < q.y + 26 && P.y + P.h > q.y - 12 && (I.right || !P.onGround) && !P.slam) { q.st = 1; q.t = 0; q.vx = 0; S.x0 = P.x; S.y0 = P.y; F.tone(330, 0.5, 'triangle', 0.09, 660); F.say(x, P.y - 26, 'Hup.', PALE[6], 40, 11); }
    } else {
      const over = q.x > LX(6) + LEN + 6, top = ROW[7] * T - 78; q.vx = clamp((q.vx + ((I.right ? 1 : 0) - (I.left ? 1 : 0)) * 0.11 + (q.y < ROW[7] * T - 20 && q.t > 260 ? 0.05 : 0)) * 0.95, -1.9, 1.9); q.x += q.vx + Math.sin(q.t / 17) * 0.35; if (q.x < LX(6) + 40) { q.x = LX(6) + 40; q.vx = 0.3; } if (q.x > LX(6) + LEN + 52) { q.x = LX(6) + LEN + 52; q.vx = -0.2; } if (q.y > top) q.y -= Math.min(b.easy ? 1.1 : 1.35, q.t * 0.04);
      const e = Math.min(1, q.t / 8); P.x = S.x0 + (q.x - 5 - S.x0) * e; P.y = S.y0 + (q.y - S.y0) * e; P.vx = P.vy = 0; P.onGround = false; P.rideM = null; P.slam = null; if (q.t % 26 === 1) F.chime([72, 76, 79, 76][(q.t / 26 | 0) % 4], 0.4);
      const drop = q.t > 16 && (I.jumpBuf > 0 || I.down); if (drop || over && q.y <= top + 2 && q.t > 90) { q.st = 0; q.t = -40; if (I.jumpBuf > 0) { I.jumpBuf = 0; P.vy = -3; } else P.vy = 0.5; P.vx = q.vx; F.tone(660, 0.3, 'triangle', 0.07, 330); }
    }
  }
  function balloon(M, g, ox) {
    const S = M.s, q = S.bal; if (!q || !F.seen(q.x - 30, 60)) return; const f = S.t >> 3, X = Math.round(q.x - ox - (q.vx || 0) * 5), Y = Math.round(q.y) - 74 + Math.round(Math.sin(S.t / 24) * 2), s = S.L[6].done ? 1 : 0.4 + 0.6 * sm(S.L[6].b / 85);
    cray(g, HUE[6], X, Y + 23 * s, Math.round(q.x - ox), q.y + (q.st ? 4 : 10), 2, f % 3); F.oval(g, F.O, X, Y, 22 * s + 1, 25 * s + 1); F.oval(g, '#c8a0f8', X, Y, 22 * s, 25 * s); F.oval(g, '#d8b8ff', X - 2, Y - 3, 18 * s, 20 * s); loop(g, HUE[6], X, Y, 22 * s, 25 * s, 2, f % 3); cray(g, '#ffffff', X - 11 * s, Y - 9 * s, X - 6 * s, Y - 16 * s, 3); F.poly(g, HUE[6], [[X - 4, Y + 25 * s + 4], [X + 4, Y + 25 * s + 4], [X, Y + 24 * s - 2]]);
  }
  /* WHERE THE OTHERS ARE: Same and the cats keep to the line, hang on to one another under the balloon, and all of them ride */
  const gap = (X) => X > LX(6) + midOf(6) + 2 && X < LX(6) + LN(6), free = (S, X) => S.L[3] && !S.L[3].done && X > LX(3) + 2 * T && X < LX(4) - 7 * T;
  function snap(S, Q) { const g = wayY(S, Q.x); return Q.f > 11.5 * T && g < 11 * T ? Q.f : gap(Q.x) || free(S, Q.x) ? Q.f : Q.g ? g : clamp(Q.f, g - 14, g); }
  function crowd(M) {   /* every frame: where he'd hang or sit */
    const S = M.s, b = B(), P = b.P, Q = M.same; if (!Q || !Q.met) return; const x = P.x + 5, bal = S.bal && S.bal.st === 1, on = S.ride === 1 || S.ride === 3, k = S.k;
    S.hang = clamp((S.hang || 0) + (bal || gap(Q.x) || on ? 0.06 : -0.06), 0, 1); if (S.hang > 0) {
      let tx, ty; if (bal) { tx = x + 1 + Math.sin(S.t / 19) * 4; ty = P.y + P.h + 20; } else if (on) { const l = k.sl || 0, w = long(k.n) / 2, r = 15 - w; tx = k.x - w + Math.cos(l) * r + Math.sin(l) * 19; ty = k.y + Math.sin(l) * r - Math.cos(l) * 19; } else { tx = x - 26; ty = wayY(S, tx); if (gap(tx) || !P.onGround) ty = Math.max(ty, P.y + P.h); }
      if (S.hx == null) { S.hx = Q.x; S.hy = snap(S, Q); } S.hx += clamp(tx - S.hx, -8, 8); S.hy += clamp(ty - S.hy, -8, 8); if (bal && S.hang > 0.9) { S.hx = tx; S.hy = ty; } } else S.hx = null;
    { const w = k ? long(k.n) : 0, still = k && !on && !bal && !S.e && Math.abs(k.v || 0) < 1.6 && !(S.hang > 0), back = k ? k.x - w - 17 : 0; S.off = S.off || 0; const near = still && Math.abs(Q.f - k.y) < 40 && Q.x > back && Q.x < k.x + 16; S.off += clamp((near ? back - Q.x : 0) - S.off, -3, 3);
      if (still) b.pets().forEach((c, i) => { const cx = c.x + 6; if (cx > k.x - w - 8 && cx < k.x + 8 && Math.abs(c.y + 10 - k.y) < 34) { c.x += clamp(k.x - w - 38 - i * 13 - c.x, -7, 7); c.vx = 0; } }); const o3 = S.L[3]; if (!o3.done) b.pets().forEach((c, i) => { const m = LX(3) + STUB - 14 - i * 14; if (c.x > m && c.x < LX(4) - 7 * T) c.x += clamp(m - c.x, -5, 5); }); }
    b.pets().forEach((c, i) => { const cx = c.x + 6, h = wayY(S, cx), X = S.hx == null ? Q.x : S.hx, f = S.hx == null ? Q.f : S.hy; if (bal && S.hang > 0.4) { c.x += clamp(X - 6 + Math.sin(S.t / 19 - (i + 1) * 0.6) * 5 - c.x, -9, 9); c.y += clamp(f + 2 + i * 12 - c.y, -9, 9); } else if (on && S.hang > 0.3) { c.x += clamp((i ? k.x - long(k.n) - 2 - i * 14 : X - 8) - c.x, -9, 9); c.y += clamp((i ? wayY(S, c.x + 6) - 10 : f - 29) - c.y, -9, 9); } else if (c.y + 10 < h + 30 || h > 11 * T) c.y = clamp(c.y, h - 22, h - 10); });
  }
  function place(M) { const S = M.s, Q = M.same; if (!Q || !Q.met || S.raw) return; const P = B().P, by = P.onGround && P.rideM && !P.rideM.back && Math.abs(P.vx) < 0.4 && !(S.hang > 0) && Math.abs(Q.x - P.x - 5) < 15 && Math.abs(Q.f - P.y - P.h) < 12; S.side = clamp((S.side || 0) + (by ? 2 : -2), 0, P.rideM && P.rideM.hat ? 20 : 25); const m = sm(S.hang || 0), f = snap(S, Q); S.raw = [Q.x, Q.f]; if (S.hx != null) { Q.f = f + (S.hy - f) * m; Q.x += (S.hx - Q.x) * m; if (m > 0.9) Q.shx = 0; } else { Q.f = f; if (S.side) { Q.x -= S.side; Q.shx = 0; if (P.rideM && P.rideM.line && P.onGround) Q.f = wayY(S, Q.x); } if (S.off) { Q.x += S.off; Q.shx = 0; if (!free(S, Q.x)) Q.f = clamp(wayY(S, Q.x), Q.f - 30, Q.f + 30); } } }
  /* THE SMALL PERSON: out of the first drawing, and on ahead of him */
  function small1(M, S, P, x) {
    const b = B(); if (!S.k) { const o = S.L[0]; if (o.la && ++S.wake0 > 0 || o.la && (S.wake0 = 1)) { if (S.wake0 > 50) { S.k = { x: LX(0) - 10, y: 12 * T, n: 4, vy: 0, grow: 24, d: 1 }; F.tone(880, 0.12, 'square', 0.03); F.tone(1175, 0.16, 'square', 0.03); F.say(LX(0) - 10, 9 * T, 'Beep!', '#ffffff', 50, 11); F.soon(0, 1, 2); } } return; }
    const k = S.k; if (k.grow > 0) k.grow--; if (S.e) return;
    if (S.ride === 0 || S.ride === 2) {
      let to = x + 54 + long(k.n) * 0.5; for (const o of S.L) if (!o.done) { to = Math.min(to, LX(o.i) - 6); break; } to = Math.min(to, RX - 8); if (k.x < x - 40) to = Math.max(to, Math.min(x + 30, to)); const v = clamp((to - k.x) * 0.1, -2, to - k.x > 170 ? 9 : 4.4); k.v = v; k.x += v; k.rot = (k.rot || 0) + v; const y = wayY(S, k.x - long(k.n) * 0.4); k.y += clamp(y - k.y, -7, 6);
      k.wait = Math.abs(v) < 0.2 ? (k.wait || 0) + 1 : 0; { const o = S.L.find((q) => !q.done); if (o && !o.la && k.wait > 26 && Math.abs(k.x - LX(o.i)) < 40) { k.wait = 0; k.hop = 14; F.say(k.x, k.y - 46, 'Beep!', '#ffffff', 40, 11); F.tone(1047, 0.12, 'square', 0.025); F.ring(M, k.x - 20, k.y, { max: 5 * T, v: 3.4, c: '255,255,255' }); } } if (k.wait % 90 === 40 && !b.lite) k.hop = 14; if (k.hop > 0) k.hop--;
      if (S.joined === N && k.x > RX - 30 && Math.abs(v) < 0.3 && !k.big) { k.big = 1; F.say(k.x - 40, k.y - 46, 'Beep beep!', '#ffffff', 70, 12); F.tone(880, 0.1, 'square', 0.03); F.tone(1175, 0.2, 'square', 0.03); }
      if (k.big && P.onGround && x > k.x - long(k.n) + 6 && x < k.x - 2 && Math.abs(P.y + P.h - k.y) < 16 && !S.rideT) { P.y = k.y - 20 - P.h; P.vy = 0; }
      if (k.big && P.onGround && P.rideM === S.back) { S.rideT = (S.rideT || 0) + 1; if (S.rideT > 16) { S.ride = 1; S.rv = 0; S.rx = RX; F.tone(262, 1.4, 'triangle', 0.08, 1047); b.shake(2); } } else S.rideT = 0;
    } else if (S.ride === 4) {   /* down there, and the golden candle is still up there: he'd do it again */
      k.v = 0; if (S.t % 80 === 1) { k.hop = 14; F.say(k.x - 30, k.y - 50, 'Beep? AGAIN?', '#ffd23c', 66, 12); F.tone(880, 0.1, 'square', 0.03); F.tone(1320, 0.16, 'square', 0.03); } if (k.hop > 0) k.hop--; S.rideT = P.onGround && P.rideM === S.back ? (S.rideT || 0) + 1 : 0; if (S.rideT > 70) { S.ride = 3; S.rv = 0; S.rideT = 0; } else if (P.onGround && P.rideM !== S.back && x > k.x + 10) { S.ride = 2; S.e = 1; S.et = 0; k.big = 0; }
    } else if (S.ride === 3) {   /* backwards, like a truck */
      S.rv = Math.min(6.5, S.rv + 0.12); const x0 = k.x; k.x = Math.max(RX - 8, k.x - S.rv); k.v = -S.rv; const c = k.x - long(k.n) / 2; k.y = c < RX ? ROW[8] * T : wayY(S, Math.min(c, END)); k.sl = Math.atan((wayY(S, Math.min(END + 20, Math.max(RX, c + 14))) - wayY(S, Math.min(END + 20, Math.max(RX, c - 14)))) / 28); if (P.rideM !== S.back) P.x += k.x - x0; P.x = clamp(P.x, k.x - long(k.n) + 30, k.x - 26); if (S.t % 24 === 0) { F.say(k.x - 30, k.y - 50, 'Beep.', '#ffffff', 22, 11); F.tone(988, 0.16, 'square', 0.025); } if (k.x <= RX - 8) { S.ride = 1; S.rv = 0; F.tone(262, 1.4, 'triangle', 0.08, 1047); }
    } else {
      S.rv = Math.min(b.easy ? 2.9 : 3.5, S.rv + 0.06); const x0 = k.x; k.x += S.rv; k.v = S.rv; k.rot += S.rv; S.rx = Math.max(S.rx, Math.min(END, k.x + 70)); const c = k.x - long(k.n) / 2, y = c > RX ? wayY(S, Math.min(c, END)) : ROW[8] * T; k.y = c < RX ? ROW[8] * T : y; k.sl = Math.atan((wayY(S, Math.min(END + 20, Math.max(RX, c + 14))) - wayY(S, Math.min(END + 20, Math.max(RX, c - 14)))) / 28);
      if (P.rideM !== S.back) { P.x += k.x - x0; } P.x = clamp(P.x, k.x - long(k.n) + 30, k.x - 26); if (S.t % 3 === 0) for (let i = 0; i < 2; i++) b.part(k.x + 40, wayY(S, k.x + 40) + i * 8, { vx: 1, vy: -2 + i, g: 0.1, life: 30, size: 2, color: HUE[(S.t / 3 + i * 4 | 0) % 8] });
      if (S.t % 28 === 0 && k.x > RX) F.ring(M, k.x, k.y, { max: 11 * T, v: 6, c: [1, 3, 5].map((q) => parseInt(HUE[(S.t / 28 | 0) % 8].substr(q, 2), 16)).join(','), who: 'song' });
      if (S.t % 7 === 0) F.chime([67, 64, 67, 64, 69, 67, 64, 65, 62, 65, 62, 67, 65, 62, 67, 64, 67, 64, 69, 67, 72][(S.nn = (S.nn || 0) + 1) % 21], 0.8);
      if (k.x > END + 48) { k.sl = 0; k.y = 12 * T; F.ring(M, LAST, 9 * T, { max: 16 * T, v: 4, c: '255,240,200' }); if (S.gold && !S.gold.got && (S.agn = (S.agn || 0) + 1) < 4) S.ride = 4; else { S.ride = 2; S.e = 1; S.et = 0; k.big = 0; } }
    }
  }
  /* AND THEN: he rolls into the last drawing, and puts a hand up */
  function finish(M, S, P) {
    const k = S.k, b = B(); S.et++; const t = S.et; if (S.e === 1) {
      P.x = Math.min(P.x, LAST - 92); if (P.x < LAST - 92 && P.onGround) P.x = Math.min(LAST - 92, P.x + 2.4); const tx = LAST + 8 + long(12) / 2, ty = 139; if (t < 70) { k.x += clamp((LAST - 40 - k.x) * 0.12, -4, 4); k.rot += 2; } else { const u = sm((t - 70) / 50); k.in = u; if (k.x0 == null) { k.x0 = k.x; F.tone(660, 0.5, 'triangle', 0.06, 990); } k.x = k.x0 + (tx - k.x0) * u; k.y = 12 * T + (ty - 12 * T) * u - Math.sin(u * 3.14) * 26; }
      if (t > 140 && !M.cq.length && !b.line()) { S.e = 2; S.et = 0; k.up = 1; F.tone(523, 0.3, 'triangle', 0.05); }
    } else if (S.e === 2) {
      P.x = LAST - 96; P.vx = 0; P.face = 1; if (M.same) M.same.hide = t < 356 ? 1 : 0; b.input.jumpBuf = 0; S.dim = sm(t / 90) * (1 - sm((t - 310) / 50)); if (t === 60) { S.hand = 1; F.tone(587, 0.3, 'triangle', 0.05); } if (t === 60 + 81) { S.hand2 = 1; F.tone(659, 0.3, 'triangle', 0.05); if (M.same) M.same.heart = 50; }
      if (t === 310) F.tone(262, 1.6, 'triangle', 0.05, 392); if (t > 362) { S.e = 3; S.hand = S.hand2 = 0; }
    }
  }

  const PAINT = ['#454a94', '#5a4798', '#7a4486', '#8a4a6c', '#4a5a9c', '#2f6690', '#3a5a94', '#5c4a98'], tint = (x, v) => { const p = clamp(x / T / 26.4, 0, 7.98), i = Math.floor(p), c = F.mix(PAINT[i], PAINT[Math.min(7, i + 1)], p - i); return v === 0 ? c : v === 1 ? F.mix(c, '#ffffff', 0.06) : v === 2 ? F.mix(c, '#10143c', 0.1) : v === 3 ? F.mix(c, '#ffffff', 0.16) : F.mix(c, '#10143c', 0.36); };
  /* ---- THE WALL: boards, snow on top, and along the bottom a row of hooks, with a number over each. There's something on all of them but one ---- */
  function wall(M, g, ox, dark) {
    const W0 = B().W, top = -7 * T, a = Math.max(ox, -20), z = ox + W0, cy = Math.round(B().camY), y1 = cy + B().H + 4; for (let c = Math.floor(a / 22) - 1; c * 22 < z; c++) { const x = c * 22 - ox, v = hash(c, 3) % 3, t = top + Math.round(3 * Math.sin(c * 1.7)); R(g, dark ? ['#0b102a', '#0c122e', '#0a0f28'][v] : tint(x + ox, v), x, t, 22, 12 * T - t); R(g, dark ? '#080c20' : tint(x + ox, 4), x + 20, t, 2, 12 * T - t); R(g, dark ? '#101738' : tint(x + ox, 3), x, t, 1, 12 * T - t); if (!dark) for (let i = 0; i < 5; i++) { const y = t + 14 + hash(c, i + 9) % 280; R(g, '#3a3f82', x + 4 + hash(c, i) % 11, y, 1, 14); } }
    for (const y of [-5 * T, 4.4 * T]) { R(g, dark ? '#0e1536' : '#5a60ac', 0, y, W0, 5); R(g, dark ? '#172048' : '#7a82cc', 0, y, W0, 1); R(g, dark ? '#070a1c' : '#30346e', 0, y + 5, W0, 2); }
    for (let q = Math.floor(ox / 2) * 2; q < z; q += 2) { const y = top - 4 + Math.round(2 * Math.sin(q / 19) + Math.sin(q / 7)), n = 11 + Math.round(3 * Math.sin(q / 13)); R(g, dark ? '#141d44' : F.SNOW[2], q - ox, y, 2, n); R(g, dark ? '#1c2852' : F.SNOW[0], q - ox, y, 2, dark ? 1 : n - 5); }
    /* fairy lights */
    for (let q = Math.floor(ox / 13); q * 13 < z; q++) { const x = q * 13 - ox, y = top + 20 + Math.round(9 * Math.abs(Math.sin(q * 13 / 90))); R(g, dark ? '#172048' : '#2a2e60', x, y - 2, 13, 1); R(g, dark ? '#1c2852' : HUE[((q % 8) + 8) % 8], x + 4, y - 1, 3, 4); if (!dark && !B().lite && (q + (B().frame >> 4)) % 3) B().glowDisc(x + 5, y + 1, 8, HUE[((q % 8) + 8) % 8], 0.35); }
    /* the hooks: 20 at the beginning, 1 at the end */
    for (let i = 0; i < 20; i++) { const X = HOOK(i), x = Math.round(X - ox), y = Math.round(HOOKY(X)); if (x < -30 || x > W0 + 30) continue; R(g, dark ? '#101738' : '#c89868', x - 13, y, 26, 5); R(g, dark ? '#1c2852' : '#f0c890', x - 13, y, 26, 1); R(g, dark ? '#1c2852' : '#8494bc', x - 1, y + 4, 2, 5); R(g, dark ? '#1c2852' : '#8494bc', x - 1, y + 8, 5, 2); if (!dark) { R(g, '#fff6e0', x - 6, y - 11, 12, 9); F.text(g, String(20 - i), x, y - 6, '#2a3478', 7, false); } else R(g, '#121a3c', x - 6, y - 11, 12, 9); if (i < 19) { const p = coat(i); g.drawImage(dark ? F.night('coat' + i % 7, p) : p, x - 13, y + 5); } }
  }
  /* the ground: painted boards, and their colour changes as slowly as the wall's does */
  function ground(M, g, t, tx, ty, sx, sy) { if (t !== 1 || ty < 12) return false; const x = tx * T, c = F.mix(tint(x + 8, 0), '#4a9aa4', 0.3), d = ty - 12, e = Math.min(0.8, d * 0.16); R(g, F.mix(c, '#10143c', 0.3 + e * 0.8), sx, sy, T, T); for (let k = 0; k < 2; k++) for (let q = -1; q < 2; q++) { const X = Math.max(0, q * 16 + (k + ty) % 2 * 8), X1 = Math.min(T, q * 16 + (k + ty) % 2 * 8 + 15); if (X1 <= X) continue; R(g, F.mix(c, '#10143c', e), sx + X, sy + k * 8 + 1, X1 - X, 7); R(g, F.mix(F.mix(c, '#ffffff', 0.25), '#10143c', e), sx + X, sy + k * 8 + 1, X1 - X, 1); } if (d === 0) F.cap(g, sx, sy, tx, false, false); return true; }
  const HOOK = (i) => (i === 19 ? LAST - 104 : (4 + i * 11.7) * T);
  /* where the way is high up, the hooks go up with it */
  const HOOKY = (x) => { const i = at(x); if (i < 0) return 12 * T - 62; const a = ROW[Math.min(i, N)] * T, b = ROW[Math.min(i + 1, N)] * T, u = i >= N ? 0 : clamp((x - LX(i)) / LN(i), 0, 1); return x > RX + 6 * T ? 12 * T - 62 : Math.min(12 * T - 62, Math.max(a, b) * (u > 0 && u < 1 ? 1 : 0) + (u > 0 && u < 1 ? 0 : u ? b : a) + (i === 5 || i === 7 || i === 3 ? 50 : 34)); };
  const coat = (i) => F.pic('coat' + i % 7, 24, 40, (g) => { const c = HUE[[0, 4, 2, 6, 3, 1, 7][i % 7]], d = F.mix(c, '#2a1c50', 0.4), l = F.mix(c, '#ffffff', 0.4); F.poly(g, c, [[8, 2], [16, 2], [21, 8], [20, 21], [4, 21], [3, 8]]); R(g, l, 5, 7, 2, 13); R(g, d, 17, 8, 3, 13); R(g, d, 4, 19, 16, 2); R(g, '#fff6e0', 11, 4, 2, 16); F.oval(g, '#fff6e0', 12, 3, 6, 2); F.disc(g, HUE[(i * 3 + 4) % 8], 3, 23, 2.4); F.disc(g, HUE[(i * 3 + 4) % 8], 21, 23, 2.4); if (i % 7 !== 3) { for (const x of [6, 13]) { R(g, '#8a3c50', x, 31, 5, 6); R(g, '#c86478', x, 31, 1, 6); R(g, '#5a2438', x, 37, 6, 2); } } });

  /* ---- THE LINES, always seen: wax that glows a little ---- */
  function wax(g, i, X, y, x, th) { const h = hash(x, i + 50) % 7, h2 = hash(x >> 1, i + 5) % 5; R(g, HUE[i], X, y + (h2 ? 0 : 1), 2, th - (h === 1 ? 2 : 0)); if (h > 3) R(g, PALE[i], X, y + 1 + (h - 4), 2, 1); if (h === 2) R(g, '#2a3478', X, y + th - 2, 1, 1); }
  function lines(M, g, ox) {
    const S = M.s, b = B(), z = ox + b.W;
    for (const o of S.L) { const x0 = LX(o.i), pts = (f, t) => { for (let x = Math.max(f, ox - 2) & ~1; x < Math.min(t, z); x += 2) { if (o.i === 2 && Math.abs(x - x0 - 0.53 * LN(2)) < 15) continue; let y = lineY(S, o.i, x); wax(g, o.i, x - ox, Math.round(y) - (o.pop > 0 ? Math.round(Math.sin((x - x0) / 9 + o.pop / 2) * o.pop / 12) : 0), x, o.i === 3 ? 9 : o.i === 5 ? 12 : 6); if (o.i === 5 && (x >> 1) % 9 === 0) R(g, '#ffffff', x - ox, y - 1, 6, 2); if (o.i === 3 && (x >> 1) % 8 < 2) R(g, '#2c8a48', x - ox, y + 2, 2, 5); if (o.i === 4 && (x >> 1) % 6 === ((S.t >> 2) % 6)) R(g, '#ffffff', x - ox, y + 1, 4, 1); } };
      const LEN = LN(o.i), stub = o.i === 3 ? STUB : midOf(o.i); if (x0 > z || x0 + LEN + 20 < ox) continue; if (o.i === 5) anchor(S, g, ox); if (o.i === 3) sleepy(M, S, o, g, ox); pts(x0, x0 + Math.min(o.a, o.i === 6 ? midOf(6) : o.a)); if (o.i !== 6) pts(x0 + LEN - o.b, x0 + LEN);
      if (o.i === 2 && (o.a > 60 || o.b > 60)) { const X = x0 + 0.53 * LEN - ox, y = ROW[2] * T, h = o.done ? 14 + (S.coil || 0) * 3 + Math.sin(S.t / 9) * 2 : 8; for (let k = 0; k < 90; k++) { const u = k / 90, a = u * 26; R(g, k % 7 ? HUE[2] : PALE[2], X + Math.cos(a) * 11, y + 6 - u * h + Math.sin(a) * 2, 2, 2); } }
      /* where it ran out: a stump of crayon lies there */
      if (!o.done && o.a >= stub && !o.go && o.i !== 3) { const x = x0 + o.a - ox, y = lineY(S, o.i, x0 + o.a - 2); g.save(); g.translate(x - 2, y - 3); g.rotate(0.2); R(g, O, -9, -4, 13, 7); R(g, HUE[o.i], -8, -3, 9, 5); R(g, PALE[o.i], -8, -3, 9, 1); R(g, '#fff6e0', -5, -3, 2, 5); g.restore(); b.glowDisc(Math.round(x), Math.round(y), 13, HUE[o.i], 0.35 + 0.15 * Math.sin(S.t / 9)); } }
    /* all eight at once */
    if (S.ride) for (let x = Math.max(RX, ox - 2) & ~1; x < Math.min(S.rx, z); x += 2) { const y = rainY((x - RX) / RL), n = 3; for (let i = 0; i < 8; i++) { if (S.rx - x < i * 5) continue; wax(g, i, x - ox, Math.round(y + i * n), x, n + 1); } }
    /* scribbled springs on the ground */
    for (let i = 1; i <= N; i++) { const X = coilX(i) - ox; if (X < -20 || X > b.W + 20) continue; const q = S.pop && S.pop.i === i ? S.pop.t * 2.4 : 0, h = 9 + q + Math.sin(S.t / 12 + i); for (let k = 0; k < 70; k++) { const u = k / 70, a = u * 20; R(g, k % 6 ? '#e8ecff' : '#9aa4d8', X + Math.cos(a) * (10 - u * 2), 12 * T - 3 - u * h + Math.sin(a) * 1.6, 2, 1); } }
    if (S.k) person(M, S, g, ox);
  }
  /* the snake's two ends: a tail that curls, a head that looks for it, and which of the two is asleep; and three small lamps that count to Same's stamp */
  function sleepy(M, S, o, g, ox) {
    const X = LX(3), t = S.t, B0 = B(), LEN = LN(3), hx = Math.round(X + LEN - o.b - ox), hy = Math.round(lineY(S, 3, X + LEN - o.b)), tx = Math.round(X + o.a - ox), ty = Math.round(lineY(S, 3, X + o.a)), aw = S.head > 0;
    /* the shelf for hats */
    { const x = X + HAT[0] * T - ox, w = (HAT[1] - HAT[0]) * T, y = (ROW[3] - 3) * T, on = F.lit(X + 9.7 * T, y - 6) || F.lit(X + 9.7 * T, y + 20), c = on ? ['#c89868', '#f0c890', '#8a5c3c'] : ['#2c3664', '#4c5c9c', '#1a2248']; R(g, O, x - 1, y - 1, w + 2, 8); R(g, c[0], x, y, w, 6); R(g, c[1], x, y, w, 2); for (const q of [8, w - 11]) { R(g, c[2], x + q, y + 6, 3, 9); R(g, c[2], x + q - 3, y + 6, 9, 2); } if (on) { F.oval(g, '#e8605a', x + w - 12, y - 4, 7, 4); F.disc(g, '#ffffff', x + w - 12, y - 9, 2.4); R(g, '#fff6e0', x + w - 19, y - 3, 14, 3); } }
    if (o.done || o.all || !o.la) return;
    if (o.b > 0 || o.lb || F.lit(X + LEN + 26, ROW[4] * T - 50)) { F.oval(g, O, hx - 7, hy + 1, 13, 10); F.oval(g, HUE[3], hx - 7, hy + 1, 12, 9); F.oval(g, PALE[3], hx - 9, hy - 3, 7, 3); for (const e of [-6, 3]) if (aw) { F.disc(g, '#ffffff', hx - 7 + e, hy - 5, 3.4); R(g, '#2a3478', hx - 9 + e, hy - 6, 2, 3); } else R(g, '#2a3478', hx - 9 + e, hy - 3, 5, 1); if (aw && t % 30 < 16) { cray(g, HUE[0], hx - 19, hy + 2, hx - 27, hy + 3, 1); R(g, HUE[0], hx - 29, hy + 1, 2, 1); R(g, HUE[0], hx - 29, hy + 4, 2, 1); } if (!aw) zz(g, hx - 4, hy - 14, t); }
    if (o.a >= STUB - 2) { const up = S.tail > 0 ? Math.sin(t / 3) * 3 : 0; for (let i = 0; i < 9; i++) R(g, i % 4 ? HUE[3] : '#2c8a48', tx + i, ty - i * i / 10 + up * i / 9, 2, Math.max(2, 7 - i * 0.6)); if (!(S.tail > 0)) zz(g, tx + 6, ty - 14, t + 40); if (S.stubs > 0 && !(S.tail > 0) || !S.stubs) B0.glowDisc(tx - 4, ty, 13, HUE[3], 0.3 + 0.15 * Math.sin(t / 9)); }
    if (S.echo > 0) for (let i = 0; i < 3; i++) { const x = X + STUB - ox - 24 + i * 9; F.disc(g, O, x, ROW[3] * T - 40, 3.8); F.disc(g, LAG - S.echo > i * 27 ? '#8fe8ff' : '#33407a', x, ROW[3] * T - 40, 2.6); }
  }
  const zz = (g, x, y, t) => { const u = (t % 100) / 100; g.globalAlpha = 1 - u; F.text(g, u < 0.5 ? 'z' : 'Z', x + u * 10, y - u * 16, '#dceaff', 9 + u * 4, false); g.globalAlpha = 1; };
  /* the boat in the drawing drops its anchor: a rope comes down to the shelf, and from there the sea goes on */
  function anchor(S, g, ox) { if (!(S.rope > 0)) return; const x = LX(5) + LN(5) + 4 - ox, y0 = SEA + 2, y1 = y0 + (ROW[6] * T - y0 - 4) * S.rope; for (let y = y0; y < y1; y += 2) R(g, (y >> 2) % 3 ? HUE[5] : PALE[5], x + Math.sin(y / 9 + S.t / 20) * 1.6, y, 3, 2); R(g, HUE[5], x, y1 - 9, 3, 9); R(g, HUE[5], x - 4, y1 - 7, 11, 2); for (let i = -6; i <= 6; i++) R(g, HUE[5], x + 1 + i, y1 - 1 - Math.round(i * i / 9), 2, 3); F.disc(g, PALE[5], x + 1, y1 - 10, 2); }
  function person(M, S, g, ox) {
    const k = S.k, v = (S.t >> 3) % 3, c = roverPic(k.n, v, 1, k.up), s = k.in ? 1 - 0.28 * k.in : k.grow > 0 ? 1 + 0.12 * Math.sin(k.grow / 24 * 9.4) : 1, w = long(k.n), X = Math.round(k.x - w / 2 - ox), Y = Math.round(k.y - (k.hop > 0 ? Math.sin(k.hop / 14 * 3.14) * 7 : 0)); if (!F.seen(k.x - w - 30, w + 60)) return;
    { const u = (k.x - LX(6) - midOf(6)) / (LN(6) - midOf(6)); if (S.L[6].done && u > 0.05 && u < 1.25) { const h = 34 * Math.min(1, u * 6) * Math.min(1, (1.25 - u) * 8); for (const d of [-1, 1]) { const bx = X + d * w * 0.36 + Math.sin(S.t / 13 + d) * 2; cray(g, '#fff2a8', X + d * w * 0.4, Y - 18, bx, Y - 20 - h, 1); F.oval(g, F.O, bx, Y - 27 - h, 9, 10); F.oval(g, d < 0 ? HUE[7] : HUE[4], bx, Y - 27 - h, 8, 9); R(g, '#ffffff', bx - 4, Y - 32 - h, 2, 4); } } }
    if (S.e < 1 || S.dim > 0) B().glowDisc(X, Y - 14, 26 + w / 4, 'rgba(255,250,230,.5)', 0.35); g.save(); g.translate(X, Y); if (k.sl) g.rotate(k.sl); g.scale(s, s * (1 + 0.03 * Math.sin(S.t / 7))); g.drawImage(c, -w / 2 - 6, -45); g.restore();
  }
  /* the end: the light goes. Three hands are up, and nobody says anything */
  function last(M, g, ox) {
    const S = M.s, b = B(), P = b.P, Q = M.same, cy = Math.round(b.camY); if (!S.L[0].la && P.onGround && P.x > 5 * T && P.x < 12 * T && M.idle > 30) F.keyTag(g, P.x + 5 - ox, P.y - 26, 'then ▼', 'JUMP');
    if (S.k && S.k.big && !S.ride && P.onGround && P.rideM !== S.back) { const x = S.k.x - long(S.k.n) / 2 - ox, y = S.k.y - 44 + Math.round(Math.sin(S.t / 8) * 3); F.poly(g, O, [[x - 8, y - 1], [x + 8, y - 1], [x, y + 9]]); F.poly(g, '#ffffff', [[x - 6, y], [x + 6, y], [x, y + 7]]); }
    if (S.ride === 4 && P.rideM !== S.back) { const x = S.k.x - long(S.k.n) / 2 - ox, y = S.k.y - 34 + Math.round(Math.sin(S.t / 8) * 3); F.poly(g, O, [[x - 8, y - 1], [x + 8, y - 1], [x, y + 9]]); F.poly(g, '#ffd23c', [[x - 6, y], [x + 6, y], [x, y + 7]]); }
    if (S.on === 5 && !S.L[5].lb && S.sea > 1 && P.onGround && P.y + P.h < 6.1 * T) F.keyTag(g, P.x + 5 - ox, P.y - 26, 'NOW ▼', 'JUMP');
    if (S.stubs > 3 && !S.L[3].done && !S.L[3].all && S.echo > 0 && P.rideM && P.rideM.line) { const x = LX(3) + 9.7 * T - ox, y = (ROW[3] - 3) * T - 22 + Math.round(Math.sin(S.t / 7) * 3); F.poly(g, O, [[x - 8, y - 1], [x + 8, y - 1], [x, y + 9]]); F.poly(g, PALE[3], [[x - 6, y], [x + 6, y], [x, y + 7]]); }
    if (S.dim > 0) {
      g.globalAlpha = 0.62 * S.dim; R(g, '#04061a', 0, cy - b.VT - 4, b.W, b.H + b.VT + 8); g.globalAlpha = 1; b.glowDisc(Math.round(LAST + 8 - ox), 116, 96, 'rgba(255,240,200,.6)', 0.4 * S.dim); const c = F.pic('lastlit', 132, 92, F.FIND.drlast.art, true); g.globalAlpha = S.dim; g.drawImage(c, Math.round(LAST + 8 - ox - 66), 160 - 92); g.globalAlpha = 1;
      b.glowDisc(Math.round(P.x + 5 - ox), Math.round(P.y + 8), 40, 'rgba(255,226,170,.55)', 0.5 * S.dim); person(M, S, g, ox); }
if (S.e === 2) { const n = sm(S.et / 44) * (1 - sm((S.et - 320) / 36)); if (Q) sameUp(g, P.x + 5 - 22 - 26 * n, Q.f, ox, S.et, 0.62 + 0.5 * n); handUp(g, P, ox, S.et, 0.32 + 0.3 * n); }
  }
  /* one hand up. For this one picture he is the Kinan of the big scenes: a shoulder, an elbow, an open hand; and so is Same */
  function hand5(p, x, y, r, c, w) { for (let i = 0; i < 4; i++) { const a = -1.57 + (i - 1.5) * 0.36 + w; p.limb(c, [[x, y], [x + Math.cos(a) * r * 1.9, y + Math.sin(a) * r * 1.9]], r * 0.62, 1); } p.limb(c, [[x, y], [x - r * 1.5, y - r * 0.5]], r * 0.62, 1); p.oval(c, x, y, r, r, 0); }
  function handUp(g, P, ox, t, BK) {
    const C = F.cast, u = sm((t - 60) / 16), x = Math.round(P.x + 5 - ox), y = Math.round(P.y + P.h), hx = 13 + 8 * u, hy = -18 - 26 * u, w = Math.sin(t / 16) * 0.1 * u; F.oval(g, 'rgba(20,20,60,.35)', x, y + 1, 9, 2);
    C.on(g, x, y, BK, (p) => { C.kinan(p, { t: t, a: 0.55, b: 0.35, lx: 0.5, ly: -0.6, smile: 0.7 * u, up: u, hL: [-13, -17], tied: 1, hR: [hx, hy] }); if (u > 0.4) { const v = sm((u - 0.4) / 0.6), X = 24 + 4 * v + w * 9, Y = -46 - 18 * v; p.limb(C.RED[0], [[22, -44], [X, Y]], [9, 7.6], 1); p.limb(C.RED[2], [[20.4, -45], [X - 2, Y + 2]], 1.6); p.limb(C.GOLD, [[X - 3, Y - 0.4], [X + 3, Y - 0.4]], 2.6, 1); hand5(p, X + 0.5, Y - 5.4, 4.2, C.SK[0], w); } });
  }
  function sameUp(g, X, f, ox, t, BS) {
    const C = F.cast, u = sm((t - 141) / 14), x = Math.round(X - ox), y = Math.round(f), w = Math.sin(t / 13) * 0.12; F.oval(g, 'rgba(20,20,60,.35)', x, y + 1, 12, 2);
    C.on(g, x, y, BS, (p) => { C.same(p, { f: 1, t: t, lx: 0.8, ly: -0.7, wide: 1 }); const e = [21, -17 - 2 * u], h = [21 + 2 * u, -12 - 22 * u]; p.limb('#8b98ac', [[15, -14], e, h], 3.4, 1); p.limb('#dfe6f0', [[15, -14.8], [e[0] - 0.8, e[1]], [h[0] - 0.8, h[1]]], 1.1); p.oval('#f08a3a', e[0], e[1], 2.2, 2.2, 1); if (u > 0.4) hand5(p, h[0], h[1] - 2, 3, '#f08a3a', w); });
  }
  /* small candles: along the way, and up where only what the line does with him brings him: over the snake's humps, behind the slide's end, round the balloon, over the ribbon's bows, over the rainbow */
  const C = [[6, 11]], px = (x, y) => C.push([Math.round(x / T - 0.25), Math.round(y / T)]); for (const i of [0, 1]) { const a = COL[i]; C.push([a + 3, Math.round((ROW[i] * 3 + ROW[i + 1]) / 4) - 3], [a + 8, Math.round((ROW[i] + ROW[i + 1] * 3) / 4) - 3]); }
  for (const h of [70, 104, 150]) px(LX(2) + LN(2) * 0.53, ROW[2] * T - h);   /* over the spring: one for every bounce */
  px(LX(3) + (HAT[0] + 0.8) * T, (ROW[3] - 4) * T); for (const d of [2.4, 13, 16]) px(LX(3) + d * T, ROW[3] * T - 60 - (d > 3 ? 14 : 0));
  for (const u of [0.63, 0.69, 0.75]) px(LX(4) + LN(4) * u, ROW[4] * T + (ROW[5] - ROW[4]) * T * 0.5 - 40 + (u - 0.63) * 180);   /* over the bump in the slide */
  for (const [d, h] of [[50, 56], [98, 79], [122, 74]]) px(LX(4) + LN(4) + d, ROW[5] * T - 18 - h);
  px(LX(5) + 10 * T, ROW[6] * T - 62);
  for (const [d, h] of [[4, 40], [52, 74], [6, 108], [58, 142]]) px(LX(6) + midOf(6) + d, ROW[6] * T - 26 - h);
  for (const u of [0.5, 0.83]) px(LX(7) + LN(7) * u - 4, ROW[7] * T + (ROW[8] - ROW[7]) * T * u - 78);
  for (const u of [0.1, 0.13, 0.16, 0.62, 0.65, 0.68, 0.8]) px(RX + u * RL, rainY(u) - 72);
  KinanLevels.register({
    id: 'lab-w20-secret', world: 0, name: 'THE DRAWINGS', theme: 500, up: UP, song: 'space',
    spawn: { col: 3, row: 11 },
    areas: [{
      id: 'moon', name: 'THE DRAWINGS', cols: W, heights: Array(W).fill(192),
      candles: C, tiles: {}, goldenCandle: { col: 262, row: 5 },
      moon: {
        cues: CUES, len: LAST / T + 11, hue: 'rose', same: 1,
        shelves: ROW.slice(1).map((r, i) => [COL[i + 1] - 7, r, COL[i + 1] - 1 + (i === 7 ? 3 : 0), 'gutter']),
        finds: [['drlast', LAST / T, 9]], hints: []
      },
      talk: talk,
      goal: { col: Math.round(LAST / T) + 7, row: 11 }
    }]
  });
})();
