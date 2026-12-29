/* ============================================================================
   WORLD 19, THE LOST AND FOUND, LEVEL 5: THE LIBRARY OF LATE BOOKS
   Books flap like birds. An open one carries him, four beats long. Then it breathes in, and shuts for two.
     A  two books beside a tall case        a floor under them, nothing can happen
     B  three over a hole                   one opens when the last one shuts
     C  two old atlases                     they fall shut at once, but not with a bookmark in them (KICK). There are three bookmarks. Where's the third atlas? Up, and back to the left
     D  the one about the horse             it gallops, and it never shuts: you can't put it down. JUMP, and it jumps
     E  the pipe                            he knocks, and a whole shelf takes off with him: up, along, the end of the chapter, out through the skylight
     F  a ledge under the sky               the index card
     *  good night, and the answer is there at once
   The golden candle: in the very last book, before it shuts.
   ============================================================================ */
(function () {
  var F = window.KV_FAR, T = 16, CUES = 236, W = CUES + 80, h = [], c;
  for (c = 0; c < W; c++) h.push(c < 25 ? 192 : null);
  var O = F.O, R = F.R, disc = F.disc, oval = F.oval, line = F.line, poly = F.poly, pic = F.pic, tone = F.tone, clamp = F.clamp, mix = F.mix, hash = F.hash;
  var ROOF = -30, RY = ROOF * T, SKY = 184 * T, END = 188;      /* the roof, the skylight, where the ledge under the sky begins */
  var HUE = [['#c8403c', '#f0786a', '#7c2030'], ['#3a70b8', '#78a8e8', '#22407a'], ['#3a9060', '#74c890', '#1e5a40'], ['#d8942c', '#ffc864', '#8e5a18'], ['#8850b0', '#bc8ae0', '#54307a'], ['#d86a98', '#ffa6c6', '#8c3a62'], ['#3a9a9c', '#7cd4cc', '#1e5e66'], ['#7a4a30', '#b07a50', '#4a2a20']];
  var noise = function (len, f, v, type) { var A = F.B.AudioSys; if (A.noise) A.noise(len, { filter: type || 'bandpass', freq: f, vol: v }); };

  /* ---- a book, from the front: open (k 0 wings down .. 3 up), or shut ---- */
  function openPic(w, hu, k, breath) { return pic('bk' + w + '.' + hu + '.' + k + (breath ? 'b' : ''), w + 4, 30, function (g) {
    var C = HUE[hu], m = (w + 4) / 2, i, up = [2, 0, -2, -4][k], y = 14; 
    for (i = 0; i < m; i++) { var u = i / m, e = Math.round(Math.sin(u * 3.14) * -3 + u * u * -up * 1.4), px = breath ? Math.round(Math.sin(u * 3.14) * 5) : 0; 
      [-1, 1].forEach(function (d) { var x = d > 0 ? m + i : m - 1 - i; if (i < m - 1) R(g, C[0], x, y + 4 - e * 0 + Math.round(u * u * up), 1, 5); if (i < m - 1) R(g, C[2], x, y + 8 + Math.round(u * u * up), 1, 2); if (i < m - 3) { R(g, i % 3 === 2 ? '#d8c8a4' : '#f6ecd2', x, y - px + Math.round(u * u * up * 0.6), 1, 5 + px); R(g, '#fffbea', x, y - px + Math.round(u * u * up * 0.6), 1, 2); } }); }
    R(g, C[1], m - 2, y + 5, 4, 5); R(g, '#d8c8a4', m - 1, y + 1, 2, 4);
    R(g, '#ffffff', m - 7, y + 5, 4, 4); R(g, '#ffffff', m + 3, y + 5, 4, 4); R(g, O, m - 5, y + 6, 2, 2 + (breath ? 0 : 1)); R(g, O, m + 4, y + 6, 2, 2 + (breath ? 0 : 1));
    if (w > 50) { R(g, '#f0c860', 2, y + 6 + up, 5, 3); R(g, '#f0c860', w - 3, y + 6 + up, 5, 3); }
  }); }
  function shutPic(w, hu) { return pic('bs' + w + '.' + hu, 16, 30, function (g) { var C = HUE[hu]; R(g, C[2], 0, 1, 16, 28); R(g, C[0], 0, 1, 13, 28); R(g, C[1], 0, 1, 3, 28); R(g, '#f6ecd2', 13, 3, 2, 24); R(g, '#f0c860', 4, 6, 7, 2); R(g, '#f0c860', 4, 21, 7, 2); R(g, O, 4, 14, 3, 1); R(g, O, 9, 14, 3, 1); }); }
  F.kind('bookmark', { w: 28, h: 7, draw: function (g, t, x, y) { var im = pic('bmark', 30, 8, function (g) { R(g, '#b8283c', 0, 1, 24, 6); R(g, '#f05a58', 0, 1, 24, 3); R(g, '#ffa090', 0, 1, 24, 1); R(g, '#ffd84a', 3, 3, 3, 2); R(g, '#ffd84a', 24, 2, 2, 4); R(g, '#ffe890', 26, 1, 4, 2); R(g, '#ffd84a', 26, 5, 4, 2); }); g.drawImage(im, x - 16, y - 5); } });

  /* one more book. o: w, hu, ph (frames), op/sh (open and shut, in frames), fly(t, b): moves it */
  function book(M, x, y, o) {
    var S = M.s, b = Object.assign({ x: x, y: y, x0: x, y0: y, w: 48, hu: S.books.length % 7, ph: 0, op: S.OP, sh: S.SH, t: 0, st: 'open', dip: 0, dv: 0, pop: 0, vis: 1 }, o || {});
    b.pad = { kind: 'pad', ride: 'moon', own: true, book: b, x: x - b.w / 2, y: y, w: b.w, h: 6, dx: 0, dy: 0, off: true, f: function (m) { m.off = b.st === 'shut' || !b.vis || !!b.soft; m.w = b.w + 6; m.x = b.x - b.w / 2 - 3; m.y = b.y + b.dip; } };
    M.tw.movers.push(b.pad); S.books.push(b); return b; }
  function bookTick(M, b) {
    var S = M.s, P = F.B.P, u, was = b.st, near = Math.abs(b.x - P.x) < 220 && Math.abs(b.y - P.y) < 150; b.t++; if (b.pop > 0) b.pop--;
    if (b.mark && b.mark.st !== 'stuck') { b.mark = null; b.t0 = S.t - b.op + 40; }
    if (b.rule) b.st = b.rule(b, S); else if (b.mark || b.stay) b.st = 'open'; else { u = (((S.t - (b.t0 || 0) + b.ph) % (b.op + b.sh)) + b.op + b.sh) % (b.op + b.sh); b.left = b.op - u; b.st = u < b.op - S.BR ? 'open' : u < b.op ? 'breath' : 'shut'; }
    if (b.fly) b.fly(b, S);
    if (was !== b.st && near && b.vis) { if (b.st === 'breath') { noise(0.36, 900, 0.07); tone(300, 0.36, 'sine', 0.03, 620); } else if (b.st === 'shut') { tone(180, 0.09, 'square', 0.07, 80); noise(0.05, 500, 0.12, 'lowpass'); puff(M, b.x, b.y, 3); b.pop = 8; if (P.rideM === b.pad) F.say(b.x, b.y - 8, 'SNAP!', '#ffffff', 26, 13); } else if (was === 'shut') { noise(0.12, 2400, 0.05); b.pop = 10; puff(M, b.x, b.y, 1); } }
    var on = P.rideM === b.pad && P.onGround; if (on && !b.was) { b.dv = 1.6; noise(0.06, 1600, 0.05); F.B.dust(P.x + 5, b.y, 3, 'rgba(255,246,220,.8)'); } b.was = on; b.dv = b.dv * 0.82 + ((on ? 3 : 0) - b.dip) * 0.12; b.dip += b.dv;
  }
  function puff(M, x, y, n) { var S = M.s; for (var i = 0; i < n; i++) S.pages.push({ x: x + (Math.random() - 0.5) * 30, y: y, vx: (Math.random() - 0.5) * 2.4, vy: -1 - Math.random() * 1.4, a: Math.random() * 6, a0: Math.random() < 0.3, va: (Math.random() - 0.5) * 0.3, t: 0, len: 90 + Math.random() * 60 }); if (S.pages.length > 110) S.pages.splice(0, S.pages.length - 110); }
  function pages(g, S, ox, front) { S.pages.forEach(function (q, i) { if ((q.a0 && !S.fly ? 1 : 0) !== front || !F.seen(q.x, 8)) return; g.save(); g.globalAlpha = Math.min(1, (q.len - q.t) / 20) * (S.fly ? 0.45 : 1); g.translate(Math.round(q.x - ox), Math.round(q.y)); g.rotate(q.a); R(g, '#c8b48c', -4, -3, 9, 7); R(g, '#fbf3dc', -4, -3, 8, 6); R(g, '#b8a888', -2, -1, 5, 1); R(g, '#b8a888', -2, 1, 4, 1); g.restore(); }); }
  function bookDraw(g, S, b, ox) { if (!b.vis || !F.seen(b.x - 40, 80)) return; var x = Math.round(b.x - ox), y = Math.round(b.y + b.dip), im;
    if (b.st === 'shut') { im = shutPic(b.w, b.hu); g.drawImage(im, x - 9, y - 6 + (b.pop > 4 ? 3 : 0)); return; }
    var br = b.st === 'breath', k = br ? 3 : Math.floor((S.t + b.x0) / 6) % 4; if (!br && k === 3) k = 1; im = openPic(b.w, b.hu, k, br); g.drawImage(im, x - Math.round(im.width / 2), y - 15 - (br && S.t % 4 < 2 ? 1 : 0));
    if (b.mark) R(g, '#f05a58', x + 8, y - 6, 4, 18);
    if (b.big) F.text(g, 'THE END', x, y + 13, '#fff0c0', 10); }

  /* ---- the horse: a paperback with a mane ---- */
  function horsePic(k) { return pic('horse' + k, 92, 62, function (g) { var C = ['#c83c70', '#ff86aa', '#7c2050'], a = k % 2 ? 1 : -1, i;
    /* legs of paper */
    [[24, 1], [32, -1], [56, -1], [64, 1]].forEach(function (q, n) { var s = [[-9, 9], [2, -2], [9, -9], [-2, 2]][k][q[1] > 0 ? 0 : 1] * (n < 2 ? 1 : 1); line(g, '#c8b48c', q[0], 40, q[0] + s * 0.6, 49, 4); line(g, '#f6ecd2', q[0], 40, q[0] + s * 0.6, 49, 3); line(g, '#f6ecd2', q[0] + s * 0.6, 49, q[0] + s, 57, 3); R(g, '#7c2050', q[0] + s - 1, 57, 5, 3); });
    /* tail and mane */
    for (i = 0; i < 5; i++) line(g, i % 2 ? '#ffd87a' : '#f0a838', 14, 26 + i, 2 + (i % 2) * 3, 30 + i * 4 + a * 2, 2);
    /* the open book is its back */
    R(g, C[2], 12, 34, 60, 8); R(g, C[0], 12, 32, 60, 7); R(g, C[1], 12, 32, 60, 2); for (i = 0; i < 56; i++) R(g, i % 3 ? '#f6ecd2' : '#d8c8a4', 14 + i, 26 + Math.round(Math.abs(Math.sin(i / 56 * 6.28)) * -2), 1, 6 + Math.round(Math.abs(Math.sin(i / 56 * 6.28)) * 2)); 
    /* neck and head: a folded page */
    poly(g, '#c8b48c', [[62, 34], [72, 8], [82, 12], [76, 36]]); poly(g, '#f6ecd2', [[62, 32], [70, 8], [80, 11], [73, 34]]); poly(g, '#f6ecd2', [[69, 6], [80, 4], [91, 15], [88, 21], [76, 17]]); poly(g, '#d8c8a4', [[84, 13], [91, 15], [88, 21], [82, 18]]); poly(g, '#f6ecd2', [[70, 7], [70, 0], [75, 5]]); disc(g, O, 78, 10, 1.6); R(g, '#ffffff', 78, 9, 1, 1); R(g, C[0], 80, 12, 3, 6);
    for (i = 0; i < 7; i++) line(g, i % 2 ? '#ffd87a' : '#f0a838', 70 - i, 5 + i * 4, 60 - i + a * 2, 9 + i * 4, 3);
  }); }

  /* ---- the room: cases up to where the light comes in ---- */
  var spines = function (g, x, y, w, hh, v, dark, base) { var i = 0; while (i < w - 3) { var k = hash(i + v * 13, y + v), bw = 3 + k % 5, bh = Math.round(hh * (0.68 + (k >> 3) % 30 / 100)), C = HUE[(k >> 5) % 8]; if (k % 11 === 0) { i += 5; continue; } if (i + bw > w) break; R(g, mix(C[0], base, dark), x + i, y + hh - bh, bw, bh); R(g, mix(C[1], base, dark), x + i, y + hh - bh, 1, bh); if (bw > 4) R(g, mix('#f0c860', base, dark), x + i + 1, y + hh - bh + 3, bw - 2, 1); i += bw; } };
  var casePic = function (l) { return pic('libcase' + l, 176, 256, function (g) { var base = ['#0f2a2c', '#143230'][l], wood = ['#1c3634', '#3a2c2c'][l], hi = ['#28484a', '#5a3e34'][l], st = [28, 34][l], d = [0.86, 0.66][l]; R(g, base, 0, 0, 176, 256); for (var y = 0; y < 256; y += st) { spines(g, 8, y + 5, 76, st - 8, 3 + l + y, d, base); spines(g, 94, y + 5, 74, st - 8, 9 + l + y, d, base); R(g, wood, 0, y + st - 3, 176, 4); R(g, hi, 0, y + st - 3, 176, 1); } [0, 84, 168].forEach(function (x) { R(g, wood, x, 0, 9, 256); R(g, hi, x, 0, 2, 256); }); }, true); };
  var lampPic = function () { return pic('lamp', 34, 22, function (g) { R(g, '#c89030', 15, 0, 4, 5); poly(g, '#1e7a52', [[8, 5], [26, 5], [34, 17], [0, 17]]); poly(g, '#3cb47c', [[9, 5], [18, 5], [15, 17], [1, 17]]); R(g, '#8ff0bc', 10, 6, 3, 8); R(g, '#c89030', 0, 16, 34, 2); R(g, '#fff6c8', 6, 18, 22, 3); }); };
  function room(M, g, ox) {
    var B = F.B, W0 = B.W, cy = B.camY, top = Math.max(RY, cy - B.VT - 8), bot = cy + B.H + 200, xe = END * T - ox, l, i, x, y; if (top > bot) return; g.save(); g.beginPath(); g.rect(0, top, Math.min(W0, xe), bot - top); g.clip();
    var k = g.createLinearGradient(0, cy, 0, cy + 240); k.addColorStop(0, '#12302e'); k.addColorStop(1, '#0a1a22'); g.fillStyle = k; g.fillRect(0, top, W0, bot - top);
    for (l = 0; l < 2; l++) { var p = [0.2, 0.45][l], step = [196, 262][l], im = casePic(l), py = cy * (1 - p); for (i = Math.floor((ox * p - 180) / step); i * step - ox * p < W0; i++) { x = Math.round(i * step - ox * p); var y0 = Math.floor((top - py) / 256) * 256 + py; for (y = y0; y < bot; y += 256) g.drawImage(im, x, Math.round(y)); 
        if (l) { x += 186; for (y = y0; y < bot; y += 256) { R(g, '#6a4630', x + 8, y, 3, 256); R(g, '#6a4630', x + 26, y, 3, 256); R(g, '#94643c', x + 8, y, 1, 256); R(g, '#94643c', x + 26, y, 1, 256); for (var q = 6; q < 256; q += 14) R(g, '#7c5236', x + 9, y + q, 18, 2); } } }
      g.fillStyle = l ? 'rgba(8,24,30,.28)' : 'rgba(10,34,36,.35)'; g.fillRect(0, top, W0, bot - top); }
    /* the light that falls in from above, and the dust in it */
    g.globalCompositeOperation = 'lighter'; for (i = 0; i < 4; i++) { x = ((i * 190 - ox * 0.6) % 760 + 760) % 760 - 160; var a = 0.07 + 0.02 * Math.sin(M.t / 60 + i * 2); g.fillStyle = 'rgba(255,226,150,' + a + ')'; g.beginPath(); g.moveTo(x + 60, top); g.lineTo(x + 104, top); g.lineTo(x + 20, bot); g.lineTo(x - 90, bot); g.fill(); } g.globalCompositeOperation = 'source-over';
    for (i = 0; i < (B.lite ? 14 : 34); i++) { x = ((hash(i, 3) % 500 - ox * 0.7 + Math.sin(M.t / 80 + i) * 12) % 500 + 500) % 500 - 30; y = cy + ((hash(i, 8) % 260 + M.t * 0.12) % 260) - 10; R(g, 'rgba(255,240,190,' + (0.2 + 0.4 * Math.abs(Math.sin(M.t / 40 + i))) + ')', x, y, i % 5 ? 1 : 2, 1); }
    g.restore();
  }
  function lamp(g, x, y, len) { var B = F.B; R(g, O, x - 1, y - len, 3, len); R(g, '#c89030', x, y - len, 1, len); B.glowDisc(x, y + 14, 58, 'rgba(255,236,160,.8)', 0.34); g.drawImage(lampPic(), x - 18, y); }

  /* ---- the flight: where the middle of it is, frame by frame ---- */
  var KEYS = [[0, 2012, 26], [60, 2012, 22], [400, 2020, -330], [470, 2060, -338], [860, 2470, -326], [1070, 2680, -344], [1120, 2944, -350], [1240, 2944, -640], [1320, 2968, -652], [1500, 3128, -494], [1560, 3128, -494]];
  function way(t) { for (var i = 1; i < KEYS.length; i++) if (t < KEYS[i][0]) { var a = KEYS[i - 1], b = KEYS[i], u = (t - a[0]) / (b[0] - a[0]), v = i === 8 || i === 3 ? u * u * (3 - 2 * u) : u; return [a[1] + (b[1] - a[1]) * v, a[2] + (b[2] - a[2]) * v]; } var z = KEYS[KEYS.length - 1]; return [z[1], z[2]]; }
  var FORM = [
    [[-80, 8], [-40, -8], [0, 6], [40, -8], [80, 8], [0, -56]],
    [[-66, 18], [-6, 24], [54, 18], [-38, -30], [24, -34], [98, -14]],
    [[-70, 4], [-28, -8], [14, 4], [56, -8], [98, 4], [140, -8]]
  ], ORD = [0, 3, 1, 4, 2, 5];
  function flockRule(i) { return function (b, S) { var t = S.ft; if (t < 130) return 'open'; if (t < 880) { var gap = t < 450 ? 46 : 38, u = ((t - 130 - ORD[i] * gap) % (gap * 6) + gap * 6) % (gap * 6); return u < 27 ? 'breath' : u < 81 ? 'shut' : 'open'; } var z = t - 900 - i * 27; return z > 0 ? 'shut' : z > -27 ? 'breath' : 'open'; }; }
  function flock(M) {
    var S = M.s, i, b; S.fl = []; for (i = 0; i < 6; i++) { b = book(M, 2060 + (i % 3) * 22, 10 + Math.floor(i / 3) * 24 - 30, { hu: i, rule: flockRule(i) }); b.fl = i; S.fl.push(b); }
    S.big = book(M, 2100, 0, { w: 72, hu: 3, big: 1, rule: function () { return 'open'; } }); S.last = book(M, 2100, 0, { w: 38, hu: 5, rule: function (b, S) { var z = S.ft - (S.hold ? 1058 : 1058); return S.ft < 884 ? 'shut' : z < -27 ? 'open' : z < 0 ? 'breath' : 'shut'; } });
    S.net = book(M, 2100, 0, { w: 60, hu: 7, rule: function () { return 'open'; } }); S.fl.concat([S.big, S.last, S.net]).forEach(function (b) { b.vis = 0; b.soft = 1; }); }
  function flying(M) {
    var S = M.s, B = F.B, P = B.P, i, t, c, f, b; if (!S.fly) return; 
    var rid = P.onGround && P.rideM && P.rideM.book ? P.rideM.book : null; if (S.ft > 36 && S.ft < 72 && !rid && !P.dead) for (i = 0; i < 6; i++) { b = S.fl[i]; if (!b.soft && Math.abs(b.x - P.x - 5) < 30 && Math.abs(b.y - P.y - P.h) < 20 && P.vy >= 0) { P.y = b.y + b.dip - P.h; P.vy = 0; P.onGround = true; P.rideM = b.pad; rid = b; break; } }
    if (S.ft > 58 && S.ft < 70 && !rid) S.ft = 60;
    var onBig = P.rideM === S.big.pad; if (S.ft < 1066 || onBig || S.ft > 1130) S.ft += B.easy ? 0.8 : 1; else S.hold = 1;
    t = S.ft; c = way(t); S.c = c; f = FORM[t < 450 ? 0 : t < 860 ? 1 : 2];
    for (i = 0; i < 6; i++) { b = S.fl[i]; if (t < i * 7) continue; if (!b.vis) { b.vis = 1; b.soft = 0; b.x = 2150 - (i % 3) * 20; b.y = -6 + (i % 2) * 22; tone(300 + i * 90, 0.12, 'triangle', 0.07, 700 + i * 90); noise(0.15, 1800, 0.08); puff(M, b.x, b.y, 4); }
      var tx, ty; if (t > 1080) { b.soft = 1; var a = t / 16 + i * 1.047, r = 74 - Math.min(30, (t - 1080) / 8); if (t > 1300) r = 60 + (t - 1300) * 1.2; tx = c[0] + Math.cos(a) * r; ty = c[1] - 10 + Math.sin(a) * r * 0.5 - (t > 1300 ? (t - 1300) * 0.8 : 0); b.rule = function () { return 'open'; }; b.vis = t < 1500; } else { tx = c[0] + f[i][0]; ty = c[1] + f[i][1] + Math.sin(t / 14 + i) * 2; if (t > 900 && b.st === 'shut') ty += Math.min(90, (t - 900 - i * 27) * 1.6); }
      b.x += (tx - b.x) * (t < 60 ? 0.08 : t > 1080 ? 0.2 : 0.14); b.y += (ty - b.y) * (t < 60 ? 0.08 : t > 1080 ? 0.2 : 0.14); }
    /* the last page: the big one waits at the end of the row, and one more behind it */
    if (t > 830) { b = S.big; if (!b.vis) { b.vis = 1; b.soft = 0; b.x = c[0] + 330; b.y = c[1] - 60; } var go = clamp((t - 1070) / 40, 0, 1); b.x += (c[0] + 196 * (1 - go) - b.x) * (t > 1070 ? 0.3 : 0.1); b.y += (c[1] + 2 - b.y) * (t > 1070 ? 0.3 : 0.1); if (t > 1500) { b.x = c[0]; b.y = c[1] + 14; } 
      b = S.last; if (t < 1130) { if (!b.vis) { b.vis = 1; b.soft = 0; b.x = c[0] + 420; b.y = c[1] - 40; } b.x += (c[0] + 256 - b.x) * 0.1; b.y += (c[1] - 10 - b.y) * 0.1; if (b.st === 'shut' && t > 1058) { b.y += 3; } } else b.vis = 0;
      var gd = B.gold(); if (gd && !gd.got) { if (t > 884 && t < 1058) { gd.x = S.last.x - 6; gd.y = S.last.y - 20; } else gd.y = 9999; } }
    if (t > 846 && !S.lastSaid) { S.lastSaid = 1; F.say(c[0] + 90, c[1] - 74, 'LAST CHAPTER!', '#ffe27a', 80, 18); [523, 494, 440, 392].forEach(function (f, i) { tone(f, 0.25 + i * 0.1, 'triangle', 0.06); }); }
    /* whoever falls off is caught, three times */
    if (S.nt > 0) { b = S.net; S.nt++; var to = t > 890 ? S.big : S.fl.find(function (q) { return q.st === 'open' && Math.abs(q.x - c[0]) < 70; }) || S.fl[2], u = Math.min(1, S.nt / 46); b.vis = 1; b.soft = S.nt > 74 ? 1 : 0; if (S.nt < 74) { b.x = S.nx + (to.x - S.nx) * u; b.y = S.ny + (to.y - 26 - S.ny) * u + Math.sin(u * 3.14) * 16; } else b.y += 4; if (S.nt > 110) { S.nt = 0; b.vis = 0; b.soft = 1; } }
    else if (!P.dead && P.y > c[1] + 120 && P.vy > 0 && t > 70 && (S.nets < 3 || B.easy)) { S.nets++; S.nt = 1; S.nx = P.x + 5; S.ny = P.y + P.h + 9; S.net.x = S.nx; S.net.y = S.ny; S.net.vis = 1; S.net.soft = 0; F.say(P.x, P.y - 6, ['GOTCHA!', 'CAREFUL!', 'MY SPINE!'][S.nets % 3], '#ffe27a', 50); tone(260, 0.2, 'triangle', 0.1, 520); }
    /* out */
    if (!S.out && c[1] < RY + 40) { S.out = 1; S.flash = 12; B.shake(8); B.haptic(40); puff(M, SKY, RY, 46); tone(523, 0.6, 'triangle', 0.12, 1046); tone(784, 0.8, 'triangle', 0.1, 1568); noise(0.5, 3000, 0.16, 'highpass'); F.say(SKY, RY - 30, 'WHOOOSH!', '#ffffff', 50, 24); }
    if (t % 13 < 1) puff(M, c[0] + (Math.random() - 0.5) * 160, c[1] + 10, 1);
    var sm = M.same; if (sm) { sm.stay = 1; var sb = t > 900 ? S.big : S.fl[0]; sm.x = sb.x - (t > 900 ? 22 : 0); sm.f = sb.y + (sb.st === 'shut' ? 0 : 1); sm.g = 1; sm.face = 1; sm.shx = 0; }
    if (t >= 1540) { S.fly = 0; S.down = 1; if (sm) { sm.stay = 0; sm.q = []; } S.big.rule = null; S.big.stay = 1; }
  }

  /* ---- the card ---- */
  var TAL = (function () { var A = [], B = [], x, y, n; for (y = 0; y < 3; y++) for (x = 0; x < 85; x++) A.push([14 + x * 2 + Math.floor(x / 5) * 2.0, 92 + y * 17, 11, x % 5 === 4]); var s = 13, yy = 8; n = 0; while (yy < 146) { var small = yy > 96 ? Math.max(0.24, 1 - (yy - 92) / 66) : 1, hh = Math.max(3, Math.round(11 * small)), st = 2.4 * Math.max(0.42, small), i = 0; for (x = 12; x < 226; x += st) { B.push([x, yy, hh, i % 5 === 4]); if (++i % 5 === 0) x += st; } yy += hh + Math.max(2, Math.round(4 * small)); } return [A, B]; })();
  function cardPic(side) { return pic('icard' + side, 240, 152, function (g) { R(g, '#d8c290', 0, 0, 240, 152); R(g, '#f8ecc8', 1, 1, 237, 149); R(g, '#fffbe6', 1, 1, 237, 2); for (var y = 28; y < 150; y += 17) R(g, '#c8dce0', 2, y + 12 - 28 % 17, 236, 1); R(g, '#e8a0a0', 2, 25, 236, 1); R(g, '#8a7450', 116, 143, 8, 5); disc(g, '#4a3a30', 120, 145, 3); if (side) { R(g, '#e8d8ac', 0, 0, 240, 4); } }); }
  function tally(g, L, n, x0, y0, s) { for (var i = 0; i < n && i < L.length; i++) { var q = L[i], c = i % 7 === 3 ? '#8a88a0' : '#5c5a78'; if (q[3]) line(g, c, x0 + q[0] - q[2] * 0.62, y0 + q[1] + q[2] * 0.72, x0 + q[0] + 1, y0 + q[1] + 1, 1); else R(g, c, x0 + q[0], y0 + q[1], 1, q[2]); } }
  function cardDraw(M, g) { var S = M.s, B = F.B, k = S.card; if (!k || k.st !== 'show') return; var t = k.t, V = B.seen, cx = (V[0] + V[1]) / 2, z = Math.min(1, (V[1] - V[0] - 12) / 240), cy = B.camY + 108, i;
    g.fillStyle = 'rgba(20,10,40,' + Math.min(0.72, t / 30) * (k.out ? Math.max(0, 1 - k.out / 24) : 1) + ')'; g.fillRect(0, B.camY - B.VT - 4, B.W, B.H + B.VT + 200);
    g.save(); var u = k.out ? k.out / 26 : 0, px = B.P.x + 7 - B.camX, py = B.P.y + 11; g.translate(cx + (px - cx) * u, cy + (py - cy) * u); var sc = z * (k.out ? Math.max(0.05, 1 - u) : Math.min(1, 0.2 + t / 12)), fl = k.flip > 0 ? Math.abs(Math.cos(k.flip / 24 * 3.1416)) : 1; if (u) g.rotate(u * 1.2); g.scale(sc * Math.max(0.04, fl), sc);
    g.drawImage(cardPic(k.side), -121, -77); 
    if (!k.side) { var L = ['ONE COMPUTER FILE. NOT FINISHED.', 'PURPLE.', 'NOBODY HAS ASKED FOR IT.'], n = Math.floor(t / 1.7); F.text(g, 'LOST AND FOUND', 0, -66, '#b05050', 10, false); for (i = 0; i < 3; i++) { var w = L[i].slice(0, clamp(n - [6, 42, 54][i], 0, 40)); if (w) F.text(g, w, 0, [-46, -30, -12][i], i === 1 ? '#7c3cb8' : '#3a3048', i === 2 ? 14 : 13, false); } tally(g, TAL[0], k.n, -120, -76, 1); }
    else tally(g, TAL[1], k.n, -120, -76, 1);
    g.restore();
    if (k.wait && !k.out) F.keyTag(g, Math.round(cx), cy + 92, k.side ? 'KEEP IT' : 'TURN IT'); }
  function cardTick(M) { var S = M.s, B = F.B, P = B.P, k = S.card, kick = P.kicks !== S.kn; S.kn = P.kicks; if (!k || k.st === 'done') return;
    if (k.st === 'shoe') { if (S.down && P.onGround) { if (Math.abs(P.vx) > 0.5 && S.t % 12 === 0) noise(0.04, 2200, 0.07); k.w = (k.w || 0) + 1; if (kick && k.w > 10 || P.x > 201 * T || k.w > 260) { k.st = 'show'; k.t = 0; k.side = 0; k.n = 0; k.flip = 0; noise(0.1, 2600, 0.08); } } return; }
    k.t++; P.vx = 0; B.input.left = B.input.right = B.input.jump = false; B.input.jumpBuf = 0; if (k.flip > 0) { if (++k.flip === 12) { k.side = 1; k.n = 0; } if (k.flip >= 24) k.flip = 0; return; }
    if (k.out) { if (++k.out > 26) { k.st = 'done'; tone(660, 0.12, 'triangle', 0.06); F.soon(7, 8, 9, 10, 11); } return; }
    var full = TAL[k.side].length, st = k.side ? 0 : 134; if (k.t > st && k.n < full) { k.n += k.side ? 1 + k.n / 60 : 1 + k.n / 40; if (S.t % 4 === 0) noise(0.03, 3200, 0.05, 'highpass'); if (k.n >= full) { k.n = full; k.wait = 1; k.wt = 0; if (k.side) F.soon(14); } }
    if (k.wait) { k.wt++; if (kick && k.wt > 12 || k.wt > (k.side ? 230 : 170)) { k.wait = 0; if (!k.side) { k.flip = 1; noise(0.14, 1800, 0.08); } else k.out = 1; } }
  }

  /* ---- he has read it over Kinan's shoulder. He comes, and holds the card for as long as it takes to say it ---- */
  function shadComes(M) {
    var S = M.s, P = F.B.P, k = S.card, f = M.fam.find(function (f) { return f.who === 'shad'; }), to; if (!f || k.st !== 'done') return; if (!S.sh) S.sh = { t: 0, u: 0, home: f.x, there: 0 }; var q = S.sh; q.t++;
    var talking = !M.said[11] || /That's Glitchy|GLITCHY/.test(F.B.line()); if (talking) { q.side = q.side || (f.x > P.x + 5 ? 1 : -1); to = P.x + 5 + q.side * 19; } else to = q.home;
    var d = to - f.x; if (Math.abs(d) > (q.go ? 2 : 9)) { q.go = 1; f.x += clamp(d, -1.25, 1.25); f.hop = Math.abs(Math.sin(q.t / 5)) * 2; f.vy = 0; f.face = d > 0 ? 1 : -1; } else { if (q.go) { f.hop = 0; f.vy = 0; if (talking) q.there = 1; } q.go = 0; f.face = talking ? (P.x + 5 > f.x ? 1 : -1) : 0; }
    /* the card goes over to him, and comes back */
    var his = q.there && !M.said[11]; q.u = clamp(q.u + (his ? 0.035 : -0.035), 0, 1); if (his && q.u > 0.03 && !q.a) { q.a = 1; noise(0.08, 2600, 0.06); } if (!his && q.a === 1 && q.there) { q.a = 2; noise(0.08, 2600, 0.06); }
    if (M.said[11] && q.u <= 0) q.end = (q.end || 0) + 1;
  }
  function smallCard(M, g, ox) {
    var S = M.s, q = S.sh, P = F.B.P, f = M.fam.find(function (f) { return f.who === 'shad'; }); if (!q || !f || q.end > 40) return; var d = f.x > P.x + 5 ? 1 : -1, x0 = P.x + 5 + d * 5, y0 = P.y + 9, x1 = f.x - d * 6, y1 = f.y - 14, u = q.u * q.u * (3 - 2 * q.u), x = Math.round(x0 + (x1 - x0) * u - ox), y = Math.round(y0 + (y1 - y0) * u - Math.sin(u * 3.14) * 5 + (q.end || 0) * 0.12); if (q.end) g.globalAlpha = Math.max(0, 1 - q.end / 40);
    F.B.glowDisc(x, y, 13, 'rgba(255,246,200,.8)', 0.35); R(g, O, x - 6, y - 4, 12, 9); R(g, '#f8ecc8', x - 5, y - 3, 10, 7); R(g, '#e8a0a0', x - 5, y - 2, 10, 1); R(g, '#7c3cb8', x - 3, y, 6, 1); R(g, '#8a88a0', x - 4, y + 2, 8, 1); g.globalAlpha = 1;
  }

  F.level('19-5', {
    init: function (M) {
      var B = F.B, e = B && B.easy, bt = e ? 36 : 27, S = M.s = { t: 0, BR: bt, OP: bt * 4, SH: bt * 2 - (e ? 14 : 0), books: [], pages: [], fence: [], nets: 0, ft: 0, card: { st: 'shoe' }, flash: 0, kn: 0 }, P6 = S.OP + S.SH, i, b;
      /* A */
      S.first = book(M, 14 * T, 132, { hu: 1, ph: 0 }); book(M, 18 * T - 8, 104 - 6, { hu: 0, ph: P6 / 2 });
      /* B */
      for (i = 0; i < 3; i++) book(M, (32.2 + i * 4.8) * T, 82 - (i % 2) * 10, { hu: 2 + i, ph: Math.round(P6 - i * P6 / 3.2) % P6 });
      /* C */
      S.at1 = atlas(M, 59.5 * T, 82); S.at2 = atlas(M, 64.2 * T, 26, 'WHERE WAS I?'); S.at3 = atlas(M, 59.8 * T, -32, 'OH! A READER!');
      /* D */
      S.h = { x: 78.6 * T, y: 18, x0: 78.6 * T, y0: 18, vy: 0, j: 0, st: 'wait', k: 0, back: 0 }; S.h.pad = { kind: 'pad', ride: 'moon', own: true, x: 0, y: 0, w: 58, h: 6, dx: 0, dy: 0, off: false, f: function (m) { m.x = S.h.x - 32; m.y = S.h.y - S.h.j; } }; M.tw.movers.push(S.h.pad);
      [86.5, 95.5, 103, 112].forEach(function (c, i) { S.fence.push({ x: c * T, h: [22, 30, 30, 38][i] }); });
      flock(M); M.tw.on = true;
    },
    answers: function () { return 3; },
    knock: function (M, n, s) { var S = M.s; if (!S.fly && !S.down) { S.quake = 60; F.soon(5); } return true; },
    kick: function (M) { var S = M.s; return !!(S.card && S.card.st === 'show') || S.down && S.card.st === 'shoe' || S.h.st === 'run'; },
    again: function (M) { var S = M.s, P = F.B.P, H = S.h; if (P.x < 100 * T) { H.x = H.x0; H.st = 'wait'; } H.j = 0; H.vy = 0; H.back = 0; if (!S.down) { S.fly = 0; S.ft = 0; S.hold = 0; S.nets = 0; S.nt = 0; S.quake = 0; S.out = 0; S.lastSaid = 0; S.fl.forEach(function (b, i) { b.vis = 0; b.soft = 1; b.rule = flockRule(i); }); S.big.vis = S.last.vis = S.net.vis = 0; if (M.same) M.same.stay = 0; } },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, i; S.t++; if (S.flash > 0) S.flash--; var el = document.querySelector('.stage'), big = !!(S.quake > 0 || S.fly || S.card.st === 'show') && !B.L.cleared; if (el && S.big1 !== big) { S.big1 = big; el.classList.toggle('bosstalk', big); }
      if (!S.a && P.x > 9 * T) { S.a = 1; F.soon(0); }
      if (!S.c2 && P.x > 50 * T && P.onGround && M.held.length) { S.c2 = 1; F.soon(13); }
      if (M.said[2] && !S.pink) { S.pkt = (S.pkt || 0) + 1; if (S.pkt > 30) S.pink = 1; }
      if (!S.b && P.x > 72 * T && P.onGround && P.x < 80 * T) { S.b = 1; F.soon(1, 2, 3); }
      S.books.forEach(function (b) { bookTick(M, b); });
      horse(M); if (P.x > 73 * T && M.things.length && !S.pack) { S.pack = 1; M.things.forEach(function (t) { t.st = 'gone'; }); M.held = []; M.piles.forEach(function (p) { p.n = 0; }); }
      if (S.quake > 0) { S.quake--; if (S.quake % 6 === 0) { B.shake(2); puff(M, 2130, -10 + Math.random() * 40, 2); tone(90 + Math.random() * 60, 0.08, 'square', 0.05, 60); } if (S.quake === 0) { S.fly = 1; S.ft = 0; M.pipe.dead = 1; } }
      flying(M); cardTick(M); shadComes(M);
      S.pages.forEach(function (q) { q.t++; q.vy = Math.min(0.9, q.vy + 0.03); q.vx = q.vx * 0.98 + Math.sin(q.t / 14 + q.a) * 0.05; q.x += q.vx; q.y += q.vy; q.a += q.va; }); S.pages = S.pages.filter(function (q) { return q.t < q.len; });
      /* good night: he only has to begin */
      var Z = M.pipe; if (Z && S.down && Z.times.length && Z.times[Z.times.length - 1] === M.t && !S.gn && P.x > 205 * T) S.early = 1;
      if (S.early && !S.gn && M.said[10] && !B.line() && P.x > 203 * T) S.gn = 1;
      if (S.gn) { Z.ans = 0; Z.beats = null; S.gn++; var X = Z.spots[1].x; if (S.gn === 16 || S.gn === 30 || S.gn === 66) { F.clank(1); Z.shake = 12; F.say(X - 14, P.y - 14, 'BONK!', '#ffd27a', 30); } if (S.gn === 72 || S.gn === 84 || S.gn === 96 || S.gn === 126) { F.clank(0.8, 330); Z.shake = 10; F.say(X + 16 + (S.gn % 5) * 6, RY - 110, 'KNOCK', '#c79bff', 32, 12); }
        if (S.gn === 150) { F.soon(12); for (i = -36; i < ROOF; i++) for (var cc = 218; cc < 220; cc++) B.L.g[(i + (B.L.up | 0)) * B.L.w + cc] = 0; S.gate = 1; tone(392, 0.5, 'triangle', 0.1); tone(587, 0.7, 'triangle', 0.09); B.shake(3); } if (S.gate && S.gate < 40) S.gate++; }
      Z.dead = S.fly || S.down && (S.card.st !== 'done' || S.gn || !M.said[10]) ? 1 : 0;
      if (S.down && S.card.st !== 'done' && P.x > 202 * T) { P.x = 202 * T; P.vx = 0; }
    },
    hall: function (M) { var S = M.s, B = F.B; if (S.fly && S.ft > 20) return S.c[0] - B.W / 2 + clamp((S.ft - 850) / 60, 0, 1) * 96 * (1 - clamp((S.ft - 1070) / 50, 0, 1)); return null; },
    cam: function (M, want) { var S = M.s, B = F.B; if (S.fly && S.ft > 20) return clamp(S.c[1] - 122, -(B.L.up | 0) * T, 40); return null; },
    free: function (M) { return M.s.fly; },
    back: function (M, g, ox) {
      var S = M.s, B = F.B, i, x; room(M, g, ox);
      /* lamps, and what stands about */
      [[8, 116, 90], [23, 20, 80], [37, 20, 90], [49, 16, 70], [73, -56, 60], [92, -96, 80], [108, -96, 80], [124, -50, 60], [131, -190, 80], [146, -396, 60], [160, -396, 60], [174, -396, 60]].forEach(function (q) { x = q[0] * T - ox; if (x > -70 && x < B.W + 70) lamp(g, Math.round(x), q[1], q[2]); });
      if (F.seen(13 * T, 40)) { x = 14 * T - ox; R(g, O, x - 3, 150, 6, 42); R(g, '#8a5a34', x - 2, 150, 4, 42); R(g, O, x - 14, 184, 28, 8); R(g, '#a06c3c', x - 13, 185, 26, 7); R(g, '#d09c5c', x - 13, 185, 26, 2); }
      /* fences of books */
      S.fence.forEach(function (q) { if (!F.seen(q.x - 20, 40)) return; for (i = 0; i < 26; i++) { var y = 26 - q.h + i * 9, C = HUE[hash(i, q.x) % 8], w = 15 + hash(q.x, i) % 6, d = Math.min(0.8, i * 0.05); R(g, O, q.x - w - ox - 1, y - 1, w * 2 + 2, 10); R(g, mix(C[0], '#0a1a22', d), q.x - w - ox, y, w * 2, 8); R(g, mix(C[1], '#0a1a22', d), q.x - w - ox, y, w * 2, 2); R(g, mix('#f6ecd2', '#0a1a22', d), q.x + w - 4 - ox, y + 2, 3, 5); } });
      /* the shelf that takes off: full, and then empty */
      if (F.seen(135 * T, 70)) { x = 135 * T - ox; for (i = 0; i < 3; i++) { var gone = S.fly && S.ft > i * 14 || S.down; R(g, '#1a0e14', x, -46 + i * 26, 60, 23); if (!gone) { var j = S.quake > 0 ? Math.round(Math.sin(S.t + i) * 2) : 0; g.save(); g.translate(j, 0); spines(g, x + 2, -46 + i * 26, 56, 23, 40 + i, 0, '#000000'); g.restore(); } R(g, '#a06c3c', x, -23 + i * 26, 60, 3); } }
      /* the skylight */
      if (F.seen(181 * T, 112) && B.camY < RY + 260) { var op = S.out ? 1 : 0; x = 181 * T - ox; if (!op) { for (i = 0; i < 6; i++) { R(g, 'rgba(255,226,190,.55)', x + i * 19 - 2, RY + 2, 17, 12); R(g, '#ffffff', x + i * 19 + 1, RY + 3, 4, 2); } R(g, '#c89030', x - 2, RY, 116, 2); R(g, '#c89030', x - 2, RY + 14, 116, 2); } else [-1, 1].forEach(function (d) { var X = d < 0 ? x : x + 112; for (i = 0; i < 3; i++) { R(g, 'rgba(255,240,220,.6)', X + (d < 0 ? -12 : 0), RY - 50 + i * 17, 12, 15); } R(g, '#c89030', X - 1, RY - 52, 2, 54); }); }
      /* the cabinet of cards, and a lamp */
      if (F.seen(199 * T, 70)) { x = 203 * T - ox; R(g, O, x - 1, RY - 47, 50, 48); R(g, '#7a4a30', x, RY - 46, 48, 46); R(g, '#b07a50', x, RY - 46, 48, 3); for (i = 0; i < 9; i++) { var dx = x + 3 + (i % 3) * 15, dy = RY - 40 + Math.floor(i / 3) * 13; R(g, '#4a2a20', dx, dy, 13, 11); R(g, '#94603c', dx + 1, dy + 1, 11, 9); R(g, '#f6ecd2', dx + 3, dy + 2, 7, 3); R(g, '#f0c860', dx + 5, dy + 7, 3, 2); } R(g, '#f6ecd2', x + 20, RY - 52, 7, 6); R(g, '#f6ecd2', x + 24, RY - 50, 7, 5); }
    },
    mid: function (M, g, ox) {
      var S = M.s, B = F.B, x, H = S.h; pages(g, S, ox, 0); S.books.forEach(function (b) { bookDraw(g, S, b, ox); });
      if (F.seen(H.x - 50, 100)) { var k = H.st === 'run' ? (H.j > 2 ? 0 : Math.floor(S.t / 4) % 4) : 1 + Math.floor(S.t / 30) % 2 * 2, im = horsePic(H.st === 'run' ? k : 1), y = H.y - H.j; g.save(); g.translate(Math.round(H.x - 4 - ox), Math.round(y)); g.rotate(H.j > 0 ? clamp(-H.vy * 0.05, -0.25, 0.25) : 0); g.drawImage(im, -41, -28); g.restore(); if (H.st === 'run' && B.P.rideM === H.pad && S.t - H.t0 < 200 && !H.did) F.keyTag(g, Math.round(H.x - ox), y - 56, 'HUP!', 'JUMP'); }
      M.fam.forEach(function (f) { if (f.who === 'mom' && f.x < 100 * T && S.pink && F.seen(f.x - 20, 40)) { x = Math.round(f.x - ox); g.globalAlpha = 0.75; oval(g, '#ff5a92', x - 4, f.y - 12, 3, 2); oval(g, '#ff5a92', x + 5, f.y - 12, 3, 2); g.globalAlpha = 1; for (var hi = 0; hi < 3; hi++) { var ht = (S.t + hi * 26) % 78; F.text(g, '♥', x + Math.round(Math.sin(ht / 9 + hi) * 6), f.y - 30 - ht * 0.3, ht > 60 ? '#a85a80' : '#ff86aa', 8); } } });
      if (S.card.st === 'shoe' && (S.fly || S.down)) { x = Math.round(B.P.x + 5 - ox + (B.P.face || 1) * 3); y = Math.round(B.P.y + B.P.h); R(g, O, x - 5, y - 4, 12, 5); R(g, '#f8ecc8', x - 4, y - 3, 10, 3); R(g, '#e8a0a0', x - 4, y - 2, 10, 1); }
    },
    over: function (M, g, ox) {
      var S = M.s, B = F.B, P = B.P; pages(g, S, ox, 1);
      /* the door in the bookcase on the roof */
      if (F.seen(217 * T, 60) && B.camY < RY && !(S.gate >= 40)) { var x = 218 * T - ox, k = S.gate ? Math.min(1, S.gate / 40) : 0; g.save(); g.beginPath(); g.rect(x - 2, RY - 96, 36, 96); g.clip(); g.translate(0, -96 * k * k); R(g, O, x - 1, RY - 96, 34, 97); R(g, '#7a4a30', x, RY - 95, 32, 95); for (var i = 0; i < 4; i++) { R(g, '#1a0e14', x + 3, RY - 92 + i * 23, 26, 19); spines(g, x + 4, RY - 92 + i * 23, 25, 19, 70 + i, 0, '#000000'); } g.restore(); }
      if (S.card.st === 'shoe' && S.down && P.onGround) F.keyTag(g, Math.round(P.x + 5 - ox), P.y - 26, 'LOOK');
      if (S.flash > 0) { g.fillStyle = 'rgba(255,250,230,' + S.flash / 13 + ')'; g.fillRect(0, B.camY - B.VT - 4, B.W, B.H + B.VT + 200); }
      smallCard(M, g, ox); cardDraw(M, g);
    },
    tile: function (M, t, tx, ty, sx, sy) { if (t !== 1) return false; if (tx >= 218 && tx < 220 && ty < ROOF && ty > ROOF - 7) return true; tileDraw(tx, ty, sx, sy); return true; },
    below: function (M, y, h) { var B = F.B, g = B.ctx, ox = Math.round(B.camX); var k = g.createLinearGradient(0, y - 30, 0, y + 260); k.addColorStop(0, 'rgba(5,12,20,0)'); k.addColorStop(1, 'rgba(5,12,20,.85)'); g.fillStyle = k; g.fillRect(0, y, B.W, h); for (var c = Math.floor(ox / T); c <= Math.floor((ox + B.W) / T); c++) if (B.solid(c, B.ROWS - 1)) for (var r = 0; r * T < h; r++) tileDraw(c, B.ROWS + r, c * T - ox, y + r * T); return true; },
    look: function (M) { var S = M.s, P = F.B.P; return { prog: P.x / 16, lib: { fly: S.fly | 0, ft: S.ft, nets: S.nets, nt: S.nt, down: S.down | 0, card: S.card.st + (S.card.side || 0), gn: S.gn | 0, h: { x: S.h.x, st: S.h.st, j: S.h.j }, hold: S.hold | 0 }, books: S.books.filter(function (b) { return b.vis; }).map(function (b) { return [Math.round(b.x), Math.round(b.y), b.st, b.w, b.mark ? 1 : 0, b.soft ? 1 : 0, b.mark || b.rule ? 99 : Math.round(b.left)]; }), fence: S.fence.map(function (q) { return q.x; }) }; }
  });
  function atlas(M, x, y, w) { var S = M.s, b = book(M, x, y, { w: 58, hu: 7, op: Math.round(S.OP * 0.36), sh: Math.round(S.OP * 1.1) }); b.takes = 1;
    M.targets.push({ kinds: ['bookmark'], get off() { return !!b.mark; }, x: x - 26, y: y - 24, w: 52, h: 36, carry: b.pad, hit: function (t, e) { b.mark = t; b.st = 'open'; t.noPad = 1; b.pop = 10; F.say(b.x, b.y - 22, w || 'AH. PAGE 212.', '#ffe27a', 60, 12); tone(520, 0.2, 'triangle', 0.09, 780); puff(M, b.x, b.y, 3); return { x: b.x + 10, y: b.y + 4 }; } }); return b; }
  /* the horse runs, and jumps when he jumps */
  function horse(M) { var S = M.s, B = F.B, P = B.P, H = S.h, on = P.rideM === H.pad && P.onGround && !P.dead, last = 121.2 * T;
    if (H.st === 'wait') { H.y = H.y0 + Math.sin(S.t / 18) * 1.5; if (on) { H.st = 'run'; H.v = 0; H.t0 = S.t; F.soon(4); S.pink = 1; F.say(H.x + 30, H.y - 40, 'NEIGH!', '#ffa6c6', 40); tone(700, 0.4, 'sawtooth', 0.05, 380); } return; }
    if (M.same && !S.fly) { if (H.st === 'run' && on) { M.same.stay = 1; M.same.x = H.x - 26; M.same.f = H.y - H.j + 1; M.same.g = 1; M.same.face = 1; M.same.shx = 0; H.sm = 1; } else if (H.sm) { H.sm = 0; M.same.stay = 0; M.same.q = []; } }
    if (H.st === 'run') {
      if (H.back > 0) { H.back--; H.x -= 1.4; } else { H.v = Math.min(B.easy ? 1.9 : 2.5, (H.v || 0) + 0.05); H.x += H.v; }
      if (on && B.input.jumpBuf > 0) { B.input.jumpBuf = 0; if (H.j <= 0 && H.back <= 0) { H.vy = B.easy ? 5.2 : 5.4; H.did = 1; tone(420, 0.18, 'triangle', 0.1, 840); F.say(H.x, H.y - 44, 'HUP!', '#ffe27a', 24, 13); puff(M, H.x - 20, H.y + 20, 3); } }
      if (H.vy || H.j > 0) { H.j += H.vy; H.vy -= B.easy ? 0.22 : 0.26; if (H.j <= 0) { H.j = 0; H.vy = 0; B.shake(1); tone(140, 0.08, 'triangle', 0.1, 90); B.dust(H.x, H.y + 28, 6, 'rgba(255,246,220,.8)'); } } else if (S.t % 8 === 0) tone(S.t % 24 ? 190 : 150, 0.04, 'triangle', 0.07, 110);
      S.fence.forEach(function (q) { if (H.back <= 0 && H.j < q.h - 12 && q.x - H.x > -6 && q.x - H.x < 36) { H.back = 34; H.v = 0; H.did = 0; H.t0 = S.t; H.j = 0; H.vy = 0; B.shake(3); F.say(q.x, H.y - 34, 'BUMP!', '#ffffff', 34, 16); tone(500, 0.3, 'sawtooth', 0.05, 260); } });
      if (H.x > last) { H.x = last; H.j = Math.max(0, H.j); if (H.j <= 0) { H.st = 'done'; F.say(H.x, H.y - 40, 'PRRRR.', '#ffa6c6', 50); } }
      if (!on && P.onGround && P.x < 78 * T) { H.st = 'wait'; H.x = H.x0; H.j = 0; }
    }
  }
  var woodPic = function (v) { return pic('libtile' + v, 48, 32, function (g) { R(g, '#2a1418', 0, 0, 48, 32); spines(g, 3, 6, 43, 22, v * 7 + 1, 0.18, '#2a1418'); R(g, '#7a4a30', 0, 0, 48, 4); R(g, '#a86c40', 0, 0, 48, 1); R(g, '#54301f', 0, 28, 48, 4); if (v % 3 === 0) { R(g, '#5e3626', 0, 0, 3, 32); R(g, '#84523a', 0, 0, 1, 32); } R(g, 'rgba(0,0,0,.4)', 3, 4, 45, 3); }, true); };
  function tileDraw(tx, ty, sx, sy) { var B = F.B, g = B.ctx, S = function (a, b) { return b >= B.ROWS ? B.solid(a, B.ROWS - 1) : B.solid(a, b); }, top = !S(tx, ty - 1), l = !S(tx - 1, ty), r = !S(tx + 1, ty), d = 0; while (d < 7 && S(tx, ty - d - 1)) d++;
    if (ty <= ROOF + 2 && tx > 138) {   /* up here it's the roof */
      R(g, '#4a4470', sx, sy, T, T); var o = (ty & 1) * 8; R(g, '#5e5888', sx, sy + 1, T, 6); R(g, '#363058', sx, sy + 7, T, 1); R(g, '#363058', sx + (8 + o) % 16, sy, 1, 8); R(g, '#5e5888', sx, sy + 9, T, 5); R(g, '#363058', sx, sy + 15, T, 1); R(g, '#363058', sx + o, sy + 8, 1, 8); if (d > 2) R(g, 'rgba(30,20,60,' + Math.min(0.6, d * 0.1) + ')', sx, sy, T, T); if (top) { R(g, O, sx, sy - 1, T, 1); R(g, '#ffd8c0', sx, sy, T, 2); R(g, '#a890b8', sx, sy + 2, T, 3); } return; }
    var v = hash(Math.floor(tx / 3), Math.floor(ty / 2)) % 14; g.drawImage(woodPic(v), (((tx % 3) + 3) % 3) * T, (((ty % 2) + 2) % 2) * T, T, T, sx, sy, T, T); if (d > 1) { g.fillStyle = 'rgba(8,12,24,' + Math.min(0.66, (d - 1) * 0.13) + ')'; g.fillRect(sx, sy, T, T); }
    if (top) { R(g, O, sx, sy - 1, T, 1); R(g, '#ffe0a0', sx, sy, T, 1); R(g, '#e0a058', sx, sy + 1, T, 3); R(g, '#a8683c', sx, sy + 4, T, 3); R(g, O, sx, sy + 7, T, 1); if (tx % 4 === 0) R(g, '#f0c860', sx + 3, sy + 4, 2, 2); }
    if (l) { R(g, '#c08048', sx, sy + (top ? 1 : 0), 3, T); R(g, '#ffcf8a', sx, sy + (top ? 1 : 0), 1, T); } if (r) { R(g, '#6a3e28', sx + 13, sy + (top ? 1 : 0), 3, T); R(g, O, sx + 15, sy, 1, T); }
  }

  var C = [], row = function (a, b, r, s) { for (var k = a; k <= b; k += s || 2) C.push([k, r]); };
  C.push([14, 6], [17, 4], [18, 3]); row(22, 27, 3); C.push([32, 2], [36, 2], [41, 2], [59, 3], [61, 2], [64, -1], [66, -2], [57, -5], [58, -6], [59, -6], [60, -6], [61, -6], [62, -5]); 
  [86.5, 95.5, 103, 112].forEach(function (q) { C.push([Math.round(q) - 2, -3], [Math.round(q), -4], [Math.round(q) + 2, -3]); }); row(196, 200, ROOF - 2); row(207, 212, ROOF - 2);
  for (c = 0; c < 6; c++) C.push([126, -4 - c * 3]); for (c = 0; c < 8; c++) C.push([138 + c * 3, -24 + (c % 2)]);
  var talk = F.AT(CUES, [
    ['BOOK', 'ACHOO! Oh, a VISITOR. Hop on, I\'m open.', 1.9],
    ['BOOK', 'I\'m due back on the ninth of March, 1984.', 2.2],
    ['MOM', '...Is that the one about the horse?', 1.7],
    ['BOOK', 'I\'ve been very worried about YOU.', 1.8],
    ['MOM', 'I couldn\'t put it DOWN!', 1.4],
    ['KINAN', 'Glitchy! What did you DO?!', 1.3],
    ['CHENOA', 'Get off at the last page! You can hear them breathe in!', 2.4],
    ['SHAD', 'Purple. Not finished.', 2],
    ['SHAD', '...That\'s MY file, bud. I made him for you, before you could walk.', 3.2],
    ['SHAD', 'I never got him done, and then I lost him. For years.', 3],
    ['KINAN', 'That\'s GLITCHY?', 1.5],
    ['SHAD', 'That\'s Glitchy.', 1.8],
    ['KINAN', 'That was FAST. He was sitting right THERE.', 2.2],
    ['ANNIE', 'Those two never stay open. Try a BOOKMARK!', 2.2],
    ['KINAN', 'Somebody counted the nights.', 2]
  ]);
  KinanLevels.register({
    id: 'lab-w19-5', world: 0, name: 'THE LIBRARY OF LATE BOOKS', theme: 500, up: 48, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'THE LIBRARY OF LATE BOOKS', cols: W, heights: h,
      solid: [[21, 5, 28, 11], [45, 5, 55, 14], [68, 1, 76, 14], [123, 2, 134, 14], [135, -18, 138, 14], [139, ROOF, 180, ROOF + 1], [END, ROOF, CUES + 79, ROOF + 24], [218, ROOF - 6, 219, ROOF - 1]],
      s2checkpoints: [[46, 4], [70, 0], [125, 1], [195, ROOF - 1]],
      candles: C, tiles: {}, goldenCandle: { col: 60, row: 14 },
      moon: {
        cues: CUES, len: 222, cap: 3, far: [0.24, 0.3], hue: 'green',
        piles: [[49, 4, 'bookmark', 3, 0]],
        pipe: { row: -41, c0: 116, c1: 232, spots: [[127, 0], [210, ROOF - 2]], show: 1 },
        fam: [['chenoa', 7, 11], ['dad', 9, 11], ['mom', 72, 0], ['annie', 47, 4], ['shad', 206, ROOF - 1], ['mom', 224, ROOF - 1], ['dad', 226, ROOF - 1], ['chenoa', 228, ROOF - 1], ['annie', 230, ROOF - 1]],
        signs: [[2, 11, 'QUIET,|PLEASE'], [132, 1, 'LATE|BOOKS']],
        hints: [[28, 46, 6], [55, 69, 13]]
      },
      talk: talk,
      goal: { col: 224, row: ROOF - 1 }
    }]
  });
})();
