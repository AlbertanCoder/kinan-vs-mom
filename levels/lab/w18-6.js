/* ============================================================================
   WORLD 18, THE RINGS, LEVEL 6: CROWD SURFING (a test level, never on the map: ?lab=w18-6)
   The Ringers pass him along over their heads, whichever way he leans (space/moon.js, CROWD SURFING).
     1  a straight room: they clap on every fourth beat, and then their hands aren't there. A slam on them, and they throw him
     2  the back door: they mean well, and they're all pushing the wrong way
     3  beach balls, and a clap that runs through the crowd like a wave
     4  up the wall and along the ceiling. Left's still left
     5  LIT! TLE! ONE! Three throws on the beat, down to the stage in the middle
   ============================================================================ */
(function () {
  var W = 420, h = [], c, can = [];
  for (c = 0; c < W; c++) h.push(null);
  function arc(s, n, up, lo) { for (var k = 0; k < n; k++) can.push([s + k * 22, (lo || 12) + Math.sin(k / (n - 1) * 3.14) * up]); }
  arc(210, 4, 0); arc(330, 5, 34); arc(570, 8, 104); arc(790, 6, 34); arc(1060, 5, 0); arc(1565, 6, 100);
  arc(1200, 6, 0); arc(1400, 6, 34); arc(1760, 5, 0); arc(1790, 7, 40, 128); arc(1960, 5, 34); arc(2226, 9, 104); arc(2500, 10, 0, 32); arc(2756, 9, 70, 40);
  /* the big wave: three hops on it, and from the first one a slam throws him out to the golden candle */
  function hop(s) { for (var t = 3; t < 38; t += 6) can.push([s + t * 4.6, 39 + (t < 22 ? 4.6 * t - 0.105 * t * t : 50 - 0.19 * (t - 22) * (t - 22))]); }
  hop(3050); hop(3420); hop(3640); [3004, 3026, 3290, 3330, 3370, 3610, 3835].forEach(function (s) { can.push([s, 40]); }); [[3143, 74], [3162, 103], [3180, 129], [3199, 149]].forEach(function (q) { can.push(q); });
  arc(3890, 10, 100, 30); arc(4150, 5, 34); arc(4410, 4, 34); arc(4700, 9, 100, 30); arc(4720, 8, 40, 188); [[5010, 93], [5027, 132], [5044, 164], [5150, 172], [5165, 148], [5178, 116], [5190, 78]].forEach(function (q) { can.push(q); });
  KinanLevels.register({
    id: 'lab-w18-6', world: 0, name: 'CROWD SURFING', theme: 500, up: 20, song: 'space',
    spawn: { col: 7, row: 9 },
    areas: [{
      id: 'moon', name: 'CROWD SURFING', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, goldenCandle: { col: 60, row: 1 },
      moon: {
        party: true, ring: false, same: { cues: 300, at: [-30, 7], len: 60 },
        surf: { start: [110, 170], deck: [-20, 300, 170], x0: 300, y: 178, x1: 3300, r: 100, top: -150, x2: 1282, deck2: [1202, 1802, 10],
          gaps: [[590, 725], [990, 1034, 'door'], [1590, 1680], [2250, 2375], [2768, 2930], [3900, 4085], [4700, 4885], [5018, 5190]],
          claps: [[150, 470, 4, 1], [805, 940, 5, 2], [1230, 1500, 5, 2], [1980, 2160, 4, 1, -6], [4130, 4310, 4, 1, -7], [4400, 4520, 3, 1], [5240, 5340, 4, 1]],
          push: [[1040, 1400, -1.4]], door: [990, 1034], humps: [[2470, 2764, 4.2, 5], [2985, 3896, 4.6, 8, 1.55], [4530, 4696, 4.6, 5]], gold: [3238, 12], balls: [[2180, 1740, 1.3], [4395, 4100, 1.3], [4990, 0, 0, 1]], slam: 3125,
          /* what he can steer into while they throw him: which throw, how far along, how high */
          vcan: [[1, -20, 36], [1, -36, 54], [1, -48, 66], [2, 22, 58], [2, 42, 88], [2, 54, 108], [3, -18, 66], [3, -36, 104], [3, -46, 140], [3, 18, 66], [3, 36, 104], [3, 46, 140]],
          flags: [745, 1730, 2420, 2945, 3460, 4345], mom: [975, 740, 650], signs: [[1060, 26], [3060, 14], [1205, -70, 1]], can: can,
          say: [[1050, 4], [1450, 5], [1740, 6], [5180, 7]] },
        props: []
      },
      talk: [
        [300, 'RINGERS', 'LIT-TLE ONE! LIT-TLE ONE!', 1.4, 'now'],
        [304, 'KINAN', 'I\'m looking for my friend!', 1.2, 'now'],
        [308, 'RINGER', 'Aww! Is he at the party?', 1.2, 'now'],
        [312, 'KINAN', 'No! He\'s at the end of the sky!', 1.5, 'now'],
        [316, 'RINGERS', 'The door\'s THIS way, dear!', 1.6, 'now'],
        [320, 'RINGER', 'What\'s this song ABOUT, anyway?', 1.5, 'now'],
        [324, 'RINGER', 'A sandwich. "Need you, need you." He\'s hungry.', 2.2, 'now'],
        [328, 'ALL THE RINGERS', 'ON THE BEAT! LIT! TLE! ONE!', 1.6, 'now'],
        [332, 'MOM', 'JUMP when they clap, sweetheart!', 1.8, 'now'],
        [336, 'MOM', 'I\'m all RIGHT! I\'m just going to see what\'s over here!', 2.2, 'now'],
        [340, 'MOM', 'I was in a band once.', 1.6, 'now'],
        [344, 'KINAN', 'WHAT?', 0.9, 'now'],
        [348, 'MOM', 'Go on. You\'re in a hurry.', 1.6, 'now'],
        [352, 'MOM', 'Slam DOWN on them, sweetheart! They\'ll throw you!', 2, 'now'],
        [356, 'RINGER', 'Jump when the circle\'s small!', 1.6, 'now'],
        [360, 'MOM', 'Wait for the WAVE, sweetheart! Let it take you!', 2, 'now']
      ],
      goal: { col: 108, row: 0 }
    }]
  });
})();
