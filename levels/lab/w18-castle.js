/* ============================================================================
   WORLD 18, THE RINGS, THE CASTLE: DJ COMET (a test level, never on the map: ?lab=w18-castle)
   Tag, round nine little moons, with the fastest thing in the sky (space/moon.js, DJ COMET).
     1  he's it: be off the moon he points at. 24 beats, and there's a lamp for each
     2  Kinan's it. Nobody ever caught him. But he always goes left
     3  whoever runs on a moon turns it: run left till it spins the other way, get off, and let him land on it. Three tags.
        Then the stage stands up: it's a record as big as the whole show, he comes round and round on it, and it's the same trick
   Then the wish.
   ============================================================================ */
(function () {
  var W = 200, h = [], c;
  for (c = 0; c < W; c++) h.push(null);
  KinanLevels.register({
    id: 'lab-w18-castle', world: 0, name: 'DJ COMET', theme: 500, up: 6, song: 'space',
    spawn: { col: 5, row: 8 },
    areas: [{
      id: 'moon', name: 'DJ COMET', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, goldenCandle: { col: 28, row: 8 },
      moon: {
        party: true, ring: false, same: { cues: 60, at: [-30, 7], len: 40 },
        dj: { deck: [-20, 290, 150], ring: [520, 108, 164, 70, 9, 17], fam: [['dad', 22, 150, 0], ['dad', 690, 200, 1], ['annie', 40, 150], ['mom', 58, 150], ['chenoa', 326, 200], ['shad', 714, 200]] },
        props: []
      },
      talk: [
        [60, 'KINAN', 'WAIT! You can\'t send that!', 1.2, 'now'],
        [64, 'COMET', 'Little dude, I ALWAYS send number one. The whole sky\'s waiting.', 2.2, 'now'],
        [68, 'KINAN', 'Please!', 0.7, 'now'],
        [72, 'COMET', 'Tell you what. Catch me, and you get a wish.', 1.8, 'now'],
        [76, 'COMET', 'Nobody ever has.', 1, 'now'],
        [80, 'COMET', 'I\'ll start. I\'m IT!', 1, 'now'],
        [84, 'DAD', 'He\'s pointing right at you! Get off that moon!', 1.6, 'now'],
        [88, 'COMET', 'Ooh, NICE one!', 0.9, 'now'],
        [92, 'COMET', 'You\'re QUICK, little dude!', 1.1, 'now'],
        [96, 'DAD', 'He tells you where he\'s going, buddy! Just be somewhere else!', 2, 'now'],
        [100, 'COMET', 'Whew! Nobody ever got away that long!', 1.6, 'now'],
        [104, 'COMET', 'Now YOU\'RE it!', 0.9, 'now'],
        [108, 'KINAN', 'Why do you always go the same way ROUND?', 1.6, 'now'],
        [112, 'COMET', 'It\'s my best side.', 1.1, 'now'],
        [116, 'DAD', 'You\'ll never catch him, buddy. So don\'t! Get the MOON to do it!', 2.4, 'now'],
        [120, 'COMET', 'That\'s... huh! ...I couldn\'t get... ANYWHERE...', 1.8, 'now'],
        [124, 'COMET', 'That\'s TWICE! That\'s my PERSONAL BEST!', 1.6, 'now'],
        [128, 'KINAN', 'I wish that nobody ever hears it.', 1.8, 'now'],
        [132, 'DAD', 'Run left till it turns the other way! Then get OFF it!', 2, 'now'],
        [136, 'COMET', 'Okay, little dude. A wish is a wish.', 1.5, 'now'],
        [140, 'KINAN', 'Catch it!', 0.8, 'now'],
        [144, 'COMET', 'I can\'t. That\'s not music. That\'s words.', 1.8, 'now'],
        [148, 'COMET', 'I can break a record. I can\'t break THAT.', 1.8, 'now'],
        [152, 'RINGER', 'How did it go again? Need... need SOMETHING... Gone!', 2, 'now'],
        [156, 'KINAN', 'But HE\'LL still hear it.', 1.4, 'now'],
        [160, 'COMET', 'Yeah. Once. But nobody\'s ever going to DANCE to it.', 2.2, 'now'],
        [164, 'COMET', 'You can\'t take one back.', 1.4, 'now'],
        [168, 'COMET', 'You can\'t take one back. But you can make sure it isn\'t the LAST one he gets.', 3.4, 'now'],
        [172, 'COMET', 'Nobody... EVER...', 1.2, 'now'],
        [176, 'DAD', 'It\'s the same trick, buddy! Only BIGGER!', 1.8, 'now'],
        [180, 'COMET', 'Okay! The BIG record! FULL speed!', 1.5, 'now']
      ],
      goal: { col: 35, row: 6 }
    }]
  });
})();
