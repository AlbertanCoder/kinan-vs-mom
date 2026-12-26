/* ============================================================
   LEVEL 3-5 · PUMPJACK PLAINS  (World 3 · Robin's oilfield · trail stop 5)
   Story bible (World 3 table): "Ride the nodding pumpjacks." Past
   Fort McMurray the gravel lease road runs through a farmer's field
   full of pumpjacks. Glitchy rode Robin's truck radio up here and
   zapped them: every pumpjack is nodding double time. Robin says stay
   in the truck. Kinan says the pumpjacks are the fastest way across.
   Idea (ONE): PUMPJACK HEADS. A pumpjack is a two-tall skid with its
     nodding head on top (a spring): hop on and it throws Kinan in a
     big arc. Act 1 teaches it (one head on open ground, then a head
     in front of an oil tank too tall to jump); act 2 is THE NODDING
     ROW, four pumpjacks with a tank behind each, ridden head to head;
     act 3 sets the heads in pumpjack pads (the lease road ramps up to
     them) right at the lips of 5-, 4- and 5-wide sump pits.
   Acts (thirds): 0-71 teach (the first head, tank 1, a 3-wide pit,
     the brow, the tall tank) · 72-143 twist (THE NODDING ROW, the
     checkpoint, the culvert, a 4-wide pit) · 144-215 test (a pad and
     head at a 5-wide pit, PUMPJACK HILL: pads and heads at 4- and
     5-wide pits, then the tank battery and Robin's truck).
   Signature set-piece: THE NODDING ROW (S4-S5): four pumpjacks nine
     tiles apart. Running, one head throws you onto the next (boing,
     boing, boing); walking, you land on the tank and drop onto the
     next head. Nothing under the row is a pit.
   Secrets: visible = THE LIGHT TOWER (S3): the head in front of the
     tall tank throws you straight up; steer BACK (left) while you fly
     to land on the light tower's lamp deck (heart + candles, 64,2) · hidden = THE CULVERT (S5) under the lease road:
     walk through it and hop; one block of its ceiling glints (GOLDEN
     CANDLE, 181,10) · skill = THE TANK BATTERY (S8): three tanks up on
     stands, each three tiles higher than the last; a full-height jump
     onto the first, then two running jumps (hat, 291,1).
   Look: borrows Pumpjack Plains (theme 14): pumpjacks nodding all
     along the horizon, tanks and light towers, green field, red bricks.
   Bubble beats for ER-4 (not wired): c2 Robin: "Stay in the truck,
     bud. ...Bud?" · c12 "They're saying YES to everything!" · c137
     Robin: "Don't climb on the pumpjacks. I'm serious. ...He's
     climbing on the pumpjacks." · c174 checkpoint, Robin: "Why did the
     pumpjack get a raise? It was always nodding along." · c179 "Check
     the culvert, bud. Things wash in there." · c293 Robin: "You're
     faster than the new guy."
   ENGINE REQUESTS: a real pumpjack (a horsehead that nods up and down
     on a beat and carries you; today a spring on a skid) and a
     pumpjack skin for the spring · sump-pond water drawn in the pits ·
     an oil-tank skin for the tall solid blocks · Robin's dad-joke
     pickup (one per level from World 3 on) · bubbles ER-4.
   LONGER (2026-12-25): the level went from 216 to 297 columns. THE GENTLE
     GIANTS (c79-c131): five barrels that drum a tune, two real pumpjacks
     whose heads go up and down and carry him (to a lamp deck, to a nest),
     and between them a pipe to walk through, with a pig in it (that is what
     pipe people call the thing that cleans a pipe; this one oinks). NODDING
     TIME (c246-c273, flag c247): three sump pits, two tanks, the second
     five high: ride a head up, then on. Pictures of both looks: LONG_ROOMS
     (index.html).
   ============================================================ */
KinanLevels.register({
  id: '3-5', world: 3, slot: 5, kind: 'level',
  name: 'PUMPJACK PLAINS',
  theme: 14,                /* Pumpjack Plains: nodding pumpjacks and tanks on the horizon, a green field */
  cols: 297,
  heights: [
    /* S1 0-26 the lease pad (Robin's truck) · THE FIRST HEAD (c12-14) on open ground */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S2 27-53 a head (c30-32) in front of TANK 1 (c33-36, 6 tall) · 3-wide sump pit c46-48 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,null,null,null,192,192,192,192,192,
    /* S3 54-133 the BROW (c56-63) · the light tower deck (c63-65) · a head (c67-69) in front of THE TALL TANK (c70-72, 9 tall) and its steps */
    192,192,184,176,176,176,176,176,176,184,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* ---- 79-131: THE GENTLE GIANTS (2026-12-25) ---- */
    /* 79-100 five barrels, then the first giant and the lamp deck */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 101-120 THE PIPE under the lease road, a pig inside */
    208,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,208,
    /* 121-131 the second giant and the nest */
    192,192,192,192,192,192,192,192,192,192,192,
    192,192,
    /* S4 134-160 THE NODDING ROW: heads c138-140, c147-149, c156-158, each with a tank behind it */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S5 161-187 the last head (c165-167) and the big tank · checkpoint · THE CULVERT (c178-184) · 4-wide pit c185-188 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,null,null,null,
    /* S6 188-214 test: the lease road ramps up to a pumpjack pad (c192-197), its head at the lip (c197) of a 5-wide sump pit c198-202 */
    null,192,192,192,184,176,168,160,160,160,null,null,null,null,null,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S7 215-241 PUMPJACK HILL: a pad (c216-220) and head (c220) over a 4-wide pit c221-224 · the second pad (c234-238) */
    192,184,176,168,160,160,null,null,null,null,192,192,192,192,192,192,192,192,192,184,176,168,160,160,null,null,null,
    /* S8 242-296 the 5-wide pit ends (c239-243) · reward: THE TANK BATTERY up on its stands (skill), Robin's truck */
    null,null,192,192,
    /* ---- 246-273: NODDING TIME (2026-12-25) ---- */
    /* 246-273 pit, a tank two high, pit, a tank five high, pit: three heads nod between them */
    192,192,192,192,192,192,192,null,null,null,null,null,192,192,null,null,null,null,null,192,192,null,null,null,null,null,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [12, 11, 14, 11],                     /* S1 the first pumpjack's skid */
    [30, 11, 32, 11], [33, 6, 36, 11], [37, 9, 37, 11],     /* S2 a skid, TANK 1 (6 tall) and a step down */
    [67, 11, 69, 11], [70, 3, 72, 11], [73, 6, 73, 11], [74, 9, 74, 11],   /* S3 a skid, THE TALL TANK (9 tall), two steps down */
    [138, 11, 140, 11], [141, 6, 143, 11],    /* S4 THE NODDING ROW: skid + tank */
    [147, 11, 149, 11], [150, 6, 152, 11],
    [156, 11, 158, 11], [159, 6, 161, 11],
    [165, 11, 167, 11], [168, 5, 170, 11], [171, 8, 171, 11], [172, 10, 172, 11],   /* S5 the last head, the big tank, steps down */
    [178, 9, 184, 10],                    /* S5 THE CULVERT: the lease road over it (a 1-tile tunnel underneath) */
    [279, 8, 282, 9], [284, 5, 287, 6], [289, 2, 292, 3], /* S8 THE TANK BATTERY: three tanks up on stands (walk under them) */
      /* five barrels, then the first giant and the lamp deck */ [82, 11, 82, 11], [84, 10, 84, 11], [86, 9, 86, 11], [88, 10, 88, 11], [90, 11, 90, 11],
      /* THE PIPE under the lease road, a pig inside */ [105, 11, 117, 11],
      /* pit, a tank two high, pit, a tank five high, pit */ [258, 10, 259, 11], [265, 7, 266, 11]
    ],
  tiles: {
    gift: [[6, 8, 'popper'], [40, 8], [145, 4], [181, 10, 'gold'], [191, 8, 'heart'], [239, 8],
      /* five barrels, then the first giant and the lamp deck */ [99, 2, 'heart'],
      /* the second giant and the nest */ [131, 8, 'candle'],
      /* pit, a tank two high, pit, a tank five high, pit */ [269, 2, 'cake']
    ],
    brick: [[5, 8], [7, 8], [144, 4], [146, 4], [190, 8], [192, 8]],
    spring: [[12, 10], [13, 10], [14, 10],          /* the pumpjack heads (they nod: BOING) */
             [30, 10], [31, 10], [32, 10],
             [67, 10], [68, 10], [69, 10],
             [138, 10], [139, 10], [140, 10], [147, 10], [148, 10], [149, 10], [156, 10], [157, 10], [158, 10], [165, 10], [166, 10], [167, 10],
             [197, 10], [220, 10], [238, 10]],    /* act 3: heads set in the pumpjack pads, right at the lip */
    shelf: [[63, 3], [64, 3], [65, 3],
      /* five barrels, then the first giant and the lamp deck */ [97, 5], [98, 5], [99, 5], [100, 5],
      /* the second giant and the nest */ [127, 4], [128, 4], [129, 4]
    ]   /* S3 the light tower's lamp deck (visible secret) */
  },
  /* no pipes: the wellheads beside the pumpjacks were see-through decoration; as solid risers (2026-10-29) they stood in
     the run-up to every head and broke the level's one idea (Shad: "I don't even know why this green pipe [is there]") */
  /* gophers hop out of the field, cones walk the lease, mud blobs split when stomped, crows fly. Nothing waits on a head. */
  talk: [   /* Dad's jokes, the wheeze-laugh, Mom's reactions (tools/dad-lines.mjs) */
    [30, "DAD", "Why did the pumpjack go to the... hee... HAHA... the... oh boy... the... I can't—", 4, "wheeze"],
    [30, "KINAN", "...to the doctor? It wasn't feeling well. Get it? WELL? ...Oh no. I'm turning into you.", 4]
  ],
  foes: [[25, 11, 'gopher'],
         [52, 11, 'cone'],
         [60, 10, 'gopher'],
         [145, 11, 'mud'], [154, 11, 'mud'],
         [163, 11, 'mud'], [182, 6, 'crow'],
         [190, 11, 'cone'], [209, 11, 'gopher'], [211, 7, 'crow'],
         [228, 11, 'mud'], [232, 7, 'crow'],
         [244, 11, 'gopher'], [288, 11, 'cone'],
      /* five barrels, then the first giant and the lamp deck */ [92, 11, 'gopher'],
      /* THE PIPE under the lease road, a pig inside */ [113, 10, 'gopher'],
      /* the second giant and the nest */ [130, 11, 'mud']
    ],
  candles: [[3, 11], [4, 11], [9, 11], [10, 11],
            [14, 6], [15, 4], [16, 2], [17, 1], [19, 1], [20, 2], [21, 4], [22, 7],
            [34, 5], [35, 5], [40, 11], [41, 11], [45, 9], [46, 8], [47, 8], [48, 9],
            [57, 9], [59, 8], [61, 8], [62, 9], [68, 6], [68, 4], [70, 2], [72, 2], [63, 2], [65, 2], [76, 11], [77, 11],
            [141, 3], [142, 2], [143, 2], [144, 3], [150, 3], [151, 2], [152, 2], [153, 3], [159, 3], [160, 2], [161, 2], [162, 3],
            [169, 4], [170, 4], [174, 9], [179, 11], [180, 11], [182, 11], [183, 11], [184, 11], [185, 9], [186, 8], [187, 8], [188, 9],
            [193, 9], [194, 8], [198, 6], [199, 4], [200, 2], [201, 1], [203, 1], [204, 2], [205, 4], [206, 7],
            [217, 9], [218, 8], [221, 6], [222, 4], [223, 2], [224, 1], [226, 1], [227, 2], [228, 4], [229, 7],
            [235, 9], [236, 8], [239, 6], [240, 4], [241, 2], [242, 1], [244, 1], [245, 2], [274, 4], [275, 7],
            [280, 7], [281, 7], [285, 4], [286, 4], [290, 1], [292, 1], [295, 11],
      /* five barrels, then the first giant and the lamp deck */ [83, 11], [85, 11], [87, 11], [86, 6], [93, 9], [93, 7], [97, 4], [100, 4],
      /* THE PIPE under the lease road, a pig inside */ [106, 13], [109, 13], [112, 13], [115, 13], [107, 9], [111, 9], [115, 9],
      /* the second giant and the nest */ [124, 8], [124, 6], [127, 3], [129, 3], [131, 11],
      /* pit, a tank two high, pit, a tank five high, pit */ [249, 11], [250, 11], [255, 7], [258, 8], [259, 8], [262, 7], [262, 5], [262, 9], [265, 5], [266, 5], [269, 6], [270, 8]
    ],
  flags: [
      /* pit, a tank two high, pit, a tank five high, pit */ [247, 11]
  ],
  /* 2026-12-25: real pumpjacks: the head goes up and down and carries him */
  rides: [['lift', 93, 6, 10, 3, 260, 0, 'jack'], ['lift', 123, 5, 10, 3, 260, 0.4, 'jack'],
          ['lift', 254, 8, 11, 2, 230, 0, 'jack'], ['lift', 261, 6, 11, 3, 230, 0.35, 'jack'], ['lift', 268, 5, 9, 3, 230, 0.7, 'jack']],
  /* barrels to drum on, the pig in the pipe, the nest */
  play: [{ at: [[82, 9, 82, 10], [84, 8, 84, 9], [86, 7, 86, 8], [88, 8, 88, 9], [90, 9, 90, 10]], say: 'BONG!', tone: 'cegag', how: 'land', end: 'WHAT A DRUMMER!' },
         { at: [[106, 12, 108, 13], [110, 12, 112, 13], [114, 12, 116, 13]], say: ['OINK?', 'OINK!', 'OINK OINK!'], tone: 'oink', end: 'A PIG KEEPS THE PIPE CLEAN!' },
         { at: [[127, 2, 129, 3]], say: 'PEEP PEEP PEEP!', tone: 'cluck' }],
  secrets: [
    { kind: 'visible', col: 64, row: 2, prize: 'heart+candles' },                  /* the light tower's lamp deck: steer back onto it */
    { kind: 'hidden', col: 181, row: 10, prize: 'GOLDEN CANDLE', glint240: true }, /* the culvert's ceiling under the lease road */
    { kind: 'skill', col: 291, row: 1, prize: 'hat' }                              /* the top of the tank battery */
  ],
  goldenCandle: { col: 181, row: 10 },
  checkpoint: { col: 174, row: 11 },
  spawn: { col: 2, row: 11 },
  goal: { col: 294, row: 11 }             /* Robin's truck */
});
