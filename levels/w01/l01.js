/* ============================================================
   LEVEL 1-1 · KINAN'S BEDROOM  (World 1 · Saskatoon home · trail stop 1)
   Story bible: "Walking socks and angry bricks teach jumping. Ginger
   wakes up." Kinan wakes on his birthday, hops off his bed, and his
   bedroom has gone wild.
   Idea (ONE): JUMP. Run right, hop down, bump a gift, hop a sock,
   climb toy blocks. Almost no danger: the only real pit is 2 wide,
   near the end, under a candle arc.
   Acts (thirds): 0-111 teach (bed, rug, pillow hill, toy bin dip,
   brick row, ABC-block pyramid, the desk, into the closet) · 112-222
   twist (the closet, the top shelf of toys, the music mat) · 223-334
   test (JUMPING ON THE BED, the bookshelf climb, then the bouncy-pillow
   reward and the door).
   THE MIDDLE (2026-12-25, columns 87-286; the owner: the level was over
   in a quarter of a minute). The second verse of JUMP, one place each:
     87-150  THE CLOSET: shoe boxes, the hat shelf up on the coat rail
             (a hat), a hill of laundry. Bonus: the moving box (101-105)
             is open on its far side: turn around, crawl in, candles.
     151-212 THE TOP SHELF OF TOYS: up the books, along the shelf over
             two hop-gaps; or along the floor under it.
     213-240 THE MUSIC MAT: run over it and it plays Happy Birthday.
     241-272 NO JUMPING ON THE BED: the big bed is one long spring.
             Bonus: the shelf over the headboard. Under the bed: candles,
             and two eyes that turn out to be a teddy's.
   Signature toy: the bouncy pillow (spring) up to the high shelf.
   Checkpoints: 84, 211 before the music mat, 284 before the pit.
   Secrets: visible = top of the bookshelf (heart) · hidden = under the
   desk (GOLDEN CANDLE) · skill = bouncy pillow to the high shelf (cake).
   ============================================================ */
KinanLevels.register({
  id: '1-1', world: 1, slot: 1, kind: 'level',
  name: "KINAN'S BEDROOM",
  theme: 0,                 /* the legacy bedroom look */
  cols: 335,
  heights: [
    /* 0-26 wake up: the bed, the rug, the first gift */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 27-53 pillow hill (BROW c30-35) · toy-bin dip c43-44 (a floor 1 tile down, never a pit) */
    192,192,192, 184, 176,176,176,176, 184, 192, 192,192,192,192,192,192, null,null, 192,192,192,192,192,192,192,192,192,
    /* 54-80 ABC-block pyramid + the desk (solid blocks on a flat floor) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 81-116 the first flag · THE CLOSET: shoe boxes, the moving box, the coat rail */
    192,192,192,192,192,192, 192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 117-128 the laundry hill (2 tiles up) */
    184,176,168, 160,160,160,160,160,160, 168,176,184,
    /* 129-212 out of the closet · THE TOP SHELF OF TOYS (all on a flat floor) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 213-240 THE MUSIC MAT · 241-280 THE BIG BED */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 281-307 the one real pit (c289-290) · the bookshelf */
    192,192,192,192,192,192,192,192, null,null, 192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 308-334 bouncy pillow + high shelf + the bedroom door */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [0, 10, 6, 10],                       /* the bed: Kinan wakes up on it; a crawl space under it */
    [22, 11, 23, 11], [25, 10, 26, 11],   /* toy box (1 high) and toy chest (2 high): the first hops */
    [43, 13, 44, 14],                     /* the toy-bin dip's floor: fall in, hop out */
    [55, 11, 55, 11], [56, 10, 56, 11], [57, 9, 58, 11], [59, 10, 59, 11], [60, 11, 60, 11],   /* ABC-block pyramid */
    [64, 10, 64, 11],                     /* the desk chair (2 high) */
    [66, 8, 73, 9],                       /* the desk: 2 rows thick, 2 rows of room under it */
    [97, 11, 98, 11],                     /* the closet: a shoe box ... */
    [101, 10, 105, 10], [101, 11, 101, 11],   /* ... and the moving box, hollow (open on its right side) */
    [133, 11, 134, 11], [137, 10, 138, 11], [141, 11, 142, 11],   /* boots, the suitcase, boots: hop, hop, hop */
    [156, 10, 158, 11],                   /* a pile of big books: the way up to the top shelf */
    [170, 11, 171, 11], [183, 10, 184, 11], [203, 11, 204, 11],   /* on the floor under the shelf: a drum, the garage, a drum */
    [246, 10, 246, 10], [263, 10, 264, 10],   /* the big bed: its foot and its head (the mattress between them is all spring) */
    [277, 11, 278, 11]                    /* a last toy box before the pit */
  ],
  tiles: {
    gift: [[13, 9, 'hat'], [47, 9, 'candle'], [49, 9, 'candle'], [71, 9, 'gold'],
           [103, 7, 'candle'], [125, 3, 'hat'], [192, 9, 'candle'], [205, 3, 'candle'],
           [303, 3, 'heart'], [318, 3, 'cake']],
    brick: [[46, 9], [48, 9], [50, 9], [191, 9], [193, 9]],
    spring: [[247, 10], [248, 10], [249, 10], [250, 10], [251, 10], [252, 10], [253, 10], [254, 10],
             [255, 10], [256, 10], [257, 10], [258, 10], [259, 10], [260, 10], [261, 10], [262, 10],   /* the mattress */
             [312, 12]],          /* the bouncy pillow, flush with the floor: walk over it and BOING */
    shelf: [[108, 8], [109, 8], [110, 8],                        /* the hat shelf's first step */
            [113, 6], [114, 6], [115, 6], [116, 6], [117, 6], [118, 6], [119, 6], [120, 6], [121, 6], [122, 6], [123, 6], [124, 6], [125, 6], [126, 6], [127, 6],   /* the coat rail */
            [161, 8], [162, 8], [163, 8],
            [166, 6], [167, 6], [168, 6], [169, 6], [170, 6], [171, 6], [172, 6], [173, 6], [174, 6], [175, 6], [176, 6], [177, 6],        /* the top shelf of toys, in three parts */
            [180, 6], [181, 6], [182, 6], [183, 6], [184, 6], [185, 6], [186, 6], [187, 6], [188, 6], [189, 6], [190, 6], [191, 6], [192, 6],
            [195, 6], [196, 6], [197, 6], [198, 6], [199, 6], [200, 6], [201, 6], [202, 6], [203, 6], [204, 6], [205, 6], [206, 6],
            [267, 4], [268, 4], [269, 4], [270, 4],              /* over the headboard: only the bed throws him up here */
            [293, 9], [294, 9], [295, 9], [297, 7], [298, 7], [299, 7], [301, 5], [302, 5], [303, 5],
            [316, 6], [317, 6], [318, 6], [319, 6]],
    board: [[6, 11]]              /* taekwondo (2026-10-28): the first board, in its holder under the bed's edge. Kinan hops
                                     off the bed past it (never in the way); KICK it and the candles under the bed are his */
  },
  notes: { col: 215, tune: 'ggagCbggagDC', end: 'HAPPY BIRTHDAY!' },   /* the music mat, columns 215-238 */
  talk: [[7, 'KINAN', 'Sabumnim always says: focus first, then kick!']],   /* + the "Tap KICK" / "Press X" hint near the board */
  foes: [[19, 11, 'sock'], [39, 11, 'teddy'], [62, 11, 'sock'], [70, 4, 'plane'],
         [111, 11, 'sock'], [146, 11, 'sock'], [177, 11, 'sock'], [199, 11, 'teddy'], [274, 11, 'sock'],
         [297, 11, 'sock'], [305, 11, 'teddy'], [326, 11, 'sock']],
  candles: [[1, 11], [2, 11], [3, 11], [4, 11], [5, 11],          /* under the bed */
            [9, 11], [10, 11], [11, 11],
            [31, 8], [32, 7], [33, 7], [34, 8], [43, 12], [44, 12],
            [57, 8], [58, 8], [67, 11], [68, 11], [69, 11], [70, 11], [68, 7], [69, 7], [70, 7],
            /* the closet */
            [92, 11], [93, 11], [94, 11], [102, 11], [103, 11], [104, 11], [109, 7],
            [115, 5], [116, 5], [117, 5], [120, 8], [121, 7], [122, 7], [123, 7], [124, 7], [125, 8],
            [135, 8], [136, 7], [139, 7], [140, 8],
            /* the top shelf, and the floor under it */
            [162, 7], [168, 5], [169, 5], [170, 5], [177, 4], [178, 3], [179, 3], [180, 4], [185, 5], [186, 5], [187, 5],
            [192, 4], [193, 3], [194, 3], [195, 4], [201, 5], [202, 5],
            [173, 11], [174, 11], [187, 11], [188, 11], [189, 11], [212, 11], [213, 11],
            /* over the music mat */
            [219, 8], [220, 8], [225, 7], [226, 7], [231, 8], [232, 8],
            /* on the bed, over the headboard, and under the bed */
            [249, 5], [250, 4], [251, 3], [252, 3], [253, 4], [254, 5], [257, 5], [258, 4], [259, 3], [260, 3], [261, 4], [262, 5],
            [267, 3], [268, 3], [269, 3], [270, 3],
            [248, 11], [249, 11], [252, 11], [253, 11], [258, 11], [259, 11],
            [281, 11], [282, 11], [283, 11],
            [288, 9], [289, 8], [290, 8], [291, 9], [294, 8], [298, 6], [302, 4],
            [312, 7], [312, 5], [316, 5], [317, 5], [319, 5], [328, 11], [329, 11]],
  secrets: [
    { kind: 'visible', col: 303, row: 3, prize: 'heart' },          /* Secret-1: climb the bookshelf to the top */
    { kind: 'hidden', col: 71, row: 9, prize: 'GOLDEN CANDLE' },    /* Secret-2: under the desk, bump the desk's underside */
    { kind: 'skill', col: 318, row: 3, prize: 'cake' }              /* Secret-3: bouncy pillow, steer onto the high shelf */
  ],
  goldenCandle: { col: 71, row: 9 },
  checkpoint: { col: 84, row: 11 },
  flags: [[211, 11], [284, 11]],          /* two more flags: before the music mat, and right before the pit (as it always was) */
  spawn: { col: 3, row: 9 },              /* standing on the bed */
  pet: { id: 'cat1', col: 16, row: 11 },  /* Ginger wakes up: her crate on the bedroom floor, on the way, before the first sock */
  goal: { col: 331, row: 11 }             /* the bedroom door */
});
