/* ============================================================
   LEVEL 2-7 · THE COMPUTER LAB  (World 2 · School · trail stop 8)
   Story bible (World 2 table): "Glitchy's pixels leak out of the
   screens. Secret exit through a monitor." Glitchy is hiding in the
   school computers, and his pixels are spilling out as blocks.
   Idea (ONE): PIXEL BRICKS. Glitchy's pixels are bricks that break when
     Kinan bumps them with his head: break a hole, jump up through it,
     and run along the top. The twist: a pixel brick you need to stand on
     breaks too if you bonk it from below.
   Signature set-piece: THE DATA BRIDGE (S4): a long pixel-brick bridge
     high over two 4-pits. Break in from the desk under its left end and
     run the safe top road, or take the floor road past the roomba.
   Acts (72 cols each): teach 0-131 (break a hole in a pixel row and jump
     through, desks with monitors, a cable RIDGE, the pixel ladder) ·
     twist 132-203 (the data bridge over 4/4 pits, THE BIG MONITOR) ·
     test 204-303 (5/4 pits, a pixel canopy, the server room, a 5-pit,
     then the logout door).
   Secrets: visible = THE PIXEL LADDER (S3): hop up its steps from the
     SIDE to the shelf at the top (heart + candles, 127,2); jump from right
     under a pixel step and it breaks · hidden = THE BIG MONITOR (S5):
     crawl in through the cable hole in its back (from the right), bump
     the glinting block in its ceiling (GOLDEN CANDLE, 181,7) and a door
     opens in the room: the SECRET EXIT to 2-secret (the 1-7 pattern) ·
     skill = THE SERVER ROOM (S7) under the walkway: walk in from the
     right onto the spring, keep bouncing: every bounce cracks a brick
     of its pixel roof, and once there is a hole you fly up through it;
     steer onto the high shelf (hat, 229,3). From the walkway the shelf is one tile too high.
   Bubble beats for ER-4 (not wired): c2 "The computer lab. Every screen
     is showing... pixels?" · c120 "Glitchy's pixels break when you bonk
     them. Careful which ones you bonk!" · c170 checkpoint · c186 (near the
     big monitor) "That cable hole looks big enough to crawl through..."
     · c298 "LOG OUT? Yes please."
   ENGINE REQUESTS: draw this fake wall as a monitor screen (and let
     Kinan walk through it, ER-6) · a 'pixel' skin for this level's
     bricks · glitch-pixel flyers ('ghost' stands in) · computer foes
     ('robot', 'roomba' stand in) · Glitchy's face flickering on the
     monitors (bubbles ER-4).
   LONGER (2026-12-25): the level went from 216 to 304 columns. THE BIG
     KEYBOARD (c54-c113): he runs over a keyboard as big as a room and types
     a word on the screen behind him, three more keys on two shelves; an
     invader made of pixel bricks with a cake in its middle; then the cable
     duct under the server box (four candles). LOADING (c249-c276, flag
     c250): two dry tiles, one dry tile, and light bars that go on and off
     over the pits: 33, 66, 99 per cent. Pictures of both looks: LONG_ROOMS
     (index.html).
   ============================================================ */
KinanLevels.register({
  id: '2-7', world: 2, slot: 8, kind: 'level',
  name: 'THE COMPUTER LAB',
  theme: 80,                /* borrows the portal-machine look: a navy lab with a glowing green floor line */
  cols: 304,
  heights: [
    /* S1 0-26 teach: the first pixel row (break a hole, jump through) · 2-pit c21-22 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, null,null, 192,192,192,192,
    /* S2 27-53 a desk with a monitor c30-35 · the cable RIDGE c38-44 · 3-pit c47-49 */
    192,192,192,192,192,192,192,192,192,192,192, 184,176, 176,176,176, 184,192, 192,192, null,null,null, 192,192,192,192,
    /* S3 114-140 THE PIXEL LADDER c117-128 · 4-pit c135-138 */

    /* ---- 54-113: THE BIG KEYBOARD (2026-12-25) ---- */
    /* 54-61 a computer mouse as big as a dog */
    192,192,192,192,192,192,192,192,
    /* 62-85 the keyboard: ten keys to run over, two shelves with three more */
    184,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,176,184,
    /* 86-96 THE INVADER: break it from below */
    192,192,192,192,192,192,192,192,192,192,192,
    /* 97-110 THE CABLE DUCT under the server box */
    208,224,224,224,224,224,224,224,224,224,224,224,224,208,
    /* 111-113  */
    192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, null,null,null,null, 192,192,
    /* S4 141-167 THE DATA BRIDGE (row 6, c145-163) over 4-pits c149-152 and c158-161 · the step down c164-165 */
    192,192,192,192,192,192,192,192, null,null,null,null, 192,192,192,192,192, null,null,null,null, 192,192,192,192,192,192,
    /* S5 168-194 checkpoint · THE BIG MONITOR c178-184 (secret exit) · the printer c187-188 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S6 195-221 test: 5-pit c205-209 · a pixel canopy c211-215 · 4-pit c217-220 */
    192,192,192,192,192,192,192,192,192,192, null,null,null,null,null, 192,192,192,192,192,192,192, null,null,null,null, 192,
    /* S7 222-248 THE SERVER ROOM under the walkway c225-236 (spring c229, pixel roof c227-232) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S8 277-303 5-pit c282-286 · a pixel arch · the logout door */

    /* ---- 249-276: LOADING (2026-12-25) ---- */
    /* 249-273 the flag, then three pits with two, then one dry tile between them */
    192,192,192,192,192,192,192,null,null,null,null,null,192,192,null,null,null,null,null,192,null,null,null,null,null,
    /* 274-276 DONE */
    192,192,192,
    192,192,192,192,192, null,null,null,null,null, 192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [30, 9, 35, 9], [32, 7, 33, 8],       /* S2 a computer desk (run under it) and its monitor */
    [117, 9, 118, 9],                       /* S3 the pixel ladder's first step (solid, so it can't be lost) */
    [143, 9, 146, 9],                       /* S4 the desk under the data bridge's left end */
    [164, 9, 165, 11],                    /* S4 the step down from the data bridge */
    [174, 10, 177, 11],                   /* S5 a desk right against the big monitor: the step up onto it */
    [178, 11, 179, 11], [178, 7, 184, 7], [183, 8, 184, 10],   /* S5 THE BIG MONITOR: stand, top, back (the cable hole is row 11, c183-184) */
    [187, 10, 188, 11],                   /* S5 the printer */
    [225, 10, 226, 11], [225, 9, 226, 9], [233, 9, 236, 9], /* S7 the server room: left wall and the solid ends of the walkway (open on the right) */
      /* a computer mouse as big as a dog */ [58, 11, 59, 11],
      /* THE CABLE DUCT under the server box */ [100, 11, 107, 11], [102, 10, 105, 10]
    ],
  fakeWall: [178, 179],     /* S5 the big monitor's SCREEN (solid today; walk-through is ER-6) */
  tiles: {
    gift: [[8, 9, 'popper'], [41, 7], [155, 8], [181, 7, 'gold'], [200, 8, 'heart'], [295, 8],
      /* a computer mouse as big as a dog */ [56, 8, 'candle'],
      /* the keyboard */ [73, 4, 'candle'],
      /* THE INVADER */ [92, 7, 'cake'],
      /* the flag, then three pits with two, then one dry tile between them */ [265, 4, 'heart'],
      /* DONE */ [275, 8, 'candle']
    ],
    brick: [
      [6, 9], [7, 9], [9, 9], [10, 9],                                     /* S1 the first pixel row (the popper sits in it) */
      [120, 7], [121, 7], [123, 5], [124, 5],                                  /* S3 the pixel ladder's steps 2 and 3 */
      [145, 6], [146, 6], [147, 6], [148, 6], [149, 6], [150, 6], [151, 6], [152, 6], [153, 6], [154, 6],
      [155, 6], [156, 6], [157, 6], [158, 6], [159, 6], [160, 6], [161, 6], [162, 6], [163, 6],   /* S4 THE DATA BRIDGE */
      [211, 9], [212, 9], [213, 9], [214, 9], [215, 9],                   /* S6 the pixel canopy */
      [227, 9], [228, 9], [229, 9], [230, 9], [231, 9], [232, 9],          /* S7 the server room's pixel roof (the walkway) */
      [288, 7], [289, 7], [290, 7], /* S8 the pixel arch */
      /* THE INVADER */ [90, 6], [94, 6], [90, 7], [91, 7], [93, 7], [94, 7], [89, 8], [90, 8], [92, 8], [94, 8], [95, 8], [89, 9], [91, 9], [92, 9], [93, 9], [95, 9]
    ],
    spring: [[229, 12]],                  /* S7 inside the server room */
    shelf: [[126, 3], [127, 3], [128, 3],    /* S3 the top of the pixel ladder */
            [228, 4], [229, 4], [230, 4], [231, 4],
      /* the keyboard */ [68, 7], [69, 7], [70, 7], [75, 7], [76, 7], [77, 7], [78, 7], [79, 7]
    ]   /* S7 the high shelf over the server room */
  },
  foes: [[15, 11, 'robot'],
         [31, 8, 'robot'],
         [130, 11, 'robot'],
         [155, 11, 'roomba'], [167, 11, 'robot'],
         [192, 11, 'roomba'],
         [199, 7, 'ghost'], [213, 11, 'robot'],
         [244, 11, 'robot'], [242, 6, 'ghost'],
         [295, 6, 'ghost'], [299, 11, 'robot'],
      /* the keyboard */ [78, 9, 'robot'],
      /* THE CABLE DUCT under the server box */ [104, 13, 'roomba']
    ],
  candles: [[3, 11], [4, 11], [6, 8], [7, 8], [8, 8], [9, 8], [10, 8],
            [20, 10], [21, 9], [22, 9], [23, 10],
            [28, 11], [29, 11], [34, 8], [35, 8], [40, 10], [41, 10], [42, 10],
            [46, 10], [47, 9], [48, 8], [49, 9], [50, 10],
            [117, 8], [120, 6], [123, 4], [126, 2], [128, 2],
            [134, 10], [135, 9], [136, 8], [137, 8], [138, 9], [139, 10],
            [146, 5], [148, 5], [150, 5], [152, 5], [154, 5], [156, 5], [158, 5], [160, 5], [162, 5],
            [149, 9], [150, 8], [151, 8], [152, 9], [158, 9], [159, 8], [160, 8], [161, 9],
            [172, 11], [173, 11], [175, 9], [176, 9], [179, 6], [180, 6], [182, 6], [183, 6],
            [185, 11], [184, 11], [183, 11], [182, 11],
            [197, 11], [198, 11], [204, 10], [205, 9], [206, 8], [207, 7], [208, 8], [209, 9],
            [211, 8], [212, 8], [213, 8], [214, 8], [215, 8],
            [216, 10], [217, 9], [218, 8], [219, 8], [220, 9],
            [227, 8], [228, 8], [230, 8], [231, 8], [228, 5], [230, 5], [233, 11], [234, 11], [235, 11],
            [281, 10], [282, 9], [283, 8], [284, 7], [285, 7], [286, 8], [287, 9],
            [288, 6], [289, 6], [290, 6], [296, 11], [297, 11],
      /* a computer mouse as big as a dog */ [55, 11], [56, 11], [58, 9], [59, 9],
      /* the keyboard */ [64, 9], [66, 9], [72, 8], [73, 8], [81, 9], [83, 9],
      /* THE INVADER */ [90, 11], [94, 11], [91, 8], [93, 8],
      /* THE CABLE DUCT under the server box */ [101, 13], [103, 13], [105, 13], [107, 13], [103, 8], [104, 8],
      /*  */ [112, 11],
      /* the flag, then three pits with two, then one dry tile between them */ [252, 11], [253, 11], [257, 7], [258, 7], [264, 7], [265, 7], [270, 7], [271, 7], [272, 8],
      /* DONE */ [275, 11]
    ],
  flags: [
      /* the flag, then three pits with two, then one dry tile between them */ [250, 11]
  ],
  /* 2026-12-25: bars of light over the last pits: they glow, flicker and go out */
  neons: [[257, 9, 3, 260, 180, 0, 'bar'], [264, 9, 3, 260, 180, 200, 'bar'], [270, 9, 3, 260, 180, 140, 'bar']],
  /* the keys he runs over, the three keys on the shelves, the bar that loads */
  play: [{ at: [[64, 9, 65, 10], [66, 9, 67, 10], [68, 9, 69, 10], [70, 9, 71, 10], [72, 9, 73, 10], [74, 9, 75, 10], [76, 9, 77, 10], [78, 9, 79, 10], [80, 9, 81, 10], [82, 9, 83, 10]], say: ['H', 'E', 'L', 'L', 'O', 'K', 'I', 'N', 'A', 'N'], tone: 'key', end: 'IT KNOWS MY NAME!' },
         { at: [[68, 5, 70, 6], [75, 5, 76, 6], [78, 5, 79, 6]], say: ['STAR', 'HEART', 'CAKE'], tone: 'ding', how: 'land', end: 'PICTURES TOO!' },
         { at: [[257, 6, 259, 8], [264, 6, 266, 8], [270, 6, 272, 8], [274, 6, 276, 11]], say: ['33', '66', '99', 'DONE!'], tone: 'key', end: 'LOADED!' }],
  secrets: [
    { kind: 'visible', col: 127, row: 2, prize: 'heart+candles' },                  /* the top of the pixel ladder */
    { kind: 'hidden', col: 181, row: 7, prize: 'GOLDEN CANDLE + the secret exit', glint240: true, exit: '2-secret' },   /* inside the big monitor */
    { kind: 'skill', col: 229, row: 3, prize: 'hat' }                               /* bounce up through the server room's roof */
  ],
  goldenCandle: { col: 181, row: 7 },
  checkpoint: { col: 170, row: 11 },
  spawn: { col: 2, row: 11 },
  goal: { col: 301, row: 11 }             /* the logout door */
});
