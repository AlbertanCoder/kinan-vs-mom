/* ============================================================================
   WORLD 20, THE QUIET, LEVEL 4: THE ANTENNAS
   A high windy field of thin metal under a green aurora. Every antenna sings one note when he lands on it, and lights up what's round it.
     A  one after the other                stand still on one, and after four beats it bends
     B  it leans the way he leans          an old TV: it has snow on the screen, until the antenna is held just right
     C  the stamp                          it bends right down, and WHIPS him up
     D  they bow                           two of the same note bow to one another; the last one needs the two of them, so he waits for Same
     E  the ledge                          Chenoa's sketchbook, the yellow ring, and a TV that shows how it goes
     F  FOURTEEN OF THEM                   the first two lines of the walking song. Fast enough, and it's a tune, and a staircase
     G  the road                           black, along the whole sky, and somebody round on every post
   The golden candle: play the tune without a mistake.
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, W = 372, CUES = 288, h = [], c, BEAT = 27;
  for (c = 0; c < W; c++) h.push(c < 17 ? 192 : null);
  var C = [], put = function () { for (var i = 0; i < arguments.length; i++) C.push(arguments[i]); };
  var talk = F.AT(CUES, [
    ['KINAN', 'It\'s only snow. It\'s ALWAYS snow.', 1.6],
    ['KINAN', 'They bend!', 0.9],
    ['ANNOUNCER', '...and there\'s no one in the building who\'s going home, folks...', 2.4],
    ['KINAN', 'Dad\'d want to know the score. ...Five to two.', 1.9],
    ['KINAN', 'That\'s from HOURS ago. Grandpa told us that on the Moon.', 2.2],
    ['KINAN', 'They\'re BOWING. Sabumnim would love it up here.', 1.9],
    ['KINAN', 'Too far. If there were two of us on it...', 1.6],
    ['KINAN', 'Chenoa\'s sketchbook. Everybody\'s in it. The Stilt\'s on four pages.', 2.4],
    ['KINAN', 'The last page is empty. It only says: PUT HIM HERE.', 2.3],
    ['KINAN', '"Slowly, Kinan. Then fast." He\'d say it slower.', 2.1],
    ['KINAN', 'I know that one! Somebody was humming that!', 1.8],
    ['KINAN', 'So THAT\'S the road.', 1.4],
    ['KINAN', 'Somebody should turn that ON.', 1.4],
    ['KINAN', 'I don\'t want to SEND him something. I want to HEAR him.', 2.2],
    ['KINAN', 'It works up here! Glitchy! It\'s me! I\'m...', 1.8],
    ['KINAN', '"Hello?"', 0.8],
    ['KINAN', '...He\'s put wool on it.', 1.5],
    ['KINAN', 'Okay. Then I\'ll say it when I\'m there. It\'s better with a face anyway.', 2.6]
  ]);
  var R = F.R, oval = F.oval, disc = F.disc, poly = F.poly, line = F.line, O = F.O, mix = F.mix;
  var NOTE = { C: [60, '#ff9a5c'], D: [62, '#58c8ff'], E: [64, '#6cf0a0'], F: [65, '#ffdc4c'], G: [67, '#ff86cc'], A: [69, '#b898ff'], c: [72, '#ff9a5c'] };
  var TUNE = 'G E G E A G E F D F D G F D'.split(' '), WORDS = ['One', 'and', 'two', 'and', 'hold', 'the', 'rope', 'mind', 'the', 'pud-', 'dle', 'mind', 'the', 'slope'];

  /* ---- ANTENNAS. x, y: where the bar is when it stands straight; b: how far it leans (1 = 44 px); it leans to the side that he stands on ---- */
  var HALF = 21, FREE = 8 * T;
  function add(M, col, row, n, o) {
    var a = Object.assign({ x: col * T + 8, y: row * T, n: n, c: NOTE[n][1], m0: NOTE[n][0], b: 0, vb: 0, to: 0, t: 999, on: 0, dip: 0, i: M.s.an.length, foot: 24 * T }, o);
    a.m = F.pad(M, a.x - HALF, a.y, HALF * 2, function (m) { m.x = tipX(a) - HALF; m.y = tipY(a); m.off = a.slip > 0; }, { ant: a, home: a.home ? 1 : 0 });
    a.f = F.thing(M, 'aerial', a.x, a.y + 60, { a: a, on: function () { a.lit = 1; } }); a.f.w = 44; a.f.h = 60; M.s.an.push(a); return a;
  }
  F.find('aerial', { w: 44, h: 60, still: 1, pic: function (f) { var M = F.cur(), a = f.a; if (!M.pan || M.pan.ok) return null; if (a.ph) return a.ph; var q = F.canvas(60, 90), k = a.b, x = a.x, y = a.y; a.b = 0; a.x = 30; a.y = 8; antenna(q[1], a, 0, false, 1); a.b = k; a.x = x; a.y = y; f.y = y + 80; return a.ph = q[0]; } });
  var tipX = function (a) { return a.x + a.b * 44 + Math.sin(F.B.frame / 38 + a.x * 0.013) * 1.5; }, tipY = function (a) { return a.y + Math.min(20, a.b * a.b * 17) + (a.dip || 0); };
  function antenna(g, a, ox, dark, still) {
    var tx = (still ? a.x : tipX(a)) - ox, ty = still ? a.y : tipY(a), bx = a.x - ox, by = a.y + FREE, dx = tx - bx, s, i, X, Y, px = null, py, k = Math.min(FREE, still ? 78 : FREE), at = function (s) { return [bx + dx * s * s, by + (ty - by) * s]; }, tilt = dx / 44 * 0.32, glow = a.t < 50 ? 1 - a.t / 50 : 0;
    var c0 = dark ? '#1a2a50' : '#33566a', c1 = dark ? '#22345f' : '#7fb0bc', c2 = dark ? '#3a4f88' : '#e4fbf6', col = dark ? '#24386a' : a.good ? a.c : glow > 0 || a.t < 9e9 && a.rung ? a.c : mix(a.c, '#5a7a88', 0.45);
    if (!still) { R(g, c0, bx - 2, by, 5, a.foot + 200 - by); R(g, c1, bx - 1, by, 2, a.foot + 200 - by); if (!dark) for (Y = by + 10; Y < a.foot; Y += 22) R(g, c2, bx - 2, Y, 5, 1); }
    var s0 = still ? 0.42 : 0; for (i = 0; i <= 26; i++) { s = s0 + (1 - s0) * i / 26; var p = at(s); if (px != null) { line(g, c0, px + 1, py, p[0] + 1, p[1], 3); line(g, c1, px, py, p[0], p[1], 2); } px = p[0]; py = p[1]; }
    for (i = 0; i < 4; i++) { s = 0.93 - i * 0.1; p = at(s); var w = 17 - i * 3, e = Math.sin(tilt * s) * w, sh = glow ? Math.sin(a.t * 1.7 + i) * glow * 2 : 0; line(g, c0, p[0] - w, p[1] - e + sh + 1, p[0] + w, p[1] + e + sh + 1, 2); line(g, c2, p[0] - w, p[1] - e + sh, p[0] + w, p[1] + e + sh, 1); for (var q = -1; q < 2; q += 2) R(g, col, p[0] + q * w - 1, p[1] + q * e + sh - 1, 3, 3); }
    /* the bar that he stands on */
    var ee = Math.sin(tilt) * HALF; for (i = -HALF; i < HALF; i++) { Y = ty + i / HALF * ee * 0.35; R(g, dark ? '#0d1836' : O, tx + i, Y - 1, 1, 8); R(g, col, tx + i, Y, 1, 5); R(g, dark ? '#4a62a4' : mix(col, '#ffffff', 0.6), tx + i, Y, 1, 2); if (!dark) R(g, mix(col, '#1c2c4c', 0.45), tx + i, Y + 4, 1, 2); }
    if (!dark) { for (q = -1; q < 2; q += 2) { disc(g, O, tx + q * HALF, ty + 3 + q * ee * 0.35, 4); disc(g, a.c, tx + q * HALF, ty + 3 + q * ee * 0.35, 3); R(g, '#ffffff', tx + q * HALF - 1, ty + 1 + q * ee * 0.35, 1, 1); } disc(g, O, tx, ty + 12, 7); disc(g, '#fff8e4', tx, ty + 12, 6); F.text(g, a.n.toUpperCase(), tx, ty + 13, '#2c3c5c', 10, false); }
    if (glow && !dark && !still) F.B.glowDisc(tx, ty + 2, 34, a.c, 0.7 * glow);
  }
  /* it rings */
  function ringIt(M, a, v, up) { a.t = 0; a.rung = 1; var f = 440 * Math.pow(2, (a.m0 + (up || 0) - 69) / 12), k = v || 1; F.tone(f, 1.1, 'triangle', 0.13 * k); F.tone(f * 2, 0.5, 'sine', 0.05 * k); F.tone(f * 3.01, 0.16, 'sine', 0.03 * k); F.tone(f * 0.5, 0.8, 'sine', 0.05 * k); for (var i = 0; i < 5 && !F.B.lite; i++) F.B.part(tipX(a) + (i - 2) * 9, a.y - 2, { vx: (i - 2) * 0.35, vy: -1.3 - i % 2 * 0.5, g: 0.04, life: 34, size: 2, color: a.c }); M.s.snd.push({ x: tipX(a), y: a.y - 26, n: a.n.toUpperCase(), c: a.c, t: 0, s: i % 2 }); }
  function wrong(M, a) { a.t = 0; a.rung = 1; a.sour = 30; F.tone(155, 0.5, 'sawtooth', 0.05, 98); F.tone(163, 0.5, 'square', 0.03, 104); a.vb += 0.1; }

  /* ---- OLD TELEVISIONS: snow, until somebody holds the antenna just right ---- */
  var SW = 40, SH = 30;
  function tv(M, col, row, pic, o) { var q = Object.assign({ x: col * T + 8, y: row * T, p: pic, q: 0, on: 0, k: M.s.tv.length }, o); M.s.tv.push(q); M.lamps.push(q.l = { x: q.x, y: q.y - 26, r: 34, a: 0.5 }); return q; }
  var CASE = [['#d87a44', '#a04e30', '#f4ac74'], ['#5aa49c', '#34706e', '#94d8c8'], ['#d8b45c', '#9c7834', '#f8e09c']];
  function tvBox(g, x, y, k, dark) {
    var c = CASE[k % 3]; if (dark) c = ['#0d1734', '#0a122a', '#22335f']; R(g, dark ? c[1] : O, x - 34, y - 47, 68, 41); R(g, c[1], x - 33, y - 46, 66, 39); R(g, c[0], x - 33, y - 46, 66, 34); R(g, c[2], x - 33, y - 46, 66, 2); R(g, c[2], x - 33, y - 46, 2, 34); R(g, dark ? '#070c1e' : '#2c2438', x - 29, y - 43, SW + 6, SH + 4);
    for (var i = 0; i < 2; i++) { disc(g, dark ? c[1] : O, x + 25, y - 36 + i * 11, 4); disc(g, dark ? c[2] : '#f4ecdc', x + 25, y - 36 + i * 11, 3); if (!dark) R(g, O, x + 25 - (i ? 2 : 0), y - 36 + i * 11, 3, 1); } for (i = 0; i < 4; i++) R(g, c[1], x + 21, y - 18 + i * 3, 8, 1);
    for (i = -1; i < 2; i += 2) line(g, dark ? c[2] : '#6c4430', x + i * 22, y - 7, x + i * 26, y - 1, 2); if (!dark) { oval(g, F.SNOW[1], x - 4, y - 47, 24, 3); oval(g, '#ffffff', x - 8, y - 48, 16, 2); }
  }
  /* the screens are always there: they shine */
  function screen(M, g, q, ox) {
    var x = (q.big ? 0 : Math.round(q.x - ox)) - 26, y = (q.big ? 0 : q.y) - 41, f = F.B.frame, i, S = M.s; R(g, '#101828', x, y, SW, SH); g.save(); g.beginPath(); g.rect(x, y, SW, SH); g.clip();
    if (q.q > 0.15) { if (q.p === 1) hockey(g, x, y, f); else if (q.p === 2) lesson(M, g, x, y, f); else owlTv(g, x, y, f); }
    var n = Math.round((1 - q.q) * 130); if (F.B.lite) n >>= 1; if (q.q < 0.6) { g.globalAlpha = 1 - q.q; R(g, '#5c7088', x, y, SW, SH); g.globalAlpha = 1; } for (i = 0; i < n; i++) { var v = F.hash(i * 7 + (f >> 1) * 31, i + q.k); R(g, v % 3 ? '#e8f4fc' : '#243044', x + (v >> 3) % SW, y + (v >> 9) % SH, 2, 1); }
    if (q.flash > 0) { owlTv(g, x, y, f); } if (q.q < 0.9) { i = (f * 1.2 + q.k * 20) % 46 - 8; R(g, 'rgba(255,255,255,.28)', x, y + i, SW, 5); } R(g, 'rgba(255,255,255,.14)', x + 2, y + 2, 12, 1); R(g, 'rgba(255,255,255,.14)', x + 2, y + 2, 1, 8); g.restore();
    F.B.glowDisc(x + SW / 2, y + SH / 2, 36, q.on ? 'rgba(255,244,190,.8)' : 'rgba(170,210,255,.7)', 0.35 + (F.hash(f >> 2, q.k) % 10) / 100);
  }
  function scaled(g, q, ox, f) { g.save(); g.translate(Math.round(q.x - ox), q.y); g.scale(q.big, q.big); f(); g.restore(); }
  function hockey(g, x, y, f) { R(g, '#eef8ff', x, y, SW, SH); R(g, '#e85a5a', x + 19, y + 7, 2, SH); R(g, '#5a8ae8', x + 6, y + 7, 2, SH); R(g, '#5a8ae8', x + 32, y + 7, 2, SH); for (var i = 0; i < 9; i++) R(g, ['#c8705c', '#5c70b0', '#e0b05c'][i % 3], x + i * 5, y + 7 + ((f >> 3) + i) % 2, 4, 3); R(g, '#7c5a3c', x, y + 11, SW, 1); for (i = 0; i < 4; i++) { var X = x + 20 + Math.sin(f / 14 + i * 1.7) * 15, Y = y + 17 + i * 3; R(g, i % 2 ? '#e8504a' : '#3a5ab0', X - 1, Y - 3, 4, 4); R(g, O, X - 1, Y + 1, 4, 1); R(g, '#f4d0a8', X, Y - 5, 2, 2); line(g, '#8a5a34', X + 2, Y - 1, X + 5, Y + 1, 1); } R(g, O, x + 20 + Math.sin(f / 9) * 14, y + 24, 2, 1); R(g, O, x + 8, y, 24, 7); F.text(g, '5 : 2', x + 20, y + 4, '#ffe27a', 7, false); }
  /* how it goes: a small ball that jumps from one to the next, in time */
  function lesson(M, g, x, y, f) { R(g, '#142c44', x, y, SW, SH); var u = (f / BEAT) % 16, k = Math.min(13, Math.floor(u > 7 ? u - 1 : u)), i; for (i = 0; i < 7; i++) { var j = i + (k > 6 ? 7 : 0), n = TUNE[j], Y = y + 25 - (NOTE[n][0] - 60) * 1.4; R(g, j <= k ? NOTE[n][1] : '#4c6c84', x + 2 + i * 5.4, Y, 4, 2); R(g, '#33546c', x + 4 + i * 5.4, Y + 2, 1, y + SH - Y); if (j === k) { var w = (u % 1); disc(g, '#ffffff', x + 4 + i * 5.4 + (i < 6 ? w * 5.4 : 0), Y - 2 - Math.sin(w * 3.14) * 6, 1.6); } } }
  function owlTv(g, x, y, f) { R(g, '#3c2c5c', x, y, SW, SH); disc(g, '#c4b4e4', x + 20, y + 19, 10); disc(g, '#f0e8ff', x + 20, y + 23, 6); for (var s = -1; s < 2; s += 2) { disc(g, '#ffd84a', x + 20 + s * 4, y + 15, 3); R(g, O, x + 19 + s * 4, y + 14, 2, (f >> 4) % 8 ? 3 : 1); oval(g, '#ff9a3c', x + 20 + s * 10, y + 16, 2, 4); } F.text(g, 'SHHH', x + 20, y + 4, '#ffc890', 7, false); }

  /* ---- THE PLACE ---- */
  var GRN = ['#0a3a4a', '#15606a', '#2a8c84'];
  /* light that hangs down from the sky in folds */
  function rays(k) { return F.pic('q4rays' + k, 512, 190, function (g) { var c = [[120, 255, 170], [80, 230, 200], [190, 255, 150]][k]; for (var x = 0; x < 512; x++) { var w = 6.2832 / 512, v = 0.5 + 0.28 * Math.sin(x * w * 9 + k * 2) + 0.2 * Math.sin(x * w * 23 + k) + (F.hash(x >> 1, k + 4) % 100) / 420 - 0.12, H = 90 + 60 * Math.sin(x * w * 3 + k * 1.3) + 26 * Math.sin(x * w * 11); if (v < 0.05) continue; for (var y = 0; y < 190; y += 3) { var u = (y - (186 - H)) / H, a = u < 0 ? 0 : u > 0.94 ? (1 - u) / 0.06 : Math.pow(u, 1.7); if (a <= 0.02) continue; g.fillStyle = 'rgba(' + Math.round(c[0] + (1 - u) * 60) + ',' + Math.round(c[1] - (1 - u) * 110) + ',' + Math.round(c[2] + (1 - u) * 60) + ',' + (a * v * 0.75).toFixed(3) + ')'; g.fillRect(x, y, 1, 3); } } }, true); }
  function pillar(c) { return F.pic('q4pil' + c, 72, 256, function (g) { var r = parseInt(c.substr(1, 2), 16), q = parseInt(c.substr(3, 2), 16), b = parseInt(c.substr(5, 2), 16); for (var x = 0; x < 72; x++) { var e = 1 - Math.abs(x - 36) / 36; for (var y = 0; y < 256; y += 4) { var u = y / 256; g.fillStyle = 'rgba(' + r + ',' + q + ',' + b + ',' + (Math.pow(e, 1.5) * Math.pow(u, 1.2) * (u > 0.9 ? (1 - u) * 10 : 1) * (0.5 + (F.hash(x, 3) % 10) / 34)).toFixed(3) + ')'; g.fillRect(x, y, 1, 4); } } }, true); }
  /* the far hills: snow, and on it thousands of them */
  function hills(dark) { return F.pic('q4hill' + (dark ? 'n' : ''), 480, 420, function (g) { for (var k = 0; k < 2; k++) for (var x = 0; x < 480; x++) { var w = 6.2832 / 480, y = Math.round([64, 100][k] + [18, 14][k] * Math.sin(x * w * [2, 3][k] + k * 2) + 7 * Math.sin(x * w * 7 + k)), v = F.hash(x, k + 13); if (x % (5 + k * 4) === 0) { var H = [12, 24][k] + v % [10, 18][k], cc = dark ? ['#0d1836', '#14224a'][k] : ['#4c9ca4', '#2c7480'][k]; R(g, cc, x, y - H, 1, H + 2); for (var j = 0; j < 3; j++) R(g, cc, x - 3 - k + j, y - H + 1 + j * (3 + k), 7 + (k - j) * 2, 1); if (!dark && v % 5 === 0) R(g, '#ff7a6a', x, y - H - 1, 1, 1); } R(g, dark ? ['#060d20', '#081128'][k] : ['#3f8c98', '#25626f'][k], x, y, 1, 420 - y); R(g, dark ? ['#101c3c', '#15234a'][k] : ['#a4e0dc', '#7cc4c4'][k], x, y, 1, 2 + k); if (!dark) R(g, ['#68b4b8', '#3f8a94'][k], x, y + 2 + k, 1, 5); } }, true); }
  function head(k, dark) { return F.pic('q4head' + k + (dark ? 'n' : ''), 60, 60, function (g) { var s = [0.62, 1][k], c0 = dark ? ['#101c40', '#1a2a58'][k] : ['#1f5a68', '#16404e'][k], c1 = dark ? c0 : ['#5ca8ac', '#4c94a0'][k], i, n; R(g, c0, 30 - s, 4, Math.max(1, 2 * s), 56); for (i = 0; i < 6; i++) { n = Math.round((19 - i * 2.4) * s); R(g, c0, 30 - n, 6 + i * 8 * s, n * 2, Math.max(1, 2 * s)); R(g, c1, 30 - n, 6 + i * 8 * s, n * 2, 1); } if (!dark) { disc(g, '#ff7a6a', 30, 3, 1.6); } }, true); }
  function sky(M, g, dark, ox, cy, y0, h0) {
    var W2 = F.B.W, S = M.s, f = F.B.frame, i, k, x, y; g.save();
    /* the aurora: drawn in strips, each a bit higher or lower than the next */
    if (!F.B.lite) { var sw0 = dark ? 24 : 12; for (k = 0; k < (dark ? 2 : 3); k++) { var p = rays(k), off = ox * (0.03 + k * 0.02) + f * [0.12, -0.08, 0.05][k] + k * 170; g.globalAlpha = (dark ? 0.3 : 0.85) * (k ? 0.75 : 1); for (x = 0; x < W2; x += sw0) { var sx = ((x + off) % 512 + 512) % 512, yy = cy - 92 + k * 26 - cy * 0.05 + Math.sin(x / 70 + f / 70 + k * 2) * 15 + Math.sin(x / 29 - f / 50 + k) * 5; if (sx > 512 - sw0) sx = 512 - sw0; g.drawImage(p, sx, 0, sw0, 190, x, Math.round(yy) - F.B.VT * 0.2, sw0, 190 + F.B.VT * 0.25); } } }
    /* what he has played stays up there */
    if (!dark) S.pil.forEach(function (q) { x = q.x - ox; if (x < -60 || x > W2 + 60) return; var a = Math.min(1, q.t / 10) * (0.8 + 0.14 * Math.sin(f / 22 + q.x) + (S.show ? 0.2 : 0)); g.globalAlpha = a; g.drawImage(pillar(q.c), Math.round(x - 36), Math.round(q.y - 236 - (1 - Math.min(1, q.t / 14)) * -60), 72, 256); });
    g.globalAlpha = 1; g.restore();
    road(M, g, dark, ox, cy);
    var hx = ox * 0.1; for (i = Math.floor(hx / 480); i * 480 - hx < W2; i++) g.drawImage(hills(dark), Math.round(i * 480 - hx), Math.round(cy + 66 - cy * 0.1)); y = Math.round(cy + 66 - cy * 0.1) + 418; if (y < y0 + h0) R(g, dark ? '#081128' : '#25626f', 0, y, W2, y0 + h0 - y);
    /* and the near ones: when the wind goes over them they bend, one after the other, like barley */
    for (k = 0; k < 2; k++) {
      var par = [0.2, 0.36][k], gap = [34, 74][k], o2 = ox * par, base = cy + [196, 262][k] - cy * [0.16, 0.26][k]; for (i = Math.floor((o2 - 40) / gap); i * gap - o2 < W2 + 40; i++) {
        var v = F.hash(i, k + 31), X = i * gap - o2 + v % 17, H = [70, 126][k] + v % [34, 50][k], gust = Math.pow(Math.max(0, Math.sin(f / 60 - i * gap / 190)), 3), sw = (gust * 13 + Math.sin(f / 23 + i) * 1.6) * (k ? 1.25 : 0.8), top = Math.round(base - H + gust * 2), hd = head(k, dark), cc = dark ? ['#101c40', '#1a2a58'][k] : ['#1f5a68', '#16404e'][k];
        for (var s = 0; s < 5; s++) { var u0 = s / 5; R(g, cc, X + sw * (1 - u0) * (1 - u0), top + 58 + s * (H - 58) / 5, 1 + k, (H - 58) / 5 + 1); } for (s = 0; s < 4; s++) g.drawImage(hd, 0, s * 15, 60, 15, Math.round(X + sw * (1.5 - s * 0.12) - 29), top + s * 15, 60, 15); if (dark && v % 3 === 0 && (f + v) % 80 < 34) R(g, '#c84a4a', Math.round(X + sw * 1.5), top + 1, 2, 2);
      }
      for (x = 0; x < W2; x += 4) { y = base + 5 * Math.sin((x + o2) / 60 + k) + 3 * Math.sin((x + o2) / 23); R(g, dark ? ['#07102a', '#091430'][k] : ['#1c5664', '#133f50'][k], x, y, 4, 500); R(g, dark ? ['#13214a', '#182856'][k] : ['#9cdcd8', '#74bcc4'][k], x, y, 4, 2); }
    }
    return true;
  }
  /* ---- THE ROAD: it comes up from below, round a bend, and goes on and on, and on every post there's somebody round. rd: how much of it one sees, 0 to 1 ---- */
  function roadAt(u, w) { var x = -30 + u * (w + 60), y = 134 - 58 * Math.sin(Math.min(1, u * 1.9) * 1.57) - 14 * u + 7 * Math.sin(u * 9); return [x, y]; }
  function road(M, g, dark, ox, cy) {
    var S = M.s, n = 90, i, e, w = F.B.W; if (!(S.rd > 0)) return; var top = cy - 6 - F.B.VT * 0.25; for (i = 0; i < n * S.rd; i++) { var p = roadAt(i / n, w), q = roadAt((i + 1) / n, w), t = 13 - 9 * (i / n), k = Math.max(1, Math.round(q[0] - p[0])); for (var j = 0; j < k; j++) { var y = p[1] + (q[1] - p[1]) * j / k + top; R(g, '#060a1c', p[0] + j, y, 1, t); R(g, '#9ff0d0', p[0] + j, y - 1, 1, 1); R(g, '#1c3450', p[0] + j, y + t, 1, 2); } if (i % 3 === 0) R(g, '#22385c', p[0], p[1] + t / 2 + top, 3, 1); }
    for (i = 0; i < 26; i++) { var u = Math.pow((i + 0.6) / 26, 0.82); if (u > S.rd) continue; e = roadAt(u, w); var s = 1.25 - u * 0.75, X = Math.round(e[0]), Y = Math.round(e[1] + top), H = Math.round(20 * s), shh = S.shh > 0 && (S.shh + i * 2) % 12 < 6 ? 1 : 0; R(g, '#0a1226', X, Y - H, Math.max(1, 2 * s), H); R(g, '#0a1226', X - 3 * s, Y - H, 6 * s + 1, 1); disc(g, '#8878b4', X + 0.5, Y - H - 5 * s - shh, 5 * s); disc(g, '#c8b8ec', X, Y - H - 5.6 * s - shh, 4.2 * s); for (var z = -1; z < 2; z += 2) { R(g, '#ff9a3c', X + z * 5 * s - 0.5, Y - H - 7 * s - shh, Math.max(1, 2 * s), 4 * s); R(g, '#ffe27a', X + z * 2 * s, Y - H - 7 * s - shh, Math.max(1, 1.6 * s), Math.max(1, 1.6 * s)); } R(g, '#ff9a3c', X - 4 * s, Y - H - 11 * s - shh, 8 * s, 1); }
    /* one small light, a long way below: it goes up as far as the bend. It stops. It goes back. It tries again */
    if (S.truck != null) { var v = S.truck % 260, a = v < 110 ? v / 110 : v < 150 ? 1 : 1 - (v - 150) / 110; u = 0.02 + a * 0.2; e = roadAt(u, w); X = Math.round(e[0]); Y = Math.round(e[1] + top + 5); F.B.glowDisc && 0; for (i = 5; i > 0; i--) { g.globalAlpha = 0.13; disc(g, '#ffe9a0', X, Y, i * 3); } g.globalAlpha = 1; disc(g, '#fff6d0', X, Y, 2); }
  }
  /* the ground: a steel tower. A deck of grating with snow on it, and under it only struts and air */
  function tile(M, g, t, tx, ty, sx, sy, dark) {
    if (t !== 1) return false; var at = function (x, y) { return F.B.tileAt(x, Math.min(14, y)) === 1; }, d = 0; while (d < 40 && at(tx, ty - d - 1)) d++; var l = !at(tx - 1, ty), r = !at(tx + 1, ty), i, e = Math.min(0.75, Math.max(0, d - 3) * 0.05), a = mix('#7cb4bc', '#0e3444', e), b = mix('#3f7484', '#0c2c3c', e), k = mix('#1f4456', '#0a2434', e), hi = mix('#d8fbf4', '#1c5060', e);
    if (d === 0) { R(g, k, sx, sy, T, T); R(g, b, sx, sy + 1, T, 14); R(g, a, sx, sy + 8, T, 3); R(g, hi, sx, sy + 8, T, 1); for (i = 0; i < 4; i++) R(g, k, sx + i * 4 + 1, sy + 12, 2, 2); F.cap(g, sx, sy, tx, l, r); return true; }
    if (d === 1) { R(g, k, sx, sy, T, 5); R(g, b, sx, sy, T, 3); for (i = 0; i < 2; i++) disc(g, hi, sx + 4 + i * 8, sy + 1, 1); if (F.hash(tx, 3) % 3 === 0) F.icicles(g, sx, sy + 5, tx, 2); }
    var c0 = tx; while (at(c0 - 1, ty) && tx - c0 < 60) c0--; var q = (tx - c0) % 4, w = ty % 4; w = (w + 4) % 4;
    /* one bay is four tiles wide and four high: a big X, and a post on each side */
    var u0 = q * T, v0 = w * T; for (i = 0; i < T; i++) { var X = u0 + i; R(g, k, sx + i, sy + X - v0 - 1, 1, 5); R(g, a, sx + i, sy + X - v0, 1, 2); X = 63 - u0 - i; R(g, k, sx + i, sy + X - v0 - 1, 1, 5); R(g, b, sx + i, sy + X - v0, 1, 2); }
    /* (the struts are cut to this tile) */
    if (w === 0 && d > 1) { R(g, k, sx, sy, T, 5); R(g, a, sx, sy + 1, T, 2); }
    if (q === 0 || l) { R(g, k, sx, sy, 6, T); R(g, a, sx + 1, sy, 3, T); R(g, hi, sx + 1, sy, 1, T); if (w === 0) disc(g, hi, sx + 3, sy + 2, 2); } if (r) { R(g, k, sx + 10, sy, 6, T); R(g, b, sx + 11, sy, 4, T); R(g, a, sx + 11, sy, 1, T); }
    return true;
  }
  function tileCut(M, g, t, tx, ty, sx, sy, dark) { if (t !== 1) return false; g.save(); g.beginPath(); var d0 = F.B.tileAt(tx, Math.min(14, ty - 1)) !== 1; g.rect(sx - (d0 ? 4 : 0), sy - (d0 ? 5 : 0), T + (d0 ? 8 : 0), T + (d0 ? 5 : 12)); g.clip(); if (!d0) { g.beginPath(); g.rect(sx, sy, T, T); g.clip(); } tile(M, g, t, tx, ty, sx, sy, dark); g.restore(); return true; }

  /* ---- THE TUNE ---- */
  var T0 = 170, TS = 5, TY = function (i) { return -16 - i * 0.36 - (NOTE[TUNE[i]][0] - 62) * 0.32; };
  function play(M, a) {
    var S = M.s, P = F.B.P, i = a.k, gap = S.t - (S.last || 0), slack = (i === 7 ? 5 : 2.5) * BEAT * (F.B.easy ? 1.5 : 1); if (i === 0) { S.tune = { n: 0, ok: 0, at: -1, bad: 0 }; S.an.forEach(function (o) { if (o.k != null) o.good = 0; }); S.pil = []; S.show = 0; }
    var U = S.tune; if (!U) U = S.tune = { n: 0, ok: 0, at: i - 1, bad: 1 }; var ok = i === U.at + 1 && (i === 0 || gap < slack); if (i === U.at) { ok = 0; if (a.good) { a.good = 0; U.ok--; } } S.last = S.t;
    if (!ok) { U.bad++; wrong(M, a); F.say(tipX(a), a.y - 30, ['BWONK.', 'BLORP.', 'MEEP?', 'BOINK.'][U.bad % 4], '#c8d8dc', 46, 13); if (i > U.at) { for (var j = U.at + 1; j < i; j++) U.bad++; } U.at = Math.max(U.at, i); S.laugh = 34; a.good = 0; if (U.bad === 3 && !M.said[9]) F.soon(9); }
    else {
      U.at = i; U.ok++; a.good = 1; ringIt(M, a, 1.1); S.pil.push({ x: a.x, y: a.y, c: a.c, t: 0 }); F.say(tipX(a), a.y - 40, WORDS[i], a.c, 40, 12);
      /* a small band joins in: the more notes in a row, the more of it */
      var bass = i < 7 ? [48, 55][i % 2] : [43, 50][i % 2], f = function (m) { return 440 * Math.pow(2, (m - 69) / 12); }; if (U.ok > 2) F.tone(f(bass), 0.3, 'triangle', 0.09); if (U.ok > 5) { F.tone(f(bass + (i < 7 ? 16 : 16)), 0.5, 'sine', 0.03); F.tone(7000, 0.03, 'square', 0.008); }
    }
    if (i === 13 && !U.end) { U.end = 1; S.after = 1; U.res = U.ok; if (!U.bad && U.ok === 14) { S.show = 1; F.B.confetti(); } }
  }

  F.level('20-4', {
    init: function (M) {
      M.lamps = []; M.s = { an: [], tv: [], t: 0, pil: [], snd: [], rd: 0, laugh: 0 }; var S = M.s, a, i;
      tv(M, 6, 12, 0); tv(M, 10, 12, 0);
      /* A */
      add(M, 21, 11, 'G'); add(M, 26, 10, 'E'); add(M, 31, 9, 'G');
      /* B: it leans at once, and the TV is where he wants to go */
      S.a1 = add(M, 50, 5, 'A', { loose: 1, lim: 1.15 }); S.tv1 = tv(M, 59, 3, 1, { a: S.a1 });
      /* C: whips */
      S.w1 = add(M, 69.5, 2, 'C', { whip: 1 }); S.w2 = add(M, 84, -5, 'E', { whip: 1 }); S.w3 = add(M, 91, -11, 'G', { whip: 1 });
      /* D: they bow */
      S.bow = [add(M, 113, -17, 'D', { bow: 1, loose: 1, home: 1 }), add(M, 124.5, -17, 'D', { bow: 1, loose: 1, home: 1 }), add(M, 136, -17, 'D', { bow: 1, loose: 1, home: 1 }), add(M, 150.5, -17, 'D', { bow: 1, loose: 1, home: 1, lim: 0.8 })];
      /* E */
      S.tv2 = tv(M, 162, -16, 2, { big: 1.75 }); S.tv2.l.y -= 14;
      /* F */
      S.tu = []; for (i = 0; i < 14; i++) { a = add(M, T0 + 5 + i * TS + (i > 6 ? 1 : 0), 0, TUNE[i], { k: i, home: 1 }); a.y = Math.round(TY(i) * T); a.f.y = a.y + 60; S.tu.push(a); }
      S.tv3 = tv(M, 263, -22, 3); S.pal = { x: 271 * T, y: -22 * T };
    },
    start: function (M) { var g = F.B.gold(); if (g) g.y = 9999; },
    slam: function (M, x, y) {
      var S = M.s, hit = null; S.an.forEach(function (a) { if (Math.abs(x - tipX(a)) < HALF + 8 && Math.abs(y - tipY(a)) < 12) hit = a; }); if (!hit) return false;
      /* it bends right down, and then it lets go */
      hit.go = 13; hit.t = 0; M.stamp = 1; ringIt(M, hit, 1.2, 0); F.tone(98, 0.5, 'sine', 0.14, 49); F.B.haptic(14); F.ring(M, x, y, { max: (F.B.easy ? 11 : 9) * T, c: hexc(hit.c) }); return true;
    },
    ring: function (M, q) { if (q.who === 'same') M.s.an.forEach(function (a) { if (Math.abs(q.x - tipX(a)) < HALF + 8 && Math.abs(q.y - tipY(a)) < 26) { ringIt(M, a, 0.6, 12); a.dip = 5; } }); },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, X = (P.x + 5) / T, Y = (P.y + P.h) / T, Q = M.same, i, a, on, side; S.t++; if (S.laugh > 0) S.laugh--;
      S.pil.forEach(function (q) { q.t++; }); S.snd.forEach(function (q) { q.t++; }); S.snd = S.snd.filter(function (q) { return q.t < 60; });
      for (i = 0; i < S.an.length; i++) {
        a = S.an[i]; a.t++; on = P.rideM === a.m && P.onGround && !P.dead && !M.lift; if (a.sour > 0) a.sour--;
        /* somebody lands on it */
        if (on && !a.on) { a.on = 1; a.dip = 6; if (S.lastA !== a || S.t - (S.offT || 0) > 14) { if (a.k != null) play(M, a); else ringIt(M, a); F.ring(M, P.x + 5, a.y, { max: (a.k != null ? 9 : 6.6) * T, v: 6, c: hexc(a.c) }); } S.lastA = a; if (a.bow) bows(M, a, P); } if (!on && a.on) { a.on = 0; S.offT = S.t; }
        /* Same lands on it, three beats later: he sings it as a round */
        var sm = Q && Q.met && !Q.on && Math.abs(Q.x - tipX(a)) < HALF + 6 && Math.abs(Q.f - tipY(a)) < (a.sm ? 34 : 14) && Q.g; if (sm && !a.sm) { a.dip = 4; if (!(on && a.st < 100 && a.k != null)) ringIt(M, a, 0.45, 12); } a.sm = sm ? 1 : 0;
        if (on && !(a.slip > 0)) { var lo = tipX(a) - HALF - 1, hi = tipX(a) + HALF - 9; if (P.x < lo) { P.x = lo; P.vx = Math.max(0, P.vx); } if (P.x > hi) { P.x = hi; P.vx = Math.min(0, P.vx); } }   /* the knobs at its ends: he can't walk off, only jump */
        a.st = on ? (a.st || 0) + 1 : 0; side = F.clamp((P.x + 5 - tipX(a)) / 13, -1, 1); a.to = 0;
        var wait = (a.loose ? 10 : 4 * BEAT) * (B.easy ? 1.4 : 1); if (on) { var d = Math.abs(side) > 0.3 ? side : a.loose ? 0 : side < 0 ? -1 : 1; if (a.st < wait) a.to = d * 0.12; else if (a.loose) a.to = d * (a.lim || 1); else { a.to = d * Math.min(1.7, 0.4 + (a.st - wait) / 60); if (!S.bent) { S.bent = 1; F.soon(1); } } if (a.bow && a.sm) a.to *= 1.75; }
        if (a.greet > 0) { a.greet--; if (!on) a.to = a.gd * (a.gs || 1); }
        if (a.slip > 0) a.slip--; else if (on && !a.loose && Math.abs(a.b) > 1.45) { a.slip = 50; F.say(tipX(a), a.y - 10, 'whoops', '#d0f0f0', 40, 11); F.tone(500, 0.3, 'sine', 0.05, 160); }
        var stiff = on ? 0.014 : a.greet > 0 ? 0.02 : 0.05; a.vb += (a.to - a.b) * stiff; a.vb *= on || a.greet > 0 ? 0.84 : 0.9; if (S.laugh > 0 && a.k != null) a.vb += Math.sin(S.t * 0.9 + i) * 0.012; a.b += a.vb; a.dip *= 0.86;
        if (a.go > 0) { a.go--; a.dip = 20 * Math.sin((13 - a.go) / 13 * 1.57); if (a.go === 0) { a.dip = -7; a.vb = 0.05; if (on || Math.abs(P.x + 5 - tipX(a)) < 24 && Math.abs(P.y + P.h - tipY(a)) < 30) { P.vy = B.easy ? -12.8 : -12.4; P.onGround = false; P.rideM = null; P.cuttable = false; P.springy = true; P.coyote = 0; P.stretch = 8; P.slam = null; S.whip = (S.whip || 0) + 1; F.say(P.x + 5, a.y - 26, 'WHIP!', '#ffffff', 40, 16); F.tone(300, 0.3, 'triangle', 0.12, 1500); B.shake(3); if (!B.lite) for (var z = 0; z < 8; z++) B.part(P.x + 5, a.y - z * 12, { vx: 0, vy: -3, g: 0.02, life: 18, size: 2, color: a.c }); } } }
      }
      /* the televisions */
      S.tv.forEach(function (q) { if (q.sh > 0) q.sh--; if (q.flash > 0) q.flash--; if (q.on) { q.q = Math.min(1, q.q + 0.05); q.l.r = 46; return; } if (q.a) { var e = Math.abs(q.a.b - 0.92); q.q += (F.clamp(1.5 - e * 2.6, 0, 1) - q.q) * 0.12; if (q.q > 0.78 && ++q.h > 16) tune(M, q); else if (q.q <= 0.78) q.h = 0; if (q.a.on && S.t % 5 === 0) F.tone(300 + q.q * 900 + F.hash(S.t, 1) % 200 * (1 - q.q), 0.04, 'square', 0.008 * (1.3 - q.q)); } });
      if (X > 7 && !S.sn) { S.sn = 1; F.soon(0); } if (S.tv1.on && X > 56 && !S.ho) { S.ho = 1; F.soon(2, 3, 4); }
      if (S.greeted && !S.bw) { S.bw = 1; F.soon(5); } if (S.bow[2].on && S.bow[2].st > 36) F.soon(6);
      /* E: the sketchbook */
      if (X > 159 && X < 168 && P.onGround && !S.bk) { S.bk = 1; S.bt = 0; F.soon(7, 8); } if (S.bk === 1) { S.bt++; if (M.said[8] && !B.line() && S.bt > 100) S.bk = 2; }
      if (M.yel && M.yel.on && M.yel.t > 60 && !S.tv2.on) tune(M, S.tv2); if (S.tune && S.tune.at === 6 && !M.said[10]) F.soon(10);
      if (S.t - (S.last || 0) > 170 && S.tune && !S.tune.end && S.tune.at >= 0) S.tune.bad = Math.max(1, S.tune.bad);
      /* the whole field answers */
      if (S.show && S.show < 400) { S.show++; if (S.show > 40 && S.show % 14 === 0) { i = (S.show - 42) / 14; if (i >= 0 && i < 14) { ringIt(M, S.tu[i], 0.8, 12); S.tu[i].vb += 0.09; } } if (S.show === 60 && (S.gold = B.gold())) S.gt = 0; }
      if (S.gold && !S.gold.got) { S.gt++; var gu = Math.min(1, S.gt / 70); S.gold.x = 248 * T; S.gold.y = (-36 + 12 * gu) * T + Math.sin(S.gt / 14) * 2 * gu; }
      /* G: the road */
      if (X > 257 && P.onGround && !S.g) { S.g = 1; S.gt2 = 0; F.ring(M, P.x, P.y, { max: 34 * T, v: 5, c: '160,255,210' }); }
      if (S.g) { S.gt2++; if (S.gt2 > 30 && S.rd < 1) { S.rd = Math.min(1, S.rd + 0.0075); if (S.gt2 % 7 === 0) F.tone(210 + S.rd * 200, 0.12, 'sine', 0.05, 170 + S.rd * 200); } if (S.gt2 === 130) F.soon(11, 12);
        if (S.g === 1 && M.said[12] && !B.line() && S.gt2 > 200) { S.g = 2; S.shh = 100; tune(M, S.tv3); F.tone(4600, 0.9, 'sawtooth', 0.012, 1500); S.g2 = 0; } if (S.shh > 0) S.shh--;
        if (S.g === 2 && ++S.g2 === 100) { F.soon(13, 14); } if (S.g === 2 && M.said[14] && !B.line() && S.g2 > 110) { S.g = 3; S.g2 = 0; }
        if (S.g === 3) { S.g2++; if (S.g2 === 20) { F.say(P.x + 40, P.y - 26, '...me! I\'m...', '#d4e4ff', 90, 11); F.tone(380, 0.3, 'square', 0.01, 330); } if (S.g2 === 100) F.soon(15); if (M.said[15] && !B.line() && S.g2 > 110) { S.g = 4; S.g2 = 0; } }
        if (S.g === 4) { S.g2++; if (S.g2 === 16) { F.say(P.x + 34, P.y - 26, '...lo?', '#d4e4ff', 80, 11); F.tone(330, 0.25, 'square', 0.01, 300); } if (S.g2 === 90) F.soon(16, 17); if (S.g2 > 90 && S.truck == null && M.said[17]) S.truck = 0; } if (S.truck != null) S.truck++; }
      if (S.g && !S.pic && S.truck > 30 && P.onGround && !B.line() && !B.L.cleared) { S.pic = 1; F.picture(M, 2.2); }
      /* once more? */
      S.mo = S.tune && S.tune.end && S.tune.bad && X > 245 && X < 249.2 && P.onGround;
      /* while he plays, nobody else does */
      if (S.t % 20 === 1 && X > 160 && X < 257 && !(S.tune && S.tune.end && S.t - S.last > 260)) F.music(0);
    },
    kick: function (M) { var S = M.s, P = F.B.P, hit = null; S.tv.forEach(function (q) { if (!q.big && Math.abs(q.x - P.x - 5) < 44 && Math.abs(q.y - P.y - P.h) < 10) hit = q; });
      /* everybody knows how one mends a television */
      if (hit && !S.mo) { hit.sh = 14; F.say(hit.x, hit.y - 56, 'THUNK.', '#ffe8c8', 36, 13); F.tone(120, 0.15, 'square', 0.08, 70); if (hit.p === 1 && !hit.on) tune(M, hit); else if (!hit.on) { hit.flash = 110; F.tone(2400, 0.4, 'sawtooth', 0.012, 1200); } return true; }
      if (S.mo) { S.mo = 0; S.tune = null; S.pil = []; S.an.forEach(function (a) { a.good = 0; }); F.carry(M, 167 * T, -16 * T - 18, 0); M.lift.n = 90; M.lift.h = 60; F.say(F.B.P.x + 5, F.B.P.y - 20, 'AGAIN!', '#fffbe0', 40); return true; } return false; },
    again: function (M) { M.s.an.forEach(function (a) { a.slip = 0; a.go = 0; }); },
    sky: sky, tile: tileCut,
    lead: function (M) { var P = F.B.P; return M.s.tune && !M.s.tune.end ? 50 : 0; },
    front: function (M, g, ox, dark) {
      var S = M.s, i, x, y; S.tv.forEach(function (q) { if (F.seen(q.x - 70, 140)) { if (q.big) scaled(g, q, ox, function () { tvBox(g, 0, 0, q.k, dark); }); else tvBox(g, Math.round(q.x - ox) + (q.sh > 0 ? Math.round(Math.sin(q.sh * 2) * 2) : 0), q.y, q.k, dark); if (q.a) { line(g, dark ? '#1c2c58' : '#28485c', q.x - 30 - ox, q.y - 10, q.x - 40 - ox, q.y + 40, 1); } } });
      for (i = 0; i < S.an.length; i++) if (F.seen(S.an[i].x - 100, 200)) antenna(g, S.an[i], ox, dark);
      if (F.seen(S.pal.x - 60, 120)) moonArt(g, S.pal.x - ox, S.pal.y - 34, dark);
      /* the board at the start of the tune, and the counter at its end */
      if (F.seen(251 * T, 80)) { x = 249.4 * T - ox; y = -22 * T; R(g, dark ? '#16244a' : '#33566a', x + 24, y - 34, 3, 34); R(g, dark ? '#0d1734' : O, x - 8, y - 56, 68, 26); R(g, dark ? '#14224a' : '#fff4dc', x - 7, y - 55, 66, 24); if (!dark) { var U = S.tune; F.text(g, U && U.end ? U.res + ' of 14' : '... of 14', x + 26, y - 47, '#7a3c5c', 11, false); for (i = 0; i < 14; i++) R(g, S.tu[i].good ? S.tu[i].c : '#c8b8a4', x - 3 + i * 4.2, y - 38, 3, 4); } }
    },
    mid: function (M, g, ox) {
      var S = M.s, f = F.B.frame, i; S.tv.forEach(function (q) { if (F.seen(q.x - 70, 140)) { if (q.big) scaled(g, q, ox, function () { screen(M, g, q, ox); }); else screen(M, g, q, ox); } });
      S.an.forEach(function (a) { if (!F.seen(a.x - 60, 120) || F.lit(a.x, a.y)) return; var x = Math.round(tipX(a) - ox), y = Math.round(tipY(a)); if ((f + a.i * 9) % 54 < 30) { F.B.glowDisc(x, y - 3, 13, 'rgba(255,90,80,.9)', 0.7); R(g, '#ff8a7a', x - 1, y - 4, 3, 3); } R(g, '#48609c', x - HALF, y, HALF * 2, 1); });
      if (S.rd >= 1 && !F.B.lite) F.B.glowDisc(S.pal.x - ox, S.pal.y - 34, 60, 'rgba(255,250,220,.5)', 0.25);
    },
    over: function (M, g, ox) {
      var S = M.s, P = F.B.P, x = Math.round(P.x + 5 - ox), i; S.snd.forEach(function (q) { var u = q.t / 60; g.globalAlpha = 1 - u; var X = q.x - ox + Math.sin(q.t / 9 + q.x) * 6, Y = q.y - u * 46; R(g, O, X - 4, Y - 1, 8, 6); oval(g, q.c, X, Y + 2, 3, 2); R(g, q.c, X + 2, Y - 8, 1, 10); R(g, q.c, X + 2, Y - 8, 4, 2); g.globalAlpha = 1; });
      if (S.bk === 1 && S.bt > 10) book(g, x, Math.round(P.y) - 58, M.said[8] ? 1 : 0, Math.min(1, (S.bt - 10) / 12));
      if (S.mo) F.keyTag(g, x, P.y - 28, 'AGAIN'); if (!S.tv1.on && P.onGround && P.x > 56 * T && P.x < 63 * T && M.idle > 40) F.keyTag(g, S.tv1.x - ox, S.tv1.y - 58, 'THE TV');
      if (S.w1.on && S.w1.st > 50 && !S.whip) F.keyTag(g, x, P.y - 28, 'then ▼', 'JUMP');
      if (S.g >= 2 && S.g < 5 && P.onGround && P.x > 255 * T && !(S.g === 4 && S.g2 > 90)) { R(g, O, x + 8, P.y - 6, 7, 11); R(g, '#e8b040', x + 9, P.y - 5, 5, 9); R(g, O, x + 10, P.y - 11, 1, 6); if ((F.B.frame >> 4) % 2) disc(g, '#ff6a5a', x + 11, P.y - 12, 1.5); }
      if (S.shh > 0) { var sc = F.B.seen || [0, F.B.W]; g.globalAlpha = Math.min(1, S.shh / 20, (100 - S.shh) / 10); for (i = 0; i < 12; i++) F.text(g, i < 5 ? 'S' : 'h', sc[0] + 26 + (sc[1] - sc[0] - 52) * i / 11, Math.round(F.B.camY) + 92 - i * 4 + Math.sin(S.t / 5 + i) * 3, '#d8c8f8', 20 - i); g.globalAlpha = 1; }
      if (!F.B.lite) for (i = 0; i < 7; i++) { var X2 = ((i * 83 + F.B.frame * (4 + i % 3)) % (F.B.W + 160)) - 80, Y2 = Math.round(F.B.camY) - F.B.VT + F.hash(i, Math.floor((i * 83 + F.B.frame * (4 + i % 3)) / (F.B.W + 160))) % (240 + F.B.VT); R(g, 'rgba(220,255,245,.22)', X2, Y2, 34, 1); }
    },
    look: function (M) { var S = M.s, P = F.B.P, a = P.rideM && P.rideM.ant; return { s: { an: S.an.map(function (q) { return [Math.round(tipX(q) / T * 10) / 10, Math.round(tipY(q) / T * 10) / 10]; }), on: a ? a.i : -1, b: a ? +a.b.toFixed(2) : 0, sm: a ? a.sm : 0, tv: S.tv.map(function (q) { return +q.q.toFixed(1); }).join(' '), tv1: S.tv1.on, whip: S.whip, tune: S.tune ? [S.tune.at, S.tune.ok, S.tune.bad] : 0, show: S.show, rd: S.rd, g: S.g, gold: S.gold ? [S.gold.x, S.gold.y] : 0 } }; }
  });
  function hexc(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }).join(','); }
  function tune(M, q) { q.on = 1; F.ring(M, q.x, q.y - 20, { max: 10 * T, v: 5, c: '255,244,190' }); F.say(q.x, q.y - 58, 'CLICK!', '#ffe27a', 46, 14); F.tone(660, 0.12, 'triangle', 0.08, 990); F.tone(1320, 0.4, 'sine', 0.05); }
  /* they bow to whoever has just rung: the one before and the one after */
  function bows(M, a, P) { var B = M.s.bow, i = B.indexOf(a); [i - 1, i + 1].forEach(function (k) { var o = B[k]; if (!o) return; o.greet = 12 * BEAT; o.gd = k < i ? 1 : -1; o.gs = k === 3 ? 1.15 : 1; M.s.greeted = 1; }); F.tone(300, 0.4, 'sine', 0.05, 220); }
  /* Chenoa's sketchbook. The left page is full, and the right one is empty */
  function book(g, x, y, last, u) { var w = Math.round(34 * u), i; R(g, O, x - w - 1, y - 1, w * 2 + 2, 38); R(g, '#8a5a3c', x - w, y, w * 2, 36); if (u < 1) return; R(g, '#fffaf0', x - 32, y + 2, 31, 31); R(g, '#fffaf0', x + 1, y + 2, 31, 31); R(g, '#d8d0c0', x - 1, y + 2, 2, 31);
    if (!last) { for (i = 0; i < 3; i++) { disc(g, '#58b8b0', x - 26 + i * 10, y + 26, 3); disc(g, '#58b8b0', x - 29 + i * 10, y + 22, 1.6); disc(g, '#58b8b0', x - 23 + i * 10, y + 22, 1.6); R(g, O, x - 27 + i * 10, y + 25, 1, 1); R(g, O, x - 25 + i * 10, y + 25, 1, 1); } R(g, '#8890a0', x + 14, y + 2, 4, 14); R(g, '#e898a8', x + 13, y + 16, 1, 17); R(g, '#e898a8', x + 18, y + 16, 1, 17); R(g, '#e898a8', x - 18, y + 2, 1, 12); disc(g, '#7a4a34', x + 26, y + 9, 3); disc(g, '#f0c8a0', x + 26, y + 11, 2.4); for (i = 0; i < 6; i++) R(g, ['#ffd23c', '#ff86cc', '#58c8ff'][i % 3], x + 22 + i * 7 % 9, y + 5 + i * 5 % 7, 1, 1); }
    else { R(g, '#e8e0d0', x - 28, y + 8, 22, 1); disc(g, '#c8b8a0', x - 17, y + 20, 5); disc(g, '#fffaf0', x - 17, y + 20, 4); F.text(g, 'PUT HIM', x + 17, y + 24, '#6c5a8c', 7, false); F.text(g, 'HERE.', x + 17, y + 30, '#6c5a8c', 7, false); } }
  function moonArt(g, x, y, dark) { var c = F.pic('q4moon' + (dark ? 'n' : ''), 80, 80, function (q) { if (dark) { disc(q, '#2a3b70', 40, 40, 36); disc(q, '#0a1228', 41, 41, 35); return; } disc(q, '#a89cc4', 40, 40, 36); disc(q, '#e8dcc8', 38, 38, 33); disc(q, '#fff6dc', 34, 34, 26); [[26, 28, 6], [48, 22, 4], [44, 46, 8], [24, 50, 4], [58, 40, 4]].forEach(function (k) { disc(q, '#c8b8b4', k[0], k[1], k[2]); disc(q, '#e0d0bc', k[0] + 1, k[1] + 1, k[2] - 1); }); R(q, '#e8504a', 52, 8, 2, 14); poly(q, '#ff86cc', [[54, 8], [66, 12], [54, 16]]); }); g.drawImage(c, Math.round(x - 41), Math.round(y - 41)); }

  put([14, 10], [21, 9], [26, 8], [31, 7], [38, 6], [40, 6], [50, 3], [53, 3], [69, -1], [69, -3], [69, -5], [77, -6], [84, -8], [84, -10], [88, -13], [91, -14], [91, -16], [94, -19], [104, -19], [106, -19], [113, -19], [119, -20], [124, -19], [130, -20], [136, -19], [143, -21], [150, -19]);
  for (c = 0; c < 14; c++) C.push([T0 + 5 + c * TS + (c > 6 ? 1 : 0), Math.round(TY(c)) - 3]);
  put([254, -24], [256, -24], [277, -24], [279, -24]);
  KinanLevels.register({
    id: 'lab-w20-4', world: 0, name: 'THE ANTENNAS', theme: 500, up: 30, song: 'space',
    spawn: { col: 3, row: 11 },
    areas: [{
      id: 'moon', name: 'THE ANTENNAS', cols: W, heights: h,
      solid: [[35, 8, 46, 14], [57, 3, 65, 14], [73, -4, 79, 14], [95, -17, 108, 14], [156, -16, 171, 14], [245, -22, 284, 14]],
      s2checkpoints: [[37, 7], [62, 2], [97, -18], [157, -17], [258, -23]],
      candles: C, tiles: {}, goldenCandle: { col: 360, row: 5 },
      moon: {
        cues: CUES, len: 284, hue: 'teal', same: 13,
        finds: [['dish', 15, 11], ['snowman', 43, 7], ['bump', 77, -5, { v: 3 }], ['vane', 99, -18], ['pots', 104, -18], ['lights', 160, -17, { cols: 6 }], ['boots', 170, -17], ['dish', 255, -23], ['bump', 282, -23, { v: 1 }]],
        yellow: { col: 166, row: -17, from: 150, to: 257, text: 'Two antennas got married. The reception was GREAT.' },
        hints: [[168, 246, 9]]
      },
      talk: talk,
      goal: { col: 280, row: -23 }
    }]
  });
})();
