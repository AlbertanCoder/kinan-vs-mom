/* ============================================================================
   WORLD 18, THE RINGS, LEVEL 8: LAST SONG (a test level, never on the map: ?lab=w18-8)
   While the song sings a line, a moon stays awake. Once round lights all its lamps, and then it throws him to the next one,
   and goes to sleep for good (space/moon.js, LAST SONG).
     A  big ones: once round and off. Somebody's asleep on the third
     G  gold: it's back the way he came, and up. He has to run that one, too
     B  two ways: three small ones in a row, half as long awake, or up to the one with the candles. Then one that swings, and one with two dancers going the other way
     C  three that are dark already. The song shows them for one beat in eight, so he has to remember where they were
     D  the top. Somebody in sunglasses
     E  after him: the moons that he lit are awake once more, with all their lamps on, so he only has to aim and jump.
        Two quick jumps in a row, and he gets hold of Comet's tail
   ============================================================================ */
(function () {
  var W = 1110, h = [], c, can = [], k;
  for (c = 0; c < W; c++) h.push(null);
  function way(x0, y0, x1, y1, n) { for (k = 1; k <= n; k++) can.push([x0 + (x1 - x0) * k / (n + 1), y0 + (y1 - y0) * k / (n + 1)]); }
  way(350, 70, 452, 44, 3); way(545, 10, 652, -30, 3); way(730, -58, 860, -92, 4); way(938, -106, 1068, -130, 4); way(1310, -190, 1412, -122, 3); way(1444, -128, 1562, -192, 3); way(1600, -216, 1740, -246, 4); way(2060, -340, 2180, -376, 3); way(2272, -414, 2392, -444, 3); way(2802, -572, 2930, -606, 3);
  way(3486, -612, 3578, -672, 3); way(3622, -660, 3716, -606, 3); way(3764, -612, 3866, -676, 3); way(3914, -700, 4008, -752, 3); way(4052, -740, 4148, -676, 3); way(4196, -674, 4304, -732, 3); way(4358, -752, 4456, -816, 3); way(4512, -836, 4600, -850, 3);
  for (k = 0; k < 8; k++) can.push([1350 + Math.sin(k * 0.7854) * 44, -312 - Math.cos(k * 0.7854) * 44]); way(1396, -292, 1556, -222, 3);
  for (k = 0; k < 5; k++) can.push([1866 + Math.sin(k * 1.2566) * 32, -424 - Math.cos(k * 1.2566) * 32]);
  KinanLevels.register({
    id: 'lab-w18-8', world: 0, name: 'LAST SONG', theme: 500, up: 62, song: 'space',
    spawn: { col: 5, row: 7 },
    areas: [{
      id: 'moon', name: 'LAST SONG', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, goldenCandle: { col: 50, row: -14 },
      moon: {
        party: true, ring: false, same: { cues: 1010, at: [-30, 7], len: 60 },
        last: { deck: [-20, 190, 128], roof: [2930, 3330, -620], chase: 18, roof2: [4640, 5100, -800], sign: [130, 14], dark: 12, top: 15, last: 11, help: 9, sing: [3, 8, 11], can: can,
          moons: [
            { at: [300, 92], r: 50, n: 8, hue: 0, word: 'HEE HEE! THAT TICKLES!' },
            { at: [500, 30], r: 44, n: 8, line: 13, hue: 1, bye: 'SAME TIME NEXT YEAR?' },
            { at: [695, -44], r: 40, n: 7, line: 14, hue: 3, flag: 1, w: 0.008, nap: 150 },
            { at: [900, -96], r: 36, n: 7, line: 10, hue: 4, w: -0.028, to: 5, word: 'I SPIN BACKWARDS!' },
            { at: [776, -232], r: 19, n: 5, line: 9, hue: 2, to: 5, gold: 1, word: 'OH! A VISITOR!' },
            { at: [1112, -136], r: 44, n: 8, line: 11, hue: 5, flag: 1, nap: 200, two: [[6, 'QUICK'], [17, 'CANDLES']] },
            { at: [1290, -204], r: 21, n: 5, line: 4.6, ez: 6, hue: 0, bye: 'NIGHT.' }, { at: [1428, -112], r: 21, n: 5, line: 4.6, ez: 6, w: -0.055, hue: 1, word: 'WHOA!', bye: 'NIGHT.' }, { at: [1582, -206], r: 20, n: 5, line: 4, ez: 5, hue: 2, bye: 'NIGHT.' },
            { at: [1786, -256], r: 44, n: 8, line: 7, ez: 9, hue: 3, flag: 1, bye: 'I LIKED THAT ONE.', two: [[10, 'STRAIGHT ON'], [16, 'CANDLES']] },
            { at: [2010, -324], r: 30, n: 6, line: 5, ez: 6.5, hue: 4, mv: [0, 62, 6] },
            { at: [2226, -396], r: 40, n: 8, line: 8.7, ez: 11.5, hue: 0, duo: -0.03 },
            { at: [2430, -460], r: 40, n: 8, hue: 5, flag: 1, word: 'IT\'S GOTTEN SO QUIET.', bye: 'GOOD NIGHT, LITTLE ONE.' },
            { at: [2568, -560], r: 27, n: 6, line: 11, hue: 1, dark: 1, word: 'WHO\'S THERE?' }, { at: [2664, -434], r: 26, n: 6, line: 11, hue: 2, dark: 1, nap: 30, word: 'STILL HERE!' }, { at: [2772, -558], r: 26, n: 6, line: 10, hue: 3, dark: 1, word: 'LAST ONE!' },
            { at: [1866, -424], r: 18, n: 5, line: 5, hue: 5, to: 10, lv: 9.5, word: 'SHH! I\'M HIDING!', bye: 'YOU NEVER SAW ME.' },
            { at: [1350, -312], r: 30, n: 6, line: 9, ez: 9, hue: 4, to: 8, lv: 6.5, duo: 0.03, word: 'TAKE A CANDLE! TAKE TEN!', bye: 'DO COME AGAIN.' },
            { at: [3450, -600], r: 36, n: 7, hue: 1, like: 1, flag: 1, run: 1, word: 'YOU LIT US UP. OUR TURN!', bye: 'GOOD LUCK!' }, { at: [3600, -686], r: 25, n: 6, line: 5, hue: 3, like: 2, run: 1, word: 'HE WENT UP!' }, { at: [3740, -592], r: 23, n: 5, line: 4.5, hue: 4, like: 3, run: 1, word: 'NO, DOWN!' }, { at: [3890, -688], r: 23, n: 5, line: 4.5, hue: 0, run: 1, word: 'GO, GO, GO!' },
            { at: [4030, -764], r: 22, n: 5, line: 4, hue: 5, like: 5, run: 1, word: 'FASTER!' }, { at: [4172, -664], r: 22, n: 5, line: 4, hue: 2, run: 1, word: 'NEARLY!' }, { at: [4330, -742], r: 22, n: 5, line: 4, hue: 3, like: 9, run: 1, word: 'GET HIM!' }, { at: [4484, -826], r: 27, n: 6, line: 5, hue: 0, like: 11, run: 1, word: 'THERE! THERE!' }],
          see: { 12: [2588, -506, 1], 13: [2588, -506, 1], 14: [2588, -506, 1], 3: [940, -96], 5: [1216, -236], 9: [1910, -336], 15: [2846, -590] },   /* a third number: the picture stands still */
          sit: [[430, 128], [610, 80], [1010, 0], [1220, -40], [1690, -120], [1916, -200, 'mom'], [2130, -260], [2330, -330]],
          say: [[1, 13], [5, 4, 5], [9, 6, 7, 8], [11, 10]] },
        props: [['truck', 0, 7], ['annie', 8, 7], ['dad', 6, 7]]
      },
      talk: [
        [1010, 'COMET', 'LAST TIME, everybody!', 1.4, 'now'],
        [1014, 'ANNIE', 'That\'s the last chorus! GO!', 1.4, 'now'],
        [1018, 'ANNIE', 'Run all the way round! Your feet turn its lamps on!', 2, 'now'],
        [1022, 'KINAN', 'It fell ASLEEP!', 1.2, 'now'],
        [1026, 'RINGER', 'You know what? I think he\'s SAD.', 1.8, 'now'],
        [1030, 'KINAN', '...Who is?', 1, 'now'],
        [1034, 'MOM', 'You\'re nearly there, my boy! DON\'T look down!', 2, 'now'],
        [1038, 'KINAN', 'Which way\'s down?', 1.2, 'now'],
        [1042, 'MOM', 'Good question! Keep going!', 1.4, 'now'],
        [1046, 'ANNIE', 'Don\'t go round twice! Once, and off!', 1.8, 'now'],
        [1050, 'RINGER', 'The last three are dark already. Watch when it sings!', 2.2, 'now'],
        [1054, 'COMET', 'That\'s all, folks!', 1.4, 'now'],
        [1058, 'KINAN', '...Hey! HEY! That\'s MINE!', 1.6, 'now'],
        [1062, 'ANNIE', 'Once round, all lamps on, and off you go!', 1.8, 'now'],
        [1066, 'KINAN', 'After him!', 0.9, 'now'],
        [1070, 'KINAN', '...I need that one.', 1.5, 'now']
      ],
      goal: { col: 304, row: -51 }
    }]
  });
})();
