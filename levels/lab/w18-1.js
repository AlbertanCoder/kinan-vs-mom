/* ============================================================================
   WORLD 18, THE RINGS, LEVEL 1: THE GUEST LIST (a test level, never on the map: ?lab=w18-1)
   The grooves of the record are roads that move, and whatever a road does goes along with his jump (space/moon.js, THE GUEST LIST).
     A  the front door      he's not on the list. So: over the awning
     B  the cloakroom       a slow road with coats to stand behind, a fast one without. Three beats he hums, two beats he looks
     B2 the last belt runs the WRONG way: a coat takes him back, so from coat to coat between two looks
     C  the back way        the fast road goes over him, the slow one comes back behind him. Softly now. BOING
     D  the way in          a road with a hole in it, and he's in the hole. A fast road, and then six times off the bouncer, who runs along underneath (and once the wrong way)
   ============================================================================ */
(function () {
  var W = 420, h = [], c, C = [], arc = function (a, r, n, s, up) { for (var i = 0; i < n; i++) C.push([a + i * (s || 2), r - Math.round(Math.sin(i / (n - 1) * 3.14) * (up || 2))]); }; for (c = 0; c < W; c++) h.push(null);
  arc(17, 5, 4); arc(26, 2, 6, 2, 1); arc(69, 5, 8, 2, 1); arc(143, 2, 10, 2, 1); arc(171, -1, 5, 2, 2); for (c = 170; c >= 155; c -= 3) C.push([c, 9]); C.push([152, 7], [151, 5], [151, 3], [152, 1]); arc(167, -5, 7, 2, 1); arc(185, -6, 6, 2, 2); C.push([210, -5], [211, -7], [212, -8], [213, -8], [214, -7], [215, -5]); arc(227, -3, 6, 2, 1); arc(242, -5, 5, 2, 2); arc(255, -5, 4, 2, 1); arc(267, -8, 5, 2, 2); arc(270, -4, 4, 2, 1); arc(272, -9, 5, 2, 2); arc(287, -8, 5, 2, 2); for (c = 0; c < 5; c++) C.push([306 + c, -11 - (c === 2 ? 2 : c % 2)], [306 + c, -9 + (c === 2 ? 1 : 0)]);
  KinanLevels.register({
    id: 'lab-w18-1', world: 0, name: 'THE GUEST LIST', theme: 500, up: 20, song: 'space',
    spawn: { col: 5, row: 9 },
    areas: [{
      id: 'moon', name: 'THE GUEST LIST', cols: W, heights: h, solid: [], s2checkpoints: [[44, 9], [105, 9], [135, 9], [159, -2], [199, -2], [223, -2]], candles: C, tiles: {}, goldenCandle: { col: 186, row: 1 },
      moon: {
        party: true, ring: false, same: { cues: 340, at: [-30, 9], len: 60 },
        club: {
          floor: 10, sign: [[14, 1.4, 5], [341, -10, 5]],
          lanes: [[-20, 46, 10, 0], [15, 25, 7, 0.9], [22, 40, 4, 1.2], [48, 70, 10, 0.8], [66, 87, 7, 1.5], [83, 103, 10, 0.8], [104, 109, 10, 0], [109, 131, 10, -0.7], [133, 156, 10, 0], [136, 141, 7, 0], [139, 169, 4, 2], [159, 172, 10, -0.8], [156, 159, 10, 0], [150, 150, 10, 0], [172, 190, 10, 0], [177, 189, 2, 0], [142, 162, -1, 0], [164, 184, -3, 2.4], [195, 201, -1, 0], [203, 210, -1, -1.2], [214, 221, -1, -1.2], [222, 225, -1, 0], [225, 241, -1, 2.6], [314, 367, -1, 0]],
          door: 30, coats: { x: [47, 133], row: 8, racks: [[3, 3], [5, 3], [7, 4], [6, 1]], safe: [[45, 10], [69, 10], [85, 10], [106, 10]] }, back: 150, bob: [253, 3], hops: [262.5, 278, 268, 283.5, 299], end: 325, rope: 339, bell: [183, 2, 186], urs: [[19, 1], [20, 2]], gap: [210, 214], squeak: [167, 162]
        },
        props: [['truck', 0, 9], ['annie', 9, 9], ['shad', 11, 9], ['mom', 141, 9], ['dad', 143, 9], ['mom', 348, -2], ['dad', 350, -2]]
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
      goal: { col: 345, row: -2 }
    }]
  });
})();
