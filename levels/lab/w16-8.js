/* ============================================================================
   WORLD 16, THE MOON, LEVEL 8: FORTY FEET (a test level, never on the map: ?lab=w16-8)
   Something marches, far away, and sings: ONE and TWO, and HOLD the ROPE! At the last word the whole Moon hops (space/moon.js, FORTY FEET). Whoever jumps WITH it goes twice as high.
     A  the hop        cheeses asleep, and a wall that is too high for a jump. On ROPE! it isn't
     B  the hill       cheeses come rolling down. Over them, or on top: there he is carried back
     C  the hot pot    the cheeses swim against him. Short gaps, and one that only opens on ROPE!
     D  the stairs     cheeses falling down them. One wall on ROPE!, and one that is only low enough from the back of a cheese
     E  the six         a row of big ones, one in its place at every ROPE!. The gold: stay on one longer than you'd like
     F  the house       bigger than all of them. It rolls the other way; two towers (bars 5 and 8) open for the late one only
   Ground is row 12, then 3, up the hill to -5, up the stairs to -32.
   ============================================================================ */
(function () {
  var W = 640, h = [], c; for (c = 0; c < W; c++) h.push(c < 34 ? 192 : c < 60 ? null : c < 70 ? 48 : c < 78 ? 48 - 8 * (c - 69) : c < 89 ? -16 : c < 97 ? -16 - 8 * (c - 88) : c < 112 ? -80 : null);
  var C = [], row = function (c0, r, n, s) { for (var k = 0; k < n; k++) C.push([c0 + k * (s || 1), r]); }, up = function (c, r0, n, s) { for (var k = 0; k < n; k++) C.push([c, r0 - k * (s || 2)]); };
  up(31, 7, 4); row(38, 1, 4, 2); row(72, -3, 3, 2); row(82, -6, 3, 2); row(92, -8, 3, 2); row(120, -10, 3); row(139, -16, 5); row(143, -14, 4); row(156, -10, 3); up(179, -10, 4); C.push([187, -17], [188, -20], [189, -23], [190, -26], [192, -28]); row(195, -30, 4, 2); row(236, -43, 4); row(252, -44, 4); [1, 2, 5, 8].forEach(function (b) { var c0 = Math.round(284.5 + 9 + 18 * (b - 1) + 18), f = b < 3 ? -30 : -28; [[-3, -17], [-1, -18], [1, -18], [3, -17]].forEach(function (q) { C.push([c0 + q[0], f + q[1]]); }); }); row(495, -28, 4, 2); up(50, -4, 1);
  KinanLevels.register({
    id: 'lab-w16-8', world: 0, name: 'FORTY FEET', theme: 500, up: 60, floaty: true, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'FORTY FEET', cols: W, heights: h,
      solid: [[34, 3, 59, 14], [169, -5, 180, 14], [181, -14, 192, 14], [193, -27, 204, 14], [205, -32, 227, 14], [273, -32, 299, 14], [300, -30, 333, 14], [334, -28, 343, 14], [349, -28, 379, 14], [385, -28, 397, 14], [403, -28, 433, 14], [438, -26, W - 1, 14], [222, -45, 227, -45], [139, -14, 143, -14], [197, -40, 200, -40]], tiles: { gift: [[224, -49, 'gold']] }, s2checkpoints: [[36, 3], [108, -5], [170, -5], [207, -32], [276, -32]],
      candles: C, goldenCandle: { col: 224, row: -49 }, secrets: [{ col: 50, row: -9, kind: 'skill', prize: 'heart' }, { col: 199, row: -41, kind: 'skill', prize: 'heart' }],
      moon: {
        tints: [[205, W - 1, 'dawn']], scene: [['town', 10], ['scope', 50], ['post', 104], ['town', 172], ['lander', 210], ['town', 469]],
        feet: { house: { low: [[4, 10], [4, 76], [6, 76], [7, 10], [7, 76]], tall: [1, 2, 5, 8], late: [5, 8] }, cues: 525, talks: [[37, [3, 4, 5]], [169.5, [6, 7]]], from: 9, end: 513, fin: 464, late: 169, wall: [181, 193],
          wheels: [[18, 12, 13], [24, 12, 18], [47, 3, 15],
            [84, -1, 13, 1.1, 104, 62], [100, -5, 17, 1.1, 104, 62],
            [118, -2.2, 22, 0.7, 169, 111, 1], [126, -2.6, 18, 0.7, 169, 111, 1, null, 1], [134, -2.2, 26, 0.7, 169, 111, 1], [148, -2.2, 22, 0.7, 169, 111, 1], [156, -2.2, 26, 0.7, 169, 111, 1],
            [188, -14, 16, 0.8148, 218.5, 185.5, 0, 186.5], [199, -27, 16, 0.8148, 218.5, 185.5, 0, 197.5], [210, -32, 16, 0.8148, 218.5, 185.5, 0, 208.5],
            [243.1, -29.25, 39, 1.0864, 272, 228, 1, 243.1], [250.4, -29.44, 35, 1.0864, 272, 228, 1, 250.43], [257.8, -29, 43, 1.0864, 272, 228, 1, 257.77], [265.1, -29.4, 37, 1.0864, 272, 228, 1, 265.1], [271, -29.1, 41, 1.0864, 272, 228, 1, 272.4, 1], [235.8, -29.44, 35, 1.0864, 272, 228, 1, 235.77], [86, -4, 15, 1.1, 104, 62], [284.5, -32, 50]],
          pots: [[112, 168, -4], [228, 272, -31]],
          prints: [[10, 513]] },
        squeaks: [[13, 11, 'stand'], [28, 11, 'peek'], [40, 2, 'peek'], [56, 2, 'hat'], [106, -6, 'stand'], [173, -6, 'peek'], [209, -33, 'hat'], [276, -33, 'stand'], [483, -27, 'hat'], [489, -27, 'photo']],
        props: [['truck', -1, 11], ['lamp', 15, 11], ['lamp', 36.6, 2], ['dad', 177.4, -6], ['lamp', 182.2, -15], ['lamp', 212, -33], ['lamp', 275, -33], ['mom', 479, -27], ['dad', 481, -27], ['lamp', 487, -27], ['lamp', 503, -27]]
      },
      talk: [
        [11, 'SQUEAK', 'That\'s IT! That\'s the feet! Squeak!', 1.8],
        [21, 'SQUEAK', 'ROPE means HOP! Jump WITH it! Squeak!', 2.4],
        [106, 'SQUEAK', 'Hot cheese! Don\'t stand still up there! Squeak!', 2.2],
        [537, 'KINAN', 'GLITCHY! ARE YOU UP THERE? HEY!', 1.9, 'now'], [541, 'KINAN', '...It takes SMALL steps.', 1.7, 'now'], [545, 'SQUEAK', 'FORTY of them! Squeak!', 1.5, 'now'],
        [549, 'KINAN', 'One of them\'s always late.', 1.1, 'now'], [553, 'DAD', 'That\'d be me.', 1.3, 'now'],
        [569, 'KINAN', 'That\'s not a cheese. That\'s a HOUSE.', 1.8, 'now'], [573, 'SQUEAK', 'Shh! It\'s ASLEEP! Squeak!', 1.5, 'now'], [577, 'MOM', 'Whoever that is, they\'ve got good rhythm.', 2, 'now'],
        [581, 'SQUEAK', 'You woke up the HOUSE! Squeak!', 1.6, 'now'], [585, 'SQUEAK', 'It rolls the OTHER way! Walk BACK! Squeak!', 2, 'now'],
        [589, 'SQUEAK', 'Towers on ROPE! Planks any time! Squeak!', 2, 'now'], [593, 'KINAN', 'We\'re catching UP! WAIT FOR ME!', 1.8, 'now'], [597, 'SQUEAK', 'No door! Get on it from ABOVE! Squeak!', 2, 'now'],
        [561, 'DAD', 'It rolls back, so keep walking! Like you\'ve forgotten something.', 2.6, 'now'],
        [565, 'SQUEAK', 'Too high! From the CHEESE it isn\'t! Squeak!', 2.4, 'now']
      ],
      goal: { col: 509, row: -27 }
    }]
  });
})();
