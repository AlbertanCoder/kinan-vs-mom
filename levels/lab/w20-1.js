/* ============================================================================
   WORLD 20, THE QUIET, LEVEL 1: THE LAST LIGHT BULB
   Stamp it bright (space/moon-q.js).
     A  the first stamp                    he can't see, but he's got boots: one ring, and there are stars
     B  chimneys, eight apart              one stamp shows the next one
     C  the sleeping street                everything that stands there answers
     D  eleven apart                       further than his ring: two stamps, one of them halfway
     E  up between two houses              the next step is over his head
     F  the edge                           nothing. And three beats later Same stamps, and it's behind him
     G  the yellow ring, and the awnings   everything at once, and all the way down
     H  he looks back                      the whole street, in one picture
   The golden candle: stamp behind the first chimney.
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, W = 262, CUES = 200, h = [], c;
  for (c = 0; c < W; c++) h.push(c < 25 ? 192 : null);
  var C = [], put = function () { for (var i = 0; i < arguments.length; i++) C.push(arguments[i]); }, arc = function (c0, r0, c1, r1, up, n) { for (var i = 0; i <= n; i++) { var u = i / n; C.push([Math.round(c0 + (c1 - c0) * u), Math.round(r0 + (r1 - r0) * u - Math.sin(u * 3.14) * up)]); } };
  put([18, 10], [20, 10], [22, 10]); arc(26, 9, 28, 9, 1, 2); arc(33, 8, 36, 7, 1, 2); arc(41, 7, 44, 8, 1, 2); put([56, 9], [58, 9], [67, 6], [69, 6]);
  arc(73, 5, 77, 7, 1, 2); put([84, 5]); put([89, 2], [90, 2], [95, 1], [101, -1], [102, -1], [98, -4], [102, -7]);
  put([108, -12], [104, -15], [109, -18], [115, -20], [116, -20]); arc(125, -20, 129, -17, 1, 3); arc(131, -16, 138, -13, 3, 4); arc(140, -13, 147, -10, 3, 4); arc(149, -10, 156, -7, 3, 4); arc(158, -7, 165, -4, 3, 4); arc(167, -4, 174, 0, 3, 4);
  var talk = F.AT(CUES, [
    ['KINAN', 'Sorry.', 0.9],
    ['KINAN', 'Okay. Annie would say: turn it off and on again.', 2.2],
    ['KINAN', 'Shad would say: what HAVE you got? ...Boots.', 2.2],
    ['KINAN', 'WHOA.', 1],
    ['KINAN', 'I said sorry to a CHIMNEY.', 1.4],
    ['KINAN', '"Look where you\'re GOING, my boy." I CAN\'T, Mom.', 2.4],
    ['KINAN', 'That\'s the end. There\'s nothing there.', 1.6],
    ['KINAN', 'Same! There was something BEHIND me!', 1.7],
    ['KINAN', 'Glitchy\'d like that.', 2.2]
  ]);
  /* the brass lid that they came out of, and over it a lamp without a bulb */
  F.find('lid', { w: 56, h: 60, art: function (g) {
    var R = F.R; F.oval(g, '#7c481c', 28, 50, 27, 9); F.oval(g, '#d09038', 28, 47, 26, 8); F.oval(g, '#ffd880', 24, 45, 18, 4); F.oval(g, '#a8682a', 28, 47, 14, 4); for (var i = 0; i < 6; i++) R(g, '#7c481c', 6 + i * 8, 50 + (i % 5 ? 2 : 0), 2, 2); R(g, '#7c481c', 25, 43, 7, 3); R(g, '#ffd880', 25, 42, 7, 1);
    R(g, '#4a5a8c', 50, 8, 3, 50); R(g, '#8ca4d8', 50, 8, 1, 50); F.line(g, '#4a5a8c', 51, 8, 40, 5, 3); F.poly(g, '#3c4a80', [[31, 12], [35, 4], [43, 4], [47, 12]]); F.poly(g, '#7c94cc', [[31, 12], [35, 4], [38, 4], [35, 12]]); R(g, '#c8a040', 37, 12, 4, 3);
  } });
  /* the owl who is hiding something: a bit of light comes out from under its wing */
  var thief = function (M, x, y) { var o = F.thing(M, 'owl', x, y, { mute: 1, v: 0, pose: 'back' }); o.on = function () { M.s.go.push({ o: o, t: 0 }); }; M.s.thief.push(o); };
  F.level('20-1', {
    init: function (M) { M.s = { go: [], thief: [], st: 0, t: 0, caught: 0 }; thief(M, 7.2 * T, 12 * T); thief(M, 71 * T, 8 * T); thief(M, 116 * T, -7 * T); thief(M, 192.5 * T, -1 * T); },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, X = (P.x + 5) / T, Q = M.same; S.t++;
      if (S.st === 0 && X > 12.1) { S.st = 1; S.t = 0; F.soon(0, 1); F.tone(120, 0.12, 'triangle', 0.08, 90); B.dust(P.x + 12, P.y + 8, 3, 'rgba(200,215,255,.6)'); }
      if (S.st === 1 && M.asleep) { if (S.t === 130 || S.t === 158 || S.t === 200) { F.say(P.x + 5, P.y - 12, 'Click.', '#a8b8e4', 26, 10); F.tone(1400, 0.03, 'square', 0.03); S.click = 4; } if (S.t === 215) F.soon(2); }
      if (S.click > 0) S.click--;
      if (S.st < 2 && !M.asleep) { S.st = 2; S.t = 0; M.cq = []; M.said[1] = M.said[2] = 1; }
      if (S.st === 2 && S.t === 40 && !S.whoa) { S.whoa = 1; F.say(P.x + 5, P.y - 24, 'WHOA.', '#fffbe0', 110, 18); M.said[3] = 1; } if (S.st === 2 && S.t === 110 && X > 9) F.soon(4);
      /* the snow comes off, and there are steps on the chimney */
      if (S.st === 2 && !S.open && S.t > 26) { S.open = 1; for (var k = 10; k < 13; k++) { B.L.g[(9 + (B.L.up | 0)) * B.L.w + k] = 7; B.dust(k * T + 8, 9 * T, 4, 'rgba(255,255,255,.9)'); } F.redraw(M, 9, 13); F.tone(180, 0.2, 'triangle', 0.06, 120); }
      /* the owls that shuffle off */
      S.go.forEach(function (q) { q.t++; var o = q.o; if (q.t < 130) return; if (q.t < 200) { o.pose = 'back'; o.x += 0.28; o.hopY = Math.abs(Math.sin(q.t / 5)) * 2; } else { o.pose = (q.t >> 2) % 2 ? 'fly0' : 'fly1'; o.x += 1.7; o.y -= 1.2; } }); S.go = S.go.filter(function (q) { if (q.t > 380) { q.o.x = -999; return false; } return true; });
      /* Same gets caught in the washing: he does his stamping from over there */
      if (Q && !S.caught && Q.x > 112 * T && Q.f <= -7 * T + 2) { S.caught = 1; Q.stay = 1; Q.shx = 0; Q.q = []; Q.echo = []; Q.x = 112 * T; Q.f = -7 * T; F.say(Q.x, Q.f - 36, 'BEEP?', '#8fe8ff', 60); F.tone(700, 0.2, 'square', 0.03, 300); }
      if (S.caught === 1 && X > 118 && P.y < -100) { if (!S.edge && M.stats.slams > (S.sl || 0) && S.near) { S.edge = 1; S.t = 0; } if (!S.near) { S.near = 1; S.sl = M.stats.slams; } }
      if (S.edge === 1 && S.t === 34) F.soon(6);
      if (S.edge === 1 && S.t > 84) { S.edge = 2; S.look = 150; }
      if (S.look > 0 && --S.look === 110) F.soon(7);
      if (S.caught === 1 && S.edge !== 1 && (S.look || 0) <= 60 && Math.abs(P.x + 5 - Q.x) < 20 && Math.abs(P.y + P.h - Q.f) < 40 && S.edge) { S.caught = 2; F.come(M); F.say(Q.x, Q.f - 40, 'SAME!', '#8fe8ff', 50); }
      if (S.caught === 1 && P.y + P.h < -14 * T) { S.caught = 2; F.come(M); }
      if (S.gold && !S.g.got) { S.gt++; var t = Math.min(1, S.gt / 50); S.g.x = 14 * T + 34 * t; S.g.y = 6 * T - Math.sin(t * 3.14) * 40 + t * 44; }
      /* he looks back */
      if (!S.back && X > 185 && P.onGround) { S.back = 1; F.picture(M, 2.8); S.bt = 0; } if (S.back === 1 && ++S.bt === 120) { F.soon(8); S.back = 2; }
    },
    lead: function (M) { return M.s.look > 0 ? -90 : 0; },
    slam: function (M, x, y) { var S = M.s, g; if (!S.gold && x > 15 * T && x < 19 * T && y > 180 && !M.asleep && (g = F.B.gold())) { S.gold = 1; S.gt = 0; S.g = g; F.B.confetti(); F.tone(660, 0.5, 'triangle', 0.09, 1320); } return false; },
    mid: function (M, g, ox) {
      var S = M.s, B = F.B, P = B.P;
      if (S.click > 0) B.glowDisc(P.x + 10 - ox, P.y + 4, 16, 'rgba(255,250,200,.8)', 0.7);
      S.thief.forEach(function (o) { if (o.x > 0 && F.seen(o.x, 10)) { var u = Math.sin(B.frame / 20) * 0.1; B.glowDisc(Math.round(o.x - ox + 9), o.y - 8, 10, 'rgba(255,220,120,.9)', (o.lit ? 0.75 : 0.28) + u); } });
      if (S.caught === 1) { var Q = M.same; g.drawImage(F.garment(2), Math.round(Q.x - ox - 10), Math.round(Q.f - 26 - (Q.up || 0)), 20, 20); }
    },
    over: function (M, g, ox) { var P = F.B.P, S = M.s; if (M.asleep && S.st === 1 && S.t > 235 && P.onGround) F.keyTag(g, P.x + 5 - ox, P.y - 26, 'then ▼', 'JUMP'); if (S.near && !S.edge && P.onGround && M.idle > 80) F.keyTag(g, P.x + 5 - ox, P.y - 26, 'then ▼', 'JUMP'); },
    look: function (M) { return { s: { st: M.s.st, caught: M.s.caught, edge: M.s.edge, back: M.s.back, gold: M.s.gold } }; }
  });
  KinanLevels.register({
    id: 'lab-w20-1', world: 0, name: 'THE LAST LIGHT BULB', theme: 500, up: 28, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'THE LAST LIGHT BULB', cols: W, heights: h,
      solid: [[52, 11, 62, 14], [62, 8, 72, 14], [105, -7, 122, 14], [171, 2, 198, 14]],
      s2checkpoints: [[54, 10], [107, -8], [173, 1]],
      candles: C, tiles: {}, goldenCandle: { col: 250, row: 5 },
      moon: {
        cues: CUES, len: 198, hue: 'blue', asleep: true, same: 3,
        chimneys: [[13, 6, 14, 11], [29, 11, 31], [36, 9, 38], [44, 10, 46], [83, 8, 85], [94, 4, 96], [191, -1, 193, 1]],
        facades: [[75, 6, 81], [87, 2, 92], [97, -7, 104], [106, -12, 111], [113, -19, 123], [126, -15, 133], [135, -12, 142], [144, -9, 151], [153, -6, 160], [162, -3, 169]],
        hidden: [[77, 9, 79, 'gutter'], [88, 5, 90, 'gutter'], [100, 1, 103, 'gutter'], [97, -2, 99, 'plank'], [101, -5, 103, 'gutter'], [107, -10, 109, 'plank'], [102, -13, 105, 'gutter'], [108, -16, 110, 'plank'], [114, -18, 117, 'gutter'], [120, -18, 123, 'gutter']],
        shelves: [[127, -14, 133, 'awning'], [136, -11, 142, 'awning'], [145, -8, 151, 'awning'], [154, -5, 160, 'awning'], [163, -2, 169, 'awning']],
        finds: [['lid', 3, 11], ['pots', 21, 11], ['snowman', 23, 11], ['bump', 57, 10, { v: 4, on: function (M, o) { F.say(o.x, o.y - 30, 'Five more minutes...', '#ffd0e0', 100); } }], ['skylight', 60, 10], ['antenna', 63, 7], ['owl', 67, 7], ['owl', 69, 7, { v: 1 }], ['birdhouse', 55, 10], ['wash', 112, -8, { cols: 7, v: 3 }], ['vane', 119, -8], ['antenna', 107, -8], ['skylight', 176, 1], ['snowman', 180, 1], ['lights', 185, 1, { cols: 8 }], ['boots', 188, 1]],
        yellow: { col: 120, row: -19, from: 99, to: 226, text: 'I found one sock. It says the other one\'s still looking.' },
        hints: [[25, 52, 5], [72, 105, 5]]
      },
      talk: talk,
      goal: { col: 196, row: 1 }
    }]
  });
})();
