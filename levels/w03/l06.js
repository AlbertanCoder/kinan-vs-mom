/* ============================================================
   LEVEL 3-6 · THE HYDRO VAC YARD  (World 3 · Robin's oilfield · trail stop 7)
   Story bible (World 3 table): "Robin's hydro-vac suction lifts Kinan
   to high ledges." The moose has wandered off, and the lease road ends
   at the yard where Robin's crew parks the hydro-vac trucks. A hydro
   vac digs with water and sucks the mud up a giant hose, which is way
   safer than a shovel when there are pipes in the ground. Glitchy
   zapped the yard: every hose is sucking, and the trucks are parked
   wall to wall. Robin wants Kinan to wait in the truck; Kinan rides
   the hoses instead.
   Idea (ONE): SUCTION HOSES. A hose hangs down beside every truck;
     walk in under its nozzle and the suction pulls Kinan straight up
     the hose (a pad inside it) and drops him on the high ledge beside
     it. Act 1: the trucks are too tall to jump, so the hoses are the
     way up (no pits, and daylighting holes you can hop out of). Act 2:
     Robin's own truck, its boom over a 4-wide slurry pit, then a hose
     on top of a trailer (two lifts in a row). Act 3: a hose lifts you
     onto a gantry over a 5-wide slurry pit, then the wash bay.
   Acts (thirds): 0-71 teach (truck A and its hose, the daylighting
     holes, the shop roof, THE SPOIL PILE, a 3-wide pit) · 72-143 twist
     (the excavation BOWL, ROBIN'S TRUCK and its boom over a 4-wide
     slurry pit, the checkpoint, hose on hose up the vac tower) ·
     144-215 test (the gantry over a 5-wide pit, the wash bay, a 4-wide
     pit, the vac tank on its stand and the yard gate).
   Signature set-piece: ROBIN'S TRUCK (S4-S5): the hose hanging into
     the excavation lifts you onto the truck's red debris tank; run
     along it and out along the boom over the slurry pit.
   Secrets: visible = THE BOOM TIP (S5): a work lamp hangs under the
     end of the boom, right over the slurry pit; don't jump at the tip,
     drop onto the lamp, then hop across (heart + candles, 168,5) · hidden = THE SPOIL PILE (S3): the vac sucked up
     something shiny with that mud; it glints in the air over the pile,
     jump up into it from the top (GOLDEN CANDLE, 68,5) · skill = THE
     VAC TANK LADDER (S8): two-wide rungs, left then right, then a
     running jump onto the tank up on its stand (hat, 287,2).
   Look: borrows the Hydro Vac Yard (theme 15): the shop with its SHOP
     sign and the row of vac trucks behind, concrete ground, red
     bricks. The trucks' tanks are red toy bricks on concrete chassis,
     so toyBricks keeps them whole.
   Bubble beats for ER-4 (not wired): c2 Robin: "Wait in the truck,
     bud. I mean it this time." · c8 "A GIANT VACUUM. I need one for
     my room." · c68 "The vac sucked up something shiny with that mud."
     · c147 Robin: "That's my truck! Don't touch the... okay, ride it." ·
     c175 checkpoint, Robin: "What do you call a hydro-vac that tells
     jokes? A real sucker for a punchline." · c293 "Robin, can I drive
     it?" "No."
   ENGINE REQUESTS: real suction (an up-draft column that lifts Kinan
     while he stands in it, with a whoosh; today a spring pad inside a
     hose) and a hose skin for the hose walls · a hydro-vac truck prop
     (wheels, tank, boom) · slurry drawn in the pits · the age-3 memory
     gift (the Rescue Pups fire truck in Robin's lunch box) could sit in
     Robin's truck cab at c162 here, unless 3-1..3-4 already hold it ·
     Robin's dad-joke pickup · bubbles ER-4.
   LONGER (2026-12-25): the level went from 216 to 297 columns. THE DIG
     (c80-c127): three valves to jump on, and what the hoses found flies
     through a glass hose over his head; then the hole they dig politely,
     under steel plates, with five lost things in its wall; then a hose up
     to a ledge. HOSE TO HOSE (c237-c269, flag c238): the suction of one
     hose throws a running boy just as far as the next one. Pictures of both
     looks: LONG_ROOMS (index.html).
   ============================================================ */
KinanLevels.register({
  id: '3-6', world: 3, slot: 7, kind: 'level',
  name: 'THE HYDRO VAC YARD',
  pipesSolid: false,        /* its pipes are the hose tops and the pipes in the dug holes: markers, not risers (Shad 2026-10-29) */
  theme: 15,                /* the Hydro Vac Yard: the shop, a row of vac trucks, concrete ground, red bricks */
  toyBricks: true,          /* the trucks' tanks are red bricks: they never break */
  cols: 297,
  heights: [
    /* S1 0-26 the yard gate · HOSE A (c8-10) beside TRUCK A (c11-20) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S2 27-53 two daylighting holes (c30-32, c39-41; you can hop out) · HOSE B (c45-47) up to the shop roof */
    192,192,192,null,null,null,192,192,192,192,192,192,null,null,null,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S3 54-128 the shop roof, steps down · THE SPOIL PILE (MESA c62-73) · a 3-wide slurry pit c76-78 */
    192,192,192,192,192,192,192,192,184,176,168,160,160,160,160,160,160,160,176,192,192,192,null,null,null,192,
    /* ---- 80-127: THE DIG (2026-12-25) ---- */
    /* 80-99 three valves for the glass hose */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 100-117 THE DIG under the steel plates: five lost things in the wall */
    208,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,208,
    /* 118-127 a hose and a ledge */
    192,192,192,192,192,192,192,192,192,192,
    192,
    /* S4 129-155 the excavation BOWL (c130-142) · HOSE C (c146-148) · ROBIN'S TRUCK (c149-164) */
    192,200,208,216,224,224,224,224,224,224,224,216,208,200,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S5 156-182 the cab, the boom (to c166) over the 4-wide slurry pit c167-170 · checkpoint · HOSE D (c181-183) */
    192,192,192,192,192,192,192,192,192,192,192,null,null,null,null,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S6 183-209 the trailer and HOSE E (c187-189) up the vac tower (c190-193) · HOSE F (c199-201) onto the gantry over the 5-wide pit c203-207 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,null,null,null,null,null,192,192,
    /* S7 210-236 the wash bay roof, steps down · a 4-wide slurry pit c226-229 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,null,null,null,null,192,192,192,192,192,192,192,
    /* S8 270-296 reward: THE VAC TANK LADDER (skill), the vac tank on its stand, the yard gate */

    /* ---- 237-269: HOSE TO HOSE (2026-12-25) ---- */
    /* 237-269 pit, hose, pit, hose, pit: run, and every hose throws him to the next */
    192,192,192,192,192,192,192,null,null,null,null,null,192,192,192,null,null,null,null,null,192,192,192,192,null,null,null,null,192,192,192,192,
    192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [8, 4, 8, 9],                         /* HOSE A: the hose hangs to row 9; walk in under its nozzle */
    [11, 9, 17, 11], [18, 10, 20, 11],    /* TRUCK A: chassis and cab base */
    [30, 14, 32, 14], [39, 14, 41, 14],   /* the daylighting holes' floors (2 deep, hop out) */
    [45, 3, 45, 9],                       /* HOSE B */
    [48, 5, 58, 11], [59, 8, 59, 11], [60, 10, 60, 11],   /* the shop (7 tall) and steps down its far side */
    [146, 3, 146, 9],                       /* HOSE C, hanging into the excavation */
    [149, 8, 160, 11], [161, 10, 164, 11],   /* ROBIN'S TRUCK: chassis and cab base */
    [181, 3, 181, 9],                     /* HOSE D */
    [184, 7, 189, 11],                    /* the vac trailer (5 tall) */
    [187, 0, 187, 4],                     /* HOSE E, hanging down onto the trailer roof */
    [190, 3, 193, 11], [194, 6, 194, 11], [195, 9, 195, 11],   /* the vac tower (9 tall) and steps down */
    [199, 3, 199, 9],                     /* HOSE F */
    [202, 5, 202, 11], [203, 5, 208, 5],  /* the gantry: its leg and its deck over the 5-wide pit */
    [209, 5, 215, 11], [216, 8, 216, 11], [217, 10, 217, 11],   /* the wash bay (7 tall) and steps down */
    [285, 3, 288, 4], /* the vac tank up on its stand (walk under it) */
      /* three valves for the glass hose */ [84, 11, 85, 11], [89, 10, 90, 11], [94, 9, 95, 11],
      /* THE DIG under the steel plates */ [104, 11, 114, 11],
      /* a hose and a ledge */ [120, 3, 120, 9]
    ],
  open: [[3, 13, 5, 13], [22, 13, 24, 13]],   /* SLAM SPOTS (butt slam, 2026-10-29): the pockets under the cracked boards, solid floor under them */
  tiles: {
    crack: [[3, 12], [4, 12], [5, 12], [22, 12], [23, 12], [24, 12]],   /* SLAM SPOTS: cracked floorboards over pockets of candles (bonuses, never needed) */
    gift: [[4, 8, 'popper'], [15, 2], [53, 1], [68, 5, 'gold'], [155, 1], [192, 0], [220, 8, 'heart'], [274, 8],
      /* three valves for the glass hose */ [97, 7, 'candle'],
      /* a hose and a ledge */ [125, 3, 'heart'],
      /* pit, hose, pit, hose, pit */ [254, 2, 'cake'], [268, 8, 'candle']
    ],
    brick: [
      /* TRUCK A's tank */ [11, 6], [12, 6], [13, 6], [14, 6], [15, 6], [16, 6], [17, 6],
                           [11, 7], [12, 7], [13, 7], [14, 7], [15, 7], [16, 7], [17, 7],
                           [11, 8], [12, 8], [13, 8], [14, 8], [15, 8], [16, 8], [17, 8],
      /* its cab */        [18, 8], [19, 8], [20, 8], [18, 9], [19, 9], [20, 9],
      /* ROBIN'S TRUCK's tank */
      [149, 5], [150, 5], [151, 5], [152, 5], [153, 5], [154, 5], [155, 5], [156, 5], [157, 5], [158, 5], [159, 5], [160, 5],
      [149, 6], [150, 6], [151, 6], [152, 6], [153, 6], [154, 6], [155, 6], [156, 6], [157, 6], [158, 6], [159, 6], [160, 6],
      [149, 7], [150, 7], [151, 7], [152, 7], [153, 7], [154, 7], [155, 7], [156, 7], [157, 7], [158, 7], [159, 7], [160, 7],
      /* its cab */        [161, 8], [162, 8], [163, 8], [164, 8], [161, 9], [162, 9], [163, 9], [164, 9]
    ],
    spring: [[9, 12], [10, 12],           /* the suction inside each hose */
             [46, 12], [47, 12],
             [147, 12], [148, 12],
             [182, 12], [183, 12],
             [188, 7], [189, 7],          /* HOSE E sucks from the trailer roof */
             [200, 12], [201, 12],
      /* a hose and a ledge */ [121, 12], [122, 12],
      /* pit, hose, pit, hose, pit */ [250, 12], [259, 12]
    ],
    shelf: [[161, 5], [162, 5], [163, 5], [164, 5], [165, 5], [166, 5],   /* the boom, out over the cab */
            [167, 6], [168, 6],                                         /* the work lamp hanging under the boom tip, over the pit (visible secret) */
            [282, 9], [283, 9], [280, 6], [281, 6],
      /* a hose and a ledge */ [123, 6], [124, 6], [125, 6], [126, 6],
      /* pit, hose, pit, hose, pit */ [253, 5], [254, 5], [255, 5]
    ]                    /* THE VAC TANK LADDER (skill) */
  },
  pipes: [[8, 3], [31, 13], [40, 13], [45, 2], [136, 13], [138, 13], [146, 2], [181, 2], [199, 2]],   /* hose tops and the buried pipes the vac dug up */
  /* cones walk the yard, mud blobs split when stomped, mosquitoes hang over the wash bay; nothing walks into a hose */
  foes: [[24, 11, 'cone'],
         [36, 11, 'mud'],
         [67, 9, 'mud'],
         [135, 13, 'mud'], [153, 4, 'mosquito'],
         [178, 11, 'cone'], [174, 7, 'crow'],
         [197, 8, 'mosquito'], [206, 11, 'cone'],
         [223, 11, 'cone'], [233, 8, 'mosquito'], [235, 11, 'mud'],
         [277, 11, 'cone'],
      /* three valves for the glass hose */ [92, 11, 'mud'],
      /* THE DIG under the steel plates */ [109, 10, 'cone']
    ],
  candles: [[3, 13], [4, 13], [5, 13], [22, 13], [23, 13], [24, 13],[3, 11], [4, 11], [9, 10], [9, 8], [10, 6], [12, 5], [13, 5], [15, 5], [16, 5], [22, 11], [23, 11],
            [30, 13], [31, 13], [32, 13], [35, 11], [37, 11], [39, 13], [40, 13], [41, 13], [46, 10], [46, 8], [47, 6], [50, 4], [52, 4], [55, 4], [57, 4],
            [63, 9], [64, 8], [66, 8], [70, 8], [75, 10], [76, 9], [77, 8], [78, 9], [79, 10],
            [133, 13], [134, 13], [137, 13], [139, 13], [147, 10], [147, 8], [148, 6], [150, 4], [152, 4], [156, 4], [158, 4], [160, 4],
            [162, 4], [164, 4], [166, 4], [167, 5], [169, 5], [170, 6], [171, 8], [172, 10],
            [173, 11], [174, 11], [182, 10], [182, 8], [185, 6], [186, 6], [188, 5], [188, 3], [189, 1], [191, 2], [193, 2],
            [197, 11], [198, 11], [200, 10], [200, 8], [201, 6], [203, 4], [205, 4], [207, 4], [210, 4], [212, 4], [214, 4],
            [219, 11], [220, 11], [225, 10], [226, 9], [227, 8], [228, 8], [229, 9], [230, 10],
            [282, 8], [283, 8], [280, 5], [281, 5], [286, 2], [288, 2], [291, 11], [292, 11],
      /* three valves for the glass hose */ [82, 11], [87, 8], [92, 7], [87, 11], [92, 11], [97, 11],
      /* THE DIG under the steel plates */ [103, 13], [107, 13], [111, 13], [115, 13], [106, 9], [112, 9],
      /* a hose and a ledge */ [121, 9], [121, 7], [124, 5], [126, 5],
      /* pit, hose, pit, hose, pit */ [240, 11], [241, 11], [246, 8], [247, 8], [250, 9], [253, 4], [255, 4], [257, 6], [262, 3], [264, 2], [266, 4], [267, 7]
    ],
  flags: [
      /* pit, hose, pit, hose, pit */ [238, 11]
  ],
  /* 2026-12-25: the valves of the glass hose, the lost things in the hole */
  play: [{ at: [[84, 9, 85, 10], [89, 8, 90, 9], [94, 7, 95, 8]], say: ['A BOOT!', 'A DUCK!', 'A TEDDY!'], tone: 'slurp', how: 'land', end: 'WHO LOST ALL THIS?' },
         { at: [[104, 12, 105, 13], [106, 12, 107, 13], [108, 12, 109, 13], [111, 12, 112, 13], [113, 12, 114, 13]], say: ['A SPOON!', 'A KEY!', 'A BONE!', 'A TEAPOT!', 'A SOCK!'], tone: 'ding', end: 'DIG LIKE A PRO!' }],
  secrets: [
    { kind: 'visible', col: 168, row: 5, prize: 'heart+candles' },                /* the work lamp under the boom tip, over the slurry pit */
    { kind: 'hidden', col: 68, row: 5, prize: 'GOLDEN CANDLE', glint240: true },  /* in the air over the spoil pile */
    { kind: 'skill', col: 287, row: 2, prize: 'hat' }                             /* up the vac tank ladder onto the tank */
  ],
  goldenCandle: { col: 68, row: 5 },
  checkpoint: { col: 175, row: 11 },
  spawn: { col: 2, row: 11 },
  goal: { col: 293, row: 11 }             /* the yard gate */
});
