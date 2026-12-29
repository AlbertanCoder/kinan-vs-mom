/* PAST MOM'S BEDTIME, level 2, Taipei: the night market, the alley of signs over signs, the park right under the tall tower (how: looks/kit.js; what with: nye/paint.js) */
window.KV_NYE = window.KV_NYE || {};
window.KV_NYE.ny2 = function (K, G) {
  'use strict';
  const { mix, lit, fade, rnd, S, hash, mod } = K, N = window.KV_NYE.kit(K), OUT = N.OUT;
  const RED = '#c8323e', GOLD = '#e0a848', NEON = ['#ff6a9a', '#5ad8f0', '#ffc85a', '#7be3a3', '#b890ff'];

  /* ============ pictures for the signs, 13 x 11 dots: everybody can read them ============ */
  const PIC = {
    bowl: ['....#...#....', '...#...#.....', '....#...#....', '.............', '#############', '.###########.', '.###########.', '..#########..', '...#######...', '....#####....', '...#######...'],
    tooth: ['..###...###..', '.###########.', '#############', '#############', '#############', '.###########.', '.###########.', '..####.####..', '..###...###..', '..###...###..', '...#.....#...'],
    moon: ['....#####....', '..####.......', '.####........', '.###.........', '####.....#...', '####....###..', '####.....#...', '.###.........', '.####......#.', '..#########..', '....#####....'],
    dump: ['......#......', '.....###.....', '...##.#.##...', '..##.#.#.##..', '.##.##.##.##.', '.###########.', '#############', '#############', '#############', '.###########.', '...#######...'],
    fish: ['.............', '....####.....', '..########..#', '.##########.#', '##.##########', '#############', '.##########.#', '..########..#', '....####.....', '.............', '.............'],
    cup: ['.......###...', '......##.....', '......#......', '.###########.', '.###########.', '..#########..', '..#########..', '..##.#.#.##..', '...#.#.#.#...', '...#######...', '...#######...'],
    bed: ['#............', '#............', '#.###........', '#.###.######.', '#.###.#######', '#############', '#############', '#############', '#...........#', '#...........#', '.............'],
    cat: ['.#.........#.', '.##.......##.', '.###########.', '#############', '#############', '##..##.##..##', '#############', '######.######', '.####.#.####.', '..#########..', '.............'],
    lamp: ['......#......', '....#####....', '..#########..', '.##.##.##.##.', '.##.##.##.##.', '.##.##.##.##.', '.##.##.##.##.', '..#########..', '....#####....', '......#......', '......#......']
  };
  const KIND = Object.keys(PIC);
  const pic = (P, k, x, y, c, s) => { s = s || 1; PIC[k].forEach((row, j) => { for (let i = 0; i < 13; i++) if (row[i] === '#') { let l = 1; while (row[i + l] === '#') l++; P.R(c, x + i * s, y + j * s, l * s, s); i += l; } }); };
  /* a tall sign that sticks out of a wall. list: names of pictures, or words read from the top down. full: a lit box, else a tube of light on a dark one. dim: how far back it is */
  const sign = (P, x, y, c, list, o) => {
    o = o || {}; const w = 21, D = (q) => (o.dim ? mix(q, o.far || '#2a1c58', o.dim) : q); let h = 6; for (const s of list) h += PIC[s] ? 16 : s.length * 9 + 3;
    if (!o.dim) P.glow(c, x + w / 2, y + h / 2, 30, 0.26, h * 0.7); for (const q of [6, h - 9]) { P.R(OUT, o.left ? x - 7 : x + w, y + q, 7, 3); P.R(D('#6a6490'), o.left ? x - 7 : x + w, y + q, 7, 1); }
    P.R(OUT, x - 1, y - 1, w + 2, h + 2); const bk = D(o.full ? lit(c, -0.12) : mix(c, '#0e0a26', 0.86)), ink = D(o.full ? '#fff2d8' : lit(c, 0.42)); P.R(bk, x, y, w, h); P.R(D(o.full ? lit(c, 0.35) : c), x, y, w, 1); P.R(D(o.full ? lit(c, 0.2) : c), x, y, 1, h); P.R(D(lit(c, -0.4)), x + w - 1, y, 1, h); P.R(D(lit(c, -0.4)), x, y + h - 1, w, 1); if (!o.full) { P.R(D(lit(c, -0.3)), x + 2, y + 2, w - 4, 1); P.R(D(lit(c, -0.3)), x + 2, y + h - 3, w - 4, 1); }
    let q = y + 5; for (const s of list) { if (PIC[s]) { pic(P, s, x + 4, q, ink); q += 16; } else { for (const ch of s) { P.big(ch, x + 8, q, ink); q += 9; } q += 3; } }
    return h;
  };
  /* a wide one, flat on a wall: a picture and words */
  const plate = (P, x, y, c, k, s, o) => { o = o || {}; const w = (k ? 17 : 4) + s.length * 6 + 5; if (!o.dull) P.glow(c, x + w / 2, y + 8, w * 0.6, 0.24, 20); P.R(OUT, x - 1, y - 1, w + 2, 18); const b = o.dull ? mix(c, '#2a1840', 0.42) : c; P.R(b, x, y, w, 16); P.R(lit(b, 0.35), x, y, w, 1); P.R(lit(b, -0.35), x, y + 15, w, 1); P.R(lit(b, -0.2), x + w - 1, y, 1, 16); const ink = o.dull ? '#e8d4c0' : '#fff2d8'; if (k) pic(P, k, x + 3, y + 3, ink); P.big(s, x + (k ? 20 : 5), y + 5, ink); return w; };

  /* ============ an old roof with ends that turn up. x: the middle, y: its foot ============ */
  const eave = (P, x, y, w, h, c, o) => {
    o = o || {}; const g = o.gold || GOLD, H = w / 2, up = o.up || h * 0.45;
    const foot = (u) => y - up * Math.pow(u, 4), top = (u) => { if (u < 0.74) return y - h - up * 0.35 * Math.pow(u / 0.74, 3); const f = (u - 0.74) / 0.26, a = y - h - up * 0.35; return a + (foot(1) - 2 - a) * Math.pow(f, 0.7); };
    for (let i = -H; i <= H; i++) { const u = Math.abs(i) / H, a = Math.round(top(u)), b = Math.round(foot(u)), m = mod(i, 5), q = m === 0 ? lit(c, -0.45) : m === 1 ? lit(c, 0.26) : m === 4 ? lit(c, -0.2) : c; P.R(OUT, x + i, a - 2, 1, b - a + 5); P.R(i > H * 0.4 ? lit(q, -0.16) : q, x + i, a, 1, b - a); P.R(g, x + i, b, 1, 2); if (m < 3) P.R(lit(g, -0.35), x + i, b + 2, 1, 1); if (u < 0.76) { P.R(lit(g, 0.2), x + i, a - 1, 1, 1); P.R(g, x + i, a, 1, 2); P.R(lit(c, -0.35), x + i, a + 2, 1, 1); } }
    for (const d of [-1, 1]) { const X = x + d * H, Y = foot(1); P.ln(OUT, X - d * 3, Y, X + d * 5, Y - 7, 3); P.ln(g, X - d * 3, Y, X + d * 5, Y - 7, 1); const a = x + d * H * 0.74, b = top(0.74); P.ln(OUT, a - d * 2, b, a + d * 4, b - 8, 3); P.ln(lit(g, 0.2), a - d * 2, b, a + d * 4, b - 8, 1); }
  };

  /* ============ an old block of flats: tiles, cages on the windows, boxes that hum ============ */
  const WALL = ['#4a3a6e', '#3d4478', '#5c3c68', '#3a5070', '#54467c'];
  const flats = (P, x, t, w, b, i, o) => {
    o = o || {}; const c = o.c || WALL[mod(i, 5)], r = rnd(i * 53 + 17), h = b - t; P.R(OUT, x - 1, t - 1, w + 2, h + 1); P.R(c, x, t, w, h);
    for (let q = 4; q < h; q += 4) { P.R(lit(c, -0.09), x, t + q, w, 1); } for (let q = 0; q < h * w / 260; q++) P.R(lit(c, r(-0.16, 0.13)), x + r(w - 6), t + Math.floor(r(h / 4)) * 4 + 1, 3 + r(5), 3);
    P.R(lit(c, 0.24), x, t, 2, h); P.R(lit(c, -0.3), x + w - 5, t, 5, h); P.R(lit(c, 0.34), x - 1, t - 3, w + 2, 4); P.R(lit(c, -0.35), x - 1, t + 1, w + 2, 2);
    /* the roof: a steel tank, a hut of tin, plants, a mast */
    if (i % 3 === 0) { P.R(OUT, x + 9, t - 22, 16, 16); P.R('#8a94b8', x + 10, t - 21, 14, 14); P.R('#c8d4e8', x + 11, t - 21, 3, 14); P.R('#5a6490', x + 20, t - 21, 4, 14); for (const q of [10, 22]) P.R(OUT, x + q, t - 7, 2, 5); } else if (i % 3 === 1) { P.poly(OUT, [x + w - 40, t - 3, x + w - 40, t - 15, x + w - 6, t - 20, x + w - 6, t - 3]); P.poly('#4a7a78', [x + w - 39, t - 14, x + w - 7, t - 19, x + w - 7, t - 15, x + w - 39, t - 10]); P.R(lit(c, -0.2), x + w - 38, t - 10, 30, 7); N.win(P, x + w - 32, t - 9, 8, 5, true, i, { cross: false }); } else for (let q = 6; q < w - 12; q += 9) { P.R('#8a4a44', x + q, t - 6, 6, 3); P.disc('#3a6a58', x + q + 3, t - 8, 3 + q % 2); }
    P.R(lit(c, -0.4), x + w * 0.5, t - 24, 1, 21); P.R(lit(c, -0.4), x + w * 0.5 - 5, t - 21, 11, 1); P.R(lit(c, -0.4), x + w * 0.5 - 3, t - 17, 7, 1);
    const n = Math.max(1, Math.floor((w - 8) / 25)), g = (w - n * 17) / (n + 1);
    for (let y = t + 10, a = 0; y < b - 26; y += 27, a++) for (let q = 0; q < n; q++) { const X = Math.round(x + g + q * (17 + g)), k = hash(i * 7 + a, q * 3 + 1), on = k % 5 < (o.share || 2);
      P.R(OUT, X - 1, y - 1, 19, 16); P.R(lit(c, 0.3), X, y, 17, 14); N.win(P, X + 1, y + 1, 15, 12, on, k, { dark: '#1c2048' }); if (on) P.glow('#ffb45a', X + 8, y + 7, 15, 0.22);
      if (k % 7 < 2) { for (let s = 0; s <= 18; s += 3) P.R('#8a8ab0', X - 1 + s, y - 2, 1, 18); P.R('#8a8ab0', X - 1, y - 2, 19, 1); P.R('#5c5c88', X - 1, y + 7, 19, 1); P.R('#6a6a94', X - 2, y + 15, 21, 2); if (k % 7 === 1) { P.disc('#3a7058', X + 4, y + 12, 3); P.disc('#4a8a64', X + 12, y + 12, 3); } }
      else if (k % 7 < 4) { P.R(OUT, X + 1, y + 15, 15, 9); P.R('#a8a8c4', X + 2, y + 16, 13, 7); P.R('#d0d0e0', X + 2, y + 16, 13, 1); P.disc('#565880', X + 11, y + 19, 2.6); P.R('#7c7c9c', X + 3, y + 18, 4, 1); P.R('#7c7c9c', X + 3, y + 20, 4, 1); P.R(lit(c, -0.3), X + 4, y + 24, 1, 5); }
      else if (k % 7 === 5) { const m = ['#7a3a4a', '#2f6a68', '#7a5a34'][k % 3]; P.poly(OUT, [X - 2, y, X + 19, y, X + 22, y + 7, X - 5, y + 7]); P.poly(m, [X - 1, y, X + 18, y, X + 20, y + 5, X - 3, y + 5]); P.R(lit(m, 0.3), X - 1, y, 19, 1); } }
    P.R(OUT, x + w - 9, t + 4, 3, h - 4); P.R(lit(c, 0.16), x + w - 9, t + 4, 1, h - 4); for (let y = t + 20; y < b; y += 34) P.R(lit(c, -0.45), x + w - 10, y, 5, 2);
  };
  const puff = (P, x, y, t, i, c, s) => { const q = (t * 0.35 + i * 23) % 60, a = 0.26 * (1 - q / 60), r = 4 + q / 7; P.R(fade(c, a.toFixed(2)), x + Math.sin(q / 9 + i) * 4 - r / 2, y - q * (s || 0.8), r, r * 0.7); P.R(fade(c, (a * 0.7).toFixed(2)), x + Math.sin(q / 9 + i) * 4 - r / 2 + 2, y - q * (s || 0.8) - 2, r * 0.6, 2); };
  /* live: paper lanterns that rise into the night */
  const rise = (P, x, t, W, w, n, y0) => { for (let i = 0; i < n; i++) { const f = mod(t * (0.09 + (i % 4) * 0.02) + i * 61, 260), X = x + (i * 137 + 40) % w + Math.sin(t / 90 + i) * 7, y = y0 - f, s = 3 + i % 3; if (X < -8 || X > W + 8 || y < 4) continue; P.R('rgba(255,170,90,.13)', X - s, y - 2, s * 3, s + 7); P.R('#c8604a', X, y, s, s + 2); P.R('#ff9a50', X, y + 1, s, s); P.R('#ffdc90', X + 1, y + s, s - 1, 2); } };
  const scooter = (P, x, y, c) => {
    P.disc(OUT, x + 6, y - 5, 5.4); P.disc(OUT, x + 34, y - 5, 5.4); P.disc('#5a5878', x + 6, y - 5, 2.4); P.disc('#5a5878', x + 34, y - 5, 2.4);
    P.poly(OUT, [x, y - 8, x + 2, y - 17, x + 19, y - 18, x + 22, y - 8, x + 27, y - 8, x + 30, y - 25, x + 35, y - 25, x + 40, y - 8, x + 34, y - 9, x + 28, y - 4, x + 11, y - 4]); P.poly(c, [x + 1, y - 9, x + 3, y - 15, x + 18, y - 15, x + 21, y - 7, x + 28, y - 7, x + 32, y - 23, x + 34, y - 23, x + 38, y - 10, x + 33, y - 11, x + 27, y - 5, x + 12, y - 5]);
    P.R(lit(c, 0.35), x + 3, y - 15, 14, 1); P.ln(lit(c, 0.35), x + 32, y - 22, x + 28, y - 8, 1); P.R('#2c2440', x + 2, y - 19, 17, 3); P.R('#4c4468', x + 3, y - 19, 14, 1); P.R(OUT, x + 26, y - 28, 9, 2); P.R('#8a8ab0', x + 27, y - 32, 3, 3); P.R('#d8c080', x + 34, y - 22, 2, 3); P.R('#a83848', x, y - 12, 2, 2);
  };

  /* ============ 1: the night market ============ */
  const hills1 = (P, w) => {
    S.ridge(P, w, 132, [[18, 1, 1.2], [8, 3, 0.4], [3, 7, 2]], '#3a1f5c', 192, { rim: '#6a3a78', tuft: '#482a6a' }); for (let i = 0; i < 40; i++) P.R(i % 4 ? '#ffb45a' : '#ffe6a0', hash(i, 3) % w, 138 + hash(i, 5) % 18, 1, 1);
    N.row(P, w, 164, '#34245f', { min: 14, max: 48, share: 0.34, seed: 7, wMin: 14, wMax: 28 });
    /* the tall tower, still far off */
    const x = 90; P.poly('#3f4a86', [x - 9, 164, x - 5, 128, x + 6, 128, x + 10, 164]); for (let i = 0; i < 8; i++) { const y = 128 - i * 8; P.poly(i % 2 ? '#4a5a96' : '#526aa0', [x - 5, y, x - 8, y - 8, x + 9, y - 8, x + 6, y]); P.R('#8fd0c8', x - 8, y - 8, 17, 1); P.R('#ffd890', x - 3, y - 4, 2, 2); P.R('#ffd890', x + 3, y - 4, 2, 2); } P.R('#4a5a96', x - 3, 57, 7, 7); P.R('#8fd0c8', x, 44, 1, 13); P.glow('#5ac8c0', x, 96, 46, 0.35);
  };
  const flats1 = (P, w) => {
    const L = [[0, 66, 88], [66, 58, 104], [124, 74, 72], [330, 70, 82], [400, 56, 102], [456, 78, 66], [534, 62, 94], [596, 74, 80], [670, 50, 100]]; P.R('#33214e', 0, 140, w, 52);
    for (const [x, b, t] of [[196, 62, 110], [258, 74, 118]]) flats(P, x, t, b, 192, x, { share: 3, c: '#43305f' }); L.forEach(([x, b, t], i) => flats(P, x, t, b, 192, i + 2, { share: 3, c: mix(WALL[(i + 2) % 5], '#4a1e5a', 0.42) })); 
    sign(P, 186, 86, '#ff6a9a', ['tooth', 'moon'], { left: true }); sign(P, 432, 90, '#5ad8f0', ['cat', 'cup'], { left: true }); sign(P, 524, 78, '#c84048', ['bowl', 'fish'], { full: true, left: true }); plate(P, 590, 104, '#3f8a80', 'bed', 'BEDS');
  };
  /* the gate of the market */
  const gate = (P, X) => {
    P.glow('#ff9a50', X, 150, 120, 0.42, 70); 
    /* what is seen through it: two rows of lamps that meet far away */
    P.fadeV(X - 60, 106, 120, 86, ['#43204e', '#8a3e58', '#e08a5c', '#6a3450'], 9); P.poly('#5c2c50', [X - 58, 192, X - 14, 142, X + 14, 142, X + 58, 192]); P.poly('#8a4450', [X - 34, 192, X - 8, 142, X + 8, 142, X + 34, 192]); for (let i = 0; i < 7; i++) { const s = 1 / (1 + i * 0.42), y = 140 + 40 * s; for (const d of [-1, 1]) { const x = X + d * (10 + 52 * s), c = [RED, '#3f8a80', '#c8843c'][(i + (d > 0 ? 1 : 0)) % 3]; if (i) { P.R('#2c1838', x - 9 * s, y - 14 * s, 18 * s, 14 * s); P.R(lit(c, -0.1), x - 11 * s, y - 22 * s, 22 * s, 7 * s); P.R('#ffcf80', x - 8 * s, y - 15 * s, 16 * s, 3 * s); } } } P.glow('#ffcf80', X, 146, 34, 0.8); N.crowd(P, X - 34, 186, 8, 16, { seed: 6, cols: ['#3a1e44', '#43244c', '#2e1c44'] });
    const red = '#a82c3c'; for (const d of [-1, 1]) for (const q of [62, 88]) { const x = X + d * q; P.R(OUT, x - 5, 82, 11, 110); P.R(red, x - 4, 82, 9, 110); P.R(lit(red, 0.35), x - 3, 82, 2, 110); P.R(lit(red, -0.35), x + 3, 82, 2, 110); for (let y = 100; y < 176; y += 12) { P.R(GOLD, x - 4 + (y / 12 % 3) * 2, y, 4, 2); P.R('#3f8a80', x - 3 + (y / 12 % 3) * 2, y + 3, 3, 2); } P.R('#b8a4b8', x - 6, 178, 13, 14); P.R('#e0d0dc', x - 6, 178, 13, 1); }
    /* beams with painted panels */
    P.R(OUT, X - 100, 78, 201, 30); P.R('#2f7a78', X - 99, 79, 199, 6); P.R('#5ab0a4', X - 99, 79, 199, 1); P.R(red, X - 99, 86, 199, 20); P.R(lit(red, 0.3), X - 99, 86, 199, 1); for (let i = 0; i < 25; i++) { P.R(GOLD, X - 97 + i * 8, 81, 4, 2); } for (const d of [-1, 1]) for (let i = 0; i < 2; i++) { const x = X + d * (58 + i * 26) - 11; P.box('#2f5a8a', x, 89, 22, 13, OUT); pic(P, d > 0 ? (i ? 'fish' : 'cup') : (i ? 'dump' : 'bowl'), x + 5, 90, '#ffd890'); }
    N.neon(P, X - 40, 88, 'NIGHT MARKET', '#ffc85a', { back: '#4a1020' });
    eave(P, X, 78, 236, 20, '#2f8a78', { up: 11 }); P.R(OUT, X - 52, 44, 105, 13); P.R(red, X - 51, 45, 103, 12); for (let i = 0; i < 12; i++) { P.R(GOLD, X - 49 + i * 8.6, 47, 5, 8); P.R('#7a1c30', X - 48 + i * 8.6, 48, 3, 6); } eave(P, X, 45, 148, 17, '#2f8a78', { up: 10 });
    /* a bright pearl on the ridge, and two sleepy lions of clay */
    P.glow('#ff9a50', X, 22, 18, 0.7); P.disc(OUT, X, 21, 6); P.disc('#e87a3c', X, 21, 5); P.disc('#ffd890', X - 1, 20, 2.4); P.R(OUT, X - 5, 26, 11, 3); for (const d of [-1, 1]) { P.oval(OUT, X + d * 26, 24, 8, 4.4); P.oval('#5ab0a4', X + d * 26, 24, 7, 3.4); P.disc(OUT, X + d * 18, 23, 4); P.disc('#7bd0c0', X + d * 18, 23, 3); P.R(OUT, X + d * 18 - 1, 23, 3, 1); P.R(GOLD, X + d * 33, 19, 2, 4); }
    for (const q of [-78, -47, -28, 28, 47, 78]) N.lantern(P, X + q, 118, 6, '#d8403c');
  };
  const market = (P, w) => {
    P.R('#4a2850', 0, 178, w, 14);
    /* a long row of small roofs to the left and to the right of the gate */
    const C = [RED, '#3f8a80', '#c8843c', '#5a62a8']; for (let i = 0; i < 15; i++) { const x = i * 52 + 6; if (x > 150 && x < 372) continue; const c = mix(C[i % 4], '#3a1a48', 0.25), y = 146 + (i % 3) * 3; P.R('#2c1838', x, y, 46, 46); P.R('#8a4a44', x + 2, y + 8, 42, 14); P.R('#ffc070', x + 2, y + 8, 42, 2); for (let q = 0; q < 6; q++) P.R(['#e8a060', '#d86a50', '#e8d090'][(q + i) % 3], x + 5 + q * 6, y + 16, 4, 5); P.R(lit(c, -0.3), x, y + 22, 46, 24); P.poly(OUT, [x - 1, y - 9, x + 47, y - 9, x + 51, y + 7, x - 5, y + 7]); for (let q = 0; q < 6; q++) P.poly(q % 2 ? lit(c, 0.2) : lit(c, -0.12), [x + q * 7.7, y - 8, x + (q + 1) * 7.7, y - 8, x - 3 + (q + 1) * 8.8, y + 6, x - 3 + q * 8.8, y + 6]); P.glow('#ffb45a', x + 23, y + 12, 26, 0.4); P.R('#33204a', x + 14, y + 7, 5, 9); P.disc('#33204a', x + 16, y + 5, 3); }
    N.crowd(P, 20, 190, 14, 17, { seed: 2, cols: ['#3a1e44', '#43244c', '#2e1c44'] }); N.crowd(P, 410, 190, 26, 17, { seed: 5, cols: ['#3a1e44', '#43244c', '#2e1c44'] });
    for (const [a, b, y] of [[0, 160, 116], [380, 530, 112], [530, 680, 116], [680, 780, 114]]) { P.hang('#1c1230', a, y, b, y + 2, 9, 22, (x, q, k) => N.lantern(P, x, q + 10, 5, k % 3 ? '#d8403c' : '#e08a34')); }
    gate(P, 268);
  };
  const marketLive = (P, x, t, W) => { for (const [a, i] of [[42, 0], [96, 1], [420, 2], [474, 3], [626, 4]]) if (x + a > -20 && x + a < W + 20) for (let q = 0; q < 2; q++) puff(P, x + a, 138, t, i * 3 + q, '#ffd8c0'); };

  /* one food stall, near. s: words on the roof; k: a picture */
  const stall = (P, x, w, c, k, s, i) => {
    const o = '#1c1230', y = 190; for (const q of [2, w - 5]) { P.R(o, x + q - 1, 132, 5, y - 132); P.R('#5a4468', x + q, 132, 1, y - 132); }
    P.R('#2c1a3c', x + 5, 132, w - 10, 34); for (let q = 0; q < 3; q++) { P.R('#43284e', x + 8, 140 + q * 8, w - 16, 1); for (let a = 10; a < w - 14; a += 7) P.R(['#6a3a50', '#5a4a68', '#7a5444'][(a + q) % 3], x + a, 136 + q * 8, 4, 4); }
    P.R(o, x - 2, 164, w + 4, 27); P.R(mix(c, '#241238', 0.6), x - 1, 166, w + 2, 25); P.R('#a87858', x - 2, 164, w + 4, 2); for (let q = 6; q < w; q += 12) P.R(mix(c, '#241238', 0.75), x + q, 169, 1, 20); P.box('#a08a78', x + w / 2 - 10, 171, 20, 15, o); pic(P, k, x + w / 2 - 6, 173, mix(c, '#2a1438', 0.35));
    /* what is cooking */
    if (i % 3 === 0) for (let q = 0; q < 3; q++) for (let a = 0; a < 3 - (q === 1 ? 1 : 0); a++) { P.R(o, x + 9 + q * 23, 158 - a * 6, 20, 7); P.R('#a87c50', x + 10 + q * 23, 158 - a * 6, 18, 5); P.R('#cca070', x + 10 + q * 23, 158 - a * 6, 18, 1); P.R('#7a5638', x + 10 + q * 23, 161 - a * 6, 18, 1); }
    else if (i % 3 === 1) { P.R(o, x + 10, 157, w - 26, 7); P.R('#c85a3c', x + 11, 161, w - 28, 2); for (let q = 0; q < 7; q++) { P.ln('#c89a68', x + 14 + q * 8, 163, x + 17 + q * 8, 148, 1); for (let a = 0; a < 3; a++) P.R(['#b85a44', '#c8844c', '#8a5a44'][(q + a) % 3], x + 13 + q * 8 + a, 158 - a * 4, 4, 3); } }
    else { for (let q = 0; q < 3; q++) { const X = x + 19 + q * 24; P.oval(o, X, 158, 11, 7); P.oval('#6a6488', X, 159, 10, 5); P.R('#a8a0c0', X - 9, 155, 18, 1); P.oval(['#c87a4c', '#8aa060', '#c8a05c'][q], X, 154, 8, 2); } }
    /* the cook, with a paper hat, and two hanging bulbs */
    const X = x + w * 0.62; P.R(o, X - 7, 151, 15, 13); P.R('#5c5278', X - 6, 152, 13, 12); P.R('#7a6e94', X - 6, 152, 2, 12); P.R('#8e6656', X - 4, 143, 9, 8); P.R('#8a80a0', X - 5, 138, 11, 5); P.R('#a89cb8', X - 5, 138, 11, 1); P.R('#2a1830', X - 2, 146, 1, 1); P.R('#2a1830', X + 2, 146, 1, 1); P.R('#2a1830', X - 1, 149, 3, 1);
    for (const q of [0.25, 0.86]) { P.R(o, x + w * q, 134, 1, 7); P.R('#ffcf80', x + w * q - 1, 141, 3, 3); P.glow('#ffa850', x + w * q, 143, 20, 0.36); }
    /* the roof of dark cloth, with a thin hem: not one of the bright ones to stand on */
    const cl = mix(c, '#241238', 0.52); P.poly(o, [x + 3, 119, x + w - 3, 119, x + w + 7, 136, x - 7, 136]); P.poly(cl, [x + 4, 120, x + w - 4, 120, x + w + 6, 134, x - 6, 134]); for (let q = 1; q < 9; q++) P.ln(lit(cl, q % 2 ? -0.3 : 0.12), x + 4 + (w - 8) * q / 9, 121, x - 6 + (w + 12) * q / 9, 133, 1); P.R(lit(cl, 0.25), x + 4, 120, w - 8, 1); for (let q = -6; q < w + 5; q += 6) P.oval(lit(cl, -0.22), x + q + 3, 135, 3, 3); P.R(lit(cl, 0.3), x - 6, 133, w + 12, 1);
    { const a = s.length * 6 + 24; plate(P, x + (w - a) / 2, 105, c, k, s, { dull: true }); }
  };
  const near1 = (P, w) => {
    P.R('#3a2444', 0, 184, w, 8); P.R('#5c3c60', 0, 184, w, 1); for (let x = 0; x < w; x += 16) P.R('#2a1834', x, 185, 1, 7);
    stall(P, 40, 92, '#c83c44', 'dump', 'DUMPLINGS', 0); stall(P, 262, 84, '#3f8a80', 'fish', 'CATCH A NAP', 1); stall(P, 470, 90, '#c8843c', 'bowl', 'LONG NOODLES', 2); stall(P, 640, 88, '#6a62b8', 'cup', 'DREAM TEA', 0); stall(P, 850, 92, '#b84468', 'moon', 'MOON CAKES', 1);
    /* a game of floating toy fish, a round table with stools, a tree in lanterns, a scooter, a guard who says no */
    const table = (x) => { P.oval(OUT, x, 172, 21, 4); P.oval('#a04a48', x, 171, 20, 3); P.R(OUT, x - 2, 174, 4, 16); for (const q of [-30, 24]) { P.R(OUT, x + q, 177, 12, 3); P.R('#3f7a88', x + q, 177, 11, 2); P.R(OUT, x + q + 1, 180, 2, 10); P.R(OUT, x + q + 8, 180, 2, 10); } P.oval('#b8b0cc', x - 7, 168, 6, 2.4); P.oval('#b8b0cc', x + 8, 168, 5, 2.4); P.R('#c88a5a', x - 10, 165, 7, 2); };
    table(196); table(596); N.crowd(P, 362, 190, 4, 24, { seed: 14, cols: ['#2a1838', '#33203f', '#241c40'] }); N.crowd(P, 762, 190, 5, 24, { seed: 21, cols: ['#2a1838', '#33203f', '#241c40'] });
    scooter(P, 412, 190, '#3f7a88'); S.tree(P, 976, 190, 92, '#3f4a5c', { trunk: '#4a3048', seed: 4 }); for (const [a, b] of [[-20, 118], [14, 124], [-4, 136]]) N.lantern(P, 976 + a, b, 5, '#c84840');
    N.board(P, 794, 144, 'NO YAWNING IN LINE', '#c8b090', { ink: '#7a2438', post: 35 }); N.board(P, 148, 146, 'OPEN TILL YAWN', '#c8b090', { ink: '#2a5a5a' });
    P.R(OUT, 178, 157, 3, 12);
  };
  const near1Live = (P, x, t, W) => { for (const [a, i] of [[60, 0], [106, 1], [290, 2], [326, 3], [490, 4], [538, 5], [660, 6], [706, 7], [872, 8]]) if (x + a > -20 && x + a < W + 20) puff(P, x + a, 148, t, i * 2, '#e8c8d8', 0.6); };

  /* ============ 2: the alley, signs over signs ============ */
  const far2 = (P, w) => { N.row(P, w, 176, '#2c2a6c', { min: 70, max: 138, share: 0.4, seed: 17, roofs: ['', 'tank', ''], wMin: 24, wMax: 44, gx: 6, gy: 7 }); for (let x = 0; x < w; x += 2) P.R('rgba(200,70,150,.16)', x, 96, 1, 96); };
  const DIM = '#372468';
  /* the alley itself, seen down its length: both walls run to one point, and there hang all its signs */
  const deep = (P, X) => {
    const Y = 146, W = 66; P.glow('#ff7ab0', X, Y - 10, 70, 0.5); P.poly('#5a2c6c', [X - W, 192, X - 7, Y + 4, X + 7, Y + 4, X + W, 192]); for (let i = 0; i < 8; i++) { const f = Math.pow(0.7, i); P.R('rgba(255,150,190,.22)', X - 30 * f, Y + 4 + 44 * f, 60 * f, 1); }
    for (const d of [-1, 1]) { P.poly(d < 0 ? '#3b2a6e' : '#2c2258', [X + d * W, 22, X + d * 44, 38, X + d * 43, 52, X + d * 24, 78, X + d * 8, 104, X + d * 7, Y + 4, X + d * W, 192]); for (let i = 0; i < 7; i++) { const f = Math.pow(0.72, i), x = X + d * (8 + (W - 8) * f * 0.93); for (let k = 0; k < 6; k++) { const y = Y - (Y - 4 - k * 27) * f; if (f > 0.16 && y > 28 + (62 - Math.abs(x - X)) * 1.7) { P.poly(OUT, [x - 3 * f, y, x + 3 * f, y - d * 2 * f, x + 3 * f, y + 13 * f, x - 3 * f, y + 13 * f]); P.poly(hash(i * 3 + k, d + 2) % 5 < 2 ? '#c07848' : '#232452', [x - 2 * f, y + f, x + 2 * f, y + f, x + 2 * f, y + 12 * f, x - 2 * f, y + 12 * f]); } } } }
    for (let i = 7; i >= 0; i--) { const f = Math.pow(0.76, i), c = NEON[(i * 2) % 5], e = NEON[(i * 2 + 3) % 5]; for (const [d, col, up] of [[-1, c, 96], [1, e, 116]]) { const w = 21 * f, h = (52 + (i * 17) % 22) * f, x = X + d * (6 + 46 * f) - w / 2, y = Y - up * f - (i % 2) * 14 * f, C = mix(col, DIM, 0.12 + i * 0.05); P.R(OUT, x - 1, y - 1, w + 2, h + 2); P.R(i % 3 !== 1 ? mix(C, '#120c30', 0.74) : lit(C, -0.16), x, y, w, h); P.R(C, x, y, w, 1); P.R(C, x, y + h - 1, w, 1); P.R(C, x, y, 1, h); P.R(C, x + w - 1, y, 1, h); const ink = i % 3 !== 1 ? lit(C, 0.35) : '#ffeed0'; if (i < 2) { pic(P, KIND[(i * 3 + (d > 0 ? 4 : 1)) % 9], x + w / 2 - 6, y + 4, ink); pic(P, KIND[(i * 3 + (d > 0 ? 6 : 0)) % 9], x + w / 2 - 6, y + h / 2 + 2, ink); } else for (let q = 0.14; q < 0.9; q += 0.24) P.R(ink, x + w * 0.25, y + h * q, Math.max(1, w * 0.5), Math.max(1, h * 0.12)); if (i % 2) P.glow(col, x + w / 2, y + h / 2, 26 * f, 0.4); } }
    P.glow('#ffd8a0', X, Y - 2, 30, 0.9); P.R('#fff0c0', X - 2, Y - 8, 4, 11); N.crowd(P, X - 16, 178, 5, 17, { seed: 8, cols: ['#2a1a4a', '#221a48'] });
    for (const [y, q] of [[52, 40], [82, 26]]) P.hang('#150e2c', X - q - 12, y + 12, X + q + 12, y + 12, 9, 13, (x, Z, k) => N.lantern(P, x, Z + 7, 3.4, k % 2 ? '#d8403c' : '#e08a34'));
  };
  const alley = (P, w) => {
    P.R('#3a2458', 0, 186, w, 8);
    const L = [[-8, 82, 29], [74, 74, 48], [148, 90, 27], [370, 84, 35], [454, 70, 52], [524, 92, 28], [616, 78, 43], [694, 88, 31]]; deep(P, 304); L.forEach(([x, b, t], i) => flats(P, x, t, b, 192, i, { share: 2 }));
    /* signs hung in two rows, the back ones dimmer */
    const d = { dim: 0.46, far: DIM }; sign(P, 50, 34, NEON[4], ['cup', 'cat'], d); sign(P, 116, 54, NEON[1], ['tooth', 'fish'], d); sign(P, 410, 40, NEON[3], ['lamp', 'bed'], d); sign(P, 494, 58, NEON[0], ['moon', 'dump'], d); sign(P, 590, 34, NEON[2], ['bowl', 'cup'], d); sign(P, 676, 50, NEON[1], ['cat', 'tooth'], d);
    sign(P, 26, 46, RED, ['NOODLE', 'bowl'], { full: true, left: true }); sign(P, 84, 62, NEON[1], ['bed', 'NAPS'], { left: true }); sign(P, 158, 34, NEON[2], ['moon', 'moon'], {}); sign(P, 206, 40, NEON[0], ['tooth', 'BRUSH'], { left: false });
    sign(P, 378, 46, '#2f8a80', ['fish', 'FISH'], { full: true, left: true }); sign(P, 440, 56, NEON[4], ['SHHH', 'cat'], { left: true }); sign(P, 466, 60, NEON[2], ['dump'], { left: true }); sign(P, 548, 38, RED, ['cup', 'TEA', 'cup'], { full: true, left: true }); sign(P, 634, 48, NEON[3], ['lamp', 'NIGHT'], { left: true }); sign(P, 722, 40, NEON[0], ['bed', 'ZZZ'], { left: true });
    plate(P, 90, 134, '#3f6a9a', 'tooth', 'OPEN WIDE', { dull: true }); plate(P, 392, 134, '#8a4a7a', 'bed', 'LAST BEDS', { dull: true }); plate(P, 530, 130, '#3f7a70', 'cat', 'QUIET CAFE', { dull: true }); plate(P, 690, 134, '#a8683c', 'bowl', 'SOUP', { dull: true });
    /* the low part lies in the dark: it is behind the action */
    for (let q = 0; q < 6; q++) { const y = 104 + q * 14; P.R('rgba(28,14,62,' + (0.1 + q * 0.055).toFixed(2) + ')', 0, y, 238, 14); P.R('rgba(28,14,62,' + (0.1 + q * 0.055).toFixed(2) + ')', 370, y, w - 370, 14); }
  };
  const alleyLive = (P, x, t, W) => {
    /* one tube on each of three signs is tired: it goes dark for a moment, slowly */
    for (const [a, y, h, k] of [[84, 62, 63, 0], [206, 40, 72, 1], [634, 48, 72, 2]]) { const X = x + a; if (X > -24 && X < W && (Math.floor(t / 46) + k * 3) % 9 === 0) P.R('rgba(14,8,36,.55)', X + 1, y + 1, 19, h); }
    for (const [a, i] of [[300, 0], [312, 1], [130, 2], [560, 3]]) if (x + a > -20 && x + a < W + 20) puff(P, x + a, 168, t, i * 2, '#e0b0e0', 1);
  };
  const street = (P, w) => {
    P.R('#2c2048', 0, 182, w, 10); P.R('#54407a', 0, 182, w, 1); for (let x = 0; x < w; x += 18) P.R('#1e1638', x, 183, 1, 9); const r = rnd(9); for (let i = 0; i < 46; i++) P.R(fade(NEON[i % 5], 0.2), r(w), 184 + r(7), 6 + r(16), 1);
    /* poles and a knot of wires */
    for (const x of [30, 400, 760]) { P.R(OUT, x - 3, 100, 7, 83); P.R('#4a4068', x - 2, 100, 5, 83); P.R('#7a6e98', x - 2, 100, 1, 83); for (let q = 158; q < 178; q += 8) P.poly('#a88840', [x - 2, q + 4, x + 3, q, x + 3, q + 4, x - 2, q + 8]); P.R(OUT, x - 9, 112, 7, 13); P.R('#6a6088', x - 8, 113, 5, 11); }
    /* shop fronts: a shutter with a picture on it, a counter of steaming baskets, a wall of small lockers */
    const front = (x, b, c, k, s) => { P.R(OUT, x - 1, 141, b + 2, 42); P.R('#43365e', x, 142, b, 41); for (let q = 0; q < 38; q += 3) { P.R('#54466f', x + 3, 145 + q, b - 6, 1); P.R('#352a50', x + 3, 146 + q, b - 6, 1); } pic(P, k, x + b / 2 - 13, 148, mix(c, '#43365e', 0.35), 2); P.poly(OUT, [x - 2, 128, x + b + 2, 128, x + b + 6, 143, x - 6, 143]); P.poly(mix(c, '#241640', 0.5), [x - 1, 129, x + b + 1, 129, x + b + 5, 141, x - 5, 141]); P.R(mix(c, '#241640', 0.25), x - 1, 129, b + 2, 1); P.R(mix(c, '#241640', 0.65), x - 5, 139, b + 10, 2); if (s) P.text(s, x + b / 2 - s.length * 2, 133, '#d8c4c8'); };
    front(54, 70, RED, 'bowl', 'BACK AT 7 AM'); front(238, 62, '#3f8a9a', 'tooth', 'ALL ASLEEP'); front(560, 70, '#a8683c', 'moon', 'GONE TO BED'); front(830, 66, '#7a5ab0', 'fish', 'BACK AT 7 AM');
    /* baskets on a gas ring */
    for (const x of [152, 470]) { P.R(OUT, x - 1, 164, 52, 19); P.R('#5a3a54', x, 165, 50, 18); P.R('#8a5c6c', x, 165, 50, 1); for (let q = 0; q < 2; q++) for (let a = 0; a < 4 - q; a++) { P.R(OUT, x + 3 + q * 24, 157 - a * 7, 21, 8); P.R('#6c5048', x + 4 + q * 24, 158 - a * 7, 19, 6); P.R('#94745c', x + 4 + q * 24, 158 - a * 7, 19, 1); P.R('#4c3838', x + 4 + q * 24, 161 - a * 7, 19, 1); } }
    /* scooters in a row, one cat on a seat */
    [[318, '#8a3c50'], [352, '#3f6a88'], [640, '#4a7a68'], [676, '#8a6a3c'], [712, '#6a4a88']].forEach(([x, c]) => scooter(P, x, 183, c)); { const x = 649, y = 163; P.oval('#b88a5c', x, y - 1, 7, 4); P.disc('#b88a5c', x - 7, y - 2, 3.4); P.poly('#b88a5c', [x - 10, y - 4, x - 9, y - 9, x - 7, y - 5]); P.poly('#b88a5c', [x - 7, y - 5, x - 5, y - 9, x - 4, y - 4]); P.R(OUT, x - 9, y - 2, 2, 1); P.R(OUT, x - 6, y - 2, 2, 1); P.R('#8a6040', x - 1, y - 4, 1, 4); P.R('#8a6040', x + 2, y - 4, 1, 4); P.text('Z', x - 14, y - 15, '#b8b0e0'); }
    /* plants in tins, a mop, an umbrella stand */
    for (const x of [140, 306, 524, 912]) { P.R(OUT, x - 5, 173, 11, 10); P.R('#7a4a50', x - 4, 174, 9, 9); for (let q = -2; q <= 2; q++) { P.ln('#2f5a58', x, 174, x + q * 4, 160 + Math.abs(q) * 4, 2); P.R('#4a7a6c', x + q * 4 - 1, 160 + Math.abs(q) * 4, 3, 2); } }
    N.crowd(P, 790, 183, 2, 23, { seed: 3, cols: ['#241a40', '#2c1e48'] }); N.crowd(P, 214, 183, 1, 23, { seed: 5, cols: ['#241a40'] });
    for (const y of [104, 109, 116]) { P.hang('#150e2c', 30, y, 400, y + 2, 12 + y % 7); P.hang('#150e2c', 400, y + 2, 760, y, 10 + y % 5); P.hang('#150e2c', 760, y, w + 30, y, 8 + y % 5); }
    N.board(P, 928, 150, 'QUIET. STREET ASLEEP', '#b8a088', { ink: '#5a2040', post: 23 });
  };

  /* ============ 3: the park, right under the tower ============ */
  const hill3 = (P, w) => {
    S.ridge(P, w, 138, [[20, 1, 3.6], [9, 2, 0.8], [3, 6, 1]], '#2f2c6c', 192, { rim: '#7a68b0', tuft: '#3c387c' }); for (let i = 0; i < 24; i++) { const x = 380 + i * 6; P.R('#ffcf80', x, 140 - i * 0.7 + Math.sin(i * 1.3) * 4, 1, 1); }
    N.row(P, w, 176, '#2a2a68', { min: 22, max: 78, share: 0.4, seed: 29, wMin: 16, wMax: 32 });
  };
  const tower = (P, X) => {
    const c = '#2f8a88', B = 150, H = 13; P.glow('#4ad8c8', X, 90, 110, 0.42, 120); P.glow('#ffb45a', X, 184, 90, 0.4, 40);
    /* the foot: a wide sleeve that leans in */
    P.poly(OUT, [X - 42, 192, X - 26, B - 1, X + 26, B - 1, X + 42, 192]); for (let y = B; y < 192; y++) { const f = (y - B) / 42, a = 25 + f * 15; P.R(lit(c, -0.24), X - a, y, a * 2, 1); P.R(lit(c, 0.05), X - a, y, a * 0.55, 1); P.R(lit(c, 0.35), X - a, y, 1, 1); P.R(lit(c, -0.42), X + a * 0.62, y, a * 0.38, 1); if (y % 4 === 0) { for (let q = -a + 3; q < a - 3; q += 5) P.R(hash(y, Math.round(q)) % 5 < 3 ? '#ffd080' : '#1c4a5c', X + q, y, 3, 2); } }
    /* eight boxes, one on the other, each wider at its top: like bamboo */
    for (let k = 0; k < 8; k++) { const y = B - k * H, a0 = 20, a1 = 27; P.poly(OUT, [X - a0 - 1, y, X - a1 - 2, y - H, X + a1 + 2, y - H, X + a0 + 1, y]);
      for (let q = 0; q < H; q++) { const f = q / (H - 1), a = a0 + (a1 - a0) * f, Y = y - 1 - q, m = 0.24 - f * 0.34; P.R(lit(c, m), X - a, Y, a * 2, 1); P.R(lit(c, m + 0.26), X - a, Y, 3, 1); P.R(lit(c, m - 0.14), X + a * 0.45, Y, a * 0.3, 1); P.R(lit(c, m - 0.32), X + a * 0.72, Y, a * 0.28, 1); }
      for (const q of [3, 6, 9]) { const a = a0 + (a1 - a0) * q / H; for (let s = 0; s < 9; s++) { const x = X - a + 4 + s * (a * 2 - 8) / 9, on = hash(k * 3 + q, s) % 4 > 0; P.R(on ? (s > 6 ? '#d8a868' : '#ffdf9c') : lit(c, -0.45), x, y - 1 - q, 3, 1); } }
      P.R(lit(c, 0.62), X - a1 - 1, y - H, a1 * 2 + 2, 1); P.R(lit(c, 0.2), X - a1, y - H + 1, a1 * 2, 1); P.R(lit(c, -0.5), X - a0, y - 1, a0 * 2, 1); P.R(lit(c, 0.5), X - a1 - 2, y - H - 2, 3, 3); P.R(lit(c, 0.2), X + a1, y - H - 2, 3, 3); P.R(GOLD, X - 2, y - H + 1, 5, 3); P.R('#fff0b8', X - 1, y - H + 1, 2, 1); }
    /* the coin over its door, the crown, the needle */
    P.disc(OUT, X, B + 6, 7); P.disc(GOLD, X, B + 6, 6); P.disc('#8a5a34', X, B + 6, 3.4); P.R('#ffe6a0', X - 1, B + 5, 3, 3); let y = B - 8 * H; for (const [a, h] of [[17, 5], [12, 5], [7, 6]]) { y -= h; P.R(OUT, X - a - 1, y - 1, a * 2 + 2, h + 1); P.R(c, X - a, y, a * 2, h); P.R(lit(c, 0.55), X - a, y, a * 2, 1); P.R(lit(c, -0.35), X + a * 0.5, y + 1, a * 0.5, h - 1); for (let q = -a + 2; q < a - 2; q += 4) P.R('#ffdf9c', X + q, y + 2, 2, 1); }
    P.R(OUT, X - 2, y - 12, 4, 12); P.R('#8ae0d0', X - 1, y - 12, 2, 12); P.R('#d8fff0', X, y - 24, 1, 13); P.glow('#8affe0', X, y - 22, 8, 0.7);
  };
  const under = (P, w) => {
    N.row(P, w, 188, '#2f2a66', { min: 26, max: 54, share: 0.46, seed: 41, wMin: 24, wMax: 40, gx: 6, gy: 7 }); P.R('#33214e', 0, 186, w, 6);
    tower(P, 262); N.neon(P, 60, 118, 'LIFT ASLEEP', '#5ad8f0'); N.neon(P, 440, 112, 'LAST NAP 2026', '#ff8ab0'); sign(P, 610, 96, RED, ['moon', 'bowl'], { full: true, left: true });
  };
  const underLive = (P, x, t, W) => { const X = x + 262; if (X < -40 || X > W + 40) return; for (let k = 0; k < 8; k++) { const f = mod(t / 40 - k, 12); if (f < 3) P.R('rgba(210,255,236,' + (0.5 * (1 - Math.abs(f - 1.5) / 1.5)).toFixed(2) + ')', X - 27, 150 - k * 13 - 12, 54, 2); } };
  const trees3 = (P, w) => { const r = rnd(12); for (let i = 0; i < 13; i++) { const x = i * 64 + 20; if (Math.abs(x - 262) < 60) continue; S.tree(P, x + r(16), 190, 42 + r(18), i % 2 ? '#3a4a70' : '#44406e', { out: false, trunk: '#3a2850', seed: i }); } P.R('#38264f', 0, 178, w, 14); for (let x = 0; x < w; x += 7) P.R('#46305e', x, 177 + (x * 3) % 4, 5, 3); };
  const palm = (P, x, y, h, c) => { for (let q = 0; q < h; q++) { const X = x + Math.sin(q / h * 1.3) * 7; P.R(OUT, X - 2, y - q, 6, 1); P.R(q % 5 ? '#5c445c' : '#3f2e48', X - 1, y - q, 4, 1); P.R('#8a6a78', X - 1, y - q, 1, 1); } const X = x + 7, Y = y - h; for (const [dx, dy, s] of [[-26, 10, -14], [-30, -2, -12], [-18, -14, -8], [2, -18, -4], [20, -13, -9], [30, 0, -13], [25, 12, -14]]) for (const [o, C] of [[1, OUT], [0, c]]) for (let i = 0; i <= 20; i++) { const f = i / 20, a = X + dx * f, b = Y + dy * f + Math.sin(f * Math.PI) * s, l = (1 - Math.abs(f - 0.45)) * 5; P.R(i % 3 || o ? C : lit(C, 0.22), a - o, b - o, 2 + o * 2, l + o * 2); } };
  const park = (P, w) => {
    P.R('#4a3a62', 0, 180, w, 14); P.R('#7a6690', 0, 180, w, 1); P.R('#5c4a76', 0, 181, w, 3); for (let x = 0; x < w; x += 15) P.R('#372a50', x, 184, 1, 8);
    /* a stone rail with vase posts */
    P.R(OUT, 0, 158, w, 6); P.R('#5f5080', 0, 159, w, 4); P.R('#8a7aa8', 0, 159, w, 1); for (let x = 4; x < w; x += 10) { P.R(OUT, x - 1, 163, 6, 18); P.R('#544674', x, 164, 4, 16); P.R('#544674', x - 1, 168, 6, 7); P.R('#7a6a98', x, 165, 1, 14); } for (let x = 0; x < w; x += 100) { P.R(OUT, x - 1, 152, 12, 30); P.R('#5f5080', x, 153, 10, 28); P.R('#8a7aa8', x, 153, 10, 1); P.R('#8a7aa8', x, 153, 1, 28); P.disc(OUT, x + 5, 149, 5); P.disc('#6e5e90', x + 5, 149, 4); P.R('#a090c0', x + 3, 146, 2, 2); }
    P.R('#3a2c56', 0, 178, w, 3);
    palm(P, 70, 180, 66, '#33605c'); palm(P, 384, 180, 72, '#33605c'); palm(P, 830, 180, 66, '#33605c'); for (const x of [212, 540, 716]) N.lamp(P, x, 180, 56, '#ffc880', { r: 26 });
    N.crowd(P, 112, 180, 7, 22, { seed: 16, cols: ['#281c44', '#30204a', '#222248'] }); N.crowd(P, 420, 180, 6, 22, { seed: 26, cols: ['#281c44', '#30204a', '#222248'] }); N.crowd(P, 560, 180, 4, 22, { seed: 36, cols: ['#281c44', '#30204a', '#222248'] });
    N.board(P, 226, 140, 'BEST VIEW. WORST BEDTIME', '#c8b090', { ink: '#7a2438', post: 30 });
    /* a tea cart with a cloth roof; a mat with a family that sat down at noon; a kid asleep on it */
    const q = 884; P.R(OUT, q, 158, 58, 18); P.R('#7a4458', q + 1, 159, 56, 16); P.R('#b07a80', q + 1, 159, 56, 1); P.box('#c8a888', q + 19, 162, 21, 13, OUT); pic(P, 'cup', q + 23, 163, '#7a3448'); for (const a of [12, 46]) { P.disc(OUT, q + a, 176, 6); P.disc('#7a6a98', q + a, 176, 4); P.disc(OUT, q + a, 176, 1.6); } for (const a of [2, 54]) P.R(OUT, q + a, 126, 2, 33); for (let a = 0; a < 5; a++) { P.R(OUT, q + 7 + a * 9, 149, 7, 10); P.R(['#c87a90', '#7ab0a0', '#c8a060', '#9a8ac0', '#c88a6a'][a], q + 8 + a * 9, 151, 5, 8); P.R('#e0d0dc', q + 8 + a * 9, 150, 5, 1); } P.poly(OUT, [q + 28, 108, q + 66, 128, q - 9, 128]); P.poly('#8a4460', [q + 28, 110, q + 63, 127, q - 6, 127]); P.poly('#a88a98', [q + 28, 110, q + 42, 127, q + 14, 127]); P.glow('#ffb45a', q + 28, 142, 34, 0.45);
    const m = 640; P.R(OUT, m, 179, 64, 4); P.R('#a05a68', m + 1, 179, 62, 2); for (const [x, c] of [[m + 10, '#4a3a68'], [m + 25, '#3c3a68']]) { P.oval(OUT, x, 173, 7, 7); P.oval(c, x, 173, 6, 6); P.disc(OUT, x, 163, 4.6); P.disc('#8a6060', x + 1, 164, 3); P.disc('#241830', x - 1, 162, 3); } P.oval(OUT, m + 48, 176, 13, 4); P.oval('#4a7a90', m + 49, 176, 12, 3); P.disc('#241830', m + 37, 175, 3.4); P.text('Z', m + 34, 164, '#b8b0e0'); P.text('Z', m + 40, 157, 'rgba(184,176,224,.6)');
    N.string(P, 212, 126, 384, 118, 12, ['#ffcf7a', '#ff8fa0', '#8ad0c8']);
  };

  return [
    { ground: '#3a2444', foot: '#24142e', sky: N.sky({ stops: [[0, '#080420'], [0.3, '#130a36'], [0.66, '#35185c'], [0.8, '#6e2a68'], [0.92, '#b04a68'], [1, '#e8845e']], n: 180, low: 70, moon: [0.86, 38, 12], seed: 21, fixed: (P, w) => { N.bank(P, w * 0.5, 34, 80, ['#4c2468', '#d06a88'], 2); N.bank(P, w * 0.08, 84, 90, ['#843c70', '#ff9a80'], 5); } }),
      layers: [{ p: 0.03, w: 700, y: 30, h: 162, foot: false, paint: hills1, live: (P, x, t, W, lite) => rise(P, x, t, W, 700, lite ? 5 : 11, 150) }, { p: 0.06, w: 720, y: 30, h: 162, foot: false, paint: flats1 }, { p: 0.1, w: 780, y: 0, h: 192, foot: false, paint: market, live: marketLive }, { p: 0.28, w: 1020, y: 90, h: 102, paint: near1, live: near1Live }] },
    { ground: '#2c2048', foot: '#181030', sky: N.sky({ stops: [[0, '#04051c'], [0.35, '#080c34'], [0.66, '#16185a'], [0.82, '#45268a'], [0.94, '#a83c92'], [1, '#ff7a90']], n: 200, low: 60, seed: 31, fixed: (P, w) => { N.bank(P, w * 0.62, 60, 90, ['#40247a', '#e060a8'], 3); } }),
      layers: [{ p: 0.03, w: 700, y: 0, h: 192, foot: false, paint: far2 }, { p: 0.11, w: 782, y: 0, h: 192, foot: false, paint: alley, live: alleyLive }, { p: 0.29, w: 1040, y: 96, h: 96, paint: street }] },
    { ground: '#4a3a62', foot: '#281c40', sky: N.sky({ stops: [[0, '#030824'], [0.35, '#08123e'], [0.66, '#1a2a70'], [0.8, '#40489a'], [0.91, '#8a68ac'], [1, '#f2a094']], n: 220, low: 80, moon: [0.14, 44, 13], band: '#d0b0ff', seed: 41, fixed: (P, w) => { N.bank(P, w * 0.78, 58, 90, ['#2c3684', '#c08ac8'], 4); N.bank(P, w * 0.3, 96, 80, ['#5c509a', '#f0a8b0'], 8); } }),
      layers: [{ p: 0.03, w: 700, y: 60, h: 132, foot: false, paint: hill3, live: (P, x, t, W, lite) => rise(P, x, t, W, 700, lite ? 7 : 16, 170) }, { p: 0.09, w: 760, y: -10, h: 202, foot: false, paint: under, live: underLive }, { p: 0.16, w: 820, y: 100, h: 92, foot: false, paint: trees3, live: (P, x) => G.vader(x + 520, 184, 1.05) }, { p: 0.28, w: 1000, y: 92, h: 100, paint: park }] }
  ];
};
