/* ============================================================================
   THE LOST AND FOUND (World 19). KICK IT AND IT STICKS: Kinan carries a few loose things on his head. KICK sends the lowest one off, flat from the ground,
   at a slant from the air (a dotted line shows where), and it sticks to the first thing it meets. Then it holds him. What he wastes comes back to him by itself.

   This file is the kit. index.html talks to it exactly as to the Moon's (moonCore, window.KV_MOON); every level brings its own code in its level file:
     KV_FAR.level('19-1', { init, pre, back, mid, over, cam, hall, look, again, ... })      see `run` below; every one is optional and gets M (this level's things)
   What a level's area can have in `moon` (columns and rows as everywhere):
     cues: col                         the talk rows from this column on are said when cue(k) is called: row k stands at cues + 4 * k (KV_FAR.cues makes them)
     cap: n                            how many things he can own at once (3)
     piles: [[col, row, kind, n]]      loose things lying on that row, waiting to be picked up
     pipe: { row, c0, c1, spots: [[col, row]] }   the brass pipe along the ceiling. A spot is where it comes down to that row, low enough to be kicked
     fam: [[who, col, row, face]]      mom, dad, shad, chenoa, annie
     keeper: [[col, row]]              Finders Keeper with his shop
     signs: [[col, row, text]]         signs: planks on two legs
     props: [[kind, col, row, hue]]    lost things standing about (ITEM below), three times as big with a fourth 'big'
     same: col                         here Same joins him (left out: from the start; false: he isn't in this level)
     hints: [[col0, col1, cue]]        after two misses between these columns this line is said
     far: [a, b]                       how near the claw machine's lights are at the start and at the end (0 to 1)
     hue: 'pink' | 'ice' | 'gold' | 'green' | 'night'   the colour of the air
   Everything counts frames: no timers, nothing is kept in the save.
   ============================================================================ */
(function (root) {
  'use strict';
  const T = 16, BEAT = 27, LAG = BEAT * 3, RANGE = 14 * T, HOLD1 = BEAT * 8;
  let B = null;
  const LEVELS = {}, KINDS = {};
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const hash = (a, b) => ((Math.imul(a + 7, 73856093) ^ Math.imul((b | 0) + 99, 19349663)) >>> 7);
  const cur = () => (B && B.L && B.L.s2 && B.L.s2.moon) || null;

  /* ---- THE BRUSH ---- */
  const O = '#1b1220', BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  const R = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const oval = (g, c, cx, cy, rx, ry) => { g.fillStyle = c; ry = Math.max(1, Math.round(ry)); for (let y = -ry; y <= ry; y++) { const w = Math.round(rx * Math.sqrt(Math.max(0, 1 - (y / ry) * (y / ry)))); if (w) g.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2, 1); } };
  const disc = (g, c, x, y, r) => oval(g, c, x, y, r, r);
  const line = (g, c, x0, y0, x1, y1, t) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1); g.fillStyle = c; for (let i = 0; i <= n; i++) g.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), t || 1, t || 1); };
  const poly = (g, c, p) => { g.fillStyle = c; let a = 1e9, b = -1e9; for (const q of p) { a = Math.min(a, q[1]); b = Math.max(b, q[1]); } for (let y = Math.floor(a); y < b; y++) { const xs = []; for (let i = 0; i < p.length; i++) { const u = p[i], v = p[(i + 1) % p.length], m = y + 0.5; if ((u[1] <= m) !== (v[1] <= m)) xs.push(u[0] + (m - u[1]) / (v[1] - u[1]) * (v[0] - u[0])); } xs.sort((u, v) => u - v); for (let i = 0; i + 1 < xs.length; i += 2) { const l = Math.round(xs[i]), r = Math.round(xs[i + 1]); if (r > l) g.fillRect(l, y, r - l, 1); } } };
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; };
  const PICS = {};
  /* a picture, painted once; outlined (a dark line all round, like the game's own figures) unless plain */
  const pic = (id, w, h, f, plain) => {
    if (PICS[id]) return PICS[id];
    const [c, g] = canvas(w, h); f(g); if (plain) return PICS[id] = c;
    const [n, q] = canvas(w + 2, h + 2); for (const [a, b] of [[0, 1], [2, 1], [1, 0], [1, 2]]) q.drawImage(c, a, b);
    q.globalCompositeOperation = 'source-in'; q.fillStyle = O; q.fillRect(0, 0, n.width, n.height); q.globalCompositeOperation = 'source-over'; q.drawImage(c, 1, 1); return PICS[id] = n;
  };
  const mix = (a, b, f) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.substr(i, 2), 16) * (1 - f) + parseInt(b.substr(i, 2), 16) * f).toString(16).padStart(2, '0')).join('');
  const text = (g, s, x, y, c, z, o) => { g.save(); g.font = '700 ' + (z || 10) + "px 'Pixelify Sans', monospace"; g.textAlign = 'center'; g.textBaseline = 'middle'; if (o !== false) { g.fillStyle = O; for (const [a, b] of [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [1, -1], [-1, 1], [0, 2]]) g.fillText(s, x + a, y + b); } g.fillStyle = c; g.fillText(s, x, y); g.restore(); };
  const seen = (x, w) => x + w > B.camX - 20 && x < B.camX + B.W + 20;
  const flip = (g, x, y, f, d) => { g.save(); g.translate(Math.round(x), Math.round(y)); if (f < 0) g.scale(-1, 1); d(g); g.restore(); };

  /* ---- LOST THINGS: each is painted once in a box of 16 by 16, standing on its lower edge ---- */
  const HUES = [['#d8504a', '#f08070', '#9a2f3a'], ['#3f78c8', '#78a8ec', '#28508e'], ['#3f9a58', '#74c884', '#266a40'], ['#e8a838', '#ffd070', '#b07020'], ['#9a62c8', '#c496ec', '#684094'], ['#e87aa8', '#ffb0cc', '#b04a78'], ['#4aa8a8', '#88dcd4', '#2a7078'], ['#f0e8d8', '#ffffff', '#b8ac98']];
  const ITEM = {
    mitten: (g, h) => { oval(g, h[2], 8, 6, 6, 6); oval(g, h[0], 7, 6, 5, 5); oval(g, h[0], 13, 8, 2, 3); oval(g, h[1], 6, 4, 2, 2); R(g, '#f4ecdc', 3, 11, 10, 5); R(g, '#cbbfa8', 3, 13, 10, 1); },
    sock: (g, h) => { R(g, h[0], 4, 0, 6, 11); R(g, h[1], 4, 0, 2, 11); R(g, '#f4ecdc', 4, 0, 6, 2); poly(g, h[0], [[4, 8], [10, 8], [15, 12], [15, 16], [6, 16], [4, 13]]); R(g, h[2], 11, 12, 4, 4); R(g, h[2], 4, 5, 6, 1); },
    remote: (g) => { R(g, '#3a3848', 5, 0, 7, 16); R(g, '#565468', 5, 0, 2, 16); R(g, '#e8505a', 8, 2, 2, 2); for (let i = 0; i < 6; i++) R(g, '#a8a4bc', 7 + (i % 2) * 3, 6 + (i >> 1) * 3, 2, 2); },
    key: (g) => { disc(g, '#d8a838', 8, 4, 4); disc(g, '#8a6420', 8, 4, 1.6); R(g, '#d8a838', 7, 7, 3, 9); R(g, '#ffe080', 7, 7, 1, 9); R(g, '#d8a838', 10, 11, 3, 2); R(g, '#d8a838', 10, 14, 2, 2); },
    boot: (g, h) => { R(g, h[0], 3, 0, 7, 12); R(g, h[1], 3, 0, 2, 12); poly(g, h[0], [[3, 9], [10, 9], [15, 12], [15, 16], [3, 16]]); R(g, h[2], 3, 14, 12, 2); R(g, '#f4ecdc', 3, 0, 7, 2); },
    teddy: (g) => { const a = '#b07a48', b = '#d8a470'; disc(g, a, 4, 3, 2); disc(g, a, 12, 3, 2); oval(g, a, 8, 12, 5, 4); disc(g, a, 8, 5, 5); oval(g, b, 8, 7, 2, 2); R(g, O, 5, 4, 1, 2); R(g, O, 10, 4, 1, 2); R(g, O, 7, 6, 2, 1); oval(g, b, 8, 12, 3, 2); },
    ball: (g, h) => { disc(g, h[2], 8, 9, 7); disc(g, h[0], 7, 8, 6); R(g, '#f4ecdc', 2, 8, 12, 2); disc(g, h[1], 5, 5, 1); },
    book: (g, h) => { R(g, h[2], 1, 4, 14, 12); R(g, h[0], 2, 4, 13, 11); R(g, '#f4ecdc', 3, 13, 12, 2); R(g, h[1], 5, 6, 7, 2); R(g, h[1], 5, 9, 5, 1); },
    cup: (g, h) => { R(g, h[0], 3, 5, 9, 11); R(g, h[1], 3, 5, 2, 11); R(g, h[2], 3, 14, 9, 2); R(g, h[0], 12, 7, 3, 2); R(g, h[0], 13, 9, 2, 3); R(g, h[0], 12, 12, 2, 1); },
    umbrella: (g, h) => { for (let y = 0; y < 8; y++) { const w = Math.round(Math.sqrt(64 - (8 - y) * (8 - y))); R(g, h[0], 8 - w, y, w * 2, 1); R(g, h[1], 8 - w, y, Math.max(1, w * 0.6), 1); } R(g, '#6a5040', 8, 8, 1, 7); R(g, '#6a5040', 5, 14, 3, 1); R(g, '#6a5040', 5, 12, 1, 2); },
    glasses: (g) => { for (const x of [4, 12]) { disc(g, '#4a3a30', x, 12, 3.6); disc(g, '#cfeaf4', x, 12, 2.2); } R(g, '#4a3a30', 7, 11, 2, 1); },
    hat: (g, h) => { R(g, h[0], 3, 5, 10, 8); R(g, h[1], 3, 5, 3, 8); oval(g, h[0], 8, 5, 5, 3); disc(g, '#f4ecdc', 8, 2, 2); R(g, '#f4ecdc', 2, 12, 12, 4); R(g, '#cbbfa8', 2, 14, 12, 1); },
    car: (g, h) => { R(g, h[0], 1, 8, 14, 5); poly(g, h[1], [[4, 8], [6, 3], [11, 3], [13, 8]]); R(g, '#cfeaf4', 7, 5, 4, 3); disc(g, '#2a2430', 4, 14, 2); disc(g, '#2a2430', 12, 14, 2); },
    spoon: (g) => { oval(g, '#c4c8d4', 8, 3, 3, 3); oval(g, '#eef2f8', 7, 2, 1, 1); R(g, '#c4c8d4', 7, 6, 2, 10); },
    slipper: (g) => { oval(g, '#8a6a52', 8, 13, 8, 3); oval(g, '#b08c6c', 5, 11, 5, 3); R(g, '#1c1a22', 2, 9, 7, 2); R(g, '#1c1a22', 3, 7, 2, 2); R(g, '#1c1a22', 7, 7, 2, 2); },
    skate: (g) => { R(g, '#2c2a38', 3, 0, 7, 9); poly(g, '#2c2a38', [[3, 7], [10, 7], [15, 10], [15, 12], [3, 12]]); R(g, '#e8505a', 4, 2, 5, 1); R(g, '#e8505a', 4, 4, 5, 1); R(g, '#c4c8d4', 2, 14, 13, 2); R(g, '#8a90a0', 4, 12, 2, 2); R(g, '#8a90a0', 11, 12, 2, 2); },
    robot: (g, h) => { R(g, h[0], 4, 1, 8, 6); R(g, '#fff6c0', 5, 3, 2, 2); R(g, '#fff6c0', 9, 3, 2, 2); R(g, h[2], 3, 8, 10, 5); R(g, h[1], 3, 8, 10, 1); R(g, h[0], 4, 13, 3, 3); R(g, h[0], 9, 13, 3, 3); R(g, h[0], 1, 8, 2, 4); R(g, h[0], 13, 8, 2, 4); }
  };
  const INAMES = Object.keys(ITEM);
  const item = (n, h, plain) => pic('it' + n + h + (plain ? 'p' : ''), 16, 16, (g) => ITEM[n](g, HUES[(h | 0) % 8]), plain);

  /* ---- THE GROUND: shelves. A plank on top, and under it boxes full of everybody's things, darker and darker ---- */
  const AIR = {
    pink: { sky: ['#4a2468', '#8a3a80', '#d8688c', '#ffb49c', '#ffe0c0'], far: ['#6e3278', '#9a4684', '#c86a92'], wood: ['#3c1e2c', '#5c3034', '#83483c', '#ad6a48', '#d6955c', '#f4c484', '#ffeab8'], mist: '255,214,196' },
    ice: { sky: ['#28306a', '#4a5aa0', '#7f9ad0', '#b8d8ec', '#eefaff'], far: ['#46549a', '#6478b4', '#8ea8d0'], wood: ['#242a4a', '#364468', '#4e6690', '#6e90b4', '#98bcd4', '#c8e4f0', '#f6feff'], mist: '230,246,255' },
    gold: { sky: ['#4a2a4a', '#8e4a4a', '#d08a4a', '#f6c870', '#fff0b8'], far: ['#7c4450', '#a4664e', '#cc9458'], wood: ['#3a2418', '#5e3c1e', '#8a5c28', '#b88338', '#dcac50', '#f6d680', '#fff6c4'], mist: '255,240,200' },
    green: { sky: ['#2c2e60', '#5a4a8a', '#a86a98', '#f09c98', '#ffdcb8'], far: ['#4c4478', '#705a8c', '#9c7898'], wood: ['#1e2c30', '#2c4844', '#406a58', '#5e9070', '#8cb888', '#c4dca4', '#f4f4cc'], mist: '255,226,206' },
    night: { sky: ['#161230', '#2a1f52', '#4c3274', '#7c4a8c', '#b06c98'], far: ['#241c48', '#382a60', '#523a78'], wood: ['#1c1428', '#2e2038', '#46304a', '#664860', '#8c6878', '#b89094', '#e8c8b8'], mist: '200,160,210' }
  };
  const air = () => { const M = cur(); return AIR[M && M.hue || 'pink'] || AIR.pink; };
  /* one box: 48 by 32, with something in it */
  const boxPic = (v, dark) => { const A = air(), w = A.wood; return pic('box' + (cur().hue || '') + v + '.' + dark, 48, 32, (g) => {
    const D = (c) => mix(c, w[0], [0, 0.32, 0.58, 0.78][dark]);
    R(g, D(w[1]), 0, 0, 48, 32); R(g, D(w[3]), 0, 0, 48, 3); R(g, D(w[4]), 0, 0, 48, 1); R(g, D(w[2]), 0, 0, 3, 32); R(g, D(w[3]), 0, 0, 1, 32); R(g, D(mix(w[0], '#000000', 0.15)), 3, 3, 45, 7); for (let x = 3; x < 48; x += 2) R(g, D(w[0]), x, 10 + (hash(x, v) % 3), 2, 2);
    const n = 1 + v % 3; for (let i = 0; i < n; i++) { const a = INAMES[(v * 5 + i * 7) % INAMES.length], c = item(a, v * 3 + i, false), s = i === 0 && v % 4 === 0 ? 1.4 : 1, x = 6 + i * (n > 2 ? 13 : 19) + v % 4, y = 32 - Math.round(17 * s); g.globalAlpha = [1, 0.62, 0.32, 0.12][dark]; g.drawImage(c, x, y, Math.round(18 * s), Math.round(18 * s)); g.globalAlpha = 1; }
    if (v % 3 === 1) { R(g, D('#e8d8b0'), 16, 1, 15, 4); for (let k = 0; k < 4; k++) R(g, D('#7a6448'), 18 + k * 3, 2, 2, 2); }   /* a name on it */
  }, true); };
  const full = (x, y) => { const t = B.tileAt(x, y); return t === 1 || t === 2 || t === 7; };
  function tileDraw(tx, ty, sx, sy, d, l, r, u) {
    const g = B.ctx, w = air().wood, cx = Math.floor(tx / 3), cy = Math.floor(ty / 2), v = hash(cx, cy) % 26, dark = clamp(Math.floor((d + 1) / 3), 0, 3);
    g.drawImage(boxPic(v, dark), (((tx % 3) + 3) % 3) * T, (((ty % 2) + 2) % 2) * T, T, T, sx, sy, T, T);
    if (d === 0) { R(g, w[1], sx, sy + 7, T, 2); R(g, w[3], sx, sy, T, 7); R(g, w[4], sx, sy + 1, T, 4); R(g, w[6], sx, sy, T, 1); R(g, w[5], sx, sy + 1, T, 1); const q = hash(tx, 5); R(g, w[3], sx + q % 13, sy + 3, 3, 1); if (tx % 6 === 0) { R(g, w[2], sx, sy, 1, 7); R(g, w[2], sx + 3, sy + 3, 1, 1); } if (q % 4 === 0) R(g, 'rgba(' + air().mist + ',.55)', sx + q % 9, sy - 1, 6, 1); }
    if (l) { R(g, w[4], sx, sy + (d ? 0 : 1), 3, T); R(g, w[6], sx, sy + (d ? 0 : 1), 1, T); R(g, w[1], sx + 3, sy + (d ? 0 : 7), 1, T - (d ? 0 : 7)); }
    if (r) { R(g, w[2], sx + 13, sy + (d ? 0 : 1), 3, T); R(g, w[1], sx + 15, sy + (d ? 0 : 1), 1, T); }
    if (u) { R(g, w[2], sx, sy + 12, T, 4); R(g, w[1], sx, sy + 15, T, 1); }
  }
  function tile(t, tx, ty, sx, sy) {
    const M = cur(); if (M.run.tile && M.run.tile(M, t, tx, ty, sx, sy)) return true;
    if (t !== 1 && t !== 7 && t !== 2) return t === 5 ? !!(M.hid5 && M.hid5(tx, ty)) : false;
    let d = 0; while (d < 9 && full(tx, ty - d - 1)) d++; tileDraw(tx, ty, sx, sy, d, !full(tx - 1, ty), !full(tx + 1, ty), ty < B.ROWS - 1 && !full(tx, ty + 1)); return true;
  }
  /* the picture under the lowest row, on tall screens */
  function below(y, h) {
    const g = B.ctx, M = cur(), A = air(); if (M.run.below && M.run.below(M, y, h)) return true; const ox = Math.round(B.camX), a0 = Math.floor(ox / T), a1 = Math.floor((ox + B.W) / T);
    const k = g.createLinearGradient(0, y, 0, y + Math.max(120, h)); k.addColorStop(0, A.sky[3] + '00'); k.addColorStop(Math.min(0.9, 90 / Math.max(120, h)), A.sky[3]); k.addColorStop(1, A.sky[1]); g.fillStyle = k; g.fillRect(0, y, B.W, h);
    for (let c = a0; c <= a1; c++) if (full(clamp(c, 0, B.L.w - 1), B.ROWS - 1)) for (let r = 0; r * T < h; r++) { let d = r + 1; for (let q = 0; q < 8 && full(clamp(c, 0, B.L.w - 1), B.ROWS - 1 - q); q++) d++; tileDraw(c, B.ROWS + r, c * T - ox, y + r * T, d, !full(c - 1, B.ROWS - 1), !full(c + 1, B.ROWS - 1), false); }
    return true;
  }

  /* ---- THE AIR: a pink cloud with shelves in it as far as anybody can see, and slowly turning in between, everything that ever got lost ---- */
  const casePic = (k, v) => pic('case' + (cur().hue || '') + k + '.' + v, [150, 190, 230][k], [260, 300, 340][k], (g) => { const A = air(), c = A.far[k], w = [150, 190, 230][k], h = [260, 300, 340][k], hi = mix(c, '#ffffff', 0.16), lo = mix(c, A.wood[0], 0.35), st = [26, 32, 38][k];
    R(g, c, 0, 0, w, h); R(g, hi, 0, 0, 3, h); R(g, lo, w - 3, 0, 3, h); for (let y = 6; y < h; y += st) { R(g, lo, 4, y, w - 8, st - 5); R(g, hi, 0, y + st - 5, w, 1); let x = 8 + hash(y, v) % 14; while (x < w - 18) { const n = INAMES[hash(x + v * 9, y) % INAMES.length], im = item(n, hash(x, y + v) % 8, true), s = [0.9, 1.15, 1.4][k]; const [q, z] = canvas(16, 16); z.drawImage(im, 0, 0); z.globalCompositeOperation = 'source-atop'; z.fillStyle = c; z.globalAlpha = [0.8, 0.7, 0.55][k]; z.fillRect(0, 0, 16, 16); g.drawImage(q, x, y + st - 5 - Math.round(16 * s), Math.round(16 * s), Math.round(16 * s)); x += Math.round(16 * s) + 3 + hash(x, y) % 16; } } }, true);
  function sky() {
    const M = cur(), g = B.ctx, W = B.W, H = B.H, cx = B.camX, cy = B.lite ? 0 : B.camY, A = air(); g.save(); const up = Math.round(cy * 0.4); if (up) g.translate(0, up);
    const k = g.createLinearGradient(0, -B.VT, 0, H); A.sky.forEach((c, i) => k.addColorStop([0, 0.3, 0.62, 0.86, 1][i], c)); g.fillStyle = k; g.fillRect(0, -B.VT - 4, W, H + B.VT + 90);
    if (M.run.sky) M.run.sky(M, g);
    for (let i = 0; i < 2; i++) { const p = [0.06, 0.16][i], step = [190, 260][i], n0 = Math.floor((cx * p - 240) / step); for (let n = n0; n * step - cx * p < W + 10; n++) { const v = hash(n, i + 3), im = casePic(i, v % 5), x = Math.round(n * step - cx * p + v % 60), y = Math.round([64, 96][i] - (v >> 4) % 70 - cy * [0.06, 0.14][i]); if (v % 7 === 3) continue; g.drawImage(im, x, y); g.fillStyle = A.far[i]; g.fillRect(x, y + im.height, im.width, Math.max(0, H + 60 - y - im.height)); }
      /* mist between them */
      const q = g.createLinearGradient(0, H * 0.35, 0, H + 40); q.addColorStop(0, 'rgba(' + A.mist + ',0)'); q.addColorStop(1, 'rgba(' + A.mist + ',' + [0.62, 0.42][i] + ')'); g.fillStyle = q; g.fillRect(0, H * 0.35, W, H * 0.65 + 60); }
    /* the lights at the end of the hall: a bit nearer every time */
    { const F = M.far, u = clamp(cx / Math.max(1, (M.len || B.L.len) * T), 0, 1), z = F[0] + (F[1] - F[0]) * u; if (z > 0.02) { const x = Math.round(W * (0.86 - u * 0.12)), y = Math.round(128 - cy * 0.05), s = 0.35 + z * 1.5, w = 26 * s, h = 44 * s; B.glowDisc(x, y - h * 0.4, 40 * s, 'rgba(255,240,180,.7)', 0.35 + z * 0.3); R(g, mix('#d8405a', A.far[1], 0.5 - z * 0.4), x - w / 2, y - h, w, h); R(g, mix('#bfe8f4', A.far[1], 0.4 - z * 0.3), x - w / 2 + 2 * s, y - h + 7 * s, w - 4 * s, h * 0.5); R(g, mix('#ffd84a', A.far[1], 0.3 - z * 0.2), x - w / 2 - 2 * s, y - h - 4 * s, w + 4 * s, 8 * s); const n = 12; for (let i = 0; i < n; i++) { const on = (Math.floor(B.frame / 9) + i) % 3 === 0; R(g, on ? '#ffffff' : ['#ff6f8f', '#ffe27a', '#8fe8ff'][i % 3], x - w / 2 - 2 * s + (w + 4 * s) * i / (n - 1) - 1, y - h - 5 * s, Math.max(1, 2 * s), Math.max(1, 2 * s)); } } }
    /* what drifts by */
    for (let i = 0; i < (M.drift != null ? M.drift : B.lite ? 6 : 13); i++) { const p = 0.22 + (i % 4) * 0.07, w = W + 80, x = ((hash(i, 31) % w - cx * p - B.frame * (0.08 + (i % 3) * 0.05)) % w + w) % w - 40, y = 14 + hash(i, 57) % 120 + Math.sin(B.frame / 70 + i * 2) * 6 - cy * 0.1, n = INAMES[hash(i, 5) % INAMES.length], im = item(n, i, false), a = Math.sin(B.frame / 90 + i) * 0.7; g.save(); g.globalAlpha = 0.5 + (i % 4) * 0.1; g.translate(Math.round(x), Math.round(y)); g.rotate(Math.round(a * 8) / 8); g.drawImage(im, -9, -9); g.restore(); }
    g.restore();
  }

  /* ---- PEOPLE ---- */
  const WHO = { mom: 'm', dad: 'd', shad: 's', chenoa: 'c', annie: 'annie' };
  function person(g, who, x, y, face, hop) {
    const im = B.sprite(WHO[who] + 'Stand'); if (!im) return;
    const c = PICS['p' + who] || (() => { const [n, q] = canvas(im.width + 2, im.height + 2); for (const [a, b] of [[0, 1], [2, 1], [1, 0], [1, 2]]) q.drawImage(im, a, b); q.globalCompositeOperation = 'source-in'; q.fillStyle = '#4a2a4a'; q.fillRect(0, 0, n.width, n.height); q.globalCompositeOperation = 'source-over'; q.drawImage(im, 1, 1); return PICS['p' + who] = n; })();
    const bob = Math.floor((B.frame + who.length * 9) / 26) % 2; g.save(); g.translate(Math.round(x), Math.round(y - c.height + 1 + bob - (hop || 0))); if (face < 0) g.scale(-1, 1); g.beginPath(); g.rect(-30, -4, 60, c.height + 3 - bob); g.clip(); g.drawImage(c, -Math.round(c.width / 2), 0); g.restore();
  }
  /* round things with light from the top left: a ball, and a limb between two balls (c: a ramp from dark to light) */
  const RED = ['#3c0f26', '#661a30', '#8f2436', '#b8343c', '#d94f42', '#f07552', '#ffa474', '#ffd6a4'], SHELL = ['#3a2444', '#5c3a5e', '#855676', '#ad7a88', '#cf9f98', '#e8c3aa', '#f8e2c4', '#fff6e2'], WOODY = ['#2e1626', '#4a2430', '#6c3834', '#935238', '#b87242', '#d89a58', '#f0c480', '#ffe8b4'];
  const shade = (c, t, x, y) => c[clamp(Math.floor(t * (c.length - 0.01) + (BAYER[(y & 3) * 4 + (x & 3)] / 16 - 0.47) * 0.8), 0, c.length - 1)];
  const ball = (g, c, cx, cy, rx, ry, f) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, q = u * u + v * v; if (q > 1) continue; const z = Math.sqrt(1 - q); let t = 0.36 + (-u * 0.46 - v * 0.62 + z * 0.42) * 0.62; if (f) t += f(u, v, z, x, y) || 0; g.fillStyle = shade(c, clamp(t, 0, 0.999), x, y); g.fillRect(x, y, 1, 1); } };
  const limb = (g, c, x0, y0, x1, y1, r0, r1) => { const dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy || 1, m = Math.max(r0, r1) + 1; for (let y = Math.floor(Math.min(y0, y1) - m); y <= Math.max(y0, y1) + m; y++) for (let x = Math.floor(Math.min(x0, x1) - m); x <= Math.max(x0, x1) + m; x++) { const k = clamp(((x + 0.5 - x0) * dx + (y + 0.5 - y0) * dy) / L, 0, 1), r = r0 + (r1 - r0) * k, u = (x + 0.5 - x0 - dx * k) / r, v = (y + 0.5 - y0 - dy * k) / r, q = u * u + v * v; if (q > 1) continue; g.fillStyle = shade(c, clamp(0.34 + (-u * 0.44 - v * 0.6 + Math.sqrt(1 - q) * 0.4) * 0.62, 0, 0.999), x, y); g.fillRect(x, y, 1, 1); } };
  /* a claw: palm, a fixed finger and one that opens (o: 0 shut to 1) */
  const claw = (g, x, y, z, a, o) => {
    const at = (r, w) => [x + Math.cos(a + w) * r * z, y + Math.sin(a + w) * r * z], tooth = (p, q) => R(g, '#ffe6c4', p[0], p[1], q || 2, q || 2);
    ball(g, RED, x, y, 10 * z, 9 * z);
    const f1 = at(13, 0.62), f2 = at(23, 0.3), m1 = at(13, -0.5 - o * 0.35), m2 = at(22, -0.12 - o * 0.62); limb(g, RED, x, y, f1[0], f1[1], 7 * z, 5.6 * z); limb(g, RED, f1[0], f1[1], f2[0], f2[1], 5.6 * z, 1.6 * z); limb(g, RED, x, y, m1[0], m1[1], 6 * z, 4.6 * z); limb(g, RED, m1[0], m1[1], m2[0], m2[1], 4.6 * z, 1.4 * z);
    for (const [r, w] of [[15, 0.26], [18, 0.2]]) tooth(at(r, w), Math.max(1, Math.round(1.6 * z))); disc(g, RED[7], x - 4 * z, y - 4 * z, Math.max(1, 1.4 * z));
  };
  /* FINDERS KEEPER: a very big, very old red hermit crab, and what he carries on his back is a shop. He looks to the left; w: 0 to 3, his step; he stands on the lower edge */
  const keeperPic = (w, shut) => pic('keeper' + w + (shut ? 's' : ''), 172, 134, (g) => {
    const G = 134, leg = (x, y, kx, ky, fx, k, c) => { const up = w && (w + k) % 2 ? 3 : 0; if (c === RED) { limb(g, [O], x + 4, y - 1, kx, ky - up, 6, 5); limb(g, [O], kx, ky - up, fx, G - 3 - up, 4.6, 2.4); } limb(g, c, x, y, kx, ky - up, 5, 4); limb(g, c, kx, ky - up, fx, G - 3 - up, 3.6, 1.4); };
    const D = [RED[0], RED[0], RED[1], RED[2], RED[3], RED[3], RED[4]];
    leg(70, 108, 84, 98, 92, 1, D); leg(88, 108, 106, 98, 114, 0, D); leg(104, 106, 126, 98, 136, 1, D);
    /* the shell: old, chipped, wound up to a point at the back */
    ball(g, SHELL, 146, 78, 21, 24, (u, v) => Math.sin(Math.hypot(u, v) * 9) * 0.05); ball(g, SHELL, 158, 60, 11, 13); ball(g, SHELL, 163, 47, 6, 7);
    ball(g, SHELL, 106, 66, 50, 47, (u, v, z, x, y) => { const a = Math.atan2(v - 0.1, u - 0.5), r = Math.hypot(u - 0.5, v - 0.1), k = (r * 3.1 + a / 6.283 + 9) % 1; return (k < 0.13 ? -0.26 : k < 0.24 ? 0.14 : 0) + (hash(x >> 2, y >> 1) % 23 === 0 ? -0.1 : 0); });
    /* the shop, let into the shell: a window full of things, a counter, an awning, a sign */
    R(g, O, 69, 34, 74, 62); for (let y = 0; y < 60; y++) { R(g, shade(WOODY, 0.34 + (y % 10 < 1 ? -0.2 : (hash(y, 3) % 5) * 0.02), 1, y), 70, 35 + y, 72, 1); }
    R(g, WOODY[5], 70, 35, 3, 60); R(g, WOODY[6], 70, 35, 1, 60); R(g, WOODY[2], 139, 35, 3, 60); R(g, '#1c0f22', 75, 44, 62, 42); R(g, '#ffb45a', 75, 44, 62, 1);
    for (let y = 45; y < 86; y++) for (let x = 75; x < 137; x++) { const q = Math.hypot((x - 106) / 34, (y - 50) / 34); if (q < 1 && (1 - q) * 7 > 1 + BAYER[(y & 3) * 4 + (x & 3)] / 5) R(g, q < 0.45 ? '#6a3a34' : '#3e2030', x, y, 1, 1); }
    const row = [['teddy', 0], ['hat', 1], ['umbrella', 4], ['robot', 6], ['cup', 3], ['boot', 0], ['car', 1], ['ball', 5], ['glasses', 0], ['skate', 0]];
    row.forEach(([n, h], i) => g.drawImage(item(n, h, false), 0, 0, 18, 18, 76 + (i % 5) * 12, 48 + (i > 4 ? 21 : 0) + (i % 2), 14, 14)); for (const y of [63, 84]) { R(g, WOODY[5], 75, y, 62, 2); R(g, WOODY[2], 75, y + 2, 62, 1); }
    R(g, O, 64, 86, 84, 9); R(g, WOODY[5], 65, 87, 82, 4); R(g, WOODY[7], 65, 87, 82, 1); R(g, WOODY[3], 65, 91, 82, 3); for (let i = 0; i < 6; i++) R(g, WOODY[1], 76 + i * 13, 91, 1, 3);
    for (let i = 0; i < 11; i++) { const x = 60 + i * 8.4, c = i % 2 ? ['#fff3dc', '#e0c8a8', '#ffffff'] : ['#2f8f7c', '#1f6a62', '#6cc8a8']; for (let y = 0; y < 17; y++) R(g, y < 3 ? c[2] : y > 12 ? c[1] : c[0], x + (y < 9 ? (9 - y) * (5 - i) * 0.1 : 0), 30 + y, 9, 1); oval(g, c[1], x + 4.5, 47, 4, 3); oval(g, c[0], x + 4.5, 46, 4, 2); }
    R(g, O, 78, 10, 58, 17); R(g, WOODY[4], 79, 11, 56, 15); R(g, WOODY[6], 79, 11, 56, 1); R(g, WOODY[2], 79, 25, 56, 1); R(g, '#fff0cc', 82, 14, 50, 9); R(g, O, 86, 26, 2, 5); R(g, O, 126, 26, 2, 5);
    /* what didn't fit in: a chimney, a hockey stick, an umbrella, a patch */
    R(g, O, 139, 12, 11, 20); R(g, '#8a90a8', 140, 13, 9, 18); R(g, '#c8d0dc', 140, 13, 2, 18); R(g, O, 137, 10, 15, 4); R(g, '#a8b0c4', 138, 11, 13, 2);
    limb(g, WOODY, 70, 32, 54, 4, 1.6, 1.6); limb(g, WOODY, 54, 4, 46, 6, 2, 1.6);
    /* the crab himself */
    ball(g, RED, 62, 104, 42, 21, (u, v, z, x, y) => (Math.abs(Math.hypot(u * 1.05, (v + 0.9) * 0.9) - 1.05) < 0.035 ? -0.16 : 0) + (hash(x >> 1, y >> 1) % 19 === 0 && v < 0.1 ? 0.16 : 0));
    for (const [x, y, r] of [[78, 92, 3], [86, 96, 2], [70, 89, 2]]) { disc(g, SHELL[3], x, y, r); disc(g, SHELL[6], x - 0.5, y - 0.5, r - 1); R(g, O, x, y, 1, 1); }
    limb(g, RED, 38, 92, 32, 74, 4.4, 3); limb(g, RED, 56, 88, 55, 70, 4.4, 3);
    const eye = (x, y, r) => { ball(g, ['#a89ab8', '#cfc6dc', '#ece6f2', '#ffffff', '#ffffff'], x, y, r, r); if (shut) { oval(g, RED[4], x, y - 1, r, r - 1); R(g, RED[1], x - r + 1, y + r - 3, r * 2 - 2, 1); } else { oval(g, O, x - 2.5, y + 1, 3, 4); R(g, '#ffffff', x - 5, y - 1, 2, 2); R(g, '#6a5a80', x - 2, y + 3, 1, 1); for (let i = -r; i < r; i++) for (let j = -r; j < -3 + (i > 0 ? 1 : 0); j++) if (i * i + j * j < r * r) R(g, j === -4 + (i > 0 ? 1 : 0) ? RED[1] : i + j < -9 ? RED[6] : RED[4], x + i, y + j, 1, 1); } };
    eye(31, 69, 8); eye(54, 66, 8); limb(g, ['#b8b0c8', '#e4dcec', '#ffffff', '#ffffff'], 24, 59, 37, 58, 2, 1.4); limb(g, ['#b8b0c8', '#e4dcec', '#ffffff', '#ffffff'], 48, 55, 61, 57, 1.4, 2);
    /* reading glasses, pushed down; under them a white moustache, and a mouth that has seen everything */
    for (const [x, y] of [[29, 82], [46, 81]]) { oval(g, '#8a5a1c', x, y, 8, 6); oval(g, '#f0c24a', x, y, 7, 5); oval(g, '#7fb8cc', x, y, 6, 4); oval(g, '#d6f0f4', x - 1, y - 1, 4, 2); } R(g, '#f0c24a', 36, 80, 3, 2); line(g, '#f0c24a', 53, 80, 64, 84, 1);
    const wh = ['#a89cb8', '#d8d0e0', '#f6f0f6', '#ffffff', '#ffffff']; limb(g, wh, 37, 94, 24, 100, 4, 1.4); limb(g, wh, 39, 94, 53, 99, 4, 1.4); limb(g, wh, 24, 100, 19, 97, 1.4, 1); limb(g, wh, 53, 99, 58, 95, 1.4, 1); R(g, RED[0], 33, 102, 11, 2); R(g, RED[1], 32, 101, 2, 1); R(g, RED[1], 43, 101, 2, 1);
    leg(82, 114, 100, 102, 108, 0, RED); leg(64, 118, 78, 106, 86, 1, RED); leg(98, 110, 118, 100, 128, 1, RED);
  });
  const clawPic = (big, o) => pic('claw' + big + o, big ? 62 : 44, big ? 58 : 40, (g) => { if (big) { limb(g, RED, 56, 50, 40, 44, 5, 5); claw(g, 32, 34, 1.22, -2.3, o / 2); } else { limb(g, RED, 40, 32, 28, 30, 3.4, 3.4); claw(g, 20, 24, 0.78, -2.5, o / 2); } });
  /* o: { talk, walk (px he has walked), shut (eyes), ring (0 to 1: the bell swings), up (0 to 1: the big claw is raised), hold: a function that draws what he polishes } */
  function keeper(g, x, y, face, o) {
    o = o === true ? { talk: 1 } : o || {}; const f = B.frame, w = o.walk != null ? 1 + Math.floor(o.walk / 7) % 2 : 0, blink = o.shut || f % 210 < 7, br = w ? w - 1 : Math.round(Math.sin(f / 34) * 0.8 + 0.4), c = keeperPic(w, blink);
    flip(g, x, y, -face, (q) => {
      const ant = (x0, y0, a) => { let px = x0, py = y0, d = a; for (let i = 0; i < 24; i++) { d += 0.035 + Math.sin(f / 26 + i / 9 + a) * 0.02; px += Math.cos(d) * 2; py += Math.sin(d) * 2; R(q, O, px - 1, py - 1, 3, 3); R(q, i % 6 < 2 ? RED[6] : RED[4], px, py, i < 14 ? 2 : 1, i < 14 ? 2 : 1); } };
      const X = -62, Y = -133 + br; ant(X + 27, Y + 90, -2.5); ant(X + 40, Y + 86, -2.05);
      q.drawImage(c, X, Y);
      /* the bell under the awning */
      const s = (o.ring || 0) * Math.sin(f / 2.2) * 5, bx = X + 146, by = Y + 49; line(q, O, bx, by, bx + s / 2, by + 5, 1); oval(q, O, bx + s, by + 9, 6, 6); oval(q, '#c8862a', bx + s, by + 9, 5, 5); oval(q, '#f6cc58', bx + s - 1, by + 8, 3, 3); R(q, '#fff6c8', bx + s - 3, by + 6, 2, 2); R(q, O, bx + s - 7, by + 13, 14, 3); R(q, '#e8b040', bx + s - 6, by + 13, 12, 1); disc(q, O, bx + s * 1.5, by + 17, 2); 
      q.drawImage(clawPic(0, o.talk && (f >> 3) % 3 === 0 ? 1 : 0), X + 44, Y + 95 + Math.round(Math.sin(f / 9) * (o.hold ? 1.5 : 0)));
      if (o.hold) o.hold(q, X + 56, Y + 106);
      q.save(); q.translate(X + 108, Y + 19); q.scale(face < 0 ? 1 : -1, 1); text(q, 'FOUND', 0, 1, '#96283a', 10, false); q.restore();
      const u = o.up || 0, t = o.talk ? Math.round(Math.sin(f / 7) * 2) : 0; q.drawImage(clawPic(1, o.talk ? (f >> 3) % 3 : u > 0.5 ? 2 : 0), X - 26 - u * 4, Y + 66 - u * 16 + t);
    });
  }

  /* ---- SAME: he copies everything, three beats later ---- */
  function sameDraw(g, x, y, S) {
    const sq = S.sq > 0 ? (S.sq > 5 ? 2 : 1) : 0, d = S.face < 0 ? -1 : 1, by = y - (S.up || 0), off = S.ear > 0; x = Math.round(x);
    for (const w of [-8, -1, 7]) { const wy = by - 3 + (S.g ? 0 : 1); disc(g, O, x + w + 0.5, wy, 3.6); disc(g, '#5a5a70', x + w + 0.5, wy, 2.4); R(g, '#c9c5cf', x + w + ((S.t || 0) >> 3) % 2, wy - 1, 1, 1); }
    const top = by - 18 + sq, bh = 14 - sq; R(g, O, x - 12, top, 24, bh); R(g, O, x - 11, top - 1, 22, bh + 1); R(g, '#e8eef4', x - 11, top + 1, 22, bh - 2); R(g, '#ffffff', x - 11, top, 22, 2); R(g, '#b4c0d0', x - 11, by - 7, 22, 2); R(g, '#8b98ac', d > 0 ? x - 11 : x + 9, top + 2, 2, bh - 4); R(g, '#f08a3a', x - 11, by - 8, 22, 2);
    if (S.scarf) { R(g, '#3f78c8', x - 12, by - 9, 24, 4); R(g, '#78a8ec', x - 12, by - 9, 24, 1); R(g, '#3f78c8', x - d * 12 - 2, by - 7, 4, 8 + Math.round(Math.sin(B.frame / 12))); }
    const blink = off || B.frame % 170 < 6; for (const q of [-4.5, 4.5]) { const ex = x + q + d * 3, ey = top + 5; disc(g, O, ex, ey, 4.6); disc(g, off ? '#6a7084' : '#fff6c0', ex, ey, 3.6); if (!blink) { const px = Math.round(ex + d * 1.2) - (d < 0 ? -1 : 1); R(g, O, px, ey - 1, 2, 3); R(g, '#ffffff', px, ey - 1, 1, 1); } else if (!off) R(g, '#c4cede', ex - 3, ey - 3, 7, 5); }
    line(g, O, x - d * 8, top, x - d * 10, top - 8 + Math.sin(B.frame / 14) * 1.2, 1); disc(g, '#8fe8ff', x - d * 10, top - 9, 1.8);
  }
  function sameTick(M) {
    const S = M.same, P = B.P; if (!S) return; S.t++; if (S.sq > 0) S.sq--; if (S.ear > 0) S.ear--; if (S.heart > 0) S.heart--;
    if (!S.met) { if (P.x + 5 > S.x - 10 && P.onGround && !P.dead) { S.met = 1; say(S.x, S.f - 28, 'BEEP!', '#8fe8ff', 50); tone(880, 0.12, 'square', 0.04); tone(1175, 0.2, 'square', 0.04); } else return; }
    if (!P.dead) { S.q.push({ x: P.x + 5, f: P.y + P.h, g: P.onGround ? 1 : 0, face: P.face || 1, kick: M.recKick || null, ear: M.recEar ? 1 : 0, j: S.lg && !P.onGround && P.vy < -1 ? 1 : 0 }); S.lg = P.onGround; } M.recKick = null; M.recEar = 0;
    if (S.stay) return;
    if (S.q.length > LAG) { const r = S.q.shift(), g0 = S.g; S.x = r.x; S.f = r.f; S.g = r.g; S.face = r.face; if (r.g && !g0) { S.sq = 8; if (++S.n % 5 === 1 && Math.abs(P.x - S.x) < 12 * T) say(S.x, S.f - 32, 'SAME.', '#8fe8ff', 36); } if (r.j) tone(523, 0.08, 'square', 0.025, 300); if (r.ear) S.ear = 60; if (r.kick) { fire(M, r.kick.k, r.kick.x, r.kick.y, r.kick.vx, r.kick.vy, 1, r.kick.c); S.sq = 6; } }
    /* side by side, not one behind the other */
    const near = Math.abs(S.x - P.x - 5) < 15 && Math.abs(S.f - P.y - P.h) < 12 && P.onGround && Math.abs(P.vx) < 0.4; S.shx += clamp((near ? -(P.face || 1) * 22 - (S.x - P.x - 5) : 0) - S.shx, -2, 2);
  }

  /* ---- THINGS THAT FLY AND STICK ---- */
  const tone = (f, len, type, vol, slide) => B.AudioSys.tone(f, len, { type: type || 'triangle', vol: vol || 0.08, slide: slide || f });
  function say(x, y, w, c, t, z) { const M = cur(); if (M.words.length > 8) M.words.shift(); M.words.push({ x: x, y: y, w: w, c: c || '#fffbe0', t: 0, len: t || 60, z: z || 14 }); }
  /* cue(k): talk row k of this level now; again: also if it was said before. soon(k): it waits until nobody else is talking */
  function cue(k, again) { const M = cur(), t = B.L.talk && B.L.talk.find((q) => q.cue === k || Math.round(q.x / T) === M.cues + 4 * k); if (!t || M.said[k] && !again) return false; M.said[k] = 1; t.cue = k; t.x = B.P.x - 40; t.done = false; return true; }
  function soon() { const M = cur(); for (const k of arguments) if (!M.said[k] && !M.cq.includes(k)) M.cq.push(k); }
  /* what a kind of thing is: { w, h: how big; draw(g, thing, x, y): round its middle; stick: false (it never sticks); land(thing): after it stuck; spring: how much higher he jumps off it } */
  function kind(n, o) { KINDS[n] = Object.assign({ w: 26, h: 10 }, o); }
  kind('cushion', { spring: 0.9, draw: (g, t, x, y) => { const c = cushionPic(t.c | 0, t.by ? 1 : 0, t.sq > 0 ? 1 : 0); g.drawImage(c, x - 14, y - 6 + (t.sq > 0 ? 1 : 0)); } });
  const cushionPic = (h, small, sq) => pic('cu' + h + small + sq, 26, 10 - sq, (g) => { const c = small ? HUES[6] : HUES[h % 8], y = 10 - sq; R(g, c[0], 2, 0, 22, y); R(g, c[0], 0, 2, 26, y - 4); R(g, c[1], 2, 0, 22, 2); R(g, c[1], 1, 2, 3, 2); R(g, c[2], 1, y - 3, 24, 2); R(g, c[2], 3, y - 1, 20, 1); disc(g, c[2], 13, 4, 1.4); R(g, c[1], 5, 4, 5, 1); R(g, '#fff6d8', 0, 1, 2, 2); R(g, '#fff6d8', 24, 1, 2, 2); });
  function fire(M, k, x, y, vx, vy, by, c, own) { const K = KINDS[k], t = own || { k: k, c: c }; Object.assign(t, { k: k, c: c, x: x, y: y, vx: vx, vy: vy, st: 'fly', by: by, go: 0, x0: x, y0: y, a: 0, t: 0, sq: 0, on: null }); if (!own) M.things.push(t); if (!t.pad) padFor(M, t); t.w = K.w; t.h = K.h; tone(by ? 420 : 300, 0.12, 'triangle', by ? 0.04 : 0.09, by ? 760 : 620); return t; }
  function padFor(M, t) { const m = { kind: 'pad', ride: 'moon', own: true, x: 0, y: -999, x0: 0, y0: 0, w: 26, h: 6, dx: 0, dy: 0, off: true, thing: t, f: (m) => { const t = m.thing; if (t.st !== 'stuck') { m.off = true; return; } if (t.on) { t.x = t.on.x + t.ox; t.y = t.on.y + t.oy; } m.off = !!t.noPad; m.w = t.w; m.x = t.x - t.w / 2; m.y = t.y - t.h / 2 + (t.dip || 0); } }; t.pad = m; M.tw.movers.push(m); M.tw.on = true; }
  /* one step of a flight. Returns null (goes on), or what it met: { x, y: where it comes to rest, how: 'wall' | 'thing' | 'target' | 'lost', at } */
  function step(M, f, n) {
    const w = f.w / 2, h = f.h / 2;
    for (let i = 0; i < n; i++) {
      f.x += f.vx / n; f.y += f.vy / n; f.go += Math.hypot(f.vx, f.vy) / n; const d = f.vx > 0 ? 1 : -1;
      for (const q of M.targets) { if (q.off || q.kinds && !q.kinds.includes(f.k)) continue; if (f.x + w > q.x && f.x - w < q.x + q.w && f.y + h > q.y && f.y - h < q.y + q.h) return { x: f.x, y: f.y, how: 'target', at: q }; }
      if (f.vx) { const c = Math.floor((f.x + d * w) / T), r = Math.floor(f.y / T); if (B.solid(c, r)) return { x: d > 0 ? c * T - w : (c + 1) * T + w, y: f.y, how: 'wall', d: d }; }
      if (f.vy < 0) { const r = Math.floor((f.y - h) / T); if (B.solid(Math.floor(f.x / T), r) || B.solid(Math.floor((f.x + d * (w - 3)) / T), r)) { f.y = (r + 1) * T + h; f.vy = 0; f.vx = d * 9; } }   /* under a ceiling it slides along */
      if (f.vy > 0) { const r = Math.floor((f.y + h) / T); if (B.solid(Math.floor(f.x / T), r)) return { x: f.x, y: r * T - h, how: 'wall', d: d }; }
      for (const q of M.things) if (q.st === 'stuck' && !q.noStick && q !== f.me && Math.abs(q.x - f.x) < (q.w + f.w) / 2 && Math.abs(q.y - f.y) < (q.h + f.h) / 2 + 1) return { x: q.x - d * (q.w + f.w) / 2, y: q.y + clamp(f.y - q.y, -3, 7), how: 'thing', at: q, d: d };
      if (f.go > (KINDS[f.k].range || RANGE)) return { x: f.x, y: f.y, how: 'lost' };
    }
    return null;
  }
  const aim = () => { const P = B.P, d = P.face || 1; return P.onGround ? { x: P.x + 5 + d * 4, y: P.y + P.h - 9, vx: d * 9, vy: 0 } : { x: P.x + 5 + d * 4, y: P.y + 8, vx: d * 6.6, vy: -6.6 }; };
  function land(M, t, e) {
    const K = KINDS[t.k], q = e.at; if (e.how === 'lost') { back(M, t); return; }
    if (e.how === 'target') { const r = q.hit(t, e); if (r === 'stop' || r === 'lost') { back(M, t); return; } if (r === 'pass') { return; } if (r === 'gone') { t.st = 'gone'; return; } if (r) Object.assign(e, r); }
    if (K.stick === false) { back(M, t); return; }
    t.x = e.x; t.y = e.y; t.st = 'stuck'; t.t = 0; t.sq = 10; t.vx = t.vy = 0; t.dip = 0; if (q && q.on) { t.on = q.on; t.ox = t.x - q.on.x; t.oy = t.y - q.on.y; } else if (q && q.carry) { t.on = q.carry; t.ox = t.x - q.carry.x; t.oy = t.y - q.carry.y; }
    B.dust(t.x + (e.d || 1) * 12, t.y, 5, 'rgba(255,240,220,.85)'); tone(t.by ? 330 : 220, 0.1, 'square', t.by ? 0.03 : 0.06, 150); B.SFX.thud && !t.by && B.SFX.thud(); if (!t.by) { B.haptic(8); M.stats.stuck++; }
    if (!t.by) { const mine = M.things.filter((z) => z.st === 'stuck' && !z.by && !z.keep); if (mine.length > (M.max || 5)) back(M, mine.sort((a, b) => b.t - a.t)[0]); }
    if (K.land) K.land(t, e, M); if (M.run.stuck) M.run.stuck(M, t, e);
  }
  /* it lets go: Same's are gone, his own come back to him */
  function back(M, t) { if (t.st === 'back' || t.st === 'gone') return; B.dust(t.x, t.y, 4, 'rgba(255,240,220,.7)'); if (t.by) { t.st = 'gone'; return; } t.st = 'back'; t.t = 0; t.x0 = t.x; t.y0 = t.y; t.on = null; tone(500, 0.12, 'triangle', 0.04, 260); }
  function take(M, t) { t.st = 'held'; t.t = 0; if (!M.held.includes(t)) M.held.push(t); tone(660 + M.held.length * 110, 0.09, 'triangle', 0.08); }
  const owned = (M) => M.things.filter((t) => !t.by && t.own && t.st !== 'gone').length;
  function thingsTick(M) {
    const P = B.P;
    if (P.kicks !== M.kn) { M.kn = P.kicks; if (P.kicks) M.kd = 3; }
    if (M.kd > 0 && --M.kd === 0 && !P.dead) kicked(M);
    for (const p of M.piles) { if (p.sh > 0) p.sh--; if (P.dead || Math.abs(P.x + 5 - p.x) > 16 || Math.abs(P.y + P.h - p.y) > 14) { p.in = 0; continue; } if (p.n > 0 && owned(M) < M.cap && !(p.wait > B.frame)) { p.n--; p.wait = B.frame + 7; const t = { k: p.k, c: p.c != null ? p.c : hash(p.n, p.x) % 5, own: true, x: p.x, y: p.y - 8, by: 0 }; t.w = KINDS[p.k].w; t.h = KINDS[p.k].h; M.things.push(t); padFor(M, t); take(M, t); if (M.run.took) M.run.took(M, t, p); } else if (p.n > 0 && !p.in) p.sh = 12; p.in = 1; }
    for (const t of M.things) {
      t.t++; if (t.sq > 0) t.sq--;
      if (t.st === 'fly') { if (KINDS[t.k].fly) KINDS[t.k].fly(t, M); const e = step(M, t, 4); t.a += 0.4; if (e) land(M, t, e); }
      else if (t.st === 'stuck') { const on = P.rideM === t.pad && P.onGround; if (on && !t.was) { t.sq = 8; t.dv = 1.1; tone(180, 0.08, 'triangle', 0.05, 130); } t.was = on; t.dv = (t.dv || 0) * 0.8 + ((on ? 2 : 0) - (t.dip || 0)) * 0.12; t.dip = (t.dip || 0) + t.dv; if (t.by && t.t > HOLD1) back(M, t); if (!t.by && !t.keep && !on && !P.dead && Math.abs(t.x - P.x) > (M.leave || 17) * T) back(M, t); }
      else if (t.st === 'back') { const u = Math.min(1, t.t / 26), tx = P.x + 5, ty = P.y - 8 - M.held.length * 8; t.x = t.x0 + (tx - t.x0) * u * u; t.y = t.y0 + (ty - t.y0) * u - Math.sin(u * 3.14) * 40; t.a += 0.3; if (u >= 1 && !P.dead) take(M, t); }
      else if (t.st === 'drop') { t.vy = Math.min(5, (t.vy || 0) + 0.2); t.y += t.vy; const r = Math.floor((t.y + 6) / T); if (B.solid(Math.floor(t.x / T), r) && t.vy > 0) { t.y = r * T - 6; if (t.vy > 1.6) { t.vy *= -0.4; B.dust(t.x, t.y + 5, 4, 'rgba(255,240,220,.8)'); tone(170, 0.08, 'triangle', 0.06); } else t.vy = 0; } if (!P.dead && Math.abs(P.x + 5 - t.x) < 17 && Math.abs(P.y + 9 - t.y) < 20 && t.t > 14 && owned(M) < M.cap) { t.own = true; take(M, t); if (M.run.took) M.run.took(M, t, null); } }
    }
    M.things = M.things.filter((t) => t.st !== 'gone' || (M.tw.movers.splice(M.tw.movers.indexOf(t.pad), 1), false)); M.held = M.held.filter((t) => t.st === 'held');
    /* what he carries sways a bit behind him, the higher the more */
    M.sway += (clamp(-P.vx * 1.6, -5, 5) - M.sway) * 0.16;
  }
  function kicked(M) {
    const P = B.P, d = P.face || 1; if (M.run.kick && M.run.kick(M, d)) return;
    if (M.pipe && pipeKick(M)) return;
    if (M.held.length && !M.noKick) { const t = M.held.shift(), a = aim(); if (M.run.aim) M.run.aim(M, a, t); M.recKick = { k: t.k, x: a.x, y: a.y, vx: a.vx, vy: a.vy, c: t.c }; fire(M, t.k, a.x, a.y, a.vx, a.vy, 0, t.c, t); M.stats.kicks++; B.dust(P.x + 5 + d * 8, P.y + 14, 3, 'rgba(255,240,220,.8)'); return; }
    /* empty hands: a kick takes a thing down again */
    const hit = M.things.find((t) => t.st === 'stuck' && !t.by && !t.keep && (t.x - P.x - 5) * d > -8 && Math.abs(t.x - P.x - 5) < t.w / 2 + 20 && Math.abs(t.y - P.y - 9) < 16); if (hit) { say(hit.x, hit.y - 14, 'POP!', '#ffe27a', 24); back(M, hit); }
  }
  /* something falls off a shelf for him */
  function drop(M, k, x, y, c) { const t = { k: k, c: c == null ? hash(M.t, 3) % 5 : c, x: x, y: y, vy: 0, st: 'drop', t: 0, by: 0, own: false, w: KINDS[k].w, h: KINDS[k].h, a: 0 }; M.things.push(t); padFor(M, t); return t; }

  /* ---- THE BRASS PIPE. He knocks, and something knocks back ---- */
  function pipeKick(M) {
    const P = B.P, Z = M.pipe, d = P.face || 1, x = P.x + 5 + d * 12, s = Z.spots.find((q) => Math.abs(q.x - x) < 17 && P.y + 14 > Z.y && P.y < q.y + 10); if (!s && !(Math.abs(P.y + 6 - Z.y) < 15 && x > Z.x0 && x < Z.x1)) return false;
    Z.n++; Z.at = x; Z.wave.push({ x: x, t: 0, d: 0 }); Z.times.push(M.t); if (Z.times.length > 24) Z.times.shift(); Z.shake = 14; M.recEar = 1; say(x, P.y - 14, ['BONK!', 'BONK!', 'BONG!'][Z.n % 3], '#ffd27a', 34); clank(1); B.haptic(14); B.shake(2);
    if (Z.dead) { if (M.run.knock) M.run.knock(M, Z.n, s, rhythm(Z)); return true; } Z.ans = Z.ans > 0 ? Z.ans : 46; Z.spot = s || { x: x, y: Z.y }; return true;
  }
  const clank = (v, f) => { f = f || 392; tone(f, 0.35, 'triangle', 0.13 * v, f * 0.98); tone(f * 2.76, 0.2, 'sine', 0.06 * v); tone(f * 5.4, 0.07, 'square', 0.015 * v); };
  /* good night: three quick ones and a slow one */
  const rhythm = (Z) => { const q = Z.times.slice(-4); if (q.length < 4) return ''; const a = q[1] - q[0], b = q[2] - q[1], c = q[3] - q[2]; return a < 44 && b < 44 && c > Math.max(a, b) * 1.35 && c < 130 ? 'night' : ''; };
  function pipeTick(M) {
    const Z = M.pipe; if (!Z) return; if (Z.shake > 0) Z.shake--; for (const w of Z.wave) { w.t++; w.d += 7; } Z.wave = Z.wave.filter((w) => w.t < 90);
    if (Z.ans > 0 && M.t - Z.times[Z.times.length - 1] > 34 && --Z.ans === 0) { const s = Z.spot, r = rhythm(Z), n = r ? 4 : clamp(M.run.answers ? M.run.answers(M) : 2 + Z.n % 2, 1, 4); Z.beats = []; for (let i = 0; i < n; i++) Z.beats.push(r && i === 3 ? 58 : i * 14); Z.bt = 0; Z.r = r; }
    if (Z.beats) { if (Z.beats.includes(Z.bt)) { clank(0.8, 330); Z.shake = 10; Z.wave.push({ x: Z.spot.x + 60, t: 0, d: 0 }); say(Z.spot.x + 14 + (Z.bt % 5) * 7, Math.max(Z.y + 26, B.camY + 40), 'KNOCK', '#c79bff', 30, 12); } if (++Z.bt > Z.beats[Z.beats.length - 1] + 14) { Z.beats = null; if (!(M.run.knock && M.run.knock(M, Z.n, Z.spot, Z.r)) && owned(M) < M.cap && !M.things.some((t) => t.st === 'drop')) drop(M, Z.gives || 'cushion', Z.spot.x + 26 * (B.solid(Math.floor((Z.spot.x + 30) / T), Math.floor((B.P.y + 8) / T)) ? -1 : 1), Z.y + 10); } }
  }
  const pipeBit = (v) => pic('pipe' + v, v ? 12 : 96, v ? 48 : 12, (g) => { const L = v ? 48 : 96; for (let i = 0; i < 12; i++) { const c = ['#6a3e18', '#a8682a', '#e0a040', '#ffd880', '#fff2c0', '#ffd880', '#eab04c', '#d09038', '#b87830', '#9c6026', '#7c481c', '#54300f'][i]; if (v) R(g, c, i, 0, 1, L); else R(g, c, 0, i, L, 1); } for (const e of v ? [0] : [0]) { if (v) { R(g, '#8a5420', 0, e, 12, 7); R(g, '#e8b050', 2, e, 5, 7); R(g, '#fff2c0', 3, e, 1, 7); } else { R(g, '#8a5420', e, 0, 7, 12); R(g, '#e8b050', e, 2, 7, 4); R(g, '#fff2c0', e, 3, 7, 1); } } });
  function pipeDraw(M, g, ox) {
    const Z = M.pipe; if (!Z) return; const jig = Z.shake > 0 ? Math.round(Math.sin(Z.shake * 2.4) * Z.shake / 5) : 0, y = Z.y - 7 + jig;
    for (let x = Z.x0; x < Z.x1; x += 96) if (seen(x, 98)) { const w = Math.min(96, Z.x1 - x) + 2; g.drawImage(pipeBit(0), 0, 0, w, 14, Math.round(x - ox) - 1, y, w, 14); if ((x / 96 | 0) % 2 === 0) { R(g, O, x - ox + 46, y - 60, 3, 60); R(g, '#8a5420', x - ox + 47, y - 60, 1, 60); } }
    for (const s of Z.spots) if (seen(s.x - 12, 24)) { const X = Math.round(s.x - ox); for (let q = Z.y + 5; q < s.y - 6; q += 48) { const h = Math.min(48, s.y - 6 - q) + 2; g.drawImage(pipeBit(1), 0, 0, 14, h, X - 7, q + jig, 14, h); } R(g, O, X - 10, s.y - 8 + jig, 20, 10); R(g, '#e8b050', X - 9, s.y - 7 + jig, 18, 8); R(g, '#fff2c0', X - 9, s.y - 6 + jig, 18, 2); R(g, '#7c481c', X - 9, s.y - 1 + jig, 18, 2); if (!Z.dead && Math.abs(B.P.x + 5 - s.x) < 60 && !(Z.ans > 0) && !Z.beats && (Z.show || M.held.length === 0)) keyTag(g, X, s.y - 34, 'KNOCK'); }
    for (const w of Z.wave) { g.globalAlpha = 1 - w.t / 90; for (const d of [-1, 1]) { const x = w.x + d * w.d; if (x > Z.x0 && x < Z.x1) { R(g, '#fffbe0', x - ox - 3, y + 1, 6, 12); R(g, '#ffe27a', x - ox - 9 * d - 2, y + 2, 4, 10); } } g.globalAlpha = 1; }
  }
  function keyTag(g, x, y, w, key) { const f = Math.round(Math.sin(B.frame / 9) * 2), W = w.length * 6 + 38; x = clamp(Math.round(x), W / 2 + 4, B.W - W / 2 - 4); y += f; R(g, O, x - W / 2 - 1, y - 9, W + 2, 18); R(g, '#fff3dc', x - W / 2, y - 8, W, 16); R(g, '#ff6fae', x - W / 2 + 2, y - 6, 30, 12); text(g, key || 'KICK', x - W / 2 + 17, y + 1, '#ffffff', 10, false); text(g, w, x + 16, y + 1, O, 10, false); poly(g, '#fff3dc', [[x - 4, y + 8], [x + 4, y + 8], [x, y + 12]]); }

  /* ---- BUILDING A LEVEL ---- */
  function open(def, s2, tw, w, up) { tw.on = true; s2.moon = { def: def, tw: tw, w: w, up: up, run: LEVELS[String(def.id || '').replace(/^lab-w/, '')] || {}, layers: [], rings: [], things: [], held: [], piles: [], targets: [], words: [], said: {}, cq: [], cues: 9999, props: [], fam: [], keep: [], signs: [], hints: [], cap: 3, sway: 0, far: [0.1, 0.2], t: 0, kn: 0, kd: 0, s: {}, stats: { slams: 0, kicks: 0, stuck: 0 } }; }
  function add(M, a, base, set) {
    M.base = base; M.set = set; if (a.cues) M.cues = base + a.cues; if (a.cap) M.cap = a.cap; if (a.max) M.max = a.max; if (a.leave) M.leave = a.leave; if (a.hue) M.hue = a.hue; if (a.far) M.far = a.far; M.len = a.len || a.cues || 0;
    for (const p of a.piles || []) M.piles.push({ x: (base + p[0]) * T + 8, y: (p[1] + 1) * T, k: p[2] || 'cushion', n: p[3] || 1, m: p[3] || 1, c: p[4] });
    if (a.pipe) { const q = a.pipe; M.pipe = { y: q.row * T + 8, x0: (base + q.c0) * T, x1: (base + q.c1) * T, spots: (q.spots || []).map((s) => ({ x: (base + s[0]) * T + 8, y: s[1] * T + 8, c: s[0] })), n: 0, wave: [], times: [], shake: 0, ans: 0, gives: q.gives, dead: q.dead, show: q.show }; }
    for (const f of a.fam || []) M.fam.push({ who: f[0], x: (base + f[1]) * T + 8, y: (f[2] + 1) * T, face: f[3] || 0, hop: 0, vy: 0 });
    for (const f of a.keeper || []) M.keep.push({ x: (base + f[0]) * T + 8, y: (f[1] + 1) * T });
    for (const s of a.signs || []) M.signs.push({ x: (base + s[0]) * T + 8, y: (s[1] + 1) * T, w: String(s[2]).split('|') });
    for (const p of a.props || []) M.props.push({ k: p[0], x: (base + p[1]) * T, y: (p[2] + 1) * T, h: p[3] | 0, z: p[4] === 'big' ? 3 : p[4] || 1 });
    for (const h of a.hints || []) M.hints.push({ a: (base + h[0]) * T, b: (base + h[1]) * T, k: h[2], n: 0 });
    if (a.same !== false) M.same = { x: (base + (a.same == null ? 4 : a.same)) * T, f: (a.sameRow == null ? 12 : a.sameRow) * T, q: [], g: 1, face: 1, t: 0, n: 0, shx: 0, met: a.same == null ? 1 : 0, scarf: !!a.scarf };
    if (M.run.init) M.run.init(M, a, base);
  }

  /* ---- EVERY FRAME ---- */
  function pre() {
    const M = cur(), P = B.P; if (!M) return; M.t++;
    if (M.px != null && !P.dead && Math.abs(P.x - M.px) + Math.abs(P.y - M.py) > 90) { M.lastX = M.px; again(); } M.px = P.x; M.py = P.y;   /* a fall that cost one heart puts him back without telling anybody: that is an `again`, too */
    if (M.onT && !P.onGround && P.vy < -3 && !P.dead) { P.vy -= KINDS[M.onT.k].spring || 0; M.onT.sq = 10; tone(260, 0.12, 'triangle', 0.06, 520); }   /* off a soft thing he jumps a bit higher */
    M.onT = P.onGround && P.rideM && P.rideM.thing && P.rideM.thing.st === 'stuck' ? P.rideM.thing : null;
    if (M.cq.length && !B.line() && M.t > (M.cw || 0)) { cue(M.cq.shift()); M.cw = M.t + 20; }
    pipeTick(M); thingsTick(M); if (M.run.pre) M.run.pre(M); sameTick(M);
    for (const w of M.words) w.t++; M.words = M.words.filter((w) => w.t < w.len);
    if (P.onGround && !P.dead) M.gy = P.y + P.h;
    if (B.L.cleared && !M.quiet) { if (P.onGround && !B.input.left && !B.input.right && B.frame % 42 === 0) { P.vy = -3.6; P.onGround = false; } if (!M.fin) { M.fin = 1; B.confetti(true); } for (const f of M.fam) if (!f.vy && f.hop === 0 && (B.frame + f.who.length * 17) % 46 === 0) f.vy = 1.7; }
    for (const f of M.fam) if (f.vy || f.hop > 0) { f.hop += f.vy; f.vy -= 0.13; if (f.hop <= 0) { f.hop = 0; f.vy = 0; } }
  }
  function again() { const M = cur(); if (!M) return; const P = B.P; M.px = null; for (const t of M.things) if (t.by) t.st = 'gone'; if (M.same) { M.same.q = []; if (M.same.met) { M.same.x = P.x - 14; M.same.f = P.y + P.h; } } for (const h of M.hints) if (M.lastX > h.a && M.lastX < h.b) { if (++h.n === 2) soon(h.k); } M.gy = P.y + P.h; if (M.run.again) M.run.again(M); }
  function slam(x, y) { const M = cur(); if (!M) return; M.stats.slams++; if (M.run.slam) M.run.slam(M, x, y); }

  /* ---- THE CAMERA: it holds still in an ordinary jump, and follows what he stands on ---- */
  function cam(want) {
    const M = cur(), P = B.P; if (!M) return want; if (!P.dead) M.lastX = P.x; if (M.run.cam) { const c = M.run.cam(M, want); if (c != null) return go(c, 0.14); }
    const top = -(B.L.up | 0) * T, feet = P.y + P.h; let to = clamp((M.gy == null ? feet : M.gy) - 172, top, 40);
    if (!P.onGround) { if (P.y < B.camY + 62) to = Math.min(to, P.y - 62); if (feet > B.camY + 196) to = Math.max(B.camY, feet - 186); }
    return go(clamp(to, top, 40), P.onGround ? 0.12 : 0.18);
  }
  const go = (to, k) => { const d = clamp((to - B.camY) * k, -9, 9); return Math.abs(to - B.camY) < 0.6 ? B.camY : B.camY + d / (d < 0 ? 0.10 : 0.06); };

  /* ---- DRAWING ---- */
  function thingDraw(g, t, x, y) { const K = KINDS[t.k]; if (K.draw) K.draw(g, t, Math.round(x), Math.round(y)); }
  function signPic(w) { const n = Math.max(...w.map((s) => s.length)), W = Math.max(34, n * 6 + 12), H = w.length * 10 + 8; return pic('sign' + w.join('|'), W, H + 16, (g) => { R(g, '#6a4028', W / 2 - 9, H, 3, 16); R(g, '#6a4028', W / 2 + 6, H, 3, 16); R(g, '#c88a50', 0, 0, W, H); R(g, '#e8b070', 0, 0, W, 2); R(g, '#8a5430', 0, H - 2, W, 2); R(g, '#fff0cc', 3, 3, W - 6, H - 6); w.forEach((s, i) => text(g, s, W / 2, 9 + i * 10, '#5a2c3a', 10, false)); }); }
  function back_() {
    const M = cur(), g = B.ctx, ox = Math.round(B.camX); if (M.run.back) M.run.back(M, g, ox);
    for (const p of M.props) if (seen(p.x - 8, 16 * p.z + 16)) { const c = item(p.k, p.h, false), s = 18 * p.z; g.drawImage(c, Math.round(p.x - ox), Math.round(p.y - s + p.z), s, s); }
    for (const s of M.signs) if (seen(s.x - 80, 160)) { const c = signPic(s.w); g.drawImage(c, Math.round(s.x - ox - c.width / 2), s.y - c.height + 1); }
    for (const k of M.keep) if (seen(k.x - 130, 260)) keeper(g, k.x - ox, k.y, k.face || (B.P.x > k.x ? 1 : -1), k.talk);
    pipeDraw(M, g, ox);
    for (const f of M.fam) if (!f.off && seen(f.x - 16, 32)) person(g, f.who, f.x - ox, f.y, f.face || (B.P.x + 5 > f.x ? 1 : -1), f.hop);
  }
  function mid() {
    const M = cur(), g = B.ctx, ox = Math.round(B.camX);
    for (const p of M.piles) if (p.n > 0 && seen(p.x - 30, 60)) { for (let i = 0; i < Math.min(p.n, 5); i++) thingDraw(g, { k: p.k, c: p.c != null ? p.c : hash(i, p.x) % 5, sq: 0, a: 0 }, p.x - ox + [0, -13, 13, -5, 8][i] * (p.n > 1 ? 1 : 0) + (p.sh > 0 ? Math.sin(p.sh) * 2 : 0), p.y - KINDS[p.k].h / 2 - (i > 2 ? 10 : 0)); if (Math.abs(B.P.x - p.x) < 9 * T && owned(M) < M.cap) { const X = p.x - ox, Y = p.y - 34 + Math.round(Math.sin(B.frame / 9) * 3); poly(g, O, [[X - 8, Y - 1], [X + 8, Y - 1], [X, Y + 9]]); poly(g, '#ffe27a', [[X - 5, Y], [X + 5, Y], [X, Y + 6]]); } }
    if (M.run.mid) M.run.mid(M, g, ox);
    for (const t of M.things) if (t.st === 'stuck' && seen(t.x - 30, 60)) { const old = t.by && t.t > HOLD1 - 50 && (t.t >> 2) % 2; if (old) g.globalAlpha = 0.4; if (t.by) B.glowDisc(Math.round(t.x - ox), Math.round(t.y), 18, 'rgba(143,232,255,.7)', 0.3); thingDraw(g, t, t.x - ox, t.y + (t.dip || 0)); g.globalAlpha = 1; }
    if (M.same && M.same.met && !M.same.hide) { const S = M.same; sameDraw(g, S.x + S.shx - ox, S.f, S); if (S.heart > 0) text(g, '♥', S.x + S.shx - ox, S.f - 32 - (60 - S.heart % 60) * 0.2, '#ff7a9a', 12); }
    else if (M.same && !M.same.hide && seen(M.same.x - 20, 40)) sameDraw(g, M.same.x - ox, M.same.f, M.same);
  }
  /* the dotted line: what would happen if he kicked now */
  function aimDraw(M, g, ox) {
    const P = B.P; if (!M.held.length || P.dead || M.noKick || B.L.cleared) return; const t = M.held[0], a = aim(), K = KINDS[t.k]; if (M.run.aim) M.run.aim(M, a, t);
    const f = { k: t.k, c: t.c, me: t, x: a.x, y: a.y, vx: a.vx, vy: a.vy, w: K.w, h: K.h, go: 0 }; let e = null, n = 0; const pts = []; while (!e && n++ < 90) { e = step(M, f, 3); pts.push([f.x, f.y]); }
    if (M.softAim && (!e || e.how === 'lost')) pts.length = Math.min(pts.length, 7);
    const good = e && e.how !== 'lost' && !(e.how === 'target' && e.at.test && !e.at.test(t)) && K.stick !== false; pts.forEach((q, i) => { const k = (i * 2 - Math.floor(B.frame / 3)) % 6; if (((i + Math.floor(B.frame / 4)) % 2)) return; const X = q[0] - ox, Y = q[1]; R(g, 'rgba(40,16,40,.7)', X - 2, Y - 2, 4, 4); R(g, good ? '#fff6c0' : '#c8b4c8', X - 1, Y - 1, 2, 2); });
    if (e && !(M.softAim && e.how === 'lost')) { const X = Math.round((e.how === 'target' ? e.at.x + e.at.w / 2 : e.x) - ox), Y = Math.round(e.how === 'target' ? e.at.y + e.at.h / 2 : e.y); if (good) { if (e.how !== 'target') { g.globalAlpha = 0.5 + 0.2 * Math.sin(B.frame / 6); thingDraw(g, { k: t.k, c: t.c, sq: 0, a: 0, ghost: 1 }, X, Y); g.globalAlpha = 1; } else disc(g, 'rgba(255,246,192,.35)', X, Y, 12); } else { line(g, '#ffd0d8', X - 4, Y - 4, X + 4, Y + 4, 2); line(g, '#ffd0d8', X + 4, Y - 4, X - 4, Y + 4, 2); } }
  }
  function over() {
    const M = cur(), g = B.ctx, ox = Math.round(B.camX), P = B.P;
    aimDraw(M, g, ox);
    if (!P.dead) M.held.forEach((t, i) => { const y = P.y - 6 - i * 8 - Math.abs(M.sway) * 0.1 * i, x = P.x + 5 + M.sway * (i + 1) * 0.55; thingDraw(g, t, x - ox, y - Math.max(0, 6 - t.t) * 2); });
    for (const t of M.things) if (t.st === 'fly' || t.st === 'back' || t.st === 'drop') { if (!seen(t.x - 30, 60)) continue; const x = t.x - ox; if (t.st === 'fly') for (let k = 1; k < 5; k++) { g.globalAlpha = 0.34 - k * 0.07; R(g, t.by ? '#8fe8ff' : '#fff6d8', x - t.vx * k * 0.8 - 8, t.y - t.vy * k * 0.8 - 3, 16, 6); } g.globalAlpha = 1; if (t.st === 'back') { g.save(); g.translate(Math.round(x), Math.round(t.y)); g.rotate(Math.round(t.a * 3) / 3); thingDraw(g, t, 0, 0); g.restore(); } else thingDraw(g, t, x, t.y); if (t.st === 'drop' && t.vy === 0) B.glowDisc(x, t.y, 20, 'rgba(255,240,170,.8)', 0.3 + 0.15 * Math.sin(B.frame / 8)); }
    if (M.run.over) M.run.over(M, g, ox);
    const [sL, sR] = B.seen || [0, B.W]; for (const w of M.words) { const half = w.w.length * 4 + 4, x = half * 2 > sR - sL ? (sL + sR) / 2 : clamp(Math.round(w.x) - ox, sL + half, sR - half); g.globalAlpha = Math.min(1, (w.len - w.t) / 12); text(g, w.w, x, Math.round(w.y - Math.min(10, w.t)), w.c, w.t < 6 ? w.z - 6 + w.t : w.z); g.globalAlpha = 1; }
  }
  /* arms up when he is happy */
  function pose() {}

  function look() {
    const M = cur(); if (!M) return null; const P = B.P;
    return Object.assign({ hp: P.hp, camY: B.camY, stats: M.stats, held: M.held.map((t) => t.k + (t.c == null ? '' : t.c)), own: owned(M), things: M.things.map((t) => ({ k: t.k, c: t.c, st: t.st, x: Math.round(t.x || 0), y: Math.round(t.y || 0), by: t.by })), piles: M.piles.map((p) => [Math.round(p.x), p.y, p.k, p.n]), same: M.same ? { x: Math.round(M.same.x), f: Math.round(M.same.f), met: M.same.met } : null, pipe: M.pipe ? { n: M.pipe.n, ans: M.pipe.ans, busy: !!(M.pipe.ans || M.pipe.beats) } : null, face: P.face, ln: B.line ? B.line() : '', cq: M.cq.length, said: Object.keys(M.said).join(',') }, M.run.look ? M.run.look(M) : {});
  }
  const KIT = { T, BEAT, LAG, RANGE, O, R, oval, disc, line, poly, canvas, pic, mix, text, seen, flip, clamp, hash, HUES, ITEM, INAMES, item, air, AIR, person, keeper, ball, limb, shade, sameDraw, say, cue, soon, tone, clank, kind, KINDS, fire, back, take, drop, step, land, owned, keyTag, aim, pipeBit, signPic, cur, get B() { return B; } };
  root.KV_FAR = Object.assign({ level: (id, run) => { LEVELS[id] = run; }, AT: (cues, rows) => rows.map((q, i) => [cues + i * 4, q[0], q[1], q[2] || Math.max(1, Math.min(3.4, 0.7 + q[1].length * 0.045)), 'now']) }, KIT); Object.defineProperty(root.KV_FAR, 'B', { get: () => B });
  root.KV_MOON = {
    WAIT: 54, join: (b) => { B = b; }, open, add, slam, pre, again, cam, sky, tile, below, back: back_, mid, over, pose, look,
    tick() {}, through: () => 0, still: () => { const M = cur(); return !!(M && M.run.still && M.run.still(M)); }, free: () => { const M = cur(); return !!(M && M.run.free && M.run.free(M)); }, under: () => false, stuck: () => true, flip: () => { const M = cur(); return M && M.run.flip ? M.run.flip(M) || 0 : 0; },
    hall: () => { const M = cur(); return M && M.run.hall ? M.run.hall(M) : null; }, lead: () => { const M = cur(); return M && M.run.lead ? M.run.lead(M) : 0; },
    clear: (x0, y0, x1, y1) => { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) / 8); for (let k = 0; k <= n; k++) if (B.solid(Math.floor((x0 + (x1 - x0) * k / n) / T), Math.floor((y0 + (y1 - y0) * k / n) / T))) return false; return true; }
  };
})(typeof self !== 'undefined' ? self : this);
