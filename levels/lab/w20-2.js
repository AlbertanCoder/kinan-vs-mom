/* ============================================================================
   WORLD 20, THE QUIET, LEVEL 2: STAY
   Stamp it bright (space/moon-q.js), and here Same stays where he is, and does his stamping from over there.
   A pedal in the roof pulls a washing line: whoever stamps on it pulls the blanket out over the gap, and then it goes back.
     A  the pedal                          the blanket is gone again before he gets there. So somebody has to stay
     B  a loop                             over the blanket and up, the yellow ring goes over Same, and down over the awnings: right where he left him
     C  the hammock                        stamp, hop in, wait for it: WHUMP
     D  he can call him, too               up here, over the chimneys
     E  TWO AT A TIME                      a laundry basket in the middle of nothing: Same from the left, Kinan from the right
     F  the washing line                   in the basket, over the whole dark town, and every stamp lights a street, and candles. An owl sleeps on the line; snow lies
                                           on it; two owls sleep on it. Nobody gets past but by stamping
     G  the scarf                          it isn't undone
   The golden candle: say "stay" at the edge of the first roof, and look down.
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, W = 268, CUES = 206, h = [], c;
  for (c = 0; c < W; c++) h.push(c < 29 ? 192 : null);
  var C = [], put = function () { for (var i = 0; i < arguments.length; i++) C.push(arguments[i]); }, arc = function (c0, r0, c1, r1, up, n) { for (var i = 0; i <= n; i++) { var u = i / n; C.push([Math.round(c0 + (c1 - c0) * u), Math.round(r0 + (r1 - r0) * u - Math.sin(u * 3.14) * up)]); } };
  put([7, 10], [9, 9], [17, 7], [18, 7]); arc(30, 10, 36, 10, 0, 3); put([40, 7], [45, 4], [40, 1]); put([37, 3]); arc(32, 2, 26, 3, 1, 2); arc(20, 3, 15, 6, 1, 2);
  put([61, 7], [61, 4], [61, 1], [61, -1], [64, -1]); put([77, -4], [78, -4], [82, -7], [87, -8], [88, -8], [93, -7]);
  var talk = F.AT(CUES, [
      ['KINAN', 'It lets go again. Somebody\'d have to stay here.', 2],
      ['KINAN', 'Stay.', 0.7],
      ['SAME', 'SAME?', 0.7],
      ['KINAN', 'No. STAY. You stay there, and I\'ll come and get you.', 2.4],
      ['KINAN', 'See? You were right where I left you.', 1.9],
      ['SAME', 'SAME.', 0.8],
      ['KINAN', '"What if you did it from both sides, bud?"', 1.9],
      ['KINAN', 'He can hear me from up here. I could just CALL him.', 2],
      ['KINAN', 'TWO AT A TIME. One from each side.', 1.8],
      ['KINAN', 'Who TAUGHT you that? You\'re better at it than me.', 2.2],
      ['KINAN', 'Hold still. Your scarf.', 1.4],
      ['SAME', 'SAME?', 0.7],
      ['KINAN', 'I know. It isn\'t undone.', 1.8],
      ['KINAN', 'Stamp, hop in, and wait for it...', 1.6]
  ]);
  var SAG = { x: 141 * T, a: 13 };
  var QUILT = ['#e8605a', '#f4ecdc', '#5a90e8', '#f0b040', '#4cb884', '#f088b4'], HOLD = 92;
  /* a pedal: a plate in the roof with a boot on it */
  function pedal(M, col, row, pull) { var o = { x: col * T + 8, y: row * T, t: 0, pull: pull }; M.s.ped.push(o); return o; }
  function drawPedal(g, o, ox, dark) { var R = F.R, x = Math.round(o.x - ox), y = o.y, d = o.t > 0 ? 3 : 0; R(g, F.O, x - 21, y - 7 + d, 42, 8 - d); R(g, dark ? '#101a3c' : '#d8504a', x - 20, y - 6 + d, 40, 4); R(g, dark ? '#24356c' : '#ff9080', x - 20, y - 6 + d, 40, 1); R(g, dark ? '#0c1430' : '#8a2c3c', x - 20, y - 2 + d, 40, Math.max(0, 3 - d)); R(g, dark ? '#1c2a58' : '#fff4dc', x - 4, y - 5 + d, 4, 2); R(g, dark ? '#1c2a58' : '#fff4dc', x + 1, y - 5 + d, 5, 2); }
  /* a blanket on a line: a = 0 it is bunched up at its pole, a = 1 it is out, and holds him */
  function blanket(M, c0, c1, row, dir) { var o = { x0: c0 * T, x1: (c1 + 1) * T, y: row * T, a: 0, hold: 0, dir: dir || 1 }; o.m = F.pad(M, o.x0, o.y, o.x1 - o.x0, null, { off: true, blanket: o }); M.s.bl.push(o); return o; }
  function out(o) { if (!o.hold) { F.tone(300, 0.25, 'triangle', 0.07, 700); F.B.SFX.whoosh && F.B.SFX.whoosh(); } o.hold = Math.max(o.hold, o.clip ? 9e9 : HOLD * (F.B.easy ? 1.5 : 1)); }
  function drawBlanket(M, g, o, ox, dark) {
    var R = F.R, x0 = Math.round(o.x0 - ox), w = o.x1 - o.x0, L = Math.max(12, Math.round(w * o.a)), t = F.B.frame, late = o.hold > 0 && o.hold < 26, i, x, y, c, on;
    for (i = 0; i < 2; i++) { x = i ? x0 + w : x0 - 3; R(g, dark ? '#141e44' : '#6c5a7c', x, o.y - 26, 4, 60); R(g, dark ? '#24346a' : '#b0a0cc', x, o.y - 26, 1, 60); }
    F.line(g, dark ? '#1c2a58' : '#c4d0ec', x0, o.y - 20, x0 + w, o.y - 20, 1);
    for (i = 0; i < w; i += 2) { on = i < L; if (!on) break; x = o.dir > 0 ? x0 + i : x0 + w - i - 2; y = o.y - 1 + (o.a > 0.9 ? Math.round(Math.sin(i / 14 + t / (late ? 1.5 : 7)) * (late ? 2 : 0.8)) : Math.round(Math.sin(i / 5 + t / 4) * 3)); c = QUILT[((i >> 4) + o.x0 / T) % 6]; var H = o.a < 0.2 ? 26 : 9; R(g, dark ? '#101a3c' : c, x, y, 2, H); R(g, dark ? '#2a3b74' : '#ffffff', x, y, 2, 1); R(g, dark ? '#0a1028' : F.mix(c, '#30204a', 0.45), x, y + H - 2, 2, 2); if (!dark && i % 16 < 2) R(g, 'rgba(60,30,80,.35)', x, y + 1, 1, H - 2); }
  }
  F.level('20-2', {
    init: function (M) {
      SAG.a = 13; M.s = { ped: [], bl: [], t: 0, st: 0, gone: {}, fall: [], shy: [], lumps: [] }; var S = M.s;
      S.b1 = blanket(M, 29, 37, 12); S.p1 = pedal(M, 9, 12, function () { out(S.b1); });
      /* the hammock */
      S.ham = { x0: 60 * T, w: 4 * T, y: 12 * T - 16, up: 0, fly: 0 }; S.ham.m = F.pad(M, S.ham.x0, S.ham.y, S.ham.w, function (m) { m.y = S.ham.y - S.ham.up; });
      S.p2 = pedal(M, 47, 12, function () { S.ham.go = 14; });
      /* the basket, and the mat where Same takes his run */
      S.bk = { x: 98 * T + 8, y: 3 * T, tip: 0, st: 0, u: 0, n: 0 }; S.bk.m = F.pad(M, S.bk.x - 26, S.bk.y, 52, function (m) { var b = S.bk; m.x = b.x - 26; m.y = b.y + (b.dip || 0); }, { basket: 1 });
      S.mat = 86.5 * T; owls(M);
    },
    start: function (M) { var g = F.B.gold(), S = M.s; if (g) { g.y = 9999; } SHY.forEach(function (q) { F.B.candles.forEach(function (c) { if (Math.floor((c.x + 4) / T) === q[0] && Math.floor((c.y + 4) / T) === q[1]) { S.shy.push({ c: c, y: c.y }); c.y = 9999; } }); }); },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, X = (P.x + 5) / T, Y = (P.y + P.h) / T, Q = M.same, d; S.t++;
      if (Q.stay && !S.top && M.idle > 150 && !F.beside(M)) M.idle = 150;   /* down here he can't hear COME: nobody is told to press it */
      S.ped.forEach(function (o) { if (o.t > 0) o.t--; });
      S.bl.forEach(function (o) { if (o.hold > 0) o.hold--; var to = o.hold > 0 ? 1 : 0; o.a = F.clamp(o.a + (to ? 0.11 : -0.06), 0, 1); o.m.off = o.a < 0.75; });
      /* A: he stamps, it comes out, it goes back */
      if (S.p1.n && !S.saw && !S.b1.hold && S.b1.a < 0.5) { S.saw = 1; if (!Q.stay) F.soon(0); }
      if (S.saw && Q.stay && !S.told) { S.told = 1; }
      /* B: up on the tower the peg ties the line for good */
      if (!S.peg && P.onGround && Math.abs(X - 40.5) < 1.6 && Math.abs(Y - 3) < 0.2) { S.peg = 1; S.b1.clip = 1; out(S.b1); F.say(P.x + 5, P.y - 22, 'CLIP!', '#ffe27a', 50); F.tone(900, 0.06, 'square', 0.05); F.tone(1300, 0.3, 'sine', 0.06); }
      if (S.peg && !S.back && Q.stay && F.beside(M)) { S.back = 1; F.soon(4, 5); Q.heart = 60; }
      /* C: the hammock */
      var H = S.ham; if (H.go > 0) { H.go--; H.up = -4; if (!H.go) { H.up = 14; H.snap = 16; var on = P.rideM === H.m && P.onGround; F.tone(140, 0.35, 'triangle', 0.12, on ? 900 : 420); if (on) { P.vy = -13.2; P.onGround = false; P.rideM = null; P.cuttable = false; P.springy = true; P.coyote = 0; P.stretch = 8; F.say(P.x + 5, P.y - 10, 'WHUMP!', '#ffe27a', 50, 16); B.shake(4); B.haptic(20); S.flung = 1; B.dust(P.x + 5, H.y, 10, 'rgba(240,248,255,.9)'); } else H.fly = 1; } }
      if (H.snap > 0) { H.snap--; H.up = 14 * H.snap / 16 * Math.cos(H.snap * 0.9); } else if (!H.go) H.up = 0;
      if (H.fly > 0 && ++H.fly > 80) H.fly = 0;
      if (!S.hint && X > 56 && X < 60 && Y > 11 && P.onGround && M.idle > 60 && !S.flung) { S.hint = 1; F.soon(13); }
      if (Y < 4 && X > 65 && P.onGround && Q.stay && !S.top) { S.top = 1; M.call = 1; F.soon(7); }
      if (S.top && !Q.stay && X < 82) M.call = 0;
      /* E: the basket. It needs one from each side */
      var K = S.bk; K.dip = (K.dip || 0) * 0.86; if (X > 82 && Y < 4 && !S.sign && P.onGround) { S.sign = 1; F.soon(8); }
      M.call = M.call || (X > 100 && Q.stay && K.st === 0) ? 1 : 0; if (Q.on || S.hop) M.call = 0; if (K.st === 0) K.in = P.rideM === K.m && P.onGround;
      if (K.st === 0) {
        K.y = 3 * T + Math.sin(S.t / 40) * 2; if (K.in && !K.was) K.dip = 5; K.was = K.in; var sm = Q.on === K.m;
        if (K.in && sm) { K.st = 1; K.t = 0; K.m.home = 1; F.say(K.x, K.y - 50, 'DING!', '#ffe27a', 60, 16); F.tone(1047, 0.8, 'sine', 0.1); F.tone(1568, 0.8, 'sine', 0.06); B.confetti(); M.canStay = false; F.soon(9); K.tip = 0; }
        else if (K.in || sm) { K.tip += sm ? 0.6 : 1; if (K.tip > 100) { K.tip = 0; K.dump = 20; if (K.in) { P.vy = -9; P.onGround = false; P.rideM = null; P.springy = true; P.cuttable = false; S.toss = 34; F.say(K.x, K.y - 34, 'TWO!', '#ffc890', 40); F.tone(220, 0.3, 'triangle', 0.08, 500); S.miss = (S.miss || 0) + 1; if (S.miss === 2) F.soon(6); } if (sm) { Q.on = null; Q.stay = 1; S.hop = { t: 0, x0: Q.x, f0: Q.f, x1: S.mat, f1: 2 * T, back: 1 }; } } } else K.tip = Math.max(0, K.tip - 2);
        if (S.toss > 0) { S.toss--; P.x += 3.1; P.vx = 0; }
      }
      /* Same's big jump from the mat, and back */
      if (S.hop) { var J = S.hop, u = ++J.t / 44; if (!J.back) { J.x1 = K.x - 12; J.f1 = K.y; } if (u >= 1) { S.hop = null; Q.x = J.x1; Q.f = J.f1; Q.g = 1; Q.sq = 8; if (!J.back) { Q.on = K.m; Q.ox = 15; Q.stay = 1; Q.q = []; Q.echo = []; K.dip = 5; F.say(Q.x, Q.f - 36, 'SAME!', '#8fe8ff', 44); } } else { Q.x = J.x0 + (J.x1 - J.x0) * u; Q.f = J.f0 + (J.f1 - J.f0) * u - Math.sin(u * 3.1416) * 62; Q.g = 0; } }
      /* F: over the town */
      if (K.st === 1 && ++K.t > 40) {
        K.v = Math.min(B.easy ? 2 : 2.5, (K.v || 0) + 0.03); if (K.x > 184 * T) K.v = Math.max(0.5, (187 * T - K.x) / 20); 
        /* whatever sleeps or lies on the line holds the basket up */
        var ob = S.obs.find(function (o) { return !o.done; }), gap = ob ? ob.x - (ob.snow ? 8 : 40) - K.x : 999; if (gap < 70) K.v = Math.min(K.v, Math.max(0, gap * 0.05)); S.held = gap < 3 ? (S.held || 0) + 1 : 0; if (S.held === 1) { K.dip = 4; F.tone(150, 0.15, 'triangle', 0.08, 110); F.say(ob.x, lineY(ob.x) - 34, ob.snow ? 'creeeak' : 'zzz', '#cfe0ff', 50, 11); }
        var x0 = K.x, y0 = K.y; K.x += K.v; K.y = lineY(K.x) + 46; if (!P.onGround && !M.lift && Math.abs(P.x - K.x) < 60) { P.x += K.x - x0; if (P.x + 5 < K.x - 21) P.x += 1.5; if (P.x + 5 > K.x + 21) P.x -= 1.5; }
        else if (P.rideM === K.m) P.x = F.clamp(P.x, K.x - 25, K.x - 6);
        if (K.x > 186.2 * T) { K.st = 2; K.t = 0; K.m.home = 0; Q.on = null; Q.stay = 0; Q.q = []; Q.echo = []; Q.up = 0; Q.x = K.x + 20; if (P.rideM === K.m || Math.abs(P.x - K.x) < 40) { P.vy = -7; P.onGround = false; P.rideM = null; P.springy = true; S.out = 26; } Q.loose = 1; F.ring(M, K.x + 40, 8 * T, { max: 17 * T, v: 4.4, c: '255,240,200' }); F.say(K.x, K.y - 50, 'DING!', '#ffe27a', 50, 16); F.tone(1047, 0.8, 'sine', 0.1); B.dust(K.x + 30, 6 * T, 14, 'rgba(240,248,255,.95)'); }
        var gi = Math.floor((K.x + 14 - 86 * T) / 8); if (gi % 9 === 4 && !S.gone[gi]) { S.gone[gi] = 1; S.fall.push({ x: 86 * T + gi * 8, y: lineY(86 * T + gi * 8), i: gi / 9 | 0, t: 0 }); F.tone(700 + gi % 5 * 80, 0.08, 'triangle', 0.04, 1100); }
      }
      S.fall.forEach(function (o) { o.t++; o.y += o.t < 14 ? -1.6 : 0.7; o.x += Math.sin(o.t / 14) * 1.3; }); S.fall = S.fall.filter(function (o) { return o.t < 260; });
      if (S.out > 0) { S.out--; P.x += 1.9; }
      S.obs.forEach(function (o) { if (o.wait > 0 && --o.wait === 0) { o.done = 1; o.t = 0; if (o.snow) { S.tw = 70; F.say(o.x, lineY(o.x) - 40, 'TWANG!', '#ffe27a', 60, 17); F.tone(110, 0.7, 'sawtooth', 0.06, 440); B.haptic(16); for (var i = 0; i < 8; i++) S.lumps.push({ x: o.x + (i - 3.5) * 8, y: lineY(o.x) - 4, v: -1.5 - i % 3, vx: (i - 3.5) * 0.4, t: 0, r: 6 + i % 3 * 2 }); if (Math.abs(o.x - K.x) < 46) { K.v = 3.4; if (P.rideM === K.m) { P.vy = -8.4; P.slam = null; P.onGround = false; P.rideM = null; P.springy = true; P.cuttable = false; P.stretch = 8; P.coyote = 0; } } } else { o.owls.forEach(function (w) { w.pose = 'wide'; }); F.say(o.x, lineY(o.x) - 40, o.owls.length > 1 ? 'EEP! EEP!' : 'EEP!', '#ffc890', 50, 13); F.tone(1200, 0.12, 'square', 0.03, 1700); } }
        if (o.done && !o.snow && o.t < 200) { o.t++; o.owls.forEach(function (w, i) { if (o.t > 12 + i * 6) { w.pose = (o.t >> 2) % 2 ? 'fly0' : 'fly1'; w.x += 1.1 + i * 0.5; w.y -= 1.7 - i * 0.3; if (o.t > 190) w.x = -999; } else w.hopY = Math.sin(o.t / 12 * 3.14) * 8; }); } });
      if (S.tw > 0) { S.tw--; SAG.a = -22 * Math.sin((70 - S.tw) * 0.34 + 0.6) * S.tw / 70; }
      S.lumps.forEach(function (o) { o.t++; o.v += 0.2; o.x += o.vx; o.y += o.v; }); S.lumps = S.lumps.filter(function (o) { return o.t < 120; });
      S.shy.forEach(function (o) { if (o.c.y > 9000 && !o.c.got && F.lit(o.c.x + 4, o.y + 6)) { o.c.y = o.y; B.dust(o.c.x + 4, o.y + 10, 3, 'rgba(255,220,140,.9)'); } });
      /* the pedal and the mat: a small light on each until he has used it */
      M.lamps = []; if (!S.p1.n) M.lamps.push({ x: S.p1.x, y: S.p1.y - 8, r: 30, a: 0.85 }); if (S.sign && K.st === 0 && !Q.on) M.lamps.push({ x: S.mat, y: 2 * T - 8, r: 36, a: 0.95 }); if (K.st === 1) S.obs.forEach(function (o) { if (!o.done && Math.abs(o.x - K.x) < 300) M.lamps.push({ x: o.x + 4, y: lineY(o.x) - 12, r: 40, a: 0.8 }); });
      if (S.roll) { var dx = S.mat - Q.x; Q.face = dx < 0 ? -1 : 1; Q.x += F.clamp(dx, -2.2, 2.2); if (S.t % 6 === 0) { B.dust(Q.x, Q.f, 1, 'rgba(230,242,255,.8)'); F.tone(320, 0.03, 'square', 0.012); } if (Math.abs(dx) < 1 || !Q.stay) { S.roll = 0; Q.face = 1; if (Q.stay) { Q.sq = 8; F.tone(523, 0.1, 'square', 0.03, 780); } } }
      /* G: the scarf */
      if (K.st === 2 && Q.loose && F.beside(M) && P.onGround && X > 189 && !S.sc) { S.sc = 1; }
      if (S.sc === 2) S.sct++; if (!S.pic && P.onGround && !B.L.cleared && (S.sc === 2 ? S.sct > 120 && !M.cq.length && !B.line() : K.st === 2 && X > 199)) { S.pic = 1; F.picture(M, 1.6, { fly: 150 }); }
      /* gold: "stay" at the edge, and what his stamp shows down there */
      if (S.gold && !S.gold.got) { S.gt++; d = Math.min(1, S.gt / 60); S.gold.x = 29.6 * T; S.gold.y = (16 - 7.4 * d) * T + Math.sin(S.gt / 14) * 2; }
    },
    /* on the pedal he sits right in the middle */
    stay: function (M, Q) { var S = M.s; S.ped.forEach(function (o) { if (Math.abs(o.x - Q.x) < 40 && Math.abs(o.y - Q.f) < 10) Q.x = o.x; }); if (Math.abs(Q.x - S.mat) < 6.2 * T && Math.abs(Q.f - 2 * T) < 6) S.roll = 1;   /* anywhere near the mat: he rolls onto it by himself */ if (!M.said[1]) F.soon(1, 2, 3); },
    come: function (M, Q) {
      var S = M.s, P = F.B.P, X = (P.x + 5) / T; if (S.hop || Q.on) return true;
      if (S.bk.st === 0 && Math.abs(Q.x - S.mat) < 30 && X > 90 && Q.f < 4 * T) { S.hop = { t: 0, x0: Q.x, f0: Q.f }; F.say(P.x + 5, P.y - 16, 'COME!', '#fffbe0', 40); F.tone(440, 0.1, 'triangle', 0.06, 720); return true; }
      if (!F.beside(M) && !S.top) { F.say(P.x + 5, P.y - 16, 'SAME?', '#8fe8ff', 40); F.tone(300, 0.1, 'square', 0.02); return true; }
      return false;
    },
    kick: function (M) { var S = M.s; if (S.sc === 1 && F.beside(M)) { S.sc = 2; S.sct = 0; M.same.loose = 0; M.same.heart = 90; F.soon(10, 11, 12); F.tone(660, 0.1, 'triangle', 0.06, 880); return true; } return false; },
    slam: function (M, x, y) {
      var S = M.s, P = F.B.P, hit = null; if (P.rideM === S.ham.m || Math.abs(x - S.ham.x0 - 32) < 32 && Math.abs(y - S.ham.y) < 10) { F.say(x, y - 34, 'Fff.', '#a8bce4', 40); S.ham.up = -4; return true; }
      S.bl.forEach(function (o) { if (P.rideM === o.m) hit = o; }); if (hit) { F.say(x, y - 30, 'Fff.', '#a8bce4', 40); return true; }
      if (S.bk.st === 1) { S.bk.dip = 7; M.stamp = 1; F.ring(M, x, y, { max: 15 * T, v: 6.4 }); F.tone(98, 0.5, 'sine', 0.16, 49); F.tone(392, 0.9, 'triangle', 0.05, 784); return true; }
      return false;
    },
    ring: function (M, q) {
      var S = M.s; S.ped.forEach(function (o) { if (Math.abs(q.x - o.x) < 22 && Math.abs(q.y + 4 - o.y) < 12) { o.t = 12; o.n = (o.n || 0) + 1; F.tone(180, 0.15, 'square', 0.05, 90); o.pull(); } });
      if (S.bk.st === 1) S.obs.forEach(function (o) { if (!o.done && !o.wait && Math.abs(q.x - o.x) < 9 * T) o.wait = 9 + Math.round(Math.abs(q.x - o.x) / 6.4); });
      if (q.who === 'same' && !S.gold && M.same.stay && q.x > 26.5 * T && q.x < 29.5 * T && q.y > 170 && q.y < 200 && (S.gold = F.B.gold())) { S.gt = 0; F.B.confetti(); F.tone(660, 0.5, 'triangle', 0.09, 1320); }
    },
    cam: function (M) { var K = M.s.bk; return K.st === 1 ? Math.max(-28 * T, Math.min(K.y - 118, F.B.P.y - 58)) : null; },
    hall: function (M) { var K = M.s.bk, W = F.B.W; return K.st === 1 ? Math.round(K.x - W / 2 + Math.min(64, W * 0.15) + (K.v || 0) * 7) : null; },
    front: function (M, g, ox, dark) {
      var S = M.s, R = F.R, x, y, i, H = S.ham, K = S.bk;
      S.ped.forEach(function (o) { if (F.seen(o.x - 30, 60)) drawPedal(g, o, ox, dark); });
      S.bl.forEach(function (o) { if (F.seen(o.x0 - 10, o.x1 - o.x0 + 20)) drawBlanket(M, g, o, ox, dark); });
      /* the lines from the pedals */
      F.line(g, dark ? '#18244e' : '#c4d0ec', S.p1.x + 22 - ox, 12 * T - 3, 17 * T + 2 - ox, 9 * T - 14, 1); F.line(g, dark ? '#18244e' : '#c4d0ec', 17 * T - ox, 9 * T - 14, 29 * T - ox, 12 * T - 20, 1); F.line(g, dark ? '#18244e' : '#c4d0ec', S.p2.x + 22 - ox, 12 * T - 3, H.x0 - ox, H.y + 8, 1);
      /* the hammock */
      x = Math.round(H.x0 - ox); for (i = 0; i < 2; i++) { R(g, dark ? '#141e44' : '#6c5a7c', i ? x + H.w - 2 : x - 2, H.y - 22, 4, 28); R(g, dark ? '#24346a' : '#b0a0cc', i ? x + H.w - 2 : x - 2, H.y - 22, 1, 28); } for (i = 0; i < H.w; i += 2) { var u = i / H.w, dip = Math.sin(u * 3.14) * (P0(M) ? 6 : 3), yy = H.y - 14 * (1 - Math.sin(u * 3.14)) - H.up + (Math.sin(u * 3.14) > 0.2 ? dip - 3 : 0), c = (i >> 3) % 2 ? '#f0b040' : '#e8605a'; R(g, dark ? '#101a3c' : c, x + i, yy, 2, 7); R(g, dark ? '#2a3b74' : '#ffe8b0', x + i, yy, 2, 1); }
      if (H.fly > 0) { var f = H.fly / 80; g.drawImage(F.pic('bucket0', 14, 14, function (q) { F.FIND.bucket.art(q); }), x + 24, Math.round(H.y - 20 - Math.sin(f * 3.14) * 120)); }
      /* the mat: here somebody takes a run */
      x = Math.round(S.mat - ox); if (F.seen(S.mat - 40, 80)) { R(g, dark ? '#141e44' : '#3f78c8', x - 22, 2 * T - 4, 44, 5); R(g, dark ? '#2a3b74' : '#8fe8ff', x - 22, 2 * T - 4, 44, 1); for (i = 0; i < 3; i++) F.poly(g, dark ? '#24346a' : '#fff4dc', [[x - 14 + i * 11, 2 * T - 4], [x - 9 + i * 11, 2 * T - 2], [x - 14 + i * 11, 2 * T]]); }
      var sn = S.obs.find(function (o) { return o.snow; }); if (sn && !sn.done && F.seen(sn.x - 40, 80)) { x = sn.x - ox; y = lineY(sn.x); [[-22, 10, 7], [21, 10, 6], [-9, 13, 10], [10, 13, 11], [0, 15, 13]].forEach(function (q) { F.oval(g, dark ? '#2a3a70' : '#ffffff', x + q[0], y - q[2] * 0.55, q[1], q[2] * 0.75); }); [[-22, 9, 6], [21, 9, 5], [-9, 12, 9], [10, 12, 10], [0, 14, 12]].forEach(function (q) { F.oval(g, dark ? '#0d1430' : F.SNOW[1], x + q[0] + 1, y - q[2] * 0.55 + 2, q[1], q[2] * 0.75); }); R(g, dark ? '#0d1430' : F.SNOW[3], x - 28, y - 1, 56, 3); }
      /* the long line of the basket */
      if (F.seen(86 * T, 104 * T)) for (i = Math.max(0, Math.floor((ox - 86 * T) / 8)); i < Math.min(104 * 2, (ox + F.B.W - 86 * T) / 8 + 1); i++) { x = 86 * T + i * 8; F.line(g, dark ? '#1c2a58' : '#c4d0ec', x - ox, Math.round(lineY(x)), x + 8 - ox, Math.round(lineY(x + 8)), 1); if (i === 104 * 2 - 1) { R(g, dark ? '#141e44' : '#6c5a7c', x + 6 - ox, lineY(x) - 6, 5, 8 * T - lineY(x) + 6); R(g, dark ? '#24346a' : '#b0a0cc', x + 6 - ox, lineY(x) - 6, 1, 8 * T - lineY(x) + 6); } if (i % 9 === 4 && !M.s.gone[i]) { if (dark) R(g, '#141e44', x - ox, lineY(x) + 1, 5, 6); else g.drawImage(F.garment(i / 9 | 0), 0, 0, 18, 18, Math.round(x - ox), Math.round(lineY(x)), 11, 11); } }
    },
    mid: function (M, g, ox) {
      scarf(M, g, ox);
      var S = M.s, K = S.bk, R = F.R, x = Math.round(K.x - ox), y = Math.round(K.y + (K.dip || 0)), i, k; if (!S.gold && F.B.P.x > 22 * T && F.seen(29 * T, 40) && (F.B.frame >> 4) % 6 === 0) { R(g, '#ffe27a', 30 * T - ox, 14 * T + 4, 1, 5); R(g, '#ffe27a', 30 * T - 2 - ox, 14 * T + 6, 5, 1); }   /* something glints down there */
      if (!S.p1.n && F.B.P.x > 13 * T) { k = (F.B.frame % 130) / 90; if (k < 1) { var u1 = k < 0.55 ? k / 0.55 : (k - 0.55) / 0.45, a0 = k < 0.55 ? [29 * T, 12 * T - 20] : [17 * T, 9 * T - 14], a1 = k < 0.55 ? [17 * T, 9 * T - 14] : [S.p1.x + 22, 12 * T - 3], sx = Math.round(a0[0] + (a1[0] - a0[0]) * u1 - ox), sy = Math.round(a0[1] + (a1[1] - a0[1]) * u1); R(g, '#ffe27a', sx - 2, sy, 5, 1); R(g, '#ffe27a', sx, sy - 2, 1, 5); R(g, '#ffffff', sx, sy, 1, 1); } }   /* a spark runs along the line, from the blanket back to its pedal */
      if (S.sign && K.st === 0 && !M.same.on && !S.hop && F.seen(S.mat - 30, 60) && Math.abs(M.same.x - S.mat) > 14) { g.globalAlpha = 0.28 + 0.2 * Math.sin(S.t / 9); F.sameDraw(g, S.mat - ox, 2 * T - 4, { sq: 0, face: 1, up: 0, g: 1, t: 0, stay: 1 }); g.globalAlpha = 1; }   /* here somebody is missing */
      S.lumps.forEach(function (o) { F.oval(g, F.SNOW[2], o.x - ox, o.y + 1, o.r, o.r * 0.8); F.oval(g, F.SNOW[0], o.x - ox - 1, o.y - 1, o.r * 0.8, o.r * 0.6); });
      S.obs.forEach(function (o) { if (!o.done && !o.snow && F.seen(o.x - 30, 60)) o.owls.forEach(function (w, j) { var z = (F.B.frame + j * 40) % 100; if (z < 70) { g.globalAlpha = 1 - z / 70; F.text(g, z < 35 ? 'z' : 'Z', w.x + 14 + z / 8 - ox, w.y - 24 - z / 4, '#dceaff', 9 + (z >> 5), false); g.globalAlpha = 1; } }); });
      S.fall.forEach(function (o) { g.save(); g.translate(Math.round(o.x - ox), Math.round(o.y)); g.rotate(Math.sin(o.t / 12) * 0.6); g.drawImage(F.garment(o.i), -8, -8, 15, 15); g.restore(); }); if (!F.seen(K.x - 60, 120)) return;
      F.line(g, '#c4d0ec', x - 27, y + 6, x, lineY(K.x), 1); F.line(g, '#c4d0ec', x + 27, y + 6, x, lineY(K.x), 1); F.disc(g, '#e8b050', x, lineY(K.x), 4); F.disc(g, F.O, x, lineY(K.x), 1.5);
      if (K.st === 0) { R(g, F.O, x - 37, y + 32, 74, 14); R(g, '#fff3dc', x - 36, y + 33, 72, 12); F.text(g, 'TWO AT A TIME', x, y + 40, '#5a2c3a', 9, false); if (K.tip > 0) for (i = 0; i < 2; i++) { k = i === 0 ? M.same.on === K.m : K.in; F.disc(g, F.O, x - 8 + i * 16, y - 40, 5); F.disc(g, k ? '#7af0b0' : (F.B.frame >> 3) % 2 ? '#ffd23c' : '#33407a', x - 8 + i * 16, y - 40, 3.6); } }
    },
    over: function (M, g, ox) {
      var S = M.s, K = S.bk, R = F.R, x = Math.round(K.x - ox), y = Math.round(K.y + (K.dip || 0)), i, j; if (F.seen(K.x - 60, 120)) { g.save(); g.translate(x, y); if (K.st === 0 && K.tip > 40) g.rotate(Math.sin(S.t * 0.6) * 0.05); g.drawImage(basketPic(), -32, -5); g.restore(); }
      if (S.held > 40 && F.B.P.onGround) F.keyTag(g, F.B.P.x + 5 - ox, F.B.P.y - 40, 'then ▼', 'JUMP');
      if (S.sc === 2 && S.sct < 400 && !(M.pan && M.pan.z > 0)) { var bq = M.same; bow(g, bq.x + bq.shx - ox, bq.f - 7, S.sct < 14 ? 0.5 + S.sct / 12 : 1.6 - Math.min(0.6, (S.sct - 14) / 40)); }
      if (S.sc === 1 && F.beside(M) && F.B.P.onGround) F.keyTag(g, M.same.x + M.same.shx - ox, M.same.f - 42, 'SCARF');
    },
    look: function (M) { var S = M.s; return { s: { b1: S.b1.a, hold: S.b1.hold, peg: S.peg, back: S.back, flung: S.flung, top: S.top, bk: S.bk.st, bx: Math.round(S.bk.x / T), by: S.bk.y, sc: S.sc, tip: S.bk.tip, hop: !!S.hop, held: S.held || 0, obs: S.obs.map(function (o) { return o.done ? 1 : 0; }).join(''), gold: S.gold ? [S.gold.x, S.gold.y] : 0 } }; }
  });
  /* a laundry basket: woven, with a checked cloth in it that hangs over the edge */
  function basketPic() {
    return F.pic('basket', 62, 36, function (g) {
      var R = F.R, x, y, w, k; for (y = 4; y < 36; y++) { w = Math.round(29 - (y > 26 ? (y - 26) * (y - 26) * 0.1 : 0) - y * 0.12); for (x = -w; x < w; x++) { k = ((x + 60) >> 2) + (y >> 2); R(g, k % 2 ? (y % 4 === 0 ? '#f6d8a0' : '#dca868') : (y % 4 === 3 ? '#8a5a34' : '#b88048'), 31 + x, y, 1, 1); } R(g, '#fbe4b8', 31 - w, y, 1, 1); R(g, '#7c4e30', 30 + w, y, 2, 1); }
      for (x = 0; x < 62; x++) { var d = 9 + Math.round(3 * Math.abs(Math.sin(x * 0.2))); for (y = 0; y < d; y++) R(g, ((x >> 2) + (y >> 2)) % 2 ? '#fff6e4' : ((x >> 2) % 2 ? '#f08078' : '#e8605a'), x, y, 1, 1); R(g, '#a83c48', x, d, 1, 1); } R(g, '#ffffff', 1, 0, 60, 1);
    });
  }
  /* the scarf: undone it lies a long way behind him in the snow, and flies when he rolls; and when it's tied there's a bow */
  function scarf(M, g, ox) {
    var S = M.s, Q = M.same, R = F.R, i, t = F.B.frame, d; if (!Q || Q.hide || !F.seen(Q.x - 70, 140) || S.bk.st !== 2) return; d = Q.face < 0 ? -1 : 1; S.sv = (S.sv || 0) * 0.86 + (Q.x - (S.sx0 == null ? Q.x : S.sx0)) * 0.14; S.sx0 = Q.x; var x0 = Q.x + Q.shx - ox - d * 11, y0 = Q.f - 8, v = F.clamp(Math.abs(S.sv) / 2.4, 0, 1);
    if (Q.loose) { for (i = 0; i < 46; i++) { var u = i / 45, x = x0 - d * i * 0.95, fall = Math.min(6, i * 0.55) * (1 - v), y = y0 + fall + Math.sin(i / 5 - t / (v > 0.3 ? 3 : 14)) * (0.6 + 3 * v) * Math.min(1, i / 8) - v * 4 * u; R(g, F.O, x - 1, y - 1, 3, 8); R(g, i % 12 < 3 ? '#8fc0f4' : '#3f78c8', x, y, 2, 6); R(g, i % 12 < 3 ? '#d4ecff' : '#78a8ec', x, y, 2, 1); } for (i = 0; i < 3; i++) R(g, '#8fc0f4', x - d * (1 + i % 2), y + i * 2, 3, 1); }
  }
  function bow(g, x, y, k) { var R = F.R, d; for (d = -1; d < 2; d += 2) { F.poly(g, F.O, [[x, y - 2], [x + d * 9 * k, y - 5 * k], [x + d * 10 * k, y + 5 * k], [x, y + 3]]); F.poly(g, '#8fc8ff', [[x, y], [x + d * 8 * k, y - 3.4 * k], [x + d * 8.6 * k, y + 3.6 * k], [x, y + 1]]); F.line(g, '#e4f4ff', x + d * 3 * k, y - 1.4 * k, x + d * 7 * k, y - 2.8 * k, 1); } F.disc(g, F.O, x, y, 3.4); F.disc(g, '#e4f4ff', x, y, 2.2); }
  function P0(M) { return F.B.P.rideM === M.s.ham.m; }
  /* the height of the long line over column x. The snow on it pulls it down; without it it swings */
  function lineY(x) { return bare(x) + SAG.a * Math.exp(-(x - SAG.x) * (x - SAG.x) / 5200); }
  function bare(x) { var q = x / T - 98.5; return 3 * T - Math.sin(F.clamp(q / 30, 0, 1) * 1.57) * 5 * T + Math.sin(q / 9) * 26 * F.clamp(q / 20, 0, 1) + F.clamp((q - 62) / 24, 0, 1) * 10 * T - 46; }
  /* candles along the line: some to jump for */
  var SHY = []; [[104, 3], [107, 3], [110, 3], [122, 3], [124, 4], [126, 5], [128, 4], [130, 3], [143, 6], [145, 7], [147, 7], [149, 6], [151, 4], [153, 3], [170, 3], [172, 4], [174, 5], [176, 5], [178, 4], [180, 3]].forEach(function (q) { var r = [q[0], Math.round((bare(q[0] * T) + 46) / T) - q[1] + 1]; C.push(r); if (q[0] > 112) SHY.push(r); });
  KinanLevels.register({
    id: 'lab-w20-2', world: 0, name: 'STAY', theme: 500, up: 28, song: 'space',
    spawn: { col: 3, row: 11 },
    areas: [{
      id: 'moon', name: 'STAY', cols: W, heights: h,
      solid: [[38, 12, 69, 14], [66, 2, 89, 14], [103, 2, 112, 14], [186, 8, 203, 14]],
      s2checkpoints: [[42, 11], [70, 1], [188, 7]],
      candles: C, tiles: {}, goldenCandle: { col: 260, row: 5 },
      moon: {
        cues: CUES, len: 204, hue: 'violet', stay: true, same: 1,
        chimneys: [[17, 9, 18, 11], [120, 2, 122], [137, -1, 138], [152, 5, 154], [170, 7, 171]],
        hidden: [[42, 9, 44, 'gutter'], [45, 6, 47, 'plank'], [76, -2, 79, 'plank'], [81, -5, 84, 'gutter'], [86, -6, 89, 'gutter'], [92, -5, 95, 'gutter'], [98, -4, 101, 'gutter']],
        shelves: [[39, 3, 42, 'plank'], [104, -1, 107, 'plank'], [32, 5, 37, 'awning'], [21, 6, 26, 'awning']],
        facades: [[20, 5, 27], [30, 3, 38], [40, 5, 48], [103, -2, 108], [75, -4, 80], [82, -8, 90], [92, -7, 101], [114, 6, 119], [124, 0, 131], [132, 5, 136], [140, 3, 147], [148, -2, 151], [156, 6, 163], [164, 1, 169], [173, 4, 180]],
        finds: [['pots', 5, 11], ['wash', 23, 11, { cols: 6, v: 2 }], ['vane', 26, 11], ['snowman', 53, 11], ['dish', 56, 11], ['antenna', 67, 1], ['skylight', 72, 1], ['owl', 74, 1, { v: 1 }], ['birdhouse', 80, 1], ['lights', 107, 1, { cols: 7 }], ['bump', 192, 7, { v: 3 }], ['bump', 196, 7, { v: 5 }], ['boots', 199, 7], ['antenna', 138, -2], ['owl', 121, 1, { v: 2 }], ['owl', 153, 4, { v: 1 }], ['pots', 111, 1]],
        yellow: { col: 39, row: 2, from: 0, to: 44, text: 'Knock knock. Who\'s there? Mitten. Mitten who? Mitten you a lot.' },
        hints: [[28, 50, 0]]
      },
      talk: talk,
      goal: { col: 201, row: 7 }
    }]
  });
  /* who sleeps on the long line, and what lies on it */
  function owls(M) { var o = function (q, v) { return F.thing(M, 'owl', q * T, Math.round(bare(q * T)), { v: v, mute: 1, pose: 'shut' }); }; M.s.obs = [{ x: 117 * T, owls: [o(117, 0)] }, { x: SAG.x, snow: 1 }, { x: 163 * T, owls: [o(163, 1), o(165.3, 2)] }]; }
})();
