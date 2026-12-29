/* ============================================================================
   WORLD 17, MARS, LEVEL 8: THE SPIN CYCLE (a test level, never on the map: ?lab=w17-8)
   Right through the drum while it's running (space/moon.js, THE SPIN CYCLE).
     A  the way in          past the neighbours' machines
     B  WASH                one turn in 16 beats. Run against it, or go up and come down like the washing. Bubbles to hop on
     C  RINSE               12 beats. Wet jeans come down like whales, and Same comes round once a turn: jump, and he goes by underneath
     D  SPIN                8 beats. Now the wall is floor, too: right over the top
     E  very clean and very dizzy
   ============================================================================ */
(function () {
  var W = 260, h = [], c, hole = function (c) { return c >= 14 && c < 18 || c >= 24 && c < 28 || c >= 50 && c < 62 || c >= 78 && c < 81 || c >= 86 && c < 89 || c > 126; }; for (c = 0; c < W; c++) h.push(hole(c) ? null : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  C.push([14, 8], [15, 7], [16, 7], [17, 8], [24, 8], [25, 7], [26, 7], [27, 8]); row(33, 43, 9, 2); C.push([71, 7], [73, 8], [78, 8], [79, 7], [80, 8], [86, 8], [87, 7], [88, 8]); row(100, 108, 9, 2);
  KinanLevels.register({
    id: 'lab-w17-8', world: 0, name: 'THE SPIN CYCLE', theme: 500, up: 14, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'THE SPIN CYCLE', cols: W, heights: h,
      solid: [[43, -14, 44, 7], [49, -14, 49, 7], [62, -14, 63, 7], [96, -14, 97, 6]],
      s2checkpoints: [[40, 11], [66, 11]],
      candles: C, tiles: {}, goldenCandle: { col: 56, row: 4 },
      moon: {
        mars: true, ring: false,
        same: { cues: 150, at: [3, 11], met: true, len: 100 },
        spin: { c: 56, wall: 96, lands: 69, easy: [[90, 4], [180, 4], [0, 28], [90, 28], [-90, 4], [180, 4]], lamps: [[[72, 6], [-72, 6], [0, 88], [92, 30]], [[128, 6], [-80, 6], [0, 70], [100, 6], [-84, 26]], [[90, 4], [180, 24], [-90, 28], [0, 28], [150, 4], [90, 28], [0, 4], [-90, 28], [180, 4]]] },
        props: [['truck', 8, 11], ['mom', 40, 11], ['dad', 42, 11], ['annie', 67, 11], ['shad', 69, 11], ['mom', 108, 11]]
      },
      talk: [
        [9, 'WALTER\'S BELL', '*Bong.*', 1.2],
        [26, 'MOM', 'He\'s right behind there, baby.', 1.5],
        [190, 'WAITER', 'Is that your boy in the wash?', 1.6, 'now'],
        [194, 'MOM', 'It\'s about time.', 1.4, 'now'],
        [198, 'KINAN', 'WHOA whoa whoa whoa...', 1.4, 'now'],
        [202, 'SAME', 'SAMESAMESAMESAME...', 1.2, 'now'],
        [206, 'DAD', 'Did you check his pockets?', 1.6, 'now'],
        [210, 'KINAN', 'Nothing in there!', 1.3, 'now'],
        [214, 'ANNIE', 'He comes round once a turn. Jump!', 1.6, 'now'],
        [218, 'KINAN', 'The WALLS are FLOOR!', 1.6, 'now'],
        [222, 'KINAN', 'Whose pocket was THAT in?!', 1.6, 'now'],
        [226, 'MOM', 'Run WITH it, baby! Follow the arrows!', 1.8, 'now']
      ],
      goal: { col: 111, row: 11 }
    }]
  });
})();
