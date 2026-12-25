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
    P.disc('#8a5a3a', 272, 40, 6); P.disc('#8a5a3a', 266, 35, 3); P.disc('#8a5a3a', 278, 35, 3); P.disc('#d8a878', 272, 42, 3); P.R('#1b1220', 269, 38, 1, 1); P.R('#1b1220', 275, 38, 1, 1); P.box('#3f6fc0', 296, 36, 26, 11, OUT); P.text('TOYS', 301, 39, '#ffe6a0');   /* a teddy and a box on top */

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
    if (tx >= 117 && tx <= 128 && ty <= 11 && i.real && i.L.levelId === '1-1') { laundry(P, tx, ty, i); return; }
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
    { at: [293, 9, 303, 11], deco: true, m: [6, 78, 6, 0], paint(P) {   /* the tall bookcase he climbs: its back board, behind the shelves */
      const c = '#4a2f4c'; for (const [x, y, b] of [[0, 8, 48], [64, -24, 48], [128, -56, 48]]) { P.R(OUT, x - 5, y - 20, b + 10, 68 - y); P.R(c, x - 4, y - 19, b + 8, 67 - y); P.R('#2f1e38', x, y - 15, b, 63 - y); P.R('#7d5068', x - 4, y - 19, b + 8, 1); P.R('#7d5068', x - 4, y - 19, 1, 67 - y); for (let q = y + 24, n = 0; q < 48; q += 20, n++) { books(P, x + 1, q, b - 2, 12, x + n * 7 + 3); P.R('#6a4460', x - 3, q, b + 6, 3); P.R('#a87a8a', x - 3, q, b + 6, 1); } P.R('rgba(32,20,60,.34)', x - 4, y - 19, b + 8, 67 - y); }
    } }
  ];

  /* ---- 1-1, the middle (2026-12-25): THE CLOSET, THE TOP SHELF OF TOYS, THE MUSIC MAT, THE BIG BED ---- */
  const near = (B, x) => (B.P ? (B.P.x + 5) - x : 1e9);   /* how far he is to the right of a spot of the level (a picture without him: far away) */
  const veil = (P, x, y, w, h, c) => { P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.R(c, x, y, w, h); P.g.restore(); };
  /* something on a hanger, its middle at x, its hook on y - 6. o: what is on it */
  function coat(P, x, y, c, l, o) {
    const s = Math.round(l * 0.6), d = lit(c, -0.32), h = lit(c, 0.3); o = o || '';
    P.R('#e0d0b0', x, y - 7, 1, 6); P.R('#e0d0b0', x, y - 8, 3, 1); P.ln('#c08a58', x - 10, y + 3, x, y - 2); P.ln('#c08a58', x, y - 2, x + 10, y + 3);
    if (o === 'dress') { P.poly(OUT, [x - 5, y, x + 6, y, x + 7, y + s * 0.6, x + 15, y + l, x - 14, y + l, x - 6, y + s * 0.6]); P.poly(c, [x - 4, y + 1, x + 5, y + 1, x + 6, y + s * 0.6, x + 13, y + l - 1, x - 12, y + l - 1, x - 5, y + s * 0.6]); P.R('#ffe6a0', x - 5, y + s * 0.6 - 1, 11, 3); for (let q = 0; q < 9; q++) P.disc(h, x - 9 + (q * 7) % 20, y + s * 0.7 + 4 + (q * 5) % (l * 0.4), 1); P.ln(d, x + 3, y + s * 0.7, x + 7, y + l - 2); P.ln(d, x - 2, y + s * 0.7, x - 4, y + l - 2); return; }
    P.poly(OUT, [x - 6, y - 1, x + 7, y - 1, x + 14, y + 5, x + 17, y + s, x + 11, y + s + 1, x + 11, y + l + 1, x - 10, y + l + 1, x - 10, y + s + 1, x - 16, y + s, x - 13, y + 5]);
    P.poly(c, [x - 5, y, x + 6, y, x + 13, y + 6, x + 15, y + s - 1, x + 11, y + s - 1, x + 10, y + l, x - 9, y + l, x - 10, y + s - 1, x - 14, y + s - 1, x - 12, y + 6]);
    P.ln(d, x - 9, y + 9, x - 10, y + s - 1); P.ln(d, x + 10, y + 9, x + 10, y + s - 1); P.R(d, x + 6, y + 10, 4, l - 11); P.R(h, x - 9, y + 8, 1, l - 9); P.ln(h, x - 5, y, x - 12, y + 6); P.R(lit(c, -0.45), x - 9, y + l - 2, 19, 1);
    if (o === 'zip') { P.R(OUT, x, y + 2, 1, l - 3); P.R('#ffe6a0', x, y + 8, 1, 3); P.R(d, x - 7, y + s + 2, 5, 1); P.R(d, x + 3, y + s + 2, 5, 1); P.poly('#f4ecf8', [x - 6, y + 1, x + 7, y + 1, x + 5, y + 6, x - 4, y + 6]); for (let q = -5; q < 6; q += 3) P.R('#c8b8dc', x + q, y + 4, 2, 1); }
    else if (o === 'rain') { P.R(OUT, x, y + 4, 1, l - 5); for (let q = y + 10; q < y + l - 4; q += 9) { P.R('#ffffff', x + 2, q, 2, 2); } P.disc(d, x, y + 2, 5); P.disc(lit(c, -0.6), x, y + 3, 3); P.R('rgba(255,255,255,.45)', x - 7, y + 12, 1, l - 18); }
    else if (o === '11') { P.R('#f4f0ff', x - 9, y + s - 4, 19, 4); P.R('#f4f0ff', x - 9, y + l - 6, 19, 3); P.big('11', x - 6, y + 9, '#ffffff', 1, true); }
    else if (o === 'dobok') { P.ln('#b8a8d0', x - 5, y, x + 5, y + s - 2); P.ln('#b8a8d0', x + 6, y, x, y + 9); P.R('#1b1220', x - 10, y + s - 2, 21, 3); P.R('#1b1220', x - 1, y + s, 2, 12); P.R('#1b1220', x + 3, y + s, 2, 10); P.R(GOLD, x + 3, y + s + 7, 2, 1); }
    else if (o === 'stripe') { for (let q = y + 9; q < y + l - 2; q += 7) P.R(h, x - 9, q, 19, 3); }
    else if (o === 'robe') { P.poly(lit(c, 0.45), [x - 5, y, x + 1, y + s, x - 2, y + s, x - 8, y + 3]); P.poly(lit(c, 0.45), [x + 6, y, x, y + s, x + 3, y + s, x + 9, y + 3]); P.R(lit(c, 0.45), x - 10, y + s, 21, 3); P.R(lit(c, 0.45), x + 4, y + s, 2, 12); for (let q = 0; q < 6; q++) P.star('#ffe6a0', x - 6 + (q * 11) % 14, y + 14 + (q * 13) % (l - 20), 1); }
    else if (o === 'plaid') { for (let q = y + 7; q < y + l - 1; q += 8) P.R('rgba(255,240,220,.35)', x - 9, q, 19, 2); for (let q = -6; q < 10; q += 6) P.R('rgba(255,240,220,.28)', x + q, y + 5, 2, l - 6); P.R(OUT, x, y + 3, 1, l - 4); }
  }
  const boots = (P, x, y, c) => { for (const q of [0, 11]) { P.R(OUT, x + q - 1, y - 15, 9, 16); P.R(OUT, x + q + 7, y - 6, 4, 7); P.R(c, x + q, y - 14, 7, 14); P.R(c, x + q + 7, y - 5, 3, 5); P.R('#f4ecf8', x + q, y - 14, 7, 3); P.R(lit(c, 0.35), x + q, y - 11, 1, 9); P.R(lit(c, -0.5), x + q, y - 2, 10, 2); } };
  /* folded things in a pile, from y up */
  const folded = (P, x, y, w, cs) => cs.forEach((c, n) => { P.R(OUT, x - 1, y - 6 - n * 5, w + 2, 7); P.R(c, x, y - 5 - n * 5, w, 5); P.R(lit(c, 0.35), x, y - 5 - n * 5, w, 1); P.R(lit(c, -0.35), x, y - 1 - n * 5, w, 1); P.R(lit(c, -0.2), x + w - 4, y - 4 - n * 5, 4, 3); });
  const carton = (P, x, y, w, h, c, s) => { P.R(OUT, x - 1, y - 1, w + 2, h + 2); P.R(c, x, y, w, h); P.R(lit(c, 0.35), x, y, w, 1); P.R(lit(c, 0.12), x, y + 1, w, 4); P.R(lit(c, -0.3), x, y + 5, w, 1); P.R(lit(c, -0.2), x + w - 2, y + 1, 2, h - 1); P.R(lit(c, -0.35), x, y + h - 1, w, 1); if (s) { const l = s.length * 4 - 1; P.R('#fff4dc', x + ((w - l) >> 1) - 2, y + 7, l + 4, 9); P.text(s, x + ((w - l) >> 1), y + 9, '#5a3448'); } };
  function closet(P, w) {
    const IN = ['#22142f', '#2f1c3c', '#432845', '#573648'];
    P.R(OUT, -20, -46, w + 40, 238); P.fadeV(0, -30, w, 222, IN, 20);
    for (let x = 0; x < w; x += 13) { P.R('rgba(12,6,28,.34)', x, -30, 1, 222); P.R('rgba(255,210,170,.05)', x + 1, -30, 2, 222); if ((x * 7) % 5 === 0) { P.oval('rgba(12,6,28,.28)', x + 7, 40 + (x * 13) % 110, 1, 3); } }
    /* stars that glow in the dark, on the back wall */
    const r = rnd(41); for (let i = 0; i < 46; i++) { const x = r(w), y = 44 + r(84); P.star('rgba(190,255,190,' + (0.18 + r(0.34)).toFixed(2) + ')', x, y, i % 5 ? 0 : 1); }
    /* the long shelf at the top, and all that lives on it */
    const top = (x, a, f) => f(x, 27 + a);
    carton(P, 26, -4, 44, 31, '#c08a5a', 'SKATES'); carton(P, 74, 6, 34, 21, '#5a86b8', 'MITTS'); P.oval(OUT, 132, 27, 18, 9); P.oval('#c8465a', 132, 26, 17, 8); P.oval('#c8465a', 132, 14, 11, 9); P.R('#ffe6a0', 121, 17, 22, 3); P.R(OUT, 112, 26, 40, 2);
    folded(P, 164, 27, 30, ['#4a9a6a', '#e0a03c', '#9a5cc0', '#d8d0e8']); carton(P, 206, 2, 40, 25, '#8a5ab0', 'MASKS'); folded(P, 258, 27, 26, ['#3f7ac8', '#d8465a', '#e8dcf0']); carton(P, 296, -8, 54, 35, '#b8784a', 'PUZZLES'); carton(P, 302, -26, 38, 17, '#4a9a6a', '');
    carton(P, 366, 8, 30, 19, '#d8703c', 'KITES'); folded(P, 408, 27, 34, ['#d8465a', '#f0e6d8', '#3f7ac8']); carton(P, 456, -2, 44, 29, '#5a6ab0', 'SCARVES'); P.R(OUT, 512, 1, 46, 27); P.R('#8a4a3a', 513, 2, 44, 25); P.R('#c07a58', 513, 2, 44, 1); P.R('#5c2c28', 513, 12, 44, 2); for (const q of [521, 544]) { P.R(GOLD, q, 2, 5, 25); P.R('#ffe6a0', q, 2, 1, 25); } P.R(OUT, 528, -4, 16, 6); P.R('#c07a58', 530, -2, 12, 2);
    carton(P, 572, 4, 38, 23, '#c8465a', 'CAPES'); folded(P, 624, 27, 28, ['#e0a03c', '#4a9a6a']); carton(P, 668, -6, 50, 33, '#5a86b8', 'CAMPING'); P.oval(OUT, 742, 18, 17, 10); P.oval('#58a868', 742, 18, 16, 9); P.oval('#88cc88', 738, 14, 8, 4); P.R(GOLD, 734, 9, 2, 18); P.R(GOLD, 750, 9, 2, 18);
    carton(P, 772, 2, 40, 25, '#c08a5a', 'CARDS'); folded(P, 824, 27, 30, ['#9a5cc0', '#3f7ac8', '#f0e6d8', '#d8703c']); carton(P, 866, -2, 48, 29, '#4a8a7a', 'TRAINS'); carton(P, 926, 6, 34, 21, '#d8703c', 'TAPES');
    veil(P, 0, -46, w, 74, 'rgba(34,20,60,.34)');
    P.R(OUT, 0, 27, w, 8); P.R('#a8704a', 0, 28, w, 6); P.R('#e8b078', 0, 28, w, 1); P.R('#6a3e34', 0, 33, w, 1); P.R('rgba(10,4,24,.4)', 0, 35, w, 5);
    /* the rail, and what hangs from it. (The two over the open floor and the one by the way out are alive: closetLive) */
    P.R(OUT, 0, 42, w, 4); P.R('#b8b0c8', 0, 43, w, 2); P.R('#f0ecff', 0, 43, w, 1); for (const x of [40, 200, 352, 504, 656, 808, 960]) { P.R(OUT, x - 2, 35, 5, 9); P.R('#8a84a0', x - 1, 35, 3, 8); }
    const H = [[30, '#3f6fc0', 78, 'zip'], [60, '#d8465a', 66, '11'], [176, '#4a9a6a', 60, 'stripe'], [204, '#f4f0ff', 58, 'dobok'], [234, '#e8b03c', 72, 'rain'], [364, '#a85ac0', 84, 'dress'], [650, '#c8583c', 62, 'plaid'], [680, '#4a6ab0', 80, 'zip'], [712, '#e8a0b8', 66, 'dress'], [880, '#5a9a8a', 60, 'stripe'], [908, '#7a5ab0', 76, 'robe']];
    for (const [x, c, l, o] of H) coat(P, x, 52, c, l, o); veil(P, 0, 46, w, 100, 'rgba(38,22,64,.30)');
    /* cubbies behind the shoe boxes: caps, a globe, slippers, a helmet */
    P.R(OUT, 262, 60, 74, 132); P.R('#6a4048', 263, 61, 72, 131); P.R('#2a1a34', 267, 65, 64, 127); for (const y of [92, 124, 156]) { P.R('#8a5a50', 263, y, 72, 4); P.R('#c08a70', 263, y, 72, 1); P.R('rgba(10,4,24,.4)', 267, y + 4, 64, 3); }
    P.oval('#c8465a', 282, 86, 11, 7); P.R('#c8465a', 271, 87, 24, 5); P.R('#ffe6a0', 281, 78, 3, 2); P.oval('#3f7ac8', 316, 86, 11, 7); P.R('#3f7ac8', 304, 88, 25, 4); P.disc('#4a94d0', 283, 113, 8); P.R('#6fc070', 278, 109, 5, 4); P.R('#6fc070', 284, 115, 5, 3); P.R(GOLD, 278, 121, 11, 3); folded(P, 302, 124, 24, ['#e0a03c', '#9a5cc0', '#4a9a6a']);
    P.oval('#e8dcf0', 285, 150, 14, 8); P.R('#e8dcf0', 271, 150, 28, 6); P.R('#c8465a', 283, 142, 4, 14); P.R('#3a2a50', 275, 151, 20, 3); boots(P, 304, 156, '#c8643c'); P.round('#ff9ab8', 270, 184, 22, 8); P.round('#ff9ab8', 296, 184, 22, 8); P.R('#ffffff', 274, 181, 3, 4); P.R('#ffffff', 279, 181, 3, 4); P.R('#ffffff', 300, 181, 3, 4); P.R('#ffffff', 305, 181, 3, 4); P.R(OUT, 288, 187, 1, 1); P.R(OUT, 314, 187, 1, 1);
    veil(P, 262, 60, 74, 132, 'rgba(38,22,64,.22)');
    /* pegs and hats over the coat rail he climbs onto; coats under it, down to the laundry */
    for (const [x, c, l, o] of [[420, '#d8703c', 58, 'zip'], [446, '#3f6fc0', 50, 'stripe'], [472, '#4a9a6a', 60, 'rain'], [498, '#c8465a', 52, 'plaid'], [524, '#e8dcf0', 56, 'robe'], [550, '#5a86b8', 50, 'zip'], [576, '#e0a03c', 58, 'plaid'], [602, '#9a5cc0', 54, 'stripe']]) coat(P, x, 112, c, l, o); veil(P, 396, 104, 230, 88, 'rgba(38,22,64,.36)');
    P.R('#8a5a50', 396, 58, 226, 5); P.R('#c08a70', 396, 58, 226, 1); for (const x of [418, 456, 494, 532, 570, 606]) { P.R('#ffe6a0', x - 1, 62, 3, 5); P.R('#b8842e', x - 2, 66, 5, 2); }
    P.poly('#c89448', [406, 78, 412, 66, 424, 66, 430, 78]); P.oval('#c89448', 418, 78, 18, 3); P.R('#8a3a3a', 409, 74, 18, 3); P.oval('#d8465a', 456, 74, 10, 9); P.disc('#fff4e4', 456, 64, 3); P.R('#fff4e4', 445, 77, 22, 5); P.R(OUT, 482, 80, 26, 3); P.R('#3a2a50', 485, 62, 19, 19); P.R('#c8465a', 485, 75, 19, 3); P.poly('#58a868', [520, 80, 532, 60, 544, 80]); P.oval('#58a868', 532, 80, 15, 3); P.R('#ffd35c', 526, 74, 12, 3); P.R('#ff8a9a', 537, 62, 2, 9); P.oval('#e8a03c', 570, 75, 11, 8); P.R('#e8a03c', 558, 78, 24, 4); P.R('#ffe6a0', 564, 70, 3, 9); P.R('#ffe6a0', 574, 70, 3, 9); P.oval('#f4ecf8', 606, 74, 9, 8); P.R('#c8b8dc', 596, 78, 20, 4); P.R('#ff9ab8', 601, 58, 3, 10); P.R('#ff9ab8', 608, 58, 3, 10);
    veil(P, 396, 56, 232, 30, 'rgba(38,22,64,.16)');
    /* the sports corner */
    P.ln(OUT, 724, 190, 752, 74, 6); P.ln('#c08a58', 724, 190, 752, 74, 4); P.ln('#ffd9a0', 723, 189, 751, 73, 1); P.poly(OUT, [716, 192, 720, 182, 732, 184, 730, 192]); P.poly('#e8dcf0', [718, 191, 721, 184, 730, 186, 729, 191]); P.ln(OUT, 764, 190, 742, 78, 6); P.ln('#a86a40', 764, 190, 742, 78, 4); P.poly(OUT, [758, 192, 760, 184, 776, 188, 776, 192]); P.poly('#3a2a50', [760, 191, 761, 186, 775, 189, 775, 191]);
    P.hang('#c8b8dc', 786, 70, 838, 70, 34, 0); P.hang('#c8b8dc', 786, 70, 838, 70, 26, 0); for (const [x, y, c] of [[804, 94, '#e8703c'], [820, 92, '#f4f0ff'], [812, 82, '#58a868'], [800, 82, '#d8465a'], [826, 80, '#e8c040']]) { P.disc(OUT, x, y, 8); P.disc(c, x, y, 7); P.disc(lit(c, 0.35), x - 2, y - 3, 3); P.R(lit(c, -0.4), x - 6, y + 1, 12, 1); } for (let q = 0; q < 9; q++) { P.ln('rgba(232,220,250,.55)', 788 + q * 6, 74 + Math.round(Math.sin((q + 0.4) / 9 * 3.1) * 22), 794 + q * 5, 96 + Math.round(Math.sin((q + 1) / 9 * 3.1) * 5), 1); }
    P.R(OUT, 846, 122, 34, 70); P.R('#c8465a', 847, 123, 32, 69); P.R('#ff8a8a', 847, 123, 32, 1); P.R('#8a2a3c', 847, 156, 32, 2); for (const y of [130, 163]) { P.R('#e8c8c0', 851, y, 24, 14); for (let q = 0; q < 4; q++) P.R('#8a2a3c', 851, y + 3 + q * 3, 24, 1); } P.oval(OUT, 863, 112, 14, 12); P.oval('#3f7ac8', 863, 112, 13, 11); P.R('#8ab8f0', 853, 106, 8, 2); P.R('#ffe6a0', 861, 101, 4, 20); P.oval(OUT, 902, 178, 13, 13); P.oval('#c8864a', 902, 178, 12, 12); P.R('#6a3a28', 890, 177, 24, 1); P.R('#6a3a28', 901, 166, 1, 24); P.ln('#6a3a28', 893, 170, 911, 186); boots(P, 922, 192, '#5a7ab8');
    veil(P, 706, 60, 260, 132, 'rgba(38,22,64,.22)');
    /* shoes along the wall */
    P.R('#4a2c40', 0, 186, w, 6); P.R('#8a5a58', 0, 186, w, 1);
    for (const [x, c] of [[112, '#d8465a'], [130, '#3f7ac8'], [152, '#58a868'], [170, '#e0a03c'], [604, '#9a5cc0'], [662, '#d8703c']]) { P.R(OUT, x - 1, 183, 11, 9); P.R(OUT, x + 8, 185, 9, 7); P.R(c, x, 184, 9, 6); P.R(c, x + 8, 186, 7, 4); P.R(lit(c, 0.4), x, 184, 9, 1); P.R('#ffffff', x, 190, 15, 2); P.R('#ffffff', x + 6, 186, 4, 1); }
    /* the uprights between the parts */
    for (const x of [252, 340, 388, 632, 704]) { P.R(OUT, x - 1, 35, 10, 157); P.R('#7a4a44', x, 35, 8, 157); P.R('#b87a60', x, 35, 1, 157); P.R('#4a2c34', x + 7, 35, 1, 157); }
    /* two bulbs on strings, and their light */
    for (const x of [150, 300, 664, 846]) { P.R('#1b1220', x, -30, 1, 78); }
    P.dark(w / 2, 192, w * 0.6, 0.26, 40);
    for (const x of [150, 300, 664, 846]) { P.R('#c8a040', x - 2, 46, 5, 4); P.disc('#fff6d0', x, 53, 4); P.disc('#ffe08a', x, 54, 3); P.glow('#ffc070', x, 56, 88, 0.5); P.glow('#ffd890', x, 54, 26, 0.7); }
    /* the frame: a wide wooden doorway at each end, both doors pushed aside */
    P.R(OUT, -20, -48, w + 40, 22); P.R('#8a5535', -19, -47, w + 38, 20); P.R('#e0a066', -19, -47, w + 38, 2); P.R('#5c3424', -19, -30, w + 38, 3); for (let x = 20; x < w; x += 54) if (Math.abs(x - w / 2) > 34) P.star('#ffd98a', x, -38, 2);
    for (const [x, k] of [[-20, 0], [w - 4, 1]]) { P.R(OUT, x, -30, 24, 222); P.R('#8a5535', x + 1, -30, 22, 222); P.R('#d8965a', x + (k ? 1 : 21), -30, 2, 222); P.R('#5c3424', x + (k ? 21 : 1), -30, 2, 222); for (const y of [-14, 52, 118]) { P.R('#6a3c28', x + 5, y, 14, 56); P.R('#a86a40', x + 6, y + 1, 12, 54); P.R('#c98a55', x + 6, y + 1, 12, 1); } P.disc(GOLD, x + (k ? 5 : 18), 112, 2); }
    P.big('CLOSET', w / 2 - 20, -41, '#ffe9a8', 1, true);
  }
  /* the coats that swing when he runs past them, and the stars that wake up around him */
  const SWING = [[118, '#e0a03c', 62, 'zip', 0], [286 + 520, '#d8465a', 60, 'robe', 0], [950, '#3f8ad0', 64, 'rain', 0]], COATS = {};
  function closetLive(P, t, B, x0) {
    const px = near(B, x0), fast = B.P ? Math.abs(B.P.vx) : 0;
    for (const q of SWING) {
      const [x, c, l, o] = q; if (Math.abs(px - x) < 22 && fast > 0.6) { q[4] = Math.min(1, q[4] + 0.25); q[5] = Math.sign(B.P.vx); } else q[4] *= 0.975; const key = o + c, im = COATS[key] || (COATS[key] = K.pic(38, l + 12, (Z) => { coat(Z, 18, 9, c, l, o); veil(Z, 0, 0, 38, l + 12, 'rgba(38,22,64,.16)'); }));
      const a = B.reduced ? 0 : q[4] * Math.sin(t / 6 + x) * 7 + Math.sin(t / 50 + x) * 0.8; for (let r = 0; r < l + 12; r += 4) P.g.drawImage(im, 0, r, 38, 4, Math.round(x - 18 + a * r / (l + 12)), 43 + r, 38, 4);
    }
    if (!B.lite && Math.abs(px - 500) < 560) for (let i = 0; i < 26; i++) { const h = K.hash(i, 5), x = (h % 1000), y = 46 + (h >> 9) % 70, d = Math.abs(px - x); if (d > 90) continue; const k = (1 - d / 90) * (0.6 + 0.4 * Math.sin(t / 7 + i)); P.g.globalAlpha = k; P.star('#d8ffd0', x, y, i % 3 ? 1 : 2); P.g.globalAlpha = 1; }
  }
  /* the toys who live on the top shelf: they stand on y = 0. Each is a small picture of its own */
  const TOYS11 = {
    bear(P, x) { P.oval(OUT, x, -13, 16, 14); P.oval('#a86a3c', x, -13, 15, 13); P.oval('#d8a878', x, -11, 9, 9); for (const k of [-1, 1]) { P.disc(OUT, x + k * 11, -45, 6); P.disc('#a86a3c', x + k * 11, -45, 5); P.disc('#d8a878', x + k * 11, -45, 2); P.oval(OUT, x + k * 13, -3, 8, 5); P.oval('#8a5230', x + k * 13, -3, 7, 4); P.oval('#d8a878', x + k * 14, -3, 3, 2); P.oval(OUT, x + k * 15, -17, 5, 9); P.oval('#8a5230', x + k * 15, -17, 4, 8); } P.oval(OUT, x, -34, 15, 13); P.oval('#a86a3c', x, -34, 14, 12); P.oval('#c88a54', x - 4, -39, 6, 4); P.oval('#e8c49a', x, -29, 7, 5); P.R(OUT, x - 2, -32, 5, 3); P.R(OUT, x, -29, 1, 3); P.R(OUT, x - 7, -37, 2, 3); P.R(OUT, x + 6, -37, 2, 3); P.R('#ffffff', x - 7, -37, 1, 1); P.R('#ffffff', x + 6, -37, 1, 1); P.poly('#d8465a', [x - 8, -24, x, -20, x - 8, -17]); P.poly('#d8465a', [x + 9, -24, x + 1, -20, x + 9, -17]); P.disc('#ff8a9a', x, -21, 2); },
    rings(P, x) { P.R(OUT, x - 2, -44, 5, 42); P.R('#ffe6a0', x - 1, -43, 3, 41); ['#d8465a', '#e88a3c', '#f0c84a', '#58b06a', '#3f8ad0'].forEach((c, n) => { const w = 15 - n * 2, y = -6 - n * 7; P.round(OUT, x - w - 1, y - 1, w * 2 + 3, 8); P.round(c, x - w, y, w * 2 + 1, 6); P.R(lit(c, 0.45), x - w + 2, y, w * 2 - 3, 1); P.R(lit(c, -0.3), x - w + 1, y + 5, w * 2 - 1, 1); }); P.disc('#d8465a', x, -44, 3); },
    robot(P, x) { P.R(OUT, x - 12, -9, 9, 9); P.R(OUT, x + 4, -9, 9, 9); P.R('#6a84a8', x - 11, -8, 7, 7); P.R('#6a84a8', x + 5, -8, 7, 7); P.R(OUT, x - 14, -31, 29, 24); P.R('#8ab0d0', x - 13, -30, 27, 22); P.R('#d0ecf8', x - 13, -30, 27, 1); P.R('#2a3a5a', x - 8, -26, 17, 9); for (let q = 0; q < 4; q++) P.R(['#ff6a6a', '#ffd35c', '#6ae08a', '#6ac8ff'][q], x - 6 + q * 4, -23, 2, 3); P.disc(GOLD, x, -12, 2); for (const k of [-1, 1]) { P.R(OUT, x + k * 17 - 2, -29, 5, 16); P.R('#6a84a8', x + k * 17 - 1, -28, 3, 13); P.R('#d8465a', x + k * 17 - 2, -14, 5, 4); } P.R(OUT, x - 9, -45, 19, 14); P.R('#b8d4e8', x - 8, -44, 17, 12); P.disc('#ffe08a', x - 4, -39, 2); P.disc('#ffe08a', x + 5, -39, 2); P.R('#2a3a5a', x - 4, -35, 9, 1); P.R(OUT, x, -51, 1, 6); P.disc('#ff6a6a', x, -52, 2); },
    rocket(P, x) { P.poly(OUT, [x - 9, -4, x - 9, -40, x, -58, x + 1, -58, x + 10, -40, x + 10, -4]); P.poly('#f0e8f8', [x - 8, -4, x - 8, -40, x, -56, x + 1, -56, x + 9, -40, x + 9, -4]); P.poly('#d8465a', [x - 7, -42, x, -56, x + 1, -56, x + 8, -42]); P.R('#c8b8dc', x + 5, -40, 4, 36); P.disc(OUT, x, -31, 5); P.disc('#8ad8ff', x, -31, 4); P.R('#ffffff', x - 2, -33, 2, 2); P.poly('#d8465a', [x - 9, -20, x - 17, -2, x - 9, -6]); P.poly('#a82a44', [x + 10, -20, x + 18, -2, x + 10, -6]); P.R('#3f7ac8', x - 8, -17, 17, 4); P.R(OUT, x - 5, -4, 11, 4); },
    drum(P, x) { P.R(OUT, x - 17, -25, 35, 25); P.R('#d8465a', x - 16, -24, 33, 23); P.R('#a82a44', x + 9, -20, 8, 16); for (let q = 0; q < 33; q += 8) { P.ln('#ffe6a0', x - 16 + q, -20, x - 12 + q, -5); P.ln('#ffe6a0', x - 12 + q, -5, x - 8 + q, -20); } P.R('#f0c04c', x - 17, -25, 35, 4); P.R('#fff4d8', x - 17, -25, 35, 1); P.R('#f0c04c', x - 17, -4, 35, 4); P.oval('#fff4e4', x, -26, 16, 2); P.ln('#c08a58', x - 13, -36, x + 4, -27, 2); P.ln('#c08a58', x + 14, -37, x - 2, -28, 2); P.disc('#fff4e4', x - 14, -37, 2); P.disc('#fff4e4', x + 15, -38, 2); },
    castle(P, x) { for (const [a, h, c] of [[-20, 40, '#9a7ac8'], [12, 34, '#9a7ac8'], [-10, 26, '#b898d8']]) { const w = a === -10 ? 22 : 12; P.R(OUT, x + a - 1, -h - 1, w + 2, h + 1); P.R(c, x + a, -h, w, h); P.R(lit(c, 0.35), x + a, -h, 1, h); for (let q = 0; q < w; q += 4) P.R(OUT, x + a + q + 2, -h - 1, 2, 2); } for (const [a, h] of [[-14, 40], [18, 34]]) { P.poly(OUT, [x + a - 9, -h, x + a, -h - 18, x + a + 9, -h]); P.poly('#e87a9a', [x + a - 7, -h - 1, x + a, -h - 15, x + a + 7, -h - 1]); P.R('#ffe08a', x + a, -h - 23, 1, 6); P.poly('#ffe08a', [x + a + 1, -h - 23, x + a + 7, -h - 21, x + a + 1, -h - 19]); P.R('#ffe6a0', x + a - 1, -h + 10, 3, 5); } P.poly(OUT, [x - 5, 0, x - 5, -11, x, -16, x + 1, -16, x + 6, -11, x + 6, 0]); P.poly('#6a4a90', [x - 4, 0, x - 4, -10, x, -14, x + 1, -14, x + 5, -10, x + 5, 0]); },
    dino(P, x) { const c = '#58a868'; P.poly(OUT, [x - 30, -2, x - 12, -22, x + 6, -28, x + 10, -48, x + 28, -50, x + 31, -40, x + 18, -36, x + 16, -14, x + 14, 0, x + 6, 0, x + 5, -8, x - 4, -8, x - 5, 0, x - 13, 0, x - 14, -8]); P.poly(c, [x - 26, -4, x - 11, -20, x + 7, -26, x + 12, -46, x + 27, -48, x + 29, -41, x + 16, -38, x + 14, -14, x + 12, -1, x + 8, -1, x + 7, -10, x - 6, -10, x - 7, -1, x - 11, -1, x - 12, -10]); P.poly('#a8dc98', [x - 6, -11, x + 10, -24, x + 13, -14, x + 8, -10]); for (const [a, b] of [[-14, -20], [-6, -25], [2, -28], [7, -36], [10, -46]]) P.poly('#f0a84a', [x + a, b + 2, x + a - 1, b - 5, x + a + 6, b]); P.R(OUT, x + 21, -46, 2, 3); P.R('#ffffff', x + 21, -46, 1, 1); P.R(OUT, x + 24, -42, 5, 1); },
    globe(P, x) { P.R('#8a5535', x - 9, -4, 19, 4); P.R('#d8965a', x - 9, -4, 19, 1); P.R('#8a5535', x - 1, -9, 3, 6); P.disc(OUT, x, -23, 15); P.disc('#3f8ad0', x, -23, 14); P.disc('#6ab8f0', x - 4, -28, 6); for (const [a, b, w, h] of [[-9, -30, 8, 6], [-6, -24, 5, 8], [3, -31, 7, 5], [4, -24, 6, 6], [-2, -14, 7, 3]]) P.R('#78c878', x + a, b, w, h); P.ln('#ffe09a', x - 12, -34, x + 13, -12); P.ln(GOLD, x + 13, -36, x + 17, -22); P.ln(GOLD, x + 17, -22, x + 8, -8); },
    boat(P, x) { P.poly(OUT, [x - 22, -14, x + 22, -14, x + 14, 0, x - 14, 0]); P.poly('#c8643c', [x - 20, -13, x + 20, -13, x + 13, -1, x - 13, -1]); P.R('#ffb07a', x - 19, -13, 38, 1); P.R('#ffffff', x - 17, -9, 34, 2); P.R(OUT, x - 1, -50, 3, 37); P.R('#8a5535', x, -49, 1, 36); P.poly(OUT, [x + 2, -48, x + 20, -18, x + 2, -18]); P.poly('#fff4e4', [x + 3, -45, x + 18, -19, x + 3, -19]); P.poly('#d8465a', [x + 3, -35, x + 9, -34, x + 15, -24, x + 3, -24]); P.poly(OUT, [x - 2, -44, x - 17, -18, x - 2, -18]); P.poly('#d8ecf8', [x - 3, -41, x - 15, -19, x - 3, -19]); P.poly('#ffe08a', [x + 1, -55, x + 9, -52, x + 1, -49]); },
    horse(P, x) { P.R('#c8465a', x - 20, -3, 40, 3); P.ln('#c8465a', x - 23, -8, x - 18, -2, 3); P.ln('#c8465a', x + 23, -8, x + 18, -2, 3); for (const a of [-12, 10]) { P.R(OUT, x + a - 1, -16, 5, 14); P.R('#d8a068', x + a, -16, 3, 14); } P.oval(OUT, x, -20, 17, 9); P.oval('#e8b87a', x, -20, 16, 8); P.poly(OUT, [x + 8, -22, x + 13, -44, x + 24, -42, x + 30, -32, x + 22, -30, x + 17, -14]); P.poly('#e8b87a', [x + 10, -22, x + 14, -42, x + 23, -40, x + 28, -33, x + 20, -32, x + 15, -16]); P.poly('#7a4630', [x + 9, -24, x + 12, -45, x + 17, -44, x + 13, -22]); P.poly('#7a4630', [x - 16, -24, x - 25, -10, x - 18, -10, x - 12, -20]); P.R(OUT, x + 20, -38, 2, 2); P.R('#3f7ac8', x - 7, -29, 13, 10); P.R('#ffe6a0', x - 7, -21, 13, 1); },
    top(P, x) { P.poly(OUT, [x - 14, -18, x + 14, -18, x + 1, 0, x, 0]); P.poly('#9a5cc0', [x - 12, -17, x + 12, -17, x, -1]); P.R('#f0c84a', x - 13, -19, 27, 4); P.R('#fff0b0', x - 13, -19, 27, 1); P.R('#d8465a', x - 8, -12, 17, 2); P.oval('#c890e8', x, -20, 11, 3); P.R(OUT, x - 1, -30, 3, 10); P.R('#ffe6a0', x, -30, 1, 9); P.disc('#d8465a', x, -31, 2); },
    abacus(P, x) { P.R(OUT, x - 17, -38, 35, 38); P.R('#c08a58', x - 16, -37, 33, 36); P.R('#3a2440', x - 13, -34, 27, 30); [['#d8465a', 0, 3], ['#f0c84a', 5, 2], ['#58b06a', 2, 4], ['#3f8ad0', 8, 3]].forEach(([c, a, n], k) => { const y = -31 + k * 7; P.R('#c8b8dc', x - 13, y + 2, 27, 1); for (let q = 0; q < n; q++) P.R(c, x - 12 + a + q * 5, y, 4, 5); P.R(c, x + 9, y, 4, 5); }); }
  };
  function shelfRoom(P, w) {
    /* the wall over the shelf: a painted sky with a mobile, a height chart, his own drawings */
    const Y = 96;
    P.R(OUT, 208, 30, 122, 62); P.R('#b87a4a', 209, 31, 120, 60); P.R('#e0aa70', 209, 31, 120, 1); P.fadeV(213, 35, 112, 52, ['#23306e', '#4a4a9a', '#8a62a8'], 8); for (let i = 0; i < 18; i++) P.star('rgba(255,240,190,.8)', 218 + (i * 37) % 104, 39 + (i * 23) % 40, i % 5 ? 0 : 1); P.disc('#ffe9a8', 300, 50, 7); P.disc('#3a3f86', 303, 48, 6); P.oval('#e0a060', 252, 60, 9, 9); P.oval('#f0c890', 252, 60, 16, 2); P.disc('#6ac8a8', 280, 72, 5); P.text('MY SPACE MAP', 224, 80, '#ffe6a0');
    /* the shelf's own boards and brackets; under it the toy cupboard */
    for (const [a, b] of [[224, 416], [448, 656], [688, 880]]) { P.R('rgba(14,6,34,.34)', a - 4, Y + 8, b - a + 10, 12); for (let x = a + 14; x < b; x += 58) { P.poly(OUT, [x - 1, Y + 7, x + 6, Y + 7, x + 6, Y + 26]); P.poly('#8a5535', [x, Y + 7, x + 5, Y + 7, x + 5, Y + 23]); } }
    const set = (list) => list.forEach(([k, x]) => { P.g.save(); P.g.translate(0, Y + 1); TOYS11[k](P, x); P.g.restore(); });
    set([['bear', 250], ['rings', 292], ['robot', 334], ['drum', 380], ['castle', 480], ['top', 524], ['dino', 568], ['abacus', 618], ['rocket', 716], ['globe', 758], ['boat', 806], ['horse', 850]]);
    veil(P, 200, 30, 700, 68, 'rgba(40,27,86,.20)');
    P.R(OUT, 262, 124, 574, 68); P.R('#6a4058', 263, 125, 572, 67); P.R('#d29a96', 259, 121, 580, 4); P.R('#ffcfa8', 259, 121, 580, 1); P.R('#3a2240', 263, 125, 572, 2);
    const bins = [['CARS', '#d8465a'], ['BLOCKS', '#3f7ac8'], ['BALLS', '#e0a03c'], ['PUPPETS', '#9a5cc0'], ['TRAINS', '#4a9a6a'], ['DRESS UP', '#d87aa0'], ['ROCKS', '#5a86b8'], ['CRAFTS', '#d8703c'], ['GAMES', '#58a868']];
    bins.forEach(([s, c], n) => { const x = 269 + n * 63; P.R('#241634', x, 131, 57, 56); for (let q = 0; q < 6; q++) { const d = [lit(c, 0.3), '#ffe08a', '#8ad8ff', '#ff9ab8', '#a8f0a0', '#e8dcf0'][(q + n) % 6]; if (q % 2) P.disc(d, x + 8 + q * 8, 151, 4); else P.R(d, x + 5 + q * 8, 145, 7, 9); } P.R(OUT, x + 2, 152, 53, 35); P.R(c, x + 3, 153, 51, 33); P.R(lit(c, 0.4), x + 3, 153, 51, 2); P.R(lit(c, -0.3), x + 3, 183, 51, 3); const l = s.length * 4 - 1; P.R('#fff4dc', x + 28 - (l >> 1) - 3, 163, l + 6, 10); P.text(s, x + 28 - (l >> 1), 166, '#4a2c48'); });
    veil(P, 259, 121, 582, 71, 'rgba(40,27,86,.24)'); P.glow('#ffb45c', 548, 132, 120, 0.16, 60);
    /* the place of the jack-in-the-box: his own rug and a lamp */
    P.oval('#3a2450', 906, 191, 34, 4); P.oval('#d8465a', 906, 190, 32, 3); P.oval('#ffe6a0', 906, 190, 24, 2); P.oval('#3f7ac8', 906, 190, 18, 1);
  }
  /* JACK IN THE BOX: shut and turning his crank while he waits; when Kinan comes near he jumps out, waves, and goes back in */
  const JACK = { up: 0, v: 0 };
  function jack(P, t, B, x, wx) {
    const d = near(B, wx), on = Math.abs(d) < 46; JACK.v += ((on ? 1 : 0) - JACK.up) * (on ? 0.16 : 0.05); JACK.v *= on ? 0.8 : 0.7; JACK.up += JACK.v; const u = Math.max(0, JACK.up), h = Math.round(u * 34), sw = B.reduced ? 0 : Math.sin(t / 5) * 3 * u;
    P.R(OUT, x - 15, 160, 31, 31); P.R('#3f7ac8', x - 14, 161, 29, 29); P.R('#8ab8f0', x - 14, 161, 29, 1); P.R('#2a4f94', x + 9, 162, 6, 28); P.star('#ffe08a', x, 175, 6); P.star('#ffe08a', x - 9, 166, 1); P.star('#ffe08a', x + 9, 185, 1);
    if (h > 3) {
      for (let q = 0; q < h; q += 4) P.R(q % 8 ? '#e8e0f8' : '#9a90b8', x - 5 + sw * q / 34, 158 - q, 11, 2);
      const X = Math.round(x + sw), Y = 158 - h; P.poly(OUT, [X - 13, Y - 1, X, Y - 8, X + 14, Y - 1, X + 9, Y + 4, X - 8, Y + 4]); P.poly('#58b06a', [X - 11, Y - 1, X, Y - 7, X + 12, Y - 1, X + 8, Y + 3, X - 7, Y + 3]); P.R('#ffe08a', X - 11, Y - 1, 3, 2); P.R('#ffe08a', X + 9, Y - 1, 3, 2);
      P.disc(OUT, X, Y - 14, 10); P.disc('#ffd8b0', X, Y - 14, 9); P.disc('#ff8a7a', X, Y - 13, 2); P.R(OUT, X - 5, Y - 18, 2, 3); P.R(OUT, X + 4, Y - 18, 2, 3); P.R('#d8465a', X - 4, Y - 9, 9, 2); P.R('#ffffff', X - 3, Y - 9, 7, 1); P.R('#ffb0a0', X - 8, Y - 13, 3, 2); P.R('#ffb0a0', X + 6, Y - 13, 3, 2);
      P.poly(OUT, [X - 11, Y - 19, X - 17, Y - 30, X - 3, Y - 26, X, Y - 37, X + 4, Y - 26, X + 18, Y - 30, X + 12, Y - 19]); P.poly('#d8465a', [X - 9, Y - 20, X - 15, Y - 28, X - 2, Y - 24, X, Y - 33, X, Y - 20]); P.poly('#f0c84a', [X + 1, Y - 20, X + 1, Y - 33, X + 4, Y - 24, X + 16, Y - 28, X + 10, Y - 20]); for (const [a, b] of [[-17, -30], [0, -38], [18, -30]]) P.disc('#ffe9a8', X + a, Y + b, 2);
      for (const k of [-1, 1]) { const w = k > 0 && !B.reduced ? Math.sin(t / 4) * 4 : 0; P.ln('#58b06a', X + k * 10, Y, X + k * 18, Y - 7 + w, 3); P.disc('#ffd8b0', X + k * 19, Y - 9 + w, 2); }
      P.poly(OUT, [x - 15, 160, x - 30, 150, x - 28, 147, x - 13, 157]); P.poly('#8ab8f0', [x - 15, 159, x - 28, 149, x - 27, 148, x - 13, 158]);
    } else { P.R(OUT, x - 16, 156, 33, 5); P.R('#8ab8f0', x - 15, 157, 31, 3); P.R('#d0e8ff', x - 15, 157, 31, 1); P.R(GOLD, x - 2, 156, 5, 3); }
    const a = t / 16 * (on ? 0 : 1); P.ln('#c8c0d8', x + 15, 176, x + 19, 176, 2); P.ln('#c8c0d8', x + 19, 176, x + 19 + Math.cos(a) * 5, 176 + Math.sin(a) * 5, 2); P.disc('#d8465a', x + 19 + Math.cos(a) * 6, 176 + Math.sin(a) * 6, 2);
  }
  /* behind the music mat: his band corner */
  function band(P, w) {
    P.R(OUT, 70, 26, 86, 60); P.R('#8a5535', 71, 27, 84, 58); P.R('#2f5a4a', 74, 30, 78, 52); P.R('#4a7a66', 74, 30, 78, 1); P.text('TODAY: 11!', 94, 36, '#fff4dc'); for (let q = 0; q < 5; q++) P.R('rgba(255,250,230,.55)', 80, 50 + q * 5, 66, 1); for (const [x, y] of [[86, 66], [94, 66], [102, 63], [110, 66], [118, 56], [126, 58]]) { P.R('#fff4dc', x, y, 4, 3); P.R('#fff4dc', x + 3, y - 9, 1, 10); } P.poly('#fff4dc', [139, 56, 146, 52, 146, 74, 142, 74]); P.R('#c08a58', 71, 84, 84, 4);
    /* the drum kit */
    P.disc(OUT, 232, 166, 25); P.disc('#d8465a', 232, 166, 24); P.disc('#fff4e4', 232, 166, 19); P.disc('#e8d8d0', 235, 169, 16); P.disc('#fff4e4', 231, 165, 16); P.star('#e0a03c', 232, 166, 9); P.big('K', 230, 163, '#d8465a', 1, true); P.R(OUT, 196, 146, 26, 20); P.R('#3f7ac8', 197, 147, 24, 18); P.R('#ffe6a0', 196, 146, 26, 3); P.R(OUT, 246, 142, 28, 20); P.R('#3f7ac8', 247, 143, 26, 18); P.R('#ffe6a0', 246, 142, 28, 3); P.R('#b8b0c8', 186, 122, 2, 70); P.oval('#e0a03c', 187, 122, 17, 2); P.oval('#ffe09a', 187, 121, 14, 1); P.R('#b8b0c8', 282, 114, 2, 78); P.oval('#e0a03c', 283, 114, 19, 2); P.oval('#ffe09a', 283, 113, 15, 1);
    /* a guitar and a trumpet on their stand, a stool */
    P.oval(OUT, 330, 172, 15, 14); P.oval('#3f8a6a', 330, 172, 14, 13); P.oval(OUT, 331, 152, 11, 10); P.oval('#3f8a6a', 331, 152, 10, 9); P.oval('#6fc49a', 327, 168, 8, 7); P.disc('#1b1220', 331, 162, 4); P.R(OUT, 329, 106, 6, 48); P.R('#6a3a30', 330, 106, 4, 48); P.R('#c08a70', 330, 106, 1, 48); P.R('#3a2024', 327, 98, 10, 10); P.R('#ffe9c0', 331, 110, 1, 62); P.ln('#8a84a0', 318, 191, 330, 176, 2); P.ln('#8a84a0', 342, 191, 330, 176, 2);
    P.R(OUT, 366, 158, 30, 6); P.R('#c8465a', 367, 159, 28, 4); P.R('#ff9a9a', 367, 159, 28, 1); for (const x of [369, 390]) { P.R(OUT, x - 1, 164, 5, 28); P.R('#a86a40', x, 164, 3, 28); } P.poly('#f0c04c', [370, 154, 390, 150, 400, 142, 400, 160, 390, 154, 370, 157]); P.R('#fff0b0', 372, 153, 18, 1);
    /* two loudspeakers: their cones move with the notes (bandLive) */
    for (const x of [20, 424]) { P.R(OUT, x - 1, 126, 38, 66); P.R('#3a2a50', x, 127, 36, 64); P.R('#6a5488', x, 127, 36, 1); P.R('#6a5488', x, 127, 1, 64); P.disc(OUT, x + 18, 142, 8); P.disc('#6a5488', x + 18, 142, 7); }
    veil(P, 0, 0, w, 192, 'rgba(40,27,86,.22)');
    P.hang('#e8d8f0', 0, 14, 240, 14, 12, 0); P.hang('#e8d8f0', 240, 14, 460, 14, 12, 0);
  }
  function bandLive(P, t, B) {
    const N = B.L && B.L.fun && B.L.fun.notes, v = N ? Math.max(0, ...N.lit) / 26 : 0, k = Math.round(v * 3);
    for (const x of [20, 424]) { P.disc(OUT, x + 18, 171, 15); P.disc('#6a5488', x + 18, 171, 14); P.disc('#241634', x + 18, 171, 9 + k); P.disc('#8a78a8', x + 18, 171, 4 + k); P.R('#e8dcf8', x + 15, 167, 3, 2); P.disc('#241634', x + 18, 142, 3 + (k >> 1)); if (v > 0.1 && !B.lite) { P.g.globalAlpha = v * 0.5; for (const s of [-1, 1]) for (let q = 1; q < 3; q++) P.ln('#ffe6a0', x + 18 + s * (20 + q * 5), 162 - q * 2, x + 18 + s * (20 + q * 5), 180 + q * 2, 1); P.g.globalAlpha = 1; } }
    const C = ['#ff6a7a', '#ffb04a', '#ffe06a', '#7ae08a', '#6ac8ff', '#a88aff']; for (let q = 0; q < 23; q++) { const f = (q % 12 + 0.5) / 12, a = q < 12 ? 0 : 240, x = a + f * (q < 12 ? 240 : 220), y = 14 + Math.sin(f * Math.PI) * 12, on = 0.45 + 0.55 * Math.abs(Math.sin(t / 22 + q * 1.3)); P.g.globalAlpha = Math.min(1, on + v); P.R(C[q % 6], x - 1, y + 1, 4, 5); if (!B.lite) { P.g.globalAlpha = (on + v) * 0.25; P.R(C[q % 6], x - 3, y - 1, 8, 9); } P.g.globalAlpha = 1; }
  }
  /* THE BIG BED: the mattress is a trampoline, whatever the sign says. at 246-264, so x 0 is the bed's foot */
  function bigBed(P, w) {
    /* the wall behind: a headboard with stars, the sign, a night table */
    P.R(OUT, 284, -92, 12, 124); P.R('#8a5535', 285, -91, 10, 122); P.R('#e0a066', 285, -91, 2, 122); P.R('#5c3424', 293, -91, 2, 122); P.disc(OUT, 290, -95, 6); P.disc(GOLD, 290, -95, 5); P.R('#fff0b0', 287, -98, 2, 2);
    P.R(OUT, 296, -74, 16, 106); P.R('#a86a40', 296, -73, 15, 104); P.R('#d8965a', 296, -73, 15, 2); for (const y of [-60, -30, 0]) { P.R('#8a5030', 298, y, 11, 22); P.R('#c98a55', 298, y, 11, 1); }
    P.R(OUT, 8, 14, 288, 18); P.R('#8a5535', 9, 15, 286, 9); P.R('#d8965a', 9, 15, 286, 1); P.R('#5c3424', 9, 23, 286, 1);
    /* the blanket hangs over the side: big patches with a hem */
    const C = ['#d8465a', '#3f6fc0', '#e8b04a', '#4a9a6a', '#a868c8', '#e8dcf0', '#e8803c', '#5ab0d0'];
    for (let x = 16, n = 0; x < 272; x += 16, n++) { const c = C[(n * 3) % 8], h = 17 + (n % 2); P.R(OUT, x, 5, 16, h + 1); P.R(c, x, 5, 16, h); P.R(lit(c, 0.25), x, 9, 16, 1); P.R(lit(c, -0.25), x + 15, 5, 1, h); if (n % 3 === 0) P.star(lit(c, 0.65), x + 7, 14, 3); else if (n % 3 === 1) { for (const [a, b] of [[4, 12], [10, 12], [7, 17]]) P.disc(lit(c, 0.55), x + a, b, 1); } else for (let q = 11; q < 21; q += 4) P.R(lit(c, 0.45), x + 2, q, 11, 1); P.R('#fff4e4', x, 5 + h - 3, 16, 2); }
    /* its foot: a board with a rail, its corner posts */
    P.R(OUT, -8, -30, 11, 62); P.R('#8a5535', -7, -29, 9, 61); P.R('#e0a066', -7, -29, 2, 61); P.R('#5c3424', 0, -29, 2, 61); P.disc(OUT, -3, -33, 6); P.disc(GOLD, -3, -33, 5); P.R('#fff0b0', -6, -36, 2, 2);
    P.R(OUT, 0, 0, 16, 32); P.R('#a86a40', 1, 1, 14, 14); P.R('#ffe2ac', 0, 0, 16, 2); P.R('#d8965a', 0, 2, 16, 2); P.R('#5c3424', 1, 14, 14, 1); P.R('#8a5535', 3, 16, 7, 16); P.R('#d8965a', 3, 16, 1, 16);
    /* its head: two fat pillows */
    P.R(OUT, 272, 16, 16, 16); P.R('#8a5535', 276, 16, 7, 16); P.round(OUT, 269, 0, 36, 17); P.round('#ffffff', 270, 0, 34, 15); P.R('#e8e0f8', 271, 8, 32, 6); P.R('#c8bce0', 271, 14, 32, 1); P.R('#ffffff', 273, 0, 28, 3); for (let q = 0; q < 5; q++) P.star('#a8c8f0', 277 + q * 6, 6 + (q % 2) * 4, 1);
  }
  function bedLive(P, t, B) {
    /* the mattress: sixteen blocks of spring under one sheet; it dips where he lands */
    const px = near(B, 247 * 16), low = B.P && B.P.springy && B.P.vy < -9.5 ? 1 : 0;
    for (let x = 0; x < 256; x += 8) { const d = Math.abs(px - x - 4), dip = low && d < 26 ? Math.round((1 - d / 26) * 5) : 0, X = 16 + x, c = (x >> 3) % 2 ? '#fdf6ff' : '#eadff6'; P.R(OUT, X, -1 + dip, 8, 1); P.R(c, X, dip, 8, 6); P.R('#ffffff', X, dip, 8, 1); P.R('#c8b4dc', X, 5 + dip, 8, 1); if ((x >> 3) % 4 === 1) P.R('#8ab8f0', X + 3, 2 + dip, 2, 2); }
    const k = Math.floor(t / 7) % 9; P.g.globalAlpha = 1 - k / 9; for (let x = 32; x < 256; x += 48) { P.R('#fff3b8', 16 + x + 7, -5 - k, 2, 1); P.R('#fff3b8', 16 + x + 6, -4 - k, 4, 1); P.R('#fff3b8', 16 + x + 5, -3 - k, 2, 1); P.R('#fff3b8', 16 + x + 9, -3 - k, 2, 1); } P.g.globalAlpha = 1;
    /* two eyes in the dark under the bed ... it is only Teddy, who dropped his night light */
    const x = 146, q = near(B, 246 * 16 + x), d = Math.abs(q), here = B.P && B.P.y > 170 && d < 40;
    if (here) { if (!B.lite) { P.g.globalAlpha = 0.35; P.disc('#ffd98a', x, 24, 15); P.g.globalAlpha = 1; } P.oval('#a86a3c', x, 28, 8, 4); P.disc('#a86a3c', x - 5, 19, 2); P.disc('#a86a3c', x + 5, 19, 2); P.oval('#a86a3c', x, 23, 6, 5); P.oval('#e8c49a', x, 25, 3, 2); P.R(OUT, x - 3, 21, 1, 2); P.R(OUT, x + 3, 21, 1, 2); P.R(OUT, x, 24, 1, 1); P.R('#ff9ab8', x - 5, 24, 1, 1); P.R('#ff9ab8', x + 5, 24, 1, 1); P.R('#ffe6a0', x + 10, 26, 3, 5); }
    else if (t % 170 > 9) { const s = t % 340 > 170 ? 1 : -1; for (const a of [-6, 3]) { P.R('#fff6c0', x + a, 25, 4, 4); P.R(OUT, x + a + 1 + (s > 0 ? 1 : 0), 26, 2, 2); } }
  }
  /* what is painted behind the bed: the sign over it, a lamp, a night table */
  function bedRoom(P, w) {
    P.g.save(); P.g.translate(-122, 0); P.R('#c8b098', 92, 28, 1, 8); P.R('#c8b098', 176, 28, 1, 8); P.ln('#c8b098', 92, 28, 134, 18); P.ln('#c8b098', 134, 18, 176, 28); P.disc(GOLD, 134, 17, 2);
    P.R(OUT, 68, 34, 132, 50); P.R('#fff4dc', 69, 35, 130, 48); P.R('#ffffff', 69, 35, 130, 1); P.R('#e0c8a8', 69, 81, 130, 2); P.R('#d8465a', 72, 38, 124, 2); P.R('#d8465a', 72, 78, 124, 2); P.big('NO JUMPING', 93, 44, '#c8364a', 1, true); P.big('ON THE BED!', 91, 55, '#c8364a', 1, true); P.text('MOM', 121, 68, '#5a3a78', 1); for (const [x, y] of [[138, 68], [141, 68]]) P.R('#ff5a7a', x, y, 2, 2); P.R('#ff5a7a', 138, 69, 5, 2); P.R('#ff5a7a', 139, 71, 3, 1); P.R('#ff5a7a', 140, 72, 1, 1); P.g.restore();
    /* a night table with a lamp and a book, past the headboard */
    P.R(OUT, 412, 140, 46, 52); P.R('#7d4f45', 413, 141, 44, 50); P.R('#d29a78', 410, 138, 50, 4); P.R('#ffcf9a', 410, 138, 50, 1); P.box('#95604e', 417, 147, 36, 17); P.box('#95604e', 417, 169, 36, 17); P.disc(GOLD, 435, 155, 2); P.disc(GOLD, 435, 177, 2);
    P.R('#5c3a3c', 440, 122, 3, 16); P.R('#5c3a3c', 435, 136, 13, 2); P.poly('#ffcf7a', [433, 122, 450, 122, 446, 106, 437, 106]); P.R('#fff0c0', 433, 121, 17, 1); P.glow('#ffb45c', 441, 116, 60, 0.7); P.R('#3f7ac8', 414, 133, 18, 5); P.R('#fff4e4', 415, 134, 17, 2); P.R('#8ab8f0', 414, 133, 18, 1);
    /* the little shelf over the headboard: its back board, where Mom hides things */
    P.R(OUT, 380, 14, 70, 50); P.R('#5c3a4c', 381, 15, 68, 49); P.R('#7d5068', 381, 15, 68, 1); P.R('#2f1e38', 385, 19, 60, 45); P.box('#d8465a', 388, 48, 14, 15, OUT); P.R(GOLD, 394, 48, 3, 15); P.box('#3f8ad0', 406, 42, 17, 21, OUT); P.R('#ffffff', 413, 42, 3, 21); P.R('#ffffff', 406, 50, 17, 3); P.box('#58a868', 427, 50, 13, 13, OUT); P.R('#ffe6a0', 432, 50, 3, 13); veil(P, 380, 14, 70, 50, 'rgba(32,20,60,.26)');
  }
  const drum11 = (P) => { P.R(OUT, -1, -1, 34, 17); P.R('#d8465a', 0, 0, 32, 15); P.R('#a82a44', 24, 3, 8, 9); for (let q = 0; q < 32; q += 8) { P.ln('#ffe6a0', q, 3, q + 4, 11); P.ln('#ffe6a0', q + 4, 11, q + 8, 3); } P.R('#fff4e4', 0, 0, 32, 2); P.R('#f0c04c', 0, 2, 32, 2); P.R('#f0c04c', 0, 12, 32, 3); P.R('#8a5a1a', 0, 14, 32, 1); };
  const boots11 = (P) => { for (const [x, c] of [[0, '#3f7ac8'], [16, '#3f7ac8']]) { P.R(OUT, x - 1, -1, 12, 17); P.R(OUT, x + 9, 6, 8, 10); P.R(c, x, 0, 10, 14); P.R(c, x + 10, 8, 5, 6); P.R('#f4ecf8', x, 0, 10, 4); P.R('#ffffff', x, 0, 10, 1); P.R('#c8b8dc', x, 3, 10, 1); P.R(lit(c, 0.35), x + 1, 5, 1, 8); P.R(lit(c, -0.4), x + 8, 5, 2, 4); P.R('#2a2240', x, 13, 15, 3); P.R(GOLD, x + 3, 9, 4, 1); } P.R(OUT, 0, -1, 32, 1); };
  const dress11b = [
    { at: [88, 0, 150, 11], deco: true, m: [24, 60, 24, 0], paint: closet, live(P, t, B) { closetLive(P, t, B, 88 * 16); } },
    { at: [97, 11, 98, 11], m: [1, 3, 1, 0], paint(P) {   /* a shoe box, its lid a little open */
      P.R(OUT, -1, 1, 34, 15); P.R('#e8a0b8', 0, 2, 32, 13); P.R('#c87a98', 0, 6, 32, 2); P.R(OUT, -1, -1, 34, 7); P.R('#f8c8d8', 0, 0, 32, 5); P.R('#ffffff', 0, 0, 32, 1); P.R('#c87a98', 24, 8, 8, 7); P.R('#fff4dc', 3, 7, 26, 8); P.text('SIZE 3', 5, 9, '#8a3a5a'); } },
    { at: [101, 10, 105, 11], m: [2, 9, 2, 0], paint(P, w, h) {   /* the moving box: hollow, open on its right side */
      const c = '#c8925a'; P.poly(OUT, [-2, 0, -2, -3, 14, -9, 30, -3, 30, 0]); P.poly(lit(c, 0.2), [0, -1, 13, -7, 28, -1]); P.poly(OUT, [50, 0, 50, -3, 66, -9, 82, -3, 82, 0]); P.poly(lit(c, 0.2), [52, -1, 67, -7, 80, -1]);
      P.R(OUT, -1, -1, w + 2, h + 1); P.R(c, 0, 0, w, h); P.R(lit(c, 0.45), 0, 0, w, 1); P.R(lit(c, 0.2), 0, 1, w, 2); P.R(lit(c, -0.3), w - 5, 3, 5, h - 3); P.R(lit(c, -0.4), 0, h - 1, w, 1); P.R('#e8c890', 34, 0, 9, 5); P.big('TOYS', 10, 5, '#7a3a2a', 1, true); P.star('#d8465a', 46, 8, 3); P.star('#3f7ac8', 56, 8, 3); P.star('#4a9a6a', 66, 8, 3);
      P.R(OUT, 15, 15, w - 15, 17); P.fadeV(16, 16, w - 16, 16, ['#2a1830', '#4a2c40'], 4); P.R('rgba(255,210,150,.16)', 16, 29, w - 16, 3); P.R(lit(c, 0.5), 15, 14, w - 15, 1); } },
    { at: [133, 11, 134, 11], m: [1, 1, 2, 0], paint: boots11 }, { at: [141, 11, 142, 11], m: [1, 1, 2, 0], paint: boots11 },
    { at: [137, 10, 138, 11], m: [2, 7, 2, 0], paint(P, w, h) {   /* the suitcase, stickers all over */
      P.R(OUT, 8, -7, 16, 8); P.R('#7a4630', 10, -5, 12, 3); P.R(OUT, -1, -1, 34, 33); P.R('#b8643c', 0, 0, 32, 32); P.R('#ffc08a', 0, 0, 32, 1); P.R('#d8845a', 0, 1, 32, 3); P.R('#7a3a28', 0, 14, 32, 2); P.R('#8a4a30', 28, 4, 4, 27); for (const x of [4, 24]) { P.R('#6a3424', x, 0, 4, 32); P.R('#a8603c', x, 0, 1, 32); P.R(GOLD, x, 13, 4, 4); } P.disc('#5ab0d0', 15, 8, 4); P.R('#ffffff', 12, 8, 7, 1); P.R('#58a868', 10, 20, 9, 6); P.text('FUN', 10, 21, '#ffffff'); P.star('#ffe08a', 21, 26, 2); } },
    { at: [152, 0, 210, 11], deco: true, m: [0, 0, 0, 0], paint: shelfRoom, live(P, t, B) { jack(P, t, B, 906, 152 * 16 + 906); } },
    { at: [156, 10, 158, 11], m: [2, 2, 3, 0], paint(P) {   /* big books in a pile */
      [['#3f6fc0', 0, 48, 21, 'STARS'], ['#d8465a', 2, 44, 11, 'KNIGHTS'], ['#4a9a6a', -1, 48, 0, 'DINOSAURS']].forEach(([c, x, w, y, s]) => { P.R(OUT, x - 1, y - 1, w + 3, 12); P.R('#fff4dc', x + 2, y + 1, w - 1, 8); P.R('#d8c0a0', x + 2, y + 4, w - 1, 1); P.R(c, x, y, w - 4, 10); P.R(lit(c, 0.45), x, y, w, 1); P.R(c, x, y + 8, w, 2); P.R(lit(c, -0.35), x, y + 9, w, 1); P.R(GOLD, x + 3, y + 1, 1, 7); P.text(s, x + 6, y + 2, '#ffe9b0'); }); P.R('#ffffff', 0, 0, 48, 1); } },
    { at: [170, 11, 171, 11], m: [1, 1, 1, 0], paint: drum11 }, { at: [203, 11, 204, 11], m: [1, 1, 1, 0], paint: drum11 },
    { at: [183, 10, 184, 11], m: [2, 3, 2, 0], paint(P) {   /* the toy garage: a red car looks out */
      P.R(OUT, -1, -1, 34, 33); P.R('#e0a03c', 0, 0, 32, 32); P.R('#c87a24', 26, 3, 6, 29); P.R(OUT, -2, -2, 36, 5); P.R('#4a6ab0', -1, -1, 34, 3); P.R('#a8c8f0', -1, -1, 34, 1); P.R('#fff4dc', 5, 4, 22, 7); P.text('PARK', 9, 5, '#c8364a'); P.R(OUT, 3, 13, 26, 19); P.R('#2a1a34', 4, 14, 24, 18); for (let y = 14; y < 19; y += 2) P.R('#8a84a0', 4, y, 24, 1); P.R(OUT, 6, 23, 20, 8); P.R('#d8465a', 7, 24, 18, 5); P.R('#d8465a', 10, 21, 12, 4); P.R('#bfe8ff', 11, 22, 10, 2); P.R('#ffe9a0', 7, 25, 3, 2); P.R('#ffe9a0', 22, 25, 3, 2); P.R(OUT, 8, 29, 4, 3); P.R(OUT, 20, 29, 4, 3); } },
    { at: [213, 0, 241, 11], deco: true, m: [0, 0, 0, 0], paint: band, live(P, t, B) { bandLive(P, t, B); } },
    { at: [243, 0, 272, 11], deco: true, m: [60, 0, 0, 0], paint: bedRoom },
    { at: [246, 10, 264, 10], m: [10, 102, 12, 16], paint: bigBed, live: bedLive },
    { at: [277, 11, 278, 11], m: [1, 3, 1, 0], paint(P, w, h) { dress11[1].paint(P, w, h); } }   /* one more toy box */
  ];
  /* the laundry hill: everything he wore this week */
  function laundry(P, tx, ty, i) {
    const C = ['#d8465a', '#3f6fc0', '#f0e6f8', '#4a9a6a', '#e8b04a', '#a868c8', '#5ab0d0', '#e8803c'], a = K.hash(tx, ty) % 8, c = C[a], d = C[(a + 3) % 8], s = (tx * 5 + ty * 3) % 4;
    P.R(c, 0, 0, 16, 16); P.R(lit(c, -0.2), 0, 12, 16, 4); P.poly(d, s % 2 ? [0, 6, 16, 1, 16, 9, 0, 13] : [0, 2, 16, 7, 16, 14, 0, 9]); P.ln(lit(d, 0.4), 0, s % 2 ? 6 : 2, 15, s % 2 ? 1 : 7); P.ln(lit(d, -0.4), 0, s % 2 ? 13 : 9, 15, s % 2 ? 9 : 14);
    if (s === 0) for (let q = 2; q < 16; q += 5) P.disc(lit(d, 0.6), q, 6 + q / 3, 1); else if (s === 1) for (let q = 1; q < 16; q += 4) P.R(lit(d, 0.55), q, 5, 1, 5); else if (s === 2) { P.R('#ffffff', 5, 10, 5, 3); P.R('#d8465a', 5, 10, 5, 1); P.R('#ffffff', 9, 12, 4, 2); } else P.star('#ffe6a0', 8, 6, 2);
    if (i.u) { P.R(lit(c, 0.5), 0, 0, 16, 1); P.R(lit(c, 0.22), 0, 1, 16, 3); P.R(lit(c, -0.3), 0, 4, 16, 1); }
  }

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
    { at: [292, 10, 293, 11], m: [2, 0, 1, 0], paint(P, w, h) {   /* the side table */
      P.R(OUT, -2, 0, 35, 7); P.R('#c07f4c', -1, 1, 33, 5); P.R('#ffe0a8', -1, 1, 33, 1); P.R(OUT, 1, 6, 30, 26); P.box('#9a6040', 2, 7, 28, 24); P.box('#b87a50', 5, 10, 22, 8); P.box('#b87a50', 5, 21, 22, 8); for (const y of [13, 24]) { P.R(OUT, 13, y, 7, 3); P.R('#ffd98a', 14, y, 5, 2); } } },
    { at: [294, 9, 303, 10], m: [2, 0, 2, 16], paint(P, w) {   /* the TV unit */
      legs(P, [2, 154], 30, 18, '#5a3424'); P.R('rgba(16,8,30,.3)', 6, 33, 148, 3); P.R(OUT, -2, 0, w + 4, 33); P.R('#6a4232', -1, 1, w + 2, 31); P.R('#d8a068', -1, 1, w + 2, 1); P.R('#a87048', -1, 2, w + 2, 3); P.R('#3a2220', -1, 5, w + 2, 1); P.R('#3a2220', -1, 30, w + 2, 2);
      for (const [x, q] of [[34, 40], [78, 40], [122, 34]]) { P.R(OUT, x, 8, q, 21); P.R('#8a5a40', x + 1, 9, q - 2, 19); P.R('#b88058', x + 1, 9, q - 2, 1); } books(P, 38, 27, 30, 14, 5); P.R('#2a2438', 82, 14, 32, 12); P.R('#6a6484', 82, 14, 32, 1); P.R('#58e0a0', 86, 21, 2, 2); P.R('#ff6a6a', 90, 21, 2, 2); P.R('#c8c0e0', 98, 19, 12, 4); P.R(OUT, 127, 14, 22, 12); P.R('#e8e0f0', 128, 15, 20, 10); P.R('#4a86c8', 131, 18, 4, 4); P.R('#d8465a', 140, 18, 4, 4); } },
    { at: [298, 7, 300, 8], m: [5, 4, 5, 0], paint(P) {   /* the TV */
      P.ln(OUT, 18, -4, 12, -4, 1); P.R(OUT, -5, -1, 58, 31); P.R('#4a4462', -4, 0, 56, 29); P.R('#9a94b8', -4, 0, 56, 1); P.R('#141026', -1, 3, 50, 23); P.fadeV(0, 4, 48, 21, ['#4a9ae0', '#bfe8ff'], 5); P.R('#f4f8ff', 0, 19, 48, 6); P.R(OUT, 16, 29, 16, 3); P.R('#6a6484', 17, 29, 14, 2); P.R('#ff5a5a', 46, 27, 2, 1); },
      live(P, t) { const k = (t >> 1) % 60, x = k < 30 ? 6 + k : 66 - k; P.R('#d8465a', x, 14, 5, 6); P.R('#c8906a', x + 1, 10, 4, 4); P.R('#2a1a18', x + 1, 9, 4, 2); P.ln('#c08a58', x + (k < 30 ? 5 : -1), 15, x + (k < 30 ? 9 : -4), 21, 1); P.R('#1b1220', x + (k < 30 ? 11 : -7), 21, 3, 2); P.R('rgba(255,255,255,.14)', 0, 4 + (t >> 2) % 21, 48, 1); } },
    { at: [92, 6, 94, 6], m: [8, 0, 8, 34], paint(P) {   /* the floor lamp: its shade is the step up to the heart */
      P.glow('#ffd27a', 24, 24, 34, 0.55, 24); P.R(OUT, 22, 24, 5, 26); P.R('#c89a48', 23, 24, 3, 26); P.R('#ffe6a0', 23, 24, 1, 26); P.poly(OUT, [-1, 0, 49, 0, 56, 27, -8, 27]); P.poly('#ffd68a', [0, 1, 48, 1, 54, 26, -6, 26]); P.poly('#fff0c0', [4, 1, 20, 1, 16, 26, 0, 26]); P.R('#c8645a', -6, 23, 60, 3); P.R('#c8645a', 0, 1, 48, 2); P.R('#ffffff', 0, 1, 48, 1); for (let x = -4; x < 54; x += 5) P.R('#e8a04a', x, 27, 2, 3); } },
    { at: [323, 5, 326, 5], m: [3, 0, 3, 62], paint(P) {   /* the coat shelf */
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

  /* ---- 1-2, the middle (2026-12-25): the blanket fort, the lava rug, the hall and its stairs. Columns 107 to 282 ---- */
  const QC = ['#d0546a', '#3f8a9a', '#e0a03c', '#7a5ab0', '#5a9c68', '#e8dcc8', '#c86a3c', '#4a70b8'];
  /* a patchwork blanket: squares with a pattern each, sewn together */
  function quilt(P, x, y, w, h, seed) {
    for (let b = 0; b < h; b += 16) for (let a = 0; a < w; a += 16) {
      const q = K.hash(a / 16 + seed, b / 16 + 3), c = QC[q % 8], d = QC[(q + 3) % 8], X = x + a, Y = y + b, W = Math.min(16, w - a), H = Math.min(16, h - b); P.R(c, X, Y, W, H);
      const k = (q >> 3) % 5; if (k === 0) { for (let r = 3; r < H - 1; r += 5) for (let s = 3 + (r % 2) * 2; s < W - 1; s += 5) P.R(lit(c, 0.5), X + s, Y + r, 2, 2); } else if (k === 1) for (let s = 3; s < W; s += 5) P.R(lit(d, 0.1), X + s, Y, 2, H); else if (k === 2) { if (H > 12) P.star('#ffe9b0', X + 7, Y + 7, 3); } else if (k === 3) { P.R(lit(c, 0.22), X, Y + 4, W, 3); P.R(lit(c, 0.22), X + 6, Y, 3, H); }
      P.R(lit(c, -0.3), X, Y + H - 1, W, 1); P.R(lit(c, -0.3), X + W - 1, Y, 1, H); for (let s = 2; s < W; s += 4) P.R(lit(c, 0.55), X + s, Y, 2, 1);
    }
  }
  /* a blanket over a solid slab: it sags a little, hangs over the edge in front, pegs hold it. bumps: [[x0, x1, y]] = where its top is */
  function blanket(P, w, h, top, seed) {
    for (let x = -5; x < w + 5; x++) { const y = top(x), e = h + 7 + Math.round(Math.abs(Math.sin((x + 5) / 26 * Math.PI)) * 6); P.R(OUT, x, y - 1, 1, e - y + 2); }
    P.g.save(); P.g.beginPath(); for (let x = -4; x < w + 4; x++) { const y = top(x), e = h + 7 + Math.round(Math.abs(Math.sin((x + 5) / 26 * Math.PI)) * 6); P.g.rect(x, y, 1, e - y); } P.g.clip();
    quilt(P, -4, 0, w + 8, h + 16, seed); for (let x = 22; x < w; x += 26) { P.R('rgba(20,8,34,.26)', x - 2, 0, 3, h + 16); P.R('rgba(255,240,220,.14)', x + 1, 0, 2, h + 16); } P.R('rgba(20,8,34,.18)', -4, h - 2, w + 8, 3); P.g.restore();
    for (let x = -4; x < w + 4; x++) { const y = top(x); P.R('rgba(255,250,235,.62)', x, y, 1, 1); P.R('rgba(255,250,235,.22)', x, y + 1, 1, 2); const e = h + 6 + Math.round(Math.abs(Math.sin((x + 5) / 26 * Math.PI)) * 6); P.R('#fff0d4', x, e, 1, 1); if (x % 3 === 0) P.R('#e8c89a', x, e + 1, 1, 2); }
  }
  const peg = (P, x, y) => { P.R(OUT, x - 2, y - 5, 5, 11); P.R('#e8b878', x - 1, y - 4, 3, 9); P.R('#8a5a34', x - 1, y - 1, 3, 1); };
  const fortLights = (at) => { P_HANG(at, 118, 146, 238, 146, 8, 15); P_HANG(at, 238, 146, 374, 146, 6, 15); P_HANG(at, 374, 146, 508, 146, 8, 15); P_HANG(at, 566, 162, 690, 162, 4, 14); P_HANG(at, 690, 162, 810, 162, 4, 14); };
  function P_HANG(at, x0, y0, x1, y1, sag, step) { const n = x1 - x0; for (let i = Math.floor(step / 2); i <= n; i += step) at(x0 + i, Math.round(y0 + Math.sin(i / n * Math.PI) * sag)); }
  function fort(P, w) {
    /* the chairs that carry it, their backs up behind the blanket */
    for (const [x, y] of [[104, 100], [478, 100], [548, 116], [786, 116]]) { P.R(OUT, x - 1, y - 1, 7, 193 - y); P.R(WOOD, x, y, 5, 192 - y); P.R('#d89a68', x, y, 1, 192 - y); P.R(OUT, x + 25, y - 1, 7, 193 - y); P.R(WOOD, x + 26, y, 5, 192 - y); P.R('#d89a68', x + 26, y, 1, 192 - y); for (const q of [4, 14]) { P.R(OUT, x + 5, y + q - 1, 21, 6); P.R('#c08a58', x + 5, y + q, 21, 4); P.R('#ffd8a0', x + 5, y + q, 21, 1); } P.disc('#d89a68', x + 2, y - 1, 3); P.disc('#d89a68', x + 28, y - 1, 3); }
    /* the broom that holds the peak up, with the flag of the fort */
    P.R(OUT, 309, 26, 5, 166); P.R('#c89458', 310, 26, 3, 166); P.R('#ffd8a0', 310, 26, 1, 166); P.R(OUT, 303, 12, 17, 16); P.R('#e0b050', 304, 13, 15, 14); for (let q = 0; q < 15; q += 3) P.R('#b07c2c', 304 + q, 14, 1, 13); P.R('#c8465a', 304, 22, 15, 2);
    P.poly(OUT, [313, 31, 366, 35, 356, 47, 366, 60, 313, 61]); P.poly('#2f3a68', [313, 32, 363, 36, 354, 47, 363, 59, 313, 60]); P.R('#4a5a98', 313, 32, 40, 1); P.disc('#ffe6a0', 333, 46, 8); P.R(OUT, 329, 43, 2, 3); P.R(OUT, 336, 43, 2, 3); P.R(OUT, 329, 49, 9, 1); P.R(OUT, 328, 48, 1, 1); P.R(OUT, 338, 48, 1, 1);
    /* inside the big tent: the light comes through the cloth */
    P.R(OUT, 114, 142, 396, 50); P.fadeV(115, 142, 394, 50, ['#6a2f3c', '#7c3a3c', '#8a4a3e'], 6); for (let x = 115, n = 0; x < 508; x += 18, n++) { P.R(['rgba(255,150,120,.12)', 'rgba(120,200,220,.10)', 'rgba(255,210,120,.13)', 'rgba(190,140,240,.11)'][n % 4], x, 142, 18, 50); P.R('rgba(20,8,34,.22)', x, 142, 1, 50); }
    P.glow('#ffc06a', 200, 178, 60, 0.6, 34); P.glow('#ffc06a', 310, 170, 80, 0.45, 40); P.glow('#ffc06a', 440, 178, 64, 0.6, 34);
    const note = (x, y, c, f) => { P.R(OUT, x - 1, y - 1, 20, 17); P.R('#fff4dc', x, y, 18, 15); P.R(c, x + 8, y - 2, 2, 3); f(x, y); };
    note(150, 152, '#d8465a', (x, y) => { P.poly('#4a9a6a', [x + 2, y + 13, x + 9, y + 3, x + 16, y + 13]); P.disc('#f0c040', x + 14, y + 4, 2); }); note(394, 152, '#3f7ac8', (x, y) => { P.R('#d8703c', x + 4, y + 7, 10, 6); P.poly('#d8465a', [x + 2, y + 7, x + 9, y + 2, x + 16, y + 7]); }); note(462, 154, '#4a9a6a', (x, y) => { P.disc('#e8b890', x + 9, y + 6, 4); P.R('#4a2a24', x + 5, y + 2, 8, 2); P.R('#d8465a', x + 5, y + 11, 8, 3); });
    pillow(P, 126, 177, '#4a86c8'); pillow(P, 141, 178, '#e0a03c'); books(P, 172, 191, 26, 12, 9); P.R(OUT, 208, 181, 14, 11); P.R('#e8dcf0', 209, 182, 12, 9); P.R('#d8465a', 209, 185, 12, 3); P.R(OUT, 221, 184, 4, 5); P.R('#fff', 210, 180, 9, 2);   /* cocoa */
    P.poly(OUT, [427, 172, 453, 172, 449, 192, 431, 192]); P.poly('#f4ecdc', [429, 173, 451, 173, 448, 191, 432, 191]); for (const q of [432, 439, 446]) P.R('#d8465a', q, 173, 3, 18); for (let q = 0; q < 12; q++) P.disc(q % 2 ? '#fff4c8' : '#ffe08a', 431 + (q * 7) % 19, 171 - (q * 5) % 5, 2);   /* popcorn */
    pillow(P, 474, 177, '#9a5cc0'); pillow(P, 488, 176, '#5a9c68');
    /* inside the small one: sleeping bags, a jar of glow-worms */
    P.R(OUT, 562, 158, 252, 34); P.fadeV(563, 158, 250, 34, ['#33406c', '#3f5484', '#4a6a90'], 4); for (let x = 563, n = 0; x < 812; x += 20, n++) P.R(n % 2 ? 'rgba(160,220,255,.10)' : 'rgba(20,8,34,.16)', x, 158, 20, 34);
    P.glow('#a8f0a0', 692, 180, 50, 0.6, 30); for (const [x, c] of [[582, '#c8465a'], [734, '#e0a03c']]) { P.round(OUT, x - 1, 179, 54, 13); P.round(c, x, 180, 52, 11); P.R(lit(c, 0.35), x + 2, 180, 48, 1); for (let q = 14; q < 50; q += 9) P.R(lit(c, -0.3), x + q, 181, 1, 10); P.round('#f4ecf8', x + 1, 177, 13, 9); }
    P.R(OUT, 684, 170, 17, 22); P.R('rgba(170,240,190,.45)', 685, 173, 15, 18); P.R('#c89458', 684, 169, 17, 4); P.R('rgba(255,255,255,.5)', 687, 175, 1, 14);
    /* a rabbit on the look-out, standing on the small blanket */
    { const x = 780, y = 144; P.oval(OUT, x, y - 9, 9, 10); P.oval('#e8dcf0', x, y - 9, 8, 9); P.oval(OUT, x, y - 24, 8, 8); P.oval('#e8dcf0', x, y - 24, 7, 7); for (const k of [-4, 3]) { P.R(OUT, x + k - 1, y - 43, 5, 14); P.R('#e8dcf0', x + k, y - 42, 3, 13); P.R('#f0a0b8', x + k + 1, y - 40, 1, 9); } P.R(OUT, x - 5, y - 26, 2, 2); P.R('#f08aa0', x - 1, y - 23, 2, 2); P.R('#d8465a', x - 6, y - 17, 13, 3); P.ln(OUT, x - 6, y - 22, x - 24, y - 26, 5); P.ln('#e0b050', x - 6, y - 22, x - 23, y - 26, 3); P.disc('#bfe8ff', x - 24, y - 26, 2); }
    fortLights.wire = 1; P.hang(OUT, 118, 144, 238, 144, 8, 0); P.hang(OUT, 238, 144, 374, 144, 6, 0); P.hang(OUT, 374, 144, 508, 144, 8, 0); P.hang(OUT, 566, 160, 690, 160, 4, 0); P.hang(OUT, 690, 160, 810, 160, 4, 0);
    /* the sign by the door */
    P.g.save(); P.g.translate(0, 0); P.R('#e8d8c0', 20, 52, 1, 14); P.R('#e8d8c0', 74, 52, 1, 14); P.R(OUT, 9, 64, 78, 34); P.R('#c08a58', 10, 65, 76, 32); P.R('#ffd8a0', 10, 65, 76, 1); P.R('#8a5a34', 10, 80, 76, 1); P.big('SECRET', 27, 69, '#fff4dc', 1, true); P.big('FORT', 34, 85, '#ffe08a', 1, true); P.star('#ffe08a', 18, 88, 2); P.star('#ffe08a', 77, 88, 2); P.g.restore();
  }
  function fortLive(P, t, B, x0) {   /* the little lights wake up as he comes by; the glow-worms */
    const kx = near(B, x0); let n = 0;
    fortLights((x, y) => { const c = ['#ffd35c', '#ff8a7a', '#8ae0ff', '#a8f0a0', '#e0a8ff'][n++ % 5], on = Math.max(0.16, Math.min(1, 1.25 - Math.abs(kx - x) / 90)), tw = B.reduced ? 1 : 0.8 + 0.2 * Math.sin(t / 9 + n * 2); P.R(OUT, x - 1, y - 3, 3, 2); P.R(on > 0.3 ? c : lit(c, -0.45), x - 1, y - 1, 3, 4); if (on > 0.3) { P.g.globalAlpha = on * tw * 0.34; P.disc(c, x, y + 1, 7); P.g.globalAlpha = 1; P.R('#ffffff', x, y, 1, 1); } });
    for (let q = 0; q < 6; q++) { const a = Math.sin(t / 19 + q * 1.9), b = Math.cos(t / 23 + q * 2.7); P.g.globalAlpha = 0.5 + 0.5 * Math.sin(t / 11 + q); P.R('#e8ffb0', 692 + a * 5, 182 + b * 6, 2, 2); P.g.globalAlpha = 1; }
  }
  /* THE FLOOR IS LAVA */
  function lavaRoom(P, w) {
    /* the sofa that gave its cushions away */
    P.g.save(); P.g.translate(94, 0); const c = '#8a4a6a'; P.round(OUT, -1, 116, 192, 76); P.round(c, 0, 117, 190, 74); P.R(lit(c, 0.3), 3, 117, 184, 1); P.R(lit(c, 0.12), 0, 119, 190, 4); P.R('#3a1c34', 18, 160, 154, 26); P.R('#c8b8a0', 18, 160, 154, 2); for (let q = 24; q < 168; q += 12) { P.ln('#a89cb8', q, 164, q + 6, 168); P.ln('#a89cb8', q + 6, 168, q, 172); P.ln('#a89cb8', q, 172, q + 6, 176); P.ln('#a89cb8', q + 6, 176, q, 180); } for (const x of [-9, 171]) { P.round(OUT, x - 1, 138, 30, 54); P.round(lit(c, 0.08), x, 139, 28, 52); P.R(lit(c, 0.4), x + 2, 139, 24, 1); }
    P.R('#fff4dc', 72, 128, 46, 17); P.R(OUT, 72, 145, 46, 1); P.text('GONE TO', 81, 131, '#8a3a4a'); P.text('SEA', 89, 138, '#8a3a4a'); P.g.restore();
    /* the banner, in crayon */
    P.R('#e8d8c0', 40, 12, 1, 20); P.R('#e8d8c0', 252, 12, 1, 20); P.poly(OUT, [26, 28, 268, 32, 266, 72, 24, 68]); P.poly('#fff4dc', [28, 30, 266, 34, 264, 70, 26, 66]); P.big('THE FLOOR', 44, 38, '#c8303c', 1, true); P.big('IS LAVA!', 154, 40, '#e8602c', 2, true); for (let q = 0; q < 9; q++) { P.poly('#ff8a3c', [44 + q * 11, 65, 49 + q * 11, 54 - (q * 3) % 4, 54 + q * 11, 65]); P.poly('#ffd35c', [47 + q * 11, 65, 49 + q * 11, 59, 52 + q * 11, 65]); }
    /* the paper volcano: brown paper, sticky tape, and streamers */
    P.g.save(); P.g.translate(330, 0); P.poly(OUT, [-6, 192, 58, 66, 76, 62, 106, 62, 122, 66, 190, 192]); P.poly('#9a6240', [-2, 191, 60, 68, 78, 64, 104, 64, 120, 68, 186, 191]); P.poly('#b87a50', [-2, 191, 60, 68, 78, 64, 70, 104, 48, 140, 34, 191]); P.poly('#7c4a34', [150, 191, 128, 150, 118, 100, 104, 64, 120, 68, 186, 191]); for (const [a, b, e, f] of [[62, 88, 42, 150], [96, 84, 104, 160], [116, 110, 146, 176], [40, 130, 20, 180]]) P.ln('#6a3c2a', a, b, e, f);
    P.oval(OUT, 90, 66, 34, 7); P.oval('#ff7a2c', 90, 66, 31, 5); P.oval('#ffd35c', 90, 65, 22, 3); for (const [x, l, a] of [[66, 62, -8], [84, 70, 3], [104, 70, 12]]) { P.poly('#e8482c', [x - 5, 66, x + 6, 66, x + 8 + a, 66 + l, x + a + 1, 74 + l, x - 6 + a, 66 + l]); P.poly('#ff9a3c', [x - 3, 66, x + 2, 66, x + 3 + a, 62 + l, x - 2 + a, 62 + l]); }
    for (const [x, y] of [[30, 158], [128, 134], [152, 180]]) { P.R('rgba(255,250,220,.55)', x, y, 14, 5); } P.R('#fff4dc', 58, 152, 66, 13); P.R(OUT, 58, 165, 66, 1); P.text('MOUNT BOOM', 71, 156, '#8a3a4a'); P.g.restore();
    P.glow('#ff8a3c', 420, 62, 80, 0.5);
    /* a palm tree of paper rolls, a dragon by the crayons */
    { const x = 556; for (let q = 0; q < 7; q++) { P.R(OUT, x - 6, 176 - q * 15, 14, 16); P.R(q % 2 ? '#c89458' : '#b07c48', x - 5, 177 - q * 15, 12, 14); P.R('#f0c890', x - 5, 177 - q * 15, 12, 1); } for (const [a, b] of [[-34, 18], [-26, -12], [0, -24], [28, -12], [36, 18]]) { P.poly(OUT, [x - 3, 84, x + a * 0.6 - 7, 78 + b * 0.6, x + a - 2, 90 + b, x + a * 0.6 + 8, 88 + b * 0.6, x + 5, 88]); P.poly('#4aa05c', [x - 1, 84, x + a * 0.6 - 5, 80 + b * 0.6, x + a, 88 + b, x + a * 0.6 + 6, 86 + b * 0.6, x + 3, 87]); P.ln('#a8e0a0', x, 84, x + a, 88 + b); } P.disc('#8a5a34', x - 5, 90, 4); P.disc('#8a5a34', x + 6, 91, 4); }
    P.R(OUT, 618, 38, 134, 92); P.R('#d8a878', 620, 40, 130, 88); P.R('#fff8ea', 624, 44, 122, 80); { const g = '#4a9a6a', x = 624, y = 44; P.poly(g, [x + 16, y + 66, x + 26, y + 40, x + 50, y + 30, x + 76, y + 40, x + 88, y + 26, x + 82, y + 14, x + 98, y + 8, x + 112, y + 18, x + 108, y + 26, x + 98, y + 28, x + 94, y + 50, x + 80, y + 66]); P.poly('#7ac08a', [x + 40, y + 34, x + 54, y + 4, x + 62, y + 20, x + 76, y + 12, x + 70, y + 38]); for (let q = 0; q < 5; q++) P.poly('#e8a03c', [x + 22 + q * 9, y + 44 - q * 3, x + 27 + q * 9, y + 34 - q * 3, x + 31 + q * 9, y + 42 - q * 3]); P.R(OUT, x + 100, y + 14, 3, 3); P.poly('#e8602c', [x + 108, y + 22, x + 120, y + 20, x + 117, y + 27, x + 121, y + 32, x + 108, y + 27]); P.text('RAAAR', x + 74, y + 70, '#c8303c'); P.R('#58a868', x + 6, y + 68, 60, 3); }
    P.R(OUT, 662, 128, 4, 64); P.R('#8a5a34', 610, 186, 0, 0);
    veil(P, 0, 0, w, 192, 'rgba(60,22,52,.16)'); P.glow('#ff7a3c', w / 2, 192, 360, 0.42, 70);
  }
  function lavaLive(P, t, B) {   /* the volcano blows paper balls and streamers when he stands before it */
    const d = near(B, 163 * 16 + 420), on = Math.abs(d) < 110;
    for (let q = 0; q < 7; q++) { const f = ((t + q * 23) % 150) / 150, s = (q % 2 ? 1 : -1) * (12 + q * 8), h = on ? 58 : 16; if (!on && q > 2) continue; const x = 420 + s * f * (on ? 1.5 : 0.5), y = 62 - Math.sin(f * Math.PI) * h + f * f * (on ? 50 : 6); if (f > 0.93) continue; const c = ['#ff7a2c', '#ffd35c', '#e8482c'][q % 3]; P.disc(OUT, x, y, 5); P.disc(c, x, y, 4); P.R(lit(c, 0.5), x - 2, y - 2, 2, 1); }
    for (let q = 0; q < 5; q++) { const h = 10 + Math.sin(t / 8 + q * 2) * (on ? 7 : 3); P.poly(q % 2 ? '#ffc84a' : '#ff7a2c', [400 + q * 9, 64, 405 + q * 9 + Math.sin(t / 11 + q) * 3, 64 - h - (on ? 9 : 0), 410 + q * 9, 64]); }
  }
  const cushion = (c, o) => (P, w, h) => {
    const n = Math.round(h / 16); for (let k = 0; k < n; k++) { const y = k * 16, q = k ? lit(c, -0.16) : c; P.round(OUT, -2, y - 1, w + 4, 18); P.round(q, -1, y, w + 2, 16); P.R(lit(q, 0.55), 1, y, w - 2, 1); P.R(lit(q, 0.24), 0, y + 1, w, 4); P.R(lit(q, -0.28), 0, y + 12, w, 3); P.R(lit(q, 0.35), -1, y + 11, w + 2, 1); for (const x of o === 'star' ? [9, w - 11] : [Math.round(w / 2) - 1]) { P.ln(lit(q, -0.24), x - 6, y + 3, x + 1, y + 7); P.ln(lit(q, -0.24), x + 8, y + 3, x + 1, y + 7); P.ln(lit(q, 0.3), x - 5, y + 10, x + 1, y + 7); P.ln(lit(q, 0.3), x + 7, y + 10, x + 1, y + 7); P.R(lit(q, -0.55), x, y + 6, 3, 3); P.R(lit(q, 0.5), x, y + 6, 1, 1); } }
    if (o === 'stool') { P.R(OUT, 3, h - 4, 5, 4); P.R(OUT, w - 8, h - 4, 5, 4); } if (o === 'star') P.star('#ffe9b0', w / 2, 8, 3);
  };
  /* THE HALL AND THE STAIRS. x 0 = column 212; the stairs go up at x 192-384, the landing is y 96 to x 720, down to x 800 */
  function hall(P, w) {
    const W1 = '#3f6f6a', T0 = -60;
    P.R(OUT, -14, T0, w + 28, 252); P.R(W1, 0, T0, w, 252); for (let x = 0; x < w; x += 24) { P.R(lit(W1, 0.07), x, T0, 12, 212); for (let y = T0 + 8 + (x / 24 % 2) * 14; y < 132; y += 28) { P.star(lit(W1, 0.26), x + 6, y, 2); P.R('#e8c878', x + 6, y, 1, 1); } }
    P.R(OUT, 0, 146, w, 46); P.R('#e8d4b8', 0, 147, w, 45); P.R('#fff6e4', 0, 147, w, 2); P.R('#b89878', 0, 150, w, 1); for (let x = 8; x < w; x += 44) { P.R('#c8ac8c', x, 156, 34, 28); P.R('#f4e4cc', x + 1, 157, 33, 27); P.R('#dcc4a4', x + 2, 158, 31, 25); } P.R('#a88868', 0, 187, w, 5);
    P.R(OUT, 0, T0, w, 9); P.R('#e8d4b8', 0, T0, w, 7); P.R('#fff6e4', 0, T0 + 5, w, 1);
    /* the way in: coats on their hooks, boots under them, a bench */
    P.R(OUT, 118, 76, 66, 7); P.R('#a8683c', 119, 77, 64, 5); P.R('#ffc890', 119, 77, 64, 1); coat(P, 134, 88, '#c8543c', 46, 'coat'); coat(P, 166, 88, '#3f6fa8', 52, 'plaid'); boots(P, 124, 191, '#4a9a6a'); boots(P, 156, 191, '#e0a03c');
    P.R(OUT, 24, 60, 74, 48); P.R('#c89458', 25, 61, 72, 46); P.fadeV(29, 65, 64, 38, ['#bfe0e8', '#8ab8c8', '#6a98ac'], 6); P.poly('rgba(255,255,255,.35)', [34, 103, 48, 103, 72, 65, 58, 65]); P.R('#ffe6b0', 25, 61, 72, 1);   /* the hall mirror */
    /* the stair wall: the family, going up */
    const sky = (x, y, ww, h) => P.fadeV(x, y, ww, h, ['#6ab0e0', '#bfe4f4'], 4);
    frame(P, 206, 82, 34, 30, '#c89458', (x, y, ww, h) => { P.fadeV(x, y, ww, h, ['#d8a878', '#e8c8a0'], 4); face(P, x + 9, y + 16, '#c8906a', '#3a2420', '#c8465a'); face(P, x + 22, y + 14, '#d8a080', '#5a3428', '#4a86c8'); P.R('#c8465a', x, y + 25, ww, 5); });
    frame(P, 258, 56, 30, 34, '#e0c068', (x, y, ww, h) => { sky(x, y, ww, h); P.poly('#f4f8ff', [x, y + 34, x, y + 26, x + 30, y + 22, x + 30, y + 34]); P.disc('#ffffff', x + 15, y + 24, 6); P.disc('#ffffff', x + 15, y + 14, 4); P.R(OUT, x + 13, y + 13, 1, 1); P.R(OUT, x + 16, y + 13, 1, 1); P.R('#ff8a3c', x + 15, y + 15, 4, 1); P.R('#d8465a', x + 11, y + 18, 9, 2); });
    frame(P, 304, 24, 38, 30, '#c89458', (x, y, ww, h) => { P.fadeV(x, y, ww, h, ['#f0b070', '#f8d8a0'], 4); P.poly('#6a5a9a', [x, y + 22, x + 12, y + 10, x + 22, y + 18, x + 30, y + 8, x + 38, y + 20, x + 38, y + 30, x, y + 30]); P.R('#4a86a8', x, y + 23, ww, 7); P.R('#c8584a', x + 14, y + 22, 10, 3); P.poly('#fff', [x + 19, y + 21, x + 19, y + 13, x + 25, y + 21]); });
    /* the landing: a round window with a seat under it, and Grandma, who winks (hallLive) */
    P.glow('#ffe6a0', 446, 42, 90, 0.4); P.disc(OUT, 446, 40, 33); P.disc('#e8d4b8', 446, 40, 32); P.disc('#a88868', 446, 40, 28); P.g.save(); P.g.beginPath(); P.g.arc(446, 40, 27, 0, 7); P.g.clip(); P.fadeV(418, 12, 56, 56, ['#5aa8e0', '#9ad4f0', '#d8f0f4'], 6); P.oval('#ffffff', 436, 30, 12, 4); P.oval('#ffffff', 444, 27, 8, 4); P.oval('#58a858', 462, 66, 20, 16); P.oval('#7ac068', 458, 62, 10, 8); P.oval('#4a9048', 424, 72, 18, 12); P.g.restore(); P.R('#e8d4b8', 444, 12, 4, 56); P.R('#e8d4b8', 418, 38, 56, 4); P.R('#fff6e4', 444, 12, 1, 56);
    P.R(OUT, 408, 82, 76, 14); P.R('#c08a58', 409, 83, 74, 12); P.R('#ffd8a0', 409, 83, 74, 1); P.round('#c8465a', 411, 77, 70, 7); P.R('#ff9a9a', 413, 77, 66, 1); pillow(P, 412, 66, '#e0a03c');
    P.R(OUT, 624, 2, 34, 94); P.R('#8a5034', 625, 3, 32, 92); P.poly(OUT, [620, 3, 641, -10, 662, 3]); P.poly('#a86440', [623, 2, 641, -8, 659, 2]); P.R('#d8965a', 625, 3, 1, 92); P.disc(OUT, 641, 18, 12); P.disc('#fff6e4', 641, 18, 11); P.ln(OUT, 641, 18, 641, 10, 2); P.ln(OUT, 641, 18, 647, 20, 1); for (const [a, b] of [[641, 9], [650, 18], [641, 27], [632, 18]]) P.R('#8a5034', a, b, 1, 1); P.R('#2a1828', 631, 36, 20, 50); P.R('#6a3a28', 630, 35, 22, 1);
    P.poly(OUT, [544, 97, 550, 97, 558, 61, 551, 60]); P.poly('#c07f4c', [546, 95, 549, 95, 556, 62, 553, 62]); P.disc('#ffd98a', 552, 70, 2);   /* the lid of the hatch, open */
    P.R(OUT, 680, 74, 22, 22); P.R('#c8683c', 681, 75, 20, 20); P.R('#ffa878', 681, 75, 20, 2); for (const [a, b] of [[-14, -14], [-8, -26], [0, -32], [9, -25], [15, -12]]) { P.ln('#3f8a50', 691, 76, 691 + a, 76 + b, 3); P.oval('#5ab068', 691 + a, 76 + b, 5, 4); }
    /* the banister: up, along, down */
    const surf = (x) => (x < 192 ? 192 : x < 384 ? 192 - (x - 192) / 2 : x < 720 ? 96 : x < 800 ? 96 + (x - 720) : 192), rail = [[196, 384], [384, 720], [720, 796]];
    for (let x = 200; x < 796; x += 12) { const y = surf(x); if (x > 600 && x < 664) continue; P.R(OUT, x - 1, y - 26, 5, 27); P.R('#fff2dc', x, y - 26, 3, 27); P.R('#c8b090', x + 2, y - 26, 1, 27); }
    for (const [a, b] of rail) for (let x = a; x < b; x++) { if (x > 600 && x < 664) continue; const y = Math.round(surf(x)) - 31; P.R(OUT, x, y - 1, 1, 8); P.R('#a8623c', x, y, 1, 6); P.R('#ffb880', x, y, 1, 1); }
    for (const [x, y] of [[190, 192], [382, 96], [596, 96], [664, 96], [716, 96], [796, 192]]) { P.R(OUT, x - 1, y - 42, 11, 42); P.R('#a8623c', x, y - 41, 9, 41); P.R('#e09a68', x, y - 41, 1, 41); P.disc(OUT, x + 4, y - 45, 6); P.disc('#e8b060', x + 4, y - 45, 5); P.R('#fff0c0', x + 2, y - 48, 2, 2); }
    /* down in the hall: the long mirror table, umbrellas, the door mat, a map of the city */
    P.R(OUT, 850, 60, 92, 56); P.R('#c89458', 851, 61, 90, 54); P.R('#f4ecd8', 854, 64, 84, 48); for (let q = 0; q < 6; q++) P.R('#d8c8a8', 858 + q * 14, 64, 1, 48); for (let q = 0; q < 4; q++) P.R('#d8c8a8', 854, 72 + q * 11, 84, 1); P.poly('#7ab8d8', [854, 96, 874, 90, 890, 98, 912, 84, 938, 78, 938, 86, 914, 92, 892, 106, 874, 98, 854, 104]); P.disc('#d8465a', 898, 74, 3); P.R('#d8465a', 898, 76, 1, 4); P.text('HOME', 904, 72, '#8a3a4a');
    P.R(OUT, 1000, 128, 92, 6); P.R('#a8623c', 1001, 129, 90, 4); P.R('#ffb880', 1001, 129, 90, 1); for (const x of [1006, 1080]) { P.R(OUT, x - 1, 134, 7, 58); P.R('#8a4a30', x, 134, 5, 58); } P.R(OUT, 1026, 110, 14, 18); P.R('#4a86c8', 1027, 111, 12, 17); for (const [a, c] of [[-8, '#ff9ab8'], [0, '#ffe08a'], [8, '#ff8a7a']]) { P.ln('#4a9a5a', 1033, 111, 1033 + a, 98); P.disc(c, 1033 + a, 96, 4); P.R('#ffffff', 1033 + a, 95, 1, 1); } P.R(OUT, 1054, 118, 24, 10); P.R('#d8465a', 1055, 119, 22, 8); P.R(OUT, 1052, 113, 28, 5); P.R('#e87a7a', 1053, 114, 26, 3); P.disc('#fff', 1066, 123, 2);
    frame(P, 1024, 44, 44, 34, '#e0c068', (x, y, ww, h) => { sky(x, y, ww, h); P.R('#e8c050', x, y + 22, ww, 12); for (let q = 0; q < ww; q += 3) P.R('#c89830', x + q, y + 24 + q % 4, 1, 8); P.R('#a83c34', x + 26, y + 8, 9, 16); P.poly('#6a2a28', [x + 24, y + 9, x + 30, y + 3, x + 37, y + 9]); });
    for (const x of [-12, w - 4]) { P.R(OUT, x - 1, T0, 18, 252); P.R('#c08a58', x, T0, 16, 252); P.R('#ffd8a0', x, T0, 1, 252); P.R('#8a5a34', x + 11, T0, 5, 252); }
    veil(P, 0, T0, w, 252, 'rgba(26,34,52,.20)'); P.glow('#ffe0a0', 150, 60, 130, 0.22); P.glow('#ffe0a0', 960, 50, 160, 0.2);
  }
  function hallLive(P, t, B) {
    const k = B.reduced ? 0 : Math.round(Math.sin(t / 26) * 6); P.ln('#d8a848', 641, 38, 641 + k, 74, 1); P.disc('#ffd98a', 641 + k, 77, 5); P.R('#fff6d0', 639 + k, 74, 2, 2);   /* the pendulum */
    /* Grandma in her frame: her eyes go with him, and when he is right in front of her she winks */
    const d = near(B, 212 * 16 + 526), e = d < -30 ? -1 : d > 30 ? 1 : 0, wink = Math.abs(d) < 40; frame(P, 500, 16, 34, 40, '#e0c068', (x, y, ww, h) => { P.fadeV(x, y, ww, h, ['#5a4a7a', '#8a6a90'], 4); P.poly('#4a9a8a', [x + 3, y + 40, x + 8, y + 29, x + 26, y + 29, x + 31, y + 40]); P.disc('#e8e4f0', x + 17, y + 13, 11); P.disc('#e8e4f0', x + 17, y + 4, 5); P.oval('#d8a080', x + 17, y + 18, 8, 9); P.R('#e8e4f0', x + 9, y + 9, 17, 4); P.R(OUT, x + 10, y + 15, 6, 5); P.R(OUT, x + 19, y + 15, 6, 5); P.R('#ffffff', x + 11, y + 16, 4, 3); P.R(wink ? '#d8a080' : '#ffffff', x + 20, y + 16, 4, 3); P.R(OUT, x + 12 + e, y + 16, 2, 3); if (wink) P.R(OUT, x + 20, y + 18, 4, 1); else P.R(OUT, x + 21 + e, y + 16, 2, 3); P.R('#a83c4c', x + 14, y + 23, wink ? 7 : 6, 1); if (wink) { P.R('#a83c4c', x + 13, y + 22, 1, 1); P.R('#a83c4c', x + 21, y + 22, 1, 1); } P.R('#ffffff', x + 13, y + 31, 9, 2); });
  }
  function cubby(P, w, h) {   /* the cubbyhole under the landing: a reading corner nobody told him about */
    P.fadeV(0, 0, w, h, ['#4a2c38', '#6a4040', '#7a4c42'], 8); for (let x = 0; x < w; x += 14) P.R('rgba(20,8,30,.28)', x, 0, 1, h);
    P.glow('#ffc46a', 128, 30, 90, 0.75, 60); P.R(OUT, 127, 0, 2, 16); P.poly(OUT, [116, 28, 122, 14, 135, 14, 141, 28]); P.poly('#e8b060', [118, 27, 123, 15, 134, 15, 139, 27]); P.R('#fff6c8', 122, 28, 13, 3);
    for (const y of [26, 50]) { P.R(OUT, 26, y, 70, 5); P.R('#b87a4a', 27, y + 1, 68, 3); P.R('#ffd0a0', 27, y + 1, 68, 1); } books(P, 30, 26, 60, 18, 21); books(P, 42, 50, 50, 17, 27); P.R(OUT, 30, 39, 10, 11); P.R('#4a86c8', 31, 40, 8, 10);
    P.oval(OUT, 104, 70, 25, 12); P.oval('#5a9c68', 104, 70, 24, 11); P.oval('#8ac890', 98, 65, 13, 5); P.R('#fff4dc', 98, 58, 13, 8); P.R('#c8465a', 98, 58, 13, 1); P.R(OUT, 104, 58, 1, 8);
    P.R('#fff4dc', 152, 34, 36, 14); P.R(OUT, 152, 48, 36, 1); P.text('READING', 156, 36, '#8a3a4a'); P.text('SHHH!', 160, 42, '#8a3a4a');
    P.R(OUT, 142, 0, 1, 14); P.R(OUT, 193, 0, 1, 14);
  }
  const stairCap = (tx) => (tx >= 224 && tx <= 261 ? ['#b8404e', '#ff8a8a', '#4a1c2c', 6] : tx >= 267 && tx <= 272 ? ['#4a86b0', '#a8d8f0', '#1c3a58', 6] : tx >= 126 && tx <= 132 ? [[(b) => '#e8dcf4', '#ffffff', '#5a4a78', 6]][0] : null);
  const dress12b = [
    { at: [108, 0, 161, 11], deco: true, m: [10, 0, 10, 0], paint: fort, live(P, t, B) { fortLive(P, t, B, 108 * 16); } },
    { at: [112, 10, 113, 11], m: [2, 2, 2, 0], paint: cushion('#7a5ab0', 'stool') },
    { at: [115, 7, 139, 8], m: [6, 3, 6, 18], paint(P, w, h) { blanket(P, w, h, (x) => (x < 124 ? 16 : x < 129 ? 16 - (x - 123) * 3 : x < 271 ? 0 : x < 276 ? (x - 270) * 3 : 16), 4); peg(P, 2, 17); peg(P, w - 3, 17); peg(P, 200, 1); } },
    { at: [143, 9, 158, 9], m: [6, 3, 6, 18], paint(P, w, h) { blanket(P, w, h, () => 0, 31); peg(P, 2, 1); peg(P, w - 3, 1); } },
    { at: [163, 0, 211, 11], deco: true, m: [4, 0, 4, 0], paint: lavaRoom, live: lavaLive },
    ...[[169, 11, 171, '#d8a040'], [175, 11, 177, '#4a90a8'], [181, 10, 183, '#9a5cc0', 'stool'], [187, 11, 189, '#58a068'], [193, 10, 195, '#c86a90', 'stool'], [206, 11, 208, '#5a78c8']].map(([a, r, b, c, o]) => ({ at: [a, r, b, 11], m: [3, 2, 3, 0], paint: cushion(c, o || 'star') })),
    { at: [199, 9, 202, 11], m: [10, 32, 10, 0], paint(P, w, h) {   /* the big armchair: he climbs its seat */
      const c = '#c8643c'; P.round(OUT, 3, -31, w - 6, 46); P.round(lit(c, -0.14), 4, -30, w - 8, 44); P.R(lit(c, 0.3), 7, -30, w - 14, 1); for (const [a, b] of [[20, -18], [43, -18], [31, -8]]) { P.R(lit(c, -0.5), a, b, 3, 2); P.R(lit(c, 0.3), a, b, 1, 1); } P.round('rgba(40,14,30,.22)', 4, -30, w - 8, 44);
      P.R(OUT, -1, -1, w + 2, h + 1); P.R(c, 0, 0, w, h); P.R(lit(c, 0.55), 0, 0, w, 1); P.R(lit(c, 0.25), 0, 1, w, 5); P.R(lit(c, -0.35), 0, 15, w, 2); P.R(lit(c, -0.12), 0, 17, w, h - 17); P.R(lit(c, 0.2), 0, 17, w, 1); for (let x = 4; x < w; x += 6) P.R(lit(c, -0.3), x, h - 7, 2, 6); P.R(lit(c, -0.4), 0, h - 8, w, 1);
      for (const x of [-9, w - 5]) { P.round(OUT, x - 1, 9, 16, h - 9); P.round(lit(c, 0.1), x, 10, 14, h - 11); P.R(lit(c, 0.5), x + 2, 10, 10, 1); P.disc(lit(c, -0.3), x + 7, 18, 4); P.disc(lit(c, 0.25), x + 7, 18, 2); } } },
    { at: [212, 0, 282, 11], deco: true, m: [16, 60, 16, 0], paint: hall, live: hallLive },
    { at: [240, 7, 253, 11], deco: true, m: [0, 16, 0, 0], paint: cubby }
  ];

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
    { at: [249, 4, 253, 11], m: [2, 0, 2, 0], paint(P, w, h) {   /* THE FRIDGE */
      const c = '#8ad0c8'; P.round(OUT, -2, 0, w + 4, h); P.round(c, -1, 1, w + 2, h - 5); P.R('#e8fffa', 1, 1, w - 2, 2); P.R(lit(c, 0.4), 0, 4, 3, h - 12); P.R(lit(c, -0.22), w - 6, 4, 6, h - 10); P.R(lit(c, -0.5), 0, 38, w, 2); P.R(lit(c, 0.4), 0, 40, w, 1); for (const [y, l] of [[14, 16], [48, 30]]) { P.R(OUT, 7, y, 6, l); P.R('#f0f6fa', 8, y + 1, 4, l - 2); P.R('#a8b8c4', 11, y + 1, 1, l - 2); } P.R(OUT, 0, h - 5, w, 5); P.R('#3a3a4c', 2, h - 5, w - 4, 4);
      P.R('rgba(20,40,60,.3)', 31, 53, 32, 27); P.R('#fff8ea', 30, 51, 32, 27); P.disc('#ffd35c', 38, 58, 3); P.R('#7ac050', 30, 71, 32, 7); P.R('#d8564a', 44, 63, 5, 7); P.R('#c8906a', 45, 59, 4, 4); P.R('#8a58b8', 52, 61, 6, 9); P.R('#c8906a', 53, 57, 4, 4); P.disc('#d8465a', 46, 50, 2);   /* his drawing: him and Mom */
      P.R('#fff2a8', 22, 90, 16, 16); P.R('#c89a4a', 24, 94, 11, 1); P.R('#c89a4a', 24, 97, 9, 1); P.R('#c89a4a', 24, 100, 11, 1); P.disc('#4a86c8', 30, 90, 2); for (const [x, y, c, s] of [[50, 88, '#e8564a', 'K'], [58, 92, '#4a86c8', 'I'], [64, 87, '#ffb03c', 'N']]) P.big(s, x, y, c); P.disc('#ff8a3c', 24, 22, 4); P.R('#3f8a4a', 23, 16, 2, 3); P.star('#ffd35c', 60, 20, 4); } },
    { at: [255, 8, 260, 11], m: [3, 0, 3, 0], paint(P, w, h) { counter(P, w, h, '#d8785a'); } }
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

  /* ---- 1-3, the middle (2026-12-25): the tall cupboard, the dough, the birthday cake, the milk. Columns 109 to 243 ---- */
  /* a cookie jar; o: what is in it */
  function jar(P, x, y, w, h, c, s) {
    P.R(OUT, x - 1, y - h - 1, w + 2, h + 1); P.R('#dff0f0', x, y - h, w, h); for (let q = 0; q < w * h / 26; q++) { const a = x + 2 + (q * 7) % (w - 6), b = y - 5 - (q * 5) % (h - 8); P.R(lit(c, -0.35), a, b + 3, 4, 1); P.R(c, a, b, 4, 3); P.R(lit(c, 0.4), a, b, 2, 1); } P.R('rgba(255,255,255,.65)', x + 2, y - h + 2, 1, h - 5); P.R(OUT, x - 2, y - h - 6, w + 4, 6); P.R('#d8564a', x - 1, y - h - 5, w + 2, 4); P.R('#ff9a80', x - 1, y - h - 5, w + 2, 1); P.R(OUT, x + w / 2 - 2, y - h - 9, 5, 4); P.R('#ffd98a', x + w / 2 - 1, y - h - 8, 3, 3);
    if (s) { const l = s.length * 4 - 1; P.R('#fff8ea', x + ((w - l) >> 1) - 2, y - (h >> 1) - 5, l + 4, 9); P.text(s, x + ((w - l) >> 1), y - (h >> 1) - 3, '#8a3a2a'); }
  }
  /* a drawer pulled out: its box, its front with a handle, and something looking out of it */
  const drawer = (c, f) => (P, w, h) => { if (f) f(P, w); for (let y = 0; y < h; y += 32) { const q = lit(c, y ? -0.18 : 0); P.R(OUT, -3, y, w + 5, 32); P.R(q, -2, y + 1, w + 3, 30); P.R(lit(q, 0.45), -2, y + 1, w + 3, 2); P.R(lit(q, 0.2), -2, y + 3, w + 3, 2); P.R(lit(q, -0.25), 2, y + 8, w - 5, 19); P.R(lit(q, 0.12), 3, y + 9, w - 7, 17); P.R(lit(q, -0.4), -2, y + 29, w + 3, 2); P.R(OUT, w / 2 - 9, y + 14, 18, 6); P.R('#ffd98a', w / 2 - 8, y + 15, 16, 3); P.R('#fff4c8', w / 2 - 8, y + 15, 16, 1); } };
  const whisk = (P, x, y) => { P.R(OUT, x - 1, y - 8, 4, 9); P.R('#c8784a', x, y - 8, 2, 9); P.oval(OUT, x + 1, y - 15, 6, 9); P.oval('#6a4a4a', x + 1, y - 15, 5, 8); for (const q of [-4, -1, 2, 5]) P.R('#e0e8f0', x + q, y - 21 + Math.abs(q - 1), 1, 13 - Math.abs(q - 1)); }, spoon = (P, x, y, c) => { P.R(OUT, x - 1, y - 14, 4, 15); P.R(c, x, y - 14, 2, 15); P.oval(OUT, x + 1, y - 18, 5, 6); P.oval(c, x + 1, y - 18, 4, 5); P.oval(lit(c, -0.25), x + 1, y - 17, 2, 3); };
  function tallCupboard(P, w, h) {   /* columns 119 to 138, rows 6 to 11: its foot is hollow from column 129 on */
    const c = '#4f9a8e'; P.R(OUT, -1, 6, w + 2, 58); P.R(c, 0, 7, w, 56); P.R(OUT, -1, 63, 162, 33); P.R(c, 0, 63, 160, 32); P.R(lit(c, -0.6), 0, 90, 160, 6);
    for (let k = 0; k < 5; k++) { const x = 4 + k * 63, W = 58; P.R(lit(c, -0.35), x, 12, W, 46); P.R(lit(c, 0.12), x + 1, 13, W - 2, 44); P.R(lit(c, -0.16), x + 5, 18, W - 10, 34); P.R(lit(c, 0.3), x + 5, 18, W - 10, 1); P.star('#ffe6a0', x + W / 2, 34, 4); for (const q of [-12, 12]) P.disc('#ff9a80', x + W / 2 + q, 35, 2); P.R(OUT, x + (k % 2 ? 2 : W - 5), 30, 4, 9); P.R('#ffd98a', x + (k % 2 ? 3 : W - 4), 31, 2, 7); }
    for (let k = 0; k < 3; k++) { const x = 4 + k * 52; P.R(lit(c, -0.35), x, 67, 46, 20); P.R(lit(c, 0.08), x + 1, 68, 44, 18); P.R(OUT, x + 16, 74, 14, 5); P.R('#ffd98a', x + 17, 75, 12, 3); }
    /* the mouse's kitchen in the hollow foot */
    P.R(OUT, 160, 63, w - 160, 33); P.fadeV(161, 64, w - 161, 32, ['#4a2a34', '#7a4a3c', '#96604a'], 4); P.R('rgba(20,8,30,.4)', 161, 64, w - 161, 3); P.glow('#ffc46a', 214, 80, 46, 0.7, 24);
    for (let x = 164; x < w - 4; x += 12) { P.R('rgba(255,220,170,.16)', x, 66, 5, 24); } P.R(OUT, 172, 74, 26, 3); P.R('#d89a5c', 172, 74, 26, 2); for (let q = 0; q < 4; q++) P.R(['#d8564a', '#ffe08a', '#4a86b8', '#fff4dc'][q], 174 + q * 6, 70, 4, 4);
    P.R(OUT, 238, 79, 24, 3); P.R('#e8b070', 238, 79, 24, 2); P.R(OUT, 248, 82, 3, 13); P.R('#ffe08a', 245, 74, 9, 5); P.R('#e8a03c', 247, 75, 1, 1); P.R('#e8a03c', 251, 76, 2, 1); P.R('#fff', 256, 76, 4, 3); P.R('#fff8ea', 272, 70, 26, 9); P.text('CHEZ', 276, 72, '#8a3a2a'); P.R(OUT, 284, 84, 14, 12); P.R('#d8564a', 285, 85, 12, 11); P.R(OUT, 287, 88, 8, 5); P.R('#ffb03c', 288, 89, 6, 3);
    P.R(OUT, -3, 0, w + 6, 8); P.R('#f4e8dc', -2, 1, w + 4, 6); P.R('#ffffff', -2, 1, w + 4, 2); P.R('#c0a8a0', -2, 6, w + 4, 1); P.R('rgba(20,8,30,.3)', 0, 8, w, 3);
  }
  function mouse(P, t, B) {   /* the cook of the hollow foot: he stirs, and he waves when somebody crawls in */
    const x = 218, y = 95, near1 = B.P && B.P.y > 165 && Math.abs(near(B, 119 * 16 + x)) < 70, k = B.reduced ? 0 : Math.sin(t / 6), a = '#b8a8b8';
    P.ln('#e8a0a8', x + 6, y - 2, x + 15, y - 5 + k); P.oval(OUT, x, y - 6, 7, 7); P.oval(a, x, y - 6, 6, 6); P.R('#ffffff', x - 4, y - 8, 7, 7); P.oval(OUT, x - 2, y - 15, 6, 6); P.oval(a, x - 2, y - 15, 5, 5); for (const q of [-6, 3]) { P.disc(OUT, x + q, y - 19, 3); P.disc('#f0b0b8', x + q, y - 19, 2); } P.round('#ffffff', x - 6, y - 26, 10, 6); P.R('#d8d0e0', x - 5, y - 21, 8, 2); P.R(OUT, x - 5, y - 16, 1, 2); P.R(OUT, x - 1, y - 16, 1, 2); P.R('#ff8a9a', x - 8, y - 14, 2, 2);
    if (near1) { P.ln(a, x - 5, y - 8, x - 11, y - 14 + k * 3, 2); P.R('#ff5a7a', x - 14, y - 26, 2, 2); P.R('#ff5a7a', x - 11, y - 26, 2, 2); P.R('#ff5a7a', x - 14, y - 25, 5, 2); P.R('#ff5a7a', x - 13, y - 23, 3, 1); } else { P.R(OUT, x - 18, y - 8, 11, 8); P.R('#8a94a8', x - 17, y - 7, 9, 7); P.ln('#d89a5c', x - 5, y - 8, x - 13 + k * 2, y - 11, 1); P.R('rgba(255,255,255,.5)', x - 14, y - 14 - (t >> 3) % 4, 2, 2); }
  }
  function cupboardTop(P, w) {   /* what stands on the tall cupboard */
    const Y = 80; P.R('#e8d8c0', 214, 6, 1, 14); P.R('#e8d8c0', 296, 6, 1, 14); jar(P, 6, Y, 26, 34, '#c8844a', ''); jar(P, 40, Y, 22, 26, '#d86a8a', 'JAM'); jar(P, 76, Y, 30, 40, '#b87038', 'NUTS'); P.R(OUT, 150, Y - 30, 18, 30); P.R('#f0a83c', 151, Y - 29, 16, 29); P.R('#fff4dc', 151, Y - 20, 16, 10); P.text('TEA', 154, Y - 18, '#8a3a2a'); jar(P, 176, Y, 28, 32, '#8a5030', ''); jar(P, 252, Y, 26, 30, '#e0a03c', 'OATS'); P.R(OUT, 288, Y - 22, 24, 22); P.R('#4a86b8', 289, Y - 21, 22, 21); P.R('#9ac8f0', 289, Y - 21, 22, 1); P.disc('#fff4dc', 300, Y - 11, 5); P.star('#d8564a', 300, Y - 11, 2);
    veil(P, 0, 0, w, Y, 'rgba(120,60,40,.18)');
  }
  /* the bowl: striped, the dough stands up out of it, and it gives way where he lands */
  function bowl(P, w, h) {
    P.poly(OUT, [-6, -1, w + 6, -1, w + 4, 10, w - 10, h, 10, h, -4, 10]); P.poly('#f4f0ea', [-4, 0, w + 4, 0, w + 2, 9, w - 11, h - 1, 11, h - 1, -2, 9]); P.poly('#4a86b8', [-2, 9, w + 2, 9, w - 1, 14, 1, 14]); P.poly('#4a86b8', [3, 18, w - 3, 18, w - 5, 21, 5, 21]); P.poly('rgba(20,40,80,.22)', [w - 18, 0, w + 4, 0, w + 2, 9, w - 11, h - 1, w - 26, h - 1]); P.R('#ffffff', -4, 0, w + 8, 2); P.R('rgba(255,255,255,.8)', 8, 6, 2, 16);
  }
  function dough(P, t, B) {
    const px = near(B, 142 * 16), low = B.P && B.P.springy && B.P.vy < -9.5;
    for (let x = 0; x < 64; x += 2) { const d = Math.abs(px - x), dip = low && d < 30 ? (1 - d / 30) * 8 : 0, y = Math.round(-Math.sin((x + 2) / 66 * Math.PI) * 8 + dip + (B.reduced ? 0 : Math.sin(t / 18 + x / 9))); P.R(OUT, 16 + x, y - 1, 2, 2); P.R('#f8e4b8', 16 + x, y, 2, 11 - y); P.R('#fff6dc', 16 + x, y, 2, 2); if (x % 14 === 4) P.R('#e0c088', 16 + x, y + 4, 2, 2); }
    const f = (t % 110) / 110; if (f < 0.6) { const r = Math.round(1 + f * 6); P.oval('#fff6dc', 60, -5, r, r); P.R('#ffffff', 58, -6 - (r >> 1), 1, 1); }

  }

  /* the rail with the pans: they swing and shine when he is up there with them */
  function panRail(P, w) { P.R(OUT, -4, 0, w + 8, 8); P.R('#e8b068', -3, 1, w + 6, 6); P.R('#ffe6b0', -3, 1, w + 6, 2); P.R('#a87038', -3, 6, w + 6, 1); for (const x of [2, w - 4]) { P.R('#c8b8a8', x, -90, 1, 90); P.disc('#ffd98a', x, 1, 2); } }
  function pansLive(P, t, B) {
    const d = near(B, 150 * 16 + 48), up = B.P && B.P.y < 90 && Math.abs(d) < 66;
    [[10, 8, '#d87a4a'], [32, 6, '#9aa4b8'], [54, 9, '#d8564a'], [78, 7, '#d87a4a']].forEach(([x, r, c], n) => { const a = B.reduced ? 0 : Math.sin(t / (up ? 5 : 26) + n * 1.3) * (up ? 5 : 1.2), X = x + a, Y = 26 + r; P.ln(OUT, x, 7, X, Y - r, 3); P.ln(lit(c, 0.2), x, 7, X, Y - r, 1); P.disc(OUT, X, Y, r + 1); P.disc(c, X, Y, r); P.disc(lit(c, 0.28), X - 2, Y - 2, r * 0.5); P.R('#ffffff', X - r * 0.5, Y - r * 0.6, 2, 2); if (up && (t + n * 13) % 40 < 8) P.star('#fff6c8', X + r - 1, Y - r + 1, 3); });
    if (up) { const k = (t >> 3) % 2; P.big('CLANG', 104, 14 - k, '#ffe08a', 1, true); }
  }
  /* THE BIRTHDAY CAKE */
  const ICE = ['#ff8a7a', '#ffd35c', '#5ab8e8', '#6ad08a', '#c88af0', '#ffffff'];
  function layer(P, w, h, c, o) {
    const r = rnd(o.seed); P.R(OUT, -3, 0, w + 6, h + (o.last ? 0 : 1)); P.R(c, -2, 1, w + 4, h - 1); P.R(lit(c, 0.18), -2, 1, 5, h - 1); P.R(lit(c, -0.16), w - 8, 1, 10, h - 1); if (o.jam) { P.R('#a83c50', -2, o.jam, w + 4, 5); P.R('#e8708a', -2, o.jam, w + 4, 1); P.R('#fff4e0', -2, o.jam + 5, w + 4, 3); }
    for (let q = 0; q < w * h / 110; q++) { const x = r(w - 6) + 2, y = 16 + r(Math.max(4, h - 20)); P.R(ICE[q % 6], x, y, q % 2 ? 3 : 1, q % 2 ? 1 : 3); }
    for (let x = -4; x < w + 4; x += 8) { const l = 6 + K.hash(x + 40, o.seed) % (o.drip || 9); P.R(OUT, x, 0, 9, l + 2); P.round('#fff8fc', x, 0, 8, l); P.R('#e8d0e4', x + 6, 3, 2, l - 4); P.R('#ffffff', x + 1, 2, 1, l - 4); } P.R('#ffffff', -4, 0, w + 8, 3); P.R('#f4dcee', -4, 3, w + 8, 2); P.R(OUT, -5, -1, w + 10, 1);
    if (o.beads) for (let x = 2; x < w - 2; x += 10) { P.disc(OUT, x + 3, h - 4, 4); P.disc(o.beads, x + 3, h - 4, 3); P.R(lit(o.beads, 0.6), x + 2, h - 6, 2, 1); }
  }
  function cake1(P, w, h) {
    layer(P, w, h, '#ffb0c8', { seed: 5, jam: 17, beads: '#fff4e0', last: true });
    /* the bite: out of its back, with crumbs and tooth marks */
    P.g.save(); P.g.beginPath(); P.g.rect(496, 14, 110, 20); P.g.clip(); P.poly(OUT, [494, 33, 494, 20, 500, 15, 508, 17, 516, 14, 526, 16, 536, 14, 548, 16, 558, 13, 570, 16, 582, 14, 600, 16, 600, 33]); P.poly('#6a3a2c', [497, 33, 497, 21, 502, 17, 510, 19, 517, 16, 527, 18, 537, 16, 548, 18, 559, 15, 571, 18, 583, 16, 600, 18, 600, 33]); for (let q = 0; q < 26; q++) P.R(q % 3 ? '#8a5038' : '#b8724a', 499 + (q * 17) % 90, 20 + (q * 7) % 11, 2, 1); P.g.restore(); P.R(OUT, 594, 14, 6, 0);
    for (const [x, y] of [[606, 29], [614, 30], [604, 25], [622, 30]]) { P.R(OUT, x - 1, y - 1, 5, 4); P.R('#ffb0c8', x, y, 3, 2); }
  }
  function cake2(P, w, h) { layer(P, w, h, '#fff0d0', { seed: 11, drip: 6, beads: '#ff9ab8' }); P.R('#fff0d0', 146, 14, 158, 10); P.big('HAPPY BIRTHDAY', 150, 15, '#c8465a', 1, true); P.big('KINAN', 264, 15, '#3f7ac8', 1, true); P.star('#ff8a3c', 140, 18, 3); P.star('#ff8a3c', 308, 18, 3); }
  function cake3(P, w, h) { layer(P, w, h, '#a8dce8', { seed: 23, beads: '#fff4e0' }); for (let x = 14; x < w; x += 30) { P.disc(OUT, x, 22, 5); P.disc('#d8465a', x, 22, 4); P.R('#ff9aa8', x - 2, 20, 2, 1); P.ln('#5a9a5a', x, 18, x + 3, 14); } }
  function cakeRoom(P, w) {   /* columns 159 to 208 */
    P.R('#e8d8c0', 14, -8, 1, 30); P.R('#e8d8c0', 106, -8, 1, 30); P.R(OUT, 4, 20, 114, 54); P.R('#fff8ea', 5, 21, 112, 52); P.R('#d8465a', 8, 24, 106, 2); P.R('#d8465a', 8, 68, 106, 2); P.big('DO NOT', 40, 30, '#c8303c', 1, true); P.big('TOUCH!', 26, 41, '#c8303c', 2, true); P.text('MOM', 52, 60, '#5a3a78'); P.R('#ff5a7a', 68, 60, 2, 2); P.R('#ff5a7a', 71, 60, 2, 2); P.R('#ff5a7a', 68, 61, 5, 2); P.R('#ff5a7a', 69, 63, 3, 1); P.R('#ff5a7a', 70, 64, 1, 1);
    P.glow('#ffe6a0', 400, 70, 190, 0.45); balloon(P, 158, 70, '#5ab8e8', 60); balloon(P, 176, 58, '#ff8a7a', 70); balloon(P, 646, 60, '#6ad08a', 70); balloon(P, 666, 74, '#ffd35c', 60); balloon(P, 684, 56, '#c88af0', 72);
    P.hang('#fff4dc', 130, 4, 400, 6, 20, 18, (x, y, k) => { P.poly(ICE[k % 5], [x - 5, y, x + 6, y, x, y + 11]); }); P.hang('#fff4dc', 400, 6, 700, 4, 20, 18, (x, y, k) => { P.poly(ICE[(k + 2) % 5], [x - 5, y, x + 6, y, x, y + 11]); });
    /* the stand under the cake, a pile of plates and forks behind it */
    P.R(OUT, 96, 186, 612, 6); P.R('#e8f0f4', 97, 187, 610, 4); P.R('#ffffff', 97, 187, 610, 1); for (let q = 0; q < 7; q++) { P.oval(OUT, 744, 190 - q * 5, 21, 4); P.oval(q % 2 ? '#fff8ea' : '#ffd0dc', 744, 189 - q * 5, 20, 3); P.R('#ffffff', 732, 188 - q * 5, 14, 1); } for (const q of [724, 731, 758]) { P.R(OUT, q - 1, 128, 5, 30); P.R('#d0dae8', q, 129, 3, 29); P.R('#d0dae8', q - 2, 124, 1, 8); P.R('#d0dae8', q + 1, 122, 1, 8); P.R('#d0dae8', q + 4, 124, 1, 8); }
    for (const x of [352, 416]) { P.R(OUT, x - 1, 45, 18, 51); }   /* (the two big candles: cakeLive) */
  }
  const CK = { a: 0 };
  function cakeLive(P, t, B) {   /* the two big candles light up for him when he is on the cake's top */
    const on = B.P && B.P.y < 98 && Math.abs(near(B, 159 * 16 + 392)) < 170; CK.a = Math.max(0, Math.min(1, CK.a + (on ? 0.06 : -0.03)));
    for (const [x, c, n] of [[352, '#5ab8e8', 0], [416, '#ff8a7a', 1]]) {
      P.R(OUT, x - 1, 45, 18, 51); P.R(c, x, 46, 16, 50); P.R(lit(c, 0.45), x, 46, 3, 50); P.R(lit(c, -0.25), x + 13, 46, 3, 50); for (let q = 52; q < 94; q += 9) P.poly('rgba(255,255,255,.55)', [x, q + 5, x + 16, q, x + 16, q + 3, x, q + 8]); P.R(OUT, x + 2, 52, 13, 17); P.R('#fff8ea', x + 3, 53, 11, 15); P.big('1', x + 6, 57, '#c8303c', 1, true); P.R(OUT, x + 7, 39, 2, 7); P.R('#fff8fc', x + 1, 46, 14, 3); P.R('#fff8fc', x + 2, 49, 3, 4); P.R('#fff8fc', x + 10, 49, 3, 6);
      const a = CK.a, h = Math.round((10 + Math.sin(t / 5 + n * 2) * 2) * a); if (h > 1) { if (!B.lite) { P.g.globalAlpha = 0.22 * a; P.disc('#ffd98a', x + 8, 34, 22); P.g.globalAlpha = 0.3 * a; P.disc('#ffe6a0', x + 8, 34, 13); P.g.globalAlpha = 1; } P.oval('#ff8a2c', x + 8, 40 - h * 0.6, 4 * a, h * 0.8); P.oval('#ffd35c', x + 8, 41 - h * 0.45, 3 * a, h * 0.55); P.R('#fffbe0', x + 7, 41 - h * 0.4, 2, h * 0.4); }
    }
    if (CK.a > 0.9) for (let q = 0; q < 10; q++) { const f = ((t + q * 17) % 90) / 90, x = 300 + (q * 53) % 190; P.R(ICE[q % 5], x + Math.sin(f * 9 + q) * 4, 6 + f * 74, 2, 3); }
  }
  /* THE MILK LAKE */
  function milkRoom(P, w) {   /* columns 209 to 243 */
    /* a cereal box as tall as a house, a spoon, the open fridge light on the way */
    P.R(OUT, 26, 50, 72, 142); P.R('#e8a03c', 27, 51, 70, 140); P.R('#ffd98a', 27, 51, 70, 2); P.R('#b86c28', 89, 53, 8, 138); P.R('#d8464a', 31, 60, 56, 26); P.big('MOON', 45, 63, '#fff8ea', 1, true); P.big('RINGS', 41, 74, '#ffe08a', 1, true); P.oval(OUT, 59, 134, 25, 19); P.oval('#5ab8e8', 59, 134, 24, 18); P.oval('#fffdf4', 59, 131, 20, 11); for (const [x, y, c] of [[48, 130, '#ff8a7a'], [60, 127, '#ffd35c'], [70, 132, '#6ad08a'], [57, 135, '#c88af0']]) { P.disc(c, x, y, 4); P.disc('#fffdf4', x, y, 1); } P.text('WITH A STAR', 38, 164, '#8a3a2a'); P.text('IN EVERY BOX', 36, 171, '#8a3a2a'); P.star('#fff8ea', 59, 100, 6);
    P.ln(OUT, 440, 188, 520, 74, 9); P.ln('#c8d4e0', 440, 188, 520, 74, 6); P.ln('#ffffff', 438, 187, 518, 73, 1); P.oval(OUT, 528, 60, 15, 22); P.oval('#c8d4e0', 528, 60, 13, 20); P.oval('#f0f6fc', 525, 56, 7, 13); P.R('#ffffff', 520, 48, 3, 9);
    P.glow('#dff4ff', 220, 150, 120, 0.3, 70);
    /* what was spilt */
    P.oval('rgba(20,8,30,.25)', 150, 192, 70, 5); P.oval('#fffdf4', 164, 190, 52, 4); P.oval('#fffdf4', 268, 190, 46, 4); P.oval('#fffdf4', 380, 190, 30, 3); for (const [x, c] of [[96, '#ff8a7a'], [132, '#ffd35c'], [286, '#6ad08a'], [392, '#c88af0'], [408, '#5ab8e8']]) { P.disc(OUT, x, 186, 6); P.disc(c, x, 186, 5); P.disc('#7a4a3c', x, 186, 1); P.R('#ffffff', x - 3, 183, 2, 1); }
  }
  function milkLive(P, t, B) {   /* the milk itself, in the two holes; rings float on it */
    for (const [x0, n] of [[112, 0], [304, 1]]) { P.g.save(); P.g.beginPath(); P.g.rect(x0, 192, 48, 60); P.g.clip(); for (let x = 0; x < 48; x += 2) { const y = 203 + Math.round(Math.sin(t / 17 + x / 7 + n * 2) * 2); P.R('#ffffff', x0 + x, y, 2, 2); P.R('#f4f0fa', x0 + x, y + 2, 2, 8); P.R('#d8d0ea', x0 + x, y + 10, 2, 50); } for (let q = 0; q < 2; q++) { const x = x0 + 12 + q * 22 + Math.sin(t / 40 + q * 3 + n) * 4, y = 202 + Math.sin(t / 17 + (12 + q * 22) / 7 + n * 2) * 2, c = [['#ff8a7a', '#ffd35c'], ['#5ab8e8', '#6ad08a']][n][q]; P.oval(OUT, x, y, 7, 4); P.oval(c, x, y, 6, 3); P.oval('#f4f0fa', x, y, 2, 1); } P.g.restore(); }
    for (let q = 0; q < 5; q++) { const f = ((t + q * 9) % 45) / 45; P.R('#ffffff', 172 - f * 14, 178 + f * f * 26, 3, 4); }   /* still pouring */
  }
  function milkCarton(P, w, h) {
    P.poly(OUT, [-10, 8, 2, -1, w + 1, -1, w + 1, h, 2, h, -10, h - 8]); P.poly('#f4f8ff', [-8, 9, 3, 1, 14, 1, 14, h - 1, 3, h - 1, -8, h - 9]); P.R('#f4f8ff', 13, 0, w - 13, h - 1); P.R('#4a86c8', 14, 0, 10, h - 1); P.R('#9ac8f0', 14, 0, 2, h - 1); P.R('#ffffff', 2, 0, w - 2, 1); P.R('#c8d0e8', 24, h - 5, w - 24, 4); P.R(OUT, 26, 7, 32, 17); P.R('#8ad08a', 27, 8, 30, 15); P.R('#ffffff', 34, 11, 13, 7); P.R(OUT, 37, 11, 4, 3); P.R(OUT, 43, 14, 3, 3); P.R('#ffffff', 47, 9, 6, 6); P.R(OUT, 51, 10, 1, 1); P.R('#ffb0b8', 51, 13, 3, 2); for (const q of [35, 38, 43, 46]) P.R('#ffffff', q, 18, 1, 3); P.ln('#f4f8ff', -8, 16, -12, 13, 4);
  }
  const cerealBox = (P, w, h) => { P.R(OUT, -2, -1, w + 4, h + 1); P.R('#58a878', -1, 0, w + 2, h); P.R('#a8e0b8', -1, 0, w + 2, 2); P.R('#3a7a58', w - 5, 2, 6, h - 2); P.R('#fff8ea', 3, 8, 21, 9); P.text('OATS', 6, 10, '#3a6a48'); P.disc('#ffe08a', 13, 24, 5); P.R(OUT, 11, 23, 1, 1); P.R(OUT, 15, 23, 1, 1); P.R(OUT, 11, 26, 5, 1); };
  const cookieTin = (P, w, h) => { P.R(OUT, -2, -2, w + 4, 6); P.R('#c8465a', -1, -1, w + 2, 4); P.R('#ff9aa8', -1, -1, w + 2, 1); P.R(OUT, -1, 4, w + 2, 12); P.R('#d8564a', 0, 4, w, 11); P.R('#fff8ea', 0, 7, w, 5); P.text('COOKIES', 3, 7, '#8a3a2a'); };
  const dress13b = [
    { at: [119, 1, 138, 5], deco: true, m: [0, 16, 0, 0], paint: cupboardTop },
    { at: [113, 10, 115, 11], m: [4, 24, 3, 0], paint: drawer('#e0a04a', (P) => { spoon(P, 9, 0, '#d89a5c'); whisk(P, 28, 0); P.poly('#d8564a', [36, 0, 47, 0, 45, 9, 39, 6]); }) },
    { at: [116, 8, 118, 11], m: [4, 24, 3, 0], paint: drawer('#d8785a', (P) => { P.R(OUT, 6, -9, 14, 10); P.R('#fff4dc', 7, -8, 12, 9); P.R('#4a86b8', 7, -6, 12, 2); spoon(P, 34, 0, '#c8d4e0'); }) },
    { at: [119, 6, 138, 11], m: [3, 0, 3, 0], paint: tallCupboard, live: mouse },
    { at: [126, 5, 127, 5], m: [2, 2, 2, 0], paint: cookieTin },
    { at: [141, 10, 146, 11], m: [6, 16, 6, 0], paint: bowl, live: dough },
    { at: [150, 5, 155, 5], m: [4, 90, 4, 0], paint: panRail, live: pansLive },
    { at: [159, 0, 208, 11], deco: true, m: [4, 8, 4, 0], paint: cakeRoom, live: cakeLive },
    { at: [166, 10, 202, 11], m: [5, 1, 30, 0], paint: cake1 }, { at: [171, 8, 197, 9], m: [5, 1, 5, 0], paint: cake2 }, { at: [176, 6, 192, 7], m: [5, 1, 5, 0], paint: cake3 },
    { at: [209, 0, 243, 14], deco: true, m: [4, 0, 4, 0], paint: milkRoom, live: milkLive },
    { at: [220, 10, 223, 11], m: [14, 1, 2, 0], paint: milkCarton }, { at: [236, 10, 237, 11], m: [2, 1, 2, 0], paint: cerealBox }
  ];

  /* ======================= 1-4 BRICK CITY: the basement, a paper sky and a city of toy bricks ======================= */
  const BR = ['#d8404a', '#f0b83c', '#3f8ad0', '#4aa85c', '#e8783c', '#a868c8', '#e8e4f0'];
  function bricks(P, x, y, w, h, c, o) {   /* a thing built of toy bricks: x left, y its foot; studs on its top */
    o = o || {}; const t = y - h; P.R(o.out || OUT, x - 1, t - 1, w + 2, h + 1); P.R(c, x, t, w, h); const bh = 6, bw = 12;
    for (let q = 0, n = 0; q < h; q += bh, n++) { P.R(lit(c, 0.22), x, t + q, w, 1); P.R(lit(c, -0.28), x, t + q + bh - 1, w, 1); for (let k = (n % 2) * 6; k < w; k += bw) if (k) P.R(lit(c, -0.28), x + k, t + q, 1, bh); }
    P.R(lit(c, 0.34), x, t, 1, h); P.R(lit(c, -0.3), x + w - 2, t, 2, h); for (let k = 2; k + 4 <= w; k += 8) { P.R(o.out || OUT, x + k - 1, t - 4, 6, 3); P.R(c, x + k, t - 3, 4, 3); P.R(lit(c, 0.5), x + k, t - 3, 4, 1); }
    if (o.win) for (let q = 9; q < h - 10; q += 18) for (let k = 5; k + 7 < w; k += 13) { const on = (q * 3 + k * 7 + Math.round(x)) % 5 < 3; P.R(o.out || OUT, x + k - 1, t + q - 1, 9, 12); P.R('#fff6e4', x + k, t + q, 7, 10); P.R(on ? '#ffd86a' : '#7ac0ec', x + k + 1, t + q + 1, 5, 8); P.R(on ? '#fff4b8' : '#d0f0ff', x + k + 1, t + q + 1, 2, 3); P.R('#fff6e4', x + k + 3, t + q + 1, 1, 8); }
    if (o.door) { P.R(OUT, x + w / 2 - 6, y - 15, 12, 15); P.R(o.door, x + w / 2 - 5, y - 14, 10, 14); P.R(lit(o.door, 0.35), x + w / 2 - 5, y - 14, 10, 1); P.R('#ffe08a', x + w / 2 + 2, y - 7, 2, 2); }
  }
  function brickSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#16285e'], [0.45, '#2656a8'], [0.72, '#3f8ad8'], [0.9, '#8accf4'], [1, '#d8f2f4']], 36);
    for (let x = 0; x < w; x += 90) { P.R('rgba(255,255,255,.05)', x, -400, 1, 592); P.R('rgba(10,20,60,.10)', x + 1, -400, 1, 592); }   /* the boards of the wall he painted */
    const r = rnd(6); for (let i = 0; i < 60; i++) P.R('rgba(255,255,255,.07)', r(w), -400 + r(560), 14 + r(40), 2);
  }
  function paperSky(P, w) {   /* clouds, a sun and a plane cut from card, on strings from the ceiling */
    const str = (x, y) => { P.R('rgba(255,255,255,.55)', x, -220, 1, y + 220); }, card = (x, y, s, n) => { str(x, y - s * 0.6); S.cloud(P, x + 2, y + 3, s, ['#23508e', '#23508e', '#23508e'], n); S.cloud(P, x, y, s, ['#a8c8e4', '#ecf4fa', '#ffffff'], n); P.R('#d8564a', x - 1, y - s * 0.62, 3, 3); };
    card(80, 74, 32, 1); card(300, 54, 24, 2); card(520, 84, 38, 3); card(700, 60, 27, 4); card(190, -60, 38, 5); card(620, -90, 32, 6); card(420, -130, 40, 8);
    const sun = (x, y) => { str(x, y - 20); for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; P.poly('#c8842c', [x + Math.cos(a - 0.2) * 17 + 1, y + Math.sin(a - 0.2) * 17 + 2, x + Math.cos(a) * 27 + 1, y + Math.sin(a) * 27 + 2, x + Math.cos(a + 0.2) * 17 + 1, y + Math.sin(a + 0.2) * 17 + 2]); P.poly('#ffc04a', [x + Math.cos(a - 0.2) * 17, y + Math.sin(a - 0.2) * 17, x + Math.cos(a) * 27, y + Math.sin(a) * 27, x + Math.cos(a + 0.2) * 17, y + Math.sin(a + 0.2) * 17]); } P.disc('#c8842c', x + 1, y + 2, 18); P.disc('#ffdc6a', x, y, 18); P.disc('#fff0a8', x - 4, y - 5, 8); P.R('#8a5a1c', x - 6, y - 3, 2, 3); P.R('#8a5a1c', x + 5, y - 3, 2, 3); P.R('#8a5a1c', x - 4, y + 5, 9, 1); P.R('#8a5a1c', x - 5, y + 4, 1, 1); P.R('#8a5a1c', x + 5, y + 4, 1, 1); }; sun(410, 48); sun(60, -110);
    str(610, 40); P.poly('#23508e', [592, 46, 634, 36, 612, 54]); P.poly('#ffffff', [590, 43, 632, 33, 610, 51]); P.poly('#c8dcf0', [600, 44, 632, 33, 610, 51]);
  }
  function brickFar(P, w) {
    const C = ['#7ab0dc', '#88bce4', '#6ea6d6', '#94c4e4']; let x = 0, n = 0; while (x < w - 20) { const b = 26 + (n * 17) % 30, h = 34 + (n * 41) % 62; bricks(P, x, 180, b, h, C[n % 4], { out: '#5a8cc0' }); for (let y = 180 - h + 8; y < 176; y += 12) for (let q = 5; q < b - 6; q += 9) P.R((q + y + n) % 3 ? '#c8e8f8' : '#ffe8a8', x + q, y, 4, 6); x += b + (n % 3) * 6; n++; }
  }
  function brickMain(P, w) {
    P.R('#4aa04e', 0, 176, w, 18); P.R('#8ad070', 0, 176, w, 1); for (let x = 2; x < w; x += 8) { P.R('#8ad070', x, 173, 4, 3); P.R('#c0f0a0', x, 173, 4, 1); }
    const T4 = [[20, 46, 92, 0, 1], [74, 34, 60, 1, 1], [116, 54, 112, 2, 1], [382, 40, 74, 4, 1], [430, 58, 104, 0, 1], [496, 36, 58, 3, 1], [690, 48, 86, 5, 1], [746, 40, 118, 2, 1], [794, 52, 66, 1, 1], [934, 34, 80, 3, 1]];
    for (const [x, b, h, c, d] of T4) bricks(P, x, 178, b, h, BR[c], { win: true, door: d && b > 40 ? BR[(c + 2) % 7] : null });
    bricks(P, 128, 66, 28, 12, BR[1]); P.R(OUT, 141, 34, 3, 17); P.R('#e8e4f0', 142, 34, 1, 17); P.poly('#d8404a', [144, 34, 158, 39, 144, 44]);
    /* the castle of bricks, a dragon asleep on it */
    bricks(P, 206, 178, 130, 52, '#b8b4c8'); bricks(P, 196, 178, 30, 86, '#a8a4bc', { win: true }); bricks(P, 316, 178, 30, 86, '#a8a4bc', { win: true }); for (const x of [196, 316]) { P.poly(OUT, [x - 4, 89, x + 15, 62, x + 34, 89]); P.poly('#3f8ad0', [x - 2, 88, x + 15, 64, x + 32, 88]); P.poly('#8ac4f0', [x - 2, 88, x + 15, 64, x + 10, 88]); P.R(OUT, x + 14, 50, 2, 13); P.poly('#f0b83c', [x + 16, 50, x + 27, 54, x + 16, 58]); } P.poly(OUT, [252, 178, 252, 150, 262, 140, 282, 140, 292, 150, 292, 178]); P.poly('#6a4230', [254, 178, 254, 151, 263, 142, 281, 142, 290, 151, 290, 178]); for (let q = 256; q < 290; q += 6) P.R('#4a2c22', q, 144, 1, 34); P.R('#8a5a40', 254, 158, 36, 2);
    P.round(OUT, 240, 108, 58, 14); P.round('#4aa85c', 241, 109, 56, 13); for (let q = 246; q < 290; q += 8) { P.poly('#f0b83c', [q, 109, q + 3, 103, q + 6, 109]); } P.round(OUT, 288, 104, 22, 16); P.round('#4aa85c', 289, 105, 20, 14); P.R('#1b1220', 296, 110, 4, 1); P.R('#8ad070', 243, 109, 44, 1); P.text('Z', 312, 92, '#ffffff'); P.text('Z', 319, 84, '#ffffff');
    /* the rocket on its pad */
    bricks(P, 560, 178, 90, 10, '#8a88a0'); P.poly(OUT, [590, 168, 580, 168, 588, 136, 590, 90, 605, 58, 620, 90, 622, 136, 630, 168]); P.poly('#e8e4f0', [592, 168, 591, 92, 605, 62, 619, 92, 618, 168]); for (let q = 98; q < 166; q += 6) P.R('#b8b4c8', 591, q, 28, 1); P.R('#ffffff', 593, 92, 3, 74); P.poly('#d8404a', [592, 92, 605, 62, 618, 92]); P.R('#ff9a9a', 603, 68, 2, 22); P.disc(OUT, 605, 110, 8); P.disc('#7ac0ec', 605, 110, 6); P.R('#ffffff', 601, 106, 3, 2); P.poly('#d8404a', [582, 167, 590, 138, 591, 167]); P.poly('#d8404a', [628, 167, 620, 138, 619, 167]); P.big('11', 600, 130, '#d8404a'); P.R(OUT, 640, 70, 5, 100); P.R('#f0b83c', 641, 70, 3, 100); for (let q = 76; q < 168; q += 10) { P.ln('#c8842c', 641, q, 644, q + 8, 1); } P.R(OUT, 620, 96, 22, 4); P.R('#f0b83c', 620, 97, 22, 2);
    /* the raised railway */
    for (let x = 30; x < w; x += 98) { P.R(OUT, x - 1, 150, 8, 28); P.R('#c8c4d8', x, 150, 6, 28); P.R('#ffffff', x, 150, 1, 28); for (let q = 156; q < 178; q += 6) P.R('#9a96b0', x, q, 6, 1); } P.R(OUT, 0, 143, w, 8); P.R('#e8e4f0', 0, 144, w, 6); P.R('#ffffff', 0, 144, w, 1); P.R('#a8a4bc', 0, 148, w, 2); for (let x = 0; x < w; x += 12) P.R('#a8a4bc', x, 145, 1, 4);
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(134,196,236,.28)'; P.g.fillRect(0, 0, w, 200); P.g.restore();
  }
  function brickNear(P, w) {
    P.R('#4a4a62', 0, 180, w, 14); P.R('#6a6a88', 0, 180, w, 1); for (let x = 6; x < w; x += 26) P.R('#e8e4f0', x, 186, 12, 1);
    const tree = (x, h) => { P.R(OUT, x - 3, 180 - h * 0.4, 7, h * 0.4); P.R('#8a5a3a', x - 2, 180 - h * 0.4, 5, h * 0.4); for (const [a, b, c] of [[0, 26, '#2f8a4a'], [1, 18, '#3a9a54'], [2, 10, '#4aac60']]) bricks(P, x - b / 2, 180 - h * 0.34 - a * 9, b, 9, c); };
    for (const [x, h] of [[40, 40], [210, 46], [430, 38], [640, 44], [790, 40]]) tree(x, h);
    const car = (x, c) => { P.R(OUT, x - 1, 171, 46, 11); P.R(c, x, 172, 44, 8); P.R(lit(c, 0.35), x, 172, 44, 1); P.R(OUT, x + 9, 161, 24, 11); P.R('#a8dcf6', x + 10, 162, 22, 10); P.R(c, x + 20, 162, 2, 10); P.R(OUT, x + 8, 158, 26, 4); P.R(c, x + 9, 159, 24, 3); for (const q of [8, 34]) { P.disc(OUT, x + q, 182, 5); P.disc('#c8c4d8', x + q, 182, 2); } P.R('#fff0a8', x + 42, 174, 2, 3); }; car(100, '#d8404a'); car(520, '#f0b83c');
    for (const x of [170, 360, 590, 850]) { P.R(OUT, x - 1, 142, 5, 40); P.R('#6a6a88', x, 142, 3, 40); P.R(OUT, x - 3, 134, 9, 9); P.R('#ffe89a', x - 2, 135, 7, 7); P.R('#ffffff', x - 1, 136, 2, 4); }
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(96,150,206,.22)'; P.g.fillRect(0, 100, w, 100); P.g.restore();
  }
  const toyG = tiles.toy({ c: ['#3d62a6', '#385a9a', '#4268ae'], top: '#4fb052' }), toyB = tiles.toy({ c: ['#d8404a', '#e04c50', '#cf3a48', '#f0b83c'] });
  function brickDrawers(P, w, h) {   /* under the city: the drawers where the bricks live, sorted */
    P.fadeV(0, 0, w, h, ['#2f4a86', '#28376e', '#1f2654', '#181a40'], 20); const r = rnd(8);
    for (let y = 10, n = 0; y < h - 40; y += 44, n++) for (let x = 8; x < w - 30; x += 63) { const c = BR[(n * 3 + (x / 63 | 0)) % 7]; if ((n * 5 + (x / 63 | 0)) % 9 === 4) { P.R(OUT, x - 1, y - 1, 56, 38); P.R('#141636', x, y, 54, 36); P.glow('#ffd27a', x + 27, y + 16, 40, 0.6); P.R('#6a6a88', x, y + 29, 54, 2); P.R('#d8404a', x + 6, y + 14, 18, 12); P.R('#ff9a9a', x + 6, y + 14, 18, 1); P.R('#ffe89a', x + 10, y + 17, 5, 5); P.R('#3f8ad0', x + 27, y + 16, 20, 10); P.disc('#f0b83c', x + 11, y + 28, 2); P.disc('#f0b83c', x + 20, y + 28, 2); P.disc('#f0b83c', x + 32, y + 28, 2); P.disc('#f0b83c', x + 43, y + 28, 2); continue; }
      P.R(OUT, x - 1, y - 1, 56, 38); P.R('#4a5a96', x, y, 54, 36); P.R('#7a8cc8', x, y, 54, 1); P.R('#26346a', x + 3, y + 4, 48, 16); for (let q = 0; q < 12; q++) { const X = x + 4 + r(40), Y = y + 8 + r(8); P.R(lit(c, -0.3), X, Y, 7, 4); P.R(c, X, Y - 1, 7, 4); P.R(lit(c, 0.4), X + 1, Y - 2, 2, 1); P.R(lit(c, 0.4), X + 4, Y - 2, 2, 1); } P.R('#5a6cac', x, y + 20, 54, 16); P.R('#8a9cd8', x, y + 20, 54, 1); P.R(OUT, x + 19, y + 26, 17, 5); P.R('#ffd98a', x + 20, y + 27, 15, 3); }
    P.dark(w / 2, h, w * 0.7, 0.5, 220);
  }

  /* ---- 1-4, the middle (2026-12-25): the brick dinosaur, the brick train, the harbour. Columns 107 to 282 ---- */
  /* big toy bricks, a tile high: blocks he stands on. y from the top */
  function slab(P, x, y, w, h, c, o) {
    o = o || {}; P.R(OUT, x - 1, y - 1, w + 2, h + 2); P.R(c, x, y, w, h); for (let q = 0, n = 0; q < h; q += 16, n++) { P.R(lit(c, 0.3), x, y + q, w, 2); P.R(lit(c, -0.3), x, y + Math.min(h, q + 16) - 2, w, 2); for (let k = (n % 2) * 16; k < w; k += 32) if (k) { P.R(lit(c, -0.38), x + k, y + q, 1, 16); P.R(lit(c, 0.2), x + k + 1, y + q + 2, 1, 12); } P.R('rgba(255,255,255,.16)', x + 4, y + q + 4, w - 8, 2); }
    P.R(lit(c, 0.3), x, y, 1, h); P.R(lit(c, -0.32), x + w - 2, y, 2, h); if (o.studs !== false) for (let k = 3; k + 9 <= w; k += 16) { P.R(OUT, x + k - 1, y - 4, 11, 4); P.R(c, x + k, y - 3, 9, 3); P.R(lit(c, 0.5), x + k, y - 3, 9, 1); }
  }
  const slabs = (c, o) => (P, w, h) => slab(P, 0, 0, w, h, c, o), DINO = '#5aae4c', DINO2 = '#3f8440';
  function dinoPark(P, w) {   /* x 0 = column 108; her back lies at y 128 */
    /* the gate of the park */
    for (const x of [6, 64]) bricks(P, x, 192, 14, 112, '#c86a3c'); P.R(OUT, -2, 58, 92, 26); P.R('#e8b04a', -1, 59, 90, 24); P.R('#ffe6a0', -1, 59, 90, 2); P.R('#a8702c', -1, 81, 90, 2); P.big('DINO', 8, 67, '#7a3020', 1, true); P.big('PARK', 48, 67, '#7a3020', 1, true); for (let q = 4; q < 86; q += 16) { P.R(OUT, q - 1, 55, 11, 4); P.R('#e8b04a', q, 56, 9, 3); }
    /* palms of bricks */
    for (const [x, t] of [[112, 92]]) { for (let y = t; y < 192; y += 10) { P.R(OUT, x - 6, y - 1, 13, 11); P.R('#b8783c', x - 5, y, 11, 9); P.R('#e0a860', x - 5, y, 11, 2); } for (const [a, b] of [[-30, 8], [-24, -10], [-6, -20], [12, -14], [18, 6]]) { bricks(P, x + a, t + b + 6, 20, 7, '#4aa85c'); } }
    /* the far legs, the belly, the spines, the tip of the tail */
    bricks(P, 222, 192, 30, 44, '#336a38'); bricks(P, 420, 192, 30, 44, '#336a38'); P.R(OUT, 186, 140, 302, 23); bricks(P, 188, 160, 298, 18, DINO2); P.R(OUT, 210, 158, 254, 9); bricks(P, 212, 166, 250, 6, '#8ac878');
    for (const x of [198, 402]) { bricks(P, x, 192, 34, 46, DINO2); for (let q = 0; q < 3; q++) { P.R(OUT, x + 1 + q * 11, 187, 9, 6); P.R('#fff4dc', x + 2 + q * 11, 188, 7, 4); } }
    const spine = (x, y, s, c) => { P.poly(OUT, [x - s - 1, y, x, y - s * 1.5 - 2, x + s + 2, y]); P.poly(c, [x - s + 1, y, x, y - s * 1.5, x + s, y]); P.ln(lit(c, 0.5), x - s + 2, y - 1, x, y - s * 1.5 + 1); };
    [[74, 176, 6], [106, 160, 7], [146, 144, 8], [196, 128, 9], [232, 128, 11], [268, 128, 12], [300, 128, 12]].forEach(([x, y, s], n) => spine(x, y, s, ['#f0b83c', '#e8783c'][n % 2])); [[368, 12], [402, 11], [436, 10], [470, 9]].forEach(([x, s], n) => spine(x, 128, s, ['#e8783c', '#f0b83c'][n % 2])); spine(508, 112, 8, '#f0b83c'); spine(540, 96, 8, '#e8783c');
    /* the sign at her nose: what one may do here */
    P.R(OUT, 678, 160, 6, 32); P.R('#a8683c', 679, 160, 4, 31); P.R(OUT, 656, 143, 50, 21); P.R('#fff8ea', 657, 144, 48, 19); P.text('PLEASE PET', 661, 147, '#8a3a2a'); P.text('THE DINO', 665, 155, '#3f7a3a');
    /* the nest */
    P.oval(OUT, 262, 190, 60, 8); P.oval('#d8a040', 262, 190, 58, 6); for (let q = 0; q < 26; q++) P.ln(['#ffd87a', '#a8702c', '#f0c050'][q % 3], 206 + (q * 31) % 106, 189 - (q * 7) % 6, 214 + (q * 31) % 106, 186 + (q * 5) % 6, 1);
    for (const [x, c, d] of [[238, '#fff0d8', '#e8783c'], [286, '#d8f0ff', '#3f8ad0']]) { P.oval(OUT, x, 177, 10, 13); P.oval(c, x, 177, 9, 12); P.oval('#ffffff', x - 3, 172, 3, 4); for (const [a, b] of [[-4, 4], [3, -2], [2, 7], [-1, -7]]) P.disc(d, x + a, 177 + b, 2); }
  }
  function dinoLive(P, t, B) {   /* the egg in the middle hatches when he is down there with it */
    const d = near(B, 108 * 16 + 262), on = B.P && B.P.y > 140 && Math.abs(d) < 62, x = 262, k = B.reduced ? 0 : Math.sin(t / (on ? 4 : 13)) * (on ? 1 : 2);
    if (on) { const u = Math.round(Math.abs(Math.sin(t / 14)) * 3); bricks(P, x - 6, 178, 13, 16 - 3 + u, '#8ad06a'); P.R(OUT, x - 8, 152 - u, 18, 14); P.R('#8ad06a', x - 7, 153 - u, 16, 12); P.R('#c8f0a8', x - 7, 153 - u, 16, 2); P.R(OUT, x - 4, 156 - u, 3, 4); P.R(OUT, x + 4, 156 - u, 3, 4); P.R('#ffffff', x - 4, 156 - u, 1, 1); P.R('#ffffff', x + 4, 156 - u, 1, 1); P.R('#d8465a', x - 1, 161 - u, 4, 2); P.text('PEEP', x - 7, 142 - u, '#fff4dc'); }
    const y = on ? 180 : 174; P.g.save(); P.g.translate(on ? 0 : k, 0); P.oval(OUT, x, on ? 184 : 176, 12, on ? 8 : 14); P.oval('#fff8d8', x, on ? 184 : 176, 11, on ? 7 : 13); if (!on) P.oval('#ffffff', x - 4, 170, 3, 5); for (const [a, b] of [[-5, 5], [4, 8], [5, 0]]) P.disc('#4aa85c', x + a, y + b, 2); if (on) { P.poly('#fff8d8', [x - 11, 182, x - 8, 175, x - 4, 181, x, 175, x + 4, 181, x + 8, 175, x + 11, 182]); } P.g.restore();
  }
  function dinoHead(P, w, h) { slab(P, 0, 0, w, h, DINO); P.R(lit(DINO, 0.25), 6, 32, w - 6, 14); P.R(OUT, 70, 30, w - 70, 2); for (let q = 74; q < w - 2; q += 8) { P.poly('#fff8ea', [q, 32, q + 6, 32, q + 3, 37]); } P.R(OUT, w - 12, 12, 4, 4); P.disc('#ff9ab0', 58, 30, 4); }
  function dinoFace(P, t, B) {   /* she looks at him, she blinks; and when he stands on her head: RAWR! */
    const d = near(B, 143 * 16 + 60), up = B.P && B.P.y < 90 && Math.abs(d) < 70, shut = t % 190 < 8, e = up ? -3 : 0, s = d < 0 ? -2 : 2;
    P.disc(OUT, 80, 14, 9); P.disc(shut ? lit(DINO, -0.2) : '#ffffff', 80, 14, 8); if (!shut) { P.disc(OUT, 80 + s, 14 + e, 4); P.R('#ffffff', 79 + s, 12 + e, 2, 2); } else P.R(OUT, 73, 14, 15, 1);
    if (up) { P.R(OUT, 69, 46, 45, 12); P.R('#d8465a', 70, 46, 42, 6); P.R(lit(DINO, 0.1), 70, 51, 42, 6); for (let q = 76; q < 110; q += 9) P.poly('#fff8ea', [q, 51, q + 6, 51, q + 3, 46]); const k = (t >> 3) % 2; P.big('RAWR!', 122, 20 - k, '#fff4dc', 2, true); P.R('#ff5a7a', 134, 42 - k, 4, 4); P.R('#ff5a7a', 140, 42 - k, 4, 4); P.R('#ff5a7a', 134, 44 - k, 10, 4); P.R('#ff5a7a', 136, 48 - k, 6, 2); P.R('#ff5a7a', 138, 50 - k, 2, 1); }
  }
  /* THE TRAIN. x 0 = column 159 */
  const wheel = (P, x, y, r, a) => { P.disc(OUT, x, y, r + 1); P.disc('#c8d0e0', x, y, r); P.disc('#5a6488', x, y, r - 2); for (const q of [0, 1.05, 2.1]) P.ln('#c8d0e0', x - Math.cos(a + q) * (r - 2), y - Math.sin(a + q) * (r - 2), x + Math.cos(a + q) * (r - 2), y + Math.sin(a + q) * (r - 2), 1); P.disc('#ffe08a', x, y, 2); };
  function station(P, w) {
    P.R(OUT, 0, 188, w, 4); P.R('#c8d0e0', 0, 188, w, 2); for (let x = 4; x < w; x += 14) { P.R('#6a3f2c', x, 190, 8, 2); }
    /* the platform's roof, its name, its clock */
    for (const x of [14, 146]) { P.R(OUT, x - 1, 60, 8, 132); P.R('#4aa85c', x, 60, 6, 131); P.R('#a8e8a0', x, 60, 1, 131); } bricks(P, -4, 60, 176, 14, '#4aa85c'); P.R(OUT, 26, 72, 114, 19); P.R('#fff8ea', 27, 73, 112, 17); P.big('BRICK CITY', 48, 78, '#2a4f94', 1, true); P.disc(OUT, 34, 82, 6); P.disc('#fff8ea', 34, 82, 5); P.ln(OUT, 34, 82, 34, 78); P.ln(OUT, 34, 82, 37, 83);
    P.R(OUT, 48, 128, 66, 5); bricks(P, 49, 136, 64, 6, '#e8783c'); P.R(OUT, 54, 136, 5, 24); P.R(OUT, 104, 136, 5, 24);
    /* the coach: cut open, so one sees who is travelling */
    P.R(OUT, 206, 143, 132, 43); P.R('#8a2a38', 207, 143, 130, 42); P.R('#f8d8a0', 210, 146, 124, 34); for (let q = 0; q < 4; q++) { const x = 214 + q * 30; P.R(OUT, x, 148, 26, 17); P.R('#9ad8f4', x + 1, 149, 24, 15); P.poly('rgba(255,255,255,.5)', [x + 4, 164, x + 9, 164, x + 16, 149, x + 11, 149]); }
    { const p = (x, c, f) => { bricks(P, x, 180, 14, 13, c); P.R(OUT, x + 1, 154, 13, 13); P.R(f, x + 2, 155, 11, 11); P.R(OUT, x + 4, 159, 2, 2); P.R(OUT, x + 9, 159, 2, 2); P.R('#d8465a', x + 5, 163, 5, 1); }; p(220, '#3f8ad0', '#ffd86a'); P.R('#d8404a', 221, 152, 13, 4); p(251, '#4aa85c', '#c8905a'); P.disc('#c8905a', 253, 154, 3); P.disc('#c8905a', 262, 154, 3); p(312, '#e8783c', '#ffffff'); P.R('#2a2440', 312, 152, 15, 4); P.R('#f0a03c', 319, 161, 4, 2); }
    P.R('#8a2a38', 207, 180, 130, 6); P.R('#ffe08a', 207, 180, 130, 1);
    /* the coal wagon's back, the coal */
    P.R(OUT, 368, 152, 112, 34); bricks(P, 369, 185, 110, 31, '#2f5c92'); P.R('#141026', 384, 160, 80, 26); for (let q = 0; q < 22; q++) { const x = 386 + (q * 23) % 74, y = 184 - (q * 11) % 18; P.R(OUT, x - 1, y - 6, 10, 8); P.R(['#3a3450', '#4a4464', '#2e2844'][q % 3], x, y - 5, 8, 6); P.R('#7a7498', x, y - 5, 8, 1); }
    /* the engine's cab: open on both sides; the couplings */
    P.R(OUT, 498, 111, 62, 75); P.R('#a83040', 500, 112, 58, 73); P.R(OUT, 506, 118, 46, 28); P.R('#8ad0f4', 507, 119, 44, 26); P.poly('rgba(255,255,255,.5)', [512, 145, 520, 145, 534, 119, 526, 119]); P.R('#ffe08a', 500, 150, 58, 3); for (const [x, c] of [[508, '#ffe08a'], [520, '#4aa85c'], [532, '#3f8ad0']]) { P.disc(OUT, x, 162, 5); P.disc(c, x, 162, 4); P.ln(OUT, x, 162, x + 2, 159); }
    for (const x of [177, 337, 480]) { P.R(OUT, x, 176, 32, 5); P.R('#8a94b0', x, 177, 32, 3); }
    /* the signal at the end, and the way on */
    P.R(OUT, 738, 76, 6, 116); P.R('#e8e4f0', 739, 76, 4, 115); P.R(OUT, 728, 66, 26, 40); P.R('#2a2440', 729, 67, 24, 38); P.disc('#5a2030', 741, 77, 6); P.glow('#8aff9a', 741, 95, 24, 0.6); P.disc('#6af07a', 741, 95, 6); P.R('#e8ffe8', 738, 92, 3, 2);
  }
  function trainLive(P, t, B) {
    const px = near(B, 159 * 16), on = B.P && B.P.y < 152 && px > 60 && px < 660, a = B.reduced ? 0 : on ? t / 7 : 0;
    for (const x of [82, 160, 226, 318, 384, 464, 528, 592, 632]) wheel(P, x, 184, x > 500 ? 9 : 7, a);
    const X = 616, boom = B.P && B.P.springy && Math.abs(px - X) < 70; for (let q = 0; q < (boom ? 9 : 4); q++) { const f = ((t * (boom ? 2 : 1) + q * 24) % 96) / 96, r = 4 + f * (boom ? 15 : 8); P.g.globalAlpha = (1 - f) * 0.8; P.disc('#ffffff', X + Math.sin(q * 2 + t / 30) * 5 + f * 14, 138 - f * (boom ? 120 : 52), r); P.g.globalAlpha = 1; }
    if (B.P && B.P.y < 152 && px > 490 && px < 700) { const k = (t >> 3) % 2; P.big('CHOO CHOO', 652, 100 - k, '#fff4dc', 1, true); }
  }
  function engine(P, w, h) {   /* the boiler, its bands, the lamp, the plough */
    P.R(OUT, -2, -1, w + 6, h - 5); P.R('#d8404a', -1, 0, w + 4, h - 7); P.R('#ff9a8a', -1, 0, w + 4, 2); P.R('#ff6a64', -1, 3, w + 4, 3); P.R('#8a2434', -1, h - 12, w + 4, 5); for (const x of [40, 72, 118]) { P.R('#ffe08a', x, 0, 4, h - 7); P.R('#a8782c', x + 3, 0, 1, h - 7); } P.big('11', 90, 8, '#ffe9b0', 1, true); for (let x = 6; x < 36; x += 10) P.disc('#ffe08a', x, 6, 1);
    P.disc(OUT, w + 4, 10, 7); P.disc('#fff4b8', w + 4, 10, 6); P.disc('#ffffff', w + 3, 9, 3); P.poly(OUT, [w + 2, h - 9, w + 18, h + 1, w - 10, h + 1]); P.poly('#ffc83c', [w + 2, h - 7, w + 14, h - 1, w - 6, h - 1]); for (let q = -2; q < 12; q += 5) P.ln(OUT, w + q * 0.4, h - 6, w + q, h - 1);
  }
  const chimney = (P) => { P.poly(OUT, [-5, -2, 21, -2, 15, 9, 15, 17, 1, 17, 1, 9]); P.poly('#2f2a48', [-3, 0, 19, 0, 13, 8, 13, 16, 3, 16, 3, 8]); P.R('#ffe08a', -4, -1, 24, 3); P.R('#fff6c8', -4, -1, 24, 1); P.R('#6a6490', 4, 3, 2, 12); P.R('#ffe08a', 2, 11, 12, 2); };
  /* THE HARBOUR. x 0 = column 207 */
  function harbour(P, w) {
    /* the sea behind it, bricks of blue */
    P.R(OUT, 60, 147, 1010, 45); P.fadeV(60, 148, 1010, 44, ['#5ab8e8', '#3f94d4', '#2f74b8'], 5); for (let y = 152, n = 0; y < 192; y += 8, n++) for (let x = 60 + (n % 2) * 12; x < 1066; x += 24) { P.R('rgba(255,255,255,.28)', x + 2, y, 14, 1); P.R('rgba(10,40,100,.22)', x, y + 6, 24, 1); }
    for (const [x, c] of [[190, '#e8783c'], [560, '#f0b83c'], [980, '#a868c8']]) { P.R(OUT, x - 1, 138, 44, 11); P.poly(c, [x, 139, x + 42, 139, x + 36, 148, x + 5, 148]); P.R(OUT, x + 20, 112, 2, 27); P.poly('#fff8ea', [x + 23, 113, x + 38, 136, x + 23, 136]); P.poly('#ffd8c0', [x + 18, 117, x + 18, 136, x + 7, 136]); }
    /* the sign, an anchor, a stack of boxes that came by sea */
    P.R(OUT, 14, 92, 6, 100); P.R('#e8e4f0', 15, 92, 4, 99); P.R(OUT, -2, 66, 76, 27); P.R('#2a5a9a', -1, 67, 74, 25); P.R('#8ac0f0', -1, 67, 74, 1); P.big('HARBOUR', 12, 72, '#ffffff', 1, true); P.ln('#ffe08a', 14, 85, 56, 85, 2); P.poly('#ffe08a', [54, 81, 62, 85, 54, 90]);
    for (const [x, y, c] of [[150, 192, '#d8404a'], [198, 192, '#4aa85c'], [174, 168, '#f0b83c']]) { bricks(P, x, y, 46, 22, c); for (let q = 5; q < 44; q += 7) P.R(lit(c, -0.25), x + q, y - 18, 2, 14); }
    /* the ship: mast, sail, lines; its hull is in front (shipHull) */
    P.R(OUT, 379, 18, 8, 174); P.R('#a8683c', 380, 18, 6, 174); P.R('#e8b070', 380, 18, 2, 174); P.ln('#f0e4c8', 383, 22, 324, 184); P.ln('#f0e4c8', 383, 22, 446, 184); P.R(OUT, 330, 46, 106, 5); P.R('#c88a50', 331, 47, 104, 3); P.R(OUT, 366, 28, 34, 14); bricks(P, 367, 42, 32, 12, '#d8a05a');
    bricks(P, 322, 192, 32, 40, '#e8e4f0', { door: '#d8404a' }); P.R(OUT, 318, 146, 40, 6); P.R('#3f8ad0', 319, 147, 38, 4); P.R('#a8d8ff', 319, 147, 38, 1);
    /* the lighthouse: a room below, open on both sides; red and white; the lamp room on top */
    P.poly(OUT, [664, 192, 672, 108, 800, 108, 808, 192]); for (let q = 0; q < 6; q++) { const y = 110 + q * 14, a = 671 - q * 1.3, b = 801 + q * 1.3; P.R(q % 2 ? '#a83448' : '#d8d0e0', a, y, b - a, 14); P.R(q % 2 ? '#c8506a' : '#f4eef8', a, y, b - a, 1); } P.R(OUT, 690, 122, 92, 70); P.fadeV(692, 124, 88, 68, ['#3a3458', '#5a4a6c', '#7a5a68'], 5); P.glow('#ffd27a', 736, 150, 60, 0.6, 40); P.R(OUT, 735, 124, 2, 12); P.poly('#ffe08a', [728, 144, 732, 136, 741, 136, 745, 144]); for (let q = 0; q < 6; q++) { P.R(OUT, 698 + q * 9, 178 - q * 9, 13, 4); P.R('#e8b070', 699 + q * 9, 179 - q * 9, 11, 2); } P.R(OUT, 752, 170, 22, 3); P.R(OUT, 754, 156, 18, 14); P.R('#7ac0ec', 755, 157, 16, 12); P.R('#fff8ea', 757, 164, 6, 4); P.R(OUT, 760, 172, 4, 20);
    P.R(OUT, 688, 42, 96, 55); P.R('#bfe8ff', 690, 44, 92, 52); for (const x of [688, 734, 781]) P.R(OUT, x, 42, 3, 54); P.R('rgba(255,255,255,.5)', 700, 46, 8, 48); P.glow('#fff0a8', 736, 70, 70, 0.9); bricks(P, 722, 96, 28, 10, '#5a6488'); P.disc(OUT, 736, 74, 13); P.disc('#fff0a0', 736, 74, 12); P.disc('#ffffff', 733, 71, 6);
    P.poly(OUT, [680, 43, 736, 6, 792, 43]); P.poly('#d8404a', [685, 41, 736, 8, 787, 41]); P.poly('#ff8a80', [685, 41, 736, 8, 740, 12, 702, 41]); P.R(OUT, 733, 0, 7, 9); P.R('#ffe08a', 734, 1, 5, 7);
    /* the end of the pier: a crane, a net, a crab's hat stall */
    for (const x of [1032, 1072]) { P.R(OUT, x, 46, 8, 146); P.R('#f0b83c', x + 1, 46, 6, 145); P.R('#ffe9a0', x + 1, 46, 1, 145); } for (let y = 52; y < 186; y += 20) { P.ln('#c08a2c', 1040, y, 1071, y + 18, 2); P.ln('#c08a2c', 1071, y, 1040, y + 18, 2); } P.R(OUT, 930, 34, 196, 12); P.R('#f0b83c', 931, 35, 194, 10); P.R('#ffe9a0', 931, 35, 194, 2); for (let x = 936; x < 1120; x += 14) P.ln('#c08a2c', x, 44, x + 8, 37); P.R(OUT, 950, 46, 1, 34); bricks(P, 930, 100, 42, 20, '#3f8ad0');
  }
  function harbourLive(P, t, B) {
    /* water in the holes: x of column 212, 224, 235; it moves, and so does the light on the sea */
    for (const x0 of [80, 272, 448]) { for (let x = 0; x < 48; x += 4) { const y = 200 + Math.round(Math.sin(t / 15 + (x0 + x) / 9) * 2); P.R('#d8f4ff', x0 + x, y, 4, 2); P.R('#5ab8e8', x0 + x, y + 2, 4, 6); P.R('#2f74b8', x0 + x, y + 8, 4, 40); if (x % 16 === 0) P.R('#8ad4f8', x0 + x + 1, y + 12, 6, 1); } }
    for (let q = 0; q < 14; q++) { const k = (t + q * 29) % 120; if (k < 50) P.R('rgba(255,255,255,.7)', 70 + (q * 79) % 980, 154 + (q * 13) % 32, 6 + (k >> 3), 1); }
    /* the sail breathes */
    const k = B.reduced ? 0 : Math.sin(t / 30) * 5; for (let y = 0; y < 82; y += 2) { const b = Math.sin(y / 82 * Math.PI) * (8 + k); P.R(OUT, 333, 52 + y, 102 + b, 2); P.R((y >> 3) % 4 < 2 ? '#fff8ea' : '#ff8a7a', 335, 52 + y, 98 + b, 2); P.R('rgba(20,10,40,.12)', 335, 52 + y, 10, 2); } P.R(OUT, 333, 133, 103, 2); P.star('#f0b83c', 386 + k / 2, 92, 13); P.star('#ffe9a0', 386 + k / 2, 92, 8);
    P.poly('#d8404a', [387, 18, 412 + k, 23, 387, 29]);
    /* the beam of the lamp goes round */
    const c = Math.cos(t / 46), s = Math.abs(c); if (!B.lite) { P.g.save(); P.g.globalCompositeOperation = 'lighter'; P.g.globalAlpha = 0.10 + 0.14 * s; const d = c > 0 ? 1 : -1; P.poly('#fff0a8', [736, 68, 736 + d * 230 * s, 34, 736 + d * 230 * s, 112, 736, 80]); P.g.restore(); }
    /* a crab rides on the brick that the crane lifts, and waves with both hands */
    const q = Math.abs(near(B, 207 * 16 + 957)) < 110 ? Math.sin(t / 5) * 3 : 0, x = 957; P.g.save(); P.g.translate(0, -85); P.oval(OUT, x, 156, 10, 6); P.oval('#e8603c', x, 156, 9, 5); P.R(OUT, x - 5, 147, 3, 5); P.R(OUT, x + 3, 147, 3, 5); P.R('#ffffff', x - 4, 148, 1, 2); P.R('#ffffff', x + 4, 148, 1, 2); for (const m of [-1, 1]) { P.ln('#e8603c', x + m * 8, 154, x + m * 14, 147 + q * m, 2); P.disc(OUT, x + m * 15, 145 + q * m, 4); P.disc('#ff8a5c', x + m * 15, 145 + q * m, 3); P.R(OUT, x + m * 15, 141 + q * m, 1, 4); } P.g.restore();
  }
  function shipHull(P, w, h) {   /* the boat he runs over: deck, planks, portholes, and the water at its side */
    P.poly(OUT, [-10, -1, w + 12, -1, w + 2, h, 2, h]); P.poly('#b8643c', [-8, 0, w + 9, 0, w, h, 4, h]); P.R('#ffd8a0', -8, 0, w + 17, 2); P.R('#e8a868', -8, 2, w + 17, 4); P.R('#7a3c28', -6, 7, w + 13, 2); for (let y = 16; y < h; y += 8) P.R('rgba(60,20,20,.35)', -4, y, w + 8, 1); for (let x = 14; x < w - 6; x += 24) { P.disc(OUT, x, 18, 6); P.disc('#ffe08a', x, 18, 5); P.disc('#7ad0f4', x, 18, 3); P.R('#ffffff', x - 1, 16, 2, 1); } P.R('#ffffff', w / 2 - 25, 25, 50, 0);
    for (let x = -8; x < w + 10; x += 16) { P.R(OUT, x + 2, -4, 11, 4); P.R('#e8a868', x + 3, -3, 9, 3); P.R('#ffe0b0', x + 3, -3, 9, 1); }
    P.R('#5ab8e8', -8, 32, w + 18, h - 32); P.R('#d8f4ff', -8, 32, w + 18, 2); P.R('#2f74b8', -8, 40, w + 18, h - 40);
  }
  const pier = (P, w, h) => { P.R(OUT, -1, -1, w + 2, h + 1); for (let x = 0; x < w; x += 16) { const c = (x / 16) % 3 === 1 ? '#d89a5a' : '#c88848'; P.R(c, x, 0, 16, h); P.R(lit(c, 0.45), x, 0, 16, 2); P.R(lit(c, -0.35), x + 15, 2, 1, h - 2); P.R(lit(c, -0.35), x, h - 3, 16, 3); P.R(OUT, x + 3, 5, 2, 2); P.R(OUT, x + 11, 5, 2, 2); } };
  const crate4 = (c, s) => (P, w, h) => { slab(P, 0, 0, w, h, c); P.R(lit(c, -0.25), 4, h - 13, w - 8, 9); if (s) P.text(s, (w - s.length * 4 + 1) / 2, h - 11, '#fff8ea'); };
  const barrel = (P, w, h) => { for (let x = 0; x < w; x += 16) { P.round(OUT, x, -1, 16, h + 1); P.round('#c8703c', x + 1, 0, 14, h); P.R('#f0a868', x + 3, 0, 2, h); P.R('#8a94b0', x + 1, 3, 14, 2); P.R('#8a94b0', x + 1, h - 5, 14, 2); P.R('#ffd8a8', x + 1, 0, 14, 1); } };
  const dress14 = [
    { at: [108, 0, 158, 11], deco: true, m: [4, 0, 4, 0], paint: dinoPark, live: dinoLive },
    { at: [112, 11, 113, 11], m: [2, 5, 2, 0], paint: slabs(DINO) }, { at: [114, 10, 115, 11], m: [2, 5, 2, 0], paint: slabs(DINO) }, { at: [116, 9, 118, 11], m: [2, 5, 2, 0], paint: slabs(DINO) },
    { at: [119, 8, 127, 8], m: [2, 5, 2, 2], paint: slabs(DINO) }, { at: [130, 8, 138, 8], m: [2, 5, 2, 2], paint: slabs(DINO) }, { at: [139, 7, 140, 8], m: [2, 5, 2, 2], paint: slabs(DINO) }, { at: [141, 6, 142, 8], m: [2, 5, 2, 2], paint: slabs(DINO) },
    { at: [143, 5, 149, 7], m: [2, 6, 90, 14], paint: dinoHead, live: dinoFace },
    { at: [159, 0, 211, 11], deco: true, m: [6, 0, 6, 0], paint: station, live: trainLive },
    { at: [163, 10, 169, 11], m: [2, 5, 2, 0], paint(P, w, h) { slab(P, 0, 0, w, 22, '#f0b83c'); P.R(OUT, 2, 22, w - 4, 5); P.big('BRICKS', 38, 6, '#8a4a1c', 1, true); } },
    { at: [172, 8, 179, 8], m: [6, 5, 6, 0], paint(P, w, h) { P.round(OUT, -5, -1, w + 10, h + 2); P.round('#d8404a', -4, 0, w + 8, h); P.R('#ff9a8a', -2, 0, w + 4, 2); P.R('#8a2434', -4, h - 4, w + 8, 3); P.R('#ffe08a', -4, h - 6, w + 8, 1); for (let x = 4; x < w - 6; x += 16) { P.R(OUT, x - 1, -4, 11, 4); P.R('#d8404a', x, -3, 9, 3); P.R('#ff9a8a', x, -3, 9, 1); } } },
    { at: [182, 10, 182, 11], m: [2, 5, 2, 0], paint: slabs('#3f8ad0') }, { at: [188, 10, 188, 11], m: [2, 5, 2, 0], paint: slabs('#3f8ad0') },
    { at: [190, 6, 193, 6], m: [6, 5, 6, 0], paint: slabs('#d8404a') }, { at: [191, 10, 199, 11], m: [2, 2, 20, 0], paint: engine }, { at: [197, 9, 197, 9], m: [6, 4, 6, 1], paint: chimney },
    { at: [207, 0, 282, 14], deco: true, m: [4, 0, 4, 0], paint: harbour, live: harbourLive },
    { at: [215, 12, 223, 12], m: [1, 1, 1, 0], paint: pier }, { at: [238, 12, 257, 12], m: [1, 1, 1, 0], paint: pier }, { at: [227, 12, 234, 14], m: [12, 5, 14, 0], paint: shipHull },
    { at: [241, 10, 242, 11], m: [2, 5, 2, 0], paint: crate4('#a868c8', 'FISH') }, { at: [249, 6, 256, 6], m: [8, 4, 8, 0], paint(P, w, h) { P.R(OUT, -7, -1, w + 14, h + 1); P.R('#5a6488', -6, 0, w + 12, h - 1); P.R('#c8d0e8', -6, 0, w + 12, 2); P.R('#3a4060', -6, h - 5, w + 12, 4); for (let x = -2; x < w; x += 12) P.R('#8a94b8', x, 5, 7, 4); } },
    { at: [262, 11, 263, 11], m: [1, 1, 1, 0], paint: barrel }, { at: [266, 10, 267, 11], m: [2, 5, 2, 0], paint: crate4('#e8783c', 'HATS') }
  ];

  /* ======================= 1-6 THE BUNNY PHOTO STUDIO: everybody say cheese ======================= */
  const soft = (P, x, y, w, h, fl) => { const m = x + w / 2; P.R(OUT, m - 1, y + h, 4, 190 - y - h); P.R('#8a88a4', m, y + h, 2, 190 - y - h); P.ln(OUT, m + 1, 172, m - 14, 191, 2); P.ln(OUT, m + 1, 172, m + 16, 191, 2); P.glow('#fff0d8', m, y + h / 2, 84, 0.75); P.R(OUT, x - 2, y - 2, w + 4, h + 4); P.R('#3a3450', x - 1, y - 1, w + 2, h + 2); P.R('#fff2dc', x + 1, y + 1, w - 2, h - 2); P.R('#ffffff', x + 4, y + 4, w - 8, h - 8); P.R('#e8d8d0', x + w / 2, y + 1, 1, h - 2); P.R('#e8d8d0', x + 1, y + h / 2, w - 2, 1); };
  function setRoll(P, x, y, w, art) {   /* a big painted paper roll on two stands */
    for (const q of [x - 9, x + w + 5]) { P.R(OUT, q, y - 6, 5, 198 - y); P.R('#8a88a4', q + 1, y - 6, 3, 198 - y); } P.R('rgba(10,24,40,.3)', x + 3, y + 4, w, 188 - y); P.R(OUT, x - 1, y - 1, w + 2, 190 - y); P.clip(x, y, w, 188 - y, () => art(x, y, w, 188 - y)); P.R('rgba(255,255,255,.13)', x + 4, y, 9, 188 - y); P.R('rgba(10,10,40,.12)', x + w - 14, y, 14, 188 - y); P.R(OUT, x - 13, y - 10, w + 26, 11); P.R('#d8c0a8', x - 12, y - 9, w + 24, 9); P.R('#fff0dc', x - 12, y - 9, w + 24, 2); P.R('#a88a78', x - 12, y - 2, w + 24, 2);
  }
  function studioWall(P, w) {
    P.fadeV(0, -200, w, 392, ['#16323e', '#1f4a52', '#2c6668', '#3d807c', '#54988c'], 34); for (let y = -200, n = 0; y < 150; y += 12, n++) for (let x = (n % 2) * 14 - 28; x < w; x += 28) { P.R(lit('#3a7a78', ((x * 3 + n * 7) % 7 - 3) * 0.03).replace('#', '#'), x, y, 0, 0); P.R('rgba(255,255,255,.05)', x, y, 27, 1); P.R('rgba(6,20,40,.13)', x, y + 11, 28, 1); P.R('rgba(6,20,40,.13)', x + 27, y, 1, 12); }
    S.crown(P, w, -200, '#0e2430', '#7ab8a8');
    /* the lamps' rail, and what hangs high on the wall */
    for (const y of [-150, 6]) { P.R(OUT, 0, y, w, 9); P.R('#5a5878', 0, y + 1, w, 2); P.R('#5a5878', 0, y + 6, w, 2); for (let x = 0; x < w; x += 12) { P.ln('#5a5878', x, y + 2, x + 6, y + 6, 1); P.ln('#5a5878', x + 6, y + 6, x + 12, y + 2, 1); } P.R('#8a88a8', 0, y + 1, w, 1); }
    for (let x = 60, n = 0; x < w - 40; x += 150, n++) for (const y of [-141, 15]) { const c = ['#ff9ac0', '#8ae8d0', '#ffd98a'][(n + (y > 0 ? 1 : 0)) % 3]; P.R(OUT, x + 5, y, 4, 5); P.poly(OUT, [x, y + 4, x + 14, y + 4, x + 18, y + 18, x - 4, y + 18]); P.poly('#4a4868', [x + 1, y + 5, x + 13, y + 5, x + 16, y + 17, x - 2, y + 17]); P.R(c, x - 2, y + 15, 18, 3); P.glow(c, x + 7, y + 18, 30, 0.5); }
    for (let x = 30, n = 0; x < w - 90; x += 118, n++) { const y = -96 + (n % 3) * 18, c = ['#ff9ac0', '#8ae8d0', '#ffd98a', '#a8b8ff'][n % 4], a = 44 + (n % 2) * 20, b = 34; frame(P, x, y, a, b, '#f0e8f0', (X, Y) => { P.fadeV(X, Y, a, b, [lit(c, -0.2), lit(c, 0.3)], 4); P.oval('#ffffff', X + a / 2, Y + b, 13, 15); P.oval('#ffffff', X + a / 2, Y + b - 16, 9, 8); for (const q of [-6, 3]) { P.R('#ffffff', X + a / 2 + q, Y + 1, 4, b - 22); P.R('#ffb8cc', X + a / 2 + q + 1, Y + 3, 2, b - 25); } P.R(OUT, X + a / 2 - 4, Y + b - 17, 2, 2); P.R(OUT, X + a / 2 + 3, Y + b - 17, 2, 2); P.R('#ff8aa8', X + a / 2 - 1, Y + b - 14, 2, 1); }); }
    /* the sets: a sunset beach, a moon to sit on, a castle garden */
    setRoll(P, 70, 44, 150, (x, y, a, b) => { P.fadeV(x, y, a, b, ['#5a4aa8', '#d86a98', '#ffb070', '#ffe0a0'], 10); P.disc('#fff2c0', x + 98, y + 74, 17); P.R('#3a8ab8', x, y + 92, a, 60); P.R('#8ad0e0', x, y + 92, a, 1); for (let q = 0; q < 16; q++) P.R(q % 2 ? '#ffd8a0' : '#7ac8dc', x + (q * 37) % 140, y + 95 + (q * 7) % 20, 10, 1); P.R('#f0d098', x, y + 116, a, 40); P.R('#fff0c8', x, y + 116, a, 1); P.ln('#4a3040', x + 24, y + 126, x + 34, y + 52, 4); for (const [dx, dy] of [[-24, 4], [-16, -10], [6, -15], [24, -4], [22, 10]]) P.hang('#2f6a58', x + 34, y + 52, x + 34 + dx, y + 52 + dy, -4, 2, (X, Y) => P.R('#3f8a68', X - 2, Y, 5, 4)); });
    setRoll(P, 390, 40, 164, (x, y, a, b) => { P.fadeV(x, y, a, b, ['#1a1848', '#34307c', '#5a4aa0'], 8); S.stars(P, x, y, a, 100, 40, 4); P.disc('#ffe9b0', x + 84, y + 72, 44); P.disc('#2c2a70', x + 104, y + 58, 38); P.disc('#e8c878', x + 58, y + 92, 5); P.disc('#e8c878', x + 72, y + 106, 3); for (const [q, z] of [[20, 118], [60, 126], [110, 120], [150, 126]]) S.cloud(P, x + q, y + z, 26, ['#7a6cc0', '#a898e0', '#d8ccff'], q); });
    setRoll(P, 730, 44, 150, (x, y, a, b) => { P.fadeV(x, y, a, b, ['#5ab0e8', '#b8e4f8', '#fff0d8'], 8); S.ridge(P, w, y + 88, [[8, 5, 0], [4, 9, 1]], '#8ac888', y + 150, { rim: '#c8f0b0' }); for (const [q, hh] of [[56, 60], [74, 78], [94, 56]]) { P.R('#f0c8d8', x + q, y + 100 - hh * 0.7, 14, hh * 0.7); P.R('#ffffff', x + q, y + 100 - hh * 0.7, 2, hh * 0.7); P.poly('#d8587a', [x + q - 3, y + 101 - hh * 0.7, x + q + 7, y + 84 - hh * 0.7, x + q + 17, y + 101 - hh * 0.7]); P.R('#7a5a98', x + q + 5, y + 108 - hh * 0.6, 4, 7); } P.R('#5cb04a', x, y + 104, a, 50); P.R('#a8e07a', x, y + 104, a, 1); S.flowers(P, x + 6, y + 122, 138, ['#ff7a9a', '#ffd35c', '#ffffff'], 9); });
    soft(P, 246, 74, 44, 38); soft(P, 588, 66, 38, 48); soft(P, 908, 78, 46, 36);
    /* a camera on its three legs; the mirror with its bulbs; prints drying on a line; the umbrella */
    P.ln(OUT, 334, 134, 318, 191, 3); P.ln(OUT, 334, 134, 350, 191, 3); P.ln(OUT, 334, 134, 334, 191, 3); P.ln('#8a88a4', 334, 134, 318, 191, 1); P.R(OUT, 316, 110, 36, 25); P.R('#4a4868', 317, 111, 34, 23); P.R('#8a88a8', 317, 111, 34, 2); P.R(OUT, 324, 104, 14, 7); P.R('#6a6888', 325, 105, 12, 6); P.disc(OUT, 331, 122, 10); P.disc('#2a2848', 331, 122, 8); P.disc('#5a9ac8', 331, 122, 5); P.R('#ffffff', 328, 118, 3, 2); P.R('#ff5a6a', 345, 114, 3, 3);
    P.R(OUT, 648, 82, 56, 60); P.R('#d8a868', 649, 83, 54, 58); P.fadeV(654, 88, 44, 48, ['#8ad0d8', '#d8f4f0'], 5); P.poly('rgba(255,255,255,.4)', [658, 134, 668, 134, 690, 88, 680, 88]); for (let q = 0; q < 6; q++) for (const x of [651, 700]) { P.glow('#ffe8b0', x + 1, 88 + q * 9, 9, 0.6); P.disc('#fff6d8', x + 1, 88 + q * 9, 2); } P.R(OUT, 640, 142, 74, 8); P.R('#e8b8c8', 641, 143, 72, 6); P.R('#fff0f4', 641, 143, 72, 1); P.R(OUT, 646, 149, 6, 43); P.R('#c890a8', 647, 149, 4, 43); P.R(OUT, 702, 149, 6, 43); P.R('#c890a8', 703, 149, 4, 43); P.R('#d8587a', 660, 135, 5, 8); P.R('#ffd35c', 670, 137, 9, 6); P.R('#4a9ac8', 686, 134, 4, 9);
    P.hang('#e8e0f0', 226, 40, 380, 40, 12, 24, (x, y, k) => { P.R('#d8a848', x - 1, y - 2, 3, 5); P.R(OUT, x - 8, y + 2, 17, 20); P.R('#fffaf4', x - 7, y + 3, 15, 18); P.R(['#8ac8e8', '#ffb8cc', '#ffe08a', '#a8e0b8'][k % 4], x - 5, y + 5, 11, 11); P.disc('#ffffff', x, y + 12, 3); P.R('#ffffff', x - 3, y + 6, 2, 5); P.R('#ffffff', x + 1, y + 6, 2, 5); });
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(24,70,84,.30)'; P.g.fillRect(0, -200, w, 400); P.g.restore(); P.R('#244e58', 0, 186, w, 6); P.R('#5a9a90', 0, 186, w, 1);
  }
  const studioG = tiles.wood({ wood: '#6a5474', top: '#f0d0d8', brick: '#d8587a' });
  function boothArt(P) {   /* the photo booth, 7 blocks wide, 4 high: the last two blocks are its curtain */
    P.R('#a83a5c', 0, 0, 112, 64); P.R(OUT, 0, 0, 112, 1); P.R('#ffd98a', 0, 1, 112, 6); P.R('#fff4c0', 0, 1, 112, 1); P.R('#b8842c', 0, 6, 112, 2); for (let x = 4; x < 112; x += 9) { P.R('#fff8dc', x, 3, 2, 2); } P.R('#7a2444', 0, 60, 112, 4);
    P.R(OUT, 6, 12, 68, 15); P.R('#fff4e0', 7, 13, 66, 13); P.big('PHOTOS', 21, 16, '#d8404a'); P.star('#ffb03c', 14, 19, 3); P.star('#ffb03c', 66, 19, 3);
    for (const x of [8, 32, 56]) { P.R(OUT, x, 32, 18, 24); P.R('#fffaf4', x + 1, 33, 16, 22); P.R(['#8ac8e8', '#ffe08a', '#a8e0b8'][x % 3], x + 3, 35, 12, 12); P.disc('#ffffff', x + 9, 43, 4); P.R('#ffffff', x + 6, 35, 2, 6); P.R('#ffffff', x + 10, 35, 2, 6); P.R(OUT, x + 7, 42, 1, 1); P.R(OUT, x + 11, 42, 1, 1); }
    P.R(OUT, 79, 8, 1, 56); for (let x = 80; x < 112; x++) { const f = Math.sin(x * 0.7) * 0.5 + 0.5; P.R(mix('#5a1c3c', '#d8587a', f), x, 8, 1, 52); } P.R('#ffd98a', 80, 44, 32, 2);
  }
  const cellArt = (P, tx, ty, x0, y0, art) => P.clip(0, 0, 16, 16, () => { P.g.save(); P.g.translate(-(tx - x0) * 16, -(ty - y0) * 16); art(P); P.g.restore(); });
  function studio(P, t, tx, ty, i) {
    if (t === 7) { P.R(OUT, i.l ? 0 : -1, 0, 17, 9); P.R('#e8e4f4', 0, 1, 16, 2); P.R('#ffffff', 0, 1, 16, 1); P.R('#a8a4c4', 0, 6, 16, 2); P.ln('#c8c4e0', 1, 3, 7, 6, 1); P.ln('#c8c4e0', 8, 6, 14, 3, 1); if (i.l) P.R(OUT, 0, 0, 1, 9); if (i.r) P.R(OUT, 15, 0, 1, 9); if (i.l || i.r) { const x = i.l ? 3 : 7; P.poly(OUT, [x, 9, x + 6, 9, x + 8, 16, x - 2, 16]); P.R('#5a5878', x, 9, 6, 5); P.R('#ffe9a8', x - 1, 14, 8, 2); } return; }
    if (t === 1 && i.real && tx >= 115 && tx <= 121 && ty >= 8 && ty <= 11) return void cellArt(P, tx, ty, 115, 8, boothArt);
    studioG(P, t, tx, ty, i);
  }
  const dress16 = [{ at: [113, 10, 114, 11], m: [1, 0, 1, 0], paint(P, w, h) { P.R(OUT, -1, 0, 34, 32); P.R('#4a8a94', 0, 1, 32, 30); P.R('#a8e4e0', 0, 1, 32, 2); P.R('#2f6470', 0, 26, 32, 5); for (const x of [2, 26]) { P.R('#c8c4e0', x, 1, 4, 30); P.R('#ffffff', x, 1, 1, 30); } P.R(OUT, 10, 9, 12, 5); P.R('#ffd98a', 11, 10, 10, 3); P.text('PROPS', 7, 18, '#e8fffa'); } }];
  function darkroom(P, w, h) {   /* under the studio: the red room where the pictures appear */
    P.fadeV(0, 0, w, h, ['#4a1c38', '#381632', '#26122e', '#1a1030'], 18); for (let y = 0, n = 0; y < h; y += 14, n++) for (let x = -(n % 2) * 14; x < w; x += 28) { P.R('rgba(255,140,150,.05)', x, y, 27, 1); P.R('rgba(10,0,20,.25)', x, y + 13, 28, 1); P.R('rgba(10,0,20,.25)', x + 27, y, 1, 14); }
    const room = (x, y) => { P.glow('#ff3a4a', x + 90, y + 30, 120, 0.5); P.R(OUT, x - 2, y - 2, 184, 94); P.fadeV(x, y, 180, 90, ['#5a1428', '#8a2434', '#a83040'], 5); P.R(OUT, x + 88, y, 2, 12); P.poly('#ff5a5a', [x + 78, y + 20, x + 100, y + 20, x + 94, y + 11, x + 84, y + 11]); P.hang('#ffb0a8', x + 4, y + 24, x + 176, y + 24, 8, 26, (X, Y, k) => { P.R('#3a0c1c', X - 8, Y + 2, 16, 19); P.R('#ffc8c0', X - 7, Y + 3, 14, 17); P.R('#a83040', X - 5, Y + 5, 10, 11); P.disc('#ffc8c0', X, Y + 12, 3); P.R('#ffc8c0', X - 3, Y + 6, 2, 4); P.R('#ffc8c0', X + 1, Y + 6, 2, 4); }); P.R('#3a0c1c', x, y + 66, 180, 24); P.R('#d8504a', x, y + 66, 180, 2); for (const q of [14, 62, 110]) { P.R('#2a0816', x + q, y + 58, 36, 9); P.R('#ff8a7a', x + q + 2, y + 59, 32, 3); } P.oval('#f0b0a8', x + 162, y + 58, 7, 9); P.disc('#f0b0a8', x + 162, y + 46, 5); P.R('#f0b0a8', x + 159, y + 34, 2, 9); P.R('#f0b0a8', x + 163, y + 34, 2, 9); P.R('#3a0c1c', x + 160, y + 45, 1, 1); P.R('#3a0c1c', x + 164, y + 45, 1, 1); };
    room(30, 30); room(290, 170); room(60, 300);
    for (const [x, y, c] of [[260, 40, 0], [262, 80, 1], [60, 180, 2], [140, 190, 0], [440, 40, 1], [420, 320, 2]]) { P.R(OUT, x, y, 34, 26); P.R(['#6a5a3a', '#4a3a5a', '#5a3a4a'][c], x + 1, y + 1, 32, 24); P.R('rgba(255,220,200,.3)', x + 1, y + 1, 32, 1); P.R(OUT, x + 12, y + 9, 10, 4); P.R('#d8b080', x + 13, y + 10, 8, 2); }
  }

  /* ======================= 1-7 CHENOA'S ART ROOM: colours everywhere ======================= */
  const PAINT = ['#ff5a8a', '#ffb83c', '#3fb8d0', '#6ac85a', '#a868e0', '#ff7a4a'];
  const splat = (P, x, y, r, c, sd) => { const q = rnd(sd); P.disc(c, x, y, r); for (let i = 0; i < 9; i++) { const a = q(Math.PI * 2), d = r * (1 + q(0.8)), z = r * (0.12 + q(0.26)); P.disc(c, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.9, Math.max(1, z)); if (i % 2) P.ln(c, x, y, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.9, Math.max(1, z * 0.8)); } for (let i = 0; i < 3; i++) { const X = x - r * 0.6 + i * r * 0.6, l = r * (0.8 + q(1.6)); P.R(c, X, y, 2, l + r * 0.6); P.disc(c, X + 1, y + l + r * 0.6, 1); } P.R(lit(c, 0.45), x - r * 0.4, y - r * 0.5, r * 0.4, 1); };
  function easel(P, x, y, w, h, art) { P.ln(OUT, x + w / 2, y - 12, x - 6, 191, 3); P.ln(OUT, x + w / 2, y - 12, x + w + 6, 191, 3); P.ln('#b07848', x + w / 2, y - 12, x - 6, 191, 1); P.ln('#b07848', x + w / 2, y - 12, x + w + 6, 191, 1); P.R(OUT, x - 6, y + h + 1, w + 12, 5); P.R('#c88a58', x - 5, y + h + 2, w + 10, 3); P.R(OUT, x - 2, y - 2, w + 4, h + 4); P.R('#fff8ec', x - 1, y - 1, w + 2, h + 2); P.clip(x + 1, y + 1, w - 2, h - 2, () => art(x + 1, y + 1, w - 2, h - 2)); }
  const ART = [
    (P, x, y, a, b) => { P.fadeV(x, y, a, b, ['#5a6ae0', '#ff8ab0', '#ffd98a'], 5); P.disc('#fff4c8', x + a * 0.6, y + b * 0.55, b * 0.2); P.R('#4a3a90', x, y + b * 0.75, a, b); },
    (P, x, y, a, b) => { P.R('#3fb8d0', x, y, a, b); for (const [q, z, c] of [[0.3, 0.4, '#ffb83c'], [0.7, 0.62, '#ff5a8a']]) { P.oval(c, x + a * q, y + b * z, 6, 4); P.poly(c, [x + a * q - 5, y + b * z, x + a * q - 11, y + b * z - 4, x + a * q - 11, y + b * z + 4]); P.R('#1b1220', x + a * q + 3, y + b * z - 1, 1, 1); } P.R('#8ae8f0', x + 3, y + 3, 8, 1); P.R('#ffe0a0', x, y + b - 3, a, 3); },
    (P, x, y, a, b) => { P.R('#ffe9b0', x, y, a, b); for (let i = 0; i < 5; i++) { const X = x + 5 + i * (a - 8) / 4.4, c = PAINT[i]; P.R('#4aa85c', X, y + b * 0.5, 1, b * 0.5); for (const [p, q] of [[-2, 0], [2, 0], [0, -2], [0, 2]]) P.disc(c, X + p, y + b * 0.45 + q, 2); P.R('#ffffff', X, y + b * 0.45, 1, 1); } },
    (P, x, y, a, b) => { P.R('#2a2460', x, y, a, b); S.stars(P, x, y, a, b, 14, 5); P.disc('#ffb83c', x + a * 0.35, y + b * 0.5, b * 0.24); P.R('#ffe9b0', x + a * 0.35 - b * 0.36, y + b * 0.5, b * 0.72, 1); },
    (P, x, y, a, b) => { P.R('#ffffff', x, y, a, b); for (let i = 0; i < 6; i++) splat(P, x + 6 + (i * 13) % Math.max(8, a - 8), y + 4 + (i * 7) % Math.max(4, b - 6), 2 + i % 3, PAINT[i], i + 2); },
    (P, x, y, a, b) => { P.R('#8ad8ff', x, y, a, b); S.peak(P, x + a * 0.35, y + b, a * 0.7, b * 0.75, '#a868e0', { snow: '#ffffff', n: 3 }); S.peak(P, x + a * 0.75, y + b, a * 0.6, b * 0.55, '#ff7a9a', { snow: '#ffffff', n: 6 }); }
  ];
  function artWall(P, w) {
    P.fadeV(0, -200, w, 392, ['#2c2456', '#41347a', '#5a4a96', '#7564ac', '#8d7cbc'], 34); for (let x = 0; x < w; x += 60) { P.R('rgba(255,255,255,.05)', x, -200, 30, 392); }
    S.crown(P, w, -200, '#1e1840', '#c8b0e8');
    for (const [x, y, r, c] of [[214, 40, 13, 0], [250, 66, 8, 1], [196, 78, 6, 2], [498, 36, 15, 3], [532, 64, 7, 4], [836, 50, 14, 5], [870, 30, 8, 2], [120, -110, 20, 1], [400, -90, 24, 2], [470, -130, 12, 0], [700, -110, 22, 4], [760, -80, 10, 3], [920, -120, 18, 5]]) { P.g.save(); P.g.globalAlpha = 0.72; splat(P, x, y, r, PAINT[c], x); P.g.restore(); }
    wallHigh(P, w, 45, PAINT, ['box', 'jug', 'cup', 'jug', 'plant', 'bear', 'ball']);
    /* the great north window */
    const win = (x) => { P.glow('#d8f0ff', x + 70, 70, 130, 0.35); P.R(OUT, x - 6, 14, 152, 112); P.R('#f0e4f8', x - 5, 15, 150, 110); P.R('#a890c8', x - 1, 19, 142, 102); P.hole(x, 20, 140, 100); for (const q of [34, 69, 104]) { P.R('#f0e4f8', x + q, 20, 3, 100); P.R('#a890c8', x + q + 2, 20, 1, 100); } for (const q of [32, 65]) P.R('#f0e4f8', x, 20 + q, 140, 3); P.poly('rgba(255,255,255,.18)', [x + 10, 120, x + 30, 120, x + 70, 20, x + 50, 20]); P.R(OUT, x - 10, 124, 160, 7); P.R('#e8d8f4', x - 9, 125, 158, 5); P.R('#ffffff', x - 9, 125, 158, 1); for (let q = 0; q < 6; q++) { const X = x + 6 + q * 25, c = PAINT[q]; P.R(OUT, X - 1, 111, 13, 14); P.R('#d8d4e8', X, 112, 11, 12); P.R('#ffffff', X, 112, 2, 12); P.R(c, X, 112, 11, 4); P.R(c, X + 3, 116, 2, 3 + q % 3 * 2); if (q % 2) { P.ln('#c88a58', X + 5, 112, X + 9, 98, 1); P.R(c, X + 8, 95, 3, 4); } } }; win(30); win(600);
    easel(P, 224, 92, 58, 44, (x, y, a, b) => ART[0](P, x, y, a, b)); easel(P, 316, 100, 44, 52, (x, y, a, b) => ART[2](P, x, y, a, b)); easel(P, 790, 90, 56, 46, (x, y, a, b) => ART[5](P, x, y, a, b));
    /* the shelves of paint, the clay pots, the sink */
    P.R(OUT, 394, 60, 90, 132); P.R('#6a4a7a', 395, 61, 88, 131); P.R('#a88ac0', 395, 61, 88, 1); for (let y = 0; y < 5; y++) { P.R('#352450', 399, 65 + y * 25, 80, 20); for (let q = 0; q < 6; q++) { const c = PAINT[(q + y * 2) % 6], X = 402 + q * 13; if ((q + y) % 4 === 3) { P.oval('#d8a080', X + 5, 78 + y * 25, 5, 6); P.R('#d8a080', X + 3, 70 + y * 25, 5, 3); } else { P.R('#e8e4f4', X, 72 + y * 25, 10, 13); P.R(c, X, 72 + y * 25, 10, 5); P.R(c, X + 2, 77 + y * 25, 2, 4); P.R('#ffffff', X, 72 + y * 25, 1, 13); } } P.R('#a88ac0', 397, 85 + y * 25, 84, 3); P.R('#d8c0f0', 397, 85 + y * 25, 84, 1); }
    frame(P, 520, 86, 44, 34, '#ffd98a', (x, y, a, b) => ART[3](P, x, y, a, b)); frame(P, 884, 78, 50, 38, '#ffffff', (x, y, a, b) => ART[1](P, x, y, a, b)); frame(P, 964, 44, 34, 44, '#ff9ab8', (x, y, a, b) => { P.R('#ffe0e8', x, y, a, b); face(P, x + 11, y + 20, '#c8906a', '#2a1a18', '#ff7a4a'); face(P, x + 23, y + 24, '#c8906a', '#2a1a18', '#d8465a'); P.disc('#ff5a8a', x + 15, y + 8, 2); P.disc('#ff5a8a', x + 19, y + 8, 2); P.poly('#ff5a8a', [x + 13, y + 9, x + 21, y + 9, x + 17, y + 13]); });
    P.R(OUT, 512, 142, 62, 50); P.R('#7a689a', 513, 143, 60, 49); P.R('#e8d8f4', 511, 140, 64, 5); P.R('#ffffff', 511, 140, 64, 1); P.R('#5a4a80', 542, 146, 1, 46); for (const [x, c] of [[518, 2], [532, 0], [558, 1]]) { P.R(OUT, x, 128, 10, 13); P.R('#c8e8f0', x + 1, 129, 8, 11); P.R(PAINT[c], x + 1, 133, 8, 7); P.ln('#c88a58', x + 4, 131, x + 6, 118, 1); P.ln('#c88a58', x + 6, 131, x + 1, 120, 1); }
    S.bunting(P, 226, 20, 392, 20, 14, PAINT); S.bunting(P, 760, 18, 960, 18, 16, PAINT);
    P.R('#4a3c7c', 0, 176, w, 16); P.R('#a894d0', 0, 176, w, 2); P.R('#2f2658', 0, 178, w, 1);
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(86,70,150,.30)'; P.g.fillRect(0, -200, w, 400); P.g.restore();
  }
  const artG = tiles.stone({ stone: '#5e5486', top: '#e4daf2', brick: '#d8587a', shelf: '#c88a58', legs: '#8a5a3a' });
  function pelicanArt(P) {   /* the painting that is a door: the river, and a pelican that seems to look at you */
    P.R('#d8a848', 0, 0, 32, 48); P.R('#fff0b0', 0, 0, 32, 1); P.R('#fff0b0', 0, 0, 1, 48); P.R('#8a5a1c', 0, 47, 32, 1); P.R('#8a5a1c', 31, 0, 1, 48); P.R(OUT, 3, 3, 26, 42); P.fadeV(4, 4, 24, 40, ['#ff9a6a', '#ffd08a', '#8ac8d8', '#4a90b8'], 8); P.disc('#fff4c8', 20, 13, 4); P.R('#e8f8ff', 4, 26, 24, 1); P.oval('#ffffff', 13, 31, 7, 4); P.R('#ffffff', 16, 21, 3, 9); P.disc('#ffffff', 18, 21, 3); P.poly('#ffb03c', [20, 20, 28, 23, 20, 25]); P.R(OUT, 18, 20, 1, 1); P.star('#ffffff', 9, 12, 1);
  }
  function art(P, t, tx, ty, i) {
    if (t === 1 && i.real && tx >= 115 && tx <= 116 && ty >= 8 && ty <= 10) return void cellArt(P, tx, ty, 115, 8, pelicanArt);
    artG(P, t, tx, ty, i); if (t !== 1 || !i.real) return; const h = i.h;
    if (i.u && h % 3 !== 1) { const c = PAINT[h % 6], x = h % 9; P.R(c, x, 0, 6, 2); P.R(lit(c, 0.4), x + 1, 0, 3, 1); P.R(c, x + 1, 2, 3, 1 + h % 3); if (h % 2) { P.R(c, x + 2, 4, 2, 6 + h % 5); P.R(lit(c, 0.35), x + 2, 5, 1, 4); P.R(c, x + 1, 10 + h % 5, 3, 2); } } else if (h % 7 === 2) { const c = PAINT[(h >> 1) % 6]; P.R(c, 4 + h % 6, 5, 4, 3); P.R(c, 3 + h % 6, 6, 6, 1); P.R(c, 11, 11, 1, 1); }
  }
  /* a canvas on two wires: land on it, bump it from below */
  const canvasOn = (a, b, c, e, k) => ({ at: [a, b, c, e], m: [2, 120, 2, 4], paint(P, w, h) { for (const x of [5, w - 6]) { P.R('rgba(240,232,255,.5)', x, -120, 1, 120); P.R('#ffd98a', x - 1, -4, 3, 4); } P.R(OUT, -2, 0, w + 4, h + 3); P.R('#c88a58', -1, 1, w + 2, h + 1); P.R('#ffe0b0', -1, 1, w + 2, 2); P.R('#8a5a3a', -1, h, w + 2, 2); P.R('#fffaf0', 2, 4, w - 4, h - 5); P.clip(3, 5, w - 6, h - 7, () => ART[k % 6](P, 3, 5, w - 6, h - 7)); P.R('rgba(255,255,255,.3)', 4, 5, 10, 1); } });
  const later = (list, from, n) => list.map((d) => (d.at[0] >= from ? Object.assign({}, d, { at: [d.at[0] + n, d.at[1], d.at[2] + n, d.at[3]] }) : d));   /* (2026-12-25: 1-7 and 1-8 got a new part before their old ending: what stood there moves along) */
  const dress17 = [
    ...[[6, 9, 8, 9], [10, 7, 12, 7], [56, 9, 58, 9], [60, 6, 62, 6], [83, 9, 85, 9], [87, 7, 89, 7], [91, 5, 94, 5], [170, 9, 171, 9], [174, 7, 175, 7], [178, 5, 179, 5]].map(([a, b, c, e], k) => canvasOn(a, b, c, e, k)),
    ...[[67, 11, 68, 11], [139, 11, 141, 11]].map(([a, b, c, e]) => ({ at: [a, b, c, e], m: [1, 0, 1, 14], paint(P, w, h) { P.R(OUT, -1, 0, w + 2, 29); P.R('#c8a0e8', 0, 1, w, 27); P.R('#f4e4ff', 0, 1, w, 2); P.R('#8a68b0', 0, 24, w, 4); P.R('#ffffff', 2, 5, w - 4, 9); for (let q = 0; q < w - 8; q += 6) P.R(PAINT[(q / 6) % 6], 4 + q, 7, 5, 5); } })),
    { at: [38, 10, 39, 11], m: [2, 0, 0, 0], paint(P, w, h) { P.R(OUT, -2, 0, 34, 32); P.R('#d8ccec', -1, 1, 33, 30); P.R('#ffffff', -1, 1, 33, 3); P.R('#a898c4', -1, 6, 33, 1); P.R('#b8a8d0', 4, 10, 24, 17); P.R('#ece4f8', 5, 11, 22, 15); P.R('#8a78ac', -1, 28, 33, 3); } },
    { at: [40, 9, 42, 11], m: [0, 0, 2, 0], paint(P, w, h) { P.R(OUT, 0, 0, 50, 48); P.R('#e4daf4', 0, 1, 49, 46); P.R('#ffffff', 0, 1, 49, 3); P.R('#a898c4', 0, 6, 49, 1); P.R('#b8a8d0', 5, 11, 39, 29); P.R('#f4ecfc', 6, 12, 37, 27); P.disc('#ffd98a', 24, 25, 9); P.disc('#fff4c8', 22, 23, 5); P.star('#c8842c', 24, 25, 4); P.R('#8a78ac', 0, 43, 49, 4); } },
    { at: [113, 9, 114, 10], m: [1, 0, 1, 0], paint(P, w, h) { P.R(OUT, -1, 0, 34, 32); P.R('#c88a58', 0, 1, 32, 30); P.R('#ffe0b0', 0, 1, 32, 2); for (const y of [10, 20]) P.R('#8a5a3a', 0, y, 32, 1); for (const x of [1, 27]) { P.R('#a86c42', x, 1, 4, 30); P.R('#ffd09a', x, 1, 1, 30); } splat(P, 16, 15, 4, '#ff5a8a', 4); } }
  ];
  function clayRoom(P, w, h) {   /* under the art room: a kiln, tubes of paint in the rock */
    P.fadeV(0, 0, w, h, ['#4c4478', '#382f66', '#271f50', '#1a163c'], 18); const r = rnd(41); for (let i = 0; i < 70; i++) { const x = r(w), y = r(h), k = 4 + r(8); P.oval('#1c1740', x, y + 1, k + 1, k * 0.65 + 1); P.oval(['#5e5490', '#50467e', '#6a5e9c'][i % 3], x, y, k, k * 0.65); P.R('rgba(255,255,255,.16)', x - k / 2, y - k * 0.35, k * 0.6, 1); }
    PAINT.forEach((c, n) => { let x = 30 + n * 86, y = 0; for (let q = 0; q < 34; q++) { const a = x + r(-6, 6), b = y + 6 + r(7); P.ln(lit(c, -0.35), x, y, a, b, 6); P.ln(c, x, y, a, b, 4); P.ln(lit(c, 0.4), x - 1, y, a - 1, b, 1); x = a; y = b; if (q > 6 + n * 4) break; } P.oval(lit(c, -0.35), x, y + 6, 26, 9); P.oval(c, x, y + 5, 24, 7); P.oval(lit(c, 0.4), x - 8, y + 3, 8, 2); });
    const kx = 330, ky = 180; P.glow('#ff8a3a', kx + 44, ky + 50, 100, 0.7); P.R(OUT, kx - 2, ky + 20, 92, 64); P.oval(OUT, kx + 44, ky + 24, 46, 34); P.R('#a85a48', kx, ky + 22, 88, 60); P.oval('#a85a48', kx + 44, ky + 24, 44, 32); for (let y = ky; y < ky + 82; y += 7) P.R('rgba(60,16,30,.4)', kx + 4, y, 80, 1); P.oval('#2a0c18', kx + 44, ky + 58, 24, 22); P.R('#2a0c18', kx + 20, ky + 58, 48, 24); P.oval('#ff7a2c', kx + 44, ky + 70, 18, 12); P.oval('#ffd06a', kx + 44, ky + 74, 11, 8); P.R('#6a3a30', kx - 4, ky + 82, 98, 5);
    for (const [x, y] of [[90, 260], [118, 262], [146, 258]]) { P.oval(OUT, x, y, 12, 14); P.oval('#c8785a', x, y, 11, 13); P.R(OUT, x - 6, y - 18, 12, 6); P.R('#e89a78', x - 5, y - 17, 10, 5); P.R('#ffe0b0', x - 9, y - 2, 18, 2); P.R('#3fb8d0', x - 10, y + 3, 20, 2); } P.R('#8a6a9a', 72, 273, 94, 4); P.R('#c8a8d8', 72, 273, 94, 1);
  }

  /* ======================= 1-8 THE AVENUE AT DINNERTIME: neon, patios and strings of lights ======================= */
  function duskSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#0b0a2c'], [0.55, '#191650'], [0.78, '#3a2a7c'], [0.9, '#7a3f94'], [1, '#d86a8a']], 44); S.stars(P, 0, -400, w, 500, 190, 14); S.moon(P, Math.round(w * 0.2), 50, 12, '#fff0c8');
    for (const [y, c] of [[100, 'rgba(240,130,170,.16)'], [122, 'rgba(255,160,150,.18)']]) S.streaks(P, w, y, 14, c, 9, y);
  }
  function aveFar(P, w) { S.skyline(P, w, 176, 40, 118, '#33286e', { lit: '#ffd98a', how: 0.3, rim: '#5a489c', seed: 21 }); S.skyline(P, w, 184, 24, 74, '#2a2160', { lit: '#ffc070', how: 0.36, rim: '#4a3a88', seed: 5 }); }
  function neon(P, x, y, s, c, o) { o = o || {}; const k = 6, w = s.length * k + 9; P.glow(c, x + w / 2, y + 8, w * 0.85, 0.75, 26); P.R(OUT, x - 1, y - 1, w + 2, 17); P.R('#1c1440', x, y, w, 15); P.R(c, x, y, w, 1); P.R(c, x, y + 14, w, 1); P.R(c, x, y, 1, 15); P.R(c, x + w - 1, y, 1, 15); P.big(s, x + 5, y + 4, lit(c, 0.55)); return w; }
  function shop(P, x, w, h, c, o) {   /* a brick house on the avenue: flats above, a shop below */
    const t = 176 - h; P.R(OUT, x - 1, t - 1, w + 2, h + 1); P.R(c, x, t, w, h); for (let y = t + 4, n = 0; y < 128; y += 5, n++) { P.R(lit(c, -0.16), x, y, w, 1); for (let q = (n % 2) * 6 + 3; q < w; q += 12) P.R(lit(c, -0.16), x + q, y + 1, 1, 4); } P.R(lit(c, 0.22), x, t, 2, h); P.R(lit(c, -0.3), x + w - 3, t, 3, h);
    P.R(OUT, x - 4, t - 6, w + 8, 8); P.R(lit(c, 0.3), x - 3, t - 5, w + 6, 6); P.R(lit(c, 0.6), x - 3, t - 5, w + 6, 1); for (let q = 0; q < w; q += 8) P.R(lit(c, -0.35), x + q, t + 1, 4, 3);
    const n = Math.round(w / 32); for (let y = t + 13; y < 104; y += 32) for (let k = 0; k < n; k++) { const X = Math.round(x + w * (k + 0.5) / n) - 8, on = (k * 5 + y + x) % 7 < 5; S.pane(P, X, y, 16, 19, { lit: on, dim: true, frame: lit(c, 0.35), curtain: on ? '#e88a5a' : null, glass: ['#22285e', '#3a4a8c'], box: o.bed && k % 2 ? o.bed : null }); if (on) P.glow('#ffb45c', X + 8, y + 10, 24, 0.3); }
    /* the shop window, its door and awning */
    P.R(OUT, x + 3, 132, w - 6, 44); P.R(lit(o.a, -0.45), x + 4, 133, w - 8, 43); P.fadeV(x + 8, 136, w - 40, 32, ['#ffb45c', '#ffe4a0'], 5); P.R(lit(o.a, -0.2), x + 8, 168, w - 40, 3); for (let q = 0; q < w - 40; q += 22) P.R(lit(o.a, -0.45), x + 8 + q, 136, 2, 32); P.glow('#ffb45c', x + w / 2 - 12, 152, w * 0.7, 0.5, 40); if (o.in) P.clip(x + 8, 136, w - 40, 32, () => o.in(x + 8, 168, w - 40));
    P.R(OUT, x + w - 28, 136, 21, 40); P.R(o.a, x + w - 27, 137, 19, 39); P.R('#ffe4a0', x + w - 24, 141, 13, 18); P.R('#ffd98a', x + w - 12, 160, 2, 4);
    for (let q = 0; q < w; q += 8) { const e = (q / 8) % 2 ? '#fff0dc' : o.a; P.R(e, x + q, 122, Math.min(8, w - q), 11); P.R(lit(e, -0.18), x + q, 129, Math.min(8, w - q), 4); P.oval(lit(e, -0.18), x + q + 4, 133, 4, 3); } P.R(OUT, x, 121, w, 1); P.R(lit(o.a, 0.4), x, 122, w, 1);
    if (o.sign) { const sw = o.sign.length * 6 + 9; neon(P, Math.round(x + (w - sw) / 2), 104, o.sign, o.n); }
  }
  function aveMain(P, w) {
    const plates = (x, y, w1) => { for (let q = 6; q < w1 - 10; q += 26) { P.R('#8a4a3a', x + q, y - 10, 14, 2); P.R('#8a4a3a', x + q + 6, y - 8, 2, 8); P.disc('#c8906a', x + q + 1, y - 15, 3); P.R('#4a6ab8', x + q - 2, y - 12, 7, 7); P.disc('#c8906a', x + q + 14, y - 15, 3); P.R('#c8465a', x + q + 11, y - 12, 7, 7); } }, shelvesIn = (x, y, w1) => { for (const b of [10, 20, 30]) { books(P, x + 2, y - b + 8, w1 - 6, 7, x + b); P.R('#8a5a3a', x, y - b + 8, w1, 2); } }, cakes = (x, y, w1) => { for (let q = 4; q < w1 - 8; q += 15) { P.R('#ffffff', x + q, y - 6, 11, 2); P.R(['#ff9ab8', '#8a5038', '#fff0b0'][(q / 15 | 0) % 3], x + q + 1, y - 13, 9, 7); P.R('#ffffff', x + q + 1, y - 13, 9, 2); P.disc('#e8465a', x + q + 5, y - 15, 2); } };
    shop(P, 16, 118, 118, '#8a4458', { a: '#d8704a', n: '#ff7a5a', sign: 'PIZZA', in: plates, bed: ['#ff8ab0', '#ffd35c'] });
    shop(P, 152, 96, 96, '#5a5a98', { a: '#3f9ab8', n: '#6ae0ff', sign: 'BOOKS', in: shelvesIn });
    /* the old picture house */
    P.R(OUT, 266, 56, 150, 120); P.R('#6a3a72', 267, 57, 148, 119); for (let q = 267; q < 415; q += 12) { P.R('#8a528e', q, 57, 5, 64); P.R('#4c2858', q + 9, 57, 3, 64); } P.poly(OUT, [262, 57, 300, 40, 341, 32, 382, 40, 420, 57]); P.poly('#a868a8', [266, 56, 301, 42, 341, 34, 381, 42, 416, 56]); P.star('#ffe08a', 341, 47, 5); P.glow('#ffe08a', 341, 47, 24, 0.6);
    P.R(OUT, 325, 22, 33, 80); P.R('#c8385a', 326, 23, 31, 78); P.R('#ff9ab0', 326, 23, 31, 1); for (let i = 0; i < 6; i++) { P.big('CINEMA'[i], 339, 28 + i * 12, '#fff0b0'); } for (let y = 26; y < 100; y += 6) { P.R('#ffe9a0', 328, y, 2, 2); P.R('#ffe9a0', 353, y, 2, 2); } P.glow('#ff6a8a', 341, 62, 74, 0.45);
    P.R(OUT, 258, 104, 166, 25); P.R('#fff6e0', 262, 108, 158, 17); P.R('#d8a848', 259, 105, 164, 3); P.R('#d8a848', 259, 125, 164, 3); for (let q = 262; q < 422; q += 7) { P.R('#fff0a8', q, 105, 3, 2); P.R('#fff0a8', q + 3, 126, 3, 2); } P.big('TONIGHT KINAN IS 11', 285, 113, '#c8385a'); P.glow('#ffe08a', 341, 130, 100, 0.6, 40); P.R('#2a1a40', 280, 129, 122, 47); for (const x of [286, 322, 358]) { P.R('#d8a848', x, 134, 32, 42); P.R('#ffcf7a', x + 2, 136, 13, 40); P.R('#ffcf7a', x + 17, 136, 13, 40); P.R('#8a5a2a', x + 13, 154, 2, 6); P.R('#8a5a2a', x + 17, 154, 2, 6); }
    shop(P, 434, 112, 108, '#4a7078', { a: '#58a878', n: '#7affb0', sign: 'NOODLES', in: plates, bed: ['#ffffff', '#ff8ab0'] });
    shop(P, 564, 92, 126, '#94583c', { a: '#c8465a', n: '#ffb0d0', sign: 'CAKES', in: cakes });
    shop(P, 676, 104, 92, '#6a4a8c', { a: '#e0a03c', n: '#ffd35c', sign: 'RECORDS', in: (x, y, w1) => { for (let q = 4; q < w1 - 12; q += 17) { P.R(['#c8465a', '#3f9ab8', '#8a58b8'][(q / 17 | 0) % 3], x + q, y - 20, 14, 14); P.disc('#1b1220', x + q + 7, y - 13, 5); P.disc('#ffd35c', x + q + 7, y - 13, 1); } P.R('#8a5a3a', x, y - 5, w1, 5); } });
    shop(P, 802, 120, 114, '#8a4a48', { a: '#4a7ac8', n: '#8ac0ff', sign: 'DINER', in: plates, bed: ['#ffd35c', '#ff7a6a'] });
    shop(P, 944, 90, 100, '#4a5a8a', { a: '#a868c8', n: '#e0a0ff', sign: 'TOYS', in: (x, y, w1) => { P.disc('#8a5a3a', x + 12, y - 8, 7); P.disc('#a8704a', x + 12, y - 18, 5); P.R('#d8465a', x + 26, y - 14, 14, 14); P.R('#ffd35c', x + 32, y - 14, 3, 14); } });
    P.R('#4a4468', 0, 176, w, 18); P.R('#8a80a8', 0, 176, w, 1); for (let x = 0; x < w; x += 20) P.R('#38325a', x, 177, 1, 16); const r = rnd(5); for (let i = 0; i < 40; i++) P.R(i % 2 ? 'rgba(255,190,110,.32)' : 'rgba(255,120,170,.25)', r(w), 179 + r(12), 8 + r(18), 1);
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(42,28,104,.30)'; P.g.fillRect(0, 0, w, 200); P.g.restore();
  }
  function aveNear(P, w) {
    for (const x of [30, 270, 510, 750]) S.lamp(P, x, 190, 74, true, '#3a3466'); const C = ['#ffe08a', '#ff9ab8', '#8ae0ff', '#a8f0b0', '#ffb06a']; for (const x of [30, 270, 510, 750]) S.garland(P, x, 98, x + 240, 98, 26, 15, C);
    for (const [x, c] of [[90, '#5a3a62'], [330, '#3a4a72'], [600, '#5a3a62'], [840, '#3a4a72']]) { P.R(OUT, x, 172, 46, 19); P.R(c, x + 1, 173, 44, 17); P.R(lit(c, 0.3), x + 1, 173, 44, 1); S.bush(P, x + 23, 174, 40, '#2f6a58', { bloom: '#ff8ab0' }); }
    for (const x of [180, 700]) { for (const q of [0, 26]) { P.disc('#16102e', x + q, 181, 9); P.disc('#5a5488', x + q, 181, 7); P.disc('#2a2154', x + q, 181, 6); } P.ln('#7ac0d8', x, 181, x + 9, 168, 2); P.ln('#7ac0d8', x + 9, 168, x + 21, 168, 2); P.ln('#7ac0d8', x + 21, 168, x + 26, 181, 2); P.ln('#7ac0d8', x + 9, 168, x + 14, 181, 2); }
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(26,18,72,.30)'; P.g.fillRect(0, 100, w, 100); P.g.restore();
  }
  const aveG = tiles.street({ road: '#4c4668', base: '#443e62', kerb: '#c4bcd8', brick: '#c85a5a' });
  function cafeArt(P) {   /* the corner cafe he climbs, 7 blocks wide, 4 high; the last two are its awning */
    P.R('#7a3f58', 0, 0, 112, 64); for (let y = 16; y < 64; y += 5) { P.R('#5e2c46', 0, y, 112, 1); for (let q = ((y / 5) % 2) * 6; q < 112; q += 12) P.R('#5e2c46', q, y + 1, 1, 4); }
    P.R(OUT, 0, 0, 112, 1); for (let q = 0; q < 112; q += 8) { const e = (q / 8) % 2 ? '#fff0dc' : '#d8465a'; P.R(e, q, 1, 8, 15); P.R(lit(e, 0.35), q, 1, 8, 1); P.R(lit(e, -0.2), q, 11, 8, 5); P.oval(lit(e, -0.2), q + 4, 16, 4, 3); }
    P.R(OUT, 6, 23, 46, 30); P.fadeV(7, 24, 44, 28, ['#ffb45c', '#ffe9a8'], 5); P.R('#7a3f58', 28, 24, 2, 28); P.disc('#c8906a', 17, 38, 4); P.R('#3f6fc0', 12, 42, 11, 10); P.disc('#c8906a', 40, 38, 4); P.R('#e0a03c', 35, 42, 11, 10); P.R('#fff6e4', 7, 48, 44, 4); P.R(OUT, 56, 22, 20, 42); P.R('#3f8a78', 57, 23, 18, 41); P.R('#ffe4a0', 60, 27, 12, 17); P.R('#ffd98a', 71, 46, 2, 4); P.R(OUT, 80, 16, 32, 48); P.R('#2c1a3e', 80, 16, 32, 48);
    for (let x = 80; x < 112; x += 8) { P.R((x / 8) % 2 ? '#fff0dc' : '#d8465a', x, 16, 8, 30); P.R((x / 8) % 2 ? '#d8c8c0' : '#a8304a', x + 6, 16, 2, 30); } P.R('#ffd98a', 80, 44, 32, 2);
  }
  function avenue(P, t, tx, ty, i) {
    if (t === 7) {   /* a string of lights on a beam: he can stand on it */
      P.R(OUT, i.l ? 0 : -1, 0, 17, 7); P.R('#8a5a8c', 0, 1, 16, 5); P.R('#ffd8f0', 0, 1, 16, 1); P.R('#c088b8', 0, 2, 16, 1); P.R('#5a3464', 0, 5, 16, 1); if (i.l) P.R(OUT, 0, 0, 1, 7); if (i.r) P.R(OUT, 15, 0, 1, 7); const C = ['#ffe08a', '#ff9ab8', '#8ae0ff', '#a8f0b0', '#ffb06a']; for (const x of [3, 11]) { const c = C[(tx * 2 + (x > 8 ? 1 : 0)) % 5]; P.glow(c, x + 1, 11, 11, 0.6); P.R(OUT, x, 7, 3, 2); P.R(c, x, 9, 3, 4); P.R('#ffffff', x, 9, 1, 2); } return; }
    if (t === 1 && i.real && tx >= 140 && tx <= 146 && ty >= 8 && ty <= 11 && i.L.levelId !== 'x') return void cellArt(P, tx, ty, 140, 8, cafeArt);
    aveG(P, t, tx, ty, i);
  }
  const patio = (a, b, c, drop, k) => ({ at: [a, b, c, b], m: [2, 0, 2, drop], paint(P, w) { const m = w / 2, C = ['#d8465a', '#3f8ab8', '#e0a03c'][k % 3], y1 = 16 + drop; P.R(OUT, m - 3, 14, 7, y1 - 16); P.R('#6a608c', m - 2, 14, 5, y1 - 16); P.R('#a8a0c8', m - 2, 14, 1, y1 - 16); P.R(OUT, m - 11, y1 - 4, 23, 4); P.R('#8a80a8', m - 10, y1 - 3, 21, 2); P.R(OUT, -2, 0, w + 4, 16); P.R('#fff4e4', -1, 1, w + 2, 14); P.R('#ffffff', -1, 1, w + 2, 2); for (let q = 0; q < w; q += 8) { P.R(C, q, 5, 4, 10); P.poly('#fff4e4', [q, 15, q + 8, 15, q + 4, 20]); P.poly(C, [q + 1, 15, q + 7, 15, q + 4, 18]); } P.R(lit('#fff4e4', -0.2), -1, 14, w + 2, 1); } });
  const dress18 = [patio(8, 10, 10, 16, 0), patio(58, 9, 60, 32, 1), patio(64, 9, 66, 32, 2), patio(119, 10, 121, 16, 0), patio(126, 10, 128, 16, 1),
    { at: [138, 10, 139, 11], m: [1, 0, 0, 0], paint(P) { P.R(OUT, -1, 0, 33, 32); P.R('#8a5a3c', 0, 1, 32, 31); P.R('#ffd8a0', 0, 1, 32, 2); for (let y = 8; y < 32; y += 8) P.R('#5a3426', 0, y, 32, 1); P.R('#a8704a', 3, 11, 26, 3); P.R('#1c3a34', 5, 14, 22, 14); P.text('SOUP', 8, 17, '#e8fff0'); P.R('#ffb0a0', 9, 24, 14, 1); } }];
  function subwayUnder(P, w, h) {   /* under the street: the restaurants' kitchens and the pipes */
    P.fadeV(0, 0, w, h, ['#4a4468', '#38325a', '#27224a', '#1a173a'], 18); for (let y = 0, n = 0; y < h; y += 12, n++) for (let x = -(n % 2) * 13; x < w; x += 26) { P.R('rgba(255,255,255,.04)', x, y, 25, 1); P.R('rgba(6,4,30,.22)', x, y + 11, 26, 1); P.R('rgba(6,4,30,.22)', x + 25, y, 1, 12); }
    for (const [y, c] of [[14, '#b8704a'], [24, '#5a8a8a']]) { P.R(OUT, 0, y - 1, w, 8); P.R(c, 0, y, w, 6); P.R(lit(c, 0.4), 0, y + 1, w, 1); for (let x = 50; x < w; x += 130) { P.R(OUT, x - 1, y - 3, 10, 12); P.R(lit(c, 0.15), x, y - 2, 8, 10); } }
    const kit = (x, y, k) => { P.glow('#ffb45c', x + 70, y + 26, 100, 0.55); P.R(OUT, x - 2, y - 2, 144, 74); P.fadeV(x, y, 140, 70, ['#8a5a4a', '#d89a68', '#f4cf90'], 5); for (let q = x; q < x + 140; q += 14) P.R('rgba(120,60,40,.2)', q, y, 1, 70); P.R('#4a4468', x, y + 64, 140, 6); P.R('#8a80a8', x, y + 64, 140, 1); P.R(OUT, x + 8, y + 40, 60, 24); P.R('#c8d0e0', x + 9, y + 41, 58, 22); P.R('#ffffff', x + 9, y + 41, 58, 2); P.R('#ff8a3a', x + 14, y + 52, 20, 7); P.R(OUT, x + 14, y + 28, 22, 13); P.R(['#c8465a', '#3f8ab8', '#58a878'][k], x + 15, y + 29, 20, 11); P.R('#ffffff', x + 18, y + 22, 2, 5); P.R('#ffffff', x + 27, y + 19, 2, 7);
      P.R(OUT, x + 78, y + 46, 54, 18); P.R('#8a5a3c', x + 79, y + 47, 52, 16); P.R('#ffd8a0', x + 79, y + 47, 52, 1); if (k === 0) { P.oval('#ffd070', x + 104, y + 45, 16, 3); P.oval('#d8564a', x + 104, y + 44, 13, 2); } else if (k === 1) { for (let q = 0; q < 4; q++) { P.R('#ffffff', x + 84 + q * 12, y + 41, 9, 5); P.R('#ffb03c', x + 85 + q * 12, y + 40, 7, 1); } } else { P.R('#ff9ab8', x + 92, y + 32, 26, 14); P.R('#ffffff', x + 92, y + 32, 26, 4); P.big('11', x + 99, y + 38, '#c8385a'); } P.poly('#8a8098', [x + 96, y + 26, x + 118, y + 26, x + 114, y + 32, x + 100, y + 32]); P.R('#ffffff', x + 70, y + 24, 9, 7); P.disc('#c8906a', x + 74, y + 34, 5); P.R('#ffffff', x + 69, y + 39, 11, 12); P.R('#3a3460', x + 70, y + 51, 9, 13); P.R(OUT, x + 72, y + 34, 1, 1); P.R(OUT, x + 76, y + 34, 1, 1); };
    kit(30, 50, 0); kit(300, 50, 1); kit(160, 190, 2); for (const [x, y] of [[420, 220], [60, 320], [330, 330]]) { P.R(OUT, x - 1, y - 1, 48, 36); P.R('#5a4a6a', x, y, 46, 34); for (let q = 0; q < 46; q += 6) P.R('#3a3052', x + q, y, 1, 34); P.oval('#8a80a8', x + 14, y + 26, 9, 7); P.R(OUT, x + 8, y + 21, 12, 3); P.R('#ffffff', x + 10, y + 22, 2, 1); P.R('#ffffff', x + 16, y + 22, 2, 1); P.oval('#8a80a8', x + 34, y + 27, 8, 6); P.R(OUT, x + 29, y + 23, 10, 3); P.R('#ffffff', x + 31, y + 24, 2, 1); P.R('#ffffff', x + 36, y + 24, 1, 1); }
    P.dark(w / 2, h, w * 0.7, 0.5, 200);
  }

  /* ======================= THE FORT: over the fence, the neighbour's perfect lawn ======================= */
  function goldSky(P, w) { P.fadeV(0, -400, w, 592, [[0, '#3a6ab8'], [0.6, '#5aa0d8'], [0.8, '#a8d4dc'], [0.92, '#ffe2a8'], [1, '#ffc888']], 40); S.sun(P, Math.round(w * 0.3), 96, 13, '#ffe6a0'); }
  function goldClouds(P, w) { const C = ['#e0a898', '#ffdcb0', '#fff6dc']; S.cloud(P, 120, 70, 40, C, 1); S.cloud(P, 330, 48, 28, C, 2); S.cloud(P, 560, 82, 50, C, 3); S.cloud(P, 220, -50, 54, C, 5); S.cloud(P, 500, -110, 60, C, 6); S.cloud(P, 40, -150, 40, C, 7); }
  function fortFar(P, w) {
    S.ridge(P, w, 146, [[6, 2, 0.4], [3, 5, 2]], '#a8b878', 194, { rim: '#e0d890', fade: '#c8c070' }); for (let i = 0; i < 22; i++) S.tree(P, i * w / 22 + (i * 19) % 14, 158 + (i * 5) % 5, 26 + (i * 13) % 18, ['#8aa058', '#a8a850', '#c89a48', '#7a9860'][i % 4], { out: '#6a7048', trunk: '#8a6a50', seed: i });
  }
  function fortMain(P, w) {
    S.ridge(P, w, 168, [[1, 3, 0]], '#8ab050', 194, { rim: '#d0e080' }); for (const [x, h, c] of [[30, 70, '#c88a3c'], [240, 82, '#a8a040'], [470, 66, '#d87a3c'], [660, 78, '#b89a3c'], [880, 72, '#c8703c']]) S.tree(P, x, 172, h, c, { seed: x });
    S.house(P, 80, 174, 124, 48, '#e8d0a8', { roof: '#7a4a58', door: '#3f8a78', lit: true, half: true, bed: ['#ff8ab0', '#ffffff'] });
    S.house(P, 510, 174, 130, 50, '#b8c8d8', { roof: '#6a5a78', door: '#c8563c', lit: true, bed: ['#ffd35c', '#ff7a6a'], at: 0.42 });
    /* the neighbour's greenhouse, his washing, his prize pumpkins */
    P.R(OUT, 290, 122, 104, 52); P.poly(OUT, [286, 124, 342, 96, 398, 124]); P.R('#a8dcd0', 291, 124, 102, 49); P.poly('#c8f0e4', [290, 123, 342, 98, 394, 123]); for (let q = 0; q <= 102; q += 17) P.R('#f4fff8', 291 + q, 124, 2, 49); P.R('#f4fff8', 291, 146, 102, 2); P.ln('#f4fff8', 342, 98, 342, 172, 2); for (let q = 296; q < 390; q += 9) { P.R('#3f8a4a', q, 152 - (q * 7) % 14, 2, 20 + (q * 7) % 14); P.disc('#e8563c', q + 1, 154 - (q * 7) % 12, 2); P.R('#5cb060', q - 2, 160, 6, 2); } P.R('#8a7a68', 288, 170, 108, 4);
    P.R(OUT, 700, 112, 4, 62); P.R(OUT, 836, 112, 4, 62); P.R('#c8a078', 701, 112, 2, 62); P.R('#c8a078', 837, 112, 2, 62); P.hang('#fff4e0', 702, 116, 838, 116, 9, 23, (x, y, k) => { const c = ['#d8465a', '#ffffff', '#3f7ac0', '#ffd35c', '#58a878'][k % 5]; if (k % 2) { P.R(OUT, x - 9, y, 19, 24); P.R(c, x - 8, y + 1, 17, 22); P.R(lit(c, -0.2), x + 5, y + 1, 4, 22); } else { P.poly(OUT, [x - 11, y + 3, x - 5, y, x + 6, y, x + 12, y + 3, x + 9, y + 10, x + 6, y + 8, x + 6, y + 24, x - 5, y + 24, x - 5, y + 8, x - 8, y + 10]); P.poly(c, [x - 9, y + 4, x - 4, y + 1, x + 5, y + 1, x + 10, y + 4, x + 8, y + 8, x + 5, y + 6, x + 5, y + 23, x - 4, y + 23, x - 4, y + 6, x - 7, y + 8]); } });
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(255,214,150,.24)'; P.g.fillRect(0, 60, w, 140); P.g.restore();
  }
  function fortNear(P, w) {
    S.ridge(P, w, 178, [[1, 3, 0]], '#6aa040', 200, { rim: '#b8d868', tuft: '#80b450' }); S.fence(P, 0, 186, w, 34, '#c8925c', { gap: 10, board: 9 });
    for (const [x, b, c] of [[60, 44, '#ff9a5a'], [250, 52, null], [440, 46, '#ffd35c'], [640, 54, '#ffffff'], [820, 44, '#ff8ab0']]) S.bush(P, x, 190, b, '#5a8a3c', { bloom: c }); for (const [x, b] of [[110, 60], [330, 50], [530, 60], [720, 50]]) S.flowers(P, x, 190, b, ['#ff9a5a', '#ffd35c', '#ff7a8a', '#ffffff'], x);
    const gnome = (x, c, b) => { P.poly(OUT, [x, 160, x - 8, 174, x + 8, 174]); P.poly(c, [x, 162, x - 6, 173, x + 6, 173]); P.R('#e8b890', x - 4, 173, 8, 4); P.R(OUT, x - 2, 174, 1, 1); P.R(OUT, x + 2, 174, 1, 1); P.poly('#fff8f0', [x - 5, 176, x + 5, 176, x, 185]); P.R(b, x - 5, 181, 3, 8); P.R(b, x + 3, 181, 3, 8); P.R(b, x - 4, 185, 9, 5); }; gnome(196, '#d8564a', '#3f7ac0'); gnome(400, '#4a8ac0', '#a8583c'); gnome(600, '#58a050', '#c8463c'); gnome(790, '#e0a03c', '#6a5aa0');
    P.oval(OUT, 300, 184, 12, 8); P.oval('#e8843c', 300, 183, 11, 7); for (const q of [-6, -1, 4]) P.R('#b85c28', 300 + q, 178, 1, 11); P.R('#4a8a3c', 299, 173, 3, 4); P.oval(OUT, 324, 186, 8, 6); P.oval('#f09a4c', 324, 185, 7, 5); P.R('#4a8a3c', 323, 178, 2, 3); S.grass(P, 0, 192, w, '#6ab040', 12);
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(210,150,90,.20)'; P.g.fillRect(0, 100, w, 100); P.g.restore();
  }
  const planks = (P, w, h, c, o) => { P.R(OUT, -1, 0, w + 2, h); for (let q = 0; q < w; q += 8) { const e = lit(c, ((q / 8 * 5) % 7 - 3) * 0.03); P.R(e, q, 1, 8, h - 1); P.R(lit(e, 0.25), q, 1, 1, h - 1); P.R(lit(e, -0.3), q + 7, 1, 1, h - 1); P.R(lit(e, -0.25), q + 3, 8 + (q * 3) % Math.max(4, h - 18), 1, 7); } if (o && o.top !== false) { P.R(OUT, -3, 0, w + 6, 8); P.R(lit(c, 0.2), -2, 1, w + 4, 6); P.R(lit(c, 0.6), -2, 1, w + 4, 1); P.R(lit(c, -0.2), -2, 6, w + 4, 1); } };
  const shed = (a, b, c, e, wall, cook) => ({ at: [a, b, c, e], m: [4, 0, 4, 0], paint(P, w, h) { planks(P, w, h, wall, { top: false }); P.R(OUT, -4, 0, w + 8, 10); P.R('#7a4a58', -3, 1, w + 6, 8); P.R('#e0a0a0', -3, 1, w + 6, 1); for (let q = 0; q < w + 4; q += 7) P.R('#5a3444', q, 2, 1, 7); P.R('rgba(20,8,30,.3)', 0, 10, w, 3); const m = Math.round(w / 2); P.R(OUT, m - 9, 17, 19, 31); P.R(lit(wall, -0.25), m - 8, 18, 17, 30); P.ln(lit(wall, 0.2), m - 7, 19, m + 7, 46, 2); P.R(lit(wall, 0.2), m - 8, 18, 17, 2); P.R(lit(wall, 0.2), m - 8, 44, 17, 2); P.R('#ffd98a', m + 5, 32, 2, 3); if (cook) { P.R(OUT, w - 17, 20, 13, 13); P.R('#ffe6a0', w - 16, 21, 11, 11); P.R('#ffffff', w - 11, 21, 1, 11); } } });
  const dressF = [
    { at: [23, 10, 24, 11], m: [2, 0, 2, 0], paint(P, w, h) { planks(P, w, h, '#c88a50', {}); P.R('#a86a3c', 0, 18, w, 4); P.R('#ffd098', 0, 18, w, 1); } },
    { at: [29, 9, 30, 11], m: [2, 0, 2, 0], paint(P, w, h) { planks(P, w, h, '#c88a50', {}); for (const y of [16, 36]) { P.R('#a86a3c', 0, y, w, 4); P.R('#ffd098', 0, y, w, 1); } } },
    { at: [34, 8, 37, 11], m: [3, 0, 3, 0], paint(P, w, h) {   /* his lookout */
      planks(P, w, h, '#b8784a', {}); P.R('#8a5434', 0, 12, w, 4); P.R('#ffd098', 0, 12, w, 1); P.R(OUT, 8, 22, 48, 18); P.R('#fff4dc', 9, 23, 46, 16); P.text('KEEP', 24, 25, '#c8463c'); P.text('OFF', 26, 32, '#c8463c'); P.R('#8a5434', 0, 52, w, 4); P.R('#ffd098', 0, 52, w, 1); } },
    shed(84, 9, 86, 11, '#6a9a90', false), shed(92, 9, 95, 11, '#c8785a', true),
    { at: [118, 9, 121, 11], m: [3, 0, 3, 0], paint(P, w, h) {   /* the tomato tower */
      P.R(OUT, -2, 0, w + 4, h); P.R('#2f5a34', -1, 1, w + 2, h - 1); for (let q = 0; q < w; q += 6) for (let y = 8; y < h - 8; y += 5) { P.R((q + y) % 4 ? '#3f7a3c' : '#5ca048', q + (y % 2) * 3, y, 5, 3); } for (const [x, y] of [[8, 14], [26, 20], [44, 13], [56, 26], [16, 31], [36, 34], [52, 38]]) { P.disc(OUT, x, y, 4); P.disc('#e8463c', x, y, 3); P.R('#ffb0a0', x - 2, y - 2, 1, 1); P.R('#5ca048', x - 1, y - 4, 3, 1); } for (const x of [0, 30, 60]) { P.R(OUT, x, 6, 4, h - 6); P.R('#c89a68', x + 1, 6, 2, h - 6); } P.R(OUT, -3, 0, w + 6, 8); P.R('#d8a070', -2, 1, w + 4, 6); P.R('#ffe4b8', -2, 1, w + 4, 1); P.R(OUT, -2, h - 9, w + 4, 9); P.R('#a86a48', -1, h - 8, w + 2, 8); P.R('#d89a70', -1, h - 8, w + 2, 1); } },
    { at: [143, 7, 146, 11], m: [3, 0, 3, 0], paint(P, w, h) {   /* THE BIG FENCE */
      planks(P, w, h, '#a8683e', {}); for (const y of [16, 60]) { P.R(OUT, -1, y - 1, w + 2, 7); P.R('#7a4a2e', 0, y, w, 5); P.R('#e0a068', 0, y, w, 1); for (let q = 4; q < w; q += 16) P.R('#d8d0e0', q, y + 2, 1, 1); } P.R(OUT, 14, 30, 36, 22); P.R('#ffd35c', 15, 31, 34, 20); P.R('#fff4c0', 15, 31, 34, 1); P.text('TOO', 26, 34, '#8a3a1c'); P.text('HIGH', 24, 42, '#8a3a1c'); } }
  ];
  function molehills(P, w, h) {   /* under his lawn: the moles have their own fence */
    soil(P, w, h); const hall = (x, y, ww) => { P.glow('#ffb45c', x + ww / 2, y, 60, 0.5); P.oval(OUT, x + ww / 2, y, ww / 2 + 2, 20); P.oval('#8a5a3e', x + ww / 2, y, ww / 2, 18); P.oval('#b07848', x + ww / 2, y + 3, ww / 2 - 4, 13); P.R('#6a4430', x + 6, y + 12, ww - 12, 3); const m = (a) => { P.oval('#3a3048', a, y + 5, 8, 8); P.oval('#5a4c6c', a - 1, y + 4, 6, 6); P.R('#ff9ab8', a + 6, y + 3, 3, 2); P.R('#ffffff', a + 2, y + 1, 1, 1); P.R('#ffd35c', a - 7, y - 4, 13, 3); P.R('#ffd35c', a - 4, y - 7, 8, 4); }; m(x + 24); if (ww > 90) { m(x + ww - 28); S.fence(P, x + 42, y + 12, ww - 88, 12, '#f0ece4', { gap: 5, board: 4 }); } };
    hall(40, 200, 120); hall(330, 60, 110); hall(200, 340, 80);
  }

  /* ======================= THE SECRET: the weir at sunset, and its pelicans ======================= */
  function weirSky(P, w) {
    P.fadeV(0, -400, w, 592, [[0, '#2a2468'], [0.5, '#5a3f98'], [0.72, '#c85a8c'], [0.86, '#ff8f62'], [0.96, '#ffd07a'], [1, '#fff0b0']], 46); S.stars(P, 0, -400, w, 260, 70, 8); S.sun(P, Math.round(w * 0.62), 118, 16, '#ffe08a');
    for (const [y, c] of [[30, 'rgba(255,150,150,.24)'], [58, 'rgba(255,180,130,.28)'], [84, 'rgba(255,214,150,.34)'], [-30, 'rgba(220,120,170,.20)']]) S.streaks(P, w, y, 16, c, 11, y + 50);
  }
  function weirClouds(P, w) { const C = ['#8a4a8c', '#e8788a', '#ffc090']; S.cloud(P, 100, 62, 48, C, 1); S.cloud(P, 330, 40, 34, C, 2); S.cloud(P, 540, 74, 54, C, 3); S.cloud(P, 240, -60, 60, C, 4); S.cloud(P, 600, -100, 50, C, 5); }
  function weirFar(P, w) {
    S.skyline(P, w, 142, 10, 46, '#8a4a7c', { rim: '#c8708a', seed: 8, lit: '#ffd98a', how: 0.4 });
    /* the castle hotel by the river */
    const x0 = 300; P.R('#74406e', x0, 92, 90, 50); for (const [x, h, b] of [[0, 66, 16], [74, 66, 16], [34, 84, 22]]) { P.R('#7c4674', x0 + x, 142 - h, b, h); P.poly('#4a3a68', [x0 + x - 2, 142 - h, x0 + x + b / 2, 122 - h, x0 + x + b + 2, 142 - h]); P.R('#d8808a', x0 + x, 142 - h, 1, h); } P.poly('#4a3a68', [x0 + 14, 92, x0 + 22, 80, x0 + 68, 80, x0 + 76, 92]); for (let y = 98; y < 138; y += 9) for (let q = 5; q < 88; q += 8) P.R((q + y) % 5 < 3 ? '#ffd98a' : '#5a3460', x0 + q, y, 3, 5);
    S.ridge(P, w, 150, [[5, 3, 0], [3, 7, 1]], '#6a3a68', 200, { rim: '#b85a78', fade: '#7a4468' }); for (let i = 0; i < 34; i++) S.tree(P, i * w / 34 + (i * 11) % 12, 158 + (i * 7) % 6, 20 + (i * 11) % 14, ['#a8524c', '#c8703c', '#8a4458', '#d88a3c'][i % 4], { out: '#5a2c50', trunk: '#4a2848', seed: i });
  }
  function weirMain(P, w) {
    S.water(P, 0, 160, w, 34, ['#ffb070', '#d8708a', '#7a4a9c', '#44407c'], '#ffe6b0', 5);
    /* the old bridge on its arches */
    const y0 = 116; P.R(OUT, 0, y0 - 1, w, 11); P.R('#a8647c', 0, y0, w, 9); P.R('#ffb898', 0, y0, w, 1); P.R('#7a4468', 0, y0 + 7, w, 2); for (let x = 0; x < w; x += 9) P.R('#8a4c70', x, y0 - 7, 2, 7); P.R('#c87a84', 0, y0 - 8, w, 2); P.R('#ffc8a0', 0, y0 - 8, w, 1);
    for (let x = 0; x < w; x += 110) { P.R(OUT, x - 1, y0 + 9, 20, 62); P.R('#8f5474', x, y0 + 9, 18, 62); P.R('#e08c88', x, y0 + 9, 2, 62); P.R('#643860', x + 13, y0 + 9, 5, 62); for (let q = 0; q < 92; q++) { const f = q / 91 * 2 - 1, d = Math.round(26 - Math.sqrt(Math.max(0, 1 - f * f)) * 24); P.R('#8f5474', x + 18 + q, y0 + 9, 1, d); P.R('#643860', x + 18 + q, y0 + 9 + d, 1, 2); } P.R('#ffdca0', x + 4, 172, 12, 1); for (let q = 0; q < 5; q++) P.R('rgba(60,30,90,.4)', x - 2 + q, 176 + q * 3, 22 - q * 2, 2); }
    for (const x of [60, 280, 500, 720]) { S.lamp(P, x, y0, 26, true, '#5a3460'); }
    /* the weir: the river comes down a long step */
    P.R('#5a3a78', 330, 170, 330, 6); P.R('#c89ab8', 330, 168, 330, 3); P.R('#ffe6d0', 330, 168, 330, 1); for (let x = 330; x < 660; x += 3) { P.R(x % 2 ? '#fff0e4' : '#e0a8c0', x, 171, 2, 12 + (x * 7) % 5); } for (let x = 326; x < 664; x += 7) P.oval('#fff6ec', x, 185 + x % 3, 6, 3);
    P.g.save(); P.g.globalCompositeOperation = 'source-atop'; P.g.fillStyle = 'rgba(255,150,120,.14)'; P.g.fillRect(0, 60, w, 140); P.g.restore();
  }
  function weirNear(P, w) {
    const reed = (x, h) => { for (let k = 0; k < 7; k++) { const q = x + k * 3, b = h * (0.6 + ((k * 7) % 5) / 10); P.ln('#2f3a4c', q, 192, q + (k % 3 - 1) * 4, 192 - b, 1); if (k % 2) { P.R('#6a3a3c', q + (k % 3 - 1) * 4 - 1, 192 - b - 1, 3, 7); } } }; for (const [x, h] of [[30, 38], [170, 46], [330, 34], [470, 48], [640, 40], [800, 44]]) reed(x, h);
    for (const [x, a, b] of [[90, 26, 9], [260, 34, 11], [420, 22, 8], [570, 36, 12], [740, 28, 9]]) { P.oval('#2a2040', x, 192, a + 1, b + 1); P.oval('#5a4468', x, 192, a, b); P.oval('#8a6080', x - a * 0.2, 190, a * 0.6, b * 0.6); P.R('#ffb898', x - a * 0.5, 192 - b * 0.8, a * 0.6, 1); } S.grass(P, 0, 194, w, '#4a4a48', 3);
  }
  const weirG = (() => { const g = tiles.grass({ earth: '#6a4a54', grass: '#b8983c', bloom: ['#ff9a6a', '#ffe08a'], stone: '#9a7a84', shelf: '#e8dcd8' }), st = tiles.stone({ stone: '#8a7c98', top: '#e8dce4', moss: '#7a9a4c' }); return (P, t, tx, ty, i) => { if (t === 1 && i.real && tx >= 84 && tx <= 98) st(P, t, tx, ty, i); else g(P, t, tx, ty, i); }; })();
  /* the pelicans: he walks on their backs. fly: in the air, wings spread */
  const pelican = (a, b, c, fly) => ({ at: [a, b, c, b], m: [12, 18, 18, fly ? 22 : 8], paint(P, w) {
    const e = w + 1; if (fly) { P.poly('#4a3a58', [6, 6, w - 8, 6, w * 0.5, 34]); P.poly('#fff8f4', [8, 7, w - 10, 7, w * 0.5, 31]); P.poly('#d8c0d0', [w * 0.32, 14, w * 0.6, 14, w * 0.5, 31]); P.R('#4a3a58', w * 0.42, 27, w * 0.14, 5); }
    P.R(OUT, 0, 0, w, 13); P.R(OUT, 3, 12, w - 6, 4); P.R('#fff8f4', 1, 1, w - 2, 11); P.R('#fff8f4', 4, 11, w - 8, 4); P.R('#ffffff', 1, 1, w - 2, 2); P.R('#e0c8d4', 3, 10, w - 6, 3); P.R('#c8a8bc', 6, 13, w - 12, 2); P.poly(OUT, [2, 0, -10, 4, -8, 10, 2, 12]); P.poly('#e8d4dc', [2, 1, -8, 5, -6, 9, 2, 11]); for (let q = 8; q < w - 10; q += 9) { P.R('#d8c0d0', q, 5, 6, 1); P.R('#d8c0d0', q + 2, 8, 5, 1); }
    P.R(OUT, e - 6, -10, 8, 14); P.R('#fff8f4', e - 5, -10, 6, 14); P.disc(OUT, e, -11, 6); P.disc('#fff8f4', e, -11, 5); P.R('#ffd35c', e - 4, -16, 5, 2); P.R(OUT, e + 1, -13, 2, 2); P.poly(OUT, [e + 3, -13, e + 18, -8, e + 14, -2, e + 4, -5]); P.poly('#ffb03c', [e + 4, -12, e + 17, -8, e + 4, -7]); P.poly('#ffd07a', [e + 4, -7, e + 15, -7, e + 11, -3, e + 5, -5]);
  } });
  const dressS = [[16, 12, 18], [23, 12, 25], [30, 10, 32], [36, 12, 38], [42, 10, 44], [49, 12, 51], [58, 7, 61], [62, 6, 65], [66, 5, 69], [70, 6, 73], [74, 7, 76], [100, 12, 102], [110, 10, 113], [117, 12, 120], [124, 10, 128]].map(([a, b, c]) => pelican(a, b, c, b < 12));
  function riverbed(P, w, h) {   /* under the river: a sturgeon that is older than the city */
    P.fadeV(0, 0, w, h, ['#5a4668', '#40386a', '#2a2a5c', '#1a1c46'], 20); const r = rnd(17); for (let i = 0; i < 80; i++) { const x = r(w), y = r(h), k = 4 + r(9); P.oval('#1c1a44', x, y + 1, k + 1, k * 0.6 + 1); P.oval(['#6a5a80', '#544c7a', '#7a6884'][i % 3], x, y, k, k * 0.6); P.R('rgba(255,220,200,.2)', x - k / 2, y - k * 0.35, k * 0.6, 1); }
    const cave = (x, y, ww, hh) => { P.oval('#14163c', x, y, ww + 3, hh + 3); P.oval('#2a5a8a', x, y, ww, hh); P.oval('#3a7aa8', x, y + 3, ww - 6, hh - 6); P.glow('#8ae0ff', x, y, ww * 1.2, 0.35); for (let q = 0; q < 8; q++) P.R('rgba(220,250,255,.5)', x - ww * 0.6 + (q * 23) % (ww * 1.2), y - hh * 0.5 + (q * 13) % hh, 2, 2); }; cave(150, 100, 100, 36); cave(400, 230, 86, 34); cave(120, 330, 70, 30);
    P.oval('#4a4a6a', 150, 104, 58, 11); P.oval('#7a7a98', 148, 102, 54, 8); P.poly('#4a4a6a', [96, 104, 76, 90, 84, 106, 78, 118]); for (let q = 110; q < 196; q += 9) P.poly('#a8a8c4', [q, 96, q + 4, 92, q + 8, 96]); P.poly('#7a7a98', [200, 100, 218, 106, 200, 110]); P.R('#ffffff', 192, 100, 2, 2); P.R(OUT, 193, 100, 1, 2);
    for (const [x, y, c] of [[380, 226, '#ffb06a'], [420, 238, '#ff8a9a'], [440, 220, '#ffd98a'], [110, 332, '#8ae0c8']]) { P.oval(c, x, y, 8, 4); P.poly(c, [x - 6, y, x - 13, y - 4, x - 13, y + 4]); P.R(OUT, x + 4, y - 1, 1, 1); }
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
      tile: living, caps: (tx, ty) => { const c = couchAt(tx), q = ty < 12 && stairCap(tx); if (q) return q; return c ? [lit(c[2], 0.28), lit(c[2], 0.6), OUT, 5] : ['#dc9c5e', '#ffe0a8', '#4a2a24', 5]; }, drip: false, dress: dress12.concat(dress12b), under: { w: 520, paint: basement }, spring: ['#d0546a', '#ffe0a8', '#8a5535']
    },
    '1-3': {
      ground: '#8a5a4a', top: '#fff2dc', brick: '#d8704a', sky: yardSky, air: ['dust', '#fff6d8', '#ffffff'],
      layers: [{ p: 0.04, w: 760, y: -220, h: 330, paint: yardClouds }, { p: 0.12, w: 700, y: 20, h: 174, paint: (P, w) => { P.g.translate(0, -44); yardFar(P, w); P.g.translate(0, 44); P.R('#94c878', 0, 144, w, 50); } },
        { p: 0.5, w: 980, y: -200, h: 392, over: '#5a2a24', paint: kitchenWall, live(P, x, t, W, lite) {
          const s = x + 265; if (s > -40 && s < W + 40) for (let q = 0; q < (lite ? 3 : 6); q++) { const f = (t / 90 + q / 6) % 1; P.g.globalAlpha = (1 - f) * 0.5; P.R('#ffffff', s + Math.sin(t / 22 + q * 2) * 4 * f - 2, 114 - f * 34, 4 + f * 4, 3); P.g.globalAlpha = 1; }   /* the pot steams */
          for (const [lx, k] of [[100, 0], [450, 1], [640, 2], [860, 3]]) { const X = x + lx + Math.sin(t / 60 + k) * 2; if (X < -40 || X > W + 40) continue; P.ln('#5a3428', x + lx, -200, X, 18, 1); P.poly('#1b1220', [X - 13, 31, X - 4, 17, X + 5, 17, X + 14, 31]); P.poly('#d8564a', [X - 11, 30, X - 3, 18, X + 4, 18, X + 12, 30]); P.R('#ff9a80', X - 3, 18, 7, 1); P.R('#fff0b0', X - 5, 31, 11, 3); if (!lite) { P.g.globalAlpha = 0.16; P.R('#ffe6a0', X - 16, 31, 33, 5); P.R('#ffe6a0', X - 11, 36, 23, 5); P.g.globalAlpha = 1; } }
        } }],
      shafts: [{ p: 0.5, w: 980, list: [[126, 32, 190, 43, -52, '#fff0c0', 0.17], [173, 32, 190, 43, -52, '#fff0c0', 0.17], [772, 32, 190, 43, -52, '#fff0c0', 0.17], [819, 32, 190, 43, -52, '#fff0c0', 0.17]] }],
      tile: kitchenFloor, caps: ['#fff4e0', '#ffffff', '#4a2c30', 6], dress: dress13.concat(dress13b), under: { w: 500, paint: pantry }, spring: ['#c8d4e0', '#ff9a4a', '#8a94a8']
    },
    '1-4': {
      ground: '#3d62a6', top: '#4fb052', brick: '#d8404a', sky: brickSky, air: ['dust', '#ffffff', '#fff0b8'],
      layers: [{ p: 0.05, w: 800, y: -220, h: 330, paint: paperSky }, { p: 0.12, w: 700, y: 70, h: 124, paint: brickFar },
        { p: 0.28, w: 1000, y: 20, h: 174, paint: brickMain, live(P, x, t, W) { const X = x + (t * 0.7) % 1000; for (const o of [0, -1000]) for (let k = 0; k < 4; k++) { const q = X + o - k * 30; if (q < -40 || q > W + 10) continue; const c = ['#d8404a', '#f0b83c', '#3f8ad0', '#4aa85c'][k]; P.R(OUT, q - 1, 128, 29, 16); P.R(c, q, 129, 27, 13); P.R('rgba(255,255,255,.5)', q, 129, 27, 1); for (let z = 3; z < 24; z += 8) P.R('#c8ecfc', q + z, 132, 5, 5); P.R(OUT, q + 27, 138, 3, 2); if (k === 0) P.R('#fff0b0', q + 25, 137, 2, 3); } } },
        { p: 0.5, w: 900, y: 120, h: 74, paint: brickNear }],
      tile: (P, t, tx, ty, i) => (t === 1 ? toyG : toyB)(P, 1, tx, ty, i), caps: ['#4fb052', '#a8e88a', '#2a6a3a', 5], dress: dress14, under: { w: 512, paint: brickDrawers }, spring: ['#f0b83c', '#d8404a', '#3f8ad0']
    },
    '1-6': {
      ground: '#6a5474', top: '#f0d0d8', brick: '#d8587a', sky: [[0, '#0e2430'], [1, '#54988c']], air: ['dust', '#ffffff', '#ffd8e4'],
      layers: [{ p: 0.5, w: 1000, y: -200, h: 392, over: '#0e2430', paint: studioWall, live(P, x, t, W, lite) {
        if (lite) return; for (const [lx, w0, k] of [[268, 44, 0], [607, 38, 1], [931, 46, 2]]) { const f = (t + k * 170) % 510; if (f < 9) { const X = x + lx; if (X < -60 || X > W + 60) continue; P.g.save(); P.g.globalCompositeOperation = 'lighter'; P.g.globalAlpha = (9 - f) / 9 * 0.5; P.disc('#fff4e0', X, 92, 54); P.disc('#ffffff', X, 92, 30); P.g.restore(); } }   /* a flash goes off now and then */
      } }],
      shafts: [{ p: 0.5, w: 1000, list: [[60, 33, 190, 14, -30, '#ffb8d4', 0.16], [210, 33, 190, 14, 30, '#a8f0dc', 0.16], [360, 33, 190, 14, -26, '#ffe6b0', 0.16], [510, 33, 190, 14, 26, '#ffb8d4', 0.16], [660, 33, 190, 14, -30, '#a8f0dc', 0.16], [810, 33, 190, 14, 28, '#ffe6b0', 0.16]] }],
      tile: studio, caps: ['#f0d0d8', '#ffffff', '#4a3450', 5], drip: true, dress: dress16, under: { w: 500, paint: darkroom }, spring: ['#ff9ac0', '#fff4e0', '#4a8a94']
    },
    '1-7': {
      ground: '#5e5486', top: '#e4daf2', brick: '#d8587a', sky: yardSky, air: ['bubble', '#ff8ab0', '#ffd98a', '#8ae0f0', '#c8a0ff'],
      layers: [{ p: 0.04, w: 760, y: -220, h: 330, paint: yardClouds }, { p: 0.12, w: 700, y: 20, h: 174, paint: (P, w) => { P.g.translate(0, -30); yardFar(P, w); P.g.translate(0, 30); P.R('#94c878', 0, 158, w, 40); } }, { p: 0.5, w: 1020, y: -200, h: 392, over: '#1e1840', paint: artWall }],
      shafts: [{ p: 0.5, w: 1020, list: [[30, 22, 190, 68, -66, '#e8f0ff', 0.13], [102, 22, 190, 68, -66, '#e8f0ff', 0.13], [600, 22, 190, 68, -66, '#e8f0ff', 0.13], [672, 22, 190, 68, -66, '#e8f0ff', 0.13]] }],
      pit: { c: ['#8a2468', '#d8408a', '#ff8ab8', '#ffe0ee'], slow: 0.6 }, tile: art, caps: ['#e4daf2', '#ffffff', '#6a5a90', 5], dress: later(dress17, 162, 108), under: { w: 540, paint: clayRoom }, spring: ['#ffb83c', '#fff4e0', '#a868e0']
    },
    '1-8': {
      ground: '#443e62', top: '#c4bcd8', brick: '#c85a5a', sky: duskSky, air: ['fly', '#ffe08a', '#ffb0d0'],
      layers: [{ p: 0.08, w: 760, y: 40, h: 154, paint: aveFar }, { p: 0.28, w: 1050, y: -10, h: 204, paint: aveMain }, { p: 0.5, w: 960, y: 30, h: 164, paint: aveNear }],
      tile: avenue, caps: ['#c4bcd8', '#ffffff', '#3a3458', 6], dress: later(dress18, 189, 108), under: { w: 500, paint: subwayUnder }, spring: ['#ff9ab8', '#fff0dc', '#6a608c']
    },
    '1-fort': {
      ground: '#7e5432', top: '#8ac048', brick: '#c8703c', sky: goldSky, drip: true, air: ['leaf', '#f0a03c', '#e8703a', '#f6cf5a'],
      layers: [{ p: 0.03, w: 760, y: -220, h: 330, paint: goldClouds }, { p: 0.1, w: 700, y: 90, h: 104, paint: fortFar }, { p: 0.28, w: 940, y: 60, h: 134, paint: fortMain }, { p: 0.5, w: 900, y: 130, h: 64, paint: fortNear }],
      tile: tiles.grass({ earth: '#7e5432', grass: '#8ac048', bloom: ['#ffffff', '#ffd35c', '#ff9a5a'], brick: '#c8703c', shelf: '#c89058' }), caps: ['#8ac048', '#d8f08a', '#4a7030', 5], dress: dressF, under: { w: 512, paint: molehills }
    },
    '1-secret': {
      ground: '#6a4a54', top: '#b8983c', brick: '#c8703c', sky: weirSky, drip: true, air: ['fly', '#ffe6a0', '#ffc090'],
      layers: [{ p: 0.03, w: 760, y: -220, h: 330, paint: weirClouds }, { p: 0.1, w: 720, y: 40, h: 154, paint: weirFar }, { p: 0.26, w: 990, y: 60, h: 134, paint: weirMain, live(P, x, t, W, lite) { for (let k = 0; k < (lite ? 10 : 26); k++) { const q = x + 332 + (k * 53) % 326, y = 171 + (t * 0.5 + k * 7) % 13; if (q > -4 && q < W) P.R('#ffffff', q, y, 2, 3); } } }, { p: 0.5, w: 880, y: 130, h: 64, paint: weirNear }],
      pit: { c: ['#3a3474', '#7a4a94', '#e8808a', '#ffe0b8'], slow: 0.8, y: 5 }, tile: weirG, caps: (tx) => (tx >= 84 && tx <= 98 ? ['#e8dce4', '#ffffff', '#5a4c68', 5] : ['#b8983c', '#ffe08a', '#6a4a34', 5]), dress: dressS, under: { w: 512, paint: riverbed }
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
      air: 'dust', tile: oak, caps: (tx, ty) => (tx >= 117 && tx <= 128 && ty <= 11 ? [(b) => ['#e85a6c', '#5a86d8', '#f8f0ff', '#5ab07a', '#f0c060', '#b87ad8'][K.hash(b >> 4, 7) % 6], '#ffffff', '#4a2c48', 4] : ty === 11 && tx >= 30 && tx <= 35 ? ['#fff4e4', '#ffffff', '#d8b8c8', 3] : ['#e2a263', '#ffe2ac', '#4a2a24', 5]), dress: dress11.concat(dress11b)
    }
  };
};
