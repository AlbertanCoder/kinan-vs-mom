/* ============================================================================
   WORLD 17, MARS, THE SECRET LEVEL: UNCLAIMED (a test level, never on the map: ?lab=w17-secret)
   Where the laundry goes that nobody ever picked up. Kinan hangs on by his hands (space/moon.js, UNCLAIMED).
     A  a fixed rail        hang, swing, let go
     B  a tipper            hang left, swing over to the right. Three beats later Same lands where Kinan was, and WHAM: up he goes
     C  three in a row      from one tipper to the next, up into the racks
     D  which way?          Kinan's end goes up, whichever end that is. Over the floor he can send Same to the right, and fly to the LEFT (the golden candle)
     E  the express         Dad finds a lever. The whole line runs: hop over the steam, change lines, one tipper in the middle, up, down, round the loop
     F  the good tablecloth it catches him. Same comes down on Dad's other glove
     G  one small jersey
   ============================================================================ */
(function () {
  var W = 600, h = [], c; for (c = 0; c < W; c++) h.push(c < 106 ? 160 : null);
  var C = [[23, 3], [26, 3], [29, 3], [51, 1], [52, -1], [53, -3], [54, -4], [55, -5], [71, -7], [72, -9], [73, -11], [74, -13], [75, -13], [84, -13], [85, -15], [86, -17], [87, -19], [88, -19], [96, -19], [97, -21], [98, -23], [99, -25], [100, -25], [118, -27], [119, -29], [120, -31], [121, -33], [122, -33], [113, -27], [112, -29], [111, -31], [110, -33], [109, -33], [156, -32], [158, -32], [174, -31], [176, -31], [178, -31], [188, -31], [190, -31], [192, -31], [195, -30], [210, -26], [215, -21], [219, -17], [232, -14], [234, -14], [235, -14], [251, -16], [253, -16], [255, -16], [275, -16], [276, -18], [277, -20], [278, -22], [292, -22], [296, -26], [300, -30], [309, -37], [311, -37], [312, -37], [318, -27], [322, -20], [326, -13], [334, -10], [338, -12], [340, -12], [334, -16], [344, -6], [352, -9], [354, -9], [355, -9], [376, -30], [380, -28], [377, -26], [380, -23], [384, -21]];
  KinanLevels.register({
    id: 'lab-w17-secret', world: 0, name: 'UNCLAIMED', theme: 500, up: 54, song: 'space',
    spawn: { col: 4, row: 4 },
    areas: [{
      id: 'moon', name: 'UNCLAIMED', cols: W, heights: h,
      solid: [[0, 5, 19, 11], [20, 8, 21, 11], [32, 5, 57, 11], [58, -3, 64, 11], [104, -23, 125, -19], [126, -31, 139, -19], [104, -31, 109, -31], [380, -18, 456, -13]],
      s2checkpoints: [[17, 4], [38, 4], [60, -4], [109, -24], [128, -32], [384, -19]],
      candles: C, tiles: { gift: [[106, -35, 'gold']] }, goldenCandle: { col: 106, row: -35 },
      moon: {
        mars: true, ring: false,
        same: { cues: 470, at: [2, 4], met: true, len: 450, fresh: 260, hints: [[20, 31, 13, 500], [42, 58, 14, 500], [65, 105, 15, 300], [106, 125, 16, 900], [141, 375, 17, 300]] },
        racks: {
          rails: [[26, 1.75, 72, 72, 48, 0], [48.5, 1.75, 32, 32, 64, 3], [69, -6.25, 32, 32, 64, 3], [81.5, -12.25, 32, 32, 64, 3], [94, -18.25, 32, 32, 64, 3], [116, -26.25, 32, 32, 64, 3], [272.25, -13.625, 32, 32, 64, 3]],
          nets: [[65, 78, 2], [79, 91, -4], [92, 105, -10], [140, 379, 6]],
          piles: [[22, 31]], jersey: [415, -19], sign: [427, -19],
          express: { at: [141, -34.25], go: 132, lever: [134, -32],
            lines: [
              { p: [[-130, 0, 2], [200, 0, 2], [520, 60, 2.4], [960, 60, 2.6]] },
              { p: [[690, 24, 2.6], [1000, 24, 2.6], [1400, 330, 3.8], [1540, 330, 3.4], [1690, 280, 3], [1960, 330, 3.4]], end: { tip: 6 } },
              { p: [[2170, 225, 1.6], [2350, 225, 1.8], [2380, 212, 2, 'q'], [2590, -20, 2.4, 'l'], [2630, -30, 2.2], [2780, -30, 2.2], [3060, 420, 5.2], [3110, 420, 4.8, 'loop', 72], [3420, 420, 4.6], [3620, 210, 4.6, 'q']], end: { fly: [2.3, -10.2] } }
            ],
            jets: [[0, 560], [0, 780], [1, 1480], [1, 1790], [2, 2715], [2, 3405]],
            change: [[830, 950, 52]],
            sheets: [[0, 330, '#a8c098'], [1, 1200, '#f4e8d0'], [1, 1300, '#7aa0c8'], [2, 2900, '#f0c070'], [2, 2960, '#f4e8d0'], [2, 3215, '#a8c098'], [2, 3295, '#c89ad0']],
            cloth: [3700, 20] }
        },
        props: [['dad', 9, 4], ['mom', 12, 4], ['mom', 130, -32], ['dad', 136, -32], ['mom', 420, -19], ['dad', 423, -19]]
      },
      talk: [
        [6, 'DAD', 'So THIS is where they go.', 1.5],
        [10, 'MOM', 'Is that my good tablecloth?', 1.5],
        [41, 'KINAN', 'Same! Hang where I hung!', 1.4],
        [111, 'DAD', 'I found my glove! ...It\'s the left one. I HAVE the left one.', 2.4],
        [510, 'KINAN', 'That\'s MINE. I had that when I was little! I slept in it.', 2.6, 'now'],
        [514, 'MOM', 'It feels like he had that on at breakfast.', 2.2, 'now'],
        [518, 'KINAN', 'Who puts a sign down THERE?', 1.6, 'now'],
        [522, 'SHAD', 'Jump at a hanger, and you hang on by yourself. Swing, then jump!', 2.6, 'now'],
        [526, 'ANNIE', 'Hang left, then swing over to the right, and hold on. He\'s heavy!', 2.8, 'now'],
        [530, 'ANNIE', 'Same again, higher up! Left, over to the right, and hold on!', 2.6, 'now'],
        [534, 'SHAD', 'Your end goes up. Whichever end that is, bud.', 2.4, 'now'],
        [538, 'SHAD', 'Jump over the steam! You come down on your own hanger.', 2.6, 'now'],
        [542, 'DAD', 'What does THIS one do?', 1.3, 'now'],
        [546, 'MOM', 'Don\'t you TOUCH that!', 1.2, 'now'],
        [550, 'MOM', 'That IS my good tablecloth!', 1.8, 'now'],
        [554, 'DAD', 'THAT\'S the right one!', 1.6, 'now'],
        [558, 'KINAN', 'Same? Hold ON.', 1.2, 'now']
      ],
      goal: { col: 437, row: -19 }
    }]
  });
})();
