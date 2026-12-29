/* ============================================================================
   WORLD 20, THE QUIET, LEVEL 4: THE ANTENNAS
   A high windy field of thin metal under a green aurora. Every antenna sings one note when he lands on it, and lights up what's round it.
     A  one after the other                stand still on one, and after four beats it bends
     B  it leans the way he leans          an old TV: it has snow on the screen, until he leans AWAY from it and stays like that; then it throws him over
     C  the stamp                          it bends right down, and WHIPS him up; the third one is leant first, and throws him that way
     D  they bow                           two of the same note bow to one another; one gap needs the two of them on it, and then so does the last whip
     E  the ledge                          Chenoa's sketchbook, the yellow ring, and a TV that shows how it goes
     F  FOURTEEN OF THEM                   the first two lines of the walking song. Fast enough, and it's a tune, and a staircase. A ring closes round the next one: who lands
                                           as it shuts is in time, and the band plays louder
     G  the road                           black, along the whole sky, and somebody round on every post. One TV left to thump, a spare moon to climb, and up there the
                                           walkie-talkie works
   The golden candle: play the tune without a mistake.
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, W = 396, CUES = 312, h = [], c, BEAT = 27;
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
    ['KINAN', 'Of COURSE. It only works if I lean the WRONG way.', 2.0],
    ['KINAN', 'I don\'t want to SEND him something. I want to HEAR him.', 2.2],
    ['KINAN', 'It works up here! Glitchy! It\'s me! I\'m...', 1.8],
    ['KINAN', '"Hello?"', 0.8],
    ['KINAN', '...He\'s put wool on it.', 1.5],
    ['KINAN', 'Okay. Then I\'ll say it when I\'m there. It\'s better with a face anyway.', 2.6],
    ['KINAN', '"Aim first, bud. THEN let it rip." That\'s Shad. He means pucks.', 2.4],
    ['KINAN', '"Wait for your partner, Kinan." I AM waiting, Sabumnim!', 2.2],
    ['KINAN', 'Nearly! It needs somebody heavier. ...Same? HOP ON!', 2.0]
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
    if (q.flash > 0) { owlTv(g, x, y, f); } if (q.big && S.bk === 1) R(g, 'rgba(8,14,34,.72)', x, y, SW, SH); if (q.q < 0.9) { i = (f * 1.2 + q.k * 20) % 46 - 8; R(g, 'rgba(255,255,255,.28)', x, y + i, SW, 5); } R(g, 'rgba(255,255,255,.14)', x + 2, y + 2, 12, 1); R(g, 'rgba(255,255,255,.14)', x + 2, y + 2, 1, 8); g.restore();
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
    if (!dark) S.pil.forEach(function (q) { x = q.x - ox; if (x < -60 || x > W2 + 60) return; var a = Math.min(1, q.t / 10) * (0.8 + 0.14 * Math.sin(f / 22 + q.x) + (S.show ? 0.2 : 0)); if (q.big) { g.globalAlpha = Math.min(1, a * 0.8); g.drawImage(pillar(q.c), Math.round(x - 58), Math.round(q.y - 290 - (1 - Math.min(1, q.t / 14)) * -60), 116, 310); } g.globalAlpha = q.big ? 1 : a * 0.75; g.drawImage(pillar(q.c), Math.round(x - 36), Math.round(q.y - 236 - (1 - Math.min(1, q.t / 14)) * -60), 72, 256); });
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
  var T0 = 181, TS = 5, TY = function (i) { return -16 - i * 0.36 - (NOTE[TUNE[i]][0] - 62) * 0.32; };
  function play(M, a) {
    var S = M.s, P = F.B.P, i = a.k, gap = S.t - (S.last || 0), want = i === 7 ? 31 : 28, inTime = i > 0 && Math.abs(gap - want) <= (F.B.easy ? 7 : 5), slack = (i === 7 ? 5 : 2.5) * BEAT * (F.B.easy ? 1.5 : 1); if (i === 0) { S.tune = { n: 0, ok: 0, at: -1, bad: 0, it: 0 }; S.tu.forEach(function (o) { o.star = 0; }); S.an.forEach(function (o) { if (o.k != null) o.good = 0; }); S.pil = []; S.show = 0; }
    var U = S.tune; if (!U) U = S.tune = { n: 0, ok: 0, at: i - 1, bad: 1, it: 0 }; var ok = i === U.at + 1 && (i === 0 || gap < slack); if (i === U.at) { ok = 0; if (a.good) { a.good = 0; U.ok--; } } S.last = S.t;
    if (!ok) { U.bad++; wrong(M, a); F.say(tipX(a), a.y - 30, ['BWONK.', 'BLORP.', 'MEEP?', 'BOINK.'][U.bad % 4], '#c8d8dc', 46, 13); if (i > U.at) { for (var j = U.at + 1; j < i; j++) U.bad++; } U.at = Math.max(U.at, i); S.laugh = 34; a.good = 0; if (U.bad === 3 && !M.said[9]) F.soon(9); }
    else {
      U.at = i; U.ok++; a.good = 1; ringIt(M, a, 1.1); if (i === 0) inTime = true; a.star = inTime ? 1 : 0; S.pil.push({ x: a.x, y: a.y, c: a.c, t: 0, big: inTime ? 1 : 0 }); F.say(tipX(a), a.y - 40, WORDS[i], inTime ? '#ffffff' : a.c, 40, inTime ? 16 : 12);
      /* landed as the ring shut: somebody up there joins in, a third higher, and claps */
      if (inTime) { U.it++; if (i) { S.hit = { a: a, t: 0 }; F.B.haptic(8); F.tone(1900, 0.04, 'square', 0.035, 900); F.tone(98, 0.16, 'sine', 0.13, 60); F.tone(440 * Math.pow(2, (a.m0 + ({ 60: 4, 62: 3, 64: 3, 65: 4, 67: 4, 69: 3 }[a.m0] || 4) - 69) / 12), 0.7, 'triangle', 0.07); F.tone(440 * Math.pow(2, (a.m0 + 12 - 69) / 12), 0.5, 'sine', 0.04); if (!F.B.lite) for (var z = 0; z < 9; z++) F.B.part(tipX(a), a.y, { vx: Math.cos(z * 0.7) * 2.4, vy: Math.sin(z * 0.7) * 2.4 - 0.6, g: 0.03, life: 26, size: 2, color: z % 2 ? '#fffbe0' : a.c }); } }
      /* a small band joins in: the more notes in a row, the more of it */
      var bass = i < 7 ? [48, 55][i % 2] : [43, 50][i % 2], f = function (m) { return 440 * Math.pow(2, (m - 69) / 12); }; if (U.ok > 2) F.tone(f(bass), 0.3, 'triangle', 0.09); if (U.ok > 5) { F.tone(f(bass + (i < 7 ? 16 : 16)), 0.5, 'sine', 0.03); F.tone(7000, 0.03, 'square', 0.008); }
    }
    if (i === 13 && !U.end) { U.end = 1; S.after = 1; U.res = U.ok; if (!U.bad && U.ok === 14) { S.show = 1; F.B.confetti(); if (U.it > 9) { F.say(tipX(a), a.y - 62, U.it > 13 ? 'EVERY ONE IN TIME!' : U.it + ' IN TIME!', '#ffe27a', 110, 15); } } }
  }

  F.level('20-4', {
    init: function (M) {
      M.lamps = []; M.s = { an: [], tv: [], t: 0, pil: [], snd: [], rd: 0, laugh: 0 }; var S = M.s, a, i;
      tv(M, 6, 12, 0); tv(M, 10, 12, 0);
      /* A */
      add(M, 21, 11, 'G'); add(M, 26, 10, 'E'); add(M, 31, 9, 'G');
      /* B: it leans at once. The TV is where he wants to go, and it only likes it when he leans away from it */
      S.a1 = add(M, 50, 5, 'A', { loose: 1, lim: 1, home: 1 }); S.tv1 = tv(M, 61, 3, 1, { a: S.a1 });
      /* C: whips. The third one is leant first */
      S.w1 = add(M, 69.5, 2, 'C', { whip: 1 }); S.w2 = add(M, 84, -5, 'E', { whip: 1 }); S.w3 = add(M, 91, -11, 'G', { whip: 1, loose: 1, aim: 1, home: 1 });
      /* D: they bow, down a big staircase; and the last one is a whip for two */
      S.bow = [add(M, 121, -15, 'D', { bow: 1, loose: 1, home: 1 }), add(M, 132.5, -11, 'D', { bow: 1, loose: 1, home: 1 }), add(M, 144, -7, 'D', { bow: 1, loose: 1, home: 1 }), add(M, 159, -4, 'D', { bow: 1, firm: 1, two: 1, home: 1 })];
      /* E */
      S.tv2 = tv(M, 173, -16, 2, { big: 1.75 }); S.tv2.l.y -= 14; S.yx = M.yel.x; M.yel.x = 1e9;   /* (the yellow ring waits until the sketchbook is shut) */
      /* F */
      S.tu = []; for (i = 0; i < 14; i++) { a = add(M, T0 + 5 + i * TS + (i > 6 ? 1 : 0), 0, TUNE[i], { k: i, home: 1 }); a.y = Math.round(TY(i) * T); a.f.y = a.y + 60; S.tu.push(a); }
      S.tv3 = tv(M, 276, -22, 3); S.pal = { x: 281.6 * T, y: -22 * T };
      /* he can stand on the last TV, and from there on the spare moon */
      S.ptv = F.pad(M, S.tv3.x - 33, S.tv3.y - 47, 66); S.pmo = F.pad(M, S.pal.x - 20, S.pal.y - 88, 40, function (m) { m.y = S.pal.y - 88 + (S.sink || 0); });
    },
    start: function (M) { var g = F.B.gold(); if (g) g.y = 9999; },
    slam: function (M, x, y) {
      var S = M.s, hit = null; S.an.forEach(function (a) { if (Math.abs(x - tipX(a)) < HALF + 8 && Math.abs(y - tipY(a)) < 12) hit = a; }); if (!hit) return false;
      /* it bends right down, and then it lets go */
      hit.go = 13; hit.t = 0; hit.pair = hit.two && S.t - (hit.smT || -99) < 34 ? 1 : 0; M.stamp = 1; ringIt(M, hit, 1.2, 0); F.tone(98, 0.5, 'sine', 0.14, 49); F.B.haptic(14); F.ring(M, x, y, { max: (F.B.easy ? 11 : 9) * T, c: hexc(hit.c) }); return true;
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
        var sm = Q && Q.met && !Q.on && Math.abs(Q.x - tipX(a)) < HALF + 6 && Math.abs(Q.f - tipY(a)) < (a.sm ? 34 : 14) && Q.g; if (sm && !a.sm) { a.dip = 4; if (!(on && a.st < 100 && a.k != null)) ringIt(M, a, 0.45, 12); if (a.two && on) F.say(Q.x, a.y - 44, 'SAME.', '#8fe8ff', 44); } a.sm = sm ? 1 : 0; if (sm) a.smT = S.t; if (a.two && sm) a.dip = Math.max(a.dip, 7);
        if (on && !(a.slip > 0)) { var lo = tipX(a) - HALF - 1, hi = tipX(a) + HALF - 9; if (P.x < lo) { P.x = lo; P.vx = Math.max(0, P.vx); } if (P.x > hi) { P.x = hi; P.vx = Math.min(0, P.vx); } }   /* the knobs at its ends: he can't walk off, only jump */
        a.st = on ? (a.st || 0) + 1 : 0; side = F.clamp((P.x + 5 - tipX(a)) / 13, -1, 1); a.to = 0;
        var wait = (a.loose ? 10 : 4 * BEAT) * (B.easy ? 1.4 : 1); if (on) { var d = Math.abs(side) > 0.3 ? side : a.loose ? 0 : side < 0 ? -1 : 1; if (a.st < wait || a.firm) a.to = d * 0.12; else if (a === S.a1 && !S.tv1.on) a.to = d < 0 ? d : d * 0.2; else if (a.loose) a.to = d * (a.lim || 1); else { a.to = d * Math.min(1.7, 0.4 + (a.st - wait) / 60); if (!S.bent) { S.bent = 1; F.soon(1); } } if (a.bow && a.sm) a.to *= 1.75; }
        if (a.aim) { if (on && !(a.go > 0) && !(a.st < 14 && a.kt > 0 && a.kt < 50)) { a.keep = a.b; a.kt = 50; } else if (on) { a.to = a.keep; a.b = a.keep; a.vb = 0; } else if (a.kt > 0 && P.vy > -11 && !P.onGround && Math.abs(P.x + 5 - tipX(a)) < 44) { a.kt--; a.to = a.keep; a.b = a.keep; a.vb = 0; } else a.kt = 0; }   /* it stays leant while he's in the air over it */
        if (a.greet > 0) { a.greet--; if (!on) a.to = a.gd * (a.gs || 1); }
        if (a.slip > 0) a.slip--; else if (on && !a.loose && Math.abs(a.b) > 1.45) { a.slip = 50; F.say(tipX(a), a.y - 10, 'whoops', '#d0f0f0', 40, 11); F.tone(500, 0.3, 'sine', 0.05, 160); }
        var stiff = on ? 0.014 : a.greet > 0 ? 0.02 : 0.05; a.vb += (a.to - a.b) * stiff; a.vb *= on || a.greet > 0 ? 0.84 : 0.9; if (S.laugh > 0 && a.k != null) a.vb += Math.sin(S.t * 0.9 + i) * 0.012; a.b += a.vb; a.dip *= 0.86;
        if (a.go > 0) { a.go--; a.dip = 20 * Math.sin((13 - a.go) / 13 * 1.57); if (a.go === 0) { var lean = a.b; a.dip = -7; a.vb = 0.05; if (a.aim) a.vb = -lean * 0.2; if (on || Math.abs(P.x + 5 - tipX(a)) < 24 && Math.abs(P.y + P.h - tipY(a)) < 30) { P.vy = a.pair ? -15.8 : B.easy && !a.two ? -12.8 : -12.4; if (a.aim && Math.abs(lean) > 0.35) S.fl = { v: S.f3 > 2 ? (lean < 0 ? -4.7 : 4.7) : lean * 4.7, t: 0, n: 30 }; if (a.pair) { S.duo = 1; Q.hide = 1; F.say(P.x + 5, a.y - 50, 'BOTH OF THEM!', '#8fe8ff', 50, 13); } else if (a.two) S.near = (S.near || 0) + 1; P.onGround = false; P.rideM = null; P.cuttable = false; P.springy = true; P.coyote = 0; P.stretch = 8; P.slam = null; S.whip = (S.whip || 0) + 1; F.say(P.x + 5, a.y - 26, 'WHIP!', '#ffffff', 40, 16); F.tone(300, 0.3, 'triangle', 0.12, 1500); B.shake(3); if (!B.lite) for (var z = 0; z < 8; z++) B.part(P.x + 5, a.y - z * 12, { vx: 0, vy: -3, g: 0.02, life: 18, size: 2, color: a.c }); } } }
      }
      /* thrown: as far across as the antenna was leaning */
      if (S.fl) { var fl = S.fl, back = fl.v > 0 ? B.input.left : B.input.right; fl.t++; if (P.onGround && fl.t > 3 || P.dead || M.lift || fl.t > fl.n && !fl.all || fl.t > 6 && back && !fl.all || fl.t > 90) S.fl = null; else P.vx = fl.v; }
      /* two on one antenna: they fly together, and he hangs on to the hood */
      if (S.duo) { S.duo++; if (P.onGround && S.duo > 4 || M.lift || P.dead) { S.duo = 0; Q.hide = 0; Q.q = []; Q.x = P.x - 13; Q.f = P.y + P.h; Q.shx = 0; Q.g = 1; Q.sq = 8; if (X > 164) { S.up2 = 1; F.say(Q.x, Q.f - 34, 'SAAAAAME!', '#8fe8ff', 60, 14); } } }
      if (S.near && !S.up2 && P.onGround && P.rideM && P.rideM.ant === S.bow[3]) F.soon(20);
      /* the TV is on: the antenna lets go, and over he goes */
      if (S.sw > 0) { a = S.a1; S.sw--; a.to = 0; a.b += 0.115; a.vb = 0; if (P.rideM === a.m) P.x = F.clamp(P.x, tipX(a) - HALF, tipX(a) + HALF - 9); if (S.sw === 0) { a.vb = 0.12; if (P.rideM === a.m || Math.abs(P.x + 5 - tipX(a)) < 30 && P.y + P.h > a.y - 40) { P.vy = -9.6; P.onGround = false; P.rideM = null; P.cuttable = false; P.springy = true; P.coyote = 0; P.stretch = 8; P.slam = null; S.fl = { v: 0, t: 0, n: 70, all: 1 }; S.fl.v = F.clamp((61 * T - P.x) / 38, 2.6, 4.8); F.say(P.x + 5, a.y - 26, 'TWANG!', '#ffffff', 46, 16); F.tone(240, 0.35, 'triangle', 0.13, 1300); B.shake(3); } } }
      /* the televisions */
      S.tv.forEach(function (q) { if (q.sh > 0) q.sh--; if (q.flash > 0) q.flash--; if (q.on) { q.q = Math.min(1, q.q + 0.05); q.l.r = 46; return; } if (q.a) { var e = q.a.b + 1; q.q += (F.clamp(1.12 - e * 0.9, 0, 1) - q.q) * 0.12; q.h = q.q > 0.84 && q.a.on ? (q.h || 0) + 1 : Math.max(0, (q.h || 0) - 2); if (q.h && q.h % 9 === 0) F.tone(500 + q.h * 12, 0.05, 'triangle', 0.04); if (q.h > (B.easy || S.f1 > 2 ? 30 : 46)) { tune(M, q); S.sw = 14; } if (q.a.st === 270) F.soon(12); if (q.a.on && S.t % 5 === 0) F.tone(300 + q.q * 900 + F.hash(S.t, 1) % 200 * (1 - q.q), 0.04, 'square', 0.008 * (1.3 - q.q)); } });
      if (X > 7 && !S.sn) { S.sn = 1; F.soon(0); } if (S.tv1.on && X > 59 && P.onGround && !S.ho) { S.ho = 1; F.soon(2, 3, 4); }
      if (S.greeted && !S.bw) { S.bw = 1; F.soon(5); } if (S.bow[2].on && S.bow[2].st > 36) F.soon(6);
      /* E: the sketchbook */
      if (X > 169 && X < 180 && P.onGround && !S.bk) { S.bk = 1; S.bt = 0; S.bp = 0; F.soon(7, 8); } if (S.bk === 1) { S.bt++; if (S.b2 || B_line().indexOf('last page') >= 0 || S.bt > 560) S.b2 = (S.b2 || 0) + 1; var pg = S.b2 ? 2 : S.bt > 84 ? 1 : 0; if (pg !== S.bp) { S.bp = pg; S.bf = 9; F.tone(2600, 0.07, 'sawtooth', 0.012, 900); } if (S.bf > 0) S.bf--; if (S.b2 > 100 && !B.line() || S.b2 > 260 || X > 184) { S.bk = 2; if (!S.tv2.on) tune(M, S.tv2); } }
      if (S.bk === 2 && M.yel.x > 1e8) M.yel.x = S.yx;
      if (M.yel && M.yel.on && M.yel.t > 60 && !S.tv2.on) tune(M, S.tv2); if (S.tune && S.tune.at === 6 && !M.said[10]) F.soon(10); if (S.hit && ++S.hit.t > 24) S.hit = null; if (S.tune && !S.tune.end && S.t - S.last === (S.tune.at === 6 ? 31 : 28)) F.tone(5200, 0.025, 'square', 0.012);
      if (S.t - (S.last || 0) > 170 && S.tune && !S.tune.end && S.tune.at >= 0) S.tune.bad = Math.max(1, S.tune.bad);
      /* the whole field answers */
      if (S.show && S.show < 400) { S.show++; if (S.show > 40 && S.show % 14 === 0) { i = (S.show - 42) / 14; if (i >= 0 && i < 14) { ringIt(M, S.tu[i], 0.8, 12); S.tu[i].vb += 0.09; } } if (S.show === 60 && (S.gold = B.gold())) S.gt = 0; }
      if (S.gold && !S.gold.got) { S.gt++; var gu = Math.min(1, S.gt / 70); S.gold.x = 259 * T; S.gold.y = (-36 + 12 * gu) * T + Math.sin(S.gt / 14) * 2 * gu; }
      /* G: the road */
      if (X > 267 && P.onGround && !S.g) { S.g = 1; S.gt2 = 0; F.ring(M, P.x, P.y, { max: 34 * T, v: 5, c: '160,255,210' }); }
      if (S.g) {
        S.gt2++; if (S.gt2 > 10 && S.rd < 1) { S.rd = Math.min(1, S.rd + 0.0085); if (S.gt2 % 7 === 0) F.tone(210 + S.rd * 200, 0.12, 'sine', 0.05, 170 + S.rd * 200); } if (S.gt2 === 60) F.soon(11, 13); if (S.shh > 0) S.shh--;
        /* the walkie-talkie: the higher he is, the more of it there is */
        var bars = P.rideM === S.pmo ? 3 : P.rideM === S.ptv ? 2 : P.onGround ? (P.y + P.h < S.pal.y - 78 ? 3 : 1) : S.bars || 1; if (bars !== S.bars) { if (bars > (S.bars || 0) && S.ph) for (i = 0; i < bars; i++) F.tone(660 + i * 220, 0.08, 'square', 0.02); S.bars = bars; } if (M.said[13]) S.ph = 1;
        if (S.pmo && P.rideM === S.pmo) { if (!S.mnOn) { S.mnOn = 1; S.sink = 5; F.tone(98, 0.9, 'sine', 0.16, 82); F.tone(392, 0.8, 'triangle', 0.05); B.shake(2); if (!S.mn) { S.mn = 1; S.g = Math.max(S.g, 2); S.g2 = 0; S.pin = P.x; F.ring(M, S.pal.x, S.pal.y - 44, { max: 16 * T, v: 5, c: '255,246,214' }); F.say(S.pal.x, S.pal.y - 118, 'BONG.', '#fff6dc', 60, 14); } } } else S.mnOn = 0; S.sink = (S.sink || 0) * 0.86;
        /* (jumped right over it? Then he talks where he lands) */
        if (!S.mn && X > 283.5 && P.onGround) { S.mn = 1; S.g = Math.max(S.g, 2); S.g2 = 0; S.pin = P.x; }
        /* he stands still up there as long as he talks; and any button is the button */
        if (S.pin != null) { var pr = B.input.jump || B.input.left || B.input.right || B.input.down; if (pr && !S.pr && S.g2 > 24) S.tk = 1; S.pr = pr; if (P.onGround && !P.dead) { P.x = S.pin; P.vx = 0; B.input.jumpBuf = 0; } if (S.g === 4 && S.g2 > 66 && !B_line() && M.said[16] || S.g === 4 && S.g2 > 260) S.pin = null; }
        /* 2: his thumb on the button. 3: it comes back. 4: once more. 5: said */
        if (S.g === 2) { S.g2++; if (S.tk && S.ph || S.g2 > 300) { S.tk = 0; S.g = 2.5; S.g2 = 0; S.ph = 1; F.soon(14); F.tone(900, 0.05, 'square', 0.03, 500); } }
        else if (S.g === 2.5) { if (over_(S, 'Glitchy! It', 420) && ++S.g3 > 10) { S.g = 3; S.g2 = 0; } }
        else if (S.g === 3) { S.g2++; if (S.g2 === 8) { F.say(P.x + 40, P.y - 26, '...me! I\'m...', '#d4e4ff', 90, 11); F.tone(380, 0.3, 'square', 0.01, 330); S.tk = 0; } if (S.g2 > 50 && S.tk || S.g2 > 260) { S.tk = 0; S.g = 3.5; S.g2 = 0; F.soon(15); F.tone(900, 0.05, 'square', 0.03, 500); } }
        else if (S.g === 3.5) { if (over_(S, 'Hello?', 300) && ++S.g3 > 8) { S.g = 4; S.g2 = 0; } }
        else if (S.g === 4) { S.g2++; if (S.g2 === 8) { F.say(P.x + 34, P.y - 26, '...lo?', '#d4e4ff', 80, 11); F.tone(330, 0.25, 'square', 0.01, 300); } if (S.g2 === 62) F.soon(16); if (S.pin == null && S.g2 > 66) F.soon(17); if (S.g2 > 62 && S.truck == null && (S.tl = S.tl || B_line().indexOf('say it when') >= 0 || S.g2 > 700)) S.truck = 0; } if (S.truck != null) S.truck++;
      }
      /* the spare moon lies right across the way: over it, not through it */
      { var mx = S.pal.x, my = S.pal.y - 43, dx = P.x + 5 - mx, fy = P.y + P.h; if (Math.abs(dx) < 52 && fy > my - 44 && P.rideM !== S.pmo) { var need = Math.sqrt(45 * 45 - Math.pow(Math.max(0, my - fy), 2)) + 4; if (Math.abs(dx) < need) { var sd = dx < 0 ? -1 : 1, by = Math.min(4, need - Math.abs(dx)); P.x += sd * by; if (P.vx * sd < 0) P.vx = 0; } } }
      if (S.g >= 4 && !S.pic && S.pin == null && M.said[17] && X > 285 && P.onGround && !P.rideM && !B.L.cleared) { S.pic = 1; M.picY = -90; F.picture(M, 2.4); }
      /* once more? */
      S.mo = S.tune && S.tune.end && (S.tune.bad || S.tune.it < 14 && M.idle > 40 && (!S.gold || S.gold.got)) && X > 256 && X < 260.6 && P.onGround;
      /* while he plays, nobody else does */
      if (S.t % 20 === 1 && X > 171 && X < 268 && !(S.tune && S.tune.end && S.t - S.last > 260)) F.music(0);
    },
    kick: function (M) { var S = M.s, P = F.B.P, hit = null; if (S.g === 2 || S.g === 3) { S.tk = 1; return true; } S.tv.forEach(function (q) { if (!q.big && Math.abs(q.x - P.x - 5) < 44 && Math.abs(q.y - P.y - P.h) < 10) hit = q; });
      /* everybody knows how one mends a television */
      if (hit && !S.mo) { hit.sh = 14; F.say(hit.x, hit.y - 56, 'THUNK.', '#ffe8c8', 36, 13); F.tone(120, 0.15, 'square', 0.08, 70); if (hit === S.tv3 && !hit.on) { tune(M, hit); S.shh = 100; F.tone(4600, 0.9, 'sawtooth', 0.012, 1500); } else if (hit.p === 1 && !hit.on) tune(M, hit); else if (!hit.on) { hit.flash = 110; F.tone(2400, 0.4, 'sawtooth', 0.012, 1200); } return true; }
      if (S.mo) { S.mo = 0; S.tune = null; S.pil = []; S.an.forEach(function (a) { a.good = 0; }); F.carry(M, 178 * T, -16 * T - 18, 0); M.lift.n = 90; M.lift.h = 60; F.say(F.B.P.x + 5, F.B.P.y - 20, 'AGAIN!', '#fffbe0', 40); return true; } return false; },
    /* whoever falls often gets a bit of help, and isn't told */
    fell: function (M) { var S = M.s, c = M.safe.x / T; if (c < 58) S.f1 = (S.f1 || 0) + 1; else if (c > 86 && c < 102) S.f3 = (S.f3 || 0) + 1; },
    again: function (M) { var S = M.s; S.an.forEach(function (a) { a.slip = 0; a.go = 0; }); S.fl = null; if (S.duo) { S.duo = 0; M.same.hide = 0; } },
    photo: function (M, g, x0) { M.s.pil.forEach(function (q) { if (q.x > x0 - 60 && q.x < x0 + 320) for (var i = 0; i < 2; i++) g.drawImage(pillar(q.c), Math.round(q.x - x0 - 40), Math.round(q.y - 236), 80, 256); }); },
    sky: sky, tile: tileCut,
    /* down the staircase of those who bow one has to see the next one before one jumps */
    cam: function (M) { var P = F.B.P, X = P.x / T; return X > 118 && X < 147 && M.gy != null && !M.lift && P.y + P.h < M.gy + 80 ? Math.max(-28 * T, Math.min(40, M.gy - 122)) : null; },
    /* what he looks at is in the picture, too: the TV, or the roof that he'll be thrown to */
    hall: function (M) { var S = M.s, P = F.B.P, n = F.B.seen || [0, F.B.W], to = S.a1.on && !S.tv1.on ? S.tv1.x + 38 : S.w3.on ? 105 * T : 0; return to ? Math.round(Math.max(F.B.camX - 60, Math.min(P.x - 34 - n[0], Math.max(to - n[1], P.x - 180 - n[0])))) : null; },
    front: function (M, g, ox, dark) {
      var S = M.s, i, x, y; S.tv.forEach(function (q) { if (F.seen(q.x - 70, 140)) { if (q.big) scaled(g, q, ox, function () { tvBox(g, 0, 0, q.k, dark); }); else tvBox(g, Math.round(q.x - ox) + (q.sh > 0 ? Math.round(Math.sin(q.sh * 2) * 2) : 0), q.y, q.k, dark); if (q.a) { line(g, dark ? '#1c2c58' : '#28485c', q.x - 30 - ox, q.y - 10, q.x - 40 - ox, q.y + 40, 1); } } });
      for (i = 0; i < S.an.length; i++) if (F.seen(S.an[i].x - 100, 200)) antenna(g, S.an[i], ox, dark);
      if (F.seen(S.pal.x - 60, 120)) moonArt(g, S.pal.x - ox, S.pal.y - 43, dark);
      /* the board at the start of the tune, and the counter at its end */
      if (F.seen(265 * T, 80) && !(S.rd > 0.5)) { x = 263.4 * T - ox; y = -22 * T + Math.round(Math.pow(Math.min(1, S.rd * 2), 2) * 62); g.save(); g.beginPath(); g.rect(x - 12, -22 * T - 80, 90, 80); g.clip(); R(g, dark ? '#16244a' : '#33566a', x + 24, y - 34, 3, 34); R(g, dark ? '#0d1734' : O, x - 8, y - 60, 68, 32); R(g, dark ? '#14224a' : '#fff4dc', x - 7, y - 59, 66, 30); if (!dark) { var U = S.tune; F.text(g, U && U.end ? U.res + ' of 14' : '... of 14', x + 26, y - 51, '#7a3c5c', 11, false); for (i = 0; i < 14; i++) { R(g, S.tu[i].good ? S.tu[i].c : '#c8b8a4', x - 3 + i * 4.2, y - 42, 3, 4); if (S.tu[i].good && S.tu[i].star) R(g, '#f0a020', x - 3 + i * 4.2, y - 45, 3, 2); } if (U && U.end) F.text(g, U.it + ' in time', x + 26, y - 33, '#c07818', 9, false); } g.restore(); }
    },
    mid: function (M, g, ox) {
      var S = M.s, f = F.B.frame, i; S.tv.forEach(function (q) { if (F.seen(q.x - 70, 140)) { if (q.big) scaled(g, q, ox, function () { screen(M, g, q, ox); }); else screen(M, g, q, ox); } });
      S.an.forEach(function (a) { if (!F.seen(a.x - 60, 120) || F.lit(a.x, a.y)) return; var x = Math.round(tipX(a) - ox), y = Math.round(tipY(a)); if ((f + a.i * 9) % 54 < 30) { F.B.glowDisc(x, y - 3, 13, 'rgba(255,90,80,.9)', 0.7); R(g, '#ff8a7a', x - 1, y - 4, 3, 3); } R(g, '#48609c', x - HALF, y, HALF * 2, 1); });
      if (S.rd >= 1 && !F.B.lite) F.B.glowDisc(S.pal.x - ox, S.pal.y - 43, 72, 'rgba(255,250,220,.5)', 0.25);
    },
    over: function (M, g, ox) {
      var S = M.s, P = F.B.P, x = Math.round(P.x + 5 - ox), i; S.snd.forEach(function (q) { var u = q.t / 60; g.globalAlpha = 1 - u; var X = q.x - ox + Math.sin(q.t / 9 + q.x) * 6, Y = q.y - u * 46; R(g, O, X - 4, Y - 1, 8, 6); oval(g, q.c, X, Y + 2, 3, 2); R(g, q.c, X + 2, Y - 8, 1, 10); R(g, q.c, X + 2, Y - 8, 4, 2); g.globalAlpha = 1; });
      if (S.bk === 1 && S.bt > 8) book(g, Math.round(S.tv2.x - ox), -16 * T - 34, S.bp, Math.min(1, (S.bt - 8) / 12), S.bf || 0);
      /* the ring that shuts round the next one: land as it shuts */
      var U = S.tune, nx = U && !U.end && S.tu[U.at + 1], u = nx ? (S.t - S.last) / (U.at === 6 ? 31 : 28) : 9; if (nx && u < 1.3 && F.seen(nx.x - 40, 80)) { var X3 = tipX(nx) - ox, Y3 = tipY(nx) + 3, rr = 19 + Math.max(0, 1 - u) * 34, hot = Math.abs(u - 1) < 0.13; g.globalAlpha = Math.min(1, u * 1.6, (1.3 - u) * 4); g.strokeStyle = O; g.lineWidth = 4; g.beginPath(); g.arc(X3, Y3, rr, 0, 6.2832); g.stroke(); g.strokeStyle = hot ? '#ffffff' : nx.c; g.lineWidth = hot ? 3 : 2; g.beginPath(); g.arc(X3, Y3, rr, 0, 6.2832); g.stroke(); g.globalAlpha = 1; }
      if (S.hit) { var hh = S.hit, v = hh.t / 24; g.globalAlpha = 1 - v; g.strokeStyle = '#fffbe0'; g.lineWidth = 2; g.beginPath(); g.arc(tipX(hh.a) - ox, hh.a.y + 3, 20 + v * 30, 0, 6.2832); g.stroke(); g.globalAlpha = 1; }
      /* where the whip would throw him */
      if (S.w3.on && S.w3.st > 6 && !S.w3.go) { var bb = S.w3.b, q0 = Math.abs(bb) > 0.35 ? bb * 4.7 : 0, xx = P.x + 5, yy = P.y + 8, vy = -12.4; for (i = 1; i < 46; i++) { vy += vy < 0 ? 0.42 : 0.66; yy += vy; xx += i < 30 ? q0 : q0 * 0.6; if (i % 3 === 0) { disc(g, O, xx - ox, yy, 3.4); disc(g, Math.abs(q0) > 2.6 ? '#fff6a0' : '#8fb0d8', xx - ox, yy, 2.3); } if (yy > -17 * T - 4 && vy > 0 && xx > 103 * T) break; } }
      if (S.duo) F.sameDraw(g, x - (P.face || 1) * 12, P.y + P.h + 3, M.same);
      if (S.mo) F.keyTag(g, x, P.y - 28, 'AGAIN'); if (S.g && !S.tv3.on && !S.pic && P.onGround && !P.rideM && Math.abs(P.x - S.tv3.x) < 44) F.keyTag(g, S.tv3.x - ox, S.tv3.y - 60, 'THE TV');
      if (S.w1.on && S.w1.st > 50 && !S.whip || S.bow[3].on && S.bow[3].sm && S.bow[3].st > 30) F.keyTag(g, x, P.y - 34, 'then ▼', 'JUMP');
      if ((S.g === 2 && S.ph && S.g2 > 46 || S.g === 3 && S.g2 > 50) && P.onGround && !(S.g === 2 && B_line())) F.keyTag(g, x, P.y - 34, S.g === 2 ? 'TALK' : 'AGAIN');
      if (S.ph && !S.pic && !(S.g === 4 && S.g2 > 62)) { var fc = P.face || 1, wx = x + fc * 10; R(g, O, wx - 4, P.y - 6, 8, 12); R(g, '#e8b040', wx - 3, P.y - 5, 6, 10); R(g, '#fff0b8', wx - 3, P.y - 5, 6, 2); R(g, O, wx + 1, P.y - 12, 1, 6); if (S.g === 2.5 || S.g === 3.5 ? (F.B.frame >> 2) % 2 : (F.B.frame >> 4) % 2) disc(g, '#ff6a5a', wx + 1.5, P.y - 13, 1.5); var bx = fc > 0 ? wx + 6 : wx - 19; for (i = 0; i < 3; i++) { R(g, O, bx + i * 4, P.y - 5 - i * 3, 4, 6 + i * 3); R(g, i < S.bars ? '#7df0a0' : '#3a4468', bx + 1 + i * 4, P.y - 4 - i * 3, 2, 4 + i * 3); } }
      if (S.shh > 0) { var sc = F.B.seen || [0, F.B.W]; g.globalAlpha = Math.min(1, S.shh / 20, (100 - S.shh) / 10); for (i = 0; i < 12; i++) F.text(g, i < 5 ? 'S' : 'h', sc[0] + 26 + (sc[1] - sc[0] - 52) * i / 11, Math.round(F.B.camY) + 92 - i * 4 + Math.sin(S.t / 5 + i) * 3, '#d8c8f8', 20 - i); g.globalAlpha = 1; }
      if (!F.B.lite) for (i = 0; i < 7; i++) { var X2 = ((i * 83 + F.B.frame * (4 + i % 3)) % (F.B.W + 160)) - 80, Y2 = Math.round(F.B.camY) - F.B.VT + F.hash(i, Math.floor((i * 83 + F.B.frame * (4 + i % 3)) / (F.B.W + 160))) % (240 + F.B.VT); R(g, 'rgba(220,255,245,.22)', X2, Y2, 34, 1); }
    },
    look: function (M) { var S = M.s, P = F.B.P, a = P.rideM && P.rideM.ant; return { s: { an: S.an.map(function (q) { return [Math.round(tipX(q) / T * 10) / 10, Math.round(tipY(q) / T * 10) / 10]; }), on: a ? a.i : -1, b: a ? +a.b.toFixed(2) : 0, sm: a ? a.sm : 0, tv: S.tv.map(function (q) { return +q.q.toFixed(1); }).join(' '), tv1: S.tv1.on, whip: S.whip, tune: S.tune ? [S.tune.at, S.tune.ok, S.tune.bad] : 0, show: S.show, rd: S.rd, g: S.g, gold: S.gold ? [S.gold.x, S.gold.y] : 0 } }; }
  });
  var B_line = function () { return (F.B.line && F.B.line()) || ''; };
  /* has this line been said, to its end? (a line can start a little late; n: after so many frames nobody waits any more) */
  function over_(S, w, n) { S.g2++; var on = B_line().indexOf(w) >= 0; if (S.ow !== w) { S.ow = w; S.oh = 0; S.g3 = 0; } if (on) S.oh = 1; return S.oh && !on || S.g2 > n; }
  function hexc(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }).join(','); }
  function tune(M, q) { q.on = 1; F.ring(M, q.x, q.y - 20, { max: 10 * T, v: 5, c: '255,244,190' }); F.say(q.x, q.y - 58, 'CLICK!', '#ffe27a', 46, 14); F.tone(660, 0.12, 'triangle', 0.08, 990); F.tone(1320, 0.4, 'sine', 0.05); }
  /* they bow to whoever has just rung: the one before and the one after */
  function bows(M, a, P) { var B = M.s.bow, i = B.indexOf(a); [i - 1, i + 1].forEach(function (k) { var o = B[k]; if (!o) return; o.greet = 12 * BEAT; o.gd = k < i ? 1 : -1; o.gs = k === 3 ? 1.15 : 1; M.s.greeted = 1; }); F.tone(300, 0.4, 'sine', 0.05, 220); }
  /* Chenoa's sketchbook, three double pages: everybody; the Stilt, who wouldn't fit; and an empty one. y: its lower edge; f: a page is just turning */
  function crayon(g, c, p, t) { for (var i = 0; i + 1 < p.length; i++) { line(g, c, p[i][0], p[i][1], p[i + 1][0], p[i + 1][1], t || 2); } }
  function scrib(g, c, x, y, w, h) { for (var i = 0; i < h; i++) { var k = F.hash(i, x + y) % 3; R(g, c, x + k, y + i, w - k - F.hash(i, y) % 3, 1); if (i % 3 === 2) R(g, 'rgba(255,255,255,.35)', x + k + 1, y + i, w - 4, 1); } }
  function face(g, x, y, r, skin, hair, o) { o = o || {}; disc(g, hair, x, y - 2, r + 1); disc(g, skin, x, y + 1, r - 1); R(g, '#3a2c44', x - 3, y - 1, 2, 2); R(g, '#3a2c44', x + 2, y - 1, 2, 2); crayon(g, '#c83c50', [[x - 3, y + 3], [x, y + 5], [x + 3, y + 3]], 1); if (o.long) { R(g, hair, x - r - 1, y, 3, r + 4); R(g, hair, x + r - 1, y, 3, r + 4); } if (o.beard) { oval(g, hair, x, y + r - 2, r - 2, 3); } }
  function body(g, x, y, c, legs) { scrib(g, c, x - 6, y, 13, 13); crayon(g, '#3a2c44', [[x - 6, y + 2], [x - 11, y + 8]], 1); crayon(g, '#3a2c44', [[x + 6, y + 2], [x + 11, y + 7]], 1); crayon(g, legs, [[x - 3, y + 13], [x - 3, y + 20]], 2); crayon(g, legs, [[x + 3, y + 13], [x + 3, y + 20]], 2); }
  function squeak(g, x, y, c, s) { disc(g, c, x, y, 6 * s); disc(g, c, x - 6 * s, y - 6 * s, 3 * s); disc(g, c, x + 6 * s, y - 6 * s, 3 * s); disc(g, '#ffd8e4', x - 6 * s, y - 6 * s, 1.4 * s); disc(g, '#ffd8e4', x + 6 * s, y - 6 * s, 1.4 * s); R(g, '#3a2c44', x - 3, y - 2, 2, 2); R(g, '#3a2c44', x + 2, y - 2, 2, 2); R(g, '#ffffff', x - 1, y + 2, 3, 3); }
  function bookPic(n) { return F.pic('q4book' + n, 144, 82, function (g) {
    R(g, '#6c4028', 1, 3, 142, 78); R(g, '#9c6440', 2, 3, 140, 76); R(g, '#e4dccc', 5, 4, 134, 73); R(g, '#fffaf0', 5, 3, 65, 72); R(g, '#fffaf0', 74, 3, 65, 72); for (var i = 0; i < 5; i++) R(g, 'rgba(120,96,80,' + (0.3 - i * 0.055) + ')', 70 - i, 3, 1, 72), R(g, 'rgba(120,96,80,' + (0.3 - i * 0.055) + ')', 73 + i, 3, 1, 72); for (i = 0; i < 9; i++) { R(g, '#8890a4', 69, 7 + i * 8, 6, 2); R(g, '#d8e0f0', 69, 7 + i * 8, 6, 1); }
    if (n === 0) {
      crayon(g, '#5cb85c', [[8, 68], [24, 66], [40, 69], [66, 67]], 2); crayon(g, '#5cb85c', [[78, 67], [100, 69], [120, 66], [136, 68]], 2);
      /* Mom with glitter in her hair, Dad, and three Squeaks */
      face(g, 22, 25, 9, '#f0c09a', '#6e4028', { long: 1 }); body(g, 22, 37, '#e8609c', '#4060a0'); for (i = 0; i < 16; i++) R(g, ['#ffc81c', '#ff6ac0', '#38b8f0'][i % 3], 12 + F.hash(i, 5) % 21, 11 + F.hash(i, 9) % 12, 2, 2);
      face(g, 50, 23, 9, '#e8b48c', '#4a3428', { beard: 1 }); body(g, 50, 36, '#4c9c58', '#3a4468');
      squeak(g, 88, 58, '#48b4ac', 1); squeak(g, 107, 54, '#48b4ac', 1.25); squeak(g, 127, 59, '#48b4ac', 0.9); 
      /* and up there: somebody with a beard on a mountain of wheels */
      for (i = 0; i < 6; i++) { disc(g, '#5c6078', 84 + i * 9, 35, 4); disc(g, '#c8ccd8', 84 + i * 9, 35, 2); } scrib(g, '#e87a3c', 82, 20, 50, 11); scrib(g, '#58a0d8', 96, 10, 16, 10); R(g, '#3a2c44', 101, 13, 2, 3); R(g, '#3a2c44', 106, 13, 2, 3); disc(g, '#ffd23c', 131, 11, 5);
    } else if (n === 1) {
      /* the Stilt goes over four pages: these two are only his legs */
      crayon(g, '#d8707c', [[30, 3], [28, 40], [32, 75]], 3); crayon(g, '#d8707c', [[48, 3], [50, 36], [46, 75]], 3); crayon(g, '#d8707c', [[92, 3], [94, 30], [90, 63]], 3); crayon(g, '#d8707c', [[112, 3], [109, 34], [113, 63]], 3); disc(g, '#b84c60', 29, 40, 4); disc(g, '#b84c60', 50, 37, 4); disc(g, '#b84c60', 94, 31, 4); disc(g, '#b84c60', 110, 34, 4);
      scrib(g, '#3a4468', 82, 62, 14, 6); scrib(g, '#3a4468', 108, 62, 14, 6); crayon(g, '#5cb85c', [[78, 69], [100, 70], [136, 68]], 2); squeak(g, 128, 60, '#48b4ac', 0.7); F.text(g, '3', 12, 69, '#8a7a9c', 9, false); F.text(g, '4', 133, 11, '#8a7a9c', 9, false); crayon(g, '#8a7a9c', [[58, 10], [58, 26]], 1); crayon(g, '#8a7a9c', [[55, 23], [58, 27], [61, 23]], 1);
    } else {
      crayon(g, '#5cb85c', [[8, 68], [24, 66], [40, 69], [66, 67]], 2); face(g, 38, 31, 9, '#f0c09a', '#4c2c1c'); body(g, 38, 43, '#e04450', '#46689e'); crayon(g, '#e04450', [[44, 46], [56, 42]], 3); disc(g, '#f0c09a', 58, 41, 2); 
      /* dots where somebody goes */
      for (i = 0; i < 26; i++) { var a = i / 26 * 6.2832; R(g, '#b49cd8', 106 + Math.cos(a) * 17, 29 + Math.sin(a) * 19, 2, 2); } F.text(g, 'PUT HIM', 106, 57, '#7c4cb8', 12, false); F.text(g, 'HERE.', 106, 68, '#7c4cb8', 12, false); crayon(g, '#5cb85c', [[78, 74], [100, 73], [136, 74]], 1);
    } }); }
  function book(g, x, y, n, u, f) { var c = bookPic(n), h = Math.round(c.height * (0.3 + 0.7 * u)), w = Math.round(c.width * (0.6 + 0.4 * u)); g.drawImage(c, x - (w >> 1), y - h, w, h); if (f > 0) { var k = f / 9, W = Math.round(66 * Math.cos((1 - k) * 3.14)); poly(g, '#f4ecdc', [[x, y - h + 3], [x + W, y - h - 2], [x + W, y - 9], [x, y - 6]]); } }
  function moonArt(g, x, y, dark) { var c = F.pic('q4moon' + (dark ? 'n' : ''), 104, 104, function (q) { if (dark) { disc(q, '#2a3b70', 52, 52, 45); disc(q, '#0a1228', 53, 53, 44); return; } disc(q, '#8f84b4', 52, 52, 45); disc(q, '#c4b4c8', 51, 51, 43); disc(q, '#e8dcc8', 48, 48, 40); disc(q, '#fff6dc', 43, 43, 32); [[32, 34, 8], [60, 25, 5], [56, 58, 10], [28, 62, 5], [75, 48, 5], [48, 82, 5], [72, 74, 4]].forEach(function (k) { disc(q, '#b8a8b0', k[0], k[1], k[2]); disc(q, '#d8c8bc', k[0] + 1, k[1] + 1, k[2] - 1); }); }); g.drawImage(c, Math.round(x - 53), Math.round(y - 53)); if (!dark) { var X = Math.round(x + 26), Y = Math.round(y - 37), w = Math.sin(F.B.frame / 9); R(g, O, X - 1, Y - 25, 4, 26); R(g, '#c8d4ec', X, Y - 24, 2, 25); poly(g, '#ff86cc', [[X + 2, Y - 24], [X + 17, Y - 19 + w], [X + 2, Y - 13]]); } }

  put([14, 10], [21, 9], [26, 8], [31, 7], [38, 6], [40, 6], [46, 4], [54, 1], [57, -1], [60, -1], [69, -1], [69, -3], [69, -5], [77, -6], [84, -8], [84, -10], [88, -13], [91, -14], [95, -17], [99, -20], [103, -20], [109, -19], [112, -19], [121, -17], [127, -17], [132, -13], [138, -13], [144, -9], [152, -9], [159, -7], [159, -11], [160, -15], [162, -19], [166, -20]);
  for (c = 0; c < 14; c++) C.push([T0 + 5 + c * TS + (c > 6 ? 1 : 0), Math.round(TY(c)) - 3]);
  put([265, -24], [267, -24], [276, -27], [281, -30], [290, -24], [292, -24]);
  KinanLevels.register({
    id: 'lab-w20-4', world: 0, name: 'THE ANTENNAS', theme: 500, up: 37, song: 'space',
    spawn: { col: 3, row: 11 },
    areas: [{
      id: 'moon', name: 'THE ANTENNAS', cols: W, heights: h,
      solid: [[35, 8, 46, 14], [59, 3, 66, 14], [73, -4, 79, 14], [103, -17, 116, 14], [167, -16, 182, 14], [256, -22, 303, 14]],
      s2checkpoints: [[37, 7], [64, 2], [105, -18], [168, -17], [269, -23]],
      candles: C, tiles: {}, goldenCandle: { col: 384, row: 5 },
      moon: {
        cues: CUES, len: 304, hue: 'teal', same: 13,
        finds: [['dish', 15, 11], ['snowman', 43, 7], ['bump', 77, -5, { v: 3 }], ['vane', 107, -18], ['pots', 112, -18], ['boots', 181, -17], ['dish', 270, -23], ['snowman', 287, -23], ['bump', 300, -23, { v: 1 }]],
        yellow: { col: 170, row: -17, from: 160, to: 310, text: 'Two antennas got married. The reception was GREAT.' },
        hints: [[86, 100, 18], [118, 165, 19], [179, 257, 9]]
      },
      talk: talk,
      goal: { col: 295, row: -23 }
    }]
  });
})();
