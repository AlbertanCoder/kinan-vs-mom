/* ============================================================================
   WORLD 17, MARS, LEVEL 7: TWO OF HIM (a test level, never on the map: ?lab=w17-7)
   It's windy, the wind is full of lint, and the lint copies Same: a fluffy one, another three beats late, and he hangs high up in the air (space/moon.js, TWO OF HIM).
     A  a gust                 and there he is
     B  a ladder of friends    stand still and they line up: Same at the bottom, the fluffy one over him
     C  a door for three       his button now, Same's from before, and the fluffy one's from before that
     D  how many of him?       it blows harder, and the copy gets copied, five times. Stand still, and there's a tower of him, right up into the sky
     E  the filter shaft       nobody has emptied it for years, and now it all comes up. One more tower,
                               and then there's no gap, only a hatch. He jumps once, and all of them knock
     F  out they come          Kinan first, then Same, then all the others, one beat apart
     G  TIMBER!                it's windy up there. A gust knocks the whole tower of him over: a bridge. The next one Kinan kicks over himself, the way he looks
     H  up on top              and with Kinan on the top one, it falls against the wall like a ladder
     I  the metronome          in the strongest wind it doesn't fall any more, it swings. Every kick in time makes it swing further, and at the end he lets go
     J  the last ring          one, two, three. The small ones go first, and a tuft of the big one stays
   ============================================================================ */
(function () {
  var W = 490, h = [], c, hole = function (c) { return c >= 29 && c < 33 || c >= 67 && c < 71 || c > 168 && c < 182 || c > 199 && c < 213 || c > 240 && c < 275; }; for (c = 0; c < W; c++) h.push(hole(c) ? null : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  C.push([29, 8], [30, 7], [31, 7], [32, 8], [43, 9], [43, 7], [43, 5], [43, 3]); row(66, 71, 7, 1);
  /* what only the row of him can reach */
  [112, 115, 118].forEach(function (c) { C.push([c, 7], [c, 5], [c, 2], [c, 0]); }); C.push([121, 6], [121, 3], [121, 0], [121, -3]);
  C.push([137, -2], [137, -5], [137, -8]); C.push([148, -33], [149, -35], [151, -36], [153, -35], [154, -33]);
  /* TIMBER: over the bridge, along the way that the top one falls, and where the metronome ends */
  row(172, 180, -28, 2); row(203, 211, -28, 2);
  [0.15, 0.3, 0.45, 0.6].forEach(function (a) { C.push([Math.round(221 + Math.sin(a) * 15.4), Math.round(-25 - Math.cos(a) * 15.4)]); });
  [0.5, 0.75, 1, 1.2].forEach(function (a) { [-1, 1].forEach(function (d) { C.push([Math.round(256 + d * Math.sin(a) * 15.4), Math.round(-34 - Math.cos(a) * 15.4)]); }); });
  KinanLevels.register({
    id: 'lab-w17-7', world: 0, name: 'TWO OF HIM', theme: 500, up: 64, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'TWO OF HIM', cols: W, heights: h,
      solid: [[45, 5, 62, 11], [97, -14, 98, 7], [125, 2, 150, 11], [133, -30, 134, -4], [141, -10, 150, -10], [135, -24, 144, -23], [148, -24, 150, -23], [151, -24, 168, 11],
        [182, -24, 199, 11], [213, -24, 230, 11], [231, -33, 240, 11], [241, -33, 257, -32], [275, -37, 345, 11], [291, -59, 292, -42]],
      s2checkpoints: [[40, 11], [60, 4], [76, 11], [102, 11], [129, 1], [142, -11], [159, -25], [184, -25], [213, -25], [236, -34], [278, -38]],
      candles: C, tiles: { gift: [[57, -5], [121, -6, 'gold']] }, goldenCandle: { col: 121, row: -6 },
      moon: {
        mars: true, ring: false,
        same: { cues: 356, at: [3, 11], met: true, len: 320, devils: [[48, 54, 5, 0.8]], hints: [[34, 46, 23, 500], [72, 96, 24, 700], [104, 125, 20, 1100], [135, 151, 21, 1500], [156, 169, 23, 700], [184, 200, 28, 600], [214, 231, 29, 700], [242, 258, 30, 700], [276, 292, 22, 1500]] },
        twin: { born: 19, doors: [[86, 80, 91, 97, 8, 11, 11]], pic: [37, 11], kite: [106, 5], still: [284, 291, -41, -38, -38],
          well: { c: [135, 150], y0: 2, top: -24, lid: -22, hatch: 146, last: -10 },
          tip: { from: 153, land: [277, -38], zones: [[153, 168, 'gust'], [182, 199, 'kick'], [213, 230, 'kick'], [236, 257, 'tock']], beds: [[169, 181, -19], [200, 212, -19]], pics: [[191, -25, 'kick'], [216, -25, 'ride'], [243, -34, 'tock']] } },
        twister: { winds: [[14, 33, 1, 1.1, 4, 3]] },
        props: [['truck', 8, 11], ['dad', 20, 11], ['annie', 74, 11], ['mom', 101, 11], ['dad', 103, 11], ['mom', 131, 1], ['dad', 163, -25], ['annie', 187, -25], ['mom', 226, -25], ['shad', 238, -34], ['shad', 298, -38], ['mom', 301, -38], ['dad', 303, -38]]
      },
      talk: [
        [9, 'DAD', 'Windy.', 0.9],
        [73, 'ANNIE', 'A door for three. Who\'s been standing where?', 2.2],
        [90, 'GRANDPA', '... NACHO cheese. Three out of ten. You rushed it.', 2.6],
        [93, 'DAD', 'That\'s from the MOON!', 1.4],
        [95, 'KINAN', 'He\'s right, though.', 1.3],
        [126, 'KINAN', 'Grandpa, what DO you call him? The boy?', 2],
        [128, 'MOM', 'One thing at a time, sweetheart.', 1.6],
        [396, 'THE OTHER ONE', 'SAME.', 1.2, 'now'],
        [400, 'SAME', '...', 1.4, 'now'],
        [404, 'DAD', 'That\'s how your mother and I felt when Chenoa learned to say no.', 2.8, 'now'],
        [408, 'DAD', 'How many of him ARE there?', 1.6, 'now'],
        [412, 'MOM', 'And not ONE of them wiped his feet.', 1.8, 'now'],
        [416, 'MOM', 'Who forgot to clean the FILTER? Up, Kinan! UP!', 2, 'now'],
        [424, 'KINAN', 'Bye, you.', 1.3, 'now'],
        [428, 'SABUMNIM', '... Kinan. Do it once. Do it well. The rest is only echo.', 2.6, 'now'],
        [432, 'DAD', '...I was GOING to do that.', 1.6, 'now'],
        [436, 'ANNIE', 'Stand still right by the wall. They\'ll line up for you!', 2.4, 'now'],
        [440, 'ANNIE', 'Under the gap, bud! Wait for them there, and then climb.', 2.6, 'now'],
        [444, 'SABUMNIM', '... Kinan. Stand still.', 2, 'now'],
        [448, 'ANNIE', 'Stand still for a bit. Then look who\'s over your head!', 2.6, 'now'],
        [452, 'ANNIE', 'High button first. Count to three. Same\'s button. Count to three. Yours!', 3.2, 'now'],
        [460, 'SHAD', 'Jump once under that hatch, bud. Then let THEM knock.', 2.4, 'now'],
        [464, 'DAD', 'TIMBER!', 1.2, 'now'],
        [468, 'ANNIE', 'Wait till they\'re all in line, bud. Then kick, and run!', 2.8, 'now'],
        [472, 'MOM', 'Climb up to the top one first. And THEN you kick, sweetheart.', 2.8, 'now'],
        [476, 'SHAD', 'It\'s a swing, bud. Kick the way it\'s going.', 2.4, 'now']
      ],
      goal: { col: 309, row: -38 }
    }]
  });
})();
