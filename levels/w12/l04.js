/* WORLD 12, THE BAHAMAS (docs/BAHAMAS.md, docs/BAHAMAS-KIT.md). 12-4 THE FLAMINGO MARCH: Inagua, before sunrise, pink on pink. Flamingos really dance: all of them
   the same step at the same time. Kinan stands in the flock with a sock on a mop and copies the leader ON THE BEAT: ▶ step, ▲ heads up, ▼ bow, JUMP wings.
   Lake 1: copy her (she does four, then everybody). Lake 2: the wave (a move hops from bird to bird towards him; he passes it on). Lake 3: he leads, and the whole
   lake copies whatever he does; then the last dance, the sun, and all the birds rise. Between the lakes he wades, dives and takes a lost chick home.
   Wrong is only funny: they all stare. Nobody can lose: a dance that will not work out goes on by itself after a while.
   One file holds the whole level: the data, the lake (a mirror that is painted, not built of blocks), the birds, the dances, the tune (the dance IS the tune). */
(function () {
  var SEA = typeof self === 'undefined' ? null : self.KV_SEA;   /* (the checks in Node read only the data) */
  /* the ground, column by column: [how many columns, first row, last row]; hole: a column without ground (a wall stands there) */
  var ground = [], run = function (n, a, b) { for (var i = 0; i < n; i++) ground.push(Math.round((a + (b == null ? 0 : (b - a) * i / (n - 1))) * 2) * 8); }, hole = function () { ground.push(null); };
  run(12, 0); run(4, -0.5, -2); run(5, -2); run(4, -1.5, 0); run(8, 0); run(2, 0.5, 1);                       /* 0 the shore */
  run(52, 1);                                                                                                  /* 35 lake 1 */
  run(2, 0.5, 0); run(13, 0); hole(); run(4, 8); run(2, 8.5, 9); run(8, 9); run(2, 8.5, 8); run(4, 8); hole();  /* 87 the bird hide, 103 the creek */
  run(5, 0); run(2, -0.5, -1); run(5, -1); run(2, -0.5, 0); run(3, 0); run(2, 0.5, 1);                         /* 124 */
  run(62, 1);                                                                                                  /* 143 lake 2 */
  run(2, 0.5, 0); run(7, 0); run(4, -1, -4); run(4, -4); run(4, -3, 0); run(4, 0); run(3, -1, -3); run(4, -3); run(3, -2, 0); run(10, 0); run(2, 0.5, 1);   /* 205 the salt hills, the chick */
  run(86, 1);                                                                                                  /* 252 lake 3 */
  run(2, 0.5, 0); run(6, 0); run(2, -0.5, -1); run(22, -1);                                                    /* 338 the last shore */

  KinanLevels.register({
    id: '12-4', world: 12, slot: 4, name: 'THE FLAMINGO MARCH', theme: 303, up: 12, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: ground.length, heights: ground,
    spawn: { col: 2, row: -1 }, goal: { col: 361, row: -2 }, s2checkpoints: [[2, -1], [139, -1], [249, -1]],
    solid: [[102, 0, 102, 4], [102, 7, 102, 14], [123, 0, 123, 14]],                                            /* the creek's walls; the gap in the left one is the way into the cave */
    open: [[94, 5, 101, 6]],
    tiles: { shelf: [[91, -3], [92, -3], [93, -3], [96, -6], [97, -6], [98, -6], [99, -6], [227, -7], [228, -7]] },
    foes: [],
    candles: [
      [13, -2], [15, -4], [17, -4], [19, -4], [22, -3],
      [89, -2], [92, -5], [95, -8], [99, -8], [104, 3], [106, 5], [109, 7], [112, 7], [115, 7], [118, 5], [120, 3], [126, -2], [131, -3], [133, -3], [135, -2],
      [209, -2], [215, -4], [217, -6], [219, -6], [221, -6], [224, -4], [232, -5], [234, -5], [236, -5], [238, -3],
      [77, -1], [79, -2], [81, -2], [83, -1], [189, -1], [191, -2], [193, -2], [195, -1], [198, -1], [200, -2], [202, -1], [296, -1], [299, -2], [302, -2], [305, -1], [310, -1], [313, -2], [316, -2], [319, -1], [325, -1], [328, -2], [331, -2],
      [342, -2], [344, -2], [348, -3], [351, -3]
    ],
    goldenCandle: { col: 95, row: 6 },
    secrets: [{ kind: 'visible', col: 98, row: -7, prize: 'heart+candles' }, { kind: 'hidden', col: 95, row: 6, prize: 'GOLDEN CANDLE' }, { kind: 'skill', col: 228, row: -8, prize: 'heart+candles' }],
    talk: [
      [3, 'MOM', 'Good morning, Inagua. I brought my own chair. I carried it here. Through a swamp.'],
      [4, 'KINAN', 'Mom, there is a flamingo in it.'],
      [5, 'MOM', 'Asleep. On one leg. She looks more comfortable than I have been since June.'],
      [21, 'KINAN', 'Good morning! Are you Warden Grace?', null, 'hold'],
      [22, 'WARDEN GRACE', 'Good morning! I am. Take this. It is a sock on a mop. They will be nice about it.', null, 'hold'],
      [25, 'WARDEN GRACE', 'They march before the sun comes up. All of them, the same step, at the same time. Nobody has ever heard them count.'],
      [88, 'KINAN', 'They are following me.'],
      [90, 'WARDEN GRACE', 'That is the trouble with flamingos. If one goes, they all go. Jump, and look at the lake.'],
      [106, 'WARDEN GRACE', 'There are eighty flamingos here for every person, so we are very polite.'],
      [125, 'KINAN', 'How did you get over here with dry boots?'],
      [127, 'WARDEN GRACE', 'There is a bridge. You looked so happy in the water, I did not want to say anything.'],
      [139, 'WARDEN GRACE', 'Now the wave. One bird tells the next one. When it comes to you, pass it on.', null, 'now'],
      [207, 'KINAN', 'Good morning. Are you lost?'],
      [209, 'WARDEN GRACE', 'She got out of the kindergarten. They copy the biggest bird they can see. That is you now. Walk nicely.'],
      [217, 'WARDEN GRACE', 'These hills are salt. The sun makes it out of the sea. Please do not lick the hills.'],
      [219, 'WARDEN GRACE', '...Everybody licks the hills.'],
      [239, 'WARDEN GRACE', 'Here is the kindergarten: all the little ones together, and two grown-ups who were too slow to say no.', null, 'now'],
      [242, 'KINAN', 'There you go. Here are your friends.'],
      [244, 'WARDEN GRACE', 'She says no.'],
      [340, 'KINAN', '...Good morning.'],
      [347, 'DAD', 'Do you know why they stand on one leg? If they lifted both, they would fall over!'],
      [349, 'WARDEN GRACE', 'That one is in our leaflet.'],
      [352, 'MOM', 'She woke up when the sun did. Look at that! An empty chair. For me!'],
      [355, 'MOM', '...Fine. I can stand on one leg too. I have been watching them all morning.']
    ],
    sea: {
      water: [[103, 1, 122, 14], [94, 5, 102, 6]], hide: [[35, 1, 86, 14], [143, 1, 204, 14], [252, 1, 337, 14]],
      folk: [[9, -1, 'mom'], [29, -1, 'grace', { wave: true }], [127, -1, 'grace', { wave: true }], [213, -1, 'grace'], [240, -1, 'grace'], [349, -2, 'dad'], [351, -2, 'grace', { wave: true }], [357, -2, 'mom']],
      fish: [[108, 3, 'silver', 9], [114, 5, 'yellow', 5], [118, 7, 'blue', 5]], grass: [[103, 107, 7, 14], [111, 116, 8, 16], [118, 122, 7, 14]], bubbles: [[110, 8, 260, 60]], 
      things: THINGS(),
      toys: [
        ['inagua-pipers', { at: [3, 11] }], ['inagua-pipers', { at: [24, 32] }], ['inagua-pipers', { at: [351, 361] }],
        ['inagua-lake', { at: [35, 337], lakes: [[35, 86], [143, 204], [252, 337]] }],
        ['inagua-dance', { at: [36, 336], start: [41, 156, 263], chair: [7, 354], sock: 27, chick: 210, home: 244 }]
      ]
    }
  });

  /* ---- WHAT STANDS THERE ----------------------------------------------------------------------------------------------------------------------- */
  function bush(P, x, y, w, h, c) {   /* mangrove: arched roots, a round dark crown with light on its right side */
    var r = P.rnd(Math.round(x * 7 + w)), i; for (i = 0; i < w / 5; i++) { var q = x - w * 0.36 + i * 4.4; P.ln('#5a3040', q, y, q + 3 + r(-3, 3), y - h * 0.45, 1); P.ln('#7a4450', q + 4, y, q + 1, y - h * 0.36, 1); }
    for (i = 0; i < w / 4; i++) { var a = x + r(-w / 2, w / 2), b = y - h * 0.55 + r(-h * 0.22, h * 0.2) - (1 - Math.abs(a - x) / (w / 2)) * h * 0.2, s = 4 + r(4); P.oval(P.lit(c, -0.35), a, b + 1, s + 1, s * 0.8); P.oval(c, a, b, s, s * 0.7); }
    for (i = 0; i < w / 3; i++) { a = x + r(-w * 0.46, w * 0.46); b = y - h * 0.62 + r(-h * 0.24, h * 0.16) - (1 - Math.abs(a - x) / (w / 2)) * h * 0.2; P.R(P.lit(c, 0.34), a, b, 3, 1); P.R(P.lit(c, 0.55), a + 1, b - 1, 1, 1); }
  }
  function tuft(P, x, y, h, c) { for (var i = -3; i <= 3; i++) P.ln(i % 2 ? c : P.lit(c, 0.3), x + i, y, x + i * 2.4, y - h + Math.abs(i) * 2, 1); }
  function THINGS() {
    var A = SEA && SEA.art; if (!A) return [];
    var G = '#5a7a6a', list = [
      /* the shore: bushes on the dune, the signpost that whispers, a boat pulled up for the night */
      { at: [12, 0], w: 100, h: 1, m: [20, 90, 40, 0], paint: function (P) { bush(P, 30, 74, 44, 34, G); tuft(P, 66, 59, 12, '#8a9a6a'); tuft(P, 120, 59, 9, '#8a9a6a'); bush(P, 138, 76, 30, 22, '#6a8a72'); } },
      { at: [24, 0], w: 30, h: 1, m: [0, 40, 0, 0], paint: function (P) { P.R('#5a3a34', 13, 14, 3, 27); P.R('#8a5c48', 13, 14, 1, 27); P.box('#e8cfa8', 0, 4, 30, 13, '#5a3a34'); P.text('SHHH', 7, 8, '#7a3a4a', 1); } },
      { at: [30, 0], w: 40, h: 1, m: [4, 20, 4, 0], paint: function (P) { tuft(P, 12, 21, 13, '#8a9a6a'); tuft(P, 34, 22, 9, '#a0a878'); P.oval('#fff0ea', 22, 20, 3, 2); } },
      /* the bird hide: a little wooden house on legs, with a slit to look through */
      { at: [90, 0], w: 170, h: 1, m: [6, 150, 10, 0], paint: function (P, w, h) {
        var y = h - 1, i; bush(P, 24, y, 40, 26, G); for (i = 0; i < 2; i++) { P.R('#4a2c30', 20 + i * 44, y - 46, 4, 46); P.R('#8a5c48', 20 + i * 44, y - 46, 1, 46); } P.ln('#6a4038', 24, y - 10, 62, y - 40, 2);
        for (i = 0; i < 3; i++) { var x = 102 + i * 28; P.R('#4a2c30', x, y - 94, 4, 94); P.R('#8a5c48', x, y - 94, 1, 94); } P.ln('#6a4038', 104, y - 20, 158, y - 60, 2); P.ln('#6a4038', 158, y - 20, 104, y - 60, 2);
        P.R('#5a3a34', 98, y - 148, 68, 26); P.R('#8a5c48', 100, y - 147, 64, 24); for (i = 0; i < 8; i++) P.R('#7a4e40', 100 + i * 8, y - 147, 1, 24); P.R('#2a1626', 106, y - 141, 52, 7); P.R('#c89a7a', 105, y - 134, 54, 2); P.poly('#6a4038', [92, y - 146, 132, y - 160, 174, y - 146]); P.poly('#a8705a', [96, y - 148, 132, y - 158, 170, y - 148]); for (i = 0; i < 9; i++) P.ln('#8a5648', 100 + i * 8, y - 147, 104 + i * 7, y - 154);
      } },
      { at: [103, 0], w: 40, h: 150, m: [4, 4, 0, 0], paint: function (P) { for (var i = 0; i < 7; i++) { var x = 5 + i * 5, l = 96 - i * 13 + (i % 2) * 8; P.ln('#4a2c40', x - 4, 4, x, 20, 2); P.ln('#7a4a58', x, 20, x + (i % 2 ? 3 : -2), 4 + l * 0.6, 2); P.ln('#5a3448', x + (i % 2 ? 3 : -2), 4 + l * 0.6, x + 1, 4 + l, 1); if (i % 2) P.oval('#c8d8b0', x, 18 + l * 0.4, 2, 3); } } },
      { at: [119, 0], w: 64, h: 150, m: [0, 4, 4, 0], paint: function (P) { for (var i = 0; i < 6; i++) { var x = 60 - i * 6, l = 88 - i * 12 + (i % 2) * 9; P.ln('#4a2c40', x + 4, 4, x, 20, 2); P.ln('#7a4a58', x, 20, x + (i % 2 ? 3 : -2), 4 + l * 0.6, 2); P.ln('#5a3448', x + (i % 2 ? 3 : -2), 4 + l * 0.6, x - 1, 4 + l, 1); if (i % 2 === 0) P.oval('#c8d8b0', x, 18 + l * 0.4, 2, 3); } } },
      { at: [108, 9], w: 120, h: 1, m: [10, 50, 10, 0], paint: function (P, w, h) { A.rock(P, 20, h, 30, 20, '#b89ab4'); A.tubes(P, 30, h, 20, '#ff9a8a', 4); A.fan(P, 12, h, 26, '#d86aa8'); A.rock(P, 112, h, 26, 16, '#a88ab0'); A.brain(P, 100, h, 9, '#f0b86a'); } },
      { at: [125, 0], w: 60, h: 1, m: [6, 50, 10, 0], paint: function (P, w, h) { bush(P, 52, h - 1, 40, 30, G); tuft(P, 16, h, 12, '#8a9a6a'); } },
      { at: [138, 0], w: 60, h: 1, m: [6, 40, 10, 0], paint: function (P, w, h) { tuft(P, 26, h, 14, '#8a9a6a'); tuft(P, 40, h, 9, '#a0a878'); P.oval('#fff0ea', 34, h - 1, 3, 2); } },
      /* the salt works: a wooden slide for the salt between the two hills (the shelf stands on its posts), a wheelbarrow, a shovel */
      { at: [224, 0], w: 90, h: 1, m: [10, 120, 10, 0], paint: function (P, w, h) { var y = h - 1, i; for (i = 0; i < 2; i++) { P.R('#4a2c30', 60 + i * 26, y - 110, 4, 110); P.R('#8a5c48', 60 + i * 26, y - 110, 1, 110); } P.ln('#6a4038', 64, y - 14, 88, y - 50, 2); P.ln('#6a4038', 88, y - 60, 64, y - 96, 2); P.poly('#6a4038', [18, y - 2, 48, y - 2, 44, y - 14, 20, y - 14]); P.poly('#fff0ee', [20, y - 14, 44, y - 14, 36, y - 20, 28, y - 21]); P.oval('#2a1626', 26, y - 2, 4, 4); P.oval('#c88a9a', 26, y - 2, 2, 2); P.ln('#8a5c48', 44, y - 12, 56, y - 8, 1); } },
      { at: [240, 0], w: 120, h: 1, m: [10, 30, 10, 0], paint: function (P, w, h) { var y = h - 1; tuft(P, 14, y, 11, '#8a9a6a'); [[44, 9], [66, 7], [90, 10]].forEach(function (q) { P.poly('#8a5a68', [q[0] - q[1] - 3, y + 1, q[0] - q[1] * 0.6, y - 11, q[0] + q[1] * 0.6, y - 11, q[0] + q[1] + 3, y + 1]); P.poly('#c89098', [q[0] - q[1] - 1, y + 1, q[0] - q[1] * 0.5, y - 11, q[0] + q[1] * 0.1, y - 11, q[0] - 1, y + 1]); P.oval('#6a4058', q[0], y - 11, q[1] * 0.6, 2); }); P.oval('#fff8f0', 66, y - 13, 3, 2); } },
      { at: [341, 0], w: 100, h: 1, m: [6, 60, 30, 0], paint: function (P, w, h) { var y = h - 1; bush(P, 34, y, 50, 36, G); tuft(P, 76, y, 13, '#8a9a6a'); } },
      { at: [360, -1], w: 90, h: 1, m: [6, 90, 30, 0], paint: function (P, w, h) { var y = h - 1; A.palm(P, 74, y, 76, 16); A.palm(P, 92, y, 56, -12); bush(P, 46, y, 36, 24, '#6a8a72'); } }
    ];
    list.forEach(function (o) { var p = o.paint, m = o.m || [0, 0, 0, 0]; o.in = 'mid'; o.paint = function (P, w, h, paper) { P.g.translate(-m[0], -m[1]); p(P, w + m[0] + m[2], h + m[1] + m[3], paper); }; });   /* (here everything is painted from the picture's own corner) */
    return list;
  }
  if (!SEA) return;

  /* ================================================================ THE BIRDS ===================================================================
     One painter for every size and every pose. A pose: legs [hip x, knee x, knee y, foot x, foot y] twice, the neck's points from the body to the head, which way the
     head looks (1, -1, 0: at you), how the bill hangs, wings. Numbers are picture dots of a bird 34 high, its feet at 0,0, up is minus. ---------------- */
  var LOOK = 0, PIC = {}, cache = function (id, w, h, f) { return PIC[id] || (PIC[id] = SEA.canvas(w, h, f)); }, T = 16, clamp = function (x, a, b) { return Math.max(a, Math.min(b, x)); }, mod = function (a, n) { return ((a % n) + n) % n; };
  var HUE = [['#ff7f96', '#ffb4c0', '#df4f76', '#a82f5c'], ['#ff6f84', '#ffa3ae', '#d2406a', '#9c2850'], ['#ff94a4', '#ffc8cf', '#e5688a', '#b03c66'], ['#ff5a68', '#ff9a94', '#c62f50', '#8c1f44']], DARK = '#2a1626';
  var UP = [[5, -19], [8.5, -20.5], [9, -24], [6, -27.5], [6.5, -31]], TALL = [[5, -19], [7.5, -22], [7, -27], [7, -32], [7, -35]];
  var POSE = {
    stand: { legs: [[-1, 0, -8, 0, 0], [1.5, 3, -7.5, 2.5, 0]], neck: UP, head: [7.5, -32.5, 1, 1] },
    bob: { legs: [[-1, 0, -8, 0, 0], [1.5, 3, -7.5, 2.5, 0]], neck: [[5, -18.5], [9, -19.5], [9.5, -23], [6.5, -26], [7, -29.5]], head: [8, -31, 1, 1], low: 1 },
    stepA: { legs: [[-1, -2.5, -8, -5.5, 0], [1.5, 5, -9.5, 6.5, 0]], neck: [[5, -19], [9, -21], [10, -25], [8, -28.5], [9, -32]], head: [10, -33, 1, 1] },
    stepB: { legs: [[-1, 0, -8, 0, 0], [1.5, 6.5, -11, 4, -5.5]], neck: UP, head: [7.5, -32.5, 1, 1] },
    flagR: { legs: [[-1, 0, -8, 0, 0], [1.5, 3, -7.5, 2.5, 0]], neck: TALL, head: [8, -36, 1, 0] },
    flagL: { legs: [[-1, 0, -8, 0, 0], [1.5, 3, -7.5, 2.5, 0]], neck: TALL, head: [6, -36, -1, 0] },
    bow: { legs: [[-1, 0, -8, 0, 0], [1.5, 3, -7.5, 2.5, 0]], neck: [[5, -17], [10, -19], [14, -16], [14.5, -10], [13, -6]], head: [12, -4.5, -1, 1], tip: -2 },
    salute: { legs: [[-1, 0, -8, 0, 0], [1.5, 3, -7.5, 2.5, 0]], neck: TALL, head: [8, -36, 1, 0], wings: 1 },
    stare: { legs: [[-1, 0, -8, 0, 0], [1.5, 3, -7.5, 2.5, 0]], neck: [[4, -19], [7, -21], [7.5, -25], [6, -28], [6, -31]], head: [6, -33, 0, 1] },
    one: { legs: [[0, 0.5, -8, 0.5, 0]], tuck: 1, neck: UP, head: [7.5, -32.5, 1, 1] },
    sleep: { legs: [[0, 0.5, -8, 0.5, 0]], tuck: 1, neck: [[5, -19], [8, -22], [6, -25.5], [1, -25], [-2, -22]], head: [-3.5, -20.5, -1, 1], shut: 1 },
    preen: { legs: [[-1, 0, -8, 0, 0], [1.5, 3, -7.5, 2.5, 0]], neck: [[5, -19], [9.5, -22], [8.5, -27], [4, -26.5], [0, -23]], head: [-1.5, -21.5, -1, 1] },
    fly0: { fly: -1 }, fly1: { fly: 0 }, fly2: { fly: 1 }
  };
  function neckOf(P, c, pts, s, x, y, w) { var n = pts.length, k, i, q; for (i = 0; i < n - 1; i++) { var a = pts[Math.max(0, i - 1)], b = pts[i], d = pts[i + 1], e = pts[Math.min(n - 1, i + 2)], m = Math.max(3, Math.round(7 * s)); for (k = 0; k <= m; k++) { var t = k / m, t2 = t * t, t3 = t2 * t, f = function (j) { return 0.5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t2 + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t3); }; q = w * (1 - 0.18 * (i + t) / n); P.R(c, x + f(0) * s - q / 2, y + f(1) * s - q / 2, Math.max(1, q), Math.max(1, q)); } } }
  function paintBird(P, x, y, s, pose, hue) {
    var D = POSE[pose], H = HUE[hue], C = H[0], L = H[1], S = H[2], X = function (a) { return x + a * s; }, Y = function (b) { return y + b * s; }, lw = s > 0.75 ? 2 : 1;
    if (D.fly != null) {   /* on the wing: neck and legs in one line, black at the back edge of the wings */
      var f = D.fly, tipY = f * 13, W = function (dx, c1, c2) { P.poly(DARK, [X(dx - 5), Y(-1), X(dx + 4), Y(-1), X(dx + 1), Y(tipY), X(dx - 9), Y(tipY * 0.96 + (f ? 0 : 4))]); P.poly(c1, [X(dx - 3), Y(-1), X(dx + 5), Y(-1), X(dx + 2), Y(tipY * 0.86), X(dx - 4), Y(tipY * 0.72 + (f ? 0 : 2))]); if (c2) P.ln(c2, X(dx + 4), Y(-1), X(dx + 1), Y(tipY * 0.8), 1); };
      P.ln(S, X(-6), Y(0), X(-22), Y(1), lw > 1 ? 1.5 : 1); P.R('#ffc8b0', X(-24), Y(0), Math.max(1, 3 * s), 1); if (f) W(3, S); neckOf(P, C, [[5, -1], [11, -1.5], [17, -2], [22, -1.5]], s, x, y, 2.6 * s); P.oval(C, X(0), Y(0), 7 * s, 3.4 * s); P.oval(L, X(1), Y(-1), 5 * s, 1.4 * s); P.oval(C, X(23), Y(-1.6), Math.max(1, 2 * s), Math.max(1, 1.8 * s)); P.R(DARK, X(26), Y(-0.6), Math.max(1, 2 * s), Math.max(1, 1.4 * s)); W(-1, f ? H[3] === '#8c1f44' ? '#e83c54' : '#ff5a72' : S, f ? L : null); return;
    }
    var legC = '#f08a92', low = D.low || 0; D.legs.forEach(function (q, i) { var c = i ? legC : P.mix(legC, '#a84a6a', 0.45); P.ln(c, X(q[0]), Y(-13 + low), X(q[1]), Y(q[2]), 1); P.ln(c, X(q[1]), Y(q[2]), X(q[3]), Y(q[4]) - 1, 1); if (s > 0.6) { P.R('#c85a78', X(q[1]) - 0.5, Y(q[2]) - 1, 2, 2); if (q[4] === 0) P.R(c, X(q[3]), Y(0) - 1, 3, 1); } });
    if (D.tuck) { P.ln('#c85a78', X(2), Y(-13), X(5), Y(-11), 1); P.ln('#c85a78', X(5), Y(-11), X(-1), Y(-11.5), 1); }
    if (D.wings) { [-1, 1].forEach(function (k) { var b = k < 0 ? -3 : 3, w = function (c, r) { P.poly(c, [X(b), Y(-20.5), X(b + k * 13 * r), Y(-20.5 - 11 * r), X(b + k * 18 * r), Y(-20.5 - 8 * r), X(b + k * 19 * r), Y(-20.5 + 1 * r), X(b + k * 13 * r), Y(-20.5 + 8 * r), X(b), Y(-13.5)]); }; w(DARK, 1); w(S, 0.72); w('#ff4f68', 0.62); w(L, 0.3); if (s > 0.6) for (var i = 0; i < 4; i++) P.ln('#120a18', X(b + k * (12 + i * 1.6)), Y(-19 + i * 2.4), X(b + k * (18 + (i & 1))), Y(-24 + i * 5), 1); }); }
    var tip = D.tip || 0, by = -17.5 + low; P.poly(S, [X(-5), Y(by - 3 + tip), X(-5), Y(by + 3), X(-11.5), Y(by + 3.5 + tip), X(-10), Y(by + 0.5 + tip)]); P.oval(S, X(-1), Y(by + 0.8), 7.4 * s, 4.6 * s); P.oval(C, X(-0.8), Y(by), 7 * s, 4 * s); P.oval(L, X(0.5), Y(by - 1.6), 5 * s, 1.7 * s);
    if (s > 0.55) { P.poly(H[3], [X(-3), Y(by + 0.5), X(-10), Y(by + 3), X(-4), Y(by + 3.2)]); P.ln(S, X(2.5), Y(by + 0.6), X(-5), Y(by + 1.6), 1); P.ln(P.mix(C, L, 0.5), X(1.5), Y(by - 0.6), X(-5), Y(by + 0.2), 1); }
    neckOf(P, S, D.neck, s, x - (s > 0.7 ? 0.8 : 0), y + 0.4, 3.1 * s); neckOf(P, C, D.neck, s, x, y, 2.5 * s);
    var h = D.head, hx = X(h[0]), hy = Y(h[1]), k = h[2], r = Math.max(1, 2.4 * s);
    if (k === 0) {   /* the look: both eyes, wide open */
      P.oval(C, hx, hy, 3.4 * s, 3.2 * s); P.oval(L, hx, hy - 1.4 * s, 2.2 * s, 1); if (s > 0.6) { P.R('#ffffff', hx - 3.4 * s, hy - 1.6 * s, 2.6 * s, 2.8 * s); P.R('#ffffff', hx + 0.8 * s, hy - 1.6 * s, 2.6 * s, 2.8 * s); P.R(DARK, hx - 2.2 * s, hy - 0.6 * s, 1, 1.4 * s); P.R(DARK, hx + 1.6 * s, hy - 0.6 * s, 1, 1.4 * s); } P.R('#ffe0d8', hx - 1, hy + 1.2 * s, 2, 2.6 * s); P.R(DARK, hx - 1, hy + 3.6 * s, 2, 2.2 * s); return;
    }
    P.oval(C, hx, hy, r, r * 0.95); P.R(L, hx - 1, hy - r, Math.max(1, 1.6 * s), 1); if (s > 0.6) P.R(D.shut ? H[3] : '#fff6d8', hx + (k > 0 ? 0 : -1), hy - 0.6, D.shut ? 2 : 1, 1);
    var bx = hx + k * r; if (h[3]) { P.R('#ffe0d8', bx - (k < 0 ? 2 * s : 0), hy - 0.4 * s, Math.max(1, 2.2 * s), Math.max(1, 1.8 * s)); P.R(DARK, bx + k * 1.6 * s - (k < 0 ? 1.4 * s : 0), hy + 0.8 * s, Math.max(1, 1.6 * s), Math.max(1, 2.8 * s)); } else { P.R('#ffe0d8', bx - (k < 0 ? 3 * s : 0), hy - 0.4 * s, Math.max(1, 3 * s), Math.max(1, 1.7 * s)); P.R(DARK, bx + k * 3 * s - (k < 0 ? 2 * s : 0), hy, Math.max(1, 2 * s), Math.max(1, 1.8 * s)); }
  }
  /* a bird's picture: 56 x 56 dots at size 1, its feet at 28, 48; close ones have a dark edge, so a pink bird stands out from a pink lake */
  function birdPic(size, pose, hue) {
    var id = 'b' + LOOK + size + pose + hue, w, h; if (PIC[id]) return PIC[id]; w = Math.ceil(56 * size); h = Math.ceil(56 * size); var one = SEA.canvas(w, h, function (P) { paintBird(P, 28 * size, POSE[pose].fly != null ? 28 * size : 48 * size, size, pose, hue); }); if (LOOK && size > 0.4) one = rim(one, '#ffeccc', 0.7); if (size < 0.75) return (PIC[id] = one);
    return (PIC[id] = edged(one, '#6a1c44'));
  }
  function rim(one, c, a) { var w = one.width, h = one.height, e = SEA.canvas(w, h, function (P) { P.g.drawImage(one, 0, 0); P.g.globalCompositeOperation = 'source-in'; P.R(c, 0, 0, w, h); P.g.globalCompositeOperation = 'destination-out'; P.g.drawImage(one, -1, 1); }); return SEA.canvas(w, h, function (P) { P.g.drawImage(one, 0, 0); P.g.globalAlpha = a; P.g.drawImage(e, 0, 0); }); }
  function edged(one, c) { var w = one.width, h = one.height, sh = SEA.canvas(w, h, function (P) { P.g.drawImage(one, 0, 0); P.g.globalCompositeOperation = 'source-in'; P.R(c, 0, 0, w, h); }); return SEA.canvas(w, h, function (P) { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { P.g.drawImage(sh, d[0], d[1]); }); P.g.drawImage(one, 0, 0); }); }
  /* the chick: grey, fluffy, and never quite in time. f: 0 stands, 1 2 walks, 3 wings, 4 bow, 5 head up, 6 stare */
  function chickPic(f) { return cache('chick' + f, 26, 30, function (P) {
    var one = SEA.canvas(26, 30, function (P) { var y = 26, b = f === 4 ? 1 : 0, G = '#b8aab4', L = '#e0d6da', S = '#8a7a8c'; P.ln('#6a5a72', 11, y - 8, f === 1 ? 8 : 11, y - 1, 1); P.ln('#6a5a72', 14, y - 8, f === 2 ? 17 : 14, y - (f === 1 ? 3 : 1), 1); if (f === 3) { P.poly(S, [9, y - 13, 1, y - 19, 2, y - 12, 8, y - 8]); P.poly(S, [15, y - 13, 24, y - 19, 23, y - 12, 16, y - 8]); }
      P.oval(S, 12, y - 10 + b, 6, 5); P.oval(G, 12, y - 11 + b, 6, 4); P.oval(L, 13, y - 13 + b, 4, 2); P.R(S, 5, y - 12 + b, 2, 1); P.R(S, 6, y - 9, 2, 1); var hx = f === 4 ? 21 : 16, hy = f === 4 ? y - 7 : f === 5 || f === 3 ? y - 24 : y - 20; P.ln(G, 16, y - 12, hx, hy, 3); P.oval(G, hx, hy, 3, 3); P.oval(L, hx, hy - 1, 2, 1); if (f === 6) { P.R('#ffffff', hx - 3, hy - 1, 2, 2); P.R('#ffffff', hx + 1, hy - 1, 2, 2); P.R(DARK, hx - 2, hy, 1, 1); P.R(DARK, hx + 1, hy, 1, 1); P.R('#4a3a52', hx - 1, hy + 2, 2, 2); } else { P.R(DARK, hx + 1, hy - 1, 1, 1); P.R('#6a5a72', hx + 3, hy, 3, 2); P.R('#2a1a30', hx + 5, hy + 1, 1, 1); } });
    P.g.drawImage(edged(one, '#3a2440'), 0, 0); }); }
  /* a whole row of birds, one picture: 640 wide; n: how full (1 2 3) */
  function rowPic(k, pose, n) { var s = ROWS[k].s, h = Math.ceil(56 * s); return cache('row' + LOOK + k + pose + n, 640, h, function (P) { var step = 27 * s, i, m = Math.floor(640 / step); for (i = 0; i < m; i++) { var q = (i * 7 + k * 5) % 12; if (q >= [0, 3, 7, 12][n]) continue; var im = birdPic(s, pose, (i * 5 + k) % 3), x = Math.round(i * step + (q * 5) % 7 * s), y = (i % 3 - 1) * (s > 0.5 ? 1 : 0); P.g.drawImage(im, x - 14 * s, y); if (x + im.width - 14 * s > 640) P.g.drawImage(im, x - 14 * s - 640, y); } }); }

  /* ================================================================ THE LAKE ====================================================================
     Not a pond cut open, but the lake as he sees it: a mirror from the horizon to the foot of the picture. What is nearer slides past faster. The sky, the sun and the
     mirror go from violet to gold with the dances (day 0 .. 1). Picture dots: the horizon HZ, his line FL (where his feet are). ------------------------- */
  var HZ = 80, FL = 165, FLOOR = 16, ROWS = [{ y: 151, s: 0.82 }, { y: 134, s: 0.62 }, { y: 116, s: 0.44 }, { y: 101, s: 0.3 }], NEAR = 1.36, now = null;   /* now: the dance's own state (toy inagua-dance), the lake asks it for the light and the birds */
  var SKIES = [[[0, '#2c2160'], [0.45, '#5a3a86'], [0.72, '#b0568e'], [0.9, '#ee8291'], [1, '#ffbf9e']], [[0, '#4a4aa0'], [0.4, '#8a68b0'], [0.68, '#e27fa0'], [0.88, '#ffa694'], [1, '#ffdcae']], [[0, '#3f8fd6'], [0.42, '#8cc0e6'], [0.7, '#f4c0c0'], [0.88, '#ffc48c'], [1, '#ffdf94']]];
  var LAKES = [[[0, '#f7a898'], [0.1, '#e2798f'], [0.32, '#a45590'], [0.62, '#8a5590'], [1, '#6a4a86']], [[0, '#ffd2ac'], [0.1, '#f59a98'], [0.32, '#cc7ca8'], [0.62, '#b884ac'], [1, '#8f6c9c']], [[0, '#fff0c0'], [0.1, '#ffcfa4'], [0.32, '#e6b8c8'], [0.62, '#a8c8d8'], [1, '#78b0c8']]];
  function sheet(id, w, h, stops, tones) { return cache(id + w + 'x' + h, w, h, function (P) { P.fadeV(0, 0, w, h, stops, tones); }); }
  function blend(g, day, f) { var a = day * 2, i = Math.min(1, Math.floor(a)); g.globalAlpha = 1; f(i); if (a - i > 0.01) { g.globalAlpha = a - i; f(i + 1); g.globalAlpha = 1; } }
  /* clouds: long flat ones, lit from below */
  function clouds(st, paper) { var C = [['#6a4a92', '#d86a92', '#ffb0a0'], ['#b080b8', '#ff9aa0', '#ffe0b8'], ['#ffffff', '#ffe4d0', '#fffaf0']][st]; return cache('cl' + st + paper, 900, 170, function (P) { P.w = 900; var r = P.rnd(5), i, k; for (i = 0; i < 13; i++) { var x = r(900), y = 20 + r(130), w = (40 + r(90)) * (0.5 + y / 150), n = 3 + Math.floor(r(4)); for (k = 0; k < n; k++) { var ww = w * (1 - Math.abs(k - n * 0.6) / n) * (0.7 + r(0.5)), xx = x + r(-w * 0.2, w * 0.2) - ww / 2, c = k === n - 1 ? C[2] : k === n - 2 ? C[1] : P.mix(C[0], C[1], k / n), al = paper ? 0.75 : 0.9; [xx, xx - 900, xx + 900].forEach(function (q) { P.R(P.fade(c, al), q, y + k * 2, ww, 2); if (paper) P.R(P.fade(c, 0.3), q - 6, y + k * 2, ww + 12, 2); }); } } }); }
  function mist() { return cache('mist', 700, 22, function (P, w) { var g = P.g, r = P.rnd(12); for (var i = 0; i < 9; i++) { var x = 60 + r(w - 120), rx = 40 + r(50), q = g.createRadialGradient(0, 0, 0, 0, 0, 1); q.addColorStop(0, 'rgba(255,236,232,.75)'); q.addColorStop(1, 'rgba(255,236,232,0)'); g.save(); g.translate(x, 11); g.scale(rx, 9); g.fillStyle = q; g.fillRect(-1, -1, 2, 2); g.restore(); } }); }
  /* ---- THREE LAKES, three places. A: the mangrove lagoon, close and dark, the bird hide on its long legs. B: the salt pans, white edges and white cones of salt, a chequered floor.
     C: nothing at all but water and light, as far as anybody can see. How much of each is in the picture depends only on where he is (he crosses over behind the land). ---- */
  function zone(K) { var c = (K.camX + K.W / 2) / T, a = 1 - clamp((c - 103) / 18, 0, 1), z = clamp((c - 221) / 22, 0, 1); return [a, 1 - a - z, z]; }
  /* the lake lies flat: what is y dots down moves this fast; X: a place in the world, seen that far away */
  function far(y, hy, line) { return 0.09 + 0.91 * (y - hy) / (line - hy); }
  function upside(P, w, base, h, a, c) { var g = P.g; g.save(); g.beginPath(); g.rect(0, base, w, h); g.clip(); g.globalAlpha = a; g.translate(0, base * 2); g.scale(1, -1); c(); g.restore(); g.globalAlpha = 1; }
  function shoreOf(k, st) { return cache('sh' + k + st, 720, 92, function (P, w) {
    var B = 62, i, x, r, one = SEA.canvas(w, B, [mangroves, saltHills, nothing][k].bind(null, st)); upside(P, w, B, 30, 0.5, function () { P.g.scale(1, 0.62); P.g.translate(0, B * 0.613); P.g.drawImage(one, 0, 0); }); P.g.drawImage(one, 0, 0);
    r = P.rnd(9 + k); for (i = 0; i < [90, 150, 760][k]; i++) { x = k === 2 ? r(720) : [120, 330, 610][i % 3] + (r(1) + r(1) - 1) * 46; var d = Math.floor(r(6)); P.R(['#ff8aa0', '#ff6f8c', '#ffb0b8'][i % 3], mod(x, 720), B + d * 0.8, 1, d > 2 ? 2 : 1); if (d > 3) P.R('#ff8aa0', mod(x, 720) + 1, B + 1 + d * 0.8, 1, 1); }
    if (k < 2) for (i = 0; i < 70; i++) P.R(k ? 'rgba(255,250,246,.5)' : 'rgba(255,196,190,.32)', r(720), B + 1 + r(18), 6 + r(22), 1);
  }); }
  function mangroves(st, P) {
    var C = [['#7a5494', '#43356a', '#2e2450', '#d0708e'], ['#a884b0', '#5c4c80', '#43386a', '#ffb4a4'], ['#94bca4', '#4f8a76', '#3a6a60', '#e4f0b0']][st], r = P.rnd(33), i, x, h, B = 62;
    for (i = 0; i < 80; i++) { x = i * 9 + r(5); h = 12 + Math.sin(i / 80 * 6.283 * 4) * 4 + r(3); P.oval(C[0], x, B - h * 0.55, 8, h * 0.6); }
    for (i = 0; i < 90; i++) { x = i * 8 + r(4); var gap = Math.sin(i / 90 * 6.283 * 2 + 1.1) + Math.sin(i / 90 * 6.283 * 5) * 0.6; if (gap < -0.95) continue; h = 15 + (gap + 1) * 6 + r(5); P.R(C[2], x, B - 7, 1, 7); P.R(C[2], x + 3, B - 6, 1, 6); P.ln(C[2], x - 3, B, x + 2, B - 7, 1); P.oval(C[2], x, B - h * 0.55 + 1, 7 + r(3), h * 0.42); P.oval(C[1], x, B - h * 0.62, 6 + r(3), h * 0.38); P.R(C[3], x + 1, B - h * 0.98, 3, 1); P.R(C[3], x + 4, B - h * 0.9, 2, 1); P.R(P.lit(C[1], 0.18), x - 3, B - h * 0.8, 4, 1); }
    /* the hide, a light in its slit; and herons who have the best seats */
    [452].forEach(function (q) { x = q; [0, 7, 15, 22].forEach(function (d) { P.R('#3a2030', x + d, B - 22, 2, 22); }); P.ln('#3a2030', x, B - 4, x + 22, B - 18, 1); P.ln('#5a3a44', x + 24, B - 21, x + 34, B, 1); P.ln('#5a3a44', x + 27, B - 21, x + 37, B, 1); for (i = 0; i < 5; i++) P.R('#5a3a44', x + 25 + i * 2, B - 18 + i * 4, 4, 1); P.R('#3a2030', x - 3, B - 38, 30, 17); P.R(st > 1 ? '#a8705a' : '#7a4a52', x - 2, B - 37, 28, 15); for (i = 0; i < 6; i++) P.R('#5a3444', x + i * 5, B - 37, 1, 15); P.R('#ffd98a', x + 2, B - 33, 20, 4); P.R('#fff4c8', x + 6, B - 33, 7, 3); P.poly('#3a2030', [x - 7, B - 37, x + 12, B - 47, x + 31, B - 37]); P.poly(C[3], [x + 12, B - 46, x + 14, B - 46, x + 30, B - 38, x + 27, B - 38]); });
    [[96, 25], [104, 27], [214, 27], [330, 24], [610, 26]].forEach(function (q) { P.R('#fff4f0', q[0], B - q[1] - 3, 2, 4); P.R('#fff4f0', q[0] + 1, B - q[1] - 6, 1, 3); P.R('#fff4f0', q[0] + 2, B - q[1] - 6, 2, 1); });
  }
  function saltHills(st, P) {
    var C = [['#f6bcc6', '#9a74ac', '#ffe6e2', '#c790b4'], ['#ffeae2', '#c896bc', '#ffffff', '#ecc0cc'], ['#ffffff', '#c4d2e8', '#ffffff', '#e8eef6']][st], B = 62, i, k;
    [[20, 44, 15], [92, 78, 33], [176, 60, 22], [268, 96, 42], [360, 60, 20], [452, 88, 36], [530, 50, 17], [616, 90, 39], [694, 46, 16]].forEach(function (q, n) {
      var x = q[0], w = q[1] / 2, h = q[2], t = 3 + n % 3 * 2; P.poly(C[1], [x - w, B, x - t, B - h, x + t, B - h, x + w, B]); P.poly(C[0], [x - t + 2, B - h, x + t, B - h, x + w, B, x + w * 0.1, B, x + 1, B - h * 0.45]); P.poly(C[3], [x - w * 0.42, B, x - t + 1, B - h, x - t + 3, B - h, x + w * 0.1, B]); P.R(C[2], x - t, B - h, t * 2, 1);
      for (k = 1; k < h / 9; k++) { var y = B - h + k * 9, e = t + (w - t) * (k * 9) / h; P.R(P.fade(C[1], 0.45), x + 2, y, e - 4, 1); } });
    P.R(C[1], 0, B - 2, 720, 2); P.R(C[2], 0, B - 3, 720, 1); for (i = 0; i < 40; i++) P.R('#6a4468', i * 18 + 4, B - 6, 1, 5);
    /* the belt that carries the salt up, a shed with a round door */
    [[196, 1], [560, -1]].forEach(function (q) { var x = q[0], f = q[1]; P.ln('#5a3450', x, B - 3, x + f * 40, B - 36, 2); P.ln('#ffe6e2', x, B - 5, x + f * 40, B - 38, 1); P.R('#5a3450', x + f * 26, B - 25, 1, 23); P.R('#5a3450', x + f * 38, B - 35, 1, 33); P.R('#5a3450', x - f * 14 - 8, B - 13, 18, 12); P.R('#d8707a', x - f * 14 - 7, B - 12, 16, 10); P.poly('#fff0ea', [x - f * 14 - 10, B - 12, x - f * 14 + 1, B - 19, x - f * 14 + 12, B - 12]); P.R('#5a3450', x - f * 14 - 2, B - 9, 5, 7); });
  }
  function nothing(st, P) {
    var C = [['#a060a0', '#e8a0b0'], ['#c884ac', '#ffd8cc'], ['#8ab4a0', '#fffaf0']][st], B = 62, A = SEA.art, i;
    [[60, 90, 3], [300, 46, 2], [470, 120, 3], [676, 40, 2]].forEach(function (q) { for (i = 0; i < q[1]; i += 2) { var u = i / q[1] * 2 - 1; P.R(C[0], q[0] + i, B - q[2] * Math.sqrt(1 - u * u) - 1, 2, q[2] + 1); } P.R(C[1], q[0] + 4, B - 1, q[1] - 8, 1); }); [[84, 11], [92, 8], [520, 12], [530, 9], [537, 7]].forEach(function (q) { A.palm(P, q[0], B - 2, q[1], q[1] % 2 ? 2 : -2); }); if (st < 2) { P.g.globalCompositeOperation = 'source-atop'; P.R(P.fade(st ? '#a06a9c' : '#6a3f80', 0.72), 0, 0, 720, B - 3); P.g.globalCompositeOperation = 'source-over'; } P.R('rgba(255,250,236,.8)', 0, B - 1, 720, 1);
  }
  /* A: an island of mangroves on its many legs, in the middle of the water (n: which; s: how near) */
  function islet(n, s) { return cache('isl' + n + s, Math.ceil(150 * s), Math.ceil(104 * s), function (P, w) {
    var B = Math.round(74 * s), one = SEA.canvas(w, B, function (P) {
      var r = P.rnd(n * 9 + 4), i, X = 75 * s, W = [58, 42, 50][n] * s, H = [54, 44, 62][n] * s, c = '#3f4470', lw = s > 0.6 ? 2 : 1; for (i = 0; i < 15; i++) { var x = X + (i / 14 * 2 - 1) * W * 0.86, top = B - H * 0.42, u = (x - X) * 0.6 + X; P.ln('#2a1c3c', u, top, x - 2 * s, B - 9 * s, lw); P.ln('#2a1c3c', x - 2 * s, B - 9 * s, x + (x > X ? 3 : -3) * s, B, lw); if (i % 3 === 0) P.ln('#8a5474', u + 1, top, x - 1, B - 9 * s, 1); }
      for (i = 0; i < 34; i++) { var a = r(-1, 1), y = B - H * 0.42 - r(H * 0.5) * (1 - a * a * 0.8), q = (6 + r(6)) * s; P.oval(P.lit(c, -0.34), X + a * W, y + 2 * s, q + 1, q * 0.72); } for (i = 0; i < 34; i++) { a = r(-1, 1); y = B - H * 0.48 - r(H * 0.5) * (1 - a * a * 0.8); q = (5 + r(5)) * s; P.oval(P.mix(c, '#5f7a7c', r(0.7)), X + a * W * 0.96, y, q, q * 0.62); }
      for (i = 0; i < 46; i++) { a = r(-0.9, 0.95); y = B - H * 0.52 - (0.3 + r(0.7)) * H * 0.5 * (1 - a * a * 0.8); P.R(i % 4 ? '#8a7a98' : '#ff9a9a', X + a * W, y, (3 + r(3)) * s, 1); } });
    upside(P, w, B, Math.ceil(30 * s), 0.42, function () { P.g.drawImage(one, 0, 0); }); P.g.drawImage(one, 0, 0); for (var i = 0; i < 9; i++) P.R('rgba(255,214,206,.45)', (18 + i * 13) * s, B + (i % 3) * 3 * s, 9 * s, 1);
  }); }
  /* A, near: what the mangroves send up to breathe, and one very young one */
  function sprouts(n, s) { return cache('spr' + n + s, Math.ceil(84 * s), Math.ceil(58 * s), function (P, w) {
    var B = Math.round(36 * s), one = SEA.canvas(w, B, function (P) { var r = P.rnd(n * 5 + 2), i; for (i = 0; i < 9; i++) { var x = ([8, 13, 21, 26, 33, 47, 53, 66, 74][i] + r(3)) * s, h = (4 + r(4) + (i % 3 === 1 ? 6 : 0)) * s, W = Math.max(2, 2.4 * s); P.poly('#4a2c5c', [x - W, B, x - 1, B - h, x + 1, B - h, x + W, B]); P.R('#8a5c84', x, B - h + 1, 1, h - 1); P.R('#ffb8b4', x, B - h, 1, 2); } if (n < 2) { x = (30 + n * 22) * s; P.ln('#3a2450', x, B, x + 2 * s, B - 24 * s, 2); [[-1, 24], [1, 26], [-1, 30], [1, 32]].forEach(function (q) { P.oval('#2c3a50', x + 2 * s + q[0] * 6 * s, B - q[1] * s, 6 * s, 2.8 * s); P.oval('#4f7078', x + 2 * s + q[0] * 6 * s, B - (q[1] + 1) * s, 5 * s, 1.8 * s); P.R('#ffb0a8', x + 2 * s + q[0] * 6 * s, B - (q[1] + 2) * s, 3 * s, 1); }); } });
    upside(P, w, B, Math.ceil(20 * s), 0.35, function () { P.g.drawImage(one, 0, 0); }); P.g.drawImage(one, 0, 0);
  }); }
  /* B: a cone of salt that somebody raked together */
  function cone(s) { return cache('cone' + s, Math.ceil(46 * s), Math.ceil(42 * s), function (P) { var X = 23 * s, B = 28 * s, w = 20 * s, h = 25 * s; P.poly('rgba(120,70,130,.35)', [X - w, B, X + w, B, X + 2, B + 13 * s]); P.poly('#b88ab8', [X - w, B, X - 1, B - h, X + 1, B - h, X + w, B]); P.poly('#fff2ee', [X - 1, B - h, X + 1, B - h, X + w, B, X - w * 0.2, B, X + 2 * s, B - h * 0.5]); P.R('#ffffff', X - 1, B - h, 3, 1); P.R('#f0c8d0', X + 2 * s, B - h * 0.3, w * 0.5, 1); P.R('#ffffff', X - w - 1, B - 1, w * 2 + 2, 2); }); }
  /* the edge between two pans, lying across the picture: a low wall of white crust */
  function edge(s) { return cache('edge' + s, 480, 16, function (P, w) { var r = P.rnd(7), x; for (x = 0; x < w; x += 2) { var h = Math.round((1.5 + Math.sin(x / 11) * 0.5 + r(1.1)) * s); P.R('rgba(110,60,120,.30)', x, 8, 2, 2 + 2.6 * s); P.R('#dcb0cc', x, 8 - h * 0.4, 2, 1 + 1.4 * s); P.R(s > 1 ? '#fbe6e8' : '#fff4f0', x, 8 - h, 2, Math.max(1, h)); P.R('#ffffff', x, 8 - h, 2, 1); } for (x = 0; x < 12; x++) { var q = r(w - 14); P.oval('#fff8f4', q + 5, 8 - 1.4 * s, 3.4 * s, 1.7 * s); P.R('#e8c4d8', q + 3, 8, 4 * s, 1); } }); }
  var BAYS = ['rgba(255,132,160,.30)', 'rgba(255,246,244,.34)', 'rgba(140,222,226,.26)', 'rgba(255,190,176,.26)', 'rgba(255,246,244,.16)', 'rgba(214,120,190,.26)'];
  function pans(K, g, L, hy, line, al, cones) {   /* L: the heights of the edges, from far to near */
    var W = K.W, cam = K.camX, P = K.pen, i, j, x, mid = W / 2, SP = 330; g.save(); g.globalAlpha = al;
    for (i = 0; i < L.length - 1; i++) { var y0 = L[i], y1 = L[i + 1], p0 = far(y0, hy, line), p1 = far(y1, hy, line), sh = i * 127, at = function (j, p) { return mid + (j * SP + sh - cam - mid) * p; }, a = Math.floor((cam + mid - mid / p0 - sh) / SP) - 1, b = Math.ceil((cam + mid + mid / p0 - sh) / SP) + 1;
      for (j = a; j < b; j++) { var A0 = at(j, p0), A1 = at(j, p1), B0 = at(j + 1, p0), B1 = at(j + 1, p1); if (Math.max(B0, B1) < 0 || Math.min(A0, A1) > W) continue; g.fillStyle = BAYS[K.hash(j, i) % 6]; g.beginPath(); g.moveTo(A0, y0); g.lineTo(B0, y0); g.lineTo(B1, y1); g.lineTo(A1, y1); g.fill(); }
      for (j = a; j <= b; j++) { A0 = at(j, p0); A1 = at(j, p1); if (Math.max(A0, A1) < -20 || Math.min(A0, A1) > W + 20) continue; for (var y = Math.round(y0); y < y1; y += 2) { var f = (y - y0) / (y1 - y0), w = Math.max(1, 5 * (p0 + (p1 - p0) * f)); x = Math.round(A0 + (A1 - A0) * f); P.R('rgba(110,60,120,.26)', x - w / 2 - 1, y, w + 3, 2); P.R('#fff6f2', x - w / 2, y, w, 2); } } }
    for (i = 0; i < L.length; i++) { var s = [0.5, 0.5, 1, 1, 1, 2, 2, 3, 3][Math.min(8, Math.round(far(L[i], hy, line) * 5))], c = edge(s), p = far(L[i], hy, line); for (x = Math.round(-mod((cam + mid) * p - mid + i * 90, 480)); x < W; x += 480) g.drawImage(c, x, Math.round(L[i]) - 8);
      if (cones && cones[i]) { c = cone(cones[i]); var gapX = 118, n0 = Math.floor((cam + mid - mid / p) / gapX) - 1, n1 = Math.ceil((cam + mid + mid / p) / gapX) + 1; for (j = n0; j <= n1; j++) if (K.hash(j, i + 3) % 7 < 3) g.drawImage(c, Math.round(mid + (j * gapX - cam - mid) * p - c.width / 2), Math.round(L[i] - 27 * cones[i])); } }
    g.restore();
  }
  /* what lies in the lake further out than he is */
  function outThere(K, g, hy, line, Z) {
    var W = K.W, P = K.pen, cam = K.camX, mid = W / 2, k = (line - hy) / 85, i, j, x, y, p, c;
    if (Z[0] > 0.01) { g.globalAlpha = Z[0]; c = cache('dusk', 8, 40, function (P) { for (var q = 0; q < 40; q += 2) P.R('rgba(44,28,92,' + (0.42 * (1 - q / 40)).toFixed(3) + ')', 0, q, 8, 2); }); g.drawImage(c, 0, hy, W, 40);
      [[15, 0.42, 470, 0], [30, 0.62, 640, 260]].forEach(function (q, n) { y = hy + q[0] * k; p = far(y, hy, line); for (j = Math.floor((cam + mid - mid / p - q[3]) / q[2]) - 1; j <= Math.ceil((cam + mid + mid / p - q[3]) / q[2]) + 1; j++) { c = islet(mod(j + n, 3), q[1]); x = mid + (j * q[2] + q[3] + K.hash(j, n) % 120 - cam - mid) * p; if (x > -90 && x < W + 90) g.drawImage(c, Math.round(x - c.width / 2), Math.round(y - 74 * q[1])); } }); g.globalAlpha = 1; }
    if (Z[1] > 0.01) { g.globalAlpha = Z[1] * 0.16; P.R('#fff2f2', 0, hy, W, line + 2 - hy); g.globalAlpha = 1; pans(K, g, [hy + 5 * k, hy + 14 * k, hy + 28 * k, hy + 47 * k, hy + 66 * k], hy, line, Z[1], [0, 0.5, 0.72, 0, 0]); }
    if (Z[2] > 0.01) { for (i = 0; i < 7; i++) { y = hy + (9 + i * i * 1.9) * k; if (y > line) break; p = far(y, hy, line); g.globalAlpha = Z[2] * 0.5; c = ripple(i < 3 ? 0 : 1); for (x = Math.round(-mod((cam + mid) * p + i * 170, 640)); x < W; x += 640) g.drawImage(c, x, Math.round(y)); } g.globalAlpha = 1; }
  }
  /* C: long, long ripples of light, one behind the other to the end of the world */
  function ripple(n) { return cache('rip' + n, 640, 8, function (P, w) { for (var x = 0; x < w; x += 4) { var y = 3 + Math.sin(x / w * 6.283 * 2) * 1.6 + Math.sin(x / w * 6.283 * 5) * 0.8, a = 0.34 + 0.3 * Math.sin(x / w * 6.283 * 3); if (a > 0.12) { P.R('rgba(255,250,236,' + a.toFixed(2) + ')', x, y, 4, 1 + n); P.R('rgba(150,70,130,' + (a * 0.5).toFixed(2) + ')', x, y + 1 + n, 4, 1); } } }); }
  /* and nearer than he is, down to the picture's foot (a tall picture shows a lot of it) */
  function inFront(K, g, end, Z) {
    var W = K.W, P = K.pen, cam = K.camX, mid = W / 2, hy = FLOOR - 85, line = FLOOR, i, j, x, y, p, c;
    if (Z[0] > 0.01) { g.globalAlpha = Z[0]; [[50, 0.8, 190], [104, 1.1, 126], [172, 1.5, 104], [262, 2, 90], [372, 2.6, 80]].forEach(function (q, n) { y = FLOOR + q[0]; if (y - 40 > end) return; p = far(y, hy, line); for (j = Math.floor((cam + mid - mid / p) / q[2]) - 1; j <= Math.ceil((cam + mid + mid / p) / q[2]) + 1; j++) { c = sprouts(mod(j * 2 + n, 3), q[1]); x = mid + (j * q[2] + K.hash(j, n + 7) % 50 - cam - mid) * p; if (x > -120 && x < W + 120) g.drawImage(c, Math.round(x - c.width / 2), Math.round(y - 36 * q[1])); } }); g.globalAlpha = 1; }
    if (Z[1] > 0.01) { g.globalAlpha = Z[1] * 0.16; P.R('#fff2f2', 0, FLOOR, W, end - FLOOR); g.globalAlpha = 1; var L = [FLOOR + 34, FLOOR + 80, FLOOR + 146, FLOOR + 236, FLOOR + 356, FLOOR + 500]; while (L.length > 2 && L[L.length - 2] > end) L.pop(); if (L[0] < end) pans(K, g, L, hy, line, Z[1], null); }
    if (Z[2] > 0.01) { for (i = 0; i < 9; i++) { y = FLOOR + 14 + i * 13 + i * i * 3.4; if (y > end) break; p = far(y, hy, line); g.globalAlpha = Z[2] * 0.42; c = ripple(1); for (x = Math.round(-mod((cam + mid) * p + i * 210, 640)); x < W; x += 640) g.drawImage(c, x, Math.round(y), 640, 8 + i); } g.globalAlpha = 1;
      for (i = 0; i < 6; i++) { y = FLOOR + 30 + i * 37; if (y > end) break; p = far(y, hy, line); x = mod(i * 197 + 60 - (cam + mid) * p + K.t * 0.05, W + 120) - 60; feather(P, x, y + Math.sin(K.t / 40 + i) * 1.5, 1 + i * 0.16, i); } }
  }
  function feather(P, x, y, s, n) { var f = n % 2 ? 1 : -1; P.R('rgba(90,40,100,.25)', x - 8 * s, y + 3 * s, 17 * s, 1); P.poly('#ff8aa0', [x - 9 * s * f, y, x - 2 * s * f, y - 4 * s, x + 7 * s * f, y - 5 * s, x + 9 * s * f, y - 2 * s, x + 2 * s * f, y + 2 * s]); P.poly('#ffc4cc', [x - 7 * s * f, y, x - 1 * s * f, y - 3 * s, x + 6 * s * f, y - 4 * s, x + 1 * s * f, y - 1 * s]); P.ln('#fff0ee', x - 12 * s * f, y + 1, x + 6 * s * f, y - 3 * s, 1); }
  /* over the lagoon it is still night: a thin moon, some stars, and all of it once more in the water */
  function stars(K, g, al, t, hy) { var P = K.pen, i, W = K.W, tall = K.H > 400 ? 160 : 0, n = 26 + Math.round(tall / 4), my = hy - 36 - Math.round(tall * 0.62); g.globalAlpha = al; for (i = 0; i < n; i++) { var h = K.hash(i, 6), x = h * 13 % W, y = hy - 20 - (h % 97) * (0.8 + tall / 110), on = (t + h) % 170 < 150; P.R(on ? '#fff4e4' : '#d8a8d0', x, y, 1, 1); if (i % 5 === 0 && on) { P.R('rgba(255,244,228,.5)', x - 1, y, 3, 1); P.R('rgba(255,244,228,.5)', x, y - 1, 1, 3); } } var mx = Math.round(W * (tall ? 0.4 : 0.16)); P.glow('#ffe8d8', mx, my, 26, 0.35); g.drawImage(cache('moon', 18, 18, function (P) { P.disc('#fff6e6', 9, 9, 8); P.g.globalCompositeOperation = 'destination-out'; P.disc('#000000', 5, 7, 8); }), mx - 9, my - 9); g.globalAlpha = 1; }
  /* stripes of light on the mirror: a strip of short lines, longer and thicker near him */
  function glints(k, near) { return cache('gl' + k + near, 480, near ? 40 : 14, function (P, w, h) { var r = P.rnd(k * 31 + near), n = near ? 34 : 40, i; for (i = 0; i < n; i++) { var q = near ? 1 + k * 0.5 : 0.3 + k * 0.16, x = r(w), l = (8 + r(26)) * q, y = r(h); P.R(r() < 0.6 ? 'rgba(255,244,236,' + (near ? 0.2 : 0.34) + ')' : 'rgba(70,30,90,.16)', x, y, l, near && r() < 0.4 ? 2 : 1); if (x + l > w) P.R('rgba(255,244,236,.2)', x - w, y, l, 1); } }); }
  /* the floor of the lake near him, through a hand of clear water: salt crust, tiny pink shrimps, shells, the prints of big flat feet */
  function bottom(k) { return cache('bo' + k, 560, 56, function (P, w, h) { var r = P.rnd(k * 17 + 3), i, x, y, s = 1 + k * 0.28; for (i = 0; i < 26; i++) { x = r(w); y = r(h); var l = (12 + r(22)) * s; P.R('rgba(255,236,228,.13)', x, y, l, 2 + k); P.R('rgba(60,30,80,.10)', x + 3, y + 2 + k, l * 0.8, 1); } for (i = 0; i < 9; i++) { x = i * w / 9 + r(20); y = 8 + r(h - 16); var a = i % 2 ? 4 : -4; P.R('rgba(70,36,86,.28)', x, y + a, 2 * s, 5 * s); P.R('rgba(70,36,86,.28)', x + 3 * s, y + a - 2, 2 * s, 7 * s); P.R('rgba(70,36,86,.28)', x + 6 * s, y + a, 2 * s, 5 * s); P.R('rgba(70,36,86,.28)', x + 1 * s, y + a + 4 * s, 6 * s, 2 * s); } for (i = 0; i < 16; i++) { x = r(w); y = r(h); P.R('#ff9aa0', x, y, 3, 1); P.R('#ffc8c0', x + 1, y - 1, 1, 1); } for (i = 0; i < 5; i++) { x = r(w); y = 4 + r(h - 8); P.oval('#e8c8cc', x, y, 3 * s, 2 * s); P.oval('#fff0ea', x, y - 1, 2 * s, 1); } }); }

  /* ---- FIVE SMALL SHORE BIRDS. They run where he runs, stop when he stops, hop when he hops: the whole level in one square metre, before anybody has said a word ---- */
  var PIPER = ['........kkk....', '.......kbbbk...', 'kk..kkkkbbkwkkk', 'kbkkbbbbbbwwk..', '.kbbdbbdbbwwk..', '..kbbbbbwwwwk..', '...kwwwwwwwk...', '....kkkkkkk....'], LEGS = [['.....k..k......', '.....k..k......', '.....kk.kk.....'], ['....k....k.....', '...k......k....', '...kk.....kk...'], ['......kk.......', '......kk.......', '......kkk......']];
  function piper(leg, f) { return cache('pip' + leg + f, 15, 11, function (P) { PIPER.concat(LEGS[leg]).forEach(function (row, y) { for (var x = 0; x < 15; x++) { var c = { k: '#2a1f3a', b: '#d8b494', d: '#98705c', w: '#fff6ee' }[row[x]]; if (c) P.R(c, f > 0 ? x : 14 - x, y, 1, 1); } }); }); }
  SEA.toy('inagua-pipers', {
    build: function (d, base) { var o = { x0: (base + d.at[0]) * T + 10, x1: (base + d.at[1] + 1) * T - 10, b: [], air: false, n: 0, bow: 0 }, i; o.y = 0; o.c = o.x0 + 38; for (i = 0; i < 5; i++) o.b.push({ x: o.c + (i - 2) * 13, f: -1, h: 0, v: 0, w: -1 }); return o; },
    tick: function (o, K) {
      if (!K.seen(o.x0, o.x1 - o.x0)) return; var P = K.P, x = K.cx(), side = x < o.c ? 1 : -1, d = Math.abs(x - o.c), i, up = !P.onGround && P.vy < -1; if (!o.g) { o.g = 1; o.y = (K.S.def.heights[Math.round(o.x0 / T)] || 0); }
      var go = 0; if (d < 66 && Math.abs(P.vx) > 0.2 && P.vx * side > 0) go = side * Math.min(2.6, Math.abs(P.vx) + 0.6); else if (d < 34) go = side * 1.4;
      if (go && (o.c + go < o.x0 + 26 || o.c + go > o.x1 - 26)) { go = 0; if (d < 30) { o.c = side > 0 ? Math.max(o.x0 + 26, o.c - 78) : Math.min(o.x1 - 26, o.c + 78); o.b.forEach(function (b, n) { b.w = 2 + n * 3; b.big = true; }); K.tone(1900, 0.06, { type: 'sine', vol: 0.03 }); K.tone(2300, 0.06, { type: 'sine', vol: 0.03, at: 0.08 }); } } o.c += go;
      if (up && !o.air && d < 130) { o.b.forEach(function (b, n) { if (b.h === 0) { b.w = 5 + n * 4; b.big = false; } }); if (++o.n < 3) K.candles(1, o.c, o.y - 16); [0, 1, 2, 3, 4].forEach(function (n) { K.tone(1500 + n * 140, 0.05, { type: 'sine', vol: 0.03, at: 0.09 + n * 0.066 }); }); } o.air = !P.onGround;
      o.bow = K.q.hy > 0 && P.onGround && d < 130 ? Math.min(1, o.bow + 0.12) : Math.max(0, o.bow - 0.12);
      for (i = 0; i < 5; i++) { var b = o.b[i], tx = o.c + (i - 2) * 13, v = clamp(tx - b.x, -3, 3); if (Math.abs(v) < 0.6) { b.x = tx; b.run = 0; b.f = x > b.x ? 1 : -1; } else { b.x += v * (b.h > 0 ? 1 : 0.9); b.run = (b.run || 0) + 1; b.f = v > 0 ? 1 : -1; } if (b.w >= 0 && --b.w < 0) { b.v = b.big ? 3.7 : 2.7; b.h = 0.1; } if (b.h > 0) { b.h += b.v; b.v -= 0.24; if (b.h <= 0) { b.h = 0; b.v = 0; } } }
    },
    mid: function (o, K) { if (!K.seen(o.x0, o.x1 - o.x0)) return; var g = K.ctx, P = K.pen, t = K.t; o.b.forEach(function (b, n) { var X = K.X(b.x), leg = b.h > 0 ? 2 : b.run ? 1 - (t + n >> 2) % 2 : 0, y = Math.round(o.y - b.h - 11 + o.bow * 2 + (!b.run && (t + n * 41) % 160 < 14 ? 2 : 0)); P.R('rgba(20,16,50,.25)', X - 5, o.y - 1, 11, 2); g.drawImage(piper(leg, b.f), X - 7, y); }); },
    state: function (o) { return { n: o.n, x: Math.round(o.c) }; }
  });

  /* everything that is still to come is painted ahead, one piece for each picture: so no lake begins with a hitch */
  function ahead(o, K) {
    var J = o.jobs, as = K.paper ? 1 : 0, f = function (n) { J.push(n); }; if (!J || o.jobsAs !== as) {
      J = o.jobs = []; o.jobsAs = as; [0, 1, 2].forEach(function (n) { f(function () { islet(n, 0.42); islet(n, 0.62); }); });
      [[1, 0], [1, 1], [2, 1], [2, 2]].forEach(function (q) { f(function () { shoreOf(q[0], q[1]); }); }); [0.5, 1, 2, 3].forEach(function (n) { f(function () { edge(n); }); }); f(function () { cone(0.5); cone(0.72); ripple(0); ripple(1); });
      f(function () { sheet('lk1' + K.paper, K.W, 260, LAKES[1], as ? 60 : 22); }); f(function () { sheet('lk2' + K.paper, K.W, 260, LAKES[2], as ? 60 : 22); }); f(function () { sheet('sky2' + K.paper, K.W, 380, SKIES[2], as ? 60 : 22); }); f(function () { clouds(2, K.paper); });
      for (var i = 0; i < 24; i++) f(bankAndFoam.bind(null, i));
      ['stand', 'bob', 'stepB', 'stepA', 'flagR', 'flagL', 'bow', 'salute', 'one', 'stare'].forEach(function (p) { [[0, 1], [0, 2], [1, 1], [0, 3], [1, 3], [2, 3], [3, 3], [1, 2], [2, 1], [2, 2]].forEach(function (q) { f(function () { rowPic(q[0], p, q[1]); }); }); [1, 0.9, NEAR].forEach(function (z) { f(function () { for (var h = 0; h < 4; h++) birdPic(z, p, h); }); }); });
    }
    if (J.length) J.shift()();
  }
  SEA.toy('inagua-lake', {
    /* here the dance is the tune: the tune of the world is silent (the data names no song; the sea says it when the level is opened) */
    build: function (d, base, K) { if (K.S.def) K.S.def.song = 'flamingo march'; return { lakes: d.lakes.map(function (q) { return [q[0] * T, (q[1] + 1) * T]; }), day: 0 }; },
    tick: function (o, K) { var want = now ? now.day : 0; o.day += clamp(want - o.day, -0.004, 0.004); },
    /* in a lake the picture stands still at one height, so the horizon stays where it is */
    cam: function (o, K) { var P = K.P, x = K.cx(), f = P.y + P.h; if (x > 93 * T && x < 123 * T && f > 26) return -88; if (o.lakes.some(function (q) { return x > q[0] - 40 && x < q[1] + 40; })) return FLOOR - FL + (now && now.lift ? now.lift : 0); return null; },
    back: function (o, K) {
      var g = K.ctx, W = K.W, H = K.H, P = K.pen, cy = K.camY, line = FLOOR - cy, t = K.t, day = o.day, paper = K.paper, hz = Math.round(HZ + (line - FL) * 0.55), cam = K.camX, tn = paper ? 60 : 22, i, x, w; LOOK = paper ? 1 : 0; if (K.t > 20) ahead(o, K);
      g.save(); g.translate(0, cy);   /* (from here on: dots of the picture) */
      g.beginPath(); g.rect(0, -300, W, 300 + Math.max(0, line + 1)); g.clip();
      blend(g, day, function (n) { g.drawImage(sheet('sky' + n + paper, W, 380, SKIES[n], tn), 0, hz - 380); });
      /* the sun: a glow that grows, then the disc itself */
      var up = now ? now.sun : 0, sx = Math.round(W * 0.62), sy = hz + 22 - up * 62; P.glow(day > 0.6 ? '#ffe6a0' : '#ff9a80', sx, hz, 150 + day * 60, 0.35 + day * 0.12 - up * 0.12, 70 + up * 40); if (up > 0) { g.save(); g.beginPath(); g.rect(0, -300, W, 300 + hz); g.clip(); P.glow('#ffdf90', sx, sy, 64, 0.5); P.disc('#ffe27a', sx, sy, 21); P.disc('#fff2b4', sx, sy, 20); P.disc('#fffdf0', sx, sy, 18); g.restore(); if (!K.lite) { g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 9; i++) { var a = -Math.PI + (i + 0.5 + Math.sin(t / 240) * 0.3) / 9 * Math.PI; g.globalAlpha = 0.06 * up; g.fillStyle = '#ffe8a0'; g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + Math.cos(a - 0.07) * 500, sy + Math.sin(a - 0.07) * 500); g.lineTo(sx + Math.cos(a + 0.07) * 500, sy + Math.sin(a + 0.07) * 500); g.fill(); } g.restore(); } }
      blend(g, day, function (n) { var c = clouds(n, paper); for (x = -mod(cam * 0.05 + t * 0.02, 900); x < W; x += 900) g.drawImage(c, Math.round(x), hz - 176); });
      /* the mirror */
      var hh = Math.max(1, line + 2 - hz); blend(g, day, function (n) { g.drawImage(sheet('lk' + n + paper, W, 260, LAKES[n], tn), 0, 0, W, hh, 0, hz, W, hh); });
      if (paper && !K.lite) { g.save(); g.beginPath(); g.rect(0, hz, W, hh); g.clip(); g.translate(0, hz * 2 + 6); g.scale(1, -0.85); blend(g, day, function (n) { g.globalAlpha *= 0.42; var c = clouds(n, paper); for (x = -mod(cam * 0.05 + t * 0.02, 900); x < W; x += 900) g.drawImage(c, Math.round(x), hz * 1.176 - 170); }); g.restore(); }
      if (up > 0) { P.glow('#ffe8a8', sx, hz + 4, 90, 0.3 * up, 26); }
      var Z = zone(K); if (Z[0] > 0 && day < 0.7) stars(K, g, Z[0] * (1 - day / 0.7), t, hz);
      Z.forEach(function (a, k) { if (a > 0.01) blend(g, day, function (n) { g.globalAlpha *= a; var c = shoreOf(k, n); for (x = -mod(cam * 0.09, 720); x < W; x += 720) g.drawImage(c, Math.round(x), hz - 62); }); }); outThere(K, g, hz, line, Z);
      for (i = 0; i < 5; i++) { var p = 0.1 + i * 0.17, y = Math.round(hz + 4 + p * (FL - HZ) + Math.sin(t / 50 + i) * 0.8), c = glints(i, 0), off = Math.round(-mod(cam * p + Math.sin(t / 40 + i * 2) * 3, 480)); for (x = off; x < W; x += 480) g.drawImage(c, x, y); }
      if (paper) for (i = 0; i < 3; i++) { var mi = mist(); g.globalAlpha = (0.5 - i * 0.1) * (1 - up * 0.6); for (x = Math.round(-mod(cam * (0.12 + i * 0.12) + t * (0.05 + i * 0.03) + i * 260, 700)); x < W; x += 700) g.drawImage(mi, x, hz - 7 + i * 9); } g.globalAlpha = 1;
      /* the light's own road on the water */
      if (!K.lite) for (i = 0; i < 26; i++) { var f = i / 26, yy = hz + 3 + f * f * (line - hz), ph = Math.sin(t / 9 + i * 2.4); w = (3 + f * 26) * (0.7 + 0.5 * ph); if (ph > -0.5) { g.globalAlpha = (0.16 + day * 0.4) * (1 - f * 0.55); P.R(day > 0.6 ? '#fff4c0' : '#ffb8a4', sx - w / 2 + Math.sin(t / 23 + i) * f * 9, yy, w, f > 0.5 ? 2 : 1); } } g.globalAlpha = 1;
      if (now) now.rows(K, g, hz, line);
      g.restore();
    },
    /* the mirror goes on in front of the land too: every shore of this level is a bank of sand in the lake. Only at the creek the bank comes right down to the picture's foot */
    mid: function (o, K) {
      var g = K.ctx, W = K.W, P = K.pen, t = K.t, cam = K.camX, top = FLOOR, end = K.camY + K.H + 4, day = o.day, paper = K.paper, i, x, low = 1e9, tn = paper ? 60 : 22, stp = K.lite ? 8 : 4;
      if (end < top) return; g.save(); g.beginPath(); g.moveTo(-8, end); for (x = -8; x <= W + 8; x += stp) { var e = EDGE(x + cam); low = Math.min(low, e); g.lineTo(x, e); g.lineTo(x + stp, e); } g.lineTo(W + 8, end); g.closePath(); if (low >= end) { g.restore(); return; } g.clip();
      blend(g, day, function (n) { g.drawImage(sheet('lk' + n + paper, W, 260, LAKES[n], tn), 0, FL - HZ, W, 260 - FL + HZ, 0, top, W, 260 - FL + HZ); }); if (end > top + 175) P.R(day < 0.5 ? K.mix(LAKES[0][4][1], LAKES[1][4][1], day * 2) : K.mix(LAKES[1][4][1], LAKES[2][4][1], day * 2 - 1), 0, top + 175, W, end - top - 175);
      for (i = 0; i < 5; i++) { var p = 1.1 + i * 0.3, y = top + 8 + i * i * 7 + i * 13, off = Math.round(-mod(cam * p + (i * 90), 560)), c = bottom(i); g.globalAlpha = 0.4 + i * 0.13; for (x = off; x < W; x += 560) g.drawImage(c, x, y); g.globalAlpha = 1; c = glints(i + 1, 1); off = Math.round(-mod(cam * p + Math.sin(t / 44 + i) * 5, 480)); for (x = off; x < W; x += 480) g.drawImage(c, x, Math.round(y - 4 + Math.sin(t / 38 + i * 1.7) * 1.4)); }
      if (end > top + 230) for (i = 0; i < 6; i++) { y = top + 226 + i * 44; if (y > end) break; c = bottom(4); g.globalAlpha = 0.7; for (x = Math.round(-mod(cam * (2.3 + i * 0.2) + i * 200, 560)); x < W; x += 560) g.drawImage(c, x, y); } g.globalAlpha = 1; inFront(K, g, end, zone(K)); g.restore();
      for (i = Math.floor(cam / 256); i <= (cam + W) / 256; i++) { c = bank(i); if (!c) continue; x = i * 256 - cam; g.drawImage(c, x, top); g.globalAlpha = 0.65 + Math.sin(t / 46 + i) * 0.25; g.drawImage(foam(i), x + Math.round(Math.sin(t / 46) * 1.6), top + Math.round(Math.sin(t / 61) * 1.2)); g.globalAlpha = 1; }
    }
  });
  /* where the water begins in front of him, at a column: 16 is his own line (he stands in it), more is a bank of sand */
  var LINE = [[-40, 46], [30, 44], [34, 34], [37.5, 16], [84.5, 16], [87, 40], [89, 96], [91, 700], [126, 700], [128.5, 96], [131, 52], [138, 44], [142, 34], [145.5, 16], [202.5, 16], [206, 38], [212, 48], [240, 48], [248, 38], [254.5, 16], [335.5, 16], [339, 38], [346, 46], [420, 46]];
  function EDGE(px) { var c = px / T, i = 0; while (i < LINE.length - 2 && c > LINE[i + 1][0]) i++; var a = LINE[i], b = LINE[i + 1], f = clamp((c - a[0]) / (b[0] - a[0]), 0, 1); f = f * f * (3 - 2 * f); var y = a[1] + (b[1] - a[1]) * f; return y <= 16.5 ? 16 : y + Math.min(1, (y - 16) / 24) * (Math.sin(px / 37) * 3 + Math.sin(px / 13) * 1.4); }
  function strata(P, x, wx, y0, y1) { for (var ty = Math.floor(y0 / 16); ty * 16 < y1; ty++) { var q = ty * 16 + Math.round(7 + Math.sin((wx - wx % 4) / 30 + ty * 1.9) * 5); if (q > y0 && q < y1 - 3) { P.R(P.lit(EARTH(P, ty * 16 + 7), 0.16), x, q, 2, 1); P.R(P.lit(EARTH(P, ty * 16 + 7), -0.09), x, q + 1, 2, 2); } } }
  function tall(i) { var m = 0, x; for (x = 0; x <= 256; x += 8) { var e = EDGE(i * 256 + x); if (e < 600) m = Math.max(m, e); } return m <= 16 ? 0 : Math.min(460, Math.ceil(m) + 40); }
  function bank(i) { var h = tall(i); if (!h) return null; return cache('bank' + i, 256, h, function (P) { var x, y; P.g.translate(0, -FLOOR); for (x = 0; x < 256; x += 2) { var wx = i * 256 + x, e = Math.round(EDGE(wx)), e2 = Math.round(EDGE(wx + 2)), dn = Math.max(e, e2), hid = wx < 86 * T || wx > 130 * T; if (e <= 16 && e2 <= 16) continue; if (hid && !(wx < 35 * T) && (wx < 87 * T || wx > 143 * T)) { for (y = FLOOR; y < Math.min(e, 460); y += 4) P.R(EARTH(P, y), x, y, 2, Math.min(4, e - y)); strata(P, x, wx, FLOOR, e); } var st = Math.min(e, e2), len = Math.max(3, dn - st); P.R('#c98a98', x, st - 4, 2, len + 2); P.R('#fff0ea', x, st - 6, 2, 1); P.R('rgba(250,205,190,.34)', x, dn, 2, 7); P.R('rgba(250,205,190,.18)', x, dn + 7, 2, 9); P.R('rgba(60,24,80,.22)', x, dn, 2, 2); } }); }
  function bankAndFoam(i) { if (bank(i)) foam(i); }
  function foam(i) { return cache('foam' + i, 256, tall(i) || 1, function (P) { P.g.translate(0, -FLOOR); for (var x = 0; x < 256; x += 2) { var e = Math.round(EDGE(i * 256 + x)), e2 = Math.round(EDGE(i * 256 + x + 2)); if (e <= 17) continue; P.R('rgba(255,250,246,.9)', x, Math.min(e, e2), 2, Math.max(1, Math.abs(e2 - e))); if ((x >> 3) % 3 === 0) P.R('rgba(255,250,246,.5)', x, e + 4, 2, 1); } }); }
  /* the ground of Inagua at a depth of y dots: rosy sand, further down violet */
  function EARTH(P, y) { var st = [[0, '#f4c6ba'], [40, '#e2a29e'], [110, '#b87790'], [240, '#7a5080'], [500, '#4a3468']], i = 0; while (i < st.length - 2 && y > st[i + 1][0]) i++; return P.mix(st[i][1], st[i + 1][1], clamp(Math.floor((y - st[i][0]) / (st[i + 1][0] - st[i][0]) * 8) / 8, 0, 1)); }

  /* ================================================================ THE DANCES ===================================================================
     Everything counts whole frames: a beat is bf frames, a move belongs to the nearest beat, the picture (birds, shrimp, rings on the water) and the sound start in the
     same frame. So it plays with the sound off too. R step, U head up, D bow, J wings (JUMP), K one leg (KICK, only when he leads). ------------------- */
  var STEP = 20, DUR = { R: 15, U: 32, D: 27, J: 32, K: 80 };
  var DANCE = [
    { k: 'copy', bf: 40, n: 4, need: 3, list: ['RRRR', 'RDRD', 'RURU', 'DURJ'], count: [4, 7, 10, 12], day: [0, 0.2] },
    { k: 'wave', bf: 37, need: 0.6, list: ['U.D.R.J', 'RR.U.D.J', 'DU.RR.J', 'JR.JD.UJ'], count: [24, 36, 48, 60], day: [0.2, 0.42] },
    { k: 'lead', bf: 37, list: [''], count: [400], day: [0.42, 0.58] },
    { k: 'sun', bf: 36, need: 0.5, list: ['UD', 'RJ', 'DJ', 'RU', 'RRRJ'], count: [400, 400, 400, 400, 400], day: [0.58, 0.72] }
  ];
  /* the flock near him: how far from him in dances 1 and 4 / 3, and in the wave (a seat is 36 dots) ; up: a little further away */
  var SEATS = [[62, 5, 0, 3], [-34, -1, 0, 0], [-62, -2, 0, 1], [98, 1, 0, 2], [-92, -3, 0, 0], [130, 2, 0, 1], [-48, -1.5, 9, 2], [-122, -4, 0, 1], [82, 3, 9, 0], [162, 4, 0, 2], [-78, -2.5, 9, 1], [116, -3.5, 9, 0]];
  var LOOKS = /* WARDEN GRACE says */ ['That is The Look. I got it every day for a year.', 'They are not angry. They are just very, very surprised.', 'Do not worry. They forget everything. It is a small head.'];
  var hz = function (n) { return 440 * Math.pow(2, (n - 69) / 12); }, NOTE = { R: 65, U: 72, D: 60, J: 69, K: 53 }, CHORD = [[53, 57, 60], [58, 62, 65], [60, 64, 67], [53, 57, 60]];

  SEA.toy('inagua-dance', {
    build: function (d, base, K) {
      var o = { start: d.start, di: 0, D: null, flock: 1, show: 1, shown: 1, day: 0, sun: 0, rise: 0, lift: 0, row: [0, 0, 0, 0], rn: [1, 1, 1, 1], ra: [null, null, null, null], nr: 0, stare: 0, km: null, px: 0, was: {}, looks: 0, pops: 0, tries: 0, idle: 0, sock: d.sock * T, mop: false, chair: [d.chair[0] * T + 8, d.chair[1] * T + 8], wake: 0, home: d.home * T, q: [], amb: 0, stat: { good: 0, wrong: 0, again: 0, own: 0 }, own: false, late: 0, rings: [], lakes: [[35, 86], [143, 204], [252, 337]] };
      o.birds = SEATS.map(function (s, i) { return { i: i, dx: s[0], seat: s[1], up: s[2], hue: s[3], x: 0, tx: 0, y: 0, a: null, f: 1, here: i === 0, fly: null, ph: K.hash(i, 5) % 600 }; });
      o.birds[0].x = o.birds[0].tx = d.start[0] * T + 70; o.ck = { x: d.chick * T + 8, y: 0, s: 'wait', t: 0, f: 1, h: [], a: null }; o.rows = function (K, g, hy, line) { drawRows(o, K, g, hy, line); };
      now = o; return o;
    },
    move: function (o, K, left, right) {
      var I = K.input, q = K.q, press = null, jump = I.jumpBuf > 0, upKey = q.hy < 0;
      if (jump && I.upJ && upKey) { press = 'U'; } else if (jump) press = 'J'; else if (right && !o.was.r) press = 'R'; else if (q.hy > 0 && !o.was.d) press = 'D'; else if (upKey && !o.was.u) press = 'U'; else if (I.fireBuf > 0) press = 'K';
      if (upKey && o.was.u && press === 'U') press = null; o.was = { r: right, d: q.hy > 0, u: upKey }; o.held = right; o.press = press;
      if (!o.D) return false; I.jumpBuf = 0; I.fireBuf = 0; var v = clamp((o.px - K.P.x) * 0.25, -2.6, 2.6); K.P.vx = Math.abs(v) > 0.4 ? v : 0; K.P.vy = 0; return true;
    },
    tick: function (o, K) {
      now = o; var P = K.P; if (P.dead) return; if (o.D) { K.signs(); P.x = clamp(o.px, P.x - 2.6, P.x + 2.6); P.vx = Math.abs(o.px - P.x) > 0.6 ? 1.2 : 0; P.y = FLOOR - P.h; P.vy = 0; P.onGround = true; P.face = 1; }
      if (!o.mop && K.cx() > o.sock) { o.mop = true; K.snd.boing(); K.sparks(o.sock, -20, 12, '#ff9ab0'); K.toast('<b>A SOCK ON A MOP!</b> Now you are a flamingo. Nearly.', 2600); }
      if (o.wake > 0) o.wake--; else if (P.kickT > 0 && Math.abs(K.cx() - o.chair[0]) < 46) { o.wake = 70; honk(K, 0.05, 57); }
      if (o.stare > 0) o.stare--; if (o.km && ++o.km.t > DUR[o.km.m]) o.km = null;
      if (!o.D && o.press && o.press !== 'R' && o.mop && inLake(o, K.cx()) && P.onGround) o.km = { m: o.press, t: 0 };
      if (!o.D && o.press === 'J' && o.di > 0 && !o.rise) o.q.push([14, 'all', 'J']);   /* between the dances: he jumps, and the flock in the lake does too */
      if (!o.D && o.press === 'D' && o.di > 0 && !o.rise && P.onGround) o.q.push([14, 'all', 'D']);
      if (!o.D && o.di < DANCE.length && P.onGround && K.cx() >= (o.di < 3 ? o.start[o.di] * T : 0) && inLake(o, K.cx())) begin(o, K); if (o.D) dance(o, K); else idle(o, K);
      o.q = o.q.filter(function (e) { if (--e[0] > 0) return true; doIt(o, e[1], e[2]); return false; });
      o.rings = o.rings.filter(function (e) { return ++e.t < 62; }); birds(o, K); chick(o, K); light(o, K); if (o.rise > 0) rising(o, K);
      P.s2bow = o.km && o.km.m === 'D' && P.onGround ? 8 : 0; if (o.D && o.km && o.km.m === 'J') P.y -= Math.round(Math.sin(Math.min(1, o.km.t / 22) * Math.PI) * 9);
    },
    back: function (o, K) { },
    mid: function (o, K) {
      var P = K.pen, t = K.t, i;
      if (K.seen(o.chair[0])) { seat(P, K.X(o.chair[0]), 0); bird(K, birdPic(1, o.wake > 0 ? 'stare' : 'sleep', 0), o.chair[0] + 3, -8 + (t % 120 < 60 ? 0 : 1), 1, false); if (o.wake <= 0 && t % 150 < 90) P.text('Z', K.X(o.chair[0]) + 14 + (t % 150) / 12, -46 - (t % 150) / 8, 'rgba(255,255,255,.8)', t % 150 > 50 ? 2 : 1); }
      if (K.seen(o.chair[1])) { seat(P, K.X(o.chair[1]), -16); }
      if (!o.mop && K.seen(o.sock)) puppet(K, K.X(o.sock), 0, 'lean', t);
      if (K.seen(o.home, 60)) { bird(K, birdPic(1, t % 400 < 60 ? 'flagR' : 'stand', 1), o.home - 36, 0, 1, false); bird(K, birdPic(1, t % 530 < 90 ? 'preen' : 'one', 2), o.home + 46, 0, -1, false); [[-24, 1], [-9, -1], [6, 1], [17, -1], [33, 1], [58, -1]].forEach(function (q, i) { var h = K.hash(i, 3), s = (t + h) % 260, g = K.ctx; g.save(); g.translate(K.X(o.home + q[0]), i % 3 === 1 ? -1 : 0); if (q[1] < 0) g.scale(-1, 1); g.drawImage(chickPic(s < 30 ? 1 + (s >> 3) % 2 : s < 60 ? 5 : s < 80 ? 4 : 0), -13, -26); g.restore(); }); }
      ringsOut(o, K); o.birds.slice().sort(function (a, b) { return b.up - a.up; }).forEach(function (b) { drawBird(o, K, b); }); if (o.ck.s !== 'gone') drawChick(o, K);
      if (o.D && !o.rise) ringOn(o, K);
      if (K.seen(96 * T, 200)) for (i = 0; i < 26; i++) { var f = (i / 26 + t / 900) % 1, x = (109 - f * 13) * T, y = 118 - f * 16 + Math.sin(f * 14 + i) * 9 + Math.sin(t / 24 + i * 3) * 2; P.R(i % 3 ? '#ff7a86' : '#ffb0a8', K.X(x), y, 3, 1); P.R('#ffd0c4', K.X(x) - 1, y - 1, 1, 1); }   /* shrimps: they know the way into the cave */
    },
    front: function (o, K) {
      var P = K.P, X = K.X(K.cx()), t = K.t; if (o.mop && !K.swim() && !P.dead && !(o.rise > 0 && !inLake(o, K.cx()))) puppet(K, X, P.y + P.h, o.km ? o.km.m : 'on', o.km ? o.km.t : o.D ? (o.D.f % o.D.bf < 8 ? 1 : 0) : 0);
      if (inLake(o, K.cx()) && !K.lite) { var g = K.ctx, m0 = g.getTransform(), sy = Math.round(m0.f + FLOOR - 44), sx = Math.round(m0.e + X - 16); if (sx > 0 && sy > 0 && sx + 32 < g.canvas.width) { g.save(); g.beginPath(); g.ellipse(X + 1, FLOOR + 14, 13, 17, 0, 0, 6.2832); g.clip(); g.globalAlpha = 0.34; g.translate(Math.round(Math.sin(t / 19)), FLOOR); g.scale(1, -0.74); g.drawImage(g.canvas, sx, sy, 32, 44, X - 16, -44, 32, 44); g.restore(); } }
      nearRow(o, K);
      if (inLake(o, K.cx()) && P.onGround) { var c = K.pen, m = Math.abs(P.vx) > 0.3 ? (t >> 2) % 3 : (t >> 4) % 3; c.R('rgba(255,240,236,.75)', X - 9 - m, FLOOR - 2, 6, 1); c.R('rgba(255,240,236,.75)', X + 4 + m, FLOOR - 2, 6, 1); c.R('rgba(120,60,120,.35)', X - 5, FLOOR - 1, 10, 2); if (m === 1 && Math.abs(P.vx) > 0.3 && t % 14 < 1) { K.sparks(K.cx(), FLOOR - 2, 2, '#ffe4e0'); K.noise(0.05, { filter: 'bandpass', freq: 900 + K.hash(t, 1) % 500, vol: 0.03 }); } }
    },
    over: function (o, K) { var g = K.ctx; g.save(); g.translate(0, K.camY); board(o, K); g.restore(); },
    again: function (o, K) { o.D = null; o.rings = []; o.q = []; o.stare = 0; o.km = null; if (o.di === 3 && !o.rise) o.di = 2; },
    state: function (o) { var D = o.D, w = D ? wanted(o) : null; return { di: o.di, on: D ? D.d.k : null, ph: D ? D.ph : null, want: w ? w[0] : null, inn: w ? w[1] : null, win: D ? D.win : 0, flock: o.flock, day: +o.day.toFixed(2), rise: o.rise, mop: o.mop, chick: o.ck.s, tries: o.tries, good: o.stat.good, wrong: o.stat.wrong, again: o.stat.again, own: o.own, ownSteps: o.stat.own, seq: D && (D.ph === 'ans' || D.hold) ? said(D) : null, hold: D ? D.hold || 0 : 0, teach: D ? D.teach : 0, i: D ? D.i : null, n: D ? D.n || 0 : 0 }; }
  });
  function inLake(o, x) { return o.lakes.some(function (q) { return x > q[0] * T + 6 && x < (q[1] + 1) * T - 6; }); }

  /* ---- the clock of a dance: phases, each some beats long ---- */
  function begin(o, K) {
    var d = DANCE[o.di], t = K.tough, soft = t.soft, bf = d.bf + (soft ? 6 : t.more ? -3 : 0); o.D = { d: d, bf: bf, win: soft ? Math.floor(bf / 2) : Math.min(Math.floor(bf / 2), t.more ? 11 : 16), f: -1, ph: 'in', p0: 0, i: 0, n: 0, bar: 0, slots: [], idle: 0, teach: d.k === 'wave' ? 1 : 0 }; o.px = K.P.x; o.tries = 0; o.D.px0 = o.px; if (d.k !== 'sun') line(o); else o.D.p0 = 0;
    if (d.k === 'copy') K.now('WARDEN GRACE', 'The one in front is Number Nine. First watch her. Then do what she did. On the beat.', 4.2);
    if (d.k === 'lead') { K.now('WARDEN GRACE', 'Number Nine wants to see what YOU do. You lead now.', 3); K.now('WARDEN GRACE', 'Do anything, on the beat. They will copy anything. So be careful.', 3.4); }
    if (d.k === 'sun') K.say('WARDEN GRACE', 'There. The sky is getting ready. Two beats she, two beats you. Everybody together!', 3.6);
    o.birds.forEach(function (b) { if (b.i < o.show && !b.here) comeIn(o, b, K); });
  }
  function comeIn(o, b, K) { b.here = true; b.x = b.tx; b.fly = { t: -(b.i % 4) * 9, n: 64, x: (b.i % 2 ? -1 : 1) * (K.W * 0.6 + 40), y: -110 - (b.i * 13) % 40 }; }
  function line(o) { var w = o.D && o.D.d.k === 'wave'; o.birds.forEach(function (b) { b.tx = o.px + 5 + (w ? b.seat * 36 : b.dx); }); }
  function phase(D, ph) { D.ph = ph; D.p0 = D.f; }
  function doIt(o, who, m) { if (who === 'all' || who === 'near') o.birds.forEach(function (b) { if (b.here) b.a = { m: m, t: -(who === 'all' ? b.i % 3 * 2 : 0) }; }); if (who === 'all' || who === 'rows') o.ra = [0, 1, 2, 3].map(function (k) { return { m: m, t: -k * 4 }; }); if (typeof who === 'number') o.ra[who] = { m: m, t: 0 }; if (who && who.i != null) who.a = { m: m, t: 0 }; }
  function wanted(o) { var D = o.D, best = null; if (D.ph === 'hush') return ['J', 0]; if ((o.own || D.teach) && D.hold) { D.slots.forEach(function (s) { if (!s.done && (!best || s.f < best[2])) best = [s.m, 0, s.f]; }); if (best) return best; } D.slots.forEach(function (s) { if (!s.done && s.f >= D.f - D.win && (!best || s.f < best[2])) best = [s.m, s.f - D.f, s.f]; }); if (!best && D.ph === 'lead') { var r = D.bf - D.f % D.bf; best = ['RUDJ'[Math.round((D.f + r) / D.bf) % 4], r % D.bf]; } return best; }

  function dance(o, K) {
    var D = o.D, d = D.d, bf = D.bf; if ((o.own || D.teach) && waits(o, K)) return; D.f++; var at = D.f - D.p0, on = at % bf === 0, n = Math.floor(at / bf), S = said(D), L = S.length, m; tune(o, K);
    if (on && !o.stare) o.pulse = 0; o.pulse = (o.pulse || 0) + 1;
    if (D.ph === 'in') { if (on && n < 4) { K.tone(hz(n === 3 ? 72 : 65), 0.09, { wave: 'bell', vol: 0.07 }); } if (n >= 4) { D.p0 = D.f; call(o); at = 0; on = true; n = 0; } }
    if ((D.ph === 'stare' || D.ph === 'turn') && n >= D.wait) { line(o); call(o); at = 0; on = true; n = 0; }
    if (D.ph === 'march') { if (on && n < 4) { doIt(o, 'all', 'R'); o.km = { m: 'R', t: 0 }; o.px += STEP; o.birds.forEach(function (b) { b.tx += STEP; }); } if (n >= 4) { D.i++; o.tries = 0; if (D.i >= d.list.length) return finish(o, K); line(o); call(o); at = 0; on = true; n = 0; S = d.list[D.i]; L = S.length; } }
    /* COPY: she does it (call), then everybody (ans) */
    if (D.ph === 'call' && (d.k === 'copy' || d.k === 'sun')) {
      if (on && n < L) { m = S[n]; doIt(o, o.birds[0], m); if (m === 'R') o.birds[0].tx += STEP; if (d.k === 'sun') doIt(o, 3 - n % 4, m); note(K, m, 'nasal', 0.075); }
      if (n >= L) { phase(D, 'ans'); at = 0; on = true; n = 0; }
    }
    if (D.ph === 'ans') {
      if (on && n < L && !(o.stare > 0)) { m = S[n]; o.birds.forEach(function (b) { if (b.here && (b.i > 0 || o.own)) { doIt(o, b, m); if (m === 'R') b.tx += STEP; } }); doIt(o, 'rows', m); if (d.k === 'sun') doIt(o, o.birds[0], m); if (o.own) ripplesOut(o, K); }
      if (n >= L) verdict(o, K, L);
    }
    /* THE WAVE: a move hops from bird to bird, one beat each, to him and on */
    if (D.ph === 'wave') {
      if (on) o.birds.forEach(function (b) { if (!b.here) return; D.slots.forEach(function (s) { var c = b.seat > 0 ? Math.floor(b.seat) : Math.ceil(b.seat - 0.5); if (s.n - c === n && (c > 0 || s.done > 0)) { doIt(o, b, s.m); if (s.m === 'R') b.tx += STEP; if (c === -4 || c === -3) o.q.push([bf, 'rows', s.m]); } }); });
      if (on) D.slots.forEach(function (s) { var c = s.n - n; if (c > 0 && c <= 5) K.tone(hz(NOTE[s.m] - 7 + (5 - c)), 0.08, { wave: 'pluck', vol: 0.035 }); });
      if (n >= L + 6) verdict(o, K, D.slots.length);
    }
    if (D.ph === 'lead') { if (on) { D.idle++; if (D.idle > 9) { D.idle = 5; D.n += 2; doIt(o, 'all', 'RUDJ'[D.n % 4]); } if (D.n >= 12 && (D.over = (D.over || 0) + 1) > 3) return finish(o, K); } }
    if (D.ph === 'hush' && at > 900) { o.km = { m: 'J', t: 0 }; return riseUp(o, K); }
    /* what he presses, and what he did not press */
    if (o.held && !o.press) D.slots.forEach(function (s) { if (!s.done && s.m === 'R' && s.f === D.f) o.press = 'R'; });
    if (o.press) { D.hit = 1; judge(o, K, o.press); } o.press = null; D.slots.forEach(function (s) { if (!s.done && D.f > s.f + D.win) { s.done = -1; wrong(o, K, 0); } });
  }
  /* ---- HIS OWN TIME. Somebody who tries and tries and is never on the beat has a beat too, only another one. So Number Nine stops counting, all the heads turn to him, and from now on the
     clock (and the drum) stands still before each of his steps until he has done it. What he does goes out over the lake in rings, and every bird does it as the ring comes by. ---- */
  function hisTime(o, K) {
    var D = o.D; o.own = true; o.stare = 0; o.birds.forEach(function (b) { b.a = null; }); o.birds[0].tx = o.px + 41; K.now('WARDEN GRACE', 'Wait. Look at Number Nine. She has stopped counting. She is waiting for YOU.', 4);
    [65, 69, 72, 77].forEach(function (n, i) { K.tone(hz(n), 1.1, { wave: 'bell', vol: 0.05, at: i * 0.14 }); }); o.rings.push({ x: o.px + 5, t: 0 }); if (D.ph !== 'lead') { phase(D, 'turn'); D.wait = 6; }
  }
  /* true: the clock stands still */
  function waits(o, K) {
    var D = o.D, s = null; if (D.ph !== 'ans' && D.ph !== 'wave' && D.ph !== 'call') return false; D.slots.forEach(function (q) { if (!q.done && (!s || q.f < s.f)) s = q; }); if (!s) return false;
    var due = D.f >= s.f - 1, m = o.press; if (!due && !(m && s.f - D.f <= D.bf && D.ph !== 'call')) return false;
    if (!m && o.held && s.m === 'R' && D.hold > 12) m = 'R';
    if (due && D.ph === 'call') { phase(D, 'ans'); D.p0 = s.f; } D.hold = (D.hold || 0) + 1; o.press = null;
    if (m && m !== 'K') { D.hit = 1; o.nap = 0; o.km = { m: m, t: 0 }; if (m === s.m) s.done = 1; else { s.miss = (s.miss || 0) + 1; o.stare = 26; honk(K, 0.05, 55); if (s.miss > 2) s.done = 2; } } else if (m) o.km = { m: 'K', t: 0 };
    if (D.hold > [330, 240, 150, 60][Math.min(3, o.nap || 0)]) { s.done = 2; o.nap = (o.nap || 0) + 1; }   /* (he only looks: Number Nine does it, and on they go; the longer he only looks, the sooner) */
    if (!s.done) return due; o.stare = 0;
    if (s.done === 1) { D.good++; o.stat.good++; if (o.own) o.stat.own++; if (m === 'R') o.px += STEP; note(K, m, 'flute', 0.13); drum(o, K); K.haptic(8); K.sparks(K.cx(), -14, 8, '#fff0b8'); o.rings.push({ x: K.cx(), t: 0 }); }
    D.hold = 0; D.f = s.f - 1; return false;
  }
  /* the drum is his now: it sounds when he steps */
  function drum(o, K) { var c = CHORD[(o.stat.own >> 2) % 4]; K.tone(120, 0.11, { type: 'sine', slide: 48, vol: 0.15 }); K.tone(hz(c[0] - 12), 0.4, { wave: 'bass', vol: 0.1 }); c.forEach(function (n, i) { K.tone(hz(n + 12), 0.5, { wave: 'pluck', vol: 0.045, at: 0.05 + i * 0.06 }); }); }
  function ripplesOut(o, K, near) { var x = K.cx(); o.birds.forEach(function (b) { if (b.a) b.a.t = -Math.min(16, Math.abs(b.x - x) / 9 | 0); }); if (!near) o.ra.forEach(function (a, k) { if (a) a.t = -(8 + k * 7); }); if (o.ck.s === 'follow' && o.km && o.km.m !== 'R') o.ck.a = { m: o.km.m, t: 0 }; }
  function praise(o, K, full) {
    if (!full) return; K.candles(o.praised ? 1 : 5); K.pop(K.cx() - 24, -22, 'YOUR BEAT!', 60, '#ffe27a'); o.flash = 30; doIt(o, 'all', 'J'); if (!o.praised) { o.praised = true; K.say('WARDEN GRACE', 'For twenty years I have asked them to wait for me. They never did. You must have something.', 4); }
  }
  /* the first wave is a small one: a single move hops along to him, and there it waits until he has passed it on. So he knows what a wave is before it counts */
  function said(D) { return D.teach ? 'U' : D.d.list[D.i] || ''; }
  /* the next phrase begins: what he must do, and when */
  function call(o) {
    var D = o.D, d = D.d, S = said(D), L = S.length, j; D.slots = []; D.good = 0; D.bad = 0; D.px0 = o.px; D.bar++;
    if (d.k === 'wave') { phase(D, 'wave'); for (j = 0; j < L; j++) if (S[j] !== '.') D.slots.push({ m: S[j], n: j + 5, f: D.f + (j + 5) * D.bf, done: 0 }); }
    else if (d.k === 'lead') phase(D, 'lead');
    else { phase(D, 'call'); for (j = 0; j < L; j++) D.slots.push({ m: S[j], n: j, f: D.f + (L + j) * D.bf, done: 0 }); }
  }
  function judge(o, K, m) {
    var D = o.D, s = null; if (D.ph === 'hush') { o.km = { m: m, t: 0 }; if (m === 'J') riseUp(o, K); else honk(K, 0.03, 60); return; }
    if (D.ph === 'lead') { if (D.n < 12) leads(o, K, m); return; } if (o.stare > 0 && D.d.k !== 'wave') return; if (m === 'K') { o.km = { m: 'K', t: 0 }; return; }
    if (o.own) { o.km = { m: m, t: 0 }; note(K, m, 'pluck', 0.04); return; }
    D.slots.forEach(function (q) { var e = Math.abs(q.f - D.f); if (!q.done && e <= D.win && (!s || e < Math.abs(s.f - D.f))) s = q; });
    if (!s) { if (m !== 'R') o.km = { m: m, t: 0 }; note(K, m, 'pluck', 0.03); return; }   /* (between the beats he may do what he likes) */
    o.km = { m: m, t: 0 }; if (m === s.m) { s.done = 1; D.good++; o.stat.good++; if (m === 'R') o.px += STEP; note(K, m, 'flute', 0.13); K.haptic(8); K.sparks(K.cx(), -14, 6, '#fff0b8'); o.day2 = 1; } else { s.done = -1; wrong(o, K, 1); }
  }
  function wrong(o, K, loud) {
    var D = o.D, k = D.d.k; D.bad++; o.stat.wrong++; o.stare = k === 'wave' ? 30 : 70; o.birds.forEach(function (b) { if (k === 'wave' && b.seat > 0) return; b.a = null; }); if (loud || D.bad === 1) { honk(K, 0.07, 50); K.tone(150, 0.16, { type: 'triangle', slide: 96, vol: 0.09 }); }
    if (o.looks < LOOKS.length && D.bad === 1 && o.stat.again + o.looks >= o.looks) K.say('WARDEN GRACE', LOOKS[o.looks++], 2.6);
  }
  function verdict(o, K, L) {
    var D = o.D, d = D.d; if (D.teach) { D.teach = 0; D.slots = []; D.hold = 0; if (D.good) { cheer(K); K.candles(1); K.pop(K.cx() - 22, -22, 'PASSED ON!', 50, '#ffe27a'); } phase(D, 'stare'); D.wait = 2; return; }
    var soft = K.tough.soft, need = d.k === 'copy' ? (soft ? 2 : K.tough.more ? 4 : 3) : Math.ceil(L * (soft ? 0.4 : K.tough.more ? 0.75 : d.need)); D.slots = []; o.tries += D.hit ? 1 : 2; D.hit0 = D.hit; D.hit = 0;
    if (!o.own && D.good < need && D.hit0 && o.tries >= (soft ? 1 : K.tough.more ? 3 : 2)) { o.stat.again++; o.px = D.px0; o.tries = 0; return hisTime(o, K); }   /* he tries, and the beat is not his: so they take his */
    if (D.good >= need || o.tries >= 3 || o.own) {
      var full = D.good === L; if (o.own) praise(o, K, full); else if (full) { K.candles(1); K.pop(K.cx() - 16, -22, 'PERFECT!', 50, '#ffe27a'); o.flash = 30; } o.flock = Math.max(o.flock, d.count[D.i]); if (d.k === 'copy') o.show = Math.min(12, d.count[D.i]); o.birds.forEach(function (b) { if (b.i < o.show && (!b.here || b.fly && b.fly.gone)) comeIn(o, b, K); });
      cheer(K); o.day = Math.max(o.day, d.day[0] + (d.day[1] - d.day[0]) * (D.i + 1) / d.list.length);
      if (d.k === 'sun') { D.i++; o.tries = 0; if (D.i >= d.list.length) { phase(D, 'hush'); o.birds.forEach(function (b) { b.a = null; }); return; } line(o); if (D.i === d.list.length - 1) { phase(D, 'stare'); D.wait = 2; return; } call(o); return; }
      o.px = d.k === 'copy' ? D.px0 + STEP * (d.list[D.i].match(/R/g) || []).length : o.px; line(o); phase(D, 'march'); if (d.k === 'copy' && D.i === 2) K.now('WARDEN GRACE', 'Next: the wings, with JUMP. It means: look at my wings. They are simple birds.', 3.2); return;
    }
    if (!soft && d.k !== 'wave' && D.hit0) stray(o, K, K.tough.more ? 3 : 2);
    o.stat.again++; o.px = D.px0; phase(D, 'stare'); D.wait = 2 + (D.f / D.bf | 0) % 2;
  }
  /* Medium and Hard: when a phrase goes wrong a few of them wander off. With the next one that is right they are all back */
  function stray(o, K, n) {
    var L = o.birds.filter(function (b) { return b.here && !b.fly && b.i > 0; }).slice(-n); if (!L.length) return; o.flock = Math.max(2, o.flock - L.length); L.forEach(function (b, k) { b.a = null; b.fly = { gone: true, t: -8 - k * 14, vx: 1.7 + k * 0.2, vy: 0.5 }; }); K.pop(L[0].x - 6, -46, '-' + L.length, 60, '#ffb3c4'); K.tone(500, 0.3, { type: 'triangle', slide: 260, vol: 0.05 });
  }
  function leads(o, K, m) {
    var D = o.D, r = Math.round(D.f / D.bf) * D.bf, off = D.f - r; D.idle = 0; o.km = { m: m, t: 0 }; if (!o.own && Math.abs(off) > D.win) { note(K, m, 'pluck', 0.03); if (++o.late >= (K.tough.soft ? 2 : 3)) hisTime(o, K); else return; }
    D.same = m === D.last ? (D.same || 1) + 1 : 1; D.last = m; note(K, m, 'flute', 0.13); K.haptic(8); K.sparks(K.cx(), -14, 6, '#fff0b8'); if (m === 'R') { o.px += STEP; o.birds.forEach(function (b) { b.tx += STEP; }); }
    if (o.own) { o.stat.own++; o.rings.push({ x: K.cx(), t: 0 }); drum(o, K); doIt(o, 'near', m); o.q.push([10, 0, m], [18, 1, m], [26, 2, m], [34, 3, m]); ripplesOut(o, K, true); }
    var w = D.bf - off; if (!o.own) o.q.push([w, 'near', m], [w * 1 + D.bf, 0, m], [w + D.bf * 1.5 | 0, 1, m], [w + D.bf * 2, 2, m], [w + D.bf * 2.5 | 0, 3, m]);
    if (D.same > 3) { if (D.same === 4) K.say('WARDEN GRACE', 'They know that one now. Show them another one.', 2.2); if (D.same % 2) return; }
    if (m === 'K' && !D.leg) { D.leg = true; K.say('WARDEN GRACE', 'That one they knew already.', 2.4); }
    D.n++; o.stat.good++; o.flock = Math.round(60 + 340 * Math.min(1, D.n / 12)); o.day = Math.max(o.day, 0.42 + 0.16 * Math.min(1, D.n / 12)); if (D.n % 4 === 0) cheer(K);
  }
  function finish(o, K) {
    var k = o.D.d.k; o.D = null; o.di++; o.tries = 0; if (k === 'copy') { K.candles(5); K.say('WARDEN GRACE', 'Twelve! They have decided that you are a very young one. That is good. They are patient with those.', 4); } if (k === 'wave') { K.candles(5); K.say('WARDEN GRACE', 'Sixty! My own record is four. And one of them was a heron.', 3.4); } if (k === 'lead') { K.candles(5); K.say('WARDEN GRACE', 'Four hundred. I have worked here for twenty years. I am not jealous.', 3.4); }
  }
  function riseUp(o, K) { if (o.own) K.say('WARDEN GRACE', 'Did you see that? Four hundred birds, and every one of them waited for you.', 3.6); o.D = null; o.di = DANCE.length; o.rise = 1; o.flash = 40; K.candles(10); K.haptic(30); doIt(o, 'all', 'J'); [53, 60, 65, 69, 72, 77].forEach(function (n, i) { K.tone(hz(n), 2.4, { wave: 'organ', vol: 0.05, at: i * 0.12, env: [0.2, 1.2, 0.4, 0.9] }); K.tone(hz(n + 12), 0.5, { wave: 'bell', vol: 0.05, at: i * 0.12 }); }); K.noise(3, { filter: 'bandpass', freq: 700, vol: 0.07 }); }

  /* ---- the sound: the dance is the tune ---- */
  function note(K, m, wave, vol) { var n = NOTE[m]; K.tone(hz(n), 0.22, { wave: wave, vol: vol, env: [0.006, 0.14, 0.3, 0.08] }); if (m === 'J') { K.tone(hz(n + 8), 0.26, { wave: wave, vol: vol, at: 0.09, env: [0.006, 0.16, 0.3, 0.1] }); } if (m === 'U') K.tone(hz(n + 4), 0.12, { wave: wave, vol: vol * 0.7, at: 0.1 }); if (m === 'D') K.tone(hz(n - 5), 0.16, { wave: wave, vol: vol * 0.7, at: 0.08 }); }
  function honk(K, vol, n) { K.tone(hz(n), 0.13, { wave: 'nasal', vol: vol, slide: hz(n - 3) }); K.tone(hz(n + 1), 0.1, { wave: 'nasal', vol: vol * 0.7, at: 0.1, slide: hz(n - 2) }); }
  function cheer(K) { [65, 69, 72].forEach(function (n, i) { K.tone(hz(n + 12), 0.2, { wave: 'pluck', vol: 0.06, at: i * 0.05 }); }); honk(K, 0.02, 62); }
  function tune(o, K) {
    var D = o.D, h = D.bf / 2, f = D.f, e = Math.floor(f / h); if (Math.floor((f - 1) / h) === e && f > 0) return; var s = e % 8, c = CHORD[Math.floor(e / 8) % 4], quiet = o.stare > 0 || D.ph === 'stare'; if (D.ph === 'hush') { if (s === 0) K.tone(hz(41), 0.5, { wave: 'bass', vol: 0.05 }); return; }
    K.noise(0.03, { freq: 7000, vol: s % 2 ? 0.014 : 0.03 }); if (quiet) return; var big = Math.min(1, 0.55 + o.di * 0.15);
    if (s === 0 || s === 4 || s === 3 && o.di > 0) K.tone(hz(c[0] - 12), 0.24, { wave: 'bass', vol: 0.12 * big, env: [0.005, 0.18, 0.4, 0.06] }); if (s === 0 || s === 4 || s === 5 && o.di > 1) K.tone(120, 0.11, { type: 'sine', slide: 48, vol: 0.16 * big }); if (s === 2 || s === 6) K.noise(0.06, { filter: 'bandpass', freq: 1500, vol: 0.06 * big }); if (s % 2 || D.ph === 'march') K.tone(hz(c[(e >> 1) % 3] + (D.ph === 'march' ? 24 : 12)), 0.16, { wave: 'pluck', vol: 0.034 * big }); if (D.ph === 'march' && s % 2 === 0) K.tone(hz(c[2 - (s >> 1) % 3] + 12), 0.2, { wave: 'flute', vol: 0.05 });
  }
  function idle(o, K) {   /* between the dances: a few plucked notes, somebody far away says something in flamingo */
    var t = ++o.amb, fast = o.rise > 0 ? 18 : 34; if (t % fast === 0) { var e = t / fast, c = CHORD[Math.floor(e / 8) % 4], n = c[[0, 1, 2, 1, 2, 0, 1, 2][e % 8]] + (o.rise > 0 || e % 8 > 3 ? 12 : 0); if (o.rise > 0 || K.hash(e, 3) % 4) K.tone(hz(n), 0.4, { wave: 'pluck', vol: o.rise > 0 ? 0.055 : 0.035 }); if (e % 8 === 0) K.tone(hz(c[0] - 12), 0.8, { wave: 'bass', vol: 0.06 }); if (o.rise > 0 && e % 4 === 0) K.tone(hz(c[2] + 12), 0.6, { wave: 'flute', vol: 0.045 }); }
    if (t % 170 === 0 && !K.under() && !o.rise) honk(K, 0.012, 58 + K.hash(t, 2) % 6);
  }

  /* ---- the birds near him ---- */
  function birds(o, K) {
    var cx = K.cx(), lake = null, moving = Math.abs(K.P.vx) > 0.3; o.lakes.forEach(function (q) { if (cx > q[0] * T && cx < (q[1] + 1) * T) lake = q; });
    if (!o.D && !o.rise && o.di > 0) { if (lake && (o.di < 3) && cx < o.start[o.di] * T || !lake) { /* on land they wait at the edge; at the next lake they fly over */ var nx = o.di < 3 ? o.start[o.di] * T : 0; if (o.di < 3 && lake && cx > nx - 150 && o.arrive !== o.di) { o.arrive = o.di; o.birds.forEach(function (b) { b.tx = nx + 5 + (DANCE[o.di].k === 'wave' ? b.seat * 36 : b.dx); b.here = b.i < o.show; if (b.here) { comeIn(o, b, K); } }); } } else if (lake) o.birds.forEach(function (b) { if (b.here && !b.fly) b.tx = Math.min(cx - 30 - b.i * 19 + (b.up ? 8 : 0), (lake[1] - 1 - b.i % 4) * T); }); }
    o.birds.forEach(function (b) {
      if (!b.here) return; if (b.a && ++b.a.t > DUR[b.a.m]) b.a = null;
      if (b.fly && b.fly.gone) { b.fly.t++; if (b.fly.t > 0) { b.x += b.fly.vx; b.y -= b.fly.vy; b.fly.vy = Math.min(2.6, b.fly.vy + 0.03); if (b.y < -260) b.here = false; } return; }
      if (b.fly) { if (++b.fly.t >= b.fly.n) { b.fly = null; b.y = 0; K.noise(0.12, { filter: 'bandpass', freq: 1100, vol: 0.04 }); if (K.seen(b.x)) K.sparks(b.x, FLOOR - 2, 5, '#ffe4e0'); } return; }
      var v = clamp(b.tx - b.x, -2.7, 2.7); if (Math.abs(v) < 0.5) b.x = b.tx; else b.x += v; b.v = v; b.f = o.D && o.D.d.k === 'lead' && b.i === 0 ? -1 : 1;
    });
    /* the rows: how many of them are there, and how they come in */
    var F = o.show2 = (o.show2 || 1) + clamp(o.flock - (o.show2 || 1), 0, 3), W = [[13, 60, 200], [30, 130, 300], [110, 220, 360], [180, 300, 390]]; for (var k = 0; k < 4; k++) { var n = F >= W[k][2] ? 3 : F >= W[k][1] ? 2 : F >= W[k][0] ? 1 : 0; if (n > 0) { if (n > o.rn[k] || !o.row[k]) { o.rn[k] = n; if (!o.row[k]) o.row[k] = 0.01; } o.row[k] = Math.min(1, o.row[k] + 0.012); } if (o.ra[k] && ++o.ra[k].t > DUR[o.ra[k].m]) o.ra[k] = null; } o.walk = (o.walk || 0) + (moving ? Math.abs(K.P.vx) : 0);
    o.nr = clamp(o.nr + (o.D && o.show2 > 9 || o.rise ? 0.012 : -0.02), 0, 1); if (o.flash > 0) o.flash--; o.shown += clamp((o.flock - o.shown) * 0.05, -4, 4); if (Math.abs(o.flock - o.shown) < 0.6) o.shown = o.flock;
  }
  function hisX(o) { return o.px + 5; }
  function poseOf(o, b, t) {
    if (b.fly && b.fly.t > -1) return 'fly' + [0, 1, 2, 1][(t + b.ph >> 2) % 4]; if (o.stare > 0 && !(o.D && o.D.d.k === 'wave' && b.seat > 0)) return 'stare'; if (o.D && o.D.ph === 'hush') return 'flagR';
    if (o.own && o.D && (o.D.hold > 24 || o.D.ph === 'turn') && !(b.a && b.a.t >= 0) && Math.abs(b.v || 0) < 0.5) return b.x < hisX(o) ? 'flagR' : 'flagL';
    var a = b.a; if (a && a.t >= 0) return a.m === 'R' ? (a.t < 7 ? 'stepB' : 'stepA') : a.m === 'U' ? ((a.t >> 3) % 2 ? 'flagR' : 'flagL') : a.m === 'D' ? 'bow' : a.m === 'J' ? 'salute' : 'one';
    if (Math.abs(b.v || 0) > 0.5) return Math.floor(b.x / 9) % 2 ? 'stepA' : 'stepB'; if (o.D) return o.D.f % o.D.bf < 9 ? 'bob' : 'stand'; var q = (t + b.ph) % 600; return q < 110 ? 'preen' : q < 230 ? 'one' : q < 260 ? 'bow' : q < 300 ? 'flagL' : 'stand';
  }
  function bird(K, im, x, y, f, water, al) { var g = K.ctx, X = K.X(x), s = im.width / 56, ax = 28 * s, ay = 48 * s; g.save(); g.translate(X, Math.round(y)); if (f < 0) g.scale(-1, 1); if (water) { g.save(); g.globalAlpha = 0.3; g.scale(1, -0.72); g.drawImage(im, Math.round(-ax), Math.round(-ay)); g.restore(); } if (al != null) g.globalAlpha = al; g.drawImage(im, Math.round(-ax), Math.round(-ay)); g.restore(); }
  function drawBird(o, K, b) {
    if (!b.here || b.fly && b.fly.t < 0 && !b.fly.gone) return; var t = K.t, x = b.x, y = FLOOR - b.up + (b.up ? 1 : 0) + b.y, im = birdPic(b.up ? 0.9 : 1, poseOf(o, b, t), b.hue), P = K.pen;
    if (b.fly) { if (b.fly.gone) { if (b.fly.t < 0) im = birdPic(b.up ? 0.9 : 1, 'salute', b.hue); } else { var f = K.ease ? 1 - Math.pow(1 - b.fly.t / b.fly.n, 2) : 1; x += b.fly.x * (1 - f); y += b.fly.y * (1 - f) * (1 - f) - (1 - f) * 20; } var c = 20 * im.width / 56; bird(K, im, x, y - (b.fly.t < 0 ? 0 : 0) + (b.fly.t >= 0 ? -c * 0.6 : 0), b.fly.gone || b.fly.x < 0 ? 1 : -1, false); return; }
    if (!K.seen(x, 30)) return; var X = K.X(x); bird(K, im, x, y, b.f, true); P.R('rgba(255,240,236,.6)', X - 5 - (t + b.ph >> 4) % 2, y - 2, 4, 1); P.R('rgba(255,240,236,.6)', X + 3 + (t + b.ph >> 4) % 2, y - 2, 4, 1);
    if (b.i === 0 && !o.rise) { P.R('#ffe27a', X + 1, y - 12, 3, 3); if (!o.D && o.di === 0) word(K, 'NO. 9', X + 2, y - 54, '#ffe27a'); }
  }
  /* the rows further out: one picture a row, they march along with him */
  function drawRows(o, K, g, hy, line) {
    var W = K.W, t = K.t, k, x; for (k = 3; k >= 0; k--) {
      if (!(o.row[k] > 0)) continue; var R = ROWS[k], y = Math.round(hy + (R.y - HZ) * (line - hy) / (FL - HZ)), a = o.ra[k], pose = 'stand', s = R.s, slide = (1 - K.ease(o.row[k])) * (W + 60) * (k % 2 ? 1 : -1), n = o.rn[k];
      if (o.rise > 0) { riseRow(o, K, g, k, y); continue; }
      else if (o.stare > 0 && !(o.D && o.D.d.k === 'wave')) pose = 'stare'; else if (o.D && o.D.ph === 'hush') pose = 'flagR'; else if (a && a.t >= 0) pose = a.m === 'R' ? (a.t < 7 ? 'stepB' : 'stepA') : a.m === 'U' ? ((a.t >> 3) % 2 ? 'flagR' : 'flagL') : a.m === 'D' ? 'bow' : a.m === 'J' ? 'salute' : 'one'; else if (!o.D && Math.abs(K.P.vx) > 0.3) pose = Math.floor(o.walk / 11 + k * 0.5) % 2 ? 'stepA' : 'stepB'; else if (o.D && o.D.f % o.D.bf < 9) pose = 'bob';
      var im = rowPic(k, pose, n), foot = 48 * s, off = Math.round(-mod(k * 173 - slide, 640)); g.globalAlpha = 0.3; for (x = off; x < W; x += 640) { g.save(); g.translate(x, y); g.scale(1, -0.7); g.drawImage(im, 0, -foot); g.restore(); } g.globalAlpha = 1; for (x = off; x < W; x += 640) g.drawImage(im, x, Math.round(y - foot));
    }
    if (o.rise > 60) skeins(o, K, g, hy);
  }
  /* they go up like a wave that runs out from him: those near him first */
  function riseRow(o, K, g, k, y) {
    var W = K.W, t = K.t, s = ROWS[k].s, step = Math.max(9, Math.round(27 * s)), x, i = 0; for (x = -step * 2; x < W + step * 2; x += step, i++) {
      var h = K.hash(i, k), z = o.rise - 26 - (3 - k) * 10 - Math.abs(x - W / 2) * 0.22 - h % 16, pose = 'salute', up = 0, xx = x; if (z > 0) { up = z * z * 0.0046 * (0.45 + s) + z * 0.2 + Math.sin(z / 17 + h) * 2; xx = x + z * (0.35 + s * 0.8); pose = 'fly' + [0, 1, 2, 1][(t + h >> 2) % 4]; } if (up > y + 40 || xx > W + 30) continue;
      var im = birdPic(s, pose, h % 3), w = im.width; if (z < 90) { g.save(); g.globalAlpha = 0.28 * (1 - Math.max(0, z) / 90); g.translate(Math.round(xx - w / 2), y + Math.round(up * 0.7)); g.scale(1, -0.7); g.drawImage(im, 0, up ? -34 * s : -48 * s); g.restore(); } g.drawImage(im, Math.round(xx - w / 2), Math.round(y - up - (up ? 34 : 48) * s));
    }
  }
  /* and then long lines of them, high in the sky, one after the other, until he is home */
  function skeins(o, K, g, hy) {
    var W = K.W, t = K.t, k, i; for (k = 0; k < 7; k++) { var z = o.rise - 60 - k * 75; if (z < 0) continue; z %= 900; var S = [0.44, 0.3, 0.62, 0.3, 0.44, 0.82, 0.3][k], w = [17, 23, 13, 19, 21, 9, 25][k], L = [5, 9, 4, 3, 12, 3, 8][k]; for (i = 0; i < w; i++) { var bx = z * (0.8 + S) - 60 - Math.abs(i - L) * 26 * S, by = hy + 8 - k * 12 % 50 - z * (0.12 + S * 0.16) + (i - L) * 9 * S * (k % 2 ? 1 : -1) + Math.sin(z / 30 + i) * 2; if (bx < -40 || bx > W + 40 || by < -90) continue; var fr = birdPic(S, 'fly' + [0, 1, 2, 1][(t + i * 2 + k >> 2) % 4], i % 3); g.drawImage(fr, Math.round(bx), Math.round(by)); } }
  }
  /* a few of them stand closer to the eye than he does, at the left and the right of the picture: they do what the others do */
  function nearRow(o, K) {
    var W = K.W, t = K.t, g = K.ctx, y = FLOOR + 52, bend = K.ease(Math.min(1, o.nr)); if (o.nr <= 0 || y - 60 > K.camY + K.H) return;
    [[-0.40, 0], [-0.31, 1], [0.30, 2], [0.41, 0], [-0.52, 2], [0.53, 1]].forEach(function (q, i) { if (i > 3 && o.flock < 100) return; var x = W / 2 + q[0] * W + (1 - bend) * (q[0] < 0 ? -1 : 1) * W * 0.4, b = { a: o.ra[0] && o.ra[0].t >= i % 3 * 2 ? o.ra[0] : null, v: 0, ph: i * 97, x: 0, seat: 0, i: 9 }, pose = poseOf(o, b, t), up = 0; if (o.rise > 0) { var z = o.rise - 40 - i * 13; if (z > 0) { up = z * z * 0.012 + z * 0.4; x += z * (1.2 + i * 0.13); pose = 'fly' + [0, 1, 2, 1][(t + i * 3 >> 2) % 4]; if (up > 330) return; } else pose = 'salute'; } var im = birdPic(NEAR, pose, q[1]); bird(K, im, x + K.camX, y + (i % 2) * 7 - up - (up ? 20 : 0), q[0] < 0 || up ? 1 : -1, !up); });
  }
  function rising(o, K) {
    var r = ++o.rise; if (r === 2) o.birds.forEach(function (b, i) { b.a = null; b.fly = { gone: true, t: -30 - (b.dx > 0 ? b.dx / 5 : -b.dx / 6) | 0, vx: 1.9 + (i * 7 % 5) * 0.2, vy: 0.5 }; });
    if (r % 7 === 0 && r < 190) K.noise(0.12, { filter: 'bandpass', freq: 500 + K.hash(r, 1) % 500, vol: 0.05 * (1 - r / 220) }); if (r % 23 === 0 && r < 260) honk(K, 0.02, 57 + K.hash(r, 4) % 8);
  }
  function light(o, K) { if (o.rise > 0) { o.day = Math.min(1, o.day + 0.0016); o.sun = Math.min(1, o.sun + 0.0036); } else { var x = K.cx() / T; o.day = Math.max(o.day, x > 243 ? 0.42 : x > 135 ? 0.22 : 0); } }

  /* ---- the chick ---- */
  function chick(o, K) {
    var c = o.ck, P = K.P, cx = K.cx(), fy = P.y + P.h; if (c.a && ++c.a.t > DUR[c.a.m]) c.a = null;
    if (c.s === 'wait') { if (Math.abs(cx - c.x) < 26) { c.s = 'follow'; c.h = []; honk(K, 0.05, 79); K.pop(c.x, -30, '!', 40, '#ffffff'); } return; }
    if (c.s === 'chair') { var tx = o.chair[1] + 1; c.t++; if (Math.abs(tx - c.x) > 2) { c.x += clamp(tx - c.x, -1.9, 1.9); c.m = 1; } else c.m = 0; c.y = Math.abs(tx - c.x) < 22 ? -24 : -16; return; }
    if (cx > (o.chair[1] - 30) && c.s === 'follow' && o.rise > 0) { c.s = 'chair'; c.t = 0; c.f = 1; return; }
    if (o.D) { var gx = o.px + 5 - 19, late = o.own || o.D.d.k === 'sun' && o.D.i >= 4 ? 0 : 11; c.y = FLOOR; c.h = []; c.m = Math.abs(gx - c.x) > 1.5; if (c.m) c.x += clamp(gx - c.x, -2.6, 2.6); c.f = 1; if (o.km && o.km.t === late && o.km.m !== 'R') c.a = { m: o.km.m, t: 0 }; return; }
    if (c.s === 'look') { if (--c.t <= 0) { c.s = 'follow'; honk(K, 0.05, 81); } return; } if (c.s === 'follow' && !c.seen && c.x > o.home - 6) { c.seen = true; c.s = 'look'; c.t = 90; c.h = []; c.f = 1; return; }
    var l = c.h[c.h.length - 1]; if (!l || Math.abs(l[0] - cx) + Math.abs(l[1] - fy) > 0.6) c.h.push([cx, fy, P.face]); c.m = 0; var far = Math.abs(c.x - cx) > 20 || Math.abs(c.y - fy) > 22; if (c.h.length && far) for (var i = 0; i < (c.h.length > 20 ? 2 : 1); i++) { var q = c.h.shift(); if (!q) break; var dx = clamp(q[0] - c.x, -3.4, 3.4); c.f = Math.abs(dx) > 0.2 ? Math.sign(dx) : c.f; c.m = 1; c.x += dx; c.y = Math.abs(q[0] - c.x) < 4 ? q[1] : c.y + clamp(q[1] - c.y, -3, 3); }
  }
  function drawChick(o, K) { var c = o.ck, t = K.t; if (!K.seen(c.x, 20)) return; var g = K.ctx, f = o.stare > 20 ? 0 : c.a ? { J: 3, D: 4, U: 5, K: 0 }[c.a.m] : c.m ? 1 + (t >> 3) % 2 : c.s === 'look' ? (c.t > 45 ? 5 : 6) : (t + 40) % 200 < 20 ? 5 : 0, y = c.y - (c.a && c.a.m === 'J' ? Math.round(Math.sin(Math.min(1, c.a.t / 20) * Math.PI) * 7) : 0); g.save(); g.translate(K.X(c.x), Math.round(y)); if (c.f < 0) g.scale(-1, 1); if (inLake(o, c.x)) { g.save(); g.globalAlpha = 0.28; g.scale(1, -0.7); g.drawImage(chickPic(f), -13, -26); g.restore(); } g.drawImage(chickPic(f), -13, -26); g.restore(); if (c.s === 'wait' && t % 160 < 80) K.pen.text('?', K.X(c.x) + 8, -36, '#ffffff', 2); }

  /* ---- a sock on a mop, and wings of cardboard ---- */
  function puppet(K, X, y, m, t) {
    var P = K.pen, up = m === 'U' ? 7 : m === 'J' ? 4 : 0, k = m === 'U' ? ((t >> 3) % 2 ? 1 : -1) : 1, bx = X + 7, by = y - 7, hx = bx + 2, hy = y - 31 - up + (m === 'on' && t ? 1 : 0); if (m === 'lean') { hx = X + 9; bx = X; by = y; hy = y - 27; } if (m === 'D') { hx = X + 20; hy = y - 7; bx = X + 5; by = y - 8; } if (m === 'R') hx += 2;
    if (m === 'J') [-1, 1].forEach(function (s) { P.poly('#5a2a3a', [X + s * 5, y - 13, X + s * 20, y - 24, X + s * 25, y - 17, X + s * 21, y - 8, X + s * 5, y - 6]); P.poly('#e8a07a', [X + s * 5, y - 12, X + s * 18, y - 22, X + s * 20, y - 11, X + s * 5, y - 7]); P.R('#ff8aa0', X + (s < 0 ? -15 : 8), y - 15, 7, 5); P.R('#f4e8c8', X + (s < 0 ? -11 : 9), y - 13, 2, 7); }); else if (m !== 'lean') { P.R('#5a2a3a', X - 9, y - 11, 4, 8); P.R('#e8a07a', X - 8, y - 10, 3, 6); }
    P.ln('#5a3a34', bx, by, hx, hy + 5, 3); P.ln('#c89a6a', bx, by, hx, hy + 5, 1); P.poly('#7a2448', [hx - 4, hy + 8, hx - 5, hy - 3, hx - 1, hy - 6, hx + 4, hy - 4, hx + 4, hy + 8]); P.poly('#ff8aa4', [hx - 3, hy + 7, hx - 4, hy - 2, hx - 1, hy - 5, hx + 3, hy - 3, hx + 3, hy + 7]); P.R('#ffd0d8', hx - 3, hy + 3, 6, 1); P.R('#ffffff', hx - 3, hy + 5, 6, 2); P.R('#ffc0cc', hx - 2, hy - 4, 3, 1);
    P.R('#ffffff', hx + (k > 0 ? 0 : -3), hy - 3, 3, 3); P.R(DARK, hx + (k > 0 ? 1 : -2), hy - 2, 1, 1); P.R('#7a2448', hx + (k > 0 ? 3 : -8), hy - 2, 6, 4); P.R('#ffc86a', hx + (k > 0 ? 3 : -7), hy - 1, 4, 2); P.R(DARK, hx + (k > 0 ? 7 : -8), hy, 2, 3);
  }
  function seat(P, x, y) { P.ln('#6a4038', x - 11, y - 1, x + 6, y - 9, 2); P.ln('#6a4038', x + 10, y - 1, x - 6, y - 9, 2); for (var i = 0; i < 9; i++) { var c = i % 3 === 1 ? '#3f9a9a' : '#fff8ea'; P.R(c, x - 9 + i * 1.7, y - 10 + i * 0.1, 2, 3); P.R(c, x + 6 + i * 0.9, y - 10 - i * 1.6, 3, 2); } P.R('#6a4038', x - 11, y - 8, 18, 1); P.ln('#6a4038', x + 7, y - 8, x + 16, y - 25, 1); }

  /* letters he can read on a phone: 5 x 7 dots, drawn a little bolder, a dark edge round them */
  var ABC = { A: 'EHHVHHH', B: 'UHHUHHU', C: 'EHGGGHE', D: 'UHHHHHU', E: 'VGGUGGV', F: 'VGGUGGG', G: 'EHGNHHE', H: 'HHHVHHH', I: 'E44444E', J: '72222IC', K: 'HIKOKIH', L: 'GGGGGGV', M: 'HRLLHHH', N: 'HPLLJHH', O: 'EHHHHHE', P: 'UHHUGGG', R: 'UHHUKIH', S: 'FGGE11U', T: 'V444444', U: 'HHHHHHE', V: 'HHHHHA4', W: 'HHHLLRH', Y: 'HHA4444', 0: 'EHJLPHE', 1: '4C4444E', 2: 'EH168GV', 3: 'U11E11U', 4: '26AIV22', 5: 'VGU11HE', 6: 'EGGUHHE', 7: 'V124444', 8: 'EHHEHHE', 9: 'EHHF11E', '.': '0000004' };
  function word(K, s, mx, y, c, edge) { var w = s.length * 7 + 3, im = cache('w' + s + c + (edge || ''), w, 11, function (P) { var put = function (col, dx, dy) { for (var i = 0; i < s.length; i++) { var f = ABC[s[i]]; if (!f) continue; for (var q = 0; q < 7; q++) { var b = parseInt(f[q], 32); for (var k = 0; k < 5; k++) if (b & (16 >> k)) P.R(col, 1 + dx + i * 7 + k, 1 + dy + q, 2, 1); } } }; if (edge !== 'no') [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 2], [0, 2]].forEach(function (d) { put('#160f2c', d[0], d[1]); }); put(c, 0, 0); }); K.ctx.drawImage(im, Math.round(mx - w / 2), Math.round(y)); }

  /* ---- what tells him the beat: a ring on the water, and the board with the shrimp ---- */
  function ringOn(o, K) {
    var D = o.D, X = K.X(K.cx()), a = (D.f % D.bf) / D.bf, r = 9 + (1 - a) * 22, g = K.ctx; if (D.ph === 'in' || D.ph === 'stare') return; g.save(); g.globalAlpha = 0.25 + a * 0.6; g.strokeStyle = '#fff4c8'; g.lineWidth = 1.5;
    if (o.own && (D.hold || D.ph === 'turn')) { r = 17 + Math.sin(K.t / 9) * 3; g.globalAlpha = 0.9; g.strokeStyle = '#ffe27a'; g.lineWidth = 2; }   /* (it waits, and breathes) */
    g.beginPath(); g.ellipse(X, FLOOR - 1, r, r * 0.3, 0, 0, 6.2832); g.stroke(); g.restore();
  }
  /* his step goes out over the lake */
  function ringsOut(o, K) {
    var g = K.ctx, q = o.lakes.filter(function (q) { return K.cx() > q[0] * T && K.cx() < (q[1] + 1) * T; })[0]; if (!q || !o.rings.length) return; g.save(); g.beginPath(); g.rect(K.X((q[0] + 2) * T), FLOOR - 84, (q[1] - q[0] - 3) * T, 400); g.clip();
    o.rings.forEach(function (e) { for (var k = 0; k < 3; k++) { var t = e.t - k * 7, r = 12 + t * 7.5; if (t < 0) continue; g.globalAlpha = Math.max(0, 1 - e.t / 62) * (0.85 - k * 0.25); g.strokeStyle = ['#fff8d8', '#ffd88a', '#ff9ab0'][k]; g.lineWidth = 2.4 - k * 0.6; g.beginPath(); g.ellipse(K.X(e.x), FLOOR - 1 + t * 0.2, r, r * 0.21, 0, 0, 6.2832); g.stroke(); } }); g.restore();
  }
  function icon(K, P, m, x, y, st) {   /* st: 1 right, -1 not, 0 waiting */
    var w = m === 'J' || m === 'K' ? 36 : 20, X = Math.round(x - w / 2), Y = Math.round(y - 9), c = m === 'J' ? '#ffd052' : m === 'K' ? '#ff7ab4' : '#2a3470', ink = m === 'J' || m === 'K' ? '#1b1220' : '#fff6e0'; if (st < 0) { c = '#8a7a94'; ink = '#4a3a58'; } P.round(st > 0 ? '#fff6c0' : '#160f2c', X - 2, Y - 2, w + 4, 22); P.round(c, X, Y, w, 18); P.R('rgba(255,255,255,.28)', X + 1, Y, w - 2, 2); x = Math.round(x); y = Math.round(y);
    if (m === 'J') word(K, 'JUMP', x + 1, y - 4, ink, 'no'); else if (m === 'K') word(K, 'KICK', x + 1, y - 4, ink, 'no'); else if (m === 'R') P.poly(ink, [x - 4, y - 6, x + 6, y, x - 4, y + 6]); else if (m === 'U') P.poly(ink, [x - 6, y + 4, x, y - 6, x + 6, y + 4]); else P.poly(ink, [x - 6, y - 4, x + 6, y - 4, x, y + 6]);
  }
  var SHRIMP = ['.............t', '...........tt.', '...aaaaaa.t...', '.aabcabcabb...', '.bbcbbcbbbeb..', 'bbc.bbbbbbbbbb', 'bb..l.l.l.bb..', 'bc..l.l.l.....', 'bb............', '.bbb..........', '..bb..........'];
  function shrimp(P, x, y, up) {   /* it jumps from box to box on the beat */
    var im = cache('shrimp' + (up ? 1 : 0), 17, 14, function (Q) { var C = { a: '#ffd0c0', b: '#ff7a6a', c: '#d8465a', e: '#1c1024', l: '#ff9a88', t: '#ffb8a8' }, put = function (c, dx, dy) { SHRIMP.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] !== '.' && !(up && r[i] === 'l' && j === 7)) Q.R(c || C[r[i]], 1 + i + dx, 1 + j + dy, 1, 1); }); }; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { put('#5a1434', d[0], d[1]); }); put(null, 0, 0); });
    P.g.drawImage(im, Math.round(x) - 8, Math.round(y) - 13);
  }
  function board(o, K) {
    var D = o.D, P = K.pen, W = K.W, mx = Math.round(W / 2), t = K.t; if (o.flash > 0) { K.ctx.globalAlpha = o.flash / 90; P.R('#fff4c8', 0, -300, W, K.H + 600); K.ctx.globalAlpha = 1; }
    if (!D) { return; } var d = D.d, bf = D.bf, at = D.f - D.p0, a = (at % bf) / bf, n = Math.floor(at / bf), S = d.list[D.i] || '', L = S.length, y = W < 450 && K.H < 260 ? 66 : 62, i, x, hop = Math.sin(a * Math.PI) * 10, lab = function (s, c, yy) { word(K, s, mx, yy, c); };
    /* how many dance along */
    var s = o.di === 3 ? 'ALL' : String(Math.round(o.shown)), cw = 29 + s.length * 7, bx = mx + 86; if (W < 330) bx = W - cw - 6; P.round('#160f2c', bx, y - 11, cw, 22); P.round('#ffeee4', bx + 1, y - 10, cw - 2, 20); P.R('#ffffff', bx + 2, y - 10, cw - 4, 2); K.ctx.drawImage(birdPic(0.44, a < 0.25 ? 'bob' : 'stand', 0), bx + 1, y - 13); word(K, s, bx + 24 + s.length * 3.5, y - 4, '#160f2c', 'no');
    if (d.k === 'copy' || d.k === 'sun') {
      var sw = 38, x0 = mx - sw * 2, mine = D.ph === 'ans', c = mine ? '#ffd052' : '#ff8aa4', all = d.k === 'sun' && L === 2, slot; if (W < 330) x0 = 8;
      P.round('#160f2c', x0 - 5, y - 15, sw * 4 + 10, 30); P.round(D.ph === 'hush' ? '#ffd052' : c, x0 - 4, y - 14, sw * 4 + 8, 28); P.round('#33245a', x0 - 2, y - 12, sw * 4 + 4, 24);
      for (i = 0; i < 4; i++) { x = x0 + sw * i + sw / 2; P.oval('rgba(255,255,255,.12)', x, y, 9, 9); if (D.ph === 'call') { if (all ? i < 2 && i <= n : i <= n && i < L) icon(K, P, S[i], x, y + (i === n && a < 0.2 ? 1 : 0), 0); } else if (mine) { if (all && i < 2) icon(K, P, S[i], x, y, 0); slot = D.slots[all ? i - 2 : i]; if (slot && (!all || i > 1)) { K.ctx.globalAlpha = slot.done ? 1 : all ? 0.5 : 0.95; icon(K, P, slot.m, x, y, slot.done); K.ctx.globalAlpha = 1; } } }
      i = D.ph === 'call' ? n : mine ? n + (all ? 2 : 0) : n % 4; var j = i + 1; if (D.ph === 'call' && !all && i === L - 1 || mine && i === 3) j = 0; if (D.ph !== 'hush') shrimp(P, x0 + sw / 2 + (i + (j - i) * a) * sw, y - 14 - hop * (j ? 1 : 2), a > 0.1); if (D.ph !== 'hush') { var w = D.ph === 'call' ? 'WATCH HER' : mine ? D.hold ? 'THEY WAIT FOR YOU' : o.own ? 'YOUR BEAT' : 'NOW YOU' : D.ph === 'turn' ? 'YOUR BEAT' : D.ph === 'march' ? 'EVERYBODY' : D.ph === 'in' ? ['ONE', 'TWO', 'THREE', 'FOUR'][Math.min(3, n)] : '...'; mx = W < 330 ? x0 + sw * 2 : mx; lab(w, mine || D.ph === 'turn' ? '#ffe27a' : '#ffffff', y + 18); }
    }
    if (d.k === 'wave') {
      if (D.ph === 'wave' || D.ph === 'stare') { x = K.X(o.px + 5); i = FL - 52; var z2 = a < 0.15 ? 1 : 0, c2 = o.km && o.km.t < 12 ? '#fff6c0' : '#ffd052'; [[-13, -12, 8, 2], [-13, -12, 2, 8], [5, -12, 8, 2], [11, -12, 2, 8], [-13, 10, 8, 2], [-13, 4, 2, 8], [5, 10, 8, 2], [11, 4, 2, 8]].forEach(function (q) { P.R('#160f2c', x + q[0] * (1 + z2 * 0.12) - 1, i + q[1] * (1 + z2 * 0.12) - 1, q[2] + 2, q[3] + 2); }); [[-13, -12, 8, 2], [-13, -12, 2, 8], [5, -12, 8, 2], [11, -12, 2, 8], [-13, 10, 8, 2], [-13, 4, 2, 8], [5, 10, 8, 2], [11, 4, 2, 8]].forEach(function (q) { P.R(c2, x + q[0] * (1 + z2 * 0.12), i + q[1] * (1 + z2 * 0.12), q[2], q[3]); }); }
      if (D.ph === 'wave') D.slots.forEach(function (q) { var c = q.n - (at / bf); if (c > 5.2 || c < -0.9 || q.done && c < 0) return; var f = Math.floor(c), u = c - f, hx = K.X(o.px + 5) + (c > 0 ? c : 0) * 36, hy = FL - 52 - Math.sin(u * Math.PI) * 12; if (q.done > 0) return; icon(K, P, q.m, hx, hy, q.done); });
      lab(D.ph === 'wave' ? D.hold ? D.teach ? 'IT IS AT YOU: PASS IT ON' : 'THEY WAIT FOR YOU' : D.teach ? 'HERE IT COMES' : 'PASS IT ON' : D.ph === 'turn' ? 'YOUR BEAT' : D.ph === 'march' ? 'EVERYBODY' : D.ph === 'in' ? 'THE WAVE' : '...', D.hold || D.ph === 'turn' ? '#ffe27a' : '#ffffff', y - 5); shrimp(P, mx + (n % 2 ? 60 - a * 120 : -60 + a * 120), y - 8 - hop, a > 0.1);
    }
    if (d.k === 'lead') { lab(o.own ? 'YOUR BEAT' : 'YOU LEAD', '#ffe27a', y - 8); for (i = 0; i < 12; i++) { x = mx - 66 + i * 12; P.R('#160f2c', x - 1, y + 7, 9, 9); P.R(i < D.n ? '#ff8aa4' : '#5a4a7a', x, y + 8, 7, 7); if (i < D.n) P.R('#ffd0d8', x + 1, y + 9, 3, 2); } shrimp(P, mx + (n % 2 ? 60 - a * 120 : -60 + a * 120), y - 12 - hop, a > 0.1); if (D.idle > 3 && D.ph === 'lead') icon(K, P, 'RUDJ'[n % 4], K.X(K.cx()), FL - 56 - hop * 0.6, 0); }
    if (D.ph === 'hush') { var z = Math.sin(t / 8) * 3; icon(K, P, 'J', K.X(K.cx()), FL - 60 + z, 1); lab('NOW', '#ffe27a', y + 18); }
  }

  /* ---- THE GROUND for both looks: rosy sand with a crust of salt, layers of shells below; the two hills behind lake 2 are salt through and through --------- */
  function tile(P, t, tx, ty, i, plain) {
    if (t === 7 || t === 2) return plain(P, t, tx, ty, i);
    var hill = tx >= 213 && tx <= 239, salt = hill && ty < 0, y0 = ty * 16, h = i.h, x, col = function (y) { var c = EARTH(P, Math.max(0, y)); if (salt) c = P.mix('#fff4f2', '#c8a0c0', clamp((y + 70) / 190, 0, 1)); return c; };
    for (x = 0; x < 16; x += i.slope ? 1 : 16) { var w = i.slope ? 1 : 16, top = i.slope ? 16 - i.slope(x) : 0; if (top >= 16) continue; for (var y = top; y < 16; y += 4) P.R(col(y0 + y), x, y, w, Math.min(4, 16 - y)); if (i.slope) { P.R(salt ? '#ffffff' : '#fff2ec', x, top, 1, 3); P.R(salt ? '#e8c8d8' : '#f0b4aa', x, top + 3, 1, 2); } }
    if (!i.slope) {
      for (x = 0; x < 16; x += 4) { var q = Math.round(7 + Math.sin((tx * 16 + x) / 30 + ty * 1.9) * 5); P.R(P.lit(col(y0 + q), 0.16), x, q, 4, 1); P.R(P.lit(col(y0 + q), -0.09), x, q + 1, 4, 2); }
      if (h % 6 === 1) { P.R(P.lit(col(y0), 0.5), 4 + h % 7, 11, 3, 1); P.R(P.lit(col(y0), 0.3), 5 + h % 7, 10, 1, 1); } if (h % 9 === 4) { x = 3 + h % 8; P.R(P.lit(col(y0), -0.25), x, 4, 5, 3); P.R(P.lit(col(y0), 0.35), x, 4, 4, 1); } if (h % 13 === 5) P.star('rgba(255,255,255,.8)', 8, 8, 1);
      if (i.u) { salt = salt || hill; P.R(salt ? '#e8c8d8' : '#f0b4aa', 0, 0, 16, 6); P.R(salt ? '#ffffff' : '#fff2ec', 0, 0, 16, 3); for (x = 0; x < 16; x += 4) P.R(salt ? '#e8c8d8' : '#f0b4aa', x + (h + x) % 3, 2, 2, 1); P.R('#ffffff', 0, 0, 16, 1); }
      if (i.l) P.R(P.lit(col(y0), 0.3), 0, 0, 1, 16); if (i.r) P.R(P.lit(col(y0), -0.3), 15, 0, 1, 16);
    }
    return true;
  }
  SEA.place(303, { water: 'dawn' }, function (scene, A) {
    var plain = scene.tile; scene.layers = []; scene.floor = { dry: '#6a4878', wet: '#8a6a98' }; scene.tile = function (P, t, tx, ty, i) { return i.wet && !(tx < 94 || tx > 123) && !i.slope && ty > 0 ? tile(P, t, tx, ty, i, plain) : tile(P, t, tx, ty, i, plain); };
    scene.sea = Object.assign({}, scene.sea, { pal: ['#ffdccc', '#eda0b0', '#b07ab4', '#6f5aa2', '#3f3a7c'], deep: 230, veil: ['#e08ab8', 0.12, 0.34, '#50408e'], ray: '#ffe8c8', rays: 0.2, lid: '#ffe0d6', line: '#fff6ee', far: [
      { p: 0.25, w: 648, y: 30, h: 330, paint: function (P, w) { A.reef(P, w, 130, 70, P.fade('#8a6ab0', 0.5), 6, P.fade('#ffb8c0', 0.35)); A.fishes(P, w, 26, 84, 14, P.fade('#5a4a94', 0.6), 3); } }, { p: 0.5, w: 648, y: 70, h: 360, paint: function (P, w) { A.reef(P, w, 160, 90, P.fade('#5f4e98', 0.55), 12, P.fade('#e8a0c0', 0.4)); } }] });
    return scene;
  });
})();
