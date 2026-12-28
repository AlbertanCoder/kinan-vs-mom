/* ============================================================================
   WORLD 17, MARS, LEVEL 2: NOW YOU SEE IT (a test level, never on the map: ?lab=w17-2)
   Lint so thick that nobody sees a thing. But the small rover has headlights, and he is where Kinan was three beats ago (space/moon.js, NOW YOU SEE IT).
     A  three racks over deep lint    he sees them. Then the wave comes
     B  a lamp that is out            click, click. And a flower that lives on light
     C  racks that swing              over a real hole
     D  the flower on the pole        somebody has to look at it from up here
     E  racks that only his lamps find   hop, wait, look. And something under the lint, for whoever wades about
     F  look back                     the flower is behind him, the door ahead
     G  all of it                     a rack that swings the other way, eyes, and two flowers, one on each side, that only get light from a swinging rack
     H  the sneeze                    first his. Then the other one
   ============================================================================ */
(function () {
  var W = 470, h = [], c, hole = function (c) { return c >= 26 && c < 44 || c >= 90 && c < 112 || c >= 148 && c < 174 || c >= 190 && c < 206 || c >= 226 && c < 237 || c >= 249 && c < 260 || c > 350; }; for (c = 0; c < W; c++) h.push(hole(c) ? null : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  row(29, 31, 8, 1); row(34, 36, 6, 1); row(33, 37, 13, 2); row(39, 41, 7, 1); row(94, 96, 7, 1); row(100, 102, 6, 1); row(107, 109, 7, 1); C.push([123, 5], [124, 5]); C.push([157, 6], [164, 7], [201, 8], [152, 8], [113, 10], [114, 10], [207, 10], [208, 10], [209, 10], [238, 10], [239, 10], [261, 10], [262, 10]); row(195, 200, 7); row(229, 232, 6); row(235, 237, 7, 1); row(253, 256, 5); row(280, 282, 4, 1); row(287, 289, 4, 1); row(294, 296, 4, 1);
  KinanLevels.register({
    id: 'lab-w17-2', world: 0, name: 'NOW YOU SEE IT', theme: 500, up: 14, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'NOW YOU SEE IT', cols: W, heights: h,
      solid: [[26, 14, 43, 14], [78, -14, 80, 8], [138, -14, 140, 8], [148, 14, 173, 14], [168, 11, 170, 11], [172, 11, 173, 11], [218, -14, 220, 8], [264, -14, 266, 8]].filter(function (q) { return q[2]; }),
      s2checkpoints: [[47, 11], [86, 11], [115, 11], [144, 11], [184, 11], [223, 11], [269, 11]],
      candles: C, tiles: { gift: [[171, 11, 'gold']] }, goldenCandle: { col: 171, row: 11 },
      moon: {
        mars: true, ring: false,
        same: { cues: 340, at: [3, 11], met: true, len: 320,
          doors: [['p', 79, 9, 11], ['q', 139, 9, 11], ['r', 219, 9, 11], ['t', 265, 9, 11]],
          devils: [[155, 162, 14, 0.7, 'soft'], [175, 180, 12, 0.8], [241, 245, 12, 0.9], [133, 137, 12, 0.8]], sleep: [62, 132, 176, 281, 288, 295, 306, 315],
          decor: [[79, 5], [79, 1], [139, 5], [139, 1], [219, 5], [219, 1], [265, 5], [265, 1]],
          hints: [[20, 46, 20], [66, 80, 21, 420], [88, 113, 22], [126, 140, 23, 420], [209, 220, 24, 240], [150, 172, 25], [226, 236, 22], [250, 266, 26, 300]] },
        dust: { from: 27, on: 14, off: 6, zones: [[26, 45.5], [61, 79], [92, 113], [121, 139], [147, 183], [192, 207], [228, 264, 't'], [266, 351]], show: [[234, 238]], shapes: [[36, 5, 0], [70, 5, 1], [101, 5, 2], [130, 5, 3], [164, 5, 1], [198, 5, 0], [233, 5, 2], [254, 5, 3]], pools: [[26, 43], [148, 173]],
          shelves: [[29, 9, 3], [34, 7, 3], [39, 8, 3], [92, 10, 4, 3], [99, 9, 4, 3], [105, 10, 4, 3], [151, 10, 3], [156, 8, 3], [163, 9, 3], [119, 9, 3], [123, 6, 3], [228, 10, 4, 3, 0.5], [251, 9, 4, 3], [234, 9, 3], [192, 10, 4, 3], [199, 10, 4]],
          suns: [[74, 9, 'p', -1, 99999], [130, 5, 'q', 1, 480], [209, 9, 'r', -1, 99999], [246, 6, 't', -1, 480], [261, 5, 't', 1, 480]], lamp: [58], sneeze: 276, valley: [264, 344], button: [161, 5], dad: 298, backs: [62, 132, 176, 281, 288, 295] },
        props: [['truck', 8, 11], ['mom', 14, 11], ['dad', 16, 11], ['annie', 48.6, 11], ['mom', 142, 11], ['dad', 302, 11], ['shad', 304, 11]]
      },
      talk: [
        [12, 'MOM', 'Cover your mouth! You don\'t know whose lint that is!', 2.4],
        [400, 'MOM', 'I can only see your eyebrows, sweetheart.', 1.8, 'now'],
                [380, 'KINAN', 'Whoa. Who turned Mars off?', 1.6, 'now'],
        [384, 'KINAN', 'It\'s out. ...Come on, Same.', 1.6, 'now'],
        [49, 'ANNIE', 'You can\'t see where you\'re going. But you can see where you\'ve been.', 2.4],
        [68, 'KINAN', 'Same, shine over there! ...I have to go there first, don\'t I?', 2.4, 'now'],
        [81, 'RADIO', 'WHO TURNED THAT LAMP OFF? ...NO, SWEETIE. THE OTHER FOOT.', 2.6],
        [215, 'KINAN', 'I just walked backwards to go forwards. Mars is weird.', 2],
        [221, 'RADIO', 'IT SMELLS LIKE CLEAN SOCKS OUT HERE. ...IT IS SOCKS.', 2.4],
        [444, 'ANNIE', 'Two flowers! Look at the one, turn round, look at the other.', 2.6, 'now'],
        [388, 'KINAN', 'It tickles.', 1, 'now'],
        [392, 'KINAN', '...Oh. There\'s a LOT of them.', 2, 'now'],
        [408, 'DAD', 'I sneezed, too. And I got a mitten.', 2.2, 'now'],
        [404, 'DAD', 'That\'s MY button! ...Now I just need the shirt.', 2.4, 'now'],
        [420, 'ANNIE', 'Jump to where you think it is. Three beats later he shows you.', 2.6, 'now'],
        [424, 'ANNIE', 'That flower wants light. Go and look at it. Then he will.', 2.8, 'now'],
        [428, 'SHAD', 'Those racks swing back and forth. Watch one, then hop.', 2.6, 'now'],
        [432, 'ANNIE', 'Look straight at the flower from up here. Then hurry to the door!', 2.6, 'now'],
        [396, 'KINAN', 'Dad! It\'s YOUR button!', 1.6, 'now'],
        [440, 'SHAD', 'Hop, and wait for Same. Then you\'ll see the next one.', 2.8, 'now'],
        [436, 'SHAD', 'The flower\'s behind you. Turn round, look at it, then go.', 2.8, 'now']
      ],
      goal: { col: 310, row: 11 }
    }]
  });
})();
