/* ============================================================================
   WORLD 16, THE MOON, LEVEL 6: LATE BY TWO (a test level, never on the map: ?lab=w16-6)
   The Late Band: he jumps on the tins, and two beats later they play it back, in the same order (space/moon.js, LATE BY TWO).
     A  one, then two   a tin, a tray. He plays red, gets on the red tray, waits, and up he goes. Then two trays over a hole
     B  the order       four tins in a muddle, four trays that go up like stairs: he has to play the stairs from left to right, and then run
     C  the big ones    little tins on the ground, kettle drums up in the shaft: he is the ball. Play it, get on the first drum, and they pass him up
     D  the parade      a parade car: red hops, blue opens the lid, yellow toots. All of it two beats late, so he has to play before he needs it
     E  the last note   the whole band on the stage, and the last note is his
   Ground is row 12, then row 4 (the plateau), then row -8 (all after the canyon).
   ============================================================================ */
(function () {
  var W = 360, h = [], c; for (c = 0; c < W; c++) h.push(c < 27 ? 192 : null);
  var C = [], row = function (c0, r, n, s) { for (var k = 0; k < n; k++) C.push([c0 + k * (s || 1), r]); }, up = function (c, rs) { rs.forEach(function (r) { C.push([c, r]); }); };
  row(23, 9, 3); up(28, [8, 6, 4]); row(45, 2, 3); row(51, 2, 3); row(81, 1, 3); row(87, -1, 3); row(92, -4, 3); row(97, -7, 3);
  up(121, [-12, -13]); up(124, [-17, -18, -19]); up(127, [-17]); up(122, [-23, -25, -27]); up(112, [-30, -32, -34]); up(143, [-26, -23, -20, -17, -14]); row(168, -14, 5); row(181, -14, 5); row(211, -14, 5); row(237, -14, 5); row(196, -11, 4); row(204, -11, 3); row(219, -11, 3);
  KinanLevels.register({
    id: 'lab-w16-6', world: 0, name: 'LATE BY TWO', theme: 500, up: 56, floaty: true, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'LATE BY TWO', cols: W, heights: h,
      solid: [[27, 14, 29, 14], [30, 4, 42, 14], [58, 4, 78, 14], [102, -8, 168, 14], [172, -8, 181, 14], [185, -8, 211, 14], [215, -8, 237, 14], [241, -8, W - 1, 14], [129, -28, 140, -9], [127, -28, 128, -28], [120, -33, 122, -33]], open: [[135, -11, 140, -9]],
      tiles: { gift: [[121, -37, 'gold']] }, s2checkpoints: [[33, 4], [59, 4], [103, -8], [142, -8], [251, -8]],
      candles: C, goldenCandle: { col: 121, row: -37 }, secrets: [{ col: 137, row: -9, kind: 'hidden', prize: 'heart' }, { col: 97, row: -13, kind: 'skill', prize: 'candles' }],
      moon: {
        tints: [[244, W - 1, 'dawn']],
        scene: [['town', 10], ['scope', 50], ['post', 74], ['town', 110], ['lander', 160], ['town', 200], ['post', 250]],
        caves: [[135, -11, 140, -9]], hides: [[135, -11, 140, -9, 998, 0]],
        windows: [[33, 7], [38, 9, 'empty'], [61, 8], [68, 7], [75, 10, 'empty'], [104, -4], [110, -5, 'empty'], [117, -4], [124, -5], [131, -15], [138, -20], [134, -24, 'empty'], [148, -4], [157, -5, 'empty']],
        shards: [[84.5, 6, 8], [90, 5, 8], [95.5, 4, 8], [48.5, 7, 7], [55.5, 7, 8]],
        band: {
          row: 12, cues: 290, cond: [[20, 11], [74.5, 3], [116, -9]],
          kits: [{ tins: [[24, 11, 'r']], max: 1 }, { tins: [[35, 3, 'r'], [38, 3, 'b']], max: 2 }, { tins: [[62, 3, 'b'], [65, 3, 'r'], [68, 3, 'g'], [71, 3, 'y']], max: 4, want: 'yrbg' }, { tins: [[104, -9, 'g'], [107, -11, 'b', -8], [110, -9, 'r'], [114, -12, 'y', -8]], max: 4, want: 'rby?', blind: 1 }, { tins: [[257.6, -9, 'r'], [260.4, -9, 'b'], [270.8, -9, 'y'], [273.6, -9, 'g']], max: 4, con: 1 }],
          trays: [[0, 27, 12, 'r', 8, 3, 32], [1, 45, 9, 'r', 5, 3], [1, 51, 9, 'b', 5, 3], [2, 81, 9, 'y', 6, 3], [2, 87, 9, 'r', 8, 3], [2, 92, 9, 'b', 11, 3], [2, 97, 9, 'g', 14, 3]],
          bigs: [[3, 119.5, -10, 'r', 8.8], [3, 125.6, -15, 'b', 8.8], [3, 119.5, -21, 'y', 9.6], [3, 110, -28, 'g', 10]],
          float: { a: 145, b: 238.5, row: -8, mats: 3, posts: 5, events: [[169, 'r'], [182, 'r'], [196, 'b', 4], [208, 'y'], [212, 'r'], [224, 'y'], [231, 'b', 5], [238, 'r']] },
          stage: [257, 276, -8],
          dress: [[44, 58, -4], [59, 79, -3.4], [81, 101, -8], [103, 121, -16.6]], swing: [115.6, -24],
          drops: [[84.6, -6], [90.6, -9], [96, -12]]
        },
        squeaks: [[12, 11, 'photo'], [31.6, 3, 'peek'], [40, 3, 'hat'], [60, 3, 'stand'], [77, 3, 'peek'], [105.6, -9, 'peek'], [118, -9, 'hat'], [160.4, -9, 'photo'], [163, -9, 'stand'], [178, -9, 'peek'], [188, -9, 'hat'], [200, -9, 'peek'], [218, -9, 'photo'], [234, -9, 'peek'], [250.6, -9, 'stand']],
        props: [['truck', -1, 11], ['dad', 8, 11], ['shad', 77.2, 3], ['dad', 75.8, 3], ['chenoa', 157, -9], ['lamp', 17, 11], ['lamp', 158.6, -9], ['mom', 252.6, -9], ['dad', 254, -9], ['lamp', 255.4, -9], ['lamp', 279.6, -9]]
      },
      talk: [
        [7, 'DAD', 'Is that a BAND? ...Why is nobody playing?', 2.2],
        [18, 'SQUEAK', 'And... jump on the tin! Then get on the tray! Squeak!', 2.4],
        [34, 'SQUEAK', 'You play it, WE play it. Just a bit late! Squeak!', 2.4],
        [59, 'SQUEAK', 'Four trays! Which one first? Squeak!', 1.9, 'hold'],
        [59, 'GRANDPA', 'Kinan! What do you call a boy who goes to the end of the sky?', 2.4],
        [59, 'KINAN', 'Grandpa? What DO you call him?', 1.4],
        [103, 'DAD', '...That\'s the best pause he\'s ever done.', 1.8],
        [103, 'SHAD', 'It\'s not a pause. The call\'s going the long way round.', 2],
        [106, 'SQUEAK', 'Little tins here, BIG drums up there! Squeak!', 2, 'hold'],
        [249, 'MOM', 'Did you just drive a CHEESE?', 1.6],
        [290, 'SQUEAK', '...wait for it...', 1, 'now'],
        [294, 'SQUEAK', 'LOVELY!', 1.2, 'now'],
        [310, 'SQUEAK', 'Jump when we get to the TIN on the pole! Squeak!', 2.2, 'now'],
        [314, 'SQUEAK', 'Play us ANY four! We\'ll play it back! Squeak!', 2.4, 'now'],
        [318, 'MOM', 'BRAVO!', 1, 'now'],
        [322, 'SQUEAK', 'Thank you for riding LATE! Squeak!', 2, 'now'],
        [326, 'SHAD', 'Same order they went in, bud. First one down, first one up.', 2.6, 'now'],
        [330, 'SQUEAK', 'Red BEFORE the hole! We\'re late, remember? Squeak!', 2.4, 'now'],
        [334, 'SQUEAK', 'Blue BEFORE the glass! Squeak!', 1.8, 'now'],
        [338, 'SQUEAK', 'Yellow! Wake up those cheeses! Squeak!', 2, 'now'],
        [342, 'SHAD', 'Grandpa\'s answer is still on its way, by the way.', 2.2, 'now'],
        [346, 'CHENOA', 'Okay. Nobody tell Mom.', 1.6, 'now'],
        [350, 'SQUEAK', 'SORRY, cheeses! Squeak!', 0.9, 'now'],
        [354, 'SQUEAK', 'And the LAST one is yours! SLAM! Squeak!', 2, 'now']
      ],
      goal: { col: 282, row: -9 }
    }]
  });
})();
