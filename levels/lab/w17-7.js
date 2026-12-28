/* ============================================================================
   WORLD 17, MARS, LEVEL 7: TWO OF HIM (a test level, never on the map: ?lab=w17-7)
   It's windy, the wind is full of lint, and the lint copies Same: a fluffy one, another three beats late, and he hangs high up in the air (space/moon.js, TWO OF HIM).
     A  a gust                 and there he is
     B  a ladder of friends    stand still and they line up: Same at the bottom, the fluffy one over him
     C  a door for three       his button now, Same's from before, and the fluffy one's from before that
     D  the shaft              the wind throws him up once. Three beats later it's Same who goes up, and then the other one
     E  a round                in three voices, round and round: the door listens until all three sing at once
     F  send him ahead         he goes where Kinan went, only five rows higher. So run in under the roof, and he waits up there
     G  the last ring          one, two, three. Nobody has to do anything
   ============================================================================ */
(function () {
  var W = 360, h = [], c, hole = function (c) { return c >= 29 && c < 33 || c >= 67 && c < 71 || c >= 206; }; for (c = 0; c < W; c++) h.push(hole(c) && !(c >= 206 && c < 262) ? null : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  C.push([29, 8], [30, 7], [31, 7], [32, 8], [43, 9], [43, 7], [43, 5], [43, 3]); row(66, 71, 7, 1); C.push([109, 9], [109, 7], [109, 5], [110, 2], [110, 0], [117, -3], [113, -6], [117, -9], [118, -12], [140, -10], [142, -10], [162, -10], [162, -12], [162, -14], [172, -6], [175, -6], [178, -6], [183, -2], [186, -2], [197, 3], [198, 3], [192, -3], [194, -3], [196, -3], [203, -6], [207, -3], [208, 0], [209, 4]);
  KinanLevels.register({
    id: 'lab-w17-7', world: 0, name: 'TWO OF HIM', theme: 500, up: 26, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'TWO OF HIM', cols: W, heights: h,
      solid: [[45, 5, 62, 11], [96, -14, 97, 7], [112, 2, 118, 11], [116, -1, 118, -1], [112, -4, 114, -4], [116, -7, 118, -7], [119, -10, 137, 11], [138, -8, 170, 11], [147, -11, 159, -11], [166, -26, 167, -13], [171, -4, 180, 11], [181, 0, 188, 11], [189, 4, 201, 11], [193, 1, 198, 1], [199, -4, 206, 11], [228, -8, 229, 7]],
      s2checkpoints: [[40, 11], [76, 11], [101, 11], [113, 1], [122, -11], [170, -9], [186, -1], [211, 11]],
      candles: C, tiles: { gift: [[57, -5, 'gold']] }, goldenCandle: { col: 57, row: -5 },
      moon: {
        mars: true, ring: false,
        same: { cues: 256, at: [3, 11], met: true, len: 252, devils: [[48, 54, 5, 0.8], [126, 134, -10, 0.9], [150, 155, -11, 0.5], [195.5, 198, 1, 0.4]], hints: [[34, 46, 18, 500], [72, 95, 19, 700], [98, 111, 20, 500], [139, 165, 21, 700], [181, 202, 23, 620], [207, 228, 22, 700]] },
        twin: { born: 19, doors: [[79, 84, 89, 96, 8, 11, 11]], pic: [104, 11], still: [221, 228, 8, 11, 11], room: [139, 165, 166, -12, -9, 6],
          song: [[145, -9.3, 'c'], [149, -9.3, 'd'], [153, -9.3, 'e'], [157, -9.3, 'c'], [156, -12.3, 'e'], [152, -12.3, 'f'], [148, -12.3, 'g']] },
        twister: { winds: [[14, 40, 1, 1.1, 4, 3]], vents: [[108, 110.9, 4, 12, 2, 6], [-9, -8, 0, 1, 1, 9]] },
        props: [['truck', 8, 11], ['dad', 20, 11], ['mom', 100, 11], ['annie', 74, 11], ['dad', 121, -11], ['shad', 240, 11], ['mom', 243, 11]]
      },
      talk: [
        [9, 'DAD', 'Windy.', 0.9],
        [73, 'ANNIE', 'A door for three. Who\'s been standing where?', 2.2],
        [92, 'GRANDPA', '... NACHO cheese. Three out of ten. You rushed it.', 2.6],
        [96, 'DAD', 'That\'s from the MOON!', 1.4],
        [99, 'KINAN', 'He\'s right, though.', 1.3],
        [139, 'SABUMNIM', '... Kinan. Go round and don\'t stop. Do it well. The rest is only echo.', 3],
        [172, 'KINAN', 'Grandpa, what DO you call him? The boy?', 2],
        [176, 'MOM', 'One thing at a time, sweetheart.', 1.6],
        [296, 'THE OTHER ONE', 'SAME.', 1.2, 'now'],
        [300, 'SAME', '...', 1.4, 'now'],
        [304, 'DAD', 'That\'s how your mother and I felt when Chenoa learned to say no.', 2.8, 'now'],
        [324, 'KINAN', 'Bye, you.', 1.3, 'now'],
        [328, 'ANNIE', 'Stand still for a bit. Then look who\'s over your head!', 2.6, 'now'],
        [332, 'ANNIE', 'High button first. Count to three. Same\'s button. Count to three. Yours!', 3.2, 'now'],
        [336, 'MOM', 'Ride up on Same! He goes three beats after you.', 3, 'now'],
        [340, 'ANNIE', 'Round and round, bud. Let the two of them catch up!', 2.4, 'now'],
        [344, 'SABUMNIM', '... Kinan. Stand still.', 2, 'now'],
        [348, 'ANNIE', 'Run in there and wait a bit. He\'ll be waiting for you up top!', 2.8, 'now']
      ],
      goal: { col: 246, row: 11 }
    }]
  });
})();
