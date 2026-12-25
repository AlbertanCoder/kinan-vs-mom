/* PAST MOM'S BEDTIME, level 4, New York: the square of screens under the great ball, the brick houses over the washing, the blanket fort on the roofs (how: looks/kit.js; what with: nye/paint.js) */
window.KV_NYE = window.KV_NYE || {};
window.KV_NYE.ny4 = function (K, G) {
  'use strict';
  const { mix, lit, fade, rnd, hash, mod } = K, N = window.KV_NYE.kit(K), OUT = N.OUT, PI = Math.PI;
  const BULB = ['#ffd86a', '#ff8fb4', '#7be8b4', '#8ad0ff'], DARK = ['#1f1a38', '#261d40', '#1c2040'];

  /* the air of the night over what is painted already, never over the sky behind it */
  const veil = (P, c, y, h) => { P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.R(c, 0, y, P.w, h); P.g.restore(); };

  /* a thin haze that gets thicker further down */
  const haze = (P, c, y, h, a) => { for (let i = 0; i < 8; i++) P.R(fade(c, a * (i + 1) / 8), 0, y + i * h / 8, P.w, h / 8); };

  /* ============ things of this town ============ */
  /* an old tower that gets thinner in steps, up to a needle; x: its middle */
  const deco = (P, x, y, w, h, c, crown) => {
    let t = y; for (const [k, f] of [[0.5, 1], [0.2, 0.74], [0.13, 0.52], [0.08, 0.3]]) { const H = h * k, W = Math.round(w * f / 2) * 2; t -= H; P.R(c, x - W / 2, t, W, H + 1); P.R(lit(c, 0.3), x - W / 2, t, W, 1); P.R(lit(c, 0.16), x - W / 2, t, 2, H); P.R(lit(c, -0.24), x + W / 2 - W * 0.24, t + 1, W * 0.24, H);
      for (let q = 4; q < W - 3; q += 5) { P.R(lit(c, -0.2), x - W / 2 + q, t + 3, 2, H - 3); for (let v = 4; v < H - 3; v += 6) { const m = hash(q + W, v) % 9; if (m < 4) P.R(N.LAMP[m], x - W / 2 + q, t + v, 2, 3); } } }
    const W = w * 0.3; for (let q = 0; q < 3; q++) { const s = W * (1 - q * 0.26); P.poly(q % 2 ? lit(crown, -0.2) : crown, [x - s / 2, t - q * 7 + 1, x, t - 15 - q * 7, x + s / 2, t - q * 7 + 1]); for (let v = 0; v < 3; v++) P.R(lit(crown, 0.45), x - s / 2 + 2 + v * (s - 5) / 2, t - q * 7 - 3, 1, 3); }
    P.R(lit(c, 0.4), x, t - 38, 1, 10); P.R('#ff7a6a', x - 1, t - 39, 2, 2); P.glow(crown, x, t - 8, w * 0.8, 0.22);
  };
  /* a water tank of planks on four legs; x: its middle, y: the roof */
  const tank = (P, x, y, w, c, o) => {
    o = o || {}; const h = Math.round(w * 0.86), L = o.legs || 14, t = y - L - h, m = o.iron || '#1d1834';
    for (const q of [-0.42, -0.14, 0.14, 0.42]) { P.R(OUT, x + q * w - 1, y - L, 3, L); P.R(lit(m, 0.2), x + q * w - 1, y - L, 1, L); } P.ln(m, x - w * 0.42, y - L, x + w * 0.42, y - 1, 1); P.ln(m, x + w * 0.42, y - L, x - w * 0.42, y - 1, 1); P.R(OUT, x - w / 2 - 2, y - L - 1, w + 4, 3);
    P.R(OUT, x - w / 2 - 1, t, w + 2, h); for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, s = u < 0.12 ? -0.06 : u < 0.4 ? 0.2 : u < 0.66 ? 0 : u < 0.86 ? -0.22 : -0.38; P.R(lit(c, s - (i % 4 === 3 ? 0.16 : 0)), x - w / 2 + i, t, 1, h); }
    for (const q of [0.16, 0.44, 0.7, 0.9]) { P.R('rgba(20,12,34,.55)', x - w / 2, t + h * q, w, 1); P.R('rgba(255,236,200,.16)', x - w / 2, t + h * q + 1, w * 0.6, 1); }
    const r = Math.round(w * 0.36); P.poly(OUT, [x - w / 2 - 4, t + 1, x, t - r - 2, x + w / 2 + 4, t + 1]); P.poly(lit(c, -0.3), [x - w / 2 - 2, t, x, t - r, x + w / 2 + 2, t]); P.poly(lit(c, 0.08), [x - w / 2 - 2, t, x, t - r, x - w * 0.08, t]); P.R(OUT, x - 1, t - r - 3, 2, 4); if (o.say) { const k = o.say.length * 4 + 3; P.R(fade('#f4e2c0', 0.85), x - k / 2, t + h * 0.45, k, 8); P.text(o.say, x - k / 2 + 2, t + h * 0.45 + 2, '#5a2a3a'); }
  };
  const bricks = (P, x, y, w, h, c) => { P.R(c, x, y, w, h); for (let q = 0, j = 0; q < h; q += 4, j++) { P.R(lit(c, -0.2), x, y + q + 3, w, 1); for (let i = 0; i < w / 15; i++) { const m = hash(j * 7 + i, x + 5), X = (m % Math.max(1, w - 6)); P.R(m % 3 ? lit(c, -0.13) : lit(c, 0.14), x + X, y + q, 5, 3); } } };
  /* a screen as big as a house: a frame, a dark colour that glows, whatever is on it */
  const screen = (P, x, y, w, h, c, on) => { P.glow(c, x + w / 2, y + h / 2, w * 0.95, 0.4); P.R(OUT, x - 3, y - 3, w + 6, h + 6); P.R('#4a4470', x - 2, y - 2, w + 4, 1); P.R('#38325c', x - 2, y - 2, 1, h + 4); P.fadeV(x, y, w, h, [mix(c, '#120a2c', 0.45), mix(c, '#120a2c', 0.68)], 5); for (let q = 1; q < h; q += 3) P.R('rgba(10,6,30,.16)', x, y + q, w, 1); P.R(fade(c, 0.9), x, y, w, 1); on(x, y, w, h); };
  const words = (P, s, x, y, c, k) => { const w = s.length * 6 * (k || 1) - 1; P.big(s, Math.round(x - w / 2) + 1, y + 1, 'rgba(10,4,30,.6)', k || 1); P.big(s, Math.round(x - w / 2), y, c, k || 1); };
  /* a stone front in the square: tall thin windows, a ledge now and then, a lit shop below */
  const front = (P, x, y, w, h, c, seed) => {
    const t = y - h; P.R(OUT, x - 1, t - 1, w + 2, h + 1); P.R(c, x, t, w, h); P.R(lit(c, 0.16), x, t, 2, h); P.R(lit(c, -0.24), x + w - 6, t, 6, h); P.R(lit(c, 0.34), x - 2, t, w + 4, 2); P.R(lit(c, -0.3), x - 1, t + 2, w + 2, 2); for (let q = 2; q < w; q += 5) P.R(lit(c, -0.12), x + q, t + 4, 2, 3);
    for (let v = t + 12, j = 0; v < y - 30; v += 13, j++) { for (let q = 6; q + 5 < w - 5; q += 9) { const m = hash(q + seed, j * 5 + seed); N.win(P, x + q, v, 5, 8, m % 7 < 3, m, { dark: lit(c, -0.4), cross: false }); P.R(lit(c, 0.2), x + q - 1, v + 8, 7, 1); } if (j % 3 === 2) P.R(lit(c, 0.18), x, v + 11, w, 1); }
    P.R(OUT, x, y - 21, w, 21); for (let q = 3; q + 13 < w; q += 17) { P.R('#d88a4a', x + q, y - 18, 14, 16); P.R('#ffc47a', x + q, y - 18, 14, 7); P.R('#6a3f4a', x + q + 3 + hash(q, seed) % 5, y - 10, 5, 8); P.R('#8a5048', x + q, y - 5, 14, 3); } P.glow('#ffb45a', x + w / 2, y - 8, w * 0.6, 0.35, 18);
  };
  /* the roof edge of a theatre, with bulbs all the way round */
  const marquee = (P, x, y, w, s, c, s2) => { P.R(OUT, x - 2, y - 2, w + 4, 25); P.R(c, x, y, w, 21); P.R(lit(c, 0.3), x, y, w, 1); P.R('#f0dcc0', x + 4, y + 4, w - 8, 13); P.R('#cbb09c', x + 4, y + 16, w - 8, 1); P.text(s, x + (w - s.length * 4) / 2 + 1, y + (s2 ? 4 : 8), '#3a1c40'); if (s2) P.text(s2, x + (w - s2.length * 4) / 2 + 1, y + 11, '#a83a5a'); for (let i = 2; i < w; i += 5) { P.R(i % 2 ? '#fff0b8' : '#ffc46a', x + i, y + 1, 2, 2); P.R(i % 2 ? '#ffc46a' : '#fff0b8', x + i, y + 18, 2, 2); } P.glow('#ffc88a', x + w / 2, y + 20, w * 0.7, 0.45, 26); };

  /* ============ 1: the square ============ */
  const sq1 = (P, w) => { N.row(P, w, 160, '#2c2160', { min: 40, max: 108, share: 0.34, seed: 5, wMin: 14, wMax: 26 }); deco(P, 178, 160, 46, 128, '#382a72', '#a878b8'); deco(P, 424, 160, 40, 108, '#33276a', '#6a88c8'); haze(P, '#ff7ab0', 118, 42, 0.12); };
  const sq2 = (P, w) => {
    N.row(P, w, 170, '#2a2058', { min: 50, max: 116, share: 0.3, seed: 17, wMin: 24, wMax: 42, gx: 6, gy: 7, ww: 3, wh: 4, roofs: ['tank', 'step', '', 'tank'] });
    N.neon(P, 224, 88, 'SNOOZE', '#ff7aa8'); N.neon(P, 402, 76, 'PIZZA', '#ffa05a'); N.neon(P, 596, 88, 'OPEN TILL YAWN', '#6fe0d0'); veil(P, 'rgba(46,24,96,.24)', 0, 192);
  };
  const BX = 300;   /* the middle of the thin tower with the ball */
  const square = (P, w) => {
    /* the street, wet, with the colours of the screens in it */
    P.fadeV(0, 164, w, 30, ['#4a3a6c', '#2c2450', '#1c1a3e'], 6); P.R('#7a6494', 0, 164, w, 1); const r = rnd(7); for (const [x, c, ww] of [[34, '#5ad0c8', 40], [120, '#ff9a5a', 60], [196, '#8a7aff', 40], [BX, '#ff5a90', 56], [428, '#5a9aff', 56], [528, '#ff8a5a', 40], [640, '#ffc86a', 64], [800, '#d07aff', 50]]) for (let i = 0; i < 16; i++) P.R(fade(c, 0.34 - i * 0.014), x - ww / 2 + r(ww), 167 + i * 1.6, 5 + r(ww * 0.4), 1);
    front(P, 0, 166, 66, 104, '#4a3f7c', 1); front(P, 66, 166, 92, 72, '#5a3f70', 2); front(P, 158, 166, 74, 122, '#3f3c78', 3);
    front(P, 378, 166, 88, 128, '#423a7a', 4); front(P, 466, 166, 100, 86, '#5c4070', 5); front(P, 566, 166, 124, 74, '#4c3a72', 6); front(P, 690, 166, 74, 116, '#40407c', 7); front(P, 764, 166, 114, 92, '#5a3c6c', 8);
    tank(P, 112, 94, 22, '#7a5268', { legs: 9 }); tank(P, 520, 80, 24, '#7a5268', { legs: 10 }); tank(P, 838, 74, 20, '#7a5268', { legs: 9 });
    screen(P, 9, 74, 48, 42, '#3fc8b8', (x, y) => { P.R('#f4e4d0', x + 13, y + 19, 17, 15); P.R('#c8a8a0', x + 26, y + 19, 4, 15); P.R('#f4e4d0', x + 30, y + 22, 5, 2); P.R('#f4e4d0', x + 34, y + 22, 2, 8); P.R('#f4e4d0', x + 30, y + 29, 5, 2); P.R('#7a4434', x + 14, y + 19, 15, 2); P.R('#ffffff', x + 16, y + 17, 4, 3); P.R('#ffd0dc', x + 22, y + 17, 4, 3); P.text('COCOA', x + 14, y + 36, '#eafff4'); });
    marquee(P, 72, 128, 80, 'THE BIG YAWN', '#a8385c', 'YEAR 100'); P.R(OUT, 104, 98, 16, 30); P.R('#a8385c', 105, 99, 14, 28); for (let i = 0; i < 3; i++) P.text('ZZZ'[i], 111, 102 + i * 8, '#ffe0a0');
    screen(P, 166, 58, 58, 48, '#7a6aff', (x, y, ww, h) => { P.fadeV(x, y + 31, ww, h - 31, ['#3f9a6a', '#22604e'], 4); for (let q = 4; q < ww; q += 12) { P.R('#e8dcf0', x + q, y + 28, 2, 9); } P.R('#e8dcf0', x, y + 30, ww, 1); P.R('#e8dcf0', x, y + 34, ww, 1); P.text('SHEEP: 412', x + 9, y + 4, '#e8e4ff'); });
    P.box('#3c2f62', 172, 116, 46, 13, OUT); P.text('STAY AWAKE?', 174, 120, '#d8c8f0');
    /* the thin tower: a lit face, a dark side, three screens, the pole and the ball */
    P.poly('#2a2358', [BX + 40, 62, BX + 54, 70, BX + 54, 166, BX + 40, 166]); for (let q = 76; q < 160; q += 8) for (const k of [43, 48]) if (hash(q, k) % 3) P.R('#c88a6a', BX + k, q, 3, 4); P.R(OUT, BX - 42, 60, 83, 106); P.R('#4c4488', BX - 41, 62, 81, 104); P.R('#7a70b8', BX - 41, 62, 2, 104); P.R('#8a80c8', BX - 44, 60, 87, 3); P.R('#383070', BX - 43, 63, 85, 2); P.box('#5a5098', BX - 24, 52, 48, 9, OUT); for (let i = 0; i < 7; i++) P.R('#ffd890', BX - 20 + i * 6, 55, 3, 3);
    screen(P, BX - 34, 70, 68, 22, '#ff4a80', (x, y, ww) => words(P, '2027', x + ww / 2, y + 4, '#ffe4ec', 2)); screen(P, BX - 34, 98, 68, 17, '#3aa8f0', (x, y, ww) => words(P, 'PYJAMAS!', x + ww / 2, y + 5, '#e4f6ff')); screen(P, BX - 34, 121, 68, 17, '#e8963a', (x, y, ww) => words(P, 'BEDTIME', x + ww / 2, y + 5, '#fff0cc'));
    P.R(OUT, BX - 40, 143, 80, 9); P.R('#160f2c', BX - 39, 144, 78, 7); P.text('8 HOURS PER NIGHT', BX - 33, 145, '#ffb06a'); for (let i = 0; i < 4; i++) { P.R('#e09a5a', BX - 36 + i * 19, 154, 15, 11); P.R('#ffd08a', BX - 36 + i * 19, 154, 15, 4); }
    P.R(OUT, BX - 2, 4, 4, 49); P.R('#d8d4f0', BX - 1, 4, 2, 49); for (let i = 0; i < 6; i++) P.R('#8a80c0', BX - 3, 9 + i * 7, 6, 1); P.R('#ff7a6a', BX - 1, 2, 2, 2);
    ball(P, BX, 33, 15);
    /* more pictures */
    screen(P, 388, 52, 68, 50, '#3f7aff', (x, y) => { P.disc('#ffe8a8', x + 24, y + 26, 16); P.disc(mix('#3f7aff', '#120a2c', 0.55), x + 33, y + 21, 13); P.R('#6a4a6a', x + 11, y + 25, 5, 1); P.R('#6a4a6a', x + 12, y + 26, 3, 1); P.R('#e89a8a', x + 15, y + 32, 4, 1); P.poly('#ff7a9a', [x + 9, y + 17, x + 20, y + 3, x + 38, y + 11, x + 38, y + 14, x + 26, y + 11]); P.R('#ffffff', x + 36, y + 11, 4, 4); P.big('SHH', x + 41, y + 26, '#e4f0ff'); P.text('Z', x + 48, y + 14, '#a8c8ff'); P.text('Z', x + 54, y + 8, '#a8c8ff'); });
    P.box('#3a3064', 392, 112, 60, 11, OUT); P.text('QUIET SQUARE', 398, 115, '#c8d8ff');
    screen(P, 476, 92, 80, 30, '#ff8a4a', (x, y) => { P.R('#f8f0ff', x + 5, y + 18, 40, 4); P.R('#c8b8d8', x + 5, y + 21, 40, 1); for (let i = 0; i < 5; i++) P.R(i % 2 ? '#7ae0ff' : '#ffffff', x + 6 + i * 3, y + 12, 2, 6); P.R('#8affd0', x + 5, y + 10, 16, 2); P.text('BRUSH!', x + 50, y + 7, '#fff0dc'); P.text('2 MIN', x + 52, y + 17, '#c0a0a0'); });
    marquee(P, 574, 122, 108, 'PILLOWS: THE MUSICAL', '#4a3f9c', 'SOFTEST SHOW IN TOWN'); for (const [a, c] of [[590, '#ff9ab8'], [616, '#8ad0ff'], [642, '#ffe0a0']]) { P.oval(OUT, a + 12, 108, 13, 9); P.oval(c, a + 12, 107, 12, 8); P.oval(lit(c, 0.4), a + 9, 104, 7, 3); P.R(lit(c, -0.3), a + 7, 109, 3, 1); P.R(lit(c, -0.3), a + 14, 109, 3, 1); P.R(OUT, a + 11, 115, 2, 7); }
    screen(P, 700, 64, 54, 44, '#b05aff', (x, y) => { for (const [a, c] of [[12, '#ffe0a0'], [31, '#9affd8']]) { P.R(c, x + a, y + 6, 8, 16); P.R(c, x + a, y + 20, 14, 7); P.R('#ffffff', x + a, y + 6, 8, 3); P.R(lit(c, -0.25), x + a, y + 25, 14, 2); P.R(lit(c, -0.3), x + a + 2, y + 13, 4, 1); } P.text('SOCKS', x + 18, y + 30, '#f4e4ff'); P.text('2 FOR 2', x + 14, y + 37, '#d8b0ff'); });
    N.neon(P, 776, 84, '5 MORE MINUTES', '#ff8ab8'); marquee(P, 784, 126, 78, 'HOTEL', '#7a3a5c', 'PILLOWS + 1 MINT');
    veil(P, 'rgba(34,18,80,.12)', 100, 66); veil(P, 'rgba(24,12,60,.16)', 142, 24);
    N.crowd(P, 176, 178, 11, 13, { seed: 4, cols: DARK, rim: '#ff9ac0' }); N.crowd(P, 336, 178, 14, 13, { seed: 8, cols: DARK, rim: '#8ac0ff' }); N.crowd(P, 578, 178, 16, 13, { seed: 15, cols: DARK, rim: '#ffb07a' });
    for (const x of [160, 330, 566]) { for (let q = 0; q < 3; q++) { P.R(OUT, x + q * 44, 173, 42, 9); P.R('#4a5a94', x + q * 44 + 1, 174, 40, 2); P.R('#33406e', x + q * 44 + 1, 178, 40, 2); for (let i = 4; i < 40; i += 6) P.R('#4a5a94', x + q * 44 + i, 176, 1, 6); } }
  };
  /* the great ball: many small lit triangles */
  function ball(P, x, y, r) {
    P.glow('#ffd8f0', x, y, r * 2.8, 0.6); P.disc(OUT, x, y, r + 1); const C = ['#ff8ac0', '#8ad8ff', '#ffe08a', '#b89aff', '#8affd8', '#ffffff'];
    for (let q = -r; q <= r; q++) { const hw = Math.sqrt(r * r - q * q), b = Math.asin(Math.max(-1, Math.min(1, q / r))); for (let i = -Math.round(hw); i < Math.round(hw); i++) { const a = Math.asin(Math.max(-1, Math.min(1, (i + 0.5) / (hw || 1)))), v = (b + 2) * 2.7, j = Math.floor(v), u = (a + 2) * 2.5 + (j % 2) * 0.5, k = Math.floor(u), up = (v - j) + Math.abs(u - k - 0.5) * 2 < 1 ? 0 : 1, m = hash(k * 3 + up, j), s = -(i + q) / r * 0.42 - (up ? 0.12 : 0); P.R(lit(mix(C[m % 6], '#6a5ab8', 0.34), Math.max(-0.6, Math.min(0.7, s))), x + i, y + q, 1, 1); } }
    P.R('#ffffff', x - r * 0.5, y - r * 0.55, 4, 2); P.R('#ffffff', x - r * 0.62, y - r * 0.35, 2, 2);
  }
  const sheep = (P, x, y) => { P.R('#f8f2ff', x, y, 10, 6); P.R('#f8f2ff', x + 1, y - 1, 8, 8); P.R('#3a2c4c', x + 9, y + 1, 4, 4); P.R('#3a2c4c', x + 2, y + 7, 1, 3); P.R('#3a2c4c', x + 7, y + 7, 1, 3); };
  const taxi = (P, x, y, d) => { P.R(OUT, x - 1, y - 9, 36, 8); P.R('#b8842c', x, y - 8, 34, 6); P.R('#d8a848', x, y - 8, 34, 1); P.R(OUT, x + 7, y - 15, 20, 7); P.R('#b8842c', x + 8, y - 14, 18, 6); P.R('#5a7ab0', x + 10, y - 13, 6, 4); P.R('#5a7ab0', x + 18, y - 13, 6, 4); for (let i = 0; i < 8; i++) P.R(OUT, x + 1 + i * 4, y - 5, 2, 1); P.R('#ffe0a0', x + 14, y - 17, 6, 2); P.R(OUT, x + 5, y - 4, 6, 5); P.R(OUT, x + 23, y - 4, 6, 5); P.R('#fff0c0', d > 0 ? x + 33 : x, y - 7, 2, 2); P.R('#ff6a5a', d > 0 ? x : x + 32, y - 7, 2, 2); };
  const squareLive = (P, x, t, W, lite) => {
    const b = x + BX; if (b > -40 && b < W + 40) for (let i = 0; i < (lite ? 4 : 9); i++) { const a = Math.sin(t / 22 + i * 2.1); if (a > 0.2) { const X = b + ((i * 37) % 23) - 11, Y = 33 + ((i * 53) % 21) - 10; P.R('#ffffff', X - 1, Y, 3, 1); P.R('#ffffff', X, Y - 1, 1, 3); } }
    const s = x + 166; if (s > -60 && s < W) { const u = mod(t / 150, 1), X = s + 2 + u * 42, j = u > 0.3 && u < 0.7 ? Math.sin((u - 0.3) / 0.4 * PI) * 12 : 0; sheep(P, X, 58 + 30 - j); }
    for (const [v, y, o, d] of [[0.62, 188, 0, 1], [-0.5, 184, 420, -1]]) { const X = x + mod(o + t * v, 880); if (X < W && X > -40) taxi(P, X, y, d); }
    const c = x + 9; if (c > -50 && c < W) for (let i = 0; i < 2; i++) { const q = (t / 5 + i * 9) % 16; P.R('rgba(255,255,255,' + (0.6 * (1 - q / 16)).toFixed(2) + ')', c + 18 + i * 6 + Math.sin(q / 3) * 2, 90 - q, 2, 3); }
  };
  const pave = (P, w) => {
    P.R('#40335c', 0, 182, w, 12); P.R('#6a5884', 0, 182, w, 1); P.R('#4e3f6c', 0, 183, w, 2); for (let x = 0; x < w; x += 22) { P.R('#2c2344', x, 183, 1, 11); P.R('#2c2344', x + 9, 188, 1, 6); } P.R('#2c2344', 0, 187, w, 1);
    N.lamp(P, 46, 182, 62, '#ffd48a'); N.lamp(P, 372, 182, 62, '#ffd48a'); N.lamp(P, 668, 182, 62, '#ffd48a');
    /* the corner of two streets, and the light that says so */
    P.R(OUT, 104, 112, 4, 71); P.R('#4a4068', 105, 112, 1, 71); P.box('#2c6a5a', 107, 114, 31, 9, OUT); P.text('NAP ST', 110, 116, '#e4f4e8'); P.box('#2c6a5a', 73, 125, 32, 9, OUT); P.text('BED AV', 76, 127, '#e4f4e8'); P.box('#2a2340', 108, 138, 23, 16, OUT); P.text('DONT', 112, 140, '#ff9a6a'); P.text('YAWN', 112, 147, '#ff9a6a');
    /* a pretzel cart under its umbrella */
    const c = 176; P.poly(OUT, [c - 7, 141, c + 24, 124, c + 55, 141]); for (let i = 0; i < 6; i++) P.poly(i % 2 ? '#b89a8a' : '#8a3f58', [c - 5 + i * 9.7, 140, c + 24, 126, c + 4.7 + i * 9.7, 140]); P.R(OUT, c + 23, 140, 3, 20); P.box('#5a6a90', c, 159, 48, 17, OUT); P.R('#7a8ab0', c, 159, 48, 3); P.text('PRETZELS', c + 9, 166, '#f0dcc0'); for (let i = 0; i < 4; i++) { P.R('#a86a3c', c + 4 + i * 7, 152, 6, 5); P.R('#3a2844', c + 5 + i * 7, 154, 1, 1); P.R('#3a2844', c + 8 + i * 7, 154, 1, 1); } P.R('#8a94b8', c + 2, 158, 30, 1); for (const q of [9, 39]) { P.disc(OUT, c + q, 178, 5); P.disc('#6a6488', c + q, 178, 3); P.R(OUT, c + q - 3, 178, 6, 1); } P.glow('#ffb45a', c + 20, 152, 24, 0.35);
    /* the stack that lets the steam out of the street */
    const s = 268; for (let i = 0; i < 6; i++) { P.R(OUT, s - 1, 140 + i * 7, 14, 7); P.R(i % 2 ? '#b8a4b4' : '#a85a3c', s, 140 + i * 7, 12, 7); P.R(i % 2 ? '#d8c8d0' : '#c87a50', s, 140 + i * 7, 3, 7); P.R('rgba(20,10,40,.3)', s + 9, 140 + i * 7, 3, 7); } P.R(OUT, s - 3, 180, 18, 4);
    /* the stairs down to the train */
    const u = 430; for (const q of [0, 74]) { P.R(OUT, u + q - 1, 142, 5, 41); P.R('#3a6a5c', u + q, 142, 2, 41); P.disc(OUT, u + q + 1, 137, 6); P.disc('#8ac8a0', u + q + 1, 137, 5); P.disc('#d8f4d0', u + q, 136, 2); P.glow('#8affb0', u + q + 1, 137, 22, 0.4); } P.R(OUT, u, 159, 76, 24); for (let i = 0; i < 6; i++) P.R(mix('#8a7a94', '#1a1434', i / 6), u + 4, 161 + i * 4, 70, 2); for (let q = 6; q < 74; q += 6) P.R('#2c5448', u + q, 158, 2, 25); P.R('#4a8070', u, 157, 78, 2); P.box('#1f1a38', u + 5, 144, 66, 12, OUT); P.text('DOWNTOWN + DUVET', u + 7, 148, '#e0d0e8');
    /* a letter box, papers, a pigeon with somewhere to be */
    const b = 556; P.R(OUT, b - 1, 158, 20, 24); P.R('#34508c', b, 160, 18, 20); P.R('#5474b4', b, 160, 3, 20); P.R('#5474b4', b + 1, 158, 16, 3); P.R('#1c2a54', b + 4, 164, 11, 2); P.text('ZIP', b + 4, 170, '#c8d8f4'); P.R(OUT, b + 1, 180, 3, 3); P.R(OUT, b + 14, 180, 3, 3);
    const k = 716; P.box('#33506a', k, 140, 74, 42, OUT); P.poly(OUT, [k - 7, 141, k - 1, 128, k + 75, 128, k + 81, 141]); for (let i = 0; i < 8; i++) P.poly(i % 2 ? '#8a4058' : '#b89a90', [k - 5 + i * 10.6, 140, k + i * 9.3, 129, k + 9.3 + i * 9.3, 129, k + 5.6 + i * 10.6, 140]); P.R('#d89a5a', k + 5, 145, 64, 16); P.R('#f0be7c', k + 5, 145, 64, 6); for (let i = 0; i < 7; i++) { P.R(['#7a4a6a', '#4a6a8a', '#8a6a4a'][i % 3], k + 7 + i * 9, 151, 7, 10); P.R('#e8d8d0', k + 8 + i * 9, 153, 5, 2); } P.disc('#3a2844', k + 38, 149, 4); P.R('#3a2844', k + 33, 153, 11, 8); P.box('#d8c4a8', k + 5, 165, 64, 11, OUT); P.text('NEWS: NO ZZZ', k + 14, 168, '#3a2040'); P.glow('#ffb45a', k + 37, 152, 44, 0.35);
    N.crowd(P, 316, 182, 5, 24, { seed: 21, cols: DARK, rim: '#ff8ab8' }); N.crowd(P, 594, 182, 6, 24, { seed: 40, cols: DARK, rim: '#8ab8ff' }); N.crowd(P, 806, 182, 4, 23, { seed: 9, cols: DARK, rim: '#ffb07a' });
  };
  const puffs = (P, x, y, t, n, s) => { for (let i = 0; i < n; i++) { const q = (t * 0.32 + i * 74 / n) % 74, a = 0.26 * (1 - q / 74), w = 6 + q * 0.26 * s; P.R('rgba(214,204,240,' + a.toFixed(2) + ')', x + Math.sin(q / 13 + i) * 4 + q * 0.14 - w / 2, y - q * 0.8, w, w * 0.6); P.R('rgba(214,204,240,' + (a * 0.7).toFixed(2) + ')', x + Math.sin(q / 13 + i) * 4 + q * 0.14 - w * 0.3, y - q * 0.8 - w * 0.2, w * 0.6, w); } };
  const paveLive = (P, x, t, W, lite) => { if (x + 274 > -50 && x + 274 < W + 50) puffs(P, x + 274, 134, t, lite ? 3 : 7, 1.6); if (x + 200 > -40 && x + 200 < W + 20) puffs(P, x + 192, 148, t, lite ? 1 : 3, 0.5); };

  /* ============ 2: the brick houses, in the blue hour ============ */
  const WALL = ['#84475a', '#6a4a72', '#8c5a50', '#5c5078', '#7c5064'];
  const br1 = (P, w) => { N.row(P, w, 158, '#2c4a82', { min: 26, max: 84, share: 0.3, seed: 41, wMin: 14, wMax: 26 }); deco(P, 240, 158, 42, 124, '#33548e', '#7aa8d0'); deco(P, 520, 158, 34, 92, '#33548e', '#ffd0a0'); haze(P, '#a8c0e8', 116, 44, 0.16); };
  const br2 = (P, w) => { N.row(P, w, 180, '#2c3868', { min: 62, max: 112, share: 0.28, seed: 30, wMin: 40, wMax: 66, gx: 9, gy: 12, ww: 4, wh: 6, roofs: ['', '', 'mast'] }); for (const [x, y] of [[84, 92], [300, 82], [470, 96], [640, 86]]) tank(P, x, y, 20, '#3f4470', { legs: 11, iron: '#20264e' }); };
  const TX = [[0, 96, 120, 0], [98, 108, 96, 1], [208, 92, 126, 2], [302, 112, 116, 3], [416, 96, 122, 4], [514, 106, 94, 0], [622, 94, 124, 1], [718, 112, 98, 2]];
  const SHOP = ['ALL NIGHT NAPS', 'PILLOW REPAIR', 'SLICE + SNOOZE', 'LOST SOCKS', 'THE LAST SNACK', 'BLANKETS 4 U', 'TEDDY DOCTOR', 'ONE MORE STORY'];
  const escape = (P, x, y, n, d) => {   /* the iron stairs on the front: n landings, d: which way the first stair goes */
    const I = '#1b1832', L = '#5c5e8c', w = 46; for (let j = 0; j < n; j++) { const Y = y + j * 26; P.R('rgba(16,10,34,.32)', x + 2, Y + 3, w, 4); P.R(I, x, Y, w, 3); P.R(L, x, Y, w, 1); P.R(L, x, Y - 9, w, 1); P.R(I, x, Y - 8, w, 1); for (let q = 0; q <= w; q += 5) P.R(I, x + Math.min(q, w - 1), Y - 8, 1, 8); P.R(I, x + 1, Y + 3, 1, 5); P.R(I, x + w - 2, Y + 3, 1, 5);
      const f = (j + d) % 2; if (j < n - 1) for (let q = 0; q < 22; q++) { const X = f ? x + 8 + q * 1.3 : x + w - 8 - q * 1.3; P.R(I, X - 1, Y + 3 + q, 3, 2); if (q % 3 === 0) P.R(L, X - 2, Y + 3 + q, 5, 1); if (q % 6 === 0) P.R(I, X, Y - 4 + q, 1, 7); P.R(I, X, Y - 5 + q, 1, 1); } }
    const e = y + (n - 1) * 26; for (const q of [30, 36]) P.R(I, x + q, e + 3, 1, 16); for (let q = 0; q < 4; q++) P.R(L, x + 30, e + 6 + q * 4, 7, 1);
  };
  const tenement = (P, x, y, w, h, c, i) => {
    const t = y - h, tr = ['#c8b0ac', '#a8a4c4', '#d0b89c'][i % 3], fl = h > 110 ? 3 : 2, dk = lit(c, -0.35); P.R(OUT, x - 1, t, w + 2, h); bricks(P, x, t, w, h, c); P.R(fade('#ffd8c0', 0.16), x, t, 2, h); P.R('rgba(20,10,44,.26)', x + w - 7, t, 7, h);
    /* the ledge of the roof */
    P.R(OUT, x - 5, t - 9, w + 10, 15); P.R(tr, x - 4, t - 8, w + 8, 4); P.R(lit(tr, 0.35), x - 4, t - 8, w + 8, 1); P.R(lit(tr, -0.25), x - 3, t - 4, w + 6, 2); P.R(lit(tr, -0.45), x - 2, t - 2, w + 4, 6); for (let q = 1; q < w; q += 8) { P.R(tr, x + q, t - 2, 3, 6); P.R(lit(tr, -0.2), x + q + 2, t - 2, 1, 6); } P.R('rgba(16,8,36,.3)', x, t + 6, w, 4);
    const n = 3, gap = w / n; for (let j = 0; j < fl; j++) for (let q = 0; q < n; q++) { const X = Math.round(x + gap * (q + 0.5) - 7), Y = t + 15 + j * 26, m = hash(i * 9 + q, j * 5 + 3); P.R(OUT, X - 1, Y - 1, 16, 18); P.R(tr, X - 2, Y - 4, 18, 3); P.R(lit(tr, 0.3), X - 2, Y - 4, 18, 1); if (i % 2) P.R(tr, X + 5, Y - 6, 4, 3); N.win(P, X + 1, Y, 12, 15, m % 8 < 4, m, { dark: '#232a58' }); P.R(tr, X - 2, Y + 16, 18, 2); P.R(lit(tr, -0.35), X - 2, Y + 18, 18, 1);
      if (m % 11 === 4) { P.box('#8a90b0', X + 1, Y + 9, 12, 8, OUT); for (let k = 0; k < 4; k++) P.R('#4a5074', X + 3 + k * 2, Y + 11, 1, 4); } else if (m % 11 === 7) { P.R('#6a4048', X - 1, Y + 14, 16, 3); for (let k = 0; k < 7; k++) { P.R('#3c7058', X + k * 2, Y + 11 + k % 2, 2, 3); if (k % 2) P.R(['#d87a98', '#c8b06a'][k % 4 > 1 ? 1 : 0], X + k * 2, Y + 10, 2, 2); } } }
    escape(P, x + Math.round(w / 2) - 23, t + 33, fl, i % 2);
    /* the shop below */
    P.R(OUT, x, y - 30, w, 30); P.R(dk, x + 1, y - 29, w - 2, 29); P.R('#c88450', x + 5, y - 17, w - 34, 15); P.R('#eab070', x + 5, y - 17, w - 34, 6); for (let q = 0; q < w - 42; q += 9) { P.R(['#5a3a5a', '#7a4a4a', '#3f4a70'][mod(q + i, 3)], x + 8 + q, y - 9, 6, 5); } P.box(['#4a7a80', '#8a4a5a', '#5a6a9a', '#7a6a4a'][i % 4], x + w - 22, y - 21, 14, 21, OUT); P.R('#ffd08a', x + w - 19, y - 18, 8, 7);
    const s = SHOP[i], a = ['#8a3c54', '#34607a', '#6a5a3c', '#4a4488'][i % 4]; P.box(a, x + 3, y - 30, w - 6, 10, OUT); P.text(s, x + (w - s.length * 4) / 2 + 1, y - 27, '#f4e0c4'); P.glow('#ffb45a', x + w * 0.4, y - 8, w * 0.5, 0.3, 18);
  };
  const houses = (P, w) => {
    TX.forEach(([x, ww, h, c], i) => tenement(P, x + 1, 186, ww, h, WALL[c], i));
    tank(P, 34, 58, 27, '#7c5a58', { legs: 11 }); tank(P, 356, 62, 29, '#7a5460', { legs: 12, say: 'SHHH' }); tank(P, 656, 54, 24, '#7c5a58', { legs: 9 });
    /* small stories on the landings: a cat, a teddy left out to dry, a plant, somebody in a nightcap */
    P.oval('#1c1830', 48, 95, 6, 4); P.disc('#1c1830', 42, 92, 3); P.R('#1c1830', 40, 88, 2, 3); P.R('#1c1830', 43, 88, 2, 3); P.R('#1c1830', 53, 95, 2, 9); P.R('#ffe08a', 41, 91, 1, 1);
    P.disc('#a87a5c', 246, 112, 4); P.disc('#a87a5c', 243, 109, 1.6); P.disc('#a87a5c', 249, 109, 1.6); P.R('#a87a5c', 243, 115, 7, 4); P.R('#2a1c34', 245, 111, 1, 1); P.R('#2a1c34', 248, 111, 1, 1); P.R('#e0c8a8', 245, 113, 3, 1);
    P.R('#8a94c8', 352, 121, 9, 8); P.disc('#d8a88a', 356, 117, 3.6); P.poly('#7a9ae0', [352, 115, 361, 115, 366, 108]); P.disc('#e8e4f8', 366, 109, 1.6); P.R('#4a3040', 354, 117, 2, 1); P.R('#4a3040', 358, 117, 2, 1); P.text('Z', 368, 101, '#b8c8f0');
    P.R('#9a5a4c', 446, 117, 7, 6); for (const [a, b] of [[-3, -6], [0, -9], [3, -6], [1, -4]]) P.ln('#4a8a68', 449, 117, 449 + a, 117 + b, 1);
    /* on the roofs: a sign, a hut with a door, chimneys, aerials, a coop */
    P.R(OUT, 126, 52, 2, 30); P.R(OUT, 184, 52, 2, 30); P.ln(OUT, 126, 81, 185, 58, 1); P.box('#33406e', 116, 38, 80, 24, OUT); P.big('BUY 1 NAP', 129, 41, '#ffd8a0'); P.text('GET 1 FREE', 136, 53, '#a8d0f0'); for (let i = 0; i < 4; i++) { P.R(OUT, 126 + i * 19, 34, 1, 4); P.R('#ffe0a0', 124 + i * 19, 33, 5, 2); } P.glow('#ffd08a', 156, 48, 54, 0.32, 22);
    P.R(OUT, 266, 34, 22, 18); P.R('#7a5a78', 267, 35, 20, 16); P.R('#a48aa8', 265, 33, 24, 2); P.R('#ffc47a', 274, 40, 7, 11); for (const [x, y] of [[222, 37], [398, 47], [490, 41], [742, 64], [800, 64]]) { P.R(OUT, x - 1, y - 1, 10, 16); P.R('#7a4a54', x, y, 8, 14); P.R('#a87a78', x - 1, y - 1, 10, 2); }
    for (const [x, y] of [[448, 32], [698, 32]]) { P.R('#1f1c3c', x, y, 1, 24); for (let i = 0; i < 4; i++) P.R('#1f1c3c', x - 6 + i, y + 2 + i * 4, 13 - i * 2, 1); }
    P.box('#6a4c5c', 552, 62, 44, 21, OUT); P.R('#9a7a7c', 549, 59, 50, 4); for (let i = 0; i < 4; i++) { P.R('#241c38', 555 + i * 10, 66, 8, 8); P.oval('#9aa0c0', 559 + i * 10, 72, 3, 2.4); P.R('#9aa0c0', 560 + i * 10, 68, 2, 3); } P.text('COO COO', 561, 76, '#e8d0b8');
    veil(P, 'rgba(26,26,78,.24)', 0, 192); veil(P, 'rgba(22,16,60,.22)', 154, 40); P.fadeV(0, 186, w, 8, ['#3a3458', '#28264a'], 3);
  };
  const LINE = [[34, 210], [470, 640]];
  const roof = (P, w) => {
    P.R('#3c3158', 0, 182, w, 12); P.R('#6c5a80', 0, 180, w, 2); P.R('#8a769c', 0, 180, w, 1); P.R('#2a2242', 0, 182, w, 1); for (let x = 0; x < w; x += 12) P.R('#2e2648', x, 184, 1, 4); for (let x = 6; x < w; x += 12) P.R('#2e2648', x, 189, 1, 5); P.R('#2e2648', 0, 188, w, 1);
    for (const [a, b] of LINE) for (const x of [a, b]) { P.R(OUT, x - 2, 106, 5, 75); P.R('#5c4456', x - 1, 106, 3, 75); P.R('#8a6c78', x - 1, 106, 1, 75); P.R(OUT, x - 9, 109, 19, 3); P.R('#5c4456', x - 8, 110, 17, 1); }
    /* the hotel of the pigeons */
    const c = 254; for (const q of [3, 58]) P.R(OUT, c + q, 168, 3, 13); P.box('#5c4a68', c, 136, 64, 33, OUT); P.poly(OUT, [c - 5, 137, c + 6, 124, c + 58, 124, c + 69, 137]); P.poly('#7c4a5c', [c - 3, 136, c + 7, 125, c + 57, 125, c + 67, 136]); P.R('#a8707c', c + 7, 125, 50, 1); for (let i = 0; i < 5; i++) P.R('#603a4c', c + 4 + i * 13, 128, 1, 8);
    for (let j = 0; j < 2; j++) for (let i = 0; i < 4; i++) { const X = c + 4 + i * 15, Y = 140 + j * 14; P.R('#1c1732', X, Y, 12, 11); if ((i + j * 3) % 5 !== 3) { P.oval('#7c84a8', X + 6, Y + 8, 4, 3); P.disc('#9aa2c4', X + 9, Y + 4, 2); P.R('#c87a5a', X + 11, Y + 4, 1, 1); if ((i + j) % 3 === 0) P.poly('#a85a78', [X + 7, Y + 3, X + 11, Y + 3, X + 6, Y - 1]); } P.R('#7a688c', X, Y + 11, 12, 1); } N.board(P, c - 2, 111, 'PIGEON HOTEL: FULL', '#cbb8a4', { post: 4 });
    /* a chimney with a cap, a skylight, a round vent, a chair and a book for the last hour of the year */
    const h = 350; P.R(OUT, h - 1, 138, 26, 43); bricks(P, h, 140, 24, 41, '#6a4458'); P.R(OUT, h - 4, 134, 32, 6); P.R('#8a7088', h - 3, 135, 30, 4); for (const q of [3, 14]) { P.R(OUT, h + q - 1, 124, 9, 11); P.R('#8a5058', h + q, 125, 7, 10); P.R('#a8707a', h + q, 125, 2, 10); }
    const k = 400; P.poly(OUT, [k - 2, 181, k + 9, 163, k + 45, 163, k + 56, 181]); P.poly('#8a5a5c', [k + 1, 180, k + 11, 165, k + 43, 165, k + 53, 180]); P.poly('#b07a60', [k + 5, 174, k + 11, 165, k + 43, 165, k + 49, 174]); P.poly('#5a5a88', [k + 1, 180, k + 11, 165, k + 18, 165, k + 14, 180]); for (const q of [0.25, 0.5, 0.75]) P.ln('#4a3a58', k + 11 + 32 * q, 165, k + 1 + 52 * q, 180, 2); P.glow('#ffb45a', k + 27, 170, 40, 0.16, 22);
    const v = 676; P.R(OUT, v, 162, 14, 19); P.R('#6a6e90', v + 1, 162, 12, 19); P.R('#8a90b0', v + 1, 162, 3, 19); P.oval(OUT, v + 7, 154, 12, 9); P.oval('#8088a8', v + 7, 154, 11, 8); for (let q = -8; q < 10; q += 4) P.R('#4a5074', v + 7 + q, 148, 1, 12); P.R('#a8b0cc', v + 1, 147, 9, 1);
    const g = 722; P.ln(OUT, g, 181, g + 16, 164, 3); P.ln(OUT, g + 18, 181, g + 4, 166, 3); P.ln('#7c5a6c', g - 5, 152, g + 8, 172, 4); P.ln('#7c5a6c', g + 8, 172, g + 24, 170, 4); P.box('#5a7090', g + 34, 170, 16, 11, OUT); P.box('#a8586a', g + 35, 166, 13, 3, OUT); P.R('#d8ccd8', g + 40, 161, 6, 5); P.R('#d8ccd8', g + 46, 162, 2, 2); N.string(P, 640, 112, 800, 118, 14, BULB); P.R(OUT, 799, 118, 3, 63);
  };
  /* what hangs on the line: a set for everybody, and one with a tail */
  const pj = (P, X, y, c, s, tail) => { const d = lit(c, -0.24); P.R(c, X - 8 * s, y, 16 * s, 4 * s); P.R(d, X - 8 * s, y + 3 * s, 3 * s, 1); P.R(c, X - 5 * s, y, 10 * s, 12 * s); P.R(c, X - 5 * s, y + 12 * s, 4 * s, 10 * s); P.R(c, X + 1 * s, y + 12 * s, 4 * s, 10 * s); P.R(d, X + 4 * s, y + 3, 1, 19 * s); P.R(d, X - 5 * s, y + 11 * s, 10 * s, 1); P.R('#e8e0f0', X - 1, y + 3 * s, 1, 1); P.R('#e8e0f0', X - 1, y + 7 * s, 1, 1); if (tail) P.R(c, X + 5 * s, y + 10 * s, 5, 2); };
  const roofLive = (P, x, t, W) => {
    G.vader(x + 540, 184, 1.05); const C = ['#7aa8d0', '#d08aa4', '#c8b078', '#78b89c', '#a894cc'];
    for (const [a, b] of LINE) { if (x + b < -10 || x + a > W + 10) continue; const n = Math.round((b - a) / 9); for (let i = 0; i < n; i++) P.R('#b8aed0', x + a + (b - a) * i / n, 112 + Math.sin((i + 0.5) / n * PI) * 8, (b - a) / n + 1, 1); for (let i = 0; i < 6; i++) { const f = (i + 0.5) / 6, X = x + a + (b - a) * f, y = Math.round(112 + Math.sin(f * PI) * 8); pj(P, Math.round(X + Math.sin(t / 28 + i * 0.9) * 1.5), y + 1, C[(i * 2 + a) % 5], i % 3 === 2 ? 0.6 : 1, i === 4); } }
    const h = x + 366; if (h > -40 && h < W + 40) puffs(P, h, 122, t, 4, 0.7);
  };

  /* ============ 3: the blanket fort, over the roofs ============ */
  const QUILT = [['#c8607c', '#e0a07a', '#8a5a9c', '#5a86b8', '#d8c0a0'], ['#4a7ab0', '#7ab0b8', '#c8b088', '#6a5aa0', '#b86a88'], ['#c88a4c', '#b8586c', '#e0c890', '#5a8a80', '#80589a'], ['#5a9080', '#d8c088', '#4a6aa0', '#c07a68', '#a8b8a0']];
  /* a tent of patches hung from one point: x the middle, y the ground */
  const tent = (P, x, y, w, h, q, o) => {
    o = o || {}; const n = o.n || 9, C = QUILT[q], t = y - h, half = (f) => w / 2 * (0.05 + 0.5 * f + 0.45 * f * f * f), bands = [0]; for (let v = 9; bands[bands.length - 1] < h; v += 2.4) bands.push(bands[bands.length - 1] + v); const tone = {}, dim = o.dim || 0;
    for (let v = 0, b = 0; v < h; v++) { if (v >= bands[b + 1]) b++; const H = half(v / h), Y = t + v; P.R(OUT, x - H - 1, Y, H * 2 + 2, 1);
      for (let i = 0; i < n; i++) { const X0 = Math.round(x - H + H * 2 * i / n), X1 = Math.round(x - H + H * 2 * (i + 1) / n); if (X1 <= X0) continue; const k = i * 50 + b, u = i / (n - 1); let c = tone[k]; if (!c) { const m = lit(C[hash(i + 3, b * 7 + q) % 5], 0.16 - u * 0.5 - dim); c = tone[k] = [m, lit(m, 0.18), lit(m, -0.22), lit(m, -0.35)]; } P.R(v === Math.round(bands[b]) ? c[3] : c[0], X0, Y, X1 - X0, 1); if (X1 - X0 > 5) { P.R(c[1], X0 + 1, Y, 2, 1); P.R(c[2], X1 - 2, Y, 2, 1); } if (Y % 4 < 2 && X1 - X0 > 3) P.R('rgba(255,240,220,.4)', X0, Y, 1, 1); } }
    for (let b = 1; b < bands.length - 1; b++) { const m = (bands[b] + bands[b + 1]) / 2; if (m > h - 4) continue; const H = half(m / h), pw = H * 2 / n; for (let q2 = -H; q2 < H; q2 += 4) P.R('rgba(255,240,220,.34)', x + q2, t + bands[b] + 1, 2, 1); if (pw < 9) continue; for (let i = 0; i < n; i++) { const X = x - H + pw * (i + 0.5), Y = t + m, k = hash(i, b + q) % 6, c = fade('#fff0d8', 0.55 - i / n * 0.3); if (k === 0) P.star(c, X, Y, 2); else if (k === 1) { for (const [a, e] of [[-3, -3], [2, -2], [-2, 3], [3, 3]]) P.R(c, X + a, Y + e, 2, 2); } else if (k === 2) { P.R(c, X - 3, Y - 2, 2, 2); P.R(c, X + 1, Y - 2, 2, 2); P.R(c, X - 3, Y, 6, 1); P.R(c, X - 2, Y + 1, 4, 1); P.R(c, X - 1, Y + 2, 2, 1); } else if (k === 3) for (const e of [-4, 0, 4]) P.R(fade('#fff0d8', 0.22), X - pw / 2 + 2, Y + e, pw - 4, 2); } }
    for (let i = 0; i <= n; i++) { const X = x - half(1) + half(1) * 2 * i / n; P.poly(lit(C[i % 5], -0.2 - i / n * 0.3), [X - 5, y - 1, X + 6, y - 1, X, y + 4]); }
    P.R(OUT, x - 2, t - (o.pole || 16), 4, (o.pole || 16) + 3); P.R('#a8845c', x - 1, t - (o.pole || 16), 1, (o.pole || 16) + 2); P.R('#7a5a44', x, t - (o.pole || 16), 1, (o.pole || 16) + 2); P.R('#e8d8c0', x - 3, t, 2, 4); P.R('#e8d8c0', x + 2, t + 1, 2, 4);
  };
  /* the way in: two flaps tied back, warm light, somebody's books and a lamp inside */
  const way = (P, x, y, w, h, c) => { P.glow('#ffb860', x, y - h * 0.4, w * 1.5, 0.6); P.poly(OUT, [x - w / 2 - 2, y, x, y - h - 3, x + w / 2 + 2, y]); P.poly('#b86440', [x - w / 2, y, x, y - h, x + w / 2, y]); P.poly('#e89a58', [x - w * 0.38, y, x, y - h * 0.84, x + w * 0.38, y]); P.poly('#ffc880', [x - w * 0.2, y, x, y - h * 0.6, x + w * 0.2, y]); P.poly(c, [x - w / 2, y, x, y - h, x - w * 0.3, y - h * 0.3, x - w * 0.36, y]); P.poly(lit(c, -0.25), [x + w / 2, y, x, y - h, x + w * 0.3, y - h * 0.3, x + w * 0.36, y]); P.R('#f0dcb8', x - w * 0.34, y - h * 0.32, 4, 2); P.R('#f0dcb8', x + w * 0.34 - 4, y - h * 0.32, 4, 2); };
  /* a cushion with four ears, a seam and a button or stripes */
  const pillow = (P, x, y, w, c, sq) => {
    const h = sq || 11, at = (q) => { const f = q / (h - 1); return w / 2 - Math.sin(f * PI) * 1.2 - (q === 0 || q === h - 1 ? 5 : q === 1 || q === h - 2 ? 1.6 : 0); }, m = hash(Math.round(x), Math.round(y)) % 3;
    for (let q = -1; q <= h; q++) { const H = at(Math.max(0, Math.min(h - 1, q))); P.R(OUT, x - H - 1, y - h + q, H * 2 + 2, 1); }
    for (let q = 0; q < h; q++) { const H = at(q), f = q / (h - 1); P.R(lit(c, f < 0.18 ? 0.3 : f < 0.5 ? 0.12 : f < 0.8 ? -0.06 : -0.28), x - H, y - h + q, H * 2, 1); P.R(lit(c, -0.3), x + H - 3, y - h + q, 3, 1); }
    for (const [a, b] of [[-w / 2, 0], [w / 2 - 2, 0], [-w / 2, h - 2], [w / 2 - 2, h - 2]]) { P.R(OUT, x + a - 1, y - h + b - 1, 4, 4); P.R(lit(c, b ? -0.25 : 0.2), x + a, y - h + b, 2, 2); }
    if (m === 0) for (let q = -w / 2 + 5; q < w / 2 - 4; q += 5) P.R(fade('#fff0d8', 0.22), x + q, y - h + 1, 2, h - 2); else if (m === 1) { P.R(lit(c, -0.4), x - 1, y - h / 2 - 1, 2, 2); P.R(lit(c, -0.2), x - 5, y - h / 2 - 1, 4, 1); P.R(lit(c, -0.2), x + 1, y - h / 2 + 1, 4, 1); } else for (let q = -w / 2 + 5; q < w / 2 - 4; q += 6) { P.R(fade('#fff0d8', 0.3), x + q, y - h + 3, 2, 2); P.R(fade('#fff0d8', 0.3), x + q + 3, y - 4, 2, 2); }
  };
  const ft1 = (P, w) => { N.row(P, w, 166, '#5a4a98', { min: 18, max: 58, share: 0.34, seed: 61, wMin: 13, wMax: 28 }); deco(P, 150, 166, 38, 96, '#64529e', '#b890c0'); deco(P, 560, 166, 44, 116, '#64529e', '#b890c0'); haze(P, '#ffc0c8', 128, 40, 0.2); };
  const FX = 330;
  const fort = (P, w) => {
    /* the roofs it stands on */
    N.row(P, w, 194, '#4a3a78', { min: 26, max: 40, share: 0.3, seed: 77, wMin: 40, wMax: 70, gx: 8, gy: 9, ww: 4, wh: 5, roofs: [''] }); tank(P, 60, 160, 26, '#7a587c', { legs: 13 }); tank(P, 760, 158, 28, '#7a587c', { legs: 13, say: 'MILK' });
    P.glow('#ffb080', FX, 130, 210, 0.3, 90);
    tent(P, FX - 118, 172, 150, 104, 1, { n: 7, dim: 0.14, pole: 14 }); tent(P, FX + 124, 172, 164, 116, 3, { n: 7, dim: 0.12, pole: 16 });
    tent(P, FX, 178, 250, 138, 0, { n: 11, pole: 18 }); tent(P, FX - 178, 182, 116, 70, 2, { n: 6, pole: 12 }); tent(P, FX + 196, 182, 128, 78, 1, { n: 7, pole: 13 }); tent(P, FX + 330, 184, 110, 62, 0, { n: 6, pole: 12 });
    way(P, FX, 180, 62, 74, '#a84a68'); way(P, FX - 178, 184, 32, 36, '#b87a44'); way(P, FX + 196, 184, 34, 40, '#48709c'); way(P, FX + 330, 186, 30, 32, '#a84a68');
    /* inside: a lamp, books, two who whisper */
    P.R('#6a3a44', FX - 14, 170, 12, 10); P.R('#8a4a50', FX - 13, 166, 10, 4); P.R('#5a4a7a', FX - 14, 173, 12, 2); P.disc('#5a2c40', FX + 5, 164, 4); P.R('#5a2c40', FX, 168, 10, 12); P.disc('#5a2c40', FX + 15, 169, 3); P.R('#5a2c40', FX + 12, 172, 7, 8);
    N.board(P, FX - 41, 84, 'NO SHOES. NO BEDTIME', '#e8d4b0', { ink: '#8a2c4a' }); P.R(OUT, FX - 30, 78, 1, 6); P.R(OUT, FX + 32, 78, 1, 6); N.board(P, FX + 42, 150, 'PERMIT: PENDING', '#c8d4e0', { ink: '#34406a', post: 20 }); N.board(P, FX - 116, 152, 'PASSWORD: ZZZ', '#e8c8a0', { ink: '#5a2c4a', post: 20 });
    /* ropes with bulbs from top to top */
    N.string(P, FX - 178, 106, FX - 118, 60, 12, BULB); N.string(P, FX - 118, 58, FX, 28, 14, BULB); N.string(P, FX, 28, FX + 124, 46, 16, BULB); N.string(P, FX + 124, 46, FX + 196, 96, 12, BULB); N.string(P, FX + 196, 96, FX + 330, 114, 18, BULB); N.string(P, 60, 118, FX - 178, 106, 12, BULB); N.string(P, FX + 330, 114, 760, 114, 14, BULB);
    /* a wall of pillows along its foot */
    for (let i = 0; i < 24; i++) { const X = 96 + i * 26; if (Math.abs(X - FX) < 34) continue; pillow(P, X, 192, 27, QUILT[i % 4][(i * 3) % 5]); if (i % 3 === 1) pillow(P, X + 12, 183, 24, QUILT[(i + 1) % 4][(i * 2) % 5]); }
    veil(P, 'rgba(58,34,104,.14)', 0, 194); veil(P, 'rgba(40,20,80,.16)', 150, 44);
  };
  const fortLive = (P, x, t, W) => { for (const [a, y, c] of [[FX - 178, 100, '#e0a058'], [FX - 118, 54, '#5a98d0'], [FX, 22, '#d8506c'], [FX + 124, 40, '#5ab098'], [FX + 196, 91, '#d8506c'], [FX + 330, 110, '#a87ad0']]) { const X = x + a; if (X < -24 || X > W + 2) continue; for (let i = 0; i < 8; i++) { const k = Math.round(Math.sin(t / 18 - i * 0.7) * i * 0.2); P.R(OUT, X + 2 + i * 2, y + i / 2 + k - 1, 2, 11 - i); P.R(i % 4 === 3 ? lit(c, 0.3) : c, X + 2 + i * 2, y + i / 2 + k, 2, 9 - i); } } };
  /* roofs in between, where a tank and two chairs were made part of it */
  const ft3 = (P, w) => {
    const c = '#3c2f66'; let x = 0; for (const [ww, h] of [[86, 26], [120, 18], [70, 30], [140, 20], [96, 28], [130, 17], [80, 26], [118, 20], [80, 24]]) { P.R(OUT, x, 192 - h, ww, h + 2); bricks(P, x + 1, 193 - h, ww - 2, h, c); P.R(lit(c, 0.3), x, 190 - h, ww, 3); P.R(lit(c, 0.5), x, 190 - h, ww, 1); for (let q = 10; q + 12 < ww; q += 22) N.win(P, x + q, 199 - h, 8, 9, hash(x, q) % 3 === 0, q + x, { dark: '#1f1a40' }); x += ww; }
    tank(P, 44, 166, 24, '#6a4c70', { legs: 12 }); tent(P, 240, 164, 62, 40, 2, { n: 5, dim: 0.26, pole: 9 }); tank(P, 566, 164, 28, '#6a4c70', { legs: 12, say: 'SHH' }); tent(P, 660, 168, 74, 46, 3, { n: 5, dim: 0.26, pole: 10 }); tent(P, 868, 170, 60, 38, 1, { n: 5, dim: 0.26, pole: 9 }); way(P, 240, 166, 18, 22, '#8a5a40'); way(P, 660, 170, 20, 24, '#3f6a68');
    N.crowd(P, 300, 174, 6, 13, { seed: 3, cols: DARK, rim: '#ffb8a0' }); N.crowd(P, 770, 172, 6, 13, { seed: 12, cols: DARK, rim: '#ffb8a0' });
  };
  const cushions = (P, w) => {
    P.fadeV(0, 180, w, 14, ['#45345f', '#2c2348'], 4); P.R('#6f5a88', 0, 180, w, 1); for (let x = 0; x < w; x += 16) P.R('#2c2348', x, 181, 1, 13);
    const M = ['#7a4868', '#4a5c8c', '#80604c', '#46706c', '#644a86'], wall = (x, n, r) => { for (let j = 0; j < r; j++) for (let i = 0; i < n - j; i++) pillow(P, x + i * 25 + j * 12.5, 182 - j * 9, 26, M[(i * 2 + j * 3 + n) % 5], 11); };
    /* two chairs with a blanket over them: how every fort begins */
    const chair = (x, d) => { P.R(OUT, x - 1, 138, 5, 43); P.R('#7a5464', x, 139, 3, 42); P.R('#a47c84', x, 139, 1, 42); const a = d > 0 ? x : x - 20; P.R(OUT, a, 160, 24, 5); P.R('#7a5464', a + 1, 161, 22, 3); P.R(OUT, d > 0 ? x + 19 : x - 19, 164, 4, 17); P.R('#7a5464', d > 0 ? x + 20 : x - 18, 164, 2, 17); };
    const over = (a, b, q) => { chair(a, -1); chair(b, 1); const L = b - a; for (let i = -7; i < L + 10; i++) { const f = Math.max(0, Math.min(1, i / L)), y = 137 + Math.sin(f * PI) * 11, e = i < 0 || i > L ? 24 : 12 + Math.sin(i / 7) * 2; P.R(OUT, a + i, y - 1, 1, e + 2); for (let k = 0; k < e; k += 6) P.R(lit(mix(QUILT[q][(Math.floor((i + 7) / 12) + k / 6) % 5], '#3a2a5c', 0.42), -k / 60), a + i, y + k, 1, Math.min(6, e - k)); if (i % 12 === 5) P.R('rgba(255,240,220,.25)', a + i, y, 1, e); } };
    over(56, 150, 0); P.glow('#ffb060', 102, 170, 40, 0.4, 26); P.R(OUT, 97, 164, 12, 17); P.R('#d89a5c', 99, 167, 8, 11); P.R('#f0c080', 101, 168, 3, 9); P.R(OUT, 100, 160, 6, 4);
    wall(196, 5, 3); N.board(P, 214, 138, 'TALLEST FORT. DO NOT SNEEZE', '#c4b09c', { ink: '#4a2440', post: 12 });
    /* a tower of books with a tired bear on it */
    const b = 384; for (let i = 0; i < 6; i++) { const c = M[(i * 2) % 5], o = [0, 3, -2, 2, -1, 3][i]; P.box(c, b + o, 174 - i * 7, 34 - i * 2, 6, OUT); P.R('#c8b8a8', b + o + 28 - i * 2, 175 - i * 7, 5, 4); P.R(lit(c, 0.4), b + o + 5, 176 - i * 7, 8, 1); } const y = 138; P.oval(OUT, b + 16, y - 6, 10, 8); P.oval('#8a6458', b + 16, y - 6, 9, 7); P.oval('#b08a74', b + 16, y - 5, 5, 5); P.disc(OUT, b + 16, y - 19, 8); P.disc('#8a6458', b + 16, y - 19, 7); for (const q of [-6, 6]) { P.disc(OUT, b + 16 + q, y - 25, 3.6); P.disc('#8a6458', b + 16 + q, y - 25, 2.6); } P.oval('#b08a74', b + 16, y - 16, 3.6, 2.6); P.R(OUT, b + 15, y - 18, 2, 1); P.R(OUT, b + 11, y - 20, 3, 1); P.R(OUT, b + 18, y - 20, 3, 1); P.text('Z', b + 27, y - 34, '#cfc0ea');
    over(620, 712, 3); wall(748, 3, 2); wall(452, 3, 2);
    for (const x of [176, 372, 566]) { P.R(OUT, x - 1, 112, 3, 69); P.R('#7a5464', x - 1, 112, 1, 69); } N.string(P, 0, 122, 176, 112, 9, BULB); N.string(P, 176, 112, 372, 112, 14, BULB); N.string(P, 372, 112, 566, 112, 14, BULB); N.string(P, 566, 112, 820, 122, 8, BULB);
  };

  return [
    { ground: '#40335c', foot: '#1c1836', sky: N.sky({ stops: ['#05061c', '#0a0c32', '#171850', '#33236c', '#662c7c', '#b04c86'], n: 150, low: 96, seed: 14, fixed: (P, w) => { N.bank(P, w * 0.2, 60, 90, ['#2c1d5e', '#b060a0'], 3); N.bank(P, w * 0.78, 40, 100, ['#231a58', '#9a58a8'], 6); N.bank(P, w * 0.56, 92, 80, ['#4a2468', '#e080a8'], 9); } }),
      layers: [{ p: 0.03, w: 700, y: -20, h: 212, foot: false, paint: sq1 }, { p: 0.055, w: 760, y: 0, h: 192, foot: false, paint: sq2 }, { p: 0.09, w: 880, y: -10, h: 204, foot: false, paint: square, live: squareLive }, { p: 0.28, w: 860, y: 96, h: 98, paint: pave, live: paveLive }] },
    { ground: '#3c3158', foot: '#221c3a', sky: N.sky({ stops: ['#040820', '#08143a', '#10295a', '#214a80', '#4d74a4', '#a89cb0'], n: 210, low: 110, band: '#a8c8ff', moon: [0.7, 44, 15], seed: 23, fixed: (P, w) => { N.bank(P, w * 0.34, 58, 100, ['#1c3f78', '#a8c8e8'], 4); N.bank(P, w * 0.84, 84, 80, ['#2c5488', '#c8d8e8'], 8); } }),
      layers: [{ p: 0.03, w: 700, y: -20, h: 212, foot: false, paint: br1 }, { p: 0.07, w: 740, y: 30, h: 162, foot: false, paint: br2 }, { p: 0.14, w: 832, y: 0, h: 194, foot: false, paint: houses }, { p: 0.28, w: 840, y: 96, h: 98, paint: roof, live: roofLive }] },
    { ground: '#45345f', foot: '#241c3c', sky: N.sky({ stops: ['#08082a', '#15144c', '#2c2574', '#5a3c98', '#a85ca4', '#f0a08e'], n: 200, low: 96, moon: [0.17, 50, 15], seed: 31, fixed: (P, w) => { N.bank(P, w * 0.46, 88, 90, ['#5e3f92', '#f0a8b0'], 5); N.bank(P, w * 0.84, 52, 100, ['#3a2a78', '#b878b8'], 2); } }),
      layers: [{ p: 0.03, w: 700, y: 0, h: 194, foot: false, paint: ft1 }, { p: 0.09, w: 830, y: 0, h: 194, foot: false, paint: fort, live: fortLive }, { p: 0.17, w: 920, y: 100, h: 94, foot: false, paint: ft3 }, { p: 0.28, w: 820, y: 96, h: 98, paint: cushions }] }
  ];
};
