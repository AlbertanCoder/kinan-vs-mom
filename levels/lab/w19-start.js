/* ============================================================================
   WORLD 19, THE LOST AND FOUND, BEFORE ITS FIRST LEVEL: LOOKING (a film of about 55 seconds, with one press in it, and SKIP at any time)
   The truck in the pink cloud, a mitten from above, a shop with legs, and four shelves with names on them.

   A story scene made with the kit of World 19 (space/moon-n.js). It paints the whole picture itself, in `over`, with a camera of its own that can go nearer (z): the level
   underneath is only a floor that he stands on. The floor of the film is y = 0, up is minus.
     STEPS: [the line that is said or null, at least so many frames, { cam: [x, y, near], up: how near on a tall screen, do(S, k): what happens, k = frames in this step }]
   ============================================================================ */
(function () {
  var F = window.KV_FAR, R = F.R, O = F.O, T = 16, CUES = 72, clamp = F.clamp, hash = F.hash, B;
  var ease = function (a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, sin = Math.sin;

  /* ---- what is painted once ---- */
  /* the walls of shelves, far, further, furthest: everything that ever got lost, in the colour of the air */
  var FAR = [['#a4508c', '#b86498', '#7c3a7c'], ['#7e3c80', '#92508c', '#602c6c'], ['#5c2c6c', '#6c3a78', '#46205a']];
  function wall(k, v) { return F.pic('stw' + k + v, 188, 300, function (g) { var c = FAR[2 - k], st = [30, 37, 50][k], y, x; R(g, c[0], 0, 0, 188, 300); R(g, c[1], 0, 0, 3, 300); R(g, c[2], 184, 0, 4, 300);
    for (y = 0; y < 300; y += st) { R(g, c[2], 4, y, 180, st - 5); R(g, c[1], 0, y + st - 5, 188, 1); R(g, F.mix(c[2], O, 0.25), 4, y, 180, 3); for (x = 8 + hash(y, v) % 14; x < 166;) { var z = [1, 1.3, 1.8][k], n = F.INAMES[hash(x + v * 9, y + k) % F.INAMES.length], q = F.canvas(16, 16); q[1].drawImage(F.item(n, hash(x, y + v) % 8, true), 0, 0); q[1].globalCompositeOperation = 'source-atop'; q[1].globalAlpha = [0.74, 0.66, 0.5][k]; q[1].fillStyle = c[1]; q[1].fillRect(0, 0, 16, 16); if (hash(x, y + v * 3) % 9) g.drawImage(q[0], x, y + st - 5 - Math.round(16 * z), Math.round(16 * z), Math.round(16 * z)); x += Math.round(16 * z) + 3 + hash(x, y) % 15; }
      if (k) { R(g, F.mix(c[1], '#ffe6c0', 0.4), 72 + hash(y, v) % 30, y + st - 5, 26, 4); for (x = 0; x < 6; x++) if (hash(x, y + v) % 5) R(g, c[2], 75 + hash(y, v) % 30 + x * 3, y + st - 4, 2, 2); } } }, true); }
  /* the plank he walks on, and what's stored under it */
  function plank(v) { return F.pic('stp' + v, 192, 150, function (g) { var W = ['#3c1e2c', '#5c3034', '#83483c', '#ad6a48', '#d6955c', '#f4c484', '#ffeab8'], x, r, i;
    for (r = 0; r < 4; r++) for (x = 0; x < 4; x++) { var X = x * 48, Y = 10 + r * 36, D = function (c) { return F.mix(c, W[0], [0, 0.3, 0.56, 0.78][r]); }, s = hash(x + v * 4, r + 3); R(g, D(W[1]), X, Y, 48, 36); R(g, D(W[4]), X, Y, 48, 2); R(g, D(W[2]), X, Y, 3, 36); R(g, D(F.mix(W[0], '#000000', 0.2)), X + 3, Y + 2, 45, 9); for (i = 0; i < 2 + s % 2; i++) { g.globalAlpha = [1, 0.66, 0.34, 0.14][r]; g.drawImage(F.item(F.INAMES[(s + i * 5) % F.INAMES.length], s + i, false), X + 5 + i * (s % 2 ? 14 : 20), Y + 18, 18, 18); g.globalAlpha = 1; } if (s % 3 === 0) { R(g, D('#e8d8b0'), X + 15, Y - 1, 18, 5); for (i = 0; i < 4; i++) R(g, D('#7a6448'), X + 18 + i * 3, Y + 1, 2, 1); } }
    R(g, W[3], 0, 0, 192, 9); R(g, W[6], 0, 0, 192, 1); R(g, W[5], 0, 1, 192, 2); R(g, W[1], 0, 9, 192, 2); for (x = 0; x < 192; x += 48) { R(g, W[2], x, 0, 1, 9); R(g, W[2], x + 4, 4, 2, 2); R(g, W[2], x + 43, 4, 2, 2); } for (i = 0; i < 26; i++) R(g, W[4], hash(i, v) % 180, 3 + hash(i, 7) % 5, 6 + hash(i, 9) % 14, 1); }, true); }
  var TRUCK = function () { return F.pic('sttruck', 118, 58, function (g) { var a;
    R(g, '#8b979c', 3, 8, 72, 32); R(g, '#dfe5e4', 3, 8, 72, 5); R(g, '#c3cace', 3, 13, 72, 8); R(g, '#aeb8bc', 3, 21, 72, 7); R(g, '#66727a', 3, 34, 72, 6); for (a of [4, 22, 40, 58, 72]) { R(g, '#7b858b', a, 8, 2, 32); R(g, '#f2f5f4', a + 2, 8, 1, 6); }
    R(g, '#ff7a59', 27, 18, 22, 11); R(g, '#ffb79a', 27, 18, 22, 2); R(g, '#c14a30', 27, 27, 22, 2); R(g, '#fff3dc', 31, 21, 14, 2); R(g, '#fff3dc', 31, 24, 9, 1);
    F.line(g, '#3c4650', 8, 6, 60, 2, 4); F.line(g, '#5a6670', 8, 5, 60, 1, 1); F.line(g, '#3c4650', 8, 6, 2, 22, 4);
    R(g, '#e8505a', 78, 12, 24, 30); R(g, '#ff8a80', 78, 12, 24, 3); R(g, '#e8505a', 102, 25, 13, 17); R(g, '#ff8a80', 102, 25, 13, 2); R(g, '#a8283a', 78, 37, 37, 5); R(g, O, 82, 17, 17, 12); R(g, '#5a4a7a', 83, 18, 15, 10); R(g, '#8a78a8', 84, 19, 5, 4); R(g, '#ffe9a0', 112, 30, 3, 4); R(g, '#d0d6d8', 108, 38, 9, 3); R(g, '#a8283a', 80, 31, 1, 6); R(g, '#ffd27a', 95, 32, 4, 1); R(g, '#3a3f4a', 2, 40, 113, 5); }); };
  var WHEEL = function () { return F.pic('stwheel', 19, 19, function (g) { F.disc(g, '#22222e', 9, 9, 9); F.disc(g, '#4a4a58', 9, 9, 7); F.disc(g, '#c3cace', 9, 9, 4); F.disc(g, '#7b858b', 9, 9, 2); for (var i = 0; i < 5; i++) R(g, '#5a646a', 9 + Math.cos(i * 1.257) * 3, 9 + sin(i * 1.257) * 3, 1, 1); }, true); };
  function couch(h) { return F.pic('stcouch' + h, 74, 40, function (g) { var P = [['#c85a4a', '#ee8a70', '#8a3040', '#ffb8a0'], ['#4a7ab8', '#86b4e4', '#2c4a80', '#c0dcf8'], ['#5a9a6a', '#92cc92', '#2f6a50', '#c8ecc0'], ['#b08a4a', '#e0c078', '#74502c', '#f6e2a8']][h], c = P[0], l = P[1], d = P[2], a;
    R(g, c, 6, 2, 62, 22); R(g, l, 6, 2, 62, 3); R(g, d, 0, 14, 12, 22); R(g, c, 1, 13, 11, 20); R(g, l, 1, 13, 11, 3); R(g, d, 62, 14, 12, 22); R(g, c, 62, 13, 11, 20); R(g, l, 62, 13, 11, 3); for (a of [12, 37]) { R(g, l, a, 18, 25, 9); R(g, P[3], a, 18, 25, 2); R(g, d, a, 26, 25, 1); } R(g, d, 12, 28, 50, 8); R(g, '#3a2030', 5, 36, 4, 4); R(g, '#3a2030', 65, 36, 4, 4); if (h % 2 === 0) { R(g, '#ffe27a', 30, 14, 12, 10); R(g, '#fff6c0', 30, 14, 12, 2); } }); }

  /* ---- THE FOUR SHELVES WITH NAMES ---- 104 wide, three boards that you can see, and on up into the cloud */
  var SH = [['MARGARET', 860], ['OLD TOM', 976], ['ROBIN', 1092], ['KINAN', 1208]], SW = 104, BD = [-6, -44, -82, -120, -158, -196, -234], WO = ['#2e1626', '#4a2430', '#6c3834', '#935238', '#b87242', '#d89a58', '#f0c480', '#ffe8b4'];
  var ON = { MARGARET: [['glasses', 0], ['cup', 5], ['hat', 4], ['glasses', 0], ['book', 5], ['umbrella', 4], ['glasses', 0], ['mitten', 5], ['cup', 7]], 'OLD TOM': [['boot', 3], ['hat', 2], ['spoon', 0], ['key', 0], ['ball', 3], ['boot', 1], ['remote', 0], ['umbrella', 2], ['sock', 1]] };
  /* what stood on his: eleven of them. Nothing is left but clean places in the dust */
  var SHAPES = [['robot', 9, 0], ['skate', 32, 0], ['ball', 56, 0], ['boot', 77, 0], ['teddy', 11, 1], ['car', 33, 1], ['book', 56, 1], ['hat', 77, 1], ['cup', 12, 2], ['sock', 42, 2], ['umbrella', 72, 2]];
  function frame(n) { return F.pic('stsh' + n, SW, 270, function (g) { var y, x, k = n === 'KINAN' ? 1 : 0; R(g, k ? '#7a5a66' : '#3a1e2c', 0, 0, SW, 270); if (k) { for (y = 0; y < 264; y++) for (x = 6; x < SW - 6; x++) { var h = hash(x + y * 131, y) % 97; if (h < 30) R(g, h < 12 ? '#8e6c74' : '#846270', x, y, 1, 1); } }
    else for (y = 0; y < 264; y += 3) R(g, '#442434', 6, y, SW - 12, 1);
    for (x of [0, SW - 6]) { R(g, WO[4], x, 0, 6, 270); R(g, WO[6], x, 0, 1, 270); R(g, WO[2], x + 5, 0, 1, 270); for (y = 8; y < 270; y += 21) R(g, WO[3], x + 2, y, 2, 9); }
    if (k) for (var q of SHAPES) { var c = F.canvas(18, 18), z = c[1]; z.drawImage(F.item(q[0], 0, true), 1, 1); if (q[0] === 'teddy') z.clearRect(10, 0, 8, 5); z.globalCompositeOperation = 'source-in'; z.fillStyle = '#33202f'; z.fillRect(0, 0, 18, 18); var X = q[1] - 3, Y = 264 + BD[q[2]] - 27; g.globalAlpha = 0.3; for (var e of [[-1, 0], [1, 0], [0, -1], [2, 0], [0, -2]]) g.drawImage(c[0], X + e[0], Y + e[1] + 1, 27, 27); g.globalAlpha = 1; g.drawImage(c[0], X, Y, 27, 27); } }); }
  function board(g, x, y, bend, k) { for (var i = 0; i < SW - 10; i += 2) { var u = i / (SW - 12) * 2 - 1, d = Math.round(bend * (1 - u * u)); R(g, O, x + 5 + i, y + d - 1, 2, 7); R(g, WO[k ? 5 : 4], x + 5 + i, y + d, 2, 5); R(g, k ? '#c8b4b0' : WO[6], x + 5 + i, y + d, 2, 1); R(g, WO[2], x + 5 + i, y + d + 4, 2, 1); } }
  function shelf(S, g, n, x) {
    var own = n === 'KINAN', rob = n === 'ROBIN', i, r, c, q; g.drawImage(frame(n), x - 1, -265);
    if (own) F.B.glowDisc(x + SW / 2, -60, 86, 'rgba(255,226,170,.9)', 0.12 + 0.3 * (S.lit || 0));
    for (r = 0; r < BD.length; r++) {
      var bend = rob ? [4, 9, 12, 8, 6, 4, 2][r] + sin(F.B.frame / 40 + r) * 0.7 + (S.creak > 0 ? sin(S.creak * 0.9) * 2 : 0) : 0; board(g, x, BD[r] + 1, bend, own);
      if (own) continue;
      if (rob) { for (i = 0; i < 9; i++) { var u = (i + 0.5) / 9 * 2 - 1, d = bend * (1 - u * u), y = BD[r] + 1 + d; q = hash(i, r + 5) % 7; if (r % 3 === 1 && i > 1 && i < 7) { if (i === 4) g.drawImage(couch(3), x + 15, y - 33 - 3, 74, 40); continue; } if (q < 4) { F.oval(g, O, x + 9 + i * 10, y - 6, 5, 7); R(g, '#8a90a8', x + 5 + i * 10, y - 11, 8, 11); R(g, '#e4e8f0', x + 5 + i * 10, y - 11, 3, 11); F.oval(g, '#c4c8d8', x + 9 + i * 10, y - 11, 4, 2); F.oval(g, '#3a3e58', x + 9 + i * 10, y - 11, 2, 1); } else if (q === 4) { R(g, O, x + 3 + i * 10, y - 13, 14, 13); R(g, '#f0c030', x + 4 + i * 10, y - 12, 12, 12); R(g, '#fff0a0', x + 4 + i * 10, y - 12, 12, 2); F.disc(g, '#3a3a48', x + 10 + i * 10, y - 6, 3); } else g.drawImage(F.item(q === 5 ? 'remote' : 'cup', i, false), x + 2 + i * 10, y - 17); if (r !== 2 && q < 3) { R(g, O, x + 6 + i * 10, y - 21, 8, 10); R(g, '#a8aec4', x + 7 + i * 10, y - 20, 6, 9); R(g, '#f0f2f8', x + 7 + i * 10, y - 20, 2, 9); } } }
      else for (c = 0; c < 4; c++) { q = ON[n][(r * 4 + c) % 9]; g.drawImage(F.item(q[0], q[1], false), x + 9 + c * 22, BD[r] - 20, 21, 21); }
    }
    /* the plate */
    var w = n.length * 7 + 14, px = x + SW / 2 - w / 2, py = BD[1] + 1; R(g, O, px - 1, py - 1, w + 2, 15); R(g, '#c8862a', px, py, w, 13); R(g, '#ffe08a', px, py, w, 2); R(g, '#8a5a1c', px, py + 11, w, 2); R(g, O, px + 2, py + 6, 1, 1); R(g, O, px + w - 3, py + 6, 1, 1);
    if (!own || S.wipe > 0) F.text(g, n, x + SW / 2, py + 7, '#4a2030', 10, false);
    if (own && S.wipe < 1) { g.save(); g.beginPath(); g.rect(px + w * S.wipe, py - 2, w, 17); g.clip(); R(g, '#9a7e84', px, py, w, 13); for (i = 0; i < 60; i++) R(g, i % 2 ? '#b89ca0' : '#846a74', px + hash(i, 3) % w, py + hash(i, 8) % 13, 2, 1); g.restore(); }
    if (own && S.bear > 0) { var bp = F.pic('stbear', 18, 18, function (z) { z.drawImage(F.item('teddy', 0, true), 1, 1); z.clearRect(10, 0, 8, 5); z.globalCompositeOperation = 'source-in'; z.fillStyle = '#ffe2a0'; z.fillRect(0, 0, 18, 18); }, true), bx = x + 11 - 3 - 1, bz = BD[1] - 27 - 1; g.globalAlpha = S.bear * (0.6 + 0.4 * sin(F.B.frame / 7)); for (var e of [[-1, 0], [1, 0], [0, -1], [0, 1]]) g.drawImage(bp, bx + e[0], bz + e[1], 27, 27); g.globalAlpha = 1; var im = F.pic('stbeard', 18, 18, function (z) { z.drawImage(bp, 0, 0); z.globalCompositeOperation = 'source-in'; z.fillStyle = '#33202f'; z.fillRect(0, 0, 18, 18); }, true); g.drawImage(im, bx, bz, 27, 27); }
    if (own && S.lit) for (i = 0; i < 11; i++) { var a = S.lit * 13 - i; if (a > 0 && a < 1.6) { q = SHAPES[i]; var gx = x + q[1] + 10, gy = BD[q[2]] - 12, z = Math.round(7 * sin(Math.min(1, a / 1.6) * 3.14)); R(g, '#fff6d0', gx - z, gy, z * 2 + 1, 1); R(g, '#fff6d0', gx, gy - z, 1, z * 2 + 1); } }
  }

  /* ---- PEOPLE ---- */
  var W1 = { mom: 'm', dad: 'd', shad: 's', chenoa: 'c', annie: 'annie' };
  /* out of the truck: the i-th hops down from the door; null: not yet */
  function hopOut(S, i, x) { if (!(S.ot > i * 13)) return null; var u = clamp((S.ot - i * 13) / 26, 0, 1); return [S.tx + 92 + (x - S.tx - 92) * u, u < 1 ? 16 * (1 - u) + sin(u * 3.14) * 14 : 0]; }
  function man(g, who, x, y, face, walk, hop) { var n = W1[who] + (walk && Math.floor(F.B.frame / 7) % 2 ? 'Walk' : 'Stand'), im = F.B.sprite(n) || F.B.sprite(W1[who] + 'Stand'); if (!im) return; var c = F.pic('stm' + n, im.width, im.height, function (q) { q.drawImage(im, 0, 0); }), b = walk ? Math.floor(F.B.frame / 7) % 2 : Math.floor((F.B.frame + who.length * 9) / 30) % 2; F.flip(g, x, y - c.height + 1 + b * (walk ? -1 : 1) - (hop || 0), face, function (q) { q.beginPath(); q.rect(-30, -4, 60, c.height + 3 - (walk ? 0 : b)); q.clip(); q.drawImage(c, -Math.round(c.width / 2), 0); }); }
  function kid(g, S, x, h) { var P = B.P; g.save(); g.translate(Math.round(x) - (P.x + 5 - B.camX), -Math.round((S.hop || 0) + h) - (P.y + P.h)); B.kid(); g.restore(); }

  /* ---- THE FILM ---- */
  var KEEP = 'FINDERS KEEPER', rows = F.AT(CUES, [
    ['DAD', 'My GOOD tape measure! I accused your GRANDFATHER!', 2.8],
    ['RADIO', 'WE CAN\'T COME HERE WHEN THE ROAD\'S DARK, SWEETIES. SO WE\'LL LOOK EXTRA HARD TONIGHT. IT\'S THE LAST TIME.', 5.4],
    ['MOM', 'That\'s who he\'s with. She sounds nice.', 2.2],
    ['MOM', '...She sounds tired.', 1.6],
    ['SHAD', 'So he\'s right on top of us, bud. All we need\'s the stairs.', 2.8],
    [KEEP, 'Good evening. Lost, or found?', 2],
    ['MOM', 'Looking.', 1],
    [KEEP, 'Ah. That\'s the third kind.', 1.7],
    ['MOM', 'Which way\'s the roof?', 1.3],
    [KEEP, 'End of the hall, past the keys. It plinks.', 2.5],
    ['KINAN', 'That\'s my bear. THIS is where he got them! All my stuff!', 3],
    [KEEP, 'Somebody small cleared that out. It took him eleven trips. I looked the other way.', 4],
    ['KINAN', 'But there are a MILLION shelves in here. Why mine?', 2.8]
  ]);
  var note = function (f, l, v) { F.tone(f, l || 0.3, 'triangle', v || 0.07); };
  var go = function (S, to, v) { var d = to - S.kx; S.kv = 0; if (Math.abs(d) <= v) { S.kx = to; return true; } S.kf = Math.sign(d); S.kv = S.kf * v; S.kx += S.kv; return false; };
  var STEPS = [
    [null, 140, { cam: [-60, -330, 1], cut: 1, do: function (S, k) { S.fade = 1 - ease(4, 70, k); S.tx = -330 + ease(60, 420, k) * 80; } }],
    [null, 200, { cam: [90, -40, 1], slow: 0.022, do: function (S, k) { S.tx = Math.min(150, S.tx + 2.35); S.roll = 1; if (k % 14 === 0) F.tone(58, 0.14, 'square', 0.018); } }],
    [0, 150, { cam: [222, -19, 2], slow: 0.035, do: function (S, k) { if (S.tx < 150) { S.tx = Math.min(150, S.tx + Math.max(0.25, (150 - S.tx) * 0.05)); S.roll = 1; } S.tape = ease(20, 70, k); if (k === 22) note(520, 0.2); S.out = Math.max(S.out, ease(10, 60, k)); if (S.tx >= 149) { S.ot = (S.ot || 0) + 1; if (S.ot % 13 === 12 && S.ot < 90) note(150 + S.ot, 0.06, 0.04); } } }],
    [1, 330, { cam: [292, -22, 2], slow: 0.02, do: function (S, k) { S.radio = 1; S.ot = (S.ot || 0) + 1; S.tape = Math.max(0, S.tape - 0.03); S.up = k > 150; S.kf = -1; } }],
    [2, 120, { cam: [292, -20, 2], do: function (S) { S.radio = 0; S.lean = 1; S.up = 0; } }],
    [3, 90, { cam: [262, -34, 2], slow: 0.02 }],
    [null, 80, { cam: [256, -170, 2], slow: 0.03, do: function (S, k) { S.dark = Math.max(S.dark, ease(0, 60, k)); S.up = 1; } }],
    [null, 100, { cam: [272, -26, 2], slow: 0.07, do: function (S, k) { S.dark = 1 - ease(20, 70, k); if (k === 0) { S.mit = { y: -330, v: 0, n: 0, x: 234 }; } if (k > 50) S.up = 0; } }],
    [4, 110, { cam: [306, -20, 2], do: function (S, k) { S.point = k > 6 && k < 60 ? 1 : 0; S.kf = 1; S.up = k > 50; } }],
    [null, 120, { cam: [430, -32, 1.5], slow: 0.035, do: function (S, k) { S.point = 0; S.up = 0; S.kf = 1; if (k === 6) { S.ring = 1; note(1568, 0.7, 0.09); } if (k === 40) { S.ring = 1; note(1568, 0.7, 0.06); } S.fx = Math.max(484, S.fx - 3); S.fw = S.fx > 484 ? (S.fw || 0) + 3 : null; if (k === 30) S.look = 1; } }],
    [5, 90, { cam: [440, -32, 1.5], up: 1.25 }], [6, 50, { cam: [420, -32, 1.5], up: 1.25 }], [7, 80, { cam: [452, -32, 1.5], up: 1.25 }], [8, 60, { cam: [430, -32, 1.5], up: 1.25 }], [9, 110, { cam: [470, -32, 1.5], up: 1.25, do: function (S, k) { S.claw = ease(20, 50, k); } }],
    [null, 140, { cam: [712, -44, 1], slow: 0.045, do: function (S, k) { S.plink = ease(10, 60, k); S.claw = 0; if (S.kx < 700) { S.kx = 700; S.q = null; } if (k > 40 && k % 24 === 0) { note([1319, 1568, 1760, 1568][(k / 24) % 4], 0.25, 0.05); S.pl = 1; } } }],
    [null, 215, { cam: [900, -36, 1.5], slow: 0.05, do: function (S, k) { S.plink = 1 - ease(0, 40, k); go(S, 1160, 2.2); S.up = k % 90 > 60; if (S.kx > 1090 && !S.crk) { S.crk = 1; S.creak = 50; F.tone(160, 0.5, 'square', 0.03, 90); } }, follow: 1 }],
    ['WIPE', 60, { cam: [1236, -22, 2], slow: 0.05, do: function (S, k) { go(S, 1244, 1.7); S.up = S.kx >= 1244 ? 1 : 0; S.kf = 1; } }],
    [null, 125, { cam: [1240, -34, 1.5], slow: 0.05, do: function (S, k) { S.hop = 0; S.lit = clamp(k / 115, 0, 1); if (k % 9 === 4 && k < 103) note([523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093][Math.floor(k / 9)], 0.35, 0.045); S.up = 1; } }],
    [10, 190, { cam: [1244, -24, 2.5], up: 1.75, slow: 0.05, do: function (S, k) { S.bear = Math.min(1, k / 20); S.up = k < 90; } }],
    [11, 240, { cam: [1326, -32, 1.5], up: 1.25, slow: 0.035, do: function (S, k) { S.bear = Math.max(0, S.bear - 0.03); if (k === 0) S.fx = 1560; S.fx = Math.max(1404, S.fx - 2); S.fw = S.fx > 1404 ? (S.fw || 0) + 2 : null; S.kf = 1; S.up = 0; S.knob = 1; S.shy = k > 200 ? 1 : 0; } }],
    [12, 130, { cam: [1262, -20, 2], slow: 0.03, do: function (S, k) { S.kf = k < 60 ? 1 : -1; S.up = k > 40; S.shy = 1; } }],
    [null, 130, { cam: [1270, -84, 0.75], up: 0.75, slow: 0.035, do: function (S, k) { S.dim = ease(10, 110, k); S.kf = 1; S.up = 1; if (k % 40 === 10) F.tone(900, 0.06, 'sine', 0.02, 1200); } }],
    [null, 190, { cam: [1270, -560, 0.75], up: 0.75, slow: 0.016, do: function (S, k) { S.fade = ease(110, 186, k); } }]
  ];
  /* the claw machine at the end of the hall: full of teddy bears */
  function claw19() { return F.pic('stmach', 48, 78, function (g) { R(g, '#8a2440', 0, 8, 48, 70); R(g, '#d8405a', 2, 10, 44, 66); R(g, '#ff8098', 2, 10, 2, 66); R(g, '#8a2440', 42, 10, 4, 66); R(g, '#2a1438', 5, 16, 38, 34); R(g, '#5a3a80', 5, 16, 38, 4); R(g, '#7a5aa0', 5, 16, 3, 34); for (var q of [[10, 45, 0], [19, 46, 1], [28, 45, 2], [37, 46, 0], [14, 40, 1], [24, 39, 0], [33, 40, 1]]) { var c = ['#c98d4a', '#a8703c', '#d8a470'][q[2]]; F.disc(g, c, q[0] - 3, q[1] - 4, 2); F.disc(g, c, q[0] + 3, q[1] - 4, 2); F.disc(g, c, q[0], q[1], 4); R(g, O, q[0] - 2, q[1] - 1, 1, 1); R(g, O, q[0] + 1, q[1] - 1, 1, 1); R(g, '#ffe6c4', q[0] - 1, q[1] + 1, 2, 1); } R(g, '#8a2440', 2, 52, 44, 3); R(g, '#ffd84a', 6, 56, 20, 5); R(g, '#fff6c0', 6, 56, 20, 1); R(g, '#3a1a30', 30, 58, 12, 14); R(g, '#6a3050', 30, 58, 12, 2); F.disc(g, '#5ae0e8', 12, 67, 3); R(g, '#fff3dc', 18, 64, 7, 5); R(g, '#6a1a34', 0, 76, 48, 2); R(g, '#ffd84a', 0, 1, 48, 9); R(g, '#fff6c0', 0, 1, 48, 1); R(g, '#c88a2a', 0, 9, 48, 1); }); }
  function names(i) { return ['HAROLD', 'RUTH', 'ANIL', 'MEI', 'SVEN', 'ROSA', 'PIOTR', 'JUNE', 'OMAR', 'FREYA', 'AMAR', 'BETTY', 'HUGO', 'NOOR', 'EINAR', 'LUCY', 'TARIQ', 'WANDA', 'JOSE', 'IDA'][i % 20]; }

  F.level('19-start', {
    init: function (M) { B = F.B; M.s = { st: 0, k: 0, c: [-60, -330, 1], fade: 1, tx: -330, roll: 0, wa: 0, tape: 0, out: 0, radio: 0, dark: 0, mit: null, fx: 780, kx: 306, kf: 1, sx: 332, sf: -1, kv: 0, wipe: 0, lit: 0, creak: 0, ring: 0, plink: 0, up: 0 }; M.noKick = 1; },
    kick: function (M) { M.s.press = 1; return true; },
    hall: function () { return 0; }, cam: function () { return 0; },
    pre: function (M) {
      var S = M.s, P = B.P, I = B.input, s = STEPS[S.st], o, k, i; for (i of B.pets()) { i.x = -900; i.vx = 0; }
      if (I.jumpBuf > 0 || I.fireBuf > 0) S.press = 1; I.left = I.right = I.down = false; I.jumpBuf = 0; I.fireBuf = 0; if (I.jump) I.jump = false;
      if (S.creak > 0) S.creak--; S.ring = Math.max(0, S.ring - 0.012); S.roll = 0; S.kv = 0; S.t = (S.t || 0) + 1;
      if (!s) { if (!S.over) { S.over = 1; if (B.filmOver) B.filmOver(); else if (B.L.goal) { B.L.goal.x = 0; B.L.goal.tx = 0; } } return; }
      o = s[2]; k = S.k++; if (k === 0 && typeof s[0] === 'number') F.cue(s[0]); if (o.do) o.do(S, k); if (S.roll) S.wa += 0.24;
      if (S.mit && S.mit.n < 4) { var m = S.mit; m.v += 0.34; m.y += m.v; if (m.n === 0 && m.y > -62) { m.y = -62; m.v = -4.4; m.n = 1; S.thud = 16; if (B.SFX.thud) B.SFX.thud(); B.shake(4); note(196, 0.4, 0.12); } else if (m.n === 1) { m.x += 0.85; if (m.y > -2 && m.v > 0) { m.y = -2; m.v = -1.8; m.n = 2; note(150, 0.12, 0.05); } } else if (m.n === 2) { m.x += 0.4; if (m.y > -2) { m.y = -2; m.n = 4; } } } if (S.thud > 0) S.thud--; if (S.puff && ++S.puff.t > 30) S.puff = null;
      /* one press: he wipes the dust off the plate. Whoever doesn't press sees it, too, a bit later */
      if (s[0] === 'WIPE') { var wait = S.kx >= 936 && k > 70 && !S.rub; document.documentElement.classList.toggle('sppress', wait); S.ask = wait; if (wait && (S.press || k > 420)) { S.rub = 1; S.ask = 0; document.documentElement.classList.remove('sppress'); } if (S.rub) { S.rub++; S.hop = S.rub < 60 ? Math.abs(sin(S.rub / 20 * 3.1416)) * 17 : 0; S.wipe = ease(4, 56, S.rub); if (S.rub % 20 === 10 && S.rub < 60) S.puff = { x: 1222 + S.rub, t: 0 }; if (S.rub % 20 === 8 && S.rub < 60) F.tone(700, 0.07, 'sine', 0.05, 1100); if (S.rub === 60) { note(784, 0.5); note(1175, 0.6); } } if (S.rub > 84) { S.st++; S.k = 0; } }
      else if (k >= s[1] && (s[0] == null || !B.line() || k > s[1] + 600)) { S.st++; S.k = 0; } S.press = 0;
      /* the camera */
      var low = document.documentElement.classList.contains('sideways') ? 11 : 0, tall = B.W < 380, c = o.cam, z = tall ? (o.up || (c[2] >= 2 ? 1.5 : c[2] > 1 ? 1.25 : c[2])) : c[2], v = o.slow || 0.05, X = o.follow ? S.kx + 24 : c[0]; if (o.cut && k === 0) S.c = [X, c[1] - low / z, z]; S.v = S.v || [0, 0, 0]; [X, c[1] - low / z, z].forEach(function (q, j) { var d = (q - S.c[j]) * v; S.v[j] += (d - S.v[j]) * 0.12; S.c[j] += S.v[j]; });
      P.x = 60 * T;   /* (his own place is far off the picture: whatever dust he makes there isn't seen) */
      P.vx = S.kv; P.face = S.kf; if (S.kv) P.anim += Math.abs(S.kv) * 0.03;
      /* Same does what he does, three beats later, and at the shelf with the robot he stops and looks at it */
      S.q = S.q || []; S.q.push([S.kx, S.kf]); if (S.q.length > 81) { var r = S.q.shift(); S.sx = r[0]; S.sf = r[1]; } if (S.kx < 320) { S.sx = 330; S.sf = S.up ? 1 : -1; } else if (Math.abs(S.sx - S.kx) < 26) S.sx = S.kx - 26;
      if (S.words) S.words = S.words.filter(function (w) { return ++w.t < w.n; });
    },
    below: function () { return true; },
    over: function (M, g) {
      var S = M.s, m = g.getTransform(), W = B.W, x0 = -m.e / m.a, y0 = -m.f / m.d, y1 = y0 + g.canvas.height / m.d, i, j, H = y1 - y0, t = S.t || 0, c = S.c, z = c[2], py = y0 + H * (H > 300 ? 0.56 : 0.63), k, s = STEPS[Math.min(S.st, STEPS.length - 1)];
      var sx = function (x, p) { return W / 2 + (x - c[0] * p) * (1 + (z - 1) * p); }, sy = function (y, p) { return py + (y - c[1] * p) * (1 + (z - 1) * p); };
      g.save(); g.imageSmoothingEnabled = false; g.globalAlpha = 1;
      /* the pink cloud */
      var up = clamp(-c[1] / 700, 0, 1), sky = g.createLinearGradient(0, y0, 0, y1); [['#3a1c5e', 0], ['#7c3278', 0.3], ['#d0608c', 0.6], ['#ff9e94', 0.82], ['#ffd8b4', 1]].forEach(function (q) { sky.addColorStop(q[1], F.mix(q[0], '#4a2468', up * 0.4)); }); g.fillStyle = sky; g.fillRect(x0, y0, W + 2, H);
      /* shelves, up to where nobody can see any more */
      for (i = 0; i < 3; i++) { var p = [0.12, 0.26, 0.5][i], q = 1 + (z - 1) * p, st = [230, 270, 340][i]; for (k = Math.floor((c[0] * p - W / 2 / q) / st) - 1; k * st < c[0] * p + W / 2 / q; k++) { if (i === 2 && Math.abs(k * st + 100 - 330) < 240) continue; var ox = k * st + (i === 2 ? 0 : hash(k, i) % 60), base = [150, 120, 30][i]; for (j = -2; j < 9; j++) { var Y = sy(base - 300 * (j + 1), p), h = 300 * q; if (Y > y1 || Y + h < y0) continue; g.drawImage(wall(i, (k * 3 + j + 9) % 4), Math.round(sx(ox, p)), Math.round(Y), Math.round(188 * q), Math.ceil(h) + 1); } }
        g.globalAlpha = 1; var f = g.createLinearGradient(0, sy(-420, p), 0, sy(130, p)); f.addColorStop(0, 'rgba(255,190,190,0)'); f.addColorStop(1, 'rgba(255,206,186,' + [0.7, 0.5, 0.34][i] + ')'); g.fillStyle = f; g.fillRect(x0, y0, W + 2, H);
        /* the coloured lights at the end of the hall */
        if (i === 2 && S.st > 14) { var lx = sx(330, p), ly = sy(-6, p), a = 0.35 + 0.65 * S.plink, z2 = (0.5 + S.plink * 0.25) * q, C = Math.cos;
          { var gy = sy(0, 1), n1 = 16 * z2, n2 = 120 * q; g.globalAlpha = 0.34 + 0.2 * S.plink; F.poly(g, '#ffd2b0', [[lx - n1, ly], [lx + n1, ly], [lx + n2, gy], [lx - n2, gy]]); g.globalAlpha = 0.3; for (j = -3; j <= 3; j++) F.line(g, '#b8607c', lx + j * n1 / 3, ly, lx + j * n2 / 3, gy, 1); for (j = 1; j < 7; j++) { var u0 = Math.pow(j / 7, 2); R(g, '#b8607c', lx - n1 - (n2 - n1) * u0, ly + (gy - ly) * u0, 2 * (n1 + (n2 - n1) * u0), 1); } g.globalAlpha = 1; }
          for (j = 0; j < 12; j++) { var b1 = j / 12 * 6.283 + t / 140; g.globalAlpha = (0.05 + 0.05 * sin(t / 11 + j * 2)) * (0.4 + S.plink); g.fillStyle = j % 2 ? '#fff0b0' : '#ffb0d0'; g.beginPath(); g.moveTo(lx, ly - 40 * z2); g.lineTo(lx + C(b1) * 170 * z2, ly - 40 * z2 + sin(b1) * 170 * z2); g.lineTo(lx + C(b1 + 0.26) * 170 * z2, ly - 40 * z2 + sin(b1 + 0.26) * 170 * z2); g.fill(); } g.globalAlpha = 1;
          B.glowDisc(lx, ly - 40 * z2, 84 * z2, 'rgba(255,236,170,.9)', 0.45 * a + 0.12 * sin(t / 9) * S.plink); var mc = claw19(), mx = Math.round(lx - 25 * z2), my = Math.round(ly - 79 * z2); g.drawImage(mc, mx, my, Math.round(50 * z2), Math.round(80 * z2)); var cx = lx + sin(t / 30) * 11 * z2; R(g, '#e4e8f4', cx, my + 19 * z2, Math.max(1, z2), 8 * z2); R(g, '#e4e8f4', cx - 3 * z2, my + 27 * z2, 6 * z2 + 1, Math.max(1, 2 * z2));
          for (j = 0; j < 24; j++) { var u = j / 24 * 4, e = u % 1, bx = u < 1 ? e : u < 2 ? 1 : u < 3 ? 1 - e : 0, by = u < 1 ? 0 : u < 2 ? e : u < 3 ? 1 : 1 - e; R(g, (Math.floor(t / 7) + j) % 3 ? ['#ff6f8f', '#ffe27a', '#8fe8ff'][j % 3] : '#ffffff', mx + (bx * 52 - 2) * z2, my + (by * 81 - 2) * z2, 2, 2); } } }
      /* everything that ever got lost turns slowly in between: the further, the paler */
      for (i = 0; i < 46; i++) { var d = 0.3 + (i % 9) / 9 * 0.62, w = 1500, X = ((hash(i, 31) * 7 + t * (0.1 + (i % 5) * 0.05)) % w + w) % w - 560 * d, Y2 = 40 - hash(i, 57) % (i % 2 ? 420 : 1000) + sin(t / 70 + i * 2) * 8, q2 = 1 + (z - 1) * d, U = sx(X, d), V = sy(Y2, d), big = i % 4 === 0; if (U < -80 || U > W + 80 || V < y0 - 60 || V > y1 + 60) continue; var im = big ? couch((i / 4 | 0) % 4) : F.item(F.INAMES[hash(i, 5) % F.INAMES.length], i, false), z3 = q2 * (big ? 0.45 + d * 0.5 : 0.8 + d * 0.8); g.save(); g.globalAlpha = 0.4 + d * 0.6; g.translate(Math.round(U), Math.round(V)); g.rotate(Math.round((sin(t / 110 + i) * (big ? 0.5 : 1.4) + (big ? 0 : t / 400)) * 10) / 10); g.scale(z3, z3); g.drawImage(im, -(im.width >> 1), -(im.height >> 1)); g.restore(); }
      /* up here it's black, all the way */
      if (S.dark > 0) { var bk = g.createLinearGradient(0, y0, 0, y1); bk.addColorStop(0, 'rgba(10,6,22,' + S.dark + ')'); bk.addColorStop(0.55, 'rgba(18,8,34,' + S.dark * 0.92 + ')'); bk.addColorStop(1, 'rgba(40,16,50,' + S.dark * 0.1 + ')'); g.fillStyle = bk; g.fillRect(x0, y0, W + 2, H); }

      /* ---- where they are ---- */
      g.save(); g.translate(Math.round(W / 2), Math.round(py)); g.scale(z, z); g.translate(-Math.round(c[0] * z) / z, -Math.round(c[1] * z) / z); var vx0 = c[0] - W / 2 / z - 20, vx1 = c[0] + W / 2 / z + 20;
      /* the rows behind and over them: every shelf has a name on it, a million of them */
      for (k = Math.floor((vx0 - 860) / 116); 860 + k * 116 < vx1; k++) { if (k < 0) continue; var x = 860 + k * 116; if (k > 3) { shelfOf(g, names(k), x, 0, k); } for (j = 1; j < 6; j++) { var yy = -268 * j; if ((yy - c[1]) * z + py > y1 || (yy + 0 - c[1]) * z + py < y0 - 20) { if ((yy - 268 - c[1]) * z + py > y1 || (yy - c[1]) * z + py < y0) continue; } shelfOf(g, names(k * 3 + j * 7), x, yy, k + j); } }
      for (i of SH) if (i[1] < vx1 && i[1] + SW > vx0) shelf(S, g, i[0], i[1]);
      if (S.dim) { g.globalAlpha = S.dim * 0.6; R(g, '#1c0c34', vx0, -1600, vx1 - vx0, 1600); g.globalAlpha = 1; shelf(S, g, 'KINAN', 1208); B.glowDisc(1260, -60, 110, 'rgba(255,226,170,.9)', 0.4 * S.dim); }
      for (k = Math.floor(vx0 / 192); k * 192 < vx1; k++) g.drawImage(plank(((k % 3) + 3) % 3), k * 192, 0); for (k = Math.floor(vx0 / 192); k * 192 < vx1; k++) for (j = 0; j < 9; j++) g.drawImage(plank(((k % 3) + 3) % 3), 0, 118, 192, 32, k * 192, 150 + 32 * j, 192, 32); R(g, '#331826', vx0, 430, vx1 - vx0, 900);
      var sh = function (x, w) { F.oval(g, 'rgba(60,20,50,.4)', x, 2, w, 2); };
      /* the truck: Dad at the window, and Annie looks out of the roof */
      var ty = S.roll ? Math.abs(sin(t / 5)) * 1.2 : S.thud > 0 ? sin(S.thud) * 1.6 : 0, tx = S.tx; if (tx + 140 > vx0) { sh(tx + 58, 60);
        var an = B.sprite('annieStand'); if (an) { var au = Math.round(8 + 6 * ease(-190, 40, tx)); g.drawImage(F.pic('stmannieStand', an.width, an.height, function (q) { q.drawImage(an, 0, 0); }), 0, 0, an.width + 2, 13, Math.round(tx + 63), Math.round(-57 - au + 6 + ty + (S.thud > 0 ? 4 : 0)), an.width + 2, 13); }
        g.drawImage(TRUCK(), Math.round(tx), Math.round(-57 + ty)); for (i of [15, 33, 95]) { g.save(); g.translate(Math.round(tx) + i + 1, -9); g.rotate(Math.round(S.wa * 5) / 5); F.disc(g, O, 0, 0, 10); g.drawImage(WHEEL(), -9, -9); g.restore(); }
        if (S.out < 0.5) { var dd = B.sprite('dStand'); g.save(); g.beginPath(); g.rect(Math.round(tx) + 84, -38 + ty, 15, 10); g.clip(); g.drawImage(dd, Math.round(tx + 91 - dd.width / 2), -40 + Math.round(ty)); g.restore(); }
        R(g, '#ffe9a0', tx + 114, -26 + ty, 3, 4); B.glowDisc(tx + 124, -20, 22, 'rgba(255,240,190,.8)', 0.35); }
      /* the radio: her voice comes out of the open door in rings */
      if (S.radio) for (i = 0; i < 3; i++) { var r0 = ((t + i * 16) % 48) / 48; g.globalAlpha = (1 - r0) * 0.8; for (j = 0; j < 60; j++) { var an2 = -1.5 + j / 60 * 2; R(g, '#ffe27a', S.tx + 100 + Math.cos(an2) * (8 + r0 * 46), -34 + sin(an2) * (8 + r0 * 46), 2, 2); } g.globalAlpha = 1; }
      /* Dad has found something */
      if (S.out >= 0.5) { var dx = S.tx + 20 + S.out * 36; sh(dx, 8); man(g, 'dad', dx, 0, 1, S.out < 1, S.tape > 0.9 && s[0] === 0 ? Math.abs(sin(t / 7)) * 3 : 0); if (S.tape > 0) { var th = 26 * S.tape; R(g, O, dx + 6, -17, 9, 9); R(g, '#f0c030', dx + 7, -16, 7, 7); R(g, '#fff0a0', dx + 7, -16, 7, 2); R(g, O, dx + 9, -17 - th, 4, th); R(g, '#ffe27a', dx + 10, -16 - th, 2, th); for (i = 2; i < th; i += 3) R(g, '#8a5a1c', dx + 10, -17 - i, 1, 1); F.disc(g, '#fff6d0', dx + 11, -18 - th, 1); } else if (S.out >= 1) { R(g, O, dx + 5, -10, 7, 7); R(g, '#f0c030', dx + 6, -9, 5, 5); } }
      [['mom', 132, 0, S.radio || S.lean && S.st < 6 ? -1 : 1], ['shad', 204, 3, S.look ? 1 : -1], ['chenoa', 226, 4, S.look ? 1 : -1]].forEach(function (q) { var o = hopOut(S, q[2], S.tx + q[1]); if (!o) return; sh(o[0], 8); man(g, q[0], o[0], 0, q[3], false, o[1] + (q[0] === 'shad' && S.point ? Math.abs(sin(t / 8)) * 5 : 0)); });
      /* Same and he */
      { var hs = hopOut(S, 2, S.sx), hk = hopOut(S, 1, S.kx); if (hs) { sh(hs[0], 11); F.sameDraw(g, hs[0], 0, { sq: 0, face: S.sf, up: hs[1], g: hs[1] ? 0 : 1, t: t, ear: 0 }); } if (hk) { sh(hk[0], 7); kid(g, S, hk[0], hk[1]); } }
      if (S.puff) for (i = 0; i < 12; i++) { g.globalAlpha = 0.8 * (1 - S.puff.t / 30); F.disc(g, i % 3 ? '#cbb4b4' : '#f0e0d8', S.puff.x + (hash(i, 4) % 40 - 20) * (0.5 + S.puff.t / 30), -40 + hash(i, 8) % 10 + S.puff.t * (0.2 + i % 3 * 0.3), 1 + i % 3); g.globalAlpha = 1; }
      if (S.mit) { m = S.mit; g.save(); g.translate(Math.round(m.x), Math.round(m.y) - 7); if (m.n < 4) g.rotate(Math.round(t / 3) / 2); g.drawImage(F.item('mitten', 0, false), -9, -9); g.restore(); }
      if (S.fx < vx1 + 150) { F.oval(g, 'rgba(60,20,50,.45)', S.fx + 34, 2, 66, 3); F.keeper(g, S.fx, 1, S.shy ? 1 : -1, { talk: B.line() && (s[0] === 5 || s[0] === 7 || s[0] === 9 || s[0] === 11), walk: S.fw, ring: Math.max(S.ring, S.fw ? 0.3 : 0), up: S.claw || 0, hold: S.knob ? function (q, x, y) { var r = Math.sin(t / 5) * 2; F.disc(q, O, x, y, 6); F.disc(q, '#e0a838', x, y, 5); F.disc(q, '#fff0a8', x - 2, y - 2, 1); R(q, '#f4ecdc', x - 7 + r, y + 2, 11, 5); R(q, '#d8c8c0', x - 7 + r, y + 5, 11, 2); if (t % 50 < 9) { R(q, '#ffffff', x + 3, y - 10, 1, 7); R(q, '#ffffff', x, y - 7, 7, 1); } } : null }); }
      g.restore();

      /* near the eye: big, dark, a bit in the way, and gone */
      for (i = 0; i < 7; i++) { var w4 = 1700, X4 = ((hash(i, 91) * 3 - t * 0.35 - c[0] * 1.5 * 0.6) % w4 + w4) % w4 - 300, Y4 = y0 + H * [0.12, 0.9, 0.3, 0.98, 0.2, 0.95, 0.08][i] + sin(t / 80 + i) * 9 - c[1] * 0 ; if (z > 1.7 || X4 > W + 100) continue; var im4 = i % 3 === 0 ? couch(i % 4) : F.item(['mitten', 'umbrella', 'sock', 'remote'][i % 4], i, false), z4 = i % 3 === 0 ? 1.7 : 3; g.save(); g.globalAlpha = ease(-70, -190, c[1]); if (g.globalAlpha < 0.02) { g.restore(); continue; } g.translate(Math.round(X4), Math.round(Y4)); g.rotate(Math.round((sin(t / 130 + i) * 0.6) * 12) / 12); g.scale(z4, z4); g.drawImage(dim(im4, i), -(im4.width >> 1), -(im4.height >> 1)); g.restore(); }
      /* drifting dust, with light on it */
      for (i = 0; i < 40; i++) { var x5 = ((hash(i, 3) + t * (0.1 + i % 3 * 0.08) - c[0] * 0.8) % (W + 20) + W + 20) % (W + 20) - 10, y5 = y0 + ((hash(i, 11) + sin(t / 60 + i) * 6 - c[1] * 0.8) % H + H) % H; g.globalAlpha = 0.25 + 0.35 * Math.abs(sin(t / 50 + i)); R(g, '#fff0d8', x5, y5, i % 5 ? 1 : 2, i % 5 ? 1 : 2); } g.globalAlpha = 1;
      if (S.pl && S.plink > 0.5) for (i = 0; i < 2; i++) F.text(g, 'PLINK', W / 2 + (i ? 62 : -62), py - 72 - (t + i * 24) % 48 * 0.4, ['#ffe27a', '#8fe8ff'][i], 12);
      if (S.creak > 0) F.text(g, 'CREEEAK', sx(1144, 1), sy(-104, 1), '#ffd27a', 12); if (S.thud > 0) F.text(g, 'KNOCK.', W / 2 - 40, sy(-92, 1), '#c79bff', 14); if (s && S.ring > 0.5 && S.st < 11) F.text(g, 'TING', clamp(sx(S.fx + 84, 1), 30, W - 30), Math.max(y0 + 34, sy(-140, 1)), '#ffe27a', 12);
      if (S.ask) F.keyTag(g, sx(1260, 1), sy(-66, 1), 'WIPE');
      /* a strip of dark over and under it, and the fade */
      if (H < 300) { R(g, '#0c0614', x0, y0, W + 2, 13); R(g, '#0c0614', x0, y1 - 13, W + 2, 14); }
      if (S.fade > 0) { g.globalAlpha = clamp(S.fade, 0, 1); R(g, '#0c0614', x0 - 2, y0 - 2, W + 6, H + 6); g.globalAlpha = 1; }
      g.restore();
    },
    look: function (M) { var S = M.s; return { st: S.st, of: STEPS.length, k: S.k, ask: !!S.ask, t: S.t, c: S.c.map(function (v) { return Math.round(v * 100) / 100; }), kx: S.kx, over: !!S.over }; }
  });
  /* a shelf of somebody else, painted once for each name */
  function shelfOf(g, n, x, y, v) { var c = F.pic('stof' + n + v % 3, SW, 268, function (q) { var r, k; q.drawImage(frame('X'), 0, 0, SW, 268, 0, 0, SW, 268); for (r = 0; r < BD.length; r++) { board(q, 0, 264 + BD[r] + 1, 0, 0); for (k = 0; k < 4; k++) if (hash(k + r * 5, v) % 6) q.drawImage(F.item(F.INAMES[hash(k + r * 4 + v, n.length + v) % F.INAMES.length], k + r + v, false), 9 + k * 22, 264 + BD[r] - 20, 21, 21); } var w = n.length * 7 + 14, a = SW / 2 - w / 2, b = 264 + BD[1] + 1; R(q, O, a - 1, b - 1, w + 2, 15); R(q, '#c8862a', a, b, w, 13); R(q, '#ffe08a', a, b, w, 2); R(q, '#8a5a1c', a, b + 11, w, 2); F.text(q, n, SW / 2, b + 7, '#4a2030', 10, false); }, true); g.drawImage(c, x, y - 265); }
  function dim(im, i) { return F.pic('stdim' + im.width + '.' + i, im.width, im.height, function (g) { g.drawImage(im, 0, 0); g.globalCompositeOperation = 'source-atop'; g.globalAlpha = 0.62; g.fillStyle = '#3a1648'; g.fillRect(0, 0, im.width, im.height); }, true); }

  var W = CUES + rows.length * 4 + 8, h = []; for (var c = 0; c < W; c++) h.push(192);
  KinanLevels.register({
    id: 'lab-w19-start', world: 0, name: 'THE LOST AND FOUND', theme: 500, up: 6, song: 'space',
    spawn: { col: 60, row: 11 },
    areas: [{ id: 'moon', name: 'THE LOST AND FOUND', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, moon: { cues: CUES, len: 30, same: false, far: [0, 0] }, talk: rows, goal: { col: W - 6, row: 11 } }]
  });
})();
