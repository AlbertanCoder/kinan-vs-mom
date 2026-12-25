/* ============================================================
   LEVEL 1-4 · BRICK CITY (BASEMENT)  (World 1 · Saskatoon home · trail stop 4)
   Story bible: "Quick-build brick bridges." Kinan's toy-brick city in
   the basement has come alive; its bridges span holes in the floor.
   Idea (ONE): BRICK BRIDGES. Toy bricks hold you up like floor: walk a
   full bridge, hop the missing bricks, climb brick stairs to a raised
   bridge, and in act 3 run a bridge with two 3-wide holes and a robot
   on the landing. After every hole there are 7+ tiles of landing: a
   full running jump (~6.4 tiles, automatic on touch) never lands in
   the next hole.
   Acts: 0-53 teach (a full bridge, a bridge with a 2-brick hole, the
   brick pyramid, the raised bridge) · 54-282 twist (THE BIG BRIDGE over
   four pits, the brick stairs and the high crane ledge, then THE MIDDLE)
   · 283-337 test (the gauntlet bridge, then the trampoline reward and
   the basement stairs).
   THE MIDDLE (2026-12-25, columns 107-282; the owner: the level was over
   in a quarter of a minute). The second verse of BRICK BRIDGES: things
   built of bricks that are bridges themselves.
     107-158 THE BRICK DINOSAUR: up her tail, over her back (two bricks
             are missing: hop, or drop in), up her neck. On her head she
             says RAWR. Bonus: under her, her nest; an egg hatches.
     159-211 THE BRICK TRAIN: from wagon to wagon, through the coal, and
             the engine's chimney blows him up into the steam.
     212-257 THE HARBOUR: a boat is the bridge. Bonus: up the crates to
             the lamp of the lighthouse; its door is open below.
   Checkpoints: 106, 153, 208 before the harbour, 282 before the gauntlet.
   Signature toy: the big brick bridge with holes to hop.
   Secrets: visible = the crane ledge over the raised bridge (heart) ·
   hidden = the room under the first raised bridge: drop through the
   one missing brick or walk in from the right, bump the far end
   (GOLDEN CANDLE) · skill = RUN off the trampoline onto the high brick
   ledge (cake).
   Not wired yet (ENGINE REQUESTS): "quick-build" bridges that snap
   together as Kinan arrives; bricks are solid (no breaking); a
   brand-neutral alias for the toy-brick foe, so this file uses
   robots, balls, teddies and planes.
   ============================================================ */
KinanLevels.register({
  id: '1-4', world: 1, slot: 4, kind: 'level',
  name: 'BRICK CITY (BASEMENT)',
  theme: 3,                 /* the legacy toy-brick city look */
  toyBricks: true,          /* engine pass A: bricks break on a head bump everywhere else; here they are the floor, stairs and bridges, so they stay put */
  cols: 338,
  heights: [
    /* S1 0-26 a full brick bridge (c8-10) · a bridge with a 2-brick hole (c15-17) · the brick pyramid */
    192,192,192,192,192,192,192,192, null,null,null, 192,192,192,192, null,null,null, 192,192,192,192,192,192,192,192,192,
    /* S2 27-53 the first raised bridge (bricks on a flat floor), a room under it */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S3 54-80 THE BIG BRIDGE over four pits split by pillars (c61-62, 66-67, 71): two holes, 2 and 3
       wide, each followed by 7+ tiles of bridge (a full running jump is ~6.4 tiles — never land in the next hole) */
    192,192,192, 192,null,null,null, 192, 192,null,null,null, 192, 192,null,null,null, 192, null,null,null, 192,192,192,192,192,192,
    /* S4 81-107 brick stairs up to the second raised bridge (c91-103) and the crane ledge */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 107-158 THE BRICK DINOSAUR (solid blocks) on a flat floor */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 159-211 THE BRICK TRAIN (solid blocks) on a flat floor */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 212-257 THE HARBOUR: a hole c212-214, the pier, then the boat: a deck of 8 (pillars c227, 231, 234) with a hole on each side, 3 wide */
    null,null,null, 192,192,192,192,192,192,192,192,192, null,null,null, 192, null,null,null, 192, null,null, 192, null,null,null,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 258-282 the end of the pier */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,
    /* 283-310 the gauntlet bridge: holes c290-292 and c300-302 (3 wide), a 7-tile landing between (pillars c294, c299) */
    192,192,192,192,192,192, null,null,null,null, 192, null,null,null,null, 192, null,null,null, 192,192,192,192,192,192,192,192,
    /* 311-337 the trampoline, the high brick ledge, the basement stairs */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [112, 11, 113, 11], [114, 10, 115, 11], [116, 9, 118, 11],   /* THE DINOSAUR: her tail, 1 tile a step */
    [119, 8, 127, 8], [130, 8, 138, 8],   /* her back (two bricks are missing), 3 rows of room under it */
    [139, 7, 140, 8], [141, 6, 142, 8], [143, 5, 149, 7],   /* her neck and her head */
    [163, 10, 169, 11],                   /* THE TRAIN: the flat wagon */
    [172, 8, 179, 8],                     /* the roof of the coach: run through it, or over it */
    [182, 10, 182, 11], [188, 10, 188, 11],   /* the coal wagon: two walls, open at the top */
    [191, 10, 199, 11], [190, 6, 193, 6],     /* the engine, and the roof of its cab */
    [241, 10, 242, 11],                   /* THE HARBOUR: a crate, the way up to the lamp */
    [249, 6, 256, 6],                     /* the lighthouse: the floor of its lamp room; the tower under it is open */
    [262, 11, 263, 11], [266, 10, 267, 11]    /* two barrels, a crate */
  ],
  tiles: {
    gift: [[131, 10, 'candle'], [146, 2, 'candle'], [157, 9, 'candle'], [252, 3, 'candle'], [272, 9, 'candle'],
           [22, 6, 'popper'], [34, 9, 'gold'], [47, 9, 'candle'], [63, 9, 'candle'], [97, 2, 'heart'], [323, 2, 'cake']],
    brick: [
      [156, 9], [158, 9], [271, 9], [273, 9],
      [228, 12], [229, 12], [230, 12], [232, 12], [233, 12],              /* the deck of the boat */
      [245, 8], [246, 8], [247, 8],                                       /* the second step up to the lamp */
      [8, 12], [9, 12], [10, 12],                                         /* S1: the full bridge */
      [15, 12],                                                           /* S1: the bridge with a hole (c16-17) */
      [20, 11], [21, 10], [21, 11], [22, 9], [22, 10], [22, 11], [23, 10], [23, 11], [24, 11],   /* the brick pyramid */
      [31, 11], [32, 10], [32, 11], [33, 9], [33, 10], [33, 11],          /* S2: stairs up */
      [35, 9], [36, 9], [37, 9], [39, 9], [40, 9], [41, 9],               /* S2: the raised bridge (the gift at c34, the gap at c38) */
      [46, 9], [48, 9],
      [57, 12], [58, 12], [62, 12], [63, 12], [64, 12], [65, 12], [67, 12], [72, 12], [73, 12], [74, 12],   /* THE BIG BRIDGE (holes c59-60, c68-70) */
      [88, 11], [89, 10], [89, 11], [90, 9], [90, 10], [90, 11],          /* S4: stairs up */
      [91, 9], [92, 9], [93, 9], [94, 9], [95, 9], [96, 9], [97, 9], [98, 9], [99, 9], [100, 9], [101, 9], [102, 9], [103, 9],   /* the second raised bridge */
      [93, 7], [94, 7], [96, 5], [97, 5], [98, 5],                         /* the crane: a 2-brick step and the high ledge */
      [293, 12], [295, 12], [296, 12], [297, 12], [298, 12],              /* the gauntlet bridge's landing (with pillars c294, c299) */
      [322, 5], [323, 5], [324, 5], [325, 5],                              /* the high brick ledge (4 wide: a running landing slides) */
      [327, 11], [328, 10], [328, 11], [329, 11]                          /* a little brick hill before the stairs */
    ],
    spring: [[197, 9],                    /* the chimney of the engine */
             [315, 12]]                   /* the trampoline, flush with the floor */
  },
  foes: [[134, 7, 'robot'], [160, 11, 'ball'], [176, 7, 'teddy'], [205, 11, 'ball'], [220, 11, 'robot'], [269, 11, 'ball'],
         [12, 11, 'robot'], [36, 8, 'ball'], [64, 11, 'robot'], [69, 4, 'plane'],
         [85, 11, 'ball'], [100, 8, 'teddy'], [296, 11, 'robot'], [301, 4, 'plane'], [307, 11, 'ball'], [332, 11, 'teddy']],
  candles: [[3, 11], [4, 11], [8, 11], [9, 11], [10, 11], [16, 10], [17, 10], [19, 10], [20, 9], [24, 9], [25, 10],
            [30, 10], [31, 9], [35, 8], [39, 8], [40, 8], [41, 8], [36, 11], [37, 11], [39, 11], [40, 11],
            [44, 11], [45, 11], [49, 11], [50, 11],
            [58, 11], [59, 10], [60, 10], [63, 11], [68, 9], [69, 8], [70, 9], [73, 11], [77, 11], [78, 11],
            [87, 10], [88, 9], [92, 8], [93, 8], [95, 6], [96, 4], [98, 4], [100, 11], [101, 11], [102, 11],
            /* the dinosaur: up the tail, over the back, on the head; the nest under her */
            [108, 11], [109, 11], [114, 9], [117, 8], [121, 7], [123, 7], [125, 7], [127, 6], [128, 5], [129, 5], [130, 6], [136, 7], [144, 4], [148, 4],
            [120, 11], [121, 11], [122, 11], [126, 11], [128, 11],
            /* the train: wagon to wagon, the coal, the steam over the chimney */
            [165, 9], [167, 9], [170, 7], [171, 6], [174, 7], [178, 7], [174, 11], [176, 11], [178, 11], [184, 11], [185, 11], [186, 11], [185, 10],
            [191, 5], [192, 5], [197, 6], [197, 4], [199, 2], [200, 2], [202, 3], [203, 4],
            /* the harbour: the boat, the lamp, the way through the tower */
            [212, 9], [213, 8], [214, 9], [218, 11], [224, 9], [225, 8], [226, 9], [229, 11], [230, 11], [232, 11], [235, 9], [236, 8], [237, 9],
            [246, 7], [250, 5], [255, 5], [251, 11], [252, 11], [253, 11], [264, 9], [265, 9], [276, 11], [277, 11],
            [290, 9], [291, 8], [292, 9], [295, 11], [297, 11], [300, 9], [301, 8], [302, 9], [305, 11], [306, 11],
            [315, 7], [315, 5], [318, 4], [319, 4], [322, 4], [324, 4], [325, 4], [328, 9], [333, 11], [334, 11]],
  secrets: [
    { kind: 'visible', col: 97, row: 2, prize: 'heart' },           /* Secret-1: the crane ledge over the raised bridge */
    { kind: 'hidden', col: 34, row: 9, prize: 'GOLDEN CANDLE' },    /* Secret-2: the room under the first raised bridge, far end */
    { kind: 'skill', col: 323, row: 2, prize: 'cake' }              /* Secret-3: RUN off the trampoline onto the high ledge */
  ],
  goldenCandle: { col: 34, row: 9 },
  checkpoint: { col: 106, row: 11 },
  flags: [[153, 11], [208, 11], [282, 11]],   /* three more flags: after the dinosaur, before the harbour, before the gauntlet */
  spawn: { col: 2, row: 11 },
  goal: { col: 334, row: 11 }             /* the basement stairs */
});
