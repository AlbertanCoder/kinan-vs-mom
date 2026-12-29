/* ============================================================================
   WORLD 17, MARS, LEVEL 6: STATIC (a test level, never on the map: ?lab=w17-6)
   Wool makes his hair stand up, and then small things stick to him (space/moon.js, STATIC). Three on: he can walk up metal. Five: too heavy to jump.
     A  a door            three balls of wool, and up he goes
     B  too much          a low tunnel full of wool. He can't jump, so he shakes it off. And then Same does what he did
     C  the dryer sheet   it takes everything off him. So he leaves it all on this side, and Same sends it after him
     D  between two doors take what you need, and leave the rest
     E  the light         it looks at him, and sees washing
     F  the drone         it carries washing, and with three things on him he is washing. Heavy hangs low: wool puts one on, JUMP shakes one off
     G  all of it         steam, dives, and a line where everything comes along. The drone gives notice
   ============================================================================ */
(function () {
  var W = 482, h = [], c, hole = function (c) { return c >= 69 && c < 74 || c >= 133 && c < 276 || c > 320; }; for (c = 0; c < W; c++) h.push(hole(c) ? null : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  C.push([31, 9], [31, 7], [31, 5]); row(33, 35, 4, 1); row(69, 73, 8); C.push([91, 9], [91, 6], [91, 3], [91, 0]); row(93, 95, -3, 1); C.push([110, 8], [110, 5], [108, 2], [108, -1], [110, -4], [110, -7]); row(113, 119, -11); row(172, 176, -20); row(131, 135, -16);
  C.push([152, -9], [164, -13], [169, -21], [201, -18], [207, -22], [214, -20], [217, -16], [220, -13], [228, -11], [235, -15], [241, -13], [248, -9], [251, -5]);
  KinanLevels.register({
    id: 'lab-w17-6', world: 0, name: 'STATIC', theme: 500, up: 34, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'STATIC', cols: W, heights: h,
      solid: [[32, 6, 36, 11], [44, 4, 60, 8], [64, 10, 66, 11], [82, 9, 84, 11], [92, -1, 96, 11], [100, -9, 101, -2],
        [111, -9, 115, 11], [116, -9, 132, -7], [105, -5, 107, 3], [129, -15, 130, -12], [131, -15, 136, -14], [133, -9, 148, -7],
        [170, -18, 178, -6], [184, -18, 193, -17]],
      s2checkpoints: [[40, 11], [77, 11], [100, 11], [117, -10], [137, -10], [174, -19], [186, -19]],
      candles: C, tiles: { gift: [[101, -10, "gold"]] }, goldenCandle: { col: 101, row: -10 },
      moon: {
        mars: true, ring: false,
        same: { cues: 330, fresh: 300, at: [3, 11], met: true, len: 314, devils: [[130, 132, -9, 0.6]], hints: [[20, 32, 21, 500], [44, 68, 20, 600], [77, 92, 22, 700], [101, 112, 23, 900], [139, 148, 21, 600], [184, 194, 21, 600]] },
        stat: { wool: [[20, 10], [23, 10], [26, 10], [46, 10], [49, 10], [52, 10], [55, 10], [58, 10], [77, 10], [79, 10], [80, 7], [102, 10], [104, 10], [106, 10], [108, 10], [110, 10], [121, -11], [123, -11], [125, -11], [139, -11], [141, -11], [143, -11], [185.5, -20], [187.5, -20], [189.5, -20]],
          metal: [[32, 6, 36, 11], [92, -1, 96, 11], [100, -9, 101, -2], [111, 4, 113, 11], [105, -5, 107, 3], [111, -9, 113, -2], [129, -15, 130, -12]],
          sheets: [[87, 0, 11], [99, 2, 11]], light: [119, 131], zap: 290,
          drones: [
            { path: [[146, -192], [166, -192], [169, -322], [174, -322]], wool: [[148, 0], [150, 1]], gates: [[152, 2], [163, 0]] },
            { path: [[191, -336], [212, -336], [220, -236], [242, -236], [249, -130], [268, -130], [281, 150]], idle: 0.8, crash: 1,
              wool: [[196, 0], [198, 1], [209, 0], [222, 0], [224, 1], [233, 0], [235, 1]], gates: [[201, 2], [207, 0], [228, 2], [240, 1]], vents: [[216, 1, 2], [232, -1, 2], [237, 1, 2]], line: [250, 266] }] },
        props: [['truck', 8, 11], ['mom', 13, 11], ['chenoa', 28, 11], ['annie', 42, 11], ['shad', 102, 11], ['dad', 293, 11], ['truck', 296, 11], ['mom', 287, 11]]
      },
      talk: [
        [10, 'MOM', 'Who knits all this?', 1.3],
        [190, 'KINAN', 'I\'m a washing line with legs.', 1.5],
        [301, 'RADIO', 'THAT\'S MARS DONE, SWEETIES. EVERYBODY BACK ON THE ROPE.', 2.4],
        [330, 'KINAN', 'It crackles!', 1.1, 'now'],
        [342, 'KINAN', 'I\'m sticky. Everywhere.', 1.4, 'now'],
        [430, 'CHENOA', 'Don\'t move! Your HAIR! That\'s the best one yet.', 1.8, 'now'],
        [434, 'KINAN', 'Is it bad?', 0.9, 'now'],
        [438, 'CHENOA', 'It\'s two pages.', 1.2, 'now'],
        [442, 'LINT', 'Wait for US!', 1.1, 'now'],
        [346, 'LINT', 'Hi.', 1, 'now'],
        [350, 'KINAN', 'Um. Hi. You can stay till the door.', 1.6, 'now'],
        [354, 'LINT', 'We\'re back!', 1.2, 'now'],
        [358, 'KINAN', 'Hey! Give those BACK!', 1.3, 'now'],
        [362, 'KINAN', 'The light! You go FIRST, Same! Just this once!', 2, 'now'],
        [366, 'KINAN', 'So CLOSE! Why doesn\'t it ding? It dinged for GLITCHY.', 2.2, 'now'],
        [370, 'KINAN', '...Oh, come ON.', 1.3, 'now'],
        [378, 'DAD', 'Nobody touch the truck.', 1.4, 'now'],
        [382, 'DAD', 'I was checking.', 1.2, 'now'],
        [426, 'LINT', 'Is this the door?', 1.4, 'now'],
        [410, 'SHAD', 'You\'re carrying too much. Hop and slam, that shakes it off.', 2.4, 'now'],
        [414, 'CHENOA', 'Get some wool on you! With three things on you, metal holds you.', 2.4, 'now'],
        [418, 'ANNIE', 'Leave it all on this side and go through. Then wait for Same\'s slam.', 2.6, 'now'],
        [422, 'SHAD', 'Five\'s too heavy to jump across, bud. Let the sheet take it all, and then take three!', 2.6, 'now'],
        [446, 'KINAN', 'It thinks I\'m WASHING!', 1.4, 'now'],
        [450, 'SHAD', 'Heavy hangs low, bud. Wool puts one on. JUMP shakes one off.', 2.6, 'now'],
        [454, 'KINAN', 'No! No more! Not the SPOONS!', 1.6, 'now'],
        [458, 'KINAN', 'I\'m okay! It\'s all socks!', 1.4, 'now']
      ],
      goal: { col: 307, row: 11 }
    }]
  });
})();
