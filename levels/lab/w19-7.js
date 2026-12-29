/* ============================================================================
   WORLD 19, THE LOST AND FOUND, LEVEL 7: A MILLION KEYS, ONE DOOR
   A mountain of keys, and it slides back down under him. Beside it goes the pipe, and it doesn't answer any more. There's no music, only the keys.
     A  the foot of the heap                keys slide under him. Things come down, and one can stand on them
     B  a wall of keys                      he sticks his key ring and stands on it: it slides, too, only slower
     C  a higher wall                       he's only got one ring. Same sticks his in the same place three beats later, a bit further up by then: the next step
     D  the shaft                           two walls, one ring. In here Same takes the other side: what Kinan sticks right, he sticks left, three
                                            beats later. So: right, wait, left, right
     E  the third bend                      he doesn't knock. So Same does
     F  the big key                         nobody can walk up there. He starts the slide himself, and runs up everything that comes down:
                                            first small stuff; then wardrobes, too high to jump, and in front of each a bed. (Who walks into one gets
                                            its door in the face.) A ledge halfway, above the clouds; then all of it, and fast
     G  the wide ledge                      nothing slides any more. The shiny name (a picture, half a minute)
     H  the last step                       what he sticks stays where it is, under a shelf that sticks out. Same's goes on to the end of his: that's
                                            how one gets out from under it. Then the one door: it opens when the old crab has said it
   The golden candle: under the big key. When it's gone, there's something in the keyhole (DOWN, from above).
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, W = 316, CUES = 246, R = F.R, disc = F.disc, line = F.line, poly = F.poly, O = F.O, PI = Math.PI, TAU = PI * 2;
  /* ---- THE MOUNTAIN, from the left to the right: a column at a time. k: keys (they slide), w: a shelf (it doesn't) ---- */
  var h = [], solid = [], prof = [], y = 192;
  var flat = function (n) { for (; n--;) { h.push(y); prof.push({ a: y, b: y, w: 1 }); } }, slope = function (n) { for (; n--;) { h.push(y - 8); prof.push({ a: y, b: y - 8 }); y -= 8; } };
  var wall = function (rows) { y -= rows * T; solid.push([h.length, y / T, h.length, 14]); h.push(null, y); prof.push({ a: y, b: y }, { a: y, b: y }); };
  flat(14); slope(16); flat(7); var A1 = h.length; wall(5); slope(4); var L2 = h.length; flat(8); var A2 = h.length; wall(7); slope(2); var LH = h.length; flat(10); var A3 = h.length, TW = LH + 3, SH = TW + 2; solid.push([TW, y / T - 19, TW + 1, y / T - 3]); wall(11); var L3 = h.length; flat(11); var S4 = h.length; slope(30); var LM = h.length; flat(10); var LN = h.length; slope(32); var L4 = h.length; flat(25); solid.push([h.length - 2, y / T - 5, h.length - 1, y / T - 5]); wall(5); slope(2); var TOP = h.length; flat(30); wall(7); for (; h.length < W;) { h.push(y); prof.push({ a: y, b: y }); }
  var KX = (S4 - 2) * T + 4, KY = prof[S4 - 1].b, BEND = (L3 + 4) * T + 8, END = L4 + 25;
  var at = function (x) { return prof[Math.floor(x / T)] || null; }, ground = function (x) { var q = at(x); if (!q) return 999; var u = x / T - Math.floor(x / T); return q.a + (q.b - q.a) * u; };
  /* the slope with the avalanche on it, in two halves with a ledge between them: each a straight line also past both its ends */
  var S0 = S4 * T, SA = LM * T, SB = LN * T, S1 = L4 * T, YM = prof[LM].a, low7 = function (x) { return prof[S4].a - (x - S0) / 2; }, high7 = function (x) { return YM - (x - SB) / 2; }, hill = function (x) { return x < SA ? low7(x) : x < SB ? YM : high7(x); };

  var talk = F.AT(CUES, [
    ['KINAN', '...', 1],
    ['KINAN', 'You did it right.', 1.7],
    ['KINAN', 'It\'s not you.', 1.7],
    ['SHAD', 'It\'ll slide whatever you do. So be the one who starts it.', 2.8],
    ['SHAD', 'Wait for Same. His goes where yours was.', 2.4],
    ['KINAN', '...That\'s why mine.', 1.6],
    ['SHAD', 'One night I thought, whatever happened to that little guy?', 2.7],
    ['SHAD', 'And in the morning he was back on my desktop, about eleven toys bigger.', 3],
    ['FINDERS KEEPER', 'That\'s not asking, that\'s only wondering. But it opens the door a crack.', 2.9],
    ['KINAN', 'And you didn\'t think that was WEIRD?', 1.7],
    ['SHAD', 'I thought, well, that\'s lucky.', 1.5],
    ['KINAN', 'So when I came to get him, all those times... that was the first time anybody did.', 3.4],
    ['KINAN', 'And he always had to yell first.', 2.3],
    ['FINDERS KEEPER', 'When he took the toys, I looked the other way. But I didn\'t look away from HIM, son.', 4],
    ['FINDERS KEEPER', 'He couldn\'t talk. But he beeped that name. Two beeps. The same two, every night.', 4.6],
    ['SHAD', 'One side, then the other, bud.', 2]
  ]);


  /* ---- KEYS ---- */
  var GOLD = [['#7a4c1a', '#c8892c', '#f2c050', '#fff0a8'], ['#5a3a3a', '#a8785a', '#d8ae84', '#ffe8c8'], ['#5a5a6a', '#9a9cae', '#ccd0dc', '#ffffff'], ['#6a3a1a', '#a85c28', '#dc8c48', '#ffcc90']];
  /* one key, lying at an angle: a ring, a shaft and a bit */
  function key(g, x, y, a, s, c, dim) {
    var q = GOLD[c % 4], ca = Math.cos(a), sa = Math.sin(a), p = function (u, v) { return [x + (u * ca - v * sa) * s, y + (u * sa + v * ca) * s]; }, f = dim ? function (z) { return F.mix(z, '#2a1614', dim); } : function (z) { return z; }, b = p(-6, 0), e = p(8, 0), d = f(q[0]);
    disc(g, d, b[0], b[1], 4.6 * s); line(g, d, b[0], b[1] - 1, e[0], e[1] - 1, Math.max(3, Math.round(4 * s))); disc(g, f(q[1]), b[0], b[1], 3.6 * s); disc(g, f(q[2]), b[0] - 1, b[1] - 1, 2.8 * s); disc(g, d, b[0], b[1], 1.5 * s);
    var t0 = p(-2, 0), t1 = p(5, 3), t2 = p(8, 3), t3 = p(5, 0); line(g, f(q[1]), t0[0], t0[1], e[0], e[1], Math.max(2, Math.round(2 * s))); line(g, f(q[1]), t3[0], t3[1], t1[0], t1[1], 2); line(g, f(q[1]), e[0], e[1], t2[0], t2[1], 2); line(g, f(q[3]), t0[0], t0[1], e[0], e[1], 1);
  }
  /* a piece of the heap that fits onto itself on every side */
  var heap = function (n, w, hh, dim, dens) { return F.pic('keys7' + n, w, hh, function (g) { R(g, F.mix('#5e3418', '#1e1014', dim), 0, 0, w, hh); var N = Math.round(w * hh / dens), sd = n.charCodeAt(0) * 977 + w, rn = function (m) { sd = (sd * 16807) % 2147483647; return Math.floor(sd / 2147483647 * m); }; for (var i = 0; i < N; i++) { var x = rn(w), y = rn(hh), a = rn(12) / 12 * TAU, c = rn(9) < 6 ? 0 : 1 + rn(3), dd = dim * (i < N * 0.6 ? 1 : 0.75); for (var u = -w; u <= w; u += w) for (var v = -hh; v <= hh; v += hh) if (x + u > -14 && x + u < w + 14 && y + v > -14 && y + v < hh + 14) key(g, x + u, y + v, a, 0.9, c, Math.min(0.9, dd)); } }, true); };
  var DEEP = function () { return heap('deep', 128, 128, 0.72, 90); }, MIDK = function () { return heap('midd', 128, 128, 0.42, 80); }, BAND = function () { return heap('band', 128, 32, 0.06, 60); }, FALL = function () { return heap('fall', 32, 128, 0.12, 60); };

  /* what he carries: a big ring with keys on it. The bar on top is what he stands on */
  var ringPic = function (by, sq) { return F.pic('ring7' + by + sq, 34, 28, function (g) { var c = by ? ['#28708a', '#4ab0c8', '#a8f0ff'] : ['#8a2f3a', '#e0525a', '#ffb0a8']; for (var i = 0; i < 4; i++) key(g, 7 + i * 7, 17 + (i % 2) * 2, PI / 2 + (i - 1.5) * 0.12, 0.85, i === 1 ? 2 : 0, 0); R(g, '#7a4c1a', 2, 5, 30, 4); R(g, '#f2c050', 2, 5, 30, 2); R(g, c[0], 0, 0, 34, 7 - sq); R(g, c[1], 1, 0, 32, 5 - sq); R(g, c[2], 1, 0, 32, 1); R(g, '#fff6d8', 4, 2, 2, 2); R(g, '#fff6d8', 28, 2, 2, 2); }); };
  /* on his head: only a small key at either end, so that his face stays free */
  var headPic = function () { return F.pic('ring7h', 34, 18, function (g) { key(g, 4, 11, PI / 2, 0.6, 0, 0); key(g, 30, 11, PI / 2, 0.6, 2, 0); R(g, '#7a4c1a', 2, 5, 30, 3); R(g, '#8a2f3a', 0, 0, 34, 6); R(g, '#e0525a', 1, 0, 32, 4); R(g, '#ffb0a8', 1, 0, 32, 1); }); };
  F.kind('ring', { w: 30, h: 10, draw: function (g, t, x, y) { if (t.st === 'held') { g.drawImage(headPic(), x - 18, y - 3); return; } var s = t.sq > 0 ? 1 : 0, sw = Math.round(Math.sin((t.t || 0) / 9 + x * 0.02) * (t.st === 'stuck' ? 1 : 0)); if (!t.st && !t.ghost) y -= 17; g.drawImage(ringPic(t.by ? 1 : 0, s), x - 18 + (t.st === 'stuck' ? 0 : sw), y - 6 + s); } });

  /* ---- WHAT COMES DOWN. [name, width, height above the keys, its note] ---- */
  var N = { G4: 392, A4: 440, C5: 523, D5: 587, E5: 659, F5: 698, G5: 784, A5: 880, C6: 1047 };
  var STUFF = {
    trunk: [46, 24, function (g, w, h) { R(g, '#6a3c28', 0, 0, w, h); R(g, '#a4633a', 1, 1, w - 2, h - 2); R(g, '#d08a52', 1, 1, w - 2, 3); R(g, '#7a4830', 1, 9, w - 2, 2); for (var x = 6; x < w; x += 16) { R(g, '#4a3040', x, 0, 4, h); R(g, '#f2c050', x + 1, 9, 2, 3); } R(g, '#f2c050', w / 2 - 4, 8, 8, 7); R(g, '#7a4c1a', w / 2 - 1, 10, 2, 3); }],
    door: [66, 14, function (g, w, h) { R(g, '#2a5a5a', 0, 0, w, h); R(g, '#4aa8a8', 1, 1, w - 2, h - 4); R(g, '#a0ecdc', 1, 1, w - 2, 2); for (var i = 0; i < 3; i++) R(g, '#2a7078', 6 + i * 20, 5, 14, 4); R(g, '#f2c050', w - 7, 3, 4, 4); }],
    suit: [36, 20, function (g, w, h) { R(g, '#7a2a3a', 0, 2, w, h - 2); R(g, '#d8504a', 1, 3, w - 2, h - 5); R(g, '#f08070', 1, 3, w - 2, 2); R(g, '#7a2a3a', 7, 2, 3, h); R(g, '#7a2a3a', w - 10, 2, 3, h); R(g, '#f4ecdc', 13, 8, 10, 6); R(g, '#3f78c8', 14, 9, 4, 3); R(g, '#4a3040', w / 2 - 6, 0, 12, 2); }],
    robe: [62, 30, function (g, w, h) { R(g, '#4a2a40', 0, 0, w, h); R(g, '#8a5478', 1, 1, w - 2, h - 2); R(g, '#c088a8', 1, 1, w - 2, 3); R(g, '#5c3454', 4, 8, w / 2 - 6, h - 13); R(g, '#5c3454', w / 2 + 2, 8, w / 2 - 6, h - 13); R(g, '#a46c90', 6, 10, w / 2 - 10, h - 17); R(g, '#a46c90', w / 2 + 4, 10, w / 2 - 10, h - 17); disc(g, '#f2c050', w / 2 - 5, 16, 2); disc(g, '#f2c050', w / 2 + 5, 16, 2); }],
    bed: [62, 28, function (g, w, h) { R(g, '#5a5a7a', 0, 0, w, h); R(g, '#f0f0ff', 1, 1, w - 2, 10); R(g, '#ffffff', 1, 1, w - 2, 3); for (var x = 5; x < w; x += 9) { R(g, '#a8b8e0', x, 4, 2, 7); } R(g, '#7a8cc8', 1, 11, w - 2, 5); R(g, '#4a5a90', 1, 15, w - 2, 2); R(g, '#c8a070', 1, 17, w - 2, 5); R(g, '#f0c890', 1, 17, w - 2, 1); R(g, '#8a6040', 1, 22, w - 2, 6); for (x = 7; x < w - 4; x += 12) { R(g, '#5a3a28', x, 23, 6, 4); } R(g, '#ff8a9a', 3, 2, 13, 6); R(g, '#ffc0c8', 3, 2, 13, 2); }],
    tub: [50, 24, function (g, w, h) { R(g, '#6a7088', 3, 3, w - 6, h - 5); R(g, '#eef2f8', 4, 3, w - 8, h - 8); R(g, '#c0c8d8', 6, 14, w - 12, 5); R(g, '#6a7088', 0, 0, w, 5); R(g, '#ffffff', 1, 0, w - 2, 3); R(g, '#f2c050', 8, h - 3, 5, 3); R(g, '#f2c050', w - 13, h - 3, 5, 3); }],
    fridge: [60, 27, function (g, w, h) { R(g, '#3a6a4a', 0, 0, w, h); R(g, '#74c884', 1, 1, w - 2, h - 2); R(g, '#c4f4cc', 1, 1, w - 2, 3); R(g, '#3a6a4a', 20, 1, 2, h - 2); R(g, '#f4ecdc', 12, 8, 3, 12); R(g, '#f4ecdc', 25, 8, 3, 12); R(g, '#ffd84a', 40, 9, 6, 6); R(g, '#e87aa8', 49, 13, 5, 5); }],
    piano: [64, 32, function (g, w, h) { R(g, '#1c1420', 0, 0, w, h); R(g, '#463248', 1, 1, w - 2, h - 2); R(g, '#80607c', 1, 1, w - 2, 3); R(g, '#f8f4ea', 4, 12, w - 8, 9); for (var x = 7; x < w - 6; x += 5) R(g, '#1c1420', x, 12, 1, 9); for (x = 6; x < w - 8; x += 5) if ((x / 5 | 0) % 4) R(g, '#1c1420', x, 12, 3, 5); R(g, '#2c1e30', 1, 22, w - 2, 9); }]
  };
  /* two that are too high to jump. In front of each comes a bed */
  STUFF.ward = [44, 86, function (g, w, h) { R(g, '#4a2418', 0, 0, w, h); R(g, '#9a5a34', 1, 1, w - 2, h - 2); R(g, '#d08a52', 1, 1, w - 2, 4); R(g, '#6e3a22', 1, 5, w - 2, 1); for (var i = 0; i < 2; i++) { var x = 4 + i * 19; R(g, '#6e3a22', x, 10, 17, 56); R(g, '#b87040', x + 2, 12, 13, 24); R(g, '#b87040', x + 2, 40, 13, 24); R(g, '#d89a60', x + 2, 12, 13, 1); R(g, '#d89a60', x + 2, 40, 13, 1); } disc(g, '#f2c050', 19, 40, 2); disc(g, '#f2c050', 26, 40, 2); R(g, '#6e3a22', 4, 70, 36, 12); R(g, '#b87040', 6, 72, 32, 8); disc(g, '#f2c050', 22, 76, 2); R(g, '#f4ecdc', 14, 0, 5, 1); }];
  STUFF.clock = [36, 90, function (g, w, h) { R(g, '#2a2038', 0, 0, w, h); R(g, '#5a4a80', 1, 1, w - 2, h - 2); R(g, '#8a78b8', 1, 1, w - 2, 4); disc(g, '#2a2038', 18, 22, 13); disc(g, '#fff6d8', 18, 22, 11); for (var i = 0; i < 12; i++) R(g, '#2a2038', 18 + Math.cos(i / 6 * PI) * 9 - 0.5, 22 + Math.sin(i / 6 * PI) * 9 - 0.5, 1, 1); line(g, '#d8504a', 18, 22, 18, 14, 2); line(g, '#2a2038', 18, 22, 24, 25, 2); R(g, '#2a2038', 8, 42, 20, 38); R(g, '#f8e0a0', 9, 43, 18, 36); line(g, '#8a5420', 18, 43, 21, 66, 2); disc(g, '#f2c050', 21, 68, 5); disc(g, '#fff0a8', 20, 67, 2); }];
  var SEQ = ['trunk', 'door', 'suit', 'tub', 'robe', 'bed', 'trunk', 'fridge', 'door', 'suit', 'piano', 'tub', 'bed'], TUNE = ['C5', 'D5', 'E5', 'G5', 'E5', 'D5', 'E5', 'A5', 'G5', 'E5', 'C5', 'D5', 'G4', 'C5', 'E5', 'G5', 'C6'];
  var stuffPic = function (k) { var q = STUFF[k]; return F.pic('st7' + k, q[0], q[1] + 14, function (g) { q[2](g, q[0], q[1]); g.globalCompositeOperation = 'source-atop'; R(g, 'rgba(40,16,24,.35)', 0, q[1], q[0], 14); g.globalCompositeOperation = 'source-over'; R(g, F.mix('#7a4c1a', '#1e1014', 0.3), 1, q[1], q[0] - 2, 14); }); };
  /* what comes down, with the gap in front of it: below the ledge, and above it */
  var LOWER = [['tub', 34], ['door', 36], ['bed', 38], ['ward', -7], ['trunk', 40], ['suit', 34], ['bed', 38], ['clock', -7]], UPPER = [['suit', 34], ['robe', 34], ['bed', 38], ['clock', -7], ['trunk', 36], ['tub', 30], ['door', 36], ['piano', 34], ['bed', 38], ['ward', -7], ['suit', 30], ['trunk', 32], ['robe', 30], ['tub', 30]];
  function thing(M, k, x, z) { var q = STUFF[k], t = { k: k, x: x, z: z, w: q[0], h: q[1], sq: 0, dip: 0, pad: null }; t.pad = { kind: 'pad', ride: 'moon', own: true, x: x - q[0] / 2, y: 0, x0: 0, y0: 0, w: q[0], h: 6, dx: 0, dy: 0, off: true, junk: t, f: function (m) { m.x = t.x - t.w / 2; m.y = t.y; m.off = t.up < 0.5; } }; place(M, t); M.tw.movers.push(t.pad); M.tw.on = true; M.s.st.push(t); return t; }
  /* it comes out of the keys at the top, and goes under in them at the bottom */
  function place(M, t) { var z = t.z, u = Math.max(0, Math.min(1, (z.x1 + 26 - t.x) / 50, (t.x - z.x0 + 6) / 40)); t.up = u; t.y = z.y(t.x) - (t.h + 10) * u * (2 - u) + 10 + t.dip - (t.leap || 0); t.pad.x = t.x - t.w / 2; t.pad.y = t.y; }

  F.level('19-7', {
    init: function (M) {
      var S = M.s, i, x; S.st = []; S.flow = 0; S.kn = [0, 0, 0]; S.pipe = 0; S.key = 0; S.kt = 0; S.bend = 0; S.lk = 0; S.v4 = 1.1; S.film = 0; S.step = 0; S.idle = 0; S.wait = 0; S.door = 0; M.leave = 22; M.quiet = 1;
      S.z0 = { x0: 14 * T, x1: 30 * T, y: function (x) { return 192 - (x - 14 * T) / 2; } }; S.z4 = { x0: S0, x1: SA, y: low7, list: LOWER, n: 0 }; S.z5 = { x0: SB, x1: S1, y: high7, list: UPPER, n: 0 }; M.drift = 0; S.hi = 0; S.mk = 1; S.ko = 0;
      thing(M, 'suit', 24 * T, S.z0); for (i = 0, x = S0 + 190; x < SA - 40; i++) { thing(M, SEQ[i % SEQ.length], x, S.z4); x += 60 + STUFF[SEQ[i % SEQ.length]][0] * 0.5; }
    },
    aim: function (M, a, t) {
      if (F.B.P.onGround) return; var d = a.vx > 0 ? 1 : -1; a.vx = d * 6; a.vy = -7.2; var gy = M.gy == null ? a.y + 10 : M.gy;
      /* close to a wall it goes just as high as he can jump from where he stood */
      if (!inShaft(a.x)) { if (d > 0) [A1, A2, END].forEach(function (c) { var q = c * T - 15 - a.x; if (q > -14 && q < 70 && c === END) a.y = Math.max(a.y, gy - 36); if (q > -14 && q < 70) a.vy = Math.max(-8, Math.min(c === END ? 0 : -0.4, (gy - (c === END ? 36 : 41) - a.y) / Math.max(2, q / 6))); }); return; }
      /* between the two walls it goes just as high on the other side as he can jump from here */
      var L = SH * T + 15, Z = A3 * T - 15, n = Math.max(3, (d > 0 ? Z - a.x : a.x - L) / 7), to = gy - 38; a.vx = d * 7; a.vy = Math.max(-8, Math.min(-0.4, (to - a.y) / n)); },
    kick: function (M, d) {
      var S = M.s, P = F.B.P, x = P.x + 5, i, B3 = bends[2];
      if (S.film) return true;
      if (Math.abs(x - KX) < 40 && P.y > KY - 60 && !S.key) { if (S.bend < 3 || !S.clear7) { if (!(S.wob > 10)) { S.wob = 34; F.tone(150, 0.16, 'square', 0.07, 110); F.tone(420, 0.12, 'triangle', 0.05, 300); F.B.shake(1); F.B.haptic(8); F.say(KX + 4, KY - 78, 'clonk.', '#d8b080', 36, 13); } return true; } S.key = 1; S.kt = 0; F.B.SFX.thud && F.B.SFX.thud(); F.tone(160, 0.5, 'square', 0.1, 90); F.tone(700, 0.3, 'triangle', 0.08, 1400); F.B.shake(5); F.B.haptic(30); F.say(KX, KY - 74, 'CLUNK!', '#ffe27a', 50, 18); return true; }
      for (i = 0; i < 3; i++) if (Math.abs(x + d * 6 - bends[i][0]) < 26 && Math.abs(P.y + 8 - bends[i][1]) < 34) { if (i === 2 && S.bend < 3) return true; S.kn[i]++; S.pipe = 14; S.pw = { x: bends[i][0], y: bends[i][1], t: 0 }; F.say(bends[i][0], bends[i][1] - 18, S.kn[i] < 3 ? 'Bonk.' : 'bonk.', '#d8b080', 40, 12); F.clank(0.55, 262); F.B.haptic(8); M.recEar = 1; S.quiet = 70; return true; }
      return false;
    },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, x = P.x + 5, i, c, slow = B.easy ? 0.72 : 1, st4 = S.key > 1;
      S.t = (S.t || 0) + 1; S.kind7 = 1 - 0.13 * Math.min(4, S.backs || 0); if (x > S0 + 160) S.high7 = 1; if (S.high7 && x < S0 + 30 && st4) { S.high7 = 0; S.backs = (S.backs || 0) + 1; } if (x > SB + 160) S.high5 = 1; if (S.high5 && x < SB + 20) { S.high5 = 0; S.backs = (S.backs || 0) + 1; } S.hi += ((x > SA - 40 ? 1 : 0) - S.hi) * 0.035; if (S.wob > 0) S.wob--;
      if (S.ko > 0) { S.ko--; P.vx = -4.6; B.input.jumpBuf = 0; P.jumpT = null; }                                                 /* every time it takes him all the way back it runs a bit slower */
      if (S.t === 1) CAN.forEach(function (q) { B.candles.push({ x: q[0] - 3, y: q[1] - 5, w: 6, h: 10, got: false }); });
      /* the keys: they take him back down. On a shelf nothing slides, and near the top nothing at all */
      c = at(x); S.on = 0; S.v = x < END * T ? (x > S0 - 8 && x < S1 ? (st4 ? 2.85 * S.kind7 : 3.6) : 0.62) * slow : 0; S.flow += x > S0 - 200 ? 0 : 0.62 * slow; S.flow4 = (S.flow4 || 0) + (st4 ? 1.1 + S.v4 * 0.8 : S.key ? 0.4 : 1.1);
      if (c && !c.w && P.onGround && !P.rideM && !P.dead && Math.abs(P.y + P.h - ground(x)) < 5 && S.v) {
        S.on = 1; S.carry = S.v; if (!B.solid(Math.floor((P.x - S.v) / T), Math.floor((P.y + 8) / T))) P.x -= S.v; if (S.t % 5 === 0) { B.dust(P.x + 5 + (S.t % 3) * 4, P.y + P.h, 1, S.t % 2 ? '#ffe08a' : '#c8892c'); } if (S.t % 9 === 0) F.tone(1500 + F.hash(S.t, 3) % 1400, 0.05, 'triangle', 0.016);
      }
      /* and who jumps off something that moves goes on moving with it */
      else if (c && !c.w && S.v && !P.onGround && !P.dead && Math.abs(P.y + P.h - ground(x)) < 10) { S.carry = S.v; if (!B.solid(Math.floor((P.x - S.v) / T), Math.floor((P.y + 8) / T))) P.x -= S.v; } else if (P.onGround || P.dead) S.carry = 0; else if (S.carry && !B.solid(Math.floor((P.x - S.carry) / T), Math.floor((P.y + 8) / T))) P.x -= S.carry;
      /* what sticks in a wall of keys slides, too, only slower */
      M.things.forEach(function (t) { if (t.st !== 'stuck') return; if (t.x < END * T - 40) { t.y += 0.31 * slow; if (S.t % 6 === 0) B.dust(t.x + 12, t.y + 4, 1, '#ffe08a'); } else { if (!t.held7) t.held7 = 1; if (t.by) t.t = Math.min(t.t, 60); else if (t.t > 60 && t.y < prof[END - 1].a - 52 || t.t > 420 && P.onGround && !P.rideM) F.back(M, t); } var g = ground(t.x - 14); if (t.y + 8 > g) F.back(M, t); });
      shaft(M);
      /* on Same's ring his own one comes back to him by itself */
      if (P.onGround && P.rideM && P.rideM.thing && P.rideM.thing.by && x < END * T - 90) M.things.forEach(function (t) { if (t.st === 'stuck' && !t.by) F.back(M, t); });
      if (P.onGround && !P.rideM) M.things.forEach(function (t) { if (t.st === 'stuck' && !t.by && (Math.abs(t.x - x) > 50 && P.y + P.h < t.y - 8 || c && c.w && t.t > 200 && Math.abs(t.x - x) > 90)) F.back(M, t); });   /* once he's up there, too */
      if (!S.film) M.noKick = st4 && (x > S0 - 4 && x < SA || x > SB && x < S1) || x > (TOP - 1) * T ? 1 : 0;
      junk(M, slow); ride(M); ladder(M, x);
      if (S.pipe > 0) S.pipe--; if (S.pw && ++S.pw.t > 60) S.pw = null;
      if (S.bend > 2 && !S.clear7 && (++S.lk > 500 || M.said[2] && !B.line() && !M.cq.length)) S.clear7 = 1;                    /* the key waits till he has said it */
      bend(M); bigKey(M); film(M);
      /* a word of help */
      if (x > L2 * T && x < A2 * T + 8 && P.y > prof[A2 + 1].b) { if (++S.wait === 480) F.soon(4); if (S.wait === 2000) more(M, x, P.y); } if (x > SH * T && x < A3 * T + 8) { S.wait2 = (S.wait2 || 0) + 1; if (S.wait2 === 300) F.soon(15); if (S.wait2 === 900) F.cue(4, true); }
      if (S.filmed && x > (END - 9) * T && x < END * T + 4 && P.y > prof[END + 1].b) { S.wait3 = (S.wait3 || 0) + 1; if (S.wait3 === 480) F.cue(4, true); }
      if (S.clear7 && !S.key && x > S4 * T - 40 && ++S.idle === 300) F.soon(3);
      ending(M, x);
      var g = S.goldOff ? null : B.gold(); if (g && !g.got) { if (S.gold) { S.gy = Math.max(-34, (S.gy || 0) - 1.4); g.x = KX - 6; g.y = KY + S.gy; } else g.y = 900; } else if (g) S.goldOff = 1;
    },
    slam: function (M, x, y) { var S = M.s; if (S.key > 1 && !S.gold && Math.abs(x - KX) < 22 && Math.abs(y - KY) < 30) { S.gold = 1; F.B.SFX.thud && F.B.SFX.thud(); F.B.shake(3); F.B.dust(KX, KY, 12, '#ffe08a'); F.say(KX, KY - 44, 'CLICK!', '#ffe27a', 40); F.tone(660, 0.4, 'triangle', 0.08, 1320); } },
    /* at the last wall nothing slides: so there Same's ring meets his, and goes on to the end of it */
    stuck: function (M, t) { if (!t.by || t.x < END * T - 24) return; var o = M.things.find(function (q) { return !q.by && q.st === 'stuck' && q.x > END * T - 24; }); if (o) { t.x = o.x - 30; t.y = o.y; } },
    again: function (M) { M.things.forEach(function (t) { if (t.st === 'stuck' && !t.by) F.back(M, t); }); },
    cam: function (M, want) {
      var S = M.s, B = F.B, P = B.P, x = P.x + 5; if (S.film) return null; if (inShaft(x) && P.y < prof[LH].a - 30) return Math.min(M.gy - 150, P.y - 70); if (S.key === 1) return KY - 172; if (x < S0 - 20 || x > S1 + 30 || S.key < 2) return null;
      return Math.min(P.y + 16 - 128, hill(x) - 140);   /* on the big slope he sees more of what's coming */
    },
    hall: function (M) { var S = M.s, B = F.B, P = B.P; if (S.bend > 0 && S.bend < 3) return Math.round(BEND - B.W * 0.5); if (S.key > 1 && P.x > S0 - 40 && P.x < S1 - 40) { S.lx = S.lx == null ? B.camX : S.lx + ((P.x + 5 - B.W * 0.4) - S.lx) * 0.1; return S.lx + (S.lx - B.camX) * 2; } S.lx = null; return null; },
    sky: sky, tile: tile, below: below, back: back, mid: mid, over: over,
    look: function (M) { var S = M.s; return { lay: { L2: L2, A2: A2, LH: LH, SH: SH, A3: A3, L3: L3, S4: S4, L4: L4, LM: LM, LN: LN, yT: prof[END + 1].b, END: END, TOP: TOP, y2: prof[L2].a, yL3: prof[L3].a }, clear7: S.clear7 | 0, door: +(S.door || 0).toFixed(1), v4: S.v4, cap: M.cap, thumps: S.thumps | 0, key: S.key, bend: S.bend, film: S.film, on: S.on, kn: S.kn.join(), step: S.step, st: S.st.filter(function (t) { return t.z !== S.z0 && t.up > 0.6; }).map(function (t) { return [Math.round(t.x), Math.round(t.y), t.w, t.k]; }).sort(function (a, b) { return a[0] - b[0]; }) }; }
  });

  /* who's been at one wall for forty seconds gets the old crab's ladder: it comes down from above, and stays */
  function ladder(M, x) {
    var S = M.s, P = F.B.P, w = [A1, A2, A3, END], i, c, y; S.ld = S.ld || [0, 0, 0, 0]; S.lads = S.lads || [];
    for (i = 0; i < 4; i++) { c = w[i]; if (x > (c - 10) * T && x < c * T + 4 && P.y + P.h > prof[c + 1].b + 4 && !P.dead && !S.film) { if (++S.ld[i] === (F.B.easy ? 1500 : 2400)) { S.lads.push({ x: c * T - (i === 3 ? 66 : 30), y0: prof[c + 1].b - 6, y1: ground(c * T - 20), t: 0 }); F.B.SFX.thud && F.B.SFX.thud(); F.say(c * T - 16, P.y - 40, 'CLONK!', '#ffe27a', 50); for (y = ground(c * T - 20) - 40; y > prof[c + 1].b + 20; y -= 38) M.tw.movers.push(step7(c * T - (i === 3 ? 68 : 32), y)); } } }
  }
  var step7 = function (x, y) { return { kind: 'pad', ride: 'moon', own: true, x: x, y: y, x0: 0, y0: 0, w: 32, h: 6, dx: 0, dy: 0, off: false, f: function (m) { m.x = x; m.y = y; } }; };
  function ladderDraw(M, g, ox) { (M.s.lads || []).forEach(function (q) { q.t++; var d = Math.max(0, 1 - q.t / 20) * -160, X = Math.round(q.x - ox), y; for (var i = 0; i < 2; i++) { R(g, O, X + i * 24 - 1, q.y0 + d, 6, q.y1 - q.y0); R(g, '#c89058', X + i * 24, q.y0 + d + 1, 4, q.y1 - q.y0 - 2); R(g, '#f0c890', X + i * 24, q.y0 + d + 1, 1, q.y1 - q.y0 - 2); } for (y = q.y1 - 40; y > q.y0 + 20; y -= 38) { R(g, O, X - 3, y + d - 1, 34, 7); R(g, '#e0b070', X - 2, y + d, 32, 5); R(g, '#fff0c0', X - 2, y + d, 32, 1); } }); }
  /* who's been at it for a long time gets a second ring: it falls out of the heap */
  function more(M, x, y) { if (M.cap > 1) return; M.cap = 2; F.drop(M, 'ring', x, Math.min(y, ground(x)) - 70); F.say(x, y - 60, 'CLINK!', '#ffe27a', 40); F.tone(1500, 0.1, 'square', 0.04); }
  /* ---- everything that ever got lost, on its way down ---- */
  function junk(M, slow) {
    var S = M.s, P = F.B.P, B = F.B, go4 = S.key > 1, u4 = (P.x - SB) / (S1 - SB); S.v4 = 1.1 + (B.easy ? 0.4 : 0.8) * F.clamp((u4 - 0.3) / 0.2, 0, 1);
    S.st.forEach(function (t) {
      var v = t.z === S.z0 ? 0.62 * slow : go4 ? S.v4 * slow * S.kind7 : 0; t.x -= v; if (t.sq > 0) t.sq--; var on = P.rideM === t.pad && P.onGround; t.dip += ((on ? 3 : 0) - t.dip) * 0.3;
      if (on && !t.was) { t.sq = 9; B.dust(t.x, t.y + t.h, 5, '#ffe08a'); if (t.z !== S.z0) { var n = N[TUNE[S.step++ % TUNE.length]]; F.tone(n, 0.7, 'triangle', 0.09); F.tone(n / 2, 0.9, 'sine', 0.06); if (t.k === 'piano') { F.tone(n * 1.25, 0.8, 'triangle', 0.05); F.tone(n * 1.5, 0.8, 'triangle', 0.05); } } else F.tone(170, 0.08, 'triangle', 0.06); }
      if (t.k === 'bed' && t.was && !P.onGround && P.vy < -3 && !P.dead && !t.bo && !S.ko) { P.vy = -10.6; P.cuttable = false; t.bo = 20; S.boing = S.t; t.sq = 12; P.stretch = 8; F.tone(200, 0.24, 'triangle', 0.1, 760); F.tone(400, 0.2, 'sine', 0.05, 1200); B.dust(t.x, t.y, 8, '#ffffff'); F.say(t.x, t.y - 16, 'BOING!', '#ffffff', 34, 14); } if (t.bo > 0) t.bo--;
      t.was = on; place(M, t); if (go4 && S.t % 16 === 0 && t.up > 0.6 && Math.abs(t.x - P.x) < 300) B.dust(t.x - t.w / 2, t.y + t.h, 2, '#ffe08a');
      /* a wardrobe is a wall, and it's on its way down. Who bounces off the bed too short, or leans on it, gets the door. (Who only lands on the bed in front of it doesn't) */
      var hit = t.h > 60 && t.up > 0.7 && !P.dead && P.x + 11 > t.x - t.w / 2 && P.x + 5 < t.x && P.y + P.h > t.y + 9 && P.y < t.y + t.h; if (t.door > 0) t.door--;
      if (hit) { P.x = t.x - t.w / 2 - 11; P.vx = Math.min(0, P.vx); if (!(t.bump > S.t)) { t.bump = S.t + 40; F.tone(130, 0.12, 'square', 0.06, 80); B.dust(P.x + 10, P.y + 6, 5, '#ffe08a'); t.sq = 7; } t.lean = (t.lean || 0) + 1; if (!S.ko && (!P.onGround && P.vy > 0.5 && S.t - (S.boing || -99) < 80 || t.lean > (B.easy ? 70 : 30))) { t.lean = 0; t.door = 56; S.ko = S.thumps > 4 ? 15 : 32; S.thumps = (S.thumps || 0) + 1; P.vy = -4.8; P.onGround = false; P.rideM = null; P.cuttable = false; B.shake(4); B.haptic(30); if (B.SFX.thud) B.SFX.thud(); F.tone(95, 0.3, 'square', 0.12, 50); F.say(P.x, P.y - 22, t.k === 'clock' ? 'DONG!' : 'THUMP!', '#ffe27a', 46, 20); if (t.k === 'clock') F.tone(392, 0.9, 'triangle', 0.1, 388); B.dust(P.x + 8, P.y + 8, 10, '#ffffff'); } } else if (t.lean > 0) t.lean--;
      if (t.x < t.z.x0 - 30) { t.gone = 1; t.pad.off = true; if (P.rideM === t.pad) P.rideM = null; }
    });
    S.st = S.st.filter(function (t) { if (t.gone) M.tw.movers.splice(M.tw.movers.indexOf(t.pad), 1); return !t.gone; });
    /* a stream begins just outside the picture, and each half of the hill has its own */
    if (go4) [S.z4, S.z5].forEach(function (z) { if (P.x < z.x0 - 330 || P.x > z.x1 + 200) return; var top = -1e9; S.st.forEach(function (t) { if (t.z === z) top = Math.max(top, t.x + t.w / 2); });
      for (var guard = 0; guard < 6; guard++) { if (top < z.x0) top = Math.max(z.x0 + 170, P.x + 230); if (top > Math.min(P.x + 470, z.x1 + 10)) break; var q1 = z.list[z.n % z.list.length], w1 = STUFF[q1[0]][0], x1 = top + q1[1] + w1 / 2; if (x1 - w1 / 2 > z.x1 + 20) break; z.n++; thing(M, q1[0], x1, z); top = x1 + w1 / 2; } });
    if (P.x < 40 * T && !S.st.some(function (t) { return t.z === S.z0 && t.x > 21 * T; })) thing(M, ['trunk', 'suit', 'tub'][(S.n0 = (S.n0 || 0) + 1) % 3], S.z0.x1 + 20, S.z0);
    if (go4 && P.x > S0 - 300 && P.x < S1 + 60) { if (S.t % 4 === 0) F.tone(1200 + F.hash(S.t, 9) % 2400, 0.05, 'triangle', 0.012); if (S.t % (S.v4 > 1.5 ? 24 : 50) < 2) B.shake(S.v4 > 1.5 ? 1.5 : 0.8); }
  }
  /* ---- THE SHAFT: two walls, two rings. The one he has left comes back to him ---- */
  var inShaft = function (x) { return x > SH * T - 2 && x < A3 * T + 2; };
  function shaft(M) {
    var S = M.s, P = F.B.P, x = P.x + 5, r = P.onGround && P.rideM && P.rideM.thing; 
    /* in here Same takes the other side: he rolls over, and what he sticks, he sticks on the other wall */
    var cx = (SH + A3) * T / 2, Q = M.same, e = Q && Q.q[Q.q.length - 1]; S.mk = F.clamp(S.mk + (inShaft(x) ? -0.12 : 0.12), -1, 1); if (e && S.mk < 1 && !e.m) { e.m = 1; e.x = cx + (e.x - cx) * S.mk; if (S.mk < 0) e.face = -e.face; }
    if (M.recKick && inShaft(M.recKick.x)) { M.recKick.x = 2 * cx - M.recKick.x; M.recKick.vx = -M.recKick.vx; }
    if (inShaft(x) && r && !r.by) M.things.forEach(function (t) { if (t !== r && t.st === 'stuck' && !t.by) F.back(M, t); });
    if (!S.up7 && x > A3 * T + 6 && P.onGround && P.y + P.h <= prof[L3].a + 2) {                                      /* the heap wants its ring back */
      S.up7 = 1; M.cap = 1; var own = M.things.filter(function (t) { return !t.by && t.own && t.st !== 'gone'; }); if (own.length > 1) { var t = own.find(function (t) { return t.st !== 'held'; }) || M.held[M.held.length - 1]; S.off7 = { x: t.st === 'held' ? P.x + 5 : t.x, y: t.st === 'held' ? P.y - 14 : t.y, vx: -1.6, vy: -2.6, t: 0 }; t.st = 'gone'; M.held = M.held.filter(function (z) { return z !== t; }); F.tone(1500, 0.12, 'square', 0.04); F.tone(1100, 0.2, 'triangle', 0.05); }
    }
    if (S.off7) { var o = S.off7; o.t++; o.x += o.vx; o.vy += 0.22; o.y += o.vy; if (o.x > A3 * T + 4 && o.y > prof[L3].a - 8 && o.vy > 0) { o.y = prof[L3].a - 8; o.vy = -1.8; F.tone(1300, 0.06, 'triangle', 0.04); } if (o.t > 160) S.off7 = null; }
  }
  /* ---- SAME ON THE BIG SLOPE: he rides on what comes down, and hops on to the next one, always a bit behind ---- */
  function ride(M) {
    var S = M.s, P = F.B.P, Q = M.same, q = S.sr, t, b; if (!Q || S.key < 2) return; if (!q) { var z = P.x < SA + 20 ? S.z4 : S.z5; if (P.x < z.x0 + 90 || P.x > z.x1 || z.off) return; q = S.sr = { on: null, k: 0, z: z }; Q.stay = 1; Q.q = []; Q.shx = 0; }
    var Z = q.z; if (P.x < Z.x0 - 60 && P.onGround) { S.sr = null; Q.stay = 0; return; } Q.q = []; Q.stay = 1; Q.up = 0;
    if (q.k) { q.k++; b = q.k / 30; var tx = q.to ? q.to.x : Z.x1 + 20, ty = q.to ? q.to.y : Z.y(Z.x1); if (q.to && q.to.gone) q.to = null; Q.x = q.x0 + (tx - q.x0) * b; Q.f = q.f0 + (ty - q.f0) * b - Math.sin(b * PI) * 52; Q.g = 0; Q.face = 1; if (b >= 1) { q.k = 0; q.on = q.to; q.wait = 16; Q.g = 1; Q.sq = 8; Q.x = tx; Q.f = ty; if (q.on) q.on.sq = 7; if (q.last) { S.sr = null; Z.off = 1; Q.stay = 0; return; } if (++q.n % 3 === 1) F.say(Q.x, Q.f - 32, 'SAME.', '#8fe8ff', 30); } return; }
    if (q.n == null) q.n = 0; if (q.on && (q.on.gone || q.on.up < 0.5)) q.on = null; if (q.on) { Q.x = q.on.x; Q.f = q.on.y; Q.g = 1; } else { if (Q.x > Z.x0 - 14) Q.x = Math.max(Z.x0 - 14, Q.x - 2.4); Q.f = Q.x > Z.x0 ? Z.y(Q.x) : Z.y(Z.x0); Q.g = 1; }
    if (q.wait > 0) { q.wait--; return; }
    if (P.x > Z.x1 + 24 && P.onGround && Q.x > Z.x1 - 220) { q.k = 1; q.to = null; q.last = 1; q.x0 = Q.x; q.f0 = Q.f; return; }
    if (P.x > Z.x1 + 24 && Q.x < P.x - 420) { Q.x = Z.x1 - 200; t = S.st.filter(function (t) { return t.z === Z && t.up > 0.7 && t.x < Z.x1 - 100; }).pop(); if (t) { q.on = t; } return; }
    if (Q.x < P.x - 74 || !q.on) { t = S.st.filter(function (t) { return t.z === Z && t.up > 0.7 && t.x > Q.x + 14 && t.x < Q.x + 190 && t.x < P.x + 30 && t.x > Z.x0 + 40; }).sort(function (a, b) { return b.x - a.x; })[0]; if (t && t !== q.on) { q.k = 1; q.to = t; q.x0 = Q.x; q.f0 = Q.f; F.tone(523, 0.08, 'square', 0.02, 300); } }
  }
  /* ---- THE ONE DOOR: he says it, somebody beeps a name twice, and it opens. The door is the goal ---- */
  function ending(M, x) {
    var S = M.s, B = F.B, P = B.P, G = B.L.goal, dx = (TOP + 21) * T + 8; if (G) { G.tx = -60; G.x = S.in7 > 72 ? dx - 12 : 1e7; }
    if (!S.end && S.filmed) { S.end = 1; F.cue(13); }
    if (S.end === 1 && x > (END + 1) * T && P.onGround && !B.line()) { S.end = 2; S.et = 0; F.cue(14); }
    if (S.end === 2) { S.et++; if (S.et === 118 || S.et === 144) { F.tone(S.et === 118 ? 880 : 1175, 0.16, 'square', 0.04); F.tone(S.et === 118 ? 440 : 587, 0.3, 'sine', 0.05); F.say(S.et === 118 ? dx - 26 : dx + 22, prof[TOP].b - (S.et === 118 ? 108 : 116), 'beep', '#c79bff', 60, 14); } if (S.et > 156 && x > (TOP + 2) * T) { S.end = 3; F.tone(2093, 0.9, 'sine', 0.05); F.tone(3136, 0.7, 'sine', 0.025); F.tone(110, 0.8, 'triangle', 0.06, 80); } }
    if (S.end === 3) S.door = Math.min(1, S.door + 0.022); if (S.door < 0.6 && P.x > dx - 34) { P.x = dx - 34; P.vx = Math.min(0, P.vx); }
    /* he stands in the doorway for a moment. Far inside there's something purple. It goes twice */
    if (S.door > 0.6 && P.x > dx - 14 && !B.L.cleared) { S.in7 = (S.in7 || 0) + 1; if (S.in7 < 74) { P.x = dx - 14; P.vx = 0; B.input.jumpBuf = 0; } if (S.in7 === 22 || S.in7 === 44) F.tone(S.in7 === 22 ? 440 : 587, 0.5, 'sine', 0.05); }
    if (B.L.cleared) { M.fin = 1; S.gl = (S.gl || 0) + 1; }
  }
  /* the third bend: he stands there. So Same rolls up to the pipe, for the first time ever, and knocks. Three quick ones and a slow one */
  function bend(M) {
    var S = M.s, P = F.B.P, Q = M.same; if (S.bend > 2 || !Q) return;
    if (!S.bend) { if (Math.abs(P.x + 5 - BEND) < 74 && P.onGround && P.y + P.h === KY) { S.bend = 1; S.bt = 0; Q.stay = 1; S.sx = Q.x; if (Math.abs(Q.f - KY) > 4 || Math.abs(Q.x - BEND) > 220) { S.sx = Q.x = L3 * T + 12; } Q.f = KY; Q.g = 1; Q.shx = 0; } return; }
    var t = ++S.bt, tx = BEND - 15; Q.q = [];
    if (t < 46) { var u = t / 46; u = u * u * (3 - 2 * u); Q.x = S.sx + (tx - S.sx) * u; Q.f = KY; Q.face = 1; }
    [64, 78, 92, 124].forEach(function (k) { if (t === k) { F.clank(0.6, 294); S.pipe = 12; Q.sq = 7; S.pw = { x: BEND, y: bends[2][1], t: 0 }; F.say(BEND + 6, bends[2][1] - 12, 'bonk', '#8fe8ff', 30, 11); } });
    if (t === 140) Q.ear = 90; if (t === 236) F.soon(1, 2); if (t === 262) { Q.heart = 60; }
    if (t > 250) { S.bend = 3; Q.stay = 0; Q.q = []; }
  }
  /* the big key: nobody can walk up there. But he can be the one who starts it */
  function bigKey(M) {
    var S = M.s; if (!S.key) return; S.kt++;
    if (S.key === 1) { if (S.kt % 5 === 0) { F.tone(90 + F.hash(S.kt, 2) % 60, 0.14, 'square', 0.03); F.B.shake(1.6); } if (S.kt > 34) { S.key = 2; F.B.shake(6); F.tone(70, 1.2, 'sawtooth', 0.06, 50); for (var i = 0; i < 14; i++) F.tone(900 + F.hash(i, 4) % 2600, 0.1, 'triangle', 0.02); } }
  }

  /* ---- THE PIPE, and it doesn't answer ---- */
  var PB = (L2 + 4) * T, Y2 = prof[L2].a - 24, P0 = [[-40, 40], [504, 40], [504, Y2], [PB, Y2], [PB, KY - 24], [BEND, KY - 24], [BEND, KY - 300], [BEND + 420, KY - 300], [BEND + 420, prof[L4].b - 64], [S1 + 330, prof[L4].b - 64], [S1 + 330, prof[L4].b - 520]], bends = [[504, 40], [PB, Y2], [BEND, KY - 24]];
  function pipeDraw(M, g, ox) {
    var S = M.s, j = S.pipe > 0 ? Math.round(Math.sin(S.pipe * 2.4) * S.pipe / 6) : 0, i, a, b, q, X, Y, n;
    for (i = 1; i < P0.length; i++) { a = P0[i - 1]; b = P0[i]; if (a[1] === b[1]) { for (q = a[0]; q < b[0]; q += 96) if (F.seen(q, 98)) { n = Math.min(96, b[0] - q) + 2; g.drawImage(F.pipeBit(0), 0, 0, n, 14, Math.round(q - ox) - 1, a[1] - 7 + j, n, 14); } } else if (F.seen(a[0] - 10, 20)) { X = Math.round(a[0] - ox); Y = Math.min(a[1], b[1]); for (q = Y; q < Math.max(a[1], b[1]); q += 48) { n = Math.min(48, Math.max(a[1], b[1]) - q) + 2; if (q + 48 > F.B.camY - F.B.VT && q < F.B.camY + F.B.H + 200) g.drawImage(F.pipeBit(1), 0, 0, 14, n, X - 7 + j, q - 1, 14, n); } } }
    P0.forEach(function (p, i) { if (i && i < P0.length - 1 && F.seen(p[0] - 14, 28)) { X = Math.round(p[0] - ox) + j; disc(g, O, X, p[1], 12); disc(g, '#9c6026', X, p[1], 11); disc(g, '#e0a040', X - 1, p[1] - 1, 9); disc(g, '#ffd880', X - 2, p[1] - 3, 5); } });
    if (S.pw) { g.globalAlpha = 0.7 - S.pw.t / 90; for (i = 1; i < 4; i++) { q = S.pw.t * 1.2 + i * 5; for (n = 0; n < 12; n++) R(g, '#ffe8b0', S.pw.x - ox + Math.cos(n / 12 * TAU) * q, S.pw.y + Math.sin(n / 12 * TAU) * q * 0.8, 2, 2); } g.globalAlpha = 1; }
  }

  /* ---- DRAWING THE HEAP ---- */
  function path(g, ox, dy, c0, c1) { var c, q, open = 0, X; g.beginPath(); for (c = c0; c <= c1; c++) { q = prof[c]; if (c >= prof.length) q = null; X = c * T - ox; if (q) { if (!open) { g.moveTo(X, 900); open = 1; } g.lineTo(X, q.a + dy + (q.w ? 32 : 0)); g.lineTo(X + T, q.b + dy + (q.w ? 32 : 0)); } else if (open) { g.lineTo(X, 900); g.closePath(); open = 0; } } if (open) { g.lineTo((c1 + 1) * T - ox, 900); g.closePath(); } }
  function fill(g, im, ox, y0, y1, sx, sy) { var w = im.width, hh = im.height, a = -(((ox * 1 - sx) % w) + w) % w, x, y, b = Math.floor((y0 - sy) / hh) * hh + sy; for (x = a; x < F.B.W; x += w) for (y = b; y < y1; y += hh) g.drawImage(im, Math.round(x), Math.round(y)); }
  function heapDraw(M, g, ox) {
    var B = F.B, S = M.s, c0 = Math.max(0, Math.floor(ox / T) - 1), c1 = Math.min(prof.length - 1, Math.floor((ox + B.W) / T) + 1), y0 = B.camY - B.VT - 10, y1 = B.camY + B.H + 20, c, q, X, i;
    g.save(); path(g, ox, 0, c0, c1); g.clip(); fill(g, MIDK(), ox, y0, y1, 0, 0); g.restore();
    g.save(); path(g, ox, 52, c0, c1); g.clip(); fill(g, DEEP(), ox, y0, y1, 0, 0); g.restore();
    /* the surface: bright, and it moves. On a slope it's a slanted strip that runs down */
    var bd = BAND(), fl = FALL();
    for (c = c0; c <= c1; c++) { q = prof[c]; if (!q || q.w) continue; X = c * T - ox; if (q.a !== q.b) { var c9 = c; while (c9 < c1 && prof[c9 + 1] && !prof[c9 + 1].w && prof[c9 + 1].a !== prof[c9 + 1].b) c9++; var L = (c9 + 1 - c) * T, s4 = c * T >= S0 - 1 && c * T < S1, end = c >= END, f = end ? 0 : s4 ? S.flow4 : S.flow, w0 = Math.min(L, B.W + 64); g.save(); g.transform(1, -0.5, 0, 1, X, q.a); g.beginPath(); g.rect(0, 0, L, 26); g.clip(); for (i = -(((c * T + f) % 128) + 128) % 128; i < L; i += 128) g.drawImage(bd, Math.round(i), 0); g.fillStyle = 'rgba(255,244,190,.5)'; g.fillRect(0, 0, L, 1); g.fillStyle = 'rgba(60,24,20,.28)'; g.fillRect(0, 18, L, 8); g.restore(); c = c9; continue; }
      /* a wall of keys: they pour down over its face */
      var pv = prof[c - 1], bot = pv ? pv.b : 420; g.save(); g.beginPath(); g.rect(X - 3, q.a - 2, 22, bot - q.a + 2); g.clip(); var f2 = c >= END ? 0 : S.flow * 1.6; for (i = q.a - 128 + (((f2 % 128) + 128) % 128); i < bot; i += 128) if (i + 128 > y0 && i < y1) g.drawImage(fl, X - 5, Math.round(i)); g.fillStyle = 'rgba(255,240,180,.4)'; g.fillRect(X - 3, q.a - 2, 1, bot - q.a); g.fillStyle = 'rgba(60,24,20,.35)'; g.fillRect(X + 13, q.a, 6, bot - q.a); g.restore(); }
    /* glints */
    for (i = 0; i < 16; i++) { var k = Math.floor((B.frame + i * 17) / 60), hsh = F.hash(k, i), gx = c0 * T + hsh % (B.W + 32), gq = at(gx), t = (B.frame + i * 17) % 60; if (t < 18 && gq && !gq.w) { var gy = ground(gx) + 3 + (hsh >> 6) % 60, z = t < 9 ? t / 3 : (18 - t) / 3; R(g, '#fffbe0', gx - ox - z, gy, z * 2 + 1, 1); R(g, '#fffbe0', gx - ox, gy - z, 1, z * 2 + 1); } }
  }
  function tile(M, t, tx, ty, sx, sy) { var q = prof[tx]; if (t >= 10 && t <= 13) return true; if (!q) return false; if (!q.w) return true; return ty * T >= q.a + 32; }
  function below(M, y, hh) { var B = F.B, g = B.ctx, ox = Math.round(B.camX), k = g.createLinearGradient(0, y, 0, y + Math.max(120, hh)); k.addColorStop(0, '#b87850'); k.addColorStop(1, '#5a3038'); g.fillStyle = k; g.fillRect(0, y, B.W, hh); g.save(); g.beginPath(); for (var c = Math.floor(ox / T); c <= Math.floor((ox + B.W) / T); c++) if (prof[Math.max(0, c)]) g.rect(c * T - ox, y, T, hh); g.clip(); fill(g, DEEP(), ox, y, y + hh, 0, 0); g.fillStyle = 'rgba(30,14,20,.35)'; g.fillRect(0, y, B.W, hh); g.restore(); return true; }

  /* far away: the same mountain, bigger, with a lit door at the very top */
  var peak = function () { return F.pic('peak7', 520, 420, function (g) {
    poly(g, '#a86a48', [[0, 420], [70, 330], [130, 290], [190, 200], [226, 176], [262, 84], [282, 40], [300, 40], [330, 110], [372, 186], [400, 210], [450, 310], [520, 420]]); poly(g, '#8a5040', [[300, 40], [330, 110], [372, 186], [400, 210], [450, 310], [520, 420], [330, 420], [352, 300], [316, 220], [324, 130], [296, 80]]); poly(g, '#c88a58', [[0, 420], [70, 330], [130, 290], [190, 200], [226, 176], [262, 84], [282, 40], [276, 110], [240, 210], [212, 230], [150, 320], [110, 420]]);
    g.globalCompositeOperation = 'source-atop'; for (var k = 0; k < 420; k++) { var q = F.hash(k, 61), x = q % 520, y = (q >> 5) % 420; R(g, ['#e0a868', '#c88a58', '#7a4438'][k % 3], x, y, 3, 1); R(g, '#7a4438', x + 1, y + 1, 2, 1); } g.globalCompositeOperation = 'source-over';
  }, true); };
  function sky(M, g) {
    var B = F.B, W0 = B.W, u = Math.max(0, Math.min(1, B.camX / (TOP * T))), x = W0 * (0.74 - u * 0.12); B.glowDisc(x, 60 - B.camY * 0.02, 120, 'rgba(255,236,170,.75)', 0.75); disc(g, '#fff6cc', x, 60 - B.camY * 0.02, 22);
    /* long rays */
    g.save(); g.globalAlpha = 0.09; g.fillStyle = '#fff4c0'; for (var i = 0; i < 5; i++) { var a = 2.0 + i * 0.32 + Math.sin(B.frame / 240 + i) * 0.03; g.beginPath(); g.moveTo(x, 60); g.lineTo(x + Math.cos(a) * 620, 60 + Math.sin(a) * 620); g.lineTo(x + Math.cos(a + 0.12) * 620, 60 + Math.sin(a + 0.12) * 620); g.closePath(); g.fill(); } g.restore();
  }
  /* above the ledge halfway: over the clouds. It's evening up here, and what nobody ever found a name for hangs down on long threads */
  var cloud = function (k) { return F.pic('cloud7' + k, 560, 130, function (g) { var c = [['#8a5a9a', '#a874a8', '#c890b0'], ['#d88a84', '#f0ac8c', '#ffd0a0'], ['#f0a878', '#ffcf8c', '#fff0be']][k], x, i; for (i = 0; i < 3; i++) for (x = 0; x < 14; x++) { var q = F.hash(x + i * 17, k + 5), rr = 22 + q % 20; F.oval(g, c[i], (x * 40 + (q >> 5) % 24), 44 + (q >> 9) % 16 + i * 7, rr * 1.3, rr * 0.8); if (x === 0) F.oval(g, c[i], 560 + (q >> 5) % 24, 44 + (q >> 9) % 16 + i * 7, rr * 1.3, rr * 0.8); } R(g, c[2], 0, 74, 560, 60); }, true); };
  function high(M, g) {
    var B = F.B, S = M.s, a = S.hi, W0 = B.W, y0 = B.camY, top = y0 - B.VT - 6, H0 = B.H, i, k, x, y, n; if (a < 0.02) return; g.save(); g.globalAlpha = a;
    var q = g.createLinearGradient(0, top, 0, y0 + H0); [[0, '#17163e'], [0.35, '#35296a'], [0.62, '#7a4688'], [0.82, '#d87a80'], [1, '#ffc888']].forEach(function (z) { q.addColorStop(z[0], z[1]); }); g.fillStyle = q; g.fillRect(0, top, W0, H0 + B.VT + 200);
    for (i = 0; i < 46; i++) { x = ((F.hash(i, 3) % (W0 + 20)) - B.camX * 0.02 % (W0 + 20) + W0 + 20) % (W0 + 20); y = top + (F.hash(i, 9) % Math.max(60, B.VT + 150)); var tw = (B.frame + i * 13) % 120 < 10; R(g, i % 4 ? '#c8b8f0' : '#fffbe0', x, y, tw ? 3 : i % 5 ? 1 : 2, tw ? 1 : i % 5 ? 1 : 2); }
    /* a big evening sun behind the clouds */
    x = Math.round(W0 * 0.7 - (B.camX - SA) * 0.03); y = Math.round(y0 + 138); B.glowDisc(x, y, 130, 'rgba(255,210,140,.8)', 0.8 * a); g.globalAlpha = a; disc(g, '#ffe0a0', x, y, 46); disc(g, '#fff4cc', x - 3, y - 3, 40);
    for (k = 0; k < 3; k++) { var im = cloud(k), p = 0.05 + k * 0.07; for (n = Math.floor((B.camX * p + B.frame * (0.03 + k * 0.03)) / 560), x = n * 560 - B.camX * p - B.frame * (0.03 + k * 0.03); x < W0; x += 560) g.drawImage(im, Math.round(x), Math.round(y0 + 96 + k * 30 + Math.sin(B.frame / 90 + k * 2) * 2)); g.fillStyle = ['#c890b0', '#ffd0a0', '#fff0be'][k]; g.fillRect(0, y0 + 96 + k * 30 + 124, W0, 200); }
    /* the threads, and what hangs on them */
    for (k = 0; k < 2; k++) for (n = Math.floor((B.camX * (0.14 + k * 0.12) - 60) / 88); (x = n * 88 - B.camX * (0.14 + k * 0.12) + F.hash(n, k) % 40) < W0 + 40; n++) { var h2 = F.hash(n, k + 7), sw = Math.sin(B.frame / 70 + n * 1.7) * 3, yy = y0 + 18 + h2 % (k ? 46 : 74), z = k ? 1.7 : 1.1; g.globalAlpha = a * (k ? 0.62 : 0.42); line(g, '#e8d8f0', x, top, x + sw, yy, 1); g.save(); g.translate(Math.round(x + sw), Math.round(yy)); g.rotate(sw * 0.04); im = F.item(F.INAMES[h2 % F.INAMES.length], n & 7, false); g.drawImage(im, -9 * z, 0, 18 * z, 18 * z); g.restore(); }
    g.restore();
  }
  /* what drifts by: further off than the kit's, so that nobody tries to stand on it */
  function drifting(M, g) {
    var B = F.B, S = M.s, w = B.W + 80, i; for (i = 0; i < (B.lite ? 5 : 10); i++) { var p = 0.18 + (i % 4) * 0.05, x = ((F.hash(i, 31) % w - B.camX * p - B.frame * (0.08 + (i % 3) * 0.05)) % w + w) % w - 40, y = B.camY + 14 + F.hash(i, 57) % 110 + Math.sin(B.frame / 70 + i * 2) * 6; g.save(); g.globalAlpha = (0.3 + (i % 3) * 0.05) * (1 - S.hi); g.translate(Math.round(x), Math.round(y)); g.rotate(Math.round(Math.sin(B.frame / 90 + i) * 5.6) / 8); g.drawImage(F.item(F.INAMES[F.hash(i, 5) % F.INAMES.length], i, false), -7, -7, 14, 14); g.restore(); }
  }
  function back(M, g, ox) {
    high(M, g); drifting(M, g);
    var B = F.B, S = M.s, i, u = Math.max(0, Math.min(1, B.camX / (TOP * T))), im = peak(), px = Math.round(B.W * 0.5 - 290 - u * 60 + 70), py = Math.round(B.camY + 40 - u * 10 + (1 - u) * 14); var pa = F.clamp((0.93 - u) / 0.16, 0, 1) * (1 - S.hi * 0.45); if (pa > 0) { g.globalAlpha = 0.85 * pa; g.drawImage(im, px, py); g.fillStyle = '#8a5040'; g.fillRect(px, py + 420, 520, 300); var dx = px + 291, dy = py + 40; g.globalAlpha = pa; B.glowDisc(dx, dy - 8, 26, 'rgba(255,246,190,.9)', 0.7); R(g, '#fffbe0', dx - 4, dy - 16, 8, 16); g.globalAlpha = 1; }
    pipeDraw(M, g, ox); junkDraw(M, g, ox); heapDraw(M, g, ox); towerDraw(M, g, ox); topDoor(M, g, ox);
    /* the lock that the big key stands in */
    if (F.seen(KX - 40, 80)) { var X = Math.round(KX - ox), k = S.key, q; R(g, O, X - 21, KY - 5, 42, 6); R(g, '#8a5420', X - 20, KY - 4, 40, 5); R(g, '#ffd880', X - 20, KY - 4, 40, 1);
      if (k < 2) { var w = k === 1 ? Math.cos(S.kt / 34 * PI) : 1, sh = k === 1 ? Math.sin(S.kt * 2) * 1.5 : 0; g.save(); g.translate(X + sh, KY - 4); if (S.wob > 0) g.rotate(Math.sin(S.wob * 0.9) * S.wob / 34 * 0.13); g.scale(Math.abs(w) < 0.12 ? 0.12 : w, 1); q = bigPic(); g.drawImage(q, -q.width / 2, -q.height); g.restore(); if (!k && !S.clear7 && S.wob > 0) disc(g, '#8fe8ff', X + 14, KY - 80 - (34 - S.wob) * 0.3, 1.5); if (!k && S.clear7 && Math.abs(B.P.x + 5 - KX) < 70) F.keyTag(g, X, KY - 92, 'TURN IT'); }
      else { disc(g, '#1b1220', X, KY - 2, 3); if (!S.gold) { var gl = 0.5 + 0.5 * Math.sin(B.frame / 13); B.glowDisc(X, KY - 3, 12 + gl * 6, 'rgba(255,220,90,.9)', 0.5 + gl * 0.4); if (B.frame % 60 < 16) { R(g, '#ffffff', X - 4, KY - 10, 9, 1); R(g, '#ffffff', X, KY - 14, 1, 9); } } } }
    if (S.key > 1 && S.kt < 160) { var u2 = S.kt - 34, fx = KX - ox + u2 * 1.2, fy = KY - 40 - Math.sin(Math.min(1, u2 / 60) * PI) * 60 + Math.max(0, u2 - 50) * 3; g.save(); g.translate(Math.round(fx), Math.round(fy)); g.rotate(u2 * 0.09); q = bigPic(); g.drawImage(q, -q.width / 2, -q.height / 2); g.restore(); }
  }
  /* the left wall of the shaft: a cupboard, and keys pour down over that side of it, too */
  function towerDraw(M, g, ox) {
    var X = Math.round(SH * T - ox), S = M.s, a = prof[LH].a - 19 * T, b = prof[LH].a - 2 * T, i, fl = FALL(); if (X < -60 || X > F.B.W + 60) return; S.tow = [X, a, b]; for (i = 0; i < 2; i++) for (var y = a - 8; y > F.B.camY - F.B.VT - 20 && y > a - 700; y -= 9) { R(g, O, X - 27 + i * 18, y, 5, 8); R(g, '#a8642c', X - 26 + i * 18, y + 1, 3, 6); R(g, '#1b1220', X - 25 + i * 18, y + 3, 1, 2); } R(g, O, X - 34, a - 3, 38, 5); R(g, '#8a5630', X - 33, a - 2, 36, 3);
  }
  function towerFace(M, g) { var S = M.s, q = S.tow, i, fl = FALL(); if (!q) return; S.tow = null; g.save(); g.beginPath(); g.rect(q[0] - 14, q[1] - 2, 18, q[2] - q[1] + 2); g.clip(); for (i = q[1] - 128 + (((S.flow * 1.6 + 60) % 128) + 128) % 128; i < q[2]; i += 128) g.drawImage(fl, q[0] - 24, Math.round(i)); R(g, 'rgba(255,240,180,.4)', q[0] + 3, q[1], 1, q[2] - q[1]); R(g, 'rgba(60,24,20,.4)', q[0] - 14, q[1], 5, q[2] - q[1]); g.restore(); }
  var bigPic = function () { return F.pic('big7', 34, 74, function (g) { disc(g, '#7a4c1a', 17, 17, 17); disc(g, '#c8892c', 17, 17, 16); disc(g, '#f2c050', 16, 16, 14); disc(g, '#c8892c', 17, 17, 10); g.globalCompositeOperation = 'destination-out'; disc(g, '#000', 17, 17, 7); g.globalCompositeOperation = 'source-over'; R(g, '#7a4c1a', 12, 32, 11, 42); R(g, '#c8892c', 13, 32, 9, 42); R(g, '#fff0a8', 14, 32, 2, 42); R(g, '#7a4c1a', 9, 36, 17, 5); R(g, '#f2c050', 10, 37, 15, 2); R(g, '#7a4c1a', 22, 56, 11, 6); R(g, '#c8892c', 22, 57, 10, 4); R(g, '#7a4c1a', 22, 66, 8, 6); R(g, '#c8892c', 22, 67, 7, 4); }); };
  function junkDraw(M, g, ox) {
    M.s.st.forEach(function (t) { if (!F.seen(t.x - 40, 80) || t.up <= 0) return; var im = stuffPic(t.k), X = Math.round(t.x - ox - t.w / 2) - 1, Y = Math.round(t.y) - 1; g.drawImage(im, X, Y + (t.sq > 5 ? 1 : 0)); if (t.lean > 8) { R(g, '#fff0a8', X + 3, Y + 34 - (t.lean % 6 < 3 ? 1 : 0), 3, 6); }
      if (t.door > 0) { var dw = Math.round(24 * Math.min(1, t.door / 14)), c7 = t.k === 'clock' ? ['#2a2038', '#5a4a80', '#8a78b8'] : ['#4a2418', '#9a5a34', '#d08a52']; R(g, '#1b1220', X + 4, Y + 10, 18, 58); R(g, F.O, X + 3 - dw, Y + 9, dw + 2, 60); R(g, c7[1], X + 4 - dw, Y + 10, dw, 58); R(g, c7[2], X + 4 - dw, Y + 10, dw, 2); R(g, c7[0], X + 7 - dw, Y + 15, Math.max(1, dw - 6), 22); R(g, c7[0], X + 7 - dw, Y + 42, Math.max(1, dw - 6), 21); disc(g, '#f2c050', X + 7 - dw, Y + 39, 2); if (t.k === 'clock') { disc(g, '#f2c050', X + 12, Y + 46, 5); disc(g, '#fff0a8', X + 11, Y + 45, 2); } else { R(g, '#fff6c0', X + 9, Y + 20, 3, 3); R(g, '#fff6c0', X + 15, Y + 20, 3, 3); } } });
  }
  /* the one door */
  function topDoor(M, g, ox) {
    var X = Math.round((TOP + 21) * T + 8 - ox), Y = prof[TOP].b, B = F.B, S = M.s, i; if (X < -120 || X > B.W + 120) return; S.door = S.door || 0; var o = S.door;
    B.glowDisc(X, Y - 50, 70 + o * 50, 'rgba(255,248,200,.85)', 0.35 + o * 0.5); if (o > 0.05) { g.save(); g.globalAlpha = 0.22 * o; g.fillStyle = '#fffbe0'; for (i = 0; i < 7; i++) { var a = PI + i * PI / 6 + Math.sin(B.frame / 90 + i) * 0.05; g.beginPath(); g.moveTo(X, Y - 46); g.lineTo(X + Math.cos(a) * 240, Y - 46 + Math.sin(a) * 240); g.lineTo(X + Math.cos(a + 0.16) * 240, Y - 46 + Math.sin(a + 0.16) * 240); g.closePath(); g.fill(); } g.restore(); }
    R(g, O, X - 29, Y - 97, 58, 97); R(g, '#8a5630', X - 28, Y - 96, 56, 96); R(g, '#d6a058', X - 28, Y - 96, 56, 3); R(g, '#fffbe0', X - 22, Y - 90, 44, 90); for (i = 0; i < 5; i++) { R(g, ['#ffeeb0', '#fbd898', '#e8b088', '#b880a0', '#6a4a90'][i], X - 22 + i * 4, Y - 90 + i * 7, 44 - i * 8, 90 - i * 11); } poly(g, '#fff2c0', [[X - 22, Y], [X + 22, Y], [X + 7, Y - 18], [X - 7, Y - 18]]); R(g, '#2a1c4c', X - 5, Y - 55, 10, 37); if (o > 0.5) { var t7 = S.in7 || 0, gl = Math.max(0.35 + 0.15 * Math.sin(B.frame / 16), t7 > 20 && t7 < 36 || t7 > 42 && t7 < 62 ? 1 : 0); B.glowDisc(X, Y - 36, 10 + gl * 16, 'rgba(190,110,255,.95)', gl); R(g, '#d8a0ff', X - 2, Y - 38, 4, 4); R(g, '#ffffff', X - 1, Y - 37, 2, 2); if (gl === 1) { R(g, '#e8c8ff', X - 9, Y - 36, 19, 1); R(g, '#e8c8ff', X, Y - 45, 1, 19); } } var w = Math.round(44 * (1 - o * 0.78)); R(g, O, X - 22, Y - 90, w + 1, 90); R(g, '#3f8a7a', X - 22, Y - 90, w, 90); R(g, '#7cc8b0', X - 22, Y - 90, 2, 90); for (i = 0; i < 2; i++) { R(g, '#2c6a60', X - 22 + w * 0.16, Y - 82 + i * 42, w * 0.68, 32); R(g, '#56a492', X - 22 + w * 0.22, Y - 78 + i * 42, w * 0.56, 24); } disc(g, '#f2c050', X - 22 + w * 0.88, Y - 44, Math.max(1, 3 - o));
  }
  function mid(M, g, ox) {
    var S = M.s, B = F.B, P = B.P, i, q; ladderDraw(M, g, ox); towerFace(M, g); if (S.off7) { g.save(); g.translate(Math.round(S.off7.x - ox), Math.round(S.off7.y)); g.rotate(-S.off7.t / 8); g.drawImage(ringPic(0, 0), -18, -8); g.restore(); }
    /* long shadows, away from the light */
    for (i = 0; i < 3; i++) { q = bends[i]; if (!S.film && Math.abs(P.x + 5 - q[0]) < 46 && Math.abs(P.y - q[1]) < 50 && S.kn[i] < 1 && i < 2) F.keyTag(g, q[0] - ox, q[1] - 26, 'KNOCK'); }
  }
  function over(M, g, ox) {
    var B = F.B, S = M.s, i;
    /* keys that jump up where it runs fast */
    if (S.key > 1) for (i = 0; i < (S.v4 > 1.4 ? 44 : 26); i++) { var p = 40 + F.hash(i, 8) % 40, t = (B.frame + i * 7) % p, k = Math.floor((B.frame + i * 7) / p), x = Math.floor(ox / 60) * 60 + F.hash(k, i) % (B.W + 60) - t * 1.9; if (x < S0 || x > S1 || x > SA - 6 && x < SB + 6) continue; var yy = hill(x) - Math.sin(t / p * PI) * (8 + F.hash(i, k) % 18), z = key7(F.hash(i, k) % 6); g.drawImage(z, Math.round(x - ox) - 8, Math.round(yy) - 8); }
    /* gold dust in the air */
    for (i = 0; i < (B.lite ? 8 : 26); i++) { var w = B.W + 20, x1 = ((F.hash(i, 12) % w - ox * (0.5 + i % 3 * 0.2) + Math.sin(B.frame / 80 + i) * 14) % w + w) % w, hh = B.H + B.VT + 20, y1 = ((F.hash(i, 71) % hh + B.frame * (0.12 + i % 4 * 0.05) - B.camY * 0.6) % hh + hh) % hh + B.camY - B.VT; R(g, i % 3 ? 'rgba(255,236,150,.7)' : '#fffbe0', x1, y1, i % 5 ? 1 : 2, i % 5 ? 1 : 2); }
    if (S.film) filmDraw(M, g);
  }
  var key7 = function (v) { return F.pic('one7' + v, 18, 18, function (g) { key(g, 8, 9, v / 6 * TAU, 0.8, v % 4 === 3 ? 1 : 0, 0); }, true); };

  /* ---- THE SHINY NAME: one still picture. JUMP or KICK is the next line ---- */
  var LINES = [5, 6, 7, 8, 9, 10, 11, 12];
  function film(M) {
    var S = M.s, P = F.B.P, B = F.B, inp = B.input; if (S.filmed || !S.film && (P.x < (L4 + 9) * T || !P.onGround || P.x > END * T)) return;
    if (!S.film) { S.film = 1; S.fx = P.x; S.ft = 0; S.fade = 0; M.noKick = 1; M.cq = []; }
    S.ft++; P.x = S.fx; P.vx = 0; if (M.same) M.same.q = M.same.q.slice(-1); var press = inp.jumpBuf > 0 || inp.left && !S.pl || inp.right && !S.pr || P.kicks !== S.pk; if (S.pk == null) press = false; S.pk = P.kicks; S.pl = inp.left; S.pr = inp.right; inp.jumpBuf = 0;
    nestTick(S, S.ft > 64 ? 8 - M.cq.length : 0);
    if (S.film === 1) { S.fade = Math.min(1, S.fade + 1 / 40); if (S.ft === 64) F.soon.apply(null, LINES); if (S.ft < 64 && S.ft > 30 && press) S.ft = 63; if (S.ft > 76 && press && S.ft - (S.lastP || 0) > 14 && B.line()) { S.lastP = S.ft; var el = document.getElementById('storyLine'); if (el) el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: false, cancelable: true })); M.cw = 0; }
      if (S.ft > 84 && !M.cq.length && !B.line()) { S.idle2 = (S.idle2 || 0) + 1; if (S.idle2 > 24) S.film = 2; } else S.idle2 = 0; if (S.ft > 60 * 40) S.film = 2; }
    else { S.fade -= 1 / 40; if (S.fade <= 0) { S.film = 0; S.filmed = 1; M.noKick = 0; if (M.same) M.same.q = []; } }
  }
  /* the letters as he scratched them, with something small and hard, and not all on one line */
  var NAME = [[[0, 0, 1, 44], [24, 2, 3, 24], [3, 24, 26, 45]], [[40, 3, 41, 44]], [[55, 45, 56, 2], [56, 2, 78, 44], [78, 44, 79, 1]], [[92, 46, 105, 2], [105, 2, 119, 45], [97, 30, 114, 29]], [[133, 44, 132, 3], [132, 3, 156, 45], [156, 45, 157, 0]]];
  var board = function () { return F.pic('film7', 460, 300, function (g) {
    var i, x, y; for (i = 0; i < 6; i++) { y = i * 50; R(g, ['#6a3c2a', '#744430', '#663828', '#70402c', '#623626', '#6c3e2a'][i], 0, y, 460, 50); R(g, '#8a543a', 0, y, 460, 2); R(g, '#3c1e1c', 0, y + 48, 460, 2); for (x = 0; x < 60; x++) { var q = F.hash(x, i * 7 + 1); R(g, x % 2 ? '#5a3024' : '#80503a', q % 440, y + 6 + (q >> 5) % 38, 14 + (q >> 9) % 40, 1); } }
    for (x = 0; x < 9; x++) { y = F.hash(x, 5); disc(g, '#4a2620', 40 + y % 380, 20 + (y >> 6) % 250, 4); disc(g, '#5e3428', 40 + y % 380, 20 + (y >> 6) % 250, 2); }
    /* the light comes in from the top left */
    var k = g.createRadialGradient(190, 90, 20, 200, 110, 300); k.addColorStop(0, 'rgba(255,220,140,.42)'); k.addColorStop(0.5, 'rgba(255,190,110,.1)'); k.addColorStop(1, 'rgba(24,8,20,.72)'); g.fillStyle = k; g.fillRect(0, 0, 460, 300);
  }, true); };
  /* scratched in: a dark edge at the top left, a light one at the bottom right, and inside it's worn quite shiny */
  var nameP = function () { return F.pic('name7', 340, 110, function (g) { var go = function (c, d, w) { NAME.forEach(function (l) { l.forEach(function (s) { var a = s.map(function (v) { return v * 2 + 6; }); line(g, c, a[0] + d, a[1] + d, a[2] + d, a[3] + d, w); }); }); };
go('#c89464', 3, 8); go('#2a1210', 0, 8); go('#6a381c', 2, 7); go('#b8762e', 3, 7); go('#ecb858', 5, 5); go('#fff0b4', 7, 2); }, true); };
  var LEN = null;
  function filmDraw(M, g) {
    var B = F.B, S = M.s, W0 = B.W, y0 = B.camY, k = Math.max(0, Math.min(1, S.fade)), t = S.ft, i, q; g.save(); g.globalAlpha = k; g.fillStyle = '#1c0c14'; g.fillRect(0, y0 - B.VT - 20, W0, B.H + B.VT + 400);
    var sL = B.seen[0], sR = B.seen[1], tall = sR - sL < 380, cx = Math.round((sL + sR) / 2), z = Math.min(1, t / 1500), pu = Math.max(0, Math.min(1, (t - 22) / 66)), pan = Math.round((1 - pu * pu * (3 - 2 * pu)) * (tall ? 60 : 84)), oy0 = Math.round(y0 - (tall ? B.VT * 0.4 : 10) - z * 14), oy = oy0 - pan, im = board(), wide = !tall && W0 > 440, bh = tall ? B.H + B.VT + 170 : wide ? Math.round((W0 + 20) / 460 * 300) : 300, bw = bh * 460 / 300; g.drawImage(im, cx - bw / 2, tall ? y0 - B.VT - 20 - z * 14 : oy0 - 20 - Math.round(pan * 0.12), bw, bh); g.fillStyle = '#1c0c14';
    if (B.VT > 4 && !tall) { var gr = g.createLinearGradient(0, oy0 - 20, 0, oy0 + 40); gr.addColorStop(0, '#1c0c14'); gr.addColorStop(1, 'rgba(28,12,20,0)'); g.fillStyle = gr; g.fillRect(0, oy0 - 21, W0, 60); }
    /* the name. The shine goes along the letters, as if somebody went over them with one finger */
    var nz = tall ? (sR - sL - 16) / 340 : 1, nx = Math.round(cx - 176 * nz), ny = oy + (wide ? 60 : 42); g.save(); g.translate(nx, ny); g.scale(nz, nz); nx = ny = 0; g.drawImage(nameP(), 0, 0); if (!LEN) { LEN = []; NAME.forEach(function (l) { l.forEach(function (s) { var d = Math.hypot(s[2] - s[0], s[3] - s[1]) * 2; for (var u = 0; u < d; u += 2) LEN.push([(s[0] + (s[2] - s[0]) * u / d) * 2 + 13, (s[1] + (s[3] - s[1]) * u / d) * 2 + 13]); }); }); }
    var t9 = t; t -= 30; if (t > 60) for (i = 0; i < 46; i++) { q = LEN[((Math.floor((t - 60) * 0.9) - i) % LEN.length + LEN.length) % LEN.length]; if (t - 60 < i / 0.9) break; g.globalAlpha = k * (1 - i / 46) * 0.9; disc(g, i < 6 ? '#ffffff' : '#fff2b8', nx + q[0], ny + q[1], i < 6 ? 3 : 2.4); } g.globalAlpha = k;
    if (t > 60) { q = LEN[Math.floor((t - 60) * 0.9) % LEN.length]; B.glowDisc(nx + q[0], ny + q[1], 20, 'rgba(255,240,170,.8)', 0.6 * k); } t = t9; g.restore();
    /* the door opens a crack, somewhere behind them: a stripe of light */
    var said = S.ft > 64 ? 8 - M.cq.length : 0; if (S.crack > 0) { g.globalAlpha = k * 0.3 * S.crack; poly(g, '#fff0b4', [[cx + 190, oy0 - 30], [cx + 190 + 46 * S.crack, oy0 - 30], [cx - 60 + 70 * S.crack, y0 + 300], [cx - 60, y0 + 300]]); g.globalAlpha = k; }
    /* the nest, with a dent about as big as a cat */
    var ex = tall ? sL + 76 : cx - 118, ey = oy + (tall ? 210 : wide ? 196 : 178); F.oval(g, 'rgba(20,6,14,.5)', ex + 14, ey + 18, 74, 12); F.oval(g, '#3a1c26', ex, ey, 62, 20); for (i = 0; i < 26; i++) { var a = i / 26 * TAU, im2 = F.item('mitten', F.hash(i, 3) % 8), r = i % 2 ? 1 : 0.86; if (Math.sin(a) > 0) continue; g.save(); g.translate(ex + Math.cos(a) * 58 * r, ey + Math.sin(a) * 15 * r); g.rotate(a + 1.2); g.drawImage(im2, -14, -14, 28, 28); g.restore(); } F.oval(g, '#4a2430', ex, ey + 2, 44, 12); F.oval(g, '#5e303a', ex - 2, ey + 4, 38, 9);
    var Z = nestSame(S, ex, ey, sL); if (Z.st > 1) bigSame(g, Z);
    for (i = 0; i < 26; i++) { a = i / 26 * TAU; if (Math.sin(a) <= 0) continue; im2 = F.item('mitten', F.hash(i, 3) % 8); r = i % 2 ? 1 : 0.88; g.save(); g.translate(ex + Math.cos(a) * 60 * r, ey + 6 + Math.sin(a) * 15 * r); g.rotate(a + 0.4); g.drawImage(im2, -14, -14, 28, 28); g.restore(); }
    if (Z.st === 1) bigSame(g, Z);
    /* he and Shad, from behind */
    var sy = oy0 + (wide ? 208 : 200), away = said >= 7 ? 1 : 0, hz = tall ? 2 : 1; g.save(); g.translate(tall ? sR - 78 : cx + 146, tall ? oy0 + 410 : sy); g.scale(hz, hz); shoulders(g, 0, Math.round(Math.sin(t / 50)), 1, 0, k); shoulders(g, tall ? -54 : -62, 10 + Math.round(Math.sin(t / 44 + 1)), 0, away, k); g.restore();
    for (i = 0; i < 24; i++) { var x = (F.hash(i, 41) % W0 + Math.sin(t / 90 + i) * 12), yy = y0 - 20 + (F.hash(i, 43) % 260 + t * (0.1 + i % 4 * 0.04)) % 260; R(g, i % 3 ? 'rgba(255,232,160,.55)' : '#fff6d0', x, yy, i % 6 ? 1 : 2, i % 6 ? 1 : 2); }
    g.restore();
  }
  /* Same comes and looks. Then he tries it: it fits him exactly */
  function nestTick(S, said) {
    var Z = S.Z || (S.Z = { st: 0, u: 0, x: 0, y: 0, sq: 0, off: 0 }); S.crack = Math.min(1, (S.crack || 0) + (said >= 4 ? 0.01 : 0)); if (said >= 1 && !Z.st) { Z.st = 1; F.tone(660, 0.1, 'square', 0.02); }
    if (Z.st === 1) { Z.u = Math.min(1, Z.u + 0.011); if (said >= 3 && Z.u >= 1) { Z.st = 2; Z.u = 0; F.tone(520, 0.14, 'triangle', 0.05, 900); } }
    else if (Z.st === 2) { Z.u = Math.min(1, Z.u + 0.024); if (Z.u >= 1) { Z.st = 3; Z.sq = 8; Z.u = 0; F.tone(170, 0.2, 'triangle', 0.07, 100); } }
    else if (Z.st === 3) { Z.u++; if (Z.sq > 0 && Z.u % 3 === 0) Z.sq--; if (Z.u > 170) Z.off = 1; }
  }
  function nestSame(S, ex, ey, sL) {
    var Z = S.Z || { st: 0 }, a = sL - 40, b = Math.max(ex - 78, sL + 26), u = Z.u; if (Z.st === 1) { Z.x = a + (b - a) * u * (2 - u); Z.y = ey + 36; } else if (Z.st === 2) { Z.x = b + (ex - 2 - b) * u; Z.y = ey + 36 - 22 * u - Math.sin(u * PI) * 46; } else if (Z.st === 3) { Z.x = ex - 2; Z.y = ey + 14 + Math.round(Math.sin(u / 34) * 0.8); } return Z;
  }
  function bigSame(g, Z) { g.save(); g.translate(Math.round(Z.x), Math.round(Z.y)); g.scale(2, 2); F.sameDraw(g, 0, 0, { face: 1, sq: Z.sq, up: 0, ear: Z.off, g: 1, t: Z.st === 1 && Z.u < 1 ? F.B.frame * 2 : 0, scarf: 1 }); g.restore(); }
  function shoulders(g, x, y, big, away, k) {
    var s = big ? 1.25 : 1, c = big ? ['#23303e', '#3a5068', '#506c88'] : ['#8a2028', '#d83a40', '#f0686a'], hr = big ? ['#22140f', '#4a2e20', '#6a4632'] : ['#0e0a12', '#231a26', '#3c2e42'];
    poly(g, O, [[x - 34 * s, y + 260], [x - 31 * s, y + 8], [x - 18 * s, y - 5], [x + 18 * s, y - 5], [x + 31 * s, y + 8], [x + 34 * s, y + 260]]); poly(g, c[1], [[x - 32 * s, y + 260], [x - 29 * s, y + 9], [x - 17 * s, y - 3], [x + 17 * s, y - 3], [x + 29 * s, y + 9], [x + 32 * s, y + 260]]); poly(g, c[2], [[x - 32 * s, y + 260], [x - 29 * s, y + 9], [x - 17 * s, y - 3], [x - 8 * s, y - 3], [x - 20 * s, y + 10], [x - 22 * s, y + 260]]); poly(g, c[0], [[x + 20 * s, y + 260], [x + 18 * s, y + 8], [x + 22 * s, y + 2], [x + 29 * s, y + 9], [x + 32 * s, y + 260]]);
    if (!big) { R(g, '#f4ecdc', x - 11, y - 3, 22, 5); R(g, '#cbbfa8', x - 11, y + 1, 22, 1); }
    var hx = x + (away ? 5 : -3); disc(g, O, hx, y - 20 * s, 21 * s); disc(g, hr[1], hx, y - 20 * s, 20 * s); disc(g, hr[2], hx - 5 * s, y - 26 * s, 11 * s); disc(g, hr[1], hx - 3 * s, y - 23 * s, 11 * s); if (away) { disc(g, '#c88a62', hx + 17 * s, y - 15 * s, 6 * s); disc(g, hr[1], hx + 10 * s, y - 22 * s, 13 * s); } else disc(g, '#b87a56', hx - 19 * s, y - 16 * s, 4 * s); for (var i = 0; i < 5; i++) R(g, hr[0], hx - 14 * s + i * 7 * s, y - 6 * s, 3, 5);
  }

  var CAN = [], put = function (x, d) { CAN.push([x, ground(x) - d]); }, i;
  for (i = 0; i < 4; i++) put(250 + i * 56, 30); for (i = 0; i < 4; i++) CAN.push([A1 * T - 22, 50 - i * 20]); for (i = 0; i < 3; i++) put((A1 + 2) * T + i * 40, 28); for (i = 0; i < 5; i++) CAN.push([A2 * T - 24, prof[L2].a - 24 - i * 20]); for (i = 0; i < 2; i++) put((A2 + 3) * T + i * 32, 28); for (i = 0; i < 7; i++) CAN.push([i % 2 ? SH * T + 16 : A3 * T - 16, prof[LH].a - 62 - i * 18]);
  for (i = 0; i < 22; i++) { var x7 = S0 + 100 + i * 46; if (x7 < SA + 8 || x7 > SB - 8) CAN.push([x7, hill(x7) - (i > 4 && i < 8 || i > 15 && i < 18 ? 122 : 62) - (i % 3 === 1 ? 14 : 0)]); } for (i = 0; i < 3; i++) CAN.push([SA + 40 + i * 32, YM - 34]); for (i = 0; i < 4; i++) CAN.push([END * T - 46, prof[L4].b - 26 - i * 18]); for (i = 0; i < 3; i++) put((TOP + 3) * T + i * 30, 30);

  KinanLevels.register({
    id: 'lab-w19-7', world: 0, name: 'A MILLION KEYS, ONE DOOR', theme: 500, up: 70, song: 'no',
    spawn: { col: 3, row: 11 },
    areas: [{
      id: 'moon', name: 'A MILLION KEYS, ONE DOOR', cols: W, heights: h, solid: solid,
      s2checkpoints: [[32, 3], [L2 + 2, prof[L2].a / T - 1], [LH + 1, prof[LH].a / T - 1], [L3 + 2, prof[L3].a / T - 1], [L4 + 11, prof[L4].b / T - 1], [TOP + 1, prof[TOP].b / T - 1]],
      candles: [], tiles: {}, goldenCandle: { col: 3, row: -60 },
      moon: {
        cues: CUES, len: TOP + 21, cap: 1, max: 3, far: [0.3, 0.42], hue: 'gold',
        piles: [[34, 3, 'ring', 1]],
        fam: [['shad', L4 + 13, prof[L4].b / T - 1, 1], ['mom', TOP + 14, prof[TOP].b / T - 1], ['dad', TOP + 16, prof[TOP].b / T - 1]],
        keeper: [[TOP + 7, prof[TOP].b / T - 1]], signs: [], props: [['umbrella', 2, 11, 6, 'big'], ['teddy', 8, 11, 0, 2], ['umbrella', LM + 5, YM / T - 1, 4, 'big'], ['teddy', LM + 3, YM / T - 1, 0, 2]], hints: []
      },
      talk: talk,
      goal: { col: TOP + 21, row: prof[TOP].b / T - 1 }
    }]
  });
})();
