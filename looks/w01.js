/* THE NEW LOOK OF WORLD 1: Saskatoon, his home (see looks/kit.js) */
window.KV_LOOKS.w01 = function (K) {
  'use strict';
  const { mix, lit, fade, rnd, S, tiles } = K, OUT = '#1b1220';

  /* ======================= 1-1 KINAN'S BEDROOM: sunrise on his birthday ======================= */
  const WOOD = '#8a5535', GOLD = '#f6c445';
  /* a row of books standing on y, from x to x + w */
  function books(P, x, y, w, h, seed) {
    const r = rnd(seed), C = ['#c8465a', '#3f6fc0', '#e0a03c', '#4a9a6a', '#8a58b8', '#d8d0c0', '#2f8a9a', '#d8703c']; let q = x;
    while (q < x + w - 3) {
      const b = 3 + Math.floor(r(4)), t = h - Math.floor(r(5)), c = C[Math.floor(r(C.length))]; if (q + b > x + w) break;
      if (r() < 0.09 && q + 11 < x + w) { P.poly(c, [q + 2, y, q + 6, y, q + 11, y - t + 2, q + 7, y - t]); q += 11; continue; }
      P.R(c, q, y - t, b, t); P.R(lit(c, 0.3), q, y - t, 1, t); P.R(lit(c, -0.35), q + b - 1, y - t, 1, t); if (b > 3) { P.R(lit(c, 0.5), q + 1, y - t + 3, b - 2, 1); P.R(lit(c, 0.5), q + 1, y - 4, b - 2, 1); }
      q += b + (r() < 0.12 ? 1 : 0);
    }
  }
  /* a big window: the glass is a real hole, the morning behind it moves by itself */
  function windowAt(P, x, y, w, h, cloth) {
    const F = '#c49a78', D = '#7a5262', L = '#ffd9a8';
    P.glow('#ff9a5a', x + w / 2, y + h * 0.62, 120, 0.55); P.glow('#ffc070', x + w / 2, y + h * 0.7, 70, 0.35);
    P.R(OUT, x - 8, y - 8, w + 16, h + 16); P.R(F, x - 7, y - 7, w + 14, h + 14); P.R(L, x - 7, y - 7, w + 14, 1); P.R(D, x - 2, y - 2, w + 4, h + 4); P.R(D, x - 7, y + h + 6, w + 14, 1);
    P.hole(x, y, w, h);
    const m = Math.round(w / 2); for (const q of [m - 2]) { P.R(F, x + q, y, 4, h); P.R(L, x + q, y, 1, h); P.R(D, x + q + 3, y, 1, h); }
    const n = Math.round(h * 0.4); P.R(F, x, y + n, w, 3); P.R(L, x, y + n, w, 1); P.R(D, x, y + n + 2, w, 1);
    /* the light in the glass */
    P.poly('rgba(255,255,255,.13)', [x + 8, y + n - 1, x + 22, y + n - 1, x + 36, y, x + 22, y]); P.poly('rgba(255,255,255,.13)', [x + m + 12, y + h, x + m + 22, y + h, x + m + 42, y + n + 4, x + m + 32, y + n + 4]);
    /* sill */
    P.R(OUT, x - 13, y + h + 6, w + 26, 7); P.R('#d8a884', x - 12, y + h + 7, w + 24, 5); P.R('#ffe0b4', x - 12, y + h + 7, w + 24, 1); P.R('#8a5c5c', x - 12, y + h + 11, w + 24, 1);
    /* curtains, tied back */
    const C = cloth || '#3c62b4';
    for (const s of [-1, 1]) {
      const e = s < 0 ? x - 20 : x + w + 20, k = -s;   /* e: the outer edge, k: towards the glass */
      for (let q = 0; q < h + 22; q++) {
        const f = q / (h + 22), wd = Math.round(f < 0.62 ? 38 - Math.pow(f / 0.62, 2.2) * 24 : 14 + Math.sin((f - 0.62) / 0.38 * 1.5) * 10), yy = y - 12 + q;
        for (let a = 0; a < wd; a++) { const fold = Math.sin(a * 0.85 + f * 2.2) * 0.5 + 0.5; let c = mix(lit(C, -0.42), lit(C, 0.12), fold); if (a > wd - 3) c = mix(c, '#ffb27a', a === wd - 1 ? 0.85 : 0.45); P.R(c, k > 0 ? e + a : e - a - 1, yy, 1, 1); }
      }
      P.R(GOLD, k > 0 ? e : e - 15, y - 12 + Math.round((h + 22) * 0.6), 15, 3); P.R('#a8701e', k > 0 ? e : e - 15, y - 10 + Math.round((h + 22) * 0.6), 15, 1);
      for (let i = 0; i < 5; i++) { const a = [6, 16, 27, 9, 4][i], b = [10, 24, 8, 42, 80][i]; P.star('#ffe6a0', k > 0 ? e + a : e - a, y + b, 1); }
    }
    P.R(OUT, x - 28, y - 16, w + 56, 5); P.R('#c98f3a', x - 28, y - 15, w + 56, 3); P.R('#ffe09a', x - 28, y - 15, w + 56, 1); P.disc('#e8b04a', x - 29, y - 14, 3); P.disc('#e8b04a', x + w + 29, y - 14, 3);
  }
  function balloon(P, x, y, c, l) { P.hang('rgba(255,240,220,.55)', x, y + 11, x + 1, y + l, 0); P.ln('rgba(255,240,220,.5)', x, y + 11, x + 3, y + l); P.oval(lit(c, -0.35), x, y, 9, 11); P.oval(c, x - 1, y - 1, 8, 10); P.oval(lit(c, 0.35), x - 3, y - 4, 3, 4); P.R('#ffffff', x - 5, y - 6, 2, 3); P.poly(lit(c, -0.3), [x - 2, y + 13, x + 3, y + 13, x + 1, y + 9]); }

  function room(P, w) {
    const r = rnd(11);
    P.fadeV(0, -200, w, 392, ['#120e2b', '#1c1640', '#2c2358', '#443067', '#573a6c'], 34);
    /* wallpaper: soft stripes, small stars and moons */
    for (let x = 0; x < w; x += 24) { P.R('rgba(255,220,255,.045)', x, -200, 12, 392); P.R('rgba(255,230,255,.05)', x, -200, 1, 392); P.R('rgba(10,4,40,.14)', x + 12, -200, 1, 392); }
    for (let y = -194, n = 0; y < 134; y += 22, n++) for (let x = (n % 2) * 24 + 6; x < w; x += 48) { const k = (x * 7 + n * 13) % 5; if (k === 0) { P.disc('rgba(246,205,120,.34)', x, y, 3); P.disc('#33275c', x + 2, y - 1, 2); } else P.star('rgba(246,214,150,' + (k === 1 ? 0.5 : 0.28) + ')', x, y, k === 1 ? 2 : 1); }
    /* the picture rail with its paint line; panels under it, and the skirting board */
    P.R('#33234f', 0, 138, w, 54); P.R('#8d6080', 0, 136, w, 3); P.R('#d29a96', 0, 136, w, 1); P.R('#241a3c', 0, 139, w, 1);
    for (let x = 6; x < w; x += 40) { P.R('#46305f', x, 144, 32, 36); P.R('#6a4a76', x, 144, 32, 1); P.R('#6a4a76', x, 144, 1, 36); P.R('#221839', x, 179, 32, 1); P.R('#221839', x + 31, 144, 1, 36); P.R('#3a2853', x + 3, 147, 26, 30); }
    P.R('#4e365f', 0, 184, w, 8); P.R('#8d6080', 0, 184, w, 1); P.R('#1e1533', 0, 183, w, 1);

    /* -- the reading corner -- */
    windowAt(P, 62, 42, 112, 82, '#3c62b4');
    /* on the sill: a cactus, a little rink bunny, a jar of pencils */
    P.box('#c8643c', 72, 121, 9, 8, OUT); P.R('#3f8a4e', 74, 112, 5, 9); P.R('#6fc070', 74, 112, 1, 9); P.R('#3f8a4e', 71, 114, 3, 3); P.R('#ff8ab0', 75, 110, 3, 2);
    P.R('#efe6f2', 150, 118, 9, 11); P.R('#efe6f2', 151, 109, 2, 9); P.R('#efe6f2', 156, 109, 2, 9); P.R('#ff9ab8', 151, 111, 1, 5); P.R('#ff9ab8', 156, 111, 1, 5); P.R('#1b1220', 152, 121, 1, 2); P.R('#1b1220', 156, 121, 1, 2); P.R('#d8465a', 149, 126, 11, 2);
    /* a bean bag, and a telescope that looks out */
    P.oval('#241a3c', 46, 187, 27, 6); P.oval('#8a3b5c', 46, 173, 24, 16); P.oval('#b4527a', 43, 168, 19, 11); P.oval('#d8769a', 38, 163, 9, 5); P.R('#6a2a48', 44, 158, 2, 24);
    P.ln('#1b1220', 207, 150, 196, 191, 2); P.ln('#1b1220', 209, 150, 209, 191, 2); P.ln('#1b1220', 211, 150, 222, 191, 2); P.R('#c8903c', 205, 146, 9, 6);
    P.poly(OUT, [183, 120, 189, 112, 233, 146, 228, 154]); P.poly('#4a6fb0', [186, 120, 190, 115, 229, 146, 226, 151]); P.poly('#8ab0e8', [189, 117, 191, 115, 229, 146, 228, 148]); P.poly('#ffd98a', [183, 119, 188, 112, 193, 116, 188, 123]); P.poly('#c8903c', [185, 121, 187, 118, 191, 121, 188, 123]); P.poly('#ffd98a', [207, 135, 211, 130, 214, 132, 210, 138]); P.poly(OUT, [228, 149, 232, 145, 238, 150, 234, 154]); P.R('#ffffff', 186, 115, 2, 2);

    /* -- the bookcase -- */
    P.R(OUT, 251, 47, 98, 145); P.R('#5c3a3c', 252, 48, 96, 144); P.R('#2a1b32', 257, 54, 86, 134); P.R('#a8705a', 252, 48, 96, 2); P.R('#7d5048', 252, 48, 4, 144); P.R('#3c2634', 344, 48, 4, 144);
    [[80, 21, 5], [106, 21, 9], [132, 21, 17], [158, 21, 23], [186, 23, 31]].forEach(([y, h, s], n) => { if (n === 0) { books(P, 290, y, 52, h, s); } else if (n === 2) { books(P, 258, y, 40, h, s); } else if (n === 4) { books(P, 258, y, 30, h, s); books(P, 318, y, 25, h - 3, s + 3); } else books(P, 258, y, n === 1 ? 84 : 52, h, s); P.R('#8a5a4c', 256, y, 88, 4); P.R('#c08a6a', 256, y, 88, 1); P.R('#3a2432', 256, y + 3, 88, 1); });
    P.disc('#2f6fae', 272, 68, 9); P.disc('#4a94d0', 270, 66, 7); P.R('#6fc070', 266, 63, 5, 4); P.R('#6fc070', 271, 68, 6, 4); P.R('#d8a040', 263, 78, 18, 2); P.R('#d8a040', 271, 77, 3, 2);   /* the globe */
    P.R('#ffd35c', 310, 112, 14, 9); P.R('#ffeaa0', 310, 112, 3, 9); P.R('#b8842e', 314, 121, 6, 6); P.R('#b8842e', 311, 127, 12, 5); P.R('#ffd35c', 306, 113, 4, 5); P.R('#ffd35c', 324, 113, 4, 5); P.R('#2a1b32', 307, 114, 2, 3); P.R('#2a1b32', 325, 114, 2, 3); P.text('1', 315, 113, '#8a5a1a');   /* the cup */
    P.R('#5aa8e0', 316, 142, 24, 16); P.R('#8fd4f4', 316, 142, 24, 2); P.R('#ffb03c', 322, 149, 5, 3); P.R('#ffb03c', 320, 148, 2, 5); P.R('#ff7a5a', 332, 153, 4, 2); P.R('#3f8a4e', 337, 148, 1, 10); P.R('#e0c890', 316, 156, 24, 2); P.R('rgba(255,255,255,.35)', 317, 143, 1, 14);   /* the fish */
    P.R('#c8465a', 294, 170, 18, 14); P.R('#ffffff', 300, 170, 5, 14); P.R('#f6c445', 294, 175, 18, 3);
    P.disc('#8a5a3a', 272, 40, 6); P.disc('#8a5a3a', 266, 35, 3); P.disc('#8a5a3a', 278, 35, 3); P.disc('#d8a878', 272, 42, 3); P.R('#1b1220', 269, 38, 1, 1); P.R('#1b1220', 275, 38, 1, 1); P.box('#3f6fc0', 296, 36, 26, 11, OUT); P.text('LEGO'.replace('LEGO', 'TOYS'), 301, 39, '#ffe6a0');   /* a teddy and a box on top */

    /* -- posters, the guitar and the school bag -- */
    P.R(OUT, 367, 45, 46, 62); P.R('#e8dcc8', 368, 46, 44, 60); P.fadeV(371, 49, 38, 40, ['#1c2a66', '#5a3a8a', '#e0687a'], 9); P.disc('#ffe9a8', 398, 60, 6); P.poly('#26205a', [371, 89, 371, 78, 380, 70, 389, 80, 398, 72, 409, 84, 409, 89]); P.R('#f4f0ff', 382, 74, 10, 13); P.R('#f4f0ff', 383, 64, 3, 10); P.R('#f4f0ff', 388, 64, 3, 10); P.R('#ff9ab8', 384, 66, 1, 6); P.R('#ff9ab8', 389, 66, 1, 6); P.R(OUT, 384, 78, 1, 2); P.R(OUT, 389, 78, 1, 2); P.R('#d8465a', 381, 83, 12, 4); P.text('GO HOPS', 376, 94, '#8a3048');
    P.R('#f4e0b0', 385, 44, 10, 3); 
    P.oval(OUT, 390, 172, 14, 15); P.oval(OUT, 390, 153, 11, 11); P.oval('#b05a2a', 390, 172, 13, 14); P.oval('#b05a2a', 390, 153, 10, 10); P.oval('#e08a44', 387, 169, 9, 10); P.oval('#e08a44', 388, 151, 7, 7); P.disc('#2a1420', 390, 161, 4); P.R('#3a2024', 388, 116, 4, 40); P.R('#6a3a30', 388, 116, 1, 40); P.R('#3a2024', 386, 110, 8, 8); P.R('#ffe6a0', 385, 112, 1, 2); P.R('#ffe6a0', 394, 112, 1, 2); P.R('#ffe9c0', 390, 118, 1, 62); P.R('#3a2024', 385, 177, 10, 2);
    P.R('#8d6080', 424, 112, 40, 4); P.R('#d29a96', 424, 112, 40, 1); for (const x of [430, 444, 458]) { P.R('#ffd98a', x, 115, 2, 4); }
    P.box('#d8703c', 425, 124, 18, 26, OUT); P.R('#b0502a', 428, 136, 12, 11); P.R('#ffb07a', 428, 136, 12, 1); P.R('#5a2a1a', 431, 119, 6, 2); P.R('#5a2a1a', 430, 119, 1, 6); P.R('#5a2a1a', 437, 119, 1, 6); P.R(GOLD, 433, 140, 2, 3);
    P.poly('#3f7a4a', [449, 119, 462, 119, 465, 152, 446, 152]); P.R('#6fb070', 451, 121, 1, 30); P.R('#2a5a34', 459, 121, 1, 31); P.R('#f4f0e0', 446, 145, 19, 2);

    /* -- the second window, the train set on the floor -- */
    windowAt(P, 534, 42, 112, 82, '#a8485e');
    P.box('#4a7ac0', 548, 118, 22, 11, OUT); P.R('#ffffff', 552, 114, 6, 5); P.R('#e8b04a', 561, 113, 5, 6); P.R('#c8e0ff', 549, 119, 20, 1);
    P.box('#c8643c', 616, 120, 10, 9, OUT); for (const [a, b] of [[-6, -11], [-2, -15], [3, -13], [7, -9]]) { P.ln('#3f8a4e', 621, 120, 621 + a, 120 + b); P.disc('#ffd35c', 621 + a, 119 + b, 2); P.R('#ff9a3c', 621 + a, 119 + b, 1, 1); }
    P.R('#6a4a76', 500, 189, 190, 2); for (let x = 502; x < 690; x += 7) P.R('#2a1b32', x, 189, 3, 3); P.R('#d8c8e8', 500, 188, 190, 1);
    [['#c8465a', 540], ['#3f6fc0', 566], ['#e0a03c', 592]].forEach(([c, x], n) => { P.box(c, x, 176, 23, 9, OUT); if (n === 0) { P.box(c, x + 1, 168, 9, 9, OUT); P.R('#ffe6a0', x + 3, 170, 5, 4); P.R('#2a1b32', x + 16, 169, 4, 7); P.R(GOLD, x + 15, 168, 6, 2); } else { for (let q = 0; q < 3; q++) P.disc(['#6fc070', '#ff9ab8', '#8fd4f4'][(q + n) % 3], x + 5 + q * 7, 174, 3); } for (const q of [4, 11, 18]) { P.disc('#1b1220', x + q, 186, 3); P.disc('#a89ab8', x + q, 186, 1); } P.R('#2a1b32', x + 23, 181, 3, 2); });
    /* a tent of blankets with a light in it */
    P.poly(OUT, [655, 192, 690, 122, 725, 192]); P.poly('#4f6fb8', [657, 192, 690, 125, 723, 192]); P.poly('#6f93d8', [657, 192, 690, 125, 690, 192]); for (let q = 0; q < 6; q++) P.star('#ffe6a0', 672 + (q * 17) % 38, 150 + (q * 11) % 38, 1); P.poly('#2a1838', [680, 192, 691, 148, 704, 192]); P.poly('#ffb45c', [683, 192, 691, 158, 701, 192]); P.poly('#ffe09a', [686, 192, 691, 170, 698, 192]); P.R('#c08a6a', 689, 117, 2, 9);

    /* -- the birthday wall -- */
    P.R(OUT, 757, 63, 82, 54); P.R('#b87a4a', 758, 64, 80, 52); P.R('#e0aa70', 758, 64, 80, 1); P.R('#c99a68', 761, 67, 74, 46);   /* the pinboard: photos, drawings, a map */
    [['#f4f0e8', 764, 70, 18, 15], ['#ffe9a8', 786, 69, 14, 18], ['#d8f0ff', 804, 71, 22, 14], ['#ffd8e4', 766, 90, 20, 18], ['#e4ffd8', 792, 92, 16, 14], ['#f4f0e8', 813, 90, 18, 19]].forEach(([c, x, y, a, b], n) => { P.R('rgba(40,16,30,.35)', x + 1, y + 1, a, b); P.R(c, x, y, a, b); P.R(['#d8465a', '#3f6fc0', '#e0a03c'][n % 3], x + (a >> 1), y - 1, 2, 2); });
    P.R('#5aa8e0', 766, 72, 14, 8); P.R('#6fc070', 766, 77, 14, 4); P.R('#ffd35c', 775, 73, 3, 3); P.disc('#ff9ab8', 793, 76, 3); P.R('#d8465a', 790, 81, 7, 4); P.text('A+', 806, 75, '#3f6fc0', 1); P.R('#8aa8c0', 814, 75, 9, 1); P.R('#8aa8c0', 814, 78, 7, 1); for (const [x, c] of [[769, '#3a2438'], [775, '#c8465a'], [781, '#3a2438']]) { P.disc('#e8b48a', x, 97, 2); P.R(c, x - 2, 99, 5, 6); } P.star('#ff9a3c', 800, 98, 3); P.R('#4a9a6a', 816, 94, 5, 11); P.R('#5aa8e0', 822, 92, 6, 8);
    /* a chest of drawers, the lamp on it */
    P.R(OUT, 751, 141, 92, 51); P.R('#7d4f45', 752, 142, 90, 50); P.R('#d29a78', 750, 140, 94, 3); P.R('#ffcf9a', 750, 140, 94, 1); for (const [x, y] of [[757, 148], [800, 148], [757, 167], [800, 167]]) { P.box('#95604e', x, y, 38, 15); P.disc(GOLD, x + 19, y + 7, 2); }
    P.R('#5c3a3c', 770, 124, 3, 16); P.R('#5c3a3c', 765, 138, 13, 2); P.poly('#ffcf7a', [764, 124, 779, 124, 776, 111, 767, 111]); P.R('#fff0c0', 764, 123, 15, 1); 
    P.box('#d8465a', 800, 131, 22, 7, OUT); P.R('#d8465a', 805, 127, 10, 5); P.R('#bfe8ff', 807, 128, 6, 3); P.disc(OUT, 804, 138, 3); P.disc(OUT, 817, 138, 3); P.R('#a89ab8', 803, 138, 1, 1); P.R('#a89ab8', 816, 138, 1, 1); P.R('#ffe6a0', 821, 133, 2, 2);
    /* ELEVEN, in gold foil */
    for (const x of [866, 894]) { P.ln('rgba(255,240,220,.5)', x + 11, 104, 884, 186); P.poly(OUT, [x - 1, 69, x + 13, 53, x + 22, 53, x + 22, 107, x + 5, 107, x + 5, 76, x - 1, 79]); P.poly('#e0a030', [x, 69, x + 13, 55, x + 21, 55, x + 21, 106, x + 6, 106, x + 6, 74, x, 77]); P.poly('#ffd866', [x + 2, 68, x + 13, 57, x + 17, 57, x + 17, 103, x + 8, 103, x + 8, 71]); P.R('#fff6cc', x + 10, 63, 2, 34); P.R('#fff6cc', x + 14, 58, 2, 3); }
    P.box('#4a9a6a', 876, 184, 17, 8, OUT); P.R(GOLD, 883, 184, 3, 8); P.R(GOLD, 880, 181, 9, 3);
    balloon(P, 931, 78, '#d8465a', 108); balloon(P, 946, 96, '#3f8ad0', 90); balloon(P, 925, 104, '#58b070', 82);
    /* a rug with a fringe, seen from the side, under the birthday wall; toy blocks */
    for (const [x, y, c, s] of [[225, 176, '#d8465a', 'A'], [241, 176, '#3f8ad0', 'B'], [233, 160, '#58b070', 'C']]) { P.box(c, x, y, 15, 15, OUT); P.text(s, x + 4, y + 3, '#fff4dc', 2); }

    /* what hangs from above (a phone held upright sees it) */
    for (const [x, y, k] of [[214, -34, 7], [240, -62, 11], [268, -26, 5], [690, -48, 8], [716, -22, 6], [470, -80, 9]]) { P.R('rgba(255,240,220,.35)', x, -200, 1, 200 + y - k); const c = ['#e0a060', '#6aa8e0', '#d86a6a', '#8ad0a0', '#e8c86a', '#b08ae0'][x % 6]; P.disc(lit(c, -0.4), x, y, k); P.disc(c, x - 1, y - 1, k - 1); P.disc(lit(c, 0.35), x - Math.ceil(k / 3), y - Math.ceil(k / 3), Math.floor(k / 2)); if (k > 8) { P.poly(lit(c, 0.55), [x - k - 5, y + 3, x + k + 5, y - 4, x + k + 5, y - 2, x - k - 5, y + 5]); } }
    for (let i = 0; i < 40; i++) P.star('rgba(190,255,190,' + (0.25 + r(0.35)).toFixed(2) + ')', r(w), -195 + r(170), i % 4 ? 0 : 1);

    /* the room's own dusk over all of it, then the light */
    P.g.globalCompositeOperation = 'source-atop'; P.R('rgba(40,27,86,.38)', 0, -200, w, 392); P.g.globalCompositeOperation = 'source-over';
    P.g.save(); P.g.globalCompositeOperation = 'source-atop';
    for (const x of [118, 590]) { P.g.globalCompositeOperation = 'lighter'; }
    P.g.restore();
    P.glow('#ffb45c', 771, 118, 62, 0.85); P.glow('#ffb45c', 692, 172, 46, 0.7); P.glow('#ffd27a', 895, 80, 44, 0.4);
    /* the bunting */
    P.hang('#e8d8f0', 706, 36, 830, 36, 14, 13, (x, y, k) => { const s = 'HAPPY 11'[k]; if (s && s !== ' ') { const c = ['#d8465a', '#e0a03c', '#4a9a6a', '#3f8ad0', '#a868c8'][k % 5]; P.poly(OUT, [x - 6, y, x + 7, y, x + 7, y + 11, x, y + 15, x - 6, y + 11]); P.poly(c, [x - 5, y + 1, x + 6, y + 1, x + 6, y + 10, x, y + 14, x - 5, y + 10]); P.text(s, x - 1, y + 4, '#fff8e0'); } });
    P.hang('#e8d8f0', 830, 36, 954, 36, 14, 13, (x, y, k) => { const c = ['#a868c8', '#3f8ad0', '#4a9a6a', '#e0a03c', '#d8465a'][k % 5]; P.poly(OUT, [x - 6, y, x + 7, y, x, y + 14]); P.poly(c, [x - 5, y + 1, x + 6, y + 1, x, y + 12]); P.R(lit(c, 0.4), x - 4, y + 1, 9, 1); });
  }
  /* the morning outside: Saskatoon, the river and a bridge */
  function river(P, w) {
    P.fadeV(0, 20, w, 120, [[0, '#3a3f8f'], [0.3, '#8a4f9a'], [0.55, '#f07a72'], [0.78, '#ffb45e'], [1, '#ffe08a']], 16);
    const r = rnd(5);
    for (let i = 0; i < 16; i++) { const x = r(w), y = 46 + r(44), l = 26 + r(50), c = y < 66 ? '#d8749a' : '#ffd08a'; P.R(c, x, y, l, 2); P.R(lit(c, 0.35), x + 6, y - 1, l - 14, 1); P.R(lit(c, -0.12), x + 9, y + 2, l - 12, 1); }
    P.glow('#fff0b0', 250, 104, 80, 0.9); P.disc('#fff6d0', 250, 104, 13); P.disc('#ffffff', 250, 104, 10);
    P.glow('#fff0b0', 700, 108, 60, 0.35);
    for (const [x, y, c] of [[92, 62, '#c8465a'], [470, 54, '#3f6fc0'], [612, 70, '#4a9a6a']]) { P.oval(c, x, y, 7, 8); P.oval(lit(c, 0.4), x - 2, y - 2, 3, 6); P.R('#ffe6a0', x - 1, y - 8, 2, 16); P.R('#5a3030', x - 2, y + 11, 4, 3); }   /* balloons over the river */
  }
  function town(P, w) {
    const r = rnd(21), far = '#a05a7c', C = '#5d3a6b', W2 = '#ffd98a';
    for (let x = 0; x < w; x += 0) { const b = 12 + Math.floor(r(16)), h = 8 + Math.floor(r(18)); P.R(far, x, 106 - h, b, 20 + h); x += b; }
    for (let x = 0; x < w;) { const b = 14 + Math.floor(r(18)), h = 14 + Math.floor(r(30)), top = 107 - h; P.R(C, x, top, b, h + 10); P.R('#ffb27a', x, top, 1, h); P.R('#8a5684', x, top, b, 1); for (let yy = top + 4; yy < 103; yy += 5) for (let q = 3; q < b - 3; q += 4) if (r() < 0.45) P.R(W2, x + q, yy, 2, 2); if (r() < 0.3) P.R(C, x + (b >> 1), top - 8, 1, 8); x += b + Math.floor(r(9)); }
    P.fadeV(0, 106, w, 36, ['#ffc98a', '#f0907c', '#a8608c', '#6a4684'], 9); for (let i = 0; i < 110; i++) P.R(i % 3 ? '#ffe6b0' : '#7a4a88', r(w), 108 + r(32), 4 + r(12), 1);
    /* the Broadway Bridge: its arches over the water */
    for (const x0 of [30, 350]) { P.R('#4a2f5c', x0, 98, 200, 5); P.R('#ffc58a', x0, 98, 200, 1); for (let k = 0; k < 4; k++) { const x = x0 + k * 50; P.R('#4a2f5c', x, 98, 6, 24); P.R('#7a4a78', x, 103, 1, 19); for (let q = 0; q < 44; q++) { const h = Math.round(17 - Math.sin((q + 0.5) / 44 * Math.PI) * 13); P.R('#4a2f5c', x + 6 + q, 103, 1, h); P.R('#8a5684', x + 6 + q, 102 + h, 1, 1); } P.R('rgba(60,30,80,.35)', x - 1, 122, 8, 6); } P.R('#4a2f5c', x0 + 200, 98, 6, 24); for (let q = 6; q < 200; q += 25) { P.R('#4a2f5c', x0 + q, 90, 1, 8); P.R('#fff0b0', x0 + q - 1, 89, 3, 2); } }
  }

  /* under the floor boards: the beams, a pipe, and the mice who live there (a phone held upright sees it) */
  function underFloor(P, w, h) {
    const r = rnd(77); P.fadeV(0, 0, w, h, ['#4a2c26', '#33203a', '#1f1636', '#150f2a'], 20);
    for (let x = 0; x < w; x += 64) { P.R('#5c3426', x, 0, 12, h); P.R('#7d4a32', x, 0, 2, h); P.R('#2c1822', x + 11, 0, 1, h); for (let y = 10; y < h; y += 34) { P.R('#4a2820', x + 4, y + (x >> 4) % 9, 4, 9); } }
    for (const y of [0, 96, 192, 288, 384]) { P.R('#6a3e2a', 0, y, w, 11); P.R('#95603c', 0, y, w, 1); P.R('#2c1822', 0, y + 10, w, 2); for (let x = 20; x < w; x += 64) { P.R('#4a2820', x + r(20), y + 4, 18, 1); P.R('#e8b478', x - 13, y + 5, 1, 1); } P.g.fillStyle = 'rgba(10,6,26,.35)'; P.g.fillRect(0, y + 12, w, 5); }
    /* a copper pipe */
    P.R('#1b1220', 0, 60, w, 8); P.R('#b06a3c', 0, 61, w, 6); P.R('#ffc58a', 0, 62, w, 1); P.R('#7a4228', 0, 66, w, 1); for (let x = 40; x < w; x += 96) { P.R('#1b1220', x, 57, 9, 14); P.R('#c87a48', x + 1, 58, 7, 12); P.R('#ffd3a0', x + 1, 59, 7, 1); }
    /* the mice at home: little lit rooms between the beams */
    const rooms = [[16, 116, 0], [208, 116, 1], [336, 212, 2], [80, 212, 3], [400, 20, 4], [144, 308, 5], [272, 308, 6]];
    for (const [x, y, k] of rooms) {
      P.glow('#ffb45c', x + 22, y + 30, 52, 0.55); P.R('#1b1220', x - 1, y + 7, 46, 62); P.R('#1b1220', x + 1, y + 5, 42, 2); P.fadeV(x + 1, y + 9, 42, 52, ['#8a4a3a', '#c8784a', '#f0b060'], 6); for (let q = x + 4; q < x + 42; q += 8) P.R('rgba(120,50,40,.25)', q, y + 9, 3, 52); P.R('#8a5535', x, y + 60, 44, 8); P.R('#ffd9a0', x, y + 60, 44, 1);
      P.R('#5c3424', x + 21, y + 9, 1, 8); P.poly('#ffe9a8', [x + 17, y + 21, x + 26, y + 21, x + 24, y + 17, x + 19, y + 17]);
      const m = (a, b, c) => { P.oval('#1b1220', a, b - 5, 6, 7); P.oval(c, a, b - 5, 5, 6); P.disc('#1b1220', a - 4, b - 12, 3); P.disc('#1b1220', a + 4, b - 12, 3); P.disc('#ffb0c0', a - 4, b - 12, 2); P.disc('#ffb0c0', a + 4, b - 12, 2); P.R('#1b1220', a - 2, b - 7, 1, 1); P.R('#1b1220', a + 2, b - 7, 1, 1); P.R('#ff8aa0', a, b - 5, 1, 1); };
      if (k % 3 === 0) { P.box('#3f6fc0', x + 3, y + 51, 22, 9, '#1b1220'); P.R('#ffffff', x + 4, y + 48, 7, 4); m(x + 32, y + 60, '#a89ab8'); } else if (k % 3 === 1) { m(x + 12, y + 60, '#c8a890'); P.box('#c8465a', x + 22, y + 50, 14, 3, '#1b1220'); P.R('#1b1220', x + 28, y + 53, 2, 7); P.R('#ffd35c', x + 25, y + 45, 8, 5); P.R('#e0a03c', x + 27, y + 47, 2, 2); m(x + 39, y + 60, '#8a7aa8'); } else { P.R('#1b1220', x + 5, y + 32, 16, 28); P.R('#7d4a32', x + 6, y + 33, 14, 27); for (let q = 0; q < 3; q++) for (let u = 0; u < 4; u++) P.R(['#d8465a', '#3f8ad0', '#58b070', '#e0a03c'][(q + u) % 4], x + 7 + u * 3, y + 35 + q * 9, 2, 6); m(x + 32, y + 60, '#b8a0a0'); }
    }
    for (const [x0, x1, y] of [[70, 200, 130], [260, 330, 226]]) P.hang('#1b1220', x0, y, x1, y, 10, 13, (x, yy, k) => { const c = ['#ffd27a', '#ff8a9a', '#8ad8ff', '#a8f0a0'][k % 4]; P.glow(c, x, yy + 2, 7, 0.6); P.R(c, x - 1, yy + 1, 2, 3); });
  }
  /* a floor of oak boards, the beams of the house under it */
  const OAK = '#8f5836';
  function oak(P, t, tx, ty, i) {
    const h = i.h;
    if (t === 2) { const c = '#cf5570', a = ty & 1; P.R('#5e2038', 0, 0, 16, 16); for (const [x, y, w] of [[0, 0, 7], [8, 0, 8], [0, 8, 3], [4, 8, 7], [12, 8, 4]]) { P.R(c, x, y, w, 7); P.R(lit(c, 0.42), x, y, w, 1); P.R(lit(c, 0.18), x, y + 1, 1, 5); P.R(lit(c, -0.3), x, y + 6, w, 1); } P.R('rgba(255,255,255,.3)', 1 + a, 1, 3, 1); return; }
    if (t === 7) {
      P.R(OUT, i.l ? 0 : -1, 0, 16 + (i.l ? 0 : 1) + (i.r ? 0 : 1), 8); P.R('#b9784a', 0, 1, 16, 6); P.R('#ffdca0', 0, 1, 16, 1); P.R('#dba066', 0, 2, 16, 2); P.R('#7d4a30', 0, 6, 16, 1); P.R('#c98a55', 3 + h % 7, 4, 5, 1); if (i.l) P.R(OUT, 0, 0, 1, 8); if (i.r) P.R(OUT, 15, 0, 1, 8);
      if (i.l || i.r) { const x = i.l ? 3 : 9; P.R('#3a2438', x, 8, 4, 6); P.R('#d8a040', x + 1, 8, 2, 5); P.R('#ffe09a', x + 1, 8, 1, 4); }
      return;
    }
    if (tx >= 30 && tx <= 35 && ty === 11 && i.real && i.L.levelId === '1-1') {   /* the pillow hill: his patchwork quilt over a heap of pillows */
      const C = ['#d8465a', '#3f6fc0', '#e8b04a', '#4a9a6a', '#a868c8', '#e8dcf0'];
      for (const [x, y] of [[0, 0], [8, 0], [0, 8], [8, 8]]) { const c = C[K.hash(tx * 2 + x / 8, ty * 2 + y / 8) % 6]; P.R(c, x, y, 8, 8); P.R(lit(c, 0.2), x + 1, y + 1, 6, 1); P.R(lit(c, -0.25), x, y + 7, 8, 1); P.R(lit(c, -0.18), x + 7, y, 1, 8); if ((tx + x + y) % 3 === 0) P.star(lit(c, 0.55), x + 3, y + 3, 1); else P.R(lit(c, 0.45), x + 2, y + 3, 2, 1); }
      if (i.u) { P.R('#fff4e4', 0, 0, 16, 3); P.R('#ffffff', 0, 0, 16, 1); P.R('#d8b8c8', 0, 3, 16, 1); for (let q = 1; q < 16; q += 4) P.R('#c8a0b8', q, 2, 2, 1); }
      return;
    }
    P.R(OAK, 0, 0, 16, 16);
    for (const [y, k] of [[0, 0], [8, 1]]) { const v = K.hash((tx * 2 + k * 3) >> 2, ty * 2 + k) % 5; P.R(v < 2 ? lit(OAK, 0.07) : v > 3 ? lit(OAK, -0.12) : OAK, 0, y, 16, 7); P.R(lit(OAK, 0.18), 0, y, 16, 1); P.R(lit(OAK, -0.4), 0, y + 7, 16, 1); P.R(lit(OAK, -0.16), 1 + (h + k * 5) % 8, y + 3, 7, 1); P.R(lit(OAK, 0.1), 5 + (h * 3 + k) % 8, y + 5, 5, 1); }
    if ((tx + ty * 2) % 4 === 0) { P.R(lit(OAK, -0.45), 0, 0, 1, 7); P.R('#e8b478', 2, 3, 1, 1); P.R('#e8b478', 14, 3, 1, 1); } if ((tx + ty * 2) % 4 === 2) { P.R(lit(OAK, -0.45), 0, 8, 1, 7); P.R('#e8b478', 2, 11, 1, 1); P.R('#e8b478', 14, 11, 1, 1); }
    if (h % 13 === 4) { P.R(lit(OAK, -0.3), 9, 10, 4, 3); P.R(lit(OAK, -0.5), 10, 11, 2, 1); }
    if (i.l) { P.R('#e0a066', 0, 0, 1, 16); P.R(lit(OAK, 0.12), 1, 0, 1, 16); } if (i.r) P.R(lit(OAK, -0.5), 15, 0, 1, 16); if (i.d) P.R(lit(OAK, -0.55), 0, 14, 16, 2);
    if (i.u) {
      P.R('#e2a263', 0, 0, 16, 5); P.R('#ffe2ac', 0, 0, 16, 1); P.R('#f0ba7c', 0, 1, 16, 1); P.R('#c07f48', 0, 4, 16, 1); P.R('#4a2a24', 0, 5, 16, 1); P.R('rgba(60,26,24,.35)', 0, 6, 16, 1);
      P.R('#c98c52', 2 + h % 7, 2, 6, 1); P.R('#ffe9c0', 10 + h % 4, 1, 2, 1); if (tx % 3 === 0) P.R('#a86a3c', 0, 1, 1, 4);
      if (h % 29 === 7 && !i.l && !i.r && ty >= 12) { P.R('#3a1f22', 5, 8, 6, 8); P.R('#3a1f22', 6, 7, 4, 1); P.R('#ffb45c', 6, 9, 4, 7); P.R('#ffe6a0', 7, 11, 2, 5); }   /* somebody small lives under the floor */
    }
  }
  const abc = (s, c) => (P) => { P.box(c, 0, 0, 16, 16); P.R(OUT, 0, 0, 16, 1); P.R(OUT, 0, 15, 16, 1); P.R(OUT, 0, 0, 1, 16); P.R(OUT, 15, 0, 1, 16); P.R(lit(c, 0.5), 1, 1, 14, 1); P.R(lit(c, 0.3), 1, 2, 1, 12); P.R('#fff0d4', 3, 3, 10, 10); P.R('#e0c8a8', 3, 12, 10, 1); P.R('#e0c8a8', 12, 3, 1, 10); if (s === '*') { P.star(lit(c, -0.1), 7, 7, 3); } else P.big(s, s === '1' ? 4 : 5, 4, lit(c, -0.28), 1, true); };
  const BLK = ['#d8465a', '#3f7ac8', '#e09a34', '#43946a', '#9a5cc0'];
  const dress11 = [
    { at: [0, 10, 6, 10], m: [8, 34, 6, 16], paint(P, w, h) {   /* his bed */
      P.R(OUT, 1, 12, 5, 20); P.R('#7a4a38', 2, 12, 3, 20); P.R(OUT, 105, 12, 5, 20); P.R('#7a4a38', 106, 12, 3, 20); P.R('#b9784a', 106, 12, 1, 20);
      P.R(OUT, -8, -32, 13, 64); P.R('#8a5535', -7, -31, 11, 62); P.R('#c98a55', -7, -31, 11, 2); P.R('#a86a40', -4, -26, 5, 30); P.R('#5c3424', 3, -31, 1, 62); P.disc('#e0a24c', -1, -33, 3);
      P.R(OUT, 0, 9, 114, 8); P.R('#a0633c', 1, 10, 112, 6); P.R('#d8965a', 1, 10, 112, 1); P.R('#6a3c28', 1, 15, 112, 1);
      P.R('#f4ecf8', 1, 3, 112, 7); P.R('#c8b8dc', 1, 9, 112, 1);
      P.R(OUT, 3, -6, 24, 9); P.R('#ffffff', 4, -5, 22, 8); P.R('#d8d0ec', 4, 1, 22, 2); P.R('#ece4f8', 10, -2, 10, 1);
      const C = ['#3f6fc0', '#2f56a0']; for (let x = 28; x < 113; x += 8) for (const y of [0, 8]) { const c = C[(x / 4 + y / 8) / 1 % 2 | 0]; P.R(((x >> 3) + (y >> 3)) % 2 ? '#3f6fc0' : '#345fae', x, y, Math.min(8, 113 - x), y ? 5 : 8); if (((x >> 3) + (y >> 3)) % 3 === 0) P.star('#ffe6a0', x + 4, y + (y ? 2 : 4), 1); }
      P.R('#fff4e4', 28, 0, 85, 2); P.R('#ffffff', 28, 0, 85, 1); P.R('#a8c4f0', 28, 2, 85, 1); P.R('#223f80', 28, 12, 85, 1); P.R(OUT, 0, -1, 28, 1); P.R(OUT, 113, 0, 1, 16); for (let x = 30; x < 112; x += 6) P.R('#ffe6a0', x, 13, 2, 2);
      P.R('rgba(20,8,30,.35)', 6, 17, 99, 3);
    } },
    { at: [22, 11, 23, 11], m: [1, 3, 1, 0], paint(P, w, h) {   /* the toy box */
      P.R(OUT, -1, -1, 34, 17); P.R('#3f8a6a', 0, 0, 32, 16); P.R('#6fc49a', 0, 0, 32, 3); P.R('#c8f4dc', 0, 0, 32, 1); P.R('#2a5f4a', 0, 4, 32, 1); P.R('#5aa884', 1, 6, 30, 1); P.R('#235240', 0, 15, 32, 1); P.R(GOLD, 14, 2, 4, 4); P.R('#8a5a1a', 15, 4, 2, 1); P.big('TOYS', 5, 8, '#ffe9a8'); 
    } },
    { at: [25, 10, 26, 11], m: [1, 9, 1, 0], paint(P, w, h) {   /* the toy chest: a bear looks out of it */
      P.R(OUT, -1, -1, 34, 33); P.R('#c8643c', 0, 0, 32, 32); P.R('#ffb07a', 0, 0, 32, 1); P.R('#e88a58', 0, 1, 32, 5); P.R('#8a3a24', 0, 6, 32, 2); for (const x of [3, 25]) { P.R('#f0bc4c', x, 0, 4, 32); P.R('#ffe6a0', x, 0, 1, 32); P.R('#a8701e', x + 3, 0, 1, 32); } P.R('#a84a2c', 8, 10, 16, 19); P.R('#d8784c', 8, 10, 16, 1); P.R(GOLD, 13, 5, 6, 7); P.R('#6a3a14', 15, 8, 2, 3); P.star('#ffd98a', 15, 20, 4); P.R('#6a2a1a', 0, 31, 32, 1);
    } },
    ...[['K', 55, 11], ['I', 56, 11], ['N', 57, 11], ['A', 58, 11], ['N', 59, 11], ['*', 60, 11], ['B', 56, 10], ['D', 57, 10], ['A', 58, 10], ['Y', 59, 10], ['1', 57, 9], ['1', 58, 9]].map(([s, x, y], n) => ({ at: [x, y, x, y], paint: abc(s, BLK[(n * 2 + y) % 5]) })),
    { at: [64, 10, 64, 11], m: [2, 22, 3, 0], paint(P, w, h) {   /* the desk chair */
      P.R(OUT, -2, -22, 6, 23); P.R('#a86a40', -1, -21, 4, 22); P.R('#e0a066', -1, -21, 1, 22); P.R(OUT, -1, 0, 18, 7); P.R('#c8465a', 0, 0, 16, 5); P.R('#ff9a9a', 0, 0, 16, 1); P.R('#8a2a40', 0, 4, 16, 1); for (const x of [0, 12]) { P.R(OUT, x, 6, 4, 26); P.R('#a86a40', x + 1, 6, 2, 26); P.R('#e0a066', x + 1, 6, 1, 26); } P.R('#7a4a30', 3, 17, 10, 2);
    } },
    { at: [66, 8, 73, 9], m: [3, 26, 3, 32], paint(P, w, h) {   /* the desk */
      for (const x of [2, 118]) { P.R(OUT, x - 1, 31, 10, 33); P.R('#8a5535', x, 31, 8, 33); P.R('#c98a55', x, 31, 1, 33); P.R('#5c3424', x + 7, 31, 1, 33); } P.R('rgba(20,8,30,.38)', 10, 32, 108, 5);
      P.R(OUT, -3, -1, 134, 8); P.R('#e2a263', -2, 0, 132, 6); P.R('#ffe2ac', -2, 0, 132, 1); P.R('#c07f48', -2, 4, 132, 2); P.R(OUT, 0, 6, 128, 27); P.R('#a0633c', 1, 7, 126, 25);
      for (const [x, a] of [[4, 34], [42, 34], [96, 28]]) { P.box('#b9784a', x, 10, a, 18); P.R('#8a5030', x + 2, 12, a - 4, 1); P.R('#8a5030', x + 2, 25, a - 4, 1); P.R(OUT, x + a / 2 - 4, 17, 9, 4); P.R(GOLD, x + a / 2 - 3, 18, 7, 2); P.R('#fff0b0', x + a / 2 - 3, 18, 7, 1); }
      P.R('#7d4a30', 1, 31, 126, 1);
      /* the lamp and a mug, at its back edge */
      P.R('#3a2a50', 117, -3, 11, 3); P.ln('#3a2a50', 122, -3, 126, -14, 2); P.ln('#3a2a50', 126, -14, 119, -22, 2); P.poly('#3f8ad0', [111, -17, 121, -25, 125, -20, 115, -12]); P.R('#fff0b0', 112, -14, 5, 2); P.glow('#ffd27a', 113, -10, 26, 0.6);
    } },
    { at: [43, 13, 44, 14], m: [0, 5, 0, 0], paint(P, w, h) {   /* the ball pit in the floor */
      P.R('#2f4f9a', 0, 0, 32, 32); const r = rnd(3), C = ['#ff5a6a', '#ffd23a', '#4ad07a', '#4aa8ff', '#c87af0']; for (let y = 28; y >= 2; y -= 6) for (let x = 3 + (y % 4); x < 34; x += 7) { const c = C[Math.floor(r(5))]; P.disc(lit(c, -0.35), x, y, 4); P.disc(c, x - 1, y - 1, 3); P.R('#ffffff', x - 2, y - 3, 1, 1); } P.R('rgba(20,8,40,.3)', 0, 14, 32, 18);
    } },
    { at: [93, 9, 103, 11], deco: true, m: [6, 78, 6, 0], paint(P) {   /* the tall bookcase he climbs: its back board, behind the shelves */
      const c = '#4a2f4c'; for (const [x, y, b] of [[0, 8, 48], [64, -24, 48], [128, -56, 48]]) { P.R(OUT, x - 5, y - 20, b + 10, 68 - y); P.R(c, x - 4, y - 19, b + 8, 67 - y); P.R('#2f1e38', x, y - 15, b, 63 - y); P.R('#7d5068', x - 4, y - 19, b + 8, 1); P.R('#7d5068', x - 4, y - 19, 1, 67 - y); for (let q = y + 24, n = 0; q < 48; q += 20, n++) { books(P, x + 1, q, b - 2, 12, x + n * 7 + 3); P.R('#6a4460', x - 3, q, b + 6, 3); P.R('#a87a8a', x - 3, q, b + 6, 1); } P.R('rgba(32,20,60,.34)', x - 4, y - 19, b + 8, 67 - y); }
    } }
  ];

  /* ======================= 1-2 THE LIVING ROOM: late morning, the couch is a mountain ======================= */
  function frame(P, x, y, w, h, c, art) { P.R('rgba(10,20,30,.28)', x + 1, y + 2, w + 3, h + 3); P.R(OUT, x - 3, y - 3, w + 6, h + 6); P.R(c, x - 2, y - 2, w + 4, h + 4); P.R(lit(c, 0.45), x - 2, y - 2, w + 4, 1); P.R(lit(c, -0.4), x - 2, y + h + 1, w + 4, 1); art(x, y, w, h); }
  const face = (P, x, y, skin, hair, shirt) => { P.R(shirt, x - 3, y + 4, 8, 5); P.R(hair, x - 3, y - 4, 8, 7); P.R(skin, x - 2, y - 2, 6, 6); P.R(hair, x - 2, y - 3, 6, 2); P.R(OUT, x - 1, y, 1, 1); P.R(OUT, x + 2, y, 1, 1); P.R(lit(skin, -0.3), x, y + 2, 2, 1); };
  function wallHigh(P, w, seed, cols, kinds) {   /* the upper half of a room: a tall phone sees it all the time */
    const r = rnd(seed); for (let x = 30, n = 0; x < w - 150; n++) { const l = 90 + Math.floor(r(50)); S.shelfHigh(P, x, -60 - (n % 3) * 34, l, kinds.slice(n % kinds.length).concat(kinds), { cols: cols }); x += l + 40 + Math.floor(r(50)); }
  }
  function livingWall(P, w) {
    P.fadeV(0, -200, w, 392, ['#10282f', '#173a40', '#1f4d50', '#28605e', '#2f6c66'], 34);
    for (let x = 0; x < w; x += 20) { P.R('rgba(190,240,220,.05)', x, -200, 10, 336); P.R('rgba(6,20,30,.16)', x + 10, -200, 1, 336); }
    for (let y = -190, n = 0; y < 128; y += 20, n++) for (let x = (n % 2) * 20 + 5; x < w; x += 40) { P.R('rgba(236,206,130,.26)', x, y - 3, 1, 7); P.R('rgba(236,206,130,.26)', x - 2, y, 5, 1); P.R('rgba(236,206,130,.16)', x - 1, y - 2, 3, 5); }
    P.R('#1c4144', 0, 140, w, 52); P.R('#7aa890', 0, 137, w, 4); P.R('#b8dcb8', 0, 137, w, 1); P.R('#12292f', 0, 141, w, 1);
    for (let x = 4; x < w; x += 40) { P.R('#2a5756', x, 146, 34, 34); P.R('#4a7f74', x, 146, 34, 1); P.R('#4a7f74', x, 146, 1, 34); P.R('#112a30', x, 179, 34, 1); P.R('#112a30', x + 33, 146, 1, 34); }
    P.R('#326460', 0, 184, w, 8); P.R('#5f9a88', 0, 184, w, 1); P.R('#0f262c', 0, 183, w, 1);
    S.crown(P, w, -200, '#0c2028', '#6a9a86'); wallHigh(P, w, 21, ['#c8465a', '#e0a03c', '#4a86c8', '#d8d0c0', '#a868a8'], ['book', 'jug', 'plant', 'boat', 'book', 'lamp', 'cup']);
    windowAt(P, 60, 40, 118, 84, '#b8503c');
    /* the reading chair by the window, and a big plant */
    const leaf = (x, y, dx, dy, c) => { P.ln('#1c4a3a', x, y, x + dx, y + dy, 3); P.ln(lit(c, 0.1), x, y, x + dx, y + dy, 1); P.oval(lit(c, -0.45), x + dx, y + dy, 9, 7); P.oval(c, x + dx, y + dy - 1, 8, 6); P.ln(lit(c, 0.3), x + dx - 6, y + dy + 1, x + dx + 6, y + dy - 3, 1); P.R(lit(c, -0.45), x + dx - 5, y + dy - 6, 1, 4); P.R(lit(c, -0.45), x + dx + 3, y + dy + 2, 1, 4); };
    for (const [dx, dy, c] of [[-22, -34, '#3a8a58'], [20, -40, '#46985e'], [-10, -56, '#58ac68'], [12, -66, '#4a9e60'], [-26, -14, '#348054'], [26, -16, '#3f8e5a'], [2, -30, '#5cb06a']]) leaf(228, 166, dx, dy, c);
    P.poly(OUT, [215, 164, 241, 164, 237, 189, 219, 189]); P.poly('#c8784c', [216, 165, 240, 165, 236, 188, 220, 188]); P.R('#e8a070', 215, 164, 26, 4); P.R('#8a4a30', 219, 168, 18, 1); P.R('#ffcf9a', 220, 172, 1, 14);
    /* the fireplace: his baby pictures on the mantel, a small fire */
    const fx = 300; P.R(OUT, fx - 1, 86, 118, 106); for (let y = 88, n = 0; y < 192; y += 6, n++) for (let x = -((n % 2) * 6); x < 116; x += 12) { const a = Math.max(0, x), b = Math.min(116, x + 11), c = lit('#a85a48', ((x * 7 + n * 5) % 7 - 3) * 0.05); P.R(c, fx + a, y, b - a, 5); P.R(lit(c, 0.2), fx + a, y, b - a, 1); }
    P.R(OUT, fx + 27, 126, 62, 66); P.R('#5a2c2c', fx + 24, 122, 68, 5); P.R('#d08a68', fx + 24, 122, 68, 1); P.poly('#22121c', [fx + 28, 192, fx + 28, 136, fx + 38, 127, fx + 78, 127, fx + 88, 136, fx + 88, 192]); P.glow('#ff8a3a', fx + 58, 178, 60, 0.75); P.R('#5a3020', fx + 38, 180, 40, 6); P.R('#8a5030', fx + 38, 180, 40, 1); P.R('#4a2418', fx + 44, 174, 30, 6); P.R('#a86a40', fx + 44, 174, 30, 1);
    P.R(OUT, fx - 10, 79, 136, 10); P.R('#c08a5a', fx - 9, 80, 134, 8); P.R('#ffdca0', fx - 9, 80, 134, 1); P.R('#8a5a38', fx - 9, 86, 134, 2); P.R('rgba(20,8,20,.4)', fx, 89, 116, 4);
    frame(P, fx + 8, 56, 20, 20, '#d8b060', (x, y, a, b) => { P.R('#a8d8e8', x, y, a, b); P.R('#7ab868', x, y + 14, a, 6); face(P, x + 6, y + 9, '#c8906a', '#2a1a18', '#d8465a'); face(P, x + 14, y + 11, '#d8a078', '#3a2418', '#4a86c8'); }); frame(P, fx + 88, 58, 18, 18, '#a8b8c8', (x, y, a, b) => { P.R('#f4d8b0', x, y, a, b); face(P, x + 8, y + 8, '#c8906a', '#2a1a18', '#58a878'); });
    P.R(OUT, fx + 46, 48, 28, 31); P.disc(OUT, fx + 60, 50, 15); P.R('#7a4a30', fx + 47, 50, 26, 28); P.disc('#7a4a30', fx + 60, 50, 13); P.disc('#fff4dc', fx + 60, 54, 10); P.disc('#e8d0a0', fx + 60, 54, 1); for (const [a, b] of [[0, -8], [8, 0], [0, 8], [-8, 0]]) P.R('#7a4a30', fx + 60 + a, 54 + b, 1, 1); P.ln(OUT, fx + 60, 54, fx + 60, 48, 1); P.ln(OUT, fx + 60, 54, fx + 64, 56, 1);
    P.R('#c8465a', fx + 34, 70, 6, 9); P.R('#ffb0a0', fx + 34, 70, 1, 9); P.R('#4a9a5a', fx + 35, 62, 1, 8); P.R('#4a9a5a', fx + 38, 60, 1, 10); P.disc('#ffe08a', fx + 35, 61, 2); P.disc('#ff9ab8', fx + 38, 59, 2);
    /* the big painting: mountains and a lake */
    frame(P, 462, 42, 96, 56, '#d8a848', (x, y, a, b) => P.clip(x, y, a, b, () => { P.fadeV(x, y, a, b, ['#5a86c8', '#f0b8a0', '#ffe0b0'], 7); P.disc('#fff0c0', x + 66, y + 20, 7); S.peak(P, x + 24, y + 42, 70, 34, '#6a78b0', { snow: '#ffffff', n: 2 }); S.peak(P, x + 72, y + 42, 64, 26, '#7a84b8', { snow: '#ffffff', n: 5 }); P.R('#4a8ab0', x, y + 41, a, 15); for (let q = 0; q < 14; q++) P.R(q % 2 ? '#8ac0d8' : '#ffd8a8', x + (q * 29) % 88, y + 43 + (q * 5) % 11, 7, 1); for (let q = 2; q < a; q += 9) S.pine(P, x + q, y + 48, 11 + q % 5, '#2f6a58', {}); }));
    P.R(OUT, 480, 128, 62, 14); P.R('#8a5a3c', 481, 129, 60, 12); P.R('#c89060', 481, 129, 60, 1); for (const x of [484, 534]) { P.R(OUT, x - 1, 141, 6, 51); P.R('#8a5a3c', x, 141, 4, 51); } P.R('#6a3e2a', 498, 133, 26, 6); P.disc('#ffd98a', 511, 136, 1); P.oval('#e8e0f0', 494, 122, 7, 6); P.R('#4a86c8', 489, 122, 11, 1); P.ln('#46985e', 494, 116, 489, 104, 1); P.ln('#46985e', 494, 116, 499, 102, 1); P.disc('#ff8ab0', 489, 103, 3); P.disc('#ffd35c', 499, 101, 3); P.disc('#ffffff', 494, 108, 3); P.R('#d8465a', 516, 120, 18, 8); P.R('#fff0d8', 517, 121, 16, 1); P.R('#4a9a6a', 518, 116, 15, 4);
    windowAt(P, 630, 40, 118, 84, '#b8503c');
    /* the old clock that only tells party time */
    P.R(OUT, 806, 38, 40, 154); P.poly(OUT, [804, 38, 826, 22, 848, 38]); P.R('#7a4630', 807, 39, 38, 152); P.poly('#a8683e', [808, 38, 826, 25, 844, 38]); P.R('#b8784a', 807, 39, 38, 1); P.R('#b8784a', 807, 39, 2, 152); P.R('#5a3020', 842, 39, 3, 152); P.disc(OUT, 826, 58, 14); P.disc('#fff2d8', 826, 58, 12); for (let q = 0; q < 12; q++) P.R('#7a4630', 826 + Math.round(Math.cos(q * PI6) * 10), 58 + Math.round(Math.sin(q * PI6) * 10), 1, 1); P.R(OUT, 814, 80, 24, 72); P.R('#2a1820', 815, 81, 22, 70); P.R('#5a3020', 810, 160, 32, 26); P.R('#c08a58', 810, 160, 32, 1); P.R('#8a5236', 814, 164, 24, 18);
    /* the record player, and records leaning by it */
    P.R(OUT, 886, 140, 76, 9); P.R('#8a5a3c', 887, 141, 74, 7); P.R('#d8a068', 887, 141, 74, 1); for (const x of [890, 952]) { P.R(OUT, x - 1, 148, 7, 44); P.R('#7a4a30', x, 148, 5, 44); } P.R('#5a3424', 895, 172, 57, 3); for (let q = 0; q < 12; q++) P.R(['#d8465a', '#4a86c8', '#e0a03c', '#58a878', '#e8e0f0'][q % 5], 897 + q * 4, 154 + (q * 3) % 4, 3, 18 - (q * 3) % 4); P.R(OUT, 902, 128, 34, 13); P.R('#c87848', 903, 129, 32, 11); P.R('#ffb880', 903, 129, 32, 1); P.oval(OUT, 917, 127, 14, 3); P.oval('#3a3450', 917, 126, 13, 2); P.R('#d8465a', 915, 125, 5, 1); P.poly(OUT, [928, 126, 934, 104, 952, 88, 962, 104, 942, 114, 934, 126]); P.poly('#e0b04a', [930, 125, 935, 106, 951, 91, 959, 103, 941, 112, 933, 125]); P.poly('#fff0a8', [936, 107, 951, 92, 953, 95, 939, 108]);
    frame(P, 884, 48, 26, 34, '#c8a060', (x, y, a, b) => { P.R('#d8e8d0', x, y, a, b); P.disc('#ffd35c', x + 18, y + 8, 4); P.R('#8ac068', x, y + 24, a, 10); P.R('#ffffff', x + 6, y + 16, 12, 8); P.R('#2a2030', x + 6, y + 18, 4, 4); P.R('#ffffff', x + 16, y + 12, 5, 5); P.R('#2a2030', x + 19, y + 13, 1, 1); P.R('#2a2030', x + 7, y + 24, 2, 5); P.R('#2a2030', x + 15, y + 24, 2, 5); }); frame(P, 928, 42, 30, 24, '#8a9ab8', (x, y, a, b) => { P.R('#8ac8e8', x, y, a, b); P.R('#f4f8ff', x, y + 17, a, 7); face(P, x + 8, y + 12, '#c8906a', '#2a1a18', '#d8465a'); face(P, x + 17, y + 13, '#d8a078', '#1b1220', '#e0a03c'); face(P, x + 25, y + 12, '#c8906a', '#3a2418', '#8a58b8'); });
    /* the family has hung the letters up already */
    const T1 = 'HAPPY BIRTHDAY KINAN', C1 = ['#d8465a', '#e8a83c', '#4a9a6a', '#4a86c8', '#a868c8']; let n = 0; for (const x0 of [200, 566]) { n = 0; P.hang('#f0e0c8', x0 - 8, 19, x0 + 252, 19, 14, 0); for (let i = 0; i < T1.length; i++) { if (T1[i] === ' ') continue; const f = (i * 12 + 14) / 260, x = x0 - 2 + i * 12, y = Math.round(19 + Math.sin(f * Math.PI) * 14), c = C1[n++ % 5]; P.R(OUT, x - 1, y, 11, 15); P.R(c, x, y + 1, 9, 13); P.R(lit(c, 0.4), x, y + 1, 9, 1); P.big(T1[i], x + 2, y + 4, '#fff6e4'); } }
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(16,44,56,.30)'; P.g.fillRect(0, -200, w, 400); P.g.restore(); P.dark(w / 2, 192, w * 0.7, 0.22, 60);
  }
  const PI6 = Math.PI / 6, walnut = tiles.wood({ wood: '#7e4b36', top: '#dc9c5e', brick: '#d8784a', shelf: '#b9784a', legs: '#d8a040' });
  /* the couch hills: [from, to, colour] */
  const COUCH = [[6, 19, '#3f74b8'], [29, 34, '#e0a03c'], [36, 41, '#d0546a'], [83, 99, '#3f9478']], couchAt = (tx) => COUCH.find((q) => tx >= q[0] && tx <= q[1]);
  function living(P, t, tx, ty, i) {
    const c = t === 1 && ty <= 11 && i.real && couchAt(tx); if (!c) return walnut(P, t, tx, ty, i);
    const C = c[2], n = (tx - c[0]) % 3, s = ty % 2; P.R(C, 0, 0, 16, 16); P.R(lit(C, 0.1), n === 0 ? 2 : 0, 2, 14, 5); P.R(lit(C, -0.13), 0, 11, 16, 5); if (n === 0) { P.R(lit(C, -0.45), 0, 0, 1, 16); P.R(lit(C, 0.24), 1, 0, 1, 16); } if (n === 2) P.R(lit(C, -0.22), 15, 0, 1, 16); P.R(lit(C, -0.4), 0, 15, 16, 1); if (n === 1 && s) { P.R(lit(C, -0.5), 7, 8, 3, 3); P.R(lit(C, 0.4), 7, 8, 2, 1); P.R(lit(C, -0.25), 4, 9, 3, 1); P.R(lit(C, -0.25), 10, 9, 3, 1); } for (let q = i.h % 5; q < 16; q += 5) P.R(lit(C, 0.18), q, 4 + (q + i.h) % 8, 1, 1);
    if (i.l) P.R(lit(C, 0.35), 0, 0, 1, 16); if (i.r) P.R(lit(C, -0.5), 15, 0, 1, 16);
    if (i.u) { P.R(OUT, 0, 0, 16, 1); P.R(lit(C, 0.5), 0, 1, 16, 1); P.R(lit(C, 0.28), 0, 2, 16, 3); P.R(lit(C, -0.35), 0, 6, 16, 1); for (let q = 1; q < 16; q += 4) P.R(lit(C, 0.7), q, 5, 2, 1); }
  }
  const legs = (P, xs, y, h, c) => { for (const x of xs) { P.R(OUT, x - 1, y, 6, h); P.R(c, x, y, 4, h); P.R(lit(c, 0.4), x, y, 1, h); P.R(lit(c, -0.3), x + 3, y, 1, h); } };
  const pillow = (P, x, y, c) => { P.round(OUT, x - 1, y - 1, 22, 16); P.round(c, x, y, 20, 14); P.R(lit(c, 0.35), x + 2, y, 16, 1); P.R(lit(c, -0.25), x + 1, y + 12, 18, 1); P.star(lit(c, 0.6), x + 10, y + 7, 2); };
  const dress12 = [
    { at: [8, 7, 17, 9], deco: true, m: [22, 0, 22, 32], paint(P) {   /* the back of the couch */
      const c = '#2c558e'; P.round(OUT, -1, 13, 162, 66); P.round(c, 0, 14, 160, 64); P.R(lit(c, 0.22), 2, 14, 156, 1); P.R(lit(c, 0.1), 0, 16, 160, 5); for (let x = 20; x < 160; x += 20) { P.R(lit(c, -0.3), x, 20, 1, 30); P.disc(lit(c, -0.4), x - 10, 30, 1); } pillow(P, 18, 20, '#c89448'); pillow(P, 122, 20, '#b04a5e'); P.round('rgba(16,30,52,.34)', 0, 14, 160, 64); } },
    { at: [86, 6, 97, 8], deco: true, m: [10, 0, 10, 48], paint(P) {   /* the back of the big sectional */
      const c = '#2b6c5a'; P.round(OUT, 23, 13, 154, 82); P.round(c, 24, 14, 152, 80); P.R(lit(c, 0.22), 26, 14, 148, 1); P.R(lit(c, 0.1), 24, 16, 152, 5); for (let x = 44; x < 176; x += 20) { P.R(lit(c, -0.3), x, 20, 1, 30); P.disc(lit(c, -0.4), x - 10, 30, 1); } pillow(P, 36, 21, '#c89448'); P.round('rgba(12,34,44,.36)', 24, 14, 152, 80); } },
    { at: [58, 10, 69, 10], m: [3, 0, 3, 16], paint(P, w) {   /* the coffee table: under it or over it */
      legs(P, [2, 60, 126, 184], 12, 20, '#8a5535'); P.R('rgba(16,8,30,.35)', 6, 16, 180, 4);
      P.R(OUT, -3, 0, w + 6, 10); P.R('#c07f4c', -2, 1, w + 4, 8); P.R('#ffe0a8', -2, 1, w + 4, 1); P.R('#dea26a', -2, 2, w + 4, 2); P.R('#8a5535', -2, 8, w + 4, 1); P.R(OUT, 3, 9, w - 6, 7); P.R('#8a5535', 4, 10, w - 8, 5); P.R('#a86c42', 4, 10, w - 8, 1);
      P.R('#d8465a', 62, 1, 68, 11); P.R('#ff9a9a', 62, 1, 68, 1); P.R('#8a2a40', 62, 11, 68, 1); for (let x = 64; x < 130; x += 6) { P.R('#ffd98a', x, 9, 2, 1); P.R('#ffd98a', x, 12, 1, 3); P.R('#ffd98a', x + 3, 12, 1, 2); } for (let x = 70; x < 126; x += 14) P.star('#ffe6b0', x, 6, 2);   /* the runner */
    } },
    { at: [116, 10, 117, 11], m: [2, 0, 1, 0], paint(P, w, h) {   /* the side table */
      P.R(OUT, -2, 0, 35, 7); P.R('#c07f4c', -1, 1, 33, 5); P.R('#ffe0a8', -1, 1, 33, 1); P.R(OUT, 1, 6, 30, 26); P.box('#9a6040', 2, 7, 28, 24); P.box('#b87a50', 5, 10, 22, 8); P.box('#b87a50', 5, 21, 22, 8); for (const y of [13, 24]) { P.R(OUT, 13, y, 7, 3); P.R('#ffd98a', 14, y, 5, 2); } } },
    { at: [118, 9, 127, 10], m: [2, 0, 2, 16], paint(P, w) {   /* the TV unit */
      legs(P, [2, 154], 30, 18, '#5a3424'); P.R('rgba(16,8,30,.3)', 6, 33, 148, 3); P.R(OUT, -2, 0, w + 4, 33); P.R('#6a4232', -1, 1, w + 2, 31); P.R('#d8a068', -1, 1, w + 2, 1); P.R('#a87048', -1, 2, w + 2, 3); P.R('#3a2220', -1, 5, w + 2, 1); P.R('#3a2220', -1, 30, w + 2, 2);
      for (const [x, q] of [[34, 40], [78, 40], [122, 34]]) { P.R(OUT, x, 8, q, 21); P.R('#8a5a40', x + 1, 9, q - 2, 19); P.R('#b88058', x + 1, 9, q - 2, 1); } books(P, 38, 27, 30, 14, 5); P.R('#2a2438', 82, 14, 32, 12); P.R('#6a6484', 82, 14, 32, 1); P.R('#58e0a0', 86, 21, 2, 2); P.R('#ff6a6a', 90, 21, 2, 2); P.R('#c8c0e0', 98, 19, 12, 4); P.R(OUT, 127, 14, 22, 12); P.R('#e8e0f0', 128, 15, 20, 10); P.R('#4a86c8', 131, 18, 4, 4); P.R('#d8465a', 140, 18, 4, 4); } },
    { at: [122, 7, 124, 8], m: [5, 4, 5, 0], paint(P) {   /* the TV */
      P.ln(OUT, 18, -4, 12, -4, 1); P.R(OUT, -5, -1, 58, 31); P.R('#4a4462', -4, 0, 56, 29); P.R('#9a94b8', -4, 0, 56, 1); P.R('#141026', -1, 3, 50, 23); P.fadeV(0, 4, 48, 21, ['#4a9ae0', '#bfe8ff'], 5); P.R('#f4f8ff', 0, 19, 48, 6); P.R(OUT, 16, 29, 16, 3); P.R('#6a6484', 17, 29, 14, 2); P.R('#ff5a5a', 46, 27, 2, 1); },
      live(P, t) { const k = (t >> 1) % 60, x = k < 30 ? 6 + k : 66 - k; P.R('#d8465a', x, 14, 5, 6); P.R('#c8906a', x + 1, 10, 4, 4); P.R('#2a1a18', x + 1, 9, 4, 2); P.ln('#c08a58', x + (k < 30 ? 5 : -1), 15, x + (k < 30 ? 9 : -4), 21, 1); P.R('#1b1220', x + (k < 30 ? 11 : -7), 21, 3, 2); P.R('rgba(255,255,255,.14)', 0, 4 + (t >> 2) % 21, 48, 1); } },
    { at: [92, 6, 94, 6], m: [8, 0, 8, 34], paint(P) {   /* the floor lamp: its shade is the step up to the heart */
      P.glow('#ffd27a', 24, 24, 34, 0.55, 24); P.R(OUT, 22, 24, 5, 26); P.R('#c89a48', 23, 24, 3, 26); P.R('#ffe6a0', 23, 24, 1, 26); P.poly(OUT, [-1, 0, 49, 0, 56, 27, -8, 27]); P.poly('#ffd68a', [0, 1, 48, 1, 54, 26, -6, 26]); P.poly('#fff0c0', [4, 1, 20, 1, 16, 26, 0, 26]); P.R('#c8645a', -6, 23, 60, 3); P.R('#c8645a', 0, 1, 48, 2); P.R('#ffffff', 0, 1, 48, 1); for (let x = -4; x < 54; x += 5) P.R('#e8a04a', x, 27, 2, 3); } },
    { at: [147, 5, 150, 5], m: [3, 0, 3, 62], paint(P) {   /* the coat shelf */
      P.R(OUT, -3, 0, 70, 9); P.R('#c07f4c', -2, 1, 68, 7); P.R('#ffe0a8', -2, 1, 68, 1); P.R('#8a5535', -2, 7, 68, 1); P.R('#6a4232', 0, 9, 64, 8); P.R('#8a5a40', 0, 9, 64, 1);
      for (const [x, c, l] of [[3, '#d0546a', 40], [21, '#3f74b8', 48], [40, '#e0a03c', 36]]) { P.R('#ffd98a', x + 6, 12, 3, 4); P.poly(OUT, [x + 7, 14, x - 2, 22, x - 3, 17 + l, x + 19, 17 + l, x + 17, 22]); P.poly(c, [x + 7, 15, x - 1, 23, x - 2, 16 + l, x + 18, 16 + l, x + 16, 23]); P.R(lit(c, -0.35), x + 7, 20, 1, l - 5); P.R(lit(c, 0.3), x, 24, 1, l - 9); for (let q = 0; q < 3; q++) P.R('#ffe9b0', x + 9, 24 + q * 7, 1, 1); } P.R('#58a878', 57, 14, 4, 34); P.R('#a8e0b8', 57, 14, 1, 34); P.R('#58a878', 55, 40, 3, 14); } }
  ];
  function basement(P, w, h) {   /* under the living room: the pipes, the washing, and the city he builds down there */
    const r = rnd(12); P.fadeV(0, 0, w, h, ['#4a3036', '#33253e', '#221b3a', '#17132e'], 20); for (let x = 0; x < w; x += 54) { P.R('#6a4232', x, 0, 13, 22); P.R('#95603c', x, 0, 13, 1); P.R('#3a2228', x + 11, 0, 2, 22); }
    P.R(OUT, 0, 21, w, 2); const wall = (y, hh, c) => { P.R(c, 0, y, w, hh); for (let q = y; q < y + hh; q += 10) { P.R(lit(c, -0.2), 0, q + 9, w, 1); for (let x = ((q / 10) % 2) * 12; x < w; x += 24) P.R(lit(c, -0.2), x, q, 1, 9); } }; wall(23, 130, '#4c4468');
    P.R(OUT, 0, 34, w, 9); P.R('#c07048', 0, 35, w, 7); P.R('#ffc090', 0, 36, w, 1); for (let x = 30; x < w; x += 120) { P.R(OUT, x, 31, 10, 15); P.R('#d88a5c', x + 1, 32, 8, 13); P.R(OUT, x + 2, 45, 6, 108); P.R('#a85c3c', x + 3, 45, 4, 108); }
    P.R('#6a5a70', 0, 153, w, 8); P.R('#9a88a0', 0, 153, w, 1); P.R(OUT, 0, 161, w, 1);
    P.glow('#ffb45c', 110, 80, 90, 0.5); P.R(OUT, 108, 42, 2, 18); P.disc('#ffe9a8', 109, 63, 4); P.round(OUT, 58, 104, 44, 49); P.round('#d8dcf0', 59, 105, 42, 47); P.disc(OUT, 80, 131, 16); P.disc('#7ac0e8', 80, 131, 13); P.oval('#d0546a', 77, 135, 8, 5); P.R('#ffe08a', 82, 128, 8, 4); P.R('#58a878', 63, 108, 8, 4); P.R(OUT, 85, 109, 12, 3); P.poly('#c89458', [116, 130, 152, 130, 147, 152, 121, 152]); for (let q = 118; q < 150; q += 4) P.R('#8a5a34', q, 132, 1, 19); P.oval('#e8e0f4', 128, 128, 10, 6); P.oval('#d0546a', 140, 127, 9, 6);
    /* a brick city on its table */
    P.glow('#8ad0ff', 330, 110, 110, 0.4); P.R(OUT, 236, 133, 200, 7); P.R('#a86c42', 237, 134, 198, 5); P.R('#e0a870', 237, 134, 198, 1); for (const x of [246, 420]) { P.R(OUT, x, 140, 7, 13); P.R('#8a5535', x + 1, 140, 5, 13); } P.R('#58b058', 240, 130, 192, 3); for (const [x, b, hh, c] of [[246, 22, 50, '#d8465a'], [274, 18, 34, '#f0b83c'], [298, 26, 62, '#3f8ad0'], [330, 20, 42, '#e8e0f0'], [356, 24, 54, '#58a878'], [386, 18, 30, '#e8783c'], [408, 20, 46, '#a868c8']]) { P.R(OUT, x - 1, 129 - hh, b + 2, hh + 1); P.R(c, x, 130 - hh, b, hh); for (let q = 0; q < b - 2; q += 5) { P.R(c, x + 1 + q, 127 - hh, 3, 3); P.R(lit(c, 0.4), x + 1 + q, 127 - hh, 3, 1); } for (let y = 134 - hh; y < 126; y += 8) for (let q = 3; q < b - 3; q += 6) P.R((q + y) % 4 ? '#fff0b0' : lit(c, -0.4), x + q, y, 3, 4); P.R(lit(c, 0.35), x, 130 - hh, 1, hh); }
    P.R('#7a6480', 458, 70, 46, 3); P.R('#7a6480', 458, 100, 46, 3); for (const y of [70, 100]) for (let q = 0; q < 4; q++) { P.R(OUT, 459 + q * 11, y - 15, 10, 15); P.R(['#e8a03c', '#c8465a', '#78a848', '#a868a8'][(q + y) % 4], 460 + q * 11, y - 11, 8, 11); P.R('#d8d0e0', 460 + q * 11, y - 14, 8, 3); P.R('rgba(255,255,255,.4)', 461 + q * 11, y - 10, 1, 8); }
    for (let i = 0; i < 70; i++) { const x = r(w), y = 170 + r(240), k = 3 + r(6); P.oval('#120e26', x, y + 1, k + 1, k * 0.7 + 1); P.oval(['#5a5078', '#4a4468', '#6a5a80'][i % 3], x, y, k, k * 0.7); P.R('rgba(255,240,220,.22)', x - k * 0.4, y - k * 0.4, k * 0.6, 1); }
    P.g.save(); P.g.globalAlpha = 0.85; const B0 = '#e0d4c0'; P.oval(B0, 170, 260, 14, 9); P.R('#17132e', 164, 256, 5, 4); P.R(B0, 180, 262, 12, 4); for (let q = 0; q < 5; q++) P.R('#17132e', 181 + q * 2, 266, 1, 2); P.ln(B0, 158, 264, 60, 290, 3); for (let q = 0; q < 9; q++) { P.ln(B0, 150 - q * 10, 267 + q * 2.6, 146 - q * 10, 284 + q * 2 + Math.sin(q / 8 * 3.1) * 12, 2); } P.g.restore();   /* and a dinosaur nobody has noticed yet */
    P.text('SHH', 200, 240, '#c8b8e0');
  }

  /* ======================= 1-3 THE KITCHEN: breakfast chaos in the sun ======================= */
  const CREAM = '#f6e6c4', TEAL = '#3f9a98';
  const cupboard = (P, x, y, w, h, c, open) => { P.R(OUT, x - 1, y - 1, w + 2, h + 2); P.R(c, x, y, w, h); P.R(lit(c, 0.35), x, y, w, 1); P.R(lit(c, -0.3), x, y + h - 1, w, 1); const n = Math.max(1, Math.round(w / 26)), b = w / n; for (let k = 0; k < n; k++) { const X = Math.round(x + k * b), W = Math.round(b); P.R(lit(c, -0.35), X, y, 1, h); if (open && k === open - 1) { P.R(lit(c, -0.6), X + 3, y + 3, W - 6, h - 6); for (let q = y + 14; q < y + h - 2; q += 13) { P.R(c, X + 3, q, W - 6, 2); for (let z = 0; z < 3; z++) { P.R(['#ffffff', '#ffd35c', '#ff9a8a'][z], X + 5 + z * 6, q - 6, 5, 6); P.R(['#c8d8e8', '#c89a2c', '#c85a4a'][z], X + 5 + z * 6, q - 1, 5, 1); } } } else { P.R(lit(c, -0.2), X + 3, y + 3, W - 6, h - 6); P.R(lit(c, 0.1), X + 4, y + 4, W - 8, h - 8); P.R(lit(c, 0.3), X + 4, y + h - 5, W - 8, 1); P.R('#ffd98a', X + (k % 2 ? 5 : W - 7), y + h / 2 - 3, 2, 6); } } };
  function kitchenWall(P, w) {
    P.fadeV(0, -200, w, 392, ['#7a3a2c', '#a8583a', '#d08850', '#eab872', '#f4d08e'], 34); for (let x = 0; x < w; x += 32) { P.R('rgba(255,255,255,.08)', x, -200, 16, 292); for (let y = -190; y < 84; y += 26) { P.R('rgba(190,80,50,.24)', x + 22 + (y / 26 % 2) * 2, y, 3, 3); P.R('rgba(70,130,80,.24)', x + 23, y - 3, 1, 3); } }
    S.crown(P, w, -200, '#5a2a24', '#f0d8a8'); wallHigh(P, w, 33, ['#d8564a', '#4a86b8', '#fff2dc', '#7ab058', '#e8a84a'], ['jug', 'plant', 'box', 'jug', 'book', 'plant', 'bear']);
    /* the tiles behind the stove */
    P.R('#b8d8cc', 0, 92, w, 60); for (let y = 92, n = 0; y < 152; y += 10, n++) for (let x = (n % 2) * 8 - 16; x < w; x += 16) { const c = lit('#bcdcd0', ((x * 3 + n * 7) % 7 - 3) * 0.03); P.R(c, x, y, 15, 9); P.R('#e0f4ea', x, y, 15, 1); P.R('#8ab0a8', x + 15, y, 1, 10); P.R('#8ab0a8', x, y + 9, 16, 1); if ((x / 16 + n * 3) % 9 === 0) { P.R('#f0a848', x + 6, y + 3, 3, 3); P.R('#4a9a90', x + 5, y + 4, 5, 1); P.R('#4a9a90', x + 7, y + 2, 1, 5); } } P.R('#4a7a78', 0, 90, w, 2);
    /* the long counter at the back */
    P.R(OUT, 0, 149, w, 43); P.R('#2f7478', 0, 150, w, 42); P.R('#e8dcd0', 0, 148, w, 6); P.R('#ffffff', 0, 148, w, 1); P.R('#a89a98', 0, 153, w, 1); P.R('rgba(10,30,40,.35)', 0, 154, w, 3); for (let x = 0; x < w; x += 30) { P.R('#1c4c54', x, 154, 1, 38); P.R('#3a8486', x + 4, 159, 22, 28); P.R('#5aa4a0', x + 4, 159, 22, 1); P.R('#225c62', x + 4, 186, 22, 1); P.R('#e0b060', x + 13, 162, 5, 1); } P.R('#17363e', 0, 188, w, 4);
    cupboard(P, 14, 20, 78, 50, TEAL, 2); cupboard(P, 330, 20, 104, 50, TEAL, 3); cupboard(P, 660, 20, 78, 50, TEAL, 1); cupboard(P, 880, 20, 78, 50, TEAL, 2);
    /* a window on the garden, herbs on the sill */
    const win = (x) => { P.glow('#ffe6a0', x + 45, 80, 100, 0.4); P.R(OUT, x - 6, 24, 102, 84); P.R('#fff2dc', x - 5, 25, 100, 82); P.R('#d8b898', x - 1, 29, 92, 74); P.hole(x, 30, 90, 72); P.R('#fff2dc', x + 43, 30, 4, 72); P.R('#d8b898', x + 46, 30, 1, 72); P.R('#fff2dc', x, 62, 90, 3); P.poly('rgba(255,255,255,.2)', [x + 6, 102, x + 18, 102, x + 40, 65, x + 28, 65]); for (let q = 0; q < 90; q += 6) { const c = (q / 6) % 2 ? '#d8564a' : '#fff2e0'; P.R(c, x + q, 28, 6, 12 + (q / 6) % 2 * 2); P.R(lit(c, -0.2), x + q, 38, 6, 2); } P.R('#a8683e', x - 5, 26, 100, 2); P.R(OUT, x - 10, 106, 110, 6); P.R('#e8c49a', x - 9, 107, 108, 4); P.R('#fff2d8', x - 9, 107, 108, 1); for (const [q, c] of [[8, '#d8704a'], [34, '#4a86b8'], [66, '#d8a03c']]) { P.poly(OUT, [x + q - 1, 96, x + q + 15, 96, x + q + 13, 107, x + q + 1, 107]); P.poly(c, [x + q, 97, x + q + 14, 97, x + q + 12, 106, x + q + 2, 106]); P.R(lit(c, 0.35), x + q, 97, 14, 1); for (let z = 0; z < 7; z++) { P.R('#3f8a4a', x + q + 1 + z * 2, 97 - 4 - (z * 5) % 7, 1, 5 + (z * 5) % 7); P.R('#6cc060', x + q + (z * 2), 92 - (z * 5) % 7, 3, 2); } } }; win(126); win(772);
    /* the stove: the porridge is on, the hood over it */
    P.poly(OUT, [246, 98, 260, 60, 262, -200, 294, -200, 296, 60, 310, 98]); P.poly('#c8d4dc', [248, 97, 262, 60, 264, -200, 292, -200, 294, 60, 308, 97]); P.poly('#f0f6fa', [250, 97, 264, 60, 266, -200, 271, -200, 269, 60, 260, 97]); P.R('#8a9aa8', 248, 92, 60, 4); P.R('#e8a84a', 262, 62, 32, 2); P.R(OUT, 243, 140, 70, 52); P.R('#e4e8f0', 244, 141, 68, 51); P.R('#ffffff', 244, 141, 68, 1); P.R('#3a3a4c', 244, 146, 68, 3); for (let q = 0; q < 5; q++) { P.disc(OUT, 252 + q * 13, 153, 3); P.disc('#d8564a', 252 + q * 13, 153, 2); } P.R(OUT, 251, 160, 54, 27); P.R('#2a2434', 252, 161, 52, 25); P.glow('#ff9a4a', 278, 176, 30, 0.7, 16); P.R('#c87a3a', 262, 176, 32, 7); P.R('#ffd090', 262, 176, 32, 2); P.R('#b8c4d0', 250, 158, 56, 2);
    P.R(OUT, 250, 118, 30, 22); P.R('#4a86c8', 251, 119, 28, 20); P.R('#9ac8f0', 251, 119, 28, 2); P.R('#2f5c92', 251, 136, 28, 3); P.R(OUT, 245, 123, 6, 3); P.R(OUT, 279, 123, 6, 3); P.R(OUT, 288, 130, 20, 10); P.R('#5a5468', 289, 131, 18, 8); P.R(OUT, 307, 131, 14, 3); P.oval('#fff4d0', 298, 130, 7, 2); P.disc('#ffb03c', 298, 129, 2);
    /* the pans on their rail */
    P.R(OUT, 452, 38, 84, 4); P.R('#d8a848', 452, 39, 84, 2); for (const [x, k, c] of [[464, 9, '#c8744a'], [488, 7, '#8a94a8'], [508, 10, '#c8744a'], [528, 6, '#d8564a']]) { P.R(OUT, x - 1, 42, 3, 18); P.R(lit(c, 0.2), x, 42, 1, 18); P.disc(OUT, x, 60 + k, k + 1); P.disc(c, x, 60 + k, k); P.disc(lit(c, 0.25), x - 2, 58 + k, k * 0.5); P.disc(lit(c, -0.2), x, 60 + k, k * 0.4); }
    /* the day on the calendar, the clock */
    P.R(OUT, 566, 28, 40, 46); P.R('#fff8ea', 567, 29, 38, 44); P.R('#d8564a', 567, 29, 38, 10); P.big('BDAY', 574, 31, '#fff8ea'); for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) P.R('#c8b8a8', 570 + x * 6, 43 + y * 6, 3, 3); P.disc('#e8465a', 583, 56, 5); P.disc('#fff8ea', 583, 56, 3); P.R('#e8465a', 582, 55, 3, 3);
    P.disc(OUT, 630, 46, 15); P.disc('#e8a84a', 630, 46, 14); P.disc('#fffaf0', 630, 46, 11); P.ln(OUT, 630, 46, 630, 38, 2); P.ln(OUT, 630, 46, 636, 48, 1);
    /* on the counter: the birthday cake waits under its glass, flour, fruit, the kettle, the toaster's brother */
    P.oval('#ffffff', 370, 147, 24, 3); P.R(OUT, 352, 122, 36, 25); P.R('#ff9ab8', 353, 123, 34, 23); P.R('#ffd8e4', 353, 123, 34, 5); for (let q = 0; q < 34; q += 5) P.R('#ffd8e4', 353 + q, 128, 3, 2 + (q * 3) % 5); P.R('#8a5038', 353, 136, 34, 3); for (let q = 356; q < 386; q += 6) P.R(['#ffd35c', '#5ab8e8', '#6ad08a'][(q / 6 | 0) % 3], q, 142, 2, 2); P.big('11', 365, 130, '#c8465a'); P.R('rgba(255,255,255,.2)', 348, 112, 44, 34); P.R('rgba(255,255,255,.5)', 350, 114, 2, 28); P.R('#ffffff', 368, 108, 4, 4);
    P.R(OUT, 470, 124, 18, 24); P.R('#f4ece0', 471, 125, 16, 23); P.R('#4a86b8', 471, 131, 16, 8); P.text('MIX', 474, 133, '#ffffff'); P.oval(OUT, 520, 143, 18, 6); P.oval('#e8a84a', 520, 142, 16, 5); for (const [a, b, c] of [[510, 137, '#e8564a'], [519, 134, '#7ac050'], [528, 137, '#ffb03c']]) { P.disc(OUT, a, b, 6); P.disc(c, a, b, 5); P.R('#ffffff', a - 2, b - 3, 2, 1); }
    P.oval(OUT, 690, 137, 13, 11); P.oval('#d8564a', 690, 137, 12, 10); P.oval('#ff9a80', 686, 133, 5, 4); P.ln(OUT, 702, 136, 711, 128, 3); P.R(OUT, 686, 123, 8, 4); for (const [x, hh, c] of [[610, 22, '#e8c070'], [624, 17, '#c8785a'], [638, 13, '#a8c070']]) { P.R(OUT, x, 148 - hh, 12, hh); P.R(c, x + 1, 149 - hh, 10, hh - 1); P.R('#8a5a3a', x + 1, 146 - hh, 10, 4); P.R('rgba(255,255,255,.45)', x + 2, 152 - hh, 1, hh - 6); }
    P.R(OUT, 900, 126, 34, 22); P.R('#c8d4e0', 901, 127, 32, 20); P.R('#ffffff', 901, 127, 32, 1); P.R('#e0a060', 906, 118, 9, 9); P.R('#e0a060', 919, 116, 9, 11); P.R('#8a5030', 906, 117, 9, 1); P.R('#8a5030', 919, 115, 9, 1); P.R('#d8564a', 928, 138, 3, 4);
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(214,140,96,.26)'; P.g.fillRect(0, -200, w, 400); P.g.restore();
  }
  const kitchenFloor = (() => { const st = tiles.wood({ wood: '#8a5a4a', top: '#fff2dc', brick: '#d8704a', shelf: '#e8b068', legs: '#c8d4e0' }); return (P, t, tx, ty, i) => {
    st(P, t, tx, ty, i); if (t !== 1 || !i.u) return; for (const x of [0, 8]) { const c = (tx * 2 + x / 8) % 2 ? '#3f9a98' : '#fff4e0'; P.R(c, x, 0, 8, 6); P.R(lit(c, 0.5), x, 0, 8, 1); P.R(lit(c, -0.2), x, 5, 8, 1); P.R(lit(c, -0.14), x + 7, 0, 1, 6); } P.R('#4a2c30', 0, 6, 16, 2);
  }; })();
  /* a kitchen counter: marble on top, drawers and doors under it. feet: how many pixels at its foot are the dark plinth */
  const counter = (P, w, h, c, o) => { o = o || {}; P.R(OUT, -1, 6, w + 2, h - 6); P.R(c, 0, 7, w, h - 8); const n = Math.round(w / 28), b = w / n; for (let k = 0; k < n; k++) { const X = Math.round(k * b), W = Math.round(b); P.R(lit(c, -0.4), X, 7, 1, h - 8); const dy = h > 40 ? 12 : 0; if (dy) { P.box(lit(c, 0.08), X + 4, 11, W - 7, 11); P.R('#ffd98a', X + W / 2 - 4, 16, 9, 2); P.R('#8a5a2a', X + W / 2 - 4, 18, 9, 1); } P.R(lit(c, -0.24), X + 4, 11 + dy + (dy ? 2 : 0), W - 7, h - 17 - dy - (dy ? 2 : 0)); P.R(lit(c, 0.08), X + 5, 12 + dy + (dy ? 2 : 0), W - 9, h - 19 - dy - (dy ? 2 : 0)); if (!o.plain) P.R('#ffd98a', X + (k % 2 ? 7 : W - 7), 16 + dy, 2, 6); } if (o.plinth !== false) { P.R(lit(c, -0.6), 0, h - 5, w, 5); } P.R(OUT, -3, 0, w + 6, 8); P.R('#f4ece8', -2, 1, w + 4, 6); P.R('#ffffff', -2, 1, w + 4, 2); P.R('#c0b0b4', -2, 6, w + 4, 1); for (let q = 6; q < w; q += 23) { P.R('#d0c0c4', q, 3, 7, 1); P.R('#d0c0c4', q + 6, 4, 5, 1); } P.R('rgba(20,8,30,.3)', 0, 8, w, 3); };
  const dress13 = [
    { at: [20, 7, 26, 9], m: [2, 0, 2, 0], paint(P, w, h) {   /* the spice cupboard on the wall; its little door is his to kick */
      const c = '#e8a84a'; P.R(OUT, -1, 0, 66, 48); P.R('#3a2430', 14, 15, 36, 18); for (const [x, q] of [[17, '#c8465a'], [40, '#78a848']]) { P.R(OUT, x, 21, 8, 12); P.R(q, x + 1, 24, 6, 8); P.R('#d8d0e0', x + 1, 22, 6, 2); }
      P.R(c, 0, 1, 64, 14); P.R('#fff0b8', 0, 1, 64, 1); P.R(lit(c, 0.25), 0, 2, 64, 2); P.R(lit(c, -0.3), 0, 13, 64, 2); P.R(c, 0, 15, 14, 18); P.R(lit(c, 0.3), 0, 15, 1, 18); P.R(lit(c, -0.3), 13, 15, 1, 18);
      P.R(OUT, -2, 32, 116, 16); P.R(c, -1, 33, 114, 13); P.R('#fff0b8', -1, 33, 114, 1); P.R(lit(c, 0.2), -1, 34, 114, 2); P.R(lit(c, -0.3), -1, 44, 114, 2); for (let q = 6; q < 110; q += 26) { P.R(lit(c, -0.22), q, 38, 18, 5); P.R(lit(c, 0.12), q + 1, 39, 16, 3); } P.text('SPICE', 20, 6, '#8a4a1c'); } },
    { at: [9, 8, 17, 11], m: [3, 0, 3, 0], paint(P, w, h) { counter(P, w, h, '#d8785a'); } },
    { at: [39, 8, 43, 9], m: [3, 0, 3, 0], paint(P, w, h) { counter(P, w, h, '#4a9a98', { plain: true, plinth: false }); } },
    { at: [46, 8, 50, 9], m: [3, 0, 3, 0], paint(P, w, h) { counter(P, w, h, '#4a9a98', { plain: true, plinth: false }); } },
    { at: [39, 10, 39, 11], m: [1, 0, 0, 0], paint(P, w, h) { P.R(OUT, -1, 0, 17, 32); P.R('#4a9a98', 0, 0, 15, 32); P.R('#8ad0c8', 0, 0, 1, 32); P.R('#2f6a70', 12, 0, 3, 32); P.R('#1c4c54', 0, 27, 15, 5); } },
    { at: [40, 10, 50, 11], deco: true, paint(P, w, h) {   /* inside the sink's cupboard: pipes and bottles */
      P.R('#1f3c48', 0, 0, w, h); P.R('#2a4e58', 0, 0, w, 3); P.R(OUT, 71, -2, 9, 18); P.R('#b8c4d0', 72, -2, 7, 17); P.R('#ffffff', 73, -2, 1, 17); P.R(OUT, 71, 14, 32, 8); P.R('#b8c4d0', 72, 15, 30, 6); P.R('#ffffff', 72, 16, 30, 1); for (const [x, c] of [[24, '#8a5a78'], [36, '#5a7a9a'], [140, '#7a6a4a']]) { P.R(OUT, x, 14, 10, 18); P.R(c, x + 1, 15, 8, 17); P.R(OUT, x + 3, 10, 4, 4); P.R(lit(c, 0.3), x + 2, 16, 1, 13); } } },
    { at: [44, 8, 45, 8], deco: true, m: [4, 26, 4, 0], paint(P) {   /* the tap, and the sink's edge */
      P.R(OUT, 14, -24, 5, 26); P.R('#c8d4e0', 15, -24, 3, 26); P.R(OUT, 14, -26, 18, 5); P.R('#c8d4e0', 15, -25, 16, 3); P.R('#ffffff', 15, -25, 16, 1); P.R(OUT, 28, -22, 5, 6); P.R('#c8d4e0', 29, -22, 3, 5); P.R('#d8564a', 9, -4, 5, 3); P.R('#4a86c8', 20, -4, 5, 3); },
      live(P, t) { const y = (t * 0.7) % 44; if (y < 34) { P.R('#a8e4ff', 30, -16 + y * 0.8, 1, 3); } } },
    { at: [84, 10, 85, 11], m: [2, 26, 1, 0], paint: chair3(1) }, { at: [98, 10, 99, 11], m: [2, 26, 1, 0], paint: chair3(0) },
    { at: [87, 8, 96, 8], m: [4, 0, 4, 48], paint(P, w) {   /* the kitchen table and its cloth */
      legs(P, [6, 150], 12, 52, '#c08a5a'); P.R(OUT, -4, 0, w + 8, 10); P.R('#d89a60', -3, 1, w + 6, 8); P.R('#fff0c8', -3, 1, w + 6, 1); P.R(OUT, 11, 0, 138, 18); for (let x = 12; x < 148; x += 8) for (let y = 1; y < 17; y += 5) { const c = ((x - 4) / 8 + (y - 1) / 5) % 2 ? '#d8564a' : '#fff6ea'; P.R(c, x, y, Math.min(8, 148 - x), Math.min(5, 17 - y)); } P.R('#ffffff', 12, 1, 136, 1); P.R('rgba(90,20,40,.25)', 12, 14, 136, 3); for (let x = 12; x < 148; x += 8) P.poly('#fff6ea', [x, 17, x + 8, 17, x + 4, 22]); } },
    { at: [114, 4, 118, 11], m: [2, 0, 2, 0], paint(P, w, h) {   /* THE FRIDGE */
      const c = '#8ad0c8'; P.round(OUT, -2, 0, w + 4, h); P.round(c, -1, 1, w + 2, h - 5); P.R('#e8fffa', 1, 1, w - 2, 2); P.R(lit(c, 0.4), 0, 4, 3, h - 12); P.R(lit(c, -0.22), w - 6, 4, 6, h - 10); P.R(lit(c, -0.5), 0, 38, w, 2); P.R(lit(c, 0.4), 0, 40, w, 1); for (const [y, l] of [[14, 16], [48, 30]]) { P.R(OUT, 7, y, 6, l); P.R('#f0f6fa', 8, y + 1, 4, l - 2); P.R('#a8b8c4', 11, y + 1, 1, l - 2); } P.R(OUT, 0, h - 5, w, 5); P.R('#3a3a4c', 2, h - 5, w - 4, 4);
      P.R('rgba(20,40,60,.3)', 31, 53, 32, 27); P.R('#fff8ea', 30, 51, 32, 27); P.disc('#ffd35c', 38, 58, 3); P.R('#7ac050', 30, 71, 32, 7); P.R('#d8564a', 44, 63, 5, 7); P.R('#c8906a', 45, 59, 4, 4); P.R('#8a58b8', 52, 61, 6, 9); P.R('#c8906a', 53, 57, 4, 4); P.disc('#d8465a', 46, 50, 2);   /* his drawing: him and Mom */
      P.R('#fff2a8', 22, 90, 16, 16); P.R('#c89a4a', 24, 94, 11, 1); P.R('#c89a4a', 24, 97, 9, 1); P.R('#c89a4a', 24, 100, 11, 1); P.disc('#4a86c8', 30, 90, 2); for (const [x, y, c, s] of [[50, 88, '#e8564a', 'K'], [58, 92, '#4a86c8', 'I'], [64, 87, '#ffb03c', 'N']]) P.big(s, x, y, c); P.disc('#ff8a3c', 24, 22, 4); P.R('#3f8a4a', 23, 16, 2, 3); P.star('#ffd35c', 60, 20, 4); } },
    { at: [120, 8, 125, 11], m: [3, 0, 3, 0], paint(P, w, h) { counter(P, w, h, '#d8785a'); } }
  ];
  function chair3(l) { return (P) => { const x = l ? -2 : 26; P.R(OUT, x, -26, 7, 27); P.R('#4a9a98', x + 1, -25, 5, 26); P.R('#a0e0d4', x + 1, -25, 1, 26); P.R(OUT, -2, 0, 35, 9); P.R('#4a9a98', -1, 1, 33, 7); P.R('#a0e0d4', -1, 1, 33, 1); P.R('#d8564a', 1, 1, 29, 3); P.R('#ff9a80', 1, 1, 29, 1); legs(P, [1, 26], 9, 23, '#4a9a98'); P.R('#2f6a70', 5, 18, 21, 2); }; }
  function pantry(P, w, h) {   /* under the kitchen: the cold cellar */
    const r = rnd(9); P.fadeV(0, 0, w, h, ['#5a3834', '#42303e', '#2a2140', '#1a1532'], 20);
    for (let y = 0, n = 0; y < h; y += 14, n++) for (let x = -(n % 2) * 13; x < w; x += 26) { const c = lit(mix('#6a5460', '#2c2446', y / h), ((x * 3 + n * 5) % 7 - 3) * 0.03); P.R(c, x, y, 25, 13); P.R(lit(c, 0.14), x, y, 25, 1); }
    const C = ['#e8a03c', '#c8465a', '#78a848', '#a868a8', '#e8c070', '#d8704a'];
    const rack = (x, y, ww, n) => { P.glow('#ffb45c', x + ww / 2, y + 20, ww * 0.8, 0.4); P.R(OUT, x - 2, y - 2, ww + 4, n * 30 + 6); P.R('#35203a', x, y, ww, n * 30 + 2); for (let k = 0; k < n; k++) { const Y = y + 28 + k * 30; for (let q = 4; q < ww - 12; q += 14) { const c = C[(q + k * 5 + x) % 6], z = 13 + (q + k) % 6; P.round(OUT, x + q, Y - z - 3, 12, z + 3); P.round(c, x + q + 1, Y - z, 10, z); P.R('#d8d0e0', x + q + 1, Y - z - 2, 10, 3); P.R('rgba(255,255,255,.45)', x + q + 2, Y - z + 3, 1, z - 6); P.R('#fff4e0', x + q + 3, Y - z * 0.6, 7, 4); } P.R('#a86c42', x - 2, Y, ww + 4, 4); P.R('#e0a870', x - 2, Y, ww + 4, 1); } };
    rack(24, 34, 118, 3); rack(300, 34, 118, 3); rack(170, 190, 104, 2);
    for (const [x, y] of [[180, 100], [214, 100], [448, 90], [40, 220], [330, 210], [366, 210]]) { P.oval(OUT, x + 14, y + 12, 16, 15); P.oval('#a86a3c', x + 14, y + 12, 14, 13); P.oval('#c88a50', x + 12, y + 9, 9, 8); P.R('#6a6a88', x, y + 4, 28, 2); P.R('#6a6a88', x, y + 17, 28, 2); } P.text('PICKLES', 190, 178, '#e8d8b0'); P.text('DO NOT EAT MOM', 44, 22, '#e8d8b0');
    for (let i = 0; i < 14; i++) { const x = r(w), y = 300 + r(100); P.oval('#120e26', x, y, 9, 7); P.oval('#c89a6a', x, y - 1, 8, 6); P.R('#8a6440', x - 3, y - 2, 1, 1); P.R('#8a6440', x + 2, y, 1, 1); }
  }

  /* ======================= 1-5 THE FRONT YARD: a bright summer morning on his street ======================= */
  function yardSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#2f6fc4'], [0.62, '#4a9be4'], [0.8, '#8accf4'], [0.93, '#d8f0f4'], [1, '#fff0cc']], 40);
    S.sun(P, Math.round(w * 0.72), 52, 13, '#fff0b0');
    P.g.save(); P.g.globalCompositeOperation = 'lighter'; for (let k = 0; k < 9; k++) { const a = 0.35 + k * 0.3, x = w * 0.72; P.g.fillStyle = 'rgba(255,244,200,.05)'; P.g.beginPath(); P.g.moveTo(x, 52); P.g.lineTo(x + Math.cos(a) * 700, 52 + Math.sin(a) * 700); P.g.lineTo(x + Math.cos(a + 0.12) * 700, 52 + Math.sin(a + 0.12) * 700); P.g.fill(); } P.g.restore();
  }
  function yardClouds(P, w) {
    const C = ['#9cc0e6', '#cfe5f6', '#f2f9ff'];
    S.cloud(P, 90, 78, 46, C, 1); S.cloud(P, 268, 52, 30, C, 2); S.cloud(P, 420, 92, 58, C, 3); S.cloud(P, 600, 60, 36, C, 4); S.cloud(P, 180, -40, 60, C, 5); S.cloud(P, 520, -96, 74, C, 6); S.cloud(P, 330, -170, 50, C, 7); S.cloud(P, 40, -130, 40, C, 8);
    const b = (x, y) => { P.R('#4a6a92', x - 4, y - 1, 3, 1); P.R('#4a6a92', x - 1, y, 3, 1); P.R('#4a6a92', x + 2, y - 1, 3, 1); }; b(330, 70); b(344, 64); b(352, 74);
  }
  function yardFar(P, w) {
    S.ridge(P, w, 138, [[8, 2, 0.6], [4, 5, 2]], '#9fcfc0', 192, { rim: '#c8e8cc', fade: '#b8dcb0' });
    S.skyline(P, w, 134, 10, 38, '#8fb4d0', { rim: '#c0dcec', seed: 8, lit: '#e8f6ff', how: 0.3 });
    S.ridge(P, w, 144, [[6, 3, 1], [4, 7, 0]], '#7cba84', 192, { rim: '#a8d890', fade: '#94c878', tuft: '#8cc880' });
    for (let i = 0; i < 26; i++) { const x = i * (w / 26) + (i * 37) % 13; S.tree(P, x, 152 + (i * 7) % 6, 20 + (i * 11) % 12, ['#6aa870', '#78b46c', '#5f9e78'][i % 3], { out: '#4a8468', trunk: '#6a7060', seed: i }); }
  }
  function yardStreet(P, w) {
    S.ridge(P, w, 166, [[2, 2, 0], [1, 5, 1]], '#6cb458', 192, { rim: '#a4dc74' });
    const T3 = [[36, 62, '#4f9a4c'], [206, 74, '#5ca84a'], [372, 58, '#4a9452'], [560, 80, '#58a44a'], [726, 66, '#4f9a4c'], [846, 60, '#62ac4e']]; for (const [x, h, c] of T3) S.tree(P, x, 170, h, c, { seed: x });
    S.house(P, 62, 172, 112, 46, '#e8c890', { roof: '#9a4a4a', door: '#3f7ac0', bed: ['#ff8ab0', '#ffd35c', '#ffffff'], curtain: '#f4b8c8' });
    S.house(P, 236, 172, 104, 50, '#8fb8d8', { roof: '#4a5a80', door: '#d8703c', bed: ['#ffd35c', '#ff7a6a'], curtain: '#fff0d0', at: 0.4 });
    S.house(P, 402, 172, 126, 44, '#d88a70', { roof: '#5a4458', door: '#3f8a5a', bed: ['#ffffff', '#c890f0', '#ffd35c'], curtain: '#d0e8f4' });
    S.house(P, 594, 172, 104, 52, '#a8c890', { roof: '#7a4a3a', door: '#c8465a', bed: ['#ff8ab0', '#ffffff'], curtain: '#ffe0a8', at: 0.46 });
    S.house(P, 756, 172, 74, 44, '#e4dcc8', { roof: '#4a6a62', door: '#8a58b8', bed: ['#ff7a6a', '#ffd35c'], curtain: '#c8d8f8', at: 0.36 });
    S.car(P, 352, 178, '#d8465a'); S.car(P, 700, 178, '#3f8ac0');
    for (const x of [24, 190, 546, 890]) S.lamp(P, x, 176, 44, false, '#4a5068');
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(196,232,244,.24)'; P.g.fillRect(0, 60, w, 140); P.g.restore();   /* the haze of the morning between him and the street */
  }
  function yardNear(P, w) {
    S.ridge(P, w, 178, [[1, 3, 0]], '#4f9c42', 200, { rim: '#8cd05c', tuft: '#62b04c' });
    S.fence(P, 0, 184, 300, 26, '#f0ece4'); S.fence(P, 348, 184, 306, 26, '#f0ece4'); S.fence(P, 702, 184, 258, 26, '#f0ece4');
    P.R(OUT, 303, 152, 7, 34); P.R(OUT, 339, 152, 7, 34); P.R('#fffaf0', 304, 153, 5, 32); P.R('#fffaf0', 340, 153, 5, 32); P.hang('#fffaf0', 304, 153, 345, 153, -12, 0); P.hang('#d8d0c8', 304, 156, 345, 156, -12, 0); for (let q = 0; q < 42; q += 4) { const y = 151 - Math.sin(q / 41 * Math.PI) * 12; P.R('#4a9a4a', 303 + q, y - 2, 4, 5); if (q % 8 === 0) { P.R('#ff8ab0', 303 + q, y - 2, 3, 3); P.R('#fff0f4', 304 + q, y - 2, 1, 1); } }   /* the garden arch with its roses */
    for (const [x, b, c] of [[40, 46, ['#ff7a9a', '#ffffff']], [118, 34, null], [232, 52, ['#ffd35c', '#ff9a5a']], [430, 44, ['#c890f0', '#ffffff']], [580, 56, ['#ff7a9a', '#ffd35c']], [780, 48, null], [900, 44, ['#ffffff', '#ff9a5a']]]) S.bush(P, x, 190, b, '#4a9444', { bloom: c && c[0] });
    for (const [x, b] of [[70, 40], [160, 50], [386, 34], [482, 70], [636, 40], [730, 36], [836, 44]]) S.flowers(P, x, 189, b, ['#ff7a9a', '#ffd35c', '#ffffff', '#c890f0', '#ff9a5a'], x);
    /* a mailbox, a bicycle, a garden gnome, a sprinkler */
    P.R(OUT, 325, 168, 3, 22); P.R('#8a5a3a', 326, 168, 1, 22); P.R(OUT, 316, 157, 21, 13); P.R('#3f7ac0', 317, 158, 19, 11); P.R('#8ac0f0', 317, 158, 19, 1); P.R('#ffffff', 319, 162, 5, 4); P.R('#e8465a', 335, 154, 2, 7);
    for (const q of [520, 546]) { P.disc(OUT, q, 180, 9); P.disc('#c8d8c8', q, 180, 7); P.disc('#4f9c42', q, 180, 6); P.R('#c8d8c8', q - 6, 180, 12, 1); P.R('#c8d8c8', q, 174, 1, 12); } P.ln('#e8465a', 520, 180, 528, 167, 2); P.ln('#e8465a', 528, 167, 541, 167, 2); P.ln('#e8465a', 541, 167, 546, 180, 2); P.ln('#e8465a', 529, 168, 535, 181, 2); P.ln('#e8465a', 535, 181, 541, 168, 2); P.R(OUT, 524, 163, 8, 2); P.R(OUT, 539, 160, 2, 7); P.R(OUT, 541, 160, 5, 2);
    P.poly('#d8404a', [672, 166, 666, 177, 679, 177]); P.R('#f0c098', 668, 177, 9, 5); P.R('#ffffff', 667, 180, 11, 6); P.R('#3f7ac0', 667, 185, 11, 6); P.R('#1b1220', 670, 178, 1, 1); P.R('#1b1220', 674, 178, 1, 1);
    S.grass(P, 0, 192, w, '#5cb448', 12);
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(120,190,190,.16)'; P.g.fillRect(0, 100, w, 100); P.g.restore();
  }
  function soil(P, w, h) {   /* inside the ground: roots, stones, a rabbit's den */
    const r = rnd(31); P.fadeV(0, 0, w, h, ['#70442c', '#54323a', '#38243c', '#201735'], 26);
    for (let i = 0; i < 90; i++) { const x = r(w), y = 6 + r(h - 20), k = 3 + r(6); P.oval(lit('#54323a', -0.4), x, y + 1, k + 1, k * 0.7 + 1); P.oval(['#8a6a5a', '#7a6470', '#9a7a62'][i % 3], x, y, k, k * 0.7); P.R('rgba(255,240,220,.3)', x - k * 0.4, y - k * 0.4, k * 0.6, 1); }
    for (let i = 0; i < 8; i++) { let x = r(w), y = 0; for (let q = 0; q < 26; q++) { const a = x + r(-4, 4), b = y + 3 + r(3); P.ln('#a8764e', x, y, a, b, q < 9 ? 2 : 1); x = a; y = b; } }
    const den = (x, y, k) => { P.glow('#ffb45c', x, y, 60, 0.45); P.oval('#1b1220', x, y, 36, 22); P.oval('#8a5a3e', x, y, 34, 20); P.oval('#b07848', x, y + 3, 30, 15); P.R('#6a4430', x - 30, y + 14, 60, 3); if (k) { P.oval('#f4ecf4', x - 8, y + 8, 8, 7); P.disc('#f4ecf4', x - 1, y + 3, 5); P.R('#f4ecf4', x - 2, y - 8, 2, 8); P.R('#f4ecf4', x + 2, y - 8, 2, 8); P.R('#ff9ab8', x - 2, y - 6, 1, 5); P.R(OUT, x + 1, y + 2, 1, 1); P.poly('#ff9a3c', [x + 10, y + 12, x + 20, y + 8, x + 21, y + 11]); P.R('#5cb448', x + 20, y + 7, 4, 2); } else { P.R('#d8c0a8', x - 14, y + 5, 26, 3); P.R('#ffd35c', x - 8, y, 6, 5); P.oval('#8a7a90', x + 14, y + 9, 6, 5); } };
    den(120, 70, 1); den(390, 150, 0); den(250, 250, 1); den(470, 330, 1);
    P.R('#f4ecdc', 300, 60, 16, 4); P.disc('#f4ecdc', 300, 59, 3); P.disc('#f4ecdc', 300, 65, 3); P.disc('#f4ecdc', 316, 59, 3); P.disc('#f4ecdc', 316, 65, 3);
  }

  /* ======================= THE CASTLE: bedtime at the castle by the river ======================= */
  function nightSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#0a0a2a'], [0.6, '#141442'], [0.82, '#2c2a72'], [0.94, '#5a4298'], [1, '#8a5cae']], 44);
    S.stars(P, 0, -400, w, 540, 220, 5); S.moon(P, Math.round(w * 0.78), 62, 17, '#fff0c8');
    for (const [y, c] of [[92, 'rgba(120,110,200,.20)'], [112, 'rgba(150,120,210,.20)'], [128, 'rgba(190,140,210,.18)']]) S.streaks(P, w, y, 12, c, 9, y);
  }
  function tower(P, x, y, w, h, c, o) {   /* a round tower with a copper roof and lit windows */
    o = o || {}; const rf = o.roof || '#3f7a8a', rh = o.rh || Math.round(w * 1.5); P.R(OUT, x - 1, y - h, w + 2, h); P.R(c, x, y - h, w, h); P.R(lit(c, 0.2), x, y - h, Math.max(2, w * 0.16), h); P.R(lit(c, -0.24), x + w * 0.72, y - h, w * 0.28, h);
    for (let q = y - h + 6; q < y; q += 9) for (let k = (q / 9 | 0) % 2 * 5; k < w - 3; k += 11) P.R(lit(c, -0.12), x + k, q, 5, 1);
    P.R(OUT, x - 4, y - h - 6, w + 8, 8); P.R(lit(c, 0.1), x - 3, y - h - 5, w + 6, 6); P.R(lit(c, 0.34), x - 3, y - h - 5, w + 6, 1); for (let k = 0; k < w + 4; k += 5) P.R(lit(c, -0.4), x - 2 + k, y - h - 1, 2, 2);
    P.poly(OUT, [x - 5, y - h - 5, x + w / 2, y - h - rh - 3, x + w + 5, y - h - 5]); P.poly(rf, [x - 3, y - h - 6, x + w / 2, y - h - rh, x + w + 3, y - h - 6]); P.poly(lit(rf, 0.24), [x - 3, y - h - 6, x + w / 2, y - h - rh, x + w * 0.42, y - h - 6]); for (let q = 6; q < rh; q += 6) { const a = (w / 2 + 3) * q / rh; P.R(lit(rf, -0.26), x + w / 2 - a, y - h - rh + q - 6 + 5, a * 2, 1); }
    P.R('#d8c890', x + w / 2 - 1, y - h - rh - 9, 2, 9); if (o.flag) P.poly(o.flag, [x + w / 2 + 1, y - h - rh - 9, x + w / 2 + 13, y - h - rh - 6, x + w / 2 + 1, y - h - rh - 2]);
    const col = w > 34 ? 3 : w > 20 ? 2 : 1, r = rnd(Math.round(x) + 5); for (let q = y - h + 12; q < y - 14; q += 20) for (let k = 0; k < col; k++) { const X = Math.round(x + w * (k + 0.5) / col) - 3, on = r() < 0.72; P.R(OUT, X - 1, q - 1, 8, 12); P.R(OUT, X, q - 3, 6, 2); P.R(on ? '#ffd47a' : '#2a2c62', X, q, 6, 10); P.R(on ? '#ffe9a8' : '#2a2c62', X + 1, q - 2, 4, 2); P.R(on ? '#c8864a' : '#1c1c48', X + 2, q - 1, 1, 11); if (on) P.glow('#ffb45c', X + 3, q + 4, 13, 0.4); }
  }
  function castleFar(P, w) {
    S.ridge(P, w, 146, [[10, 2, 0], [5, 5, 2]], '#2c2a6e', 200, { rim: '#4c44a0' }); for (let i = 0; i < 30; i++) S.pine(P, i * w / 30 + (i * 13) % 9, 154 + (i * 5) % 7, 22 + (i * 7) % 16, '#26286a', { out: '#1c1c52' });
    P.fadeV(0, 164, w, 28, ['#4a4a9a', '#34347c'], 5); const r = rnd(6); for (let i = 0; i < 50; i++) P.R(i % 3 ? '#6a68c0' : '#ffe0a0', r(w), 166 + r(24), 4 + r(9), 1);
  }
  function castleMid(P, w) {
    const C = '#4c4a92', D = '#423f86';
    for (const x0 of [40, 520]) {
      P.R(OUT, x0 + 38, 84, 184, 110); P.R(C, x0 + 39, 85, 182, 110); P.R(lit(C, 0.18), x0 + 39, 85, 182, 1); for (let q = 0; q < 182; q += 14) { P.R(OUT, x0 + 38 + q, 76, 10, 9); P.R(lit(C, 0.05), x0 + 39 + q, 77, 8, 9); P.R(lit(C, 0.3), x0 + 39 + q, 77, 8, 1); }
      for (let y = 100; y < 176; y += 22) for (let q = 12; q < 176; q += 17) { const on = (q * 7 + y * 3) % 10 < 6; P.R(OUT, x0 + 38 + q, y - 1, 9, 13); P.R(on ? '#ffcf72' : '#26285e', x0 + 39 + q, y, 7, 11); if (on) { P.R('#ffeab0', x0 + 39 + q, y, 7, 3); P.R('#b8743c', x0 + 42 + q, y, 1, 11); P.glow('#ffb45c', x0 + 42 + q, y + 5, 12, 0.28); } }
      tower(P, x0 + 16, 194, 38, 126, D, { flag: '#d8465a' }); tower(P, x0 + 206, 194, 38, 118, D, { flag: '#e0a03c' }); tower(P, x0 + 104, 194, 50, 134, lit(C, 0.05), { roof: '#4a86a0', rh: 58, flag: '#58b070' }); tower(P, x0 + 78, 84, 20, 30, D, {}); tower(P, x0 + 164, 84, 20, 24, D, {});
      P.poly(OUT, [x0 + 108, 194, x0 + 108, 158, x0 + 118, 146, x0 + 140, 146, x0 + 150, 158, x0 + 150, 194]); P.poly('#7a4a34', [x0 + 111, 194, x0 + 111, 160, x0 + 120, 149, x0 + 138, 149, x0 + 147, 160, x0 + 147, 194]); for (let q = 0; q < 36; q += 7) P.R('#5a3224', x0 + 111 + q, 150, 1, 44); P.R('#ffd98a', x0 + 131, 172, 2, 3); P.glow('#ffb45c', x0 + 129, 152, 40, 0.6);
    }
    /* long blankets hung out of the windows, and stars on strings between the houses */
    for (const [x, y, c] of [[92, 124, '#d8587a'], [250, 118, '#4a9ac8'], [572, 124, '#e0a03c'], [730, 118, '#58a878']]) { P.R(OUT, x - 1, y - 1, 18, 38); P.R(c, x, y, 16, 36); P.R(lit(c, 0.3), x, y, 16, 1); P.R(lit(c, -0.25), x + 13, y, 3, 36); for (let q = 4; q < 34; q += 8) P.star('#ffe9b0', x + 4 + (q % 3) * 3, y + q, 1); P.R('#fff4e0', x, y + 33, 16, 2); }
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(48,42,120,.24)'; P.g.fillRect(0, -20, w, 220); P.g.restore();
  }
  function castleNear(P, w) {
    const r = rnd(44);   /* a wall of pillows, night lamps on it */
    for (let i = 0; i < 22; i++) { const x = i * w / 22, c = ['#5a56a8', '#6a5cae', '#524f9e', '#7a64b4'][i % 4], y = 184 + (i * 5) % 7; P.oval(lit(c, -0.45), x, y, 30, 14); P.oval(c, x, y - 1, 28, 12); P.oval(lit(c, 0.2), x - 7, y - 6, 15, 5); P.R(lit(c, -0.3), x - 3, y - 2, 6, 1); }
    for (const x of [70, 330, 590, 850]) S.lamp(P, x, 184, 46, true, '#39366e');
    S.garland(P, 70, 128, 330, 128, 24, 17, ['#ffe08a', '#ffb0c8', '#a8d8ff']); S.garland(P, 330, 128, 590, 128, 24, 17, ['#ffe08a', '#ffb0c8', '#a8d8ff']); S.garland(P, 590, 128, 850, 128, 24, 17, ['#ffe08a', '#ffb0c8', '#a8d8ff']);
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(36,30,96,.2)'; P.g.fillRect(0, 100, w, 100); P.g.restore();
  }
  function cellar(P, w, h) {   /* under the castle: vaults with what a castle needs at bedtime */
    const C = '#3a3878'; P.R(C, 0, 0, w, h); for (let y = 0; y < h; y += 12) for (let x = -((y / 12 | 0) % 2) * 14; x < w; x += 28) { const c = lit(C, (K.hash(x + 40, y) % 7 - 3) * 0.03); P.R(c, x, y, 27, 11); P.R(lit(c, 0.16), x, y, 27, 1); P.R(lit(c, -0.35), x, y + 11, 28, 1); P.R(lit(c, -0.35), x + 27, y, 1, 12); }
    const vault = (x, y, ww, hh, what) => { P.R(OUT, x - 3, y + 14, ww + 6, hh - 11); P.oval(OUT, x + ww / 2, y + 16, ww / 2 + 3, 19); P.R('#8a80d0', x - 2, y + 15, ww + 4, hh - 13); P.oval('#8a80d0', x + ww / 2, y + 16, ww / 2 + 2, 18); P.R('#241c50', x, y + 16, ww, hh - 16); P.oval('#241c50', x + ww / 2, y + 16, ww / 2, 16); P.R('#6a5a4a', x, y + hh - 5, ww, 5); P.R('#9a7a5a', x, y + hh - 5, ww, 1); P.R(OUT, x + ww / 2, y, 1, 14); P.R('#ffe6a0', x + ww / 2 - 2, y + 14, 5, 6); P.glow('#ffb45c', x + ww / 2, y + 20, ww * 0.8, 0.65); what(x, y + hh - 5, ww); };
    const Q = ['#d8587a', '#4a86c8', '#e0a03c', '#58a878', '#9a68c8'];
    vault(30, 40, 120, 74, (x, y, ww) => { for (let r = 0; r < 4; r++) for (let q = 0; q < 6 - r; q++) { const c = Q[(q * 2 + r) % 5]; P.round(OUT, x + 12 + r * 8 + q * 16, y - 9 - r * 8, 17, 10); P.round(c, x + 13 + r * 8 + q * 16, y - 8 - r * 8, 15, 8); P.R(lit(c, 0.35), x + 15 + r * 8 + q * 16, y - 8 - r * 8, 10, 1); } });   /* pillows in a heap */
    vault(210, 40, 120, 74, (x, y) => { P.round(OUT, x + 14, y - 34, 40, 34); P.round('#c8d0e8', x + 15, y - 33, 38, 32); P.disc(OUT, x + 34, y - 15, 13); P.disc('#7ac0e8', x + 34, y - 15, 11); P.R('#d8587a', x + 27, y - 18, 7, 5); P.R('#ffe08a', x + 33, y - 12, 8, 4); P.R('#58a878', x + 18, y - 31, 5, 3); P.hang('#d8d0f0', x + 60, y - 40, x + 118, y - 42, 5, 11, (a, b, k) => { P.R(Q[k % 5], a - 3, b, 6, 6); P.R(Q[k % 5], a - 3, b + 6, 9, 4); }); P.R('#8a5a3a', x + 74, y - 14, 30, 14); P.R('#b07848', x + 74, y - 14, 30, 2); for (let q = 0; q < 5; q++) P.R(Q[q], x + 76 + q * 5, y - 18, 6, 5); });   /* the laundry */
    vault(390, 40, 120, 74, (x, y) => { for (const q of [16, 58]) { P.R(OUT, x + q, y - 44, 36, 44); P.R('#8a5a3a', x + q + 1, y - 43, 34, 43); for (let r = 0; r < 4; r++) { P.R('#4a2c24', x + q + 3, y - 41 + r * 10, 30, 8); for (let k = 0; k < 7; k++) { const hh = 5 + (k * 3 + r) % 3; P.R(Q[(k + r * 2 + q) % 5], x + q + 4 + k * 4, y - 33 + r * 10 - hh, 3, hh); } } } });   /* the bedtime stories */
    vault(120, 180, 130, 78, (x, y) => { P.R(OUT, x + 16, y - 18, 96, 14); P.R('#8a5a3a', x + 17, y - 17, 94, 12); P.R('#f4ecf8', x + 20, y - 24, 88, 9); P.round('#d8587a', x + 40, y - 25, 68, 11); for (let q = 0; q < 60; q += 12) P.star('#ffe9b0', x + 47 + q, y - 20, 1); P.oval('#8a7a90', x + 32, y - 28, 8, 6); P.R(OUT, x + 28, y - 28, 3, 1); P.text('Z', x + 40, y - 42, '#d8d0ff'); P.text('Z', x + 47, y - 50, '#d8d0ff'); });   /* a guard asleep */
    vault(320, 180, 130, 78, (x, y) => { for (const q of [18, 50, 82]) { P.oval(OUT, x + q + 14, y - 14, 15, 14); P.oval('#a86a3c', x + q + 14, y - 14, 13, 12); P.oval('#c88a50', x + q + 12, y - 16, 8, 7); P.R('#6a6a88', x + q, y - 20, 28, 2); P.R('#6a6a88', x + q, y - 9, 28, 2); } P.text('WARM MILK', x + 46, y - 44, '#ffe9b0'); });
    P.dark(w / 2, h, w * 0.7, 0.5, 200);
  }
  const quiltStone = (() => { const st = tiles.stone({ stone: '#54529a', top: '#8a80d0', brick: '#b0567e', shelf: '#8a5a9a', legs: '#d8b04a' }), Q = ['#d8587a', '#4a86c8', '#e0a03c', '#58a878', '#9a68c8', '#e8e0f8']; return (P, t, tx, ty, i) => {
    st(P, t, tx, ty, i); if (t !== 1 || !i.u) return;   /* a patchwork quilt lies over every wall */
    for (const x of [0, 8]) { const c = Q[K.hash(tx * 2 + x / 8, ty) % 6], q = 6 + K.hash(tx * 2 + x / 8, ty + 9) % 3; P.R(OUT, x, q, 8, 1); P.R(c, x, 1, 8, q - 1); P.R(lit(c, 0.35), x, 1, 8, 1); P.R(lit(c, -0.28), x, q - 1, 8, 1); P.R(lit(c, -0.2), x + 7, 1, 1, q - 1); P.R(lit(c, 0.5), x + 3, 4, 2, 1); } P.R('#fff6ea', 0, 0, 16, 2); P.R('#ffffff', 0, 0, 16, 1);
  }; })();

  return {
    '1-2': {
      ground: '#7e4b36', top: '#dc9c5e', brick: '#d8784a', sky: yardSky, air: 'dust',
      layers: [{ p: 0.04, w: 760, y: -220, h: 330, paint: yardClouds }, { p: 0.08, w: 700, y: 60, h: 134, paint: yardFar }, { p: 0.16, w: 920, y: 20, h: 174, paint: (P, w) => { P.g.translate(0, -34); yardStreet(P, w); P.g.translate(0, 34); P.R('#5cb04a', 0, 142, w, 52); } },
        { p: 0.5, w: 1040, y: -200, h: 392, over: '#0c2028', paint: livingWall, live(P, x, t, W, lite) {
          const k = Math.round(Math.sin(t / 28) * 6), X = x + 826; if (X > -20 && X < W + 20) { P.ln('#d8a848', X, 84, X + k, 134, 1); P.disc('#ffd98a', X + k, 138, 5); P.R('#fff6d0', X + k - 2, 135, 2, 2); }   /* the pendulum */
          const f = x + 358; if (f > -50 && f < W + 50) for (let q = 0; q < 7; q++) { const h = 9 + Math.sin(t / 5 + q * 2.1) * 4 + (q % 3) * 3; P.R('#ff7a2c', f - 15 + q * 4, 176 - h, 4, h); P.R('#ffc04a', f - 14 + q * 4, 176 - h * 0.6, 2, h * 0.6); if (q % 2) P.R('#fff0b0', f - 14 + q * 4, 172, 2, 4); }   /* the fire */
        } }],
      shafts: [{ p: 0.5, w: 1040, list: [[60, 42, 190, 57, -62, '#ffe6b0', 0.16], [121, 42, 190, 57, -62, '#ffe6b0', 0.16], [630, 42, 190, 57, -62, '#ffe6b0', 0.16], [691, 42, 190, 57, -62, '#ffe6b0', 0.16]] }],
      tile: living, caps: (tx) => { const c = couchAt(tx); return c ? [lit(c[2], 0.28), lit(c[2], 0.6), OUT, 5] : ['#dc9c5e', '#ffe0a8', '#4a2a24', 5]; }, drip: false, dress: dress12, under: { w: 520, paint: basement }, spring: ['#d0546a', '#ffe0a8', '#8a5535']
    },
    '1-3': {
      ground: '#8a5a4a', top: '#fff2dc', brick: '#d8704a', sky: yardSky, air: ['dust', '#fff6d8', '#ffffff'],
      layers: [{ p: 0.04, w: 760, y: -220, h: 330, paint: yardClouds }, { p: 0.12, w: 700, y: 20, h: 174, paint: (P, w) => { P.g.translate(0, -44); yardFar(P, w); P.g.translate(0, 44); P.R('#94c878', 0, 144, w, 50); } },
        { p: 0.5, w: 980, y: -200, h: 392, over: '#5a2a24', paint: kitchenWall, live(P, x, t, W, lite) {
          const s = x + 265; if (s > -40 && s < W + 40) for (let q = 0; q < (lite ? 3 : 6); q++) { const f = (t / 90 + q / 6) % 1; P.g.globalAlpha = (1 - f) * 0.5; P.R('#ffffff', s + Math.sin(t / 22 + q * 2) * 4 * f - 2, 114 - f * 34, 4 + f * 4, 3); P.g.globalAlpha = 1; }   /* the pot steams */
          for (const [lx, k] of [[100, 0], [450, 1], [640, 2], [860, 3]]) { const X = x + lx + Math.sin(t / 60 + k) * 2; if (X < -40 || X > W + 40) continue; P.ln('#5a3428', x + lx, -200, X, 18, 1); P.poly('#1b1220', [X - 13, 31, X - 4, 17, X + 5, 17, X + 14, 31]); P.poly('#d8564a', [X - 11, 30, X - 3, 18, X + 4, 18, X + 12, 30]); P.R('#ff9a80', X - 3, 18, 7, 1); P.R('#fff0b0', X - 5, 31, 11, 3); if (!lite) { P.g.globalAlpha = 0.16; P.R('#ffe6a0', X - 16, 31, 33, 5); P.R('#ffe6a0', X - 11, 36, 23, 5); P.g.globalAlpha = 1; } }
        } }],
      shafts: [{ p: 0.5, w: 980, list: [[126, 32, 190, 43, -52, '#fff0c0', 0.17], [173, 32, 190, 43, -52, '#fff0c0', 0.17], [772, 32, 190, 43, -52, '#fff0c0', 0.17], [819, 32, 190, 43, -52, '#fff0c0', 0.17]] }],
      tile: kitchenFloor, caps: ['#fff4e0', '#ffffff', '#4a2c30', 6], dress: dress13, under: { w: 500, paint: pantry }, spring: ['#c8d4e0', '#ff9a4a', '#8a94a8']
    },
    '1-5': {
      ground: '#7a4a30', top: '#5cb84a', brick: '#c8643c', sky: yardSky, drip: true, air: ['petal', '#ffffff', '#ffd1e4', '#fff0a8'],
      layers: [{ p: 0.03, w: 760, y: -220, h: 330, paint: yardClouds }, { p: 0.1, w: 700, y: 90, h: 110, paint: yardFar }, { p: 0.28, w: 920, y: 60, h: 134, paint: yardStreet }, { p: 0.52, w: 960, y: 130, h: 64, paint: yardNear }],
      tile: tiles.grass({ earth: '#7a4a30', grass: '#5cb84a', bloom: ['#ff7a9a', '#ffffff', '#ffd35c'], brick: '#c8643c', shelf: '#b9784a' }), caps: ['#5cb84a', '#b4e87a', '#2f6a34', 5], under: { w: 512, paint: soil }
    },
    '1-castle': {
      ground: '#54529a', top: '#fff6ea', brick: '#b0567e', sky: nightSky, air: ['fly', '#ffe9a0', '#ffd0e4'],
      layers: [{ p: 0.08, w: 700, y: 110, h: 90, paint: castleFar }, { p: 0.26, w: 960, y: -20, h: 220, paint: castleMid }, { p: 0.5, w: 1040, y: 30, h: 164, paint: castleNear }],
      tile: quiltStone, caps: [(b) => ['#d8587a', '#4a86c8', '#e0a03c', '#58a878', '#9a68c8', '#e8e0f8'][K.hash(b >> 3, 3) % 6], '#ffffff', '#1b1220', 7], under: { w: 540, paint: cellar }
    },
    '1-1': {
      ground: OAK, top: '#e2a263', brick: '#cf5570',
      sky: [[0, '#1c1640'], [0.7, '#3a3f8f'], [0.85, '#f07a72'], [1, '#ffe08a']],
      layers: [
        { p: 0.05, w: 820, y: 20, h: 130, paint: river },
        { p: 0.13, w: 640, y: 60, h: 90, paint: town },
        { p: 0.5, w: 960, y: -200, h: 392, over: '#120e2b', paint: room, live(P, x, t, W, lite) {
          const C = ['#ffd27a', '#ff8a9a', '#8ad8ff', '#a8f0a0', '#e0a8ff'];
          for (let s = 0; s < 8; s++) { const x0 = x + s * 120; if (x0 > W || x0 < -120) continue; for (let q = 0; q < 9; q++) { const f = (q + 0.5) / 9, X = Math.round(x0 + f * 120), Y = Math.round(29 + Math.sin(f * Math.PI) * 7), on = (Math.sin(t / 26 + (s * 9 + q) * 1.7) + 1) / 2, c = C[(s * 9 + q) % 5]; P.R('#2a1f46', X, Y - 2, 1, 2); if (!lite) { P.g.globalAlpha = 0.16 + on * 0.26; P.R(c, X - 2, Y - 1, 5, 5); P.R(c, X - 1, Y - 2, 3, 7); } P.g.globalAlpha = 0.65 + on * 0.35; P.R(c, X - 1, Y, 3, 3); P.R('#ffffff', X, Y, 1, 1); P.g.globalAlpha = 1; } }
        } }
      ],
      under: { w: 512, paint: underFloor },
      shafts: [{ p: 0.5, w: 960, list: [[62, 44, 190, 55, -72, '#ffb070', 0.17], [118, 44, 190, 56, -72, '#ffb070', 0.17], [534, 44, 190, 55, -72, '#ffb070', 0.17], [590, 44, 190, 56, -72, '#ffb070', 0.17]] }],
      air: 'dust', tile: oak, caps: (tx, ty) => (ty === 11 && tx >= 30 && tx <= 35 ? ['#fff4e4', '#ffffff', '#d8b8c8', 3] : ['#e2a263', '#ffe2ac', '#4a2a24', 5]), dress: dress11
    }
  };
};
