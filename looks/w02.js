/* THE NEW LOOK OF WORLD 2: his school in Saskatoon, from the bus stop in the morning to the bell tower at sunset (see looks/kit.js) */
window.KV_LOOKS = window.KV_LOOKS || {};
window.KV_LOOKS.w02 = function (K) {
  'use strict';
  const { mix, lit, fade, rnd, hash, S, tiles } = K, OUT = '#1b1220', LOOKS = {};

  /* ---------- what every place of this world uses ---------- */
  /* haze between him and the back: only on what is painted there */
  const haze = (P, w, y, h, c) => { P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = c; P.g.fillRect(0, y, w, h); P.g.restore(); };
  /* haze that grows towards the foot */
  const hazeDown = (P, w, y, h, c, a0, a1) => { P.g.save(); P.g.globalCompositeOperation = 'source-atop'; const G = P.g.createLinearGradient(0, y, 0, y + h); G.addColorStop(0, fade(c, a0)); G.addColorStop(1, fade(c, a1)); P.g.fillStyle = G; P.g.fillRect(0, y, w, h); P.g.restore(); };
  /* a wall of small bricks, some darker and some lighter */
  function bricks(P, x, y, w, h, c, seed) {
    const r = rnd(seed || 7); P.R(c, x, y, w, h); const d = lit(c, -0.13), l = lit(c, 0.1), k = lit(c, -0.07);
    for (let q = 0, n = 0; q < h; q += 4, n++) { P.R(d, x, y + q + 3, w, 1); for (let a = (n % 2) * 4; a < w; a += 8) { P.R(d, x + a, y + q, 1, 3); const v = r(); if (v < 0.13) P.R(l, x + a + 1, y + q, Math.min(7, w - a - 1), 3); else if (v < 0.24) P.R(k, x + a + 1, y + q, Math.min(7, w - a - 1), 3); } }
  }
  /* a round clock. a, b: its hands, as parts of a turn */
  function clock(P, x, y, r, a, b, face, rim) {
    P.disc(OUT, x, y, r + 2); P.disc(rim || '#d8a040', x, y, r + 1); P.disc(lit(face || '#fff4dc', -0.12), x, y, r); P.disc(face || '#fff4dc', x, y - 1, r - 1);
    for (let i = 0; i < 12; i++) { const q = i / 12 * Math.PI * 2; P.R(i % 3 ? '#a89a94' : OUT, x + Math.sin(q) * (r - 2) - 0.5, y - Math.cos(q) * (r - 2) - 0.5, 1, 1); }
    const H = (f, l, w) => { const q = f * Math.PI * 2; P.ln(OUT, x, y, x + Math.sin(q) * l, y - Math.cos(q) * l, w); }; H(a, r * 0.5, r > 9 ? 2 : 1); H(b, r * 0.76, 1); P.R('#d8465a', x - 1, y - 1, 2, 2);
  }
  /* a paper on a wall */
  function paper(P, x, y, w, h, c, f) { P.R('rgba(20,10,30,.28)', x + 1, y + 1, w, h); P.R(c, x, y, w, h); P.R(lit(c, 0.4), x, y, w, 1); if (f) P.clip(x, y, w, h, () => f(x, y)); P.R('#d8465a', x + (w >> 1), y - 1, 2, 2); }
  /* a small picture a child has painted: k picks which */
  function drawing(P, x, y, k) {
    const C = ['#fff6e4', '#e4f4ff', '#fff0d0', '#ffe8ec', '#eaffe4'][k % 5]; paper(P, x, y, 16, 13, C, () => {
      if (k % 6 === 0) { P.disc('#ffc23a', x + 11, y + 4, 2); P.poly('#5aae5a', [x, y + 13, x + 5, y + 7, x + 11, y + 13]); P.R('#3f8ad0', x, y + 11, 16, 2); }
      else if (k % 6 === 1) { P.R('#d8465a', x + 4, y + 6, 8, 6); P.poly('#3f6fc0', [x + 3, y + 6, x + 8, y + 2, x + 13, y + 6]); P.R('#ffe6a0', x + 7, y + 8, 2, 4); }
      else if (k % 6 === 2) { P.disc('#ff8ab0', x + 8, y + 6, 3); P.R('#ffd35c', x + 7, y + 5, 2, 2); P.R('#4a9a5a', x + 7, y + 9, 1, 4); }
      else if (k % 6 === 3) { P.R('#8a5ac0', x + 3, y + 4, 9, 6); P.R('#3a2a50', x + 5, y + 6, 1, 1); P.R('#3a2a50', x + 9, y + 6, 1, 1); P.R('#8a5ac0', x + 4, y + 10, 2, 2); P.R('#8a5ac0', x + 9, y + 10, 2, 2); }
      else if (k % 6 === 4) { P.star('#ff9a3c', x + 8, y + 6, 3); }
      else { P.R('#ffc23a', x + 2, y + 5, 11, 5); P.R(OUT, x + 4, y + 10, 2, 2); P.R(OUT, x + 10, y + 10, 2, 2); P.R('#8fd0f4', x + 4, y + 6, 7, 2); }
    });
  }
  const BOOK = ['#c8465a', '#3f6fc0', '#e0a03c', '#4a9a6a', '#8a58b8', '#d8c8a8', '#2f8a9a', '#d8703c', '#a8384a', '#5a7a4a'];
  /* a row of books standing on y, from x to x + w. o: how far their colours go to one tone */
  function books(P, x, y, w, h, seed, to, f) {
    const r = rnd(seed); let q = x;
    while (q < x + w - 3) {
      const b = 3 + Math.floor(r(4)), t = Math.max(4, h - Math.floor(r(h * 0.34))); let c = BOOK[Math.floor(r(BOOK.length))]; if (to) c = mix(c, to, f); if (q + b > x + w) break;
      if (r() < 0.07 && q + 11 < x + w && h > 9) { P.poly(c, [q + 2, y, q + 6, y, q + 11, y - t + 2, q + 7, y - t]); q += 11; continue; }
      if (r() < 0.06 && q + 10 < x + w) { for (let k = 0; k < 3; k++) { const e = to ? mix(BOOK[(k * 3 + q) % 10], to, f) : BOOK[(k * 3 + q) % 10]; P.R(e, q + k, y - 3 - k * 3, 9 - k, 3); P.R(lit(e, 0.35), q + k, y - 3 - k * 3, 9 - k, 1); } q += 11; continue; }
      P.R(c, q, y - t, b, t); P.R(lit(c, 0.3), q, y - t, 1, t); P.R(lit(c, -0.35), q + b - 1, y - t, 1, t); if (b > 3) { P.R(lit(c, 0.5), q + 1, y - t + 2, b - 2, 1); if (h > 9) P.R(lit(c, 0.5), q + 1, y - 3, b - 2, 1); }
      q += b + (r() < 0.08 ? 1 : 0);
    }
  }
  /* a school desk with its chair, seen from the side; x left, y the floor */
  function desk(P, x, y, c, m) { m = m || '#5a5a78'; P.R(c, x, y - 17, 22, 3); P.R(lit(c, 0.4), x, y - 17, 22, 1); P.R(m, x + 2, y - 14, 2, 14); P.R(m, x + 18, y - 14, 2, 14); P.R(lit(c, -0.3), x + 2, y - 13, 18, 3); P.R(m, x + 27, y - 10, 2, 10); P.R(m, x + 35, y - 10, 2, 10); P.R(c, x + 25, y - 11, 13, 2); P.R(c, x + 36, y - 23, 2, 11); P.R(lit(c, 0.35), x + 36, y - 23, 1, 11); }
  /* the floors of the school above this one (a phone held upright sees them): a cutaway of classrooms, from y up. o: { wall, slab, lit } */
  function upstairs(P, w, y, floors, o) {
    const r = rnd(o.seed || 41), H = 96;
    for (let f = 0; f < floors; f++) {
      const b = y - f * H, t = b - H + 10; P.fadeV(0, t, w, H - 10, [lit(o.wall, -0.3 - f * 0.08), lit(o.wall, -0.06 - f * 0.08)], 7);
      P.R(OUT, 0, b - 1, w, 11); P.R(o.slab, 0, b, w, 9); P.R(lit(o.slab, 0.35), 0, b, w, 1); P.R(lit(o.slab, -0.4), 0, b + 7, w, 2); for (let x = 12; x < w; x += 40) { P.R(lit(o.slab, -0.3), x, b + 1, 1, 6); }
      for (let x = 0, n = f; x < w - 60; n++) {
        const W2 = 118 + Math.floor(r(40)), e = Math.min(w, x + W2); if (w - e < 60) { /* the last room goes to the end */ } const q = w - e < 60 ? w : e;
        P.R(OUT, q - 6, t, 6, H - 10); P.R(lit(o.slab, -0.15), q - 5, t, 4, H - 10); P.R(lit(o.slab, 0.2), q - 5, t, 1, H - 10);
        const on = r() < 0.7, X = x + 10; if (on) P.glow(o.lit || '#ffb45c', (x + q) / 2, t + 22, 66, 0.42); P.R('#3a3450', (x + q) / 2 - 12, t, 1, 10); P.R('#3a3450', (x + q) / 2 + 11, t, 1, 10); P.R(on ? '#ffe9b0' : '#8a86a0', (x + q) / 2 - 16, t + 10, 32, 3);
        if (n % 4 === 0) { P.box('#2f6a5a', X, t + 26, 56, 28, OUT); P.R('#a8c8b8', X + 4, t + 31, 20, 1); P.R('#a8c8b8', X + 4, t + 35, 28, 1); P.text('3+8', X + 34, t + 40, '#d8f0e0'); P.R('#8a5a3a', X - 2, t + 54, 60, 3); for (let k = X + 4; k < q - 46; k += 44) desk(P, k, b - 1, '#c88a50'); }
        else if (n % 4 === 1) { P.R('#6a4a40', X, t + 20, 40, H - 31); for (let k = 0; k < 4; k++) { P.R('#2e2032', X + 3, t + 23 + k * 15, 34, 12); books(P, X + 3, t + 35 + k * 15, 34, 10, x + k * 7 + f); } drawing(P, X + 50, t + 28, n); if (q - X > 100) { drawing(P, X + 74, t + 24, n + 3); desk(P, X + 60, b - 1, '#8ab0c8'); } }
        else if (n % 4 === 2) { P.R('#4a3a34', X + 6, b - 30, 44, 29); P.R('#f4ecdc', X + 8, b - 22, 40, 4); for (let k = 0; k < 40; k += 4) P.R(OUT, X + 10 + k, b - 22, 2, 2); P.R('#6a4e44', X + 6, b - 30, 44, 2); P.R('#c8465a', X + 58, b - 14, 12, 3); P.R('#5a5a78', X + 63, b - 11, 2, 10); P.big('A', X + 72, t + 26, '#ffd98a', 1); P.R('#ffd98a', X + 82, t + 28, 2, 9); P.R('#ffd98a', X + 79, t + 36, 5, 3); }
        else { for (let k = 0; k < 3; k++) { const c = ['#3f8a4e', '#5aa860', '#4a9a6a'][k], a = X + 6 + k * 24; P.box('#c8643c', a, b - 11, 11, 10, OUT); P.disc(c, a + 5, b - 18, 7); P.disc(lit(c, 0.25), a + 3, b - 20, 4); } S.pane(P, X + 26, t + 26, 34, 24, { frame: '#c8b8a8', dim: true }); }
        x = q;
      }
    }
  }

  /* ======================= 2-1 THE BUS STOP: a September morning in front of the school ======================= */
  /* one bus, its roof exactly on y 0 and as wide as its blocks. o: { c, stripe, left: it looks to the left, no: its number, rows: rows of windows, wheels: false | true, jacks } */
  function bus(P, w, h, o) {
    o = o || {}; const c = o.c || '#f4b42c', d = lit(c, -0.3), st = o.stripe || '#2a2238', X = (x, ww) => (o.left ? w - x - ww : x), R = (q, x, y, ww, hh) => P.R(q, X(x, ww), y, ww, hh), by = h - 13, rows = o.rows || 1, r = rnd(w * 3 + h + (o.no || 0));
    P.R(OUT, 0, 0, w, h - 4); P.R(c, 1, 1, w - 2, by); P.R('#fff8e0', 0, 0, w, 1); P.R(o.roof || '#fff0cc', 1, 1, w - 2, 2); P.R(lit(c, 0.4), 1, 3, w - 2, 1); P.R(OUT, 0, 0, 1, 2); P.R(OUT, w - 1, 0, 1, 2);
    const wh = Math.round((h - 13) * (rows > 1 ? 0.24 : h > 40 ? 0.42 : 0.46)), nw = Math.max(3, Math.floor((w - 34) / 15)), gw = Math.floor((w - 32) / nw);
    for (let k = 0; k < rows; k++) {
      const wy = 7 + k * (wh + 7); R(lit(c, -0.16), 4, wy - 2, w - 24, wh + 4);
      for (let i = 0; i < nw; i++) { const x = 6 + i * gw, W2 = gw - 3; R(OUT, x - 1, wy - 1, W2 + 2, wh + 2); P.fadeV(X(x, W2), wy, W2, wh, ['#5a86b8', '#a8d4ec', '#ffe2b0'], 5); if (r() < 0.62) { const s = ['#4a3a34', '#8a5a3a', '#2a2238', '#c88a4a'][Math.floor(r(4))], a = x + 2 + Math.floor(r(W2 - 8)); R('#d89a70', a + 1, wy + wh - 6, 4, 4); R(s, a, wy + wh - 8, 6, 3); R(['#d8465a', '#3f7ac8', '#4a9a6a', '#8a58b8'][Math.floor(r(4))], a, wy + wh - 2, 6, 2); } R('rgba(255,255,255,.5)', x, wy, 2, wh); R('rgba(255,255,255,.75)', x, wy, W2, 1); }
      /* the big window at the front, and the driver's seat */
      if (k === 0 || rows > 1) { R(OUT, w - 17, wy - 1, 13, wh + 6); P.fadeV(X(w - 16, 11), wy, 11, wh + 4, ['#6a9ac8', '#cdeaf6'], 4); R('rgba(255,255,255,.7)', w - 14, wy, 2, wh + 4); if (k === rows - 1) { R('#2a2238', w - 12, wy + wh, 5, 4); } }
    }
    const sy = 7 + rows * (wh + 7) - 3; R(st, 1, sy, w - 2, 2); if (h > 34 && !o.word) { R(st, 1, sy + 5, w - 2, 1); }
    R(lit(c, 0.25), 1, sy + 2, w - 2, 1); R(d, 1, by - 1, w - 2, 2);
    if (h > 40) { R(OUT, w - 34, 6, 12, by - 7); P.fadeV(X(w - 33, 10), 8, 10, by - 11, ['#6a9ac8', '#d8eef4'], 4); R(OUT, w - 29, 7, 1, by - 8); R('rgba(255,255,255,.6)', w - 32, 8, 2, by - 11); }   /* the door */
    if (o.word && h > 40) { const s = o.word, L = s.length * 6; P.text(s, X(26, s.length * 4), sy + 3, st); }
    if (o.no) { R('#fff4dc', w - 13, by - 9, 8, 7); P.text(o.no, X(w - 11, 4), by - 8, OUT); }
    /* the dark underside, lamps and wheels */
    R('#2a2838', 1, by + 1, w - 2, 7); R('#45435c', 1, by + 1, w - 2, 1); R('#1b1826', 6, by + 7, w - 12, 2); R('#c8ccd8', w - 5, by - 1, 5, 4); R('#8a90a4', 0, by - 1, 4, 4); R('#ffe9a0', w - 4, by - 7, 3, 4); R('#e8404a', 1, by - 7, 2, 4); if (!o.dead) P.glow('#ffe6a0', X(w - 3, 1), by - 5, 13, 0.55);
    for (const k of [3, w - 12]) { R('#e8404a', k, 3, 3, 1); }
    if (o.wheels !== false) for (const f of [15, w - 22]) { const x = X(f, 0), q = h - 8; P.disc(OUT, x, q - 1, 9); P.disc('#2e2c3e', x, q, 7); P.disc('#8a8ca4', x, q, 4); P.disc('#e0e2ee', x - 1, q - 1, 2); P.R('#5a5a72', x, q, 1, 1); P.R('#565470', x - 5, q - 5, 4, 1); }
  }
  function treeGold(P, x, y, h, k) { const c = ['#e8983a', '#f0b83c', '#d86c3a', '#c8a038', '#e07a3a'][k % 5]; S.tree(P, x, y, h, c, { seed: k + 3, out: '#7a3a34', trunk: '#6a4640' }); }

  function busSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#2f5fae'], [0.55, '#4a8ad4'], [0.76, '#8cc4ec'], [0.88, '#d8e8e8'], [0.95, '#ffe0a8'], [1, '#ffc27a']], 42);
    const x = Math.round(w * 0.2); S.sun(P, x, 98, 12, '#ffd98a'); P.glow('#ffb45c', x, 130, 240, 0.35, 70);
    P.g.save(); P.g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 7; k++) { const a = -0.1 - k * 0.42; P.g.fillStyle = 'rgba(255,226,170,.05)'; P.g.beginPath(); P.g.moveTo(x, 98); P.g.lineTo(x + Math.cos(a) * 800, 98 + Math.sin(a) * 800); P.g.lineTo(x + Math.cos(a - 0.14) * 800, 98 + Math.sin(a - 0.14) * 800); P.g.fill(); } P.g.restore();
  }
  function busClouds(P) {
    const C = ['#c0a8c8', '#f4d8cc', '#fff6e4']; S.cloud(P, 110, 60, 40, C, 1); S.cloud(P, 330, 84, 54, C, 2); S.cloud(P, 520, 48, 34, C, 3); S.cloud(P, 690, 76, 44, C, 4); S.cloud(P, 210, -50, 62, C, 5); S.cloud(P, 560, -110, 76, C, 6); S.cloud(P, 60, -160, 46, C, 7); S.cloud(P, 380, -200, 52, C, 8);
    /* geese on their way south */
    for (let i = -4; i <= 4; i++) { const x = 440 + i * 9, y = 34 + Math.abs(i) * 5; P.R('#4a4a70', x - 3, y - 1, 3, 1); P.R('#4a4a70', x, y, 2, 1); P.R('#4a4a70', x + 2, y - 1, 3, 1); }
  }
  function busFar(P, w) {
    S.ridge(P, w, 140, [[5, 2, 0.4], [3, 5, 1]], '#d8b890', 192, { rim: '#f0d8a8', fade: '#e8c890' }); S.skyline(P, w, 138, 8, 34, '#a8a8c8', { rim: '#dcd4e0', seed: 12, lit: '#ffe9b0', how: 0.4 });
    /* a grain elevator and the water tower: the prairie begins at the end of the road */
    for (const x of [150, 520]) { P.poly('#b8867c', [x, 144, x, 100, x + 8, 92, x + 22, 92, x + 30, 100, x + 30, 144]); P.R('#d8a890', x, 100, 3, 44); P.R('#9a6c70', x + 24, 100, 6, 44); P.poly('#8a6070', [x + 6, 93, x + 11, 84, x + 19, 84, x + 24, 93]); P.R('#b8867c', x + 30, 122, 18, 22); P.R('#d8a890', x + 30, 122, 18, 1); P.R('#ffe9b0', x + 12, 104, 6, 3); }
    P.R('#8a88b0', 356, 108, 2, 36); P.R('#8a88b0', 372, 108, 2, 36); P.ln('#8a88b0', 357, 120, 373, 136); P.oval('#b0b8d4', 365, 102, 14, 8); P.oval('#dce4ee', 361, 99, 7, 3); P.poly('#8a88b0', [352, 97, 365, 89, 378, 97]);
    S.ridge(P, w, 150, [[4, 3, 1], [3, 7, 0]], '#c8b468', 192, { rim: '#e8d888', fade: '#d8c070' });
    for (let i = 0; i < 24; i++) { const x = i * (w / 24) + (i * 37) % 11; S.tree(P, x, 156 + (i * 7) % 5, 18 + (i * 11) % 13, ['#d8a860', '#c89458', '#b8a868', '#d88c5c'][i % 4], { out: '#a87858', trunk: '#8a7070', seed: i }); }
    haze(P, w, 60, 140, 'rgba(255,214,170,.20)');
  }
  /* the school: x left, y the ground */
  const drawingDot = (P, x, y, k) => { for (let q = 0; q < 3; q++) P.R(['#d8465a', '#3f8ad0', '#5aae5a', '#c87af0'][(k + q) % 4], x + q * 4, y + (q % 2), 3, 4); };
  function schoolWing(P, x, y, w, h, c, o) {
    o = o || {}; const t = y - h; P.R(OUT, x - 1, t - 5, w + 2, h + 5); bricks(P, x, t, w, h, c, x + 3); P.R(lit(c, 0.3), x, t, 2, h); P.R(lit(c, -0.3), x + w - 3, t, 3, h);
    P.R('#f0dcc0', x - 2, t - 5, w + 4, 5); P.R('#fff6e0', x - 2, t - 5, w + 4, 1); P.R('#b89880', x - 2, t - 1, w + 4, 1); P.R('rgba(40,10,40,.22)', x, t, w, 3);
    const rows = o.rows || 2, gap = o.gap || 27, n = Math.floor((w - 14) / gap), x0 = x + Math.round((w - n * gap + gap - 17) / 2), rh = Math.floor((h - 10) / rows), ww = 17, wh = Math.min(24, rh - 13);
    for (let q = 0; q < rows; q++) { const Y = t + 9 + q * rh; P.R('#e0c0a0', x, Y + wh + 5, w, 2); P.R(lit(c, -0.3), x, Y + wh + 7, w, 1); for (let i = 0; i < n; i++) { const X = x0 + i * gap, on = (i * 5 + q * 3 + x) % 7 < 3; if (o.skip && o.skip(X, Y)) continue; P.R(OUT, X - 2, Y - 2, ww + 4, wh + 4); P.R('#f4e8d4', X - 1, Y - 1, ww + 2, wh + 2); P.fadeV(X, Y, ww, wh, on ? ['#ffb45c', '#ffe9a8'] : ['#4a78b0', '#9cc8e4', '#ffe0b0'], 5); if (on && (i + q) % 2) { drawingDot(P, X + 2, Y + wh - 6, i); } P.poly('rgba(255,255,255,.35)', [X + 1, Y + wh - 3, X + 7, Y, X + 11, Y, X + 1, Y + wh]); P.R('#f4e8d4', X + 8, Y, 1, wh); P.R('#f4e8d4', X, Y + Math.round(wh * 0.4), ww, 1); P.R('#f0dcc0', X - 3, Y + wh + 1, ww + 6, 2); P.R('#a88878', X - 3, Y + wh + 3, ww + 6, 1); } }
    P.R('#8a7a8c', x, y - 7, w, 7); P.R('#b8a8b0', x, y - 7, w, 1); for (let q = 5; q < w; q += 14) P.R('#6e6074', x + q, y - 6, 1, 6);
  }
  function busSchool(P, w) {
    S.ridge(P, w, 168, [[1.5, 2, 0], [1, 5, 1]], '#a8b058', 194, { rim: '#d8d878', tuft: '#c0c468' });
    for (const [x, h, k] of [[20, 74, 0], [612, 82, 1], [664, 64, 2], [716, 78, 3], [806, 60, 4], [1010, 76, 2]]) treeGold(P, x, 170, h, k);
    /* the gym hall behind the yard */
    P.oval(OUT, 900, 118, 84, 30); P.oval('#8a90b0', 900, 119, 83, 29); P.oval('#b8bcd0', 892, 113, 62, 16); schoolWing(P, 820, 172, 160, 56, '#c0705a', { rows: 1, gap: 32 });
    P.R('#f4e8d4', 838, 146, 124, 16); for (let q = 0; q < 12; q++) { const c = ['#d8465a', '#3f8ad0', '#f0b83c', '#5aae5a', '#c87af0'][q % 5], X = 843 + q * 10; P.R(c, X, 153, 6, 5); P.R(c, X, 149, 1, 4); P.R(c, X + 2, 148, 1, 5); P.R(c, X + 4, 149, 1, 4); P.R(c, X + 6, 152, 1, 3); }   /* a frieze of painted hands */
    /* the wings, the middle with its clock and its little bell */
    schoolWing(P, 44, 172, 178, 84, '#c0644e'); schoolWing(P, 396, 172, 178, 84, '#c0644e');
    P.R(OUT, 290, 12, 38, 40); P.R('#f0dcc0', 291, 13, 36, 40); P.R('#fff6e0', 291, 13, 2, 40); P.R('#b89880', 322, 13, 5, 40); P.R('#5a4068', 298, 18, 22, 24); P.R('#8a5a80', 298, 18, 22, 2); P.poly(OUT, [284, 13, 309, -14, 334, 13]); P.poly('#5a7a94', [287, 12, 309, -11, 331, 12]); P.poly('#86a8bc', [287, 12, 309, -11, 306, 12]); P.R('#f0c04a', 308, -22, 2, 12); P.R('#f0c04a', 304, -20, 10, 1);
    P.poly('#d89a34', [303, 36, 304, 27, 306, 24, 312, 24, 314, 27, 315, 36]); P.R('#ffe08a', 305, 26, 2, 9); P.R('#8a5a24', 302, 36, 14, 2); P.R('#8a5a24', 308, 38, 2, 2); P.R('#3a2a50', 308, 19, 2, 5);
    schoolWing(P, 222, 172, 174, 100, '#ca6e54', { gap: 42, skip: (X, Y) => Y > 110 });
    P.poly(OUT, [218, 69, 309, 34, 400, 69]); P.poly('#ca6e54', [224, 67, 309, 37, 394, 67]); for (let q = 0; q < 28; q += 4) P.R(lit('#ca6e54', -0.13), 309 - (q + 2) * 2.8, 39 + q, (q + 2) * 5.6, 1); P.ln('#f0dcc0', 220, 67, 309, 35, 3); P.ln('#f0dcc0', 309, 35, 398, 67, 3); P.ln('#fff6e0', 220, 66, 309, 34, 1); clock(P, 309, 56, 11, 0.31, 0.62);
    /* the doors, the steps, the name over them */
    P.R(OUT, 262, 122, 94, 50); P.R('#f0dcc0', 263, 123, 92, 49); P.R('#fff6e0', 263, 123, 92, 1); P.R('#b89880', 263, 134, 92, 2); P.R('#7a3a48', 270, 124, 78, 10); P.big('SCHOOL', 291, 125, '#ffe9b0'); for (const x of [272, 312]) { P.R(OUT, x, 138, 34, 34); P.fadeV(x + 2, 140, 30, 24, ['#ffb45c', '#ffe9a8'], 5); P.R('#3f6a94', x + 1, 139, 32, 2); for (const q of [1, 16, 31]) P.R('#3f6a94', x + q, 139, 2, 33); P.R('#3f6a94', x + 1, 160, 32, 12); P.R('#6a98c0', x + 1, 160, 32, 1); P.R('#ffe08a', x + 13, 156, 1, 6); P.R('#ffe08a', x + 20, 156, 1, 6); } P.glow('#ffb45c', 309, 154, 60, 0.4);
    for (let q = 0; q < 3; q++) { P.R('#a898a4', 256 - q * 5, 169 + q * 3, 106 + q * 10, 3); P.R('#e0d0cc', 256 - q * 5, 169 + q * 3, 106 + q * 10, 1); }
    for (const x of [246, 372]) { P.box('#8a5a4a', x - 6, 160, 13, 11, OUT); P.disc('#c8a038', x, 153, 8); P.disc('#e8c85a', x - 2, 150, 5); }
    /* the flag of the school: an owl's head */
    P.R(OUT, 595, 60, 4, 112); P.R('#e0e0ec', 596, 60, 2, 112); P.disc('#f0c04a', 597, 58, 2); P.poly(OUT, [599, 62, 640, 65, 638, 76, 641, 89, 599, 87]); P.poly('#3f6fc0', [599, 63, 638, 66, 636, 76, 639, 87, 599, 85]); P.disc('#fff0cc', 616, 74, 6); P.R('#3f6fc0', 612, 72, 3, 3); P.R('#3f6fc0', 617, 72, 3, 3); P.R('#f0a03c', 615, 76, 2, 3); P.poly('#fff0cc', [610, 71, 611, 65, 615, 69]); P.poly('#fff0cc', [622, 71, 621, 65, 617, 69]);
    /* the climbing frame on the yard */
    P.ln('#3f7ac0', 676, 171, 690, 128, 3); P.ln('#3f7ac0', 734, 171, 720, 128, 3); P.ln('#d8465a', 690, 128, 720, 128, 3); for (let q = 0; q < 4; q++) P.ln('#f0b83c', 680 + q * 3, 160 - q * 10, 730 - q * 3, 160 - q * 10, 2); P.poly('#f0b83c', [734, 142, 740, 140, 768, 168, 768, 172, 760, 172]); P.R('#c88a2c', 758, 170, 14, 2);
    hazeDown(P, w, -30, 224, '#ffd8b0', 0.10, 0.34);
  }
  function busNear(P, w) {
    S.ridge(P, w, 177, [[1, 3, 0]], '#8a9a48', 200, { rim: '#c8cc68', tuft: '#a0ac54' });
    /* the wire fence of the yard */
    const post = '#6a7894'; for (let x = 0; x < w; x += 40) { if (x === 480 || x === 520) continue; P.R(OUT, x - 1, 151, 5, 34); P.R(post, x, 152, 3, 33); P.R('#a8b8cc', x, 152, 1, 33); P.disc('#a8b8cc', x + 1, 151, 2); }
    for (const [a, b] of [[0, 480], [560, w]]) { P.g.save(); P.g.globalAlpha = 0.5; for (let x = a; x < b; x += 5) { for (let y = 0; y < 26; y += 5) { P.R(post, x + (y % 2), 156 + y, 1, 2); P.R(post, x + 2, 158 + y, 1, 2); } } P.g.restore(); P.R(post, a, 154, b - a, 2); P.R('#a8b8cc', a, 154, b - a, 1); P.R(post, a, 182, b - a, 1); }
    for (const [x, b] of [[60, 46], [300, 38], [640, 50], [870, 42]]) S.bush(P, x, 190, b, '#a8a03c', { bloom: '#f08a3c' });
    /* leaves in heaps, and all over the grass */
    const r = rnd(8), LV = ['#e88a34', '#f0b83c', '#d8603a', '#f6d060']; for (const [x, b] of [[150, 40], [400, 48], [752, 44]]) { P.oval('#9a4a34', x, 191, b * 0.55, 13); P.oval('#d87a34', x, 191, b * 0.52, 11); for (let i = 0; i < 60; i++) { const a = r(-1, 1), q = r(); P.R(LV[i % 4], x + a * b * 0.5 * Math.sqrt(q), 191 - (1 - a * a * q) * 11 * r(), 3, 2); } } for (let i = 0; i < 150; i++) P.R(LV[i % 4], r(w), 179 + r(12), 2, 1);
    /* bicycles in their rack */
    for (const x of [212, 236]) { for (const q of [0, 20]) { P.disc('#3a3450', x + q, 181, 8); P.disc('#c8b8a0', x + q, 181, 6); P.disc('#8a9a48', x + q, 181, 5); P.R('#c8b8a0', x + q - 5, 181, 10, 1); P.R('#c8b8a0', x + q, 176, 1, 10); } const c = x === 212 ? '#3f8ab8' : '#c8506a'; P.ln(c, x, 181, x + 6, 170, 2); P.ln(c, x + 6, 170, x + 16, 170, 2); P.ln(c, x + 16, 170, x + 20, 181, 2); P.ln(c, x + 7, 171, x + 11, 181, 2); P.R('#3a3450', x + 4, 167, 6, 2); P.R('#3a3450', x + 14, 165, 5, 2); } P.R(post, 204, 172, 60, 1);
    /* the gate, with signs: children cross here */
    for (const x of [482, 552]) { P.R(OUT, x - 1, 141, 9, 45); bricks(P, x, 142, 7, 43, '#a85a4c', x); P.R('#f0dcc0', x - 2, 139, 11, 4); P.R('#fff6e0', x - 2, 139, 11, 1); }
    for (const [x, c] of [[104, '#f0b83c'], [708, '#f0b83c']]) { P.R('#5a6078', x, 146, 2, 40); P.poly(OUT, [x + 1, 126, x + 13, 138, x + 1, 150, x - 11, 138]); P.poly(c, [x + 1, 128, x + 11, 138, x + 1, 148, x - 9, 138]); P.disc(OUT, x - 1, 133, 1); P.R(OUT, x - 2, 135, 3, 5); P.R(OUT, x - 3, 140, 2, 3); P.R(OUT, x, 140, 2, 3); P.disc(OUT, x + 5, 135, 1); P.R(OUT, x + 4, 137, 2, 3); P.R(OUT, x + 4, 140, 1, 3); }
    for (const x of [356, 940]) S.lamp(P, x, 187, 58, false, '#5a6484');
    S.grass(P, 0, 192, w, '#a0ac50', 12);
    haze(P, w, 100, 100, 'rgba(150,130,150,.20)');
  }
  /* under the road: drains, and the gophers' own school */
  function underRoad(P, w, h) {
    const r = rnd(51); P.fadeV(0, 0, w, h, ['#4a4460', '#3e3450', '#32263e', '#221a34'], 24); for (let i = 0; i < 130; i++) { const x = r(w), y = 4 + r(h - 10), k = 2 + r(5); P.oval('#2a2038', x, y + 1, k + 1, k * 0.7 + 1); P.oval(['#6a6484', '#5a5474', '#786a7c'][i % 3], x, y, k, k * 0.7); P.R('rgba(255,240,230,.25)', x - k * 0.4, y - k * 0.4, k * 0.6, 1); }
    /* the big drain */
    P.R(OUT, 0, 26, w, 22); P.R('#7a88a0', 0, 27, w, 20); P.R('#c0ccd8', 0, 29, w, 2); P.R('#56627c', 0, 41, w, 6); for (let x = 30; x < w; x += 92) { P.R(OUT, x, 23, 12, 28); P.R('#8a98b0', x + 1, 24, 10, 26); P.R('#d0dae4', x + 1, 26, 10, 2); } P.text('MIND THE GOPHERS', 146, 35, '#3a4460');
    const go = (x, y, c, cap) => { P.oval(OUT, x, y - 9, 6, 10); P.oval(c, x, y - 9, 5, 9); P.oval(lit(c, 0.4), x + 1, y - 6, 2, 5); P.disc(c, x, y - 18, 4); P.R(OUT, x + 1, y - 19, 1, 2); P.R(OUT, x + 3, y - 17, 2, 1); P.R('#fff6e4', x + 2, y - 15, 2, 2); P.R(lit(c, -0.3), x - 4, y - 22, 2, 2); if (cap) { P.R(cap, x - 4, y - 23, 8, 3); P.R(cap, x + 2, y - 21, 5, 1); } };
    const den = (x, y, a, b, f) => { P.glow('#ffb45c', x, y, a * 1.7, 0.5); P.oval(OUT, x, y, a + 3, b + 3); P.oval('#8a5a44', x, y, a + 1, b + 1); P.oval('#c08450', x, y, a - 2, b - 2); P.oval('#d8a060', x, y - b * 0.15, a - 12, b - 12); P.R('#6a4234', x - a * 0.86, y + b * 0.6, a * 1.72, 3); f(x, y + b * 0.6); };
    for (const [a, b, c, d] of [[196, 122, 246, 192], [360, 112, 344, 188], [246, 236, 140, 284], [356, 236, 432, 300]]) { P.ln(OUT, a, b, c, d, 13); P.ln('#7a4e3e', a, b, c, d, 9); }
    den(140, 108, 74, 38, (x, y) => { P.box('#2f6a5a', x - 34, y - 40, 46, 22, OUT); P.text('1+1=11', x - 30, y - 32, '#e0f4e4'); go(x + 26, y, '#b88a58', '#d8465a'); for (const q of [-50, -26, -4]) { P.R('#8a5a34', x + q, y - 8, 12, 2); P.R('#8a5a34', x + q + 1, y - 6, 2, 6); go(x + q + 18, y, '#c89a68'); } });
    den(420, 104, 60, 32, (x, y) => { P.box('#f4b42c', x - 34, y - 20, 46, 17, OUT); for (let q = 0; q < 4; q++) P.R('#a8d4ec', x - 31 + q * 10, y - 17, 7, 6); P.disc(OUT, x - 24, y - 3, 4); P.disc(OUT, x + 2, y - 3, 4); go(x + 28, y, '#b88a58'); });
    den(300, 214, 66, 34, (x, y) => { for (let q = 0; q < 5; q++) { P.oval('#e0a03c', x - 40 + q * 9, y - 4, 5, 4); P.oval('#ffd98a', x - 41 + q * 9, y - 5, 2, 2); } go(x + 18, y, '#c89a68', '#3f7ac8'); go(x + 36, y, '#b88a58'); });
    den(90, 300, 56, 30, (x, y) => { go(x - 10, y, '#c89a68'); P.R('#5a7ac0', x + 6, y - 9, 30, 9); P.R('#f4ecf8', x + 6, y - 12, 10, 4); }); den(480, 320, 60, 32, (x, y) => { go(x, y, '#b88a58', '#4a9a6a'); P.R('#ffe9a8', x + 14, y - 14, 12, 9); });
  }
  const road = '#4c4f68', kerb = (() => { const st = tiles.street({ road: road, kerb: '#d4ccd0', base: '#45465e', brick: '#e8a83c', shelf: '#c87a44', legs: '#8a98b0' }); return (P, t, tx, ty, i) => {
    st(P, t, tx, ty, i); if (t !== 1) return;
    if (!i.u) { const h = i.h; if (ty % 2 && (tx + ty) % 9 === 4) { P.R(OUT, 2, 3, 12, 10); P.R('#6a708c', 3, 4, 10, 8); P.R('#9aa4bc', 3, 4, 10, 1); for (let q = 4; q < 12; q += 2) P.R('#2a2c40', q, 6, 1, 5); } else if (h % 6 === 1) { P.round('#33354c', 3, 5, 9, 6); P.round('#6c7090', 4, 5, 7, 4); P.R('#9298b0', 5, 5, 4, 1); } else if (h % 5 === 2) { P.R('#5c607c', 1, 4, 5, 1); P.R('#5c607c', 6, 5, 6, 1); P.R('#363850', 9, 11, 5, 1); } return; }
    const z = i.real && (tx > 68 && tx < 77 || tx > 112 && tx < 121);   /* the two crosswalks */
    if (z) { P.R(road, 0, 0, 16, 7); P.R('#8a8ca4', 0, 0, 16, 1); P.R('#fffaf0', 2, 0, 11, 6); P.R('#c8c4cc', 2, 5, 11, 1); return; }
    P.R('#fff6ea', 0, 0, 16, 1); P.R('#dcd2d2', 0, 1, 16, 2); P.R('#d8485a', 0, 3, 16, 3); P.R('#f07a80', 0, 3, 16, 1); P.R('#5a2438', 0, 6, 16, 1); if (tx % 2 === 0) { P.R('#a89aa4', 0, 1, 1, 2); P.R('#8a2c40', 0, 3, 1, 3); } if (i.h % 9 === 2) { P.R('#e8983a', 5, -1, 3, 1); P.R('#d8603a', 9, 1, 2, 1); }
  }; })();
  const aBus = (a, b, c, d, o) => ({ at: [a, b, c, d], m: [3, 2, 3, 2], paint: (P, w, h) => bus(P, w, h, o) });
  const kerbStone = (x) => ({ at: [x, 11, x, 11], m: [6, 46, 6, 0], paint(P) {
    P.R('#5a6078', 7, -30, 2, 30); P.poly(OUT, [8, -45, 21, -32, 8, -19, -5, -32]); P.poly('#58c06a', [8, -43, 19, -32, 8, -21, -3, -32]); P.disc('#fffaf0', 7, -37, 1); P.R('#fffaf0', 6, -35, 3, 5); P.R('#fffaf0', 4, -30, 2, 4); P.R('#fffaf0', 9, -30, 2, 4); P.R('#fffaf0', 10, -34, 2, 1);
    P.R(OUT, 0, 0, 16, 16); P.R('#f0b83c', 0, 0, 16, 16); P.R('#fff0b0', 0, 0, 16, 1); P.poly('#3a3450', [3, 1, 8, 1, 4, 16, 0, 16, 0, 12]); P.poly('#3a3450', [12, 1, 16, 1, 16, 6, 13, 16, 8, 16]); P.R('#a87a24', 0, 14, 16, 2); P.R(OUT, 0, 0, 1, 16); P.R(OUT, 15, 0, 1, 16);
  } });
  LOOKS['2-1'] = {
    ground: road, top: '#d8485a', brick: '#f4b42c', sky: busSky, air: ['leaf', '#f0a03c', '#e8703a', '#f6cf5a'], spring: ['#f0b83c', '#fff4dc', '#3f7ac8'],
    layers: [{ p: 0.03, w: 780, y: -270, h: 390, paint: busClouds }, { p: 0.1, w: 700, y: 60, h: 134, paint: busFar }, { p: 0.27, w: 1040, y: -30, h: 224, paint: busSchool }, { p: 0.52, w: 960, y: 100, h: 94, paint: busNear }],
    tile: kerb, caps: ['#d8485a', '#fff6ea', '#5a2438', 5], under: { w: 560, paint: underRoad },
    dress: [
      { at: [3, 8, 8, 11], deco: true, m: [2, 4, 4, 0], paint(P, w, h) {   /* the bus stop: a shelter and its sign */
        P.R(OUT, 0, 0, w - 14, 6); P.R('#3f6a94', 1, 1, w - 16, 4); P.R('#8ab8d8', 1, 1, w - 16, 1); P.g.save(); P.g.globalAlpha = 0.42; P.fadeV(4, 6, w - 24, h - 6, ['#8ac0dc', '#d8ecec'], 6); P.g.restore(); for (const x of [2, w - 20]) { P.R(OUT, x, 6, 4, h - 6); P.R('#5a86a8', x + 1, 6, 2, h - 6); } P.poly('rgba(255,255,255,.3)', [12, h - 4, 34, 8, 42, 8, 20, h - 4]); P.R('rgba(60,90,120,.5)', 4, h - 16, w - 24, 2);
        P.R(OUT, w - 7, -2, 4, h + 2); P.R('#c8ccd8', w - 6, -2, 2, h + 2); P.round(OUT, w - 13, -3, 16, 20); P.round('#3f7ac8', w - 12, -2, 14, 18); P.R('#fffaf0', w - 9, 2, 8, 7); P.R('#3f7ac8', w - 8, 3, 6, 2); P.R('#fffaf0', w - 9, 9, 2, 2); P.R('#fffaf0', w - 3, 9, 2, 2); P.text('BUS', w - 11, 11, '#fffaf0');
      } },
      { at: [6, 11, 7, 11], m: [1, 0, 1, 0], paint(P, w) { P.R(OUT, 0, 0, w, 6); P.R('#c87a44', 0, 0, w, 5); P.R('#ffd8a0', 0, 0, w, 1); P.R('#9a5834', 0, 3, w, 1); for (const x of [3, w - 7]) { P.R(OUT, x - 1, 5, 6, 11); P.R('#5a6a84', x, 5, 4, 10); P.R('#a0b4cc', x, 5, 1, 10); } P.R(OUT, 6, 8, w - 12, 3); P.R('#a8643c', 6, 8, w - 12, 2); } },
      aBus(10, 9, 16, 11, { no: 1, word: 'SCHOOL' }), aBus(28, 9, 34, 11, { no: 2, stripe: '#3a5a9a' }), aBus(39, 10, 45, 11, { no: 3, c: '#fbc84a' }), aBus(48, 9, 53, 11, { no: 4, c: '#f0a62a', left: true }),
      { at: [57, 8, 65, 11], m: [6, 34, 4, 2], paint(P, w) {   /* the one that broke down: its hind wheel is off */
        P.R('rgba(14,10,30,.42)', 16, 48, w - 16, 16); P.R('rgba(14,10,30,.3)', 16, 48, w - 16, 5); bus(P, w, 52, { left: true, c: '#eeb034', stripe: '#a84a34', wheels: false, dead: true, no: 5, word: 'OOPS' }); P.R('#2a2838', 1, 44, w - 2, 4); P.R(OUT, 0, 47, w, 1);
        P.disc(OUT, 8, 55, 9); P.disc('#2e2c3e', 8, 56, 7); P.disc('#8a8ca4', 8, 56, 4); P.disc('#e0e2ee', 7, 55, 2); P.R(OUT, 0, 48, 1, 16); P.R('#45435c', 1, 48, 14, 2);
        P.R('#e8404a', 118, 58, 14, 6); P.R('#ff9a8a', 118, 58, 14, 1); P.R('#8a90a4', 123, 48, 4, 10);   /* a jack, far behind */
        for (const [x, y, s] of [[7, -8, 7], [13, -18, 9], [5, -26, 6]]) { P.disc('rgba(230,224,236,.5)', x, y, s); P.disc('rgba(255,255,255,.5)', x - 2, y - 2, s - 3); }
      } },
      kerbStone(68), kerbStone(77),
      aBus(81, 9, 87, 11, { no: 6 }), aBus(91, 9, 96, 11, { no: 7, c: '#fbc84a', stripe: '#3a5a9a' }), aBus(101, 10, 106, 11, { no: 8, left: true }),
      { at: [79, 9, 79, 11], deco: true, m: [14, 8, 14, 0], paint(P, w, h) { P.R('#5a6078', 7, 8, 2, h - 8); P.poly(OUT, [8, -8, 24, 8, 8, 24, -8, 8]); P.poly('#f08a34', [8, -6, 22, 8, 8, 22, -6, 8]); P.poly('#ffb45c', [8, -6, -6, 8, -4, 9, 9, -4]); P.disc(OUT, 6, 2, 2); P.R(OUT, 4, 5, 4, 6); P.ln(OUT, 8, 6, 14, 12); P.poly(OUT, [10, 14, 14, 9, 18, 14]); } },
      kerbStone(112), kerbStone(121),
      { at: [122, 10, 122, 11], paint(P, w, h) { P.R(OUT, 0, 0, 16, 32); P.R('#4a9a74', 1, 0, 14, 31); P.R('#c0f0d0', 0, 0, 16, 1); P.R('#7ac49c', 1, 1, 14, 3); P.R('#2f6a54', 1, 4, 14, 1); P.R('#2f6a54', 13, 5, 2, 26); P.box('#5aaa84', 3, 7, 9, 10); P.R('#f0c04a', 6, 9, 3, 5); P.R(OUT, 7, 10, 1, 1); for (let q = 20; q < 29; q += 3) P.R('#2f6a54', 3, q, 9, 1); } },
      aBus(123, 8, 127, 11, { no: 9, c: '#4aa8b8', stripe: '#fffaf0', roof: '#d8f4f4' }),
      { at: [124, 5, 126, 5], m: [6, 0, 6, 44], paint(P, w) {   /* the billboard over it */
        for (const x of [4, w - 8]) { P.R('rgba(90,96,130,.75)', x, 8, 3, 38); } P.R(OUT, -5, 5, w + 10, 32); P.R('#f4ecdc', -4, 6, w + 8, 30); P.fadeV(-2, 8, w + 4, 26, ['#5a4a9a', '#8a6ab0'], 5); P.text('EAT', 3, 11, '#ffe9b0'); P.text('MORE', 1, 18, '#ffe9b0'); P.text('PEAS', 1, 25, '#ffe9b0'); for (const [x, y] of [[26, 14], [33, 19], [27, 25], [38, 27], [39, 13]]) { P.disc('#4a9a4a', x + 1, y + 1, 3); P.disc('#8ad05a', x, y, 3); P.R('#e0ffb0', x - 1, y - 2, 1, 1); }
        P.R(OUT, -5, 0, w + 10, 7); P.R('#c87a44', 0, 1, w, 5); P.R('#ffe0a8', 0, 0, w, 1); P.R('#e09a5c', 0, 1, w, 2); P.R('#8a4c30', 0, 5, w, 1); P.R('#8a94ac', -4, 1, 4, 5); P.R('#8a94ac', w, 1, 4, 5);
      } },
      aBus(135, 9, 140, 11, { no: 1, left: true }), aBus(145, 9, 150, 11, { no: 2, c: '#fbc84a', stripe: '#a84a34' }), aBus(156, 10, 161, 11, { no: 3, c: '#4aa8b8', stripe: '#fffaf0', roof: '#d8f4f4' }),
      { at: [164, 9, 166, 9], m: [4, 0, 4, 32], paint(P, w) { P.g.save(); P.g.globalAlpha = 0.45; P.fadeV(2, 8, w - 4, 32, ['#8ac0dc', '#d8ecec'], 5); P.g.restore(); for (const x of [0, w - 4]) { P.R('#4a6c8c', x, 7, 4, 33); P.R('#8ab0cc', x, 7, 1, 33); } P.poly('rgba(255,255,255,.3)', [8, 38, 24, 9, 31, 9, 15, 38]); P.R(OUT, -3, 0, w + 6, 8); P.R('#3f7ac8', 0, 1, w, 6); P.R('#d8f0ff', 0, 0, w, 1); P.R('#78b0e8', 0, 1, w, 2); P.R('#28508c', 0, 6, w, 1); P.R('#5a90d0', -2, 1, 2, 5); P.R('#28508c', w, 1, 2, 5); } },
      { at: [168, 7, 171, 10], m: [3, 2, 3, 18], paint(P, w, h) { for (const x of [6, w - 12]) { P.R('rgba(70,74,104,.9)', x, h, 6, 12); P.R('rgba(140,146,176,.9)', x, h, 1, 12); P.R('#e8404a', x - 3, h + 12, 12, 4); P.R('#ff9a8a', x - 3, h + 12, 12, 1); } P.R('rgba(14,10,30,.28)', 2, h, w - 4, 16); bus(P, w, h, { c: '#d8404e', stripe: '#fff0cc', rows: 2, roof: '#ffd8cc', wheels: false, no: 2 }); P.R(OUT, 0, h - 4, w, 4); P.R('#45435c', 1, h - 4, w - 2, 2); } },
      { at: [176, 5, 178, 5], m: [10, 6, 10, 96], paint(P, w) {   /* the sign of the school */
        for (const x of [0, w - 5]) { P.R('rgba(60,56,90,.9)', x, 8, 5, 104); P.R('rgba(150,150,184,.9)', x, 8, 1, 104); } P.R(OUT, -8, 6, w + 16, 30); P.R('#3a5a9a', -7, 7, w + 14, 28); P.R('#6a90cc', -7, 7, w + 14, 1); P.R('#ffe08a', -5, 9, w + 10, 1); P.R('#ffe08a', -5, 32, w + 10, 1); P.big('SCHOOL', 6, 12, '#fff4d8'); P.text('BE NICE', 11, 23, '#ffe08a');
        P.R(OUT, -3, 0, w + 6, 8); P.R('#c87a44', 0, 1, w, 6); P.R('#ffe0a8', 0, 0, w, 1); P.R('#e09a5c', 0, 1, w, 2); P.R('#8a4c30', 0, 6, w, 1);
      } },
      { at: [20, 7, 26, 9], m: [2, 2, 2, 34], paint(P, w, h) {   /* the notice box over the pavement: a book fair */
        for (const x of [6, 98]) { P.R('rgba(60,60,92,.95)', x, h, 5, 32); P.R('rgba(150,150,184,.95)', x, h, 1, 32); }
        P.R(OUT, 0, 0, 64, h); P.R('#8a4a9a', 1, 0, 62, h - 1); P.R('#f4d8ff', 0, 0, 64, 1); P.R('#b878c8', 1, 1, 62, 3); P.R('#5a2c6a', 1, h - 3, 62, 2); P.R('#2a1838', 16, 16, 48, 16); P.fadeV(16, 16, 48, 16, ['#6a3a54', '#a85c54'], 4); P.glow('#ffb45c', 30, 18, 26, 0.5); P.R('#ffe9a0', 26, 16, 10, 1); P.text('BOOKS', 20, 7, '#ffe9b0'); P.R('#ffe9b0', 20, 35, 40, 1); P.text('SOON', 24, 38, '#ffe9b0'); P.R('#ffe9b0', 3, 18, 10, 9); P.R('#d8465a', 4, 19, 4, 7); P.R('#3f7ac8', 8, 19, 4, 7); P.R(OUT, 7, 18, 1, 9);
        P.R(OUT, 64, 32, 48, 16); P.R('#8a4a9a', 64, 32, 47, 15); P.R('#f4d8ff', 64, 32, 48, 1); P.R('#b878c8', 64, 33, 47, 3); P.R('#5a2c6a', 64, 45, 47, 2); for (let q = 70; q < 108; q += 8) P.R('#ffe08a', q, 39, 3, 3);
      } }
    ]
  };

  /* ======================= 2-2 HALLWAY RUSH: the long hall between two bells ======================= */
  /* a row of lockers against a wall, far away and quiet. x left, y the floor */
  function lockerRow(P, x, y, n, h, c, seed) {
    const r = rnd(seed); P.R(OUT, x - 1, y - h - 3, n * 15 + 2, h + 3); P.R(lit(c, 0.3), x, y - h - 2, n * 15, 3); P.R(lit(c, 0.55), x, y - h - 2, n * 15, 1);
    for (let k = 0; k < n; k++) { const X = x + k * 15, C = lit(c, r(-0.06, 0.06)); P.R(C, X, y - h + 1, 15, h - 5); P.R(lit(C, 0.22), X, y - h + 1, 1, h - 5); P.R(lit(C, -0.34), X + 14, y - h + 1, 1, h - 5); for (let q = 0; q < 3; q++) { P.R(lit(C, -0.38), X + 4, y - h + 7 + q * 3, 7, 1); P.R(lit(C, 0.2), X + 4, y - h + 8 + q * 3, 7, 1); P.R(lit(C, -0.38), X + 4, y - 17 + q * 3, 7, 1); } P.R('#e8d8a0', X + 11, y - h * 0.55, 2, 5); const v = r(); if (v < 0.2) { P.R(['#f0c04a', '#e87a8a', '#8ad0f0'][k % 3], X + 4, y - h * 0.6, 5, 5); } }
    P.R(lit(c, -0.5), x, y - 4, n * 15, 4);
  }
  /* a classroom door with light behind its glass; x left, y the floor */
  function classDoor(P, x, y, c, name, open) {
    const W2 = 40, H = 84; P.R(OUT, x - 7, y - H - 21, W2 + 14, H + 21); P.R('#e8d4b0', x - 6, y - H - 20, W2 + 12, H + 20); P.R('#fff4dc', x - 6, y - H - 20, W2 + 12, 1); P.R('#b89878', x + W2 + 3, y - H - 20, 3, H + 20);
    P.R(OUT, x - 1, y - H - 16, W2 + 2, 13); P.fadeV(x, y - H - 15, W2, 11, ['#ffc46a', '#ffeeb8'], 3); P.R('#e8d4b0', x + 19, y - H - 15, 2, 11);
    P.R(OUT, x - 1, y - H - 1, W2 + 2, H + 1);
    if (open) { P.fadeV(x, y - H, W2, H, ['#e8a85a', '#ffdc98', '#ffe9b8'], 7); P.R('#2f6a5a', x + 5, y - H + 16, 30, 17); P.R('#8a5a3a', x + 4, y - H + 33, 32, 2); P.text('A B', x + 13, y - H + 22, '#e0f4e4'); P.R('#c8844a', x, y - 10, W2, 10); P.R('#a8643c', x + 6, y - 24, 22, 3); P.R('#8a4e34', x + 8, y - 21, 2, 12); P.R('#8a4e34', x + 24, y - 21, 2, 12); P.poly(OUT, [x + W2 - 1, y - H, x + W2 + 13, y - H + 6, x + W2 + 13, y + 0, x + W2 - 1, y]); P.poly(c, [x + W2, y - H + 1, x + W2 + 12, y - H + 7, x + W2 + 12, y - 1, x + W2, y - 1]); }
    else { P.R(c, x, y - H, W2, H); P.R(lit(c, 0.28), x, y - H, 1, H); P.R(lit(c, -0.3), x + W2 - 2, y - H, 2, H); P.R(OUT, x + 8, y - H + 9, 24, 30); P.fadeV(x + 9, y - H + 10, 22, 28, ['#ffc46a', '#ffeeb8'], 5); P.R(c, x + 19, y - H + 10, 2, 28); P.poly('rgba(255,255,255,.4)', [x + 10, y - H + 30, x + 17, y - H + 10, x + 19, y - H + 10, x + 10, y - H + 38]); P.box(lit(c, -0.1), x + 7, y - 36, 26, 24); P.R('#ffe08a', x + 33, y - 42, 3, 8); P.R('#ffe08a', x + 2, y - 8, W2 - 4, 4); }
    P.R('#3a5a7a', x + W2 + 9, y - H + 8, 15, 11); P.R('#8ab0cc', x + W2 + 9, y - H + 8, 15, 1); P.text(name, x + W2 + 13, y - H + 11, '#fff4dc'); P.glow('#ffb45c', x + W2 / 2, y - H * 0.6, 54, open ? 0.6 : 0.34);
  }
  function hallWall(P, w) {
    const M = '#6cbfa8', r = rnd(23); P.fadeV(0, -60, w, 252, ['#3f8f8c', '#54a898', '#6cbfa8', '#7accb0'], 22);
    for (let x = 0; x < w; x += 32) P.R('rgba(255,255,255,.05)', x, -50, 16, 240);
    upstairs(P, w, -52, 3, { wall: '#5aa094', slab: '#b89878', seed: 23 });
    /* beams of the ceiling, and a band of colour along the wall */
    P.R(OUT, 0, -43, w, 1); P.R('#cfe8d8', 0, -42, w, 6); P.R('#8abca8', 0, -37, w, 2);
    P.R('#f0c86a', 0, 104, w, 3); P.R('#ffe9a8', 0, 104, w, 1); P.R('#d8785a', 0, 107, w, 2); P.R('#3a7a7e', 0, 109, w, 83); P.R('#2c6068', 0, 109, w, 1);
    for (let x = 0; x < w; x += 12) for (let y = 112; y < 184; y += 8) P.R((x / 12 + y / 8) % 2 < 1 ? 'rgba(255,255,255,.035)' : 'rgba(0,0,40,.05)', x, y, 11, 7);
    P.R('#24505a', 0, 184, w, 8); P.R('#5a9a98', 0, 184, w, 1);
    /* the first lockers; over them pictures from class 1B */
    lockerRow(P, 4, 186, 5, 66, '#3f86a0', 3); for (let k = 0; k < 4; k++) drawing(P, 8 + k * 19, 60 + (k % 2) * 5, k); P.hang('#e8d8b0', 2, 58, 84, 58, 4, 0);
    classDoor(P, 100, 186, '#c8744a', '1B');
    lockerRow(P, 186, 186, 6, 66, '#3f86a0', 9); 
    /* the notice board */
    P.R(OUT, 189, 38, 82, 54); P.R('#a8643c', 190, 39, 80, 52); P.R('#e0a060', 190, 39, 80, 1); P.R('#c89058', 193, 42, 74, 46); [['#fff4dc', 197, 46, 18, 14], ['#ffe08a', 219, 45, 13, 18], ['#cfe8ff', 236, 47, 26, 12], ['#ffd0d8', 198, 66, 16, 17], ['#d8f4c8', 219, 68, 20, 14], ['#fff4dc', 244, 64, 18, 20]].forEach(([c, x, y, a, b], n) => paper(P, x, y, a, b, c, () => { for (let q = 3; q < b - 2; q += 3) P.R(['#7a94b0', '#c88a7a', '#8aa87a'][n % 3], x + 2, y + q, a - 5 - (q * 3 + n) % 5, 1); }));
    /* the water fountain, the bell, the red bucket of sand */
    P.R(OUT, 296, 142, 26, 22); P.R('#c8d8e4', 297, 143, 24, 20); P.R('#ffffff', 297, 143, 24, 2); P.R('#8aa0b4', 297, 158, 24, 5); P.R('#8aa0b4', 304, 164, 10, 22); P.R('#5a7088', 312, 164, 2, 22); P.R('#5a7088', 303, 138, 2, 5); P.R('#a8e4ff', 305, 137, 5, 1); P.R('#a8e4ff', 309, 138, 2, 4);
    P.R(OUT, 332, 130, 17, 34); P.R('#7a3038', 333, 131, 15, 32); P.R('#bfe0e8', 335, 133, 11, 28); P.R('#d8404a', 338, 142, 6, 17); P.R('#ff8a80', 338, 142, 1, 17); P.R('#3a3450', 339, 138, 4, 4); P.R('#3a3450', 336, 139, 4, 1);
    P.disc(OUT, 318, 66, 13); P.disc('#c8404a', 318, 66, 11); P.disc('#f07a74', 315, 62, 6); P.disc('#8a2838', 318, 66, 3); P.R('#8a90a8', 314, 79, 8, 7);
    /* the big window to the yard, a radiator under it */
    const wx = 372, wy = 26, ww = 108, wh = 82; P.R(OUT, wx - 8, wy - 8, ww + 16, wh + 16); P.R('#f0dcb4', wx - 7, wy - 7, ww + 14, wh + 14); P.R('#fffaea', wx - 7, wy - 7, ww + 14, 1); P.R('#b89878', wx - 2, wy - 2, ww + 4, wh + 4); P.hole(wx, wy, ww, wh); for (const q of [34, 70]) { P.R('#f0dcb4', wx + q, wy, 4, wh); P.R('#fffaea', wx + q, wy, 1, wh); P.R('#b89878', wx + q + 3, wy, 1, wh); } P.R('#f0dcb4', wx, wy + 26, ww, 3); P.R('#fffaea', wx, wy + 26, ww, 1); P.poly('rgba(255,255,255,.18)', [wx + 6, wy + wh, wx + 22, wy + wh, wx + 60, wy, wx + 44, wy]); P.R(OUT, wx - 13, wy + wh + 6, ww + 26, 7); P.R('#f0dcb4', wx - 12, wy + wh + 7, ww + 24, 5); P.R('#fffaea', wx - 12, wy + wh + 7, ww + 24, 1);
    for (const [x, c] of [[384, '#c8643c'], [448, '#d8a03c']]) { P.box(c, x, 104, 11, 10, OUT); P.disc('#3f8a4e', x + 5, 97, 8); P.disc('#6fc070', x + 3, 95, 5); P.R('#ff9ab8', x + 2, 91, 3, 3); P.R('#ffd35c', x + 8, 95, 3, 3); }
    P.R(OUT, 384, 140, 84, 42); for (let q = 0; q < 82; q += 9) { P.R('#c4d8d4', 385 + q, 141, 8, 40); P.R('#f0faf4', 385 + q, 141, 2, 40); P.R('#8aa8a8', 385 + q + 6, 141, 2, 40); }
    /* the trophies */
    P.R(OUT, 505, 46, 118, 140); P.R('#7a4a38', 506, 47, 116, 139); P.R('#c88a5a', 506, 47, 116, 2); P.R('#c88a5a', 506, 47, 2, 139); P.fadeV(512, 54, 104, 100, ['#2a3a5a', '#3a5472', '#4a6a80'], 8); P.R('#8a5840', 512, 158, 104, 24); P.box('#94604a', 514, 160, 48, 20); P.box('#94604a', 566, 160, 48, 20); P.R('#ffd98a', 557, 168, 2, 4); P.R('#ffd98a', 569, 168, 2, 4); P.text('WE TRIED', 548, 49, '#ffe08a');
    for (const y of [86, 120, 154]) { P.R('#a8d0d8', 512, y, 104, 2); P.R('#e8fcff', 512, y, 104, 1); }
    const cup = (x, y, k, c) => { P.R(c, x - k, y - k * 3, k * 2, k + 2); P.R(lit(c, 0.6), x - k, y - k * 3, Math.max(1, k * 0.5), k + 2); P.R(lit(c, -0.3), x - 1, y - k * 2 + 2, 2, k); P.R(lit(c, -0.4), x - k + 1, y - 3, k * 2 - 2, 3); P.R(c, x - k - 2, y - k * 3 + 1, 2, k - 1); P.R(c, x + k, y - k * 3 + 1, 2, k - 1); };
    for (const [x, y, k, c] of [[528, 86, 6, '#e0b04a'], [552, 86, 4, '#b8c4d4'], [574, 86, 8, '#e0b04a'], [600, 86, 5, '#d08a5a'], [530, 120, 4, '#d08a5a'], [548, 120, 7, '#e0b04a'], [604, 120, 6, '#b8c4d4'], [524, 154, 5, '#b8c4d4'], [600, 154, 7, '#e0b04a']]) cup(x, y, k, c); P.R('#f4e8d0', 566, 102, 26, 18); P.R('#3f6a94', 568, 104, 22, 14); for (let q = 0; q < 4; q++) { P.disc('#d8a078', 572 + q * 5, 109, 2); P.R(['#d8465a', '#f0c04a'][q % 2], 570 + q * 5, 112, 4, 5); } P.disc('#f4f0f0', 556, 146, 8); P.poly('#3a3450', [553, 143, 559, 143, 560, 148, 556, 151, 552, 148]);   /* a football */
    P.g.save(); P.g.globalAlpha = 0.16; P.poly('#ffffff', [520, 154, 560, 54, 578, 54, 538, 154]); P.g.restore(); P.glow('#ffd98a', 564, 80, 60, 0.3);
    classDoor(P, 652, 186, '#4a7ab0', '2A', true);
    lockerRow(P, 744, 186, 6, 66, '#3f86a0', 14);
    /* one locker does not close: a scarf and a ball come out of it */
    P.R(OUT, 774, 118, 17, 66); P.R('#20344e', 775, 122, 14, 58); P.poly('#58a0b8', [775, 121, 766, 126, 766, 186, 775, 181]); P.poly('#d8465a', [776, 128, 786, 128, 788, 176, 782, 190, 778, 176]); P.R('#ffd35c', 778, 136, 8, 2); P.R('#ffd35c', 778, 146, 8, 2); P.R('#ffd35c', 779, 156, 8, 2); P.R('#8a5ac0', 776, 112, 12, 12);
    /* the clock that lost its mind (its hands are drawn live) */
    P.disc(OUT, 790, 64, 22); P.disc('#d8a04a', 790, 64, 20); P.disc('#fff0c8', 786, 60, 15); P.disc('#fff6e0', 790, 64, 17); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.R(i % 3 ? '#b8a494' : OUT, 789 + Math.sin(a) * 14, 63 - Math.cos(a) * 14, 2, 2); }
    /* the stairs up to the next floor */
    P.R(OUT, 862, 30, 96, 156); P.R('#e8d4b0', 863, 31, 94, 155); P.R('#fff4dc', 863, 31, 94, 1); P.fadeV(868, 36, 84, 150, ['#28505c', '#3a7078', '#4a868a'], 9); for (let q = 0; q < 9; q++) { P.R('#c88a5a', 868 + q * 9, 176 - q * 14, 84 - q * 9, 14); P.R('#f0c08a', 868 + q * 9, 176 - q * 14, 84 - q * 9, 2); P.R('#94603f', 868 + q * 9, 187 - q * 14, 84 - q * 9, 1); } for (let q = 0; q < 8; q++) { P.R('#6a3a34', 870 + q * 9, 150 - q * 14, 2, 26); } P.ln('#a85a44', 870, 149, 946, 32, 3); P.ln('#e09a70', 870, 148, 946, 31, 1); P.g.save(); P.g.globalAlpha = 0.62; P.fadeV(868, 36, 84, 150, ['#4a8a88', '#3a6f78', '#2f5a66'], 9); P.g.restore(); for (const x of [868, 909, 949]) P.R('#e8d4b0', x, 36, 3, 150); P.R('#e8d4b0', 868, 108, 84, 3); P.poly('rgba(255,255,255,.12)', [872, 150, 900, 40, 908, 40, 880, 150]); P.poly('rgba(255,255,255,.12)', [914, 160, 940, 60, 946, 60, 920, 160]); P.R('#ffe08a', 905, 112, 3, 12); P.R('#ffe08a', 913, 112, 3, 12);   /* behind two glass doors */
    /* coats and bags on their hooks */
    P.R('#a8643c', 974, 118, 128, 5); P.R('#e0a060', 974, 118, 128, 1); for (let k = 0; k < 7; k++) { const x = 982 + k * 18, c = ['#d8605a', '#4a78b8', '#e0a03c', '#4a9a6a', '#9a68b8', '#d8785a', '#4a9ab0'][k]; P.R('#ffe08a', x + 4, 122, 2, 3); if (k % 3 === 1) { P.round(OUT, x - 2, 128, 15, 21); P.round(c, x - 1, 129, 13, 19); P.R(lit(c, 0.3), x - 1, 130, 2, 16); P.R(lit(c, -0.25), x + 1, 138, 9, 8); P.R('#ffe08a', x + 4, 140, 3, 2); } else { P.poly(OUT, [x, 125, x + 10, 125, x + 15, 156, x - 5, 156]); P.poly(c, [x + 1, 126, x + 9, 126, x + 13, 155, x - 3, 155]); P.R(lit(c, 0.3), x + 1, 128, 1, 26); P.R(lit(c, -0.35), x + 5, 128, 1, 27); } P.R('#6a4a40', x - 3, 178, 7, 6); P.R('#6a4a40', x + 6, 178, 7, 6); }
    P.R('#94603f', 974, 172, 128, 4); P.R('#d89a68', 974, 172, 128, 1); for (let k = 0; k < 6; k++) drawing(P, 978 + k * 20, 78 + (k % 2) * 4, k + 2);
    /* paper chains under the ceiling */
    for (const [a, b] of [[20, 180], [180, 340], [520, 680], [680, 840], [960, 1110]]) P.hang(null, a, 14, b, 14, 18, 6, (x, y, k) => { const c = ['#e8605a', '#f0b83c', '#5ab878', '#4a90d8', '#b070d0'][k % 5]; P.R(lit(c, -0.3), x - 3, y - 2, 6, 6); P.R(c, x - 3, y - 2, 6, 4); P.R('#54a898', x - 1, y, 2, 2); });
    /* long lamps */
    for (let x = 60; x < w; x += 224) { P.R('#3a5a60', x - 26, -42, 1, 40); P.R('#3a5a60', x + 26, -42, 1, 40); P.R(OUT, x - 36, -4, 73, 7); P.R('#e8f4ec', x - 35, -3, 71, 4); P.R('#fffbe0', x - 33, 1, 67, 2); P.glow('#fff4c8', x, 3, 90, 0.34, 34); }
    haze(P, w, 0, 192, 'rgba(38,82,110,.17)');
  }
  function hallUnder(P, w, h) {   /* under the hall: pipes, the janitor's den, and where the lost pencils go */
    P.fadeV(0, 0, w, h, ['#4a4a62', '#3a3a58', '#2a2a4a', '#1c1c38'], 24); for (let y = 0; y < h; y += 16) for (let x = (y / 16 % 2) * 16; x < w; x += 32) { P.R('rgba(255,255,255,.05)', x, y, 31, 1); P.R('rgba(0,0,20,.22)', x, y + 15, 32, 1); P.R('rgba(0,0,20,.22)', x + 31, y, 1, 16); }
    const pipe = (y, c, k) => { P.R(OUT, 0, y - 1, w, k + 2); P.R(c, 0, y, w, k); P.R(lit(c, 0.5), 0, y + 1, w, 1); P.R(lit(c, -0.35), 0, y + k - 2, w, 2); for (let x = 22; x < w; x += 104) { P.R(OUT, x, y - 3, 10, k + 6); P.R(lit(c, 0.14), x + 1, y - 2, 8, k + 4); P.R(lit(c, 0.6), x + 1, y - 1, 8, 1); } }; pipe(10, '#c87a48', 8); pipe(24, '#5a90a8', 6);
    const room = (x, y, a, b, f) => { P.glow('#ffb45c', x + a / 2, y + b / 2, a * 0.9, 0.5); P.R(OUT, x - 3, y - 3, a + 6, b + 6); P.R('#8a6a58', x - 2, y - 2, a + 4, b + 4); P.fadeV(x, y, a, b, ['#8a5a4a', '#c08058', '#e0a868'], 7); P.R('#6a4436', x, y + b - 5, a, 5); P.R('#d09a68', x, y + b - 5, a, 1); P.R('#4a3034', x + a / 2, y, 1, 9); P.poly('#ffe9a8', [x + a / 2 - 6, y + 14, x + a / 2 + 7, y + 14, x + a / 2 + 4, y + 9, x + a / 2 - 3, y + 9]); f(x, y + b - 5, a); };
    room(26, 52, 150, 66, (x, y) => { P.R('#5a3a34', x + 6, y - 44, 44, 44); for (let q = 0; q < 3; q++) { P.R('#2a1f34', x + 9, y - 41 + q * 14, 38, 12); for (let k = 0; k < 5; k++) P.R(['#5ab8d8', '#e87a5a', '#8ad06a', '#f0c04a', '#d070b0'][(k + q) % 5], x + 11 + k * 7, y - 38 + q * 14, 5, 9); } P.R('#c8d0dc', x + 62, y - 20, 26, 16); P.R('#8a98ac', x + 62, y - 8, 26, 4); P.disc(OUT, x + 67, y - 3, 3); P.disc(OUT, x + 83, y - 3, 3); P.ln('#c88a4a', x + 74, y - 20, x + 86, y - 48, 2); P.R('#e8e0d0', x + 70, y - 24, 9, 5); P.R('#4a78b8', x + 104, y - 26, 28, 12); P.R('#4a78b8', x + 128, y - 40, 6, 26); P.R('#6a4436', x + 106, y - 14, 3, 14); P.R('#6a4436', x + 128, y - 14, 3, 14); P.text('WAX', x + 66, y - 14, '#3a5a7a'); });
    room(230, 60, 120, 58, (x, y) => { const r = rnd(5); for (let q = 0; q < 46; q++) { const a = x + 8 + r(104), t = 24 * (1 - Math.abs(a - x - 60) / 60), b = y - 1 - r(t); P.ln(['#f0b83c', '#e8605a', '#4a90d8', '#5ab878'][q % 4], a, b, a + r(-9, 9), b - r(6), 2); } P.oval('#a8a0b0', x + 60, y - 32, 8, 7); P.disc('#a8a0b0', x + 53, y - 40, 3); P.disc('#a8a0b0', x + 67, y - 40, 3); P.disc('#ffb0c0', x + 53, y - 40, 2); P.disc('#ffb0c0', x + 67, y - 40, 2); P.R(OUT, x + 57, y - 34, 1, 2); P.R(OUT, x + 63, y - 34, 1, 2); P.poly('#f0c04a', [x + 54, y - 39, x + 54, y - 45, x + 57, y - 42, x + 60, y - 46, x + 63, y - 42, x + 66, y - 45, x + 66, y - 39]); });   /* the mouse king of the lost pencils */
    pipe(136, '#8a98b8', 10);
    room(120, 172, 140, 62, (x, y) => { P.round(OUT, x + 10, y - 44, 56, 44); P.round('#a8584a', x + 11, y - 43, 54, 42); P.R('#d88a70', x + 13, y - 43, 50, 2); P.R('#2a1a24', x + 22, y - 26, 32, 18); P.R('#ff8a3c', x + 24, y - 20, 28, 12); P.R('#ffd35c', x + 28, y - 15, 20, 7); P.glow('#ff8a3c', x + 38, y - 14, 40, 0.6); P.R('#c8d0dc', x + 34, y - 57, 8, 14); P.disc('#fff4dc', x + 26, y - 34, 4); P.disc('#fff4dc', x + 50, y - 34, 4); P.R('#8a5a3a', x + 84, y - 20, 40, 20); for (let q = 0; q < 4; q++) P.R('#3a2a34', x + 86, y - 17 + q * 5, 36, 2); });
    room(320, 176, 110, 58, (x, y) => { for (let q = 0; q < 3; q++) { P.R('#4a78b8', x + 8 + q * 32, y - 34, 26, 34); P.R('#7aa8d8', x + 8 + q * 32, y - 34, 26, 2); for (let k = 0; k < 3; k++) P.R('#2a4a78', x + 12 + q * 32, y - 28 + k * 3, 16, 1); P.R('#ffe08a', x + 29 + q * 32, y - 18, 2, 5); } });
    pipe(256, '#c87a48', 8); P.dark(w / 2, h, w * 0.8, 0.5, 190);
  }
  const LOCK = ['#f4b83c', '#e8665a', '#4a9ac0', '#f4b83c', '#5ab088', '#9a70c0'];
  /* one locker door, its corner at x, y */
  function lockDoor(P, x, y, w, h, c, k) { P.R(OUT, x, y, w, h); P.R(c, x + 1, y + 1, w - 2, h - 2); P.R(lit(c, 0.42), x + 1, y + 1, w - 2, 1); P.R(lit(c, 0.22), x + 1, y + 1, 1, h - 2); P.R(lit(c, -0.3), x + w - 2, y + 1, 1, h - 2); P.R(lit(c, -0.34), x + 1, y + h - 2, w - 2, 1); const n = h > 24 ? 3 : 2; for (let q = 0; q < n; q++) { P.R(lit(c, -0.5), x + 4, y + 4 + q * 3, w - 8, 1); P.R(lit(c, 0.3), x + 4, y + 5 + q * 3, w - 8, 1); } if (h > 40) for (let q = 0; q < 2; q++) P.R(lit(c, -0.5), x + 4, y + h - 9 + q * 3, w - 8, 1); P.R('#fff0b8', x + w - 5, y + Math.round(h * 0.5) - 1, 2, h > 24 ? 6 : 4); P.R('#8a5a2c', x + w - 5, y + Math.round(h * 0.5) + (h > 24 ? 4 : 2), 2, 1); if (h > 24 && k % 4 === 1) { P.R('#fff4dc', x + 4, y + h * 0.5, 5, 6); P.R('#3f7ac8', x + 5, y + h * 0.5 + 1, 3, 3); } else if (h > 24 && k % 4 === 3) { P.star('#fff4dc', x + 6, y + h * 0.56, 2); } }
  const lockers = (rows, seed) => (P, w, h) => { const n = Math.round(w / 16), hh = (h - 6) / rows; P.R(OUT, 0, 0, w, h); for (let q = 0; q < rows; q++) for (let k = 0; k < n; k++) lockDoor(P, k * 16, 5 + Math.round(q * hh), 16, Math.round(hh), LOCK[(k + q * 2 + seed) % 6], k * 3 + q + seed); P.R('#dce8f0', 0, 0, w, 5); P.R('#ffffff', 0, 0, w, 1); P.R('#98aac0', 0, 4, w, 1); P.R(OUT, 0, 5, w, 1); P.R(OUT, 0, h - 2, w, 2); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h); };
  const shoeBench = (P, w, h) => { P.R(OUT, 0, 0, w, h); P.R('#e8665a', 0, 0, w, 5); P.R('#ffc0b0', 0, 0, w, 1); P.R('#a83c44', 0, 4, w, 1); P.R('#b8784a', 1, 6, w - 2, h - 8); P.R('#e8b078', 1, 6, w - 2, 1); for (const [x, y] of [[3, 9], [w / 2 + 1, 9], [3, 20], [w / 2 + 1, 20]]) { P.R('#4a2c34', x, y, w / 2 - 4, 9); P.R(['#4a90d8', '#f0c04a', '#5ab878', '#e8665a'][(x + y) % 4], x + 2, y + 4, 8, 4); P.R('#ffffff', x + 2, y + 7, 9, 1); } };
  const hallTile = (() => { const st = tiles.wood({ wood: '#7c5150', top: '#e8b45c', brick: '#f4b83c', shelf: '#a8bccc', legs: '#e8c86a' }); return (P, t, tx, ty, i) => {
    if (t === 2) { P.R(OUT, 0, 0, 16, 16); lockDoor(P, 0, 0, 16, 16, '#f4b83c', tx); return; }
    st(P, t, tx, ty, i); if (t !== 1 || !i.u) return;
    for (let q = 0; q < 2; q++) { const c = (tx * 2 + q) % 2 ? '#fff0c8' : '#e88a4a'; P.R(c, q * 8, 0, 8, 5); P.R(lit(c, -0.16), q * 8, 3, 8, 2); P.R('rgba(60,20,40,.28)', q * 8, 1, 1, 4); } P.R('#ffffff', 0, 0, 16, 1); if (i.h % 4 === 1) P.R('rgba(255,255,255,.75)', 3 + i.h % 6, 1, 6, 1); P.R('#4a2834', 0, 5, 16, 1);
  }; })();
  LOOKS['2-2'] = {
    ground: '#7c5150', top: '#e8b45c', brick: '#f4b83c', sky: busSky, air: ['dust', '#fff4d0', '#ffffff'], spring: ['#e8665a', '#fff0c8', '#4a9ac0'],
    layers: [{ p: 0.05, w: 780, y: -20, h: 130, paint: (P) => { P.g.translate(0, 4); busClouds(P); P.g.translate(0, -4); } }, { p: 0.14, w: 700, y: 20, h: 150, paint: (P, w) => { P.g.translate(0, -44); busFar(P, w); P.g.translate(0, 44); P.R('#c8b468', 0, 140, w, 30); } },
      { p: 0.45, w: 1120, y: -340, h: 532, over: '#2a4a54', paint: hallWall, live(P, x, t, W) {
        const c = x + 790; if (c > -30 && c < W + 30) { const a = t / 9, b = -t / 23; P.ln('#1b1220', c, 64, c + Math.sin(a) * 13, 64 - Math.cos(a) * 13, 1); P.ln('#1b1220', c, 64, c + Math.sin(b) * 8, 64 - Math.cos(b) * 8, 2); P.R('#d8465a', c - 1, 63, 2, 2); }
        const q = t % 260 < 70, b = x + 318; if (q && b > -40 && b < W + 40) { const k = t >> 2 & 1; for (let n = 0; n < 3; n++) { P.g.globalAlpha = 0.8 - n * 0.22; P.R('#ffe08a', b - 19 - n * 5 - k, 60 - n * 2, 2, 12 + n * 4); P.R('#ffe08a', b + 17 + n * 5 + k, 60 - n * 2, 2, 12 + n * 4); } P.g.globalAlpha = 1; P.R('#8a90a8', b - 3 + k * 3, 80, 4, 5); }   /* it rings, and rings again */
      } }],
    shafts: [{ p: 0.45, w: 1120, list: [[372, 26, 190, 34, -78, '#ffe6b0', 0.2], [410, 26, 190, 32, -78, '#ffe6b0', 0.2], [446, 26, 190, 34, -78, '#ffe6b0', 0.2], [656, 100, 190, 34, 26, '#ffd98a', 0.13]] }],
    tile: hallTile, caps: [(b) => ((b >> 3) % 2 ? '#fff0c8' : '#e88a4a'), '#ffffff', '#4a2834', 5], under: { w: 500, paint: hallUnder },
    dress: [
      { at: [17, 10, 18, 11], paint: shoeBench }, { at: [139, 10, 140, 11], paint: shoeBench }, { at: [146, 10, 147, 11], paint: shoeBench },
      { at: [62, 5, 65, 11], deco: true, m: [0, 0, 0, 0], paint(P, w, h) {   /* the inside of the giant locker */
        P.fadeV(14, 0, w - 14, h, ['#1c2c4a', '#24405c', '#2f5470'], 8); for (let y = 6; y < h; y += 9) P.R('rgba(255,255,255,.05)', 14, y, w - 14, 1); P.R('#5a7a94', 16, 5, w - 18, 2); P.poly('#7a3a4c', [25, 9, 35, 9, 40, 24, 20, 24]); P.R('#4a90b8', 42, 10, 9, 12); P.R('#8ac0d8', 42, 10, 9, 1); drawing(P, 22, 38, 0); drawing(P, 42, 42, 4); P.R('#2f4a64', 18, 82, 14, 22); P.R('#c8744a', 40, 90, 14, 14); P.glow('#ffd98a', 40, 60, 46, 0.22);
      } },
      { at: [62, 4, 62, 9], m: [1, 0, 0, 1], paint(P, w, h) { lockDoor(P, 0, 0, 16, h, '#f4b83c', 1); P.R('#fff6d8', 0, 0, 16, 1); P.R('#ffe08a', 0, 1, 16, 2); P.R(OUT, 3, 18, 10, 14); P.fadeV(4, 19, 8, 12, ['#8ad0e8', '#e0f8ff'], 3); P.star('#e8665a', 7, 64, 3); P.R('#fff4dc', 4, 74, 7, 6); P.R('#5ab878', 5, 76, 5, 2); } },
      { at: [66, 4, 77, 11], paint: lockers(2, 0) },
      { at: [78, 7, 79, 11], paint: lockers(1, 3) }, { at: [80, 9, 81, 11], paint: lockers(1, 1) },
      { at: [112, 10, 112, 11], paint(P, w, h) { P.R(OUT, 0, 0, 16, 32); P.R('#4a9ac0', 1, 3, 14, 28); P.R('#d8f0fa', 0, 0, 16, 1); P.R('#8ac8e0', 0, 1, 16, 3); P.R('#2f6a90', 1, 4, 14, 1); P.R('#7ab8d8', 1, 5, 1, 26); P.R('#2f6a90', 13, 5, 2, 26); P.R('#ffffff', 5, 12, 6, 1); P.R('#ffffff', 4, 13, 2, 6); P.R('#ffffff', 10, 13, 2, 6); P.R('#ffffff', 5, 19, 6, 1); P.R('#ffffff', 11, 11, 2, 2); } },
      { at: [113, 8, 118, 11], paint: lockers(1, 4) },
      { at: [79, 2, 81, 2], m: [4, 40, 4, 2], paint(P, w) {   /* the air duct */
        P.R('rgba(90,120,140,.85)', 16, -40, 16, 40); P.R('rgba(190,214,226,.85)', 16, -40, 2, 40); for (let q = -34; q < 0; q += 10) P.R('rgba(50,76,96,.85)', 16, q, 16, 1); P.R(OUT, -3, 0, w + 6, 10); P.R('#a8c0d0', 0, 0, w, 9); P.R('#ffffff', 0, 0, w, 1); P.R('#d8e8f0', 0, 1, w, 1); P.R('#6a8498', 0, 8, w, 1); for (let q = 5; q < w - 4; q += 5) P.R('#3a5468', q, 4, 3, 3);
      } },
      { at: [167, 1, 177, 13], deco: true, m: [0, 0, 0, 0], paint(P, w, h) {   /* the great trophy case in the landing */
        P.R('#2c2036', 0, 0, w, h); P.R('#6a4038', 1, 1, w - 2, h - 1); P.R('#a86a50', 1, 1, w - 2, 2); P.fadeV(7, 9, w - 14, h - 20, ['#22304e', '#2f4a66', '#3a5c74'], 9); const cup2 = (x, y, k, c) => { P.R(c, x - k, y - k * 3, k * 2, k + 2); P.R(lit(c, 0.4), x - k, y - k * 3, 2, k + 2); P.R(lit(c, -0.3), x - 1, y - k * 2 + 2, 3, k); P.R(lit(c, -0.4), x - k + 1, y - 3, k * 2 - 2, 3); };
        for (let q = 0; q < 4; q++) { const y = 54 + q * 46; P.R('#5a8490', 7, y, w - 14, 2); P.R('#8ab8c0', 7, y, w - 14, 1); for (let k = 0; k < 5; k++) cup2(24 + k * 32, y, 4 + (k * 3 + q * 2) % 5, ['#a88444', '#7a889c', '#946450'][(k + q) % 3]); } P.g.globalAlpha = 0.10; P.poly('#ffffff', [20, h - 12, 90, 9, 120, 9, 50, h - 12]); P.g.globalAlpha = 1; P.R('rgba(30,40,70,.30)', 0, 0, w, h);
      } }
    ]
  };

  /* ======================= 2-3 THE SCIENCE LAB: evening under the glass dome, everything hums ======================= */
  const GLOW = ['#5af0c0', '#ff7ac8', '#ffc24a', '#6ac8ff', '#b88aff', '#a8f05a'];
  /* a glass vessel with something bright in it; k: 0 cone, 1 ball, 2 tall, 3 jar */
  function flask(P, x, y, k, c, s) {
    s = s || 1; const G = 'rgba(210,236,255,.55)', D = lit(c, -0.25); P.glow(c, x, y - 7 * s, 16 * s, 0.4);
    if (k === 0) { P.poly('rgba(20,24,60,.7)', [x - 7 * s, y, x - 2 * s, y - 11 * s, x + 2 * s, y - 11 * s, x + 7 * s, y]); P.poly(D, [x - 6 * s, y - 1, x - 3.4 * s, y - 7 * s, x + 3.4 * s, y - 7 * s, x + 6 * s, y - 1]); P.poly(c, [x - 5 * s, y - 2, x - 3 * s, y - 6 * s, x, y - 6 * s, x, y - 2]); P.R(G, x - 2 * s, y - 16 * s, 1, 6 * s); P.R(G, x + 2 * s - 1, y - 16 * s, 1, 6 * s); P.R('#e8f6ff', x - 3 * s, y - 17 * s, 6 * s, 1); P.ln(G, x - 2 * s, y - 11 * s, x - 7 * s, y - 1); }
    else if (k === 1) { P.disc('rgba(20,24,60,.7)', x, y - 7 * s, 7 * s); P.disc(D, x, y - 6 * s, 6 * s); P.R('rgba(20,24,60,.75)', x - 6 * s, y - 13 * s, 12 * s, 5 * s); P.disc(c, x - 1, y - 4 * s, 3 * s); P.R(lit(c, 0.5), x - 5 * s, y - 8 * s, 10 * s, 1); P.R(G, x - 2 * s, y - 18 * s, 1, 6 * s); P.R(G, x + 2 * s - 1, y - 18 * s, 1, 6 * s); P.R('#e8f6ff', x - 3 * s, y - 19 * s, 6 * s, 1); P.R('#ffffff', x - 5 * s, y - 10 * s, 1, 3 * s); }
    else if (k === 2) { P.R('rgba(20,24,60,.7)', x - 3 * s, y - 18 * s, 6 * s, 18 * s); P.R(D, x - 2 * s, y - 13 * s, 4 * s, 12 * s); P.R(c, x - 2 * s, y - 13 * s, 2 * s, 12 * s); P.R(lit(c, 0.6), x - 2 * s, y - 13 * s, 4 * s, 1); P.R('#e8f6ff', x - 4 * s, y - 19 * s, 8 * s, 1); P.R(G, x - 3 * s, y - 18 * s, 1, 17 * s); P.R('#8a98c0', x - 4 * s, y - 1, 8 * s, 1); }
    else { P.R('rgba(20,24,60,.7)', x - 6 * s, y - 14 * s, 12 * s, 14 * s); P.R(D, x - 5 * s, y - 10 * s, 10 * s, 9 * s); P.R(c, x - 5 * s, y - 10 * s, 4 * s, 9 * s); P.R(lit(c, 0.6), x - 5 * s, y - 10 * s, 10 * s, 1); P.R('#c8a070', x - 5 * s, y - 16 * s, 10 * s, 3); P.R(G, x - 6 * s, y - 13 * s, 1, 12 * s); }
  }
  function labSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#0c0a30'], [0.5, '#1c1650'], [0.72, '#3a2a78'], [0.86, '#7a4a9c'], [1, '#e08a9a']], 44); S.stars(P, 0, -400, w, 470, 190, 21);
    S.moon(P, Math.round(w * 0.3), -40, 15, '#ffe0c0'); const x = Math.round(w * 0.74); P.glow('#c890ff', x, 20, 70, 0.5); P.disc('#8a5ac8', x, 20, 13); P.disc('#b488e8', x - 2, 18, 10); P.disc('#dcb8ff', x - 5, 14, 4); P.R('#9a6ad8', x - 11, 22, 21, 2); P.ln('#ffd8a0', x - 24, 27, x + 24, 13, 2); P.R('#b488e8', x - 8, 17, 14, 4); P.R('#dcb8ff', x - 8, 16, 7, 3);
  }
  function labFar(P, w) { S.ridge(P, w, 70, [[4, 2, 1]], '#4a3488', 200, { rim: '#8a5ab0' }); S.skyline(P, w, 78, 8, 34, '#3a2a70', { rim: '#7a5ab8', lit: '#ffd98a', how: 0.45, seed: 31 }); }
  function labWall(P, w) {
    const r = rnd(33), F = '#7a8cc8', FD = '#333c78';
    /* the glass of the dome: a tint, reflections, and the struts over it */
    P.R('rgba(70,90,190,.16)', 0, -300, w, 356); for (let k = 0; k < 12; k++) { const x = k * 90 + r(30); P.poly('rgba(200,220,255,.05)', [x, 56, x + 26, 56, x + 146, -300, x + 120, -300]); }
    const st = (x0, y0, x1, y1) => { P.ln(OUT, x0, y0 + 1, x1, y1 + 1, 5); P.ln(FD, x0, y0, x1, y1, 3); P.ln(F, x0 - 1, y0 - 1, x1 - 1, y1 - 1, 1); };
    for (let y = -300, n = 0; y < 50; y += 60, n++) { const o = (n % 2) * 45; for (let x = -90; x < w; x += 90) { st(x + o, y + 60, x + o + 45, y); st(x + o + 45, y, x + o + 90, y + 60); } P.R(OUT, 0, y - 1, w, 5); P.R(FD, 0, y, w, 3); P.R(F, 0, y, w, 1); for (let x = o; x < w; x += 90) { P.disc(OUT, x + 45, y + 1, 5); P.disc(F, x + 45, y + 1, 4); P.disc('#c0d0ff', x + 44, y, 2); } }
    /* the wall under it: big plates, a pipe with a warm line, tiles */
    P.fadeV(0, 56, w, 136, ['#2a2a62', '#2e3a74', '#2f4a80', '#2c426e'], 14); P.R(OUT, 0, 51, w, 9); P.R('#5a6ab0', 0, 52, w, 7); P.R('#a8b8f0', 0, 52, w, 1); P.R('#3a4688', 0, 57, w, 2); for (let x = 10; x < w; x += 45) P.disc('#a8b8f0', x, 55, 1);
    for (let x = 0; x < w; x += 54) { P.R('rgba(10,10,50,.4)', x, 60, 1, 72); P.R('rgba(170,190,255,.10)', x + 1, 60, 1, 72); }
    P.R(OUT, 0, 131, w, 5); P.R('#3f6aa0', 0, 132, w, 3); P.R('#7ab8e8', 0, 132, w, 1); P.R('#26396a', 0, 136, w, 56); for (let x = 0; x < w; x += 14) for (let y = 138; y < 184; y += 9) { P.R((x / 14 + ((y - 138) / 9)) % 3 < 1 ? '#2e4478' : '#2a3e70', x, y, 13, 8); P.R('rgba(170,200,255,.08)', x, y, 13, 1); } P.R('#1c2a54', 0, 184, w, 8); P.R('#4a6aa8', 0, 184, w, 1);
    const shelf2 = (x, y, a) => { P.R(OUT, x - 1, y - 1, a + 2, 6); P.R('#7a88c0', x, y, a, 4); P.R('#c8d4ff', x, y, a, 1); P.R('#3a4688', x, y + 3, a, 1); P.R('rgba(10,8,40,.3)', x + 2, y + 5, a - 4, 4); };
    /* 1: the shelf of bright things */
    shelf2(24, 96, 128); for (let k = 0; k < 7; k++) flask(P, 35 + k * 18, 96, [0, 2, 1, 3, 0, 1, 2][k], GLOW[k % 6]); shelf2(24, 126, 128); for (let k = 0; k < 6; k++) { const x = 32 + k * 21; if (k % 3 === 1) { P.R('#e8d8b8', x, 118, 14, 3); P.R('#d8465a', x + 1, 121, 12, 5); P.R('#4a90d8', x + 2, 114, 10, 4); } else flask(P, x + 5, 126, [3, 0, 3, 2, 1, 3][k], GLOW[(k * 5 + 2) % 6]); }
    /* 2: the two coils, the lightning between them is live */
    for (const x of [206, 304]) { P.R(OUT, x - 19, 170, 38, 16); P.R('#5a6aa8', x - 18, 171, 36, 14); P.R('#a0b0e8', x - 18, 171, 36, 1); P.R('#ffc24a', x - 14, 176, 4, 4); P.R('#5af0c0', x - 6, 176, 4, 4); P.R(OUT, x - 9, 96, 18, 75); for (let y = 97; y < 170; y += 4) { P.R('#c8744a', x - 8, y, 16, 3); P.R('#ffb888', x - 8, y, 5, 1); P.R('#7a3c30', x + 4, y, 4, 3); } P.oval(OUT, x, 90, 20, 9); P.oval('#8a9ad0', x, 90, 18, 7); P.oval('#d0dcff', x - 4, 87, 10, 3); P.glow('#8ac8ff', x, 88, 40, 0.55); }
    P.R(OUT, 236, 150, 38, 36); P.box('#3a4688', 237, 151, 36, 34); P.R('#0c1a30', 241, 155, 28, 14); for (let q = 0; q < 26; q++) P.R('#5af0c0', 242 + q, 162 - Math.round(Math.sin(q * 0.8) * 4 * (q > 8 && q < 18 ? 1 : 0.4)), 1, 1); for (let q = 0; q < 3; q++) { P.disc('#c8d4ff', 246 + q * 9, 177, 3); P.R(OUT, 246 + q * 9, 175, 1, 2); }
    /* 3: the chart of what the world is made of */
    P.R(OUT, 358, 66, 132, 62); P.R('#e8ecff', 359, 67, 130, 60); P.R('#ffffff', 359, 67, 130, 1); const EL = ['#ff8a7a', '#ffc24a', '#8ad8a0', '#7ac0ff', '#c89aff', '#ffa8d0']; for (let y = 0; y < 6; y++) for (let x = 0; x < 15; x++) { if (y === 0 && x > 0 && x < 14) continue; if (y === 1 && x > 1 && x < 10) continue; if (y === 2 && x > 1 && x < 10) continue; const c = EL[Math.floor((x * 0.5 + y * 0.7)) % 6]; P.R(c, 364 + x * 8, 72 + y * 8, 7, 7); P.R(lit(c, 0.4), 364 + x * 8, 72 + y * 8, 7, 1); P.R(lit(c, -0.4), 366 + x * 8, 74 + y * 8, 3, 2); } P.text('STUFF', 402, 78, '#3a4688');
    /* 4: a tank with a plant that has opinions */
    P.R(OUT, 520, 74, 54, 112); P.R('#5a6aa8', 521, 75, 52, 12); P.R('#a0b0e8', 521, 75, 52, 1); P.R('#5a6aa8', 521, 168, 52, 17); P.R('#a0b0e8', 521, 168, 52, 1); P.fadeV(524, 87, 46, 81, ['#1c6a5a', '#2f9a78', '#4ac090'], 8); P.glow('#5af0a0', 547, 130, 60, 0.5); for (const [x, h, c] of [[534, 40, '#a8f05a'], [547, 58, '#5ad070'], [559, 34, '#a8f05a']]) { for (let q = 0; q < h; q += 3) P.R(c, x + Math.round(Math.sin(q / 7 + x) * 3), 166 - q, 3, 3); P.oval(c, x + Math.round(Math.sin(h / 7 + x) * 3) + 1, 164 - h, 6, 4); } P.disc('#ffffff', 546, 104, 3); P.R(OUT, 546, 103, 2, 2); P.poly('rgba(255,255,255,.22)', [527, 160, 535, 88, 541, 88, 533, 160]); for (let q = 0; q < 3; q++) P.R(['#ff5a6a', '#ffc24a', '#5af0c0'][q], 530 + q * 12, 175, 5, 4);
    /* 5: the blackboard and, beside it, Bob */
    P.R(OUT, 606, 68, 128, 60); P.R('#8a6a5a', 607, 69, 126, 58); P.R('#c8a080', 607, 69, 126, 1); P.R('#1f4a4a', 611, 73, 118, 48); const ch = 'rgba(224,244,232,.8)'; P.ln(ch, 620, 108, 650, 108); P.ln(ch, 620, 108, 650, 84); P.ln(ch, 650, 84, 650, 108); P.text('A+B', 660, 80, ch); P.text('=BOOM', 676, 80, ch); P.disc(ch, 696, 104, 9); P.disc('#1f4a4a', 696, 104, 8); P.R(ch, 695, 103, 3, 3); P.oval(ch, 696, 104, 16, 4); P.oval('#1f4a4a', 696, 104, 15, 3); P.text('?', 720, 100, '#ffc24a'); P.R('#e8ecff', 640, 121, 8, 2); P.R('#ff8a7a', 652, 121, 6, 2);
    { const x = 762, B2 = '#b8c0d8'; P.R('#5a6aa8', x - 1, 84, 2, 98); P.R('#5a6aa8', x - 12, 181, 24, 4); P.R(B2, x - 6, 84, 12, 11); P.R(B2, x - 4, 95, 8, 4); P.R('#2a2a62', x - 4, 88, 3, 3); P.R('#2a2a62', x + 1, 88, 3, 3); P.R('#3f6fc0', x - 9, 81, 18, 3); P.R('#3f6fc0', x - 6, 76, 12, 6); P.R(B2, x - 1, 99, 3, 34); for (let q = 0; q < 5; q++) P.R(B2, x - 8 + (q >> 2), 103 + q * 5, 17 - (q >> 2) * 2, 2); P.R(B2, x - 7, 131, 15, 5); P.R(B2, x - 6, 136, 2, 40); P.R(B2, x + 5, 136, 2, 40); P.R(B2, x - 12, 104, 2, 32); P.R(B2, x + 11, 104, 2, 32); P.R('#ff7ac8', x - 5, 99, 11, 3); P.text('BOB', x - 5, 142, '#8a98d0'); }
    /* 6: the robot's place to sleep, and a cupboard with a warning on it */
    P.R(OUT, 806, 92, 66, 94); P.R('#4a5aa0', 807, 93, 64, 92); P.R('#98a8e8', 807, 93, 64, 1); P.R('#181c44', 814, 102, 50, 74); P.glow('#6ac8ff', 839, 136, 50, 0.5); for (let q = 0; q < 6; q++) P.R('#6ac8ff', 818, 108 + q * 11, 3, 5); for (let q = 0; q < 6; q++) P.R('#6ac8ff', 857, 108 + q * 11, 3, 5); P.text('NAP', 834, 122, '#8ad8ff'); P.text('PLEASE', 828, 130, '#8ad8ff'); P.ln('#ff7ac8', 839, 176, 839, 150, 2); P.ln('#ff7ac8', 839, 150, 828, 144, 2);
    /* 7: a round window onto something that swims */
    P.disc(OUT, 928, 110, 33); P.disc('#7a88c0', 928, 110, 31); P.disc('#c8d4ff', 926, 108, 29); P.disc('#7a88c0', 928, 110, 28); P.disc('#16407a', 928, 110, 25); P.disc('#2a6ab0', 924, 104, 17); P.disc('#4a98d8', 921, 100, 9); for (const [x, y, c] of [[918, 114, '#ffc24a'], [938, 102, '#ff7ac8'], [934, 122, '#a8f05a']]) { P.oval(lit(c, -0.2), x, y, 6, 4); P.oval(c, x - 1, y - 1, 4, 2); P.poly(c, [x + 4, y, x + 9, y - 4, x + 9, y + 4]); P.R(OUT, x - 4, y - 1, 1, 1); } for (let q = 0; q < 8; q++) { const a = q / 8 * Math.PI * 2; P.disc('#e8f0ff', 928 + Math.cos(a) * 30, 110 + Math.sin(a) * 30, 1); }
    /* 8: telescope and the drawers of small things */
    shelf2(982, 84, 80); for (let k = 0; k < 4; k++) flask(P, 994 + k * 19, 84, [1, 3, 0, 2][k], GLOW[(k * 2 + 1) % 6]); P.R(OUT, 984, 112, 76, 74); P.R('#4a5490', 985, 113, 74, 72); P.R('#98a8e8', 985, 113, 74, 1); for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { P.box('#5a68a8', 988 + x * 14, 117 + y * 13, 12, 11); P.R('#ffd98a', 992 + x * 14, 122 + y * 13, 4, 2); }
    /* a quiet line of cables and lamps near the floor */
    for (let x = 0; x < w; x += 180) P.hang('#141a40', x, 142, x + 180, 142, 10, 0);
    for (const x of [178, 505, 790, 895]) { P.R(OUT, x - 3, 62, 7, 20); P.R('#ffe9b0', x - 2, 63, 5, 17); P.glow('#ffc46a', x, 72, 44, 0.42); }
    haze(P, w, 60, 132, 'rgba(40,40,110,.20)');
    /* planets on threads */
    for (const [x, y, k, c] of [[92, 34, 9, '#ffc24a'], [122, 22, 5, '#6ac8ff'], [152, 44, 7, '#ff8a4a'], [448, 30, 8, '#c89aff'], [640, 38, 6, '#6af0c0'], [672, 24, 10, '#ff9a6a'], [886, 34, 7, '#ffc24a'], [1020, 28, 9, '#7ab8ff']]) { P.R('rgba(210,220,255,.45)', x, -300, 1, 300 + y - k); P.disc(OUT, x, y, k + 1); P.disc(lit(c, -0.3), x, y, k); P.disc(c, x - 1, y - 1, k - 1); P.disc(lit(c, 0.45), x - k * 0.3, y - k * 0.35, k * 0.4); if (k > 7) { P.ln('#ffe9c0', x - k - 6, y + 4, x + k + 6, y - 4, 2); P.R(c, x - k * 0.6, y - k * 0.3, k * 1.2, k * 0.4); } }
  }
  function labUnder(P, w, h) {   /* under the lab: what makes the light: hamsters */
    P.fadeV(0, 0, w, h, ['#343c70', '#2a2f60', '#1f2250', '#141638'], 24); for (let y = 0; y < h; y += 28) { P.R('rgba(0,0,30,.35)', 0, y, w, 1); P.R('rgba(170,190,255,.10)', 0, y + 1, w, 1); for (let x = (y / 28 % 2) * 32; x < w; x += 64) { P.R('rgba(0,0,30,.35)', x, y, 1, 28); P.R('#8a98d0', x + 4, y + 4, 1, 1); P.R('#8a98d0', x + 59, y + 23, 1, 1); } }
    const wire = (c, a) => { for (let i = 0; i + 3 < a.length; i += 2) { P.ln(OUT, a[i], a[i + 1], a[i + 2], a[i + 3], 5); } for (let i = 0; i + 3 < a.length; i += 2) { P.ln(c, a[i], a[i + 1], a[i + 2], a[i + 3], 3); P.ln(lit(c, 0.5), a[i] - 1, a[i + 1] - 1, a[i + 2] - 1, a[i + 3] - 1, 1); } }; wire('#e8465a', [70, 0, 70, 60, 150, 60, 150, 90]); wire('#ffc24a', [220, 0, 220, 40, 330, 40, 330, 80]); wire('#4ac0f0', [440, 0, 440, 150, 380, 150, 380, 210]); wire('#5ad0a0', [110, 160, 110, 260, 200, 260]); wire('#c87aff', [300, 150, 300, 230, 250, 230]);
    const room = (x, y, a, b, c, f) => { P.glow(c, x + a / 2, y + b / 2, a, 0.4); P.R(OUT, x - 4, y - 4, a + 8, b + 8); P.R('#7a88c8', x - 3, y - 3, a + 6, b + 6); P.R('#c8d4ff', x - 3, y - 3, a + 6, 1); P.fadeV(x, y, a, b, [mix(c, '#141638', 0.8), mix(c, '#2a2f60', 0.55)], 6); P.R('#4a5490', x, y + b - 4, a, 4); f(x, y + b - 4, a); };
    const ham = (x, y, c) => { P.oval(OUT, x, y - 6, 8, 7); P.oval(c, x, y - 6, 7, 6); P.oval('#fff4e0', x + 2, y - 4, 4, 3); P.disc(lit(c, -0.2), x - 2, y - 12, 2); P.R(OUT, x + 4, y - 8, 1, 2); P.R('#ff9ab0', x + 7, y - 6, 1, 1); };
    room(92, 92, 130, 64, '#ffc24a', (x, y) => { for (const [q, c] of [[34, '#e0a868'], [96, '#d8d0c8']]) { P.disc('#c8d4ff', x + q, y - 27, 26); P.disc('#3a3a6a', x + q, y - 27, 24); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; P.ln('#8a98d0', x + q, y - 27, x + q + Math.cos(a) * 24, y - 27 + Math.sin(a) * 24); } ham(x + q, y - 6, c); } P.text('FASTER!', x + 52, y - 54, '#ffe9b0'); });
    room(284, 84, 90, 62, '#6ac8ff', (x, y) => { for (let q = 0; q < 3; q++) { P.R(OUT, x + 8 + q * 27, y - 40, 20, 40); P.R('#3a4688', x + 9 + q * 27, y - 39, 18, 39); P.R(['#5af0c0', '#ffc24a', '#ff5a6a'][q], x + 12 + q * 27, y - 8 - q * 10, 12, 6 + q * 8); P.R('#c8d4ff', x + 14 + q * 27, y - 43, 8, 4); P.R('#ffffff', x + 16 + q * 27, y - 34, 4, 1); } });
    room(180, 214, 120, 66, '#ff7ac8', (x, y) => { P.R('#8a98d0', x + 10, y - 16, 98, 3); P.R('#5a68a8', x + 14, y - 13, 3, 13); P.R('#5a68a8', x + 100, y - 13, 3, 13); ham(x + 30, y, '#c89060'); flask(P, x + 56, y - 16, 0, '#5af0c0'); flask(P, x + 76, y - 16, 1, '#ffc24a'); flask(P, x + 96, y - 16, 2, '#ff7ac8'); P.R('#e8ecff', x + 24, y - 14, 10, 8); });
    room(350, 214, 80, 58, '#a8f05a', (x, y) => { P.oval('#5ab83a', x + 40, y - 12, 26, 14); P.oval('#8ae05a', x + 36, y - 16, 18, 8); P.disc('#ffffff', x + 32, y - 18, 4); P.disc('#ffffff', x + 46, y - 18, 4); P.R(OUT, x + 32, y - 18, 2, 3); P.R(OUT, x + 46, y - 18, 2, 3); P.R('#2a6a2a', x + 34, y - 8, 12, 2); });
    P.dark(w / 2, h, w * 0.8, 0.5, 170);
  }
  const labTile = (() => { const st = tiles.metal({ metal: '#46518a', top: '#b8dcf4', brick: '#6ec8f4', shelf: '#8a9ad8', legs: '#c8d4ff' }); return (P, t, tx, ty, i) => {
    if (t === 2) {   /* a circuit: it crashes when he flies into it */
      P.R(OUT, 0, 0, 16, 16); P.R('#58b8ec', 1, 1, 14, 14); P.R('#c8f0ff', 1, 1, 14, 1); P.R('#9adcf8', 1, 2, 1, 12); P.R('#2f7ab8', 1, 14, 14, 1); P.R('#2f7ab8', 14, 2, 1, 12); P.R('#1f3a6a', 5, 5, 6, 6); P.R('#4a6ab0', 5, 5, 6, 1); P.R('#ffe08a', 7, 7, 2, 2); for (const q of [6, 9]) { P.R('#fff0b0', q, 2, 1, 3); P.R('#fff0b0', q, 11, 1, 3); P.R('#fff0b0', 2, q, 3, 1); P.R('#fff0b0', 11, q, 3, 1); } return; }
    st(P, t, tx, ty, i); if (t !== 1) return; const h = i.h;
    if (!i.u && !i.l && !i.r) { if ((tx + ty * 3) % 7 < 3) { const c = (tx + ty * 3) % 7 === 1 ? '#ffc24a' : '#5af0c0'; P.R(lit(c, -0.45), 0, 8, 16, 1); if (h % 3 === 0) { P.R(lit(c, -0.45), 8, 8, 1, 8); } if (h % 4 === 1) { P.R('#1c2250', 5, 5, 7, 6); P.R(c, 7, 7, 3, 2); } } }
    if (i.u) { P.R('#e8f8ff', 0, 0, 16, 2); P.R('#ffffff', 0, 0, 16, 1); P.R('#a8d4f0', 0, 2, 16, 2); P.R('#6a9ac8', 0, 4, 16, 1); P.R(OUT, 0, 5, 16, 1); if (tx % 2 === 0) P.R('#6a9ac8', 0, 1, 1, 4); P.R(tx % 4 === 1 ? '#5af0c0' : '#2c5a80', 5, 7, 6, 1); }
  }; })();
  /* a cupboard of the lab with glass doors; its top is y 0 */
  function labBox(P, w, h, o) {
    o = o || {}; const c = o.c || '#5a68b0'; P.R(OUT, 0, 0, w, h); P.R(c, 1, 5, w - 2, h - 5); P.R(lit(c, 0.25), 1, 5, 1, h - 6); P.R(lit(c, -0.35), w - 2, 5, 1, h - 6);
    const n = Math.max(1, Math.round(w / 32)), g = Math.floor((w - 4) / n);
    for (let k = 0; k < n; k++) { const x = 3 + k * g, a = g - 2, y1 = h > 60 ? Math.round(h * 0.56) : 8; if (h > 60) { P.R(OUT, x, 9, a, y1 - 9); P.fadeV(x + 1, 10, a - 2, y1 - 11, ['#1c2458', '#2f4a80'], 5); const m = Math.round((9 + y1) / 2) + 1; P.R('#8a9ad8', x + 1, m, a - 2, 1); for (let q = 0; q * 11 + 8 < a; q++) { flask(P, x + 7 + q * 11, m, (q + k) % 4, GLOW[(q * 2 + k) % 6], 0.7); flask(P, x + 7 + q * 11, y1 - 2, (q + k * 3 + 2) % 4, GLOW[(q + k * 2 + 3) % 6], 0.7); } P.poly('rgba(220,236,255,.18)', [x + 3, y1 - 3, x + a * 0.5, 10, x + a * 0.7, 10, x + 8, y1 - 3]); }
      for (let y = y1 + 2; y + 12 <= h; y += 14) { P.box(lit(c, 0.08), x, y, a, 12); P.R('#ffd98a', x + a / 2 - 4, y + 4, 8, 2); P.R('#fff4c8', x + a / 2 - 4, y + 4, 8, 1); } }
    P.R(o.top || '#e8f4ff', 0, 0, w, 5); P.R('#ffffff', 0, 0, w, 1); P.R('#8aa4d0', 0, 4, w, 1); P.R(OUT, 0, 5, w, 1); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h);
  }
  const sample = (name) => ({ paint(P, w, h) {   /* a cold box on two posts, one door already open */
    for (const x of [6, 98]) { P.R('rgba(60,72,130,.95)', x, h, 5, 32); P.R('rgba(150,164,220,.95)', x, h, 1, 32); }
    P.R(OUT, 0, 0, 64, h); P.R('#4aa8c8', 1, 1, 62, h - 2); P.R('#ffffff', 0, 0, 64, 1); P.R('#a8ecf8', 1, 1, 62, 3); P.R('#2a6a90', 1, h - 3, 62, 2); P.fadeV(16, 16, 48, 16, ['#1c3a68', '#2f6a90'], 4); P.glow('#8af0ff', 34, 20, 26, 0.45); P.text(name, 21, 7, '#143a5a'); P.star('#e8ffff', 8, 24, 3); P.R('#5af0c0', 24, 37, 4, 4); P.R('#ffc24a', 32, 37, 4, 4); P.R('#ff5a6a', 40, 37, 4, 4);
    P.R(OUT, 64, 32, 48, 16); P.R('#4aa8c8', 64, 33, 47, 14); P.R('#ffffff', 64, 32, 48, 1); P.R('#a8ecf8', 64, 33, 47, 3); P.R('#2a6a90', 64, 45, 47, 2); for (let q = 70; q < 108; q += 7) P.R('#2a6a90', q, 39, 4, 3);
  } });
  LOOKS['2-3'] = {
    ground: '#46518a', top: '#b8dcf4', brick: '#6ec8f4', sky: labSky, air: ['fly', '#8af0ff', '#ffd98a', '#ff9ad8'], spring: ['#e8465a', '#4a7af0', '#a8b8e8'],
    layers: [{ p: 0.06, w: 640, y: 20, h: 60, paint: labFar }, { p: 0.45, w: 1080, y: -300, h: 492, paint: labWall, live(P, x, t, W, lite) {
      const a = x + 206; if (a < W + 40 && a + 98 > -40 && t % 90 < 58) { const r = rnd((t >> 2) + 3); let q = a + 18, y = 88; for (let n = 0; n < 7; n++) { const e = n === 6 ? a + 80 : a + 18 + (n + 1) * 9, b = n === 6 ? 88 : 88 + r(-16, 16); P.ln('#8ac8ff', q, y, e, b, 3); P.ln('#ffffff', q, y, e, b, 1); q = e; y = b; } if (!lite) P.glow('#8ac8ff', a + 49, 88, 60, 0.28 + r(0.2)); }
      const b = x + 547; if (b > -40 && b < W + 40) for (let q = 0; q < 6; q++) P.R('#d8ffe8', b - 18 + (q * 13) % 36, 164 - (t * 0.5 + q * 29) % 74, 2, 2);
      for (let q = 0; q < 6; q++) if ((t >> 4) + q & 1) P.R('#ffffff', x + 818 + (q & 1) * 39, 108 + (q * 11), 3, 5);
    } }],
    tile: labTile, caps: ['#a8d4f0', '#ffffff', OUT, 5], under: { w: 500, paint: labUnder },
    dress: [
      { at: [0, 2, 3, 11], m: [0, 4, 6, 0], paint(P, w, h) {   /* the door he came in by, and its awning */
        P.R('rgba(14,12,44,.55)', 16, 32, 48, 128); P.fadeV(20, 52, 40, 108, ['#3a4a8a', '#5a6ab0'], 7); P.R('#8a9ad8', 20, 52, 1, 108); P.R('#8a9ad8', 60, 52, 1, 108); P.R('#e8f4ff', 26, 60, 28, 30); P.fadeV(28, 62, 24, 26, ['#ffc46a', '#ffeeb8'], 4); P.R('#ffd98a', 52, 108, 3, 10);
        P.R(OUT, 0, 0, w + 2, 32); P.R('#e8465a', 0, 0, w, 31); P.R('#ffd0c8', 0, 0, w, 1); for (let q = 0; q < w; q += 16) { P.R('#f4f0ff', q, 1, 8, 24); P.R(OUT, q, 25, 16, 1); P.R('#e8465a', q + 8, 26, 8, 4); P.R('#d8d4f0', q, 26, 8, 4); } P.R(OUT, 0, 30, w + 2, 2); P.R(OUT, 20, 6, 36, 14); P.R('#1c2458', 21, 7, 34, 12); P.big('LAB', 27, 9, '#8af0ff');
        P.R(OUT, 0, 32, 16, 128); P.R('#5a68b0', 0, 32, 15, 128); P.R('#98a8e8', 0, 32, 1, 128); P.R('#36407c', 13, 32, 2, 128); for (let q = 40; q < 158; q += 16) { P.R('#36407c', 0, q, 13, 1); P.R('#98a8e8', 3, q + 4, 1, 1); }
      } },
      { at: [15, 7, 20, 11], paint: (P, w, h) => labBox(P, w, h, {}) }, { at: [21, 9, 22, 11], paint: (P, w, h) => labBox(P, w, h, { c: '#4a80a8' }) },
      { at: [41, 7, 57, 11], paint(P, w, h) { labBox(P, w, h, { c: '#4f5ca4', top: '#d8ecfa' }); P.R('#2a3064', 0, 1, w, 3); P.R('#8a9ad8', 0, 1, w, 1); P.R('#ffffff', 0, 0, w, 1); for (const x of [66, 202]) { P.R('#c8d4ff', x, 1, 14, 3); P.R('#8a98c8', x + 2, 2, 10, 2); } } },
      { at: [58, 9, 59, 11], paint: (P, w, h) => labBox(P, w, h, { c: '#4a80a8' }) },
      { at: [86, 4, 93, 11], m: [2, 0, 2, 0], paint(P, w, h) {   /* THE BIG MACHINE */
        P.R(OUT, 0, 0, w, h); P.R('#4a5498', 1, 5, w - 2, h - 6); P.R('#8a9ae0', 1, 5, 2, h - 6); P.R('#2c3468', w - 3, 5, 2, h - 6); for (let q = 0; q < 5; q++) { P.R('#2c3468', 1, 30 + q * 24, w - 2, 1); P.R('#6a78c0', 1, 31 + q * 24, w - 2, 1); } for (let y = 9; y < h; y += 24) for (const x of [5, w - 7]) { P.R('#c8d4ff', x, y, 2, 2); }
        /* the big glass ball with a storm in it */
        P.disc(OUT, 64, 52, 33); P.disc('#8a9ad8', 64, 52, 31); P.disc('#d8e4ff', 62, 50, 29); P.disc('#8a9ad8', 64, 52, 28); P.disc('#241a5c', 64, 52, 26); P.disc('#3f2a8a', 62, 50, 19); P.glow('#c87aff', 64, 52, 40, 0.75); P.disc('#ffffff', 64, 52, 3);
        /* dials, a chute, switches */
        for (const [x, y, a] of [[16, 98, 0.6], [16, 74, -0.5], [112, 74, 1]]) { P.disc(OUT, x, y, 9); P.disc('#fff4dc', x, y, 7); P.R('#ff5a6a', x + 2, y - 5, 4, 3); P.ln(OUT, x, y, x + Math.sin(a) * 6, y - Math.cos(a) * 6); } P.R(OUT, 34, 92, 60, 28); P.fadeV(35, 93, 58, 26, ['#10204a', '#1c4a6a'], 5); P.text('HMMMM', 54, 97, '#5af0c0'); for (let q = 0; q < 12; q++) { const k = 3 + (q * 7) % 11; P.R(['#5af0c0', '#ffc24a', '#ff7ac8'][q % 3], 38 + q * 4 + 2, 117 - k, 3, k); } for (let q = 0; q < 3; q++) { P.R(OUT, 102 + q * 8, 96, 6, 18); P.R(['#ff5a6a', '#ffc24a', '#5af0c0'][q], 103 + q * 8, 97 + q * 5, 4, 6); }
        for (let q = -4; q < w; q += 16) P.poly('#ffc24a', [q + 6, h - 6, q + 14, h - 6, q + 8, h, q, h]); P.R(OUT, 0, h - 7, w, 1); for (const x of [28, 96]) { P.R('#c8744a', x, 6, 5, 18); P.R('#ffb888', x, 6, 1, 18); }
        P.R('#e8f4ff', 0, 0, w, 5); P.R('#ffffff', 0, 0, w, 1); P.R('#8aa4d0', 0, 4, w, 1); P.R(OUT, 0, 5, w, 1); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h);
      }, live(P, t) { const r = rnd((t >> 3) + 9); for (let k = 0; k < 4; k++) { const a = r(Math.PI * 2); let x = 64, y = 52; for (let n = 1; n < 4; n++) { const X = 64 + Math.cos(a + r(-0.5, 0.5)) * n * 8, Y = 52 + Math.sin(a + r(-0.5, 0.5)) * n * 8; P.ln(n < 3 ? '#ffffff' : '#ff9af0', x, y, X, Y); x = X; y = Y; } } for (let q = 0; q < 5; q++) if ((t >> 4) + q * 3 & 2) P.R('#ffffff', 34 + q * 14, 86, 4, 3); } },
      ...[[94, 7, 95, '#5a68b0'], [96, 9, 97, '#4a80a8']].map(([a, b, c, col]) => ({ at: [a, b, c, 11], paint: (P, w, h) => labBox(P, w, h, { c: col }) })),
      { at: [157, 11, 157, 11], paint(P, w) { P.R(OUT, 0, 0, w, 5); P.R('#ff7a5a', 0, 0, w, 4); P.R('#ffd0b8', 0, 0, w, 1); P.R('#c8d4ff', 7, 4, 2, 9); P.R('#8a98d0', 3, 12, 10, 2); P.R(OUT, 2, 14, 12, 2); } },
      { at: [164, 4, 167, 4], m: [0, 90, 2, 6], paint(P, w) {   /* the big magnet: two arms on chains */
        for (const x of [8, 48]) for (let y = -88; y < 0; y += 6) { P.R('#8a98d0', x, y, 3, 4); P.R('#d8e4ff', x, y, 1, 4); P.R('#5a68a8', x + 1, y + 4, 1, 2); }
        P.R(OUT, 0, 0, w, 16); P.R('#e8465a', 1, 1, w - 2, 14); P.R('#ffd0c8', 0, 0, w, 1); P.R('#ff8a8a', 1, 1, w - 2, 3); P.R('#9a2440', 1, 12, w - 2, 3); P.R('#f0f4ff', w - 15, 1, 14, 14); P.R('#ffffff', w - 15, 1, 14, 3); P.R('#98a8cc', w - 15, 12, 14, 3); P.R(OUT, w - 16, 0, 1, 16); P.big('N', 20, 5, '#ffe0d8'); P.R('#ffffff', 0, 0, w, 1);
      } },
      { at: [170, 4, 174, 4], m: [2, 90, 0, 6], paint(P, w) { for (const x of [26, 68]) for (let y = -88; y < 0; y += 6) { P.R('#8a98d0', x, y, 3, 4); P.R('#d8e4ff', x, y, 1, 4); P.R('#5a68a8', x + 1, y + 4, 1, 2); } P.R(OUT, 0, 0, w, 16); P.R('#4a7af0', 1, 1, w - 2, 14); P.R('#9ac0ff', 1, 1, w - 2, 3); P.R('#24408a', 1, 12, w - 2, 3); P.R('#f0f4ff', 1, 1, 14, 14); P.R('#ffffff', 1, 1, 14, 3); P.R('#98a8cc', 1, 12, 14, 3); P.R(OUT, 15, 0, 1, 16); P.big('S', 50, 5, '#dce8ff'); P.R('#ffffff', 0, 0, w, 1); }, live(P, t) { for (let k = 0; k < 3; k++) { const f = ((t / 40 + k / 3) % 1); P.g.globalAlpha = (1 - f) * 0.7; P.R('#a8e0ff', -26 + k, 22 + f * 60, 20 - k * 2, 1); } P.g.globalAlpha = 1; } },
      Object.assign({ at: [70, 7, 76, 9], m: [2, 0, 2, 34] }, sample('BRRRR')), Object.assign({ at: [122, 7, 128, 9], m: [2, 0, 2, 34] }, sample('COLD!'))
    ]
  };
  return LOOKS;
};
