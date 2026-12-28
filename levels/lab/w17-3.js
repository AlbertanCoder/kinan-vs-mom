/* ============================================================================
   WORLD 17, MARS, LEVEL 3: THE SLEEPING ROVERS (a test level, never on the map: ?lab=w17-3)
   The storm is over, but the lint still hangs there and it is night inside. The big rovers have put out their lights and shut their eyes (space/moon.js, THE SLEEPING ROVERS).
     A  one face to wipe               KICK next to it. His lamps come on, and the racks fold out in the light
     B  things with eyes               in the light they turn out to be socks. And this rover has no ears, he says
     C  one that looks the wrong way   one push, count to three, and then one together with Same
     D  a snorer                       eight beats, and he's off again
     D2 a wall                         his light is no use there. So make him look round
     E  two flowers, one door          the snorer comes first on the way. But not first in the right order
     F  the worst snorer               he's up for two and a half beats. Then Same wipes him, too
     G  the smallest                   and then all of them, one on every beat. He hops from head to head
   ============================================================================ */
(function () {
  var W = 470, h = [], c, hole = function (c) { return c >= 28 && c < 44 || c >= 98 && c < 116 || c >= 130 && c < 142 || c >= 196 && c < 202 || c >= 216 && c < 224 || c >= 228 && c < 239 || c >= 256 && c < 286 || c > 358; }; for (c = 0; c < W; c++) h.push(hole(c) ? null : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  row(30, 32, 8, 1); row(35, 37, 6, 1); row(40, 42, 7, 1); row(62, 74, 10, 3); row(100, 102, 7, 1); row(105, 107, 5, 1); row(110, 112, 6, 1); row(132, 134, 7, 1); row(137, 139, 6, 1); row(142, 144, 7, 1); row(147, 149, 4, 1); row(152, 153, 1, 1); row(185, 191, 4, 3); row(217, 220, 7, 1); row(224, 227, 10, 1); row(230, 235, 6, 1); for (var q = 0; q < 7; q++) C.push([259 + q * 4, [6, 5, 4, 5, 6, 5, 5][q]]); row(114, 116, 2, 1); C.push([47, 7], [48, 7]);
  KinanLevels.register({
    id: 'lab-w17-3', world: 0, name: 'THE SLEEPING ROVERS', theme: 500, up: 14, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'THE SLEEPING ROVERS', cols: W, heights: h,
      solid: [[60, -14, 76, 6], [156, 5, 157, 11], [183, 6, 194, 7], [205, -14, 207, 8]],
      s2checkpoints: [[46, 11], [82, 11], [119, 11], [160, 11], [210, 11], [246, 11]],
      candles: C, tiles: { gift: [[52, 2, 'gold']] }, goldenCandle: { col: 52, row: 2 },
      moon: {
        mars: true, ring: false,
        same: { cues: 324, at: [3, 11], met: true, len: 320,
          doors: [['s', 206, 9, 11]],
          devils: [[65, 69, 12, 0.8], [71, 75, 12, 0.8], [145, 149, 12, 0.8], [48, 53, 12, 0.6], [185, 191, 12, 0.8], [163, 168, 12, 0.7], [241, 243, 12, 0.5]], sleep: [246, 291, 300, 309, 318],
          decor: [[62, 2], [67, 5], [72, 1], [206, 5], [206, 1]],
          posters: [[163.4, 6, 'two']], hints: [[16, 44, 22], [52, 80, 23], [84, 116, 24], [120, 144, 25], [142, 156, 32, 600], [160, 204, 33, 1300], [160, 204, 26, 1300], [212, 240, 27], [246, 270, 22]] },
        dust: { from: 9999, on: 99999, off: 1, valley: [240, 350] },
        rove: {
          rovers: [[24, 11, 0, 1], [58, 11, 0, 1, 8, 44], [90, 11, 1, 1], [126, 11, 2, 1, 5.5], [172, 11, 2, 1], [187, 5, 1, 1], [250, 11, 3, 1], [214, 11, 2, 1, 2.8], [154, 11, 0, 1, 8, 20]],
          racks: [[30, 10, 3, 0], [35, 8, 3, 0], [40, 9, 3, 0], [46, 9, 3, 1, -1], [51, 6, 3, 1, -1], [100, 9, 3, 2], [105, 7, 3, 2], [110, 8, 3, 2], [132, 9, 3, 3], [137, 8, 3, 3], [178, 9, 3, 4], [197, 10, 4, 4],
            [218, 10, 3, 7], [230, 10, 3, 7], [234, 9, 3, 7],
            [118, 9, 3, 3, -1], [113, 5, 3, 3, -1],
            [142, 9, 3, 8, -1], [147, 6, 3, 8, -1], [151, 3, 3, 8, -1]],
          heads: [[259, 10], [263, 9], [267, 8], [271, 9], [275, 10], [279, 9], [283, 9]],
          eyes: [[203, 10, 4, 1, 's'], [203, 4, 5, 1, 's']] },
        props: [['mom', 54, 11], ['dad', 14, 11], ['annie', 17, 11], ['shad', 84, 11], ['dad', 293, 11], ['mom', 296, 11], ['annie', 303, 11]]
      },
      talk: [
        [9, 'DAD', 'They\'ve switched themselves off.', 1.2],
        [16, 'ANNIE', 'There\'s lint in his face! Wipe it off. Gently.', 1.8, 'now'],
        [356, 'ROVER', 'IS IT GONE?', 1.2, 'now'], [360, 'KINAN', 'Yeah. It\'s gone.', 1.4, 'now'],
        [364, 'MOM', 'Hold still. Behind the ears, too.', 1.8, 'now'], [368, 'ROVER', 'I DO NOT HAVE EARS.', 1.6, 'now'], [376, 'MOM', 'Then it won\'t take long.', 1.6, 'now'],
        [388, 'ROVER', 'FIVE MORE MINUTES.', 1.4, 'now'],
        [392, 'KINAN', 'Whose washing is that on your mast?', 1.8, 'now'], [396, 'ROVER', 'NOBODY REMEMBERS. WE JUST KEEP IT CLEAN.', 2.4, 'now'],
        [400, 'ALL THE ROVERS', 'IS IT GONE? IS IT GONE? IS IT GONE?', 1.8, 'now'],
        [404, 'ROVER', 'WE WILL LEAVE ONE LIGHT ON.', 2, 'now'], [408, 'ROVER', '...A SMALL ONE.', 2, 'now'],
        [412, 'ANNIE', 'Stand by his face and wipe it. Then he\'ll put his lamps on.', 2.6, 'now'],
        [416, 'MOM', 'In the light it\'s only a sock, sweetheart.', 2.2, 'now'],
        [420, 'MOM', 'He needs two at once. Push, count to three, and push with your friend.', 3, 'now'],
        [424, 'SHAD', 'That one falls asleep again. Wipe, and run!', 2.4, 'now'],
        [428, 'SHAD', 'Use the snorer to get up there, bud. Then come back and wake him again.', 3, 'now'],
        [432, 'SHAD', 'Wipe, hop, and wait on the rock. Same wipes him, too.', 2.8, 'now'],
        [436, 'ROVER', 'MOM CHECKED THERE ALREADY.', 1.8, 'now'],
        [440, 'ROVER', 'STILL NO EARS.', 1.4, 'now'],
        [444, 'ROVER', 'IS SOMEBODY BEHIND ME?', 1.6, 'now'], [448, 'KINAN', 'Not yet!', 1, 'now'],
        [452, 'ANNIE', 'His light goes the wrong way. Make him look round!', 2.4, 'now'],
        [456, 'SHAD', 'He dozed off before you got there.', 1.8, 'now']
      ],
      goal: { col: 306, row: 11 }
    }]
  });
})();
