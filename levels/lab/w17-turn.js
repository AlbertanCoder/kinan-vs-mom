/* ============================================================================
   WORLD 17, MARS, AFTER THE CASTLE: THE CALL (a test level, never on the map: ?lab=w17-turn)
   One big dish, one call. Hold to talk, let go to listen. He plays the call himself, and from then on it's a film on the same platform (space/moon.js, THE CALL).
   ============================================================================ */
(function () {
  var W = 240, h = [], c; for (c = 0; c < W; c++) h.push(null);
  KinanLevels.register({
    id: 'lab-w17-turn', world: 0, name: 'THE CALL', theme: 500, up: 8, song: 'space',
    spawn: { col: 12, row: 8 },
    areas: [{
      id: 'moon', name: 'THE CALL', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [],
      moon: { mars: true, ring: false, same: { cues: 80, at: [2, 2], met: true, len: 60 }, turn: { btn: 9, horn: 20, rail: 23, mast: 2, row: 8, cast: [4, 6] }, props: [] },
      talk: [
        [80, 'GLITCHY', 'KINAN? Kinan! I\'m here! End of the sky!', 1.9, 'now'],
        [84, 'GLITCHY', 'I found the lost ones! All small. All sad. I tell cookie joke!', 2.4, 'now'],
        [88, 'WALTER', 'STAND ON IT TO TALK. STEP OFF TO LISTEN. NEVER BOTH.', 2.6, 'now'],
        [92, 'KINAN', 'GLITCHY! Come home now. Mom\'s got your jacket.', 2, 'now'],
        [96, 'KINAN', 'And you didn\'t even say goodbye, you only wrote it.', 2.2, 'now'],
        [100, 'KINAN', 'So come home. Okay? ...Please?', 1.8, 'now'],
        [104, 'KINAN', 'Glitchy?', 0.8, 'now'],
        [108, 'KINAN', 'GLITCHY?', 0.8, 'now'],
        [112, 'KINAN', 'FINE! Then STAY there! I don\'t need you!', 2.4, 'now'],
        [116, 'GLITCHY', '...YES, I said! Yes! Yes! Home!', 1.8, 'now'],
        [120, 'GLITCHY', 'I tell the small ones bye. Then home! Kinan? ...Kinan?', 2.6, 'now'],
        [124, 'WALTER', 'THAT WAS IT. ONE CALL.', 1.6, 'now'],
        [128, 'KINAN', 'But did he HEAR me? The last bit?', 1.7, 'now'],
        [132, 'WALTER', 'NO. YOU BOTH TALKED AT ONCE, SO IT ONLY HUMMED.', 2.6, 'now'],
        [136, 'WALTER', 'DO NOT WORRY. AT THIS END I SAVE EVERYTHING.', 2.1, 'now'],
        [140, 'WALTER', 'I AM SENDING IT AGAIN, THE SLOW WAY. IT TAKES NINE DAYS.', 2.7, 'now'],
        [144, 'KINAN', 'No. No, no. Take it back!', 1.5, 'now'],
        [148, 'WALTER', 'IT ONLY SENDS.', 1.2, 'now'],
        [152, 'KINAN', 'Then send SORRY! Send it right NOW!', 1.7, 'now'],
        [156, 'WALTER', 'THE DISH IS HOT. IT HAS TO COOL DOWN.', 1.9, 'now'],
        [160, 'WALTER', 'ELEVEN DAYS.', 1.3, 'now'],
        [164, 'KINAN', 'It\'s not your fault.', 1.6, 'now'],
        [168, 'DAD', 'Did you get him? What did he say?', 1.6, 'now'],
        [172, 'KINAN', 'He said yes.', 1.6, 'now'],
        [176, 'MOM', 'Well, that\'s GOOD! ...Isn\'t it?', 1.9, 'now'],
        [180, 'WALTER', 'TAKE THE SMALL ONE. HE HAS NEVER BEEN ANYWHERE.', 2.2, 'now'],
        [184, 'WALTER', 'HOME BY SIX, PLEASE. IN THE MORNING.', 2, 'now'],
        [188, 'KINAN', 'I have to get there before it does.', 2, 'now'],
        [192, 'GLITCHY', '...JACKET!', 1, 'now'],
        [196, 'GLITCHY', '...OOPS.', 1, 'now'],
        [200, 'KINAN', 'Goodbye, Walter. ...See? That\'s how you do it.', 2.6, 'now'],
        [204, 'WALTER', 'GOODBYE, SMALL. LOUD.', 1.8, 'now'],
        [208, 'DAD', 'I\'ll start the truck!', 1.3, 'now'],
        [212, 'KINAN', 'You only did what I did. You never leave anything out.', 2.4, 'now']
      ],
      goal: { col: 200, row: 8 }
    }]
  });
})();
