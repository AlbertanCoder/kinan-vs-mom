/* ============================================================================
   WORLD 17, MARS, THE CASTLE: WALTER (a test level, never on the map: ?lab=w17-castle)
   A rover as big as a street, who's so busy that he never notices there's a boss fight (space/moon.js, WALTER).
     0  the rim             "Sample 4,016. Small. Loud."
     1  the jar             knock on the glass when it's rocking that way. Same knocks three beats later. Then it rolls
     2  across his back     an arm that scratches wherever it itches, and it itches wherever Kinan has been. Whatever Walter picks up is a step, for a while
     3  the mast            now the arm's a lift: let it scratch, hop on its tray, wait for the late one, and up. The second time it itches up there too
     4  the big dish        one push from him, one from Same. It has looked at the ground for years, and what was in it comes down
   ============================================================================ */
(function () {
  var W = 370, h = [], c; for (c = 0; c < W; c++) h.push(null);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  row(35, 39, 3); row(42, 45, 1, 1); row(56, 60, 1, 1); C.push([85, 6], [86, 4], [88, 3], [89, 0], [90, 0], [140, 1], [140, 0]); row(72, 80, 2, 2); row(98, 116, 2, 3); row(128, 131, 4, 1); C.push([154, 1], [157, -1], [159, -3], [161, -5], [166, -9], [161, -11], [159, -14], [154, -16], [157, -19], [154, -21]);
  KinanLevels.register({
    id: 'lab-w17-castle', world: 0, name: 'WALTER', theme: 500, up: 34, song: 'space',
    spawn: { col: 4, row: 6 },
    areas: [{
      id: 'moon', name: 'WALTER', cols: W, heights: h,
      solid: [[0, 7, 13, 14], [19, 4, 29, 6], [19, 7, 40, 10], [46, 7, 54, 10], [60, 7, 94, 10], [66, 4, 70, 6], [78, 3, 84, 6], [90, 2, 91, 6], [120, 7, 180, 10], [139, 4, 142, 6], [163, -5, 176, -4], [158, -22, 173, -21]],
      s2checkpoints: [[62, 6], [121, 6], [144, 6], [164, -6], [159, -23]],
      candles: C, tiles: { gift: [[140, -3, 'gold']] }, goldenCandle: { col: 140, row: -3 },
      moon: {
        mars: true, ring: false,
        same: { cues: 200, at: [2, 6], met: true, len: 190, fresh: 200, hints: [[62, 94, 31, 900], [95, 119, 32, 700]] },
        walter: { rim: 11, jar: [24, 4], roll: [30, 64], lift: [87, 7, 2, 3], fold: [3, 173, -6, 168, 175, -1], dish: 108, rides: [[150, 162, 0, 8, 159, -5, 180, 0], [163, 176, -7, -4, 154, -22, 330, 3]], pits: [[41, 45], [55, 59]], box: [], smash: [36, 50, 62], back: 7, itch: [[64, 92, -2, 8], [122, 129, 0, 8], [142, 147, 0, 8], [149, 162, 0, 8], [163, 176, -7, -4], [159, 168, -27, -22]], belt: [95, 119, 7], jar2: [134, 4],
          skin: [[19, 4, 29, 6], [19, 7, 40, 10], [46, 7, 54, 10], [60, 7, 94, 10], [66, 4, 70, 6], [78, 3, 84, 6], [90, 2, 91, 6], [120, 7, 180, 10], [139, 4, 142, 6], [163, -5, 176, -4], [158, -22, 173, -21]],
          hatch: [148, -2, 6],
          mast: 157, lever: [163, -23], door: [168, -27, -23], len: 181 },
        props: [['mom', 6, 6], ['dad', 2, 6], ['mom', 170, -23], ['dad', 172, -23]]
      },
      talk: [
        [5, 'MOM', 'Excuse me! Mr. Walter!', 1.5],
        [240, 'WALTER', 'SAMPLE 4,015.', 1.2, 'now'],
        [244, 'WALTER', 'SAMPLE 4,016. SMALL. LOUD.', 1.6, 'now'],
        [248, 'MOM', 'That\'s not a SAMPLE! That\'s my SON!', 1.8, 'now'],
        [252, 'WALTER', 'THANK YOU.', 1.2, 'now'],
        [256, 'WALTER', '4,016 IS LOOSE. IT WILL COME BACK. THEY ALWAYS DO.', 2.4, 'now'],
        [260, 'WALTER', 'I SAVE EVERYTHING. WHAT DOES NOT ARRIVE, I SEND AGAIN.', 2.6, 'now'],
        [264, 'WALTER', 'AAAAH. A BIT TO THE LEFT.', 1.6, 'now'],
        [268, 'WALTER', 'A STOP SIGN. COULD BE USEFUL.', 1.6, 'now'],
        [272, 'WALTER', 'A PIANO. COULD BE USEFUL.', 1.6, 'now'],
        [276, 'DAD', 'GIVE HIM BACK, YOU BIG GARAGE SALE!', 2, 'now'],
        [280, 'WALTER', 'A TRUCK. COULD BE...', 1.5, 'now'],
        [284, 'WALTER', 'NOT THAT ONE. THAT ONE IS NOT FOR THE SHELF.', 2.2, 'now'],
        [288, 'KINAN', 'It\'s only a rock.', 1.2, 'now'],
        [292, 'WALTER', 'YES.', 0.9, 'now'],
        [296, 'WALTER', 'OH. IT STILL GOES UP.', 1.8, 'now'],
        [300, 'KINAN', 'Can I make a call? It\'s important.', 1.8, 'now'],
        [304, 'WALTER', 'BIG DISH. NO WAITING. ONE CALL.', 2, 'now'],
        [308, 'WALTER', 'HE IS ALWAYS LATE. I DO NOT MIND LATE.', 2.4, 'now'],
        [320, 'DAD', 'Run at the glass when it\'s rocking that way! Then let Same do it.', 2.8, 'now'],
        [324, 'ANNIE', 'It itches where you\'ve BEEN. Keep moving!', 2.2, 'now'],
        [328, 'SHAD', 'Hop on whatever he bolts on. It doesn\'t stay long!', 2.4, 'now'],
        [332, 'SHAD', 'It wants two pushes! And you\'ve only got one of you! ...Wait. No, you don\'t!', 3.2, 'now'],
        [336, 'ANNIE', 'Make it itch right THERE. Then get out of the way!', 2.4, 'now'],
        [360, 'KINAN', 'Hello! It WORKS!', 1.2, 'now'],
        [352, 'ANNIE', 'His ARM! Scratch somewhere ELSE first, then kick it!', 2, 'now'],
        [348, 'DAD', 'It won\'t let you stand there! Run on the SPOT, kiddo!', 2, 'now'],
        [340, 'SHAD', 'Let him scratch. Then hop on his tray, bud. He goes UP!', 2.4, 'now']
      ],
      goal: { col: 171, row: -23 }
    }]
  });
})();
