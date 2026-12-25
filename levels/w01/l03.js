/* ============================================================
   LEVEL 1-3 · THE KITCHEN  (World 1 · Saskatoon home · trail stop 3)
   Story bible: "Counter climbing and breakfast chaos." Glitchy shot
   through the kitchen: the toast is hopping, the eggs are walking.
   Idea (ONE): CLIMB. Drawer handles (shelves) are ladders up to the
   counters, the pantry shelves arch over a floor pit, and the fridge is
   the big climb. Every climb step is 2 tiles (32 px) — never a reach.
   Acts: 0-53 teach (counter + drawer, the sink counter) · 54-243 twist
   (the pantry shelf arch over a 3-wide pit, the kitchen table, then THE
   MIDDLE) · 244-296 test (THE FRIDGE, then the toaster reward and the
   back door).
   THE MIDDLE (2026-12-25, columns 109-243; the owner: the level was over
   in a quarter of a minute). The second verse of CLIMB:
     109-140 THE TALL CUPBOARD: its drawers are pulled out like stairs;
             along its top, past the cookie jars. Bonus: the bottom of it
             is hollow, open on the right: the mouse's kitchen.
     141-158 THE BOWL OF DOUGH: down off the cupboard, SPLAT, and up
             again to the pans on their rail. They clang.
     159-208 THE BIRTHDAY CAKE: DO NOT TOUCH, says Mom. Three layers to
             climb; on the top the two big candles light up for him.
             Bonus: somebody has been eating it from behind.
     209-243 THE MILK LAKE: two holes full of milk, a carton between.
   Checkpoints: 108, 161 before the cake, 211 before the milk, 243.
   Signature toy: climbing the fridge on its magnet shelves.
   Secrets: visible = on top of the fridge (heart) · hidden = under the
   sink: drop down the sink or walk in from the right, bump the far end
   (GOLDEN CANDLE) · skill = RUN off the toaster spring onto the high
   cupboard shelf (cake).
   ============================================================ */
KinanLevels.register({
  id: '1-3', world: 1, slot: 3, kind: 'level',
  name: 'THE KITCHEN',
  theme: 2,                 /* the legacy kitchen look */
  cols: 297,
  heights: [
    /* S1 0-26 counter A (a solid block, c9-17) on a flat floor */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S2 27-53 floor pit c34-36 · the sink counter (solid slabs, c39-50) */
    192,192,192,192,192,192,192, null,null,null, 192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S3 54-80 the pantry shelf arch over a 3-wide floor pit (c66-68): jump it, or climb over it */
    192,192,192,192,192,192,192,192,192,192,192,192, null,null,null, 192,192,192,192,192,192,192,192,192,192,192,192,
    /* S4 81-107 the kitchen table + chairs · pit c105-107 (5 floor tiles after the chair: a run-jump over it lands safe) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, null,null,null,
    /* 244-269 THE FRIDGE (c249-253) + counter D · pit c266-268 (5 floor tiles after the counter) */
    192,
    /* 109-158 THE TALL CUPBOARD (solid blocks) and the bowl of dough, on a flat floor */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 159-208 THE BIRTHDAY CAKE (solid blocks) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 209-243 THE MILK LAKE: two pits, 3 wide, 8 and more tiles of floor after each */
    192,192,192,192,192,192,192, null,null,null, 192,192,192,192,192,192,192,192,192, null,null,null, 192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,null,null,null,192,
    /* 270-296 the toaster spring, the cupboard shelf, the back door */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [9, 8, 17, 11],                       /* counter A: 4 tiles high, climb it on the drawer handle */
    [39, 8, 43, 9], [46, 8, 50, 9],       /* the sink counter (the sink is the gap c44-45) */
    [39, 10, 39, 11],                     /* the sink cabinet's back wall: the cabinet opens on the right */
    [84, 10, 85, 11], [98, 10, 99, 11],   /* the two chairs */
    [113, 10, 115, 11], [116, 8, 118, 11], [119, 6, 138, 9], [119, 10, 128, 11],   /* THE TALL CUPBOARD: three drawers, 2 tiles a step; hollow at the bottom, open on the right */
    [126, 5, 127, 5],                     /* a cookie tin on top of it */
    [141, 10, 141, 11], [146, 10, 146, 11], [142, 11, 145, 11],   /* the bowl of dough (all spring between its rims) */
    [166, 10, 202, 10], [166, 11, 196, 11], [171, 8, 197, 9], [176, 6, 192, 7],   /* THE BIRTHDAY CAKE: three layers, 2 tiles each; a bite out of the back of the lowest */
    [220, 10, 223, 11],                   /* the milk carton, lying on its side */
    [236, 10, 237, 11],                   /* a box of cereal */
    [87, 8, 96, 8],                       /* the kitchen table top (3 rows of room under it) */
    [249, 4, 253, 11],                    /* THE FRIDGE: 8 tiles high */
    [255, 8, 260, 11]                     /* counter D: the way down from the fridge */,
    [20, 9, 26, 9], [20, 7, 23, 7], [20, 8, 20, 8]   /* taekwondo (2026-10-28): the spice cupboard over the floor (walk under it); its board door faces right */
  ],
  tiles: {
    gift: [[132, 3, 'candle'], [180, 3, 'candle'], [188, 3, 'candle'], [240, 9, 'candle'],
           [13, 5, 'popper'], [40, 9, 'gold'], [63, 4, 'candle'], [90, 5, 'candle'], [92, 5, 'candle'],
           [251, 2, 'heart'], [281, 2, 'cake']],
    brick: [[131, 3], [133, 3], [239, 9], [241, 9]],
    spring: [[142, 10], [143, 10], [144, 10], [145, 10],   /* the dough */
             [275, 12]],                  /* the toaster, flush with the floor */
    shelf: [[150, 5], [151, 5], [152, 5], [153, 5], [154, 5], [155, 5],   /* the rail with the pans: only the dough throws him up here */
            [7, 10], [8, 10],                                   /* counter A's drawer handle */
            [37, 10], [38, 10],                                 /* the sink counter's drawer */
            [58, 9], [59, 9], [60, 9], [62, 7], [63, 7], [64, 7], [66, 5], [67, 5], [68, 5], [69, 5],
            [71, 7], [72, 7], [73, 7], [75, 9], [76, 9], [77, 9],   /* the pantry arch */
            [245, 10], [246, 10], [247, 8], [248, 8], [246, 6], [247, 6], [248, 6],   /* the fridge magnets: a ladder, 2 tiles per step */
            [280, 5], [281, 5], [282, 5], [283, 5]],              /* the high cupboard shelf (4 wide) */
    board: [[23, 8]]              /* BONUS: hop onto the cupboard's ledge from the right and KICK the board: 2 candles inside */
  },
  talk: [   /* Dad's jokes, the wheeze-laugh, Mom's reactions (tools/dad-lines.mjs) */
    [30, "DAD", "Hi bud, it's Dad on the phone from camp! Why did the cookie go to the... hee... HAHA... the... I can't—", 4.4, "wheeze"],
    [30, "KINAN", "...to the doctor? Because it felt crummy. Dad, that's Grandpa's joke. I'm telling him.", 3.8]
  ],
  foes: [[135, 5, 'toast'], [154, 11, 'egg'], [186, 5, 'cupcake'], [200, 9, 'egg'], [231, 11, 'broccoli'],
         [15, 7, 'toast'], [48, 7, 'egg'], [56, 11, 'egg'], [67, 4, 'carrot'],
         [90, 7, 'toast'], [92, 11, 'egg'], [258, 7, 'egg'], [263, 11, 'broccoli'], [287, 11, 'cupcake']],
  candles: [[3, 11], [4, 11], [7, 9], [8, 9], [10, 7], [11, 7], [16, 7], [17, 7], [20, 11], [21, 11],
            [33, 10], [34, 9], [35, 8], [36, 9], [37, 9], [44, 7], [45, 7], [42, 11], [43, 11], [47, 11], [48, 11],
            [59, 8], [63, 6], [67, 4], [68, 4], [72, 6], [76, 8], [65, 10], [66, 9], [67, 8], [68, 9], [69, 10],
            [88, 7], [94, 7], [89, 11], [91, 11], [93, 11], [95, 11], [104, 10], [105, 9], [106, 8], [107, 9], [108, 10],
            /* up the drawers, along the top, the mouse's kitchen */
            [111, 11], [114, 9], [117, 7], [121, 5], [122, 5], [123, 5], [129, 5], [137, 5], [131, 11], [132, 11], [133, 11], [134, 11],
            /* down into the dough and up to the pans */
            [140, 5], [141, 6], [142, 7], [147, 5], [148, 4], [150, 4], [151, 4], [153, 4], [154, 4], [150, 11], [151, 11],
            /* the cake, layer by layer, and the bite out of its back */
            [167, 9], [168, 9], [172, 7], [173, 7], [177, 5], [178, 5], [183, 4], [185, 4], [190, 5], [195, 7], [198, 11], [199, 11], [200, 11],
            /* over the milk */
            [215, 10], [216, 9], [217, 8], [218, 9], [219, 9], [227, 9], [228, 8], [229, 8], [230, 9],
            [245, 9], [247, 7], [247, 5], [249, 3], [250, 3], [253, 3], [256, 7], [259, 7],
            [265, 10], [266, 9], [267, 8], [268, 9], [269, 10],
            [275, 7], [275, 5], [278, 4], [280, 4], [282, 4], [292, 11], [293, 11],
            [21, 8], [22, 8]],                                    /* behind the cupboard's board */
  secrets: [
    { kind: 'visible', col: 251, row: 2, prize: 'heart' },          /* Secret-1: climb the fridge, bump the block on top */
    { kind: 'hidden', col: 40, row: 9, prize: 'GOLDEN CANDLE' },    /* Secret-2: inside the sink cabinet, far end */
    { kind: 'skill', col: 281, row: 2, prize: 'cake' }              /* Secret-3: RUN off the toaster onto the cupboard shelf */
  ],
  goldenCandle: { col: 40, row: 9 },
  checkpoint: { col: 108, row: 11 },
  flags: [[161, 11], [211, 11], [243, 11]],   /* three more flags: before the cake, before the milk, before the fridge */
  spawn: { col: 2, row: 11 },
  goal: { col: 293, row: 11 }             /* the back door */
});
