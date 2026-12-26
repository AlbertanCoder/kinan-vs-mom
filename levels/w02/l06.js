/* ============================================================
   LEVEL 2-6 · THE CAFETERIA  (World 2 · School · trail stop 7)
   Story bible (World 2 table): "Lunch-tray sleds and pudding puddles."
   Glitchy zapped the lunch line: the trays slide by themselves, the
   pudding is everywhere and the food is walking around.
   Idea (ONE): TRAY-SLED KICKERS. Run up a little tray ramp to its lip and
     fly over a pudding puddle onto LOWER ground, like a sled off a jump:
     the drop makes the jump longer, so the 4- and 5-wide puddles land
     safe. Act 1 also teaches the steep 1:1 tray-return ramps.
   Signature set-piece: THE TRAY SLED RUN (S6-S7): climb the tray-return
     conveyor (a steep ramp, 6 tiles up), ride down it, hit the kicker and
     fly the 5-wide pudding puddle, then a second kicker and a 4-puddle.
   Acts (72 cols each): teach 0-121 (a lunch table to run under, the first
     steep ramp, 2- and 3-puddles, the jello stepping stones) · twist
     72-143 (two kickers over 4-puddles, the salad bar, the counter) ·
     test 194-296 (the tray sled run: 5/5/4 puddles, a runaway lunch cart,
     a paper plane, then the jello reward and the dish-return door).
   Secrets: visible = the ORDER-UP hatch: hop up three wobbly jello
     cubes (1 wide) to the shelf over the hatch (heart, 114,2) · hidden =
     the salad bar's sneeze guard hangs over the floor; bump the far LEFT
     end of its underside (hard hat, 166,7, glints) · skill = the GOLDEN
     CANDLE in the tray stack: walk BACK onto the last jello spring so it
     throws you left onto the tray rack, then bump the gold block in the
     stack of tray-bricks over your head (274,4). A run to the right over
     the spring flies away from it.
   Bubble beats for ER-4 (not wired): c2 "Lunch time! ...Why is the
     pudding MOVING?" · c40 "Tray sledding is NOT allowed. (It's
     allowed.)" · c160 checkpoint: the lunch lady: "Keep your tray
     level, sweetie!" · c291 "Somebody mop the pudding! Not me."
   ENGINE REQUESTS: rideable lunch-tray sleds (slide downhill with
     momentum; today the kickers are plain ramps) · pudding drawn in the
     puddle pits and a sticky pudding floor (the banana-slug slime exists
     but is not authorable) · a 'jello' skin for the spring and for
     1-wide solid blocks · a lunch-lady thrower and food skins
     ('cart', 'egg', 'cupcake', 'broccoli', 'wetsign' stand in).
   LONGER (2026-12-25): the level went from 216 to 297 columns. THE KITCHEN
     (c52-c101): through the swinging doors; wobbly stacks of plates over a
     dish sink full of suds (a sponge and a spring out of it, a drain with
     somebody's candles under the counter); then the lunch belt with three
     order bells over it. THE FLYING TRAYS (c239-c269, flag c240): the
     kicker once more, onto trays that go to and fro over three puddles.
     Pictures of both looks: LONG_ROOMS (index.html).
   ============================================================ */
KinanLevels.register({
  id: '2-6', world: 2, slot: 7, kind: 'level',
  name: 'THE CAFETERIA',
  theme: 27,                /* borrows the restaurant look: an ORDER UP window, checkered tables, hanging lamps */
  cols: 297,
  heights: [
    /* S1 0-26 teach: a lunch table c7-12 (run under or hop on) · the first steep ramp (1:1) c15-21 · 2-puddle c22-23 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, 176,160, 160,160,160, 176,192, null,null, 192,192,192,
    /* S2 27-103 the tray return: 2:1 up c28-33, the top c34-37, 1:1 down c38-40 · 3-puddle c44-46 */
    192, 184,176,168,160,152,144, 144,144,144,144, 160,176,192, 192,192,192, null,null,null, 192,192,192,192,192,
    /* ---- 52-101: THE KITCHEN (2026-12-25) ---- */
    /* 52-62 the swinging doors, a crate of melons */
    192,192,192,192,192,192,192,192,192,192,192,
    /* 63-83 THE DISH SINK: the bottom is two blocks down */
    208,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,208,
    /* 84-101 THE LUNCH BELT, three order bells over it */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,
    /* S3 104-130 the jello stepping stones to the ORDER-UP hatch · a lunch table c117-121 · 4-puddle c124-127 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, null,null,null,null, 192,192,192,
    /* S4 131-157 twist: KICKER 1 (lip c138 at 160) over a 4-puddle c139-142 down to the floor · KICKER 2 (lip c151) · 4-puddle c152-155 */
    192,192,192,192, 184,176,168,160, null,null,null,null, 192,192,192,192,192,192,192, 184,176, null,null,null,null, 192,192,
    /* S5 158-184 checkpoint · the salad bar's sneeze guard c166-171 · the serving counter c173-178 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S6 185-211 THE TRAY SLED RUN: the conveyor (1:1 up to 96) c186-191, the top, 1:1 down, KICKER 3 (lip c200 at 128), 5-puddle c201-205, landing at 176 */
    192, 176,160,144,128,112,96, 96,96, 112,128,144, 144,144, 136,128, null,null,null,null,null, 176,176,176,176,176, 192,
    /* S7 212-238 KICKER 4 (lip c218 at 176) · 5-puddle c219-223 · 4-puddle c230-233 */
    192,192,192,192,192, 184,176, null,null,null,null,null, 192,192,192,192,192,192, null,null,null,null, 192,192,192,192,192,
    /* S8 270-296 reward: the tray rack (skill), the jello spring, the dish-return door */

    /* ---- 239-269: THE FLYING TRAYS (2026-12-25) ---- */
    /* 239-246 the kicker */
    192,192,192,192,192,192,184,176,
    /* 247-265 three puddles, three trays, two dry tiles between them */
    null,null,null,null,null,192,192,null,null,null,null,null,192,192,null,null,null,null,null,
    /* 266-269 down on the dry side */
    192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [7, 9, 12, 9],                        /* S1 a lunch table: run under it, or hop on top */
    [107, 9, 107, 9], [109, 7, 109, 7], [111, 5, 111, 5],   /* S3 three wobbly jello cubes (1 wide) up to the hatch */
    [117, 9, 121, 9],                       /* S3 a second lunch table */
    [166, 7, 171, 7],                     /* S5 the salad bar's sneeze guard (its far-left underside hides a hard hat) */
    [173, 10, 178, 11], /* S5 the serving counter */
      /* the swinging doors, a crate of melons */ [57, 10, 58, 11],
      /* the counter */ [77, 10, 83, 12], [82, 13, 83, 13]
    ],
  open: [[3, 13, 5, 13]],   /* SLAM SPOT (butt slam, 2026-10-29): the pocket under the cracked boards, solid floor under it */
  tiles: {
    crack: [[3, 12], [4, 12], [5, 12]],   /* SLAM SPOT: cracked floorboards over a pocket of candles (a bonus, never needed) */
    gift: [[10, 6, 'popper'], [35, 6], [146, 8], [166, 7, 'hat'], [189, 5], [226, 8, 'heart'], [274, 4, 'gold'],
      /* the swinging doors, a crate of melons */ [55, 8, 'candle'],
      /* the counter */ [80, 6, 'heart'],
      /* THE LUNCH BELT, three order bells over it */ [99, 8, 'candle'],
      /* three puddles, three trays, two dry tiles between them */ [256, 3, 'cake'],
      /* down on the dry side */ [268, 7, 'candle']
    ],
    brick: [[34, 6], [36, 6], [174, 6], [175, 6], [176, 6],
            [273, 4], [275, 4], [276, 4]],                     /* S8 the tray stack over the rack (the golden candle block sits in it at c274) */
    spring: [[281, 12],
      /* THE DISH SINK */ [74, 14]
    ],                                         /* S8 the jello spring: walk back onto it to fly left onto the rack */
    shelf: [[113, 3], [114, 3], [115, 3],                          /* S3 the shelf over the ORDER-UP hatch */
            [271, 7], [272, 7], [273, 7], [274, 7], [275, 7], [276, 7], [277, 7], [278, 7], [279, 7], [280, 7],
      /* THE DISH SINK */ [70, 11], [71, 11]
    ]   /* S8 the tray rack: the spring throws you onto its right end */
  },
  /* nothing stands on the kickers (S4) or waits at a puddle's landing; the cart on the conveyor rolls toward you */
  talk: [   /* Dad's jokes, the wheeze-laugh, Mom's reactions (tools/dad-lines.mjs) */
    [30, "DAD", "Driving back from camp, bud! Why is the cafeteria clock always slow? It goes back four seconds. The cook didn't laugh either.", 5.2],
    [30, "KINAN", "Back for seconds. Like second helpings! ...Dad, the lunch lady laughed. That's a first.", 5.8]
  ],
  foes: [[11, 8, 'egg'],
         [36, 8, 'cupcake'],
         [119, 8, 'cart'],
         [176, 9, 'cupcake'], [164, 11, 'broccoli'],
         [192, 5, 'cart'], [196, 3, 'plane'],
         [214, 11, 'egg'], [237, 11, 'toast'],
         [287, 11, 'wetsign'],
      /* THE DISH SINK */ [69, 13, 'egg'],
      /* THE LUNCH BELT, three order bells over it */ [95, 11, 'cupcake']
    ],
  candles: [[3, 13], [4, 13], [5, 13],[3, 11], [4, 11], [8, 11], [9, 11], [10, 11], [11, 11],
            [15, 10], [16, 9], [17, 9], [18, 9], [19, 9], [21, 10], [22, 9], [23, 9], [24, 10],
            [29, 10], [31, 9], [33, 8], [43, 10], [44, 9], [45, 8], [46, 9], [47, 10],
            [107, 8], [109, 6], [111, 4], [113, 2], [115, 2], [118, 11], [119, 11], [120, 11],
            [123, 10], [124, 9], [125, 8], [126, 8], [127, 9], [128, 10],
            [136, 9], [138, 8], [139, 7], [140, 6], [141, 6], [142, 7], [143, 9],
            [151, 9], [152, 8], [153, 7], [154, 7], [155, 8], [156, 9],
            [167, 6], [168, 6], [169, 6], [170, 6], [163, 11], [164, 11],
            [187, 9], [189, 7], [191, 5], [192, 5], [193, 5], [195, 6],
            [200, 6], [201, 5], [202, 4], [203, 4], [204, 5], [205, 6], [207, 9], [208, 9],
            [218, 9], [219, 8], [220, 7], [221, 7], [222, 8], [223, 9],
            [229, 10], [230, 9], [231, 8], [232, 8], [233, 9], [234, 10],
            [277, 11], [278, 11], [273, 6], [275, 6], [278, 6], [279, 6], [289, 11], [290, 11], [291, 11],
      /* the swinging doors, a crate of melons */ [53, 11], [54, 11], [57, 9], [58, 9], [60, 11], [61, 11],
      /* THE DISH SINK */ [65, 13], [67, 13], [70, 10], [71, 10], [76, 13], [66, 7], [70, 6], [74, 7],
      /* the counter */ [78, 13], [79, 13], [80, 13], [81, 13], [79, 9],
      /* THE LUNCH BELT, three order bells over it */ [86, 11], [88, 9], [90, 11], [92, 9], [94, 11], [96, 9], [99, 11], [100, 11],
      /* the kicker */ [242, 11], [243, 11], [246, 8],
      /* three puddles, three trays, two dry tiles between them */ [248, 6], [249, 5], [250, 5], [251, 6], [255, 6], [256, 6], [257, 6], [262, 6], [263, 6], [264, 7],
      /* down on the dry side */ [267, 10], [268, 11], [269, 11]
    ],
  flags: [
      /* the kicker */ [240, 11]
  ],
  /* 2026-12-25: stacks of plates that give way over the sink; trays that slide by themselves over the puddles */
  rides: [['crumb', 65, 9, 2, 50, 'tray'], ['crumb', 69, 8, 2, 50, 'tray'], ['crumb', 73, 9, 2, 50, 'tray'],
          ['drift', 248, 9, 3, 2, 220, 0, 'tray'], ['drift', 255, 8, 3, 2, 220, 0.3, 'tray'], ['drift', 262, 9, 3, 2, 220, 0.6, 'tray']],
  belts: [[86, 97, 12, 0.9]],
  /* the bells for the lunches, and a word for a dive in the sink */
  play: [{ at: [[88, 7, 88, 9], [92, 7, 92, 9], [96, 7, 96, 9]], say: ['SOUP!', 'PIZZA!', 'JELLO!'], tone: 'ding', end: 'ORDER UP! LUNCH FOR THREE!' },
         { at: [[64, 13, 75, 13]], say: 'SPLASH! SO MANY SUDS!', tone: 'splash' }],
  secrets: [
    { kind: 'visible', col: 114, row: 2, prize: 'heart' },                          /* the shelf over the ORDER-UP hatch */
    { kind: 'hidden', col: 166, row: 7, prize: 'hat', glint240: true },              /* the sneeze guard's far-left underside */
    { kind: 'skill', col: 274, row: 4, prize: 'GOLDEN CANDLE' }                     /* the gold block in the tray stack over the rack */
  ],
  goldenCandle: { col: 274, row: 4 },
  checkpoint: { col: 160, row: 11 },
  spawn: { col: 2, row: 11 },
  goal: { col: 294, row: 11 }             /* the dish-return door */
});
