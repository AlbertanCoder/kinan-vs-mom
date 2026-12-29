/* ============================================================================
   WORLD 18, THE RINGS, LEVEL 4: UNDER THE DANCE FLOOR (a test level, never on the map: ?lab=w18-4)
   The record has an underside, and a slam pushes him off to the other side (space/moon.js, UNDER THE DANCE FLOOR).
     A  up             he slams, and stands on the ceiling
     B  the stompers   one of them lands up there, the floor bulges down here
     *  Annie          everything falls out of his pockets
     C  the waiters    a wall that hangs down: off onto a tray, under it, and up again
     D  backwards      the record turns, and then it turns the other way: up there when it helps, down on the trays when it doesn't
     E  side B         the record's turned over, and the picture turns with it: rolling dancers to hop, a wall that's too high, so he slams over to the other side and back, two of them throw him over a wall, and a slam through the drum skin
     The golden candle is on TOP of the record: he falls up through the first gap and slams there
   ============================================================================ */
(function () {
  /* 15 columns more of quiet ceiling after the curtain (Annie's talk fits there), and 20 more on side B: slam over to the other side, and back */
  var f = function (x) { return x + (x > 1500 ? 240 : 0) + (x > 4650 ? 320 : 0); }, f2 = function (q) { return [f(q[0]), f(q[1])].concat(q.slice(2)); }, f1 = function (q) { return [f(q[0])].concat(q.slice(1)); };
  var W = 445, h = [], c, C = []; for (c = 0; c < W; c++) h.push(null);
  for (c = 15; c < 33; c += 3) C.push([c, 4]); C.push([35, 3], [36, 1], [37, 0]); for (c = 46; c < 62; c += 3) C.push([c, 4]); for (c = 86; c < 108; c += 3) C.push([c, 4]);
  for (c = 112; c < 136; c += 4) C.push([c, 9]); for (c = 122; c < 136; c += 3) C.push([c, 4]); for (c = 143; c < 155; c += 3) C.push([c, 9]); for (c = 156; c < 166; c += 3) C.push([c, 4]); for (c = 169; c < 181; c += 3) C.push([c, 4]);
  for (c = 193; c < 206; c += 3) C.push([c, 4]); for (c = 213; c < 224; c += 3) C.push([c, 9]); for (c = 227; c < 240; c += 3) C.push([c, 4]); C.push([44, 0], [46, 0], [48, 0], [142, 1], [141, -1], [138, 0], [136, 0], [158, 0], [159, 0], [160, 0], [161, 0], [162, 0]); C.push([321, -1], [321, -3], [323, -4]);
  C = C.map(function (q) { return [f(q[0] * 16) / 16, q[1]]; }); for (c = 95; c < 110; c += 3) C.push([c, 4]);
  /* side B: x, and how high over his feet */
  var SB = [[4060, 10], [4084, 10], [4124, 44], [4152, 62], [4180, 44]]; for (c = 4230; c < 4600; c += 46) SB.push([c, 58]); SB.push([4738, 44], [4738, 66], [4741, 90], [4758, 109], [4782, 116], [4806, 110], [4828, 92], [4850, 10], [4870, 10], [5012, 44], [5030, 73], [5047, 95], [5065, 110], [5082, 117], [5100, 117], [5117, 106], [5135, 84], [5135, 62]);
  SB = SB.map(f1).concat([[4928, 10], [4950, 10], [5016, 102], [5040, 102], [5064, 102], [5118, 10], [5140, 10], [5162, 10]]);
  KinanLevels.register({
    id: 'lab-w18-4', world: 0, name: 'UNDER THE DANCE FLOOR', theme: 500, up: 20, song: 'space',
    spawn: { col: 4, row: 9 },
    areas: [{
      id: 'moon', name: 'UNDER THE DANCE FLOOR', cols: W, heights: h, solid: [], s2checkpoints: [], candles: C, tiles: {}, goldenCandle: { col: 110, row: 9 },
      moon: {
        party: true, ring: false, same: { cues: 370, at: [-30, 7], len: 60 },
        ceil: {
          start: [70, 160], sign: [300, 96],
          rects: [[-40, 232, 160, 190, 'd'], [120, 556, 30, 56, 'c'], [396, 440, 56, 92, 's'], [612, 1336, 30, 56, 'c'], [806, 836, -70, 30, 'p'], [1060, 1336, 160, 190, 'd'], [1318, 1336, 56, 160, 'g'],
            [1336, 2260, 30, 56, 'c'], [1890, 1930, 56, 138, 's'], [2200, 2232, 98, 230, 'p'], [2480, 2940, 30, 56, 'c'], [2662, 2702, 56, 138, 's'], [2800, 2832, 98, 230, 'p'],
            [3000, 3900, 30, 56, 'c', 1], [3330, 3362, 98, 230, 'p'], [3510, 3550, 56, 138, 's'], [3700, 3732, 98, 230, 'p'],
            [3960, 5100, 30, 56, 'c', 0, 1], [4136, 4168, 56, 80, 's'], [4744, 4780, 56, 138, 's'], [5052, 5092, 56, 142, 's'], [5100, 5170, 40, 56, 'm'], [2640, 2670, -70, 30, 'p'], [2060, 2090, -70, 30, 'p'], [5170, 5800, 30, 56, 'c'], [5170, 5202, 56, 230, 's']].map(f2).concat([[4886, 5210, 168, 200, 'd'], [4984, 5020, 56, 146, 's'], [5104, 5140, 78, 168, 'p']]), flip: [4900, 5200],
          trays: [[1740, 2186, 168, 1.1, 128], [2246, 2530, 168, 1.35, 120], [2550, 2792, 168, 1.1, 118], [3050, 3334, 168, 1.35, 76], [3366, 3696, 168, 1.35, 76], [3736, 3930, 168, 1.35, 76]].map(f2),
          bul: [[730, 4, 0], [850, 4, 2], [960, 4, 0, 1], [2040, 4, 1], [2550, 4, 0], [2625, 4, 1], [2750, 4, 2], [2890, 4, 3, 1], [3170, 4, 2], [3622, 4, 0], [3820, 4, 2], [4714, 3, 0, 1, 1]].map(f1),
          waves: [[4210, 4610, 2.7, 6, 0, -1], [4210, 4610, 2.7, 6, 3, -1]].map(f2), rows: [[4884, 5054, 4, 0, 1]].map(f2), nets: [[2940, 3000], [3900, 3960]].map(f2),
          flags: [[500, -1], [640, -1], [1084, -1], [2186, -1], [2500, -1], [3022, -1], [3576, -1], [3980, -1], [4632, -1], [4660, -1], [4806, -1]].map(f1), room: [1130, 1318, 1230], hole: [5664, 5726], sideB: { at: 4252, can: SB }, gold: [2380, 14], clear: [5950, 6140], up: [540, 806], up2: [2330, 2880]
        },
        props: [['truck', 0, 9], ['dad', 8, 9], ['shad', 10, 9], ['annie', 76, 9], ['mom', 378, 1], ['dad', 380, 1]]
      },
      talk: [
        [370, 'SHAD', 'No floor. Good CEILING, though! SLAM!', 1.8, 'now'],
        [374, 'KINAN', 'I\'m a BAT!', 1.1, 'now'],
        [378, 'KINAN', 'Hey! Everything\'s falling UP!', 1.6, 'now'],
        [382, 'KINAN', '...Are you going to tell Mom?', 1.4, 'now'],
        [386, 'ANNIE', 'The first time I saw him, I said I\'d have him deleted by breakfast.', 2.4, 'now'],
        [390, 'KINAN', 'What did he say?', 1, 'now'],
        [394, 'ANNIE', 'Beep. ...It was a nice one, though.', 2.1, 'now'],
        [398, 'ANNIE', 'Kinan! Your shoelace is undone!', 1.8, 'now'],
        [402, 'ANNIE', 'Watch the bumps, not the feet! And if you drop off, slam right back!', 2.6, 'now'],
        [406, 'WAITER', 'Going down, sir?', 1.2, 'now'],
        [410, 'MOM', 'KINAN! Where did YOU come up from?', 1.6, 'now'],
        [414, 'RINGER', 'And now... BACKWARDS!', 1.4, 'now'],
        [418, 'KINAN', 'Downstairs. I took the ceiling.', 1.6, 'now'],
        [422, 'ANNIE', 'And then I had to tell him that myself.', 1.7, 'now'],
        [426, 'ANNIE', 'He left a NOTE. So nobody TOOK Glitchy?', 1.8, 'now'],
        [430, 'KINAN', 'NOW I\'m the right way up! It\'s everybody ELSE who\'s upside down!', 2.2, 'now']
      ],
      goal: { col: 374, row: 1 }
    }]
  });
})();
