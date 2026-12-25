/* ============================================================
   LEVEL 1-2 · THE LIVING ROOM  (World 1 · Saskatoon home · trail stop 2)
   Story bible: "Couch hills and a coffee-table mesa to run under."
   Glitchy zipped through the living room: the couch cushions are hills
   and the roomba is on patrol.
   Idea (ONE): HILLS + OVER-OR-UNDER. Couch slopes to run up and down,
   and the coffee table: run UNDER it (safe, candles) or hop OVER it
   (the roomba patrols the top, a gift waits there). First real pits
   (2 and 3 wide, always under a candle arc).
   Acts: 0-53 teach (the couch BROW, the cushion RIDGE, the first pit) ·
   54-282 twist (THE COFFEE TABLE, the big sectional MESA and the floor
   lamp, then THE MIDDLE) · 283-337 test (the TV unit, then the bouncy
   cushion reward and the front door).
   THE MIDDLE (2026-12-25, columns 107-282; the owner: the level was over
   in a quarter of a minute). The second verse of HILLS + OVER-OR-UNDER:
     107-162 THE BLANKET FORT: over the blankets, or under them, where
             the little lights wake up as he runs by.
     163-222 THE FLOOR IS LAVA: a red rug and seven cushions. The rug
             does nothing but say HOT!; cross it on the cushions alone
             and the game says NOT ONE TOE!
     223-282 THE STAIRS: up, along the family pictures, and down. Bonus:
             the cubbyhole under the landing, seen through the wall: drop
             in through the hatch; a cushion throws him out again.
   Checkpoints: 100, 162 before the lava, 264 before the pit.
   Signature toy: the coffee table you can run under.
   Secrets: visible = the lampshade over the sectional (heart) · hidden =
   inside the TV unit, bump it from the crawl space you enter from the
   right (GOLDEN CANDLE) · skill = RUN onto the bouncy cushion and steer
   to the coat shelf (hard hat).
   ============================================================ */
KinanLevels.register({
  id: '1-2', world: 1, slot: 2, kind: 'level',
  name: 'THE LIVING ROOM',
  theme: 1,                 /* the legacy living room look */
  cols: 338,
  heights: [
    /* S1 0-26 the rug + the couch (BROW: seat at 160, c10-15) */
    192,192,192,192,192,192, 184,176,168,160, 160,160,160,160,160,160, 168,176,184,192, 192,192,192,192,192,192,192,
    /* S2 27-53 two cushion humps (RIDGE) · first pit c44-45 */
    192,192, 184, 176,176,176, 184, 192, 192, 184, 176,176,176, 184, 192, 192,192, null,null, 192,192,192,192,192,192,192,192,
    /* S3 54-80 THE COFFEE TABLE (a solid slab, c58-69) · pit c74-76 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, null,null,null, 192,192,192,192,
    /* S4 81-107 the big sectional (MESA at 144, c88-96, steep 1:1 back side) */
    192,192,184,176,168,160,152,144,144,144,144,144,144,144,144,144,160,176,192,192,192,192,192,192,192,192,
    /* 107-162 THE BLANKET FORT: a cushion hill inside it (c126-132) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, 184, 176,176,176,176,176, 184, 192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 163-223 THE FLOOR IS LAVA (a flat floor: the cushions are solid blocks) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 224-261 THE STAIRS: up, the landing at 96 (a cubbyhole under it), and down again */
    184,176,168,160,152,144,136,128,120,112,104,96, 96,96,96,96,96,96,96,96,96,96,96,96,96,96,96,96,96,96,96,96,96, 112,128,144,160,176,
    /* 262-282 the hall: the rolled-up carpet (RIDGE) */
    192,192,192,192,192, 184, 176,176,176,176, 184, 192,192,192,192,192,192,192,192,192,192,
    192,
    /* 283-310 pit c288-290 · the TV unit (solid blocks) */
    192,192,192,192, null,null,null, 192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 311-337 the bouncy cushion, the coat shelf, the front door */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [58, 10, 69, 10],                     /* the coffee table: top at y=160, a 1-tile tunnel under it */
    [112, 10, 113, 11],                   /* THE BLANKET FORT: the footstool, the step up onto the blankets */
    [115, 8, 139, 8], [123, 7, 131, 7],   /* the big blanket (and its peak): 3 rows of room under it */
    [143, 9, 158, 9],                     /* the small blanket: 2 rows of room under it */
    [169, 11, 171, 11], [175, 11, 177, 11], [181, 10, 183, 11], [187, 11, 189, 11], [193, 10, 195, 11], [199, 9, 202, 11], [206, 11, 208, 11],   /* THE FLOOR IS LAVA: the cushions, the footstools and the armchair, never more than 3 apart */
    [292, 10, 293, 11],                   /* the side table: the step up onto the TV unit */
    [294, 9, 303, 10],                    /* the TV unit: 2 rows thick, a crawl space under it (row 11), open on the right */
    [298, 7, 300, 8]                      /* the TV on the unit */
  ],
  tiles: {
    gift: [[127, 4, 'candle'], [136, 9, 'candle'], [200, 6, 'candle'], [216, 9, 'candle'], [247, 3, 'candle'], [241, 9, 'hat'],
           [12, 7, 'popper'], [50, 9, 'candle'], [63, 7, 'candle'], [103, 9, 'candle'], [294, 10, 'gold'],
           [93, 3, 'heart'], [324, 2, 'hat']],
    brick: [[126, 4], [128, 4], [199, 6], [201, 6], [215, 9], [217, 9], [246, 3], [248, 3],
            [49, 9], [51, 9], [102, 9], [104, 9]],
    spring: [[250, 12],           /* the cushion in the cubbyhole: up through the trap door */
             [316, 12]],          /* the bouncy cushion, flush with the floor */
    shelf: [[249, 6], [250, 6], [251, 6],   /* the trap door in the landing */
            [92, 6], [93, 6], [94, 6], [323, 5], [324, 5], [325, 5], [326, 5]],
    crack: [[21, 12], [22, 12], [23, 12]],   /* SLAM SPOT 1 (the lesson): cracked floorboards in the rug over a pocket of candles */
    crate: [[295, 9], [295, 10]]             /* SLAM SPOT 2: two crates built into the TV unit, a shortcut down into the crawl space by the golden candle */
  },
  open: [[21, 13, 23, 13],                   /* the pocket under the cracked floorboards (solid floor under it) */
         [240, 7, 253, 11], [243, 6, 245, 6], [249, 6, 251, 6]],   /* the cubbyhole under the landing, the hatch into it, the trap door out of it */
  hot: { from: 167, to: 210, word: 'HOT!', end: 'NOT ONE TOE!' },   /* the lava rug: only pretend */
  talk: [[17, 'KINAN', 'Cracked floorboards? Time for my famous BUTT SLAM!']],
  foes: [[122, 11, 'ball'], [134, 7, 'robot'], [151, 11, 'teddy'], [219, 11, 'ball'], [254, 5, 'robot'], [276, 11, 'teddy'],
         [22, 11, 'robot'], [38, 10, 'ball'], [64, 9, 'roomba'], [72, 11, 'ball'],
         [95, 8, 'robot'], [101, 11, 'ball'], [296, 8, 'teddy'], [307, 11, 'robot'], [330, 11, 'teddy']],
  candles: [[2, 11], [3, 11], [10, 8], [11, 8], [13, 8], [14, 8],
            [31, 9], [32, 9], [37, 9], [38, 8], [39, 9], [43, 10], [44, 9], [45, 9], [46, 10],
            [60, 11], [62, 11], [64, 11], [66, 11], [68, 11],           /* the run-under */
            [73, 10], [74, 9], [75, 8], [76, 9], [77, 10],
            [84, 9], [86, 8], [90, 7], [91, 6], [93, 5], [94, 5],
            /* the blanket fort: under the blankets, and over them */
            [116, 11], [118, 11], [120, 11], [127, 10], [129, 10], [131, 10], [145, 11], [147, 11], [149, 11], [155, 11], [157, 11],
            [117, 7], [119, 7], [125, 6], [129, 6], [138, 7], [140, 6], [141, 5], [142, 6], [146, 8], [149, 8], [152, 8], [155, 8],
            /* from cushion to cushion over the lava */
            [172, 9], [173, 8], [174, 9], [178, 8], [179, 7], [180, 8], [184, 8], [185, 8], [186, 9], [190, 9], [191, 8], [192, 8], [196, 8], [197, 7], [198, 7], [203, 8], [204, 9], [205, 9],
            /* up the stairs, along the landing, in the cubbyhole, down the stairs, over the carpet */
            [212, 11], [213, 11], [226, 9], [229, 8], [232, 6], [235, 5], [238, 5], [239, 5], [240, 5], [252, 5], [253, 5],
            [241, 11], [242, 11], [246, 10], [247, 10], [248, 10], [257, 5], [259, 7], [261, 9], [268, 10], [269, 10], [270, 10],
            [287, 10], [288, 9], [289, 8], [290, 9], [300, 11], [301, 11], [302, 11],
            [316, 7], [316, 5], [319, 4], [320, 4], [321, 4], [323, 4], [325, 4], [333, 11], [334, 11],
            [21, 13], [22, 13], [23, 13]],                                 /* SLAM SPOT 1: the pocket under the cracked floorboards */
  secrets: [
    { kind: 'visible', col: 93, row: 3, prize: 'heart' },           /* Secret-1: up the sectional, onto the lampshade */
    { kind: 'hidden', col: 294, row: 10, prize: 'GOLDEN CANDLE' },  /* Secret-2: inside the TV unit (crawl in from the right) */
    { kind: 'skill', col: 324, row: 2, prize: 'hat' }               /* Secret-3: RUN off the bouncy cushion onto the coat shelf */
  ],
  goldenCandle: { col: 294, row: 10 },
  checkpoint: { col: 100, row: 11 },
  flags: [[162, 11], [264, 11]],          /* two more flags: before the lava, and before the pit */
  spawn: { col: 2, row: 11 },
  goal: { col: 334, row: 11 }             /* the front door */
});
