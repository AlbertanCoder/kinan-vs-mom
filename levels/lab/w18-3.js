/* ============================================================================
   WORLD 18, THE RINGS, LEVEL 3: MIRROR BALL (a test level, never on the map: ?lab=w18-3)
   His own feet turn the ball, and the ball's beams wake whoever they rest on (space/moon.js, MIRROR BALL).
     A  one ball, one beam, one sleeper
     B  two beams, and he only wants one: the grump takes the seat. So he turns it the long way round
     C  a whole bridge: they doze off again, so the one that's furthest goes first
     D  the last one lies on a rail. It goes where he leans, and he runs against it, like a bear in a circus.
        The moons up there hold the strings: he has to stop under each one till a beam wakes it
     E  the rail goes up, and then down. It's a roller coaster: he stays on top, and jumps what hangs in the way
   ============================================================================ */
(function () {
  var W = 1110, h = [], c; for (c = 0; c < W; c++) h.push(null);
  KinanLevels.register({
    id: 'lab-w18-3', world: 0, name: 'MIRROR BALL', theme: 500, up: 20, song: 'space',
    spawn: { col: 3, row: 7 },
    areas: [{
      id: 'moon', name: 'MIRROR BALL', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [[163, 5], [165, 5], [167, 5]], tiles: {}, goldenCandle: { col: 62, row: 2 },
      moon: {
        party: true, ring: false, same: { cues: 1010, at: [-30, 7], len: 60 },
        orbs: {
          decks: [[-20, 168, 128], [4946, 5536, 112]], sign: [150, 16, 3], sign2: [2560, -120, 3], gold: 10,
          hang: [[2028, -2, 88, 14], [2250, -2, 88, 15], [2250, -2, 46, 15], [2776, -2, 88, 17, 18], [2776, -2, 47, 17, 18], [2776, -2, 14, 17, 18]],
          coast: { x: 2898, path: [[0, 122], [60, 122], [420, -70], [500, -70], [760, 122], [870, 122], [1010, 44], [1150, 122], [1260, 122], [1420, 20], [1470, 12], [1700, 122], [1984, 122]], gap: [1490, 1650], low: [820, 1200, 1770], high: [1010],
            moons: [[130, -30, 18, 1], [250, -110, 14, 0], [360, 90, 16, 4], [470, 60, 20, 2], [600, -90, 16, 3], [700, -40, 20, 0], [800, 0, 15, 5], [900, -30, 18, 1], [1000, 180, 17, 4], [1090, -20, 16, 2], [1190, 0, 20, 0], [1300, -40, 15, 3], [1400, 140, 18, 5, { gift: 330 }], [1520, 170, 20, 1], [1590, -70, 16, 2], [1700, 0, 18, 4], [1660, -40, 16, 0, { up: 2 }], [1870, 10, 18, 3]] },
          moons: [
            { at: [290, 130], r: 46, mir: [0], rot: -78 },
            { at: [470, 30], r: 30, hue: 1, can: [60, 120, 180], zz: { to: [430, 100] } },
            { at: [580, 116], r: 44, hue: 3, flag: 1, can: [100, 180, 240] },
            { at: [748, 130], r: 46, mir: [0, -69.5], rot: 22 },
            { at: [918, 35], r: 28, hue: 4, can: [60, 180], zz: { to: [878, 112], seat: 1, need: 48 } },
            { at: [728, 0], r: 26, hue: 0, uw: 0.02, zz: { to: [878, 112], seat: 1, need: 30, grump: 1 } },
            { at: [1010, 110], r: 46, hue: 5, flag: 1, can: [100, 180, 240] },
            { at: [1178, 130], r: 50, mir: [0], rot: 118 },
            { at: [1068, 35], r: 24, hue: 1, can: [0], zz: { to: [1306, 98], nap: 22 } },
            { at: [1208, -5], r: 24, hue: 2, can: [0], ur: [170], uw: 0.016, zz: { to: [1424, 134], nap: 22 } },
            { at: [1042, 160], r: 16, hue: 5, zz: { to: [1098, 70], need: 54 } },
            { at: [1368, 20], r: 24, hue: 4, can: [0], zz: { to: [1540, 94], nap: 22 } },
            { at: [1670, 120], r: 46, hue: 2, flag: 1, can: [40, 80, 180, 240] },
            { at: [1820, 122], r: 42, mir: [0, 90, 225], rot: -67, roll: [1820, 4882] },
            { at: [1964, 34], r: 20, hue: 0, zz: { word: 'Morning already?', to: [1964, 40], need: 22, sing: 1 } },
            { at: [2180, 30], r: 22, hue: 1, zz: { word: 'Got it. ...For now.', to: [2180, 36], need: 22, sing: 1, nap: 9 } },
            { at: [2390, 8], r: 20, hue: 4, zz: { word: 'You found ME!', to: [2390, 18], need: 30, sing: 2 } },
            { at: [2542, 32], r: 24, hue: 5, zz: { word: 'LOW!', to: [2542, 38], need: 18, sing: 1, nap: 11 } },
            { at: [2714, 32], r: 24, hue: 3, zz: { word: 'HIGH!', to: [2714, 38], need: 18, sing: 1, nap: 11 } }
          ]
        },
        props: [['truck', 0, 7], ['annie', 7, 7], ['dad', 9, 7], ['mom', 328, 6], ['dad', 330, 6], ['annie', 332, 6], ['chenoa', 318, 6]]
      },
      talk: [
        [5, 'DAD', 'That\'s a big job for a duster.', 1.6],
        [1010, 'RINGER', 'You\'ve got it GLOWING!', 1.4, 'now'],
        [1014, 'CHENOA', 'I need more pages.', 1.2, 'now'],
        [1018, 'THE SONG', 'I DON\'T NEED YOU...', 1.4, 'now'],
        [1022, 'CHENOA', 'That\'s a good song, but it\'s sad. Whoever sang that didn\'t mean it.', 2.8, 'now'],
        [1026, 'KINAN', '...How do you know?', 1.4, 'now'],
        [1030, 'CHENOA', 'I draw faces. You can hear them, too.', 2, 'now'],
        [1034, 'ANNIE', 'Not HIM! Keep the light off that one!', 1.8, 'now'],
        [1038, 'CHENOA', 'Run the other way. It turns like a ball under a dog.', 2.2, 'now'],
        [1042, 'DAD', 'Lean over, then run BACK! Like a bear at the circus!', 1.8, 'now'],
        [1046, 'CHENOA', 'You can tell me when you want to.', 1.8, 'now'],
        [1058, 'RINGER', 'WE hold those strings! ...When we\'re awake!', 1.6, 'now'],
        [1070, 'KINAN', 'There\'s a hundred of me in there!', 1.6, 'now'],
        [1062, 'RINGER', 'BOTH of them? That\'s a CHORD!', 1.4, 'now'],
        [1066, 'RINGER', 'It takes TWO to lift that one!', 1.6, 'now'],
        [1054, 'ANNIE', 'Too BRIGHT! He\'s going to sneeze!', 1.6, 'now'],
        [1050, 'CHENOA', 'They nod off again! Wake the FAR one first!', 2.2, 'now'],
        [1074, 'DAD', 'That\'s not a rail. That\'s a ROLLER COASTER!', 1.8, 'now']
      ],
      goal: { col: 338, row: 6 }
    }]
  });
})();
