/* THE NEW LOOK OF WORLD 14: Mexico, Shad's world (see looks/kit.js) */
window.KV_LOOKS = window.KV_LOOKS || {};
window.KV_LOOKS.w14 = function (K) {
  'use strict';
  const { mix, lit, fade, rnd, S, tiles, hash } = K, OUT = '#1b1220', PI = Math.PI;
  const FIESTA = ['#e8465a', '#f6b83c', '#3f9ad8', '#4ab068', '#f078b0', '#9a62d0', '#f08a3c'];

  /* ============ things of Mexico, for several levels ============ */
  const haze = (P, c, y, h) => { P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = c; P.g.fillRect(0, y, P.w, h); P.g.restore(); };
  /* papel picado: flags of cut tissue paper on a string */
  function papel(P, x0, y0, x1, y1, sag, cols, k0, big) {
    const W = big ? 17 : 13, H = big ? 14 : 11, st = W + 3;
    P.hang('#f4e8d8', x0, y0, x1, y1, sag, st, (x, y, k) => {
      const c = cols[(k + (k0 || 0)) % cols.length], d = lit(c, -0.42), l = lit(c, 0.35), X = Math.round(x - W / 2), q = (k * 5 + (k0 || 0)) % 4;
      P.R(c, X, y + 1, W, H - 3); for (let a = 0; a < W; a += 4) P.R(c, X + a, y + H - 2, 3, 2); P.R(l, X, y + 1, W, 1); P.R(l, X, y + 1, 1, H - 3); P.R(lit(c, -0.18), X + W - 1, y + 2, 1, H - 4);
      const m = X + (W >> 1), n = y + (H >> 1);
      if (q === 0) { P.R(d, m - 1, n - 3, 2, 2); P.R(d, m - 1, n + 1, 2, 2); P.R(d, m - 4, n - 1, 3, 2); P.R(d, m + 1, n - 1, 3, 2); } else if (q === 1) { P.star(d, m, n - 1, 2); P.R(d, X + 2, y + 3, 1, 1); P.R(d, X + W - 3, y + 3, 1, 1); } else if (q === 2) { P.R(d, m - 3, n - 1, 5, 2); P.R(d, m + 1, n - 3, 2, 2); P.R(d, m - 5, n - 2, 2, 1); } else { for (let a = -4; a <= 3; a += 3) { P.R(d, m + a, n - 2, 2, 1); P.R(d, m + a, n + 1, 2, 1); } }
    });
  }
  /* an opuntia: pads and red fruit */
  function nopal(P, x, y, h, c, o) {
    o = o || {}; const r = rnd(Math.round(x) * 7 + h), D = lit(c, -0.55), pads = [];
    const pad = (a, b, R, q) => { pads.push([a, b, R]); if (q > 0) { const n = q > 1 ? 2 : 1 + (r() < 0.6 ? 1 : 0); for (let i = 0; i < n; i++) { const s = n === 1 ? r(-0.5, 0.5) : (i ? 0.75 : -0.75) + r(-0.2, 0.2); pad(a + Math.sin(s) * R * 1.9, b - Math.cos(s) * R * 1.9, R * 0.86, q - 1); } } };
    pad(x, y - h * 0.18, h * 0.2, 2); 
    for (const [a, b, R] of pads) P.oval(D, a, b, R * 0.82 + 1, R * 1.1 + 1);
    for (const [a, b, R] of pads) { P.oval(lit(c, -0.16), a, b, R * 0.82, R * 1.1); P.oval(c, a - R * 0.12, b - R * 0.1, R * 0.66, R * 0.92); P.oval(lit(c, 0.18), a - R * 0.26, b - R * 0.3, R * 0.34, R * 0.5); for (let i = 0; i < R; i++) P.R(lit(c, 0.5), a + r(-0.6, 0.6) * R, b + r(-0.85, 0.85) * R, 1, 1); }
    if (o.fruit !== false) for (const [a, b, R] of pads.slice(2)) { P.R(D, a - 2, b - R * 1.1 - 3, 4, 4); P.R('#d8385a', a - 1, b - R * 1.1 - 3, 3, 3); P.R('#ff9ab0', a - 1, b - R * 1.1 - 3, 1, 1); }
  }
  /* a maguey: a fan of thick blue-green blades */
  function agave(P, x, y, s, c) {
    const D = lit(c, -0.55); const B = [[-1.0, 0.34], [1.0, 0.34], [-0.86, 0.66], [0.86, 0.66], [-0.56, 0.9], [0.56, 0.9], [-0.24, 1.04], [0.24, 1.04], [0, 0.8]];
    for (const [a, b] of B) { const tx = x + a * s, ty = y - b * s, w = s * 0.17; P.poly(D, [x - w - 1, y, tx, ty - 2, x + w + 1, y]); P.poly(a <= 0 ? c : lit(c, -0.18), [x - w, y, tx, ty, x + w, y]); P.ln(lit(c, 0.32), x - w * 0.5, y - 2, tx, ty + 1); P.R('#5a3a3a', tx, ty - 1, 1, 2); }
  }
  /* a saguaro or cardon with arms */
  function column(P, x, y, h, c, o) {
    o = o || {}; const w = o.w || Math.max(6, Math.round(h * 0.16)), D = lit(c, -0.58), one = (a, t, b, ww) => { P.round(D, a - ww / 2 - 1, t - 1, ww + 2, b - t + 1); P.R(D, a - ww / 2 - 1, b - 3, ww + 2, 3); P.R(c, a - ww / 2, t + 2, ww, b - t - 2); P.R(c, a - ww / 2 + 1, t, ww - 2, 2); for (let q = 1; q < ww; q += 2) P.R(q < ww * 0.4 ? lit(c, 0.26) : lit(c, -0.24), a - ww / 2 + q, t + 2, 1, b - t - 2); P.R(lit(c, 0.42), a - ww / 2, t + 3, 1, b - t - 5); for (let q = t + 5; q < b - 2; q += 5) { P.R(lit(c, 0.6), a - ww / 2 + 1, q, 1, 1); P.R(lit(c, 0.3), a + 1, q + 2, 1, 1); } if (o.bloom) { P.R('#fff4d8', a - 2, t - 3, 4, 2); P.R('#ffd35c', a - 1, t - 3, 2, 1); } };
    for (const [s, b, t] of o.arms || [[-1, 0.42, 0.72], [1, 0.52, 0.9]]) { const aw = Math.max(4, Math.round(w * 0.72)), ax = x + s * (w * 0.5 + aw * 0.5 + 4), ay = y - h * b; P.R(D, Math.min(x, ax), ay - aw / 2 - 1, Math.abs(ax - x), aw + 2); P.R(c, Math.min(x, ax), ay - aw / 2, Math.abs(ax - x), aw); P.R(lit(c, 0.3), Math.min(x, ax), ay - aw / 2, Math.abs(ax - x), 1); P.R(lit(c, -0.26), Math.min(x, ax), ay + aw / 2 - 1, Math.abs(ax - x), 1); one(ax, y - h * t, ay + aw / 2, aw); }
    one(x, y - h, y, w);
  }
  /* a town house of coloured stucco: a darker foot, a cornice, stone frames, iron balconies. rows: [[what, what, ...], ...] from the top floor to the street */
  function casa(P, x, y, w, h, wall, foot, rows, o) {
    o = o || {}; const t = y - h, r = rnd(Math.round(x) + 9), n = rows.length, fh = Math.floor((h - 9) / n), tr = o.trim || '#f8ecd4', lt = o.lit;
    P.R(OUT, x - 1, t - 1, w + 2, h + 1); P.R(wall, x, t, w, h); P.R(lit(wall, 0.22), x, t, 2, h); P.R(lit(wall, -0.16), x + w - Math.round(w * 0.14), t, Math.round(w * 0.14), h); P.R(lit(wall, -0.3), x + w - 1, t, 1, h);
    for (let i = 0; i < w * h / 130; i++) P.R(lit(wall, r() < 0.5 ? 0.1 : -0.08), x + 2 + r(w - 8), t + 8 + r(h - 14), 2 + r(5), 1);
    P.R(OUT, x - 3, t - 3, w + 6, 8); P.R(tr, x - 2, t - 2, w + 4, 6); P.R(lit(tr, 0.5), x - 2, t - 2, w + 4, 1); P.R(lit(tr, -0.24), x - 2, t + 2, w + 4, 2); for (let q = 1; q < w; q += 5) P.R(lit(tr, -0.36), x + q, t + 2, 2, 2);
    P.R('rgba(40,16,50,.22)', x, t + 5, w, 3);
    const fy = y - Math.round(fh * 0.3); P.R(foot, x, fy, w, y - fy); P.R(lit(foot, 0.3), x, fy, w, 1); P.R(lit(foot, -0.2), x + w - Math.round(w * 0.14), fy + 1, Math.round(w * 0.14), y - fy - 1); P.R(lit(foot, -0.35), x, y - 2, w, 2);
    rows.forEach((row, k) => {
      const b = t + 9 + (k + 1) * fh, cw = w / row.length; if (k < n - 1) { P.R(lit(wall, -0.22), x, b - 1, w, 1); P.R(tr, x, b - 3, w, 2); }
      row.forEach((it, j) => {
        const cx = Math.round(x + cw * (j + 0.5)), ww = Math.min(14, Math.round(cw * 0.5)), wh = Math.round(fh * 0.56), wy = b - wh - Math.round(fh * 0.2);
        const glass = lt && (j * 3 + k * 5 + x) % 4 !== 0;
        if (it === 'w' || it === 'b') { const T = it === 'b' ? wy : wy - 1, H = it === 'b' ? b - 4 - wy : wh; P.R(OUT, cx - ww / 2 - 3, T - 4, ww + 6, H + 6); P.R(tr, cx - ww / 2 - 2, T - 3, ww + 4, H + 4); P.R(lit(tr, 0.5), cx - ww / 2 - 3, T - 5, ww + 6, 2); P.fadeV(cx - ww / 2, T, ww, H, glass ? ['#ffe9a8', '#ffb45c'] : ['#a8d8f0', '#3f6a9a'], 4); P.R(o.shut || '#7a4a3a', cx - 1, T, 2, H); for (let q = T + 4; q < T + H; q += 5) P.R(o.shut || '#7a4a3a', cx - ww / 2, q, ww, 1); if (glass) P.glow('#ffb45c', cx, T + H / 2, ww * 1.4, 0.35);
          if (it === 'b') { P.R(OUT, cx - ww / 2 - 6, b - 5, ww + 12, 4); P.R(lit(tr, -0.1), cx - ww / 2 - 5, b - 4, ww + 10, 2); for (let q = -ww / 2 - 5; q < ww / 2 + 5; q += 2) P.R('#2a2440', cx + q, b - 12, 1, 8); P.R('#2a2440', cx - ww / 2 - 6, b - 13, ww + 12, 1); for (let q = -ww / 2 - 4; q < ww / 2 + 3; q += 4) { P.R('#3f8a4a', cx + q, b - 15, 3, 3); P.R((o.bloom || ['#ff5a8a', '#ffd35c'])[(q & 7) >> 2], cx + q, b - 16, 2, 2); } }
          else for (let q = -ww / 2 + 1; q < ww / 2; q += 3) P.R('rgba(30,18,50,.55)', cx + q, T, 1, H); }
        if (it === 'd') { const dh = Math.round(fh * 0.72), dw = Math.min(18, Math.round(cw * 0.62)), dc = o.door || '#7a3f2a'; P.R(OUT, cx - dw / 2 - 3, b - dh - 3, dw + 6, dh + 3); P.oval(OUT, cx, b - dh, dw / 2 + 3, 6); P.R(tr, cx - dw / 2 - 2, b - dh, dw + 4, dh); P.oval(tr, cx, b - dh, dw / 2 + 2, 5); P.R(dc, cx - dw / 2, b - dh + 1, dw, dh - 1); P.oval(dc, cx, b - dh + 1, dw / 2, 4); P.R(lit(dc, -0.4), cx, b - dh, 1, dh); for (let q = 4; q < dh - 4; q += 6) { P.R(lit(dc, 0.25), cx - dw / 2 + 2, b - dh + q, dw / 2 - 3, 1); P.R(lit(dc, 0.18), cx + 2, b - dh + q, dw / 2 - 3, 1); } P.R('#ffd35c', cx - 3, b - dh / 2, 2, 2); P.R('#ffd35c', cx + 2, b - dh / 2, 2, 2); }
        if (it === 's') { const sh = Math.round(fh * 0.62), sw = Math.round(cw * 0.8), a = o.awn || ['#e8465a', '#fff4e0']; P.R(OUT, cx - sw / 2 - 1, b - sh - 1, sw + 2, sh + 1); P.fadeV(cx - sw / 2, b - sh, sw, sh, lt ? ['#ffe09a', '#e88a4a'] : ['#4a3450', '#7a4a4a'], 5); const g = [['#f08a3c', '#ffd35c'], ['#e8465a', '#ffb0a0'], ['#4ab068', '#c0f090']]; for (let q = 0; q < 2; q++) for (let u = 2; u < sw - 4; u += 6) { const [m, l] = g[((u / 6 | 0) + q) % 3]; P.R(m, cx - sw / 2 + u, b - 6 - q * 9, 5, 4); P.R(l, cx - sw / 2 + u, b - 6 - q * 9, 2, 1); } P.R('#8a5a3a', cx - sw / 2, b - 11, sw, 1); P.R('#8a5a3a', cx - sw / 2, b - 2, sw, 2); awning(P, cx - sw / 2 - 3, b - sh - 5, sw + 6, 9, a); }
        if (it === 'n') { P.R(OUT, cx - 7, wy, 14, wh); P.R(lit(wall, -0.3), cx - 6, wy + 1, 12, wh - 1); P.oval(lit(wall, -0.3), cx, wy + 1, 6, 5); P.R('#fff4e0', cx - 2, wy + 5, 4, wh - 7); P.R('#3f7ac0', cx - 3, wy + 9, 6, wh - 11); P.disc('#e8b48a', cx, wy + 4, 2); }
      });
    });
    if (o.top === 'tank') { P.R(OUT, x + w - 23, t - 19, 15, 17); P.R('#3a3a4a', x + w - 22, t - 18, 13, 15); P.R('#6a6a80', x + w - 22, t - 18, 2, 15); P.R('#5a5a70', x + w - 22, t - 13, 13, 1); P.R('#5a5a70', x + w - 22, t - 8, 13, 1); P.R('#4a4a5c', x + w - 18, t - 20, 5, 2); P.R('#c8b8a8', x + w - 10, t - 12, 1, 10); }   /* the black water tank of every roof in the city */
    if (o.top === 'wash') { P.R('#8a7a70', x + 5, t - 17, 1, 15); P.R('#8a7a70', x + w - 7, t - 17, 1, 15); P.hang('#efe6e0', x + 5, t - 16, x + w - 7, t - 16, 3, 8, (a, b, k) => { const c = ['#ffffff', '#ff8ab0', '#8ad0f0', '#ffe08a'][k % 4]; P.R(c, a - 3, b, 6, 7 + (k % 2) * 2); P.R(lit(c, -0.2), a + 2, b, 1, 7 + (k % 2) * 2); }); }
    if (o.top === 'pots') for (let q = 6; q < w - 6; q += 11) { P.R('#b85a34', x + q, t - 7, 6, 5); P.R('#e89060', x + q, t - 7, 6, 1); P.disc('#3f8a4a', x + q + 3, t - 10, 4); P.R(['#ff5a8a', '#ffd35c', '#ffffff'][(q / 11 | 0) % 3], x + q + 1, t - 13, 2, 2); P.R(['#ff5a8a', '#ffd35c', '#ffffff'][(q / 11 | 0) % 3], x + q + 4, t - 11, 2, 2); }
    if (o.vine) { const c = o.vine; for (let i = 0; i < 46; i++) { const a = r(), b = r(); const X = x + w - 2 - a * a * w * 0.6, Y = t + 2 + b * h * 0.6 * (1 - a * 0.6); P.disc(i % 3 ? lit(c, -0.24) : '#3f7a44', X, Y, 3); P.R(i % 3 ? c : '#5aa050', X - 2, Y - 2, 3, 2); P.R(lit(c, 0.4), X - 1, Y - 2, 1, 1); } }   /* a bougainvillea over the corner */
  }
  function awning(P, x, y, w, h, cols) { const n = Math.max(3, Math.round(w / 7)), sw = w / n; P.R(OUT, x - 1, y - 1, w + 2, h); for (let i = 0; i < n; i++) { const c = cols[i % cols.length], a = Math.round(x + i * sw), b = Math.round(x + (i + 1) * sw); P.R(c, a, y, b - a, h - 1); P.R(lit(c, 0.35), a, y, b - a, 1); P.R(lit(c, -0.2), a, y + h - 3, b - a, 2); P.R(OUT, a, y + h - 1, b - a, 3); P.R(c, a, y + h - 1, b - a, 2); P.R(c, a + 1, y + h + 1, b - a - 2, 1); } }
  /* Popocatepetl, a thin plume over it, and Iztaccihuatl, the sleeping woman: the two volcanoes that look down on the city */
  function twoVolcanoes(P, x, y, s, c, snow, o) {
    o = o || {}; const D = lit(c, -0.14), L = lit(c, 0.14), q = (a) => a.map((v, i) => (i % 2 ? y - v * s : x + v * s));
    P.poly(c, q([-150, 0, -124, 14, -96, 32, -72, 52, -52, 74, -40, 86, -32, 88, -24, 86, -10, 70, 10, 48, 34, 28, 62, 12, 92, 0])); P.poly(D, q([-24, 86, -10, 70, 10, 48, 34, 28, 62, 12, 92, 0, 16, 0, -6, 30, -20, 60]));
    P.poly(L, q([-150, 0, -124, 14, -96, 32, -72, 52, -52, 74, -44, 82, -56, 60, -84, 30, -110, 0]));
    P.poly(snow, q([-52, 74, -40, 86, -32, 88, -24, 86, -10, 70, -16, 62, -22, 68, -27, 56, -33, 66, -40, 54, -45, 64, -58, 60])); P.poly(mix(snow, c, 0.4), q([-24, 86, -10, 70, -16, 62, -21, 68, -24, 62, -26, 74]));
    P.R(D, x - 38 * s, y - 87 * s, 12 * s, 2);
    P.poly(c, q([70, 0, 104, 18, 128, 38, 142, 52, 156, 48, 168, 56, 182, 66, 196, 62, 210, 50, 224, 52, 240, 40, 262, 22, 296, 0])); P.poly(D, q([182, 66, 196, 62, 210, 50, 224, 52, 240, 40, 262, 22, 296, 0, 230, 0, 210, 30, 192, 46]));
    P.poly(snow, q([136, 46, 142, 52, 156, 48, 168, 56, 182, 66, 196, 62, 210, 50, 224, 52, 232, 46, 220, 40, 208, 42, 198, 50, 186, 44, 176, 50, 164, 42, 152, 40, 144, 44])); P.poly(mix(snow, c, 0.4), q([182, 66, 196, 62, 210, 50, 224, 52, 232, 46, 220, 42, 208, 46, 196, 54]));
    if (o.smoke) for (const [a, b, R] of [[-30, 96, 7], [-24, 104, 9], [-12, 111, 11], [4, 116, 12], [22, 119, 11], [40, 121, 9]]) { P.oval(o.smoke, x + a * s, y - b * s, R * s, R * s * 0.62); P.oval(lit(o.smoke, 0.35), x + (a - 2) * s, y - (b + 1.5) * s, R * s * 0.7, R * s * 0.38); }
  }
  /* an old Mexican church: red volcanic stone, a carved pale front between two bell towers, a tiled dome */
  function church(P, x, y, s, o) {
    o = o || {}; const W = o.wall || '#b05a48', C = o.stone || '#ecd8b4', D = lit(C, -0.3), lt = o.lit, q = (v) => Math.round(v * s), glass = lt ? '#ffd47a' : '#4a3450', dome = o.dome || '#3f7ac0';
    /* the dome behind */
    const dx = x + q(118), dy = y - q(72); P.R(OUT, dx - q(17) - 1, dy, q(34) + 2, q(20)); P.R(C, dx - q(17), dy, q(34), q(20)); for (let k = -12; k <= 12; k += 8) { P.R(glass, dx + q(k) - 2, dy + 5, 4, q(11)); } P.oval(OUT, dx, dy, q(19) + 1, q(20) + 1); P.oval(dome, dx, dy, q(19), q(20)); P.R(C, dx - q(20), dy - 1, q(40), 3); P.oval(lit(dome, 0.3), dx - q(6), dy - q(6), q(6), q(11)); for (const k of [-0.6, 0, 0.6]) for (let a = 0; a < q(18); a += 3) P.R('#ffd35c', dx + k * q(19) * Math.cos(a / q(20) * 1.4), dy - a, 1, 2); P.R(C, dx - 3, dy - q(20) - 6, 6, 7); P.R('#ffd98a', dx, dy - q(20) - 12, 1, 6); P.R('#ffd98a', dx - 1, dy - q(20) - 10, 3, 1);
    P.R(OUT, x + q(30), y - q(66), q(110), q(66)); P.R(W, x + q(30) + 1, y - q(66) + 1, q(110) - 2, q(66) - 1); P.R(C, x + q(30), y - q(66), q(110), 3); P.R(lit(W, -0.2), x + q(126), y - q(64), q(13), q(64)); for (const k of [104, 122]) { P.R(OUT, x + q(k) - 4, y - q(46), 9, q(20)); P.R(C, x + q(k) - 3, y - q(46) + 1, 7, q(20) - 2); P.R(glass, x + q(k) - 1, y - q(46) + 2, 3, q(20) - 4); }
    for (let i = 0; i < 40; i++) P.R(lit(W, i % 2 ? 0.14 : -0.14), x + q(92) + (i * 37) % q(44), y - 6 - (i * 23) % q(56), 4, 1);
    const tower = (a) => {
      const w = q(26), X = x + q(a); P.R(OUT, X - 1, y - q(84), w + 2, q(84)); P.R(W, X, y - q(84), w, q(84)); P.R(lit(W, 0.2), X, y - q(84), 2, q(84)); P.R(lit(W, -0.24), X + w - q(6), y - q(84), q(6), q(84)); for (let i = 0; i < 26; i++) P.R(lit(W, i % 2 ? 0.14 : -0.14), X + 2 + (i * 11) % (w - 8), y - 4 - (i * 17) % q(78), 4, 1);
      for (const [b, hh, k] of [[84, 34, 0], [122, 26, 3]]) { const ww = w - q(k * 2), xx = X + q(k); P.R(OUT, xx - 3, y - q(b) - 4, ww + 6, 6); P.R(C, xx - 2, y - q(b) - 3, ww + 4, 4); P.R(lit(C, 0.5), xx - 2, y - q(b) - 3, ww + 4, 1); P.R(OUT, xx - 1, y - q(b + hh), ww + 2, q(hh) - 3); P.R(C, xx, y - q(b + hh), ww, q(hh) - 3); P.R(lit(C, 0.4), xx, y - q(b + hh), 1, q(hh) - 3); P.R(D, xx + ww - 3, y - q(b + hh), 3, q(hh) - 3); const m = xx + (ww >> 1), r = Math.max(3, Math.round(ww * 0.2)); P.R(lt ? '#ffb45c' : '#4a3044', m - r, y - q(b + hh * 0.62), r * 2, q(hh * 0.62) - 5); P.oval(lt ? '#ffb45c' : '#4a3044', m, y - q(b + hh * 0.62), r, r); P.R('#e8b04a', m - 2, y - q(b + hh * 0.5), 4, 4); P.R('#e8b04a', m - 3, y - q(b + hh * 0.5) + 4, 6, 1); for (const e of [2, ww - 4]) P.R(D, xx + e, y - q(b + hh) + 3, 1, q(hh) - 7); if (lt) P.glow('#ffb45c', m, y - q(b + hh * 0.4), 18, 0.5); }
      const X2 = X + w / 2, Y2 = y - q(148); P.R(OUT, X + q(3) - 2, Y2 - 1, w - q(6) + 4, 4); P.R(C, X + q(3) - 1, Y2, w - q(6) + 2, 2); P.clip(X - 6, Y2 - 40, w + 12, 40, () => { P.oval(OUT, X2, Y2, q(10) + 1, q(12) + 1); P.oval(dome, X2, Y2, q(10), q(12)); P.oval(lit(dome, 0.35), X2 - q(3), Y2 - q(4), q(3), q(6)); }); P.R('#ffd35c', X2 - 1, Y2 - q(12) - 4, 2, 4); P.R('#ffd98a', X2, Y2 - q(12) - 9, 1, 6); P.R('#ffd98a', X2 - 1, Y2 - q(12) - 7, 3, 1);
      P.R(OUT, X + w / 2 - 4, y - q(60), 9, q(16)); P.R(C, X + w / 2 - 3, y - q(60) + 1, 7, q(16) - 2); P.R(glass, X + w / 2 - 1, y - q(60) + 3, 3, q(16) - 6);
    };
    tower(0); tower(66);
    /* the carved front */
    const fx = x + q(26), fw = q(40); P.R(OUT, fx - 1, y - q(88), fw + 2, q(88)); P.R(C, fx, y - q(87), fw, q(87)); P.clip(fx - 2, y - q(110), fw + 4, q(24), () => { P.oval(OUT, fx + fw / 2, y - q(86), fw / 2 + 1, q(16) + 1); P.oval(C, fx + fw / 2, y - q(86), fw / 2, q(16)); }); P.disc(OUT, fx + fw / 2, y - q(88), q(6)); P.disc(lt ? '#ffd47a' : '#7ac0e8', fx + fw / 2, y - q(88), q(6) - 1); P.R(C, fx + fw / 2, y - q(94), 1, q(12)); P.R(C, fx + fw / 2 - q(6), y - q(88), q(12), 1);
    for (const b of [76, 46]) { P.R(D, fx, y - q(b), fw, 1); P.R(lit(C, 0.5), fx, y - q(b) - 2, fw, 2); } for (const k of [3, 11, 27, 35]) { P.R(D, fx + q(k) + 2, y - q(74), 1, q(72)); P.R(lit(C, 0.4), fx + q(k), y - q(74), 1, q(72)); for (let b = 6; b < 70; b += 7) P.R(D, fx + q(k), y - q(b), 2, 1); } for (const k of [7, 31]) for (const b of [62, 26]) { P.R(D, fx + q(k) - 1, y - q(b), 4, q(12)); P.R('#fff6e0', fx + q(k), y - q(b) + 2, 2, q(9)); }
    P.R(OUT, fx + fw / 2 - q(5) - 1, y - q(68), q(10) + 2, q(16)); P.R(glass, fx + fw / 2 - q(5), y - q(68) + 1, q(10), q(16) - 2); P.R(C, fx + fw / 2, y - q(68), 1, q(16)); const dw = q(8); P.R(OUT, fx + fw / 2 - dw - 1, y - q(30), dw * 2 + 2, q(30)); P.oval(OUT, fx + fw / 2, y - q(30), dw + 1, dw); P.R('#7a3f2a', fx + fw / 2 - dw, y - q(30) + 1, dw * 2, q(30)); P.oval('#7a3f2a', fx + fw / 2, y - q(30) + 1, dw, dw - 1); P.R('#3a1c1c', fx + fw / 2, y - q(34), 1, q(34)); for (let b = 5; b < q(30); b += 6) for (const e of [-0.7, -0.3, 0.3, 0.7]) P.R('#e8b04a', fx + fw / 2 + e * dw, y - b, 1, 1); if (lt) P.glow('#ffb45c', fx + fw / 2, y - q(24), 40, 0.5);
  }
  function jacaranda(P, x, y, h, seed) { S.tree(P, x, y, h, '#9a7ad8', { seed: seed || 2, out: '#4a3478', trunk: '#6a4a42' }); const r = rnd(x + 4); for (let i = 0; i < 26; i++) { const c = ['#b898f0', '#d8c0ff', '#8a68cc'][i % 3]; P.R(c, x + r(-0.42, 0.42) * h, y - 2 + r(4), 2, 1); } }

  /* ======================= 14-1 THE MARKET: late morning, the city is awake ======================= */
  function marketSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#1f62b8'], [0.55, '#3390dc'], [0.78, '#74c4f0'], [0.92, '#cfeef4'], [1, '#fff0cc']], 42);
    S.sun(P, Math.round(w * 0.64), 50, 12, '#fff0b0');
  }
  function marketFar(P, w) {
    const C = ['#a4c8e8', '#d4e8f6', '#f6fbff']; S.cloud(P, 60, 74, 34, C, 3); S.cloud(P, 330, 52, 44, C, 5); S.cloud(P, 610, 88, 38, C, 8); S.cloud(P, 180, -60, 60, C, 2); S.cloud(P, 520, -130, 70, C, 6); S.cloud(P, 380, -230, 46, C, 9);
    twoVolcanoes(P, 230, 146, 0.86, '#8fb0dc', '#f6faff', { smoke: '#d4e2f2' });
    S.ridge(P, w, 138, [[5, 2, 0], [3, 5, 1]], '#9cc0dc', 192, { rim: '#b8d6e8', fade: '#c8dcd8' });
  }
  function marketTown(P, w) {
    S.skyline(P, w, 156, 14, 52, '#a4b4d4', { rim: '#ccdcee', seed: 14, lit: '#dcecfa', how: 0.35 });
    P.R('#94a6c8', 402, 66, 14, 90); P.R('#94a6c8', 398, 92, 22, 64); P.R('#c4d2ea', 398, 92, 1, 64); P.R('#c4d2ea', 402, 66, 1, 26); P.R('#94a6c8', 408, 44, 2, 22); for (let y = 72; y < 152; y += 5) P.R('#dcecfa', 404, y, 10, 1);   /* a slim old tower downtown */
    for (const [x, s] of [[120, 0.5], [600, 0.42]]) church(P, x, 156, s, { wall: '#c8909a', stone: '#e8dcdc', dome: '#8aa8d8' });
    for (let i = 0; i < 22; i++) S.tree(P, i * 32 + (i * 17) % 13, 164, 22 + (i * 7) % 12, ['#7ab088', '#a898d8', '#8abc84'][i % 3], { out: '#6a90a0', trunk: '#8a8890', seed: i + 1 });
    P.R('#a8b8b8', 0, 160, w, 40); haze(P, 'rgba(196,220,240,.42)', 0, 200);
  }
  function marketHouses(P, w) {
    const T = 178, red = ['#e8465a', '#fff4e0'], grn = ['#3f9a68', '#fff4e0'], yel = ['#f6b83c', '#fff4e0'];
    P.R('#b8a4a0', 0, T, w, 22); 
    casa(P, 8, T, 74, 88, '#f078a0', '#a83868', [['b', 'b'], ['w', 'd']], { top: 'tank', shut: '#8a3a5a' });
    casa(P, 86, T, 62, 104, '#f8c848', '#c86a2c', [['w', 'w'], ['b', 'b'], ['s']], { awn: grn, top: 'pots', vine: '#e8488a' });
    church(P, 162, T, 0.9, {});
    jacaranda(P, 316, T, 76, 3);
    casa(P, 346, T, 86, 82, '#4aa8dc', '#2a5a9a', [['b', 'w', 'b'], ['s', 'd']], { awn: red, top: 'wash', shut: '#2a4a7a' });
    casa(P, 436, T, 58, 98, '#f08048', '#a03c30', [['w', 'w'], ['b', 'b'], ['d', 'w']], { door: '#2f7a68', top: 'tank' });
    casa(P, 498, T, 78, 78, '#f4ecd8', '#3f7ac0', [['b', 'n', 'b'], ['w', 'd', 'w']], { door: '#3f7ac0', trim: '#ffe0a0', top: 'pots', vine: '#d858c0' });
    jacaranda(P, 606, T, 84, 7);
    /* the arcade on the square */
    { const x = 640, W = 150, t = T - 84; P.R(OUT, x - 1, t - 1, W + 2, 86); P.R('#b8484a', x, t, W, 84); P.R('#f0dcb4', x - 2, t - 2, W + 4, 5); P.R('#fff4dc', x - 2, t - 2, W + 4, 1); P.R('#c8a47c', x - 2, t + 2, W + 4, 1); P.R('#8a343c', x + W - 14, t + 3, 14, 81);
      for (let k = 0; k < 6; k++) { const a = x + 6 + k * 24; P.R(OUT, a - 1, t + 11, 18, 22); P.R('#f0dcb4', a, t + 12, 16, 20); P.fadeV(a + 3, t + 14, 10, 18, ['#a8d8f0', '#3f6a9a'], 4); P.R('#7a4a3a', a + 7, t + 14, 1, 18); P.R('#2a2440', a - 2, t + 26, 20, 1); for (let q = 0; q < 20; q += 2) P.R('#2a2440', a - 2 + q, t + 27, 1, 6); P.R('#f0dcb4', a - 3, t + 33, 22, 2); }
      P.R('#f0dcb4', x, t + 39, W, 3); P.R('#c8a47c', x, t + 42, W, 1);
      for (let k = 0; k < 5; k++) { const a = x + 3 + k * 30; P.R('#f0dcb4', a - 3, t + 43, 30, 41); P.R('#3f2a44', a + 2, t + 58, 20, 26); P.oval('#3f2a44', a + 12, t + 58, 10, 11); P.R('#5a3850', a + 2, t + 58, 3, 26); P.R('#c8a47c', a + 24, t + 58, 2, 26); P.R('#fff4dc', a - 3, t + 54, 5, 2); P.R('#ffcf7a', a + 9, t + 60, 6, 4); P.glow('#ffb45c', a + 12, t + 62, 12, 0.5); P.R(FIESTA[k], a + 5, t + 74, 14, 10); P.R(lit(FIESTA[k], 0.4), a + 5, t + 74, 14, 1); }
      P.R('#efe0c0', x + 64, t - 12, 22, 11); P.poly('#efe0c0', [x + 62, t - 11, x + 75, t - 19, x + 88, t - 11]); P.disc('#fffaf0', x + 75, t - 7, 4); P.R(OUT, x + 75, t - 10, 1, 4); P.R(OUT, x + 75, t - 7, 3, 1); }
    casa(P, 800, T, 66, 106, '#58b878', '#2a6a58', [['w', 'w'], ['b', 'b'], ['s']], { awn: yel, top: 'wash', door: '#a83c3c' });
    casa(P, 870, T, 60, 84, '#a874d0', '#5a3a8a', [['b', 'b'], ['d', 'w']], { door: '#e0a03c', top: 'pots', trim: '#ffe8c8' });
    const F = FIESTA; papel(P, 84, 88, 170, 70, 10, F, 0); papel(P, 340, 96, 270, 72, 8, F, 3); papel(P, 494, 92, 440, 84, 6, F, 1); papel(P, 576, 102, 640, 96, 8, F, 2); papel(P, 788, 98, 868, 78, 9, F, 5);
    haze(P, 'rgba(178,212,238,.25)', -40, 240);
  }
  /* what the stalls sell; x, y: the counter's left end and top, w: how long it is */
  const GOODS = {
    fruit(P, x, y, w) { const F = [['#f08a2c', '#ffc46a'], ['#d8d04a', '#fff49a'], ['#e8465a', '#ff9a90'], ['#6ab04a', '#b8e880'], ['#f6b83c', '#ffe48a']]; for (let i = 0; i < 5; i++) { const a = x + 3 + i * ((w - 6) / 5), n = 4; for (let r = 0; r < n - 1; r++) for (let q = 0; q < n - r; q++) { P.disc(lit(F[i][0], -0.4), a + 2 + q * 4 + r * 2, y - 2 - r * 3, 2); P.disc(F[i][0], a + 2 + q * 4 + r * 2, y - 2 - r * 3, 2); P.R(F[i][1], a + 1 + q * 4 + r * 2, y - 4 - r * 3, 2, 1); } } for (let k = 0; k < 3; k++) { const a = x + 12 + k * 26; P.ln('#8a6a3a', a, y - 34, a, y - 28); for (let q = -2; q <= 2; q++) P.ln('#f6d43c', a, y - 28, a + q * 2, y - 21, 2); } },
    flowers(P, x, y, w) { const C = ['#ff9a1c', '#ffffff', '#e8465a', '#ff8ac0', '#ffd35c', '#c078e8']; for (let i = 0; i < 6; i++) { const a = x + 2 + i * ((w - 2) / 6), r = rnd(i * 9 + 3); P.R('#3f7a44', a + 1, y - 12, 9, 6); for (let q = 0; q < 11; q++) { const X = a + r(11), Y = y - 10 - r(9); P.disc(lit(C[i], -0.3), X, Y + 1, 2); P.disc(C[i], X, Y, 2); P.R(lit(C[i], 0.5), X - 1, Y - 1, 1, 1); } P.R(OUT, a, y - 7, 11, 7); P.R(i % 2 ? '#3f8ad0' : '#c8ccd8', a + 1, y - 6, 9, 6); P.R('#ffffff', a + 1, y - 6, 9, 1); } },
    jars(P, x, y, w) { const C = [['#c8203c', '#f0607a'], ['#f8f0e0', '#ffffff'], ['#a8d04a', '#dcf49a'], ['#f08a2c', '#ffc46a'], ['#8a3a6a', '#c878a8']]; for (let i = 0; i < 5; i++) { const a = x + 3 + i * ((w - 4) / 5); P.R(OUT, a - 1, y - 17, 14, 17); P.R('#d8f0f4', a, y - 16, 12, 16); P.R(C[i][0], a + 1, y - 12, 10, 11); P.R(C[i][1], a + 1, y - 12, 2, 11); P.R(C[i][1], a + 1, y - 12, 10, 1); P.R('#ffffff', a + 3, y - 15, 1, 12); P.R('#b8a090', a - 1, y - 18, 14, 2); P.R('#f0e8d8', a + 8, y - 24, 1, 10); } },
    pots(P, x, y, w) { const C = ['#3f6ac0', '#c8643c', '#f4f0e8', '#3f8a6a', '#e0a03c']; for (let i = 0; i < 5; i++) { const a = x + 8 + i * ((w - 6) / 5), c = C[i], d = i % 2 ? '#ffe6a0' : i === 2 ? '#3f6ac0' : '#ffffff'; if (i % 2) { P.oval(OUT, a, y - 7, 8, 8); P.oval(c, a, y - 7, 7, 7); P.oval(lit(c, 0.3), a - 2, y - 9, 3, 3); P.R(OUT, a - 4, y - 17, 8, 4); P.R(c, a - 3, y - 16, 6, 3); P.R(d, a - 6, y - 8, 12, 1); for (let q = -5; q < 6; q += 3) P.R(d, a + q, y - 6, 1, 2); } else { P.disc(OUT, a, y - 9, 9); P.disc(c, a, y - 9, 8); P.disc(d, a, y - 9, 6); P.disc(c, a, y - 9, 5); P.star(d, a, y - 9, 2); P.R('#ffd35c', a, y - 9, 1, 1); } } },
    cloth(P, x, y, w) { const Q = [['#e8465a', '#ffd35c', '#3f8ad0'], ['#3f8a6a', '#fff0d0', '#e8465a'], ['#f078b0', '#ffffff', '#9a62d0'], ['#f08a3c', '#3f3a6a', '#ffe6a0']]; for (let i = 0; i < 4; i++) { const a = x + 2 + i * ((w - 2) / 4), W = Math.floor((w - 10) / 4); P.R(OUT, a - 1, y - 38, W + 2, 34); for (let q = 0; q < 32; q++) { const c = Q[i][[0, 0, 0, 1, 2, 2, 1, 0][q % 8]]; P.R(c, a, y - 37 + q, W, 1); } for (let q = 1; q < W; q += 4) for (let u = 0; u < 4; u++) P.R(Q[i][1], a + q, y - 34 + u * 8, 2, 2); P.R('rgba(255,255,255,.25)', a, y - 37, 1, 32); P.R('rgba(20,8,30,.25)', a + W - 2, y - 37, 2, 32); for (let q = 0; q < W; q += 2) P.R(Q[i][1], a + q, y - 5, 1, 2); } },
    chile(P, x, y, w) { const C = [['#a8242c', '#e8604a'], ['#5a2420', '#9a4a34'], ['#e8a03c', '#ffd98a'], ['#6a3a1c', '#a86a3c'], ['#d8c89a', '#fff4d0']]; for (let i = 0; i < 5; i++) { const a = x + 1 + i * ((w - 1) / 5), W = w / 5 - 2; P.oval(lit(C[i][0], -0.3), a + W / 2, y - 6, W / 2, 7); P.oval(C[i][0], a + W / 2, y - 7, W / 2 - 1, 6); P.R(C[i][1], a + W / 2 - 3, y - 11, 4, 1); P.R(C[i][1], a + W / 2 - 5, y - 9, 3, 1); P.R(OUT, a - 1, y - 6, W + 2, 7); P.R('#c8a878', a, y - 5, W, 6); P.R('#efd8a8', a, y - 6, W, 2); P.R('#a88858', a + W - 2, y - 4, 2, 5); } for (let k = 0; k < 4; k++) { const a = x + 9 + k * (w / 4.3); for (let q = 0; q < 6; q++) { P.R('#c8242c', a - 2 + (q % 2) * 3, y - 38 + q * 3, 2, 4); P.R('#ff7a5a', a - 2 + (q % 2) * 3, y - 38 + q * 3, 1, 1); } } }
  };
  function stall(P, x, y, w, cols, goods, o) {   /* two poles, a cloth roof in the pink of the street markets, a counter */
    o = o || {}; const cy = y - 24, t = y - (o.h || 66), cl = o.cloth || '#8a5a3a';
    P.R('rgba(20,10,40,.28)', x + 2, y - 2, w - 2, 4); P.fadeV(x + 3, t + 8, w - 6, cy - t - 8, ['#5a3a5c', '#8a5a68'], 5);
    GOODS[goods](P, x + 5, cy, w - 10);
    for (const a of [x + 1, x + w - 4]) { P.R(OUT, a - 1, t + 4, 5, y - t - 4); P.R('#c88a50', a, t + 4, 3, y - t - 4); P.R('#ffd09a', a, t + 4, 1, y - t - 4); }
    P.R(OUT, x - 1, cy, w + 2, y - cy); P.R(cl, x, cy + 1, w, y - cy - 1); P.R('#e0a868', x - 1, cy, w + 2, 3); P.R('#ffdca8', x - 1, cy, w + 2, 1); if (o.sign) { P.R(lit(cl, -0.3), x + w / 2 - o.sign.length * 3 - 3, cy + 7, o.sign.length * 6 + 5, 11); P.big(o.sign, x + w / 2 - o.sign.length * 3, cy + 9, '#ffe9b0'); } else for (let q = 0; q < w - 4; q += 8) { const c = FIESTA[(q / 8 + (o.k || 0)) % 7]; P.poly(c, [x + 2 + q, cy + 4, x + 10 + q, cy + 4, x + 6 + q, cy + 11]); P.R(lit(c, 0.4), x + 2 + q, cy + 4, 7, 1); } P.R(lit(cl, -0.3), x, y - 3, w, 3);
    awning(P, x - 5, t, w + 10, 13, cols);
    P.poly(OUT, [x - 6, t + 1, x + 4, t - 9, x + w - 4, t - 9, x + w + 6, t + 1]); const n = Math.max(3, Math.round((w + 10) / 7)), sw = (w + 10) / n; for (let i = 0; i < n; i++) { const c = cols[i % cols.length], a = x - 5 + i * sw, b = a + sw, f = (v) => x + 4 + (v - x + 5) / (w + 10) * (w - 8); P.poly(lit(c, 0.12), [f(a), t - 8, f(b), t - 8, b, t + 1, a, t + 1]); } P.R('#fff6e4', x + 4, t - 8, w - 8, 1);
  }
  function star7(P, x, y, r, k) {   /* a pinata: a star with seven points and paper tails */
    for (let i = 0; i < 7; i++) { const a = -PI / 2 + i * PI * 2 / 7, c = FIESTA[(i + k) % 7], X = x + Math.cos(a) * r * 2, Y = y + Math.sin(a) * r * 2; P.poly(OUT, [x + Math.cos(a - 0.6) * r, y + Math.sin(a - 0.6) * r, X, Y, x + Math.cos(a + 0.6) * r, y + Math.sin(a + 0.6) * r]); P.poly(c, [x + Math.cos(a - 0.5) * r, y + Math.sin(a - 0.5) * r, X - Math.cos(a), Y - Math.sin(a), x + Math.cos(a + 0.5) * r, y + Math.sin(a + 0.5) * r]); P.R('#fff0c0', X - 1, Y, 1, 3); }
    P.disc(OUT, x, y, r + 1); P.disc(FIESTA[k % 7], x, y, r); for (let q = -r + 1; q < r; q += 2) P.R(q % 4 ? '#fff4dc' : lit(FIESTA[(k + 3) % 7], 0.1), x - Math.sqrt(r * r - q * q) + 1, y + q, 2 * Math.sqrt(r * r - q * q) - 2, 1); P.disc(lit(FIESTA[k % 7], 0.45), x - 1, y - 2, Math.max(1, r * 0.3)); P.R('#e8dcc8', x, y - r * 2 - 14, 1, 12);
  }
  function marketStalls(P, w) {
    const Y = 188, pink = ['#f0489a', '#ff86c0'], red = ['#d83c4c', '#fff0dc'], blu = ['#3f82c8', '#fff0dc'], yel = ['#f0ae34', '#fff0dc'];
    P.R('#a08c92', 0, 180, w, 20); for (let y = 181, n = 0; y < 200; y += 4, n++) for (let x = -(n % 2) * 6; x < w; x += 12) { P.R('#8a7680', x, y + 3, 12, 1); P.R('#8a7680', x + 11, y, 1, 3); P.R('#b8a4a6', x + 1, y, 8, 1); }   /* cobbles */
    stall(P, 24, Y, 92, pink, 'fruit', { cloth: '#3f7a5a', sign: 'FRUTA' });
    stall(P, 146, Y, 84, yel, 'flowers', { cloth: '#8a4a7a', k: 2, h: 60 });
    stall(P, 274, Y, 96, pink, 'cloth', { cloth: '#3a5a8a', k: 1, h: 72 });
    stall(P, 412, Y, 78, blu, 'jars', { cloth: '#b8484a', sign: 'AGUA', h: 60 });
    stall(P, 540, Y, 90, pink, 'pots', { cloth: '#a85a34', k: 4 });
    stall(P, 678, Y, 84, red, 'chile', { cloth: '#4a6a44', k: 3, h: 70 });
    /* the churro cart: a wheel, a glass box, an umbrella */
    { const x = 822; P.R(OUT, x + 30, 96, 3, 66); P.R('#e8dcc8', x + 31, 96, 1, 66); P.poly(OUT, [x - 9, 113, x + 4, 99, x + 31, 91, x + 58, 99, x + 72, 113]); for (let i = 0; i < 6; i++) { const a = x - 7 + i * 13, b = a + 13, f = (v) => x + 31 + (v - x - 31) * 0.42; P.poly(i % 2 ? '#fff0dc' : '#d83c4c', [a, 112, f(a), 97, x + 31, 92, f(b), 97, b, 112]); P.R(i % 2 ? '#fff0dc' : '#d83c4c', a + 2, 112, 9, 3); }
      P.R(OUT, x - 1, 160, 66, 20); P.R('#d83c4c', x, 161, 64, 18); P.R('#ff9a8a', x, 161, 64, 1); P.R('#ffe0a0', x, 165, 64, 2); P.big('CHURROS', x + 11, 169, '#fff0c0'); P.R(OUT, x + 1, 141, 50, 20); P.R('#c8e8f0', x + 2, 142, 48, 18); P.R('#f8c87a', x + 2, 142, 48, 4); for (let q = 0; q < 9; q++) { P.R('#a8642c', x + 5 + q * 5, 148 + (q % 2), 3, 12); P.R('#eeb468', x + 5 + q * 5, 148 + (q % 2), 1, 12); } P.R('rgba(255,255,255,.55)', x + 5, 143, 2, 16); P.R('rgba(255,255,255,.35)', x + 9, 143, 1, 16); P.R('#8a5a3a', x + 52, 153, 11, 8); P.glow('#ffc46a', x + 25, 150, 30, 0.35);
      for (const q of [14, 50]) { P.disc(OUT, x + q, 181, 8); P.disc('#c88a50', x + q, 181, 6); P.disc('#8a7680', x + q, 181, 4); P.R('#c88a50', x + q - 5, 181, 11, 1); P.R('#c88a50', x + q, 176, 1, 11); P.disc('#ffd35c', x + q, 181, 1); } P.ln(OUT, x + 64, 168, x + 78, 162, 2); }
    for (const [x, c] of [[124, '#e8465a'], [246, '#3f8ad0'], [512, '#f6b83c'], [652, '#4ab068'], [784, '#9a62d0'], [926, '#f08a3c']]) { P.R(OUT, x - 1, 176, 17, 13); P.R('#b8743c', x, 177, 15, 11); P.R('#e8a868', x, 177, 15, 1); P.R('#7a4a2a', x, 182, 15, 1); for (let q = 0; q < 4; q++) { P.disc(c, x + 2 + q * 4, 175 - (q % 2) * 2, 2); P.R(lit(c, 0.5), x + 1 + q * 4, 174 - (q % 2) * 2, 1, 1); } }
    haze(P, 'rgba(140,150,200,.26)', 40, 180); haze(P, 'rgba(120,120,180,.12)', 150, 50);
    const F = FIESTA; [0, 3, 6, 1, 4, 2].forEach((k, i) => papel(P, i * 160, 34, i * 160 + 160, 34, 16, F, k, 1));
    star7(P, 254, 84, 6, 0); star7(P, 516, 78, 6, 3); star7(P, 792, 82, 6, 5);
  }
  function marketLive(P, x, t, W, lite) {   /* steam over the churros; two doves */
    const X = x + 846; if (X > -20 && X < W + 20) for (let k = 0; k < (lite ? 2 : 5); k++) { const f = ((t + k * 34) % 170) / 170; P.g.globalAlpha = 0.5 * (1 - f); P.R('#ffffff', X + Math.sin(f * 7 + k) * 5, 136 - f * 34, 3 + f * 5, 2 + f * 3); } P.g.globalAlpha = 1;
    for (const [a, y, s] of [[120, 72, 0.5], [610, 66, 0.4]]) { const q = x + (a + t * s) % 960, u = (t >> 3) % 2; if (q < W + 10) { P.R('#ffffff', q, y, 5, 2); P.R('#c8d4ea', q + 1, y + 2, 3, 1); P.R('#ffffff', q + 1, y - (u ? 2 : -2), 3, 2); P.R('#f0a040', q + 5, y, 1, 1); } }
  }
  function marketNear(P, w) {
    for (const [x, c, b] of [[60, '#c85a34', '#ff9a1c'], [300, '#3f6ac0', '#f078b0'], [344, '#c85a34', '#ffffff'], [560, '#e0a03c', '#ff9a1c'], [820, '#3f8a6a', '#e8465a']]) { P.poly(OUT, [x - 1, 176, x + 23, 176, x + 19, 193, x + 3, 193]); P.poly(c, [x, 177, x + 22, 177, x + 18, 192, x + 4, 192]); P.R(lit(c, 0.35), x, 177, 22, 2); P.R('#ffe6a0', x + 3, 183, 16, 1); for (let q = 4; q < 19; q += 4) P.R('#ffe6a0', x + q, 186, 2, 2); S.bush(P, x + 11, 177, 24, '#3f8a4a', { bloom: b }); }
    /* a bench; a street dog asleep in the sun */
    P.R(OUT, 140, 176, 56, 4); P.R('#3f7a5a', 141, 176, 54, 2); P.R(OUT, 140, 166, 56, 5); P.R('#3f7a5a', 141, 167, 54, 3); P.R('#8ac0a0', 141, 167, 54, 1); for (const x of [144, 188]) { P.R(OUT, x, 166, 3, 26); }
    P.oval(OUT, 452, 187, 17, 7); P.oval('#c89058', 452, 187, 16, 6); P.disc(OUT, 467, 184, 6); P.disc('#c89058', 467, 184, 5); P.poly('#8a5a34', [463, 180, 465, 174, 468, 180]); P.poly('#8a5a34', [468, 180, 472, 175, 472, 182]); P.R(OUT, 469, 184, 2, 1); P.R(OUT, 472, 186, 2, 1); P.oval('#e0b078', 446, 185, 8, 3); P.R('#8a5a34', 434, 184, 4, 2);
    haze(P, 'rgba(60,40,110,.22)', 140, 60);
  }
  /* ---- blocks: cut stone with a band of blue and white tiles under the kerb ---- */
  const cantera = tiles.stone({ stone: '#7a4a50', top: '#f0cfae', brick: '#c8543c', shelf: '#b8743c', legs: '#e8b04a' });
  function marketTile(P, t, tx, ty, i) {
    cantera(P, t, tx, ty, i); if (t !== 1 || !i.u) return;
    P.R('#f4d8b8', 0, 0, 16, 4); P.R('#fff6e4', 0, 0, 16, 1); P.R('#c89a80', 0, 3, 16, 1); if (tx % 3 === 0) P.R('#b88a78', 0, 1, 1, 3);
    P.R('#f4f0e8', 0, 4, 16, 6); for (const x of [0, 8]) { const k = (tx * 2 + x / 8) % 3, c = ['#2f62b8', '#e0a030', '#2f62b8'][k]; if (k === 1) { P.R(c, x + 3, 4, 2, 6); P.R(c, x + 1, 6, 6, 2); P.R('#2f62b8', x + 3, 6, 2, 2); } else { P.R(c, x + 1, 5, 2, 2); P.R(c, x + 5, 5, 2, 2); P.R(c, x + 3, 7, 2, 1); P.R(c, x + 1, 8, 6, 1); } P.R('#a8b4c8', x + 7, 4, 1, 6); } P.R(OUT, 0, 10, 16, 1); P.R('rgba(20,8,30,.28)', 0, 11, 16, 2);
  }
  /* a slim painted house over a wall of boards: what stands on the boards */
  const slimHouse = (wall, foot, bloom, n) => (P, w, h) => {
    P.R(OUT, -1, 0, w + 2, h + 1); P.R(wall, 0, 0, w, h); P.R(lit(wall, 0.25), 0, 0, 2, h); P.R(lit(wall, -0.2), w - 6, 0, 6, h); P.R(OUT, -3, 0, w + 6, 8); P.R('#f8ecd4', -2, 0, w + 4, 6); P.R('#ffffff', -2, 0, w + 4, 1); P.R('#c8a88c', -2, 5, w + 4, 1); for (let q = 0; q < w; q += 4) P.R('#b89478', q, 3, 2, 2);
    for (const y of n ? [18, 54] : [20, 56]) { P.R(OUT, 8, y - 3, 16, 24); P.R('#f8ecd4', 9, y - 2, 14, 22); P.fadeV(11, y, 10, 19, ['#a8d8f0', '#3f6a9a'], 4); P.R('#7a4a3a', 15, y, 2, 19); P.R('#7a4a3a', 11, y + 8, 10, 1); P.R(OUT, 3, y + 20, 26, 4); P.R('#f0dcb8', 4, y + 21, 24, 2); for (let q = 4; q < 28; q += 2) P.R('#2a2440', q, y + 12, 1, 8); P.R('#2a2440', 3, y + 11, 26, 1); for (let q = 4; q < 27; q += 4) { P.R('#3f8a4a', q, y + 8, 3, 3); P.R(bloom[(q >> 2) % bloom.length], q, y + 7, 2, 2); } }
    P.R(foot, 0, h - 11, w, 11); P.R(lit(foot, 0.35), 0, h - 11, w, 1); P.R(OUT, 0, h - 2, w, 2); for (let q = 2; q < w - 2; q += 6) P.R(lit(foot, 0.4), q, h - 7, 3, 3);
  };
  function tacoTruck(P, w, h) {
    /* the wheels, in the crawl space under it */
    for (const x of [22, w - 26]) { P.disc(OUT, x, h + 4, 12); P.disc('#4a4458', x, h + 4, 10); P.disc('#c8c0d0', x, h + 4, 5); P.disc('#8a8298', x, h + 4, 2); } P.R('#3a3048', 34, h, w - 72, 4); P.R('#2a2238', 60, h + 4, 14, 5);
    /* the load on the roof, under a strong plank */
    P.R(OUT, 0, 0, w, 6); P.R('#d8965a', 1, 1, w - 2, 4); P.R('#ffdca0', 0, 0, w, 1); P.R('#a8643a', 1, 4, w - 2, 1); for (let q = 14; q < w; q += 22) P.R('#8a4a30', q, 1, 1, 4);
    [['#e8465a', 'x'], ['#f08a2c', 'o'], ['#4ab068', 'o'], ['#f6d43c', 'x'], ['#9a62d0', 'o'], ['#3f8ad0', 'x']].forEach(([c, k], n) => { const x = 2 + n * 21; P.R(OUT, x - 1, 6, 21, 27); P.R('#8a5a34', x, 7, 19, 25); P.R('#4a2c24', x + 2, 9, 15, 21); for (let y = 11; y < 30; y += 5) for (let q = 0; q < 3; q++) { P.disc(lit(c, -0.3), x + 5 + q * 5, y + 1, 2); P.disc(c, x + 5 + q * 5, y, 2); P.R(lit(c, 0.55), x + 4 + q * 5, y - 1, 1, 1); } for (const y of [14, 22, 30]) { P.R('#c88a50', x, y, 19, 2); P.R('#f0bc80', x, y, 19, 1); } });
    /* the truck */
    P.R(OUT, 0, 32, w, 80); P.R('#2f9a9a', 1, 33, w - 2, 78); P.R('#7ae0d4', 1, 33, w - 2, 2); P.R('#1f6a72', 1, 104, w - 2, 7); P.R('#fff0d8', 1, 88, w - 2, 5); P.R('#e8465a', 1, 90, w - 2, 1); P.R('#1f6a72', w - 6, 35, 5, 69);
    P.big('TACOS', 32, 37, '#1b1220', 2, true); P.big('TACOS', 31, 36, '#ffe08a', 2, true); for (const x of [10, 106]) { P.star('#ffd35c', x + 4, 43, 3); }
    P.R(OUT, 14, 56, 70, 32); P.fadeV(15, 57, 68, 30, ['#ffe9a8', '#ffb45c'], 5); P.glow('#ffc46a', 49, 70, 46, 0.45); P.R('#a85a3a', 15, 82, 68, 5); P.R('#ffd8a0', 13, 85, 72, 3); P.R('#fff4dc', 13, 85, 72, 1);
    /* the cook: a straw hat, an apron; meat on the spit, pineapple on top */
    P.R('#8a4a30', 28, 66, 9, 9); P.R('#e8b48a', 29, 67, 7, 7); P.R(OUT, 30, 70, 1, 1); P.R(OUT, 34, 70, 1, 1); P.R('#6a3424', 30, 72, 5, 1); P.R('#ffe08a', 24, 65, 17, 2); P.R('#f0c860', 28, 61, 9, 4); P.R('#e8465a', 28, 64, 9, 1); P.R('#ffffff', 27, 75, 11, 8); P.R('#e8465a', 31, 75, 3, 8);
    P.R('#5a4a50', 64, 60, 1, 22); P.poly('#b8482c', [59, 64, 70, 64, 67, 80, 62, 80]); P.R('#f08a4a', 60, 65, 3, 10); P.R('#7a2a20', 60, 70, 9, 1); P.R('#7a2a20', 61, 75, 7, 1); P.R('#ffd35c', 62, 60, 5, 4); P.R('#4a9a4a', 62, 57, 5, 3);
    awning(P, 10, 52, 78, 9, ['#e8465a', '#fff4e0']);
    /* the door, the menu, flowers painted on the side */
    P.R(OUT, 94, 54, 27, 34); P.R('#3f3450', 95, 55, 25, 32); for (let y = 60; y < 84; y += 6) { P.R(['#ff8a7a', '#ffd35c', '#8ae0a0', '#8ad0ff'][(y - 60) / 6], 98, y, 3, 3); P.R('#d8ccdc', 103, y + 1, 11 + (y % 4), 1); } for (let k = 0; k < 5; k++) { const x = 12 + k * 25; P.disc('#f078b0', x, 98, 3); P.disc('#ffd35c', x, 98, 1); P.R('#8ae0a0', x + 5, 98, 6, 1); P.R('#8ae0a0', x - 9, 98, 5, 1); } P.R('#ffe08a', w - 4, 94, 3, 5); P.R('#ff6a5a', 1, 94, 3, 5);
  }
  function flowerWagon(P, w, h) {
    for (const x of [24, w - 24]) { P.disc(OUT, x, h + 3, 13); P.disc('#b8743c', x, h + 3, 11); P.disc('#5a3a44', x, h + 3, 8); for (let a = 0; a < 6; a++) P.ln('#b8743c', x, h + 3, x + Math.cos(a * PI / 3) * 9, h + 3 + Math.sin(a * PI / 3) * 9); P.disc('#e8b04a', x, h + 3, 2); }
    P.R(OUT, 0, 0, w, h + 1); P.R('#5a3450', 1, 1, w - 2, h - 2);
    P.R('#f0489a', 1, 0, w - 2, 7); P.R('#ffb0d8', 0, 0, w, 1); P.R('#b82a70', 1, 6, w - 2, 1); awning(P, 0, 7, w, 9, ['#f0489a', '#fff0dc']);
    const C = [['#ff9a1c', '#ffcf5a'], ['#ffffff', '#fff4c8'], ['#e8465a', '#ff9a9a'], ['#f078b0', '#ffc0dc'], ['#9a62d0', '#d0a8f4'], ['#ffd35c', '#fff4b0'], ['#ff7a4a', '#ffc09a']], r = rnd(9);
    [44, 72, 100].forEach((y, row) => { P.R(OUT, 1, y, w - 2, 5); P.R('#c88a50', 1, y + 1, w - 2, 3); P.R('#ffd8a0', 1, y + 1, w - 2, 1); for (let k = 0; k < 8; k++) { const x = 5 + k * 17, c = C[(k * 2 + row * 3) % 7]; P.R(OUT, x, y - 9, 13, 9); P.R(k % 2 ? '#c8ccd8' : '#3f8ad0', x + 1, y - 8, 11, 8); P.R('#ffffff', x + 1, y - 8, 11, 1); P.R('#3f7a44', x + 1, y - 13, 11, 5); for (let q = 0; q < 12; q++) { const X = x + r(13), Y = y - 11 - r(9); P.disc(lit(c[0], -0.34), X, Y + 1, 2); P.disc(c[0], X, Y, 2); P.R(c[1], X - 1, Y - 1, 2, 1); } } });
    P.R('#b8743c', 1, h - 8, w - 2, 7); P.R('#f0b478', 1, h - 8, w - 2, 1); P.big('FLORES', 54, h - 8, '#fff0c0'); for (const x of [1, w - 5]) { P.R('#e8b04a', x, 16, 4, h - 24); P.R('#fff0b8', x, 16, 1, h - 24); }
  }
  /* a small lit room in the ground: a frame, a lamp; what(x, floor, w) */
  function room(P, x, y, w, h, c, frame, what, o) {
    o = o || {}; P.glow('#ffb45c', x + w / 2, y + h / 2, Math.max(w, h) * 0.9, 0.35); P.round(OUT, x - 5, y - 5, w + 10, h + 10); P.round(frame, x - 4, y - 4, w + 8, h + 8); P.R(lit(frame, 0.4), x - 3, y - 4, w + 6, 1); P.R(lit(frame, -0.3), x - 3, y + h + 3, w + 6, 1); P.R(OUT, x - 1, y - 1, w + 2, h + 2); P.fadeV(x, y, w, h, c, 6); if (o.lamp !== false) { P.R(OUT, x + w / 2, y, 1, 7); P.poly('#ffd35c', [x + w / 2 - 5, y + 11, x + w / 2 + 6, y + 11, x + w / 2 + 3, y + 7, x + w / 2 - 2, y + 7]); P.glow('#ffd98a', x + w / 2, y + 14, w * 0.5, 0.5); } P.clip(0, y, P.w, h, () => what(x, y + h, w));
  }
  function axolotl(P, x, y, c, o) {   /* the smiling salamander of the old lake; x, y: its nose end */
    o = o || {}; c = c || '#ffb0c8'; const D = lit(c, -0.62), g = o.gill || '#e8486a'; P.poly(D, [x + 14, y - 5, x + 38, y - 8, x + 44, y - 2, x + 36, y + 4, x + 14, y + 6]); P.oval(D, x + 7, y, 11, 8); P.oval(c, x + 20, y, 10, 4); P.poly(c, [x + 24, y - 3, x + 37, y - 6, x + 42, y - 2, x + 35, y + 2, x + 24, y + 4]); P.oval(c, x + 7, y, 10, 7); P.R(lit(c, 0.5), x + 2, y - 5, 8, 1); for (const [a, b] of [[13, -9], [17, -7], [19, -4]]) { P.ln(g, x + 12, y - 3, x + a, y + b, 1); P.R(g, x + a - 1, y + b - 1, 2, 2); } for (const a of [13, 26]) { P.R(c, x + a, y + 4, 2, 4); P.R(c, x + a - 1, y + 7, 4, 1); } P.R(OUT, x, y - 2, 2, 2); P.R(OUT, x + 8, y - 2, 2, 2); P.R('#ffffff', x, y - 2, 1, 1); P.R('#ffffff', x + 8, y - 2, 1, 1); P.R(D, x + 2, y + 2, 6, 1); P.R(D, x + 1, y + 1, 1, 1); P.R(D, x + 8, y + 1, 1, 1); P.R('#ff8aa8', x - 1, y + 1, 1, 1); P.R('#ff8aa8', x + 10, y + 1, 1, 1);
  }
  /* under the city: an orange metro, the little round temple that really stands in one of its stations, and the old lake */
  function underCity(P, w, h) {
    const r = rnd(41); P.fadeV(0, 0, w, h, ['#5c343c', '#43283e', '#2c2140', '#1c1a38'], 24); for (let i = 0; i < 120; i++) { const x = r(w), y = r(300); P.R(lit('#4a2c3c', r(-0.2, 0.24)), x, y, 3 + r(9), 2 + r(3)); } 
    P.R(OUT, 0, 14, w, 9); P.R('#3f8ab0', 0, 15, w, 7); P.R('#9ad8f0', 0, 16, w, 1); for (let x = 30; x < w; x += 90) { P.R(OUT, x, 12, 9, 13); P.R('#5aa8cc', x + 1, 13, 7, 11); P.R('#c8f0ff', x + 1, 13, 7, 1); }
    /* the tunnel and the train */
    P.R(OUT, 0, 36, w, 66); P.R('#6a5a78', 0, 38, w, 62); P.R('#8a7a98', 0, 38, w, 2); P.R('#2c2444', 0, 44, w, 50); for (let x = 0; x < w; x += 40) { P.R('#3c3258', x, 44, 3, 50); P.R('#ffe9a8', x + 16, 45, 10, 2); P.glow('#ffe09a', x + 21, 46, 22, 0.4); } P.R('#8a7a88', 0, 92, w, 3); P.R('#c8b8c8', 0, 92, w, 1); for (let x = 0; x < w; x += 8) P.R('#4a3a50', x, 95, 5, 3);
    for (let k = 0; k < 4; k++) { const x = 20 + k * 122; P.R(OUT, x - 1, 53, 116, 38); P.R('#f07a24', x, 54, 114, 34); P.R('#ffb46a', x, 54, 114, 2); P.R('#b8501c', x, 82, 114, 6); P.R('#fff0dc', x, 78, 114, 2); for (let q = 0; q < 6; q++) { const X = x + 4 + q * 18; P.R(OUT, X, 59, 15, 16); P.R('#ffe9b0', X + 1, 60, 13, 14); P.R('#fff8dc', X + 1, 60, 13, 3); const who = (q * 3 + k * 7) % 5; if (who) { const c = ['#3f6ac0', '#e8465a', '#4ab068', '#9a62d0'][who - 1]; P.R(['#3a2418', '#5a3424', '#c8c0c8', '#2a1c20'][who - 1], X + 4, 63, 6, 4); P.R('#d89a6a', X + 4, 66, 6, 4); P.R(c, X + 3, 70, 8, 4); } } P.R(OUT, x + 114, 66, 8, 12); for (const q of [16, 34, 80, 98]) { P.disc(OUT, x + q, 90, 4); P.disc('#a89ab0', x + q, 90, 2); } }
    /* the station with the round temple */
    P.R(OUT, 60, 120, 210, 110); P.R('#a8622c', 62, 122, 206, 106); P.fadeV(66, 126, 198, 92, ['#f0c078', '#e09858', '#b86a48'], 7); for (let q = 70; q < 262; q += 24) { P.R('#c88048', q, 126, 5, 92); P.R('#ffdca0', q, 126, 1, 92); } P.R('#5a4058', 66, 214, 198, 14); P.R('#b8a0b0', 66, 214, 198, 2); for (let x = 74; x < 262; x += 32) { P.R('#fff6d8', x, 128, 14, 3); P.glow('#ffe9b0', x + 7, 130, 26, 0.45); }
    { const x = 165, y = 214; for (const [b, hh, W] of [[0, 14, 100], [14, 12, 72]]) { P.R(OUT, x - W / 2 - 1, y - b - hh, W + 2, hh); P.R('#8a5a5a', x - W / 2, y - b - hh + 1, W, hh - 1); P.R('#d8a890', x - W / 2, y - b - hh + 1, W, 2); for (let q = 3; q < W; q += 9) P.R('#6a4048', x - W / 2 + q, y - b - hh + 5, 5, 1); } P.oval(OUT, x, y - 34, 25, 12); P.oval('#8a5a5a', x, y - 34, 24, 11); P.R('#d8a890', x - 16, y - 44, 32, 2); P.R('#8a5a5a', x - 24, y - 34, 48, 9); P.R(OUT, x - 5, y - 26, 10, 26); for (let q = 0; q < 26; q += 3) { P.R('#e8c0a0', x - 5, y - 26 + q, 10, 1); P.R('#8a5a5a', x - 5, y - 25 + q, 10, 2); } }
    for (const [x, c] of [[92, '#3f6ac0'], [108, '#f078b0'], [238, '#4ab068']]) { P.R(OUT, x - 1, 194, 10, 21); P.R('#3a2418', x + 1, 195, 6, 4); P.R('#d89a6a', x + 1, 198, 6, 5); P.R(c, x, 203, 8, 7); P.R('#2a2440', x + 1, 210, 2, 5); P.R('#2a2440', x + 5, 210, 2, 5); }
    /* what the diggers have not found yet */
    for (const [x, y] of [[330, 140], [430, 190], [500, 128], [20, 180], [362, 212]]) { P.oval(OUT, x, y, 9, 8); P.oval('#c8744a', x, y, 8, 7); P.oval('#f0a878', x - 3, y - 2, 3, 3); P.R(OUT, x - 5, y - 11, 10, 4); P.R('#e09060', x - 4, y - 10, 8, 3); P.R('#3a2438', x - 7, y, 14, 1); P.R('#ffe0a8', x - 6, y + 2, 2, 1); P.R('#ffe0a8', x, y + 2, 2, 1); } 
    P.disc(OUT, 440, 146, 20); P.disc('#9a8a90', 440, 146, 19); P.disc('#c8b8b4', 439, 145, 17); P.disc('#9a8a90', 440, 146, 12); P.disc('#c8b8b4', 440, 146, 8); P.disc('#6a5a68', 440, 146, 3); for (let a = 0; a < 12; a++) P.R('#6a5a68', 440 + Math.cos(a * PI / 6) * 15 - 1, 146 + Math.sin(a * PI / 6) * 15 - 1, 2, 2);   /* a carved stone wheel */
    /* the old lake: a canoe on its floor, axolotls at home */
    P.fadeV(0, 262, w, 158, ['#2f8a9a', '#236a8a', '#1c4a72', '#183458'], 12); P.R('#a8f0e8', 0, 262, w, 1); P.R('#5ac0c0', 0, 263, w, 2); for (let i = 0; i < 60; i++) P.R(fade('#a8f0e8', 0.3), r(w), 268 + r(140), 4 + r(12), 1); for (let i = 0; i < 16; i++) { const x = r(w), hh = 24 + r(50); for (let q = 0; q < hh; q += 3) P.R(q % 6 ? '#3f9a6a' : '#5ac080', x + Math.sin(q / 7) * 3, 420 - q, 2, 3); }
    axolotl(P, 60, 300, '#ffb0c8'); axolotl(P, 250, 336, '#b8a0b0', { gill: '#8a5a8a' }); axolotl(P, 420, 296, '#ffd0a0', { gill: '#f08a4a' }); P.poly(OUT, [320, 384, 336, 402, 412, 402, 430, 382, 418, 390, 334, 390]); P.poly('#7a5040', [323, 386, 337, 400, 411, 400, 427, 384, 417, 392, 335, 392]); axolotl(P, 352, 386, '#ffb0c8'); for (let i = 0; i < 26; i++) P.R('#d8fff8', r(w), 270 + r(140), 2, 2);
  }
  const dress141 = [
    { at: [51, 4, 58, 10], m: [2, 0, 2, 18], paint: tacoTruck },
    { at: [104, 2, 105, 7], m: [3, 0, 3, 1], paint: slimHouse('#4aa8dc', '#2a5a9a', ['#ff5a8a', '#ffd35c']) },
    { at: [199, 2, 200, 7], m: [3, 0, 3, 1], paint: slimHouse('#f078a0', '#a83868', ['#ffd35c', '#ffffff'], 1) },
    { at: [205, 4, 213, 10], m: [0, 0, 0, 18], paint: flowerWagon }
  ];

  /* ======================= 14-2 THE PYRAMID OF THE SUN: Teotihuacan in the gold of the late afternoon ======================= */
  /* the wall of Teotihuacan: dark and red stones of every size in pale mortar, little pebbles pressed into the joints */
  function rubble(P, x, y, w, h, c, seed, n) { const r = rnd(seed || 5); P.R(lit(c, 0.1), x, y, w, h); P.clip(x, y, w, h, () => { for (let i = 0; i < (n || w * h / 26); i++) { const a = x + r(w), b = y + r(h), s = 2 + r(5); P.R(lit(c, -0.3), a, b + 1, s + 1, s * 0.6 + 1); P.R(lit(c, r(-0.16, 0.16)), a, b, s, Math.max(1, s * 0.6)); if (i % 3 === 0) P.R(lit(c, 0.34), a, b, s * 0.6, 1); } }); }
  /* one storey: a framed upright panel over a sloping foot, as every platform there. o: { mural: colour of the panel, d: what is painted on it } */
  function tablero(P, x, y, w, h, c, o) {
    o = o || {}; const fr = Math.max(3, Math.round(h * 0.13)), pn = Math.round(h * 0.6), F = o.frame || lit(c, 0.42), M = o.mural || '#a8382c';
    P.R(OUT, x, y, w, pn + 1); P.R(F, x, y, w, pn); P.R(lit(F, 0.5), x, y, w, 1); P.R(lit(F, -0.3), x, y + pn - 1, w, 1); P.R(lit(F, -0.2), x + w - 2, y + 1, 2, pn - 1);
    P.R(OUT, x + fr, y + fr, w - fr * 2, pn - fr * 2); P.R(M, x + fr + 1, y + fr + 1, w - fr * 2 - 2, pn - fr * 2 - 1); P.R(lit(M, -0.35), x + fr + 1, y + fr + 1, w - fr * 2 - 2, 2);
    const iw = w - fr * 2 - 6, ih = pn - fr * 2, cy = y + fr + (ih >> 1) + 1; if (ih > 7) { const st = ih + 5, n = Math.max(1, Math.floor(iw / st)); for (let k = 0; k < n; k++) { const cx = Math.round(x + w / 2 + (k - (n - 1) / 2) * iw / n), R = Math.min(8, Math.floor(ih / 2) - 2); if ((o.d || 'disc') === 'disc') { P.disc('#ffe0a0', cx, cy, R); P.disc('#3f9a7a', cx, cy, R - 2); P.R('#ffe0a0', cx - 1, cy - 1, 2, 2); } else if (o.d === 'wave') { P.R('#ffe0a0', cx - R, cy + R - 2, R * 2, 2); P.R('#ffe0a0', cx - R, cy - R, 2, R * 2); P.R('#ffe0a0', cx - R, cy - R, R + 2, 2); P.R('#ffe0a0', cx + 1, cy - R, 2, R); P.R('#ffe0a0', cx - 2, cy - 1, 4, 2); } else serpentHead(P, cx - 9, cy - 8, 1); } }
    const t2 = y + pn + 1, sl = Math.round(h * 0.1); P.R(lit(c, -0.5), x, t2, w, h - pn - 1); for (let q = t2; q < y + h; q++) { const f = 1 - (q - t2) / (y + h - t2), e = o.flat ? 0 : Math.round(sl * f); P.R(q === t2 ? lit(c, -0.36) : c, x + e, q, w - e * 2, 1); P.R(lit(c, 0.28), x + e, q, 1, 1); } const r = rnd(Math.round(x + y * 3 + w)); for (let i = 0; i < w * (h - pn) / 24; i++) { const a = x + sl + r(w - sl * 2 - 5), b = t2 + 1 + r(h - pn - 5); P.R(lit(c, r(-0.24, 0.24)), a, b, 2 + r(4), 2); P.R(lit(c, -0.32), a, b + 2, 3, 1); } P.R(lit(c, -0.4), x, y + h - 1, w, 1);
  }
  function serpentHead(P, x, y, k) {   /* the feathered serpent looks out of the wall */
    const s = (a, b, w, h, c) => P.R(c, x + a * k, y + b * k, w * k, h * k); P.disc('#3f8a72', x + 9 * k, y + 8 * k, 10 * k); P.disc('#6ac0a0', x + 9 * k, y + 8 * k, 9 * k); for (let a = 0; a < 12; a++) { const q = a * PI / 6; P.R('#2a5a54', x + 9 * k + Math.cos(q) * 8 * k, y + 8 * k + Math.sin(q) * 8 * k, k, k * 2); } s(3, 3, 13, 11, OUT); s(4, 3, 11, 7, '#c8744a'); s(4, 3, 11, 1, '#f8c08a'); s(4, 9, 11, 3, '#a85a3c'); s(5, 5, 3, 3, '#ffe9a8'); s(11, 5, 3, 3, '#ffe9a8'); s(6, 5, 1, 3, OUT); s(12, 5, 1, 3, OUT); s(8, 8, 1, 1, OUT); s(10, 8, 1, 1, OUT); s(5, 11, 1, 2, '#fff8e8'); s(13, 11, 1, 2, '#fff8e8'); s(9, 11, 1, 4, '#e8384a'); s(8, 15, 1, 1, '#e8384a'); s(10, 15, 1, 1, '#e8384a');
  }
  function sunPyramid(P, x, y, s, c, o) {   /* x: the middle of its foot. Five sloping storeys, a wide stair that splits round the platform in front */
    o = o || {}; const L = lit(c, 0.2), D = lit(c, -0.2), T = [[0, 186, 168, 30], [30, 160, 138, 30], [60, 130, 104, 26], [86, 92, 80, 10], [96, 78, 56, 20]], r = rnd(Math.round(x) + 3);
    for (const [b, W0, W1, h] of T) { const a = W0 * s, e = W1 * s, y0 = y - b * s, y1 = y0 - h * s; P.poly(OUT, [x - a - 1, y0 + 1, x - e - 1, y1 - 1, x + e + 1, y1 - 1, x + a + 1, y0 + 1]); P.poly(c, [x - a, y0, x - e, y1, x + e, y1, x + a, y0]); P.poly(D, [x + a * 0.62, y0, x + e * 0.62, y1, x + e, y1, x + a, y0]); P.poly(L, [x - a, y0, x - e, y1, x - e + 7 * s, y1, x - a + 9 * s, y0]);
      P.R(lit(c, 0.5), x - e, y1, e * 2, 2); P.R(lit(c, -0.36), x - e, y1 + 2, e * 2, 1); for (let i = 0; i < W0 * h / 60 * s; i++) { const f = r(), X = x + (r() * 2 - 1) * (a + (e - a) * f) * 0.95, Y = y0 - f * h * s; P.R(lit(c, r() < 0.5 ? 0.24 : -0.26), X, Math.min(y0 - 2, Y + 3), 2 + r(3), 1); } if (o.green) for (let i = 0; i < 10 * s; i++) P.R(o.green, x + (r() * 2 - 1) * a * 0.96, y0 - 2, 4 + r(6), 2); }
    const st = (cx, y0, y1, w0, w1) => { y0 = Math.round(y0); y1 = Math.round(y1); for (let q = y0; q > y1; q--) { const f = (y0 - q) / (y0 - y1), w = (w0 + (w1 - w0) * f); P.R(q % 3 === 0 ? lit(c, -0.42) : q % 3 === 1 ? lit(c, 0.42) : lit(c, 0.22), cx - w, q, w * 2, 1); } for (const e of [-1, 1]) P.ln(e < 0 ? lit(c, 0.5) : lit(c, -0.34), cx + e * w0, y0, cx + e * w1, y1, 2); };
    st(x, y - 28 * s, y - 116 * s, 17 * s, 9 * s);
    for (const [b, W0, W1, h] of [[0, 62, 58, 15], [15, 50, 46, 13]]) { P.poly(OUT, [x - W0 * s - 1, y - b * s, x - W1 * s - 1, y - (b + h) * s - 1, x + W1 * s + 1, y - (b + h) * s - 1, x + W0 * s + 1, y - b * s]); P.poly(lit(c, 0.08), [x - W0 * s, y - b * s, x - W1 * s, y - (b + h) * s, x + W1 * s, y - (b + h) * s, x + W0 * s, y - b * s]); P.R(lit(c, 0.55), x - W1 * s, y - (b + h) * s, W1 * 2 * s, 1); P.R('#a84a34', x - W1 * s, y - (b + h) * s + 3, W1 * 2 * s, 2); }
    st(x - 30 * s, y, y - 28 * s, 11 * s, 9 * s); st(x + 30 * s, y, y - 28 * s, 11 * s, 9 * s);
    if (o.people) for (let i = 0; i < 16; i++) { const b = 4 + i * 7, X = x + (i % 3 - 1) * 5 * s, Y = y - b * s; if (b < 28) continue; P.R(OUT, X, Y - 3, 2, 3); P.R(FIESTA[i % 7], X, Y - 2, 2, 1); }
  }
  function balloonHot(P, x, y, k, cols) { const W = 13 * k; P.oval(OUT, x, y, W + 1, 15 * k + 1); for (let q = -W; q < W; q++) { const c = cols[Math.floor((q + W) / (W * 2) * 6) % cols.length], h = 15 * k * Math.sqrt(1 - q * q / (W * W)); P.R(q > W * 0.45 ? lit(c, -0.2) : q < -W * 0.5 ? lit(c, 0.24) : c, x + q, y - h, 1, h * 2); } P.R(cols[1], x - W * 0.95, y - 1, W * 1.9, 2 * k); P.ln('#5a4458', x - 5 * k, y + 14 * k, x - 3 * k, y + 21 * k); P.ln('#5a4458', x + 5 * k, y + 14 * k, x + 3 * k, y + 21 * k); P.R(OUT, x - 4 * k, y + 21 * k, 8 * k, 5 * k); P.R('#b87a4a', x - 4 * k + 1, y + 21 * k + 1, 8 * k - 2, 5 * k - 2); P.R('#ffd35c', x - 1, y + 17 * k, 2, 3); }
  function sunSky(P, w) { P.fadeV(0, -400, w, 592, [[0, '#2a4a94'], [0.5, '#4a78b8'], [0.7, '#a8a8c8'], [0.82, '#f4c08a'], [0.92, '#ffd890'], [1, '#fff0b8']], 44); S.sun(P, Math.round(w * 0.8), 96, 17, '#ffe08a'); S.streaks(P, w, 60, 50, 'rgba(255,240,200,.4)', 9, 5); S.streaks(P, w, -160, 160, 'rgba(255,226,200,.2)', 12, 8); }
  function sunFar(P, w) {
    const C = ['#d89a8a', '#f4c8a0', '#fff0cc']; S.cloud(P, 90, 64, 36, C, 4); S.cloud(P, 420, 44, 30, C, 7); S.cloud(P, 600, 84, 28, C, 1); S.cloud(P, 300, -110, 54, C, 5); S.cloud(P, 520, -210, 40, C, 3);
    balloonHot(P, 196, 60, 1, ['#e8465a', '#ffe0a0']); balloonHot(P, 256, 88, 0.7, ['#3f8ad0', '#ffd35c']); balloonHot(P, 506, 36, 1.2, ['#4aa86a', '#fff0d0', '#f08a3c']); balloonHot(P, 560, -60, 1, ['#9a62d0', '#ffd35c']); balloonHot(P, 120, -90, 1.2, ['#f0489a', '#fff0d0']);
    S.ridge(P, w, 146, [[22, 1, 0.4], [7, 3, 1], [3, 7, 0]], '#a88aa4', 192, { rim: '#d8b0ac', fade: '#dcb89c' });   /* Cerro Gordo, the fat hill the city looks to */
  }
  function sunTown(P, w) {   /* the Avenue: the small platforms, and the pyramid of the moon at its end */
    sunPyramid(P, 356, 164, 0.52, '#b08a74', { green: '#a8a06a' });
    for (const [x, W, h] of [[40, 70, 20], [128, 58, 16], [204, 62, 22], [446, 64, 22], [530, 56, 16], [604, 72, 20]]) { P.R('#8a6860', x - 1, 164 - h, W + 2, h + 1); P.R('#c49a7c', x, 165 - h, W, h); P.R('#ecc8a0', x, 165 - h, W, 1); P.R('#a87860', x + 4, 168 - h, W - 8, h * 0.4); P.R('#b85a44', x + 5, 169 - h, W - 10, h * 0.3); P.R('#dcb490', x + W / 2 - 6, 165 - h, 12, h); for (let q = 0; q < h; q += 2) P.R('#a87c68', x + W / 2 - 6, 165 - h + q, 12, 1); }
    P.fadeV(0, 164, w, 32, ['#d8b88a', '#c8a070'], 5); for (let i = 0; i < 24; i++) { const x = (i * 71) % w; S.bush(P, x, 170 + (i * 5) % 8, 12 + (i * 3) % 8, i % 3 ? '#8a9a5a' : '#a89a5a'); } haze(P, 'rgba(255,214,160,.3)', 0, 200);
  }
  function pepperTree(P, x, y, h, seed) {   /* the weeping pepper trees of the site, pink with little berries */
    const r = rnd(seed), c = '#6a9a4a'; P.ln(OUT, x - 1, y, x - 3, y - h * 0.5, 7); P.ln('#7a5444', x - 1, y, x - 3, y - h * 0.5, 5); P.ln('#a87a5a', x - 3, y, x - 5, y - h * 0.5, 1); const B = [[-0.34, 0.66, 0.24], [0.02, 0.78, 0.28], [0.34, 0.64, 0.24], [-0.12, 0.56, 0.24], [0.2, 0.54, 0.2]];
    for (const [a, b, q] of B) P.oval(lit(c, -0.6), x + a * h, y - b * h, q * h + 1, q * h * 0.8 + 1); for (const [a, b, q] of B) P.oval(lit(c, -0.2), x + a * h, y - b * h, q * h, q * h * 0.8); for (const [a, b, q] of B) P.oval(c, x + a * h - 2, y - b * h - 2, q * h * 0.76, q * h * 0.6);
    for (let i = 0; i < h * 0.9; i++) { const f = r(-0.56, 0.56), X = x + f * h, Y = y - h * (0.62 - Math.abs(f) * 0.3) + r(-6, 4), l = 5 + r(h * 0.2); P.R(i % 3 ? lit(c, -0.32) : lit(c, 0.2), X, Y, 1, l); if (i % 4 === 0) { P.R('#e85a6a', X, Y + l * 0.6, 2, 2); } } for (let i = 0; i < h * 0.5; i++) P.R(lit(c, 0.36), x + r(-0.4, 0.3) * h, y - h * r(0.6, 1), 2, 1);
  }
  function sunMain(P, w) {
    const Y = 180, c = '#b8805a'; P.R('#c89c6c', 0, Y - 4, w, 24);
    pepperTree(P, 34, Y, 62, 3); sunPyramid(P, 262, Y, 1.02, c, { green: '#8a9a54', people: true }); pepperTree(P, 470, Y, 54, 8);
    /* the temple of the feathered serpent: storey on storey, a head between the discs, heads all down the stair */
    { const x = 520, W = 236; for (const [k, a] of [[0, 0], [1, 14], [2, 28]]) { const ww = W - a * 2, t = Y - 34 - k * 32; P.R(OUT, x + a - 1, t - 1, ww + 2, 35); P.R('#c89468', x + a, t, ww, 34); P.R('#f8d8a4', x + a, t, ww, 2); P.R('#8a5040', x + a + 3, t + 4, ww - 6, 18); P.R('#a83c30', x + a + 4, t + 5, ww - 8, 16); for (let q = 12; q < ww - 20; q += 40) { if (Math.abs(q + a + 9 - W / 2) < 34) continue; serpentHead(P, x + a + q, t + 5, 1); const e = x + a + q + 28; if (Math.abs(q + a + 28 - W / 2) > 28 && q + 34 < ww) { P.R(OUT, e - 6, t + 6, 13, 13); P.R('#6ac0a0', e - 5, t + 7, 11, 11); P.disc('#ffe0a0', e - 2, t + 12, 2); P.disc('#ffe0a0', e + 3, t + 12, 2); P.R('#a83828', e - 4, t + 16, 9, 1); } } P.R('#d8a878', x + a, t + 24, ww, 10); for (let q = 2; q < ww; q += 7) P.R('#a8745a', x + a + q + (k % 2) * 3, t + 27 + (q % 3), 4, 2); P.R('rgba(60,20,50,.2)', x + a + ww * 0.8, t, ww * 0.2, 34); }
      for (let q = 0; q < 98; q++) P.R(q % 4 === 0 ? '#8a5a48' : q % 4 === 1 ? '#fbe0b4' : '#e0b484', x + W / 2 - 18, Y - 98 + q, 36, 1); for (const e of [-26, 18]) { P.R(OUT, x + W / 2 + e - 1, Y - 99, 10, 99); P.R('#dcae80', x + W / 2 + e, Y - 98, 8, 98); P.R('#fbe0b4', x + W / 2 + e, Y - 98, 1, 98); for (let q = 0; q < 3; q++) serpentHead(P, x + W / 2 + e - 5, Y - 88 + q * 32, 1); } }
    pepperTree(P, 790, Y, 70, 5);
    /* a palace with carved square pillars and a comb of stone years on its roof */
    { const x = 832, W = 104, t = Y - 62; P.R(OUT, x - 1, t - 1, W + 2, 63); P.R('#c88c64', x, t, W, 62); P.R('#f8d8a4', x, t, W, 2); P.R('#a83c30', x, t + 5, W, 9); for (let q = 4; q < W - 6; q += 12) { P.R('#ffe0a0', x + q, t + 7, 6, 1); P.R('#ffe0a0', x + q, t + 7, 1, 5); P.R('#ffe0a0', x + q + 3, t + 9, 3, 1); P.R('#ffe0a0', x + q + 5, t + 9, 1, 3); } P.R('#5a3040', x + 2, t + 18, W - 4, 40); for (const q of [0, 24, 48, 72, 94]) { P.R(OUT, x + q, t + 17, 12, 42); P.R('#e0b488', x + q + 1, t + 17, 9, 42); P.R('#fbe0b4', x + q + 1, t + 17, 1, 42); P.R('#a83c30', x + q + 3, t + 22, 5, 9); P.R('#3f9a7a', x + q + 4, t + 24, 3, 3); P.R('#a87458', x + q + 3, t + 36, 5, 1); P.R('#a87458', x + q + 3, t + 42, 5, 1); } for (let q = 3; q < W - 8; q += 14) { P.R(OUT, x + q, t - 9, 9, 9); P.R('#e0b488', x + q + 1, t - 8, 7, 8); P.R('#a83c30', x + q + 3, t - 6, 3, 3); } P.R('#a8745a', x, Y - 4, W, 4); }
    haze(P, 'rgba(255,206,150,.20)', 0, 200); haze(P, 'rgba(240,190,140,.16)', 140, 60);
  }
  function sunNear(P, w) {
    S.ridge(P, w, 184, [[1, 3, 0]], '#8a7a44', 200, { rim: '#d8b868', tuft: '#a89450' });
    for (const [x, h] of [[70, 40], [420, 48], [640, 34], [900, 44]]) nopal(P, x, 190, h, '#4f8a50'); for (const [x, s] of [[150, 22], [300, 26], [520, 20], [780, 26], [990, 20]]) agave(P, x, 191, s, '#5a9a8a');
    /* a low wall of loose stones; dry grass with small yellow flowers */
    rubble(P, 196, 178, 74, 14, '#8a6450', 6); P.R(OUT, 195, 177, 76, 1); P.R('#e0b080', 196, 178, 74, 1); rubble(P, 700, 180, 56, 12, '#8a6450', 9); P.R(OUT, 699, 179, 58, 1); P.R('#e0b080', 700, 180, 56, 1);
    S.grass(P, 0, 192, w, '#b89a48', 4); S.flowers(P, 340, 191, 50, ['#ffd35c', '#ff9a4a'], 6); S.flowers(P, 836, 191, 40, ['#ffd35c', '#f078b0'], 9); haze(P, 'rgba(90,40,80,.24)', 130, 70);
  }
  const wrap3 = (brickC, shelfC, legs, ground) => (P, t, tx, ty, i) => { if (t === 2) return void K.brick(P, tx, ty, i, brickC); if (t === 7) return void K.shelf(P, tx, ty, i, shelfC, legs); ground(P, tx, ty, i); };
  const teoTile = wrap3('#a83c30', '#b87a48', '#e8b04a', (P, tx, ty, i) => {
    const c = '#74463e', h = i.h, J = '#56323a'; P.R(J, 0, 0, 16, 16);   /* fitted field stones, two courses a block */
    for (const [y0, k] of [[0, 0], [8, 1]]) { const v = K.hash(tx, ty * 2 + k) % 3, cut = [[0, 7, 9, 7], [0, 10, 12, 4], [0, 4, 6, 10]][v]; for (const [a, w] of [[cut[0], cut[1] - 1], [cut[2] - 1, cut[3] + (cut[2] + cut[3] > 15 ? 0 : 0)]]) { const q = lit(['#74463e', '#7e4e44', '#6a4242', '#7a4a3c'][K.hash(tx * 3 + a, ty * 5 + k) % 4], 0); P.R(q, a, y0 + 1, w, 6); P.R(q, a + 1, y0, w - 2, 7); P.R(lit(q, 0.2), a + 1, y0, w - 2, 1); P.R(lit(q, 0.1), a, y0 + 1, 1, 4); P.R(lit(q, -0.26), a + 1, y0 + 6, w - 1, 1); if ((a + h) % 3 === 0) P.R(lit(q, -0.18), a + 2, y0 + 3, 2, 1); } P.R('#a87a62', cut[2] - 1, y0 + 6, 1, 1); if (h % 3 === k) P.R('#a87a62', 14, y0 + 7, 2, 1); }
    if (i.l) P.R('#c8946c', 0, 0, 1, 16); if (i.r) P.R('#3a2028', 15, 0, 1, 16); if (i.d) P.R('#3a2028', 0, 14, 16, 2);
    if (i.u) { P.R('#f6dcae', 0, 0, 16, 5); P.R('#fff8dc', 0, 0, 16, 1); P.R('#dcb284', 0, 4, 16, 1); P.R('#b8402e', 0, 5, 16, 3); P.R('#e0684a', 0, 5, 16, 1); P.R(OUT, 0, 8, 16, 1); P.R('rgba(20,8,30,.25)', 0, 9, 16, 2); if (h % 4 === 0) P.R('#e0bc90', 3 + h % 8, 2, 4, 1); if (tx % 4 === 0) P.R('#dcb284', 0, 1, 1, 3); if (h % 7 === 3) { P.R('#a8a04c', 4, -3, 1, 3); P.R('#c8bc5c', 6, -4, 1, 4); P.R('#a8a04c', 8, -2, 1, 2); } }
  });
  const temploBlock = (n, d, m) => (P, w, h) => { const k = h / n; for (let i = 0; i < n; i++) tablero(P, 0, Math.round(i * k), w, Math.round((i + 1) * k) - Math.round(i * k), '#a86c50', { mural: m || '#a8382c', d: Array.isArray(d) ? d[i % d.length] : d, frame: '#f0cc9a', flat: true }); P.R('#fff8dc', 0, 0, w, 1); P.R(OUT, -1, 0, 1, h); P.R(OUT, w, 0, 1, h); };
  function birdPillar(P, w, h) {   /* a carved square pillar: a bird with a butterfly's eyes of black glass */
    P.R(OUT, -1, 0, w + 2, h + 1); P.R('#c08a64', 0, 0, w, h); P.R('#f0cc9a', 0, 0, w, 6); P.R('#fff8dc', 0, 0, w, 1); P.R('#a83c30', 0, 6, w, 3); P.R('#f0cc9a', 0, 9, 3, h - 9); P.R('#8a5444', w - 3, 9, 3, h - 9); P.R('#8a5444', 3, 9, w - 6, h - 20); P.R('#b8604a', 4, 10, w - 8, h - 22);
    for (const y of [14, 48]) { P.disc('#ffe0a0', 16, y + 8, 8); P.disc('#b8604a', 16, y + 8, 6); P.disc('#3f9a7a', 16, y + 8, 5); P.R(OUT, 14, y + 6, 4, 4); P.R('#ffffff', 14, y + 6, 1, 1); P.poly('#ffe0a0', [20, y + 9, 27, y + 12, 20, y + 13]); for (let q = 0; q < 4; q++) { P.R(q % 2 ? '#3f9a7a' : '#6ac0a0', 6 + q * 5, y + 18, 4, 9 - (q % 2) * 2); P.R('#ffe0a0', 7 + q * 5, y + 24, 2, 1); } }
    P.R('#a83c30', 0, h - 10, w, 3); P.R('#f0cc9a', 0, h - 7, w, 6); P.R(OUT, 0, h - 1, w, 1);
  }
  /* under the temple: the long tunnel they really found there, its walls glittering with fool's gold like a night sky, and the little robot that went in first */
  function underTemple(P, w, h) {
    const r = rnd(52); rubble(P, 0, 0, w, h, '#5a3838', 8, 1500); P.dark(w / 2, h, w * 0.8, 0.6, 260);
    const cave = (x, y, W, H) => { P.R(OUT, x, y + 8, W, H - 12); P.oval(OUT, x + W / 2, y + 12, W / 2, 13); P.R('#1c1838', x + 3, y + 12, W - 6, H - 19); P.oval('#1c1838', x + W / 2, y + 14, W / 2 - 4, 11); P.R('#4a3240', x + 3, y + H - 9, W - 6, 5); P.R('#a87a5c', x + 3, y + H - 9, W - 6, 1); for (let i = 0; i < W * H / 90; i++) { const a = x + 5 + r(W - 10), b = y + 8 + r(H - 22); P.R(['#ffe08a', '#c8b070', '#fff6d0'][i % 3], a, b, 1, 1); if (i % 9 === 0) P.star('rgba(255,224,138,.5)', a, b, 1); } };
    cave(0, 30, 330, 66); P.R('#1c1838', 0, 42, 6, 45); cave(360, 20, 170, 84); P.R('#1c1838', 320, 52, 50, 34); P.R('#a87a5c', 318, 87, 54, 1); P.R('#4a3240', 318, 88, 54, 4);
    /* pots, shells, a jade figure */
    const pot = (x, y, c) => { P.oval(OUT, x, y - 6, 7, 7); P.oval(c, x, y - 6, 6, 6); P.oval(lit(c, 0.35), x - 2, y - 8, 2, 2); P.R(OUT, x - 4, y - 15, 8, 4); P.R(c, x - 3, y - 14, 6, 3); P.R(OUT, x - 2, y - 8, 1, 1); P.R(OUT, x + 2, y - 8, 1, 1); P.R(OUT, x - 1, y - 5, 3, 1); };
    for (const [x, c] of [[24, '#c8744a'], [44, '#a85a3c'], [62, '#d89060'], [250, '#c8744a'], [272, '#8a6a5a']]) pot(x, 87, c); for (const x of [90, 110, 232]) { P.poly('#f8e0cc', [x, 87, x + 3, 76, x + 8, 73, x + 12, 80, x + 10, 87]); P.R('#e8a090', x + 4, 80, 5, 4); P.R(OUT, x, 87, 11, 1); }
    /* the robot, a lamp on its head */
    P.glow('#ffe9b0', 168, 74, 60, 0.6); P.poly('rgba(255,236,170,.22)', [176, 72, 226, 52, 226, 90]); P.R(OUT, 146, 74, 30, 10); P.R('#e8a03c', 147, 75, 28, 8); P.R('#ffd98a', 147, 75, 28, 1); for (const x of [148, 156, 164]) { P.disc(OUT, x + 3, 85, 4); P.disc('#8a8a98', x + 3, 85, 2); } P.R('#8a8a98', 158, 64, 2, 10); P.R(OUT, 153, 58, 13, 8); P.R('#c8d0e0', 154, 59, 11, 6); P.R('#8af0ff', 156, 60, 3, 3); P.R('#8af0ff', 161, 60, 3, 3); P.R('#fff6d0', 165, 60, 3, 4);
    /* the last room: four green stone people looking at a tiny land with silver lakes */
    P.glow('#8ae0d0', 445, 80, 60, 0.35); for (const [x, hh] of [[382, 34], [404, 40], [478, 40], [502, 34]]) { P.R(OUT, x - 1, 94 - hh, 13, hh + 1); P.R('#3f9a7a', x, 95 - hh, 11, hh - 1); P.R('#8ae0b8', x, 95 - hh, 2, hh - 1); P.R(OUT, x + 2, 100 - hh, 2, 1); P.R(OUT, x + 7, 100 - hh, 2, 1); P.R('#2a5a54', x + 4, 103 - hh, 3, 1); P.R('#2a5a54', x, 108 - hh, 11, 1); P.R('#ffe08a', x + 4, 110 - hh, 3, 3); } P.poly('#8a5a48', [424, 95, 434, 84, 442, 92, 450, 82, 462, 95]); P.R('#e0f0f8', 420, 92, 14, 2); P.R('#ffffff', 422, 92, 6, 1); P.R('#e0f0f8', 450, 93, 16, 2); P.R('#ffffff', 453, 93, 7, 1);
    /* deeper: a room of murals, a room where the diggers have tea, a jaguar with its paper */
    const F = ['#5a2430', '#8a3c38', '#b8604a'], fr = '#c89468';
    room(P, 40, 140, 130, 62, F, fr, (x, y, W) => { P.R('#a8382c', x, y - 34, W, 22); P.R('#ffe0a0', x, y - 35, W, 1); P.R('#ffe0a0', x, y - 12, W, 1); for (let k = 0; k < 4; k++) serpentHead(P, x + 8 + k * 31, y - 31, 1); P.R('#6a4040', x, y - 4, W, 4); }, { lamp: false });
    room(P, 230, 140, 120, 62, ['#6a4a3a', '#a8744a', '#d8a86a'], fr, (x, y, W) => { P.R(OUT, x + 34, y - 18, 52, 4); P.R('#c88a50', x + 35, y - 17, 50, 2); P.R(OUT, x + 40, y - 14, 3, 14); P.R(OUT, x + 78, y - 14, 3, 14); for (const [a, c, hat] of [[16, '#3f8a6a', '#ffd35c'], [94, '#c8465a', '#f0e8d8']]) { P.R(OUT, x + a - 1, y - 28, 13, 28); P.R('#d89a6a', x + a + 1, y - 25, 9, 7); P.R(hat, x + a, y - 28, 11, 4); P.R(hat, x + a - 2, y - 25, 15, 1); P.R(c, x + a, y - 18, 11, 10); P.R('#3a3458', x + a + 1, y - 8, 4, 8); P.R('#3a3458', x + a + 6, y - 8, 4, 8); P.R(OUT, x + a + 3, y - 22, 1, 1); P.R(OUT, x + a + 7, y - 22, 1, 1); } P.R('#ffffff', x + 48, y - 23, 7, 5); P.R('#ffffff', x + 66, y - 23, 7, 5); P.R('#f8f0d8', x + 56, y - 20, 9, 2); });
    room(P, 400, 140, 110, 62, ['#2a3a4a', '#3a6a6a', '#5a9a84'], fr, (x, y) => { const X = x + 34; P.R(OUT, X - 2, y - 14, 46, 14); P.R('#a83c30', X - 1, y - 13, 44, 12); P.R('#e8705a', X - 1, y - 13, 44, 1); P.oval(OUT, X + 24, y - 20, 17, 9); P.oval('#f0a83c', X + 24, y - 20, 16, 8); P.disc(OUT, X + 7, y - 26, 9); P.disc('#f0a83c', X + 7, y - 26, 8); P.disc('#f0a83c', X + 1, y - 33, 3); P.disc('#f0a83c', X + 13, y - 33, 3); P.R(OUT, X + 4, y - 28, 2, 2); P.R(OUT, X + 10, y - 28, 2, 2); P.R('#fff0d0', X + 4, y - 24, 8, 4); P.R(OUT, X + 7, y - 25, 3, 1); for (let q = 0; q < 9; q++) P.R('#6a3a1c', X + 14 + (q * 7) % 24, y - 26 + (q * 5) % 10, 2, 2); P.ln('#f0a83c', X + 40, y - 18, X + 47, y - 28, 2); });
    for (let i = 0; i < 16; i++) { const x = r(w), y = 230 + r(170); if (i % 4 === 0) { P.oval(OUT, x, y, 9, 7); P.oval('#8a6a5c', x, y, 8, 6); P.R('#c8a088', x - 4, y - 3, 5, 1); } else if (i % 4 === 1) { P.poly('#2c2a3c', [x, y, x + 5, y - 12, x + 9, y]); P.R('#8a8aa8', x + 4, y - 8, 1, 7); } else pot(x, y, ['#a85a3c', '#8a5a4a'][i % 2]); }
    P.oval(OUT, 280, 322, 70, 36); P.oval('#241c3c', 280, 322, 66, 32); P.fadeV(222, 330, 116, 14, ['#3f8aa0', '#24507a'], 4); P.R('#a8f0e8', 224, 330, 112, 1); axolotl(P, 256, 338, '#ffb0c8'); P.glow('#6ad0d0', 280, 330, 70, 0.3);
  }
  const dress142 = [
    { at: [18, 8, 20, 11], m: [1, 0, 1, 0], paint: temploBlock(2, ['disc', 'wave']) }, { at: [15, 10, 17, 11], m: [1, 0, 1, 0], paint: temploBlock(1, 'wave', '#2f7a68') }, { at: [21, 10, 23, 11], m: [1, 0, 1, 0], paint: temploBlock(1, 'wave', '#2f7a68') },
    { at: [51, 8, 54, 11], m: [1, 0, 1, 0], paint: temploBlock(2, ['snake', 'disc']) },
    { at: [84, 3, 90, 11], m: [1, 0, 1, 0], paint: temploBlock(4, ['disc', 'snake', 'wave', 'snake']) },
    { at: [120, 10, 122, 11], m: [1, 0, 1, 0], paint: temploBlock(1, 'disc', '#2f7a68') }, { at: [123, 8, 125, 11], m: [1, 0, 1, 0], paint: temploBlock(2, ['snake', 'wave']) }, { at: [126, 10, 128, 11], m: [1, 0, 1, 0], paint: temploBlock(1, 'disc', '#2f7a68') },
    { at: [133, 2, 134, 7], m: [1, 0, 1, 1], paint: birdPillar },
    { at: [165, 3, 173, 11], m: [1, 0, 1, 0], paint: temploBlock(4, ['snake', 'disc', 'wave', 'disc']) }
  ];

  /* ======================= 14-3 XOCHIMILCO: painted boats between the floating gardens, a fresh morning ======================= */
  /* what is painted at (x, y, w, h) of this strip becomes a small picture of its own, for live() to move about */
  function grab(P, x, y, w, h, dy) { const c = document.createElement('canvas'), k = P.g.canvas; c.width = w; c.height = h; c.getContext('2d').drawImage(k, x, y - dy, w, h, 0, 0, w, h); P.g.clearRect(x, y, w, h); return c; }
  function ahuejote(P, x, y, h, c) {   /* the slim willows that hold the islands together */
    const r = rnd(Math.round(x) * 5 + h), W = Math.max(4, h * 0.11); P.R(OUT, x - 2, y - h * 0.3, 5, h * 0.3); P.R('#7a5a48', x - 1, y - h * 0.3, 3, h * 0.3); P.oval(lit(c, -0.6), x, y - h * 0.56, W + 1, h * 0.45 + 1); P.oval(lit(c, -0.18), x, y - h * 0.56, W, h * 0.45); P.oval(c, x - W * 0.24, y - h * 0.58, W * 0.66, h * 0.4); for (let i = 0; i < h * 0.8; i++) { const f = r(), b = y - h * (0.14 + f * 0.84), e = W * Math.sin(Math.min(1, f + 0.12) * PI) * 1.05; P.R(i % 3 ? lit(c, 0.26) : lit(c, -0.34), x + r(-1, 0.9) * e, b, 1, 2 + r(3)); }
  }
  function person(P, x, y, shirt, hair, o) { o = o || {}; const sk = o.skin || '#d89a6a'; P.R(OUT, x - 1, y - 15, 9, 15); P.R(hair, x, y - 14, 7, 3); P.R(sk, x + 1, y - 12, 5, 4); P.R(OUT, x + 2, y - 11, 1, 1); P.R(OUT, x + 5, y - 11, 1, 1); P.R(shirt, x, y - 8, 7, 8); P.R(lit(shirt, 0.35), x, y - 8, 1, 8); if (o.charro) { P.R('#f0e0b0', x + 3, y - 8, 1, 4); P.R('#e8465a', x + 2, y - 8, 3, 1); } if (o.hat) { P.R(OUT, x - 4, y - 15, 15, 3); P.R(o.hat, x - 3, y - 15, 13, 1); P.R(OUT, x, y - 19, 7, 5); P.R(o.hat, x + 1, y - 18, 5, 4); P.R(lit(o.hat, 0.5), x - 3, y - 15, 13, 1); } }
  function trajinera(P, x, y, W, name, C, on) {   /* x, y: the bow at the water line. C: [hull, roof, boards, flowers] */
    const [hu, ro, bo, fl] = C, t = y - 48;
    P.poly(OUT, [x - 1, y - 13, x + 9, y + 4, x + W - 9, y + 4, x + W + 1, y - 13, x + W - 8, y - 8, x + 8, y - 8]); P.poly(hu, [x + 1, y - 11, x + 10, y + 3, x + W - 10, y + 3, x + W - 1, y - 11, x + W - 8, y - 7, x + 8, y - 7]); P.R(lit(hu, 0.4), x + 7, y - 7, W - 14, 1); P.R(lit(hu, -0.3), x + 11, y + 1, W - 22, 2); for (let q = 12; q < W - 14; q += 9) { P.poly(fl[(q / 9 | 0) % fl.length], [x + q, y - 4, x + q + 4, y - 1, x + q + 8, y - 4]); P.R('#ffffff', x + q + 4, y - 4, 1, 1); }
    /* posts, the people at the long table */
    P.fadeV(x + 14, t + 14, W - 28, 27, [fade(ro, 0.9).replace(/rgba?\(([^)]*),[^,]*\)/, (m, v) => '#' + v.split(',').map((q) => Math.round(+q * 0.42 + 40).toString(16).padStart(2, '0')).join('')), lit(ro, -0.35)], 4);
    on(x + 18, y - 8, W - 36);
    for (const q of [12, Math.round(W / 2) - 1, W - 15]) { P.R(OUT, x + q - 1, t + 8, 5, 33); P.R('#f0c050', x + q, t + 8, 3, 33); P.R('#fff0b0', x + q, t + 8, 1, 33); }
    /* the roof: a low barrel of boards */
    P.poly(OUT, [x + 4, t + 14, x + 10, t + 5, x + W * 0.3, t, x + W * 0.7, t, x + W - 10, t + 5, x + W - 4, t + 14]); P.poly(ro, [x + 6, t + 13, x + 11, t + 6, x + W * 0.3, t + 1, x + W * 0.7, t + 1, x + W - 11, t + 6, x + W - 6, t + 13]); P.poly(lit(ro, 0.22), [x + 11, t + 6, x + W * 0.3, t + 1, x + W * 0.7, t + 1, x + W * 0.8, t + 4, x + 14, t + 7]); for (let q = 14; q < W - 14; q += 6) P.R(lit(ro, -0.2), x + q, t + 3, 1, 10); for (let q = 6; q < W - 8; q += 6) { P.R(fl[(q / 6 | 0) % fl.length], x + q, t + 13, 5, 3); P.R('#ffffff', x + q + 2, t + 14, 1, 1); }
    /* the great painted arch over the bow, all paper flowers, with her name */
    const aw = 54, ax = x + 3; P.clip(ax - 2, t - 34, aw + 4, 34 + 24, () => { P.oval(OUT, ax + aw / 2, t + 8, aw / 2 + 1, 33); P.oval(fl[0], ax + aw / 2, t + 8, aw / 2, 32); for (let a = 0; a <= 26; a++) { const q = PI + a / 26 * PI, X = ax + aw / 2 + Math.cos(q) * (aw / 2 - 3), Y = t + 8 + Math.sin(q) * 29, c = fl[a % fl.length]; P.disc(lit(c, -0.3), X, Y + 1, 3); P.disc(c, X, Y, 3); P.R('#fff6d0', X - 1, Y - 1, 2, 2); } P.oval(OUT, ax + aw / 2, t + 8, aw / 2 - 6, 25); P.oval(bo, ax + aw / 2, t + 8, aw / 2 - 7, 24); });
    P.R(OUT, ax - 1, t + 1, aw + 2, 14); P.R(bo, ax, t + 2, aw, 12); P.R(lit(bo, 0.4), ax, t + 2, aw, 1); P.big(name, ax + aw / 2 - name.length * 3.5 + 1, t + 5, lit(bo, -0.7), 1, true); for (let a = 0; a < 7; a++) { const q = PI + (a + 0.5) / 7 * PI; P.ln(fl[1], ax + aw / 2 + Math.cos(q) * 7, t - 1 + Math.sin(q) * 6, ax + aw / 2 + Math.cos(q) * 14, t - 1 + Math.sin(q) * 12, 2); } P.clip(ax, t - 30, aw, 30, () => { P.disc(fl[1], ax + aw / 2, t + 1, 6); P.disc(lit(fl[1], 0.4), ax + aw / 2 - 1, t - 1, 4); });
  }
  const BOATS = [];
  function canalSky(P, w) { P.fadeV(0, -400, w, 592, [[0, '#2a7ec8'], [0.55, '#4aaae4'], [0.78, '#8edcf0'], [0.92, '#dcf8ec'], [1, '#fff8d8']], 42); S.sun(P, Math.round(w * 0.3), 58, 12, '#fff4b8'); }
  function canalFar(P, w) {
    const C = ['#a8d8e8', '#dcf2f6', '#fbffff']; S.cloud(P, 60, 88, 40, C, 2); S.cloud(P, 300, 60, 50, C, 5); S.cloud(P, 560, 96, 36, C, 6); S.cloud(P, 420, -70, 60, C, 4); S.cloud(P, 120, -120, 50, C, 7); S.cloud(P, 600, -220, 56, C, 3);
    twoVolcanoes(P, 330, 150, 0.62, '#9cc8dc', '#fbffff', {}); S.ridge(P, w, 146, [[4, 2, 1], [2, 6, 0]], '#a4d4d0', 200, { rim: '#c8ece0' });
  }
  function canalTrees(P, w) {
    for (let i = 0; i < 58; i++) ahuejote(P, i * (w / 58) + (i * 13) % 7, 164, 44 + (i * 17) % 30, ['#8cc8a4', '#9cd0a0', '#80bca0'][i % 3]); P.R('#8cc49c', 0, 158, w, 40);
    for (const x of [90, 380, 560]) { P.R('#6a9a94', x - 1, 144, 42, 16); P.R('#e8f8f4', x, 145, 40, 14); for (let q = 0; q < 40; q += 6) P.R('#b8dcd8', x + q, 145, 1, 14); P.oval('#e8f8f4', x + 20, 146, 20, 6); P.R('#ffffff', x + 6, 141, 22, 1); }   /* glass houses full of flowers */
    haze(P, 'rgba(200,240,236,.4)', 0, 200);
  }
  function canalBank(P, w) {   /* the islands: beds of flowers, corn, a reed hut, a heron; the canal in front of them */
    const Y = 162, r = rnd(12); P.R('#5a4a3c', 0, Y - 4, w, 10); P.R('#6cb858', 0, Y - 8, w, 6); P.R('#a8e07c', 0, Y - 8, w, 1);
    for (const [x, h] of [[14, 96], [38, 84], [204, 104], [232, 88], [252, 98], [468, 92], [492, 106], [690, 100], [716, 86], [738, 96], [900, 90], [926, 104]]) ahuejote(P, x, Y - 5, h, '#4f9a54');
    for (const [x, W, c] of [[62, 130, ['#ff9a1c', '#ffc43c']], [280, 84, ['#f078b0', '#ffc8dc']], [520, 74, ['#e8465a', '#ff9a90']], [600, 76, ['#ffffff', '#ffe9a0']], [768, 120, ['#c078e8', '#ff9a1c']]]) for (let k = 0; k < 2; k++) for (let q = 0; q < W; q += 5) { const a = x + q + k * 2, b = Y - 14 + k * 5 + (q * 7 % 3); P.R('#3f8a4a', a, b + 2, 3, 5); P.disc(lit(c[k], -0.28), a + 1, b + 1, 2); P.disc(c[k], a + 1, b, 2); P.R(lit(c[k], 0.5), a, b - 1, 1, 1); }
    for (let q = 0; q < 90; q += 7) { const a = 374 + q, h = 30 + (q * 5) % 9; P.R('#3f8a44', a, Y - 6 - h, 2, h); P.ln('#7cc060', a, Y - 10 - h * 0.4, a - 6, Y - 4 - h * 0.6, 1); P.ln('#5aa850', a + 1, Y - 12 - h * 0.6, a + 7, Y - 8 - h * 0.7, 1); P.R('#e8c850', a - 1, Y - 10 - h, 3, 5); if (q % 14 === 0) { P.R('#f0d060', a + 2, Y - h * 0.6 - 8, 3, 6); P.R('#8a4a2a', a + 3, Y - h * 0.6 - 10, 1, 2); } }
    { const x = 128; P.R(OUT, x, Y - 40, 48, 33); P.R('#c89a5a', x + 1, Y - 39, 46, 31); for (let q = 2; q < 46; q += 3) P.R('#a87a44', x + q, Y - 39, 1, 31); P.poly(OUT, [x - 9, Y - 37, x + 14, Y - 62, x + 34, Y - 62, x + 57, Y - 37]); P.poly('#d8b060', [x - 7, Y - 38, x + 15, Y - 61, x + 33, Y - 61, x + 55, Y - 38]); for (let q = 0; q < 22; q += 4) P.R('#a8803c', x + 14 - q, Y - 60 + q, 20 + q * 2, 1); for (let q = -6; q < 54; q += 3) P.R('#b88c48', x + q, Y - 38, 2, 3 + (q & 1)); P.R(OUT, x + 17, Y - 30, 14, 23); P.R('#5a3a34', x + 18, Y - 29, 12, 22); P.R('#ffcf7a', x + 20, Y - 26, 8, 5); }
    { const x = 636, y = Y - 8; P.R('#e89a4a', x, y - 7, 1, 8); P.R('#e89a4a', x + 3, y - 7, 1, 8); P.oval(OUT, x + 1, y - 11, 8, 5); P.oval('#ffffff', x + 1, y - 11, 7, 4); P.R('#c8d8e4', x + 2, y - 10, 7, 2); P.ln('#ffffff', x - 5, y - 13, x - 7, y - 21, 2); P.R('#ffffff', x - 9, y - 23, 4, 3); P.R('#f0b03c', x - 14, y - 22, 5, 1); P.R(OUT, x - 8, y - 22, 1, 1); }   /* a white heron */
    for (let x = 0; x < w; x += 6) { P.R('#4a3428', x, Y + 1, 3, 9); P.R('#8a6a4a', x, Y + 1, 1, 8); } 
    P.fadeV(0, Y + 8, w, 26, ['#5ac0b0', '#3f9a9c', '#2f7a8c'], 7); P.R('#c8fff0', 0, Y + 8, w, 1); for (let i = 0; i < 90; i++) P.R(i % 3 ? 'rgba(200,255,240,.35)' : 'rgba(30,70,90,.35)', r(w), Y + 11 + r(20), 5 + r(14), 1); for (const [x, h] of [[204, 20], [492, 20], [690, 20], [14, 20]]) for (let q = 0; q < h; q += 2) P.R('rgba(40,110,80,.4)', x - 5 + (q % 4), Y + 10 + q, 10, 1);
    haze(P, 'rgba(190,236,236,.2)', 0, 200);
  }
  function canalBoats(P, w, h) {   /* painted once, then they float by */
    const table = (P, x, y, W, set) => { P.R('#8a4a2a', x + 4, y - 6, W - 8, 2); P.R('#ffffff', x + 4, y - 7, W - 8, 1); set && set(x, y - 7); };
    const Q = [
      ['FLOR', ['#e8465a', '#f6b83c', '#ffe9a8', ['#f078b0', '#e8465a', '#ffffff']], 126, (P) => (x, y, W) => { person(P, x + 6, y - 2, '#3f8ad0', '#3a2418'); person(P, x + 22, y - 2, '#f078b0', '#2a1a1c'); person(P, x + 56, y - 2, '#4ab068', '#5a3424'); person(P, x + 72, y - 2, '#f6d43c', '#c8c0c8'); table(P, x, y, W, (a, b) => { for (const q of [16, 34, 50, 66]) { P.R('#4ab068', a + q, b - 4, 3, 4); P.R('#e8465a', a + q + 6, b - 2, 5, 2); } }); }],
      ['MUSICA', ['#2f62b8', '#e8465a', '#fff0c8', ['#f6c43c', '#3f9ad8', '#ff8ac0']], 134, (P) => (x, y, W) => { const h = '#2a2438'; for (const [q, k] of [[8, 0], [30, 1], [62, 2], [84, 3]]) { person(P, x + q, y, h, '#2a1a1c', { hat: ['#2a2438', '#8a2a3a', '#2a2438', '#e8dcc0'][k], charro: 1 }); if (k === 0) { P.R(OUT, x + q + 5, y - 7, 9, 6); P.oval('#d88a44', x + q + 6, y - 4, 4, 3); P.ln('#7a4a2a', x + q + 9, y - 5, x + q + 15, y - 9, 1); } if (k === 1) { P.R('#ffd35c', x + q + 6, y - 9, 8, 1); P.R('#ffd35c', x + q + 13, y - 11, 2, 4); } if (k === 2) { P.R('#a8502c', x + q + 5, y - 10, 5, 3); P.ln('#f0e0c0', x + q + 3, y - 12, x + q + 12, y - 6, 1); } if (k === 3) { P.oval(OUT, x + q + 4, y - 3, 7, 6); P.oval('#c87a3c', x + q + 4, y - 3, 6, 5); P.R(OUT, x + q + 3, y - 4, 3, 3); P.ln('#7a4a2a', x + q + 9, y - 6, x + q + 15, y - 13, 2); } } }],
      ['SOL', ['#3f9a68', '#f078b0', '#fff4d0', ['#ff9a1c', '#ffd35c', '#e8465a']], 112, (P) => (x, y, W) => { person(P, x + 8, y - 2, '#e8465a', '#3a2418'); person(P, x + 60, y - 2, '#3f8ad0', '#6a4028'); table(P, x, y, W, (a, b) => { P.R(OUT, a + 29, b - 11, 16, 11); P.R('#ffffff', a + 30, b - 10, 14, 10); P.R('#f078b0', a + 30, b - 10, 14, 3); P.R('#e8465a', a + 30, b - 4, 14, 1); }); for (const [q, c] of [[W - 6, '#3f8ad0'], [W, '#ffd35c'], [W - 12, '#e8465a']]) { P.ln('#f4ecdc', x + q, y - 6, x + q, y - 20); P.oval(OUT, x + q, y - 25, 5, 6); P.oval(c, x + q, y - 25, 4, 5); P.R('#ffffff', x + q - 2, y - 28, 1, 2); } }],
      ['LUNA', ['#7a4ab8', '#3f9ad8', '#ffe0ec', ['#ffffff', '#c078e8', '#f078b0']], 118, (P) => (x, y, W) => { person(P, x + 30, y, '#ff9a4a', '#2a1a1c', { hat: '#e8c878' }); for (let q = 0; q < 6; q++) { const a = x + 2 + (q < 2 ? q * 12 : 20 + q * 12), c = ['#ff9a1c', '#ffffff', '#e8465a', '#ffd35c', '#f078b0', '#ff9a1c'][q]; for (let u = 0; u < 8; u++) { P.disc(lit(c, -0.25), a + (u * 5) % 10, y - 9 - (u * 3) % 8, 2); P.disc(c, a + (u * 5) % 10, y - 10 - (u * 3) % 8, 2); } P.R('#3f8a4a', a, y - 7, 10, 3); P.R('#c88a50', a, y - 4, 10, 4); } }]
    ];
    BOATS.length = 0; Q.forEach(([n, c, W, on], i) => { trajinera(P, 6, 96, W, n, c, on(P)); haze(P, 'rgba(170,216,232,.14)', 0, 120); BOATS.push(grab(P, 0, 10, W + 12, 94, 0)); });
  }
  function canalLive(P, x, t, W, lite) {
    const n = 1000, at = [20, 270, 520, 770];
    for (let i = 0; i < 4; i++) { const c = BOATS[i]; if (!c) continue; const q = (at[i] + t * 0.06) % n, y = 93 + Math.round(Math.sin(t / 50 + i * 2) * 1.2); for (const X of [Math.round(x + q), Math.round(x + q - n)]) if (X < W && X > -c.width) { P.g.globalAlpha = 0.28; P.R('#1c4a5a', X + 12, 185, c.width - 26, 2); P.R('#1c4a5a', X + 20, 188, c.width - 48, 1); P.g.globalAlpha = 1; P.g.drawImage(c, X, y); P.g.globalAlpha = 0.6; P.R('#e8fff8', X + 6 + (t >> 4) % 4, 184, 12, 1); P.R('#e8fff8', X + c.width - 26 - (t >> 4) % 4, 184, 14, 1); P.g.globalAlpha = 1; if (i === 1 && !lite) for (let k = 0; k < 3; k++) { const f = ((t + k * 50) % 150) / 150; P.g.globalAlpha = 1 - f; const a = X + 70 + k * 16 + Math.sin(f * 8) * 4, b = y + 30 - f * 30; P.R('#fff0b0', a, b, 3, 2); P.R('#fff0b0', a + 2, b - 6, 1, 7); P.R('#fff0b0', a + 3, b - 6, 2, 1); P.g.globalAlpha = 1; } } }
    if (!lite) for (let k = 0; k < 14; k++) { const a = x + (k * 73 + (t >> 3)) % n; if (a < W) { P.g.globalAlpha = 0.3 + 0.3 * Math.sin(t / 22 + k); P.R('#e8fff4', a, 176 + (k * 5) % 14, 6 + k % 5, 1); P.g.globalAlpha = 1; } }
  }
  function canalNear(P, w) {
    const r = rnd(8); for (let i = 0; i < 70; i++) { const x = [30, 210, 470, 690, 900][i % 5] + r(54), h = 18 + r(22); P.R('#2f7a4a', x, 192 - h, 2, h); P.R('#5aa860', x, 192 - h, 1, h * 0.7); if (i % 4 === 0) { P.R('#6a3a28', x - 1, 188 - h, 4, 8); P.R('#a8643c', x - 1, 188 - h, 1, 8); } }
    for (const x of [130, 320, 380, 580, 800, 850]) { P.oval('#1f5a48', x, 189, 12, 3); P.oval('#4fa85a', x, 188, 11, 3); P.R('#8ad078', x - 7, 186, 8, 1); if (x % 60 < 30) { for (const [a, b] of [[-4, -3], [-2, -6], [1, -7], [4, -5], [6, -3]]) P.disc('#f8c8dc', x + a, 186 + b, 2); P.disc('#ffd35c', x + 1, 183, 1); } }
    for (const x of [288, 640, 968]) { P.R(OUT, x - 1, 160, 7, 34); P.R('#8a5a3a', x, 161, 5, 33); P.R('#c88a5a', x, 161, 1, 33); P.R('#e8e0d0', x - 1, 168, 7, 2); P.R('#f0c060', x, 158, 5, 3); }
    haze(P, 'rgba(20,70,90,.26)', 120, 80);
  }
  const chinampaGrass = tiles.grass({ earth: '#4e3a38', grass: '#63b84a', stone: '#7a6a62', bloom: ['#ff9a1c', '#f078b0', '#ffffff'], brick: '#c8543c', shelf: '#c8843c', legs: '#e8465a' });
  function chinampaTile(P, t, tx, ty, i) { chinampaGrass(P, t, tx, ty, i); if (t !== 1) return; if (i.h % 5 === 2 && !i.u) { P.R('#6a4a40', 2, 3, 12, 1); P.R('#a87a5c', 4, 4, 1, 8); P.R('#a87a5c', 9, 4, 1, 5); } if (i.l || i.r) { const x = i.l ? 0 : 13; P.R(OUT, x, i.u ? 6 : 0, 3, 16); P.R('#a8744a', i.l ? 0 : 14, i.u ? 6 : 0, 2, 16); P.R('#e0a870', i.l ? 0 : 14, i.u ? 6 : 0, 1, 16); } }
  const bed = (cols) => (P, w, h) => {   /* the side of an island: willow woven round stakes; flowers on it */
    P.R(OUT, -1, 0, w + 2, h); P.R('#4a2e2a', 0, 5, w, h - 5); for (let y = 7, n = 0; y < h; y += 5, n++) { P.R('#8a5a3a', 0, y, w, 4); P.R('#c08a54', 0, y, w, 1); P.R('#5a3628', 0, y + 3, w, 1); for (let x = (n % 2) * 6; x < w; x += 12) P.R('#6a4230', x, y, 3, 4); } for (let x = 1; x < w; x += 15) { P.R(OUT, x - 1, 4, 5, h - 4); P.R('#b07c4a', x, 4, 3, h - 4); P.R('#e8b478', x, 4, 1, h - 4); } P.R('#63b84a', 0, 0, w, 5); P.R('#b4ec7c', 0, 0, w, 1); P.R('#2f6a34', 0, 5, w, 1); for (let x = 1; x < w; x += 2) P.R('#63b84a', x, 6, 1, 1 + (x * 7) % 3);
    for (let x = 4; x < w - 2; x += 7) { const c = cols[(x / 7 | 0) % cols.length]; P.R('#3f8a4a', x, -4, 1, 4); P.disc(lit(c, -0.3), x, -5, 2); P.disc(c, x, -6, 2); P.R('#fff4c0', x, -6, 1, 1); }
  };
  function kinanBoat(P, w, h) {   /* a boat seen from the front, up on blocks for a new coat of paint: guess whose name she gets */
    P.R(OUT, 0, 0, w, h + 1); P.R('#e8465a', 1, 1, w - 2, 8); P.R('#ffb0a0', 0, 0, w, 1); P.R('#a82a3c', 1, 8, w - 2, 1); for (let x = 3; x < w - 4; x += 8) { P.disc('#ffd35c', x + 2, 4, 2); P.R('#ffffff', x + 2, 4, 1, 1); }
    P.R('#3f9ad8', 1, 9, w - 2, h - 34); P.R('#8ad4f8', 1, 9, w - 2, 1); const r = rnd(4), F = ['#ff9a1c', '#f078b0', '#ffffff', '#ffd35c', '#e8465a', '#c078e8'];
    P.disc('#ff9a1c', w / 2, 34, 20); for (let a = 0; a < 16; a++) { const q = a * PI / 8; P.ln('#ffd35c', w / 2 + Math.cos(q) * 13, 34 + Math.sin(q) * 13, w / 2 + Math.cos(q) * 22, 34 + Math.sin(q) * 22, 3); } P.disc('#ffd35c', w / 2, 34, 14); P.disc('#fff0a0', w / 2 - 2, 31, 9); P.R(OUT, w / 2 - 6, 31, 3, 3); P.R(OUT, w / 2 + 4, 31, 3, 3); P.R('#e8465a', w / 2 - 4, 39, 9, 1); P.R('#e8465a', w / 2 - 5, 38, 1, 1); P.R('#e8465a', w / 2 + 5, 38, 1, 1); P.R('#ff8a6a', w / 2 - 9, 36, 3, 2); P.R('#ff8a6a', w / 2 + 7, 36, 3, 2);
    for (let i = 0; i < 56; i++) { const s = i % 2 ? 1 : -1, x = w / 2 + s * (26 + r(34)), y = 14 + r(42), c = F[i % 6]; P.disc(lit(c, -0.32), x, y + 1, 3); P.disc(c, x, y, 3); P.R('#fff6d0', x - 1, y - 1, 2, 2); } for (let i = 0; i < 18; i++) { const s = i % 2 ? 1 : -1; P.R('#3f9a5a', w / 2 + s * (28 + r(32)), 16 + r(40), 4, 2); }
    P.R(OUT, 10, 58, w - 20, 21); P.R('#fff0c8', 11, 59, w - 22, 19); P.R('#ffffff', 11, 59, w - 22, 1); P.R('#d8b888', 11, 77, w - 22, 1); P.big('KINAN', 30, 62, '#e8465a', 2, true); P.big('KINAN', 29, 61, '#c8203c', 2, true); P.star('#3f9ad8', 19, 68, 3); P.star('#3f9ad8', w - 20, 68, 3);
    P.R('#f0c050', 1, 9, 5, h - 34); P.R('#fff0b0', 1, 9, 1, h - 34); P.R('#f0c050', w - 6, 9, 5, h - 34); P.R('#a87a24', w - 2, 9, 1, h - 34);
    P.R(OUT, 0, h - 27, w, 27); P.R('#4ab068', 1, h - 26, w - 2, 24); P.R('#a8f0b0', 1, h - 26, w - 2, 1); P.R('#2a7a4a', 1, h - 6, w - 2, 5); for (let x = 4; x < w - 8; x += 12) { P.poly(F[(x / 12 | 0) % 6], [x, h - 20, x + 5, h - 10, x + 10, h - 20]); P.R('#ffffff', x + 4, h - 18, 2, 2); }
    for (const x of [8, w - 22]) { P.R(OUT, x - 1, h, 16, 16); P.R('#a8744a', x, h, 14, 16); P.R('#e0a870', x, h, 14, 1); P.R('#7a4a30', x, h + 7, 14, 1); } P.R('#c8ccd8', w / 2 + 20, h + 7, 8, 9); P.R('#e8465a', w / 2 + 20, h + 7, 8, 2); P.R('#e8465a', w / 2 + 22, h + 9, 2, 4);
  }
  function mooring(P, w, h) {   /* a painted post, ropes and flowers round it */
    P.R(OUT, -1, 0, w + 2, h + 1); for (let y = 0; y < h; y += 16) { const c = ['#f078b0', '#ffd35c', '#3f9ad8', '#e8465a', '#4ab068', '#f08a3c'][(y / 16) % 6]; P.R(c, 0, y, w, 16); P.R(lit(c, 0.3), 0, y, 3, 16); P.R(lit(c, -0.24), w - 6, y, 6, 16); P.R('#fff4dc', 0, y + 14, w, 2); P.star('#fff4dc', 15, y + 7, 3); } P.R('#fff4dc', 0, 0, w, 3); P.R('#ffffff', 0, 0, w, 1); for (let q = 0; q < 34; q++) { const x = -1 + (q * 4) % 34, y = 30 + (q >> 3) * 12 + Math.sin(q / 8 * PI) * 5 + (q % 8), c = ['#ff9a1c', '#ffffff', '#f078b0'][q % 3]; if (y > h - 6) continue; P.disc('#3f8a4a', x, y + 2, 2); P.disc(c, x, y, 2); P.R('#fff6d0', x, y, 1, 1); } P.R(OUT, 0, h - 1, w, 1);
  }
  function underCanal(P, w, h) {   /* below the islands: roots, and the axolotls at home */
    const r = rnd(63); P.fadeV(0, 0, w, h, ['#4a3a3c', '#2f3a48', '#1f3450', '#182a4a'], 24); for (let i = 0; i < 70; i++) { const x = r(w), y = r(h); P.oval(lit('#3a3a48', r(-0.3, 0.1)), x, y, 5 + r(9), 3 + r(4)); }
    for (let i = 0; i < 26; i++) { let x = r(w), y = 0; const n = 8 + r(26); for (let q = 0; q < n; q++) { const a = x + r(-5, 5), b = y + 4 + r(4); P.ln(q < n * 0.4 ? '#a87a5c' : '#c89a74', x, y, a, b, q < n * 0.4 ? 2 : 1); x = a; y = b; } }
    const pool = (x, y, W, H, what) => { P.glow('#4ad8d8', x + W / 2, y + H / 2, W * 0.8, 0.3); P.round(OUT, x - 5, y - 5, W + 10, H + 10); P.round('#8a6a5c', x - 4, y - 4, W + 8, H + 8); P.R('#c8a088', x - 2, y - 4, W + 4, 1); P.R(OUT, x - 1, y - 1, W + 2, H + 2); P.fadeV(x, y, W, H, ['#6ae0d0', '#3aa8b8', '#2a7498'], 8); P.R('#5a4a4c', x, y + H - 5, W, 5); P.R('#a88a7a', x, y + H - 5, W, 1); for (let i = 0; i < W / 9; i++) P.R('rgba(255,255,255,.4)', x + r(W), y + 3 + r(H - 14), 2, 2); P.clip(0, y, w, H, () => what(x, y + H - 5, W)); P.R('#e8fffa', x, y, W, 1); };
    pool(28, 46, 150, 74, (x, y) => { P.R(OUT, x + 48, y - 20, 50, 4); P.R('#e0a060', x + 49, y - 19, 48, 2); P.R(OUT, x + 56, y - 16, 3, 16); P.R(OUT, x + 88, y - 16, 3, 16); P.R('#ffffff', x + 58, y - 26, 8, 6); P.R('#e8465a', x + 58, y - 24, 8, 1); P.R('#ffffff', x + 80, y - 26, 8, 6); P.R('#3f8ad0', x + 80, y - 24, 8, 1); P.R('#f0d0a0', x + 69, y - 23, 8, 3); axolotl(P, x + 6, y - 20, '#ffb0c8'); axolotl(P, x + 104, y - 20, '#ffd8b0', { gill: '#f08a4a' }); axolotl(P, x + 60, y - 44, '#d8c0e8', { gill: '#9a62d0' }); });
    pool(232, 58, 130, 66, (x, y) => { P.R(OUT, x + 6, y - 46, 46, 28); P.R('#2f6a4a', x + 8, y - 44, 42, 24); P.text('A+B', x + 13, y - 39, '#f4f8f0'); P.R('#f4f8f0', x + 13, y - 30, 24, 1); P.R('#ffd35c', x + 40, y - 38, 5, 5); axolotl(P, x + 58, y - 34, '#a89ab0', { gill: '#6a4a8a' }); for (const q of [6, 44, 84]) { P.R('#c88a50', x + q, y - 6, 26, 3); } axolotl(P, x + 8, y - 13, '#ffb0c8'); axolotl(P, x + 82, y - 13, '#ffb0c8'); });
    pool(400, 40, 100, 70, (x, y) => { P.R(OUT, x + 14, y - 14, 66, 12); P.R('#9a62d0', x + 15, y - 13, 64, 10); P.R('#ffffff', x + 16, y - 20, 18, 8); for (let q = 0; q < 6; q++) P.star('#ffe08a', x + 40 + q * 7, y - 8 + (q % 2) * 2, 1); axolotl(P, x + 22, y - 18, '#ffb0c8'); P.R('#9a62d0', x + 36, y - 16, 43, 9); P.text('Z', x + 14, y - 38, '#e8fffa'); P.text('Z', x + 7, y - 46, '#e8fffa'); });
    pool(90, 176, 170, 80, (x, y) => { for (let i = 0; i < 7; i++) for (let q = 0; q < 24 + (i * 7) % 20; q += 3) P.R(q % 6 ? '#2f9a6a' : '#6ad08a', x + 10 + i * 24 + Math.sin(q / 6 + i) * 3, y - q, 2, 3); axolotl(P, x + 30, y - 50, '#ffb0c8'); axolotl(P, x + 96, y - 34, '#ffd8b0', { gill: '#f08a4a' }); for (const [a, b] of [[70, 58], [80, 52], [90, 60], [130, 60]]) { P.poly('#ffd35c', [x + a, y - b, x + a + 7, y - b - 3, x + a + 7, y - b + 3]); P.oval('#ff9a3c', x + a + 9, y - b, 5, 3); P.R(OUT, x + a + 11, y - b - 1, 1, 1); } });
    pool(330, 190, 150, 70, (x, y) => { P.R(OUT, x + 46, y - 34, 58, 5); P.R('#e8465a', x + 47, y - 33, 56, 3); axolotl(P, x + 12, y - 16, '#d8c0e8', { gill: '#9a62d0' }); axolotl(P, x + 96, y - 16, '#ffb0c8'); P.poly(OUT, [x + 58, y, x + 70, y - 18, x + 82, y - 18, x + 94, y]); P.poly('#c8744a', [x + 60, y, x + 71, y - 17, x + 81, y - 17, x + 92, y]); });
    for (let i = 0; i < 26; i++) { const x = r(w), y = 290 + r(120); P.oval(OUT, x, y, 6, 4); P.oval(['#6a7a8a', '#8a7a7a', '#5a6a80'][i % 3], x, y, 5, 3); P.R('rgba(255,255,255,.3)', x - 3, y - 2, 3, 1); } pool(200, 316, 180, 60, (x, y) => { axolotl(P, x + 20, y - 24, '#ffb0c8'); axolotl(P, x + 74, y - 14, '#ffb0c8'); axolotl(P, x + 124, y - 26, '#ffb0c8'); });
  }
  const dress143 = [
    ...[[12, 0], [25, 1], [54, 2], [67, 0], [113, 1], [128, 2], [180, 0], [193, 1]].map(([x, k]) => ({ at: [x, 9, x + 2, 11], m: [1, 9, 1, 0], paint: bed([['#ff9a1c', '#ffd35c'], ['#f078b0', '#ffffff'], ['#e8465a', '#ff9a1c', '#c078e8']][k]) })),
    { at: [169, 2, 170, 7], m: [2, 0, 2, 1], paint: mooring },
    { at: [198, 4, 205, 10], m: [0, 0, 0, 16], paint: kinanBoat }
  ];

  /*LEVELS*/
  return {
    '14-1': {
      ground: '#7a4a50', top: '#f4d8b8', brick: '#c8543c', sky: marketSky, air: ['petal', '#b898f0', '#d8c0ff', '#ffb0d0'],
      layers: [{ p: 0.03, w: 700, y: -300, h: 494, paint: marketFar }, { p: 0.09, w: 704, y: 30, h: 164, paint: marketTown }, { p: 0.2, w: 940, y: -40, h: 236, paint: marketHouses }, { p: 0.34, w: 960, y: 26, h: 170, paint: marketStalls, live: marketLive }, { p: 0.56, w: 940, y: 140, h: 54, paint: marketNear }],
      tile: marketTile, caps: ['#f4d8b8', '#fff6e4', '#8a5a60', 5], under: { w: 520, paint: underCity }, dress: dress141, spring: ['#f0489a', '#fff0d8', '#3f8ad0']
    },
    '14-2': {
      ground: '#74463e', top: '#f6dcae', brick: '#a83c30', sky: sunSky, air: ['dust', '#fff0c0', '#ffe09a', '#ffffff'],
      layers: [{ p: 0.03, w: 680, y: -260, h: 454, paint: sunFar }, { p: 0.12, w: 700, y: 60, h: 136, paint: sunTown }, { p: 0.27, w: 960, y: 40, h: 160, paint: sunMain }, { p: 0.52, w: 1040, y: 120, h: 80, paint: sunNear }],
      tile: teoTile, caps: ['#f6dcae', '#fff8dc', '#b8402e', 5], under: { w: 560, paint: underTemple }, dress: dress142, spring: ['#a83c30', '#ffe0a0', '#3f8a72']
    },
    '14-3': {
      ground: '#4e3a38', top: '#63b84a', brick: '#c8543c', sky: canalSky, air: ['petal', '#ff9a1c', '#ffd35c', '#ffc0dc'],
      layers: [{ p: 0.03, w: 700, y: -300, h: 496, paint: canalFar }, { p: 0.1, w: 696, y: 70, h: 126, paint: canalTrees }, { p: 0.22, w: 950, y: 40, h: 156, paint: canalBank }, { p: 0.33, w: 1000, y: 0, h: 130, foot: false, paint: canalBoats, live: canalLive }, { p: 0.54, w: 1000, y: 140, h: 54, paint: canalNear }],
      tile: chinampaTile, caps: ['#63b84a', '#c0f088', '#2f6a34', 5], under: { w: 540, paint: underCanal }, dress: dress143, spring: ['#f078b0', '#fff0d8', '#3f9ad8']
    },
    /*END*/
  };
};
