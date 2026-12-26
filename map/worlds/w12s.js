/* World 12: THE BAHAMAS (docs/BAHAMAS.md). The real islands, a little closer together than they are: one round trip by sloop. Nassau, the reef of Andros,
   the pigs of Exuma, the flamingos far down on Inagua, up the Atlantic side to the candy-stripe light of Hope Town, the boat builders of Man-O-War Cay,
   the old wreck, Bimini (the secret), the Glass Window of Eleuthera, the sandbars, and the blue hole of Long Island.
   On the water Kinan sails (map/engine.js "sail"). The same file for both looks; looks/maps/12.js only dresses it. */
(function (K) {
  const { px, shadow, hash } = K, O = '#1b1220', P = K.P, A = K.A, TAU = Math.PI * 2;
  /* ---------- small tools: whole pixels only ---------- */
  const row = (c, a, b, y) => { a = Math.round(a); b = Math.round(b); if (b > a) px(c, a, y, b - a, 1); };
  const cut = (c, pts, edge) => {
    let a = 1e9, b = -1e9; for (const p of pts) { a = Math.min(a, p[1]); b = Math.max(b, p[1]); }
    for (let y = Math.round(a); y < Math.round(b); y++) { const xs = [], Y = y + 0.5; for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; if ((p[1] <= Y) !== (q[1] <= Y)) xs.push(p[0] + (Y - p[1]) * (q[0] - p[0]) / (q[1] - p[1])); } xs.sort((m, n) => m - n); for (let i = 0; i + 1 < xs.length; i += 2) row(typeof c === 'string' ? c : c(y), xs[i], xs[i + 1], y); }
    if (edge !== 0) for (let i = 0; i < pts.length; i++) seg(edge || O, pts[i], pts[(i + 1) % pts.length]);
  };
  const seg = (c, p, q, w) => { const n = Math.max(1, Math.round(Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])))); for (let i = 0; i <= n; i++) px(c, Math.round(p[0] + (q[0] - p[0]) * i / n), Math.round(p[1] + (q[1] - p[1]) * i / n), w || 1, w || 1); };
  const oval = (c, X, Y, a, b, edge) => { for (let pass = edge ? 0 : 1; pass < 2; pass++) for (let y = -b - (pass ? 0 : 1); y <= b + (pass ? 0 : 1); y++) { const r = pass ? b + 0.3 : b + 1.3, w = (pass ? a : a + 1) * Math.sqrt(Math.max(0, 1 - (y / r) * (y / r))); if (w > 0) row(pass ? c : edge, X - w, X + w, Math.round(Y + y)); } };
  const card = (c, X, Y, w, h, hi, lo) => { px(O, X - 1, Y - 1, w + 2, h + 2); px(c, X, Y, w, h); if (hi) px(hi, X + w - 1, Y, 1, h); if (lo) px(lo, X, Y, Math.max(1, w >> 2), h); };
  const art = (rows, X, Y, pal, flip) => { for (let j = 0; j < rows.length; j++) { const r = rows[j]; for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (!c) continue; let n = 1; while (i + n < r.length && r[i + n] === r[i]) n++; px(c, flip ? X + r.length - i - n : X + i, Y + j, n, 1); i += n - 1; } } };
  /* along a line of points: where he is after u (0..1) */
  const LEN = new Map(), on = (pts, u) => { let L = LEN.get(pts); if (!L) { L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); LEN.set(pts, L); } const d = u * L[L.length - 1]; let i = 1; while (i < pts.length - 1 && L[i] < d) i++; const q = (d - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]), a = pts[i - 1], b = pts[i]; return [a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, b[0] < a[0] ? -1 : 1]; };

  /* ---------- the islands: chains of round spots [x, y, how wide] ---------- */
  const ISLES = [
    [[92, 116, 15], [150, 98, 20], [216, 98, 21], [272, 108, 15], [300, 116, 8]],                                    /* Grand Bahama */
    [[386, 88, 9], [420, 98, 17], [462, 118, 24], [496, 148, 25], [508, 180, 18], [508, 196, 11]],                    /* Great Abaco */
    [[526, 74, 17], [556, 82, 20], [580, 94, 12]],                                                                   /* Man-O-War Cay */
    [[642, 132, 21], [652, 160, 20], [648, 184, 11]],                                                                /* Elbow Cay */
    [[62, 238, 10], [72, 262, 17], [70, 290, 13]],                                                                   /* Bimini */
    [[250, 186, 13], [268, 190, 8]],                                                                                 /* the islet by the wreck */
    [[190, 302, 22], [178, 344, 42], [192, 396, 50], [206, 452, 44], [214, 500, 28], [224, 528, 12]],                 /* Andros */
    [[300, 400, 15], [312, 408, 10]],                                                                                /* the cay on the edge of the reef */
    [[372, 298, 19], [408, 290, 27], [448, 294, 23], [474, 300, 11]],                                                /* New Providence: Nassau */
    [[396, 249, 6], [428, 246, 8], [452, 250, 6]],                                                                   /* the cay across the harbour */
    [[598, 238, 11], [622, 246, 13], [646, 256, 12], [672, 276, 14], [688, 312, 14], [682, 352, 13], [692, 384, 15], [712, 404, 9]],   /* Eleuthera */
    [[466, 388, 11]], [[486, 404, 9]], [[506, 432, 20], [534, 438, 22], [556, 442, 13]], [[574, 468, 9]], [[590, 484, 9]],            /* the Exuma cays */
    [[626, 514, 13], [664, 536, 20], [706, 556, 19], [738, 574, 10]],                                                /* Great Exuma */
    [[618, 446, 10], [652, 458, 19], [686, 470, 11]],                                                                /* the sandbars */
    [[776, 322, 11], [794, 352, 16], [812, 390, 15], [838, 412, 9]],                                                 /* Cat Island */
    [[944, 330, 20], [950, 348, 14]],                                                                                /* San Salvador */
    [[800, 470, 11], [820, 498, 18], [842, 536, 33], [860, 578, 19], [874, 612, 14], [882, 632, 8]],                  /* Long Island */
    [[952, 500, 12], [984, 526, 15], [990, 560, 13], [976, 588, 10]],                                                /* Crooked Island and Acklins */
    [[916, 676, 20], [964, 668, 36], [1022, 660, 41], [1072, 648, 24]]                                               /* Great Inagua */
  ].map((c) => ({ c, box: [Math.min(...c.map((q) => q[0] - q[2])) - 6, Math.min(...c.map((q) => q[1] - q[2])) - 6, Math.max(...c.map((q) => q[0] + q[2])) + 6, Math.max(...c.map((q) => q[1] + q[2])) + 6] }));
  const reach = (isle, X, Y) => {   /* how far inside the coast (0: outside) */
    const c = isle.c; let b = -99; for (let i = 0; i < Math.max(1, c.length - 1); i++) { const p = c[i], q = c[i + 1] || p, dx = q[0] - p[0], dy = q[1] - p[1], L = dx * dx + dy * dy, u = L ? Math.max(0, Math.min(1, ((X - p[0]) * dx + (Y - p[1]) * dy) / L)) : 0; b = Math.max(b, p[2] + (q[2] - p[2]) * u - Math.hypot(X - p[0] - dx * u, (Y - p[1] - dy * u) * 1.12)); }
    return b + Math.sin(X / 6.3 + Y / 11) * 1.5 + Math.sin(X / 15 - Y / 8.5) * 1.9 + Math.sin(Y / 4.7 + X / 23) * 0.9;
  };
  const inside = (X, Y) => { let b = 0; for (const q of ISLES) { const r = q.box; if (X < r[0] || Y < r[1] || X > r[2] || Y > r[3]) continue; b = Math.max(b, reach(q, X, Y)); } return b; };
  let memo = null; const depth = (X, Y) => { X |= 0; Y |= 0; if (X < 0 || Y < 0 || X >= 1140 || Y >= 740) return 0; if (!memo) memo = new Int8Array(1140 * 740).fill(-1); const i = Y * 1140 + X; if (memo[i] < 0) memo[i] = Math.min(126, Math.ceil(inside(X, Y))); return memo[i]; };
  const BANKS = [[290, 130, 350, 118], [230, 420, 330, 215], [470, 420, 300, 190], [600, 330, 190, 220], [700, 480, 230, 170], [860, 560, 210, 160], [1000, 640, 200, 130], [560, 140, 190, 130], [70, 260, 130, 130], [955, 335, 92, 84], [808, 372, 130, 130]];
  const bank = (X, Y) => {   /* the great shallow banks: bright water. Outside of them the sea is deep (soft hills added up: no corners) */
    const x = X + Math.sin(Y / 37) * 9 + Math.sin(Y / 13 + X / 29) * 3, y = Y + Math.sin(X / 41) * 8 + Math.sin(X / 15 - Y / 31) * 3; let v = 0; for (const [a, b, rx, ry] of BANKS) { const d = ((x - a) / rx) ** 2 + ((y - b) / ry) ** 2; if (d < 1) v += (1 - d) * (1 - d); } return v > 0.2;
  };

  /* ---------- people's things ---------- */
  const PASTEL = [['#ffc2cf', '#ff9db2', '#ffe0e6'], ['#a9e3dc', '#7fcfc8', '#d4f5f0'], ['#ffe08a', '#f2c65c', '#fff2c4'], ['#c9b8f0', '#a994e0', '#e6dcff'], ['#ffc794', '#f2a868', '#ffe2c4'], ['#a8d4f5', '#7fb8e6', '#d6ecff']];
  P.bah_house = (X, Y, i, big) => {   /* a pastel house: white shutters, a white porch, a hipped roof */
    const [c, lo, hi] = PASTEL[(i || 0) % 6], w = big ? 22 : 16, h = big ? 15 : 9, x = X - (w >> 1); shadow(X + 2, Y + 1, w * 0.6); card(c, x, Y - h, w, h, hi, lo);
    const roof = i % 2 ? ['#e9e4da', '#c6c0b8'] : ['#d8705a', '#b0503f']; cut(roof[0], [[x - 2, Y - h], [x + 3, Y - h - 6], [x + w - 3, Y - h - 6], [x + w + 2, Y - h]]); row(roof[1], x, x + w, Y - h - 1);
    for (let k = 0; k < (big ? 2 : 1); k++) for (const q of big ? [3, 15] : [3, 11]) { const y = Y - h + 2 + k * 6; px('#ffffff', x + q - 1, y, 5, 3); px('#7ec8ff', x + q, y, 2, 3); }
    px('#ffffff', X - 2, Y - 6, 4, 6); px('#4a6a9a', X - 1, Y - 5, 2, 5);
    if (big) { px('#ffffff', x - 2, Y - 8, w + 4, 1); for (let q = -2; q <= w + 1; q += 4) px('#ffffff', x + q, Y - 8, 1, 8); }
  };
  P.bah_palm = (X, Y, s) => {
    const h = 15 + (s || 0) * 4, l = s % 2 ? -1 : 1; shadow(X + 1, Y + 1, 5); for (let k = 0; k <= h; k++) { const x = X + Math.round(Math.sin(k / h * 1.5) * 4 * l); px(O, x - 1, Y - k, 4, 1); px(k % 3 ? '#a8794c' : '#7e5534', x, Y - k, 2, 1); }
    const tx = X + 4 * l + 1, ty = Y - h; for (const [a, b, d] of [[-11, 3, -5], [-8, -4, -4], [0, -8, 0], [8, -4, 4], [11, 3, 5], [-5, 6, -2], [6, 6, 2]]) { seg(O, [tx, ty], [tx + a, ty + b], 3); } for (const [a, b] of [[-11, 3], [-8, -4], [0, -8], [8, -4], [11, 3], [-5, 6], [6, 6]]) { seg(b > 2 ? '#2f8f4a' : '#4fbf5a', [tx, ty], [tx + a, ty + b], 2); seg('#a4ec7a', [tx, ty - 1], [tx + a * 0.6, ty + b * 0.6 - 1], 1); }
    px('#7a4a24', tx - 2, ty + 1, 2, 2); px('#7a4a24', tx + 2, ty + 2, 2, 2);
  };
  P.bah_dock = (X, Y, n, s) => {   /* planks out over the water; s: sideways (1 to the right, -1 to the left) */
    if (s) { const a = s > 0 ? X : X - n; px(O, a, Y - 4, n, 8); for (let k = 0; k < n; k++) px(k % 4 ? '#c99a62' : '#97683c', a + k, Y - 3, 1, 5); px('#e6c08a', a, Y - 3, n, 1); for (let k = 3; k < n; k += 11) { px(O, a + k, Y - 6, 3, 13); px('#8a5e36', a + k + 1, Y - 5, 1, 11); } return; }
    px(O, X - 5, Y, 10, n); for (let k = 0; k < n; k++) px(k % 4 ? '#c99a62' : '#97683c', X - 4, Y + k, 8, 1); px('#e6c08a', X + 3, Y, 1, n); for (let k = 5; k < n; k += 11) for (const q of [-7, 4]) { px(O, X + q, Y + k - 3, 3, 9); px('#8a5e36', X + q + 1, Y + k - 2, 1, 7); }
  };
  P.bah_market = (X, Y) => {   /* the straw market: hats and baskets under a striped awning */
    shadow(X, Y + 1, 18); px(O, X - 16, Y - 12, 32, 13); px('#8a5e36', X - 15, Y - 11, 30, 11); px('#f0d9a4', X - 15, Y - 5, 30, 5); px('#c9a468', X - 15, Y - 1, 30, 1); for (let k = 0; k < 8; k++) { px(k % 2 ? '#ffffff' : '#ff8a5c', X - 16 + k * 4, Y - 17, 4, 5); px(k % 2 ? '#ffffff' : '#ff8a5c', X - 16 + k * 4 + 1, Y - 12, 2, 1); } px(O, X - 17, Y - 18, 34, 1); px(O, X - 17, Y - 17, 1, 5); px(O, X + 16, Y - 17, 1, 5);
    for (const [a, b, c, d] of [[-13, -9, '#f2cf7a', '#e8364b'], [-6, -9, '#e6b860', '#2a7ad7'], [1, -9, '#f6dc96', '#3f9636'], [8, -9, '#e6b860', '#ff6fae']]) { px(c, X + a, Y + b, 5, 3); px(d, X + a, Y + b + 1, 5, 1); } for (const a of [-12, -4, 4, 10]) { px('#c9924a', X + a, Y - 4, 4, 3); px('#f2cf7a', X + a, Y - 4, 4, 1); }
  };
  const hull = (X, Y, w, c, hi) => { cut(c, [[X - w / 2, Y - 5], [X + w / 2 + 3, Y - 6], [X + w / 2 - 3, Y + 1], [X - w / 2 + 3, Y + 1]]); row(hi, X - w / 2 + 1, X + w / 2 + 1, Y - 5); row('#ffffff', X - w / 2 + 2, X + w / 2 - 1, Y - 3); };
  P.bah_sloop = (X, Y, c, f) => {   /* a wooden racing sloop: one tall mast, the boom far out over the stern */
    f = f || 1; const s = (a) => X + a * f; px('#1b1220', Math.min(s(0), s(1)), Y - 40, 2, 36); cut('#f6efdc', [[s(-1), Y - 38], [s(-1), Y - 8], [s(-19), Y - 8]]); seg('#d8ccb0', [s(-6), Y - 27], [s(-6), Y - 10]); seg('#d8ccb0', [s(-12), Y - 18], [s(-12), Y - 10]); cut('#ffffff', [[s(3), Y - 33], [s(3), Y - 9], [s(14), Y - 7]]); px(c || '#e8364b', Math.min(s(2), s(8)), Y - 41, 6, 3); hull(X, Y, 28, c || '#2a7ad7', '#ffffff');
  };
  P.bah_boat = (X, Y, c) => { px('rgba(255,255,255,.35)', X - 11, Y + 2, 22, 1); hull(X, Y, 18, c || '#ff8a5c', '#ffe2c4'); px('#8a5e36', X - 4, Y - 6, 3, 2); };
  P.bah_light = (X, Y) => {   /* the candy-stripe light: wound by hand, all night long */
    shadow(X + 3, Y + 1, 15); oval('#c9b98c', X, Y - 1, 15, 4, O); for (let k = 0; k < 52; k++) { const w = 10 - k * 0.075, y = Y - 3 - k, c = Math.floor(k / 6.6) % 2 ? '#ffffff' : '#e8364b'; row(O, X - w - 1, X + w + 1, y); row(c, X - w, X + w, y); row(c === '#ffffff' ? '#d3d6e6' : '#b0243a', X - w, X - w * 0.45, y); row(c === '#ffffff' ? '#ffffff' : '#ff7a86', X + w * 0.6, X + w, y); }
    px('#5a3a2a', X - 3, Y - 11, 6, 9); px('#8a5e36', X - 2, Y - 10, 4, 8); for (const [a, b] of [[-1, -22], [1, -34], [-2, -45]]) px('#7ec8ff', X + a, Y + b, 2, 4);
    px(O, X - 10, Y - 58, 20, 4); px('#e9e4da', X - 9, Y - 57, 18, 2); for (let q = -9; q < 10; q += 3) px(O, X + q, Y - 62, 1, 4); px(O, X - 10, Y - 62, 20, 1); px(O, X - 6, Y - 69, 12, 11); px('#fff3b0', X - 5, Y - 68, 10, 9); px('#ffd93d', X - 2, Y - 66, 4, 6); px(O, X - 1, Y - 68, 1, 9); cut('#e8364b', [[X - 8, Y - 69], [X, Y - 77], [X + 8, Y - 69]]); px(O, X - 1, Y - 81, 2, 4);
  };
  P.bah_reef = (X, Y, i) => {   /* a coral garden under clear water: round brain corals, fans, tubes, a few fish */
    const g = K.g(); g.save(); g.globalAlpha = 0.5; oval('#1a7788', X, Y + 1, 29, 11); oval('#2a96a0', X + 2, Y, 23, 8); g.globalAlpha = 1; const D = '#0d4a5e';
    const dome = (x, y, r, c, h) => { oval(c, x, y, r, r - 1, D); px(h, x, y - r + 2, r - 1, 1); for (let k = -r + 2; k < r - 1; k += 3) px(h, x + k, y + (k & 1), 1, 2); }, fan = (x, y, c, h) => { for (let k = -5; k <= 5; k++) { const n = Math.round(9 - Math.abs(k) * 0.7); px(D, x + k, y - n - 1, 1, n + 1); if (Math.abs(k) < 5) px(k & 1 ? c : h, x + k, y - n, 1, n - 1); } px(D, x, y - 1, 1, 3); }, tube = (x, y, c, h) => { [[0, 8], [4, 11], [8, 6]].forEach(([a, n]) => { px(D, x + a - 1, y - n - 1, 5, n + 2); px(c, x + a, y - n, 3, n); px(h, x + a + 2, y - n, 1, n); px(D, x + a + 1, y - n, 1, 1); }); };
    const L = [['#ff7fa0', '#ffc0d0'], ['#ffb04a', '#ffe09a'], ['#b98af4', '#e0c8ff'], ['#ff8f6a', '#ffc8ac'], ['#7ad88a', '#c4f6bc']], c = (k) => L[(k + i) % 5], f = i % 2 ? 1 : -1;
    fan(X - 15 * f, Y + 1, ...c(0)); tube(X + 9 * f - 5, Y + 1, ...c(1)); dome(X - 3 * f, Y + 3, 6, ...c(4)); fan(X + 21 * f, Y + 4, ...c(2)); dome(X + 11 * f, Y + 6, 4, ...c(3)); dome(X - 20 * f, Y + 5, 4, ...c(1)); for (const [a, b] of [[-8, -8], [-3, -10], [2, -7]]) { px('#ffe45c', X + a * f, Y + b, 3, 2); px('#ffe45c', X + a * f - 2 * f + (f < 0 ? 2 : 0), Y + b, 1, 2); } g.restore();
  };
  const PIG = ['...OO.........', '..OPPOOOOO....', '.OPPPPPPPPO.O.', 'ONNPOPPPPPPOPO', 'ONNPPPPPDDPPO.', 'OPPPPPPPDDPPO.', '.OPPPPPPPPPPO.', '..OPPPPPPPPO..', '..OPPOOOOPPO..', '..OPO....OPO..', '..OOO....OOO..'], PIGC = { O, P: '#ffb4c4', N: '#ff8aa4', D: '#b8786a' };
  P.bah_pig = (X, Y, f) => { shadow(X, Y, 8); art(PIG, X - 7, Y - 11, PIGC, f > 0); };
  P.bah_pigsign = (X, Y) => { px(O, X - 1, Y - 6, 2, 6); const w = K.textW('ASK FIRST', 8) + 7, x = X - (w >> 1); px(O, x - 1, Y - 19, w + 2, 14); px('#fff3d0', x, Y - 18, w, 12); px('#ff8a5c', x, Y - 18, w, 1); K.txt('ASK FIRST', x + 4, Y - 15, '#a8303a', 8, 1); };
  P.bah_shed = (X, Y) => {   /* Captain Ruth's yard: the ribs of a new sloop under a tin roof */
    shadow(X, Y + 1, 26); card('#c98f5a', X - 22, Y - 16, 44, 16, '#e6b684', '#a06a3e'); px('#2b1a2a', X - 17, Y - 12, 34, 12); cut('#8fd0d8', [[X - 26, Y - 16], [X - 20, Y - 26], [X + 20, Y - 26], [X + 26, Y - 16]]); for (let q = -19; q < 22; q += 5) seg('#6fb0bc', [X + q, Y - 25], [X + q * 1.2, Y - 17]);
    row('#e6c08a', X - 14, X + 13, Y - 2); for (let k = 0; k < 6; k++) { const x = X - 12 + k * 5; px('#e6c08a', x, Y - 9 + Math.abs(k - 2.5) * 0.8, 1, 8); px('#b98a52', x + 1, Y - 8 + Math.abs(k - 2.5) * 0.8, 1, 7); } row('#ffe0ae', X - 15, X + 15, Y - 9);
  };
  P.bah_wreck = (X, Y) => {   /* the old freighter, long asleep, leaning on the reef */
    const g = K.g(); g.save(); g.globalAlpha = 0.45; oval('#1a5f78', X, Y + 2, 42, 7); g.restore();
    cut((y) => (y < Y - 13 ? '#a85a44' : y < Y - 7 ? '#8f4738' : '#6f3630'), [[X - 38, Y - 20], [X - 30, Y + 1], [X + 34, Y + 1], [X + 41, Y - 13], [X + 30, Y - 12], [X - 24, Y - 17]]); seg('#d08a68', [X - 36, Y - 19], [X + 30, Y - 12]);
    cut('#d8d0c0', [[X + 8, Y - 14], [X + 10, Y - 27], [X + 25, Y - 25], [X + 26, Y - 12]]); for (const [a, b] of [[12, -23], [17, -22], [21, -22]]) px('#4a6a86', X + a, Y + b, 3, 3); cut('#c25a44', [[X + 13, Y - 27], [X + 14, Y - 37], [X + 20, Y - 36], [X + 21, Y - 26]]); px('#2b1a2a', X + 14, Y - 37, 6, 2);
    seg(O, [X - 14, Y - 17], [X - 9, Y - 41], 2); seg('#8a7a6a', [X - 13, Y - 18], [X - 8, Y - 40]); seg(O, [X - 10, Y - 38], [X + 4, Y - 22]); for (const a of [-26, -18, -10, -2, 6]) { px(O, X + a, Y - 11 + (a + 26) / 14, 3, 3); px('#f6c445', X + a + 1, Y - 10 + (a + 26) / 14, 1, 1); } for (const [a, b, w] of [[-22, -5, 7], [4, -3, 9], [20, -6, 5]]) px('#c9764f', X + a, Y + b, w, 2);
    for (let q = -34; q < 38; q += 5) px('#e8ffff', X + q, Y + 1 + ((q >> 1) & 1), 3, 1); art(['.W.', 'WWG'], X - 32, Y - 23, { W: '#ffffff', G: '#f6a445' });
  };
  P.bah_window = (X, Y) => {   /* the Glass Window: dark Atlantic on one side, calm turquoise on the other */
    const R = ['#d8cdb0', '#b8aa8c', '#8f8268']; cut((y) => (y < Y - 22 ? R[0] : y < Y - 8 ? R[1] : R[2]), [[X - 30, Y + 1], [X - 27, Y - 19], [X - 18, Y - 27], [X + 3, Y - 30], [X + 21, Y - 26], [X + 29, Y - 16], [X + 31, Y + 1], [X + 14, Y + 1], [X + 12, Y - 11], [X + 6, Y - 17], [X - 5, Y - 18], [X - 12, Y - 11], [X - 14, Y + 1]]);
    px('#14407a', X - 11, Y - 10, 22, 5); px('#1f5aa0', X - 9, Y - 13, 18, 3); px('#1f5aa0', X - 5, Y - 16, 11, 3); px('#e8ffff', X - 8, Y - 7, 5, 1); px('#e8ffff', X + 2, Y - 9, 5, 1); px('#5fe0d8', X - 12, Y - 5, 24, 6); px('#c8fff4', X - 9, Y - 3, 6, 1); px('#c8fff4', X + 2, Y - 2, 7, 1);
    for (const [a, b, w] of [[-24, -17, 6], [-19, -22, 8], [18, -20, 6], [22, -9, 5], [-26, -6, 6], [0, -26, 9]]) px('#f2e9d0', X + a, Y + b, w, 1); for (const [a, b] of [[-21, -28], [12, -30], [22, -25]]) { px('#2f8f4a', X + a, Y + b, 5, 3); px('#7fd86a', X + a + 1, Y + b, 3, 1); }
  };
  P.bah_hole = (X, Y) => {   /* the blue hole: white beach, then turquoise, then all at once 202 metres */
    oval('#fff6dc', X, Y, 27, 15, '#b99a60'); oval('#8ef0e2', X, Y, 24, 13); oval('#3fc4d0', X + 1, Y, 20, 10); oval('#1f6fb0', X + 1, Y, 16, 8); oval('#16407f', X + 1, Y, 13, 6); oval('#0c1f4a', X + 1, Y + 1, 9, 4);
    cut('#b8aa8c', [[X - 27, Y - 2], [X - 23, Y - 15], [X - 6, Y - 20], [X + 13, Y - 19], [X + 25, Y - 12], [X + 27, Y - 1], [X + 19, Y - 7], [X, Y - 12], [X - 18, Y - 8]]); for (const [a, b, w] of [[-20, -13, 8], [-6, -18, 11], [10, -16, 8], [20, -9, 4]]) px('#e8dcc0', X + a, Y + b, w, 1);
  };
  P.bah_salt = (X, Y) => { for (const [a, h] of [[-9, 7], [3, 10]]) { cut('#ffffff', [[X + a - h, Y], [X + a, Y - h], [X + a + h, Y]]); cut('#cfdcf0', [[X + a - h + 1, Y], [X + a - 1, Y - h + 2], [X + a - 2, Y]], 0); } };
  P.bah_plane = (X, Y) => {   /* the seaplane to Japan, at its own little dock */
    px('rgba(10,60,80,.3)', X - 16, Y + 1, 34, 2); for (const a of [-11, 5]) { px(O, X + a, Y - 3, 13, 4); px('#f4f1e8', X + a + 1, Y - 2, 11, 2); } px(O, X - 5, Y - 8, 1, 5); px(O, X + 8, Y - 8, 1, 5); cut('#ffe08a', [[X - 20, Y - 16], [X - 14, Y - 9], [X + 14, Y - 8], [X + 18, Y - 13], [X + 10, Y - 17], [X - 12, Y - 14]]); cut('#ff8a5c', [[X - 21, Y - 23], [X - 15, Y - 23], [X - 12, Y - 14], [X - 20, Y - 14]]); px(O, X - 11, Y - 21, 28, 4); px('#ffffff', X - 10, Y - 20, 26, 2); for (const a of [-3, 2, 7]) px('#7ec8ff', X + a, Y - 14, 3, 3); px(O, X + 19, Y - 18, 2, 11);
  };

  /* ---------- what moves ---------- */
  A.bah_beam = (t, X, Y) => { const g = K.g(), a = (t / 5200 * TAU) % TAU, s = Math.cos(a), f = Math.max(0, Math.abs(s) - 0.12); g.save(); g.globalAlpha = 0.34 * f; g.fillStyle = '#fff3b0'; g.beginPath(); g.moveTo(X, Y - 2); g.lineTo(X + s * 78, Y - 13); g.lineTo(X + s * 78, Y + 12); g.lineTo(X, Y + 2); g.fill(); g.restore(); if (Math.sin(a) > 0.86) { px('#ffffff', X - 5, Y - 4, 10, 8); px('#fff3b0', X - 9, Y - 1, 18, 2); } };
  A.bah_pigs = (t, X, Y) => {   /* three pigs swim round in the bay, only their heads and backs in the air */
    for (let i = 0; i < 3; i++) { const u = t / 11000 + i / 3, a = Math.cos(u * TAU) * 27, b = Math.sin(u * TAU) * 9, f = Math.sin(u * TAU) > 0 ? -1 : 1, x = Math.round(X + a), y = Math.round(Y + b + Math.sin(t / 300 + i * 2) * 0.8); art(['...OO.......', '..OPPOOOO...', '.OPPPPPPPOO.', 'ONNPOPPPPPPO', 'ONNPPPPDDPPO', '.OOPPPPDDPO.'], x - 6, y - 6, PIGC, f > 0); px('#e8ffff', x + (f > 0 ? -12 : 7), y - 1, 5, 1); px('#bff4f0', x - 7, y, 14, 1); }
  };
  const FL = [['..PP..', '.PO.P.', 'K...P.', '...PP.', '.PPPP.', 'PPPPP.', '.PPP..', '..L...', '..L...', '..L...'], ['..PP..', '.PO.P.', 'K...P.', '...PP.', '.PPPP.', 'PPPPP.', '.PPP..', '..L.L.', '.L..L.', '.L....']], FLC = { P: '#ff7fa8', O: '#1b1220', K: '#3a2030', L: '#e0567f' };
  A.bah_march = (t, X, Y, n) => {   /* flamingos march: all together this way, all together back */
    const w = 60, u = (t / 7600) % 2, q = u < 1 ? u : 2 - u, f = u < 1 ? 1 : -1, s = Math.floor(t / 260) % 2, flag = Math.floor(t / 1900) % 3 === 2; for (let i = 0; i < (n || 7); i++) { const x = Math.round(X - w / 2 + q * 26 + i * 6), y = Y + (i % 2) * 3 - (s && i % 2 ? 1 : 0); px('rgba(255,127,168,.3)', x, y, 5, 1); art(FL[flag ? 0 : (s + i) % 2], x, y - 10, FLC, f > 0); if (flag && (Math.floor(t / 240) + i) % 2) px('#ffc0d4', x + 1, y - 7, 3, 2); }
  };
  A.bah_flight = (t, X, Y) => { const u = (t / 17000) % 1; if (u > 0.55) return; const q = u / 0.55; for (let i = 0; i < 7; i++) { const k = Math.abs(i - 3), x = Math.round(X + q * 190 - k * 8), y = Math.round(Y - q * 70 + (i - 3) * 5), w = Math.floor(t / 170 + i) % 2; px('#ff7fa8', x, y, 6, 2); px('#ffc0d4', x + 6, y, 3, 1); px('#1b1220', x - 1 + 2, w ? y - 3 : y + 2, 3, 1); px('#ff9dbb', x + 1, w ? y - 2 : y + 1, 4, 2); px('#e0567f', x - 4, y + 1, 4, 1); } };
  A.bah_lobsters = (t, X, Y, n) => {   /* the parade: in line on the sea floor, feelers on the one in front */
    for (let i = 0; i < (n || 9); i++) { const u = (t / 15000 + 1 - i * 0.052) % 1, x = Math.round(X + Math.cos(u * TAU) * 30), y = Math.round(Y + Math.sin(u * TAU) * 13 + Math.sin(u * TAU * 2) * 4), f = Math.sin(u * TAU) > 0 ? -1 : 1, s = (Math.floor(t / 150) + i) % 2; px('rgba(8,50,80,.35)', x - 4, y + 2, 9, 2); px('#7d2a28', x - 4, y - 2, 9, 4); px('#e0603c', x - 3, y - 2, 7, 3); px('#ffb06a', x - 1, y - 2, 2, 1); px('#e0603c', f > 0 ? x + 5 : x - 8, y - 2 - s, 4, 1); px('#7d2a28', x - 3 + s, y + 2, 1, 1); px('#7d2a28', x + 1 + s, y + 2, 1, 1); }
  };
  const RACE = [[430, 34], [500, 26], [590, 30], [668, 52], [700, 84], [668, 62], [590, 40], [500, 38], [440, 46], [430, 34]], RC = ['#e8364b', '#2a7ad7', '#f6c445', '#3f9636'];
  A.bah_race = (t) => { for (let i = 0; i < 4; i++) { const [x, y, f] = on(RACE, (t / 46000 + i * 0.045 + Math.sin(t / 5000 + i * 2) * 0.008) % 1); mini(x, y, f, RC[i], t + i * 400); } };
  const mini = (x, y, f, c, t) => { x = Math.round(x); y = Math.round(y + Math.sin(t / 420)); const l = Math.sin(t / 900) > 0.2 ? 1 : 0; px('rgba(232,255,255,.6)', f > 0 ? x - 14 : x + 6, y + 1, 8, 1); px(O, x, y - 19, 1, 17); cut('#fbf6e6', [[x - f, y - 18], [x - f, y - 4], [x - f * (10 + l), y - 4]]); cut('#ffffff', [[x + 2 * f, y - 16], [x + 2 * f, y - 4], [x + f * 7, y - 3]]); px(O, x - 8, y - 3, 17, 4); px(c, x - 7, y - 2, 15, 2); };
  A.bah_sail = (t, X, Y, i, c) => { const u = (t / 38000 + i * 0.37) % 2, q = u < 1 ? u : 2 - u; mini(X + (q - 0.5) * 70, Y + Math.sin(q * 5) * 5, u < 1 ? 1 : -1, c || RC[i % 4], t + i * 700); };
  A.bah_ray = (t, X, Y, i) => {   /* an eagle ray flies out of the water, and in again */
    const u = ((t + i * 1700) / 5200) % 1; if (u > 0.36) { if (u < 0.44) for (const a of [-7, 0, 6]) px('#e8ffff', X + 26 + a, Y - Math.round((0.44 - u) * 60), 2, 2); return; } const q = u / 0.36, x = Math.round(X + q * 26), y = Math.round(Y - Math.sin(q * Math.PI) * 21), w = Math.floor(t / 130) % 2; px(O, x - 8, y - (w ? 3 : 0), 17, 3); px('#3f6f9a', x - 7, y - (w ? 2 : 0), 15, 2); px(O, x - 3, y - 2, 8, 5); px('#4f86b4', x - 2, y - 1, 6, 3); px('#e8ffff', x - 1, y, 1, 1); px('#e8ffff', x + 2, y - 1, 1, 1); seg(O, [x - 4, y + 1], [x - 13, y + 3]); px('rgba(8,50,80,.3)', x - 5, Y + 3, 11, 2);
  };
  A.bah_turtle = (t, X, Y, i) => { const u = t / 21000 + i * 0.4, x = Math.round(X + Math.cos(u * TAU) * 26), y = Math.round(Y + Math.sin(u * TAU) * 9), f = Math.sin(u * TAU) > 0 ? -1 : 1, s = Math.sin(t / 420 + i) > 0 ? 1 : 0; px('rgba(8,50,80,.3)', x - 4, y + 5, 9, 2); px('#7ab86a', x + (f > 0 ? 4 : -7), y - 1, 3, 2); px('#7ab86a', x - 4, y - 3 - s, 2, 2); px('#7ab86a', x + 2, y - 3 - s, 2, 2); px('#7ab86a', x - 4, y + 2 + s, 2, 2); px('#7ab86a', x + 2, y + 2 + s, 2, 2); px('#2c5a3a', x - 4, y - 2, 8, 5); px('#5f9a4a', x - 3, y - 1, 6, 3); px('#a8d86a', x - 1, y - 1, 2, 1); };
  A.bah_dolphins = (t, X, Y) => { for (let i = 0; i < 2; i++) { const u = ((t + i * 900) / 4600) % 1; if (u > 0.4) continue; const q = u / 0.4, x = Math.round(X + i * 13 + q * 34), y = Math.round(Y - Math.sin(q * Math.PI) * 14), r = q < 0.35 ? -1 : q > 0.65 ? 1 : 0; px(O, x - 7, y - 2 - r, 5, 4); px('#7fa8c8', x - 6, y - 1 - r, 4, 2); px(O, x - 3, y - 4, 8, 6); px('#8fb8d8', x - 2, y - 3, 6, 4); px('#e8f6ff', x - 1, y, 5, 1); px(O, x + 4, y - 3 + r, 5, 4); px('#8fb8d8', x + 4, y - 2 + r, 4, 2); px(O, x, y - 6, 2, 2); if (q < 0.12 || q > 0.88) { px('#e8ffff', x - 4, Y - 2, 2, 2); px('#e8ffff', x + 5, Y - 3, 2, 2); } } };
  A.bah_whale = (t, X, Y) => { const u = (t / 12000) % 1; if (u > 0.6) return; const up = Math.sin(u / 0.6 * Math.PI), y = Math.round(Y + 6 - up * 6), h = Math.round(up * 8); if (h < 2) return; const x = Math.round(X + u * 26); px(O, x - 15, y - h, 30, h); px(O, x - 11, y - h - 2, 21, 2); px('#3a5a86', x - 14, y - h + 1, 28, h - 1); px('#3a5a86', x - 10, y - h - 1, 19, 2); px('#6f94c0', x - 8, y - h - 1, 13, 1); px('#e8ffff', x - 18, y, 36, 1); if (u > 0.2 && u < 0.42) for (const [a, b] of [[6, -8], [4, -12], [8, -12], [2, -15], [10, -15]]) px('#e8ffff', x + a, y - h + b + (Math.floor(t / 120) % 2), 2, 2); };
  A.bah_glint = (t, X, Y) => { const s = Math.sin(t / 700 + X); px('rgba(200,255,250,.5)', X - 9 + s * 2, Y, 7, 1); px('rgba(200,255,250,.4)', X + 3 - s * 2, Y + 2, 6, 1); };
  A.bah_bell = (t, X, Y) => { const s = Math.round(Math.sin(t / 900) * 1.4); px(O, X - 4, Y - 2, 9, 4); px('#e8364b', X - 3, Y - 1, 7, 2); px(O, X + s - 1, Y - 13, 4, 11); px('#e8364b', X + s, Y - 12, 2, 10); px('#ffe08a', X + s, Y - 13, 2, 2); };
  A.bah_plug = (t, X, Y) => { const f = Math.floor(t / 60) % 3; px('rgba(255,255,255,.35)', X, Y - 5 + f * 3, 1, 5); };

  /* ---------- the map ---------- */
  const PAL = (a) => a.map(([x, y, s]) => ['bah_palm', x, y, s || 0]);
  K.W.push({
    n: 12, flat: true, sail: true, hud: 'THE BAHAMAS', name: 'Kinan in the Bahamas (Mom\'s holiday)',
    where: 'Mom\'s holiday, page eleven: Nassau harbour, the coral of Andros, the swimming pigs of Exuma, the flamingos of Inagua, the candy-stripe light of Hope Town, the wooden sloops of Man-O-War Cay, an old wreck, the lobster parade of Bimini, the Glass Window of Eleuthera, the sandbars, and Dean\'s Blue Hole on Long Island.',
    marks: 'Pastel houses, docks, a straw market, coral, pigs, flamingos, a red and white lighthouse, sloops, a freighter on the reef, a rock window, sandbars, a blue hole, a seaplane.',
    size: [1140, 740], ground: 'grass', water: 'reef', cliff: 'beach', low: 8, path: 'sand', buoys: true,
    coast: (X, Y) => depth(X, Y) > 0, deep: (X, Y) => !bank(X, Y), rivers: [], lakes: [[1012, 652, 30, 13], [964, 674, 13, 6], [186, 372, 7, 11], [212, 430, 9, 6], [178, 416, 5, 8]], roads: [],
    zones: [{ k: 'sand', f: (X, Y) => depth(X, Y) <= 7 || X > 604 && X < 706 && Y > 430 && Y < 486 }, { k: 'pinksand', f: (X, Y) => X > 890 && Y > 610 && depth(X, Y) <= 15 }, { k: 'forest', f: (X, Y) => X < 262 && Y > 280 && depth(X, Y) > 14 }, { k: 'forest', f: (X, Y) => X > 380 && X < 520 && Y < 206 && depth(X, Y) > 12 }],
    stops: [
      { at: [410, 296], name: '12-1  GOOD MORNING, NASSAU', st: 'open' },
      { at: [303, 404], name: '12-2  THE CORAL GARDEN', st: 'lock' },
      { at: [530, 440], name: '12-3  THE SWIMMING PIGS', st: 'lock' },
      { at: [1052, 672], name: '12-4  THE FLAMINGO MARCH', st: 'lock' },
      { at: [652, 172], name: 'FORT  THE CANDY-STRIPE LIGHT', st: 'fort' },
      { at: [560, 88], name: '12-5  THE SLOOP RACE', st: 'lock' },
      { at: [256, 189], name: '12-6  THE TURNING WRECK', st: 'lock' },
      { at: [74, 268], name: 'SECRET  THE LOBSTER PARADE', st: 'secret' },
      { at: [658, 268], name: '12-7  THE GLASS WINDOW', st: 'lock' },
      { at: [652, 460], name: '12-8  THE TIDE RACE', st: 'lock' },
      { at: [842, 562], name: 'CASTLE  THE BLUE HOLE', st: 'boss' }],
    edges: [[0, 1, [[380, 322], [348, 344], [330, 372]]], [1, 2, [[322, 440], [380, 470], [450, 478], [512, 470]]], [2, 3, [[516, 484], [556, 548], [650, 612], [770, 662], [860, 712], [960, 722], [1030, 706]]], [3, 4, [[1092, 676], [1118, 610], [1110, 470], [1060, 300], [950, 190], [800, 138], [700, 142]]], [4, 5, [[624, 176], [606, 140], [590, 118]]],
      [5, 6, [[548, 60], [496, 52], [420, 62], [356, 72], [336, 116], [318, 160], [286, 184]]], [6, 7, [[222, 214], [160, 232], [110, 262]]], [6, 8, [[290, 214], [360, 224], [470, 226], [556, 222], [586, 262], [630, 274]]], [8, 9, [[640, 300], [640, 360], [614, 410], [626, 440]]], [9, 10, [[684, 480], [716, 500], [770, 514], [800, 540], [818, 556]]]],
    bridges: [],
    props: [
      ['bah_reef', 262, 330, 1], ['bah_reef', 276, 366, 2], ['bah_reef', 268, 420, 3], ['bah_reef', 288, 456, 4], ['bah_reef', 278, 492, 5], ['bah_reef', 330, 470, 6], ['bah_reef', 226, 176, 7], ['bah_reef', 300, 164, 8], ['bah_reef', 730, 230, 9], ['bah_reef', 556, 520, 10], ['bah_reef', 920, 540, 11], ['bah_reef', 44, 330, 12],
      ['bah_dock', 396, 300, 34], ['bah_dock', 444, 306, 30], ['bah_boat', 414, 336, '#ff8a5c'], ['bah_boat', 460, 330, '#4fbfb0'], ['bah_sloop', 376, 336, '#2a7ad7', 1],
      ['bah_house', 364, 292, 0], ['bah_house', 384, 284, 1, 1], ['bah_house', 412, 278, 2, 1], ['bah_house', 438, 284, 3, 1], ['bah_house', 462, 292, 4], ['bah_house', 425, 288, 5], ['bah_house', 398, 292, 4], ['bah_market', 436, 304], ['label', 418, 240, 'NASSAU'],
      ['label', 186, 446, 'ANDROS'], ['bah_house', 222, 344, 1], ['bah_house', 236, 356, 2],
      ['bah_pig', 504, 446, 1], ['bah_pig', 552, 436, -1], ['bah_pig', 520, 428, 1], ['bah_pigsign', 496, 426], ['label', 560, 400, 'EXUMA'],
      ['bah_house', 660, 536, 3], ['bah_house', 680, 542, 0], ['bah_house', 704, 556, 2], ['bah_dock', 690, 566, 22], ['bah_boat', 706, 590, '#e8364b'],
      ['bah_salt', 936, 664], ['bah_house', 912, 676, 5], ['bah_house', 1078, 652, 1], ['label', 1010, 610, 'INAGUA'],
      ['bah_light', 646, 150], ['bah_house', 632, 164, 2], ['bah_house', 668, 162, 5], ['bah_dock', 652, 196, 16], ['label', 700, 168, 'HOPE TOWN'],
      ['bah_shed', 548, 78], ['bah_dock', 574, 100, 22, 1], ['bah_sloop', 606, 108, '#3f9636', 1], ['label', 566, 26, 'MAN-O-WAR CAY'],
      ['bah_house', 456, 122, 4], ['bah_house', 476, 132, 0], ['bah_house', 500, 160, 1], ['label', 446, 168, 'ABACO'],
      ['bah_house', 150, 100, 3], ['bah_house', 172, 96, 2], ['bah_house', 206, 100, 1, 1], ['bah_house', 232, 100, 0], ['label', 196, 64, 'GRAND BAHAMA'],
      ['bah_wreck', 212, 176], ['label', 200, 200, 'THE OLD WRECK'],
      ['bah_house', 66, 252, 4], ['bah_dock', 80, 292, 24, 1], ['bah_boat', 116, 296, '#f6c445'], ['label', 72, 208, 'BIMINI'],
      ['bah_window', 652, 250], ['bah_house', 690, 318, 0], ['bah_house', 686, 340, 2], ['bah_house', 694, 386, 1], ['label', 742, 300, 'ELEUTHERA'],
      ['label', 700, 440, 'SANDBARS'],
      ['bah_house', 796, 350, 3], ['bah_house', 812, 388, 5], ['label', 850, 366, 'CAT ISLAND'],
      ['bah_house', 940, 330, 1], ['label', 946, 292, 'SAN SALVADOR'],
      ['bah_hole', 858, 530], ['bah_house', 820, 498, 4], ['bah_house', 862, 588, 2], ['bah_dock', 868, 604, 34, 1], ['bah_plane', 924, 606], ['label', 900, 500, 'LONG ISLAND'], ['label', 928, 616, 'TO JAPAN'],
      ['bah_house', 984, 528, 0], ['bah_house', 990, 556, 3],
      ...PAL([[372, 304, 1], [472, 304, 0], [350, 300, 2], [452, 280, 1], [298, 396, 1], [318, 410, 0], [536, 424, 1], [562, 446, 0], [466, 392, 1], [482, 408, 0], [572, 470, 1], [590, 488, 0], [628, 518, 1], [646, 530, 0], [722, 562, 1], [738, 578, 0], [626, 134, 1], [664, 182, 0], [672, 152, 1], [528, 82, 1], [590, 98, 0], [262, 188, 0], [60, 292, 1], [80, 254, 0], [62, 242, 1], [600, 242, 1], [620, 250, 0], [674, 290, 1], [700, 356, 0], [688, 372, 1], [712, 408, 0], [780, 326, 1], [800, 366, 0], [824, 402, 1], [932, 338, 0], [956, 350, 1], [802, 474, 1], [812, 520, 0], [830, 494, 1], [876, 574, 1], [880, 616, 0], [820, 566, 1], [956, 504, 1], [976, 588, 0], [998, 540, 1], [902, 684, 1], [1064, 654, 0], [1090, 650, 1], [930, 690, 0], [100, 116, 1], [122, 110, 0], [262, 108, 1], [284, 114, 0], [400, 98, 1], [424, 104, 0], [512, 184, 1], [196, 300, 1], [212, 316, 0], [230, 500, 1], [204, 512, 0]])],
    scatter: [{ k: 'bush', n: 26, zone: 'grass' }, { k: 'pine', n: 46, zone: 'forest' }],
    anim: [['bah_glint', 340, 420], ['bah_glint', 600, 330], ['bah_glint', 470, 520], ['bah_glint', 730, 470], ['bah_glint', 130, 180], ['bah_glint', 360, 190], ['bah_glint', 1000, 440],
      ['bah_beam', 646, 86], ['bah_pigs', 446, 436], ['bah_march', 1016, 656, 7], ['bah_flight', 960, 640], ['bah_lobsters', 78, 384, 9], ['bah_race'], ['bah_sail', 470, 350, 0, '#e8364b'], ['bah_sail', 860, 240, 1, '#2a7ad7'], ['bah_sail', 380, 560, 2, '#f6c445'], ['bah_sail', 760, 60, 3, '#3f9636'],
      ['bah_ray', 700, 500, 0], ['bah_ray', 604, 470, 1], ['bah_turtle', 356, 420, 0], ['bah_turtle', 760, 440, 1], ['bah_turtle', 300, 560, 2], ['bah_dolphins', 132, 250], ['bah_dolphins', 560, 190], ['bah_whale', 1010, 200], ['bah_whale', 1080, 380], ['bah_bell', 424, 356], ['bah_bell', 592, 196]]
  });
})(KINAN);
