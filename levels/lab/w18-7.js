/* ============================================================================
   WORLD 18, THE RINGS, LEVEL 7: THE SPEAKER TOWER (a test level, never on the map: ?lab=w18-7)
   The song carries him: up on NEED (three beats), and on YOU (one beat) it stops for breath (space/moon.js, THE SPEAKER TOWER).
     1  three horns: up on NEED, and be on the next ledge before YOU
     2  the ledges hop on NEED, and a jump right then goes twice as high. Squeals across the way, every other time
     3  horns on the walls blow sideways, over a long drop
     4  Shad's floor. The band's out for a minute, and it's quiet
     5  two choirs that answer each other: when one stops for breath the other one sings, so change over in the air
     6  one long NEEEEED, all the way up the middle, between the squeals, and out of the top like a cork
     7  and one last push, to where the record is
   ============================================================================ */
(function () {
  var W = 240, h = [], c, can = [], k;
  for (c = 0; c < W; c++) h.push(null);
  function up(x, y, n, d) { for (k = 0; k < n; k++) can.push([x, y - k * (d || 22)]); }
  function row(x, y, n, d) { for (k = 0; k < n; k++) can.push([x + k * d, y]); }
  up(250, 130, 4); up(400, 26, 4); up(262, -86, 4);
  up(146, -290, 4); up(276, -392, 4); row(180, -712, 7, 26);
  up(410, -690, 3); row(96, -806, 4, 26);
  up(198, -930, 3); up(284, -1010, 3); up(198, -1100, 3); up(284, -1190, 3); up(372, -1330, 3); row(170, -1500, 7, 26); up(198, -1520, 4); up(284, -1590, 3);
  up(270, -1730, 3); up(210, -1840, 3); up(240, -1935, 3); up(270, -2030, 3); up(206, -2120, 3); up(202, -2220, 3); up(280, -2320, 3);
  row(66, -2432, 4, 18);
  KinanLevels.register({
    id: 'lab-w18-7', world: 0, name: 'THE SPEAKER TOWER', theme: 500, up: 180, song: 'space',
    spawn: { col: 5, row: 9 },
    areas: [{
      id: 'moon', name: 'THE SPEAKER TOWER', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, goldenCandle: { col: 60, row: 1 },
      moon: {
        party: true, ring: false, same: { cues: 100, at: [-30, 7], len: 60 },
        tower: { start: [96, 170], walls: [60, 440], top: -2417, end: [470, 820], shad: 330,
          quiet: [-880, -1000, 1500], duet: [-900, -1690], long: [240, 130, 13, -1690], sec: [-240, -880, -1680], open: [-600, -880], lift: 640, goal: 760,
          led: [[60, 170, 380, 'floor'], [300, 64, 136], [232, -48, 110], [112, -164, 108],
            [60, -240, 380, 'floor'], [110, -372, 80], [240, -492, 80], [70, -600, 80], [180, -560, 50],
            [370, -650, 70], [280, -742, 88], [70, -770, 80],
            [60, -880, 380, 'floor'],
            [326, -1286, 100], [346, -1412, 84], [64, -1452, 92], [60, -1604, 72], [60, -1680, 380, 'long'],
            [60, -2417, 114, 'roof'], [305, -2417, 525, 'roof']],
          horn: [[250, 50, 170, 44], [400, 50, 64, -70], [262, 50, -48, -186], [146, 50, -164, -262],
            [410, 50, -650, -764], [96, 50, -770, -902],
            [198, 66, -880, -1020, 'L'], [284, 66, -925, -1110, 'R'], [198, 66, -1022, -1290, 'L'], [284, 66, -1112, -1334, 'R'], [198, 66, -1452, -1656, 'L'], [284, 66, -1530, -1702, 'R', -1680],
            [240, 140, -1680, -2530, 'N']],
          side: [[70, 400, -764, -668, 1], [90, 420, -858, -752, -1], [90, 420, -1572, -1480, -1]],
          zap: [[190, -430, 310, -430, 'odd'], [80, -540, 168, -540, 'even'], [226, -842, 226, -812, 'odd'], [290, -778, 290, -746, 'even'],
            [241, -1262, 241, -1226, 'odd'], [330, -1352, 420, -1352, 'odd'], [241, -1612, 241, -1576, 'even'],
            [165, -1770, 236, -1770, 'N'], [246, -1865, 318, -1865, 'N'], [165, -1960, 214, -1960, 'N'], [268, -1960, 318, -1960, 'N'], [165, -2055, 236, -2055, 'Na'], [246, -2055, 318, -2055, 'Nb'], [165, -2150, 236, -2150, 'Na'], [246, -2150, 318, -2150, 'Nb'],
            [165, -2245, 236, -2245, 'Na'], [246, -2245, 318, -2245, 'Nb'], [165, -2345, 236, -2345, 'Na'], [246, -2345, 318, -2345, 'Nb']],
          flags: [[90, -240], [100, -880], [90, -1680], [84, -1452]], gold: [84, -1626], can: can,
          say: [[171, 5], [64, 0], [-48, 1], [-47, 2], [-240, 3], [-1680, 4]] },
        props: []
      },
      talk: [
        [100, 'KINAN', 'Quit YELLING at me!', 1.2, 'now'],
        [104, 'SHAD', 'That\'s you, bud.', 1.2, 'now'],
        [108, 'KINAN', 'I KNOW it\'s me!', 1.2, 'now'],
        [112, 'SHAD', 'It jumps when you\'re loudest. So do you, I guess!', 2, 'now'],
        [116, 'SHAD', 'I\'d hold my breath, but it looks like THEY\'RE going to!', 2, 'now'],
        [120, 'SHAD', 'Count it. It pushes on "need", and it lets go on "you".', 2.4, 'now'],
        [124, 'KINAN', 'How\'d YOU get up here?', 1.2, 'now'],
        [128, 'SHAD', 'Elevator.', 0.7, 'now'],
        [132, 'KINAN', 'There\'s an ELEVATOR?', 1, 'now'],
        [136, 'SHAD', 'You know, I shouted at that console for three weeks when I built it.', 1.9, 'now'],
        [140, 'SHAD', 'It never took it personally. ...He might, though.', 1.9, 'now'],
        [144, 'KINAN', 'Yeah.', 0.7, 'now'],
        [148, 'SHAD', 'So let\'s go up and find it.', 1.1, 'now'],
        [152, 'KINAN', 'They\'re ALL off.', 1.7, 'now'],
        [156, 'SHAD', 'Turns out it goes all the way up.', 1.3, 'now'],
        [160, 'SHAD', 'They\'re not ALL off. See that red one? That\'s your record.', 1.9, 'now'],
        [164, 'KINAN', 'Then that\'s where I\'m going.', 1.2, 'now'],
        [168, 'KINAN', 'That\'s the whole PARTY?', 1.6, 'now'],
        [172, 'SHAD', 'Hear that? Up there YOU pushes, too!', 2, 'now'],
        [176, 'SHAD', 'Wait for the big NEED. When it hops, YOU hop!', 2.2, 'now']
      ],
      goal: { col: 47, row: -152 }
    }]
  });
})();
