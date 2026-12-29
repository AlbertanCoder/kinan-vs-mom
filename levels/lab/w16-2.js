/* ============================================================================
   WORLD 16, THE MOON, LEVEL 2: ONE SMALL STEP (a test level, never on the map: ?lab=w16-2)
   The level that teaches the Moon's ring (space/moon.js): he slams, nothing happens, and two beats later BONG.
     A  the landing      a ledge nine tiles up: too high for any jump. The first ring
     B  two craters      the second is too wide for a jump: slam, wait, fly
     C  the stone        a wall SIXTEEN high: the ring alone can't do it. He has to be somewhere else when it comes: on the stone beside the spot, up it goes, and he
                         jumps from there. (Up on the wall a slam of his own throws him onto the roof of the tunnel: nobody says so. A heart, and he drops down to the tunnel's mouth again.)
     D  the big cheese   a giant cheese lies on the wall, he has to climb over it. The ring that lifts the tunnel's boulders shakes it loose: RUN. One ring opens
                         all four boulders, each just before he gets there, there are two cracks and two boxes to hop, and the cheese stays right behind him till it bursts.
                         It creeps up on him all the way: whoever runs well gets out with
                         the cheese at his heels, whoever stumbles loses a heart (there is a flag right before).
                         Halfway the fourth boulder drops behind him and the fifth is shut: BANG, BANG on the one, and he has to wait his two beats for his own
                         ring to open the other. Too slow: it breaks through, that costs one heart, and he can go on
     E  cheese wheels    a Squeak keeps tipping them off the cliff, a big one, a small quick one: jump them, stomp them, or ring them up out of the way.
                         He has to wait his two beats right in their path
     F  the surf         a crater 72 wide. A slab lies at its edge: he hits the ground beside it, hops on, and the ring takes the slab right across with him on top.
                         Pink glass drifts over the crater and cuts: he jumps three low pieces, and tries his first slam on the slab where nothing can hit him.
                         Then a whole wall of glass, higher than any jump: he slams the slab itself, it throws him over, and he comes down on it again
                         (no slam: one heart; a sign blinks at the edge of the picture before the wall comes). The slab is small: it answers after ONE beat, the ground after two.
                         Then a window in the glass: a small hop goes through it, a big one hits the top. Another slam near the end, a little to the right, reaches the golden candle. Nobody aboard: the slab is back after two seconds
     G  the shower       space rocks. A red ring on the ground shows where the next one lands, a good second before. And here he has to wait two beats on one
                         spot! (His own slam draws a rock with a TEAL ring: stay, his ring gets there first and knocks it back up.) Then the stairs: two stones up to a pillar, a second slam, and three more come out of the
                         dark, up to the summit. They sink under him: no standing about. More rocks rain on the summit walk, while his teacher tells him to wait
     G2 on his own       the summit: a wall fifteen high and a loose stone, no cross, no arrow. He has to remember it himself: hit the ground HERE, run and stand THERE,
                         while red rocks keep coming down (a Squeak helps only somebody who is stuck)
     H  together         a last cliff thirty-two high, too much for any one ring. Dad waits till he is up on the truck, hits the ground, and up it goes; it hangs
                         there, and now it is Kinan's turn: he slams on its roof, waits, and flies left past a swinging piece of glass to a floating stone;
                         slams that (one beat!), flies right past the next piece to a second stone that shakes and sinks under him while he waits (a hop lets it rise again), and slams once more to clear the edge.
                         Mom and Dad sail past to the finish. A miss only drops him back beside the truck; a slam on its roof lifts it again, without Dad.
   Chalk crosses stand where something is new: the first ring, the first flight, the stone, the surf. The Squeaks only tell him what to do when he is stuck.
   Hidden: the golden candle (a second slam on the surfing slab, past the wall), a present (a second slam on the first ledge), a heart (a slam on the wall), candles in a crate that only a kick opens (a second lesson before the tunnel's crates), candles behind the little boulder in the
   gold cliff (his ring opens it while it throws HIM up: be quick next time), candles (a slam on the pillar, to the left). After that he knows.
   Ground is row 12 (he stands in row 11). Light all over: a jump is seven tiles high and ten wide, the ring throws him eleven high and twelve wide.
   ============================================================================ */
(function () {
  var W = 463, h = [], c; for (c = 0; c < W; c++) h.push(192);
  var pit = function (a, b) { for (var k = a; k <= b; k++) h[k] = null; };
  pit(60, 65); pit(68, 77); pit(128, 129); pit(140, 141); pit(166, 167); pit(227, 325); pit(335, 369);
  [184, 176, 168, 160, 160, 160, 168, 176, 184].forEach(function (v, k) { h[189 + k] = v; });
  var C = [], row = function (c0, r, n, s) { for (var k = 0; k < n; k++) C.push([c0 + k * (s || 1), r]); };
  var arc = function (c0, c1, r, top) { for (var k = c0; k <= c1; k += 2) { var f = (k - c0) / (c1 - c0) * 2 - 1; C.push([k, Math.round(top + (r - top) * f * f)]); } };
  var up = function (c, rs) { rs.forEach(function (r) { C.push([c, r]); }); };
  row(18, 11, 3); up(24, [9, 7, 5, 3, 1]); up(39, [0, -3]); row(30, 2, 5, 2); arc(41, 51, 2, 1); up(52, [4, 7, 10]);
  arc(59, 67, 8, 6); arc(67, 79, 4, 0); row(81, 7, 3);
  up(94, [8, 5, 2, -1, -4]); row(98, -7, 2); up(107, [0, 4, 8]); up(100, [-10, -12, -14]); 
  row(114, 10, 8); arc(126, 131, 11, 9); arc(138, 143, 11, 9); row(149, 10, 4, 2); arc(164, 169, 11, 9); row(173, 10, 4); row(211, 11, 2); arc(189, 197, 8, 6); up(206, [9, 6, 3, 0]); row(213, 1, 3, 2);
  arc(235, 241, 9, 7); arc(242, 248, 9, 7); up(262, [8, 5]); arc(264, 272, 2, -1); row(274, 11, 3, 2); up(288, [8, 5]); arc(290, 297, 1, -1); up(304, [8, 7]); row(309, 11, 3, 2); up(319, [5, 8]); row(329, 11, 2); up(340, [7, 5]); up(347, [4, 2]); row(354, 4, 3);
  up(360, [0, -3]); up(365, [-4, -6]); up(371, [-7, -9]); row(376, -6, 3, 2); up(388, [-19, -22]); row(392, -21, 3); up(406, [-14, -17]); up(402, [-23, -26]); up(409, [-33, -35]); row(401, -21, 2, 1); row(408, -30, 2, 1); arc(411, 417, -39, -40); row(422, -38, 3, 2);
  KinanLevels.register({
    id: 'lab-w16-2', world: 0, name: 'ONE SMALL STEP', theme: 500, up: 56, floaty: true, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'ONE SMALL STEP', cols: W, heights: h,
      solid: [[27, 3, 46, 11], [33, -6, 38, -6], [78, 8, 86, 11], [99, -4, 104, 11], [113, -13, 177, -12], [121, -35, 177, -14], [112, -11, 177, 8], [178, -10, 178, -7], [178, -4, 178, 2], [179, -2, 179, 0], [178, 5, 178, 8], [210, 3, 219, 9], [213, 10, 219, 11], [343, -3, 346, -3], [351, 6, 355, 14], [370, -5, 462, 11], [391, -20, 395, -6], [413, -37, 462, -6]],
      tiles: { gift: [[36, -10], [321, 2, 'gold']] },
      s2checkpoints: [[49, 12], [84, 8], [106, 12], [181, 12], [222, 12], [327, 12], [352, 6], [372, -5], [398, -5]],
      candles: C, goldenCandle: { col: 321, row: 2 },
      secrets: [{ col: 119, row: -14, kind: 'skill', prize: 'heart' }, { col: 212, row: 11, kind: 'skill', prize: 'candles' }, { col: 344, row: -4, kind: 'skill', prize: 'candles' }],
      moon: {
        caves: [[112, 9, 178, 11], [210, 10, 213, 11]],
        tints: [[179, 226, 'mine'], [370, 462, 'dawn']],
        rooms: [[30, 6, 35, 8, 'books'], [115, -9, 120, -7, 'bed'], [128, -8, 133, -6, 'kitchen'], [117, -3, 122, -1, 'tub'], [131, -1, 136, 1, 'books'], [114, 4, 119, 6, 'kitchen'], [124, 4, 129, 6, 'tv'], [139, 4, 144, 6, 'bed'], [143, -4, 148, -2, 'kitchen'], [150, 3, 155, 5, 'kitchen'], [153, -9, 158, -7, 'tv'], [162, -3, 167, -1, 'bed'], [165, 4, 170, 6, 'tub'], [375, -2, 380, 0, 'tv'], [397, 1, 402, 3, 'tub'], [418, -14, 423, -12, 'tv'], [429, -11, 434, -9, 'bed'], [416, -23, 421, -21, 'tub'], [417, -32, 422, -30, 'kitchen'], [428, -34, 433, -32, 'bed']],
        windows: [[126, -17], [124, -22, 'empty'], [131, -20], [40, 6], [43, 8, 'empty'], [101, 1], [102, 6, 'empty'], [125, -4], [137, -4], [124, 1], [137, 7], [174, 5], [175, -8, 'empty'], [160, 4], [148, 4, 'empty'], [162, -9], [172, 0], [170, -8, 'empty'], [213, 9], [216, 8], [353, 9], [372, 4], [394, -2], [393, -12], [392, -17, 'empty'], [406, 0], [426, -15], [416, -8], [415, -18], [424, -26, 'empty'], [415, -27], [425, -34]],
        scene: [['lander', 30], ['town', 62], ['scope', 92], ['mine', 193], ['post', 238], ['scope', 262], ['mine', 284], ['town', 357], ['lander', 407]],
        marks: [24, 66, 90, 224],
        chase: [103, -5, 177], crates: [[85, 7], [118, 11], [132, 11], [170, 11]], haze: [[227, 325, 4], [335, 369, 5]],
        stones: [[92, 11.3, 5, 11, 160, 'quiet'], [384, -5.7, 5, 11, 170, 'quiet'], [338, 15, 4, 6.6, 150, 'deep'], [345, 15, 4, 9.4, 150, 'deep'], [358, 15, 4, 12, 330, 'deep'], [363, 15, 4, 15.4, 360, 'deep'], [368, 15, 2, 18.6, 390, 'deep'], [400, -20, 4, 1, 60], [407, -29, 4, 1, 60, 'soft']],
        hail: 371,
        stuck: { 22: 560, 83: 220, 87: 330, 107: 420, 150: 120, 224: 330, 333: 420, 379: 420, 353: 330, 402: 700 },   /* the lines that only somebody hears who has been there this many frames (or has just lost a heart) */
        surf: [227, 12, 5, 326],
        shards: [[217.6, 2.3, 7], [238, 10.3, 9], [245, 10.3, 9], [264, 10.3, 9], [292, 10.4, 11], [292.6, 8.2, 11], [291.8, 6, 11], [292.3, 3.8, 11], [304, 10.4, 10], [304.4, 3.9, 10], [303.7, 1.9, 10],
          [403, -18, 9, 1.8], [405.4, -25.6, 9, 1.6], [411.6, -34.2, 9, 1]],
        warn: [292],
        showers: [[326, 334, 84, [328, 334, 331]], [351, 355, 104, [352, 354.4]], [50, 55, 150, ['ahead']], [374, 389, 96, ['ahead']]],
        gates: [[112, 9, 113, 11, 2.7], [122, 9, 123, 11, 2.7], [134, 9, 135, 11, 2.7], [146, 9, 147, 11, 2.7, 'trap'], [159, 9, 160, 11, 2.7, 'last'], [210, 10, 211, 11, 1.8, 'nook']],
        wheels: [[211, 2, -1, 170, 50]],
        truck: [404, -6, 4, 190], home: [424, 432, -38],
        squeaks: [[21, 11, 'hat'], [29, 2, 'peek'], [36, 2, 'photo'], [49, 11, 'peek'], [56, 11, 'dig'], [82, 7, 'broom'], [96, 11, 'hat'], [116, 11, 'hat'], [126, 11, 'broom'], [138, 11, 'stand'], [151, 11, 'peek'], [163, 11, 'hat'], [175, 11, 'hat'], [182, 11, 'lunch'], [198, 11, 'dig'], [116, -14, 'lunch'], [214, 2, 'ouch'], [328, 11, 'peek'], [355, 5, 'hat'], [373, -6, 'peek'], [380.5, -6, 'photo'], [399, -6, 'stand'], [410, -6, 'peek'], [416, -38, 'peek'], [437, -38, 'photo'], [435, -38, 'score'], [440, -38, 'hat'], [443, -38, 'lunch']],
        props: [['truck', 0, 11], ['mom', 8.6, 11], ['dad', 10.4, 11], ['sign', 14, 11], ['rock', 33, 2], ['crate', 38, 2], ['lamp', 43, 2], ['rock', 51, 11], ['lamp', 57, 11], ['rock', 79, 7], ['lamp', 97, 11], ['lamp', 115, 11], ['lamp', 131, 11], ['lamp', 149, 11], ['lamp', 172, 11], ['mom', 185, 11], ['crate', 187.4, 11], ['cart', 211, 2], ['lamp', 218, 2], ['lamp', 332, 11], ['flag', 374, -6], ['call', 376.4, -6], ['mom', 399.4, -6], ['dad', 401.6, -6], ['lamp', 413.4, -38], ['lamp', 434, -38], ['crate', 437, -38]]
      },
      talk: [
        /* (two lines at the same column belong together: Grandpa's answer to the question before, and the next question) */
        [9, 'SQUEAK', 'Squeak! Jump, then ▼!', 2.2],
        [22, 'SQUEAK', 'Hit it! Then WAIT! Squeak!', 2],
        [27, 'DAD', 'One small step for a truck, Grandpa! Can you hear us?', 2.8],
        [39, 'GRANDPA', '... Yes! I can hear you!', 2],
        [39, 'DAD', 'It takes two seconds to get there. How\'s the weather?', 2.8],
        [55, 'GRANDPA', '... Yes, it does!', 2],
        [68, 'GRANDPA', '... Minus twenty, and windy!', 2.2],
        [83, 'SQUEAK', 'KICK it! Squeak!', 1.8],
        [87, 'SQUEAK', 'Hit it HERE. Stand THERE. Squeak!', 2.6],
        [107, 'SQUEAK', 'Hit the ground! Squeak!', 2],
        [150, 'SQUEAK', 'It\'s STUCK! Hit the ground! Squeak!', 2],
        [183, 'DAD', 'Grandpa, what did you have for lunch?', 1.4],
        [213, 'DAD', 'And who won the hockey?', 1.4],
        [215, 'GRANDPA', '... Egg salad!', 1.6],
        [224, 'SQUEAK', 'Hit it, hop on, and SURF! Squeak!', 2.2],
        [247, 'SQUEAK', 'Slam the BOARD! Squeak!', 1.5, 'now'],
        [327, 'DAD', 'Who did we play?', 1.4, 'now'],
        [332, 'GRANDPA', '... We did! Five to two!', 1.6, 'now'],
        [333, 'SQUEAK', 'Hit it! Then look UP! Squeak!', 2],
        [352, 'DAD', 'Yes, but against WHO?', 1.6, 'now'],
        [353, 'SQUEAK', 'Once more! Up, up, up!', 2],
        [372, 'SABUMNIM', 'Kinan! On the Moon, first you must learn to WAIT.', 2.4, 'now'],
        [379, 'SQUEAK', 'Hit it HERE. Stand THERE. Squeak!', 2.2],
        [395, 'DAD', 'I hit the truck, then YOU hit it!', 2, 'now'],
        [402, 'SQUEAK', 'Hop on the truck and hit it! Squeak!', 2, 'now'],
        [404, 'KINAN', 'Sabumnim! I am waiting ALREADY!', 1.8],
        [428, 'DAD', 'Did you SEE that, Grandpa? One small step!', 2.2, 'hold'],
        [428, 'GRANDPA', '... SMALL? That was HUGE!', 2.4, 'hold'],
        [428, 'GRANDPA', '... Calgary! We beat Calgary!', 2, 'hold'],
        [428, 'SABUMNIM', '... Very good. You are waiting very well.', 2.4, 'hold']
      ],
      goal: { col: 428, row: -38 }
    }]
  });
})();
