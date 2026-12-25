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
    P.R(OUT, 290, 12, 38, 40); P.R('#f0dcc0', 291, 13, 36, 40); P.R('#fff6e0', 291, 13, 2, 40); P.R('#b89880', 322, 13, 5, 40); P.R('#5a4068', 298, 18, 22, 24); P.R('#8a5a80', 298, 18, 22, 2); P.poly(OUT, [284, 13, 309, -14, 334, 13]); P.poly('#5a7a94', [287, 12, 309, -11, 331, 12]); P.poly('#86a8bc', [287, 12, 309, -11, 306, 12]); P.R('#c89030', 308, -23, 2, 13); P.disc('#f0c04a', 309, -13, 2); P.R('#f0c04a', 299, -24, 21, 2); P.poly('#ffe08a', [319, -28, 327, -23, 319, -18]); P.poly('#f0c04a', [296, -28, 303, -28, 306, -23, 303, -18, 296, -18, 299, -23]);
    P.poly('#d89a34', [303, 36, 304, 27, 306, 24, 312, 24, 314, 27, 315, 36]); P.R('#ffe08a', 305, 26, 2, 9); P.R('#8a5a24', 302, 36, 14, 2); P.R('#8a5a24', 308, 38, 2, 2); P.R('#3a2a50', 308, 19, 2, 5);
    schoolWing(P, 222, 172, 174, 100, '#ca6e54', { gap: 42, skip: (X, Y) => Y > 110 });
    P.poly(OUT, [218, 69, 309, 34, 400, 69]); P.poly('#ca6e54', [224, 67, 309, 37, 394, 67]); for (let q = 0; q < 28; q += 4) P.R(lit('#ca6e54', -0.13), 309 - (q + 2) * 2.8, 39 + q, (q + 2) * 5.6, 1); P.ln('#f0dcc0', 220, 67, 309, 35, 3); P.ln('#f0dcc0', 309, 35, 398, 67, 3); P.ln('#fff6e0', 220, 66, 309, 34, 1); clock(P, 309, 56, 11, 0.31, 0.62);
    /* the doors, the steps, the name over them */
    P.R(OUT, 262, 122, 94, 50); P.R('#f0dcc0', 263, 123, 92, 49); P.R('#fff6e0', 263, 123, 92, 1); P.R('#b89880', 263, 134, 92, 2); P.R('#7a3a48', 270, 124, 78, 10); P.big('SCHOOL', 291, 125, '#ffe9b0'); for (const x of [272, 312]) { P.R(OUT, x, 138, 34, 34); P.fadeV(x + 2, 140, 30, 24, ['#ffb45c', '#ffe9a8'], 5); P.R('#3f6a94', x + 1, 139, 32, 2); for (const q of [1, 16, 31]) P.R('#3f6a94', x + q, 139, 2, 33); P.R('#3f6a94', x + 1, 160, 32, 12); P.R('#6a98c0', x + 1, 160, 32, 1); P.R('#ffe08a', x + 13, 156, 1, 6); P.R('#ffe08a', x + 20, 156, 1, 6); } P.glow('#ffb45c', 309, 154, 60, 0.4);
    for (let q = 0; q < 3; q++) { P.R('#a898a4', 256 - q * 5, 169 + q * 3, 106 + q * 10, 3); P.R('#e0d0cc', 256 - q * 5, 169 + q * 3, 106 + q * 10, 1); }
    for (const x of [246, 372]) { P.box('#8a5a4a', x - 6, 160, 13, 11, OUT); P.disc('#c8a038', x, 153, 8); P.disc('#e8c85a', x - 2, 150, 5); }
    /* the flag of the school: an owl's head */
    P.R(OUT, 595, 60, 4, 112); P.R('#e0e0ec', 596, 60, 2, 112); P.disc('#f0c04a', 597, 58, 2); P.poly(OUT, [599, 62, 640, 65, 638, 76, 641, 89, 599, 87]); P.poly('#3f6fc0', [599, 63, 638, 66, 636, 76, 639, 87, 599, 85]); P.poly('#fff0cc', [606, 70, 617, 72, 617, 82, 606, 80]); P.poly('#ffffff', [619, 72, 630, 71, 630, 81, 619, 82]); P.R('#f0a03c', 617, 71, 2, 12); for (let q = 0; q < 3; q++) { P.R('#8aa0d0', 608, 73 + q * 2, 7, 1); P.R('#8aa0d0', 621, 74 + q * 2, 7, 1); }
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
    P.fadeV(0, 56, w, 136, ['#33245e', '#43307c', '#4c3c8c', '#443680'], 14); P.R(OUT, 0, 51, w, 9); P.R('#5a6ab0', 0, 52, w, 7); P.R('#a8b8f0', 0, 52, w, 1); P.R('#3a4688', 0, 57, w, 2); for (let x = 10; x < w; x += 45) P.disc('#a8b8f0', x, 55, 1);
    for (let x = 0; x < w; x += 54) { P.R('rgba(10,10,50,.4)', x, 60, 1, 72); P.R('rgba(170,190,255,.10)', x + 1, 60, 1, 72); }
    P.R(OUT, 0, 131, w, 5); P.R('#7a5ab8', 0, 132, w, 3); P.R('#c8a0ff', 0, 132, w, 1); P.R('#2e2560', 0, 136, w, 56); for (let x = 0; x < w; x += 14) for (let y = 138; y < 184; y += 9) { P.R((x / 14 + ((y - 138) / 9)) % 3 < 1 ? '#372c70' : '#322868', x, y, 13, 8); P.R('rgba(210,190,255,.08)', x, y, 13, 1); } P.R('#221a4a', 0, 184, w, 8); P.R('#6a50a8', 0, 184, w, 1);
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
    P.R(OUT, 606, 68, 128, 60); P.R('#8a6a5a', 607, 69, 126, 58); P.R('#c8a080', 607, 69, 126, 1); P.R('#1f4a4a', 611, 73, 118, 48); const ch = 'rgba(224,244,232,.8)'; P.ln(ch, 620, 108, 650, 108); P.ln(ch, 620, 108, 650, 84); P.ln(ch, 650, 84, 650, 108); P.text('A+B', 660, 80, ch); P.text('= BOOM'.slice(2), 684, 80, ch); P.R(ch, 676, 81, 5, 1); P.R(ch, 676, 83, 5, 1); P.disc(ch, 696, 104, 9); P.disc('#1f4a4a', 696, 104, 8); P.R(ch, 695, 103, 3, 3); P.oval(ch, 696, 104, 16, 4); P.oval('#1f4a4a', 696, 104, 15, 3); P.text('?', 720, 100, '#ffc24a'); P.R('#e8ecff', 640, 121, 8, 2); P.R('#ff8a7a', 652, 121, 6, 2);
    { const x = 762, B2 = '#b8c0d8'; P.R('#5a6aa8', x - 1, 84, 2, 98); P.R('#5a6aa8', x - 12, 181, 24, 4); P.R(B2, x - 6, 84, 12, 11); P.R(B2, x - 4, 95, 8, 4); P.R('#2a2a62', x - 4, 88, 3, 3); P.R('#2a2a62', x + 1, 88, 3, 3); P.R('#3f6fc0', x - 9, 81, 18, 3); P.R('#3f6fc0', x - 6, 76, 12, 6); P.R(B2, x - 1, 99, 3, 34); for (let q = 0; q < 5; q++) P.R(B2, x - 8 + (q >> 2), 103 + q * 5, 17 - (q >> 2) * 2, 2); P.R(B2, x - 7, 131, 15, 5); P.R(B2, x - 6, 136, 2, 40); P.R(B2, x + 5, 136, 2, 40); P.R(B2, x - 12, 104, 2, 32); P.R(B2, x + 11, 104, 2, 32); P.R('#ff7ac8', x - 5, 99, 11, 3); P.text('BOB', x - 5, 142, '#8a98d0'); }
    /* 6: the robot's place to sleep, and a cupboard with a warning on it */
    P.R(OUT, 806, 92, 66, 94); P.R('#4a5aa0', 807, 93, 64, 92); P.R('#98a8e8', 807, 93, 64, 1); P.R('#181c44', 814, 102, 50, 74); P.glow('#6ac8ff', 839, 136, 50, 0.5); for (let q = 0; q < 6; q++) P.R('#6ac8ff', 818, 108 + q * 11, 3, 5); for (let q = 0; q < 6; q++) P.R('#6ac8ff', 857, 108 + q * 11, 3, 5); P.text('NAP', 834, 122, '#8ad8ff'); P.text('PLEASE', 828, 130, '#8ad8ff'); P.ln('#ff7ac8', 839, 176, 839, 150, 2); P.ln('#ff7ac8', 839, 150, 828, 144, 2);
    /* 7: a round window onto something that swims */
    P.disc(OUT, 928, 110, 33); P.disc('#7a88c0', 928, 110, 31); P.disc('#c8d4ff', 926, 108, 29); P.disc('#7a88c0', 928, 110, 28); P.disc('#16407a', 928, 110, 25); P.disc('#2a6ab0', 924, 104, 17); P.disc('#4a98d8', 921, 100, 9); for (const [x, y, c] of [[918, 114, '#ffc24a'], [938, 102, '#ff7ac8'], [934, 122, '#a8f05a']]) { P.oval(lit(c, -0.2), x, y, 6, 4); P.oval(c, x - 1, y - 1, 4, 2); P.poly(c, [x + 4, y, x + 9, y - 4, x + 9, y + 4]); P.R(OUT, x - 4, y - 1, 1, 1); } for (let q = 0; q < 8; q++) { const a = q / 8 * Math.PI * 2; P.disc('#e8f0ff', 928 + Math.cos(a) * 30, 110 + Math.sin(a) * 30, 1); }
    /* 8: telescope and the drawers of small things */
    shelf2(982, 84, 80); for (let k = 0; k < 4; k++) flask(P, 994 + k * 19, 84, [1, 3, 0, 2][k], GLOW[(k * 2 + 1) % 6]); P.R(OUT, 984, 112, 76, 74); P.R('#4a5490', 985, 113, 74, 72); P.R('#98a8e8', 985, 113, 74, 1); for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { P.box('#5a68a8', 988 + x * 14, 117 + y * 13, 12, 11); P.R('#ffd98a', 992 + x * 14, 122 + y * 13, 4, 2); }
    /* a quiet line of cables and lamps near the floor */
    for (let x = 0; x < w; x += 180) P.hang('#141a40', x, 142, x + 180, 142, 10, 0);
    haze(P, w, 60, 132, 'rgba(48,30,110,.22)');
    for (const x of [178, 505, 790, 895]) { P.R(OUT, x - 4, 60, 9, 5); P.R('#a8b8f0', x - 3, 61, 7, 3); P.R(OUT, x - 3, 64, 7, 16); P.fadeV(x - 2, 65, 5, 14, ['#fff6d0', '#ffc46a'], 4); P.R('#ffffff', x - 1, 66, 1, 10); P.R(OUT, x - 2, 80, 5, 2); P.glow('#ffc46a', x, 74, 52, 0.55); P.glow('#ffe6a0', x, 72, 20, 0.5); }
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

  /* ======================= 2-4 THE LIBRARY STACKS: late sun in the old library ======================= */
  function libSky(P, w) { P.fadeV(0, -400, w, 592, [[0, '#4a86c8'], [0.6, '#7ab8e0'], [0.82, '#ffe8b8'], [1, '#ffc46a']], 40); P.glow('#ffe6a0', w * 0.5, 80, 260, 0.6); }
  function libTrees(P, w) { S.ridge(P, w, 120, [[5, 2, 1]], '#c8c070', 200, { rim: '#f0e890', fade: '#d8c878' }); for (let i = 0; i < 13; i++) S.tree(P, i * w / 13 + (i * 23) % 17, 152, 70 + (i * 31) % 44, ['#a8b04a', '#d8a83c', '#88a84a', '#e0984a'][i % 4], { seed: i + 2, out: '#7a6a34', trunk: '#8a6a54' }); haze(P, w, 0, 192, 'rgba(255,226,160,.30)'); }
  /* a bookcase that belongs to the wall: dark, its books all near one brown */
  function wallCase(P, x, y, w, h, seed) {
    P.R(OUT, x - 1, y - 1, w + 2, h + 1); P.R('#5c3238', x, y, w, h); P.R('#8a5248', x, y, w, 3); P.R('#b87a58', x, y, w, 1); P.R('#8a5248', x, y + 3, 1, h - 3); P.R('#7a4440', x + 1, y + 3, 4, h - 3); P.R('#7a4440', x + w - 5, y + 3, 4, h - 3); P.R('#3c2030', x + w - 1, y, 1, h);
    const n = Math.floor((h - 10) / 21), m = w > 90 ? 2 : 1, g = (w - 10) / m; for (let k = 0; k < m; k++) for (let q = 0; q < n; q++) { const X = Math.round(x + 5 + k * g), Y = y + 7 + q * 21, a = Math.round(g) - (k < m - 1 ? 3 : 0); P.R('#2c1828', X, Y, a, 18); books(P, X + 1, Y + 18, a - 2, 15, seed + q * 7 + k * 31, '#5a3040', 0.44); P.R('rgba(20,8,24,.35)', X, Y, a, 4); P.R('#7a4440', X, Y + 18, a, 3); P.R('#a86a50', X, Y + 18, a, 1); if (k < m - 1) { P.R('#7a4440', X + a, Y - 7, 3, 28); } }
    P.R('#5c3238', x, y + h - 5, w, 5); P.R('#8a5248', x, y + h - 5, w, 1);
  }
  function deskLamp(P, x, y, on) { P.R(OUT, x - 5, y - 3, 10, 3); P.R('#e0a848', x - 4, y - 3, 8, 2); P.R('#e0a848', x - 1, y - 12, 2, 10); P.poly(OUT, [x - 9, y - 11, x - 5, y - 18, x + 5, y - 18, x + 9, y - 11]); P.poly('#2f9a6a', [x - 8, y - 12, x - 4, y - 17, x + 4, y - 17, x + 8, y - 12]); P.R('#8af0b8', x - 4, y - 17, 6, 1); P.R('#fff0b0', x - 6, y - 11, 12, 1); if (on !== false) P.glow('#ffd27a', x, y - 7, 34, 0.7); }
  function libWall(P, w) {
    P.fadeV(0, -300, w, 492, ['#1e1026', '#3a1c30', '#5a2c38', '#7a3e3e', '#8a4a42'], 34);
    for (let x = 0; x < w; x += 22) { P.R('rgba(255,210,150,.05)', x, -300, 11, 492); }
    /* the ceiling: arches of wood */
    for (let x = -10; x < w; x += 275) { P.R(OUT, x + 4, -300, 16, 492); P.R('#6a3a3a', x + 5, -300, 14, 492); P.R('#a8684c', x + 5, -300, 2, 492); P.R('#43232e', x + 16, -300, 3, 492); for (let q = 0; q < 130; q += 1) { const y = -200 - Math.sqrt(1 - Math.pow((130 - q) / 137, 2)) * 84; P.R('#6a3a3a', x + 12 + q, y, 1, 11); P.R('#a8684c', x + 12 + q, y, 1, 2); P.R('#6a3a3a', x + 287 - q, y, 1, 11); P.R('#a8684c', x + 287 - q, y, 1, 2); } P.disc(OUT, x + 150, -282, 9); P.disc('#e0a848', x + 150, -282, 7); P.disc('#ffe6a0', x + 149, -283, 4); }
    /* two high windows */
    for (const x of [166, 716]) {
      const a = 100, y0 = -70, y1 = 128; P.glow('#ffc46a', x + a / 2, 50, 150, 0.5); P.R(OUT, x - 8, y0, a + 16, y1 - y0 + 8); P.oval(OUT, x + a / 2, y0, a / 2 + 8, 46); P.R('#d8a878', x - 7, y0, a + 14, y1 - y0 + 7); P.oval('#d8a878', x + a / 2, y0, a / 2 + 7, 45); P.R('#ffe4b4', x - 7, y0, 2, y1 - y0 + 7); P.R('#8a5a4a', x + a + 5, y0, 2, y1 - y0 + 7);
      P.hole(x, y0, a, y1 - y0); for (let q = -40; q < 0; q++) { const b = Math.round(a / 2 * Math.sqrt(1 - q * q / 1600)); P.hole(x + a / 2 - b, y0 + q, b * 2, 1); }
      for (const q of [24, 48, 72]) { P.R('#c8946a', x + q, y0 - 36, 4, y1 - y0 + 36); P.R('#ffe4b4', x + q, y0 - 36, 1, y1 - y0 + 36); P.R('#8a5a4a', x + q + 3, y0 - 36, 1, y1 - y0 + 36); } for (let q = y0; q < y1; q += 33) { P.R('#c8946a', x, q, a, 3); P.R('#ffe4b4', x, q, a, 1); }
      P.poly('rgba(255,255,255,.20)', [x + 6, y1, x + 24, y1, x + 74, y0, x + 56, y0]);
      /* a seat in the window with cushions */
      P.R(OUT, x - 14, y1 + 7, a + 28, 57); P.R('#8a5248', x - 13, y1 + 8, a + 26, 56); P.R('#d8a878', x - 13, y1 + 8, a + 26, 3); P.R('#ffe4b4', x - 13, y1 + 8, a + 26, 1); for (let q = 0; q < 4; q++) P.box('#7a4440', x - 8 + q * 30, y1 + 18, 26, 34); P.round(OUT, x - 6, y1 - 7, 30, 15); P.round('#b8485a', x - 5, y1 - 6, 28, 13); P.R('#e8808a', x - 3, y1 - 6, 22, 2); P.round(OUT, x + 78, y1 - 10, 24, 18); P.round('#3f8a78', x + 79, y1 - 9, 22, 16); P.R('#7ac8a8', x + 81, y1 - 9, 16, 2);
      P.R('#8a5a3a', x + 44, y1 + 2, 18, 4); P.R('#c8465a', x + 45, y1 - 2, 16, 4); P.R('#3f6fc0', x + 47, y1 - 6, 13, 4);
    }
    /* cases on the ground floor */
    wallCase(P, 12, 50, 138, 136, 3); wallCase(P, 300, 50, 116, 136, 11); wallCase(P, 556, 50, 122, 136, 19); wallCase(P, 850, 50, 126, 136, 27);
    /* a ladder on rails */
    for (const x of [340]) { P.R('#e0a848', 296, 56, 124, 2); P.R('#ffe6a0', 296, 56, 124, 1); P.ln(OUT, x, 184, x + 14, 56, 5); P.ln(OUT, x + 22, 184, x + 36, 56, 5); P.ln('#c88a58', x, 184, x + 14, 56, 3); P.ln('#c88a58', x + 22, 184, x + 36, 56, 3); for (let q = 0; q < 9; q++) P.R('#e0a878', x + 2 + q * 1.5, 172 - q * 14, 22, 2); }
    /* the owl over the books: the sign of the school */
    P.R(OUT, 893, 92, 40, 46); P.R('#2c1828', 894, 93, 38, 44); P.glow('#ffc46a', 913, 112, 34, 0.5); P.oval('#c8a070', 913, 118, 11, 15); P.oval('#e8cc9a', 910, 114, 6, 9); P.disc('#fff4d8', 909, 109, 4); P.disc('#fff4d8', 918, 109, 4); P.R(OUT, 909, 108, 2, 3); P.R(OUT, 917, 108, 2, 3); P.poly('#e0a03c', [912, 113, 916, 113, 914, 117]); P.poly('#c8a070', [903, 107, 904, 99, 909, 105]); P.poly('#c8a070', [923, 107, 922, 99, 917, 105]); P.R('#8a5248', 900, 132, 26, 5);
    /* a globe on its stand, a long table with green lamps */
    P.R(OUT, 446, 176, 26, 4); P.R('#8a5248', 447, 176, 24, 3); P.R('#8a5248', 457, 160, 4, 18); P.disc(OUT, 459, 142, 20); P.disc('#c8904a', 459, 142, 19); P.disc('#3a78a8', 459, 142, 17); P.disc('#5aa0c8', 455, 137, 10); P.poly('#8ab05a', [447, 134, 458, 130, 464, 138, 456, 146, 450, 142]); P.poly('#8ab05a', [462, 146, 471, 142, 470, 152, 463, 155]); P.R('#e0a848', 458, 121, 2, 5);
    P.R(OUT, 482, 152, 66, 6); P.R('#a8644a', 483, 153, 64, 4); P.R('#e0a07a', 483, 153, 64, 1); P.R('#7a4440', 487, 157, 4, 29); P.R('#7a4440', 539, 157, 4, 29); P.R('#6a3a3a', 487, 160, 56, 4); deskLamp(P, 500, 152); books(P, 516, 152, 24, 9, 5, '#8a4a42', 0.3);
    /* the map of the world */
    P.R(OUT, 440, 58, 104, 56); P.R('#c8904a', 441, 59, 102, 54); P.R('#ffe0a0', 441, 59, 102, 1); P.R('#e8d4a0', 445, 63, 94, 46); for (const a of [[452, 70, 476, 68, 480, 78, 470, 84, 466, 92, 458, 82], [466, 92, 474, 94, 470, 106, 465, 102], [492, 70, 506, 68, 504, 78, 494, 78], [494, 80, 508, 80, 504, 98, 498, 98], [508, 68, 532, 70, 530, 84, 514, 84], [520, 92, 532, 92, 530, 100, 521, 99]]) { P.poly('#b8945a', a); P.poly('#c8a868', a.map((v, i) => v - (i % 2))); } P.disc('#d8465a', 462, 74, 1); P.disc('#d8465a', 516, 74, 1); for (let q = 0; q < 6; q++) P.R('#d8465a', 466 + q * 8, 72 - (q > 1 && q < 4 ? 2 : 0), 4, 1);
    /* a cabinet, a clock and a sign */
    P.R(OUT, 1000, 116, 78, 70); P.R('#7a4440', 1001, 117, 76, 68); P.R('#d8a070', 1001, 117, 76, 2); for (let y = 0; y < 4; y++) for (let x = 0; x < 5; x++) { P.box('#8a5248', 1004 + x * 14, 122 + y * 15, 13, 13); P.R('#e8d4a0', 1007 + x * 14, 125 + y * 15, 7, 3); P.R('#e0a848', 1009 + x * 14, 131 + y * 15, 3, 2); } deskLamp(P, 1018, 116); P.R(OUT, 1034, 60, 46, 24); P.R('#2f6a58', 1035, 61, 44, 22); P.R('#7ac8a8', 1035, 61, 44, 1); P.R('#ffe6a0', 1037, 63, 40, 1); P.R('#ffe6a0', 1037, 80, 40, 1); P.big('SHHH', 1046, 68, '#ffe6b0'); clock(P, 1010, 76, 12, 0.36, 0.1); P.R('#e8dcc8', 1046, 106, 20, 10); P.R('#b8a890', 1046, 109, 20, 1); P.R('#b8a890', 1046, 112, 20, 1);
    /* the gallery over all of it, and its own cases */
    for (const [x, a, s] of [[12, 138, 41], [300, 236, 43], [556, 146, 47], [850, 236, 53]]) wallCase(P, x, -112, a, 140, s);
    P.R(OUT, 0, 28, w, 14); P.R('#8a5248', 0, 29, w, 11); P.R('#d8a070', 0, 29, w, 2); P.R('#ffe4b4', 0, 29, w, 1); P.R('#43232e', 0, 38, w, 3); for (let x = 6; x < w; x += 24) { P.poly('#7a4440', [x, 41, x + 9, 41, x + 4, 50]); P.R('#a8684c', x, 41, 2, 4); } P.R('rgba(20,8,24,.30)', 0, 42, w, 7);
    for (let x = 0; x < w; x += 9) { P.R(OUT, x, 6, 4, 23); P.R('#a8644a', x + 1, 6, 2, 23); P.R('#e0a07a', x + 1, 6, 1, 23); P.R('#a8644a', x, 14, 4, 3); } P.R(OUT, 0, 1, w, 6); P.R('#c88058', 0, 2, w, 4); P.R('#ffd8a0', 0, 2, w, 1);
    P.R(OUT, 0, -128, w, 12); P.R('#8a5248', 0, -127, w, 9); P.R('#d8a070', 0, -127, w, 1); for (const x of [230, 780]) { P.R('#3c2030', x, -300, 1, 100); }
    /* hanging lamps, low enough to see */
    for (const x of [88, 356, 620, 910]) { P.R('#3c2030', x, -128, 2, 176); P.poly(OUT, [x - 13, 60, x - 6, 48, x + 8, 48, x + 15, 60]); P.poly('#2f9a6a', [x - 11, 59, x - 5, 49, x + 7, 49, x + 13, 59]); P.R('#8af0b8', x - 5, 49, 9, 1); P.R('#fff0b0', x - 9, 60, 20, 2); P.glow('#ffd27a', x + 1, 64, 60, 0.6); P.glow('#ffe6a0', x + 1, 62, 20, 0.5); }
    /* portraits of the great readers, and two big rings of lamps */
    const face = (x, y, k) => { P.R(OUT, x - 22, y - 28, 44, 56); P.R('#c88a3c', x - 21, y - 27, 42, 54); P.R('#ffe08a', x - 21, y - 27, 42, 1); P.R('#ffe08a', x - 21, y - 27, 1, 54); P.R('#8a5a2c', x - 18, y - 24, 36, 48); P.fadeV(x - 16, y - 22, 32, 44, [['#3f5a5a', '#5a3a50', '#4a5a3c', '#3a4a6a'][k % 4], '#2a1c30'], 5); const c = ['#c8b8a0', '#e8a04a', '#8a9ab8', '#d8d0c8'][k % 4]; P.oval(lit(c, -0.25), x, y + 18, 14, 9); P.disc(c, x, y, 10); if (k % 4 === 3) { P.R(c, x - 7, y - 18, 4, 12); P.R(c, x + 3, y - 18, 4, 12); } else { P.poly(c, [x - 10, y - 3, x - 9, y - 14, x - 2, y - 8]); P.poly(c, [x + 10, y - 3, x + 9, y - 14, x + 2, y - 8]); } P.R(OUT, x - 5, y - 2, 2, 3); P.R(OUT, x + 4, y - 2, 2, 3); P.R('#e8808a', x - 1, y + 2, 2, 2); P.R('#ffe6a0', x - 8, y - 4, 7, 1); P.R('#ffe6a0', x + 2, y - 4, 7, 1); P.poly(['#d8465a', '#3f8a78', '#e0b04a', '#5a78c0'][k % 4], [x - 6, y + 10, x, y + 13, x + 6, y + 10, x + 6, y + 17, x, y + 14, x - 6, y + 17]); P.glow('#ffb45c', x, y, 44, 0.25); };
    [[60, 0], [116, 1], [344, 2], [400, 3], [612, 1], [660, 0], [900, 3], [956, 2]].forEach(([x, k]) => face(x, -176, k));
    for (const x of [216, 500, 766, 1040]) { P.R('#c88a3c', x, -300, 2, 104); P.oval(OUT, x + 1, -186, 40, 7); P.oval('#c88a3c', x + 1, -187, 39, 6); P.oval('#3a1c30', x + 1, -188, 33, 3); P.ln('#c88a3c', x, -200, x - 36, -188); P.ln('#c88a3c', x + 2, -200, x + 38, -188); for (let q = -2; q <= 2; q++) { P.R('#fff0b8', x - 2 + q * 16, -204 + Math.abs(q) * 2, 6, 10); P.R('#ffffff', x + q * 16, -202 + Math.abs(q) * 2, 2, 6); } P.glow('#ffd27a', x + 1, -194, 90, 0.6); }
    haze(P, w, 40, 152, 'rgba(90,40,60,.22)');
  }
  function libUnder(P, w, h) {   /* under the library: older books, and the worm who has read them all */
    const r = rnd(71); P.fadeV(0, 0, w, h, ['#4a2a34', '#3a2030', '#2a182c', '#1a1024'], 22); for (let y = 0; y < h; y += 15) for (let x = -((y / 15) % 2) * 18; x < w; x += 36) { P.R('rgba(255,220,170,.05)', x, y, 35, 1); P.R('rgba(10,0,20,.30)', x, y + 14, 36, 1); P.R('rgba(10,0,20,.30)', x + 35, y, 1, 15); }
    const cave = (x, y, a, b, f) => { P.glow('#ffb45c', x + a / 2, y + b / 2, a * 0.8, 0.5); P.R(OUT, x - 4, y + 10, a + 8, b - 6); P.oval(OUT, x + a / 2, y + 12, a / 2 + 4, 17); P.R('#a87a5a', x - 3, y + 11, a + 6, b - 8); P.oval('#a87a5a', x + a / 2, y + 12, a / 2 + 3, 16); P.R('#3a1e2c', x, y + 12, a, b - 12); P.oval('#3a1e2c', x + a / 2, y + 12, a / 2, 14); P.R('#8a5a44', x, y + b - 4, a, 4); P.R('#d8a070', x, y + b - 4, a, 1); f(x, y + b - 4, a); };
    cave(30, 30, 170, 74, (x, y, a) => { for (let q = 0; q < 3; q++) { books(P, x + 6, y - q * 20, 48, 15, 3 + q); P.R('#8a5a44', x + 4, y - q * 20, 52, 3); books(P, x + 114, y - q * 20, 48, 15, 13 + q); P.R('#8a5a44', x + 112, y - q * 20, 52, 3); }
      for (let q = 0; q < 7; q++) { P.disc(OUT, x + 64 + q * 6, y - 7 - (q > 4 ? (q - 4) * 7 : 0), 7); } for (let q = 0; q < 7; q++) { P.disc(q % 2 ? '#8ad05a' : '#a8e87a', x + 64 + q * 6, y - 7 - (q > 4 ? (q - 4) * 7 : 0), 6); } P.disc(OUT, x + 102, y - 29, 9); P.disc('#a8e87a', x + 102, y - 29, 8); for (const q of [99, 107]) { P.disc(OUT, x + q, y - 30, 4); P.disc('#ffffff', x + q, y - 30, 3); P.R(OUT, x + q, y - 30, 1, 2); } P.poly('#f4ecdc', [x + 76, y - 24, x + 88, y - 27, x + 88, y - 15, x + 76, y - 12]); P.R('#c8465a', x + 88, y - 28, 2, 14); });
    cave(270, 40, 150, 70, (x, y) => { P.R(OUT, x + 40, y - 30, 70, 30); P.R('#a8643c', x + 41, y - 20, 68, 20); P.poly('#c87a4a', [x + 41, y - 20, x + 48, y - 34, x + 102, y - 34, x + 109, y - 20]); P.R('#f0c04a', x + 70, y - 24, 9, 9); P.R(OUT, x + 73, y - 20, 3, 3); P.R('#f0c04a', x + 41, y - 20, 68, 2); for (let q = 0; q < 6; q++) { P.R('#e8d4a0', x + 8 + q * 4, y - 6 - (q % 3) * 6, 14, 5); P.disc('#c8a868', x + 8 + q * 4, y - 4 - (q % 3) * 6, 2); } P.text('OVERDUE 1911', x + 50, y - 46, '#ffe0a0'); });
    cave(120, 150, 180, 76, (x, y) => { for (let q = 0; q < 9; q++) { const h2 = 20 + (q * 13) % 34; for (let k = 0; k < h2; k += 6) { const c = BOOK[(q * 3 + k) % 10], o = (k * 7 + q) % 5; P.R(OUT, x + 6 + q * 19 + o - 1, y - k - 6, 17, 6); P.R(c, x + 6 + q * 19 + o, y - k - 6, 15, 5); P.R(lit(c, 0.4), x + 6 + q * 19 + o, y - k - 6, 15, 1); } } });
    cave(360, 160, 120, 64, (x, y) => { P.R('#6a3a3a', x + 14, y - 30, 40, 30); P.R('#b8485a', x + 18, y - 24, 32, 14); P.oval('#3a3450', x + 34, y - 13, 12, 6); P.disc('#3a3450', x + 24, y - 16, 5); P.poly('#3a3450', [x + 19, y - 18, x + 20, y - 25, x + 24, y - 20]); P.poly('#3a3450', [x + 29, y - 18, x + 28, y - 25, x + 24, y - 20]); P.text('Z', x + 14, y - 38, '#d8c8f0'); P.text('Z', x + 8, y - 46, '#d8c8f0'); deskLamp(P, x + 84, y - 14); P.R('#8a5a44', x + 70, y - 14, 30, 3); P.R('#8a5a44', x + 82, y - 11, 4, 11); });
    for (let i = 0; i < 26; i++) { P.R('rgba(240,220,170,.5)', r(w), 240 + r(170), 3 + r(5), 1); } P.dark(w / 2, h, w * 0.8, 0.55, 190);
  }
  /* a bookcase he climbs: its top is y 0. o: { c: wood, name, seed } */
  function stack(P, w, h, o) {
    const c = o.c || '#a8623c'; P.R(OUT, 0, 0, w, h); P.R(c, 1, 4, w - 2, h - 5); P.R(lit(c, 0.35), 1, 5, 1, h - 6); P.R(lit(c, 0.1), 2, 5, 3, h - 6); P.R(lit(c, -0.3), w - 3, 5, 2, h - 6);
    const n = Math.max(1, Math.round((h - 12) / 19)), g = (h - 13) / n; for (let q = 0; q < n; q++) { const Y = Math.round(8 + q * g), b = Math.round(8 + (q + 1) * g) - 3; P.R('#341c2c', 5, Y, w - 10, b - Y); P.R('rgba(255,190,110,.10)', 5, b - 7, w - 10, 7); books(P, 6, b, w - 12, b - Y - 1, o.seed + q * 17); P.R('rgba(16,6,20,.35)', 5, Y, w - 10, 3); P.R(lit(c, 0.1), 5, b, w - 10, 3); P.R(lit(c, 0.45), 5, b, w - 10, 1); P.R(lit(c, -0.35), 5, b + 2, w - 10, 1); }
    if (o.name) { const X = Math.round(w / 2) - 7; P.R(OUT, X, 8, 15, 13); P.R('#f0c04a', X + 1, 9, 13, 11); P.R('#fff0b0', X + 1, 9, 13, 1); P.big(o.name, X + 5, 11, '#5a2c34'); }
    P.R(lit(c, 0.42), 0, 0, w, 5); P.R('#fff0c8', 0, 0, w, 1); P.R(lit(c, 0.62), 0, 1, w, 1); P.R(lit(c, 0.02), 0, 4, w, 1); P.R(OUT, 0, 5, w, 1); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h); P.R(lit(c, -0.4), 1, h - 4, w - 2, 3); P.R(OUT, 0, h - 1, w, 1);
  }
  const aStack = (a, b, c, name, seed, col) => ({ at: [a, b, c, 11], paint: (P, w, h) => stack(P, w, h, { name: name, seed: seed, c: col }) });
  const pile = (x, seed) => ({ at: [x, 11, x, 11], paint(P) { for (let k = 0; k < 4; k++) { const c = BOOK[(k * 3 + seed) % 10]; P.R(OUT, 0, 0 + k * 4, 16, 4); P.R(c, 1, k * 4, 14, 3); P.R(lit(c, 0.45), 1, k * 4, 14, 1); P.R('#f4ead0', k % 2 ? 12 : 1, k * 4 + 1, 3, 2); } P.R('#fff0c8', 0, 0, 16, 1); } });
  const cards = (P, w, h) => { P.R(OUT, 0, 0, w, h); P.R('#a8623c', 1, 5, w - 2, h - 6); for (let y = 8; y + 11 <= h - 1; y += 13) for (let x = 3; x + 13 <= w; x += 13) { P.box('#c07a4a', x, y, 12, 11); P.R('#f4ead0', x + 3, y + 2, 6, 3); P.R('#f0c04a', x + 4, y + 7, 4, 2); } P.R('#e0a064', 0, 0, w, 5); P.R('#fff0c8', 0, 0, w, 1); P.R('#a8623c', 0, 4, w, 1); P.R(OUT, 0, 5, w, 1); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h); };
  LOOKS['2-4'] = {
    ground: '#6e4038', top: '#e8b06a', brick: '#c86a4a', sky: libSky, air: ['dust', '#ffe6b0', '#fff6d8', '#ffc87a'], spring: ['#b8485a', '#ffe6b0', '#8a5248'],
    layers: [{ p: 0.16, w: 640, y: 20, h: 172, paint: libTrees }, { p: 0.45, w: 1100, y: -300, h: 492, over: '#1e1026', paint: libWall }],
    shafts: [{ p: 0.45, w: 1100, list: [[166, -60, 192, 46, -96, '#ffd98a', 0.22], [220, -60, 192, 44, -96, '#ffd98a', 0.2], [716, -60, 192, 46, -96, '#ffd98a', 0.22], [770, -60, 192, 44, -96, '#ffd98a', 0.2]] }],
    tile: tiles.wood({ wood: '#6e4038', top: '#e8b06a', shelf: '#c07a4a', legs: '#f0c04a', brick: '#c86a4a' }), caps: ['#e8b06a', '#fff0c8', '#4a2430', 5], under: { w: 520, paint: libUnder },
    dress: [
      { at: [7, 10, 10, 11], m: [0, 20, 0, 0], paint(P, w, h) {   /* the desk where books come home */
        P.R(OUT, 0, 0, w, h); P.R('#8a4a3c', 1, 5, w - 2, h - 6); for (let x = 4; x < w - 6; x += 19) { P.box('#a8623c', x, 9, 17, 19); } P.R(OUT, 12, 12, 40, 11); P.R('#2f6a58', 13, 13, 38, 9); P.R('#7ac8a8', 13, 13, 38, 1); P.text('RETURNS', 18, 15, '#ffe6b0'); P.R('#e8b06a', 0, 0, w, 5); P.R('#fff0c8', 0, 0, w, 1); P.R('#a8623c', 0, 4, w, 1); P.R(OUT, 0, 5, w, 1); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h); deskLamp(P, 54, 0); P.disc('#f0c04a', 7, -2, 3); P.R('#8a5a24', 4, -1, 7, 1); P.R('#8a5a24', 7, -6, 1, 1);
      } },
      aStack(16, 6, 20, 'A', 3), aStack(21, 9, 22, '', 71, '#8a5040'), aStack(30, 5, 33, 'B', 9), aStack(37, 5, 41, 'C', 15, '#94503c'), aStack(42, 8, 43, '', 75), aStack(44, 10, 45, '', 79, '#8a5040'),
      { at: [56, 10, 56, 11], m: [2, 20, 1, 0], paint(P, w) { P.R(OUT, -2, -20, 5, 21); P.R('#a8623c', -1, -19, 3, 20); P.R('#e8a878', -1, -19, 1, 20); P.R(OUT, -1, 0, 18, 7); P.R('#2f8a68', 0, 0, 16, 5); P.R('#a0f0c8', 0, 0, 16, 1); P.R('#1c5a48', 0, 4, 16, 1); for (const x of [0, 12]) { P.R(OUT, x, 6, 4, 26); P.R('#a8623c', x + 1, 6, 2, 26); P.R('#e8a878', x + 1, 6, 1, 26); } P.R('#8a5040', 3, 18, 10, 2); } },
      { at: [58, 8, 64, 9], m: [2, 0, 2, 32], paint(P, w, h) {   /* the long reading desk */
        P.R('rgba(20,8,26,.34)', 6, 32, w - 12, 32); for (const x of [2, w - 12]) { P.R(OUT, x - 1, 31, 12, 33); P.R('#8a4a3c', x, 31, 10, 33); P.R('#c88058', x, 31, 2, 33); P.R('#5a2c34', x + 8, 31, 2, 33); P.R('#a8623c', x - 1, 58, 12, 5); }
        P.R(OUT, 0, 0, w, 32); P.R('#a8623c', 1, 6, w - 2, 25); for (const x of [4, 41, 78]) { P.box('#c07a4a', x, 10, 31, 17); P.R('#8a4a3c', x + 2, 12, 27, 1); P.R(OUT, x + 11, 17, 9, 4); P.R('#f0c04a', x + 12, 18, 7, 2); } P.R('#8a4a3c', 1, 29, w - 2, 2); P.R('#e8b06a', 0, 0, w, 5); P.R('#fff0c8', 0, 0, w, 1); P.R('#f4c88a', 0, 1, w, 1); P.R('#a8623c', 0, 4, w, 1); P.R(OUT, 0, 5, w, 1); P.R(OUT, 0, 0, 1, 32); P.R(OUT, w - 1, 0, 1, 32);
      } },
      pile(66, 1), aStack(74, 5, 78, 'D', 21), aStack(83, 5, 87, 'E', 27, '#94503c'), aStack(90, 8, 94, 'F', 33),
      { at: [112, 10, 113, 11], paint: cards }, { at: [114, 8, 115, 11], paint: cards },
      aStack(140, 5, 145, 'G', 39, '#94503c'), aStack(151, 5, 155, 'H', 45), aStack(156, 8, 157, '', 81, '#8a5040'), aStack(158, 10, 159, '', 85), pile(163, 4), pile(169, 7),
      { at: [203, 10, 205, 11], m: [6, 22, 6, 0], paint(P, w, h) {   /* Vader's armchair */
        P.round(OUT, 2, -21, w - 4, 30); P.round('#8a3448', 3, -20, w - 6, 28); P.round('#a8485a', 5, -18, w - 12, 22); P.R('#d07a84', 6, -19, w - 16, 2); for (const [x, y] of [[14, -10], [24, -12], [34, -10]]) P.R('#6a2438', x, y, 2, 2); P.round(OUT, -5, 3, 13, 30); P.round('#a8485a', -4, 4, 11, 27); P.R('#d07a84', -3, 4, 8, 2); P.round(OUT, w - 8, 3, 13, 30); P.round('#8a3448', w - 7, 4, 11, 27); P.R('#c06a78', w - 6, 4, 8, 2);
        P.R(OUT, 0, 0, w, 10); P.R('#c85a6c', 0, 0, w, 9); P.R('#ffc0c0', 0, 0, w, 1); P.R('#e88a90', 0, 1, w, 2); P.R('#8a3448', 0, 8, w, 1); P.R('#a8485a', 7, 10, w - 14, 18); P.R('#7a2c40', 7, 26, w - 14, 3); P.R('#6a3a3a', 1, 29, 5, 3); P.R('#6a3a3a', w - 6, 29, 5, 3);
      } }
    ]
  };

  /* ======================= 2-5 THE GYM: a bright hall, every bell rings, the fire drill is an obstacle course ======================= */
  function gymSky(P, w) { P.fadeV(0, -400, w, 592, [[0, '#2f7ed0'], [0.5, '#5aaeea'], [0.8, '#a8e0f8'], [1, '#e8f8ff']], 40); S.sun(P, w * 0.7, -120, 14, '#fff0b0'); }
  function gymClouds(P) { const C = ['#b8d4ec', '#e8f4fc', '#ffffff']; S.cloud(P, 90, -150, 34, C, 3); S.cloud(P, 330, -60, 42, C, 8); S.cloud(P, 560, -170, 30, C, 12); S.cloud(P, 480, 20, 26, C, 17); S.cloud(P, 160, 0, 30, C, 21); }
  function kid(P, x, y, c, h, s) { P.R(c, x - 4, y - 9, 9, 9); P.R(lit(c, 0.25), x - 4, y - 9, 2, 9); P.disc(s, x, y - 13, 4); P.R(h, x - 4, y - 17, 9, 3); P.R(h, x - 4, y - 16, 2, 4); }
  function gymWall(P, w) {
    const r = rnd(55), M = '#9ac4d8';
    P.fadeV(0, -300, w, 370, ['#5a88b4', '#74a4c8', '#8cbcd4', '#a4d0dc'], 26); for (let y = -300; y < 70; y += 12) for (let x = -((y / 12 & 1) * 14); x < w; x += 28) { P.R('rgba(40,70,120,.10)', x, y + 11, 28, 1); P.R('rgba(40,70,120,.10)', x + 27, y, 1, 11); P.R('rgba(255,255,255,.08)', x, y, 27, 1); }
    /* the roof: white trusses, and long high windows with real sky in them */
    for (let x = 0; x < w; x += 220) { const X = x + 14; P.R(OUT, X - 5, -181, 202, 116); P.R('#e8f0f4', X - 4, -180, 200, 114); P.R('#ffffff', X - 4, -180, 200, 2); P.R('#7a9ab8', X - 4, -70, 200, 4); P.hole(X, -176, 192, 106); for (let q = 0; q < 4; q++) { if (q) { P.R('#e8f0f4', X + q * 48 - 2, -176, 4, 106); P.R('#8aa8c4', X + q * 48 + 1, -176, 1, 106); } P.poly('rgba(255,255,255,.22)', [X + 6 + q * 48, -72, X + 14 + q * 48, -72, X + 38 + q * 48, -174, X + 30 + q * 48, -174]); } P.R('#e8f0f4', X, -124, 192, 3); P.R('#8aa8c4', X, -122, 192, 1); }
    for (let x = 0; x < w; x += 55) { P.ln(OUT, x, -238, x + 28, -206, 5); P.ln(OUT, x + 28, -206, x + 55, -238, 5); P.ln('#d8e4ec', x, -238, x + 28, -206, 3); P.ln('#d8e4ec', x + 28, -206, x + 55, -238, 3); } for (const y of [-242, -206]) { P.R(OUT, 0, y - 1, w, 8); P.R('#d8e4ec', 0, y, w, 6); P.R('#ffffff', 0, y, w, 1); P.R('#8aa8c4', 0, y + 5, w, 1); }
    /* the big lamps in their cages, and the banners of the four houses */
    for (let x = 110; x < w; x += 220) { P.R('#4a6a90', x, -200, 2, 168); P.poly(OUT, [x - 15, -18, x - 6, -33, x + 8, -33, x + 17, -18]); P.poly('#3f5f88', [x - 13, -19, x - 5, -32, x + 7, -32, x + 15, -19]); P.R('#fffbe0', x - 12, -19, 26, 4); P.glow('#fff4c8', x + 1, -14, 60, 0.4); }
    const ban = (x, y, c, f) => { P.R('#4a6a90', x - 3, y - 2, 40, 2); P.poly(OUT, [x - 1, y, x + 35, y, x + 35, y + 60, x + 17, y + 49, x - 1, y + 60]); P.poly(c, [x, y, x + 34, y, x + 34, y + 57, x + 17, y + 47, x, y + 57]); P.R(lit(c, 0.3), x, y, 2, 56); P.R(lit(c, -0.2), x + 31, y, 3, 55); P.R('#fff0c8', x + 2, y + 4, 30, 1); P.R('#fff0c8', x + 2, y + 6, 30, 1); f(x + 17, y + 26); };
    ban(20, -58, '#d85a5a', (x, y) => { P.star('#ffe08a', x, y, 8); P.disc('#ffe08a', x, y, 4); }); ban(196, -58, '#4a90d8', (x, y) => { P.poly('#e8f8ff', [x - 9, y + 8, x, y - 11, x + 9, y + 8]); P.poly('#4a90d8', [x - 3, y + 8, x, y + 1, x + 3, y + 8]); }); ban(456, -58, '#4aa87a', (x, y) => { P.disc('#f0ffd8', x, y, 9); P.disc('#4aa87a', x + 4, y - 3, 7); }); ban(640, -58, '#e8a03c', (x, y) => { P.disc('#fff4dc', x, y + 2, 7); for (const q of [-7, 0, 7]) P.disc('#fff4dc', x + q, y - 7 - (q ? 0 : 2), 3); }); ban(880, -58, '#8a68c8', (x, y) => { P.poly('#f4e8ff', [x + 3, y - 12, x - 7, y + 2, x - 1, y + 2, x - 4, y + 12, x + 7, y - 3, x + 1, y - 3]); });
    /* painted lines, then the blue mats of the wall */
    P.R('#e87a5a', 0, 66, w, 5); P.R('#ffb898', 0, 66, w, 1); P.R('#fff6e4', 0, 71, w, 3); P.R('#8cbccc', 0, 74, w, 118); for (let x = 0; x < w; x += 28) P.R('rgba(40,70,120,.10)', x, 74, 1, 50);
    P.R(OUT, 0, 125, w, 2); for (let x = 0; x < w; x += 44) { P.R('#5588ac', x, 126, 43, 60); P.R('#7aacc8', x, 126, 43, 2); P.R('#7aacc8', x, 126, 1, 60); P.R('#3f6a90', x + 42, 126, 2, 60); P.R('#4a7aa0', x + 4, 154, 35, 1); } P.R('#3a5a80', 0, 185, w, 7); P.R('#6a94b8', 0, 185, w, 1);
    /* 1: the stand, with everybody who is not running */
    { const x = 14, ww = 236; for (let q = 3; q >= 0; q--) { const y = 178 - q * 24, a = x + q * 5, b = ww - q * 10; P.R(OUT, a - 1, y - 1, b + 2, 10); P.R('#d8a878', a, y, b, 5); P.R('#f8d8a8', a, y, b, 1); P.R('#5a7a98', a, y + 5, b, 19); P.R('#4a6884', a, y + 5, b, 3); }
      const SK = ['#c89070', '#e8bc98', '#a87050', '#d8a480'], C = ['#c87878', '#7898c0', '#c8a868', '#78a88c', '#a088b8', '#c89070'], HA = ['#4a3a48', '#7a5a48', '#a8885a', '#3a3444']; for (let q = 0; q < 4; q++) for (let k = 0; k < 10 - q; k++) { if (r() < 0.24) continue; kid(P, x + 16 + q * 7 + k * 23 + r(5), 178 - q * 24, C[Math.floor(r(6))], HA[Math.floor(r(4))], SK[Math.floor(r(4))]); }
      P.R('#f8f0e0', 96, 87, 66, 13); P.R('#c8785a', 96, 87, 66, 1); P.text('WALK! RUN!', 101, 91, '#8a5a78'); }
    /* 2: the basket */
    P.R('#4a6a90', 294, -30, 5, 90); P.R('#8ab0cc', 294, -30, 1, 90); P.ln('#4a6a90', 297, 44, 270, 20, 3); P.R(OUT, 263, 30, 66, 44); P.R('#f8fcff', 264, 31, 64, 42); P.R('#d85a4a', 266, 33, 60, 1); P.R('#d85a4a', 266, 70, 60, 1); P.R('#d85a4a', 266, 33, 1, 38); P.R('#d85a4a', 325, 33, 1, 38); P.R('#d85a4a', 285, 48, 22, 1); P.R('#d85a4a', 285, 48, 1, 16); P.R('#d85a4a', 306, 48, 1, 16); P.R('#e87a3c', 282, 72, 28, 3); P.R('#ffb878', 282, 72, 28, 1); for (let q = 0; q < 6; q++) { P.ln('#f4f8fc', 283 + q * 5, 75, 287 + q * 3.6, 94); P.ln('#d0dce8', 308 - q * 5, 75, 304 - q * 3.6, 94); }
    /* 3: the wall bars */
    for (const x of [352, 404]) { P.R(OUT, x - 2, 26, 52, 160); P.R('#a8d0dc', x, 28, 48, 158); for (const q of [0, 22, 44]) { P.R('#c88a58', x + q, 27, 5, 159); P.R('#f0c08a', x + q, 27, 1, 159); P.R('#8a5a44', x + q + 4, 27, 1, 159); } for (let y = 34; y < 184; y += 13) { P.R('#8a5a44', x, y + 3, 48, 1); P.R('#e0a870', x, y, 48, 3); P.R('#ffe0b0', x, y, 48, 1); } } P.g.save(); P.g.globalAlpha = 0.34; P.R('#8cbccc', 350, 26, 108, 160); P.g.restore();
    /* 4: the big board that counts, the way out */
    P.R(OUT, 480, 14, 128, 58); P.R('#2f4468', 481, 15, 126, 56); P.R('#6a88b8', 481, 15, 126, 1); P.R('#16203c', 487, 27, 34, 26); P.R('#16203c', 567, 27, 34, 26); P.R('#16203c', 527, 21, 34, 15); P.big('12', 493, 33, '#ffb84a', 2); P.big('3', 578, 33, '#ff6a5a', 2); P.text('9:59', 536, 26, '#8af0c0'); P.text('US', 500, 59, '#dce8f8'); P.text('BELLS', 574, 59, '#dce8f8'); P.text('ROUND 8', 531, 44, '#ffe08a'); for (let q = 0; q < 6; q++) P.R(q < 4 ? '#8af0c0' : '#3f5a80', 531 + q * 5, 55, 3, 3);
    P.R(OUT, 512, 98, 66, 88); P.R('#e8f0f4', 513, 99, 64, 87); for (const x of [517, 546]) { P.R('#c86a54', x, 103, 27, 83); P.R('#e89a80', x, 103, 1, 83); P.R('#9a4a44', x + 26, 103, 1, 83); P.R(OUT, x + 6, 109, 15, 22); P.fadeV(x + 7, 110, 13, 20, ['#a8dcf0', '#e8fcff'], 4); P.R('#f0d8a0', x + 3, 146, 21, 3); } P.R(OUT, 526, 84, 38, 12); P.R('#2f9a68', 527, 85, 36, 10); P.R('#c8ffd8', 527, 85, 36, 1); P.text('OUT', 531, 88, '#ffffff'); P.poly('#ffffff', [548, 87, 556, 90, 548, 93]); P.R('#ffffff', 544, 89, 5, 2);
    /* 5: ropes and rings from the roof */
    for (const [x, b] of [[636, 176], [660, 168], [684, 180]]) { P.R(OUT, x - 2, -200, 5, b + 200); P.R('#c8a070', x - 1, -200, 3, b + 200); for (let y = -200; y < b; y += 4) P.R('#8a6848', x - 1 + (y >> 2 & 1), y, 2, 1); P.R('#e8c898', x - 2, b - 5, 5, 6); } for (const x of [708, 732]) { P.R('#d8e4ec', x, -200, 1, 270); P.disc('#c88a58', x, 76, 7); P.disc('#8cbccc', x, 76, 4); }
    /* 6: the climbing wall */
    P.R(OUT, 764, 22, 124, 164); P.R('#c8d8dc', 765, 23, 122, 163); for (let y = 23; y < 186; y += 27) for (let x = 765; x < 887; x += 30) { P.R('#dce8e8', x, y, 29, 26); P.R('#f0f8f8', x, y, 29, 1); P.R('#a8bcc8', x + 29, y, 1, 27); P.R('#a8bcc8', x, y + 26, 30, 1); } const HC = ['#e87a5a', '#e8b84a', '#5aa8d8', '#6ab88a', '#a07ac8', '#e88ab0']; for (let q = 0; q < 52; q++) { const x = 770 + r(110), y = 30 + r(150), c = HC[Math.floor(r(6))]; P.oval(lit(c, -0.35), x, y + 1, 3 + r(2), 2 + r(1.4)); P.oval(c, x, y, 3 + r(1), 2); }
    /* 7: the cage of balls */
    P.R('#4a6a90', 912, 106, 72, 3); P.R('#4a6a90', 912, 183, 72, 3); for (let q = 0; q < 19; q++) { const x = 920 + (q % 5) * 14 + (q / 5 & 1) * 5, y = 176 - Math.floor(q / 5) * 15, c = ['#d8804a', '#e0e4ec', '#c85a5a', '#5a90c8', '#d8b84a'][q * 3 % 5]; P.disc(lit(c, -0.4), x, y, 7); P.disc(c, x - 1, y - 1, 6); P.disc(lit(c, 0.35), x - 3, y - 3, 2); P.ln(lit(c, -0.35), x - 5, y, x + 5, y); } for (let q = 0; q <= 8; q++) P.R('#6a8aac', 912 + q * 9, 106, 1, 80); for (let q = 0; q < 6; q++) P.R('#6a8aac', 912, 120 + q * 13, 72, 1);
    /* 8: the stage */
    P.R(OUT, 1000, 24, 96, 130); P.R('#c89058', 1001, 25, 94, 128); P.R('#ffe0a8', 1001, 25, 94, 1); P.fadeV(1007, 32, 82, 121, ['#3a2a50', '#5a3a60', '#7a4a68'], 7); P.glow('#ffd98a', 1048, 110, 50, 0.5); P.R('#2c2036', 1034, 126, 34, 27); P.R('#4a3850', 1034, 126, 34, 2); P.R('#f4ecdc', 1036, 137, 30, 4); for (let q = 0; q < 28; q += 4) P.R(OUT, 1038 + q, 137, 2, 2); for (const [x, d] of [[1007, 1], [1089, -1]]) for (let q = 0; q < 5; q++) { const X = d > 0 ? x + q * 4 : x - 4 - q * 4; P.R(q % 2 ? '#b84858' : '#d8606a', X, 32, 4, 116 - q * 8); P.R('#f0c04a', X, 146 - q * 8, 4, 2); } for (let x = 1007; x < 1089; x += 12) { P.oval('#d8606a', x + 6, 33, 7, 9); P.R('#f0c04a', x + 1, 40, 10, 2); } P.R('#c89058', 994, 153, 106, 33); P.R('#ffe0a8', 994, 153, 106, 2); for (let x = 998; x < 1096; x += 20) P.box('#a8703f', x, 160, 17, 22);
    /* the bells: all of them */
    for (const x of [258, 470, 750, 900]) { P.disc(OUT, x, 88, 9); P.disc('#d8504a', x, 88, 8); P.disc('#ff9a8a', x - 2, 86, 4); P.disc('#8a2838', x, 88, 2); P.R('#8a9ab8', x - 3, 97, 6, 5); }
    haze(P, w, 0, 192, 'rgba(150,206,226,.26)');
  }
  function gymUnder(P, w, h) {   /* under the floor: the old swimming pool that nobody told him about */
    P.fadeV(0, 0, w, h, ['#8a5a48', '#5a3e50', '#3a2e50', '#241c3c'], 20); for (let x = 0; x < w; x += 26) { P.R('#6a4440', x, 0, 9, 26); P.R('#b07a5a', x, 0, 1, 26); } P.R(OUT, 0, 24, w, 6); P.R('#c88a58', 0, 25, w, 4); P.R('#ffd8a0', 0, 25, w, 1);
    P.fadeV(0, 30, w, 116, ['#3a7a94', '#58a4b4', '#7ac4c8'], 10); for (let y = 30; y < 146; y += 8) P.R('rgba(255,255,255,.10)', 0, y, w, 1); for (let x = 0; x < w; x += 8) P.R('rgba(255,255,255,.08)', x, 30, 1, 116); for (let x = 40; x < w; x += 130) { P.R(OUT, x - 14, 30, 28, 5); P.R('#fff6d0', x - 13, 30, 26, 3); P.glow('#fff0b8', x, 40, 60, 0.55); }
    /* the edge, a chair for the lifeguard, a mole at work */
    P.R(OUT, 0, 143, w, 12); P.R('#f0f4ec', 0, 144, w, 6); P.R('#ffffff', 0, 144, w, 1); P.R('#e87a5a', 0, 150, w, 4);
    P.R('#f4e8d0', 60, 84, 3, 60); P.R('#f4e8d0', 86, 84, 3, 60); for (let q = 0; q < 5; q++) P.R('#d8c8a8', 63, 96 + q * 10, 23, 2); P.R('#e85a4a', 56, 78, 38, 6); P.R('#e85a4a', 90, 58, 4, 22); P.oval('#6a5460', 74, 70, 9, 10); P.disc('#8a7480', 74, 58, 7); P.oval('#ffb0a0', 79, 60, 3, 2); P.R('#2a1f34', 72, 55, 9, 3); P.R('#ffffff', 68, 68, 3, 3); P.R('#e85a4a', 66, 50, 17, 4); P.R('#ffd35c', 82, 66, 6, 3);
    P.R(OUT, 238, 122, 76, 5); P.R('#f4f8fc', 238, 122, 76, 3); P.R('#8ab0c8', 300, 127, 4, 18); P.R('#8ab0c8', 310, 127, 4, 18); P.big('DEEP', 356, 86, '#eaffff', 2);
    P.fadeV(0, 156, w, 150, ['#4ad0e0', '#2aa8d0', '#1c7ab8', '#165a98'], 14); const r = rnd(9); for (let q = 0; q < 60; q++) P.R(q % 3 ? 'rgba(200,255,255,.35)' : 'rgba(255,255,255,.6)', r(w), 158 + Math.pow(r(), 2) * 120, 8 + r(20), 1); for (let k = 1; k < 3; k++) for (let x = 0; x < w; x += 12) P.R(x % 24 ? '#ffffff' : '#ff6a5a', x, 156 + k * 30 + Math.round(Math.sin(x / 20) * 2), 9, 3);
    const gopher = (x, y, c) => { P.oval('#a87850', x, y, 14, 8); P.disc('#c89868', x + 12, y - 4, 8); P.disc('#a87850', x + 8, y - 11, 3); P.disc('#a87850', x + 16, y - 11, 3); P.R(c, x + 8, y - 8, 14, 4); P.R('#e8fcff', x + 14, y - 7, 5, 2); P.R('#ffffff', x + 17, y, 3, 3); P.R('#4ad0e0', x - 18, y + 1, 44, 10); P.R('rgba(255,255,255,.7)', x - 16, y + 1, 40, 1); }; gopher(170, 158, '#e85a4a'); gopher(390, 158, '#ffc24a'); P.disc(OUT, 300, 158, 13); P.disc('#ff8a5a', 300, 158, 12); P.disc('#fff4dc', 300, 158, 8); P.disc('#2aa8d0', 300, 158, 5); P.R('#2aa8d0', 285, 163, 32, 12);
    P.R('#143a70', 0, 304, w, 4); P.fadeV(0, 306, w, h - 306, ['#5a88a8', '#3a5a88', '#24386a'], 8); for (let x = 0; x < w; x += 20) P.R('rgba(0,10,40,.25)', x, 306, 1, h); for (let y = 306; y < h; y += 14) P.R('rgba(0,10,40,.25)', 0, y, w, 1); P.R('#ffe08a', 212, 292, 16, 12); P.R('#8a5a3a', 210, 296, 20, 9); P.R('#ffd35c', 218, 299, 4, 4);
  }
  /* a vaulting box: wooden steps with a leather top. Its top is y 0 */
  function vault(P, w, h, c, k) {
    P.R(OUT, 0, 0, w, h); const n = Math.round((h - 8) / 12), g = (h - 9) / n; for (let q = 0; q < n; q++) { const y = Math.round(8 + q * g), b = Math.round(8 + (q + 1) * g) - 1, W2 = lit('#d8965a', -q * 0.05); P.R(W2, 1, y, w - 2, b - y); P.R(lit(W2, 0.4), 1, y, w - 2, 1); P.R(lit(W2, -0.3), 1, b - 1, w - 2, 1); P.R(OUT, 0, b, w, 1); P.R(OUT, w / 2 - 6, y + (b - y) / 2 - 1, 12, 4); P.R('#6a4038', w / 2 - 5, y + (b - y) / 2, 10, 2); P.R(lit(W2, -0.12), 4, y + 3, w / 2 - 13, 1); P.R(lit(W2, -0.12), w / 2 + 9, y + 5, w / 2 - 14, 1); P.R(lit(W2, 0.2), 1, y, 1, b - y); P.R(lit(W2, -0.25), w - 3, y, 2, b - y); }
    P.R(c, 0, 0, w, 8); P.R(lit(c, 0.62), 0, 0, w, 1); P.R(lit(c, 0.3), 0, 1, w, 2); P.R(lit(c, -0.32), 0, 6, w, 2); for (let x = 5; x < w - 2; x += 8) P.R('#ffe08a', x, 5, 1, 1); P.R(OUT, 0, 8, w, 1); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h); if (k) { P.R('#fff4dc', w / 2 - 6, h / 2 + 5, 13, 13); P.big(k, w / 2 - 2, h / 2 + 8, '#d8504a'); }
  }
  /* a tower of soft mats */
  function mats(P, w, h, C) { P.R(OUT, 0, 0, w, h); const n = Math.round(h / 16); for (let q = 0; q < n; q++) { const c = C[q % C.length], y = q * 16; P.R(c, 1, y, w - 2, 15); P.R(lit(c, 0.5), 1, y, w - 2, 1); P.R(lit(c, 0.22), 1, y + 1, w - 2, 3); P.R(lit(c, -0.3), 1, y + 12, w - 2, 3); P.R('#fff6e4', 1, y + 7, w - 2, 1); P.R(OUT, 0, y + 15, w, 1); P.R('#fff6e4', w / 2 - 5, y + 5, 10, 5); P.R(lit(c, -0.4), w / 2 - 4, y + 7, 8, 1); } P.R('#ffffff', 0, 0, w, 1); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h); }
  /* a toy brick seen from the side: studs stay under its top line */
  function toyBrick(P, x, y, w, c) { P.R(OUT, x, y, w, 16); P.R(c, x, y + 1, w - 1, 14); P.R(lit(c, 0.42), x, y + 1, w - 1, 1); P.R(lit(c, 0.18), x, y + 2, 1, 12); P.R(lit(c, -0.28), x, y + 13, w - 1, 2); for (let q = 3; q + 5 < w; q += 8) { P.R(lit(c, 0.3), x + q, y + 4, 4, 2); P.R(lit(c, -0.24), x + q, y + 6, 4, 1); } }
  const RED = '#ec4a3c', truckWheel = (P, x, y) => { P.disc(OUT, x, y, 11); P.disc('#3c3a50', x, y, 10); P.disc('#5a5870', x - 1, y - 1, 8); P.disc(OUT, x, y, 6); P.disc('#ffc83c', x, y, 5); P.disc('#fff0a8', x - 1, y - 1, 2); P.R(OUT, x - 1, y - 1, 2, 2); };
  const gymTile = (() => { const st = tiles.wood({ wood: '#a8643c', top: '#ffc878', brick: '#ec4a3c', shelf: '#e0a870', legs: '#8aa4c0' }); return (P, t, tx, ty, i) => {
    if (t === 2) { P.R(OUT, 0, 0, 16, 16); toyBrick(P, 0, 0, 16, tx % 2 ? '#ec4a3c' : '#ffc23c'); return; }
    if (t === 7 && tx >= 88 && tx <= 101) { P.R(OUT, i.l ? 0 : -1, 0, 17, 7); P.R('#d8e4f0', 0, 1, 16, 5); P.R('#ffffff', 0, 0, 16, 2); P.R('#8a9cb8', 0, 5, 16, 1); P.R('#ec4a3c', 5, 2, 6, 3); return; }
    if (t === 7 && tx >= 49 && tx <= 56) { P.R(OUT, i.l ? 0 : -1, 0, 17, 9); P.R('#d87a4a', 0, 1, 16, 7); P.R('#fff0d0', 0, 0, 16, 1); P.R('#f0a870', 0, 1, 16, 2); P.R('#9a4a34', 0, 6, 16, 2); P.R('#ffd8a8', 7, 4, 2, 1); return; }
    st(P, t, tx, ty, i); if (t !== 1) return;
    if (ty === 11) { P.R('#3f7ac8', 0, 0, 16, 16); P.R('#5a98e0', 0, 0, 16, 4); P.R('#2c5a9c', 0, 12, 16, 4); P.R('#fff6e4', 0, 8, 16, 1); return; }
    if (!i.u) return; P.R('#ffd48c', 0, 0, 16, 5); P.R('#fff6dc', 0, 0, 16, 1); P.R('#e8a85c', 0, 4, 16, 1); P.R('#5a3038', 0, 5, 16, 1); const L = tx % 24; if (L === 4 || L === 5) P.R('#ec4a3c', 0, 1, 16, 3); else if (L === 13) P.R('#3f7ac8', 0, 1, 16, 3); else if (L === 18) P.R('#ffffff', 0, 1, 16, 3); else if (i.h % 5 === 1) P.R('#ffffff', 3 + i.h % 7, 2, 5, 1);
  }; })();
  LOOKS['2-5'] = {
    ground: '#a8643c', top: '#ffd48c', brick: '#ec4a3c', sky: gymSky, air: ['dust', '#ffffff', '#fff4d0'], spring: ['#3f7ac8', '#fff6e4', '#d8965a'],
    layers: [{ p: 0.08, w: 700, y: -220, h: 280, paint: gymClouds }, { p: 0.45, w: 1100, y: -300, h: 492, over: '#5a88b4', paint: gymWall, live(P, x, t, W) {
      const on = t % 60 < 30; for (const b of [258, 470, 750, 900]) { const X = x + b; if (X < -20 || X > W + 20) continue; const k = t >> 1 & 1; P.R('#8a9ab8', X - 5 + k * 5, 98, 3, 4); if (on) { P.g.globalAlpha = 0.8; for (const s of [-1, 1]) { P.R('#fff0a8', X + s * (13 + k) - 1, 84, 2, 8); P.R('#fff0a8', X + s * (17 + k) - 1, 82, 2, 12); } P.g.globalAlpha = 1; } }
      for (let q = 0; q < 6; q++) { const X = x + 40 + q * 36, y = 178 - (q % 3) * 24; if ((t + q * 17) % 80 < 34 && X > -9 && X < W + 9) { P.R('#e8bc98', X, y - 24, 2, 5); P.R('#e8bc98', X + 8, y - 24, 2, 5); } }   /* arms go up */
    } }],
    shafts: [{ p: 0.45, w: 1100, list: [[60, -70, 192, 60, 90, '#fff4c8', 0.17], [280, -70, 192, 60, 90, '#fff4c8', 0.17], [500, -70, 192, 60, 90, '#fff4c8', 0.15], [720, -70, 192, 60, 90, '#fff4c8', 0.17], [940, -70, 192, 60, 90, '#fff4c8', 0.17]] }],
    tile: gymTile, caps: (tx) => (tx >= 127 && tx <= 135 ? ['#5a98e0', '#e0f0ff', '#1c3a6a', 5] : ['#ffd48c', '#fff6dc', '#5a3038', 5]), under: { w: 480, paint: gymUnder },
    dress: [
      { at: [16, 10, 17, 11], paint: (P, w, h) => vault(P, w, h, '#4aa87a') }, { at: [23, 8, 24, 11], paint: (P, w, h) => vault(P, w, h, '#3f7ac8') },
      { at: [30, 10, 36, 10], m: [8, 0, 8, 9], paint(P, w) {   /* practice smoke: it may be walked on, nobody knows why */
        const r = rnd(4); for (let q = 0; q < 20; q++) P.disc('#4a4468', -2 + q * (w + 4) / 19, 12 + r(4), 7 + r(2)); for (let q = 0; q < 20; q++) P.disc('#8a84ac', -2 + q * (w + 4) / 19, 11 + r(4), 6 + r(2)); for (let q = 0; q < 16; q++) P.disc('#b8b4d0', 2 + q * (w - 4) / 15, 8 + r(3), 5 + r(1)); P.hole(-8, -8, w + 16, 8); P.R('#8a84ac', 0, 1, w, 5); P.R('#d8d4ec', 0, 1, w, 3); P.R('#ffffff', 0, 0, w, 1); P.R('#4a4468', -1, 0, 1, 9); P.R('#4a4468', w, 0, 1, 9); for (let q = 6; q < w; q += 17) { P.R('#d8d4ec', q, 9 + q % 3, 6, 1); P.R('#6a6490', q + 5, 14 + q % 2, 7, 1); }
      } },
      { at: [49, 6, 56, 11], deco: true, paint(P, w, h) { for (const x of [68, 112]) { P.R('rgba(60,72,110,.95)', x, 8, 6, h - 12); P.R('rgba(150,172,206,.95)', x + 1, 8, 4, h - 12); P.R('rgba(230,240,250,.95)', x + 1, 8, 1, h - 12); P.R('#3c4870', x - 8, h - 4, 22, 4); P.R('#96acce', x - 8, h - 4, 22, 1); } } },
      { at: [71, 7, 72, 11], paint: (P, w, h) => mats(P, w, h, ['#ffc23c', '#3f7ac8', '#e8584a', '#4aa87a']) }, { at: [144, 6, 145, 11], paint: (P, w, h) => mats(P, w, h, ['#e8584a', '#ffc23c', '#4aa87a', '#3f7ac8', '#a070c8']) },
      { at: [116, 8, 119, 11], paint: (P, w, h) => vault(P, w, h, '#e8584a', '8') },
      { at: [89, 1, 101, 8], deco: true, m: [0, 0, 0, 0], paint(P, w, h) {   /* the ladder of the truck, and the window it goes to */
        P.R(OUT, 138, 0, 44, 40); P.R('#e8d4b0', 139, 1, 42, 38); P.R('#fff6e4', 139, 1, 42, 1); P.R(OUT, 143, 5, 34, 30); P.fadeV(144, 6, 32, 28, ['#ffb84a', '#ffe9a8'], 5); P.poly('#ec6a5a', [144, 6, 153, 6, 146, 30, 144, 30]); P.poly('#ec6a5a', [176, 6, 167, 6, 174, 30, 176, 30]); P.R('#e8d4b0', 159, 6, 2, 28);
        const x0 = 14, y0 = h, x1 = 142, y1 = 34; for (const d of [0, 13]) { P.ln(OUT, x0 + d, y0 + 2, x1 + d, y1, 6); } for (let q = 0; q <= 13; q++) { const f = q / 13; P.R('#98a8c4', x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, 13, 2); } for (const d of [0, 13]) { P.ln('#b0bed4', x0 + d, y0 + 2, x1 + d, y1, 4); P.ln('#e8f0f8', x0 + d - 1, y0 + 1, x1 + d - 1, y1 - 1, 1); }
      } },
      { at: [88, 9, 97, 11], m: [6, 0, 0, 0], paint(P, w, h) {   /* the fire truck, built of toy bricks */
        P.R(OUT, -5, 28, 6, 12); P.R('#d8e4f0', -5, 29, 5, 9); for (let y = 0; y < 3; y++) for (let x = y % 2 ? -16 : 0; x < w; x += 32) P.clip(0, 0, w, h, () => toyBrick(P, x, y * 16, 32, y === 1 ? '#fff0e0' : lit(RED, (x / 32 + y) % 3 === 1 ? -0.08 : 0)));
        for (const x of [40, 74, 108]) { P.R(OUT, x, 14, 28, 22); P.R('#8a9cb8', x + 1, 15, 26, 20); P.R('#d8e4f0', x + 1, 15, 26, 1); for (let q = 0; q < 6; q++) P.R('#5a6c8c', x + 2, 18 + q * 3, 24, 1); P.R('#ffc23c', x + 11, 23, 5, 3); } P.disc(OUT, 148, 26, 9); P.disc('#ffc23c', 148, 26, 8); P.disc('#c88a2c', 148, 26, 5); P.disc('#ffc23c', 148, 26, 2);
        P.R(OUT, 0, 40, w, 8); P.R('#3c3a50', 0, 41, w, 6); truckWheel(P, 24, h - 11); P.R('#ffffff', 0, 0, w, 1); P.R('#ffa898', 0, 1, w, 1); P.R(OUT, 0, 0, 1, h);
      } },
      { at: [98, 8, 101, 11], m: [0, 9, 6, 0], paint(P, w, h) {
        for (let y = 0; y < 4; y++) for (let x = y % 2 ? -16 : 0; x < w; x += 32) P.clip(0, 0, w, h, () => toyBrick(P, x, y * 16, 32, y === 2 ? '#fff0e0' : lit(RED, (x / 32 + y) % 2 ? -0.08 : 0)));
        P.R(OUT, 8, 8, 24, 24); P.fadeV(9, 9, 22, 22, ['#6ac0f0', '#d8f8ff'], 4); P.R('#ffffff', 11, 11, 3, 14); P.R(OUT, 38, 8, 26, 24); P.fadeV(39, 9, 25, 22, ['#6ac0f0', '#d8f8ff'], 4); P.poly('#ffffff', [44, 29, 50, 10, 54, 10, 48, 29]); P.disc('#c89868', 20, 24, 6); P.R('#ffc23c', 13, 16, 15, 4); P.R(OUT, 22, 23, 1, 2); P.text('FIRE', 10, 38, '#d8402c'); P.R('#ffe08a', 58, 39, 6, 7); P.R('#ffffff', 60, 40, 4, 3);
        P.R(OUT, 0, 56, w + 5, 8); P.R('#3c3a50', 0, 57, w + 4, 6); P.R('#d8e4f0', w - 2, 52, 7, 8); truckWheel(P, 28, h - 11); P.R('#ffffff', 0, 0, w, 1); P.R('#ffa898', 0, 1, w, 1); P.R(OUT, w - 1, 0, 1, 52); P.R(OUT, 0, 0, 1, 16);
        P.R('rgba(30,30,60,.9)', 42, -7, 14, 7); P.R('#5aa0f0', 43, -6, 12, 6);
      }, live(P, t) { if (t % 24 < 12) { P.R('#d8f0ff', 44, -5, 5, 4); P.glow('#6ab8ff', 48, -3, 22, 0.7); } } }
    ]
  };

  /* ======================= 2-FORT THE GOALIE'S NET: the evening match, the whole school in the stand ======================= */
  function matchSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#0c1040'], [0.45, '#1c2468'], [0.74, '#3f3a90'], [0.88, '#8a5aa8'], [1, '#f0a08a']], 44); S.stars(P, 0, -400, w, 400, 150, 8); S.moon(P, Math.round(w * 0.82), -120, 13, '#fff0c8');
    S.streaks(P, w, 20, 70, 'rgba(255,190,190,.20)', 12, 5);
  }
  function matchFar(P, w) { S.skyline(P, w, 128, 10, 52, '#3a3478', { rim: '#7a6ab8', lit: '#ffd98a', how: 0.5, seed: 12 }); for (let i = 0; i < 16; i++) S.tree(P, i * w / 16 + (i * 19) % 23, 142, 28 + (i * 17) % 18, ['#4a3a70', '#54407a', '#3f3a6c'][i % 3], { seed: i + 1, out: '#2a2450', trunk: '#2a2450' }); }
  function standWall(P, w) {
    const r = rnd(77), SK = ['#c88a68', '#e8b898', '#9a6048', '#d89c78'], HA = ['#2c2440', '#5a3a40', '#8a5a3c', '#c8a060', '#3a3450'], CC = ['#e85a5a', '#4a8ae0', '#f0b83c', '#48a878', '#a868c8', '#f0f0f4', '#e88a4a'];
    /* the light towers behind the stand, up to the stars */
    for (const x of [70, 420, 770]) { P.R(OUT, x - 5, -120, 11, 250); P.R('#4a5088', x - 4, -120, 9, 250); P.R('#8a90c8', x - 4, -120, 1, 250); for (let y = -116; y < 100; y += 14) { P.ln('#2a2c58', x - 3, y, x + 4, y + 12); P.ln('#2a2c58', x + 4, y, x - 3, y + 12); } P.R(OUT, x - 34, -166, 69, 44); P.R('#5a62a0', x - 33, -165, 67, 42); P.R('#a8b0e8', x - 33, -165, 67, 1); for (let a = 0; a < 5; a++) for (let b = 0; b < 3; b++) { P.R(OUT, x - 31 + a * 13, -163 + b * 13, 12, 12); P.disc('#fff8d8', x - 25 + a * 13, -157 + b * 13, 5); P.disc('#ffffff', x - 25 + a * 13, -157 + b * 13, 3); } P.glow('#fff0b8', x, -144, 150, 0.7); P.glow('#ffffff', x, -144, 60, 0.5); }
    /* the roof of the stand, with its flags */
    for (const x of [110, 280, 450, 620, 790]) { P.R(OUT, x - 24, 24, 48, 15); P.R('#5a62a0', x - 23, 25, 46, 13); for (let q = 0; q < 4; q++) { P.R('#fffbe0', x - 21 + q * 11, 27, 9, 9); P.R('#ffffff', x - 19 + q * 11, 29, 5, 5); } P.R(OUT, x - 14, 39, 4, 6); P.R(OUT, x + 10, 39, 4, 6); P.glow('#fff0b8', x, 31, 74, 0.8); }
    P.R(OUT, 24, 43, 852, 22); P.R('#5a62a0', 24, 44, 852, 10); P.R('#c8d0ff', 24, 44, 852, 2); P.R('#343a70', 24, 52, 852, 3); for (let x = 24; x < 876; x += 24) { P.R(x % 48 ? '#d8525c' : '#f0e0d8', x, 55, 24, 6); P.R(x % 48 ? '#a83848' : '#c8b8c0', x, 60, 24, 2); }
    P.fadeV(24, 62, 852, 80, ['#1c1c48', '#26265a', '#30306c'], 8);
    /* five rows of people */
    for (let q = 3; q >= 0; q--) { const y = 138 - q * 21; P.R('#3c4080', 24, y, 852, 21); P.R('#5a60a8', 24, y, 852, 2); P.R('#2a2c60', 24, y + 6, 852, 15);
      for (let x = 30 + (q % 2) * 6; x < 866; x += 11 + r(3)) { if (r() < 0.10) continue; const c = mix(CC[Math.floor(r(7))], '#4a4a90', 0.30), s = mix(SK[Math.floor(r(4))], '#5a4a80', 0.2), b = y - 1 - r(3); P.R(c, x - 4, b - 4, 9, 7); P.R(lit(c, 0.3), x - 4, b - 4, 9, 1); P.R(s, x - 2, b - 10, 6, 6); P.R(HA[Math.floor(r(5))], x - 3, b - 12, 7, 3); const v = r(); if (v < 0.2) { P.R(s, x - 6, b - 12, 2, 9); P.R(s, x + 5, b - 12, 2, 9); } else if (v < 0.25) { P.R('#f0f0f4', x - 7, b - 18, 14, 6); P.R(c, x - 5, b - 16, 10, 1); P.R(s, x - 6, b - 12, 1, 6); P.R(s, x + 6, b - 12, 1, 6); } } }
    P.g.save(); P.g.globalAlpha = 0.30; P.fadeV(24, 62, 852, 20, ['#10103a', '#1c1c48'], 3); P.g.restore(); P.g.save(); P.g.globalAlpha = 0.34; P.R('#34347c', 24, 62, 852, 80); P.g.restore();
    /* pillars, long flags, the board */
    for (const x of [24, 194, 364, 534, 704, 868]) { P.R(OUT, x - 1, 55, 10, 88); P.R('#5a62a0', x, 55, 8, 88); P.R('#a8b0e8', x, 55, 1, 88); P.R('#343a70', x + 6, 55, 2, 88); }
    P.g.save(); P.g.translate(100, 32);
    P.R(OUT, 236, -52, 100, 60); P.R('#343a70', 237, -51, 98, 58); P.R('#a8b0e8', 237, -51, 98, 1); P.R('#10122c', 242, -46, 88, 44); P.big('2', 256, -34, '#ffe08a', 3); P.big('2', 302, -34, '#ffe08a', 3); P.R('#ffe08a', 284, -28, 3, 3); P.R('#ffe08a', 284, -20, 3, 3); P.text('US', 260, -9, '#8af0c0'); P.text('HIM', 304, -9, '#ff9a8a'); P.R(OUT, 250, 8, 4, 4); P.R(OUT, 318, 8, 4, 4); P.g.restore();
    for (const [x, a] of [[560, 'GO GO GO'], [92, 'KICK IT']]) { P.R(OUT, x, 112, a.length * 8 + 12, 19); P.R('#fff0dc', x + 1, 113, a.length * 8 + 10, 17); P.R('#e85a5a', x + 1, 113, a.length * 8 + 10, 2); P.big(a, x + 8, 119, '#4a4a90', 1, true); }
    /* the wall in front, quiet: that is where he runs */
    P.R(OUT, 0, 141, w, 3); P.R('#5a62a0', 0, 143, w, 4); P.R('#a8b0e8', 0, 143, w, 1); P.fadeV(0, 147, w, 45, ['#343c78', '#2c3468'], 4); for (let x = 0; x < w; x += 60) { P.R('#242a5a', x, 147, 2, 45); P.R('#454e90', x + 2, 147, 1, 45); }
    for (const [x, c, a] of [[8, '#4a6ab0', 'SNACKS'], [128, '#7a4a8a', 'SOCKS!'], [308, '#3f7a80', 'BIG SOUP'], [488, '#8a4a68', 'MOO MILK'], [668, '#4a6ab0', 'OLD BIKES'], [788, '#3f7a80', 'NAPS']]) { P.R('#1c2048', x, 151, 112, 24); P.R(c, x + 1, 152, 110, 22); P.R(lit(c, 0.2), x + 1, 152, 110, 1); P.big(a, x + 56 - a.length * 3, 160, lit(c, 0.42)); }
    /* a hedge and the photographers' corner between two stands */
    for (let x = -14; x < 30; x += 9) S.bush(P, x < 0 ? x + w : x, 190, 22, '#2f5a6a', {}); P.glow('#a8c0ff', 450, 40, 420, 0.16, 120);
  }
  function pitchUnder(P, w, h) {   /* under the grass: the worms have their own match */
    const r = rnd(13); P.fadeV(0, 0, w, h, ['#6a4438', '#50343c', '#382840', '#241c38'], 24); for (let i = 0; i < 90; i++) { const x = r(w), y = r(h), k = 2 + r(4); P.oval('#1f1830', x, y + 1, k + 1, k * 0.6 + 1); P.oval(lit('#7a5a5c', r(-0.2, 0.2)), x, y, k, k * 0.6); }
    P.R(OUT, 0, 14, w, 8); P.R('#7aa0b8', 0, 15, w, 6); P.R('#c8e0ec', 0, 16, w, 1); for (let x = 20; x < w; x += 90) { P.R(OUT, x, 0, 5, 15); P.R('#7aa0b8', x + 1, 0, 3, 15); P.R('#c8e0ec', x + 1, 0, 1, 15); P.R('#ffc23c', x - 2, 12, 9, 12); }
    const den = (x, y, a, b, f) => { P.glow('#ffd98a', x, y, a * 1.3, 0.4); P.oval(OUT, x, y, a + 3, b + 3); P.oval('#9a6a4c', x, y, a + 2, b + 2); P.oval('#3a2434', x, y, a, b); P.clip(x - a, y - b, a * 2, b * 2, () => f(x, y + b)); };
    const worm = (x, y, c, d) => { for (let q = 0; q < 6; q++) { const Y = y - 4 - Math.round(Math.sin(q / 5 * Math.PI) * 6); P.disc(OUT, x + q * 4 * d, Y, 5); } for (let q = 0; q < 6; q++) { const Y = y - 4 - Math.round(Math.sin(q / 5 * Math.PI) * 6); P.disc(q % 2 ? c : lit(c, 0.22), x + q * 4 * d, Y, 4); } P.R('#ffffff', x + 20 * d - 1, y - 7, 3, 3); P.R(OUT, x + 20 * d + (d > 0 ? 1 : -1), y - 6, 1, 1); };
    den(150, 92, 116, 44, (x, y) => { P.fadeV(x - 116, y - 24, 232, 24, ['#5ab04a', '#3f8a48'], 3); P.R('#f0f8e8', x - 1, y - 24, 2, 24); for (const d of [-1, 1]) { P.R('#ffffff', x + d * 72, y - 44, 2, 22); P.R('#ffffff', x + d * 72 - (d < 0 ? 12 : 0), y - 44, 14, 2); } worm(x - 52, y - 10, '#ff8a9a', 1); worm(x + 50, y - 8, '#8ac0ff', -1); P.disc(OUT, x - 6, y - 20, 5); P.disc('#ffffff', x - 6, y - 20, 4); P.R(OUT, x - 7, y - 21, 2, 2); P.text('1 : 1', x - 9, y - 72, '#ffe08a'); });
    den(372, 88, 62, 34, (x, y) => { P.oval('#6a5a70', x, y - 14, 18, 16); P.disc('#8a7890', x, y - 32, 10); P.oval('#ffb0a0', x, y - 28, 4, 2); P.R('#2a1f34', x - 7, y - 36, 5, 2); P.R('#2a1f34', x + 3, y - 36, 5, 2); P.R('#ffe24a', x + 14, y - 38, 8, 11); P.R('#ffffff', x - 3, y - 21, 7, 3); P.text('HEY', x + 28, y - 44, '#ffe9b0'); P.R(OUT, x - 48, y - 12, 26, 12); P.R('#a86a48', x - 47, y - 11, 24, 11); });
    den(250, 214, 90, 40, (x, y) => { for (let q = 0; q < 5; q++) { P.R(OUT, x - 74 + q * 30, y - 62, 24, 50); P.R(['#e85a5a', '#4a8ae0'][q % 2], x - 73 + q * 30, y - 61, 22, 49); P.R(lit(['#e85a5a', '#4a8ae0'][q % 2], 0.3), x - 73 + q * 30, y - 61, 22, 1); P.R('#ffffff', x - 68 + q * 30, y - 56, 12, 11); P.text(String(q + 6), x - 64 + q * 30, y - 53, OUT); } P.R('#c88a58', x - 80, y - 12, 160, 4); P.R('#f0c08a', x - 80, y - 12, 160, 1); });
    den(60, 210, 46, 30, (x, y) => { P.disc('#c8b8a8', x, y - 20, 17); P.disc('#e8dccc', x - 3, y - 23, 13); P.poly('#5a4a58', [x - 6, y - 28, x + 5, y - 28, x + 8, y - 18, x, y - 12, x - 9, y - 18]); for (let q = 0; q < 5; q++) P.R('#5a4a58', x - 16 + q * 7, y - 35 + (q % 2) * 26, 4, 4); });
    den(440, 220, 54, 32, (x, y) => { for (let q = 0; q < 12; q++) { const c = ['#8a5a3c', '#a87048'][q % 2]; P.oval(c, x - 40 + q * 7, y - 5 - (q % 3) * 5, 5, 4); } P.text('NUTS', x - 8, y - 40, '#ffe9b0'); });
    P.dark(w / 2, h, w * 0.7, 0.5, 170);
  }
  const hurdle = (c) => ({ at: [c, 11, c, 11], paint(P) { for (const x of [0, 12]) { P.R(OUT, x, 3, 4, 13); P.R('#e8f0f8', x + 1, 3, 2, 12); P.R(OUT, x - 1 + (x ? -2 : 1), 14, 7, 2); } P.R(OUT, 0, 0, 16, 7); for (let q = 0; q < 4; q++) P.R(q % 2 ? '#ffffff' : '#ff5a4a', q * 4, 1, 4, 5); P.R('#ffffff', 0, 0, 16, 1); P.R('rgba(40,10,50,.3)', 0, 5, 16, 1); P.R('#e8f0f8', 1, 10, 14, 2); } });
  const fortTile = (() => { const st = tiles.grass({ earth: '#7a4a3c', grass: '#4ec24a', stone: '#a88474', shelf: '#d89a58', legs: '#a8b0e8', brick: '#e85a5a' }); return (P, t, tx, ty, i) => {
    st(P, t, tx, ty, i); if (t !== 1 || !i.u || ty < 0) return; const h = i.h;
    P.R(tx % 6 < 3 ? '#5ed452' : '#46b84a', 0, 0, 16, 6); P.R(tx % 6 < 3 ? '#b8ff8a' : '#94f07a', 0, 0, 16, 1); P.R('#2f8a44', 0, 5, 16, 1); P.R('#2a5a3c', 0, 6, 16, 1); for (let q = 1; q < 16; q += 3) P.R('#2f8a44', q, 6, 1, 1 + (q * 5 + h) % 4); if (tx % 24 === 12 || tx % 24 === 0) P.R('#ffffff', 5, 0, 6, 5);
  }; })();
  LOOKS['2-fort'] = {
    ground: '#7a4a3c', top: '#4ec24a', brick: '#e85a5a', sky: matchSky, air: ['fly', '#fff4c8', '#ffffff', '#ffd98a'], spring: ['#ff5a4a', '#ffffff', '#4a8ae0'],
    layers: [{ p: 0.06, w: 760, y: 40, h: 152, paint: matchFar }, { p: 0.34, w: 900, y: -260, h: 452, paint: standWall, live(P, x, t, W, lite) {
      const n = lite ? 4 : 9; for (let q = 0; q < n; q++) { const k = (t >> 3) + q * 37, X = x + 34 + (k * 97 % 830), Y = 66 + (k * 31 % 66); if (X > 0 && X < W && t % 8 < 4) { P.R('#ffffff', X - 2, Y, 5, 1); P.R('#ffffff', X, Y - 2, 1, 5); } }   /* cameras */
      for (const [a, c] of [[180, '#ff6a5a'], [522, '#ffd35c'], [700, '#5ab0ff'], [840, '#6ae08a']]) { const X = x + a; if (X < -40 || X > W + 4) continue; P.R('#c8d0f0', X, 10, 2, 35); for (let q = 0; q < 6; q++) { const y = Math.round(Math.sin(t / 9 - q * 0.8 + a) * 2); P.R(c, X + 2 + q * 5, 10 + y, 5, 15); P.R('#ffffff', X + 2 + q * 5, 15 + y, 5, 3); } }
    } }],
    shafts: [{ p: 0.34, w: 900, list: [[30, -150, 192, 90, -110, '#fff4c8', 0.17], [40, -150, 192, 90, 120, '#fff4c8', 0.17], [380, -150, 192, 90, -110, '#fff4c8', 0.17], [390, -150, 192, 90, 120, '#fff4c8', 0.17], [730, -150, 192, 90, -110, '#fff4c8', 0.17], [740, -150, 192, 90, 120, '#fff4c8', 0.17]] }],
    tile: fortTile, caps: [(b) => ((b >> 4) % 6 < 3 ? '#5ed452' : '#46b84a'), '#b8ff8a', '#2f8a44', 6], under: { w: 520, paint: pitchUnder },
    dress: [hurdle(17), hurdle(20), hurdle(74), hurdle(161),
      { at: [44, 10, 48, 11], paint(P, w, h) {   /* the bench of the team */
        P.R('rgba(16,14,50,.5)', 3, 8, w - 6, h - 8); for (const x of [2, 37, 73]) { P.R(OUT, x - 1, 7, 7, h - 7); P.R('#5a8ad0', x, 7, 5, h - 8); P.R('#a8d0ff', x, 7, 1, h - 8); } P.R(OUT, 14, 17, 15, 15); P.R('#ff6a5a', 15, 18, 13, 13); P.R('#ffb8a8', 15, 18, 13, 2); P.R('#ffffff', 17, 23, 9, 3); for (const [x, c] of [[46, '#8af0ff'], [53, '#ffe08a'], [60, '#8af0ff']]) { P.R(OUT, x, 18, 6, 14); P.R(c, x + 1, 20, 4, 11); P.R('#ffffff', x + 1, 18, 4, 2); }
        P.R(OUT, 0, 0, w, 9); P.R('#e8a058', 0, 0, w, 8); P.R('#fff0c8', 0, 0, w, 1); P.R('#ffc888', 0, 1, w, 2); P.R('#a8643c', 0, 6, w, 2); for (const x of [26, 53]) P.R('#8a4a34', x, 1, 1, 7); P.R(OUT, 0, 0, 1, 9); P.R(OUT, w - 1, 0, 1, 9);
      } },
      { at: [58, 10, 58, 11], paint(P, w, h) { P.R(OUT, 0, 0, 16, 32); P.R('#ff8a3c', 1, 7, 14, 19); P.R('#ffc08a', 1, 7, 2, 19); P.R('#c85a2c', 12, 7, 3, 19); P.R('#ffffff', 0, 0, 16, 6); P.R('#c8d8e8', 0, 4, 16, 2); P.R('#ffffff', 3, 12, 10, 6); P.disc('#4ab8f0', 8, 15, 2); P.R('#d8e8f4', 6, 21, 4, 3); P.R('#8af0ff', 7, 24, 2, 3); P.R('#5a62a0', 1, 27, 14, 5); P.R('#a8b0e8', 1, 27, 14, 1); } },
      { at: [133, 6, 134, 11], m: [0, 0, 0, 0], paint(P, w, h) { P.R(OUT, 0, 0, w, h); [['#e85a5a', 'POP'], ['#4a8ae0', 'SHOE'], ['#ffc23c', 'HOP!']].forEach(([c, a], q) => { const y = q * 32; P.R(c, 1, y + 1, w - 2, 30); P.R(lit(c, 0.4), 1, y + 1, w - 2, 2); P.R(lit(c, -0.3), 1, y + 28, w - 2, 3); P.R('#fff6e4', 3, y + 9, w - 6, 13); P.text(a, 16 - a.length * 2, y + 13, lit(c, -0.4)); P.R(OUT, 0, y + 31, w, 1); }); P.R('#ffffff', 0, 0, w, 1); } },
      { at: [228, 6, 235, 11], deco: true, m: [3, 3, 4, 0], paint(P, w, h) {   /* his net */
        for (let x = 6; x < w; x += 7) P.R('rgba(220,232,255,.55)', x, 6, 1, h - 6); for (let y = 10; y < h; y += 7) P.R('rgba(220,232,255,.55)', 3, y, w - 6, 1); P.R(OUT, -3, -3, w + 6, 8); P.R('#ffffff', -2, -2, w + 4, 6); P.R('#c8d4e8', -2, 2, w + 4, 2); for (const x of [-3, w - 4]) { P.R(OUT, x, -3, 7, h + 3); P.R('#ffffff', x + 1, -2, 5, h + 2); P.R('#c8d4e8', x + 4, 4, 2, h - 4); }
      } }
    ]
  };

  /* ======================= 2-6 THE CAFETERIA: noon, and the pudding has got out ======================= */
  function cafeSky(P, w) { P.fadeV(0, -400, w, 592, [[0, '#3f9ae0'], [0.7, '#8ad0f4'], [1, '#e8f8f0']], 40); }
  function cafeOut(P, w) { const C = ['#c8dcec', '#f0f8fc', '#ffffff']; S.cloud(P, 120, 44, 24, C, 3); S.cloud(P, 420, 30, 30, C, 9); S.ridge(P, w, 104, [[4, 2, 1]], '#b8c868', 170, { rim: '#e8f090' }); for (let i = 0; i < 11; i++) S.tree(P, i * w / 11 + (i * 23) % 19, 126, 44 + (i * 29) % 26, ['#e0a83c', '#a8b84a', '#e88a4a'][i % 3], { seed: i + 3, out: '#8a7a3c', trunk: '#8a6a54' }); haze(P, w, 0, 170, 'rgba(255,240,210,.24)'); }
  function cafeWall(P, w) {
    P.fadeV(0, -200, w, 322, ['#c8605c', '#e07e6a', '#ee9a7c', '#f6b28c'], 24); for (let x = 0; x < w; x += 40) { P.R('rgba(255,240,210,.07)', x, -186, 20, 308); }
    S.crown(P, w, -200, '#7a3a50', '#fff0d0');
    /* beams with big paper fruit, a shelf of pots, a line of flags */
    for (const y of [-150]) { P.R(OUT, 0, y - 1, w, 12); P.R('#a8584c', 0, y, w, 10); P.R('#f0a884', 0, y, w, 1); P.R('#7a3a44', 0, y + 8, w, 2); }
    const fruit = [(x, y) => { P.disc(OUT, x, y, 15); P.disc('#d8403c', x, y, 14); P.disc('#f07060', x - 4, y - 4, 7); P.R('#6a4a34', x, y - 18, 2, 6); P.poly('#5ab04a', [x + 2, y - 15, x + 12, y - 21, x + 9, y - 13]); }, (x, y) => { for (let q = 0; q < 15; q++) { const a = q / 14 * 2.3 + 0.4; P.disc(OUT, x - Math.cos(a) * 17, y - 8 + Math.sin(a) * 16, 6); } for (let q = 0; q < 15; q++) { const a = q / 14 * 2.3 + 0.4; P.disc('#ffd23c', x - Math.cos(a) * 17, y - 8 + Math.sin(a) * 16, 5); P.disc('#fff08a', x - Math.cos(a) * 16, y - 10 + Math.sin(a) * 15, 2); } }, (x, y) => { P.oval(OUT, x, y, 13, 16); P.oval('#f08a2c', x, y, 12, 15); P.oval('#ffb85a', x - 3, y - 4, 6, 8); P.R('#5ab04a', x - 6, y - 18, 12, 4); }, (x, y) => { P.poly(OUT, [x - 19, y - 9, x + 19, y - 9, x, y + 19]); P.poly('#5ab04a', [x - 17, y - 8, x + 17, y - 8, x, y + 17]); P.poly('#f8f0dc', [x - 14, y - 8, x + 14, y - 8, x, y + 13]); P.poly('#f0506a', [x - 12, y - 8, x + 12, y - 8, x, y + 10]); for (const [a, b] of [[-5, -4], [3, -5], [0, 1]]) P.R(OUT, x + a, y + b, 2, 2); }];
    for (let k = 0; k < 9; k++) { const x = 60 + k * 122, y = -100 + (k % 2) * 22; P.R('#7a3a44', x, -140, 1, y + 126); fruit[k % 4](x, y); } S.bunting(P, 0, -52, w / 2, -52, 14, ['#4ab8a8', '#ffd35c', '#fff4dc', '#5a9ae0']); S.bunting(P, w / 2, -52, w, -52, 14, ['#4ab8a8', '#ffd35c', '#fff4dc', '#5a9ae0']);
    /* a stripe, and the lower wall of teal tiles */
    P.R('#fff0d0', 0, 112, w, 4); P.R('#e8b060', 0, 116, w, 2); P.R(OUT, 0, 118, w, 1); P.R('#4f9a94', 0, 119, w, 73); for (let y = 0; y < 7; y++) for (let x = -(y % 2) * 8; x < w; x += 16) { P.R((x / 8 + y) % 7 === 1 ? '#5caaa2' : '#569f98', x, 119 + y * 9, 15, 8); P.R('rgba(255,255,255,.12)', x, 119 + y * 9, 15, 1); } P.R('#2f6a70', 0, 184, w, 8); P.R('#7ac0b4', 0, 184, w, 1);
    /* 1: windows to the yard */
    for (const x of [22, 130]) { P.R(OUT, x - 6, 18, 100, 92); P.R('#fff0d0', x - 5, 19, 98, 90); P.R('#ffffff', x - 5, 19, 98, 1); P.R('#d8a884', x - 2, 22, 92, 84); P.hole(x, 24, 88, 80); for (const q of [28, 58]) { P.R('#fff0d0', x + q, 24, 3, 80); P.R('#d8a884', x + q + 2, 24, 1, 80); } P.R('#fff0d0', x, 48, 88, 3); P.R(OUT, x - 9, 108, 106, 5); P.R('#fff0d0', x - 8, 109, 104, 3); P.poly('rgba(255,255,255,.25)', [x + 6, 104, x + 18, 104, x + 50, 24, x + 38, 24]); for (let q = 0; q < 8; q++) { P.R(q % 2 ? '#fff4dc' : '#4aa8a0', x + q * 11, 24, 11, 12); P.R(q % 2 ? '#e0c8b0' : '#2f7a78', x + q * 11, 35, 11, 2); } }
    /* 2: the big kitchen behind its counter */
    { const x = 262, a = 214; P.R(OUT, x - 6, 16, a + 12, 122); P.R('#fff0d0', x - 5, 17, a + 10, 120); P.R('#ffffff', x - 5, 17, a + 10, 1); P.fadeV(x, 34, a, 90, ['#8a5a5c', '#b87a68', '#d8a07c'], 7); for (let y = 34; y < 122; y += 10) for (let q = 0; q < a; q += 12) P.R('rgba(255,250,230,.08)', x + q, y, 11, 9); P.glow('#ffd98a', x + 107, 70, 130, 0.45); P.R('#d8504a', x, 17, a, 21); P.R('#ff9a80', x, 17, a, 1); P.R('#a83844', x, 36, a, 2); P.big('KITCHEN', x + 84, 26, '#fff4dc', 1, true);
      P.R('#5a6a84', x, 44, a, 2); for (let q = 0; q < 9; q++) { const X = x + 14 + q * 22, c = ['#d89a5a', '#a8b8cc', '#c86a4a'][q % 3]; P.R('#5a6a84', X, 46, 1, 4); if (q % 3 === 1) { P.R(c, X - 1, 50, 3, 14); P.oval(c, X, 66, 5, 3); } else { P.disc(lit(c, -0.35), X, 58, 8); P.disc(c, X - 1, 57, 7); P.R(c, X + 6, 56, 8, 2); } }
      for (const [X, s, c] of [[x + 26, 13, '#a8b8cc'], [x + 66, 16, '#c8d4e0'], [x + 104, 12, '#d89a5a']]) { P.R(OUT, X - s - 1, 122 - s * 1.5, s * 2 + 2, s * 1.5); P.R(c, X - s, 123 - s * 1.5, s * 2, s * 1.5); P.R(lit(c, 0.5), X - s, 123 - s * 1.5, 3, s * 1.5); P.R(lit(c, -0.25), X + s - 4, 123 - s * 1.5, 4, s * 1.5); P.R(lit(c, 0.3), X - s - 2, 120 - s * 1.5, s * 2 + 4, 3); P.R(OUT, X - 2, 117 - s * 1.5, 5, 3); }
      /* the lunch lady from behind her window: hat, apron, spoon */
      { const X = x + 166; P.R('#d8e4ec', X - 14, 90, 28, 34); P.R('#fff4dc', X - 9, 92, 18, 32); P.disc('#d8a078', X, 78, 11); P.R('#8a5a4a', X - 11, 72, 22, 5); P.oval('#ffffff', X, 67, 14, 8); P.R('#e8eef4', X - 11, 70, 22, 4); P.R(OUT, X - 5, 78, 2, 3); P.R(OUT, X + 4, 78, 2, 3); P.R('#c85a5a', X - 3, 84, 7, 2); P.R('#f0a890', X - 9, 82, 3, 2); P.R('#f0a890', X + 7, 82, 3, 2); P.ln('#c88a58', X + 16, 112, X + 24, 76, 3); P.oval('#c88a58', X + 25, 73, 5, 6); P.disc('#d8a078', X + 17, 108, 4); }
      P.R(OUT, x - 10, 122, a + 20, 8); P.R('#c8d8e4', x - 9, 123, a + 18, 6); P.R('#ffffff', x - 9, 123, a + 18, 1); P.R('#8aa0b4', x - 9, 128, a + 18, 1); }
    /* 3: the menu */
    P.R(OUT, 508, 20, 104, 84); P.R('#c88a58', 509, 21, 102, 82); P.R('#ffd8a0', 509, 21, 102, 1); P.R('#2c4a50', 513, 25, 94, 74); P.big('LUNCH', 543, 30, '#ffe08a'); [['SOUP?', '#e8f4e8'], ['PUDDING', '#ffb8c8'], ['PUDDING', '#ffb8c8'], ['MORE PUDDING', '#ffb8c8'], ['NO SOUP', '#c8e0d8']].forEach(([a, c], q) => P.text(a, 520, 44 + q * 10, c)); for (let q = 1; q < 4; q++) { P.oval('#ff8ab0', 596, 44 + q * 10 + 1, 5, 3); P.R('#ffe4ec', 593, 44 + q * 10 - 1, 4, 1); }
    /* 4: round tables with stools, a quiet line of friends */
    for (const x of [540, 640]) { P.oval('#2f6a70', x, 152, 34, 4); P.oval('#5ca69e', x, 151, 34, 4); P.oval('#6cb4aa', x, 150, 31, 2); P.R('#3f7a80', x - 3, 154, 6, 30); P.R('#3f7a80', x - 14, 182, 28, 3); for (const d of [-44, 44]) { P.R('#7a8a80', x + d - 9, 164, 18, 5); P.R('#98a898', x + d - 9, 164, 18, 1); P.R('#3f7a80', x + d - 2, 169, 4, 16); } }
    /* 5: the machine for milk */
    P.R(OUT, 712, 42, 72, 144); P.R('#5a9ad0', 713, 43, 70, 142); P.R('#a8d8f8', 713, 43, 2, 142); P.R('#3a6a9c', 778, 43, 5, 142); P.R('#ffffff', 713, 43, 70, 1); P.R('#fff4dc', 717, 47, 60, 16); P.big('MOO', 738, 51, '#3f6fa0', 1, true); P.fadeV(718, 68, 46, 76, ['#24405c', '#3a6484'], 5); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const c = ['#f4f8fc', '#f0a8b8', '#c89a6a', '#f4f8fc'][(x + y) % 4]; P.R(c, 721 + x * 11, 74 + y * 18, 8, 11); P.poly(c, [721 + x * 11, 74 + y * 18, 725 + x * 11, 70 + y * 18, 729 + x * 11, 74 + y * 18]); P.R('#5a9ad0', 721 + x * 11, 79 + y * 18, 8, 3); } P.R('#ffe08a', 768, 76, 7, 5); P.R('#e85a5a', 768, 86, 7, 5); P.R('#24304c', 718, 152, 46, 18); P.poly('rgba(255,255,255,.18)', [720, 142, 730, 142, 756, 68, 746, 68]);
    /* 6: the clock that goes back for seconds (its hands are live) and drawings of vegetables */
    P.disc(OUT, 836, 56, 22); P.disc('#4aa8a0', 836, 56, 20); P.disc('#fff6e4', 836, 56, 17); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; P.R(i % 3 ? '#b8a494' : OUT, 835 + Math.sin(a) * 14, 55 - Math.cos(a) * 14, 2, 2); }
    for (let k = 0; k < 4; k++) { const x = 872 + k * 34; P.R(OUT, x - 1, 39, 30, 38); P.R('#fff0d0', x, 40, 28, 36); P.R(['#8ad0c0', '#ffd98a', '#f0a8b0', '#a8c8f0'][k], x + 3, 43, 22, 30); if (k === 0) { P.poly('#f08a3c', [x + 9, 54, x + 19, 54, x + 14, 70]); P.R('#4a9a4a', x + 11, 47, 6, 7); } else if (k === 1) { P.disc('#5ab04a', x + 14, 54, 6); P.disc('#5ab04a', x + 10, 58, 4); P.disc('#5ab04a', x + 18, 58, 4); P.R('#a8d07a', x + 12, 60, 5, 9); } else if (k === 2) { P.disc('#d8403c', x + 14, 59, 7); P.R('#4a9a4a', x + 11, 51, 7, 3); } else { P.oval('#8a5ac0', x + 14, 60, 6, 9); P.R('#4a9a4a', x + 11, 49, 7, 4); } P.R(OUT, x + 11, 58, 1, 2); P.R(OUT, x + 16, 58, 1, 2); }
    /* 7: the ice chest and the bins */
    P.R(OUT, 832, 132, 96, 54); P.R('#f4f8f8', 833, 133, 94, 52); P.R('#a8c0c8', 833, 178, 94, 7); P.R('#e88aa0', 833, 146, 94, 10); P.big('COLD', 868, 162, '#5a9ad0', 1, true); P.fadeV(836, 126, 88, 8, ['#d8f4ff', '#8ac8e8'], 2); P.R(OUT, 832, 124, 96, 2); for (const [x, c] of [[956, '#5aa868'], [986, '#5a88c0'], [1016, '#d8a848']]) { P.R(OUT, x - 1, 145, 26, 41); P.R(c, x, 150, 24, 35); P.R(lit(c, 0.3), x, 150, 2, 35); P.R(lit(c, -0.2), x - 1, 145, 26, 6); P.R(OUT, x + 6, 147, 12, 2); P.R('#fff4dc', x + 7, 162, 10, 10); P.R(c, x + 10, 165, 4, 4); }
    /* hanging lamps */
    for (const [x, c] of [[118, '#4ab8a8'], [366, '#ffc84a'], [560, '#4ab8a8'], [800, '#ffc84a'], [1000, '#4ab8a8']]) { P.R('#7a3a44', x, -140, 2, 144); P.poly(OUT, [x - 17, 18, x - 8, 3, x + 10, 3, x + 19, 18]); P.poly(c, [x - 15, 17, x - 7, 4, x + 9, 4, x + 17, 17]); P.R(lit(c, 0.5), x - 7, 4, 10, 1); P.poly(lit(c, -0.2), [x + 9, 4, x + 17, 17, x + 8, 17]); P.R('#fff6d0', x - 12, 18, 26, 3); P.glow('#fff0b8', x + 1, 22, 70, 0.42); }
    haze(P, w, 0, 119, 'rgba(246,190,150,.20)'); haze(P, w, 119, 73, 'rgba(80,150,150,.20)');
  }
  function cafeUnder(P, w, h) {   /* below: where the pudding comes from */
    P.fadeV(0, 0, w, h, ['#4a6a78', '#3a4e68', '#2c3856', '#1f2644'], 24); for (let y = 0; y < h; y += 18) for (let x = -(y / 18 % 2) * 14; x < w; x += 28) { P.R('rgba(255,255,255,.05)', x, y, 27, 1); P.R('rgba(0,0,30,.2)', x, y + 17, 28, 1); P.R('rgba(0,0,30,.2)', x + 27, y, 1, 18); }
    const tube = (a) => { for (const [c, k] of [[OUT, 13], ['#a8c0d0', 11], ['#e85a88', 7], ['#ff9ab8', 2]]) for (let i = 0; i + 3 < a.length; i += 2) P.ln(c, a[i], a[i + 1], a[i + 2], a[i + 3], k); }; tube([90, 0, 90, 40, 150, 40, 150, 70]); tube([330, 0, 330, 30, 250, 30, 250, 74]); tube([440, 0, 440, 170, 390, 170]);
    /* the great pudding pot, stirred by two chefs that are mice */
    P.glow('#ff8ab0', 200, 130, 150, 0.45); P.R(OUT, 118, 84, 164, 92); P.round(OUT, 112, 78, 176, 14); P.R('#8aa0b8', 120, 90, 160, 84); P.R('#c8d8e4', 120, 90, 14, 84); P.R('#5a7088', 260, 90, 20, 84); P.round('#d8e4ec', 114, 80, 172, 10); P.R('#ffffff', 116, 80, 168, 1); P.oval('#e0588a', 200, 80, 78, 5); P.oval('#ff9ab8', 190, 79, 56, 3); for (const [x, y, k] of [[160, 74, 4], [212, 70, 6], [240, 76, 3]]) { P.disc('#ff9ab8', x, y, k); P.disc('#ffe4ec', x - 1, y - 1, k * 0.4); } P.R(OUT, 156, 112, 88, 30); P.R('#fff0d0', 157, 113, 86, 28); P.big('PUDDING', 172, 118, '#c83c6a'); P.text('NO. 1', 190, 130, '#8a5a6a'); for (let q = 0; q < 9; q++) { P.poly('#ff8a3c', [126 + q * 17, 190, 132 + q * 17, 178, 138 + q * 17, 190]); P.poly('#ffe08a', [129 + q * 17, 190, 132 + q * 17, 183, 135 + q * 17, 190]); } P.R('#3a2a3c', 116, 190, 168, 6); P.glow('#ff9a4a', 200, 186, 110, 0.5, 34);
    const chef = (x, y, d) => { P.ln('#c88a58', x + 4 * d, y - 12, x + 26 * d, y + 8, 3); P.oval('#a8a0b0', x, y - 8, 8, 10); P.R('#ffffff', x - 5, y - 12, 11, 12); P.disc('#a8a0b0', x, y - 22, 7); P.disc('#a8a0b0', x - 6, y - 28, 4); P.disc('#a8a0b0', x + 6, y - 28, 4); P.oval('#ffffff', x, y - 32, 8, 5); P.R('#ffffff', x - 5, y - 32, 11, 5); P.R(OUT, x + 2 * d, y - 23, 2, 2); P.R('#ff9ab0', x + 7 * d, y - 21, 2, 2); }; P.R('#c8884a', 84, 78, 28, 4); P.R('#c8884a', 88, 82, 3, 90); P.R('#c8884a', 106, 82, 3, 90); chef(98, 78, 1); P.R('#c8884a', 290, 78, 28, 4); P.R('#c8884a', 294, 82, 3, 90); P.R('#c8884a', 312, 82, 3, 90); chef(304, 78, -1);
    /* a cold room, a store of spoons */
    P.R(OUT, 346, 190, 112, 70); P.fadeV(349, 193, 106, 64, ['#8ad0ec', '#d8f4ff'], 5); P.R('#fff4dc', 368, 226, 60, 31); P.R('#ff9ab8', 368, 226, 60, 7); P.poly('#ff9ab8', [372, 233, 380, 233, 376, 240]); P.poly('#ff9ab8', [396, 233, 406, 233, 401, 243]); for (let q = 0; q < 4; q++) { P.R('#5a9ad0', 376 + q * 14, 214, 3, 12); P.R('#ffc23c', 376 + q * 14, 210, 3, 4); } P.text('FOR 8TH BIRTHDAY', 370, 198, '#3f6a9c'); for (let q = 0; q < 9; q++) P.poly('#ffffff', [350 + q * 12, 193, 358 + q * 12, 193, 354 + q * 12, 200 + q % 3 * 2]);
    P.R(OUT, 30, 226, 130, 70); P.fadeV(33, 229, 124, 64, ['#8a5a4c', '#c88a5c'], 5); const r = rnd(8); for (let q = 0; q < 40; q++) { const x = 44 + r(100), y = 288 - r(24); P.ln('#d8e4ec', x, y, x + r(-14, 14), y - 8 - r(6), 2); P.oval('#f4f8fc', x, y, 3, 2); } P.text('LOST SPOONS', 74, 236, '#ffe9b0'); P.dark(w / 2, h, w * 0.8, 0.5, 160);
  }
  const RAMP = (tx) => (tx >= 14 && tx <= 21) || (tx >= 28 && tx <= 40) || (tx >= 85 && tx <= 88) || (tx >= 100 && tx <= 101) || (tx >= 136 && tx <= 150) || (tx >= 156 && tx <= 160) || (tx >= 167 && tx <= 168);
  const cafeTile = (() => { const st = tiles.stone({ stone: '#3f7f8a', top: '#fff0d0', brick: '#f0884a', shelf: '#b8ccd8', legs: '#7a94ac' }); return (P, t, tx, ty, i) => {
    if (t === 2) {   /* a pile of lunch trays */
      P.R(OUT, 0, 0, 16, 16); for (let q = 0; q < 3; q++) { const c = ['#f0884a', '#4ab8a8', '#ffc84a'][(q + tx) % 3], y = q * 5; P.R(c, 0, y, 16, 5); P.R(lit(c, 0.55), 0, y, 16, 1); P.R(lit(c, -0.25), 0, y + 3, 16, 1); P.R(OUT, 0, y + 4, 16, 1); P.R(lit(c, -0.45), 5, y + 2, 6, 1); } P.R(OUT, 0, 15, 16, 1); return; }
    st(P, t, tx, ty, i); if (t !== 1) return; const h = i.h;
    if (ty < 12 && RAMP(tx)) {   /* the moving line for trays: steel, rollers, bolts */
      P.R('#6a8298', 0, 0, 16, 16); P.R('#8aa4b8', 0, 0, 16, 1); P.R('#54697e', 0, 15, 16, 1); P.R('#54697e', 15, 0, 1, 16); P.R('#7a94aa', 0, 1, 1, 14); if ((tx + ty) % 2) { P.disc('#3c4c62', 8, 8, 5); P.disc('#a8c0d0', 8, 8, 4); P.disc('#dcecf4', 7, 7, 2); P.R('#3c4c62', 7, 7, 2, 2); } else { P.R('#54697e', 3, 7, 10, 2); P.R('#a8c0d0', 2, 2, 1, 1); P.R('#a8c0d0', 13, 2, 1, 1); } if (i.u) { P.R('#f4884a', 0, 0, 16, 5); P.R('#ffe0b8', 0, 0, 16, 1); P.R('#c85a34', 0, 4, 16, 1); P.R(OUT, 0, 5, 16, 1); } return; }
    if (i.u) { for (let q = 0; q < 2; q++) { const c = (tx * 2 + q) % 2 ? '#fff4dc' : '#f07a6a'; P.R(c, q * 8, 0, 8, 6); P.R(lit(c, -0.14), q * 8, 4, 8, 2); } P.R('#ffffff', 0, 0, 16, 1); P.R(OUT, 0, 6, 16, 1); P.R('rgba(20,40,60,.3)', 0, 7, 16, 2); }
    else if ((tx * 7 + ty * 3) % 11 === 2) { P.R(OUT, 3, 3, 10, 9); P.R('#8ab8b8', 4, 4, 8, 7); for (let q = 5; q < 11; q += 2) P.R('#24505c', 5, q, 6, 1); }
  }; })();
  const jello = (x, y, c) => ({ at: [x, y, x, y], m: [2, 0, 2, 5], paint(P) { const D = lit(c, -0.35); P.R('#e8f0f4', -2, 16, 20, 2); P.R('#8aa0b4', -2, 18, 20, 1); P.R(OUT, -1, 0, 18, 16); P.R(D, 0, 0, 16, 16); P.R(c, 1, 1, 12, 13); P.R(lit(c, 0.4), 2, 4, 6, 7); P.R('#ffffff', 3, 5, 2, 4); P.R('#ffffff', 0, 0, 16, 1); P.R(lit(c, 0.6), 0, 1, 16, 2); P.R(OUT, 6, 9, 1, 2); P.R(OUT, 11, 9, 1, 2); P.R(OUT, 7, 12, 4, 1); P.glow(c, 8, 8, 16, 0.4); } });
  function lunchTable(P, w, h) { for (const x of [7, w - 13]) { P.R(OUT, x - 1, 15, 8, 33); P.R('#8aa4b8', x, 15, 6, 32); P.R('#dcecf4', x, 15, 1, 32); P.R('#54697e', x + 4, 15, 2, 32); P.R(OUT, x - 5, 44, 16, 4); P.R('#8aa4b8', x - 4, 45, 14, 2); } P.R(OUT, 0, 0, w, 16); for (let x = 0; x < w; x += 8) for (let y = 0; y < 2; y++) P.R((x / 8 + y) % 2 ? '#fff4dc' : '#e8504a', x, 1 + y * 6, 8, 6); for (let x = 0; x < w; x += 16) { P.poly('#e8504a', [x, 13, x + 16, 13, x + 8, 17]); P.R('#fff4dc', x, 12, 16, 1); } P.R('#ffffff', 0, 0, w, 1); P.R('rgba(60,10,40,.25)', 0, 11, w, 1); P.R(OUT, 0, 0, 1, 14); P.R(OUT, w - 1, 0, 1, 14); }
  LOOKS['2-6'] = {
    ground: '#3f7f8a', top: '#fff0d0', brick: '#f0884a', sky: cafeSky, air: ['dust', '#fff4d0', '#ffffff'], spring: ['#5ad07a', '#d8ffd8', '#7a94ac'],
    pit: { c: ['#8a2454', '#d84a82', '#ff8ab0', '#ffe4ec'], slow: 0.45, y: 5 },
    layers: [{ p: 0.14, w: 660, y: 0, h: 170, paint: cafeOut }, { p: 0.45, w: 1100, y: -200, h: 392, over: '#7a3a50', paint: cafeWall, live(P, x, t, W, lite) {
      const c = x + 836; if (c > -30 && c < W + 30) { const k = t % 240, back = k > 150 ? (240 - k) / 90 * 4 : Math.min(4, Math.floor(k / 30)), a = -back * 0.52 + 0.6; P.ln(OUT, c, 56, c + Math.sin(a) * 13, 56 - Math.cos(a) * 13, 1); P.ln(OUT, c, 56, c - 7, 51, 2); P.R('#e85a5a', c - 1, 55, 2, 2); }
      if (!lite) for (const [a, s] of [[288, 101], [328, 97], [366, 103]]) for (let q = 0; q < 3; q++) { const f = (t / 90 + q / 3 + a) % 1; P.g.globalAlpha = (1 - f) * 0.4; P.R('#fff6ea', x + a + Math.sin(f * 7 + q) * 4, s - f * 44, 5 + f * 5, 3); } P.g.globalAlpha = 1;
    } }],
    shafts: [{ p: 0.45, w: 1100, list: [[22, 24, 192, 44, 70, '#fff0b8', 0.2], [80, 24, 192, 34, 70, '#fff0b8', 0.18], [130, 24, 192, 44, 70, '#fff0b8', 0.2], [188, 24, 192, 34, 70, '#fff0b8', 0.18]] }],
    tile: cafeTile, caps: (tx) => (RAMP(tx) ? ['#f4884a', '#ffe0b8', '#8a3a34', 5] : ['#fff4dc', '#ffffff', OUT, 6]), under: { w: 500, paint: cafeUnder },
    dress: [
      { at: [7, 9, 12, 9], m: [0, 0, 0, 32], paint: lunchTable }, { at: [67, 9, 71, 9], m: [0, 0, 0, 32], paint: lunchTable },
      jello(57, 9, '#5ad06a'), jello(59, 7, '#ffb83c'), jello(61, 5, '#ff5a7a'),
      { at: [62, 3, 66, 9], deco: true, m: [2, 0, 2, 0], paint(P, w, h) {   /* the hatch: ORDER UP */
        P.R(OUT, -2, 6, w + 4, h - 8); P.R('#e8504a', -1, 7, w + 2, h - 10); P.R('#ffa890', -1, 7, w + 2, 1); P.R('#fff4dc', 4, 12, w - 8, 17); P.big('ORDER', 11, 17, '#c83c3c'); P.big('UP', 50, 17, '#c83c3c'); P.R(OUT, 5, 34, w - 10, 50); P.fadeV(6, 35, w - 12, 48, ['#ffb45c', '#ffe9b0'], 5); P.R('#c88a58', 6, 35, 6, 48); P.R('#c88a58', w - 12, 35, 6, 48); P.disc('#e0588a', 40, 74, 13); P.disc('#ff8ab0', 38, 70, 9); P.disc('#ffe4ec', 35, 66, 3); P.R('#a8c0d0', 24, 78, 33, 5); P.disc('#f0c04a', 62, 80, 4); P.R(OUT, 61, 74, 2, 2); P.R(OUT, -4, 84, w + 8, 8); P.R('#c8d8e4', -3, 85, w + 6, 6); P.R('#ffffff', -3, 85, w + 6, 1); P.R('#a83440', -1, 92, w + 2, h - 95); for (let q = 0; q < w; q += 12) P.R('#8a2838', q, 94, 1, h - 98);
      } },
      { at: [116, 7, 121, 7], m: [0, 120, 0, 4], paint(P, w, h) { for (const x of [8, w - 12]) { P.R(OUT, x - 1, -120, 5, 120); P.R('#8aa4b8', x, -120, 3, 120); P.R('#ffffff', x, -120, 1, 120); } P.R(OUT, 0, 0, w, 16); P.R('#4ab07a', 1, 1, w - 2, 14); P.R('#d0ffd8', 1, 1, w - 2, 2); P.R('#2f7a58', 1, 12, w - 2, 3); P.R('#ffffff', 0, 0, w, 1); P.big('SALAD', 28, 5, '#ffffff', 1, true); for (const x of [10, 78]) { P.disc('#ff6a5a', x + 4, 8, 3); P.R('#d0ffd8', x + 3, 4, 3, 2); } P.R('rgba(216,248,255,.55)', 2, 16, w - 4, 3); P.R('#ffffff', 2, 19, w - 4, 1); } },
      { at: [123, 10, 128, 11], paint(P, w, h) {   /* the counter where they serve */
        P.R(OUT, 0, 0, w, h); P.R('#8aa4b8', 1, 6, w - 2, h - 7); P.fadeV(5, 9, w - 10, 14, ['#ffb45c', '#ffe9b0'], 3); P.R(OUT, 4, 8, w - 8, 1); for (const [x, c, d] of [[8, '#f0b83c', '#ffe08a'], [30, '#c85a4a', '#ff9a80'], [52, '#5ab04a', '#a8e07a'], [74, '#ff8ab0', '#ffd0dc']]) { P.R('#dcecf4', x - 1, 19, 17, 4); P.oval(c, x + 7, 18, 7, 4); P.oval(d, x + 5, 16, 4, 2); P.R('#dcecf4', x - 1, 20, 17, 2); } P.R('#e8504a', 1, 25, w - 2, 5); P.R('#ffa890', 1, 25, w - 2, 1); P.R('#dcecf4', 0, 0, w, 6); P.R('#ffffff', 0, 0, w, 2); P.R('#8aa4b8', 0, 5, w, 1); P.R(OUT, 0, 6, w, 1); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h);
      } },
      { at: [190, 7, 199, 11], deco: true, paint(P, w, h) { for (const x of [4, 74, w - 10]) { P.R('rgba(60,90,110,.85)', x, 8, 6, h - 8); P.R('rgba(168,192,208,.9)', x + 1, 8, 4, h - 8); P.R('rgba(236,246,252,.9)', x + 1, 8, 1, h - 8); } } }
    ]
  };

  /* ======================= 2-7 THE COMPUTER LAB: the blinds are down, the pixels are out ======================= */
  const NEON = ['#4affa0', '#4ad8ff', '#ff5ac8', '#ffd84a'];
  /* Glitchy, made of squares of k pixels */
  function glitchy(P, x, y, k, c, e) { const F = ['01111110', '11111111', '1E1111E1', '1E1111E1', '11111111', '11M11M11', '111MM111', '10110101']; F.forEach((r, b) => { for (let a = 0; a < 8; a++) if (r[a] !== '0') P.R(r[a] === '1' ? ((a * 3 + b * 5) % 7 === 0 ? lit(c, 0.25) : c) : e, x + a * k, y + b * k, k, k); }); }
  /* an old screen on a table; x left, y where it stands */
  function screen(P, x, y, w, h, c, k) {
    const B2 = '#8a94b4'; P.glow(c, x + w / 2, y - h / 2, w * 0.9, 0.4); P.R(OUT, x - 1, y - h - 5, w + 2, h + 2); P.R(B2, x, y - h - 4, w, h); P.R(lit(B2, 0.35), x, y - h - 4, w, 1); P.R(lit(B2, -0.35), x, y - 6, w, 2); P.R(OUT, x + 3, y - h - 1, w - 6, h - 8); P.fadeV(x + 4, y - h, w - 8, h - 10, [mix(c, '#0a1030', 0.86), mix(c, '#0a1030', 0.66)], 3); P.R('#5a6488', x + w / 2 - 5, y - 4, 10, 3); P.R(lit(B2, -0.1), x + w / 2 - 9, y - 2, 18, 2); P.R('#ff5a6a', x + w - 6, y - 8, 2, 1);
    const X = x + 6, Y = y - h + 2; if (k % 4 === 0) for (let q = 0; q < Math.floor((h - 14) / 3); q++) P.R(q % 3 ? c : lit(c, 0.5), X + (q % 3) * 2, Y + q * 3, 4 + (q * 7 + k) % (w - 18), 1); else if (k % 4 === 1) glitchy(P, x + w / 2 - 8, Y, 2, c, '#0a1030'); else if (k % 4 === 2) { for (let q = 0; q < 5; q++) { const b = 3 + (q * 7 + k) % 9; P.R(NEON[q % 4], X + q * 4, y - 13 - b + 2, 3, b); } } else { P.R(c, X, Y, w - 12, 1); P.disc(c, x + w / 2, Y + 7, 4); P.R('#0a1030', x + w / 2 - 1, Y + 5, 2, 3); }
  }
  function compWall(P, w) {
    const r = rnd(91); P.fadeV(0, -240, w, 432, ['#0c1230', '#121c48', '#16285c', '#1a3a6c', '#1c4a74'], 30);
    for (let x = 0; x < w; x += 56) { P.R('rgba(0,0,20,.32)', x, -220, 1, 412); P.R('rgba(130,190,255,.10)', x + 1, -220, 1, 412); } for (let y = -200; y < 190; y += 56) { P.R('rgba(0,0,20,.26)', 0, y, w, 1); P.R('rgba(130,190,255,.08)', 0, y + 1, w, 1); }
    /* the ceiling: a tray of cables, light bars, and pixels that got as far as that */
    P.R(OUT, 0, -166, w, 14); P.R('#33447c', 0, -165, w, 12); P.R('#6a84c8', 0, -165, w, 1); for (let x = 6; x < w; x += 18) P.R('#1c2850', x, -161, 11, 5); for (const [c, s, a] of [['#4affa0', 26, 0], ['#4ad8ff', 40, 60], ['#ff5ac8', 34, 130]]) for (let x = a; x < w; x += 190) { P.hang(lit(c, -0.5), x, -152, x + 150, -152, s, 0); P.hang(c, x, -153, x + 150, -153, s, 0); }
    for (let x = 80; x < w; x += 224) { P.R(OUT, x - 52, -92, 104, 9); P.R('#33447c', x - 51, -91, 102, 7); P.R('#c8f0ff', x - 49, -87, 98, 3); P.R('#ffffff', x - 40, -87, 80, 1); P.R('#33447c', x - 40, -152, 1, 60); P.R('#33447c', x + 40, -152, 1, 60); P.glow('#7ad0ff', x, -84, 110, 0.4, 50); }
    for (let q = 0; q < 90; q++) { const x = r(w), y = -140 + Math.pow(r(), 0.7) * 170, k = r() < 0.3 ? 4 : r() < 0.5 ? 3 : 2; P.g.globalAlpha = 0.35 + r(0.4); P.R(NEON[Math.floor(r(4))], x, y, k, k); } P.g.globalAlpha = 1;
    /* a line of light, the lower wall */
    P.R(OUT, 0, 117, w, 6); P.R('#33447c', 0, 118, w, 4); P.R('#6a84c8', 0, 118, w, 1); P.fadeV(0, 123, w, 69, ['#142850', '#102044'], 4); for (let x = 0; x < w; x += 28) { P.R('rgba(0,0,20,.35)', x, 123, 1, 62); P.R('rgba(130,190,255,.07)', x + 1, 123, 1, 62); } P.R('#0c1a38', 0, 184, w, 8); P.R('#2fae80', 0, 183, w, 1); P.glow('#2fae80', w * 0.25, 184, w * 0.3, 0.3, 14); P.glow('#2fae80', w * 0.75, 184, w * 0.3, 0.3, 14);
    /* 1: a window with its blinds down: it is a fine day out there */
    P.R(OUT, 18, 26, 112, 84); P.R('#5a6ca4', 19, 27, 110, 82); P.R('#a8bcf0', 19, 27, 110, 1); for (let y = 32; y < 104; y += 5) { P.R('#3a4a80', 24, y, 100, 4); P.R('#6a80bc', 24, y, 100, 1); P.R('#ffe8a8', 24, y + 4, 100, 1); } P.glow('#ffd98a', 74, 70, 70, 0.4); P.R('#c8d4f4', 32, 32, 1, 60); P.R('#c8d4f4', 116, 32, 1, 40); P.disc('#c8d4f4', 116, 73, 2);
    /* 2: a long table of screens, all of them busy */
    P.R(OUT, 146, 152, 176, 6); P.R('#4a5c94', 147, 153, 174, 4); P.R('#8aa0d8', 147, 153, 174, 1); for (const x of [152, 232, 312]) { P.R('#33447c', x, 157, 5, 28); } for (let k = 0; k < 5; k++) { screen(P, 151 + k * 34, 152, 30, 30, ['#4affa0', '#ff5ac8', '#4ad8ff', '#4affa0', '#ffd84a'][k], k); P.R('#7a88b0', 154 + k * 34, 149, 24, 3); } P.R('#3a4a80', 156, 162, 22, 23); P.R('#3a4a80', 256, 162, 22, 23); P.R('#4affa0', 160, 168, 2, 2); P.R('#ffd84a', 260, 168, 2, 2);
    /* 3: the great wall screen: he is in there (his eyes are live) */
    P.R(OUT, 348, 24, 176, 92); P.R('#4a5c94', 349, 25, 174, 90); P.R('#a8bcf0', 349, 25, 174, 1); P.R('#0c0a2c', 354, 30, 164, 80); P.glow('#b45aff', 436, 70, 90, 0.7); for (let q = 0; q < 130; q++) { const a = r(Math.PI * 2), d = 24 + Math.pow(r(), 0.6) * 60, x = 436 + Math.cos(a) * d * 1.2, y = 70 + Math.sin(a) * d * 0.6; if (x > 356 && x < 512 && y > 32 && y < 105) P.R(NEON[Math.floor(r(4))], x, y, 3, 3); } glitchy(P, 412, 42, 6, '#b45aff', '#0c0a2c'); for (let y = 30; y < 110; y += 3) P.R('rgba(0,0,20,.22)', 354, y, 164, 1); P.poly('rgba(255,255,255,.08)', [364, 110, 400, 110, 450, 30, 414, 30]); for (let q = 0; q < 14; q++) P.R(NEON[q % 4], 400 + r(90), 112 + r(38), 3, 3);
    /* 4: tall boxes that hum */
    for (let k = 0; k < 3; k++) { const x = 552 + k * 46; P.R(OUT, x, 22, 42, 163); P.R('#2a3866', x + 1, 23, 40, 161); P.R('#5a70b0', x + 1, 23, 1, 161); P.R('#5a70b0', x + 1, 23, 40, 1); P.R('#121a3c', x + 5, 28, 32, 150); for (let y = 0; y < 13; y++) { P.R('#24305c', x + 6, 30 + y * 11, 30, 9); P.R('#3f5090', x + 6, 30 + y * 11, 30, 1); for (let q = 0; q < 4; q++) if (r() < 0.75) P.R(NEON[Math.floor(r(2.4))], x + 9 + q * 4, 34 + y * 11, 2, 2); P.R('#121a3c', x + 26, 33 + y * 11, 8, 1); P.R('#121a3c', x + 26, 36 + y * 11, 8, 1); } }
    /* 5: rules, and a bug that has been caught */
    P.R(OUT, 712, 32, 74, 60); P.R('#e8f0ff', 713, 33, 72, 58); P.text('IF IT BREAKS', 723, 38, '#3a4a80'); P.disc('#d84a6a', 749, 62, 12); P.disc('#e8f0ff', 749, 62, 8); P.R('#e8f0ff', 744, 48, 10, 8); P.R('#d84a6a', 747, 49, 4, 12); P.text('OFF + ON', 733, 80, '#3a4a80'); P.R(OUT, 806, 40, 52, 46); P.R('#c88a58', 807, 41, 50, 44); P.R('#fff4dc', 811, 45, 42, 36); P.oval('#5ab04a', 832, 62, 7, 9); P.disc('#2a3866', 832, 52, 4); for (const s of [-1, 1]) for (let q = 0; q < 3; q++) P.ln('#2a3866', 832 + s * 6, 57 + q * 5, 832 + s * 12, 54 + q * 7); P.text('BUG', 826, 74, '#a83c5a');
    /* 6: the oldest computer of the school, with its own table and a cover of dust */
    P.R(OUT, 726, 154, 130, 6); P.R('#7a5a50', 727, 155, 128, 4); P.R('#b88a70', 727, 155, 128, 1); P.R('#5a4450', 732, 159, 5, 26); P.R('#5a4450', 846, 159, 5, 26); P.R(OUT, 748, 104, 64, 50); P.R('#c8b898', 749, 105, 62, 48); P.R('#f0e4c8', 749, 105, 62, 1); P.R('#8a7c6c', 749, 150, 62, 3); P.R(OUT, 754, 110, 38, 30); P.R('#10301c', 755, 111, 36, 28); P.text('HELLO', 760, 116, '#6aff8a'); P.text('1985', 760, 125, '#6aff8a'); P.R('#6aff8a', 778, 125, 3, 5); P.glow('#4affa0', 773, 125, 40, 0.4); for (let q = 0; q < 4; q++) P.R('#8a7c6c', 796, 112 + q * 4, 11, 2); P.R('#d8465a', 800, 134, 4, 4); P.R('#c8b898', 818, 149, 30, 5); for (let q = 0; q < 9; q++) P.R('#6a6058', 820 + q * 3, 150, 2, 2);
    /* 7: a rain of cables, 8: the shelf of robots that nearly worked */
    for (let q = 0; q < 9; q++) { const c = NEON[q % 4], x = 884 + q * 7; P.ln(lit(c, -0.55), x + 1, -152, x + 1 + (q % 3 - 1) * 5, 150 - q * 6, 2); P.ln(mix(c, '#1a3a6c', 0.35), x, -152, x + (q % 3 - 1) * 5, 150 - q * 6, 1); P.R('#8a94b4', x - 2 + (q % 3 - 1) * 5, 150 - q * 6, 5, 7); }
    for (const y of [74, 112]) { P.R(OUT, 964, y - 1, 140, 6); P.R('#4a5c94', 965, y, 138, 4); P.R('#a8bcf0', 965, y, 138, 1); } const bot = (x, y, c, e) => { P.R(OUT, x - 7, y - 23, 15, 12); P.R(c, x - 6, y - 22, 13, 10); P.R(lit(c, 0.4), x - 6, y - 22, 13, 1); P.R('#0c1230', x - 4, y - 19, 9, 4); P.R(e, x - 3, y - 18, 2, 2); P.R(e, x + 2, y - 18, 2, 2); P.R(OUT, x - 6, y - 11, 13, 8); P.R(lit(c, -0.2), x - 5, y - 11, 11, 7); P.R(OUT, x - 5, y - 3, 4, 3); P.R(OUT, x + 2, y - 3, 4, 3); P.R('#a8bcf0', x, y - 27, 1, 4); P.R(e, x - 1, y - 28, 3, 2); }; bot(982, 74, '#5a8ad0', '#4affa0'); bot(1012, 74, '#c86a8a', '#ffd84a'); bot(1050, 74, '#5aa890', '#ff5ac8'); bot(1084, 74, '#8a7ac0', '#4ad8ff'); bot(996, 112, '#a89a5a', '#ff5a6a'); P.R('#5a70b0', 1024, 96, 26, 16); P.R('#0c1230', 1027, 99, 20, 10); P.text('ZZZ', 1031, 102, '#4affa0'); bot(1074, 112, '#7a94b8', '#4affa0');
    haze(P, w, 0, 192, 'rgba(20,44,96,.22)');
  }
  function compUnder(P, w, h) {   /* the inside: a city of chips, and the bugs that live there */
    P.fadeV(0, 0, w, h, ['#0f4a44', '#0c3a40', '#0a2a38', '#081c30'], 22); const r = rnd(17);
    for (let q = 0; q < 34; q++) { let x = Math.round(r(w) / 8) * 8, y = Math.round(r(h) / 8) * 8; const c = q % 4 ? '#1f7a62' : '#c8a03c'; for (let n = 0; n < 5; n++) { const d = Math.floor(r(3)), l = 16 + Math.floor(r(5)) * 8, X = x + (d === 0 ? l : d === 1 ? 0 : l * 0.5), Y = y + (d === 1 ? l : d === 2 ? l * 0.5 : 0); P.ln(c, x, y, X, Y, 1); x = X; y = Y; } P.disc(c, x, y, 2); P.R('#0a2a38', x, y, 1, 1); }
    const chip = (x, y, a, b, s, f) => { for (let q = 4; q < a - 4; q += 7) { P.R('#d8c070', x + q, y - 5, 3, b + 10); } P.R(OUT, x - 1, y - 1, a + 2, b + 2); P.R('#24284c', x, y, a, b); P.R('#4a5488', x, y, a, 1); P.R('#4a5488', x, y, 1, b); P.R('#12142c', x, y + b - 2, a, 2); P.disc('#12142c', x + 6, y + 6, 2); if (s) P.text(s, x + 12, y + 4, '#a8b8f0'); if (f) f(x, y + b - 4); };
    const bug = (x, y, c, d) => { P.oval(OUT, x, y - 7, 9, 8); P.oval(c, x, y - 7, 8, 7); P.R(lit(c, -0.4), x, y - 13, 1, 12); P.disc(OUT, x + 9 * d, y - 8, 5); P.R('#ffffff', x + 9 * d - 1, y - 10, 3, 3); P.R(OUT, x + 9 * d, y - 9, 1, 1); for (let q = -1; q < 2; q++) { P.R(OUT, x + q * 5, y - 2, 1, 3); P.R(lit(c, -0.4), x - 4 + q * 1, y - 9 + q * 2, 2, 2); } P.ln(OUT, x + 11 * d, y - 12, x + 15 * d, y - 17); };
    chip(26, 40, 150, 62, 'BUG HOUSE', (x, y) => { P.glow('#ffd98a', x + 75, y - 18, 70, 0.5); P.R('#4a3a5c', x + 10, y - 40, 130, 40); P.R('#6a5480', x + 10, y - 40, 130, 1); P.R('#a86a4a', x + 54, y - 14, 44, 3); P.R('#7a4a3c', x + 58, y - 11, 3, 11); P.R('#7a4a3c', x + 91, y - 11, 3, 11); bug(x + 34, y, '#ff5a6a', 1); bug(x + 116, y, '#4ad8ff', -1); P.R('#fff4dc', x + 66, y - 18, 8, 4); P.R('#ffd84a', x + 80, y - 19, 7, 5); P.R('#3a2c48', x + 76, y - 40, 1, 8); P.R('#ffe9a8', x + 71, y - 32, 11, 4); });
    chip(250, 34, 96, 70, 'MEMORY', (x, y) => { for (let q = 0; q < 12; q++) { P.R('#12142c', x + 8 + q % 4 * 21, y - 50 + Math.floor(q / 4) * 17, 18, 14); const c = NEON[q % 4]; if (q % 3 === 0) P.disc(c, x + 17 + q % 4 * 21, y - 43 + Math.floor(q / 4) * 17, 4); else if (q % 3 === 1) P.star(c, x + 17 + q % 4 * 21, y - 43 + Math.floor(q / 4) * 17, 4); else P.R(c, x + 13 + q % 4 * 21, y - 46 + Math.floor(q / 4) * 17, 8, 7); } });
    for (const [x, y] of [[196, 60], [214, 60], [370, 180], [388, 180], [406, 180]]) { P.R('#c8d4e8', x, y - 26, 12, 26); P.R('#ffffff', x, y - 26, 3, 26); P.R('#5a6a9c', x + 9, y - 26, 3, 26); P.R('#3f6fc0', x, y - 18, 12, 12); P.oval('#e8f0ff', x + 6, y - 26, 6, 2); }
    chip(390, 50, 86, 60, 'FAN CLUB', (x, y) => { P.disc('#12142c', x + 43, y - 22, 21); for (let q = 0; q < 7; q++) { const a = q / 7 * Math.PI * 2; P.poly('#4a7ac8', [x + 43, y - 22, x + 43 + Math.cos(a) * 19, y - 22 + Math.sin(a) * 19, x + 43 + Math.cos(a + 0.5) * 19, y - 22 + Math.sin(a + 0.5) * 19]); } P.disc('#c8d4e8', x + 43, y - 22, 5); });
    chip(110, 160, 180, 84, '', (x, y) => { P.glow('#b45aff', x + 90, y - 36, 90, 0.55); P.R('#0c0a2c', x + 10, y - 70, 160, 70); glitchy(P, x + 66, y - 60, 6, '#b45aff', '#0c0a2c'); P.R('#8a94b4', x + 60, y - 6, 60, 3); for (let q = 0; q < 24; q++) P.R(NEON[q % 4], x + 14 + r(150), y - 66 + r(58), 3, 3); P.text('HOME', x + 82, y - 68, '#e8d0ff'); });
    chip(340, 220, 120, 56, 'LOST FILES', (x, y) => { for (let q = 0; q < 8; q++) { P.R(OUT, x + 7 + q * 13, y - 22 - q % 3 * 5, 13, 17); P.R(['#ffd84a', '#4ad8ff', '#ff8ab0'][q % 3], x + 8 + q * 13, y - 21 - q % 3 * 5, 11, 15); P.R('#ffffff', x + 10 + q * 13, y - 19 - q % 3 * 5, 7, 5); } bug(x + 104, y - 26, '#a8f05a', -1); });
    P.dark(w / 2, h, w * 0.8, 0.55, 150);
  }
  const PIX = ['#ff5ac8', '#4ad8ff', '#b478ff', '#ff5ac8', '#5a9aff'];
  const compTile = (() => { const st = tiles.metal({ metal: '#2c3c74', top: '#9affc8', brick: '#ff5ac8', shelf: '#6a84d0', legs: '#4affa0' }); return (P, t, tx, ty, i) => {
    if (t === 2) { const c = PIX[(tx * 2 + ty * 3) % 5]; P.R(OUT, 0, 0, 16, 16); P.R(c, 1, 1, 14, 14); P.R(lit(c, 0.62), 1, 1, 14, 2); P.R(lit(c, 0.3), 1, 3, 2, 12); P.R(lit(c, -0.32), 1, 13, 14, 2); P.R(lit(c, -0.24), 13, 3, 2, 12); const q = hash(tx * 3, ty) % 4; P.R(lit(c, 0.55), 4 + q, 5, 4, 3); P.R('#ffffff', 5 + q, 5, 2, 1); P.R(lit(c, -0.3), 8 - q, 9, 4, 3); P.R(NEON[(tx + 1) % 4], 11, 5 + q, 2, 2); return; }
    st(P, t, tx, ty, i); if (t !== 1) return; const h = i.h;
    if (i.u) { P.R('#d8ffe8', 0, 0, 16, 4); P.R('#ffffff', 0, 0, 16, 1); P.R('#5ad89a', 0, 3, 16, 2); P.R(OUT, 0, 5, 16, 1); P.R('#4affa0', 0, 8, 16, 1); P.R('rgba(74,255,160,.28)', 0, 6, 16, 5); } else if (h % 5 === 0) { P.R('#121a3c', 3, 4, 10, 8); P.R(NEON[h % 4], 5, 6, 2, 2); P.R(NEON[(h + 1) % 4], 9, 6, 2, 2); P.R('#5a70b0', 5, 10, 6, 1); } else if (h % 7 === 1) { P.R('#4a5c9c', 0, 7, 16, 2); P.R('#8aa0e0', 0, 7, 16, 1); }
  }; })();
  const deskTop = (n) => function (P, w, h) { for (const x of [5, w - 11]) { P.R(OUT, x - 1, 15, 8, 33); P.R('#5a70b0', x, 15, 6, 32); P.R('#a8bcf0', x, 15, 1, 32); P.R('#33447c', x + 4, 15, 2, 32); } P.R(OUT, 0, 0, w, 16); P.R('#e0a058', 1, 0, w - 2, 7); P.R('#fff0c8', 0, 0, w, 1); P.R('#ffc888', 1, 1, w - 2, 1); P.R('#a8643c', 1, 6, w - 2, 1); P.R('#4a5c94', 1, 7, w - 2, 8); P.R('#8aa0d8', 1, 7, w - 2, 1); for (let x = 8; x < w - 12; x += 20) { P.R('#24305c', x, 10, 12, 3); P.R(NEON[(x / 4 + n) % 4 | 0], x + 14, 10, 2, 2); } P.ln('#4ad8ff', w - 20, 15, w - 26, 40); };
  const rack = (P, w, h) => { P.R(OUT, 0, 0, w, h); P.R('#3a4c8c', 1, 5, w - 2, h - 6); P.R('#8aa0e0', 1, 5, 1, h - 6); P.R('#24305c', w - 3, 5, 2, h - 6); for (let y = 8; y + 8 < h; y += 10) { P.R('#141c40', 4, y, w - 8, 8); P.R('#5a70b0', 4, y, w - 8, 1); for (let q = 0; q < 4; q++) P.R(NEON[(q + y) % 4], 6 + q * 4, y + 3, 2, 2); P.R('#5a70b0', w - 11, y + 3, 5, 1); P.R('#5a70b0', w - 11, y + 5, 5, 1); } P.R('#c8d8ff', 0, 0, w, 5); P.R('#ffffff', 0, 0, w, 1); P.R('#6a84c8', 0, 4, w, 1); P.R(OUT, 0, 5, w, 1); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h); };
  LOOKS['2-7'] = {
    ground: '#2c3c74', top: '#d8ffe8', brick: '#ff5ac8', sky: [[0, '#0a0e28'], [1, '#16285c']], air: ['spark', '#4affa0', '#4ad8ff', '#ff5ac8'], spring: ['#ff5ac8', '#ffffff', '#4a5c94'],
    layers: [{ p: 0.45, w: 1120, y: -240, h: 432, over: '#0c1230', paint: compWall, live(P, x, t, W, lite) {
      const g = x + 436; if (g > -90 && g < W + 90) { const b = t % 170 < 8, d = Math.round(Math.sin(t / 50) * 2); if (b) { P.R('#b45aff', g - 18, 54, 6, 12); P.R('#b45aff', g + 12, 54, 6, 12); } else { P.R('#ffffff', g - 17 + d, 57, 2, 3); P.R('#ffffff', g + 14 + d, 57, 2, 3); } if (t % 130 < 10) { const y = 34 + (t * 7) % 70; P.R('#ff5ac8', g - 80, y, 160, 2); P.R('#4ad8ff', g - 76, y + 3, 150, 1); } for (let q = 0; q < (lite ? 3 : 8); q++) { const f = (t / 120 + q / 8) % 1; P.g.globalAlpha = 1 - f; P.R(NEON[q % 4], g - 30 + (q * 29) % 70, 108 + f * 60, 3, 3); } P.g.globalAlpha = 1; }
      for (let q = 0; q < (lite ? 5 : 14); q++) { const k = (t >> 4) + q * 13, X = x + 561 + (q % 3) * 46 + (k * 5 % 4) * 4; if (X > 0 && X < W) P.R('#ffffff', X, 34 + (k * 7 % 13) * 11, 2, 2); }
    } }],
    tile: compTile, caps: ['#d8ffe8', '#ffffff', '#1c6a50', 5], under: { w: 500, paint: compUnder },
    dress: [
      { at: [30, 9, 35, 9], m: [0, 0, 0, 32], paint: deskTop(0) },
      { at: [32, 7, 33, 8], paint(P, w, h) { P.R(OUT, 0, 0, 32, 32); P.R('#d8dcec', 1, 1, 30, 27); P.R('#ffffff', 0, 0, 32, 1); P.R('#98a0c0', 1, 25, 30, 3); P.R(OUT, 4, 4, 24, 20); P.fadeV(5, 5, 22, 18, ['#1c1450', '#3a2080'], 3); glitchy(P, 8, 6, 2, '#ff5ac8', '#1c1450'); P.R('#8a94b4', 10, 28, 12, 2); P.R('#c8d0e8', 6, 30, 20, 2); P.R('#4affa0', 26, 26, 2, 1); P.glow('#ff5ac8', 16, 14, 24, 0.35); } },
      { at: [57, 9, 58, 9], paint(P, w) { P.R(OUT, 0, 0, w, 16); P.R('#3f5090', 1, 1, w - 2, 14); P.R('#c8d8ff', 0, 0, w, 1); P.R('#8aa0e0', 1, 1, w - 2, 2); P.R('#24305c', 1, 13, w - 2, 2); P.R('#141c40', 6, 5, 20, 6); P.text('SOLID', 6, 5, '#4affa0'); for (let q = 3; q < w; q += 6) P.R('#d8c070', q, 15, 3, 1); } },
      { at: [55, 3, 69, 6], deco: true, paint(P) { const r = rnd(5); for (let q = 0; q < 34; q++) { const f = r(); P.g.globalAlpha = 0.6; P.R(NEON[Math.floor(r(4))], 20 + f * 200 + r(-14, 14), 74 - f * 60 + r(-16, 16), 3, 3); } P.g.globalAlpha = 1; } },
      { at: [83, 9, 86, 9], m: [0, 0, 0, 32], paint: deskTop(2) }, { at: [104, 9, 105, 11], paint: rack },
      { at: [114, 10, 117, 11], paint(P, w, h) { P.R(OUT, 0, 0, w, h); P.R('#4a5c94', 1, 7, w - 2, h - 8); for (const x of [3, 34]) { P.box('#5a70b0', x, 9, 27, 10); P.box('#5a70b0', x, 20, 27, 10); P.R('#ffd84a', x + 10, 13, 7, 2); P.R('#ffd84a', x + 10, 24, 7, 2); } P.R('#e0a058', 0, 0, w, 7); P.R('#fff0c8', 0, 0, w, 1); P.R('#a8643c', 0, 6, w, 1); P.R(OUT, 0, 7, w, 1); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h); } },
      { at: [118, 7, 124, 11], paint(P, w, h) {   /* THE BIG MONITOR, cut open: the door out is inside */
        P.R(OUT, 0, 0, w, h); P.R('#0c1a3c', 32, 16, 48, h - 16); for (let q = 0; q < 6; q++) { P.R('#1f7a62', 34, 22 + q * 9, 10 + q * 5 % 28, 1); P.disc('#1f7a62', 45 + q * 5 % 28, 22 + q * 9, 2); } P.R('#c8a03c', 40, 58, 14, 8); P.R('#24284c', 41, 56, 12, 10); P.glow('#4affa0', 56, 40, 36, 0.4);
        P.R('#d8dcec', 1, 1, w - 2, 15); P.R('#ffffff', 0, 0, w, 1); P.R('#f4f6ff', 1, 1, w - 2, 2); P.R('#98a0c0', 1, 13, w - 2, 2); P.R(OUT, 1, 15, w - 2, 1); for (let q = 0; q < 5; q++) P.R('#7a84a8', 88 + q * 4, 5, 2, 6); P.text('GLITCH 3000', 8, 6, '#5a6490');
        /* its face, to the left */
        P.R('#d8dcec', 0, 16, 31, 50); P.R(OUT, 2, 17, 27, 46); P.fadeV(3, 18, 25, 44, ['#2a1468', '#4a28a8', '#2a1468'], 6); glitchy(P, 5, 24, 3, '#4affa0', '#1c1450'); P.R('#ffffff', 5, 20, 2, 8); P.glow('#4affa0', 16, 38, 34, 0.5); P.R(OUT, 31, 16, 1, 48); P.R('#c8d0e8', 0, 64, 32, 16); P.R('#ffffff', 0, 64, 32, 1); P.R('#98a0c0', 0, 76, 32, 4); P.R('#ff5a6a', 6, 69, 4, 3); P.R('#ffd84a', 13, 69, 4, 3); P.R('#4affa0', 20, 69, 4, 3); P.R(OUT, 0, 64, 1, 16); P.R(OUT, 31, 64, 1, 16);
        /* its back, and the hole for the cable */
        P.R('#b8c0dc', 80, 16, 31, 48); P.R(OUT, 80, 16, 1, 48); P.R('#e8ecfa', 81, 16, 1, 48); P.R('#8a94b8', 108, 16, 3, 48); for (let q = 0; q < 6; q++) P.R('#6a749c', 86, 22 + q * 5, 18, 2); P.R('#0c1230', 81, 64, w - 81, 16); P.R('#4affa0', 81, 65, w - 81, 1); P.ln('#2c3c74', 60, 78, w, 74, 3); P.R(OUT, 80, 63, 32, 1);
      } },
      { at: [127, 10, 128, 11], m: [0, 0, 6, 0], paint(P, w, h) { P.R(OUT, 0, 0, 32, 32); P.R('#d8dcec', 1, 5, 30, 26); P.R('#98a0c0', 1, 26, 30, 5); P.R('#ffffff', 0, 0, 32, 1); P.R('#f0f2fc', 0, 1, 32, 4); P.R('#98a0c0', 0, 4, 32, 1); P.R(OUT, 0, 5, 32, 1); P.R(OUT, 4, 13, 24, 5); P.R('#ffffff', 6, 15, 20, 9); P.R('#ff5ac8', 9, 17, 6, 1); P.R('#4ad8ff', 9, 19, 12, 1); P.R('#4affa0', 9, 21, 9, 1); P.R('#4affa0', 25, 8, 3, 2); P.R('#ff5a6a', 20, 8, 3, 2); P.R(OUT, 0, 0, 1, 32); P.R(OUT, 31, 0, 1, 32); } },
      { at: [167, 10, 176, 11], deco: true, paint(P, w, h) { P.R('rgba(10,16,48,.82)', 0, 0, w, h); for (let x = 4; x < w - 10; x += 26) { P.R('#1a2650', x, 3, 22, h - 3); P.R('#33447c', x, 3, 22, 1); for (let y = 7; y < h - 3; y += 6) { P.R('#0c1230', x + 2, y, 18, 4); P.R(mix(NEON[(x + y) % 4], '#1a2650', 0.35), x + 4, y + 1, 2, 2); P.R(mix(NEON[(x + y + 1) % 4], '#1a2650', 0.35), x + 9, y + 1, 2, 2); } } } },
      { at: [165, 9, 166, 11], paint: rack },
      { at: [173, 9, 176, 9], m: [0, 0, 0, 32], paint(P, w, h) { P.R(OUT, w - 7, 15, 7, 33); P.R('#5a70b0', w - 6, 15, 5, 32); P.R('#a8bcf0', w - 6, 15, 1, 32); P.R(OUT, 0, 0, w, 16); P.R('#6a84c8', 1, 1, w - 2, 14); P.R('#ffffff', 0, 0, w, 1); P.R('#c8d8ff', 1, 1, w - 2, 3); P.R('#3a4c8c', 1, 12, w - 2, 3); P.R('#141c40', 14, 5, 36, 7); P.text('SERVERS', 18, 6, '#4affa0'); } }
    ]
  };

  /* ======================= 2-8 THE PLAYGROUND: noon, the bell rang five times, so recess never ends ======================= */
  function playSky(P, w) { P.fadeV(0, -400, w, 592, [[0, '#0f8ac8'], [0.45, '#22b0d8'], [0.75, '#6ad8e0'], [1, '#e4fbe8']], 44); S.sun(P, w * 0.26, -14, 14, '#fff0a0'); for (let q = 0; q < 12; q++) { const a = q / 12 * Math.PI * 2 + 0.13; P.g.save(); P.g.globalAlpha = 0.10; P.poly('#ffffff', [w * 0.26, -14, w * 0.26 + Math.cos(a) * 520, -14 + Math.sin(a) * 520, w * 0.26 + Math.cos(a + 0.14) * 520, -14 + Math.sin(a + 0.14) * 520]); P.g.restore(); } }
  function playClouds(P) { const C = ['#a8dce8', '#f0fcfc', '#ffffff']; S.cloud(P, 90, -210, 44, C, 2); S.cloud(P, 330, -120, 36, C, 6); S.cloud(P, 610, -170, 50, C, 11); S.cloud(P, 520, 34, 34, C, 14); S.cloud(P, 150, 60, 30, C, 19); S.cloud(P, 740, 10, 38, C, 23); S.cloud(P, 330, 10, 24, C, 29); }
  function playFar(P, w) {
    S.ridge(P, w, 128, [[5, 2, 1], [3, 5, 2]], '#8ad0a0', 200, { rim: '#d8f8c0' });
    for (let i = 0; i < 9; i++) { const x = 10 + i * w / 9, c = ['#e8a898', '#f0d8a8', '#a8c0e0', '#d8b8d8'][i % 4]; P.R(c, x, 116, 34, 26); P.R(lit(c, 0.3), x, 116, 2, 26); P.poly(lit(['#a86a78', '#7a80a8', '#a8785a'][i % 3], 0.1), [x - 4, 117, x + 17, 102, x + 38, 117]); P.R('#e8fcff', x + 6, 124, 7, 8); P.R('#e8fcff', x + 21, 124, 7, 8); }
    for (let i = 0; i < 18; i++) S.tree(P, i * w / 18 + (i * 29) % 23, 152, 34 + (i * 23) % 24, ['#f0b84a', '#7ac070', '#f09850', '#a8c858'][i % 4], { seed: i + 4, out: '#5a9088', trunk: '#8a8078' }); P.R('#a8d890', 0, 148, w, 44); P.R('#d8f4b0', 0, 148, w, 1); haze(P, w, 90, 102, 'rgba(190,240,230,.36)');
  }
  function playMain(P, w) {
    const post = (c, x0, y0, x1, y1, k) => { P.ln(OUT, x0, y0, x1, y1, k + 2); P.ln(c, x0, y0, x1, y1, k); P.ln(lit(c, 0.42), x0 - 1, y0, x1 - 1, y1, 1); };
    /* the lawn, its edge, a path */
    P.fadeV(0, 168, w, 24, ['#7ac860', '#5aae5c'], 3); P.R('#c8f08a', 0, 168, w, 1); S.grass(P, 0, 169, w, '#7ac860', 5);
    /* 1: the wall with the picture that every class has painted a bit of */
    { const x = 8, a = 214; P.R(OUT, x - 1, 84, a + 2, 90); bricks(P, x, 85, a, 88, '#c8705a', 9); P.R('#f0dcc0', x - 4, 80, a + 8, 6); P.R('#fff6e4', x - 4, 80, a + 8, 1); P.clip(x + 6, 92, a - 12, 74, () => { P.R('#8ad8f0', x + 6, 92, a - 12, 74); P.disc('#ffd84a', x + 30, 106, 10); for (let q = 0; q < 8; q++) { const g = q / 8 * Math.PI * 2; P.ln('#ffd84a', x + 30 + Math.cos(g) * 12, 106 + Math.sin(g) * 12, x + 30 + Math.cos(g) * 16, 106 + Math.sin(g) * 16, 2); } ['#f07a7a', '#f8b858', '#f8e070', '#8ad880', '#7ab0f0'].forEach((c, q) => { for (let g = 0; g <= 60; g++) { const f = Math.PI * g / 60; P.R(c, x + 104 - Math.cos(f) * (56 - q * 5), 160 - Math.sin(f) * (56 - q * 5), 5, 5); } }); P.R('#6ac070', x + 6, 152, a - 12, 14); P.poly('#b07ad0', [x + 150, 154, x + 154, 126, x + 160, 134, x + 168, 118, x + 176, 134, x + 182, 126, x + 186, 154]); P.R('#ffffff', x + 162, 138, 4, 4); P.R('#ffffff', x + 171, 138, 4, 4); P.R(OUT, x + 163, 139, 2, 2); P.R(OUT, x + 172, 139, 2, 2); for (const [q, c] of [[34, '#f07a9a'], [48, '#f8b858'], [62, '#ffffff'], [20, '#b07ad0']]) { P.R('#3f8a4a', x + q, 148, 2, 10); P.disc(c, x + q + 1, 146, 4); P.R('#ffe08a', x + q, 145, 2, 2); } }); }
    /* 2: a rocket to climb in */
    { const x = 272; for (const d of [-1, 1]) { P.poly(OUT, [x + d * 15, 138, x + d * 36, 168, x + d * 36, 178, x + d * 13, 170]); P.poly('#e8604a', [x + d * 15, 141, x + d * 34, 169, x + d * 34, 175, x + d * 13, 168]); } P.R(OUT, x - 18, 70, 36, 104); P.R('#e8f0f4', x - 17, 71, 34, 102); P.R('#ffffff', x - 17, 71, 5, 102); P.R('#b8c8d8', x + 9, 71, 8, 102); P.poly(OUT, [x - 19, 71, x, 28, x + 19, 71]); P.poly('#e8604a', [x - 17, 70, x, 31, x + 17, 70]); P.poly('#ff9a80', [x - 17, 70, x, 31, x - 6, 70]); P.disc(OUT, x, 92, 11); P.disc('#f8c84a', x, 92, 10); P.disc('#7ad0f0', x, 92, 7); P.disc('#d8f8ff', x - 2, 90, 3); P.R('#e8604a', x - 17, 112, 34, 5); P.R('#4a90d8', x - 17, 120, 34, 5); P.R(OUT, x - 9, 142, 18, 32); P.R('#3a4a6a', x - 8, 143, 16, 31); P.big('8', x - 2, 128, '#e8604a'); P.R('#8a9ab0', x - 1, 18, 2, 12); P.disc('#f8c84a', x, 17, 3); }
    /* 3: the frame of the swings (they are live) */
    post('#4aa8d8', 344, 176, 358, 92, 4); post('#4aa8d8', 372, 176, 358, 92, 4); post('#4aa8d8', 486, 176, 500, 92, 4); post('#4aa8d8', 514, 176, 500, 92, 4); P.R(OUT, 352, 88, 154, 8); P.R('#f8c84a', 353, 89, 152, 6); P.R('#fff0a8', 353, 89, 152, 1);
    /* 4: a globe of bars, a see-saw */
    { const x = 584, y = 176; for (let q = 0; q <= 6; q++) { const g = Math.PI * q / 6; P.ln(OUT, x - Math.cos(g) * 46, y, x, y - 58, 1); } for (const [k, c] of [[46, '#f07ab0'], [36, '#f8c84a'], [24, '#4ac0a8']]) { for (let g = 0; g <= 50; g++) { const f = Math.PI * g / 50, X = x - Math.cos(f) * k, Y = y - Math.sin(f) * (k * 1.24); P.R(OUT, X - 2, Y - 2, 5, 5); } for (let g = 0; g <= 50; g++) { const f = Math.PI * g / 50; P.R(c, x - Math.cos(f) * k - 1, y - Math.sin(f) * (k * 1.24) - 1, 3, 3); } } for (const yy of [30, 46]) P.R('#e8f0f4', x - Math.sqrt(1 - Math.pow(yy / 57, 2)) * 46, y - yy, Math.sqrt(1 - Math.pow(yy / 57, 2)) * 92, 2); }
    P.poly(OUT, [668, 176, 680, 152, 692, 176]); P.poly('#7a8ab0', [670, 175, 680, 155, 690, 175]); post('#e8604a', 640, 168, 720, 146, 5); P.R(OUT, 645, 153, 3, 12); P.R(OUT, 713, 134, 3, 12); P.R('#f8c84a', 636, 164, 12, 4); P.R('#f8c84a', 712, 143, 12, 4);
    /* 5: the old maple with a house in it */
    S.tree(P, 800, 178, 156, '#f0a03c', { seed: 6 }); P.R(OUT, 772, 92, 62, 42); P.R('#c88a58', 773, 93, 60, 40); for (let y = 93; y < 133; y += 7) { P.R('#e8b078', 773, y, 60, 1); P.R('#8a5a40', 773, y + 6, 60, 1); } P.poly(OUT, [764, 94, 803, 68, 842, 94]); P.poly('#4a78b0', [768, 92, 803, 70, 838, 92]); P.poly('#7aa8d8', [768, 92, 803, 70, 798, 92]); P.R(OUT, 780, 101, 16, 14); P.R('#8ad8f0', 781, 102, 14, 12); P.R(OUT, 806, 101, 18, 32); P.R('#5a3a40', 807, 102, 16, 31); P.R(OUT, 766, 133, 76, 6); P.R('#a86a48', 767, 134, 74, 4); P.R('#e8b078', 767, 134, 74, 1); for (let y = 142; y < 176; y += 8) { P.R('#8a5a40', 808, y, 14, 3); } P.R('#8a5a40', 807, 138, 2, 40); P.R('#8a5a40', 821, 138, 2, 40); P.big('NO MOMS', 782, 118, '#fff4dc'); P.R('#c88a58', 806, 117, 18, 9);
    P.R('#e8b078', 779, 117, 24, 9); P.text('ASK', 785, 119, '#7a4a3c');
    /* 6: a roundabout, a box for balls, a bench and a bin at the hedge */
    P.oval(OUT, 904, 172, 38, 7); P.oval('#4a90d8', 904, 170, 37, 6); P.oval('#e8604a', 904, 169, 26, 4); P.R(OUT, 902, 140, 5, 30); P.R('#f8c84a', 903, 141, 3, 28); for (const d of [-26, 26]) { P.R(OUT, 904 + d - 1, 146, 4, 22); P.R('#e8f0f4', 904 + d, 147, 2, 20); } P.R(OUT, 876, 145, 56, 4); P.R('#e8f0f4', 877, 146, 54, 2);
    for (const [x, k] of [[232, 22], [322, 18], [530, 20], [746, 24], [960, 26], [1010, 20]]) S.bush(P, x, 178, k, '#4a9a5a', {});
    for (let x = 952; x < w + 1; x += 13) { P.R(OUT, x, 140, 9, 34); P.R('#f8f0e0', x + 1, 142, 7, 32); P.poly('#f8f0e0', [x + 1, 142, x + 4, 137, x + 8, 142]); P.R('#d8c8b8', x + 6, 142, 2, 32); } P.R('#d8c8b8', 950, 150, w - 950, 3); P.R('#d8c8b8', 950, 163, w - 950, 3);
    hazeDown(P, w, 10, 182, '#c8f4e8', 0.16, 0.34);
  }
  function playUnder(P, w, h) {   /* under the sand: everything that has ever fallen out of a pocket */
    const r = rnd(29); P.fadeV(0, 0, w, h, ['#c88a50', '#a86a48', '#7a4a48', '#4a3048', '#2c2040'], 26); for (let i = 0; i < 110; i++) { const x = r(w), y = r(h), k = 1 + r(3), c = mix('#e8b070', '#5a3a50', y / h); P.oval(lit(c, -0.3), x, y + 1, k + 1, k * 0.7 + 1); P.oval(c, x, y, k, k * 0.7); }
    for (const y of [54, 150, 262]) for (let x = 0; x < w; x += 3) { const Y = y + Math.sin(x / w * Math.PI * 4 + y) * 8; P.R('rgba(255,230,180,.14)', x, Y, 3, 2); P.R('rgba(40,10,40,.16)', x, Y + 2, 3, 3); }
    const TH = [(x, y) => { P.R('#e8604a', x - 9, y - 5, 18, 7); P.R('#ff9a80', x - 9, y - 5, 18, 1); P.R('#8ad8f0', x - 4, y - 9, 8, 5); P.disc(OUT, x - 5, y + 3, 3); P.disc(OUT, x + 5, y + 3, 3); }, (x, y) => { P.disc('#4a90d8', x, y, 6); P.disc('#a8d8ff', x - 2, y - 2, 2); P.R('#ffffff', x - 5, y + 1, 10, 1); }, (x, y) => { P.disc('#f8c84a', x, y, 5); P.disc('#c8903c', x, y, 3); P.R('#f8c84a', x, y - 2, 1, 4); }, (x, y) => { P.R('#f07ab0', x - 7, y - 2, 11, 6); P.R('#f07ab0', x - 5, y - 6, 3, 5); P.R('#ffc0dc', x - 7, y - 2, 11, 1); P.R('#f07ab0', x + 4, y - 4, 3, 5); }, (x, y) => { P.ln('#e8f0f4', x - 8, y + 6, x + 4, y - 4, 2); P.disc('#e8f0f4', x + 6, y - 6, 4); P.disc('#7a4a48', x + 6, y - 6, 2); }, (x, y) => { P.R('#4ac0a8', x - 6, y - 6, 12, 12); P.R('#8af0d8', x - 6, y - 6, 12, 2); P.R('#ffffff', x - 2, y - 2, 4, 4); }, (x, y) => { P.poly('#e8e0d0', [x - 12, y, x - 8, y - 6, x + 8, y - 6, x + 12, y, x + 8, y + 5, x - 8, y + 5]); for (let q = -6; q < 8; q += 4) P.R('#7a4a48', x + q, y - 3, 2, 6); }];
    for (let i = 0; i < 26; i++) { const x = 14 + (i * 137) % (w - 28), y = 24 + (i * 89) % 330; P.g.save(); P.g.translate(x, y); P.g.rotate((i * 37 % 12 - 6) / 10); P.g.translate(-x, -y); TH[i % 7](x, y); P.g.restore(); }
    /* a sleeping giant: a very old one, with a crown of paper */
    const X = 250, Y = 206; P.oval(OUT, X, Y, 92, 34); P.oval('#6a3a48', X, Y, 90, 32); P.glow('#ffb45c', X, Y, 100, 0.35); P.poly('#f0e4d0', [X - 60, Y + 14, X - 68, Y - 6, X - 50, Y - 20, X - 24, Y - 18, X - 8, Y - 2, X - 10, Y + 8, X - 30, Y + 16]); P.disc('#6a3a48', X - 46, Y - 6, 5); for (let q = 0; q < 6; q++) P.R('#6a3a48', X - 56 + q * 7, Y + 7, 2, 8); for (let q = 0; q < 8; q++) { P.disc('#f0e4d0', X + q * 9, Y + 2 + Math.round(Math.sin(q / 2) * 3), 4); if (q < 5) P.ln('#f0e4d0', X + 4 + q * 9, Y + 5, X + 8 + q * 9, Y + 18, 2); } P.poly('#f8c84a', [X - 58, Y - 17, X - 60, Y - 30, X - 52, Y - 24, X - 44, Y - 33, X - 38, Y - 24, X - 30, Y - 30, X - 30, Y - 17]); P.text('Z Z Z', X - 4, Y - 24, '#ffe9b0');
    P.oval(OUT, 420, 110, 40, 24); P.oval('#5a3448', 420, 110, 38, 22); P.glow('#ffd98a', 420, 108, 44, 0.5); P.oval('#8a7480', 414, 116, 12, 9); P.disc('#8a7480', 428, 108, 7); P.oval('#ffb0a0', 434, 110, 3, 2); P.R(OUT, 429, 106, 2, 2); P.R('#c8d4e0', 404, 98, 12, 2); P.text('MINE!', 408, 94, '#ffe9b0'); P.dark(w / 2, h, w * 0.8, 0.45, 170);
  }
  const TOWER = (tx, ty) => tx >= 126 && tx <= 153 && ty < 12;
  const playTile = (() => { const st = tiles.sand({ sand: '#c8844a', top: '#ff8a5a', brick: '#ffc83c', shelf: '#f0b03c', legs: '#4aa8d8' }); return (P, t, tx, ty, i) => {
    if (t === 2) { P.R(OUT, 0, 0, 16, 16); toyBrick(P, 0, 0, 16, tx > 200 ? '#4aa8d8' : (tx % 2 ? '#ffc83c' : '#e8604a')); return; }
    if (t === 7 && tx < 67) { P.R(OUT, 0, 0, 16, 7); P.R('#ffc83c', 1, 1, 14, 5); P.R('#fff4b0', 0, 0, 16, 2); P.R('#c88a2c', 1, 5, 14, 1); P.R('#e8604a', 6, 2, 4, 3); return; }
    st(P, t, tx, ty, i); if (t !== 1) return;
    if (TOWER(tx, ty)) {   /* the tower under the big slide: painted planks, round windows, ropes */
      const k = Math.floor((tx - 126) / 4), c = ['#3f9ad0', '#f0b43c', '#4ab890', '#e8705a'][k % 4]; P.R(lit(c, ((ty + tx) % 3 - 1) * 0.05), 0, 0, 16, 16); P.R(lit(c, 0.32), 0, 0, 16, 1); P.R(lit(c, -0.3), 0, 15, 16, 1); P.R(lit(c, -0.16), 0, 7, 16, 1); P.R(lit(c, 0.16), 0, 8, 16, 1); if ((tx - 126) % 4 === 0) { P.R(OUT, 0, 0, 5, 16); P.R('#fff0d8', 0, 0, 4, 16); P.R('#d8b898', 3, 0, 1, 16); } P.R(lit(c, -0.4), 7, 3, 1, 1); P.R(lit(c, -0.4), 7, 11, 1, 1);
      if ((tx - 126) % 4 === 2 && ty % 3 === 1 && !i.u) { P.disc(OUT, 8, 8, 7); P.disc('#fff0d8', 8, 8, 6); P.disc('#1f4a70', 8, 8, 4); P.disc('#4a9ad0', 7, 7, 2); }
      if (i.u) { P.R('#ffe03c', 0, 0, 16, 5); P.R('#fffad0', 0, 0, 16, 1); P.R('#e8a02c', 0, 4, 16, 1); P.R(OUT, 0, 5, 16, 1); } return; }
    if (!i.u) return; if (tx >= 32 && tx <= 41 || tx >= 59 && tx <= 63) { P.R('#ffe49a', 0, 0, 16, 5); P.R('#fffbe0', 0, 0, 16, 1); P.R('#d8a858', 0, 5, 16, 1); P.R('#fff4c0', 3 + i.h % 8, 2, 3, 1); return; }
    const c = tx % 8 < 4 ? '#ff8a5a' : '#f8746a'; P.R(c, 0, 0, 16, 6); P.R('#ffe0c0', 0, 0, 16, 1); P.R(lit(c, 0.2), 0, 1, 16, 1); P.R('#a83c48', 0, 5, 16, 1); P.R(OUT, 0, 6, 16, 1); P.R(lit(c, 0.35), 2 + i.h % 5, 3, 1, 1); P.R(lit(c, -0.2), 9 + i.h % 5, 2, 1, 1); if (tx % 14 === 9) { P.R('#ffffff', 2, 2, 12, 1); P.R('#ffffff', 2, 1, 1, 3); P.R('#ffffff', 13, 1, 1, 3); }
  }; })();
  const play8 = (c) => ({ at: [c, 11, c, 11], paint(P) { P.R(OUT, 0, 0, 16, 16); P.R('#3a3a50', 1, 0, 14, 16); P.R('#6a6a88', 1, 0, 14, 2); P.R('#ffffff', 0, 0, 16, 1); P.disc('#24243a', 8, 9, 5); P.disc('#c8844a', 8, 9, 3); for (let q = 2; q < 16; q += 4) P.R('#6a6a88', 1, q + 1, 2, 2); for (let q = 2; q < 16; q += 4) P.R('#6a6a88', 13, q + 1, 2, 2); P.R('#ffc83c', 4, 1, 8, 2); } });   /* an old tyre */
  LOOKS['2-8'] = {
    ground: '#c8844a', top: '#ff8a5a', brick: '#ffc83c', sky: playSky, air: ['leaf', '#ffc84a', '#ff9a5a', '#fff0b0'], spring: ['#4aa8d8', '#fff4dc', '#e8604a'],
    layers: [{ p: 0.06, w: 860, y: -290, h: 400, paint: playClouds }, { p: 0.16, w: 760, y: 90, h: 102, paint: playFar }, { p: 0.38, w: 1056, y: -30, h: 222, paint: playMain, live(P, x, t, W) {
      for (const [a, c, s] of [[392, '#e8604a', 0], [430, '#4ac0a8', 2], [468, '#f07ab0', 4]]) { const X = x + a; if (X < -60 || X > W + 60) continue; const k = Math.sin(t / 26 + s) * 0.55, u = X + Math.sin(k) * 62, v = 94 + Math.cos(k) * 62; P.ln('#8aa0b0', X - 5, 95, u - 5, v); P.ln('#8aa0b0', X + 5, 95, u + 5, v); P.R(OUT, u - 8, v - 1, 17, 5); P.R(c, u - 7, v, 15, 3); if (s === 2) { P.R('#8ab0d8', u - 4, v - 10, 8, 10); P.R('#d8a888', u - 3, v - 17, 7, 7); P.R('#6a5058', u - 4, v - 19, 9, 3); P.R('#6a7898', u + (k > 0 ? 4 : -8), v - 2, 5, 3); } }
    } }],
    tile: playTile, caps: (tx, ty) => (tx >= 126 && tx <= 153 ? ['#ffe03c', '#ffffff', '#c8702c', 7] : tx >= 31 && tx <= 42 ? ['#ffe49a', '#fffbe0', '#d8a858', 5] : ['#ff8a5a', '#ffe0c0', '#a83c48', 6]), under: { w: 500, paint: playUnder },
    dress: [
      { at: [15, 10, 17, 11], paint(P, w, h) { for (const x of [4, w - 11]) { P.R(OUT, x - 1, 8, 9, 24); P.R('#4aa8d8', x, 8, 7, 23); P.R('#a8e4ff', x, 8, 1, 23); } P.R('#a8643c', 2, 18, w - 4, 4); P.R('#e8a070', 2, 18, w - 4, 1); P.R(OUT, 0, 0, w, 10); P.R('#f0a058', 0, 0, w, 8); P.R('#fff0c8', 0, 0, w, 1); P.R('#ffc888', 0, 1, w, 2); P.R('#a8643c', 0, 7, w, 2); P.R(OUT, 0, 0, 1, 10); P.R(OUT, w - 1, 0, 1, 10); for (const [x, c] of [[17, '#e8604a'], [27, '#4ab890']]) { P.R(OUT, x, 22, 9, 10); P.R(c, x + 1, 23, 7, 8); P.R(lit(c, 0.4), x + 1, 23, 7, 1); } } },
      { at: [31, 12, 42, 12], deco: true, paint(P, w) { P.R(OUT, 0, -5, 7, 7); P.R('#e8604a', 1, -4, 5, 5); P.R(OUT, w - 7, -5, 7, 7); P.R('#e8604a', w - 6, -4, 5, 5); }, m: [0, 6, 0, 0] },
      { at: [55, 10, 55, 11], paint(P) { P.R(OUT, 0, 0, 16, 32); P.R('#e8604a', 1, 1, 14, 30); P.R('#ffffff', 0, 0, 16, 1); P.R('#ffa890', 1, 1, 14, 2); for (const y of [7, 16, 25]) { P.R('#7a2838', 3, y, 10, 5); P.R('#ffc83c', 2, y + 3, 12, 2); } P.R('#a83c3c', 13, 3, 2, 28); } },
      { at: [56, 4, 70, 11], deco: true, m: [2, 0, 2, 0], paint(P, w, h) {   /* the frame of the monkey bars */
        const post = (x, y) => { P.R(OUT, x - 1, y, 7, h - y); P.R('#4aa8d8', x, y, 5, h - y); P.R('#a8e4ff', x, y, 1, h - y); P.R('#2c6a98', x + 4, y, 1, h - y); }; post(4, 44); post(160, 14); post(222, 14); P.R(OUT, 2, 44, 166, 5); P.R('#2f7aa8', 3, 45, 164, 3); P.R('#7ac8ec', 3, 45, 164, 1); for (let y = 34; y < h - 6; y += 13) { P.R(OUT, 164, y, 60, 4); P.R('#c88a34', 165, y + 1, 58, 2); }
      } },
      play8(80), play8(108), play8(158), play8(204), play8(212), play8(93).at && { at: [93, 9, 93, 9], paint: play8(93).paint },
      { at: [171, 6, 172, 11], paint(P, w, h) {   /* the pencil fence */
        P.R(OUT, 0, 0, w, h); ['#e8604a', '#ffc83c', '#4ab890', '#4a90d8'].forEach((c, q) => { const x = q * 8; P.R(c, x, 24, 7, h - 24); P.R(lit(c, 0.42), x, 24, 2, h - 24); P.R(lit(c, -0.28), x + 5, 24, 2, h - 24); P.poly('#ffe4bc', [x, 24, x + 3, 10, x + 4, 10, x + 7, 24]); P.poly(lit(c, -0.2), [x + 2, 14, x + 3, 9, x + 4, 9, x + 5, 14]); }); P.R('#1f4a70', 1, 6, w - 2, 4); for (const y of [44, 74]) { P.R(OUT, 0, y, w, 7); P.R('#fff0d8', 1, y + 1, w - 2, 5); P.R('#d8b898', 1, y + 5, w - 2, 1); } P.R('#fff0d8', 0, 0, w, 7); P.R('#ffffff', 0, 0, w, 1); P.R('#d8b898', 0, 6, w, 1); P.R(OUT, 0, 7, w, 1); P.R(OUT, 0, 0, 1, h); P.R(OUT, w - 1, 0, 1, h);
      } },
      { at: [218, 7, 226, 11], deco: true, m: [0, 0, 0, 0], paint(P, w, h) {   /* the swing set */
        const q = (x0, y0, x1, y1) => { P.ln(OUT, x0, y0, x1, y1, 7); P.ln('#e8604a', x0, y0, x1, y1, 5); P.ln('#ffa890', x0 - 1, y0, x1 - 1, y1, 1); }; q(6, h - 2, 26, 8); q(46, h - 2, 26, 8); q(98, h - 2, 118, 8); q(138, h - 2, 118, 8); P.R(OUT, 22, 3, 100, 9); P.R('#e8604a', 23, 4, 98, 7); P.R('#ffa890', 23, 4, 98, 1); for (const x of [64, 79]) for (let y = 16; y < h; y += 4) { P.R('#e8f0f4', x, y, 2, 3); P.R('#7a8ab0', x, y + 3, 2, 1); }
      } },
      { at: [134, 0, 137, 3], deco: true, m: [4, 0, 4, 0], paint(P, w, h) {   /* the roof of the tower, high over the yard */
        for (const x of [0, w - 6]) { P.R(OUT, x - 1, 22, 7, h - 22); P.R('#fff0d8', x, 22, 5, h - 22); P.R('#d8b898', x + 4, 22, 1, h - 22); } P.poly(OUT, [-4, 25, w / 2, -4, w + 4, 25]); P.poly('#e8604a', [-1, 23, w / 2, -1, w + 1, 23]); P.poly('#ff9a80', [-1, 23, w / 2, -1, w / 2 - 8, 23]); P.R('#ffe03c', -4, 23, w + 8, 4); P.R('#c8702c', -4, 27, w + 8, 1);
      } }
    ]
  };
  return LOOKS;
};
