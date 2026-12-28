/* ============================================================================
   WORLD 16, THE MOON, LEVEL 4: THE LONG WALKERS (a test level, never on the map: ?lab=w16-4)
   The Stilts: very tall, very quiet, very polite, and slow (space/moon.js, THE LONG WALKERS). He climbs them like houses.
     A  the boots      two enormous boots stand there. They walk off. He steps on one and rides over two craters full of glass
     B  the crossing   cold feet: six boots stamp in time, left, right, and he has to get through under them. Then the button: hit it, WAIT, and it says WALK
     C  the dust sea   one long walk on one of them: knee, case, hat, while lamps come at him on every floor. He has to change floors in time
     D  the waiting    they sit with one leg over the other. A little hammer on the knee, a light runs down the shin, and two beats later: BOING
     E  hat to hat     they pace up and down a canyon and greet whenever they meet: only then the hats come close enough. (What does he keep under that hat?)
     F  the Tall One   a slam on a hat throws him up to a knee thirty rows high. One slam there, and the race is on: he against the light, all the way down the shin,
                       and whoever is on the boot in time gets the longest kick on the Moon
   Ground is row 12, the cliff and all after it row -6.
   ============================================================================ */
(function () {
  var W = 512, h = [], c; for (c = 0; c < W; c++) h.push(192);
  var pit = function (a, b) { for (var k = a; k <= b; k++) h[k] = null; };
  pit(24, 35); pit(41, 53); pit(114, 170); pit(190, 211); pit(234, 257); pit(274, 369); pit(404, 467);
  var C = [], up = function (c, rs) { rs.forEach(function (r) { C.push([c, r]); }); }, row = function (c0, r, n, s) { for (var k = 0; k < n; k++) C.push([c0 + k * (s || 1), r]); };
  var arc = function (c0, c1, r, top, s) { for (var k = c0; k <= c1; k += s || 2) { var f = (k - c0) / (c1 - c0) * 2 - 1; C.push([k, Math.round(top + (r - top) * f * f)]); } };
  arc(18, 31, 8, 5); arc(32, 45, 8, 5); arc(46, 59, 8, 5); row(82, 11, 1); row(90, 11, 1); up(79, [2, 0]); up(87, [2, 0]);
  row(118, -2, 3); arc(122, 128, -10, -13); row(131, -8, 4); row(143, -2, 6); row(152, -8, 4); arc(157, 163, -10, -13);
  [[190, -14], [193, -18], [196, -22], [199, -24], [202, -24], [205, -20], [208, -16], [211, -11]].forEach(function (q) { C.push(q); });
  [[236, -18], [239, -21], [242, -24], [245, -25], [248, -25], [251, -24], [254, -20], [257, -17], [260, -13]].forEach(function (q) { C.push(q); });
  arc(280, 286, -10, -13); arc(287, 293, -10, -13); row(323, -8, 5); up(311, [-13, -15, -17, -19]); row(316, -2, 5); arc(343, 349, -10, -13); arc(357, 365, -15, -18);
  [[398, -29], [398, -27], [398, -25], [395, -21], [395, -19], [395, -17], [396, -15]].forEach(function (q) { C.push(q); });
  [[412, -25], [415, -29], [418, -32], [422, -35], [425, -36], [429, -36], [432, -34], [435, -32], [438, -29], [441, -26], [444, -23], [447, -20], [450, -17], [453, -14], [456, -11], [459, -9], [462, -6], [465, -3], [468, 0], [471, 3]].forEach(function (q) { C.push(q); });
  KinanLevels.register({
    id: 'lab-w16-4', world: 0, name: 'THE LONG WALKERS', theme: 500, up: 56, floaty: true, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'THE LONG WALKERS', cols: W, heights: h,
      solid: [[24, 14, 35, 14], [41, 14, 53, 14], [171, -6, 189, 11], [212, -6, 233, 11], [258, -6, 273, 11], [370, -6, 403, 11]],
      tiles: {}, s2checkpoints: [[64, 12], [105, 12], [174, -6], [216, -6], [261, -6], [373, -6]],
      candles: C, goldenCandle: { col: 306, row: -7 }, secrets: [{ col: 38, row: -14, kind: 'skill', prize: 'heart' }, { col: 225, row: -27, kind: 'skill', prize: 'candles' }],
      moon: {
        haze: [[190, 211, 5], [234, 257, 5], [404, 467, 5]],
        tints: [[370, 511, 'dawn']],
        scene: [['lander', 20], ['town', 64], ['scope', 110], ['post', 182], ['town', 226], ['lander', 262], ['scope', 380], ['town', 482]],
        rooms: [[174, -3, 179, -1, 'books'], [181, 0, 186, 2, 'tub'], [214, -3, 219, -1, 'kitchen'], [224, -2, 229, 0, 'bed'], [377, -3, 382, -1, 'tv']],
        windows: [[173, 2], [188, -3], [177, 4, 'empty'], [184, 6], [213, 2], [221, -3], [232, 1, 'empty'], [227, 4], [260, -2], [264, 2, 'empty'], [372, 0], [386, -2], [394, 1], [400, -3, 'empty']],
        walkers: {
          list: [
            { k: 'ride', col: 14, n: 7, tap: true },
            { k: 'stamp', col: 78 }, { k: 'stamp', col: 85, off: 27 }, { k: 'stamp', col: 92.5, off: 60 },
            { k: 'ride', col: 108, n: 8, quick: 1.2, light: true, high: true },
            { k: 'sit', col: 181, row: -7, doctor: true, kick: [4.2, 10] }, { k: 'sit', col: 225, row: -7, kick: [3.9, 10.4] },
            { k: 'meet', col: 280, n: 2, has2: 'scarf', quick: 1.35, rest: 40, deep: 11, high: true }, { k: 'meet', col: 308, n: 3, quick: 1.35, rest: 40, deep: 11, high: true, gold: true }, { k: 'meet', col: 343, n: 3, mind: 2, has2: 'brolly', quick: 1.35, rest: 40, deep: 11, high: true },
            { k: 'sit', col: 380, row: -7, z: 2.7, shin: 122, long: 5, kick: [6.4, 12.4] }, { k: 'stand', col: 386, row: -7, up: true },
            { k: 'salute', col: 426, deep: -10 }, { k: 'salute', col: 439, deep: -7 }, { k: 'salute', col: 451, deep: 2 }, { k: 'salute', col: 461, deep: 12 }
          ],
          glass: [[24, 35, 13], [41, 53, 13]], dust: [[114, 170, 11]],
          lamps: [[125, -8, 5], [128.5, 8, 9], [132.5, -3, 9], [132.5, -1, 2], [139.5, 2, 9], [139.5, 5, 3], [139.5, 8, 3], [146.5, -14, 3], [146.5, -12, 2], [146.5, -10, 2], [146.5, -8, 2], [153.5, -3, 9], [153.5, -1, 2], [160.4, -8, 5], [160.4, -2, 4],
            [250, -19, 6], [250, -16, 3], [250, -13, 3],
            [283.4, -8, 5], [290.5, -8, 5], [318.5, -14, 3], [318.5, -12, 2], [318.5, -10, 2], [318.5, -8, 2], [325.5, -3, 9], [325.5, -1, 2], [346.6, -8, 5, 34],
            [361, -14, 3], [361, -12, 2], [361, -10, 2], [361, -8, 2], [361, -6, 2], [361, -4, 2], [361, -2, 2], [361, 0, 2],
            [395, -27, 3], [396.4, -27, 3], [397.8, -19.5, 3], [399.2, -19.5, 3]],
          boards: [[4, 5, 'MIND THE FEET'], [97, 5, 'SLAM. THEN WAIT.'], [116, -2, 'MIND THE LAMPS'], [172, -14, 'WAITING ROOM'], [259, -13, 'PLEASE GREET'], [374, -14, 'THE TALL ONE']], light: [101, 11]
        },
        stuck: { 20: 900, 102: 500, 107: 500, 184: 700, 228: 500, 268: 900, 384: 700, 390: 1500 },
        squeaks: [[22, 11, 'peek'], [39, 11, 'photo'], [57, 11, 'hat'], [67, 11, 'stand'], [74, 11, 'peek'], [82, 11, 'peek'], [90, 11, 'peek'], [103, 11, 'score'], [172, -7, 'lunch'], [177, -7, 'ouch'], [179, -7, 'hat'], [217, -7, 'stand'], [231, -7, 'peek'], [264, -7, 'hat'], [372, -7, 'photo'], [400, -7, 'peek'], [474, 11, 'peek'], [484, 11, 'hat'], [501, 11, 'photo']],
        props: [['chenoa', 8.4, 11], ['rock', 38, 11], ['lamp', 59, 11], ['mom', 107.6, 11], ['dad', 98.6, 11], ['lamp', 219, -7], ['rock', 262, -7], ['rock', 397, -7], ['lamp', 471, 11], ['chenoa', 491, 11], ['mom', 493.4, 11], ['dad', 500, 11], ['lamp', 505, 11]]
      },
      talk: [
        [6, 'CHENOA', 'Stand still! No, not you. HIM! ...He\'s too tall for my page.', 3],
        [20, 'CHENOA', 'Hop on a boot! It goes where it goes!', 2.2],
        [71, 'RADIO', 'TWO BY TWO, PLEASE. MIND THE SMALL ONES.', 2.4],
        [102, 'SQUEAK', 'Hit the button! Then WAIT! Squeak!', 2.2],
        [107, 'SQUEAK', 'Up his leg! Boot, knee, case, hat! Squeak!', 2.4],
        [109, 'MOM', 'Excuse me! Hello! That is my SON on you!', 2.6, 'now'],
        [128, 'STILT', '...Is there... a draught?', 2.6, 'now'],
        [174, 'SQUEAK', 'Next, please! Knees up! Squeak!', 2, 'now'],
        [184, 'SQUEAK', 'Hit the KNEE. Be on the BOOT. Squeak!', 2.4],
        [228, 'SQUEAK', 'Knee first, then the boot! Squeak!', 2.2],
        [268, 'SQUEAK', 'Hop on his hat! He won\'t mind! Squeak!', 2.2],
        [298, 'KINAN', 'WHOA! ...Good morning!', 1.2, 'now'],
        [376, 'KINAN', 'Whose BOOT is that?', 1.8, 'now'],
        [384, 'SQUEAK', 'Up on the small one\'s hat! Then hit it! Squeak!', 2.6],
        [390, 'SQUEAK', 'Hit the knee, then RACE the light down! Squeak!', 2.8],
        [488, 'MOM', 'Kinan! Did that man KICK you?', 2.2, 'hold'],
        [488, 'KINAN', 'He was very POLITE about it!', 2.2, 'hold'],
        [488, 'STILT', '...What... son?', 3, 'hold']
      ],
      goal: { col: 497, row: 11 }
    }]
  });
})();
