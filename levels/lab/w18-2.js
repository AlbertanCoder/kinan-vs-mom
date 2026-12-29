/* ============================================================================
   WORLD 18, THE RINGS, LEVEL 2: LITTLE MOONS (a test level, never on the map: ?lab=w18-2)
   Down is where your feet are (space/moon.js, LITTLE MOONS).
     A  still ones       run right round one, and off it
     B  they turn        and somebody prickly lives on two of them
     D  the two big wheels  they turn like cogs. Hop on as a moon comes by, change wheels where two moons meet, hop off on the other side
     E  two down low       only from underneath: he runs round to the bottom of the one above, and jumps DOWN. The second one's small, and somebody prickly runs round it
     C  the click        one beat after the flash every moon moves up to where the next one was. So he aims for the gap
     F  the drum line    moons that throw him to the next one, low and high by turns, right when he lands. Too late, and it's only a small hop
   ============================================================================ */
(function () {
  var W = 1110, h = [], c; for (c = 0; c < W; c++) h.push(null);
  KinanLevels.register({
    id: 'lab-w18-2', world: 0, name: 'LITTLE MOONS', theme: 500, up: 20, song: 'space',
    spawn: { col: 5, row: 7 },
    areas: [{
      id: 'moon', name: 'LITTLE MOONS', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [[258, 5], [260, 5], [262, 5]], tiles: {}, goldenCandle: { col: 58, row: -6 },
      moon: {
        party: true, ring: false, same: { cues: 1010, at: [-30, 7], len: 60 },
        orbs: {
          decks: [[-20, 176, 128], [3982, 4536, 112]], sign: [170, 16, 4], sign2: [3388, 0, 4], gold: 8,
          moons: [
            { at: [282, 92], r: 50, hue: 0, word: 'HEE HEE! THAT TICKLES!', can: [20, 60, 100, 180, 260] }, { at: [444, 68], r: 36, hue: 1, ur: [-38], uw: 0, can: [90, 180, 270] }, { at: [560, 126], r: 50, hue: 3, flag: 1, can: [120, 150, 210] },
            { at: [690, 66], r: 42, hue: 2, w: 0.02, word: 'WHEEE!', can: [0, 120, 240] }, { at: [806, 122], r: 36, hue: 4, w: -0.03, word: 'OOH. DIZZY.', can: [60, 180, 300] }, { at: [936, 52], r: 44, hue: 5, w: 0.03, ur: [200], uw: 0.012, can: [45, 135, 225] }, { at: [1076, 112], r: 38, hue: 1, word: 'MMF. FIVE MORE MINUTES.', w: -0.022, ur: [0], uw: -0.016, can: [90, 180, 270] },
            { at: [1226, 70], r: 60, hue: 3, flag: 1, can: [150, 180, 210] }, { at: [936, -72], r: 18, hue: 0, nap: 1 },
            { at: [1744, 72], r: 52, hue: 2, flag: 1, can: [40, 80] },
            { at: [1884, 22], r: 36, hue: 5, w: 0.02, can: [150, 180, 210], cue: 11, look: 46, call: 11 }, { at: [1964, 150], r: 30, hue: 0, word: 'DOWN HERE!', can: [-40, 40] }, { at: [2368, 72], r: 52, hue: 4, flag: 1, can: [40, 80, 120] },
            { at: [2703, -46], r: 18, hue: 0, nap: 1, can: [0, 45, 90, 135, 180, 225, 270, 315] },
            { at: [2104, 34], r: 34, hue: 1, w: -0.04, can: [120, 160, 200], look: 46, call: 15, cue: 11 }, { at: [2196, 162], r: 22, hue: 2, word: 'ONE MORE, DOWN HERE!', ur: [0], uw: 0.03, can: [90] }
          ],
          belt: { from: 7, slots: [[1226, 70], [1372, 92], [1490, 58], [1608, 104]], r: 30, every: 6, can: [0, 180], ur: [1, 200, 0.012] },
          wheel: [{ c: [2582, 78], R: 80, n: 4, r: 25, w: 0.01454, ur: 2, can: [90, 270] }, { c: [2824, 78], R: 80, n: 4, r: 25, w: -0.01454, ur: 'all', can: [0, 180] }],
          drums: { from: [3048, 96, 40], n: 8, x: 3180, dx: 78, lo: 152, hi: 16, r: 24, ur: [3, 6], last: [3890, 58, 34] }
        },
        props: [['truck', 0, 7], ['dad', 8, 7], ['annie', 9, 7], ['mom', 265, 6], ['dad', 267, 6], ['annie', 269, 6], ['truck', 257, 6]]
      },
      talk: [
        [6, 'ANNIE', 'Little moons. They pull you in. Just jump!', 2],
        [1010, 'KINAN', 'I\'m upside down!', 1.4, 'now'],
        [1014, 'ANNIE', 'No, you\'re not. WE are!', 1.6, 'now'],
        [1018, 'DAD', 'Grandpa says the Moon never finishes its supper. It\'s FULL!', 2.4, 'now'],
        [1022, 'KINAN', 'Grandpa didn\'t SAY that.', 1.6, 'now'],
        [1026, 'SABUMNIM', '... Kinan! On Mars you will want to shout. FIRST, BREATHE.', 2.6, 'now'],
        [1030, 'KINAN', '...That\'s a bit late, Sabumnim.', 1.8, 'now'],
        [1034, 'ANNIE', 'Listen for the click. Then jump at where it\'s GOING to be.', 2.6, 'now'],
        [1042, 'ANNIE', 'Off you jump, straight up from your feet!', 2, 'now'],
        [1046, 'KINAN', 'AGAIN! Can we?', 0.9, 'now'],
        [1054, 'ANNIE', 'That one\'s right UNDER you! So go stand on the bottom!', 2, 'now'],
        [1050, 'ANNIE', 'The sign says four more times!', 1.8, 'now']
      ],
      goal: { col: 275, row: 6 }
    }]
  });
})();
