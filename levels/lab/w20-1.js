/* ============================================================================
   WORLD 20, THE QUIET, LEVEL 1: THE LAST LIGHT BULB
   Stamp it bright (space/moon-q.js).
     A  the first stamp                    he can't see, but he's got boots: one ring, and there are stars
     B  chimneys, eight apart              nobody sees them: one stamp shows the next one
     C  the sleeping street                everything that stands there answers
     D  eleven apart                       further than his ring: two stamps, one of them halfway
     E  up between two houses              the next step is over his head. And at D his ring shows two ways: low, over the gutter and the chimney, or high, up from the middle of the roof, from plank to plank, and that one goes by the golden candle
     F  the edge                           nothing. And three beats later Same stamps, and a heap of snow comes down on him: there's an awning behind him
     G  the yellow ring, and the awnings   two of them are in it. Then it's dark again: stamp ON one, and it shows the next, and throws him up there
     H  the dish                           the last dark thing: it sends his stamp back over the whole street, and he flies along and looks
   The golden candle: on a ledge to the left of the climb, where nobody has to go. It glints.
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, W = 274, CUES = 210, h = [], c;
  for (c = 0; c < W; c++) h.push(c < 25 ? 192 : null);
  var C = [], put = function () { for (var i = 0; i < arguments.length; i++) C.push(arguments[i]); }, arc = function (c0, r0, c1, r1, up, n) { for (var i = 0; i <= n; i++) { var u = i / n; C.push([Math.round(c0 + (c1 - c0) * u), Math.round(r0 + (r1 - r0) * u - Math.sin(u * 3.14) * up)]); } };
  put([18, 10], [20, 10], [22, 10]); arc(26, 9, 28, 9, 1, 2); put([56, 9], [58, 9], [67, 6], [69, 6]);
  arc(73, 5, 77, 7, 1, 2); put([89, 2], [90, 2], [101, -1], [102, -1], [98, -4], [102, -7]);
  put([122, -20], [124, -20]); put([132, -22], [133, -22], [134, -22]); arc(127, -19, 131, -16, 1, 3); arc(133, -16, 142, -13, 3, 4); put([176, 0], [178, 0], [182, 0]);
  /* these are seen only when their place has been painted */
  var SHY = [[36, 7], [37, 7], [44, 8], [45, 8], [84, 5], [95, 1], [114, -17], [115, -17], [149, -18], [151, -18], [160, -14], [162, -14], [169, -8], [170, -8], [67, 3], [71, 0], [72, 0], [78, -2], [79, -2], [85, -3]]; SHY.forEach(function (q) { C.push(q); });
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
  /* the biggest dish in the street. It hears everything, and says it again, louder */
  F.find('bigdish', { w: 104, h: 98, ring: 1, art: function (g) {
    var R = F.R, y, i, u, w, k; for (i = 0; i < 2; i++) { F.line(g, '#46548a', 62, 60, 44 + i * 36, 96, 4); F.line(g, '#8ca4d8', 62, 60, 44 + i * 36, 96, 1); } F.line(g, '#46548a', 50, 82, 76, 82, 2); R(g, '#46548a', 58, 50, 9, 40); R(g, '#8ca4d8', 58, 50, 2, 40); R(g, '#3a4674', 36, 94, 52, 4); R(g, '#8ca4d8', 36, 94, 52, 1);
    /* the back of the bowl, then its inside: it looks up the street */
    for (y = -40; y <= 40; y++) { u = Math.sqrt(1 - y * y / 1640); w = Math.round(30 * u); R(g, y < -14 ? '#a8bce4' : y < 16 ? '#8498c8' : '#64769f', 46 + y * 0.24, 42 + y, w, 1); }
    for (y = -40; y <= 40; y++) { u = Math.sqrt(1 - y * y / 1640); w = Math.round(15 * u); k = 46 + y * 0.24; R(g, '#ffffff', k - w - 1, 42 + y, w * 2 + 2, 1); R(g, y < -10 ? '#b4c8ee' : y < 18 ? '#cfdefa' : '#e8f0ff', k - w + 1, 42 + y, Math.max(0, w * 2 - 2), 1); R(g, '#9cb2e0', k + w * 0.3, 42 + y, w * 0.6, 1); }
    F.line(g, '#8ca0d0', 37, 4, 55, 80, 1); F.oval(g, '#8ca0d0', 46, 42, 13, 1); F.line(g, '#5c6c94', 37, 8, 12, 36, 2); F.line(g, '#5c6c94', 54, 78, 12, 38, 2); R(g, '#46548a', 6, 31, 12, 11); R(g, '#e8605a', 5, 32, 4, 9); R(g, '#ffb0a0', 5, 32, 1, 9); R(g, '#8ca4d8', 9, 31, 9, 2);
    F.oval(g, F.SNOW[2], 38, 3, 11, 3); F.oval(g, F.SNOW[0], 37, 2, 10, 2); F.oval(g, F.SNOW[0], 12, 30, 6, 2);
  } });
  /* the owl who is hiding something: a bit of light comes out from under its wing */
  var thief = function (M, x, y) { var o = F.thing(M, 'owl', x, y, { mute: 1, v: 0, pose: 'back' }); o.on = function () { M.s.go.push({ o: o, t: 0 }); }; M.s.thief.push(o); };
  F.level('20-1', {
    init: function (M) { M.s = { go: [], thief: [], st: 0, t: 0, caught: 0, heap: 1, lumps: [], shy: [] }; thief(M, 7.2 * T, 12 * T); thief(M, 71 * T, 8 * T); thief(M, 118 * T, -7 * T); thief(M, 201 * T, 2 * T);
      M.s.dish = F.thing(M, 'bigdish', 187 * T, 2 * T, {}); M.ears.push({ x: 184 * T, y: -1 * T, hear: function () { M.s.gong = 1; } }); },
    start: function (M) { var S = M.s, g = F.B.gold(); if (g) { S.g = g; g.x = 91 * T + 2; g.y = 9999; } aw(0); SHY.forEach(function (q) { F.B.candles.forEach(function (c) { if (Math.floor((c.x + 4) / T) === q[0] && Math.floor((c.y + 4) / T) === q[1]) { S.shy.push({ c: c, y: c.y }); c.y = 9999; } }); }); },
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
      if (Q && !S.caught && Q.x > 110 * T && Q.f <= -7 * T + 2) { S.caught = 1; Q.stay = 1; Q.shx = 0; Q.q = []; Q.echo = []; Q.x = 110.5 * T; Q.f = -7 * T; F.say(Q.x, Q.f - 36, 'BEEP?', '#8fe8ff', 60); F.tone(700, 0.2, 'square', 0.03, 300); }
      if (S.caught === 1 && X > 115 && P.y < -90) { if (!S.edge && S.near && M.stats.slams > S.sl) { S.edge = S.heap ? 1 : 3; S.t = 0; } if (!S.near) { S.near = 1; S.sl = M.stats.slams; } }
      if (S.edge === 1 && S.t === 34 && S.heap) F.soon(6);
      /* the snow comes down: Same did it, or whoever stamps right under it, or jumps up into it */
      if (S.heap && X > 107.6 && X < 113.4 && P.y + P.h < -158 && P.y + P.h > -196) drop(M);
      if (S.edge === 1 && !S.heap && !S.look0) { S.look0 = 1; S.edge = 2; S.look = S.bySame ? 150 : 0; }
      if (S.look > 0 && --S.look === 104) F.soon(7);
      S.lumps.forEach(function (o) { o.t++; if (o.y < o.to) { o.v += 0.22; o.y = Math.min(o.to, o.y + o.v); if (o.y >= o.to) { B.dust(o.x, o.to, 3, 'rgba(255,255,255,.95)'); if (!S.flump) { S.flump = 1; F.say(Q.x, Q.f - 44, 'FLUMP!', '#ffffff', 50, 15); F.tone(90, 0.3, 'sine', 0.14, 50); B.shake(3); Q.sq = 10; S.hat = 200; } } } }); S.lumps = S.lumps.filter(function (o) { return o.t < 150; }); if (S.hat > 0) S.hat--;
      if (S.caught === 1 && (S.look || 0) <= 40 && S.edge !== 1 && S.edge && Math.abs(P.x + 5 - Q.x) < 20 && Math.abs(P.y + P.h - Q.f) < 40) { S.caught = 2; F.come(M); F.say(Q.x, Q.f - 40, 'SAME!', '#8fe8ff', 50); }
      if (S.caught === 1 && P.y + P.h < -14 * T) { S.caught = 2; F.come(M); }
      /* what shows only when its place is painted */
      S.shy.forEach(function (o) { if (o.c.y > 9000 && !o.c.got && F.lit(o.c.x + 4, o.y + 6)) { o.c.y = o.y; B.dust(o.c.x + 4, o.y + 10, 3, 'rgba(255,220,140,.9)'); } });
      if (S.g && !S.g.got && S.g.y > 9000 && F.lit(91.5 * T, -3 * T + 6)) { S.g.y = -4 * T - 2; F.tone(660, 0.5, 'triangle', 0.07, 1320); }
      /* on the awnings: whoever only bounces is told what else one can do there */
      if (M.boing && M.boing.t === 11) { if (S.sl2 !== M.stats.slams) { S.sl2 = M.stats.slams; S.bn = 0; } S.bn = (S.bn || 0) + 1; M.finds.forEach(function (o) { if (o.k === 'owl' && o.lit && Math.abs(o.x - M.boing.x) < 90) { o.hop = 18; o.t = 0; } }); } M.finds.forEach(function (o) { if (o.hop > 0) { o.hop--; o.hopY = Math.sin(o.hop / 18 * 3.14) * 16; } });
      if (P.onGround) S.bn = 0;
      /* the dish */
      if (S.gong) { S.gong++; if (S.gong === 3) { F.tone(98, 2.6, 'sine', 0.2, 92); F.tone(196, 2.2, 'triangle', 0.12, 194); F.tone(523, 1.4, 'sine', 0.06, 518); B.shake(6); B.haptic(30); F.say(S.dish.x - 30, S.dish.y - 104, 'GONNNG!', '#ffe27a', 70, 18); } }
      if (S.gong > 34 && !S.back && P.onGround && !P.dead) { S.back = 1; S.bt = 0; F.picture(M, 2.2, { fly: 190, ring: [184 * T, -1 * T], paint: function () { for (var c = 0; c < 214; c += 12) F.paint(M, c * T, (c < 75 ? 6 : c < 105 ? -2 : c < 160 ? -9 : -2) * T, (19 + 4 * Math.sin(c * 0.37)) * T); M.finds.forEach(function (o) { if (!o.lit && o.x > 0) F.found(M, o, null); }); } }); }
      if (S.back === 1 && ++S.bt === 288) { F.soon(8); S.back = 2; }
    },
    fell: function (M) { var x = M.safe.x / T; if (x > 138 && x < 148) M.s.fl = (M.s.fl || 0) + 1; },
    /* at the edge: both of them in the picture, him and Same, whatever happens over there */
    hall: function (M) { var S = M.s; return S.edge === 1 && S.t > 40 && S.caught === 1 || S.look > 30 ? Math.round((F.B.P.x + M.same.x) / 2 - F.B.W / 2) : null; },
    ring: function (M, q) { var S = M.s; if (S.heap && (q.who === 'same' && S.caught === 1 || !q.who && Math.abs(q.x - 110.5 * T) < 3.4 * T && q.y < -6 * T && q.y > -13 * T)) { S.bySame = q.who === 'same'; drop(M); } },
    front: function (M, g, ox, dark) {   /* snow swallows it: the heap stays dull, whoever stamps next to it */
      if (!M.s.heap || !F.seen(107 * T, 100)) return; var x = 110.5 * T - ox, y = -10 * T + 9, R = F.R, i, H = [[-27, 9, 8], [26, 8, 7], [-13, 14, 10], [14, 14, 11], [0, 17, 13]];
      R(g, dark ? '#141c3c' : '#5c4a6c', x - 38, y, 76, 3); R(g, dark ? '#26346a' : '#9a86b4', x - 38, y, 76, 1); for (i = 0; i < 2; i++) F.line(g, dark ? '#141c3c' : '#5c4a6c', x - 34 + i * 68, y + 2, x - 30 + i * 60, y + 9, 2);
      H.forEach(function (q) { F.oval(g, dark ? '#2a3a70' : '#c0cdee', x + q[0], y - q[2] * 0.62, q[1], q[2] * 0.75); }); H.forEach(function (q) { F.oval(g, dark ? '#0d1430' : '#8c9ccc', x + q[0] + 1, y - q[2] * 0.62 + 2, q[1], q[2] * 0.75); }); R(g, dark ? '#0d1430' : '#7484b8', x - 34, y - 3, 68, 3);
    },
    mid: function (M, g, ox) {
      var S = M.s, B = F.B, P = B.P;
      if (S.click > 0) B.glowDisc(P.x + 10 - ox, P.y + 4, 16, 'rgba(255,250,200,.8)', 0.7);
      S.thief.forEach(function (o) { if (o.x > 0 && F.seen(o.x, 10)) { var u = Math.sin(B.frame / 20) * 0.1; B.glowDisc(Math.round(o.x - ox + 9), o.y - 8, 10, 'rgba(255,220,120,.9)', (o.lit ? 0.75 : 0.28) + u); } });
      /* the glint: something is on that ledge */
      if (S.g && !S.g.got && S.g.y > 9000 && F.seen(91 * T, 20)) { var q = B.frame % 96, k = q < 14 ? Math.round(Math.sin(q / 14 * 3.14) * 4) : 0, gx = 91 * T + 8 - ox, gy = -4 * T + 4; if (k) { F.R(g, '#ffe27a', gx - k, gy, k * 2 + 1, 1); F.R(g, '#ffe27a', gx, gy - k, 1, k * 2 + 1); F.R(g, '#fffbe0', gx, gy, 1, 1); } }
      S.lumps.forEach(function (o) { g.globalAlpha = Math.min(1, (150 - o.t) / 30); F.oval(g, F.SNOW[2], o.x - ox, o.y - o.r * 0.5 + 1, o.r, o.r * (o.y >= o.to ? 0.45 : 0.8)); F.oval(g, F.SNOW[0], o.x - ox - 1, o.y - o.r * 0.6, o.r * 0.8, o.r * (o.y >= o.to ? 0.35 : 0.6)); }); g.globalAlpha = 1;
      if (S.caught === 1) { var Q = M.same; g.drawImage(F.garment(2), Math.round(Q.x - ox - 10), Math.round(Q.f - 26 - (Q.up || 0)), 20, 20); if (S.hat > 0) { F.oval(g, F.SNOW[2], Q.x - ox, Q.f - 27 - (Q.up || 0), 13, 5); F.oval(g, F.SNOW[0], Q.x - ox - 1, Q.f - 29 - (Q.up || 0), 11, 4); } }
    },
    over: function (M, g, ox) {
      var P = F.B.P, S = M.s, X = P.x + 5, ahead = S.st === 2 && P.onGround && !S.gong && M.idle > 110 && !F.lit(X + 6.5 * T, P.y + 8);
      if (M.asleep && S.st === 1 && S.t > 235 && P.onGround) F.keyTag(g, X - ox, P.y - 26, 'then ▼', 'JUMP');
      else if (S.near && !S.edge && P.onGround && M.idle > 70 || ahead) F.keyTag(g, X - ox, P.y - 26, 'then ▼', 'JUMP');
      else if ((S.bn > 2 && X > 106 * T || S.fl > 1 && X > 139 * T && X < 148 * T) && !P.onGround && !M.lift) F.keyTag(g, X - ox, P.y - 24, 'higher', '▼');
    },
    look: function (M) { return { s: { st: M.s.st, caught: M.s.caught, edge: M.s.edge, back: M.s.back, heap: M.s.heap, gong: M.s.gong || 0, bn: M.s.bn || 0, gold: M.s.g ? [M.s.g.x, M.s.g.y, M.s.g.got] : 0 } }; }
  });
  /* the awning: while the snow lies on it nobody sees that it is one */
  function aw(v) { var L = F.B.L, c; for (c = 108; c < 113; c++) L.g[(-10 + (L.up | 0)) * L.w + c] = v; }
  function drop(M) { var S = M.s, i; if (!S.heap) return; S.heap = 0; aw(7); F.redraw(M, 108, 112); F.paint(M, 110.5 * T, -10 * T, 44); F.tone(300, 0.3, 'triangle', 0.05, 120); F.tone(420, 0.4, 'triangle', 0.08, 900); for (i = 0; i < 9; i++) S.lumps.push({ x: (108.4 + i * 0.52) * T, y: -10 * T - 4 - i % 3 * 5, v: i % 3 * 0.3, t: 0, r: 7 + i % 3 * 2, to: Math.abs(i - 4) < 2 && S.caught === 1 ? -7 * T - 26 : -7 * T }); }
  KinanLevels.register({
    id: 'lab-w20-1', world: 0, name: 'THE LAST LIGHT BULB', theme: 500, up: 28, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'THE LAST LIGHT BULB', cols: W, heights: h,
      solid: [[52, 11, 62, 14], [62, 8, 72, 14], [105, -7, 121, 14], [175, 2, 204, 14]],
      s2checkpoints: [[54, 10], [65, 7], [107, -8], [177, 1]],
      candles: C, tiles: {}, goldenCandle: { col: 262, row: 5 },
      moon: {
        cues: CUES, len: 204, hue: 'blue', asleep: true, same: 3,
        chimneys: [[13, 6, 14, 11], [29, 11, 31], [36, 9, 38], [44, 10, 46], [83, 8, 85], [94, 4, 96]],
        secret: [[36, 9, 38, 40], [44, 10, 46, 40], [83, 8, 85, 40]],
        facades: [[64, 3, 69], [70, 0, 75], [76, -2, 82], [83, -3, 88], [75, 6, 81], [89, -5, 93], [87, 2, 92], [97, -7, 104], [106, -12, 111], [112, -20, 123], [128, -15, 138], [139, -12, 147], [148, -18, 154], [157, -13, 165], [166, -7, 173]],
        hidden: [[66, 5, 68, 'plank'], [70, 2, 73, 'plank'], [77, 0, 80, 'plank'], [84, -1, 86, 'plank'], [77, 9, 79, 'gutter'], [88, 5, 90, 'gutter'], [100, 1, 103, 'gutter'], [97, -2, 99, 'plank'], [90, -3, 92, 'plank'], [101, -5, 103, 'gutter'], [108, -10, 112, 'awning'], [113, -15, 116, 'gutter'], [121, -18, 126, 'gutter'], [148, -16, 153, 'awning'], [158, -12, 164, 'awning'], [167, -6, 172, 'awning']],
        shelves: [[129, -14, 137, 'awning'], [140, -11, 146, 'awning']],
        finds: [['lid', 3, 11], ['pots', 21, 11], ['snowman', 23, 11], ['bump', 57, 10, { v: 4, on: function (M, o) { F.say(o.x, o.y - 30, 'Five more minutes...', '#ffd0e0', 100); } }], ['skylight', 60, 10], ['antenna', 63, 7], ['owl', 67, 7], ['owl', 69, 7, { v: 1 }], ['birdhouse', 55, 10], ['wash', 113, -8, { cols: 8, v: 3, front: 1 }], ['vane', 120, -8], ['antenna', 107, -8], ['owl', 132, -15, { v: 1 }], ['owl', 163, -13, { v: 2 }], ['skylight', 178, 1], ['snowman', 181, 1], ['boots', 194, 1]],
        yellow: { col: 122, row: -19, from: 99, to: 150, text: 'I found one sock. It says the other one\'s still looking.' },
        hints: [[25, 52, 5], [72, 105, 5], [126, 175, 5]]
      },
      talk: talk,
      goal: { col: 197, row: 1 }
    }]
  });
})();
