/* ============================================================================
   WORLD 16, THE MOON, LEVEL 1: GOING UP (a test level, never on the map: ?lab=w16-1)
   The road goes straight up out of Saskatoon. Mom has packed everything, so a whole string of trailers hangs behind the truck, and he runs along it to the front.
   After every cloud he weighs a bit less (space/moon.js, GOING UP). The same three things come three times, once for every weight:
     a crate held up by two gulls   it sinks under him / it just manages, and carries him over / it goes up
     a bowl of Mom's sourdough      small, bigger, enormous
     a gap in the load              a hop / a leap that goes too far if he isn't careful / five crates wide, and now it's easy
   Beds are rows 12, 6, -4, -14, -25. Whoever falls off is brought back by the gulls.
   ============================================================================ */
(function () {
  var W = 424, h = [], c; for (c = 0; c < W; c++) h.push(null);
  var C = [], row = function (c0, r, n, s) { for (var k = 0; k < n; k++) C.push([c0 + k * (s || 1), r]); }, up = function (c, r0, n, s) { for (var k = 0; k < n; k++) C.push([c, r0 - k * (s || 2)]); }, arc = function (c, r, w, n) { for (var k = 0; k < n; k++) C.push([Math.round(c + w * k / (n - 1)), Math.round(r - 3 * Math.sin(Math.PI * k / (n - 1)))]); };
  arc(15, 9, 3, 3); row(25, 7, 2); row(35, 7, 4, 2); up(54, 5, 3); arc(75, 4, 3, 4); arc(81, 3, 4, 4); arc(88, 1, 4, 4); C.push([2, 7], [3, 6]); row(98, -1, 4, 4); row(118, 1, 5, 2); up(145, -1, 4); C.push([141, -5]); arc(172, -9, 6, 4); row(192, -11, 3, 5); row(222, -12, 1); up(223, -13, 3); up(240, -20, 5); row(252, -27, 8); C.push([242, -29], [243, -31], [181, -10], [181, -11]); up(268, -30, 2); row(278, -30, 4, 2); row(290, -31, 3); up(304, -34, 3); row(326, -31, 5, 2); row(343, -30, 4, 3); up(147, -10, 4);
  KinanLevels.register({
    id: 'lab-w16-1', world: 0, name: 'GOING UP', theme: 500, up: 50, floaty: true, song: 'space',
    spawn: { col: 7, row: 11 },
    areas: [{
      id: 'moon', name: 'GOING UP', cols: W, heights: h,
      solid: [[0, 12, 14, 12], [18, 12, 31, 12], [41, 11, 51, 11], [58, 6, 74, 6], [78, 5, 80, 5], [85, 3, 87, 3], [92, 4, 114, 4], [128, 3, 142, 3], [149, -5, 163, -5], [167, -5, 188, -5], [207, -7, 218, -7], [227, -15, 235, -15], [243, -25, 255, -25], [260, -25, 264, -25], [314, -27, 321, -27], [26, 10, 28, 11], [47, 9, 49, 10], [66, 4, 68, 5], [138, 1, 140, 2], [158, -7, 160, -6], [215, -9, 217, -8], [231, -17, 233, -16], [252, -31, 255, -30], [256, -31, 259, -30], [291, -35, 294, -34], [322, -33, 325, -32], [349, -35, 352, -34], [354, -29, 359, -27]], s2checkpoints: [[60, 6], [93, 4], [151, -5], [209, -7], [246, -25], [320, -27]],
      candles: C, tiles: { gift: [[181, -14, 'gold']] }, goldenCandle: { col: 181, row: -14 }, secrets: [{ col: 138, row: -7, kind: 'skill', prize: 'heart' }],
      moon: {
        lift1: { cues: 362,
          clouds: [[64, 71, 0.85], [152, 159, 0.72], [243, 249, 0.6]],
          cars: [[0, 14, 12, 'reel', [['bike', 9]]], [18, 31, 12, 'bed', [['lamp', 11]]], [41, 51, 11, 'bed', [['bbq', 3]]], [58, 74, 6, 'bed', [['tent', 11]]], [78, 80, 5, 'bed', []], [85, 87, 3, 'bed', []], [92, 114, 4, 'bed', [['bbq', 12]]], [128, 142, 3, 'bed', []], [149, 163, -5, 'bed', [['tent', 8]]], [167, 188, -5, 'bed', [['lamp', 4]]], [207, 218, -7, 'bed', [['tent', 4]]], [227, 235, -15, 'bed', [['bbq', 1]]], [243, 255, -25, 'bed', []], [260, 264, -25, 'bed', []], [314, 321, -27, 'bed', [['tent', 0.6]]]],
          crates: [[26, 10, 3, 2, 0], [47, 9, 3, 2, 1], [66, 4, 3, 2, 2], [138, 1, 3, 2, 6], [158, -7, 3, 2, 7], [215, -9, 3, 2, 0], [231, -17, 3, 2, 1]], hang: [[252, -31, 4, 2], [256, -31, 4, 2], [291, -35, 4, 2], [322, -33, 4, 2], [349, -35, 4, 2]], last: [324, 336, -27, 14, 350],
          gulls: [[34, 11, 4, 0, 0], [117, 4, 3, 8, 1], [221, -8, 3, 9, 2]],
          dough: [[52, 11, 2], [143, 3, 3], [236, -15, 7]],
          drift: [[191, -6, 3, 0.5, 0.4, 300], [196, -8, 3, 0.5, 0.6, 260], [201, -7, 3, 0.5, 0.4, 320], [245, -31, 3, 0.3, 0.3, 280]],
          slides: [[97, 114, 4, 3, 2, 0], [179, 188, -5, 4, 3, 0], [324, 336, -27, 3, 2, 'last'], [171, 178, -5, 3, 2, 0]],
          toys: [[20, 11.19, 3, 'sofa', 'still'], [61, 5.12, 3, 'bath', 'still'], [131, 1.75, 4, 'kayak', 'still'], [267, -26, 3, 'sofa'], [274, -28, 3, 'bath', 8], [288, -29, 3, 'piano'], [294, -27, 4, 'kayak'], [302, -28, 3, 'net']],
          lunch: [[165, -12], [198, -14], [212, -12], [246, -34], [275, -31], [297, -34]],
          cab: 354 },
        props: []
      },
      talk: [
        [8, 'MOM', 'I said SEAT BELTS!', 1.6], [11, 'KINAN', 'I\'m only LOOKING!', 1.5], [20, 'DAD', 'Going up! Next stop: everything!', 2], [95, 'DAD', 'Hold on, there\'s a bend! I\'ll honk!', 1.6, 'now'], [266, 'MOM', 'Who tied down the FURNITURE?', 1.7], [272, 'DAD', '...It was fine on the ground.', 1.7],
        [366, 'KINAN', 'Dad, I\'m lighter.', 1, 'now'], [370, 'MOM', 'That\'s my SOURDOUGH!', 1.6, 'now'], [374, 'MOM', 'NOBODY lets go of their lunch!', 2, 'now'],
        [378, 'DAD', 'That\'s what you get for skipping dessert.', 1.4, 'now'], [386, 'SHAD', 'Small jumps now, bud. Less is more.', 1.7, 'now'],
        [390, 'SHAD', 'Let go of the button early. Up here, less is more.', 2.6, 'now'], [394, 'MOM', 'Every single one! Good boy.', 1.8, 'now'],
        [398, 'RADIO', 'JACKETS, PLEASE. IT\'S GETTING LATE.', 2.2, 'now'], [402, 'KINAN', 'Somebody\'s mom is on the radio.', 1.8, 'now'], [406, 'MOM', 'She\'s right about the jackets.', 1.8, 'now'], [410, 'MOM', 'HIT it! It\'s sourdough, it can take it!', 2, 'now']
      ],
      goal: { col: 358, row: -30 }
    }]
  });
})();
