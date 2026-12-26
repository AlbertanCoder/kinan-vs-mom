/* WORLD 12, THE BAHAMAS (docs/BAHAMAS.md, docs/BAHAMAS-KIT.md). 12-1 GOOD MORNING, NASSAU: the harbour in the morning. He learns the sea: float, the long dive,
   the dolphin kick. Zoe has dropped three things, each a dive deeper; the mail boat is in the way (it is always in the way); Sabumnim teaches the long dive;
   under the old boathouse; three bells open the sea gate; a turtle swims beside him all the way to the beach; and there the crab gives the chair back:
   Mom sits down, and he and his five little ones carry her along the beach beside Kinan. Mom only wanted to sit down.
   One file holds the whole level: the data, its toys (chair, finds, bells, turtle) and what it paints for both looks (the scene, `things`). */
(function () {
  var SEA = typeof self === 'undefined' ? null : self.KV_SEA;   /* (the checks in Node read only the data) */
  /* the ground, column by column: [how many columns, first row, last row]: a flat run, or a slope from the first row to the last (one block a column, or half) */
  var ground = [], run = function (n, a, b) { for (var i = 0; i < n; i++) ground.push(Math.round((a + (b == null ? 0 : (b - a) * i / (n - 1))) * 2) * 8); };
  run(51, 3); run(4, 3.5, 5); run(15, 5); run(6, 4, -1); run(8, -1); run(9, 0, 8); run(67, 8); run(6, 9, 14); run(48, 14); run(3, 13, 11); run(32, 11); run(3, 12, 14); run(4, 14); run(3, 13, 11); run(19, 11); run(41, 12);
  run(2, 11, 10); run(31, 10); run(22, 9.5, -1); run(37, -1);

  KinanLevels.register({
    id: '12-1', world: 12, slot: 1, name: 'GOOD MORNING, NASSAU', theme: 300, up: 12, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: ground.length, heights: ground,
    spawn: { col: 3, row: -3 }, goal: { col: 405, row: -2 }, s2checkpoints: [[3, -2], [162, -2], [270, -2]],
    solid: [
      [0, -2, 47, 14], [16, -3, 29, -3], [34, -3, 34, -3], [48, -1, 49, 14], [50, 0, 50, 14],                       /* the quay, the market terrace, steps into the water */
      [100, -4, 119, 2], [112, -8, 118, -5],                                                                          /* the mail boat and her wheelhouse */
      [134, 4, 148, 5], [134, 6, 135, 7],                                                                             /* a cave in the rock */
      [160, -2, 178, -2], [207, -8, 211, 9],                                                                          /* the long dock; the old wharf wall */
      [212, -8, 262, 1], [220, 2, 221, 6], [230, 6, 231, 13], [245, 2, 246, 7],                                       /* the boathouse: its floor is a roof over the water, with arches */
      [268, -2, 277, 14], [293, 6, 300, 7], [313, -8, 318, -3]                                                        /* the small quay, a ledge, the bridge over the sea gate */
    ],
    tiles: { shelf: [[18, -6], [19, -6], [20, -6], [24, -6], [25, -6], [26, -6], [29, -9], [30, -9], [31, -9], [32, -9]] },
    foes: [],
    candles: [
      [13, -4], [14, -5], [15, -5], [18, -7], [19, -7], [20, -7], [22, -8], [24, -7], [25, -7], [26, -7], [37, -4], [38, -5], [39, -5], [40, -4],
      [53, 1], [55, 2], [57, 3], [63, 3], [65, 2], [67, 1], [76, -3], [78, -4], [80, -3],
      [93, 4], [96, 5], [100, 5], [103, 5], [106, 5], [109, 5], [112, 5], [115, 5], [119, 5], [122, 3], [103, -5], [104, -5], [108, -5], [109, -5],
      [127, -3], [128, -4], [129, -3], [134, -3], [135, -4], [136, -3], [141, -3], [142, -4], [143, -3], [149, -3], [150, -4], [151, -3], [143, 7], [145, 7],
      [180, 2], [182, 5], [184, 8], [187, 11], [196, 11], [199, 9], [202, 11], [209, 12], [213, 12],
      [217, 9], [219, 9], [222, 9], [225, 7], [228, 4], [231, 4], [234, 6], [237, 3], [239, 3], [243, 9], [245, 9], [248, 9], [258, 8], [261, 5], [263, 2],
      [281, 2], [283, 3], [289, 6], [291, 9], [302, 10], [305, 7],
      [326, 5], [328, 4], [330, 4], [332, 5], [334, 6], [336, 7], [338, 7], [340, 6], [342, 5], [344, 4], [346, 4], [348, 5], [350, 5], [377, -3], [379, -3], [381, -3], [388, -3], [390, -4], [392, -3], [396, -3], [398, -4], [400, -3]
    ],
    goldenCandle: { col: 137, row: 7 },
    secrets: [{ kind: 'visible', col: 31, row: -10, prize: 'heart+candles' }, { kind: 'hidden', col: 137, row: 7, prize: 'GOLDEN CANDLE' }, { kind: 'skill', col: 106, row: -5, prize: 'heart+candles' }],
    talk: [
      [4, 'MOM', 'Good morning, Nassau! My holiday list has one thing on it. Number one: SIT DOWN.'],
      [6, 'KINAN', 'Mom. There is a crab in your chair.'],
      [7, 'MOM', 'Poor thing. He looks like he had a long week too. Hey! Where are you going with that?'],
      [38, 'KINAN', 'Did you see a crab with a chair?', null, 'hold'],
      [39, 'ZOE', 'Good morning first. THEN the question.', null, 'hold'],
      [40, 'KINAN', 'Good morning! Did you see a crab with a chair?'],
      [41, 'ZOE', 'Good morning! Yes. He went into the sea, and so did my goggles. Bring them up and you can wear them.'],
      [77, 'KINAN', 'How are you already here?', null, 'now'],
      [79, 'ZOE', 'I swam. You looked at the fish. The mail boat is in the way. It is always in the way. Go under it.'],
      [161, 'KINAN', 'A video call from Sabumnim! Good morning, sir!', null, 'hold'],
      [162, 'SABUMNIM', 'Good morning, Kinan. Today: the long dive. Breathe in slowly. A calm heart needs less air.', null, 'hold'],
      [163, 'SABUMNIM', 'Then go down like a stone, and come up like a bubble. If you are in a hurry: KICK.', null, 'hold'],
      [174, 'ZOE', 'My lunch box is down there. It is very deep. It is also a very good lunch.'],
      [176, 'ZOE', 'The way on is under the old boathouse. My lantern is in there. It is the one that shines.', null, 'now'],
      [270, 'KINAN', 'Let me guess. You swam.', null, 'now'],
      [272, 'ZOE', 'I took the path. There is a path. Now the sea gate: kick the three bells down there. They like it.'],
      [323, 'KINAN', '...Good morning, turtle.']   /* (what Mom says at the end: CARRY) */
    ],
    sea: {
      water: [[48, 0, 372, 14]], air: [[136, 6, 139, 6], [234, 2, 241, 3]],
      hide: [[100, -8, 119, 2], [207, -8, 262, 1], [160, -2, 178, -2], [313, -8, 318, 11]],
      folk: [[21, -4, 'market', { wave: true }], [27, -4, 'fisher'], [44, -3, 'zoe', { wave: true }], [81, -2, 'zoe', { wave: true }], [177, -3, 'zoe', { wave: true }], [275, -3, 'zoe', { wave: true }], [377, -2, 'zoe', { wave: true }]],
      crab: [[82, -2, 20]],
      decks: [[124, -1, 4, 'planks', true], [131, -1, 4, 'planks', true], [138, -1, 4, 'planks', true], [145, -1, 5, 'planks', true], [153, -1, 4, 'planks', true]],
      bubbles: [[190, 13, 230, 120], [201, 13, 260], [253, 13, 240], [288, 11, 250], [306, 11, 250]],
      jelly: [[128, 5, 22], [152, 5, 26, 60], [296, 9, 12, 30], [289, 7, 26]],
      puffer: [[156, 5, 30], [226, 8, 30], [241, 8, 24], [310, 9, 26]],
      currents: [[303, 1, 312, 6, -1.45, 0]],
      grass: [[56, 59, 5], [64, 69, 5], [95, 99, 8, 18], [122, 130, 8, 20], [150, 157, 8, 16], [170, 176, 14, 22], [194, 199, 14, 18], [224, 228, 11], [259, 266, 11, 18], [279, 286, 12, 20], [302, 311, 12, 16], [322, 329, 10, 16], [344, 351, 10, 18]],
      fish: [[57, 2, 'silver', 8], [66, 3, 'yellow', 5], [98, 6, 'blue', 7], [116, 6, 'yellow', 6], [126, 3, 'silver', 9], [147, 2, 'striped', 6], [170, 4, 'blue', 9], [186, 5, 'silver', 12, 60], [198, 9, 'orange', 6], [216, 8, 'striped', 5], [240, 6, 'silver', 5], [260, 7, 'yellow', 7], [284, 6, 'blue', 7], [308, 9, 'parrot', 3], [331, 7, 'yellow', 8], [340, 3, 'silver', 12, 60], [347, 8, 'parrot', 4], [355, 5, 'blue', 8]],
      things: THINGS(),
      toys: [
        ['nassau-chair', { at: [7, 11], at2: [383, 409], from: 10, to: 46, end: 383, stop: 401 }],
        ['nassau-finds', { at: [52, 254], list: /* ZOE says */ [['goggles', 62, 4, 'They fit! Now look at everything. That is my street, just wetter.'], ['lunch', 192, 13, 'You found it! Guava duff. Half of it is yours. AFTER the swimming.'], ['lantern', 254, 13, 'My lantern! It still shines. My grandmother makes things properly.']], tell: 379 }],
        ['nassau-bells', { at: [283, 318], bells: [[285, 3], [297, 9], [309, 3]], gate: [315, 316, -2, 11] }],
        ['nassau-turtle', { at: [324, 352], start: [325, 6], until: 353 }]
      ]
    }
  });

  /* ---- WHAT STANDS THERE: pictures at a place, painted once, for both looks (paper: the new one) --------------------------------------------- */
  function THINGS() {
    var A = SEA && SEA.art; if (!A) return [];
    var PASTEL = ['#ffb3a0', '#ffe08a', '#a8dfd0', '#ffc2d8', '#b9d4f4', '#f7efe0'], awn = function (P, x, y, w, a, b) { P.poly(P.lit(a, -0.35), [x - 2, y + 9, x + 5, y - 1, x + w - 5, y - 1, x + w + 2, y + 9]); for (var i = 0; i * 8 < w + 2; i++) { P.poly(i % 2 ? b : a, [x + 5 + i * (w - 10) / (w / 8), y, x + 5 + (i + 1) * (w - 10) / (w / 8), y, x + (i + 1) * 8, y + 8, x + i * 8, y + 8]); P.oval(i % 2 ? b : a, x + i * 8 + 4, y + 9, 4, 3); } P.R('#ffffff', x + 5, y - 1, w - 10, 1); };
    var list = [
      /* the street behind the quay */
      { at: [0, -2], w: 768, h: 1, m: [30, 92, 10, 0], paint: function (P, w, h) { var y = 92, x = 6, r = P.rnd(12), k = 0, W = [46, 58, 40, 64, 50, 44, 60, 48, 54, 42, 52]; while (x < w - 50) { var q = W[k % W.length], hh = 40 + ((k * 7) % 4) * 7; A.house(P, x, y, q, hh, { wall: PASTEL[k % 6], roof: ['#c8d4de', '#e8a08a', '#9fc4c0', '#dfe6ea'][k % 4], porch: k % 3 === 1, door: ['#2f8fa8', '#d8604a', '#3f7a5a', '#c89a2c'][k % 4], shut: k % 2 ? '#ffffff' : '#2f9a9a' }); if (k % 2) A.palm(P, x + q + 9, y, 62 + r(16), r(-10, 10)); else { P.oval('#2f7a4a', x + q + 9, y - 5, 9, 7); P.oval('#4aa866', x + q + 8, y - 7, 7, 5); for (var i = 0; i < 6; i++) P.R(['#ff6a9a', '#ffd24a'][k >> 1 & 1], x + q + 2 + i * 2.4, y - 10 + (i * 5) % 6, 2, 2); } x += q + 18; k++; } P.R(P.fade('#5a4a3a', 0.35), 0, y - 1, w, 1); } },
      /* the straw market: two stalls on the terrace, bags and hats, and a table of fruit */
      { at: [17, -6], w: 80, h: 48, m: [4, 6, 4, 0], in: 'mid', paint: function (P) { var y = 54; P.R('#7a5230', 10, 8, 2, 46); P.R('#7a5230', 74, 8, 2, 46); P.R('#d8ab72', 8, 38, 70, 3); P.R('#9a6a3e', 8, 41, 70, 13); for (var i = 0; i < 9; i++) P.R('#8a5c34', 8 + i * 8, 41, 1, 13); for (i = 0; i < 5; i++) { var c = ['#f0c868', '#e8a850', '#ffd98a', '#d8904a', '#f6d078'][i], x = 16 + i * 12; P.oval(P.lit(c, -0.35), x, 34, 6, 5); P.oval(c, x, 34, 5, 4); for (var q = -4; q < 5; q += 2) P.R(P.lit(c, -0.18), x + q, 31, 1, 6); P.R(['#d84a5a', '#2f9a9a', '#3f63a8', '#e8609a', '#4a9a62'][i], x - 5, 34, 10, 1); P.ln(P.lit(c, -0.3), x - 3, 30, x, 25); P.ln(P.lit(c, -0.3), x + 3, 30, x, 25); } awn(P, 12, 4, 64, '#ff7a6a', '#fff4e0'); void y; } },
      { at: [23, -6], w: 64, h: 48, m: [4, 6, 4, 0], in: 'mid', paint: function (P) { P.R('#7a5230', 10, 8, 2, 46); P.R('#7a5230', 58, 8, 2, 46); P.R('#e8d8b8', 8, 40, 56, 3); P.R('#4a9ab0', 8, 43, 56, 11); P.R('#3a8298', 8, 52, 56, 2); for (var i = 0; i < 7; i++) { var x = 13 + i * 7, c = i < 3 ? '#ff9a3a' : i < 5 ? '#ffd84a' : '#6ac04a'; P.oval(P.lit(c, -0.35), x, 38, 4, 4); P.oval(c, x, 37, 3, 3); P.R('#fff0c0', x - 1, 35, 1, 1); } for (i = 0; i < 3; i++) { x = 18 + i * 16; P.oval('#c09a50', x, 22, 7, 3); P.oval('#ecd08a', x, 21, 7, 2); P.oval('#ecd08a', x, 19, 4, 3); P.R(['#d84a5a', '#3f63a8', '#4a9a62'][i], x - 4, 20, 8, 1); } awn(P, 12, 4, 48, '#35b8b0', '#fff4e0'); } },
      { at: [28, -9], w: 80, h: 96, m: [0, 4, 0, 0], in: 'back', paint: function (P) { P.R('#8f6b4a', 14, 4, 3, 92); P.R('#6a4c32', 16, 4, 1, 92); P.R('#8f6b4a', 74, 4, 3, 110); for (var i = 0; i < 5; i++) P.ln('#fff4e0', 17, 20 + i * 14, 74, 22 + i * 14); P.hang('#5a4636', 17, 22, 74, 22, 10, 10, function (x, y, k) { P.R(['#ff8468', '#35c4bc', '#f8cc4c', '#f48aa8'][k % 4], x - 3, y, 6, 8); P.R('rgba(255,255,255,.35)', x - 3, y, 6, 1); }); } },
      { at: [34, -3], w: 16, h: 16, in: 'mid', paint: function (P) { P.box('#c99a62', 0, 0, 16, 16, null); P.R('#7a5230', 0, 0, 16, 1); P.R('#7a5230', 0, 15, 16, 1); P.R('#7a5230', 0, 0, 1, 16); P.R('#7a5230', 15, 0, 1, 16); P.R('#a87a48', 1, 5, 14, 1); P.R('#a87a48', 1, 10, 14, 1); P.ln('#a87a48', 2, 2, 13, 13); } },
      /* the harbour wall: the children of the harbour school have painted the sea on it, and the flowers of the street hang over its edge */
      { at: [2, -1], w: 712, h: 120, m: [0, 34, 0, 0], in: 'front', paint: function (P, w) {
        var g = P.g, i, x, y0 = 48, r = P.rnd(7), C = ['#ff7a6a', '#ffd24a', '#35b8b0', '#ff8fb8', '#6aa8f0', '#8fd06a'];
        g.globalAlpha = 0.86;
        /* the painted sky and sea, with a wavy top edge and drips below, as wet paint does */
        for (x = 0; x < w; x += 4) { var e = Math.min(1, x / 40, (w - x) / 40), top = y0 + 6 - Math.sin(x / 31) * 3 + (1 - e) * 26, low = y0 + 84 + Math.sin(x / 23) * 3 - (1 - e) * 22 + (x * 7 % 60 === 0 ? 7 : 0); if (low <= top) continue; P.R('#ffe6b0', x, top, 4, 22); P.R('#9fe0e4', x, top + 22, 4, low - top - 22); var m = top + 46 + Math.sin(x / 19) * 3; if (low > m) P.R('#5cc0cf', x, m, 4, low - m); var n = m + 18 + Math.sin(x / 27 + 1) * 3; if (low > n) P.R('#3a96b8', x, n, 4, low - n); if (x % 24 < 12) P.R('#f4fbff', x, top + 21 + Math.sin(x / 9) * 2, 4, 2); }
        /* a sun with a face, a sailing boat, and one big GOOD MORNING */
        for (i = 0; i < 12; i++) { var a = i * 0.5236; P.ln('#ffb030', 74 + Math.cos(a) * 15, y0 + 30 + Math.sin(a) * 15, 74 + Math.cos(a) * 21, y0 + 30 + Math.sin(a) * 21, 2); } P.disc('#ffc83a', 74, y0 + 30, 13); P.R('#7a4a1a', 69, y0 + 27, 2, 3); P.R('#7a4a1a', 77, y0 + 27, 2, 3); P.R('#7a4a1a', 70, y0 + 34, 8, 1); P.R('#7a4a1a', 69, y0 + 33, 1, 1); P.R('#7a4a1a', 78, y0 + 33, 1, 1);
        var L = { G: '0111110000100111000101111', O: '0111010001100011000101110', D: '1111010001100011000111110', M: '1000111011101011000110001', R: '1111010001111101001010001', N: '1000111001101011001110001', I: '111010010010111', '!': '11101' }; x = 116;
        'GOOD MORNING!'.split('').forEach(function (q, n) { if (q === ' ') { x += 10; return; } var b = L[q], u = b.length / 5; for (var k = 0; k < b.length; k++) if (b[k] === '1') P.R(['#e8506a', '#2f6fb8', '#d8781a', '#2f8f6a'][n % 4], x + (k % u) * 3, y0 + 9 + (k / u | 0) * 3 + (n % 3 === 1 ? 1 : 0), 3, 3); x += u * 3 + 4; });
        P.poly('#ffffff', [354, y0 + 6, 354, y0 + 32, 336, y0 + 32]); P.poly('#ff8fb8', [357, y0 + 10, 357, y0 + 32, 371, y0 + 32]); P.poly('#c8604a', [332, y0 + 34, 376, y0 + 34, 369, y0 + 42, 339, y0 + 42]);
        /* a turtle, a marlin, a flamingo, fish: big and simple, the way children paint */
        P.oval('#3f8f5a', 150, y0 + 60, 19, 12); P.oval('#8fd06a', 150, y0 + 58, 15, 9); for (i = -1; i < 2; i++) P.oval('#3f8f5a', 150 + i * 9, y0 + 58, 3, 4); P.oval('#a8e07a', 174, y0 + 58, 7, 5); P.R('#23304a', 176, y0 + 56, 2, 2); P.poly('#a8e07a', [140, y0 + 68, 128, y0 + 78, 146, y0 + 71]); P.poly('#a8e07a', [160, y0 + 68, 168, y0 + 79, 154, y0 + 71]);
        P.poly('#2f5fa8', [226, y0 + 62, 250, y0 + 52, 292, y0 + 56, 312, y0 + 62, 290, y0 + 68, 250, y0 + 70]); P.poly('#cfe6f8', [240, y0 + 65, 290, y0 + 63, 308, y0 + 62, 288, y0 + 68, 250, y0 + 70]); P.poly('#2f5fa8', [228, y0 + 62, 212, y0 + 48, 220, y0 + 62, 212, y0 + 76]); P.poly('#234a86', [252, y0 + 53, 262, y0 + 42, 276, y0 + 54]); P.ln('#234a86', 310, y0 + 62, 332, y0 + 58, 2); P.disc('#ffffff', 294, y0 + 60, 3); P.R('#23304a', 294, y0 + 59, 2, 2);
        for (i = 0; i < 2; i++) { x = 412 + i * 34; P.ln('#ff7aa2', x, y0 + 58, x, y0 + 78, 2); P.ln('#ff7aa2', x + 6, y0 + 58, x + (i ? 6 : 12), y0 + (i ? 78 : 68), 2); P.oval('#ff8fb8', x + 2, y0 + 52, 13, 8); P.oval('#ff6a9a', x - 2, y0 + 53, 7, 5); P.ln('#ff8fb8', x + 12, y0 + 48, x + 18, y0 + 36, 3); P.ln('#ff8fb8', x + 18, y0 + 36, x + 13, y0 + 28, 3); P.oval('#ff8fb8', x + 15, y0 + 27, 5, 4); P.poly('#23304a', [x + 19, y0 + 26, x + 26, y0 + 31, x + 19, y0 + 30]); P.R('#23304a', x + 16, y0 + 26, 1, 1); }
        [[490, 30, 0], [512, 58, 1], [548, 44, 3], [586, 62, 5], [610, 32, 2], [372, 66, 1], [650, 54, 0]].forEach(function (q) { var c = C[q[2]], X = q[0], Y = y0 + q[1]; P.poly(P.lit(c, -0.2), [X - 9, Y, X - 17, Y - 7, X - 17, Y + 7]); P.oval(c, X, Y, 12, 8); P.oval(P.lit(c, 0.3), X + 1, Y + 3, 8, 3); P.disc('#ffffff', X + 6, Y - 2, 3); P.R('#23304a', X + 6, Y - 3, 2, 2); P.R(P.lit(c, -0.3), X - 3, Y - 7, 2, 14); });
        /* everybody signed it with a hand */
        for (i = 0; i < 17; i++) { x = 470 + i * 13; var yy = y0 + 72 + (i * 5) % 9, h = C[(i * 5) % 6]; P.R(h, x, yy, 5, 5); for (var f = 0; f < 4; f++) P.R(h, x + f * 1.5 - 0.5, yy - 3 - (f === 1 || f === 2 ? 1 : 0), 1, 4); P.R(h, x + 5, yy + 1, 2, 1); }
        g.globalAlpha = 1;
        /* bougainvillea and a little fern over the edge (the terrace of the market is a step higher) */
        for (i = 0; i < 30; i++) { x = 6 + i * 24 + r(8); if (i % 5 === 4) continue; var top = x > 222 && x < 448 ? 2 : 18, len = 8 + r(16), col = ['#ff5f98', '#ff8a4a', '#e85ab8'][(i / 4 | 0) % 3]; for (var k = 0; k < 15; k++) { var px = x + r(-9, 9), py = top + r(len) * (1 - Math.abs(px - x) / 14); P.R(k % 3 ? '#3f8f58' : '#2f7446', px, py, 3, 3); } for (k = 0; k < 11; k++) { px = x + r(-8, 8); py = top + r(len) * (1 - Math.abs(px - x) / 13); P.R(col, px, py, 3, 2); P.R(P.lit(col, 0.3), px + 1, py, 1, 1); } }
      } },
      /* the edge of the quay: old coral stone, a bollard, a lifebelt */
      { at: [44, -3], w: 64, h: 16, m: [0, 4, 0, 0], in: 'mid', paint: function (P) { P.R('#23304a', 47, 10, 8, 10); P.R('#3a4c6e', 48, 10, 3, 10); P.R('#23304a', 45, 8, 12, 3); P.R('#e8d8b0', 46, 13, 10, 2); } },
      /* the sandbank: one palm, and somebody has left a sandcastle */
      { at: [77, -1], w: 100, h: 2, m: [0, 80, 20, 0], in: 'back', paint: function (P) { A.palm(P, 34, 80, 70, 20); A.palm(P, 26, 80, 48, -14); P.R('#e8c88a', 88, 68, 18, 12); P.R('#fff0c8', 88, 68, 18, 1); P.R('#e8c88a', 90, 60, 5, 8); P.R('#e8c88a', 99, 62, 5, 6); P.R('#c89a5c', 95, 73, 4, 7); P.R('#d84a5a', 92, 54, 5, 3); P.R('#7a5230', 92, 54, 1, 6); } },
      { at: [160, -2], w: 304, h: 260, m: [4, 20, 4, 0], in: 'back', paint: function (P) { for (var i = 0; i < 7; i++) A.post(P, 12 + i * 48, 14, 280, 56, '#a87c54'); } },
      { at: [160, -2], w: 304, h: 16, m: [6, 14, 6, 6], in: 'mid', paint: function (P, w) { P.R('#4a2f1c', 0, 13, w, 13); for (var i = 0; i * 9 < w; i++) { P.R(['#d8ab72', '#c99a62', '#e2b880'][i % 3], i * 9, 14, 8, 8); P.R('#f4d8a4', i * 9, 14, 8, 1); P.R('#8a5c34', i * 9 + 3, 17, 1, 1); } P.R('#7a5230', 0, 22, w, 4); P.R('#9a6a3e', 0, 22, w, 1); for (i = 0; i < 7; i++) { P.R('#4a2f1c', 9 + i * 48, 2, 9, 13); P.R('#c99a62', 10 + i * 48, 3, 7, 11); P.R('#f4d8a4', 10 + i * 48, 3, 7, 1); if (i < 6) P.hang('#fff0d0', 17 + i * 48, 5, 57 + i * 48, 5, 4); } } },
      MAILBOAT(), BOATHOUSE(), GATE()
    ];
    /* the reef on the way with the turtle. It is alive: only to look at */
    [[322, 'brain', 20, '#e8a84a'], [325, 'fan', 34, '#b060e0'], [328, 'tubes', 26, '#ff7ab0'], [331, 'stag', 26, '#ffb35a'], [334, 'brain', 26, '#8fc85a'], [337, 'fan', 40, '#ff6a8a'], [340, 'barrel', 26, '#c8684a'], [343, 'table', 44, '#e09a5a'], [346, 'tubes', 30, '#7a8af0'], [349, 'fan', 32, '#f0a03a'], [351, 'brain', 18, '#ff8a9a']].forEach(function (q, i) {
      list.push({ at: [q[0], 10], w: 1, h: 1, m: [34, 54, 34, 3], in: i % 3 === 2 ? 'front' : 'mid', paint: function (P) { if (q[1] === 'barrel') A.barrel(P, 34, 55, q[2], 30, q[3]); else if (q[1] === 'table') A.table(P, 34, 56, q[2], q[3]); else A[q[1]](P, 34, 56, q[2], q[3]); } });
    });
    [[97, 8, 30, 20], [131, 8, 26, 16], [205, 14, 34, 26], [181, 14, 40, 22], [224, 11, 22, 14], [287, 12, 32, 18], [311, 12, 26, 14]].forEach(function (q) { list.push({ at: [q[0], q[1]], w: 1, h: 1, m: [30, 40, 30, 2], in: 'back', paint: function (P) { A.rock(P, 30, 42, q[2], q[3], '#8fb0b0'); A.fan(P, 30 - q[2] * 0.4, 42, 20, '#d870b0'); A.tubes(P, 30 + q[2] * 0.42, 42, 14, '#ffb04a', 3); } }); });
    list.forEach(function (o) { var p = o.paint, m = o.m || [0, 0, 0, 0]; o.paint = function (P, w, h, paper) { P.g.translate(-m[0], -m[1]); p(P, w + m[0] + m[2], h + m[1] + m[3], paper); }; });   /* (here everything is painted from the picture's own corner) */
    return list;

    function MAILBOAT() {
      return { at: [100, -8], w: 320, h: 176, m: [34, 40, 26, 14], in: 'mid', paint: function (P, w) {
        var x0 = 34, dk = 40 + 64, wl = 40 + 132, kl = 40 + 176, H = '#f7f4ea';
        P.R('#5a4636', x0 + 40, 6, 3, 100); P.R('#8a6a4e', x0 + 40, 6, 1, 100); P.ln('#5a4636', x0 + 41, 10, x0 + 160, dk - 30); P.ln('#5a4636', x0 + 41, 10, x0 - 20, dk - 6); P.R('#d84a5a', x0 + 43, 8, 16, 5); P.R('#f8cc4c', x0 + 43, 13, 13, 4);
        /* the wheelhouse */
        P.R('#2b3a5a', x0 + 191, 38, 114, 68); P.R('#fff8ea', x0 + 192, 42, 112, 64); P.R('#e4dcc8', x0 + 290, 42, 14, 64); P.R('#2b3a5a', x0 + 184, 36, 128, 6); P.R('#e8506a', x0 + 185, 37, 126, 3); for (var i = 0; i < 5; i++) { P.R('#2b3a5a', x0 + 200 + i * 20, 52, 14, 14); P.R('#7fd0e8', x0 + 201 + i * 20, 53, 12, 12); P.R('#c8f4ff', x0 + 201 + i * 20, 53, 5, 6); } P.R('#2b3a5a', x0 + 244, 74, 16, 32); P.R('#3f8fb0', x0 + 245, 75, 14, 31); P.R('#f8cc4c', x0 + 255, 90, 2, 2); P.R('#e8506a', x0 + 192, 98, 52, 2); P.R('#e8506a', x0 + 260, 98, 44, 2);
        P.R('#2b3a5a', x0 + 262, 14, 22, 24); P.R('#f8a03c', x0 + 263, 15, 20, 22); P.R('#fff4e0', x0 + 263, 21, 20, 6);
        /* the hull: blue below, white above, a red line; the bow leans out to the left */
        P.poly('#1b2a4a', [0, dk - 6, x0 + 322, dk - 2, x0 + 322, kl + 1, x0 + 24, kl + 1, x0 + 2, wl]); P.poly(H, [2, dk - 4, x0 + 320, dk, x0 + 320, wl - 12, x0 + 1, wl - 12]); P.poly('#3f7fb8', [x0 - 1, wl - 12, x0 + 320, wl - 12, x0 + 320, kl, x0 + 25, kl, x0 + 4, wl]); P.poly('#33689a', [x0 + 14, kl - 14, x0 + 320, kl - 14, x0 + 320, kl, x0 + 25, kl]); P.R('#e8506a', x0 - 4, wl - 15, 324, 3); P.R('#d8d2c2', x0 - 14, dk + 10, 334, 1); P.R('#d8d2c2', x0 - 8, dk + 24, 328, 1);
        P.R('#c99a62', x0 - 30, dk - 4, 350, 4); P.R('#f0c890', x0 - 30, dk - 4, 350, 1); for (i = 0; i < 44; i++) P.R('#8a5c34', x0 - 26 + i * 8, dk - 3, 1, 3);
        for (i = 0; i < 6; i++) { P.disc('#2b3a5a', x0 + 40 + i * 44, dk + 34, 6); P.disc('#8fdcf0', x0 + 40 + i * 44, dk + 34, 4); P.R('#ffffff', x0 + 37 + i * 44, dk + 31, 3, 2); }
        for (i = 0; i < 5; i++) { P.disc('#23304a', x0 + 62 + i * 58, wl - 18, 6); P.disc('#4a5a78', x0 + 61 + i * 58, wl - 19, 3); }
        P.text('MAIL', x0 + 10, dk + 12, '#2b3a5a', 2); for (i = 0; i < 3; i++) { P.box(['#c99a62', '#b98a54', '#d8ab72'][i], x0 + 146 + i * 14, dk - 16 - (i === 1 ? 0 : 2), 13, i === 1 ? 12 : 14, '#5a3a22'); } P.box('#8fb8d8', x0 + 153, dk - 30, 18, 13, '#2b3a5a'); P.R('#ffffff', x0 + 155, dk - 27, 14, 1);
        for (i = 0; i < 40; i++) P.R(P.fade('#8fd0a8', 0.5), x0 + 26 + (i * 37) % 290, kl - 3 - (i * 13) % 9, 3, 2);
      } };
    }
    function BOATHOUSE() {
      return { at: [207, -8], w: 896, h: 160, m: [8, 46, 14, 0], in: 'mid', paint: function (P, w) {
        var x0 = 8, y0 = 46, fl = y0 + 92, bot = y0 + 160, i, wood = ['#5fb0b8', '#58a6ae'];
        P.poly('#23344a', [x0 - 8, y0 + 4, x0 + 40, 2, x0 + 860, 2, x0 + 910, y0 + 4]); P.poly('#e8846a', [x0 - 6, y0 + 3, x0 + 41, 4, x0 + 859, 4, x0 + 908, y0 + 3]); for (i = 0; i < 6; i++) P.R('#c86a54', x0 + 36 - i * 7, 8 + i * 7, 828 + i * 14, 1); P.R('#ffb8a0', x0 + 41, 4, 818, 1);
        P.R('#23344a', x0, y0 + 3, 896, bot - y0 - 3); P.R(wood[0], x0 + 1, y0 + 4, 894, fl - y0 - 4); for (i = 0; i < 112; i++) { P.R('#4a929a', x0 + i * 8, y0 + 4, 1, fl - y0 - 4); if (i % 3 === 0) P.R('#6fc0c6', x0 + i * 8 + 2, y0 + 4, 2, fl - y0 - 4); } P.R(P.fade('#1a2a40', 0.3), x0, y0 + 4, 896, 5);
        for (i = 0; i < 14; i++) { var x = x0 + 30 + i * 62; if (i % 4 === 2) { P.R('#23344a', x - 9, y0 + 30, 40, 60); P.R('#8a5c34', x - 7, y0 + 32, 36, 58); for (var q = 0; q < 4; q++) P.R('#6a4426', x - 7 + q * 9, y0 + 32, 1, 58); P.R('#a87a48', x - 7, y0 + 52, 36, 2); } else { P.R('#ffffff', x - 2, y0 + 26, 26, 28); P.R('#23344a', x, y0 + 28, 22, 24); P.R('#8fd8ec', x + 1, y0 + 29, 20, 22); P.R('#d8f8ff', x + 1, y0 + 29, 8, 12); P.R('#ffffff', x + 10, y0 + 29, 2, 22); P.R('#ffffff', x + 1, y0 + 39, 20, 2); P.R('#ff8468', x - 4, y0 + 56, 30, 4); for (q = 0; q < 6; q++) P.R(['#ffd24a', '#ff6a9a'][q & 1], x - 2 + q * 5, y0 + 53, 3, 3); } }
        /* its floor, and the stone it stands on: from here down it is wet */
        P.R('#3a2a1e', x0, fl, 896, 12); P.R('#a8744a', x0, fl + 1, 896, 8); for (i = 0; i < 90; i++) P.R('#7a5230', x0 + i * 10, fl + 1, 1, 8); P.R('#d8ab72', x0, fl + 1, 896, 1); P.R('#8fa8a8', x0, fl + 12, 896, bot - fl - 12); for (i = 0; i < 180; i++) { x = x0 + (i % 45) * 20 + ((i / 45 | 0) % 2) * 10; var y = fl + 13 + (i / 45 | 0) * 14; P.R('#b8ccc8', x, y, 18, 12); P.R('#d0e0da', x, y, 18, 1); P.R('#8fa8a8', x + 4 + i % 9, y + 6, 3, 2); } P.R('#5f7a80', x0, bot - 3, 896, 3);
        for (i = 0; i < 150; i++) P.R(P.fade('#5fb88a', 0.55), x0 + (i * 53) % 890, bot - 6 - (i * 7) % 5, 4, 4 + i % 4);
      } };
    }
    function GATE() {
      return { at: [313, -8], w: 96, h: 96, m: [10, 16, 10, 4], in: 'mid', paint: function (P, w, h) {
        P.R('#2b3a4a', 2, 14, w - 4, 98); for (var i = 0; i < 42; i++) { var y = 16 + (i / 6 | 0) * 14, x = 4 + (i % 6) * 19 - ((i / 6 | 0) % 2) * 8; P.clip(4, 15, w - 8, 96, function () { P.R(['#f2e2c4', '#e6d2ae', '#ecdab8'][i % 3], x, y, 18, 13); P.R('#fff4dc', x, y, 18, 1); P.R('#c4ac84', x, y + 12, 18, 1); }); }
        P.R('#2b3a4a', 0, 8, w, 8); P.R('#fff8ea', 1, 9, w - 2, 5); for (i = 0; i < 6; i++) { P.R('#2b3a4a', 4 + i * 20, 0, 12, 9); P.R('#fff8ea', 5 + i * 20, 1, 10, 8); }
        P.R('#2b3a4a', 34, 34, 48, 22); P.R('#3f8fb0', 35, 35, 46, 20); P.text('NASSAU', 47, 40, '#ffffff', 1); P.text('HARBOUR', 45, 48, '#bff0ff', 1); void h;
      } };
    }
  }

  if (!SEA) return;

  /* what is built of stone, not of sand: the quay with its terrace and steps, the wharf wall, the arches under the boathouse, the small quay */
  var STONE = SEA.nassauStone = [[0, -3, 50, 14], [207, 2, 211, 9], [220, 2, 221, 6], [230, 6, 231, 10], [245, 2, 246, 7], [268, -2, 277, 14], [134, 4, 148, 7, 'limestone'], [293, 6, 300, 7, 'limestone']];

  /* ---- THE PLACE (the original look; the new one is in looks/w12/1.js): the harbour, and across it the town on its hill --------------------------- */
  SEA.harbour = function (P, w, y, o) {   /* a strip with the pastel town. y: the water's edge */
    var A = SEA.art, r = P.rnd(o && o.seed || 21), C = ['#ffb8a4', '#ffe298', '#b4e4d6', '#ffcadc', '#c4daf6', '#fbf2e2'], x, i; for (x = 0; x < w; x += 2) { var h = 17 + Math.sin(x / w * 6.283) * 5 + Math.sin(x / w * 18.85 + 1) * 3; P.R('#4f9c72', x, y - h, 2, h); P.R('#6cb888', x, y - h, 2, 2); }
    for (i = 0; i < 44; i++) { x = i * w / 44 + r(5); var hh = 7 + r(7), ww = 9 + r(9), yy = y - r() * 12, c = C[i % 6]; P.R(P.lit(c, -0.2), x + ww - 3, yy - hh, 3, hh); P.R(c, x, yy - hh, ww - 3, hh); P.poly(['#e8f0f4', '#d8907a', '#a8c8c8'][i % 3], [x - 1, yy - hh, x + 2, yy - hh - 4, x + ww - 2, yy - hh - 4, x + ww + 1, yy - hh]); for (var k = 0; k < (ww - 3) / 4; k++) { P.R('#4a7a94', x + 1 + k * 4, yy - hh + 2, 2, 2); if (hh > 9) P.R('#4a7a94', x + 1 + k * 4, yy - hh + 6, 2, 2); } }
    for (i = 0; i < 16; i++) A.palm(P, r(w), y - 2, 11 + r(8), r(-3, 3), { leaf: '#3a8a5e' }); P.R('#fff2d0', 0, y - 1, w, 2); P.R('rgba(255,255,255,.5)', 0, y + 2, w, 1);
  };
  SEA.place(300, null, function (scene, A) {
    scene.layers.push({ p: 0.2, w: 900, y: 6, h: 180, paint: function (P, w) {
      SEA.harbour(P, w, 62); for (var i = 0; i < 26; i++) { var x = i * w / 26, c = ['#ffb8a4', '#ffe298', '#b4e4d6', '#ffcadc'][i % 4]; P.R(P.fade(c, 0.4), x, 67 + (i * 3) % 7, 14, 1); P.R(P.fade('#ffffff', 0.35), x + 9, 74 + (i * 5) % 11, 18, 1); }
      A.sloop(P, 120, 80, 0.8, {}); A.sloop(P, 470, 76, 0.7, { stripe: '#2f9a9a' }); A.sloop(P, 720, 84, 0.9, { hull: '#ffe08a' });
    } });
    scene.tile = SEA.mortar(scene.tile, STONE);
  });

  /* ---- MOM'S CHAIR. A crab sits in it. When Kinan comes he gets up, takes the chair along, runs down the quay and jumps into the sea. At the end he is
     already on the beach: he hops down, Mom sits, and his five little ones come out of the sand and carry the two of them, chair and Mom, along beside Kinan ---- */
  function chair(P, x, y, up) { if (up) { P.poly('#8a5c34', [x - 12, y - 4, x + 10, y - 4, x + 10, y - 2, x - 12, y - 2]); P.R('#ffffff', x - 11, y - 7, 20, 3); for (var i = 0; i < 5; i++) P.R('#ff7a6a', x - 11 + i * 4, y - 7, 2, 3); P.ln('#8a5c34', x + 8, y - 5, x + 15, y - 14, 2); P.ln('#ff7a6a', x + 9, y - 7, x + 14, y - 14, 1); return; } P.ln('#8a5c34', x - 10, y - 1, x + 5, y - 8, 2); P.ln('#8a5c34', x + 9, y - 1, x - 5, y - 8, 2); for (i = 0; i < 9; i++) { P.R(i % 3 === 1 ? '#ff7a6a' : '#fff8ea', x - 9 + i * 1.6, y - 9 + i * 0.1, 2, 3); P.R(i % 3 === 1 ? '#ff7a6a' : '#fff8ea', x + 5 + i * 0.9, y - 9 - i * 1.5, 3, 2); } P.R('#8a5c34', x - 10, y - 7, 17, 1); P.ln('#8a5c34', x + 6, y - 7, x + 15, y - 23, 1); }
  function CARRY(o, K, p) {
    p.t++; var i, T0 = 60; if (p.t === 4) K.tone(700, 0.08, { type: 'square', vol: 0.05, slide: 1100 }); if (p.t === 36) { K.tone(196, 0.12, { type: 'triangle', vol: 0.08, slide: 150 }); K.part(p.x - 6, -16, { vx: -0.7, vy: -0.4, g: 0.05, life: 18, size: 1, color: '#f0dcb0' }); }
    if (p.t >= 38 && p.t < 58 && p.t % 4 === 0) { i = p.t / 4 - 9; K.tone(520 + i * 70, 0.07, { type: 'square', vol: 0.045 }); for (var j = 0; j < 6; j++) K.part(p.x - 20 + i * 10, -16, { vx: (j - 2.5) * 0.5, vy: -1.2 - j % 3 * 0.4, g: 0.12, life: 20, size: 1 + j % 2, color: j % 2 ? '#f0dcb0' : '#d8b878' }); }
    if (p.t === T0) { [523, 659, 784].forEach(function (f, n) { K.tone(f, 0.12, { type: 'square', vol: 0.05, at: n * 0.07 }); }); K.pop(p.x - 14, -62, 'HUP!', 40, '#ffe08a'); K.haptic(12); K.say('KINAN', 'Mom? You are moving.', 1.8, true); K.say('MOM', 'I am sitting, Kinan. That is all I know.', 2.4, true); }
    if (p.t < T0 + 8) return;
    p.v += (K.clamp((Math.min(o.stop, K.cx() + 38) - p.x) * 0.06, 0, 3.6) - p.v) * 0.14; p.x += p.v; p.up += ((p.x > o.stop - 3 ? 0 : 1) - p.up) * 0.2; p.step += p.v;   /* they go when he goes, a little ahead of him */
    if (p.v > 0.5 && p.t % 6 === 0) K.part(p.x - 22, -16, { vx: -0.5, vy: -0.5, g: 0.08, life: 14, size: 1, color: '#f0dcb0' });
    if (p.v > 0.5 && p.t % 14 === 0) K.tone([392, 523, 440, 587, 494, 659][(p.n = (p.n || 0) + 1) % 6], 0.09, { type: 'triangle', vol: 0.05 });   /* a little march */
    if (!p.end && p.x > o.stop - 3) { p.end = 1; K.candles(5, p.x, -50); K.pop(p.x - 14, -62, 'AAAH.', 80, '#fff4d8'); [784, 659, 523].forEach(function (f, n) { K.tone(f, 0.16, { type: 'triangle', vol: 0.06, at: n * 0.1 }); }); } if (p.end) p.end++;
  }
  function CARRIED(o, K, p) {
    var P = K.pen, g = K.ctx, t = p.t, f = Math.min(1, t / 26), w = K.clamp((t - 10) / 26, 0, 1), x = p.x, go = p.v > 0.3, y = -16 - Math.round(p.up * 8) - (go && Math.floor(K.t / 5) % 2 ? 1 : 0), i, X; if (!K.seen(x - 60, 160)) return;
    /* the little ones: two behind the chair, three in front of it */
    var little = function (k) { if (t < 38 + k * 4) return; var u = Math.min(1, (t - 38 - k * 4) / 8), hop = p.end ? Math.abs(Math.sin(p.end / 11 + k)) * 7 : 0; K.crab(x - 22 + k * 11, -16 + Math.round((1 - u) * 8) - hop, go, k % 2 ? '#f08a4a' : '#e8583c', 0.62); };
    g.save(); g.beginPath(); g.rect(K.X(x) - 60, -140, 180, 124 + 1); g.clip(); [1, 3].forEach(little);
    if (w >= 1) { X = K.X(x + 1); P.ln('#8a5c34', X + 6, y - 7, X + 14, y - 24, 2); g.save(); g.beginPath(); g.rect(X - 24, y - 70, 48, 62); g.clip(); K.person('mom', x + 2, y - 4, { f: 1 }); g.restore(); chair(P, X, y); P.R('#2b2f45', X - 14, y - 11, 13, 4); P.R('#3a4060', X - 14, y - 11, 13, 1); P.R('#2b2f45', X - 15, y - 9, 3, 7); P.R('#f4f1e8', X - 17, y - 3, 5, 3); }
    else { chair(P, K.X(x), -16); K.person('mom', x - 32 + w * 30, -16 - Math.abs(Math.sin(w * 9.4)) * 3, { f: 1 }); }
    [0, 2, 4].forEach(little); g.restore();
    /* the big one goes in front, and shows the way */
    i = f < 1 ? -Math.sin(f * 3.14) * 26 - (1 - f) * 7 : p.end ? -Math.abs(Math.sin(p.end / 13)) * 9 : t > 34 && t < 62 ? -Math.abs(Math.sin(t / 6)) * 3 : 0; K.crab(x - 1 + f * 41, -16 + Math.round(i), go || f < 1);
  }
  SEA.toy('nassau-chair', {
    build: function (d, base, K) { return { x: (base + d.from) * K.T, y: -32, st: 'sit', t: 0, v: 0, vy: 0, edge: (base + d.to) * K.T, end: (base + d.end) * K.T, stop: (base + d.stop) * K.T, p: null, at: d }; },
    tick: function (o, K) {
      o.t++; if (o.st === 'sit' && K.cx() > o.x - 46 && o.t > 60) { o.st = 'up'; o.t = 0; K.pop(o.x - 6, o.y - 30, '!', 30, '#ff7a6a'); K.tone(700, 0.08, { type: 'square', vol: 0.05, slide: 1100 }); }
      if (o.st === 'up' && o.t > 26) { o.st = 'run'; o.t = 0; }
      if (o.st === 'run') { var far = o.x - K.cx(); o.v += ((far < 120 ? 3.1 : far > 260 ? 0.6 : 2.1) - o.v) * 0.08; o.x += o.v; o.y = o.x > 256 && o.x < 480 ? -48 : -32; if (o.t % 5 === 0) K.part(o.x - 8, o.y, { vx: -0.6, vy: -0.5, g: 0.08, life: 14, size: 1, color: '#f0dcb0' }); if (o.x > o.edge) { o.st = 'jump'; o.vy = -4.2; o.t = 0; K.tone(320, 0.2, { type: 'triangle', vol: 0.08, slide: 700 }); } }
      if (o.st === 'jump') { o.x += 2.2; o.vy += 0.24; o.y += o.vy; if (o.y > 6) { o.st = 'gone'; K.splash(o.x, 5, true); K.snd.splash(); } }
      if (!o.p && K.cx() > o.end - 130 && !K.swim()) { o.p = { t: 0, x: o.end, v: 0, up: 0, step: 0 }; K.say('MOM', 'Number one on my list: sit down. Number two: share the chair.', 3); } if (o.p) CARRY(o, K, o.p);
    },
    mid: function (o, K) {
      var P = K.pen, hop; K.person('mom', o.st === 'sit' || o.st === 'up' ? 9 * 16 + 40 - 84 + 60 : 9 * 16 + 16, -32, { wave: false }); if (o.p) CARRIED(o, K, o.p); else { K.person('mom', o.end - 32, -16, {}); if (K.seen(o.end)) { chair(P, K.X(o.end), -16); K.crab(o.end - 1, -23, false); } }
      if (o.st === 'gone' || !K.seen(o.x)) return; hop = o.st === 'up' ? -Math.abs(Math.sin(o.t / 26 * 3.14)) * 8 : 0;
      if (o.st === 'sit') { chair(P, K.X(o.x), o.y); K.crab(o.x - 1, o.y - 7, false); } else { K.crab(o.x, o.y + hop, o.st !== 'up'); chair(P, K.X(o.x), o.y - 9 + hop + (Math.floor(K.t / 4) % 2), true); }
    },
    again: function () {}, state: function (o) { return { st: o.st, x: Math.round(o.x / 16), carry: o.p ? { t: o.p.t, x: Math.round(o.p.x / 16), end: !!o.p.end } : null }; }
  });

  /* ---- ZOE'S THREE THINGS: goggles (one block deep: easy), the lunch box (the bottom of the harbour), the lantern (in the pit under the boathouse) ---- */
  var DRAW = {
    goggles: function (P, x, y) { P.R('#123a6a', x - 9, y - 4, 18, 8); P.R('#1f5f9a', x - 8, y - 3, 7, 6); P.R('#1f5f9a', x + 1, y - 3, 7, 6); P.R('#a7f0ff', x - 7, y - 2, 5, 4); P.R('#a7f0ff', x + 2, y - 2, 5, 4); P.R('#ffffff', x - 7, y - 2, 2, 1); P.R('#ffffff', x + 2, y - 2, 2, 1); P.R('#ff8468', x - 11, y - 2, 2, 3); P.R('#ff8468', x + 9, y - 2, 2, 3); },
    lunch: function (P, x, y) { P.R('#5a1f2a', x - 9, y - 6, 18, 13); P.R('#ff6a7a', x - 8, y - 5, 16, 11); P.R('#ffa0a8', x - 8, y - 5, 16, 2); P.R('#5a1f2a', x - 8, y, 16, 1); P.R('#ffe08a', x - 2, y - 1, 4, 3); P.R('#5a1f2a', x - 4, y - 9, 8, 1); P.R('#5a1f2a', x - 4, y - 9, 1, 3); P.R('#5a1f2a', x + 3, y - 9, 1, 3); },
    lantern: function (P, x, y, t) { P.glow('#ffe08a', x, y, 40 + Math.sin(t / 17) * 4, 0.5); P.R('#4a3420', x - 5, y - 8, 10, 2); P.R('#4a3420', x - 6, y + 6, 12, 3); P.R('#ffd24a', x - 4, y - 6, 8, 12); P.R('#fff6c8', x - 2, y - 4, 4, 8); P.R('#4a3420', x - 5, y - 6, 1, 12); P.R('#4a3420', x + 4, y - 6, 1, 12); P.R('#4a3420', x - 1, y - 12, 2, 4); }
  };
  SEA.toy('nassau-finds', {
    build: function (d, base, K) { return { list: d.list.map(function (q) { return { k: q[0], x: (base + q[1]) * K.T + 8, y: q[2] * K.T + 6, text: q[3], got: 0 }; }), n: 0, tell: (base + d.tell) * K.T, told: false, hint: 0 }; },
    tick: function (o, K) {
      o.list.forEach(function (q) {
        if (q.got) { q.got++; return; } if (!K.touch2(q, 20, 20)) return; q.got = 1; o.n++; if (q.k === 'goggles') { K.S.opt.goggles = true; } K.candles(5, q.x, q.y); K.sparks(q.x, q.y, 16, ['#fff6c8', '#8ff2e2', '#ffd24a']); [523, 659, 784, 1047].forEach(function (f, i) { K.tone(f, 0.14, { type: 'square', vol: 0.05, at: i * 0.07 }); }); K.say('ZOE', q.text, 3.4);
      });
      if (o.hint < 1 && K.cx() > 51 * 16) { o.hint = 1; K.toast(K.key('Hold <b>▼</b> to dive. <b>JUMP</b> brings you up and out', 'Hold <b>↓</b> to dive. <b>SPACE</b> brings you up and out'), 3600); }
      if (o.hint < 2 && K.cx() > 181 * 16) { o.hint = 2; K.toast(K.key('<b>KICK</b> under water: the dolphin kick. It goes where you hold', '<b>X</b> under water: the dolphin kick. It goes where you hold'), 3600); }
      if (!o.told && K.cx() > o.tell) { o.told = true; K.say('ZOE', o.n === 3 ? 'Goggles, lunch, lantern. All three! You are nearly as good as me. Nearly.' : o.n === 2 ? 'Good morning again! You found two of my three things. The sea can keep the rest until tomorrow.' : o.n ? 'Good morning again! You found one of my three things. The sea can keep the rest until tomorrow.' : 'You swam right past my things! Never mind. The sea will look after them.', 3.6); }
    },
    below: function (o, K) { return o.list.some(function (q) { return !q.got && Math.abs(q.x - K.cx()) < 60 && q.y > K.cy() + 20; }); },
    mid: function (o, K) { o.list.forEach(function (q, i) { if (!K.seen(q.x)) return; var up = q.got ? Math.min(26, q.got * 1.2) : Math.sin(K.t / 24 + i) * 2; if (q.got > 46) return; if (!q.got) K.pen.glow('#fff6c8', K.X(q.x), q.y, 22 + Math.sin(K.t / 15) * 3, 0.28); DRAW[q.k](K.pen, K.X(q.x), Math.round(q.y - up), K.t); if (!q.got && K.t % 90 < 18) K.pen.star('#ffffff', K.X(q.x) + 8, Math.round(q.y - 8), K.t % 90 < 9 ? 1 : 2); }); },
    state: function (o) { return { n: o.n, got: o.list.map(function (q) { return !!q.got; }) }; }
  });

  /* ---- THE BELLS AND THE SEA GATE: each bell, rung with a dolphin kick, lets one chain go; the third lifts the gate ---- */
  SEA.toy('nassau-bells', {
    build: function (d, base, K) { var T = K.T, g = d.gate; for (var c = g[0]; c <= g[1]; c++) K.wall(base + c, g[2], g[3], true); return { bells: d.bells.map(function (q, i) { return { x: (base + q[0]) * T + 8, y: q[1] * T + 8, i: i, on: false, sw: 0, v: 0, t: 0 }; }), n: 0, c0: base + g[0], c1: base + g[1], r0: g[2], r1: g[3], up: 0, open: false, cam: 0 }; },
    tick: function (o, K) {
      o.bells.forEach(function (b) {
        b.v += -b.sw * 0.03; b.v *= 0.97; b.sw += b.v; if (b.t > 0) b.t++; if (Math.abs(K.cx() - b.x) > 60) return;
        if (K.kicked(b, 30, 34)) { b.v += (K.q.dx || 1) * 0.16; K.snd.bell([392, 494, 587][b.i]); for (var i = 0; i < 14; i++) K.bubble(b.x + (Math.random() - 0.5) * 20, b.y + (Math.random() - 0.5) * 20, Math.random() < 0.3 ? 2 : 1, (Math.random() - 0.5) * 2.4, -Math.random()); b.t = 1; if (!b.on) { b.on = true; o.n++; K.candles(3, b.x, b.y - 10); K.toast(o.n < 3 ? '<b>DING!</b> ' + (3 - o.n) + (o.n === 2 ? ' bell' : ' bells') + ' to go' : '<b>THE SEA GATE IS OPEN!</b>', 2000); if (o.n === 3) { K.say('ZOE', 'Hear that? That is the whole harbour saying good morning.', 3); [392, 494, 587, 784].forEach(function (f, i) { K.tone(f, 0.5, { type: 'sine', vol: 0.06, at: 0.4 + i * 0.16 }); }); } } }
        else if (K.touch2(b, 14, 18) && Math.abs(b.v) < 0.02) { b.v += K.P.vx * 0.012; if (!b.on && K.once('bell' + b.i)) K.toast(K.key('<b>KICK</b> the bell!', '<b>X</b>: kick the bell!'), 1600); }
      });
      if (o.n === 3 && o.up < 1) { o.up = Math.min(1, o.up + 1 / 150); if (K.t % 9 === 0) K.noise(0.08, { filter: 'lowpass', freq: 420, vol: 0.06 }); var free = o.r1 - Math.floor(o.up * (o.r1 - o.r0 + 1)) + 1; for (var c = o.c0; c <= o.c1; c++) K.wall(c, Math.max(o.r0, free), o.r1, false); if (o.up >= 1) { o.open = true; for (c = o.c0; c <= o.c1; c++) K.wall(c, o.r0, o.r1, false); } }
    },
    below: function (o, K) { return o.bells.some(function (b) { return !b.on && Math.abs(b.x - K.cx()) < 50 && b.y > K.cy() + 24; }); },
    back: function (o, K) {   /* the gate: heavy green timbers, three chains with a lamp each */
      var P = K.pen, x = K.X(o.c0 * 16), w = (o.c1 - o.c0 + 1) * 16, y0 = o.r0 * 16, h = (o.r1 - o.r0 + 1) * 16, up = Math.round(o.up * (h - 6)); if (!K.seen(o.c0 * 16, 60)) return;
      P.R('#7f9aa0', x - 34, y0, 30, h); P.R('#7f9aa0', x + w + 4, y0, 30, h); for (var r = 0; r < h / 12; r++) for (var i = 0; i < 2; i++) { P.R(['#b8ccc8', '#a8c0be'][(r + i) % 2], x - 33 + i * 15 - (r % 2) * 3, y0 + r * 12 + 1, 13, 10); P.R(['#b8ccc8', '#a8c0be'][(r + i) % 2], x + w + 5 + i * 15 + (r % 2) * 2, y0 + r * 12 + 1, 13, 10); }
      P.clip(x - 4, y0, w + 8, h, function () { P.R('#143a36', x - 2, y0 - up, w + 4, h); for (var i = 0; i < 4; i++) { P.R(['#2f7a68', '#38907a'][i % 2], x - 1 + i * 8.5, y0 - up + 1, 8, h - 2); P.R('#5ab89a', x - 1 + i * 8.5, y0 - up + 1, 1, h - 2); } for (i = 0; i < 6; i++) { P.R('#143a36', x - 2, y0 - up + 14 + i * 38, w + 4, 6); P.R('#c8a050', x - 1, y0 - up + 15 + i * 38, w + 2, 3); for (var q = 0; q < 4; q++) P.R('#fff0b0', x + 3 + q * 9, y0 - up + 16 + i * 38, 1, 1); } });
    },
    mid: function (o, K) {
      var P = K.pen; if (K.seen(o.c0 * 16, 40)) o.bells.forEach(function (b, i) { var x = K.X(o.c0 * 16) - 1 + i * 13, y = o.r0 * 16 + 12 - 2; P.R('#2b3a4a', x, y - 8, 8, 10); P.R(b.on ? '#8ff06a' : '#5a3a3a', x + 1, y - 7, 6, 8); if (b.on) { P.R('#f0ffe0', x + 2, y - 6, 2, 3); P.glow('#8ff06a', x + 4, y - 3, 14, 0.5); } });
      o.bells.forEach(function (b) {
        if (!K.seen(b.x)) return; var x = K.X(b.x), y = b.y, a = b.sw, top = b.i === 1 ? 8 * 16 : 2, cs = Math.cos(a), sn = Math.sin(a), at = function (u, v) { return [x + u * cs - (v + 14) * sn, y - 14 + u * sn + (v + 14) * cs]; };
        if (b.i !== 1) { var f = Math.sin(K.t / 33 + b.x / 41) * 1.5; P.R('#2b3a4a', x - 9, f - 8, 18, 14); P.R('#ff7a5a', x - 8, f - 7, 16, 12); P.R('#fff4e0', x - 8, f - 3, 16, 4); P.R('#ffb09a', x - 8, f - 7, 16, 1); P.R('#2b3a4a', x - 1, f - 16, 2, 9); P.R('#ffd24a', x + 1, f - 16, 7, 5); top = f + 6; }
        for (var q = top; q < y - 14; q += 4) { P.R('#4a5a6a', x - 1, q, 2, 3); P.R('#a8bcc8', x - 1, q, 1, 1); }
        var body = [[-3, -14], [3, -14], [6, -6], [8, 6], [12, 10], [-12, 10], [-8, 6], [-6, -6]], O = [], I = []; body.forEach(function (p) { var s = at(p[0] * 1.14, p[1] * 1.08), t = at(p[0], p[1]); O.push(s[0], s[1]); I.push(t[0], t[1]); }); if (b.t > 0 && b.t < 40) P.glow('#ffe08a', x, y, 20 + b.t, 0.7 - b.t / 60); else if (!b.on) P.glow('#ffe08a', x, y, 26 + Math.sin(K.t / 14) * 3, 0.28);
        P.poly('#4a2f10', O); P.poly(b.on ? '#ffd860' : '#e0a83a', I); var k1 = at(-5, 4), k2 = at(-3, -8), c = at(a * 6, 13); P.ln('#fff4b8', k2[0], k2[1], k1[0], k1[1], 2); P.disc('#4a2f10', c[0], c[1], 3); P.disc('#c88a2a', c[0], c[1], 2);
      });
    },
    state: function (o) { return { n: o.n, open: o.open }; }
  });

  /* ---- THE TURTLE: she waits on the other side of the gate. When he is there she glides beside him, a little ahead, as fast as he likes, and her wake carries
     him. She goes along until the water is shallow; then she turns round, comes up for air, and goes home. Nobody rides her ---- */
  function turtle(P, x, y, a, t, f, k) {   /* a: tilt, k: size */
    var R = function (u, v) { u *= k; v *= k; return [x + (u * Math.cos(a) - v * Math.sin(a)) * f, y + u * Math.sin(a) + v * Math.cos(a)]; }, poly = function (c, l) { var o = []; l.forEach(function (p) { var q = R(p[0], p[1]); o.push(q[0], q[1]); }); P.poly(c, o); }, w = Math.sin(t / 15), w2 = Math.sin(t / 15 - 0.7), O = '#16342e';
    /* the far fins, the tail */
    poly('#3f7a5a', [[10, 3], [16, 5 + w2 * 9], [12, 13 + w2 * 14], [7, 8]]); poly('#3f7a5a', [[-14, 4], [-20, 8 - w * 4], [-22, 11 - w * 5], [-13, 8]]); poly(O, [[-19, 1], [-25, 4], [-18, 6]]);
    /* head */
    poly(O, [[15, -4], [21, -8], [29, -7], [31, -2], [27, 3], [17, 4]]); poly('#8fc88a', [[16, -3], [22, -7], [28, -6], [30, -2], [26, 2], [17, 3]]); poly('#5f9a68', [[21, -7], [28, -6], [28, -4], [21, -4]]); var e = R(26, -3); P.R('#0d1a20', e[0] - 1, e[1] - 1, 2, 2); P.R('#ffffff', e[0], e[1] - 1, 1, 1); var m = R(29, 0); P.R('#3f6a4a', m[0] - 2, m[1], 3, 1);
    /* the shell */
    poly(O, [[-20, 3], [-17, -7], [-8, -14], [4, -15], [14, -10], [18, -2], [17, 5], [4, 9], [-12, 8]]); poly('#b87a3a', [[-18, 2], [-16, -6], [-7, -12], [4, -13], [13, -9], [16, -2], [15, 3], [3, 6], [-12, 5]]); poly('#e8c88a', [[-18, 3], [-12, 5], [3, 6], [15, 3], [16, 5], [4, 8], [-12, 7]]);
    [[[-14, -1], [-12, -7], [-6, -10], [-4, -3], [-8, 2]], [[-4, -11], [4, -12], [6, -4], [-1, -3]], [[6, -11], [12, -8], [14, -2], [8, -3]], [[-5, -1], [5, -2], [6, 4], [-5, 4]]].forEach(function (q, i) { poly(['#d89a4a', '#e8b060', '#d89a4a', '#c88a40'][i], q); }); poly('#f4cc80', [[-3, -10], [3, -11], [4, -9], [-3, -8]]);
    /* the near fin, long as a wing */
    poly(O, [[9, 3], [15, 2], [13, 12 + w * 13], [4, 25 + w * 12], [-1, 25 + w * 10], [4, 12 + w * 8]]); poly('#8fc88a', [[10, 4], [14, 3], [12, 12 + w * 12], [4, 23 + w * 12], [1, 23 + w * 10], [6, 12 + w * 8]]); poly('#5f9a68', [[11, 6], [13, 6], [9, 15 + w * 12], [6, 17 + w * 11]]); poly(O, [[-13, 4], [-10, 5], [-15, 12 - w * 7], [-20, 14 - w * 8]]); poly('#8fc88a', [[-13, 5], [-11, 5], [-15, 11 - w * 7], [-18, 13 - w * 8]]);
  }
  SEA.toy('nassau-turtle', {
    build: function (d, base, K) { return { x: (base + d.start[0]) * K.T, y: d.start[1] * K.T, x0: (base + d.start[0]) * K.T, y0: d.start[1] * K.T, until: (base + d.until) * K.T, st: 'wait', t: 0, vx: 0, vy: 0, a: 0, f: 1, n: 0 }; },
    pre: function (o, K) { if (o.st === 'swim' && K.swim() && Math.abs(K.cx() - o.x) < 70 && Math.abs(K.cy() - o.y) < 60 && K.input.right) K.push(0.75, 0); },   /* her wake */
    tick: function (o, K) {
      o.t++; var cx = K.cx(), cy = K.cy();
      if (o.st === 'wait') { o.y = o.y0 + Math.sin(o.t / 40) * 5; if (K.swim() && Math.abs(cx - o.x) < 84) { o.st = 'swim'; o.t = 0; K.tone(392, 0.4, { type: 'sine', vol: 0.05 }); K.tone(587, 0.6, { type: 'sine', vol: 0.05, at: 0.2 }); } return; }
      if (o.st === 'swim') {
        var tx = Math.max(o.x, cx + 34), ty = Math.max(44, Math.min(118, cy - 22)); if (!K.swim()) ty = 60; o.vx += (Math.max(0.25, Math.min(3.4, (tx - o.x) * 0.05)) - o.vx) * 0.06; o.vy += (Math.max(-1.2, Math.min(1.2, (ty - o.y) * 0.03)) - o.vy) * 0.05; o.x += o.vx; o.y += o.vy + Math.sin(o.t / 15) * 0.18; o.a += (Math.atan2(o.vy, Math.max(0.6, o.vx)) - o.a) * 0.06;
        if (o.t % 22 === 0 && o.vx > 0.8 && !K.lite) K.bubble(o.x + 24, o.y - 4, 1, 0, -0.4); if (Math.abs(cx - o.x) < 80 && o.t % 96 === 60) { K.tone([523, 587, 659, 784, 880][o.n++ % 5], 0.7, { type: 'sine', vol: 0.035 }); }
        if (o.x > o.until) { o.st = 'home'; o.t = 0; if (K.once('turtle')) K.say('KINAN', 'She has to go home. Bye, turtle. Good... morning!', 2.6); }
        return;
      }
      if (o.st === 'home') { if (o.t < 60) o.vx *= 0.95; else { o.f = -1; o.vx += (-1.3 - o.vx) * 0.03; } o.vy += ((o.t < 200 ? (22 - o.y) * 0.02 : (70 - o.y) * 0.01) - o.vy) * 0.05; o.x += o.vx; o.y += o.vy; o.a += (Math.atan2(o.vy, Math.abs(o.vx) + 0.7) - o.a) * 0.05; if (o.t === 150) { K.splash(o.x, 2); } if (o.x < o.x0 - 200) o.st = 'gone'; }
    },
    again: function (o) { if (o.st !== 'gone') { o.st = 'wait'; o.x = o.x0; o.y = o.y0; o.vx = o.vy = o.a = 0; o.f = 1; } },
    mid: function (o, K) { if (o.st !== 'gone' && K.seen(o.x, 60)) turtle(K.pen, K.X(o.x), o.y, o.a, o.t + (o.st === 'wait' ? 0 : 0), o.f, 1.15); },
    state: function (o) { return { st: o.st, x: Math.round(o.x / 16) }; }
  });
})();
