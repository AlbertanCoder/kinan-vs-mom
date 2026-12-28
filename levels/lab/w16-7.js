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
  var W = 240, h = [], c; for (c = 0; c < W; c++) h.push(c < 30 ? 192 : null);
  var C = [], row = function (c0, r, n, s) { for (var k = 0; k < n; k++) C.push([c0 + k * (s || 1), r]); }, up = function (c, r0, n, s) { for (var k = 0; k < n; k++) C.push([c, r0 - k * (s || 2)]); };
  var ledges = [[0, 29, 12], [25, 31, 6], [12, 19, 0], [36, 44, -5], [10, 17, -17], [20, 28, -32], [46, 53, -42], [104, 152, -46]];
  var solid = ledges.slice(1).map(function (l) { return [l[0], l[2], l[1], l[2] + (l[0] === 104 ? 6 : 1)]; });
  C.push([10, -4]); C.push([8, -7]); C.push([6, -9]); row(24, 9, 3); row(20, 3, 3); up(27, -8, 1); row(29, -4, 4); row(40, -8, 3); C.push([37, -12]); C.push([36, -15]); C.push([34, -17]); C.push([31, -18]); row(24, -19, 3); row(14, -20, 3); row(8, -25, 1); row(6, -28, 1); row(4, -34, 1); up(15, -23, 5); up(18, -34, 2); row(24, -35, 3); up(27, -40, 3); C.push([30, -40]); C.push([33, -43]); C.push([34, -48]); C.push([40, -50]); C.push([34, -53]); C.push([40, -55]);  row(64, -47, 4); row(76, -48, 4); row(88, -50, 4); row(100, -50, 3); row(111, -48, 5, 2);
  KinanLevels.register({
    id: 'lab-w16-7', world: 0, name: 'EARTHRISE RIDGE', theme: 500, up: 70, floaty: true, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'EARTHRISE RIDGE', cols: W, heights: h,
      solid: solid.concat([[2, -30, 6, -30]]), tiles: { gift: [[4, -34, 'gold']] }, s2checkpoints: [[13, 0], [38, -5], [22, -32], [106, -46]],
      candles: C, goldenCandle: { col: 4, row: -34 }, secrets: [{ col: 3, row: -10, kind: 'skill', prize: 'heart' }],
      moon: {
        tints: [[104, W - 1, 'dawn']], scene: [['town', 10], ['scope', 118]],
        ridge: { cues: 142, mom: 13, ledges: ledges, pegs: [[27, -9, 2, 2], [29, -20, 3, 3], [20, -22, 3, 3], [37, -45, 5, 5, 3, 9], [60, -47, 6, 6], [71, -48, 6, 6, 3], [83, -49, 6, 6], [96, -53, 6, 6, 0, 0, 'mom']], boost: [3, 4, 5], poster: [39.6, -5], scope: [131, -46], bench: [126.4, -46] },
        squeaks: [[17, 11, 'photo'], [42, -6, 'peek'], [16.4, -18, 'stand'], [137, -47, 'stand']],
        props: [['truck', -1, 11], ['dad', 9, 11], ['lamp', 19, 11]]
      },
      talk: [
        [7, 'MOM', 'I\'m coming WITH you this time. I have a rope.', 2.4],
        [146, 'MOM', 'Oh no. I am not jumping THAT.', 2, 'now'],
        [150, 'SQUEAK', 'SLAM for her! Squeak!', 2, 'now'],
        [154, 'MOM', 'Somebody\'s kid drew that poster. We\'ll keep an eye out.', 2.6, 'now'],
        [158, 'MOM', 'Is there anything you want to tell me?', 2.2, 'now'],
        [162, 'KINAN', 'Nope.', 1.4, 'now'],
        [166, 'MOM', 'There\'s no hurry on this one.', 1.8, 'now'],
        [170, 'MOM', 'Swing your legs! And THEN let go!', 2, 'now'],
        [174, 'MOM', 'SLAM next to me! Then say JUMP, and I\'ll throw you!', 2.6, 'now'],
        [178, 'KINAN', 'Small. Beeps. That\'s not him. This one\'s really OLD.', 2.6, 'now'],
        [182, 'MOM', '...Huh.', 1, 'now'],
        [186, 'MOM', 'OKAY. Warn me next time.', 1.6, 'now'],
        [190, 'MOM', 'Don\'t tell Dad I liked that.', 1.8, 'now'],
        [194, 'MOM', 'AGAIN! ...I mean, be careful.', 1.8, 'now'],
        [198, 'MOM', 'Okay.', 1, 'now'],
        [202, 'MOM', 'Move over.', 1.2, 'now'],
        [206, 'KINAN', 'So many little lights... They\'re looking for something.', 2.4, 'now'],
        [210, 'MOM', 'Okay. OKAY. I\'m JUMPING!', 1.8, 'now'],
        [214, 'MOM', 'I\'m flying. ...This is nice, actually.', 2.4, 'now'],
        [218, 'MOM', 'Not so fast! Come and look at this.', 1.8, 'now']
      ],
      goal: { col: 146, row: -47 }
    }]
  });
})();
