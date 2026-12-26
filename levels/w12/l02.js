/* WORLD 12, THE BAHAMAS (docs/BAHAMAS.md, docs/BAHAMAS-KIT.md). 12-2 THE CORAL GARDEN: a drift dive on the reef of Andros. The current has him, he steers.
   THE SCHOOL is the game: little silver fish join him, one, five, thirty, a hundred. The coral is alive: touching it does not hurt him, but the garden shuts all its
   doors for a moment, the colours go, and a part of his school darts off. With enough of them a KICK is a signal, and they become something:
     1  a big fish, bigger than Harold, who only moves for somebody bigger;   2  a hundred little mirrors that carry sunlight to the night flowers in the grotto;
     3  an arrow that splits a current nobody can swim up alone;   then the long garden, two forks with three streams each, and the one with the teeth.
   THE LONG GARDEN SLEEPS LATE: it has no colours on yet. The school is made of mirrors, so it takes the colour of a coral that is already awake and carries it to
   the others: close by, never touching. The second fork is a roundabout (the deep stream runs back), and at its end sleeps the grandmother of the garden: pink,
   gold and blue, one after the other, and she opens, and all of it is awake.
   At the end they close round him like a silver ball, and open it at the blue edge of the reef. Mom's chair: it sank. Harold has it now.
   The rule a player can see: grey rock is rock; if it has a colour, it is somebody. */
(function () {
  var SEA = typeof self === 'undefined' ? null : self.KV_SEA;   /* (the checks in Node read only the data) */
  var ground = [], run = function (n, a, b) { for (var i = 0; i < n; i++) ground.push(Math.round((a + (b == null ? 0 : (b - a) * i / (n - 1))) * 2) * 8); };
  run(24, -8); run(5, -7.5, -5.5); run(11, -5); run(12, -4, 7); run(12, 8); run(4, 7.5, 6); run(8, 6); run(4, 6.5, 8); run(8, 8); run(6, 9, 14);   /* the beach, knee-deep, down the slope, the little garden (0-93) */
  run(74, 14); run(4, 13, 10); run(24, 10); run(4, 10.5, 12); run(66, 12); run(5, 11, 7);                                                          /* the first fork, Harold's garden, the grotto (94-270) */
  run(40, 6); run(8, 7, 14); run(168, 14); run(11, 13, 3); run(10, 3); run(10, 2, -7); run(20, -8);                                                  /* the tide cut, the long garden, the blue edge, Harold's ledge, the last beach */

  /* rock: all of it is grey, and all of it may be touched. (The islands between the streams stand on legs that are painted behind them) */
  var ROCK = [
    [69, -1, 78, 0], [71, 1, 73, 2], [70, -2, 76, -2],                                                                                               /* the first arch */
    [104, 0, 162, 1], [110, -1, 117, -1], [127, 2, 133, 2], [146, -1, 153, -1],                                                                      /* fork 1: between the sunny and the quick stream */
    [104, 7, 131, 8], [144, 7, 162, 8], [132, 6, 143, 6], [132, 7, 133, 10], [142, 7, 143, 10], [134, 10, 139, 10],                                  /* ... between the quick and the deep one, and a hollow in it */
    [186, -12, 195, -1], [189, 0, 195, 1], [186, 2, 195, 5],                                                                                         /* Harold's rock */
    [196, -12, 208, 0], [212, -12, 217, 0], [218, -12, 221, 5], [218, 10, 221, 14],                                                                  /* the grotto: its roof, three holes for the light, three doors */
    [222, -12, 228, -2], [232, -12, 241, -2], [227, 4, 237, 5], [242, -12, 245, 7], [246, -12, 248, -2], [252, -12, 254, -2], [255, -12, 258, 7],
    [259, -12, 265, -1], [262, 8, 265, 11], [266, -12, 269, 1], [266, 6, 269, 14],
    [288, -12, 308, -4], [293, 2, 295, 5], [302, 1, 304, 5],                                                                                         /* the tide cut under its bridge */
    [322, 0, 364, 1], [330, -1, 336, -1], [344, 2, 349, 2], [355, -1, 360, -1], [322, 7, 364, 8], [328, 6, 333, 6], [340, 9, 345, 9], [352, 6, 356, 6],   /* the long garden, fork 2 */
    [378, 0, 424, 1], [386, 2, 391, 2], [400, -1, 406, -1], [414, 2, 418, 2], [378, 7, 424, 8], [384, 6, 388, 6], [393, 9, 402, 9], [410, 6, 414, 6],     /* ... fork 3 */
    [436, -12, 443, -1], [436, 7, 446, 14]                                                                                                           /* the edge: the grandmother's rock, with a way through the middle of it */
  ];

  var TALKS = [
    [4, 'DR. NIA', 'Good morning! I am Dr. Nia. I look after this reef. It is one of the longest in the world.'],
    [6, 'KINAN', 'Good morning! It looks like a garden.'],
    [8, 'DR. NIA', 'It is one. But every flower in it is an animal. So we look, and we do not touch.'],
    [10, 'ZOE', 'He looks with his feet. I have seen it.'],
    [25, 'MOM', 'My chair, in the sea, in the sun. Number one on the list: SIT DOWN.'],
    [33, 'MOM', '...It sank. That was a very good eleven seconds.'],
    [35, 'KINAN', 'I will bring it back, Mom!'],
    [53, 'DR. NIA', 'See the little silver one, all alone? Go slowly. Let it look at you first.', null, 'now'],
    [68, 'ZOE', 'Easy rule: grey is rock. If it has a colour, it is somebody.'],
    [92, 'DR. NIA', 'Now the current takes you. Sunny on top, quick in the middle, deep down below. You choose.', null, 'now'],
    [171, 'DR. NIA', 'That is Harold. He only moves for somebody bigger than he is. So far, nobody is.'],
    [174, 'KINAN', 'Good morning, Harold.'],
    [198, 'DR. NIA', 'The night flowers in there only open for light. Lucky you: silver fish are little mirrors.', null, 'now'],
    [273, 'ZOE', 'This current goes the wrong way. Nobody can swim up it. Nobody alone, I mean.', null, 'now'],
    [312, 'DR. NIA', 'The long garden. Mind the one with the teeth. He counts fish too. For lunch.', null, 'now'],
    [497, 'KINAN', 'Zoe. Harold is in my mom\'s chair.'],
    [500, 'ZOE', 'Then tell him to move.'],
    [502, 'KINAN', 'I would need twenty fish again.'],
    [519, 'MOM', 'No chair. But look at this sand! So soft. So white. I will just lie down right here.'],
    [522, 'DR. NIA', 'Parrotfish bite the old coral, and what comes out at the other end is this beach.'],
    [524, 'MOM', '...What other end?'],
    [525, 'ZOE', 'THE other end.'],
    [527, 'MOM', 'I am standing up now.']
  ];

  KinanLevels.register({
    id: '12-2', world: 12, slot: 2, name: 'THE CORAL GARDEN', theme: 301, up: 16, treat: 'duff', heartEvery: 50, maxHearts: 4, cols: ground.length, heights: ground,
    spawn: { col: 3, row: -9 }, goal: { col: 532, row: -9 }, s2checkpoints: [[3, -8], [178, 10], [271, 6], [310, 6]],
    solid: ROCK, tiles: {}, foes: [],
    candles: [
      [13, -11], [14, -12], [15, -11], [41, -4], [43, -2], [45, 0], [47, 2], [57, 5], [59, 5], [66, 3], [74, 4], [76, 4], [80, 5], [85, 6], [90, 9], [95, 9],                 /* the little garden: under the arch */
      [106, -4], [109, -4], [114, -4], [119, -3], [124, -3], [130, -4], [135, -3], [141, -3], [147, -4], [151, -4], [156, -3], [161, -3],                                      /* the sunny stream */
      [107, 3], [113, 3], [119, 5], [124, 3], [130, 4], [137, 3], [142, 3], [149, 5], [154, 3], [160, 4],                                                                      /* the quick one */
      [106, 11], [111, 10], [117, 12], [123, 10], [129, 12], [146, 11], [152, 10], [158, 12],                                                                                  /* the deep one */
      [172, 5], [181, 7], [188, 7], [191, 7], [194, 7], [201, 6], [205, 8], [214, 7], [223, 7], [225, 3], [228, 1], [235, 1], [240, 3], [240, 8], [248, 9], [250, 3], [253, 4], [253, 8], [260, 9], [260, 4], [264, 4], [276, 1], [280, 1], [284, 1],
      [289, 0], [292, -1], [297, 1], [300, 0], [306, 0], [312, 3], [316, 7],
      [324, -4], [330, -4], [336, -3], [341, -2], [347, -4], [352, -3], [358, -4], [363, -3], [324, 4], [331, 3], [338, 5], [346, 5], [351, 3], [358, 5], [324, 11], [331, 10], [337, 12], [343, 11], [350, 12], [356, 10], [362, 12],
      [370, 5], [374, 6], [380, -3], [387, -4], [394, -3], [402, -4], [409, -3], [416, -4], [422, -3], [380, 4], [387, 4], [393, 3], [399, 5], [406, 3], [413, 3], [420, 5], [380, 11], [386, 10], [390, 12], [397, 11], [403, 11], [410, 11], [418, 10], [424, 11], [439, 3], [441, 3], [443, 3],
      [500, 1], [503, 1], [512, -7], [518, -11], [519, -12], [520, -11]
    ],
    goldenCandle: { col: 135, row: 8 },
    secrets: [{ kind: 'visible', col: 188, row: 1, prize: 'heart+candles' }, { kind: 'hidden', col: 135, row: 8, prize: 'GOLDEN CANDLE' }, { kind: 'skill', col: 392, row: 12, prize: 'heart+candles' }],
    talk: TALKS,
    sea: {
      breath: 1.3,
      water: [[25, -6, 517, 14]],
      hide: [[186, 0, 186, 1], [186, 6, 190, 9], [218, 6, 221, 9], [242, 8, 245, 11], [266, 2, 269, 5], [392, 12, 393, 13], [436, 0, 436, 6], [435, 1, 435, 5], [434, 2, 434, 4], [433, 3, 433, 3], [447, 14, 486, 14]],
      bubbles: [[84, 7, 260], [128, 13, 230], [158, 13, 250, 90], [224, 11, 230], [247, 11, 210, 100], [290, 5, 200], [299, 5, 200, 100], [326, 13, 240], [348, 13, 240, 120], [372, 13, 230], [392, 13, 240], [416, 13, 230, 60]],
      currents: [
        [95, -6, 103, 13, 1, 0], [104, -6, 162, -1, 1.2, 0], [104, 2, 162, 6, 1.8, 0], [104, 9, 162, 13, 1.4, 0], [163, -6, 169, 13, 0.9, 0],
        [314, -6, 321, 13, 1.1, 0], [322, -6, 364, -1, 1.5, 0], [322, 2, 364, 6, 2.1, 0], [322, 9, 364, 13, 1.6, 0], [365, -6, 377, 8, 1.1, 0],
        [378, -6, 424, -1, 1.6, 0], [378, 2, 424, 6, 2.2, 0], [425, -6, 432, 6, 0.9, 0], [436, 0, 446, 6, 1.4, 0], [447, -6, 484, 7, 1, 0], [447, 8, 486, 13, 0.8, -1.4]
      ],
      jelly: [[121, -4, 14], [138, -4, 16, 60, 1], [340, -5, 12, 0, 1], [405, -3, 10, 40], [416, -3, 8, 90, 1]],
      puffer: [[156, 12, 22], [334, 12, 24], [374, 12, 26]],
      grass: [[53, 58, 8, 16], [81, 86, 8, 18], [96, 102, 14, 20], [120, 125, 14, 14], [146, 151, 14, 16], [172, 177, 10, 18], [273, 279, 6, 18], [283, 286, 6, 12], [368, 374, 14, 24], [426, 433, 14, 18], [499, 506, 3, 10]],
      fish: [[61, 3, 'yellow', 7], [82, 1, 'striped', 6], [99, 2, 'blue', 8], [128, -4, 'yellow', 6], [148, 4, 'orange', 6], [150, 12, 'parrot', 3], [167, 3, 'blue', 9, 60], [180, 1, 'yellow', 7], [277, 3, 'striped', 6], [350, 4, 'orange', 6], [360, 11, 'parrot', 4], [369, 0, 'yellow', 9, 60], [398, 4, 'striped', 6], [421, 12, 'parrot', 3], [430, 3, 'blue', 9], [506, 0, 'yellow', 6]],
      folk: [],
      things: THINGS(),
      toys: [
        ['andros-talk', { at: [3, 530] }],
        ['andros-crabs', { at: [12, 22], list: [[17.5, -8, 14.5, 22.5], [21, -8, 14, 23], [523.5, -8, 519, 536, 1]] }],
        ['andros-deep', { at: [512, 537], edge: [447, 486] }],
        ['andros-chair', { at: [29, 34], from: 36, end: 503, row: 3, cameo: [[112, 0], [334, 3]] }],
        ['andros-coral', { at: [54, 425], list: CORALS(), sleep: [322, 446] }],
        ['andros-school', { at: [56, 430],
          groups: [[56, 5, 1], [65, 2, 4], [83, 4, 5], [106, -3, 4], [132, -3, 4], [108, 5, 5], [140, 4, 5], [108, 12, 7], [139, 12, 6], [174, 6, 6], [181, 3, 5], [200, 9, 5], [224, 9, 6], [248, 10, 6], [275, 3, 7], [280, 0, 7],
            [326, -4, 5], [352, -4, 5], [326, 4, 6], [349, 5, 6], [326, 12, 8], [354, 12, 8], [372, 2, 6], [382, -4, 5], [408, -4, 4], [382, 4, 6], [404, 4, 5], [382, 12, 8], [420, 12, 8]],
          spots: [[82, 4], [176, 6], [203, 6], [225, 8], [249, 9], [277, 2], [283, 3], [318, 5], [372, 5], [430, 4]],
          need: [[172, 186, 20], [197, 218, 6], [222, 242, 6], [246, 266, 6], [271, 288, 30]] }],
        ['andros-boat', { at: [40, 47], runs: [[46, 184], [271, 285], [312, 432], [446, 511]] }],
        ['andros-harold', { at: [183, 192], hole: [186, 6, 9], big: 20, eel: [186, 0, 1] }],
        ['andros-grotto', { at: [197, 269], beams: [[209, 211, 12], [229, 231, 4], [249, 251, 12]], doors: [[218, 6, 9], [242, 8, 11], [266, 2, 5]], dark: [195, 270] }],
        ['andros-tide', { at: [286, 310], v: -4.2, need: 30, zone: [286, 309], rects: [[287, -3, 307, 0], [287, 1, 288, 5], [296, 1, 297, 5], [305, 1, 307, 5]] }],
        ['andros-tooth', { at: [368, 412], list: [[371, 9, 362, 378], [404, 4, 392, 416]] }],
        ['andros-secret', { at: [134, 141], hollow: [134, 7, 141, 10], door: [140, 11] }],
        ['andros-clam', { at: [391, 394], col: 392, row: 12, watch: [386, 432] }],
        ['andros-paint', { at: [322, 446], zone: [320, 446], door: [436, 0, 6], back: [378, 9, 424, 13, -1.7], mouth: [425, 8, 435, 13, -1.5], lift: [365, 9, 377, 13, -0.7] }],
        ['andros-ball', { at: [434, 470], from: 444, to: 458, edge: [447, 486] }]
      ]
    }
  });

  /* every coral of the garden: [kind, column, the row it stands on, size, colour, 1 = it hangs down from the rock above that row's top edge,
     and in the long garden, where they all sleep: 1 pink, 2 gold, 3 blue = that one is awake already, and gives its colour away] */
  function CORALS() {
    var R = '#ff6f7d', O = '#ff9d3f', Y = '#f7cf3e', G = '#7fd05a', T = '#36cfae', B = '#6a90ff', V = '#b06af0', M = '#f25fc0', C = '#ffb27a', L = '#d9a6ff';
    return [
      ['brain', 54.5, 8, 15, O], ['fan', 61, 8, 40, V], ['tubes', 64.5, 7, 24, M], ['mound', 70, 6, 15, G], ['elk', 74.5, 6, 25, Y], ['plume', 70, 1, 20, L, 1], ['tubes', 76.5, 1, 20, O, 1], ['anem', 79, 7.6, 9, M], ['fan', 88, 9, 34, R], ['plates', 85, 8, 30, C],
      /* fork 1. On top there is room */
      ['mound', 113.5, -1, 18, T], ['fan', 122.5, 0, 40, M], ['brain', 133, 0, 20, Y], ['elk', 142, 0, 34, O], ['anem', 149.5, -1, 11, R], ['pillar', 158.5, 0, 38, L], ['plume', 107, 0, 30, V],
      /* the quick one: over, under, over, under */
      ['fan', 113.5, 7, 34, R], ['tubes', 119, 2, 30, O, 1], ['brain', 125, 7, 21, G], ['plume', 130, 3, 24, L, 1], ['anem', 137, 6, 9, M], ['plume', 143, 2, 30, T, 1], ['elk', 149.5, 7, 31, Y], ['tubes', 155, 2, 32, M, 1], ['mound', 160.5, 7, 18, B],
      /* the deep one */
      ['pillar', 111.5, 14, 36, B], ['tubes', 117.5, 9, 32, Y, 1], ['fan', 123.5, 14, 40, V], ['plume', 129.5, 9, 30, R, 1], ['mound', 137, 14, 10, O], ['elk', 147, 14, 33, T], ['tubes', 153, 9, 34, L, 1], ['plates', 159.5, 14, 38, M],
      /* Harold's garden */
      ['brain', 172.5, 10, 15, R], ['tubes', 178.5, 10, 26, V], ['anem', 183, 10, 11, O], ['fan', 184.8, 10, 28, G],
      /* the grotto: in the dark they shine a little */
      ['anem', 199, 12, 10, T], ['mound', 206, 12, 13, V], ['tubes', 215, 12, 24, B], ['plume', 214, 1, 24, M, 1], ['plates', 226, 12, 28, V], ['anem', 233, 4, 9, M], ['tubes', 235.5, 6, 24, T, 1], ['brain', 234, 12, 16, B], ['mound', 253, 12, 12, M], ['plume', 257, 8, 18, T, 1], ['anem', 260.8, 12, 9, O], ['fan', 263.6, 8, 32, V],
      /* the tide cut */
      ['mound', 281, 6, 14, O], ['fan', 276, 6, 34, M], ['tubes', 300.5, 6, 18, Y], ['anem', 291.5, 6, 8, R], ['brain', 308.5, 6, 14, T],
      /* fork 2 */
      ['fan', 327.5, 0, 42, Y, 0, 2], ['brain', 333.5, -1, 18, G], ['pillar', 341.5, 0, 42, Y], ['elk', 349, 0, 38, M], ['mound', 357.5, -1, 18, B],
      ['plume', 326, 7, 36, R, 0, 1], ['mound', 331, 6, 17, O], ['plume', 337, 2, 34, G, 1], ['anem', 342.5, 7, 12, M], ['tubes', 346.5, 3, 24, Y, 1], ['fan', 352.5, 6, 26, T], ['plume', 359, 2, 28, R, 1], ['elk', 363, 7, 28, C],
      ['pillar', 326, 14, 38, B, 0, 3], ['plume', 331.5, 9, 34, T, 1], ['fan', 337, 14, 40, Y], ['tubes', 343, 10, 22, R, 1], ['brain', 349, 14, 20, V], ['plume', 355, 9, 34, B, 1], ['pillar', 361, 14, 36, O],
      ['brain', 367, 14, 18, R], ['plates', 373.5, 14, 40, G],
      /* fork 3 */
      ['elk', 383.5, 0, 34, T], ['fan', 390.5, 0, 42, Y, 0, 2], ['mound', 403, -1, 20, R], ['pillar', 412, 0, 40, G], ['fan', 420, 0, 38, O],
      ['plume', 382.5, 2, 32, M, 1], ['brain', 386, 6, 15, B], ['tubes', 390, 3, 17, O, 1], ['elk', 395.5, 7, 32, R, 0, 1], ['plume', 402, 2, 28, Y, 1], ['mound', 407.5, 7, 17, T], ['anem', 412.5, 6, 9, V], ['tubes', 417, 3, 18, G, 1], ['fan', 422.5, 7, 28, M],
      ['pillar', 383.5, 14, 34, L], ['tubes', 389.5, 9, 32, G, 1], ['mound', 396.5, 14, 12, O], ['plume', 398, 10, 18, M, 1], ['anem', 403, 14, 10, T], ['brain', 407.5, 14, 15, V], ['fan', 414, 14, 40, B, 0, 3], ['tubes', 420.5, 9, 20, Y, 1],
      ['plates', 428.5, 14, 32, V], ['elk', 445, 7, 24, Y], ['mound', 433, 14, 18, T],
      ['brain', 499, 3, 13, O], ['fan', 507, 2.6, 26, M]
    ];
  }

  /* ---- WHAT STANDS THERE ------------------------------------------------------------------------------------------------------------------------- */
  function inRock(c, r) { return ROCK.some(function (q) { return c >= q[0] && c <= q[2] && r >= q[1] && r <= q[3]; }) || (c >= 186 && c <= 270 && r > 5); }
  function THINGS() {
    var A = SEA && SEA.art; if (!A) return [];
    var list = [
      /* the beach: Dr. Nia's field station on its posts, palms, her board, the washing line with the diving suits */
      { at: [0, -8], w: 400, h: 1, m: [20, 110, 30, 4], in: 'back', paint: function (P) {
        var y = 110; A.palm(P, 34, y + 2, 84, -16); A.palm(P, 58, y + 2, 66, 12); hut(P, 92, y); A.palm(P, 258, y + 2, 78, 14); A.palm(P, 282, y + 2, 58, 20); bush(P, 64, y, 15); bush(P, 212, y, 12); bush(P, 300, y, 17);
        P.R('#7a5230', 214, y - 44, 2, 44); P.R('#7a5230', 296, y - 46, 2, 46); P.hang('#fff8ea', 216, y - 42, 296, y - 44, 8, 26, function (x, q, k) { var c = ['#e8506a', '#2f9ab0', '#f6c445'][k % 3]; P.R('#23344a', x - 6, q, 13, 21); P.R(c, x - 5, q + 1, 11, 12); P.R(P.lit(c, -0.3), x - 5, q + 12, 4, 8); P.R(P.lit(c, -0.3), x + 2, q + 12, 4, 8); P.R(P.lit(c, 0.4), x - 5, q + 1, 11, 1); P.R('#23344a', x - 1, q + 13, 2, 7); });
        board(P, 318, y);
      } },
      /* the last beach: palms, a hammock with Dad's hat, coconuts */
      { at: [517, -8], w: 336, h: 1, m: [10, 110, 0, 4], in: 'back', paint: function (P) { var y = 110; A.palm(P, 40, y + 2, 76, -14); A.palm(P, 132, y + 2, 92, 16); A.palm(P, 214, y + 2, 84, -18); A.palm(P, 238, y + 2, 60, 14); bush(P, 160, y, 16); bush(P, 262, y, 13); bush(P, 22, y, 10); P.hang('#fff4dc', 142, y - 34, 204, y - 32, 14, 1, function (x, q, k) { P.R(['#ff7a6a', '#fff8ea', '#2f9ab0'][k / 5 % 3 | 0], x, q - 2, 1, 5); }); P.oval('#6e4a2c', 100, y - 2, 4, 3); P.oval('#8a6038', 99, y - 3, 2, 1); P.oval('#6e4a2c', 109, y - 2, 4, 3); } },
      /* the two rocks that look out of the water: green on top */
      { at: [186, -12], w: 1344, h: 1, m: [20, 90, 20, 8], in: 'back', paint: function (P, w) { var r = P.rnd(77), y = 91, x; for (x = 26; x < w - 30; x += 24 + r(20)) bush(P, x, y, 9 + r(9)); for (x = 60; x < w - 60; x += 70 + r(80)) A.palm(P, x, y, 44 + r(30), r(-16, 16)); } },
      { at: [288, -12], w: 336, h: 1, m: [20, 90, 20, 8], in: 'back', paint: function (P) { var y = 91; bush(P, 40, y, 14); bush(P, 78, y, 10); A.palm(P, 120, y, 62, -14); bush(P, 160, y, 17); A.palm(P, 210, y, 48, 12); bush(P, 262, y, 13); bush(P, 320, y, 12); } },
      /* Dr. Nia's little signs at the forks */
      SIGN(101.4, -1, [['UP', 'SUN'], ['ON', 'FAST']]), SIGN(101.4, 7, [['ON', 'FAST'], ['DOWN', 'DEEP']]), SIGN(319.4, -1, [['UP', 'SUN'], ['ON', 'FAST']]), SIGN(319.4, 7, [['ON', 'FAST'], ['DOWN', 'DEEP']]), SIGN(375.2, 5, [['UP', 'SUN'], ['ON', 'FAST']]), SIGN(425.6, 7, [['BACK', 'BACK'], ['BACK', 'DEEP']])
    ];
    /* the legs the islands stand on, further back: so nothing hangs in the water without a reason */
    [[69, 78, 1, 8], [104, 162, 2, 7], [104, 162, 9, 14], [322, 364, 2, 7], [322, 364, 9, 14], [378, 424, 2, 7], [378, 424, 9, 14]].forEach(function (q, k) { var w = (q[1] - q[0] + 1) * 16, h = (q[3] - q[2]) * 16; list.push({ at: [q[0], q[2]], w: w, h: h, m: [0, 6, 0, 6], in: 'back', paint: function (P) { legs(P, w, h + 12, k); } }); });
    /* the way into the dark: the cave's own wall */
    list.push({ at: [186, -12], w: 1344, h: 416, in: 'back', paint: function (P, w, h) { cave(P, w, h); } });
    list.forEach(function (o) { var p = o.paint, m = o.m || [0, 0, 0, 0]; o.paint = function (P, w, h, paper) { P.g.translate(-m[0], -m[1]); p(P, w + m[0] + m[2], h + m[1] + m[3], paper); }; });
    return list;

    function bush(P, x, y, r) { P.oval('#1f6a4a', x, y - r * 0.5, r * 1.3, r * 0.8); P.oval('#2f8f5a', x - 1, y - r * 0.62, r * 1.1, r * 0.64); P.oval('#5ab86a', x - r * 0.4, y - r * 0.85, r * 0.55, r * 0.3); for (var i = 0; i < r / 2; i++) P.R(['#ff6a9a', '#ffd24a', '#ffffff'][(i + (x | 0)) % 3], x - r + (i * 7 + x) % (r * 2), y - r * 0.4 - (i * 5) % (r * 0.7), 2, 2); }
    function hut(P, x, y) {
      for (var i = 0; i < 4; i++) A.post(P, x + 8 + i * 30, y - 14, y + 2, null, '#8a6a4a'); P.R('#4a3420', x - 6, y - 17, 118, 5); P.R('#d8ab72', x - 5, y - 17, 116, 3); P.R('#f4d8a4', x - 5, y - 17, 116, 1);
      A.house(P, x, y - 17, 78, 40, { wall: '#7fd6c8', roof: '#fff4e0', door: '#e8506a', shut: '#ffffff', trim: '#ffffff', n: 3, doorAt: 2 }); P.R('#23344a', x + 82, y - 30, 26, 13); P.R('#8fd8ec', x + 83, y - 29, 24, 11); P.R('#4a9ac0', x + 83, y - 24, 24, 6); P.R('#ff9d3f', x + 88, y - 26, 4, 2); P.R('#f7cf3e', x + 97, y - 23, 4, 2); P.R('#ffffff', x + 84, y - 29, 6, 1);   /* (a little tank, so that the fish can look at the people) */
      P.R('#23344a', x + 12, y - 100, 2, 26); P.R('#2f9ab0', x + 14, y - 99, 18, 5); P.R('#f8cc4c', x + 14, y - 94, 18, 4); P.R('#2f9ab0', x + 14, y - 90, 18, 5); P.poly('#23262e', [x + 14, y - 99, x + 22, y - 92, x + 14, y - 85]);
    }
    function board(P, x, y) { P.R('#7a5230', x + 3, y - 26, 2, 26); P.R('#7a5230', x + 41, y - 26, 2, 26); P.R('#4a3420', x - 1, y - 45, 48, 28); P.R('#eafff8', x, y - 44, 46, 26); P.text('LOOK', x + 4, y - 41, '#1f7a8a', 1); P.text('DO NOT', x + 4, y - 34, '#c8405a', 1); P.text('TOUCH', x + 4, y - 27, '#c8405a', 1); P.oval('#ff9d3f', x + 37, y - 34, 5, 3); P.poly('#e07a2a', [x + 32, y - 34, x + 28, y - 38, x + 28, y - 30]); P.R('#23262e', x + 39, y - 35, 1, 1); }
    function SIGN(c, r, words) { return { at: [Math.floor(c), r], w: 1, h: 1, m: [6, 22, 46, 20], in: 'back', paint: function (P) { P.R('#7a5230', 22, 16, 3, 26); words.forEach(function (q, i) { var y = 2 + i * 14; P.R('#23344a', 3, y, 42, 12); P.R('#fff4dc', 4, y + 1, 40, 10); P.R('#ffffff', 4, y + 1, 40, 1); P.text(q[1], 16, y + 4, '#1f5f8a', 1); if (q[0] === 'ON') P.poly('#e8506a', [6, y + 3, 13, y + 6, 6, y + 10]); else if (q[0] === 'UP') P.poly('#f0a020', [5, y + 9, 9, y + 2, 13, y + 9]); else if (q[0] === 'BACK') P.poly('#3f63c8', [13, y + 2, 5, y + 6, 13, y + 10]); else P.poly('#3f63c8', [5, y + 3, 13, y + 3, 9, y + 10]); }); } }; }
    function legs(P, w, h, k) {   /* rock legs in the shade, wider at the top and at the foot */
      var r = P.rnd(91 + k * 13), n = Math.max(1, Math.round(w / 210)); for (var i = 0; i < n; i++) { var x = (i + 0.5) * w / n + r(-34, 34), hw = 15 + r(15); for (var y = 0; y < h; y++) { var f = y / h, e = Math.pow(Math.abs(f - 0.5) * 2, 3), a = x - hw - e * 24 - vn(y / 9, i * 7 + k) * 9, b = x + hw + e * 24 + vn(y / 8, i * 7 + 40 + k) * 9; P.R('#4f86a8', a, y, b - a, 1); P.R('#6fa4c0', a, y, 3 + vn(y / 6, i + 9) * 5, 1); P.R('#3f7096', b - 6 - vn(y / 5, i + 30) * 6, y, 8, 1); if (y % 7 === 3) P.R('#437a9c', a + 8 + vn(y, 3) * (b - a - 24), y, 7, 2); } }
    }
    function cave(P, w, h) { for (var y = 0; y < h; y += 4) for (var x = 0; x < w; x += 4) { if (x < 26 + vn(y / 22, 3) * 30 || x > w - 22 - vn(y / 19, 8) * 26) continue; var n = vn(x / 38, y / 26) * 0.6 + vn(x / 13 + 7, y / 12) * 0.4, c = ['#1f3a5c', '#26476a', '#2f5578', '#3a6488', '#467296'][Math.min(4, n * 5.4 | 0)]; P.R(c, x, y, 4, 4); } }
  }

  if (!SEA) return;
  var A = SEA.art;

  /* ---- ROCK. Grey, with old shells in it; its corners are round, its top is bright. Under the sky it is pale with grass on top ------------------------ */
  function vh(a, b) { var n = Math.imul(a, 374761393) + Math.imul(b, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }
  function vn(x, y) { var i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); return (vh(i, j) * (1 - u) + vh(i + 1, j) * u) * (1 - v) + (vh(i, j + 1) * (1 - u) + vh(i + 1, j + 1) * u) * v; }
  var WET = ['#77768c', '#8b8a9c', '#a09fac', '#b4b1b8', '#c8c4c4', '#dcd8d0'], DRY = ['#a8967c', '#bda98a', '#cfbc98', '#dfcea9', '#ecdcb8', '#f8ecd0'];
  function rock(P, tx, ty, i) {
    var C = i.wet ? WET : DRY, X = tx * 16, Y = ty * 16, x, y, L = [], R = [], tide = !i.wet && ty === -7; for (y = 0; y < 16; y++) { var a = 0, b = 16; if (i.l) { a = vn((Y + y) / 5, tx) * 2.6; if (i.u && y < 6) a += (6 - y) * (6 - y) * 0.17; if (i.d && y > 9) a += (y - 9) * (y - 9) * 0.14; } if (i.r) { b = 16 - vn((Y + y) / 5, tx + 50) * 2.6; if (i.u && y < 6) b -= (6 - y) * (6 - y) * 0.17; if (i.d && y > 9) b -= (y - 9) * (y - 9) * 0.14; } L.push(Math.round(a)); R.push(Math.round(b)); }
    for (y = 0; y < 16; y += 2) { var c0 = -1, s = 0; for (x = 0; x <= 16; x += 2) { var n = -2; if (x < 16) { var wx = X + x, wy = Y + y, m = vn(wx / 27, wy / 13) * 0.62 + vn(wx / 8 + 9, wy / 6) * 0.38; n = Math.max(0, Math.min(4, Math.floor(m * 5.6 - 0.3))); if (vn(wx / 5 + 40, wy / 4 + 7) < 0.12) n = 0; if (tide && y > 13 - vn(wx / 9, 21) * 12) n += 10; } if (n !== c0) { if (c0 >= 0) seg(c0 > 9 ? WET[Math.max(0, c0 - 11)] : C[c0], s, x, y, 2); c0 = n; s = x; } } }
    function seg(c, x0, x1, y0, h) { for (var q = y0; q < y0 + h; q++) { var a = Math.max(x0, L[q]), b = Math.min(x1, R[q]); if (b > a) P.R(c, a, q, b - a, 1); } }
    if (vh(tx * 3 + 1, ty * 5) < 0.13 && !i.u) { x = 4 + vh(tx, ty) * 6 | 0; y = 5 + vh(ty, tx) * 5 | 0; P.R(C[5], x, y, 5, 1); P.R(C[5], x - 1, y + 1, 1, 3); P.R(C[5], x + 5, y + 1, 1, 2); P.R(C[5], x, y + 4, 3, 1); P.R(C[0], x + 1, y + 2, 2, 1); }   /* (an old snail in the stone) */
    if (i.u) { for (x = 0; x < 16; x++) { var h = 2 + Math.round(vn((X + x) / 4, ty + 3) * 2.4); for (y = 0; y < h; y++) if (x >= L[y] && x < R[y]) P.R(y < 1 ? '#ffffff' : C[5], x, y, 1, 1); if (!i.wet) { h = 4 + Math.round(vn((X + x) / 3, 77) * 4); if (x >= L[0] && x < R[0]) { P.R('#4aa866', x, 0, 1, h); P.R('#7fd06a', x, 0, 1, 2); P.R('#2f7a4a', x, h - 1, 1, 1); } } } }
    if (i.d) for (x = 0; x < 16; x++) { h = 2 + Math.round(vn((X + x) / 4, ty + 8) * 3); for (y = 16 - h; y < 16; y++) if (x >= L[y] && x < R[y]) P.R(y > 14 ? P.lit(C[0], -0.3) : C[0], x, y, 1, 1); }
    if (i.l) for (y = i.u ? 3 : 0; y < 15; y++) P.R(C[4], L[y], y, 1, 1); if (i.r) for (y = i.u ? 3 : 0; y < 16; y++) P.R(C[0], R[y] - 2, y, 2, 1);
    return true;
  }

  function top(c) { return ground[Math.max(0, Math.min(ground.length - 1, c))]; }
  var ROCKY = { 183: 0.1, 184: 0.35, 185: 0.7, 271: 0.7, 272: 0.35, 273: 0.1 };   /* (where the sand ends and the cave's own rock begins) */
  function mixed(P, tx, ty, i) { var s = tx < 200 ? 1 : -1, C = WET, X = tx * 16, Y = ty * 16; if (Y < top(tx)) return; for (var x = 0; x < 16; x += 2) for (var y = i.u ? 2 : 0; y < 16; y += 2) { var e = (tx < 200 ? X + x - 183 * 16 : 274 * 16 - X - x) / 48; if (vn((X + x) / 9, (Y + y) / 7) * 0.8 + 0.1 < e) P.R(C[Math.max(0, Math.min(4, Math.floor((vn((X + x) / 27, (Y + y) / 13) * 0.62 + vn((X + x) / 8 + 9, (Y + y) / 6) * 0.38) * 5.6 - 0.3)))], x, y, 2, 2); } void s; }
  function bed(x) { var c = Math.floor(x / 16), f = x - c * 16; return top(c) + (top(c + 1) - top(c - 1)) / 32 * (f - 8) + 38 + vn(x / 17, 3) * 18; }   /* (how deep the stone begins under this place) */
  function stone(x, y, d, C) {
    if (d < 0) return d > -7 && vn(x / 3, y / 3) < 0.3 ? C[4] : null; if (d < 2) return C[0]; if (d < 4) return C[5]; var w = (y + vn(x / 46, 8) * 34 + vn(x / 11, 5) * 5) / 21, k = Math.floor(w), f = w - k, m = vn(x / 24, k * 3) * 0.6 + vn(x / 6, y / 5 + k) * 0.4; return f < 0.1 ? C[0] : f < 0.2 ? C[5] : C[Math.max(1, Math.min(4, (k & 1) + 1 + m * 3 | 0))];
  }
  function under(P, tx, ty, i) {   /* the beach is only a blanket: a few hands deep the old stone begins, layer on layer, with what lived here once */
    var t0 = top(tx), X = tx * 16, Y = ty * 16; if (Y + 16 < t0 + 26) return; var damp = i.damp, C;
    for (var x = 0; x < 16; x += 2) { var e = bed(X + x); for (var y = 0; y < 16; y += 2) { var u = damp ? damp(x, y) : 0; C = u > 0.18 + vn((X + x) / 13, (Y + y) / 9) * 0.6 ? WET : DRY; var c = stone(X + x, Y + y, Y + y - e, C); if (c) P.R(c, x, y, 2, 2); } }
    if (Y > t0 + 64 && vh(tx * 5 + 2, ty * 3) < 0.09) { C = damp && damp(8, 8) > 0.5 ? WET : DRY; P.R(C[5], 4, 5, 7, 1); P.R(C[5], 3, 6, 1, 5); P.R(C[5], 11, 6, 1, 4); P.R(C[5], 4, 11, 5, 1); P.R(C[5], 9, 8, 1, 3); P.R(C[5], 6, 8, 3, 1); P.R(C[0], 4, 6, 7, 1); }
  }

  /* ---- THE PLACE: a bright morning over a shallow sea; under it, far off, one garden behind the other -------------------------------------------------- */
  function garden(P, w, y, seed, c, e, big) {   /* the outline of a reef far off: domes, fans, antlers, tubes, in one colour with a light edge */
    var r = P.rnd(seed), x, k; for (x = 0; x < w; x += 2) { var t = y - (Math.sin(x / w * 6.283 * 2 + seed) * 12 + Math.sin(x / w * 6.283 * 5 + seed * 2) * 6) * big; P.R(c, x, t, 2, 600); P.R(e, x, t, 2, 2); }
    for (x = 6; x < w - 10; x += (13 + r(24)) * big) { t = y - (Math.sin(x / w * 6.283 * 2 + seed) * 12 + Math.sin(x / w * 6.283 * 5 + seed * 2) * 6) * big + 4; k = r(6) | 0; var s = (12 + r(16)) * big;
      if (k < 2) { P.oval(e, x, t, s * 0.9, s * 0.62); P.oval(c, x + 1, t + 2, s * 0.9 - 1, s * 0.62); } else if (k === 2) { for (var a = -1.2; a <= 1.2; a += 0.3) { P.ln(c, x, t, x + Math.sin(a) * s, t - Math.cos(a) * s * 1.3, 2); P.R(e, x + Math.sin(a) * s, t - Math.cos(a) * s * 1.3, 2, 2); } P.oval(P.fade(c, 0.5), x, t - s * 0.7, s * 0.8, s * 0.62); }
      else if (k === 3) { for (a = 0; a < 4; a++) { P.R(c, x + a * 6 * big, t - s * (0.7 + (a * 7 % 5) / 6), 4 * big, s * 2); P.R(e, x + a * 6 * big, t - s * (0.7 + (a * 7 % 5) / 6), 4 * big, 2); } } else if (k === 4) { P.ln(c, x, t, x - s * 0.5, t - s, 3 * big); P.ln(c, x, t, x + s * 0.4, t - s * 1.2, 3 * big); P.ln(c, x - s * 0.25, t - s * 0.5, x - s * 0.9, t - s * 0.8, 2 * big); P.ln(c, x + s * 0.2, t - s * 0.6, x + s, t - s * 0.9, 2 * big); } else { P.R(c, x - 3 * big, t - s * 0.8, 6 * big, s); P.oval(c, x, t - s * 0.8, s, 4 * big); P.oval(e, x, t - s * 0.8 - 2, s * 0.9, 1.4); } }
  }
  var PALETTE = ['#c4fff0', '#6fe8de', '#2fbcd8', '#1a86c0', '#125596', '#0c3a72'];
  SEA.place(301, { water: 'bright', sun: [300, 34], ground: { stone: ['#f2e2c4', '#d9c29a', '#a88e6c'] } }, function (scene) {
    var sand = scene.tile; scene.tile = function (P, t, tx, ty, i) { if (!i.slope && t !== 7 && inRock(tx, ty)) return rock(P, tx, ty, i); var ok = sand(P, t, tx, ty, i); if (!i.slope && t !== 7) under(P, tx, ty, i); if (ROCKY[tx]) mixed(P, tx, ty, i); return ok; };
    scene.layers = [   /* (no cloud touches the picture's top row: a tall phone goes on from there) */
      { p: 0.03, w: 900, y: -160, h: 240, paint: function (P) { A.sun(P, 300, 42 + 160 - 160, 14); } },
      { p: 0.06, w: 700, y: 10, h: 70, drift: 0.03, paint: function (P, w) { [[30, 40, 74], [170, 52, 46], [262, 36, 92], [430, 50, 58], [540, 38, 84]].forEach(function (q) { A.cloud(P, q[0], q[1], q[2]); }); void w; } },
      { p: 0.12, w: 760, y: 20, h: 180, paint: function (P, w) { [[20, 150], [250, 90], [420, 190], [668, 70]].forEach(function (q, i) { A.isle(P, q[0], 52, q[1], '#4fa884'); for (var k = 0; k < q[1] / 22; k++) A.palm(P, q[0] + q[1] * 0.16 + k * 15 + (k * 7 % 5), 47 - (k % 3), 12 + (k * 5 + i) % 7, (k * 3 % 7) - 3, { leaf: '#2f8a62' }); }); A.water(P, w, 52, 200, ['#5fe0dc', '#38c4d8', '#2aa8d0'], 4); A.sloop(P, 200, 62, 0.5, { stripe: '#2f9a9a' }); A.sloop(P, 610, 66, 0.62, {}); } }
    ];
    scene.sea = Object.assign({}, scene.sea, { pal: PALETTE, deep: 470, rays: 0.2, net: 0.36, veil: ['#37d2d6', 0.1, 0.34, '#0f4f8c'], far: [
      { p: 0.16, w: 640, y: 40, h: 620, paint: function (P, w) { A.fishes(P, w, 30, 90, 16, P.fade('#1a86c0', 0.55), 3); garden(P, w, 128, 5, P.fade('#2a9cc8', 0.55), P.fade('#8ff2ea', 0.35), 0.8); } },
      { p: 0.32, w: 820, y: 60, h: 620, paint: function (P, w) { garden(P, w, 190, 12, P.fade('#1f7eb4', 0.62), P.fade('#6fe0e4', 0.32), 1.15); A.fishes(P, w, 60, 150, 12, P.fade('#125596', 0.5), 8); } },
      { p: 0.52, w: 960, y: 90, h: 620, paint: function (P, w) { garden(P, w, 268, 23, P.fade('#155f98', 0.7), P.fade('#4fc0dc', 0.3), 1.6); } }
    ] });
    scene.floor = { dry: '#dcb67c', wet: '#f4e8cc' };
  });

  /* ---- THE CORAL. Every head is painted twice: open, with its polyps out, and shut ------------------------------------------------------------------- */
  var BOX = { brain: [2.1, 0.92], mound: [2.1, 1], fan: [1.24, 1.04], elk: [1.5, 1.04], tubes: [1.15, 1.06], pillar: [1.02, 1.04], plume: [1, 1.04], anem: [3.4, 2.5], plates: [1.35, 0.9] };
  var CORAL = {
    dome: function (P, x, y, r, c, open, kind) {
      var h = Math.round(r * 0.88), Y, X, s = Math.round(r * 7 + x); for (Y = 0; Y <= h; Y++) { var f = Y / h, w = Math.round(r * Math.sqrt(1 - f * f * 0.97)); P.R(P.lit(c, -0.58), x - w - 1, y - Y - 1, w * 2 + 2, 1); if (Y === h) continue; for (X = -w; X < w; X++) { var l = 0.1 + f * 0.26 - (X + w) / (2 * w + 1) * 0.34, k = c; if (kind === 'brain') { var n = vn((X + s) / 6.5, Y / 5.2 + s) * 4.2; n -= Math.floor(n); if (n < 0.36) l -= 0.32; else if (n < 0.52) l += 0.12; else if (open && n > 0.86) { k = '#fff6d8'; l = 0; } } else { var gx = (X + 60 + (Math.floor(Y / 5) % 2) * 3) % 6, gy = Y % 5; if (gy < 3 && gx < 3) { if (gx === 1 && gy === 1) l -= 0.42; else if (open) l += 0.4; else l += 0.08; } else l -= 0.12; } P.R(P.lit(k, l), x + X, y - Y - 1, 1, 1); } }
      P.R(P.lit(c, 0.5), x - r * 0.52, y - h * 0.86, r * 0.34, 1); P.R(P.lit(c, 0.35), x - r * 0.62, y - h * 0.8, r * 0.2, 1);
    },
    brain: function (P, x, y, r, c, open) { CORAL.dome(P, x, y, r, c, open, 'brain'); }, mound: function (P, x, y, r, c, open) { CORAL.dome(P, x, y, r, c, open, 'mound'); },
    fan: function (P, x, y, h, c, open) {   /* a lace fan in one plane */
      var r = P.rnd(h * 7 + 3), D = P.lit(c, -0.5), tip = open ? P.lit(c, 0.6) : P.lit(c, 0.1); for (var Y = 0; Y < h * 0.84; Y++) for (var X = -h * 0.56; X < h * 0.56; X++) { var u = X / (h * 0.56), v = (Y - h * 0.42) / (h * 0.44); if (u * u + v * v > 0.94 + vn(X / 5, Y / 5) * 0.16 - 0.1) continue; if ((X * 2 + Y + 200 | 0) % 5 === 0 || (X * 2 - Y + 400 | 0) % 5 === 0) P.R(P.fade(P.lit(c, -0.06), 0.8), x + X, y - Y - h * 0.18, 1, 1); }
      var go = function (px, py, a, l, d) { var qx = px + Math.cos(a) * l, qy = py + Math.sin(a) * l; if (d > 1) P.ln(D, px + 1, py, qx + 1, qy, d > 3 ? 4 : d > 2 ? 3 : 2); P.ln(d > 3 ? P.lit(c, -0.12) : d > 1 ? c : P.lit(c, 0.2), px, py, qx, qy, d > 3 ? 3 : d > 1 ? 2 : 1); if (d > 0) { var s = 0.32 + r(0.12); go(qx, qy, a - s, l * 0.78, d - 1); go(qx, qy, a + s, l * 0.78, d - 1); if (d > 2) go(qx, qy, a + r(-0.1, 0.1), l * 0.82, d - 1); } else P.R(tip, qx - 0.5, qy - 0.5, open ? 2 : 1, open ? 2 : 1); };
      go(x, y, -1.571, h * 0.25, 4); P.oval(D, x, y, 5, 2);
    },
    elk: function (P, x, y, h, c, open) {   /* antlers */
      var r = P.rnd(h * 3 + 1), D = P.lit(c, -0.52), parts = [], go = function (px, py, a, l, w, d) { var qx = px + Math.cos(a) * l, qy = py + Math.sin(a) * l; parts.push([px, py, qx, qy, w, d]); if (d > 0) { go(qx, qy, a - r(0.38, 0.68), l * 0.76, w * 0.76, d - 1); go(qx, qy, a + r(0.3, 0.6), l * 0.76, w * 0.76, d - 1); } };
      [[-2.55, 0.32], [-1.95, 0.4], [-1.3, 0.4], [-0.62, 0.32]].forEach(function (q) { go(x + (q[0] + 1.57) * 5, y - 1, q[0], h * q[1], Math.max(4, h * 0.17), 2); });
      parts.forEach(function (q) { P.ln(D, q[0] + 0.6, q[1] + 0.6, q[2] + 0.6, q[3] + 0.6, q[4] + 2); }); parts.forEach(function (q) { P.ln(c, q[0], q[1], q[2], q[3], q[4]); }); parts.forEach(function (q) { P.ln(P.lit(c, 0.3), q[0] - q[4] * 0.2, q[1] - 1, q[2] - q[4] * 0.2, q[3] - 1, 1); if (!q[5]) { P.R(open ? '#fffbe8' : P.lit(c, 0.15), q[2] - q[4] / 2, q[3] - q[4] / 2 - 1, q[4], 2); if (open) P.R('#ffffff', q[2] - 0.5, q[3] - q[4] / 2 - 2, 2, 1); } });
    },
    tubes: function (P, x, y, h, c, open) { A.tubes(P, x, y, h, c, h > 28 ? 5 : 4); if (open) for (var i = 0; i < 9; i++) P.R(P.fade('#ffffff', 0.7), x - 12 + (i * 11) % 25, y - 4 - (i * 7) % (h * 0.6), 1, 1); },
    pillar: function (P, x, y, h, c, open) {
      [[-9, 0.72, 8], [10, 0.6, 8], [-2, 1, 10], [5, 0.84, 8], [-15, 0.42, 7], [16, 0.38, 6]].forEach(function (q, k) { if (Math.abs(q[0]) > h * 0.5) return; var H = h * q[1], w = q[2], X = x + q[0]; for (var Y = 0; Y < H; Y++) { var f = Y / H, ww = Math.round((w * (0.82 + Math.sin(f * 7 + k) * 0.1)) * Math.min(1, Math.sqrt((H - Y) / 5))); P.R(P.lit(c, -0.55), X - ww / 2 - 1, y - Y - 1, ww + 2, 1); P.R(P.lit(c, -0.14 + f * 0.1), X - ww / 2, y - Y - 1, ww, 1); P.R(P.lit(c, 0.24), X - ww / 2 + 1, y - Y - 1, 2, 1); P.R(P.lit(c, -0.3), X + ww / 2 - 2, y - Y - 1, 2, 1); if (open && Y % 3 === k % 3) { P.R(P.lit(c, 0.62), X - ww / 2 - 1, y - Y - 1, 1, 1); P.R(P.lit(c, 0.55), X + ww / 2, y - Y - 2, 1, 1); P.R(P.lit(c, 0.55), X - 1 + (Y * 7) % 4, y - Y - 1, 1, 1); } } });
    },
    plume: function (P, x, y, h, c, open) {   /* sea feathers */
      [[-0.32, 0.8, -4], [0.3, 0.86, 4], [0, 1, 0]].forEach(function (q, k) { var H = h * q[1]; for (var i = 0; i < H; i++) { var f = i / H, px = x + q[2] + Math.sin(f * 1.5) * q[0] * h * 0.62, py = y - i, l = Math.sin(Math.min(1, f * 1.6 + 0.12) * 1.57) * h * 0.2 * (1 - f * 0.5) * (open ? 1 : 0.45); P.R(P.lit(c, -0.45), px, py, 2, 1); if (i % 2 === 0 && f > 0.1) { P.ln(k === 2 ? c : P.lit(c, -0.2), px, py, px - l, py - l * 0.62, 1); P.ln(k === 2 ? P.lit(c, 0.18) : P.lit(c, -0.08), px + 1, py, px + 1 + l, py - l * 0.62, 1); if (open) { P.R(P.lit(c, 0.6), px - l, py - l * 0.62, 1, 1); P.R(P.lit(c, 0.6), px + 1 + l, py - l * 0.62, 1, 1); } } } });
    },
    anem: function (P, x, y, r, c, open) {
      if (!open) { P.oval(P.lit(c, -0.55), x, y - r * 0.5, r * 0.82, r * 0.72); P.oval(P.lit(c, -0.1), x, y - r * 0.55, r * 0.7, r * 0.6); P.oval(P.lit(c, -0.4), x, y - r * 1.05, r * 0.28, 2); return; }
      for (var k = 0; k < 2; k++) for (var i = 0; i < 13; i++) { var a = -2.75 + i * 0.196 * 1.02 + k * 0.09, l = r * (k ? 1.35 : 1.7) * (0.86 + (i * 7 % 5) / 16), px = x + (i - 6) * r * 0.1, py = y - r * 0.5; for (var q = 0; q < l; q++) { var f = q / l; px += Math.cos(a + f * f * (i < 6 ? -0.5 : 0.5)); py += Math.sin(a) * (1 - f * 0.25); P.R(k ? (f > 0.78 ? '#fffbe8' : P.lit(c, 0.08 + f * 0.2)) : P.lit(c, -0.4 + f * 0.25), px - 1, py, k ? 2 : 3, 2); } } P.oval(P.lit(c, -0.5), x, y - r * 0.34, r * 0.94, r * 0.5); P.oval(P.lit(c, -0.16), x, y - r * 0.4, r * 0.82, r * 0.4); P.R(P.lit(c, 0.3), x - r * 0.5, y - r * 0.62, r * 0.6, 1);
    },
    plates: function (P, x, y, w, c, open) { [[0.36, 4, 0.1], [0.98, 0.26, 0], [0.8, 0.44, -0.12], [0.56, 0.62, 0.1]].forEach(function (q, k) { if (!k) { P.R(P.lit(c, -0.45), x - w * 0.12, y - w * 0.6, w * 0.24, w * 0.6); return; } var ry = Math.max(3, w * 0.07), Y = y - w * q[1], X = x + w * q[2]; P.oval(P.lit(c, -0.55), X, Y + 3, w * q[0] * 0.5, ry + 2); P.oval(P.lit(c, -0.2), X, Y + 1, w * q[0] * 0.5, ry); P.oval(c, X, Y - 1, w * q[0] * 0.5, ry - 1); for (var i = -8; i <= 8; i++) { P.R(P.lit(c, -0.22), X + i * w * q[0] * 0.052, Y - 2, 1, 3); if (open) P.R('#fffbe8', X + i * w * q[0] * 0.058, Y + Math.sqrt(1 - i * i / 72) * ry - 1, 1, 1); } }); }
  };
  var PALE = '#f3e3fb';   /* (a garden without its colours on: like white china) */
  function coralPic(K, k, s, c, open) {
    var b = BOX[k], w = Math.ceil(s * b[0]) + 8, h = Math.ceil(s * b[1]) + 6; if (k === 'pillar' || k === 'tubes') w = Math.max(w, 42); return K.pic('coral' + k + s + c + open, w, h, function (P) { CORAL[k](P, Math.round(w / 2), h - 1, s, open || c === PALE ? c : P.mix(c, '#8fa0b4', 0.62), open); });
  }
  function coralNow(K, c, open) { if (c.asleep) open = 0; var id = (c.asleep ? PALE : c.c) + open; return c.im[id] || (c.im[id] = coralPic(K, c.k, c.s, c.asleep ? PALE : c.c, open)); }
  function gate(K, c, r0, r1, on) { for (var r = r0; r <= r1; r++) K.set(c, r, on ? 1 : 0); }   /* (a closed way: its cells are in `hide`, the toy paints what stands there) */
  var find = function (K, name) { for (var i = 0; i < K.S.toys.length; i++) if (K.S.toys[i].name === name) return K.S.toys[i].o; return null; };

  /* WHO SPEAKS WHEN. What is said about a moment is said while it is the moment, or not at all: every line here waits its turn for so many frames, the more
     important one first, and the lines of the level's own list count too. (The game keeps every line and says them all, however late) */
  var TALK = { t: 0, free: 0, i: 0, q: [] };
  function lasts(text, secs) { return Math.round(Math.max(secs || 0, Math.min(6, Math.max(2.4, text.length / 15))) * 60) + 20; }
  function soon(K, wait, weight, f) { void K; TALK.q.push({ f: f, till: TALK.t + wait, w: weight }); }
  function hint(K, html, ms) { K.toast(html, ms); TALK.free = Math.max(TALK.free, TALK.t + ms * 0.06 | 0); }
  SEA.toy('andros-talk', {
    build: function (d, base, K) { void d; void K; TALK = { t: 0, free: 0, i: 0, q: [], base: base }; return {}; },
    tick: function (o, K) {
      var c = K.P.x / 16 - TALK.base, n, best = null; TALK.t++; while (TALK.i < TALKS.length && TALKS[TALK.i][0] <= c) { n = TALKS[TALK.i++]; TALK.free = Math.max(TALK.free, TALK.t) + lasts(n[2], 0); } if (!TALK.q.length || TALK.t < TALK.free) return;
      TALK.q = TALK.q.filter(function (q) { return q.till >= TALK.t; }); TALK.q.forEach(function (q) { if (!best || q.w > best.w) best = q; }); if (!best) return; TALK.q.splice(TALK.q.indexOf(best), 1); best.f({ say: function (who, text, secs) { TALK.free = TALK.t + lasts(text, secs); K.say(who, text, secs); } });
    },
    state: function () { return { wait: TALK.q.length, free: Math.max(0, TALK.free - TALK.t) }; }
  });

  /* the garden: whoever is touched is startled, and it runs through the whole garden, from neighbour to neighbour. Then it forgives */
  SEA.toy('andros-coral', {
    build: function (d, base, K) {
      var nap = d.sleep || [1e9, 1e9]; return { list: d.list.map(function (q, i) { var b = BOX[q[0]], w = q[3] * b[0], h = q[3] * b[1], hang = !!q[5], y = Math.round(q[2] * 16); if (q[0] === 'pillar') w = Math.min(w, 40); return { i: i, k: q[0], x: Math.round((base + q[1]) * 16) + 8, y: y, s: q[3], c: q[4], up: hang, w: w, h: h, cy: hang ? y + h * 0.48 : y - h * 0.48, rx: w * (q[0] === 'anem' ? 0.36 : 0.42), ry: h * 0.47, shut: 0, left: 0, id: 0, im: {}, own: q[4], queen: q[6] | 0, reach: q[1] < 370 ? 44 : 27, asleep: q[1] >= nap[0] && q[1] <= nap[1] && !q[6], wk: 1, old: null }; }), n: 0, cool: 0, ring: null, grey: 0, clean: 999 };
    },
    tick: function (o, K) {
      var P = K.P, q = K.q, cx = K.cx(), cy = K.cy(), r = o.ring; o.clean++; if (o.cool > 0) o.cool--; if (r) { r.r += 5.5; if (r.r > 560) o.ring = null; } o.grey = r && r.r < 330 ? Math.min(1, o.grey + 0.1) : Math.max(0, o.grey - 0.009);
      for (var i = 0; i < o.list.length; i++) {
        var c = o.list[i], dx = cx - c.x; if (Math.abs(dx) > 620) continue; if (r && c.id !== o.n && Math.hypot(c.x - r.x, c.cy - r.y) < r.r) { c.id = o.n; c.left = 120 + (i * 13) % 50; } if (c.left > 0) c.left--; if (c.wk < 1) c.wk = Math.min(1, c.wk + 0.045); c.shut += ((c.left > 0 ? 1 : 0) - c.shut) * (c.left > 0 ? 0.3 : 0.07);
        if (P.dead || q.ride || !q.in || Math.abs(dx) > c.rx + 16 || Math.abs(cy - c.cy) > c.ry + 12) continue; var hit = null; for (var k = -1; k <= 1; k++) { var u = (cx + k * 6 - c.x) / (c.rx + 3), v = (cy - c.cy) / (c.ry + 5), e = u * u + v * v; if (e < 1 && (!hit || e < hit[2])) hit = [u, v, e]; } if (!hit) continue;
        var m = Math.sqrt(hit[2]) || 1, nx = hit[0] / m, ny = hit[1] / m, f = 0.35 + (1 - m) * 1.3; ny = c.up ? Math.max(0.25, ny + 0.6) : Math.min(-0.25, ny - 0.6); q.vx = K.clamp(q.vx + nx * f * 0.62, -3.4, 3.4); q.vy = K.clamp(q.vy + ny * f, -3.4, 3.4); if (q.dash > 0) { q.dash = 0; q.cd = 20; q.vx = nx * 1.8; q.vy = ny * 2.4; }   /* (the water between them is a cushion: nobody gets through a coral, and nobody hurts one) */
        o.clean = 0; if (!o.cool) flinch(o, K, c);
      }
    },
    mid: function (o, K) {
      var P = K.pen, g = K.ctx, y0 = K.camY - 90, y1 = K.camY + K.H + 90; o.list.forEach(function (c) {
        if (!K.seen(c.x, 40) || c.cy < y0 || c.cy > y1) return; var open = c.shut < 0.5 ? 1 : 0, im = coralNow(K, c, open), was = c.wk < 1 ? c.old : null, x = K.X(c.x) - Math.round(im.width / 2), sq = 1 - c.shut * 0.12, h = Math.round(im.height * sq), sway = !K.lite && (c.k === 'fan' || c.k === 'plume' || c.k === 'anem') ? (c.k === 'fan' ? 1.6 : 3) * (1 - c.shut) : 0, str = sway ? K.stream(c.x, c.cy) : null, lean = str ? K.clamp(str.dx * 2.2, -5, 5) : 0;
        if (c.up) { g.save(); g.translate(0, c.y); g.scale(1, -1); } var top = c.up ? -h : c.y - h + 1;
        if (!sway && !was) g.drawImage(im, x, top, im.width, h); else for (var y = 0; y < im.height; y += 4) { var f = 1 - y / im.height, s = (Math.sin(K.t / 38 + c.i * 1.7 + f * 1.4) * sway + lean) * f * f; g.drawImage(was && f > c.wk * 1.1 ? was : im, 0, y, im.width, Math.min(4, im.height - y), Math.round(x + s), Math.round(top + y * sq), im.width, Math.min(4, im.height - y)); }
        if (c.up) g.restore(); if (open && c.shut > 0.04 && c.left <= 0 && K.t % 5 === c.i % 5 && !K.lite) P.R('#fffbe8', K.X(c.x) + (K.hash(c.i, K.t) % 21) - 10, c.cy + (K.hash(K.t, c.i) % 21) - 10, 1, 1);
      });
      if (o.grey > 0.02 && !K.lite) { g.save(); g.globalCompositeOperation = 'saturation'; g.globalAlpha = o.grey * 0.8; g.fillStyle = '#808080'; g.beginPath(); if (o.ring) g.arc(K.X(o.ring.x), o.ring.y, o.ring.r, 0, 6.3); else g.rect(0, K.camY - 400, K.W, K.H + 1000); g.fill(); g.restore(); }   /* (the colours go, for a moment. Not his, and not the fishes') */
      if (o.ring && o.ring.r < 300) { g.strokeStyle = 'rgba(234,255,251,' + (0.5 - o.ring.r / 620).toFixed(2) + ')'; g.lineWidth = 2; g.beginPath(); g.arc(K.X(o.ring.x), o.ring.y, o.ring.r, 0, 6.3); g.stroke(); }
    },
    again: function (o) { o.ring = null; o.grey = 0; o.cool = 30; o.clean = 999; o.list.forEach(function (c) { c.left = 0; }); },
    state: function (o) { return { flinches: o.n, shut: o.list.filter(function (c) { return c.shut > 0.5; }).length, clean: o.clean }; }
  });
  function flinch(o, K, c) {
    o.n++; o.cool = 75; o.ring = { x: c.x, y: c.cy, r: 4 }; c.id = 0; K.tone(620, 0.2, { type: 'sine', vol: 0.08, slide: 210 }); K.tone(930, 0.16, { type: 'triangle', vol: 0.04, slide: 300, at: 0.03 }); K.noise(0.3, { filter: 'lowpass', freq: 800, vol: 0.05 }); K.haptic(14); K.pop(c.x - 9, c.cy - c.h * 0.5 - 8, ['EEP!', 'OH!', 'SHY!', 'HUP!'][o.n % 4], 40, '#ffd9ec'); for (var i = 0; i < 6; i++) K.bubble(c.x + (i - 2.5) * 5, c.cy, 1, (i - 2.5) * 0.3, -0.4);
    var s = find(K, 'andros-school'); if (s) scatter(s, K, c); if (o.n === 1) soon(K, 120, 3, function (K) { K.say('DR. NIA', 'Careful! It shut all its doors. Give it a moment. A garden forgives quickly.', 3.2); }); else if (o.n === 4) soon(K, 60, 1, function (K) { K.say('ZOE', 'That one is telling its neighbours about you.', 2.6); }); else if (o.n === 9) soon(K, 60, 1, function (K) { K.say('DR. NIA', 'I am writing down: one boy, very friendly, bad brakes.', 2.8); });
  }

  /* ---- THE SCHOOL ------------------------------------------------------------------------------------------------------------------------------------
     a fish is waiting (0), with him (1), darting off (2), on its way to him (3), or gone home (4). Number one, the one that was all alone, has a golden tail and never leaves him */
  var SIL = [], INK = [];
  var HUE = [null,   /* the three colours of the long garden: pink, gold, blue; for the corals, for the fish (in the light, in between, in the shade) */
    { c: '#ff5f86', s: ['#ff6f8d', '#f25fc0', '#ff8f70'], f: [['#f08aa4', '#d84a72', '#a82f58'], ['#ffc4d2', '#ff6f8e', '#e0406c'], ['#ffffff', '#ffd0dc', '#ff8aa6']] },
    { c: '#ffc93a', s: ['#f7cf3e', '#ffae3a', '#f2e25a'], f: [['#f0c860', '#d89a24', '#a8701a'], ['#fff0a0', '#ffcf3a', '#f0a018'], ['#ffffff', '#fff2a8', '#ffd24a']] },
    { c: '#5a78ff', s: ['#6a90ff', '#36b4f0', '#8f7cff'], f: [['#6a80f0', '#3448c8', '#202c90'], ['#9ab4ff', '#4a68ff', '#2c40d8'], ['#ffffff', '#b8ccff', '#6a8cff']] }];
  function inked(K, h) { return INK[h] || (INK[h] = K.pic('ink' + h, 408, 102, function (P) { for (var a = 0; a < 24; a++) for (var k = 0; k < 6; k++) { P.g.save(); P.g.translate(a * 17, k * 17); fishPaint(P, a, k & 1, k >> 1, HUE[h].f[k >> 1], null); P.g.restore(); } })); }
  function fishAt(K, a, wig, br, h, x, y) { if (!h) { K.ctx.drawImage(fishy(K, a, wig, br, false), x, y); return; } a = ((Math.round(a / 6.2832 * 24) % 24) + 24) % 24; K.ctx.drawImage(inked(K, h), a * 17, (br * 2 + (wig ? 1 : 0)) * 17, 17, 17, x, y, 17, 17); }
  function fishy(K, a, wig, br, gold) {   /* a little silver fish, turned to one of 24 directions; br 0 in the shade, 1, 2 flashing in the light */
    a = ((Math.round(a / 6.2832 * 24) % 24) + 24) % 24; wig = wig ? 1 : 0; br |= 0; var id = a * 12 + wig * 6 + br * 2 + (gold ? 1 : 0); return SIL[id] || (SIL[id] = K.pic('sil' + a + wig + br + (gold ? 'g' : ''), 17, 17, function (P) {
      fishPaint(P, a, wig, br, gold ? ['#fff6c0', '#ffd24a', '#e89a1c'] : br === 2 ? ['#ffffff', '#f4ffff', '#dff6ff'] : br ? ['#e9fbff', '#bfe2ee', '#8fbcd2'] : ['#a8d0e2', '#80b0c8', '#5f90ac'], gold ? '#ffb52a' : null); })); }
  function fishPaint(P, a, wig, br, C, tail) {
      var t = a / 24 * 6.2832, cs = Math.cos(t), sn = Math.sin(t), up = cs < -0.01 ? -1 : 1, M = {};
      var at = function (u, v) { v *= up; var b = u / 5.2, w = v / 2.1; if (b * b + w * w <= 1) return u > 2.2 && u < 3.6 && v < 0.2 && v > -1.1 ? '#0d2238' : v < -0.7 ? C[2] : v < 0.5 ? C[0] : C[1]; var s = wig ? 0.7 : -0.7; if (u < -3.8 && u > -7.6 && Math.abs(v - s * (-3.8 - u) * 0.4) < (-3.2 - u) * 0.72) return tail || C[2]; return null; };
      for (var y = 0; y < 17; y++) for (var x = 0; x < 17; x++) { var X = x - 8, Y = y - 8, c = at(X * cs + Y * sn, -X * sn + Y * cs); if (c) M[x + ',' + y] = c; }
      for (y = 0; y < 17; y++) for (x = 0; x < 17; x++) { c = M[x + ',' + y]; if (c) P.R(c, x, y, 1, 1); else if (br < 2 && (M[(x - 1) + ',' + y] || M[(x + 1) + ',' + y] || M[x + ',' + (y - 1)] || M[x + ',' + (y + 1)])) P.R('rgba(14,58,92,.62)', x, y, 1, 1); }
  }
  /* what they can become. A closed outline that looks to the right, he in the middle of it; every fish finds a place on it, head to tail */
  var BIGFISH = [66, 3, 60, -9, 50, -18, 34, -27, 16, -32, 4, -42, -14, -40, -24, -28, -40, -15, -52, -12, -70, -34, -78, -32, -70, 0, -78, 32, -70, 34, -52, 12, -40, 14, -22, 27, -12, 40, 2, 38, 8, 31, 26, 28, 44, 21, 58, 13], ARROW = [84, 0, 34, -40, 20, -40, 54, -6, 54, 6, 20, 40, 34, 40];
  var OUT = {};
  function outline(kind, n) {
    var id = kind + n; if (OUT[id]) return OUT[id]; var p = kind === 'arrow' ? ARROW : BIGFISH, m = p.length / 2, L = 0, seg = [], i, j, out = []; for (i = 0; i < m; i++) { j = (i + 1) % m; var l = Math.hypot(p[j * 2] - p[i * 2], p[j * 2 + 1] - p[i * 2 + 1]); seg.push(l); L += l; }
    var rim = Math.min(n, kind === 'arrow' ? 40 : 52); for (i = 0; i < rim; i++) { var d = i / rim * L; for (j = 0; d > seg[j]; j++) d -= seg[j]; var k = (j + 1) % m, f = d / seg[j], ax = p[j * 2], ay = p[j * 2 + 1], bx = p[k * 2], by = p[k * 2 + 1]; out.push({ x: ax + (bx - ax) * f, y: ay + (by - ay) * f, a: Math.atan2(by - ay, bx - ax) }); }
    for (i = rim; i < n; i++) { j = i - rim; if (kind === 'arrow') out.push({ x: 44 - (j % 9) * 9, y: ((j / 9 | 0) % 3 - 1) * 7, a: 0 }); else { var row = j % 5 - 2, col = j / 5 | 0; out.push({ x: 30 - col * 13 - Math.abs(row) * 4, y: row * 9 + 1, a: 0 }); } }   /* (the rest: scales) */
    return (OUT[id] = out);
  }
  function scatter(s, K, c) {
    var L = s.fish.filter(function (f) { return f.st === 1 && !f.gold; }), soft = !!K.tough.soft, n = soft ? Math.min(L.length, 2 + (L.length / 12 | 0)) : Math.min(L.length, Math.max(1, Math.round(L.length * (K.tough.more ? 0.42 : 0.3)))); s.shape = null; s.st = 0; s.shine = 0; s.calm = 0;
    for (var i = 0; i < n; i++) { var f = L[L.length - 1 - i], a = Math.atan2(f.y - c.cy, f.x - c.x) + (K.hash(f.i, s.t) % 100 - 50) / 60; f.st = 2; f.vx = Math.cos(a) * 5; f.vy = Math.sin(a) * 4.4; f.left = 46 + K.hash(f.i, 5) % 30; f.ti = 0; f.back = soft || K.hash(f.i, s.t) % (K.tough.more ? 3 : 2) === 0; } if (n) K.pop(K.cx() - 6, K.cy() - 34, '-' + n, 50, '#ffb8c8');
  }
  function nearestSpot(s, x) { var b = s.spots[s.spots.length - 1]; for (var i = s.spots.length - 1; i >= 0; i--) if (s.spots[i][0] > x + 180) b = s.spots[i]; return b; }
  var SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760];
  SEA.toy('andros-school', {
    build: function (d, base, K) {
      var fish = [], r = K.rnd(1201); d.groups.forEach(function (g, k) { for (var i = 0; i < g[2]; i++) { var x = (base + g[0]) * 16 + 8, y = g[1] * 16 + 8; fish.push({ i: fish.length, g: k, st: 0, hx: x, hy: y, x: x + r(-20, 20), y: y + r(-10, 10), vx: 0, vy: 0, a: 0, ph: r(6.28), left: 0, gold: !fish.length, on: i, ti: 0 }); } });
      return { t: 0, fish: fish, n: 0, best: 0, tx: new Float32Array(240), ty: new Float32Array(240), ti: 0, flow: 0, shape: null, st: 0, face: 1, big: 0, shine: 0, shy: 0, calm: 999, tag: 0, last: 0, dashN: -1, groups: d.groups, spots: d.spots.map(function (q) { return [(base + q[0]) * 16 + 8, q[1] * 16 + 8]; }), need: d.need.map(function (q) { return [(base + q[0]) * 16, (base + q[1]) * 16, q[2]]; }), wait: 0, lw: null, mode: null, hue: 0, hueT: 0, mix: false, sig: 0 };
    },
    tick: function (o, K) {
      var q = K.q, P = K.P, cx = K.cx(), cy = K.cy(), i, f, L = [], T = 16; o.t++; o.calm++;
      if (o.mode === 'ball') { o.n = o.fish.filter(function (g) { return g.st === 1; }).length; return; }
      if (K.wet(cx, cy)) o.lw = [cx, cy]; if (!o.lw) o.lw = [K.clamp(cx, 42 * 16, 508 * 16), -62]; var hx = o.lw[0], hy = o.lw[1]; o.ti = (o.ti + 1) % 240; if (o.t === 1) for (i = 0; i < 240; i++) { o.tx[i] = hx; o.ty[i] = hy; } o.tx[o.ti] = hx; o.ty[o.ti] = hy;
      var sp = Math.hypot(P.vx, P.vy); o.flow += ((q.in && sp > 0.9 ? 1 : 0) - o.flow) * 0.05;
      /* a KICK is the signal */
      if (q.dashN !== o.dashN) { if (o.dashN >= 0 && q.dash > 0 && o.n >= 10) { var tide = find(K, 'andros-tide'), arrow = tide && tide.near && o.n >= 10; o.shape = arrow ? 'arrow' : 'fish'; o.sig = 1; o.st = arrow ? 170 : 165; o.face = Math.abs(q.dx) > 0.3 ? (q.dx > 0 ? 1 : -1) : P.face < 0 ? -1 : 1; [262, 330, 392, 523].forEach(function (h, k) { K.tone(h, 0.24, { type: 'triangle', vol: 0.05, at: k * 0.04 }); }); K.noise(0.35, { filter: 'bandpass', freq: 1500, vol: 0.05 }); } o.dashN = q.dashN; }
      if (o.st > 0) { o.st--; if (!o.st) o.shape = null; if (Math.abs(q.hx) > 0) o.face = q.hx; } o.big += ((o.shape && o.st > 20 ? 1 : 0) - o.big) * (o.shape ? 0.09 : 0.16); if (o.shine > 0) o.shine--; if (o.shy > 0) o.shy--;
      for (i = 0; i < o.fish.length; i++) if (o.fish[i].st === 1) L.push(o.fish[i]); var n = L.length, size = 0.62 + Math.min(n, 60) / 60 * 0.5, pts = o.shape ? outline(o.shape, Math.max(n, 1)) : null, reach = Math.min(64, 10 + n * 1.2), wide = 6 + Math.sqrt(n) * 2.7;
      if (o.hueT < 999) o.hueT += 2.4;
      for (i = 0; i < n; i++) {
        f = L[i]; if (o.hueT > i) f.ti = o.mix ? f.i % 4 : o.hue; var d = 7 + i / Math.max(1, n) * reach | 0, k0 = (o.ti - d + 240) % 240, px = o.tx[k0], py = o.ty[k0], w = i * 2.4 + o.t / 24, tx, ty, k = 0.16, max = 6, a = null; if (f.gold) { px = hx - (P.face || 1) * 13; py = hy - 9 + Math.sin(o.t / 17) * 2; }
        if (pts) { var p = pts[i]; tx = hx + p.x * size * o.face; ty = hy + p.y * size + Math.sin(o.t / 9 + p.x / 18) * (p.x < -40 ? 3 : 1); a = o.face > 0 ? p.a : Math.PI - p.a; k = 0.2; max = 10; }
        else if (f.gold) { tx = px; ty = py; }
        else { var R = 19 + Math.sqrt(i + 1) * 4.1, b = i * 2.4 + o.t * (0.016 + (i % 3) * 0.004); tx = (px + Math.cos(w) * wide * 0.6) * o.flow + (hx + Math.cos(b) * R * 1.25) * (1 - o.flow); ty = (py + Math.sin(w * 0.9) * wide) * o.flow + (hy + Math.sin(b) * R * 0.74) * (1 - o.flow); }
        if (!pts && (!K.wet(tx, ty - 5) || K.solid(Math.floor(tx / T), Math.floor(ty / T)))) { tx = px; ty = py; } if (!K.wet(tx, ty - 5)) ty = Math.max(ty, (K.surf(tx) == null ? -92 : K.surf(tx)) + 9);
        var vx = K.clamp((tx - f.x) * k, -max, max), vy = K.clamp((ty - f.y) * k, -max, max); f.vx += (vx - f.vx) * 0.35; f.vy += (vy - f.vy) * 0.35; f.x += f.vx; f.y += f.vy; if (Math.hypot(tx - f.x, ty - f.y) > 460) { f.x = tx - 40; f.y = ty; } turn(f, a != null && Math.hypot(tx - f.x, ty - f.y) < 16 ? a : Math.hypot(f.vx, f.vy) > 0.25 ? Math.atan2(f.vy, f.vx) : null);
      }
      /* the others: waiting, darting off, coming */
      for (i = 0; i < o.fish.length; i++) {
        f = o.fish[i]; if (f.st === 1 || f.st === 4) continue; var far = Math.abs(f.x - cx); if (f.st === 0 && far > 520) continue;
        if (f.st === 0) { var g = o.groups[f.g][2], u = o.t / (g < 2 ? 70 : 46) + f.ph, rx = 8 + g * 2.6; tx = f.hx + Math.cos(u) * rx; ty = f.hy + Math.sin(u * 1.3 + f.ph) * (5 + g * 1.1); if (q.dash > 0 && Math.hypot(f.x - cx, f.y - cy) < 60) { f.fright = 40; } if (f.fright > 0) { f.fright--; tx += (f.x > cx ? 46 : -46); }
          f.vx += ((tx - f.x) * 0.07 - f.vx) * 0.2; f.vy += ((ty - f.y) * 0.07 - f.vy) * 0.2; f.x += f.vx; f.y += f.vy; turn(f, Math.atan2(f.vy, f.vx)); if (q.in && !P.dead && !(f.fright > 0) && Math.hypot(f.hx - cx, f.hy - cy) < 34 + rx) { f.st = 3; f.left = 5 + f.on * 5; } }
        else if (f.st === 3) { if (--f.left <= 0) join(o, K, f); }
        else if (f.st === 2) { f.x += f.vx; f.y += f.vy; f.vx *= 0.955; f.vy *= 0.955; turn(f, Math.atan2(f.vy, f.vx)); if (--f.left <= -((f.back ? 130 : 30) + f.i % 40)) { if (f.back) { join(o, K, f); } else { var s = nearestSpot(o, cx); f.st = 0; f.hx = s[0] + (f.i % 7 - 3) * 6; f.hy = s[1] + (f.i % 5 - 2) * 6; f.x = f.hx; f.y = f.hy; f.g = 1; f.on = f.i % 6; } } }
      }
      /* where he needs them there are always enough: late ones come after him, a few at a time */
      var want = 0; o.need.forEach(function (z) { if (cx > z[0] && cx < z[1]) want = z[2]; }); if (want && q.in && o.n < want && o.calm > 60) { if (++o.wait % 32 === 0 && o.wait > 150) { f = o.fish.filter(function (e) { return e.st === 0 && Math.abs(e.x - cx) > 200; })[0] || o.fish.filter(function (e) { return e.st === 0 && !(e.fright > 0); })[0]; if (f) { f.x = K.camX - 14; f.y = K.clamp(cy + (f.i % 9 - 4) * 8, -70, 190); join(o, K, f); if (K.once('late')) soon(K, 200, 2, function (K) { K.say('ZOE', 'Wait a little. The slow ones are still coming.', 2.4); }); } } } else o.wait = 0;
      n = o.fish.filter(function (e) { return e.st === 1; }).length; if (n !== o.n) { o.tag = 170; if (n > o.n) count(o, K, n); o.n = n; o.best = Math.max(o.best, n); } if (o.tag > 0 && !want) o.tag--; if (want) o.tag = Math.max(o.tag, 60); o.want = want;
      if (o.shape === 'fish' && o.n >= 10 && K.once('we')) soon(K, 150, 1, function (K) { K.say('KINAN', 'Look at us. We are a FISH!', 2.2); }); if (want === 20 && o.n >= 20 && K.once('sig')) hint(K, K.key('<b>KICK</b> is the signal: be a big fish!', '<b>X</b> is the signal: be a big fish!'), 3600);
    },
    mid: function (o, K) {
      if (o.mode === 'ball') return; var P = K.pen, x = K.X(o.lw ? o.lw[0] : K.cx()), y = Math.round(o.lw ? o.lw[1] : K.cy()), g = K.ctx, n = o.n, size = 0.62 + Math.min(n, 60) / 60 * 0.5;
      if (o.big > 0.05 && o.shape) { var p = (o.shape === 'arrow' ? ARROW : BIGFISH).map(function (v, i) { return i % 2 ? y + v * size : x + v * size * o.face; }); g.save(); g.beginPath(); g.rect(0, K.surf(o.lw ? o.lw[0] : K.cx()) == null ? -900 : K.surf(o.lw ? o.lw[0] : K.cx()) + 2, K.W, 1600); g.clip(); P.poly(P.fade('#0a3a66', 0.42 * o.big), p); g.restore(); if (!K.lite) P.glow('#dffcff', x, y, 74 * size, 0.2 * o.big); if (o.shape === 'fish' && o.big > 0.4) { var ex = x + 42 * size * o.face, ey = y - 9 * size, b = K.t % 90 < 5 ? 1 : 5; P.oval('#0a2a4a', ex, ey, 6, b + 1); P.oval('#ffffff', ex, ey, 5, b); if (b > 1) { P.disc('#0a2a4a', ex + o.face * 1.5, ey, 2); P.R('#ffffff', ex + o.face, ey - 2, 1, 1); } for (var i = 0; i < 9; i++) P.R('#e9fbff', x + (60 - i * 2.4) * size * o.face, y + (8 + Math.sin(i / 8 * 3.1) * 4) * size, 2, 1); } }
      if (o.shine > 0 && !K.lite) P.glow('#fff6c8', x, y, 70 + Math.min(40, n), Math.min(0.5, o.shine / 160));
      for (i = 0; i < o.fish.length; i++) { var f = o.fish[i]; if (f.st === 4 || !K.seen(f.x)) continue; var br = f.st === 0 ? 1 : o.shine > 0 ? (K.hash(f.i, K.t >> 2) % 3 ? 2 : 1) : (Math.sin(K.t / 13 + f.ph * 5 + f.x / 30) > 0.86 ? 2 : (f.i % 4 ? 1 : 0)), wg = (Math.floor(K.t / 5) + f.i) % 2, X = Math.round(f.x - K.camX) - 8, Y = Math.round(f.y) - 8; if (f.ti && !f.gold && !(o.fade > 0 && o.fade < 260 && (K.t + f.i * 5) % 40 < 20)) fishAt(K, f.a, wg, br, f.ti, X, Y); else g.drawImage(fishy(K, f.a, wg, br, f.gold), X, Y); }
      if (o.fish[0].st === 0 && K.seen(o.fish[0].x)) { f = o.fish[0]; P.glow('#ffe9a0', K.X(f.x), f.y, 26 + Math.sin(K.t / 14) * 3, 0.4); }
    },
    over: function (o, K) {   /* how many: a little sign behind him, while it changes and where it matters */
      if (!(o.tag > 0) || o.mode === 'ball' || !o.n || K.P.dead || !K.q.in) return; var P = K.pen, g = K.ctx, s = o.want ? o.n + '/' + o.want : String(o.n), w = s.length * 8 + 17, x = K.X(K.cx()) - Math.round(w / 2), y = Math.round(K.cy()) + 24, ok = o.want && o.n >= o.want; g.save(); g.globalAlpha = Math.min(1, o.tag / 30); P.round('#0b2a48', x - 1, y - 1, w + 2, 15); P.round(ok ? '#1f8a5a' : '#13507c', x, y, w, 13); g.drawImage(fishy(K, 0, 0, 2, false), x - 1, y - 2); P.text(s, x + 15, y + 2, ok ? '#e8ffd8' : '#ffffff', 2); g.restore();
    },
    again: function (o) { o.shape = null; o.st = 0; o.shine = 0; o.t = 0; o.lw = null; var P = SEA.kit.P; o.fish.forEach(function (f) { if (f.st === 1 || f.st === 2 || f.st === 3) { f.st = 1; f.x = Math.max(P.x, 42 * 16); f.y = Math.max(P.y, -62); f.vx = f.vy = 0; } }); if (o.mode === 'ball') o.mode = null; },
    state: function (o) { return { n: o.n, best: o.best, hue: o.hue, shape: o.shape, big: +o.big.toFixed(2), shine: o.shine, mode: o.mode, waiting: o.fish.filter(function (f) { return f.st === 0; }).length }; }
  });
  function turn(f, a) { if (a == null) return; var d = a - f.a; d -= Math.round(d / 6.2832) * 6.2832; f.a += d * 0.3; f.a -= Math.round(f.a / 6.2832) * 6.2832; }
  function join(o, K, f) { f.st = 1; var k = Math.min(SCALE.length - 1, (o.fish.filter(function (e) { return e.st === 1; }).length - 1) % SCALE.length); K.tone(SCALE[k], 0.12, { type: 'sine', vol: 0.05 }); K.tone(SCALE[k] * 2, 0.08, { type: 'sine', vol: 0.02, at: 0.03 }); K.lite || K.sparks(f.x, f.y, 2, ['#ffffff', '#bff8ff']); }
  function count(o, K, n) {
    var hit = function (k) { return n >= k && K.once('n' + k); };
    if (hit(1)) soon(K, 200, 2, function (K) { K.say('DR. NIA', 'One! Everything starts with one.', 2.4); }); else if (hit(5)) soon(K, 150, 1, function (K) { K.say('ZOE', 'Five. Now you are a club.', 2.2); }); else if (hit(30)) soon(K, 150, 1, function (K) { K.say('DR. NIA', 'Thirty! I need a new pencil.', 2.2); }); else if (hit(60)) soon(K, 200, 2, function (K) { K.say('DR. NIA', 'Sixty! I have counted fish for nineteen years. Not one ever followed ME.', 3); }); else if (hit(100)) soon(K, 420, 3, function (K) { K.say('DR. NIA', 'ONE HUNDRED! Every single one! I will have to sit down. Do not tell your mom.', 3.4); });
  }

  /* ---- THE LITTLE BOAT: Zoe rows, Dr. Nia looks down through its glass bottom and counts. It goes along on top, a little behind him; he may climb in ----- */
  SEA.toy('andros-boat', {
    build: function (d, base, K) { var o = { x: (base + d.runs[0][0]) * 16, v: 0, runs: d.runs.map(function (q) { return [(base + q[0]) * 16, (base + q[1]) * 16]; }), aboard: false, y: -92, run: null }; o.m = K.pad(58, { look: 'none', own: true, x: o.x - 29, y: -100, f: function (m) { m.x = o.x - 29; m.y = o.y - 9; } }); return o; },
    pre: function (o, K) {
      var cx = K.cx(), run = o.runs[0]; if (!o.aboard) { if (K.swim() && cx > o.runs[0][0] - 20) o.aboard = true; } if (cx < o.runs[0][0] - 60) o.aboard = false; for (var i = 0; i < o.runs.length; i++) if (cx > o.runs[i][0] - 320) run = o.runs[i]; if (o.run && run !== o.run && Math.abs(run[0] - o.run[1]) < 400) { if (K.seen(o.x, 60)) run = o.run; else o.x = K.clamp(cx - 26, run[0], run[1]); } o.run = run;
      var to = K.clamp(cx - (K.q.in && K.q.d < 44 ? 74 : 26), run[0], run[1]); if (!o.aboard) to = o.runs[0][0]; if (K.on(o.m)) to = o.x; if (Math.abs(to - o.x) > 520) o.x = to; o.v += (K.clamp((to - o.x) * 0.05, -3.4, 3.4) - o.v) * 0.05; o.x += o.v; var s = K.surf(o.x); o.y = (s == null ? -92 : s) + Math.sin(K.t / 30) * 1.4 + (K.on(o.m) ? 2 : 0); if (Math.abs(o.v) > 1 && K.t % 12 === 0) K.dent(o.x - 26, 0.6, 8);
    },
    back: function (o, K) {
      var P = K.pen, x = K.X(o.x), y = Math.round(o.y); if (!K.seen(o.x, 50)) { if (!o.aboard) people(o, K); return; } if (o.aboard) { K.person('nia', o.x + 11, o.y - 4, { f: 1 }); K.person('zoe', o.x - 13, o.y - 4, { f: 1, wave: K.t % 300 < 70 && Math.abs(K.cx() - o.x) < 130 }); } else people(o, K);
      var r = Math.sin(K.t / 14) * (Math.abs(o.v) > 0.3 ? 1 : 0.2); P.ln('#7a5230', x - 10, y - 13, x - 24 - r * 9, y + 5 + Math.cos(K.t / 14) * 2, 2); P.oval('#c99a62', x - 26 - r * 9, y + 6, 5, 2);
    },
    front: function (o, K) {
      if (!K.seen(o.x, 50)) return; var P = K.pen, x = K.X(o.x), y = Math.round(o.y); P.poly('#23344a', [x - 34, y - 11, x + 36, y - 12, x + 27, y + 5, x - 25, y + 5]); P.poly('#ffffff', [x - 32, y - 10, x + 34, y - 11, x + 29, y - 2, x - 28, y - 2]); P.poly('#ff8a5a', [x - 28, y - 2, x + 29, y - 2, x + 26, y + 4, x - 25, y + 4]); P.R('#23344a', x - 33, y - 11, 67, 1); P.R('#ffd24a', x - 31, y - 8, 63, 2); P.text('REEF', x - 9, y - 5, '#23344a', 1);
      P.R('#bff8ff', x - 13, y + 3, 30, 3); P.R('#ffffff', x - 11, y + 3, 9, 1); if (!K.lite) { K.ctx.save(); K.ctx.globalCompositeOperation = 'lighter'; P.poly('rgba(190,255,246,.09)', [x - 12, y + 6, x + 16, y + 6, x + 34, y + 62, x - 30, y + 62]); K.ctx.restore(); }
    },
    state: function (o) { return { x: Math.round(o.x / 16), aboard: o.aboard }; }
  });
  function people(o, K) { K.person('nia', 8 * 16, -128, { wave: K.cx() < 120 && K.t % 240 < 80 }); K.person('zoe', 11 * 16, -128, {}); }

  /* ---- MOM'S CHAIR sinks, slowly and with dignity, slides off the edge, and is seen again: twice in the current, and at the end with Harold in it --------- */
  function chair(P, x, y, a, k) { k = k || 1; var R = function (u, v) { u *= k; v *= k; return [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)]; }, l = function (c, u, v, s, t, w) { var p = R(u, v), q = R(s, t); P.ln(c, p[0], p[1], q[0], q[1], Math.round(w * k)); }; l('#6a4424', -10, -1, 6, -9, 2); l('#6a4424', 9, -1, -6, -9, 2); l('#8a5c34', -10, -8, 8, -8, 2); for (var i = 0; i < 6; i++) l(i % 2 ? '#ff7a6a' : '#fff8ea', -9 + i * 3, -10, -7 + i * 3, -10, 3); l('#8a5c34', 7, -8, 15, -25, 2); for (i = 0; i < 6; i++) l(i % 2 ? '#fff8ea' : '#ff7a6a', 7 + i * 1.3, -11 - i * 2.4, 9 + i * 1.3, -11.8 - i * 2.4, 3); }
  SEA.toy('andros-chair', {
    build: function (d, base, K) { return { x: (base + d.from) * 16, y: -80, st: 'stand', t: 0, a: 0, end: [(base + d.end) * 16, d.row * 16], cam: d.cameo.map(function (q) { return { x0: (base + q[0]) * 16, y: q[1] * 16, x: 0, t: 0 }; }), hy: 0 }; },
    tick: function (o, K) {
      o.t++; var cx = K.cx(); if (o.st === 'stand' && cx > o.x - 130) { o.st = 'sink'; o.t = 0; } if (o.st === 'sink') { if (o.t > 60) { o.x += 0.34; o.y += 0.05; o.a = Math.min(0.5, o.a + 0.003); if (o.t % 9 === 0) K.bubble(o.x + (o.t % 17) - 8, o.y - 6, o.t % 27 ? 1 : 2, 0, -0.4); } if (o.t === 70) K.tone(260, 0.5, { type: 'sine', vol: 0.07, slide: 120 }); if (o.x > 40 * 16 + 4) { o.st = 'fall'; o.t = 0; K.splash(o.x, 3); K.snd.splash(); } } if (o.st === 'fall') { o.x += 1.5; o.y += 1.6; o.a += 0.02; if (o.t % 4 === 0) K.bubble(o.x, o.y - 8, 1, 0, -0.5); if (o.t > 150) o.st = 'gone'; }
      o.cam.forEach(function (c) { if (!c.t && cx > c.x0 && K.swim()) { c.t = 1; c.x = cx - 210; } else if (c.t && c.t < 400) { c.t++; c.x += 3.3 + Math.max(0, K.P.vx) * 0.25; } });
    },
    back: function (o, K) { o.cam.forEach(function (c) { if (c.t && c.t < 400 && K.seen(c.x)) { K.ctx.globalAlpha = 0.8; chair(K.pen, K.X(c.x), c.y + Math.sin(c.t / 22) * 14, c.t / 30); K.ctx.globalAlpha = 1; } }); },
    mid: function (o, K) {
      if (K.seen(o.x) && o.st !== 'gone') chair(K.pen, K.X(o.x), Math.round(o.y), o.a); if (K.cx() < 80 * 16) K.person('mom', 32 * 16 + 8, -80, { hop: o.st === 'fall' && o.t < 40 ? o.t / 40 : 0 }); if (K.cx() > 480 * 16) K.person('mom', 521 * 16, -128, {});
      if (K.seen(o.end[0], 60)) { var P = K.pen, x = K.X(o.end[0]), y = o.end[1], b = Math.sin(K.t / 40) * 0.8; P.oval('rgba(20,60,90,.3)', x + 2, y, 34, 3); chair(P, x + 6, y, 0, 1.9); harold(K, o.end[0] - 8, y - 38 + b, 1, 'sit', 0.8); P.poly('#c89a4a', [x - 46, y - 58 + b, x - 26, y - 68 + b, x - 8, y - 60 + b]); P.oval('#f4d890', x - 27, y - 60 + b, 21, 3); P.oval('#f9e6ae', x - 27, y - 65 + b, 10, 6); P.R('#e8506a', x - 37, y - 63 + b, 20, 2); if (Math.floor(K.t / 80) % 4 === 0) P.disc('rgba(234,255,251,.8)', x - 50, y - 36 - K.t % 80 / 4, 2); }
    },
    state: function (o) { return { st: o.st }; }
  });

  /* ---- HAROLD, a very large grouper in a hole that is just his size, and the shy eel upstairs --------------------------------------------------------------- */
  function harold(K, X, y, f, mood, k) {
    k = k || 1; var im = K.pic('harold' + mood, 104, 72, function (P) {
      var C = '#b06a48', D = '#4a2618', L = '#e0a878', x = 52, q = 36; P.poly(D, [92, 16, 103, 8, 104, 64, 92, 54, 84, 40, 84, 30]); P.poly('#94523a', [91, 19, 101, 12, 102, 60, 91, 52, 85, 40, 85, 30]); for (var i = 0; i < 5; i++) P.ln('#6e3a28', 87, 32 + i * 2, 101, 18 + i * 9);
      P.poly(D, [26, 12, 34, 2, 42, 7, 48, 0, 56, 6, 62, 1, 70, 9, 78, 8, 84, 22]); P.poly('#94523a', [28, 12, 35, 5, 42, 10, 48, 3, 56, 9, 62, 4, 70, 12, 77, 11, 82, 22]); P.oval(D, x - 2, q, 43, 29); P.poly(D, [80, 20, 92, 28, 92, 46, 80, 54]); P.oval(C, x - 2, q, 41, 27); P.poly(C, [78, 22, 90, 29, 90, 44, 78, 52]); P.oval('#c98a62', x - 8, q + 11, 32, 15); P.oval(L, x - 12, q + 16, 24, 9); P.oval('#c47a54', x + 2, q - 12, 28, 10);
      var r = P.rnd(31); for (i = 0; i < 46; i++) { var a = r(6.28), e = Math.sqrt(r()), u = x - 2 + Math.cos(a) * e * 36, v = q + Math.sin(a) * e * 22; P.R(i % 3 ? '#7c4430' : '#eac49a', u, v, 2 + i % 2, 2); }
      P.poly(D, [72, 58, 58, 70, 50, 62]); P.poly('#94523a', [70, 58, 58, 68, 52, 61]); P.poly(D, [6, 32, 4, 44, 10, 54, 26, 56, 36, 50, 34, 44]); P.poly('#d09a74', [7, 38, 6, 45, 11, 52, 25, 54, 33, 49, 30, 45, 12, 46]);   /* (the lower lip) */
      if (mood === 'oh') { P.oval(D, 13, 42, 9, 10); P.oval('#5a2028', 13, 42, 7, 8); P.oval('#e08a80', 14, 47, 4, 3); } else { P.ln(D, 5, 41, 22, 40, 2); P.ln(D, 22, 40, 32, 46, 2); P.R(L, 8, 37, 12, 2); }
      P.poly(D, [42, 42, 50, 36, 60, 37, 68, 43, 70, 51, 65, 57, 56, 58, 47, 53]); P.poly('#94523a', [44, 43, 51, 38, 59, 39, 66, 44, 68, 51, 64, 55, 56, 56, 48, 52]); for (i = 0; i < 5; i++) P.ln('#d09a74', 46, 45, 60 + [0, 4, 6, 3, -3][i], 41 + i * 4);
      P.oval(D, 27, 23, 9, 9); P.oval('#fff2c0', 27, 23, 8, 8); }), g = K.ctx, x = K.X(X), w = im.width * k, h = im.height * k; if (!K.seen(X, 60)) return; g.save(); g.translate(x, Math.round(y)); g.scale(f * k, k); g.drawImage(im, -52, -36); var P = K.pen, blink = K.t % 170 < 6, ex = mood === 'oh' ? -2 : K.clamp((K.cx() - X) * -f * -0.05, -3, 3) * (f < 0 ? -1 : 1), ey = K.clamp((K.cy() - y) * 0.05, -3, 3); if (mood === 'sit') { ex = 0; ey = 3; }
    if (blink) P.R('#b06a48', -34, -21, 18, 14); else { P.disc('#1b1220', -25 + ex, -13 + ey, mood === 'oh' ? 2 : 4); P.R('#ffffff', -24 + ex, -15 + ey, 2, 2); } if (mood !== 'oh') { P.R('#4a2618', -34, -23, 18, blink ? 8 : 5); P.R('#94523a', -33, -22, 16, blink ? 6 : 3); } g.restore(); void w; void h;
  }
  SEA.toy('andros-harold', {
    build: function (d, base, K) { var c = base + d.hole[0], e = base + d.eel[0]; gate(K, c + 1, d.hole[1], d.hole[2], true); gate(K, c + 2, d.hole[1], d.hole[2], true); gate(K, e, d.eel[1], d.eel[2], true); return { c: c, r0: d.hole[1], r1: d.hole[2], x: c * 16 + 32, y: (d.hole[1] + d.hole[2] + 1) * 8 - 2, st: 'sit', t: 0, f: -1, big: d.big, tried: 0, eel: { c: e, x: e * 16 + 8, y: (d.eel[1] + d.eel[2] + 1) * 8, r0: d.eel[1], r1: d.eel[2], out: 1, st: 0, t: 0 } }; },
    tick: function (o, K) {
      o.t++; var s = find(K, 'andros-school'), show = s && s.shape === 'fish' && s.big > 0.55, dx = Math.abs(K.cx() - o.x), dy = Math.abs(K.cy() - o.y), E = o.eel;
      if (o.st === 'sit') { if (dx < 200 && show && !o.seen) { o.seen = true; if (s.n >= o.big) { o.st = 'see'; o.t = 0; K.pop(o.x - 24, o.y - 44, '!', 40, '#ffd23f'); K.tone(196, 0.3, { type: 'sine', vol: 0.12, slide: 520 }); K.haptic(20); } else { o.tried++; K.pop(o.x - 40, o.y - 46, o.tried % 2 ? 'HM. CUTE.' : 'TALLER, PLEASE.', 70, '#ffe0c8'); if (o.tried === 1) soon(K, 150, 3, function (K) { K.say('DR. NIA', 'Nearly! He is still bigger. You need a few more fish.', 2.4); }); } } if (!show) o.seen = false; if (dx < 70 && dy < 40 && o.t % 170 === 20) { K.pop(o.x - 42, o.y - 42, ['HMPH.', 'NO.', 'I LIVE HERE.', 'MM-MM.'][(o.t / 170 | 0) % 4], 60, '#ffe0c8'); K.tone(98, 0.22, { type: 'sawtooth', vol: 0.05, slide: 74 }); }
        if (!o.told && s && s.n >= o.big && dx < 230) { o.told = true; soon(K, 400, 3, function (K) { K.say('DR. NIA', 'That is enough fish! Now KICK, right in front of him, and see what they do.', 3); }); } }
      if (o.st === 'see') { if (o.t === 40) { K.pop(o.x - 30, o.y - 46, 'OH. PARDON ME, SIR.', 100, '#ffe0c8'); } if (o.t > 70) { o.st = 'go'; o.t = 0; gate(K, o.c + 1, o.r0, o.r1, false); gate(K, o.c + 2, o.r0, o.r1, false); [330, 392, 494, 659].forEach(function (f, i) { K.tone(f, 0.18, { type: 'square', vol: 0.045, at: i * 0.09 }); }); K.candles(5, o.x, o.y - 20); if (K.once('sir')) soon(K, 260, 2, function (K) { K.say('ZOE', 'He said sir. To a few little fish and a boy in shorts.', 2.8); }); } }
      if (o.st === 'go') { o.f += (1 - o.f) * 0.1; o.x += Math.min(3.4, o.t * 0.05); o.y += Math.sin(o.t / 20) * 0.3; if (o.t % 6 === 0) K.bubble(o.x - 40, o.y + 8, 1, -0.6, 0); if (o.t > 190) o.st = 'gone'; }
      E.t++; if (!E.st && show && Math.abs(K.cx() - E.x) < 120 && Math.abs(K.cy() - E.y) < 62) { E.st = 1; gate(K, E.c, E.r0, E.r1, false); K.pop(E.x - 24, E.y - 24, 'EEK!', 40, '#d8ffb8'); K.tone(880, 0.16, { type: 'triangle', vol: 0.07, slide: 1400 }); } E.out += ((E.st ? 0 : 0.8 + Math.sin(E.t / 50) * 0.2) - E.out) * (E.st ? 0.2 : 0.1);
    },
    mid: function (o, K) {
      var P = K.pen, E = o.eel; if (o.st !== 'gone') harold(K, o.x + (o.st === 'see' ? Math.sin(o.t) * 1.2 : 0), o.y + Math.sin(K.t / 34) * 1.2, o.st === 'go' && o.f > 0 ? -1 : 1, o.st === 'see' || o.st === 'go' ? 'oh' : 'grump', 1);
      if (K.seen(E.x, 40) && E.out > 0.03) { P.clip(K.X(E.c * 16) - 40, E.r0 * 16 - 4, 91, 40, function () { var x1 = K.X(E.c * 16) + 60, l = 76 * E.out - 12; for (var i = 0; i < l + 14; i++) { var y = E.y + Math.sin(i / 9 + E.t / 16) * 3 * (i / 40), w = i < 14 ? 7 : 8; P.R('#1f4a2a', x1 - i, y - w, 1, w * 2); P.R(i % 7 < 2 ? '#5aa04a' : '#78bc58', x1 - i, y - w + 1, 1, w * 2 - 2); P.R('#a8dc7a', x1 - i, y + 2, 1, w - 4); } var hx = x1 - l - 14, hy = E.y + Math.sin((l + 14) / 9 + E.t / 16) * 3 * ((l + 14) / 40); P.oval('#1f4a2a', hx, hy, 11, 9); P.oval('#78bc58', hx, hy, 10, 8); P.disc('#ffffff', hx - 2, hy - 3, 3); P.disc('#1b1220', hx - 3, hy - 3, 1.4); P.R('#1f4a2a', hx - 10, hy + 2, 11, 1); if (E.t % 90 < 30) { P.R('#5a2028', hx - 10, hy + 2, 10, 3); P.R('#ffffff', hx - 8, hy + 2, 1, 1); P.R('#ffffff', hx - 5, hy + 2, 1, 1); } }); }
    },
    state: function (o) { return { st: o.st, eel: o.eel.st, tried: o.tried }; }
  });

  /* ---- THE NIGHT FLOWERS. The grotto is dark; three holes in its roof let the sun in. The school is a hundred little mirrors: swim through a beam and it carries
     the light along for a few seconds. A flower that gets it wakes up for good, and its petals were the door ------------------------------------------------------ */
  var NIGHT = null;   /* (the darkness is painted at half size, with holes in it for every light) */
  SEA.toy('andros-grotto', {
    build: function (d, base, K) { var T = 16; d.doors.forEach(function (q) { gate(K, base + q[0], q[1], q[2], true); }); return { beams: d.beams.map(function (q) { return { x0: (base + q[0]) * T, x1: (base + q[1] + 1) * T, y: q[2] * T }; }), doors: d.doors.map(function (q, i) { return { i: i, c: base + q[0], r0: q[1], r1: q[2], x: (base + q[0]) * T + 16, y: (q[1] + q[2] + 1) * 8, on: false, open: 0, t: 0 }; }), x0: (base + d.dark[0]) * T, x1: (base + d.dark[1]) * T, dim: 0, stuck: 0 }; },
    tick: function (o, K) {
      var s = find(K, 'andros-school'), cx = K.cx(), cy = K.cy(), inside = cx > o.x0 && cx < o.x1; if (!s) return;
      if (inside && K.q.in) o.beams.forEach(function (b) { if (cx < b.x0 - 6 || cx > b.x1 + 6 || cy > b.y || cy < -70 || !s.n) return; if (s.shine < 60) { [784, 988, 1175, 1568].forEach(function (f, i) { K.tone(f, 0.3, { type: 'sine', vol: 0.045, at: i * 0.05 }); }); K.haptic(12); if (K.once('mirror')) soon(K, 80, 3, function (K) { K.say('KINAN', 'They shine! Quick, before it fades!', 2); }); } s.shine = K.tough.soft ? 460 : K.tough.more ? 230 : 320; });
      o.doors.forEach(function (q) {
        q.t++; if (q.on) { q.open = Math.min(1, q.open + 0.022); return; } var dx = Math.abs(cx - q.x), dy = Math.abs(cy - q.y); if (dx > 92 || dy > 80) return;
        if (s.shine > 0) { q.on = true; q.t = 0; for (var r = q.r0; r <= q.r1; r++) K.set(q.c, r, 0); [523, 659, 784, 1047, 1319].forEach(function (f, i) { K.tone(f, 0.5, { type: 'sine', vol: 0.05, at: i * 0.09 }); }); K.sparks(q.x, q.y, 16, ['#fff6c8', '#ff9ae0', '#9af0ff']); K.candles(2, q.x, q.y - 10); s.shine = Math.max(s.shine, 90); if (q.i === 0) soon(K, 260, 2, function (K) { K.say('DR. NIA', 'It opened! Nineteen years, and I have never been awake at the right time.', 3); }); if (q.i === 2) soon(K, 240, 2, function (K) { K.say('KINAN', 'Good morning, flower. Sorry. Good night. I do not know.', 2.8); }); }
        else if (dx < 60) { if (q.t % 120 === 30) K.pop(q.x - 14, q.y - 30, 'z z z', 60, '#c9b8ff'); if (++o.stuck === 200) hint(K, 'It sleeps in the dark. Take your fish through the <b>sunbeam</b>, then come back!', 3600); }
      });
      o.dim += ((inside ? 1 : 0) - o.dim) * 0.03;
    },
    mid: function (o, K) {
      var P = K.pen, g = K.ctx; o.doors.forEach(function (q) {
        if (!K.seen(q.x, 60)) return; var x = K.X(q.x), y0 = q.r0 * 16, h = (q.r1 - q.r0 + 1) * 16, a = q.open, e = a * a * (3 - 2 * a), i, half = h / 2, C = ['#7a4ad0', '#c05ad8', '#4a7ae0'][q.i], L = P.lit(C, 0.35), D = P.lit(C, -0.5);
        P.R('#2a7a5a', x + 5, y0 - 2, 3, 6); P.R('#2a7a5a', x + 5, y0 + h - 4, 3, 6);
        for (var s = -1; s <= 1; s += 2) for (i = 0; i < 3; i++) {   /* six petals, three from above and three from below; open, they lie against the rock */
          var px = x - 13 + i * 13, root = s < 0 ? y0 : y0 + h, len = (half + 5) * (1 - e * 0.72), w = 9 + e * 5, sw = Math.sin(K.t / 30 + i + q.i) * (1 + e * 2); P.poly(D, [px - w, root, px - w * 0.9 + sw, root - s * len * 0.55, px + sw * 1.4, root - s * (len + 1), px + w * 0.9 + sw, root - s * len * 0.55, px + w, root]); P.poly(i === 1 ? C : P.lit(C, -0.16), [px - w + 1, root, px - w * 0.9 + 1 + sw, root - s * len * 0.55, px + sw * 1.4, root - s * (len - 1), px + w * 0.9 - 1 + sw, root - s * len * 0.55, px + w - 1, root]); P.ln(L, px, root, px + sw, root - s * len * 0.7, 1); if (e > 0.4) P.R('#fff6c8', px + sw - 1, root - s * len * 0.8, 2, 2); }
        if (e > 0.1 && !K.lite) P.glow(C, x, q.y, 52, 0.35 * e); if (!q.on) { P.glow(C, x, q.y, 34 + Math.sin(K.t / 26) * 4, 0.35); P.R('#fff6c8', x - 1, q.y - 1, 2, 2); }
      });
      if (!K.lite) o.beams.forEach(function (b) { if (!K.seen((b.x0 + b.x1) / 2, 60)) return; for (var i = 0; i < 9; i++) { var u = K.hash(i, 3) % 40 + 4, v = (K.hash(i, 9) % 200 + K.t * 0.18 * (1 + i % 3)) % 200; P.R('rgba(255,250,214,.7)', K.X(b.x0 + u + Math.sin(K.t / 40 + i) * 4), v - 6, 1, 1); } }); void g;
    },
    over: function (o, K) {
      if (o.dim < 0.01 && (o.x1 < K.camX - 40 || o.x0 > K.camX + K.W + 40)) return; if (o.x1 + 90 < K.camX || o.x0 - 90 > K.camX + K.W) return;
      var g = K.ctx, tr = g.getTransform(), y0 = Math.floor(Math.min(K.camY, -tr.f / (tr.d || 1))) - 1, tall = Math.ceil(K.camY + K.H - y0) + 2, W = Math.ceil(K.W / 2) + 1, H = Math.ceil(tall / 2) + 1, s = find(K, 'andros-school'), c = NIGHT, i; if (!c) c = NIGHT = document.createElement('canvas'); if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } var n = c.getContext('2d'); n.setTransform(1, 0, 0, 1, 0, 0); n.globalCompositeOperation = 'source-over'; n.clearRect(0, 0, W, H); n.setTransform(0.5, 0, 0, 0.5, 0, -y0 / 2);
      var a = K.X(o.x0), b = K.X(o.x1), q = n.createLinearGradient(a - 50, 0, b + 50, 0), w = b - a + 100; q.addColorStop(0, 'rgba(7,16,44,0)'); q.addColorStop(110 / w, 'rgba(7,16,44,.84)'); q.addColorStop(1 - 90 / w, 'rgba(7,16,44,.84)'); q.addColorStop(1, 'rgba(7,16,44,0)'); n.fillStyle = q; n.fillRect(a - 50, y0 - 2, w, tall + 4);
      n.globalCompositeOperation = 'destination-out'; q = n.createLinearGradient(0, -100, 0, 0); q.addColorStop(0, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); n.fillStyle = q; n.fillRect(0, y0 - 300, K.W, 300 - y0);   /* (up at the surface it is still morning) */
      var hole = function (x, y, r, k) { if (x < -r || x > K.W + r) return; var f = n.createRadialGradient(x, y, 0, x, y, r); f.addColorStop(0, 'rgba(0,0,0,' + k + ')'); f.addColorStop(0.55, 'rgba(0,0,0,' + (k * 0.72).toFixed(3) + ')'); f.addColorStop(1, 'rgba(0,0,0,0)'); n.fillStyle = f; n.fillRect(x - r, y - r, r * 2, r * 2); };
      o.beams.forEach(function (e) { var x0 = K.X(e.x0), x1 = K.X(e.x1); if (x1 < -60 || x0 > K.W + 60) return; for (i = 0; i < 4; i++) { n.fillStyle = 'rgba(0,0,0,.42)'; n.beginPath(); n.moveTo(x0 - i * 3, -90); n.lineTo(x1 + i * 3, -90); n.lineTo(x1 + 5 + i * 6, e.y + 2); n.lineTo(x0 - 5 - i * 6, e.y + 2); n.fill(); } hole((x0 + x1) / 2, e.y - 4, 74, 0.8); });
      hole(K.X(K.cx()), K.cy(), 78, 0.62); if (s && s.shine > 0) hole(K.X(K.cx()), K.cy(), 178, Math.min(1, s.shine / 90)); o.doors.forEach(function (e) { hole(K.X(e.x), e.y, e.on ? 60 + e.open * 80 : 44, e.on ? 0.95 : 0.6); });
      var cr = K.lite ? null : find(K, 'andros-coral'); if (cr) cr.list.forEach(function (e) { if (e.x > o.x0 && e.x < o.x1 && e.shut < 0.5) hole(K.X(e.x), e.cy, 26 + e.h * 0.5, 0.42); });
      g.save(); g.imageSmoothingEnabled = true; g.drawImage(c, 0, 0, W, H, 0, y0, W * 2, H * 2); g.imageSmoothingEnabled = false; if (!K.lite) { g.globalCompositeOperation = 'lighter'; o.beams.forEach(function (e, k) { var x0 = K.X(e.x0), x1 = K.X(e.x1), f = 0.2 + Math.sin(K.t / 50 + k) * 0.04; if (x1 < -60 || x0 > K.W + 60) return; q = g.createLinearGradient(0, -90, 0, e.y); q.addColorStop(0, 'rgba(255,248,206,' + f.toFixed(3) + ')'); q.addColorStop(1, 'rgba(180,244,240,' + (f * 0.45).toFixed(3) + ')'); g.fillStyle = q; g.beginPath(); g.moveTo(x0 + 3, -90); g.lineTo(x1 - 3, -90); g.lineTo(x1 + 6, e.y); g.lineTo(x0 - 6, e.y); g.fill(); }); } g.restore();
    },
    state: function (o) { return { doors: o.doors.map(function (q) { return q.on; }), dim: +o.dim.toFixed(2) }; }
  });

  /* ---- THE TIDE CUT: a current that nobody can swim against. Thirty fish in the shape of an arrow can, with one boy behind them ---------------------------------- */
  SEA.toy('andros-tide', {
    build: function (d, base, K) { return { s: d.rects.map(function (q) { return K.current(base + q[0], q[1], base + q[2], q[3], d.v, 0); }), v: d.v, x0: (base + d.zone[0]) * 16, x1: (base + d.zone[1]) * 16, need: d.need, k: 1, near: false, tries: 0, was: false, told: false, done: false }; },
    tick: function (o, K) {
      var s = find(K, 'andros-school'), cx = K.cx(), arrow = s && s.shape === 'arrow'; o.near = cx > o.x0 - 70 && cx < o.x1 && K.q.in; var f = arrow ? Math.min(1, s.n / o.need) : 0, to = 1 - f * 0.9; o.k += (to - o.k) * (to < o.k ? 0.2 : 0.06); o.s.forEach(function (c) { c.dx = o.v * o.k; });
      if (arrow && !o.was && o.near && f < 1 && ++o.tries < 3) soon(K, 120, 3, function (K) { K.say('ZOE', 'Almost! It needs a bigger arrow. A few more fish.', 2.4); }); if (arrow && f >= 1 && K.once('arrow')) soon(K, 60, 3, function (K) { K.say('KINAN', 'We are an ARROW!', 1.8); }); o.was = arrow;
      if (!o.told && s && s.n >= o.need && cx > o.x0 - 190 && cx < o.x1) { o.told = true; hint(K, K.key('<b>▶ + KICK</b>: you are the tip of the arrow. Rest behind the rocks!', '<b>→ + X</b>: you are the tip of the arrow. Rest behind the rocks!'), 4200); } if (!o.done && cx > o.x1 + 8 && cx < o.x1 + 90) { o.done = true; soon(K, 200, 1, function (K) { K.say('ZOE', 'I have never seen that before. I will say that I have, but I have not.', 3); }); }
    },
    front: function (o, K) {   /* the water parts at the tip */
      var s = find(K, 'andros-school'); if (!s || s.shape !== 'arrow' || s.big < 0.3) return; var P = K.pen, x = K.X(K.cx()) + 58 * s.face, y = K.cy(); for (var i = 0; i < 5; i++) { var u = (K.t * 3.2 + i * 17) % 85, a = P.fade('#eafffb', 0.7 * (1 - u / 85)); P.ln(a, x + (30 - u) * s.face, y - 8 - u * 0.62, x + (16 - u) * s.face, y - 16 - u * 0.62, 2); P.ln(a, x + (30 - u) * s.face, y + 8 + u * 0.62, x + (16 - u) * s.face, y + 16 + u * 0.62, 2); }
    },
    state: function (o) { return { k: +o.k.toFixed(2), near: o.near, tries: o.tries }; }
  });

  /* ---- THE ONE WITH THE TEETH: a barracuda. He looks, he counts, and then he comes, and half the school is somewhere else. He never catches one. Something bigger
     than he is, and he remembers that he had to be somewhere ------------------------------------------------------------------------------------------------------ */
  function tooth(K, X, y, f, mood, wig) {
    var im = K.pic('tooth' + mood + wig, 112, 30, function (P) {
      var O = '#1c3348', C = '#a9c2cf', D = '#5f8096', L = '#eef8fb', y0 = 14, t = wig ? 1 : -1; P.poly(O, [90, y0 - 4, 110, y0 - 12 + t, 103, y0 + t, 110, y0 + 13 + t, 90, y0 + 4]); P.poly(D, [92, y0 - 3, 107, y0 - 10 + t, 101, y0 + t, 107, y0 + 11 + t, 92, y0 + 3]); P.poly(O, [66, y0 - 6, 78, y0 - 13, 80, y0 - 4]); P.poly(D, [68, y0 - 5, 77, y0 - 11, 78, y0 - 4]); P.poly(O, [66, y0 + 6, 76, y0 + 12, 80, y0 + 4]); P.poly(D, [68, y0 + 5, 75, y0 + 10, 78, y0 + 4]);
      P.poly(O, [1, y0 + 1, 20, y0 - 7, 44, y0 - 9, 72, y0 - 7, 96, y0 - 4, 96, y0 + 4, 72, y0 + 8, 44, y0 + 9, 22, y0 + 8, 4, y0 + 5]); P.poly(C, [3, y0 + 1, 20, y0 - 5, 44, y0 - 7, 72, y0 - 5, 95, y0 - 3, 95, y0 + 3, 72, y0 + 6, 44, y0 + 7, 22, y0 + 6, 5, y0 + 4]); P.poly(D, [16, y0 - 4, 44, y0 - 7, 72, y0 - 5, 95, y0 - 3, 95, y0, 44, y0 - 2, 20, y0 - 1]); P.poly(L, [22, y0 + 4, 44, y0 + 4, 72, y0 + 4, 92, y0 + 2, 72, y0 + 6, 44, y0 + 7]);
      for (var i = 0; i < 9; i++) P.ln('#3f6078', 34 + i * 6, y0 - 6, 32 + i * 6, y0 + 1, 2); for (i = 0; i < 5; i++) P.R('#33485a', 46 + i * 9, y0 + 3 + i % 2, 2, 2);
      if (mood === 'bite') { P.poly('#5a1f2a', [2, y0 - 1, 24, y0 - 2, 24, y0 + 6, 6, y0 + 9]); for (i = 0; i < 6; i++) { P.poly('#ffffff', [3 + i * 3.4, y0 - 1, 5.4 + i * 3.4, y0 - 1, 4.2 + i * 3.4, y0 + 3]); P.poly('#ffffff', [5 + i * 3.2, y0 + 8, 7.4 + i * 3.2, y0 + 8, 6 + i * 3.2, y0 + 4]); } } else { P.ln(O, 2, y0 + 3, 25, y0 + 2, 1); for (i = 0; i < 6; i++) P.poly('#ffffff', [4 + i * 3.6, i % 2 ? y0 + 2 : y0 + 3, 6.4 + i * 3.6, i % 2 ? y0 + 2 : y0 + 3, 5.2 + i * 3.6, i % 2 ? y0 + 6 : y0 - 1]); }
      if (mood === 'oh') { P.disc('#ffffff', 27, y0 - 2, 5); P.disc('#0d1a20', 27, y0 - 2, 1.4); } else { P.disc('#ffe27a', 27, y0 - 2, 4); P.disc('#0d1a20', 26, y0 - 2, 2); P.ln(O, 21, y0 - 7, 31, y0 - 4, 2); }
    }); K.flip(im, K.X(X), Math.round(y), -f);
  }
  SEA.toy('andros-tooth', {
    build: function (d, base, K) { void K; return { list: d.list.map(function (q, i) { return { i: i, x: (base + q[0]) * 16, y: q[1] * 16, hy: q[1] * 16, x0: (base + q[2]) * 16, x1: (base + q[3]) * 16, f: -1, st: 'swim', t: 0, vx: 0, vy: 0, bit: 0, again: 0 }; }) }; },
    tick: function (o, K) {
      var s = find(K, 'andros-school'), cx = K.cx(), cy = K.cy(); if (!s) return; o.list.forEach(function (b) {
        b.t++; if (find(K, 'andros-paint').st === 'up' && b.st !== 'gone' && b.st !== 'off') { b.st = 'off'; b.t = 0; b.f = b.x > cx ? 1 : -1; } if (b.st === 'gone' && K.tough.more && b.i && find(K, 'andros-paint').rings.filter(function (e) { return e.on; }).length > b.again && Math.abs(b.x1 - cx) > 420) { b.again++; b.st = 'swim'; b.t = 0; b.told = true; b.x = (b.x0 + b.x1) / 2; b.y = b.hy; b.vx = 0; }   /* (Hard: his mother only wanted to say hello) */
        if (b.st === 'gone' || (Math.abs(b.x - cx) > 640 && b.st !== 'off')) return; var d = Math.hypot(b.x - cx, b.y - cy), show = s.shape === 'fish' && s.big > 0.5;
        if (show && d < 190 && b.st !== 'off' && s.n >= 10) { b.st = 'off'; b.t = 0; b.f = b.x > cx ? 1 : -1; K.pop(b.x - 30, b.y - 26, b.again ? 'MOTHER SAYS HELLO.' : ['OH! WRONG ADDRESS.', 'MY MOTHER IS CALLING.'][b.i % 2], 100, '#ffe0c8'); K.tone(700, 0.3, { type: 'triangle', vol: 0.08, slide: 1500 }); K.candles(4, b.x, b.y - 10); if (K.once('tooth')) soon(K, 200, 1, function (K) { K.say('ZOE', 'Did you see his face? I did not know that a barracuda HAS a face.', 3); }); return; }
        if (b.st === 'off') { b.vx += (b.f * 6.4 - b.vx) * 0.08; b.x += b.vx; b.y += Math.sin(b.t / 6) * 0.6; if (b.t % 4 === 0) K.bubble(b.x - b.f * 40, b.y, 1, -b.f * 0.6, 0); if (b.t > 220) b.st = 'gone'; return; }
        if (b.st === 'swim') { if (b.x < b.x0) b.f = 1; if (b.x > b.x1) b.f = -1; b.vx += (b.f * 0.9 - b.vx) * 0.05; b.x += b.vx; b.y += (b.hy + Math.sin(b.t / 40) * 8 - b.y) * 0.04; if (d < 176 && s.n >= 3 && b.t > 60 && K.q.in && !K.P.dead) { b.st = 'count'; b.t = 0; b.f = cx > b.x ? 1 : -1; } }
        else if (b.st === 'count') { b.f = cx > b.x ? 1 : -1; b.vx *= 0.9; b.x += b.vx; if (b.t % 24 === 1 && b.t < 90) { var k = b.t / 24 | 0; K.pop(b.x + b.f * 30 - 14, b.y - 20, ['ONE...', 'TWO...', 'THREE...', 'LUNCH!'][k], 26, k === 3 ? '#ff8a7a' : '#ffffff'); K.tone([180, 200, 226, 300][k], 0.12, { type: 'square', vol: 0.06 }); } if (b.t === 30 && !b.told) { b.told = true; hint(K, K.key('He only likes <b>small</b> fish. <b>KICK!</b>', 'He only likes <b>small</b> fish. <b>X!</b>'), 2400); } if (b.t > (K.tough.soft ? 150 : K.tough.more ? 88 : 104)) { b.st = 'dash'; b.t = 0; var l = Math.max(1, d); b.vx = (cx - b.x) / l * 5.2; b.vy = (cy - b.y) / l * 4.2; K.noise(0.3, { filter: 'bandpass', freq: 700, vol: 0.09 }); } if (d > 300) { b.st = 'swim'; b.t = 0; } }
        else if (b.st === 'dash') { b.x += b.vx; b.y = K.clamp(b.y + b.vy, -70, 216); if (b.t % 3 === 0) K.bubble(b.x - b.f * 44, b.y, 1, 0, 0); if (d < 44 && !b.bit) { b.bit = 1; var n = s.n; scatter(s, K, { x: b.x, y: b.y, cy: b.y }); K.haptic(24); K.tone(150, 0.2, { type: 'square', vol: 0.07, slide: 80 }); K.pop(b.x - 12, b.y - 24, 'SNAP!', 40, '#ff8a7a'); if (n > 3 && K.once('snap')) soon(K, 110, 1, function (K) { K.say('DR. NIA', 'He missed. He always misses. But now you have to find them again.', 2.8); }); K.q.vx += b.vx * 0.35; } if (b.t > 80) { b.st = 'home'; b.t = 0; b.bit = 0; } }
        else if (b.st === 'home') { b.vx += (K.clamp(((b.x0 + b.x1) / 2 - b.x) * 0.02, -2, 2) - b.vx) * 0.06; b.x += b.vx; b.f = b.vx > 0 ? 1 : -1; b.y += (b.hy - b.y) * 0.03; if (b.t > 300) { b.st = 'swim'; b.t = 0; } }
      });
    },
    mid: function (o, K) { o.list.forEach(function (b) { if (b.st === 'gone' || !K.seen(b.x, 70)) return; tooth(K, b.x, b.y, b.f, b.st === 'dash' ? 'bite' : b.st === 'off' ? 'oh' : 'grin', Math.floor(K.t / (b.st === 'dash' || b.st === 'off' ? 3 : 8)) % 2); if (b.st === 'count') K.pen.R('#ff8a7a', K.X(b.x) - 16, b.y - 18, Math.min(32, b.t / 104 * 32), 2); }); },
    again: function (o) { o.list.forEach(function (b) { if (b.st !== 'gone') { b.st = 'swim'; b.t = 0; b.bit = 0; b.x = (b.x0 + b.x1) / 2; b.y = b.hy; } }); },
    state: function (o) { return o.list.map(function (b) { return b.st; }); }
  });

  /* ---- THE HOLLOW in the first island. Fish that are not his swim up into the rock and out again: so it is no rock ---------------------------------------------- */
  SEA.toy('andros-secret', {
    build: function (d, base, K) { void K; var h = d.hollow, T = 16; return { x0: (base + h[0]) * T, y0: h[1] * T, x1: (base + h[2] + 1) * T, y1: (h[3] + 1) * T, c0: base + h[0], r0: h[1], a: 1, seen: false, dx: (base + d.door[0]) * T + 16, dy: d.door[1] * T }; },
    tick: function (o, K) { var x = K.cx(), y = K.cy(), inn = x > o.x0 - 2 && x < o.x1 + 2 && y > o.y0 && y < o.y1 + 2; o.a += ((inn ? 0 : 1) - o.a) * 0.12; if (inn && !o.seen) { o.seen = true; [659, 784, 1047].forEach(function (f, i) { K.tone(f, 0.3, { type: 'sine', vol: 0.05, at: i * 0.1 }); }); soon(K, 150, 3, function (K) { K.say('KINAN', 'The rock was only pretending.', 2); }); } },
    back: function (o, K) { if (K.seen((o.x0 + o.x1) / 2, 90)) { var P = K.pen; P.R('#2f5578', K.X(o.x0) - 2, o.y0 - 2, o.x1 - o.x0 + 4, o.y1 - o.y0 + 3); for (var i = 0; i < 12; i++) P.oval(i % 2 ? '#3a6488' : '#26476a', K.X(o.x0) + 8 + (i * 41) % 120, o.y0 + 8 + (i * 23) % 50, 9, 6); P.glow('#ffd98a', K.X(o.x0) + 24, o.y0 + 24, 50, 0.4); } },
    front: function (o, K) {
      if (o.a < 0.02 || !K.seen((o.x0 + o.x1) / 2, 90)) return; var g = K.ctx, w = o.x1 - o.x0, h = o.y1 - o.y0, im = K.pic('hollowveil', w + 16, h + 14, function (P) { for (var c = -1; c <= w / 16; c++) for (var r = -1; r <= h / 16; r++) { var low = c > 5 && c < 8, last = low ? 3 : 2, cut = r > last ? (low ? 0 : 5) : 16; if (!cut || (c < 0 || c > 7) && r > 2) continue; P.clip(Math.max(0, 8 + c * 16), Math.max(0, 8 + r * 16), 16, cut, function () { P.g.translate(8 + c * 16, 8 + r * 16); rock(P, o.c0 + c, o.r0 + r, { wet: true, u: false, d: low && r === 3, l: false, r: false }); }); } P.ln('#4a4a62', 108, 71, 113, 60, 2); P.ln('#4a4a62', 113, 60, 110, 51, 1); }); g.globalAlpha = o.a; g.drawImage(im, K.X(o.x0) - 8, o.y0 - 8); g.globalAlpha = 1;
    },
    mid: function (o, K) { if (!K.seen(o.dx, 60)) return; for (var i = 0; i < 4; i++) { var u = ((K.t + i * 22) % 230) / 230, up = u < 0.5, v = up ? u * 2 : 2 - u * 2, x = o.dx - 26 * (1 - v) * (up ? 1 : -1) + Math.sin(u * 20) * 2, y = o.dy + 18 - v * 44; K.ctx.drawImage(fishy(K, up ? -1.1 : 1.1, (K.t >> 3) + i & 1, 2, false), K.X(x) - 8, Math.round(y) - 8); } },
    state: function (o) { return { seen: o.seen }; }
  });

  /* ---- THE CLAM between the last corals: it is open as long as the garden is calm ---------------------------------------------------------------------------------- */
  SEA.toy('andros-clam', {
    build: function (d, base, K) { void K; return { x: (base + d.col) * 16 + 16, y: (d.row + 2) * 16, c: base + d.col, r: d.row, open: 1, shut: false, watch: d.watch.map(function (q) { return (base + q) * 16; }) }; },
    tick: function (o, K) {
      var c = find(K, 'andros-coral'), far = Math.abs(K.cx() - o.x) > 34 || K.cy() < o.y - 52, want = c && c.clean < 200 && K.cy() > 130 && K.cx() > o.watch[0] && K.cx() < o.watch[1]; if (want && !o.shut && far) { o.shut = true; gate(K, o.c, o.r, o.r + 1, true); gate(K, o.c + 1, o.r, o.r + 1, true); if (Math.abs(K.cx() - o.x) < 260) { K.tone(170, 0.12, { type: 'square', vol: 0.06, slide: 110 }); K.pop(o.x - 14, o.y - 40, 'CLAP!', 40, '#ffe0f4'); } }
      if (!want && o.shut) { o.shut = false; gate(K, o.c, o.r, o.r + 1, false); gate(K, o.c + 1, o.r, o.r + 1, false); } o.open += ((o.shut ? 0 : 1) - o.open) * (o.shut ? 0.4 : 0.06);
    },
    mid: function (o, K) {
      if (!K.seen(o.x, 40)) return; var P = K.pen, x = K.X(o.x), y = o.y, a = o.open, up = Math.round(a * 13), i; P.oval('#3a2a4a', x, y - 5, 21, 9); P.oval('#a878b8', x, y - 5, 20, 8); for (i = -3; i <= 3; i++) P.ln('#c89ad4', x + i * 2, y, x + i * 6, y - 9, 2);
      if (a > 0.1) { P.poly('#5a2a5a', [x + 17, y - 9, x + 20, y - 12 - up, x - 14, y - 13 - up * 1.2, x - 17, y - 9]); P.oval('#ff9ad0', x - 1, y - 10, 15, 4); for (i = 0; i < 7; i++) P.disc(['#6ae0f0', '#b8ff9a'][i % 2], x - 13 + i * 4, y - 12 + Math.sin(K.t / 20 + i), 1.6); P.glow('#fff0ff', x, y - 16, 24, 0.4 * a); }
      P.poly('#3a2a4a', [x + 21, y - 8, x + 18, y - 20 - up, x - 4, y - 20 - up * 1.4, x - 19, y - 13 - up * 1.3, x - 22, y - 8 - up]); P.poly('#c89ad4', [x + 19, y - 9 - up * 0.3, x + 16, y - 18 - up, x - 4, y - 18 - up * 1.4, x - 17, y - 12 - up * 1.3, x - 20, y - 9 - up]); for (i = 0; i < 4; i++) P.ln('#a878b8', x + 16 - i * 9, y - 17 - up * (1 + i * 0.1), x + 13 - i * 9, y - 10 - up * (0.5 + i * 0.16), 2);
    },
    state: function (o) { return { open: !o.shut }; }
  });

  /* ---- THE LONG GARDEN SLEEPS LATE. A coral that is awake already gives its colour to whoever swims close by, and the school carries it: a hundred little mirrors,
     all pink. Every sleeper they come close to wakes up in that colour; the KICK, the signal, wakes everybody around. A touch, and the colour is washed off.
     At the end of the roundabout sleeps THE GRANDMOTHER OF THE GARDEN, as big as a house. She wants pink, gold and blue, in any order; then she opens, and with
     her everything else; and the way to the blue edge goes right through the middle of her ------------------------------------------------------------------ */
  var NAMES = ['', 'PINK!', 'GOLD!', 'BLUE!'], WHERE = ['', '<b>pink</b>. Pink grows in the fast stream.', '<b>gold</b>. Gold grows on top, in the sun.', '<b>blue</b>. Blue grows down in the deep stream.'];
  var FIRST = /* ZOE says */ ['', 'PINK! All of them! Nobody tell Harold.', 'GOLD! All of them! You look expensive.', 'BLUE! All of them! Wait. Where did they go?'];
  var RINGS = [null, { a: 17, b: 56, tip: 92, len: 34, n: 9 }, { a: 22, b: 74, tip: 68, len: 44, n: 11 }, { a: 27, b: 92, tip: 42, len: 54, n: 13 }];   /* her petals: pink inside, then gold, then blue */
  function wake(o, K, c, ink, quiet) {
    c.old = coralNow(K, c, 1); c.asleep = false; c.c = ink; c.wk = 0; c.left = 0; if (quiet) return; o.woke++; o.chain = Math.min(o.chain + 1, 24); var f = [262, 330, 392, 440, 523, 659, 784, 880, 1047, 1319][o.chain % 10]; K.tone(f, 0.5, { type: 'sine', vol: 0.05 }); K.tone(f * 2, 0.3, { type: 'triangle', vol: 0.014, at: 0.04 }); K.sparks(c.x, c.cy, 7, [ink, '#ffffff', '#fff6c8']); K.haptic(6); if (o.woke % 6 === 0) K.candles(2, c.x, c.cy - c.h * 0.5 - 6);
    if (K.once('wake')) soon(K, 700, 3, function (K) { K.say('DR. NIA', 'This garden sleeps late. But your mirrors bring it colour! Close is good. Touching is not.', 3); });
  }
  function near(c, x, y, m) { var u = (x - c.x) / (c.rx + m), v = (y - c.cy) / (c.ry + m); return u * u + v * v < 1; }
  SEA.toy('andros-paint', {
    build: function (d, base, K) {
      var c = base + d.door[0], cells = [], k, r, cur = function (q, dx, dy) { return K.current(base + q[0], q[1], base + q[2], q[3], dx, dy); }; for (k = 0; k < 4; k++) for (r = d.door[1] + k; r <= d.door[2] - k; r++) { cells.push([c - k, r]); K.set(c - k, r, 1); } [1, 2, 3].forEach(function (h) { inked(K, h); });
      return { t: 0, x0: (base + d.zone[0]) * 16, x1: (base + d.zone[1] + 1) * 16, gx: c * 16 - 2, gy: (d.door[1] + d.door[2] + 1) * 8, cells: cells, back: cur(d.back, d.back[4], 0), mouth: cur(d.mouth, d.mouth[4], 0), lift: cur(d.lift, 0.2, d.lift[4]), rings: [1, 2, 3].map(function (h) { return { h: h, on: false, e: 0, t: 0 }; }), st: 'sleep', ut: 0, r: 0, woke: 0, chain: 0, dips: 0, flinches: 0, stay: 0, met: 0, wash: 0, fresh: 0 };
    },
    pre: function (o, K) {   /* the water in front of her: asleep, she is soft and lets nobody bump into her; awake, it leads to the middle of her */
      var q = K.q, cx = K.cx(), cy = K.cy(), dx = o.gx - cx, dy = cy - o.gy, open = o.st === 'up' && o.ut > 168; if (!q.in || K.P.dead || dx > 230 || dx < -10) return; if (o.st === 'up') K.push(open ? (dx < 60 && Math.abs(dy) > 44 ? -1 : 0.5) : dx < 128 ? -1.2 : 0, K.clamp(-dy / 26, -1.5, 1.5)); if (open) return;
      var hh = 6 + 88 * Math.pow(K.clamp((102 - dx) / 102, 0, 1), 0.75), side = K.input.down ? 1 : K.input.up ? -1 : dy > 0 ? 1 : -1; if (dx > 0 && dx < 108 && Math.abs(dy) < hh + 9) { q.vx = Math.max(-2.6, q.vx - 0.62); if (o.st !== 'up') q.vy = K.clamp(q.vy + side * 0.3, -3, 3); if (q.dash > 0) { q.dash = 0; q.cd = 20; } }
    },
    tick: function (o, K) {
      var s = find(K, 'andros-school'), cr = find(K, 'andros-coral'), q = K.q, cx = K.cx(), cy = K.cy(), here = cx > o.x0 && cx < o.x1 && q.in && !K.P.dead, soft = !!K.tough.soft, i, c; o.t++; if (!s || !cr) return; o.rings.forEach(function (e) { if (e.on) { e.t++; e.e = Math.min(1, e.e + 0.013); } });
      if (o.st === 'up') { up(o, K, s, cr); return; } if (cx < o.x0 - 40 || cx > o.x1 + 40) { s.sig = 0; return; }
      if (o.fresh > 0) o.fresh--; if (cr.n !== o.flinches) { o.flinches = cr.n; o.chain = 0; if (s.hue && !soft && here && !o.fresh) { if (--s.hold > 0) K.pop(cx - 36, cy - 46, 'HALF WASHED!', 60, '#dff6ff'); else { s.hue = 0; s.hueT = 0; o.wash++; K.pop(cx - 34, cy - 46, 'WASHED OFF!', 60, '#dff6ff'); } } }   /* (Easy: never. Medium: the second touch. Hard: the first; but a new colour holds for a second: she who gave it does not take it back) */
      if (s.hue && K.tough.more && --s.fade <= 0) { s.hue = 0; s.hueT = 0; K.pop(cx - 24, cy - 46, 'FADED!', 60, '#dff6ff'); }
      var boom = s.sig && here ? 1 : 0; s.sig = 0; if (boom && s.hue) o.boom = { x: cx, y: cy, r: 20, h: s.hue }; if (o.boom) { o.boom.r += 7; if (o.boom.r > 190) o.boom = null; }
      if (here) for (i = 0; i < cr.list.length; i++) {
        c = cr.list[i]; if (Math.abs(c.x - cx) > 230) continue; if (c.queen) { if (cr.cool || !near(c, cx, cy, c.reach) || s.hue === c.queen && (!K.tough.more || s.fade > 1300)) continue; if (soft && s.hue && !o.rings[s.hue - 1].on && o.dips > 1) continue; dip(o, K, s, c); continue; }   /* (Easy: a colour she still wants is not painted over) */
        if (!s.hue || !c.asleep && HUE[s.hue].s.indexOf(c.c) >= 0) continue; if (near(c, cx, cy, 32) && !cr.cool || o.boom && Math.hypot(c.x - o.boom.x, c.cy - o.boom.y) < o.boom.r) wake(o, K, c, HUE[s.hue].s[c.i % 3], !c.asleep);
      }
      /* the grandmother */
      var dx = o.gx - cx, dy = cy - o.gy;
      var by = here && dx < 250; if (by && !o.met) { o.met = 1; soon(K, 500, 4, function (K) { if (o.st === 'sleep') K.say('DR. NIA', 'That is the grandmother of the garden. She only gets up for pink, gold and blue.', 3.2); }); }
      if (by && s.hue && !o.rings[s.hue - 1].on && dx < 200 && dy > -152 && dy < 124) { ring(o, K, s); return; }
      if (by && dx < 210) { if (++o.stay === 150 || o.stay % 900 === 0) { var w = o.rings.filter(function (e) { return !e.on; }).pop(); if (w) hint(K, 'She still wants ' + WHERE[w.h], 3400); } } else if (dx > 500) o.stay = Math.min(o.stay, 100);
    },
    mid: function (o, K) {
      var P = K.pen, cr = find(K, 'andros-coral'), g = K.ctx, i, c; if (o.x1 < K.camX - 60 || o.x0 > K.camX + K.W + 60) return;
      if (cr) for (i = 0; i < cr.list.length; i++) { c = cr.list[i]; if (!K.seen(c.x, 60)) continue; if (c.queen) { var H = HUE[c.queen]; if (!K.lite) P.glow(H.c, K.X(c.x), c.cy, 52 + Math.sin(K.t / 30 + c.i) * 5, 0.42); for (var k = 0; k < 7; k++) { var a = K.t / 44 + k * 0.9 + c.i, R = 0.86 + 0.2 * Math.sin(K.t / 23 + k * 2); P.R(k % 3 ? H.c : '#ffffff', K.X(c.x) + Math.cos(a) * (c.rx + 20) * R, c.cy + Math.sin(a * 1.0) * (c.ry + 16) * R, 2, 2); } } else if (c.asleep && c.i % 3 === 0 && !K.lite) { var u = (K.t + c.i * 37) % 240; if (u < 90) { g.globalAlpha = Math.sin(u / 90 * 3.14) * 0.9; P.text('Z', K.X(c.x) + 6 + Math.sin(u / 12) * 3, (c.up ? c.y + 4 : c.y - c.h) - u * 0.22, '#ffffff', 1); g.globalAlpha = 1; } } }
      if (o.boom) band(K, o.boom.x, o.boom.y, o.boom.r, [HUE[o.boom.h].c, '#ffffff'], 1 - o.boom.r / 200); flower(o, K, false); if (o.st === 'up' && o.r > 10 && o.r < 1500) band(K, o.gx - 20, o.gy, o.r, ['#ff5f86', '#ffc93a', '#7fd05a', '#36cfe0', '#5a78ff'], 0.75);
    },
    front: function (o, K) { if (o.x1 < K.camX - 60 || o.x0 > K.camX + K.W + 60) return; flower(o, K, true); if (o.st === 'up') light(o, K); },
    again: function (o, K) { var s = find(K, 'andros-school'); if (s && o.st !== 'up') { s.hue = 0; s.hueT = 0; } o.boom = null; },
    state: function (o) { return { st: o.st, rings: o.rings.map(function (e) { return e.on; }), woke: o.woke, dips: o.dips, wash: o.wash }; }
  });
  function dip(o, K, s, c) {
    s.hue = c.queen; s.hueT = 0; s.fade = 1560; s.hold = K.tough.more ? 1 : 2; o.fresh = 60; o.dips++; [0, 4, 7, 12].forEach(function (n, i) { K.tone([0, 523, 587, 440][c.queen] * Math.pow(2, n / 12), 0.35, { type: 'sine', vol: 0.05, at: i * 0.06 }); }); K.haptic(14); K.sparks(c.x, c.cy, 14, [HUE[c.queen].c, '#ffffff']); K.pop(K.cx() - 14, K.cy() - 40, NAMES[c.queen], 56, HUE[c.queen].s[0]); if (K.once('dip')) soon(K, 240, 2, function (K) { K.say('ZOE', FIRST[c.queen], 2.6); });
  }
  function ring(o, K, s) {
    var e = o.rings[s.hue - 1], n; e.on = true; e.t = 0; o.stay = 0; n = o.rings.filter(function (q) { return q.on; }).length; [196, 294, 392, 494, 587].forEach(function (f, i) { K.tone(f * [1, 1.122, 1.335][n - 1], 1.1, { type: 'triangle', vol: 0.05, at: i * 0.1 }); }); K.tone(82, 1.4, { type: 'sine', vol: 0.11, slide: 64 }); K.haptic(30); K.candles(5, K.cx(), K.cy() - 30);
    for (var i = 0; i < 26; i++) K.part(K.cx() + (i % 7 - 3) * 6, K.cy() + (i % 5 - 2) * 6, { vx: 2 + i % 4, vy: (o.gy - K.cy()) / 60 + (i % 5 - 2) * 0.5, life: 40, size: 2, color: i % 4 ? HUE[s.hue].c : '#ffffff' });
    K.pop(o.gx - 112, o.gy - 50, ['HM? WHO IS IT?', 'FIVE MORE MINUTES.', 'YAAAAAWN.'][n - 1], 130, '#ffe6fa'); if (n === 1) soon(K, 500, 4, function (K) { if (o.st === 'sleep' && o.rings.filter(function (q) { return q.on; }).length === 1) K.say('ZOE', 'One colour! Now down, the deep stream runs BACK. Go round, and bring her the others.', 3.2); }); if (n < 3) { if (n === 2) hint(K, K.key('Go <b>▼</b>: the deep stream takes you back.', 'Go <b>↓</b>: the deep stream takes you back.'), 3200); return; }
    o.st = 'up'; o.ut = 0; o.r = 0; s.mix = true; s.hueT = 0; s.hue = 0;
  }
  function up(o, K, s, cr) {   /* she gets up, and everybody else with her */
    var t = ++o.ut, k = 0, i, c, f; if (t === 1) { o.back.dx = 1.7; o.mouth.dx = 0; o.mouth.dy = -1.1; o.lift.dx = 1.1; o.lift.dy = 0; } if (t === 34) K.tone(98, 2.6, { type: 'sine', vol: 0.12, slide: 196 }); if (t > 20 && t < 130 && t % 7 === 0) K.bubble(o.gx - 40 - t % 50, o.gy + (t * 13) % 60 - 30, t % 3 ? 2 : 3, -0.8, -0.3);
    if (t === 168) o.cells.forEach(function (q) { K.set(q[0], q[1], 0); }); if (t === 64) { K.noise(1.2, { filter: 'lowpass', freq: 900, vol: 0.09 }); K.haptic(50); for (i = 0; i < 6; i++) [262, 330, 392, 523, 659, 784].forEach(function (h, n) { if (n <= i) K.tone(h, 0.7, { type: n % 2 ? 'sine' : 'triangle', vol: 0.03, at: i * 0.16 + n * 0.02 }); }); s.fish.forEach(function (e) { if (e.st === 0 && e.hx > o.x0 - 300) { if (Math.abs(e.x - K.cx()) > 420) { e.x = K.camX - 14 - (e.i % 9) * 12; e.y = 20 + (e.i * 37) % 150; } e.st = 3; e.left = 6 + k++ * 2; } }); soon(K, 400, 5, function (K) { K.say('DR. NIA', 'Nineteen years, and I have never seen her awake. Good morning, Grandmother!', 3); }); }
    if (t === 90) soon(K, 420, 2, function (K) { K.say('KINAN', 'She gets up like my mom.', 2); }); if (t > 64 && o.r < 1500) { o.r += 6.5; for (i = 0; i < cr.list.length; i++) { c = cr.list[i]; if (c.asleep && Math.hypot(c.x - o.gx, c.cy - o.gy) < o.r) { wake(o, K, c, c.own, true); if (Math.abs(c.x - K.cx()) < 300) { f = [523, 587, 659, 784, 880][c.i % 5]; K.tone(f, 0.6, { type: 'sine', vol: 0.035 }); K.sparks(c.x, c.cy, 5, [c.own, '#ffffff']); } } } }
  }
  function band(K, x, y, r, cols, a) { var g = K.ctx; g.save(); g.lineWidth = 5; cols.forEach(function (c, i) { var R = r - i * 6; if (R < 4) return; g.globalAlpha = Math.max(0, a) * (0.6 - i * 0.06); g.strokeStyle = c; g.beginPath(); g.arc(K.X(x), y, R, 0, 6.3); g.stroke(); }); g.restore(); }
  /* she grows round the way through her rock like a trumpet that looks at whoever comes: asleep, all her petals lie together in one long bud; awake, they are a wheel */
  function flower(o, K, front) {
    if (!K.seen(o.gx, 190)) return; var P = K.pen, x = K.X(o.gx), y = o.gy, all = o.st === 'up', sl = Math.sin(K.t / 60) * 2; if (!front) {
      P.oval('#4a4078', x + 9, y, 33, 104); P.oval('#6f62a8', x + 7, y, 31, 101); P.oval('#8b7cc4', x + 4, y, 27, 95); var w = Math.min(1, o.rings[0].e * 1.4); if (w > 0) { P.oval('#2a2050', x + 2, y, 17, 57 * w); P.oval('#4a3a80', x + 2, y, 15, 54 * w); if (all) { var hot = Math.min(1, o.ut / 90); P.oval(P.fade('#f08a5a', hot), x + 2, y, 15, 54); P.oval(P.fade('#ffc05a', hot), x + 3, y, 12, 44); P.oval(P.fade('#ffe08a', hot), x + 4, y, 9, 33); P.oval(P.fade('#fff4c8', hot), x + 5, y, 6, 21); if (!K.lite) P.glow('#ffe6a8', x, y, 110, 0.4 * hot); } }
    }
    var draw = function (h) { var e = o.rings[h - 1], N = RINGS[h].n * (K.lite ? 0.7 : 1) | 0, a = ease(e.e); if (front && a < 0.5) return; for (var k = 0; k < N; k++) { var th = (k + 0.5) / N * 6.2832 + h * 0.3, near = Math.cos(th) > 0.12; if (a >= 0.5 && near !== front) continue; if (front && h === 1 && Math.abs(Math.sin(th)) < 0.4) continue; petal(P, K, o, h, th, a, x, y, sl); } };
    var on = [], off = [], i; for (i = 3; i > 0; i--) (o.rings[i - 1].e > 0 ? on : off).push(i); on.forEach(draw); off.reverse().forEach(draw);
    if (!front && !all) {   /* what she dreams of: the colours that are still missing */
      var X = x - 104, Y = y - 74 + Math.sin(K.t / 40) * 2, W = off.length * 9 + 7; P.oval('#ffffff', x - 90, y - 34, 2, 2); P.oval('#ffffff', x - 94, y - 45, 3, 3); P.oval('#ffffff', X, Y, W + 1, 14); P.oval('#fff6fd', X, Y, W, 13); P.oval('#ffffff', X - W * 0.5, Y - 7, W * 0.4, 7); P.oval('#ffffff', X + W * 0.4, Y - 8, W * 0.4, 7); P.oval('#ffffff', X, Y + 7, W * 0.6, 7); [1, 2, 3].filter(function (h) { return !o.rings[h - 1].on; }).forEach(function (h, i) { fishAt(K, 0, (K.t >> 3) + i & 1, 1, h, Math.round(X - W + 9 + i * 18) - 9 + 2, Math.round(Y - 8 + Math.sin(K.t / 14 + i * 2) * 2)); });
    }
    if (!front && all && o.ut > 60) for (i = 0; i < 9; i++) { var b = Math.min(1, (o.ut - 60) / 60), an = -1.3 + i * 0.325, l = (34 + i % 3 * 9) * b, X = x - 4 - Math.cos(an) * l, Y = y + Math.sin(an) * 46 + Math.sin(K.t / 24 + i) * 4; P.ln('#e8a020', x + 4, y + Math.sin(an) * 40, X, Y, 1); P.disc('#fff6c8', X, Y, 3); P.disc('#ffc93a', X, Y, 2); }
  }
  function ease(e) { var q = e - 1; return e <= 0 ? 0 : 1 + 2.4 * q * q * q + 1.4 * q * q; }
  function petal(P, K, o, h, th, a, x, y, sl) {
    var R = RINGS[h], c = Math.cos(th), s = Math.sin(th), rx = x + R.a * c, ry = y + R.b * s, sw = Math.sin(K.t / 34 + th * 2 + h) * (1 + a * 3), cx = x - R.tip - sl * (4 - h) * 0.4, cy = y + s * 7, ox = x + c * (R.a + R.len * 0.62) - 12, oy = y + s * (R.b + R.len) + sw, tx = cx + (ox - cx) * a, ty = cy + (oy - cy) * a, mx = rx + (tx - rx) * 0.5 - 6 * (1 - a) - 12 * a, my = ry + (ty - ry) * 0.42 + s * 15 * (1 - a), l = Math.hypot(tx - rx, ty - ry) || 1, nx = -(ty - ry) / l, ny = (tx - rx) / l, w = Math.sqrt(R.a * R.a * s * s + R.b * R.b * c * c) * 3.6 / R.n + 4 + a * 3, v = w * (0.9 + a * 0.25), lit = -s * 0.14 + (c < 0 ? 0 : -0.06), full = Math.min(1, a * 2.4), C = P.lit(P.mix('#cfc6e6', HUE[h].c, 0.16 + full * 0.84), lit), D = P.lit(C, -0.5);
    var pts = function (k, e) { var L = [], Q = [], n = 9, i, t, u, px, py, W; for (i = 0; i <= n; i++) { t = i / n; u = 1 - t; px = u * u * rx + 2 * u * t * mx + t * t * tx; py = u * u * ry + 2 * u * t * my + t * t * ty; W = v * k * (0.62 + Math.sin(Math.pow(t, 0.85) * 3.05) * 0.5) * (t > 0.8 ? Math.sqrt(Math.max(0, 1 - Math.pow((t - 0.8) / 0.2, 2))) * 0.94 + 0.06 : 1); if (i === n) { px += (tx - rx) / l * e; py += (ty - ry) / l * e; } L.push(px - nx * W, py - ny * W); Q.unshift(px + nx * W, py + ny * W); } for (i = 0; i < Q.length; i += 2) L.push(Q[i], Q[i + 1]); return L; };
    var bx = 0.25 * rx + 0.5 * mx + 0.25 * tx, by = 0.25 * ry + 0.5 * my + 0.25 * ty; P.poly(D, pts(0.72, 2)); P.poly(P.lit(C, -0.13), pts(0.6, 1)); P.poly(C, pts(0.42, -1)); if (K.lite) return; P.ln(P.lit(C, 0.3), rx, ry, bx, by, 1); P.ln(P.lit(C, 0.3), bx, by, tx, ty, 1); P.ln(P.lit(C, 0.16), bx, by, bx + (tx - bx) * 0.7 + nx * v * 0.3, by + (ty - by) * 0.7 + ny * v * 0.3, 1); P.ln(P.lit(C, 0.16), bx, by, bx + (tx - bx) * 0.7 - nx * v * 0.3, by + (ty - by) * 0.7 - ny * v * 0.3, 1); P.disc(full > 0.5 ? P.lit(HUE[h].c, 0.55) : HUE[h].c, tx, ty, full > 0.5 ? 1.6 : 2.4);
  }
  function light(o, K) {   /* what comes out of her: warm light, and little sparks of all the colours, that the current takes along */
    var g = K.ctx, x = K.X(o.gx), P = K.pen, a = Math.min(1, Math.max(0, (o.ut - 50) / 60)) * (o.ut > 900 ? 0.6 : 1), i; if (a <= 0) return; if (!K.lite && K.seen(o.gx, 400)) { g.save(); g.globalCompositeOperation = 'lighter'; for (i = 0; i < 9; i++) { var t = 3.14 + (i - 4) * 0.27 + Math.sin(o.ut / 90 + i) * 0.08, l = 330, w = 0.05 + (i % 3) * 0.02, q = g.createRadialGradient(x, o.gy, 20, x, o.gy, l); q.addColorStop(0, 'rgba(255,240,196,' + (0.3 * a).toFixed(3) + ')'); q.addColorStop(1, 'rgba(255,220,240,0)'); g.fillStyle = q; g.beginPath(); g.moveTo(x, o.gy); g.lineTo(x + Math.cos(t - w) * l, o.gy + Math.sin(t - w) * l); g.lineTo(x + Math.cos(t + w) * l, o.gy + Math.sin(t + w) * l); g.fill(); } g.restore(); }
    for (i = 0; i < (K.lite ? 14 : 46); i++) { var u = (o.ut * (0.6 + i % 5 * 0.16) + i * 97) % 700, X = o.gx - 420 + u + Math.sin(o.ut / 40 + i) * 10, Y = -70 + (i * 61) % 280 + Math.sin(o.ut / 28 + i * 2) * 8; if (o.ut < 60 + i * 2 || Y < -88 || !K.seen(X, 6)) continue; P.R(['#ff8fb0', '#ffd86a', '#9ab4ff', '#ffffff', '#a8f0c0'][i % 5], K.X(X), Y, 2, 2); }
  }

  /* ---- THE SILVER BALL: at the end of the garden all of them close round him, hundreds, and the current carries them out over the blue edge. Then they open ---- */
  SEA.toy('andros-ball', {
    build: function (d, base, K) { void K; return { x0: (base + d.from) * 16, st: 'wait', t: 0, n: 0, r: 0, x: 0, y: 0, e: [(base + d.edge[0]) * 16, (base + d.edge[1] + 1) * 16], off: null, flash: 0 }; },
    tick: function (o, K) {
      var s = find(K, 'andros-school'), q = K.q; if (!s) return; o.t++; if (o.st === 'wait') { if (K.cx() > o.x0 && q.in && !K.P.dead) { o.st = 'close'; o.t = 0; o.n = s.n; o.mix = s.mix; s.mode = 'ball'; s.shape = null; s.st = 0; s.shine = 0; o.r = 210; o.x = K.cx(); o.y = K.cy(); soon(K, 200, 2, function (K) { K.say('KINAN', 'Whoa. Everybody, all at once.', 2.2); }); [262, 330, 392, 494, 587, 784, 988].forEach(function (f, i) { K.tone(f, 1.6, { type: 'sine', vol: 0.04, at: i * 0.16 }); }); } return; }
      if (o.st === 'close') { o.x += (K.cx() - o.x) * 0.3; o.y += (K.cy() - o.y) * 0.3; o.r += (62 - o.r) * 0.045; q.breath = 1; q.vx = K.clamp(q.vx, -0.8, 1); q.vy = K.clamp(q.vy, -1, 1); if (o.t % 50 === 0 && o.t < 290) K.noise(0.6, { filter: 'bandpass', freq: 2600, vol: 0.03 }); if (o.t > 330) { o.st = 'open'; o.t = 0; s.mode = null; var g = s.fish[0]; s.fish.forEach(function (f) { if (!f.gold) f.st = 4; }); g.st = 1; g.x = o.x + 10; g.y = o.y; s.n = 1; s.tag = 0; K.snd.breach && K.snd.breach(); [784, 988, 1175, 1568].forEach(function (f, i) { K.tone(f, 0.8, { type: 'sine', vol: 0.05, at: i * 0.1 }); }); K.candles(Math.max(5, Math.round(o.n / 4)), o.x, o.y - 40); } }
      if (o.st === 'open') { if (o.t === 110) soon(K, 300, 2, function (K) { K.say('DR. NIA', 'A whole sea full of fish. And one boy. I wrote it down.', 3); }); if (o.t === 330) soon(K, 300, 2, function (K) { K.say('ZOE', 'One of them stayed.', 2.4); }); if (o.t > 900) o.st = 'done'; }
    },
    ball: function (o, K, front) {
      var g = K.ctx, N = K.lite ? 90 : 190, x0 = K.X(o.x), a = o.st === 'open' ? Math.min(1, o.t / 170) : 0, spin = o.t / 36, W = o.st === 'open' ? 1 : Math.min(1, o.t / 50); if (a >= 1) return;
      for (var i = 0; i < N; i++) { var v = 1 - 2 * (i + 0.5) / N, ring = Math.sqrt(1 - v * v), th = i * 2.39996 + spin * (1 + Math.sin(i * 1.7) * 0.24), z = Math.sin(th) * ring; if ((z > 0) !== front) continue; var wob = 1 + Math.sin(o.t / 21 + i * 0.7) * 0.05, R = o.r * wob, x = x0 + Math.cos(th) * ring * R * 1.18, y = o.y + v * R * 0.92, an = Math.atan2(Math.cos(i) * 0.3, -Math.sin(th)); if (a) { var d = a * a * (300 + (K.hash(i, 2) % 100) * 4); x += d * (0.9 + Math.cos(th) * 0.5); y += d * 0.34 * (1 + v) + Math.sin(i + o.t / 9) * 6 * a; an = 0.35; } if (x < -14 || x > K.W + 14) continue; var br = z > 0.35 ? (Math.sin(th * 3 + o.t / 11 + v * 4) > 0.5 ? 2 : 1) : z > -0.2 ? 1 : 0; g.globalAlpha = W * (front && !a && Math.hypot((x - x0) / 1.2, y - o.y) < 26 ? 0.4 : 1); fishAt(K, an, (K.t >> 2) + i & 1, br, o.mix ? i % 4 : 0, Math.round(x) - 8, Math.round(y) - 8); } g.globalAlpha = 1;
    },
    mid: function (o, K) { if (o.st === 'wait' || o.st === 'done') return; if (!K.lite) K.pen.glow('#dffcff', K.X(o.x), o.y, 120, (o.st === 'open' ? Math.max(0, 1 - o.t / 60) : Math.min(1, o.t / 120)) * 0.35); BALL(o, K, false); },
    front: function (o, K) { if (o.st !== 'wait' && o.st !== 'done') BALL(o, K, true); },
    again: function (o, K) { if (o.st === 'close') { o.st = 'wait'; var s = find(K, 'andros-school'); if (s) s.mode = null; } },
    state: function (o) { return { st: o.st, n: o.n }; }
  });
  function BALL(o, K, front) { var t = K.S.toys; for (var i = 0; i < t.length; i++) if (t[i].name === 'andros-ball') { t[i].K.ball(o, K, front); return; } }

  /* ---- TWO BEACH CRABS who keep their distance, and one with a pencil. (Dr. Nia is looking for it) ---- */
  SEA.toy('andros-crabs', {
    build: function (d, base, K) { void K; return { list: d.list.map(function (q, i) { return { i: i, x: (base + q[0]) * 16, y: q[1] * 16, x0: (base + q[2]) * 16, x1: (base + q[3]) * 16, pen: !!q[4], v: 0, dig: 0 }; }) }; },
    tick: function (o, K) { o.list.forEach(function (c) { var dx = c.x - K.cx(), a = Math.abs(dx); if (a > 420) return; if (c.dig > 0) { if (a > 60 || c.dig > 24) c.dig--; return; } var to = a < 62 ? (dx > 0 ? 1.5 : -1.5) : (K.t + c.i * 60) % 260 < 90 ? ((K.t / 260 + c.i | 0) % 2 ? 0.5 : -0.5) : 0; if ((c.x < c.x0 && to < 0) || (c.x > c.x1 && to > 0)) { if (a < 40) { c.dig = 140; K.pop(c.x - 12, c.y - 20, 'HE DUG IN!', 34, '#ffd9a0'); for (var i = 0; i < 7; i++) K.part(c.x + i - 3, c.y - 2, { vx: (i - 3) * 0.4, vy: -1.2, life: 18, size: 2, color: '#ecd096' }); } to = 0; } c.v += (to - c.v) * 0.2; c.x += c.v; }); },
    mid: function (o, K) { o.list.forEach(function (c) { if (!K.seen(c.x, 20)) return; var P = K.pen, x = K.X(c.x); if (c.dig > 0) { P.R('#cfa566', x - 6, c.y - 2, 12, 2); if (c.dig % 70 < 30) { P.R('#1b1220', x - 3, c.y - 5, 2, 3); P.R('#1b1220', x + 2, c.y - 5, 2, 3); } if (c.pen) P.ln('#ffd24a', x + 5, c.y - 1, x + 8, c.y - 12, 2); return; } K.crab(c.x, c.y, Math.abs(c.v) > 0.2); if (c.pen) { var s = Math.sin(K.t / 12); P.ln('#1b1220', x + 7, c.y - 9, x + 15 + s, c.y - 21, 4); P.ln('#ffd24a', x + 7, c.y - 9, x + 14 + s, c.y - 20, 2); P.R('#ff8aa0', x + 6, c.y - 9, 3, 3); P.R('#4a3420', x + 14 + s, c.y - 22, 2, 2); } }); },
    state: function (o) { return o.list.map(function (c) { return Math.round(c.x / 16); }); }
  });

  /* ---- UNDER IT ALL: what lies in the sand (an upright phone sees that far), and the blue edge, where the reef falls away and three eagle rays go by -------------- */
  function eagle(K, X, y, k, t, a) { var g = K.ctx, P = K.pen, x = K.X(X), w = Math.sin(t / 24), f = function (u) { return x + u * k; }, h = function (v) { return y + v * k; }; g.save(); g.globalAlpha = a; P.ln('#0c2c54', f(-14), h(2), f(-62), h(6 + Math.sin(t / 30) * 5), 1); P.poly('#123c68', [f(16), h(-2), f(4), h(-6), f(-12), h(-26 * w - 6), f(-18), h(-24 * w - 4), f(-12), h(3)]); P.poly('#1c4f80', [f(24), h(0), f(14), h(-7), f(-6), h(-8), f(-18), h(1), f(-6), h(7), f(14), h(6)]); P.poly('#24608f', [f(16), h(2), f(4), h(4), f(-14), h(30 * w + 10), f(-20), h(28 * w + 8), f(-12), h(2)]); P.R('#1c4f80', f(22), h(-3), 8 * k, 4 * k); for (var i = 0; i < 12; i++) P.R('#dff6ff', f(-10 + (i * 7) % 20), h(-4 + (i * 5) % 9), 1.6 * k, 1.6 * k); for (i = 0; i < 4; i++) P.R('#dff6ff', f(-6 - i * 3), h((9 + i * 5) * w * 1.0 + 4), 1.6 * k, 1.6 * k); g.restore(); }
  SEA.toy('andros-deep', {
    build: function (d, base, K) { void K; return { x0: (base + d.edge[0]) * 16, x1: (base + d.edge[1] + 1) * 16, t: 0, rays: 0 }; },
    tick: function (o, K) { o.t++; if (K.cx() > o.x0 - 60 && K.cx() < o.x1 + 400) o.rays++; },
    back: function (o, K) {
      var a = K.X(o.x0), b = K.X(o.x1), g = K.ctx; if (b < -200 || a > K.W + 200) return; var im = K.pic('abyss', 900, 330, function (P, w, h) { var c = P.g, q = c.createLinearGradient(0, 0, 0, h); q.addColorStop(0, 'rgba(9,52,112,0)'); q.addColorStop(0.5, 'rgba(8,40,96,.72)'); q.addColorStop(1, 'rgba(5,24,68,1)'); c.fillStyle = q; c.fillRect(0, 0, w, h); c.globalCompositeOperation = 'destination-in'; q = c.createLinearGradient(0, 0, w, 0); q.addColorStop(0, 'rgba(0,0,0,0)'); q.addColorStop(0.17, 'rgba(0,0,0,1)'); q.addColorStop(0.83, 'rgba(0,0,0,1)'); q.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = q; c.fillRect(0, 0, w, h); }); g.drawImage(im, a - 130, -40); if (!o.rays) return; [[0, 128, 1, 0.55], [-90, 176, 1.3, 0.7], [-34, 206, 0.8, 0.45]].forEach(function (r, i) { var X = o.x0 - 60 + r[0] + o.rays * (0.95 + i * 0.12); if (X < o.x1 + 240) eagle(K, X, r[1] + Math.sin(o.t / 60 + i) * 10 - o.rays * 0.04, r[2], o.t + i * 40, r[3]); });
    },
    mid: function (o, K) {
      soonCellar(K); var y1 = K.camY + K.H + 2; if (y1 < 241) return; var g = K.ctx, P = K.pen, c0 = Math.floor(K.camX / 64) - 1, c1 = Math.ceil((K.camX + K.W) / 64), n = Math.ceil((y1 - 240) / 52), a = K.X(o.x0), b = K.X(o.x1);
      for (var c = Math.floor(K.camX / 128); c <= (K.camX + K.W) / 128; c++) { var l = 0, w = 128, X0 = c * 128; if (X0 < o.x0 && X0 + 128 > o.x0) w = o.x0 - X0; if (X0 < o.x1 && X0 + 128 > o.x1) { l = o.x1 - X0; w = 128 - l; } if (X0 + 128 <= o.x0 || X0 >= o.x1 || w < 128) g.drawImage(cellar(K, c), l, 0, w, 420, Math.round(X0 + l - K.camX), 240, w, 420); }
      for (var r = 0; r < n; r++) for (c = c0; c <= c1; c++) { var h = K.hash(c, r + 60), X = c * 64 + h % 40, k = (h >> 6) % 9; if (X > o.x0 - 70 && X < o.x1 + 20) continue; if (k < 6) g.drawImage(buried(K, k), K.X(X), 268 + r * 52 + (h >> 10) % 22); }
      if (b < 0 || a > K.W) return; var q = g.createLinearGradient(0, 238, 0, 430); q.addColorStop(0, 'rgb(6,27,74)'); q.addColorStop(1, 'rgb(3,10,34)'); g.fillStyle = q; g.fillRect(a, 238, b - a, y1 - 238); for (r = 238; r < y1; r += 4) { var u = vn(r / 17, 4) * 22, v = vn(r / 15, 9) * 26; P.R('#0a2a5a', a, r, u, 4); P.R('#174276', a, r, u * 0.55, 4); P.R('#0a2a5a', b - v, r, v, 4); P.R('#174276', b - v * 0.5, r, v * 0.5, 4); }
    },
    state: function (o) { return { rays: o.rays }; }
  });
  var CELLAR = {};
  function cellar(K, c, ahead) {
    return SEA.part(CELLAR, c, 128, 420, 16, function (P, i) { for (var x = i * 8; x < i * 8 + 8; x += 2) { var X = c * 128 + x, n = vn(X / 9, 77) * 40, e = bed(X), C, rocky = X + n > 187 * 16 && X - n < 270 * 16; for (var y = 0; y < 420; y += 2) { var Y = 240 + y, k; C = X + n * 0.5 > 22 * 16 - Y * 1.05 && X - n * 0.5 < 527 * 16 + Y * 1.05 ? WET : DRY; k = rocky ? C[Math.max(0, Math.min(4, Math.floor((vn(X / 27, Y / 13) * 0.62 + vn(X / 8 + 9, Y / 6) * 0.38) * 5.6 - 0.3)))] : stone(X, Y, Y - e, C); if (k) P.R(k, x, y, 2, 2); } } }, function (P) { var g = P.g, q = g.createLinearGradient(0, 0, 0, 420); q.addColorStop(0, 'rgba(18,34,66,0)'); q.addColorStop(1, 'rgba(14,26,56,.62)'); g.globalCompositeOperation = 'source-atop'; g.fillStyle = q; g.fillRect(0, 0, 128, 420); }, !ahead).c; }
  /* the ground that comes next, one strip a picture */
  function soonCellar(K) { for (var c = Math.floor(K.camX / 128), z = Math.ceil(K.W / 128) + 2, i = 0; i < z + 3; i++) { var n = c + (i < z ? i : z - i - 1), e = CELLAR[n]; if (!e || e.i < e.n) { cellar(K, n, true); return; } } }
  function buried(K, k) {   /* shells and stones from long ago */
    return K.pic('buried' + k, 30, 26, function (P) {
      var C = 'rgba(120,96,64,.42)', L = 'rgba(255,250,236,.55)', i, a; if (k === 0) { for (i = 0; i < 60; i++) { a = i / 6; P.R(i % 4 ? C : L, 14 + Math.cos(a) * i * 0.19, 13 + Math.sin(a) * i * 0.19, 2, 2); } } else if (k === 1) { for (i = -3; i <= 3; i++) P.ln(C, 14, 22, 14 + i * 4, 8 - 3 + Math.abs(i) * 2, 1); P.ln(L, 2, 11, 14, 3, 1); P.ln(L, 14, 3, 26, 11, 1); P.R(C, 11, 21, 7, 3); }
      else if (k === 2) { for (i = 0; i < 5; i++) { a = i * 1.2566 - 1.57; P.ln(C, 14, 13, 14 + Math.cos(a) * 11, 13 + Math.sin(a) * 11, 3); P.R(L, 14 + Math.cos(a) * 6, 13 + Math.sin(a) * 6, 1, 1); } } else if (k === 3) { P.oval(C, 14, 13, 11, 5); P.oval(L, 12, 11, 6, 2); } else if (k === 4) { P.ln(C, 3, 18, 25, 8, 2); for (i = 0; i < 6; i++) P.ln(C, 7 + i * 3.4, 16 - i * 1.6, 5 + i * 3.4, 10 - i * 1.4, 1), P.ln(C, 7 + i * 3.4, 17 - i * 1.6, 10 + i * 3.4, 21 - i * 1.4, 1); P.poly(C, [24, 9, 29, 3, 29, 11]); P.disc(C, 4, 17, 4); P.R(L, 3, 16, 2, 2); } else { P.oval(C, 9, 16, 6, 4); P.oval(C, 20, 11, 5, 3); P.oval(L, 8, 14, 3, 1); P.oval(L, 19, 10, 3, 1); } });
  }
})();
