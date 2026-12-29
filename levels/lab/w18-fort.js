/* ============================================================================
   WORLD 18, THE RINGS, THE FORT: THE NEEDLE (a test level, never on the map: ?lab=w18-fort)
   He runs along the groove of a giant record. The needle follows, and plays what's in it: his own voice (space/moon.js, THE NEEDLE).
   Three rounds, further in every time, and the record bends more and more:
     1  a slam on a raised bit makes a scratch, and the needle can't get past it
     2  the record's warped: the raised bits go up and down
     3  only the needle's own weight lifts them: he has to let it come close
   What it says runs along the groove, and he jumps over it. Then there's no groove left, and it's quiet.
   ============================================================================ */
(function () {
  var W = 150, h = [], c, bits = [], lumps = [], can = [], gaps = [], i;
  for (c = 0; c < W; c++) h.push(null);
  for (i = 0; i < 40; i++) { bits.push([0.42 + i * 0.4, 1], [0.42 + i * 0.4, 2], [0.42 + i * 0.4, 3]); }
  for (i = 0; i < 40; i++) { 
    lumps.push([0.24 + i * 0.4, 18, 1]);                                     /* round 1: one ball of fluff between the bits */
    lumps.push([0.2 + i * 0.4, 18, 2], [0.255 + i * 0.4, 18, 2]);            /* round 2: two close together */
    gaps.push([0.235 + i * 0.4, 54, 3]);                                     /* round 3: a piece is out of the record */
  }
  for (i = 0; i < 160; i++) can.push([0.06 + i * 0.1, i % 2 ? 46 : 12], [0.075 + i * 0.1, i % 2 ? 54 : 12]);
  KinanLevels.register({
    id: 'lab-w18-fort', world: 0, name: 'THE NEEDLE', theme: 500, up: 20, song: 'space',
    spawn: { col: 5, row: 8 },
    areas: [{
      id: 'moon', name: 'THE NEEDLE', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, goldenCandle: { col: 60, row: 3 },
      moon: {
        party: true, ring: false, same: { cues: 90, at: [-30, 7], len: 60 },
        groove: { start: [90], x: 700, y: 150, r0: 320, gap: 46, rs: [300, 200, 118], deck: [-20, 640], deck2: [980, 1700], bits: bits, lumps: lumps, gaps: gaps, can: can, gold: [99, 105] },
        props: [['truck', 0, 8], ['shad', 10, 8], ['dad', 13, 8], ['annie', 16, 8], ['mom', 74, 8], ['chenoa', 77, 8]]
      },
      talk: [
        [3, 'DAD', 'The ring\'s in the MIDDLE! Trip that needle!', 1.8],
        [90, 'KINAN\'S VOICE', 'FINE. STAY THERE.', 1.4, 'now'],
        [94, 'KINAN', '(I KNOW what I said.)', 1.3, 'now'],
        [98, 'DAD', 'You don\'t have to outrun it! Just trip it, and it\'s back where it was!', 2.6, 'now'],
        [102, 'ANNIE', 'The record\'s WARPED! Wait till it\'s UP!', 2, 'now'],
        [106, 'ANNIE', 'It\'s the needle that lifts it! Let it come CLOSE!', 2.2, 'now'],
        [110, 'ALL THE RINGERS', 'ENCORE!', 1.2, 'now'],
        [114, 'THE SONG', 'STAY. (Crrk.) NEED YOU. NEED YOU.', 2.4, 'now'],
        [118, 'RINGER', 'Ooh. I like it better like THAT.', 1.8, 'now'],
        [122, 'KINAN', '...That\'s what I should\'ve said.', 2.2, 'now'],
        [126, 'SHAD', 'It\'s only fluff, bud! SLAM it!', 1.4, 'now'],
        [130, 'KINAN', 'NO! It was coming LOOSE!', 1.5, 'now'],
        [134, 'MOM', 'You okay, my boy? That was a LOUD one.', 2, 'now'],
        [138, 'KINAN', 'The ring\'s still down there. Right in the middle.', 2.2, 'now']
      ],
      goal: { col: 84, row: 8 }
    }]
  });
})();
