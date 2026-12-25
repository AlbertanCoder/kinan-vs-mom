/* ============================================================
   LEVEL 2-4 · THE LIBRARY STACKS  (World 2 · School · trail stop 4)
   Story bible (World 2 table): "Climb the bookshelves. Vader joins."
   Glitchy hid in the school library. The book carts roll on their own,
   paper planes swoop between the stacks, and somewhere in the reading
   nook a curious black cat is watching.
   Idea (ONE): CLIMB THE STACKS. Every bookcase has shelves sticking
   out of its side: jump up through them like a ladder, walk along the
   top, hop across to the next bookcase. Act 1: the aisles between the
   stacks have a floor (fall and you just climb again). Act 2: the
   aisles are drop-offs, so the hop from top to top is for real (4
   wide), and the shelf bridge over the gap. Act 3: the tallest stacks
   with a 5-wide hop between their tops, a book-cart lane, and the
   reading nook.
   2026-12-25: 108 columns longer (c189-296, between the last gap and the reading nook): three giant pop-up books
     that unfold when he comes near; the quiet zone with its owl, its needle and a mouse for who is quiet, and a
     rolling ladder up to the loft; the towers of books with flying books between them (the test; the flag
     stands before it). Stack D is one column wider for it (the hop to E is 3 wide now), and so is stack H (4).
   Acts (as it was, thirds): 0-71 teach (the returns desk, stacks A, B and C, a
   3-wide gap, the reading desk) · 72-143 twist (stacks D and E over a
   4-wide drop, the checkpoint, the card catalogue and the shelf bridge
   over a 4-wide drop) · 144-215 test (the shelf ladder up stack G, a
   5-wide hop to stack H, the book-cart lane and a 4-wide gap, then
   the reading nook).
   Signature set-piece: THE TOP-TO-TOP HOP (S6): climb the ladder of
   shelves up the tallest stack and run-jump across to the next one.
   Secrets: visible = the top shelf over the shelf bridge: hop up off
   the bridge, then across, while a paper plane loops by (heart +
   candles, 122,2) · hidden = under the reading desk: one board of the
   desk glints; jump under it (GOLDEN CANDLE, 63,9) · skill = the
   reading nook's floating shelves: three small ledges, the last one
   back to the LEFT (hat, 194,2).
   All three secrets and the goal were reached by script, hop by hop.
   Look: borrows the living room (theme 1): tall windows, wall shelves
   and a wooden floor, which read as a sunny school library.
   Bubble beats for ER-4 (not wired): c2 "Shhh. This is a library.
   ...WHY IS THE BOOK CART MOVING?" · c63 "Something shiny under the
   reading desk." · c97 checkpoint "Glitchy went up. Of course he went
   up." · c313 a black cat on the reading-nook chair: "Mrrp?" (Vader).
   ENGINE REQUESTS: Vader joining at the reading nook (a pet crate in an
   authored level, ER-5, plus a bubble); a rolling library ladder (a
   moving platform); book-cart and paper-plane skins; a library look.
   ============================================================ */
KinanLevels.register({
  id: '2-4', world: 2, slot: 4, kind: 'level',
  name: 'THE LIBRARY STACKS',
  theme: 1,                 /* tall windows, wall shelves, a wooden floor: a sunny library */
  cols: 324,
  heights: [
    /* S1 0-26 the returns desk (c7-10) · STACK A (c16-20) with its shelf ladder */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S2 27-53 STACKS B (c30-33) and C (c37-41), an aisle with a floor between · a 3-wide gap c47-49 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, null,null,null, 192,192,192,192,
    /* S3 54-80 the reading desk (c58-64) · a book cart · STACK D (c74-78) · the drop c79-82 starts */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, 192,null,
    /* S4 81-107 the drop ends · STACK E (c83-87) · STACK F (c90-94) · the checkpoint · a book cart */
    null,null, 192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    /* S5 108-134 the card catalogue (c112-115) · THE SHELF BRIDGE (c116-127) over the drop c120-123 */
    192,192,192,192,192,192,192,192,192,192,192,192, null,null,null,null, 192,192,192,192,192,192,192,192,192,192,192,
    /* S6 135-161 the shelf ladder · STACK G (c140-145) · the 5-wide drop c146-150 · STACK H (c151-155) */
    192,192,192,192,192,192,192,192,192,192,192, null,null,null,null,192, 192,192,192,192,192,192,192,192,192,192,192,
    /* S7 162-188 the book-cart lane (c164-168) · 8 tiles of floor · a 4-wide gap c178-181 */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192, null,null,null,null, 192,192,192,192,192,192,192,
    /* S8 189-215 reward: the reading nook, its floating shelves, the armchair, the library door */
    /* 189-224 S8 THE POP-UP BOOKS: a ship, a castle, a rocket */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,
    /* 225-254 S9 THE QUIET ZONE: an owl, a needle, a mouse; the rolling ladder up to the loft */
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,
    192,192,192,
    /* 255-296 S10 THE TOWERS OF BOOKS, and the books that fly between them (the test) */
    192,192,192,192,192,192,192,192,192,192,null,null,null,null,192,192,192,192,null,null,null,null,null,192,192,192,192,
    null,null,null,null,null,192,192,192,192,192,192,192,192,192,192,
    192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192,192
  ],
  solid: [
    [7, 10, 10, 11],                      /* the returns desk */
    [16, 6, 20, 11], [21, 9, 22, 11],     /* STACK A (6 tall) and a step down */
    [30, 5, 33, 11], [37, 5, 41, 11],     /* STACKS B and C (7 tall) */
    [42, 8, 43, 11], [44, 10, 45, 11],    /* steps down from C */
    [56, 10, 56, 11], [58, 8, 64, 9],     /* a chair and the reading desk (2 rows of room under it) */
    [66, 11, 66, 11],                     /* a pile of returns: keeps the book cart out from under the desk */
    [74, 5, 79, 11], [83, 5, 87, 11],     /* STACKS D and E (7 tall), the 3-wide drop between them */
    [90, 8, 94, 11],                      /* STACK F (4 tall) */
    [112, 10, 113, 11], [114, 8, 115, 11],   /* the card catalogue: two drawer steps */
    [140, 5, 145, 11], [150, 5, 155, 11], /* STACKS G and H (7 tall), the 4-wide drop between them */
    [156, 8, 157, 11], [158, 10, 159, 11],   /* steps down from H */
    [163, 11, 163, 11], [169, 11, 169, 11],   /* book piles at the ends of the cart lane */
    [311, 10, 313, 11],                    /* the reading-nook armchair (Vader's seat) */
    /* the rest of the library (189-296) */
    [262, 9, 264, 11], [269, 8, 272, 11], [278, 7, 281, 11], [287, 7, 290, 9], [287, 10, 292, 11]],
  flags: [[256, 11]],
  play: [
    ['popup', 190, 12, {at: [0, 11, 22]}],
    ['hush', 226, 12, {w: 17}]
  ],
  rides: [
    ['drift', 198, 9, 2, 1, 280, 0, 'book'],
    ['crumb', 274, 7, 3, 50, 'book'],
    ['crumb', 283, 6, 3, 50, 'book']
  ],
  rollers: [
    [227, 238, 9, 2, 0.5, 'rolladder']
  ],
  tiles: {
    gift: [[9, 7, 'popper'], [63, 9, 'gold'], [92, 4, 'candle'], [166, 8, 'candle'], [185, 8, 'heart'], [312, 7, 'cake'],
            /* the rest of the library (189-296) */
            [200, 5, 'popper'], [211, 8, 'candle'], [250, 1, 'heart'], [282, 1, 'heart'], [289, 4, 'candle']],
    shelf: [[14, 9], [15, 9],                                             /* stack A's shelf ladder */
            [28, 9], [29, 9], [28, 6], [29, 6],                           /* stack B's */
            [35, 9], [36, 9], [35, 6], [36, 6],                           /* stack C's (in the aisle) */
            [72, 9], [73, 9], [72, 6], [73, 6],                           /* stack D's */
            [116, 8], [117, 8], [118, 8], [119, 8], [120, 8], [121, 8], [122, 8], [123, 8], [124, 8], [125, 8], [126, 8], [127, 8],   /* THE SHELF BRIDGE */
            [118, 5], [119, 5], [121, 3], [122, 3],                       /* up to the top shelf (visible secret) */
            [138, 9], [139, 9], [138, 6], [139, 6],                       /* the shelf ladder up stack G */
            [302, 9], [303, 9], [305, 6], [306, 6], [302, 3], [303, 3],
            /* the rest of the library (189-296) */
            [238, 6], [239, 6], [240, 6], [241, 6], [242, 6], [244, 4], [245, 4], [246, 4], [247, 4], [248, 4], [249, 4], [250, 4], [251, 4],
            [252, 4], [253, 4], [281, 4], [282, 4], [283, 4]]   /* the reading nook's floating shelves (skill) */
  },
  /* teddies from the reading corner walk, book carts roll fast, paper planes loop */
  foes: [[25, 11, 'teddy'],
         [39, 4, 'teddy'],
         [69, 11, 'cart'],
         [103, 11, 'cart'],
         [125, 5, 'plane'], [131, 11, 'teddy'],
         [143, 4, 'teddy'],
         [166, 11, 'cart'], [172, 4, 'plane'],
         [307, 11, 'teddy'],
    /* the rest of the library (189-296) */
    [208, 11, 'teddy'], [220, 11, 'teddy'], [249, 11, 'teddy'], [295, 11, 'cart']],
  candles: [[3, 11], [4, 11], [8, 9], [10, 9], [14, 8], [15, 8], [17, 5], [19, 5],
            [28, 8], [29, 5], [31, 4], [32, 4], [34, 3], [35, 3], [36, 3], [38, 4], [40, 4], [47, 9], [48, 8], [49, 9], [51, 11], [52, 11],
            [59, 11], [60, 11], [61, 11], [62, 11], [59, 7], [62, 7], [72, 8], [73, 5], [75, 4], [77, 4],
            [79, 3], [80, 2], [81, 2], [82, 3], [84, 4], [86, 4], [91, 7], [93, 7], [96, 11], [99, 11],
            [113, 9], [115, 7], [117, 7], [119, 7], [121, 7], [123, 7], [125, 7], [127, 7], [118, 4], [119, 4], [121, 2], [130, 11],
            [138, 8], [139, 5], [141, 4], [144, 4], [146, 3], [147, 2], [148, 2], [149, 2], [150, 3], [152, 4], [154, 4],
            [165, 10], [167, 10], [173, 11], [175, 11], [178, 9], [179, 8], [180, 8], [181, 9], [184, 11], [186, 11],
            [302, 8], [305, 5], [303, 2], [316, 11], [317, 11],
    /* the rest of the library (189-296) */
    [189, 11], [199, 8], [200, 7], [201, 8], [210, 8], [211, 7], [212, 8], [222, 11], [223, 11], [227, 11], [230, 11], [233, 11],
    [236, 11], [241, 5], [242, 5], [245, 3], [247, 3], [247, 11], [248, 11], [249, 3], [249, 11], [251, 3], [257, 11], [259, 10],
    [265, 6], [267, 6], [270, 7], [271, 7], [282, 2], [283, 2], [283, 5], [285, 5], [294, 11], [295, 11]],
  secrets: [
    { kind: 'visible', col: 122, row: 2, prize: 'heart+candles' },               /* the top shelf over the shelf bridge */
    { kind: 'hidden', col: 63, row: 9, prize: 'GOLDEN CANDLE', glint240: true }, /* under the reading desk */
    { kind: 'skill', col: 302, row: 2, prize: 'hat' }                            /* the reading nook's floating shelves */
  ],
  goldenCandle: { col: 63, row: 9 },
  talk: [[30, 'GRANDPA', "Grandpa on the video call! A library, Kinan? I once bought a dictionary, and every page was blank. I have no words.", 7.6]],
  checkpoint: { col: 97, row: 11 },
  spawn: { col: 2, row: 11 },
  pet: { id: 'cat2', col: 307, row: 11 },  /* Vader, found in the library: his crate on the floor by the reading-nook chair, on the way */
  goal: { col: 320, row: 11 }             /* the library door */
});
