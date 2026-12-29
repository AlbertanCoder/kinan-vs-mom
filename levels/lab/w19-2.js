/* ============================================================================
   WORLD 19, THE LOST AND FOUND, LEVEL 2: MITTEN DRIFT
   A mitten holds on to nothing but its other half (same colour, same pattern). Two of them holding hands are a step.
     A  red to red                       the first pair
     B  red below, blue above            the lowest one on his head goes first. DOWN on the ground: the lowest one goes on top
     C  the washing line                 halves on the move: pair one, ride it, and pair the next before the line ends
     D  the sock                         he wears the other half, and hides as long as he's looked at. Turn round, and whirl back
     D2 two of them, face to face        whichever way he looks, the other one comes out
     E  the nest                         quiet. Half a scarf for Same. The smallest mitten belongs in here (the golden candle)
     F  the drift wakes up               one pair, and they carry him. There are holes in it: whoever is missing comes flying by, and every new
                                         pair lifts them all, over the needles and up to the high candles. Without new ones they get tired and sink
     G  a slipper                        big, with a black belt sewn on it as a bow
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, W = 420, CUES = 340, h = [], c, O = F.O, R = F.R, HU = F.HUES, C = [];
  var AY = [0, 1, 2, 3];
  F.AIR.wool = { sky: ['#2f3a78', '#6a62ae', '#b48cc8', '#f2b8c6', '#fff0e2'], far: ['#5a5a9c', '#7f74b0', '#a88cba'], wood: ['#3a2440', '#5c3654', '#8a5470', '#b87890', '#dca0ac', '#f6ccc8', '#fff4ea'], mist: '255,238,236' };
  for (c = 0; c < W; c++) h.push(c < 81 ? 192 : null);
  var row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); }, arc = function (a, r, n, s, u) { for (var i = 0; i < n; i++) C.push([Math.round(a + i * s), r - Math.round(Math.sin(i / (n - 1) * 3.14) * u)]); };
  row(8, 14, 10); C.push([28, 9], [28, 7], [29, 5]); row(32, 37, 5); row(43, 51, 10); C.push([57, 9], [57, 7], [57, 4], [57, 2], [58, 0]); row(61, 66, 0); row(72, 78, 3);
  arc(85, 2, 5, 3, 1); arc(101, 1, 3, 3, 1); C.push([109, -1], [111, -2]); C.push([113, -1], [115, -2]); row(120, 128, -2); C.push([132, -3], [132, -5], [133, -7]); row(136, 139, -7, 1); C.push([142, -3], [142, -5], [145, -5], [147, -5], [147, -8]); row(152, 158, -9); row(176, 181, -9, 1);
  var END = 300, EROW = -12;

  C = C.filter(function (q, i) { return C.findIndex(function (z) { return z[0] === q[0] && z[1] === q[1]; }) === i; });
  var talk = F.AT(CUES, [
    ['KINAN', 'In Saskatoon I asked who loses this many mittens.', 1.5],      /* 0 */
    ['FINDERS KEEPER', 'Everybody, son. Generally one.', 2],
    ['MOM', 'Look first, sweetheart, then kick. They go home in pairs.', 2.6],
    ['SOCK', 'Mine.', 1.1],
    ['KINAN', 'I only need it for a second.', 1.5],
    ['SOCK', 'That\'s what the last guy said.', 1.7],                        /* 5 */
    ['SOCK', 'He gave it back, though. He said thank you. Well. He beeped.', 3],
    ['KINAN', 'Somebody slept here.', 1.8],
    ['MOM', 'For a long time.', 1.8],
    ['KINAN', 'They were right NEXT to each other!', 1.8],
    ['KINAN', 'That\'s SABUMNIM\'S!', 1.6],                                    /* 10 */
    ['CHENOA', 'He only comes out when you look away!', 2],
    ['SHAD', 'Wrong color, bud? Kick it anyway. Then the next one\'s up.', 2.4],
    ['OTHER SOCK', 'Also mine.', 1.2]
  ]);

  /* ---- MITTENS ---- */
  function mit(c, tiny) {   /* lying, fingers to the right; its upper edge is flat enough to stand on */
    return F.pic('m2' + c + (tiny ? 't' : ''), tiny ? 12 : 19, tiny ? 9 : 13, function (g) {
      var q = tiny ? HU[5] : HU[c]; if (tiny) { R(g, '#fff4ea', 0, 2, 4, 7); R(g, '#d8c4b4', 1, 2, 1, 7); F.oval(g, q[0], 7, 5, 4, 3); R(g, q[1], 4, 2, 5, 1); F.disc(g, q[0], 6, 1, 1.4); return; }
      R(g, q[0], 5, 1, 11, 11); R(g, q[0], 15, 2, 3, 9); R(g, q[0], 18, 4, 1, 5); R(g, q[1], 6, 1, 9, 2); R(g, q[2], 6, 10, 10, 2); R(g, q[2], 16, 9, 2, 2);
      R(g, q[2], 8, 7, 6, 4); R(g, q[0], 8, 7, 5, 3); R(g, q[1], 8, 7, 4, 1);   /* the thumb */
      if (c === 0) { R(g, '#fff4ea', 7, 3, 1, 3); R(g, '#fff4ea', 10, 3, 1, 3); R(g, '#fff4ea', 13, 3, 1, 3); } else if (c === 1) { R(g, '#fff4ea', 8, 4, 2, 2); R(g, '#fff4ea', 13, 4, 2, 2); } else if (c === 2) for (var i = 0; i < 9; i++) R(g, '#fff4ea', 6 + i, 3 + [0, 1, 2, 1][i % 4], 1, 1); else { R(g, '#fff4ea', 9, 5, 5, 1); R(g, '#fff4ea', 11, 3, 1, 4); R(g, '#fff4ea', 10, 4, 3, 2); }
      R(g, '#fff4ea', 0, 0, 5, 13); R(g, '#d8c4b4', 1, 1, 1, 12); R(g, '#d8c4b4', 3, 1, 1, 12); R(g, '#ffffff', 0, 0, 5, 1);
    });
  }
  function one(g, c, x, y, d, a, tiny) { var im = mit(c, tiny); g.save(); g.translate(Math.round(x), Math.round(y)); if (d < 0) g.scale(-1, 1); if (a) g.rotate(a); g.drawImage(im, -Math.round(im.width / 2), -Math.round(im.height / 2)); g.restore(); }
  /* one of the heap: paler, so that nobody takes it for one that counts */
  function pale(c) { return F.pic('m2p' + c, 19, 13, function (g) { var im = mit(c), z = F.canvas(19, 13), q = z[1]; q.drawImage(im, -1, -1); q.globalCompositeOperation = 'source-atop'; q.globalAlpha = 0.66; q.fillStyle = '#b79ac4'; q.fillRect(0, 0, 19, 13); g.drawImage(z[0], 0, 0); }, true); }
  function loose(g, c, x, y, d, a) { var im = pale(c); g.save(); g.translate(Math.round(x), Math.round(y)); if (d < 0) g.scale(-1, 1); if (a) g.rotate(a); g.drawImage(im, -9, -6); g.restore(); }
  /* two of them, holding hands. sq: just landed on */
  function pair(g, c, x, y, sq, flap) { var s = sq > 0 ? 1 : 0, f = flap || 0; one(g, c, x - 9, y + s, 1, f); one(g, c, x + 9, y + s, -1, f); R(g, O, x - 2, y - 2 + s, 4, 5); R(g, HU[c][1], x - 1, y - 1 + s, 2, 3); }
  F.kind('mitten', { w: 20, h: 9, stick: false, spring: 0.9, fly: function (t) { F.KINDS.mitten.stick = false; }, draw: function (g, t, x, y) { if (t.mate) pair(g, t.c, x, y, t.sq); else one(g, t.c, x, y, t.vx < 0 && t.st === 'fly' ? -1 : 1, 0); } });
  var love = function (x, y) { for (var i = 0; i < 6; i++) F.B.part(x - 10 + i * 4, y - 6, { vx: (i - 2.5) * 0.35, vy: -0.9 - (i % 3) * 0.3, g: 0.01, life: 34, size: 2, color: i % 2 ? '#ff9ac0' : '#fff4ea' }); };
  var chime = function (n, v) { [659, 784, 988, 1319].slice(0, n).forEach(function (f, i) { F.tone(f, 0.18 + i * 0.05, 'triangle', v || 0.06); }); };

  /* a lone half: {x, y, c, d: which way its open hand points, fix: where its string hangs} */
  function half(M, o) {
    var S = M.s; S.halves.push(o); o.t = 0; o.no = 0;
    o.box = { x: 0, y: 0, w: 26, h: 24, kinds: ['mitten'], carry: o, off: false,
      test: function (t) { var ok = !o.on && t.c === o.c; F.KINDS.mitten.stick = ok; S.aim = o; S.aimOk = ok; S.aimT = M.t; return ok; },
      hit: function (t) {
        if (o.shut && o.shut()) { F.tone(160, 0.1, 'square', 0.05); F.say(o.x, o.y - 18, 'TOK!', '#ffd27a', 26, 12); return 'stop'; }
        if (t.c !== o.c) { o.no = 26; F.tone(196, 0.14, 'square', 0.05, 150); if (!t.by) { F.say(o.x, o.y - 20, 'NOT MINE!', '#ffd0d8', 40, 12); S.wrong++; } return 'stop'; }
        F.KINDS.mitten.stick = true; o.on = t; t.mate = o; t.w = 38; o.t = 0; love(o.x + o.d * 9, o.y); chime(t.by ? 2 : 4); S.pairs++; if (!t.by && o.age == null) F.say(o.x + o.d * 9, o.y - 22, ['♥', 'PAIR!', '♥ ♥'][S.pairs % 3], '#ff9ac0', 34); if (o.got) o.got(t);
        return { x: o.x + o.d * 9, y: o.y };
      } };
    M.targets.push(o.box); return o;
  }
  function halfDraw(M, g, ox, o) {
    if (!F.seen(o.x - 30, 60) || o.hide && o.hide()) return; var x = o.x - ox, y = o.y, S = M.s, B = F.B, lit = S.aim === o && S.aimT > M.t - 3 && M.held.length;
    if (o.on) return;
    var wob = o.no > 0 ? Math.sin(o.no * 1.4) * 3 : 0, a = Math.sin(B.frame / 16 + o.x) * 0.12;
    g.globalAlpha = 0.22 + 0.1 * Math.sin(B.frame / 9); one(g, o.c, x + o.d * 18, y, -o.d, 0); g.globalAlpha = 1;   /* the place that's free */
    if (lit) B.glowDisc(x + o.d * 6, y, 24, S.aimOk ? '#fff6c0' : '#ff7a8a', 0.6);
    one(g, o.c, x + wob, y, o.d, a * o.d);
  }

  /* ---- THE WASHING LINE: pegs go round between two wheels ---- */
  var LINES = [{ x0: 77, x1: 103, y0: 5, y1: 5, step: 6.5, v: 1.15, cs: [1, 0] }, { x0: 105, x1: 120, y0: 5, y1: 0.8, step: 6, v: 1.1, cs: [2, 1, 0] }];
  function lineTick(M, L) {
    var S = M.s, v = L.v * (F.B.easy ? 0.8 : 1), a = L.x0 * T, b = L.x1 * T, n = b - a, P = F.B.P;
    /* the last peg before the wheel waits for him a while */
    var last = L === LINES[0] && P.onGround && !P.dead && L.hs.find(function (o) { return o.on && P.rideM === o.on.pad && o.s > n - 18; }); L.wait = last ? (L.wait || 0) + 1 : 0; if (last && L.wait < (F.B.easy ? 700 : 420)) { if (L.wait === 1) { F.tone(900, 0.2, 'square', 0.03, 300); F.say(b, L.y1 * T - 50, 'SQUEAK!', '#fff4ea', 40, 12); } v = 0; }
    if (L === LINES[1] && L.hs.some(function (o) { return o.on && !o.on.by && P.rideM !== o.on.pad && o.s < 7 * T; }) && P.x < L.x0 * T) v *= 0.3;   /* the pair he has just made on the next line comes along slowly */
    L.now = v; L.u = (L.u || 0) + v;
    L.hs.forEach(function (o, i) {
      var s = (L.u + i * L.step * T) % L.len, k = s / n; if (o.s != null && s < o.s) { o.c = L.cs[(i + (o.n = (o.n || 0) + 1)) % L.cs.length]; }
      o.s = s; o.x = a + s; o.y = (L.y0 + (L.y1 - L.y0) * k) * T - 8; o.out = s > n; if (s > n - 8 && o.on) { var t = o.on; F.back(M, t); F.say(o.x, o.y - 14, 'plop', '#fff4ea', 24, 11); }
      o.box.off = o.out || !!o.on || s < 6;
    });
  }

  /* ---- THE SOCK: he hides as long as Kinan looks at him ---- */
  function sock(M, o) {
    var S = M.s; o.u = 0; o.see = 0; o.away = 0; o.t = 0; S.socks.push(o);
    o.half = half(M, { x: o.x + o.d * 25, y: o.y, c: o.c, d: o.d, sock: o, shut: function () { return o.u < 0.5; }, hide: function () { return o.u < 0.3; }, got: function (t) { if (!t.by) { o.gave = 1; if (!S.gave) { S.gave = 1; F.soon(6); } } } });
    return o;
  }
  function sockTick(M, o) {
    var P = F.B.P, dx = o.x - P.x - 5, near = Math.abs(dx) < 15 * T && Math.abs(o.y - P.y - 9) < 9 * T, look = near && (P.face || 1) * dx > 0 && !P.dead, slow = F.B.easy ? 44 : 27; o.t++;
    if (o.half.on) { o.u = Math.min(1, o.u + 0.1); o.see = 0; return; }
    if (look) { o.see++; o.away = 0; if (o.see === 3 && o.u > 0.5) { F.say(o.x - o.d * 4, o.y - 34, '!', '#ffe27a', 22, 16); F.tone(1400, 0.06, 'square', 0.03); } } else { o.away++; o.see = 0; }
    var to = look && o.see > slow ? 0 : near && !look && o.away > 26 ? 1 : look && o.see <= slow ? o.u : near ? o.u : 0;
    if (to < o.u && o.u > 0.95) { F.tone(300, 0.12, 'square', 0.03, 180); }
    if (to > o.u && o.u < 0.05) { F.tone(420, 0.12, 'triangle', 0.03, 640); }
    o.u += F.clamp(to - o.u, -0.16, 0.09);
  }
  function sockDraw(M, g, ox, o) {
    if (!F.seen(o.x - 50, 100)) return; var x = Math.round(o.x - ox), y = o.y, u = o.u, B = F.B, up = Math.round((1 - u) * 30), d = o.d, on = !!o.half.on;
    /* his drawer in the wall */
    R(g, O, x - 14, y - 26, 28, 36); R(g, '#241430', x - 13, y - 25, 26, 34);
    g.save(); g.beginPath(); g.rect(x - 13, y - 44, 26, 45); g.clip();
    var im = F.pic('sock2' + o.look, 22, 40, function (q) { var a = ['#b8b0cc', '#c8b48c'][o.look], b = ['#e0daf0', '#ecdcb8'][o.look], e = ['#8078a0', '#907848'][o.look]; R(q, a, 3, 4, 16, 36); R(q, a, 5, 1, 12, 4); R(q, b, 3, 5, 4, 35); R(q, e, 16, 6, 3, 34); R(q, '#fff4ea', 5, 0, 12, 5); R(q, '#fff4ea', 3, 2, 16, 4); for (var i = 0; i < 3; i++) R(q, ['#d8504a', '#3f78c8'][o.look], 3, 28 + i * 5, 16, 2); });
    var bob = on ? Math.round(Math.sin(B.frame / 7)) : Math.round(Math.sin(B.frame / 20)), top = y - 38 + up + bob; g.drawImage(im, x - 12, top); var look = u > 0.8 && o.see > 0 ? 1 : 0;
    F.disc(g, '#ffffff', x - 4 + d * 2, top + 13, 3.4); F.disc(g, '#ffffff', x + 4 + d * 2, top + 13, 3.4); R(g, O, x - 5 + d * 3, top + 12 - look, 2, 3); R(g, O, x + 3 + d * 3, top + 12 - look, 2, 3); if (look) { R(g, O, x - 8 + d * 2, top + 7, 5, 1); R(g, O, x + 4 + d * 2, top + 7, 5, 1); }
    if (on) { R(g, O, x - 3 + d * 2, top + 19, 6, 1); R(g, O, x - 4 + d * 2, top + 18, 1, 1); R(g, O, x + 3 + d * 2, top + 18, 1, 1); } else F.disc(g, O, x + d * 2, top + 20, look ? 2 : 1.2);
    g.restore();
    if (u > 0.3) { F.line(g, O, x + d * 6, y - 8, x + d * 17, y + 1, 4); F.line(g, ['#b8b0cc', '#c8b48c'][o.look], x + d * 6, y - 7, x + d * 17, y + 2, 2); }
    if (u < 0.6) { R(g, O, x - 14, y - 3, 28, 13); R(g, '#d6a06a', x - 13, y - 2, 26, 11); R(g, '#f4c890', x - 13, y - 2, 26, 1); R(g, '#e8b050', x - 3, y + 3, 6, 2); } else { R(g, O, x - 14, y + 4, 28, 7); R(g, '#d6a06a', x - 13, y + 5, 26, 5); R(g, '#f4c890', x - 13, y + 5, 26, 1); }
    if (u < 0.1 && B.frame % 150 < 90) { F.disc(g, '#ffffff', x - 4, y - 8, 2.4); F.disc(g, '#ffffff', x + 4, y - 8, 2.4); R(g, O, x - 5 + (dir(o) > 0 ? 1 : 0), y - 8, 1, 2); R(g, O, x + 3 + (dir(o) > 0 ? 1 : 0), y - 8, 1, 2); }
  }
  var dir = function (o) { return F.B.P.x > o.x ? 1 : -1; };

  /* ---- THE DRIFT: heaps of single mittens. They fly up when he runs through ---- */
  var HEAPS = [[5, 24, 12, 46], [41, 52, 12, 18], [69, 74, 5, 12], [119, 126, 0, 14], [150, 156, -7, 16], [172, 178, -7, 30]];
  function heapTick(M) {
    var P = F.B.P, S = M.s, fast = Math.abs(P.vx) > 1.2 || !P.onGround; S.bits.forEach(function (b) {
      if (Math.abs(b.x - P.x) > 300) return; if (b.gone) return;
      if (!P.dead && fast && Math.abs(b.x - P.x - 5) < 12 && Math.abs(b.y - P.y - 14) < 14 && b.vy === 0) { b.vx = P.vx * (0.4 + F.hash(b.i, M.t) % 7 / 10); b.vy = (b.h ? -0.7 : -1.6) - F.hash(b.i, 3) % 20 / (b.h ? 26 : 10); b.va = (F.hash(b.i, 9) % 9 - 4) / 22; if (M.t - (S.fl || 0) > 7) { S.fl = M.t; F.tone(900 + F.hash(M.t, 1) % 400, 0.05, 'triangle', 0.015, 600); } }
      if (b.vy !== 0) { b.vy += b.vy > 0 ? 0.03 : 0.09; b.vy = Math.min(b.vy, 0.9); b.vx *= 0.96; b.x += b.vx + Math.sin(M.t / 12 + b.i) * 0.3; b.y += b.vy; b.a += b.va; if (b.y >= b.y0 && b.vy > 0) { b.y = b.y0; b.vy = 0; b.a = (F.hash(b.i, M.t) % 7 - 3) / 6; if (b.x < b.lo || b.x > b.hi) b.x = b.x0; } }
    });
  }

  /* ---- THE FLOCK ---- */
  var SL = 38, FX0 = 187 * T, FX1 = (END - 7.4) * T, FY = -112;
  var pathY = function (x) { var u = F.clamp((x - FX0) / (FX1 - FX0), 0, 1); return FY - 26 * Math.sin(Math.min(1, u * 4) * 1.57) + Math.sin(u * 13) * 26 * Math.min(1, u * 5) * Math.min(1, (1 - u) * 6) + (EROW * T - FY + 26) * Math.pow(F.clamp((u - 0.8) / 0.2, 0, 1), 1); };
  /* the needles: the golden ones knit, up and down, always as high as the flock is; over the silver ones it can fly. Two stand close together (one long jump) */
  var NEED = [0.29, 0.385, 0.47, 0.502, 0.6].map(function (u) { return FX0 + (FX1 - FX0) * u; }), KNIT = [0, 1, 0, 0, 1];
  function nTop(M, i) { var K = M.s.K, d = NEED[i] - K.x; return pathY(NEED[i]) - 22 + (KNIT[i] ? (K.lw || 0) - (0.5 + 0.5 * Math.cos(d / 17)) * (F.B.easy ? 8 : 22) : 0); }
  function flockInit(M) {
    var K = M.s.K = { st: 'wait', x: FX0, y: FY, v: 0, t: 0, slots: [], lone: [], up: [], got: 0, hi: 0, lw: 0 };
    for (var i = -4; i <= 4; i++) (function (i) { var q = { i: i, c: (i + 8) % 4, on: 0, gap: 0, a: 0, x: 0, y: -900 };
      q.m = { kind: 'pad', ride: 'moon', own: true, x: 0, y: -999, x0: 0, y0: 0, w: SL, h: 6, dx: 0, dy: 0, off: true, f: function (m) { m.off = !q.on || q.gap > 0 || K.st === 'wait' || K.st === 'wake'; m.x = K.x + i * SL - SL / 2; m.y = q.y; } };
      M.tw.movers.push(q.m); K.slots.push(q); })(i);
    K.first = half(M, { x: 183 * T + 13, y: FY - 9, c: 2, d: -1, hide: function () { return K.st !== 'wait'; }, got: function (t) { if (t.by) return; K.st = 'wake'; K.t = 0; } });
    return K;
  }
  function flockReset(M) { var K = M.s.K; if (K.st === 'done') return; K.st = 'wait'; K.x = FX0; K.v = 0; K.t = 0; K.got = 0; K.lone.forEach(function (o) { o.box.off = true; o.dead = 1; }); K.lone = []; K.up = []; K.plan = null; K.in = 0; K.hi = K.lw = 0; K.slots.forEach(function (q) { q.on = 0; q.gap = 0; }); K.first.box.off = false; if (K.first.on) F.back(M, K.first.on); K.first.on = null; M.s.bits.forEach(function (b) { b.gone = 0; }); if (M.same) M.same.stay = 0; }
  function lone(M, o) { var K = M.s.K; half(M, o); o.age = 0; K.lone.push(o); return o; }
  function flockTick(M) {
    var S = M.s, K = S.K, B = F.B, P = B.P, i; K.t++;
    if (K.st === 'wake') {
      if (K.t === 1) { B.shake(2); F.soon(9); }
      if (K.t < 100 && K.t % 5 === 0) { F.tone(500 + K.t * 8, 0.12, 'triangle', 0.05, 700 + K.t * 9); }
      S.bits.forEach(function (b) { if (b.h !== 5 || b.gone) return; if (K.t > 10 + b.i % 60) { b.gone = K.t; } });
      if (K.t > 40 && K.t % 8 === 0) { var n = (K.t - 48) / 8, q = K.slots[4 + [0, -1, 2, -3, 4][n]]; if (n >= 0 && n < 5) { q.on = 1; q.pop = 14; q.born = K.t; chime(3, 0.05); } }
      if (K.t === 96) { K.st = 'ready'; K.t = 0; F.back(M, K.first.on || {}); F.say(K.x, FY - 44, 'HOP ON!', '#ffe27a', 90); }
    }
    if (K.st === 'wait' && !K.first.on && P.x > 168 * T && P.x < 174 * T && M.held.length) K.first.c = M.held[Math.min(1, M.held.length - 1)].c;
    K.first.box.off = K.st !== 'wait' || !!K.first.on;
    var riding = P.rideM && K.slots.some(function (q) { return q.m === P.rideM; }) && P.onGround; if (riding) K.last = M.t;
    if (K.st === 'ready' && riding && K.t > 20) { K.st = 'fly'; K.t = 0; B.confetti(); B.SFX.power && B.SFX.power(); if (M.same) { M.same.stay = 1; } }
    if (K.st === 'fly') {
      K.v = Math.min(B.easy ? 1.45 : 1.8, K.v + 0.03); K.x += K.v; if (!riding && !P.dead && P.y < K.y + 40 && Math.abs(P.x - K.x) < 220) P.x += K.v * 0.96;
      var u = (K.x - FX0) / (FX1 - FX0);
      if (!K.plan) K.plan = [[0.03, 1], [0.1, -2], [0.17, 3], [0.215, -4], [0.24, 0, 40, 1], [0.32, 0, 26, 0], [0.39, 0, 60, 2], [0.45, 0, 34, 3], [0.52, 0, 70, 1], [0.58, 0, 28, 0], [0.63, 0, 56, 2], [0.69, 0, 34, 3], [0.74, 0, 64, 1]];
      while (K.plan.length && u > K.plan[0][0]) { var p = K.plan.shift(); if (p[1]) { if (!K.slots[p[1] + 4].on) lone(M, { x: K.x + p[1] * SL + (p[1] > 0 ? 220 : -200), y: K.y - 70, c: M.held.length ? M.held[(K.plan.length + 1) % M.held.length].c : 0, d: p[1] > 0 ? -1 : 1, slot: p[1] }); } else lone(M, { x: K.x + 290, y: K.y - p[2], c: p[3], d: -1, dy: p[2] }); }
      if (K.x >= FX1) { K.x = FX1; K.v = 0; K.st = 'land'; K.t = 0; K.slots.forEach(function (q) { if (!q.on) { q.on = 1; q.pop = 14; } }); chime(3); }
      if (M.same) { M.same.x = K.x - SL; M.same.f = K.slots[3].y + 1; M.same.face = 1; M.same.g = 1; }
    }
    if (K.st === 'land') { if (P.x > (END + 1) * T && P.onGround) { K.st = 'done'; K.t = 0; if (M.same) { M.same.stay = 0; M.same.q = []; M.same.x = P.x - 20; M.same.f = P.y + 18; } } if (M.same && M.same.stay) { M.same.x = K.x - SL; M.same.f = K.slots[3].y + 1; } }
    /* they get tired and sink, and every new pair lifts them */
    if (K.st === 'fly') { var uu = (K.x - FX0) / (FX1 - FX0); if (uu > 0.9) K.hi *= 0.95; else if (K.t > 160) K.hi = Math.max(B.easy ? -4 : -16, K.hi - (B.easy ? 0.04 : 0.066)); K.lw += (-K.hi - K.lw) * 0.05; if (K.hi < -10 && M.t % 26 === 0) { var z0 = K.slots[(M.t / 26 | 0) % 9]; if (z0.on) B.part(z0.x + 12, z0.y - 2, { vx: 0.5, vy: -1.2, g: 0.08, life: 26, size: 2, color: '#bfe8ff' }); } } else if (K.st === 'land') K.lw *= 0.9; else if (K.st !== 'done') K.lw = K.hi = 0;
    if (K.st !== 'done') K.y = pathY(K.x) + K.lw;
    K.slots.forEach(function (q) { q.x = K.x + q.i * SL; if (q.pop > 0) q.pop--; var w = K.st === 'fly' ? Math.sin(M.t / 26 + q.i * 0.8) * 7 * Math.min(1, K.t / 200) : 0; q.y = pathY(K.st === 'fly' ? q.x : K.x) + (K.lw || 0) + w + (P.rideM === q.m && P.onGround ? 2 : 0); if (q.gap > 0) q.gap--; if (K.st === 'fly' && NEED.some(function (n, i) { return Math.abs(n - q.x) < 14 && nTop(M, i) < q.y + 2; })) q.gap = 2; });
    /* the needles: over them, please */
    if (K.st === 'fly') NEED.forEach(function (n, i) { if (KNIT[i] && Math.abs(n - K.x) < 210 && M.t % 27 === 0) F.tone(1500 + (M.t / 27 % 2) * 300, 0.04, 'square', 0.02); if (!K.pas) K.pas = {}; if (!K.pas[i] && n < P.x - 8) { K.pas[i] = 1; if (nTop(M, i) > K.y + 4 && P.onGround) { F.say(P.x, P.y - 20, 'OVER IT!', '#a4e8ac', 34, 14); B.addCandle(1); } } if (!P.dead && Math.abs(P.x + 5 - n) < 9 && P.y + 18 > nTop(M, i) - 2 && M.t - (S.ouch || 0) > 40) { S.ouch = M.t; P.vy = -7.6; P.vx = 0; P.onGround = false; P.rideM = null; P.springy = true; P.cuttable = false; F.say(n, P.y - 16, 'BOINK!', '#ffd27a', 30); B.SFX.thud && B.SFX.thud(); B.shake(2); K.bend = n; K.bt = 30; } });
    if (K.bt > 0) K.bt--;
    /* he fell: a pair comes from below and brings him back up */
    if (K.st === 'fly' && !P.dead && P.y > K.y + 74 && !K.save) { K.save = { t: 0, x: P.x, y: P.y }; F.say(P.x, P.y - 20, 'GOT YOU!', '#ff9ac0', 50); chime(2); S.saved = (S.saved || 0) + 1; K.hi = Math.max(-16, K.hi - 18); }
    if (K.save) { var V = K.save, tx = K.x - 5, ty = K.slots[4].y - 44, z; V.t++; z = Math.min(1, V.t / 34); P.x = V.x + (tx - V.x) * z; P.y = V.y + (ty - V.y) * z + Math.sin(z * 3.14) * 20; P.vy = 0; P.vx = 0; P.onGround = false; if (z >= 1) { K.save = null; P.vy = -2; } }
    /* lone halves on the way to their places */
    K.lone.forEach(function (o) {
      o.age++; if (o.slot && o.age > (B.easy ? 520 : 380) && !o.on) { o.off2 = (o.off2 || 0) + 1; o.box.off = true; o.x += o.d * -3 + K.v; o.y -= 1.6; if (o.off2 === 1) F.say(o.x, o.y - 16, 'AWW...', '#ffd0d8', 40, 12); if (o.off2 > 70) o.dead = 1; } else if (o.slot) { var tx = K.x + o.slot * SL + (o.slot > 0 ? -9 : 9), q = K.slots[o.slot + 4]; o.x += (tx - o.x) * 0.07 + K.v * 0.93; o.y = q.y + 6 - (o.on ? 0 : Math.sin(M.t / 9) * 2);
        if (o.on) { var t = o.on; o.on = null; t.mate = null; q.on = 1; q.c = o.c; q.pop = 14; K.got++; K.in = (K.in || 0) + 1; K.hi = Math.min(64, K.hi + 17); F.say(o.x, o.y - 26, 'UP!', '#ffe27a', 34, 16); F.back(M, t); B.addCandle(1); o.dead = 1; if (K.in === 4) { F.say(K.x, K.y - 60, 'EVERYBODY\'S IN!', '#ffe27a', 60); B.confetti(); } }
      } else { o.x -= 0.9 - 0; o.y = K.y - o.dy + Math.sin(M.t / 14 + o.dy) * 4; if (o.on) { var t2 = o.on; o.on = null; t2.mate = null; F.back(M, t2); K.up.push({ x: o.x, y: o.y, c: o.c, n: K.up.length }); B.addCandle(2); K.got++; o.dead = 1; K.hi = Math.min(64, K.hi + 17); F.say(K.x + 20, K.y - 52, 'UP!', '#ffe27a', 34, 16); F.tone(440 + K.up.length * 90, 0.25, 'triangle', 0.08, 880 + K.up.length * 90); } if (o.x < K.x - 300) o.dead = 1; }
      if (K.st !== 'fly') o.dead = 1; if (o.dead) o.box.off = true;
    });
    if (K.lone.some(function (o) { return o.dead; })) { K.lone.forEach(function (o) { if (o.dead) { M.targets.splice(M.targets.indexOf(o.box), 1); S.halves.splice(S.halves.indexOf(o), 1); } }); K.lone = K.lone.filter(function (o) { return !o.dead; }); }
    K.up.forEach(function (q) { var a = q.n * 0.785 + M.t / 60, rx = 74, ry = 16; if (!q.free) { q.x += (K.x + Math.cos(a) * rx - q.x) * 0.06 + K.v * 0.94; q.y += (K.y - 78 + Math.sin(a) * ry - q.y) * 0.06; } });
  }
  function flap(q, M) { return Math.sin(M.t / 5 + q.i * 1.3) * 0.22; }
  function flockDraw(M, g, ox) {
    var S = M.s, K = S.K, B = F.B, i; if (B.camX + B.W < 170 * T) return;
    /* the needles, each stuck in a ball of wool */
    NEED.forEach(function (n, k) { if (!F.seen(n - 60, 120)) return; var x = n - ox, y = nTop(M, k), b = K.bend === n && K.bt > 0 ? Math.sin(K.bt) * K.bt / 6 : 0, q = HU[[5, 6, 4, 1, 7][k]]; var fy = pathY(n) + 84; F.line(g, O, x + b, y, x, fy, 7); F.line(g, KNIT[k] ? '#e8b050' : '#c8d0e0', x + b + 1, y, x + 1, fy, 5); F.line(g, KNIT[k] ? '#ffe9a0' : '#ffffff', x + b + 1, y, x + 1, fy, 1); if (KNIT[k] && F.B.frame % 2) R(g, 'rgba(255,255,255,.5)', x - 4, y - 14, 3, 4); F.disc(g, O, x + 3 + b, y - 3, 7); F.disc(g, '#e8505a', x + 3 + b, y - 3, 6); F.disc(g, '#ff9a8a', x + 1 + b, y - 5, 2);
      ball(g, x + 3, pathY(n) + 106, 40, q); });
    if (K.st === 'wait' || K.st === 'wake') return;
    drawFlock(M, g, ox);
  }
  function drawFlock(M, g, ox) {
    var K = M.s.K, S = M.s, B = F.B; if (K.save) pair(g, 3, B.P.x + 5 - ox, B.P.y + 24, 0, Math.sin(M.t / 2) * 0.3);
    K.slots.forEach(function (q) { if (!q.on) return; var x = q.x - ox, y = q.y + 6, f = K.st === 'fly' ? flap(q, M) : 0; if (K.st === 'done') { var t = Math.max(0, K.t - 30 - (q.i + 4) * 12); x += Math.sin(t / 20 + q.i) * 10; y -= t * t * 0.02; if (y < B.camY - 80) return; f = Math.sin(M.t / 4 + q.i) * 0.3; } if (q.gap > 0) { one(g, q.c, x - 14, y + 4, 1, -0.4); one(g, q.c, x + 14, y + 4, -1, -0.4); } else pair(g, q.c, x, y - (q.pop > 0 ? Math.round(q.pop / 3) : 0), P2(q), f); });
    K.up.forEach(function (q) { var y = q.y; if (K.st === 'done') y -= Math.pow(Math.max(0, K.t - 60 - q.n * 8), 2) * 0.03; pair(g, q.c, q.x - ox, y, 0, Math.sin(M.t / 4 + q.n) * 0.3); });
  }
  var P2 = function (q) { return F.B.P.rideM === q.m && F.B.P.onGround ? 1 : 0; };

  /* ---- WOOL ---- */
  function ball(g, x, y, r, q) { var im = F.pic('wool' + r + q[0], r * 2 + 2, r * 2 + 2, function (g) { F.disc(g, q[2], r + 1, r + 1, r); F.disc(g, q[0], r, r, r - 2); g.save(); g.beginPath(); g.arc(r, r, r - 2, 0, 7); g.clip(); g.lineWidth = 2; for (var i = 0; i < 9; i++) { g.strokeStyle = i % 3 ? q[2] : q[1]; g.beginPath(); g.ellipse(r + (i - 4) * r * 0.16, r, r * 0.9, r * 0.45, i % 2 ? 0.8 : -0.7, 0, 7); g.stroke(); } g.restore(); F.disc(g, q[1], r * 0.62, r * 0.55, r * 0.16); }); g.drawImage(im, Math.round(x - im.width / 2), Math.round(y - im.height / 2)); }
  /* the ground: folded sweaters, one on top of the other */
  var YARN = [['#c25a78', '#e88aa0', '#8e3a5c'], ['#e8dccc', '#fff8ee', '#b8a496'], ['#6a74b8', '#94a0dc', '#474e8c'], ['#d89a78', '#f4c4a0', '#a06a54'], ['#8a6cae', '#b498d4', '#5e4682']];
  var knit = function (k, dark) { return F.pic('knit' + k + '.' + dark, 16, 16, function (g) { var y = YARN[k], D = function (c) { return F.mix(c, '#3a2450', [0, 0.18, 0.4, 0.6][dark]); }; R(g, D(y[0]), 0, 0, 16, 16); for (var r = 0; r < 4; r++) for (var i = 0; i < 4; i++) { var X = i * 4, Y = r * 4; R(g, D(y[2]), X, Y, 1, 1); R(g, D(y[2]), X + 3, Y, 1, 1); R(g, D(y[1]), X + 1, Y + 1, 1, 2); R(g, D(y[1]), X + 2, Y + 1, 1, 2); R(g, D(y[2]), X + 1, Y + 3, 2, 1); } }, true); };
  var full = function (x, y) { var t = F.B.tileAt(x, y); return t === 1 || t === 2 || t === 7; };
  function wool(tx, ty, sx, sy) {
    var g = F.B.ctx, d = 0, l, r, u, k, dark; while (d < 9 && full(tx, ty - d - 1)) d++; l = !full(tx - 1, ty); r = !full(tx + 1, ty); u = ty < 14 && !full(tx, ty + 1);
    k = F.hash(Math.floor((ty + 40) / 2), Math.floor(tx / 14)) % 5; if (d < 1) k = 1; dark = F.clamp(Math.floor((d + 1) / 3), 0, 3); g.drawImage(knit(k, dark), sx, sy);
    var fold = ((ty + 40) % 2) === 0; if (d && fold) { R(g, 'rgba(40,16,56,.45)', sx, sy, 16, 2); R(g, 'rgba(255,255,255,.16)', sx, sy + 2, 16, 1); }
    if (d === 0) { R(g, '#fff8ee', sx, sy, 16, 7); for (var i = 0; i < 16; i += 3) R(g, '#dccabc', sx + i, sy + 1, 1, 6); R(g, '#ffffff', sx, sy, 16, 1); R(g, '#8e5a78', sx, sy + 7, 16, 1); R(g, 'rgba(60,24,64,.35)', sx, sy + 8, 16, 2); }
    if (l) { R(g, 'rgba(255,255,255,.35)', sx, sy + (d ? 0 : 1), 2, 16); R(g, O, sx - 1, sy, 1, 16); } if (r) { R(g, 'rgba(40,16,56,.4)', sx + 13, sy + (d ? 0 : 1), 3, 16); R(g, O, sx + 16, sy, 1, 16); } if (u) { R(g, 'rgba(40,16,56,.5)', sx, sy + 12, 16, 4); R(g, O, sx, sy + 16, 16, 1); }
  }

  F.level('19-2', {
    tile: function (M, t, tx, ty, sx, sy) { if (t !== 1 && t !== 2 && t !== 7) return false; wool(tx, ty, sx, sy); return true; },
    below: function (M, y, hh) { var B = F.B, g = B.ctx, A = F.air(), ox = Math.round(B.camX), k = g.createLinearGradient(0, y, 0, y + Math.max(120, hh)), n = B.ROWS - 1; k.addColorStop(0, A.sky[3] + '00'); k.addColorStop(Math.min(0.9, 90 / Math.max(120, hh)), A.sky[3]); k.addColorStop(1, A.sky[1]); g.fillStyle = k; g.fillRect(0, y, B.W, hh); for (var c = Math.floor(ox / T); c <= Math.floor((ox + B.W) / T); c++) if (full(F.clamp(c, 0, B.L.w - 1), n)) for (var r = 0; r * T < hh; r++) { g.drawImage(knit(F.hash(Math.floor((n + 1 + r + 40) / 2), Math.floor(c / 14)) % 5, 3), c * T - ox, y + r * T); if ((n + 1 + r + 40) % 2 === 0) R(g, 'rgba(40,16,56,.45)', c * T - ox, y + r * T, 16, 2); } return true; },
    init: function (M) {
      var S = M.s = { halves: [], socks: [], bits: [], wrong: 0, pairs: 0 };
      M.piles.forEach(function (p) { p.home = p.c; });
      half(M, { x: 30 * T - 11, y: 183, c: 0, d: -1, fix: 1 });
      half(M, { x: 59 * T - 11, y: 183, c: 0, d: -1, fix: 1 }); half(M, { x: 59 * T - 11, y: 108, c: 1, d: -1, fix: 1 });
      LINES.forEach(function (L) { L.u = 0; L.hs = []; var n = Math.ceil((L.x1 - L.x0) / L.step) + 1; L.len = n * L.step * T; for (var i = 0; i < n; i++) L.hs.push(half(M, { x: 0, y: 0, c: L.cs[i % L.cs.length], d: -1, line: L })); });
      sock(M, { x: 134 * T + 14, y: -9, d: -1, c: 3, look: 0 }); sock(M, { x: 141 * T - 14, y: -17, d: 1, c: 1, look: 1 }); sock(M, { x: 149 * T + 14, y: -40, d: -1, c: 0, look: 0 });
      HEAPS.forEach(function (H, k) { for (var i = 0; i < H[3]; i++) { var q = F.hash(i * 7 + k, 31 + k), x = (H[0] + (H[1] - H[0]) * ((i + 0.5) / H[3])) * T + q % 11, y0 = H[2] * T - 5 - (q >> 3) % (k ? 2 : 3) * 4; if (!k && x > 12.4 * T && x < 18.6 * T) x += x < 15.5 * T ? -8.5 * T : 6 * T; S.bits.push({ x: x, x0: x, y: y0, y0: y0, lo: H[0] * T, hi: (H[1] + 1) * T, vx: 0, vy: 0, va: 0, a: (q % 7 - 3) / 6, d: q & 1 ? 1 : -1, c: (q >> 5) % 4, i: i, h: k }); } });
      M.fam.forEach(function (f) { if (f.who === 'mom' && f.x < 200 * T) f.nest = 1; });
      flockInit(M); S.tinyAt = [97 * T, 1 * T]; S.tiny2 = [112.6 * T, -22]; M.softAim = 1; M.drift = 0;
      M.quiet = function (v) { var A = F.B.AudioSys; if (!A.music || !A.ctx) return; var g = A.music.gain, t = A.ctx.currentTime; if (S.vol == null) S.vol = g.value || 0.26; g.cancelScheduledValues(t); g.linearRampToValueAtTime(S.vol * v, t + 0.8); };
    },
    aim: function (M) { F.KINDS.mitten.stick = false; },
    took: function (M, t) { F.say(F.B.P.x + 5, F.B.P.y - 26, ['RED!', 'BLUE!', 'GREEN!', 'YELLOW!'][t.c], HU[t.c][1], 34); },
    kick: function (M) {
      var S = M.s, P = F.B.P; if (S.tiny && !S.gold && Math.abs(P.x + 5 - 166 * T) < 30 && P.y < -100) { S.gold = 1; S.gt = 0; S.tiny = 0; love(166 * T, -124); chime(4); F.say(166 * T, -150, '♥', '#ff9ac0', 60, 18); return true; }
      return false;
    },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, g;
      S.halves.forEach(function (o) { if (o.on && o.on.st !== 'stuck') { o.on.mate = null; o.on = null; } o.box.x = o.x - 13 + o.d * 4; o.box.y = o.y - 12; if (!o.line && !o.age && o !== S.K.first) o.box.off = !!o.on; if (o.no > 0) o.no--; });
      M.things.forEach(function (t) { if (t.st !== 'stuck') t.mate = null; });
      LINES.forEach(function (L) { lineTick(M, L); }); S.socks.forEach(function (o) { sockTick(M, o); }); heapTick(M); flockTick(M);
      /* a jump off something that moves goes along with it */
      if (P.onGround) { var rd = P.rideM && P.rideM.thing, hf = rd && rd.mate; S.cv = hf && hf.line ? hf.line.now || 0 : 0; } else if (S.cv && !P.dead && !B.solid(Math.floor((P.x + 12) / T), Math.floor((P.y + 9) / T))) P.x += S.cv * 0.9;
      var dn = !!B.input.down; if (dn && !S.dn && P.onGround && !P.dead && M.held.length > 1 && !B.L.cleared) { M.held.push(M.held.shift()); M.held[M.held.length - 1].t = 0; M.sway = 4 * (P.face || 1); S.turns = (S.turns || 0) + 1; S.tw = 0; var cc = M.held[0].c; F.tone(620, 0.07, 'triangle', 0.07, 820); M.words = M.words.filter(function (w) { return !/^(RED|BLUE|GREEN|YELLOW)!$/.test(w.w); }); F.say(P.x + 24, P.y - 4, ['RED!', 'BLUE!', 'GREEN!', 'YELLOW!'][cc], HU[cc][1], 22, 12); B.haptic(6); } S.dn = dn;
      if (P.onGround && M.held.length > 1 && S.aimT > M.t - 3 && !S.aimOk && !S.aim.sock) S.tw = 50; else if (S.tw > 0) S.tw--;
      if (!S.a && M.t > 16) { S.a = 1; F.soon(0, 1); }
      /* he goes by with his shop, and keeps beside him until he's had his say */
      M.keep.forEach(function (k) { var talk = B.line(), mine = talk === 'Everybody, son. Generally one.'; if (mine) S.fk = 1; var to = !S.fk || mine ? Math.max(k.x, Math.min(P.x + 74, 22 * T)) : k.x + 0.4, v = F.clamp(to - k.x, 0.12, 2.4); k.x += v; S.kw = (S.kw || 0) + v; k.face = -1; k.talk = { talk: mine, walk: v > 0.3 ? S.kw : null };
        S.bits.forEach(function (b) { if (b.h === 0 && b.vy === 0 && Math.abs(b.x - k.x) < 56) { b.x += b.x < k.x ? -2 : 2; b.lo = 2 * T; b.hi = 29 * T; } }); });
      if (S.wrong === 2 && !S.b) { S.b = 1; F.soon(12); }
      if (!S.c1 && P.x > 122 * T && P.y < 30) { S.c1 = 1; F.soon(3, 4, 5); }
      if (P.x > 121 * T && P.x < 134 * T && P.y < 0 && !S.gave) { S.wt = (S.wt || 0) + 1; if (S.wt === 700) F.soon(11); }
      if (!S.d1 && P.x > 141.5 * T && P.x < 149 * T && P.onGround && P.y > -40 && P.y < 0) { S.d1 = 1; F.soon(13); }
      /* the tiny one, high over the washing line */
      if (!S.tiny && !S.gold && P.x > 104 * T && S.tinyAt !== S.tiny2 && P.x < 116 * T) S.tinyAt = S.tiny2;   /* missed: there's another one further on */
      if (S.tinyAt === S.tiny2 && P.x < 96 * T) S.tinyAt = [97 * T, T];
      if (!S.tiny && !S.gold && !P.dead && Math.abs(P.x + 5 - S.tinyAt[0]) < 14 && Math.abs(P.y + 6 - S.tinyAt[1]) < 18) { S.tiny = 1; chime(3); F.say(P.x + 5, P.y - 30, 'A TINY ONE!', HU[5][1], 60); love(S.tinyAt[0], S.tinyAt[1]); }
      /* the nest: quiet */
      var inN = P.x > 160 * T && P.x < 172 * T && P.y < -100 && P.y > -190; S.dim = F.clamp((S.dim || 0) + (inN ? 0.03 : -0.03), 0, 1); if (inN !== !!S.inN) { S.inN = inN; M.quiet(inN ? 0.15 : 1); }
      if (inN || S.nt) { S.nt = (S.nt || 0) + 1; if (S.nt === 4) F.soon(7, 8); var m = M.fam.find(function (q) { return q.nest; }); if (S.nt > 10 && S.nt < 70 && m) m.x += (166 * T + 42 - m.x) * 0.08; if (S.nt === 26) { S.sc = 1; S.st = 0; chime(2, 0.04); } }
      if (S.sc === 2 && P.x > 173 * T && P.x < 200 * T && M.t % 50 === 0) { var mm = M.fam.find(function (q) { return q.nest; }); mm.vy = 1; mm.face = -1; }   /* Mom straightens it a bit, before she goes on */
      if (S.sc === 1 && M.same) { S.st++; if (S.st > 50) { S.sc = 2; M.same.scarf = true; M.same.heart = 60; M.same.sq = 10; chime(4); F.say(M.same.x + M.same.shx, M.same.f - 34, 'SAME.', '#8fe8ff', 60); } }
      if (S.gold && (g = B.gold()) && !g.got) { S.gt++; if (S.gt < 76) { g.x = 166 * T - 6; g.y = -130 - Math.min(26, S.gt * 0.5); } else { g.x += (P.x - 1 - g.x) * 0.09; g.y += (P.y + 2 - g.y) * 0.09; } S.gp = [g.x + 6, g.y + 6]; }
      if (!S.e && P.x > (END + 3) * T) { S.e = 1; F.soon(10); }
      if (B.L.cleared) { S.end = (S.end || 0) + 1; if (S.end < 270) B.L.clearT = Math.min(B.L.clearT, 60); if (!S.heart) { S.heart = []; for (var i = 0; i < 16; i++) { var a = i / 16 * 6.283 + 0.196, hx = 16 * Math.pow(Math.sin(a), 3), hy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)); S.heart.push({ x: P.x - 330 - i * 26, y: P.y - 20 - (i % 4) * 22, tx: P.x + 5 + hx * 5.2, ty: P.y - 98 + hy * 2.7, c: i % 4, i: i }); } }
        S.heart.forEach(function (q) { var t = S.end - q.i * 4; if (t < 0) return; if (S.end < 250) { q.x += (q.tx - q.x) * 0.06; q.y += (q.ty - q.y) * 0.06 + Math.sin(t / 8) * 0.6; } else { q.y -= (S.end - 250) * 0.09; q.x += Math.sin(S.end / 9 + q.i); } }); if (S.end === 150) { chime(4, 0.09); B.confetti(true); } if (S.end > 100 && S.end % 8 === 0) love(P.x - 70 + F.hash(S.end, 2) % 150, P.y - 50 - F.hash(S.end, 3) % 90); }
      if (P.x > 80 * T && P.x < 118 * T && P.y > 150 && P.y < 240 && P.vy > 0) P.y = 246; else if (P.x > 183 * T && P.y > -112 + 130 && P.y < 240 && P.vy > 0 && S.K.st !== 'fly') P.y = 246;
    },
    again: function (M) { flockReset(M); M.things.forEach(function (q) { if (q.st === 'stuck' && !q.by) F.back(M, q); }); },
    sky: function (M, g) { var B = F.B, W = B.W + 80, i; for (i = 0; i < 9; i++) { var p = 0.05 + (i % 3) * 0.03, x = ((F.hash(i, 31) % W - B.camX * p - B.frame * (0.05 + (i % 3) * 0.03)) % W + W) % W - 40, y = 8 + F.hash(i, 57) % 40 + Math.sin(B.frame / 70 + i * 2) * 5; g.save(); g.globalAlpha = 0.34; g.translate(Math.round(x), Math.round(y)); g.rotate(Math.round(Math.sin(B.frame / 90 + i) * 5) / 8); g.drawImage(F.item(F.INAMES[(F.hash(i, 5) % (F.INAMES.length - 1)) + 1], i, false), -9, -9); g.restore(); } },
    back: function (M, g, ox) {
      var S = M.s, B = F.B, i, k, x, y, cy = B.camY;
      /* hills of wool, and between them a washing line with everything on it */
      for (k = Math.floor((ox * 0.3 - 80) / 150); k * 150 - ox * 0.3 < B.W + 80; k++) { var v = F.hash(k, 77), r = 44 + v % 26; g.globalAlpha = 0.55; ball(g, k * 150 - ox * 0.3 + v % 50, 226 - r * 0.5 + Math.round(cy * 0.72), [44, 52, 62][v % 3], [['#b490c4', '#cfaedb', '#9478ae'], ['#d49ab8', '#e8b8cc', '#b47e9e'], ['#8f8cc4', '#aeaadb', '#7674ac']][v % 3]); g.globalAlpha = 1; }
      for (k = Math.floor((ox * 0.42 - 220) / 210); k * 210 - ox * 0.42 < B.W + 20; k++) { var X = Math.round(k * 210 - ox * 0.42), Y = 52 + F.hash(k, 5) % 26 + Math.round(cy * 0.55); R(g, '#8a6aa4', X, Y - 6, 3, 260); g.strokeStyle = '#8a6aa4'; g.lineWidth = 1; g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + 105, Y + 34, X + 210, Y + F.hash(k + 1, 5) % 26 - F.hash(k, 5) % 26); g.stroke(); for (i = 0; i < 4; i++) { var a = 0.16 + i * 0.22, yy = Y + 2 * a * (1 - a) * 34; wash(g, X + 210 * a, yy, F.hash(k, i) % 3, Math.sin(B.frame / 40 + k + i) * 0.06); } }
      /* the wheels and the lines */
      LINES.forEach(function (L) { var a = L.x0 * T - ox, b = L.x1 * T - ox, ya = L.y0 * T - 34, yb = L.y1 * T - 34; if (b < -40 || a > B.W + 40) return; R(g, O, a - 3, ya, 6, 400); R(g, '#a8705c', a - 2, ya, 4, 400); R(g, O, b - 3, yb, 6, 400); R(g, '#a8705c', b - 2, yb, 4, 400); F.line(g, '#fff4ea', a, ya + 7, b, yb + 7, 1); F.line(g, '#d8c4dc', a, ya - 8, b, yb - 8, 1); [[a, ya], [b, yb]].forEach(function (q) { F.disc(g, O, q[0], q[1], 9); F.disc(g, '#e8b050', q[0], q[1], 8); F.disc(g, '#a8702c', q[0], q[1], 5); var w = B.frame / 14; F.line(g, '#ffe9a0', q[0] - Math.cos(w) * 7, q[1] - Math.sin(w) * 7, q[0] + Math.cos(w) * 7, q[1] + Math.sin(w) * 7, 1); }); });
      /* the nest, behind a shelf */
      if (F.seen(158 * T, 16 * T)) nest(M, g, ox);
      /* the slipper */
      if (F.seen((END + 2) * T, 140)) { var im = F.pic('slip2', 128, 60, function (g) { F.oval(g, '#7a4a3a', 64, 49, 63, 10); F.oval(g, '#c88a5a', 64, 45, 62, 11); F.oval(g, '#e8b078', 60, 42, 58, 9); F.oval(g, '#8a5038', 30, 40, 27, 8); F.oval(g, '#fff4ea', 29, 38, 24, 6); F.oval(g, '#e0ccb8', 32, 40, 20, 4); F.poly(g, '#c88a5a', [[46, 48], [52, 22], [70, 10], [98, 14], [122, 36], [124, 48]]); F.poly(g, '#e8b078', [[54, 24], [70, 11], [92, 14], [74, 20], [58, 36]]); F.poly(g, '#a06848', [[100, 48], [112, 30], [122, 36], [124, 48]]);
        R(g, '#17151f', 49, 28, 70, 10); R(g, '#454056', 49, 28, 70, 2); F.poly(g, '#17151f', [[84, 32], [60, 8], [56, 34]]); F.poly(g, '#17151f', [[84, 32], [110, 6], [114, 34]]); F.poly(g, '#454056', [[80, 29], [62, 13], [60, 22]]); F.poly(g, '#454056', [[88, 29], [107, 11], [109, 19]]); R(g, '#17151f', 78, 25, 13, 14); R(g, '#454056', 78, 25, 13, 2); F.poly(g, '#17151f', [[78, 38], [84, 38], [80, 56], [72, 56]]); F.poly(g, '#17151f', [[86, 38], [92, 38], [100, 53], [92, 55]]); F.poly(g, '#e8b838', [[74, 51], [81, 51], [80, 53], [73, 53]]); F.poly(g, '#e8b838', [[90, 50], [98, 48], [99, 50], [91, 52]]); }); g.drawImage(im, (END + 2) * T - ox, EROW * T - 60); }
      flockDraw(M, g, ox);
    },
    mid: function (M, g, ox) {
      var S = M.s, B = F.B, K = S.K; S.bits.forEach(function (b) {
        if (!F.seen(b.x - 10, 20) && !b.gone) return; if (b.gone) { var t = K.t + (K.st === 'wake' ? 0 : 96) - b.gone; if (K.st !== 'wake' || t > 60) return; var u = Math.min(1, t / 46), tx = K.x + (b.i % 5 - 2) * SL + (b.d > 0 ? -9 : 9), ty = FY + 6, x = b.x + (tx - b.x) * u * u + Math.sin(u * 3.14) * b.d * 40, y = b.y + (ty - b.y) * u - Math.sin(u * 3.14) * (50 + b.i % 40); if (u < 1) one(g, b.c, x - ox, y, b.d, (1 - u) * 5 * b.d); return; }
        loose(g, b.c, b.x - ox, b.y, b.d, b.a); });
      S.halves.forEach(function (o) {
        if (o.line) { if (o.out) return; var x = o.x - ox; if (F.seen(o.x - 20, 40)) { R(g, '#fff4ea', x - o.d * 7, o.y - 19, 1, 14); R(g, O, x - o.d * 7 - 2, o.y - 22, 5, 7); R(g, '#f0c890', x - o.d * 7 - 1, o.y - 21, 3, 5); } }
        if (o.fix) { var X = o.x - ox; if (F.seen(o.x - 20, 40)) { R(g, O, X + 6, o.y - 13, 8, 5); R(g, '#e8b050', X + 7, o.y - 12, 6, 3); R(g, '#fff4ea', X + 8, o.y - 9, 1, 5); } }
        if (o.sock) return; halfDraw(M, g, ox, o); });
      S.socks.forEach(function (o) { sockDraw(M, g, ox, o); halfDraw(M, g, ox, o.half); });
      if (S.K.st === 'wake') drawFlock(M, g, ox);
      if (!S.tiny && !S.gold && F.seen(S.tinyAt[0] - 10, 20)) { var tx = S.tinyAt[0] - ox, ty = S.tinyAt[1]; B.glowDisc(tx, ty, 18, '#ffb0cc', 0.4 + 0.2 * Math.sin(B.frame / 10)); one(g, 0, tx, ty, 1, Math.sin(B.frame / 12) * 0.3, true); R(g, '#fff4ea', tx - 4, ty - 14, 1, 10); }
    },
    over: function (M, g, ox) {
      var S = M.s, B = F.B, P = B.P; if (S.tiny && !P.dead) { var n = M.held.length; one(g, 0, P.x + 5 + M.sway * (n + 1) * 0.55 - ox, P.y - 8 - n * 8, 1, 0, true); }
      if (S.sc === 1 && M.same) { var u = S.st / 50, a = 166 * T, x = a + (M.same.x + M.same.shx - a) * u, y = -122 + (M.same.f - 8 + 122) * u - Math.sin(u * 3.14) * 26; R(g, O, x - ox - 13, y - 3, 26, 6); R(g, '#3f78c8', x - ox - 12, y - 2, 24, 4); R(g, '#78a8ec', x - ox - 12, y - 2, 24, 1); }
      if (S.heart) S.heart.forEach(function (q) { pair(g, q.c, q.x - ox, q.y, 0, Math.sin(M.t / 4 + q.i) * 0.28); });
      if (S.tw > 0 && (S.turns || 0) < 6 && !P.dead) F.keyTag(g, P.x + 5 - ox, P.y - 30 - M.held.length * 8, 'SWAP', 'DOWN');
      if (P.onGround && M.held.length > 1 && !B.L.cleared) { var bt = document.getElementById('slamBtn'); if (bt && bt.hidden) bt.hidden = false; }
      if (S.dim > 0) { var X = 166 * T - ox, k = g.createRadialGradient(X, -124, 50, X, -124, 240); k.addColorStop(0, 'rgba(48,20,60,0)'); k.addColorStop(1, 'rgba(48,20,60,' + 0.7 * S.dim + ')'); g.fillStyle = k; g.fillRect(-4, B.camY - B.VT - 4, B.W + 8, B.H + B.VT * 2 + 400); }
      if (S.tiny && Math.abs(P.x + 5 - 166 * T) < 34 && P.y < -100) F.keyTag(g, 166 * T - ox, -166, 'PUT IT IN');
      if (S.gold && S.gt > 10 && B.gold() && !B.gold().got) B.glowDisc(S.gp[0] - ox, S.gp[1], 24, '#ffd84a', 0.6);
      if (P.x < 60 * T) front(g, ox);
    },
    look: function (M) { var S = M.s, K = S.K; return { hv: S.halves.map(function (o) { return [Math.round(o.x), Math.round(o.y), o.c, o.on ? 1 : 0, o.box.off ? 1 : 0, o.line ? 1 : o.sock ? 2 : o.age ? 3 : 0]; }), sk: S.socks.map(function (o) { return +o.u.toFixed(2); }), K: [K.st, Math.round(K.x), Math.round(K.y), K.got, S.saved | 0], need: NEED, top: NEED.map(function (n, i) { return Math.round(nTop(M, i)); }), hi: Math.round(K.hi), sl: K.slots.map(function (q) { return q.on ? 1 : 0; }).join(''), tiny: S.tiny | 0, gold: S.gold | 0, scarf: S.sc | 0 }; }
  });
  function front() {}
  function wash(g, x, y, k, a) { var im = F.pic('wash' + k, 26, 26, function (g) { var c = ['#c79ac8', '#e0a8bc', '#a8a0d4'][k], l = F.mix(c, '#ffffff', 0.25), d = F.mix(c, '#4a2a5a', 0.25); if (k === 0) { R(g, c, 6, 0, 14, 22); F.poly(g, c, [[6, 0], [0, 12], [4, 14], [8, 7]]); F.poly(g, c, [[20, 0], [26, 12], [22, 14], [18, 7]]); R(g, l, 6, 0, 4, 22); R(g, d, 6, 19, 14, 3); R(g, d, 10, 0, 6, 2); } else if (k === 1) { R(g, c, 8, 0, 8, 16); F.poly(g, c, [[8, 13], [16, 13], [23, 19], [23, 24], [10, 24]]); R(g, l, 8, 0, 3, 14); R(g, d, 8, 3, 8, 2); } else { R(g, c, 2, 0, 5, 24); R(g, c, 2, 0, 20, 9); R(g, l, 2, 0, 20, 2); R(g, c, 16, 0, 5, 20); R(g, d, 2, 22, 5, 2); R(g, d, 16, 18, 5, 2); } }, true); g.save(); g.translate(Math.round(x), Math.round(y)); g.rotate(a); g.drawImage(im, -13, 0); g.restore(); }
  function nest(M, g, ox) {
    var S = M.s, B = F.B, x = 160 * T - ox, y = -112, i; R(g, O, x - 6, y - 76, 13 * T, 76); R(g, '#4a2c4c', x - 5, y - 75, 13 * T - 2, 75); R(g, '#5e3a5c', x - 5, y - 75, 13 * T - 2, 3); for (i = 0; i < 5; i++) R(g, '#3e2442', x + 8 + i * 42, y - 72, 2, 72); R(g, '#7a4e6c', x - 5, y - 40, 60, 3); R(g, '#7a4e6c', x + 140, y - 44, 61, 3); ['book', 'hat', 'cup', 'ball', 'boot'].forEach(function (n, i) { g.drawImage(F.item(n, i + 2), x + [2, 20, 150, 170, 184][i], y - [58, 58, 62, 62, 62][i]); });
    var im = F.pic('nest2', 78, 34, function (g) { F.oval(g, '#6a3e5c', 39, 23, 37, 10); var blob = function (i, n, rx, ry, cy) { var a = i / n * 6.283, X = Math.round(39 + Math.cos(a) * rx), Y = Math.round(cy + Math.sin(a) * ry), q = HU[[0, 1, 2, 3, 5, 4][(i * 5 + n) % 6]], w = 7 + i % 2, m = function (c) { return F.mix(c, '#5a3450', Math.sin(a) < -0.2 ? 0.4 : 0.12); }; F.oval(g, '#3a2040', X, Y, w + 1, 6); F.oval(g, m(q[0]), X, Y, w, 5); F.oval(g, m(q[1]), X - 1, Y - 2, w - 3, 2); if (i % 3 === 0) { R(g, '#fff4ea', X + w - 5, Y - 3, 4, 7); R(g, '#d8c4b4', X + w - 4, Y - 2, 1, 6); } else R(g, m('#fff4ea'), X - 2, Y, 3, 1); }; var i; for (i = 9; i < 16; i++) blob(i, 16, 28, 8, 17); F.oval(g, '#432344', 39, 17, 23, 6); F.oval(g, '#5e3656', 39, 18, 19, 4); for (i = 0; i < 9; i++) blob(i, 16, 29, 8, 20); });
    g.drawImage(im, 166 * T - ox - 40, y - 34); if (!S.sc) { R(g, '#3f78c8', 166 * T - ox + 6, y - 20, 18, 4); R(g, '#78a8ec', 166 * T - ox + 6, y - 20, 18, 1); R(g, '#3f78c8', 166 * T - ox + 21, y - 19, 4, 9); }
    if (!S.gold) { one(g, 0, 166 * T - ox - 9, y - 19, 1, -0.5 + Math.sin(B.frame / 20) * 0.1, true); } else { one(g, 0, 166 * T - ox - 6, y - 20, 1, 0, true); one(g, 0, 166 * T - ox + 5, y - 20, -1, 0, true); }
    B.glowDisc(166 * T - ox, y - 20, 46, '#ffd9a0', 0.25 + 0.05 * Math.sin(B.frame / 30));
  }
  /* what lies low he gets from anywhere; the arcs high up only if the flock has been lifted */
  for (c = 191; c < END - 9; c += 5) { var PX = c * T, NN = NEED.find(function (n) { return Math.abs(n - PX) < 40; }); if (!NN) C.push([c, Math.round((pathY(PX) - 34) / T)]); }
  NEED.forEach(function (n, i) { if (i === 2) return; var q = Math.round(n / T) - (i === 3 ? 1 : 0), y = Math.round((pathY(n) - (KNIT[i] ? 82 : 66)) / T); C.push([q - 1, y + 1], [q, y], [q + 1, y + 1]); });
  [0.335, 0.43, 0.55, 0.66, 0.74, 0.82].forEach(function (u, k) { var x = FX0 + (FX1 - FX0) * u, q = Math.round(x / T), y = Math.round((pathY(x) - 122 - (k % 2) * 8) / T); C.push([q - 3, y + 1], [q - 1, y], [q + 1, y], [q + 3, y + 1]); });

  KinanLevels.register({
    id: 'lab-w19-2', world: 0, name: 'MITTEN DRIFT', theme: 500, up: 34, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'MITTEN DRIFT', cols: W, heights: h,
      solid: [[30, 7, 38, 11], [59, 2, 67, 14], [68, 5, 80, 14], [119, 0, 133, 14], [134, -5, 140, 14], [141, 0, 148, 14], [149, -7, 182, 14], [END, EROW, END + 26, EROW + 5]],
      /* the second one in this list is where he can send a message up (index.html): at the nest */
      s2checkpoints: [[41, 11], [151, -8], [71, 4], [121, -1], [175, -8]],
      candles: C, tiles: {}, goldenCandle: { col: 336, row: 5 },
      moon: {
        cues: CUES, len: 326, cap: 4, far: [0.08, 0.16], hue: 'wool', leave: 15,
        piles: [[21, 11, 'mitten', 1, 0], [45, 11, 'mitten', 1, 1], [75, 4, 'mitten', 1, 2], [125, -1, 'mitten', 1, 3]],
        fam: [['dad', 52, 11], ['mom', 169, -8], ['shad', 36, 6], ['chenoa', 122.6, -1], ['annie', 70, 4], ['mom', END + 24, EROW - 1], ['dad', END + 16, EROW - 1], ['shad', END + 18, EROW - 1], ['chenoa', END + 20, EROW - 1], ['annie', END + 22, EROW - 1]],
        keeper: [[15, 11]], signs: [[2, 11, 'MITTENS|(LEFT)']], props: [],
        hints: [[80, 118, 2]]
      },
      talk: talk,
      goal: { col: END + 12, row: EROW - 1 }
    }]
  });
})();
