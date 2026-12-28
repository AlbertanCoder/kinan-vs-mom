/* ============================================================================
   WORLD 18, THE RINGS, THE SECRET LEVEL: THE HUMMING WOODS (a test level, never on the map: ?lab=w18-secret)
   Every tree hums a note when he steps on its roots, so he runs a tune: an old walking song, one line on every moon (space/moon.js, THE HUMMING WOODS).
     1  once round, and it hums itself
     2  two of them are asleep, and they snore right through it: hop over their roots
     3  only four trees. So back and forth, and hop over the one in the middle when it isn't its turn
     4  the last line has a gap in it, and one tree that doesn't hum. He stands still there, for two beats
     gold: run round the first one backwards
   ============================================================================ */
(function () {
  var W = 300, h = [], c, can = [], k; for (c = 0; c < W; c++) h.push(null);
  function way(x0, y0, x1, y1, n) { for (k = 1; k <= n; k++) can.push([x0 + (x1 - x0) * k / (n + 1), y0 + (y1 - y0) * k / (n + 1)]); }
  way(420, 90, 560, 90, 3); way(740, 80, 860, 80, 3); way(1030, 86, 1150, 96, 3); way(1330, 80, 1430, 70, 3);
  KinanLevels.register({
    id: 'lab-w18-secret', world: 0, name: 'THE HUMMING WOODS', theme: 500, up: 20, song: 'space',
    spawn: { col: 5, row: 8 },
    areas: [{
      id: 'moon', name: 'THE HUMMING WOODS', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, goldenCandle: { col: 20, row: 2 },
      moon: {
        party: true, ring: false, same: { cues: 160, at: [-30, 7], len: 60 },
        last: { wood: 1, deck: [-20, 200, 150], roof: [1440, 1760, 97], sign: [130, 14], dark: 99, top: 3, last: 90, help: 9, can: can,
          moons: [
            { at: [340, 118], r: 56, n: 0, stay: 1, tune: 'G E G E A G E', trees: [[-30, 'G'], [12, 'E'], [54, 'G'], [96, 'E'], [140, 'A'], [184, 'G'], [226, 'E']] },
            { at: [662, 118], r: 62, n: 0, stay: 1, tune: 'F D F D G F D', trees: [[-70, 'F'], [-36, 'D'], [4, 'Z', 'z'], [44, 'F'], [78, 'D'], [112, 'G'], [152, 'Z', 'z'], [192, 'F'], [226, 'D']] },
            { at: [966, 118], r: 54, n: 0, stay: 1, flag: 0, tune: 'G E G E A G C', trees: [[-48, 'E'], [0, 'G'], [48, 'A'], [104, 'C']] },
            { at: [1250, 118], r: 58, n: 0, stay: 1, flag: 0, tune: 'G E G E - E D C', trees: [[-64, 'G'], [-26, 'E'], [12, 'G'], [50, 'E'], [92, '-', '-'], [134, 'E'], [172, 'D'], [210, 'C']] }],
          see: { 0: [360, 110], 1: [682, 110], 2: [986, 110], 3: [1272, 110] }, sit: [],
          say: [[3, 4, 5, 6]] },
        props: []
      },
      talk: [
        [160, 'KINAN', 'It\'s so quiet here.', 1.2, 'now'],
        [164, 'KINAN', 'I know this one! ...I think.', 1.4, 'now'],
        [168, 'A TREE', 'Take your time. We have.', 1.4, 'now'],
        [172, 'A TREE', 'Don\'t mind them. They only know the one note.', 1.8, 'now'],
        [176, 'KINAN', 'What about you? You\'re not humming.', 1.6, 'now'],
        [180, 'A TREE', 'That one\'s keeping the place for somebody.', 1.8, 'now'],
        [184, 'KINAN', 'For who?', 0.8, 'now'],
        [188, 'A TREE', 'They always sing it with a gap in it. Listen.', 2, 'now'],
        [192, 'A TREE', 'There. That\'s where he goes.', 2, 'now'],
        [196, 'A TREE', 'Start again by the arrow. We don\'t mind.', 1.8, 'now']
      ],
      goal: { col: 102, row: 5 }
    }]
  });
})();
