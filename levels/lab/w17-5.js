/* ============================================================================
   WORLD 17, MARS, LEVEL 5: THE DAY SHIFT (a test level, never on the map: ?lab=w17-5)
   Big rovers roll to work in a line, like ducks, and stop dead for every interesting rock (space/moon.js, THE DAY SHIFT). Their backs are a bridge, and a train.
     A  a rock for you      Kinan's kick calls the line over. Three beats later Same kicks one too, much further, and off they go again. With Kinan on top
     B  the morning train   walls to hop over. And a rock in the way, with another rock under it
     C  the light           over the hill, and right up to the edge
     D  no use to him       his own rock sends them the wrong way. Same's sends them right under his feet
     E  home time           the bell has rung, and nothing moves them now. Except a rock on a fishing rod: they run after it, and never get it.
                            A kick makes the rock swing up, and the whole line jumps. Three beats later Same kicks, and it jumps again: every second hole is his.
                            One after the other gets home and brakes, so Kinan had better move up. And the last hole is far too wide for one kick:
                            the second one he has to do together with Same
   ============================================================================ */
(function () {
  var W = 740, h = [], c, hole = function (c) { return c >= 26 && c < 58 || c >= 76 && c < 140 || c >= 159 && c < 215 || c >= 233 && c < 573 || c > 640; }; for (c = 0; c < W; c++) h.push(hole(c) ? null : 144);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  C.push([40, 5], [42, 4], [43, 3], [44, 3], [45, 4], [47, 5]); row(50, 56, 6); row(80, 84, 5); row(88, 90, 3, 1); row(102, 108, 4); row(125, 127, 3, 1); row(132, 134, 4, 1); row(163, 173, 6, 3); row(185, 189, 4); row(200, 202, 4, 1); 
  /* over every hole a bow of candles, as high as the line jumps */
  var bow = function (c, n, r) { for (var k = 0; k < n; k++) C.push([c + k * 2, Math.round(r - Math.sin((k + 0.5) / n * 3.1416) * 2.4)]); };
  [250, 278, 326, 346].forEach(function (c) { bow(c, 5, 7.4); }); [388, 408].forEach(function (c) { bow(c, 5, 4.4); }); [450, 475].forEach(function (c) { bow(c, 5, 7.4); }); bow(508, 7, 6.4); bow(527, 8, 4.6);
  KinanLevels.register({
    id: 'lab-w17-5', world: 0, name: 'THE DAY SHIFT', theme: 500, up: 14, song: 'space',
    spawn: { col: 5, row: 8 },
    areas: [{
      id: 'moon', name: 'THE DAY SHIFT', cols: W, heights: h,
      solid: [[43, 7, 44, 8], [88, 6, 90, 8], [101, 6, 109, 6], [125, 6, 127, 8], [132, 7, 134, 8], [172, 5, 176, 5], [184, 6, 191, 7], [200, 7, 202, 8], [312, 7, 313, 8], [371, 7, 372, 8], [466, 7, 467, 8]],
      s2checkpoints: [[19, 8], [61, 8], [142, 8], [217, 8], [576, 8]],
      candles: C, tiles: { gift: [[174, 1, 'gold']] }, goldenCandle: { col: 174, row: 1 },
      moon: {
        mars: true, ring: false,
        same: { cues: 600, at: [3, 8], met: true, len: 592, hints: [[18, 26, 20, 420], [58, 76, 21, 900], [84, 99, 24, 500], [112, 140, 22, 700], [148, 159, 20, 900], [184, 192, 25, 300]] },
        shift: { y: 9,
          lines: [{ n: 3, x: 42.5, rail: [26, 58], sp: 2, face: 1, from: 26.6 }, { n: 3, x: 76.2, rail: [76, 140], sp: 1.5, ride: 124.3 }, { n: 2, x: 180, rail: [159, 215], sp: 1.9, face: -1 }, { n: 3, x: 233.2, rail: [233, 573], sp: 4, rush: 1 }],
          piles: [[23, 8, 0, 26.2, 42.4], [153, 8, 2, 159.2, 182], [188, 5, 2, 172.4, 204.6, 192.4]],
          rocks: [[118, 1, 2, 3]],
          hangs: [[97, 5, 1, 5]],
          devils: [[1, 1, 0.5], [2, 0, 0.5]], bell: [226, 8], light: [146, 159], metre: 579,
          rod: { line: 3, sp: 4, stop: 573, fast: [436, 494, 4.8], stops: [[361, 383, 'THIS IS MY STOP.'], [416, 436, 'MINE TOO.']],
            holes: [[282, 285], [330, 333], [350, 353], [392, 395], [412, 415], [454, 457], [479, 482], [512, 539, 'big']] } },
        props: [['truck', 8, 8], ['mom', 13, 8], ['dad', 15, 8], ['annie', 64, 8], ['dad', 66, 8], ['mom', 144, 8], ['dad', 146, 8], ['shad', 219, 8], ['dad', 584, 8]]
      },
      talk: [
        [17, 'DAD', 'Look at that. The day shift.', 1.5],
        [21, 'MOM', 'Where are they all going?', 1.3],
        [600, 'ROVER 1', 'OH. A ROCK.', 1.2, 'now'],
        [604, 'ROVER 2', 'IT IS A GOOD ONE.', 1.4, 'now'],
        [61, 'DAD', 'Just like camp. How\'s your boss?', 1.6],
        [64, 'ROVER 1', 'BIG. BUSY. HE PUTS EVERYTHING IN JARS.', 2],
        [612, 'ROVER 1', 'WE CAN\'T GO ON. THERE IS A ROCK.', 1.8, 'now'],
        [616, 'ROVER 3', 'OH! ANOTHER ONE. UNDER IT.', 1.8, 'now'],
        [632, 'KINAN', 'The LIGHT! It won\'t hurt me! Same, come ON!', 1.8, 'now'],
        [636, 'KINAN', 'LOOK! Small! Beeps! Wanders off! Is it HIM?', 2, 'now'],
        [640, 'MOM', 'The EDGE, Kinan! Look where you\'re RUNNING!', 1.8, 'now'],
        [644, 'KINAN', '...It nearly saw him, though.', 1.6, 'now'],
        [648, 'ROVER 1', 'THE BELL! WE ARE DONE. NOTHING MOVES US NOW.', 2.2, 'now'],
        [656, 'ROVER 3', 'THAT WAS A VERY GOOD DAY. WE MOVED ONE METRE.', 2.2, 'now'],
        [660, 'DAD', 'We do more than that. ...Some days.', 1.6, 'now'],
        [680, 'DAD', 'They\'ll stop for anything. Pick where, then kick the rock.', 2.4, 'now'],
        [684, 'ANNIE', 'Hop on. They leave when somebody\'s on board.', 2, 'now'],
        [688, 'SHAD', 'Go to the front and kick that rock off. Then wait for Same\'s kick.', 2.6, 'now'],
        [692, 'KINAN', 'That\'s too far! That\'s WAY too...', 1.6, 'now'],
        [696, 'KINAN', 'A rock on a string! Bonk it, and the train stops HERE.', 2.2, 'now'],
        [700, 'KINAN', 'Kick it left, or kick it right?', 1.6, 'now'],
        [704, 'SHAD', 'Kick on the yellow bit, bud! The blue one is his.', 2.2, 'now'],
        [708, 'KINAN', 'SAME?!', 1.2, 'now'],
        [712, 'SHAD', 'Kick once at the edge. Then again, WITH Same!', 2.4, 'now']
      ],
      goal: { col: 594, row: 8 }
    }]
  });
})();
