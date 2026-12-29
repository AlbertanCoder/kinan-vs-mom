/* ============================================================================
   WORLD 19, THE LOST AND FOUND, LEVEL 4: THE TEN MILLIMETRE MINE
   He kicks a socket into a hole and it is an axle. The wheel that he kicks onto it next turns, and takes him round on its rim: over the top, down the other
   side, upside down underneath, wherever it goes. JUMP lets go, with the speed of the wheel (the dots show where to). DOWN drops him through the spokes.
     A  a bike wheel over a dip             step on, ride over
     B  the same wheel high up              he jumps up under it and hangs on: it's a lift
     C  a jar lid                           small, fast, and at the top it throws him off. JUMP before the top: up
     D  a jar lid and a far wheel           this time the throw at the top is the right one: far
     E  big, small, big                     wheels that touch turn each other the other way, and hand him on: over, under, over.
                                            Same has been showing it in the background. The wrong order can be kicked down again
     F  the old clockwork                   one wheel is missing. His last kick wakes all of it, and he rides through it. In the middle of it another one is
                                            gone for good (a tag hangs there: LOST): he goes round and round on the biggest wheel till he JUMPS across by the dots
     G  the kettle lid                      and up
   The golden candle: on the hub of the biggest wheel. DOWN at the top of it, through the spokes (from the second time round it says so).
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, W = 320, CUES = 252, R = F.R, disc = F.disc, line = F.line, O = F.O, PI = Math.PI, TAU = PI * 2, BODY = 8;
  var solid = [[0, 5, 14, 14], [15, 8, 15, 14], [16, 10, 17, 14], [15, 12, 22, 14], [23, 5, 42, 14], [43, -3, 60, 14], [61, -11, 76, 14], [93, -11, 125, -2], [118, -14, 120, -14], [129, -46, 155, -18], [143, -12, 153, -4], [184, -17, 191, -14], [223, -29, 247, -22], [248, -42, 300, -22]];
  var h = [], c, C = []; for (c = 0; c < W; c++) h.push(null);
  var arc = function (x, y, r, a, b, n) { for (var i = 0; i < n; i++) { var t = (a + (b - a) * i / Math.max(1, n - 1)) * PI / 180; C.push([x + Math.sin(t) * r, y - Math.cos(t) * r]); } };

  /* ---- THE WHEELS. R: the radius; v: how fast the rim runs ---- */
  var KIND = { bike: { R: 52, v: 1.65, name: 'BIKE WHEEL' }, jar: { R: 22, v: 1.25, thr: 10, name: 'JAR LID' }, pot: { R: 34, v: 2.4, name: 'POT LID' }, gear: { v: 2.4 }, kettle: { R: 26, v: 2.2, thr: 12, name: 'KETTLE LID' } };
  var mark = function (g, c0, a, r0, r1, t) { line(g, c0, Math.sin(a) * r0, -Math.cos(a) * r0, Math.sin(a) * r1, -Math.cos(a) * r1, t); };
  /* a wheel's picture, painted once, hub in the middle */
  function wheelPic(k, r, on) {
    var n = r * 2 + 14; return F.pic('w4' + k + r + (on ? 'L' : ''), n, n, function (g) {
      g.translate(n / 2, n / 2); var i, a, hole = function (rr) { g.globalCompositeOperation = 'destination-out'; disc(g, '#000', 0, 0, rr); g.globalCompositeOperation = 'source-over'; };
      if (k === 'bike') {
        disc(g, '#2c2838', 0, 0, r); disc(g, '#5a5470', -1, -1, r - 1); disc(g, '#2c2838', 0, 0, r - 2); disc(g, '#b8343c', 0, 0, r - 5); disc(g, '#f0685c', -1, -1, r - 6); hole(r - 9);
        for (i = 0; i < 16; i++) { a = i / 16 * TAU; mark(g, i % 2 ? '#8a86a0' : '#d8d6e4', a, 5, r - 8, 1); }
        for (i = 0; i < 3; i++) { a = i / 3 * TAU + 0.2; g.save(); g.rotate(a); R(g, O, -8, -r * 0.62 - 1, 16, 9); R(g, ['#ffb020', '#ffffff', '#ffb020'][i], -7, -r * 0.62, 14, 7); R(g, ['#ffe08a', '#c4e8ff', '#ffe08a'][i], -7, -r * 0.62, 14, 2); g.restore(); }
        for (i = 0; i < 24; i++) { a = i / 24 * TAU; R(g, '#8a84a4', Math.sin(a) * (r - 1) - 1, -Math.cos(a) * (r - 1) - 1, 2, 2); }
      } else if (k === 'jar') {
        disc(g, '#a87420', 0, 0, r); disc(g, '#f6cc5a', -1, -1, r - 1); disc(g, '#c8902c', 0, 0, r - 3); g.save(); g.beginPath(); g.arc(0, 0, r - 4, 0, TAU); g.clip();
        for (var y = -4; y < 4; y++) for (var x = -4; x < 4; x++) R(g, (x + y) % 2 ? '#e84a54' : '#fff2e4', x * 6, y * 6, 6, 6); R(g, 'rgba(255,255,255,.28)', -r, -r, r * 2, 9); g.restore();
        for (i = 0; i < 12; i++) { a = i / 12 * TAU; R(g, '#8a5c14', Math.sin(a) * (r - 1) - 1, -Math.cos(a) * (r - 1) - 1, 2, 2); }
      } else if (k === 'pot') {
        disc(g, '#28508e', 0, 0, r); disc(g, '#6fa6ec', -1, -1, r - 1); disc(g, '#3f78c8', 0, 0, r - 4); disc(g, '#e8f2ff', 0, 0, r - 12); disc(g, '#3f78c8', 0, 0, r - 14);
        for (i = 0; i < 6; i++) { a = i / 6 * TAU; disc(g, i ? '#ffffff' : '#ffd84a', Math.sin(a) * (r - 8), -Math.cos(a) * (r - 8), 3); }
        for (i = 0; i < 5; i++) { a = i / 5 * TAU; disc(g, '#ffffff', Math.sin(a) * 11, -Math.cos(a) * 11, 3.4); }
      } else if (k === 'kettle') {
        disc(g, '#7a2a3a', 0, 0, r); disc(g, '#ff8a6a', -1, -1, r - 1); disc(g, '#d8504a', 0, 0, r - 3);
        for (i = 0; i < 4; i++) { a = i / 4 * TAU; g.save(); g.rotate(a); F.poly(g, i ? '#fff0c8' : '#ffd84a', [[0, -r + 5], [7, -7], [-7, -7]]); g.restore(); } disc(g, '#7a2a3a', 0, 0, 8); disc(g, '#ffd0a0', -1, -1, 6);
      } else {
        /* an old brass wheel out of the clockwork: teeth, spokes, one spoke painted red so that the turning shows */
        var P = on ? ['#5a3210', '#a86a24', '#dc9c3c', '#ffd880'] : ['#2c2030', '#4c3a4c', '#6a5464', '#8c7484'], nt = Math.round(r * TAU / 11);
        for (i = 0; i < nt; i++) { a = i / nt * TAU; g.save(); g.rotate(a); R(g, P[1], -2, -r - 3, 5, 6); R(g, P[3], -2, -r - 3, 2, 4); g.restore(); }
        disc(g, P[1], 0, 0, r); disc(g, P[3], -1, -1, r - 1); disc(g, P[2], 0, 0, r - 2); disc(g, P[0], 0, 0, r - 8); hole(r - 9);
        var s = r > 70 ? 10 : r > 42 ? 6 : 4; for (i = 0; i < s; i++) { g.save(); g.rotate(i / s * TAU); var w = r > 70 ? 6 : 5; R(g, P[0], -w / 2 - 1, -r + 7, w + 2, r - 9); R(g, i ? P[2] : (on ? '#ff5a5a' : '#8a4a5a'), -w / 2, -r + 7, w, r - 9); R(g, i ? P[3] : (on ? '#ffb0a0' : '#a8687a'), -w / 2, -r + 7, 1, r - 9); g.restore(); }
        for (i = 0; i < s; i++) { a = (i + 0.5) / s * TAU; if (r > 70) disc(g, on ? '#fff6c0' : '#5a4a5c', Math.sin(a) * (r - 5), -Math.cos(a) * (r - 5), 2.6); else R(g, P[0], Math.sin(a) * (r - 5) - 1, -Math.cos(a) * (r - 5) - 1, 3, 3); }
      }
    });
  }
  /* the same three, small: what he carries on his head. Few lines, thick ones */
  var small = function (k) { return F.pic('w4s' + k, 32, 32, function (g) { g.translate(16, 16); var i, a;
    if (k === 'bike') { disc(g, '#3a3450', 0, 0, 15); disc(g, '#6e6888', -1, -1, 13); disc(g, '#b8343c', 0, 0, 12); disc(g, '#ff7a68', -1, -1, 11); g.globalCompositeOperation = 'destination-out'; disc(g, '#000', 0, 0, 9); g.globalCompositeOperation = 'source-over'; for (i = 0; i < 6; i++) { a = i / 6 * TAU; mark(g, '#eceaf6', a, 3, 9, 1); } disc(g, '#ffb020', 0, -11, 2); }
    else if (k === 'jar') { disc(g, '#a87420', 0, 0, 15); disc(g, '#f6cc5a', -1, -1, 14); g.save(); g.beginPath(); g.arc(0, 0, 11, 0, TAU); g.clip(); for (i = 0; i < 16; i++) R(g, (i + (i >> 2)) % 2 ? '#e84a54' : '#fff2e4', -12 + (i % 4) * 6, -12 + (i >> 2) * 6, 6, 6); g.restore(); }
    else { disc(g, '#28508e', 0, 0, 15); disc(g, '#6fa6ec', -1, -1, 14); disc(g, '#3f78c8', 0, 0, 12); disc(g, '#e8f2ff', 0, 0, 8); disc(g, '#3f78c8', 0, 0, 6); }
  }); };
  /* a ten millimetre socket, seen from the front */
  var sockPic = function (s) { return F.pic('sock' + s, 16, 16, function (g) { disc(g, '#6a6c88', 8, 8, 7); disc(g, '#e8ecf8', 7, 7, 6); disc(g, '#a8acc8', 8, 8, 5.4); F.poly(g, '#221c34', [[4, 8], [6, 4], [10, 4], [12, 8], [10, 12], [6, 12]]); R(g, '#ffffff', 4, 3, 3, 1); R(g, '#ffffff', 3, 4, 1, 2); }); };
  var cross = function (g, x, y) { line(g, O, x - 4, y - 3, x + 4, y + 5, 2); line(g, O, x + 4, y - 3, x - 4, y + 5, 2); line(g, '#ff9ab0', x - 4, y - 4, x + 4, y + 4, 2); line(g, '#ff9ab0', x + 4, y - 4, x - 4, y + 4, 2); };
  F.kind('socket', { w: 16, h: 16, range: 330, draw: function (g, t, x, y) { if (t.ghost) cross(g, x, y); else g.drawImage(sockPic(0), x - 9, y - 9); } });
  ['bike', 'jar', 'pot'].forEach(function (k) {
    F.kind(k, { w: 16, h: 16, range: 330, draw: function (g, t, x, y) {
      var r = KIND[k].R, z = 1, m = wheelPic(k, r), n = m.width; if (t.ghost) { cross(g, x, y); return; }
      if (t.st) z = Math.min(1, (t.st === 'fly' ? 14 + t.t * 5 : t.st === 'back' ? Math.max(14, r - t.t * 2) : 14) / r); else y += 8 - r;
      if (t.st && z * r < 20) { m = small(k); n = m.width; z = z * r / 15; } g.save(); g.translate(x, y); if (t.st === 'fly') g.rotate(t.a * (t.vx < 0 ? -1 : 1)); g.scale(z, z); g.drawImage(m, -n / 2, -n / 2); g.restore(); g.drawImage(sockPic(0), 5, 5, 8, 8, x - 3, y - 3, 6, 6);
    } });
  });

  /* ---- THE CLOCKWORK: every wheel stands where it touches the one before. [radius, angle from the one before, how it's joined] ---- */
  var CW = [], put = function (r, x, y, o) { CW.push(Object.assign({ R: r, x: x, y: y }, o || {})); }, next = function (r, deg, o) { var q = CW[CW.length - 1], d = q.R + r, a = deg * PI / 180; put(r, q.x + Math.cos(a) * d, q.y - Math.sin(a) * d, o); };
  put(34, 2508, -201, { gap: 1 }); next(40, -8); next(84, 25, { gold: 1 }); next(30, 10, { lost: 1 }); next(52, 10, { belt: 2 }); put(52, 3134, -281, { belt: 4 }); next(28, 12); put(46, 3352, -362, { belt: 6, same: -1 }); put(26, 3460, -340, { kettle: 1, belt: 7 });
  var HOLES = [[304, 71], [624, -44], [904, -94], [1176, -222, 'jar'], [1424, -185, 1], [2076, -185, 1], [2150, -185, 1], [2224, -185, 1]];
  arc(304, 71, 72, -60, 60, 5);  arc(624, -44, 72, -90, 45, 6); arc(624, -44, 72, 180, 180, 1); [[-24, -50], [-8, -88], [18, -112], [48, -122]].forEach(function (q) { C.push([904 + q[0], -94 + q[1]]); }); [[60, -50], [100, -48], [140, -34]].forEach(function (q) { C.push([1176 + q[0], -222 + q[1]]); }); arc(1424, -185, 72, -30, 60, 4);
  arc(2076, -185, 72, -40, 25, 3); arc(2150, -185, 42, 140, 220, 3); arc(2224, -185, 70, -40, 30, 3); arc(CW[1].x, CW[1].y, 60, 130, 230, 4); arc(CW[2].x, CW[2].y, 106, -65, 65, 8); [[1.02, -30], [1.3, -46], [1.62, -50], [1.95, -40]].forEach(function (q) { C.push([CW[2].x + 70 * q[0], CW[2].y - 40 + q[1]]); }); arc(CW[4].x, CW[4].y, 73, -40, 50, 4); arc(CW[5].x, CW[5].y, 73, -40, 25, 3); arc(CW[6].x, CW[6].y, 48, 130, 200, 3); arc(CW[7].x, CW[7].y, 66, -50, 40, 4);
  [[-20, -110], [6, -160], [34, -194], [66, -206], [98, -196]].forEach(function (q) { C.push([3460 + q[0], -340 + q[1]]); });

  var talk = F.AT(CUES, [
    ['DAD', 'They\'re all here.', 1.6],
    ['KINAN', 'What ARE they?', 1.1],
    ['DAD', 'Ten millimetre sockets.', 1.4],
    ['DAD', 'You put it down for ONE second.', 1.7],
    ['DAD', 'That\'s the \'04 Dodge.', 1.3],
    ['KINAN', 'Dad, are you crying?', 1.3],
    ['DAD', 'It\'s the dust.', 1.2],
    ['KINAN', 'There\'s no dust.', 1.2],
    ['DAD', 'Then it\'s a very good mine.', 1.7],
    ['DAD', 'Big ones are slow, small ones are fast. Same as hockey.', 2.6],
    ['KINAN', 'Dad, you\'re clinking.', 1.4],
    ['DAD', 'No, I\'m not.', 2.4],
    ['DAD', 'Two big ones won\'t fit. Look how Same does it!', 2.2],
    ['KINAN', 'It all just needed ONE wheel?', 1.6],
    ['DAD', 'It\'s the one you always need, and it\'s the one that\'s always gone.', 2.8],
    ['DAD', 'And that\'s your grandpa\'s tractor. We looked for that one until it got dark.', 2.8]
  ]);

  talk[11][4] = 'hold';

  /* ---- HOW THEY TURN ---- */
  var touch = function (a, b) { var d = Math.hypot(a.x - b.x, a.y - b.y); return Math.abs(d - a.R - b.R) < 7; };
  function mount(M, i, k, dir) {
    var S = M.s, q = S.holes[i], K = KIND[k], w = { x: q.x, y: q.y, R: K.R, k: k, v: 0, dir: 0, rot: 0, pop: 12, own: dir, n: ++S.n, hole: i, thr: K.thr, wait: 6 }; q.w = w; S.W.push(w); drive(S); return w;
  }
  /* who turns whom: the first one that sits on a socket of its own leads, and it goes on from wheel to wheel, always the other way */
  function drive(S) {
    var L = S.W.slice().sort(function (a, b) { return a.n - b.n; }); L.forEach(function (w) { w.go = 0; w.nb = L.filter(function (z) { return z !== w && touch(w, z); }); });
    L.forEach(function (w) { if (w.go || !w.own) return; var v = w.gear ? 2.4 : KIND[w.k].v; if (w.nb.length) v = Math.max(v, 1.9); w.go = w.own; w.tv = v; w.dep = 0; var Q = [w]; while (Q.length) { var a = Q.shift(); a.nb.forEach(function (z) { if (z.go) return; z.go = -a.go; z.tv = a.tv; z.dep = a.dep + 1; if (!z.v) z.wait = 8 + z.dep * 9; Q.push(z); }); S.W.forEach(function (z) { if (z.belt === a && !z.go) { z.go = a.go * (z.same || 1); z.tv = a.tv; z.dep = a.dep + 1; if (!z.v) z.wait = 8 + z.dep * 9; Q.push(z); } }); } });
  }
  function unmount(S, w) { S.W.splice(S.W.indexOf(w), 1); S.holes[w.hole].w = null; if (S.ride && S.ride.w === w) S.ride = null; drive(S); }
  var wrong = function (S) { return S.W.some(function (z) { return z.hole > 4 && z.hole < 8 && z.k !== ['bike', 'jar', 'bike'][z.hole - 5]; }); };
  /* one that he kicks down, or that doesn't fit: it rolls back to where it stood */
  function rollHome(M, w) { var S = M.s, p = M.piles.filter(function (q) { return q.rack && q.k === w.k && !q.n && !q.coming; }).pop(); if (!p) return; p.coming = 1; S.roll.push({ k: w.k, R: w.R || KIND[w.k].R, x: w.x, y: w.y, vy: -4.2, p: p, rot: 0, t: 0 }); }

  /* where he goes when he lets go: the speed of the rim, and a push off it */
  function shot(w, a, thr) {
    var nx = Math.sin(a), ny = -Math.cos(a), d = w.dir || 1, tx = d * Math.cos(a), ty = d * Math.sin(a), V = w.thr && !w.nb.length ? w.thr : 0, vx, vy;
    if (V) { vx = tx * V + nx * 1.2; vy = ty * V + ny * 1.6; if (vy < -4.5) vx = d > 0 ? Math.max(3.4, vx) : Math.min(-3.4, vx); vy = Math.min(3, vy); return [vx, vy]; }
    vx = nx * (w.nb.length && !w.gear ? 2.4 : 4.4) + tx * w.v; vy = ny * 6.2 + ty * w.v * 0.8 - 1.8; if (ny < -0.2) vy = Math.min(vy, -5.4); return [vx, Math.max(-8.2, vy)];
  }
  function launch(M, a, thr) {
    var S = M.s, P = F.B.P, r = S.ride, w = r.w, v = shot(w, a, thr), fast = !!(w.thr && !w.nb.length); S.ride = null; S.last = w; S.lastT = 0; P.vx = v[0]; P.vy = v[1]; P.onGround = false; P.rideM = null; P.coyote = 0; P.cuttable = false; P.springy = true; P.stretch = 8; F.B.input.jumpBuf = 0;
    P.s2fling = { vx: v[0], t: 150 }; S.air = { fast: fast, t: 0, spin: fast ? (v[0] > 0 ? 1 : -1) : 0 }; if (Math.abs(v[0]) > 0.6) P.face = v[0] > 0 ? 1 : -1; w.kickv = 10;
    F.tone(fast ? 300 : 260, 0.2, fast ? 'square' : 'triangle', fast ? 0.05 : 0.08, fast ? 1100 : 560); if (fast) { F.B.SFX.whoosh && F.B.SFX.whoosh(); F.B.shake(2); F.B.haptic(14); F.say(P.x + 5, P.y - 10, thr ? 'WHOOPS!' : (a > -2.6 && a < -0.6 ? 'WHEEEE!' : 'WHOA!'), '#ffe27a', 40); } F.B.dust(P.x + 5, P.y + 14, 5, 'rgba(255,240,220,.8)');
  }
  var norm = function (a) { while (a > PI) a -= TAU; while (a < -PI) a += TAU; return a; };
  var full = function (x, y) { return F.B.solid(Math.floor(x / T), Math.floor(y / T)); };
  var boxed = function (x, y) { return full(x - 5, y - 8) || full(x + 5, y - 8) || full(x - 5, y + 8) || full(x + 5, y + 8) || full(x - 5, y) || full(x + 5, y); };
  function grab(M, w, a) {
    var S = M.s, P = F.B.P; S.ride = { w: w, a: a, t: 0, run: 0, home: 0, lat: 0, turned: 0, from: { x: P.x + 5, y: P.y + 8 } }; S.air = null; P.s2fling = null; P.vx = P.vy = 0; w.hit = 10; w.used = 1; F.B.input.jumpBuf = 0;
    F.tone(200, 0.1, 'square', 0.05, 320); F.B.dust(P.x + 5, P.y + 14, 6, 'rgba(255,240,220,.85)'); F.B.haptic(8); M.stats.rides = (M.stats.rides || 0) + 1;
  }
  function rideTick(M) {
    var S = M.s, r = S.ride, w = r.w, P = F.B.P, inp = F.B.input, x, y, k, i, n;
    r.t++; var d = P.vx > 0.05 ? 1 : P.vx < -0.05 ? -1 : 0; P.vx = 0; P.vy = 0;
    if (S.sq) {   /* between two wheels: flat as a sheet of paper, and out on the other side */
      var q = S.sq, u = Math.min(1, ++q.t / q.n), e = u * u * (3 - 2 * u), m = 1 - e; x = m * m * q.x0 + 2 * m * e * q.xm + e * e * q.x1; y = m * m * q.y0 + 2 * m * e * q.ym + e * e * q.y1; S.rot = q.a0 + norm(q.a1 - q.a0) * e; if (q.thin) P.stretch = 7;
      if (u >= 1) { S.sq = null; r.w = q.w; r.a = q.a1; r.off = 8; r.old = w; w = q.w; w.hit = 10; w.used = 1; if (q.thin) { P.stretch = 0; P.squash = 8; P.squashImpact = 1; F.B.dust(x, y, 6, 'rgba(255,240,220,.9)'); } }
      P.x = x - 5; P.y = y - 8; pad(M, 1); return;
    }
    if (inp.jumpBuf > 0 && r.t > 2) { launch(M, r.a, false); return; }
    if (inp.down && r.t > 6) {   /* DOWN: he lets go. Near the top he falls through the spokes, onto the hub */
      S.ride = null; S.last = w; S.lastT = 0; P.onGround = false; P.rideM = null; P.coyote = 0; if (Math.abs(r.a) < 0.62 && w.hub) { S.inside = w; P.vy = 1.5; P.s2fling = { vx: (w.x - P.x - 5) / Math.sqrt(2 * w.R / 0.66) , t: 40 }; F.say(P.x + 5, P.y - 8, 'THROUGH!', '#ffe27a', 30); } else P.vy = 1; return;
    }
    /* he can run on it: with it, or against it. An arrow means what it meant when he pressed it, also upside down */
    if (d && d !== r.ld) r.lat = Math.cos(r.a) >= -0.2 ? 1 : -1; r.ld = d; var go = d * (r.lat || 1); r.run += (go * 1.75 - r.run) * 0.2; if (d) P.face = go * (Math.cos(r.a) >= 0 ? 1 : 1);
    var rr = w.R + BODY, st = (w.dir * w.v * rr / w.R + r.run) / rr, a = r.a + st; r.turned += Math.abs(w.v / w.R); if (r.off > 0) r.off -= Math.abs(st) * rr * 0.4;
    x = w.x + Math.sin(a) * rr; y = w.y - Math.cos(a) * rr;
    /* the next wheel */
    if (w === S.big) { var la = norm(r.a), na = norm(a); if (la < 0 && na >= 0 && na < 1) { S.laps = (S.laps || 0) + 1; } var g1 = S.gear[1], sl = Math.hypot(x - g1.x, y - g1.y) - g1.R; if (sl < BODY + 5) { if (P.stretch < 5) P.stretch = 5; if (!S.slip) { S.slip = 1; F.tone(520, 0.14, 'triangle', 0.05, 200); F.say(x, y - 18, 'SQUISH!', '#8fe8ff', 26, 12); } } else S.slip = 0; }   /* it won't let him go back: once more round */
    for (i = 0; i < w.nb.length; i++) { n = w.nb[i]; if (w === S.big && n.idx < w.idx) continue; if (Math.hypot(x - n.x, y - n.y) > n.R + BODY + 1) continue; var f = Math.atan2(n.x - w.x, -(n.y - w.y)), dl = norm(a - f), sg = dl < 0 ? -1 : 1, into = -sg * (st > 0 ? 1 : -1) > 0; if (!into) continue; hand(M, w, n, f, sg, w.dir * -sg > 0 && w.v > 0.2, x, y); return; }
    /* the ground, or a wall */
    if (boxed(x, y)) {
      if (!boxed(P.x + 5, P.y + 8) || r.t < 3) { var sx = x > w.x ? 1 : -1, c0, rw, ok = 0; for (c0 = 0; c0 < 3 && !ok; c0++) { var cc = Math.floor((x + sx * (c0 * 8 - 2)) / T); for (rw = Math.floor((y - 12) / T); rw <= Math.floor((y + 26) / T); rw++) if (F.B.solid(cc, rw) && !F.B.solid(cc, rw - 1) && !F.B.solid(cc, rw - 2)) { ok = 1; break; } } 
        if (ok && Math.cos(a) > -0.5) { S.ride = null; S.last = w; S.lastT = -20; P.onGround = false; P.rideM = null; P.coyote = 0; P.cuttable = false; P.vy = -Math.sqrt(Math.max(9, 0.84 * (P.y + 16 - rw * T + 16))); P.s2fling = { vx: sx * 2.6, t: 14 }; P.face = sx; F.tone(330, 0.12, 'triangle', 0.07, 440); return; } }
      r.stuck = (r.stuck || 0) + 1; if (r.stuck > 50 || Math.abs(Math.cos(a)) < 0.4 && r.stuck > 8) { S.ride = null; S.last = w; S.lastT = 0; P.vy = 1; P.s2fling = null; } else pad(M, 1); return;
    }
    r.stuck = 0; if (w.thr && !w.nb.length) { var lim = w.k === 'kettle' ? 0.9 : 0.62; if (r.turned > TAU * lim && norm(r.a) < (w.end || 0) && norm(a) >= (w.end || 0) && Math.abs(norm(a)) < 2) { r.a = a; launch(M, w.end || 0, w.k !== 'kettle' && P.x < 70 * T); return; } }
    r.a = norm(a); u = Math.min(1, r.t / 5); P.x = r.from.x + (x - r.from.x) * u - 5; P.y = r.from.y + (y - r.from.y) * u - 8; S.rot = r.a; pad(M, 1);
    if (F.B.frame % 7 === 0) F.B.dust(x - Math.sin(a) * 9, y + Math.cos(a) * 9, 1, 'rgba(255,240,220,.5)');
  }
  /* from wheel to wheel: through between them, if that's where they pull him, and otherwise with a step across */
  function hand(M, w, n, f, sg, thin, x, y) {
    var S = M.s, D = Math.hypot(n.x - w.x, n.y - w.y), rn = n.R + BODY, g = 0; while (g < 2 && Math.sqrt(rn * rn + D * D - 2 * rn * D * Math.cos(g)) < w.R + BODY + 3) g += 0.02;
    var a1 = norm(f + PI + (thin ? sg : -sg) * g), cx = w.x + Math.sin(f) * w.R, cy = w.y - Math.cos(f) * w.R, x1 = n.x + Math.sin(a1) * rn, y1 = n.y - Math.cos(a1) * rn;
    S.sq = { t: 0, n: thin ? 15 : 10, x0: x, y0: y, xm: thin ? cx : (x + x1) / 2 + (x + x1 - 2 * cx) * 0.3, ym: thin ? cy : (y + y1) / 2 + (y + y1 - 2 * cy) * 0.3, x1: x1, y1: y1, a0: S.ride.a, a1: a1, w: n, thin: thin }; S.pass = (S.pass || 0) + 1; w.hit = 8;
    if (thin) { F.tone(520, 0.16, 'triangle', 0.07, 180); F.tone(180, 0.2, 'square', 0.03, 620); if (S.pass < 3 || S.pass % 4 === 0) F.say(cx, cy - 26, ['SQUISH!', 'FLAT!', 'POP!'][S.pass % 3], '#8fe8ff', 34); F.B.haptic(10); } else F.tone(420, 0.08, 'triangle', 0.06, 520);
    if (n.gear) { var N = [523, 587, 659, 784, 880, 988, 1047, 1175, 1319]; F.tone(N[S.pass % 9], 0.5, 'sine', 0.05); }
  }
  /* what he stands on while he's riding, so that the game lets him stand there */
  function pad(M, on) { var S = M.s, P = F.B.P, m = S.pad; m.off = !on; m.x = P.x - 8; m.y = P.y + 16; m.dx = m.dy = 0; if (on) { P.onGround = true; P.rideM = m; P.coyote = 0; } }

  F.level('19-4', {
    init: function (M) {
      var S = M.s; S.W = []; S.n = 0; S.roll = []; S.rot = 0; S.lamps = []; S.lit = 0; S.cn = 0; S.sw = 0; S.tries = 0; M.leave = 999;
      S.holes = HOLES.map(function (q, i) { return { i: i, x: q[0], y: q[1], sock: !!q[2], train: i > 4, w: null }; }); S.holes.push({ i: 8, x: CW[0].x, y: CW[0].y, sock: true, w: null, last: 1 });
      S.pad = { kind: 'pad', ride: 'moon', own: true, x: 0, y: -9999, x0: 0, y0: 0, w: 26, h: 6, dx: 0, dy: 0, off: true, f: function (m) { if (!S.ride) { m.off = true; m.y = -9999; } } }; M.tw.movers.push(S.pad); M.tw.on = true;
      S.hubs = {}; mount(M, 3, 'jar', 1);
      S.gear = CW.map(function (q, i) { if (!i) return null; if (q.lost) return { x: q.x, y: q.y, R: q.R, on: 0, idx: i, v: 0, go: 0 }; var w = { x: q.x, y: q.y, R: q.R, k: q.kettle ? 'kettle' : 'gear', gear: 1, v: 0, dir: 0, rot: i, pop: 0, own: 0, n: 100 + i, same: q.same, thr: q.kettle ? 12 : 0, end: q.kettle ? -0.95 : 0, hub: q.R > 70, idx: i, nb: [], on: 0 }; S.W.push(w); return w; });
      CW.forEach(function (q, i) { if (i && q.belt) S.gear[i].belt = q.belt === 0 ? null : S.gear[q.belt]; }); S.big = S.gear[2];
      S.hubPad = { kind: 'pad', ride: 'moon', own: true, x: S.big.x - 12, y: S.big.y - 8, x0: 0, y0: 0, w: 24, h: 6, dx: 0, dy: 0, off: true, f: function (m) { m.off = S.inside !== S.big; } }; M.tw.movers.push(S.hubPad);
      drive(S);
      S.holes.forEach(function (q) {
        if (!q.sock) M.targets.push(q.ts = { x: q.x - 16, y: q.y - 16, w: 32, h: 32, kinds: ['socket'], hit: function (t) { if (t.by) return 'gone'; q.sock = true; q.pop = 14; q.ts.off = true; F.tone(1200, 0.1, 'square', 0.05, 1500); F.tone(700, 0.25, 'triangle', 0.08); F.B.haptic(8); F.B.dust(q.x, q.y, 6, 'rgba(255,255,255,.9)'); F.say(q.x, q.y - 16, 'CLICK!', '#cfe4ff', 34); return 'gone'; } });
        M.targets.push(q.tw = { x: q.x - 14, y: q.y - 14, w: 28, h: 28, get off() { return !q.sock || !!q.w || !!q.gear; }, kinds: ['bike', 'jar', 'pot'], hit: function (t, e) { return t.by ? 'gone' : onto(M, q, t, e); } });
      });
      M.piles.forEach(function (p) { if (p.x > 107 * T && p.x < 123 * T) p.rack = 1; });
    },
    aim: function (M, a, t) {   /* it goes for the hole that he's looking at */
      var S = M.s, d = a.vx > 0 ? 1 : -1, up = a.vy < 0, best = null, bd = 1e9; S.holes.forEach(function (q) { if (t.k === 'socket' ? q.sock : !q.sock || q.w) return; var dx = (q.x - a.x) * d, dy = a.y - q.y; if (dx < 5 || dx > 260) return; var g = Math.atan2(dy, dx) * 180 / PI, z = Math.hypot(dx, dy); if (up ? g < -30 || g > 84 || z > 230 : Math.abs(dy) > 24) return; if (z < bd) { bd = z; best = q; } });
      if (best) { var z = Math.hypot(best.x - a.x, best.y - a.y); a.vx = (best.x - a.x) / z * 9.2; a.vy = (best.y - a.y) / z * 9.2; if (!up) a.vy = 0, a.vx = d * 9.2, a.y = best.y; }
    },
    kick: function (M, d) {
      var S = M.s, P = F.B.P, x = P.x + 5, w; if (S.ride) {   /* a kick while he rides: everything that hangs together runs faster for a second */
        w = S.ride.w; if (w.gear || w.last9) S.fast = 1; S.W.forEach(function (q) { if (q === w || (w.gear || w.nb.length) && q.go && (q.gear || q.hole > 4) && !q.thr) q.boost = 55; }); F.tone(300, 0.16, 'square', 0.05, 760); F.say(x, P.y - 14, 'WHIRRR!', '#ffe27a', 26); return true; }
      if (M.held.length) return false;
      /* empty hands: the nearest wheel in the train comes down again; any other one just gets a good push */
      w = S.W.filter(function (q) { return !q.gear && (q.x - x) * d > 0 && Math.abs(q.x - x) < q.R + 60 && Math.abs(q.y - P.y - 9) < q.R + 30; }).sort(function (a, b) { return Math.abs(a.x - x) - Math.abs(b.x - x); })[0];
      if (!w) { if (x > 116 * T && x < 126 * T) w = S.W.filter(function (q) { return q.hole > 4 && q.hole < 8; }).sort(function (a, b) { return a.x - b.x; })[0]; if (!w) return false; }
      if (S.holes[w.hole].train && wrong(S)) { unmount(S, w); rollHome(M, w); F.say(w.x, w.y - w.R - 8, 'POP!', '#ffe27a', 34); F.tone(240, 0.16, 'square', 0.06, 700); return true; }
      if (!S.holes[w.hole].train && w.own !== d) { w.own = d; w.v *= 0.2; drive(S); }   /* it turns the way he kicks it */
      w.boost = 50; F.tone(320, 0.14, 'square', 0.05, 640); F.say(w.x, w.y - w.R - 8, 'WHIRRR!', '#ffe27a', 30); return true;
    },
    pre: function (M) {
      var S = M.s, P = F.B.P, B = F.B, i, w, x = P.x + 5, y = P.y + 8; S.t = (S.t || 0) + 1; if (S.t === 1) C.forEach(function (q) { B.candles.push({ x: q[0] - 3, y: q[1] - 5, w: 6, h: 10, got: false }); });
      var rack = x > 93 * T && x < 142 * T; M.cap = rack ? 1 : 4; M.noKick = S.ride ? 1 : 0;
      /* the wheels */
      S.W.forEach(function (q) { if (q.wait > 0) { q.wait--; if (!q.wait && q.go) { if (!q.v && !q.dir) { F.tone(q.gear ? [330, 392, 440, 523, 587, 659, 784, 880, 1047][q.idx % 9] : 300, 0.4, 'triangle', 0.07); q.hit = 10; if (q.gear) { q.on = 1; S.lit++; if (Math.abs(q.x - B.camX - B.W / 2) < 260) B.dust(q.x, q.y, 10, 'rgba(255,220,140,.9)'); } } q.dir = q.go; } return; } if (q.go && q.dir !== q.go) q.dir = q.go; var tv = q.go ? q.tv * (q.boost > 0 ? 2 : 1) * (B.easy ? 0.8 : 1) : 0; if (q.boost > 0) q.boost--; q.v += (tv - q.v) * 0.07; if (q.v < 0.01 && !q.go) q.v = 0; q.rot += q.dir * q.v / q.R; if (q.pop > 0) q.pop--; if (q.hit > 0) q.hit--; });
      S.holes.forEach(function (q) { if (q.pop > 0) q.pop--; });
      S.roll.forEach(function (q) { q.t++; var g = q.p.y - q.R; if (q.y < g || q.vy < 0) { q.vy = Math.min(8, q.vy + 0.4); q.y = Math.min(g, q.y + q.vy); } q.x += Math.max(-4.4, Math.min(4.4, (q.p.x - q.x) * 0.12)); if (Math.abs(q.p.x - q.x) < 3 && q.y > g - 2) { q.p.n = 1; q.p.coming = 0; q.dead = 1; q.p.wait = B.frame + 24; } }); S.roll = S.roll.filter(function (q) { return !q.dead; });
      if (P.dead) { S.ride = S.sq = null; S.rot = 0; return; }
      S.lastT = (S.lastT || 0) + 1;
      if (S.ride) rideTick(M);
      else {
        /* the flight: he can steer a bit */
        if (S.air) { S.air.t++; if (P.onGround) { S.air = null; S.rot = 0; } else if (P.s2fling) { var d = (B.input.right ? 1 : 0) - (B.input.left ? 1 : 0); if (!S.air.fast) P.s2fling.vx = Math.max(-3.2, Math.min(3.2, P.s2fling.vx + d * 0.2)); else P.s2fling.vx += d * 0.05; } }
        if (S.air && S.air.spin && S.air.t < 34) S.rot = norm(S.rot + S.air.spin * TAU / 34); else S.rot = Math.abs(S.rot) < 0.06 || P.onGround ? 0 : S.rot * 0.84;
        /* onto a rim */
        if (S.inside) { var I = S.inside, dd = Math.hypot(x - I.x, y - I.y); if (P.rideM === S.hubPad) { S.onHub = 1; P.s2fling = null; } else if (S.onHub && P.vy < -3) { S.onHub = 0; P.vy = -Math.sqrt(0.84 * (I.R + 26)); P.cuttable = false; P.springy = true; } else if (S.onHub && !P.onGround && P.vy > 1 && y > I.y + 10) { S.onHub = 0; } if (dd > I.R + 13) { S.inside = null; S.last = null; } }
        for (i = 0; i < S.W.length && !S.inside; i++) {
          w = S.W[i]; if (w === S.last && S.lastT < 16) continue; var dx = x - w.x, dy = y - w.y, D = Math.hypot(dx, dy); if (D > w.R + BODY + 5 || D < w.R - 10) continue;
          if ((P.vx * dx + P.vy * dy) / D > 0.6 && !P.onGround) continue; if (P.onGround && !(P.vx * dx < -0.4)) continue; if (P.onGround && P.rideM && P.rideM !== S.pad) continue;
          grab(M, w, Math.atan2(dx, -dy)); break;
        }
      }
      if (P.onGround && !S.ride) S.inside = P.rideM === S.hubPad ? S.inside : null;
      /* out of the bottom of the picture */
      var K = [[77, 93, -20], [126, 143, -60], [154, 184, -58], [192, 223, -138], [218, 312, -320]]; for (i = 0; i < K.length; i++) if (P.x > K[i][0] * T && P.x + 10 < K[i][1] * T && P.y > K[i][2] && !S.ride) { P.y = 252; break; }
      story(M);
      var g = S.goldOff ? null : B.gold(); if (g && !g.got) { g.x = S.big.x - 6; g.y = S.big.y - 24 + Math.sin(B.frame / 14) * 2; } else if (g) S.goldOff = 1;
    },
    again: function (M) { var S = M.s; S.ride = S.sq = S.air = S.inside = null; S.rot = 0; S.cx = null; S.tries++; var x = F.B.P.x / T; if (x > 184) S.missG = (S.missG || 0) + 1; if (x > 92 && x < 142) { S.missE = (S.missE || 0) + 1; if (S.missE === 1) M.cq.unshift(12); } },
    stuck: function (M, t) { if (t.k === 'cushion') return; F.say(t.x, t.y - 12, 'CLINK!', '#cfe4ff', 26, 12); F.tone(1500, 0.06, 'square', 0.03); F.back(M, t); },   /* only a hole holds them */
    flip: function (M) { var S = M.s, a = S.rot || 0; if (!a) return 0; var k = a / TAU * (F.B.P.face < 0 ? -1 : 1); return ((k % 1) + 1) % 1; },
    hall: function (M) {
      var S = M.s, B = F.B, to = null, k = 0.07;
      if (S.show > 0) { to = S.showX - B.W * 0.5; k = 0.09; } else if (S.ride) { var w = S.sq ? S.sq.w : S.ride.w; to = w.x * 0.65 + (B.P.x + 5) * 0.35 - B.W * (w.gear ? 0.42 : 0.45); }
      if (to == null) { S.cx = null; return null; } if (S.cx == null) S.cx = B.camX; S.cx += Math.max(-7, Math.min(7, (to - S.cx) * k)); return S.cx + (S.cx - B.camX) * 2;
    },
    cam: function (M, want) { var S = M.s, w; if (S.show > 0) return S.showY - 125; if (!S.ride) return null; w = S.sq ? S.sq.w : S.ride.w; return Math.max(-46 * T, Math.min(40, w.y * 0.7 + (F.B.P.y + 8) * 0.3 - (w === S.big ? 140 : 122))); },
    sky: sky, tile: tile, below: below, back: back, mid: mid, over: over,
    look: function (M) { var S = M.s; return { ride: S.ride ? { i: S.W.indexOf(S.ride.w), k: S.ride.w.k, x: Math.round(S.ride.w.x), y: Math.round(S.ride.w.y), a: Math.round(S.ride.a * 57.3), turned: +S.ride.turned.toFixed(2) } : null, sq: !!S.sq, W: S.W.filter(function (w) { return !w.gear; }).map(function (w) { return [w.k, w.hole, w.dir, +w.v.toFixed(1)]; }), laps: S.laps || 0, lit: S.lit, show: S.show || 0, roll: S.roll.length, inside: !!S.inside }; }
  });

  /* a wheel meets an axle */
  function onto(M, q, t, e) {
    var S = M.s, K = KIND[t.k], bad = S.W.filter(function (z) { var d = Math.hypot(z.x - q.x, z.y - q.y); return d < z.R + K.R - 7; });
    if (bad.length) { F.say(q.x, q.y - 30, 'CLANG!', '#ff9a9a', 44, 16); F.tone(180, 0.3, 'square', 0.09, 120); F.B.shake(3); F.B.haptic(20); bad[0].hit = 14; rollHome(M, { k: t.k, x: q.x - 20, y: q.y }); S.clang = (S.clang || 0) + 1; if (S.clang === 1) M.cq.unshift(12); return 'gone'; }
    var dir = e.x <= q.x + 2 ? 1 : -1;
    var w9 = mount(M, q.i, t.k, dir); w9.last9 = q.last; F.B.shake(2); F.B.haptic(12); F.B.SFX.thud && F.B.SFX.thud(); F.tone(440, 0.18, 'triangle', 0.09, 660); F.B.dust(q.x, q.y, 9, 'rgba(255,246,210,.9)');
    if (q.last) { S.show = 1; S.showX = q.x; S.showY = q.y; F.B.shake(5); }
    return 'gone';
  }

  function story(M) {
    var S = M.s, P = F.B.P, c0 = P.x / T, g = P.onGround;
    if (!S.a && c0 > 5.5) { S.a = 1; F.soon(0, 1, 2); }
    if (!S.a2 && c0 > 25) { S.a2 = 1; F.soon(14, 3); }
    if (!S.a3 && c0 > 46.5 && c0 < 61 && g) { S.a3 = 1; F.soon(9); }   /* at the first small one: that's when it's news */
    if (!S.b && c0 > 94 && g) { S.b = 1; F.soon(4, 15, 5, 6, 7, 8); }
    if (c0 > 142 && !M.said[5]) M.cq = M.cq.filter(function (k) { return k !== 4 && k !== 15 && k !== 14 && k !== 3; });   /* whoever is that quick still hears about the dust */
    if (!S.e && c0 > 224 && g) { S.e = 1; F.cue(10); }
    if (F.B.L.cleared && !S.bye) { S.bye = 1; F.cue(11); }   /* (a line that holds: the level waits for it) */
    /* he's been thrown at the wall three times */
    if (c0 > 50 && c0 < 61 && S.air && S.air.fast && !S.cnt) { S.cnt = 1; } if (S.cnt && g && !S.ride) { S.cnt = 0; if (c0 < 61) { S.missC = (S.missC || 0) + 1; if (S.missC === 3) F.cue(9, true); } }
    /* the whole clockwork wakes up, and the picture goes along with it once */
    if (S.show > 0) { S.show++; var last = S.gear.filter(function (w) { return w && w.on; }).pop(); if (last && last.idx < 5) { S.showX = last.x; S.showY = last.y; } P.vx = 0; if (S.show > 100) { S.show = 0; S.cx = null; F.soon(13); } }
    /* Dad picks them up, one after the other. He's counting */
    var d = M.fam[1], x = P.x + 5; S.pick = S.pick || []; if (S.b && S.t % 34 === 0 && S.cn < 47 && Math.abs(x - d.x) < 340) { var u = (F.hash(S.t, 5) % 90) - 45; S.pick.push({ x0: d.x + u, x1: d.x, y: d.y, t: 0 }); }
    S.pick.forEach(function (q) { q.t++; if (q.t === 22) { S.cn = Math.min(47, S.cn + 3); d.vy = 0.8; F.tone(1700 + S.cn * 14, 0.05, 'square', 0.02); F.tone(2300, 0.08, 'triangle', 0.02); F.say(d.x, d.y - 32, String(S.cn), '#cfe4ff', 24, 10); } }); S.pick = S.pick.filter(function (q) { return q.t < 22; });
    /* and at the end the jacket has had enough */
    d = M.fam[2]; if (S.e && !S.spill && S.t % 40 === 0) { F.tone(1900, 0.06, 'square', 0.02); F.tone(2400, 0.08, 'triangle', 0.03); F.say(d.x, d.y - 32, 'clink', '#cfe4ff', 24, 10); }
    if (S.e && !S.spill && /No, I/.test(F.B.line()) && ++S.sw > 36) { S.spill = []; for (var i = 0; i < 47; i++) { var h = F.hash(i, 91); S.spill.push({ x: d.x + h % 9 - 4, y: d.y - 12, vx: ((h >> 4) % 100 - 50) / 18, vy: -2 - ((h >> 8) % 60) / 14, w: Math.floor(i / 3) }); } F.B.shake(2); d.vy = 2; }
    if (S.spill) S.spill.forEach(function (q, i) { if (q.w > 0) { q.w--; return; } if (q.end) return; q.vy += 0.3; q.x += q.vx; q.y += q.vy; if (q.y > d.y - 5) { q.y = d.y - 5; if (Math.abs(q.vy) > 1.2 && i % 2) F.tone(1500 + i * 30, 0.05, 'square', 0.015); q.vy *= -0.45; q.vx *= 0.7; if (Math.abs(q.vy) < 0.5) q.end = 1; } });
    /* the clockwork ticks, and plays while it runs */
    if (S.lit > 3 && c0 > 138 && c0 < 228 && !F.B.L.cleared) { var k = S.t % 224; if (S.t % 14 === 0) { F.tone(S.t % 28 ? 1300 : 980, 0.03, 'square', 0.012); var N = [523, 0, 659, 784, 0, 659, 880, 784, 698, 0, 587, 698, 784, 0, 392, 0][k / 14]; if (N) F.tone(N * 2, 0.35, 'sine', 0.022); } }
  }

  /* ---- THE PLACE: a mountain of sockets, by lamplight ---- */
  var heap = function (v, dark) { return F.pic('heap4' + v + dark, 48, 48, function (g) {
    var c = [['#8088ac', '#d4dcf4', '#4c5278', '#262038'], ['#5c5f86', '#9aa2c8', '#3a3a5c', '#1f1a30'], ['#403f62', '#646690', '#2a2844', '#1a1629'], ['#2a2844', '#3c3a5c', '#1f1c34', '#17132a']][dark]; R(g, c[3], 0, 0, 48, 48);
    /* big ones, small ones, some on their side: three rows, each in front of the one before */
    for (var row = 0; row < 4; row++) for (var i = -1; i < 4; i++) { var q = F.hash(i & 3, (row % 3) * 5 + v * 11), X = i * 16 + (row % 2 ? 8 : 0) + q % 3, Y = row * 16 - 2 + (q >> 4) % 3; if ((q >> 6) % 4 === 0) { R(g, c[3], X - 9, Y - 6, 18, 13); R(g, c[0], X - 8, Y - 5, 16, 11); R(g, c[1], X - 8, Y - 5, 16, 3); R(g, c[2], X - 8, Y + 2, 16, 4); R(g, c[3], X + 2, Y - 5, 1, 11); R(g, c[2], X + 3, Y - 5, 1, 11); } else { disc(g, c[3], X, Y, 9); disc(g, c[2], X, Y, 8); disc(g, c[0], X - 1, Y - 1, 7); disc(g, c[1], X - 1, Y - 1, 6); disc(g, c[0], X, Y, 5.4); F.poly(g, c[3], [[X - 5, Y], [X - 2.5, Y - 4], [X + 2.5, Y - 4], [X + 5, Y], [X + 2.5, Y + 4], [X - 2.5, Y + 4]]); } }
  }, true); };
  /* the other wall: his workbench, drawer over drawer, and every one says 10 */
  var chest = function (v, dark) { return F.pic('chest4' + v + dark, 48, 48, function (g) {
    var D = function (c) { return F.mix(c, '#1c1226', [0, 0.36, 0.62, 0.8][dark]); }; R(g, D('#3c1a26'), 0, 0, 48, 48);
    for (var i = 0; i < 3; i++) { var y = i * 16, op = (v + i) % 4 === 1, w = (v + i) % 3 ? 46 : 22; for (var x = 1; x < 48; x += w + 2) { R(g, D('#87443a'), x, y + 1, w, 14); R(g, D('#a8624a'), x, y + 1, w, 2); R(g, D('#a8624a'), x, y + 1, 1, 14); R(g, D('#5e2c30'), x, y + 13, w, 2);
      if (op) { R(g, D('#2a1018'), x + 1, y + 2, w - 2, 6); for (var k = 0; k * 8 + 7 < w; k++) { disc(g, D('#8088ac'), x + 5 + k * 8, y + 7, 3); disc(g, D('#d4dcf4'), x + 4 + k * 8, y + 6, 2); R(g, D('#262038'), x + 4 + k * 8, y + 6, 1, 1); } R(g, D('#87443a'), x, y + 9, w, 6); R(g, D('#a8624a'), x, y + 9, w, 1); }
      var c = x + (w >> 1); R(g, D('#e8b050'), c - 7, y + 10, 14, 2); R(g, D('#fff0b8'), c - 7, y + 10, 14, 1); if (!op && w > 30) { R(g, D('#fff0cc'), x + 4, y + 5, 11, 7); R(g, D('#5a2c3a'), x + 6, y + 6, 1, 5); R(g, D('#5a2c3a'), x + 9, y + 6, 4, 5); R(g, D('#fff0cc'), x + 10, y + 7, 2, 3); } } }
  }, true); };
  /* and what the mountain hangs on up there: old beams */
  var plank = function (v, dark) { return F.pic('plank4' + v + dark, 48, 48, function (g) { var D = function (c) { return F.mix(c, '#1a1226', [0.1, 0.3, 0.5, 0.68][dark]); }; for (var i = 0; i < 3; i++) { var y = i * 16; R(g, D('#5c4238'), 0, y, 48, 16); R(g, D('#7c5a48'), 0, y, 48, 2); R(g, D('#3a2830'), 0, y + 14, 48, 2); for (var k = 0; k < 4; k++) { var q = F.hash(k + i * 5, v + 3); R(g, D('#4a342e'), q % 40, y + 4 + (q >> 5) % 9, 5 + q % 14, 1); } var j = F.hash(i, v + 9) % 40 + 4; R(g, D('#3a2830'), j, y + 1, 1, 13); R(g, D('#2a2030'), j - 3, y + 5, 2, 2); R(g, D('#2a2030'), j + 3, y + 5, 2, 2); } }, true); };
  var wallOf = function (tx, ty) { return tx >= 129 && tx < 156 && ty < -16 || tx > 42 && tx < 61 && ty > 8 ? plank : tx > 42 && tx < 61 || tx > 92 && tx < 126 || tx > 183 && tx < 192 ? chest : heap; };
  var isF = function (x, y) { var t = F.B.tileAt(x, y); return t === 1 || t === 2 || t === 7; };
  function cell(tx, ty, sx, sy, d, l, r, u) {
    var g = F.B.ctx, dark = Math.max(0, Math.min(3, Math.floor((d + 1) / 3))), v = F.hash(Math.floor(tx / 3), Math.floor(ty / 3)) % 4;
    var wl = wallOf(tx, ty); if (wl === chest && d > 0) dark = Math.max(0, Math.min(3, Math.floor(d / 3))); g.drawImage(wl(v, dark), (((tx % 3) + 3) % 3) * T, (((ty % 3) + 3) % 3) * T, T, T, sx, sy, T, T);
    if (d === 0) { R(g, '#1b1220', sx, sy + 7, T, 2); R(g, '#5a4a5c', sx, sy, T, 7); R(g, '#b08a5a', sx, sy, T, 5); R(g, '#e8c088', sx, sy, T, 2); R(g, '#fff0cc', sx, sy, T, 1); R(g, '#7a5a3c', sx, sy + 5, T, 1); if (tx % 2) { R(g, '#7a5a3c', sx, sy + 1, 1, 4); R(g, '#4a3448', sx + 3, sy + 3, 2, 2); R(g, '#4a3448', sx + 11, sy + 3, 2, 2); } }
    if (l) { R(g, d ? (wl === heap ? '#5a5f8a' : '#8a5a58') : '#e8c088', sx, sy + (d ? 0 : 1), 2, T); R(g, O, sx, sy + (d ? 0 : 7), 1, d ? T : 9); }
    if (r) { R(g, '#1f1a30', sx + 13, sy + (d ? 0 : 7), 3, d ? T : 9); }
    if (u) { R(g, '#1f1a30', sx, sy + 12, T, 4); R(g, O, sx, sy + 15, T, 1); if (tx % 3 === 0 && wl === heap) { disc(g, '#403f62', sx + 7, sy + 15, 3); } }
  }
  function tile(M, t, tx, ty, sx, sy) { if (t !== 1 && t !== 7 && t !== 2) return false; var d = 0; while (d < 12 && isF(tx, ty - d - 1)) d++; if (d > 11) d = 11; cell(tx, ty, sx, sy, d, !isF(tx - 1, ty), !isF(tx + 1, ty), !isF(tx, ty + 1) && ty < 14); return true; }
  function below(M, y, hh) {
    var B = F.B, g = B.ctx, ox = Math.round(B.camX), k = g.createLinearGradient(0, y - 30, 0, y + Math.max(100, hh)); k.addColorStop(0, '#3a2a60'); k.addColorStop(1, '#171230'); g.fillStyle = k; g.fillRect(0, y, B.W, hh);
    for (var c0 = Math.floor(ox / T); c0 <= Math.floor((ox + B.W) / T); c0++) if (isF(Math.max(0, c0), 14)) for (var r = 0; r * T < hh; r++) cell(c0, 15 + r, c0 * T - ox, y + r * T, 11, !isF(c0 - 1, 14), !isF(c0 + 1, 14), false); return true;
  }
  /* far away: heaps like mountains, all of it sockets, and strings of lamps */
  var peak = function (i) { return F.pic('peak4' + i, 420, 230, function (g) {
    var c = [['#2c3e72', '#466096', '#20305a'], ['#345488', '#6490bc', '#263f6c']][i], p = [[0, 230], [60, 170], [96, 150], [150, 74], [186, 60], [214, 22], [236, 34], [262, 84], [306, 116], [336, 168], [420, 230]]; if (i) p = [[0, 230], [50, 180], [110, 120], [140, 112], [176, 50], [198, 42], [230, 96], [290, 130], [330, 190], [420, 230]]; F.poly(g, c[0], p);
    F.poly(g, c[2], [[p[5][0], p[5][1]], [p[5][0] + 26, p[5][1] + 60], [p[5][0] - 6, p[5][1] + 110], [p[5][0] + 40, 230], [420, 230], [p[p.length - 3][0], p[p.length - 3][1]], [p[7][0], p[7][1]]]);
    g.globalCompositeOperation = 'source-atop'; for (var k = 0; k < 260; k++) { var q = F.hash(k, i * 31 + 5), x = q % 420, y = (q >> 5) % 230; R(g, k % 3 ? c[1] : c[2], x, y, 3, 2); R(g, c[2], x + 1, y + 1, 1, 1); } g.globalCompositeOperation = 'source-over';
  }, true); };
  function sky(M, g) {
    var B = F.B; for (var i = 0; i < 40; i++) { var q = F.hash(i, 77), x = q % B.W, y = (q >> 6) % 120 - B.VT * ((q >> 3) % 10) / 10, a = (Math.floor(B.frame / 16) + i) % 9; if (a) R(g, a === 1 ? '#ffffff' : '#a890d8', x, y, a === 1 ? 2 : 1, a === 1 ? 2 : 1); }
  }
  var LAMPS = [[56, 26], [176, 22], [430, -4], [590, -10], [720, -150], [812, -168], [1040, -290], [1190, -300], [1500, -284], [1838, -286], [1970, -292], [2340, -258], [3000, -366], [3640, -566], [3790, -572], [3930, -566]];
  /* the light of a lamp: a cone in the dust, and a warm pool on what's under it */
  var glow = function () { return F.pic('glow4', 176, 64, function (g) { for (var y = 0; y < 64; y++) for (var x = 0; x < 176; x += 1) { var u = (x - 88) / 88, v = y / 64, q = 1 - Math.sqrt(u * u + v * v); if (q > 0 && q * 6 > ((x & 1) + (y & 1) * 2) / 4 + 0.4) { g.globalAlpha = Math.ceil(q * 5) / 5 * 0.5; R(g, '#ffb050', x, y, 1, 1); } } }, true); };
  var cone = function (hh) { return F.pic('cone4' + hh, 140, hh, function (g) { for (var y = 0; y < hh; y++) { var w = 6 + y / hh * 62; g.globalAlpha = 0.13 * (1 - y / hh * 0.65); R(g, '#ffd890', 70 - w, y, w * 2, 1); R(g, '#ffd890', 70 - w * 0.6, y, w * 1.2, 1); } }, true); };
  function pools(g, ox) { g.save(); g.globalCompositeOperation = 'lighter'; LAMPS.forEach(function (q) { if (!F.seen(q[0] - 90, 180)) return; if (q[2] == null) { var c = Math.floor(q[0] / T), rw = Math.floor(q[1] / T) + 1, n = 0; while (n++ < 20 && !F.B.solid(c, rw)) rw++; q[2] = F.B.solid(c, rw) ? rw * T : 0; if (!q[2]) q[2] = -1e4; var l = c, e = c; while (e - l < 7 && F.B.solid(l - 1, rw) && !F.B.solid(l - 1, rw - 1) && c - l < 5) l--; while (F.B.solid(e + 1, rw) && !F.B.solid(e + 1, rw - 1) && e - c < 5) e++; q[3] = l * T; q[4] = (e + 1) * T; q[5] = 0; while (q[5] < 4 && F.B.solid(c, rw + q[5])) q[5]++; } if (q[2] < -9e3) return; var hh = q[2] - q[1] - 8; if (hh > 8) g.drawImage(cone(hh), q[0] - 70 - ox, q[1] + 8); g.save(); g.beginPath(); g.rect(q[3] - ox, q[2], q[4] - q[3], q[5] * T); g.clip(); g.drawImage(glow(), q[0] - 88 - ox, q[2]); g.restore(); }); g.restore(); }
  function lamp(g, x, y, on, big) { if (on) { F.B.glowDisc(x, y + 4, big ? 40 : 26, 'rgba(255,214,120,.8)', 0.42 + 0.05 * Math.sin(F.B.frame / 11 + x)); } R(g, O, x - 4, y - 2, 9, 10); R(g, on ? '#ffd870' : '#4a4060', x - 3, y - 1, 7, 8); R(g, on ? '#fffbe0' : '#5e5276', x - 2, y, 3, 5); R(g, '#6a5a78', x - 3, y - 3, 7, 2); }
  function back(M, g, ox) {
    var B = F.B, S = M.s, i, j, x, y, W0 = B.W, cy = B.camY;
    for (j = 0; j < 2; j++) { var p = [0.2, 0.34][j], im = peak(j), st = [330, 390][j], n0 = Math.floor((B.camX * p - 430) / st), base = [214, 250][j] + (cy < 0 ? cy * (1 - [0.1, 0.18][j]) : cy) ; for (i = n0; i * st - B.camX * p < W0 + 20; i++) { x = Math.round(i * st - B.camX * p); y = Math.round(base - 230 + (F.hash(i, j) % 30)); g.drawImage(im, x, y); g.fillStyle = ['#2c3e72', '#345488'][j]; g.fillRect(x, y + 230, 421, 260); for (var k = 0; k < 7; k++) { var q = F.hash(k + Math.floor((B.frame + k * 13 + j * 40) / 70), i * 3 + j), gx = x + 90 + q % 240, gy = y + 90 + (q >> 5) % 120, f = (B.frame + k * 13 + j * 40) % 70; if (f < 16) { var z = f < 8 ? f / 3 : (16 - f) / 3; R(g, '#ffffff', gx - z, gy, z * 2 + 1, 1); R(g, '#ffffff', gx, gy - z, 1, z * 2 + 1); } } } }
    /* the inside of the mine: from the tunnel to the top it's dark, till the lamps come on */
    var x0 = 128 * T - ox, x1 = 222 * T - ox; if (x1 > -40 && x0 < W0) { var a = Math.max(0, 0.62 - S.lit * 0.045); for (i = 0; i < 8; i++) { g.fillStyle = 'rgba(16,10,34,' + (a / 6).toFixed(3) + ')'; var e0 = Math.max(0, x0 + i * 22), e1 = Math.min(W0, x1 - i * 22); if (e1 > e0) g.fillRect(e0, cy - B.VT - 20, e1 - e0, B.H + B.VT + 300); } }
    beams(M, g, ox); if (S.gear) { belt(g, ox, S.gear[2], S.gear[4], S.gear[2].on); belt(g, ox, S.gear[4], S.gear[5], S.gear[4].on); belt(g, ox, S.gear[6], S.gear[7], S.gear[6].on); belt(g, ox, S.gear[7], S.gear[8], S.gear[7].on); }
    /* lamps on a wire over the ledges, and along the clockwork */
    LAMPS.forEach(function (q) { x = q[0] - ox; if (x < -20 || x > W0 + 20) return; line(g, '#1b1220', x, q[1] - 40, x, q[1] - 3, 1); lamp(g, Math.round(x), q[1], true); });
    gone(M, g, ox); CW.forEach(function (q, i) { if (q.lost) return; x = Math.round(q.x - ox); if (x < -60 || x > W0 + 60) return; y = Math.round(q.y - q.R - 52); line(g, '#1b1220', x, y - 60, x, y - 3, 1); lamp(g, x, y, i === 0 || S.gear[i].on, true); });
    demo(M, g, ox);
  }
  var S9 = function (M) { return M.s.ride && M.s.ride.w === M.s.big; };
  /* where the third wheel was: an axle, the clean shape that it left, and a tag */
  function gone(M, g, ox) {
    var q = CW[3], x = Math.round(q.x - ox), y = Math.round(q.y), i, sw; if (x < -50 || x > F.B.W + 50) return; for (i = 0; i < 30; i++) if ((i + Math.floor(F.B.frame / 10)) % 3) R(g, S9(M) ? '#ffe27a' : '#a88458', x + Math.sin(i / 30 * TAU) * q.R - 1, y - Math.cos(i / 30 * TAU) * q.R - 1, 2, 2);
    disc(g, O, x, y, 7); disc(g, '#6a5464', x, y, 6); disc(g, '#8c7484', x - 1, y - 1, 3); sw = Math.sin(F.B.frame / 40) * 2; line(g, O, x, y + 5, x + sw, y + 17, 1); g.save(); g.translate(Math.round(x + sw), y + 23); g.rotate(sw * 0.05); R(g, O, -17, -7, 34, 15); R(g, '#fff0cc', -16, -6, 32, 13); R(g, '#c8a878', -16, 5, 32, 2); F.text(g, 'LOST', 0, 0, '#96283a', 10, false); g.restore();
  }
  function belt(g, ox, a, b, on) { if (!F.seen(Math.min(a.x, b.x) - 60, Math.abs(b.x - a.x) + 120)) return; var an = Math.atan2(b.y - a.y, b.x - a.x), nx = -Math.sin(an) * 9, ny = Math.cos(an) * 9, n = 26, i, u; for (var s = -1; s < 2; s += 2) { line(g, O, a.x + nx * s - ox, a.y + ny * s - 1, b.x + nx * s - ox, b.y + ny * s - 1, 4); line(g, on ? '#a86a3a' : '#54404c', a.x + nx * s - ox + 1, a.y + ny * s, b.x + nx * s - ox + 1, b.y + ny * s, 2); for (i = 0; i < n; i++) { u = (i + (on ? (a.rot * a.R * s / 40) % 1 + 1 : 0)) / n % 1; R(g, on ? '#ffe0a0' : '#7a6670', a.x + (b.x - a.x) * u + nx * s - ox, a.y + (b.y - a.y) * u + ny * s, 2, 2); } } }
  /* what the holes sit in: old timber */
  function beams(M, g, ox) {
    var S = M.s; S.holes.forEach(function (q, i) { if (i === 8) return; if (!F.seen(q.x - 30, 60)) return; var x = Math.round(q.x - ox), top = i < 1 ? -60 : q.y - 150, bot = i < 1 ? 192 : i === 1 ? 80 : i === 2 ? -48 : i === 3 ? -176 : q.y + 60; if (i > 4) { top = -272; bot = q.y + 10; } R(g, O, x - 7, top, 14, bot - top); R(g, '#4a3650', x - 6, top, 12, bot - top); R(g, '#665070', x - 6, top, 3, bot - top); R(g, '#36263e', x + 3, top, 3, bot - top); for (var y = top + 14; y < bot; y += 34) R(g, '#36263e', x - 6, y, 12, 1);
      disc(g, O, x, q.y, 12); disc(g, '#8a6a4a', x, q.y, 11); disc(g, '#b8906a', x - 1, q.y - 1, 9); });
  }
  /* on Dad's ledge a drawing board on two legs, and on it, small, Same goes round and round: over, under, over */
  function demo(M, g, ox) {
    var X = 101.4 * T, Y = -232, Z = 0.62, W2 = 78, H2 = 27, i, k; if (!F.seen(X - W2, W2 * 2)) return; var B = F.B, x = Math.round(X - ox), Q = [[-48 * Z, 30 * Z, 'pot', 1], [0, 18 * Z, 'jar', -1], [48 * Z, 30 * Z, 'pot', 1]], v = B.frame * 0.7;
    for (i = -1; i < 2; i += 2) { R(g, O, x + i * 40 - 4, Y + H2, 8, -176 - Y - H2); R(g, '#6a4a3a', x + i * 40 - 3, Y + H2, 6, -176 - Y - H2); R(g, '#8a6448', x + i * 40 - 3, Y + H2, 2, -176 - Y - H2); }
    R(g, O, x - 57, Y - H2 - 4, 114, H2 * 2 + 8); R(g, '#8a6448', x - 56, Y - H2 - 3, 112, H2 * 2 + 6); R(g, '#b08a5a', x - 56, Y - H2 - 3, 112, 1); R(g, '#20403e', x - 53, Y - H2, 106, H2 * 2); R(g, '#2a524c', x - 53, Y - H2, 106, 2);
    g.save(); g.globalAlpha = 0.72; Q.forEach(function (q) { var m = wheelPic(q[2], KIND[q[2]].R), z = q[1] / KIND[q[2]].R; g.save(); g.translate(Math.round(x + q[0]), Y); g.rotate(q[3] * v / q[1]); g.scale(z, z); g.drawImage(m, -m.width / 2, -m.height / 2); g.restore(); R(g, '#20403e', x + q[0] - 2, Y - 2, 4, 4); }); g.restore();
    /* the way he goes, in chalk, and he himself */
    var path = demo.p; if (!path) { path = demo.p = []; var add = function (q, a0, a1) { var n = Math.max(2, Math.round(Math.abs(a1 - a0) / 57.3 * (q[1] + 3))); for (i = 0; i < n; i++) { k = (a0 + (a1 - a0) * i / n) / 57.3; path.push([q[0] + Math.sin(k) * (q[1] + 2), Y - Math.cos(k) * (q[1] + 2), k]); } }; add(Q[0], -90, 72); add(Q[1], 290, 70); add(Q[2], -72, 110); path.top = path.length; }
    var f = Math.floor(v) % (path.length + 26); for (i = 0; i < path.length; i += 4) R(g, i < f ? '#fff6c0' : '#8fb8a8', x + path[i][0], path[i][1], 2, 2);
    if (f < path.length) { var q = path[f]; g.save(); g.beginPath(); g.rect(x - 53, Y - H2, 106, H2 * 2); g.clip(); g.translate(Math.round(x + q[0]), Math.round(q[1])); g.rotate(q[2]); g.scale(0.5, 0.5); F.sameDraw(g, 0, 0, { sq: 0, face: 1, up: 0, g: 1, t: B.frame, ear: 0, scarf: 1 }); g.restore(); }
  }
  function wheelDraw(g, w, ox) {
    if (!F.seen(w.x - w.R - 8, w.R * 2 + 16)) return; var x = Math.round(w.x - ox), y = Math.round(w.y), lit = w.gear ? w.on : 1, m = wheelPic(w.k, w.R, lit), j = w.hit > 0 ? Math.sin(w.hit * 1.6) * w.hit / 6 : 0, z = w.pop > 0 ? 1 + Math.sin(w.pop / 12 * PI) * 0.18 : 1;
    if (w.thr && !w.nb.length && w.v > 0.5) { g.globalAlpha = 0.5; for (var i = 0; i < 3; i++) { var a = w.rot * 1.6 + i * TAU / 3; for (var k = 0; k < 9; k++) R(g, '#fff6d0', x + Math.sin(a - w.dir * k * 0.07) * (w.R + 5) - 1, y - Math.cos(a - w.dir * k * 0.07) * (w.R + 5) - 1, 2, 2); } g.globalAlpha = 1; }
    g.save(); g.translate(x + j, y); g.scale(z, z); g.rotate(w.rot); g.drawImage(m, -m.width / 2, -m.height / 2); g.restore();
    if (w.gear && !w.thr) { disc(g, O, x, y, w.hub ? 12 : 7); disc(g, lit ? '#dc9c3c' : '#6a5464', x, y, w.hub ? 11 : 6); disc(g, lit ? '#ffe6a0' : '#8c7484', x - 1, y - 1, w.hub ? 7 : 3); if (w.hub) { R(g, O, x - 13, y - 9, 26, 7); R(g, lit ? '#ffd880' : '#8c7484', x - 12, y - 8, 24, 5); } } else g.drawImage(sockPic(0), x - 9, y - 9);
  }
  function mid(M, g, ox) {
    var S = M.s, B = F.B, t = M.held[0], P = B.P; pools(g, ox); S.W.forEach(function (w) { wheelDraw(g, w, ox); });
    S.holes.forEach(function (q) { if (q.w || !F.seen(q.x - 60, 120)) return; var x = Math.round(q.x - ox), y = Math.round(q.y), near = t && (t.k === 'socket' ? !q.sock : q.sock) && Math.abs(P.x - q.x) < 270 && Math.abs(P.y - q.y) < 150, r = 13 + Math.sin(B.frame / 7) * 2;
      if (q.sock) { var z = q.pop > 0 ? Math.sin(q.pop) * 2 : 0; g.drawImage(sockPic(0), x - 9 + z, y - 9); } else F.poly(g, '#1b1220', [[x - 6, y], [x - 3, y - 5], [x + 3, y - 5], [x + 6, y], [x + 3, y + 5], [x - 3, y + 5]]);
      if (q.last) { for (var i = 0; i < 20; i++) if ((i + Math.floor(B.frame / 8)) % 2) R(g, '#ffe27a', x + Math.sin(i / 20 * TAU) * 34 - 1, y - Math.cos(i / 20 * TAU) * 34 - 1, 3, 3); }
      if (near) for (var k = 0; k < 12; k++) if ((k + Math.floor(B.frame / 6)) % 3) R(g, '#ffe27a', x + Math.sin(k / 12 * TAU) * r - 1, y - Math.cos(k / 12 * TAU) * r - 1, 2, 2); });
    S.roll.forEach(function (q) { q.rot += (q.p.x - q.x) * 0.12 / q.R; var m = wheelPic(q.k, q.R); g.save(); g.translate(Math.round(q.x - ox), Math.round(q.y)); g.rotate(q.rot); g.drawImage(m, -m.width / 2, -m.height / 2); g.restore(); });
  }
  function over(M, g, ox) {
    var S = M.s, B = F.B, P = B.P, i, t = M.held[0], mini = function (x, y) { var c = sockPic(0); g.drawImage(c, 0, 0, c.width, c.height, Math.round(x - ox) - 5, Math.round(y) - 5, 10, 10); };
    if (S.pick) S.pick.forEach(function (q) { var u = q.t / 22; mini(q.x0 + (q.x1 - q.x0) * u, q.y - 4 - Math.sin(u * PI * 0.8) * 26); }); if (S.spill) S.spill.forEach(function (q) { if (!(q.w > 0)) mini(q.x, q.y); });
    /* how big it'll be over there: a ring round the hole that it flies to */
    if (t && t.k !== 'socket' && !M.noKick && !B.L.cleared) { var a = F.aim(); M.run.aim(M, a, t); var K = F.KINDS[t.k], f = { k: t.k, me: t, x: a.x, y: a.y, vx: a.vx, vy: a.vy, w: K.w, h: K.h, go: 0 }, e = null, n = 0; while (!e && n++ < 90) e = F.step(M, f, 3); if (e && e.how === 'target') { var q = S.holes.find(function (z) { return z.tw === e.at; }), r = KIND[t.k].R, no = q && S.W.some(function (z) { return Math.hypot(z.x - q.x, z.y - q.y) < z.R + r - 7; }); if (q) for (i = 0; i < r; i++) if ((i + Math.floor(B.frame / 5)) % 3) R(g, no ? '#ff8a8a' : '#fff6c0', q.x - ox + Math.sin(i / r * TAU) * r - 1, q.y - Math.cos(i / r * TAU) * r - 1, 2, 2); } }
    /* the dots: where he'd go if he let go now */
    if (S.ride && !S.sq && !P.dead) {
      var w = S.ride.w, v = shot(w, S.ride.a), x = P.x + 5, y = P.y + 8, vx = v[0], vy = v[1], end = null; if (w.thr && !w.nb.length || w.gear || S.ride.t > 12) {
        for (i = 0; i < 70 && !end; i++) { vy = Math.min(9, vy + (vy < 0 ? 0.42 : 0.66)); x += vx; y += vy; if (boxed(x, y)) { end = vy > 0 && full(x, y + 10) ? 'ok' : 'no'; } else if (i > 14) for (var j = 0; j < S.W.length; j++) if (S.W[j] !== w && Math.hypot(S.W[j].x - x, S.W[j].y - y) < S.W[j].R + BODY) end = 'ok'; if ((i + Math.floor(B.frame / 3)) % 4 === 0) { R(g, 'rgba(24,10,36,.75)', x - ox - 2, y - 2, 5, 5); R(g, '#fff6c0', x - ox - 1, y - 1, 3, 3); } }
        if (end === 'ok') { g.globalAlpha = 0.9; for (i = 0; i < 10; i++) if ((i + Math.floor(B.frame / 6)) % 2) R(g, '#8ff0a8', x - ox + Math.sin(i / 10 * TAU) * 8 - 1, y - Math.cos(i / 10 * TAU) * 8 - 1, 3, 3); g.globalAlpha = 1; if (S.missG > 1 && w.gear && w !== S.big) F.keyTag(g, P.x + 5 - ox, P.y - 34, 'NOW', 'JUMP'); } }
    }
    if (S.ride && !S.sq && S.ride.w === S.big && S.big.on) { var an = S.ride.a * 57.3; if (an > 12 && an < 78) F.keyTag(g, P.x + 5 - ox, P.y - 34, 'ACROSS', 'JUMP'); else if (S.laps > (an < 0 ? 0 : 1) && !S.goldOff && an > -62 && an <= 12) F.keyTag(g, P.x + 5 - ox, P.y - 34, 'THROUGH', 'DOWN'); var sb = document.getElementById('slamBtn'); if (sb) sb.hidden = false; }
    else if (S.ride && !S.sq && !S.fast && S.lit > 5 && S.ride.w.gear && P.x < 184 * T) F.keyTag(g, P.x + 5 - ox, P.y - 34, 'FASTER');
    if (S.big.on && F.seen(S.big.x - 30, 60) && !S.goldOff) B.glowDisc(S.big.x - ox, S.big.y - 16, 24, '#ffd84a', 0.5);
    /* a wheel that he has set going from the wrong side */
    if (!M.held.length && P.onGround && !S.ride) S.W.forEach(function (z) { if (!z.gear && z.hole < 5 && z.dir < 0 && z.x > P.x && z.x - P.x < z.R + 56 && Math.abs(z.y - P.y - 8) < z.R + 30) F.keyTag(g, P.x + 5 - ox, P.y - 26, 'OTHER WAY'); });
    /* near a train that he has built, with nothing in his hands: he can take it down again */
    if (!M.held.length && P.onGround && P.x > 119 * T && P.x < 126 * T && !S.ride && wrong(S)) F.keyTag(g, P.x + 5 - ox, P.y - 26, 'TAKE IT DOWN');
  }

  KinanLevels.register({
    id: 'lab-w19-4', world: 0, name: 'THE TEN MILLIMETRE MINE', theme: 500, up: 46, song: 'space',
    spawn: { col: 3, row: 4 },
    areas: [{
      id: 'moon', name: 'THE TEN MILLIMETRE MINE', cols: W, heights: h, solid: solid,
      s2checkpoints: [[45, -4], [63, -12], [95, -12], [145, -13], [187, -18]],
      candles: [[5, 3], [6, 3], [7, 3]], tiles: {}, goldenCandle: { col: 306, row: 5 },
      moon: {
        cues: CUES, len: 246, cap: 4, max: 9, far: [0.2, 0.26], hue: 'night', same: false,
        piles: [[8, 4, 'socket', 1], [11, 4, 'bike', 1], [27, 4, 'socket', 1], [30, 4, 'bike', 1], [47, -4, 'socket', 1], [49, -4, 'jar', 1], [67, -12, 'bike', 1], [108, -12, 'bike', 1], [113, -12, 'bike', 1], [119, -15, 'jar', 1], [148, -13, 'pot', 1]],
        fam: [['dad', 6, 4, 1], ['dad', 97, -12], ['dad', 230, -30, -1]],
        signs: [[1, 4, '10 MM|MINE']], hints: []
      },
      talk: talk,
      goal: { col: 234, row: -30 }
    }]
  });
})();
