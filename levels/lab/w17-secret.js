/* ============================================================================
   WORLD 17, MARS, THE SECRET LEVEL: UNCLAIMED (a test level, never on the map: ?lab=w17-secret)
   Where the laundry goes that nobody ever picked up. Kinan hangs on by his hands (space/moon.js, UNCLAIMED).
     A  a fixed rail        hang, swing, let go
     B  a rail on one rope  it tips to whoever's on it. Three beats later Same hangs where Kinan was, and he's heavy: a seesaw
     C  a longer one        only a lift gets him up to the high shelf, and to the golden candle
     D  the belt            it carries you through the steam. Hop a hanger ahead, or let one go by
     D2 one rope again     and the way out is up on the LEFT: he takes Same to the right, and comes back
     E  one small jersey
   ============================================================================ */
(function () {
  var W = 270, h = [], c; for (c = 0; c < W; c++) h.push(c < 190 ? 160 : null);
  var C = [[23, 3], [26, 3], [29, 3], [46, 3], [49, 3], [52, 3], [55, 2], [68, 3], [71, 3], [74, 3], [79, 2], [99, 0], [102, 0], [105, 0], [109, 0], [112, 0], [47, 5], [51, 5], [122, -1], [128, 0], [131, 0], [116, -2], [118, -2], [124, -5], [127, -5], [130, -5], [133, -5], [72, 8], [74, 8], [76, 8], [126, 8], [128, 8], [130, 8]];
  KinanLevels.register({
    id: 'lab-w17-secret', world: 0, name: 'UNCLAIMED', theme: 500, up: 12, song: 'space',
    spawn: { col: 4, row: 4 },
    areas: [{
      id: 'moon', name: 'UNCLAIMED', cols: W, heights: h,
solid: [[0, 5, 19, 11], [20, 8, 21, 11], [32, 5, 41, 11], [42, 8, 43, 11], [59, 3, 64, 11], [65, 5, 66, 11], [67, 8, 68, 11], [84, 2, 88, 11], [89, 3, 92, 11], [93, 5, 94, 11], [95, 8, 96, 11], [114, 4, 122, 11], [123, 7, 124, 11], [114, 0, 121, 0], [107, -4, 111, -4], [135, -3, 138, 11], [139, 0, 141, 11], [142, 2, 189, 11]],
      s2checkpoints: [[17, 4], [38, 4], [62, 2], [87, 1], [117, 3], [140, -1]],
      candles: C, tiles: { gift: [[109, -8, 'gold']] }, goldenCandle: { col: 109, row: -8 },
      moon: {
        mars: true, ring: false,
        same: { cues: 200, at: [2, 4], met: true, len: 188, fresh: 260, hints: [[20, 31, 13, 500], [42, 58, 14, 420], [65, 83, 15, 420], [93, 114, 16, 600], [115, 134, 17, 420]] },
        racks: {
          rails: [[26, 1.75, 72, 72, 48, 0], [52.5, 1.75, 96, 48, 48, 1], [78, 1.25, 144, 48, 48, 1], [105, -1.25, 140, 140, 56, 2], [128, -1.25, 48, 48, 48, 1], [129, -6, 128, 128, 64, 2]],
          steam: [[101, -1, 5, 2, 5], [109, -1, 5, 2, 5, 3]],
          piles: [[22, 31], [44, 58], [69, 83], [97, 113], [125, 134]], high: [117, 0], jersey: [151, 1], sign: [163, 1]
        },
        props: [['dad', 9, 4], ['mom', 12, 4], ['mom', 156, 1], ['dad', 159, 1]]
      },
      talk: [
        [6, 'DAD', 'So THIS is where they go.', 1.5],
        [10, 'MOM', 'Is that my good tablecloth?', 1.5],
        [88, 'DAD', 'I found my glove! ...It\'s the left one. I HAVE the left one.', 2.4],
        [41, 'KINAN', 'Same! Hang where I hung!', 1.4],
        [240, 'KINAN', 'That\'s MINE. I had that when I was little! I slept in it.', 2.6, 'now'],
        [244, 'MOM', 'It feels like he had that on at breakfast.', 2.2, 'now'],
        [248, 'KINAN', 'Who puts a sign down THERE?', 1.6, 'now'],
        [252, 'SHAD', 'Jump at a hanger, and you hang on by yourself. Swing, then jump!', 2.6, 'now'],
        [256, 'ANNIE', 'He\'s heavier than you, bud! When he hangs on the far side, YOUR side goes up!', 3, 'now'],
        [260, 'ANNIE', 'Wait a bit left of the rope. Then go right, and let him lift you!', 2.8, 'now'],
        [264, 'SHAD', 'Watch the lamps. When it\'s yellow, the steam\'s about to come. Hop back one!', 2.8, 'now'],
        [268, 'ANNIE', 'Now the way out\'s on the LEFT. So take him to the right, and come back!', 2.8, 'now']
      ],
      goal: { col: 171, row: 1 }
    }]
  });
})();
