/* PAST MOM'S BEDTIME, level 6, above Edmonton: over the roofs with the northern lights by the river valley, inside the giant circuit city, above the clouds where the sky is somebody
   (how: looks/kit.js; what with: nye/paint.js) */
window.KV_NYE = window.KV_NYE || {};
window.KV_NYE.ny6 = function (K, G) {
  'use strict';
  const { mix, lit, fade, rnd, S, hash, mod } = K, N = window.KV_NYE.kit(K), OUT = N.OUT, PI = Math.PI;
  const kept = {}, keep = (k, f) => kept[k] || (kept[k] = f());
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; };

  /* ============ 1: over the roofs, by the river ============ */
  const plain = (P, w) => {   /* the far bank: low hills with the lights of ten thousand kitchens */
    S.ridge(P, w, 138, [[5, 2, 1], [3, 5, 2]], '#15386a', 170, { rim: '#2f6a90' }); N.row(P, w, 150, '#183a72', { min: 6, max: 30, share: 0.35, seed: 6, wMin: 9, wMax: 20 });
    const r = rnd(3); for (let i = 0; i < 110; i++) P.R(i % 4 ? fade('#ffd48a', 0.5 + r(0.5)) : '#c8f0ff', r(w), 141 + r(14), 1, 1);
  };
  /* the old hotel on the bluff: green copper roofs and little turrets */
  const hotel = (P, x, y) => {
    const st = '#6a5a86', hi = lit(st, 0.24), cu = '#3f9a8c', turret = (a, h, w) => { P.R(OUT, x + a - 1, y - h - 1, w + 2, h + 1); P.R(st, x + a, y - h, w, h); P.R(hi, x + a, y - h, 2, h); P.poly(OUT, [x + a - 3, y - h, x + a + w / 2, y - h - w * 1.7 - 2, x + a + w + 3, y - h]); P.poly(cu, [x + a - 1, y - h - 1, x + a + w / 2, y - h - w * 1.7, x + a + w + 1, y - h - 1]); P.poly(lit(cu, 0.3), [x + a - 1, y - h - 1, x + a + w / 2, y - h - w * 1.7, x + a + w * 0.42, y - h - 1]); P.R('#a8e8d8', x + a + w / 2, y - h - w * 1.7 - 5, 1, 5); };
    P.R(OUT, x - 1, y - 55, 82, 55); P.R(st, x, y - 54, 80, 54); P.R(lit(st, -0.2), x + 66, y - 54, 14, 54); P.poly(OUT, [x - 4, y - 53, x + 8, y - 76, x + 72, y - 76, x + 84, y - 53]); P.poly(cu, [x - 2, y - 54, x + 9, y - 74, x + 71, y - 74, x + 82, y - 54]); P.R(lit(cu, 0.35), x + 9, y - 74, 62, 1); for (let i = 0; i < 9; i++) P.R(lit(cu, -0.2), x + 8 + i * 8, y - 72, 1, 18);
    for (let i = 0; i < 5; i++) { P.poly(OUT, [x + 9 + i * 13, y - 56, x + 14 + i * 13, y - 66, x + 19 + i * 13, y - 56]); P.R('#ffd98a', x + 12 + i * 13, y - 60, 4, 5); }
    turret(-6, 62, 14); turret(72, 62, 14); turret(32, 74, 17); for (let r = 0; r < 7; r++) for (let q = 0; q < 14; q++) { const on = hash(q + r * 5, 9) % 9 < 5; P.R(on ? N.LAMP[(q + r) % 5] : '#3a2f5c', x - 2 + q * 6, y - 49 + r * 7, 3, 4); } P.glow('#ffb866', x + 40, y - 24, 64, 0.28);
    N.neon(P, x + 13, y - 98, 'HUSH HOTEL', '#8af0d0');
  };
  const town = (P, w) => {
    N.row(P, w, 156, '#1d2c68', { min: 26, max: 70, share: 0.36, seed: 12, wMin: 16, wMax: 30 });
    N.tower(P, 98, 156, 34, 112, '#2a3f86', { share: 0.5, roof: 'step', seed: 4, rim: '#8ab8ff' }); N.tower(P, 164, 156, 26, 92, '#33306e', { share: 0.46, roof: 'mast', seed: 5 });
    /* the tallest: a blade of glass with a lit edge */
    { const x = 336, y = 156; P.poly(OUT, [x - 1, y, x - 1, 24, x + 37, 38, x + 37, y]); P.poly('#26508e', [x, y, x, 26, x + 36, 39, x + 36, y]); P.poly('#1c3a72', [x + 24, y, x + 24, 35, x + 36, 39, x + 36, y]); P.poly('#9ae8ff', [x, 26, x + 36, 39, x + 36, 41, x, 28]); P.R('#9ae8ff', x, 26, 1, 130); for (let r = 0; r < 18; r++) for (let q = 0; q < 6; q++) { const k = hash(q * 3 + r, 21) % 10; if (46 + r * 6 < 152) P.R(k < 5 ? N.LAMP[k] : '#1a3468', x + 4 + q * 5, 46 + r * 6, 3, 3); } P.glow('#7ad8ff', x + 4, 30, 30, 0.4); }
    N.tower(P, 386, 156, 30, 84, '#3a2f74', { share: 0.5, roof: 'tank', seed: 8 }); N.tower(P, 440, 156, 38, 66, '#24407e', { share: 0.44, roof: 'step', seed: 9 }); N.tower(P, 612, 156, 30, 96, '#2d3a80', { share: 0.4, roof: 'mast', seed: 14 }); N.tower(P, 700, 156, 36, 74, '#33306e', { share: 0.5, roof: '', seed: 15 });
    hotel(P, 214, 156); N.neon(P, 384, 86, 'ZZZ', '#ff9ad0'); N.neon(P, 602, 96, 'UP LATE CAFE', '#ffb05a');
    S.ridge(P, w, 152, [[3, 3, 0], [2, 8, 1]], '#12264e', 192, { rim: '#2a5678' });
  };
  const PCX = 500;   /* where the glass pyramids stand */
  const river = (P, w) => {
    const L = [[60, '#ffc46a', 5], [120, '#ffd48a', 6], [196, '#8af0d0', 8], [250, '#ffc890', 12], [330, '#9ae8ff', 10], [404, '#ff9ad0', 6], [500, '#6af0c0', 22], [556, '#ffd070', 18], [610, '#c08aff', 14], [760, '#ffb05a', 6], [860, '#7af0c8', 10]]; N.sea(P, w, 160, 34, ['#2f7f94', '#1d4f80', '#123260'], L, 8);
    for (let i = 0; i < 26; i++) { const x = hash(i, 3) % w, y = 164 + hash(i, 5) % 22, l = 10 + hash(i, 7) % 26; P.R('#a8d4e4', x, y, l, 2); P.R('#e0f4f8', x + 1, y, l - 3, 1); P.R('#3f7a98', x + 1, y + 2, l - 2, 1); }   /* cakes of ice on their way to bed */
    /* the wooded bank */
    const bank = (x0, x1, y, c) => { for (let x = x0; x < x1; x += 5) { const h = 8 + hash(x, 4) % 12, f = Math.min(1, (x - x0) / 40, (x1 - x) / 40); S.pine(P, x, y + 6 - f * 2, h * (0.5 + f * 0.5) + 4, lit(c, (hash(x, 8) % 5 - 2) * 0.05), {}); } P.R(c, x0, y + 3, x1 - x0, 5); for (let x = x0; x < x1; x += 7) P.R('#b8d8e8', x + hash(x, 2) % 5, y + 5, 5, 1); };
    bank(0, 70, 158, '#1c4a5a'); bank(384, 660, 158, '#1c4a5a'); bank(780, 900, 158, '#1c4a5a');
    /* the high bridge: two decks of black steel on tall legs, over the whole valley */
    const X = 22, W = 372, T = 104, B = 122, st = '#3a4470', hi = '#8a9ad8', dk = '#141a3c';
    for (const a of [40, 118, 196, 274, 350]) { for (const [d, c] of [[-1, dk], [0, st]]) { P.poly(c, [X + a - 5 + d, B + 6, X + a - 1 + d, B + 6, X + a - 9 + d, 170, X + a - 14 + d, 170]); P.poly(c, [X + a + 5 + d, B + 6, X + a + 9 + d, B + 6, X + a + 17 + d, 170, X + a + 12 + d, 170]); } for (let q = 0; q < 3; q++) { const y = B + 10 + q * 13, s = 6 + q * 3.4; P.R(st, X + a - s, y, s * 2 + 4, 1); P.ln(st, X + a - s, y, X + a + s + 3, y + 13, 1); P.ln(st, X + a + s + 3, y, X + a - s, y + 13, 1); } P.R(OUT, X + a - 17, 168, 13, 8); P.R('#6a7498', X + a - 16, 168, 11, 7); P.R(OUT, X + a + 11, 168, 13, 8); P.R('#6a7498', X + a + 12, 168, 11, 7); P.R('#dcecf4', X + a - 16, 168, 11, 1); P.R('#dcecf4', X + a + 12, 168, 11, 1); }
    P.R(OUT, X - 22, T - 1, W + 40, 6); P.R(st, X - 22, T, W + 40, 4); P.R(hi, X - 22, T, W + 40, 1); P.R(OUT, X - 22, B - 1, W + 40, 8); P.R(st, X - 22, B, W + 40, 6); P.R(hi, X - 22, B, W + 40, 1);
    for (let i = 0; i < 24; i++) { const x = X - 20 + i * 17; P.R(dk, x, T + 4, 3, B - T - 4); P.R(hi, x, T + 4, 1, B - T - 4); P.ln(st, x, i % 2 ? T + 4 : B, x + 17, i % 2 ? B : T + 4, 2); } for (let i = 0; i < 16; i++) { const x = X - 8 + i * 25; P.R('#ffe6a0', x, B - 4, 2, 2); P.glow('#ffc46a', x, B - 3, 9, 0.5); }
    /* four glass pyramids with a warm garden in each */
    const pyr = (x, y, s, c, c2) => { const h = s * 1.08; P.glow(c, x, y - h * 0.4, s * 1.25, 0.5); P.poly(OUT, [x - s / 2 - 2, y + 1, x, y - h - 2, x + s / 2 + 2, y + 1]); P.poly(mix(c, '#12305a', 0.35), [x - s / 2, y, x, y - h, x + s * 0.16, y]); P.poly(mix(c, '#12305a', 0.64), [x + s * 0.16, y, x, y - h, x + s / 2, y]); for (let q = 0; q < 4; q++) { P.oval(c2, x - s * 0.26 + q * s * 0.14, y - 3 - q % 2 * 3, s * 0.07, s * 0.1); } for (let q = 1; q < 5; q++) { const f = q / 5, l = x - s / 2 * (1 - f), m = x + s * 0.16 * (1 - f), r = x + s / 2 * (1 - f); P.R(fade('#eafcff', 0.4), l, y - h * f, m - l, 1); P.R(fade('#eafcff', 0.22), m, y - h * f, r - m, 1); P.ln(fade('#eafcff', 0.3), x - s / 2 + s * 0.66 * f, y, x, y - h, 1); } P.ln('#eafcff', x - s / 2, y, x, y - h, 1); P.ln('#c8f0f4', x, y - h, x + s * 0.16, y, 1); P.R('#eafcff', x - 1, y - h - 1, 2, 2); };
    pyr(PCX + 104, 160, 34, '#c08aff', '#5a3a8a'); pyr(PCX, 162, 62, '#5af0b8', '#2a7a58'); pyr(PCX + 60, 163, 50, '#ffc860', '#8a5a34'); pyr(PCX - 44, 163, 30, '#ff8ab0', '#8a3a5a');
    /* a paddle boat, tied up and asleep */
    const b = 700; P.R(OUT, b - 1, 165, 84, 13); P.poly('#d8c8d8', [b, 166, b + 82, 166, b + 76, 177, b + 6, 177]); P.R('#b8485a', b + 3, 174, 76, 2); P.box('#e8dce0', b + 10, 153, 58, 13, OUT); P.box('#e8dce0', b + 16, 143, 40, 11, OUT); for (let i = 0; i < 7; i++) N.win(P, b + 13 + i * 8, 156, 5, 6, i % 3 !== 1, i, { cross: false }); for (let i = 0; i < 4; i++) N.win(P, b + 20 + i * 9, 146, 5, 5, true, i + 2, { cross: false }); for (const q of [24, 34]) { P.R(OUT, b + q - 1, 126, 5, 18); P.R('#4a4470', b + q, 127, 3, 17); P.R('#c85a6a', b + q, 127, 3, 3); } P.disc(OUT, b + 78, 166, 10); P.disc('#c85a6a', b + 78, 166, 9); P.disc('#7a3048', b + 78, 166, 6); for (let i = 0; i < 4; i++) P.ln('#f0b0a0', b + 78 - Math.cos(i * PI / 4) * 8, 166 - Math.sin(i * PI / 4) * 8, b + 78 + Math.cos(i * PI / 4) * 8, 166 + Math.sin(i * PI / 4) * 8, 1); P.text('Z Z', b + 26, 168, '#7a4a6a');
  };
  const riverLive = (P, x, t, W, lite) => {
    N.glints(P, x, t, 900, 166, 22, lite ? 8 : 24, '#9af8d8', W);
    const u = x - 60 + mod(t * 0.3, 1100); if (u < Math.min(W, x + 400) && u > -40) { P.R(OUT, u - 1, 92, 38, 12); P.R('#b84a5c', u, 93, 36, 10); P.R('#f0dcb8', u, 93, 36, 2); for (let i = 0; i < 5; i++) P.R('#ffe49a', u + 3 + i * 7, 96, 5, 4); P.R(OUT, u + 14, 89, 6, 3); P.R('#ffeeb0', u + 36, 99, 2, 2); }   /* the last streetcar */
  };
  const roofs = (P, w) => {   /* the nearest roofs, under snow */
    const SN = '#647ca8', SD = '#465c8c'; P.g.save(); P.g.translate(0, 9);
    const flat = (x, b, y, c) => { P.R(OUT, x - 1, y - 1, b + 2, 200 - y); P.R(c, x, y, b, 200 - y); for (let q = y + 9; q < 192; q += 5) for (let a = (q % 2) * 4; a < b; a += 9) P.R(lit(c, a % 2 ? -0.18 : 0.08), x + a, q, 6, 1); P.R(OUT, x - 4, y - 2, b + 8, 8); P.R(lit(c, 0.2), x - 3, y + 2, b + 6, 3); P.R(SN, x - 3, y - 2, b + 6, 4); P.R(SD, x - 3, y + 1, b + 6, 1); for (let a = 0; a < b; a += 11) P.oval(SN, x + 4 + a, y - 1, 6, 2 + hash(a, x) % 2); };
    const pitch = (x, b, y, c) => { const h = b * 0.34; P.R(OUT, x + 3, y, b - 6, 200 - y); P.R(c, x + 4, y, b - 8, 200 - y); for (let q = y + 6; q < 192; q += 5) P.R(lit(c, -0.14), x + 4, q, b - 8, 1); P.poly(OUT, [x - 6, y + 4, x + b / 2, y - h - 3, x + b + 6, y + 4]); P.poly(SD, [x - 3, y + 2, x + b / 2, y - h, x + b + 3, y + 2]); P.poly(SN, [x - 3, y + 2, x + b / 2, y - h, x + b * 0.56, y + 2]); for (let i = 0; i < 9; i++) P.R(fade('#dcecff', 0.5), x + b * 0.12 + hash(i, x) % (b * 0.4), y - 2 - hash(i, 6) % (h * 0.4), 4, 1); for (let a = 2; a < b; a += 6) P.R('#a8c4e0', x + a, y + 4, 1, 2 + hash(a, 3) % 4); };
    const pot = (x, y, h) => { P.R(OUT, x - 1, y - h - 1, 14, h + 1); P.R('#5a3c50', x, y - h, 12, h); for (let q = 3; q < h; q += 4) P.R('#46304a', x, y - h + q, 12, 1); P.R('#7a566a', x, y - h, 2, h); P.R(OUT, x - 3, y - h - 4, 18, 5); P.R(SN, x - 2, y - h - 4, 16, 3); };
    P.R('#18284e', 0, 172, w, 18); pot(40, 164, 26); flat(6, 92, 158, '#33305c'); pot(150, 150, 22); pitch(110, 96, 162, '#3a3260'); flat(236, 84, 172, '#2c345e'); pitch(352, 88, 164, '#352c58'); pot(470, 160, 24); flat(452, 104, 154, '#33305c'); pitch(572, 104, 166, '#3a3260'); flat(690, 96, 162, '#2c345e'); pot(836, 156, 24); pitch(800, 100, 160, '#352c58');
    for (const [x, y, k] of [[24, 172, 1], [62, 172, 3], [146, 172, 5], [172, 172, 2], [252, 178, 4], [300, 178, 0], [384, 174, 6], [470, 168, 2], [520, 168, 7], [612, 176, 3], [716, 174, 5], [752, 174, 1], [838, 172, 4]]) { N.win(P, x, y, 11, 13, k % 3 > 0, k, { frame: '#4a4a7c' }); if (k % 3) P.glow('#ff9a4a', x + 5, y + 6, 18, 0.22); }
    /* an old water tank, an antenna with a sleepy crow, a telescope for the northern lights */
    P.R(OUT, 262, 144, 3, 24); P.R(OUT, 296, 144, 3, 24); P.ln(OUT, 263, 166, 297, 146, 1); P.box('#4a3a5a', 258, 118, 44, 27, OUT); for (let q = 0; q < 44; q += 6) P.R('#3a2c4c', 258 + q, 119, 1, 25); P.poly(OUT, [254, 118, 280, 102, 306, 118]); P.poly(SD, [257, 117, 280, 104, 303, 117]); P.poly(SN, [257, 117, 280, 104, 282, 117]); P.text('WARM MILK', 263, 128, '#a8b8e0');
    P.R(OUT, 498, 112, 2, 42); for (const [y, s] of [[114, 12], [120, 9], [126, 6]]) P.R(OUT, 499 - s, y, s * 2, 1); P.oval('#0e0a20', 508, 110, 4, 3); P.disc('#0e0a20', 512, 107, 2); P.text('Z', 516, 98, '#8a9ad0');
    P.ln(OUT, 738, 162, 746, 146, 2); P.ln(OUT, 754, 162, 746, 146, 2); P.poly(OUT, [732, 134, 736, 128, 760, 146, 756, 152]); P.poly('#4a6a9a', [735, 134, 737, 131, 757, 146, 755, 149]); N.board(P, 586, 134, 'SHH. LIGHTS ON', '#a898b8', { post: 10, ink: '#3a2a50' }); N.crowd(P, 700, 162, 3, 20, { seed: 8, cols: ['#1c1a3c', '#241e44'], rim: '#7af0c8' }); P.g.restore();
  };
  const roofsLive = (P, x, t, W) => { for (const [a, y] of [[46, 141], [156, 131], [476, 139], [842, 135]]) { const X = x + a; if (X > W + 10 || X < -40) continue; for (let i = 0; i < 4; i++) { const q = mod(t / 3 + i * 20 + a, 80); P.R('rgba(168,190,226,' + (0.34 * (1 - q / 80)).toFixed(2) + ')', X + Math.sin(q / 14 + a) * 3 + q * 0.16, y - q * 0.5, 4 + q / 9, 3 + q / 14); } } };

  /* ============ 2: inside the circuit city ============ */
  const TR = ['#3af0d0', '#ff9a5a', '#ff7ac8', '#8aa8ff'];
  const pathOf = (pts) => { const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return (d) => { let i = 1; while (i < pts.length - 1 && d > L[i]) i++; const f = (d - L[i - 1]) / (L[i] - L[i - 1] || 1); return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]; }; };
  const track = (P, pts, c, ww) => { for (let i = 0; i + 1 < pts.length; i++) P.ln(c, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], ww); };
  const via = (P, x, y, r, c) => { P.disc(lit(c, -0.35), x, y, r + 1); P.disc(c, x, y, r); P.disc('#140c3c', x, y, Math.max(1, r - 2)); };
  const board = (P, w) => {   /* the wall of the machine, very far: bundles of thin tracks, and it goes on for ever */
    for (let k = 0; k < 9; k++) { const y0 = -370 + k * 58 + (k % 2) * 8, c = ['#4a48c0', '#3f6ac0', '#6a48b8'][k % 3], n = 3 + k % 3; for (let i = 0; i < n; i++) { const o = i * 6, y = y0 + o, a = 90 + (k * 73) % 160, b = a + 180 + (k * 31) % 90; track(P, [[0, y], [a - o, y], [a + 26 - o, y + 26], [b + o, y + 26], [b + 26 + o, y], [w, y]], fade(c, 0.5), 1); if (i === 0) via(P, a + 60, y + 26, 3, fade(c, 0.9)); } }
    /* far chips, like blocks of flats with pins for roofs */
    const r = rnd(8); for (let x = 4; x < w - 20;) { const b = 26 + Math.floor(r(30)), h = 26 + Math.floor(Math.pow(r(), 1.4) * 64), y = 164 - h, c = ['#2f2c8a', '#382a86', '#263a90'][Math.floor(r(3))]; for (let q = 3; q < b - 3; q += 5) P.R('#5a68c8', x + q, y - 4, 2, 4); P.R(c, x, y, b, h + 30); P.R(lit(c, 0.25), x, y, b, 1); P.R(lit(c, 0.12), x, y, 2, h); for (let q = y + 6; q < 160; q += 7) for (let a = 4; a < b - 4; a += 6) if (r() < 0.3) P.R(['#6af0d8', '#ffc070', '#c08aff'][Math.floor(r(3))], x + a, q, 3, 2); else P.R(lit(c, -0.2), x + a, q, 3, 2); x += b + 3; }
    for (let y = 110; y < 194; y++) P.R(fade('#46dcdc', (y - 110) / 84 * 0.26), 0, y, w, 1);
  };
  const ROADS = [[[0, 62], [110, 62], [150, 102], [300, 102], [330, 72], [520, 72], [570, 122], [720, 122], [780, 62], [860, 62]], [[0, 126], [60, 126], [104, 82], [236, 82], [280, 126], [470, 126], [530, 66], [660, 66], [720, 126], [860, 126]], [[0, 34], [220, 34], [262, 76], [420, 76], [462, 34], [860, 34]]];
  const roads = (P, w) => {
    ROADS.forEach((p, i) => { const c = TR[i]; for (const [d, k, ww] of [[0, 0.16, 9], [0, 0.3, 5]]) track(P, p.map((q) => [q[0], q[1] + d]), fade(c, k), ww); track(P, p, lit(c, -0.2), 3); track(P, p, lit(c, 0.35), 1); for (const q of p.slice(1, -1)) via(P, q[0], q[1], 4, c); for (let j = 0; j < 9; j++) { const q = pathOf(p)(40 + j * 100); P.glow(c, q[0], q[1], 26, 0.18); } });
    /* tall coils of copper and capacitors, like water towers, on the far side of the road */
    const cap = (x, h, b, c) => { const y = 176 - h; P.R(OUT, x - 1, y + 2, b + 2, h); P.oval(OUT, x + b / 2, y + 3, b / 2 + 1, 5); P.R(c, x, y + 3, b, h); P.R(lit(c, 0.3), x + 2, y + 3, 3, h); P.R(lit(c, -0.28), x + b - 5, y + 3, 5, h); P.R(lit(c, 0.55), x + b - 9, y + 8, 4, h); for (let q = y + 14; q < 176; q += 12) P.R(c, x + b - 8, q, 2, 4); P.oval('#c0c8e8', x + b / 2, y + 2, b / 2, 4); P.oval('#8a94c4', x + b / 2, y + 3, b / 2 - 2, 2); P.R('#5a6298', x + b / 2 - 4, y + 2, 8, 1); P.R('#5a6298', x + b / 2, y, 1, 5); };
    cap(36, 60, 24, '#2f58b8'); cap(64, 44, 20, '#6a3fa8'); cap(418, 70, 26, '#6a3fa8'); cap(448, 50, 22, '#2f58b8'); cap(474, 38, 18, '#a84a7a'); cap(640, 64, 24, '#2f58b8'); cap(806, 48, 22, '#6a3fa8');
    P.R('#1d2470', 0, 168, w, 26); P.R('#3f58c0', 0, 168, w, 1);
  };
  const roadsLive = (P, x, t, W, lite) => { ROADS.forEach((p, i) => { const at = keep('p' + i, () => pathOf(p)), n = lite ? 2 : 6; for (let j = 0; j < n; j++) { const d = mod((i % 2 ? -1 : 1) * t * (0.7 + i * 0.12) + j * 157, 940); if (d > 930) continue; for (let k = 0; k < 4; k++) { const q = at(d - (i % 2 ? -k : k) * 4), X = x + q[0]; if (X < -4 || X > W + 4) continue; P.R(k ? fade(TR[i], 0.9 - k * 0.24) : '#ffffff', X - 2, q[1] - 1, 4, 3); } } }); };
  const chip = (P, x, y, b, h, c, s, o) => {   /* a chip that is a house: gold pins for feet, windows for lights */
    o = o || {}; const t = y - h; for (let q = 5; q < b - 6; q += 9) { P.R(OUT, x + q - 1, t - 7, 6, 8); P.R('#d89a48', x + q, t - 6, 4, 7); P.R('#ffe09a', x + q, t - 6, 1, 7); } P.R(OUT, x - 1, t - 1, b + 2, h + 2); P.R(c, x, t, b, h); P.R(lit(c, 0.35), x, t, b, 2); P.R(lit(c, 0.16), x, t, 3, h); P.R(lit(c, -0.3), x + b - 6, t, 6, h); P.disc(lit(c, -0.35), x + 9, t + 10, 3); P.disc(lit(c, 0.15), x + 9, t + 11, 2); if (s) P.text(s, x + 17, t + 8, lit(c, 0.6));
    for (let q = t + 20, r = 0; q < y - 8; q += 12, r++) for (let a = 8, k = 0; a < b - 14; a += 11, k++) { const on = hash(k + r * 7, b + (o.seed || 0)) % 10 < 6; P.R(lit(c, -0.45), x + a - 1, q - 1, 9, 9); if (on) { const L = ['#ffc46a', '#ffdc8a', '#7af0d0', '#ff9ac8'][hash(k, r + b) % 4]; P.R(L, x + a, q, 7, 7); P.R(lit(L, 0.5), x + a, q, 7, 2); if (hash(k, r) % 4 === 0) { P.R(lit(L, -0.6), x + a + 2, q + 3, 3, 4); } } else P.R(lit(c, -0.3), x + a, q, 7, 7); }
  };
  const HUB = 316, HY = 84;   /* the middle of the big fan */
  const cityHall = (P, w) => {
    P.R('#17205e', 0, 172, w, 22); P.R('#3a6ac8', 0, 172, w, 1);
    chip(P, 24, 176, 96, 62, '#2a4aa0', 'ZZ-01', { seed: 1 }); N.neon(P, 34, 90, 'DO NOT UNPLUG', '#ff8ab0');
    /* three sticks of memory: high, thin and full of rooms */
    for (const [x, h, c] of [[138, 104, '#1f7a6a'], [160, 118, '#2a8a72'], [182, 96, '#1f7a6a']]) { const t = 176 - h; P.R(OUT, x - 1, t - 1, 20, h + 2); P.R(c, x, t, 18, h); P.R(lit(c, 0.35), x, t, 18, 1); P.R(lit(c, 0.16), x, t, 2, h); for (let q = t + 5; q < 160; q += 15) { P.R('#14203c', x + 4, q, 10, 11); P.R('#3a4a78', x + 4, q, 10, 1); P.R(hash(q, x) % 3 ? '#7af0d0' : '#ffc46a', x + 6, q + 4, 2, 3); P.R(hash(q, x + 2) % 3 ? '#ffc46a' : '#33406c', x + 10, q + 4, 2, 3); } for (let q = 1; q < 17; q += 3) P.R('#e0a850', x + q, 168, 2, 8); }
    /* the great processor: city hall, with a fan as big as a fair wheel and fins for a roof */
    const X = 226, y = 176, b = 180; for (let i = 0; i < 15; i++) { P.R(OUT, X + 8 + i * 11, 112, 8, 20); P.R('#7a86c8', X + 9 + i * 11, 113, 6, 19); P.R('#b8c4f4', X + 9 + i * 11, 113, 2, 19); P.R('#4a549a', X + 13 + i * 11, 113, 2, 19); }
    P.R(OUT, X - 1, 129, b + 2, y - 128); P.R('#3a3a92', X, 130, b, y - 130); P.R('#7a82e0', X, 130, b, 2); P.R('#5058b4', X, 132, 4, 44); P.R('#28286c', X + b - 8, 132, 8, 44); for (let i = 0; i < 16; i++) { P.R('#d89a48', X + 6 + i * 11, y - 7, 5, 8); P.R('#ffe09a', X + 6 + i * 11, y - 7, 1, 8); }
    for (let i = 0; i < 13; i++) if (i < 4 || i > 8) for (let r = 0; r < 2; r++) { P.R('#1c1c54', X + 9 + i * 13, 137 + r * 15, 9, 12); if (hash(i, r + 3) % 5) { P.R('#ffc46a', X + 10 + i * 13, 138 + r * 15, 7, 10); P.R('#ffe6a8', X + 10 + i * 13, 138 + r * 15, 7, 3); } }
    N.neon(P, X + 57, 143, 'SLEEP MODE', '#7af0d8'); P.glow('#7af0d8', X + 90, 152, 70, 0.22);
    P.disc(OUT, HUB, HY, 45); P.disc('#4a549a', HUB, HY, 44); P.disc('#9aa8e8', HUB - 1, HY - 1, 42); P.disc('#5a64b0', HUB, HY, 41); P.disc('#1a1a56', HUB, HY, 38); P.disc('#232470', HUB, HY, 30); P.disc('#1a1a56', HUB, HY, 24); for (let i = 0; i < 16; i++) { const a = i * PI / 8 + 0.2; P.R(i % 2 ? '#ffd48a' : '#7af0d8', HUB + Math.cos(a) * 41 - 1, HY + Math.sin(a) * 41 - 1, 2, 2); } P.glow('#7a9aff', HUB, HY, 66, 0.3);
    chip(P, 520, 176, 84, 84, '#7a3a8a', 'NAP 64', { seed: 3 }); chip(P, 612, 176, 70, 50, '#2a5a9a', 'PILLOW', { seed: 5 }); N.neon(P, 512, 62, 'LOADING 2027', '#ffc05a'); P.R(OUT, 520, 80, 84, 7); P.R('#2a2458', 521, 81, 82, 5); P.R('#ffb84e', 522, 82, 78, 3); P.R('#ffe6a0', 522, 82, 78, 1);
    /* a coil of copper: the arcade */
    { const x = 420, yy = 160; P.R(OUT, x - 4, yy - 26, 88, 42); P.R('#2a2c70', x - 3, yy - 25, 86, 41); for (let i = 0; i < 9; i++) { P.oval(OUT, x + 5 + i * 9, yy - 8, 6, 17); P.oval('#c8743c', x + 5 + i * 9, yy - 8, 5, 16); P.oval('#ffb878', x + 4 + i * 9, yy - 10, 3, 12); P.oval('#2a2c70', x + 6 + i * 9, yy - 8, 2, 12); } }
    chip(P, 730, 176, 104, 72, '#2a7a8a', 'BLANKET 8', { seed: 7 }); for (const [x, h, c] of [[858, 88, '#1f7a6a'], [880, 72, '#2a8a72']]) { const t = 176 - h; P.R(OUT, x - 1, t - 1, 20, h + 2); P.R(c, x, t, 18, h); P.R(lit(c, 0.35), x, t, 18, 1); for (let q = t + 5; q < 160; q += 15) { P.R('#14203c', x + 4, q, 10, 11); P.R(hash(q, x) % 3 ? '#7af0d0' : '#ffc46a', x + 6, q + 4, 2, 3); } }
  };
  const hallLive = (P, x, t, W) => {
    const X = x + HUB; if (X > -50 && X < W + 50) { const a = (G.reduced ? 0 : t) / 46; for (let i = 0; i < 7; i++) { const u = a + i * PI * 2 / 7, p = (r, d) => [X + Math.cos(u + d) * r, HY + Math.sin(u + d) * r]; P.poly('#6a78d0', [].concat(p(8, -0.2), p(35, 0.12), p(36, 0.52), p(22, 0.6), p(8, 0.7))); P.poly('#a8b8ff', [].concat(p(10, -0.1), p(35, 0.12), p(35, 0.22), p(12, 0.16))); } P.disc(OUT, X, HY, 11); P.disc('#8a96e0', X, HY, 10); P.disc('#c8d0ff', X - 2, HY - 2, 6); P.R('#2a2a70', X - 6, HY, 4, 1); P.R('#2a2a70', X + 2, HY, 4, 1); P.R('#2a2a70', X - 2, HY + 4, 4, 1); }   /* it hums in its sleep */
    for (const [q, y, c] of [[72, 82, '#ff8ab0'], [170, 54, '#7af0d0'], [562, 54, '#ffc05a'], [782, 96, '#8ad0ff']]) { const X2 = x + q; if (X2 < -4 || X2 > W) continue; P.R('#8a94c8', X2, y, 1, 5); P.R(Math.sin(t / 40 + q) > 0 ? c : lit(c, -0.6), X2 - 1, y - 2, 3, 3); }
  };
  const cat = (P, x) => { G.vader(x + 560, 187, 1.05); };
  const nearBoard = (P, w) => {
    const c = '#142a5a'; P.R(c, 0, 176, w, 18); P.R('#3a7a9a', 0, 176, w, 1); P.R('#1c3c70', 0, 177, w, 2); for (let i = 0; i < 24; i++) { const x = i * 39, d = 8 + hash(i, 3) % 14; track(P, [[x, 183], [x + d, 183], [x + d + 5, 188], [x + 34, 188]], i % 3 ? '#24688a' : '#8a5a48', 1); P.R(i % 3 ? '#3a90a0' : '#b87a50', x + 33, 187, 3, 3); }
    const m = (a) => lit(a, -0.34);
    /* small parts, as big as sheds and hedges from here */
    const res = (x, a) => { P.R('#6a7098', x - 10, 166, 58, 2); P.R('#6a7098', x - 10, 166, 2, 11); P.R('#6a7098', x + 46, 166, 2, 11); P.R(OUT, x - 1, 159, 40, 15); P.round(m('#c8a080'), x, 160, 38, 13); P.R(lit(m('#c8a080'), 0.25), x + 1, 161, 36, 2); a.forEach((q, i) => P.R(m(q), x + 5 + i * 8, 160, 4, 13)); };
    const can = (x, h, b, q) => { P.R(OUT, x - 1, 177 - h, b + 2, h); P.R(m(q), x, 178 - h, b, h - 1); P.R(lit(m(q), 0.22), x + 2, 178 - h, 3, h - 1); P.R(lit(m(q), -0.3), x + b - 4, 178 - h, 4, h - 1); P.oval('#7a84b0', x + b / 2, 178 - h, b / 2, 3); P.R('#4a5488', x + b / 2 - 3, 178 - h, 6, 1); };
    const led = (x, q) => { P.R('#5a6490', x + 2, 160, 1, 17); P.R('#5a6490', x + 7, 160, 1, 17); P.R(OUT, x - 1, 145, 12, 16); P.disc(OUT, x + 5, 146, 6); P.disc(m(q), x + 5, 146, 5); P.R(m(q), x, 146, 10, 12); P.R(lit(q, 0.1), x + 2, 147, 3, 6); P.R(m(q), x - 1, 157, 12, 3); P.glow(q, x + 5, 150, 24, 0.4); };
    const small = (x, b, h, s) => { for (let q = 3; q < b - 3; q += 7) { P.R('#8a7250', x + q, 172, 3, 6); } P.box('#1c2048', x, 173 - h, b, h, OUT); P.disc('#343a70', x + 6, 179 - h, 2); if (s) P.text(s, x + 12, 171 - h / 2 - 2, '#7a88c8'); };
    res(40, ['#c85a5a', '#e8c35a', '#5a8ad8']); can(110, 34, 18, '#3a6ae0'); can(132, 24, 15, '#a85ad8'); led(172, '#5af0b0'); small(206, 70, 20, 'SNORE 2.0'); res(330, ['#5aa87a', '#c85a5a', '#e8c35a']); led(404, '#ff8ac0'); can(436, 40, 20, '#a85ad8'); N.board(P, 484, 148, '99 PERCENT ASLEEP', '#8a90b8', { post: 18, ink: '#1c1c4a' }); can(640, 30, 18, '#3a6ae0'); can(661, 38, 18, '#3a6ae0'); small(700, 62, 24, 'YAWN.EXE'); res(796, ['#a85ad8', '#5a8ad8', '#c85a5a']); led(866, '#7ad0ff');
    for (let i = 0; i < 6; i++) { P.hang(['#2a3a78', '#3a2f70', '#24507a'][i % 3], 226 + i * 3, 156, 440 + i * 3, 142, 26 - i, 0); }
  };

  /* ============ 3: above the clouds, where the sky is somebody ============ */
  /* the face, dot by dot, once: [without its eyes' colour, the lids over them, the lids shut]. 380 x 200, its middle at 190, 88 */
  const FW = 380, FH = 200, CX = 190, EY = 78, EX = 38, EW = 21;
  const eyeTop = (u) => -7.8 * Math.pow(1 - u * u, 0.7) + (u > 0 ? -1.2 : 0.8) * u * u, eyeLow = (u) => 7.5 * Math.pow(1 - u * u, 0.8) - 1;   /* u: -1 the inner corner, 1 the outer */
  const face = () => {
    const D = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5], px = (c) => mix(c, c, 0).match(/\w\w/g).map((v) => parseInt(v, 16));
    const SK = ['#a04a86', '#c4608a', '#e07e8e', '#f49c92', '#ffb89c', '#ffd2ae', '#ffe6c4'].map(px), HA = ['#54297e', '#6d3590', '#8a479c', '#aa5ca2', '#cc7aa4', '#eca0a4'].map(px), EYE = ['#ffe8d8', '#ffd4c4', '#e8a8b0'].map(px);
    const [c, g] = sheet(FW, FH), [l, lg] = sheet(FW, FH), [s, sg] = sheet(FW, FH), A = g.createImageData(FW, FH), B = lg.createImageData(FW, FH), C = sg.createImageData(FW, FH);
    const dot = (I, i, q, a) => { I.data[i] = q[0]; I.data[i + 1] = q[1]; I.data[i + 2] = q[2]; I.data[i + 3] = a; }, tone = (R, v, d) => { v = Math.max(0, Math.min(0.999, v)) * (R.length - 1); const n = Math.floor(v); return R[n + (v - n > d ? 1 : 0)]; }, bump = (x, y, a, b, rx, ry) => Math.exp(-((x - a) * (x - a) / (rx * rx) + (y - b) * (y - b) / (ry * ry)));
    for (let y = 0; y < FH; y++) for (let x = 0; x < FW; x++) {
      const i = (y * FW + x) * 4, d = (D[(y & 3) * 4 + (x & 3)] + 0.5) / 16, X = x - CX, Y = y - 88, jaw = Y > 0 ? 82 - Y * Y * 0.0042 : 82, nx = X / jaw, ny = Y / 86, r = Math.sqrt(nx * nx + ny * ny);
      /* the hair line: a soft parting in the middle */
      const part = -62 + Math.pow(Math.abs(X + 5) / 66, 2.7) * 40, skin = r < 1 && Y > part;
      if (skin) {
        let v = 0.74 - nx * 0.10 - ny * 0.05 - Math.pow(r, 5) * 0.42 - Math.max(0, 1 - (Y - part) / 16) * 0.2;
        v += bump(X, Y, -4, -36, 34, 18) * 0.13 + bump(X, Y, -2, 14, 5, 22) * 0.15 - bump(X, Y, 9, 17, 5, 12) * 0.11 - bump(X, Y, 1, 28, 11, 4) * 0.2 + bump(X, Y, -40, 24, 20, 13) * 0.10 + bump(X, Y, 36, 24, 18, 13) * 0.06 + bump(X, Y, 0, 56, 16, 8) * 0.10 - bump(X, Y, 0, 47, 15, 3) * 0.14;
        for (const e of [-1, 1]) v -= bump(X, Y, e * EX, -20, 24, 7) * 0.2;
        let q = tone(SK, v, d); const bl = bump(X, Y, -48, 26, 17, 10) + bump(X, Y, 48, 26, 17, 10); if (bl * 0.75 > d + 0.12) q = [(q[0] + 240) / 2, (q[1] + 96) / 2, (q[2] + 118) / 2];
        dot(A, i, q, 255); dot(B, i, q, 255); dot(C, i, q, 255);
        for (const e of [-1, 1]) { const u = (X * e - EX) / EW; if (u > -1 && u < 1) { const h = y - EY, t = eyeTop(u), b = eyeLow(u); if (h > t && h < b) { dot(A, i, h < t + 3 ? EYE[2] : h < t + 5 && d > 0.5 ? EYE[1] : EYE[0], 255); dot(B, i, q, 0); } } }
      } else {
        /* the hair: long strands that run out into the morning clouds */
        const ax = Math.abs(X), s1 = X < 0 ? -1 : 1, out = 116 + Math.sin(y / 15 + s1) * 6 + Math.max(0, y - 90) * 0.62 + Math.sin(y / 7) * 3, topY = 4 + ax * ax * 0.0028 + Math.sin(ax / 9) * 1.6; if (ax < out && y > topY) { const k = Math.min(1, (out - ax) / 34, (y - topY) / 12), f = ax * 0.062 - y * 0.012 + Math.sin(y / 26 + ax / 40) * 1.5, st = Math.sin(f * 5.2) * 0.5 + Math.sin(f * 11 + 1) * 0.22; let v = 0.36 + st * 0.3 - X * 0.0012 + (1 - k) * 0.3 - (r < 1.12 ? 0.24 : 0); v += bump(ax, y, 58, 22, 26, 9) * 0.3; if (k > d * 0.95) { const q = tone(HA, v, d); dot(A, i, q, 255); dot(B, i, q, 255); dot(C, i, q, 255); } }
      }
    }
    g.putImageData(A, 0, 0); lg.putImageData(B, 0, 0); sg.putImageData(C, 0, 0);
    const R = (h, c2, x, y, w, k) => { h.fillStyle = c2; h.fillRect(Math.round(x), Math.round(y), w, k); };
    for (const h of [g, lg, sg]) {
      for (const e of [-1, 1]) for (let q = -24; q <= 24; q++) { const f = (q + 24) / 48, y = EY - 23 - Math.sin(Math.pow(f, 0.8) * PI) * 6 + f * 3, th = f < 0.12 || f > 0.9 ? 1 : f < 0.7 ? 3 : 2; R(h, '#8a4088', CX + e * (EX + q) , y, 1, th); }   /* kind brows */
      R(h, '#b8587c', CX - 9, 88 + 27, 4, 1); R(h, '#b8587c', CX + 5, 88 + 27, 4, 1); R(h, '#c86a84', CX - 3, 88 + 29, 6, 1);
      for (let q = -23; q <= 23; q++) { const f = q / 23, y = 88 + 41 - f * f * 5 - (Math.abs(f) > 0.86 ? 1 : 0), up = (1 - f * f) * 4 - Math.exp(-q * q / 9) * 1.6, lo = (1 - f * f) * 5; if (Math.abs(q) < 20) { R(h, '#d85c7c', CX + q, y - up, 1, up + 0.6); R(h, '#ea7c8c', CX + q, y + 1, 1, lo); if (q > -11 && q < 4) R(h, '#ffb0a8', CX + q, y + 2, 1, 1); } R(h, '#8a3468', CX + q, y, 1, 1); }   /* a small smile that has been up all night */
      R(h, '#b04a78', CX - 25, 88 + 34, 2, 2); R(h, '#b04a78', CX + 24, 88 + 34, 2, 2);
      /* stars in her hair, and a moon to hold it */
      for (const [x, y, k] of [[74, 60, 1], [92, 26, 0], [120, 14, 1], [262, 20, 0], [296, 48, 1], [312, 88, 0], [70, 104, 0], [54, 138, 1], [318, 130, 1], [240, 8, 0]]) { R(h, '#fff0c8', x, y, 1, 1); if (k) { R(h, 'rgba(255,240,200,.6)', x - 1, y, 3, 1); R(h, 'rgba(255,240,200,.6)', x, y - 1, 1, 3); } }
      for (let q = -9; q <= 9; q++) { const a = Math.sqrt(81 - q * q), b2 = 49 - (q + 2) * (q + 2), b = b2 > 0 ? Math.sqrt(b2) : -1, x0 = 268 - a, x1 = b < 0 ? 268 + a : 272 - b; if (x1 > x0) { R(h, '#ffe6a8', x0, 34 + q, Math.round(x1 - x0), 1); R(h, '#fff8dc', x0, 34 + q, 1, 1); } }
    }
    const line = (h, f, col) => { for (const e of [-1, 1]) for (let q = -EW; q <= EW + 3; q++) { const u = Math.min(1, q / EW), y = EY + f(u) - (q > EW ? (q - EW) * 1.2 : 0); R(h, col, CX + e * (EX + q) - (e < 0 ? 1 : 0), y - 1, 1, q > -EW * 0.6 ? 3 : 2); if (q > 4 && q % 5 === 0) { R(h, col, CX + e * (EX + q + 1), y - 3, 1, 2); R(h, col, CX + e * (EX + q + 2), y - 4, 1, 1); } } };
    line(lg, eyeTop, '#5a2470'); for (const e of [-1, 1]) for (let q = -EW + 4; q < EW; q++) { const u = q / EW; R(lg, '#c8688c', CX + e * (EX + q), EY + eyeLow(u), 1, 1); if (Math.abs(u) < 0.8) R(lg, '#c4688e', CX + e * (EX + q), EY + eyeTop(u) - 5, 1, 1); }
    for (const e of [-1, 1]) for (let q = -EW; q <= EW + 1; q++) { const u = Math.min(1, q / EW), y = EY + 4.5 * Math.sqrt(Math.max(0, 1 - u * u)); R(sg, '#5a2470', CX + e * (EX + q), y, 1, 2); if (q > 2 && q % 5 === 0) { R(sg, '#5a2470', CX + e * (EX + q + 1), y + 2, 1, 2); } if (Math.abs(u) < 0.8) R(sg, '#c4688e', CX + e * (EX + q), EY - 6 * Math.sqrt(1 - u * u), 1, 1); }
    return [c, l, s];
  };
  const iris = () => { const [c, g] = sheet(23, 23); for (const [r, q] of [[10, '#4a2070'], [9, '#7a48b8'], [7, '#9a68d4'], [4.4, '#2c1248']]) { g.fillStyle = q; for (let y = -11; y <= 11; y++) { const s = r * r - y * y; if (s > 0) { const h = Math.round(Math.sqrt(s)); g.fillRect(11 - h, 11 + y, h * 2 + 1, 1); } } } g.fillStyle = '#d0a0f0'; g.fillRect(9, 17, 6, 1); g.fillRect(8, 16, 2, 1); g.fillRect(14, 16, 2, 1); g.fillStyle = '#fff6e8'; g.fillRect(6, 5, 4, 4); g.fillRect(14, 13, 2, 2); return c; };
  const look = { x: 0, y: 0 };
  const faceLive = (P, x, t, W) => {
    if (G.fight) return; const cam = G.camX + G.from, a = Math.max(0, Math.min(1, (G.gate - 480 - cam) / 110)); if (a <= 0) return;   /* she is gone before the boss's gate is near */
    const L = keep('face', face), I = keep('iris', iris), [b, g] = keep('buf', () => sheet(FW, FH)), X = Math.round(x + W * 0.66 - CX), top = -3, near = (v, m) => Math.max(-m, Math.min(m, v)), px = G.P ? G.P.x - cam : W / 2;
    look.x += (near((px - X - CX) / 18, 7) - look.x) * 0.08; look.y += (near(((G.P && G.P.y || 150) - 90) / 30, 3) - look.y) * 0.08; g.clearRect(0, 0, FW, FH); g.drawImage(L[0], 0, 0); for (const e of [-1, 1]) g.drawImage(I, Math.round(CX + e * EX - 11 + look.x), Math.round(EY - 12 + look.y)); g.drawImage(mod(t, 290) < 11 ? L[2] : L[1], 0, 0);
    P.g.save(); P.g.globalAlpha = 0.94 * a; P.g.drawImage(b, X, top); P.g.restore();
  };
  const bankOf = (P, w, y, s, C, seed, o) => {   /* a sea of clouds: heaps that join up, darker towards their feet */
    const r = rnd(seed); P.fadeV(0, y - s * 0.1, w, 194 - y + s * 0.1, [C[1], C[0], o.deep]); const L = [], n = Math.round(w / (s * 0.66)); for (let i = 0; i < n; i++) L.push([Math.round((i + r(0.5)) * w / n), y + r(s * 0.3), s * r(0.62, 1.12)]);
    for (const [x, a, k] of L) for (const d of [0, -w, w]) if (x + d + k * 2 > 0 && x + d - k * 2 < w) P.g.save(), P.g.translate(d, 0), S.cloud(P, x, a + k * 0.16, k, C, Math.round(x) + seed), P.g.restore(); if (o.rim) for (const [x, a, k] of L) for (let i = 0; i < 4; i++) P.R(fade(o.rim, 0.5), x - k * 0.5 + r(k * 0.7), a - k * r(0.2, 0.62), 3 + r(8), 1);
    for (let i = 0; i < w / 22; i++) P.R(fade(C[2], 0.28), r(w), y + r(194 - y), 10 + r(26), 1);
  };
  const cl1 = (P, w) => { for (let y = 116; y < 170; y++) P.R(fade('#ffdca0', (y - 116) / 54 * 0.4), 0, y, w, 1); bankOf(P, w, 163, 36, ['#c8648c', '#ea8c94', '#ffc09c'], 3, { deep: '#b45a8a', rim: '#ffe6b8' }); };
  const cl2 = (P, w) => {
    bankOf(P, w, 172, 46, ['#9a4a86', '#c46a90', '#ec949a'], 8, { deep: '#7e3f80', rim: '#ffcaa4' });
    /* beds of cloud with somebody's washing up here: a sock, a pillow, a kite that was lost last summer */
    const x = 716; P.poly(OUT, [x, 112, x + 13, 128, x, 146, x - 13, 128]); P.poly('#6a5ac0', [x, 114, x + 11, 128, x, 144, x - 11, 128]); P.poly('#8a7ae0', [x, 114, x, 144, x - 11, 128]); P.R('#ffd0a0', x, 114, 1, 30); P.R('#ffd0a0', x - 11, 128, 22, 1); for (let i = 0; i < 24; i++) P.R('#7a3f80', x + Math.sin(i / 3) * 4, 145 + i, 1, 1); for (const q of [6, 13]) { P.R('#f0a0b0', x - 4 + Math.sin((q) / 3) * 4, 145 + q, 3, 2); P.R('#f0a0b0', x + 2 + Math.sin((q) / 3) * 4, 145 + q, 3, 2); }
    N.board(P, 210, 140, 'QUIET. SKY AT WORK', '#d8b0b8', { post: 30, ink: '#5a2a68', wood: '#6a3a68' });
  };
  const cl3 = (P, w) => { bankOf(P, w, 186, 40, ['#5a2f74', '#7c4384', '#a85e90'], 14, { deep: '#43245f', rim: '#e08a98' }); N.board(P, 640, 148, 'BED: STRAIGHT DOWN', '#b088a0', { post: 34, ink: '#3f1f58', wood: '#54305c' }); };
  const day = (P, w) => {
    const X = w * 0.62, Y = 168; for (let i = 0; i < 18; i++) { const a = PI + (i + 0.5) * PI / 18, b = a + PI / 40; for (let k = 0; k < 9; k++) { const m = k * 44, n = m + 44, c = 'rgba(255,224,160,' + (0.1 * (1 - k / 9)).toFixed(3) + ')'; P.poly(c, [X + Math.cos(a) * m, Y + Math.sin(a) * m, X + Math.cos(a) * n, Y + Math.sin(a) * n, X + Math.cos(b) * n, Y + Math.sin(b) * n, X + Math.cos(b) * m, Y + Math.sin(b) * m]); } } P.glow('#ffca80', X, Y, 210, 0.45);
    N.bank(P, w * 0.12, 60, 74, ['#c0609a', '#ffc0a0'], 3); N.bank(P, w * 0.2, 104, 60, ['#e88490', '#ffe0b0'], 6); N.bank(P, w * 0.95, 40, 60, ['#a04c98', '#ffb0a0'], 9); N.bank(P, w * 0.4, -70, 90, ['#6a3598', '#e88ab0'], 12); N.bank(P, w * 0.8, -170, 80, ['#4a2888', '#b068b0'], 5);
  };
  /* midnight for the fight. These pictures are painted like any strip, but off the screen (y 3000): midnight() lays them over the morning */
  const DARK = {}, off = (k, fn) => (P, w, h) => { DARK[k] = P.g.canvas; P.g.save(); P.g.translate(0, 3000 - (k === 'sky' ? -400 : k === 'town' ? 100 : 150)); fn(P, w, h); P.g.restore(); };
  const dSky = off('sky', (P, w, h) => { N.sky({ stops: ['#02030f', '#04071f', '#070d30', '#0c1640', '#152456', '#22366c'], n: 150, low: 110, seed: 17 })(P, w, h); });
  const dTown = off('town', (P, w) => { for (let y = 112; y < 168; y++) P.R(fade('#ffa878', (y - 112) / 56 * 0.16), 0, y, w, 1); N.row(P, w, 176, '#131c4a', { min: 12, max: 50, share: 0.36, seed: 31, wMin: 12, wMax: 26, rim: '#2c3c78' }); N.row(P, w, 180, '#0e153c', { min: 6, max: 26, share: 0.42, seed: 44, wMin: 12, wMax: 24, roofs: ['', 'tank', ''], rim: '#243268' }); P.R('#0e153c', 0, 178, w, 16); });
  const dCloud = off('cloud', (P, w) => { bankOf(P, w, 188, 30, ['#0c1236', '#141c48', '#1f2a5e'], 21, { deep: '#080c26' }); });
  let night = 0;
  const midnight = (P, x, t, W, lite) => {
    if (!G.fight) { night = 0; return; } night = lite ? 1 : Math.min(1, night + 0.05); const g = P.g, lay = (c, p, y) => { if (!c || !c.width) return; for (let q = -Math.round(mod(G.camX * p, c.width)); q < W; q += c.width) g.drawImage(c, q, y); };
    g.save(); g.globalAlpha = night; P.R('#02030f', 0, -1200, W, 801); lay(DARK.sky, 0, -400); lay(DARK.town, 0.06, 100); lay(DARK.cloud, 0.2, 150); g.restore();
  };

  return [
    { ground: '#0f4a3e', foot: '#12203e', sky: N.sky({ stops: ['#020518', '#040a2a', '#081640', '#0e2c5c', '#165070', '#2a7a80'], n: 330, low: 130, band: '#a8d8ff', seed: 6 }),
      layers: [{ p: 0, w: 4000, h: 92, live() { G.lights([['90,255,180', 40], ['120,220,255', 58], ['200,140,255', 74]]); } }, { p: 0.025, w: 720, y: 100, h: 92, foot: false, paint: plain }, { p: 0.055, w: 800, y: 0, h: 192, foot: false, paint: town }, { p: 0.1, w: 900, y: 80, h: 114, foot: false, paint: river, live: riverLive }, { p: 0.29, w: 920, y: 92, h: 102, paint: roofs, live: roofsLive }] },
    { ground: '#0f4a3e', foot: '#101c44', sky: N.sky({ stops: ['#070426', '#0e0838', '#1c1260', '#30208c', '#3f3cb0', '#3a78b8'], n: 0, seed: 3 }),
      layers: [{ p: 0.03, w: 700, y: -400, h: 594, foot: false, paint: board }, { p: 0.065, w: 860, y: 10, h: 184, foot: false, paint: roads, live: roadsLive }, { p: 0.11, w: 920, y: 20, h: 174, foot: false, paint: cityHall, live: hallLive }, { p: 0.23, w: 1100, live: cat }, { p: 0.29, w: 920, y: 120, h: 74, paint: nearBoard }], air: ['fly', '#7af0d8', '#ffc46a'] },
    { ground: '#0f4a3e', foot: '#211a46', sky: N.sky({ stops: ['#140a40', '#2a1562', '#542a88', '#9a4698', '#e87c90', '#ffc49a'], n: 70, low: 30, seed: 9, fixed: day }),
      layers: [{ p: 0.03, w: 4000, h: 92, live: faceLive }, { p: 0.07, w: 760, y: 100, h: 94, foot: false, paint: cl1 }, { p: 0.13, w: 840, y: 106, h: 88, foot: false, paint: cl2 }, { p: 0.24, w: 900, y: 140, h: 54, paint: cl3 },
        { p: 0.3, w: 640, y: 3000, h: 592, foot: false, paint: dSky }, { p: 0.3, w: 760, y: 3000, h: 94, foot: false, paint: dTown }, { p: 0.3, w: 820, y: 3000, h: 44, foot: false, paint: dCloud }, { p: 0.3, w: 4000, y: 100, h: 92, live: midnight }] }
  ];
};
