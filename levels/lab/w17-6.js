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
  var W = 476, h = [], c, hole = function (c) { return c >= 69 && c < 74 || c >= 133 && c < 270 || c > 314; }; for (c = 0; c < W; c++) h.push(hole(c) ? null : 192);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  C.push([31, 9], [31, 7], [31, 5]); row(33, 35, 4, 1); row(69, 73, 8); C.push([91, 9], [91, 6], [91, 3], [91, 0]); row(93, 95, -3, 1); C.push([110, 8], [110, 5], [108, 2], [108, -1], [110, -4], [110, -7]); row(113, 119, -11); row(166, 170, -20); row(131, 135, -16);
  C.push([152, -9], [158, -13], [163, -21], [195, -18], [201, -22], [208, -20], [211, -16], [214, -13], [222, -11], [229, -15], [235, -13], [242, -9], [245, -5]);
  KinanLevels.register({
    id: 'lab-w17-6', world: 0, name: 'STATIC', theme: 500, up: 34, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'STATIC', cols: W, heights: h,
      solid: [[32, 6, 36, 11], [44, 4, 60, 8], [64, 10, 66, 11], [82, 9, 84, 11], [92, -1, 96, 11], [100, -9, 101, -2],
        [111, -9, 115, 11], [116, -9, 132, -7], [105, -5, 107, 3], [129, -15, 130, -12], [131, -15, 136, -14], [133, -9, 148, -7],
        [164, -18, 172, -6], [178, -18, 187, -17]],
      s2checkpoints: [[40, 11], [77, 11], [100, 11], [117, -10], [137, -10], [168, -19], [180, -19]],
      candles: C, tiles: { gift: [[101, -10, "gold"]] }, goldenCandle: { col: 101, row: -10 },
      moon: {
        mars: true, ring: false,
        same: { cues: 330, fresh: 300, at: [3, 11], met: true, len: 308, devils: [[130, 132, -9, 0.6]], hints: [[20, 32, 21, 500], [44, 68, 20, 600], [77, 92, 22, 700], [101, 112, 23, 900], [139, 148, 21, 600], [178, 188, 21, 600]] },
        stat: { wool: [[20, 10], [23, 10], [26, 10], [46, 10], [49, 10], [52, 10], [55, 10], [58, 10], [77, 10], [79, 10], [80, 7], [102, 10], [104, 10], [106, 10], [108, 10], [110, 10], [121, -11], [123, -11], [125, -11], [139, -11], [141, -11], [143, -11], [179.5, -20], [181.5, -20], [183.5, -20]],
          metal: [[32, 6, 36, 11], [92, -1, 96, 11], [100, -9, 101, -2], [111, 4, 113, 11], [105, -5, 107, 3], [111, -9, 113, -2], [129, -15, 130, -12]],
          sheets: [[87, 0, 11], [99, 2, 11]], light: [119, 131], zap: 284,
          drones: [
            { path: [[146, -192], [160, -192], [163, -322], [168, -322]], wool: [[148, 0], [150, 1]], gates: [[152, 2], [157, 0]] },
            { path: [[185, -336], [206, -336], [214, -236], [236, -236], [243, -130], [262, -130], [275, 150]], idle: 0.8, crash: 1,
              wool: [[190, 0], [192, 1], [203, 0], [216, 0], [218, 1], [227, 0], [229, 1]], gates: [[195, 2], [201, 0], [222, 2], [234, 1]], vents: [[210, 1, 2], [226, -1, 2], [231, 1, 2]], line: [244, 260] }] },
        props: [['truck', 8, 11], ['mom', 13, 11], ['chenoa', 28, 11], ['annie', 42, 11], ['shad', 102, 11], ['dad', 287, 11], ['truck', 290, 11], ['mom', 281, 11]]
      },
      talk: [
        [10, 'MOM', 'Who knits all this?', 1.3],
        [184, 'KINAN', 'I\'m a washing line with legs.', 1.5],
        [295, 'RADIO', 'THAT\'S MARS DONE, SWEETIES. EVERYBODY BACK ON THE ROPE.', 2.4],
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
      goal: { col: 301, row: 11 }
    }]
  });
})();
