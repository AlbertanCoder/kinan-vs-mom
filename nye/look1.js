/* PAST MOM'S BEDTIME, level 1, Sydney: the quay by the opera house, the lane of little houses, the open harbour under the big bridge (how: looks/kit.js; what with: nye/paint.js) */
window.KV_NYE = window.KV_NYE || {};
window.KV_NYE.ny1 = function (K, G) {
  'use strict';
  const { lit, fade, rnd, S, hash, mod } = K, N = window.KV_NYE.kit(K), OUT = N.OUT, PI = Math.PI;
  const BULB = ['#ffd86a', '#ff8fb4', '#7be8b4', '#8ad0ff'];

  /* ============ the opera house: shells of cream tiles, lit from the quay ============ */
  /* one shell seen from the side: a curved back, a blade of a mouth. d: 1 opens to the right, -1 to the left */
  const shell = (P, x, y, w, h, d) => {
    const back = (f) => y - h * Math.pow(f, 0.62), front = (f) => w * (0.78 + 0.22 * Math.pow(f, 1.6)), C = ['#6f74a8', '#a9a6cc', '#dcd3e2', '#fbf1e4'];
    for (let q = 0; q <= h; q++) { const f = q / h, a = Math.pow(f, 1 / 0.62) * w, b = front(f); if (b <= a) continue; const Y = y - q, X0 = d > 0 ? x + a : x - b, l = b - a; P.R(OUT, X0 - 1, Y, l + 2, 1);
      for (let i = 0; i < l; i++) { const u = (d > 0 ? i : l - i) / Math.max(1, l), s = 0.18 + f * 0.36 + (1 - u) * 0.62 - (u > 0.86 ? 0.55 : 0), k = Math.max(0, Math.min(2.99, s * 3)), n = Math.floor(k), dith = (k - n) > ((((Math.round(X0 + i) & 1) * 2 + (Y & 1)) * 1.6 + 1) / 7) ? 1 : 0; P.R(C[Math.min(3, n + dith)], X0 + i, Y, 1, 1); } }
    for (let n = 1; n < 6; n++) for (let q = 2; q < h; q += 1) { const f = q / h, a = Math.pow(f, 1 / 0.62) * w, b = front(f), X = a + (b - a) * n / 6; if (b - a > 5) P.R('rgba(90,84,150,.22)', d > 0 ? x + X : x - X, y - q, 1, 1); }   /* the ribs of tiles */
    void back;
  };
  const glassFoot = (P, x, y, w, h) => { P.R('#2c2450', x, y - h, w, h); for (let q = 0; q < w; q += 4) { P.R(q % 12 ? '#ffb85e' : '#ffe0a0', x + q, y - h + 1, 3, h - 1); } P.R('#fff0c0', x, y - h, w, 1); P.glow('#ffb45a', x + w / 2, y - h / 2, w * 0.8, 0.5, h * 2.4); };
  const opera = (P, X) => {
    const y = 150;
    P.R(OUT, X - 13, y - 1, 268, 30); for (const [a, q, w, c] of [[0, 0, 266, '#a58a92'], [-6, 5, 278, '#8a7086'], [-12, 11, 290, '#6d5678'], [-18, 18, 302, '#54446a']]) { P.R(c, X - 12 + a, y + q, w, 8); P.R(lit(c, 0.32), X - 12 + a, y + q, w, 1); P.R(lit(c, -0.3), X - 12 + a, y + q + 5, w, 1); for (let i = 4; i < w; i += 14) P.R(lit(c, -0.18), X - 12 + a + i, y + q + 1, 1, 4); }
    for (let i = 0; i < 40; i++) P.R(i % 3 ? '#ffcf7a' : '#fff0c0', X - 8 + i * 6.6, y + 8, 2, 2);   /* the lights along the steps */
    glassFoot(P, X + 22, y, 66, 10); glassFoot(P, X + 92, y, 60, 9); glassFoot(P, X + 166, y, 50, 8);
    shell(P, X + 196, y - 2, 40, 34, -1); shell(P, X + 156, y - 2, 52, 52, 1); shell(P, X + 104, y - 2, 70, 78, 1); shell(P, X + 48, y - 2, 82, 98, 1); shell(P, X + 6, y - 2, 62, 62, 1);
    P.glow('#ffd9a0', X + 100, y - 30, 130, 0.3); N.crowd(P, X - 2, y + 6, 14, 11, { seed: 4 }); N.crowd(P, X + 130, y + 6, 12, 11, { seed: 9 });
    /* what is on tonight */
    const w = N.board(P, X + 214, y - 27, 'TONIGHT: BEDTIME', '#fff0d0', { ink: '#a8324a', post: 16 }); void w;
  };

  /* ============ 1: the quay ============ */
  const city1 = (P, w) => { N.row(P, w, 154, '#232861', { min: 22, max: 62, share: 0.3, seed: 3, wMin: 12, wMax: 26 }); for (let x = 0; x < w; x += 2) P.R(fade('#ff9a7a', 0.1), x, 140, 1, 14); };
  const city2 = (P, w) => {
    N.row(P, w, 156, '#2d2f70', { min: 34, max: 94, share: 0.42, seed: 8, wMin: 20, wMax: 38, gx: 5, gy: 6 });
    /* the tower with the golden turret */
    const x = 92; P.R('#413a78', x, 40, 7, 116); P.R('#5d549a', x, 40, 2, 116); P.poly('#c88a3c', [x - 10, 40, x + 17, 40, x + 12, 28, x - 5, 28]); P.R('#ffcf6a', x - 9, 32, 25, 3); P.R('#fff0b8', x - 9, 32, 25, 1); P.R('#e0a44a', x - 5, 22, 17, 6); P.R('#ffdf8a', x - 5, 22, 17, 1); P.R('#8a7ab8', x + 3, 4, 1, 18); P.R('#ff6a5a', x + 2, 3, 3, 2); P.glow('#ffc46a', x + 3, 32, 26, 0.5);
    N.neon(P, 356, 74, 'YAWN BANK', '#6fd8ff'); N.neon(P, 470, 88, 'NOODLES', '#ff8a5a');
  };
  const quay = (P, w) => {
    const L = [[40, '#ffc46a'], [150, '#ffb05a', 7], [214, '#ffd48a', 16], [262, '#ffc890', 26], [316, '#ffd48a', 18], [372, '#ffb05a', 10], [520, '#6fd8ff', 6], [640, '#ff8a5a', 7], [700, '#ffc46a', 5]];
    N.sea(P, w, 150, 44, ['#3a3c86', '#22307a', '#141f56'], L, 5);
    opera(P, 176);
    /* a green and gold ferry at its own wharf */
    const f = 548; P.R(OUT, f - 1, 150, 108, 15); P.poly('#2c7a54', [f, 151, f + 106, 151, f + 98, 164, f + 8, 164]); P.R('#4aa870', f + 1, 151, 104, 2); P.R('#e8c35a', f + 3, 156, 100, 2); P.box('#f2e2b4', f + 14, 136, 78, 15, OUT); P.box('#f2e2b4', f + 26, 123, 52, 13, OUT); for (let i = 0; i < 9; i++) N.win(P, f + 18 + i * 8, 140, 6, 7, i !== 6, i * 3 + 1, { cross: false }); for (let i = 0; i < 6; i++) N.win(P, f + 29 + i * 8, 126, 6, 6, true, i + 2, { cross: false }); P.box('#c8a03c', f + 46, 108, 11, 15, OUT); P.R('#2c7a54', f + 46, 108, 11, 3); P.text('SLOW AS', f + 38, 153, '#fff0c0'); P.glow('#ffd08a', f + 52, 138, 60, 0.4, 22);
    for (let i = 0; i < 9; i++) { P.R(OUT, 540 + i * 17, 163, 4, 26); P.R('#6a5068', 541 + i * 17, 163, 2, 26); }
    N.string(P, 0, 116, 176, 128, 12, BULB); N.string(P, 660, 128, 760, 116, 9, BULB);
  };
  const rail = (P, w) => {
    P.R('#4a3f63', 0, 181, w, 13); P.R('#7d6f92', 0, 181, w, 1); P.R('#5c4f78', 0, 182, w, 3); for (let x = 0; x < w; x += 12) { P.R('#372e50', x, 182, 1, 12); P.R('#372e50', x + 6, 187, 1, 7); } P.R('#372e50', 0, 187, w, 1);
    const o = '#1a1534', m = '#39315c'; for (let x = 0; x < w; x += 46) { P.R(o, x - 2, 157, 5, 25); P.R(m, x - 1, 157, 3, 25); P.R(lit(m, 0.4), x - 1, 157, 1, 25); P.disc(o, x, 156, 3); P.disc(lit(m, 0.2), x, 156, 2); } for (const y of [162, 169, 176]) { P.R(o, 0, y - 1, w, 3); P.R(lit(m, 0.18), 0, y - 1, w, 1); P.R(m, 0, y, w, 1); }
    for (const x of [96, 372, 660]) N.lamp(P, x, 182, 52, '#ffd48a');
    /* a bench with a sleepy gull, a bin the ibises know, a buggy, a telescope */
    const b = 180; P.R(OUT, b, 166, 48, 3); P.R('#8a5a44', b + 1, 166, 46, 2); P.R(OUT, b, 173, 48, 4); P.R('#a87050', b + 1, 173, 46, 2); for (const q of [4, 41]) P.R(OUT, b + q, 166, 3, 16); P.oval('#e8e4f4', b + 30, 162, 6, 3.4); P.disc('#f8f4ff', b + 25, 159, 2.4); P.R('#ffb04a', b + 21, 159, 2, 1); P.R('#8a90b0', b + 32, 160, 6, 2); P.text('Z', b + 18, 149, '#cfd8ff'); P.text('Z', b + 13, 142, 'rgba(207,216,255,.6)');
    const c = 470; P.box('#3f7a5c', c, 162, 17, 20, OUT); P.box('#5aa07a', c - 1, 158, 19, 5, OUT); P.R('#f4e8c0', c + 4, 168, 9, 6); P.text('BIN', c + 3, 169, '#2a5a44');
    P.oval('#d8d4e8', c + 26, 162, 6, 4); P.ln('#d8d4e8', c + 30, 160, c + 33, 153, 2); P.disc('#38304e', c + 33, 151, 2.4); P.ln('#38304e', c + 35, 152, c + 40, 158, 1); P.R('#38304e', c + 24, 166, 1, 15); P.R('#38304e', c + 28, 166, 1, 15); P.R('#38304e', c + 19, 162, 3, 3);   /* an ibis, waiting for the bin to open */
    const v = 760; P.R(OUT, v - 1, 160, 4, 22); P.ln(OUT, v, 172, v - 7, 181, 2); P.ln(OUT, v, 172, v + 8, 181, 2); P.poly(OUT, [v - 12, 150, v + 12, 156, v + 11, 163, v - 13, 156]); P.poly('#c88a4a', [v - 11, 151, v + 11, 157, v + 10, 161, v - 12, 155]); N.board(P, v + 14, 160, '1 COIN = 1 STAR', '#e8d8b0', { post: 11 });
    N.crowd(P, 270, 182, 7, 22, { seed: 12, cols: ['#241d40', '#2c2146', '#1f2346'] }); N.crowd(P, 560, 182, 8, 23, { seed: 31, cols: ['#241d40', '#2c2146', '#1f2346'] });
  };
  const quayLive = (P, x, t, W, lite) => {
    N.glints(P, x, t, 760, 158, 26, lite ? 10 : 26, '#ffd9a0', W);
    const f = x + 548; if (f < W && f > -120) for (let i = 0; i < 3; i++) { const q = (t / 2 + i * 22) % 66; P.R('rgba(214,206,240,' + (0.34 * (1 - q / 66)).toFixed(2) + ')', f + 49 + q * 0.4 - q / 9, 104 - q * 0.55, 4 + q / 8, 3 + q / 12); }
  };

  /* ============ 2: the lane of little houses, at the last light ============ */
  const HOUSE = ['#a8627e', '#5f78b0', '#c47a5a', '#4f8f8a', '#b8925a', '#7e66a8'];
  const terrace = (P, x, y, i) => {   /* two floors, an iron lace balcony, a little garden wall */
    const c = HOUSE[i % 6], w = 74, h = 78 + (hash(i, 3) % 3) * 6, t = y - h, dk = lit(c, -0.32); P.R(OUT, x - 1, t - 6, w + 2, h + 6); P.R(c, x, t, w, h); for (let q = t + 6; q < y; q += 6) P.R(lit(c, -0.1), x, q, w, 1); P.R(lit(c, 0.2), x, t, 2, h); P.R(dk, x + w - 6, t, 6, h);
    P.R(lit(c, 0.42), x - 1, t - 7, w + 2, 5); P.R(lit(c, -0.2), x - 1, t - 3, w + 2, 2); for (let q = 0; q < w; q += 8) P.R(lit(c, 0.1), x + q, t - 6, 3, 3); P.poly(OUT, [x + 17, t - 6, x + 37, t - 21, x + 57, t - 6]); P.poly(lit(c, 0.18), [x + 20, t - 6, x + 37, t - 19, x + 54, t - 6]); P.disc(dk, x + 37, t - 11, 3); P.R(OUT, x + 60, t - 22, 11, 17); P.R('#9a5a50', x + 61, t - 21, 9, 15); P.R('#c88a74', x + 60, t - 23, 11, 3);
    const v = 9; S.pane(P, x + 10, t + 11, 15, 22, { lit: hash(i, 5) % 3 > 0, frame: '#efe2ea' }); S.pane(P, x + 45, t + 11, 15, 22, { lit: hash(i, 8) % 3 > 0, frame: '#efe2ea' });
    const b = t + 38; P.R(OUT, x - 2, b - 1, w + 4, 5); P.R('#efe2ea', x - 1, b, w + 2, 2); for (let q = 0; q < w; q += 5) { P.R('#e4d6e8', x + q, b - 11, 1, 11); P.R('#e4d6e8', x + q + 1, b - 8, 1, 2); P.R('#e4d6e8', x + q + 3, b - 5, 1, 2); P.R('#e4d6e8', x + q + 2, b - 10, 2, 1); } P.R('#fff6fb', x - 1, b - 12, w + 2, 1);   /* the iron lace */
    for (let q = 0; q < w; q += 6) { P.poly('#e4d6e8', [x + q, b + 4, x + q + 6, b + 4, x + q + 3, b + 8]); } P.R('rgba(20,12,40,.28)', x, b + 4, w, 8); for (const q of [1, w - 4]) { P.R('#efe2ea', x + q, b + 3, 3, y - b - 3); P.R('#b8a4c0', x + q + 2, b + 3, 1, y - b - 3); }
    const d = ['#e8c35a', '#d8485e', '#3f7ac8', '#f0e4d8'][i % 4]; P.box(d, x + 44, y - 30, 14, 26, OUT); P.R(lit(d, -0.3), x + 47, y - 26, 8, 8); P.R('#ffe6a0', x + 48, y - 25, 6, 6); P.R('#fff0c0', x + 55, y - 16, 2, 2); S.pane(P, x + 14, y - 30, 18, 17, { lit: hash(i, 2) % 4 > 0, frame: '#efe2ea' }); P.glow('#ffb85e', x + 22, y - 20, 30, 0.35); void v;
    P.R(OUT, x - 1, y - 9, 42, 10); P.R('#8a5a5e', x, y - 8, 40, 9); for (let q = 0; q < 40; q += 7) P.R('#6a4250', x + q, y - 8 + (q % 2) * 4, 1, 4); P.R('#c8949a', x, y - 9, 40, 1); if (i % 2) S.bush(P, x + 18, y - 8, 26, '#3f7a5a'); else S.flowers(P, x + 4, y - 8, 32, ['#ff8ab0', '#ffd86a', '#c8a0ff'], i + 3);
  };
  const far2 = (P, w) => { N.row(P, w, 150, '#5a3568', { min: 20, max: 58, share: 0.34, seed: 14, wMin: 14, wMax: 30 }); const x = 330; P.R('#6d4078', x, 34, 6, 116); P.poly('#b8743c', [x - 9, 36, x + 15, 36, x + 10, 25, x - 4, 25]); P.R('#ffc86a', x - 8, 29, 22, 3); P.R('#8a5a94', x + 2, 8, 1, 17); P.glow('#ffb45a', x + 3, 30, 22, 0.5); };
  const trees2 = (P, w) => { for (const [x, h, c] of [[30, 66, '#4a4a78'], [150, 82, '#54487a'], [268, 60, '#4a4a78'], [388, 78, '#54487a'], [520, 70, '#4a4a78'], [640, 84, '#54487a']]) S.tree(P, x, 176, h, c, { seed: x, out: false, trunk: '#4a3050', fruit: x % 4 ? '#c88ae0' : 0 }); P.R('#4d3558', 0, 160, w, 32); };
  const lane = (P, w) => { for (let i = 0; i < 12; i++) terrace(P, i * 80 + 2, 184, i); for (let i = 0; i < 6; i++) N.string(P, i * 160, 84 + (i % 2) * 4, i * 160 + 160, 84 + ((i + 1) % 2) * 4, 13, BULB); P.g.globalCompositeOperation = 'source-atop'; P.R('rgba(40,18,74,.24)', 0, 60, w, 124); P.g.globalCompositeOperation = 'source-over'; P.R('#6b4a68', 0, 184, w, 8); P.R('#8f6a86', 0, 184, w, 1); };
  const yard = (P, w) => {
    P.R('#4a3454', 0, 184, w, 8); P.R('#7a5a7c', 0, 184, w, 1); for (let x = 0; x < w; x += 14) P.R('#38264a', x, 185, 1, 7);
    const pole = (x) => { P.R(OUT, x - 2, 104, 5, 81); P.R('#6e4a52', x - 1, 104, 3, 81); P.R('#a87a70', x - 1, 104, 1, 81); P.R(OUT, x - 12, 107, 25, 4); P.R('#6e4a52', x - 11, 108, 23, 2); };
    for (const x of [60, 236, 560, 736]) pole(x);
    const bin = (x, c, s) => { P.box(c, x, 160, 18, 24, OUT); P.box(lit(c, 0.2), x - 1, 155, 20, 6, OUT); P.R(lit(c, -0.35), x + 3, 163, 1, 18); P.R(lit(c, -0.35), x + 14, 163, 1, 18); P.R('#1c1630', x + 2, 181, 5, 5); P.R('#1c1630', x + 12, 181, 5, 5); if (s) { P.R('#f4e8c8', x + 4, 167, 11, 7); P.text(s, x + 6, 168, OUT); } };
    bin(284, '#3f8060', 'NO'); bin(306, '#c84a5c', ''); bin(328, '#d8a43c', 'NO'); N.board(P, 280, 138, 'DO NOT FEED THE BIRDS', '#fff0d0', { ink: '#a8324a' });
    /* a barbecue that is still warm, a cricket bat and a wicket, a sprinkler, a kids' pool */
    const q = 420; P.box('#3a3450', q, 162, 34, 12, OUT); P.R('#ff8a4a', q + 3, 162, 28, 1); for (let i = 0; i < 4; i++) { P.R('#a8544a', q + 4 + i * 7, 159, 5, 3); P.R('#d88a6a', q + 4 + i * 7, 159, 5, 1); } P.ln(OUT, q + 5, 174, q + 1, 184, 2); P.ln(OUT, q + 28, 174, q + 33, 184, 2); P.glow('#ff8a4a', q + 17, 162, 24, 0.5);
    for (let i = 0; i < 3; i++) { P.R(OUT, 498 + i * 5, 160, 3, 24); P.R('#f0dca8', 499 + i * 5, 160, 1, 24); } P.ln('#d8a86a', 520, 184, 528, 160, 4); P.ln('#c8465a', 528, 160, 531, 152, 3); P.disc('#c8465a', 512, 182, 2.6);
    P.oval(OUT, 640, 184, 37, 9); P.oval('#4aa8d8', 640, 182, 35, 8); P.oval('#a8e8ff', 640, 179, 32, 4); P.R(OUT, 602, 184, 76, 8); P.R('#ff9ab8', 604, 182, 72, 5); for (let i = 0; i < 6; i++) P.star('#ffffff', 611 + i * 12, 184, 1); P.oval('#ffd84a', 652, 175, 6, 4); P.disc('#ffd84a', 657, 171, 3); P.R('#ff8a3a', 660, 171, 2, 1);
    P.R('#4a3454', 0, 187, w, 5);
  };
  const washing = (P, x, t, W) => { G.vader(x + 480, 186, 1.1); const C = ['#ffffff', '#ff9ab8', '#8ad0ff', '#ffe27a', '#b8f0c8']; for (const [a, b] of [[60, 236], [560, 736]]) { if (x + b < 0 || x + a > W) continue; for (let i = 0; i < 9; i++) { const f = (i + 0.5) / 9, X = Math.round(x + a + (b - a) * f), y = Math.round(111 + Math.sin(f * PI) * 7), w = Math.round(Math.sin(t / 26 + i * 0.8) * 1.6), c = C[(i * 3 + a) % 5]; P.R('#e8dcf0', X - 10, y, 20, 1); if (i % 3 === 0) { P.R(c, X - 7 + w, y + 1, 14, 5); P.R(c, X - 4 + w, y + 6, 8, 9); P.R(lit(c, -0.25), X + 3 + w, y + 6, 1, 9); } else if (i % 3 === 1) { P.R(c, X - 5 + w, y + 1, 10, 4); P.R(c, X - 5 + w, y + 5, 4, 13); P.R(c, X + 1 + w, y + 5, 4, 13); P.R(lit(c, -0.25), X - 5 + w, y + 16, 4, 2); } else { P.R(c, X - 3 + w, y + 1, 3, 8); P.R(c, X - 5 + w, y + 7, 4, 3); P.R(c, X + 3 + w, y + 1, 3, 8); P.R(c, X + 1 + w, y + 7, 4, 3); } } } };

  /* ============ 3: the open harbour, under the big bridge ============ */
  const shore3 = (P, w) => { N.row(P, w, 146, '#24407e', { min: 8, max: 40, share: 0.4, seed: 22, wMin: 10, wMax: 24 }); S.ridge(P, w, 143, [[5, 2, 1], [3, 5, 2]], '#1b3468', 152, { rim: '#3a5a98' }); for (let i = 0; i < 60; i++) P.R(i % 3 ? '#ffd48a' : '#ffffff', hash(i, 1) % w, 141 + hash(i, 2) % 8, 1, 1); };
  const bridge = (P, w) => {
    const L = []; for (let i = 0; i < 26; i++) L.push([28 + i * 38, i % 3 ? '#ffc46a' : '#8ad0ff', 5]); N.sea(P, w, 146, 48, ['#3f6cb4', '#22489a', '#122a68'], L, 9);
    const X = 150, Y = 122, wd = 470, a = (u) => Y - 6 - Math.sin(u * PI) * 104, b = (u) => Y - 2 - Math.sin(u * PI) * 78, st = '#4c5690', hi = '#8f9ad8', dk = '#2f3668';
    for (const [dx, dy, c, z] of [[5, -4, dk, 0], [0, 0, st, 1]]) { for (const g of [a, b]) for (let i = 0; i < wd; i++) { const y = g(i / wd) + dy; P.R(c, X + dx + i, y - 2, 1, 6); if (z) P.R(hi, X + i, y - 2, 1, 1); } for (let i = 0; i <= 30; i++) { const u = i / 30, x = X + dx + wd * u; P.R(c, x - 1, a(u) + dy, 2, Math.max(1, b(u) - a(u))); if (i < 30) P.ln(c, x, b(u) + dy, x + wd / 30, a(u + 1 / 30) + dy, 1); if (b(u) < Y - 4) P.R(z ? hi : c, x, b(u) + dy, 1, Y - b(u)); } }
    P.R(OUT, 0, Y - 1, w, 13); P.R(st, 0, Y, w, 10); P.R(hi, 0, Y, w, 2); P.R(dk, 0, Y + 7, w, 3); for (let x = 0; x < w; x += 10) { P.R(dk, x, Y + 2, 1, 5); P.ln(dk, x, Y + 2, x + 10, Y + 7, 1); } for (let x = 6; x < w; x += 22) { P.R('#ffe6a0', x, Y - 4, 2, 2); P.glow('#ffc46a', x, Y - 3, 8, 0.5); }
    for (const [x, d] of [[X - 34, 1], [X + wd + 2, 0]]) { P.R(OUT, x - 2, 74, 38, 92); P.R('#c8b090', x, 76, 34, 90); P.R('#e8d4b0', x, 76, 9, 90); P.R('#94806e', x + 26, 76, 8, 90); for (let q = 82; q < 164; q += 6) { P.R('rgba(70,50,60,.28)', x, q, 34, 1); for (let s = (q / 6 % 2) * 5; s < 34; s += 10) P.R('rgba(70,50,60,.28)', x + s, q, 1, 6); } P.R('#f4e4c4', x - 3, 72, 40, 5); P.R('#a89078', x - 3, 76, 40, 2); P.R('#5a4a58', x + 13, 92, 8, 20); P.R('#ffcf7a', x + 14, 94, 6, 16); P.glow('#ffc46a', x + 17, 102, 26, 0.45); void d; }
    /* the flag on top, and the sign they put up on the last night */
    const T = X + wd / 2; P.R('#d8d4e8', T, a(0.5) - 22, 1, 20); P.poly('#3f6fd0', [T + 1, a(0.5) - 22, T + 18, a(0.5) - 19, T + 1, a(0.5) - 13]); N.neon(P, T - 62, 64, 'ALMOST 2027', '#ffd84a', { k: 1 });
    for (let i = 0; i < 6; i++) { const u = 0.5 + i * 0.035; P.R('#1c1838', X + wd * u, a(u) - 6, 2, 4); P.R('#ffcf8a', X + wd * u, a(u) - 7, 2, 1); }   /* somebody always climbs it */
  };
  const bridgeLive = (P, x, t, W, lite) => {
    N.glints(P, x, t, 1000, 152, 32, lite ? 12 : 34, '#a8d0ff', W);
    const X = x + 150, u0 = Math.floor(t / 14) % 5; for (let i = 0; i <= 30; i += 1) { const q = X + 470 * i / 30, y = 116 - Math.sin(i / 30 * PI) * 104 - 5; if (q > -4 && q < W + 4) P.R((i + u0) % 5 < 3 ? '#fff0c0' : '#c88a5a', q - 1, y, 3, 3); }
    const u = x + mod(t * 0.45, 1000); if (u < W && u > -90) { P.R('#e8c35a', u, 112, 84, 9); P.R('#fff0b0', u, 112, 84, 1); P.R('#3a3058', u, 119, 84, 2); for (let i = 0; i < 8; i++) P.R('#fff6d0', u + 4 + i * 10, 114, 7, 4); }   /* the last train home */
  };
  const boats = (P, w) => {
    P.fadeV(0, 176, w, 18, ['#16306e', '#0e1f50'], 5); const r = rnd(6); for (let i = 0; i < 90; i++) P.R(fade('#a8ccff', 0.14 + r(0.2)), r(w), 177 + r(15), 4 + r(12), 1);
    const yacht = (x, c, n) => { P.poly(OUT, [x - 1, 170, x + 49, 170, x + 42, 181, x + 6, 181]); P.poly('#f2ecfa', [x + 1, 171, x + 47, 171, x + 41, 180, x + 7, 180]); P.R(c, x + 3, 175, 41, 2); P.R('#c8bcd8', x + 8, 179, 33, 1); P.R('#c8c4dc', x + 22, 116, 1, 55); P.poly(OUT, [x + 24, 118, x + 24, 169, x + 47, 169]); P.poly(c, [x + 25, 122, x + 25, 168, x + 45, 168]); P.poly(lit(c, 0.3), [x + 25, 122, x + 25, 168, x + 32, 168]); P.poly('#f8f4ff', [x + 20, 126, x + 20, 168, x + 4, 168]); P.R('#ffe6a0', x + 22, 114, 1, 2); P.glow('#ffd48a', x + 22, 115, 10, 0.7); if (n) P.text(n, x + 28, 158, '#ffffff'); P.R(fade('#f2ecfa', 0.3), x + 8, 183, 30, 1); P.R(fade(c, 0.3), x + 14, 186, 18, 1); };
    yacht(70, '#e8566a', 'Z'); yacht(330, '#3f9ad0', ''); yacht(700, '#e8a43c', 'ZZ');
    const f = 480; P.poly(OUT, [f - 2, 166, f + 128, 166, f + 116, 183, f + 10, 183]); P.poly('#2c7a54', [f, 167, f + 126, 167, f + 115, 182, f + 11, 182]); P.R('#4aa870', f + 1, 167, 124, 2); P.R('#e8c35a', f + 4, 171, 118, 1); P.box('#f2e2b4', f + 16, 150, 94, 17, OUT); P.box('#f2e2b4', f + 34, 136, 58, 14, OUT); for (let i = 0; i < 10; i++) N.win(P, f + 20 + i * 9, 154, 6, 8, i % 4 !== 2, i * 5, { cross: false }); for (let i = 0; i < 6; i++) N.win(P, f + 38 + i * 9, 139, 6, 7, true, i + 1, { cross: false }); P.box('#c8a03c', f + 56, 120, 12, 16, OUT); P.R('#2c7a54', f + 56, 120, 12, 4); P.big('NAP TIME', f + 40, 174, '#fff0c0'); P.glow('#ffd08a', f + 62, 152, 70, 0.35, 24);
    P.disc(OUT, 232, 176, 7); P.disc('#e8485a', 232, 175, 6); P.R('#ffffff', 226, 174, 12, 3); P.R(OUT, 231, 160, 3, 10); P.R('#ffe27a', 230, 156, 5, 5); P.glow('#ffd84a', 232, 158, 16, 0.8);
    N.crowd(P, 498, 150, 8, 9, { seed: 5 });
  };

  return [
    { ground: '#4a3f63', foot: '#1a1840', sky: N.sky({ stops: ['#05071f', '#0a1038', '#1c2566', '#4a4596', '#8a5f9c', '#c07a8c'], n: 260, low: 120, band: '#b8c4ff', moon: [0.82, 34, 12], seed: 5, fixed: (P, w) => { N.bank(P, w * 0.3, 62, 70, ['#3b3a86', '#b88ab8'], 2); N.bank(P, w * 0.72, 88, 90, ['#5a4a92', '#ffb0a0'], 5); } }),
      layers: [{ p: 0.03, w: 700, y: 80, h: 112, foot: false, paint: city1 }, { p: 0.055, w: 760, y: 0, h: 192, foot: false, paint: city2 }, { p: 0.1, w: 760, y: 30, h: 162, foot: false, paint: quay, live: quayLive }, { p: 0.3, w: 920, y: 100, h: 92, paint: rail }] },
    { ground: '#4a3454', foot: '#2a1c3c', sky: N.sky({ stops: ['#150d38', '#2c1a5a', '#5a2f78', '#a84a78', '#ee8a68', '#ffc27a'], n: 120, low: 40, seed: 8, fixed: (P, w) => { N.bank(P, w * 0.22, 66, 110, ['#7a3a78', '#ffb08a'], 3); N.bank(P, w * 0.66, 42, 90, ['#5a2f74', '#ff9a8a'], 7); N.bank(P, w * 0.9, 96, 90, ['#b85a78', '#ffd8a0'], 4); } }),
      layers: [{ p: 0.03, w: 700, y: 0, h: 192, foot: false, paint: far2 }, { p: 0.07, w: 700, y: 80, h: 112, foot: false, paint: trees2 }, { p: 0.15, w: 960, y: 60, h: 132, foot: false, paint: lane }, { p: 0.29, w: 800, y: 96, h: 96, paint: yard, live: washing }] },
    { ground: '#16306e', foot: '#0a1640', sky: N.sky({ stops: ['#030618', '#071034', '#11296a', '#2c5aa8', '#5f92cc'], n: 330, low: 130, band: '#a8d0ff', moon: [0.16, 40, 14], seed: 12, fixed: (P, w) => { N.bank(P, w * 0.55, 76, 90, ['#234c94', '#a8d4ff'], 6); N.bank(P, w * 0.86, 52, 60, ['#1a3c80', '#8ab8f0'], 9); } }),
      layers: [{ p: 0.025, w: 720, y: 96, h: 96, foot: false, paint: shore3 }, { p: 0.08, w: 1000, y: -10, h: 202, foot: false, paint: bridge, live: bridgeLive }, { p: 0.27, w: 900, y: 104, h: 88, paint: boats }] }
  ];
};
