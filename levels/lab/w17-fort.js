/* ============================================================================
   WORLD 17, MARS, THE FORT: THE TWISTER (a test level, never on the map: ?lab=w17-fort)
   A small twister who loves games and has never once won. Musical chairs: the storm is the music (space/moon.js, THE TWISTER).
     A  the wind behind him      a gap that's too wide, and isn't. The washing on the line goes slack one beat before the wind does
     B  the wind against him     from shelter to shelter, and lint balls come rolling
     C  the wind under him       two grates, one ledge that nobody asked for
     C2 both winds at once       little steps down low, or up the grate and along on the wind
     D  musical chairs           four chairs. Then three, on wheels, and he holds his breath to trick you. Then two, high up on the line: only somebody with a friend on his lap stays put
     D2 inside the storm         the last chair is up in the sky. He grows, everything flies round and round: hop from thing to thing, and be on a chair with a sheet when he runs out of breath.
                                 Then the other way round. Sit down up there, and float down. And one more round: that chair is for him
     E  a breeze                 from a friend: he holds his head out over the edge
   ============================================================================ */
(function () {
  var W = 360, h = [], c, hole = function (c) { return c >= 26 && c < 35 || c >= 46 && c < 56 || c >= 68 && c < 71 || c >= 77 && c < 81 || c >= 114 && c < 132 || c >= 178 && c < 196 || c > 236; }; for (c = 0; c < W; c++) h.push(hole(c) ? null : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  row(28, 34, 6); row(48, 55, 6); row(68, 70, 8, 1); row(77, 80, 8, 1); C.push([95, 7], [95, 4], [95, 1], [105, 4], [105, 0], [105, -3], [98, 1], [100, 1], [104, -8], [118, 9], [121, 5], [121, 1], [121, -3], [128, -1], [129, -1], [130, -1], [131, -1]); row(180, 194, 6);
  KinanLevels.register({
    id: 'lab-w17-fort', world: 0, name: 'THE TWISTER', theme: 500, up: 24, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'THE TWISTER', cols: W, heights: h,
      solid: [[64, 10, 65, 11], [73, 10, 74, 11], [84, 10, 85, 11], [97, 3, 101, 11], [107, -4, 111, 11], [97, -8, 101, -7], [116, 11, 119, 11], [116, 9, 116, 10], [125, 10, 126, 10], [127, 1, 131, 1]],
      s2checkpoints: [[22, 11], [42, 11], [60, 11], [88, 11], [113, 11], [135, 11], [174, 11]],
      candles: C, tiles: { gift: [[99, -12, 'gold']] }, goldenCandle: { col: 99, row: -12 },
      moon: {
        mars: true, ring: false,
        same: { cues: 208, at: [3, 11], met: true, len: 200, hints: [[18, 44, 30, 700], [62, 86, 31, 700], [90, 107, 32, 700]] },
        twister: {
          winds: [[26, 40, 1, 2.4, 5, 3], [46, 59, 1, 2.8, 4, 3, 2], [61, 87, -1, 1.9, 5, 4], [112, 133, 1, 2, 5, 3, 1], [176, 197, 1, 2.4, 9999, 0, 0, 12, 1]],
          vents: [[94, 96, 1, 12, 4, 3], [103, 106, -11, 12, 4, 3, 3], [120, 123, -6, 12, 5, 3]], balls: [2], floats: [[104.9, 1.5, 0]], lee: [[62, 63], [71, 72], [82, 83], [112, 113], [117, 119]], room: [144, 169] },
        props: [['truck', 8, 11], ['mom', 13, 11], ['dad', 15, 11], ['annie', 90.4, 11], ['shad', 44, 11]]
      },
      talk: [
        [8, 'DAD', 'Somebody left all the doors open.', 1.6],
        [14, 'TWISTER', 'DOES ANYBODY WANT TO PLAY?', 1.6],
        [40, 'MOM', 'Hold on to your hat! ...You didn\'t bring a hat.', 2],
        [92, 'TWISTER', 'I CAN HEAR YOU! ARE YOU HERE TO PLAY?', 1.8],
        [196, 'TWISTER', 'COME BACK TOMORROW! I\'LL SAVE YOU A SEAT!', 2],
        [248, 'TWISTER', 'LET\'S PLAY! LET\'S PLAY! LET\'S PLAY!', 1.6, 'now'],
        [252, 'TWISTER', 'I ALWAYS LOSE!', 1.3, 'now'],
        [256, 'WAITER', 'Is there a line for this?', 1.4, 'now'],
        [260, 'MOM', 'Oh. I don\'t have one.', 1.3, 'now'],
        [264, 'MOM', 'Now THAT\'S manners.', 1.4, 'now'],
        [268, 'SHAD', 'HOLD ON! One more is coming!', 1.4, 'now'],
        [272, 'WAITER', 'Not at all. Make yourselves comfortable.', 1.8, 'now'],
        [276, 'TWISTER', 'THAT ONE DIDN\'T COUNT! THERE WAS WIND!', 1.8, 'now'],
        [280, 'KINAN', 'You ARE the wind.', 1.4, 'now'],
        [284, 'TWISTER', 'ONE CHAIR! THIS TIME I WIN! I CAN FEEL IT!', 2, 'now'],
        [288, 'SHAD', 'Watch the washing. When it hangs down, find a chair, bud.', 2.6, 'now'],
        [292, 'SHAD', 'He only holds his breath sometimes. Look at the washing!', 2.6, 'now'],
        [296, 'SHAD', 'Sit down fast. Three beats later Same sits on your lap.', 2.6, 'now'],
        [300, 'KINAN', 'Ha! I w...', 1.4, 'now'],
        [304, 'MOM', 'You\'ve got the chair, my boy. Does he look happy?', 2.4, 'now'],
        [308, 'KINAN', 'Go on. It\'s free.', 1.5, 'now'],
        [312, 'TWISTER', 'I WON.', 1.5, 'now'],
        [316, 'KINAN', 'Yep.', 0.9, 'now'],
        [320, 'TWISTER', 'IS IT ALWAYS THIS QUIET?', 1.8, 'now'],
        [324, 'TWISTER', 'THERE\'S ROOM FOR TWO.', 2, 'now'],
        [328, 'SHAD', 'That gap is too wide for you. Not for you and the wind!', 2.6, 'now'],
        [332, 'SHAD', 'Get behind something. When the washing hangs down, go!', 2.6, 'now'],
        [336, 'ANNIE', 'Stand on the grate and wait. It breathes in, then out.', 2.6, 'now'],
        [344, 'TWISTER', 'AND THIS TIME IT\'S UP HERE!', 1.8, 'now'],
        [348, 'SHAD', 'Everything falls down, bud. Only a chair with a sheet stays up!', 2.8, 'now']
      ],
      goal: { col: 210, row: 11 }
    }]
  });
})();
