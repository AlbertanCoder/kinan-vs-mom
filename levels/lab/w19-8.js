/* ============================================================================
   WORLD 19, THE LOST AND FOUND, LEVEL 8: SHELVES
   He bumps one, and it tips into the next. He runs along the tops, and the whole hall goes down behind him like dominoes.
   Whatever he kicks through a hole goes HOME, and whoever got it back gives the next shelf a shove.
     1  the bump          one shelf rocks, comes back, and goes. The last one falls across the gap with him on it
     2  it goes home      the leaning shelves stand up straight for every thing that's home. Tea in the middle of it
     3  his own dominoes  walls that he kicks down: they're the road
     4  from both sides   first four thin ones, hop, hop, hop, hop. Then a second wave comes the other way, and he's on the one in the middle
     5  up, up, up        a staircase of leaning shelves, an umbrella that sails up and down (kick it when it's low), and the biggest of all of them
   From 4 on the wave really can catch him, and on the falling ones he has to run to stay on top (easy mode, or one miss: they're as kind as before).
     6  the one that stays
   The golden candle: everything home (three things at most come back at the end). It lies on Kinan's own shelf.

   A shelf is a real box that turns round its lower corner (`at`), one can walk on every side of it (`topAt`), and it carries him while it turns.
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, R = F.R, O = F.O, FLOOR = 192, DEEP = 300, clamp = F.clamp, hash = F.hash, RAD = Math.PI / 180;

  /* ---- THE HALL: runs of shelves [gap, width, top row, more] (in tiles), and islands between them ---- */
  var RUNS = [
    { at: 24, gag: 1, s: [[1.4, 5.5, 11], [2.5, 5, 10.2], [2.6, 5, 9.4], [2.6, 5, 10.2], [2.6, 5.5, 9.2, { item: ['glasses', 0], home: 1 }], [2.8, 5, 9.2, { lean: 12 }], [2.6, 5, 8], [2.5, 4, 7, { ride: 1 }]], isle: 14 },
    { s: [[1.4, 5, 11], [2.5, 5, 10, { item: ['mitten', 0], home: 1 }], [2.8, 5, 9.6, { lean: 12 }], [2.5, 8.5, 10.4, { tea: 1 }], [2.6, 5, 9.4, { item: ['tooth', 0], home: 1 }], [2.8, 5, 9, { lean: 12 }], [2.6, 5, 7.8, { item: ['key', 0], home: 1 }], [2.8, 5, 7, { lean: 12 }], [2.6, 4.6, 5.8], [2.4, 4, 4.5, { ride: 1 }]], isle: 13 },
    { s: [[0, 6, 12], [0.1, 4, 2, { wall: 1 }], [9.6, 7, 12, { item: ['remote', 5], home: 1 }], [3, 5, 12], [0.1, 4, 2.4, { wall: 1 }], [9, 4, 2, { wall: 1, on: 1 }], [9.2, 4, 1.4, { wall: 1, on: 1 }], [10, 7, 12, { item: ['teddy', 0], home: 1 }], [3, 5, 12], [0.1, 3.5, 1.6, { wall: 1, up: 1 }], [7.5, 5, 8.6, { firm: 1 }], [2.6, 5, 9.6], [2.6, 5, 10.8]], isle: 13 },
    { s: [[1.4, 5, 11], [2.6, 6, 9.8, { item: ['ball', 2], home: 1, roll: 1 }], [2.8, 5, 9, { lean: 12 }], [2.2, 2.6, 8.7, { name: 'JO' }], [2, 2.6, 8, { name: 'BO' }], [2, 2.6, 8.6, { name: 'MO' }], [2, 2.6, 7.9, { name: 'FLO' }], [2.6, 6.5, 7.8, { item: ['car', 0], home: 1, roll: 1.4 }], [2.8, 5, 7, { lean: 12 }], [2.6, 5, 5.6, { item: ['slipper', 0], home: 1 }], [3, 5, 4.2, { ride: 1, mid: 1 }]], meet: 1, isle: 13 },
    { s: [[1.4, 5, 11], [2.5, 5, 9.6, { item: ['hat', 1], home: 1 }], [2.8, 5, 8.2, { lean: 12 }], [2.5, 6, 6.8, { item: ['book', 2], home: 1 }], [2.8, 5, 5.4, { lean: 12 }], [2.5, 6.2, 4, { item: ['umbrella', 4], home: 1, air: 52, sail: 30 }], [2.8, 5, 2.6, { lean: 12 }], [2.5, 6.2, 1.2, { item: ['sock', 5], home: 1 }], [3, 5, -0.2, { lean: 12 }], [2.5, 6, -1.6], [2.4, 7, -4, { ride: 1, big: 1, name: 'EVERYBODY ELSE' }]], isle: 66 }
  ];
  var NAMES = ['MARGARET', 'OLD TOM', 'HAROLD', 'THE TWINS', 'ROSA', 'MR. ABEL', 'UNCLE JOE', 'ROOM 12', 'BIG AL', 'NOOR', 'GRANDMA', 'THE BAND', 'PENNY', 'YUSUF', 'ROBIN', 'BUS 9', 'MAY', 'STELLA', 'COACH', 'IGOR', 'NANA ROSE', 'LUCA', 'THE NEIGHBOURS', 'AMIR', 'ROW 14', 'DOT', 'MISS CHO', 'PEDRO', 'SEAT 22B', 'WINNIE', 'THE CHOIR', 'OLLIE', 'MRS. KAUR', 'GUS', 'LOCKER 9', 'ANIKA', 'BIG SISTER', 'TEDDY R.', 'THE GOALIE', 'MARISOL', 'PLATFORM 3', 'HANK', 'SUKI', 'THE DENTIST', 'JUNE', 'BABA', 'ROOM 31', 'FERN', 'OMAR', 'THE BAKER', 'ELSIE', 'CABIN 4', 'RAVI'];
  var SH = [], ISLES = [], cur = 0, k = 0;
  RUNS.forEach(function (run, r) {
    if (r === 0) { ISLES.push([0, run.at]); cur = run.at * T; }
    run.i0 = SH.length; run.x0 = cur;
    run.s.forEach(function (q, i) {
      var o = q[3] || {}, w = q[1] * T, x = cur + q[0] * T, top = q[2] * T, by = o.ride || o.wall ? FLOOR + w : DEEP + 20;
      if (o.up) by = FLOOR + w; if (o.ride && !o.wall) by = FLOOR + w;
      SH.push({ n: SH.length, run: r, i: i, x: x, w: w, h: by - top, by: by, top: top, o: o, hole: q[0] * T, name: o.name || NAMES[k++ % NAMES.length], v: hash(k, 7) % 97 }); cur = x + w;
    });
    run.i1 = SH.length - 1; var L = SH[run.i1]; if (L.o.ride) cur = L.x + L.w + L.h - 10; else cur += 2.4 * T;
    run.x1 = cur; ISLES.push([Math.ceil(cur / T), Math.ceil(cur / T) + run.isle]); cur = (Math.ceil(cur / T) + run.isle) * T;
  });
  var COLS = Math.ceil(cur / T), CUES = COLS + 4, W = CUES + 4 * 20 + 6, h = [], c;
  for (c = 0; c < W; c++) h.push(ISLES.some(function (q) { return c >= q[0] && c < q[1]; }) ? FLOOR : null);
  var END = ISLES[ISLES.length - 1][0], KX = END + 22, LAST = (END + 17.5) * T;   /* LAST: one more hole, for whatever he missed on the way */

  /* small candles: over the gaps, and a few up on each shelf that stands up straight again */
  var C = [];
  SH.forEach(function (s, i) { var p = SH[i - 1]; if (!p || p.run !== s.run || s.o.wall || p.o.wall) return; var a = (p.x + p.w) / T, b = s.x / T, y = Math.min(p.top, s.top) / T; if (!s.o.lean) { C.push([Math.round((a + b) / 2 - 0.5), Math.round(y - 3)]); if (i % 2) C.push([Math.round(b + 1), Math.round(y - 2.4)]); } });

  var talk = F.AT(CUES, [
    ['KINAN', 'Sorry! Sorry! SORRY!', 1.3],                                             /* 0 */
    ['MARGARET', 'My GLASSES! Harold! They were on my HEAD!', 2.1],                     /* 1 */
    ['KINAN', '...It goes HOME?', 1.3],                                                 /* 2 */
    ['KEEPER', 'That\'s what tipping\'s for, son. Don\'t stop now.', 2],                /* 3 */
    ['A SMALL VOICE', 'MOM! I HAVE TWO!', 1.3],                                         /* 4 */
    ['A MAN', '...Huh.', 1],                                                            /* 5 */
    ['SABUMNIM', '...Ah.', 1.1],                                                        /* 6 */
    ['MOM', 'DON\'T STOP! We\'ll tidy up AFTER!', 1.6],                                 /* 7 */
    ['DAD', 'I\'ve never heard her say that before!', 1.7],                             /* 8 */
    ['MOM', 'Don\'t look at the floor, my boy! Look at the next shelf!', 2.2],          /* 9 */
    ['KINAN', '...Sorry.', 0.9],                                                        /* 10 */
    ['CHENOA', 'Just kick it DOWN! It\'s a bridge!', 1.6],                              /* 11 */
    ['KEEPER', 'That one stays.', 1.3],                                                 /* 12 */
    ['KINAN', 'I\'m COMING, Glitchy!', 1.3]                                             /* 13 */
  ]);
  var VOICE = { glasses: 1, mitten: 4, tooth: 5, slipper: 6 }, FAR = { key: 'IT WAS IN THE DOOR!', remote: 'BEHIND THE COUSHION!', teddy: 'TEDDY!', ball: 'GOAL!', car: 'VROOM!', hat: 'MY GOOD HAT!', book: 'PAGE NINE!', umbrella: 'AND IT\'S SUNNY!', sock: 'A PAIR!' };
  FAR.remote = 'UNDER THE CAT!';

  /* ---- A BOX THAT TURNS: d = 1 falls to the right (round its lower right corner), -1 to the left ---- */
  function pivot(s, a) { return s.d > 0 ? s.x + s.w - (s.o.wall ? s.w * Math.sin(a) : 0) : s.x; }   /* (a wall that he kicks down slips back a bit, so there's no hole where it stood) */
  function at(s, u, v, a) { a = a == null ? s.a : a; var d = s.d, px = pivot(s, a), sn = Math.sin(a), cs = Math.cos(a); return [px - d * u * cs + d * v * sn, s.by + s.dy - u * sn - v * cs]; }
  function corners(s, a) { return [at(s, 0, 0, a), at(s, s.w, 0, a), at(s, s.w, s.h, a), at(s, 0, s.h, a)]; }
  function topAt(s, x) { var c = corners(s), y = 1e9; if (s.a < 0.7 && (x < Math.min(c[2][0], c[3][0]) - 0.5 || x > Math.max(c[2][0], c[3][0]) + 0.5)) return y;   /* (nobody walks up its side while it's still nearly upright) */ for (var i = 0; i < 4; i++) { var p = c[i], q = c[(i + 1) % 4], l = Math.min(p[0], q[0]), r = Math.max(p[0], q[0]); if (x < l - 0.01 || x > r + 0.01) continue; y = Math.min(y, r - l < 0.5 ? Math.min(p[1], q[1]) : p[1] + (q[1] - p[1]) * (x - p[0]) / (q[0] - p[0])); } return y; }
  function apart(A, Z) { for (var n = 0; n < 2; n++) { var S = n ? Z : A; for (var i = 0; i < 2; i++) { var ex = S[(i + 1) % 4][0] - S[i][0], ey = S[(i + 1) % 4][1] - S[i][1], a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; A.forEach(function (p) { var q = p[0] * ey - p[1] * ex; a0 = Math.min(a0, q); a1 = Math.max(a1, q); }); Z.forEach(function (p) { var q = p[0] * ey - p[1] * ex; b0 = Math.min(b0, q); b1 = Math.max(b1, q); }); var e = Math.hypot(ex, ey) * 1.5; if (a1 < b0 + e || b1 < a0 + e) return true; } } return false; }
  /* how far it can turn before it touches z */
  function reach(s, z, from, to) { var Z = corners(z); if (apart(corners(s, to), Z)) return null; var lo = from, hi = to; for (var i = 0; i < 12; i++) { var m = (lo + hi) / 2; if (apart(corners(s, m), Z)) lo = m; else hi = m; } return lo; }

  /* ---- THE FALL ---- */
  function reset(M, r) {
    var S = M.s, run = RUNS[r]; S.wave[r] = { on: 0, i: run.i0, u: 0, x: -999, t: 0 };
    for (var i = run.i0; i <= run.i1; i++) { var s = SH[i], o = s.o; s.st = 'stand'; s.a = s.a0 = o.lean ? Math.asin((F.B.easy ? 22 : 32) / s.h) : 0; s.d = 1; s.va = 0; s.dy = 0; s.vy = 0; s.t = 0; s.push = 0; s.fix = 0; s.wob = 0; s.down = 0; s.pad.off = false; if (s.it) S.items.splice(S.items.indexOf(s.it), 1); s.it = null; if (o.item) { s.it = { k: o.item[0], c: o.item[1], s: s, u: o.roll ? 0.5 : 0.86, x: 0, y: 0, st: 'sit', t: 0, v: o.roll || 0 }; if (S.homeSet[i]) s.it.st = 'done'; S.items.push(s.it); } if (S.homeSet[i] && SH[i + 1].o.lean) SH[i + 1].pre = 1; if (s.pre) { s.a = 0; s.fix = 99; } }
    S.right = S.right.filter(function (q) { return q.run !== r; }); if (run.meet) { var m = SH[run.i1]; for (var j = 0; j < 3; j++) S.right.push(mkRight(M, r, m.x + m.w + (2.6 + j * 4.2) * T, 2.4 * T, (4.6 + j * 0.9) * T, j)); }
    S.meet = 0;
  }
  function mkRight(M, r, x, w, top, j) { var s = { n: 900 + j, run: r, x: x, w: w, h: DEEP - top, by: DEEP, top: top, o: {}, name: ['LEFT', 'OVER', 'BITS'][j], v: 11 + j * 7, st: 'stand', a: 0, a0: 0, d: -1, va: 0, dy: 0, vy: 0, t: 0, wob: 0 }; return s; }
  function thunk(M, s, p, big) { var B = F.B, S = M.s, n = [196, 220, 262, 294, 330, 392, 440, 523][S.nt++ % 8]; F.tone(n / 2, 0.22, 'triangle', 0.11, n / 2.2); F.tone(n, 0.12, 'square', 0.03, n * 0.98); B.AudioSys.noise(big ? 0.5 : 0.12, { filter: 'lowpass', freq: big ? 320 : 700, vol: big ? 0.22 : 0.09 }); B.shake(big || 1.4); B.dust(p[0], p[1], big ? 14 : 5, 'rgba(255,226,200,.85)'); spill(M, s, big ? 9 : 4); }
  function spill(M, s, n) { var S = M.s; for (var i = 0; i < n && S.bits.length < 46; i++) { var p = at(s, s.w * (0.2 + 0.6 * ((hash(i, S.t) % 10) / 10)), s.h * (0.55 + 0.4 * ((hash(i, S.t + 5) % 10) / 10))); S.bits.push({ x: p[0], y: p[1], vx: s.d * (1 + hash(i, S.t + 1) % 5 * 0.5), vy: -2.4 - hash(i, S.t + 2) % 5 * 0.5, a: i, k: F.INAMES[hash(i, S.t + 3) % F.INAMES.length], c: hash(i, S.t) % 7, t: 0 }); } }
  function next(s) { var z = SH[s.n + 1]; return z && z.run === s.run ? z : null; }
  function tip(M, s, how) { if (s.st !== 'stand') return; s.st = 'fall'; s.t = 0; s.how = how; s.a1 = s.a; }
  function fallTick(M, r) {
    var S = M.s, B = F.B, P = B.P, W = S.wave[r], run = RUNS[r], i, s, z, lim; if (!W.on && !run.live) { for (i = run.i0; i <= run.i1; i++) ownFall(M, SH[i], P); return; }
    var easy = B.easy ? 0.8 : 1, px = P.x + 5;
    if (W.on && W.i <= run.i1) {
      s = SH[W.i]; W.t++; z = next(s); var len = (z ? z.x : s.x + s.w + 40) - s.x, d = px - (s.x + W.u * len), v = d < 50 ? 1.2 : d < 90 ? 1.9 : d < 130 ? 2.6 : d < 180 ? 3.5 : d < 260 ? 5 : 9; if (r >= 3 && !B.easy && S.miss[r] < 2) v = Math.max(v, 1.95); if (S.lost > 1) v *= 0.85; v *= easy; if (P.rideM && P.rideM.shelf && P.rideM.shelf.o.ride) v = 7;   /* he waits for it: here it comes */
      if (s.o.ride) { if (!W.held) { W.held = 1; W.ht = 0; } }
      if (s.o.ride && (P.rideM === s.pad || S.ride === s.n)) { rideTick(M, W, s); }
      else if (s.o.ride) { W.ht++; if (W.ht > 60 && px > s.x - 60) { rideTick(M, W, s); } else if (W.ht > 60) rideTick(M, W, s); }
      else {
        var was = W.u; W.u += v / len; if (was === 0) { s.st = s.st === 'rest' ? 'rest' : 'fall'; s.a1 = s.a; s.lim = null; if (s.st === 'fall') F.tone(120 + hash(s.n, 1) % 40, 0.3, 'sawtooth', 0.02, 90); }
        if (s.st === 'fall' && !s.free) { if (s.lim == null) { lim = z && z.st !== 'rest' ? reach(s, z, s.a, 88 * RAD) : null; s.lim = lim == null ? 34 * RAD : lim; } s.a = s.a1 + (s.lim - s.a1) * Math.min(1, W.u) * Math.min(1, W.u); s.va = 0.014; }
        if (W.u >= 1) { var hitP = at(s, 0, s.h); if (z && z.st === 'stand') { thunk(M, s, hitP, 0); if (!z.o.ride) z.wob = 0; } s.free = 1; if (s.st === 'rest') s.sink = 1; W.i++; W.u = 0; if (S.sorry < 3 && r === 0) { S.sorry++; F.say(P.x + 5, P.y - 16, ['Sorry!', 'SORRY!', 'So SORRY!'][S.sorry - 1], '#fff6d8', 50); } }
      }
      W.x = s.x + W.u * len;
    }
    for (i = run.i1; i >= run.i0; i--) { s = SH[i]; if (s.free && s.st === 'fall' && i < W.i) { z = next(s); s.va = Math.min(0.06, s.va + 0.0011 * easy); var to = Math.min(88 * RAD, s.a + s.va); if (z && z.st !== 'rest' && z.dy < 40) { lim = reach(s, z, s.a, to); if (lim != null) { to = lim; s.va = 0.012; } } s.a = Math.max(s.a, to); if (++s.down > 80 || s.a > 74 * RAD) s.sink = 1; } else ownFall(M, s, P); if (s.sink) { s.vy = Math.min(5, s.vy + 0.05); s.dy += s.vy; if (s.dy > 260) { s.pad.off = true; s.st = 'gone'; } } }
  }
  /* a wall that he kicked down */
  function ownFall(M, s, P) {
    if (!s.o.wall || s.st !== 'fall' || s.free) return; var z = next(s); s.t++; var to = s.a + (s.va = Math.min(0.055, s.va + 0.0011)); if (s.t < 6) { s.a = s.t * 0.006; return; }
    if (z) { var lim = reach(s, z, s.a, to); if (lim != null) { if (z.st === 'stand' && z.o.wall && z.o.on) { thunk(M, s, at(s, 0, s.h), 2); tip(M, z, 'own'); z.va = 0.012; } else if (!s.hit) { s.hit = 1; } to = lim; s.va *= 0.7; if (s.o.up) { settle(M, s, to); return; } } }
    if (to >= 90 * RAD) { settle(M, s, 90 * RAD); return; } s.a = to;
  }
  function settle(M, s, a) { s.a = a; s.st = 'rest'; s.va = 0; var p = at(s, s.w, s.h); thunk(M, s, p, 3.2); F.B.dust(p[0] - 30, p[1], 8, 'rgba(255,226,200,.85)'); if (F.B.P.rideM === s.pad) { F.B.P.vy = -3; F.B.P.onGround = false; } }
  /* the last one of a run goes over with him on it: first nothing, then a creak, then all of it */
  function rideTick(M, W, s) {
    var S = M.s, B = F.B, P = B.P, big = s.o.big, n = big ? 128 : 64 + s.h * 0.12, on = P.rideM === s.pad;
    if (S.ride !== s.n) { S.ride = s.n; S.rt = 0; if (s.o.mid && !S.meet) { S.meet = 1; S.mt = 0; } }
    if (s.o.mid && S.meet && S.meet < 3) { meetTick(M, W, s); return; }
    S.rt++; var hold = big ? 34 : 14, t = S.rt - hold;
    if (S.rt === 1) { thunk(M, SH[s.n - 1], [s.x, s.top + 14], big ? 3 : 2); s.st = 'fall'; }
    if (t < 0) { s.a = Math.sin(S.rt / 3) * 0.012; if (S.rt % 9 === 1) F.tone(92 + S.rt, 0.2, 'sawtooth', 0.04, 70); return; }
    var u = Math.min(1, t / n), miss = run_miss(M, s.run), a = 90 * RAD * Math.pow(u, 2.3) * (1 - 0) + 0.01; s.a = Math.min(90 * RAD, a); s.dy = u > 0.6 ? miss * (u - 0.6) / 0.4 : 0;
    if (t % 10 === 0 && u < 0.7) { F.tone(110 - u * 50, 0.26, 'sawtooth', 0.045, 60); if (big) B.shake(1.2); } if (t % 5 === 0 && u > 0.35) { var q = at(s, s.w * 0.5, s.h * 0.9); B.dust(q[0], q[1], 2, 'rgba(255,226,200,.6)'); }
    if (u >= 1) { s.st = 'rest'; s.a = 90 * RAD; var p = at(s, s.w, s.h); thunk(M, s, p, big ? 7 : 4); B.haptic(big ? 40 : 20); for (var i = 0; i < (big ? 12 : 6); i++) B.dust(p[0] - i * s.h / 12, p[1] + 2, 4, 'rgba(255,236,214,.9)'); if (on) { P.vy = big ? -5.4 : -4; P.onGround = false; P.rideM = null; } W.i++; S.ride = -1; F.say(p[0] - 30, p[1] - 40, big ? 'BOOOOOM!' : ['BOOM!', 'KABOOM!', 'BOOM!', 'KA-BOOM!'][s.run % 4], '#ffe27a', big ? 90 : 50, big ? 26 : 20); if (big) { var late = S.items.filter(function (t) { return t.st !== 'done' && t.st !== 'fly'; }); late.slice(3).forEach(function (t) { t.st = 'lost'; t.y = 999; }); late = late.slice(0, 3); late.forEach(function (t, i) { t.last = 1; t.st = 'sit'; t.x = (END + 6 + i * Math.min(1.6, 9 / late.length)) * T; t.y = FLOOR; }); S.late = late.length; S.fin = 1; S.ft = 0; S.litT = 120; ['THERE it is!', 'HA!', 'THANK YOU!', 'It was HERE all along!', 'Mom! LOOK!', 'Well, well, well.', 'FOUND it!'].forEach(function (w, i) { S.far.push({ w: w, x: P.x + 40 + (i * 97) % 260, y: 190 - [0, 62, 28, 90, 46, 106, 14][i], t: -70 - i * 30 }); }); } }
  }
  /* every thing that did not go home leaves the last shelf a bit lower */
  function run_miss(M, r) { var n = 0; for (var i = RUNS[r].i0; i <= RUNS[r].i1; i++) if (SH[i].it && SH[i].it.st !== 'done') n++; return Math.min(26, n * 8); }
  /* 4: they come from the other side, too */
  function meetTick(M, W, s) {
    var S = M.s, B = F.B, P = B.P, L = S.right.filter(function (q) { return q.run === s.run; }), i, q, z; S.mt++;
    if (S.meet === 1) { for (i = 2; i >= 0; i--) { q = L[i]; var t0 = 8 + (2 - i) * 20; if (S.mt < t0) continue; if (S.mt === t0) { q.st = 'fall'; q.lim = reach(q, i ? L[i - 1] : s, 0, 80 * RAD) || 0.3; } var u = Math.min(1, (S.mt - t0) / 20); q.a = Math.max(q.a, q.lim * u * u); if (S.mt === t0 + 20) thunk(M, q, at(q, 0, q.h), i ? 1.5 : 4); }
      if (S.mt >= 68) { S.meet = 2; S.mt = 0; F.say(s.x + s.w / 2, s.top - 44, 'CLONK!', '#ffe27a', 60, 22); B.dust(s.x, s.top + 20, 12, 'rgba(255,226,200,.9)'); B.dust(s.x + s.w, s.top + 20, 12, 'rgba(255,226,200,.9)'); thunk(M, SH[s.n - 1], [s.x, s.top + 16], 5); } }
    else { s.a = Math.sin(S.mt / 5) * 0.03 * Math.max(0, 1 - S.mt / 60); s.d = 1; if (S.mt === 34) F.soon(10); L.concat(SH.slice(RUNS[s.run].i0, s.n)).forEach(function (q) { if (S.mt > 44) { q.vy = Math.min(4, q.vy + 0.09); q.dy += q.vy; } }); if (S.mt > 104) { S.meet = 3; S.rt = 1; s.st = 'fall'; } }
  }

  /* ---- HOME ---- */
  function kickIt(M) { var S = M.s, P = F.B.P, d = P.face || 1, x = P.x + 5, best = null; S.items.forEach(function (t) { if (t.st !== 'sit') return; var dx = (t.x - x) * d; if (dx > -16 && dx < 40 && Math.abs(t.y - P.y - 12) < (t.s.o.air ? 34 : 30) && (!best || dx < best.dx)) best = { t: t, dx: dx }; }); if (!best) return false; var t = best.t, z = next(t.s); t.st = 'fly'; t.t = 0; t.x0 = t.x; t.y0 = t.y; t.hx = t.last ? LAST : (t.s.x + t.s.w + z.x) / 2; F.B.dust(t.x, t.y, 5, 'rgba(255,240,220,.9)'); if (S.homes < 1) F.say(t.x, t.y - 18, 'POK!', '#ffffff', 20, 12); F.tone(520, 0.08, 'square', 0.05, 900); F.B.SFX.thud && F.B.SFX.thud(); F.B.haptic(10); M.recKick = null; return true; }
  function arrive(M, t) {
    var S = M.s, B = F.B, z = t.last ? null : next(t.s); t.st = 'done'; S.homeSet[t.s.n] = 1; S.homes = Object.keys(S.homeSet).length; S.combo++; S.pulse.push({ x: t.hx, z: z, t: 0 }); S.litT = 60;
    [523, 659, 784, 1047].forEach(function (f, i) { F.B.AudioSys.tone(f * Math.pow(1.0595, Math.min(7, S.homes - 1)), 0.4, { type: 'triangle', vol: 0.09, at: i * 0.07 }); });
    F.say(t.hx, t.last ? 140 : 186, 'HOME!' + (S.combo > 1 ? ' x' + S.combo : ''), '#ffe27a', 60, 16); B.addCandle(1);
    if (VOICE[t.k] != null) F.soon(VOICE[t.k]); else if (FAR[t.k]) S.far.push({ w: FAR[t.k], x: t.hx, t: -22 }); if (t.k === 'glasses') F.soon(2);
    if (S.homes === S.total) S.all = 1;
  }

  /* ---- PICTURES ---- */
  var WOOD = [['#2a1a34', '#5a3148', '#8a4a50', '#c07858', '#f0b878'], ['#1c2440', '#30466c', '#4c6c92', '#7ca0b8', '#c4e4e4'], ['#22302c', '#375848', '#558468', '#8cb484', '#d8e8a8'], ['#3a1a24', '#743038', '#a84c40', '#d88050', '#ffc880'], ['#281c44', '#4c3878', '#7258a4', '#a48cd0', '#e4d0f8']];
  function shelfPic(s) {
    var big = s.o.big, c = WOOD[big ? 3 : s.v % 5], w = Math.round(s.w), H = Math.round(Math.min(s.h, 380)); return F.pic('dom' + s.name + s.v + '.' + w + '.' + H, w, H, function (g) {
      R(g, c[1], 0, 0, w, H); R(g, c[0], 4, 6, w - 8, H - 10); R(g, c[3], 0, 0, 2, H); R(g, c[2], 2, 0, 2, H); R(g, F.mix(c[1], '#000000', 0.3), w - 3, 0, 3, H);
      var st = 27, y, n = 0; for (y = 20; y < H; y += st, n++) {
        var x = 6, b = y + st - 5; while (x < w - 12) { var q = hash(x + s.v, y), d = Math.min(0.62, n * 0.09); if (q % 3 === 0) { var it = F.item(F.INAMES[q % F.INAMES.length], q % 7, true); g.globalAlpha = 1 - d; g.drawImage(it, x, b - 16, 16, 16); g.globalAlpha = 1; x += 18; } else { var bw = 3 + q % 4, bh = 11 + q % 8, k = F.HUES[(q >> 3) % 7]; R(g, F.mix(k[0], c[0], 0.25 + d), x, b - bh, bw, bh); R(g, F.mix(k[1], c[0], 0.3 + d), x, b - bh, 1, bh); R(g, F.mix('#f4ecdc', c[0], 0.35 + d), x + 1, b - bh + 3, bw - 1, 1); x += bw + 1; } }
        R(g, c[2], 4, b, w - 8, 4); R(g, c[3], 4, b, w - 8, 1); R(g, F.mix(c[0], '#000000', 0.35), 4, b + 4, w - 8, 3); }
      /* the plank he runs on, and whose it is */
      R(g, c[2], 0, 0, w, 14); R(g, c[4], 0, 0, w, 3); R(g, '#fff6dc', 0, 0, w, 1); R(g, c[3], 0, 3, w, 4); R(g, c[0], 0, 13, w, 2);
      var nw = Math.min(w - 8, s.name.length * 6 + 8), nx = Math.round((w - nw) / 2); R(g, O, nx - 1, 5, nw + 2, 12); R(g, '#f4e6c0', nx, 6, nw, 10); R(g, '#fffbe8', nx, 6, nw, 1); F.text(g, s.name, w / 2, 11, '#5a2c3a', 9, false);
    });
  }
  function shelfDraw(M, g, s, ox) {
    if (s.st === 'gone' || s.dy > 240) return; var px = pivot(s, s.a), reachX = s.h; if (px + reachX < F.B.camX - 10 || px - reachX > F.B.camX + F.B.W + 10) return; var im = shelfPic(s), a = s.a; g.save(); g.translate(px - ox, s.by + s.dy); if (a) g.rotate(s.d * a); g.drawImage(im, s.d > 0 ? -Math.round(s.w) - 1 : -1, -Math.round(s.h) - 1); g.restore();
  }
  F.ITEM.tooth = function (g) { F.oval(g, '#d8d4e4', 8, 7, 6, 5); F.oval(g, '#ffffff', 7, 6, 5, 4); R(g, '#ffffff', 3, 8, 4, 7); R(g, '#ffffff', 9, 8, 4, 7); R(g, '#d8d4e4', 5, 11, 2, 4); R(g, '#d8d4e4', 11, 9, 2, 6); };
  function itemDraw(g, t, x, y, z, a) { var im = F.item(t.k, t.c, false); g.save(); g.translate(Math.round(x), Math.round(y)); if (a) g.rotate(a); z = z || 1; g.drawImage(im, -Math.round(9 * z), -Math.round(16 * z) - (a ? -8 : 0), Math.round(18 * z), Math.round(18 * z)); if (t.k === 'slipper') { R(g, '#d8342c', -3, -9, 3, 3); R(g, '#d8342c', 2, -9, 3, 3); R(g, '#1c1a22', 0, -9, 2, 3); } g.restore(); }
  function cup(g, x, y) { R(g, O, x - 5, y - 6, 11, 8); R(g, '#ffffff', x - 4, y - 5, 8, 6); R(g, '#78a8ec', x - 4, y - 3, 8, 1); R(g, '#ffffff', x + 4, y - 4, 2, 3); R(g, '#c88a50', x - 3, y - 5, 6, 1); var f = F.B.frame / 11; for (var i = 0; i < 3; i++) R(g, 'rgba(255,255,255,.5)', x - 2 + Math.sin(f + i) * 2, y - 10 - i * 4, 1, 3); }
  /* the lights below: who's got his thing back */
  function town(M, g, y0, z, row) {
    var S = M.s, B = F.B, i, n = S.total; z = z || 1; row = row || 0; for (i = 0; i < n; i++) { var k = (i * 5 + row * 3) % n, on = k < S.homes, now = on && k === S.homes - 1 && S.litT > 0, x = Math.round((i + 0.5 + (row % 2) * 0.4) * B.W / n) + hash(i, 3 + row) % 9 - 4, y = y0 + hash(i, 8 + row) % Math.round(6 * z);
      if (on) B.glowDisc(x, y - 4, now ? 26 + S.litT / 3 : 15 * z, '#ffcf6a', now ? 0.85 : 0.5); for (var j = 0; j < 3; j++) { var w = Math.round(6 * z), hx = Math.round(x + (j * 7 - 9) * z), hh = Math.round((5 + hash(i, j + row) % 5) * z); R(g, on ? '#3c2a58' : '#241c48', hx, y - hh, w, hh + 3 * z); F.poly(g, on ? '#5c3c74' : '#2c2252', [[hx - 1, y - hh], [hx + w / 2, y - hh - 4 * z], [hx + w + 1, y - hh]]); if (on) { R(g, '#ffe27a', hx + z, y - hh + 2, 2 * z, 2 * z); if (j !== 1) R(g, '#ffcf6a', hx + 4 * z, y - hh + 2, z, 2 * z); } } }
  }

  F.level('19-8', {
    init: function (M) {
      var S = M.s = { wave: [], items: [], bits: [], right: [], pulse: [], far: [], homeSet: {}, homes: 0, total: SH.filter(function (s) { return s.o.item; }).length, combo: 0, t: 0, nt: 0, sorry: 0, ride: -1, rt: 0, meet: 0, mt: 0, litT: 0, lost: 0, isle: 0, miss: [0, 0, 0, 0, 0] };
      SH.forEach(function (s) { s.pre = 0; s.it = null; s.d = 1; s.dy = 0; s.a = 0; s.free = 0; s.sink = 0; s.pad = { kind: 'pad', ride: 'moon', own: true, x: 0, y: -999, w: 10, h: 6, dx: 0, dy: 0, off: true, nx: 0, ny: 0, shelf: s, f: function (m) { m.x = m.nx; m.y = m.ny; } }; M.tw.movers.push(s.pad); });
      RUNS.forEach(function (q, r) { reset(M, r); }); M.same.hide = false; M.keep.forEach(function (q) { q.face = -1; }); M.drift = 0;
    },
    again: function (M) { back(M); },
    kick: function (M, d) {
      if (kickIt(M)) return true; var P = F.B.P, w = SH.find(function (s) { return s.o.wall && s.st === 'stand' && P.y + P.h > s.top + 30 && s.x - P.x - 10 < 24 && s.x - P.x > -6; }); if (w && d > 0) { topple(M, w); return true; } return true;
    },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, i, s, r; S.t++; if ((B.L.falls | 0) !== (S.falls | 0) && !P.dead) back(M); if (S.litT > 0) S.litT--; var on = P.onGround && P.rideM && P.rideM.shelf && !P.dead ? P.rideM.shelf : null, from = null;
      if (on) { var dx = P.x + 5 - pivot(on, on.a), dy = P.y + P.h - on.by - on.dy, sn = Math.sin(on.a), cs = Math.cos(on.a); from = { d: on.d, u: -on.d * dx * cs - dy * sn, v: on.d * dx * sn - dy * cs, x: P.x + 5 }; if (S.on !== on.n) { S.on = on.n; if (on.o.ride && on.st === 'stand') F.say(P.x + 5, P.y - 24, on.run >= 3 && !B.easy && S.miss[on.run] < 1 ? 'RUN UP IT!' : 'HOLD ON!', '#ffe27a', 80, 18); if (on.st === 'stand' && !on.o.wall) { on.wob = 0.02; F.tone(150, 0.06, 'triangle', 0.05, 110); } } }
      /* what starts a run: the first shelf, bumped */
      RUNS.forEach(function (q, r) { var w = S.wave[r]; if (w.on || !on || on.run !== r) return; if (q.gag) { if (!w.gag && (on.i > 0 || (w.st = (w.st || 0) + 1) > 3)) { w.gag = 1; F.say(SH[q.i0].x + 44, SH[q.i0].top - 40, 'creeeak...', '#ffd0a0', 60, 12); } } else if (on.i > 0 || (w.st = (w.st || 0) + 1) > 50) { w.on = 1; } });
      RUNS.forEach(function (q, r) { var w = S.wave[r]; if (!w.gag || w.on) return; var z = SH[q.i0]; w.gt = (w.gt || 0) + 1; if (w.gt < 14) { z.d = -1; z.a = Math.sin(w.gt / 14 * 1.57) * 0.09; } else if (w.gt < 24) z.a = 0.09 + Math.sin(w.gt) * 0.006; else if (w.gt < 34) z.a = 0.09 * Math.cos((w.gt - 24) / 10 * 1.57); else { z.a = 0; z.d = 1; w.on = 1; F.soon(0); B.shake(2); F.tone(90, 0.3, 'square', 0.07, 60); } if (w.gt === 1 || w.gt === 25) F.tone(100, 0.4, 'sawtooth', 0.04, 150); });
      for (r = 0; r < RUNS.length; r++) if (RUNS[r].x1 > P.x - 700 && RUNS[r].x0 < P.x + 700) fallTick(M, r);
      /* he leans against a wall: it goes, too */
      SH.forEach(function (s) { if (s.o.wall && s.st === 'stand' && P.y + P.h > s.top + 24 && P.x + 10 > s.x - 1 && P.x < s.x + 12) { if (P.x + 10 > s.x) { P.x = s.x - 10; if (P.vx > 0) P.vx = 0; } if (B.input.right && P.onGround && ++s.push > 40) topple(M, s); } });
      SH.forEach(function (s) { if (!s.o.wall || s.st !== 'fall' || s.a >= 0.72 || P.dead) return; var c = corners(s), y = P.y + P.h - 4, u = clamp((c[1][1] - y) / Math.max(1, c[1][1] - c[2][1]), 0, 1), fx = c[1][0] + (c[2][0] - c[1][0]) * u; if (y > c[2][1] + 12 && P.x + 10 > fx && P.x < fx + 22) { P.x = fx - 10; if (P.vx > 0) P.vx = 0; } });
      SH.concat(S.right).forEach(function (s) { if (s.fix > 0 && s.fix < 90 && s.st === 'stand') { s.fix++; var u = Math.min(1, s.fix / 11); s.a = s.a0 * (1 - u) * (1 - u) - Math.sin(Math.max(0, s.fix - 9) / 4) * 0.05 * Math.max(0, 1 - s.fix / 60); if (s.a < 0) s.a = 0; } if (s.wob > 0.001 && s.st === 'stand' && !s.o.lean) { s.a = Math.abs(Math.sin(S.t / 4)) * s.wob; s.wob *= 0.93; } else if (s.st === 'stand' && s.wob && !s.o.lean) { s.wob = 0; s.a = 0; } });
      /* a hand up: onto the next one if only his toes missed it */
      if (on && on.a > 0.08) S.slid = 10; else if (S.slid > 0) S.slid--;
      if (S.thrown > 0) S.thrown--; if (!P.dead && P.vy >= 0 && !(S.thrown > 0)) { var ft = P.y + P.h, up = null; for (i = 0; i < SH.length; i++) { s = SH[i]; if (s === on || s.st === 'gone' || Math.abs(s.x - P.x) > 420) continue; var ty = topAt(s, P.x + 5 + (P.vx > 0 ? 4 : -4)); if (ty < ft - 0.5 && ty > ft - (S.slid > 0 ? 28 : on ? 13 : 10) && (up == null || ty < up.y)) up = { s: s, y: ty }; } ISLES.forEach(function (q) { if (P.x + 14 > q[0] * T && P.x + 10 < q[0] * T + 14 && ft > FLOOR && ft < FLOOR + 30 && B.input.right) up = { y: FLOOR }; }); if (up && up.s && ft - up.y > 11) { P.vy = -5.2; P.onGround = false; P.rideM = null; S.slid = 0; on = null; B.dust(P.x + 8, ft, 4, 'rgba(255,240,220,.9)'); F.tone(300, 0.08, 'triangle', 0.05, 420); } else if (up) { P.y = up.y - P.h; P.vy = 0; P.onGround = true; P.rideM = up.s ? up.s.pad : null; if (!up.s) P.x = Math.max(P.x, ISLES.find(function (q) { return P.x + 14 > q[0] * T && P.x + 10 < q[0] * T + 14; })[0] * T - 5); on = null; } }
      /* where one can stand on each of them now, and how it takes him along */
      SH.forEach(function (s) {
        var m = s.pad; if (s.st === 'gone') { m.off = true; return; } if (Math.abs(s.x - P.x) > 520) { m.off = true; return; } var cs = corners(s), l = Math.min(cs[0][0], cs[1][0], cs[2][0], cs[3][0]), q = Math.max(cs[0][0], cs[1][0], cs[2][0], cs[3][0]), x = P.x + 5; if (s.a < 0.7) { l = Math.min(cs[2][0], cs[3][0]); q = Math.max(cs[2][0], cs[3][0]); } m.off = false; m.w = q - l + (s.o.ride && s.st === 'rest' || s.d < 0 ? 16 : 0); m.nx = l;
        if (on === s && from) {
          if (s.d !== from.d) from.u = s.w - from.u;   /* it turns round its other corner now */
          var n = at(s, from.u, from.v), mx = n[0] - from.x, a = s.a / RAD;
          if (s.o.ride && s.st === 'fall' && a > 12) { var pk = at(s, s.w, s.h)[0], me = x + mx; if (s.run >= 3 && !B.easy && S.miss[s.run] < 1 && !B.input.right) { S.idle = (S.idle || 0) + 1; mx -= a > 20 ? Math.min(6, 1 + S.idle * 0.25) : 0.3; if (x + mx < l + 6 && a > 28) { m.off = true; S.thrown = 40; S.slid = 0; P.x = l - 12; P.vx = -1.5; P.vy = 0.5; P.rideM = null; P.onGround = false; F.say(P.x + 5, P.y - 16, 'whoa!', '#ffffff', 40, 14); return; } } else S.idle = 0, mx += clamp(pk - 9 * Math.min(1, a / 60) - me, -3.4, 3.4) * (a > 26 ? 1 : 0.4); }   /* he keeps on top of it */
          x += mx; x = clamp(x, l + 1, q - 1); m.x = l - mx; m.y = P.y + P.h; m.ny = topAt(s, x);
        } else { x = clamp(x, l, q); m.ny = topAt(s, x); m.x = l; m.y = m.ny; }
      });
      /* what lies about */
      S.items.forEach(function (t) { t.t++; s = t.s; if (t.last && t.st === 'sit') return; if (t.st === 'sit') { if (t.v && s.st === 'stand') { t.u += t.v * (t.r || 1) / s.w; if (t.u > 0.9) t.r = -1; if (t.u < 0.16) t.r = 1; } var p = at(s, s.w * (1 - t.u), s.h); t.x = p[0]; t.y = p[1] - (s.o.air ? s.o.air + Math.sin(S.t / (B.easy ? 30 : 23)) * (s.o.sail || 5) : 0); if (s.a > 0.5) { t.st = 'drop'; t.vx = 1; t.vy = -2; S.combo = 0; } } else if (t.st === 'fly') { var u = Math.min(1, t.t / 18); t.x = t.x0 + (t.hx - t.x0) * u; t.y = t.y0 + ((t.last ? 200 : 232) - t.y0) * u * u - Math.sin(u * 3.14) * 26; if (u >= 1) arrive(M, t); } else if (t.st === 'drop') { t.vy += 0.25; t.x += t.vx; t.y += t.vy; } });
      S.pulse = S.pulse.filter(function (q) { q.t++; if (q.t === 8 && q.z && q.z.o.lean && q.z.st === 'stand') { q.z.fix = 1; if (S.homes < 3) F.say(q.z.x + q.z.w / 2, q.z.top + 44, 'SHOVE!', '#ffe27a', 34, 13); F.tone(200, 0.16, 'square', 0.06, 420); B.dust(q.z.x + 8, q.z.top + 40, 6, 'rgba(255,236,190,.9)'); } return q.t < 40; });
      S.far.forEach(function (q) { q.t++; if (q.t === 0) F.say(q.x, q.y || 206, q.w, '#ffdca0', 90, 11); }); S.far = S.far.filter(function (q) { return q.t < 2; });
      S.bits = S.bits.filter(function (b) { b.vy += 0.2; b.x += b.vx; b.y += b.vy; b.a += b.vx * 0.06; return b.y < 330; });
      /* words on the safe ledges */
      for (i = 0; i < ISLES.length; i++) if (P.onGround && !P.rideM && P.x > ISLES[i][0] * T && P.x < ISLES[i][1] * T && i > S.isle) { S.isle = i; if (i === 2) F.soon(7, 8); if (i === 3) F.soon(13); }
      if (S.isle === 2 && on && on.run === 2 && !S.c11) { S.c11 = 1; F.soon(11); }
      SH.forEach(function (s) { if (s.o.tea && on === s && !S.tea) { S.tea = 1; F.soon(3); } });
      if (S.fin) { S.ft++; if (P.x > (KX + 2) * T && P.onGround) F.soon(12); }
      var g; if (S.all && S.fin && (g = B.gold()) && !g.got) { g.x = (KX + 1.5) * T; g.y = FLOOR - 58 + Math.sin(S.t / 20) * 3; }
    },
    cam: function (M) { var S = M.s, B = F.B, P = B.P, top = -26 * T, feet = P.y + P.h, low = SH[S.ride] && SH[S.ride].o.big && !S.fin ? 104 : 156, to = clamp((M.gy == null ? feet : M.gy) - low, top, 16); if (!P.onGround) { if (P.y < B.camY + 50) to = Math.min(to, P.y - 50); if (feet > B.camY + 190) to = Math.max(B.camY, feet - 180); } return clamp(to, top, 16); },
    hall: function (M) { var S = M.s, P = F.B.P, W = F.B.W; if (P.dead) return null; var x = P.x + 5 - W * 0.44; if (S.ride >= 0 && S.rt > 20) x += Math.min(50, (S.rt - 20) * 1.2); return Math.max(0, x); },
    back: function (M, g, ox) {
      var S = M.s, B = F.B, i, s;
      /* the claw machine at the end of the hall: a bit nearer every time. And the more is home, the warmer the light from below */
      var u = clamp(B.camX / (END * T), 0, 1), z = 0.5 + u * 0.75, cx = B.W * (0.9 - u * 0.1); if (B.camX < (END - 6) * T) { B.glowDisc(cx, B.camY + 118, 90 * z, '#ffd88a', 0.28); var fy = Math.round(B.camY + 128 + 26 * z); R(g, '#2a1c44', cx - 48 * z, fy, 96 * z, 60 * z); R(g, '#8a5c78', cx - 48 * z, fy, 96 * z, 3 * z); R(g, '#c890a0', cx - 48 * z, fy, 96 * z, 1); for (var q = 0; q < 4; q++) g.drawImage(F.item(F.INAMES[q * 3 + 2], q, true), cx - 42 * z + q * 23 * z, fy + 9 * z, 14 * z, 14 * z); var mg = g.createLinearGradient(0, fy + 4, 0, fy + 60 * z); mg.addColorStop(0, 'rgba(58,40,88,.45)'); mg.addColorStop(1, 'rgba(58,40,88,1)'); g.fillStyle = mg; g.fillRect(cx - 49 * z, fy + 3 * z, 98 * z, 58 * z); machine(M, g, cx, fy + 1, z); R(g, 'rgba(34,24,66,.42)', cx - 31 * z - 1, fy - 95 * z, 62 * z + 3, 96 * z); }
      var wm = S.homes / S.total; if (wm > 0) { var lg = g.createLinearGradient(0, B.camY + 60, 0, B.camY + 240); lg.addColorStop(0, 'rgba(255,150,90,0)'); lg.addColorStop(1, 'rgba(255,160,90,' + 0.42 * wm + ')'); g.fillStyle = lg; g.fillRect(0, B.camY + 60, B.W, 190); }
      if (F.seen((END + 43) * T, 160)) machine(M, g, (END + 48) * T - ox, FLOOR, 2);
      /* the wells of light */
      SH.forEach(function (s) { var it = s.o.home && s; if (!it) return; var z = next(s), x = Math.round((s.x + s.w + z.x) / 2 - ox); if (x < -60 || x > B.W + 60) return; var on = S.homeSet[s.n], a = on ? 0.25 : 0.62 + 0.14 * Math.sin(S.t / 9), w = 20; for (var j = 0; j < 7; j++) { g.fillStyle = 'rgba(255,214,120,' + a * (1 - j / 7) * 0.7 + ')'; var y = 226 - j * 18; g.fillRect(x - w - j * 1.4, y, (w + j * 1.4) * 2, 18); } B.glowDisc(x, 226, 40, '#ffd27a', a); for (j = 0; j < 5; j++) { var q = (S.t * 0.7 + j * 23) % 100; R(g, '#fff2b8', x - 14 + (j * 7 + hash(j, s.n)) % 28, 226 - q, 1, 2); } });
      S.right.forEach(function (s) { shelfDraw(M, g, s, ox); });
      for (i = SH.length - 1; i >= 0; i--) shelfDraw(M, g, SH[i], ox);
      SH.forEach(function (s) { if (s.o.tea && s.st !== 'gone') { var p = at(s, s.w * 0.45, s.h); if (F.seen(p[0] - 80, 160)) { F.keeper(g, p[0] - ox, p[1] + 1, -1, S.tea && B.line()); cup(g, Math.round(p[0] - ox - 34), Math.round(p[1] - 34)); } } });
      /* the one that stays */
      var kx = KX * T - ox; if (kx > -90 && kx < B.W + 20) { var wv = S.fin && S.ft > 10 && S.ft < 150 ? Math.sin(S.ft / 7) * 0.12 * Math.max(0, 1 - S.ft / 150) : 0; g.save(); g.translate(Math.round(kx + (wv > 0 ? 58 : 0)), FLOOR); if (wv) g.rotate(wv); g.drawImage(kinanPic(), wv > 0 ? -59 : -1, -93); g.restore(); if (S.fin && !S.all) F.text(g, S.homes + ' OF ' + S.total + ' HOME', kx + 28, FLOOR - 106, '#ffe27a', 11); }
    },
    mid: function (M, g, ox) {
      var S = M.s, B = F.B; S.items.forEach(function (t) { if (t.st === 'done' || t.st === 'lost' || !F.seen(t.x - 20, 40)) return; if (t.st === 'sit') { B.glowDisc(Math.round(t.x - ox), Math.round(t.y - 8), 20, 'rgba(255,240,170,.9)', 0.3 + 0.15 * Math.sin(S.t / 8)); itemDraw(g, t, t.x - ox, t.y + 1 - Math.abs(Math.sin(S.t / 10)) * 2, 1.25, t.v ? Math.round(t.u * 12) * (t.k === 'ball' ? 0.5 : 0) : 0); if (Math.abs(t.x - B.P.x - 5) < 74 && B.P.x < t.x && S.homes < 2) F.keyTag(g, t.x - ox, t.y - 36, 'HOME'); } });
      var w = SH.find(function (s) { return s.o.wall && s.st === 'stand' && s.i < 6 && Math.abs(s.x - B.P.x - 10) < 60 && !(s.o.on); }); if (w && B.P.y + 18 > w.top + 30) F.keyTag(g, w.x - ox - 6, B.P.y - 34, 'PUSH');
      /* Same rides on what's left of it */
      var m = M.same; if (m) { var y = 1e9; SH.forEach(function (s) { if (s.st === 'gone' || s.dy > 90) return; var t = topAt(s, m.x); if (t < 1e8 && t > m.f - 8) y = Math.min(y, t); }); var isle = ISLES.some(function (q) { return m.x > q[0] * T - 4 && m.x < q[1] * T + 4; }); m.hide = !isle && m.g && y > 280; if (!isle && y < 1e8 && m.g) m.f = y; }
    },
    over: function (M, g, ox) {
      var S = M.s, B = F.B; S.bits.forEach(function (b) { if (F.seen(b.x - 10, 20)) { g.save(); g.translate(Math.round(b.x - ox), Math.round(b.y)); g.rotate(Math.round(b.a * 3) / 3); g.drawImage(F.item(b.k, b.c, false), -9, -9); g.restore(); } });
      var y0 = 226 + B.camY * 0.96, k = g.createLinearGradient(0, y0 - 46, 0, y0 + 12); k.addColorStop(0, 'rgba(28,20,64,0)'); k.addColorStop(0.7, 'rgba(28,20,64,.72)'); k.addColorStop(1, 'rgba(24,18,58,.96)'); var isleY = 0; g.save(); g.beginPath(); var a = B.camX / T | 0; for (var c = a; c <= a + Math.ceil(B.W / T) + 1; c++) if (h[c] == null) g.rect(c * T - ox, y0 - 46, T, 700); g.clip(); g.fillStyle = k; g.fillRect(0, y0 - 46, B.W, 58); R(g, '#18123a', 0, y0 + 12, B.W, B.VT ? 560 : 60); town(M, g, y0 + 2); if (B.VT) for (var q = 1; q < 7; q++) town(M, g, y0 + 6 + q * 34 + q * q * 3, 1 + q * 0.22, q); g.restore();
      if (S.ride >= 0 && S.idle > 5 && S.rt > 20 && B.P.onGround) F.keyTag(g, B.P.x + 5 - ox, B.P.y - 26, 'RUN!', '▶');
      /* the holes */
      SH.forEach(function (s) { if (!s.o.home) return; var z = next(s), x = Math.round((s.x + s.w + z.x) / 2 - ox), y = 217 + Math.min(0, Math.round(B.camY * 0.9)); if (x < -50 || x > B.W + 50 || s.st === 'gone') return; var on = S.homeSet[s.n], p = Math.sin(S.t / 9) * 1.5; if (!on) B.glowDisc(x, y, 34, '#ffd27a', 0.75); F.oval(g, O, x, y, 21 + p, 7); F.oval(g, on ? '#c8a060' : '#ffe27a', x, y, 20 + p, 6); F.oval(g, on ? '#6a4c5c' : '#fff6d0', x, y, 15 + p, 4); F.oval(g, '#3a2050', x, y + 1, 12 + p, 3); if (!on) for (var j = 0; j < 4; j++) { var a = S.t / 14 + j * 1.57; R(g, '#ffffff', x + Math.cos(a) * 17, y + Math.sin(a) * 5, 2, 1); } });
      if (S.late && F.seen(LAST - 40, 80)) { var lx = LAST - ox; B.glowDisc(lx, FLOOR + 4, 34, '#ffd27a', 0.75); F.oval(g, O, lx, FLOOR + 4, 22, 6); F.oval(g, '#ffe27a', lx, FLOOR + 4, 21, 5); F.oval(g, '#3a2050', lx, FLOOR + 5, 15, 3); }
      S.items.forEach(function (t) { if (t.st === 'fly') { var u = t.t / 18; itemDraw(g, t, t.x - ox, t.y, 1.3 - u * 0.7, t.t * 0.4); } else if (t.st === 'drop' && t.y < 300) itemDraw(g, t, t.x - ox, t.y, 1.1, t.t * 0.2); });
      S.pulse.forEach(function (q) { if (!q.z) return; var u = Math.min(1, q.t / 8), x = q.x + (q.z.x + 6 - q.x) * u - ox, y = 226 + (q.z.top + 60 - 226) * u; B.glowDisc(x, y, 22, '#ffe27a', 0.9 * (1 - q.t / 40)); F.disc(g, '#fff6c0', x, y, 4 * (1 - q.t / 40)); });
    },
    look: function (M) { var S = M.s, P = F.B.P; return { on: P.rideM && P.rideM.shelf ? P.rideM.shelf.n : -1, homes: S.homes, total: S.total, ride: S.ride, meet: S.meet, fin: S.fin, wave: S.wave.map(function (w) { return Math.round(w.x); }), sh: SH.map(function (s) { var c = corners(s); if (s.d < 0) c = [0, 0, c[3], c[2]]; return [Math.round(c[2][0]), Math.round(c[3][0]), Math.round(c[2][1]), s.st, Math.round(s.a / RAD), s.o.ride ? 1 : 0, s.o.wall ? 1 : 0]; }), it: S.items.map(function (t) { return [t.k, Math.round(t.x), Math.round(t.y), t.st]; }), isles: ISLES }; }
  });
  /* after a fall: every run that he hasn't got behind him stands up again */
  function back(M) { var S = M.s, P = F.B.P, w = S.on >= 0 ? SH[S.on].run : -1; if (w >= 0 && ++S.miss[w] === 2) F.soon(9); S.falls = F.B.L.falls | 0; S.lost++; S.combo = 0; S.ride = -1; S.on = -1; S.pulse = []; S.bits = []; RUNS.forEach(function (q, r) { if (q.x1 > P.x) { for (var i = q.i0; i <= q.i1; i++) { SH[i].free = 0; SH[i].sink = 0; SH[i].hit = 0; } reset(M, r); } }); }
  function topple(M, s) { var S = M.s, P = F.B.P; tip(M, s, 'own'); s.va = 0.012; F.say(s.x, P.y - 20, 'CREEEAK', '#ffd0a0', 40, 14); F.tone(100, 0.5, 'sawtooth', 0.05, 60); F.B.SFX.thud && F.B.SFX.thud(); F.B.shake(2); F.B.dust(s.x, P.y + 8, 6, 'rgba(255,226,200,.9)'); }
  function machine(M, g, x, y, z) {
    var im = F.pic('clawfar', 60, 92, function (g) { R(g, '#c8344c', 0, 10, 60, 82); R(g, '#ff7a86', 0, 10, 2, 82); R(g, '#8a2038', 57, 10, 3, 82); R(g, '#241c48', 5, 18, 50, 46); R(g, '#3c6c9c', 5, 18, 50, 30); R(g, '#78b4d8', 5, 18, 50, 12); for (var i = 0; i < 9; i++) g.drawImage(F.item(['teddy', 'ball', 'robot', 'teddy', 'car', 'hat'][i % 6], i, true), 3 + (i * 11) % 42, 44 + (i % 3) * 5, 13, 13); R(g, '#d8dce8', 29, 18, 2, 10); R(g, '#ffffff', 24, 27, 12, 4); R(g, '#a8b0c4', 22, 31, 3, 8); R(g, '#a8b0c4', 35, 31, 3, 8); R(g, 'rgba(255,255,255,.35)', 9, 18, 3, 46); R(g, 'rgba(255,255,255,.2)', 15, 18, 6, 46); R(g, '#e8a838', 0, 64, 60, 4); R(g, '#5a1830', 34, 72, 18, 16); R(g, '#1b1220', 36, 74, 14, 12); R(g, '#ffe27a', 10, 74, 8, 8); R(g, '#e8505a', 21, 76, 5, 5); R(g, '#ffd84a', 0, 0, 60, 16); R(g, '#fff6c0', 0, 0, 60, 2); R(g, '#b87820', 0, 14, 60, 2); F.text(g, 'PLINK!', 30, 8, '#96283a', 12, false); });
    var w = 62 * z, H = 94 * z; g.drawImage(im, Math.round(x - w / 2), Math.round(y - H), Math.round(w), Math.round(H)); for (var i = 0; i < 9; i++) { var on = (Math.floor(F.B.frame / 9) + i) % 3 === 0; R(g, on ? '#ffffff' : ['#ff6f8f', '#8fe8ff', '#ffe27a'][i % 3], x - w / 2 + (w - 4 * z) * i / 8 + z, y - H - z, 2 * z, 2 * z); }
  }
  function kinanPic() { return F.pic('kinanshelf', 58, 92, function (g) { R(g, '#c88a50', 0, 0, 58, 92); R(g, '#ffe0a8', 0, 0, 58, 3); R(g, '#e8b070', 0, 0, 3, 92); R(g, '#8a5430', 55, 3, 3, 89); for (var r = 0; r < 3; r++) { R(g, '#7a4a34', 5, 18 + r * 24, 48, 20); R(g, '#5e3628', 5, 18 + r * 24, 48, 3); R(g, '#f0c088', 5, 38 + r * 24, 48, 2); } R(g, '#f4e6c0', 11, 5, 36, 11); F.text(g, 'KINAN', 29, 11, '#96283a', 10, false); }); }

  var fam = [['chenoa', 8, 11], ['shad', 11, 11], ['mom', ISLES[2][0] + 6, 11], ['dad', ISLES[2][0] + 8, 11], ['annie', ISLES[3][0] + 6, 11], ['shad', ISLES[4][0] + 6, 11], ['chenoa', ISLES[4][0] + 8, 11], ['mom', END + 37, 11], ['dad', END + 41.5, 11], ['annie', END + 43, 11]];
  KinanLevels.register({
    id: 'lab-w19-8', world: 0, name: 'SHELVES', theme: 500, up: 26, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'SHELVES', cols: W, heights: h, solid: [],
      s2checkpoints: ISLES.slice(1).map(function (q) { return [q[0] + 4, 11]; }),
      candles: C, tiles: {}, goldenCandle: { col: W - 3, row: -20 },
      moon: {
        cues: CUES, len: COLS, hue: 'night', far: [0, 0], same: null, fam: fam, keeper: [[END + 29, 11]],
        signs: [[15, 11, 'PLEASE DON\'T|LEAN ON IT']], props: [['umbrella', 2, 11, 1, 'big'], ['teddy', 18, 11, 0, 2]],
        hints: RUNS.map(function (q) { return [Math.floor(q.x0 / T) - 6, Math.ceil(q.x1 / T), 9]; })
      },
      talk: talk,
      goal: { col: END + 39, row: 11 }
    }]
  });
})();
