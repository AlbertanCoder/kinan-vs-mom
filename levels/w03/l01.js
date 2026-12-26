/* ============================================================
   LEVEL 3-1 · GRANDMA AND GRANDPA'S AT ONION LAKE
   (World 3 · Robin's oilfield trip · trail stop 1)
   Story bible (World 3 table): "A farmyard and garden; Grandma's
   pancakes give a full heal." Glitchy rode Robin's truck radio north,
   so Robin is driving Kinan up to his work site near Fort McMurray.
   First stop: breakfast at Grandma and Grandpa's place at Onion Lake.
   Grandma has her binoculars, Grandpa has his jokes, and the
   farmyard has gone a little wild.
   Idea (ONE): OVER OR UNDER. Every farmyard thing has a high road and
     a low road: run along Grandma's deck or under it, the clothesline
     or the garden, the old truck's roof or the crawl space under it.
     Act 1 teaches it with soft choices (both roads are safe). Act 2
     twists it: at the dugout the low road is WATER (the dock is the
     easy way, the island hops need a run), and in the hay-bale fort
     the low road is the calf pen: Grandpa's calf only charges what he
     can see, so up on the bales you are safe (a chick walks up there).
     Act 3 tests it: the barn (the loft, or the stalls with the calf), a
     clear runway, a 5-wide slough, then the trampoline and Robin's
     truck.
   Acts (72 cols each): teach 0-71 (the deck, the garden and the
     clothesline, a 2-wide ditch, the old truck, the woodpile) · twist
     72-143 (a 3-wide creek, THE DUGOUT, the hay-bale fort, the corral
     ditch 4 wide) · test 197-296 (the ridge by the grain bin, THE BARN,
     a runway and the 5-wide slough, the trampoline and the driveway).
   Signature set-piece: THE HAY-BALE FORT (S5): climb the floating
     bales over the calf, or run the low road under them.
   Secrets: visible = the top of the haystack: from the top bale, a
     big jump out over the calf pen to the ledge (heart + candles,
     181,3) · hidden = a bale in the top row glints: hop into the calf
     pen and bump it from BELOW (GOLDEN CANDLE, 174,7) · skill =
     Grandpa's trampoline is sunk in the lawn and the yard-light ledge
     is BEHIND it: walk onto it slowly and steer back left as you fly;
     a running bounce sails right past it (hat, 277,3).
   Look: borrows the Saskatoon Front Yard look (theme 5): green yard,
     trees and hedges, which reads as Grandma's garden on a sunny
     morning. Per-world art comes later.
   Bubble beats for ER-4 (not wired): c2 Grandpa: "Robin! You made
     good time." Robin: "Had to. I couldn't wait for breakfast, so I
     brought my appetite early." · c14 (deck) Grandma: "Eat! Look at
     you, skin and bones!" (the heart gift is her pancakes) · c163
     checkpoint, Grandpa: "Why don't cows ever have money? The farmer
     milks them dry." Robin: "Dad, that's MY joke." Grandpa: "Where do
     you think you got it?" · c174 Grandma, binoculars up: "Something
     is shining in that haystack." · c289 Grandma: "I packed you a
     lunch for the road. Don't eat it before the first stop sign."
     Robin's joke (World 3 joke book): "Why did the scarecrow win an
     award? He was outstanding in his field."
   ENGINE REQUESTS: a 'pancake' prize that heals every heart (the
     story's full heal; 'heart' stands in) · chick and calf skins
     ('egg', 'minibull' stand in) · Grandma and Grandpa cameos with
     bubbles (ER-4) · a Robin-joke pickup saved per level (bible: every
     level hides a new Robin joke) · a trampoline skin for the spring.
   LONGER (2026-12-25): the level went from 216 to 297 columns, over or
     under all the way. THE HEN HOUSE AND THE ORCHARD (c79-c131): four hens
     to wake (an egg from each), over the house or under its floor; apple
     trees over the root cellar, where Grandma's five jam jars ring; the hay
     wagon. THE WINDMILL (c242-c269, flag c243): over, on its arms, up to a
     shelf with a cake and three candles; or under, three ponds with little
     dry land between them. Pictures of both looks: LONG_ROOMS (index.html).
   ============================================================ */
KinanLevels.register({
  id: '3-1', world: 3, slot: 1, kind: 'level',
  name: "GRANDMA AND GRANDPA'S AT ONION LAKE",
  theme: 5,                 /* green yard, trees and hedges: Grandma's garden on a sunny morning */
  cols: 297,
  heights: [
    /* S1 0-26 Robin's truck pulls in · GRANDMA'S DECK (c9-18): over it or under it */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S2 27-53 the garden bed (a BOWL, c30-43) under the clothesline · the ditch c47-48 (2 wide) */
    192,192,192, 200,208, 208,208,208,208,208,208,208,208,208,208, 200,192, 192,192,192, null,null, 192,192,192,192,192,
    /* S3 54-133 the woodpile · GRANDPA'S OLD TRUCK (c62-70, crawl under it) · the creek c75-77 (3 wide) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, null,null,null, 192,
    /* ---- 79-131: THE HEN HOUSE AND THE ORCHARD (2026-12-25) ---- */
    /* 79-102 the gate; the hen house on its legs: over it or under it */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* 103-120 THE ROOT CELLAR under the orchard: jam jars, four candles, a heart in the roof */
    208,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,224,208,
    /* 121-131 the hay wagon: over the hay or under the wagon */
    192,192,192,192,192,192,192,192,192,192,192,
    192,192,
    /* S4 134-160 THE DUGOUT: pond c138-141, the island c142-143, pond c144-147 (4 wide each) · a BROW c151-156 */
    192,192,192,192, null,null,null,null, 192,192, null,null,null,null, 192,192,192, 184,176, 176,176,176, 184,192, 192,192,192,
    /* S5 161-187 checkpoint · THE HAY-BALE FORT (c167-179) over the calf pen (posts c165, c181) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S6 188-214 the corral ditch c193-196 (4 wide) · the RIDGE by the grain bin (c200-210) */
    192,192,192,192,192, null,null,null,null, 192,192,192, 184,176,168,160, 160,160,160,160, 168,176,184, 192,192,192,192,
    /* S7 215-241 THE BARN (c218-230): the loft or the stalls · a clear runway · the slough c236-240 (5 wide) */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, null,null,null,null,null, 192,
    /* S8 270-296 reward: Grandpa's trampoline, Grandma's goodbye pancakes, Robin's truck */

    /* ---- 242-269: THE WINDMILL (2026-12-25) ---- */
    /* 242-269 over: the arms of the mill and the shelf; under: three ponds, two dry tiles, then one */
    192,192,192,192,192,192,192,null,null,null,null,null,192,192,null,null,null,null,192,null,null,null,null,null,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [7, 11, 8, 11], [9, 9, 18, 9],        /* S1 the deck stairs and GRANDMA'S DECK (rows 10-11 under it are the low road) */
    [62, 9, 66, 10], [67, 8, 70, 10],     /* S3 the old truck: its box and its cab, up on blocks (crawl under, row 11) */
    [167, 9, 171, 9], [172, 7, 176, 7], [177, 9, 179, 9],   /* S5 THE HAY-BALE FORT: three floating bale rows */
    [165, 11, 165, 11], [181, 11, 181, 11],   /* S5 the calf pen's fence posts: he stays under the bales */
    [218, 3, 230, 3], [218, 4, 218, 8],   /* S7 the barn roof and its door frame (the doorway is rows 9-11) */
    [220, 10, 221, 11],                   /* S7 a hay bale in the stalls: the step up to the loft */
    [228, 11, 228, 11],                   /* S7 the end of the stalls: the calf stays in */
    [276, 4, 278, 4],                     /* S8 the yard-light ledge, BEHIND the trampoline (solid: no jumping up through it) */
    [21, 9, 27, 9], [21, 7, 24, 7], [21, 8, 21, 8], /* taekwondo (2026-10-28): Grandpa's tool shelf over the lawn (walk under it); its board door faces right */
      /* the gate */ [85, 11, 86, 11], [87, 9, 97, 9],
      /* THE ROOT CELLAR under the orchard */ [107, 11, 110, 11], [112, 11, 116, 11],
      /* the hay wagon */ [124, 10, 130, 10]
    ],
  tiles: {
    gift: [[12, 5, 'candle'], [15, 5, 'heart'],                  /* S1 on the deck: Grandma's pancakes */
           [57, 8, 'popper'],                                    /* S3 in the woodpile */
           [154, 7, 'candle'],                                   /* S4 over the brow */
           [159, 8, 'candle'], [174, 7, 'gold'],                 /* S5 before the checkpoint · the glinting bale */
           [204, 6, 'candle'], [206, 6, 'heart'],                /* S6 over the ridge */
           [224, 5, 'candle'],                                   /* S7 in the loft */
           [275, 8, 'heart'], [288, 8, 'candle'],
      /* the gate */ [100, 8, 'candle'],
      /* THE ROOT CELLAR under the orchard */ [111, 11, 'heart'],
      /* the hay wagon */ [127, 6, 'candle'],
      /* over */ [262, 2, 'cake']
    ],               /* S8 Grandma's goodbye pancakes */
    brick: [[55, 8], [56, 8], [58, 8], [59, 8]],                 /* S3 Grandpa's woodpile: logs crash when you bump them */
    spring: [[280, 12]],                                         /* S8 Grandpa's trampoline, sunk in the lawn */
    shelf: [[31, 9], [32, 9], [33, 9], [34, 9], [35, 9], [36, 9], [37, 9], [38, 9], [39, 9], [40, 9], [41, 9],   /* S2 the clothesline */
            [137, 9], [138, 9], [139, 9], [140, 9], [141, 9], [144, 9], [145, 9], [146, 9], [147, 9], [148, 9], [149, 9],   /* S4 the dock (a broken gap over the island) */
            [180, 4], [181, 4], [182, 4],                                                                       /* S5 the top of the haystack (visible secret) */
            [219, 8], [220, 8], [221, 8], [222, 8], [223, 8], [224, 8], [225, 8], [226, 8], [227, 8], [228, 8], [229, 8], [230, 8],
      /* the gate */ [89, 6], [90, 6], [94, 6], [95, 6],
      /* THE ROOT CELLAR under the orchard */ [107, 7], [108, 7], [109, 7], [113, 6], [114, 6], [115, 6],
      /* over */ [260, 5], [261, 5], [262, 5], [263, 5], [264, 5]
    ],  /* S7 the hay loft */
    board: [[24, 8]]                                             /* BONUS: hop onto the tool shelf from the right and KICK the board: 2 candles inside */
  },
  /* gophers hop, chicks (eggs) wander, the geese patrol, Grandpa's calf charges what he can see */
  foes: [[23, 11, 'gopher'],
         [36, 12, 'gopher'],                /* in the garden bed */
         [60, 11, 'egg'],
         [148, 4, 'goose'], [151, 11, 'gopher'],
         [173, 11, 'minibull'], [174, 6, 'egg'],   /* the calf, penned under the bales (up there you are too high for him to see); a chick on the top bale */
         [199, 11, 'gopher'], [209, 6, 'crow'],
         [225, 7, 'egg'], [225, 11, 'minibull'],    /* a chick in the loft, the calf in the stalls */
         [273, 11, 'egg'],
      /* the gate */ [100, 11, 'gopher'],
      /* the hay wagon */ [131, 11, 'egg']
    ],
  candles: [[3, 11], [4, 11], [10, 8], [17, 8],
            [10, 11], [11, 11], [12, 11], [13, 11], [14, 11], [15, 11], [16, 11], [17, 11],
            [32, 8], [34, 8], [36, 8], [38, 8], [40, 8], [33, 12], [34, 12], [39, 12], [40, 12],
            [46, 10], [47, 9], [48, 9], [49, 10],
            [63, 11], [64, 11], [65, 11], [66, 11], [67, 11], [68, 11], [69, 11], [64, 8], [66, 8], [68, 7], [69, 7],
            [75, 9], [76, 8], [77, 9],
            [138, 8], [140, 8], [145, 8], [147, 8], [142, 11], [143, 11], [139, 11], [146, 11],
            [168, 8], [170, 8], [173, 6], [175, 6], [178, 8], [170, 11], [171, 11], [172, 11], [173, 11], [174, 11], [175, 11], [180, 3], [182, 3],
            [193, 9], [194, 8], [195, 8], [196, 9], [203, 9], [205, 9], [207, 9],
            [223, 7], [226, 7], [229, 7], [231, 10], [233, 11], [234, 11], [237, 8], [238, 7], [239, 7], [240, 8],
            [279, 9], [280, 7], [279, 5], [277, 2], [286, 11], [287, 11], [291, 11], [292, 11],
            [22, 8], [23, 8],
      /* the gate */ [81, 11], [82, 11], [89, 11], [90, 11], [91, 11], [92, 11], [93, 11], [94, 11], [92, 4], [92, 6],
      /* THE ROOT CELLAR under the orchard */ [107, 13], [110, 13], [113, 13], [116, 13], [111, 8], [119, 11],
      /* the hay wagon */ [125, 11], [126, 11], [128, 11], [129, 11], [125, 8], [129, 8],
      /* over */ [245, 11], [246, 11], [251, 8], [252, 8], [257, 8], [258, 8], [260, 4], [261, 4], [263, 4], [264, 4], [263, 8], [268, 11]
    ],                                   /* behind the tool shelf's board */
  flags: [
      /* over */ [243, 11]
  ],
  /* 2026-12-25: the windmill's four arms carry him up to the shelf */
  rides: [['gear', 254, 6, 4, 4, 2, 600, 0, 'sail']],
  /* the hens, the apples, the jam jars in the cellar */
  play: [{ at: [[88, 7, 88, 8], [89, 4, 90, 5], [94, 4, 95, 5], [96, 7, 96, 8]], say: ['BAWK!', 'BUK BUK!', 'BAWK!', 'BUK?'], tone: 'cluck', end: 'FOUR EGGS FOR GRANDMA!' },
         { at: [[108, 5, 108, 6], [111, 7, 111, 9], [114, 4, 114, 5], [117, 8, 117, 10]], say: 'APPLE!', tone: 'soft', end: 'A WHOLE PIE OF APPLES!' },
         { at: [[108, 12, 108, 13], [109, 12, 109, 13], [111, 12, 111, 13], [114, 12, 114, 13], [115, 12, 115, 13]], say: 'JAM!', tone: 'cegaC', end: 'WHO HAS TOAST?' }],
  secrets: [
    { kind: 'visible', col: 181, row: 3, prize: 'heart+candles' },                 /* the top of the haystack */
    { kind: 'hidden', col: 174, row: 7, prize: 'GOLDEN CANDLE', glint240: true },  /* the glinting bale, bumped from the low road */
    { kind: 'skill', col: 277, row: 3, prize: 'hat' }                              /* bounce straight up beside the yard light, drift onto it */
  ],
  goldenCandle: { col: 174, row: 7 },
  checkpoint: { col: 163, row: 11 },
  spawn: { col: 2, row: 11 },
  goal: { col: 293, row: 11 }             /* Robin's truck at the end of the driveway */
});
