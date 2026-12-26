/* ============================================================
   LEVEL 3-2 · WELCOME TO FORT MCMURRAY
   (World 3 · Robin's oilfield trip · trail stop 2)
   Story bible (World 3 table): "Highway 63 at dawn, hopping across
   truck roofs." Glitchy is riding the truck radio, and every radio on
   Highway 63 is playing beeps. The road crew stopped traffic for the
   twinning work, so the trucks sit nose to tail all the way to the
   "Welcome to Fort McMurray" sign. Kinan gets out to stretch his legs.
   Idea (ONE): THE CONVOY STAIRS. Every truck is a different height:
     a pickup (2 up), a hydro-vac tank (4 up, too tall to jump straight
     onto, so use the barrier or the pickup as a step), a pipe truck
     with its load, a semi whose trailer stands 5 up on its landing gear.
     Climb up the convoy and run down it. Act 1 teaches it on a road
     that is safe to fall on; act 2 parks the convoy over the
     construction trench (miss a roof and it is a pit); act 3 asks for
     running jumps from cab to truck across 5-wide trenches.
   Acts (72 cols each): teach 0-124 (a pickup, the first hydro-vac and
     its boom, the pipe truck, a 3-wide ditch, THE BIG SEMI) · twist
     72-143 (the barrier step, a 4-wide trench between a hydro-vac and a
     pipe truck, the checkpoint, THE BOOM over the trench, the tall
     semi) · test 197-296 (5-wide trenches with ravens over the roofs,
     the water truck's boom and the highway sign, a 3-wide drop, then
     the welcome sign).
   Signature set-piece: THE BOOM (S5): a hydro-vac's boom arm reaches
     out over the trench; walk out on it.
   Secrets: visible = the end of the boom, out over the trench (heart +
     candles, 179,4) · hidden = the big semi's trailer floats on its
     landing gear: walk into the pocket under it and bump the glinting
     belly by the legs (GOLDEN CANDLE, 62,9) · skill = the overhead
     highway sign is solid and too high to reach from any roof: climb
     the water truck's boom (S7), turn round and jump up-LEFT onto the
     sign; a fall lands on the road (hat, 212,1).
   Look: borrows the Highway at Dawn look (theme 11): a purple-orange
     sunrise, grain elevators, power lines and a fence. The trucks are
     toy bricks (toyBricks keeps them whole); the chassis is road-dark.
   Bubble beats for ER-4 (not wired): c2 Robin: "Highway 63. Four
     hundred kilometres of trucks and one coffee shop." · c18 (first
     hydro-vac) "That's what I drive, bud. It digs with water and
     sucks up the mud. Like your little brother with spaghetti." ·
     c163 checkpoint, the flag person: "Slow! ...I mean, SLOW DOWN." ·
     c179 (on the boom) Robin: "Don't look down. Okay, look a little."
     · c286 the welcome sign: "WELCOME TO FORT McMURRAY." Robin's joke
     (World 3 joke book): "Why did the truck driver bring a pencil?
     To draw the curtains in his sleeper cab."
   ENGINE REQUESTS: truck skins for the brick bodies (hydro-vac tank
     and boom, pipe load, semi trailer, pickup) and a road-dark chassis
     tile · a flag-person foe with a STOP/SLOW sign that holds the lane
     on a beat · a raven skin ('crow' stands in) · an overhead highway sign skin · trucks that creep
     forward when the flag turns to SLOW (moving platforms) · a welcome
     sign prop for the goal.
   Truck list (generated): S1 pickup c7-11 (box top row 10, cab top row 9) · S1 hydro-vac c15-22 (tank top row 8, cab top row 9) · S2 pipe truck c28-38 (bed top row 10, cab top row 8) · S2 pickup c48-52 (box top row 10, cab top row 9) · S3 semi c55-67 (trailer top row 7, cab top row 9) · S4 hydro-vac c134-141 (tank top row 8, cab top row 9) · S4 pipe truck c146-156 (bed top row 10, cab top row 8) · S5 hydro-vac c169-176 (tank top row 8, cab top row 9) · S5 pickup c181-185 (box top row 10, cab top row 9) · S6 semi c188-200 (trailer top row 7, cab top row 9) · S6 pickup c206-210 (box top row 10, cab top row 9) · S7 hydro-vac c214-221 (tank top row 8, cab top row 9) · S7 pipe truck c227-237 (bed top row 10, cab top row 8) · S8 pickup c274-278 (box top row 10, cab top row 9).
   LONGER (2026-12-25): the level went from 216 to 297 columns. THE TRUCK
     WASH (c70-c122): three cars on a carrier that honk when he climbs over
     them; from its upper deck a way over the roof of the truck wash, or
     through it, past three big brushes and the rinse; then a stack of tires
     that throws him up to a shelf. THE MUD (c242-c269, flag c243): the road
     is gone; three muddy holes with one dry block between them, and two
     trucks creeping to and fro whose roofs are the way over (and up to the
     sign with a cake). Pictures of both looks: LONG_ROOMS (index.html).
   ============================================================ */
KinanLevels.register({
  id: '3-2', world: 3, slot: 2, kind: 'level',
  name: 'WELCOME TO FORT MCMURRAY',
  theme: 11,                /* the Highway at Dawn look: sunrise, grain elevators, power lines */
  toyBricks: true,          /* the trucks are toy bricks: they never break */
  cols: 297,
  heights: [
    /* S1 0-26 the shoulder · S2 27-53 the ditch c43-45 · S3 54-133 the big semi · S4 134-160 trench c142-145 ·
       S5 161-187 trench c177-180 · S6 188-214 trench c201-205 · S7 215-241 trench c222-226, c238-240 · S8 270-296 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,null,null,null,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* ---- 70-122: THE TRUCK WASH (2026-12-25) ---- */
    /* 70-90 THE CAR CARRIER: two decks and a cab */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 91-111 THE WASH: through the brushes, or over the roof */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 112-122 the stack of tires and the shelf over it */
    192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,null,null,null,null,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,null,null,null,null,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,null,null,null,null,null,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,null,null,null,null,null,192,192,192,192,192,192,192,192,192,192,192,null,null,null,192,

    /* ---- 242-269: THE MUD (2026-12-25) ---- */
    /* 242-269 three holes full of mud, one dry block between them, two trucks */
    192,192,192,192,192,192,192,null,null,null,null,null,192,null,null,null,null,null,192,null,null,null,null,null,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
      [7, 11, 11, 11], [15, 11, 22, 11], [28, 11, 38, 11], [48, 11, 52, 11], [65, 11, 67, 11], [63, 10, 63, 11],
      [131, 10, 132, 11], [134, 11, 141, 11], [146, 11, 156, 11], [166, 10, 167, 11], [169, 11, 176, 11], [181, 11, 185, 11],
      [198, 11, 200, 11], [188, 10, 188, 11], [206, 11, 210, 11], [214, 11, 221, 11], [211, 2, 213, 2], [227, 11, 237, 11],
      [274, 11, 278, 11],
      /* THE CAR CARRIER */ [73, 11, 74, 11], [76, 10, 86, 10], [87, 9, 89, 11],
      /* THE WASH */ [93, 5, 110, 5]
    ],
  tiles: {
    spring: [
      /* the stack of tires and the shelf over it */ [115, 12]
    ],
    gift: [
      [4, 8, 'candle'], [12, 6, 'popper'], [36, 6, 'candle'], [62, 9, 'gold'], [127, 8, 'candle'], [150, 5, 'heart'],
      [166, 7, 'candle'], [184, 6, 'candle'], [207, 6, 'heart'], [231, 5, 'candle'], [275, 8, 'cake'], [284, 4, 'candle'],
      /* THE CAR CARRIER */ [81, 4, 'candle'],
      /* THE WASH */ [108, 2, 'heart'],
      /* the stack of tires and the shelf over it */ [118, 2, 'candle'],
      /* three holes full of mud, one dry block between them, two trucks */ [257, 3, 'cake']
    ],
    brick: [
      [7, 10], [8, 10], [9, 10], [10, 9], [11, 9], [10, 10], [11, 10], [15, 8], [16, 8], [17, 8], [18, 8], [19, 8], [20, 8], [15, 9],
      [16, 9], [17, 9], [18, 9], [19, 9], [20, 9], [15, 10], [16, 10], [17, 10], [18, 10], [19, 10], [20, 10], [21, 9], [22, 9], [21, 10],
      [22, 10], [28, 10], [29, 10], [30, 10], [31, 10], [32, 10], [33, 10], [34, 10], [35, 10], [36, 10], [37, 8], [38, 8], [37, 9], [38, 9],
      [37, 10], [38, 10], [48, 10], [49, 10], [50, 10], [51, 9], [52, 9], [51, 10], [52, 10], [55, 7], [56, 7], [57, 7], [58, 7], [59, 7],
      [60, 7], [61, 7], [62, 7], [63, 7], [64, 7], [55, 8], [56, 8], [57, 8], [58, 8], [59, 8], [60, 8], [61, 8], [62, 8], [63, 8],
      [64, 8], [55, 9], [56, 9], [57, 9], [58, 9], [59, 9], [60, 9], [61, 9], [63, 9], [64, 9], [65, 9], [66, 9], [67, 9], [65, 10],
      [66, 10], [67, 10], [134, 8], [135, 8], [136, 8], [137, 8], [138, 8], [139, 8], [134, 9], [135, 9], [136, 9], [137, 9], [138, 9], [139, 9],
      [134, 10], [135, 10], [136, 10], [137, 10], [138, 10], [139, 10], [140, 9], [141, 9], [140, 10], [141, 10], [146, 10], [147, 10], [148, 10], [149, 10],
      [150, 10], [151, 10], [152, 10], [153, 10], [154, 10], [155, 8], [156, 8], [155, 9], [156, 9], [155, 10], [156, 10], [169, 8], [170, 8], [171, 8],
      [172, 8], [173, 8], [174, 8], [169, 9], [170, 9], [171, 9], [172, 9], [173, 9], [174, 9], [169, 10], [170, 10], [171, 10], [172, 10], [173, 10],
      [174, 10], [175, 9], [176, 9], [175, 10], [176, 10], [181, 10], [182, 10], [183, 10], [184, 9], [185, 9], [184, 10], [185, 10], [188, 7], [189, 7],
      [190, 7], [191, 7], [192, 7], [193, 7], [194, 7], [195, 7], [196, 7], [197, 7], [188, 8], [189, 8], [190, 8], [191, 8], [192, 8], [193, 8],
      [194, 8], [195, 8], [196, 8], [197, 8], [188, 9], [189, 9], [190, 9], [191, 9], [192, 9], [193, 9], [194, 9], [195, 9], [196, 9], [197, 9],
      [198, 9], [199, 9], [200, 9], [198, 10], [199, 10], [200, 10], [206, 10], [207, 10], [208, 10], [209, 9], [210, 9], [209, 10], [210, 10], [214, 8],
      [215, 8], [216, 8], [217, 8], [218, 8], [219, 8], [214, 9], [215, 9], [216, 9], [217, 9], [218, 9], [219, 9], [214, 10], [215, 10], [216, 10],
      [217, 10], [218, 10], [219, 10], [220, 9], [221, 9], [220, 10], [221, 10], [227, 10], [228, 10], [229, 10], [230, 10], [231, 10], [232, 10], [233, 10],
      [234, 10], [235, 10], [236, 8], [237, 8], [236, 9], [237, 9], [236, 10], [237, 10], [274, 10], [275, 10], [276, 10], [277, 9], [278, 9], [277, 10],
      [278, 10]
    ],
    shelf: [
      [20, 5], [21, 5], [22, 5], [23, 5], [29, 8], [30, 8], [31, 8], [32, 8], [33, 8], [34, 8], [35, 8], [36, 8], [147, 8], [148, 8],
      [149, 8], [150, 8], [151, 8], [152, 8], [153, 8], [154, 8], [174, 5], [175, 5], [176, 5], [177, 5], [178, 5], [179, 5], [215, 5], [216, 5],
      [217, 5], [218, 5], [228, 8], [229, 8], [230, 8], [231, 8], [232, 8], [233, 8], [234, 8], [235, 8], [280, 7], [281, 7], [282, 7], [283, 7],
      [284, 7], [285, 7], [286, 7], [287, 7], [288, 7], [289, 7],
      /* THE CAR CARRIER */ [78, 7], [79, 7], [80, 7], [81, 7], [82, 7], [83, 7], [84, 7], [85, 7],
      /* the stack of tires and the shelf over it */ [117, 5], [118, 5], [119, 5],
      /* three holes full of mud, one dry block between them, two trucks */ [255, 6], [256, 6], [257, 6], [258, 6], [259, 6]
    ]
  },
  /* cones walk the roofs, the flag person's cones (hopcone) hop after you, gophers live on the shoulder, ravens patrol */
  talk: [   /* Dad's jokes, the wheeze-laugh, Mom's reactions (tools/dad-lines.mjs) */
    [30, "DAD", "What did the oil say to the pumpjack? Stop... hee hee... stop... HAHA... stop pumping me for... I can't—", 4.4, "wheeze"],
    [30, "KINAN", "...for information. Dad. Breathe. Grandpa would give that a two.", 3.2]
  ],
  foes: [
      [25, 11, 'cone'], [40, 11, 'gopher'], [60, 6, 'cone'], [135, 4, 'crow'], [150, 9, 'cone'], [171, 7, 'cone'],
      [186, 11, 'hopcone'], [192, 4, 'crow'], [196, 6, 'cone'], [211, 11, 'gopher'], [230, 4, 'crow'], [231, 9, 'cone'],
      [291, 11, 'cone'],
      /* THE CAR CARRIER */ [83, 9, 'cone'],
      /* THE WASH */ [100, 11, 'hopcone'], [103, 4, 'cone']
    ],
  candles: [
      [2, 11], [3, 11], [9, 9], [12, 8], [16, 7], [18, 7], [20, 4], [22, 4], [30, 7], [32, 7], [34, 7], [43, 9], [44, 8], [45, 9],
      [50, 9], [52, 8], [57, 6], [59, 6], [61, 6], [63, 6], [57, 11], [58, 11], [59, 11], [60, 11], [61, 11], [123, 11], [125, 11], [135, 7],
      [137, 7], [139, 7], [142, 7], [143, 6], [144, 6], [145, 7], [148, 7], [150, 7], [152, 7], [158, 11], [159, 11], [160, 11], [170, 7], [172, 7],
      [175, 4], [179, 4], [177, 7], [178, 8], [179, 8], [180, 7], [190, 6], [192, 6], [194, 6], [196, 6], [201, 7], [202, 7], [203, 7], [204, 7],
      [205, 8], [215, 7], [217, 7], [219, 7], [216, 4], [218, 4], [211, 1], [213, 1], [222, 7], [223, 6], [224, 5], [225, 5], [226, 6], [229, 7],
      [231, 7], [233, 7], [235, 7], [238, 7], [239, 6], [240, 7], [270, 11], [271, 11], [272, 11], [275, 9], [277, 8], [278, 8], [281, 6], [283, 6],
      [285, 6], [287, 6], [289, 6], [292, 11], [293, 11],
      /* THE CAR CARRIER */ [77, 11], [79, 11], [81, 11], [83, 11], [85, 11], [79, 6], [84, 6], [88, 8],
      /* THE WASH */ [94, 11], [98, 11], [102, 11], [106, 11], [96, 4], [100, 4], [104, 4], [108, 4],
      /* the stack of tires and the shelf over it */ [115, 8], [117, 4], [119, 4], [121, 11],
      /* three holes full of mud, one dry block between them, two trucks */ [245, 11], [246, 11], [251, 8], [252, 7], [255, 5], [256, 5], [258, 5], [259, 5], [257, 8], [263, 7], [264, 8], [268, 11]
    ],
  flags: [
      /* three holes full of mud, one dry block between them, two trucks */ [243, 11]
  ],
  /* 2026-12-25: the rinse of the truck wash (it only slows him), and the trucks that creep through the mud */
  curtains: [[108, 109, 6, 11, 260, 90, 0, -1]],
  rollers: [[249, 258, 10, 4, 0.55, 'truck'], [256, 265, 10, 4, 0.7, 'truck']],
  /* the cars that honk, the brushes that turn */
  play: [{ at: [[77, 8, 78, 9], [82, 8, 83, 9], [79, 5, 81, 6], [83, 5, 85, 6]], say: ['BEEP!', 'HONK!', 'TOOT!', 'HOOONK!'], tone: 'honk', end: 'THE WHOLE ROAD HONKS BACK!' },
         { at: [[95, 8, 96, 11], [99, 8, 100, 11], [103, 8, 104, 11]], say: ['SCRUB!', 'TICKLES!', 'BUBBLES!'], tone: 'swish', end: 'SQUEAKY CLEAN!' }],
  secrets: [
    { kind: 'visible', col: 179, row: 4, prize: 'heart+candles' },                 /* the end of the boom, out over the trench */
    { kind: 'hidden', col: 62, row: 9, prize: 'GOLDEN CANDLE', glint240: true },   /* the trailer's glinting belly, by the landing gear */
    { kind: 'skill', col: 212, row: 1, prize: 'hat' }                              /* from the water truck's boom, jump back up-left onto the highway sign */
  ],
  goldenCandle: { col: 62, row: 9 },
  checkpoint: { col: 163, row: 11 },
  spawn: { col: 2, row: 11 },
  goal: { col: 293, row: 11 }             /* the welcome sign */
});
