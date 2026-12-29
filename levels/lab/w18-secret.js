/* ============================================================================
   WORLD 18, THE RINGS, THE SECRET LEVEL: THE HUMMING WOODS (a test level, never on the map: ?lab=w18-secret)
   One tiny moon with a whole wood on it. He bounces from treetop to treetop, one tree to a beat, and every tree hums its note:
   so he runs a tune, an old walking song, once round (space/moon.js, THE HUMMING WOODS, ONCE ROUND).
     1  hold right, and it hums itself
     2  two of them are asleep, and they snore right through it: a big bounce goes over them
     3  back and forth between two of them, and a big bounce over the sleeper
     4  the last line has a gap in it, and one tree that doesn't hum. It holds him, for two beats
     *  and round again, with everybody singing. At the back there are four old ones, asleep. A big bounce in the right place wakes them, and each one adds a voice.
        In the gap he hums it himself. And on the way home the lanterns sing the last line under his feet
     gold: the first of the old ones has it in its hair. Each one that wakes up throws it to the next, and the last one gives it to him
   ============================================================================ */
(function () {
  var W = 240, h = [], c; for (c = 0; c < W; c++) h.push(null);
  KinanLevels.register({
    id: 'lab-w18-secret', world: 0, name: 'THE HUMMING WOODS', theme: 500, up: 20, song: 'space',
    spawn: { col: 5, row: 8 },
    areas: [{
      id: 'moon', name: 'THE HUMMING WOODS', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, goldenCandle: { col: 20, row: 2 },
      moon: {
        party: true, ring: false, same: { cues: 160, at: [-30, 7], len: 60 },
        groove: { hum: { deck: [-20, 250], deck2: [960, 1640], x: 440, y: 200, R: 408, arch: 1340, hi: [5, 12, 20, 27], old: [5, 12, 20, 27], wood: 'G E G E A G E | F D z F D G z F D | G E z A G C | G E G E - E D C | o o' } },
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
        [196, 'A TREE', 'Follow the light. We don\'t mind waiting.', 1.8, 'now'],
        [208, 'A TREE', 'Come back when there\'s two of you.', 2, 'now']
      ],
      goal: { col: 87, row: 8 }
    }]
  });
})();
