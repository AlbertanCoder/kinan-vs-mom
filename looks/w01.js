/* THE NEW LOOK OF WORLD 1: Saskatoon, his home (see looks/kit.js) */
window.KV_LOOKS.w01 = function (K) {
  'use strict';
  const { mix, lit, fade, rnd } = K, OUT = '#1b1220';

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

  return {
    '1-1': {
      ground: OAK, top: '#e2a263', brick: '#cf5570',
      sky: [[0, '#1c1640'], [0.7, '#3a3f8f'], [0.85, '#f07a72'], [1, '#ffe08a']],
      layers: [
        { p: 0.05, w: 820, y: 20, h: 130, paint: river },
        { p: 0.13, w: 640, y: 60, h: 90, paint: town },
        { p: 0.5, w: 960, y: -200, h: 392, paint: room, live(P, x, t, W, lite) {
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
