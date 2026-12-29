/* ============================================================================
   WORLD 17, MARS, LEVEL 8: THE SPIN CYCLE (a test level, never on the map: ?lab=w17-8)
   Right through the drum while it's running (space/moon.js, THE SPIN CYCLE).
     A  the way in          past the neighbours' machines
     B  WASH                one turn in 16 beats. Run against it, or go up and come down like the washing. Bubbles to hop on
     C  RINSE               12 beats. Wet jeans come down like whales, and Same comes round once a turn: jump, and he goes by underneath
     D  SPIN                8 beats. Now the wall is floor, too: right over the top
     E  the drum comes loose, and rolls off over the plain with both of them in it. JUMP: it hops. Three beats later Same jumps, and it hops again
     F  very clean and very dizzy
   ============================================================================ */
(function () {
  var W = 440, h = [], c, hole = function (c) { return c >= 14 && c < 18 || c >= 24 && c < 28 || c >= 50 && c < 62 || c >= 110 && c < 116 || c >= 147 && c < 159 || c >= 184 && c < 189 || c >= 201 && c < 206 || c >= 221 && c < 237 || c > 300; }; for (c = 0; c < W; c++) h.push(hole(c) ? null : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  C.push([14, 8], [15, 7], [16, 7], [17, 8], [24, 8], [25, 7], [26, 7], [27, 8]); row(33, 43, 9, 2); var arc = function (c, n, r) { for (var k = 0; k < n; k++) C.push([c + k, Math.round(r + Math.pow((k - (n - 1) / 2) / (n - 1) * 2, 2) * 3)]); };
  row(74, 80, 10, 2); arc(82, 6, 5); arc(99, 6, 6); arc(110, 6, 5); arc(127, 6, 6); arc(148, 11, 2); arc(174, 6, 5); arc(184, 5, 5); arc(191, 6, 6); arc(201, 5, 6); arc(222, 14, -3); row(276, 284, 9, 2);
  KinanLevels.register({
    id: 'lab-w17-8', world: 0, name: 'THE SPIN CYCLE', theme: 500, up: 14, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'THE SPIN CYCLE', cols: W, heights: h,
      solid: [[43, -14, 44, 7], [49, -14, 49, 7], [62, -14, 63, 7], [258, 9, 259, 11], [272, -14, 273, 6]],
      s2checkpoints: [[40, 11], [74, 11], [138, 11], [168, 11], [212, 11]],
      candles: C, tiles: {}, goldenCandle: { col: 56, row: 4 },
      moon: {
        mars: true, ring: false,
        same: { cues: 320, at: [3, 11], met: true, len: 296 },
        spin: { c: 56, wall: 272, lands: 264, flip: 3, road: { from: 72, stop: 258, box: [84, 129, 176, 193], ramp: [[142, 5, 34, 7.4, 4.2], [215, 6, 46, 9.4, 4.7]], pop: [[94, 'heap'], [104, 'dev'], [121, 'heap'], [163, 'dev'], [166, 'dev'], [170, 'heap'], [209, 'dev'], [240, 'heap'], [246, 'wall']] }, easy: [[90, 4], [180, 4], [0, 28], [90, 28], [-90, 4], [180, 4]], lamps: [[[72, 6], [-72, 6], [0, 88], [92, 30]], [[128, 6], [-80, 6], [0, 70], [100, 6], [-84, 26]], [[90, 4], [180, 24], [-90, 28], [90, 28], [0, 4], [180, 24]]] },
        props: [['truck', 8, 11], ['mom', 40, 11], ['dad', 42, 11], ['annie', 67, 11], ['shad', 69, 11], ['mom', 284, 11]]
      },
      talk: [
        [9, 'WALTER\'S BELL', '*Bong.*', 1.2],
        [26, 'MOM', 'He\'s right behind there, baby.', 1.5],
        [360, 'WAITER', 'Is that your boy in the wash?', 1.6, 'now'],
        [364, 'MOM', 'It\'s about time.', 1.4, 'now'],
        [368, 'KINAN', 'WHOA whoa whoa whoa...', 1.4, 'now'],
        [372, 'SAME', 'SAMESAMESAMESAME...', 1.2, 'now'],
        [376, 'DAD', 'Did you check his pockets?', 1.6, 'now'],
        [380, 'KINAN', 'Nothing in there!', 1.3, 'now'],
        [384, 'ANNIE', 'He comes round once a turn. Jump!', 1.6, 'now'],
        [388, 'KINAN', 'The WALLS are FLOOR!', 1.6, 'now'],
        [392, 'KINAN', 'Whose pocket was THAT in?!', 1.6, 'now'],
        [396, 'MOM', 'Run WITH it, baby! Follow the arrows!', 1.8, 'now'],
        [400, 'MOM', 'Robin. The drum is leaving.', 1.6, 'now'],
        [404, 'DAD', 'It shrank in the wash.', 1.6, 'now'],
        [408, 'KINAN', 'I didn\'t jump! That was SAME!', 1.6, 'now'],
        [412, 'ANNIE', 'You jump, it hops. Then Same jumps, and it hops again. Use both!', 2.6, 'now']
      ],
      goal: { col: 287, row: 11 }
    }]
  });
})();
