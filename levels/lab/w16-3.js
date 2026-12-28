/* ============================================================================
   KINAN vs. MOM: LAB LEVEL · 16-3 THE CHEESE MINE (World 16: The Moon)
   ----------------------------------------------------------------------------
   THE TOY: a slam goes right through a thin floor of cheese, and through the next one, and the next, till there is rock. Then the Moon answers, two beats later,
   and it comes back up through every hole he made.
     A  the lid          one slam, three floors: crunch, crunch, crunch. And stay there, and it throws you all the way back up
     B  the block        old rind is too hard for him. A block of cheese hangs over it: he hits the block, it drops with him on it, and goes through
     C  shoot one up     the next block already lies on the rind. It needs a run-up: he hits the ground beside it, up it goes, and down it comes. Carts run along here
     D  the hot pool     somebody spilled. Two carts run on a trestle over it, and he hops from one to the other; then a shaft with five floors of cheese in it: one slam
     E  ride one         no way on but up, and the block lies on a cart that won't stand still. He hits it two beats BEFORE it comes under the hole, and rides it through two rinds to the gallery
     F  the fondue       somebody's pot tips over. Four floors down with hot cheese behind him, a hole at the other end of every one. And under the last one lies old rind, and a block:
                         it wants a run-up, so he has to ride UP, to meet the fondue, before it takes him through. It hits the bottom of the Moon. And the Moon answers
   ============================================================================ */
(function () {
  var W = 172, TOP = -52, k, c, r, g = {}, h = [], solid = [];
  for (c = 0; c < W; c++) { h.push(192); g[c] = {}; if (c < 151) for (r = TOP; r <= 11; r++) g[c][r] = 1; }
  var dig = function (c0, r0, c1, r1) { for (var a = c0; a <= c1; a++) for (var b = r0; b <= r1; b++) g[a][b] = 0; };
  var put = function (c0, r0, c1, r1) { for (var a = c0; a <= c1; a++) for (var b = r0; b <= r1; b++) g[a][b] = 1; };
  put(25, -60, 60, -53); put(29, -64, 60, -61);                                             /* the hill behind the lid */
  dig(17, -52, 21, -46); dig(22, -50, 24, -47); dig(13, -45, 47, -41); dig(26, -50, 47, -46); dig(30, -52, 47, -51); put(32, -44, 35, -41);   /* A and B: the first hall */
  dig(39, -40, 42, -39);                                                                     /* the rind under the block */
  dig(35, -38, 79, -29); put(52, -31, 55, -31); put(62, -32, 65, -32); dig(72, -28, 75, -27);   /* C */
  dig(66, -26, 106, -17); dig(82, -16, 97, -15); dig(94, -29, 106, -27); put(98, -25, 100, -17); dig(101, -16, 105, -1); put(101, -13, 102, -13); put(105, -7, 105, -7); dig(106, -11, 110, -8);                     /* D and the long shaft */
  dig(27, -27, 38, -24); dig(36, -28, 38, -28); dig(94, -6, 126, 3);                                                  /* E */
  put(106, -2, 106, -2); put(110, -2, 110, -2); dig(121, -27, 126, -7); dig(121, -34, 126, -28); dig(126, -30, 149, -23);                  /* the ride up, the gallery */
  var F = [-22, -17, -12, -7]; for (k = 0; k < 4; k++) { dig(131, F[k] + 1, 149, F[k] + (k < 3 ? 4 : 14)); }
  F.forEach(function (y, n) { var a = n % 2 ? 132 : 145; dig(a, y, a + 3, y); });            dig(145, 8, 148, 8);   /* four floors, a hole at the other end of each; then a high hall */
  dig(131, 9, 150, 11); dig(137, -17, 139, -17);                                          /* (and a short cut for the quick) */
  /* the grid as few big rectangles */
  for (r = -64; r <= 11; r++) for (c = 0; c < W; c++) if (g[c][r]) { var c1 = c; while (c1 + 1 < W && g[c1 + 1][r]) c1++; var r1 = r, ok = true; while (ok && r1 < 11) { for (k = c; k <= c1; k++) if (!g[k][r1 + 1]) ok = false; if (ok) r1++; } for (var a = c; a <= c1; a++) for (var b = r; b <= r1; b++) g[a][b] = 0; solid.push([c, r, c1, r1]); }
  var layers = [[17, 21, -52], [17, 21, -49], [17, 21, -46], [39, 42, -46], [39, 42, -40, 'rind'], [39, 42, -39, 'rind'], [72, 75, -28, 'rind'], [72, 75, -27, 'rind'], [101, 105, -16], [103, 105, -13], [101, 102, -10, 'rind'], [103, 105, -10], [101, 104, -7], [101, 105, -4], [107, 109, -2], [121, 126, -8, 'rind'], [121, 126, -16, 'rind'], [36, 38, -28]];
  F.forEach(function (y, n) { var a = n % 2 ? 132 : 145; if (n === 2) { layers.push([a, a + 1, y]); layers.push([a + 2, a + 3, y, 'rind']); } else layers.push([a, a + 3, y]); });
  layers.push([137, 139, -17]); layers.push([145, 148, 8, 'rind']); [9, 10, 11].forEach(function (y) { layers.push([150, 150, y, 'rind', 'plug']); });   /* the way out: shut until the last BONG */
  var C = [], row = function (c0, rr, n, s) { for (var q = 0; q < n; q++) C.push([c0 + q * (s || 1), rr]); }, up = function (cc, rs) { rs.forEach(function (rr) { C.push([cc, rr]); }); };
  row(8, -53, 3); up(19, [-51, -48, -45, -43]); row(22, -48, 3); row(24, -42, 4); row(33, -45, 2); up(40, [-49]); up(40, [-43, -37, -34, -31]); row(46, -30, 4, 2); row(53, -32, 2); row(63, -33, 2); up(73, [-34, -36]); up(74, [-25, -22, -19]); row(76, -18, 3); row(84, -20, 3); row(93, -20, 2); up(96, [-19, -21, -23, -25, -27]); row(107, -9, 3);
  up(103, [-15, -12, -9, -6, -3, 1]); C.push([105, -9]); row(107, -4, 3); row(107, -5, 3); up(123, [-5, -11, -14, -19, -22, -25]); row(30, -25, 5); row(127, -23, 3);
  F.forEach(function (y, n) { if (n < 3) row(n % 2 ? 142 : 136, y + 4, 3, n % 2 ? -2 : 2); }); row(137, -18, 3); row(138, 6, 4, 2); up(146, [-2, 0, 2]); up(133, [-4, -1, 2]); row(138, 11, 4, 3); row(152, 11, 4, 2);
  KinanLevels.register({
    id: 'lab-w16-3', world: 0, name: 'THE CHEESE MINE', theme: 500, up: 66, floaty: true, song: 'space',
    spawn: { col: 4, row: -53 },
    areas: [{
      id: 'mine', name: 'THE CHEESE MINE', cols: W, heights: h, solid: solid,
      tiles: { gift: [[28, -26], [124, -32], [48 - 2, -49], [23, -50], [109, -10, "gold"]] },
      s2checkpoints: [[15, -52], [28, -40], [48, -28], [79, -16], [106, 4], [128, -22]],
      candles: C, goldenCandle: { col: 109, row: -10 }, secrets: [{ kind: 'hidden', col: 28, row: -26, prize: 'heart+candles' }, { kind: 'hidden', col: 109, row: -10, prize: 'heart' }],
      moon: {
        caves: [[13, -52, 25, -40], [25, -53, 150, 11], [13, -40, 25, 11]],
        tints: [[12, 171, 'mine']], rooms: [[3, -48, 8, -46, 'bed'], [2, -42, 7, -40, 'kitchen'], [50, -49, 55, -47, 'tub'], [57, -45, 62, -43, 'quiet'], [49, -44, 54, -42, 'books'], [24, -36, 29, -34, 'kitchen'], [17, -33, 22, -31, 'bed'], [82, -36, 87, -34, 'tv'], [90, -33, 95, -31, 'tub'], [43, -25, 48, -23, 'books'], [51, -23, 56, -21, 'kitchen'], [57, -18, 62, -16, 'bed'], [46, -17, 51, -15, 'tv'], [70, -12, 75, -10, 'tub'], [79, -11, 84, -9, 'leak'], [88, -12, 93, -10, 'leak'], [109, -24, 114, -22, 'quiet'], [112, -17, 117, -15, 'kitchen'], [98, 7, 103, 9, 'books'], [110, 7, 115, 9, 'bed'], [83, 2, 88, 4, 'kitchen'], [121, 7, 126, 9, 'tub']], windows: [[50, -8], [62, -10], [74, -6, 'empty'], [84, -4], [70, 2], [58, 5, 'empty'], [44, 2], [30, -14], [36, -8, 'empty'], [96, -44], [104, -38, 'empty'], [116, -34], [138, -34], [144, -36]],
        scene: [['mine', 8], ['town', 30]], marks: [],
        mine: {
          layers: layers,
          rows: { 14: -53, 37: -41, 70: -29, 91: -17, 106: 2, 113: 3 },
          hides: [[27, -27, 38, -24, 36, -28], [106, -12, 111, -8, 999, 0]],
          decor: [['phone', 171.9, 11], ['shelf', 26, -40], ['sign', 42.6, -43.2, 3], ['sign', 73.8, -32.6, 4], ['sign', 35.2, -31.5, 5], ['shelf', 27, -23], ['buckets', 45, -28, 288], ['winch', 58, -28], ['barrels', 66, -28], ['sign', 60.5, -36.4, 0], ['scale', 67, -16], ['tank', 87, -16], ['sign', 101.4, -27.4, 2], ['sign', 91.6, -21.8, 6], ['grater', 96, 4], ['mark', 118, 4], ['mark', 122, 4, 'up'], ['winch', 113, 4], ['barrels', 118, 4], ['sign', 128, -28.5, 1], ['barrels', 141, -22], ['shelf', 134, 8]],
          blocks: [[39, 4, -46, 10], [72, 4, -28, 8, 'nap'], [118, 3, 4, 30, '', 3], [132, 4, -7, 8], [145, 4, 8, 5, 'boom'], [107, 3, 4, 6.6, 'still']],
          carts: [[60, 71, -28, 1.5, 0, 'guest'], [82, 86, -16, 1.1], [92, 97, -16, 1.3, 0, 'dip', 'heave'], [112, 125, 4, 1.4], [140, 144, -17, 1.1],  [135, 143, 8, 1.3], [50, 57, -28, 1.2], [87, 91, -16, 1.1, 0, 'dip'], [137, 143, -7, 1.3]],
          pools: [[82, 97, -16]],
          drips: [[29, -50, -40, 120, 30], [37, -52, -40, 110, 70], [65, -38, -28, 100, 30], [50, -38, -28, 130, 40], [58, -38, -28, 130, 100], [71, -38, -28, 170, 60], [113, -6, 4, 110, 40], [143, -16, -12, 90, 40]],
          vat: { cols: [131, 149], from: -29, to: 12, at: 135, row: -22, speed: 0.62, pipe: [151, 4], floors: [[-22, 147], [-17, 134], [-12, 146], [-7, 134], [8, 147]] },
          hues: [[25, -53, 47, -41, 'rgba(120,80,20,.26)', 1], [35, -38, 79, -29, 'rgba(40,110,130,.3)', 1], [27, -27, 38, -24, 'rgba(190,140,40,.3)'], [66, -26, 106, -17, 'rgba(190,70,30,.3)', 1], [94, -29, 106, -27, 'rgba(190,70,30,.3)'], [94, -6, 126, 3, 'rgba(60,130,70,.28)'], [121, -34, 130, -7, 'rgba(100,60,170,.28)'], [131, -30, 149, 11, 'rgba(170,40,70,.24)']]
        },
        stuck: { 14: 420, 37: 420, 70: 300, 91: 8, 106: 10, 113: 420 },
        squeaks: [[12, -53, 'hat'], [22, -53, 'peek'], [26, -41, 'broom'], [36, -41, 'hat'], [44, -29, 'peek'], [69, -29, 'hat'], [78, -29, 'peek'], [75, -17, 'dig'], [99, -26, 'hat'], [96, 3, 'dig'], [109, 3, 'hat'], [129, -23, 'hat'], [140, -23, 'peek'], [156, 11, 'hat'], [159, 11, 'peek'], [168, 11, 'score']],
        props: [['truck', 0, -53], ['mom', 7, -53], ['dad', 9, -53], ['lamp', 24, -41], ['lamp', 37, -41], ['lamp', 45, -29], ['lamp', 68, -29], ['lamp', 77, -17], ['lamp', 100, -26], ['lamp', 107, 3], ['lamp', 127, -23], ['lamp', 152, 11], ['crate', 161, 11], ['mom', 158, 11], ['dad', 171, 11]]
      },
      talk: [
        [5, 'KINAN', 'Is this the way to the front desk?', 1.6],
        [6, 'DAD', 'See? The Moon isn\'t MADE of cheese. It\'s only got a lot of it.', 2.4],
        [7, 'KINAN', 'Dad. That isn\'t even a joke.', 1.3],
        [7, 'DAD', 'It\'s not ready. I\'m letting it age.', 1.6],
        [14, 'SQUEAK', 'Jump, then ▼! Right through it!', 2],
        [22, 'SQUEAK', 'Is it true that you\'ve SEEN it?', 1.8],
        [22, 'KINAN', 'It was only a light. It went ding. Sort of... politely.', 2.8],
        [37, 'SQUEAK', 'Get ON the block! Then ▼!', 2],
        [70, 'SQUEAK', 'It needs a run-up! Hit the ground BESIDE it!', 2.4],
        [78, 'SQUEAK', 'Mind the soup!', 1.4],
        [80, 'KINAN', 'That\'s cheese.', 1.2],
        [81, 'SQUEAK', 'It\'s soup if you\'re IN it.', 1.8],
        [91, 'SQUEAK', 'Hit the BOAT! And hold on!', 2],
        [106, 'SQUEAK', 'Stand ON it, hit it, and WAIT!', 2, 'now'],
        [113, 'SQUEAK', 'It has to be under the HOLE when it goes BONG!', 2.4, 'now'],
        [127, 'SQUEAK', 'Careful with the fondue!', 1.4, 'now'],
        [135, 'SQUEAK', 'Oh no. DOWN! DOWN! DOWN!', 1.6, 'now'],
        [157, 'MOM', 'I ironed this. For the front desk.', 2],
        [164, 'DAD', 'Okay. It\'s ready. ...Hello, Grandpa? What do you call cheese that isn\'t yours?', 2.4, 'hold'],
        [164, 'SQUEAK', 'NACHO CHEESE!', 2, 'hold'],
        [164, 'DAD', 'I had that one since SASKATOON.', 2.2, 'hold']
      ],
      goal: { col: 164, row: 11 }
    }]
  });
})();
