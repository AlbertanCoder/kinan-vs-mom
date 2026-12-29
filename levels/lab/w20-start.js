/* ============================================================================
   WORLD 20, THE QUIET, BEFORE ITS FIRST LEVEL: ONE LIGHT BULB (a film of about 27 seconds; SKIP at any time)
   Black, and snow, and one light bulb. A lid opens. Somebody counts, very far off. Somebody has been here with very small boots. And then somebody takes the light bulb.

   Made with the kit of World 20 (space/moon-q.js). It paints the whole picture itself, in `over`, with a camera of its own: first the place in colour, then the dark on top
   of it, with holes in it where there is a light. The floor of the film is y = 0, up is minus; the lid is at x = 0 (the lid and the lamp are the ones that 20-1 begins at).
     STEPS: [the line that is said or null, at least so many frames, { cam: [x, y, near], up: how near on a tall screen, do(S, k): what happens, k = frames in this step }]
   ============================================================================ */
(function () {
  var F = window.KV_DARK, T = 16, R = F.R, O = F.O, CUES = 72, clamp = F.clamp, hash = F.hash, sin = Math.sin, SN = F.SNOW, B;
  var ease = function (a, b, v) { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); }, note = function (f, l, v, to, w) { F.tone(f, l || 0.3, w || 'triangle', v || 0.06, to); };
  var air = function (len, freq, vol) { try { B.AudioSys.noise(len, { filter: 'bandpass', freq: freq, vol: vol }); } catch (e) { } };
  var BX = 11, BY = -43, MUM = 'SOMEBODY\'S MOM', KX = 62, SX = 37;

  /* ---- painted once ---- */
  /* a street of roofs, far off. There is nobody up here, and there is no light in any window */
  function street(k) { return F.pic('qst' + k, 420, 220, function (g) { var x = -12, i = 0, wall = ['#26346c', '#1c2a60', '#162250'][k], rf = ['#3a4c8c', '#2e4080', '#243470'][k], z = [0.7, 1, 1.5][k];
    while (x < 420) { var v = hash(i, 50 + k), w = Math.round((40 + v % 36) * z), top = 90 - Math.round((v >> 5) % 34 * z), gb = Math.round(w * 0.4), m = x + w / 2, q; R(g, wall, x + 2, top, w - 4, 220); F.poly(g, rf, [[x - 4, top + 2], [m, top - gb], [x + w + 4, top + 2]]); for (q = 0; q < 3 * z; q++) { F.line(g, q < z ? '#dfeaff' : '#a8c0ec', m, top - gb - 2 + q, x - 5, top + 1 + q, 1); F.line(g, q < z ? '#dfeaff' : '#a8c0ec', m, top - gb - 2 + q, x + w + 5, top + 1 + q, 1); }
      if (v % 3) { R(g, F.mix(wall, '#8a3a4a', 0.4), x + w * 0.66, top - gb * 1.1, 9 * z, gb); R(g, '#dfeaff', x + w * 0.66 - 1, top - gb * 1.1 - 3, 9 * z + 2, 3 * z); } for (q = 0; q < 3; q++) { R(g, '#0c1434', x + w * 0.24, top + 12 * z + q * 26 * z, 8 * z, 10 * z); R(g, '#a8c0ec', x + w * 0.24 - 1, top + 22 * z + q * 26 * z, 8 * z + 2, 2); } x += w - 2 + (v >> 8) % 12; i++; } }, true); }
  /* the snow they stand on */
  function ground(v) { return F.pic('qgr' + v, 240, 120, function (g) { for (var x = 0; x < 240; x++) { var X = x + v * 240, y = 6 + Math.round(1.4 * sin(X * 0.0524) + sin(X * 0.131 + 1)); R(g, SN[0], x, y, 1, 2); R(g, SN[1], x, y + 2, 1, 7); R(g, SN[4], x, y + 40, 1, 90); R(g, SN[3], x, y + 9, 1, 44); R(g, SN[2], x, y + 8, 1, 17 + Math.round(3 * sin(X * 0.0524 + 2))); R(g, SN[1], x, y + 2, 1, 7 + Math.round(2 * sin(X * 0.0785))); } for (var i = 0; i < 60; i++) R(g, i % 3 ? SN[2] : '#ffffff', hash(i, v) % 236, 12 + hash(i, v + 9) % 40, 2 + i % 3, 1); }, true); }
  var RIM = function () { return F.pic('qrim', 58, 24, function (g) { F.oval(g, '#7c481c', 28, 13, 27, 9); F.oval(g, '#d09038', 28, 10, 26, 8); F.oval(g, '#ffd880', 25, 8, 20, 5); F.oval(g, '#a8682a', 28, 10, 22, 6); F.oval(g, '#2a1030', 28, 10, 20, 5); for (var i = 0; i < 6; i++) R(g, '#7c481c', 6 + i * 8, 13 + (i % 5 ? 2 : 0), 2, 2); }); };
  /* the lid from the front: o = 0 it is shut, 1 it stands up behind the hole */
  function lid(g, x, y, o) { var ry = 8 + 10.5 * sin(o * 1.45), cy = y - 7 - o * 19; F.oval(g, O, x, cy + 2, 27, ry + 1); F.oval(g, o > 0.5 ? '#8a5522' : '#7c481c', x, cy + 2, 26, ry); F.oval(g, o > 0.5 ? '#a8682a' : '#d09038', x, cy, 26, ry); F.oval(g, o > 0.5 ? '#8a5522' : '#ffd880', x - 3, cy - ry * 0.25, 18, ry * 0.5); F.oval(g, o > 0.5 ? '#a8682a' : '#a8682a', x, cy, 14, ry * 0.5); if (o > 0.5) { R(g, '#ffd880', x - 1, cy - ry * 0.7, 3, ry * 1.4); R(g, '#ffd880', x - 14, cy - 1, 28, 3); F.disc(g, '#ffd880', x, cy, 4); F.disc(g, '#7c481c', x, cy, 2); } else { R(g, '#7c481c', x - 3, cy - 4, 7, 3); R(g, '#ffd880', x - 3, cy - 5, 7, 1); } }
  function lamp(g, on) { R(g, O, 21, -52, 5, 53); R(g, '#4a5a8c', 22, -51, 3, 52); R(g, '#8ca4d8', 22, -51, 1, 52); F.line(g, O, 23, -52, 11, -55, 5); F.line(g, '#4a5a8c', 23, -51, 12, -54, 3); F.poly(g, O, [[1, -45], [6, -56], [16, -56], [21, -45]]); F.poly(g, '#3c4a80', [[2, -46], [7, -55], [15, -55], [20, -46]]); F.poly(g, '#7c94cc', [[2, -46], [7, -55], [10, -55], [6, -46]]); R(g, '#c8a040', 9, -46, 4, 3); F.oval(g, SN[1], 23, -52, 4, 2); if (on > 0.02) { F.disc(g, O, BX, BY + 3, 4); F.disc(g, F.mix('#6a5030', '#fff6c8', on), BX, BY + 3, 3); R(g, F.mix('#c08040', '#ffffff', on), BX - 1, BY + 2, 2, 2); } }
  /* one print of a boot in the snow, its toe to the right: a heel, a waist and a sole, pressed in (dark at its upper edge, light along its lower one) */
  var SOLE = { 13: [' ###   ##### ', '#### ########', '#############', '#############', '#### ########', ' ###   ##### '], 9: [' ##  ### ', '#########', '#########', ' ##  ### '], 6: ['## ## ', '######', '## ## '] };
  function print(g, x, y, l) { var m = SOLE[l], r, c, at = function (r, c) { return m[r] && m[r][c] === '#'; }; for (r = 0; r <= m.length; r++) for (c = 0; c <= l; c++) if (at(r, c)) R(g, !at(r - 1, c) ? '#3c569c' : l > 9 && r > 0 && r < 5 && (c === 2 || c === 8 || c === 10) ? '#8aa8e4' : '#6484cc', x + c, y + r, 1, 1); else if (at(r - 1, c)) R(g, '#ffffff', x + c, y + r, 1, 1); }
  /* boots, about as long as his hand, two by two; and next to the first pair one of his own */
  function prints(g, n) { var i, x; print(g, 98, 2, 9); print(g, 103, 9, 9); for (i = 1; i < n; i++) { x = 100 + i * 19 + (hash(i, 4) % 3); print(g, x, 3 + i % 2, 6); print(g, x + 4, 8 + i % 2, 6); } }

  /* ---- THE FILM ---- */
  var rows = F.AT(CUES, [
    ['KINAN', 'Hello?', 1.3],
    ['SAME', '...SAME?', 1.2],
    ['KINAN', 'I\'m here.', 1.2],
    ['KINAN', 'It\'s DARK up here.', 1.5],
    [MUM, '...seventeen... eighteen... nineteen.', 2.4],
    [MUM, 'Two minutes, sweeties. Then we really have to...', 2.4],
    ['KINAN', 'Boots. Really SMALL boots.', 2],
    ['SAME', 'SAME?', 1.1]
  ]);
  var climb = function (S, w, k, x1) { var o = S[w]; if (k < 34) { o.x = 0; o.y = 24 - ease(0, 24, k) * 21; o.in = 1; } else { var u = clamp((k - 34) / 26, 0, 1); o.x = x1 * u; o.y = 3 - 3 * u - sin(u * 3.1416) * 22; o.in = u < 0.18 ? 1 : 0; if (u >= 1 && !o.there) { o.there = 1; S.puff.push({ x: x1, y: -1, t: 0 }); note(110, 0.12, 0.05, 70, 'sine'); air(0.1, 900, 0.05); } } o.on = 1; };
  var shut = function (S) { S.o = Math.max(0, S.o - 0.075 - (1 - S.o) * 0.06); if (S.o <= 0 && !S.bang) { S.bang = 1; S.shake = 10; note(98, 0.5, 0.12, 80); note(392, 0.7, 0.05, 380); B.haptic(12); } };
  var STEPS = [
    /* the bulb: it thinks about it, and then it does burn */
    [null, 140, { cam: [BX, -45, 3], up: 2.5, cut: 1, do: function (S, k) { S.fade = 1 - ease(0, 30, k); S.on = k < 40 ? 0 : k < 46 ? 0.7 : k < 66 ? 0.06 : k < 70 ? 0.9 : k < 78 ? 0.12 : 1; if (k === 40 || k === 66 || k === 78) { note(2400, 0.03, 0.03, 2000, 'square'); } if (k === 78) note(118, 2.4, 0.02, 120, 'square'); if (k % 80 === 10) air(1.4, 420, 0.03); } }],
    [null, 74, { cam: [14, -30, 2], up: 1.5, slow: 0.028, do: function (S, k) { if (k === 20 || k === 34) { S.rat = 6; note(180, 0.08, 0.06, 140); } S.o = ease(44, 70, k); if (k === 46) { note(140, 0.7, 0.05, 330, 'sawtooth'); } } }],
    [null, 66, { cam: [22, -28, 2], up: 1.5, slow: 0.03, do: function (S, k) { S.o = 1; climb(S, 'k', k, KX); } }],
    [null, 34, { cam: [36, -24, 2], up: 1.5, do: function (S, k) { if (k > 8) shut(S); S.kf = k > 22 ? -1 : 1; } }],
    [0, 76, { cam: [46, -24, 2], up: 1.5, do: function (S, k) { S.kf = k < 40 ? 1 : -1; if (k === 6) note(330, 0.2, 0.02, 420); if (k === 62) { S.rat = 8; note(180, 0.08, 0.07, 130); } } }],
    /* he hasn't found the handle. He has found it with his head */
    [null, 92, { cam: [24, -26, 2], up: 1.5, do: function (S, k) { S.bang = 0; S.kf = k > 14 ? -1 : 1; if (k === 6 || k === 20 || k === 32) { S.rat = 8; note(150 + k, 0.1, 0.09, 110); if (k > 6) S.puff.push({ x: 0, y: -8, t: 14 }); } if (k === 44) { note(98, 0.4, 0.13, 220); note(520, 0.2, 0.04, 760, 'square'); B.haptic(10); S.shake = 6; } if (k >= 44) { var o = S.s; o.on = o.in = 1; o.x = 0; o.y = 24 - ease(44, 56, k) * 23 - sin(clamp((k - 44) / 20, 0, 1) * 3.1416) * 5; S.hat = 1; S.hy = o.y - 20 + (k > 66 ? sin(k / 5) * 0.8 : 0); S.sf = k > 78 ? -1 : 1; } } }],
    [1, 74, { cam: [24, -26, 2], up: 1.5, do: function (S, k) { S.sf = k % 40 < 20 ? 1 : -1; S.hy = S.s.y - 20 + (k % 20 < 5 ? -1 : 0); if (k === 4) note(520, 0.12, 0.03, 700, 'square'); } }],
    [2, 86, { cam: [36, -24, 2], up: 1.5, do: function (S, k) { climb(S, 's', 34 + k, SX); S.sf = 1; S.kf = -1; if (S.hat) { S.hv = (S.hv || -2.2) + 0.32; S.hy += S.hv; if (S.hy >= 2) { S.hat = 0; S.o = 0; S.shake = 10; S.rat = 12; note(98, 0.5, 0.12, 80); note(392, 0.7, 0.05, 380); B.haptic(12); } } if (k === 34) { S.heart = 1; note(660, 0.12, 0.04, 880); } } }],
    /* how small it is, one light bulb */
    [3, 118, { cam: [150, -84, 0.5], up: 0.5, slow: 0.034, do: function (S, k) { S.kf = 1; S.far = ease(10, 90, k); if (k === 40) air(2.4, 300, 0.035); } }],
    /* it goes along the roofs, up and down with every step; then it stands still, and sinks a bit, and gets smaller */
    [4, 152, { cam: [330, -100, 0.5], up: 0.5, slow: 0.016, do: function (S, k) { S.lan = ease(0, 40, k); S.lp += 0.95; S.lh = Math.abs(sin(S.lp / 9)) * 9; S.kf = 1; if (k === 0 || k === 48 || k === 96) note(196, 0.5, 0.02, 175, 'sine'); } }],
    [5, 150, { cam: [340, -100, 0.5], up: 0.5, slow: 0.012, do: function (S, k) { var v = 1 - ease(0, 34, k); S.lp += 0.95 * v; S.lh = Math.abs(sin(S.lp / 9)) * 9 * v - 9 * ease(60, 90, k); S.lan = 1 - 0.7 * ease(60, 150, k); if (k === 0) note(260, 0.9, 0.02, 160, 'sine'); } }],
    /* somebody was here */
    [null, 104, { cam: [100, -7, 3], up: 2.2, slow: 0.05, do: function (S, k) { if (k === 0) { S.c[0] = 84; S.c[1] = -10; S.c[2] = 2.6; S.v = [0, 0, 0]; } S.far = 0; S.lan = 0; S.kf = 1; S.kv = 0; if (k > 14 && S.k.x < 86) { S.k.x += 0.55; S.kv = 0.5; } S.duck = k > 60; if (k === 62) note(150, 0.1, 0.03, 120); } }],
    [6, 100, { cam: [100, -7, 3], up: 2.2, do: function (S, k) { S.kv = 0; S.duck = k < 70; } }],
    /* and somebody still is. They do look up when it squeaks: a hop, a turn, and heads back */
    [null, 214, { cam: [40, -29, 2], up: 1.5, slow: 0.04, do: function (S, k) {
      S.duck = 0; if (k < 66) { S.kf = 1; S.sf = k < 30 ? -1 : 1; } S.wing = ease(30, 50, k); if (k > 52 && k < 140) { var u = (k - 52) % 30; S.turn = Math.floor((k - 52) / 30) + clamp(u / 14, 0, 1); if (u === 0) { note(900 + k * 2, 0.16, 0.035, 1300 + k * 2, 'sine'); S.on = 0.55; } if (u === 8) S.on = 1; if (u === 18) S.on = 0.8; if (u === 22) S.on = 1; }
      if (k === 66) { S.kf = -1; note(330, 0.1, 0.03, 520); } S.k.y = -sin(clamp((k - 62) / 16, 0, 1) * 3.1416) * 7; if (k === 90) { S.sf = -1; note(520, 0.1, 0.02, 760, 'square'); } S.s.y = -sin(clamp((k - 86) / 14, 0, 1) * 3.1416) * 5; S.lean = 0.2 * ease(80, 96, k) * (S.took ? 1 - ease(150, 164, k) : 1);
      if (k === 146) { S.took = 1; S.tt = 0; note(700, 0.1, 0.06, 1400); } if (S.took) S.tt++; if (k > 176) S.kf = S.sf = 1; } }],
    /* it's dark. First one pair of eyes, then the other */
    [null, 62, { cam: [40, -28, 2], up: 1.5, do: function (S, k) { S.tt++; S.eyes = 1; S.ek = k < 8 ? 0 : k > 26 && k < 31 ? 0 : 1; S.es = k < 38 ? 0 : 1; S.el = k < 40 ? 1 : -1; if (k === 8) note(300, 0.06, 0.03, 420); if (k === 38) note(700, 0.06, 0.02, 900, 'square'); } }],
    [7, 74, { cam: [40, -28, 2], up: 1.5, do: function (S, k) { S.tt++; S.el = k < 34 ? -1 : 0; S.ek = k > 40 && k < 45 ? 0 : 1; S.es = k > 58 && k < 62 ? 0 : 1; S.fade = ease(66, 74, k); } }]
  ];

  F.level('20-start', {
    init: function (M) { B = F.B; M.s = { st: 0, n: 0, c: [BX, -40, 3], v: [0, 0, 0], fade: 1, on: 0, o: 0, k: { x: 0, y: 24, on: 0 }, s: { x: 0, y: 24, on: 0 }, kf: 1, sf: 1, kv: 0, rat: 0, shake: 0, puff: [], t: 0, far: 0, lan: 0, wing: 0, turn: 0, lean: 0, lp: 0, lh: 0 }; M.pt.fill(0); },
    kick: function () { return true; }, slam: function () { return true; }, hall: function () { return 0.01; }, cam: function () { return 0; },
    pre: function (M) {
      var S = M.s, P = B.P, I = B.input, s = STEPS[S.st], o, k, i; for (i of B.pets()) { i.x = -900; i.vx = 0; } I.left = I.right = I.down = false; I.jumpBuf = 0; I.fireBuf = 0; if (I.jump) I.jump = false; S.t++; if (S.t % 20 === 1) F.music(0); P.x = 60 * T; P.slam = null;
      if (S.heart) S.heart++; if (S.rat > 0) S.rat--; if (S.shake > 0) S.shake--; S.puff.forEach(function (q) { q.t++; }); S.puff = S.puff.filter(function (q) { return q.t < 40; });
      if (!s) { if (!S.over) { S.over = 1; S.fade = 1; if (B.filmOver) B.filmOver(); else if (B.L.goal) { B.L.goal.x = 0; B.L.goal.tx = 0; } } return; }
      o = s[2]; k = S.n++; if (k === 0 && s[0] != null) F.cue(s[0]); if (o.do) o.do(S, k);
      if (S.k.on && S.k.there && S.t % 96 === 20) { S.br = { t: 0 }; air(0.5, 1500, 0.025); } if (S.br && ++S.br.t > 50) S.br = null;
      if (k >= s[1] && (s[0] == null || !B.line() || k > s[1] + 500)) { S.st++; S.n = 0; }
      var tall = B.W < 380, z = tall ? o.up || o.cam[2] : o.cam[2], v = o.slow || 0.05; if (o.cut && k === 0) S.c = [o.cam[0], o.cam[1], z]; [o.cam[0], o.cam[1], z].forEach(function (q, j) { var d = (q - S.c[j]) * v; S.v[j] += (d - S.v[j]) * 0.12; S.c[j] += S.v[j]; });
      P.vx = S.kv; P.face = S.kf; if (S.kv) P.anim += 0.05; if (S.duck) { P.squash = 5; P.squashImpact = 1.15; }
    },
    below: function () { return true; },
    over: function (M, g) {
      var S = M.s, P = B.P, m = g.getTransform(), W = B.W, x0 = -m.e / m.a, y0 = -m.f / m.d, y1 = y0 + g.canvas.height / m.d, H = y1 - y0, c = S.c, z = c[2], py = y0 + H * (H > 300 ? 0.5 : 0.53), t = S.t, i, k, on = S.took ? 0 : S.on * (0.96 + 0.04 * sin(t / 3) * sin(t / 17));
      var sx = function (x, p) { return W / 2 + (x - c[0]) * z * (p == null ? 1 : p); }, sy = function (y, p) { return py + (y - c[1] * (p == null ? 1 : p)) * z; };
      g.save(); g.imageSmoothingEnabled = false; g.globalAlpha = 1; var sky = g.createLinearGradient(0, y0, 0, y1); sky.addColorStop(0, '#0a1034'); sky.addColorStop(1, '#24346c'); g.fillStyle = sky; g.fillRect(x0, y0, W + 2, H);
      /* the roofs in the dark */
      for (i = 0; i < 3; i++) { var p = [0.3, 0.5, 0.75][i], q = Math.max(0.5, z * [0.6, 0.7, 0.85][i]), w = 420 * q, off = W / 2 - c[0] * z * p + i * 90, yy = py - c[1] * z * [0.5, 0.65, 0.85][i] - [96, 88, 76][i] * q; for (k = Math.floor(-off / w); off + k * w < W; k++) g.drawImage(street(i), Math.round(off + k * w), Math.round(yy), Math.ceil(w) + 1, Math.ceil(220 * q)); }
      /* ---- where they are ---- */
      g.save(); g.translate(Math.round(W / 2), Math.round(py)); g.scale(z, z); g.translate(-Math.round(c[0] * z) / z, -Math.round(c[1] * z) / z + (S.shake > 0 ? sin(S.shake * 2) : 0));
      var a = c[0] - W / 2 / z - 4, b = c[0] + W / 2 / z + 4; R(g, SN[4], a, 60, b - a, 1200); for (k = Math.floor(a / 240); k * 240 < b; k++) g.drawImage(ground(((k % 2) + 2) % 2), k * 240, -7);
      prints(g, 60); if (S.k.there) { print(g, 43, 2, 13); print(g, 51, 10, 13); if (S.st > 10) print(g, 68, 2, 13); if (S.st > 10 && S.k.x > 82) print(g, 80, 10, 13); }
      var pink = S.hat ? 0.6 : S.o > 0.05 ? S.o : 0;
      if (S.o > 0.35) lid(g, 0, 2, S.o); g.drawImage(RIM(), -29, -9); if (pink) { F.oval(g, 'rgba(255,150,190,' + (0.85 * pink).toFixed(2) + ')', 0, 2, 20, 5); }
      if (S.o > 0.35) { } var who = function (o, f) { if (!o.on) return; g.save(); if (o.in) { g.beginPath(); g.rect(-60, -200, 120, 204); g.clip(); } f(o); g.restore(); };
      lamp(g, on);
      who(S.s, function (o) { if (!o.in && o.y > -1) F.oval(g, 'rgba(40,60,130,.4)', o.x, 1, 12, 2); F.sameDraw(g, o.x, o.y, { sq: 0, face: S.sf, up: 0, g: o.y > -1 ? 1 : 0, t: t }); });
      who(S.k, function (o) { if (!o.in && o.y > -1) F.oval(g, 'rgba(40,60,130,.4)', o.x, 1, 8, 2); g.save(); g.translate(Math.round(o.x) - (P.x + 5 - B.camX), Math.round(o.y) - (P.y + P.h)); if (S.lean) { g.translate(P.x + 5 - B.camX, P.y + P.h); g.rotate(-S.lean * S.kf); g.translate(-(P.x + 5 - B.camX), -(P.y + P.h)); } B.kid(); g.restore(); });
      if (S.hat) lid(g, 0, S.hy, 0); else if (S.o <= 0.35) lid(g, 0, 2 - (S.rat > 0 ? Math.abs(sin(S.rat * 1.6)) * 3 : 0), S.o);
      /* the round shape on the lamp: it was there all along */
      var ow = S.took ? Math.min(1, S.tt / 26) : 0, ox = BX + 2 + (S.took ? Math.max(0, S.tt - 26) * 1.9 : 0), oy = -58 - (S.took ? Math.max(0, S.tt - 26) * 0.35 : 0) - (S.took && S.tt > 26 ? 0 : Math.abs(sin(t / 60)) * 0.8), im = F.owlPic(S.took && S.tt > 26 ? ((t >> 2) % 2 ? 'fly0' : 'fly1') : S.wing > 0.2 && !S.took ? 'back' : 'back', 0); if (S.took) g.drawImage(im, Math.round(ox - 18), Math.round(oy - 24));
      S.puff.forEach(function (q) { for (i = 0; i < 8; i++) { g.globalAlpha = 1 - q.t / 40; F.disc(g, i % 2 ? '#ffffff' : SN[1], q.x + (i - 3.5) * (2 + q.t / 9), q.y - sin(Math.min(1, q.t / 30) * 3.14) * (3 + i % 3 * 2), 1.5); } g.globalAlpha = 1; });
      g.restore();

      /* ---- the dark, and where there is a light in it ---- */
      var D = S.D && S.D[0].width === Math.ceil(W) + 2 && S.D[0].height === Math.ceil(H) + 2 ? S.D : (S.D = F.canvas(Math.ceil(W) + 2, Math.ceil(H) + 2)), d = D[1], hole = function (x, y, r, l, sq) { if (l <= 0.01 || r < 1) return; d.save(); d.translate(x, y - y0); if (sq) d.scale(1, sq); var G = d.createRadialGradient(0, 0, 0, 0, 0, r); G.addColorStop(0, 'rgba(0,0,0,' + l.toFixed(3) + ')'); G.addColorStop(0.45, 'rgba(0,0,0,' + (l * 0.82).toFixed(3) + ')'); G.addColorStop(0.8, 'rgba(0,0,0,' + (l * 0.26).toFixed(3) + ')'); G.addColorStop(1, 'rgba(0,0,0,0)'); d.fillStyle = G; d.beginPath(); d.arc(0, 0, r, 0, 6.2832); d.fill(); d.restore(); };
      d.globalCompositeOperation = 'source-over'; d.globalAlpha = 1; d.clearRect(0, 0, D[0].width, D[0].height); d.fillStyle = 'rgba(1,2,9,' + (0.95 - 0.09 * S.far).toFixed(3) + ')'; d.fillRect(0, 0, D[0].width, D[0].height); d.globalCompositeOperation = 'destination-out';
      var cone = function (q, dy, w) { q.beginPath(); q.moveTo(sx(3), sy(-47) - dy); q.lineTo(sx(-197), sy(-47 + 200 * w) - dy); q.lineTo(sx(-197), sy(200) - dy); q.lineTo(sx(220), sy(200) - dy); q.lineTo(sx(220), sy(-47 + 200 * w) - dy); q.lineTo(sx(19), sy(-47) - dy); q.closePath(); q.clip(); };
      hole(sx(BX), sy(BY + 14), 100 * z, 0.3 * on); [0.3, 0.2, 0.1, 0].forEach(function (w, n) { d.save(); cone(d, y0, w); hole(sx(BX), sy(BY + 16), 104 * z, [0.86, 0.45, 0.4, 0.3][n] * on); if (!n) hole(sx(BX + 10), sy(4), 124 * z, 0.75 * on, 0.3); d.restore(); }); if (pink) hole(sx(0), sy(-16), 46 * z, 0.75 * pink); if (S.st > 10 && !S.took) hole(sx(108), sy(0), 64 * z, 0.5 * on);
      if (S.s.on && !S.took && S.st < 8) hole(sx(S.s.x + S.sf * 14), sy(-12), 26 * z, 0.5); if (S.took) { hole(sx(ox + 5), sy(oy - 6), 26 * z, 0.8 * (1 - ease(26, 100, S.tt) * 0.5)); if (S.s.on && !S.eyes) hole(sx(S.s.x + S.sf * 14), sy(-12), 24 * z, 0.4 * (1 - ease(40, 70, S.tt))); }
      g.drawImage(D[0], Math.floor(x0), y0);
      /* its colour is warm, and it goes a little way */
      if (on > 0) { g.save(); cone(g, 0, 0.1); var wm = g.createRadialGradient(sx(BX), sy(BY + 6), 0, sx(BX), sy(BY + 6), 120 * z); wm.addColorStop(0, 'rgba(255,176,70,' + (0.72 * on).toFixed(2) + ')'); wm.addColorStop(0.5, 'rgba(255,160,70,' + (0.46 * on).toFixed(2) + ')'); wm.addColorStop(1, 'rgba(255,150,80,0)'); g.fillStyle = wm; g.globalCompositeOperation = 'overlay'; g.fillRect(x0, y0, W + 2, H); g.globalCompositeOperation = 'lighter'; g.globalAlpha = 0.13; g.fillRect(x0, y0, W + 2, H); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.restore(); B.glowDisc(sx(BX), sy(BY + 6), 44 * z, 'rgba(255,206,130,.55)', 0.4 * on); B.glowDisc(sx(BX), sy(BY + 3), 15 * z, 'rgba(255,246,200,.95)', 0.85 * on); } if (pink) B.glowDisc(sx(0), sy(-14), 40 * z, 'rgba(255,140,190,.6)', 0.5 * pink); if (S.took) B.glowDisc(sx(ox + 5), sy(oy - 5), 12 * z, 'rgba(255,230,150,.9)', 0.8);
      if (!S.took) { var nm = F.pic('qowl', 36, 28, function (q) { q.drawImage(F.owlPic('back', 0), 0, 0); q.globalCompositeOperation = 'source-atop'; R(q, 'rgba(7,11,34,.8)', 0, 0, 36, 28); }, true), qx = sx(BX - 7), qy = sy(oy - 24); g.drawImage(nm, Math.round(qx), Math.round(qy), Math.round(36 * z), Math.round(28 * z)); if (S.wing > 0) { var wx = BX + 14 - S.wing * 7 + sin(S.turn * 6.28) * 2, wy = -60 + S.wing * 17; for (i = 0; i < 14; i++) { var wu = i / 13, wq = 2 + sin(Math.min(1, wu * 1.15) * 3.14) * 2.4; R(g, O, sx(BX + 18 + (wx - BX - 18) * wu + sin(wu * 3.14) * 5 - wq - 1), sy(-68 + (wy + 68) * wu - wq - 1), (wq * 2 + 2) * z, (wq * 2 + 2) * z); } for (i = 0; i < 14; i++) { wu = i / 13; wq = 2 + sin(Math.min(1, wu * 1.15) * 3.14) * 2.4; R(g, F.mix('#26284e', '#c4b4e4', clamp(wu * 1.5 - 0.2, 0, 1)), sx(BX + 18 + (wx - BX - 18) * wu + sin(wu * 3.14) * 5 - wq), sy(-68 + (wy + 68) * wu - wq), wq * 2 * z, wq * 2 * z); } } }
      /* one lantern, very far off. There isn't much in it */
      if (S.lan > 0) { var lx = sx(690 - S.lp), ly = sy(-88 - S.lh), f = S.lan * (0.85 + 0.15 * sin(t / 5) * sin(t / 13)); B.glowDisc(lx, ly, 34, 'rgba(255,176,80,.6)', 0.5 * f); B.glowDisc(lx, ly, 9, 'rgba(255,226,150,.95)', 0.95 * f); g.globalAlpha = f; R(g, '#fff0b8', lx - 1, ly - 1, 2, 3); g.globalAlpha = 1; }
      /* two pairs of eyes */
      if (S.eyes) { var ey = function (x, y, r, on, c, lk) { if (!on) { R(g, '#26305c', x - r * z, y, r * 2 * z, z); return; } F.oval(g, c, x, y, r * z, r * z * 1.15); R(g, '#0c1026', x + lk * r * 0.45 * z - z, y - z * 1.2, 2 * z, 3 * z); R(g, '#ffffff', x + lk * r * 0.45 * z - z, y - z * 1.2, z, z); }; for (i = -1; i < 2; i += 2) { ey(sx(S.k.x + i * 3.6), sy(-11), 2.4, S.ek, '#ffffff', S.el); if (S.es || S.st > 14) ey(sx(S.s.x + 3 + i * 4.5), sy(-13), 3.6, S.es, '#fff6c0', S.el < 0 ? 0.8 : S.el); } }
      /* it snows: gold in the light, and nearly nothing out of it */
      for (i = 0; i < 90; i++) { var dz = 0.5 + (i % 5) * 0.18, n = W + 40, X = (((hash(i, 91) % n) + sin(t / 60 + i) * 9 - c[0] * z * dz * 0.5 + t * 0.12) % n + n) % n - 20, hh = H + 20, Y = y0 - 10 + (((hash(i, 93) * 3 % hh) + t * (0.28 + dz * 0.32) - c[1] * z * dz * 0.5) % hh + hh) % hh, l = on * clamp(1.15 - Math.hypot(X - sx(BX), (Y - sy(BY + 12))) / (84 * z), 0, 1); g.globalAlpha = Math.max(0.1 + 0.06 * dz, l); R(g, l > 0.12 ? '#fff0cc' : '#8fa4dc', X, Y, dz > 0.9 && z > 1.4 ? 2 : 1, dz > 0.9 && z > 1.4 ? 2 : 1); } g.globalAlpha = 1;
      /* his breath */
      if (S.br && S.k.on && z > 1) { var u = S.br.t / 50; g.globalAlpha = 0.3 * (1 - u) * (on > 0.3 ? 1 : 0.3); for (i = 0; i < 3; i++) F.disc(g, '#e8f0ff', sx(S.k.x + S.kf * (9 + u * 10 + i * 2.2)), sy(S.k.y - 8 - u * 6 - (i === 1 ? 1.6 : 0)), (1.6 + u * 2 - i * 0.3) * z); g.globalAlpha = 1; }
      if (S.heart && S.heart < 70) { F.text(g, '♥', sx(S.s.x), sy(-32) - S.heart * 0.2, '#ff7a9a', 13); } if (S.wing > 0 && S.turn > 0 && !S.took) F.text(g, 'squeak', sx(BX + 32), sy(-52) - (S.turn % 1) * 6, '#cfd8f4', 11);
      if (H < 300) { R(g, '#010208', x0, y0, W + 2, 13); R(g, '#010208', x0, y1 - 29, W + 2, 30); }
      if (S.fade > 0) { g.globalAlpha = clamp(S.fade, 0, 1); R(g, '#010208', x0 - 2, y0 - 2, W + 6, H + 6); g.globalAlpha = 1; }
      g.restore();
    },
    look: function (M) { var S = M.s; return { st: S.st, of: STEPS.length, k: S.n, t: S.t, c: S.c.map(function (v) { return Math.round(v * 100) / 100; }), over: !!S.over }; }
  });

  var W = CUES + rows.length * 4 + 8, h = []; for (var c = 0; c < W; c++) h.push(192);
  KinanLevels.register({
    id: 'lab-w20-start', world: 0, name: 'THE QUIET', theme: 500, up: 6, song: 'space',
    spawn: { col: 60, row: 11 },
    areas: [{ id: 'moon', name: 'THE QUIET', cols: W, heights: h, solid: [], s2checkpoints: [], candles: [], tiles: {}, moon: { cues: CUES, len: 30, same: false, asleep: true, hue: 'blue' }, talk: rows, goal: { col: W - 6, row: 11 } }]
  });
})();
