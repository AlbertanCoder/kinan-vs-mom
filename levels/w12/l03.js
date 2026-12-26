/* WORLD 12, THE BAHAMAS (docs/BAHAMAS.md, docs/BAHAMAS-KIT.md). 12-3 THE SWIMMING PIGS: Exuma at bright noon. Ask Desmond first; then KICK throws a carrot, and a pig goes
   where the carrot goes. That is the whole game, and every pig turns it into something else:
     1  a pig beside a wall is a step;   2  a pig in the tide cut is a ferry (mind the posts, she does not);   3  a wet pig that climbs out shakes itself, and the rain tank
     fills: up goes the bathtub;   4  a piglet fits through every gate;   5  three pigs side by side are a bridge;   then all of it at once:
     a gull with very good manners borrows the whole bag, and now the CARROTS fly and the pigs run after them, with him on top; and the second rain tank has a hole in it.
     It needs a bigger pig.
   At the end nine pigs and a rope pull Dad's boat off the sand. Mom said it would move when pigs fly. Mom's chair: Mango was there first, and the hat suits him. */
(function () {
  var SEA = typeof self === 'undefined' ? null : self.KV_SEA;   /* (the checks in Node read only the data) */
  var ground = [], run = function (n, a, b) { for (var i = 0; i < n; i++) ground.push(Math.round((a + (b == null ? 0 : (b - a) * i / (n - 1))) * 2) * 8); };
  run(23, 7); run(3, 8, 10); run(11, 10); run(3, 9, 7); run(23, 7); run(5, 8, 12); run(49, 12); run(5, 11, 7); run(7, 7); run(4, 8, 11); run(4, 11); run(4, 10, 7);      /* the first beach, Biscuit's bay, the tide cut, the pool of the two (0-140) */
  run(76, 7); run(3, 8, 10); run(4, 10); run(3, 9, 7); run(20, 7);                                                                                                /* the rain tank, the chair, Button's garden, the channel (141-246) */
  run(5, 8, 12); run(49, 12); run(5, 11, 7); run(40, 7);                                                                                                          /* everything at once (247-345) */
  run(5, 8, 12); run(34, 12); run(5, 11, 7); run(2, 7); run(5, 8, 12); run(28, 12); run(5, 11, 7); run(18, 7);                                                      /* the sea, the sandbank that throws them up, the last beach (346-447) */

  var ROCK = [
    [37, 4, 43, 6], [37, 7, 39, 9], [44, 6, 46, 6],                                             /* the ledge without stairs */
    [153, 0, 162, 6], [163, 2, 166, 4], [167, 4, 170, 4], [163, 5, 163, 6],                    /* the cliff behind the rain tank, with a hollow under its steps */
    [272, 5, 274, 13],                                                                          /* the old pier */
    [318, 0, 328, 6], [329, 2, 331, 6], [332, 5, 334, 6]                                       /* the second cliff */
  ], TANK = [[145, 3, 145, 6], [310, 3, 310, 6]], DECK = [[87, 4, 89, 4]];

  var TALKS = [
    [4, 'DAD', 'I found us a boat! I parked it on the sand. Then the sea went home.'],
    [6, 'MOM', 'That boat will move when pigs fly.'],
    [14, 'KINAN', 'Can I ride the pigs?', null, 'hold'],
    [15, 'DESMOND', 'Good MORNING.', null, 'hold'],
    [16, 'KINAN', 'Good morning, sir. May I please ride the pigs?'],
    [17, 'DESMOND', 'Now THAT was a question. Here, carrots. A pig goes where the carrot goes.'],
    [23, 'DAD', 'Kinan! What do you call a pig who does karate?'],
    [25, 'KINAN', 'Dad. NOT in front of the pigs.'],
    [31, 'DESMOND', 'The stairs fell off last week. A pig is better than stairs. Stairs never say good morning.'],
    [54, 'DESMOND', 'That is the tide cut. Nobody swims through it. Dumpling does not swim through it either. She just goes.', null, 'now'],
    [57, 'KINAN', 'Good morning, Dumpling. You are... a very big pig.'],
    [58, 'DESMOND', 'She knows.'],
    [122, 'KINAN', 'Mr. Desmond? How did YOU get here?'],
    [123, 'DESMOND', 'I took the bridge.'],
    [124, 'KINAN', 'There is a BRIDGE?'],
    [125, 'DESMOND', 'You did not ask.'],
    [129, 'DESMOND', 'Salt and Pepper do everything together. When they come out of the water, stand well back.', null, 'now'],
    [178, 'MOM', 'There is a pig in my chair. In my hat.'],
    [180, 'DESMOND', 'That is Mango. He was here first. And the hat suits him.'],
    [182, 'MOM', 'It does. That is the worst part.'],
    [196, 'DESMOND', 'This is Button. No gate on this island can stop her. We tried. She thinks it is a game.', null, 'now'],
    [215, 'DESMOND', 'Button does not swim yet. She walks. On anything. On anybody.'],
    [217, 'KINAN', 'That one looks like a Harold.'],
    [219, 'DESMOND', 'That IS Harold.'],
    [228, 'KINAN', 'We walked over a bridge made of pigs.'],
    [230, 'DESMOND', 'Yes. And nobody asked Harold.'],
    [242, 'DESMOND', 'Now all of it at once. Mind the gulls. They have very good manners, and they steal.', null, 'now'],
    [307, 'KINAN', 'ANOTHER bathtub?'],
    [308, 'DESMOND', 'The first one was lonely.'],
    [319, 'KINAN', 'Button? How did you get up here?'],
    [320, 'DESMOND', 'Nobody knows how the pigs got here. The pigs know. They are not telling.'],
    [336, 'DAD', 'There you are! I already moved it. In my head.'],
    [338, 'DESMOND', 'Nine pigs, one rope. One carrot, one pull.', null, 'now'],
    [432, 'MOM', 'The boat moved. The pigs flew. May I sit down now?'],
    [434, 'DESMOND', 'Of course. Button, get out of the chair, please.'],
    [436, 'MOM', 'She is so small. And so asleep. ...I will stand.']
  ];

  KinanLevels.register({
    id: '12-3', world: 12, slot: 3, name: 'THE SWIMMING PIGS', theme: 302, up: 14, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: ground.length, heights: ground,
    spawn: { col: 3, row: 6 }, goal: { col: 441, row: 6 }, s2checkpoints: [[3, 7], [127, 7], [242, 7], [272, 5]],
    solid: ROCK.concat(TANK), tiles: {}, foes: [],
    candles: [
      [20, 5], [21, 4], [22, 5], [39, 2], [41, 2], [45, 3], [49, 5], [57, 4], [59, 4],
      [73, 5], [76, 3], [80, 2], [84, 3], [94, 4], [96, 3], [98, 2], [101, 3], [105, 5], [109, 3], [112, 2], [115, 3], [125, 5], [127, 5],
      [134, 6], [142, 4], [147, 2], [149, 1], [151, 2], [155, -3], [157, -4], [159, -3], [164, 0], [168, 2],
      [195, 4], [197, 3], [199, 4], [209, 4], [211, 3], [213, 4], [219, 5], [221, 4], [223, 4], [225, 5], [236, 4], [238, 4],
      [254, 5], [258, 2], [263, 3], [265, 2], [267, 3], [269, 5], [273, 2], [278, 5], [282, 2], [286, 3], [288, 2], [290, 3], [295, 5], [298, 4], [307, 4], [314, 0], [314, -2], [314, -4], [314, -6], [314, -8], [317, -10], [319, -7], [320, -3], [326, -3], [330, 0], [333, 3],
      [356, 6], [359, 6], [362, 6], [367, 4], [369, 3], [371, 4], [377, 6], [380, 6], [383, 6], [389, 5], [391, 5], [393, 3], [395, 1], [397, 0], [399, -1], [401, -1], [403, -1], [405, -1], [407, 0], [409, 2], [411, 4], [417, 6], [420, 6], [434, 4], [436, 4]
    ],
    goldenCandle: { col: 165, row: 6 },
    secrets: [{ kind: 'visible', col: 88, row: 3, prize: 'heart+candles' }, { kind: 'hidden', col: 165, row: 6, prize: 'GOLDEN CANDLE' }, { kind: 'skill', col: 240, row: 4, prize: 'heart+candles' }],
    talk: TALKS,
    sea: {
      breath: 1.3,
      water: [[23, 8, 39, 13], [63, 8, 121, 13], [129, 8, 140, 13], [146, 6, 152, 6], [217, 8, 226, 13], [247, 8, 305, 13], [311, 6, 317, 6], [346, 8, 429, 13]],
      hide: [[145, 3, 145, 6], [310, 3, 310, 6], [170, 5, 170, 6], [206, 1, 206, 6], [232, 1, 232, 6], [322, -6, 322, -1], [240, 4, 240, 4]],
      currents: [[70, 8, 113, 12, -4, 0], [254, 8, 271, 12, -4.2, 0], [275, 8, 298, 12, -4.2, 0], [354, 8, 382, 12, -4, 0]],
      grass: [[27, 35, 10, 10], [73, 79, 12, 18], [90, 96, 12, 22], [104, 110, 12, 16], [133, 136, 11, 9], [257, 262, 12, 20], [280, 288, 12, 18], [353, 362, 12, 16], [372, 380, 12, 22], [399, 407, 12, 18], [415, 422, 12, 14]],
      fish: [[31, 9, 'silver', 6], [78, 10, 'yellow', 7], [98, 10, 'blue', 8, 50], [110, 10, 'striped', 5], [260, 10, 'yellow', 6], [284, 10, 'parrot', 3], [294, 10, 'silver', 9], [364, 10, 'blue', 9, 60], [378, 11, 'orange', 6], [410, 10, 'yellow', 8, 60]],
      folk: [],
      things: THINGS(),
      toys: [
        ['exuma-talk', { at: [2, 446], must: [4, 14, 54, 129, 196, 242, 307, 319, 336, 432] }],   /* (these conversations are always held; the others only if they would not come too late) */
        ['exuma-pigs', { at: [12, 320], bag: 16, list: [
          ['BISCUIT', 'tan', 1, 29, 24.5, 36], ['DUMPLING', 'pink', 1.22, 61.4, 60, 124.6], ['SALT', 'white', 1, 131, 129, 144, 'pair'], ['PEPPER', 'black', 1, 134, 129, 144, 'pair'],
          ['PANCAKE', 'brown', 1, 175.4, 171.6, 177.6], ['BUTTON', 'spot', 0.58, 199, 194, 214.6], ['COCONUT', 'brown', 1, 219.4, 217.6, 225.6, 'bridge'], ['BISCUIT', 'tan', 1, 222, 217.6, 225.6, 'bridge'], ['HAROLD', 'grey', 1, 224.6, 217.6, 225.6, 'bridge'],
          ['DUMPLING', 'pink', 1.22, 248, 245, 270.4], ['PANCAKE', 'brown', 1.1, 279, 276.4, 307.4], ['BUTTON', 'spot', 0.58, 320, 318.6, 328]],
          slots: [219.1, 221.65, 224.2], posts: [[80], [92, 1], [98, 0, 2], [103, 0, 1], [111, 1], [258], [264, 1], [282], [287, 1], [293, 0, 1], [299, 0, 2]] }],   /* (2: only on Hard; 1: not on Easy) */
        ['exuma-thief', { at: [240, 316], sit: [245.6, 98], lamp: [273.6, 21], beach: 307.4, beam: [310.6, 38], legs: [[[270.2], [262.9, 252.6, 270.2], [262.9, 252.6, 268.9, 260.1, 270.2]], [[304], [291.9, 278.2, 304], [291.9, 283.6, 297.9, 289.1, 304]]] }],   /* (where he flies: Easy, Medium, Hard; a pig turns 1.4 before each, always in the middle between two posts) */
        ['exuma-gates', { at: [203, 216], list: [[206, 1, 6, 207.4, 214, 216], [232, 1, 6, 233.4, 239, 246], [322, -6, -1, 323.4, 328, 334]] }],
        ['exuma-tank', { at: [143, 153], list: [[146, 152, 100, 52], [311, 317, 100, 52, 318.8]], step: 12 }],
        ['exuma-dig', { at: [168, 172], col: 170, r0: 5, r1: 6 }],
        ['exuma-chair', { at: [181, 186], col: 184, end: 437 }],
        ['exuma-basket', { at: [238, 243], col: 240, row: 4 }],
        ['exuma-boat', { at: [340, 425], col: 342, ramp: [385, 391.4], land: 414, stop: 422 }],
        ['exuma-ground', { at: [430, 440] }]
      ]
    }
  });

  /* ---- WHAT STANDS THERE ------------------------------------------------------------------------------------------------------------------------- */
  function THINGS() {
    var A = SEA && SEA.art; if (!A) return [];
    var bush = function (P, x, y, r, f) { P.oval('#1f6a4a', x, y - r * 0.5, r * 1.3, r * 0.8); P.oval('#2f8f5a', x - 1, y - r * 0.62, r * 1.1, r * 0.64); P.oval('#5ab86a', x - r * 0.4, y - r * 0.85, r * 0.55, r * 0.3); for (var i = 0; i < r / 2; i++) P.R([f || '#ff6a9a', '#ffd24a', '#ffffff'][(i + (x | 0)) % 3], x - r + (i * 7 + x) % (r * 2), y - r * 0.4 - (i * 5) % (r * 0.7), 2, 2); };
    var sign = function (P, x, y, lines, w, c) { var h = lines.length * 7 + 5; P.R('#7a5230', x + 4, y - 12, 3, 12); P.R('#7a5230', x + w - 7, y - 12, 3, 12); P.R('#4a3420', x - 1, y - 13 - h, w + 2, h + 2); P.R(c || '#fff4dc', x, y - 12 - h, w, h); P.R('#ffffff', x, y - 12 - h, w, 1); lines.forEach(function (s, i) { P.text(s, x + Math.round((w - s.length * 4 + 1) / 2), y - 9 - h + i * 7, i % 2 ? '#c8405a' : '#1f5f8a', 1); }); };
    var picket = function (P, x, y, n, c) { P.R(P.lit(c, -0.25), x, y - 8, n * 6, 2); P.R(P.lit(c, -0.25), x, y - 4, n * 6, 1); for (var i = 0; i < n; i++) { P.R(c, x + i * 6, y - 11, 4, 11); P.R(P.lit(c, 0.4), x + i * 6, y - 11, 1, 11); P.R(c, x + i * 6 + 1, y - 12, 2, 1); } };
    var carrots = function (P, x, y, n) { P.oval('#8a5c34', x + n * 4, y, n * 5, 4); P.oval('#6e4526', x + n * 4, y + 1, n * 5, 3); for (var i = 0; i < n; i++) { P.R('#ff8a2a', x + i * 8 + 1, y - 4, 4, 3); P.ln('#3f9a4a', x + i * 8 + 3, y - 5, x + i * 8, y - 11, 1); P.ln('#5fc05a', x + i * 8 + 3, y - 5, x + i * 8 + 3, y - 13, 1); P.ln('#3f9a4a', x + i * 8 + 3, y - 5, x + i * 8 + 6, y - 11, 1); } };
    var brolly = function (P, x, y, c) { P.R('#8a6a4a', x, y - 44, 2, 44); P.poly('#5a2a2a', [x - 25, y - 38, x + 1, y - 54, x + 27, y - 38]); for (var i = 0; i < 5; i++) P.poly(i % 2 ? '#fff8ea' : c, [x - 24 + i * 10, y - 39, x + 1, y - 53, x - 14 + i * 10, y - 39]); };
    var boatUp = function (P, x, y, c) { P.poly('#23344a', [x - 30, y, x - 24, y - 12, x + 22, y - 13, x + 32, y]); P.poly(c, [x - 27, y - 1, x - 22, y - 11, x + 21, y - 12, x + 29, y - 1]); P.R(P.lit(c, 0.35), x - 21, y - 11, 42, 2); P.R('#fff8ea', x - 26, y - 4, 54, 2); };
    var list = [
      /* the original look only: from high up (the bathtub in the sky) one sees over the foot of the far picture, and there was bare earth under it. The sea goes on */
      { at: [0, 0], w: 448 * 16, h: 224, in: 'back', live: function (P, t, K) { if (K.camY > -30 || K.L.th && K.L.th.lk) return; var y = 176 + Math.round(-K.camY * 0.4) + K.camY, x = K.camX - 8, w = K.W + 16, end = 133; for (var i = 0; i < 12; i++) { var h = Math.min(14, end - y - i * 14); if (h > 0) P.R(P.mix('#34aabb', '#1c7f9c', Math.min(1, i / 8)), x, y + i * 14, w, h); } for (i = 0; i < 12; i++) { var q = (((i * 71 + Math.sin(t / 90 + i) * 5 - K.camX * 0.55) % w) + w) % w; if (y + 5 + (i * 29) % 96 < end) P.R(i % 3 ? 'rgba(190,240,240,.28)' : 'rgba(14,90,120,.3)', x + q, y + 5 + (i * 29) % 96, 14 + (i * 7) % 16, 1); } } },
      /* the first beach: Desmond's house, his carrots, the sign everybody ought to read */
      { at: [0, 7], w: 400, h: 1, m: [20, 110, 40, 4], in: 'back', paint: function (P) { var y = 111; A.palm(P, 26, y + 2, 84, -16); A.palm(P, 80, y + 2, 62, 14); A.house(P, 196, y, 74, 40, { wall: '#ffd35c', roof: '#ff8a7a', door: '#2f8a9a', shut: '#2f8a9a', trim: '#ffffff', porch: true }); sign(P, 300, y, ['GOOD MORNING', 'ASK FIRST'], 56); carrots(P, 366, y - 1, 6); A.palm(P, 184, y + 2, 78, -14); A.palm(P, 372, y + 2, 70, 18); bush(P, 168, y, 13); bush(P, 120, y, 11); brolly(P, 104, y, '#ff7a6a'); } },
      /* the stairs that fell off */
      { at: [33, 8], w: 60, h: 40, m: [10, 40, 0, 0], in: 'back', paint: function (P) { var i; for (i = 0; i < 4; i++) { P.ln('#4a3420', 12 + i * 13, 74 - i * 7, 24 + i * 13, 70 - i * 9, 4); P.ln('#b98a56', 12 + i * 13, 73 - i * 7, 24 + i * 13, 69 - i * 9, 2); } P.ln('#6e4a2c', 8, 78, 60, 40, 2); P.R('#6e4a2c', 66, 8, 3, 34); P.R('#6e4a2c', 66, 60, 3, 18); } },
      { at: [38, 4], w: 100, h: 1, m: [10, 90, 20, 4], in: 'back', paint: function (P) { var y = 91; bush(P, 24, y, 9); A.palm(P, 70, y, 60, 12); sign(P, 78, y, ['MIND THE', 'STAIRS'], 38); P.ln('#c8405a', 80, y - 24, 114, y - 14, 1); } },
      /* the second beach: the dinghy, the sign, the wind sock that shows where the water goes */
      { at: [47, 7], w: 256, h: 1, m: [10, 110, 20, 4], in: 'back', paint: function (P) { var y = 111; A.palm(P, 34, y + 2, 78, 14); A.palm(P, 58, y + 2, 58, -12); bush(P, 82, y, 13); boatUp(P, 112, y, '#3fb0b0'); sign(P, 150, y, ['TIDE CUT', 'NO SWIMMING', 'PIGS: FINE'], 54); A.palm(P, 246, y + 2, 72, 16); } },
      /* after the cut */
      { at: [120, 7], w: 144, h: 1, m: [0, 110, 20, 4], in: 'back', paint: function (P) { var y = 111; A.palm(P, 26, y + 2, 82, -12); A.palm(P, 92, y + 2, 64, 14); sign(P, 44, y, ['BRIDGE', 'THIS WAY'], 38); } },
      { at: [139, 7], w: 90, h: 1, m: [0, 110, 0, 4], in: 'back', paint: function (P) { var y = 111; bush(P, 18, y, 10); P.R('#c98a5a', 52, y - 70, 6, 70); P.R('#e8b080', 53, y - 70, 2, 70); P.R('#c98a5a', 52, y - 74, 60, 6); P.R('#e8b080', 52, y - 74, 60, 2); } },
      /* on the first cliff */
      { at: [153, 0], w: 160, h: 1, m: [10, 110, 20, 4], in: 'back', paint: function (P) { var y = 111; A.house(P, 54, y, 62, 36, { wall: '#ff9db0', roof: '#fff4e0', door: '#5a7ad0', shut: '#ffffff', trim: '#ffffff' }); A.palm(P, 40, y + 2, 70, -14); A.palm(P, 140, y + 2, 76, 16); bush(P, 128, y, 14); bush(P, 24, y, 10); } },
      { at: [163, 2], w: 130, h: 1, m: [0, 40, 0, 4], in: 'back', paint: function (P) { bush(P, 30, 41, 11); bush(P, 56, 41, 8, '#ffb04a'); } },
      /* Mom's place, Button's garden */
      { at: [171, 7], w: 730, h: 1, m: [0, 110, 20, 4], in: 'back', paint: function (P) { var y = 111; A.palm(P, 150, y + 2, 88, 14); A.palm(P, 286, y + 2, 70, 14); brolly(P, 262, y, '#2f9ab0'); bush(P, 172, y, 12); bush(P, 292, y, 14); A.palm(P, 336, y + 2, 78, 14); A.house(P, 392, y, 70, 38, { wall: '#9be0c8', roof: '#ff8a5a', door: '#c8405a', shut: '#ffffff', trim: '#ffffff', porch: true }); picket(P, 354, y, 5, '#ffffff'); picket(P, 474, y, 13, '#ffffff'); bush(P, 512, y, 12); carrots(P, 586, y - 1, 4); picket(P, 632, y, 10, '#ffffff'); bush(P, 646, y, 11); A.palm(P, 700, y + 2, 74, -12); } },
      { at: [226, 7], w: 350, h: 1, m: [0, 110, 0, 4], in: 'back', paint: function (P) { var y = 111; bush(P, 24, y, 12); sign(P, 36, y, ['ALSO BUTTONS', 'GATE'], 50); picket(P, 118, y, 14, '#ffffff'); bush(P, 160, y, 14); A.palm(P, 206, y + 2, 84, 12); P.ln('#c8b48a', 224, 30, 224, 40, 1); bush(P, 262, y, 12); A.palm(P, 284, y + 2, 70, 14); boatUp(P, 304, y, '#ff8a9a'); } },
      /* the old pier with its lamp */
      { at: [272, 5], w: 48, h: 1, m: [10, 60, 10, 4], in: 'back', paint: function (P) { var y = 61; P.R('#3a4a5a', 34, y - 44, 3, 44); P.R('#3a4a5a', 28, y - 46, 15, 3); P.R('#23344a', 30, y - 57, 11, 11); P.R('#fff0b0', 31, y - 56, 9, 9); P.R('#ffd24a', 33, y - 54, 5, 6); P.R('#23344a', 29, y - 59, 13, 2); P.oval('#8a6a4a', 50, y - 3, 6, 4); P.oval('#6e4a2c', 50, y - 3, 3, 2); } },
      { at: [301, 7], w: 160, h: 1, m: [0, 110, 0, 4], in: 'back', paint: function (P) { var y = 111; A.palm(P, 66, y + 2, 84, -12); bush(P, 92, y, 13); bush(P, 116, y, 9, '#ffb04a'); P.R('#c98a5a', 132, y - 70, 6, 70); P.R('#e8b080', 133, y - 70, 2, 70); P.R('#c98a5a', 132, y - 74, 28, 6); P.R('#e8b080', 132, y - 74, 28, 2); } },
      { at: [318, 0], w: 180, h: 1, m: [10, 110, 20, 4], in: 'back', paint: function (P) { var y = 111; A.palm(P, 30, y + 2, 66, -14); bush(P, 48, y, 12); picket(P, 92, y, 6, '#ffffff'); bush(P, 140, y, 14); A.palm(P, 164, y + 2, 84, 16); } },
      { at: [329, 2], w: 90, h: 1, m: [0, 40, 0, 4], in: 'back', paint: function (P) { bush(P, 22, 41, 10); } },
      /* where the boat sits */
      { at: [334, 7], w: 190, h: 1, m: [0, 110, 0, 4], in: 'back', paint: function (P) { var y = 111; A.palm(P, 74, y + 2, 84, 14); bush(P, 92, y, 11); sign(P, 14, y, ['NO PARKING', 'THE SEA'], 46); } },
      /* the bank in the sea, and the last beach */
      { at: [385, 7], w: 110, h: 1, m: [0, 90, 0, 4], in: 'back', paint: function (P) { A.palm(P, 96, 92, 54, -14); bush(P, 84, 92, 9); } },
      { at: [427, 7], w: 336, h: 1, m: [0, 110, 0, 4], in: 'back', paint: function (P) { var y = 111; A.palm(P, 44, y + 2, 82, -16); A.palm(P, 118, y + 2, 72, 14); bush(P, 66, y, 13); A.house(P, 250, y, 74, 40, { wall: '#c9a8f0', roof: '#ff8a7a', door: '#fff4dc', shut: '#ffffff', trim: '#ffffff', porch: true }); A.palm(P, 244, y + 2, 92, 14); bush(P, 206, y, 15); bush(P, 326, y, 12); P.hang('#fff4dc', 122, y - 42, 238, y - 48, 14, 7, function (x, q, k) { P.poly(['#ff7a6a', '#ffd24a', '#2f9ab0'][k % 3], [x - 3, q, x + 3, q, x, q + 6]); }); } }
    ];
    /* THE BRIDGE. It has always been there. (Far behind the tide cut: Desmond walks over it while he fights his way across) */
    list.push({ at: [62, 4], w: 960, h: 60, m: [0, 30, 0, 10], in: 'back', paint: function (P, w) { var x, C = '#c9a98a', D = '#a08a80', L = '#ecd4b4'; for (x = 6; x < w; x += 46) { P.R(D, x, 34, 4, 60); P.R(D, x + 7, 36, 2, 58); P.R(L, x, 34, 1, 60); } P.R(D, 0, 36, w, 3); P.R(C, 0, 32, w, 4); P.R(L, 0, 32, w, 1); for (x = 2; x < w; x += 23) P.R(C, x, 22, 2, 10); P.R(C, 0, 22, w, 1); P.R(L, 0, 21, w, 1); for (x = 0; x < w; x += 5) P.R(P.fade(D, 0.5), x, 33, 1, 3); } });
    list.forEach(function (o) { var p = o.paint, m = o.m || [0, 0, 0, 0]; if (!p) return; o.m = [m[0] + 36, m[1], m[2] + 36, m[3]]; o.paint = function (P, w, h, paper) { P.g.translate(-m[0], -m[1]); p(P, w + m[0] + m[2], h + m[1] + m[3], paper); }; });   /* (36 more on both sides: a palm's leaves reach over the edge of its picture) */
    return list;
  }

  if (!SEA) return;
  var A = SEA.art;

  /* ---- THE GROUND: white sand, and honey-coloured stone under it with the shells of a very old sea --------------------------------------------------------- */
  function vh(a, b) { var n = Math.imul(a, 374761393) + Math.imul(b, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }
  function vn(x, y) { var i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (vh(i, j) * (1 - u) + vh(i + 1, j) * u) * (1 - v) + (vh(i, j + 1) * (1 - u) + vh(i + 1, j + 1) * u) * v; }
  var DRY = ['#a98c6c', '#c2a37c', '#d8bc90', '#e8d2a8', '#f5e6c4', '#fffaf0'], WET = ['#6d99a0', '#83b0b2', '#9cc6c2', '#b8d9d0', '#d3ebe0', '#f2fff8'];
  function top(c) { return ground[Math.max(0, Math.min(ground.length - 1, c))]; }
  function sand(x) { var c = Math.floor(x / 16), f = x / 16 - c; return top(c - 1) + (top(c) - top(c - 1)) * f; }   /* (the height of the ground at x) */
  function inRock(c, r) { return ROCK.some(function (q) { return c >= q[0] && c <= q[2] && r >= q[1] && r <= q[3]; }); }
  function bed(x) { return sand(x) + 30 + vn(x / 23, 3) * 20; }
  function tone(x, y) {   /* the stone: soft clouds, small holes, a line of shells now and then */
    var n = vn(x / 31, y / 17) * 0.6 + vn(x / 9 + 5, y / 7) * 0.4, k = Math.max(1, Math.min(4, Math.floor(n * 5.4 - 0.1))); if (vn(x / 4 + 60, y / 3.4 + 9) < 0.1) return 0; var w = (y + vn(x / 60, 8) * 26) / 34, f = w - Math.floor(w); if (f < 0.07) return vh(x >> 1, Math.floor(w)) < 0.55 ? 5 : k; return k; }
  function rock(P, tx, ty, i) {
    var C = i.wet ? WET : DRY, X = tx * 16, Y = ty * 16, x, y, L = [], R = [], h; for (y = 0; y < 16; y++) { var a = 0, b = 16, wv = !i.wet && ty > 4 ? 0 : 0; void wv; if (i.l) { a = vn((Y + y) / 5, tx) * 2.6; if (i.u && y < 6) a += (6 - y) * (6 - y) * 0.17; } if (i.r) { b = 16 - vn((Y + y) / 5, tx + 50) * 2.6; if (i.u && y < 6) b -= (6 - y) * (6 - y) * 0.17; } L.push(Math.round(a)); R.push(Math.round(b)); }
    for (y = 0; y < 16; y += 2) for (x = 0; x < 16; x += 2) { var c = C[tone(X + x, Y + y)]; for (var q = y; q < y + 2; q++) { a = Math.max(x, L[q]); b = Math.min(x + 2, R[q]); if (b > a) P.R(c, a, q, b - a, 1); } }
    if (i.u) for (x = 0; x < 16; x++) { h = 2 + Math.round(vn((X + x) / 4, ty + 3) * 2.4); for (y = 0; y < h; y++) if (x >= L[y] && x < R[y]) P.R(C[5], x, y, 1, 1); if (!i.wet) { h = 3 + Math.round(vn((X + x) / 3, 77) * 5); if (x >= L[0] && x < R[0]) { P.R('#46a862', x, 0, 1, h); P.R('#8ad86a', x, 0, 1, 2); P.R('#2f7a4a', x, h - 1, 1, 1); } } }
    if (i.d) for (x = 0; x < 16; x++) { h = 2 + Math.round(vn((X + x) / 4, ty + 8) * 3); P.R(C[0], x, 16 - h, 1, h); } if (i.l) for (y = i.u ? 3 : 0; y < 16; y++) P.R(C[4], L[y], y, 1, 1); if (i.r) for (y = i.u ? 3 : 0; y < 16; y++) P.R(C[0], R[y] - 2, y, 2, 1); return true;
  }
  function deeper(P, x, y, X, Y, e, u) { var d = Y - e; if (d < 0) { if (d > -8 && vn(X / 3, Y / 3) < 0.28) P.R((u ? WET : DRY)[3], x, y, 2, 2); return; } var C = u ? WET : DRY; P.R(d < 2 ? C[0] : d < 4 ? C[5] : C[tone(X, Y)], x, y, 2, 2); }
  function under(P, tx, ty, i) { var X = tx * 16, Y = ty * 16; if (Y + 16 < top(tx) + 20) return; for (var x = 0; x < 16; x += 2) { var e = bed(X + x); for (var y = 0; y < 16; y += 2) { var u = i.damp ? i.damp(x, y) : 0; deeper(P, x, y, X + x, Y + y, e, u > 0.18 + vn((X + x) / 13, (Y + y) / 9) * 0.6); } } if (Y > top(tx) + 60 && vh(tx * 5 + 2, ty * 3) < 0.13) { var C = i.damp && i.damp(8, 8) > 0.5 ? WET : DRY, k = vh(tx, ty * 7) * 3 | 0; if (k === 0) { P.R(C[5], 4, 5, 7, 1); P.R(C[5], 3, 6, 1, 5); P.R(C[5], 11, 6, 1, 4); P.R(C[5], 4, 11, 5, 1); P.R(C[5], 9, 8, 1, 3); P.R(C[5], 6, 8, 3, 1); } else if (k === 1) { for (var n = -2; n <= 2; n++) P.ln(C[5], 8, 12, 8 + n * 3, 4 + Math.abs(n), 1); } else { P.oval(C[0], 8, 8, 5, 3); P.oval(C[5], 7, 7, 3, 1); } } }
  var OPEN = { '206,7': 1, '232,7': 1, '170,7': 1, '322,0': 1 };   /* (the ground under the gates and under Pancake's sand) */
  function buried(P, c) {   /* (what an upright phone sees deep in the stone: somebody parked here before) */
    var g = P.g, L = '#fff6e0', D = 'rgba(70,60,70,.55)'; if (c === 42) { g.save(); g.translate(64, 74); g.rotate(0.24); P.poly(D, [-50, -12, 50, -14, 40, 10, -40, 10]); P.poly('#c9bca4', [-48, -11, 48, -13, 38, 8, -38, 8]); P.R('#b0a28c', -44, -4, 86, 2); P.text('SUNK', -8, -1, '#6a5a5a', 1); g.restore(); }
    else if (c % 5 === 2) { var x = 60, y = 84; P.oval(D, x, y, 22, 14); P.oval('#d8ccb4', x, y, 20, 12); for (var i = 0; i < 5; i++) P.ln(L, x - 14 + i * 7, y - 9, x - 18 + i * 8, y + 9, 1); P.poly('#d8ccb4', [x + 16, y - 6, x + 40, y, x + 16, y + 7]); P.poly('#b8a890', [x - 8, y + 2, x + 12, y + 1, x + 4, y + 9]); }
    else if (c % 5 === 4) { x = 70; y = 60; P.R(D, x - 3, y, 7, 46); P.R('#c4b69e', x - 2, y, 5, 45); P.R('#c4b69e', x - 14, y + 8, 29, 4); P.oval('#c4b69e', x, y - 4, 7, 7); P.oval('#7f98a0', x, y - 4, 3, 3); P.ln('#c4b69e', x, y + 45, x - 20, y + 30, 4); P.ln('#c4b69e', x, y + 45, x + 20, y + 30, 4); }
  }
  var CELLAR = {};
  function cellar(K, c, ahead) { return SEA.part(CELLAR, c, 128, 420, 16, function (P, i) { var W = [[23, 40], [63, 122], [129, 141], [217, 227], [247, 306], [346, 430]]; for (var x = i * 8; x < i * 8 + 8; x += 2) { var X = c * 128 + x, e = bed(X), out = Math.min.apply(0, W.map(function (w) { return Math.max(0, w[0] * 16 - X, X - w[1] * 16); })); for (var y = 0; y < 420; y += 2) { var u = Math.max(0, Math.min(1, (199 + y * 0.3 - out) / 84)) > 0.18 + vn(X / 13, (240 + y) / 9) * 0.6; deeper(P, x, y, X, 240 + y, e, u); } } }, function (P) { buried(P, c); var g = P.g, q = g.createLinearGradient(0, 0, 0, 420); q.addColorStop(0, 'rgba(40,40,66,0)'); q.addColorStop(1, 'rgba(24,30,56,.6)'); g.globalCompositeOperation = 'source-atop'; g.fillStyle = q; g.fillRect(0, 0, 128, 420); }, !ahead).c; }
  /* the ground that comes next, one strip a picture */
  function soonCellar(K) { for (var c = Math.floor(K.camX / 128), z = Math.ceil(K.W / 128) + 2, i = 0; i < z + 3; i++) { var n = c + (i < z ? i : z - i - 1), e = CELLAR[n]; if (!e || e.i < e.n) { cellar(K, n, true); return; } } }
  SEA.toy('exuma-ground', { build: function () { return {}; }, mid: function (o, K) { soonCellar(K); if (K.camY + K.H < 241) return; for (var c = Math.floor(K.camX / 128); c <= (K.camX + K.W) / 128; c++) K.ctx.drawImage(cellar(K, c), Math.round(c * 128 - K.camX), 240); } });

  /* ---- THE PLACE: noon. The sea is so clear that it is hardly there; low islands, sandbanks that shine through, boats that hang over their own shadow ------------ */
  SEA.place(302, { water: 'turquoise', sun: [240, 24], ground: { stone: ['#fff2d6', '#e4cda0', '#b09468'] } }, function (scene) {
    var dune = scene.tile; scene.tile = function (P, t, tx, ty, i) { if (OPEN[tx + ',' + ty]) i = Object.assign({}, i, { u: true }); var foot = ty > 6 && tx > 37 && tx < 40; if (!i.slope && t !== 7 && !foot && inRock(tx, ty)) return rock(P, tx, ty, i); var ok = dune(P, t, tx, ty, i); if (!i.slope && t !== 7) { under(P, tx, ty, i); if (foot) for (var y = 0; y < 16; y += 2) { var e = Math.round(606 + vn((ty * 16 + y) / 7, 4) * 26 + (ty * 16 + y - 112) * 0.3 - tx * 16); if (e > 0) P.clip(0, y, Math.min(16, e), 2, function () { rock(P, tx, ty, i); }); } } return ok; };
    var cay = function (P, x, y, w, n, seed) { var r = P.rnd(seed), i; P.poly('#fff8e4', [x - 8, y, x + 6, y - 5, x + w - 6, y - 5, x + w + 10, y]); A.isle(P, x + 4, y - 3, w - 8, '#5ab88a'); for (i = 0; i < w / 15; i++) A.palm(P, x + 14 + i * 14 + r(5), y - 7 - r(3), 14 + r(9), r(-4, 4), { leaf: '#3a9a6a' }); for (i = 0; i < n; i++) { var hx = x + w * 0.24 + i * 25, c = ['#ffb0a0', '#ffe08a', '#a8e0d8', '#d8b8f0'][(i + seed) % 4]; P.R(P.lit(c, -0.2), hx, y - 15, 15, 11); P.R(c, hx, y - 15, 12, 11); P.poly('#fff6e8', [hx - 2, y - 15, hx + 6, y - 21, hx + 17, y - 15]); P.R('#4a7a90', hx + 2, y - 12, 3, 3); P.R('#e87a6a', hx + 7, y - 12, 3, 8); } };
    scene.layers = [
      { p: 0.03, w: 900, y: 0, h: 80, paint: function (P) { A.sun(P, 240, 40, 13); } },
      { p: 0.06, w: 820, y: 0, h: 84, drift: 0.04, paint: function (P) { [[20, 40, 96], [150, 58, 50], [262, 46, 70], [420, 36, 110], [566, 56, 58], [668, 42, 88]].forEach(function (q) { A.cloud(P, q[0], q[1], q[2]); }); } },
      { p: 0.12, w: 840, y: 20, h: 180, paint: function (P, w) { cay(P, 40, 54, 130, 2, 3); cay(P, 320, 54, 90, 0, 8); cay(P, 560, 54, 170, 3, 5); A.water(P, w, 52, 200, ['#7deee0', '#4cd8dc', '#38c0d8'], 4); [[100, 70, 150], [420, 82, 200], [700, 74, 120]].forEach(function (q) { P.oval('rgba(236,255,240,.5)', q[0], q[1], q[2] / 2, 3); P.oval('rgba(255,250,226,.6)', q[0] + 6, q[1], q[2] / 3, 1.4); }); A.sloop(P, 236, 62, 0.5, { stripe: '#ff8a7a' }); A.sloop(P, 492, 64, 0.62, {}); } },
      { p: 0.26, w: 1000, y: 40, h: 160, paint: function (P, w) { P.g.save(); cay(P, 120, 48, 210, 4, 11); cay(P, 640, 48, 150, 2, 14); P.g.restore(); A.water(P, w, 46, 160, ['#8af2e2', '#5ce0dc', '#46cad8'], 9); [[60, 62, 240], [470, 74, 300], [850, 60, 200]].forEach(function (q) { P.oval('rgba(240,255,236,.55)', q[0], q[1], q[2] / 2, 5); P.oval('rgba(255,251,232,.7)', q[0] + 12, q[1] - 1, q[2] / 3, 2); }); [[430, 60, '#ff8a9a'], [560, 70, '#ffd35c'], [930, 66, '#ffffff']].forEach(function (q) { P.oval('rgba(20,110,130,.35)', q[0] + 2, q[1] + 11, 16, 2); A.dinghy(P, q[0], q[1], 30, q[2]); }); } }
    ];
    scene.sea = Object.assign({}, scene.sea, { pal: ['#d8fff0', '#9df4e4', '#62e0dc', '#38bcd2', '#2398c0'], deep: 170, rays: 0.16, net: 0.5, veil: ['#6ff0e0', 0.05, 0.2, '#1f9ab8'], far: [
      { p: 0.4, w: 700, y: 120, h: 300, paint: function (P, w) { for (var x = 0; x < w; x += 2) { var y = 40 + Math.sin(x / w * 12.566) * 6 + Math.sin(x / w * 31.4) * 3; P.R('rgba(226,252,226,.4)', x, y, 2, 260); P.R('rgba(255,255,240,.5)', x, y, 2, 2); } var r = P.rnd(5); for (var i = 0; i < 26; i++) { var gx = r(w), gy = 46 + r(6); for (var k = -3; k < 4; k++) P.ln('rgba(52,150,132,.45)', gx + k * 2, gy, gx + k * 3 + r(-2, 2), gy - 8 - r(8), 1); } A.fishes(P, w, 24, 40, 9, 'rgba(36,140,168,.4)', 3); } },
      { p: 0.66, w: 820, y: 130, h: 300, paint: function (P, w) { for (var x = 0; x < w; x += 2) { var y = 52 + Math.sin(x / w * 6.283 * 3 + 1) * 7; P.R('rgba(250,252,226,.5)', x, y, 2, 250); P.R('rgba(255,255,248,.6)', x, y, 2, 2); } var r = P.rnd(9); for (var i = 0; i < 14; i++) { x = r(w); P.oval('rgba(196,160,130,.5)', x, 60 + r(5), 5 + r(6), 3); } } }
    ] });
    scene.floor = { dry: '#f0d8a4', wet: '#fffbea' };
  });

  /* ---- A PIG. Painted at its own size (k), so that every pixel is where it belongs. She looks to the right; feet at (27, 37), back 22 above them ------------ */
  var COAT = { tan: ['#f2bd94', '#d8926a', '#ffe0c4', '#ffb0a0', null], pink: ['#ff9fb4', '#e06f8c', '#ffd0d8', '#ff7f9c', null], white: ['#fff1ea', '#e0b8b0', '#ffffff', '#ffb0b8', null], black: ['#514a5c', '#332c3e', '#7a7088', '#c88a98', null], brown: ['#b0704c', '#7e4a32', '#d89a70', '#e8a08c', '#fff0e0'], grey: ['#c0b0b4', '#94848c', '#e4d8da', '#f0a0a8', null], spot: ['#ffc4ba', '#e6938e', '#ffe4dc', '#ff94a0', '#6a4a50'] };
  function pigPic(K, coat, pose, fr, k) {
    return K.pic('pig' + coat + pose + fr + k, Math.ceil(60 * k) + 6, Math.ceil(46 * k) + 8, function (P) {
      var C = COAT[coat], c = C[0], d = C[1], l = C[2], sn = C[3], sp = C[4], O = coat === 'black' ? '#1b1624' : '#5a2c34', oy = 8, X = function (x) { return 3 + x * k; }, Y = function (y) { return oy + (y - 2) * k; }, big = k < 0.7 ? 1.24 : 1, i;
      var oval = function (q, x, y, rx, ry) { P.oval(q, X(x), Y(y), rx * k, ry * k); }, poly = function (q, a) { P.poly(q, a.map(function (v, j) { return j % 2 ? Y(v) : X(v); })); }, leg = function (x, y, a, q, len) { var sx = X(x), sy = Y(y), ex = sx + Math.sin(a) * len * k, ey = sy + Math.cos(a) * len * k; P.ln(O, sx, sy, ex, ey, Math.max(3, Math.round(6 * k))); P.ln(q, sx, sy, ex, ey - 0.5, Math.max(2, Math.round(4 * k))); P.R('#4a2a30', ex - 2 * k, ey - 1, Math.max(2, 4 * k), Math.max(1, 2 * k)); };
      var w = Math.sin(fr * 1.571), v = Math.cos(fr * 1.571), swim = pose === 'swim', fly = pose === 'fly', eat = pose === 'eat', hx = 40, hy = swim ? 15 : eat ? 25 + (fr % 2) * 1.6 : fly ? 17 : 18.5, by = 23, L = swim ? [0.9 * w - 0.2, -0.9 * w - 0.1, 0.9 * v + 0.35, -0.9 * v + 0.45] : fly ? [-1.15 - w * 0.12, -1.0 + w * 0.12, 1.25 + v * 0.1, 1.1 - v * 0.1] : pose === 'walk' ? [w * 0.62, -w * 0.62, -w * 0.55, w * 0.55] : pose === 'sleep' ? [1.15, 1.35, 1.0, 1.25] : [0, 0, 0, 0], len = swim ? 8 : pose === 'sleep' ? 7.5 : 8.5;
      /* the far legs, the tail */
      leg(17, 28, L[1], P.lit(d, -0.12), len); leg(34, 28, L[3], P.lit(d, -0.12), len); var tw = pose === 'walk' || swim ? w : 0; P.ln(O, X(9), Y(20), X(5), Y(17 + tw), 2); P.ln(O, X(5), Y(17 + tw), X(4), Y(20 + tw), 2); P.ln(O, X(4), Y(20 + tw), X(8), Y(21 + tw), 2); P.ln(sn, X(9), Y(20), X(5), Y(17 + tw), 1); P.ln(sn, X(5), Y(17 + tw), X(4), Y(20 + tw), 1);
      /* the body */
      P.oval(O, X(24), Y(by), 16.4 * k + 1, 9 * k + 1); oval(d, 24, by, 16.4, 9); oval(c, 24, by - 1.2, 16, 7.8); oval(l, 22, by - 5, 10, 2.4); oval(d, 15, by + 2, 6, 5); oval(c, 15, by + 1, 5.6, 4.8);
      if (sp && coat === 'brown') { for (i = -8; i <= 8; i++) { var f = Math.sqrt(1 - i * i / 82) * 1; P.R(sp, X(29 - Math.abs(i) * 0.1), Y(by - 0.6 + i * 0.96), 5 * k * f + 1, k + 0.6); } } else if (sp) { oval(sp, 18, by - 3, 4, 3); oval(sp, 28, by + 2, 3, 2.4); oval(sp, 12, by + 3, 2, 1.8); }
      leg(13, 28, L[0], c, len); leg(31, 28, L[2], c, len); oval(c, 14, 27, 4.4, 3.4); oval(c, 31, 27, 4, 3.2);
      /* the head */
      var r = 7.6 * big; if (k < 0.7) { hx = 38; hy -= 3; } P.oval(O, X(hx), Y(hy), r * k + 1, r * 0.94 * k + 1); oval(d, hx, hy, r, r * 0.94); oval(c, hx, hy - 0.8, r - 0.4, r * 0.94 - 1); oval(l, hx - 1, hy - r * 0.55, r * 0.5, r * 0.2); if (coat === 'spot') oval(sp, hx - 2, hy - 1.6, 3.2, 3);
      var nx = hx + r * 0.92; P.oval(O, X(nx), Y(hy + 2), 4.2 * k + 1, 4.4 * k + 1); oval(sn, nx, hy + 2, 4.2, 4.4); oval(P.lit(sn, 0.25), nx - 0.4, hy + 0.4, 2.6, 1.6); P.R(O, X(nx + 0.6), Y(hy + 0.8), Math.max(1, k), Math.max(1, 2 * k)); P.R(O, X(nx + 2.8), Y(hy + 0.8), Math.max(1, k), Math.max(1, 2 * k));
      if (eat && fr % 2) P.R(O, X(hx + 2), Y(hy + 5.5), 5 * k, 1); else P.ln(O, X(hx + 1), Y(hy + 4.4), X(hx + 5), Y(hy + 5.6), 1); oval(P.fade('#ff7a90', 0.5), hx - 0.4, hy + 3, 2, 1.4);
      var ex = X(hx + 2.4), ey = Y(hy - 1.8); if (pose === 'sleep' || (pose === 'stand' && fr === 1) || eat) { P.R(O, ex - 1, ey, Math.max(3, 3 * k), 1); } else { P.R('#1b1220', ex, ey - 1, Math.max(2, 2 * k), Math.max(2, 3 * k)); P.R('#ffffff', ex + 1, ey - 1, 1, 1); if (fly) P.oval('#ffffff', ex + 1, ey, 3 * k, 3 * k), P.R('#1b1220', ex + 1, ey - 1, 2, 2); }
      var e = fly ? -6 : tw * 1.2; poly(O, [hx - 7 * big, hy - 3, hx - 5 * big, hy - 11 * big, hx + 1.4, hy - 6 * big, hx - 3 + e * 0.2, hy + 0.8]); poly(d, [hx - 5.6 * big, hy - 3.6, hx - 4.4 * big, hy - 9 * big, hx + 0.2, hy - 5.6 * big, hx - 3.2 + e * 0.2, hy - 0.8]); poly(sn, [hx - 4.4 * big, hy - 4, hx - 4 * big, hy - 7.4 * big, hx - 1.2, hy - 5.2 * big]);
    });
  }
  function drawPig(K, X, y, f, coat, pose, fr, k, tilt, skew) {   /* X, y: her feet, in the world */
    var im = pigPic(K, coat, pose, fr, k), g = K.ctx, ax = 3 + 27 * k, ay = 8 + 35 * k; g.save(); g.translate(Math.round(K.X(X)), Math.round(y)); if (tilt) { g.translate(0, -11 * k); g.rotate(tilt); g.translate(0, 11 * k); } if (skew) g.transform(1, 0, skew, 1, 0, 0); if (f < 0) g.scale(-1, 1); g.drawImage(im, -Math.round(ax), -Math.round(ay)); g.restore();
  }
  function hat(P, x, y, f) { P.oval('#c89a4a', x, y + 1, 13, 3); P.oval('#f4d890', x, y, 13, 3); P.oval('#f9e6ae', x - f, y - 4, 7, 5); P.R('#e8506a', x - 7 - f, y - 3, 14, 2); }
  function carrot(P, x, y, a) { var c = Math.cos(a), s = Math.sin(a); P.ln('#7a3a10', x - c * 5, y - s * 5, x + c * 5, y + s * 5, 4); P.ln('#ff8a2a', x - c * 4, y - s * 4, x + c * 4, y + s * 4, 3); P.ln('#ffb45a', x - c * 3, y - s * 3 - 1, x + c * 1, y + s * 1 - 1, 1); P.ln('#3f9a4a', x + c * 5, y + s * 5, x + c * 9 + s * 2, y + s * 9 - c * 2, 1); P.ln('#6fd05a', x + c * 5, y + s * 5, x + c * 9 - s * 2, y + s * 9 + c * 2, 1); }
  function oink(K, k, high) { var f = (high ? 260 : 190) / Math.sqrt(k); K.tone(f, 0.07, { type: 'sawtooth', vol: 0.06, slide: f * 1.5 }); K.tone(f * 0.9, 0.09, { type: 'sawtooth', vol: 0.05, slide: f * 0.7, at: 0.08 }); K.noise(0.07, { filter: 'bandpass', freq: 900, vol: 0.04 }); }
  var find = function (K, name) { for (var i = 0; i < K.S.toys.length; i++) if (K.S.toys[i].name === name) return K.S.toys[i].o; return null; };
  function gate(K, c, r0, r1, on) { for (var r = r0; r <= r1; r++) K.set(c, r, on ? 1 : 0); }   /* (a closed way: its cells are in `hide`, the toy paints what stands there) */

  /* WHO SPEAKS WHEN. What is said about a moment is said while it is the moment, or not at all. The game keeps every line and says them all, however late: so small talk that would
     have to wait longer than three seconds is left out here (a whole conversation, never half of one), and what the toys have to say waits its turn for so many frames, the more important first */
  var TALK = { t: 0, free: 0, i: 0, q: [] };
  function lasts(text, secs) { return Math.round(Math.max(secs || 0, Math.min(6, Math.max(2.4, text.length / 15))) * 60) + 20; }
  function soon(wait, weight, f) { TALK.q.push({ f: f, till: TALK.t + wait, w: weight }); }
  SEA.toy('exuma-talk', {
    build: function (d, base) { var at = null, id = -1; TALK = { t: 0, free: 0, i: 0, q: [], base: base, off: {}, seen: {}, n: 0, must: d.must, of: TALKS.map(function (q) { if (at == null || q[0] - at > 3) id = q[0]; at = q[0]; return id; }) }; return {}; },
    pre: function (o, K) {
      TALK.t++; var c = K.P.x / 16 - TALK.base, L = K.L.talk || []; if (TALK.i < TALKS.length && TALKS[TALK.i][0] <= c + 1) {
        var n = TALKS[TALK.i], g = TALK.of[TALK.i]; if (!TALK.seen[g]) { TALK.seen[g] = 1; if (TALK.free - TALK.t > 200 && TALK.must.indexOf(g) < 0) { TALK.off[g] = 1; TALK.n++; } } if (TALK.off[g]) L.forEach(function (t) { if (Math.abs(t.x / 16 - TALK.base - n[0]) < 0.6) t.done = true; }); else TALK.free = Math.max(TALK.free, TALK.t) + lasts(n[2], 0); TALK.i++;
      }
    },
    tick: function (o, K) {
      if (!TALK.q.length || TALK.t < TALK.free) return; var best = null; TALK.q = TALK.q.filter(function (q) { return q.till >= TALK.t; }); TALK.q.forEach(function (q) { if (!best || q.w > best.w) best = q; }); if (!best) return; TALK.q.splice(TALK.q.indexOf(best), 1);
      best.f({ say: function (who, text, secs) { TALK.free = TALK.t + lasts(text, secs); K.say(who, text, secs); } });
    },
    state: function () { return { wait: TALK.q.length, free: Math.max(0, TALK.free - TALK.t), left: TALK.n }; }
  });

  /* ---- THE PIGS, THE CARROTS, THE GULLS ----------------------------------------------------------------------------------------------------------------
     A pig walks or swims to a carrot in her own part of the island, eats it, and sits there for a while, pleased. Then she comes after him: he might have another one.
     So a pig he needs is never far away. In deep water her back is just above the sea, and the current means nothing to her */
  var ALL = ROCK.concat(TANK, DECK);
  function floorAt(o, x, y, p) {
    var s = sand(x), i; for (i = 0; i < ALL.length; i++) { var q = ALL[i]; if (x >= q[0] * 16 && x < (q[2] + 1) * 16 && q[1] * 16 >= y - 14 && q[1] * 16 < s) s = q[1] * 16; }
    if (p && p.k < 0.7) for (i = 0; i < o.pigs.length; i++) { var b = o.pigs[i]; if (b.slot && b.home && Math.abs(x - b.x) < 21) s = Math.min(s, b.y - 21); } return s;
  }
  function lift(o, K) {   /* he jumps from a swimming pig: he keeps her speed, unless he wants something else */
    var P = K.P, on = null; o.pigs.forEach(function (p) { if (K.on(p.m)) on = p; }); if (on) o.jump = on; else if (P.onGround || K.q.in || P.dead) o.jump = null; else if (o.jump) { var v = o.jump.vx, f = v < 0 ? -1 : 1; if (!(f > 0 ? K.input.left : K.input.right)) { var d = f * Math.max(0, Math.abs(v) - Math.max(0, P.vx * f)); if (!K.solid(Math.floor((P.x + (f > 0 ? P.w : 0) + d) / 16), Math.floor((P.y + 8) / 16))) P.x += d; } }
  }
  function toss(o, K, dry) {   /* where a carrot starts, and how: ▲ high, ▼ just in front of him */
    var P = K.P, f = P.face < 0 ? -1 : 1, up = K.input.up, dn = K.input.down, on = 0; o.pigs.forEach(function (p) { if (K.on(p.m)) on = p.vx; }); var c = { x: K.cx() + f * 7, y: P.y + 3, vx: f * (dn ? 0.9 : up ? 2.1 : 3.1) + P.vx * 0.45 + on * 0.8, vy: dn ? -1 : up ? -5.6 : -3.1, st: 'fly', t: 0, a: 0, no: {}, pig: null }; if (dry) return c;
    var free = o.car.filter(function (q) { return !q.gone && !q.pig; }); if (free.length > 2) { free[0].gone = true; K.sparks(free[0].x, free[0].y, 4, ['#ffb45a']); } o.car.push(c); o.cd = 14; o.throws++; K.tone(420, 0.1, { type: 'triangle', vol: 0.07, slide: 760 }); return c;
  }
  function flies(o, K, c) {   /* one frame of a carrot */
    c.t++; if (c.st === 'fly') {
      c.vy += 0.22; c.a += c.vx * 0.09; var nx = c.x + c.vx, col = Math.floor(nx / 16), row = Math.floor(c.y / 16); if (K.solid(col, row) && !o.pass[col]) c.vx *= -0.3; else c.x = nx; c.y += c.vy; if (c.vy > 0 && K.wet(c.x, c.y)) { c.st = 'float'; c.t = 1; return 'splash'; }
      var fl = floorAt(o, c.x, c.y - 6); if (c.y >= fl - 2) { c.y = fl - 2; if (c.vy > 1.6) { c.vy *= -0.34; c.vx *= 0.5; } else { c.st = 'land'; c.a = 0.2; c.t = 1; } return 'bump'; } if (c.y > 420) c.gone = true;
    } else if (c.st === 'float') { var s = K.stream(c.x, c.y + 6), q = K.surf(c.x); if (s) { nx = c.x + K.clamp(s.dx * 0.22, -0.9, 0.9); if (!K.solid(Math.floor(nx / 16), Math.floor((c.y + 6) / 16))) c.x = nx; } if (q != null) c.y = q + 1 + Math.sin(c.t / 14); c.a = Math.sin(c.t / 20) * 0.2; }
  }
  SEA.toy('exuma-pigs', {
    build: function (d, base, K) {
      var T = 16, o = { t: 0, bag: false, at: (base + d.bag) * T, car: [], cd: 0, throws: 0, still: 0, met: {}, n: 0, pass: {}, shook: [], ate: [], bridge: 0, across: false, hint: 0, bonk: 0, hits: 0, slots: d.slots.map(function (x) { return (base + x) * T; }), pigs: [], posts: [], gulls: [], des: { x: (base + 17.1) * T, y: 112, f: -1, v: 0 } };
      o.pigs = d.list.map(function (q, i) { var k = q[2], p = { i: i, name: q[0], coat: q[1], k: k, x: (base + q[3]) * T, y: 112, x0: (base + q[4]) * T, x1: (base + q[5]) * T, gang: q[6] || '', f: i % 2 ? 1 : -1, vx: 0, t: i * 37, c: null, nap: 0, stay: 0, shake: 0, wet: 0, deep: false, slot: 0, home: false, mate: null, greet: 0 }; p.y = floorAt(o, p.x, k < 0.7 && q[3] > 300 ? -4 : 60, null); p.m = K.pad(30 * k, { look: 'none', own: true, x: p.x - 15 * k, y: p.y - 21 * k, f: function (m) { m.off = !!(p.gang === 'bridge' && o.deck && !o.deck.off); m.x = p.x - 15 * k; m.y = m.off ? 4000 : p.y - 21 * k; } }); return p; });
      /* a finished bridge is one steady deck from sand to sand: the pigs bob a dot up and down, and whoever walked down the sand went in under them, or onto their backs, as luck had it */
      o.deck = K.pad(158, { look: 'none', own: true, walkOn: true, x: (base + 217) * T, y: 4000, f: function (m) { var n = 0; o.pigs.forEach(function (p) { if (p.gang === 'bridge' && p.slot && p.home) n++; }); m.x = (base + 217) * T; m.y = n === 3 ? 124 : 4000; m.off = n !== 3; } }); o.deck.off = true;
      o.lunch = K.pad(52, { look: 'none', own: true, x: (base + 86.9) * T, y: 64, f: function (m) { m.x = (base + 86.9) * T; m.y = 64; } }); o.pigs.forEach(function (p, i) { if (p.gang === 'pair') { var b = o.pigs[i + 1]; if (b && b.gang === 'pair' && !p.mate) { p.mate = b; b.mate = p; } } });
      d.posts.forEach(function (q) { var x = (base + q[0]) * T + 8; o.posts.push({ x: x, y: 104, hit: 0, only: q[2] || 0 }); if (q[1]) o.gulls.push({ hx: x, hy: 101, x: x, y: 101, st: 'sit', t: 0, f: -1, c: null, n: 0 }); }); return o;
    },
    pre: function (o, K) {
      var P = K.P; o.t++; o.shook.length = 0; o.ate.length = 0; if (o.cd > 0) o.cd--; if (!o.got && K.cx() > o.at) { o.bag = o.got = true; o.t = 1; K.tone(660, 0.1, { type: 'square', vol: 0.05 }); K.tone(880, 0.2, { type: 'square', vol: 0.05, at: 0.1 }); K.pop(K.cx() - 14, K.cy() - 30, '+CARROTS', 70, '#ffb45a'); }
      if (o.bag && !K.swim() && K.input.fireBuf > 0 && !P.dead) { K.input.fireBuf = 0; if (o.cd <= 0) toss(o, K); }
      o.car.forEach(function (c) { if (c.gone) return; var e = flies(o, K, c); if (e === 'splash') { K.splash(c.x, 0.8); K.tone(520, 0.06, { type: 'sine', vol: 0.05, slide: 300 }); } if (c.t > 1300 || Math.abs(c.x - K.cx()) > 640) c.gone = true; }); o.car = o.car.filter(function (c) { return !c.gone; });
      o.pigs.forEach(function (p) { pigStep(o, K, p); }); lift(o, K); bridge(o, K); desmond(o, K);
    },
    tick: function (o, K) {
      var P = K.P, cx = K.cx(); o.still = P.onGround && Math.abs(P.vx) < 0.2 ? o.still + 1 : 0;
      if (o.bag && !o.throws && o.t % 420 === 60) K.toast(K.key('<b>KICK</b> throws a carrot', '<b>X</b> throws a carrot'), 3000);
      /* the mooring posts: a pig swims round them; he has to jump */
      o.posts.forEach(function (q) { if (q.hit > 0) q.hit--; if (Math.abs(q.x - cx) > 40 || !there(K, q) || P.dead || q.hit || K.q.in) return; var yb = q.y + (K.tough.soft ? 6 : 0); if (P.x < q.x + 6 && P.x + P.w > q.x - 6 && P.y + P.h > yb && P.y < yb + 9) { q.hit = 30; o.hits++; if (K.tough.more && cx > 246 * 16 && ++o.bonk > 1) K.hurt({ x: q.x - 5, y: yb, w: 10, h: 10 }); var g = cx > 246 * 16 && find(K, 'exuma-thief'); if (g && !K.tough.more && ++g.bumps % 3 === 0) g.mercy++; if (K.tough.more || g && !K.tough.soft && g.mercy < 2) o.jump = null;   /* (three bumps in the chase: fewer turns; six: the pigs hold on to him, as on Easy) */
        P.vx = cx < q.x ? -2.4 : 2.4; P.vy = -2.6; P.onGround = false; P.rideM = null; K.tone(150, 0.16, { type: 'square', vol: 0.08, slide: 90 }); K.haptic(18); K.pop(q.x - 12, q.y - 16, 'BONK', 40, '#ffe08a'); if (cx > 246 * 16 && o.hits > 1 && K.once('hop')) K.toast('<b>JUMP</b> over the posts, there and back!', 2600); if (K.once('bonk')) soon(200, 1, function (K) { K.say('KINAN', 'The pigs go round the posts. I do not.', 2.4); }); } });
      o.gulls.forEach(function (b) { gull(o, K, b); });
      if (cx > 64 * 16 && cx < 116 * 16) { if (K.q.in && K.once('swept')) K.toast(K.key('Too strong! Stand on <b>Dumpling</b> and throw the carrot ahead of her', 'Too strong! Stand on <b>Dumpling</b> and throw the carrot ahead of her'), 4200); }
    },
    back: function (o, K) {   /* far behind the tide cut: a small man on a long bridge, in no hurry at all */
      var cx = K.cx(), x0 = 62 * 16, x1 = 122 * 16; if (cx > 58 * 16 && cx < 124 * 16) { var x = K.X(K.clamp(x0 + (cx - 60 * 16) * 1.14, x0, x1 - 8)), P = K.pen, s = Math.floor(K.t / 9) % 2; P.R('#5a3a2a', x - 1, 58, 3, 4); P.R('#e8c070', x - 3, 56, 7, 2); P.R('#e8c070', x - 1, 54, 3, 2); P.R('#e87a4a', x - 2, 61, 5, 5); P.R('#33485a', x - 2 + s, 66 - 1, 2, 3); P.R('#33485a', x + 1 - s, 66 - 1, 2, 3); if (K.t % 320 < 70) { P.R('#5a3a2a', x + 3, 57 - (Math.floor(K.t / 8) % 2) * 2, 2, 4); } }
      if (K.seen(88.5 * 16, 60)) { var L = K.pen, lx = K.X(o.lunch.x), i; [5, 43].forEach(function (u) { L.R('#5a3a24', lx + u - 1, 66, 6, 134); L.R('#a87a4a', lx + u, 66, 4, 134); L.R('#c99a62', lx + u, 66, 1, 134); for (i = 0; i < 6; i++) L.R('#6a9a8a', lx + u, 137 + i * 11, 4, 3); }); L.ln('#8a5c34', lx + 8, 116, lx + 45, 72, 2); L.R('#5a3a24', lx - 2, 63, 56, 8); for (i = 0; i < 7; i++) { L.R(['#d8ab72', '#c99a62', '#e4bc84'][i % 3], lx - 1 + i * 8, 64, 7, 5); L.R('#f4d8a8', lx - 1 + i * 8, 64, 7, 1); } L.R('#4a3420', lx + 4, 71, 45, 9); L.R('#fff4dc', lx + 5, 72, 43, 7); L.text('MY LUNCH', lx + 11, 73, '#1f5f8a', 1); L.R('#5a3a24', lx + 1, 48, 2, 16); L.R('#5a3a24', lx - 2, 46, 8, 3); }
      o.posts.forEach(function (q) { if (!K.seen(q.x, 12) || !there(K, q)) return; var P = K.pen, x = K.X(q.x), yb = q.y + (K.tough.soft ? 6 : 0), h = 200 - yb, s = q.hit ? Math.sin(q.hit) * 2 : 0; P.R('#5a3a24', x - 4 + s, yb, 8, h); P.R('#a87a4a', x - 3 + s, yb, 6, h); P.R('#c99a62', x - 3 + s, yb, 2, h); for (var i = 0; i < 6; i++) P.R('#6a9a8a', x - 3, 136 + i * 11, 6, 3); P.R('#5a2430', x - 7 + s, yb - 1, 14, 8); P.R('#ff5a5a', x - 6 + s, yb, 12, 6); P.R('#ffffff', x - 6 + s, yb + 2, 12, 2); P.R('#ffa0a0', x - 6 + s, yb, 12, 1); });
    },
    mid: function (o, K) {
      var P = K.pen; K.person('desmond', o.des.x, o.des.y, { f: o.des.f, wave: Math.abs(K.cx() - o.des.x) < 120 && K.t % 280 < 60 }); if (o.des.deep) { drawPig(K, o.des.x, o.des.y + 21, o.des.f, 'grey', 'swim', Math.floor(K.t / 7) % 4, 1); K.person('desmond', o.des.x, o.des.y, { f: o.des.f }); } if (o.des.wet > 0) { var ux = K.X(o.des.x), uy = o.des.y; P.R('#8a6a4a', ux + 6, uy - 34, 1, 22); P.poly('#23344a', [ux - 13, uy - 30, ux + 6, uy - 43, ux + 25, uy - 30]); P.poly('#ffd24a', [ux - 11, uy - 31, ux + 6, uy - 42, ux + 23, uy - 31]); P.poly('#ff7a6a', [ux + 1, uy - 31, ux + 6, uy - 42, ux + 11, uy - 31]); }
      o.pigs.forEach(function (p) { if (!K.seen(p.x, 40) || p.off) return; if (p.show) { drawPig(K, p.x, p.y, p.f, p.coat, p.show, Math.floor(p.t / 4) % 4, p.k, p.tilt || 0); return; } var pose = p.nap > 0 ? 'eat' : p.deep ? 'swim' : Math.abs(p.vx) > 0.25 ? 'walk' : 'stand', fr = pose === 'eat' ? Math.floor(p.t / 6) % 2 : pose === 'swim' ? Math.floor(p.t / (Math.abs(p.vx) > 0.4 ? 5 : 11)) % 4 : pose === 'walk' ? Math.floor(p.t / 5) % 4 : p.t % 170 < 8 ? 1 : 0; if (p.shake > 0 && p.shake < 40) drawPig(K, p.x + Math.sin(p.t * 1.9) * 1.6, p.y, p.f, p.coat, 'walk', p.t % 4, p.k, 0, Math.sin(p.t * 1.9) * 0.34); else drawPig(K, p.x, p.y, p.f, p.coat, pose, fr, p.k);
        if (p.deep && Math.abs(p.vx) > 0.5 && p.t % 7 === 0) K.dent(p.x + p.f * 20 * p.k, 0.5, 7); if (p.lure != null && p.deep && Math.abs(p.vx) > 1.7) bow(K, p); });
      o.car.forEach(function (c) { if (K.seen(c.x)) carrot(P, K.X(c.x), Math.round(c.y), c.a); });
      o.gulls.forEach(function (b) { if (K.seen(b.x, 30)) drawGull(K, b); });
    },
    front: function (o, K) {   /* where the next one will fall */
      if (!o.bag || K.q.in || K.P.dead || !(o.still > 16 || (o.throws < 5 && K.P.onGround))) return; var near = o.pigs.some(function (p) { return !p.off && Math.abs(p.x - K.cx()) < 230; }) || K.cx() > 330 * 16 && K.cx() < 352 * 16; if (!near) return; var c = toss(o, K, true), P = K.pen; for (var i = 0; i < 70 && c.st === 'fly' && !c.gone; i++) { flies(o, K, c); if (i % 6 === 3) P.R('rgba(255,255,255,.75)', K.X(c.x) - 1, c.y - 1, 2, 2); } P.R('rgba(255,150,60,.9)', K.X(c.x) - 4, c.y + 1, 9, 1); P.R('rgba(255,150,60,.9)', K.X(c.x) - 2, c.y + 2, 5, 1);
    },
    again: function (o) { o.car.length = 0; o.bonk = 0; o.pigs.forEach(function (p) { p.c = null; }); },
    state: function (o, K) { return { posts: o.posts.filter(function (q) { return there(K, q); }).map(function (q) { return Math.floor(q.x / 16); }), hits: o.hits, bag: o.bag, throws: o.throws, met: o.n, bridge: o.bridge, across: o.across, car: o.car.length, cars: o.car.map(function (c) { return [+(c.x / 16).toFixed(1), Math.round(c.y), c.st, c.pig ? c.pig.name : '', c.t]; }), pigs: o.pigs.map(function (p) { return [p.name, +(p.x / 16).toFixed(1), Math.round(p.y), p.deep ? 1 : 0, p.slot ? 1 : 0]; }), gulls: o.gulls.map(function (b) { return b.n; }) }; }
  });
  function there(K, q) { return q.only === 2 ? !!K.tough.more : q.only === 1 ? !K.tough.soft : true; }
  function wants(o, p, c) { return !c.gone && c.t > 6 && !c.no[p.i] && !p.off && !p.show && !p.slot && p.shake <= 0 && c.x > p.x0 - 10 - 14 * p.k && c.x < p.x1 + 10 + 14 * p.k && (c.st === 'fly' || Math.abs(c.y - p.y) < 70); }
  function hello(o, K, name, x, y) { if (o.met[name]) return; o.met[name] = 1; o.n++; K.pop(x - name.length * 3, y, name, 80, '#ffe3ea'); if (o.n === 9) { K.pop(K.cx() - 40, K.cy() - 58, 'ALL NINE PIGS!', 100, '#ffe08a'); K.candles(5, K.cx(), K.cy() - 40); [523, 659, 784, 1047, 1319].forEach(function (f, i) { K.tone(f, 0.16, { type: 'square', vol: 0.05, at: i * 0.08 }); }); } }
  function bow(K, p) {   /* a pig in a hurry has a wave in front of her, like a ship */
    var P = K.pen, x = K.X(p.x + p.f * 23 * p.k), y = Math.round(K.surf(p.x) || p.y), f = p.f, a = p.t % 6 < 3 ? 1 : 0; P.R('#ffffff', x - (f > 0 ? 3 : 4), y - 5 - a, 7, 3); P.R('#ffffff', x - (f > 0 ? 9 : 1), y - 3, 10, 3); P.R('#d6fbff', x - (f > 0 ? 17 : -4), y - 1, 13, 2); P.R('#ffffff', x - (f > 0 ? 58 : -44), y - 1 - a, 14, 2); P.R('#d6fbff', x - (f > 0 ? 74 : -58), y, 16, 1);
    if (p.t % (K.lite ? 6 : 2) === 0) K.part(p.x + f * 22 * p.k, y - 3, { vx: -f * (0.6 + K.hash(p.t, 3) % 100 / 80), vy: -1.6 - K.hash(p.t, 5) % 100 / 70, g: 0.15, life: 26, size: 1 + p.t % 2, color: p.t % 4 ? '#ffffff' : '#9df0f6' });
  }
  function pigStep(o, K, p) {
    p.t++; if (p.show) return; if (p.join && p.x > p.x1 - 5) { p.off = o.team = true; return; } if (p.off || Math.abs(p.x - K.cx()) > 900) return; var cx = K.cx(), sf = K.surf(p.x), fl = floorAt(o, p.x, p.y, p), k = p.k, ride = K.on(p.m) || p.home && K.on(o.deck) && Math.abs(cx - p.x) < 21, tx = null, fast = 1, i, c = p.c; p.deep = sf != null && fl > sf + 9 * k && p.y > sf - 24; if (c && c.gone) c = p.c = null;
    if (!p.greet && K.P.onGround && Math.abs(cx - p.x) < 74 && Math.abs(K.cy() - p.y) < 90) { p.greet = 1; hello(o, K, p.name, p.x, p.y - 34 * k - 6); oink(K, k, true); }
    if (!c && p.shake <= 0 && p.nap <= 0) for (i = 0; i < o.car.length; i++) { var q = o.car[i]; if (q.pig && q.pig !== p || !wants(o, p, q)) continue; var best = null, bd = 1e9; o.pigs.forEach(function (b) { if (b.c || b.nap > 0 || !wants(o, b, q)) return; var e = Math.abs(b.x - q.x) - (K.on(b.m) ? 5000 : 0); if (e < bd) { bd = e; best = b; } }); if (best === p) { c = p.c = q; q.pig = p; p.tired = 0; if (p.gang === 'bridge') { var used = o.pigs.map(function (b) { return b.slot; }), s = o.slots.filter(function (x) { return used.indexOf(x) < 0; }); s.sort(function (a, b) { return Math.abs(a - p.x) - Math.abs(b - p.x); }); p.slot = s[0] || 0; p.home = false; } break; } }
    if (p.slot) { tx = p.slot; if (Math.abs(p.x - p.slot) < 3 && !p.home) { p.home = true; if (c) { c.gone = true; p.nap = 40; } oink(K, k); K.pop(p.x - 10, p.y - 40, ['NOM', 'OINK', 'HMM'][p.i % 3], 40, '#ffe3ea'); } }
    else if (c) tx = K.clamp(c.x - (c.x > p.x ? 1 : -1) * 15 * k, p.x0, p.x1);
    else if (p.mate && p.mate.c) tx = K.clamp(p.mate.c.x - (p.mate.c.x > p.x ? 48 : -48), p.x0, p.x1);
    else if (p.stay > 0) { if (!ride) p.stay -= K.q.in && Math.abs(cx - p.x) > 70 ? 12 : 1; }
    else if (!ride && cx > p.x0 - 230 && cx < p.x1 + 230) { var away = Math.abs(cx - p.x), wetHe = K.q.in; if (away > (wetHe ? 20 : 78 + (p.i * 17) % 22)) tx = K.clamp(cx - (cx > p.x ? 1 : -1) * (wetHe ? 8 : 42 + (p.i * 17) % 30), p.x0, p.x1); fast = away > 200 ? 1 : 0.66; }
    if (p.lure != null) { tx = K.clamp(p.lure, p.x0, p.x1); fast = p.rush; p.nap = p.shake = 0; }   /* (the carrots are in the air, and she wants them) */
    if (p.nap > 0) { p.nap--; tx = null; } if (p.shake > 0) { p.shake--; tx = null; if (p.shake === 28) { o.shook.push(p); spray(K, p, ride); } if (p.shake < 40 && p.shake > 6 && p.shake % 3 === 0) for (i = 0; i < (K.lite ? 1 : 3); i++) { var a = -3.14 * K.hash(p.t, i) % 100 / 100, u = (K.hash(p.t + 3, i) % 100) / 100 * 3.14; K.part(p.x + Math.cos(u) * 12, p.y - 14 * k, { vx: Math.cos(u) * 3.2, vy: -Math.sin(u) * 3.4, g: 0.16, life: 34, size: i ? 1 : 2, color: i % 2 ? '#dffcff' : '#7fe0f0' }); void a; } }
    var dx = tx == null ? 0 : tx - p.x, v = Math.abs(dx) < 1.5 ? 0 : (dx > 0 ? 1 : -1) * Math.min(Math.abs(dx) * 0.14 + 0.25, (p.deep ? 2.35 : 1.95) * fast * (k < 0.7 ? 1.1 : 1)); p.vx += (v - p.vx) * (v ? 0.13 : 0.24); if (Math.abs(p.vx) < 0.04) p.vx = 0; p.x = K.clamp(p.x + p.vx, Math.min(p.x0, p.x), Math.max(p.x1, p.x)); if (Math.abs(p.vx) > 0.3) p.f = p.vx > 0 ? 1 : -1; else if (c && !p.slot) p.f = c.x > p.x ? 1 : -1; else if (p.home) p.f = 1;
    if (c && !p.slot) { if ((c.st !== 'fly' || c.t > 20 && c.vy > 1) && Math.abs(c.x - (p.x + p.f * 14 * k)) < 11 && Math.abs(c.y - (p.y - 9 * k)) < 30) { c.gone = true; p.c = null; p.nap = 34; p.stay = K.tough.soft ? 900 : 600; o.ate.push({ p: p, x: c.x }); oink(K, k); K.pop(p.x + p.f * 12 - 8, p.y - 34 * k, ['NOM', 'CHOMP', 'YUM', 'MUNCH'][(o.throws + p.i) % 4], 36, '#ffd0a0'); for (i = 0; i < 5; i++) K.part(c.x, c.y - 4, { vx: (i - 2) * 0.5, vy: -1.2, g: 0.12, life: 18, size: 1, color: '#ff9a3a' }); } else if (Math.abs(dx) < 3 && c.st !== 'fly' && ++p.tired > 50) { c.no[p.i] = 1; c.pig = null; p.c = null; c.t = Math.max(c.t, 900); } }
    var yT = sf == null ? fl : Math.min(fl, sf + 13 * k + Math.sin(p.t / 26 + p.i) * 0.8 + (ride ? 1.5 : 0)); if (sf != null && p.y < sf - 24) yT = fl; p.y += K.clamp((yT - p.y) * 0.3, -4, 5); if (p.deep) p.wet = Math.min(40, p.wet + 1); else if (p.wet > 24 && (sf == null || p.y < sf - 7) && Math.abs(p.vx) < 0.35 && p.nap <= 0 && !p.slot) { p.shake = 46; p.wet = 0; K.noise(0.45, { filter: 'bandpass', freq: 1300, vol: 0.09 }); }
  }
  function spray(K, p, ride) { K.tone(300, 0.3, { type: 'triangle', vol: 0.05, slide: 520 }); K.haptic(10); var d = Math.abs(K.cx() - p.x); if (d < 54 && Math.abs(K.cy() - p.y) < 60) { K.pop(K.cx() - 14, K.cy() - 26, ride ? 'W-W-WHOA' : 'HEY!', 44, '#dffcff'); if (K.once('shower')) soon(200, 1, function (K) { K.say('KINAN', 'I did not order a shower.', 2.2); }); } }
  /* three pigs in the channel: Button walks over them */
  function bridge(o, K) {
    var B = o.pigs.filter(function (p) { return p.gang === 'bridge'; }), n = B.filter(function (p) { return p.slot && p.home; }).length, b = o.pigs.filter(function (p) { return p.k < 0.7; })[0], cx = K.cx(); if (!b) return;
    if (n > o.bridge) { K.tone([523, 659, 784][n - 1], 0.2, { type: 'square', vol: 0.05 }); if (n === 3) { b.x1 = 238.6 * 16; b.stay = 0; K.pop(221 * 16, 84, 'A BRIDGE!', 70, '#ffe08a'); } } if (n !== o.bridge && !o.across) o.bridge = n;
    if (K.tough.more && !o.across && n < 3) B.forEach(function (p) { if (p.slot && p.home && (p.bored = (p.bored || 0) + 1) > 840) { p.bored = 0; p.slot = 0; p.home = false; p.stay = 200; K.pop(p.x - 14, p.y - 40, 'BORED.', 60, '#ffe3ea'); } });   /* (on Hard nobody is a bridge for ever) */
    if (!o.across && n === 3 && b.x < 226.4 * 16 && b.x > 205 * 16 && !b.c && cx > 212 * 16) { b.stay = 0; if (cx > 222 * 16 && b.x < cx - 30) b.vx = Math.max(b.vx, 1.1); }
    if (!o.across && b.x > 226.6 * 16) { o.across = true; b.x0 = 226.8 * 16; oink(K, 0.5, true); K.candles(3, b.x, b.y - 20); } if (o.across && B[0].slot && cx > 227.5 * 16 && b.x > 227 * 16) B.forEach(function (p) { p.slot = 0; p.home = false; p.stay = 300; });
    if (!o.across && cx > 212 * 16 && cx < 232 * 16) { if (++o.hint === 420) K.toast('Button does not swim yet. <b>Three carrots</b> into the water: three pigs side by side!', 4200); if (b.x > 213.5 * 16 && o.t % 260 === 0) K.pop(b.x - 10, b.y - 26, ['EEE?', 'TOO WET', 'EEE!'][(o.t / 260 | 0) % 3], 60, '#ffe3ea'); }
  }
  /* Desmond walks along. Over deep water he stands on a pig, like a man who waits for a bus */
  var STAND = [[0, 17.1], [19, 40.6], [44, 54.4], [70, 124.4], [160, 180.6], [188, 197.2], [208, 215.6], [226, 227.1], [238, 244.6], [270, 304.6], [328, 338.7], [380, 435]];
  function desmond(o, K) {
    var d = o.des, cx = K.cx(), tx = STAND[0][1]; STAND.forEach(function (q) { if (cx > q[0] * 16) tx = q[1]; }); if (cx > 317.6 * 16 && cx < 328 * 16 || cx > 311 * 16 && cx <= 317.6 * 16 && K.P.y < -60) { tx = 326.3; if (d.x < 318 * 16) { d.x = tx * 16; d.y = 0; d.v = 0; K.pop(d.x - 40, -44, 'I TOOK THE STAIRS.', 120, '#ffffff'); } } tx *= 16; var far = tx - d.x; if (Math.abs(d.x - cx) > 310 && Math.abs(far) > 40) { d.x = Math.abs(tx - cx) > 310 ? tx : cx + (tx > cx ? 1 : -1) * 305; d.y = 0; far = tx - d.x; } var v = Math.abs(far) < 2 ? 0 : (far > 0 ? 1 : -1) * Math.min(2.1, Math.abs(far) * 0.1 + 0.2); d.v += (v - d.v) * 0.15; d.x += d.v; d.f = Math.abs(d.v) > 0.3 ? (d.v > 0 ? 1 : -1) : cx < d.x ? -1 : 1;
    var fl = floorAt(o, d.x, d.y - 60, null), sf = K.surf(d.x); d.deep = sf != null && fl > sf + 6; var y = d.deep ? sf - 8 : fl; d.y += K.clamp((y - d.y) * 0.3, -6, 6); if (Math.abs(y - d.y) > 90) d.y = y; d.wet = o.pigs.some(function (p) { return p.shake > 0 && Math.abs(p.x - d.x) < 110; }) ? 40 : Math.max(0, (d.wet || 0) - 1);
  }
  /* a gull: very polite, and a thief */
  function gull(o, K, b) {
    b.t++; if (b.st === 'sit') { b.f = K.cx() < b.x ? -1 : 1; b.x = b.hx; b.y = b.hy + (K.tough.soft ? 6 : 0); if (Math.abs(K.cx() - b.x) < 30 && Math.abs(K.cy() - b.y) < 40) { b.st = 'hop'; b.t = 0; K.tone(1100, 0.1, { type: 'triangle', vol: 0.04, slide: 900 }); } var lim = K.tough.soft ? 170 : K.tough.more ? 70 : 100; o.car.forEach(function (c) { if (b.st === 'sit' && !c.gone && c.st === 'float' && c.t > lim && Math.abs(c.x - b.x) < 170 && !(c.pig && Math.abs(c.pig.x - c.x) < 44)) { b.st = 'dive'; b.t = 0; b.c = c; } }); }
    else if (b.st === 'hop') { b.y += (b.hy - 44 - b.y) * 0.09; b.x += Math.sin(b.t / 9) * 0.6; if (b.t > 70 && Math.abs(K.cx() - b.hx) > 40) { b.st = 'back'; b.t = 0; } }
    else if (b.st === 'dive') { if (!b.c || b.c.gone) { b.st = 'back'; b.c = null; return; } b.f = b.c.x > b.x ? 1 : -1; b.x += (b.c.x - b.x) * 0.11; b.y += (b.c.y - 6 - b.y) * 0.11; if (Math.abs(b.x - b.c.x) < 7 && Math.abs(b.y - b.c.y) < 13) { b.c.gone = true; b.c = null; b.st = 'loot'; b.t = 0; b.n++; K.pop(b.x - 24, b.y - 18, ['THANK YOU.', 'MUCH OBLIGED.', 'HOW KIND.', 'YOU ARE A GENTLEMAN.'][b.n % 4], 80, '#ffffff'); K.tone(980, 0.12, { type: 'triangle', vol: 0.05, slide: 1300 }); K.tone(1200, 0.12, { type: 'triangle', vol: 0.05, slide: 900, at: 0.13 }); } }
    else if (b.st === 'loot') { b.y += (b.hy - 60 - b.y) * 0.05; b.x += b.f * 1.1; if (b.t > 110) { b.st = 'back'; b.t = 0; } }
    else { var dx = b.hx - b.x, dy = b.hy - b.y; b.f = dx > 0 ? 1 : -1; b.x += K.clamp(dx * 0.08, -2.4, 2.4); b.y += K.clamp(dy * 0.08, -2, 2); if (Math.abs(dx) < 2 && Math.abs(dy) < 2) { b.st = 'sit'; b.t = 0; } }
  }
  function drawGull(K, b) { var P = K.pen, x = K.X(b.x), y = Math.round(b.y), f = b.f, fly = b.st !== 'sit', w = fly ? Math.sin(b.t / 3) * 7 : 0; if (!fly) { P.R('#ff9a3a', x - 2, y - 2, 1, 3); P.R('#ff9a3a', x + 1, y - 2, 1, 3); } P.oval('#33485a', x, y - 7, 8, 5); P.oval('#ffffff', x, y - 7, 7, 4); P.oval('#33485a', x + f * 6, y - 12, 5, 4); P.oval('#ffffff', x + f * 6, y - 12, 4, 3); P.R('#1b1220', x + f * 7, y - 13, 1, 2); P.poly('#ff9a3a', [x + f * 9, y - 13, x + f * 14, y - 11, x + f * 9, y - 10]); if (fly) { P.poly('#33485a', [x - 5, y - 9, x - f * 4, y - 12 - w * 1.6, x - f * 14, y - 14 - w * 2, x + 5, y - 7]); P.poly('#c4d4de', [x - 4, y - 9, x - f * 4, y - 11 - w * 1.5, x - f * 12, y - 13 - w * 1.8, x + 4, y - 7]); } else { P.poly('#9ab0c0', [x + f * 2, y - 9, x - f * 11, y - 6, x - f * 2, y - 4]); P.R('#33485a', x - f * 10 - 1, y - 7, 3, 2); } if (b.st === 'loot') carrot(P, x + f * 14, y - 9, 0.4); }

  /* ---- BUTTON'S GATES: bars as wide as a piglet, and behind them a plank with a bowl painted on it. When she stands there the gate goes up --------------------- */
  /* ---- THE CHASE. The gull with the hat asks for nothing and says thank you for everything: he borrows the bag. A pig goes where the carrot goes, so off they go, there and
     back and there again, and he stands on top and jumps over the posts in both directions. Whoever falls in is fetched, and the gull waits: one does not run away from a guest ---- */
  SEA.toy('exuma-thief', {
    build: function (d, base) {
      var T = 16, o = { st: 'sit', t: 0, sx: (base + d.sit[0]) * T, sy: d.sit[1], lx: (base + d.lamp[0]) * T, ly: d.lamp[1], ex: (base + d.beach) * T, bx: (base + d.beam[0]) * T, by: d.beam[1], legs: d.legs.map(function (l) { return l.map(function (w) { return w.map(function (c) { return (base + c) * T; }); }); }), leg: 0, k: 0, f: -1, idle: 0, near: 0, mercy: 0, bumps: 0, bag: false, n: 0, on: 0, a: (base + 243.5) * T, z: (base + 300.6) * T, pier: (base + 272) * T, two: (base + 302.6) * T }; o.x = o.sx; o.y = o.sy; return o;
    },
    pre: function (o, K) {
      o.t++; var s = find(K, 'exuma-pigs'), P = K.P, cx = K.cx(); if (!s) return; var D = s.pigs.filter(function (p) { return p.name === 'DUMPLING'; })[1], C = s.pigs.filter(function (p) { return p.name === 'PANCAKE'; })[1], on = K.on(D.m) ? D : K.on(C.m) ? C : s.jump === D || s.jump === C ? s.jump : null, lv = K.tough.soft ? 0 : K.tough.more ? 2 : 1, rush = [0.95, 1.14, 1.4][lv], go = function (x, y, v) { var dx = x - o.x, dy = y - o.y; if (Math.abs(dx) > 2) o.f = dx > 0 ? 1 : -1; o.x += K.clamp(dx * 0.12, -v, v); o.y += K.clamp(dy * 0.12, -3.4, 3.4); return Math.abs(dx) + Math.abs(dy) < 5; };
      D.lure = C.lure = null; D.rush = C.rush = rush; if (P.dead) return;
      if (o.st === 'sit') {
        var home = go(o.sx, o.sy, 4); o.on = home ? 0 : 1; if (home) o.f = cx < o.x ? -1 : 1; if (home && Math.abs(cx - o.x) < 70 && K.once('sir')) K.pop(o.x - 40, o.y - 26, 'GOOD MORNING, SIR.', 90, '#ffffff');
        if (s.bag && cx < o.pier - 60 && (on === D || cx > o.sx + 78)) { o.st = 'snatch'; o.t = 0; }
      } else if (o.st === 'snatch') {
        o.on = 1; o.f = cx > o.x ? 1 : -1; o.x += (cx - o.x) * 0.17; o.y += (P.y + 2 - o.y) * 0.17; if (cx < o.a) o.st = 'sit'; else if (Math.abs(cx - o.x) < 9 && Math.abs(P.y - o.y) < 14 || o.t > 70) {
          s.bag = false; o.bag = true; o.st = 'lead'; o.t = 0; o.leg = 0; o.k = 0; o.idle = 0; o.n++; s.bonk = 0; K.pop(o.x - 30, o.y - 34, 'MUCH OBLIGED!', 90, '#ffffff'); K.tone(980, 0.12, { type: 'triangle', vol: 0.06, slide: 1300 }); K.tone(1200, 0.16, { type: 'triangle', vol: 0.06, slide: 800, at: 0.13 }); oink(K, 1.2, true); K.haptic(18);
          if (K.once('robbed')) { soon(420, 5, function (K) { K.say('KINAN', 'Hey! Those carrots are for the pigs!', 2.2); }); soon(620, 4, function (K) { K.say('DESMOND', 'A pig goes where the carrot goes. Hold on tight!', 2.6); }); }
        }
      } else if (o.st === 'lead') {
        o.on = 1; var way = o.legs[o.leg][Math.max(0, lv - o.mercy)], wx = way[Math.min(o.k, way.length - 1)]; if (cx < o.a) { s.bag = true; o.bag = false; o.st = 'sit'; K.pop(o.x - 40, o.y - 26, 'ONLY BORROWED.', 80, '#ffffff'); return; }   /* (whoever goes back for the basket needs his carrots) */
        if (o.leg && D.x < o.pier + 54) { D.x1 = o.two + 90; if (on !== D) { D.lure = o.pier + 120; D.rush = 1.2; } }   /* Dumpling swims round the old pier: she is not going to miss this */
        if (on) {
          var dir = wx > on.x ? 1 : -1, to = dir > 0 ? Math.min(wx, on.x + 104) : Math.max(wx, on.x - 104); go(to, 74 + Math.sin(o.t / 9) * 7, 6.2); on.lure = o.leg || on !== D ? o.x + dir * 12 : Math.min(o.x + dir * 12, D.x1); if (o.leg && on === D && D.x < o.pier) on.lure = o.pier - 26; var b = on === C ? D : C; if (o.leg && b.x > o.pier + 40) { b.lure = on.x - dir * 50; b.rush = rush + 0.12; }
          if (Math.abs(on.x - wx) < 40 && o.k < way.length - 1) { o.k++; o.f = -o.f; o.t = Math.max(1, Math.min(o.t, 120)); K.pop(o.x - 44, o.y - 30, ['BEG YOUR PARDON.', 'OH, THIS WAY.', 'SILLY ME.', 'OR... THAT WAY.'][(o.k + o.leg) % 4], 64, '#ffffff'); K.tone(1100, 0.1, { type: 'triangle', vol: 0.05, slide: 1500 }); }
          if (!o.leg && o.k >= way.length - 1 && D.x > o.pier - 92) { o.st = 'lamp'; o.t = 0; o.near = 0; }
        } else { go(K.clamp(wx, cx - 84, cx + 84), 58 + Math.sin(o.t / 14) * 8, 3.4); if (++o.idle % 420 === 240) K.pop(o.x - 46, o.y - 28, ['TAKE YOUR TIME, SIR.', 'AFTER YOU.', 'WE ARE IN NO HURRY.'][(o.idle / 420 | 0) % 3], 90, '#ffffff'); }
        if (Math.abs(cx - o.x) < 17 && Math.abs(K.cy() - o.y) < 22 && o.t > 200) { o.y -= 16; o.t = 1; K.pop(o.x - 24, o.y - 30, 'NEARLY, SIR!', 60, '#ffffff'); } if (cx > o.z) { o.st = 'land'; o.t = 0; }
        if (!o.leg && cx > o.pier) next(o, K);
      } else if (o.st === 'lamp') {   /* he sits on the lamp of the old pier; one climbs up, and he is very sorry */
        var up = go(o.lx, o.ly, 4.5); o.on = up ? 0 : 1; if (up) o.f = -1; if (on === D) { D.lure = o.pier - 26; D.rush = 1; } if (cx < o.a) { o.st = 'lead'; return; } if (cx > o.pier - 4 && P.y < 80 && P.onGround && ++o.near > 26 || cx > o.pier + 52) next(o, K);
      } else if (o.st === 'land') {
        D.x0 = o.two; D.x1 = o.two + 90; [D, C].forEach(function (p, i) { if (o.t < 240 && p.x < o.ex - 34 - i * 26) { p.lure = o.ex - 20 - i * 26; p.rush = 1.2; } }); o.on = go(o.ex, 112, 4) ? 0 : 1; if (!o.on) o.f = -1; var wet = s.shook.some(function (p) { return Math.abs(p.x - o.x) < 130; }), hi = o.t > 230 && Math.abs(cx - o.x) < 90; if (!o.on && (wet || hi || o.t > 420) || cx > o.ex + 30) {
          o.st = 'off'; o.t = 0; o.bag = false; s.bag = true; K.pop(o.x - 60, o.y - 34, wet ? 'OH. OH DEAR. YOURS?' : 'DID YOU DROP THESE, SIR?', 110, '#ffffff'); K.pop(cx - 14, K.cy() - 34, '+CARROTS', 70, '#ffb45a'); K.tone(660, 0.1, { type: 'square', vol: 0.05 }); K.tone(880, 0.2, { type: 'square', vol: 0.05, at: 0.1 }); K.candles(3, cx, K.cy() - 20); if (K.once('manners')) soon(300, 3, function (K) { K.say('DESMOND', 'You see? Very good manners.', 2); });
        }
      } else if (o.t > 50) { o.on = go(o.bx, o.by, 3) ? 0 : 1; if (!o.on) o.f = 1; }
    },
    mid: function (o, K) {
      if (!K.seen(o.x, 40)) return; var P = K.pen, x = K.X(o.x), y = Math.round(o.y), f = o.f; if (o.bag) { var w = o.on ? Math.round(Math.sin(o.t / 7) * 3 - f * 2) : f * 14, h = o.on ? 9 : -4; if (o.on) { P.ln('#e8d8b0', x, y - 2, x + w - 4, y + h - 5, 1); P.ln('#e8d8b0', x, y - 2, x + w + 4, y + h - 5, 1); } for (var i = -1; i < 2; i++) { P.ln('#ff8a2a', x + w + i * 4, y + h - 2, x + w + i * 5, y + h - 7, 3); P.ln('#3f9a4a', x + w + i * 5, y + h - 8, x + w + i * 7, y + h - 12, 1); P.R('#6fd05a', x + w + i * 6, y + h - 12, 1, 3); } P.oval('#5a3a20', x + w, y + h, 9, 6); P.oval('#d8a45a', x + w, y + h, 8, 5); P.oval('#ecc68a', x + w - 2, y + h - 1.5, 4, 2); P.R('#a87838', x + w - 7, y + h - 4, 14, 1); }
      drawGull(K, { x: o.x, y: o.y, f: f, t: o.t, st: o.on ? 'fly' : 'sit' }); P.R('#1b1220', x + f * 6 - 5, y - 18, 10, 2); P.R('#1b1220', x + f * 6 - 3, y - 24, 6, 6); P.R('#e8506a', x + f * 6 - 3, y - 20, 6, 1); P.R('#e8506a', x + f * 3 - 2, y - 8, 2, 3); P.R('#e8506a', x + f * 3 + 1, y - 8, 2, 3); P.R('#8a2a40', x + f * 3, y - 7, 1, 1);   /* (a hat and a bow tie) */
    },
    again: function (o) { o.near = o.idle = 0; if (o.bag && (o.st === 'lead' || o.st === 'lamp')) { o.st = 'lead'; o.k = 0; o.mercy++; } },   /* (each time he has to begin again, there are fewer turns: nobody stays here for ever) */
    state: function (o) { return { st: o.st, leg: o.leg, k: o.k, bag: o.bag, n: o.n, x: +(o.x / 16).toFixed(1) }; }
  });
  function next(o, K) { o.st = 'lead'; o.leg = 1; o.k = 0; o.t = 0; o.idle = 0; find(K, 'exuma-pigs').bonk = 0; K.pop(o.x - 40, o.y - 28, 'OH! AFTER YOU, SIR.', 80, '#ffffff'); K.tone(1100, 0.12, { type: 'triangle', vol: 0.05, slide: 800 }); }

  SEA.toy('exuma-gates', {
    build: function (d, base, K) { return { list: d.list.map(function (q, i) { gate(K, base + q[0], q[1], q[2], true); return { i: i, c: base + q[0], r0: q[1], r1: q[2], x: (base + q[0]) * 16 + 8, p0: (base + q[3]) * 16, p1: (base + q[4]) * 16, reach: (base + q[5]) * 16, y: (q[2] + 1) * 16, join: (base + 346.6) * 16, open: 0, on: false, t: 0 }; }) }; },
    tick: function (o, K) {
      var s = find(K, 'exuma-pigs'); if (!s) return; o.list.forEach(function (q) {
        if (!q.on) s.pass[q.c] = 1; if (q.on) { if (q.open < 1) { q.open = Math.min(1, q.open + 0.028); if (K.t % 8 === 0) K.noise(0.06, { filter: 'lowpass', freq: 500, vol: 0.05 }); } return; } q.t++;
        s.pigs.forEach(function (p) { if (p.k > 0.7 || q.on || Math.abs(p.y - q.y) > 24) return; if (p.x1 < q.p1 && Math.abs(q.x - p.x) < 200 && (q.i !== 1 || s.across)) p.x1 = q.p1; if (p.x > q.p0 && p.x < q.p1 && p.nap > 0) { q.on = true; gate(K, q.c, q.r0, q.r1, false); s.car.forEach(function (c) { c.no = {}; }); p.x1 = q.i === 0 ? 214.6 * 16 : q.reach; [392, 523, 659, 784].forEach(function (f, i) { K.tone(f, 0.14, { type: 'square', vol: 0.05, at: i * 0.08 }); }); K.candles(3, p.x, p.y - 20); K.pop(q.x - 14, q.y - 60, ['CLICK!', 'CLICK! AGAIN!', 'BUTTON!'][q.i], 60, '#ffe08a'); if (q.i === 2) { p.x0 = p.x1 = q.join; p.stay = 0; p.join = true; } if (q.i === 0) soon(300, 2, function (K) { K.say('DESMOND', 'Eleven years I have been closing that gate.', 2.6); }); } });
        if (Math.abs(K.cx() - q.x) < 60 && Math.abs(K.cy() - q.y) < 60 && q.t > 500 && K.once('gate' + q.i)) K.toast(K.key('A carrot fits through the bars. So does <b>Button</b>', 'A carrot fits through the bars. So does <b>Button</b>'), 3400);
      });
    },
    mid: function (o, K) {
      var P = K.pen; o.list.forEach(function (q) {
        if (!K.seen(q.x, 90)) return; var x = K.X(q.x), y0 = q.r0 * 16, h = (q.r1 - q.r0 + 1) * 16, up = Math.round(q.open * (h - 14)), i, on = q.on; var a = K.X(q.p0) + 8, b = K.X(q.p1) - 8; P.R('#5a3a24', a, q.y - 3, b - a, 3); P.R(on ? '#8fd86a' : '#ffd35c', a + 1, q.y - 3 + (on ? 1 : 0), b - a - 2, 2); P.oval('#5a2a3a', (a + b) / 2, q.y - 4, 9, 3); P.oval('#ff9ab0', (a + b) / 2, q.y - 5, 8, 2);
        P.ln('#d8c8a8', x + 6, y0 - 4, a + 2, q.y - 3, 1); P.clip(x - 14, y0 - 8, 30, h + 8, function () { for (i = 0; i < 4; i++) { P.R('#4a3018', x - 10 + i * 6, y0 - up, 3, h - 2); P.R('#c8925a', x - 10 + i * 6, y0 - up, 2, h - 2); P.R('#ecc08a', x - 10 + i * 6, y0 - up, 1, h - 2); } P.R('#4a3018', x - 12, y0 + 10 - up, 25, 4); P.R('#d8a468', x - 12, y0 + 10 - up, 25, 2); P.R('#4a3018', x - 12, y0 + h - 30 - up, 25, 4); P.R('#d8a468', x - 12, y0 + h - 30 - up, 25, 2); });
        [-15, 12].forEach(function (u) { P.R('#4a3420', x + u - 1, y0 - 6, 7, h + 6); P.R('#ffffff', x + u, y0 - 5, 5, h + 5); P.R('#c8d8dc', x + u + 3, y0 - 5, 2, h + 5); }); P.R('#4a3420', x - 19, y0 - 13, 41, 9); P.R('#ff8a7a', x - 18, y0 - 12, 39, 7); P.text(on ? 'OPEN' : 'SHUT', x - 6, y0 - 11, '#ffffff', 1);
      });
    },
    state: function (o) { return { on: o.list.map(function (q) { return q.on; }) }; }
  });

  /* ---- THE RAIN TANK. Every pig that shakes herself beside it fills it a hand higher, and the bathtub in it goes up ------------------------------------------ */
  SEA.toy('exuma-tank', {
    build: function (d, base, K) { return { step: d.step, list: d.list.map(function (q) { var T = 16, x0 = (base + q[0]) * T, x1 = (base + q[1] + 1) * T, b = null; K.bodies().forEach(function (e) { if (Math.abs(e.x0 - x0) < 2) b = e; }); var o = { x0: x0, x1: x1, y0: q[2], y1: q[3], y: q[2], have: 0, all: q[4] ? 2 : Math.round((q[2] - q[3]) / d.step), hole: q[4] ? 1 : 0, land: (base + (q[4] || 0)) * T, marks: Math.round((q[2] - q[3]) / d.step), drip: 0, big: null, inn: false, rides: 0, wait: 0, b: b, tx: (x0 + x1) / 2, t: 0, ev: [] }; if (b) b.y0 = o.y; o.mx = o.tx; o.my = o.y - 8; o.m = K.pad(40, { look: 'none', own: true, x: o.mx - 20, y: o.my, f: function (m) { m.x = o.mx - 20; m.y = o.my; } }); return o; }) }; },
    pre: function (o, K) { o.list.forEach(function (q) { q.t++; var to = q.y0 - Math.min(q.have, q.all) * o.step; q.y += K.clamp(to - q.y, -0.42, 0.42); if (q.b) q.b.y0 = q.y; q.tx = (q.x0 + q.x1) / 2 + Math.sin(q.t / 80) * 9; q.mx = q.tx; q.my = q.y - 8;
      if ((q.hole || K.tough.more && q.have < q.all) && q.have > 0 && ++q.drip > (q.hole ? 300 : 620)) { q.drip = 0; q.have--; K.tone(330, 0.3, { type: 'sine', vol: 0.06, slide: 220 }); }   /* (the second one has a hole; on Hard the first one has a small one too) */
      if (q.hole) bath(K, q, find(K, 'exuma-pigs')); }); },
    tick: function (o, K) {
      var s = find(K, 'exuma-pigs'); if (!s) return; o.list.forEach(function (q) {
        s.shook.forEach(function (p) { if (p.x > q.x0 || p.x < q.x0 - 150) return; q.ev.push({ t: 0, x: p.x + 8, y: p.y - 16 }); });
        q.ev.forEach(function (e) { e.t++; if (e.t === 34 && q.have < q.all) { q.have++; q.drip = 0; K.tone([262, 330, 392, 523][q.have - 1] || 523, 0.3, { type: 'sine', vol: 0.09 }); K.splash((q.x0 + q.x1) / 2, 2); if (q.have === q.all && !q.hole) { K.pop((q.x0 + q.x1) / 2 - 12, q.y - 60, 'FULL!', 70, '#8ff2e2'); K.candles(2, (q.x0 + q.x1) / 2, q.y - 40); if (K.once('full')) soon(240, 3, function (K) { K.say('KINAN', 'I am going up. In a bathtub. Because of pigs.', 2.8); }); } } }); q.ev = q.ev.filter(function (e) { return e.t < 60; });
        if (q.hole) tub(K, q, s); else if (K.tough.more && q.have > 0 && q.have < q.all && K.once('leaks')) K.toast('It <b>leaks</b>! More pigs, quickly!', 2600);
        if (Math.abs(K.cx() - q.x0) < 130 && q.have < q.all && K.once('tank' + (q.x0 > 4000 ? 2 : 1))) K.toast(q.x0 > 4000 ? 'You know this one. Pigs in, pigs out!' : 'Carrot <b>into the pool</b>, carrot <b>onto the bank</b>: wet pigs shake!', 4000);
      });
    },
    back: function (o, K) { o.list.forEach(function (q) { if (!K.seen((q.x0 + q.x1) / 2, 100)) return; K.ctx.drawImage(K.pic('raintank', 112, 68, function (P) { for (var r = 0; r < 9; r++) for (var i = -1; i < 7; i++) { var x = i * 17 + (r % 2) * 8, k = (i * 5 + r * 3 + 9) % 4; P.R('#a9c6c8', x, r * 8, 17, 8); P.R(['#e4f0ea', '#dbe9e6', '#eef6ee', '#d3e4e2'][k], x, r * 8, 16, 7); P.R('#f8fdf8', x, r * 8, 16, 1); } P.R('#ffffff', 0, 0, 112, 3); P.R('#a9c6c8', 0, 3, 112, 1); for (var n = 0; n < 5; n++) for (i = 0; i < 112; i += 12) P.R('#6aa8e0', i, 4 + n * 12, 7, 1); var g = P.g.createLinearGradient(0, 0, 0, 68); g.addColorStop(0, 'rgba(40,90,120,0)'); g.addColorStop(1, 'rgba(40,90,120,.3)'); P.g.fillStyle = g; P.g.fillRect(0, 0, 112, 68); }), K.X(q.x0), 48); }); },
    mid: function (o, K) {
      var P = K.pen; o.list.forEach(function (q) {
        if (!K.seen((q.x0 + q.x1) / 2, 100)) return; spout(K, q); var x = K.X(q.mx), y = Math.round(q.my), i; P.poly('#33485a', [x - 21, y - 1, x + 21, y - 1, x + 16, y + 14, x - 16, y + 14]); P.poly('#ffffff', [x - 20, y, x + 20, y, x + 15, y + 13, x - 15, y + 13]); P.poly('#d4e6ee', [x + 6, y, x + 20, y, x + 15, y + 13, x + 5, y + 13]); P.R('#33485a', x - 23, y - 3, 46, 4); P.R('#ffffff', x - 22, y - 3, 44, 2); P.R('#e8b040', x - 14, y + 13, 5, 4); P.R('#e8b040', x + 9, y + 13, 5, 4); P.R('#e8b040', x + 17, y - 12, 2, 9); P.R('#e8b040', x + 12, y - 12, 7, 2);
        P.oval('#5a3a10', x - 13, y - 5, 6, 4); P.oval('#ffd83a', x - 13, y - 5, 5, 3); P.oval('#ffd83a', x - 9, y - 10, 3, 3); P.R('#ff8a2a', x - 6, y - 10, 3, 2); P.R('#1b1220', x - 9, y - 11, 1, 1);
        /* the tank: old white stone with a blue line for every hand of water */
        var a = K.X(q.x0) - 16; for (i = 0; i < 4; i++) for (var r = 0; r < 2; r++) { var by = 48 + i * 16 + r * 8; P.R('#8fa8b0', a, by, 16, 8); P.R(['#fff8ec', '#f2e8da', '#fffdf4'][(i + r) % 3], a + (r ? 0 : 1), by + 1, r ? 7 : 14, 6); if (r) P.R('#f6ecdc', a + 8, by + 1, 7, 6); } P.R('#ffffff', a - 2, 46, 20, 4); P.R('#8fa8b0', a - 2, 50, 20, 1);
        if (q.have > 0 && (q.hole || K.tough.more && q.have < q.all)) jet(K, a - 1, q.hole ? 84 : 94, q.hole ? 2 : 1);
        for (i = 0; i <= q.marks; i++) { var ly = q.y0 - i * o.step; P.R(i <= q.have ? '#3f8ad8' : '#c8b8a0', K.X(q.x1) - 9, ly, 9, 2); if (i === q.marks) { P.poly('#ff6a5a', [K.X(q.x1) - 18, ly - 4, K.X(q.x1) - 10, ly + 1, K.X(q.x1) - 18, ly + 6]); } }
      });
    },
    front: function (o, K) { var P = K.pen; o.list.forEach(function (q) { q.ev.forEach(function (e) { for (var i = 0; i < 16; i++) { var u = (e.t - i * 0.7) / 36; if (u < 0 || u > 1) continue; var tx = q.x0 + 10 + (K.hash(i, 7) % 100) / 100 * (q.x1 - q.x0 - 20), x = e.x + (tx - e.x) * u, y = e.y + (q.y - e.y) * u - (78 + i * 2.4) * 4 * u * (1 - u); P.R(i % 3 ? '#8fe8f4' : '#ffffff', K.X(x), y, i % 3 ? 3 : 2, 3); } }); }); },
    state: function (o) { return { full: o.list[0].have >= o.list[0].all, have: o.list.map(function (q) { return q.have; }), y: o.list.map(function (q) { return Math.round(q.y); }), rides: o.list[1].rides, big: o.list[1].big ? o.list[1].big.ph : null, my: Math.round(o.list[1].my) }; }
  });

  /* ---- A BIGGER PIG. The second tank has a hole in it: shaken water runs out again. But a carrot in the tank is a carrot, and Dumpling has seen it.
     She takes a run, and the water has to go somewhere, and the bathtub is on top of it ---------------------------------------------------------------------- */
  function bath(K, q, s) {
    if (!s) return; var G = q.big, p = s.pigs.filter(function (e) { return e.name === 'DUMPLING'; })[1], mid = (q.x0 + q.x1) / 2, c;
    if (q.inn && p.show) { p.x += (q.x0 + 27 - p.x) * 0.1; if (!G || G.ph !== 'hop') { p.y = q.y + 15 + Math.sin(q.t / 22) * 1.4; p.show = 'swim'; p.tilt = -0.12; p.f = 1; } }
    if (!G) {
      if (K.P.dead) return; c = s.car.filter(function (e) { return !e.gone && e.st === 'float' && e.x > q.x0 && e.x < q.x1; })[0]; if (!c) return; q.big = { ph: q.inn ? 'hop' : 'look', t: 0, h: 0, lean: 0, on: false, x: 0 }; if (q.inn) return;
      if (p.x < q.x0 - 330) p.x = q.x0 - 330; p.show = 'stand'; p.lure = p.c = null; p.f = 1; p.tilt = 0; p.m.gone = true; p.nap = p.shake = 0; K.pop(p.x - 6, p.y - 48, '...!', 50, '#ffe3ea'); oink(K, 1.2, true); return;
    }
    var t = ++G.t, set = function (ph) { G.ph = ph; G.t = 0; }, fl = Math.min(112, sand(p.x));
    if (G.ph === 'look') { p.y += K.clamp(fl - p.y, -3, 3); if (t > 34) set('back'); }
    else if (G.ph === 'back') { p.show = 'walk'; p.f = 1; if (p.x > q.x0 - 150) p.x -= 1.5; p.y = fl; if (p.x <= q.x0 - 150 || t > 90) { set('run'); G.v = 0.4; K.pop(K.cx() - 22, K.cy() - 34, 'DUMPLING?', 50, '#ffffff'); } }
    else if (G.ph === 'run') {
      G.v = Math.min(4.4, G.v + 0.1); p.x += G.v; p.y = fl - (t % 14 < 5 ? 3 : 0); p.f = 1; if (t % 14 === 5) { K.noise(0.12, { filter: 'lowpass', freq: 180, vol: 0.16 }); K.haptic(10); for (var i = 0; i < 3; i++) K.part(p.x - 16, 110, { vx: -0.8 - i * 0.5, vy: -1 - i * 0.3, g: 0.1, life: 22, size: 2, color: '#fff4d6' }); }
      if (p.x >= q.x0 - 66) { set('leap'); G.x = p.x; K.pop(K.cx() - 34, K.cy() - 34, 'NO NO NO NO!', 60, '#ffffff'); K.tone(220, 0.7, { type: 'triangle', vol: 0.07, slide: 520 }); }
    } else if (G.ph === 'leap') { var u = Math.min(1, t / 46); p.show = 'fly'; p.x = G.x + (q.x0 + 30 - G.x) * u; p.y = 112 + (q.y + 10 - 112) * u - 4 * 112 * u * (1 - u); p.tilt = -0.5 + u * 1.2; if (u >= 1) boom(K, q, p, s); }
    else if (G.ph === 'hop') { u = Math.min(1, t / 40); p.show = 'fly'; p.tilt = -0.4 + u; p.y = q.y + 15 - 4 * 54 * u * (1 - u); if (u >= 1) boom(K, q, p, s); }
    else if (G.ph === 'up') { u = Math.min(1, t / 54); G.h = 232 * (1 - Math.pow(1 - u, 3)) + (u >= 1 ? Math.sin(t / 7) * 3 : 0); if (K.on(q.m) || G.on && !K.q.in && K.cy() < q.my + 30 && Math.abs(K.cx() - q.mx) < 60) G.on = true; else if (t > 20) G.on = false; if (t === 58 && G.on) { [523, 659, 784, 1047, 1319].forEach(function (f, i) { K.tone(f, 0.5, { type: 'sine', vol: 0.05, at: i * 0.09 }); }); if (K.once('view')) soon(260, 4, function (K) { K.say('KINAN', 'I can see Dad from here! The boat has not moved.', 2.6); }); } if (t > (G.on ? 190 : 70)) set(G.on ? 'lean' : 'down'); }
    else if (G.ph === 'lean') { u = Math.min(1, t / 88); G.lean = u * u * (3 - 2 * u); if (u >= 1) set('set'); }
    else if (G.ph === 'set') { if (K.on(q.m)) G.t = Math.min(t, 1); if (G.t > 34) { if (G.on) q.rides++; set('down'); G.h0 = G.h; G.l0 = 1; } }
    else if (G.ph === 'down') { if (t === 1) { G.h0 = G.h; G.l0 = G.lean; } u = Math.min(1, t / 58); G.h = G.h0 * (1 - u * u); G.lean = G.l0 * (1 - u) * (1 - u); if (u >= 1) { K.splash(mid, 5, true); K.snd.splash(); q.big = null; if (!G.on && K.cx() < q.land - 20) K.toast('First into the <b>bathtub</b>, then the carrot!', 3000); return; } }
    if (G.h > 0 || G.lean) { var L = G.lean, y0 = q.y - 8 - G.h; q.mx = mid + (q.tx - mid) * Math.max(0, 1 - G.h / 80) + L * (q.land - mid); q.my = y0 + (-18 - y0) * L * L; if (G.ph !== 'set' && K.t % (K.lite ? 5 : 1) === 0) { var h = K.hash(K.t, 11); K.part(q.mx + h % 50 - 25, q.my + 20, { vx: (h % 9 - 4) * 0.35, vy: 0.4 - h % 3 * 0.5, g: 0.14, life: 46, size: 1 + h % 2, color: h % 3 ? '#dffcff' : '#7fe0f0' }); } }
  }
  function boom(K, q, p, s) {
    var mid = (q.x0 + q.x1) / 2, G = q.big; G.ph = 'up'; G.t = 0; G.h = 0; G.lean = 0; G.on = K.on(q.m); q.inn = true; p.show = 'swim'; p.tilt = 0; s.car.forEach(function (c) { if (c.x > q.x0 - 4 && c.x < q.x1 + 4 && !c.gone) c.gone = true; }); K.splash(q.x0 + 20, 9, true); K.splash(mid, 9, true); K.splash(q.x1 - 16, 8, true); K.snd.splash(); K.haptic(60); K.noise(1.5, { filter: 'bandpass', freq: 620, vol: 0.14 }); K.tone(82, 0.5, { type: 'sine', vol: 0.16, slide: 46 }); K.tone(150, 0.9, { type: 'triangle', vol: 0.07, slide: 760, at: 0.05 }); K.pop(p.x - 26, q.y - 40, 'SPLOOOSH!', 80, '#8ff2e2'); oink(K, 1.2, true);
    for (var i = 0; i < (K.lite ? 14 : 46); i++) { var h = K.hash(i, 23), a = (h % 100) / 100 * 3.14; K.part(q.x0 + 10 + (h >> 4) % 90, q.y - 4, { vx: Math.cos(a) * (2 + i % 4), vy: -Math.sin(a) * (3.5 + i % 5), g: 0.17, life: 56, size: 1 + i % 3, color: i % 3 ? '#dffcff' : '#6fd8ec' }); } var g = find(K, 'exuma-thief'); if (g && !g.on && g.st === 'off') K.pop(g.x - 70, g.y - 26, 'GOOD HEAVENS.', 100, '#ffffff');
  }
  function tub(K, q, s) {   /* nobody falls out of a bathtub on top of a fountain, unless he jumps; and what Desmond says about it */
    var P = K.P, G = q.big, cx = K.cx(); if (G && G.on && (G.ph === 'up' || G.ph === 'lean') && Math.abs(cx - q.mx) < 26 && P.vy > -1.2 && P.y + P.h > q.my - 14 && P.y + P.h < q.my + 26 && !K.input.jumpBuf && !P.dead) { P.y = q.my - P.h; P.vy = 0; P.onGround = true; P.rideM = q.m; }
    if (q.rides || G || Math.abs(cx - q.x0) > 150 || s && !s.bag) return; q.wait++; if ((q.have > 0 && q.drip > 90 || q.wait > 300) && K.once('hole')) { soon(560, 5, function (K) { if (!q.big && !q.rides) K.say('DESMOND', 'That one has a hole in it. You will need a bigger pig.', 2.8); }); q.wait = 301; } if (q.wait === 640 || q.wait > 640 && q.wait % 900 === 0) K.toast(K.on(q.m) ? K.key('A bigger pig? <b>KICK</b>: a carrot!', 'A bigger pig? <b>X</b>: a carrot!') : 'Into the <b>bathtub</b>! And then: a carrot', 3600);
  }
  function jet(K, x, y, n) { var P = K.pen; P.R('#4a3420', x - 1, y - 2, 4, 5); for (var i = 0; i < 26; i++) { var u = i / 26, X = x - u * 26 * (n > 1 ? 1.3 : 0.7), Y = y + u * u * (112 - y), w = (i + (K.t >> 1)) % 5; P.R(w ? '#7fdcee' : '#ffffff', X, Y, n > 1 ? 3 : 2, n + 1); } P.R('#ffffff', x - 26 * (n > 1 ? 1.3 : 0.7) - 4 + K.t % 4, 110, 8, 2); }
  function spout(K, q) {   /* the water that had to go somewhere */
    var G = q.big; if (!G || G.h < 5) return; var P = K.pen, mid = (q.x0 + q.x1) / 2, y0 = q.y + 3, x1 = q.mx, y1 = q.my + 17, cy = y0 - G.h * 1.12, st = K.lite ? 8 : 4, n = Math.max(3, Math.ceil((Math.abs(y1 - y0) + Math.abs(x1 - mid)) / st)), i, at = function (u) { var a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u; return [K.X(a * mid + b * mid + c * x1), Math.round(a * y0 + b * cy + c * y1), 19 - 7 * Math.sin(u * 2.4) + Math.sin(K.t * 0.45 + u * 26) * 2]; }, L = []; for (i = 0; i <= n; i++) L.push(at(i / n)); L.forEach(function (e, j) { var z = L[Math.min(n, j + 1)]; e.push(Math.min(e[1], z[1]) - 1, Math.abs(z[1] - e[1]) + Math.min(9, Math.abs(z[0] - e[0])) + 3); });
    L.forEach(function (q2) { P.R('#4fc0dc', q2[0] - q2[2], q2[3], q2[2] * 2, q2[4]); }); L.forEach(function (q2, j) { P.R('#8fe6f2', q2[0] - q2[2] * 0.66 + Math.sin(K.t * 0.3 + j * 0.5) * 2, q2[3], q2[2] * 1.3, q2[4]); }); L.forEach(function (q2, j) { P.R('#dffcff', q2[0] - q2[2] * 0.3 + Math.sin(K.t * 0.4 + j * 0.4) * 3, q2[3], q2[2] * 0.5, q2[4]); if ((j + (K.t >> 1)) % 6 === 0) { P.R('#ffffff', q2[0] - q2[2] - 2, q2[1], 4, 5); P.R('#ffffff', q2[0] + q2[2] - 2, q2[1] + 3, 4, 5); } });
    for (i = 0; i < 7; i++) { var a = i * 0.9 + K.t / 6; P.oval('#ffffff', K.X(x1) - 24 + i * 8, y1 + 2 + Math.sin(a) * 3, 8, 6); P.oval('#dffcff', K.X(mid) - 30 + i * 10, y0 + Math.sin(a + 1) * 2, 9, 5); }
  }

  /* ---- THE HOLLOW UNDER THE STEPS: there is only sand in front of it. Pancake thinks there is more ---- */
  SEA.toy('exuma-dig', {
    build: function (d, base, K) { gate(K, base + d.col, d.r0, d.r1, true); return { c: base + d.col, r0: d.r0, r1: d.r1, x: (base + d.col) * 16 + 8, y: (d.r1 + 1) * 16, dig: 0, t: 0, done: false }; },
    tick: function (o, K) {
      var s = find(K, 'exuma-pigs'); o.t++; if (!s || o.done) return; var p = s.pigs.filter(function (q) { return q.name === 'PANCAKE'; })[0]; if (!o.dig) { s.ate.forEach(function (e) { if (e.p === p && Math.abs(e.x - o.x) < 46) { o.dig = 1; } }); if (Math.abs(K.cx() - o.x) < 200 && o.t % 240 === 0) K.pop(p.x + (p.x > o.x ? -20 : 8), p.y - 36, 'SNIFF SNIFF', 60, '#ffe3ea'); return; }
      o.dig++; p.nap = 0; p.stay = 200; p.vx = 0; p.x += (o.x + 26 - p.x) * 0.1; p.f = -1; if (o.dig % 4 === 0) { for (var i = 0; i < 4; i++) K.part(o.x + 10, o.y - 6, { vx: 1.2 + i * 0.7, vy: -2.6 - i * 0.3, g: 0.2, life: 30, size: 2, color: i % 2 ? '#fff4d6' : '#e8cc98' }); } if (o.dig % 10 === 0) K.noise(0.08, { filter: 'lowpass', freq: 700, vol: 0.07 });
      if (o.dig > 90) { o.done = true; gate(K, o.c, o.r0, o.r1, false); [523, 659, 784, 1047].forEach(function (f, i) { K.tone(f, 0.2, { type: 'square', vol: 0.05, at: i * 0.08 }); }); K.pop(o.x - 6, o.y - 44, '!', 50, '#ffd23f'); soon(400, 3, function (K) { K.say('DESMOND', 'She has been telling us about that place for years. We thought it was gas.', 3); }); }
    },
    back: function (o, K) { if (!K.seen(o.x - 50, 90)) return; var P = K.pen, a = K.X(164 * 16) - 2, w = 7 * 16 + 4; P.R('#8a6a4c', a, 80 - 2, w, 34); for (var i = 0; i < 9; i++) P.oval(i % 2 ? '#9c7a58' : '#765a40', a + 8 + (i * 37) % (w - 14), 84 + (i * 17) % 24, 8, 5); P.glow('#ffd98a', a + 24, 100, 44, 0.5); },
    front: function (o, K) { if (o.done || !K.seen(o.x, 60)) return; var P = K.pen, x = K.X(o.x), g = K.ctx, im = K.pic('sandpile', 60, 46, function (P2) { for (var i = 0; i < 40; i++) { var f = i / 40, w = 12 + Math.sqrt(f) * 17; P2.R('#d8b888', 30 - w * 0.8, 6 + i, w * 1.8, 1); P2.R('#fbeccb', 30 - w * 0.8 + 1, 6 + i, w * 1.6, 1); if (i % 6 === 2) P2.R('#e4c898', 30 - w * 0.4 + (i * 7) % 14, 6 + i, 9, 1); } P2.oval('#ff9a8a', 40, 38, 3, 2); P2.oval('#fff8ea', 22, 32, 2, 1); }), k = o.dig ? 1 - o.dig / 100 : 1; g.drawImage(im, x - 30, Math.round(o.y - 46 * k), 60, Math.ceil(46 * k)); void P; },
    state: function (o) { return { done: o.done, dig: o.dig }; }
  });

  /* ---- MOM'S CHAIR, and Mango, who was there first ---- */
  function chair(P, x, y, k) { var l = function (c, u, v, s, t, w) { P.ln(c, x + u * k, y + v * k, x + s * k, y + t * k, Math.round(w * k)); }, i; l('#6a4424', -10, -1, 6, -9, 2); l('#6a4424', 9, -1, -6, -9, 2); l('#8a5c34', -10, -8, 8, -8, 2); for (i = 0; i < 6; i++) l(i % 2 ? '#ff7a6a' : '#fff8ea', -9 + i * 3, -10, -7 + i * 3, -10, 3); l('#8a5c34', 7, -8, 15, -25, 2); for (i = 0; i < 6; i++) l(i % 2 ? '#fff8ea' : '#ff7a6a', 7 + i * 1.3, -11 - i * 2.4, 9 + i * 1.3, -11.8 - i * 2.4, 3); }
  SEA.toy('exuma-chair', {
    build: function (d, base) { return { x: (base + d.col) * 16, end: (base + d.end) * 16, t: 0, up: 0 }; },
    tick: function (o, K) { o.t++; if (Math.abs(K.cx() - o.x) < 60 && o.t % 300 === 0) oink(K, 1.4); var s = find(K, 'exuma-pigs'); if (s && Math.abs(K.cx() - o.x) < 60) hello(s, K, 'MANGO', o.x, 50); if (s && !o.fed) s.car.forEach(function (c) { if (!c.gone && c.st !== 'fly' && Math.abs(c.x - o.x) < 26) { c.gone = true; o.up = 60; o.fed = true; oink(K, 1); K.pop(o.x - 8, o.y || 60, 'MMF', 50, '#ffe3ea'); soon(300, 2, function (K) { K.say('DESMOND', 'He did not even wake up. That is a gift.', 2.6); }); } }); if (o.up > 0) o.up--; },
    mid: function (o, K) {
      var P = K.pen, b = Math.sin(o.t / 34) * 0.8; if (K.seen(o.x, 50)) { var x = K.X(o.x); P.oval('rgba(120,80,40,.25)', x + 3, 112, 26, 2); chair(P, x, 112, 2.1); drawPig(K, o.x - 1, 107 + b * 0.5, 1, 'tan', o.up ? 'eat' : 'sleep', o.up ? Math.floor(o.t / 6) % 2 : 0, 1.05, -0.5); hat(P, x + 20, 71 + b, 1); if (o.t % 90 < 60) P.text('z', x + 34 + o.t % 90 / 9, 66 - o.t % 90 / 5, '#ffffff', 1 + (o.t % 90 > 40 ? 1 : 0)); K.person('mom', o.x - 38, 112, { f: 1 }); }
      var bt = K.seen(o.end, 50) && find(K, 'exuma-boat'); if (bt) { x = K.X(o.end); P.oval('rgba(120,80,40,.25)', x + 3, 112, 24, 2); chair(P, x, 112, 1.7); if (!bt.nap) return; drawPig(K, o.end + 1, 103 + b * 0.5, 1, 'spot', 'sleep', 0, 0.62, -0.45); if (o.t % 100 < 70) P.text('z', x + 22 + o.t % 100 / 10, 74 - o.t % 100 / 6, '#ffffff', 1); }
    },
    state: function (o) { return { fed: !!o.fed }; }
  });

  /* ---- DESMOND'S BASKET: a high throw for somebody who can. What falls out was somebody's lunch once ---- */
  SEA.toy('exuma-basket', {
    build: function (d, base) { return { c: base + d.col, r: d.row, x: (base + d.col) * 16 + 8, t: 0, sw: 0, open: false, n: 0 }; },
    tick: function (o, K) {
      if (++o.t === 1) K.set(o.c, o.r, 1); o.sw *= 0.985; if (o.open) return; var s = find(K, 'exuma-pigs'), y = 40; if (!s) return; var X = o.x; s.car.forEach(function (c) { if (c.gone || c.st !== 'fly' || c.vy < 0) return; if (Math.abs(c.x - X) < 11 && c.y > y - 5 && c.y < y + 8) { c.gone = true; o.open = true; o.sw = 1; K.set(o.c, o.r, 0); K.candles(3, X, y); K.pop(X - 26, y - 18, 'IN THE BASKET!', 70, '#ffe08a'); [659, 784, 988, 1319].forEach(function (f, i) { K.tone(f, 0.16, { type: 'square', vol: 0.05, at: i * 0.07 }); }); } else if (Math.abs(c.x - X) < 26 && c.y > y && c.y < y + 14 && !c.miss) { c.miss = true; o.n++; o.sw = 0.5; } });
      if (Math.abs(K.cx() - X) < 120 && K.once('basket')) K.toast(K.key('<b>▲ + KICK</b>: a high throw. Into the basket?', '<b>↑ + X</b>: a high throw. Into the basket?'), 3600);
    },
    mid: function (o, K) { if (!K.seen(o.x, 40)) return; var P = K.pen, s = Math.sin(o.t / 11) * o.sw * 4, x = K.X(o.x) + Math.round(s), i; P.ln('#c8b48a', K.X(o.x), 28, x - 8, 40, 1); P.ln('#c8b48a', K.X(o.x), 28, x + 8, 40, 1); P.poly('#5a3a20', [x - 12, 39, x + 12, 39, x + 8, 56, x - 8, 56]); P.poly('#d8a45a', [x - 11, 40, x + 11, 40, x + 7, 55, x - 7, 55]); for (i = 0; i < 4; i++) P.R('#a87838', x - 9 + (i % 2), 43 + i * 3, 18 - i * 1.4, 1); P.oval('#5a3a20', x, 39, 13, 3); P.oval('#8a5c2c', x, 39, 11, 2); P.ln('#c8b48a', x, 56, x, 63, 1); if (o.open) { P.R('#6a4424', x - 9, 62, 18, 3); P.R('#d8a45a', x - 9, 62, 18, 1); return; } P.R('#5a3a20', x - 9, 63, 18, 18); P.R('#e0b070', x - 8, 64, 16, 16); P.R('#b88848', x - 8, 71, 16, 2); P.ln('#b88848', x - 7, 65, x + 6, 78, 1); P.R('#ff8aa0', x - 2, 64, 4, 16); },
    state: function (o) { return { open: o.open }; }
  });

  /* ---- NINE PIGS, ONE ROPE. One carrot, one pull; then they swim, and he rides; and then there is a sandbank in the way, and they do not slow down --------------- */
  var TEAM = [['DUMPLING', 'pink', 1.16, 430.8], ['HAROLD', 'grey', 1, 428.7], ['BISCUIT', 'tan', 1, 444.4], ['COCONUT', 'brown', 1, 426.8], ['PANCAKE', 'brown', 1, 446.4], ['SALT', 'white', 1, 424.7], ['PEPPER', 'black', 1, 422.7], ['MANGO', 'tan', 1, 441.2], ['BUTTON', 'spot', 0.62, 437]];   /* (and where each of them goes at the end) */
  SEA.toy('exuma-boat', {
    build: function (d, base, K) {
      var T = 16, o = { x: (base + d.col) * T, v: 0, n: 0, heave: 0, st: 'stuck', t: 0, xa: (base + d.ramp[0]) * T, xr: (base + d.ramp[1]) * T, xl: (base + d.land) * T, stop: (base + d.stop) * T, y: 112, a: 0, on: false, next: 0, hint: 0, rest: 0, slip: 0, walk: 0, leave: 0, end: (base + 431) * T, team: TEAM.map(function (q, i) { return { name: q[0], coat: q[1], k: q[2], nap: 0, y: 130, a: 0, i: i, spot: (base + q[3]) * T, X: 0 }; }) }; o.sf = 132; o.m = K.pad(66, { look: 'none', own: true, x: o.x - 40, y: o.y - 13, f: function (m) { m.x = o.x - 40; m.y = o.y - 13; } }); return o;
    },
    path: function (o, x, low, k) {   /* the way through the sea, over the sandbank and through the air: [y of the feet or the keel, tilt, is it flying] */
      if (x > o.xr && x < o.xl) { var f = (x - o.xr) / (o.xl - o.xr); return [112 + (132 + low - 112) * f - 120 * 4 * f * (1 - f), Math.max(-0.6, Math.min(0.6, Math.atan2(20 - 480 * (1 - 2 * f), o.xl - o.xr) * 0.8)), true]; } var s = 132 + low + Math.sin(k + x / 40) * 0.8; return [Math.min(s, sand(x)), x > o.xa && x <= o.xr ? -0.5 : 0, false];
    },
    pre: function (o, K) {
      o.t++; var cx = K.cx(); if (Math.abs(cx - o.x) > 900 && o.st === 'stuck') return; o.on = K.on(o.m); if (o.heave > 0) { o.heave--; if (o.heave < 26 && o.heave > 5) o.x += 0.95; } var P = PATH(o, K);
      if (o.slip > 0) { o.slip--; o.x -= 0.76; } if (K.tough.more && o.st === 'stuck' && o.n > 0 && !o.heave && ++o.rest > 400) { o.rest = 0; o.n--; o.slip = 25; K.pop(o.x + 40, 78, 'AND... BACK.', 60, '#ffffff'); K.noise(0.4, { filter: 'lowpass', freq: 300, vol: 0.08 }); }   /* (on Hard the sea wants the boat to stay: keep the carrots coming) */
      if (o.st === 'float') { o.v = 0; if (o.on && ++o.walk > 34) { o.st = 'go'; o.t = 0; o.walk = 0; soon(300, 3, function (K) { K.say('DAD', 'On, Biscuit! On, Dumpling! On... the other ones!', 2.6); }); oink(K, 1, true); } }
      if (o.on) o.hold = true; else if (K.q.in || K.P.onGround || K.P.dead) o.hold = false; else if (o.hold && o.st === 'go' && Math.abs(cx - o.x) < 70 && !K.input.left) K.P.x += Math.max(0, o.v - Math.max(0, K.P.vx));   /* (a jump on a moving boat comes down on the boat) */
      if (o.st === 'go') { var air = o.x > o.xr && o.x < o.xl, far = !o.hold && Math.abs(cx - o.x) > 70 && !air, left = o.stop - o.x, to = far && o.x < o.xa ? (cx < o.x - 60 && o.x > 349 * 16 ? -2.4 : 0) : left < 150 ? Math.max(0.3, left * 0.02) : air ? 2.1 : 2.7; if (to < 0 && o.t % 60 === 0) { K.pop(o.x - 20, o.y - 50, 'BEEP. BEEP.', 50, '#ffffff'); K.tone(880, 0.16, { type: 'square', vol: 0.04 }); } o.v += (to - o.v) * (air ? 0.02 : 0.03); o.x += o.v; if (!air && Math.floor(o.t) % 5 === 0) K.dent(o.x + 30, 1, 10); if (left < 3) { o.st = 'moor'; o.t = 0; } if (air && !o.air) { o.air = true; K.noise(1.6, { filter: 'bandpass', freq: 700, vol: 0.07 }); [392, 523, 659, 784, 1047, 1319].forEach(function (f, i) { K.tone(f, 0.5, { type: 'sine', vol: 0.05, at: i * 0.11 }); }); } if (!air && o.air && !o.down) { o.down = true; K.splash(o.x, 7, true); K.splash(o.x + 40, 5, true); K.snd.splash(); K.haptic(40); K.candles(9, o.x, o.y - 50); } if (o.down && K.once('flew')) soon(400, 6, function (K) { K.say('KINAN', 'Mom. The pigs FLEW.', 1.8); }); if (o.down && o.x > o.xl + 120 && K.once('flew2')) soon(560, 6, function (K) { K.say('MOM', 'I know. I was there.', 2); }); }
      var q = P(o.x, 7); o.y = q[0]; o.a += (q[1] - o.a) * 0.14;
    },
    tick: function (o, K) {
      var s = find(K, 'exuma-pigs'), P = K.P, fy = P.y + P.h; if (!o.on && !K.q.in && !P.dead && P.vy >= 0 && Math.abs(K.cx() - o.x) < 32 && o.fy <= o.m.y + 1 && fy >= o.m.y && fy < o.m.y + 14) { P.y = o.m.y - P.h; P.vy = 0; P.onGround = true; P.rideM = o.m; } o.fy = P.y + P.h;   /* (on the slope of the beach the ground was sometimes quicker than the boat) */
      if (o.on && (o.st === 'go') && P.vy > -1.2 && !K.input.jumpBuf) { P.y = o.m.y - P.h; P.vy = 0; P.onGround = true; P.rideM = o.m; }   /* (nobody falls off a flying boat) */
      if (o.st === 'moor') { o.team.forEach(function (p) { if (!p.X) p.X = BEHIND(o, p.i); var d = p.spot - p.X; p.v = o.t < 30 || Math.abs(d) < 3 ? 0 : (d > 0 ? 1 : -1) * Math.min(p.i === 8 ? 2.6 : 1.7, 0.4 + Math.abs(d) * 0.05); p.X += p.v; if (p.i === 8 && !o.nap && o.t > 40 && Math.abs(d) < 5) { o.nap = true; oink(K, 0.6); } }); if (K.cx() > 424 * 16) o.leave = Math.min(1, o.leave + 0.007); if (o.t === 200) K.noise(0.8, { filter: 'bandpass', freq: 1300, vol: 0.12 }); if (o.t === 224) K.pop(429 * 16, 50, 'NINE SHOWERS!', 80, '#dffcff'); if (o.t > 200 && o.t < 250 && o.t % 2 === 0) for (var j = 0; j < (K.lite ? 2 : 6); j++) { var u = (K.hash(o.t, j) % 100) / 100 * 3.14; K.part((425 + j * 1.5) * 16, 100, { vx: Math.cos(u) * 3.4, vy: -Math.sin(u) * 4.4, g: 0.16, life: 40, size: 1 + j % 2, color: j % 2 ? '#dffcff' : '#7fe0f0' }); } }
      if (o.st !== 'stuck' || !s) { if (o.st === 'float' && o.t % 300 === 160 && !o.on) K.toast('All aboard! <b>Jump into the boat</b>', 2600); return; } o.team.forEach(function (p) { if (p.nap > 0) p.nap--; });
      s.car.forEach(function (c) { if (c.gone || c.dad || c.t < 12 || Math.abs(c.x - o.x) > 40 || c.y < o.y - 30 || o.on && c.st === 'fly') return; c.dad = true; c.st = 'fly'; c.t = 1; c.y = o.y - 34; c.x = o.x - 24; c.vx = 4.6; c.vy = -3.6; K.tone(480, 0.1, { type: 'triangle', vol: 0.06, slide: 800 }); K.pop(o.x - 44, o.y - 56, K.once('fordad') ? 'FOR ME? ...OH.' : 'PASS IT ON!', 70, '#ffe08a'); });   /* (what lands in the boat, Dad throws on) */
      if (o.heave > 0) return; s.car.forEach(function (c) { if (c.gone || o.heave || c.t < 7 || c.x < o.x + 34) return; var b = o.team[o.next % 9]; o.next++; c.gone = true; b.nap = 26; o.heave = 40; o.rest = 0; o.n++; K.haptic(22); oink(K, b.k, true); K.pop(o.x + 70, 84, ['HEAVE!', 'AND... HEAVE!', 'HEAVE, HAROLD!', 'HEAVE!', 'ALL TOGETHER!'][o.n - 1] || 'HEAVE!', 44, '#ffe08a'); K.noise(0.5, { filter: 'lowpass', freq: 380, vol: 0.1 }); K.splash(o.x + 100, 1.6); [196, 220, 262, 294, 392].slice(0, o.n).forEach(function (f, i) { K.tone(f, 0.2, { type: 'triangle', vol: 0.06, at: i * 0.06 }); });
        if (o.n === 1 && K.once('moved')) soon(260, 3, function (K) { K.say('DAD', 'It moved! That was mostly me.', 2.2); }); if (o.n >= (K.tough.soft ? 3 : 5)) { o.st = 'float'; o.t = 0; K.splash(o.x + 20, 5, true); K.candles(5, o.x, 70); K.pop(o.x - 26, o.y - 60, 'SHE FLOATS!', 100, '#8ff2e2'); } });
      if (!o.n && Math.abs(K.cx() - o.x) < 130 && ++o.hint % 500 === 200) K.toast('Throw the carrots <b>to the pigs</b>: one carrot, one pull', 3000);
    },
    back: function (o, K) {
      if (o.st !== 'go') return; var g = K.ctx, rb = (o.x + 60 - o.xr) / (o.xl - o.xr); if (rb > 0 && rb < 1.5) { var mid = K.X((o.xr + o.xl) / 2), al = Math.sin(Math.min(1, rb / 1.5) * 3.14); g.save(); g.lineWidth = 5; ['#ff7a8a', '#ffb45a', '#ffe56a', '#7ae08a', '#6ac0ff', '#b89aff'].forEach(function (c, n) { g.globalAlpha = al * 0.5; g.strokeStyle = c; g.beginPath(); g.ellipse(mid, 136, 196 - n * 5, 172 - n * 5, 0, Math.PI, Math.PI * (1 + Math.min(1, rb * 1.4))); g.stroke(); }); g.restore(); }   /* (all that spray, and the sun behind them) */
    },
    mid: function (o, K) {
      var P = K.pen, cx = K.cx(); if (cx < 60 * 16) { K.person('dad', 5 * 16, 112, { f: 1, wave: K.t % 240 < 50 }); K.person('mom', 7 * 16 + 8, 112, { f: 1 }); } if (Math.abs(o.x - cx) > 700) return; var g = K.ctx, PT = PATH(o, K), hx = K.X(o.x), pull = o.heave > 5 && o.heave < 28 ? 1 : 0, i, last = null, pigs = find(K, 'exuma-pigs');
      if (o.st === 'go' && !K.lite) { var u = (o.x - o.xr) / (o.xl - o.xr); if (u > -0.2 && u < 1.1) P.glow('#fff2b0', hx + 60, o.y - 50, 150, 0.4 * Math.sin(K.clamp(u, 0, 1) * 3.14)); }
      var far = o.st === 'moor' ? 1 : 0; for (i = 8; i >= 0; i--) { var p = o.team[i], X = far && p.X || BEHIND(o, i), low = 13 * p.k + (i % 2 ? 5 : -4), q = PT(X, low); p.a += (q[1] - p.a) * 0.2; var pose = p.nap > 0 ? 'eat' : q[2] ? 'fly' : q[0] >= 132 + low - 3 ? 'swim' : 'walk', y = q[0] + (i % 2 && !q[2] && pose === 'walk' ? 2 : 0) + (q[2] ? Math.sin(K.t / 9 + i) * 2 : 0); if (!far) { if (last) P.ln('#e8d8b0', last[0], last[1], K.X(X) + 8, y - 12 * p.k, 1); else P.ln('#e8d8b0', hx + 38, o.y - 12, K.X(X) + 8, y - 12 * p.k, 1); last = i % 2 ? last : [K.X(X), y - 12 * p.k]; } if (K.seen(X, 40) && (i !== 8 || pigs && pigs.team && !o.nap)) { var wet = far && o.t > 200 && o.t < 250; if (far && !wet && pose === 'walk' && !p.v) pose = 'stand'; drawPig(K, X + pull * 3, y, far && (p.v < 0 || !p.v && i === 7) ? -1 : 1, p.coat, pose, pose === 'stand' ? (K.t + i * 31) % 170 < 8 ? 1 : 0 : Math.floor(K.t / (pull || o.st === 'go' ? 3 : 8) + i) % 4, p.k, q[2] ? p.a : 0, wet ? Math.sin(K.t * 1.9 + i) * 0.34 : 0); if (p.name === 'MANGO') hat(P, K.X(X) + 14, Math.round(y - 30), 1); if (pull && K.t % 3 === 0) K.dent(X - 14, 0.8, 7); if (q[2] && !K.lite && K.t % 4 === i % 4) K.part(X - 16, y - 8, { vx: -0.5, vy: 0.4, g: 0.05, life: 26, size: 1, color: '#dffcff' }); } }
      var w = o.leave;   /* (they get out when he does) */
      var crew = function (who, dx, tx) { if (w > 0) { var X = o.x + dx + (tx - o.x - dx) * w; K.person(who, X, w < 1 && X < o.x + 40 ? o.y - 13 : Math.min(sand(X), 134), { f: 1 }); } else if (Math.abs(o.a) < 0.02) K.person(who, o.x + dx, o.y - 11, { f: 1, wave: K.t % 200 < 40 }); };
      g.save(); g.translate(hx, Math.round(o.y)); g.rotate(o.a); g.translate(-hx, -Math.round(o.y)); if (Math.abs(o.a) >= 0.02 && !w) { K.person('dad', o.x - 30, o.y - 11, { f: 1, wave: true }); K.person('mom', o.x + 24, o.y - 11, { f: 1, wave: K.t % 60 < 30 }); } else { crew('dad', -30, 431.6 * 16); crew('mom', 24, 433.4 * 16); } g.restore(); if (!o.on && !o.hold) HULL(o, K);
    },
    front: function (o, K) {
      if (o.on || o.hold) HULL(o, K); var u = (o.x - o.xr) / (o.xl - o.xr); if (o.st !== 'go' || u < 0.16 || u > 1.02) return;
      var P = K.pen, a = u < 0.56, s = a ? 'FINE.' : 'I TAKE IT BACK.', w = s.length * 8 + 9, x = K.clamp(K.X(o.x + 26) - (w >> 1) + 16, 4, K.W - w - 4), y = Math.round(o.y - Math.abs(Math.sin(o.a)) * 28) - 62; P.R('#23344a', x - 1, y - 1, w + 2, 19); P.R('#ffffff', x, y, w, 17); P.poly('#23344a', [K.X(o.x + 21), y + 17, K.X(o.x + 31), y + 17, K.X(o.x + 25), y + 27]); P.poly('#ffffff', [K.X(o.x + 22), y + 16, K.X(o.x + 30), y + 16, K.X(o.x + 25), y + 25]); P.text(s, x + 5, y + 4, '#33285a', 2);   /* (Mom, exactly now: this one must not wait for its turn) */
    },   /* (he stands in it, or he walks past it) */
    hull: function (o, K) {
      if (!K.seen(o.x, 70)) return; var g = K.ctx, P = K.pen, x = K.X(o.x), y = Math.round(o.y) + (o.heave > 5 && o.heave < 28 ? o.heave % 2 : 0); g.save(); g.translate(x, y); g.rotate(o.a || (o.st === 'stuck' ? -0.05 * (1 - o.n / 5) : 0)); g.drawImage(K.pic('notsunk', 104, 40, function (P2) { P2.g.translate(50, 34); P2.poly('#23344a', [-46, -17, 44, -18, 52, -21, 40, 0, 30, 4, -38, 4]); P2.poly('#ffffff', [-44, -15, 44, -16, 49, -18, 43, -7, -42, -7]); P2.poly('#ff6a5a', [-42, -7, 43, -7, 39, -1, 29, 3, -37, 3]); P2.R('#23344a', -45, -17, 92, 1); P2.R('#ffd24a', -43, -13, 88, 2); P2.poly('#d84a40', [-40, -2, 40, -2, 29, 3, -37, 3]); P2.text('NOT SUNK', -24, -5, '#ffffff', 1); P2.R('#23344a', -50, -22, 6, 20); P2.R('#4a5a6a', -49, -21, 4, 12); P2.R('#d8e4ea', 36, -20, 3, 4); }), -50, -34); g.restore(); void P;
    },
    again: function (o) { if (o.st === 'go') { o.st = 'float'; o.walk = 0; } }, state: function (o) { return { st: o.st, n: o.n, x: +(o.x / 16).toFixed(1), y: Math.round(o.y), on: o.on }; }
  });
  function HULL(o, K) { K.S.toys.forEach(function (t) { if (t.name === 'exuma-boat') t.K.hull(o, K); }); }
  function BEHIND(o, i) { return o.x + 74 + (4 - (i >> 1)) * 33 + (i % 2 ? 13 : 0); }   /* (where pig i swims: two and two, Button last) */
  function PATH(o, K) { var f = null; K.S.toys.forEach(function (t) { if (t.name === 'exuma-boat') f = t.K.path; }); return function (x, low) { return f(o, x, low, K.t / 26); }; }
})();
