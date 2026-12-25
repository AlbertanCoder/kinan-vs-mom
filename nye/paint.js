/* PAST MOM'S BEDTIME: things to paint the last night of the year with (see looks/kit.js and looks/scenery.js; the places are in nye/look1.js to look8.js).
   window.KV_NYE.kit(K) -> N. In every function P is the brush, x the left edge or the middle as said, y the ground. Light: the moon and the lamps, from the upper left. */
window.KV_NYE = window.KV_NYE || {};
window.KV_NYE.kit = function (K) {
  'use strict';
  if (K.N) return K.N;
  const { mix, lit, fade, rnd, S, hash, mod } = K, OUT = '#140e22', PI = Math.PI, N = { OUT: OUT }; K.N = N;
  const LAMP = ['#ffb84e', '#ffdc8a', '#fff2c0', '#ff9a5a', '#ffd06a'];
  N.LAMP = LAMP;
  /* the sky of one place, from y -400 to 192: a laced fade, two kinds of stars, a dusty band of far stars. o: { stops, n: stars, low: how far down they go, band: colour, moon: [x, y, r, colour], seed, fixed(P, w) } */
  N.sky = (o) => (P, w, h) => {
    P.fadeV(0, -400, w, 592, o.stops, o.tones || 46); const r = rnd(o.seed || 11), low = o.low || 130;
    if (o.band) for (let i = 0; i < w * 1.6; i++) { const x = r(w), m = -40 - x * 0.35 + Math.sin(x / 70) * 16, y = m + (r() + r() + r() - 1.5) * 90; if (y < low) P.R(fade(o.band, 0.1 + r(0.28)), x, y, 1 + (r() > 0.8), 1); }
    for (let i = 0; i < (o.n || 0) * w / 432; i++) { const f = Math.pow(r(), 0.8), y = low - f * (low + 398), k = r(); P.R(fade(k > 0.7 ? '#ffe9c0' : k > 0.4 ? '#cfe0ff' : '#ffffff', (0.35 + r(0.6)) * Math.min(1, (low - y) / 60 + 0.15)), r(w), y, 1, 1); if (k > 0.965) { const X = r(w), Y = Math.min(low - 30, y); P.R('rgba(255,255,255,.28)', X - 2, Y, 5, 1); P.R('rgba(255,255,255,.28)', X, Y - 2, 1, 5); P.R('#ffffff', X, Y, 1, 1); } }
    if (o.moon) S.moon(P, o.moon[0] * w, o.moon[1], o.moon[2], o.moon[3]);
    if (o.fixed) o.fixed(P, w, h);
  };
  /* long flat night clouds, lit from below by a town: c [dark, light rim] */
  N.bank = (P, x, y, s, c, seed) => { const r = rnd(seed * 71 + 5); for (let i = 0; i < 7; i++) { const w = s * (0.5 + r(0.9)), X = x + r(-s, s) * 0.6, Y = y + (i - 3) * 3; P.oval(c[0], X, Y, w * 0.5, 3 + r(3)); } for (let i = 0; i < 6; i++) { const w = s * r(0.3, 0.8), X = x + r(-s, s) * 0.6; P.R(fade(c[1], 0.55), X, y + 6 + r(4), w, 1); } };
  /* a window that is lit, or dark with a sheen of sky; k: a number that picks its light and what is seen in it (a head, a plant, a lamp, half a blind) */
  N.win = (P, x, y, w, h, on, k, o) => {
    o = o || {}; const f = o.frame; if (f) P.R(f, x - 1, y - 1, w + 2, h + 2); if (!on) { P.R(o.dark || '#1a1c40', x, y, w, h); P.R(fade('#9ab8f0', 0.22), x, y, w, 1); if (w > 5) P.R(fade('#9ab8f0', 0.14), x + 1, y + 1, 2, h - 2); return; }
    const c = LAMP[mod(k, 5)]; P.R(c, x, y, w, h); P.R(lit(c, 0.45), x, y + h * 0.4, w, Math.ceil(h * 0.35)); if (w < 6 || h < 7) return; const m = mod(k * 7, 11);
    if (m < 2) { P.R(lit(c, -0.4), x, y, w, Math.round(h * 0.35)); P.R(lit(c, -0.55), x, y + Math.round(h * 0.35), w, 1); } else if (m < 4) { P.R(lit(c, -0.65), x + w * 0.5 - 1.5, y + h - 6, 4, 3); P.R(lit(c, -0.65), x + w * 0.5 - 3, y + h - 3, 7, 3); } else if (m === 5) { P.R('#4a7a52', x + 1, y + h - 5, 4, 3); P.R('#a8564a', x + 2, y + h - 2, 2, 2); } else if (m === 6) { P.R(lit(c, -0.35), x, y, 2, h); P.R(lit(c, -0.35), x + w - 2, y, 2, h); }
    if (o.cross !== false) { P.R(o.bar || '#2a2040', x + Math.floor(w / 2), y, 1, h); if (h > 10) P.R(o.bar || '#2a2040', x, y + Math.floor(h * 0.45), w, 1); }
  };
  /* a tower block of glass and stone, far or half far. x: left. o: { share: of the windows lit, ww, wh, gx, gy, roof: 'mast' | 'tank' | 'step' | 'sign', rim, seed } */
  N.tower = (P, x, y, w, h, c, o) => {
    o = o || {}; const r = rnd((o.seed || 1) * 131 + Math.round(x) * 7), t = y - h, ww = o.ww || 2, wh = o.wh || 3, gx = o.gx || 5, gy = o.gy || 6;
    P.R(c, x, t, w, h); P.R(o.rim || lit(c, 0.24), x, t, w, 1); P.R(lit(c, 0.12), x, t, 2, h); P.R(lit(c, -0.24), x + w - Math.max(2, w * 0.2), t, Math.max(2, w * 0.2), h);
    if (o.roof === 'step') { P.R(c, x + w * 0.2, t - 9, w * 0.6, 9); P.R(o.rim || lit(c, 0.24), x + w * 0.2, t - 9, w * 0.6, 1); P.R(c, x + w * 0.36, t - 17, w * 0.28, 8); P.R(lit(c, 0.2), x + w * 0.48, t - 30, 1, 13); }
    if (o.roof === 'mast') { P.R(lit(c, 0.2), x + w * 0.5, t - 20, 1, 20); P.R(lit(c, 0.1), x + w * 0.3, t - 4, w * 0.4, 4); P.R('#ff6a5a', x + w * 0.5 - 0.5, t - 21, 2, 2); }
    if (o.roof === 'tank') { P.R(lit(c, -0.3), x + w * 0.3, t - 5, 1, 5); P.R(lit(c, -0.3), x + w * 0.3 + 8, t - 5, 1, 5); P.R(lit(c, -0.1), x + w * 0.3 - 1, t - 13, 11, 8); P.poly(lit(c, -0.25), [x + w * 0.3 - 2, t - 13, x + w * 0.3 + 4.5, t - 18, x + w * 0.3 + 11, t - 13]); }
    for (let q = y - 5; q > t + 3; q -= gy) for (let p = x + 3; p + ww < x + w - 1; p += gx) { const k = r(); if (k < (o.share == null ? 0.42 : o.share)) { const a = LAMP[Math.floor(r(5))]; P.R(k < 0.08 ? '#c8e8ff' : a, p, q - wh, ww, wh); if (k < 0.2) P.R('#fff4d0', p, q - wh, ww, 1); } else P.R(lit(c, -0.28), p, q - wh, ww, wh); }
  };
  /* a whole row of them that joins up. o: { min, max, wMin, wMax, share, roofs, seed, gap } */
  N.row = (P, w, y, c, o) => { const r = rnd(o.seed || 5), R = o.roofs || ['', 'mast', 'step', 'tank', '']; for (let x = 0, i = 0; x < w - 6; i++) { let b = Math.round(r(o.wMin || 16, o.wMax || 34)); if (w - x - b < 14) b = w - x; const h = Math.round(o.min + Math.pow(r(), 1.5) * (o.max - o.min)); N.tower(P, x, y, b - (o.gap || 0), h, lit(c, r(-0.08, 0.08)), Object.assign({}, o, { seed: i + (o.seed || 1), roof: R[Math.floor(r(R.length))] })); x += b; } };
  /* water at night, y down to y + h: a laced fade, short waves, long light streaks under every lamp of cols: [[x, colour, width], ...] */
  N.sea = (P, w, y, h, stops, cols, seed) => {
    P.fadeV(0, y, w, h, stops, Math.max(6, Math.round(h / 5))); const r = rnd(seed || 21); for (const [x, c, ww] of cols || []) for (let q = 0; q < h; q += 2) { const f = q / h, a = (1 - f * 0.75) * 0.62, l = (ww || 5) * (0.55 + f * 1.1) * r(0.5, 1.2); P.R(fade(c, a), x - l / 2 + Math.sin(q * 1.3 + x) * (1 + f * 3), y + q, l, 1); }
    for (let i = 0; i < w * h / 130; i++) { const f = Math.pow(r(), 0.7), Y = y + f * h; P.R(i % 5 ? fade('#a8ccff', 0.1 + f * 0.16) : fade('#0a1236', 0.35), r(w), Y, 3 + f * r(14), 1); }
  };
  /* live: glints that come and go on the water; n of them in a strip w wide */
  N.glints = (P, x, t, w, y, h, n, c, W) => { for (let i = 0; i < n; i++) { const X = x + (i * 97 + 31) % w; if (X < -12 || X > W) continue; const a = Math.sin(t / 26 + i * 1.9); if (a < 0.1) continue; P.R(fade(i % 3 ? c : '#ffffff', a * 0.7), X + Math.sin(t / 50 + i) * 3, y + (i * 23) % h, 3 + i % 6, 1); } };
  /* people who watch the sky: from behind, in the dark, with one lit edge. n of them from x on, y: their feet; h: about how tall. o: { rim, cols, kids, wave } */
  N.crowd = (P, x, y, n, h, o) => {
    o = o || {}; const r = rnd((o.seed || 3) * 91 + Math.round(x)), C = o.cols || ['#2a2248', '#33264a', '#22284e', '#3a2844'], rim = o.rim || '#ffb86a'; let q = x;
    for (let i = 0; i < n; i++) { const k = r() < 0.25 ? 0.68 : r(0.88, 1.08), H = h * k, w = Math.max(4, H * 0.36), c = C[Math.floor(r(C.length))], hd = Math.max(2, Math.round(H * 0.13)), up = r() < 0.2;
      P.R(c, q, y - H * 0.8, w, H * 0.8); P.R(c, q - 1, y - H * 0.74, w + 2, H * 0.4); P.disc(lit(c, -0.2), q + w / 2, y - H * 0.8 - hd, hd + 0.5); P.R(fade(rim, 0.55), q - 1, y - H * 0.74, 1, H * 0.34); P.R(fade(rim, 0.55), q, y - H * 0.8, w * 0.6, 1); P.R(fade(rim, 0.6), q + w / 2 - hd, y - H * 0.8 - hd * 1.6, 1, hd);
      const m = Math.floor(r(9)); if (m === 0) { P.R('#e8485a', q + w / 2 - hd, y - H * 0.8 - hd * 2 - 2, hd * 2, 2); P.R('#ffe6e6', q + w / 2, y - H * 0.8 - hd * 2 - 4, 2, 2); } else if (m === 1) P.poly('#ffd35c', [q + w / 2 - hd, y - H * 0.8 - hd * 2, q + w / 2, y - H * 0.8 - hd * 2 - 6, q + w / 2 + hd, y - H * 0.8 - hd * 2]); else if (m === 2) { P.R(c, q + w, y - H * 1.12, 2, H * 0.5); P.R('#fff3b0', q + w, y - H * 1.12 - 4, 1, 4); P.glow('#ffd86a', q + w, y - H * 1.12 - 4, 7, 0.8); }
      if (up) { P.R(c, q - 2, y - H * 1.05, 2, H * 0.36); P.R(c, q + w, y - H * 1.05, 2, H * 0.36); } q += w + 1 + r(5); }
    return q;
  };
  /* a street lamp with its pool of light; y: its foot */
  N.lamp = (P, x, y, h, c, o) => { o = o || {}; const m = o.m || '#231c3c'; P.R(OUT, x - 1, y - h, 3, h); P.R(lit(m, 0.25), x - 1, y - h, 1, h); P.R(m, x - 3, y - 4, 7, 4); P.R(m, x - 2, y - h * 0.62, 5, 1); if (o.arm) { P.R(m, x, y - h, o.arm, 2); x += o.arm; } P.R(OUT, x - 4, y - h - 9, 9, 10); P.R(c || '#ffd98a', x - 3, y - h - 8, 7, 7); P.R('#fff8e0', x - 1, y - h - 7, 3, 5); P.R(m, x - 5, y - h - 10, 11, 2); P.R(m, x - 1, y - h - 12, 3, 2); P.glow(c || '#ffc46a', x, y - h - 4, o.r || 30, 0.55); if (!o.arm) P.glow(c || '#ffc46a', x, y, (o.r || 30) * 0.8, 0.28, 6); };
  /* live: bulbs of a hanging string that twinkle. pts from N.string */
  N.string = (P, x0, y0, x1, y1, sag, cols, o) => { o = o || {}; const at = []; P.hang(o.wire || '#1c1630', x0, y0, x1, y1, sag, o.step || 10, (x, y, k) => { const c = cols[k % cols.length]; P.glow(c, x, y + 2, 6, 0.5); P.R(lit(c, -0.2), x - 1, y + 1, 3, 4); P.R(c, x - 1, y + 1, 2, 3); P.R('#ffffff', x - 1, y + 1, 1, 1); at.push([x, y]); }); return at; };
  /* round paper lanterns */
  N.lantern = (P, x, y, r, c) => { P.glow(lit(c, 0.2), x, y, r * 4, 0.45); P.R(OUT, x, y - r - 5, 1, 4); P.oval(OUT, x, y, r + 1, r * 0.92 + 1); P.oval(c, x, y, r, r * 0.92); P.oval(lit(c, 0.35), x - r * 0.15, y - r * 0.05, r * 0.62, r * 0.7); P.oval('#fff0b8', x - r * 0.15, y, r * 0.28, r * 0.42); for (const q of [-0.45, 0.1, 0.6]) P.R(fade(OUT, 0.25), x - r * 0.9, y + q * r, r * 1.8, 1); P.R('#d8a03c', x - r * 0.45, y - r * 0.95 - 1, r * 0.9, 2); P.R('#d8a03c', x - r * 0.45, y + r * 0.9, r * 0.9, 2); P.R('#e8b84c', x, y + r * 0.9 + 2, 1, r * 0.8); };
  /* a sign of light: letters in a dark box with a glowing edge. Gives its width back */
  N.neon = (P, x, y, s, c, o) => { o = o || {}; const k = o.k || 1, w = String(s).length * 6 * k + 8, h = 7 * k + 8; P.glow(c, x + w / 2, y + h / 2, w * 0.7, 0.32); P.R(OUT, x - 1, y - 1, w + 2, h + 2); P.R(o.back || mix(c, '#0c0a24', 0.86), x, y, w, h); P.R(c, x + 1, y + 1, w - 2, 1); P.R(c, x + 1, y + h - 2, w - 2, 1); P.R(c, x + 1, y + 1, 1, h - 2); P.R(c, x + w - 2, y + 1, 1, h - 2); P.big(s, x + 4 + k, y + 4 + k, fade(c, 0.35), k); P.big(s, x + 4, y + 4, o.c || lit(c, 0.55), k); return w; };
  /* a painted wooden board with words on two posts, or without */
  N.board = (P, x, y, s, c, o) => { o = o || {}; const w = String(s).length * 4 + 7; if (o.post) for (const q of [3, w - 5]) { P.R(OUT, x + q - 1, y + 10, 4, o.post); P.R(o.wood || '#6a4a3a', x + q, y + 10, 2, o.post); } P.box(c || '#e8d8b0', x, y, w, 11, OUT); P.text(s, x + 4, y + 3, o.ink || '#2a1c34'); return w; };
  return N;
};
