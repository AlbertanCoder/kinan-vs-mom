/* ============================================================================
   WORLD 16, THE MOON, LEVEL 5: THE FAR SIDE (a test level, never on the map: ?lab=w16-5)
   It is dark back here, and something far up is going over the ground with a flashlight. Whatever is small, it picks up (space/moon.js, THE FAR SIDE).
     A  the wrong way  it takes him, very gently, back to where he came from. Awnings and rocks to stand under, or a jump right through the light
     B  the crate      a canyon full of pink glass, just as high as it carries. On top of a crate he goes over it: shove one out into the light
     C  the call       the light is far away. The Moon's ring throws up glitter, and it comes to look. Stand still, and it carries him over (the gold: hop out on the way)
     D  the long way   three goes over the black: curl up, stretch out, hop out when it turns round, call it back, and one very long, very quiet lift
   Ground is row 12.
   ============================================================================ */
(function () {
  var W = 400, h = [], c; for (c = 0; c < W; c++) h.push(192);
  var pit = function (a, b) { for (var k = a; k <= b; k++) h[k] = null; };
  pit(79, 81); pit(88, 91); pit(127, 150); pit(172, 201); pit(219, 235); pit(241, 261); pit(268, 299);
  var C = [], row = function (c0, r, n, s) { for (var k = 0; k < n; k++) C.push([c0 + k * (s || 1), r]); };
  var arc = function (c0, c1, r, top, s) { for (var k = c0; k <= c1; k += s || 2) { var f = (k - c0) / (c1 - c0) * 2 - 1; C.push([k, Math.round(top + (r - top) * f * f)]); } };
  row(36, 5, 7, 2); row(54, 10, 2); row(62, 10, 2); arc(77, 83, 9, 7); arc(87, 92, 9, 6); row(94, 9, 3, 2); row(84, 10, 2); row(112, 9, 2);
  arc(133, 137, 1, 0); arc(139, 143, 1, 0); arc(145, 149, 1, 0); row(152, 9, 2); row(181, 1, 2); C.push([173, 2]); row(185, 9, 4); row(196, 7, 1); row(201, 5, 1); row(207, 9, 2);
  row(221, 7, 1); row(226, 5, 1); row(231, 7, 1); row(236, 5, 2); C.push([90, 2]); C.push([88, 1]); arc(241, 247, 4, 1); row(251, 7, 3); arc(255, 259, 4, 1); row(263, 9, 2);
  [[272, 4], [274, 2], [276, 0], [278, -2], [280, -4], [282, -5]].forEach(function (q) { C.push(q); });
  KinanLevels.register({
    id: 'lab-w16-5', world: 0, name: 'THE FAR SIDE', theme: 500, up: 24, floaty: true, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'THE FAR SIDE', cols: W, heights: h,
      solid: [[37, 2, 39, 2], [87, -1, 89, -1], [184, 11, 189, 11], [175, 1, 178, 1]],
      tiles: { gift: [[175, -3, 'gold']] }, s2checkpoints: [[70, 12], [106, 12], [156, 12], [202, 12], [237, 12], [264, 12]],
      candles: C, goldenCandle: { col: 175, row: -3 }, secrets: [{ col: 38, row: 1, kind: 'skill', prize: 'heart' }, { col: 88, row: -2, kind: 'skill', prize: 'candles' }],
      moon: {
        scene: [['town', 10], ['lander', 40], ['post', 74], ['town', 104], ['scope', 160], ['town', 210], ['lander', 304]],
        shards: [[131, 5.2, 8], [131, 7.4, 8], [134, 5.2, 7], [134, 7.4, 8], [137, 5.2, 8], [137, 7.4, 7], [140.5, 5.2, 8], [140.5, 7.4, 8], [144, 5.2, 8], [144, 7.4, 8], [147, 5.2, 7], [147, 7.4, 8], [134.6, 3.5, 8], [141, 3.5, 8], [147.4, 3.5, 8], [175, 5.2, 8], [175, 7.4, 8], [178, 5.2, 7], [178, 7.4, 8], [181, 5.2, 8], [181, 7.4, 7]],
        night: {
          row: 12, dark: [20, 332], cues: 336, home: 314, crack: 184, veil: [[37, 2, 39, 3], [87, -1, 89, 0], [175, -3, 178, 2, 1]],
          lights: [
            { a: 31, b: 67, from: 54, d: -1, v: 1.15, mode: 'one', carry: 13, first: true, wait: 27 },
            { a: 72, b: 105, d: -1, v: 2.1, r: 72, mode: 'one', carry: 12, wait: 70, pause: 180, hi: true, from: 113 },
            { a: 118, b: 124, d: 1, v: 0.7, mode: 'swing', put: 153, carry: 30 },
            { a: 178, b: 196, from: 187, d: 1, v: 0.8, mode: 'call', put: 205, hear: [156, 202] },
            { a: 222, b: 302, from: 230, d: 1, v: 0.8, mode: 'call', hear: [206, 300], turns: [240, 246], puts: [265, 303], grand: [272, 285] },
            { a: 248, b: 251, from: 249, d: 1, v: 0.6, mode: 'swing', air: true, turns: [255], carry: 40 },
            { a: 259, b: 261, from: 260, d: 1, v: 0.6, mode: 'swing', air: true, put: 265 },
            { a: 72, b: 105, at: 81, d: -1, v: 2.1, r: 72, mode: 'one', carry: 12, wait: 70, pause: 180, hi: true, from: 113 }
          ],
          roofs: [[53, 56, 9, 'tent'], [61, 64, 9], [74, 76, 9], [102, 104, 9, 'tent'], [109, 115, 8]],
          boxes: [[120, 'squeak'], [111], [162], [85.6, 'heavy'], [93.6, 'heavy']],
          homes: [[34, 1.5], [41, 1], [49.6, 1.5], [58.6, 1], [67, 1], [106.6, 1], [168.6, 1.5], [213.6, 1.5], [310.4, 1.5], [325, 1]],
          glow: [[30, 0], [38, 1], [49, 2], [54, 0], [61, 1], [68, 0], [77, 2], [83, 0], [87, 1], [96, 2], [104, 0], [117, 0], [125, 2], [151, 0], [154, 1], [165.6, 0], [171, 2], [178, 2, 1], [184, 1, 11], [189, 0, 11], [202, 1], [218, 2], [236, 0], [240, 1], [262, 2], [267, 0], [330, 2]],
          rocks: [[196, 109], [201.4, 72], [221.4, 109], [226.6, 72], [231.8, 109], [237, 72], [252.6, 109]]
        },
        stuck: { 113: 700, 168: 600, 216: 700, 266: 700 },
        squeaks: [[14, 11, 'photo'], [27, 11, 'stand'], [48, 11, 'peek'], [69, 11, 'peek'], [108, 11, 'stand'], [158.8, 11, 'hat'], [315.6, 11, 'stand']],
        props: [['truck', 8, 11], ['chenoa', 17.4, 11], ['lamp', 19, 11], ['annie', 72.2, 11], ['lamp', 73.2, 11], ['mom', 208.8, 11], ['dad', 210.4, 11], ['lamp', 113.4, 11], ['lamp', 207, 11], ['lamp', 308, 11], ['mom', 300.8, 11], ['chenoa', 319.4, 11], ['dad', 333, 11]]
      },
      talk: [
        [6, 'CHENOA', 'You can\'t even see Earth from back here. My map just stops.', 2.8],
        [15, 'SQUEAK', 'Lamps OUT! It took my DUCK! Squeak!', 2],
        [74, 'ANNIE', 'You\'re a dot to it, bud. It\'s just checking you.', 1.7],
        [108, 'SQUEAK', 'Always ship by crate! Squeak!', 1.8],
        [157, 'SQUEAK', 'It just LOVES glitter! Watch! Squeak!', 1.2, 'hold'],
        [206, 'MOM', 'Did it HURT you?', 1.2, 'hold'],
        [206, 'KINAN', 'No! It\'s kind of NICE!', 1.3, 'hold'],
        [206, 'MOM', '...Nice?', 1.2, 'hold'],
                [310, 'SQUEAK', 'Is that... Look UP! Squeak!', 2.2, 'hold'],
        [336, 'SQUEAK', 'It\'s HERE! Shutters! Squeak!', 1.6, 'now'],
        [340, 'KINAN', 'GLITCHY? Is he up there? HELLO!', 2.2, 'now'],
        [344, 'KINAN', 'It can\'t hear a thing.', 1.8, 'now'],
        [348, 'MOM', '...All right. That did look nice.', 1.6, 'now'],
        [360, 'ANNIE', 'Don\'t run from it. Let it do the lifting!', 2.6, 'now'],
        [364, 'SQUEAK', 'Curl up small, like an egg! Hold DOWN! Squeak!', 2.6, 'now'],
        [368, 'SQUEAK', 'It turned round! Hop OUT! Squeak!', 2.2, 'now'],
        [372, 'KINAN', '...It\'s holding me like an egg.', 2.4, 'now'],
        [376, 'SQUEAK', 'First time? Squeak!', 2, 'now'],
        [380, 'SQUEAK', 'Crate next to you, SLAM, hop on top! Squeak!', 2.4, 'now'],
        [384, 'ANNIE', 'It can\'t see through things, bud. Keep something over you!', 2.4, 'now'],
        [388, 'SQUEAK', 'Low one! Stretch OUT! Let go! Squeak!', 2.2, 'now'],
        [392, 'SQUEAK', 'My DUCK! It brought back my DUCK! Squeak!', 2.2, 'now']
      ],
      goal: { col: 329, row: 11 }
    }]
  });
})();
