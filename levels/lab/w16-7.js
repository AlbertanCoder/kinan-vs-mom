/* ============================================================================
   WORLD 16, THE MOON, LEVEL 7: EARTHRISE RIDGE (a test level, never on the map: ?lab=w16-7)
   A climb for two, with home coming up behind the hills (space/moon.js, EARTHRISE RIDGE). Nothing here hurts, and nobody can fall: Mom has the rope.
     A  up             he jumps, she won't. SLAM up there, and two beats later the Moon brings her after him
     B  the hooks      too wide to jump: near a stone hook the rope clips on, he swings, and JUMP lets go. First one, then two, going up
     C  both together  SLAM beside her and they go up together. Up there, JUMP, and she throws him on, as high again
     D  the lift       a hook that goes up by itself, with him on one end of the rope and Mom on the other. She ends up hanging there: one more slam fetches her
     E  the long way   three hooks over nothing, and the last one isn't a hook: it's Mom
     F  the ridge      a bench, a telescope, half a sandwich
   ============================================================================ */
(function () {
  var W = 620, h = [], c; for (c = 0; c < W; c++) h.push(c < 30 ? 192 : null);
  var C = [], row = function (c0, r, n, s) { for (var k = 0; k < n; k++) C.push([c0 + k * (s || 1), r]); }, up = function (c, r0, n, s) { for (var k = 0; k < n; k++) C.push([c, r0 - k * (s || 2)]); };
  var ledges = [[0, 29, 12], [25, 31, 6], [12, 19, 0], [36, 44, -5], [10, 17, -17], [20, 28, -32], [46, 53, -42], [104, 113, -46], [463, 509, -46]];
  var solid = ledges.slice(1).map(function (l) { return [l[0], l[2], l[1], l[2] + (l[0] === 463 ? 6 : 1)]; });
  C.push([10, -4]); C.push([8, -7]); C.push([6, -9]); row(24, 9, 3); row(20, 3, 3); up(27, -8, 1); row(29, -4, 4); row(40, -8, 3); C.push([37, -12]); C.push([36, -15]); C.push([34, -17]); C.push([31, -18]); row(24, -19, 3); row(14, -20, 3); row(8, -25, 1); row(6, -28, 1); row(4, -34, 1); up(15, -23, 5); up(18, -34, 2); row(24, -35, 3); up(27, -40, 3); C.push([30, -40]); C.push([33, -43]); C.push([34, -48]); C.push([40, -50]); C.push([34, -53]); C.push([40, -55]);  row(64, -47, 4); row(76, -48, 4); row(88, -50, 4); row(100, -50, 3);
  /* the ride: from the jetty over the top of the Moon (see THE RIDE in the engine). Numbers in px from where the satellite hangs */
  var ride = { at: 110, y: -53.6, jetty: 7, top: 8, land: 5, a: 1230, b: 3030, c: 5090, up: [4270, 5030, 225],
    rocks: [[330, 90, 30], [560, 56, 34], [730, 200, 34], [1150, 50, 34], [1890, 80, 34], [2180, 48, 36], [2500, 150, 34], [2790, 44, 36], [2930, 44, 36], [3800, 450, 28], [4420, 60, 36], [4570, 50, 36], [4870, 60, 38]],
    stars: [[1010, 57], [2040, 57], [2340, 58], [2425, 104], [3955, 82], [4140, 82], [4700, 60], [4770, 54]] };
  [[450, 98], [760, 58], [800, 58], [840, 58], [880, 58], [1010, 100], [2040, 100], [2080, 100], [2520, 58], [2560, 58], [2600, 58], [3860, 80], [3955, 46], [4050, 80], [4140, 46], [4230, 80], [4480, 40], [4520, 22], [4640, -30]].forEach(function (q) { C.push([110 + Math.round(q[0] / 16), Math.round((-53.6 * 16 - 10 + q[1]) / 16)]); }); row(475, -48, 4, 2);
  KinanLevels.register({
    id: 'lab-w16-7', world: 0, name: 'EARTHRISE RIDGE', theme: 500, up: 70, floaty: true, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'EARTHRISE RIDGE', cols: W, heights: h,
      solid: solid.concat([[2, -30, 6, -30]]), tiles: { gift: [[4, -34, 'gold']] }, s2checkpoints: [[13, 0], [38, -5], [22, -32], [106, -46], [470, -46]],
      candles: C, goldenCandle: { col: 4, row: -34 }, secrets: [{ col: 3, row: -10, kind: 'skill', prize: 'heart' }],
      moon: {
        tints: [[104, W - 1, 'dawn']], scene: [['town', 10], ['scope', 473]],
        ridge: { ride: ride, cues: 497, mom: 13, ledges: ledges, pegs: [[27, -9, 2, 2], [29, -20, 3, 3], [20, -22, 3, 3], [37, -45, 5, 5, 3, 9], [60, -47, 6, 6], [71, -48, 6, 6, 3], [83, -49, 6, 6], [96, -53, 6, 6, 0, 0, 'mom']], boost: [3, 4, 5], poster: [39.6, -5], scope: [487, -46], bench: [482.4, -46] },
        squeaks: [[17, 11, 'photo'], [42, -6, 'peek'], [16.4, -18, 'stand'], [493, -47, 'stand']],
        props: [['truck', -1, 11], ['dad', 9, 11], ['lamp', 19, 11]]
      },
      talk: [
        [7, 'MOM', 'I\'m coming WITH you this time. I have a rope.', 2.4],
        [501, 'MOM', 'Oh no. I am not jumping THAT.', 2, 'now'],
        [505, 'SQUEAK', 'SLAM for her! Squeak!', 2, 'now'],
        [509, 'MOM', 'Somebody\'s kid drew that poster. We\'ll keep an eye out.', 2.6, 'now'],
        [513, 'MOM', 'Is there anything you want to tell me?', 2.2, 'now'],
        [517, 'KINAN', 'Nope.', 1.4, 'now'],
        [521, 'MOM', 'There\'s no hurry on this one.', 1.8, 'now'],
        [525, 'MOM', 'Swing your legs! And THEN let go!', 2, 'now'],
        [529, 'MOM', 'SLAM next to me! Then say JUMP, and I\'ll throw you!', 2.6, 'now'],
        [533, 'KINAN', 'Small. Beeps. That\'s not him. This one\'s really OLD.', 2.6, 'now'],
        [537, 'MOM', '...Huh.', 1, 'now'],
        [541, 'MOM', 'OKAY. Warn me next time.', 1.6, 'now'],
        [545, 'MOM', 'Don\'t tell Dad I liked that.', 1.8, 'now'],
        [549, 'MOM', 'AGAIN! ...I mean, be careful.', 1.8, 'now'],
        [553, 'MOM', 'Okay.', 1, 'now'],
        [557, 'MOM', 'Move over.', 1.2, 'now'],
        [561, 'KINAN', 'So many little lights... They\'re looking for something.', 2.4, 'now'],
        [565, 'MOM', 'Okay. OKAY. I\'m JUMPING!', 1.8, 'now'],
        [569, 'MOM', 'I\'m flying. ...This is nice, actually.', 2.4, 'now'],
        [573, 'MOM', 'Not so fast! Come and look at this.', 1.8, 'now'],
        [577, 'MOM', 'That is not a hook. That is a SATELLITE.', 2, 'now'],
        [581, 'MOM', 'Feet up! FEET UP!', 1.4, 'now'],
        [585, 'KINAN', 'This one beeps. ...Nope. Not him.', 2, 'now'],
        [589, 'MOM', 'Kinan. That is a COMET.', 1.8, 'now'],
        [593, 'MOM', 'HA! First! ...You can tell Dad THAT one.', 2.4, 'now']
      ],
      goal: { col: 501, row: -47 }
    }]
  });
})();
