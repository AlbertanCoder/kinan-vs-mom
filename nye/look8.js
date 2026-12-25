/* PAST MOM'S BEDTIME, level 8, the secret one, Laggy's room: the wall of clocks, his desk, and the works of the biggest clock behind an open window (how: looks/kit.js; what with: nye/paint.js) */
window.KV_NYE = window.KV_NYE || {};
window.KV_NYE.ny8 = function (K, G) {
  'use strict';
  const { lit, fade, rnd, S, hash, mod } = K, N = window.KV_NYE.kit(K), OUT = N.OUT, PI = Math.PI;
  const MINT = '#4dffa0', C6 = ['#e8566a', '#e8b03c', '#5aa8d8', '#5ab88a', '#c87ab0', '#e08a4a'];

  /* ============ what his room is made of ============ */
  /* the wall: striped paper with little hourglasses, a rail, boards below, a moulding under the ceiling */
  const wall = (P, w, c, wood, top) => {
    P.fadeV(0, top, w, 192 - top, [lit(c, -0.32), c, lit(c, -0.14)], 16); const r = rnd(9);
    for (let x = 0; x < w; x += 20) { P.R(fade('#0a1420', 0.13), x, top, 10, 150 - top); for (let y = top + 24; y < 138; y += 24) { const X = x + 5 + (((y - top) / 24) % 2) * 10, d = lit(c, 0.17); P.R(d, X - 3, y - 4, 7, 1); P.R(d, X - 2, y - 3, 5, 1); P.R(d, X - 1, y - 2, 3, 1); P.R(d, X, y - 1, 1, 2); P.R(d, X - 1, y + 1, 3, 1); P.R(d, X - 2, y + 2, 5, 1); P.R(d, X - 3, y + 3, 7, 1); } }
    P.R(OUT, 0, 148, w, 45); P.R(wood, 0, 150, w, 42); P.R(lit(wood, 0.4), 0, 149, w, 1); P.R(lit(wood, 0.16), 0, 150, w, 3); P.R(lit(wood, -0.35), 0, 153, w, 1); for (let x = 0; x < w; x += 20) { P.R(lit(wood, -0.4), x, 154, 1, 32); P.R(lit(wood, 0.14), x + 1, 154, 1, 32); P.R(lit(wood, -0.2), x + 5, 159, 11, 21); P.R(lit(wood, 0.1), x + 5, 180, 11, 1); P.R(lit(wood, -0.38), x + 5, 158, 11, 1); } P.R(lit(wood, -0.3), 0, 185, w, 8); P.R(lit(wood, 0.12), 0, 185, w, 1);
    for (let i = 0; i < w / 5; i++) P.R(fade(i % 2 ? '#ffffff' : '#0a1420', 0.045), r(w), top + r(148 - top), 2 + r(8), 1);
    S.crown(P, w, top, lit(c, -0.6), lit(wood, 0.1));
  };
  /* a clock that shows its own idea of the time: 'round', 'wood' (a tall case), 'bird', 'bell'. m: minutes */
  const hands = (P, x, y, r, m, c) => { const a = m / 60 * 2 * PI - PI / 2, b = m / 720 * 2 * PI - PI / 2; P.ln(c, x, y, x + Math.cos(a) * r * 0.78, y + Math.sin(a) * r * 0.78, 1); P.ln(c, x, y, x + Math.cos(b) * r * 0.5, y + Math.sin(b) * r * 0.5, 2); P.R('#e8485a', x - 1, y - 1, 2, 2); };
  const clock = (P, x, y, r, c, m, o) => {
    o = o || {}; P.oval('rgba(6,10,24,.35)', x + 3, y + 4, r + 2, r + 2); P.disc(OUT, x, y, r + 2); P.disc(c, x, y, r + 1); P.disc(lit(c, 0.4), x - 0.7, y - 0.7, r - 0.6); P.disc(lit(c, -0.35), x + 0.4, y + 0.4, r - 0.8); P.disc(o.face || '#efe6d2', x, y, r - 2); P.disc(lit(o.face || '#efe6d2', 0.4), x - r * 0.2, y - r * 0.2, r * 0.55);
    for (let i = 0; i < 12; i++) { const a = i / 12 * 2 * PI, q = r - 4; P.R(i % 3 ? '#a08a9a' : '#4a3a5a', x + Math.cos(a) * q, y + Math.sin(a) * q, i % 3 ? 1 : 2, i % 3 ? 1 : 2); } hands(P, x, y, r - 3, m, '#2a2040');
    if (o.bells) { for (const d of [-1, 1]) { P.oval(OUT, x + d * r * 0.6, y - r - 1, r * 0.42 + 1, r * 0.3 + 1); P.oval(c, x + d * r * 0.6, y - r - 1, r * 0.42, r * 0.3); P.R(lit(c, 0.5), x + d * r * 0.6 - 2, y - r - 2, 3, 1); P.ln(OUT, x + d * r * 0.6, y + r * 0.8, x + d * r * 0.85, y + r + 3, 2); } P.R(OUT, x - 1, y - r - 5, 3, 4); }
  };
  const tallClock = (P, x, y, m) => {
    const c = '#7a4c3c', h = 124; P.R('rgba(6,10,24,.35)', x + 4, y - h + 8, 34, h - 8); P.box(c, x, y - h, 34, h, OUT); P.poly(OUT, [x - 5, y - h, x + 17, y - h - 17, x + 39, y - h]); P.poly(lit(c, 0.16), [x - 2, y - h, x + 17, y - h - 14, x + 36, y - h]); P.disc('#e8b84c', x + 17, y - h - 6, 3); P.box(lit(c, 0.12), x - 3, y - 15, 40, 15, OUT); clock(P, x + 17, y - h + 19, 13, '#c89a4a', m);
    P.R(OUT, x + 7, y - h + 40, 20, 62); P.fadeV(x + 8, y - h + 41, 18, 60, ['#2a2040', '#4a3a5a'], 5); P.R(fade('#cfe0ff', 0.16), x + 9, y - h + 42, 3, 56);
  };
  const birdHouse = (P, x, y, m) => { const c = '#8a5a3c'; P.R('rgba(6,10,24,.3)', x + 4, y + 8, 38, 40); P.box(c, x + 3, y + 10, 32, 34, OUT); for (let q = 0; q < 34; q += 6) P.R(lit(c, -0.2), x + 3, y + 10 + q, 32, 1); P.poly(OUT, [x - 5, y + 14, x + 19, y - 9, x + 43, y + 14, x + 38, y + 17, x + 19, y, x, y + 17]); P.poly('#4a8a5a', [x - 3, y + 14, x + 19, y - 7, x + 41, y + 14, x + 38, y + 15, x + 19, y - 2, x, y + 15]); P.box('#5a3a34', x + 14, y + 3, 10, 9, OUT); clock(P, x + 19, y + 28, 10, '#e8c87a', m); for (const q of [10, 27]) { P.R('#c8a86a', x + q, y + 45, 1, 20 + q % 7); P.oval(OUT, x + q, y + 69 + q % 7, 3, 6); P.oval('#a8703c', x + q, y + 69 + q % 7, 2, 5); } };
  const note = (P, x, y, s, c) => { const w = String(s).length * 4 + 6; P.R('rgba(6,10,24,.3)', x + 2, y + 2, w, 13); P.R(c || '#ffe88a', x, y, w, 13); P.R(lit(c || '#ffe88a', -0.2), x, y + 11, w, 2); P.text(s, x + 3, y + 4, '#3a2a4a'); P.disc('#e8485a', x + w / 2, y, 1.6); };
  const frame = (P, x, y, w, h, c, f) => { P.R('rgba(6,10,24,.35)', x + 3, y + 4, w, h); P.box('#c89a4a', x, y, w, h, OUT); P.R(OUT, x + 3, y + 3, w - 6, h - 6); P.clip(x + 4, y + 4, w - 8, h - 8, () => { P.R(c, x + 4, y + 4, w - 8, h - 8); f(); }); };
  /* himself, small: green, one great eye, a cape; e: the eye is shut */
  const laggy = (P, x, y, e) => { P.poly('#b84a5a', [x - 7, y, x, y - 13, x + 7, y]); P.R(OUT, x - 5, y - 13, 10, 13); P.R('#5ab88a', x - 4, y - 12, 8, 12); P.disc(OUT, x, y - 18, 7.4); P.disc('#5ab88a', x, y - 18, 6.4); P.disc('#8ae0b0', x - 2, y - 20, 3); if (e) P.R('#1b3a34', x - 3, y - 18, 7, 1); else { P.disc('#ffffff', x, y - 18, 3); P.R('#1b1220', x, y - 19, 2, 3); } P.R('#5ab88a', x - 1, y - 28, 1, 4); P.R('#ffe27a', x - 2, y - 30, 3, 3); };

  /* ============ 1: the wall of clocks ============ */
  const TALL = 330, clocks = (P, w) => {
    wall(P, w, '#2c6660', '#54406a', -74);
    const L = [[44, 40, 24, '#c8584a', 47], [104, 86, 14, '#5aa8d8', 333], [98, 24, 11, '#e8b03c', 610], [156, 48, 18, '#c87ab0', 190], [206, 100, 12, '#5ab88a', 91], [244, 34, 21, '#d8a03c', 402], [300, 84, 15, '#e08a4a', 555], [296, 18, 10, '#8a7ad8', 20], [414, 60, 20, '#5aa8d8', 280], [470, 28, 13, '#c8584a', 700], [474, 100, 11, '#e8b03c', 115], [600, 50, 25, '#5ab88a', 641], [662, 98, 13, '#c87ab0', 60], [652, 26, 10, '#e08a4a', 355], [724, 58, 17, '#d8a03c', 480], [780, 104, 12, '#5aa8d8', 222], [832, 66, 17, '#8a7ad8', 505]];
    for (const [x, y, r, c, m] of L) clock(P, x, y, r, c, m, { bells: r === 14 || r === 15 }); tallClock(P, TALL, 184, 171); birdHouse(P, 524, 40, 385); birdHouse(P, 170, 78, 95);
    note(P, 60, 118, 'LATE'); note(P, 142, 20, '2 LATE', '#8ad8ff'); note(P, 384, 104, 'SO LATE', '#ff9ab8'); note(P, 560, 120, 'EARLY? NEVER.', '#a8f0c0'); note(P, 690, 124, '4 SECONDS!'); N.board(P, 690, 17, 'ALL OF THEM ARE RIGHT. SOMEWHERE.', '#e8d8b0');
    P.glow('#7bffc0', 420, 60, 170, 0.12); P.glow('#ffcf8a', 120, 60, 150, 0.16); P.glow('#ffcf8a', 660, 60, 150, 0.14);
  };
  const clocksLive = (P, x, t, W) => {   /* the long pendulum in the tall case, and the bird that comes out late */
    const X = x + TALL + 17; if (X > -30 && X < W + 30) { const d = Math.round(Math.sin(t / 30) * 5); P.ln('#d8b06a', X, 101, X + d, 146, 1); P.R(OUT, X + d - 4, 144, 9, 9); P.R('#e8b84c', X + d - 3, 145, 7, 7); P.R('#fff0b0', X + d - 2, 146, 2, 2); }
    for (const [a, y, k] of [[524, 40, 0], [170, 78, 240]]) { const q = x + a + 19; if (q < -30 || q > W + 30) continue; const u = (t + k) % 480; if (u < 90) { const l = Math.min(9, u / 3, (90 - u) / 3); P.R('#c8a86a', q - 1, y + 9, 3, 1); P.R(OUT, q - 4, y + 3 + l * 0.4, 9, 8); P.R('#ffd35c', q - 3, y + 4 + l * 0.4, 7, 6); P.R('#ff8a3a', q - 6, y + 6 + l * 0.4, 3, 2); P.R(OUT, q - 1, y + 5 + l * 0.4, 1, 1); } }
  };
  const bedSide = (P, w) => {
    P.R('#2a2240', 0, 184, w, 10); P.R('#54447a', 0, 184, w, 1); for (let x = 0; x < w; x += 26) P.R('#1e1834', x, 186, 13, 1);
    /* the bed, still made from the wrong end; under it everything he meant to put away */
    const b = 60, q = '#38785e'; P.box('#5a3e52', b, 132, 9, 54, OUT); P.disc('#7a566a', b + 4, 131, 4); P.box('#5a3e52', b + 150, 146, 9, 40, OUT); P.disc('#7a566a', b + 154, 145, 4); P.box('#5a3e52', b + 9, 166, 141, 8, OUT); P.R('#120e22', b + 9, 175, 141, 10); P.R(OUT, b + 9, 151, 141, 16); P.R('#a8b8b4', b + 10, 152, 34, 13); P.R('#c4d2cc', b + 11, 152, 32, 3); P.R(q, b + 44, 150, 106, 17); P.R(lit(q, 0.28), b + 44, 150, 106, 2); for (let i = 0; i < 7; i++) P.star('#7ac0a0', b + 54 + i * 14, 159 + (i % 2) * 2, 2); for (let i = 0; i < 9; i++) P.R(lit(q, -0.2), b + 48 + i * 12, 165, 6, 3);
    for (const [x, c] of [[24, 1], [40, 0], [66, 4], [98, 2], [122, 5]]) { P.R(lit(C6[c], -0.4), b + x, 180, 13, 4); P.R(lit(C6[c], -0.25), b + x + 8, 176, 5, 6); }
    /* a chest of drawers that won't shut, a rocket lamp, a heap of alarm clocks */
    const d = 330; P.box('#4a4272', d, 138, 70, 48, OUT); for (let i = 0; i < 3; i++) { const o = i === 1 ? 5 : 0; P.box('#5a5088', d + 4 - o, 142 + i * 14, 62, 12, OUT); P.R('#c8a04a', d + 30 - o, 147 + i * 14, 9, 2); if (o) { P.R(lit(C6[0], -0.25), d + 8, 139 + i * 14, 14, 5); P.R(lit(C6[2], -0.25), d + 28, 140 + i * 14, 18, 4); P.R(lit(C6[1], -0.25), d + 22, 150 + i * 14, 5, 9); } }
    P.poly(OUT, [d + 14, 138, d + 14, 118, d + 21, 106, d + 28, 118, d + 28, 138]); P.poly('#b85a6a', [d + 15, 137, d + 15, 118, d + 21, 108, d + 27, 118, d + 27, 137]); P.disc('#ffe0a0', d + 21, 123, 3); P.poly('#7a3a4a', [d + 10, 138, d + 15, 128, d + 15, 138]); P.poly('#7a3a4a', [d + 32, 138, d + 27, 128, d + 27, 138]); P.glow('#ffcf8a', d + 21, 123, 34, 0.5); clock(P, d + 54, 128, 8, '#5a8ab0', 402, { bells: true, face: '#b8b4c0' });
    for (const [x, y, r, c, m] of [[470, 176, 9, '#8a4a52', 30], [490, 175, 10, '#8a7038', 200], [511, 177, 8, '#40708a', 320], [480, 159, 8, '#4a7a60', 95], [500, 158, 8, '#7a5080', 610]]) clock(P, x, y, r, c, m, { bells: true, face: '#a8a4b4' });
    /* a big box, and what is in it */
    P.box('#6a5042', 590, 152, 58, 34, OUT); P.poly('#7e6250', [590, 152, 580, 143, 606, 143, 612, 152]); P.poly('#7e6250', [648, 152, 660, 144, 632, 144, 626, 152]); P.text('THINGS I', 602, 162, '#d8c0a0'); P.text('MISSED', 606, 170, '#d8c0a0'); P.poly('#b85a6a', [614, 152, 622, 128, 630, 152]); P.star('#e8c86a', 622, 127, 2); P.ln('#7ac0a0', 604, 152, 599, 134, 2); P.oval('#5a8ab0', 641, 143, 5, 7);
    S.shelfHigh(P, 700, 150, 120, ['book', 'ball', 'plant'], { c: '#4a3a5e', cols: ['#7a4250', '#3f5a80', '#8a6a3a', '#3f6e58', '#64487a', '#8a8490'] }); P.R('rgba(20,14,40,.25)', 700, 128, 120, 22);
  };

  /* ============ 2: his desk ============ */
  const DESK = 250, study = (P, w) => {
    wall(P, w, '#4a3a78', '#3a5868', -74);
    S.shelfHigh(P, 20, 46, 150, ['book', 'jug', 'book', 'bear', 'cup'], { c: '#7a5a4a' }); S.shelfHigh(P, 34, 92, 110, ['boat', 'book', 'plant', 'box'], { c: '#7a5a4a' });
    /* the great board: where did the minute go? */
    const b = DESK - 30; P.box('#7a5a3e', b, 14, 200, 74, OUT); P.R('#b88a5c', b + 4, 18, 192, 66); const r = rnd(4); for (let i = 0; i < 260; i++) P.R(i % 2 ? '#a87a4e' : '#c89a6a', b + 4 + r(190), 18 + r(65), 2, 1);
    const pins = [[16, 34], [52, 60], [92, 36], [136, 62], [176, 34]]; const card = (i, w2, h, c) => { const [x, y] = pins[i]; P.R('rgba(40,20,20,.3)', b + x - w2 / 2 + 2, y + 2, w2, h); P.R(c, b + x - w2 / 2, y, w2, h); };
    card(0, 24, 20, '#efe6d2'); clock(P, b + 16, 45, 7, '#c8584a', 0); card(1, 30, 18, '#ffe88a'); P.text('11:59', b + 42, 66, '#3a2a4a'); card(2, 34, 24, '#d8f0ff'); P.disc('#e8c3a0', b + 92, 50, 5); P.R('#5a3a2c', b + 87, 44, 11, 3); P.R('#e8485a', b + 86, 55, 13, 4); P.big('?', b + 101, 46, '#e8485a'); card(3, 34, 18, '#ff9ab8'); P.text('WHO HAS', b + 122, 65, '#3a2a4a'); P.text('MY HAT?', b + 122, 72, '#3a2a4a'); card(4, 28, 20, '#a8f0c0'); laggy(P, b + 176, 53, false);
    for (let i = 0; i < 4; i++) P.ln('#e8485a', b + pins[i][0], pins[i][1], b + pins[i + 1][0], pins[i + 1][1], 1); for (const [x, y] of pins) { P.disc(OUT, b + x, y, 2.4); P.disc('#ffd35c', b + x, y, 1.6); } N.board(P, b + 48, 19, 'WHERE DID THE MINUTE GO?', '#fff0d0', { ink: '#a8324a' });
    /* posters, and a calendar he never turned over */
    frame(P, 460, 10, 62, 82, '#1c2a5a', () => { S.stars(P, 460, 10, 62, 70, 30, 6); P.disc('#e8b84c', 508, 28, 7); P.disc('#fff0b0', 506, 26, 3); laggy(P, 486, 70, false); P.R('#2a3f7a', 460, 70, 62, 24); P.text('BACK IN', 478, 73, '#ffe88a'); P.text('5 MINUTES', 474, 81, '#ffe88a'); });
    P.R('rgba(6,10,24,.3)', 546, 34, 44, 54); P.box('#efe6d2', 543, 30, 44, 54, OUT); P.R('#c8465a', 543, 30, 44, 13); P.text('MARCH?', 554, 34, '#ffffff'); for (let i = 0; i < 28; i++) { P.R('#cbbfae', 547 + (i % 7) * 5, 48 + Math.floor(i / 7) * 8, 4, 6); if (hash(i, 1) % 3 === 0) { P.ln('#c8465a', 547 + (i % 7) * 5, 48 + Math.floor(i / 7) * 8, 550 + (i % 7) * 5, 53 + Math.floor(i / 7) * 8, 1); } }
    clock(P, 660, 44, 27, '#d8a03c', 235); note(P, 640, 82, 'NOT THIS ONE', '#8ad8ff'); clock(P, 730, 74, 15, '#5ab88a', 510, { bells: true }); S.shelfHigh(P, 768, 60, 100, ['jug', 'book', 'ball', 'book'], { c: '#7a5a4a' }); note(P, 790, 90, 'TIDY UP (1998)');
    P.glow('#ffcf8a', b + 100, 50, 170, 0.2);
  };
  const desk = (P, w) => {
    P.R('#241d3a', 0, 184, w, 10); P.R('#4a3e6a', 0, 184, w, 1);
    const t = (x, l) => { P.box('#5a4668', x, 146, l, 8, OUT); P.R('#7a6288', x, 146, l, 1); for (const q of [6, l - 14]) { P.box('#483858', x + q, 154, 8, 32, OUT); } };
    const x = 150; t(x, 250); P.box('#4a3c5e', x + 160, 155, 76, 30, OUT); for (let i = 0; i < 2; i++) { P.box('#584870', x + 164, 158 + i * 13, 68, 11, OUT); P.R('#b8904a', x + 192, 162 + i * 13, 11, 2); }
    /* the machine that is nearly ready. The screen is drawn by live() */
    P.box('#7e88a0', x + 22, 92, 92, 52, OUT); P.R('#a0aac0', x + 22, 92, 92, 2); P.R(OUT, x + 28, 97, 80, 39); P.R('#0a2a24', x + 29, 98, 78, 37); P.R('#5a6480', x + 40, 139, 56, 2); P.box('#7e88a0', x + 50, 143, 36, 4, OUT); P.R('#66708a', x + 24, 137, 6, 4); P.R(MINT, x + 103, 139, 3, 2); P.glow('#4dffa0', x + 68, 116, 74, 0.22); P.box('#6a7490', x + 30, 148, 70, 4); for (let i = 0; i < 16; i++) P.R('#98a4bc', x + 32 + i * 4, 149, 3, 1);
    for (let i = 0; i < 6; i++) { P.R(OUT, x + 126 - (i % 2), 141 - i * 4, 30, 5); P.R(['#a8b0a8', '#8a94a8', '#a89a8a'][i % 3], x + 127 - (i % 2), 142 - i * 4, 28, 3); } note(P, x + 125, 108, 'URGENT', '#c8b86a'); P.box('#8a4a5c', x + 170, 132, 11, 14, OUT); P.R('#8a4a5c', x + 181, 135, 3, 6);
    P.R(OUT, x + 206, 112, 3, 34); P.ln(OUT, x + 207, 113, x + 190, 102, 3); P.poly(OUT, [x + 176, 110, x + 190, 96, x + 198, 104, x + 190, 114]); P.poly('#3f8a7a', [x + 178, 109, x + 190, 98, x + 196, 104, x + 189, 112]); P.glow('#ffd890', x + 182, 118, 46, 0.55); P.R('#6a5a80', x + 196, 143, 24, 3);
    /* a swivel chair with a cape on it, a bin of paper balls, a fish that waits too */
    const c = 440; P.R(OUT, c + 14, 164, 5, 18); P.box('#3f7060', c, 156, 34, 9, OUT); P.box('#3f7060', c + 27, 120, 10, 38, OUT); P.poly('#8a3a4e', [c + 26, 119, c + 41, 119, c + 45, 170, c + 24, 160]); P.R('#b05a68', c + 26, 119, 15, 2); for (const q of [2, 16, 30]) P.disc(OUT, c + q, 183, 3);
    P.poly(OUT, [519, 160, 547, 160, 543, 186, 523, 186]); P.poly('#4a5a78', [521, 161, 545, 161, 541, 185, 525, 185]); for (const [a, b] of [[524, 157], [533, 154], [541, 158], [510, 182], [553, 181], [562, 183]]) { P.disc(OUT, a, b, 4); P.disc('#a8a4b0', a, b, 3); }
    t(610, 120); P.oval(OUT, 650, 130, 19, 17); P.oval('#2c6a8a', 650, 130, 17, 15); P.R('#9ad0e0', 636, 120, 28, 1); P.R(OUT, 638, 112, 24, 3); P.R('#4a8a6a', 641, 132, 2, 12); P.R('#4a8a6a', 645, 136, 2, 8); P.oval('#e8904a', 654, 130, 5, 3); P.poly('#e8904a', [659, 130, 664, 126, 664, 134]); P.R(OUT, 651, 129, 1, 1); note(P, 676, 128, 'FED: SOON', '#a8c8a0');
  };
  const deskLive = (P, x, t, W, lite) => {
    G.vader(x + 560, 200, 1.05); const X = x + 150 + 29; if (X > W || X < -80) return; const u = t % 1500, p = Math.min(0.99, 1 - Math.pow(1 - Math.min(1, u / 1300), 3)), n = u > 1400 ? 1 : 2; P.text(n === 1 ? 'OOPS. AGAIN.' : 'LOADING' + '...'.slice(0, Math.floor(t / 30) % 4), X + 16, 106, MINT); P.R('#1c5a44', X + 10, 116, 58, 7); P.R(MINT, X + 11, 117, Math.round(56 * p), 5); P.R('#c8ffe0', X + 11, 117, Math.round(56 * p), 1); P.text(Math.floor(p * 100) + '%'.replace('%', ' OF 100'), X + 17, 126, '#2fa878'); if (!lite) P.R('rgba(180,255,220,.10)', X, 98 + (t >> 2) % 36, 78, 1);
  };

  /* ============ 3: the works of the biggest clock ============ */
  /* a brass wheel, painted dot by dot in 12 positions, so it turns without a blurred edge */
  const wheel = (R, n, c, spokes) => {
    const s = Math.ceil(R * 2 + 14), F = [], T = [-0.62, -0.38, -0.12, 0.12, 0.42].map((q) => lit(c, q));
    for (let k = 0; k < 12; k++) { const o = document.createElement('canvas'); o.width = o.height = s; const g = o.getContext('2d'), rot = k / 12 * (2 * PI / n), m = s / 2;
      for (let y = 0; y < s; y++) { let run = -1, from = 0; for (let x = 0; x <= s; x++) { const X = x + 0.5 - m, Y = y + 0.5 - m, r = Math.sqrt(X * X + Y * Y), a = Math.atan2(Y, X), sl = (-X - Y) / (r || 1), th = mod((a - rot) / (2 * PI) * n, 1), RR = R + (th > 0.25 && th < 0.75 ? 5 : 0); let q = -1;
        if (x < s && r <= RR + 1) { q = 0; if (r <= RR) { q = 2 + (sl > 0.55 ? 1 : sl < -0.55 ? -1 : 0); if (r > R - 2 && r <= R - 1) q = sl > 0 ? 4 : 1; if (r < R * 0.72 && r > R * 0.24) { const p = mod((a - rot) / (2 * PI) * spokes, 1), e = Math.abs(p - 0.5) * 2 * PI / spokes * r; q = Math.abs(e) > 3.4 ? -1 : Math.abs(e) > 2.4 ? 0 : 2; } if (Math.abs(r - R * 0.72) < 1 || Math.abs(r - R * 0.24) < 1) q = 0; if (r < R * 0.24 - 1) q = r < R * 0.09 ? 0 : sl > 0.3 ? 4 : 3; } }
        if (q !== run) { if (run >= 0) { g.fillStyle = T[run]; g.fillRect(from, y, x - from, 1); } run = q; from = x; } } }
      F.push(o); }
    return F;
  };
  let W1 = null; const turn = (P, F, x, y, t, d, W) => { const s = F[0].width; if (x + s / 2 < 0 || x - s / 2 > W) return; P.g.drawImage(F[mod(Math.floor(t / 7) * d, 12)], Math.round(x - s / 2), Math.round(y - s / 2)); };
  const WIN = 262, shaftRoom = (P, w) => {
    wall(P, w, '#1f5a5c', '#5a4636', -74); for (let y = -60; y < 148; y += 12) for (let x = (y / 12 % 2) * 12; x < w; x += 24) { P.R('rgba(8,24,30,.24)', x, y, 24, 1); P.R('rgba(8,24,30,.24)', x, y, 1, 12); if (hash(x, y) % 7 === 0) P.R('rgba(180,240,220,.06)', x + 1, y + 1, 22, 10); }
    /* the window, wide open: the last night of the year */
    const x = WIN, a = 150, h = 120, y = 18; P.R(OUT, x - 8, y - 8, a + 16, h + 20); P.R('#c8b49a', x - 6, y - 6, a + 12, h + 12); P.R('#efe0c4', x - 6, y - 6, a + 12, 2); P.R('#efe0c4', x - 6, y - 6, 2, h + 12); P.R('#94806e', x + a + 4, y - 6, 2, h + 12);
    P.clip(x, y, a, h, () => { P.fadeV(x, y, a, h, ['#060a2a', '#141f5c', '#3a3a8a', '#8a5a9a'], 14); S.stars(P, x, y, a, 70, 60, 8); S.moon(P, x + 122, y + 22, 9); N.bank(P, x + 50, y + 62, 40, ['#2c2f74', '#a88ac8'], 3); const r = rnd(12); for (let q = 0; q < a;) { const b = 9 + Math.floor(r(12)), H = 14 + r(34); N.tower(P, x + q, y + h, b, H, '#22245a', { seed: q + 1, share: 0.45, gx: 4, gy: 5, wh: 2 }); q += b; } });
    P.R('#e4d2b4', x + a / 2 - 2, y, 4, h); P.R('#94806e', x + a / 2 + 1, y, 1, h); P.R('#e4d2b4', x, y + 50, a, 3); P.box('#c8b49a', x - 14, y + h + 4, a + 28, 7, OUT); P.glow('#8a9aff', x + a / 2, y + 60, 130, 0.22);
    const cur = (X, d) => { for (let q = 0; q < 26; q++) { const l = 128 + Math.sin(q / 3) * 2, c = ['#5a2f5e', '#7a4274', '#96588a', '#7a4274'][Math.floor(q / 2.5) % 4]; P.R(c, X + q * d, 10, 1, l - q * 0.8); } }; cur(x - 26, 1); cur(x + a + 25, -1); P.R(OUT, x - 32, 6, a + 64, 5); P.R('#d8a848', x - 31, 7, a + 62, 3); P.disc('#e8c06a', x - 33, 8, 4); P.disc('#e8c06a', x + a + 33, 8, 4);
    /* pipes and dials on both sides, and the one bell that never rings on time */
    for (const [X, H] of [[60, 150], [84, 96], [560, 150], [590, 120], [700, 150]]) { P.R(OUT, X - 1, -58, 10, H + 58); P.R('#a8643c', X, -58, 8, H + 58); P.R('#d8945c', X + 1, -58, 2, H + 58); P.R('#74402c', X + 6, -58, 2, H + 58); for (let q = -40; q < H - 8; q += 38) { P.R(OUT, X - 3, q, 14, 7); P.R('#c07a4a', X - 2, q + 1, 12, 5); P.R('#f0b070', X - 2, q + 1, 12, 1); } }
    clock(P, 124, 56, 22, '#d8a03c', 716); note(P, 96, 88, '4 SECONDS TO GO'); clock(P, 500, 40, 14, '#c8584a', 719); clock(P, 646, 66, 20, '#d8a03c', 717); N.board(P, 478, 92, 'MIDNIGHT: LATER', '#e8d8b0'); clock(P, 776, 50, 24, '#5ab88a', 718); note(P, 748, 86, 'TICK. WAIT. TOCK.', '#a8f0c0');
  };
  /* the fireworks far outside the window: slow, small, and one of them is always late */
  const shaftLive = (P, x, t, W, lite) => {
    if (x + WIN > W || x + WIN + 150 < 0) return; const C = [['#ff8ab0', '#ffd0e0'], ['#ffd86a', '#fff4c0'], ['#8ad0ff', '#e0f4ff'], ['#4dffa0', '#d0ffe4']]; for (let j = 0; j < 4; j++) { const T0 = 360, u = mod(t - j * 70 - (j === 3 ? 40 : 0), T0) / 150, X = x + WIN + 26 + j * 32, Y = 46 + (j % 2) * 20; if (u > 1) continue; if (u < 0.2) { P.R('#ffe8b0', X, 110 - (110 - Y) * u * 5, 1, 4); continue; } const v = (u - 0.2) / 0.8, R = 17 * (1 - Math.pow(1 - v, 3)), n = lite ? 8 : 14; for (let a = 0; a < n; a++) for (const q of [1, 0.55]) { const A = a / n * 2 * PI, px = X + Math.cos(A) * R * q, py = Y + Math.sin(A) * R * q + v * v * 7; if (px > x + WIN + 1 && px < x + WIN + 148 && py < 118) P.R(fade(C[j][q === 1 ? 0 : 1], Math.max(0, 1 - v * v)), px, py, q === 1 ? 2 : 1, q === 1 ? 2 : 1); } } P.R('#e4d2b4', x + WIN + 73, 18, 4, 120); P.R('#e4d2b4', x + WIN, 68, 150, 3);
  };
  const works = (P, w) => { if (!W1) W1 = [wheel(43, 16, '#a87c38', 4), wheel(25, 8, '#8a4a3c', 4), wheel(20, 8, '#4a8070', 4)];
    P.R('#1a2430', 0, 180, w, 14); P.R('#6a5236', 0, 180, w, 2); P.R('#3a2e2c', 0, 182, w, 4); for (let x = 0; x < w; x += 16) P.R('#8a6a40', x + 7, 183, 2, 2);
    for (let i = 0; i < 3; i++) { const x = i * 300; P.box('#4a3a34', x + 24, 128, 12, 54, OUT); P.box('#4a3a34', x + 92, 160, 10, 22, OUT); P.R('#6a5248', x + 25, 128, 2, 54); P.R(OUT, x + 184, 10, 34, 5); P.R('#8a6a40', x + 185, 11, 32, 2); } };
  const worksLive = (P, x, t, W) => { if (!W1) return; for (let i = 0; i < 3; i++) { const X = x + i * 300, d = i % 2 ? -1 : 1; turn(P, W1[0], X + 30, 138, t, d, W); turn(P, W1[1], X + 98, 165, t, -d, W); turn(P, W1[2], X + 4, 74, t, -d, W); const q = X + 200; if (q < -60 || q > W + 60) continue; const s = Math.sin(t / 40 + i) * 26, px = Math.round(q + s), py = Math.round(122 - Math.abs(s) * 0.12); P.ln('#b89a5a', q, 14, px, py - 10, 2); P.R(OUT, px - 11, py - 8, 23, 18); P.R(OUT, px - 8, py - 11, 17, 24); P.R('#a87c38', px - 10, py - 7, 21, 16); P.R('#a87c38', px - 7, py - 10, 15, 22); P.R('#d8b060', px - 7, py - 7, 9, 8); P.R('#f0d8a0', px - 5, py - 6, 4, 4); } };

  return [
    { ground: '#3f315c', foot: '#1a1430', layers: [{ p: 0.13, w: 860, y: -80, h: 272, foot: false, over: '#12201f', paint: clocks, live: clocksLive }, { p: 0.3, w: 900, y: 96, h: 96, paint: bedSide }], air: ['dust', '#a8ffd0', '#fff0c0'] },
    { ground: '#3f315c', foot: '#1a1430', layers: [{ p: 0.12, w: 890, y: -80, h: 272, foot: false, over: '#1a1430', paint: study }, { p: 0.27, w: 900, y: 88, h: 104, paint: desk, live: deskLive }], air: ['dust', '#d8c8ff', '#fff0c0'] },
    { ground: '#3f315c', foot: '#141c28', layers: [{ p: 0.1, w: 860, y: -80, h: 272, foot: false, over: '#0e1e24', paint: shaftRoom, live: shaftLive }, { p: 0.24, w: 900, y: 0, h: 192, paint: works, live: worksLive }], air: ['dust', '#ffe0a0', '#a8ffd0'] }
  ];
};
