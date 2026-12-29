/* PAST MOM'S BEDTIME, level 3, Rio: the beach with the round mountain, out on the bay at the last light, the roofs of the hill town (how: looks/kit.js; what with: nye/paint.js) */
window.KV_NYE = window.KV_NYE || {};
window.KV_NYE.ny3 = function (K, G) {
  'use strict';
  const { mix, lit, fade, rnd, S, hash, mod } = K, N = window.KV_NYE.kit(K), OUT = N.OUT, PI = Math.PI;
  const BULB = ['#ffd86a', '#ff8fb4', '#7be8b4', '#8ad0ff'], PAINT = ['#c8605a', '#d09048', '#3f8a8a', '#b8568a', '#6a6ac0', '#5a9a68', '#c87a4a'];

  /* ============ a hill of rock. at(f): how high it is at f = 0..1 of its width. lit from the left, laced, with cracks and a green foot ============ */
  const rock = (P, x, b, w, h, at, C, o) => {
    o = o || {}; const T = (i) => Math.max(0, h * at(Math.max(0, Math.min(1, i / w)))), r = rnd(o.seed || 7);
    for (let i = 0; i < w; i += 1) { const t = Math.round(b - T(i)), sl = (T(i + 5) - T(i - 5)) / 10, g = 1.7 + sl * 0.9 + Math.sin(i / 9) * 0.22; P.R(o.out || lit(C[0], -0.45), x + i, t - 1, 1, 2);
      for (let y = t + 1, k = 0; y < b; y += 3, k++) { const q = g - k * 0.012 + ((hash(i >> 2, y >> 3) % 7) - 3) * 0.05 + (((i & 1) * 2 + (k & 1)) - 1.5) * 0.17; P.R(C[Math.max(0, Math.min(3, Math.round(q)))], x + i, y, 1, 3); }
      if (sl > -0.6) P.R(C[3], x + i, t + 1, 1, 1); }
    /* long streaks where the rain runs down, and bushes at the foot and in the cracks */
    for (let n = 0; n < w / 9; n++) { const i = w * (0.12 + r(0.76)), t = b - T(i), l = T(i) * r(0.14, 0.42), y = t + 6 + r(T(i) * 0.3); for (let q = 0; q < l; q += 2) P.R(fade(C[0], 0.4), x + i + Math.sin(q / 11 + n) * 1.6 + (i - w / 2) / w * q * 0.5, y + q, 1, 2); }
    if (o.green) for (let n = 0; n < w * 0.9; n++) { const i = r(w), H = T(i), f = Math.pow(r(), 1.7) * 0.46, y = b - H * f; if (H < 5) continue; const c = r() > 0.5 ? o.green : lit(o.green, -0.22); P.disc(lit(c, -0.35), x + i, y + 1, 2 + r(2.4)); P.disc(c, x + i, y, 1.6 + r(2)); P.R(lit(c, 0.25), x + i - 1, y - 2, 2, 1); }
  };
  /* the sugar loaf: steep on the left, round on top, a shoulder on the right */
  const loaf = (f) => { const a = Math.sin(Math.min(1, f / 0.42) * PI / 2), c = f <= 0.42 ? Math.pow(a, 0.6) : Math.pow(Math.max(0, Math.cos((f - 0.42) / 0.58 * PI / 2)), 0.52); return c * (0.96 + 0.04 * Math.sin(f * 17)); };
  const hump = (f) => Math.pow(Math.max(0, Math.sin(f * PI)), 0.7) * (0.94 + 0.06 * Math.sin(f * 11 + 1));
  /* a palm that leans. d: which way */
  const palm = (P, x, y, h, c, d, o) => {
    o = o || {}; const k = (q) => x + d * Math.pow(q / h, 1.7) * h * 0.24, W = o.w || 3; for (let q = 0; q < h; q++) { const X = k(q); P.R(OUT, X - 1, y - q, W + 2, 1); P.R(q % 5 ? '#5a465a' : '#3c2e44', X, y - q, W, 1); P.R('#8c7080', X, y - q, 1, 1); }
    const X = k(h) + 1, Y = y - h, s = h / 66; for (const [dx, dy, up] of [[-27, 13, -13], [-32, 0, -13], [-20, -13, -9], [3, -19, -3], [21, -13, -9], [31, 1, -13], [26, 14, -13]]) for (const z of [1, 0]) for (let i = 0; i <= 26; i++) { const f = i / 26, a = X + dx * f * s, b = Y + (dy * f + Math.sin(f * PI) * up) * s, l = Math.max(1, (1 - Math.abs(f - 0.42) * 1.5) * 7 * s); P.R(z ? OUT : i % 3 ? c : lit(c, 0.2), a - z, b - z, 2 + z * 2, l + z * 2); if (!z && i % 2) P.R(lit(c, 0.3), a, b, 1, 1); }
    P.disc(OUT, X, Y + 3, 4); P.disc('#7a5444', X - 1, Y + 3, 2); P.disc('#8f6650', X + 2, Y + 4, 2);
  };
  /* people in white, as they come to the sea on this night */
  const inWhite = (P, x, y, n, h, seed) => {
    const r = rnd(seed * 77 + 5), SK = ['#6e4a48', '#8a5f52', '#5a3c42', '#9a7060'], HR = ['#1e1830', '#33202e', '#2a2038', '#4a3038']; let q = x; const big = h > 18;
    for (let i = 0; i < n; i++) { const H = Math.round(h * (r() < 0.25 ? 0.7 : r(0.9, 1.06))), w = Math.max(3, Math.round(H * 0.27)), t = y - H, hd = Math.max(2, Math.round(H * 0.13)), c = lit('#9a9cc4', r(-0.1, 0.1)), sk = SK[Math.floor(r(4))], hr = HR[Math.floor(r(4))], b = t + hd * 2 + 1, leg = y - Math.round(H * 0.3), skirt = r() < 0.45, up = r() < 0.22;
      if (big) { P.R(OUT, q - 2, b - 1, w + 4, leg - b + 2); P.R(OUT, q + w / 2 - hd - 1, t - 1, hd * 2 + 2, hd * 2 + 2); }
      P.R(sk, q, leg - 1, 2, y - leg + 1); P.R(sk, q + w - 2, leg - 1, 2, y - leg + 1); if (!skirt) { P.R(lit(c, -0.16), q, leg - 2, w, Math.round(H * 0.16)); P.R(lit(c, -0.4), q + w / 2, leg, 1, Math.round(H * 0.14)); }
      P.R(c, q, b, w, leg - b); P.R(lit(c, 0.35), q, b, 1, leg - b); P.R(lit(c, -0.22), q + w - 1, b, 1, leg - b); if (skirt) P.poly(c, [q, leg - H * 0.16, q + w, leg - H * 0.16, q + w + 1.5, leg + 2, q - 1.5, leg + 2]);
      for (const d of [-1, 1]) if (up) P.R(sk, d < 0 ? q - 1 : q + w, b - H * 0.2, 1, H * 0.24); else { P.R(c, d < 0 ? q - 1 : q + w, b, 1, H * 0.13); P.R(sk, d < 0 ? q - 1 : q + w, b + H * 0.13, 1, H * 0.16); }
      P.R(sk, q + w / 2 - 1, b - 1, 2, 1); P.R(hr, q + w / 2 - hd, t, hd * 2, hd * 2); P.R(lit(hr, 0.3), q + w / 2 - hd, t, hd, 1); if (skirt) P.R(hr, q + w / 2 - hd, t + hd, hd * 2, hd + 2); if (big && i % 3 === 0) { P.R('#c87a9a', q + w / 2 + hd - 2, t, 2, 2); } q += w + 3 + r(5); }
  };
  /* a small house with a flat roof, windows, and what stands on top. i: a number that picks everything */
  const casa = (P, x, y, w, h, i, o) => {
    o = o || {}; const c0 = PAINT[mod(i, 7)], c = o.dim ? mix(c0, o.far, o.dim) : c0, t = y - h, k = hash(i, 13);
    P.R(o.dim > 0.5 ? lit(c, -0.45) : OUT, x - 1, t - 1, w + 2, h + 1); P.R(c, x, t, w, h); P.R(lit(c, 0.32), x - 1, t - 1, w + 2, 2); P.R(lit(c, 0.16), x, t, 1, h); P.R(lit(c, -0.24), x + w - Math.max(2, w * 0.14), t + 1, Math.max(2, w * 0.14), h);
    if (w > 26) { if (k % 3 === 0) for (let q = 0; q < h; q += 5) for (let a = (q / 5 % 2) * 4; a < w - 5; a += 9) P.R(lit(c, -0.13), x + a, t + 3 + q, 5, 1); else P.R(lit(c, -0.18), x, y - h * 0.3, w, h * 0.3); }
    const ww = w > 26 ? 9 : w > 15 ? 5 : 3, wh = w > 26 ? 10 : w > 15 ? 6 : 3, n = Math.max(1, Math.floor((w - 4) / (ww + 7))), g = (w - n * ww) / (n + 1); for (let q = t + (w > 26 ? 8 : 4), a = 0; q + wh < y - 1; q += wh + (w > 26 ? 12 : 6), a++) for (let s = 0; s < n; s++) { const on = hash(i * 5 + a, s) % 5 < 3, X = x + g + s * (ww + g); if (w > 26) { P.R(lit(c, 0.4), X - 1, q - 1, ww + 2, wh + 2); N.win(P, X, q, ww, wh, on, k + s + a, { dark: '#22244e' }); P.R(lit(c, 0.4), X - 2, q + wh + 1, ww + 4, 1); if (on) P.glow('#ffb45a', X + ww / 2, q + wh / 2, 13, 0.24); } else { P.R(on ? N.LAMP[(k + s + a) % 5] : lit(c, -0.6), X, q, ww, wh); if (on && ww > 3) P.R('#fff0c0', X, q + 1, ww, 1); } }
    if (w > 26) { if (k % 4 === 0) { P.R(OUT, x + 5, t - 15, 17, 14); P.R('#3f6a9c', x + 6, t - 13, 15, 12); P.R('#6a98c8', x + 5, t - 15, 17, 3); P.R('#6a98c8', x + 6, t - 12, 2, 10); P.R('#2c4c78', x + 17, t - 12, 4, 11); } else if (k % 4 === 1) { P.R(OUT, x + w - 12, t - 15, 1, 14); P.R(OUT, x + w - 17, t - 14, 11, 1); P.R(OUT, x + w - 15, t - 10, 7, 1); } else if (k % 4 === 2) for (let q = 4; q < w - 8; q += 10) { P.R('#8a4a40', x + q, t - 5, 6, 4); P.disc('#3a7058', x + q + 3, t - 7, 3); P.R(['#ff9ab8', '#ffd86a'][q % 2], x + q + 2, t - 9, 2, 2); } }
    else if (w > 15 && k % 3 === 0) { P.R(lit('#3f6a9c', o.dim ? -0.1 : 0), x + 3, t - 6, 7, 5); P.R('#6a98c8', x + 3, t - 6, 7, 1); }
  };
  const board = (P, x, y, s, post, ink) => N.board(P, x, y, s, '#c0ac94', { ink: ink || '#7a2c48', post: post });

  /* ============ 1: the beach, the round mountain and its cable car ============ */
  const far1 = (P, w) => {
    rock(P, 440, 150, 150, 58, hump, ['#173c68', '#1d4a76', '#255a84', '#3a7698'], { seed: 3, out: '#2f6a90' }); rock(P, 540, 150, 190, 38, hump, ['#1a4270', '#20507e', '#28608a', '#3d7a9c'], { seed: 5, out: '#2f6a90' }); rock(P, -20, 150, 130, 40, hump, ['#1a4270', '#20507e', '#28608a', '#3d7a9c'], { seed: 9, out: '#2f6a90' });
    S.ridge(P, w, 143, [[5, 2, 1], [2, 7, 2]], '#163a64', 152, { rim: '#2c668a' }); for (let i = 0; i < 90; i++) P.R(i % 4 ? '#ffd48a' : '#ffffff', hash(i, 1) % w, 141 + hash(i, 2) % 9, 1 + i % 2, 1);
  };
  const LX = 176, LT = 38, MX = 356, MT = 100;   /* the tops of the two hills the cable hangs between */
  const mount1 = (P, w) => {
    const L = []; for (let i = 0; i < 24; i++) L.push([16 + i * 33, i % 3 ? '#ffc870' : '#a8e8ff', 4]); N.sea(P, w, 148, 46, ['#2a7a98', '#175c86', '#0e3e6c'], L, 14);
    P.glow('#8ae0e8', LX, 100, 130, 0.22); rock(P, 104, 151, 176, 151 - LT, loaf, ['#2b3560', '#3b4a72', '#51648a', '#7c94ae'], { seed: 12, green: '#2c6660' }); rock(P, 270, 151, 168, 151 - MT, hump, ['#28345c', '#37476c', '#4a5e80', '#6f8aa2'], { seed: 15, green: '#2f6c62' });
    /* the station on top, all lamps on; a sign for climbers who are up too late */
    P.R(OUT, LX - 15, LT - 7, 32, 9); P.R('#9c94a4', LX - 14, LT - 6, 30, 7); P.R('#f0e0cc', LX - 14, LT - 6, 30, 1); for (let i = 0; i < 6; i++) P.R('#ffd080', LX - 12 + i * 5, LT - 4, 3, 3); P.R(OUT, LX - 1, LT - 17, 2, 10); P.R('#ff8a7a', LX - 1, LT - 18, 2, 2); P.glow('#ffd080', LX, LT - 3, 24, 0.4);
    P.R(OUT, MX - 14, MT - 9, 30, 10); P.R('#9c94a4', MX - 13, MT - 8, 28, 8); P.R('#f0e0cc', MX - 13, MT - 8, 28, 1); for (let i = 0; i < 5; i++) P.R('#ffd080', MX - 10 + i * 5, MT - 6, 3, 3); P.glow('#ffd080', MX, MT - 5, 22, 0.36); P.hang('#c8d8e8', LX + 14, LT - 4, MX - 12, MT - 7, 10); P.hang('rgba(200,216,232,.5)', LX + 14, LT - 1, MX - 12, MT - 4, 10); P.hang('#a8bccc', MX + 14, MT - 6, 474, 146, 8);
    for (let i = 0; i < 26; i++) P.R(i % 3 ? '#ffc870' : '#fff0c0', 116 + (i * 47) % 318, 143 + (i * 5) % 7, 2, 1);
    /* a bright town along the curve of the bay, and little boats on their ropes */
    for (let x = 456, i = 0; x < w + 60; i++) { const b = 16 + hash(i, 4) % 16, h = 20 + hash(i, 9) % 34; N.tower(P, x, 153, b, h, lit('#3c5c8a', (hash(i, 2) % 5 - 2) * 0.05), { share: 0.56, seed: i, gx: 5, gy: 6, roof: ['', 'mast', 'tank'][hash(i, 7) % 3] }); x += b + 1; } P.R('#2c5a5a', 452, 151, w + 62 - 452, 4); for (let x = 456; x < w + 60; x += 9) { P.disc('#2f6a5e', x, 150, 3); if (x % 2) P.R('#ffe0a0', x + 4, 148, 1, 3); }
    N.neon(P, 540, 92, 'SLEEP LATER', '#6fe0d8'); for (const [x, c] of [[66, '#c86a6a'], [306, '#d8a858'], [420, '#5aa0b0'], [640, '#c86a6a']]) { P.poly(OUT, [x - 1, 163, x + 21, 163, x + 17, 169, x + 3, 169]); P.poly('#b8b8d0', [x, 164, x + 20, 164, x + 16, 168, x + 4, 168]); P.R(c, x + 2, 165, 16, 1); P.R('#8a90b0', x + 9, 150, 1, 13); P.R('#ffe6a0', x + 9, 149, 1, 1); }
    P.R('#0e3e6c', 0, 186, w, 8);
  };
  const cab = (P, x, y, c) => { P.R('#c8d8e8', x, y, 1, 5); P.R(OUT, x - 8, y + 5, 17, 11); P.R(c, x - 7, y + 6, 15, 9); P.R('#ffe0a0', x - 6, y + 8, 13, 4); P.R(OUT, x - 2, y + 8, 1, 4); P.R(OUT, x + 3, y + 8, 1, 4); P.R(lit(c, 0.5), x - 7, y + 6, 15, 1); };
  const mountLive = (P, x, t, W, lite) => {
    N.glints(P, x, t, 800, 154, 30, lite ? 10 : 26, '#a8f0f0', W); const go = (d) => { const u = 0.5 + 0.5 * Math.sin(t / 420 + d); return u * u * (3 - 2 * u); };
    for (const [d, c] of [[0, '#d86a5a'], [PI, '#e0a850']]) { const f = 0.06 + go(d) * 0.88, X = x + LX + 14 + (MX - 26 - LX) * f, y = LT - 4 + (MT - LT - 3) * f + Math.sin(f * PI) * 10; if (X > -12 && X < W + 12) cab(P, Math.round(X), Math.round(y), c); }
  };
  /* the wet sand, with candles in it and flowers for the sea */
  const sand1 = (P, w) => {
    P.fadeV(0, 164, w, 28, ['#3a6a80', '#8a7a86', '#9a8288', '#7a6a80'], 7); for (let x = 0; x < w; x++) { const y = 165 + Math.round(Math.sin(x / w * PI * 14) * 2 + Math.sin(x / w * PI * 34) * 1.2); P.hole(x, 160, 1, y - 160); P.R('#b8dce0', x, y, 1, 1); P.R('#5f8a98', x, y + 1, 1, 2); }
    const r = rnd(8); for (let i = 0; i < 90; i++) P.R(i % 2 ? '#a89094' : '#6c5e78', r(w), 171 + r(19), 2 + r(6), 1); for (let i = 0; i < 16; i++) { const x = 18 + i * 49; P.R('#5c5070', x - 4, 178, 10, 2); P.R('#c8c0d0', x, 174, 2, 4); P.R('#ffd890', x, 172, 2, 2); P.glow('#ffb45a', x + 1, 173, 11, 0.55); if (i % 2) for (let q = 0; q < 3; q++) { P.R('#4a7a6a', x + 9 + q * 4, 174, 1, 5); P.disc('#c8c4dc', x + 9 + q * 4, 173, 1.6); } }
    inWhite(P, 44, 181, 8, 15, 4); inWhite(P, 260, 180, 10, 14, 7); inWhite(P, 520, 181, 11, 15, 12); 
    for (const [x, c] of [[180, '#a85a6a'], [440, '#4a8a90'], [690, '#b88a50']]) { P.R(OUT, x - 1, 150, 3, 34); P.R('#a898b0', x, 150, 1, 34); P.poly(OUT, [x, 143, x + 24, 158, x - 23, 158]); P.poly(c, [x, 145, x + 21, 157, x - 20, 157]); P.poly('#b0a4b8', [x, 145, x + 7, 157, x - 6, 157]); }
  };
  const prom1 = (P, w) => {
    /* the pavement of small dark and pale stones, laid in waves, seen a little from above */
    P.R(OUT, 0, 171, w, 3); P.R('#8a7f98', 0, 172, w, 2); P.R('#b0a4b4', 0, 172, w, 1); for (let x = 0; x < w; x++) { const a = Math.round(Math.sin(x / 50 * PI * 2) * 3); P.R('#8c8399', x, 174, 1, 18); for (const q of [0, 9, 18]) { const y = 174 + q + a - 2, t = Math.max(174, y), b = Math.min(192, y + 4 + (q ? 1 : 0)); if (b > t) P.R('#322c4c', x, t, 1, b - t); } } for (let x = 0; x < w; x += 3) for (let y = 175; y < 192; y += 3) if (hash(x, y) % 4 === 0) P.R('rgba(20,16,46,.16)', x, y, 2, 1);
    P.R('rgba(20,18,58,.22)', 0, 172, w, 20);
    palm(P, 36, 174, 66, '#2a6258', 1); palm(P, 66, 174, 48, '#2f6a5c', 1); palm(P, 474, 174, 70, '#2a6258', -1); palm(P, 742, 174, 60, '#2a6258', 1); palm(P, 910, 174, 68, '#2f6a5c', -1);
    /* the kiosk: a round roof, coconuts, a window with a sleepy keeper */
    const k = 230; P.glow('#ffb45a', k + 38, 146, 56, 0.36, 34); P.R(OUT, k + 4, 128, 70, 46); P.R('#3f5a78', k + 5, 129, 68, 44); P.R('#7a4a48', k + 9, 132, 60, 20); P.R('#c88a58', k + 9, 132, 60, 3); P.R('#28405c', k + 5, 153, 68, 20); P.R('#7a94a8', k + 1, 151, 76, 3); P.R(OUT, k + 1, 154, 76, 1); for (let q = 0; q < 6; q++) { P.disc(OUT, k + 13 + q * 7, 147, 4); P.disc('#4a8a5c', k + 13 + q * 7, 147, 3); P.R('#8ac078', k + 11 + q * 7, 145, 2, 1); } P.R('#5a4a70', k + 57, 144, 10, 7); P.disc('#8a6250', k + 62, 140, 4); P.R('#241a30', k + 58, 136, 8, 3); P.R('#241a30', k + 60, 141, 2, 1); P.R('#241a30', k + 63, 141, 2, 1); P.text('Z', k + 67, 134, '#c8c0e0');
    P.poly(OUT, [k + 39, 113, k + 84, 129, k - 6, 129]); P.poly('#3a7a78', [k + 39, 115, k + 80, 128, k - 2, 128]); for (let q = -3; q <= 3; q++) P.ln('#2a5c60', k + 39, 115, k + 39 + q * 12, 128, 1); P.R('#6ab0a4', k - 2, 127, 82, 1); P.R(OUT, k + 14, 159, 49, 11); P.R('#b8a48c', k + 15, 160, 47, 9); P.text('COCO COLD', k + 20, 162, '#5a2c40');
    /* a rail of racing bicycles: no, one bicycle, asleep. A bench, a bin of flowers, a football that waits */
    const b = 392; for (const q of [0, 27]) { P.disc(OUT, b + q, 166, 8); P.disc('#5a5478', b + q, 166, 7); P.disc('#3b4a70', b + q, 166, 5.6); P.R('#8a88a8', b + q, 159, 1, 14); P.R('#8a88a8', b + q - 7, 166, 14, 1); } for (const [a, c, d, e] of [[0, 166, 9, 153], [9, 153, 22, 153], [9, 153, 13, 166], [13, 166, 23, 154], [0, 166, 13, 166], [27, 166, 21, 149]]) P.ln('#c06a5a', b + a, c, b + d, e, 2); P.R(OUT, b + 5, 150, 9, 2); P.R(OUT, b + 18, 148, 8, 2);
    P.R(OUT, 560, 156, 52, 4); P.R('#8a6050', 561, 157, 50, 2); P.R(OUT, 560, 163, 52, 4); P.R('#a47460', 561, 164, 50, 2); for (const q of [565, 604]) P.R(OUT, q, 156, 3, 18);
    inWhite(P, 116, 176, 6, 23, 21); inWhite(P, 326, 176, 3, 23, 23); inWhite(P, 640, 176, 6, 23, 31); inWhite(P, 806, 176, 5, 23, 37); board(P, 498, 143, 'WAVES ARE ASLEEP. SHH', 22); board(P, 846, 146, 'JUMP 7 WAVES THEN BED', 21, '#2a5068');
    P.disc(OUT, 548, 171, 4); P.disc('#b8b4cc', 548, 171, 3); P.R('#3a3454', 547, 170, 2, 2); for (const x of [174, 700]) N.lamp(P, x, 174, 58, '#ffd494', { r: 26 });
  };

  /* ============ 2: out on the bay, at the last light ============ */
  const far2 = (P, w) => {
    const C = ['#543a78', '#64447f', '#775086', '#a06a8c']; rock(P, 40, 152, 200, 62, hump, C, { seed: 4, out: '#8a5a88' }); rock(P, 196, 152, 96, 80, loaf, C, { seed: 6, out: '#8a5a88' }); rock(P, 440, 152, 250, 74, hump, C, { seed: 8, out: '#8a5a88' }); rock(P, 620, 152, 150, 44, hump, C, { seed: 11, out: '#8a5a88' }); S.ridge(P, w, 146, [[3, 3, 1], [2, 8, 2]], '#573c7c', 156, { rim: '#9a6a94' });
  };
  const town2 = (P, w) => {
    const L = [[330, '#ffd0a0', 40], [318, '#ffb080', 24], [346, '#fff0c0', 14]]; for (let i = 0; i < 22; i++) L.push([12 + i * 38, i % 3 ? '#ffb060' : '#ff8a8a', 4]); N.sea(P, w, 150, 44, ['#c8788a', '#6a5aa0', '#2e4688', '#1c3270'], L, 18);
    /* two hills full of houses: far rows dimmer, near rows warmer */
    const hill = (x0, ww, h, s) => { const H = (f) => Math.pow(Math.sin(Math.min(1, Math.max(0, f)) * PI), 0.75) * h; for (let i = 0; i < ww; i++) { const t = 154 - H(i / ww); P.R('#3a3468', x0 + i, t - 2, 1, 156 - t); if (i % 3 === 0) P.disc(i % 2 ? '#3a5a6c' : '#34506a', x0 + i, t - 1, 3 + i % 2); }
      const rows = Math.floor(h / 10); for (let q = rows; q >= 0; q--) { const y = 154 - q * 10; for (let i = 3 + (q % 2) * 6; i < ww - 14;) { const k = hash(i + s, q), b = 11 + k % 9, f0 = i / ww, f1 = (i + b) / ww; if (Math.min(H(f0), H(f1)) > q * 10 + 5 && k % 8) casa(P, x0 + i, y + k % 4, b, 11 + k % 6, k, { dim: 0.2 + q / rows * 0.22, far: '#6a4a86' }); else if (Math.min(H(f0), H(f1)) > q * 10 + 5) P.disc('#3a6a68', x0 + i + 6, y - 5, 6); i += b + 1 + k % 3; } } };
    hill(-70, 340, 82, 3); hill(420, 330, 96, 40);
    /* the quay under them, and a long stair of lamps up the hill */
    P.R('#5a4a72', -70, 153, 344, 4); P.R('#a08aa0', -70, 153, 344, 1); P.R('#5a4a72', 416, 153, 338, 4); P.R('#a08aa0', 416, 153, 338, 1); for (let i = 0; i < 17; i++) { const x = 584 + Math.sin(i / 2.2) * 14, y = 150 - i * 5; P.R('#c8b0b8', x - 4, y, 9, 2); P.R('#8a7490', x - 4, y + 2, 9, 1); if (i % 3 === 0) { P.R('#ffe0a0', x + 6, y - 4, 2, 2); P.glow('#ffc070', x + 7, y - 3, 9, 0.6); } }
    N.string(P, -60, 140, 100, 134, 8, BULB); N.string(P, 100, 134, 258, 146, 8, BULB); N.string(P, 440, 142, 600, 132, 10, BULB); N.neon(P, 474, 100, 'ZZZ CAFE', '#ffc86a', { back: '#4a2850' });
    P.R('#1c3270', 0, 186, w, 8);
  };
  const town2Live = (P, x, t, W, lite) => {
    N.glints(P, x, t, 770, 158, 28, lite ? 10 : 24, '#ffd0a8', W); for (let i = 0; i < 9; i++) { const X = x + 330 + Math.sin(t / 34 + i * 1.7) * (3 + i * 0.8), b = 26 - i * 1.5; if (X > -30 && X < W + 30) P.R('rgba(255,226,170,.5)', X - b / 2, 153 + i * 3.6, b, 1); }
    /* birds on their way to bed */
    const u = x + 780 - mod(t * 0.25, 900); for (let i = 0; i < 5; i++) { const X = u + i * 11, y = 58 + Math.abs(i - 2) * 5 + Math.sin(t / 60 + i) * 2, a = Math.floor(t / 14 + i) % 2; if (X < -8 || X > W + 8) continue; P.R('#3a2c5c', X - 3, y - a, 3, 1); P.R('#3a2c5c', X + 1, y - a, 3, 1); P.R('#3a2c5c', X, y, 1, 1); }
  };
  /* a small island with palms, a lighthouse and somebody large who sleeps */
  const isle = (P, w) => {
    const E = (x0, b, h, c) => { for (let i = 0; i < b; i++) { const H = Math.pow(Math.sin(i / b * PI), 0.55) * h; P.R(c, x0 + i, 184 - H, 1, H + 2); P.R(lit(c, 0.25), x0 + i, 184 - H, 1, 1); } P.R('#c8a8b8', x0 + 4, 185, b - 8, 1); };
    E(40, 110, 15, '#3a4470'); palm(P, 62, 176, 38, '#33566c', -1, { w: 2 }); palm(P, 76, 173, 48, '#3a6274', 1, { w: 2 }); const x = 112; P.poly(OUT, [x - 8, 173, x - 5, 122, x + 6, 122, x + 9, 173]); for (let y = 124; y < 172; y++) { const a = 4 + (y - 124) / 48 * 3, c = Math.floor((y - 124) / 10) % 2 ? '#b85a68' : '#b4a8c4'; P.R(c, x - a, y, a * 2 + 1, 1); P.R(lit(c, 0.3), x - a, y, 1, 1); P.R(lit(c, -0.3), x + a - 1, y, 2, 1); } P.R(OUT, x - 7, 120, 15, 3); P.R('#ffe0a0', x - 3, 112, 7, 8); P.R(OUT, x, 112, 1, 8); P.poly(OUT, [x - 6, 112, x, 105, x + 7, 112]); P.glow('#ffd890', x, 116, 34, 0.7);
    E(630, 186, 12, '#3a4470'); palm(P, 646, 178, 44, '#3a6274', -1, { w: 2 });
  };
  const sail = (P, x, c, s) => {   /* a sailing boat; s: words on the sail */
    P.R(OUT, x + 25, 112, 2, 58); P.R('#8a7aa0', x + 25, 112, 1, 58); P.poly(OUT, [x + 28, 114, x + 28, 166, x + 55, 166]); P.poly(c, [x + 29, 118, x + 29, 165, x + 52, 165]); P.poly(lit(c, 0.22), [x + 29, 118, x + 29, 165, x + 36, 165]); for (let q = 128; q < 164; q += 9) P.R(lit(c, -0.2), x + 29, q, (q - 118) * 0.48, 1); P.poly(OUT, [x + 24, 119, x + 24, 166, x + 3, 166]); P.poly('#a89cc0', [x + 23, 123, x + 23, 165, x + 5, 165]); P.R('#c0b4d0', x + 21, 126, 2, 38); if (s) P.text(s, x + 31, 152, '#f0e0dc');
    P.poly(OUT, [x - 3, 168, x + 61, 168, x + 52, 182, x + 7, 182]); P.poly('#5c3c54', [x - 1, 169, x + 59, 169, x + 51, 181, x + 8, 181]); P.R('#a87a7c', x - 1, 169, 60, 2); P.R(lit(c, -0.1), x + 3, 173, 52, 2); P.R('#ffdc98', x + 25, 110, 2, 2); P.glow('#ffc070', x + 26, 111, 14, 0.7); P.R(fade(c, 0.28), x + 12, 184, 36, 1); P.R(fade('#ffd0a0', 0.24), x + 18, 187, 22, 1);
  };
  const boats2 = (P, w) => {
    P.fadeV(0, 177, w, 17, ['#22407e', '#132c62'], 5); const r = rnd(16); for (let i = 0; i < 100; i++) P.R(fade(i % 3 ? '#a8b8f0' : '#ffb8a0', 0.14 + r(0.2)), r(w), 178 + r(14), 4 + r(12), 1);
    sail(P, 40, '#b85a6c', ''); sail(P, 560, '#c08a4c', 'ZZ'); sail(P, 860, '#3f8a90', '');
    /* the fishing boat: a wheel house, nets, floats, a man who fishes for sleep */
    const f = 236; P.poly(OUT, [f - 6, 158, f + 14, 165, f + 92, 165, f + 116, 156, f + 104, 184, f + 10, 184]); P.poly('#3a6a88', [f - 3, 160, f + 13, 167, f + 92, 167, f + 112, 159, f + 102, 183, f + 11, 183]); P.poly('#b8a4a8', [f - 3, 160, f + 13, 167, f + 92, 167, f + 112, 159, f + 111, 162, f + 92, 170, f + 13, 170, f - 2, 163]); P.R('#a8505c', f + 9, 178, 94, 4); P.text('SLOW FISH', f + 34, 172, '#e8d4c8'); P.box('#a89ab4', f + 24, 140, 34, 26, OUT); P.R('#7a4a5c', f + 21, 136, 40, 5); P.R('#a86a74', f + 21, 136, 40, 1); N.win(P, f + 28, 145, 10, 9, true, 1, { cross: false }); N.win(P, f + 43, 145, 10, 9, true, 6, { cross: false }); P.glow('#ffb45a', f + 40, 149, 32, 0.4); P.R(OUT, f + 40, 112, 2, 24); P.ln(OUT, f + 41, 114, f + 94, 164, 1); P.ln(OUT, f + 41, 114, f, 162, 1); for (let i = 1; i < 8; i++) P.R(BULB[i % 4], f + 41 + i * 6.4, 114 + i * 6, 2, 3); for (let i = 0; i < 4; i++) { P.disc(OUT, f + 66 + i * 7, 163, 4); P.disc(['#b87050', '#a89ab4'][i % 2], f + 66 + i * 7, 163, 3); }
    const m = f + 98; P.R(OUT, m, 147, 9, 12); P.R('#4a4478', m + 1, 148, 7, 11); P.disc('#8a6250', m + 4, 143, 4); P.poly('#b89a68', [m - 4, 141, m + 13, 141, m + 8, 137, m + 1, 137]); P.ln('#a8886a', m + 8, 152, m + 34, 134, 1); P.R('rgba(220,220,240,.5)', m + 34, 134, 1, 48); P.text('Z', m + 14, 130, '#c8c0e8');
    /* a paddle board with a dog asleep on it, a buoy, a rubber duck that is lost */
    const b = 420; P.oval(OUT, b + 30, 180, 32, 4); P.oval('#b88a68', b + 30, 179, 30, 2.6); P.R('#a8505c', b + 8, 179, 44, 1); P.oval(OUT, b + 32, 173, 13, 6); P.oval('#8a6450', b + 32, 173, 12, 5); P.disc(OUT, b + 18, 173, 5.6); P.disc('#a07a60', b + 18, 173, 4.6); P.R('#5a3e3c', b + 20, 169, 3, 6); P.R(OUT, b + 13, 173, 2, 1); P.R(OUT, b + 16, 171, 2, 1); P.text('Z', b + 12, 161, '#c8c0e8'); P.text('Z', b + 17, 154, 'rgba(200,192,232,.6)');
    for (const x of [176, 746]) { P.poly(OUT, [x - 9, 182, x - 4, 158, x + 5, 158, x + 10, 182]); P.poly('#a84e5c', [x - 7, 181, x - 3, 160, x + 4, 160, x + 8, 181]); P.R('#b0a4c0', x - 6, 170, 13, 4); P.R(OUT, x - 2, 152, 5, 7); P.R('#a8f0c8', x - 1, 153, 3, 4); P.glow('#7be8b4', x, 155, 15, 0.7); P.R(fade('#a84e5c', 0.4), x - 7, 184, 15, 1); }
    board(P, 768, 158, 'NO WAKE. WE MEAN IT', 24, '#2a4a78');
  };

  /* ============ 3: the hill town ============ */
  const far3 = (P, w) => {
    const C = ['#5c3076', '#6e387c', '#844482', '#b06084']; rock(P, 240, 176, 330, 122, (f) => { const a = Math.max(0, Math.sin(f * PI)); return Math.pow(a, 1.1) * 0.62 + Math.exp(-Math.pow((f - 0.47) / 0.085, 2)) * 0.4; }, C, { seed: 5, out: '#a05a86', green: '#54367a' }); rock(P, 520, 176, 260, 62, hump, C, { seed: 8, out: '#a05a86' }); rock(P, 40, 176, 240, 50, hump, C, { seed: 9, out: '#a05a86' }); S.ridge(P, w, 156, [[7, 2, 1], [3, 5, 3]], '#5a3076', 192, { rim: '#9a5486' });
    for (let i = 0; i < 70; i++) P.R(i % 4 ? '#ffc070' : '#fff0c0', hash(i, 6) % w, 152 + hash(i, 4) % 26, 1, 1);
  };
  const AY = 108;   /* the rail on the white arches */
  const town3 = (P, w) => {
    /* houses heaped up the slope behind the arches */
    for (let q = 6; q >= 0; q--) for (let x = -10 + (q % 2) * 14, i = 0; x < w - 14; i++) { const k = hash(i + 31, q + 5), b = 19 + k % 14, y = 184 - q * 15, top = 62 + Math.sin(x / w * PI * 4 + 0.6) * 26 + 12; if (y - 24 > top) casa(P, x, y, b, 18 + k % 9, k, { dim: 0.22 + q * 0.06, far: '#6a3a80' }); if (k % 9 === 0 && y - 24 > top) S.bush(P, x + 10, y + 1, 18, '#3f6a68'); x += b + 1; }
    /* the bright stair with a different tile on every step */
    const sx = 432; for (let i = 0; i < 19; i++) { const y = 188 - i * 5, b = 21 - i * 0.7; P.R(OUT, sx - b - 2, y - 5, b * 2 + 4, 6); for (let a = -b; a < b; a += 5) P.R(mix(['#d8a03c', '#3f8ab0', '#c84a5c', '#4a9a6c', '#c8c0c8'][hash(i, Math.round(a)) % 5], '#4a2a68', 0.24), sx + a, y - 4, Math.min(5, b - a), 4); P.R('#c8a8b0', sx - b, y - 5, b * 2, 1); } 
    /* the white arches, two rows of them */
    const X0 = 40, X1 = 394; P.R(OUT, X0 - 1, AY - 1, X1 - X0 + 2, 86); P.fadeV(X0, AY, X1 - X0, 84, ['#b89cb4', '#8a74a2', '#5e4c84'], 8); 
    const hole = (cx, t, b, r) => { for (let i = -r - 1; i <= r + 1; i++) { const k = Math.abs(i) > r ? 0 : Math.sqrt(1 - i * i / (r * r + 1)) * r, y = t + r - k; P.R(i < 0 ? '#5a4880' : '#c4a8bc', cx + i, y - 2, 1, b - y + 2); if (Math.abs(i) <= r) P.hole(cx + i, y, 1, b - y); } };
    for (let i = 0; i < 9; i++) { const x = X0 + 20 + i * 39; hole(x, AY + 12, AY + 42, 12); hole(x, AY + 50, 192, 12); } P.R('#d8bcc4', X0, AY, X1 - X0, 2); P.R('#7c6a98', X0, AY + 5, X1 - X0, 1); P.R('#b89cb8', X0, AY + 45, X1 - X0, 2); P.R('#6a5a90', X0, AY + 47, X1 - X0, 1); for (let x = X0; x < X1; x += 7) P.R('#8a78a4', x, AY + 2, 1, 3);
  };
  const back3 = (P, w) => { P.R('#4a2a68', 0, 120, w, 72); for (let q = 4; q >= 0; q--) for (let x = (q % 2) * 9, i = 0; x < w - 10; i++) { const k = hash(i + 3, q + 71), b = 15 + k % 10; casa(P, x, 190 - q * 14, Math.min(b, w - x), 15 + k % 8, k, { dim: 0.76, far: '#3c2460' }); x += b + 1; } };
  const town3Live = (P, x, t, W) => {
    G.vader(x + 560, 188, 1);
    /* the little yellow tram: over the arches, a rest, and back */
    const u = 0.5 - 0.5 * Math.cos(t / 520), X = Math.round(x + 46 + u * 284); if (X > -60 && X < W + 4) { P.R(OUT, X - 1, AY - 21, 56, 19); P.R('#b88444', X, AY - 20, 54, 16); P.R('#e8b878', X + 2, AY - 16, 50, 7); for (let i = 0; i < 7; i++) P.R('#6a3c34', X + 5 + i * 7, AY - 16, 2, 8); for (const i of [1, 3, 4]) { P.R('#3a2448', X + 8 + i * 7, AY - 14, 4, 5); } P.R(OUT, X - 3, AY - 23, 60, 3); P.R('#cca488', X - 2, AY - 23, 58, 1); P.R('#a86a34', X, AY - 7, 54, 2); P.R('#4a90a0', X + 1, AY - 9, 52, 1); for (const i of [9, 39]) { P.R(OUT, X + i, AY - 5, 7, 5); P.R('#7a6a90', X + i + 2, AY - 4, 3, 3); } }
    /* two kites that nobody took down */
    for (const [a, y, c, s] of [[118, 40, '#d86a7a', 0], [600, 34, '#5ac0b0', 2]]) { const K1 = x + a + Math.sin(t / 70 + s) * 9, Y = y + Math.sin(t / 47 + s) * 4; if (K1 < -30 || K1 > W + 30) continue; for (let i = 0; i < 6; i++) { P.R(c, K1 - i, Y + i, i * 2 + 1, 1); P.R(lit(c, -0.2), K1 - 5 + i, Y + 6 + i, 11 - i * 2, 1); } for (let i = 0; i < 4; i++) P.R('#ffd890', K1 - 2 + Math.sin(t / 20 + i) * 2, Y + 15 + i * 4, 3, 2); }
  };
  const roofs3 = (P, w) => {
    /* low roofs of the next street, then the roof garden itself */
    const wall = (x, b, t, c) => { P.R(OUT, x - 1, t - 1, b + 2, 194 - t); P.R(c, x, t, b, 192 - t); P.R(lit(c, 0.3), x, t, b, 2); P.R(lit(c, -0.3), x, t + 2, b, 1); P.R(lit(c, 0.12), x, t, 1, 192 - t); for (let y = t + 6; y < 192; y += 5) for (let a = (y % 2) * 5; a < b - 6; a += 11) P.R(lit(c, -0.14), x + a, y, 7, 1); };
    const C = ['#6a3a5c', '#5c4274', '#3f5070', '#7a4a54', '#54406c']; [[0, 132, 174], [132, 96, 180], [228, 150, 172], [378, 110, 179], [488, 140, 173], [628, 104, 180], [732, 128, 174], [860, 140, 178]].forEach(([x, b, t], i) => wall(x, b, t, C[i % 5]));
    const sun = (x, y, c, h) => { const t = y - h; P.R(OUT, x - 1, t, 4, h); P.R('#8a7a98', x, t, 1, h); P.poly(OUT, [x + 1, t - 5, x + 36, t + 13, x - 34, t + 13]); const m = mix(c, '#3a1c50', 0.3); P.poly(m, [x + 1, t - 3, x + 32, t + 11, x - 30, t + 11]); for (const [a, b] of [[-30, -18], [-6, 8], [20, 32]]) P.poly('#a08a9c', [x + 1, t - 3, x + b, t + 11, x + a, t + 11]); for (let q = -30; q < 32; q += 6) P.oval(lit(m, -0.2), x + q + 3, t + 12, 3, 2.4); P.R(lit(m, 0.4), x, t - 6, 2, 3); };
    const chair = (x, y, c, d) => { P.R(OUT, x, y - 10, 13, 3); P.R(c, x + 1, y - 10, 11, 1); P.R(OUT, d > 0 ? x - 1 : x + 11, y - 21, 3, 13); P.R(c, d > 0 ? x : x + 12, y - 20, 1, 11); P.R(OUT, x + 1, y - 7, 2, 7); P.R(OUT, x + 10, y - 7, 2, 7); };
    sun(54, 174, '#d0525c', 50); chair(30, 174, '#8a90b0', 1); chair(66, 174, '#8a90b0', -1); P.R(OUT, 45, 163, 18, 3); P.R('#8a7a98', 46, 163, 16, 1); P.R('#5a9a68', 50, 157, 4, 6);
    sun(312, 172, '#c89040', 46); N.crowd(P, 246, 172, 3, 22, { seed: 8, cols: ['#3c2450', '#46285a', '#2c2a54'] }); N.crowd(P, 330, 172, 3, 22, { seed: 17, cols: ['#3c2450', '#46285a', '#2c2a54'] });
    /* a hammock with a sleeper, between two poles */
    P.R(OUT, 502, 140, 4, 33); P.R('#6a4a5c', 503, 140, 1, 33); P.R(OUT, 594, 140, 4, 33); P.R('#6a4a5c', 595, 140, 1, 33); for (let i = 0; i <= 88; i++) { const f = i / 88, y = 145 + Math.sin(f * PI) * 17, h = f > 0.16 && f < 0.84 ? Math.sin((f - 0.16) / 0.68 * PI) * 7 + 2 : 1; P.R(OUT, 506 + i, y - 1, 1, h + 2); P.R(Math.floor(i / 5) % 2 ? '#a05068' : '#a8885c', 506 + i, y, 1, h); } P.disc(OUT, 531, 154, 5); P.disc('#8a6250', 531, 154, 4); P.R('#241a30', 527, 149, 8, 4); P.oval('#4a5a88', 551, 158, 14, 4); P.text('Z', 536, 142, '#d8c0e0'); P.text('Z', 542, 135, 'rgba(216,192,224,.6)');
    sun(780, 174, '#3f9a90', 50); chair(756, 174, '#8a90b0', 1); chair(796, 174, '#8a90b0', -1);
    /* blue tanks, a grill, flower pots, drums that sleep too */
    for (const x of [144, 676, 950]) { P.R(OUT, x - 1, 154, 32, 27); P.R('#3a5684', x, 157, 30, 23); P.R('#5878a4', x - 1, 154, 32, 4); P.R('#5878a4', x + 2, 159, 3, 19); P.R('#2a3e68', x + 23, 158, 7, 22); P.R('#2a3e68', x, 168, 30, 1); }
    for (const [x, y] of [[104, 174], [214, 180], [408, 179], [470, 179], [614, 173], [716, 180], [840, 174], [930, 178]]) { P.R(OUT, x - 6, y - 9, 13, 10); P.R('#7a4444', x - 5, y - 8, 11, 8); P.R('#a06058', x - 6, y - 9, 13, 2); S.bush(P, x, y - 8, 17, '#3a6458'); for (const q of [-4, 1, 5]) P.R(['#c87a9a', '#c8a060'][mod(q, 2)], x + q, y - 13 - mod(q, 3), 2, 2); }
    for (const [x, c, b] of [[424, '#a04a54', 11], [442, '#3f7a80', 8]]) { P.R(OUT, x - b / 2 - 1, 162, b + 9, 18); P.R(c, x - b / 2, 164, b + 7, 15); P.R('#b8a4b0', x - b / 2, 162, b + 7, 3); P.R(lit(c, 0.3), x - b / 2, 165, 1, 13); for (let q = 1; q < b + 6; q += 4) P.ln('#a88a68', x - b / 2 + q, 166, x - b / 2 + q + 2, 178, 1); } P.text('Z', 446, 152, '#d8c0e0');
    const g = 884; P.R(OUT, g - 1, 160, 30, 8); P.R('#5a4a64', g, 161, 28, 6); P.R('#d87a4a', g + 2, 160, 24, 1); P.ln(OUT, g + 4, 167, g, 178, 2); P.ln(OUT, g + 24, 167, g + 28, 178, 2); P.glow('#ff8a4a', g + 14, 160, 20, 0.45); for (let i = 0; i < 4; i++) { P.R('#8a5a4c', g + 3 + i * 6, 157, 4, 3); }
    board(P, 142, 137, 'UP HERE IT IS PAST 9', 32); board(P, 636, 140, 'QUIET. DRUMS ASLEEP', 30, '#2a4a68');
    for (const x of [4, 232, 484, 736]) { P.R(OUT, x - 1, 108, 4, 70); P.R('#6a4a5c', x, 108, 1, 70); } N.string(P, 5, 110, 233, 110, 17, BULB); N.string(P, 233, 110, 485, 110, 18, BULB); N.string(P, 485, 110, 737, 110, 16, BULB); N.string(P, 737, 110, w + 5, 110, 18, BULB);
  };

  return [
    { ground: '#6a5f78', foot: '#2a2844', sky: N.sky({ stops: [[0, '#020820'], [0.35, '#06183e'], [0.66, '#0f3f68'], [0.8, '#1f6a88'], [0.92, '#4a9aa4'], [1, '#90c8b8']], n: 260, low: 100, band: '#b0f0ff', moon: [0.88, 42, 13], seed: 14, fixed: (P, w) => { N.bank(P, w * 0.62, 66, 80, ['#1c5478', '#90d8d0'], 3); N.bank(P, w * 0.1, 88, 70, ['#2c6e8c', '#a8e8d8'], 6); } }),
      layers: [{ p: 0.025, w: 720, y: 80, h: 112, foot: false, paint: far1 }, { p: 0.08, w: 800, y: 14, h: 180, foot: false, paint: mount1, live: mountLive }, { p: 0.16, w: 800, y: 140, h: 52, foot: false, paint: sand1 }, { p: 0.28, w: 1000, y: 96, h: 96, paint: prom1 }] },
    { ground: '#22407e', foot: '#0c1c46', sky: N.sky({ stops: [[0, '#060828'], [0.35, '#101650'], [0.66, '#343a8c'], [0.76, '#6a4c9a'], [0.86, '#c06a90'], [0.94, '#f49a7c'], [1, '#ffd090']], n: 170, low: 60, seed: 24, fixed: (P, w) => { const x = w * 0.72; P.glow('#ffd8a0', x, 112, 120, 0.5); P.glow('#fff0c0', x, 112, 44, 0.6); P.disc('#ffe0a0', x, 112, 19); P.disc('#fff2cc', x - 1, 111, 17); for (const y of [114, 119, 124]) { const a = Math.floor(Math.sqrt(361 - (y - 111) * (y - 111))); P.R('#f0a088', x - a, y, a * 2, y > 116 ? 2 : 1); } N.bank(P, w * 0.3, 60, 100, ['#5a4494', '#ff9a94'], 4); N.bank(P, w * 0.8, 84, 80, ['#a85c94', '#ffc89a'], 7); N.bank(P, w * 0.08, 104, 70, ['#a85a90', '#ffb08a'], 2); } }),
      layers: [{ p: 0.025, w: 760, y: 60, h: 132, foot: false, paint: far2 }, { p: 0.07, w: 770, y: 40, h: 154, foot: false, paint: town2, live: town2Live }, { p: 0.15, w: 820, y: 96, h: 96, foot: false, paint: isle, live: (P, x) => G.vader(x + 700, 184, 1.05) }, { p: 0.27, w: 980, y: 104, h: 90, paint: boats2 }] },
    { ground: '#5c4274', foot: '#2c1a40', sky: N.sky({ stops: [[0, '#0c0628'], [0.35, '#1e0f4e'], [0.66, '#542a80'], [0.78, '#9a3f88'], [0.88, '#e06a70'], [0.96, '#ffa860'], [1, '#ffd080']], n: 150, low: 50, moon: [0.12, 40, 11], seed: 34, fixed: (P, w) => { N.bank(P, w * 0.42, 40, 100, ['#5a2c86', '#ff8a8a'], 5); N.bank(P, w * 0.86, 66, 90, ['#8a3c86', '#ffb07a'], 9); } }),
      layers: [{ p: 0.025, w: 760, y: 40, h: 152, foot: false, paint: far3 }, { p: 0.06, w: 700, y: 110, h: 82, foot: false, paint: back3 }, { p: 0.1, w: 800, y: 40, h: 152, foot: false, paint: town3, live: town3Live }, { p: 0.28, w: 1000, y: 96, h: 96, paint: roofs3 }] }
  ];
};
