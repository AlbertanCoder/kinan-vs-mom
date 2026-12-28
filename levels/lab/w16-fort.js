/* ============================================================================
   WORLD 16, THE MOON, THE FORT: MR. LANDER (a test level, never on the map: ?lab=w16-fort)
   He lands. Then he takes off, and lands again: always on his flag, and his flag stands on the hatch that Kinan has to get through (space/moon.js, MR. LANDER).
     1  the crater   run off with the flag, plant it down in the soft dust: he sinks in, and there is time for a slam on the hatch
     2  the slope    up the cliff with the flag (hit, wait, BONG). He lands up there, and comes down like a sledge
     3  the Squeak   the flag flies onto somebody's head. It runs faster than he does, but in the air nobody can run
     and at last a parking spot, right beside the hatch.
   The room's floor is row 6. The cliff's top is row -4. Below the hatch a tunnel (floor row 12) leads out under the cliff.
   ============================================================================ */
(function () {   /* the lines from column 160 on are said when something happens (cue), not where he stands */
  var W = 240, h = [], c; for (c = 0; c < W; c++) h.push(96);
  [104, 112, 120, 128, 128, 128, 128, 128, 120, 112, 104].forEach(function (y, k) { h[31 + k] = y; });   /* the crater */
  h[78] = null; for (c = 79; c <= 83; c++) h[c] = -64; for (c = 84; c <= 99; c++) h[c] = -64 - (c - 83) * 8; for (c = 100; c <= 104; c++) h[c] = -192;   /* the cliff, and the slope on it */
  for (c = 105; c <= 107; c++) h[c] = null; for (c = 108; c < W; c++) h[c] = 192;
  var C = [], row = function (c0, r, n, s) { for (var k = 0; k < n; k++) C.push([c0 + k * (s || 1), r]); };
  row(10, 3, 4, 2); row(33, 6, 6, 1); row(35, 2, 3, 1); row(79, -10, 2, 1); row(83, -11, 3, 1); row(88, -13, 3, 1); row(93, -15, 2, 1); row(98, -14, 2, 1); row(64, 10, 6, 2); row(82, 10, 6, 2); row(100, 10, 4, 2);
  [[76, 1], [76, -1], [76, -3], [77, -6]].forEach(function (q) { C.push(q); });
  KinanLevels.register({
    id: 'lab-w16-fort', world: 0, name: 'MR. LANDER', theme: 500, up: 34, floaty: true, song: 'space',
    spawn: { col: 4, row: 5 },
    areas: [{
      id: 'moon', name: 'MR. LANDER', cols: W, heights: h,
      solid: [[78, -4, 78, 14], [105, -30, 107, 8], [105, 12, 107, 14]], open: [[56, 9, 104, 11], [48, 9, 55, 11]],
      tiles: { gift: [[102, -16, 'gold']] }, s2checkpoints: [[22, 6], [112, 12]],
      candles: C, goldenCandle: { col: 102, row: -16 }, secrets: [{ col: 50, row: 11, kind: 'hidden', prize: 'heart+candles' }, { col: 100, row: -32, kind: 'skill', prize: 'heart' }]   /* 1: a room behind the rock, to the left of the ladder shaft. 2: riding his roof down the slope (moon.js brings it to him) */,
      moon: {
        tints: [[78, 107, 'mine']],
        scene: [['town', 10], ['scope', 40], ['mine', 62], ['post', 96], ['town', 122]],
        caves: [[56, 9, 104, 11], [48, 9, 55, 11]], hides: [[48, 9, 55, 11, 998, 0]],
        rooms: [[49, 9, 54, 11, 'tv'], [62, 9, 68, 11, 'kitchen'], [74, 9, 80, 11, 'books'], [88, 9, 94, 11, 'bed']],
        windows: [[4, 9], [13, 10, 'empty'], [20, 9], [27, 10, 'empty'], [46, 10], [52, 9, 'empty'], [84, 2], [90, -2, 'empty'], [96, 4], [101, -6], [88, 6, 'empty']],
        land: { row: 6, hatch: [56, 59], crater: [31, 41], edge: 79, slope: 84, park: 64.5, judges: 48, a0: 25, cues: 160 },
        stuck: {},
        squeaks: [[9, 5, 'photo'], [17, 5, 'peek'], [27, 5, 'lunch'], [52, 11, 'peek'], [70, 11, 'hat'], [83, 11, 'stand'], [97, 11, 'photo'], [116, 11, 'hat'], [128, 11, 'score']],
        props: [['truck', -1, 5], ['mom', 7, 5], ['dad', 12.4, 5], ['lamp', 15, 5], ['rock', 28, 5], ['lamp', 74, 5], ['rock', 103, -13], ['lamp', 110, 11], ['mom', 121, 11], ['dad', 118.5, 11]]
      },
      talk: [
        [6, 'MOM', 'Who keeps parking on the DOOR?', 2.2],
        [160, 'MR. LANDER', 'ATTENTION. LANDING. ...PERFECT.', 2.4, 'now'],
        [164, 'KINAN', 'You\'re standing on the door.', 1.5, 'now'],
        [168, 'MR. LANDER', 'I LAND ON THE FLAG, SIR. ALWAYS.', 2, 'now'],
        [172, 'SQUEAK', 'He\'s up! Quick, take his flag! Squeak!', 2.2, 'now'],
        [176, 'SQUEAK', 'RUN! He lands wherever it is! WHEREVER it is! Squeak!', 2.8, 'now'],
        [180, 'MR. LANDER', 'THE GROUND WAS LOW, SIR. I ADJUSTED.', 2.6, 'now'],
        [184, 'SQUEAK', 'He\'s off the door! SLAM on it, twice! Squeak!', 2.4, 'now'],
        [188, 'MR. LANDER', 'NOT THE HOLE, SIR. I LEARN.', 2.4, 'now'],
        [192, 'SQUEAK', 'Two to go! But he knows the hole now! Squeak!', 2.8, 'now'],
        [196, 'MR. LANDER', 'I MEANT TO DO THAT.', 2.2, 'now'],
        [200, 'SQUEAK', 'Excuse me. EXCUSE me! It\'s on my HEAD!', 2.6, 'now'],
        [204, 'MR. LANDER', 'THE FLAG IS MOVING, SIR. IT HAS EYES.', 2.8, 'now'],
        [208, 'CHENOA', 'You can\'t catch it on the ground! Catch it in the AIR!', 2.8, 'now'],
        [212, 'DAD', 'Don\'t pull him off it, buddy. Just move his parking spot.', 3, 'now'],
        [216, 'SQUEAK', 'That one needs a BIG bong! Park him right beside it! Squeak!', 3, 'now'],
        [220, 'MR. LANDER', 'SIR. SOMEBODY HAS MOVED THE DOOR.', 2.6, 'now'],
        [224, 'KINAN', 'Good landing.', 1.6, 'now'],
        [228, 'MR. LANDER', '...NOBODY EVER SAYS THAT, SIR.', 3, 'now'],
        [232, 'SQUEAK', 'A parking spot! Wet paint! His FIRE dries it! Get him over it!', 3, 'now'],
        [120, 'MR. LANDER', 'ATTENTION. LANDING. ...PERFECT.', 2.4, 'hold'],
        [120, 'KINAN', 'Ten out of ten!', 2, 'hold']
      ],
      goal: { col: 126, row: 11 }
    }]
  });
})();
