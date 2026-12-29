/* ============================================================================
   WORLD 19, THE LOST AND FOUND, LEVEL 1: SO THAT'S WHERE IT WENT
   Kick it and it sticks (space/moon-n.js).
     A  one cushion, one step              flat, from the ground
     B  higher than a step                 in the air it goes up at a slant: jump, kick, land on it. Shad does it first
     C  two posts in a wide hole           it flies level with his feet, so the second one starts from up there
     D  the returns desk takes everything  and now there's nothing left to kick but the pipe. It knocks back
     E  up beside the pipe                 as many knocks, so many cushions
     F  the road that isn't there          every BONK, and Glitchy lets one big lost thing fall in front of him
     G  the same, running                  and now the things do what they do: a car drives, an umbrella goes up
     G2 a wardrobe, and a bear             too high to jump: so his own cushions, too. And from up there onto the bear
     H  good night                         he knocks it, the pipe says it back
   The golden candle: knock good night (three quick ones and a slow one), twice.
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, W = 420, CUES = 334, h = [], c, O = F.O, R = F.R;
  for (c = 0; c < W; c++) h.push(c < 66 || c >= 89 && c < 134 ? 192 : null);
  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); }, arc = function (a, r, n, s, u) { for (var i = 0; i < n; i++) C.push([Math.round(a + i * s), r - Math.round(Math.sin(i / (n - 1) * 3.14) * u)]); };

  /* ---- THE ROAD THAT ISN'T THERE: [middle, surface row, kind, more]. A thing falls onto its place when he knocks ---- */
  var ROADS = [
    { from: 152, end: 197, list: [[157, -11, 'book'], [163, -11, 'cup'], [169, -12, 'remote'], [178.5, -12, 'piano', { joke: 1, firm: 1 }], [189.5, -11, 'teddy', { v: 10 }]] },
    { from: 207, end: 242, list: [[212, -15, 'book'], [218, -15, 'car', { to: 235 }], [240.5, -15, 'umbrella', { up: 8 }]] },
    { from: 249, end: 268, list: [[255.5, -30, 'wardrobe'], [263, -27, 'teddy', { v: 11 }]] },
    { from: 900, end: 901, list: [[57.5, 1.44, 'teddy', { v: 9.6, keep: 1 }]] }   /* a bear that has been lying up there since the start */
  ];
  var LAST = 269, LROW = -33;   /* the last shelf */
  /* the pipe as it goes on from the top of the climb */
  var PIPE = [[150, -200], [152, -200], [152, -212], [192, -212], [192, -278], [238, -278], [238, -404], [251, -404], [251, -516], [266, -516], [266, -564], [297, -564]].map(function (q) { return [q[0] * T, q[1]]; });
  var KEYS = [262, 294, 330, 349, 392, 440, 494, 523, 587, 659, 698, 784, 880, 988, 1047, 1175];
  var LONG = 0; for (c = 1; c < PIPE.length; c++) LONG += Math.abs(PIPE[c][0] - PIPE[c - 1][0]) + Math.abs(PIPE[c][1] - PIPE[c - 1][1]);
  var onPipe = function (s) { for (var i = 1; i < PIPE.length; i++) { var a = PIPE[i - 1], b = PIPE[i], n = Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); if (s <= n) return [a[0] + (b[0] - a[0]) * s / n, a[1] + (b[1] - a[1]) * s / n, a[1] === b[1] ? 0 : 1]; s -= n; } return null; };
  var pipeY = function (x) { for (var i = 1; i < PIPE.length; i++) if (PIPE[i][1] === PIPE[i - 1][1] && x >= PIPE[i - 1][0] && x <= PIPE[i][0]) return PIPE[i][1]; return null; };
  var pipeS = function (x) { var s = 0; for (var i = 1; i < PIPE.length; i++) { var a = PIPE[i - 1], b = PIPE[i]; if (a[1] === b[1] && x >= a[0] && x <= b[0]) return s + x - a[0]; s += Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]); } return s; };

  row(11, 15, 10); C.push([25, 9], [25, 7], [26, 5]); row(29, 33, 5); C.push([4, 8], [5, 7], [6, 8]);
  C.push([44, 10], [45, 9], [46, 8], [47, 7], [48, 6], [49, 3], [49, 1]); row(53, 59, 1);
  C.push([67, 9], [69, 8], [71, 8], [71, 5], [73, 4], [76, 4], [78, 4], [80, 3], [80, 0], [82, -1]); arc(84, 2, 4, 2, 2); row(94, 98, 10);
  C.push([117, 9], [117, 6]); row(121, 127, 5); C.push([133, 4], [133, 2], [133, 0], [134, -2], [137, -3], [137, -5], [136, -7], [134, -10], [135, -13], [138, -14]);
  arc(153, -13, 3, 1.5, 1); arc(159, -13, 3, 1, 1); arc(165, -14, 3, 1, 1); arc(185.5, -14, 3, 1, 1); arc(191, -17, 5, 1.5, 3); arc(208, -17, 3, 1, 1); arc(214, -17, 3, 1, 1); row(221, 233, -17); C.push([240, -18], [240, -20], [240, -22], [240, -24]); row(245, 247, -25, 1); C.push([252, -26], [253, -28], [254, -30], [254, -32], [256, -33]); arc(262, -30, 3, 1, 1); arc(263, -35, 5, 1, 2); C.push([57, 0], [56, -2], [57, -3], [58, -2]); row(173, 184, -15, 1);

  C = C.filter(function (q, i) { return C.findIndex(function (z) { return z[0] === q[0] && z[1] === q[1]; }) === i; });
  var talk = F.AT(CUES, [
    ['CHENOA', 'That\'s my left boot! From GRADE TWO!', 1.8],                /* 0 */
    ['DAD', 'Everybody take ONE thing!', 1.4],
    ['KINAN', '...That\'s good night. That\'s... GLITCHY?', 2.2],
    ['KINAN', 'MOM! He ANSWERED! He can HEAR me!', 1.9],
    ['MOM', 'Is he warm enough?', 1.4],
    ['SHAD', 'Jump, then kick. It goes up from up there.', 2],              /* 5 */
    ['RETURNS', 'Everything back on its shelf, please. Thank you.', 1.8],
    ['KINAN', 'Hey! I NEED those!', 1.1],
    ['KINAN', 'He\'s throwing me a ROAD!', 1.5],
    ['ANNIE', 'It flies level with your feet, buddy!', 1.6],
    ['MOM', 'Knock when you need one, sweetheart!', 1.6],                  /* 10 */
    ['KINAN', 'Okay, Glitchy. FASTER!', 1.3],
    ['KINAN', 'He\'s RIGHT up there!', 1.5],
    ['DAD', 'Knock first, buddy! THEN jump!', 1.5],
    ['KINAN', 'A SPOON? ...Bigger, Glitchy!', 1.8]
  ]);

  /* ---- BIG LOST THINGS, painted once. top: how far their surface lies below the upper edge of the picture ---- */
  var BIG = {
    book: { w: 60, h: 17, top: 0, solid: 60, f: function (g) { R(g, '#28508e', 0, 0, 60, 17); R(g, '#3f78c8', 0, 0, 60, 4); R(g, '#78a8ec', 0, 0, 60, 1); R(g, '#f4ecdc', 5, 4, 55, 9); for (var i = 0; i < 4; i++) R(g, i % 2 ? '#cbbfa8' : '#ddd2bc', 5, 5 + i * 2, 55, 1); R(g, '#3f78c8', 0, 13, 60, 3); R(g, '#28508e', 0, 16, 60, 1); R(g, '#3f78c8', 0, 0, 5, 16); R(g, '#78a8ec', 1, 1, 1, 14); R(g, '#ffd84a', 0, 5, 5, 1); R(g, '#ffd84a', 0, 10, 5, 1); R(g, '#d8504a', 44, 12, 5, 5); } },
    piano: { w: 166, h: 26, top: 3, solid: 162, f: function (g) { R(g, '#d8504a', 0, 9, 166, 17); R(g, '#f08070', 0, 9, 166, 2); R(g, '#9a2f3a', 0, 22, 166, 4); R(g, '#d8504a', 0, 0, 3, 12); R(g, '#d8504a', 163, 0, 3, 12); for (var i = 0; i < 16; i++) { R(g, '#fffaf0', 3 + i * 10, 1, 9, 9); R(g, '#d8cdb8', 3 + i * 10, 8, 9, 2); R(g, '#a89c88', 12 + i * 10, 1, 1, 9); if ([0, 1, 3, 4, 5].indexOf(i % 7) >= 0) R(g, '#2a2430', 9 + i * 10, 0, 6, 5); } for (i = 0; i < 8; i++) { R(g, '#9a2f3a', 10 + (i % 4) * 5, 14 + (i >> 2) * 4, 3, 2); R(g, '#9a2f3a', 138 + (i % 4) * 5, 14 + (i >> 2) * 4, 3, 2); } R(g, '#fff6d8', 60, 13, 46, 8); g.font = "700 8px 'Pixelify Sans', monospace"; g.fillStyle = '#9a2f3a'; g.textAlign = 'center'; g.fillText('PLINKY', 83, 20); F.disc(g, '#ffe27a', 46, 17, 2); F.disc(g, '#74c884', 120, 17, 2); } },
    wardrobe: { w: 52, h: 118, top: 0, solid: 48, f: function (g) { R(g, '#83483c', 0, 0, 52, 114); R(g, '#d6955c', 0, 0, 52, 5); R(g, '#f4c484', 0, 0, 52, 1); R(g, '#ad6a48', 2, 5, 3, 104); R(g, '#5c3034', 48, 5, 4, 109); [6, 27].forEach(function (x) { R(g, '#5c3034', x, 9, 19, 74); R(g, '#ad6a48', x + 1, 10, 17, 72); R(g, '#c88a58', x + 1, 10, 17, 1); R(g, '#c88a58', x + 1, 10, 1, 72); R(g, '#83483c', x + 4, 14, 11, 28); R(g, '#83483c', x + 4, 48, 11, 28); R(g, '#96583f', x + 5, 15, 9, 26); R(g, '#96583f', x + 5, 49, 9, 26); }); F.disc(g, '#e8b050', 22, 47, 1.6); F.disc(g, '#e8b050', 30, 47, 1.6); R(g, '#5c3034', 6, 87, 40, 20); R(g, '#ad6a48', 7, 88, 38, 18); R(g, '#c88a58', 7, 88, 38, 1); R(g, '#e8b050', 23, 95, 6, 2); R(g, '#5c3034', 0, 109, 52, 3); R(g, '#83483c', 3, 112, 6, 6); R(g, '#83483c', 43, 112, 6, 6); R(g, '#78a8ec', 24, 78, 5, 9); R(g, '#3f78c8', 24, 85, 5, 2); } },
    cup: { w: 44, h: 36, top: 0, solid: 40, f: function (g) { F.poly(g, '#3f9a58', [[5, 0], [35, 0], [39, 36], [1, 36]]); F.poly(g, '#74c884', [[5, 0], [11, 0], [8, 36], [1, 36]]); F.poly(g, '#266a40', [[31, 0], [35, 0], [39, 36], [34, 36]]); R(g, '#a4e8ac', 5, 0, 30, 2); R(g, '#266a40', 1, 32, 38, 4); R(g, '#74c884', 1, 32, 38, 1); R(g, '#3f9a58', 36, 10, 8, 4); R(g, '#3f9a58', 41, 12, 3, 14); R(g, '#266a40', 38, 24, 6, 3); F.disc(g, '#fff6d8', 20, 18, 7); R(g, O, 16, 17, 2, 2); R(g, O, 22, 17, 2, 2); R(g, O, 17, 15 - 1, 6, 1); } },
    remote: { w: 66, h: 14, top: 0, solid: 64, f: function (g) { R(g, '#3a3848', 0, 0, 66, 14); R(g, '#565468', 0, 0, 66, 5); R(g, '#7a788e', 0, 0, 66, 1); R(g, '#26242f', 0, 12, 66, 2); R(g, '#e8505a', 4, 6, 6, 4); for (var i = 0; i < 8; i++) { R(g, '#a8a4bc', 16 + i * 6, 6, 4, 2); R(g, '#8a86a0', 16 + i * 6, 9, 4, 2); } } },
    teddy: { w: 64, h: 30, top: 5, solid: 50, f: function (g) { var a = '#b07a48', b = '#d8a470', d = '#7e5230'; F.oval(g, d, 34, 20, 22, 10); F.oval(g, a, 34, 18, 21, 11); F.oval(g, b, 34, 14, 14, 7); F.oval(g, '#ecc494', 32, 11, 9, 3); F.disc(g, a, 11, 17, 11); F.disc(g, a, 4, 8, 4); F.disc(g, d, 4, 27, 3); F.disc(g, b, 4, 8, 2); F.oval(g, b, 13, 12, 5, 4); R(g, O, 12, 9, 3, 2); R(g, O, 6, 11, 2, 3); R(g, O, 14, 17, 2, 3); F.oval(g, a, 57, 13, 5, 7); F.oval(g, b, 58, 12, 2, 4); F.oval(g, d, 55, 24, 5, 4); F.oval(g, a, 26, 26, 8, 3); R(g, '#d8504a', 20, 9, 3, 18); R(g, '#f08070', 20, 9, 1, 18); } },
    car: { w: 66, h: 26, top: 8, solid: 58, f: function (g) { R(g, '#d8504a', 1, 9, 64, 11); R(g, '#f08070', 1, 9, 64, 2); R(g, '#9a2f3a', 1, 17, 64, 3); R(g, '#d8504a', 0, 12, 66, 5); R(g, '#5a2030', 15, 8, 30, 3); R(g, '#e8b050', 12, 6, 6, 8); R(g, '#cfeaf4', 45, 0, 2, 10); R(g, '#ffffff', 47, 1, 1, 9); R(g, '#fff6c0', 62, 11, 4, 4); R(g, '#ffb070', 0, 11, 2, 3); R(g, '#f4ecdc', 22, 12, 16, 5); g.font = "700 7px 'Pixelify Sans', monospace"; g.fillStyle = '#9a2f3a'; g.textAlign = 'center'; g.fillText('K-11', 30, 17); [[14, 20], [52, 20]].forEach(function (q) { F.disc(g, '#2a2430', q[0], q[1], 6); F.disc(g, '#c4c8d4', q[0], q[1], 3); R(g, '#2a2430', q[0] - 1, q[1] - 3, 1, 6); }); } },
    umbrella: { w: 66, h: 48, top: 3, solid: 54, f: function (g) { for (var y = 0; y < 18; y++) { var w = Math.round(33 * Math.sqrt(1 - (18 - y) * (18 - y) / 400)); R(g, '#3f78c8', 33 - w, y + 2, w * 2, 1); R(g, '#78a8ec', 33 - w, y + 2, Math.round(w * 0.5), 1); R(g, '#f4ecdc', 33 - Math.round(w * 0.36), y + 2, Math.round(w * 0.72), 1); R(g, '#28508e', 33 + Math.round(w * 0.78), y + 2, Math.round(w * 0.22), 1); } for (var i = 0; i < 6; i++) F.oval(g, '#00000000', 0, 0, 1, 1); R(g, '#28508e', 1, 19, 64, 1); R(g, '#c4c8d4', 32, 0, 2, 3); R(g, '#8a6420', 32, 20, 2, 24); R(g, '#d8a838', 32, 20, 1, 24); R(g, '#8a6420', 26, 44, 8, 3); R(g, '#8a6420', 25, 40, 3, 5); } }
  };
  function big(g, k, x, y, S) {   /* x: middle, y: its surface */
    var b = BIG[k], im = F.pic('w1' + k, b.w, b.h, b.f), sq = S && S.sq > 0 ? S.sq / 10 : 0, w = Math.round(im.width * (1 + sq * 0.12)), hh = Math.round(im.height * (1 - sq * 0.22));
    g.drawImage(im, Math.round(x - w / 2), Math.round(y - b.top - 1 + (im.height - hh)), w, hh);
  }
  var NOTE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];

  function build(M, road, n) {
    road.p = road.list.map(function (q, i) {
      var p = { i: i, n: n, x0: q[0] * T, y0: (q[1]) * T, k: q[2], o: q[3] || {}, st: 'no', t: 0, dx: 0, dy: 0, sq: 0, used: 0, v: 0 };
      p.m = { kind: 'pad', ride: 'moon', own: true, x: p.x0 - BIG[p.k].solid / 2, y: -999, x0: 0, y0: 0, w: BIG[p.k].solid, h: 6, dx: 0, dy: 0, off: true, f: function (m) { m.off = p.st !== 'on'; m.x = p.x0 + p.dx - m.w / 2; m.y = p.y0 + p.dy; } };
      M.tw.movers.push(p.m); if (p.o.keep) p.st = 'on';
      if (p.k === 'wardrobe') { p.car = { x: p.x0, y: p.y0 }; p.tg = { x: p.x0 - 26, y: p.y0, w: 52, h: 114, off: true, carry: p.car, hit: function (t, e) { p.sq = 4; return { x: p.x0 - 26 - t.w / 2, y: e.y }; } }; M.targets.push(p.tg); }
      return p;
    });
  }
  function reset(r) { r.p.forEach(function (p) { if (p.o.keep) return; p.st = 'no'; p.t = p.dx = p.dy = p.v = p.used = 0; }); }

  /* one BONK: the pipe rings here, the light runs along it, and the next empty place gets its thing */
  function drum(M) {
    var B = F.B, P = B.P, S = M.s, x = P.x + 5, y = pipeY(x), wd = ROADS[2].p[0]; if (y == null || P.y < y - 24 || P.y > y + 64) return false;
    if (wd.st === 'on' && x > 243 * T && x < wd.x0 && M.held.length) return false;   /* there it stands: now it's his own cushions' turn */
    if (S.dk > M.t) return true; S.dk = M.t + 7;
    M.recEar = 1; S.wav.push({ s: pipeS(x), t: 0 }); S.jig = 10; F.clank(0.8, NOTE[S.nn % NOTE.length] / 2); B.haptic(12); B.shake(1); F.say(x + 6, y - 12, 'BONK!', '#ffd27a', 26, 12); B.dust(x, y + 6, 4, '#ffe9b0');
    if (S.night4(M)) return true;
    var rd = ROADS.find(function (q) { return x > (q.from - 12) * T && x < q.end * T; }); if (!rd) return true;
    var p = rd.p.find(function (q) { return q.st === 'no' && q.x0 > x + 12 && q.x0 - x < 11 * T && (q.k === 'wardrobe' || Math.abs(q.y0 - P.y - 18) < 5 * T); });
    if (p && p.o.joke && !p.jk) { p.jk = 1; p.sp = 0; S.nn++; return true; }   /* the first time it is only a spoon */
    if (p) { p.st = 'fall'; p.t = 0; p.dx = p.dy = p.v = p.used = 0; S.nn++; S.given = (S.given || 0) + 1; }
    return true;
  }
  function roadTick(M) {
    var B = F.B, P = B.P, S = M.s, easy = B.easy;
    ROADS.forEach(function (rd) { rd.p.forEach(function (p) {
      p.t++; if (p.sq > 0) p.sq--; if (p.car) { p.car.x = p.x0 + p.dx; p.car.y = p.y0 + p.dy; p.tg.off = p.st !== 'on'; p.used = 0; if (p.st === 'on' && !P.dead && P.y + 18 > p.y0 + 6 && P.y < p.y0 + 114 && P.x + 10 > p.x0 - 25 && P.x < p.x0 + 25) { P.x = P.x + 5 < p.x0 ? p.x0 - 35 : p.x0 + 25; P.vx = 0; } }   /* one can't walk through a wardrobe */ var on = p.st === 'on' && P.rideM === p.m && P.onGround && !P.dead, b = BIG[p.k];
      if (p.jk && p.sp < 600) { p.sp++; if (p.sp === 17) { F.tone(2100, 0.25, 'triangle', 0.07, 2000); F.say(p.x0, p.y0 - 12, 'tink.', '#c79bff', 60, 11); F.soon(14); } }
      if (p.st === 'fall') {
        var u = p.t / 17; p.dy = -260 * (1 - u * u);
        if (u >= 1) { p.st = 'on'; p.t = 0; p.dy = 0; p.sq = 10; F.tone(NOTE[(S.nn - 1) % NOTE.length], 0.35, 'triangle', 0.09); F.tone(NOTE[(S.nn - 1) % NOTE.length] / 4, 0.2, 'square', 0.04, 60); B.SFX.thud && B.SFX.thud(); B.dust(p.x0 - 18, p.y0 + 4, 5, 'rgba(255,240,220,.9)'); B.dust(p.x0 + 18, p.y0 + 4, 5, 'rgba(255,240,220,.9)'); B.shake(2); if (p.k === 'piano') [131, 185, 196, 277, 311, 466].forEach(function (f) { F.tone(f, 0.9, 'triangle', 0.05); });
          F.say(p.x0, p.y0 - 30, { book: 'WHUMP!', cup: 'CLONK!', remote: 'CLACK!', teddy: 'FLOMP!', car: 'HONK!', umbrella: 'FWOOP!', wardrobe: 'BAMM!', piano: 'BLANNNG!' }[p.k], '#c79bff', 34, 12);
          if (!P.dead && Math.abs(P.x + 5 - p.x0) < p.m.w / 2 && P.y + 18 > p.y0 - 2 && P.y + 18 < p.y0 + 26) { P.y = p.y0 - 19; P.vy = 0; } }   /* he was already there: it lifts him */
      } else if (p.st === 'on') {
        if (on && !p.was) { p.sq = 7; p.used = Math.max(1, p.used); if (p.k === 'remote') F.tone(1200, 0.08, 'square', 0.03, 900); }
        if (p.k === 'teddy' && on) { p.sq = 12; P.vy = -(p.o.v || 9); P.onGround = false; P.rideM = null; P.springy = true; P.cuttable = false; P.stretch = 8; F.say(p.x0, p.y0 - 14, 'SPROING!', '#ffd27a', 34); B.SFX.spring && B.SFX.spring(); on = false; }
        if (p.k === 'car') { if (on) p.v = Math.min(easy ? 2 : 2.6, p.v + 0.07); else p.v *= 0.96; var x1 = p.o.to * T - p.x0; if (p.dx >= x1) { if (p.v) { p.v = 0; p.end = 0; B.dust(p.x0 + p.dx + 20, p.y0 + 20, 8, '#fff'); F.tone(300, 0.3, 'square', 0.05, 280); F.say(p.x0 + p.dx, p.y0 - 24, 'HONK HONK!', '#ff9a8a', 40, 12); } p.end++; if (p.end > (easy ? 200 : 75)) { p.st = 'gone'; p.t = 0; } } p.dx = Math.min(x1, p.dx + p.v); if (p.v > 1 && p.t % 5 === 0) B.dust(p.x0 + p.dx - 30, p.y0 + 18, 1, 'rgba(255,255,255,.8)'); }
        else if (p.k === 'umbrella') { var up = p.o.up * T; if (on) p.v = Math.min(1.7, p.v + 0.06); else p.v = Math.max(-1.2, p.v - 0.05); p.dy = Math.min(0, Math.max(-up, p.dy - p.v)); if (p.v > 0.6 && p.dy > -up && p.t % 4 === 0) B.part(p.x0 - 26 + Math.random() * 52, p.y0 + p.dy + 30, { vx: 0, vy: 1.4, g: 0, life: 18, size: 1, color: '#dff4ff' }); }
        else if (p.k === 'piano') { var ky = on ? Math.max(0, Math.min(15, Math.floor((P.x + 5 - p.x0 + 80) / 10))) : -1; if (ky >= 0 && ky !== p.key) { F.tone(KEYS[ky], 0.4, 'triangle', 0.09); F.tone(KEYS[ky] * 2, 0.15, 'sine', 0.03); F.say(p.x0 - 75 + ky * 10, p.y0 - 24, ky % 2 ? '\u266a' : '\u266b', ['#ff9ac0', '#ffe27a', '#8fe8ff', '#a4e8ac'][ky % 4], 40, 14); } p.key = ky; }
        else if (p.used && !easy) { p.used++; if (p.used > (on ? 130 : 60) && !(p.used % 2)) p.dx = Math.sin(p.used) * 1.5; if (p.used > (on ? 170 : 110)) { p.st = 'gone'; p.t = 0; } }
      } else if (p.st === 'gone') { p.v += 0.35; p.dy += p.v; if (p.t > 50) { p.st = 'no'; p.v = p.dx = p.dy = 0; } }
      p.was = on;
    }); });
  }

  /* ---- KNOCKING at the brass pipe below ---- */
  function nightNow(Z) { var q = Z.times.slice(-4), a, b, d; if (q.length < 4) return false; a = q[1] - q[0]; b = q[2] - q[1]; d = q[3] - q[2]; return a < 44 && b < 44 && d > Math.max(a, b) * 1.35 && d < 130; }
  /* Glitchy's answer: [frame, how loud], and what happens after it */
  function answer(M, beats, then, spot) { var S = M.s; S.ans = { t: 0, b: beats, then: then, x: spot.x, y: spot.y }; }
  var NIGHT = [0, 16, 32, 66];

  F.level('19-1', {
    init: function (M) {
      var S = M.s = { desk: 102 * T, wav: [], jig: 0, nn: 0, night: 0, h: 0, dark: 0, knocks: 0, lights: [], show: 0, bw: 0 };
      S.night4 = function (M) { var Z = M.pipe; Z.times.push(M.t); if (Z.times.length > 24) Z.times.shift(); return nightNow(Z) && (M.s.said4 = 1, false); };
      ROADS.forEach(function (r, i) { build(M, r, i); });
      M.quiet = function (v) { var A = F.B.AudioSys; if (!A.music || !A.ctx) return; var g = A.music.gain, t = A.ctx.currentTime; if (S.vol == null) S.vol = g.value || 0.26; g.cancelScheduledValues(t); g.linearRampToValueAtTime(S.vol * v, t + 0.5); };
    },
    kick: function (M) {
      var B = F.B, P = B.P, S = M.s, Z = M.pipe, d = P.face || 1, x = P.x + 5 + d * 12;
      if (drum(M)) return true;
      var s = Z.spots.find(function (q) { return Math.abs(q.x - x) < (P.onGround ? 27 : 18) && P.y + 14 > Z.y && P.y < q.y + 12; }), top = !s && Math.abs(P.y + 6 - Z.y) < 26 && x > Z.x0 && x < Z.x1; if (!s && !top) return false;
      if (S.took === 1) return true;
      Z.n++; Z.times.push(M.t); if (Z.times.length > 24) Z.times.shift(); Z.wave.push({ x: x, t: 0, d: 0 }); if (s) S.lights.push({ x: s.x, y: P.y + 6, v: -7, b: s.y, t: 0 }); Z.shake = 14; M.recEar = 1; F.say(x, P.y - 14, ['BONK!', 'BONK!', 'BONG!'][Z.n % 3], '#ffd27a', 34); F.clank(1); B.haptic(14); B.shake(2); B.dust(x, P.y + 8, 4, '#ffe9b0');
      if (S.ans && S.h >= 4) S.ans = null; S.knocks = Math.min(4, (S.lastK && M.t - S.lastK < 90 ? S.knocks : 0) + 1); S.lastK = M.t; S.spot = s || { x: x, y: Z.y };
      return true;
    },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, g, Z = M.pipe, k = M.t - (S.lastK || -999);
      if (!S.a && P.x > 13 * T && P.onGround) { S.a = 1; S.bw = 40; F.soon(0); }
      if (!S.b && M.held.length && P.x > 18 * T) { S.b = 1; F.soon(1); }
      if (S.bw > 0) S.bw--;
      /* Shad does it first: a jump, a kick, and there it hangs for a while */
      if (P.x > 37 * T && P.x < 50 * T && !P.dead) {
        S.bt = (S.bt || 0) + 1; if (M.things.some(function (q) { return !q.by && q.st === 'stuck' && q.y < 150 && q.x > 45 * T && q.x < 51 * T; })) S.bdone = 1;
        if (S.bt === 30 || !S.bdone && S.bt > 400 && S.bt % 420 === 0) { var f = M.fam.find(function (q) { return q.who === 'shad'; }); f.vy = 3; S.sk = 18; if (S.bt > 400) F.soon(5); }
      }
      if (S.sk > 0 && --S.sk === 0) { var f2 = M.fam.find(function (q) { return q.who === 'shad'; }); F.fire(M, 'cushion', f2.x + 6, f2.y - f2.hop - 14, 6.6, -6.6, 1, 4); F.say(f2.x, f2.y - 60, 'HUP!', '#ffe27a', 30); }
      /* the returns desk: everything goes back */
      if (!S.took && P.x > S.desk - 6 && !P.dead) { S.took = 1; S.t = 0; F.soon(6, 7); M.noKick = 1; M.recKick = null; B.SFX.whoosh && B.SFX.whoosh(); }
      if (S.took === 1) { S.t++; if (S.t % 12 === 5) { var t = M.things.find(function (q) { return !q.by && q.st !== 'gone' && !q.ret; }); if (t) { t.ret = 1; if (t.x == null || M.held.indexOf(t) >= 0) { t.x = P.x + 5; t.y = P.y - 10; } t.st = 'ret'; t.t = 0; t.x0 = t.x; t.y0 = t.y; F.tone(700, 0.12, 'triangle', 0.06, 300); } }
        M.things.forEach(function (q) { if (q.st === 'ret') { var u = Math.min(1, q.t / 26); q.x = q.x0 + (S.desk + 45 - q.x0) * u; q.y = q.y0 + (150 - q.y0) * u - Math.sin(u * 3.14) * 40; if (u >= 1) { q.st = 'gone'; S.flap = 14; S.stamp = 22; F.tone(200, 0.08, 'square', 0.05); F.say(S.desk + 45, 104, 'STAMP!', '#ff9a8a', 26, 12); } } });
        if (S.t > 72) { S.took = 2; M.noKick = 0; M.piles.forEach(function (p) { p.n = 0; }); Z.show = 1; S.h = 1; } }
      if (S.flap > 0) S.flap--; if (S.stamp > 0) S.stamp--;

      /* ---- the heart of it: nothing left to kick but the pipe ---- */
      if (S.h === 1 && k === 1) { S.h = 2; S.ht = 0; Z.beats = []; M.quiet(0.12); M.fam.forEach(function (q) { if (q.x > 98 * T && q.x < 118 * T) q.look = 1; }); }
      if (S.h === 2) { S.ht++; S.dark = Math.min(1, S.dark + 0.03); if (S.ht === 78) answer(M, [0], function () { S.h = 3; S.ht = 0; Z.beats = null; S.lastK = 0; F.say(P.x - 26, P.y - 12, '?', '#fffbe0', 60, 20); }, S.spot); }
      else if (S.h === 3 && S.lastK && k > 44) { S.h = 3.5; Z.beats = []; answer(M, NIGHT, function () { S.h = 4; S.ht = 0; F.soon(2); }, S.spot); }
      else if (S.h === 4) { S.ht++; if (S.ht === 4) F.say(P.x + 5, P.y - 30, '!', '#ffe27a', 50, 22); if (S.ht > 95 && S.ht < 145) { Z.shake = 12; if (S.ht % 6 === 0) { B.shake(3); F.clank(0.5, 300 + S.ht % 5 * 40); B.dust(S.spot.x + (S.ht % 7 - 3) * 22, 60, 3, 'rgba(255,240,220,.8)'); } }
        if (S.ht === 145 || S.ht === 159 || S.ht === 173) F.drop(M, 'cushion', Z.spots[0].x + [22, -22, 0][(S.ht - 145) / 14], -30, [5, 0, 3][(S.ht - 145) / 14]);
        if (S.ht === 171) { M.quiet(1); B.confetti(); B.SFX.power && B.SFX.power(); M.fam.forEach(function (q) { q.vy = 2; }); }
        if (S.ht > 159) S.dark = Math.max(0, S.dark - 0.04); if (S.ht === 181) { F.soon(3, 4); Z.beats = null; S.h = 5; S.lastK = 0; Z.show = 0; S.dark = Math.min(S.dark, 0.5); } }
      if (S.h === 5 && S.dark > 0) S.dark = Math.max(0, S.dark - 0.04);
      /* afterwards: as many knocks, so many cushions (and what still sticks lets go) */
      if (S.h === 5 && S.lastK && S.spot && !S.ans && k > (S.knocks > 2 ? 78 : 34)) {
        var n = S.knocks, nt = nightNow(Z), at = S.spot, px = P.x + 5; S.lastK = 0;
        answer(M, nt ? NIGHT : [0, 12, 24, 36].slice(0, n), function () {
          if (nt) { S.night++; Z.times = []; F.say(px, P.y - 34, S.night > 1 ? 'GOOD NIGHT, TOO!' : 'GOOD NIGHT!', '#c79bff', 90); if (S.night === 1) { B.addCandle(11); F.say(px, P.y - 50, 'AGAIN?', '#ffe27a', 90, 12); B.confetti(); } if (S.night === 2) { S.gold = 1; S.gx = px + (B.solid(Math.floor((px + (P.face || 1) * 36) / T), Math.floor((P.y + 8) / T)) ? -1 : 1) * (P.face || 1) * 26 - 6; S.gy = P.y - 130; S.gf = P.y; B.confetti(); } }
          M.things.forEach(function (q) { if (q.st === 'stuck' && !q.by && q !== M.onT) F.back(M, q); });
          var room = M.cap - F.owned(M); S.give = Math.min(n, room); S.gt = 0; S.gx0 = at.x;
        }, at);
      }
      if (S.give > 0 && S.gt++ % 9 === 0) { S.give--; var nu = F.drop(M, 'cushion', S.gx0 + (S.give - 1) * 16, B.camY + 14, (Z.n + S.give) % 6); nu.own = true; F.back(M, nu); }
      if (S.ans) { var A = S.ans, i = A.b.indexOf(A.t); if (i >= 0) { F.clank(0.9, A.b === NIGHT && i === 3 ? 294 : 330); Z.shake = 11; S.lights.push({ x: A.x, y: Z.y, v: 9, b: A.y, t: 0 }); Z.wave.push({ x: A.x + 90, t: 0, d: 0 }); F.say(A.x + [-20, 14, -14, 18][i], Math.max(A.y - 44, B.camY + 44) - i * 5, i === 3 ? 'KNOCK.' : 'KNOCK', '#c79bff', i === 3 ? 60 : 36, 14); if (M.fam.length) M.fam.forEach(function (q) { if (Math.abs(q.x - A.x) < 9 * T && !q.hop) q.vy = 1.1; }); B.haptic(8); } if (++A.t > A.b[A.b.length - 1] + (S.h < 5 ? 40 : 14)) { S.ans = null; A.then(); } }
      S.lights.forEach(function (q) { q.y += q.v; q.t++; }); S.lights = S.lights.filter(function (q) { return q.t < 60 && q.y < q.b + 4 && q.y > Z.y - 4; });
      M.things.forEach(function (q) { if (q.st === 'drop' && q.y > 330) q.st = 'gone'; });

      /* never stuck: with empty hands on firm ground for a while, the highest one lets go */
      var mine = M.things.filter(function (q) { return q.st === 'stuck' && !q.by; }); S.empty = !M.held.length && mine.length && P.onGround && !M.onT && !P.dead && S.took !== 1 ? (S.empty || 0) + 1 : 0;
      if (S.empty > 170) { S.empty = 0; F.back(M, mine.sort(function (a, b) { return a.y - b.y; })[0]); }

      /* the golden candle comes down the pipe */
      if (S.gold > 0 && (g = B.gold()) && !g.got) { S.gy = Math.min(S.gf, S.gy + 2); g.x = S.gx; g.y = S.gy + Math.sin(M.t / 14) * 1.5; }

      /* ---- the road that isn't there ---- */
      M.noKick = S.took === 1 || P.x > 149 * T && !(ROADS[2].p[0].st === 'on' && P.x > 243 * T && P.x < 255 * T) ? 1 : 0;
      if (S.jig > 0) S.jig--; S.wav.forEach(function (w) { w.t++; }); S.wav = S.wav.filter(function (w) { return w.t < 70; }); roadTick(M);
      if (!P.dead) { if (S.given === 2 && !S.r1) { S.r1 = 1; F.soon(8); } if (P.x > 204 * T && P.onGround && !S.r2) { S.r2 = 1; F.soon(11); } if (P.x > (LAST + 2) * T && P.y < -500 && !S.r3) { S.r3 = 1; F.soon(12); B.confetti(); }
        var rd = P.x > 146 * T && P.x < 198 * T && P.y > -176 + 90 || P.x > 207 * T && P.x < 244 * T && P.y > -240 + 110 || P.x >= 249 * T && P.x < LAST * T && P.y > -250; if (rd && P.y < 240 && P.vy > 0) { P.y = 246; B.camY = B.camY; } }

      /* ---- the end: he knocks good night, though it's nothing like night ---- */
      if (B.L.cleared) { S.end = (S.end || 0) + 1; var e = S.end, my = [6, 18, 30, 54].indexOf(e), his = [96, 110, 124, 152].indexOf(e); if (e < 200) B.L.clearT = Math.min(B.L.clearT, 60);
        if (my >= 0) { F.clank(1); S.jig = 10; B.haptic(10); S.wav.push({ s: pipeS(P.x), t: 0 }); F.say(P.x - 6 + my * 34 - 30, P.y - 62 - (my % 2) * 8, my === 3 ? 'BONG.' : 'BONK', '#ffd27a', 46, 14); }
        if (his >= 0) { F.clank(1, his === 3 ? 262 : 330); S.jig = 16; B.shake(2); S.wav.push({ s: LONG, t: 0 }); F.say(P.x - 40 + his * 46, P.y - 66 - (his % 2) * 10, his === 3 ? 'KNOCK.' : 'KNOCK', '#d8b4ff', his === 3 ? 100 : 60, his === 3 ? 20 : 16); M.fam.forEach(function (q) { if (!q.hop) q.vy = 1.6; }); }
        if (e > 154 && e % 3 === 0) { S.rain = S.rain || []; if (S.rain.length < 40) S.rain.push({ x: P.x - 190 + (S.rain.length * 67) % 380, y: P.y - 190, vy: 1, c: S.rain.length % 7, a: S.rain.length % 9 }); } if (e === 156) B.confetti(true); }
      if (S.rain) S.rain.forEach(function (q) { q.vy = Math.min(5, q.vy + 0.16); q.y += q.vy; if (q.y > LROW * T - 8 - (q.c % 3) * 9 && q.x > LAST * T) { q.y = LROW * T - 8 - (q.c % 3) * 9; q.vy *= -0.3; } });
    },
    again: function (M) { ROADS.forEach(reset); M.things.forEach(function (q) { if (q.st === 'stuck' && !q.by) F.back(M, q); }); if (M.s.h > 1 && M.s.h < 5) { M.s.h = 5; M.pipe.beats = null; M.quiet(1); } M.s.nn = 0; if (M.s.h === 2 || M.s.h === 3) M.s.dark = 0; if (F.B.P.x > 140 * T) { M.s.miss = (M.s.miss || 0) + 1; if (M.s.miss === 2) F.soon(13); } },
    back: function (M, g, ox) {
      var S = M.s, x = S.desk - ox, B = F.B, i, q, a, im;
      /* more lost things: an umbrella that never came down again, and somebody's best hat */
      if (F.seen(35 * T, 80)) big(g, 'umbrella', 38 * T - ox + Math.sin(B.frame / 60) * 6, 74 + Math.sin(B.frame / 34) * 4);
      if (F.seen(122 * T, 70)) { im = F.pic('w1hat', 54, 50, function (g) { F.oval(g, '#3f9a58', 27, 24, 23, 17); F.oval(g, '#74c884', 21, 18, 11, 10); R(g, '#3f9a58', 4, 24, 46, 14); R(g, '#266a40', 42, 22, 8, 16); for (var i = 0; i < 6; i++) { F.poly(g, '#f4ecdc', [[5 + i * 8, 32], [9 + i * 8, 25], [13 + i * 8, 32]]); } R(g, '#f4ecdc', 1, 37, 52, 12); R(g, '#ffffff', 1, 37, 52, 2); for (i = 0; i < 13; i++) R(g, '#cbbfa8', 3 + i * 4, 38, 1, 10); F.disc(g, '#d8504a', 27, 6, 6); F.disc(g, '#f08070', 25, 4, 2); }); g.drawImage(im, 124 * T - ox - 28, 62); }
      /* the pipe, long before it matters */
      if (B.camX < 112 * T) { var b = 108 * T - ox; for (i = Math.floor((ox) / 96) * 96; i < Math.min(108 * T, ox + B.W + 96); i += 96) { q = Math.min(96, 108 * T - i) + 2; if (q > 0) g.drawImage(F.pipeBit(0), 0, 0, q, 14, i - ox - 1, -67, q, 14); } for (i = -200; i < -56; i += 48) g.drawImage(F.pipeBit(1), b - 7, i); }
      /* names on the shelves */
      [[8, 'MARGARET'], [22, 'OLD TOM'], [38, 'ROBIN']].forEach(function (n) { if (F.seen(n[0] * T - 40, 80)) { var X = n[0] * T - ox, w = n[1].length * 6 + 8; R(g, O, X - w / 2 - 1, 150, w + 2, 13); R(g, '#e8d8b0', X - w / 2, 151, w, 11); F.text(g, n[1], X, 157, '#7a5a40', 9, false); } });
      /* Chenoa's left boot */
      if (F.seen(15 * T, 70)) { im = F.pic('w1boot', 52, 62, function (g) { var a = '#e87aa8', l = '#ffb0cc', d = '#b04a78'; R(g, a, 8, 6, 26, 40); R(g, l, 8, 6, 6, 40); R(g, d, 30, 6, 4, 36); F.poly(g, a, [[8, 36], [34, 36], [50, 46], [51, 56], [8, 56]]); F.poly(g, l, [[34, 37], [38, 38], [49, 46], [44, 45]]); R(g, d, 6, 54, 46, 7); R(g, '#7a2f58', 6, 58, 46, 3); for (var i = 0; i < 6; i++) R(g, '#7a2f58', 8 + i * 8, 60, 4, 2); R(g, '#f4ecdc', 5, 0, 32, 9); R(g, '#ffffff', 5, 0, 32, 3); R(g, '#cbbfa8', 5, 7, 32, 2); F.disc(g, '#ffe27a', 21, 24, 5); R(g, d, 19, 22, 1, 2); R(g, d, 23, 22, 1, 2); R(g, d, 19, 26, 5, 1); }); g.save(); g.translate(15 * T - ox + 24, 193); g.rotate(Math.sin(S.bw / 3) * S.bw / 260); g.drawImage(im, -26, -63); g.restore(); }
      if (F.seen(S.desk - 30, 130)) {
        var up = S.flap > 0 ? -9 : 0, dn = S.stamp > 0 ? Math.min(12, S.stamp) : 0;
        im = F.pic('w1desk', 88, 92, function (g) { R(g, '#83483c', 0, 14, 88, 78); R(g, '#ad6a48', 0, 14, 4, 78); R(g, '#5c3034', 84, 14, 4, 78); R(g, '#d6955c', 0, 14, 88, 3); R(g, '#3f9a78', 6, 0, 76, 15); R(g, '#74c884', 6, 0, 76, 2); R(g, '#266a40', 6, 13, 76, 2); F.text(g, 'RETURNS', 44, 8, '#fff6d8', 12, false); R(g, '#1c1018', 10, 24, 68, 30); R(g, '#d6955c', 2, 56, 84, 7); R(g, '#f4c484', 2, 56, 84, 2); R(g, '#5c3034', 2, 62, 84, 1); for (var i = 0; i < 2; i++) { R(g, '#5c3034', 8 + i * 38, 68, 34, 20); R(g, '#ad6a48', 10 + i * 38, 70, 30, 16); R(g, '#f4ecdc', 17 + i * 38, 73, 16, 5); R(g, '#e8b050', 23 + i * 38, 81, 4, 2); } });
        g.drawImage(im, x, 101); R(g, '#8a90a0', x + 12, 126, 66, 22 + up); for (i = 0; i < 3; i++) R(g, '#6a7084', x + 12, 130 + i * 6, 66, 1);
        R(g, O, x + 58, 142 - 20 + dn, 14, 14); R(g, '#c8503c', x + 59, 143 - 20 + dn, 12, 5); R(g, '#8a5636', x + 62, 128 + dn - 14 + 8, 6, 8);   /* the stamp */
        R(g, '#ffe27a', x + 22, 151, 10, 5); R(g, O, x + 22, 156, 10, 1);   /* a bell */
      }
      /* the pipe as it goes on */
      if (B.camX + B.W > 150 * T) {
        var j = S.jig > 0 ? Math.round(Math.sin(S.jig * 2.4) * S.jig / 5) : 0; for (i = 1; i < PIPE.length; i++) { var A = PIPE[i - 1], Q = PIPE[i], v; if (A[1] === Q[1]) { for (v = A[0]; v < Q[0]; v += 96) if (F.seen(v, 98)) { q = Math.min(96, Q[0] - v) + 2; g.drawImage(F.pipeBit(0), 0, 0, q, 14, v - ox - 1, A[1] - 7 + j, q, 14); R(g, O, v - ox + 46, A[1] - 90, 3, 84); R(g, '#8a5420', v - ox + 47, A[1] - 90, 1, 84); } } else if (F.seen(A[0] - 10, 20)) for (v = Q[1]; v < A[1]; v += 48) { q = Math.min(48, A[1] - v) + 2; g.drawImage(F.pipeBit(1), 0, 0, 14, q, A[0] - ox - 7, v, 14, q); } }
        for (i = 3; i < PIPE.length - 1; i++) if (F.seen(PIPE[i][0] - 12, 24)) { R(g, O, PIPE[i][0] - ox - 9, PIPE[i][1] - 9, 18, 18); R(g, '#e8b050', PIPE[i][0] - ox - 8, PIPE[i][1] - 8, 16, 16); R(g, '#fff2c0', PIPE[i][0] - ox - 8, PIPE[i][1] - 8, 16, 2); R(g, '#fff2c0', PIPE[i][0] - ox - 8, PIPE[i][1] - 8, 2, 16); R(g, '#7c481c', PIPE[i][0] - ox - 8, PIPE[i][1] + 6, 16, 2); }
        if (F.seen(152 * T - 12, 24)) { a = 152 * T - ox; R(g, O, a - 9, -222, 18, 32); R(g, '#e8b050', a - 8, -221, 16, 30); R(g, '#fff2c0', a - 8, -221, 16, 2); R(g, '#fff2c0', a - 6, -221, 2, 30); R(g, '#7c481c', a - 8, -193, 16, 2); R(g, '#7c481c', a + 6, -221, 2, 30); }
        S.wav.forEach(function (w) { [-1, 1].forEach(function (d) { var s = w.s + d * w.t * 9, p = s >= 0 && onPipe(s); if (!p) return; g.globalAlpha = 1 - w.t / 70; if (p[2]) R(g, '#fffbe0', p[0] - ox - 6, p[1] - 5, 12, 10); else R(g, '#fffbe0', p[0] - ox - 5, p[1] - 6, 10, 12); B.glowDisc(p[0] - ox, p[1], 16, '#ffe9a0', 0.6 * (1 - w.t / 70)); g.globalAlpha = 1; }); });
      }
      if (S.dark > 0 && S.h > 3 && S.h < 5) for (i = 0; i < 5; i++) B.glowDisc(M.pipe.spots[0].x - ox, 20 + i * 36, 20, '#c79bff', (0.22 + 0.16 * Math.sin(B.frame / 7 - i)) * S.dark);
      S.lights.forEach(function (q) { R(g, '#fffbe0', q.x - ox - 6, q.y - 5, 12, 10); B.glowDisc(q.x - ox, q.y, 22, q.v > 0 ? '#c79bff' : '#ffe27a', 0.7); });
      /* the places, their posts and what lies on them */
      ROADS.forEach(function (rd) { var next = rd.p.find(function (p) { return p.st === 'no' && p.x0 > B.P.x + 17; }); rd.p.forEach(function (p) {
        if (!F.seen(p.x0 - 90, p.k === 'car' ? p.o.to * T - p.x0 + 120 : 200)) return; var X = p.x0 - ox, y = p.y0 + BIG[p.k].h - BIG[p.k].top;
        if (p.k === 'piano') { [-60, 60].forEach(function (d) { R(g, O, X + d - 22, y, 44, 8); R(g, '#d6955c', X + d - 21, y + 1, 42, 6); R(g, '#f4c484', X + d - 21, y + 1, 42, 1); R(g, O, X + d - 6, y + 8, 12, 320); R(g, '#83483c', X + d - 5, y + 8, 10, 320); R(g, '#ad6a48', X + d - 5, y + 8, 3, 320); }); }
        else if (p.k === 'car') { var E = p.o.to * T - ox + 34; R(g, O, X - 36, y, E - X + 36, 8); R(g, '#8a90a0', X - 35, y + 1, E - X + 34, 6); R(g, '#dfe6f0', X - 35, y + 1, E - X + 34, 1); for (i = 0; X + i * 40 < E - 4; i++) { R(g, O, X + i * 40 - 1, y + 8, 6, 300); R(g, '#83483c', X + i * 40, y + 8, 4, 300); } }
        else if (p.k !== 'umbrella') { R(g, O, X - 22, y, 44, 8); R(g, '#d6955c', X - 21, y + 1, 42, 6); R(g, '#f4c484', X - 21, y + 1, 42, 1); R(g, O, X - 6, y + 8, 12, 320); R(g, '#83483c', X - 5, y + 8, 10, 320); R(g, '#ad6a48', X - 5, y + 8, 3, 320); }
        if (p.st === 'no') { if (p === next && p.x0 - B.P.x < 13 * T) { g.globalAlpha = 0.3 + 0.14 * Math.sin(B.frame / 8); big(g, p.k, X, p.y0); g.globalAlpha = 1; } if (p.jk && p.sp < 600) { var sy = p.sp < 17 ? -240 * (1 - p.sp * p.sp / 289) : 0; g.drawImage(F.item('spoon', 0), X - 9, y - 17 + sy); } }
        else big(g, p.k, X + p.dx, p.y0 + p.dy + (p.k === 'car' && p.v > 0.5 ? (B.frame >> 2) % 2 : 0), p);
        if (p.st === 'on' && p.k === 'piano' && p.key >= 0) { R(g, '#ffe27a', X - 80 + p.key * 10, p.y0 - 1, 9, 9); B.glowDisc(X - 75 + p.key * 10, p.y0, 14, '#ffe27a', 0.5); }
        if (p.st === 'on' && p.k === 'remote' && p.was) { var u = (B.frame >> 2) % 8; R(g, '#ffe27a', X - 33 + 17 + u * 6, p.y0 + 6, 4, 5); }
      }); });
      if (S.took === 2 && S.h === 5 && B.P.x > 146 * T && B.P.x < 153 * T && !S.given) F.keyTag(g, 151 * T - ox, -212 - 24, 'KNOCK');
    },
    over: function (M, g, ox) {
      var S = M.s, B = F.B, i;
      M.things.forEach(function (q) { if (q.st === 'ret') F.KINDS[q.k].draw(g, q, Math.round(q.x - ox), Math.round(q.y)); });
      if (S.rain) S.rain.forEach(function (q) { F.KINDS.cushion.draw(g, { c: q.c, sq: 0 }, Math.round(q.x - ox), Math.round(q.y)); });
      if (S.gold && B.gold() && !B.gold().got) B.glowDisc(S.gx - ox + 6, S.gy + 6, 24, '#ffd84a', 0.6);
      if (S.dark > 0 && S.spot) { var X = S.spot.x - ox, y = 130, k = g.createRadialGradient(X, y, 40, X, y, 210); k.addColorStop(0, 'rgba(24,10,44,0)'); k.addColorStop(1, 'rgba(24,10,44,' + 0.82 * S.dark + ')'); g.fillStyle = k; g.fillRect(-4, B.camY - B.VT - 4, B.W + 8, B.H + B.VT * 2 + 400); }
    },
    look: function (M) { var S = M.s; return { h: S.h, took: S.took, night: S.night, dark: +S.dark.toFixed(2), kn: S.knocks, ans: !!S.ans, road: ROADS.map(function (r) { return r.p.map(function (p) { return p.st[0]; }).join(''); }).join(' '), car: Math.round(ROADS[1].p[1].dx), umb: Math.round(ROADS[1].p[2].dy), spot: S.spot ? 1 : 0, gold: S.gold ? [Math.round(S.gx), Math.round(S.gy)] : 0 }; }
  });
  KinanLevels.register({
    id: 'lab-w19-1', world: 0, name: 'SO THAT\'S WHERE IT WENT', theme: 500, up: 46, song: 'space',
    spawn: { col: 5, row: 11 },
    areas: [{
      id: 'moon', name: 'SO THAT\'S WHERE IT WENT', cols: W, heights: h,
      solid: [[27, 7, 34, 11], [50, 3, 60, 11], [72, 7, 74, 14], [81, 3, 82, 14], [118, 7, 138, 14], [129, -11, 132, 3], [138, -11, 152, 14], [136, -1, 137, 0], [133, -8, 134, -7], [196, -15, 207, -12], [244, -23, 249, -20], [LAST, LROW, LAST + 28, LROW + 4]],
      s2checkpoints: [[63, 11], [109, 11], [127, 6], [146, -12], [202, -16], [246, -24]],
      candles: C, tiles: {}, goldenCandle: { col: 320, row: 5 },
      moon: {
        cues: CUES, len: 298, cap: 3, far: [0.05, 0.12],
        piles: [[19, 11, 'cushion', 1, 0], [42, 11, 'cushion', 2], [95, 11, 'cushion', 1, 4]],
        pipe: { row: -13, c0: 108, c1: 150, gives: 'cushion', spots: [[113, 10], [135, 5]] },
        fam: [['dad', 9, 11], ['mom', 111, 11], ['chenoa', 13, 11], ['shad', 45, 11], ['annie', 64, 11], ['dad', 116, 11], ['mom', 143, -12], ['chenoa', 200, -16], ['mom', 283, LROW - 1], ['dad', 285, LROW - 1], ['shad', 287, LROW - 1], ['chenoa', 289, LROW - 1], ['annie', 291, LROW - 1]],
        keeper: [], signs: [[2, 11, 'LOST|AND FOUND']],
        props: [],
        hints: [[60, 82, 9], [128, 140, 10]]
      },
      talk: talk,
      goal: { col: LAST + 9, row: LROW - 1 }
    }]
  });
})();
