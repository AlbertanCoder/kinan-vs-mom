/* ============================================================================
   WORLD 18, THE RINGS, AFTER THE CASTLE: THE MICROPHONE (a test level, never on the map: ?lab=w18-turn)
   The music's off and everybody's looking. He walks up to it and says it himself: four times, a bit more every time. There's no hurry.
   Then a film, and at the end a microphone that sends whatever he says (space/moon.js, THE MICROPHONE).
   ============================================================================ */
(function () {
  var W = 220, h = [], c; for (c = 0; c < W; c++) h.push(null);
  KinanLevels.register({
    id: 'lab-w18-turn', world: 0, name: 'THE MICROPHONE', theme: 500, up: 6, song: 'space',
    spawn: { col: 10, row: 7 },
    areas: [{
      id: 'moon', name: 'THE MICROPHONE', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {},
      moon: { party: true, ring: false, same: { cues: 60, at: [-30, 7], len: 40 }, mic: { at: [216, 114], mom: 132, dad: 100, end: 640 }, props: [] },
      talk: [
        [60, 'KINAN', 'Um. Hi.', 1.2, 'now'],
        [64, 'KINAN', 'That was me. In the song.', 1.8, 'now'],
        [68, 'KINAN', 'Glitchy, I didn\'t mean it.', 1.8, 'now'],
        [72, 'KINAN', 'You DID answer. I just couldn\'t hear you.', 2.4, 'now'],
        [76, 'KINAN', 'And nobody took him. There\'s just some people with flashlights.', 2.8, 'now'],
        [80, 'KINAN', 'The taking bit was me.', 2, 'now'],
        [84, 'KINAN', 'He wanted to help somebody, and I said no, and he went by himself.', 3, 'now'],
        [88, 'KINAN', 'He left a note.', 1.6, 'now'],
        [92, 'KINAN', 'Mom, I told you it took him.', 2.2, 'now'],
        [96, 'MOM', 'I heard you tell him no. I was in the hallway.', 2.4, 'now'],
        [100, 'KINAN', 'You KNEW?', 1.2, 'now'],
        [104, 'MOM', 'I wondered. And then I saw your arm go round that form, and I knew.', 3, 'now'],
        [108, 'MOM', 'And I didn\'t ask. I wanted you to say it first.', 2.4, 'now'],
        [112, 'MOM', 'So you\'ve been carrying that all by yourself, and they\'ve been sitting there without any lamps.', 3.8, 'now'],
        [116, 'MOM', 'That was wrong of me.', 1.8, 'now'],
        [120, 'KINAN', 'It was really heavy.', 1.8, 'now'],
        [124, 'DAD', 'When I was nine I told your grandpa that a cow put his truck through the fence.', 3.2, 'now'],
        [128, 'DAD', 'He let me say it for a week. It was the longest week of my life.', 2.8, 'now'],
        [132, 'DAD', 'The cow never forgave me.', 1.8, 'now'],
        [136, 'MOM', 'I bet it was.', 1.4, 'now'],
        [140, 'MOM', 'Come down.', 1.2, 'now'],
        [144, 'EVERY LOUDSPEAKER', 'NOT TAKEN. NOT TAKEN. WENT TO HELP.', 3, 'now'],
        [148, 'RINGER', 'But who turned them off, then?', 1.7, 'now'],
        [152, 'KINAN', '...That was sort of me, too.', 1.8, 'now'],
        [156, 'COMET', 'That one was for everybody. And this one\'s for HIM.', 2.4, 'now'],
        [160, 'DAD', 'Can it catch up?', 1.2, 'now'],
        [164, 'COMET', 'Nobody passes anybody up there, man. It can\'t be first. But it can be NEXT.', 3, 'now'],
        [168, 'COMET', 'It\'s wireless. Whatever you say into that gets in line behind the red one.', 3, 'now'],
        [172, 'COMET', 'There\'s nothing in the rules about how MANY.', 2, 'now'],
        [176, 'MOM', 'Which way\'s the end of the sky?', 1.6, 'now'],
        [180, 'COMET', 'Straight up. But it\'s solid ice from here. I don\'t take it, and I\'m a COMET.', 3, 'now'],
        [184, 'COMET', 'Go in by the Lost and Found. He\'s up on its roof.', 2.4, 'now']
      ],
      goal: { col: 200, row: 12 }
    }]
  });
})();
