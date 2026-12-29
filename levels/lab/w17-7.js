/* ============================================================================
   WORLD 17, MARS, LEVEL 7: TWO OF HIM (a test level, never on the map: ?lab=w17-7)
   It's windy, the wind is full of lint, and the lint copies Same: a fluffy one, another three beats late, and he hangs high up in the air (space/moon.js, TWO OF HIM).
     A  a gust                 and there he is
     B  a ladder of friends    stand still and they line up: Same at the bottom, the fluffy one over him
     C  a door for three       his button now, Same's from before, and the fluffy one's from before that
     D  how many of him?       it blows harder, and the copy gets copied, five times. Stand still, and there's a tower of him, right up into the sky
     E  the filter shaft       nobody has emptied it for years, and now it all comes up. Three towers: under the gap on the right, under the gap on the left,
                               and then there's no gap, only a hatch. He jumps once, and all of them knock
     F  out they come          Kinan first, then Same, then all the others, one beat apart
     G  the last ring          one, two, three. The small ones go first, and a tuft of the big one stays
   ============================================================================ */
(function () {
  var W = 370, h = [], c, hole = function (c) { return c >= 29 && c < 33 || c >= 67 && c < 71; }; for (c = 0; c < W; c++) h.push(hole(c) ? null : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  C.push([29, 8], [30, 7], [31, 7], [32, 8], [43, 9], [43, 7], [43, 5], [43, 3]); row(66, 71, 7, 1);
  /* what only the row of him can reach */
  [112, 115, 118].forEach(function (c) { C.push([c, 7], [c, 5], [c, 2], [c, 0]); }); C.push([108, 6], [108, 3], [108, 0], [108, -3]);
  C.push([147, -2], [147, -5], [147, -8], [137, -14], [137, -17], [137, -20]); C.push([148, -45], [149, -47], [151, -48], [153, -47], [154, -45]);
  KinanLevels.register({
    id: 'lab-w17-7', world: 0, name: 'TWO OF HIM', theme: 500, up: 64, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'TWO OF HIM', cols: W, heights: h,
      solid: [[45, 5, 62, 11], [97, -14, 98, 7], [125, 2, 150, 11], [133, -42, 134, -4], [135, -10, 144, -10], [141, -22, 150, -22], [135, -36, 144, -35], [148, -36, 150, -35], [151, -36, 211, 11], [176, -58, 177, -41]],
      s2checkpoints: [[40, 11], [60, 4], [76, 11], [102, 11], [129, 1], [143, -11], [149, -23], [160, -37]],
      candles: C, tiles: { gift: [[57, -5], [108, -6, 'gold']] }, goldenCandle: { col: 108, row: -6 },
      moon: {
        mars: true, ring: false,
        same: { cues: 256, at: [3, 11], met: true, len: 206, devils: [[48, 54, 5, 0.8], [136, 141, -11, 0.5]], hints: [[34, 46, 23, 500], [72, 96, 24, 700], [104, 125, 20, 700], [135, 151, 21, 900], [160, 178, 22, 700]] },
        twin: { born: 19, doors: [[86, 80, 91, 97, 8, 11, 11]], pic: [37, 11], kite: [106, 5], still: [169, 176, -40, -37, -37],
          well: { c: [135, 150], y0: 2, top: -36, lid: -34, hatch: 146, last: -22 } },
        twister: { winds: [[14, 40, 1, 1.1, 4, 3]] },
        props: [['truck', 8, 11], ['dad', 20, 11], ['annie', 74, 11], ['mom', 101, 11], ['dad', 103, 11], ['mom', 131, 1], ['shad', 183, -37], ['mom', 186, -37], ['dad', 188, -37]]
      },
      talk: [
        [9, 'DAD', 'Windy.', 0.9],
        [73, 'ANNIE', 'A door for three. Who\'s been standing where?', 2.2],
        [99, 'GRANDPA', '... NACHO cheese. Three out of ten. You rushed it.', 2.6],
        [101, 'DAD', 'That\'s from the MOON!', 1.4],
        [103, 'KINAN', 'He\'s right, though.', 1.3],
        [126, 'KINAN', 'Grandpa, what DO you call him? The boy?', 2],
        [128, 'MOM', 'One thing at a time, sweetheart.', 1.6],
        [296, 'THE OTHER ONE', 'SAME.', 1.2, 'now'],
        [300, 'SAME', '...', 1.4, 'now'],
        [304, 'DAD', 'That\'s how your mother and I felt when Chenoa learned to say no.', 2.8, 'now'],
        [308, 'DAD', 'How many of him ARE there?', 1.6, 'now'],
        [312, 'MOM', 'And not ONE of them wiped his feet.', 1.8, 'now'],
        [316, 'MOM', 'Who forgot to clean the FILTER? Up, Kinan! UP!', 2, 'now'],
        [324, 'KINAN', 'Bye, you.', 1.3, 'now'],
        [328, 'SABUMNIM', '... Kinan. Do it once. Do it well. The rest is only echo.', 2.6, 'now'],
        [332, 'DAD', '...I was GOING to do that.', 1.6, 'now'],
        [336, 'ANNIE', 'Stand still right by the wall. They\'ll line up for you!', 2.4, 'now'],
        [340, 'ANNIE', 'Under the gap, bud! Wait for them there, and then climb.', 2.6, 'now'],
        [344, 'SABUMNIM', '... Kinan. Stand still.', 2, 'now'],
        [348, 'ANNIE', 'Stand still for a bit. Then look who\'s over your head!', 2.6, 'now'],
        [352, 'ANNIE', 'High button first. Count to three. Same\'s button. Count to three. Yours!', 3.2, 'now'],
        [360, 'SHAD', 'Jump once under that hatch, bud. Then let THEM knock.', 2.4, 'now']
      ],
      goal: { col: 194, row: -37 }
    }]
  });
})();
