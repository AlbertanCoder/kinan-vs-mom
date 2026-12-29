/* ============================================================================
   WORLD 17, MARS, LEVEL 4: THE BIG CANYON (a test level, never on the map: ?lab=w17-4)
   A climb with two buckets on one rope (space/moon.js, THE BIG CANYON). The red one goes down with whoever gets in, the blue one goes up. And Kinan has a friend who does everything three beats later.
     A  in, out, and into the blue one     then Same lands in the red one
     B  the same, with a twister between   it's in the way on the way back
     C  a door for one at a time           Same has to wait outside. Then he does all of it
        and two buckets nobody needs       up to something nobody has noticed
     D  two ropes                          red, red, blue. And from the blue one into the next blue one
     E  a door, a rope and a twister       and then the longest rope of all: two friends aren't enough
     F  the end of the longest line        everybody has number 7. There's a bell on the desk
   ============================================================================ */
(function () {
  var W = 346, h = [], c; for (c = 0; c < W; c++) h.push(c >= 14 && c < 17 || c >= 21 && c < 24 || c > 39 ? null : 192);
  var C = [], up = function (c, r0, n, s) { for (var k = 0; k < n; k++) C.push([c, r0 - k * (s || 2)]); }, row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  up(22, 8, 4); up(34, -2, 4); up(23, -12, 4); up(40, -21, 4); up(44, -28, 4); row(18, 20, 9, 1); row(36, 40, -1, 1); up(5, -11, 3); up(65, -37, 5); row(69, 81, -48, 3); up(91, -50, 4, 3); row(97, 107, -64, 3); row(118, 124, -62, 2);
  KinanLevels.register({
    id: 'lab-w17-4', world: 0, name: 'THE BIG CANYON', theme: 500, up: 70, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'THE BIG CANYON', cols: W, heights: h,
      solid: [[26, 2, 32, 3], [36, 2, 41, 3], [45, 2, 51, 3],
        [0, -8, 3, -7], [7, -8, 8, -7], [12, -8, 14, -7], [18, -8, 21, -7], [25, -8, 31, -7], [27, -16, 29, -12],
        [26, -18, 30, -17], [34, -18, 34, -17], [38, -18, 38, -17], [42, -18, 48, -17],
        [48, -35, 55, -34], [59, -35, 63, -34], [51, -46, 53, -39],
        [67, -45, 81, -44], [88, -45, 89, -44], [93, -60, 160, -58], [111, -62, 113, -61]],
      s2checkpoints: [[28, 2], [30, -8], [28, -18], [49, -35], [67.6, -45], [95, -60]],
      candles: C, tiles: { gift: [[6, -20, 'gold']] }, goldenCandle: { col: 6, row: -20 },
      moon: {
        mars: true, ring: false,
        same: { cues: 160, at: [3, 11], met: true, len: 160,
          doors: [['g', 28, -11, -9, 'one'], ['h', 52, -38, -36, 'one']], devils: [[36, 40, 2, 0.6], [59, 63, -35, 0.7]], posters: [[17.7, 6, 'bucket'], [25.4, -23, 'buckets'], [53.4, -41, 'deep']],
          hints: [[10, 25, 29, 560, 11], [32, 47, 28, 560, 1], [8, 26, 28, 560, -9], [29, 48, 38, 560, -20], [53, 59, 43, 30, -37], [80, 93, 42, 560, -44]] },
        canyon: {
          ropes: [[14, 21, 12, 12, 3, 0], [42, 33, 2, 2, 3, -10], [15, 22, -8, -8, 3, -21], [9, 4, -8, -8, 3, -25], [31, 39, -18, -18, 3, -30], [35, 43, -18, -25, 3, -40],
            [56, 64, -35, -35, 3, -50, 0, 0, 60], [82, 90, -45, -45, 3, -65, 6, 15]],
          waiters: [[7.6, 11, 2, 1.7], [28, 11, 5, 1.7], [45.8, 1, 2, 1.7], [18.6, -9, 2, 1.7], [47.4, -19, 1, 1.7], [54, -36, 1, 1.7], [73.2, -46, 6, 1.5, 1], [97.6, -61, 6, 1.7]],
          notes: [[25, 11, '3 YEARS', 'FROM HERE'], [50, 1, '2 YEARS', 'KEEP LEFT'], [13, -9, '1 YEAR', 'NO CUTTING'], [45, -19, '6 WEEKS', 'NO PUSHING'], [62.6, -36, 'ROOM', 'FOR TWO'], [70.4, -46, '10 MIN', 'NEARLY!']],
          camps: [[38, 1, 0], [28, -9, 1], [43, -19, 2]],
          gran: [108.4, -61], signs: [[37.6, 11], [116.4, -61]], desk: [112, -61], fly: [[29, 44, -18], [37, 50, -25, 1]], says: [[2, 24], [-18, 26], [-35, 31]] },
        props: [['shad', 5, 11], ['dad', 12.4, 11], ['annie', 26, -9], ['mom', 30.4, 1], ['dad', 42.6, -19], ['mom', 119, -61], ['dad', 121, -61], ['annie', 123, -61]]
      },
      talk: [
        [124, 'GRANDMA', 'Are you all warm enough?', 1.5],
        [126, 'DAD', 'Yes! What did you have for lunch?', 1.6],
        [17, 'KINAN', 'Have you been here long?', 1.2],
        [18, 'WAITER', 'Not at all. My grandmother started it.', 1.7],
        [6, 'DAD', 'Get in, get out! It\'s a bucket, buddy, not a bathtub.', 2.2],
        [240, 'WAITER', 'SEVEN! ...After you.', 1.6, 'now'],
        [244, 'WAITER', 'EIGHT? ...I only blinked.', 1.8, 'now'],
        [248, 'WAITER', 'Never mind. LOVELY line. Shall we start again?', 2.4, 'now'],
        [256, 'MOM', 'That\'s the best-behaved line I\'ve ever seen. Nobody\'s leaning on anything.', 2.4, 'now'],
        [260, 'ANNIE', 'Look at that. He never leaves anything out. He was only late.', 2.4, 'now'],
        [264, 'DAD', 'Why was six afraid of seven?', 1.6, 'now'],
        [268, 'WAITER', 'WAS he? Nobody told us!', 1.8, 'now'],
        [272, 'SHAD', 'Into the red one, out again, and quick into the blue one!', 2.6, 'now'],
        [276, 'ANNIE', 'Same does it, too. Be in the blue one when he lands.', 2.6, 'now'],
        [280, 'WAITER', 'You dropped this.', 1.4, 'now'],
        [284, 'WAITER', 'He\'s right behind you. Isn\'t he always?', 1.8, 'now'],
        [288, 'WAITER', 'Is this yours? It was on the floor.', 1.8, 'now'],
        [292, 'WAITER', 'No hurry. We\'ve got all century.', 1.8, 'now'],
        [296, 'WAITER', 'After you.', 0.9, 'now'],
        [300, 'WAITER', 'No, no. After YOU.', 1.1, 'now'],
        [304, 'WAITER', 'I haven\'t moved in nine years.', 1.4, 'now'],
        [308, 'WAITER', 'It\'s rather nice!', 1.3, 'now'],
        [312, 'SHAD', 'Two ropes! Red, red, then blue. And wait for Same.', 2.4, 'now'],
        [316, 'GRANDMOTHER', 'I started it. I brought a snack.', 2, 'now'],
        [328, 'SHAD', 'He has to land in the red one while you sit in the blue one.', 2.4, 'now'],
        [332, 'DAD', 'NOW it\'s a bathtub! Sit in the red one until it\'s deep.', 2.6, 'now']
      ],
      goal: { col: 131, row: -61 }
    }]
  });
})();
