/* ============================================================
   LEVEL 1-5 · THE FRONT YARD  (World 1 · Saskatoon home · trail stop 5)
   The "Wild Yard" design — docs/WORLD1-LEVEL-DESIGN.md §2 (§2.4
   geometry is normative). Moved here from index.html's AREA_1_1 in
   M4b; the data is unchanged except the picket arch, which used to
   be a seam into the house and is now this level's GOAL (Producer
   ruling 2026-10-27: levels start from and return to the world map).
   Idea: SLOPES · signature toy: run DOWN the brow into a stomp chain.
   Acts: porch→terrace (A1-A2) · pipes + bowl (B1-B2) · fence line (C1-C2).
   Owner: whoever is assigned World 1 (docs/LEVEL-AUTHORING.md §6).
   ============================================================ */
KinanLevels.register({
  id: '1-5', world: 1, slot: 5, kind: 'level',
  name: 'THE FRONT YARD',
  theme: 5,                 /* the Saskatoon Front Yard look (stage 5's sky, backdrop and ground) */
  cols: 316,
  heights: [
    /* A1 porch — the brow at c8-16 */ 192,192,192,192,192,192,192,192, 184,176, 176,176,176,176,176, 184,192, 192,192,192,192,192,192,192,192,192,192,
    /* A2 terrace — gap3 at c22-24 */ 192,192,192,192, 184,176,168,160, 160,160,160,160,160,160, 168,176,184,192, 192,192,192,192, null,null,null, 192,192,
    /* B1 pipes — deck c10-17 at y=128 (the run-under) */ 192,192, 184,176,168,160,152,144,136,128, 128,128,128,128,128,128,128,128, 136,144,152,160,168,176,184,192, 192,
    /* B2 gap4 at c5-8 · brow bump c20-23 */ 192,192,192,192,192, null,null,null,192, 192,192,192,192,192,192,192,192,192,192,192, 184,176,176,184, 192,192,192,
    /* C1 fence — gap5 at c17-21 */ 192,192,192, 184,176,168,160, 160,160,160, 168,176,184,192, 192,192,192, 192,null,null,null,192, 192,192,192,192,192,
    /* C2 reward run + gate */
    /* 135-164 THE DRIVEWAY: the hopscotch, the lemonade stand */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,
    /* 165-200 THE SPRINKLER HILL, and the burrow under it */
    192,192,184,176,168,160,152,144,144,144,144,144,144,144,144,144,152,160,168,176,184,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,
    /* 201-230 THE TREE HOUSE */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,
    /* 231-288 THE PADDLING POOL, then three bumps with a hole after each */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,184,176,176,176,176,184,192,
    null,null,null,192,192,184,176,176,176,176,184,192,null,null,null,192,192,184,176,176,176,176,184,192,null,null,null,
    192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  deck: [64, 71],          /* ONE tile thick at y=128 — rows 9-11 under it are the tunnel */
  /* the way into the tunnel (Shad, 2026-10-29: "three candles in a rectangle box underneath... how do I even get to
     that"): a one-tile hole in the deck at c70, past the candles, with a spring set into the tunnel floor under it
     (row 12) to bounce back out. The deck cells either side of the hole are shelves (tiles.shelf [69, 8], [71, 8]):
     planks you walk over from above and jump up through from below, so the bounce out never bonks, and the planks show
     the way in. c68 stays solid deck (slice1-seam measures the deck top and the tunnel floor there). */
  open: [[70, 8, 70, 8],
    /* the garden goes on (135-285) */
    [177, 12, 190, 13], [237, 12, 248, 13]],
  fakeWall: [38, 39],      /* ground-looking column rows 8-10; the golden candle block sits inside */
  solid: [[156, 10, 159, 11]],
  flags: [[233, 11]],
  play: [
    ['hop', 138, 12, {n: 8}],
    ['spray', 176, 9, {r: 9}],
    ['pool', 237, 12, {w: 12}]
  ],
  rides: [
    ['swing', 223, 4, 4, 2, 22, 210, 0, 'tyre'],
    ['drift', 239, 12, 2, 1.4, 300, 0, 'duck'],
    ['drift', 244, 12, 2, 1.4, 300, 0.5, 'duck']
  ],
  tiles: {
    gift: [[12, 8, 'popper'], [123, 8, 'heart'], [38, 9, 'gold'],
            /* the garden goes on (135-285) */
            [179, 11, 'candle'], [216, 1, 'heart']],
    brick: [[98, 8], [99, 8], [100, 8], [101, 8], [102, 8],
            /* the garden goes on (135-285) */
            [308, 8], [309, 8]],
    spring: [[294, 11], [295, 11], [70, 12]],
    shelf: [[69, 8], [71, 8], [90, 9], [91, 9], [92, 9], [297, 8], [298, 8], [299, 8], [300, 8], [302, 6], [303, 6], [304, 6], [306, 5], [307, 5], [308, 5],
            /* the garden goes on (135-285) */
            [155, 7], [156, 7], [157, 7], [158, 7], [159, 7], [160, 7], [205, 9], [206, 9], [207, 9], [209, 7], [210, 7], [211, 7], [213, 4],
            [214, 4], [215, 4], [216, 4], [217, 4], [218, 4], [219, 4]]
  },
  pipes: [[108, 11]],   /* off the checkpoint flag (c96): a steel riser is solid since 2026-10-29 (the one at c63 sat inside the slope top, removed) */
  /* ER-10: the yard bug rides the sock walker's rhythm ("my socks are WALKING") */
  foes: [[6, 11, 'sock'], [45, 11, 'sock'], [46, 11, 'sock'], [66, 7, 'sock'], [69, 7, 'sock'],
         [101, 11, 'sock'], [102, 11, 'sock'], [113, 9, 'sock'], [130, 11, 'sock'], [131, 11, 'sock'],
    /* the garden goes on (135-285) */
    [162, 11, 'sock'], [192, 11, 'sock'], [194, 11, 'sock'], [196, 11, 'sock'], [219, 11, 'sock'], [226, 11, 'sock'],
    [254, 10, 'sock'], [266, 10, 'sock'], [278, 10, 'sock']],
  candles: [[3,11],[4,11],[12,6],[21,11],[22,11],[36,9],[37,9],[37,8],[47,9],[49,9],[51,9],
            [65,10],[66,10],[67,10],[86,10],[87,10],[88,9],[89,9],[125,9],[127,9],[129,9],
            [298,7],[299,7],[302,4],[303,4],[304,4],[306,3],[307,3],[308,3],
    /* the garden goes on (135-285) */
    [136, 11], [138, 11], [141, 8], [143, 9], [144, 9], [145, 8], [147, 9], [148, 9], [149, 8], [154, 11], [155, 11], [156, 6],
    [157, 6], [158, 6], [159, 6], [160, 11], [161, 11], [175, 5], [176, 5], [177, 5], [177, 12], [179, 12], [181, 7], [181, 12],
    [183, 8], [183, 12], [185, 9], [187, 10], [199, 11], [200, 11], [201, 11], [202, 11], [206, 8], [210, 6], [213, 11], [214, 3],
    [214, 11], [215, 3], [215, 11], [217, 3], [218, 3], [222, 7], [223, 7], [233, 11], [238, 6], [239, 6], [240, 7], [241, 7],
    [242, 6], [243, 6], [244, 7], [245, 7], [246, 6], [247, 6], [253, 9], [254, 9], [255, 9], [257, 9], [259, 8], [261, 9], [265, 9],
    [266, 9], [267, 9], [269, 9], [271, 8], [273, 9], [277, 9], [278, 9], [279, 9], [281, 9], [283, 8], [285, 9]],
  secrets: [
    { kind: 'visible', col: 90, row: 9, prize: 'heart+candles' },                  /* Secret-1: the gap-4 arc leads here */
    { kind: 'hidden', col: 38, row: 9, prize: 'GOLDEN CANDLE', glint240: true },   /* Secret-2: the terrace fake wall */
    { kind: 'skill', col: 307, row: 4, prize: 'hat' }                               /* Secret-3: the spring chain */
  ],
  goldenCandle: { col: 38, row: 9 },
  checkpoint: { col: 96, row: 11 },
  spawn: { col: 2, row: 11 },
  pet: { id: 'dog1', col: 25, row: 11 },  /* Chikastino joins: his crate in the yard past the porch brow, on the way */
  goal: { col: 314, row: 11 }   /* the picket arch (was the 1-1 -> 1-2 seam gate at c313-315) */
});
