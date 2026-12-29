/* ============================================================================
   WORLD 19, THE LOST AND FOUND, THE FORT: THE DRAWER THAT WON'T CLOSE
   He stands in a drawer as big as a gym, and the cupboard over it has its mouth full. It pushes and pushes to get shut: rrrrr-CLONK.
   Whatever is over the red line when it comes is what it hits, and it says what it was.
     1  MASHER   KICK   tall things fall over when they are hit, the heavy one only when it is hit up high
     *  shut! ...and Dad pulls it open again: "These still WORK!" and the pile gets higher
     2  THINGY   DOWN in the air   it goes in one way only, upside down. A kick pushes it, a slam makes it jump and turn over
     *  shut! "And all the MENUS!"
     3  EVERYTHING, faster   two mashers (they were on sale), and another thingy (that one was free), with a new place to go
     *  shut! "There. That's everything."
     4  YOU      DOWN on the ground   there's nothing left to put away, only him. And three beats later Same
     *  CLICK
   The golden candle: in the fruit bowl on top of the cupboard. The whisk throws him up there.
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, CUES = 96, W = CUES + 100, h = [], c;
  for (c = 0; c < W; c++) h.push(c < 74 ? 192 : null);
  var X0 = 16 * T, X1 = 40 * T, LINE = 117, TOP = 53, REST = 578, SHUT = X0 + 1, HOLE = [452, 452, X0 + 142, X0 + 142], LAST = 132;
  var slot = function (S) { return HOLE[S.round]; };
  var O = F.O, R = F.R, disc = F.disc, oval = F.oval, line = F.line, poly = F.poly, pic = F.pic, tone = F.tone, clamp = F.clamp;
  var K = { hi: '#ffe9b0', a: '#f0c078', b: '#d89c54', c: '#b47838', d: '#80502a', e: '#54321e', f: '#38202a' };   /* the drawer's wood */
  var C = { hi: '#d8f4e4', a: '#8fd0bc', b: '#62ac9e', c: '#418880', d: '#2c6266' };                                 /* the cupboard's paint */

  /* ---- what is in it: painted standing on its lower end ---- */
  var ART = {
    spoon: function () { return pic('fsp', 16, 98, function (g) { oval(g, K.c, 8, 13, 7, 12); oval(g, K.a, 7, 12, 6, 11); oval(g, K.b, 8, 14, 4, 8); R(g, K.hi, 4, 6, 1, 9); R(g, K.c, 5, 25, 6, 73); R(g, K.a, 5, 25, 4, 73); R(g, K.hi, 5, 25, 1, 73); }); },
    fork: function () { return pic('ffo', 16, 102, function (g) { for (var i = 0; i < 4; i++) { R(g, '#a8b0c4', 1 + i * 4, 0, 3, 24); R(g, '#eef4fc', 1 + i * 4, 0, 1, 24); } oval(g, '#a8b0c4', 8, 25, 7, 6); oval(g, '#d4dae8', 7, 24, 5, 4); R(g, '#7e869e', 5, 29, 6, 73); R(g, '#c4ccdc', 5, 29, 4, 73); R(g, '#ffffff', 5, 29, 1, 73); }); },
    masher: function () { return pic('fma', 46, 126, function (g) { disc(g, '#8e2436', 23, 9, 9); disc(g, '#e04a50', 22, 8, 8); disc(g, '#ff9a8a', 19, 5, 2.5); R(g, '#8e2436', 17, 15, 12, 40); R(g, '#e04a50', 17, 15, 8, 40); R(g, '#ff9a8a', 18, 15, 2, 40); R(g, '#8e2436', 16, 52, 14, 5); R(g, '#c8a040', 16, 57, 14, 4);
      R(g, '#7e869e', 20, 61, 6, 26); R(g, '#d4dae8', 20, 61, 3, 26); line(g, '#a8b0c4', 22, 86, 5, 104, 5); line(g, '#a8b0c4', 22, 86, 38, 104, 5); line(g, '#eef4fc', 21, 86, 5, 103, 1); R(g, '#a8b0c4', 4, 102, 6, 16); R(g, '#a8b0c4', 36, 102, 6, 16); R(g, '#7e869e', 0, 115, 46, 11); R(g, '#d4dae8', 0, 115, 46, 5); R(g, '#ffffff', 0, 115, 46, 1); for (var i = 0; i < 6; i++) R(g, '#4a5068', 4 + i * 7, 121, 4, 3); }); },
    whisk: function (q) { return pic('fwh' + q, 54, 26 - q, function (g) { var H = 26 - q, y = H - 1 - 10 + (q >> 1); for (var i = 0; i < 4; i++) { var r = (13 - i * 3.4) * (1 - q / 30); g.strokeStyle = i % 2 ? '#8a92aa' : '#dfe6f2'; g.lineWidth = 2; g.beginPath(); g.ellipse(20, H - 13 + q / 2, 19, Math.max(1, r), 0, 0, 6.3); g.stroke(); } R(g, '#5a6280', 36, H - 17 + (q >> 1), 6, 8); R(g, '#a02c46', 41, H - 17 + (q >> 1), 13, 8); R(g, '#e86a78', 41, H - 17 + (q >> 1), 13, 3); }); },
    /* prongs up: nobody knows what it is */
    thingy: function () { return pic('fth', 52, 50, function (g) { var V = ['#5a3a8a', '#8a5cc8', '#b890f0', '#e4ccff']; for (var i = 0; i < 2; i++) { var x = 7 + i * 28; R(g, V[0], x, 0, 10, 40); R(g, V[1], x, 0, 7, 40); R(g, V[2], x, 0, 3, 40); R(g, V[3], x, 0, 7, 2); R(g, '#ffd84a', x, 8, 10, 3); } R(g, '#5a6280', 17, 20, 18, 4); R(g, '#c4ccdc', 17, 20, 18, 2); disc(g, '#8a6420', 26, 24, 8); disc(g, '#e8b838', 25, 23, 7); disc(g, '#5a3a18', 26, 24, 2.5); for (i = 0; i < 6; i++) R(g, '#e8b838', 25 + Math.round(Math.cos(i * 1.047) * 9) - 1, 23 + Math.round(Math.sin(i * 1.047) * 9) - 1, 3, 3); line(g, '#e04a50', 33, 27, 40, 32, 2); disc(g, '#e04a50', 41, 33, 2);
      R(g, V[0], 0, 38, 52, 12); R(g, V[1], 0, 38, 52, 8); R(g, V[2], 0, 38, 52, 2); for (i = 0; i < 4; i++) R(g, '#3a2460', 6 + i * 12, 43, 5, 2); }); }
  };
  /* the same thing, all red: what is over the line */
  var red = function (id, im) { return pic('red' + id, im.width, im.height, function (g) { g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = '#ff2c48'; g.globalAlpha = 0.72; g.fillRect(0, 0, im.width, im.height); }, true); };
  var LEN = { spoon: 98, fork: 102, masher: 126 };

  /* ---- the pile he stands on ---- */
  var BITS = {
    battery: function (g, x, y) { R(g, O, x - 1, y - 1, 20, 10); R(g, '#2c2a38', x, y, 13, 8); R(g, '#e8a838', x + 13, y, 5, 8); R(g, '#565468', x, y, 13, 2); R(g, '#ffe08a', x + 13, y, 5, 2); R(g, '#c4ccdc', x + 18, y + 2, 2, 4); },
    menu: function (g, x, y) { R(g, O, x - 1, y - 1, 26, 17); R(g, '#f8f0dc', x, y, 24, 15); R(g, '#e0503c', x, y, 24, 5); R(g, '#c8b898', x + 3, y + 8, 14, 1); R(g, '#c8b898', x + 3, y + 11, 18, 1); },
    cork: function (g, x, y) { R(g, O, x - 1, y - 1, 13, 10); R(g, '#c89868', x, y, 11, 8); R(g, '#e8c090', x, y, 11, 2); R(g, '#8a6040', x + 3, y + 4, 1, 1); R(g, '#8a6040', x + 7, y + 3, 1, 1); },
    tape: function (g, x, y) { disc(g, O, x + 8, y + 8, 9); disc(g, '#e8d8a0', x + 8, y + 8, 8); disc(g, '#b8a060', x + 8, y + 8, 5); disc(g, O, x + 8, y + 8, 4); },
    band: function (g, x, y) { g.strokeStyle = O; g.lineWidth = 4; g.beginPath(); g.ellipse(x + 9, y + 6, 9, 4, 0.4, 0, 6.3); g.stroke(); g.strokeStyle = '#e86a98'; g.lineWidth = 2; g.stroke(); },
    can: function (g, x, y) { R(g, O, x - 1, y - 1, 16, 18); R(g, '#d8504a', x, y, 14, 16); R(g, '#f8f0dc', x, y + 5, 14, 6); R(g, '#c4ccdc', x, y, 14, 2); },
    lid: function (g, x, y) { oval(g, O, x + 11, y + 4, 13, 5); oval(g, '#4a9ac8', x + 11, y + 3, 12, 4); oval(g, '#8fd0f0', x + 9, y + 2, 7, 1); }
  };
  var bn = Object.keys(BITS);
  var pilePic = function () { return pic('fpile', X1 - X0, 70, function (g) { var w = X1 - X0, i, y, x; R(g, '#46263a', 0, 0, w, 70);
    for (y = 58; y >= 2; y -= 9) for (x = -6 + F.hash(y, 4) % 12; x < w; x += 15 + F.hash(x, y) % 9) { var k = F.hash(x + 3, y * 7); if (k % 5 === 4) { g.drawImage(F.item(F.INAMES[k % F.INAMES.length], k % 8), x, y - 2); } else BITS[bn[k % bn.length]](g, x, y + k % 4); }
    var gr = g.createLinearGradient(0, 0, 0, 70); gr.addColorStop(0, 'rgba(56,24,48,.12)'); gr.addColorStop(1, 'rgba(56,24,48,.72)'); g.fillStyle = gr; g.fillRect(0, 0, w, 70); }, true); };

  /* ---- the cupboard: a counter with a face on its front end ---- */
  var bodyPic = function () { return pic('fbody', 560, LINE - TOP + 12, function (g) { var H = LINE - TOP; R(g, C.b, 10, 10, 550, H - 10); R(g, C.a, 10, 10, 550, 6); R(g, C.d, 10, H - 5, 550, 5); poly(g, C.b, [[14, 10], [14, H], [4, H - 8], [2, 30], [6, 14]]);
    for (var x = 110; x < 540; x += 96) { R(g, C.d, x, 16, 82, H - 26); R(g, C.c, x + 1, 17, 80, H - 28); R(g, C.a, x + 5, 22, 72, H - 37); R(g, C.b, x + 6, 23, 71, H - 38); disc(g, '#8a6420', x + 68, 38, 4); disc(g, '#f0c860', x + 67, 37, 3); }
    R(g, '#8a5430', 0, 0, 560, 11); R(g, '#e8b070', 0, 0, 560, 7); R(g, '#ffe0a8', 0, 0, 560, 2); for (x = 20; x < 560; x += 38) R(g, '#c08848', x, 2, 1, 5);
    /* the back end of him: a side board, the end of the counter, and a tea towel on a rail */
    R(g, C.d, 534, 11, 25, H - 11); R(g, C.c, 536, 11, 20, H - 13); R(g, C.a, 536, 11, 1, H - 13); R(g, C.b, 537, 11, 19, 2); R(g, C.d, 541, 18, 11, H - 28); R(g, C.b, 542, 19, 9, H - 30); R(g, O, 558, 1, 2, H - 1); R(g, '#a86a38', 550, 1, 8, 9); R(g, '#7a4826', 550, 9, 8, 2); disc(g, '#c88a50', 554, 5, 2);
    R(g, '#8a6420', 536, 22, 22, 2); R(g, '#f0c860', 536, 22, 22, 1); R(g, O, 540, 22, 15, 30); R(g, '#f8f0dc', 541, 21, 13, 30); for (x = 0; x < 3; x++) R(g, '#d8504a', 541, 27 + x * 8, 13, 2); R(g, '#ffffff', 541, 21, 13, 2); R(g, '#d0c4ac', 552, 23, 2, 28); }, true); };
  var bowlPic = function () { return pic('fbowl', 46, 30, function (g) { disc(g, '#e04a40', 12, 13, 7); disc(g, '#ff8a70', 10, 11, 2); disc(g, '#f0a030', 34, 13, 7); disc(g, '#ffd070', 32, 11, 2); poly(g, '#e8d040', [[20, 2], [25, 1], [30, 10], [28, 18], [20, 16]]); for (var y = 14; y < 30; y++) { var w = Math.round(22 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 14) / 17, 2)))); R(g, '#4870c0', 23 - w, y, w * 2, 1); R(g, '#7aa4ec', 23 - w, y, Math.max(1, w >> 1), 1); } R(g, '#f4ecdc', 1, 14, 44, 3); }); };
  function face(g, S, x) {   /* x: his front end */
    var B = F.B, P = B.P, st = S.st, sh = st === 'shake' ? Math.round(Math.sin(S.t * 1.9) * (1 + S.t / 40)) : 0, hit = st === 'clonk', push = st === 'in' || st === 'shake', shut = st === 'shut' || st === 'done', sad = S.sad > 0;
    var y = TOP + (hit ? 2 : 0), im = bodyPic(); g.drawImage(im, x, y); R(g, O, x + 1, y - 1, 560, 1);
    /* what stands on him */
    g.drawImage(bowlPic(), x + 116, y - 29);
    R(g, O, x + 190, y - 27, 38, 28); R(g, '#d8dce8', x + 191, y - 26, 36, 26); R(g, '#ffffff', x + 191, y - 26, 36, 3); R(g, '#8a92aa', x + 197, y - 28, 24, 3); R(g, '#e04a50', x + 221, y - 14, 4, 6);
    /* the lip: this is what comes, and this is the line */
    var ly = LINE - 11, lx = x - 5 + (hit ? 5 : 0); R(g, O, lx - 1, ly - 1, 112, 13); R(g, '#b85a58', lx, ly, 110, 11); R(g, '#e88a7c', lx, ly, 110, 4); R(g, '#ffc0a8', lx + 2, ly, 100, 1); R(g, '#7c343e', lx, ly + 9, 110, 2);
    /* cheeks, full of drawer */
    var red = Math.min(1, (push ? 0.5 : 0.15) + S.round * 0.14), puff = push ? 3 : Math.round(Math.sin(S.f / 22)); oval(g, O, x + 84, y + 45, 19 + puff, 13 + puff * 0.5); oval(g, C.a, x + 84, y + 44, 18 + puff, 12 + puff * 0.5); g.globalAlpha = shut ? 0.9 : red; oval(g, '#ff8a80', x + 84, y + 45, 12 + puff, 8); g.globalAlpha = 1; oval(g, C.hi, x + 77, y + 37, 5, 2);
    /* a big round knob of a nose */
    disc(g, O, x + 2 + sh, y + 39, 12); disc(g, '#b88020', x + 2 + sh, y + 39, 11); disc(g, '#f0c040', x + 1 + sh, y + 38, 9.5); disc(g, '#fff0a8', x - 2 + sh, y + 34, 3);
    /* the eyes */
    var tx = S.look ? S.look.x : P.x + 5, ty = S.look ? S.look.y : P.y + 8, i;
    for (i = 0; i < 2; i++) { var ex = x + 24 + i * 30 + sh, ey = y + 27, rx = 12 + i, ry = 13; oval(g, O, ex, ey, rx + 1.5, ry + 1.5); 
      if (shut && !S.wide || push && S.t % 90 > 84) { oval(g, C.a, ex, ey, rx, ry); g.strokeStyle = O; g.lineWidth = 2; g.beginPath(); g.arc(ex, ey - (shut ? 4 : -3), 8, shut ? 0.3 : 3.5, shut ? 2.84 : 5.9); g.stroke(); continue; }
      oval(g, '#ffffff', ex, ey, rx, ry); oval(g, '#dfeaf0', ex, ey + 6, rx - 2, 5);
      var dx = clamp((tx - S.n - 24 - i * 30) / 14, -5, 5), dy = clamp((ty - y - 27) / 12, -4, 6); if (hit) { dx = i ? -5 : 5; dy = 3; }
      disc(g, '#6a3a20', ex + dx, ey + dy, 5.5); disc(g, O, ex + dx, ey + dy, 3.6); R(g, '#ffffff', ex + dx - 3, ey + dy - 3, 2, 2);
      var lid = push ? 9 : hit ? 0 : sad ? 8 : 4 + (S.f % 200 < 6 ? 12 : 0); if (lid > 0) { g.save(); g.beginPath(); g.rect(ex - rx - 1, ey - ry - 1, rx * 2 + 2, lid); g.clip(); oval(g, C.a, ex, ey, rx, ry); g.restore(); R(g, O, ex - rx + 2, ey - ry - 1 + lid, rx * 2 - 4, 1); }
    }
    /* and the brows */
    var bt = hit ? -5 : push ? 4 : sad ? -1 : 0; for (i = 0; i < 2; i++) { var bx = x + 24 + i * 30 + sh, s = i ? 1 : -1, tilt = push ? -4 * s : 3 * s; poly(g, O, [[bx - 13, y + 11 + bt + (i ? -tilt : tilt) * -0.5], [bx + 13, y + 11 + bt + (i ? tilt : -tilt) * 0.5 * -1], [bx + 13, y + 16 + bt], [bx - 13, y + 16 + bt]]); R(g, C.d, bx - 11, y + 12 + bt, 22, 3); }
    if (push) for (i = 0; i < 2; i++) { var q = (S.f * 2 + i * 23) % 40; disc(g, '#cfeeff', x + 62 + i * 34 + q * 0.4, y + 10 + q * 0.7, 1.6); }
    if (hit) for (i = 0; i < 4; i++) { var a = S.f / 5 + i * 1.57; F.text(g, '★', Math.round(x + 38 + Math.cos(a) * 30), Math.round(y - 8 + Math.sin(a) * 6), '#ffe27a', 10); }
  }

  /* ---- what happens ---- */
  var snd = { creak: function (v) { tone(70 + Math.random() * 40, 0.09, 'sawtooth', 0.03 * v, 50); }, clack: function () { tone(520, 0.05, 'square', 0.06, 180); tone(150, 0.12, 'triangle', 0.12, 90); }, clonk: function () { tone(140, 0.3, 'triangle', 0.22, 60); tone(620, 0.07, 'square', 0.06, 240); tone(930, 0.4, 'sine', 0.04, 880); } };
  function put(M, k, x) { var q = { k: k, x: x, a: 0, va: 0, st: 'up', d: 1, len: LEN[k], hop: 0, vh: 0, hits: 0, t: 0 }, S = M.s; S.tall.push(q);
    q.pad = { kind: 'pad', ride: 'moon', own: true, x: x, y: 999, w: q.len, h: 6, dx: 0, dy: 0, off: true, f: function (m) { m.off = q.st !== 'flat' || q.gone; m.w = q.len - 8; m.x = q.d > 0 ? q.x + 4 : q.x - q.len + 4; m.y = S.fy - (q.k === 'masher' ? 13 : 7); } }; M.tw.movers.push(q.pad);
    M.targets.push({ get off() { return q.st !== 'up' || !!q.gone; }, get x() { return q.x - 6 + Math.sin(q.a) * 40; }, get y() { return S.fy - q.len; }, w: 12, h: q.len, test: function () { return true; }, hit: function (t) { hit(M, q, t.vx > 0 ? 1 : -1, S.fy - t.y, 1); return 'stop'; } });
    return q; }
  function hit(M, q, d, high, kick) { var B = F.B, S = M.s, big = q.k === 'masher', z = clamp(high / q.len, 0, 1); q.hits++; var up = high > (B.easy ? 40 : 52);
    if (big && !up) q.va = d * 0.042; else q.va += d * (big ? 0.125 : 0.1); F.say(q.x, S.fy - Math.min(high + 16, q.len) - 6, big ? (up ? 'BONK!' : 'WOBBLE') : 'TOCK!', up || !big ? '#ffe27a' : '#f4ecdc', 34, up ? 14 : 11); B.dust(q.x, S.fy - high, 5, 'rgba(255,240,220,.9)'); snd.clack(); B.haptic(8);
    if (big && !up) { S.low = (S.low || 0) + 1; if (S.low === 2) F.soon(3); } }
  function jolt(M, v) { M.s.tall.forEach(function (q) { if (q.st === 'up') { q.va += (Math.random() - 0.5) * 0.02 * v; } if (!q.gone) q.vh = -v * (0.5 + Math.random() * 0.4); }); var H = M.s.th; if (H && H.st === 'on') H.vh = -v * 0.6; if (M.s.wh) M.s.whq = 6; }
  function over(M) {   /* everything that is over the line now, the one nearest to him first */
    var S = M.s, P = F.B.P, o = []; S.tall.forEach(function (q) { if (q.st !== 'flat' && !q.gone) o.push({ x: q.x + Math.sin(q.a) * 60, w: { spoon: 'Spoon.', fork: 'Fork.', masher: 'Masher.' }[q.k], q: q }); });
    if (S.th && S.th.st !== 'in') o.push({ x: S.th.x + 16, w: 'Thingy.', th: S.th }); M.things.forEach(function (t) { if (t.st === 'stuck' && t.y - 5 < LINE && t.x > X0 - 20 && t.x < X1) o.push({ x: t.x + 13, w: 'Cushion.', t: t }); });
    return o.sort(function (a, b) { return b.x - a.x; }); }
  var inside = function (P) { return P.x > X0 - 6 && P.x < X1 && P.y > 84; };
  function go(S, st) { S.st = st; S.t = 0; if (st === 'out' || st === 'rest') S.quick = 0; }
  /* all of it is under the line: out of every thing that lies there a candle jumps, and he has till the lid is shut */
  function spill(M) { var S = M.s, n = 0, B = F.B; S.cs.forEach(function (q) { if (q.st || n > 3) return; q.st = 1; q.c.x = X0 + [70, 150, 222, 300][n]; q.c.y = S.fy - 14; q.vy = -4.6 - n * 0.4; n++; }); if (n) { tone(660, 0.12, 'triangle', 0.09); tone(990, 0.2, 'triangle', 0.08); F.say(X0 + 190, S.round ? S.fy + 34 : LINE + 26, 'IT ALL FITS!', '#8fe85a', 44, 15); } }
  function pour(M, to) { var S = M.s; S.pour = 1; S.pt = 0; S.from = S.fy; S.to = to; M.things.forEach(function (t) { if (t.st === 'stuck') F.back(M, t); }); }
  function clonk(M, w) { var S = M.s, B = F.B, k = { 'Masher.': 2, 'Thingy.': 7, 'You.': 11 }[w]; go(S, 'clonk'); S.clonks++; snd.clonk(); B.shake(6); B.haptic(30); B.freeze(4); jolt(M, 3.4); F.say(S.n + 6, S.round >= 3 ? 172 : LINE + 10, 'CLONK!', '#ffffff', 44, 22); S.word = w; S.wt = 0; S.miss = (S.miss || 0) + 1; if (k && !M.said[k] && M.cq.indexOf(k) < 0) M.cq.unshift(k); }

  F.level('19-fort', {
    init: function (M) {
      var S = M.s = { st: 'rest', t: 0, f: 0, n: REST, fy: 192, round: 0, up: 0, toss: 0, tall: [], clonks: 0, ticks: [], dark: 0, door: 0, cs: [], bits: [], stats: {} };
      put(M, 'spoon', X0 + 58); put(M, 'fork', X0 + 104); put(M, 'fork', X0 + 146); put(M, 'masher', X0 + 226);
      S.wh = { x: X0 + 286 }; M.fam.forEach(function (q) { if (q.x > X1) { q.end = 1; q.off = 1; } }); S.whq = 0; S.boxes = 0;
      M.tw.movers.push({ kind: 'pad', ride: 'moon', own: true, x: X0, y: 192, w: X1 - X0, h: 6, dx: 0, dy: 0, off: false, floor: 1, f: function (m) { m.y = S.fy; m.off = S.fy >= 192; } });
      M.tw.movers.push({ kind: 'pad', ride: 'moon', own: true, x: REST, y: TOP, w: 540, h: 6, dx: 0, dy: 0, off: false, f: function (m) { m.x = S.n + 2; m.y = TOP; } });
      M.tw.on = true;
      M.targets.push({ get off() { return !S.th || S.th.st !== 'on'; }, get x() { return S.th ? S.th.x - 24 : 0; }, get y() { return S.fy - 50; }, w: 48, h: 50, hit: function (t) { shove(M, t.vx > 0 ? 1 : -1, 1); return 'stop'; } });
    },
    hall: function () { var B = F.B, P = B.P; return P.x < X0 - 3 * T || P.x > X1 + 6 ? null : clamp(X0 + (X1 - X0) / 2 + 9 - B.W / 2, 0, 9999); },
    cam: function (M) { return 0; },
    /* lying flat he has a picture of his own (kinFlat): the usual one isn't painted then */
    flip: function (M) { if (posed(M)) { var g = F.B.ctx; g.beginPath(); g.rect(0, 0, 0, 0); g.clip(); } return 0; },
    kick: function (M, d) {
      var S = M.s, P = F.B.P, x = P.x + 5, hh = S.fy - P.y - 9, q = null; if (!inside(P)) return false;
      S.tall.forEach(function (z) { var zx = z.x + Math.sin(z.a) * hh, r = (z.k === 'masher' && hh < 30 ? 30 : 20); if (z.st === 'up' && !z.gone && (zx - x) * d > -8 && Math.abs(zx - x) < r && (!q || Math.abs(z.x - x) < Math.abs(q.x - x))) q = z; });
      var tn = S.th && S.th.st === 'on' && (S.th.x - x) * d > -10 && Math.abs(S.th.x - x) < 44; if (q && !(tn && (S.th.x - x) * d > 8 && (q.x - x) * d < (S.th.x - x) * d)) { hit(M, q, d, hh); return true; }
      if (tn) { shove(M, d, 0); return true; }
      return false;
    },
    slam: function (M, x, y) { var S = M.s, H = S.th; if (y > S.fy + 4 || x < X0) return; jolt(M, 2.2); if (H && H.st === 'on' && Math.abs(H.x - x) < 70) { H.vh = -4.6; H.turn = 1; H.hop = Math.min(H.hop, -1); tone(300, 0.2, 'triangle', 0.09, 700); F.say(H.x, S.fy - 66, 'FLIP!', '#e4ccff', 34); } },
    again: function (M) { var S = M.s; if (S.placed && !S.flat) { S.placed = 0; if (M.same) M.same.stay = 0; } if (S.round < 3 || S.st !== 'done') { go(S, 'out'); S.under = 0; } },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, e = B.easy, i; S.f++; S.t++; if (S.f === 1) for (i = 0; i < 12; i++) { var cd = { x: X0 + 20, y: 9999, w: 6, h: 10, got: false }; B.candles.push(cd); S.cs.push({ c: cd, st: 0, vy: 0 }); } if (S.sad > 0) S.sad--; if (S.wt != null) S.wt++; if (S.whq > 0) S.whq--; if (S.flash > 0) S.flash--; if (S.big > 0) S.big--; if (S.flat) S.ft++; if (S.th && S.th.st === 'in' && S.th.sink < 1) sinkTick(M);
      var inn = inside(P), st = document.querySelector('.stage'), room = P.x > X0 - 40 && P.x < X1 + 4 && !B.L.cleared; if (st && S.wideOn !== room) { S.wideOn = room; st.classList.toggle('bosstalk', room); }
      /* DOWN on the ground: flat */
      if (P.downWas) S.dn = 14; else if (S.dn > 0) S.dn--; S.lie = (S.dn > 0 && P.onGround && !P.dead && inn || S.under) ? 1 : 0; P.s2crawl = !!S.lie; if (S.lie && S.round >= 3) P.vx = 0;
      if (!S.came && inn && P.onGround) { S.came = 1; F.soon(0, 1); go(S, 'shake'); S.t = -60; }
      /* the tall things */
      S.tall.forEach(function (q) {
        if (q.gone) return; q.t++; if (q.st === 'flat' && S.fy < 192 && !S.pour) { q.sink = (q.sink || 0) + 1; if (q.sink > 40 && S.st !== 'in') q.gone = 1; } if (q.hop < 0 || q.vh < 0) { q.vh += 0.35; q.hop = Math.min(0, q.hop + q.vh); if (q.hop === 0) q.vh = 0; }
        if (q.st === 'up') { var th = q.k === 'masher' ? 0.5 : 0.3; q.va -= q.a * 0.018; q.va *= 0.975; q.a += q.va; if (Math.abs(q.a) > th) { q.st = 'fall'; q.d = q.a > 0 ? 1 : -1; tone(330, 0.4, 'triangle', 0.05, 120); } }
        else if (q.st === 'fall') { q.va = clamp(q.va + Math.sin(q.a) * 0.0065, -0.14, 0.14); q.a += q.va;
          S.tall.forEach(function (z) { if (z !== q && z.st === 'up' && !z.gone && (z.x - q.x) * q.d > 0 && Math.abs(Math.sin(q.a) * q.len) > Math.abs(z.x - q.x) && !z['by' + q.x]) { z['by' + q.x] = 1; if (z.k === 'masher') z.va = q.d * 0.042; else z.va += q.d * 0.1; snd.clack(); F.say(z.x, S.fy - 80, 'TOCK!', '#ffe27a', 24, 11); } });
          if (Math.abs(q.a) >= 1.53) { q.a = q.d * 1.571; q.st = 'flat'; q.va = 0; q.vh = -1.8; snd.clack(); B.shake(q.k === 'masher' ? 5 : 2); if (q.k === 'masher') { tone(90, 0.3, 'triangle', 0.2, 50); F.say(q.x + q.d * 60, S.fy - 26, 'WHUMP!', '#ffffff', 40, 18); } for (var k = 1; k < 7; k++) B.dust(q.x + q.d * q.len * k / 6, S.fy - 2, 2, 'rgba(255,240,220,.8)'); if (P.onGround && Math.abs(P.x - q.x) < 90) P.vy = -2.2, P.onGround = false; } }
      });
      /* the whisk throws him */
      if (S.wh && S.round < 2 && !P.dead && P.vy > 0.5 && Math.abs(P.x + 5 - S.wh.x) < 27 && P.y + P.h > S.fy - 24 && P.y + P.h < S.fy - 8 && !P.slam && !(P.x > S.n - 24 && P.y < LINE + 60 && S.n < REST - 4)) { P.vy = -11.4; P.onGround = false; P.cuttable = false; P.springy = true; S.whq = 12; S.bounced = (S.bounced || 0) + 1; tone(220, 0.35, 'triangle', 0.12, 880); F.say(S.wh.x, S.fy - 40, 'BOING!', '#ffb0b8', 30); }
      thing(M); if (S.fy < 192) B.pets().forEach(function (q) { if (q.x > X0 - 8 && q.x < X1 && q.y + 11 > S.fy && q.y < 192) q.y = S.fy - 12; });
      /* more and more in it */
      if (S.pour) { S.pt++; if (S.pt < 78 && S.pt % 2 === 0) S.bits.push({ x: X0 - 6 + Math.random() * 10, y: 96, vx: 1.4 + Math.random() * 6, vy: -3 - Math.random() * 2.4, k: bn[(S.pt / 2 | 0) % bn.length] }); if (S.pt % 5 === 0) { tone(200 + Math.random() * 500, 0.05, 'square', 0.03, 120); B.shake(1); }
        S.fy = S.from + (S.to - S.from) * clamp((S.pt - 24) / 66, 0, 1); if (S.pt > 60) S.tall.forEach(function (q) { if (q.st === 'flat') q.gone = 1; });
        if (S.pt === 100) { S.pour = 0; S.round++; S.miss = 0; go(S, 'rest'); S.t = e ? -160 : -60; if (S.round === 1) { put(M, 'spoon', X0 + 128).hop = -150; put(M, 'fork', X0 + 272).hop = -190; S.th = { x: X0 + 66, y: -40, vy: 0, vx: 0, hop: -170, vh: 0, up: 1, st: 'on', rot: 0, turn: 0, fresh: 1 }; F.soon(5, 6); } if (S.round === 2) { S.tall = S.tall.filter(function (q) { return !q.gone; }); [['spoon', 34], ['fork', 78], ['masher', 262], ['spoon', 304]].forEach(function (q, i) { put(M, q[0], X0 + q[1]).hop = -150 - i * 34; }); S.tall.forEach(function (q) { q.sale = q.k === 'masher'; }); S.th = { x: X0 + 192, y: -40, vy: 0, vx: 0, hop: -330, vh: 0, up: 1, st: 'on', rot: 0, turn: 0, fresh: 1 }; S.t = e ? -120 : -10; F.soon(19, 20, 22, 23); } if (S.round === 3) { go(S, 'shake'); S.t = -70; M.things.forEach(function (t) { t.st = 'gone'; }); M.held = []; M.piles.forEach(function (p) { p.n = 0; }); } } }
      S.bits.forEach(function (q) { q.vy += 0.24; q.x += q.vx; q.y += q.vy; if (q.x > X1 - 20) q.vx = -1; }); S.bits = S.bits.filter(function (q) { return q.y < S.fy - 4 || q.vy < 0; });
      if (S.fy < 192 && !P.dead && P.x > X0 - 8 && P.x < X1 - 2 && P.y + P.h > S.fy + 1 && P.y + P.h < 210) { P.y = S.fy - P.h; P.vy = Math.min(0, P.vy); }
      S.cs.forEach(function (q) { if (q.st !== 1 || q.c.got) return; q.vy = Math.min(5, q.vy + 0.26); q.c.y += q.vy; if (q.c.y > S.fy - 14) { q.c.y = S.fy - 14; q.vy = q.vy > 2 ? -q.vy * 0.4 : 0; } });
      cup(M, inn); if (P.y < TOP + 8 && P.x > S.n + 178) { P.x = S.n + 178; P.vx = Math.min(0, P.vx); if (!S.toast) { S.toast = 1; F.say(S.n + 208, TOP - 40, 'DING!', '#ffe27a', 50); tone(1760, 0.6, 'sine', 0.08); } } if (S.round >= 3) M.noKick = 1; if (S.st === 'done' && M.things.length) { M.things.forEach(function (t) { t.st = 'gone'; }); M.held = []; }
      if (S.ticks.length) { S.ticks.forEach(function (q) { q.t++; }); S.ticks = S.ticks.filter(function (q) { return q.t < 40; }); }
      /* whoever stays up there too long is asked to leave */
      if (P.y < TOP + 4 && P.x > S.n - 12 && S.st === 'rest' && !P.dead) { if (++S.up === 330) { S.toss = 90; F.say(S.n + 50, TOP - 46, 'OFF.', '#ffffff', 60, 18); snd.clonk(); B.shake(4); P.vy = -4; P.onGround = false; } } else S.up = 0; if (S.toss > 0) { S.toss--; if (P.x > S.n - 24 && P.y < TOP + 4) { P.vx = -4.4; if (P.onGround) P.vy = -2.5; } else S.toss = 0; }
      /* the golden candle rides along in the bowl */
      var gd = B.gold && !S.goldOff ? B.gold() : null; if (gd && !gd.got) { gd.x = S.n + 133; gd.y = TOP - 42 + Math.sin(S.f / 18) * 2; } else S.goldOff = 1;
      if (P.x > X1 + 60 && S.st === 'done' && !S.keys && P.onGround) { S.keys = 1; F.soon(17, 18); }
    },
    mid: function (M, g, ox) {
      var S = M.s, B = F.B, y = Math.round(S.fy), i;
      if (S.round >= 3 && posed(M)) { var kx = Math.round(B.P.x + 5 - ox), sd = kinSide(M); for (i = -76; i < 76; i += 4) { var gx = kx + sd * (S.flat ? 14 : 0) + i; if (gx < X0 - ox || gx + 4 > X1 - ox) continue; g.fillStyle = 'rgba(255,222,140,' + (0.62 * Math.pow(1 - Math.abs(i) / 78, 1.3)).toFixed(2) + ')'; g.fillRect(gx, LINE + 1, 4, y - LINE - 1); } }   /* a crack of warm light behind them */
      if (M.same && M.same.f > S.fy && M.same.x > X0 && M.same.x < X1) M.same.f = S.fy;
      /* the pile */
      if (S.fy < 192) { g.drawImage(pilePic(), 0, 0, X1 - X0, 200 - y, X0 - ox + (S.st === 'in' && S.t % 6 < 3 ? 1 : 0), y, X1 - X0, 200 - y); R(g, O, X0 - ox, y - 1, X1 - X0, 1); R(g, '#ffe4b0', X0 - ox, y, X1 - X0, 2); R(g, '#c88a58', X0 - ox, y + 2, X1 - X0, 3); R(g, '#5a2c38', X0 - ox, y + 5, X1 - X0, 1); for (i = 0; i < 24; i++) R(g, ['#f4ecdc', '#e8a838', '#d8504a', '#7aa4ec'][i % 4], X0 - ox + i * 16 + F.hash(i, 3) % 9, y + 1, 5, 2); }
      /* where the thingy goes: two holes, and the clean shape it left */
      if (S.th && (S.round === 1 && S.fy > 146 || S.round === 2 && S.fy > 136)) { var lit = S.th.st === 'in' ? 0 : 0.5 + 0.5 * Math.sin(S.f / 10); for (i = 0; i < 2; i++) { var hx = slot(S) - 21 + i * 28 - ox; R(g, O, hx - 1, y, 16, 41); R(g, '#1a0c20', hx, y, 14, 40); g.globalAlpha = lit; R(g, '#c79bff', hx - 1, y, 1, 41); R(g, '#c79bff', hx + 14, y, 1, 41); R(g, '#c79bff', hx - 1, y + 40, 16, 1); g.globalAlpha = 1; } if (S.th.st !== 'in') { g.globalAlpha = 0.4 + lit * 0.5; for (i = 0; i < 6; i++) { R(g, '#c79bff', slot(S) - 27 + i * 9 - ox, y - 11, 5, 1); } R(g, '#c79bff', slot(S) - 27 - ox, y - 11, 1, 10); R(g, '#c79bff', slot(S) + 26 - ox, y - 11, 1, 10); g.globalAlpha = 1; } }
      if (S.round === 2 && S.st !== 'done') { var om = ART.masher(); g.save(); g.beginPath(); g.rect(X0 - ox, 60, X1 - X0, y - 58); g.clip(); g.translate(X0 + 372 - ox, y + 96); g.rotate(-0.34 + Math.sin(S.f / 9) * (S.f % 150 < 40 ? 0.02 : 0)); g.drawImage(om, -23, -126); g.restore(); }   /* the one they had already */
      if (S.wh) { var wi = ART.whisk(S.round >= 2 || S.whq > 6 ? 14 : S.whq > 0 ? 6 : 0); g.drawImage(wi, Math.round(S.wh.x - ox - 22), y - wi.height + 2); }
      S.tall.forEach(function (q) { if (!q.gone) stand(g, q, S, ox); });
      if (S.th) thingDraw(g, S, ox);
      S.bits.forEach(function (q) { BITS[q.k](g, Math.round(q.x - ox), Math.round(q.y)); });
      if (S.flat) { M.same.hide = 1; } if (S.round < 3 && posed(M)) kinFlat(g, Math.round(B.P.x + 5 - ox), y, -(B.P.face || 1), S);
      /* the cats make room */
      if (S.round >= 3 && S.lie) B.pets().forEach(function (q) { var dx = q.x + 6 - B.P.x; if (Math.abs(dx - 8) < 62) q.x += dx > -30 ? 3 : -3; });
    },
    back: function (M, g, ox) {
      var S = M.s, x = X0 - ox, w = X1 - X0, i; if (x > F.B.W + 40 || x + w < -400) return;
      /* the far side of the drawer */
      R(g, K.e, x, LINE + 1, w, 76); R(g, K.d, x, LINE + 1, w, 5); R(g, K.f, x, LINE + 6, w, 2); for (i = 0; i < 5; i++) { R(g, '#5e3a22', x, LINE + 18 + i * 13, w, 1); } for (i = 0; i < 9; i++) { var kx = x + 20 + F.hash(i, 9) % (w - 40), ky = LINE + 14 + F.hash(i, 5) % 50; oval(g, '#48291c', kx, ky, 5, 2); oval(g, '#5e3a22', kx, ky, 2, 1); }
      F.text(g, 'KITCHEN, TOP LEFT', x + 118, LINE + 44, '#6e4628', 10, false);
      /* a door at the back */
      if (S.door >= 0) { var dy = 128, dx = X1 - ox; R(g, O, dx - 5, dy - 3, 6, 36); }
    },
    over: function (M, g, ox) {
      var S = M.s, B = F.B, P = B.P, x0 = X0 - ox, x1 = X1 - ox, i, blink = Math.floor(S.f / 9) % 2, nx = Math.round(S.n - ox);
      /* the line, and in red what is over it */
      if (S.round < 9 && S.st !== 'done') { for (i = x0; i < Math.min(x1, nx - 8); i += 10) { R(g, O, i, LINE - 1, 6, 3); R(g, '#ff4058', i, LINE, 6, 1); }
        g.save(); g.beginPath(); g.rect(x0 - 4, 0, Math.min(x1, nx + 4) - x0 + 4, LINE); g.clip(); g.globalAlpha = 0.72 + 0.28 * Math.sin(S.f / 7);
        S.tall.forEach(function (q) { if (!q.gone && q.st !== 'flat') stand(g, q, S, ox, 1); }); if (S.th && S.th.st === 'on') thingDraw(g, S, ox, 1);
        if (S.round >= 3 && !S.lie && !P.dead && P.x > X0 && P.x < S.n && P.y + P.h <= S.fy + 1) { var kx = Math.round(P.x + 5 - ox); R(g, '#ff2c48', kx - 6, P.y - 1, 12, 7); for (i = -5; i < 6; i += 2) R(g, '#ff2c48', kx + i, P.y - 3, 1, 2); }
        g.globalAlpha = 1; g.restore();
        over(M).concat(S.round >= 3 && !S.lie && S.st !== 'shut' && P.x > X0 && P.x < S.n - 4 ? [{ x: P.x + 5, y: P.y - 14 }] : []).forEach(function (o) { if (o.x > S.n || o.x < X0) return; var ax = Math.round((o.q ? o.q.x + Math.sin(o.q.a) * 40 : o.th ? S.th.x : o.x) - ox), ay = (o.y || LINE - 22 - (o.q ? o.q.len - 98 : 0)) - 12 + blink * 2; if (o.q) ay = S.fy - o.q.len * Math.cos(o.q.a) - 14 + blink * 2; if (ay < 4) ay = 4; R(g, O, ax - 4, ay - 8, 7, 14); R(g, '#ffffff', ax - 2, ay - 6, 3, 6); R(g, '#ffffff', ax - 2, ay + 2, 3, 2); }); }
      /* in the cupboard it's dark */
      if (nx < x1 - 20) { var a = clamp((X1 - S.n) / 160, 0, 1) * (S.dark || 0.55); var dk = S.n < X0 + 8 ? x0 : nx + 4; if (S.round < 3) { g.fillStyle = 'rgba(20,8,30,' + a + ')'; g.fillRect(dk, LINE, x1 - dk, 200 - LINE + 60); }
        else { var fy = Math.round(S.fy), mid = P.x + 5 - ox + (S.flat || S.st === 'done' ? (M.same.x - P.x - 5) / 2 : 0); a = Math.max(a, 0.6); g.fillStyle = 'rgba(16,6,26,' + a + ')'; g.fillRect(dk, fy + 4, x1 - dk, 260 - fy);
          for (i = dk; i < x1; i += 4) { var ds = Math.abs(i + 2 - mid) / 70; g.fillStyle = 'rgba(16,6,26,' + (a * clamp(ds - 0.35, posed(M) ? 0 : 0.2, 1)).toFixed(2) + ')'; g.fillRect(i, LINE, Math.min(4, x1 - i), fy + 4 - LINE); } } }
      /* the two of them, in the crack of light under it */
      if (S.round >= 3 && posed(M)) { var fl = Math.round(S.fy), sd = kinSide(M), kX = Math.round(P.x + 5 - ox); if (nx > x0) { g.fillStyle = 'rgba(16,6,26,.42)'; g.fillRect(x0, fl + 5, Math.min(x1, nx + 4) - x0, 200 - fl); }
        kinFlat(g, kX, fl, sd, S); if (S.flat) flatSame(g, M.same.x - ox, S.fy, S); }
      if (S.door > 0) { var d = S.door; g.fillStyle = 'rgba(255,236,170,' + 0.34 * d + ')'; g.beginPath(); g.moveTo(x1, 128); g.lineTo(x1, 160); g.lineTo(x1 - 230 * d, 176); g.lineTo(x1 - 230 * d, 118); g.fill(); R(g, '#fff6d0', x1 - 2, 160 - 32 * d, 34, 32 * d); B.glowDisc(x1, 146, 50 * d, 'rgba(255,240,180,.9)', 0.7); }
      face(g, S, nx);
      if (S.pour || S.st === 'shut' && S.t > 60) { var ba = S.pour ? clamp(S.pt / 20, 0, 1) * 1.9 : 0; if (S.pt < 96 || !S.pour) { g.save(); g.translate(X0 - 2 - ox, 84 + (S.pour ? Math.sin(S.pt) : 0)); g.rotate(ba); R(g, O, -16, -13, 32, 25); R(g, '#c8925a', -15, -12, 30, 23); R(g, '#e8bc84', -15, -12, 30, 4); R(g, '#9a683c', -15, 8, 30, 3); F.text(g, ['WORKS', 'MENUS', 'MISC.', ''][S.round], 0, 1, '#5a3420', 8, false); g.restore(); } }
      /* the way down has to be there on a phone, too */
      if (S.round >= 3 && S.st !== 'done' && inside(P)) { var bt = document.getElementById('slamBtn'); if (bt) bt.hidden = false; if (S.me && S.miss > 1 && !S.lie && S.f % 90 < 70) F.keyTag(g, Math.round(P.x + 5 - ox), 160, 'LIE FLAT', 'DOWN'); }
      /* what it was */
      S.ticks.forEach(function (q) { var z = q.t < 5 ? 14 : 11; F.text(g, '✓', Math.round(q.x - ox), Math.round(LINE + 14 - Math.min(8, q.t)), '#8fe85a', z); });
      if (S.word && S.wt < 80) { F.text(g, S.word.toUpperCase(), clamp(nx + 62, 60, B.W - 50), TOP - 16, '#ffffff', S.wt < 5 ? 12 + S.wt : 17); }
      if (S.flash > 0) { g.fillStyle = 'rgba(255,255,255,' + S.flash / 14 + ')'; g.fillRect(0, -B.VT, B.W, B.H + B.VT + 100); }
      if (S.big > 0) { F.text(g, 'CLICK.', B.W / 2, 186, '#fff6c0', S.big > 84 ? 60 - (90 - S.big) * 4 : 36); }
    },
    tile: function (M, t, tx, ty, sx, sy) {
      if (tx < 14 || tx > 41) return false; var g = F.B.ctx, wall = tx < 16 || tx > 39 && tx < 42, top = !F.B.solid(tx, ty - 1), l = !F.B.solid(tx - 1, ty), r = !F.B.solid(tx + 1, ty);
      R(g, wall ? K.b : K.d, sx, sy, T, T); if (wall) { R(g, K.a, sx, sy, tx % 2 ? 2 : 16, 16); R(g, K.b, sx + 2, sy, 14, 16); R(g, K.c, sx, sy + (tx * 5 + ty * 7) % 13, 16, 1); if (tx === 15 || tx === 41) { R(g, K.c, sx + 11, sy, 5, 16); R(g, K.d, sx + 15, sy, 1, 16); if (ty % 2) { R(g, K.e, sx + 8, sy + 3, 7, 9); R(g, K.c, sx + 9, sy + 4, 6, 7); } } }
      else { R(g, K.e, sx, sy + 5, T, 11); R(g, K.c, sx, sy, T, 5); R(g, K.f, sx, sy + 15, T, 1); if ((tx + ty) % 5 === 0) R(g, K.d, sx + 4, sy + 9, 9, 1); }
      if (top) { R(g, O, sx, sy - 1, T, 1); R(g, K.hi, sx, sy, T, 2); R(g, K.a, sx, sy + 2, T, 3); } if (l && !top) R(g, K.hi, sx, sy, 1, T); if (r) R(g, K.d, sx + 15, sy, 1, T); return true;
    },
    look: function (M) { var S = M.s; return { fort: { st: S.st, t: S.t, n: Math.round(S.n), round: S.round, fy: S.fy, miss: S.miss, clonks: S.clonks, lie: S.lie, tall: S.tall.map(function (q) { return [q.k, q.x, q.st, +q.a.toFixed(2), q.gone | 0]; }), th: S.th ? { x: S.th.x, up: S.th.up, st: S.th.st } : null, over: over(M).map(function (o) { return o.w; }), door: S.door } }; }
  });
  /* flat on his back, as long as he is, his head next to Same's */
  var posed = function (M) { var S = M.s, P = F.B.P; return !!(S.lie && P.onGround && Math.abs(P.vx) < 0.35 && !P.dead); };
  var kinSide = function (M) { return M.s.placed ? M.s.side : F.B.P.x - X0 > 44 ? -1 : 1; };
  var flatPic = function (e) { return pic('fkin' + e, 40, 12, function (g) { var H = '#2c1c22', Sk = '#e8a878', Sd = '#b87850', J = '#d8342c', W = '#f8f4ec';
    R(g, H, 0, 2, 6, 10); R(g, H, 2, 0, 10, 4); R(g, '#4a3038', 3, 0, 6, 1); R(g, Sk, 4, 3, 9, 8); R(g, Sd, 4, 10, 9, 1); R(g, H, 3, 2, 3, 3); R(g, H, 8, 2, 2, 2);
    for (var i = 0; i < 2; i++) { var x = 6 + i * 4; if (e === 1) R(g, O, x, 6, 2, 1); else { R(g, '#ffffff', x - (e === 2 ? 1 : 0), 4, e === 2 ? 3 : 2, 4); R(g, O, x + (e === 2 ? 0 : 1), 5, 1, 2); } } R(g, '#a03838', 8, 9, e === 2 ? 2 : 3, 1); if (e === 2) { R(g, '#ff9a80', 5, 8, 2, 2); R(g, '#ff9a80', 11, 8, 2, 2); }
    var b = e === 2 ? 1 : 0; R(g, J, 13, 3 - b, 13, 9 + b); R(g, '#ff6a58', 13, 3 - b, 13, 1); R(g, '#9a2030', 13, 11, 13, 1); R(g, W, 17, 3 - b, 3, 5); R(g, '#1c1a22', 23, 3 - b, 3, 9 + b); R(g, J, 14, 8, 8, 3); R(g, '#9a2030', 14, 7, 8, 1); R(g, Sk, 22, 8, 3, 3);
    R(g, W, 26, 3, 10, 9); R(g, '#c8c2d0', 26, 7, 10, 1); R(g, '#c8c2d0', 26, 11, 10, 1); R(g, Sk, 36, 1, 3, 5); R(g, Sk, 36, 7, 3, 5); R(g, Sd, 38, 1, 1, 5); R(g, Sd, 38, 7, 1, 5); }); };
  function kinFlat(g, x, y, side, S) { var near = S.st === 'in' && S.n < F.B.P.x + 46 && S.n > F.B.P.x - 30, im = flatPic(near ? 2 : S.f % 120 < 6 ? 1 : 0); g.save(); g.translate(x, y - im.height + 1); if (side > 0) g.scale(-1, 1); g.drawImage(im, -16, 0); g.restore(); }
  function stand(g, q, S, ox, r) { var im = ART[q.k](); if (r) im = red(q.k, im); var pv = q.k === 'masher' && q.st !== 'flat' ? clamp(q.a * 9, -1, 1) * 20 : 0; g.save(); g.translate(Math.round(q.x + pv - ox), Math.round(S.fy + q.hop + 1 - (q.st === 'flat' ? (q.k === 'masher' ? 6 : 4) : 0))); g.rotate(q.a); g.translate(-pv, 0); if (q.st === 'flat' && q.k === 'masher') { g.scale(0.62 * 1, 1); } g.drawImage(im, -Math.round(im.width / 2), -im.height); if (q.sale && !r && q.st !== 'flat') { g.rotate(-q.a * 0.6); line(g, O, 4, -66, 12, -60, 1); R(g, O, 7, -60, 30, 14); R(g, '#ffe27a', 8, -59, 28, 12); R(g, '#d8a030', 8, -49, 28, 2); F.text(g, 'SALE', 22, -53, '#96283a', 10, false); } g.restore(); }
  /* the thingy: a kick pushes it, a slam turns it over */
  function shove(M, d, far) { var S = M.s, H = S.th, B = F.B; H.vx = d * (far ? 3.4 : 3.8); H.vh = -1.4; H.hop = Math.min(H.hop, -0.5); snd.clack(); F.say(H.x - d * 20, S.fy - 58, 'SHUNT!', '#e4ccff', 24, 11); B.dust(H.x - d * 24, S.fy - 3, 6, 'rgba(255,240,220,.9)'); B.haptic(8); }
  function thing(M) { var S = M.s, H = S.th, B = F.B, P = B.P; if (!H || H.st === 'in') return;
    var air = H.hop < 0; H.vh += 0.3; H.hop += H.vh; if (H.hop >= 0) { if (air && H.vh > 1.5) { B.shake(H.fresh ? 6 : 3); snd.clack(); tone(110, 0.2, 'triangle', 0.16, 60); B.dust(H.x - 16, S.fy, 5, 'rgba(255,240,220,.9)'); B.dust(H.x + 16, S.fy, 5, 'rgba(255,240,220,.9)'); if (H.fresh) F.say(H.x, S.fy - 70, 'THUMP!', '#ffffff', 40, 18); H.fresh = 0; } H.hop = 0; H.vh = 0; }
    if (H.turn > 0) { H.rot += 3.1416 / 30; if (++H.turn > 30) { H.turn = 0; H.up ^= 1; H.rot = 0; } }
    S.tall.forEach(function (q) { if (q.st === 'up' && !q.gone && q.hop === 0 && Math.abs(H.vx) > 0.8 && Math.abs(q.x - H.x - H.vx) < 30 && (q.x - H.x) * H.vx > 0) { hit(M, q, H.vx > 0 ? 1 : -1, 30); H.vx *= 0.4; } });
    H.x += H.vx; H.vx *= H.hop < 0 ? 0.97 : 0.88; if (Math.abs(H.vx) < 0.1) H.vx = 0; if (H.x < X0 + 28) { H.x = X0 + 28; H.vx = Math.abs(H.vx) * 0.5; } if (H.x > X1 - 74) { H.x = X1 - 74; H.vx = -Math.abs(H.vx) * 0.5; }
    if (H.hop >= 0 && !H.turn && Math.abs(H.x - slot(S)) < 27 && Math.abs(H.vx) < 2.3) { H.vx = (slot(S) - H.x) * 0.16; if (Math.abs(slot(S) - H.x) > 3 && S.f % 6 === 0) snd.creak(1); }
    if (!H.up && !H.turn && H.hop >= 0 && Math.abs(H.x - slot(S)) < (B.easy ? 16 : 11) && Math.abs(H.vx) < 3) { H.st = 'in'; H.x = slot(S); H.sink = 0; tone(700, 0.25, 'triangle', 0.12, 140); B.freeze(4); }
  }
  function sinkTick(M) { var S = M.s, H = S.th; H.sink = Math.min(1, H.sink + 0.14); if (H.sink < 1) return; F.B.shake(5); tone(160, 0.25, 'square', 0.1, 70); tone(880, 0.3, 'sine', 0.08, 1320); F.say(slot(S), S.fy - 26, 'POK!', '#ffe27a', 60, 22); for (var i = 0; i < 6; i++) F.B.dust(slot(S) - 25 + i * 10, S.fy - 4, 3, 'rgba(228,204,255,.9)'); }
  function thingDraw(g, S, ox, r) { var H = S.th, im = ART.thingy(), y; if (H.st === 'in' && (S.round > 2 || S.fy < (S.round === 2 ? 137 : 147))) return; if (r) im = red('th', im); if (H.st === 'in') { y = S.fy - 26 + H.sink * 40; } else y = S.fy - 25 + H.hop; g.save(); g.translate(Math.round(H.x - ox), Math.round(y)); g.rotate((H.up ? 0 : 3.1416) + (H.turn ? H.rot : 0) + (H.st === 'in' ? 0 : H.vx * 0.04)); g.drawImage(im, -27, -26); g.restore(); }
  /* the cupboard: waits, holds its breath, comes, and what it does then */
  function cup(M, inn) {
    var S = M.s, B = F.B, P = B.P, e = B.easy, r = S.round, o, i;
    /* him and the lip */
    if (!P.dead && P.x + P.w > S.n - 3 && P.x < S.n + 8 && P.y + P.h > TOP && P.y + P.h <= TOP + 16 && P.vy > -4 && B.input.right && S.st !== 'done') { P.y = TOP - P.h; P.x = Math.max(P.x, S.n - 3); P.vy = 0; }
    if (!P.dead && P.x + P.w > S.n - 4 && P.y + P.h > TOP + 16 && P.x < X1 + 400 && S.st !== 'done') {
      if (P.y < LINE && !(S.lie && P.y > 100)) { if (P.x + 5 < S.n + 12 && P.x > X0 - 4) { if (r >= 3 && S.st === 'in') { clonk(M, 'You.'); P.vx = -3.4; P.vy = -2.4; P.onGround = false; P.x = S.n - 6 - P.w; if (!S.me) { S.me = 1; F.soon(12); } else F.soon(13); return; } if (S.st === 'in' && r < 3 && !S.quick) B.hurt({ x: S.n + 8, y: P.y }); P.x = S.n - 5 - P.w; P.vx = -2.4; } else if (P.x > S.n) { P.y = LINE; P.vy = Math.max(0.5, P.vy); } } }
    if (S.st === 'done' && P.x + P.w > S.n && P.y < LINE && P.y > TOP + 8 && P.x < S.n + 560) { P.y = LINE; P.vy = Math.max(0.5, P.vy); }
    if (S.st === 'rest') { S.n += (REST - S.n) * 0.2; S.look = null; if (S.t > (e ? 560 : r === 2 && S.miss ? 330 : r === 3 && S.miss ? 110 : [430, 400, 190, 200][r]) && inn && !S.pour) go(S, 'shake'); else if (inn && !S.pour && S.t > 0 && r < 3 && !over(M).length) { S.look = { x: X0 + 60, y: 170 }; if (++S.calm > 14) { go(S, 'shake'); S.quick = 1; spill(M); } } else S.calm = 0; if (!inn) S.t = Math.min(S.t, 60); }
    else if (S.st === 'shake') { if (S.t < 0) return; S.n = REST + Math.min(14, S.t / 3); if (S.t % 9 === 0) { snd.creak(1 + S.t / 40); B.dust(S.n + Math.random() * 40, LINE, 2, 'rgba(255,240,220,.7)'); } if (S.t > (S.quick ? 16 : 54)) { go(S, 'in'); S.v = 0; S.pass = []; } }
    else if (S.st === 'in') {
      S.v = S.quick ? Math.min(S.v + 0.24, e ? 3.6 : 5.4) : Math.min(S.v + 0.08, r >= 3 && S.lie && S.n > P.x + 96 ? 4 : (e ? 1.9 : [2.3, 2.7, 3.2, 2.2][r])); if (r >= 3 && S.lie && S.n < P.x + 90) S.v = Math.min(S.v, 1.7); S.n -= S.v; if (S.t % 4 === 0) { tone(64 + (REST - S.n) * 0.16 + (S.t % 8) * 3, 0.07, 'sawtooth', 0.035, 60); B.shake(1); }
      o = over(M)[0]; S.look = o ? { x: o.x, y: LINE } : null;
      /* one after the other they go in under it */
      S.tall.forEach(function (q) { var mx = q.x + (q.st === 'flat' ? q.d * q.len / 2 : 0); if (!q.gone && q.st === 'flat' && S.n < mx && S.pass.indexOf(q) < 0) { S.pass.push(q); S.ticks.push({ x: mx, t: 0 }); tone(520 * Math.pow(1.122, S.pass.length), 0.12, 'triangle', 0.1); } });
      if (S.th && S.th.st === 'in' && S.n < slot(S) && S.pass.indexOf(S.th) < 0) { S.pass.push(S.th); S.ticks.push({ x: slot(S), t: 0 }); tone(780, 0.16, 'triangle', 0.1); }
      if (o && S.n < o.x + 5 && o.x > X0) { clonk(M, o.w); if (o.q) o.q.va = -0.05; if (o.th) { o.th.vx = -4.6; o.th.vh = -2; o.th.hop = -1; if (S.miss === 2) F.soon(8); } if (o.t) { F.back(M, o.t); } return; }
      if (r >= 3 && S.lie && !S.under && S.n < P.x - 2) { S.under = 1; }
      if (r >= 3 && S.lie && !S.placed && S.n < P.x + 190) { S.side = kinSide(M); S.placed = 1; M.same.stay = 1; M.same.shx = 0; } if (S.placed && !S.lie) { S.placed = 0; M.same.stay = 0; M.same.q = []; }
      if (S.placed) { var q = M.same, qx = P.x + 5 + S.side * 28; q.x += clamp(qx - q.x, -3, 3); q.f = S.fy; q.face = 1; q.g = 1; }
      if (S.under && !S.flat) { P.vx = 0; q = M.same; if (S.n < q.x + 14) { go(S, 'same'); snd.clonk(); B.shake(3); F.say(q.x - 16, LINE - 26, 'Clonk.', '#f4ecdc', 50, 12); F.soon(14); } }
      if (S.n <= SHUT) { S.n = SHUT; if (r >= 3 && !S.under || !inn) { go(S, 'out'); return; } shut(M); }
    }
    else if (S.st === 'same') { P.vx = 0; S.n = M.same.x + 14 + (S.t < 40 ? Math.sin(S.t) : 0); if (S.t % 7 === 0) snd.creak(1); if (S.t === 98) { S.flat = 1; S.ft = 0; tone(700, 0.5, 'sine', 0.05, 160); F.soon(15); } if (S.t > 150) { go(S, 'in'); S.v = 0.4; } }
    else if (S.st === 'clonk') { if (S.t < 24) S.n += S.t < 6 ? 2 : 0; else go(S, 'out'); }
    else if (S.st === 'out') { S.look = null; if (S.placed) { S.placed = 0; M.same.stay = 0; M.same.q = []; } S.n = Math.min(REST, S.n + 5.5); if (S.n >= REST) { go(S, 'rest'); } }
    else if (S.st === 'shut') {   /* shut! for a moment */
      S.dark = Math.min(0.86, 0.55 + S.t / 60); if (S.t === 34) { S.door = 0.25; tone(300, 0.5, 'triangle', 0.05, 420); }
      if (S.t === 62) { S.wide = 1; F.soon([4, 9, 21][r]); M.fam.forEach(function (q) { if (q.who === 'dad' && !q.end) q.vy = 2; }); if (r === 1) F.soon(10); S.dad = 1; } if (S.t > 84) { S.n = Math.min(REST, S.n + 9); S.door = 0; if (S.n >= REST) { S.wide = 0; S.dark = 0; go(S, 'rest'); S.t = -999; pour(M, [152, 140, LAST][r]); S.sad = 200; } } }
    else if (S.st === 'done') { S.n = SHUT; S.dark = 0.8; if (S.t < 214 && M.same.x < X1) M.same.f = S.fy; if (S.t === 70) { F.soon(16); [392, 330, 262].forEach(function (f, k) { tone(f, 1.1, 'triangle', 0.09, f * 0.7); }); }
      if (S.t > 70 && S.t < 150) { S.fy = LAST + (160 - LAST) * clamp((S.t - 70) / 60, 0, 1); if (S.t % 8 === 0) { tone(1200 + Math.random() * 600, 0.03, 'square', 0.02); B.dust(X0 + Math.random() * 380, S.fy, 2, 'rgba(255,240,220,.6)'); } } if (S.t === 134) { S.under = 0; S.flat = 0; M.same.hide = 0; M.same.stay = 0; M.same.q = []; }
      if (S.t === 150) { for (i = 7; i < 10; i++) for (var cc = 40; cc < 42; cc++) B.L.g[(i + (B.L.up | 0)) * B.L.w + cc] = 0; B.SFX.win && tone(523, 0.3, 'triangle', 0.1); tone(784, 0.6, 'triangle', 0.09); } if (S.t > 150) S.door = Math.min(1, S.door + 0.02); if (S.t > 150) M.fam.forEach(function (q) { q.off = q.end ? 0 : 1; }); }
  }
  function shut(M) { var S = M.s, B = F.B; if (S.round >= 3) { go(S, 'done'); S.big = 90; S.flash = 10; B.freeze(14); B.shake(9); B.haptic(60); tone(60, 0.7, 'triangle', 0.3, 30); tone(1500, 0.05, 'square', 0.12, 700); tone(2300, 0.09, 'square', 0.06, 1800); return; } go(S, 'shut'); B.shake(4); tone(90, 0.3, 'triangle', 0.2, 50); F.say(X0 + 60, 150, 'SHUT!', '#8fe85a', 40, 22); }
  /* Same, as flat as he can: he lets the air out */
  function flatSame(g, x, y, S) { x = Math.round(x); var hh = Math.max(9, 18 - S.ft * 0.8), t = Math.round(y - hh); for (var i = -1; i < 2; i++) { oval(g, O, x + i * 9, y - 2, 5, 3); oval(g, '#5a5a70', x + i * 9, y - 2, 3, 1.5); } R(g, O, x - 14, t, 28, hh - 2); R(g, '#e8eef4', x - 13, t + 1, 26, hh - 4); R(g, '#f08a3a', x - 13, y - 5, 26, 2); for (i = 0; i < 2; i++) { R(g, O, x - 9 + i * 10, t + 1, 8, 5); R(g, '#fff6c0', x - 8 + i * 10, t + 2, 6, 3); R(g, O, x - 6 + i * 10, t + 2, 2, 3); } line(g, O, x - 12, t, x - 20, t + 1, 1); disc(g, '#8fe8ff', x - 21, t + 2, 1.8); }

  var talk = F.AT(CUES, [
    ['DRAWER', 'Mmmf.', 1],
    ['MOM', 'Oh, we\'ve got THAT at home.', 1.7],
    ['DRAWER', 'Masher.', 1],
    ['DAD', 'By the HANDLE, buddy! Jump, and kick it up HIGH!', 2.2],
    ['DAD', 'Wait, WAIT! These still WORK!', 1.6],
    ['KINAN', 'What IS this one?', 1.2],
    ['MOM', 'Nobody knows. It came with the house.', 1.9],
    ['DRAWER', 'Thingy.', 1],
    ['ANNIE', 'It fits! Just not THAT way up! SLAM beside it!', 2.2],
    ['DAD', 'And all the MENUS!', 1.2],
    ['MOM', 'ROBIN.', 0.9],
    ['DRAWER', 'You.', 1],
    ['KINAN', 'ME?!', 0.9],
    ['MOM', 'Everything\'s in, sweetheart. So what\'s still sticking up?', 2.6],
    ['KINAN', 'What NOW?', 1],
    ['SAME', 'SAME.', 1],
    ['DRAWER', 'Ahhhhh.', 1.8],
    ['DAD', 'Has anybody seen the car keys?', 1.6],
    ['DRAWER', 'No.', 1],
    ['MOM', 'We have TWO mashers?!', 1.4],
    ['DAD', 'They were on SALE!', 1.2],
    ['DAD', 'There. That\'s everything.', 1.6],
    ['KINAN', 'And ANOTHER thingy?!', 1.3],
    ['DAD', 'That one was FREE.', 1.3]
  ]);
  KinanLevels.register({
    id: 'lab-w19-fort', world: 0, name: 'THE DRAWER THAT WON\'T CLOSE', theme: 500, up: 24, song: 'space',
    spawn: { col: 4, row: 6 },
    areas: [{
      id: 'moon', name: 'THE DRAWER THAT WON\'T CLOSE', cols: W, heights: h,
      solid: [[0, 7, 15, 11], [40, 7, 41, 11], [42, 10, 73, 11]],
      s2checkpoints: [[11, 6]],
      candles: [[8, 5], [9, 4], [10, 4], [13, 5], [16, 5], [17, 7], [18, 9], [22, 6], [25, 6], [28, 6], [45, 9], [47, 9], [49, 9]], tiles: {}, goldenCandle: { col: 60, row: -20 },
      moon: {
        cues: CUES, len: 74, cap: 2, sameRow: 7, far: [0.2, 0.24], hue: 'gold',
        piles: [[20, 11, 'cushion', 1, 1], [34, 11, 'cushion', 1, 4]],
        fam: [['mom', 7, 6], ['chenoa', 9, 6], ['annie', 11, 6], ['shad', 5, 6], ['dad', 14, 6], ['mom', 49, 9], ['chenoa', 51, 9], ['annie', 59, 9], ['shad', 61, 9], ['dad', 53, 9]],
        signs: [[2, 6, 'KITCHEN|DRAWERS']],
        hints: []
      },
      talk: talk,
      goal: { col: 56, row: 9 }
    }]
  });
})();
