/* ============================================================================
   WORLD 17, MARS, LEVEL 1: SAME (a test level, never on the map: ?lab=w17-1)
   A small rover does whatever Kinan does, three beats later, in the same spot (space/moon.js, MARS).
     A  hello                         he jumps, he waits, the rover jumps
     B  a bell that wants two dings   one of them can be Same's
     C  a pedal and a round door      stand on it, then be at the door when he stands on it
     D  a pedal and an ironing board  the same, with a hole in between
     E  a wall one friend too high    he can be stood on
        and a nook up behind it       for whoever plays with him a bit longer
     F  a ledge two jumps high        and he jumps, too
     G  lint devils                   they go dizzy when they run into him
     H  two pedals, one up high       he is the step and the weight at the same time
     I  a devil in the way            Same stops it, and then he lifts
     J  the run                       a pedal, and he steps on it just when the next board is needed
     K  the last board                now Kinan holds it for him
     L  a fist, held out
   ============================================================================ */
(function () {
  var W = 520, h = [], c; for (c = 0; c < W; c++) h.push(c >= 94 && c < 103 || c >= 245 && c < 252 || c >= 272 && c < 279 || c >= 288 && c < 297 || c > 364 ? null : c === 80 || c === 110 ? 176 : c > 80 && c < 110 ? 160 : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); }, arc = function (a, r, n) { for (var k = 0; k < n; k++) C.push([a + k, r - Math.round(Math.sin(k / (n - 1) * 3.14) * 2)]); };
  arc(24, 8, 4); arc(30, 6, 4); C.push([46, 9]); row(70, 71, 8, 1); row(95, 101, 7); row(121, 125, 5); C.push([118, 3], [117, 1]); row(163, 172, 10, 3); C.push([187, 8], [187, 6]); row(230, 242, 2, 3); row(246, 250, 1); row(256, 259, 2, 3); row(261, 264, 0, 1); row(267, 269, 2, 2); row(273, 277, 1); row(289, 295, 1); row(309, 313, 10); row(196, 198, -2, 1);
  KinanLevels.register({
    id: 'lab-w17-1', world: 0, name: 'SAME', theme: 500, up: 18, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'SAME', cols: W, heights: h,
      solid: [[25, 10, 28, 11], [31, 8, 34, 11], [53, -18, 55, 8], [70, 10, 71, 11], [76, -18, 78, 8], [105, 8, 107, 9], [118, 7, 127, 11], [106, 0, 117, 1], [139, 4, 152, 11], [160, -6, 174, 8], [189, 7, 195, 11], [203, -18, 205, 8], [197, 0, 200, 1], [209, -8, 217, 8], [224, 4, 244, 14], [252, 4, 271, 14], [262, 2, 263, 3], [279, 4, 287, 14], [297, 4, 303, 14], [321, -18, 323, 8]],
      s2checkpoints: [[59, 11], [112, 11], [156, 11], [177, 11], [207, 11], [225, 3], [305, 11]],
      candles: C, tiles: { gift: [[108, -5, 'gold']] }, goldenCandle: { col: 108, row: -5 },
      moon: {
        mars: true, ring: false,
        same: { cues: 370, at: [19, 11], len: 328,
          bells: [[46, 7, 2, 'a']], plates: [[67, 12, 'b'], [91, 10, 'c'], [106, 8, 'c'], [187, 12, 'd'], [192, 7, 'd'], [226.5, 4, 'r'], [253, 4, 's'], [281, 4, 'e'], [299.4, 4, 'e']],
          doors: [['a', 54, 9, 11], ['b', 77, 9, 11], ['d', 204, 9, 11], ['bump', 322, 9, 11]], boards: [['c', 94, 10, 9], ['r', 245, 4, 7, 34, 1], ['s', 272, 4, 7, 34, 1], ['e', 288, 4, 9, 64]],
          devils: [[161, 168, 12, 1.4, 'big'], [179, 185, 12, 0.7], [210, 221, 12, 1.2, 'big']], sleep: [30, 62, 87, 131, 200, 236, 262, 336], looks: [[59, 'SAAAME?', 0, 60], [308, 'SAME...?', 3, 80]],
          decor: [[54, 5], [54, 1], [77, 5], [77, 1], [163, 6], [166.4, 6, 'shirt'], [169.8, 6], [164.7, 2], [168.1, 2], [204, 5], [204, 1], [226.4, 8], [234, 8], [258, 8], [266, 8], [283, 8], [300, 8], [322, 5], [322, 1], [211.6, 6], [215, 6], [122, 9.4], [145, 8]],
          chimes: [[141.4, 1], [143.9, 1], [146.4, 1], [148.9, 1], [151.4, 1]],
          posters: [[38, 6, 'bell'], [112.4, 5, 'head'], [131.4, 4, 'lift'], [154, 6, 'devil'], [198.6, 0, 'pair'], [307, 6, 'lost'], [314.4, 6, 'fist'], [107.4, 0, 'socks']],
          hints: [[36, 53, 20], [57, 77, 21], [79, 103, 21], [108, 118, 22], [128, 139, 23], [153, 175, 24], [176, 203, 25], [206, 224, 24], [224, 280, 26], [280, 304, 28], [304, 322, 27]] },
        props: [['truck', 6, 11], ['dad', 83, 9], ['mom', 58, 11], ['annie', 114, 11], ['shad', 134.4, 11], ['mom', 157.4, 11], ['shad', 206.6, 11], ['dad', 327.6, 11], ['chenoa', 329.4, 11]]
      },
      talk: [
        [370, '???', 'SAME.', 1, 'now'],
        [374, 'KINAN', '...Is that your name?', 1.4, 'now'],
        [378, 'SAME', 'SAME.', 0.9, 'now'],
        [382, 'KINAN', '...Maybe. It\'s hard to tell.', 1.8, 'now'],
        [81, 'DAD', 'He agrees with everything. Enjoy it. That stops at thirteen.', 2.4],
        [386, 'MOM', 'Say thank you, Kinan.', 1.2, 'now'],
        [390, 'KINAN', 'Thank you!', 0.9, 'now'],
        [394, 'SAME', 'SAME.', 0.9, 'now'],
        [109, 'ANNIE', 'So there are two of you now. Does Mom know?', 2],
        [133, 'SHAD', 'That\'s a tall one. I\'d ask a friend.', 1.8],
        [156, 'MOM', 'That lint is full of static! Don\'t touch it!', 2],
        [178, 'KINAN', 'This one\'s for both of us, Same.', 1.7],
        [208, 'SHAD', 'YOU did this to me when you were three. All summer.', 2.2],
        [398, 'KINAN', 'Hey, Same. Fist bump?', 1.5, 'now'],
        [418, 'KINAN', '...Same.', 1.6, 'now'],
        [322, 'CHENOA', 'Does he do homework, too?', 1.8],
        [450, 'SHAD', 'You ding it once, bud. Then let him ding it.', 2.4, 'now'],
        [454, 'SHAD', 'Stand on the pedal for a bit. Then go and wait. He\'ll stand on it, too.', 3, 'now'],
        [458, 'ANNIE', 'Stand at the wall for a bit, step back, then hop on his head.', 3, 'now'],
        [462, 'SHAD', 'Jump at the wall. Then get on him, and jump again when he\'s up.', 3, 'now'],
        [466, 'MOM', 'Stand where the lint turns round, then back off. Let him take it.', 3, 'now'],
        [470, 'SHAD', 'Wait on the pedal, then get on his head, then up you go.', 3, 'now'],
        [474, 'SHAD', 'Step on the pedal and run! He\'ll step on it just in time.', 2.6, 'now'],
        [478, 'DAD', 'Hold out your fist and wait. He needs a second.', 2.6, 'now'],
        [482, 'SHAD', 'Hold the pedal for him, bud!', 2, 'now']
      ],
      goal: { col: 333, row: 11 }
    }]
  });
})();
