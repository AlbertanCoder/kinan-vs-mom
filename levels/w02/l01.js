/* ============================================================
   LEVEL 2-1 · THE BUS STOP  (World 2 · School · trail stop 1)
   Story bible (World 2 table): "Bus-roof hopping and crossing-guard
   timing." Glitchy has jumped into the school computers and the bells
   ring at random. The buses are parked all along the bus loop and
   Kinan is late: the fastest way to the door is over the bus roofs.
   Idea (ONE): BUS ROOFS. Hop from roof to roof. Act 1 is safe (fall
   between two buses and you just climb back up); act 2 parks the
   buses beside the road works, so a miss is a pit; act 3 asks for
   running jumps (4 and 5 wide) between roofs.
   Timing: the crosswalks. Two lanes between curbs, each with a kid
   who will not stop: a raccoon scurrying back and forth, then a
   biker who yells "!" and charges. Wait for the gap, or stomp.
   2026-12-25: 108 columns longer (c162-269, between the last hole and the double-decker): four buses that each
     honk another note when he lands on them, with the mechanic's pit under the second; the bus wash with its
     soap bubbles up to the roof; the crane that carries small buses over the road works (the test: ride them,
     jump, or take the high road; the flag stands before it).
   Acts (as it was, thirds): 0-62 teach (the stop, the first buses, a 2-wide
   hole) · 63-125 twist (the broken-down bus, crosswalk 1, the road
   works 3 and 4 wide, crosswalk 2) · 126-188 test (the billboard,
   holes 4 and 5 between roofs, then the double-decker and the doors).
   Signature set-piece: THE ROAD WORKS (S4), three buses parked over
   a trench, a traffic cone patrolling the middle roof.
   Secrets: visible = the billboard over the tall bus: jump up through
   it from the roof (heart + candles, 125,4) · hidden = UNDER THE
   BROKEN-DOWN BUS: drop off its back, crawl under it to the front
   wheel and bump the glinting chassis (GOLDEN CANDLE, 58,10) · skill
   = the double-decker is up on jacks (the street runs under it): hop
   onto the bus-shelter roof, up to the double-decker's roof, then a
   RUNNING jump to the school sign (hat, 177,4).
   All three secrets and the goal were reached by script, hop by hop.
   Look: borrows the school-front look (theme 58: the school and its
   playground behind, dark asphalt, red curbs, yellow bricks). The
   buses are yellow toy bricks on a dark chassis, so toyBricks keeps
   them whole when Kinan bumps around under them.
   Bubble beats for ER-4 (not wired): c2 "Kinan! The bus is HERE.
   Wait. Why are all the buses parked?" · c58 "That bus has lost a
   wheel. Something is shining under there." · c109 checkpoint "The
   bell just rang. Then it rang again. And again. Glitchy!" · c293
   "Made it. Barely."
   ENGINE REQUESTS: a crossing guard with a STOP sign who stops the
   lanes on a beat; a school-bus prop skin (windows, wheels); bells.
   ============================================================ */
KinanLevels.register({
  id: '2-1', world: 2, slot: 1, kind: 'level',
  name: 'THE BUS STOP',
  theme: 58,                /* the school-front look: school + playground behind, asphalt, red curbs, yellow bricks */
  toyBricks: true,          /* the buses are yellow bricks: they never break */
  cols: 297,
  heights: [
    /* S1 0-26 the bus stop, the bench, bus 1 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S2 27-53 bus 2 · a lane · the short bus · first hole c46-47 · bus 4 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, null,null, 192,192,192,192,192,192,
    /* S3 54-80 the broken-down bus (4 high) · crosswalk 1 (curbs c68, c77) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S4 81-107 THE ROAD WORKS: holes c88-90 and c97-100 between three buses */
    192,192,192,192,192,192,192, null,null,null, 192,192,192,192,192,192, null,null,null,192, 192,192,192,192,192,192,192,
    /* S5 108-134 the checkpoint · crosswalk 2 (curbs c112, c121) · the tall bus and the billboard */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S6 135-161 the bus loop: holes c141-144 (4) and c151-155 (5) between roofs */
    192,192,192,192,192,192, null,null,null,null, 192,192,192,192,192,192, null,null,null,null,192, 192,192,192,192,192,192,
    /* S7 162-188 reward: the bus shelter, the double-decker up on jacks, the school sign, the doors */
    /* 162-197 S7 HONK: four buses, four horns, and the mechanic's pit under the second */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,
    /* 198-227 S8 THE BUS WASH: brushes, soap, and bubbles up to its roof */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,
    /* 228-269 S9 THE CRANE: it carries small buses over the road works (the test) */
    192,192,192,192,192,192,null,null,null,null,192,192,192,192,null,null,null,null,null,192,192,192,192,null,null,null,null,
    null,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [6, 11, 7, 11],                       /* the bus-stop bench: the first hop */
    [10, 11, 16, 11], [28, 11, 34, 11], [39, 11, 45, 11], [48, 11, 53, 11],   /* bus chassis (dark) under the yellow bodies */
    [57, 10, 65, 10], [57, 11, 57, 11],   /* the broken-down bus: chassis + its one front wheel; a crawl space under it, open at the back */
    [68, 11, 68, 11], [77, 11, 77, 11],   /* crosswalk 1 curbs */
    [81, 11, 87, 11], [91, 11, 96, 11], [101, 11, 106, 11],   /* the road-works buses */
    [112, 11, 112, 11], [121, 11, 121, 11], [122, 10, 122, 11],   /* crosswalk 2 curbs + a step up to the tall bus */
    [123, 10, 127, 11],                   /* the tall bus's chassis */
    [135, 11, 140, 11], [145, 11, 150, 11], [156, 11, 161, 11],   /* the bus-loop buses */
    [276, 10, 279, 10],                   /* the double-decker's chassis: it is up on jacks, duck under it */
    [20, 9, 26, 9], [20, 7, 23, 7], [20, 8, 20, 8],   /* taekwondo (2026-10-28): the bus-stop ad box over the sidewalk (walk under it); its board door faces right */
    /* the rest of the bus loop (162-269) */
    [165, 11, 169, 11], [173, 11, 178, 11], [182, 11, 186, 11], [190, 11, 195, 11], [206, 5, 219, 5]],
  open: [[171, 12, 181, 13]],
  flags: [[229, 11]],
  play: [
    ['horns', 165, 12, {at: [[0, 5, 10], [8, 6, 9], [17, 5, 10], [25, 6, 8]]}],
    ['wash', 206, 6, {w: 14}]
  ],
  rides: [
    ['crumb', 198, 9, 3, 60, 'soap'],
    ['crumb', 202, 7, 3, 60, 'soap'],
    ['drift', 243, 6, 2, 1, 260, 0, 'girder']
  ],
  rollers: [
    [233, 239, 10, 3, 0.55, 'bushook'],
    [241, 247, 10, 3, 0.6, 'bushook'],
    [250, 256, 10, 3, 0.65, 'bushook']
  ],
  tiles: {
    gift: [[13, 6, 'popper'], [58, 10, 'gold'], [61, 4, 'candle'], [93, 5, 'candle'], [138, 5, 'heart'],
            /* the rest of the bus loop (162-269) */
            [176, 5, 'popper'], [192, 4, 'candle'], [218, 2, 'heart'], [249, 2, 'cake']],
    brick: [
      /* bus 1 */ [10, 9], [11, 9], [12, 9], [13, 9], [14, 9], [15, 9], [16, 9], [10, 10], [11, 10], [12, 10], [13, 10], [14, 10], [15, 10], [16, 10],
      /* bus 2 */ [28, 9], [29, 9], [30, 9], [31, 9], [32, 9], [33, 9], [34, 9], [28, 10], [29, 10], [30, 10], [31, 10], [32, 10], [33, 10], [34, 10],
      /* the short bus */ [39, 10], [40, 10], [41, 10], [42, 10], [43, 10], [44, 10], [45, 10],
      /* bus 4 */ [48, 9], [49, 9], [50, 9], [51, 9], [52, 9], [53, 9], [48, 10], [49, 10], [50, 10], [51, 10], [52, 10], [53, 10],
      /* the broken-down bus */ [57, 8], [58, 8], [59, 8], [60, 8], [61, 8], [62, 8], [63, 8], [64, 8], [65, 8],
                                [57, 9], [58, 9], [59, 9], [60, 9], [61, 9], [62, 9], [63, 9], [64, 9], [65, 9],
      /* road works 1 */ [81, 9], [82, 9], [83, 9], [84, 9], [85, 9], [86, 9], [87, 9], [81, 10], [82, 10], [83, 10], [84, 10], [85, 10], [86, 10], [87, 10],
      /* road works 2 */ [91, 9], [92, 9], [93, 9], [94, 9], [95, 9], [96, 9], [91, 10], [92, 10], [93, 10], [94, 10], [95, 10], [96, 10],
      /* road works 3 (short) */ [101, 10], [102, 10], [103, 10], [104, 10], [105, 10], [106, 10],
      /* the tall bus */ [123, 8], [124, 8], [125, 8], [126, 8], [127, 8], [123, 9], [124, 9], [125, 9], [126, 9], [127, 9],
      /* loop 1 */ [135, 9], [136, 9], [137, 9], [138, 9], [139, 9], [140, 9], [135, 10], [136, 10], [137, 10], [138, 10], [139, 10], [140, 10],
      /* loop 2 */ [145, 9], [146, 9], [147, 9], [148, 9], [149, 9], [150, 9], [145, 10], [146, 10], [147, 10], [148, 10], [149, 10], [150, 10],
      /* loop 3 (short) */ [156, 10], [157, 10], [158, 10], [159, 10], [160, 10], [161, 10],
      /* the double-decker */ [276, 7], [277, 7], [278, 7], [279, 7], [276, 8], [277, 8], [278, 8], [279, 8], [276, 9], [277, 9], [278, 9], [279, 9],
            /* the rest of the bus loop (162-269) */
            [165, 10], [166, 10], [167, 10], [168, 10], [169, 10], [173, 9], [173, 10], [174, 9], [174, 10], [175, 9], [175, 10], [176, 9],
            [176, 10], [177, 9], [177, 10], [178, 9], [178, 10], [182, 10], [183, 10], [184, 10], [185, 10], [186, 10], [190, 8], [190, 9],
            [190, 10], [191, 8], [191, 9], [191, 10], [192, 8], [192, 9], [192, 10], [193, 8], [193, 9], [193, 10], [194, 8], [194, 9],
            [194, 10], [195, 8], [195, 9], [195, 10]],
    shelf: [[124, 5], [125, 5], [126, 5],                  /* the billboard, over the tall bus's roof: jump up through it */
            [272, 9], [273, 9], [274, 9],                  /* the bus-shelter roof: the step up to the double-decker */
            [284, 5], [285, 5], [286, 5],
            /* the rest of the bus loop (162-269) */
            [239, 7], [240, 7], [241, 7], [247, 5], [248, 5], [249, 5], [250, 5]],                 /* the school sign */
    board: [[23, 8]]              /* BONUS: hop onto the ad box's ledge from the right and KICK the board: 2 candles inside */
  },
  /* cones walk, the hop-cone hops at you, the raccoon scurries, the biker charges, the magpie only steals a candle */
  foes: [[22, 11, 'cone'],
         [36, 11, 'cone'],                                 /* boxed in the lane between bus 2 and the short bus */
         [72, 11, 'raccoon'],                              /* crosswalk 1: back and forth between the curbs */
         [79, 11, 'hopcone'], [93, 8, 'cone'],             /* the road works: a cone patrols the middle roof */
         [116, 11, 'biker'],                               /* crosswalk 2: "!" then a charge */
         [137, 8, 'cone'], [153, 4, 'magpie'],
         [290, 11, 'cone'],
    /* the rest of the bus loop (162-269) */
    [188, 11, 'cone'], [224, 11, 'hopcone'], [261, 11, 'raccoon'], [267, 11, 'cone']],
  candles: [[3, 11], [4, 11], [6, 10], [7, 10], [11, 8], [12, 8], [14, 8], [15, 8],
            [35, 7], [36, 6], [37, 6], [38, 7], [41, 9], [43, 9], [46, 7], [47, 7],
            [54, 11], [55, 11], [56, 11], [59, 7], [63, 7], [60, 11], [61, 11], [62, 11], [63, 11],
            [70, 11], [74, 11], [75, 11],
            [88, 7], [89, 6], [90, 7], [97, 7], [98, 6], [99, 6], [100, 7], [103, 9], [104, 9],
            [110, 11], [114, 11], [118, 11], [119, 11], [123, 7], [127, 7], [124, 6], [126, 6],
            [141, 7], [142, 6], [143, 6], [144, 7], [151, 7], [152, 6], [153, 6], [154, 6], [155, 7],
            [273, 8], [274, 8], [277, 6], [278, 6], [281, 5], [282, 4], [283, 4], [273, 11], [274, 11], [277, 11], [278, 11], [292, 11], [293, 11],
            [21, 8], [22, 8],
    /* the rest of the bus loop (162-269) */
    [162, 11], [170, 8], [171, 7], [173, 12], [175, 12], [177, 12], [179, 12], [181, 7], [181, 8], [188, 8], [189, 7], [192, 6],
    [194, 6], [201, 7], [202, 7], [208, 10], [209, 3], [210, 3], [212, 3], [212, 10], [213, 3], [215, 3], [216, 3], [216, 10],
    [223, 11], [224, 11], [225, 11], [230, 11], [234, 8], [236, 8], [242, 6], [243, 6], [244, 8], [246, 8], [247, 4], [248, 4],
    [251, 3], [251, 4], [253, 8], [255, 8], [264, 11], [265, 11], [266, 11]],                                /* behind the ad box's board */
  secrets: [
    { kind: 'visible', col: 125, row: 4, prize: 'heart+candles' },                 /* the billboard over the tall bus */
    { kind: 'hidden', col: 58, row: 10, prize: 'GOLDEN CANDLE', glint240: true },  /* under the broken-down bus, at its front wheel */
    { kind: 'skill', col: 285, row: 4, prize: 'hat' }                              /* shelter roof, double-decker roof, then a RUNNING jump to the school sign */
  ],
  goldenCandle: { col: 58, row: 10 },
  checkpoint: { col: 109, row: 11 },
  spawn: { col: 2, row: 11 },
  goal: { col: 293, row: 11 }             /* the school doors */
});
