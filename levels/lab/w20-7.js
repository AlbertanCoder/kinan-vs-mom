/* ============================================================================
   WORLD 20, THE QUIET, LEVEL 7: TWO BY TWO
   New snow swallows every stamp. But where they have walked it is trodden as hard as stone, and that rings: the light runs along the TRACKS, step by step.
   Prints are to be read. No prints: nobody walks there, and that has a reason. Two feet side by side, deep: here they jumped. Prints in the air: there is a ledge. Prints up a wall: there are holes for toes.
     A  the first stamp on a print         tok tok tok, all the way along
     B  nobody walked HERE                 the snow is only a lid
     C  in the air, and up the wall        ledges that nobody sees
     D  bathtubs                           the prints stop, all nineteen, and one pair as big as bathtubs goes on. She carried them
     E  where the tracks part              the yellow ring. Three of them, one on top of the other: the oldest is the deepest and the smallest
          the oldest (blue)                worn like a bobsled run, and it goes right round the house, back to where he was. (The golden candle)
          the middle one (mint)            up to where they had their soup, and back
          the newest (gold)                the only one that goes on
     F  one's always late                  her steps, as they were that evening. She stands and waits; he stamps on a gold print, and she runs ahead and shows where.
                                           What lay in her prints glows for two seconds. Missed some? A stamp further back brings them again. On an awning a stamp throws him up to more
     G  the space beside her               round ones. No toes. The last stamp sends the two of them on, over the edge of the roof and up the hill
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, UPS = 24, CUES = 292, W = 360, LEN = 286, h = [], c, C = [], put = function () { for (var i = 0; i < arguments.length; i++) C.push(arguments[i]); };
  for (c = 0; c < W; c++) h.push(c < 24 ? 192 : null);
  put([13, 10], [15, 10], [17, 10], [25, 8], [26, 8], [31, 10], [38, 7], [43, 9], [62, 4], [63, 1], [63, -2], [67, -5], [69, -5], [79, -5], [86, -5], [93, -5]);
  put([113, -8], [109, -11], [108, -11], [101, -12], [102, -12], [103, -12], [118, -8], [123, -10], [124, -10], [137, -12], [138, -12]);
  /* in her steps: they're there when she comes by, and then for two seconds (init finds the print each one belongs to). Over the awnings: only for whoever stamps on them */
  var HERS = [[153, -12], [157, -9], [161, -13], [164, -9], [167, -11], [169, -11], [172, -14], [174, -13], [177, -15], [180, -14], [183, -14], [186, -14], [190, -13], [193, -12], [198, -11], [202, -9], [207, -8], [211, -6], [215, -4], [219, -2], [224, -4], [228, -2], [232, -2], [235, -5], [237, -4], [240, -7], [242, -6], [245, -8]], HIGH = [[192, -18], [194, -18], [201, -15], [203, -15], [210, -12], [212, -12]];
  put.apply(null, HERS); put.apply(null, HIGH);
  put([48, 1], [47, 1], [52, 3]);
  var talk = F.AT(CUES, [
    ['KINAN', 'They\'ve been here a LOT. Every night, I think.', 2.2],
    ['KINAN', 'Nobody walked THERE.', 1.3],
    ['KINAN', 'She CARRIED them. All nineteen.', 1.9],
    ['KINAN', 'The old ones underneath are smaller. Their feet got bigger.', 2.4],
    ['KINAN', 'How long do you have to look for somebody till your feet get bigger?', 2.8],
    ['KINAN', 'It\'s a RULE. That\'s how you say "here I am".', 2.3],
    ['KINAN', 'Glitchy didn\'t know that. He was only being polite!', 2.4],
    ['KINAN', '"What\'s DIFFERENT, buddy? Find the one thing that\'s different."', 2.6],
    ['KINAN', 'One\'s always late...', 1.5],
    ['KINAN', 'She\'s left a space beside her. The whole way.', 2.1],
    ['KINAN', 'Round ones. No toes.', 1.8],
    ['KINAN', 'He\'s holding her hand.', 2.4],
    ['KINAN', 'That one only goes ROUND.', 1.5],
    ['KINAN', 'It fits.', 1.2],
    ['KINAN', 'One and two, and hold the rope. One and two, and...', 2.4],
    ['KINAN', '...Did that hill just BREATHE?', 2.2]
  ]);
  var COL = { main: ['#8ff4e0', '#2fa89c'], old: ['#9ab4ff', '#4860d8'], mid: ['#8ff4c8', '#28a880'], neu: ['#ffe680', '#e89a28'], big: ['#ffcfa0', '#e07838'], round: ['#e4b8ff', '#9a50e0'] };

  /* ---- THE TRACKS: a row of steps. a: 0 on the ground, -1 up a wall. two: both feet side by side (here somebody jumped, or landed) ---- */
  function track(o, cmds) {
    var L = o.p = [], step = o.step || 17, x = null, y = null, n = 0; cmds.forEach(function (q) {
      var k = q[0], i, m, x1, y1, d; if (k === 'at') { x = q[1] * T; y = q[2] * T; L.push({ x: x, y: y, a: 0, two: q[3] ? 1 : 0 }); }
      else if (k === 'walk') { x1 = q[1] * T; d = x1 > x ? 1 : -1; m = Math.floor(Math.abs(x1 - x) / step); for (i = 1; i <= m; i++) L.push({ x: x + d * i * step, y: y, a: 0, d: d }); x += d * m * step; }
      else if (k === 'jump') { L[L.length - 1].two = 1; x1 = q[1] * T; y1 = q[2] * T; L.push({ x: x1, y: y1, a: 0, two: 1, jump: q[3] || Math.max(26, Math.abs(x1 - x) * .34), fx: x, fy: y }); x = x1; y = y1; }
      else if (k === 'wall') { x1 = q[1] * T; y1 = q[2] * T; m = Math.floor((y - y1) / step); for (i = 1; i <= m; i++) L.push({ x: x1, y: y - i * step, a: -1 }); y = y1; x = x1; }
    }); L.forEach(function (q, i) { if (!q.two && !q.a) [L[i - 1], L[i + 1]].forEach(function (z) { if (z && z.two && z.y === q.y && Math.abs(z.x - q.x) < 19) q.hid = 1; }); q.i = i; q.lit = 0; q.l = L[i - 1] ? L[i - 1].l + Math.hypot(q.x - L[i - 1].x, q.y - L[i - 1].y) : 0; }); return o;
  }
  function tracks() {
    return {
      main: track({ id: 'main', rows: 2, w: 10, reach: 21 }, [['at', 10, 12, 1], ['walk', 23.3], ['jump', 28.6, 12], ['walk', 36.4], ['jump', 37.4, 9], ['walk', 38.6], ['jump', 39.8, 12], ['walk', 44.4], ['jump', 47.4, 10], ['walk', 50.6], ['jump', 53.4, 8], ['walk', 56.6], ['jump', 59.4, 6], ['walk', 64.2], ['wall', 64.9, -3], ['at', 65.6, -3], ['walk', 73.6]]),
      side: track({ id: 'side', rows: 1, w: 10, reach: 14, col: 'main' }, [['at', 53.3, 8], ['jump', 51.8, 5], ['jump', 49.6, 3], ['walk', 47]]),
      big: track({ id: 'big', rows: 0, w: 52, big: 1, reach: 40, step: 112 }, [['at', 79.5, -3], ['at', 86.5, -3], ['at', 93.5, -3]]),
      hub: track({ id: 'hub', rows: 2, w: 10, reach: 14, col: 'main' }, [['at', 100, -3, 1], ['walk', 104]]),
      old: track({ id: 'old', rows: 1, w: 7, reach: 30, off: 18, step: 11 }, [['at', 104, -3], ['walk', 124.6]]),
      mid: track({ id: 'mid', rows: 1, w: 10, reach: 30, off: 9, step: 15 }, [['at', 104, -3], ['walk', 111.8], ['jump', 112.8, -6], ['walk', 114.4], ['jump', 110.2, -9], ['walk', 107.4], ['jump', 104.4, -10], ['walk', 100.4], ['jump', 102.5, -3]]),
      neu: track({ id: 'neu', rows: 1, w: 12, reach: 12 }, [['at', 104, -3], ['walk', 115.2], ['jump', 116.6, -6], ['walk', 119.4], ['jump', 122.4, -8], ['walk', 125.5], ['jump', 128.6, -9], ['walk', 135.3], ['jump', 140.7, -9], ['walk', 150.3], ['jump', 155.6, -8], ['walk', 158.6], ['jump', 161, -11], ['jump', 163.2, -8], ['walk', 165.3], ['jump', 168.5, -10], ['walk', 170.4], ['jump', 173.5, -12], ['walk', 175.5], ['jump', 178.7, -13], ['walk', 187.4], ['jump', 193.4, -10], ['jump', 202.4, -7], ['jump', 211.4, -4], ['jump', 217.7, -1], ['walk', 221.3], ['jump', 226.6, -1], ['walk', 233.4], ['jump', 236.6, -3], ['walk', 238.4], ['jump', 241.6, -5], ['walk', 243.4], ['jump', 246.8, -6], ['walk', 284.6]]),
      round: track({ id: 'round', rows: 1, near: 1, w: 9, reach: 0 }, [['at', 256.4, -6, 1], ['walk', 284.6]])
    };
  }
  /* snow that nobody has walked on, and what is under it: nothing */
  /* where she stands and waits till he has stamped */
  var STOP = [149.7, 165.3, 187.4, 221.3, 273.6];
  var LID = [[24, 12, 27], [75, -3, 98], [136, -9, 139], [151, -9, 154], [222, -1, 225]];
  /* what the prints tell, when the light comes by: [track, column, what he thinks, a picture] */
  var CLUE = [['main', 32, 'Somebody sat down.', 'seat'], ['main', 42, 'Somebody sat on somebody.', 'seats'], ['main', 72.6, 'They all stop. Right here.', 0], ['side', 47.4, 'Somebody ate a cookie up here. ALONE.', 'crumbs'], ['hub', 101, 'And here she tipped them out.', 'heap'], ['mid', 102, 'Nineteen people sat down. And had SOUP?', 'soup'], ['neu', 149.2, 'She stood here. For a long time.', 0], ['neu', 183, 'Oof.', 'angel']];

  /* ---- THE OLDEST TRACK: a run of ice, right round the house ---- */
  var RUN = [[124.4, -3], [128, -2.7], [133, -1], [138, 2.6], [140.6, 7], [138, 10.6], [131, 11.6], [122, 9.6], [113, 10.8], [105, 9.2], [99.6, 10.8], [96.6, 8.6], [95.8, 3], [96, -2], [97, -5.6], [99.4, -6.4], [101.8, -3]], PATH = [];
  (function () { var i, u, a, b, c, d, f = function (k) { return RUN[Math.max(0, Math.min(RUN.length - 1, k))]; }, last = null, acc = 0; for (i = 0; i < RUN.length - 1; i++) for (u = 0; u < 1; u += .005) { a = f(i - 1); b = f(i); c = f(i + 1); d = f(i + 2); var p = [0, 1].map(function (k) { return T * .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u); }); if (!last) { PATH.push(p); last = p; continue; } acc += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; if (acc >= 4) { PATH.push(p); acc = 0; } } })();
  var pathAt = function (s) { var k = F.clamp(s / 4, 0, PATH.length - 1.01), i = Math.floor(k), u = k - i, a = PATH[i], b = PATH[i + 1] || a; return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0])]; }, LONG = (PATH.length - 1) * 4;

  /* ---- THE PRINTS, drawn from a bit above. A boot: sole and heel ---- */
  var SOLE = {
    12: ['.ooo.oooooooo.', 'o###oo########o', 'o###oo########o', 'o###o.oo######o', '.ooo...ooooooo.'],
    10: ['.oo.oooooo.', 'o##o######o', 'o##o######o', 'o##ooo###o.', '.oo...ooo..'],
    7: ['.o.oooo.', 'o#o####o', 'o#oo##o.', '.o..oo..']
  };
  function boot(w, col, on, fl) {
    var big = w > 12, H = big ? 15 : 7;
    return F.pic('bt' + w + col + (on ? 1 : 0) + (fl ? 'f' : ''), w + 3, H + 1, function (g) {
      var p = COL[col], R = F.R, k, a = on ? p[1] : '#1c2a5c', b = on ? p[0] : '#3a4e90', o = on ? '#22305e' : '#0c1228', q = Math.max(3, Math.round(w * .3)), x1 = q + 2, W = w - q - 1;
      if (big) { F.oval(g, '#1c2a5c', w - 17, 7, 17, 7); F.oval(g, '#1c2a5c', 8, 7, 8, 6); F.oval(g, on ? '#46609c' : '#24346a', w - 17, 8, 15, 6); F.oval(g, on ? '#46609c' : '#24346a', 8, 8, 6, 5); F.oval(g, on ? '#7c9cd8' : '#2c3d78', w - 17, 10, 13, 4); F.oval(g, on ? '#7c9cd8' : '#2c3d78', 8, 10, 5, 3); for (k = 0; k < 5; k++) R(g, a, w - 29 + k * 6, 6, 2, 7); R(g, a, 4, 7, 9, 2); if (on) { for (k = -15; k < 16; k++) R(g, b, w - 17 + k, 8 + Math.round(6 * Math.sqrt(1 - k * k / 260)), 1, 1); for (k = -6; k < 7; k++) R(g, b, 8 + k, 8 + Math.round(5 * Math.sqrt(1 - k * k / 50)), 1, 1); } return; }
SOLE[w > 11 ? 12 : w > 8 ? 10 : 7].forEach(function (row, y, A) { y = fl ? A.length - 1 - y : y; for (k = 0; k < row.length; k++) if (row[k] !== '.') R(g, row[k] === 'o' ? o : row[k] === 't' ? F.mix(a, '#22305e', .55) : y > 1 ? b : a, k, y, 1, 1); });
    }, true);
  }
  function paw(on) { return F.pic('paw' + on, 11, 8, function (g) { F.oval(g, on ? '#2c1c5c' : '#0c1228', 5, 4, 5, 4); F.oval(g, on ? COL.round[1] : '#24346a', 5, 4, 4, 3); F.oval(g, on ? COL.round[0] : '#3a4e90', 5, 5, 3, 1); }, true); }
  function drawPrint(g, tr, q, ox, near, glow) {
    var on = q.lit > 0, a = on ? 1 : near, col = tr.col || tr.id, x = Math.round(q.x - ox), y = Math.round(q.y + (tr.off || 0)), d = q.d < 0 ? -1 : 1, k, pop = on && F.B.frame >= q.lit ? Math.max(0, 8 - (F.B.frame - q.lit)) : 0, one = function (dx, dy, fl) { var c = tr.id === 'round' ? paw(on ? 1 : 0) : boot(tr.w, col, on, fl == null ? q.i % 2 : fl); if (d < 0) F.flip(g, x - dx, y + dy, -1, function (g) { g.drawImage(c, -(c.width >> 1), 0); }); else g.drawImage(c, Math.round(x + dx - c.width / 2), y + dy - (pop >> 1)); };
    if (a <= .02) return; if (glow) { if (!on || F.B.lite && !pop || q.i % 4 && !pop) return; F.B.glowDisc(x, y + 4, tr.big ? 44 : 15 + pop, tr.id === 'round' ? 'rgba(190,120,255,.7)' : tr.id === 'old' ? 'rgba(120,150,255,.6)' : col === 'neu' ? 'rgba(255,220,110,.6)' : tr.big ? 'rgba(255,170,100,.6)' : 'rgba(120,250,220,.5)', .5 + pop / 16); return; } g.globalAlpha = a;
    if (tr.big) one(0, 0);
    else if (q.a) { g.save(); g.translate(x - 5, y); g.rotate(-1.57); g.drawImage(boot(tr.w, col, on), -6, q.i % 2 ? -6 : 2); g.restore(); }
    else if (tr.rows === 2) { if (q.two) { one(0, -1, 1); one(1, 4, 0); one(0, 10, 0); } else { one(-3, q.i % 2 * 3); one(5, 9 + q.i % 2 * 2); } }
    else if (tr.near) { if (q.two) { one(-5, 8); one(6, 10); } else one(0, q.i % 2 ? 11 : 8); }
    else { if (q.two) { one(0, -1, 1); one(1, 4, 0); } else one(0, q.i % 2 ? 0 : 3); }
    g.globalAlpha = 1;
  }
  var pics = {
    seat: function (g, x, y) { for (var i = -1; i < 2; i += 2) { F.oval(g, '#22305e', x + i * 6, y + 7, 7, 6); F.oval(g, '#2fa89c', x + i * 6, y + 7, 6, 5); F.oval(g, '#8ff4e0', x + i * 6, y + 9, 4, 2); } },
    seats: function (g, x, y) { pics.seat(g, x, y); pics.seat(g, x + 7, y - 6); },
    angel: function (g, x, y) { F.oval(g, '#22305e', x, y + 7, 17, 7); F.oval(g, '#e89a28', x, y + 7, 15, 6); for (var i = -1; i < 2; i += 2) { F.oval(g, '#e89a28', x + i * 9, y + 5, 11, 3); F.oval(g, '#ffe680', x + i * 9, y + 6, 8, 2); } F.oval(g, '#ffe680', x, y + 8, 8, 4); F.disc(g, '#e89a28', x - 3, y + 6, 1); F.disc(g, '#e89a28', x + 3, y + 6, 1); },
    crumbs: function (g, x, y) { pics.seat(g, x, y); for (var i = 0; i < 7; i++) F.R(g, i % 2 ? '#c88a54' : '#8a5638', x - 14 + i * 5, y + 1 + i * 3 % 5, 2, 2); F.R(g, '#d89c68', x + 14, y, 5, 4); },
    heap: function (g, x, y) { for (var i = 0; i < 14; i++) { g.save(); g.translate(x - 22 + i * 3.4, y + 2 + i * 5 % 8); g.rotate(i * 1.7); g.drawImage(boot(10, 'main', 1), -4, -2); g.restore(); } },
    soup: function (g, x, y) { for (var i = 0; i < 6; i++) pics.seat(g, x - 34 + i * 17, y + i % 2 * 2); for (i = 0; i < 5; i++) { F.oval(g, '#c86a3c', x - 26 + i * 17, y - 2, 4, 2); F.oval(g, '#ffb070', x - 26 + i * 17, y - 2, 2, 1); } }
  };

  F.SHELF.toe = function (g, x, y, l, r) { F.R(g, '#5c3c54', x, y + 2, T, 5); F.R(g, '#94647c', x, y + 2, T, 2); };

  /* ---- RUNNING IT ---- */
  function light(M, tr, i) {
    var q = tr.p[i], S = M.s; if (!q || q.lit) return 0; q.lit = F.B.frame; if (i % 3 === 0 || q.two || tr.big) F.paint(M, q.x, q.y - 12, tr.big ? 70 : 46);
    M.finds.forEach(function (o) { if (!o.lit && Math.abs(o.x - q.x) < 46 && Math.abs(o.y - 12 - q.y) < 60) F.found(M, o, null); });
    CLUE.forEach(function (k) { if (k[0] === tr.id && !k.on && Math.abs(k[1] * T - q.x) < 9) { k.on = F.B.frame; k.y = q.y - 44; } }); return 1;
  }
  var TUNE = [67, 64, 67, 64, 69, 67, 64, 65, 62, 65, 62, 67, 65, 62, 67, 64];
  function tok(M, tr, i) { var S = M.s, n = S.tok++; if (tr.big) { F.tone(65, .5, 'sine', .2, 40); F.tone(130, .3, 'triangle', .1, 70); F.B.shake(2); return; } if (n % 2 === 0) F.chime(TUNE[(n >> 1) % 16] + (tr.id === 'old' ? -12 : tr.id === 'neu' ? 12 : 0), .6); F.tone(420, .03, 'square', .018, 200); }
  /* a stamp on a print: the light runs along, both ways, but far only onwards */
  function runs(M, x, y, much) {
    var S = M.s, any = 0; Object.keys(S.tr).forEach(function (id) { var tr = S.tr[id], b = -1, d = 15; if (id === 'round' || !tr.reach) return; tr.p.forEach(function (q, i) { var e = Math.hypot(q.x - x, (q.y - y) * 1.6); if (e < (tr.big ? 30 : d)) { d = e; b = i; } }); if (b < 0 && id === 'big' && x > 71 * T && x < 75 * T && y < -40 && S.tr.main.p[S.tr.main.p.length - 1].lit) { S.wantBig = 1; } if (b < 0) return; any++; if (id === 'neu' && S.race) { hers(M, b, much); return; } var step = tr.step || 17, n = Math.round(tr.reach * T * (much || 1) * (F.B.easy ? 1.3 : 1) / step); var last = tr.p.length - 1; if (id === 'neu') while (last > b && tr.p[last].x > 149.7 * T) last--; S.go.push({ tr: tr, i: b, to: Math.min(last, b + n), d: 1, w: 0 }); S.go.push({ tr: tr, i: b, to: Math.max(0, b - Math.round(6 * T / step)), d: -1, w: 0, mute: 1 }); }); return any;
  }
  /* a stamp on one of her prints, after she has come by: she runs ahead; or, further back: what he missed in them glows once more */
  function hers(M, b, same) {
    var S = M.s, r = S.r, tr = S.tr.neu; if (b > r.i + 2) return; if (S.race === 3) { if (r.wait && !same) fin(M); return; }
    if (r.wait && !same && r.i - b < 10) { r.wait = 0; r.still = r.tap = 0; r.got = r.of = 0; S.race = 2; S.sent = (S.sent || 0) + 1; F.say(r.x, r.y - 26, '!', '#ffe680', 40, 16); F.tone(660, .1, 'triangle', .07, 1100); return; }
    var to = r.i; S.stops.forEach(function (i) { if (i > b && i < to) to = i; }); if (to > b) S.go.push({ tr: tr, i: b, to: to, d: 1, w: 0, wave: 1 });
  }
  function show(M, i) { M.s.hers.forEach(function (o) { if (o.i === i && !o.c.got) { o.t = F.B.easy ? 230 : 132; o.c.x = o.x; o.c.y = o.y; M.s.spark.push({ x: o.x + 3, y: o.y + 5, t: 0 }); } }); }
  function hersTick(M) {
    var S = M.s, r = S.r; S.hers.forEach(function (o) { if (o.c.got) { if (!o.g) { o.g = 1; if (o.i != null && r) { r.got = (r.got || 0) + 1; F.chime(72 + [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24][Math.min(10, r.got)], .7); } } return; } if (o.c.vader > 0 || o.up) return; if (o.t > 0) o.t--; if (!o.t || o.t < 40 && (o.t >> 2) % 2) o.c.y = 9000; else o.c.y = o.y; });
    S.spark.forEach(function (q) { q.t++; }); S.spark = S.spark.filter(function (q) { return q.t < 16; });
  }
  function goTick(M) {
    var S = M.s; S.go.forEach(function (r) {
      if (r.w > 0) { r.w--; if (r.w > 0) return; } for (var k = 0; k < (r.tr.big ? 1 : r.w ? 1 : 1); k++) { var q = r.tr.p[r.i], fresh = light(M, r.tr, r.i); if (!r.mute && fresh) tok(M, r.tr, r.i); if (r.wave) { show(M, r.i); if (r.i % 2 === 0) F.tone(420, .03, 'square', .018, 200); } if (r.tr.big) S.tub[r.i].lit = 1; if (r.i === r.to) { r.end = 1; if (r.d > 0 && r.tr.id === 'main' && r.i === r.tr.p.length - 1) { S.wantBig = 1; } return; } r.i += r.d; var n = r.tr.p[r.i]; r.w = r.tr.big ? 26 : n.jump && r.d > 0 || q.jump && r.d < 0 ? Math.round((n.jump || q.jump) * .7) : 2; if (r.w > 4 && !r.tr.big) { S.arc.push({ a: r.d > 0 ? q : n, b: r.d > 0 ? n : q, n: r.w, t: 0, d: r.d, col: r.tr.col || r.tr.id }); if (!r.mute) F.tone(500, .16, 'triangle', .04, 900); } }
    }); S.go = S.go.filter(function (r) { return !r.end; }); S.arc.forEach(function (a) { a.t++; }); S.arc = S.arc.filter(function (a) { return a.t < a.n + 200; });
    if (S.wantBig === 1) { S.wantBig = 2; S.go.push({ tr: S.tr.big, i: 0, to: 2, d: 1, w: 30 }); S.go.push({ tr: S.tr.hub, i: 0, to: S.tr.hub.p.length - 1, d: 1, w: 120 }); }
  }
  function lidAt(x, f) { for (var i = 0; i < LID.length; i++) if (x > LID[i][0] * T && x < (LID[i][2] + 1) * T && Math.abs(f - LID[i][1] * T) < 9) return i; return -1; }

  /* an awning under his feet: its middle */
  function awn(x, y) { var A = [[190, -10], [199, -7], [208, -4]], i; for (i = 0; i < 3; i++) if (x > A[i][0] * T - 6 && x < (A[i][0] + 7) * T + 6 && Math.abs(y - A[i][1] * T) < 9) return (A[i][0] + 3.5) * T; return 0; }

  F.level('20-7', {
    init: function (M) {
      CLUE.forEach(function (k) { k.on = 0; k.said = 0; k.w = null; }); var S = M.s = { t: 0, hers: [], spark: [], tr: tracks(), go: [], arc: [], tok: 0, hole: [], tub: [], chunk: [], loop: 0, seen: {} };
      CLUE.forEach(function (k) { if (k[3]) S.tr[k[0]].p.forEach(function (q) { if (Math.abs(q.x - k[1] * T) < (k[3] === 'soup' ? 42 : k[3] === 'heap' ? 26 : 17)) q.hid = 1; }); }); CLUE.forEach(function (k) { if (k[3]) S.tr[k[0]].p.forEach(function (q) { if (Math.abs(q.x - k[1] * T) < (k[3] === 'soup' ? 42 : k[3] === 'heap' ? 26 : 17)) q.hid = 1; }); }); S.tr.big.p.forEach(function (q, i) { var o = { x: q.x, y: q.y + 5, lit: 0, dip: 0 }; o.m = F.pad(M, q.x - 26, q.y + 5, 52, function (m) { m.y = o.y + o.dip; }, { home: 1, tub: i }); S.tub.push(o); });
    },
    start: function (M) { var g = F.B.gold(); if (g) { g.x = 98.2 * T; g.y = -10.4 * T; } M.s.g = g;
      var S = M.s, find = function (L, up) { L.forEach(function (q) { F.B.candles.forEach(function (c) { if (Math.abs(c.x - 5 - q[0] * T) > 1 || Math.abs(c.y - 4 - q[1] * T) > 1) return; var o = { c: c, x: c.x, y: c.y, t: 0, up: up }, d = 1e9; if (!up) S.tr.neu.p.forEach(function (z, i) { var e = Math.abs(z.x - c.x) + (z.x < c.x - 9 ? 40 : 0); if (e < d) { d = e; o.i = i; } }); S.hers.push(o); if (c.got) o.g = 1; else if (!up) c.y = 9000; }); }); }; find(HERS, 0); find(HIGH, 1);
      S.stops = STOP.map(function (c) { var b = 0; S.tr.neu.p.forEach(function (z, i, L) { if (Math.abs(z.x - c * T) < Math.abs(L[b].x - c * T)) b = i; }); return b; });
    },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, x = P.x + 5, f = P.y + P.h, X = x / T, i, k, q; S.t++; goTick(M); hersTick(M);
      /* the lid of snow: he goes right through, and leaves a hole of his own shape */
      k = lidAt(x, f); if (k >= 0 && !P.onGround && P.vy >= 0 && !M.lift && !S.ride && !P.rideM && !(k === 1 && S.tub.some(function (o) { return Math.abs(o.x - x) < 34; }))) { if (!S.hole.some(function (o) { return Math.abs(o.x - x) < 12 && o.k === k; })) { S.hole.push({ x: x, y: LID[k][1] * T, k: k }); F.say(x, f - 34, 'POOF!', '#e6f2ff', 44, 14); F.tone(160, .25, 'sine', .1, 60); for (i = 0; i < 16; i++) S.chunk.push({ x: x + (F.hash(i, S.t) % 24) - 12, y: LID[k][1] * T + 4, vx: (F.hash(i, 3) % 20 - 10) / 8, vy: -1.5 - F.hash(i, 9) % 10 / 6, r: 1 + i % 3, t: 0 }); if (!M.said[1] && k !== 1) F.soon(1); } }
      S.chunk.forEach(function (o) { o.t++; o.vy += .2; o.x += o.vx; o.y += o.vy; }); S.chunk = S.chunk.filter(function (o) { return o.t < 60; });
      S.tub.forEach(function (o) { var on = P.rideM === o.m && P.onGround; if (on && !o.on) { o.dip = 4; F.tone(110, .3, 'triangle', .1, 70); if (!o.lit) { S.go.push({ tr: S.tr.big, i: S.tub.indexOf(o), to: S.tub.indexOf(o), d: 1, w: 0 }); } } o.on = on; o.dip *= .85; });
      if (S.wantBig === 2 && !M.said[2] && S.tr.big.p[2].lit) F.soon(2);
      if (!M.said[0] && S.tr.main.p[8].lit) F.soon(0);
      /* the two heavy ones: while he stands and looks, or on the next roof; never on the sled */
      if (S.all && !S.ride && P.onGround && f < 0 && (X > 104 && X < 120 && (M.idle > 14 || S.loop && !S.no) || X > 129 && X < 160)) { F.soon(3); if (M.said[3]) F.soon(4); }
      if (S.ride && M.cq.length) S.held = (S.held || []).concat(M.cq.splice(0)); if (S.held && !S.ride && !S.no) { F.soon.apply(null, S.held); S.held = null; }
      if (X > 104.4 && X < 109 && P.onGround && f < 0) { F.soon(5, 6); S.list = 1; }
      CLUE.forEach(function (k) { var X0 = k[1] * T; if (k.on && !k.said && k.y > B.camY + 34 && B.frame - k.on > 8 && X0 > B.camX + 50 && X0 < B.camX + B.W - 70 && Math.abs(X0 - x) < 13 * T) { k.said = 1; F.say(X0, k.y - (k[1] === 149.2 ? 18 : 0), k[2], '#fff3d0', 130, 10); k.w = M.words[M.words.length - 1]; } if (k.w) { if (k.w.t >= k.w.len) k.w = null; else k.w.y = Math.max(k.w.y, B.camY + 40); } });
      /* the yellow ring lights all three */
      if (M.yel.on && !S.all) { ['old', 'mid', 'neu', 'hub'].forEach(function (id) { S.tr[id].p.forEach(function (q, i) { if (q.x < M.yel.f - 60 && q.x < 133 * T && !q.lit) light(M, S.tr[id], i); }); }); if (M.yel.done) S.all = 1; }
      ride(M, S, P, x, f, X);
      if (S.seen.mid === 1 && P.onGround && Math.abs(f + 48) < 3 && X < 112) { S.seen.mid = 2; S.loop++; if (S.loop > 1) F.soon(7); else F.soon(12); } if (f < -9.5 * T && X > 99 && X < 105 && P.onGround && !S.seen.mid) S.seen.mid = 1;
      /* the prints near him can just be seen: he has good eyes */
      if (X > 129 && X < 146 && P.onGround && f < -100 && M.said[4]) F.soon(9);
      race(M, S, P, x, f, X); finTick(M, X);
      /* the wheel */
      if (S.race === 3 && (S.fin > 50 || X > 276) && M.same && P.onGround) S.fit = 1; if (S.fit && S.ft !== 200) { S.ft = (S.ft || 0) + 1; M.same.up = S.ft > 25 && S.ft < 175 ? -Math.min(7, S.ft - 25, 175 - S.ft) : 0; if (S.ft === 60) { F.say(M.same.x, M.same.f - 36, 'SAME.', '#8fe8ff', 60); F.tone(880, .2, 'square', .03); M.same.heart = 60; F.soon(13); } }
    },
    slam: function (M, x, y) {
      var S = M.s, n, k, a = awn(x, y); if (a) { F.say(x, y - 26, 'BOINNNG!', '#ffe680', 40, 13); F.B.haptic(12); M.stamp = 1; return true; }
      n = runs(M, x, y); if (n) { M.stamp = 1; F.ring(M, x, y, { max: 3 * T, v: 4, c: '210,255,240' }); F.tone(98, .4, 'sine', .14, 49); F.tone(523, .12, 'triangle', .06, 700); F.B.haptic(12); S.n = (S.n || 0) + 1; return true; }
      if (F.B.P.rideM && F.B.P.rideM.tub != null) { M.stamp = 1; F.tone(65, .6, 'sine', .2, 40); S.wantBig = S.wantBig || 1; F.ring(M, x, y, { max: 5 * T, v: 4, c: '255,200,150' }); return true; }
      F.say(x, y - 30, 'Fff.', '#a8bce4', 44); F.tone(90, .2, 'sine', .06, 60); S.fff = (S.fff || 0) + 1; for (k = 0; k < 10; k++) S.chunk.push({ x: x + k * 3 - 15, y: y, vx: (k - 5) / 6, vy: -1.4 - k % 3 * .4, r: 1 + k % 2, t: 20 }); return true;
    },
    ring: function (M, q) { if (q.who === 'same') { q.max = 2.5 * T; runs(M, q.x, q.y + 4, .6); } },
    again: function () { }, fell: function (M) { M.s.tap = 0; },
    cam: function (M) { var S = M.s, P = F.B.P; return S.ride ? Math.max(-UPS * T, S.ry - 130) : S.race === 2 && P.x > 188 * T && P.x < 216 * T ? Math.max(-UPS * T, P.y - 78) : null; },
    lead: function (M) { var S = M.s; return S.ride ? 40 * Math.cos(S.ra) : S.race === 2 ? 58 : S.fin ? 52 : S.race === 3 ? 24 : 0; },
    sky: function (M, g, dark, ox, cy) { far(M, g, ox, dark, cy); },
    front: function (M, g, ox, dark) { ground(M, g, ox, dark); },
    mid: function (M, g, ox) {
      var S = M.s, P = F.B.P, px = P.x + 5, pf = P.y + P.h;
      Object.keys(S.tr).forEach(function (id) { var tr = S.tr[id]; if (id !== 'big') tr.p.forEach(function (q) { if (q.lit && !q.hid && F.seen(q.x - 8, 16)) drawPrint(g, tr, q, ox, 1, 1); }); });
      Object.keys(S.tr).forEach(function (id) { var tr = S.tr[id]; if (id === 'big') return; tr.p.forEach(function (q) { if (!F.seen(q.x - 8, 16)) return; if (q.lit) { if (!q.hid) drawPrint(g, tr, q, ox, 1); return; } if (id === 'round' || S.race === 2 && id === 'neu' && q.i > S.r.i) return; var d = Math.hypot(q.x - px, (q.y - pf) * 1.4); if (d < 52 && !q.hid) drawPrint(g, tr, q, ox, .9 * (1 - d / 52)); }); });
      CLUE.forEach(function (k) { if (k.on && k[3] && F.seen(k[1] * T - 40, 80)) { var tr = S.tr[k[0]], y = tr.p.reduce(function (a, q) { return Math.abs(q.x - k[1] * T) < Math.abs(a.x - k[1] * T) ? q : a; }).y; g.drawImage(F.pic('clue' + k[3], 120, 40, function (g) { pics[k[3]](g, 60, 16); }, true), Math.round(k[1] * T - ox) - 60, y - 16); } });
      S.arc.forEach(function (a) { arcDraw(M, g, a, ox); });
      S.go.forEach(function (r) { if (r.mute || r.tr.big || r.w > 4) return; var q = r.tr.p[r.i]; if (F.seen(q.x, 1)) { F.B.glowDisc(q.x - ox, q.y, 20, 'rgba(255,255,230,.9)', .9); F.R(g, '#ffffff', q.x - ox - 2, q.y - 3, 5, 5); } });
      S.chunk.forEach(function (o) { F.disc(g, o.t % 2 ? '#ffffff' : '#bcd6f8', o.x - ox, o.y, o.r); });
      S.spark.forEach(function (q) { for (var i = 0; i < 6; i++) { var a = i * 1.05 + .3; F.R(g, i % 2 ? '#ffe680' : '#ffffff', q.x - ox + Math.cos(a) * q.t * .9, q.y + Math.sin(a) * q.t * .9, 2, 2); } });
      finDraw(M, g, ox); if (S.r && !S.r.gone) runner(M, g, S.r, ox);
    },
    over: function (M, g, ox) {
      var S = M.s, P = F.B.P, X = (P.x + 5) / T, sn = F.B.seen || [0, F.B.W], cy = Math.round(F.B.camY), i;
      if (S.ride) { sled(g, S, ox); }
      if (!S.n && (S.fff || X > 9) && X > 9.5 && P.onGround && M.idle > 30) F.keyTag(g, P.x + 5 - ox, P.y - 26, 'then ▼', 'JUMP');
      if (S.r && S.r.wait && !S.fin && !M.lift && P.onGround && M.idle > (S.sent > 1 && S.race < 3 ? 70 : 34) && Math.abs(P.x + 5 - S.r.x) < 7 * T) F.keyTag(g, P.x + 5 - ox, P.y - 26, 'then ▼', 'JUMP');
      if (S.list && Math.abs(X - 106.4) < 2.4 && P.onGround && P.y < 0 && !S.ride) { S.lt = Math.min(12, (S.lt || 0) + 1); } else S.lt = Math.max(0, (S.lt || 0) - 1);
      if (S.lt) { var w = Math.min(268, sn[1] - sn[0] - 12), x = Math.round((sn[0] + sn[1]) / 2 - w / 2), y = cy + 43 - (12 - S.lt) * 6 - Math.round(F.B.VT * .12), small = w < 250, L = ['1. STAY WHERE YOU ARE.', '2. WHEN YOU SEE THE LIGHT, PUT YOUR HAND UP.', '3. THEN IT GOES DING, AND WE COME AND GET YOU.']; if (small) L = ['1. STAY WHERE YOU ARE.', '2. WHEN YOU SEE THE LIGHT,', '    PUT YOUR HAND UP.', '3. THEN IT GOES DING,', '    AND WE COME AND GET YOU.']; var H = L.length * 13 + 9; F.R(g, F.O, x - 2, y - 2, w + 4, H + 4); F.R(g, '#fff6e0', x, y, w, H); F.R(g, '#ff9a3c', x, y, w, 3); F.R(g, 'rgba(180,220,255,.35)', x + w - 40, y, 18, H); g.save(); g.font = "700 9px 'Pixelify Sans', monospace"; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#3a2440'; for (i = 0; i < L.length; i++) g.fillText(L[i], x + 8, y + 12 + i * 13); g.restore(); }
    },
    look: function (M) { var S = M.s; return { s: { n: S.n || 0, fff: S.fff || 0, ride: S.ride ? 1 : 0, rs: Math.round(S.rs || 0), loop: S.loop, race: S.race || 0, wait: S.r && S.r.wait ? 1 : 0, sent: S.sent || 0, got: S.hers.filter(function (o) { return o.c.got; }).length + '/' + S.hers.length, fin: S.fin || 0, ht: S.hillT || 0, br: S.breath || 0, rx: S.r ? +(S.r.x / T).toFixed(1) : 0, big: S.tr.big.p.map(function (q) { return q.lit ? 1 : 0; }).join(''), holes: S.hole.length, lit: Object.keys(S.tr).map(function (k) { return k + S.tr[k].p.filter(function (q) { return q.lit; }).length + '/' + S.tr[k].p.length; }).join(' '), gold: S.g ? [S.g.x, S.g.y, S.g.got] : 0 } }; }
  });

  /* ---- the ride on the oldest track ---- */
  function ride(M, S, P, x, f, X) {
    var B = F.B; if (S.no > 0) S.no--;
    if (!S.ride) { if (P.onGround && !P.dead && !M.lift && !S.no && Math.abs(f + 48) < 3 && X > 124.2 && X < 126.5) { S.ride = 1; S.rs = 0; S.rv = 2.2; S.hop = 0; S.hv = 0; F.say(x, f - 30, 'WHOA!', '#fffbe0', 50, 14); F.tone(300, .4, 'triangle', .08, 800); } else return; }
    S.rv = Math.min(B.easy ? 4.2 : 5, S.rv + .05); var a = pathAt(S.rs); S.rv += Math.sin(a[2]) * .05; S.rs += S.rv; a = pathAt(S.rs); S.ra = a[2]; if (B.input.jump && !S.hop && !S.hv && !S.jd) { S.hv = 5.4; S.hop = .1; F.tone(420, .12, 'triangle', .06, 760); } S.jd = B.input.jump; if (S.hop > 0) { S.hop += S.hv; S.hv -= B.input.jump ? .22 : .4; if (S.hop <= 0) { S.hop = 0; S.hv = 0; F.tone(140, .1, 'triangle', .08, 90); } }
    S.ry = a[1]; P.x = a[0] - 5 + Math.sin(a[2]) * 0; P.y = a[1] - P.h - S.hop - 4; P.vx = P.vy = 0; P.slam = null; P.onGround = false; P.rideM = null; P.face = Math.cos(a[2]) < -.2 ? -1 : 1; M.safe = { x: P.x, y: P.y }; P.vy = 0;
    if (S.t % 3 === 0) { F.paint(M, a[0], a[1] - 8, 54); B.dust(a[0], a[1], 1, 'rgba(255,255,255,.9)'); } if (S.t % 8 === 0) F.tone(180 + S.rv * 30, .08, 'sawtooth', .012, 140); S.tr.old.p.forEach(function (q, i) { if (!q.lit) light(M, S.tr.old, i); });
    M.finds.forEach(function (o) { if (!o.lit && Math.hypot(o.x - a[0], o.y - 12 - a[1]) < 70) F.found(M, o, null); });
    if (S.rs >= LONG - 6) { S.ride = 0; S.no = 90; M.safe = { x: 103 * T, y: -3 * T - P.h }; P.vy = -4; P.vx = 2; S.loop++; F.say(x, f - 34, 'POMF!', '#e6f2ff', 40); B.dust(x, -48, 12, 'rgba(255,255,255,.95)'); F.tone(120, .3, 'sine', .12, 60); if (S.loop === 1) F.soon(12); else F.soon(7); }
  }
  function sled(g, S, ox) { var a = pathAt(S.rs); g.save(); g.translate(Math.round(a[0] - ox), Math.round(a[1] - S.hop - 3)); g.rotate(S.ra); F.R(g, F.O, -12, -3, 25, 6); F.R(g, '#d8504a', -11, -2, 22, 3); F.R(g, '#ff9080', -11, -2, 22, 1); F.R(g, '#8a2c3c', -11, 1, 23, 1); g.restore(); }

  /* ---- HER STEPS, as they were that evening ---- */
  function race(M, S, P, x, f, X) {
    var tr = S.tr.neu, B = F.B, r = S.r, i, q; if (!S.race) { if (X > 146.5 && f < -8 * T && P.onGround) { var i0 = 0; for (i = 0; i < tr.p.length; i++) if (tr.p[i].x < 149.6 * T) i0 = i; S.race = 1; S.r = { i: i0, x: tr.p[i0].x, y: tr.p[i0].y, t: 0, tap: 0, u: 0, wait: 1, still: 0, got: 0 }; for (i = i0 - 14; i <= i0; i++) light(M, tr, i); F.soon(8); } return; }
    if (S.race === 1) r.t++; if (r.trip > 1) { r.trip--; return; } if (S.fin) return;
    /* she waits: a foot that taps. He has jumped on without her? Then she comes after him */
    if (r.wait) { r.still++; if (r.still > 30) { r.tap = (r.still >> 3) % 2; if (r.still % 16 === 0 && F.seen(r.x, 1)) F.tone(500, .03, 'square', .018, 260); } if (S.race !== 3 && P.onGround && x > r.x + 34) hers(M, r.i); return; }
    var lead = r.x - x, calm = S.race === 3, v = calm ? F.clamp((44 - lead) * .08, 0, 2.6) : F.clamp(3 + (80 - lead) * .035, B.easy ? 2 : 2.7, 4.8);
    var n = tr.p[r.i + 1]; if (!n) return; if (n.jump) { if (!r.u) { F.tone(480, .12, 'triangle', .035, 820); if (!calm && r.i % 3 === 0) F.say(r.x, r.y - 20, 'hup!', '#ffe680', 26, 9); } r.u += v / 3 / n.jump; if (r.u < 1) { var u = r.u; r.x = n.fx + (n.x - n.fx) * u; r.y = n.fy + (n.y - n.fy) * u; r.up = Math.sin(u * 3.14) * (n.y > n.fy + 30 ? 30 : 40); return; } r.u = 0; r.up = 0; F.tone(200, .1, 'triangle', .06, 110); B.dust(n.x, n.y, 7, 'rgba(255,255,255,.95)'); for (i = 0; i < 7; i++) S.chunk.push({ x: n.x + i * 4 - 12, y: n.y, vx: (i - 3) / 5, vy: -1.2, r: 1 + i % 2, t: 20 }); F.paint(M, n.x, n.y - 6, 60); }
    else { r.x += v; r.y = n.y; if (r.x < n.x) return; }
    r.i++; r.x = n.x; r.y = n.y; light(M, tr, r.i); show(M, r.i); if (S.stops.indexOf(r.i) >= 0) { r.wait = 1; r.still = 0; if (S.race === 2) F.tone(660, .1, 'triangle', .05, 880); } if (!r.trip && r.x > 182.4 * T) { r.trip = 42; F.tone(300, .3, 'triangle', .07, 120); B.dust(r.x, r.y, 14, 'rgba(255,255,255,.95)'); } F.paint(M, n.x, n.y - 12, 50); tok(M, tr, r.i);
    if (S.race === 2 && r.x > 247 * T) { S.race = 3; F.chime(84, 1); F.soon(14); }
    if (S.race === 3) { q = S.tr.round.p; for (i = 0; i < q.length; i++) if (!q[i].lit && q[i].x <= r.x + 4) { light(M, S.tr.round, i); if (i === 0) { F.chime(72, 1); F.chime(79, 1); F.say(q[0].x, q[0].y - 22, 'tup.', '#e4b8ff', 60, 11); B.haptic(10); F.soon(10); } } if (r.x > 265 * T) F.soon(11); }
  }

  /* nobody is there: only where she sets her feet. A small light, and the snow that jumps */
  function runner(M, g, r, ox) { if (!F.seen(r.x - 20, 40)) return; var x = Math.round(r.x - ox), y = Math.round(r.y - (r.up || 0)), S = M.s; F.B.glowDisc(x, y - 4, 22, 'rgba(255,226,120,.8)', .7 + .2 * Math.sin(M.t / 5)); if (r.trip > 1) return; if (r.up > 2 || r.tap) { var c = boot(12, 'neu', 1); g.drawImage(c, x - 9, y - (r.tap ? 5 : 2)); g.drawImage(c, x + 1, y - (r.tap ? 0 : 5)); } for (var i = 0; i < 4; i++) { var a = M.t / 12 + i * 1.57; F.R(g, '#fff6c0', x + Math.cos(a) * 9, y - 12 + Math.sin(a * 1.3) * 8, 1, 1); } }
  function arcDraw(M, g, a, ox) { var i, n = 9, c = COL[a.col][0]; if (!F.seen(Math.min(a.a.x, a.b.x), Math.abs(a.a.x - a.b.x))) return; for (i = 1; i < n; i++) { var u = i / n, v = a.d > 0 ? u : 1 - u; if (v * a.n > a.t) continue; var x = a.a.x + (a.b.x - a.a.x) * u - ox, y = a.a.y + (a.b.y - a.a.y) * u - Math.sin(u * 3.14) * 34; g.globalAlpha = F.clamp((a.n + 200 - a.t) / 120, 0, 1) * .8; F.R(g, c, x - 1, y - 1, 2, 2); } g.globalAlpha = 1; if (a.t < a.n) { var k = a.t / a.n; if (a.d < 0) k = 1 - k; F.B.glowDisc(a.a.x + (a.b.x - a.a.x) * k - ox, a.a.y + (a.b.y - a.a.y) * k - Math.sin(k * 3.14) * 34, 16, 'rgba(255,255,230,.9)', .9); } }

  /* ---- THE SNOW: lids with nothing under them, bathtubs, and the run of ice ---- */
  function ground(M, g, ox, dark) {
    var S = M.s, R = F.R, i, x, y;
    LID.forEach(function (L, n) { var W = (L[2] + 1 - L[0]) * T, x0 = L[0] * T; if (!F.seen(x0, W)) return; var H = S.hole.filter(function (o) { return o.k === n; }); g.drawImage(lidPic(S, L, n, dark, H, W), Math.round(x0 - ox), L[1] * T - 4); });
    S.tub.forEach(function (o) { if (!F.seen(o.x - 34, 68)) return; x = Math.round(o.x - ox); y = Math.round(o.y + o.dip); if (dark) return; R(g, '#5f82c4', x - 29, y - 5, 58, 16); R(g, '#8cb0e6', x - 29, y - 6, 58, 13); F.oval(g, '#e6f2ff', x, y - 3, 30, 4); F.oval(g, '#bcd6f8', x, y - 2, 27, 3); for (i = 0; i < 6; i++) R(g, '#dcecff', x - 24 + i * 9, y + 9, 2, 3 + i * 3 % 5); if (o.lit) g.drawImage(boot(52, 'big', 1), x - 27, y - 11); });
    if (F.seen(88 * T, 56 * T)) g.drawImage(runPic(dark), Math.round(88 * T - ox), -9 * T);
    if (!dark) BAND.forEach(function (b, n) { if (F.seen(b[0] * T, (b[1] - b[0]) * T)) g.drawImage(bandPic(b, n), Math.round(b[0] * T) - Math.round(ox), b[2] * T - 3); });
  }
  /* (painted once; the snow lids again when somebody has gone through) */
  function lidPic(S, L, n, dark, H, W) {
    return F.pic('lid' + n + (dark ? 'd' : '') + H.map(function (o) { return Math.round(o.x); }).join('.'), W, 48, function (g) {
      for (var X = 0; X < W; X++) {
        var x = L[0] * T + X, R = F.R, y0 = 4; if (H.some(function (o) { return Math.abs(o.x - x) < 9 - (F.hash(x, 3) % 3); })) continue; var u = X / W, w = Math.sin(x * .11) > .3 ? 2 : 1, th = Math.round(9 + 3 * Math.sin(x * .31) + 2 * Math.sin(x * .73) - (n === 1 ? -3 : 3 * Math.sin(u * 3.14)));
        if (dark) { R(g, '#0b1024', X, y0 - w, 1, 40); R(g, '#1c2852', X, y0 - w, 1, 1); R(g, '#0f1732', X, y0 - w + 1, 1, 2); continue; }
        if (n === 1 && S.tub.some(function (o) { return Math.abs(o.x - x) < 29; })) continue; R(g, '#8cb0e6', X, y0 - w, 1, th + 1); R(g, '#c8dcfa', X, y0 - w, 1, th - 2); R(g, '#eef6ff', X, y0 - w, 1, Math.max(1, th - 6)); if (x % 7 === 0 && th > 9) R(g, '#dcecff', X, y0 + th, 1, 3);
      }
    }, true);
  }
  function runPic(dark) {
    return F.pic('oldrun' + (dark ? 1 : 0), 56 * T, 24 * T, function (g) {
      var R = F.R, i, k, pass; for (pass = 0; pass < 3; pass++) for (i = 0; i < PATH.length; i++) { var x = Math.round(PATH[i][0] - 88 * T), y = Math.round(PATH[i][1] + 9 * T); if (pass === 0) R(g, dark ? '#0e1632' : '#5f82c4', x - 3, y - 2, 7, 11); else if (pass === 1) R(g, dark ? '#18244c' : '#bcd6f8', x - 3, y - 2, 6, 5); else { R(g, dark ? '#24346a' : '#f4faff', x - 2, y - 2, 5, 2); if (!dark && i % 3 === 0) { k = i / 3 % 2; R(g, k ? '#6c88f0' : '#4860d8', x - 1, y + (k ? 3 : 1), 4, 2); } if (!dark && i % 26 === 0) R(g, '#6a4a3c', x - 1, y + 8, 3, 7); } }
    }, true);
  }
  var BAND = [[9.4, 23.9, 12], [28.1, 36.9, 12], [37, 39, 9], [39.1, 44.9, 12], [47, 51, 10], [53, 57, 8], [59, 65, 6], [46, 50, 3], [51, 53, 5], [65.1, 74.9, -3], [99.1, 103.6, -3, 24], [103.6, 124.9, -3, 34], [112, 115, -6], [107, 111, -9], [100, 105, -10], [116, 120, -6], [122, 126, -8], [128.1, 135.9, -9], [140.1, 150.9, -9], [155.1, 159.9, -8], [160, 162, -11], [162.1, 165.9, -8], [168, 171, -10], [173, 176, -12], [178.1, 187.9, -13], [217.1, 221.9, -1], [226.1, 233.9, -1], [236, 239, -3], [241, 244, -5], [246.1, 285.9, -6, 25]];
  function bandPic(b, n) {
    var a = Math.round(b[0] * T), W = Math.round(b[1] * T) - a, th = b[3] || 17; return F.pic('band' + n, W, th + 10, function (g) {
      for (var X = 0; X < W; X++) { var x = a + X, y = 3, e = Math.min(X, W - 1 - X), h = th + Math.round(1.6 * Math.sin(x * .19) + 1.2 * Math.sin(x * .47)) - (e < 3 ? 6 - e * 2 : 0), R = F.R; R(g, '#7c9cd8', X, y - 1, 1, h + 2); R(g, '#c0d4f6', X, y - 1, 1, h); R(g, '#dbe8fc', X, y - 1, 1, Math.min(h - 2, 9)); if (th > 20) { R(g, '#a4bce8', X, y + 18, 1, h - 19); if (th > 30) { R(g, '#8cacdf', X, y + 8 + (x >> 4) % 2, 1, 1); R(g, '#7c9cd8', X, y + 18, 1, 1); } } R(g, '#ffffff', X, y - 2 + (Math.sin(x * .11) > .3 ? 0 : 1), 1, 2); }
    }, true);
  }
  /* far behind, a hill as big as a town, and somebody has gone round and round it. It is small at first; he comes nearer all the time. hillPt: a point of the way round it, u = 0 at its foot, 1 on its top */
  var hillPt = function (u) { var a = u * 6.283 * 4.5 + .6, w = 122 * Math.pow(1 - u, .85) + 9; return [Math.cos(a) * w, 146 - 132 * u + Math.sin(a) * w * .12, Math.sin(a) > -.3 ? 1 : 0]; };
  function hillAt(M, ox, cy) { var p = F.clamp(ox / (262 * T), 0, 1), S = M.s, b = S.breath ? Math.sin(Math.min(1, S.breath / 130) * 3.14) : 0; return { x: 372 - 24 * p, y: cy + 112 - 112 * p - cy * .11 - b * 9, s: .36 + .74 * p, k: 1 + b * .055 }; }
  function far(M, g, ox, dark, cy) {
    var H = hillAt(M, ox, cy), k = F.clamp(M.glow * 1.1, 0, 1), c = F.pic('hill' + (dark ? 1 : 0), 480, 420, function (g) {
      var i, w, u, s, X = 240; for (i = 0; i < 420; i++) { u = Math.min(1, i / 170); w = Math.round((16 + 144 * Math.pow(i / 170, i < 170 ? .8 : .45) + 3 * Math.sin(i * .2)) * (i < 16 ? Math.sqrt(1 - Math.pow(1 - i / 16, 2)) * .98 + .02 : 1)); if (dark) { F.R(g, '#0a1026', X - w, i, w * 2, 1); F.R(g, '#1a2650', X - w, i, 2, 1); continue; } F.R(g, F.mix('#8cc4d8', '#2c6c8c', .1 + u * .75), X - w, i, w * 2, 1); F.R(g, F.mix('#5c9cb8', '#235a7a', .1 + u * .8), X - w * .2 + 5 * Math.sin(i * .11), i, w * 1.2, 1); F.R(g, F.mix('#2c6888', '#174766', u), X + w * .3 + 6 * Math.sin(i * .13), i, w * .7, 1); F.R(g, F.mix('#e4f4fc', '#6cb0c4', u), X - w, i, 4, 1); }
      if (!dark) F.oval(g, '#e4f4fc', X - 5, 5, 13, 3); if (!dark) for (i = 0; i < 900; i++) { s = hillPt(i / 900); if (s[2]) { F.R(g, 'rgba(14,52,86,.55)', X + s[0], s[1] + 1, 2, 3); F.R(g, 'rgba(190,226,240,.35)', X + s[0], s[1] + 4, 2, 1); } }
    }, true);
    g.imageSmoothingEnabled = true; g.drawImage(c, Math.round(H.x - 240 * H.s), Math.round(H.y), Math.round(480 * H.s), Math.round(420 * H.s * H.k)); g.imageSmoothingEnabled = false;
    if (!dark) for (var i = 0; i < 60; i++) { if (i / 60 > k) break; var q = hillPt(i / 60); if (q[2]) F.R(g, i % 4 ? '#ffe680' : '#fffbe0', H.x + q[0] * H.s, H.y + q[1] * H.s * H.k, 2, 1); }
  }

  /* ---- THE LAST STAMP: the two of them go on, hand in hand, over the edge of the roof and round and round the hill, up to the top. And the hill... ---- */
  var EDGE = [284.6 * T, -6 * T];
  function fin(M) { var S = M.s, r = S.r; if (S.fin) return; S.fin = 1; if (r) r.wait = r.tap = 0; F.tone(660, .1, 'triangle', .07, 1100); if (r) F.say(r.x, r.y - 26, '!', '#ffe680', 40, 16); }
  function finTick(M, X) {
    var S = M.s, r = S.r, B = F.B, i, H, q, n; if (!S.fin) { if (B.L.cleared || X > 279) fin(M); if (!S.fin) return; } n = B.L.cleared ? 2 : 1;
    while (n--) {
      S.fin++; if (r && r.x < EDGE[0] - 4) { r.x += 4.4; r.y = EDGE[1]; r.up = Math.abs(Math.sin(S.fin / 4)) * 5; ['neu', 'round'].forEach(function (id) { S.tr[id].p.forEach(function (q, i) { if (!q.lit && q.x <= r.x + 4) { light(M, S.tr[id], i); tok(M, S.tr[id], i); } }); }); S.hillT = 0; continue; }
      if (r) r.gone = 1; S.hillT = (S.hillT || 0) + 1; i = S.hillT; if (i === 1) F.tone(480, .4, 'triangle', .06, 900); H = hillAt(M, Math.round(B.camX), Math.round(B.camY));
      if (i > 34 && i <= 194) { q = hillPt((i - 34) / 160); if (i % 3 === 0 && q[2]) F.paint(M, B.camX + H.x + q[0] * H.s, B.camY + (H.y - B.camY) + q[1] * H.s * H.k, 40); if (i % 10 === 0) F.chime(TUNE[(i / 10 - 4) % 16 | 0] + (i > 110 ? 12 : 0), .7); }
      if (i === 195) { F.ring(M, B.camX + H.x, H.y + 8, { max: 24 * T, v: 4.2, c: '255,226,120' }); F.chime(84, 1); F.chime(91, 1); F.chime(96, .7); B.haptic(20); }
      if (i > 262 && (S.breath || 0) < 400) { S.breath = (S.breath || 0) + 1; if (S.breath === 1) { F.tone(70, 2.4, 'sine', .16, 48); F.say(B.camX + H.x, H.y + 60, 'Hhhhhhhhh.', '#cfe8f4', 120, 14); } if (S.breath === 46) F.soon(15); if (S.breath < 60 && S.breath % 5 === 0) for (q = 0; q < 2; q++) S.chunk.push({ x: B.camX + H.x + (F.hash(i, q) % 200 - 100) * H.s, y: H.y + 40 + F.hash(q, i) % 60, vx: 0, vy: -.4, r: 1, t: 10 }); }
    }
  }
  function finDraw(M, g, ox) {
    var S = M.s, i = S.hillT || 0, H, q, k, u, x, y, px = function (x, y, n) { F.R(g, '#ffe680', x - 3, y, 3, 2); F.R(g, '#d08cff', x + 1, y + 1, 2, 2); }; if (!i) return; H = hillAt(M, ox, Math.round(F.B.camY)); q = hillPt(0); var x1 = H.x + q[0] * H.s, y1 = H.y + q[1] * H.s * H.k, x0 = EDGE[0] - ox, y0 = EDGE[1], floor = EDGE[1] - 4;
    for (k = 0; k <= 9; k++) { u = k / 9; if (u * 34 > i) break; px(x0 + (x1 - x0) * u, Math.min(floor, y0 + (y1 - y0) * u) - Math.sin(u * 3.14) * 40); }
    for (k = 0; k < 130; k++) { u = k / 130; if (34 + u * 160 > i) break; q = hillPt(u); y = H.y + q[1] * H.s * H.k; if (q[2] && y < floor) px(Math.round(H.x + q[0] * H.s), Math.round(y)); }
    if (i < 34) { u = i / 34; x = x0 + (x1 - x0) * u; y = y0 + (y1 - y0) * u - Math.sin(u * 3.14) * 40; } else { q = hillPt(Math.min(1, (i - 34) / 160)); if (!q[2]) return; x = H.x + q[0] * H.s; y = H.y + q[1] * H.s * H.k; } if (y > floor) return;
    F.B.glowDisc(x - 3, y, 16, 'rgba(255,226,120,.9)', .9); F.B.glowDisc(x + 4, y, 14, 'rgba(190,120,255,.9)', .9); F.R(g, '#fffbe0', x - 4, y - 2, 3, 3); F.R(g, '#f0dcff', x + 2, y - 1, 3, 3);
  }

  F.find('listpost', { w: 24, h: 34, art: function (g) { var R = F.R; R(g, '#4a5a8c', 10, 14, 4, 20); R(g, '#8ca4d8', 10, 14, 1, 20); R(g, '#6a7ab0', 1, 2, 22, 17); R(g, '#fff6e0', 2, 3, 20, 15); R(g, '#ff9a3c', 2, 3, 20, 2); for (var i = 0; i < 3; i++) R(g, '#6a4a5c', 5, 7 + i * 4, 14 - i * 2, 1); R(g, 'rgba(180,220,255,.5)', 15, 3, 4, 15); F.oval(g, F.SNOW[0], 12, 2, 11, 2); } });
  F.find('flask', { w: 14, h: 22, art: function (g) { var R = F.R; R(g, '#a83c48', 3, 5, 9, 17); R(g, '#e8605a', 3, 5, 7, 17); R(g, '#ff9a8a', 4, 5, 2, 17); R(g, '#c8d4ec', 3, 9, 9, 2); R(g, '#f4ecdc', 4, 0, 7, 6); } });

  KinanLevels.register({
    id: 'lab-w20-7', world: 0, name: 'TWO BY TWO', theme: 500, up: UPS, song: 'space',
    spawn: { col: 3, row: 11 },
    areas: [{
      id: 'moon', name: 'TWO BY TWO', cols: W, heights: h,
      solid: [[28, 12, 44, 14], [65, -3, 74, 14], [99, -3, 124, 14], [128, -9, 135, 14], [140, -9, 150, 14], [155, -8, 165, 14], [178, -13, 187, 14], [217, -1, 221, 14], [226, -1, 233, 14], [246, -6, 285, 14]],
      s2checkpoints: [[29, 11], [67, -4], [100, -4], [141, -10], [179, -14], [218, -2]],
      candles: C, tiles: {}, goldenCandle: { col: W - 6, row: 5 },
      moon: {
        cues: CUES, len: LEN, hue: 'teal', same: 6,
        chimneys: [[37, 9, 38, 11], [160, -11, 161, -9]],
        hidden: [[47, 10, 50, 'gutter'], [53, 8, 56, 'plank'], [59, 6, 64, 'gutter'], [63, 3, 64, 'toe'], [63, 0, 64, 'toe'], [51, 5, 52, 'plank'], [46, 3, 49, 'plank'], [112, -6, 114, 'plank'], [107, -9, 110, 'gutter'], [100, -10, 104, 'plank'], [116, -6, 119, 'gutter'], [122, -8, 125, 'plank'], [168, -10, 170, 'gutter'], [173, -12, 175, 'plank'], [236, -3, 238, 'plank'], [241, -5, 243, 'gutter']],
        shelves: [[190, -10, 196, 'awning'], [199, -7, 205, 'awning'], [208, -4, 214, 'awning']],
        facades: [[46, 5, 52], [54, 2, 62], [77, 4, 84], [86, 1, 92], [168, -7, 175], [189, -8, 197], [198, -5, 206], [207, -2, 215], [235, 0, 244]],
        finds: [['snowman', 5, 11], ['pots', 20, 11], ['birdhouse', 42, 11], ['vane', 70, -4], ['listpost', 106, -4], ['antenna', 119, -4], ['flask', 101, -11], ['flask', 103, -11, { v: 1 }], ['skylight', 131, -10], ['snowman', 145, -10], ['dish', 164, -9], ['wash', 183, -14, { cols: 6, v: 1 }], ['pots', 220, -2], ['birdhouse', 231, -2], ['lights', 252, -7, { cols: 9 }], ['skylight', 268, -7], ['antenna', 283, -7]],
        yellow: { col: 110, row: -4, from: 96, to: 133, text: 'I practised being sorry. I\'m quite good at it now.' },
        hints: [[30, 99, 7], [127, 246, 7]]
      },
      talk: talk,
      goal: { col: 281, row: -7 }
    }]
  });
})();
