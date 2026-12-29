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
  var C = [[23, 3], [26, 3], [29, 3], [51, 1], [52, -1], [53, -3], [54, -4], [55, -5], [71, -7], [72, -9], [73, -11], [74, -13], [75, -13], [84, -13], [85, -15], [86, -17], [87, -19], [88, -19], [96, -16], [97, -21], [98, -23], [99, -25], [100, -25], [118, -27], [119, -29], [120, -31], [121, -33], [122, -33], [113, -27], [112, -29], [111, -31], [110, -33], [109, -33], [195, -30], [210, -26], [215, -21], [219, -17], [310, -16], [311, -18], [312, -20], [313, -22], [327, -22], [331, -26], [335, -30], [344, -37], [346, -37], [347, -37], [353, -27], [357, -20], [361, -13], [369, -10], [373, -12], [375, -12], [369, -16], [379, -6], [387, -9], [389, -9], [390, -9], [411, -30], [415, -28], [412, -26], [415, -23], [419, -21], [162, -34], [172, -31], [181, -31], [187, -31], [196, -31], [235, -13], [243, -13], [252, -13], [260, -13], [268, -13], [275, -17], [281, -19], [282, -19], [284, -17], [287, -17], [292, -19], [293, -19], [296, -17], [298, -17], [280, -12], [286, -12], [292, -12], [357, -24]];
  KinanLevels.register({
    id: 'lab-w17-secret', world: 0, name: 'UNCLAIMED', theme: 500, up: 54, song: 'space',
    spawn: { col: 4, row: 4 },
    areas: [{
      id: 'moon', name: 'UNCLAIMED', cols: W, heights: h,
      solid: [[0, 5, 19, 11], [20, 8, 21, 11], [32, 5, 57, 11], [58, -3, 64, 11], [104, -23, 125, -19], [126, -31, 139, -19], [104, -31, 109, -31], [415, -18, 491, -13]],
      s2checkpoints: [[17, 4], [38, 4], [60, -4], [109, -24], [128, -32], [419, -19]],
      candles: C, tiles: { gift: [[106, -35, 'gold']] }, goldenCandle: { col: 106, row: -35 },
      moon: {
        mars: true, ring: false,
        same: { cues: 470, at: [2, 4], met: true, len: 450, fresh: 260, hints: [[20, 31, 13, 500], [42, 58, 14, 500], [65, 105, 15, 300], [106, 125, 16, 900], [141, 410, 17, 300]] },
        racks: {
          rails: [[26, 1.75, 72, 72, 48, 0], [48.5, 1.75, 32, 32, 64, 3], [69, -6.25, 32, 32, 64, 3], [81.5, -12.25, 32, 32, 64, 3], [94, -15.25, 32, 32, 64, 3, 1], [116, -26.25, 32, 32, 64, 3], [307.25, -13.625, 32, 32, 64, 3]],
          nets: [[65, 78, 2], [79, 91, -4], [92, 105, -10], [140, 414, 6]],
          piles: [[22, 31]], jersey: [450, -19], sign: [462, -19],
          express: { at: [141, -34.25], go: 132, lever: [134, -32],
            lines: [
              { p: [[-130, 0, 2], [200, 0, 2], [520, 60, 2.4], [960, 60, 2.6]] },
              /* two rails, plaited: whichever is below has the steam */
              { p: [[690, 24, 2.6], [1000, 24, 2.6], [1400, 348, 3.6], [1500, 348, 2.5], [1635, 312, 2.5], [1770, 348, 2.5], [1905, 312, 2.5], [2040, 348, 2.5], [2200, 336, 2.6], [2520, 330, 3]], end: { tip: 6 } },
              { p: [[2730, 225, 1.6], [2910, 225, 1.8], [2940, 212, 2, 'q'], [3150, -20, 2.4, 'l'], [3190, -30, 2.2], [3340, -30, 2.2], [3620, 420, 5.6], [3670, 420, 5.6, 'loop', 72], [3980, 420, 4.6], [4180, 210, 4.6, 'q']], end: { fly: [2.3, -10.2] } },
              { p: [[1420, 312, 2.5], [1500, 312, 2.5], [1635, 348, 2.5], [1770, 312, 2.5], [1905, 348, 2.5], [2040, 312, 2.5], [2150, 262, 2.5], [2230, 262, 2.5]], col: 3, al: [1, 1500] },
              { p: [[2268, 262, 2.5], [2390, 262, 2.5]], col: 3, after: [3, 38] },
              { p: [[2430, 262, 2.5], [2520, 290, 2.6]], col: 3, after: [4, 40], end: { tip: 6 } }
            ],
            jets: [[0, 340], [0, 500], [0, 640], [0, 740], [1, 1510], [3, 1635], [1, 1770], [3, 1905], [2, 3275], [2, 3470], [2, 3965]],
            bare: [[1440, 2150], [2190, 2520]],
            change: [[850, 950, 52], [1990, 2080, 336]],
            sheets: [[0, 130, '#a8c098'], [1, 1200, '#f4e8d0'], [1, 1300, '#7aa0c8'], [2, 3560, '#f0c070'], [2, 3775, '#a8c098'], [2, 3855, '#c89ad0']],
            cloth: [4260, 20] }
        },
        props: [['dad', 9, 4], ['mom', 12, 4], ['mom', 130, -32], ['dad', 132, -32], ['mom', 455, -19], ['dad', 458, -19]]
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
        [558, 'KINAN', 'Same? Hold ON.', 1.2, 'now'],
        [562, 'SHAD', 'That one\'s high, bud. When he lands: JUMP!', 2.2, 'now']
      ],
      goal: { col: 472, row: -19 }
    }]
  });
})();
