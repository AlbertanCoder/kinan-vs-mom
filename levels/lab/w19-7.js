/* ============================================================================
   WORLD 19, THE LOST AND FOUND, LEVEL 7: A MILLION KEYS, ONE DOOR
   A mountain of keys, and it slides back down under him. Beside it goes the pipe, and it doesn't answer any more. There's no music, only the keys.
     A  the foot of the heap                keys slide under him. Things come down, and one can stand on them
     B  a wall of keys                      he sticks his key ring and stands on it: it slides, too, only slower
     C  a wall that's twice as high         he's only got one ring. Same sticks his in the same place three beats later, a bit further up by then: the next step
     D  the same over a hole
     E  the third bend                      he doesn't knock. So Same does
     F  the big key                         nobody can walk up there. He starts the slide himself, and runs up everything that comes down
     G  the wide ledge                      nothing slides any more. The shiny name (a picture, half a minute)
     H  the last step                       what he sticks stays where it is
   The golden candle: under the big key. When it's gone, there's something in the keyhole (DOWN, from above).
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, W = 282, CUES = 210, R = F.R, disc = F.disc, line = F.line, poly = F.poly, O = F.O, PI = Math.PI, TAU = PI * 2;
  /* ---- THE MOUNTAIN, from the left to the right: a column at a time. k: keys (they slide), w: a shelf (it doesn't) ---- */
  var h = [], solid = [], prof = [], y = 192;
  var flat = function (n) { for (; n--;) { h.push(y); prof.push({ a: y, b: y, w: 1 }); } }, slope = function (n) { for (; n--;) { h.push(y - 8); prof.push({ a: y, b: y - 8 }); y -= 8; } };
  var wall = function (rows) { y -= rows * T; solid.push([h.length, y / T, h.length, 14]); h.push(null, y); prof.push({ a: y, b: y }, { a: y, b: y }); }, hole = function (n) { for (; n--;) { h.push(null); prof.push(null); } };
  flat(14); slope(16); flat(7); var A1 = h.length; wall(5); slope(10); var L2 = h.length; flat(8); var A2 = h.length; wall(9); slope(6); var LH = h.length; flat(3); hole(4); var A3 = h.length; wall(8); var L3 = h.length; flat(11); var S4 = h.length; slope(52); var L4 = h.length; flat(25); wall(5); slope(4); var TOP = h.length; flat(30); wall(7); for (; h.length < W;) { h.push(y); prof.push({ a: y, b: y }); }
  var KX = (S4 - 2) * T + 4, KY = prof[S4 - 1].b, BEND = (L3 + 4) * T + 8, END = L4 + 25;
  var at = function (x) { return prof[Math.floor(x / T)] || null; }, ground = function (x) { var q = at(x); if (!q) return 999; var u = x / T - Math.floor(x / T); return q.a + (q.b - q.a) * u; };
  /* the slope with the avalanche on it, a straight line also past both ends */
  var S0 = S4 * T, S1 = L4 * T, hill = function (x) { return prof[S4].a - (x - S0) / 2; };

  var talk = F.AT(CUES, [
    ['KINAN', '...', 1],
    ['KINAN', 'You did it right.', 1.7],
    ['KINAN', 'It\'s not you.', 1.7],
    ['SHAD', 'It\'ll slide whatever you do. So be the one who starts it.', 2.8],
    ['SHAD', 'Wait for Same. His goes where yours was.', 2.4],
    ['KINAN', '...That\'s why mine.', 2.2],
    ['SHAD', 'One night I thought, whatever happened to that little guy?', 3.2],
    ['SHAD', 'And in the morning he was back on my desktop, about eleven toys bigger.', 3.8],
    ['FINDERS KEEPER', 'That\'s not asking, that\'s only wondering. But it opens the door a crack.', 3.8],
    ['KINAN', 'And you didn\'t think that was WEIRD?', 2.2],
    ['SHAD', 'I thought, well, that\'s lucky. I\'ll put that in Kinan\'s present.', 3.4],
    ['KINAN', 'So when I came to get him, all those times... that was the first time anybody did.', 4.4],
    ['KINAN', 'And he always had to yell first.', 2.8],
    ['FINDERS KEEPER', 'When he took the toys, I looked the other way. But I didn\'t look away from HIM, son.', 4.4],
    ['FINDERS KEEPER', 'He couldn\'t talk. But he beeped that name. Two beeps. The same two, every night.', 4.6]
  ]);

  talk[14][4] = 'hold';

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
    bed: [58, 18, function (g, w, h) { R(g, '#5a5a7a', 0, 0, w, h); R(g, '#f0f0ff', 1, 1, w - 2, 10); R(g, '#ffffff', 1, 1, w - 2, 3); for (var x = 5; x < w; x += 9) { R(g, '#a8b8e0', x, 4, 2, 7); } R(g, '#7a8cc8', 1, 11, w - 2, 5); R(g, '#4a5a90', 1, 15, w - 2, 2); }],
    tub: [50, 24, function (g, w, h) { R(g, '#6a7088', 3, 3, w - 6, h - 5); R(g, '#eef2f8', 4, 3, w - 8, h - 8); R(g, '#c0c8d8', 6, 14, w - 12, 5); R(g, '#6a7088', 0, 0, w, 5); R(g, '#ffffff', 1, 0, w - 2, 3); R(g, '#f2c050', 8, h - 3, 5, 3); R(g, '#f2c050', w - 13, h - 3, 5, 3); }],
    fridge: [60, 27, function (g, w, h) { R(g, '#3a6a4a', 0, 0, w, h); R(g, '#74c884', 1, 1, w - 2, h - 2); R(g, '#c4f4cc', 1, 1, w - 2, 3); R(g, '#3a6a4a', 20, 1, 2, h - 2); R(g, '#f4ecdc', 12, 8, 3, 12); R(g, '#f4ecdc', 25, 8, 3, 12); R(g, '#ffd84a', 40, 9, 6, 6); R(g, '#e87aa8', 49, 13, 5, 5); }],
    piano: [64, 32, function (g, w, h) { R(g, '#1c1420', 0, 0, w, h); R(g, '#463248', 1, 1, w - 2, h - 2); R(g, '#80607c', 1, 1, w - 2, 3); R(g, '#f8f4ea', 4, 12, w - 8, 9); for (var x = 7; x < w - 6; x += 5) R(g, '#1c1420', x, 12, 1, 9); for (x = 6; x < w - 8; x += 5) if ((x / 5 | 0) % 4) R(g, '#1c1420', x, 12, 3, 5); R(g, '#2c1e30', 1, 22, w - 2, 9); }]
  };
  var SEQ = ['trunk', 'door', 'suit', 'tub', 'robe', 'bed', 'trunk', 'fridge', 'door', 'suit', 'piano', 'tub', 'bed'], TUNE = ['C5', 'D5', 'E5', 'G5', 'E5', 'D5', 'E5', 'A5', 'G5', 'E5', 'C5', 'D5', 'G4', 'C5', 'E5', 'G5', 'C6'];
  var stuffPic = function (k) { var q = STUFF[k]; return F.pic('st7' + k, q[0], q[1] + 14, function (g) { q[2](g, q[0], q[1]); g.globalCompositeOperation = 'source-atop'; R(g, 'rgba(40,16,24,.35)', 0, q[1], q[0], 14); g.globalCompositeOperation = 'source-over'; R(g, F.mix('#7a4c1a', '#1e1014', 0.3), 1, q[1], q[0] - 2, 14); }); };
  function thing(M, k, x, z) { var q = STUFF[k], t = { k: k, x: x, z: z, w: q[0], h: q[1], sq: 0, dip: 0, pad: null }; t.pad = { kind: 'pad', ride: 'moon', own: true, x: x - q[0] / 2, y: 0, x0: 0, y0: 0, w: q[0], h: 6, dx: 0, dy: 0, off: true, junk: t, f: function (m) { m.x = t.x - t.w / 2; m.y = t.y; m.off = t.up < 0.5; } }; place(M, t); M.tw.movers.push(t.pad); M.tw.on = true; M.s.st.push(t); return t; }
  /* it comes out of the keys at the top, and goes under in them at the bottom */
  function place(M, t) { var z = t.z, u = Math.max(0, Math.min(1, (z.x1 + 26 - t.x) / 50, (t.x - z.x0 + 6) / 40)); t.up = u; t.y = z.y(t.x) - (t.h + 10) * u * (2 - u) + 10 + t.dip; t.pad.x = t.x - t.w / 2; t.pad.y = t.y; }

  F.level('19-7', {
    init: function (M) {
      var S = M.s, i, x; S.st = []; S.flow = 0; S.kn = [0, 0, 0]; S.pipe = 0; S.key = 0; S.kt = 0; S.bend = 0; S.film = 0; S.step = 0; S.idle = 0; S.wait = 0; M.leave = 22; M.keep.forEach(function (k) { k.face = -1; });
      S.z0 = { x0: 14 * T, x1: 30 * T, y: function (x) { return 192 - (x - 14 * T) / 2; } }; S.z4 = { x0: S0, x1: S1, y: hill };
      thing(M, 'suit', 24 * T, S.z0); for (i = 0, x = S0 + 190; x < S1 - 20; i++) { thing(M, SEQ[i % SEQ.length], x, S.z4); x += 60 + STUFF[SEQ[i % SEQ.length]][0] * 0.5; } S.next = i;
    },
    aim: function (M, a, t) { if (!F.B.P.onGround) { a.vx = (a.vx > 0 ? 1 : -1) * 6; a.vy = -7.2; } },
    kick: function (M, d) {
      var S = M.s, P = F.B.P, x = P.x + 5, i, B3 = bends[2];
      if (S.film) return true;
      if (Math.abs(x - KX) < 40 && P.y > KY - 60 && !S.key) { if (S.bend < 3) return true; S.key = 1; S.kt = 0; F.B.SFX.thud && F.B.SFX.thud(); F.tone(160, 0.5, 'square', 0.1, 90); F.tone(700, 0.3, 'triangle', 0.08, 1400); F.B.shake(5); F.B.haptic(30); F.say(KX, KY - 74, 'CLUNK!', '#ffe27a', 50, 18); return true; }
      for (i = 0; i < 3; i++) if (Math.abs(x + d * 6 - bends[i][0]) < 26 && Math.abs(P.y + 8 - bends[i][1]) < 34) { if (i === 2 && S.bend < 3) return true; S.kn[i]++; S.pipe = 14; S.pw = { x: bends[i][0], y: bends[i][1], t: 0 }; F.say(bends[i][0], bends[i][1] - 18, S.kn[i] < 3 ? 'Bonk.' : 'bonk.', '#d8b080', 40, 12); F.clank(0.55, 262); F.B.haptic(8); M.recEar = 1; S.quiet = 70; return true; }
      return false;
    },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, x = P.x + 5, i, c, slow = B.easy ? 0.72 : 1, st4 = S.key > 1;
      S.t = (S.t || 0) + 1; if (S.t === 1) CAN.forEach(function (q) { B.candles.push({ x: q[0] - 3, y: q[1] - 5, w: 6, h: 10, got: false }); });
      /* the keys: they take him back down. On a shelf nothing slides, and near the top nothing at all */
      c = at(x); S.on = 0; S.v = x < END * T ? (x > S0 - 8 && x < S1 ? (st4 ? 2.9 : 3.6) : 0.62) * slow : 0; S.flow += x > S0 - 200 ? 0 : 0.62 * slow; S.flow4 = (S.flow4 || 0) + (st4 ? 1.9 : S.key ? 0.4 : 1.1);
      if (c && !c.w && P.onGround && !P.rideM && !P.dead && Math.abs(P.y + P.h - ground(x)) < 5 && S.v) {
        S.on = 1; S.carry = S.v; if (!B.solid(Math.floor((P.x - S.v) / T), Math.floor((P.y + 8) / T))) P.x -= S.v; if (S.t % 5 === 0) { B.dust(P.x + 5 + (S.t % 3) * 4, P.y + P.h, 1, S.t % 2 ? '#ffe08a' : '#c8892c'); } if (S.t % 9 === 0) F.tone(1500 + F.hash(S.t, 3) % 1400, 0.05, 'triangle', 0.016);
      }
      /* and who jumps off something that moves goes on moving with it */
      else if (c && !c.w && S.v && !P.onGround && !P.dead && Math.abs(P.y + P.h - ground(x)) < 10) { S.carry = S.v; if (!B.solid(Math.floor((P.x - S.v) / T), Math.floor((P.y + 8) / T))) P.x -= S.v; } else if (P.onGround || P.dead) S.carry = 0; else if (S.carry && !B.solid(Math.floor((P.x - S.carry) / T), Math.floor((P.y + 8) / T))) P.x -= S.carry;
      /* what sticks in a wall of keys slides, too, only slower */
      M.things.forEach(function (t) { if (t.st !== 'stuck') return; if (t.x < END * T - 40) { t.y += 0.31 * slow; if (S.t % 6 === 0) B.dust(t.x + 12, t.y + 4, 1, '#ffe08a'); } else if (!t.held7) { t.held7 = 1; } var g = ground(t.x - 14); if (t.y + 8 > g || t.y > -190 && t.x > LH * T && t.x < A3 * T) F.back(M, t); });
      /* on Same's ring his own one comes back to him by itself */
      if (P.onGround && P.rideM && P.rideM.thing && P.rideM.thing.by) M.things.forEach(function (t) { if (t.st === 'stuck' && !t.by) F.back(M, t); });
      if (P.onGround && !P.rideM) M.things.forEach(function (t) { if (t.st === 'stuck' && !t.by && (Math.abs(t.x - x) > 50 && P.y + P.h < t.y - 8 || c && c.w && t.t > 200 && Math.abs(t.x - x) > 90)) F.back(M, t); });   /* once he's up there, too */
      if (!S.film) M.noKick = st4 && x > S0 - 4 && x < S1 ? 1 : 0;
      junk(M, slow);
      if (S.pipe > 0) S.pipe--; if (S.pw && ++S.pw.t > 60) S.pw = null;
      /* Same comes up on what lies there now, not on what lay there three beats ago */
      if (M.same && S.bend > 2) { var Q = M.same, tg = 0; if (st4 && Q.g && Q.x > S0 && Q.x < S1) { tg = hill(Q.x); S.st.forEach(function (t) { if (t.z === S.z4 && Math.abs(t.x - Q.x) < t.w / 2 + 4) tg = t.y; }); tg = Q.f - tg; } Q.up = (Q.up || 0) + (tg - (Q.up || 0)) * 0.35; }
      bend(M); bigKey(M); film(M);
      /* a hole is a hole, but not for long */
      if (P.x > (LH + 2) * T && P.x < A3 * T && P.y > -190 && P.y < 200 && !P.dead) P.y = 252;
      /* a word of help */
      if (x > L2 * T && x < A2 * T + 8 && P.y > -260) { if (++S.wait === 900) F.soon(4); if (S.wait === 2000) more(M, x, P.y); } if (x > LH * T && x < A3 * T + 8) { S.wait2 = (S.wait2 || 0) + 1; if (S.wait2 === 1000) F.soon(4); if (S.wait2 === 2000) more(M, LH * T + 16, P.y); }
      if (S.bend > 2 && !S.key && x > S4 * T - 40 && ++S.idle === 300) F.soon(3);
      if (!S.end && x > (TOP + 1) * T && P.onGround) { S.end = 1; F.cue(13); }
      if (S.end && x > (TOP + 8) * T && !S.ting) { S.ting = 1; F.tone(2093, 0.9, 'sine', 0.05); F.tone(3136, 0.7, 'sine', 0.025); } S.door = Math.min(1, (S.door || 0) + (S.ting ? 0.02 : 0));
      if (B.L.cleared && !S.last) { S.last = 1; M.fin = 1; F.cue(14); }   /* (a line that holds: the level waits at the door till it's said) */
      if (S.end && /He couldn/.test(B.line())) { S.end++; if (S.end === 120 || S.end === 144) { F.tone(S.end === 120 ? 880 : 1175, 0.16, 'square', 0.04); F.tone(S.end === 120 ? 440 : 587, 0.3, 'sine', 0.05); } }
      var g = S.goldOff ? null : B.gold(); if (g && !g.got) { if (S.gold) { S.gy = Math.max(-34, (S.gy || 0) - 1.4); g.x = KX - 6; g.y = KY + S.gy; } else g.y = 900; } else if (g) S.goldOff = 1;
    },
    slam: function (M, x, y) { var S = M.s; if (S.key > 1 && !S.gold && Math.abs(x - KX) < 22 && Math.abs(y - KY) < 30) { S.gold = 1; F.B.SFX.thud && F.B.SFX.thud(); F.B.shake(3); F.B.dust(KX, KY, 12, '#ffe08a'); F.say(KX, KY - 44, 'CLICK!', '#ffe27a', 40); F.tone(660, 0.4, 'triangle', 0.08, 1320); } },
    again: function (M) { var S = M.s; if (F.B.P.x > LH * T && F.B.P.x < A3 * T) { S.fell = (S.fell || 0) + 1; if (S.fell === 2) F.soon(4); } M.things.forEach(function (t) { if (t.st === 'stuck' && !t.by) F.back(M, t); }); },
    cam: function (M, want) {
      var S = M.s, B = F.B, P = B.P, x = P.x + 5; if (S.film) return null; if (S.key === 1) return KY - 172; if (x < S0 - 20 || x > S1 + 30 || S.key < 2) return null;
      return Math.min(P.y + 16 - 128, hill(x) - 140);   /* on the big slope he sees more of what's coming */
    },
    hall: function (M) { var S = M.s, B = F.B, P = B.P; if (S.bend > 0 && S.bend < 3) return Math.round(BEND - B.W * 0.5); if (S.key > 1 && P.x > S0 - 40 && P.x < S1 - 40) { S.lx = S.lx == null ? B.camX : S.lx + ((P.x + 5 - B.W * 0.4) - S.lx) * 0.1; return S.lx + (S.lx - B.camX) * 2; } S.lx = null; return null; },
    sky: sky, tile: tile, below: below, back: back, mid: mid, over: over,
    look: function (M) { var S = M.s; return { key: S.key, bend: S.bend, film: S.film, on: S.on, kn: S.kn.join(), step: S.step, st: S.st.filter(function (t) { return t.z === S.z4 && t.up > 0.6; }).map(function (t) { return [Math.round(t.x), Math.round(t.y), t.w, t.k]; }).sort(function (a, b) { return a[0] - b[0]; }) }; }
  });

  /* who's been at it for a long time gets a second ring: it falls out of the heap */
  function more(M, x, y) { if (M.cap > 1) return; M.cap = 2; F.drop(M, 'ring', x, Math.min(y, ground(x)) - 70); F.say(x, y - 60, 'CLINK!', '#ffe27a', 40); F.tone(1500, 0.1, 'square', 0.04); }
  /* ---- everything that ever got lost, on its way down ---- */
  function junk(M, slow) {
    var S = M.s, P = F.B.P, B = F.B, go4 = S.key > 1, top = -1e9;
    S.st.forEach(function (t) {
      var v = t.z === S.z0 ? 0.62 * slow : go4 ? 1.15 * slow : 0; t.x -= v; if (t.sq > 0) t.sq--; var on = P.rideM === t.pad && P.onGround; t.dip += ((on ? 3 : 0) - t.dip) * 0.3;
      if (on && !t.was) { t.sq = 9; B.dust(t.x, t.y + t.h, 5, '#ffe08a'); if (t.z === S.z4) { var n = N[TUNE[S.step++ % TUNE.length]]; F.tone(n, 0.7, 'triangle', 0.09); F.tone(n / 2, 0.9, 'sine', 0.06); if (t.k === 'piano') { F.tone(n * 1.25, 0.8, 'triangle', 0.05); F.tone(n * 1.5, 0.8, 'triangle', 0.05); } } else F.tone(170, 0.08, 'triangle', 0.06); }
      if (t.k === 'bed' && t.was && !P.onGround && P.vy < -3 && !P.dead && !t.bo) { P.vy -= 1.2; t.bo = 12; F.tone(240, 0.14, 'triangle', 0.06, 520); } if (t.bo > 0) t.bo--;
      t.was = on; place(M, t); if (go4 && S.t % 16 === 0 && t.up > 0.6 && Math.abs(t.x - P.x) < 300) B.dust(t.x - t.w / 2, t.y + t.h, 2, '#ffe08a'); if (t.z === S.z4) top = Math.max(top, t.x + t.w / 2);
      if (t.x < t.z.x0 - 30) { t.gone = 1; t.pad.off = true; if (P.rideM === t.pad) P.rideM = null; }
    });
    S.st = S.st.filter(function (t) { if (t.gone) M.tw.movers.splice(M.tw.movers.indexOf(t.pad), 1); return !t.gone; });
    if (go4 && P.x < S1 + 200) { var k = SEQ[S.next % SEQ.length]; if (top < S1 + 26 - 42) { S.next++; thing(M, k, S1 + 26 + STUFF[k][0] / 2 - 12, S.z4); } }
    if (P.x < 40 * T && !S.st.some(function (t) { return t.z === S.z0 && t.x > 21 * T; })) thing(M, ['trunk', 'suit', 'tub'][(S.n0 = (S.n0 || 0) + 1) % 3], S.z0.x1 + 20, S.z0);
    if (go4 && P.x > S0 - 300 && P.x < S1 + 60) { if (S.t % 4 === 0) F.tone(1200 + F.hash(S.t, 9) % 2400, 0.05, 'triangle', 0.012); if (S.t % 50 < 2) B.shake(0.8); }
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
  var PB = (L2 + 4) * T, P0 = [[-40, 40], [504, 40], [504, -120], [PB, -120], [PB, KY - 24], [BEND, KY - 24], [BEND, KY - 300], [BEND + 420, KY - 300], [BEND + 420, prof[L4].b - 64], [S1 + 330, prof[L4].b - 64], [S1 + 330, prof[L4].b - 420]], bends = [[504, 40], [PB, -120], [BEND, KY - 24]];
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
  function back(M, g, ox) {
    var B = F.B, S = M.s, i, u = Math.max(0, Math.min(1, B.camX / (TOP * T))), im = peak(), px = Math.round(B.W * 0.5 - 290 - u * 60 + 70), py = Math.round(B.camY + 40 - u * 10 + (1 - u) * 14); if (u < 0.8) { g.globalAlpha = 0.85; g.drawImage(im, px, py); g.fillStyle = '#8a5040'; g.fillRect(px, py + 420, 520, 300); var dx = px + 291, dy = py + 40; g.globalAlpha = 1; B.glowDisc(dx, dy - 8, 26, 'rgba(255,246,190,.9)', 0.7); R(g, '#fffbe0', dx - 4, dy - 16, 8, 16); }
    pipeDraw(M, g, ox); junkDraw(M, g, ox); heapDraw(M, g, ox); topDoor(M, g, ox);
    /* the lock that the big key stands in */
    if (F.seen(KX - 40, 80)) { var X = Math.round(KX - ox), k = S.key, q; R(g, O, X - 21, KY - 5, 42, 6); R(g, '#8a5420', X - 20, KY - 4, 40, 5); R(g, '#ffd880', X - 20, KY - 4, 40, 1);
      if (k < 2) { var w = k === 1 ? Math.cos(S.kt / 34 * PI) : 1, sh = k === 1 ? Math.sin(S.kt * 2) * 1.5 : 0; g.save(); g.translate(X + sh, KY - 4); g.scale(Math.abs(w) < 0.12 ? 0.12 : w, 1); q = bigPic(); g.drawImage(q, -q.width / 2, -q.height); g.restore(); if (!k && S.bend > 2 && Math.abs(B.P.x + 5 - KX) < 70) F.keyTag(g, X, KY - 92, 'TURN IT'); }
      else { disc(g, '#1b1220', X, KY - 2, 3); if (!S.gold) { var gl = 0.5 + 0.5 * Math.sin(B.frame / 13); B.glowDisc(X, KY - 3, 12 + gl * 6, 'rgba(255,220,90,.9)', 0.5 + gl * 0.4); if (B.frame % 60 < 16) { R(g, '#ffffff', X - 4, KY - 10, 9, 1); R(g, '#ffffff', X, KY - 14, 1, 9); } } } }
    if (S.key > 1 && S.kt < 160) { var u2 = S.kt - 34, fx = KX - ox + u2 * 1.2, fy = KY - 40 - Math.sin(Math.min(1, u2 / 60) * PI) * 60 + Math.max(0, u2 - 50) * 3; g.save(); g.translate(Math.round(fx), Math.round(fy)); g.rotate(u2 * 0.09); q = bigPic(); g.drawImage(q, -q.width / 2, -q.height / 2); g.restore(); }
  }
  var bigPic = function () { return F.pic('big7', 34, 74, function (g) { disc(g, '#7a4c1a', 17, 17, 17); disc(g, '#c8892c', 17, 17, 16); disc(g, '#f2c050', 16, 16, 14); disc(g, '#c8892c', 17, 17, 10); g.globalCompositeOperation = 'destination-out'; disc(g, '#000', 17, 17, 7); g.globalCompositeOperation = 'source-over'; R(g, '#7a4c1a', 12, 32, 11, 42); R(g, '#c8892c', 13, 32, 9, 42); R(g, '#fff0a8', 14, 32, 2, 42); R(g, '#7a4c1a', 9, 36, 17, 5); R(g, '#f2c050', 10, 37, 15, 2); R(g, '#7a4c1a', 22, 56, 11, 6); R(g, '#c8892c', 22, 57, 10, 4); R(g, '#7a4c1a', 22, 66, 8, 6); R(g, '#c8892c', 22, 67, 7, 4); }); };
  function junkDraw(M, g, ox) {
    M.s.st.forEach(function (t) { if (!F.seen(t.x - 40, 80) || t.up <= 0) return; var im = stuffPic(t.k), X = Math.round(t.x - ox - t.w / 2) - 1, Y = Math.round(t.y) - 1; g.drawImage(im, X, Y + (t.sq > 5 ? 1 : 0)); });
  }
  /* the one door */
  function topDoor(M, g, ox) {
    var X = Math.round((TOP + 18) * T + 8 - ox), Y = prof[TOP].b, B = F.B, S = M.s, i; if (X < -120 || X > B.W + 120) return; S.door = S.door || 0; var o = S.door;
    B.glowDisc(X, Y - 50, 70 + o * 50, 'rgba(255,248,200,.85)', 0.35 + o * 0.5); if (o > 0.05) { g.save(); g.globalAlpha = 0.22 * o; g.fillStyle = '#fffbe0'; for (i = 0; i < 7; i++) { var a = PI + i * PI / 6 + Math.sin(B.frame / 90 + i) * 0.05; g.beginPath(); g.moveTo(X, Y - 46); g.lineTo(X + Math.cos(a) * 240, Y - 46 + Math.sin(a) * 240); g.lineTo(X + Math.cos(a + 0.16) * 240, Y - 46 + Math.sin(a + 0.16) * 240); g.closePath(); g.fill(); } g.restore(); }
    R(g, O, X - 29, Y - 97, 58, 97); R(g, '#8a5630', X - 28, Y - 96, 56, 96); R(g, '#d6a058', X - 28, Y - 96, 56, 3); R(g, '#fffbe0', X - 22, Y - 90, 44, 90); R(g, '#ffeeb0', X - 22, Y - 90, 44, 14); var w = Math.round(44 * (1 - o * 0.78)); R(g, O, X - 22, Y - 90, w + 1, 90); R(g, '#3f8a7a', X - 22, Y - 90, w, 90); R(g, '#7cc8b0', X - 22, Y - 90, 2, 90); for (i = 0; i < 2; i++) { R(g, '#2c6a60', X - 22 + w * 0.16, Y - 82 + i * 42, w * 0.68, 32); R(g, '#56a492', X - 22 + w * 0.22, Y - 78 + i * 42, w * 0.56, 24); } disc(g, '#f2c050', X - 22 + w * 0.88, Y - 44, Math.max(1, 3 - o));
  }
  function mid(M, g, ox) {
    var S = M.s, B = F.B, P = B.P, i, q;
    /* long shadows, away from the light */
    for (i = 0; i < 3; i++) { q = bends[i]; if (!S.film && Math.abs(P.x + 5 - q[0]) < 46 && Math.abs(P.y - q[1]) < 50 && S.kn[i] < 1 && i < 2) F.keyTag(g, q[0] - ox, q[1] - 26, 'KNOCK'); }
  }
  function over(M, g, ox) {
    var B = F.B, S = M.s, i;
    /* keys that jump up where it runs fast */
    if (S.key > 1) for (i = 0; i < 26; i++) { var p = 40 + F.hash(i, 8) % 40, t = (B.frame + i * 7) % p, k = Math.floor((B.frame + i * 7) / p), x = Math.floor(ox / 60) * 60 + F.hash(k, i) % (B.W + 60) - t * 1.9; if (x < S0 || x > S1) continue; var yy = hill(x) - Math.sin(t / p * PI) * (8 + F.hash(i, k) % 18), z = key7(F.hash(i, k) % 6); g.drawImage(z, Math.round(x - ox) - 8, Math.round(yy) - 8); }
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
    if (S.film === 1) { S.fade = Math.min(1, S.fade + 1 / 40); if (S.ft === 110) F.soon.apply(null, LINES); if (S.ft < 110 && S.ft > 30 && press) S.ft = 109; if (S.ft > 122 && press && S.ft - (S.lastP || 0) > 14 && B.line()) { S.lastP = S.ft; var el = document.getElementById('storyLine'); if (el) el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: false, cancelable: true })); M.cw = 0; }
      if (S.ft > 130 && !M.cq.length && !B.line()) { S.idle2 = (S.idle2 || 0) + 1; if (S.idle2 > 46) S.film = 2; } else S.idle2 = 0; if (S.ft > 60 * 40) S.film = 2; }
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
    var sL = B.seen[0], sR = B.seen[1], tall = sR - sL < 380, cx = Math.round((sL + sR) / 2), z = Math.min(1, t / 1500), oy = Math.round(y0 - (tall ? B.VT * 0.4 : 10) - z * 14), im = board(), wide = !tall && W0 > 440, bh = tall ? B.H + B.VT + 170 : wide ? Math.round((W0 + 20) / 460 * 300) : 300, bw = bh * 460 / 300; g.drawImage(im, cx - bw / 2, tall ? y0 - B.VT - 20 - z * 14 : oy - 20, bw, bh); g.fillStyle = '#1c0c14';
    if (B.VT > 4 && !tall) { var gr = g.createLinearGradient(0, oy - 20, 0, oy + 40); gr.addColorStop(0, '#1c0c14'); gr.addColorStop(1, 'rgba(28,12,20,0)'); g.fillStyle = gr; g.fillRect(0, oy - 21, W0, 60); }
    /* the name. The shine goes along the letters, as if somebody went over them with one finger */
    var nz = tall ? (sR - sL - 16) / 340 : 1, nx = Math.round(cx - 176 * nz), ny = oy + (wide ? 60 : 42); g.save(); g.translate(nx, ny); g.scale(nz, nz); nx = ny = 0; g.drawImage(nameP(), 0, 0); if (!LEN) { LEN = []; NAME.forEach(function (l) { l.forEach(function (s) { var d = Math.hypot(s[2] - s[0], s[3] - s[1]) * 2; for (var u = 0; u < d; u += 2) LEN.push([(s[0] + (s[2] - s[0]) * u / d) * 2 + 8, (s[1] + (s[3] - s[1]) * u / d) * 2 + 8]); }); }); }
    if (t > 60) for (i = 0; i < 46; i++) { q = LEN[((Math.floor((t - 60) * 0.9) - i) % LEN.length + LEN.length) % LEN.length]; if (t - 60 < i / 0.9) break; g.globalAlpha = k * (1 - i / 46) * 0.9; disc(g, i < 6 ? '#ffffff' : '#fff2b8', nx + q[0], ny + q[1], i < 6 ? 3 : 2.4); } g.globalAlpha = k;
    if (t > 60) { q = LEN[Math.floor((t - 60) * 0.9) % LEN.length]; B.glowDisc(nx + q[0], ny + q[1], 20, 'rgba(255,240,170,.8)', 0.6 * k); } g.restore();
    /* the nest, with a dent about as big as a cat */
    var ex = tall ? sL + 76 : cx - 118, ey = oy + (tall ? 210 : wide ? 196 : 178); F.oval(g, 'rgba(20,6,14,.5)', ex + 14, ey + 18, 74, 12); F.oval(g, '#3a1c26', ex, ey, 62, 20); for (i = 0; i < 26; i++) { var a = i / 26 * TAU, im2 = F.item('mitten', F.hash(i, 3) % 8), r = i % 2 ? 1 : 0.86; if (Math.sin(a) > 0) continue; g.save(); g.translate(ex + Math.cos(a) * 58 * r, ey + Math.sin(a) * 15 * r); g.rotate(a + 1.2); g.drawImage(im2, -14, -14, 28, 28); g.restore(); } F.oval(g, '#4a2430', ex, ey + 2, 44, 12); F.oval(g, '#5e303a', ex - 2, ey + 4, 38, 9);
    for (i = 0; i < 26; i++) { a = i / 26 * TAU; if (Math.sin(a) <= 0) continue; im2 = F.item('mitten', F.hash(i, 3) % 8); r = i % 2 ? 1 : 0.88; g.save(); g.translate(ex + Math.cos(a) * 60 * r, ey + 6 + Math.sin(a) * 15 * r); g.rotate(a + 0.4); g.drawImage(im2, -14, -14, 28, 28); g.restore(); }
    /* he and Shad, from behind */
    var sy = oy + (wide ? 236 : 226), said = S.ft > 110 ? 8 - M.cq.length : 0, away = said >= 7 ? 1 : 0, hz = tall ? 2 : 1; g.save(); g.translate(tall ? sR - 78 : cx + 146, tall ? oy + 410 : sy); g.scale(hz, hz); shoulders(g, 0, Math.round(Math.sin(t / 50)), 1, 0, k); shoulders(g, tall ? -54 : -62, 10 + Math.round(Math.sin(t / 44 + 1)), 0, away, k); g.restore();
    for (i = 0; i < 24; i++) { var x = (F.hash(i, 41) % W0 + Math.sin(t / 90 + i) * 12), yy = y0 - 20 + (F.hash(i, 43) % 260 + t * (0.1 + i % 4 * 0.04)) % 260; R(g, i % 3 ? 'rgba(255,232,160,.55)' : '#fff6d0', x, yy, i % 6 ? 1 : 2, i % 6 ? 1 : 2); }
    g.restore();
  }
  function shoulders(g, x, y, big, away, k) {
    var s = big ? 1.25 : 1, c = big ? ['#23303e', '#3a5068', '#506c88'] : ['#8a2028', '#d83a40', '#f0686a'], hr = big ? ['#22140f', '#4a2e20', '#6a4632'] : ['#0e0a12', '#231a26', '#3c2e42'];
    poly(g, O, [[x - 34 * s, y + 260], [x - 31 * s, y + 8], [x - 18 * s, y - 5], [x + 18 * s, y - 5], [x + 31 * s, y + 8], [x + 34 * s, y + 260]]); poly(g, c[1], [[x - 32 * s, y + 260], [x - 29 * s, y + 9], [x - 17 * s, y - 3], [x + 17 * s, y - 3], [x + 29 * s, y + 9], [x + 32 * s, y + 260]]); poly(g, c[2], [[x - 32 * s, y + 260], [x - 29 * s, y + 9], [x - 17 * s, y - 3], [x - 8 * s, y - 3], [x - 20 * s, y + 10], [x - 22 * s, y + 260]]); poly(g, c[0], [[x + 20 * s, y + 260], [x + 18 * s, y + 8], [x + 22 * s, y + 2], [x + 29 * s, y + 9], [x + 32 * s, y + 260]]);
    if (!big) { R(g, '#f4ecdc', x - 11, y - 3, 22, 5); R(g, '#cbbfa8', x - 11, y + 1, 22, 1); }
    var hx = x + (away ? 5 : -3); disc(g, O, hx, y - 20 * s, 21 * s); disc(g, hr[1], hx, y - 20 * s, 20 * s); disc(g, hr[2], hx - 5 * s, y - 26 * s, 11 * s); disc(g, hr[1], hx - 3 * s, y - 23 * s, 11 * s); if (away) { disc(g, '#c88a62', hx + 17 * s, y - 15 * s, 6 * s); disc(g, hr[1], hx + 10 * s, y - 22 * s, 13 * s); } else disc(g, '#b87a56', hx - 19 * s, y - 16 * s, 4 * s); for (var i = 0; i < 5; i++) R(g, hr[0], hx - 14 * s + i * 7 * s, y - 6 * s, 3, 5);
  }

  var CAN = [], put = function (x, d) { CAN.push([x, ground(x) - d]); }, i;
  for (i = 0; i < 4; i++) put(250 + i * 56, 30); for (i = 0; i < 4; i++) CAN.push([A1 * T - 22, 50 - i * 20]); for (i = 0; i < 3; i++) put((A1 + 2) * T + i * 40, 28); for (i = 0; i < 7; i++) CAN.push([A2 * T - 24, -120 - i * 19]); for (i = 0; i < 2; i++) put((A2 + 3) * T + i * 32, 28); for (i = 0; i < 7; i++) CAN.push([A3 * T - 26, -326 - i * 17]);
  for (i = 0; i < 15; i++) CAN.push([S0 + 110 + i * 46, hill(S0 + 110 + i * 46) - 62 - (i % 3 === 1 ? 16 : 0)]); for (i = 0; i < 4; i++) CAN.push([END * T - 24, prof[L4].b - 26 - i * 18]); for (i = 0; i < 3; i++) put((TOP + 3) * T + i * 30, 30);

  KinanLevels.register({
    id: 'lab-w19-7', world: 0, name: 'A MILLION KEYS, ONE DOOR', theme: 500, up: 68, song: 'no',
    spawn: { col: 3, row: 11 },
    areas: [{
      id: 'moon', name: 'A MILLION KEYS, ONE DOOR', cols: W, heights: h, solid: solid,
      s2checkpoints: [[32, 3], [L2 + 2, -7], [LH, -19], [L3 + 2, -27], [L4 + 2, prof[L4].b / T - 1], [TOP + 1, prof[TOP].b / T - 1]],
      candles: [], tiles: {}, goldenCandle: { col: 3, row: -60 },
      moon: {
        cues: CUES, len: TOP + 18, cap: 1, max: 3, far: [0.3, 0.42], hue: 'gold',
        piles: [[34, 3, 'ring', 1]],
        fam: [['shad', L4 + 13, prof[L4].b / T - 1, 1], ['mom', TOP + 22, prof[TOP].b / T - 1, -1], ['dad', TOP + 24, prof[TOP].b / T - 1, -1]],
        keeper: [[TOP + 7, prof[TOP].b / T - 1]], signs: [], props: [['umbrella', 2, 11, 6, 'big'], ['teddy', 8, 11, 0, 2]], hints: []
      },
      talk: talk,
      goal: { col: TOP + 18, row: prof[TOP].b / T - 1 }
    }]
  });
})();
