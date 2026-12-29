/* ============================================================================
   WORLD 19, THE LOST AND FOUND, LEVEL 1: SO THAT'S WHERE IT WENT
   Kick it and it sticks (space/moon-n.js).
     A  one cushion, one step              flat, from the ground
     B  higher than a step                 in the air it goes up at a slant
     C  a post in the middle of a hole     the step has to be over there
     D  the returns desk takes everything  and now there's nothing left to kick but the pipe
     E  up beside the pipe                 whoever has nothing left knocks
     F  the long shelves                   everything together, and Same's cushions, too
   The golden candle: knock good night (three quick ones and a slow one), twice.
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, W = 330, CUES = 262, h = [], c;
  for (c = 0; c < W; c++) h.push(c < 66 || c >= 82 && c < 152 || c >= 226 && c < 250 ? 192 : null);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); }, up = function (c, r0, n, s) { for (var k = 0; k < n; k++) C.push([c, r0 - k * (s || 2)]); };
  row(11, 15, 10); up(25, 10, 3); row(29, 33, 5); up(47, 9, 3, 2); up(49, 3, 2, 2); row(53, 59, 1); C.push([70, 6], [72, 5], [78, 5], [80, 6]); row(86, 92, 10); up(108, 9, 3); row(113, 121, 5); up(131, 9, 4); up(131, 0, 3); row(137, 147, -7); 
  row(157, 161, -8, 1); row(171, 175, -8, 1); row(186, 190, -5, 1); row(200, 206, -3, 2); row(229, 236, 10); C.push([4, 8], [5, 7], [6, 8]);
  var talk = F.AT(CUES, [
    ['CHENOA', 'That\'s my left boot! From GRADE TWO!', 1.8],
    ['DAD', 'Everybody take ONE thing!', 1.4],
    ['KINAN', '...That\'s good night. That\'s... GLITCHY?', 2.2],
    ['KINAN', 'MOM! He ANSWERED! He can HEAR me!', 1.9],
    ['MOM', 'Is he warm enough?', 1.2],
    ['SHAD', 'Jump, then kick. It goes up from up there.', 2],
    ['RETURNS', 'Everything back on its shelf, please. Thank you.', 1.8],
    ['KINAN', 'Hey! I NEED those!', 1.1],
    ['KINAN', 'He heard me! He\'s RIGHT up there!', 1.6],
    ['SAME', 'SAME!', 0.7]
  ]);
  F.level('19-1', {
    init: function (M) { M.s = { desk: 98 * T, took: 0, night: 0, first: 0 }; },
    pre: function (M) {
      var S = M.s, P = F.B.P, g;
      if (!S.a && P.x > 14 * T && P.onGround) { S.a = 1; F.soon(0); }
      if (!S.b && M.held.length) { S.b = 1; F.soon(1); }
      if (!S.c && P.x > 40 * T && P.x < 50 * T && P.onGround) { S.c = 1; F.soon(5); }
      /* the returns desk: everything goes back */
      if (!S.took && P.x > S.desk - 6 && !P.dead) { S.took = 1; S.t = 0; F.soon(6, 7); M.noKick = 1; F.B.SFX.whoosh && F.B.SFX.whoosh(); }
      if (S.took === 1) { S.t++; if (S.t % 10 === 5) { var t = M.things.find(function (q) { return !q.by && q.st !== 'gone' && !q.ret; }); if (t) { t.ret = 1; t.st = 'ret'; t.t = 0; if (t.x == null || M.held.indexOf(t) >= 0) { t.x = P.x + 5; t.y = P.y - 10; } t.x0 = t.x; t.y0 = t.y; F.tone(700, 0.12, 'triangle', 0.06, 300); } }
        M.things.forEach(function (q) { if (q.st === 'ret') { var u = Math.min(1, q.t / 26); q.x = q.x0 + (S.desk + 40 - q.x0) * u; q.y = q.y0 + (150 - q.y0) * u - Math.sin(u * 3.14) * 34; if (u >= 1) { q.st = 'gone'; S.flap = 14; F.tone(200, 0.08, 'square', 0.04); } } });
        if (S.t > 70) { S.took = 2; M.noKick = 0; M.piles.forEach(function (p) { p.n = 0; }); M.pipe.show = 1; } }
      if (S.flap > 0) S.flap--;
      /* good night, twice */
      if (S.gold > 0 && (g = F.B.gold()) && !g.got) { S.gy = Math.min(S.gf, S.gy + 1.6); g.x = S.gx; g.y = S.gy; }
    },
    answers: function (M) { return M.s.first ? 2 : 4; },
    knock: function (M, n, s, r) {
      var S = M.s, B = F.B; if (!S.first) { S.first = 1; F.soon(2, 3, 4); F.drop(M, 'cushion', s.x + 26, M.pipe.y + 10, 5); return true; }
      if (r === 'night') { S.night++; F.say(s.x, B.P.y - 34, S.night > 1 ? 'GOOD NIGHT, TOO!' : 'GOOD NIGHT!', '#c79bff', 90); if (S.night === 2) { S.gold = 1; S.gx = B.P.x + (B.P.face || 1) * 30; S.gy = M.pipe.y; S.gf = B.P.y - 2; B.confetti(); } return M.held.length > 0; }
      if (B.P.x > 228 * T && !S.last) { S.last = 1; F.soon(8); }
      return false;
    },
    back: function (M, g, ox) {
      var x = M.s.desk - ox, R = F.R; if (!F.seen(M.s.desk - 30, 130)) return;
      R(g, F.O, x + 14, 118, 62, 74); R(g, '#83483c', x + 15, 119, 60, 73); R(g, '#d6955c', x + 15, 119, 60, 3); R(g, '#3c1e2c', x + 24, 142, 42, 18); R(g, '#5c3034', x + 24, 142 + (M.s.flap > 0 ? -8 : 0), 42, 14); R(g, '#e8b050', x + 42, 152 + (M.s.flap > 0 ? -8 : 0), 6, 2); R(g, '#f4ecdc', x + 20, 124, 50, 13); F.text(g, 'RETURNS', x + 45, 131, '#96283a', 10, false);
      for (var i = 0; i < 3; i++) R(g, '#5c3034', x + 22, 166 + i * 8, 46, 2);
    },
    over: function (M, g, ox) { M.things.forEach(function (q) { if (q.st === 'ret') F.KINDS[q.k].draw(g, q, Math.round(q.x - ox), Math.round(q.y)); }); if (M.s.gold) { F.B.glowDisc(M.s.gx - ox + 8, M.s.gy, 22, '#ffd84a', 0.6); } },
    look: function (M) { return { s: M.s }; }
  });
  KinanLevels.register({
    id: 'lab-w19-1', world: 0, name: 'SO THAT\'S WHERE IT WENT', theme: 500, up: 24, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'SO THAT\'S WHERE IT WENT', cols: W, heights: h,
      solid: [[27, 7, 34, 11], [50, 3, 60, 11], [74, 7, 75, 14], [110, 7, 124, 11], [134, 3, 138, 11], [134, -5, 151, 2], [122, -18, 124, 2], [156, -6, 162, -4], [170, -6, 176, -4], [185, -3, 191, -1], [199, -1, 207, 1], [215, 4, 219, 6]],
      s2checkpoints: [[63, 11], [103, 11], [139, -6], [186, -4]],
      candles: C, tiles: {}, goldenCandle: { col: 300, row: 5 },
      moon: {
        cues: CUES, len: 240, cap: 3, far: [0.05, 0.12],
        piles: [[19, 11, 'cushion', 1, 0], [42, 11, 'cushion', 2], [88, 11, 'cushion', 1, 4]],
        pipe: { row: -9, c0: 96, c1: 250, gives: 'cushion', spots: [[106, 9], [129, 9], [141, -8], [234, 9]] },
        fam: [['dad', 9, 11], ['mom', 105, 11], ['chenoa', 13, 11], ['shad', 45, 11], ['annie', 84, 11], ['mom', 242, 11], ['dad', 244, 11], ['shad', 246, 11]],
        keeper: [], signs: [[2, 11, 'LOST|AND FOUND'], [95, 11, 'PUT IT BACK,|PLEASE']],
        props: [['boot', 15, 11, 0, 'big'], ['umbrella', 36, 6, 1, 'big'], ['teddy', 57, 2, 0, 'big'], ['hat', 118, 6, 2, 'big'], ['cup', 147, -6, 3, 'big'], ['remote', 204, -2, 0, 'big']],
        hints: [[40, 62, 5], [66, 82, 5]]
      },
      talk: talk,
      goal: { col: 238, row: 11 }
    }]
  });
})();
