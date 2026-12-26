/* ============================================================
   LEVEL 2-5 · THE GYM  (World 2 · School · trail stop 5)
   Story bible (World 2 table): "Fire-safety obstacle course with a
   brick fire-truck ladder." Glitchy set off every bell in the school,
   so the gym class is running the fire drill as an obstacle course.
   Idea (ONE): SPRINGBOARDS. In World 1 springs were a reward at the end
     of a level; here the gym springboards are ON the main path: vault the
     boxes, bounce up to the balance beam, and fly over the big walls.
   Signature set-piece: THE BRICK FIRE TRUCK (S4): a fire truck built
     out of toy bricks; its ladder (jump-through rungs) climbs to the
     rescue window, where a heart waits.
   Acts (63 cols each): teach 0-124 (a vault box with a springboard in
     front, "stay low" under the smoke, the springboard to the balance
     beam) · twist 125-187 (springboard at the lip of a 4-pit with a wall
     behind it, a 4-pit, the fire truck, the big vault) · test 188-290
     (springboard at the lip of a 5-pit with a 6-tall wall behind it, a
     paper plane over the runway, a 4-pit, then the calm springboard
     reward screen and the exit door).
   Secrets: visible = the rescue window at the top of the truck's ladder
     (heart + candles, 160,2) · hidden = the BIG VAULT BOX's back wall:
     vault it, turn round and walk into its bottom corner (GOLDEN
     CANDLE, 181,11, glints) · skill = the last springboard throws you
     PAST the high shelf; let go of RUN or steer back to land on it,
     then jump to the gift above it (cake, 271,1).
   Bubble beats for ER-4 (not wired): c2 "Fire drill! Walk, don't run!
     ...Okay, run." · c30 "Stay LOW under the smoke!" · c148 Milo: "I
     built the fire truck! Climb the ladder!" · c171 checkpoint · c286
     "Everybody out! Line up by the door!"
   ENGINE REQUESTS: a springboard skin for the gym (the spring tile) ·
     smoke puffs (a 'smoke' flyer skin; ghosts stand in) · a dodgeball
     thrower type for the gym teacher (teacher throws pencils today) ·
     this level's bricks should draw red (fire truck) — palette pass M6.
   LONGER (2026-12-25): the level went from 189 to 291 columns. HOOPS AND
     FOAM (c57-c118): he is the ball: two springboards throw him through two
     hoops, the diving board drops him through the third into the foam pit;
     over the pit three swings go to a bell and a hat. THREE SPRINGBOARDS
     (c224-c263, flag c225): short (let go in the air), long (over the
     mats), high (stop on the beam for a heart). `play` = what sounds when
     he touches it; the pictures of both looks are in LONG_ROOMS
     (index.html).
   ============================================================ */
KinanLevels.register({
  id: '2-5', world: 2, slot: 5, kind: 'level',
  name: 'THE GYM',
  theme: 24,                /* borrows the indoor arena look: banners, a gallery of spectators, a shiny floor */
  cols: 291,
  heights: [
    /* S1 0-26 teach: warm-up, a hop box, THE FIRST SPRINGBOARD in front of a 4-tall vault box */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S2 27-53 the smoke crawl c30-36 · 2-pit c42-43 · springboard c47 to the balance beam over a 3-pit c49-51 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, null,null, 192,192,192,192,192, null,null,null, 192,192,
    /* S3 54-142 breath · springboard at the lip c128, 4-pit c129-132, 5-tall wall c133-134 */
    192,192,192,
    /* ---- 57-118: HOOPS AND FOAM: he is the ball (2026-12-25) ---- */
    /* 57-64 the ball cart */
    192,192,192,192,192,192,192,192,
    /* 65-79 the first hoop: the springboard throws him through it (say: SWISH!) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 80-87 the second hoop, higher up */
    192,192,192,192,192,192,192,192,
    /* 88-93 two stacks of mats to the diving board */
    192,192,192,192,192,208,
    /* 94-108 THE FOAM PIT: a soft landing with two springs in it; over it three swings go to the bell */
    224,224,224,224,224,224,224,224,224,224,224,224,224,224,208,
    /* 109-118 the climbing wall: the bell at the top; under it lockers with a loose board (POW: a kick) and somebody's candles */
    192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192, null,null,null,null, 192,192,192,192,192,192,192,192,192,192,
    /* S4 143-169 4-pit c143-146 · THE BRICK FIRE TRUCK c150-163 and its ladder · a long runway after the cab */
    null,null,null,null, 192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S5 170-196 checkpoint · the BIG VAULT (springboard c175, box c178-181) · the mat pile (BROW c190-196) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, 184,176, 176,176,176, 184,192,
    /* S6 197-223 test: springboard at the lip c200, 5-pit c201-205, 6-tall wall c206-207, a 10-tile runway · 4-pit c218-221 */
    192,192,192,192, null,null,null,null,null, 192,192,192,192,192,192,192,192,192,192,192,192, null,null,null,null, 192,192,
    /* S7 264-290 reward: the skill springboard, a bonus springboard, the exit door */

    /* ---- 224-263: THREE SPRINGBOARDS: short, long, high (2026-12-25) ---- */
    /* 224-236 SHORT: let go of → in the air, the mat is close */
    192,192,192,192,192,null,null,null,null,null,192,192,192,
    /* 237-243 LONG: over the wall of mats */
    null,null,null,null,null,192,192,
    /* 244-252 HIGH: fly by below, or stop on the beam for the heart */
    192,192,192,192,null,null,null,null,null,
    /* 253-263 the last mats */
    192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [16, 10, 17, 11],                     /* S1 the hop box (2 high) */
    [23, 8, 24, 11],                      /* S1 the vault box (4 high): the springboard is the way over */
    [30, 10, 36, 10],                     /* S2 the smoke: a low ceiling, crawl under it (or hop on top) */
    [133, 7, 134, 11],                      /* S3 the wall behind the 4-pit (5 high) */
    [178, 8, 181, 11],                    /* S5 THE BIG VAULT BOX (its bottom-right corner hides the golden candle) */
    [206, 6, 207, 11], /* S6 the wall behind the 5-pit (6 high) */
      /* the ball cart */ [62, 11, 63, 11],
      /* two stacks of mats to the diving board */ [89, 10, 90, 11], [91, 8, 93, 13],
      /* the climbing wall */ [114, 9, 118, 9], [114, 10, 114, 10], [118, 10, 118, 11],
      /* LONG */ [242, 7, 243, 11]
    ],
  tiles: {
    board: [
      /* the climbing wall */ [114, 11]
    ],
    gift: [[9, 8, 'popper'], [39, 8], [121, 8], [181, 11, 'gold'], [186, 8], [213, 8, 'heart'], [271, 1, 'cake'], [283, 8],
      /* the first hoop */ [77, 8, 'candle'],
      /* the climbing wall */ [111, 2, 'hat'],
      /* HIGH */ [251, 2, 'heart'],
      /* the last mats */ [261, 8, 'candle']
    ],
    brick: [
      [8, 8], [10, 8], [120, 8], [122, 8],
      /* THE BRICK FIRE TRUCK: the body (3 high) and the cab (4 high), all toy bricks. Nothing can bump them from below. */
      [150, 9], [151, 9], [152, 9], [153, 9], [154, 9], [155, 9], [156, 9], [157, 9], [158, 9], [159, 9],
      [150, 10], [151, 10], [152, 10], [153, 10], [154, 10], [155, 10], [156, 10], [157, 10], [158, 10], [159, 10],
      [150, 11], [151, 11], [152, 11], [153, 11], [154, 11], [155, 11], [156, 11], [157, 11], [158, 11], [159, 11],
      [160, 8], [161, 8], [162, 8], [163, 8], [160, 9], [161, 9], [162, 9], [163, 9],
      [160, 10], [161, 10], [162, 10], [163, 10], [160, 11], [161, 11], [162, 11], [163, 11],
      /* the first hoop */ [76, 8], [78, 8]
    ],
    spring: [[21, 12], [47, 12], [128, 12], [175, 12], [200, 12], [268, 12], [278, 12],
      /* the first hoop */ [66, 12],
      /* the second hoop, higher up */ [81, 12],
      /* THE FOAM PIT */ [99, 14], [104, 14],
      /* SHORT */ [228, 12], [236, 12],
      /* HIGH */ [247, 12]
    ],   /* springboards, flush with the floor */
    shelf: [[49, 6], [50, 6], [51, 6], [52, 6], [53, 6], [54, 6], [55, 6], [56, 6],      /* S2 the balance beam */
            [153, 7], [154, 7], [156, 5], [157, 5], [158, 3], [159, 3], [160, 3], [161, 3],       /* S4 the fire truck's ladder and the rescue window */
            [270, 4], [271, 4], [272, 4],
      /* the climbing wall */ [110, 6], [111, 6], [112, 6], [114, 8], [115, 8],
      /* HIGH */ [250, 5], [251, 5], [252, 5]
    ]                                                 /* S7 the high shelf (skill) */
  },
  pipes: [[165, 11]],                      /* the fire hydrant by the truck */
  foes: [[13, 11, 'cone'],
         [33, 7, 'ghost'],
         [123, 11, 'ball'],
         [167, 11, 'ball'], [162, 7, 'teacher'],
         [193, 10, 'bully'], [187, 5, 'plane'],
         [215, 11, 'ball'], [211, 6, 'plane'],
      /* the first hoop */ [78, 11, 'ball']
    ],
  candles: [[4, 11], [5, 11], [6, 11], [16, 9], [17, 9],
            [21, 9], [22, 7], [23, 6], [24, 6], [25, 7], [26, 9],
            [31, 11], [32, 11], [33, 11], [34, 11], [35, 11],
            [41, 10], [42, 9], [43, 9], [44, 10], [47, 9], [48, 7], [49, 5], [51, 5], [53, 5], [55, 5],
            [128, 9], [129, 6], [130, 4], [131, 3], [132, 3], [133, 4], [134, 4], [135, 6], [136, 8], [137, 10],
            [142, 9], [143, 8], [144, 7], [145, 7], [146, 8], [147, 9],
            [153, 6], [154, 6], [156, 4], [157, 4], [168, 11], [169, 11],
            [175, 9], [176, 6], [177, 5], [178, 4], [179, 4], [180, 4], [181, 5], [182, 7], [183, 11], [184, 11],
            [191, 10], [192, 10], [193, 9], [194, 10],
            [200, 9], [201, 6], [202, 4], [203, 3], [204, 2], [205, 2], [206, 3], [207, 3], [208, 5], [209, 7], [210, 9],
            [217, 9], [218, 8], [219, 7], [220, 7], [221, 8], [222, 9],
            [268, 9], [269, 7], [270, 3], [272, 3],
            [278, 9], [279, 7], [280, 5], [281, 5], [282, 7], [285, 11], [286, 11],
      /* the ball cart */ [58, 11], [59, 11], [62, 9], [63, 9],
      /* the first hoop */ [67, 8], [68, 5], [69, 3], [70, 2], [71, 2], [73, 5], [74, 7],
      /* the second hoop, higher up */ [82, 8], [83, 5], [84, 3], [85, 2], [86, 4], [87, 6],
      /* two stacks of mats to the diving board */ [89, 9], [91, 7], [92, 7],
      /* THE FOAM PIT */ [96, 13], [97, 13], [101, 13], [102, 13], [106, 13], [97, 4], [102, 4], [107, 4],
      /* the climbing wall */ [110, 5], [115, 11], [116, 11], [117, 11],
      /* SHORT */ [228, 8], [229, 5], [230, 3], [231, 2], [232, 2], [233, 4], [234, 7],
      /* LONG */ [237, 7], [238, 4], [239, 2], [240, 2], [241, 2], [242, 3], [243, 4],
      /* HIGH */ [245, 11], [248, 7], [249, 5], [254, 5], [255, 8],
      /* the last mats */ [257, 11], [258, 11], [259, 11]
    ],
  flags: [
      /* SHORT */ [225, 11]
  ],
  /* 2026-12-25: three swings over the foam pit */
  rides: [['swing', 97, 0, 6, 2, 24, 150, 0, 'wood'], ['swing', 102, 0, 6, 2, 24, 150, 0.33, 'wood'], ['swing', 107, 0, 6, 2, 24, 150, 0.66, 'wood']],
  /* three hoops to fall through (he is the ball) and the bell over the climbing wall */
  play: [{ at: [[73, 4, 74, 6], [85, 3, 87, 4], [95, 7, 96, 9]], say: ['SWISH!', 'SWISH!', 'SPLOOSH!'], tone: 'swish', how: 'fall', end: 'THREE HOOPS! WHAT A BALL!' },
         { at: [[112, 3, 113, 5]], say: 'DING DING DING!', tone: 'bell' }],
  secrets: [
    { kind: 'visible', col: 160, row: 2, prize: 'heart+candles' },                  /* the rescue window at the top of the ladder */
    { kind: 'hidden', col: 181, row: 11, prize: 'GOLDEN CANDLE', glint240: true },  /* the back corner of the big vault box */
    { kind: 'skill', col: 271, row: 1, prize: 'cake' }                              /* land on the high shelf, then jump to the gift */
  ],
  goldenCandle: { col: 181, row: 11 },
  checkpoint: { col: 171, row: 11 },
  spawn: { col: 2, row: 11 },
  goal: { col: 288, row: 11 }             /* the gym's exit door */
});
