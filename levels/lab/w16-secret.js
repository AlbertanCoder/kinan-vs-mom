/* ============================================================================
   WORLD 16, THE MOON, THE SECRET LEVEL: THE MAILBOXES (a test level, never on the map: ?lab=w16-secret)
   One box for everybody on the Moon, and glass tubes between them (space/moon.js, THE MAILBOXES). A slam on brass opens the box at the other end of the tube: so look first, then slam.
     A  two plates, two tubes that cross          one goes up, the other brings cheese. And something else, for whoever is nosy
     B  somebody with a cold                      ACHOO is the way up
     C  somebody in the bath                      who shuts the door again
     D  two big tubes, and now the mail is him    EXPRESS, or RETURN TO SENDER
     E  ALL MAIL                                  and the last box of all
   ============================================================================ */
(function () {
  var W = 128, h = [], c; for (c = 0; c < W; c++) h.push(c < 36 ? 192 : null);
  var C = [], up = function (c, r0, n, s) { for (var k = 0; k < n; k++) C.push([c, r0 - k * (s || 2)]); };
  up(14, 6, 3); up(17, 0, 2); up(18, -8, 2); up(20, -18, 4); up(19, -29, 3); up(12, -38, 2); up(20, -61, 1); C.push([38, -67], [40, -67], [42, -67]);
  KinanLevels.register({
    id: 'lab-w16-secret', world: 0, name: 'THE MAILBOXES', theme: 500, up: 70, floaty: true, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'THE MAILBOXES', cols: W, heights: h,
      solid: [[0, -70, 2, 11], [35, -63, 37, 11], [30, -21, 33, -21], [4, -43, 14, -43], [16, -54, 22, -54], [24, -64, 60, -63]], s2checkpoints: [[18, -13], [13, -43], [21, -54]],
      candles: C, tiles: { gift: [[4, -20, 'gold']] }, goldenCandle: { col: 4, row: -20 },
      moon: {
        mail: { cues: 70, x0: 3, x1: 34, top: -64,
          boxes: [['A', 18, 3, 'B'], ['C', 6, 4, '', 'cheese', '', 'B. CHEESE'], ['B', 10, -5, 'E', 'son', 'O', 'SQUEAK & SON'], ['E', 16, -13, 'F', 'achoo', '', 'SNEEZY'], ['O', 4, -14, 'E', 'nobody', '', 'NOBODY'], ['F', 12, -26, 'J', 'twins', 'S', 'THE TWINS', 'N'], ['J', 28, -35, 'K', 'achoo', '', 'SNEEZY JR.'], ['N', 21, -34, 'K', 'nap', '', 'BATH'], ['S', 5, -34, '', 'sock', '', 'LOST'], ['K', 17, -39, '', 'candle', '', 'KINAN'],
            ['x1', 4, -3, ''], ['x2', 29, 9, ''], ['x4', 27, -13, ''], ['x5', 30, -11, ''], ['x6', 21, -21, ''], ['x7', 5, -23, ''], ['x8', 20, -28, ''], ['x9', 12, -33, ''], ['w1', 6, 11, ''],
            ['y1', 9, -52, ''], ['y2', 28, -55, ''], ['y3', 24, -47, ''], ['y4', 28, -57, ''], ['y5', 8, -58, ''], ['y6', 24, -59, ''], ['y7', 13, -61, ''], ['y8', 4, -54, ''], ['y9', 4, -62, ''], ['yA', 24, -58, ''], ['yB', 8, -55, ''], ['yC', 30, -60, ''], ['yD', 21, -62, ''], ['z1', 30, -47, '']],
          plates: [[9, 12, 'A'], [16, 12, 'C'], [10, -43, 'BACK', [[10, -46], [10, -51], [27, -51], [27, -42]]], [5, -43, 'EXPRESS', [[5, -48], [14, -48], [14, -60], [17, -60], [17, -57]]], [20, -54, 'ALL']], card: [30, -64] },
        squeaks: [[20, 11, 'hat'], [27, 11, 'stand'], [12, -44, 'hat'], [33, -65, 'hat']],
        props: [['lamp', 38, -65]]
      },
      talk: [
        [7, 'MAILMAN', 'One box for everybody! SLAM the brass, and look where the TUBE goes! Squeak!', 3.2],
        [82, 'MAILMAN', 'Look where the TUBE goes! Mostly it\'s cheese. Squeak!', 2.6, 'now'],
        [90, 'MAILMAN', 'EVERYBODY\'S got mail! Squeak!', 1.6, 'now'],
        [94, 'MAILMAN', 'No reading! ...What does it say?', 2.2, 'now'],
        
        [102, 'KINAN', 'Who\'s Miss T?', 1.3, 'now'],
        [106, 'MAILMAN', 'One every week. To nobody. We don\'t know which box that is.', 3, 'now'],
        [110, 'KINAN', 'I forgot my stamp.', 1.4, 'now'], [114, 'KINAN', '...I think I do.', 2, 'now']
      ],
      goal: { col: 46, row: -65 }
    }]
  });
})();
