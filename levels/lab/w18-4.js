/* ============================================================================
   WORLD 18, THE RINGS, LEVEL 4: UNDER THE DANCE FLOOR (a test level, never on the map: ?lab=w18-4)
   The record has an underside, and a slam pushes him off to the other side (space/moon.js, UNDER THE DANCE FLOOR).
     A  up             he slams, and stands on the ceiling
     B  the stompers   one of them lands up there, the floor bulges down here
     *  Annie          everything falls out of his pockets
     C  the waiters    a wall that hangs down: off onto a tray, under it, and up again
     D  backwards      the record turns, and then it turns the other way: up there when it helps, down on the trays when it doesn't
     E  the chorus     a whole row jumps, one after the other, right at him, and out through the hole
     The golden candle is on TOP of the record: he falls up through the first gap and slams there
   ============================================================================ */
(function () {
  var W = 410, h = [], c, C = []; for (c = 0; c < W; c++) h.push(null);
  for (c = 15; c < 33; c += 3) C.push([c, 4]); C.push([35, 3], [36, 1], [37, 0]); for (c = 46; c < 62; c += 3) C.push([c, 4]); for (c = 86; c < 108; c += 3) C.push([c, 4]);
  for (c = 112; c < 136; c += 4) C.push([c, 9]); for (c = 122; c < 136; c += 3) C.push([c, 4]); for (c = 143; c < 155; c += 3) C.push([c, 9]); for (c = 156; c < 166; c += 3) C.push([c, 4]); for (c = 169; c < 181; c += 3) C.push([c, 4]);
  for (c = 193; c < 206; c += 3) C.push([c, 4]); for (c = 213; c < 224; c += 3) C.push([c, 9]); for (c = 227; c < 240; c += 3) C.push([c, 4]); for (c = 251; c < 283; c += 4) C.push([c, 5]); C.push([44, 0], [46, 0], [48, 0], [142, 1], [141, -1], [138, 0], [136, 0], [158, 0], [159, 0], [160, 0], [161, 0], [162, 0]); C.push([285, 3], [286, 1], [286, -1], [287, -3], [289, -4]);
  KinanLevels.register({
    id: 'lab-w18-4', world: 0, name: 'UNDER THE DANCE FLOOR', theme: 500, up: 20, song: 'space',
    spawn: { col: 4, row: 9 },
    areas: [{
      id: 'moon', name: 'UNDER THE DANCE FLOOR', cols: W, heights: h, solid: [], s2checkpoints: [], candles: C, tiles: {}, goldenCandle: { col: 110, row: 9 },
      moon: {
        party: true, ring: false, same: { cues: 335, at: [-30, 7], len: 60 },
        ceil: {
          start: [70, 160], sign: [300, 96],
          rects: [[-40, 232, 160, 190, 'd'], [120, 556, 30, 56, 'c'], [396, 440, 56, 92, 's'], [612, 1336, 30, 56, 'c'], [806, 836, -70, 30, 'p'], [1060, 1336, 160, 190, 'd'], [1318, 1336, 56, 160, 'g'],
            [1336, 2260, 30, 56, 'c'], [1890, 1930, 56, 138, 's'], [2200, 2232, 98, 230, 'p'], [2480, 2940, 30, 56, 'c'], [2662, 2702, 56, 138, 's'], [2800, 2832, 98, 230, 'p'],
            [3000, 3900, 30, 56, 'c', 1], [3330, 3362, 98, 230, 'p'], [3510, 3550, 56, 138, 's'], [3700, 3732, 98, 230, 'p'],
            [3960, 4560, 30, 56, 'c', 0, 1], [4262, 4302, 56, 138, 's'], [2640, 2670, -70, 30, 'p'], [2060, 2090, -70, 30, 'p'], [4630, 5260, 30, 56, 'c'], [4630, 4662, 56, 230, 's']],
          trays: [[1740, 2186, 168, 1.1, 128], [2246, 2530, 168, 1.35, 120], [2550, 2792, 168, 1.1, 118], [3050, 3334, 168, 1.35, 104], [3372, 3692, 168, 1.35, 104], [3742, 3930, 168, 1.35, 104], [4120, 4430, 168, 1.35, 104]],
          bul: [[730, 4, 0], [850, 4, 2], [960, 4, 0, 1], [2040, 4, 1], [2550, 4, 0], [2625, 4, 1], [2750, 4, 2], [2890, 4, 3, 1], [3170, 4, 2], [3622, 4, 0], [3820, 4, 2]],
          waves: [[4030, 4262, 2.7, 5, 0, -1]], rows: [[4320, 4556, 7, 0]], nets: [[2940, 3000], [3900, 3960]],
          flags: [[500, -1], [640, -1], [1084, -1], [2186, -1], [2500, -1], [3022, -1], [3576, -1], [3980, -1]], room: [1130, 1318, 1230], hole: [4564, 4626], gold: [2140, 14], clear: [4846, 5036], up: [540, 806], up2: [2090, 2640]
        },
        props: [['truck', 0, 9], ['dad', 8, 9], ['shad', 10, 9], ['annie', 76, 9], ['mom', 309, 1], ['dad', 311, 1]]
      },
      talk: [
        [335, 'SHAD', 'No floor. Good CEILING, though! SLAM!', 1.8, 'now'],
        [339, 'KINAN', 'I\'m a BAT!', 1.1, 'now'],
        [343, 'KINAN', 'Hey! Everything\'s falling UP!', 1.6, 'now'],
        [347, 'KINAN', '...Are you going to tell Mom?', 1.4, 'now'],
        [351, 'ANNIE', 'The first time I saw him, I said I\'d have him deleted by breakfast.', 2.8, 'now'],
        [355, 'KINAN', 'What did he say?', 1.2, 'now'],
        [359, 'ANNIE', 'Beep. ...It was a nice one, though.', 2.4, 'now'],
        [363, 'ANNIE', 'Kinan! Your shoelace is undone!', 1.8, 'now'],
        [367, 'ANNIE', 'Watch the bumps, not the feet! And if you drop off, slam right back!', 2.6, 'now'],
        [371, 'WAITER', 'Going down, sir?', 1.2, 'now'],
        [375, 'MOM', 'KINAN! Where did YOU come up from?', 1.6, 'now'],
        [379, 'RINGER', 'And now... BACKWARDS!', 1.4, 'now'],
        [383, 'KINAN', 'Downstairs. I took the ceiling.', 1.6, 'now'],
        [387, 'ANNIE', 'And then I had to tell him that myself.', 2, 'now'],
        [391, 'ANNIE', 'He left a NOTE. So nobody TOOK Glitchy?', 1.8, 'now']
      ],
      goal: { col: 305, row: 1 }
    }]
  });
})();
