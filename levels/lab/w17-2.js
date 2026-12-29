/* ============================================================================
   WORLD 17, MARS, LEVEL 2: NOW YOU SEE IT (a test level, never on the map: ?lab=w17-2)
   Lint so thick that nobody sees a thing. But the small rover has headlights, and he is where Kinan was three beats ago (space/moon.js, NOW YOU SEE IT).
     A  three racks over deep lint    he sees them. Then the wave comes
     B  a lamp that is out            click, click. And a flower that lives on light
     C  racks that swing              over a real hole
     D  the flower on the pole        somebody has to look at it from up here
     E  racks that only his lamps find   hop, wait, look. And something under the lint, for whoever wades about
     F  a rock with ears              nobody ever saw a lint hare move: in Same's light they are rocks, honest. Look away and he comes. Look at him and he's a step
     G  a rock on a rock              the next wall is higher. Turn your back on them until they've piled up beside you
     G2 I'M A HILL                    the big one. Once somebody sits on him he runs, over every hole. Same lights the way: lamps on the floor, jump. Lamps on a cord, stay down
     H  the sneeze                    first his. Then the other one. And that's how much of him was lint
   ============================================================================ */
(function () {
  var W = 620, h = [], c, hole = function (c) { return c >= 26 && c < 44 || c >= 90 && c < 112 || c >= 148 && c < 174 || c >= 190 && c < 206 || c >= 226 && c < 237 || c >= 264 && c < 274 || c >= 292 && c < 302 || c >= 318 && c < 330 || c >= 346 && c < 361 || c > 450; }; for (c = 0; c < W; c++) h.push(hole(c) ? null : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  row(29, 31, 8, 1); row(34, 36, 6, 1); row(33, 37, 13, 2); row(39, 41, 7, 1); row(94, 96, 7, 1); row(100, 102, 6, 1); row(107, 109, 7, 1); C.push([123, 5], [124, 5]); C.push([157, 6], [164, 7], [201, 8], [152, 8], [113, 10], [114, 10], [207, 10], [208, 10], [209, 10], [238, 10], [239, 10]); row(195, 200, 7); row(229, 232, 6); row(235, 237, 7, 1); [[264, 274], [292, 302], [318, 330], [346, 361]].forEach(function (q) { for (var i = 0; i < 5; i++) { var k = Math.round(q[0] + 1 + i * (q[1] - q[0] - 3) / 4), n = (q[1] - q[0]) * 16 + 88; C.push([k, Math.floor((120 - Math.sin(3.1416 * (k * 16 + 52 - q[0] * 16) / n) * Math.min(96, 26 + n * 0.2)) / 16)]); } }); row(384, 386, 4, 1); row(391, 393, 4, 1); row(398, 400, 4, 1);
  KinanLevels.register({
    id: 'lab-w17-2', world: 0, name: 'NOW YOU SEE IT', theme: 500, up: 14, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'NOW YOU SEE IT', cols: W, heights: h,
      solid: [[26, 14, 43, 14], [78, -14, 80, 8], [138, -14, 140, 8], [148, 14, 173, 14], [168, 11, 170, 11], [172, 11, 173, 11], [218, 6, 220, 11], [251, 5, 252, 11]].filter(function (q) { return q[2]; }),
      s2checkpoints: [[47, 11], [86, 11], [115, 11], [144, 11], [184, 11], [223, 11], [239, 11], [254, 11], [374, 11]],
      candles: C, tiles: { gift: [[171, 11, 'gold']] }, goldenCandle: { col: 171, row: 11 },
      moon: {
        mars: true, ring: false,
        same: { cues: 480, at: [3, 11], met: true, len: 420,
          doors: [['p', 79, 9, 11], ['q', 139, 9, 11]],
          devils: [[155, 162, 14, 0.7, 'soft'], [175, 180, 12, 0.8], [133, 137, 12, 0.8]], sleep: [62, 132, 176, 385, 392, 399, 410, 419],
          decor: [[79, 5], [79, 1], [139, 5], [139, 1]],
          hints: [[20, 46, 20], [66, 80, 21, 420], [88, 113, 22], [126, 140, 23, 420], [207, 219, 24, 420], [150, 172, 25], [226, 236, 22], [240, 250, 30, 420], [253, 263, 26, 420]] },
        dust: { from: 27, on: 14, off: 6, zones: [[26, 45.5], [61, 79], [92, 113], [121, 139], [147, 183], [192, 224], [228, 451]], show: [[234, 238]], shapes: [[36, 5, 0], [70, 5, 1], [101, 5, 2], [130, 5, 3], [164, 5, 1], [198, 5, 0], [233, 5, 2], [262, 5, 3], [292, 5, 1], [322, 5, 2], [350, 5, 0]], pools: [[26, 43], [148, 173]],
          shelves: [[29, 9, 3], [34, 7, 3], [39, 8, 3], [92, 10, 4, 3], [99, 9, 4, 3], [105, 10, 4, 3], [151, 10, 3], [156, 8, 3], [163, 9, 3], [119, 9, 3], [123, 6, 3], [228, 10, 4, 3, 0.5], [234, 9, 3], [192, 10, 4, 3], [199, 10, 4]],
          suns: [[74, 9, 'p', -1, 99999], [130, 5, 'q', 1, 480]], lamp: [58], sneeze: 376.5, valley: [368, 448], button: [161, 5], dad: 402, backs: [62, 132, 176, 385, 392, 399],
          hare: [[211, 209, 217], [242, 240, 250], [244.5, 240, 250, 1]], ride: { at: 258.5, stop: 372, holes: [[264, 273], [292, 301], [318, 329], [346, 360]], obs: [[283, 'low'], [297, 'up'], [310, 'low'], [324, 'up'], [337, 'low'], [353, 'up'], [366, 'low']] } },
        props: [['truck', 8, 11], ['mom', 14, 11], ['dad', 16, 11], ['annie', 48.6, 11], ['mom', 142, 11], ['dad', 406, 11], ['shad', 408, 11]]
      },
      talk: [
        [12, 'MOM', 'Cover your mouth! You don\'t know whose lint that is!', 2.4],
        [540, 'MOM', 'I can only see your eyebrows, sweetheart.', 1.8, 'now'],
                [520, 'KINAN', 'Whoa. Who turned Mars off?', 1.6, 'now'],
        [524, 'KINAN', 'It\'s out. ...Come on, Same.', 1.6, 'now'],
        [49, 'ANNIE', 'You can\'t see where you\'re going. But you can see where you\'ve been.', 2.4],
        [68, 'KINAN', 'Same, shine over there! ...I have to go there first, don\'t I?', 2.4, 'now'],
        [81, 'RADIO', 'WHO TURNED THAT LAMP OFF? ...NO, SWEETIE. THE OTHER FOOT.', 2.6],
        [221, 'KINAN', 'I looked back to get ahead. Mars is weird.', 1.8],
        [229, 'RADIO', 'IT SMELLS LIKE CLEAN SOCKS OUT HERE. ...IT IS SOCKS.', 2.4],
        [584, 'ANNIE', 'I never saw a hill with ears. Shine on it, then climb on up!', 2.6, 'now'],
        [528, 'KINAN', 'It tickles.', 1, 'now'],
        [532, 'KINAN', '...Oh. There\'s a LOT of them.', 2, 'now'],
        [548, 'DAD', 'I sneezed, too. And I got a mitten.', 2.2, 'now'],
        [544, 'DAD', 'That\'s MY button! ...Now I just need the shirt.', 2.4, 'now'],
        [560, 'ANNIE', 'Jump to where you think it is. Three beats later he shows you.', 2.6, 'now'],
        [564, 'ANNIE', 'That flower wants light. Go and look at it. Then he will.', 2.8, 'now'],
        [568, 'SHAD', 'Those racks swing back and forth. Watch one, then hop.', 2.6, 'now'],
        [588, 'KINAN', '...You were mostly lint.', 1.6, 'now'],
        [600, 'ANNIE', 'Don\'t look at them yet! Turn away till they\'re close. THEN look.', 2.8, 'now'],
        [592, 'KINAN', 'This hill is warm.', 1.4, 'now'],
        [596, 'SHAD', 'A lamp on the floor? Jump! A lamp on a cord? Stay down!', 2.8, 'now'],
        [572, 'ANNIE', 'Look straight at the flower from up here. Then hurry to the door!', 2.6, 'now'],
        [536, 'KINAN', 'Dad! It\'s YOUR button!', 1.6, 'now'],
        [580, 'SHAD', 'Hop, and wait for Same. Then you\'ll see the next one.', 2.8, 'now'],
        [576, 'SHAD', 'He only comes when nobody looks. Look at him, and he holds still.', 2.8, 'now']
      ],
      goal: { col: 414, row: 11 }
    }]
  });
})();
