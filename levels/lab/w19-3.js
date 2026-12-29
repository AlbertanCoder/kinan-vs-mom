/* ============================================================================
   WORLD 19, THE LOST AND FOUND, LEVEL 3: COUCH CUSHION CANYON
   Couch cushions don't stick, they pile up, and a pile throws him: one 5 tiles up, two 8, three 12 (and a bit), four to the ceiling.
     the way down    into a very big couch. It throws him back out. DOWN goes in deeper and comes out higher
     A  one          kick it to the wall, jump on it
     B  two          the second one hops on top of the first
     C  the hole     two at the edge: up is also across. Whoever puts the third one on top gets to the teddy bear up there
     C2 the niche    a low wall: along the floor they stop in front of it. So jump, and kick over it
     D  three        and a couch on ropes that comes down on the place every 8 beats
     E  the lift     the same couch, but now he builds his pile ON it
     F  one more     he knocks, and the pipe gives him eleven couches. They stand in the way
     G  four         his three, and Same's, three beats later. Up to the ceiling, along it on his feet, DOWN:
                     through ten couches onto the eleventh, all of them flat, and then all of them let go at once
   The golden candle: inside couch eleven, so back down again.
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, W = 246, CUES = 194, h = [], c;
  var TW0 = 163, TW1 = 166, TWX = 165 * T, TOP0 = -16, FLOOR = 192, PIPE = 2464;                       /* the tower of eleven, and the mouth of the pipe */
  for (c = 0; c < W; c++) h.push(c >= 70 && c < 78 ? null : 192);
  var C = [], put = function (c, r) { C.push([c, r]); }, row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) put(k, r); }, up = function (c, r0, n, s) { for (var k = 0; k < n; k++) put(c, r0 - k * (s || 2)); };
  row(8, 13, -5, 1); put(17, -3); put(18, -1); put(19, 2); up(20, 5, 4, 2); up(20, -5, 3, 2); up(41, 9, 3, 2); row(48, 54, 6); up(59, 4, 3, 2); row(62, 67, -2, 1); put(70, -5); put(72, -7); put(74, -8); put(76, -7); put(78, -5);
  put(89, 0); put(90, 3); put(89, 6); put(90, 9); put(94, 8); put(95, 7); up(97, 9, 3, 2); put(98, 3); put(100, 3); row(73, 76, -14, 1); row(73, 76, -15, 1); put(72, -9); put(72, -11); up(110, 8, 5, 2); row(114, 119, -1); up(126, -8, 5, 2); row(130, 137, -18); up(144, -10, 10, 2); row(151, 161, -4); up(165, -6, 4, 2); put(166, -16); put(168, -18); put(170, -17); row(172, 179, -13);
  var talk = F.AT(CUES, [
    ['DAD', 'Last one down is a throw pillow!', 1.7],
    ['KINAN', 'One more!', 0.9],
    ['KINAN', 'ONE more!', 0.9],
    ['KINAN', 'I said ONE!', 1.4],
    ['DAD', 'There\'s a SANDWICH in here!', 1.8],
    ['MOM', 'ROBIN.', 1.1],
    ['KINAN', 'No, that\'s not... Okay. Never mind.', 1.9],
    ['KINAN', 'I\'ll tell you when I get there.', 1.7],
    ['DAD', 'Three cushions, buddy! Two\'s a nap!', 1.9],
    ['DAD', 'It was a good sandwich.', 1.9],
    ['SHAD', 'Kick all three, bud. Then give Same a second.', 2.2],
    ['SAME', 'SAME!', 0.7],
    ['SHAD', 'Over the wall, bud! Jump, then kick!', 1.9]
  ]);

  /* ---- CUSHIONS: they slide, they hop on top, they pile up ---- */
  var V = [0, 8.5, 10.25, 12.35, 15.4], TH = 10, B = function () { return F.B; };
  F.kind('seat', { w: 30, h: 10, stick: false, draw: function (g, t, x, y) { g.drawImage(seatPic(t.by || t.teal ? 6 : t.c | 0), x - 16, y - 6); } });
  var SEATS = [['#f2b63a', '#ffe08a', '#b8741f'], ['#ef7a4a', '#ffb48a', '#a8442c'], ['#e8588a', '#ffa0c0', '#a03060'], 0, 0, 0, ['#38b8c8', '#a4f0f0', '#1c7088']];
  var seatPic = function (h) { return F.pic('w193seat' + h, 30, 11, function (g) { var c = SEATS[h] || SEATS[0], R = F.R; R(g, c[0], 2, 0, 26, 11); R(g, c[0], 0, 2, 30, 7); R(g, c[1], 2, 0, 26, 2); R(g, c[1], 1, 2, 5, 1); R(g, c[2], 1, 8, 28, 1); R(g, c[2], 2, 9, 26, 2); R(g, c[1], 0, 5, 30, 1); R(g, c[2], 0, 6, 30, 1); for (var i = 5; i < 28; i += 5) R(g, c[2], i, 2, 1, 2); R(g, '#fff6d8', 0, 1, 2, 2); R(g, '#fff6d8', 28, 1, 2, 2); }); };
  /* the floor under a point: the ground, or the seat of a couch on ropes */
  function under(S, x, y) {
    var G = B(), r = Math.floor(y / T), c = Math.floor(x / T), k, gy = 9999, on = null; for (k = 0; k < 40; k++) if (G.solid(c, r + k)) { gy = (r + k) * T; break; }
    S.lifts.forEach(function (L) { if (!L.grump && x > L.x + 2 && x < L.x + L.w - 2 && y <= L.y + 26 && L.y < gy) { gy = L.y; on = L; } }); return { y: gy, on: on };
  }
  var pileNear = function (S, x, y, d) { return S.piles.find(function (p) { return Math.abs(p.x - x) < d && y > p.y - p.a.length * TH - 14 && y < p.y + 8; }); };
  /* one frame of a cushion on its way. Returns null, or 'rest', { pile } or 'lost' */
  function fly(S, t) {
    var G = B(), d = t.vx < 0 ? -1 : 1, u, p;
    if (t.air) {
      t.vy += 0.34; t.x += t.vx; t.y += t.vy;
      if (G.solid(Math.floor((t.x + d * 15) / T), Math.floor(t.y / T))) { t.x = d > 0 ? Math.floor((t.x + 15) / T) * T - 15 : Math.floor((t.x - 15) / T) * T + T + 15; t.vx = 0; }
      if (t.vy > 0) { p = S.piles.find(function (q) { return Math.abs(q.x - t.x) < 24 && t.y + 5 >= q.y - q.a.length * TH && t.y - t.vy < q.y - q.a.length * TH + 6; }); if (p) return { pile: p };
        u = under(S, t.x, t.y - 4); if (t.y + 5 >= u.y) { t.y = u.y - 5; t.air = 0; t.on = u.on; t.vx *= 0.7; t.bump = 1; } if (t.y > 330) return 'lost'; }
      return null;
    }
    if (t.on) t.y = t.on.y - 5; u = under(S, t.x + d * 13, t.y - 22);
    if (S.lifts.some(function (L) { return L.grump && L.y + 26 > t.y && t.x + d * 15 + t.vx > L.x - 2 && t.x + d * 15 + t.vx < L.x + L.w + 2; })) return 'rest';                                    /* against the side of the red one */
    if (G.solid(Math.floor((t.x + d * 15 + t.vx) / T), Math.floor(t.y / T))) { t.x = d > 0 ? Math.floor((t.x + 15 + t.vx) / T) * T - 15 : Math.floor((t.x - 15 + t.vx) / T) * T + T + 15; return 'rest'; }
    if (u.y > t.y + 16) return 'rest';                                                                /* at the edge it stops all by itself */
    if (u.y < t.y - 2) { t.y = u.y - 5; t.x += d * 6; } if (u.on) t.on = u.on;                                          /* up onto the seat of a couch */
    p = pileNear(S, t.x + d * 8, t.y, 26); if (p) return { pile: p };
    t.x += t.vx; t.vx *= 0.94; return Math.abs(t.vx) < 0.45 ? 'rest' : null;
  }
  function shotOf() { var P = B().P, d = P.face || 1; return P.onGround ? { x: P.x + 5 + d * 6, y: P.y + P.h - 5, vx: d * 8.4, vy: 0, air: 0, d: d } : { x: P.x + 5 + d * 4, y: P.y + 8, vx: d * 4.6, vy: -4.4, air: 1, d: d }; }
  function launch(M, t, q) { t.k = 'seat'; t.st = 'go'; t.t = 0; t.on = null; t.pile = null; t.x = q.x; t.y = q.y; t.vx = q.vx; t.vy = q.vy; t.air = q.air; for (var d = t.vx < 0 ? -1 : 1, n = 0; n < 24 && B().solid(Math.floor((t.x + d * 15) / T), Math.floor(t.y / T)); n++) t.x -= d; t.w = 30; t.h = 10; F.tone(t.by ? 420 : 300, 0.12, 'triangle', t.by ? 0.05 : 0.09, t.by ? 760 : 620); B().dust(q.x, q.y + 4, 3, 'rgba(255,240,220,.8)'); }
  function join(M, t, p, x) {
    var S = M.s; if (!p) { p = S.piles.find(function (q) { return Math.abs(q.x - x) < 24 && Math.abs(q.y - t.y - 5) < 8; }); } if (!p) { p = { x: x, y: t.y + 5, on: t.on, a: [], sq: 0, sv: 0 }; S.piles.push(p); }
    t.st = 'hop'; t.t = 0; t.x0 = t.x; t.y0 = t.y; t.pile = p; p.a.push(t); t.i = p.a.length - 1;
  }
  function leave(M, t) { var S = M.s, p = t.pile; if (!p) return; p.a.splice(p.a.indexOf(t), 1); p.a.forEach(function (q, i) { q.i = i; }); t.pile = null; if (!p.a.length) S.piles.splice(S.piles.indexOf(p), 1); }
  function home(M, t) { leave(M, t); if (t.by) { t.st = 'home'; t.t = 0; t.x0 = t.x; t.y0 = t.y; } else F.back(M, t); }
  function noPile(M, p) { p.a.slice().forEach(function (t) { home(M, t); }); }
  var topOf = function (p) { return p.y - p.a.filter(function (t) { return t.st === 'pile'; }).length * TH; };
  /* thrown: v up, and he turns over */
  function thrown(M, v, turn) { var P = B().P; P.slam = null; P.vy = -v; P.onGround = false; P.springy = true; P.cuttable = false; P.rideM = null; P.stretch = 10; P.coyote = 0; B().input.jumpBuf = 0; M.s.turn = turn || 0; M.s.tt = 0; M.gy = P.y + P.h; }
  var boing = function (n) { F.tone(150 + n * 40, 0.3, 'triangle', 0.13, 420 + n * 190); F.tone(300 + n * 60, 0.16, 'square', 0.03, 700 + n * 200); B().haptic(10 + n * 5); };

  /* ---- A COUCH ON ROPES ---- */
  function lift(M, base, o) {
    var L = { x: (base + o.c) * T, w: 96, y: o.lo - o.hi, y0: o.lo - o.hi, lo: o.lo - 20, hi: o.hi, st: 'hang', t: o.t0 || 0, v: 0, hang: o.hang, sit: o.sit, rise: o.rise, hue: o.hue, grump: o.grump, sq: 0 };
    L.y = L.lo - L.hi; L.pad = { kind: 'pad', ride: 'moon', own: true, x: L.x + 2, y: L.y, w: 92, h: 6, dx: 0, dy: 0, off: !!o.grump, f: function (m) { m.y = L.y; } }; M.tw.movers.push(L.pad); M.tw.on = true; M.s.lifts.push(L);
  }
  function liftTick(M, L) {
    var S = M.s, G = B(), P = G.P, slow = G.easy ? 1.45 : 1, near = Math.abs(P.x - L.x - 48) < 260; L.t++; if (L.sq > 0) L.sq--; if (L.mad > 0) L.mad--;
    if (L.st === 'hang') { if (L.t === Math.round(L.hang * slow) - 30 && near) { F.tone(240, 0.12, 'sawtooth', 0.025, 200); F.tone(200, 0.12, 'sawtooth', 0.025, 170); } if (L.t > L.hang * slow) { L.st = 'fall'; L.t = 0; L.v = 0; } }
    else if (L.st === 'fall') {
      L.v = Math.min(L.hi > 120 ? 9 : 5, L.v + (L.hi > 120 ? 0.7 : 0.35)); var y1 = L.y + 26; L.y += L.v;
      if (!P.dead && P.x + 10 > L.x + 5 && P.x < L.x + L.w - 5 && P.y + P.h > y1 + 1 && P.y < L.y + 26 && P.inv <= 0 && !S.ceil) { G.hurt({ x: P.x < L.x + 43 ? P.x + 20 : P.x - 10, y: P.y }); P.squash = 14; F.say(P.x + 5, P.y - 16, 'OOF!', '#ffb4a0', 40); }
      S.piles.slice().forEach(function (p) { if (p.on !== L && p.x > L.x - 8 && p.x < L.x + L.w + 8 && L.y + 26 > topOf(p) && p.y > L.y) { F.say(p.x, p.y - 34, 'PFFFFT!', '#ffe0b0', 50); F.tone(300, 0.4, 'sawtooth', 0.03, 70); noPile(M, p); } });
      if (L.y >= L.lo) { L.y = L.lo; L.st = 'sit'; L.t = 0; L.sq = 12; if (near) { G.SFX.thud(); G.shake(2); for (var i = 0; i < 6; i++) G.dust(L.x + i * 19, L.lo + 20, 2, 'rgba(255,240,220,.8)'); } }
    }
    else if (L.st === 'sit') { if (L.t > L.sit * slow) { L.st = 'rise'; L.t = 0; } }
    else { L.y = L.lo - L.hi * Math.min(1, L.t / (L.rise * slow)); if (near && L.t % 12 === 0) F.tone(130 + L.t, 0.05, 'square', 0.012); if (L.t >= L.rise * slow) { L.st = 'hang'; L.t = 0; } }
  }

  /* ---- THE TOWER OF ELEVEN ---- */
  var cell = function (c, r, v) { var L = B().L, w = Math.round(L.g.length / (15 + (L.up | 0))); L.g[(r + (L.up | 0)) * L.w + c] = v; };
  function towerSolid(S, rows) { for (var r = -1; r < 12; r++) for (var c = TW0; c <= TW1; c++) cell(S.base + c, r, r >= 12 - rows ? 1 : 0); }
  var PITCH = (FLOOR - TOP0) / 11, FLAT = 5;
  function towerTick(M) {
    var S = M.s, G = B(), P = G.P, W0 = S.w, x0 = W0.x - 32, i, q; if (!W0.st) return; W0.t++;
    if (W0.st === 'come') {
      if (W0.t === W0.next && W0.out < 11) { q = { i: W0.out, t: 0, hue: W0.out }; W0.fly.push(q); W0.out++; W0.next = W0.t + Math.max(8, 30 - W0.out * 3); M.pipe.shake = 12; S.bulge.push(0); F.tone(160 + W0.out * 22, 0.14, 'sine', 0.13, 420 + W0.out * 30); }
      W0.fly.forEach(function (q) { q.t++; if (q.t === 34) { W0.n++; towerSolid(S, Math.floor(W0.n * PITCH / T)); if (P.x + 10 > x0 && P.x < x0 + 64) { P.x = x0 - 12; P.vx = -2; } W0.sq = 7; G.SFX.thud(); G.dust(W0.x - 26, FLOOR - W0.n * PITCH + 16, 3, 'rgba(255,240,220,.8)'); G.dust(W0.x + 26, FLOOR - W0.n * PITCH + 16, 3, 'rgba(255,240,220,.8)'); F.say(W0.x - 44, FLOOR - W0.n * PITCH + 8, String(W0.n), '#ffe27a', 26, 12); } });
      W0.fly = W0.fly.filter(function (q) { return q.t < 34; });
      if (W0.n === 11 && !W0.fly.length) { W0.st = 'stand'; W0.t = 0; F.soon(3, 4, 5); }
      if (W0.sq > 0) W0.sq--; return;
    }
    if (W0.sq > 0) W0.sq--;
    if (W0.st === 'stand') {
      if (W0.t === 40) for (i = 0; i < 9; i++) F.tone(900 + (i * 377) % 700, 0.05, 'triangle', 0.05 - i * 0.003), 0;                                      /* somebody's laughing in the pipe */
      if (W0.t > 30 && W0.t < 120 && W0.t % 7 === 0) { F.tone(700 + (W0.t * 97) % 900, 0.05, 'triangle', 0.045); M.pipe.shake = 6; if (W0.t % 28 === 0) F.say(PIPE + (W0.t % 3) * 8, 96, 'HEE HEE', '#c79bff', 34, 11); }
      if (W0.t === 150) { S.sc = 'come'; S.sct = 0; }
      /* DOWN, from up there */
      if (P.slam && Math.abs(P.x + 5 - W0.x) < 34 && P.y + P.h < TOP0 + 6 && P.y + P.h > -80 && !P.dead) { W0.st = 'plunge'; W0.t = 0; W0.top = P.y + P.h; W0.k = 0; S.ceil = 0; if (P.slam === 'drop') W0.t = 12; W0.x1 = P.x; }
    } else if (W0.st === 'plunge') {
      if (W0.t < 12) { P.vx = 0; return; }
      P.slam = null; if (W0.t === 12 || !W0.go) { W0.go = 1; towerSolid(S, 0); G.SFX.slamSpin(); } W0.top += 8.4; P.x += (W0.x - 5 - P.x) * 0.3; P.vx = 0;
      var k = Math.min(10, Math.floor((W0.top - TOP0) / ((FLOOR - 11 * FLAT - TOP0) / 10.6)) + 1); if (W0.top < TOP0) k = 0;
      while (W0.k < k) { W0.k++; F.say(W0.x + (W0.k % 2 ? -46 : 46), W0.top - 4, String(W0.k), '#ffe27a', 34, 14 + W0.k); F.tone(200 + W0.k * 55, 0.12, 'square', 0.05, 90 + W0.k * 40); G.SFX.stomp(); G.freeze(2); G.shake(2); for (i = 0; i < 6; i++) feather(S, W0.x + (i % 2 ? 34 : -34), W0.top + 6, i % 2 ? 1 : -1); if (W0.k === 6 && S.dad) F.say(W0.x - 40, W0.top - 22, 'HEY!', '#ffd0a0', 40); }
      if (W0.top >= FLOOR - 11 * FLAT) { W0.top = FLOOR - 11 * FLAT; W0.st = 'hold'; W0.t = 0; G.SFX.slam(); G.shake(5); G.haptic(40); }
      P.y = W0.top - P.h; P.vy = 0; P.onGround = false;
    } else if (W0.st === 'hold') {
      P.x = W0.x - 5; P.vx = 0; P.vy = 0; P.y = W0.top - P.h + Math.sin(W0.t * 2.4) * Math.min(2, W0.t / 10); P.onGround = false; P.squash = 4; if (W0.t % 5 === 0) F.tone(90 + W0.t * 7, 0.08, 'sawtooth', 0.05);
      if (W0.t === 8) F.say(W0.x, W0.top - 44, 'ELEVEN!', '#fffbe0', 50, 22);
      if (W0.t > 34) boom(M);
    }
  }
  function boom(M) {
    var S = M.s, G = B(), W0 = S.w, i; W0.st = 'gone'; W0.t = 0; G.flash('rgba(255,244,200,.7)'); G.shake(6); G.haptic(60); G.SFX.spring(); for (i = 0; i < 5; i++) F.tone(120 * (i + 1), 0.7, 'triangle', 0.09, 420 * (i + 1));
    for (i = 1; i < 11; i++) S.fling.push({ x: W0.x + (i % 3 - 1) * 14, y: FLOOR - i * FLAT, vx: (i % 2 ? 1 : -1) * (0.6 + i * 0.22), vy: -14.6 - i * 0.62, a: 0, va: (i % 2 ? 1 : -1) * (0.05 + i % 4 * 0.03), hue: i, front: i % 3 === 0 });
    for (i = 0; i < 40; i++) feather(S, W0.x + (i % 9 - 4) * 8, FLOOR - 20 - i * 3, i % 2 ? 1 : -1, 2.6);
    S.fly = 1; S.flyT = 0; S.eleven = 1; S.gg = { x: W0.x - 34, y: FLOOR - 60, vx: -0.35, vy: -16.4 }; thrown(M, 19.6, 2); if (S.dad) { S.dad.st = 'fly'; S.dad.t = 0; } M.same && (M.same.q = []);
  }
  var feather = function (S, x, y, d, v) { if (S.fe.length > 90) S.fe.shift(); S.fe.push({ x: x, y: y, vx: d * (0.6 + (S.fe.length * 37 % 20) / 10) * (v ? 1.2 : 1), vy: -(S.fe.length * 53 % 20) / 10 * (v || 1) - 0.4, t: 0, c: S.fe.length % 3 }); };

  F.level('19-3', {
    init: function (M, a, base) {
      var S = M.s = { base: base, piles: [], lifts: [], fe: [], fling: [], shots: [], bulge: [], sc: '', turn: 0, tt: 0, big: { x: (base + 17) * T + 8, w: 112, y: FLOOR - 26, sq: 0, n: 0 }, w: { x: (base + TW0 + 2) * T, st: '', t: 0, n: 0, out: 0, next: 34, fly: [], sq: 0 }, dad: { st: '' }, miss: 0, far: 0 };
      M.noKick = 1; M.aimOff = 1;
      lift(M, base, { c: 105, lo: 192, hi: 268, hang: 112, sit: 30, rise: 50, hue: 0, grump: 1 });
      lift(M, base, { c: 122, lo: 0, hi: 96, hang: 110, sit: 78, rise: 54, hue: 1, t0: 40 });
    },
    kick: function (M, d) {
      var S = M.s, G = B(), P = G.P, Z = M.pipe;
      if (Z && S.w.st !== 'come' && Z.spots.some(function (s) { return Math.abs(s.x - (P.x + 5 + d * 12)) < 17 && P.y < s.y + 10 && P.y + 14 > Z.y; }) && !(S.w.st === 'stand' && M.held.length && P.x + 5 > PIPE + 6)) { if (Z.n < 2 && !S.w.st) F.soon(1 + Z.n); return false; }
      if (M.held.length) { var t = M.held.shift(), q = shotOf(); launch(M, t, q); M.stats.kicks++; if (S.sc === 'has' || S.sc === 'out') S.shots.push({ at: M.t + 81, q: q }); return true; }
      var p = S.piles.find(function (p) { return (p.x - P.x - 5) * d > -10 && Math.abs(p.x - P.x - 5) < 36 && Math.abs(p.y - P.y - P.h) < 30 && p.a.some(function (t) { return !t.by; }); }); if (p) { var m = p.a.filter(function (t) { return !t.by; }); F.say(p.x, topOf(p) - 14, 'POP!', '#ffe27a', 24); home(M, m[m.length - 1]); }
      return true;
    },
    answers: function () { return 3; },
    knock: function (M) {
      var S = M.s; if (!S.w.st) { S.w.st = 'come'; S.w.t = 0; M.pipe.show = 0; return true; }
      if (S.solo) { S.solo = 0; if (!S.sorry) { S.sorry = 1; F.soon(6, 7); } } return true;
    },
    again: function (M) { var S = M.s; S.ceil = 0; S.turn = 0; S.shots = []; S.sink = null; if (S.sc === 'out') S.sc = 'has'; M.things = M.things.filter(function (t) { return !(t.by && (leave(M, t), 1)); }); S.piles.slice().forEach(function (p) { noPile(M, p); }); },
    pre: function (M) {
      var S = M.s, G = B(), P = G.P, i, feet, Z = M.pipe, Q = S.big;
      M.recKick = null; S.lifts.forEach(function (L) { liftTick(M, L); }); if (S.turn) S.tt++;
      if (!S.hi && P.x > (S.base + 7) * T) { S.hi = 1; F.soon(0); }
      /* cushions on their way */
      M.things.forEach(function (t) {
        if (t.st === 'go') { var e = fly(S, t); if (t.bump) { t.bump = 0; G.dust(t.x, t.y + 5, 3, 'rgba(255,240,220,.8)'); F.tone(150, 0.08, 'triangle', 0.05, 110); } if (e === 'lost') home(M, t); else if (e === 'rest') join(M, t, null, t.x); else if (e) join(M, t, e.pile); else if (t.t % 4 === 0 && !t.air) G.dust(t.x - (t.vx > 0 ? 14 : -14), t.y + 5, 1, 'rgba(255,240,220,.6)'); }
        else if (t.st === 'hop') { var p = t.pile, u = Math.min(1, t.t / 10), ty = p.y - 5 - t.i * TH; t.x = t.x0 + (p.x - t.x0) * u; t.y = t.y0 + (ty - t.y0) * u - Math.sin(u * 3.14) * (8 + t.i * 5); if (u >= 1) { t.st = 'pile'; t.t = 0; p.sv = 1.6; p.t = 0; i = p.a.length; F.tone([330, 440, 554, 740][Math.min(3, i - 1)], 0.16, 'triangle', 0.1); M.words = M.words.filter(function (w) { return !w.count; }); F.say(p.x, p.y - i * TH - 14, ['ONE', 'TWO', 'THREE', 'FOUR!'][Math.min(3, i - 1)], i > 3 ? '#8fe8ff' : '#ffe27a', i > 3 ? 70 : 36, i > 3 ? 20 : 12); M.words[M.words.length - 1].count = 1; if (i > 3) { G.haptic(20); F.tone(988, 0.3, 'triangle', 0.08, 1480); } } }
        else if (t.st === 'home') { var k = Math.min(1, t.t / 26), s = M.same; t.x = t.x0 + (s.x - t.x0) * k; t.y = t.y0 + (s.f - 24 - t.y0) * k - Math.sin(k * 3.14) * 30; if (k >= 1) { t.st = 'gone'; S.sc = 'has'; } }
        if (t.st === 'pile' && t.by && t.t > 27 * (G.easy ? 14 : 9)) home(M, t);
      });
      /* piles: they ride on what they lie on, and they wobble */
      S.piles.forEach(function (p) { if (p.on) p.y = p.on.y; p.sv += -p.sq * 0.22; p.sv *= 0.84; p.sq += p.sv; p.a.forEach(function (t, n) { if (t.st === 'pile') { t.x = p.x + Math.sin(M.t / 9 + n) * (p.a.length > 2 ? n * 0.35 : 0); t.y = p.y - 5 - n * TH + (p.sq || 0) * (n + 1) * 0.7; } }); });
      /* what he left lying comes after him */
      if (P.onGround && !P.dead) S.piles.slice().forEach(function (p) { var d = Math.abs(p.x - P.x - 5), dy = p.y - P.y - P.h; p.away = d > 8.7 * T || Math.abs(dy) > 60 && !(p.on && dy > -120) || p.on && p.on.st === 'hang' && dy > 70 ? (p.away || 0) + 1 : 0; if (p.away > 14) { p.away = 8; var t = p.a.filter(function (t) { return !t.by; }).pop(); if (t) home(M, t); else if (p.a[0]) home(M, p.a[0]); } });
      /* he comes down on one */
      feet = P.y + P.h;
      if (S.sink) {
        var s = S.sink; s.t++; P.vy = 0; P.onGround = false; P.squash = 5; P.y = s.y() + Math.min(s.d, s.t * s.d / 4) - P.h; if (s.p) { s.p.sq = Math.min(6, s.t * 1.6); }
        if (s.t >= 6) { S.sink = null; if (s.p) { s.p.sq = 0; s.p.sv = -5; } s.go(); }
      } else if (P.vy > 0 && !P.dead && !P.onGround && !S.ceil) {
        var hit = S.piles.find(function (p) { var y = topOf(p); return y < p.y && Math.abs(P.x + 5 - p.x) < 21 && feet <= y + 7 && feet + P.vy + 0.7 >= y; });
        if (hit) { P.slam = null; G.SFX.stomp(); var n = Math.min(4, Math.round((hit.y - topOf(hit)) / TH)); S.sink = { t: 0, d: 3 + n * 2, p: hit, y: function () { return hit.on ? hit.on.y - n * TH : hit.y - n * TH; }, go: function () { if (S.w.st === 'stand' && hit.y < 0 && Math.abs(hit.x - S.w.x) < 44) { noPile(M, hit); S.w.st = 'plunge'; S.w.t = 11; S.w.top = P.y + P.h; S.w.k = 0; return; } boing(n); thrown(M, V[n], n > 2 ? 1 : 0); S.last = n; if (n === 3 && S.w.st === 'stand' && S.sc === 'has') { if (++S.far === 3) F.soon(10); } for (var i = 0; i < 3 * n; i++) feather(S, hit.x + (i % 2 ? 12 : -12), hit.y - n * 8, i % 2 ? 1 : -1); } }; }
        else if (feet <= Q.y + 8 && feet + P.vy + 0.7 >= Q.y && P.x + 10 > Q.x + 12 && P.x < Q.x + Q.w - 12) { var deep = P.slam === 'drop'; P.slam = null; Q.n++; Q.sq = 1; G.SFX.stomp(); S.sink = { t: 0, d: deep ? 13 : 7, y: function () { return Q.y; }, go: function () { boing(deep ? 4 : 2); thrown(M, deep ? 15.2 : 11.4, 1); Q.sq = -0.6; if (Q.n < 4) { coin(S, P.x, Q.y); G.addCandle(1); } } }; if (deep) { G.shake(3); F.say(P.x + 5, Q.y - 40, 'DEEP!', '#ffe27a', 40, 16); } }
        else if (S.lifts.some(function (L) { return L.grump && L.st !== 'fall' && feet <= L.y + 8 && feet + P.vy + 0.7 >= L.y && P.x + 10 > L.x + 3 && P.x < L.x + L.w - 3 && (S.gr = L); })) { S.gr.sq = 12; S.gr.mad = 50; P.y = S.gr.y - P.h; thrown(M, 7.6, 1); S.off = 26; G.SFX.stomp(); boing(1); F.say(S.gr.x + 40, S.gr.y - 40, ['OFF!', 'NO!', 'I SAID OFF!'][(S.gr.no = (S.gr.no || 0) + 1) % 3], '#ffb4a0', 46, 16); }
        else if (S.eleven && feet <= FLOOR - 16 && feet + P.vy + 0.7 >= FLOOR - 24 && Math.abs(P.x + 5 - S.w.x) < 36) { P.slam = null; S.esq = 1; G.SFX.stomp(); S.sink = { t: 0, d: 9, y: function () { return FLOOR - 24; }, go: function () { boing(4); G.SFX.spring(); S.fly = 1; S.flyT = 0; P.x = S.w.x - 5; thrown(M, 19.1, 2); S.esq = -0.6; } }; }
      }
      /* the niche: whoever only kicks along the floor hears it from Shad */
      if (P.x > (S.base + 89) * T && P.x < (S.base + 99) * T && P.y > 96) { S.nt = (S.nt || 0) + 1; if (S.nt === 400) F.soon(12); }
      /* three of them lie there, and nobody comes? Then Same adds his by himself */
      if (S.w.st === 'stand' && S.sc === 'has' && !S.shots.length && !P.dead) { var p3 = S.piles.find(function (p) { return p.y > 180 && p.x > (S.base + 151) * T && p.a.length === 3 && p.a.every(function (t) { return t.st === 'pile' && !t.by; }); }); S.w3 = p3 ? (S.w3 || 0) + 1 : 0;
        if (S.w3 > 36) { S.w3 = 0; S.sc = 'out'; var sd = M.same.x < p3.x ? 1 : -1, sx = p3.x - sd * F.clamp(Math.abs(p3.x - M.same.x), 40, 120), n3 = { by: 1, c: 6, a: 0, sq: 0, pad: { off: true } }; M.things.push(n3); launch(M, n3, { x: sx, y: FLOOR - 5, vx: sd * 8.4, vy: 0, air: 0, d: sd }); M.same.sq = 7; F.say(M.same.x, M.same.f - 36, 'SAME!', '#8fe8ff', 40); } } else S.w3 = 0;
      S.bulge = S.bulge.map(function (q) { return q + 9; }).filter(function (q) { return q < 190; });
      if (S.off > 0) { if (P.onGround || P.dead) S.off = 0; else { S.off--; P.vx = -3; } }
      Q.sq *= 0.86; S.esq = (S.esq || 0) * 0.86;
      /* out of the canyon: straight up along the wall, and over the edge */
      if (S.fly) { S.flyT++; P.springy = true; P.cuttable = false; if (P.dead || S.flyT > 14 && P.onGround) S.fly = 0; else P.vx = S.flyT < 25 ? 0 : 2.6; }
      /* the ceiling: with four he gets there, and for a moment it is his floor */
      var cy = -64, over = P.x + 9 > (S.base + 151) * T && P.x + 1 < (S.base + TW0) * T;
      if (!S.ceil && P.vy < -2.5 && over && P.y + P.vy <= cy + 2 && S.last === 4 && !P.dead) { S.ceil = 1; S.ct = 0; S.turn = 0; G.SFX.stomp(); G.shake(3); G.dust(P.x + 5, cy + 3, 7, 'rgba(255,240,220,.9)'); F.say(P.x + 5, cy + 62, 'UPSIDE DOWN!', '#8fe8ff', 60, 13); }
      if (S.ceil) { S.ct++; if (!over || P.slam || P.dead || S.ct > (G.easy ? 260 : 170)) { S.ceil = 0; if (!P.slam) { P.vy = 0.5; S.un = 14; } } else { P.vy = -3; P.springy = true; P.cuttable = false; P.onGround = false; P.y = cy; if (Math.abs(P.vx) > 0.6) { P.anim += 0.12; if (S.ct % 9 === 0) F.tone(500 + S.ct * 3, 0.05, 'triangle', 0.05); } } }
      if (S.un > 0) S.un--;
      if (S.last === 4 && P.onGround) S.last = 0;
      towerTick(M);
      /* Same's own cushion */
      if (S.sc === 'come') { S.sct++; if (S.sct === 1) { M.pipe.shake = 14; F.tone(500, 0.15, 'sine', 0.12, 1100); } if (S.sct >= 40) { S.sc = 'has'; M.same.sq = 10; F.soon(11); F.say(M.same.x, M.same.f - 44, 'PLOP!', '#8fe8ff', 46); F.tone(880, 0.12, 'square', 0.04); F.tone(1175, 0.2, 'square', 0.04); } }
      if (S.shots.length && M.t >= S.shots[0].at) { var sh = S.shots.shift(); if (S.sc === 'has' && !P.dead && S.w.st === 'stand') { S.sc = 'out'; var nt = { by: 1, c: 6, a: 0, sq: 0 }; M.things.push(nt); nt.pad = { off: true }; launch(M, nt, sh.q); M.same.sq = 7; F.say(M.same.x, M.same.f - 36, 'SAME!', '#8fe8ff', 40); } }
      /* the solo: he drums, and the pipe drums better */
      if (S.w.st === 'stand' && Z.times.length && !S.sorry) { var fresh = Z.times.filter(function (q) { return M.t - q < 700 && q > (S.w.at || 0); }).length; if (Z.beats && Z.bt <= 1 && fresh >= 4 && !S.solo) { S.solo = 1; Z.beats = [0, 8, 16, 24, 32, 48, 56, 64, 80, 86, 92, 98, 104, 120, 136, 144, 152, 168, 174, 180, 200]; } if (Z.n > 5) Z.show = 0; }
      if (S.w.st === 'stand' && S.w.t === 1) { S.w.at = M.t; }
      if (Z && !S.w.st) Z.show = 1;
      /* Dad */
      var D = S.dad; if (D.st === 'fly') { D.t++; if (D.t === 20) F.say(S.w.x - 10, -120, 'WAAAAAH!', '#ffd0a0', 60); if (D.t === 96) { D.st = 'sit'; D.t = 0; D.sq = 1; G.SFX.thud(); G.dust((S.base + 177) * T, -192, 9, 'rgba(255,240,220,.9)'); F.say((S.base + 177) * T, -240, 'POMF!', '#ffe27a', 40); } } else if (D.st === 'sit') { D.t++; D.sq *= 0.88; if (D.t === 70 || !D.said && G.L.cleared) { if (!D.said) { D.said = 1; F.soon(9); } } }
      if (S.gg && !S.gg.home) { S.gg.vy += 0.42; S.gg.x += S.gg.vx; S.gg.y += S.gg.vy; if (S.gg.vy > 0 && S.gg.y > FLOOR - 34) { S.gg.home = 1; var gi = G.gold(); if (gi && !gi.got) { gi.x = S.w.x - 6; gi.y = FLOOR - 40; } } }
      S.fling.forEach(function (q) { q.vy += 0.3; q.x += q.vx; q.y += q.vy; q.a += q.va; }); S.fling = S.fling.filter(function (q) { return q.y < 300; });
      S.fe.forEach(function (q) { q.t++; q.vx *= 0.95; q.vy = q.vy * 0.93 + 0.045; q.x += q.vx + Math.sin(q.t / 9 + q.c) * 0.3; q.y += q.vy; }); S.fe = S.fe.filter(function (q) { return q.t < 110; });
      if (S.coins) { S.coins.forEach(function (q) { q.t++; q.vy += 0.25; q.x += q.vx; q.y += q.vy; }); S.coins = S.coins.filter(function (q) { return q.t < 40; }); }
    },
    flip: function (M) { var S = M.s; if (S.ceil) return Math.min(0.5, S.ct * 0.09 + 0.05); if (S.un > 0) return S.un / 28; if (S.turn && !B().P.onGround) { var u = Math.max(0, S.tt - 8) / 24; if (u < S.turn) return u; S.turn = 0; } return 0; },
    cam: function (M, want) {
      var S = M.s, G = B(), P = G.P, x = P.x - S.base * T;
      if (S.fly) return Math.max(-28 * T, Math.min(24, P.y + Math.min(0, P.vy) * 9 - (P.vy < 0 ? 84 : 120)));
      if (S.w.st === 'plunge' || S.w.st === 'hold') return -66;
      if (x > 146 * T && x < 167 * T && P.y > -90) return P.onGround && P.y > 100 ? -14 : Math.max(-104, Math.min(-14, P.y - 44));
      if (S.sink) return G.camY;
      return null;
    },
    hall: function (M) { var S = M.s, G = B(), x = G.P.x - S.base * T; if ((S.w.st === 'come' || S.w.st === 'stand') && x > 147 * T && x < 167 * T) return Math.min((S.base + 168) * T - G.seen[1], G.P.x - 50); return null; },
    look: function (M) { var S = M.s; return { ceil: S.ceil | 0, tower: S.w.st, sc: S.sc, piles: S.piles.map(function (p) { return [Math.round(p.x), Math.round(p.y), p.a.length]; }), lifts: S.lifts.map(function (L) { return [L.st, L.t, Math.round(L.y)]; }), dad: S.dad.st, sorry: S.sorry | 0, sink: S.sink ? 1 : 0, eleven: S.eleven | 0 }; },
    sky: null, tile: tile, below: below, back: back, mid: mid, over: over
  });
  function coin(S, x, y) { S.coins = S.coins || []; for (var i = 0; i < 4; i++) S.coins.push({ x: x + i * 6 - 9, y: y - 6, vx: (i - 1.5) * 0.9, vy: -4 - i % 2, t: 0 }); }

  /* ============================================================ PICTURES ============================================================ */
  var G4 = [['#2f7a52', '#47a068', '#7cc98a', '#c4efb0', '#1d5440'], ['#357f45', '#54a656', '#8fd07a', '#d4f4a8', '#22573a'], ['#2a7468', '#3f9a84', '#74c4a4', '#bcecc8', '#1a4e4c']];
  var mixd = function (c, d) { return F.mix(c, '#16283a', d); };
  /* the canyon is made of couches: every six tiles another one, green, one on top of the other */
  function blockPic(v, dark) { return F.pic('w193b' + v + '.' + dark, 96, 32, function (g) {
    var R = F.R, C = G4[v % 3], q = [0, 0.3, 0.52, 0.7][dark], D = function (c) { return mixd(c, q); }, i;
    R(g, D(C[4]), 0, 0, 96, 32); R(g, D(C[0]), 9, 0, 78, 13); for (i = 0; i < 3; i++) { R(g, D(C[1]), 10 + i * 26, 0, 24, 11); R(g, D(C[2]), 10 + i * 26, 0, 24, 1); F.disc(g, D(C[4]), 22 + i * 26, 5, 1.2); R(g, D(C[0]), 15 + i * 26, 5, 5, 1); R(g, D(C[0]), 25 + i * 26, 5, 5, 1); }
    for (i = 0; i < 2; i++) { R(g, D(C[1]), 10 + i * 39, 14, 37, 8); R(g, D(C[2]), 10 + i * 39, 13, 37, 2); R(g, D(C[3]), 13 + i * 39, 13, 14, 1); R(g, D(C[0]), 10 + i * 39, 20, 37, 2); }
    R(g, D(C[0]), 9, 23, 78, 5); R(g, D(C[1]), 9, 23, 78, 1); for (i = 12; i < 86; i += 7) R(g, D(C[4]), i, 25, 1, 3);
    for (i = 0; i < 2; i++) { var x = i ? 86 : 0; R(g, D(C[1]), x, 5, 10, 23); R(g, D(C[2]), x + 1, 4, 8, 3); R(g, D(C[3]), x + 2, 4, 4, 1); R(g, D(C[0]), x + 7, 8, 3, 20); R(g, D(C[4]), x + (i ? 0 : 9), 7, 1, 21); }
    R(g, mixd('#3a2a2a', q), 6, 28, 4, 4); R(g, mixd('#3a2a2a', q), 86, 28, 4, 4);
    if (dark < 2) { if (v % 4 === 1) { F.disc(g, D('#ffd34a'), 47, 14, 2.4); R(g, D('#fff2a8'), 46, 12, 1, 2); } if (v % 5 === 2) { R(g, D('#2c2a38'), 60, 10, 13, 4); R(g, D('#e8505a'), 62, 11, 2, 2); R(g, D('#a8a4bc'), 66, 11, 1, 1); R(g, D('#a8a4bc'), 69, 11, 1, 1); } if (v % 7 === 3) { F.disc(g, D('#e8ecf4'), 30, 14, 2); F.disc(g, D('#d8a838'), 36, 13, 2); } if (v % 6 === 4) { R(g, D('#e87aa8'), 74, 11, 7, 3); R(g, D('#ffb0cc'), 74, 11, 7, 1); } }
  }, true); }
  var fullAt = function (x, y) { return B().tileAt(x, y) === 1; };
  function tile(M, t, tx, ty, sx, sy) {
    if (t !== 1) return false; var S = M.s, G = B(), g = G.ctx, R = F.R, c = tx - S.base;
    if (S.w.st && S.w.st !== 'gone' && c >= TW0 && c <= TW1 && ty < 12 && ty > -3) return true;
    if (c === 158 && ty === 11) {   /* a footstool: here the cushions stop, right under the start of the ceiling walk */
      var st = F.pic('w193stool', 24, 18, function (g) { F.oval(g, '#8e2a3a', 12, 9, 12, 7); R(g, '#d8504a', 0, 5, 24, 5); F.oval(g, '#f08070', 12, 4, 11, 4); F.oval(g, '#ffb8a0', 10, 3, 6, 1); F.disc(g, '#8e2a3a', 12, 4, 1); for (var i = 2; i < 24; i += 4) R(g, '#8e2a3a', i, 9, 1, 5); R(g, '#3a2430', 3, 14, 3, 4); R(g, '#3a2430', 18, 14, 3, 4); }); g.drawImage(st, sx - 5, sy - 3); return true; }
    ground(g, tx, ty, sx, sy, fullAt, G); return true;
  }
  function ground(g, tx, ty, sx, sy, full, G) {
    var R = F.R, d = 0; while (d < 9 && full(tx, ty - d - 1)) d++;
    var v = Math.abs(F.hash(Math.floor((tx + (Math.floor(ty / 2) % 2) * 3) / 6), Math.floor(ty / 2))) % 40, ox = (((tx + (Math.floor(ty / 2) % 2) * 3) % 6) + 6) % 6, dark = F.clamp(Math.floor((d + 1) / 3), 0, 3), l = !full(tx - 1, ty), r = !full(tx + 1, ty);
    g.drawImage(blockPic(v, dark), ox * T, (((ty % 2) + 2) % 2) * T, T, T, sx, sy, T, T);
    if (d === 0) {                                                                                                     /* on top: seat cushions, one beside the other */
      var k = ((tx % 3) + 3) % 3, C = G4[Math.abs(F.hash(Math.floor(tx / 3), 3)) % 3]; R(g, C[4], sx, sy + 9, T, 2); R(g, C[1], sx, sy, T, 9); R(g, C[2], sx, sy, T, 4); R(g, C[3], sx, sy, T, 2); R(g, '#f2ffd8', sx, sy, T, 1); R(g, C[0], sx, sy + 7, T, 2);
      if (k === 0) { R(g, C[4], sx, sy, 1, 9); R(g, C[2], sx + 1, sy + 4, 1, 3); } if (k === 2) R(g, C[0], sx + 14, sy + 2, 2, 6); if (k === 1) { R(g, C[0], sx + 7, sy + 4, 2, 1); }
      if (F.hash(tx, 11) % 9 === 0) { F.disc(g, '#b07a18', sx + 5, sy, 2.4); F.disc(g, '#ffd34a', sx + 5, sy - 1, 2.2); R(g, '#fff6c0', sx + 4, sy - 2, 1, 2); }
    }
    if (l) { R(g, '#8fd69a', sx, sy + (d ? 0 : 2), 2, T); R(g, '#1d5440', sx + 2, sy + (d ? 0 : 9), 1, T); } if (r) { R(g, '#1d5440', sx + 13, sy + (d ? 0 : 2), 3, T); }
    if (!full(tx, ty + 1) && ty < G.ROWS - 1) { R(g, '#173f38', sx, sy + 10, T, 6); R(g, '#47a068', sx, sy + 10, T, 1); if (tx % 3 === 0) R(g, '#7cc98a', sx + 6, sy + 12, 2, 2); }
  }
  function below(M, y, h) {
    var G = B(), g = G.ctx, ox = Math.round(G.camX), a0 = Math.floor(ox / T), a1 = Math.floor((ox + G.W) / T), last = G.ROWS - 1, c, r, f = function (x, ty) { return ty > last ? G.tileAt(F.clamp(x, 0, G.L.w - 1), last) === 1 : G.tileAt(x, ty) === 1; };
    var k = g.createLinearGradient(0, y, 0, y + Math.max(120, h)); k.addColorStop(0, '#a4b89c'); k.addColorStop(1, '#5a7a88'); g.fillStyle = k; g.fillRect(0, y, G.W, h);
    for (c = a0; c <= a1; c++) if (f(c, last)) for (r = 0; r * T < h; r++) ground(g, c, G.ROWS + r, c * T - ox, y + r * T, f, { ROWS: 9999 }); return true;
  }
  /* far away: more couches, as big as hills, and the sun is a button */
  function hillPic(k, v) { var w = [230, 300][k], h2 = 300; return F.pic('w193h' + k + v, w, h2, function (g) {
    var R = F.R, C = [['#8a6c9c', '#a882aa', '#c89cb4', '#74588c'], ['#4f7a7c', '#6a988c', '#8cb89c', '#3e6470']][k], arm = [30, 40][k], by = [34, 52][k] + v % 3 * 9, i, n = 2 + v % 2, sw = (w - arm * 2) / n;
    R(g, C[0], arm - 8, 4, w - arm * 2 + 16, h2); F.oval(g, C[0], arm + 4, 12, 14, 12); F.oval(g, C[0], w - arm - 4, 12, 14, 12); R(g, C[2], arm + 4, 0, w - arm * 2 - 8, 3);
    for (i = 0; i < n; i++) { R(g, C[1], arm + i * sw + 2, 10, sw - 4, by - 8); R(g, C[2], arm + i * sw + 4, 9, sw - 8, 2); F.disc(g, C[3], arm + i * sw + sw / 2, 10 + by / 2 - 6, 2 + k); for (var a = 0; a < 5; a++) { var an = a * 1.26 + 0.3; F.line(g, C[0], arm + i * sw + sw / 2 + Math.cos(an) * 6, 4 + by / 2 + Math.sin(an) * 4, arm + i * sw + sw / 2 + Math.cos(an) * 13, 4 + by / 2 + Math.sin(an) * 8, 1); } }
    for (i = 0; i < n; i++) { R(g, C[1], arm + i * sw + 1, by + 6, sw - 2, 20); R(g, C[2], arm + i * sw + 3, by + 4, sw - 6, 4); R(g, C[3], arm + i * sw + 1, by + 24, sw - 2, 3); }
    R(g, C[0], arm, by + 27, w - arm * 2, h2); for (i = arm + 6; i < w - arm; i += 12) R(g, C[3], i, by + 34, 1, 60);
    for (i = 0; i < 2; i++) { var x = i ? w - arm : 0; R(g, C[1], x, by - 8, arm, h2); F.oval(g, C[1], x + arm / 2, by - 8, arm / 2, 12); F.oval(g, C[2], x + arm / 2 - 2, by - 13, arm / 2 - 6, 4); F.disc(g, C[0], x + arm / 2, by - 4, 5); R(g, C[3], x + arm - 3, by, 3, h2); }
  }, true); }
  function backdrop(M, g, ox) {
    var G = B(), W = G.W, H = G.H, cy = Math.round(G.camY), VT = G.VT, top = cy - VT, u = F.clamp((cy + 420) / 420, 0, 1), i, k, n;
    var q = g.createLinearGradient(0, top, 0, cy + H); [[0, '#3c3a78'], [0.32, '#7a5a9c'], [0.62, '#e08a94'], [0.84, '#ffc89a'], [1, '#ffeab8']].forEach(function (s) { q.addColorStop(s[0], s[1]); }); g.fillStyle = q; g.fillRect(0, top - 4, W, H + VT + 120);
    /* the sun: a button */
    var sx = Math.round(W * 0.7 - G.camX * 0.02), sy = Math.round(cy + 62 + (1 - u) * 26); G.glowDisc(sx, sy, 74, 'rgba(255,220,150,.8)', 0.6); F.disc(g, '#ffce72', sx, sy, 30); F.disc(g, '#ffe6a4', sx - 1, sy - 1, 27); F.disc(g, '#ffd68a', sx, sy, 21); [[-6, -6], [6, -6], [-6, 6], [6, 6]].forEach(function (z) { F.disc(g, '#e8965c', sx + z[0], sy + z[1], 3); }); F.line(g, '#f0a868', sx - 6, sy - 6, sx + 6, sy + 6, 2); F.line(g, '#f0a868', sx + 6, sy - 6, sx - 6, sy + 6, 2);
    /* clouds of stuffing */
    for (i = 0; i < 5; i++) { var x = ((F.hash(i, 9) % (W + 200) - G.camX * 0.05 - G.frame * 0.04) % (W + 200) + W + 200) % (W + 200) - 100, y = cy - 20 + i * 27 + (1 - u) * 20; g.globalAlpha = 0.5; F.oval(g, '#ffe4d8', x, y, 34, 7); F.oval(g, '#ffe4d8', x - 14, y - 5, 16, 7); F.oval(g, '#fff2e8', x + 9, y - 7, 18, 8); g.globalAlpha = 1; }
    for (k = 0; k < 2; k++) { var p = [0.1, 0.24][k], st = [210, 262][k], n0 = Math.floor((G.camX * p - 320) / st); for (n = n0; n * st - G.camX * p < W + 10; n++) { var v = F.hash(n, k + 5) % 6, im = hillPic(k, v), hx = Math.round(n * st - G.camX * p + v * 9), hy = Math.round(cy + [84, 128][k] - v % 4 * 14 - (cy + 0) * [0.1, 0.2][k] * 0.5); g.drawImage(im, hx, hy); g.fillStyle = ['#8a6c9c', '#4f7a7c'][k]; g.fillRect(hx, hy + im.height - 1, im.width, Math.max(0, cy + H + 200 - hy - im.height)); }
      q = g.createLinearGradient(0, cy + H * 0.35, 0, cy + H + 30); q.addColorStop(0, 'rgba(255,214,176,0)'); q.addColorStop(1, 'rgba(255,220,180,' + [0.7, 0.45][k] + ')'); g.fillStyle = q; g.fillRect(0, cy + H * 0.35, W, H + 300); }
  }
  var COUCH = [['#d8504a', '#f08070', '#ffb8a0', '#8e2a3a'], ['#3f78c8', '#78a8ec', '#b8d8ff', '#28508e'], ['#e8a038', '#ffd070', '#fff0b8', '#a06418'], ['#9a62c8', '#c496ec', '#e8ccff', '#5e3c8c'], ['#e87aa8', '#ffb0cc', '#ffdce8', '#a84470']];
  /* one couch from the front, 96 by 40 (its seat 14 under the top of the back) */
  function couchPic(hue) { return F.pic('w193c' + hue, 100, 40, function (g) { var C = COUCH[hue % 5], R = F.R, i; R(g, C[3], 8, 0, 84, 36); R(g, C[0], 9, 1, 82, 34); for (i = 0; i < 2; i++) { R(g, C[1], 13 + i * 38, 2, 36, 12); R(g, C[2], 15 + i * 38, 2, 32, 1); F.disc(g, C[3], 31 + i * 38, 7, 1.4); }
    for (i = 0; i < 2; i++) { R(g, C[1], 12 + i * 38, 14, 38, 11); R(g, C[2], 13 + i * 38, 14, 36, 2); R(g, C[0], 12 + i * 38, 22, 38, 3); R(g, C[3], 12 + i * 38, 25, 38, 1); } R(g, C[0], 10, 26, 80, 9); R(g, C[3], 10, 34, 80, 2);
    for (i = 0; i < 2; i++) { var x = i ? 88 : 0; R(g, C[0], x, 10, 12, 26); R(g, C[1], x + 1, 8, 10, 4); R(g, C[2], x + 2, 8, 7, 1); R(g, C[1], x + 1, 12, 3, 22); R(g, C[3], x + 9, 13, 3, 22); } R(g, '#3a2430', 6, 36, 5, 4); R(g, '#3a2430', 89, 36, 5, 4); }); }
  /* a couch in the tower, seen from the front, 64 wide, as high as it is just now */
  function slabDraw(g, hue, x, y, w, h2, dad) { var C = COUCH[hue % 5], R = F.R; x = Math.round(x); y = Math.round(y); h2 = Math.max(4, Math.round(h2)); w = Math.round(w / 2) * 2; R(g, F.O, x - w / 2 - 1, y - 1, w + 2, h2 + 2); R(g, C[0], x - w / 2, y, w, h2); R(g, C[2], x - w / 2 + 2, y, w - 4, 1);
    if (h2 > 11) { var s = h2 / 19; R(g, C[1], x - w / 2 + 9, y + 1, w / 2 - 10, 7 * s); R(g, C[1], x + 1, y + 1, w / 2 - 10, 7 * s); R(g, C[3], x - w / 2 + 8, y + 8 * s, w - 16, 1); R(g, C[1], x - w / 2 + 8, y + 9 * s, w / 2 - 9, 5 * s); R(g, C[1], x + 1, y + 9 * s, w / 2 - 9, 5 * s); R(g, C[2], x - w / 2 + 10, y + 9 * s, 12, 1); R(g, C[3], x - w / 2 + 8, y + 14 * s, w - 16, 1); for (var i = 0; i < 2; i++) { var ax = i ? x + w / 2 - 8 : x - w / 2; R(g, C[1], ax, y + 4 * s, 8, h2 - 5 * s); R(g, C[2], ax + 1, y + 4 * s, 5, 1); R(g, C[3], ax + 7, y + 5 * s, 1, h2 - 6 * s); } }
    else { R(g, C[1], x - w / 2 + 3, y + 1, w - 6, 1); R(g, C[3], x - w / 2, y + h2 - 1, w, 1); } }
  /* Dad's legs, sticking out of couch six */
  function legs(g, x, y) { for (var i = 0; i < 2; i++) { var k = Math.round(Math.sin(B().frame / (i ? 5 : 6) + i * 2) * 3); F.line(g, F.O, x, y + i * 6 - 1, x - 13, y + i * 6 - 3 + k, 6); F.line(g, '#3f5f9a', x, y + i * 6, x - 12, y + i * 6 - 2 + k, 4); F.R(g, F.O, x - 19, y + i * 6 - 6 + k, 8, 9); F.R(g, '#a8683a', x - 18, y + i * 6 - 5 + k, 6, 7); F.R(g, '#d89a60', x - 18, y + i * 6 - 5 + k, 2, 6); } }
  var sandwich = function (g, x, y) { F.R(g, F.O, x - 6, y - 5, 13, 9); F.R(g, '#e8b870', x - 5, y - 4, 11, 3); F.R(g, '#fff0c8', x - 5, y - 4, 11, 1); F.R(g, '#74c884', x - 5, y - 1, 11, 1); F.R(g, '#e8505a', x - 5, y, 11, 1); F.R(g, '#e8b870', x - 5, y + 1, 11, 2); };
  /* how many cushions: a patch sewn on the wall */
  function patch(g, x, y, n) { var H2 = n * 7 + 25, R = F.R, i; R(g, F.O, x - 14, y - H2, 28, H2); R(g, '#fff0cc', x - 13, y - H2 + 1, 26, H2 - 2); for (i = 0; i < 26; i += 4) { R(g, '#d86a5a', x - 13 + i, y - H2 + 1, 2, 1); R(g, '#d86a5a', x - 13 + i, y - 2, 2, 1); } for (i = 0; i < n; i++) { R(g, F.O, x - 9, y - 9 - i * 7, 18, 6); R(g, i === 3 ? '#38b8c8' : '#f2b63a', x - 8, y - 8 - i * 7, 16, 4); R(g, i === 3 ? '#a4f0f0' : '#ffe08a', x - 8, y - 8 - i * 7, 16, 1); } var b = Math.floor(B().frame / 14) % 3, ay = y - 13 - n * 7 - b; F.poly(g, '#d84a5a', [[x - 6, ay], [x + 6, ay], [x, ay - 7]]); }
  /* the red one is a grump, the blue one is nearly asleep */
  function face(g, L, x, y, warn, G) { var R = F.R, mad = L.grump, ex = F.clamp((G.P.x + 5 - L.x - 48) / 60, -1, 1), wide = mad && (L.st === 'fall' || L.mad > 0 || warn > 0.6); for (var i = 0; i < 2; i++) { var cx = x + 35 + i * 26; if (mad) { F.oval(g, F.O, cx, y, 6, wide ? 6 : 5); F.oval(g, '#fff6e0', cx, y, 5, wide ? 5 : 4); R(g, F.O, cx - 1 + ex * 2, y - 1 + (L.st === 'hang' ? 2 : 0), 3, 3); F.poly(g, '#8e2a3a', i ? [[cx - 7, y - 1 + (wide ? 1 : -1)], [cx + 7, y - 6], [cx + 7, y - 8], [cx - 7, y - 5]] : [[cx + 7, y - 1 + (wide ? 1 : -1)], [cx - 7, y - 6], [cx - 7, y - 8], [cx + 7, y - 5]]); }
      else { F.oval(g, F.O, cx, y, 6, 5); F.oval(g, '#fff6e0', cx, y, 5, 4); R(g, F.O, cx - 1 + ex * 2, y + 1, 3, 3); R(g, '#78a8ec', cx - 5, y - 4, 11, G.frame % 150 < 8 ? 9 : 4); R(g, '#28508e', cx - 5, y + (G.frame % 150 < 8 ? 4 : -1), 11, 1); } }
    if (mad) { F.line(g, '#8e2a3a', x + 42, y + 13, x + 48, y + 10, 2); F.line(g, '#8e2a3a', x + 48, y + 10, x + 54, y + 13, 2); } else R(g, '#28508e', x + 45, y + 11, 7, 1); }
  function back(M, g, ox) {
    var S = M.s, G = B(), R = F.R, b = S.base * T - ox, i; backdrop(M, g, ox);
    var pt = function (c, y, n) { var x = b + c * T; if (x > -30 && x < G.W + 30) patch(g, x, y, n); }; pt(38.5, 150, 1); pt(56.5, 70, 2); pt(68, -40, 2); pt(64.5, -40, 3); pt(97.5, 74, 2); pt(103, 128, 3); pt(119.5, -44, 3);
    /* the dark mouth of the last chamber, and light down the shaft */
    if (F.seen((S.base + 148) * T, 330)) { for (i = 0; i < 4; i++) R(g, 'rgba(24,44,56,.21)', b + 151 * T + i * 6 - 12, -64, 12 * T - i * 6 + 12, 256); R(g, 'rgba(24,44,56,.4)', b + 163 * T, -64, 4 * T, 256); for (i = 0; i < 6; i++) for (var k = 0; k < 7; k++) { var qx = b + 151 * T + 16 + i * 40 + (k % 2) * 20, qy = -44 + k * 34; if (qx < b + 167 * T) { R(g, 'rgba(120,200,150,.22)', qx - 3, qy, 8, 1); R(g, 'rgba(120,200,150,.22)', qx, qy - 3, 1, 8); } } g.globalAlpha = 0.17 + 0.03 * Math.sin(G.frame / 40); F.poly(g, '#fff0b8', [[b + 163 * T, -420], [b + 167 * T, -420], [b + 167 * T, 192], [b + 161 * T, 192]]); g.globalAlpha = 1; pt(158, 120, 4); }
    /* the bear up there: somebody must have thrown it very high once */
    if (F.seen((S.base + 72) * T, 90)) { var bear = F.pic('w193bear', 52, 50, function (g) { var a = '#b07a48', l = '#cc9660', p = '#ecc494', d = '#7e5230', i; for (i = 0; i < 2; i++) { F.disc(g, d, 13 + i * 26, 7, 6); F.disc(g, a, 12 + i * 26, 6, 5); F.disc(g, p, 13 + i * 26, 7, 2.6); } F.oval(g, d, 26, 36, 17, 14); F.oval(g, a, 25, 35, 16, 13); F.oval(g, p, 25, 37, 10, 9); F.oval(g, d, 7, 33, 5, 9); F.oval(g, a, 6, 32, 4, 8); F.oval(g, d, 46, 33, 5, 9); F.oval(g, a, 45, 32, 4, 8); F.oval(g, d, 26, 17, 16, 13); F.oval(g, a, 25, 16, 15, 12); F.oval(g, l, 21, 10, 7, 4); F.oval(g, p, 25, 21, 7, 5); F.oval(g, F.O, 25, 19, 3, 2); R(g, F.O, 25, 21, 1, 3); R(g, F.O, 22, 24, 7, 1); F.disc(g, F.O, 17, 15, 2); F.disc(g, F.O, 33, 15, 2); R(g, '#ffffff', 16, 13, 1, 1); R(g, '#ffffff', 32, 13, 1, 1); for (i = 0; i < 2; i++) { F.disc(g, d, 12 + i * 28, 44, 7); F.disc(g, l, 11 + i * 28, 43, 5); F.disc(g, p, 11 + i * 28, 43, 3); } F.poly(g, '#3f78c8', [[25, 29], [15, 25], [15, 33]]); F.poly(g, '#3f78c8', [[25, 29], [35, 25], [35, 33]]); R(g, '#78a8ec', 23, 27, 5, 5); }), up3 = G.P.onGround && Math.abs(G.P.y + 18 + 192) < 3; g.drawImage(bear, b + 75 * T - 27, -192 - 50 - (up3 ? Math.round(Math.abs(Math.sin(G.frame / 7)) * 3) : 0)); if (up3 && !S.bear) { S.bear = 1; F.say((S.base + 75) * T, -262, 'BEAR HUG!', '#ffe27a', 80, 16); G.confetti(); G.addCandle(5); } }
    /* ropes */
    S.lifts.forEach(function (L) { if (!F.seen(L.x - 10, 120)) return; var jig = L.st === 'hang' && L.t > L.hang * (G.easy ? 1.45 : 1) - 30 ? Math.round(Math.sin(L.t * 1.9)) : 0; [10, 84].forEach(function (q) { R(g, F.O, L.x - ox + q + jig, -470, 4, L.y + 470); R(g, '#d8b070', L.x - ox + q + 1 + jig, -470, 2, L.y + 470); for (var y = L.y - 6; y > G.camY - G.VT - 10 && y > -470; y -= 7) R(g, '#8a6238', L.x - ox + q + 1 + jig, y, 2, 1); }); });
  }
  function mid(M, g, ox) {
    var S = M.s, G = B(), R = F.R, Q = S.big, W0 = S.w, i, x, y, n, H2;
    /* the very big couch */
    if (F.seen(Q.x - 20, 160)) { x = Q.x - ox; var sq = Math.round(Q.sq * 11), C = COUCH[0]; R(g, F.O, x - 9, 128, 130, 65); R(g, C[0], x - 8, 129, 128, 60); R(g, C[2], x - 5, 129, 122, 1); for (i = 0; i < 3; i++) { R(g, C[1], x + 2 + i * 36, 133, 34, 34 + sq); R(g, C[2], x + 4 + i * 36, 133, 30, 2); F.disc(g, C[3], x + 19 + i * 36, 147, 2); F.line(g, C[0], x + 12 + i * 36, 143, x + 16 + i * 36, 146, 1); F.line(g, C[0], x + 22 + i * 36, 148, x + 26 + i * 36, 151, 1); }
      R(g, C[3], x + 1, 163 + sq, 110, 1); for (i = 0; i < 2; i++) { R(g, C[1], x + 1 + i * 55, 164 + sq, 54, 14 - sq * 0.6); R(g, C[2], x + 3 + i * 55, 164 + sq, 50, 3); R(g, C[0], x + 1 + i * 55, 174 + sq * 0.4, 54, 4); R(g, C[3], x + 1 + i * 55, 178, 54, 1); } R(g, C[0], x, 179, 112, 10); R(g, C[3], x, 187, 112, 2);
      for (i = 0; i < 2; i++) { var ax = i ? x + 108 : x - 12; R(g, F.O, ax - 1, 145, 18, 48); R(g, C[0], ax, 146, 16, 44); F.oval(g, F.O, ax + 8, 147, 10, 8); F.oval(g, C[1], ax + 8, 147, 9, 7); F.oval(g, C[2], ax + 6, 144, 5, 2); F.disc(g, C[3], ax + 8, 148, 2); R(g, C[1], ax + 1, 155, 4, 33); R(g, C[3], ax + 13, 155, 3, 35); } R(g, '#3a2430', x - 8, 189, 8, 3); R(g, '#3a2430', x + 112, 189, 8, 3); }
    /* shadow, and the couches on ropes */
    S.lifts.forEach(function (L) { if (!F.seen(L.x - 10, 120)) return; x = Math.round(L.x - ox); var warn = L.st === 'hang' ? F.clamp((L.t - (L.hang * (G.easy ? 1.45 : 1) - 70)) / 70, 0, 1) : L.st === 'fall' ? 1 : 0; if (L.y < L.lo - 4) { g.globalAlpha = 0.16 + warn * 0.4; F.oval(g, '#0c1c28', x + 48, L.lo + 20, 26 + warn * 24, 3); g.globalAlpha = 1; } var jig = L.st === 'hang' && L.t > L.hang * (G.easy ? 1.45 : 1) - 30 ? Math.round(Math.sin(L.t * 1.9)) : 0, k = L.sq > 0 ? Math.round(L.sq / 3) : 0; g.drawImage(couchPic(L.hue), x - 3 + jig, L.y - 15 + k, 102, 42 - k); face(g, L, x + jig, L.y - 7 + k, warn, G); });
    /* the tower */
    if (W0.st && F.seen(W0.x - 60, 120)) {
      x = W0.x - ox; y = FLOOR; if (W0.st === 'come' || W0.st === 'stand') { for (i = 0; i < W0.n; i++) { H2 = PITCH - (i === W0.n - 1 ? W0.sq * 0.7 : 0); y -= PITCH; slabDraw(g, i * 2 + 1, x + (i % 3 - 1) * 1, y + (PITCH - H2), 64, H2 - 1); if (i === 5) legs(g, x - 32, y + 7); } }
      else if (W0.st === 'plunge' || W0.st === 'hold') { n = Math.min(10.6, W0.k); var top = W0.top, flat = n * FLAT, rest = 11 - n, hh = (FLOOR - Math.max(top, TOP0) - flat) / rest; y = FLOOR; for (i = 0; i < rest; i++) { y -= hh; slabDraw(g, i * 2 + 1, x, y, 64 + Math.max(0, 19 - hh) * 0.6, hh - 1); if (i === 5) legs(g, x - 32, y + 5); } for (; i < 11; i++) { y -= FLAT; slabDraw(g, i * 2 + 1, x, y, 76 + i % 2 * 4, FLAT - 1); } }
      W0.fly.forEach(function (q) { var u = q.t / 34, a = [PIPE - ox, 160], tx = x, ty = FLOOR - (q.i + 0.5) * PITCH, s = Math.min(1, 0.18 + u * 1.1), px = a[0] + (tx - a[0]) * u, py = a[1] + (ty - a[1]) * u - Math.sin(u * 3.14) * (54 + q.i * 3); g.save(); g.translate(Math.round(px), Math.round(py)); g.rotate((1 - u) * 5); slabDraw(g, q.i * 2 + 1, 0, -9 * s, 64 * s, 18 * s); g.restore(); });
    }
    if (S.eleven && F.seen(W0.x - 60, 120)) { x = Math.round(W0.x - ox); i = Math.round((S.esq || 0) * 8); g.drawImage(couchPic(1), x - 51, FLOOR - 40 + i, 102, 42 - i); F.text(g, '11', x, FLOOR - 9, '#fff6d8', 12); if (S.gg && S.gg.home && B().items.some(function (q) { return q.moon && !q.got; })) G.glowDisc(x, FLOOR - 34, 24, 'rgba(255,220,110,.9)', 0.5 + 0.2 * Math.sin(G.frame / 9)); }
    /* the bulges in the pipe */
    var Z = M.pipe; S.bulge.forEach(function (q) { F.oval(g, F.O, PIPE - ox, Z.y - 30 + q, 11, 11); F.oval(g, '#e8b050', PIPE - ox, Z.y - 30 + q, 10, 10); F.oval(g, '#fff2c0', PIPE - ox - 3, Z.y - 33 + q, 3, 4); });
    S.fling.forEach(function (q) { g.save(); g.translate(Math.round(q.x - ox), Math.round(q.y)); g.rotate(Math.round(q.a * 8) / 8); slabDraw(g, q.hue * 2 + 1, 0, -9, 64, 18); g.restore(); });
    if (S.dad.st === 'fly') { var v = S.dad.t / 96; x = S.w.x + ((S.base + 177) * T - S.w.x) * v; y = 130 + (-200 - 130) * v - Math.sin(v * 3.14) * 210; g.save(); g.translate(Math.round(x - ox), Math.round(y)); g.rotate(Math.round(v * 6.28 * 8) / 8); g.drawImage(couchPic(2), -51, -26); F.person(g, 'dad', 0, -4, -1, 0); g.restore(); }
    /* so that nobody loses him in the middle of it */
    if (S.fly && S.flyT < 70 && S.w.st === 'gone') { G.glowDisc(G.P.x + 5 - ox, G.P.y + 9, 30, 'rgba(255,252,230,1)', 0.9 * (1 - S.flyT / 90)); F.disc(g, 'rgba(255,252,236,.8)', G.P.x + 5 - ox, G.P.y + 9, 15); }
    /* piles, and what is on its way */
    M.things.forEach(function (t) { if (t.st !== 'pile' && t.st !== 'hop') return; if (!F.seen(t.x - 30, 60)) return; var old = t.by && t.t > 27 * (G.easy ? 14 : 9) - 50 && (t.t >> 2) % 2; if (old) g.globalAlpha = 0.4; if (t.by) G.glowDisc(t.x - ox, t.y, 24, 'rgba(143,232,255,.8)', 0.4); g.drawImage(seatPic(t.by ? 6 : t.c | 0), Math.round(t.x - ox) - 16, Math.round(t.y) - 6); g.globalAlpha = 1; });
    /* Dad, thrown out, with his sandwich */
    var D = S.dad; if (D.st === 'sit') { x = (S.base + 177) * T - ox; i = Math.round((D.sq || 0) * 6); g.drawImage(couchPic(2), x - 51, -192 - 40 + i, 102, 42 - i); F.person(g, 'dad', x, -192 - 21 + i, -1, 0); sandwich(g, x - 13, -192 - 31 + i + (D.t % 50 < 8 ? -4 : 0)); if (D.t % 50 === 9) for (i = 0; i < 3; i++) G.part(D.x || (S.base + 176) * T, -220, { vx: (i - 1) * 0.5, vy: -0.6, g: 0.1, life: 18, size: 1, color: '#e8b870' }); }
  }
  function over(M, g, ox) {
    var S = M.s, G = B(), P = G.P, R = F.R, i, x, y;
    /* the dotted line, and where it will lie */
    if (M.held.length && !P.dead && !S.sink && !S.ceil && !S.fly && !G.L.cleared && S.w.st !== 'plunge' && S.w.st !== 'hold') {
      var q = shotOf(), t = { x: q.x - 0, y: q.y, vx: q.vx, vy: q.vy, air: q.air, on: null }, e = null, n = 0; while (!e && n++ < 90) { e = fly(S, t); if (n % 3 === (G.frame >> 3) % 3) { R(g, 'rgba(20,30,40,.75)', t.x - ox - 2, t.y - 2, 4, 4); R(g, '#fff6c0', t.x - ox - 1, t.y - 1, 2, 2); } }
      if (e && e !== 'lost') { x = e.pile ? e.pile.x : t.x; y = e.pile ? e.pile.y - 5 - e.pile.a.length * TH : t.y; g.globalAlpha = 0.45 + 0.2 * Math.sin(G.frame / 6); g.drawImage(seatPic(M.held[0].c | 0), Math.round(x - ox) - 16, Math.round(y) - 6); g.globalAlpha = 1; }
    }
    M.things.forEach(function (t) { if (t.st === 'go' || t.st === 'home') { g.drawImage(seatPic(t.by ? 6 : t.c | 0), Math.round(t.x - ox) - 16, Math.round(t.y) - 6); } });
    /* Same with his own */
    if (M.same && (S.sc === 'has' || S.sc === 'come')) { x = M.same.x + M.same.shx - ox; y = M.same.f - 24; if (S.sc === 'come') { var u = S.sct / 40; x = PIPE - ox + (x - PIPE + ox) * u; y = 160 + (y - 160) * u - Math.sin(u * 3.14) * 60; } g.drawImage(seatPic(6), Math.round(x) - 16, Math.round(y) - 6); }
    /* what flies about */
    if (S.gg && !S.gg.home) { G.glowDisc(S.gg.x - ox, S.gg.y, 20, 'rgba(255,220,110,.9)', 0.7); R(g, F.O, S.gg.x - ox - 4, S.gg.y - 7, 8, 15); R(g, '#ffd84a', S.gg.x - ox - 3, S.gg.y - 6, 6, 13); R(g, '#fff6c0', S.gg.x - ox - 3, S.gg.y - 6, 2, 13); }
    S.fe.forEach(function (q) { x = q.x - ox; g.globalAlpha = Math.min(1, (110 - q.t) / 30); R(g, 'rgba(40,30,50,.5)', x - 2, q.y, 6, 2); R(g, ['#ffffff', '#fff0d8', '#ffe0d0'][q.c], x - 2, q.y - 1, 5, 2); g.globalAlpha = 1; });
    (S.coins || []).forEach(function (q) { F.disc(g, F.O, q.x - ox, q.y, 3.6); F.disc(g, '#ffd34a', q.x - ox, q.y, 2.6); R(g, '#fff6c0', q.x - ox - 1, q.y - 2, 1, 3); });
    /* DOWN: now */
    if (S.w.st === 'stand' && Math.abs(P.x + 5 - S.w.x) < 32 && P.y < -20 && P.y > -110) F.keyTag(g, S.w.x - ox, P.y + 44, 'SLAM', 'DOWN'); else if (S.ceil && S.ct > 20) { x = P.x + 5 - ox; R(g, F.O, x + 13, P.y + 10, 13, 4); R(g, '#ffe27a', x + 14, P.y + 11, 9 + (G.frame >> 3) % 3, 2); F.poly(g, '#ffe27a', [[x + 24 + (G.frame >> 3) % 3, P.y + 7], [x + 24 + (G.frame >> 3) % 3, P.y + 17], [x + 30 + (G.frame >> 3) % 3, P.y + 12]]); }
  }

  KinanLevels.register({
    id: 'lab-w19-3', world: 0, name: 'COUCH CUSHION CANYON', theme: 500, up: 32, song: 'space',
    spawn: { col: 4, row: -4 },
    areas: [{
      id: 'moon', name: 'COUCH CUSHION CANYON', cols: W, heights: h,
      solid: [[151, -32, 156, -5], [0, -3, 15, 11], [42, 7, 59, 11], [60, -1, 69, 11], [78, -1, 88, 11], [73, -12, 76, -12], [91, -20, 95, 3], [94, 10, 95, 11], [99, 5, 100, 11], [158, 11, 158, 11], [111, 0, 127, 11], [128, -17, 139, 11], [151, -12, 162, -5], [167, -12, W - 1, 11]],
      /* the second one in this list is where he can send a message up (index.html): on the quiet ledge before the pipe */
      s2checkpoints: [[45, 6], [130, -18], [80, -2], [114, -1], [143, 11]],
      candles: C, tiles: {}, goldenCandle: { col: 240, row: -20 },
      moon: {
        cues: CUES, len: 186, cap: 3, sameRow: -3, far: [0.14, 0.2], hue: 'green',
        piles: [[33, 11, 'seat', 1, 0], [50, 6, 'seat', 1, 1], [64, -2, 'seat', 1, 2]],
        pipe: { row: -4, c0: 140, c1: 153, spots: [[153.5, 10]] },
        fam: [['dad', 9, -4], ['mom', 11, -4], ['shad', 47, 6], ['chenoa', 84, -2], ['mom', 147, 11], ['shad', 145, 11], ['chenoa', 180, -13], ['annie', 182, -13]],
        keeper: [], signs: [[2, -4, 'NO JUMPING|ON THE COUCH']],
        props: [],
        hints: [[101, 128, 8], [143, 167, 10]]
      },
      talk: talk,
      goal: { col: 185, row: -13 }
    }]
  });
})();
