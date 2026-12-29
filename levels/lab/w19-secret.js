/* ============================================================================
   WORLD 19, THE LOST AND FOUND, THE SECRET LEVEL: THE DOOR FRAME
   A white post with a pencil mark on it. KINAN, 1. Things stick to it at a mark, and nowhere else. So he climbs from birthday to birthday,
   and every birthday he's a bit bigger: the marks, the wall, the boxes, all of it shrinks. Seven of them, and he's standing on the floor again,
   beside an ordinary door frame, and his head is higher than the last mark. Then Dad gets his good tape measure.
     1 soother  2 blocks  3 a ball (it bounces)  4 the bear  5 NO TIPTOES (the mark comes down)  6 he wouldn't stand still (nor does the mark)  7 the key
   Nothing can go wrong here. The golden candle: as high as the ball will throw him.
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, CUES = 70, W = CUES + 30, h = [], c; for (c = 0; c < W; c++) h.push(192);
  var O = F.O, R = F.R, disc = F.disc, oval = F.oval, line = F.line, poly = F.poly, pic = F.pic, tone = F.tone, clamp = F.clamp, hash = F.hash;
  var X0 = 22 * T, FY = 192, SC = [52, 49, 45, 41, 36, 31, 26, 2.3];   /* how big a year is on the screen, after each birthday */
  var NOTE = ['', 'he\'s STANDING!', 'shoes don\'t count', 'hair doesn\'t, either', 'taller than the cat', 'NO TIPTOES. -Dad', 'would NOT stand still', 'last one in this house'];
  var TUNE = [262, 294, 330, 349, 392, 440, 494, 523];

  /* ---- the seven things. Each is 30 by 16, and flat on top ---- */
  var TOY = {
    1: function (g) { oval(g, '#f08ab0', 15, 9, 12, 5); oval(g, '#ffc0d8', 13, 7, 9, 2); disc(g, '#c04a78', 15, 11, 3); R(g, '#ffe8a0', 12, 1, 6, 5); },
    2: function (g) { ['#d8504a', '#3f78c8', '#e8a838'].forEach(function (q, i) { R(g, q, i * 10, 2, 10, 12); R(g, '#fff6e0', i * 10 + 2, 4, 6, 8); R(g, q, i * 10 + 3, 5 + i, 4, 2); R(g, q, i * 10 + 3, 9, 4, 1); }); },
    3: function (g) { oval(g, '#c83c3c', 15, 8, 14, 7); oval(g, '#f0605a', 13, 6, 11, 5); R(g, '#fff6e0', 1, 7, 28, 3); oval(g, '#ffb0a0', 9, 4, 4, 1); },
    4: function (g) { oval(g, '#b07a48', 17, 9, 12, 5); disc(g, '#b07a48', 6, 7, 6); disc(g, '#b07a48', 3, 2, 2); oval(g, '#d8a470', 5, 9, 3, 2); R(g, O, 3, 6, 2, 2); R(g, O, 8, 6, 2, 2); oval(g, '#d8a470', 18, 8, 7, 2); disc(g, '#b07a48', 27, 5, 3); },
    5: function (g) { oval(g, '#3f9a58', 14, 9, 11, 5); poly(g, '#3f9a58', [[20, 8], [26, 0], [30, 2], [29, 6], [24, 12]]); R(g, O, 27, 2, 1, 1); poly(g, '#3f9a58', [[6, 6], [0, 12], [8, 13]]); for (var i = 0; i < 4; i++) R(g, '#e8a838', 7 + i * 4, 3, 2, 2); R(g, '#266a40', 9, 13, 3, 3); R(g, '#266a40', 17, 13, 3, 3); oval(g, '#74c884', 13, 7, 6, 1); },
    6: function (g) { R(g, '#3f78c8', 3, 3, 24, 9); oval(g, '#78a8ec', 14, 4, 10, 2); R(g, '#fff6e0', 1, 10, 28, 5); R(g, '#c8bca4', 1, 13, 28, 2); disc(g, '#fff6e0', 28, 5, 3); },
    7: function (g) { disc(g, '#b88828', 6, 8, 6); disc(g, '#f0c850', 5, 7, 5); disc(g, '#6a4414', 6, 8, 2); R(g, '#f0c850', 11, 6, 18, 4); R(g, '#fff0a0', 11, 6, 18, 1); R(g, '#b88828', 21, 10, 3, 4); R(g, '#b88828', 26, 10, 3, 3); }
  };
  F.kind('year', { w: 30, h: 12, draw: function (g, t, x, y) { var M = F.cur(), im = pic('toy' + t.c, 30, 16, TOY[t.c]), z = t.s0 && M.s.s < t.s0 ? Math.max(0.14, M.s.s / t.s0) : 1, sq = t.sq > 5 ? 2 : 0; if (z === 1) g.drawImage(im, x - 16, y - 7 + sq, im.width, im.height - sq); else g.drawImage(im, Math.round(x + 15 - im.width * z), Math.round(y - 7 * z), Math.max(2, Math.round(im.width * z)), Math.max(1, Math.round(im.height * z))); } });
  var words = function (id, w, H, f) { return pic(id, w, H, f, true); };
  var paper = function () { return words('wallp', 64, 64, function (g) { R(g, '#e8b878', 0, 0, 64, 64); R(g, '#edc48a', 0, 0, 32, 64); for (var i = 0; i < 4; i++) { var x = 16 + (i % 2) * 32, y = 16 + (i >> 1) * 32; disc(g, '#d89858', x, y, 5); disc(g, '#f4d8a0', x - 1, y - 1, 3); R(g, '#c88850', x, y + 5, 1, 6); R(g, '#c88850', x + 1, y + 8, 3, 1); } }); };
  var boxPic = function (w) { return pic('mbox' + w, 100, 92, function (g) { R(g, '#a06c3c', 0, 8, 100, 84); R(g, '#c89058', 0, 8, 100, 5); R(g, '#b88048', 4, 13, 92, 76); poly(g, '#d8a870', [[0, 8], [14, 0], [60, 0], [50, 8]]); poly(g, '#b88048', [[50, 8], [60, 0], [98, 0], [100, 8]]); R(g, '#e8d0a0', 44, 8, 12, 84); g.font = "700 15px 'Pixelify Sans', monospace"; g.fillStyle = '#5a3420'; g.textAlign = 'center'; g.fillText(w, 50, 44); R(g, '#5a3420', 22, 62, 24, 2); R(g, '#5a3420', 22, 68, 18, 2); }); };

  /* where a mark is now, over the floor */
  function high(S, k) { var v = k; if (k === 5) v += 0.42 * (1 - S.toe); if (k === 6 && !S.held6) v += Math.sin(S.f / 22) * 0.3; return FY - v * S.s; }

  function toss(M, k) { var S = M.s, t = { k: 'year', c: k, own: true, x: S.bx, y: S.by, by: 0, st: 'gone', w: 30, h: 12, a: 0, sq: 0, keep: 1 }; t.st = 'back'; t.t = 0; t.x0 = S.bx; t.y0 = S.by; M.things.push(t); t.pad = { kind: 'pad', ride: 'moon', own: true, x: 0, y: -999, w: 30, h: 6, dx: 0, dy: 0, off: true, thing: t, f: function (m) { if (t.st !== 'stuck') { m.off = true; return; } t.y = t.on.y; t.x = t.on.x - 15; var z = t.s0 && S.s < t.s0 ? S.s / t.s0 : 1; m.off = !!S.free; m.w = t.c === S.k ? 40 : Math.max(10, 32 * z); m.x = X0 - m.w; m.y = t.y - 6 * (t.c === S.k ? 1 : z) + (t.dip || 0); } }; M.tw.movers.push(t.pad); S.flap = 16; tone(500, 0.14, 'triangle', 0.07, 900); }

  F.level('19-secret', {
    init: function (M) {
      var S = M.s = { f: 0, s: SC[0], to: SC[0], k: 0, toe: 0, bx: 12 * T, by: 150, flap: 0, first: 0, show: null, glow: 0, kids: [] }, k;
      M.cap = 9; M.same.stay = 1; M.same.x = X0 - 66; M.same.f = FY;
      S.marks = []; for (k = 1; k < 8; k++) (function (k) { var c = { x: X0, y: 0 }; S.marks[k] = c; M.targets.push({ get off() { return S.k !== k - 1 || !!S.show; }, x: X0 - 22, get y() { return high(S, k) - 15; }, w: 40, h: 28, carry: c, hit: function (t) { t.s0 = S.to; t.c0 = k; if (k === 6) S.held6 = 1; F.say(X0 - 20, high(S, k) - 16, 'STUCK!', '#ffe27a', 24, 11); tone(TUNE[k], 0.2, 'triangle', 0.1); return { x: X0 - 15, y: high(S, k) }; } }); })(k);
      M.targets.push({ get off() { return !!S.free; }, x: X0 - 1, y: -600, w: 30, h: 800, test: function () { return false; }, hit: function (t) { F.say(X0 - 20, t.y - 12, 'NOT THERE', '#f4ecdc', 34, 11); return 'stop'; } });
      M.fam.forEach(function (f) { f.off = 1; }); M.tw.on = true;
    },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, i, k; S.f++; if (S.f % 54 === 0) tone(S.f % 108 ? 1250 : 980, 0.02, 'square', 0.018); if (S.flap > 0) S.flap--; if (S.glow > 0) S.glow--;
      if (!S.hi && P.x > 9 * T) { S.hi = 1; F.soon(0); }
      if (!S.first && P.x > 13 * T && P.onGround) { S.first = 1; toss(M, 1); }
      for (k = 1; k < 8; k++) S.marks[k].y = high(S, k);
      S.s += (S.to - S.s) * (S.k === 7 ? 0.045 : 0.07); if (Math.abs(S.to - S.s) < 0.03) S.s = S.to;
      var r = P.onGround && !P.dead && P.rideM && P.rideM.thing; 
      /* a birthday */
      if (r && r.c === S.k + 1 && r.c0) { S.k = r.c; S.to = SC[S.k]; S.glow = 60; S.ht = S.f; F.say(X0 - 16, P.y - 26, S.k === 1 ? 'ONE!' : ['', '', 'TWO!', 'THREE!', 'FOUR!', 'FIVE!', 'SIX!', 'SEVEN!'][S.k], '#ffe27a', 50, 18); [0, 4, 7].forEach(function (n, j) { tone(TUNE[S.k] * Math.pow(1.0595, n), 0.5, 'triangle', 0.06); }); for (i = 0; i < 8; i++) B.dust(P.x + 5 + (i - 4) * 5, P.y + 14, 1, '#fff2c0'); B.haptic(14); M.same.up0 = 1; S.hop = 20; S.next = S.k < 7 ? 44 : 0; if (S.k === 5) S.toeT = 24; }
      if (S.toeT > 0 && --S.toeT === 0) { S.toe = 0.01; F.say(X0 + 40, P.y - 10, 'NO TIPTOES.', '#8ff0bc', 50, 13); tone(420, 0.4, 'triangle', 0.07, 210); } if (S.toe > 0 && S.toe < 1) S.toe = Math.min(1, S.toe + 0.05);
      if (S.next > 0 && --S.next === 0) toss(M, S.k + 1);
      /* the ball */
      if (r && r.c === 3 && r.c0 && S.k === 3) { S.bn = (S.bn || 0) + 1; if (S.bn < 4) { P.vy = [0, -9.4, -7.2, -4.6][S.bn]; P.onGround = false; P.springy = true; P.cuttable = false; r.sq = 10; tone(240, 0.2, 'triangle', 0.1, 620); } }
      if (S.bn >= 4 && P.y > FY - 40) S.bn = 0;
      /* Same tries, too. He's only just as high as a shoe */
      if (S.hop > 0) { S.hop--; M.same.up = Math.sin(S.hop / 20 * 3.14) * 16; if (S.hop === 0) { M.same.sq = 8; F.say(M.same.x, FY - 32, 'SAME?', '#8fe8ff', 36); } }
      /* seven, and he's down on the floor, and it's an ordinary door */
      if (S.k === 7 && S.s < SC[7] + 0.8 && !S.free) { S.free = 1; S.s = S.to; for (i = -24; i < 12; i++) B.L.g[(i + (B.L.up | 0)) * B.L.w + 22] = 0; S.wait = 50; M.fam.forEach(function (f) { f.off = 0; f.vy = 1.6; }); F.soon(1); M.things.forEach(function (t) { if (t.st !== 'stuck') t.st = 'gone'; }); M.held = []; M.noKick = 1; }
      if (S.wait > 0 && --S.wait === 0) { S.show = { t: 0 }; }
      if (S.show && !S.after) film(M);
      if (S.k < 7 && P.x > X0 - 10) { P.x = X0 - 10; P.vx = Math.min(0, P.vx); }
      if (S.free && !S.after && P.x > X0 + 3 * T) P.x = X0 + 3 * T;
      if (S.after && P.x > X0 + 5 * T && !S.mum) { S.mum = 1; M.fam.forEach(function (f) { if (f.who === 'mom') { f.face = -1; f.x = X0 + 22; f.love = 1; } }); }
      var gd = B.gold(); if (gd && !gd.got) { if (S.k === 3 || S.k === 4) { gd.x = X0 - 56; gd.y = 192 - 41 * 3 - 100 + Math.sin(S.f / 20) * 3; /* that close counts */ if (Math.abs(P.x + 5 - gd.x) < 26 && Math.abs(P.y + 8 - gd.y) < 26) { gd.x = P.x + 5; gd.y = P.y + 6; } } else gd.y = 9999; }
    },
    kick: function (M) { return !!M.s.show; },
    stuck: function (M, t) { if (!t.on) F.back(M, t); },
    hall: function (M) { var S = M.s, B = F.B, P = B.P; return S.first && !S.after ? X0 - B.W / 2 + 10 : null; },
    back: function (M, g, ox) {
      var S = M.s, B = F.B, z = S.s / 52, x0 = X0 - ox, top = B.camY - B.VT - 8, i, x, y; g.save();
      /* the wall of the old house, as big as it was when he was small */
      var im = paper(), w = Math.max(4, 64 * z * 1.25); g.fillStyle = '#e8b878'; g.fillRect(0, top, B.W, FY - top); 
      if (w > 9) { for (x = x0 % w - w * 1; x < B.W; x += w) for (y = FY - Math.ceil((FY - top) / w) * w; y < FY; y += w) g.drawImage(im, Math.round(x), Math.round(y), Math.ceil(w) + 1, Math.ceil(w) + 1); }
      var gr = g.createLinearGradient(0, top, 0, FY); gr.addColorStop(0, 'rgba(96,40,70,.62)'); gr.addColorStop(0.55, 'rgba(150,70,70,.2)'); gr.addColorStop(1, 'rgba(255,210,140,0)'); g.fillStyle = gr; g.fillRect(0, top, B.W, FY - top);
      /* evening light out of a window that is somewhere behind us */
      g.globalCompositeOperation = 'lighter'; g.fillStyle = 'rgba(255,214,130,.16)'; for (i = 0; i < 2; i++) { var q = x0 - 260 * z + i * 120 * z, H = 330 * z; g.beginPath(); g.moveTo(q, FY - H); g.lineTo(q + 96 * z, FY - H - 26 * z); g.lineTo(q + 170 * z, FY); g.lineTo(q + 60 * z, FY); g.fill(); } g.globalCompositeOperation = 'source-over';
      /* skirting board, a socket, a light switch */
      var bh = Math.max(2, 34 * z); R(g, '#8a5a3c', 0, FY - bh - 1, B.W, 1); R(g, '#f4e4c4', 0, FY - bh, B.W, bh); R(g, '#fffbe8', 0, FY - bh, B.W, Math.max(1, 4 * z)); R(g, '#d8bc94', 0, FY - bh * 0.3, B.W, Math.max(1, 2 * z));
      var so = function (d, u, a, b, f) { var X = x0 + d * S.s, Y = FY - u * S.s; if (X > -80 && X < B.W + 80) f(X, Y, a * z, b * z); };
      so(-4.4, 2.2, 44, 60, function (X, Y, a, b) { R(g, '#8a5a3c', X - 1, Y - 1, a + 2, b + 2); R(g, '#fff6e0', X, Y, a, b); if (a > 8) { R(g, '#4a3a40', X + a * 0.28, Y + b * 0.2, Math.max(1, a * 0.1), b * 0.2); R(g, '#4a3a40', X + a * 0.62, Y + b * 0.2, Math.max(1, a * 0.1), b * 0.2); disc(g, '#4a3a40', X + a / 2, Y + b * 0.68, Math.max(1, a * 0.09)); } });
      so(12, 13.5, 70, 0, function (X, Y) { var a = Math.max(20, 9 * S.s), b = a * 1.2; if (a > 60) return; R(g, '#8a5a3c', X - 3, Y - b - 3 + 14, a + 6, b + 6); R(g, '#fff6e0', X - 2, Y - b + 12, a + 4, b + 4); R(g, '#ff9e6a', X, Y - b + 14, a, b); R(g, '#ffd08a', X, Y - b * 0.5 + 14, a, b * 0.5); disc(g, '#fff2b8', X + a * 0.6, Y - b * 0.4 + 14, 4); R(g, '#fff6e0', X + a / 2 - 1, Y - b + 14, 2, b); R(g, '#fff6e0', X, Y - b / 2 + 14, a, 2); });
      so(-26, 15, 60, 0, function (X, Y) { if (S.s > 9) return; disc(g, '#8a5a3c', X, Y, 10); disc(g, '#fff6e0', X, Y, 8); var a = S.f / 60; line(g, '#4a3a40', X, Y, X + Math.sin(a) * 6, Y - Math.cos(a) * 6, 1); line(g, '#4a3a40', X, Y, X + 3, Y + 1, 1); });
      if (w <= 9) for (x = (x0 % 6 + 6) % 6; x < B.W; x += 6) R(g, 'rgba(255,236,190,.22)', x, top, 3, FY - top);
      /* boxes from the move */
      [['KITCHEN', -9.6, 2.5], ['TOYS', -5.9, 2.2], ['WINTER', 7.4, 2.8], ['WINTER', -13.5, 3]].forEach(function (b, n) { var a = b[2] * S.s, X = x0 + b[1] * S.s, p = boxPic(b[0]); if (n === 1) { S.bx = X + ox + a / 2; S.by = FY - a * 0.9; } if (X > B.W + 10 || X + a < -10) return; g.drawImage(p, Math.round(X), Math.round(FY - a * 0.94 - (n === 1 && S.flap > 0 ? Math.sin(S.flap / 5) * 4 : 0)), Math.round(a), Math.round(a * 0.94) + 1); });
      frame(M, g, x0); g.restore();
    },
    mid: function (M, g, ox) { var S = M.s; M.fam.forEach(function (f) { if (f.love && !f.off) { var u = (S.f % 90); F.text(g, '♥', Math.round(f.x - ox), Math.round(f.y - 28 - u * 0.2), '#ff86aa', 9); } }); },
    over: function (M, g, ox) {
      var S = M.s, B = F.B; if (S.show && !S.after) return close(M, g); 
      /* the next mark: here */
      if (S.k < 7 && S.first && M.held.length) { var y = Math.round(high(S, S.k + 1)), x = X0 - ox, a = 3 + Math.round(Math.sin(S.f / 8) * 3); poly(g, O, [[x - 34 - a, y - 8], [x - 20 - a, y], [x - 34 - a, y + 8]]); poly(g, '#ffe27a', [[x - 32 - a, y - 5], [x - 23 - a, y], [x - 32 - a, y + 5]]); if (S.k === 0 && B.P.onGround && S.f % 100 < 70) F.keyTag(g, Math.round(B.P.x + 5 - ox), B.P.y - 40, 'THEN KICK', 'JUMP'); }
    },
    tile: function (M, t, tx, ty, sx, sy) { if (tx === 22 && ty < 12) return true; var g = F.B.ctx, top = ty === 12; R(g, ['#9a5c34', '#a4643a', '#945630'][tx % 3], sx, sy, T, T); R(g, '#7a4428', sx + 15, sy, 1, T); R(g, '#b87848', sx + 2 + hash(tx, ty) % 6, sy + 5, 5, 1); if (top) { R(g, '#5a3020', sx, sy - 0, T, 1); R(g, '#e8b070', sx, sy + 1, T, 2); } else R(g, 'rgba(70,30,30,' + Math.min(0.6, (ty - 12) * 0.16) + ')', sx, sy, T, T); return true; },
    below: function (M, y, h) { var g = F.B.ctx, k = g.createLinearGradient(0, y, 0, y + 240); k.addColorStop(0, '#70402a'); k.addColorStop(1, '#3a2020'); g.fillStyle = k; g.fillRect(0, y, F.B.W, h); for (var x = -Math.round(F.B.camX) % 16; x < F.B.W; x += 16) R(g, 'rgba(50,20,20,.35)', x, y, 1, h); return true; },
    look: function (M) { var S = M.s; return { prog: S.k * 10 + (S.free ? 10 : 0) + (S.after ? 10 : 0), door: { k: S.k, s: +S.s.toFixed(1), my: S.k < 7 ? Math.round(high(S, S.k + 1)) : 0, free: S.free | 0, show: S.show ? S.show.t : -1, after: S.after | 0, bn: S.bn | 0 } }; }
  });

  /* the frame itself: two posts and a beam, everything times S.s */
  function frame(M, g, x0) { var S = M.s, s = S.s, w = Math.max(2, 0.62 * s), H = 9.6 * s, in1 = 3.9 * s, k; var post = function (x, fl) { R(g, '#8a6a50', x - 1, FY - H, w + 2, H); R(g, '#f8ecd4', x, FY - H, w, H); R(g, '#ffffff', x, FY - H, Math.max(1, w * 0.18), H); R(g, '#d8c4a0', x + w * 0.74, FY - H, Math.max(1, w * 0.26), H); if (w > 14) R(g, '#e8d8b8', x + w * 0.4, FY - H, 2, H); };
    /* through it you see the next room: bright */
    R(g, '#ffe8b0', x0 + w, FY - H, in1, H); if (s > 8) { g.fillStyle = 'rgba(255,190,110,.5)'; g.fillRect(x0 + w, FY - 1.1 * s, in1, 1.1 * s); }
    post(x0 + w + in1); R(g, '#8a6a50', x0 - 0.3 * s - 1, FY - H - w - 1, in1 + w * 2 + 0.6 * s + 2, w + 2); R(g, '#f8ecd4', x0 - 0.3 * s, FY - H - w, in1 + w * 2 + 0.6 * s, w); R(g, '#ffffff', x0 - 0.3 * s, FY - H - w, in1 + w * 2 + 0.6 * s, Math.max(1, w * 0.2)); post(x0);
    for (k = 1; k < 8; k++) { var y = high(S, k), z = s / 52, on = k === S.k && S.glow > 0; if (z > 0.2) { if (k === S.k + 1) { g.globalAlpha = 0.5 + 0.3 * Math.sin(S.f / 9); R(g, '#ffe27a', x0 - 2, y - 3, w + 2, 6); g.globalAlpha = 1; } if (on) { g.globalAlpha = S.glow / 60; R(g, '#ffe27a', x0, y - 14 * z, 120 * z, 26 * z); g.globalAlpha = 1; } var bg = Math.round(x0 + w + 3), f1 = Math.max(8, Math.round(11 * z)), nt = z > 0.6 && (k === 1 || high(S, k - 1) - y > f1 * 2.4), bw; g.font = '700 ' + f1 + "px 'Pixelify Sans', monospace"; bw = g.measureText('KINAN, ' + k).width; if (nt) { g.font = "8px 'Pixelify Sans', monospace"; bw = Math.max(bw, g.measureText(NOTE[k]).width); } bw = Math.round(bw + 9); for (var j = 0; j < w; j++) R(g, '#4a4660', x0 + j, y + (hash(j, k) % 5 === 0 ? 1 : 0), 1, 2); R(g, '#d8bc94', bg - 1, y - f1 * 0.75 - 1, bw + 2, f1 * (nt ? 2.3 : 1.35) + 2); R(g, '#fbf0d8', bg, y - f1 * 0.75, bw, f1 * (nt ? 2.3 : 1.35)); g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillStyle = '#4a4660'; g.font = '700 ' + f1 + "px 'Pixelify Sans', monospace"; g.fillText('KINAN, ' + k, bg + 4, Math.round(y)); if (nt) { g.font = "8px 'Pixelify Sans', monospace"; g.fillStyle = '#8a6c80'; g.fillText(NOTE[k], bg + 4, Math.round(y + f1)); } } else R(g, '#6a6478', x0, y, Math.max(1, w), 1); }
  }

  /* ---- DAD'S GOOD TAPE MEASURE: a big picture ---- */
  function film(M) { var S = M.s, B = F.B, P = B.P, t = ++S.show.t; P.vx = 0; P.face = -1; B.input.left = B.input.right = B.input.jump = false; B.input.jumpBuf = 0; if (P.x > X0 - 11) P.x = X0 - 11;
    if (t === 24) F.soon(2); if (t > 60 && t < 100 && t % 3 === 0) tone(900 + t * 6, 0.03, 'square', 0.03); if (t > 118 && t < 146 && t % 4 === 0) scratch(); if (t === 150) { [523, 659, 784].forEach(function (f) { tone(f, 0.7, 'triangle', 0.08); }); B.confetti(true); }
    if (t === 214) { tone(880, 0.12, 'square', 0.05); tone(1175, 0.18, 'square', 0.04); } if (t > 292 && t < 316 && t % 4 === 0) scratch(); if (t === 322) { tone(784, 0.3, 'triangle', 0.08); tone(1175, 0.7, 'triangle', 0.08); F.soon(3); }
    if (t > 440) { S.after = 1; M.same.stay = 0; M.same.q = []; M.same.scarf = M.same.scarf; } }
  function scratch() { var A = F.B.AudioSys; if (A.noise) A.noise(0.05, { filter: 'highpass', freq: 3000, vol: 0.09 }); }
  function close(M, g) { var S = M.s, B = F.B, P = B.P, t = S.show.t, V = B.seen, cx = Math.round((V[0] + V[1]) / 2), y0 = Math.round(B.camY), fy = y0 + 186, Z = 4, px = cx - 8, i, top = y0 - B.VT - 6;
    g.save(); g.globalAlpha = Math.min(1, t / 14) * (t > 424 ? Math.max(0, 1 - (t - 424) / 16) : 1);
    R(g, '#e8b878', 0, top, B.W, 900); var im = paper(); for (var x = cx % 40 - 40; x < B.W; x += 40) for (var y = fy - 480; y < fy; y += 40) g.drawImage(im, x, y, 40, 40);
    g.fillStyle = 'rgba(120,50,70,.32)'; g.fillRect(0, top, B.W, fy - top); B.glowDisc(cx, fy - 60, 150, 'rgba(255,220,150,.9)', 0.55);
    R(g, '#f4e4c4', 0, fy - 15, B.W, 15); R(g, '#fffbe8', 0, fy - 15, B.W, 2); R(g, '#a4643a', 0, fy, B.W, 900); R(g, '#e8b070', 0, fy, B.W, 3); for (i = 0; i < B.W; i += 40) R(g, '#7a4428', i, fy + 3, 1, 300);
    /* the post */
    R(g, '#8a6a50', px - 1, top, 92, fy - top); R(g, '#fbf0d8', px, top, 90, fy - top); R(g, '#ffffff', px, top, 5, fy - top); R(g, '#d8c4a0', px + 80, top, 10, fy - top);
    var mk = function (yy, w, c, n) { for (var j = 0; j < Math.min(28, n == null ? 28 : n); j++) R(g, c || '#5a566e', px + j, yy + (j % 7 === 3 ? 1 : 0), 1, 2); if (w) { g.font = '700 ' + (n == null ? 9 : 11) + "px 'Pixelify Sans', monospace"; g.fillStyle = c || '#5a566e'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(w, px + 33, yy + 1); } };
    for (i = 1; i < 8; i++) mk(fy - 17 - Math.round(i * 5.6), i % 2 || i === 7 ? 'KINAN, ' + i : '', '#8a849a');
    var hk = fy - 18 * Z + 2, hs = fy - 47; if (t > 118) { mk(hk, t > 146 ? 'KINAN, 11' : '', '#33304a', (t - 118) * 1.1); } if (t > 292) mk(fy - 11, t > 316 ? 'SAME, 1' : '', '#2a7a9a', (t - 292) * 1.3);
    /* who stands there */
    var aside = clamp((t - 176) / 26, 0, 1), kx = px - 26 - aside * 62, ky = fy - Math.abs(Math.sin(aside * 3.14)) * 14; g.save(); g.translate(kx - (P.x + 5 - Math.round(B.camX)) * Z, ky - (P.y + 16) * Z); g.scale(Z, Z); var iv = P.inv; P.inv = 0; P.face = aside > 0 ? 1 : -1; B.kid(); P.inv = iv; g.restore();
    if (t > 196) { var sx = px - 34 - Math.max(0, (246 - t)) * 4.2; g.save(); g.translate(sx, fy); g.scale(1.9, 1.9); F.sameDraw(g, 0, 0, { face: 1, g: 1, t: t, sq: t === 250 ? 6 : 0, scarf: M.same.scarf, up: t > 330 ? Math.abs(Math.sin((t - 330) / 9)) * 5 * (t < 400 ? 1 : 0) : 0 }); g.restore(); if (t > 330) for (i = 0; i < 3; i++) { var u = ((t - 330) + i * 18) % 60; F.text(g, '♥', sx - 10 + i * 12, fy - 52 - u * 0.6, '#ff86aa', 11); } }
    var dad = B.sprite('dStand'); if (dad) { var near = t > 104 && t < 160 || t > 284 && t < 326, dx = px + 88 + Math.max(0, 40 - t) * 5 - (S.dadX = (S.dadX || 0) + ((near ? 1 : 0) - (S.dadX || 0)) * 0.2) * 16, dy = t > 262 && t < 326 ? 16 : 0; g.drawImage(dad, dx, fy - dad.height * Z + dy, dad.width * Z, dad.height * Z - dy); 
      /* the pencil */
      var pyy = t < 200 ? hk : fy - 10, py = t > 104 && t < 160 ? 1 : t > 284 && t < 326 ? 1 : 0; if (py) { var pt = px + clamp(t < 200 ? (t - 118) * 1.1 : (t - 292) * 1.3, 0, 30); poly(g, O, [[pt - 1, pyy + 1], [pt + 7, pyy - 9], [pt + 32, pyy - 28], [pt + 38, pyy - 22], [pt + 12, pyy - 3]]); poly(g, '#ffc840', [[pt + 7, pyy - 7], [pt + 32, pyy - 26], [pt + 36, pyy - 22], [pt + 11, pyy - 4]]); poly(g, '#f8e0b8', [[pt + 1, pyy], [pt + 8, pyy - 7], [pt + 11, pyy - 4]]); } }
    /* the tape: zzzip */
    if (t > 56 && t < 200) { var L = clamp((t - 56) / 44, 0, 1) * (18 * Z + 4) * (t > 160 ? Math.max(0, 1 - (t - 160) / 14) : 1), tx = px - 9; R(g, O, tx - 1, fy - L - 1, 9, L + 1); R(g, '#ffd84a', tx, fy - L, 7, L); for (i = 4; i < L; i += 6) R(g, '#7a5010', tx, fy - i, i % 12 === 4 ? 5 : 3, 1); R(g, O, tx - 5, fy - 13, 17, 14); R(g, '#d8504a', tx - 4, fy - 12, 15, 12); R(g, '#ffd84a', tx - 1, fy - 9, 9, 5); if (L > 4) R(g, '#c4ccdc', tx - 2, fy - L - 1, 11, 2); }
    g.restore(); }

  KinanLevels.register({
    id: 'lab-w19-secret', world: 0, name: 'THE DOOR FRAME', theme: 500, up: 24, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'THE DOOR FRAME', cols: W, heights: h, solid: [[22, -23, 22, 11]], s2checkpoints: [],
      candles: [[8, 10], [10, 10], [12, 9], [19, 6], [18, 4], [19, 2], [18, 0], [27, 10], [29, 10], [31, 10]], tiles: {}, goldenCandle: { col: 60, row: -20 },
      moon: { cues: CUES, len: 45, far: [0, 0], hue: 'gold', fam: [['dad', 25, 11], ['mom', 27, 11]], props: [] },
      talk: F.AT(CUES, [
        ['KINAN', 'That\'s from the old house!', 1.6],
        ['KINAN', '...Did it get SMALLER?', 1.6],
        ['DAD', 'Stand still. Heels on the wood. No cheating.', 2.6],
        ['SAME', 'SAME!', 0.9]
      ]),
      goal: { col: 39, row: 11 }
    }]
  });
})();
