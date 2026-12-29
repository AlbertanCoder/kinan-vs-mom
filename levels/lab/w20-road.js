/* ============================================================================
   THE ENDING, 7: THE ROAD (the last real level of the game)
   A whole world of tiptoeing, and now he may be fast, and he may be loud. 900 tiles, twenty-six lamps, one every 35: at full speed that is exactly four beats, so he
   plays the big drum himself: thump, and run, and thump. Every lamp he lights puts one more instrument into the walking song.
     the Moon's bit        lamps 1 to 5     holes, and the BONG that throws him two beats after the thump
     Mars's bit            lamps 6 to 10    the owls are a bit deaf: the second thump is Same's, three beats behind him
     the Rings' bit        lamps 11 to 15   three spare moons, an owl upside down, and the mirror ball
     the Lost and Found's  lamps 16 to 19   a couch, a gap, and one puck
     the Quiet's bit       lamps 20 to 26   snow and boot prints. The word has got there before him: he only has to run
   DOWN in the air near a post is a dive: it takes him right to it. Lit lamps are where he starts again.
   The kit is space/moon-q.js. What is this level's own: the speed (S.v), the flights (launch), the moons (S.mo), the band (band), the whole backdrop (scene).
   ============================================================================ */
(function () {
  var F = window.KV_DARK, R = F.R, O = F.O, T = 16, FY = 192, GAP = 35, N = 26, CUES = 932, clamp = F.clamp, hash = F.hash, mix = F.mix, sin = Math.sin, cos = Math.cos, PI2 = 6.2832;
  var colOf = function (i) { return 20 + i * GAP; }, LX = function (i) { return colOf(i) * T + 8; };
  var FROM = [0, 172, 345, 530, 676], stretch = function (c) { return c < FROM[1] ? 0 : c < FROM[2] ? 1 : c < FROM[3] ? 2 : c < FROM[4] ? 3 : 4; }, FIRST = [0, 5, 10, 15, 19];
  var AIRC = [   /* the sky over each stretch, top to bottom, then its hills */
    ['#081030', '#142a66', '#2c5490', '#6c9cc0', '#cfe4dc', '#7c98b8', '#5f7ca2'],
    ['#1c0a2c', '#4e1a44', '#963a4c', '#dc7650', '#ffc888', '#b0504c', '#8c3a48'],
    ['#140830', '#3c1470', '#7a2c9c', '#d058a8', '#ffb8c0', '#8a48b0', '#643090'],
    ['#2a1048', '#6c2a74', '#c25088', '#f88c8c', '#ffd8a8', '#b0588c', '#8a4078'],
    ['#040a22', '#0c1f50', '#1c4684', '#3c84b0', '#b0e8dc', '#3a68a0', '#2c5088']
  ];

  /* ---- THE ROAD ITSELF ---- where it isn't there */
  var HOLES = [[39, 47], [74, 86], [109, 121], [144, 156], [179, 191], [206, 219], [274, 296], [309, 323], [350, 364], [384, 395], [414, 466], [484, 520], [563, 576], [626, 633], [667, 671]];
  var SOLID = [], c, i; (function () { var a = 0; HOLES.concat([[912, 912]]).forEach(function (h) { SOLID.push([a, 12, h[0] - 1, 13]); a = h[1] + 1; }); }());
  var BOX = [[602, 6, 604, 11], [643, 6, 645, 11]];   /* two wardrobes, six tiles high */
  var ROVERS = [[212.5, 6], [282.5, 8], [291.2, 8], [317.5, 9]], GATES = [[260, 6], [330.6, 8]], TAXI = { a: 347, b: 364.5, l: 9 };
  var MOONS = [{ c: 389.5, y: 150, r: 40, h: 0 }, { c: 423, y: 150, r: 40, h: 1 }, { c: 440, y: 142, r: 40, h: 2, l: 12 }, { c: 457, y: 150, r: 40, h: 3 }, { c: 492.5, y: 150, r: 40, h: 4 }, { c: 510, y: 120, r: 66, h: 5, l: 14 }];
  var COUCH = [[560.5, 580, -11.7], [623.5, 636, -8.9]], PUCKS = [{ c: 588.5, step: 600.9, to: 615 }, { c: 636.5, step: 641.9, to: 650 }];
  var AFTER = { 389: 397, 457: 469, 510: 524 };   /* from the last moon of a row he lands here */

  var talk = F.AT(CUES, [
    ['GRANDMA', '...Is everybody warm enough?', 2],
    ['KINAN', 'Come on. Come ON. They\'re nearly gone.', 2],
    ['KINAN', 'Nobody took him. Sorry.', 2.6],
    ['KINAN', 'He\'s got it. He\'s RIGHT behind me!', 1.8],
    ['KINAN', 'I can see them!', 1.4]
  ]);

  /* ---- THE BAND ---- one more voice for every lamp. A beat is S.bt frames; everything of one beat is ordered at its start.
     One and two, and hold the rope, / mind the puddle, mind the slope, / left and right and heel and toe, / one and two, and ... (and there it stops: nobody sings over the gap) */
  var TUNE = [67, 64, 67, 64, 69, 67, 64, 0, 65, 62, 65, 62, 67, 65, 62, 0, 67, 64, 67, 64, 69, 67, 72, 0, 67, 64, 67, 64, 0, 0, 0, 0], ROOT = [48, 48, 43, 43, 48, 41, 48, 43], TRI = { 48: [60, 64, 67], 43: [59, 62, 67], 41: [60, 65, 69] };
  function band(M, S) {
    var A = F.B.AudioSys, b = S.beat, n = S.voices, q = S.bt / 60, k = b % 32, bar = k >> 2, in4 = k % 4, r = ROOT[bar], tr = TRI[r], m = TUNE[k], i, j;
    var hz = function (x) { return 440 * Math.pow(2, (x - 69) / 12); }, to = function (x, len, wave, vol, at, o) { A.tone(hz(x), len, Object.assign({ wave: wave, vol: vol, at: at || 0 }, o)); }, no = function (len, freq, vol, at, f) { A.noise(len, { freq: freq, vol: vol, at: at || 0, filter: f || 'highpass' }); };
    if (!A.on || !A.ctx || M.vol === 0) return; if (S.fade != null) n = Math.min(n, S.fade);
    if (n >= 1 && in4 % 2 === 0) A.tone(118, 0.16, { type: 'sine', vol: 0.3, slide: 44 });
    if (n >= 2 && in4 % 2 === 1) { no(0.09, 900, 0.09, 0, 'bandpass'); A.tone(190, 0.07, { type: 'triangle', vol: 0.09, slide: 110 }); }
    if (n >= 3 && m) to(m + 12, q * 0.95, 'flute', 0.075, 0, { env: [0.02, 0.12, 0.6, 0.08] });
    if (n >= 4) to(r + (in4 === 2 ? 7 : 0) - 12, q * 0.8, 'bass', 0.14);
    if (n >= 5) { no(0.03, 7000, 0.035, 0); no(0.04, 7600, 0.05, q / 2); }
    if (n >= 6) for (i = 0; i < 2; i++) to(tr[(b * 2 + i) % 3] + 12, 0.22, 'pluck', 0.05, i * q / 2);
    if (n >= 7 && in4 % 2 === 1) { no(0.1, 1700, 0.11, 0, 'bandpass'); no(0.05, 1500, 0.06, 0.018, 'bandpass'); }
    if (n >= 8 && in4 % 2 === 0) to(r - 12 + (in4 ? 7 : 0), q * 0.9, 'horn', 0.07, 0, { env: [0.02, 0.1, 0.5, 0.05] });
    if (n >= 9 && (k % 8 === 3 || k % 8 === 6)) A.tone(hz(tr[2] + 24), 0.05, { type: 'square', vol: 0.02, at: q / 2 });
    if (n >= 10) for (i = 0; i < 2; i++) to(tr[i + 1], 0.09, 'reed', 0.035, q / 2);
    if (n >= 11) to(r + 12, 0.1, 'bass', 0.08, q / 2);
    if (n >= 12 && in4 === 0) for (i = 0; i < 3; i++) to(tr[i], q * 3.9, 'bow', 0.02, 0, { env: [0.2, 0.4, 0.8, 0.2] });
    if (n >= 13) for (i = 1; i < 4; i += 2) no(0.025, 9000, 0.022, i * q / 4);
    if (n >= 14 && m) to(m + 24, 0.5, 'bell', 0.032);
    if (n >= 15 && in4 === 3) for (i = 0; i < 4; i++) to(tr[i % 3] + 24 + (i === 3 ? 12 : 0), 0.18, 'bell', 0.022, i * q / 4);
    if (n >= 16 && m) to(m + 12 - (m === 72 ? 5 : m === 69 ? 4 : m % 12 === 4 || m === 62 || m === 65 ? 4 : 3), q * 0.8, 'pluck', 0.05);
    if (n >= 17 && !m && k < 28) { to(tr[0] + 24, 0.3, 'bell', 0.04, 0); to(tr[2] + 24, 0.4, 'bell', 0.04, q / 2); }
    if (n >= 18 && m) to(m, q * 0.85, 'horn', 0.05, 0, { env: [0.03, 0.1, 0.7, 0.06] });
    if (n >= 19 && in4 === 0) for (i = 0; i < 2; i++) to(tr[i + 1] + 12, q * 3.8, 'organ', 0.018, 0, { env: [0.25, 0.3, 0.9, 0.3], vib: 5 });
    if (n >= 20 && m) for (i = 0; i < 2; i++) to(m + 12, q * 0.9, 'hollow', 0.03, 0.01 * i, { det: i ? 9 : -8, env: [0.05, 0.1, 0.8, 0.1] });
    if (n >= 21 && k % 8 === 7) for (i = 0; i < 4; i++) A.tone(98 - i * 6, 0.14, { type: 'sine', vol: 0.16, at: i * q / 4, slide: 60 });
    if (n >= 22 && in4 % 2 === 0) { j = [tr[2], tr[1], tr[2] + 5, tr[1] + 3][(k >> 1) % 4]; to(j + 12, q * 1.8, 'bow', 0.028, 0, { env: [0.08, 0.2, 0.8, 0.15] }); }
    if (n >= 23 && k % 8 === 0) no(1.1, 5200, 0.09);
    if (n >= 24 && m) to(m + 24, q * 0.7, 'flute', 0.03, q / 2);
    if (n >= 25 && in4 % 2 === 0) A.tone(72, 0.24, { type: 'sine', vol: 0.24, slide: 38 });
  }
  var ping = function (x, l, v, w) { F.tone(440 * Math.pow(2, (x - 69) / 12), l || 0.4, w || 'triangle', v || 0.07); };

  /* ---- ART ---- */
  /* a street lamp with a branch: 40 wide, 84 high; its foot at (12, 83), the lamp hangs at (29, 20) */
  function postPic() { return F.pic('rdpost', 42, 86, function (g) {
    R(g, '#2c3c6c', 10, 8, 5, 74); R(g, '#7c98d4', 10, 8, 2, 74); R(g, '#c4d8fa', 10, 8, 1, 74); for (var y of [30, 56]) { R(g, '#2c3c6c', 8, y, 9, 4); R(g, '#9cb8ec', 8, y, 9, 1); }
    R(g, '#2c3c6c', 5, 78, 15, 5); R(g, '#7c98d4', 5, 78, 15, 2); R(g, '#1c2850', 3, 83, 19, 3);
    F.line(g, '#2c3c6c', 14, 10, 24, 5, 3); F.line(g, '#9cb8ec', 14, 9, 24, 4, 1); F.line(g, '#2c3c6c', 25, 5, 30, 9, 3); R(g, '#c89030', 27, 10, 7, 2); F.poly(g, '#a87424', [[23, 20], [27, 12], [34, 12], [38, 20]]); F.poly(g, '#ffd070', [[24, 19], [27, 12], [30, 12], [28, 19]]); R(g, '#7c5018', 22, 20, 17, 2);
    R(g, '#a87424', 6, 5, 13, 4); R(g, '#ffd880', 6, 5, 13, 1); }); }
  function bulb(g, x, y, on, t) { if (on) { F.disc(g, '#ffe48c', x, y, 5); F.disc(g, '#ffffff', x - 1, y - 1, 3); } else { R(g, '#3c4a78', x - 1, y - 3, 3, 3); } }
  /* a rover, asleep on a rock: he wakes up when somebody lands on him */
  function roverPic(v, wake) { return F.pic('rdrov' + v + wake, 62, 38, function (g) { var C = [['#e8b04a', '#ffe08c', '#a06a28'], ['#58b0b8', '#a4e4e0', '#2c6c80'], ['#d8645a', '#ffa890', '#8c3444'], ['#8cb860', '#ccec98', '#4c7840']][v % 4], x;
    for (x of [10, 24, 38, 51]) { F.disc(g, O, x, 31, 7); F.disc(g, '#585870', x, 31, 5.5); F.disc(g, '#c4cce0', x, 31, 2); } R(g, C[2], 3, 12, 56, 15); R(g, C[0], 3, 10, 56, 13); R(g, C[1], 3, 10, 56, 3); R(g, C[2], 3, 21, 56, 2); for (x of [20, 32]) { R(g, C[2], x, 14, 1, 7); } R(g, '#fff4dc', 7, 15, 10, 4);
    R(g, C[2], 40, 2, 19, 10); R(g, C[0], 40, 1, 19, 9); R(g, C[1], 40, 1, 19, 2); for (x of [45, 54]) { F.disc(g, O, x, 7, 4); F.disc(g, wake ? '#fff8c8' : C[2], x, 7, 3); if (wake) { R(g, O, x, 5, 2, 3); } else R(g, O, x - 2, 7, 5, 1); } F.line(g, '#8494bc', 12, 10, 8, 1, 1); F.disc(g, wake ? '#8fe8ff' : '#5a6a9c', 8, 1, 1.5); }); }
  /* a small moon with a face */
  var MC = [['#f4d890', '#e0b060', '#b07c44', '#fff4cc'], ['#f8a8c0', '#dc7098', '#a04478', '#ffe0ea'], ['#8ce0d4', '#4cb0b0', '#2c7890', '#dcfff4'], ['#c4a4f4', '#946cd0', '#60429c', '#f0e4ff'], ['#f8b478', '#e08448', '#a45038', '#ffe8c8']];
  function moonPic(k, r) { return F.pic('rdmoon' + k, r * 2 + 2, r * 2 + 2, function (g) { var C = MC[k % 5], x, y, u, v, z, t, n = 0; for (y = -r; y <= r; y++) for (x = -r; x <= r; x++) { u = (x + 0.5) / r; v = (y + 0.5) / r; z = u * u + v * v; if (z > 1) continue; t = -u * 0.5 - v * 0.6 + Math.sqrt(1 - z) * 0.5 + ((x + y & 1) ? 0.05 : -0.05); R(g, t > 0.72 ? C[3] : t > 0.1 ? C[0] : t > -0.32 ? C[1] : C[2], r + x, r + y, 1, 1); }
    for (n = 0; n < 9; n++) { u = n * 2.4 + k; v = r * (0.5 + 0.38 * ((n * 37 + k * 11) % 10) / 10); z = 2 + (n * 5 + k) % 4; F.disc(g, C[2], r + cos(u) * v, r + sin(u) * v, z); F.disc(g, C[1], r + cos(u) * v + 1, r + sin(u) * v + 1, z - 1); } }); }
  function ballPic(r) { return F.pic('rdball', r * 2 + 2, r * 2 + 2, function (g) { var x, y, u, v, z, a, b, h, P = ['#5a3c98', '#8458c4', '#b888ec', '#e4c4ff', '#ffffff', '#ff8cc8', '#7ce4ec']; for (y = -r; y <= r; y++) for (x = -r; x <= r; x++) { u = (x + 0.5) / r; v = (y + 0.5) / r; if (u * u + v * v > 1) continue; z = Math.sqrt(1 - u * u - v * v); a = Math.floor(Math.asin(v) * 7); b = Math.floor(Math.atan2(u, z) * 7 * Math.max(0.3, cos(a / 7))); h = hash(a * 31 + b, 7); var t = -u * 0.5 - v * 0.6 + z * 0.55, m = clamp(Math.floor((t + 0.5) * 3 + (h % 5) / 3 - 0.6), 0, 4); if (h % 13 === 0) m = 5 + h % 2; var e = Math.abs(Math.asin(v) * 7 - a) < 0.1 || Math.abs(Math.atan2(u, z) * 7 * Math.max(0.3, cos(a / 7)) - b) < 0.12; R(g, e ? '#3c2470' : P[m], r + x, r + y, 1, 1); } }); }
  function couchPic(v) { return F.pic('rdcouch' + v, 78, 38, function (g) { var P = v ? ['#4a7ab8', '#86b4e4', '#2c4a80', '#c0dcf8'] : ['#d85c50', '#ff9880', '#8a3040', '#ffc8b0'], a; R(g, P[0], 6, 0, 66, 24); R(g, P[1], 6, 0, 66, 3); R(g, P[2], 0, 12, 12, 22); R(g, P[0], 1, 11, 11, 20); R(g, P[1], 1, 11, 11, 3); R(g, P[2], 66, 12, 12, 22); R(g, P[0], 66, 11, 11, 20); R(g, P[1], 66, 11, 11, 3); for (a of [12, 39]) { R(g, P[1], a, 14, 27, 11); R(g, P[3], a, 14, 27, 3); R(g, P[2], a, 24, 27, 1); } R(g, P[2], 12, 26, 54, 8); R(g, '#3a2030', 5, 34, 4, 4); R(g, '#3a2030', 69, 34, 4, 4); }); }
  function robePic(v) { return F.pic('rdrobe' + v, 56, 102, function (g) { var P = v ? ['#4c9a88', '#8cd4b4', '#2c5c64'] : ['#c07c48', '#f0b478', '#74443c'], y; R(g, P[0], 2, 4, 52, 94); R(g, P[1], 0, 0, 56, 5); R(g, P[2], 0, 5, 56, 2); for (y of [4, 29]) { R(g, P[2], y, 12, 23, 60); R(g, P[0], y + 2, 14, 19, 56); R(g, P[1], y + 2, 14, 19, 2); R(g, P[1], y + 2, 14, 2, 56); } R(g, '#ffd870', 24, 42, 2, 6); R(g, '#ffd870', 30, 42, 2, 6); R(g, P[2], 4, 76, 48, 14); R(g, P[1], 5, 77, 46, 2); R(g, '#ffd870', 25, 82, 6, 3); R(g, P[2], 4, 98, 6, 4); R(g, P[2], 46, 98, 6, 4); R(g, '#fff4dc', 10, 20, 9, 9); R(g, '#e8605a', 12, 23, 5, 3); }); }
  function boom(g, x, u, dark) {   /* the gate over the road: u = 1 up */
    var L = 46, a = -u * 1.35, i; R(g, dark ? '#141e44' : '#5c4470', x - 5, FY - 34, 10, 34); R(g, dark ? '#2a3b70' : '#a088bc', x - 5, FY - 34, 2, 34); g.save(); g.translate(x, FY - 30); g.rotate(a); for (i = 0; i < 6; i++) R(g, dark ? (i % 2 ? '#2a3b70' : '#1a2650') : i % 2 ? '#fff4e4' : '#f0504c', -L + i * 8, -3, 8, 7); R(g, dark ? '#101838' : '#a02c40', -L, 3, 48, 1); g.restore(); if (!dark) { R(g, O, x - 9, FY - 52, 18, 18); F.disc(g, u > 0.5 ? '#7af0a0' : (F.B.frame >> 3) % 2 ? '#ff6a50' : '#7c2430', x, FY - 43, 6); }
  }

  /* what the road is made of, and what hangs under it */
  function tile(M, g, t, tx, ty, sx, sy) {
    if (t !== 1 || ty < 12) return ty < 12; var B = F.B, s = stretch(tx), l = B.tileAt(tx - 1, 12) !== 1, r = B.tileAt(tx + 1, 12) !== 1, i, h = hash(tx, ty), TOP = [['#5c6c8c', '#7c90b0'], ['#8a5058', '#b47468'], ['#3c2c6c', '#5c449c'], ['#a86c58', '#d49c70'], ['#5478b4', '#80a8dc']][s];
    if (ty === 12) {
      /* the snow that the plough left, the road, a yellow dash, and its side */
      for (i = 0; i < 16; i++) { var e = Math.round(1.4 * sin((tx * 16 + i) * 0.21) + 1.2 * sin((tx * 16 + i) * 0.53)); R(g, F.SNOW[2], sx + i, sy - 3 - e, 1, 6 + e); R(g, F.SNOW[0], sx + i, sy - 3 - e, 1, 3); }
      R(g, TOP[0], sx, sy + 2, 16, 8); R(g, TOP[1], sx, sy + 2, 16, 2); if (tx % 3) { R(g, s === 2 ? '#8ff4ff' : '#ffd860', sx + (tx % 3 === 1 ? 4 : 0), sy + 5, tx % 3 === 1 ? 12 : 8, 2); } if (s === 4) for (i = 0; i < 3; i++) R(g, '#e6f2ff', sx + (h >> i * 2) % 14, sy + 3 + i * 2, 3, 1);
      R(g, mix(TOP[0], O, 0.45), sx, sy + 10, 16, 6); R(g, mix(TOP[0], O, 0.7), sx, sy + 15, 16, 1);
      if (s === 0 && h % 3 === 0) { F.oval(g, '#3c4a68', sx + 8, sy + 12, 4, 2); R(g, '#8ca0c0', sx + 5, sy + 14, 6, 1); } if (s === 1) R(g, h % 2 ? '#d88c70' : '#5c2c40', sx + h % 9, sy + 11, 6, 1); if (s === 2) { R(g, ['#ff70c0', '#70e8ff', '#ffe070'][tx % 3], sx, sy + 11, 16, 2); R(g, '#ffffff', sx + 3, sy + 11, 4, 1); } if (s === 3) { R(g, '#6c3c44', sx, sy + 10, 1, 6); R(g, '#f0c890', sx + 3, sy + 12, 9, 1); } if (s === 4) F.icicles(g, sx, sy + 15, tx, 3);
      if (s === 4) for (i = 0; i < 16; i++) { e = Math.round(1.6 * sin((tx * 16 + i) * 0.13) + 1.2 * sin((tx * 16 + i) * 0.31)); R(g, '#8cb0e6', sx + i, sy - 5 - e, 1, 17 + e); R(g, '#c4dcfa', sx + i, sy - 5 - e, 1, 14 + e); R(g, '#e4f0ff', sx + i, sy - 5 - e, 1, 7 + e); R(g, '#ffffff', sx + i, sy - 5 - e, 1, 2); }
      for (i of [l ? 0 : null, r ? 13 : null]) if (i != null) { R(g, O, sx + i, sy + 2, 3, 13); R(g, i ? mix(TOP[1], '#ffffff', 0.2) : TOP[1], sx + i, sy + 2, 3, 3); }
    } else {
      /* girders, and what each world has put under its bit of road */
      var G = [['#3c4c70', '#6c84ac'], ['#5c2c40', '#a4584c'], ['#3c2068', '#7c4cb4'], ['#5c3044', '#a4644c'], ['#2c4880', '#6c98d0']][s]; R(g, G[0], sx, sy, 16, 3); R(g, G[1], sx, sy, 16, 1); if (!l && !r) { F.line(g, G[0], tx % 2 ? sx : sx + 15, sy + 2, tx % 2 ? sx + 15 : sx, sy + 13, 2); R(g, G[0], sx, sy + 12, 16, 3); R(g, G[1], sx, sy + 12, 16, 1); } if (l || r) { R(g, G[0], sx, sy, 16, 6); }
      if (s === 3 && h % 4 === 0) { R(g, '#d8c0a0', sx + 7, sy + 14, 1, 8); g.drawImage(F.garment(h >> 3), 0, 0, 16, 16, sx + 2, sy + 21, 12, 12); } if (s === 4) F.icicles(g, sx, sy + 14, tx, 2); if (s === 2 && tx % 4 === 0) F.disc(g, ['#ff70c0', '#70e8ff', '#ffe070', '#a0ff90'][(tx >> 2) % 4], sx + 8, sy + 16, 3); if (s === 0 && h % 9 === 0) { R(g, G[0], sx + 6, sy + 14, 4, 60); R(g, G[1], sx + 6, sy + 14, 1, 60); } if (s === 1 && h % 11 === 0) { F.poly(g, '#7c3848', [[sx - 14, sy + 14], [sx + 28, sy + 14], [sx + 10, sy + 70]]); F.poly(g, '#a85450', [[sx - 14, sy + 14], [sx + 6, sy + 14], [sx + 9, sy + 66]]); }
    }
    return true;
  }

  /* ---- THE BACKDROP ---- all one long picture: the Moon, Mars, the Rings, the Lost and Found, and the end of the sky */
  var CX = [86, 258, 436, 603, 800];
  function bodyPic(s) { return F.pic('rdbody' + s, [186, 214, 440, 210, 150][s], [186, 214, 230, 330, 150][s], function (g) { var x, y, u, v, z, t, i, r;
    if (s === 0) { r = 92; for (y = -r; y <= r; y++) for (x = -r; x <= r; x++) { u = x / r; v = y / r; z = u * u + v * v; if (z > 1) continue; t = -u * 0.4 - v * 0.7 + Math.sqrt(1 - z) * 0.5; R(g, t > 0.68 ? '#eef4f6' : t > 0.24 ? '#cddbe6' : t > -0.1 ? '#a8bed4' : t > -0.45 ? '#8099c0' : '#627cac', 93 + x, 93 + y, 1, 1); } for (i = 0; i < 15; i++) { u = i * 2.4; v = 14 + (i * 41) % 66; z = 3 + (i * 7) % 11; F.oval(g, '#7c94bc', 93 + cos(u) * v, 93 + sin(u) * v, z, z * 0.8); F.oval(g, '#98aeca', 94 + cos(u) * v, 94.5 + sin(u) * v, z - 1.5, z * 0.8 - 1.5); } }
    else if (s === 1) { r = 106; for (y = -r; y <= r; y++) for (x = -r; x <= r; x++) { u = x / r; v = y / r; z = u * u + v * v; if (z > 1) continue; t = -u * 0.4 - v * 0.7 + Math.sqrt(1 - z) * 0.5 + 0.14 * sin(y * 0.16 + sin(x * 0.05) * 2); R(g, t > 0.66 ? '#ffd090' : t > 0.24 ? '#f49860' : t > -0.1 ? '#dc6c50' : t > -0.45 ? '#b04850' : '#883450', 107 + x, 107 + y, 1, 1); } for (i = 0; i < 90; i++) R(g, '#a04048', 40 + i * 1.3, 120 + sin(i * 0.13) * 7 + i * 0.14, 3, 3); F.oval(g, '#fff4e0', 100, 5, 30, 4); }
    else if (s === 2) { var ring = function (back) { for (i = 0; i < 26; i++) { var a = 118 + i * 3.8, C = ['#ffd0f0', '#e08cd8', '#fff0c8', '#a868d8', '#8ce8f0'][(i * 3 >> 1) % 5]; if (i % 9 === 7) continue; for (var q = 0; q < 720; q++) { var w = q / 720 * PI2, Y = sin(w) * a * 0.24, X = cos(w) * a; if ((sin(w) < 0) !== back) continue; R(g, C, 220 + X * 0.985 - Y * 0.17, 115 + X * -0.17 + Y * 0.985, 2, 2); } } }; ring(true); r = 84; for (y = -r; y <= r; y++) for (x = -r; x <= r; x++) { u = x / r; v = y / r; z = u * u + v * v; if (z > 1) continue; t = -u * 0.4 - v * 0.6 + Math.sqrt(1 - z) * 0.5; i = Math.floor((y + x * 0.17 + 90) / 12) % 4; R(g, mix(['#ffc89c', '#f8a08c', '#ffdcb0', '#e88898'][i], t > 0.3 ? '#fff4d8' : '#6c2c8c', t > 0.6 ? 0.45 : t > 0.3 ? 0.15 : t > -0.1 ? 0.12 : t > -0.42 ? 0.38 : 0.6), 220 + x, 115 + y, 1, 1); } ring(false); }
    else if (s === 3) { R(g, '#7c3c68', 10, 0, 190, 330); R(g, '#b86c80', 10, 0, 5, 330); R(g, '#5c2854', 190, 0, 10, 330); for (y = 8; y < 330; y += 44) { R(g, '#4c2050', 17, y, 172, 36); R(g, '#e8a088', 10, y + 36, 190, 5); R(g, '#ffd0a4', 10, y + 36, 190, 2); for (x = 24, i = 0; x < 168; i++) { z = hash(x + y, 3); u = 14 + z % 16; v = 14 + (z >> 4) % 18; t = F.HUES[(z >> 3) % 8]; if (z % 4) { if (z % 5 === 0) F.disc(g, mix(t, '#c06088', 0.25), x + u / 2, y + 35 - u / 2, u / 2); else { R(g, mix(t, '#c06088', 0.25), x, y + 36 - v, u, v); R(g, mix(t, '#ffffff', 0.35), x, y + 36 - v, u, 2); } } x += u + 5; } } }
    else { r = 60; for (y = -r; y <= r; y++) for (x = -r; x <= r; x++) { u = x / r; v = y / r; z = u * u + v * v; if (z > 1) continue; t = -u * 0.4 - v * 0.7 + Math.sqrt(1 - z) * 0.5; R(g, t > 0.55 ? '#dcecfc' : t > 0.15 ? '#90b8e4' : t > -0.2 ? '#5c84c4' : '#3c5ca0', 75 + x, 88 + y, 1, 1); } R(g, '#e8705c', 56, 14, 38, 20); R(g, '#ffa88c', 56, 14, 38, 3); F.poly(g, '#7c4478', [[51, 15], [75, 0], [99, 15]]); for (x of [60, 70, 82]) { R(g, '#ffe48c', x, 20, 6, 7); } R(g, '#fff4dc', 73, 3, 5, 7); }
  }, true); }
  /* the hills in between: 256 wide, 210 high, their foot far below */
  function hillPic(s, v, near) { return F.pic('rdhill' + s + v + near, 256, 250, function (g) { var A = AIRC[s], c1 = near ? A[6] : A[5], hi = mix(c1, '#ffffff', 0.22), lo = mix(c1, A[0], 0.28), x, y, i, h, w, base = near ? 74 : 60;
    if (s === 0) { for (x = 0; x < 256; x++) { y = base - [22, -9, 14][v] * (1 - cos(x / 256 * PI2)) * 0.5 * (near ? 1.4 : 1) - [6, 12, 9][v] * (1 - cos(x / 128 * PI2)) * 0.5; R(g, c1, x, y, 1, 250); R(g, hi, x, y, 1, 3); } for (i = 0; i < 7; i++) { x = hash(i, v + 3) % 230 + 10; y = base + 34 + hash(i, 9) % 70; w = 7 + hash(i, v) % 15; F.oval(g, lo, x, y, w, w * 0.35); F.oval(g, hi, x, y + w * 0.35, w * 0.8, 1); } }
    else if (s === 1) { for (x = 0; x < 256; x++) R(g, lo, x, base + 30 + [5, -4, 7][v] * (1 - cos(x / 256 * PI2)), 1, 250); for (i = 0; i < 3; i++) { x = 10 + i * 84 + hash(i, v) % 18; w = 34 + hash(i, v + 5) % 24; h = 24 + hash(i, v + 2) % 50; F.poly(g, c1, [[x + 5, base + 30 - h], [x + w - 5, base + 30 - h], [x + w + 12, base + 70], [x - 12, base + 70]]); R(g, hi, x + 5, base + 30 - h, w - 10, 3); for (y = base + 38 - h; y < base + 60; y += 9) R(g, lo, x + 2, y, w - 5, 2); } R(g, c1, 0, base + 68, 256, 250); }
    else if (s === 2) { for (i = 0; i < 16; i++) { h = 20 + hash(i, v * 3 + near) % 70; x = i * 16; R(g, c1, x + 1, base + 50 - h, 14, 250); R(g, hi, x + 1, base + 50 - h, 14, 2); for (y = base + 54 - h; y < 250; y += 7) R(g, lo, x + 1, y, 14, 2); } }
    else if (s === 3) { for (i = 0; i < 9; i++) { x = i * 30 - 6; h = hash(i, v + 1) % 46; w = 34; if (i % 3 === 2) F.disc(g, c1, x + 18, base + 32 - h, 20); else R(g, c1, x, base + 20 - h, w, 250); R(g, hi, x + 3, base + 20 - h, w - 6, 2); R(g, c1, x, base + 40, w, 250); if (i % 3 === 0) { R(g, lo, x + 6, base + 30 - h, 10, 14); R(g, lo, x + 20, base + 30 - h, 8, 14); } } }
    else { x = 0; i = 0; while (x < 256) { w = 38 + hash(i, v) % 26; if (x + w > 246) w = 256 - x; h = 14 + hash(i, v + 7) % 40; y = base + 40 - h; R(g, c1, x, y, w, 250); F.poly(g, mix(c1, '#ffffff', 0.08), [[x - 2, y + 1], [x + w / 2, y - w * 0.4], [x + w + 2, y + 1]]); for (var q = 0; q < 4; q++) { F.line(g, '#cfe4f8', x + w / 2, y - w * 0.4 - 3 + q, x - 3, y - 2 + q, 1); F.line(g, '#cfe4f8', x + w / 2, y - w * 0.4 - 3 + q, x + w + 3, y - 2 + q, 1); } if (h > 20 && hash(i, v + 2) % 2) R(g, '#ffd888', x + w * 0.3, y + 9, 6, 8); if (h > 20 && hash(i, v + 4) % 2) R(g, '#ffd888', x + w * 0.62, y + 9, 6, 8); x += w; i++; } }
  }, true); }
  var shade = function (id, c) { return F.pic('rdn' + id, c.width, c.height, function (g) { g.drawImage(c, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#131c40'; g.fillRect(0, 0, c.width, c.height); var m = F.canvas(c.width, c.height); m[1].drawImage(c, 0, 0); m[1].globalCompositeOperation = 'source-in'; m[1].fillStyle = '#080c1e'; m[1].fillRect(0, 0, c.width, c.height); g.globalCompositeOperation = 'source-atop'; g.drawImage(m[0], 1, 2); }, true); };
  /* where one country ends and the next begins: the last (or first) 80 dots of the other one, thinner and thinner */
  function soften(g, s, v, k, left, dark, x, y) { var id = s + '.' + v + k + left + (dark ? 'n' : ''); g.drawImage(F.pic('rdsoft' + id, 80, 250, function (q) { var c = hillPic(s, v, k); if (dark) c = shade('h' + s + v + k, c); q.drawImage(c, left ? 0 : -176, 0); q.globalCompositeOperation = 'destination-in'; var e = q.createLinearGradient(0, 0, 80, 0); e.addColorStop(left ? 0 : 1, 'rgba(0,0,0,1)'); e.addColorStop(left ? 1 : 0, 'rgba(0,0,0,0)'); q.fillStyle = e; q.fillRect(0, 0, 80, 250); }, true), x + (left ? 0 : 176), y); }
  /* the whole road, far away in the sky: twenty-six lamps, and the lantern at the end of it. Where he has been it shines */
  var WAY = function (u) { var B = F.B, L = B.seen || [0, B.W], w = L[1] - L[0]; return [L[0] + w * (0.06 + 0.88 * u + 0.03 * sin(u * 9)), 104 - 62 * u + 15 * sin(u * 7.5 + 0.4)]; };
  function wayDraw(M, g, cy) {
    var S = M.s, B = F.B, i, p, q; if (!S.L) return; for (i = 0; i < 104; i++) { p = WAY(i / 104); q = WAY((i + 1) / 104); var on = S.L[Math.floor(i / 4)].on; g.globalAlpha = 0.6; F.line(g, on ? '#ffe9ac' : '#2c3c70', p[0], cy + p[1], q[0], cy + q[1], i > 70 ? 1 : 2); }
    for (i = 0; i < N; i++) { p = WAY((i + 0.5) / N); g.globalAlpha = 0.6; var y = cy + p[1]; R(g, S.L[i].on ? '#fff6d0' : '#3c4c84', p[0], y - 5, 1, 5); if (S.L[i].on) { B.glowDisc(p[0], y - 6, 6 + (S.L[i].t < 20 ? 10 : 0), 'rgba(255,226,140,.9)', 0.5); R(g, '#ffffff', p[0] - 1, y - 7, 3, 2); } }
    g.globalAlpha = 1; p = WAY(clamp(B.P.x / (N * GAP * T), 0, 1)); R(g, '#ff5a50', p[0] - 1, cy + p[1] - 3 - (B.frame >> 3) % 2, 3, 3);
    p = WAY(1); q = 0.5 + 0.2 * sin(B.frame / 5) + 0.15 * sin(B.frame / 13); var z = 1 - 0.6 * S.n / N; B.glowDisc(p[0] + 5, cy + p[1] - 5, 12 * z, 'rgba(255,190,90,.9)', q); R(g, '#ffd070', p[0] + 4, cy + p[1] - 6, 2, 3);
  }
  var S0 = function () { return F.B.frame; };
  function scene(M, g, dark, ox, y0, h) {
    var c, p, q, B = F.B, W = B.W, cy = y0 + B.VT, k, i, x = (ox + W / 2) / T, s = stretch(x), u = 0, s2 = s, near = 14; for (i = 1; i < 5; i++) if (Math.abs(x - FROM[i]) < near) { s = i - 1; s2 = i; u = (x - FROM[i] + near) / (2 * near); }
    var sky = function (A, a) { var q = g.createLinearGradient(0, cy - 40, 0, cy + 250); for (i = 0; i < 5; i++) q.addColorStop([0, 0.24, 0.5, 0.76, 1][i], A[i]); g.globalAlpha = a; g.fillStyle = q; g.fillRect(0, y0, W, h); g.globalAlpha = 1; };
    if (dark) { k = g.createLinearGradient(0, y0, 0, y0 + h); k.addColorStop(0, '#02030c'); k.addColorStop(0.7, '#070b20'); k.addColorStop(1, '#0d1330'); g.fillStyle = k; g.fillRect(0, y0, W, h); } else { sky(AIRC[s], 1); if (u > 0) sky(AIRC[s2], u); }
    for (i = 0; i < 70; i++) { var X = ((hash(i, 61) - ox * 0.03) % (W + 10) + W + 10) % (W + 10), Y = y0 + hash(i, 67) % Math.max(150, B.VT + 150); R(g, i % 6 ? (dark ? '#4a5c98' : '#c8d8ff') : '#ffffff', X, Y, i % 11 ? 1 : 2, 1); }
    var up = cy * 0.16, body = function (s) { X = Math.round(W * 0.6 + (CX[s] * T - ox - W / 2) * 0.17); var c = bodyPic(s), w = c.width; if (X + w / 2 < 0 || X - w / 2 > W) return; Y = cy + [118, 126, 96, 120, 74][s] - up * 1.6; var al = s === 3 ? Math.min(clamp((x - FROM[3] + 12) / 12, 0, 1), clamp((FROM[4] + 14 - x) / 12, 0, 1)) : 1; if (al <= 0) return; g.globalAlpha = al; g.drawImage(dark ? shade('b' + s, c) : c, Math.round(X - w / 2), Math.round(Y - c.height / 2)); g.globalAlpha = 1; };
    if (!B.lite) for (k = 0; k < 2; k++) { q = clamp((x - 660) / 40, 0, 1); if (q <= 0) break; g.globalAlpha = q * (dark ? 0.35 : 1); for (i = 0; i < W; i += 6) { var e = 0.5 + 0.5 * sin(i / 41 + S0() / 70 + k * 2) * sin(i / 17 - S0() / 110), top = cy + 26 + k * 16 + 13 * sin(i / 60 + S0() / 90 + k); if (e < 0.12) continue; for (p = 0; p < 6; p++) { g.fillStyle = (k ? 'rgba(180,130,255,' : 'rgba(100,255,190,') + (e * 0.3 * (1 - p / 6)).toFixed(2) + ')'; g.fillRect(i, top + p * 11, 6, 11); } } g.globalAlpha = 1; }
    for (i = 4; i >= 0; i--) body(i);
    wayDraw(M, g, cy);
    for (k = B.lite ? 1 : 0; k < 2; k++) { p = k ? 0.4 : 0.22; var a = Math.floor(ox * p / 256), foot = Math.round(cy + (k ? 118 : 92) - cy * (k ? 0.34 : 0.22)); for (i = a; i * 256 - ox * p < W; i++) { X = i * 256 - ox * p; var wc = (ox + X + 128) / T; var a0 = stretch(wc), v0 = (i % 3 + 3) % 3, aL = stretch((ox + X - 128) / T), aR = stretch((ox + X + 384) / T); c = hillPic(a0, v0, k); g.drawImage(dark ? shade('h' + a0 + v0 + k, c) : c, Math.round(X), foot); if (aL !== a0) soften(g, aL, v0, k, 1, dark, Math.round(X), foot); if (aR !== a0) soften(g, aR, v0, k, 0, dark, Math.round(X), foot); } var f = foot + 246; if (f < y0 + h) R(g, dark ? '#080c1e' : mix(AIRC[s][6], AIRC[s][1], 0.4), 0, f, W, y0 + h - f); }
    /* mist, and nobody knows how far down */
    k = g.createLinearGradient(0, 176, 0, 262); var m = dark ? [6, 9, 26] : [1, 3, 5].map(function (e) { return parseInt(mix(AIRC[s][1], AIRC[s2][1], u).substr(e, 2), 16); }); k.addColorStop(0, 'rgba(' + m + ',0)'); k.addColorStop(1, 'rgba(' + m + ',.95)'); g.fillStyle = k; g.fillRect(0, 176, W, Math.max(0, y0 + h - 176));
    return true;
  }

  /* ---- THE LAMPS ---- */
  function say(x, y, w, c, t, z) { F.say(x, y, w, c, t, z); }
  function yell(o) { [0, 0.09].forEach(function (a, i) { F.B.AudioSys.tone([392, 523][i] * (o || 1), 0.13, { type: 'square', vol: 0.045, at: a, slide: [440, 494][i] * (o || 1) }); }); }
  var SORRY = ['SORRY!', 'SORRY!', 'I MADE IT UP!', 'SORRY!', 'NOT TAKEN! SORRY!', 'SORRY!'], OHS = ['Oh!', 'OH!', 'Ohhh.', 'Is THAT so!', 'Oh! Well!', 'Oh!', 'Hoo!'];
  function thump(M, l) {
    var S = M.s, P = F.B.P; l.hop = 14; if (l.on) { ping(84 + l.i % 5, 0.3, 0.05); S.boost = Math.max(S.boost, 14); return; }
    if (l.i === N - 1) { if (!S.end) { S.end = { k: 0 }; F.tone(150, 0.12, 'sine', 0.1, 90); } return; }
    l.n++; if (l.big && !l.told) { l.told = 1; S.hold = { l: l, k: 0, x: P.x }; return; }
    var a = S.beatOff == null ? 99 : S.beatOff; if (a <= 5 && S.n > 1) { say(l.x + 2, l.y - 104, '♪', '#ffe27a', 44, 18); l.hop = 24; S.perf = (S.perf || 0) + 1; for (var i = 0; i < 6; i++) F.B.part(l.x + 14, l.y - 62, { vx: cos(i) * 2, vy: sin(i) * 2, g: 0.03, life: 24, size: 2, color: i % 2 ? '#ffe27a' : '#ffffff' }); }
    say(P.x + 5, P.y - 16, l.i > 22 ? 'sorry...' : SORRY[l.i % 6], '#fffbe0', 44, 13); yell(l.i > 22 ? 0.75 : 1);
    if (l.deaf && l.n < 2) { l.lift = 70; l.wait = 170; say(l.x, l.y - 100, 'What?', '#ffc890', 44); M.stamp = 1; F.tone(300, 0.14, 'triangle', 0.05, 380); F.ring(M, P.x + 5, P.y + 10, { max: 19 * T, v: 9 }); return; }
    light(M, l);
  }
  function light(M, l, same) {
    var S = M.s, B = F.B, i; if (l.on) return; l.on = 1; l.t = 0; l.wait = 0; S.n++; S.voices = S.n; if (S.n === 1 || l.big) { S.mt = 0; S.beat = Math.ceil(S.beat / 8) * 8 % 32; S.go = 1; }
    F.ring(M, l.x + (l.up ? 0 : 17), l.up ? l.y + 8 : l.y - 60, { max: (same ? 34 : l.big ? 31 : 27) * T, v: same ? 20 : 13, c: '255,226,150' }); S.boost = same ? 44 : 30; if (same && B.P.x > l.x + 5 * T) F.ring(M, B.P.x + 60, B.P.y, { max: 26 * T, v: 20, c: '143,232,255' });
    if (!l.quiet) say(l.x + 8, l.up ? l.y + 58 : l.y - 98, OHS[l.i % 7], '#ffc890', 40); F.tone(1700, 0.03, 'square', 0.05); B.AudioSys.tone(2300, 0.03, { type: 'square', vol: 0.03, at: 0.05 }); [0, 4, 7, 12].forEach(function (q, k) { ping(72 + q, 0.5 - k * 0.06, 0.035); }); B.haptic(12); if (!S.hold && !S.mo) B.freeze(2);
    for (i = 0; i < 10; i++) B.part(l.x + 17, l.up ? l.y + 4 : l.y - 62, { vx: cos(i * 0.63) * 2.2, vy: sin(i * 0.63) * 2.2, g: 0.04, life: 20 + i, size: 2, color: i % 2 ? '#fff6d0' : '#ffd870', glow: true });
  }
  /* what is seen for the first time in stretch s is painted before he gets there: while he stands still */
  function warm(s) { if (s > 4) return; for (var v = 0; v < 3; v++) for (var n = 0; n < 2; n++) shade('h' + s + v + n, hillPic(s, v, n)); shade('b' + s, bodyPic(s)); if (s === 2) MOONS.forEach(function (m, k) { shade('moo' + k, m.r > 50 ? ballPic(m.r) : moonPic(m.h, m.r)); }); }
  /* the first lamp of a stretch: he stops, and says all of it */
  function holdTick(M) {
    var S = M.s, H = S.hold, l = H.l, P = F.B.P, k = ++H.k, z = l.i ? 0.72 : 1, at = function (n) { return k === Math.round(n * z); }, d = l.deaf ? 1 : 0; if (k === 26 && !H.up) warm(FIRST.indexOf(l.i) + 1);
    P.x = H.x; P.vx = 0; S.v = 0; F.B.input.jumpBuf = 0; P.face = 1;
    if (H.up) {   /* and one of them is upside down */
      if (k === 6) { say(l.x, l.y + 62, 'I can\'t hear you!', '#ffc890', 100, 12); say(l.x, l.y + 76, 'You\'re upside down!', '#ffc890', 100, 12); F.tone(500, 0.2, 'triangle', 0.06, 380); l.lift = 90; } if (k === 74) { M.words = []; say(l.x - 4, l.y - 50, 'So are YOU!', '#fffbe0', 60, 16); yell(1.1); } if (k === 112) light(M, l); if (k > 120) S.hold = null; return;
    }
    /* the first and the last owl get all of it; the ones between something of their own. He stands at the post: the words are beside it */
    var fx = l.x - 84, fi = FIRST.indexOf(l.i), long = 60 + d * 60, mine = function (y, w, len, c, z) { say(fx, P.y - y, w, c || '#fffbe0', len, z || 15); }, owl = function (w, len) { l.lift = 200; l.hop = 12; say(l.x + 8, l.y - 100, w, '#ffc890', len); F.tone(300, 0.14, 'triangle', 0.05, 380); };
    if (at(14)) owl('What?', 40);
    if (fi === 0 || fi === 4) { if (at(38)) { mine(50, 'NOBODY TOOK HIM!', 130 * z); yell(1); } if (at(78)) { mine(32, 'I MADE IT UP!', 90 * z); yell(1.06); } if (at(116)) { mine(14, 'SORRY!', 60 * z, '#ffe27a', 18); yell(1.2); F.B.shake(2); } }
    if (fi === 1) { if (at(34)) { mine(50, 'NOBODY TOOK HIM!', 60); yell(1); } if (at(72)) owl('Nobody\'s COOKING?', 50); if (at(112)) { mine(28, 'TOOK! HIM! SORRY!', 60, '#ffe27a', 16); yell(1.2); F.B.shake(2); } }
    if (fi === 2) { if (at(38)) { mine(34, 'He\'s right HERE!', 90 * z); yell(1.06); } if (at(84)) { l.hop = 12; say(M.same ? M.same.x + 6 : fx, FY - 44, 'SAME!', '#8fe8ff', 50, 15); F.tone(523, 0.12, 'square', 0.05, 660); } if (at(118)) owl('Oh, HIM!', 60); }
    if (fi === 3) { if (at(34)) { mine(50, 'NOT TAKEN!', 100 * z); yell(1); } if (at(74)) owl('Not even a BIT?', 44); if (at(112)) { mine(28, 'Not a BIT! SORRY!', 60 * z, '#ffe27a', 16); yell(1.2); F.B.shake(2); } }
    if (d) { if (at(140)) { l.lift = 200; say(l.x, l.y - 100, 'WHAT?', '#ffc890', 40, 13); F.tone(280, 0.14, 'triangle', 0.05, 420); } if (at(176)) H.same = 1; if (H.same && k > 176 * z) { var q = k - 176 * z; if (q % 14 < 1) { if (q < 1) M.words = []; say(l.x - 66 + q * 1.5, l.y - 34 - q * 0.9, 'SAME!', '#8fe8ff', 50, 13 + q / 7); F.tone(523 + q * 6, 0.12, 'square', 0.05, 660); l.hop = 12; } if (q > 44) { light(M, l, 1); S.hold = null; } } return; }
    if (at(150)) light(M, l); if (k > 158 * z) S.hold = null;
  }

  /* ---- HOW HE MOVES HERE ---- */
  var fall = function (vy, dy) { var y = 0, n = 0; do { vy = Math.min(9, vy + (vy < 0 ? 0.42 : 0.66)); y += vy; n++; } while (!(vy > 0 && y >= dy) && n < 200); return n; };
  /* thrown: up with vy, and over to x. He can brake (LEFT), and he can dive */
  function launch(M, vy, x, w, c) { var S = M.s, B = F.B, P = B.P; P.vy = vy; P.onGround = false; P.rideM = null; P.slam = null; P.springy = true; P.cuttable = false; P.coyote = 0; P.stretch = 8; B.input.jumpBuf = 0; var n = fall(vy, FY - 18 - P.y); S.fly = n + 6; S.fv = clamp((x - P.x - 5) / n, 0, 9); S.v = Math.max(S.v, S.fv); if (w) say(P.x + 5, P.y - 8, w, c || '#ffe27a', 40, 15); B.dust(P.x + 5, P.y + 18, 7, 'rgba(240,248,255,.9)'); }
  function step(P, d) { var B = F.B; while (d) { var q = clamp(d, -4, 4), x = d > 0 ? P.x + P.w + q - 1 : P.x + q; for (var y of [P.y + 2, P.y + 10, P.y + P.h - 3]) if (B.solid(Math.floor(x / T), Math.floor(y / T))) return false; P.x += q; d -= q; } return true; }
  function speed(M) {
    var S = M.s, B = F.B, P = B.P, I = B.input, X = P.x + 5, go = I.right && !I.left, V = S.V, i, sv, n;
    if (S.boost > 0) S.boost--;
    if (P.slam) {   /* the dive: down to the next post, if there's one in reach */
      if (S.fly) S.fly = 0; if (!S.dive) { S.dive = 1; P.slamT = Math.min(P.slamT, 5); S.dv = null; for (i of S.L) if (i.moon == null && !(i.on && i.x < X - T) && i.x - X < 11 * T && i.x - X > -4 * T) { n = (P.slam === 'spin' ? P.slamT : 0) + Math.max(1, (FY - 18 - P.y) / 9.5); if (go || Math.abs(i.x - X) < 4 * T) { S.dv = clamp((i.x - 9 - X) / n, -4, 13); } break; } if (S.dv == null) S.dv = go ? Math.min(S.v || 3.2, 6) : 0; }
      step(P, S.dv); if (B.frame % 2 === 0) S.trail.push([P.x, P.y, 10]); return;
    }
    if (S.dive) { S.dive = 0; if (go) { P.vx = 3.2; S.v = Math.max(S.v, V); } }
    if (S.fly > 0) { S.fly--; sv = S.fv; if (I.left && !I.right) S.fv = Math.max(0.5, S.fv * 0.95); if (P.onGround && S.fly < 60) S.fly = 0; }
    else if (go && P.vx > 1) {
      sv = V; if (S.end || S.tired > 0) sv = V - (V - 1.7) * S.tired; if (stretch(X / T) === 4 && !S.tired) sv = V * 1.16;
      /* so that he is at the next post on the first beat of a bar: a bit faster, or a bit slower. He never notices */
      if (S.go && P.onGround && !S.tired) for (i of S.L) if (!i.on && i.x > X) { n = (i.x - X) / sv; var b4 = S.bt * 4, t = Math.round((S.mt + n) / b4) * b4 - S.mt, r = t > 9 ? n / t : 1; if (r > 1.14 || r < 0.88) { t = Math.round((S.mt + n) / S.bt) * S.bt - S.mt; r = t > 9 ? n / t : 1; } sv *= clamp(r, 0.93, 1.09); break; }
      if (S.boost) sv += 0.9 * Math.min(1, S.boost / 20); S.v = Math.max(3.2, S.v); S.v += clamp(sv - S.v, -0.12, 0.11); sv = S.v;
      /* whoever jumps for something to land on, lands on it */
      if (!P.onGround) for (i of S.aim) if (!i.off && i.x > X - T && i.x - X < 13 * T && P.y + 18 < i.y + 4) { n = fall(P.vy, i.y - P.y - 18); t = X + sv * n; if (Math.abs(t - i.x) < 3.6 * T) sv += (clamp((i.x - X) / n, 1.5, 8) - sv) * (B.easy ? 1 : 0.5); break; }
    } else { S.v = Math.abs(P.vx); return; }
    P.vx = Math.min(3.2, sv); if (sv > 3.2 && !step(P, sv - (go ? 3.2 : 3.07))) { S.v = 3.2; S.fv = Math.min(S.fv, 3.2); } if (P.onGround) P.anim += (sv - 3.2) * 0.045;
  }
  /* running round a small moon: down is where the moon is */
  function moonPut(M) { var S = M.s, Q = S.mo, m = Q.m, P = F.B.P, d = m.r + 9 + Q.h, x = m.x + sin(Q.th) * d, y = m.y - cos(Q.th) * d, f = Q.w < 0 ? -1 : 1, k = Math.min(3.2, Math.abs(Q.w) * 60); P.face = f; P.vx = k * f; P.x = x - 5 - P.vx; P.y = y - 9; P.vy = 0; P.slam = null; P.onGround = true; S.pad.off = false; S.pad.x = x - 14; S.pad.y = P.y + P.h; P.rideM = S.pad; S.tilt = Q.th; }
  function moonTick(M) {
    var S = M.s, B = F.B, P = B.P, I = B.input, X = P.x + 5, Y = P.y + 9, i, m, Q, d, t;
    if (S.cool > 0) S.cool--;
    if (S.arc) { Q = S.arc; t = ++Q.t / Q.n; P.x = Q.x0 + (Q.x1 - Q.x0) * t - 5; P.y = Q.y0 + (Q.y1 - Q.y0) * t - sin(t * 3.1416) * Q.h - 9; P.vx = 0; P.vy = 0; P.slam = null; S.tilt = Q.t0 + (Q.t1 - Q.t0) * t; I.jumpBuf = 0; if (t >= 1) { S.arc = null; if (Q.m) moonOn(M, Q.m); else { P.vy = 2; P.vx = 3.2; S.v = S.V; S.tilt = 0; S.fly = 20; S.fv = S.V; } } return true; }
    if (!S.mo) { if (P.onGround || M.lift || S.cool > 0 || P.x < 380 * T || P.x > 520 * T) return false; for (m of MOONS) { d = Math.hypot(X - m.x, Y - m.y); if (d < m.r + 9 + (P.vy > -2 || Y < m.y - 20 ? 24 : 12)) { moonOn(M, m); return true; } } return false; }
    Q = S.mo; m = Q.m; var dir = (I.right ? 1 : 0) - (I.left ? 1 : 0), w = PI2 / (S.bt * (m.r > 50 ? 4 : 2)) * dir * (S.boost ? 1.15 : 1); Q.w += (w - Q.w) * 0.14; if (S.hold) Q.w = 0; Q.th += Q.w; Q.h = Math.max(0, Q.h + (Q.hv || 0)); if (Q.h > 0) Q.hv = (Q.hv || 0) - 0.5; else Q.hv = 0; Q.k++; t = Math.atan2(sin(Q.th), cos(Q.th)); moonPut(M);
    if (B.frame % 5 === 0 && Math.abs(Q.w) > 0.04 && !Q.h) B.part(m.x + sin(Q.th - Q.w * 3) * m.r, m.y - cos(Q.th - Q.w * 3) * m.r, { vx: 0, vy: -0.3, life: 16, size: 2, color: '#ffffff' });
    if (S.hold) { I.jumpBuf = 0; return true; }
    var l = m.l != null ? S.L[m.l] : null, near = l && Math.abs(t) > 2.0; S.near = near && !l.on ? l : null; if (near && (I.down && !S.dn || S.kick)) { S.boom = 8; if (l.on) thump(M, l); else { l.told = 1; l.n++; l.hop = 14; F.tone(98, 0.4, 'sine', 0.2, 45); B.shake(3); if (m.r > 50) { say(X, Y - 10, 'SORRY!', '#fffbe0', 44, 14); yell(1.15); light(M, l); } else { say(X, Y - 14, 'SORRY!', '#fffbe0', 44, 14); yell(1.1); S.hold = { l: l, k: 0, up: 1, x: P.x }; } } } S.dn = I.down; S.kick = 0;
    if (I.jumpBuf > 0) {
      I.jumpBuf = 0; i = MOONS.indexOf(m); if (t > -1.35 && t < 1.75 && Q.w >= -0.01 && !Q.h) {
        var nx = AFTER[Math.floor(m.c)] ? null : MOONS[i + 1], x1, y1; if (nx) { x1 = nx.x + sin(-0.75) * (nx.r + 9); y1 = nx.y - cos(0.75) * (nx.r + 9); } else { x1 = AFTER[Math.floor(m.c)] * T; y1 = FY - 14; }
        S.mo = null; S.pad.off = true; P.rideM = null; P.onGround = false; X = m.x + sin(Q.th) * (m.r + 9); Y = m.y - cos(Q.th) * (m.r + 9); d = Math.hypot(x1 - X, y1 - Y); S.arc = { x0: X, y0: Y, x1: x1, y1: y1, t: 0, n: Math.round(clamp(d / 7.4, 22, 44) * S.bt / 27), h: 34 + d * 0.06, m: nx, t0: t, t1: nx ? PI2 - 0.75 : PI2 }; m.sq = 12; B.SFX.jump && B.SFX.jump(); ping(76 + i * 2, 0.4, 0.06); S.boost = 20;
      } else if (!Q.h) { Q.hv = 5; B.SFX.jump && B.SFX.jump(); }
    }
    return true;
  }
  function moonOn(M, m) { var S = M.s, P = F.B.P, dx = P.x + 5 - m.x, dy = P.y + 9 - m.y; S.mo = { m: m, th: Math.atan2(dx, -dy), w: PI2 / (S.bt * (m.r > 50 ? 4 : 2)), h: Math.max(0, Math.hypot(dx, dy) - m.r - 9), k: 0 }; S.fly = 0; m.sq = 12; if (!m.awake) F.ring(M, m.x, m.y, { max: m.r + 74, v: 7, c: '255,226,190' }); m.awake = 1; P.slam = null; F.tone(220 + m.h * 30, 0.2, 'triangle', 0.08, 330 + m.h * 40); F.B.dust(P.x + 5, P.y + 12, 5, 'rgba(255,240,220,.9)'); if (!F.B.input.right && !F.B.input.left) S.mo.w = 0; moonPut(M); }

  F.level('20-road', {
    init: function (M) {
      var B = F.B, S = M.s = { t: 0, help: 0, need: 0, L: [], n: 0, voices: 0, bt: B.easy ? 34 : 27, mt: 0, beat: 0, v: 0, fv: 0, fly: 0, boost: 0, tilt: 0, trail: [], aim: [], tired: 0, lead: 0, fade: null }, i, o; S.V = GAP * T / (4 * S.bt);
      for (i = 0; i < N; i++) S.L.push({ i: i, x: LX(i), y: FY, on: 0, t: 0, n: 0, hop: 0, lift: 0, miss: 0, big: FIRST.includes(i) ? 1 : 0, deaf: i > 4 && i < 10 ? 1 : 0, moon: null });
      MOONS.forEach(function (m, k) { m.x = m.c * T; m.sq = 0; m.awake = 0; if (m.l != null) { o = S.L[m.l]; o.moon = k; o.up = 1; o.x = m.x; o.y = m.y + m.r; } }); S.pad = F.pad(M, 0, 0, 28, null, { off: true });
      S.rov = ROVERS.map(function (q, k) { var r = { x: q[0] * T, y: FY - 26, sq: 0, wake: 0, v: k, to: [221.5, 291.2, 299.6, 326.5][k] * T }; r.m = F.pad(M, r.x - 27, r.y, 54); S.aim.push(r); return r; });
      S.gate = GATES.map(function (q) { return { x: q[0] * T, l: S.L[q[1]], u: 0 }; });
      S.taxi = { x: TAXI.a * T, v: 0, st: 0 }; S.taxi.m = F.pad(M, S.taxi.x, FY - 24, 58, function (m) { m.x = S.taxi.x; });
      S.couch = COUCH.map(function (q, k) { var r = { x: q[0] * T, y: FY - 20, to: q[1] * T, vy: q[2], sq: 0, v: k }; r.m = F.pad(M, r.x - 30, r.y, 60); S.aim.push(r); return r; });
      S.puck = PUCKS.map(function (q) { var r = { x: q.c * T, y: FY - 4, x0: q.c * T, sx: q.step * T, sy: FY - 36, to: q.to * T, st: 0, t: 0, sq: 0 }; r.m = F.pad(M, r.sx - 15, r.sy, 30, null, { off: true }); r.aim = { x: r.sx, y: r.sy, off: 1 }; S.aim.push(r.aim); return r; });
      S.heap = [698, 703, 708, 713, 732, 736, 740, 744, 748, 766, 770, 774, 778, 782, 802, 806, 810, 814, 818, 838, 843, 848].map(function (c, k) { return { x: c * T, t: 0, k: k, at: 0 }; }); S.roll = null; S.hoo = 0;
      S.aim.sort(function (a, b) { return a.x - b.x; });
    },
    start: function () { warm(0); },
    kick: function (M) {   /* a puck; a post; the owl on a moon */
      var S = M.s, P = F.B.P, X = P.x + 5, r, l; if (S.mo) { S.kick = 1; return true; }
      for (r of S.puck) if (r.st < 2 && r.x > X - 20 && r.x - X < 4.5 * T) { r.st = 2; r.t = 0; r.fx = r.x; r.fy = r.y; F.tone(240, 0.1, 'square', 0.07, 520); F.B.shake(2); say(r.x, r.y - 22, 'TOCK!', '#ffe27a', 30, 13); return true; }
      for (l of S.L) if (l.moon == null && Math.abs(l.x - X) < 2.6 * T && P.onGround && !S.hold && !(l.n && l.wait)) { F.tone(98, 0.3, 'sine', 0.16, 50); F.B.shake(2); thump(M, l); return true; }
      return true;
    },
    slam: function (M, x, y) {
      var S = M.s, l = null; F.tone(98, 0.45, 'sine', 0.22, 44); if (S.end) return true; for (var q of S.L) if (q.moon == null && Math.abs(q.x - x) < 5 * T) l = q; F.ring(M, x, y, { max: 5 * T, v: 6 }); F.B.haptic(14); if (x < 180 * T) S.bong = { t: S.go ? clamp(S.mt - Math.round(S.mt / S.bt) * S.bt, -8, 8) : 0, x: x }; if (x > 684 * T) { q = S.go && S.beatOff != null && S.beatOff <= 6; S.roll = { x: x, r: 8, n: 0, max: (q ? 26 : 13) * T }; S.rolled = 1; if (q && !l) say(x, y - 44, '\u266a', '#ffe27a', 44, 18); } if (l) thump(M, l); return true;
    },
    ring: function (M, q) { if (q.who !== 'same') return; for (var l of M.s.L) if (l.wait > 0 && !l.on && Math.abs(l.x - q.x) < 8 * T) { l.n++; l.hop = 20; for (var i = 0; i < 3; i++) say(F.B.camX + 30 + i * 46, 76 + i * 15 + F.B.camY, 'SAME!', '#8fe8ff', 40 + i * 8, 13 + i * 3); [523, 587, 784].forEach(function (f, k) { F.B.AudioSys.tone(f, 0.11, { type: 'square', vol: 0.05, at: k * 0.09 }); }); light(M, l, 1); } },
    fell: function (M) { var S = M.s, l = null; for (var i of S.L) if (i.on && i.moon == null) l = i; if (l) l.falls = (l.falls || 0) + 1; S.fly = 0; S.arc = S.mo = null; S.bong = null; S.v = 0; S.tilt = 0; },
    pre: function (M) {
      var S = M.s, B = F.B, P = B.P, I = B.input, X, i, l, r, q, x, n; S.t++; q = B.easy ? 34 : 27; if (q !== S.bt) { S.bt = q; S.V = GAP * T / (4 * q); } M.notes.length = 0; if (M.t % 20 === 1) F.music(false); for (i of B.pets()) if (i.x < P.x - 260) { i.x = P.x - 230; }
      if (!S.g) S.g = B.gold(); if (S.g && !S.g.got) { S.g.x = 151 * T; S.g.y = -50 + sin(S.t / 14) * 2; }
      /* the band */
      if (S.go) { S.mt++; if (S.mt % S.bt === 1) { if (!S.hold && !(S.end && S.end.k < 236)) band(M, S); S.beat = (S.beat + 1) % 32; } q = S.mt % (S.bt * 2); S.beatOff = Math.min(q, S.bt * 2 - q); }
      for (l of S.L) { l.t++; if (l.hop > 0) l.hop--; if (l.lift > 0) l.lift--; if (l.wait > 0 && --l.wait === 0) { say(l.x, l.y - 60, 'SAME!', '#8fe8ff', 44, 14); light(M, l, 1); } }
      if (S.tilt && !S.mo && !S.arc) { S.tilt = Math.atan2(sin(S.tilt), cos(S.tilt)) * 0.8; if (Math.abs(S.tilt) < 0.06) S.tilt = 0; }
      S.trail = S.trail.filter(function (e) { return --e[2] > 0; }); for (r of MOONS) if (r.sq > 0) r.sq--;
      /* a fall ends at the last lamp, and quickly */
      if (M.lift) { if (M.lift.n > 44) M.lift.n = 44; S.mo = S.arc = null; S.pad.off = true; S.tilt = 0; S.v = 0; return; }
      l = null; for (i of S.L) if (i.on && (!l || i.i > l.i)) l = i; q = l && l.moon != null ? MOONS[l.moon] : null; M.safe = q ? { x: q.x - 30, y: q.y - q.r - 46 } : { x: (l ? l.x - 1.6 * T : 4 * T), y: FY - P.h - (l ? 30 : 0) };
      q = M.same; if (q) q.hide = q.x > 380 * T && q.x < 521 * T && q.f !== FY || S.mo ? 1 : 0;
      if (S.end) { endTick(M); return; }
      if (S.hold) { if (S.mo) moonTick(M); holdTick(M); if (!S.hold && I.right && !S.mo) { P.vx = 3.2; S.v = S.V; } return; }
      if (moonTick(M)) return;
      speed(M); X = P.x + 5;
      /* the BONG: two beats after the thump, wherever he is by then */
      if (!S.bong && P.onGround && X < 180 * T) for (l of S.L) if (l.i < 5 && l.on && X > l.x - 3 * T && X < l.x + 19 * T) { S.need = X > l.x + 12 * T || M.idle > 24 || l.falls ? 1 : 0; if (l.falls > 2 && ++S.help > 40) { S.help = 0; S.bong = { t: 0, x: X }; say(X - 30, P.y - 20, 'SAME!', '#8fe8ff', 44, 14); F.tone(98, 0.4, 'sine', 0.16, 45); } break; } else S.need = 0; if (S.bong) S.need = 0;
      if (S.bong) { q = S.bong; q.t++; x = Math.floor((X + 20) / T); var soon = q.t > S.bt && P.onGround && x > 30 && !B.solid(x, 12); if (q.t >= S.bt * 2 || soon) { var hop = !P.onGround && P.vy < 0 && P.y > FY - 18 - 58 && !P.slam; if (P.onGround && !P.rideM || hop) { for (l of S.L) if (l.i < 5 && X > l.x - 3 * T && X < l.x + 19.6 * T) { B.shake(5); B.haptic(24); F.tone(65, 0.9, 'sine', 0.26, 98); F.tone(196, 0.7, 'triangle', 0.1, 392); r = I.right || S.v > 2; S.up = 10; S.upx = r ? S.L[l.i + 1].x - 4 : X; launch(M, hop ? -13.4 : -11.7, S.upx, hop ? 'BOOONG!' : 'BONG!'); S.bn = (S.bn || 0) + 1; if (l.i === 2) F.soon(0); break; } S.bong = null; } else if (q.t > S.bt * 2 + 30) S.bong = null; } }
      /* JUMP right on the BONG: higher */
      if (S.up > 0) { if (--S.up < 9 && I.jumpBuf > 0 && P.vy < -6 && P.vy > -12) launch(M, -13.9, S.upx, 'BOOONG!'); I.jumpBuf = 0; }
      /* rovers and couches throw him on. JUMP held: further */
      for (r of S.rov) { if (r.sq > 0) r.sq--; if (P.rideM === r.m && P.onGround) { r.sq = 14; if (!r.wake) { r.wake = 1; say(r.x, r.y - 24, ['BEEP?', 'BEEP!', 'BEEP.', 'BEEP!'][r.v], '#ffe27a', 36); } F.tone(330 + r.v * 60, 0.16, 'square', 0.04, 660 + r.v * 80); q = I.jump && r.v === 1 && I.right; launch(M, q ? -9 : I.jump ? -7 : -6.1, I.right || S.v > 2.4 ? (q ? S.L[8].x - 6 : r.to) : X); S.bounce = (S.bounce || 0) + 1; } }
      for (r of S.couch) { if (r.sq > 0) r.sq--; if (P.onGround && !P.rideM && X > r.x - 26 && X < r.x + 20 && P.y + P.h > FY - 4) { P.y = r.y - P.h; P.rideM = r.m; } if (P.rideM === r.m && P.onGround) { r.sq = 20; F.tone(130, 0.4, 'triangle', 0.14, 620); B.shake(3); B.haptic(20); launch(M, r.vy, I.left && !I.right ? X : r.to, 'BOING!'); if (I.right || S.v > 1) S.fv = Math.max(S.fv, 1); } }
      /* the puck: it slides along in front of him, KICK sends it up the wardrobe, and there it's a step with a spring in it */
      for (r of S.puck) {
        if (r.sq > 0) r.sq--; if (r.st < 2 && r.x > X - 6 && r.x - X < 15 && P.y > FY - 40) { if (!r.st) { F.tone(500, 0.06, 'triangle', 0.05, 700); } r.st = 1; r.x = Math.min(X + 16, r.sx + 6); r.vx = S.v; } else if (r.st === 1) { r.vx *= 0.95; r.x = Math.min(r.x + r.vx, r.sx + 6); if (r.vx < 0.3) r.st = 0; }
        if (r.st < 2 && r.x < X - 20 && X > r.sx - 5 * T && X < r.sx + 40) { if (!r.nudge) { r.nudge = 1; say(X - 40, P.y - 10, 'SAME!', '#8fe8ff', 44, 14); F.tone(523, 0.1, 'square', 0.03, 660); } r.x += 5; r.st = 0; } else if (r.st < 2 && r.x < X - 5 * T) { r.x = r.x0; r.st = 0; }
        if (r.st === 2) { r.t++; q = Math.min(1, r.t * 11 / Math.max(30, r.sx - r.fx)); r.x = r.fx + (r.sx - r.fx) * q; r.y = r.fy + (r.sy + 3 - r.fy) * q - sin(q * 3.14) * 14; if (q >= 1) { r.st = 3; r.m.off = false; r.aim.off = 0; r.sq = 10; F.tone(700, 0.12, 'square', 0.06, 300); say(r.x, r.y - 16, 'TOCK.', '#ffe27a', 30); } }
        if (r.st === 3 && P.rideM === r.m && P.onGround) { r.sq = 14; F.tone(260, 0.3, 'triangle', 0.12, 820); launch(M, -10.2, I.right ? r.to - 6 : X, 'BOING!'); }
      }
      /* the gate goes up when the second thump has come */
      for (r of S.gate) { if (r.l.on) { if (!r.u) { F.tone(880, 0.12, 'square', 0.04, 1320); say(r.x, FY - 60, 'DING!', '#7af0a0', 40, 14); } r.u = Math.min(1, r.u + 0.12); } if (r.u < 0.5 && P.x + 10 > r.x - 44 && P.x < r.x && P.y > FY - 150) { P.x = r.x - 54; P.vx = 0; S.v = 0; if (S.fly) S.fv = 0; if (!r.hit) { r.hit = 40; F.tone(160, 0.1, 'square', 0.05, 90); say(P.x + 5, P.y - 14, 'Same! SAME!', '#fffbe0', 50); } } if (r.hit > 0) r.hit--; }
      /* the rover who takes him along */
      q = S.taxi; if (q.st === 0) { if (P.onGround && !P.rideM && X > q.x - 4 && X < q.x + 40 && P.y + P.h > FY - 4) { P.y = FY - 24 - P.h; P.vy = 0; P.onGround = true; P.rideM = q.m; } if (P.rideM === q.m) { q.st = 1; q.v = 2; say(q.x + 30, FY - 60, 'HOP ON!', '#ffe27a', 44); F.tone(440, 0.2, 'square', 0.04, 660); } }
      else if (q.st === 1) { q.v = Math.min(6.4, q.v + 0.14); q.x += q.v; if (Math.abs(X - q.x - 28) < 70) { if (!P.onGround) P.x += q.v - Math.max(0, P.vx) * 0.6; P.x = clamp(P.x, q.x + 2, q.x + 46); S.v = 3; } if (q.x > (TAXI.b - 3.4) * T) { q.st = 2; if (Math.abs(X - q.x - 28) < 60) { launch(M, -7.4, S.L[10].x - 6, 'HONK!'); F.tone(300, 0.3, 'square', 0.04, 300); } } } else { q.v *= 0.9; q.x += q.v; if (X < (TAXI.a - 12) * T) { q.st = 0; q.x = TAXI.a * T; } }
      /* a lamp that he has run past: an owl takes him back to it. The third time Same does it */
      for (l of S.L) if (!l.on && !l.wait && X > l.x + 8 * T && P.onGround && l.i < N - 1) { l.miss++; if (l.miss > (B.easy ? 1 : 2) && l.moon == null) { l.n = 2; say(X, P.y - 20, 'SAME!', '#8fe8ff', 44, 14); light(M, l, 1); break; } say(X, P.y - 34, 'Psst! That one, too!', '#ffc890', 66); S.v = 0; S.fly = 0; q = l.moon != null ? MOONS[l.moon] : null; F.carry(M, q ? q.x - 24 : l.x - 5 - 2.4 * T, q ? q.y - q.r - 48 : FY - P.h - 50); break; }
      /* the last stretch: the word was here before him. He only has to run */
      for (l of S.L) if (l.i > 19 && l.i < N - 1 && !l.on && X > l.x - 10) { l.quiet = l.i > 22; thump(M, l); }
      for (l of S.L) if (l.i > 19 && l.i < N - 1 && !l.on && l.x - X < 22 * T && l.x > X && !l.lift) { l.lift = 400; if (S.t % 2) F.tone(620, 0.05, 'triangle', 0.02, 760); }
      /* a thump goes on through the snow: one heap after another, and there's an owl in every one. On the beat it goes twice as far */
      if (S.roll) { r = S.roll; r.r += 6.5; for (i of [-1, 1]) for (n = 0; n < (B.lite ? 1 : 3); n++) B.part(r.x + i * r.r, FY - 2, { vx: i * (0.4 + n * 0.3), vy: -1.8 - n * 0.9, g: 0.12, life: 22, size: 2 + n % 2, color: n % 2 ? '#bcd6f8' : '#ffffff' });
        for (q of S.heap) if (!q.t && Math.abs(q.x - r.x) < r.r) { q.t = 1; q.owl = 1; q.y = 0; q.vy = -4.6; n = S.hoo++; r.n++; F.B.addCandle(1); ping([60, 64, 67, 72, 76, 79, 84][(r.n - 1) % 7], 0.6, 0.08); say(q.x, FY - 52 - (q.k % 2) * 13, 'HOO!', '#ffc890', 40, 12); B.haptic(8); for (i = 0; i < 14; i++) B.part(q.x + hash(i, 3) % 36 - 18, FY - 4 - hash(i, 7) % 12, { vx: (hash(i, 5) % 30 - 15) / 9, vy: -1.4 - hash(i, 9) % 30 / 10, g: 0.11, life: 26 + i, size: 2 + i % 3, color: i % 3 ? '#ffffff' : '#bcd6f8' }); }
        for (l of S.L) if (l.on && l.i > 18 && !l.hop && Math.abs(Math.abs(l.x - r.x) - r.r) < 8) l.hop = 20; if (r.r > r.max) S.roll = null; }
      for (q of S.heap) if (q.owl) { q.at++; q.vy += 0.26; q.y = Math.min(0, q.y + q.vy); if (q.y >= 0) q.vy = q.at < 60 ? -1.9 : 0; }
      for (q of S.heap) if (!q.t && Math.abs(q.x - X) < 16 && P.y > FY - 40) { q.t = 1; say(q.x, FY - 40, 'POOF!', '#ffffff', 26, 12); F.tone(420, 0.12, 'triangle', 0.05, 160); B.haptic(6); for (i = 0; i < (B.lite ? 9 : 24); i++) B.part(q.x + (hash(i, 3) % 40) - 20, FY - 2 - hash(i, 7) % 14, { vx: S.v * 0.5 + (hash(i, 5) % 30 - 10) / 10, vy: -1 - (hash(i, 9) % 34) / 10, g: 0.11, life: 26 + i % 14, size: 2 + i % 3, color: i % 3 ? '#ffffff' : '#bcd6f8' }); }
      if (S.n > 19 && X > 700 * T && !S.see) { S.see = 1; F.soon(4); }
      S.tired = clamp((X - (LX(24) - 4 * T)) / (22 * T), 0, 1); S.fade = S.tired > 0 ? Math.round(25 - 23 * S.tired) : null; if (S.tired > 0.2 && S.t % 34 === 0) { for (i = 0; i < 4; i++) B.part(P.x + 12, P.y + 6, { vx: 0.6 + i * 0.12, vy: -0.25 - i * 0.05, g: -0.004, life: 34, size: 2, color: 'rgba(226,240,255,.8)' }); F.tone(260, 0.12, 'sine', 0.03, 180); }
      if (P.x > LX(25) + 3 * T) { P.x = LX(25) + 3 * T; P.vx = 0; S.v = 0; }
    },
    hall: function (M) {
      var S = M.s, B = F.B, P = B.P, w = B.W, i, m, to = S.end ? w * 0.42 : S.mo || S.arc ? w * 0.42 : S.hold ? w * (S.hold.k > 60 ? 0.3 : 0.38) : S.v > 3.6 || S.fly ? w * 0.3 : P.face > 0 ? w * 0.36 : w * 0.55, X = P.x + 5;
      if (S.arc || S.mo && !S.hold) { var m = S.mo ? S.mo.m : null; if (m) X = m.x + (P.x + 5 - m.x) * 0.35; } S.lead += clamp(to - S.lead, -4, 4); if (S.lead < 9) S.lead = to; if (S.end && S.end.k > 246) { m = clamp((S.end.k - 246) / 60, 0, 1); m = m * m * (3 - 2 * m); i = X - S.lead; if (S.end.x0 == null) S.end.x0 = i; return Math.round(S.end.x0 + ((w > 380 ? 909 * T + 170 - w : 909 * T + 4 - w * 0.42) - S.end.x0) * m); } return Math.round(X - S.lead + (S.v > 3.6 && !S.hold ? S.v * 5.5 : 0));
    },
    cam: function (M) { var S = M.s, m = S.mo ? S.mo.m : S.arc ? S.arc.m : null; if (m || S.arc) return Math.min(m ? m.y - (m.r > 50 ? 112 : 128) : 10, F.B.P.y - 44); if (S.fly && F.B.P.x > 140 * T && F.B.P.x < 157 * T && F.B.P.y < 90) return -92; return null; },
    flip: function (M) { var t = M.s.tilt; if (!t) return 0; t = t * (F.B.P.face || 1) / PI2; t = (t % 1 + 1) % 1; return t < 0.001 ? 0 : t; },
    tile: tile, scene: scene,
    front: function (M, g, ox, dark) {
      var S = M.s, B = F.B, i, k, l, x, y, r, q, im, d = function (id, c) { return dark ? shade(id, c) : c; }, vis = function (x, w) { return x + w > ox - 10 && x - w < ox + B.W + 10; };
      /* the prints in the snow: nineteen pairs, one as big as a bathtub, and one without toes */
      for (i = Math.max(680, Math.floor(ox / T) - 2); i < Math.min(907, (ox + B.W) / T + 2); i++) { x = i * T - ox; q = dark ? '#26376c' : '#6c90cc'; for (k = 0; k < 2; k++) { y = FY + 1 + (i * 3 + k * 5) % 6; r = x + k * 8 + hash(i, k) % 4; R(g, q, r, y, 4, 2); R(g, q, r + 1, y + 3, 4, 2); if (!dark) { R(g, '#ffffff', r, y + 2, 4, 1); } } if (i % 7 === 2) { F.oval(g, dark ? '#1e2c5c' : '#88a8dc', x + 8, FY + 5, 20, 4); F.oval(g, dark ? '#26376c' : '#6c90cc', x + 9, FY + 5, 17, 3); } if (i % 2) { F.oval(g, dark ? '#3c3470' : '#8c5cd0', x + 10, FY - 1 + (i % 4), 2, 1.5); } }
      for (k of S.heap) if (!k.t && vis(k.x, 40)) { x = Math.round(k.x - ox); F.oval(g, dark ? '#24356c' : '#8cb0e6', x, FY + 1, 27, 17); F.oval(g, dark ? '#101838' : '#d4e6fc', x - 1, FY + 1, 25, 15); if (!dark) F.oval(g, '#ffffff', x - 6, FY - 7, 13, 6); }
      if (!dark) for (k of S.heap) if (k.owl && vis(k.x, 30)) { x = Math.round(k.x - ox); im = F.owlPic(k.at < 40 ? 'wide' : (S.t + k.k * 40) % 170 < 8 ? 'shut' : 'sit', k.k % 3); q = k.y - (k.at > 60 && S.go ? Math.abs(sin(S.mt / S.bt * 1.5708)) * 2 : 0); F.oval(g, '#8cb0e6', x, FY + 1, 20, 5); g.drawImage(im, x - 17, Math.round(FY - 25 + q)); F.oval(g, '#ffffff', x, FY + 1, 17, 3); if (k.at < 90) F.oval(g, '#ffffff', x, Math.round(FY - 26 + q), 8, 3); }
      /* the couches, the wardrobes, the rovers, the taxi, the gates */
      for (r of S.couch) if (vis(r.x, 50)) { im = d('cou' + r.v, couchPic(r.v)); q = r.sq > 10 ? 6 : r.sq > 0 ? -5 : 0; g.drawImage(im, Math.round(r.x - ox - 40), FY - 37 + q, 80, 40 - q); }
      BOX.forEach(function (b, k) { if (!vis(b[0] * T, 80)) return; im = d('rob' + k, robePic(k)); g.drawImage(im, b[0] * T - ox - 4, 6 * T - 5); });
      for (r of S.rov) if (vis(r.x, 60)) { q = r.sq > 7 ? 5 : r.sq > 0 ? -2 : 0; F.poly(g, dark ? '#0d1330' : '#7c3848', [[r.x - ox - 26, FY + 12], [r.x - ox + 26, FY + 12], [r.x - ox + 9, FY + 150], [r.x - ox - 6, FY + 150]]); F.poly(g, dark ? '#1a2550' : '#c06a58', [[r.x - ox - 26, FY + 12], [r.x - ox - 4, FY + 12], [r.x - ox - 3, FY + 140]]); im = roverPic(r.v, r.wake); if (dark && !r.wake) im = shade('rov' + r.v, im); g.drawImage(im, Math.round(r.x - ox - 32), FY - 26 + q, 64, 40 - q); }
      if (vis(S.taxi.x + 30, 60)) { im = roverPic(1, S.taxi.st ? 1 : 0); g.drawImage(im, Math.round(S.taxi.x - ox - 2), FY - 34 + (S.taxi.v > 1 ? Math.abs(sin(S.t / 3)) * 2 : 0)); } if (vis((TAXI.a + 9) * T, 200)) { R(g, dark ? '#1a2550' : '#b8685c', 350 * T - ox, FY + 3, 15 * T, 3); for (i = 350; i < 365; i += 3) R(g, dark ? '#101838' : '#7c3848', i * T - ox, FY + 6, 4, 90); }
      for (r of S.gate) if (vis(r.x, 60)) boom(g, r.x - ox, r.u, dark && r.u < 0.5);
      /* moons, and the ball */
      MOONS.forEach(function (m, k) { if (!vis(m.x, m.r + 60)) return; x = Math.round(m.x - ox); y = m.y; q = m.sq > 0 ? Math.round(sin(m.sq * 0.9) * m.sq * 0.35) : 0; im = m.r > 50 ? ballPic(m.r) : moonPic(m.h, m.r); if (m.r > 50) { R(g, dark ? '#24346a' : '#c4a4f4', x - 1, y - 500, 2, 500 - m.r); } g.drawImage(dark ? shade('moo' + k, im) : im, x - m.r - 1 - q, y - m.r - 1 + q, m.r * 2 + 4 + q * 2, m.r * 2 + 4 - q * 2);
        if (!dark && m.r < 50) for (i of [-13, 13]) { F.disc(g, O, x + i, y - 2, 5); F.disc(g, '#ffffff', x + i, y - 2, 4); if (m.awake) { var a = S.mo && S.mo.m === m ? S.mo.th : -0.8; F.disc(g, O, x + i + sin(a) * 2, y - 2 - cos(a) * 2, 2); } else { F.disc(g, MC[m.h % 5][0], x + i, y - 2, 4); R(g, O, x + i - 4, y - 2, 8, 1); } } if (!dark && m.r < 50) { if (m.awake) { F.disc(g, O, x, y + 13, 6); F.disc(g, '#a03c50', x, y + 13, 5); } else R(g, O, x - 4, y + 12, 8, 2); } });
      /* the pucks */
      for (r of S.puck) if (vis(r.x, 30)) { x = Math.round(r.x - ox); y = Math.round(r.y); q = r.st === 3 ? 13 : 8; R(g, O, x - q - 1, y - 4, q * 2 + 2, 9); R(g, dark ? '#2a3b70' : '#5a5a78', x - q, y - 3, q * 2, 7); R(g, dark ? '#3c5090' : '#b8bcd8', x - q, y - 3, q * 2, 2); if (r.st === 3) R(g, dark ? '#2a3b70' : '#ffe27a', x - q, y - 5 + (r.sq > 7 ? 3 : 0), q * 2, 2); }
      /* the lamps, and who sits on them */
      for (l of S.L) if (vis(l.x, 60)) {
        x = Math.round(l.x - ox); g.save(); if (l.up) { g.translate(x, l.y - 4); g.rotate(3.1416); g.scale(-1, 1); } else g.translate(x, FY); im = postPic(); var ph = l.up ? 24 : 84; im = dark ? shade('post', im) : im; if (l.up) { g.drawImage(im, 0, 0, 44, 24, -13, -24, 44, 24); R(g, dark ? '#131c40' : '#2c3c6c', -9, -4, 14, 4); } else g.drawImage(im, -13, -84); if (!dark || l.on) bulb(g, 18, 25 - ph, l.on);
        q = l.on ? l.t < 24 ? 'wide' : (S.t + l.i * 30) % 190 < 8 ? 'shut' : 'sit' : l.lift > 0 ? 'wide' : 'shh'; k = l.hop > 0 ? sin(l.hop / 14 * 3.14) * 7 : l.on && S.go && !S.hold ? Math.abs(sin(S.mt / S.bt * 1.5708)) * 3 : 0; im = F.owlPic(q, l.i % 3); if (dark) im = shade('owl' + q + l.i % 3, im); g.drawImage(im, -18, Math.round(-21 - ph - k)); if (l.lift > 0 && !l.on && !dark) { F.oval(g, '#c8641c', 14, -18 - ph - k, 3, 5); F.oval(g, '#ff9a3c', 14, -19 - ph - k, 2, 4); } g.restore();
      }
      if (vis(910 * T, 260)) crowd(g, 909 * T - ox, dark, S.L[25].on, S.t);
    },
    mid: function (M, g, ox) {
      var S = M.s, B = F.B, P = B.P, l, x, y, i, r, q, a, vis = function (x, w) { return x + w > ox - 10 && x - w < ox + B.W + 10; };
      for (l of S.L) if (vis(l.x, 90)) {
        x = Math.round(l.x - ox); y = l.up ? l.y + 1 : FY - 59; var hx = x + 18;
        if (l.on) { a = l.t < 20 ? 1 : 0.62; B.glowDisc(hx, y, l.t < 20 ? 74 - l.t : 46, 'rgba(255,226,140,.9)', a); if (!B.lite) { g.globalAlpha = 0.13; for (i = 0; i < 3; i++) F.poly(g, '#fff0b0', l.up ? [[hx - 6, y + 4], [hx + 6, y + 4], [hx + 26 + i * 10, y + 58], [hx - 26 - i * 10, y + 58]] : [[hx - 7, y + 4], [hx + 7, y + 4], [hx + 30 + i * 12, FY], [hx - 30 - i * 12, FY]]); g.globalAlpha = 1; } }
        else { /* a light under a wing, and two eyes: so one sees from afar where the next one sits */
          B.glowDisc(x - 10, l.up ? l.y + 30 : FY - 90, 13, 'rgba(255,214,110,.9)', 0.6 + 0.15 * sin(S.t / 9)); if (!F.lit(l.x, l.up ? l.y + 30 : FY - 94) && l.lift < 1 && (S.t + l.i * 20) % 160 > 6) { y = l.up ? l.y + 30 : FY - 94; for (i of [-4, 4]) { R(g, '#ffd84a', x + i - 2 - 1, y - 1, 4, 4); R(g, O, x + i - 1, y, 2, 2); } for (i of [-11, 9]) R(g, '#c8641c', x + i - 1, y - 2, 3, 6); } }
      }
      /* cat's eyes at every edge of the road: red where it stops, green where it goes on */
      HOLES.forEach(function (h) { if (h[1] > 900) return; if (vis(h[0] * T, 40)) for (i = 0; i < 3; i++) { R(g, i === ((S.t >> 3) % 3) ? '#ffb0a0' : '#ff5a50', h[0] * T - ox - 6 - i * 11, FY - 4, 4, 3); } if (vis(h[1] * T + 16, 40)) for (i = 0; i < 3; i++) R(g, '#7af0a0', (h[1] + 1) * T - ox + 3 + i * 11, FY - 4, 4, 3); });
      /* the BONG on its way under the road */
      if (S.bong && P.onGround) { q = S.bong.t / (S.bt * 2); x = Math.round(P.x + 5 - ox); for (i = -26; i <= 26; i += 2) { a = cos(i / 26 * 1.57) * (4 + 7 * q * q); R(g, '#ffe48c', x + i, FY + 16 - a - (1 - q) * 6, 2, 2); } if (q > 0.62) { B.glowDisc(x, FY + 6, 34, 'rgba(255,226,140,.9)', (q - 0.62) * 2); } }
      /* headlights */
      S.rov.concat([S.taxi]).forEach(function (r, k) { var t = r === S.taxi; if (!(t ? r.st : r.wake) || !vis(r.x, 160)) return; x = r.x - ox + (t ? 58 : 28); y = FY - (t ? 26 : 18); for (i = 0; i < 4; i++) { g.globalAlpha = 0.12; F.poly(g, '#fff6c0', [[x, y - 3], [x + 60 + i * 34, y - 12 - i * 6], [x + 60 + i * 34, y + 14 + i * 6], [x, y + 3]]); } g.globalAlpha = 1; B.glowDisc(x, y, 14, 'rgba(255,250,200,.9)', 0.8); });
      if (S.L[14].on && vis(MOONS[5].x, 420) && !B.lite) { q = MOONS[5]; for (i = 0; i < 12; i++) { a = i / 12 * PI2 + S.t / 60; g.globalAlpha = 0.16; F.poly(g, ['#ff8cc8', '#8cf0ff', '#ffe27a', '#b0ff9c'][i % 4], [[q.x - ox + cos(a) * 78, q.y + sin(a) * 78], [q.x - ox + cos(a - 0.05) * 330, q.y + sin(a - 0.05) * 330], [q.x - ox + cos(a + 0.08) * 330, q.y + sin(a + 0.08) * 330]]); } g.globalAlpha = 1; }
      /* the lantern, as big as a match */
      if (vis(906 * T, 200) && !S.L[25].on) { x = 903 * T - ox; q = 0.5 + 0.25 * sin(S.t / 5) * sin(S.t / 13); B.glowDisc(x, FY - 20, 16, 'rgba(255,170,70,.9)', q); R(g, '#ffd070', x - 1, FY - 22 - (S.t >> 3) % 2, 2, 4); }
      /* where he has just been */
      for (q of S.trail) { g.globalAlpha = q[2] / 30; F.oval(g, '#ffe9a0', q[0] + 5 - ox, q[1] + 9, 7, 9); g.globalAlpha = 1; }
    },
    over: function (M, g, ox) {
      var S = M.s, B = F.B, P = B.P, L = B.seen || [0, B.W], cy = Math.round(B.camY), i, x, y, l, q, a;
      /* as fast as this he has never been */
      if (S.v > 4.4 && !B.lite && !S.mo) { a = clamp((S.v - 4.4) / 1.4, 0, 1); for (i = 0; i < 9; i++) { x = B.W - ((S.t * (11 + i % 4 * 3) + hash(i, 3) * 7) % (B.W + 120)); y = cy + 30 + hash(i, 17 + (S.t * (11 + i % 4 * 3) + hash(i, 3) * 7) / (B.W + 120) | 0) % 170; g.globalAlpha = 0.24 * a; R(g, '#ffffff', x, y, 40 + i % 3 * 26, 1); } g.globalAlpha = 1; }
      /* who's right behind him */
      q = M.same; if (q && !S.hold && !S.end && P.x > LX(5) && P.x < LX(10) + 60 && q.x - ox < L[0] - 4) { x = L[0] + 24; y = cy + 150; F.disc(g, O, x, y, 19); F.disc(g, '#24407c', x, y, 18); F.sameDraw(g, x, y + 10 - Math.abs(sin(S.t / 5)) * 4, q); for (i = 0; i < 3; i++) R(g, '#8fe8ff', x - 24 - (S.t + i * 5) % 12, y - 6 + i * 6, 7, 1); F.poly(g, '#24407c', [[x - 16, y - 5], [x - 16, y + 5], [x - 23, y]]); }
      /* what to press, the first few times */
      for (l of S.L) if (!l.on && !S.hold && l.x - P.x < 7 * T && l.x - P.x > -5 * T && (l.i < 2 || l.miss) && l.moon == null && !(l.wait && !l.big) && !S.fly) F.keyTag(g, l.x - ox, FY - 118, 'then ▼', 'JUMP');
      if (S.need && P.onGround && !S.hold) F.keyTag(g, P.x + 5 - ox, P.y - 26, 'then ▼', 'JUMP');
      if (!S.rolled && S.n > 19 && !S.hold && P.onGround) for (q of S.heap) if (!q.t && q.k < 9 && q.x - P.x > 10 && q.x - P.x < 9 * T) { F.keyTag(g, q.x - ox, FY - 58, 'then ▼', 'JUMP'); break; }
      if (S.near && !S.hold) F.keyTag(g, S.near.x - ox - 62, S.near.y + 6, 'THUMP');
      if (S.mo && !S.near && (!S.mo.m.l || S.L[S.mo.m.l].on) && S.mo.k > 40 && Math.cos(S.mo.th) > 0.3) F.keyTag(g, P.x + 5 - ox, P.y - 24, 'OFF', 'JUMP');
      for (q of S.puck) if (q.st < 2 && q.x - P.x < 5 * T && q.x > P.x - 20) F.keyTag(g, q.x - ox, FY - 40, 'PUCK', 'KICK');
      if (S.end) endDraw(M, g, ox, cy);
    },
    look: function (M) { var S = M.s; return { s: { n: S.n, v: +S.v.toFixed(2), fly: S.fly, mo: S.mo ? [S.mo.m.h, +S.mo.th.toFixed(2)] : null, arc: !!S.arc, hold: !!S.hold, lamps: S.L.map(function (l) { return l.on ? 1 : 0; }).join(''), miss: S.L.map(function (l) { return l.miss; }).join(''), wait: S.L.map(function (l) { return l.wait ? 1 : 0; }).join(''), puck: S.puck.map(function (r) { return r.st; }).join(''), end: S.end ? S.end.k : 0, perf: S.perf || 0, taxi: S.taxi.st, off: S.beatOff, tired: S.tired } }; }
  });

  /* ---- THE END OF THE ROAD ---- they stand there: a hill, and nineteen, and Pim, and somebody purple */
  /* the cast of the kit (F.cast), in the places where the next part finds them */
  function crowdPic(up) { return F.pic('rdcrowd' + up, 330, 190, function (g) { var C = F.cast, Z = 0.5, at = function (x, y, z, f) { C.on(g, x, y, z, f); }, i, row, l = { t: 40, lx: -0.5 };
    at(172, 184, 0.58, function (p) { C.tally(p, { up: 1, a: -0.4, lx: -0.6, ly: 0.4, smile: 0.4, hide: up, hL: up ? null : [-130, -8], hR: [122, -78], board: up ? 0 : 2, t: 40 }); });
    for (row = 0; row < 2; row++) for (i = row; i < 18; i += 2) (function (i) { at(66 + i * 11 + (i % 2) * 2, 184 + (i % 2 ? 4 : 0), Z, function (p) { C.small(p, { i: i + 1, pose: 'stand', a: -0.75, lx: -0.5, hide: up, t: 40 + i * 9 }); }); }(i));
    at(50, 186, Z, function (p) { C.small(p, { i: 0, pose: 'stand', a: -0.75, lx: -0.5, hide: up, torch: 1, t: 40 }); });
    at(30, 185, Z, function (p) { C.glitchy(p, { a: -0.7, lx: -0.5, coat: 1, zip: 0.6, stand: 1, ears: up ? 0.5 : 0.95, smile: 0.5, lid: up ? 0.9 : 0, hR: [12, -13], t: 40 }); }); }); }
  function crowd(g, x, dark, lit, t) { var up = lit && t % 9999 ? 1 : 0, c = crowdPic(up); g.drawImage(dark ? shade('cr' + up, c) : c, Math.round(x - 110), FY - 184); }
  var PAN = 130;   /* the picture goes over to all of them, and stays there for two seconds */
  function endTick(M) {
    var S = M.s, E = S.end, P = F.B.P, l = S.L[25], k = ++E.k; F.B.input.jumpBuf = 0; if (k === 1) E.x = P.x; P.x = E.x; P.vx = 0; P.face = 1; S.v = 0;
    if (k === 2) say(l.x, FY - 104, 'tk.', '#a8bce4', 40); if (k === 44) F.cue(2); if (k < 150 && k % 40 === 20) for (var i = 0; i < 4; i++) F.B.part(P.x + 12, P.y + 6, { vx: 0.6 + i * 0.12, vy: -0.25, g: -0.004, life: 34, size: 2, color: 'rgba(226,240,255,.8)' });
    if (k === 150) { l.lift = 90; F.tone(300, 0.2, 'triangle', 0.05, 420); } if (k === 236) { S.fade = null; light(M, l); S.mt = 0; S.beat = 0; say(l.x + 17, FY - 84, 'Click.', '#fff6d0', 60, 16); F.B.shake(3); F.ring(M, l.x, FY - 60, { max: 46 * T, v: 9, c: '255,236,180' }); }
    if (k === 300) { F.tone(330, 0.5, 'triangle', 0.05, 494); for (i = 0; i < 5; i++) ping(72 + [0, 4, 7, 12, 16][i], 0.5, 0.03); } k -= PAN; if (k > 360 && k < 360 + 26 * 7 && (k - 360) % 7 === 0) { i = (k - 360) / 7; ping([60, 64, 67, 72, 76, 79][i % 6] + 12 * (i % 12 > 5), 0.5, 0.045, 'sine'); }
    if (k === 320) document.documentElement.classList.add('spfilm');
    if (k === 590) S.fade = 3; if (k > 690) { var G = F.B.L.goal; if (G && !E.done) { E.done = 1; G.x = 0; G.tx = 0; } }
  }
  /* he turns round. The whole road: from here past the shelves and the rings and the red one and the Moon, as far as home, and every lamp on it is on */
  function endDraw(M, g, ox, cy) {
    var S = M.s, k = S.end.k - PAN, B = F.B, W = B.W, a = clamp((k - 318) / 40, 0, 1), i, p, y0 = cy - B.VT, H = B.H + B.VT + 60, z, n, x, y, q; if (a <= 0) return; g.save(); g.globalAlpha = a;
    q = g.createLinearGradient(0, y0, 0, y0 + H); ['#050a24', '#101e54', '#2c3c86', '#6c5cac', '#d88cac'].forEach(function (c, i) { q.addColorStop(i / 4, c); }); g.fillStyle = q; g.fillRect(-2, y0 - 2, W + 4, H); for (i = 0; i < 150; i++) R(g, i % 5 ? '#b8ccf8' : '#ffffff', hash(i, 3) % W, y0 + hash(i, 9) % (H * 0.8), i % 13 ? 1 : 2, i % 13 ? 1 : 2);
    var mx = W / 2, ky = B.VT ? 1.75 : 1, my = cy + (B.VT ? 150 : 118), drift = (k - 318) * 0.03, P = function (u) { /* u: 0 far away, at home, to 1, here */ var d = Math.pow(u, 1.9), w = Math.min(W, 460); return [mx - w * 0.28 + sin(u * 7.2 + 0.9) * w * (0.10 + 0.20 * u) + u * w * 0.3, my - 82 * ky + 196 * ky * d + drift, 0.09 + (B.VT ? 1.5 : 1.25) * Math.pow(u, 2.4)]; };
    var im = function (s, u, dx, dy, z) { var c = bodyPic(s), p = P(u); g.imageSmoothingEnabled = true; g.drawImage(c, p[0] + dx - c.width * z / 2, p[1] + dy - c.height * z / 2, c.width * z, c.height * z); g.imageSmoothingEnabled = false; };
    p = P(0); F.disc(g, '#4c90dc', p[0] - 16, p[1] - 10, 9); F.oval(g, '#6cc088', p[0] - 18, p[1] - 12, 4, 3); F.oval(g, '#6cc088', p[0] - 12, p[1] - 6, 3, 2); F.oval(g, '#ffffff', p[0] - 16, p[1] - 17, 5, 1.5);
    im(0, 0.24, 48, -20, 0.2); im(1, 0.42, -60, -18, 0.3); im(2, 0.6, 96, -34, 0.42); im(3, 0.74, -118, -46, 0.38);
    for (i = 0; i < 200; i++) { p = P(i / 200); q = P((i + 1) / 200); z = p[2]; F.poly(g, '#1c2450', [[p[0] - 24 * z, p[1]], [p[0] + 24 * z, p[1]], [q[0] + 24 * q[2], q[1] + 1], [q[0] - 24 * q[2], q[1] + 1]].map(function (v) { return [v[0], v[1] + 3 * z]; })); }
    for (i = 0; i < 200; i++) { p = P(i / 200); q = P((i + 1) / 200); z = p[2]; var c = i > 156 ? '#c8dcf8' : i > 118 ? '#c89478' : i > 80 ? '#8c70c8' : i > 40 ? '#b4706c' : '#8ca0c0'; F.poly(g, c, [[p[0] - 24 * z, p[1]], [p[0] + 24 * z, p[1]], [q[0] + 24 * q[2], q[1] + 1.4], [q[0] - 24 * q[2], q[1] + 1.4]]); if (i % 3 === 0 && z > 0.12) R(g, '#ffe48c', p[0] - z, p[1], Math.max(1, 3 * z), Math.max(1, q[1] - p[1])); }
    for (i = 0; i < 26; i++) { p = P((i + 0.6) / 26); z = p[2]; n = i % 2 ? 1 : -1; x = p[0] + n * 32 * z; y = p[1]; q = 70 * z; R(g, '#2c3c6c', x - z, y - q, Math.max(1, 3 * z), q); var on = k > 360 + i * 7, f = on ? clamp(1 - (k - 360 - i * 7) / 20, 0, 1) : 0; n *= -1; if (z > 0.3) { im = F.owlPic(on ? 'sit' : 'shh', i % 3); g.drawImage(im, x - 14 * z, y - q - 20 * z - f * 6, 28 * z, 21 * z); } var lx = x + n * 13 * z, ly = y - q * 0.84; R(g, '#2c3c6c', Math.min(x, lx), ly - 6 * z, 13 * z, Math.max(1, 3 * z)); if (z > 0.25) F.poly(g, on ? '#ffd070' : '#7c6030', [[lx - 7 * z, ly], [lx - 4 * z, ly - 6 * z], [lx + 4 * z, ly - 6 * z], [lx + 7 * z, ly]]); if (on) { B.glowDisc(lx, ly, (9 + 34 * z) * (1 + f), 'rgba(255,224,130,.9)', 0.85); F.disc(g, '#ffffff', lx, ly + z, Math.max(1, 4.5 * z)); g.globalAlpha = a * 0.3; F.oval(g, '#fff0b0', x + n * 24 * z, y + 2 * z, 34 * z, 7 * z); g.globalAlpha = a; } }
    g.restore();
  }

  /* ---- small ones to pick up: they lead the way over every hole, in the arc that he'll fly ---- */
  var C = [], arc = function (c0, r0, c1, r1, up, n) { for (var i = 0; i <= n; i++) { var u = i / n; C.push([Math.round(c0 + (c1 - c0) * u), Math.round(r0 + (r1 - r0) * u - sin(u * 3.14) * up)]); } };
  [8, 10, 12].forEach(function (c) { C.push([c, 10]); }); for (i = 0; i < 5; i++) { arc(colOf(i) + 19, 8, colOf(i) + 32, 8, i ? 6 : 5, 4); } arc(207, 8, 218, 8, 2, 3); C.push([243, 8], [245, 7], [247, 8]); arc(276, 8, 282, 8, 2, 2); arc(285, 7, 289, 7, 1, 2); arc(294, 7, 298, 8, 1, 2); arc(310, 8, 316, 8, 2, 2); arc(352, 7, 359, 7, 2, 3); C.push([402, 10], [410, 8], [412, 7], [472, 10], [481, 8]);
  for (i = 0; i < 10; i++) C.push([Math.round(510 + 6.8 * sin(i / 10 * PI2) - 0.4), Math.round(7 - 6.6 * cos(i / 10 * PI2))]); [[389.5, 9], [457, 9], [492.5, 9]].forEach(function (q) { C.push([Math.round(q[0]), Math.round(q[1] - 5)]); }); arc(563, 6, 576, 6, 6, 4); arc(602, 3, 610, 5, 1, 3); arc(626, 7, 633, 8, 3, 3); C.push([643, 2], [645, 2], [647, 4]); arc(666, 8, 672, 8, 2, 3); [695, 700, 730, 736, 765, 771, 800, 806, 835].forEach(function (c, i) { C.push([c, i % 2 ? 9 : 10]); });
  var W = CUES + talk.length * 4 + 6, h = []; for (c = 0; c < W; c++) h.push(null);
  KinanLevels.register({
    id: 'lab-w20-road', world: 0, name: 'THE ROAD', theme: 500, up: 12, song: 'space',
    spawn: { col: 4, row: 11 },
    areas: [{
      id: 'moon', name: 'THE ROAD', cols: W, heights: h, solid: SOLID.map(function (q) { return q[2] === 911 ? [q[0], q[1], 924, q[3]] : q; }).concat(BOX), s2checkpoints: [], candles: C, tiles: {}, goldenCandle: { col: 928, row: 5 },
      moon: {
        cues: CUES, len: 900, hue: 'blue', same: 2,
        finds: [['crate', 12, 11], ['antenna', 62, 11], ['dish', 98, 11], ['crate', 133, 11], ['dish', 168, 11], ['vane', 224, 11], ['crate', 239, 11], ['antenna', 303, 11], ['pots', 338, 11], ['lights', 376, 11, { cols: 8 }], ['lights', 472, 11, { cols: 8 }], ['lights', 528, 11, { cols: 8 }], ['wash', 551, 11, { cols: 7, v: 2 }], ['bucket', 584, 11], ['wash', 607, 11, { cols: 6, v: 5 }], ['birdhouse', 657, 11], ['snowman', 679, 11], ['birdhouse', 708, 11], ['snowman', 742, 11], ['skylight', 777, 11], ['snowman', 812, 11], ['boots', 848, 11], ['bump', 882, 11, { v: 3 }]],
        hints: [[172, 940, 1]]
      },
      talk: talk,
      goal: { col: W - 6, row: 11 }
    }]
  });
})();
