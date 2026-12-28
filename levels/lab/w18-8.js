/* ============================================================================
   WORLD 18, THE RINGS, LEVEL 8: LAST SONG (a test level, never on the map: ?lab=w18-8)
   While the song sings a line, a moon stays awake. Once round lights all its lamps, and then it throws him to the next one,
   and goes to sleep for good (space/moon.js, LAST SONG).
     A  big ones: once round and off. Somebody's asleep on the third
     G  gold: it's back the way he came, and up. He has to run that one, too
     B  three small ones in a row, half as long awake. Then one that swings, and one with two dancers going the other way
     C  three that are dark already. The song shows them for one beat in eight, so he has to remember where they were
     D  the top. Somebody in sunglasses
   ============================================================================ */
(function () {
  var W = 330, h = [], c, can = [], k;
  for (c = 0; c < W; c++) h.push(null);
  function way(x0, y0, x1, y1, n) { for (k = 1; k <= n; k++) can.push([x0 + (x1 - x0) * k / (n + 1), y0 + (y1 - y0) * k / (n + 1)]); }
  way(350, 70, 452, 44, 3); way(545, 10, 652, -30, 3); way(730, -58, 860, -92, 4); way(938, -106, 1068, -130, 4); way(1310, -190, 1412, -122, 3); way(1444, -128, 1562, -192, 3); way(1600, -216, 1740, -246, 4); way(2060, -340, 2180, -376, 3); way(2272, -414, 2392, -444, 3); way(2836, -574, 2930, -606, 3);
  for (k = 0; k < 5; k++) can.push([1866 + Math.sin(k * 1.2566) * 32, -424 - Math.cos(k * 1.2566) * 32]);
  KinanLevels.register({
    id: 'lab-w18-8', world: 0, name: 'LAST SONG', theme: 500, up: 62, song: 'space',
    spawn: { col: 5, row: 7 },
    areas: [{
      id: 'moon', name: 'LAST SONG', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, goldenCandle: { col: 50, row: -14 },
      moon: {
        party: true, ring: false, same: { cues: 225, at: [-30, 7], len: 60 },
        last: { deck: [-20, 190, 128], roof: [2930, 3330, -620], sign: [130, 14], dark: 12, top: 15, last: 11, help: 9, can: can,
          moons: [
            { at: [300, 92], r: 50, n: 8, hue: 0, word: 'HEE HEE! THAT TICKLES!' },
            { at: [500, 30], r: 44, n: 8, line: 13, hue: 1, bye: 'SAME TIME NEXT YEAR?' },
            { at: [695, -44], r: 40, n: 7, line: 14, hue: 3, flag: 1, w: 0.008, nap: 150 },
            { at: [900, -96], r: 36, n: 7, line: 10, hue: 4, w: -0.028, to: 5, word: 'I SPIN BACKWARDS!' },
            { at: [776, -232], r: 19, n: 5, line: 9, hue: 2, to: 5, gold: 1, word: 'OH! A VISITOR!' },
            { at: [1112, -136], r: 44, n: 8, line: 11, hue: 5, flag: 1, nap: 200 },
            { at: [1290, -204], r: 21, n: 5, line: 6, hue: 0, bye: 'NIGHT.' }, { at: [1428, -112], r: 21, n: 5, line: 6, w: -0.055, hue: 1, word: 'WHOA!', bye: 'NIGHT.' }, { at: [1582, -206], r: 20, n: 5, line: 5, hue: 2, bye: 'NIGHT.' },
            { at: [1786, -256], r: 44, n: 8, line: 9, hue: 3, flag: 1, bye: 'I LIKED THAT ONE.' },
            { at: [2010, -324], r: 30, n: 6, line: 6.5, hue: 4, mv: [0, 62, 6] },
            { at: [2226, -396], r: 40, n: 8, line: 11.5, hue: 0, duo: -0.03 },
            { at: [2430, -460], r: 40, n: 8, hue: 5, flag: 1, word: 'IT\'S GOTTEN SO QUIET.', bye: 'GOOD NIGHT, LITTLE ONE.' },
            { at: [2584, -560], r: 27, n: 6, line: 11, hue: 1, dark: 1, word: 'WHO\'S THERE?' }, { at: [2684, -434], r: 26, n: 6, line: 11, hue: 2, dark: 1, nap: 30, word: 'STILL HERE!' }, { at: [2806, -558], r: 26, n: 6, line: 10, hue: 3, dark: 1, word: 'LAST ONE!' },
            { at: [1866, -424], r: 18, n: 5, line: 5, hue: 5, to: 10, lv: 9.5, word: 'SHH! I\'M HIDING!', bye: 'YOU NEVER SAW ME.' }],
          see: { 12: [2650, -496], 13: [2650, -500], 14: [2690, -500], 3: [900, -166], 15: [2880, -590] },
          sit: [[430, 128], [610, 80], [1010, 0], [1220, -40], [1690, -120], [1916, -200, 'mom'], [2130, -260], [2330, -330]],
          say: [[1, 13], [5, 4, 5], [9, 6, 7, 8], [11, 10]] },
        props: [['truck', 0, 7], ['annie', 8, 7], ['dad', 6, 7]]
      },
      talk: [
        [225, 'COMET', 'LAST TIME, everybody!', 1.4, 'now'],
        [229, 'ANNIE', 'That\'s the last chorus! GO!', 1.4, 'now'],
        [233, 'ANNIE', 'Run all the way round! Your feet turn its lamps on!', 2, 'now'],
        [237, 'KINAN', 'It fell ASLEEP!', 1.2, 'now'],
        [241, 'RINGER', 'You know what? I think he\'s SAD.', 1.8, 'now'],
        [245, 'KINAN', '...Who is?', 1, 'now'],
        [249, 'MOM', 'You\'re nearly there, my boy! DON\'T look down!', 2, 'now'],
        [253, 'KINAN', 'Which way\'s down?', 1.2, 'now'],
        [257, 'MOM', 'Good question! Keep going!', 1.4, 'now'],
        [261, 'ANNIE', 'Don\'t go round twice! Once, and off!', 1.8, 'now'],
        [265, 'RINGER', 'The last three are dark already. Watch when it sings!', 2.2, 'now'],
        [269, 'COMET', 'That\'s all, folks!', 1.4, 'now'],
        [273, 'KINAN', '...Hey! HEY! That\'s MINE!', 1.6, 'now'],
        [277, 'ANNIE', 'Once round, all lamps on, and off you go!', 1.8, 'now'],
        [281, 'KINAN', 'After him!', 0.9, 'now']
      ],
      goal: { col: 204, row: -40 }
    }]
  });
})();
