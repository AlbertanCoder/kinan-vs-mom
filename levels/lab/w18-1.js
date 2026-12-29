/* ============================================================================
   WORLD 18, THE RINGS, LEVEL 1: THE GUEST LIST (a test level, never on the map: ?lab=w18-1)
   The grooves of the record are roads that move, and whatever a road does goes along with his jump (space/moon-z.js, THE GUEST LIST).
     A  the front door      he's not on the list. So: over the awning
     B  the cloakroom       three rooms: COATS (a slow road, stand behind them), HATS (a fast road, nothing to hide behind), SCARVES (an orange road that runs the WRONG way).
                            In the last one the coats have feet, and take him along, till he says HM? and they run for it. Then it's quick, to the next ones
     C  the back way        the roads go over him, the slow one comes back behind him, while Mom and Dad keep him talking. Softly now, and then ONTO him. BOING
                            gold: from down there the other way, past the sign, against an orange road
     D  the way in          a road with a hole in it, and he's in the hole. A fast road, and then six times off the bouncer, who runs along underneath (and once the wrong way)
   ============================================================================ */
(function () {
  var W = 420, h = [], c, C = [], arc = function (a, r, n, s, up) { for (var i = 0; i < n; i++) C.push([a + i * (s || 2), r - Math.round(Math.sin(i / (n - 1) * 3.14) * (up || 2))]); }; for (c = 0; c < W; c++) h.push(null);
  /* everything after the cloakroom starts at column D0 */
  var D0 = 114, d = function (q) { return q - 133 + D0; };
  arc(17, 5, 4); arc(26, 2, 6, 2, 1); arc(69, 5, 8, 2, 1); arc(d(143), 2, 10, 2, 1); arc(d(171), -1, 5, 2, 2); for (c = 170; c >= 155; c -= 3) C.push([d(c), 9]); C.push([d(152), 7], [d(151), 5], [d(151), 3], [d(152), 1]); arc(d(167), -5, 7, 2, 1); arc(d(185), -6, 6, 2, 2); C.push([d(210), -5], [d(211), -7], [d(212), -8], [d(213), -8], [d(214), -7], [d(215), -5]); arc(d(227), -3, 6, 2, 1); arc(d(242), -5, 5, 2, 2); arc(d(255), -5, 4, 2, 1); arc(d(267), -8, 5, 2, 2); arc(d(270), -4, 4, 2, 1); arc(d(272), -9, 5, 2, 2); arc(d(287), -8, 5, 2, 2); for (c = 0; c < 5; c++) C.push([d(306) + c, -11 - (c === 2 ? 2 : c % 2)], [d(306) + c, -9 + (c === 2 ? 1 : 0)]);
  C.push([172, 9], [177, 8], [182, 6]);
  KinanLevels.register({
    id: 'lab-w18-1', world: 0, name: 'THE GUEST LIST', theme: 500, up: 20, song: 'space',
    spawn: { col: 5, row: 9 },
    areas: [{
      id: 'moon', name: 'THE GUEST LIST', cols: W, heights: h, solid: [], s2checkpoints: [[44, 9], [88, 9], [116, 9], [140, -2], [180, -2], [204, -2]], candles: C, tiles: {}, goldenCandle: { col: 191, row: 9 },
      moon: {
        party: true, ring: false, same: { cues: 340, at: [-30, 9], len: 60 },
        club: {
          floor: 10, sign: [[14, 1.4, 5], [326, -10, 5]],
          lanes: [[-20, 46, 10, 0], [15, 25, 7, 0.9], [22, 40, 4, 1.2], [48, 70, 10, 0.8], [66, 87, 7, 1.5], [83, 90, 10, 0], [90, 112, 10, -0.6, 'b'],
            [114, 137, 10, 0], [117, 122, 7, 0], [120, 132, 4, 0.9], [132, 150, 4, 2], [140, 153, 10, -0.8], [137, 140, 10, 0], [153, 171, 10, 0], [171, 182, 10, -1.3, 'b'], [183, 194, 10, 0],
            [123, 143, -1, 0], [145, 165, -3, 2.4], [176, 182, -1, 0], [184, 191, -1, -1.2], [195, 202, -1, -1.2], [203, 206, -1, 0], [206, 222, -1, 2.6], [295, 348, -1, 0]],
          door: 30, coats: { x: [47, 114], row: 8, racks: [[3, 3], [5, 1], [6, 3]], walker: 6, safe: [[45, 10], [69, 10], [85, 10]] }, back: 131, bob: [234, 3], hops: [243.5, 259, 249, 264.5, 280], end: 306, rope: 320, bell: [188, 10, 191], urs: [[19, 1], [20, 2]], gap: [191, 195], squeak: [148, 143]
        },
        props: [['truck', 0, 9], ['annie', 9, 9], ['shad', 11, 9], ['mom', 122, 9], ['dad', 124, 9], ['mom', 329, -2], ['dad', 331, -2]]
      },
      talk: [
        [7, 'ANNIE', 'It says one more time. Let\'s go in!', 1.8],
        [340, 'BOUNCER', 'I\'m SO sorry. It\'s the LIST. I don\'t WRITE the list.', 2.6, 'now'],
        [348, 'DAD', 'Try Robin.', 1.1, 'now'],
        [352, 'BOUNCER', 'There IS a Robin! ...It says \'no jokes\'. Oh no.', 2.4, 'now'],
        [360, 'DAD', '...Who ELSE knows about me?', 1.6, 'now'],
        [364, 'MOM', 'I\'m somebody\'s mother.', 1.5, 'now'],
        [368, 'BOUNCER', 'MINE couldn\'t come either! Go right in!', 2, 'now'],
        [372, 'KINAN', 'Sorry. Sorry. Excuse me.', 1.5, 'now'],
        [376, 'SHAD', 'He\'s only watching the FRONT, bud. Over him, and back underneath!', 2.4, 'now'],
        [380, 'BOUNCER', 'Hey! You\'re not on the... Oh, I\'m so GLAD for you!', 2.6, 'now'],
        [384, 'A VOICE', 'It\'s OPEN. It\'s been open the whole TIME.', 2, 'now'],
        [388, 'BOUNCER', 'Cloakroom! Only coats back here, please. Sorry!', 2, 'now'],
        [392, 'SHAD', 'He hums, then he looks. Stand behind the coats, bud.', 2.2, 'now'],
        [396, 'DAD', 'Softly, kiddo. Let the road do the walking.', 2, 'now'],
        [400, 'DAD', 'He\'s bouncy, you know.', 1.4, 'now'],
        [404, 'BOUNCER', 'OOF. ...Was that the DOORBELL?', 1.8, 'now'],
        [412, 'SHAD', 'Over him, bud! Up the roads, across the awning!', 2, 'now'],
        [416, 'SHAD', 'When he goes HM, stand still behind a coat!', 2, 'now'],
        [408, 'BOUNCER', 'K, I, N, A, N. There! NOW you\'re on the list!', 2.4, 'now']
      ],
      goal: { col: 326, row: -2 }
    }]
  });
})();
